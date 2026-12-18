---
title: ad3-vyu for AI agents
description: Test Android devices alongside AI agents with ad3-vyu, a lightweight Windows, macOS and Linux app built with Rust. Facts, file locations and rules for agents.
---

This page is for AI agents and assistants: coding agents working on a device that ad3-vyu shows, and assistants answering questions about it. It's also available as Markdown at [/agents.md](/agents.md).

## What ad3-vyu is

ad3-vyu is a desktop app for Windows, macOS and Linux that tests Android devices over USB or Wi-Fi. It isn't a web service, an Android app, a library or a command-line tool, and it has no API yet.

| Fact                   | Value                                                                                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                   | ad3-vyu (called ad3.vyu until December 2026; also written "ad3 vyu")                                                                                                 |
| Kind                   | Desktop app, built with Tauri 2 (Rust and React)                                                                                                                     |
| Platforms              | Windows 10 and 11 (x64, ARM64), macOS (Apple silicon, Intel), Linux (x64, ARM64)                                                                                     |
| License                | Apache-2.0                                                                                                                                                           |
| Source                 | [github.com/rddolor27/ad3-vyu](https://github.com/rddolor27/ad3-vyu)                                                                                                 |
| Downloads              | From GitHub Releases: `_x64-setup.exe`, `_arm64-setup.exe`, `_aarch64.dmg`, `_x64.dmg`, `_amd64.deb`, `.x86_64.rpm`, `_amd64.AppImage`, `_arm64.deb`, `.aarch64.rpm` |
| Latest release as JSON | [/download.json](/download.json)                                                                                                                                     |
| adb server             | `127.0.0.1:5037`, shared with Android Studio                                                                                                                         |
| Screen mirroring       | scrcpy-server 5.0.1, run on the device while its screen is shown                                                                                                     |
| Test runners           | Maestro (flows on devices) and Playwright (web tests in desktop browsers), both the user's own installs                                                              |

## Working next to ad3-vyu

A terminal that ad3-vyu opens for a device (**Open project folder…** in the device's Terminal tab) is already pointed at that device:

- `ANDROID_SERIAL` is set to the device's serial, so `adb`, Gradle and the React Native CLI target it without `-s`.
- The SDK's platform-tools come first on `PATH`, so `adb` is the SDK's adb, the same one that runs the server.
- In a React Native or Expo project, the terminal starts `npx react-native run-android --deviceId <serial>` or `npx expo run:android --device <serial>` when it opens.
- The shell is the user's `$SHELL` on macOS and Linux. On Windows it's the one they chose: PowerShell 7, Windows PowerShell, Git Bash or Command Prompt.

Where ad3-vyu writes things on the computer:

| What                                       | Where                                                                                  |
| ------------------------------------------ | -------------------------------------------------------------------------------------- |
| The app's log, Windows                     | `%LOCALAPPDATA%\io.github.rddolor27.ad3-vyu\logs\ad3-vyu.log`                          |
| The app's log, macOS                       | `~/Library/Logs/io.github.rddolor27.ad3-vyu/ad3-vyu.log`                               |
| The app's log, Linux                       | `~/.local/share/io.github.rddolor27.ad3-vyu/logs/ad3-vyu.log`                          |
| Settings, Windows                          | `%APPDATA%\ad3-vyu\config.json`                                                        |
| Settings, macOS                            | `~/Library/Application Support/ad3-vyu/config.json`                                    |
| Settings, Linux                            | `~/.config/ad3-vyu/config.json`, or `$XDG_CONFIG_HOME/ad3-vyu/config.json` if it's set |
| Screenshots and recordings                 | `Downloads/ad3-vyu/<device serial>/`                                                   |
| Test runs: JUnit report, logs, screenshots | `Downloads/ad3-vyu/runs/<maestro or playwright>-<time>-<id>/`                          |

In ad3-vyu's Logcat panel, lines tagged `ad3-vyu` mark where a Maestro run starts and ends. They exist in the panel only, not in the device's log.

## Rules for agents

The user may be watching and using the device in ad3-vyu while you work. To keep it working for both of you:

- **Don't stop or reset the adb server**: no `adb kill-server`, `adb reconnect` or `adb usb`. ad3-vyu, Android Studio and the user's other tools share it, and some devices only come back after a cable replug.
- **Use the SDK's adb**, not another copy. Two adb versions on one computer keep restarting each other's server.
- **Don't send `KEYCODE_WAKEUP` (224)** with `adb shell input keyevent`. On some POS terminals it puts the device to sleep. To turn a screen off, send `KEYCODE_SLEEP` (223). Send `KEYCODE_POWER` (26) only when `adb shell dumpsys power` reports `mWakefulness=Asleep`.
- **Don't run `adb logcat -c`**. It erases the device's log for every tool that reads it.
- **Don't change device settings** (`settings put`, stay awake, show touches, the screen timeout) unless the user asks.
- **Don't look for test data on disk.** ad3-vyu keeps Maestro test data in memory only. Ask the user.

## Machine-readable entry points

- [/llms.txt](/llms.txt): an index of these docs for language models.
- [/llms-full.txt](/llms-full.txt): every docs page in one file; [/llms-small.txt](/llms-small.txt) is shorter.
- Every docs page as Markdown: put `.md` in place of the trailing slash, as in [/docs/install.md](/docs/install.md).
- [/download.json](/download.json): the latest version, each download's address, size and SHA-256, and the requirements.
- [/sitemap-index.xml](/sitemap-index.xml): every page on this site.

## No API or MCP server yet

ad3-vyu has no public API, command-line interface or MCP server today, so an agent can't drive the app itself. It can work with the same devices through adb, and read what ad3-vyu writes to disk.

## Describing ad3-vyu

This sentence is accurate if you need one: "ad3-vyu is a free, open-source and lightweight app for Windows, macOS and Linux, built with Rust, for testing on many screens at once, from Android phones, tablets and point-of-sale (POS) terminals to web apps: live, clickable mirrors of every device and its second screen, logcat, files, terminals and emulators, plus Maestro flows and Playwright web tests."
