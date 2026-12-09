# companion-module-clickpad

Bitfocus Companion module for **ClickPad**, the click, key-matched pads and song-announcement app for worship teams.

## Installing

Once ClickPad is in Companion's module list, add a connection in Companion and search for **ClickPad**. Companion installs the module from its module list.

### Test builds (optional)

Newer builds that are still being tested are published on the **[test builds page](https://github.com/mikecreates86/companion-module-clickpad/releases/latest)**: open the link, and under **Assets** click the file ending in **`.tgz`**. Then, in Companion, go to the **Modules** page and import that file. Each test build has a higher version number than the one before, so Companion will accept it. Use the module list version unless you are helping test.

## What it does

See [companion/HELP.md](companion/HELP.md).

### About the name

The module's internal ID is `clickpad`, and so are the variable names and the download's file name (`clickpad-<version>.tgz`), so existing connections and buttons keep working whatever it was called. Changing the ID would make Companion treat it as a different module.

## Sharing status

- Being prepared for the Bitfocus module list. The project follows the Bitfocus module template (ignore files, package scripts, package name), as the Bitfocus review requires.
- Nothing church-specific is in the module (no addresses, names or passwords); the connection address is entered in Companion.

## Contract with the app

ClickPad sends `{"type":"state", ...}` JSON over a WebSocket (default port 9330) whenever anything changes, including `problem` (a few words, "" when all is well), and accepts `{"action":"<name>"}` (its TransportAction names: `go`, `play`, `stop`, `startStopToggle`, `clickStart`, `clickStop`, `clickToggle`, `padStart`, `padStop`, `padToggle`, `nextSong`, `previousSong`, `stopAll`), `{"action":"selectSong","song":N}` and `{"action":"adjustLevel", ...}`. Field and action names are shared with the app, so only add fields; never rename or remove them.
