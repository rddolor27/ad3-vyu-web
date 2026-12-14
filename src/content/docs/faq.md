---
title: Frequently asked questions
description: Answers about ad3-vyu, from price, platforms and Android Studio to devices, root, privacy, AI agents and what's coming next.
---

## Is ad3-vyu free?

Yes. ad3-vyu is free and open source under the Apache License 2.0, with no account to create.

## What does ad3-vyu do?

It gives every Android device and emulator you connect its own tab, with a live, clickable mirror of its screen, its customer screen, its logcat, its files and a terminal pointed at it. It also runs Maestro flows on devices and Playwright tests in desktop browsers.

## Does it replace Android Studio?

For day-to-day testing, it replaces Android Studio's Running Devices and Logcat windows. You still need the Android SDK platform-tools, and Android Studio to build and debug your code.

## Can Android Studio stay open while ad3-vyu runs?

Yes. Both use the same adb server on `127.0.0.1:5037`, and ad3-vyu never stops or restarts it.

## Does it run on macOS or Linux?

Not today. ad3-vyu is a Windows app, for Windows 10 and 11, 64-bit.

## Which devices does it work with?

Android devices and emulators that adb can reach, over USB or Wi-Fi, with debugging on. It was built for POS terminals with a customer screen, and works with phones and tablets too.

## Does the device need to be rooted?

No. ad3-vyu works through adb, like Android Studio. It reaches the private files of debuggable apps, such as your debug builds, through `run-as`, which needs no root.

## Does it install anything on the device?

No app. While a screen is mirrored, scrcpy-server runs from a temporary file in `/data/local/tmp`, and the file is deleted when the session ends.

## Does it send my data anywhere?

No. ad3-vyu has no account, no telemetry and no analytics. Its only internet requests are for the Android system images you list and download, from Google. See [Privacy](/privacy/).

## Can it test web apps?

Yes. The Web tab runs a Playwright project's tests in Chromium, Chrome and Edge. Web tests in anti-detect browsers, starting with Camoufox, are coming next.

## Can AI agents use ad3-vyu?

Agents can work next to it: a terminal that ad3-vyu opens for a device has `ANDROID_SERIAL` set and the SDK's adb first on `PATH`, and test runs are saved as files. There's no API or MCP server yet. See [the agents page](/agents/).

## Why does Windows warn me about the installer?

The installer isn't code-signed yet, so SmartScreen may ask you to confirm: choose More info, then Run anyway. You can check the installer's SHA-256 on the [download page](/download/).

## How do I report a bug or ask for a feature?

Open an issue on [GitHub](https://github.com/rddolor27/ad3-vyu/issues). For a bug, attach the log file: `%LOCALAPPDATA%\io.github.rddolor27.ad3-vyu\logs\ad3-vyu.log`.
