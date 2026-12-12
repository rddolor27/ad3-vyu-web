---
title: Files and folders
description: Where ad3.vyu keeps its settings, its log, screenshots, recordings, test runs and the device files it opens, on the PC and on the device.
---

## On the PC

| What                                   | Where                                                                                  |
| -------------------------------------- | -------------------------------------------------------------------------------------- |
| Settings                               | `%APPDATA%\ad3-vyu\config.json`                                                        |
| Log                                    | `%LOCALAPPDATA%\io.github.rddolor27.ad3-vyu\logs\ad3-vyu.log` (up to 5 files of 5 MiB) |
| Screenshots and recordings of a device | `Downloads\ad3-vyu\<device serial>\`                                                   |
| Recordings of the All devices board    | `Downloads\ad3-vyu\`                                                                   |
| Test runs                              | `Downloads\ad3-vyu\runs\<maestro or playwright>-<time>-<id>\`                          |
| Device files opened on this PC         | `%LOCALAPPDATA%\io.github.rddolor27.ad3-vyu\device-explorer\`                          |

In folder names, characters Windows doesn't allow in file names are replaced with `_`.

Each test run folder holds what that run produced: the JUnit report, logs and screenshots.

## On the device

| What                                      | Where                                    |
| ----------------------------------------- | ---------------------------------------- |
| scrcpy-server, while a screen is mirrored | `/data/local/tmp/scrcpy-server-<id>.jar` |

The server deletes its own copy when the session ends, and ad3.vyu sweeps away any copy a dropped session left behind. Nothing is installed as an app.

## When reporting a bug

Attach `ad3-vyu.log` from the log folder above. It records sessions, reconnects and errors from both the app and its interface.
