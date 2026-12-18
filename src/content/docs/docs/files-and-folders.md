---
title: Files and folders
description: Where ad3-vyu keeps its settings, its log, screenshots, recordings, test runs and the device files it opens, on Windows, macOS, Linux and the device.
---

## On your computer

Screenshots, recordings and test runs go to your Downloads folder on every system:

| What                                   | Where                                                         |
| -------------------------------------- | ------------------------------------------------------------- |
| Screenshots and recordings of a device | `Downloads/ad3-vyu/<device serial>/`                          |
| Recordings of the All devices board    | `Downloads/ad3-vyu/`                                          |
| Test runs                              | `Downloads/ad3-vyu/runs/<maestro or playwright>-<time>-<id>/` |

In folder names, characters Windows doesn't allow in file names are replaced with `_`.

Each test run folder holds what that run produced: the JUnit report, logs and screenshots.

The settings, the log and the device files you open go to each system's own folders. The log is `ad3-vyu.log`, up to 5 files of 5 MiB.

### Windows

- Settings: `%APPDATA%\ad3-vyu\config.json`
- Log: `%LOCALAPPDATA%\io.github.rddolor27.ad3-vyu\logs\`
- Device files opened on this computer: `%LOCALAPPDATA%\io.github.rddolor27.ad3-vyu\device-explorer\`

### macOS

- Settings: `~/Library/Application Support/ad3-vyu/config.json`
- Log: `~/Library/Logs/io.github.rddolor27.ad3-vyu/`
- Device files opened on this computer: `~/Library/Caches/io.github.rddolor27.ad3-vyu/device-explorer/`

### Linux

- Settings: `~/.config/ad3-vyu/config.json`, or under `$XDG_CONFIG_HOME` if it's set
- Log: `~/.local/share/io.github.rddolor27.ad3-vyu/logs/`
- Device files opened on this computer: `~/.cache/io.github.rddolor27.ad3-vyu/device-explorer/`

## On the device

| What                                      | Where                                    |
| ----------------------------------------- | ---------------------------------------- |
| scrcpy-server, while a screen is mirrored | `/data/local/tmp/scrcpy-server-<id>.jar` |

The server deletes its own copy when the session ends, and ad3-vyu sweeps away any copy a dropped session left behind. Nothing is installed as an app.

## When reporting a bug

Attach `ad3-vyu.log` from the log folder above. It records sessions, reconnects and errors from both the app and its interface.
