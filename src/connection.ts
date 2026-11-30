/**
 * Keeps a WebSocket connection to ClickPad open, reconnecting by itself (every 2 s, then up to
 * every 10 s) whenever it drops: ClickPad restarting, the device sleeping, a network blip.
 * Uses Node's built-in WebSocket, so the module has no extra dependencies.
 */
export interface ConnectionEvents {
	onOpen: () => void
	onClose: (reason: string) => void
	onMessage: (text: string) => void
}

/** Timings in milliseconds; only tests change them. */
export interface ConnectionTimings {
	openTimeout: number
	firstRetryDelay: number
	maxRetryDelay: number
}

const DEFAULT_TIMINGS: ConnectionTimings = { openTimeout: 5000, firstRetryDelay: 2000, maxRetryDelay: 10000 }

export class ClickPadConnection {
	private socket?: WebSocket
	private retryTimer?: NodeJS.Timeout
	private openTimer?: NodeJS.Timeout
	private readonly timings: ConnectionTimings
	private retryDelay: number
	private stopped = false

	constructor(
		private readonly url: string,
		private readonly events: ConnectionEvents,
		timings: Partial<ConnectionTimings> = {},
	) {
		this.timings = { ...DEFAULT_TIMINGS, ...timings }
		this.retryDelay = this.timings.firstRetryDelay
	}

	start(): void {
		this.stopped = false
		this.open()
	}

	stop(): void {
		this.stopped = true
		if (this.retryTimer) clearTimeout(this.retryTimer)
		this.retryTimer = undefined
		this.clearOpenTimer()
		this.abandon(this.socket)
	}

	/** Sends a command; returns false if not connected (the press is dropped, not queued). */
	send(text: string): boolean {
		if (this.socket?.readyState !== WebSocket.OPEN) return false
		this.socket.send(text)
		return true
	}

	private open(): void {
		if (this.stopped) return
		let socket: WebSocket
		try {
			socket = new WebSocket(this.url)
		} catch (error) {
			this.events.onClose(`Bad address: ${String(error)}`)
			this.scheduleRetry()
			return
		}
		this.socket = socket
		// Events from a socket given up on (timed out or stopped) are ignored: only the current one counts.
		this.openTimer = setTimeout(() => {
			this.openTimer = undefined
			if (this.socket !== socket) return
			this.abandon(socket)
			this.events.onClose('Not connected to ClickPad')
			this.scheduleRetry()
		}, this.timings.openTimeout)
		socket.onopen = () => {
			if (this.socket !== socket) return
			this.clearOpenTimer()
			this.retryDelay = this.timings.firstRetryDelay
			this.events.onOpen()
		}
		socket.onmessage = (event) => {
			if (this.socket !== socket) return
			if (typeof event.data === 'string') this.events.onMessage(event.data)
		}
		socket.onerror = () => {
			// onclose follows and handles the retry
		}
		socket.onclose = () => {
			if (this.socket !== socket) return
			this.clearOpenTimer()
			this.socket = undefined
			this.events.onClose('Not connected to ClickPad')
			this.scheduleRetry()
		}
	}

	/** Forgets a socket and closes it; anything it reports afterwards is ignored. */
	private abandon(socket: WebSocket | undefined): void {
		if (!socket) return
		if (this.socket === socket) this.socket = undefined
		try {
			socket.close()
		} catch {
			// already closed
		}
	}

	private clearOpenTimer(): void {
		if (this.openTimer) clearTimeout(this.openTimer)
		this.openTimer = undefined
	}

	private scheduleRetry(): void {
		if (this.stopped || this.retryTimer) return
		this.retryTimer = setTimeout(() => {
			this.retryTimer = undefined
			this.open()
		}, this.retryDelay)
		this.retryDelay = Math.min(this.retryDelay * 2, this.timings.maxRetryDelay)
	}
}
