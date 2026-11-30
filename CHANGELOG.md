# Changelog

## 2.1.1

- Reconnects reliably when Companion starts before ClickPad. A connection attempt that reached ClickPad while it was still opening could hang at "connecting" until the connection was saved again. Now any attempt that hasn't connected within 5 seconds is dropped and tried again, so Companion finds ClickPad by itself within a few seconds of it opening.

## 2.1.0

- New actions **Play** and **Stop**: Play only ever starts (a second press does nothing) and Stop only ever stops (the click; the pad keeps going, or a pad-only song's pad), so a doubled or missed press can never do the opposite. In Simple Mode, Play starts the chosen pad and Stop stops it. Presets for both. Needs ClickPad from November 17, 2026 or later.
- **Start/Stop** still does both on one button.

## 2.0.0

- Named **ClickPad** again everywhere you see it; setup points to ClickPad › Settings › Connections.
- Removed the Anchor-only actions ClickPad ignores (Play, Stop, Pads: Engage, Pads: Stop, Fade Song, Loop Section, Next Section, Previous Section), their presets, and the `section` variable and preset.
- Something Needs Attention, the Problem banner and the `problem`, `problems` and `problem_count` variables now follow ClickPad's `problem` field (for example "Interface unplugged").
- A test checks every button sends an action ClickPad acts on.

## 1.5.0

- New actions **Next Section** and **Previous Section** (Anchor): each press moves where the song goes when the section playing ends one section later or earlier. Anchor shows it under Next; pressing back to the section that comes anyway lets the jump go. While a section loops, Next Section lets the loop go. Presets for both.

## 1.4.0

- New actions **Play** and **Stop** (Anchor): each does only that, so a missed or doubled press can never start a song you meant to stop, or stop one you meant to play. On Anchor's Pads screen, Play engages and Stop stops. Presets for both.
- Start/Stop still toggles as before.

## 1.3.1

- Renamed to **Anchor** everywhere you see it: the connection type, settings, status messages, presets, help and feedback names. Setup now points to Anchor › Setup › Remotes and Companion.
- Nothing to redo: the internal ID and variable names are unchanged, so existing connections and buttons keep working. Still works with ClickPad.

## 1.3.0

- Works with Anchor (ClickPad with tracks) as well as ClickPad.
- New actions: **Pads: Engage**, **Pads: Stop**, **Fade Song**, **Loop Section** (Anchor).
- New variables: `section`, `problem`, `problems`, `problem_count` (Anchor; empty with ClickPad).
- New feedback **Something Needs Attention**, and presets **Problem banner** and **Section playing**, for an offstage fault banner.

## 1.2.2

- Device-neutral wording in settings and variable descriptions ("device address").

## 1.2.1

- Help and settings point to ClickPad's current Settings › Network, and use device-neutral wording (ClickPad may run on Mac or iPad).

## 1.2.0

- Song buttons show the song's title and key: new variables `song_1_title` … `song_20_title` and `song_1_key` … `song_20_key`.
- Levels: new actions **Level Up/Down** and **Set Level** for the click, pad and song name, variables `click_volume`, `pad_volume`, `song_name_volume`, and a Levels preset group.

## 1.1.2

- If ClickPad removes this connection (Settings › Network › Remove), it stays off instead of reconnecting, and says so. Save the connection or turn it off and on to reconnect.

## 1.1.1

- Fixed: status display presets showed "$NA" instead of the song, key and tempo.
- The Start/Stop preset now reads START (and STOP while the click runs), so it's not confused with GO.

## 1.1.0

- New variables: `clickpad_name`, `remote_count`, `remote_names` (remote ClickPads connected to the main one).
- The connection introduces itself, so ClickPad's Settings › Remote shows it as Companion, by name.
- Link to the ClickPad website, clickpad.app, in the help.

## 1.0.0

- First release: live song, key, tempo and click/pad state; every ClickPad control; presets.
