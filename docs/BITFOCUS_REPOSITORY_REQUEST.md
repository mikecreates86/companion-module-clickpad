# Bitfocus repository request (draft, not submitted)

Prepared 2026-12-09 for the Bitfocus Developer Portal form at developer.bitfocus.io/create-repository. Paste each block into the matching field. Submit only after the owner approves.

## Repository / module name

```text
clickpad
```

Full repository name: `companion-module-clickpad`. This matches the module id already in `companion/manifest.json` and the package name. ClickPad is both the product and its maker's name, so there is no separate manufacturer part. If Bitfocus asks for a `manufacturer-product` form, the module id can change with `"legacyIds": ["clickpad"]` in the manifest so existing connections carry over.

## Description

```text
Control ClickPad, a click, key-matched pads and spoken song announcements app for worship teams (Mac, iPad and iPhone), and show what it is doing on buttons. The module connects to ClickPad over a local WebSocket and updates live: song title, key, scale and tempo, next song, click and pad state, levels, and a problem banner when the sound needs attention. Actions cover Play, Stop, Start/Stop, GO, next/previous song, click and pad on/off, select song, and level control, with presets for each.

Product site: https://clickpad.app
```

## Why a new module

```text
There is no Companion module for ClickPad. ClickPad has its own WebSocket protocol that pushes live state (song, key, tempo, click and pad state, problems), so a generic module cannot show its state or drive its transport safely. This module is used in live worship services.
```

## Link to current code

```text
https://github.com/mikecreates86/companion-module-clickpad
```

The repository is public.

## Template

Choose **None**. The module already has its own code and history, which will be pushed into the new Bitfocus repository; a template would add a starter commit that conflicts with it. The code is TypeScript if the form asks.

## GitHub username

```text
mikecreates86
```

## Pre-submission checks (2026-12-09)

- Follows the Bitfocus module template the same way the iConnectivity 1.0.1 resubmission does: template `.gitignore` and `.prettierignore` entries, template `package`, `build` and `lint` scripts (the package is written to the project root), package name matches the module id, and the README makes the module list the main install path with GitHub builds as optional test builds.
- `yarn release:check` passes: 20 tests, lint, Prettier, package and package verification (`clickpad-2.1.1.tgz`).
- No church or venue names, private IP addresses, email addresses or credentials in the current files or in the git history (only `127.0.0.1` in the help text).
- The Bitfocus "Companion Module Checks" workflow is switched back on now that the repository is public.
- No existing Bitfocus repository matches "clickpad".
- Open point: ClickPad is not yet on the App Store (clickpad.app says it is in testing). Reviewers may expect the product to be available to other users.
