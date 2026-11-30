import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { once } from 'node:events'
import { createServer } from 'node:net'
import test from 'node:test'
import { ClickPadConnection } from '../dist/connection.js'

const WEBSOCKET_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11'

/**
 * A bare TCP server that sees each WebSocket handshake. `answer(attempt)` says whether to
 * complete it (and send one text message) or leave it hanging. Only connections that send a
 * handshake count as attempts: after a cancel, Node's WebSocket may open an empty extra
 * connection and drop it at once.
 */
async function startServer(answer, text = 'hello') {
	const sockets = []
	let attempts = 0
	const server = createServer((socket) => {
		sockets.push(socket)
		socket.on('error', () => {})
		let request = ''
		socket.on('data', (chunk) => {
			request += chunk.toString('latin1')
			if (!request.includes('\r\n\r\n')) return
			attempts += 1
			if (answer(attempts)) acceptAndGreet(socket, request, text)
			request = ''
		})
	})
	server.listen(0, '127.0.0.1')
	await once(server, 'listening')
	return {
		url: `ws://127.0.0.1:${server.address().port}`,
		attempts: () => attempts,
		close: () => {
			for (const socket of sockets) socket.destroy()
			server.close()
		},
	}
}

/** Finishes a WebSocket handshake by hand and sends one text message. */
function acceptAndGreet(socket, request, text) {
	const key = /sec-websocket-key:\s*(\S+)/i.exec(request)[1]
	const accept = createHash('sha1')
		.update(key + WEBSOCKET_GUID)
		.digest('base64')
	socket.write(
		'HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n' +
			`Sec-WebSocket-Accept: ${accept}\r\n\r\n`,
	)
	const payload = Buffer.from(text)
	socket.write(Buffer.concat([Buffer.from([0x81, payload.length]), payload]))
}

test('an attempt stuck at connecting is given up and retried', async () => {
	// The first attempt is accepted but never answered, like ClickPad still starting up.
	// The second is answered properly.
	const server = await startServer((attempt) => attempt >= 2)

	const log = []
	let resolveMessage
	const gotMessage = new Promise((resolve) => (resolveMessage = resolve))
	const connection = new ClickPadConnection(
		server.url,
		{
			onOpen: () => log.push('open'),
			onClose: () => log.push('close'),
			onMessage: (text) => {
				log.push(`message ${text}`)
				resolveMessage()
			},
		},
		{ openTimeout: 200, firstRetryDelay: 50, maxRetryDelay: 100 },
	)
	let guard
	const tooLong = new Promise((resolve, reject) => {
		guard = setTimeout(() => reject(new Error(`never reconnected: ${log.join(', ') || 'no events'}`)), 3000)
	})
	try {
		connection.start()
		await Promise.race([gotMessage, tooLong])
		// Give a late event from the abandoned first attempt a chance to arrive.
		await new Promise((resolve) => setTimeout(resolve, 300))
		assert.equal(server.attempts(), 2)
		assert.deepEqual(log, ['close', 'open', 'message hello'])
		assert.equal(connection.send('ping'), true)
	} finally {
		clearTimeout(guard)
		connection.stop()
		server.close()
	}
})

test('stop cancels a pending attempt and nothing is reported afterwards', async () => {
	const server = await startServer(() => false)
	const log = []
	const connection = new ClickPadConnection(
		server.url,
		{ onOpen: () => log.push('open'), onClose: () => log.push('close'), onMessage: () => log.push('message') },
		{ openTimeout: 100, firstRetryDelay: 50, maxRetryDelay: 100 },
	)
	try {
		connection.start()
		await new Promise((resolve) => setTimeout(resolve, 20))
		connection.stop()
		await new Promise((resolve) => setTimeout(resolve, 300))
		assert.deepEqual(log, [])
		assert.ok(server.attempts() <= 1)
	} finally {
		server.close()
	}
})
