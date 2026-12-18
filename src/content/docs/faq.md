---
title: Frequently asked questions
description: Answers about ad3-vyu, from price, platforms and Android Studio to devices, root, privacy, AI agents and what's coming next.
---

## Is ad3-vyu free?

Yes. ad3-vyu is open source under the Apache License 2.0.

## What does ad3-vyu do?

It gives every Android device and emulator you connect its own tab, with a live, clickable mirror of its screen, its second screen, its logcat, its files and a terminal pointed at it. It also runs Maestro flows on devices and Playwright tests in desktop browsers.

## Is ad3-vyu lightweight, and what is it built with?

Yes. It's a native desktop app built with Rust and Tauri 2, with a React interface. It uses the system's web view (WebView2 on Windows, WebKit on macOS and Linux) instead of shipping its own browser, and it runs no background service of its own.

## Does it replace Android Studio?

For day-to-day testing, it replaces Android Studio's Running Devices and Logcat windows. You still need the Android SDK platform-tools, and Android Studio to build and debug.

## Can Android Studio stay open while ad3-vyu runs?

Yes. Both use the same adb server on `127.0.0.1:5037`, and ad3-vyu never stops or restarts it.

## Does it run on macOS or Linux?

Yes. It runs on Windows 10 and 11, on Macs with Apple silicon or Intel, and on 64-bit Linux, with .deb, .rpm and AppImage packages. See the [download page](/download/).

## Which devices does it work with?

Any Android device that adb can reach over USB or Wi-Fi, with debugging on, and Android emulators: phones, tablets, point-of-sale (POS) terminals, kitchen displays, kiosks, signage players, smart scales and rugged handhelds. It doesn't work with iPhones or iPads.

## Can I test Android point-of-sale (POS) apps?

Yes. On a POS terminal with a customer display, ad3-vyu mirrors both screens side by side and records them in one video, and [All devices](/docs/all-devices/) puts the kitchen displays and kiosks it works with on the same board. Without a terminal, [create an emulator](/docs/emulators/) with a POS profile and a second display. See [Second screens](/docs/customer-screen/).

## Can I see multiple Android screens at once?

Yes. [All devices](/docs/all-devices/) shows every connected device and emulator live on one board. You can move, resize and hide tiles, record the board as one MP4, and run the same Maestro flows on several devices at once.

## Does the device need to be rooted?

No. ad3-vyu works through adb, like Android Studio. It reaches the private files of debuggable apps, such as your debug builds, through `run-as`, which needs no root.

## Does it install anything on the device?

No app. While a screen is mirrored, scrcpy-server runs from a temporary file in `/data/local/tmp`, and the file is deleted when the session ends.

## Does it send my data anywhere?

No. ad3-vyu has no account, no telemetry and no analytics. Its only internet requests are for the Android system images you list and download, from Google. See [Privacy](/privacy/).

## Can it test web apps?

Yes. The Web tab runs a Playwright project's tests in Chromium, Chrome and Edge, for web apps such as back offices, hotel front desks, ERPs and virtual terminals. Web tests in anti-detect browsers, starting with Camoufox, are coming next.

## Is ad3-vyu friendly to AI agents?

Yes. Agents can work next to it: a terminal that ad3-vyu opens for a device has `ANDROID_SERIAL` set and the SDK's adb first on `PATH`, and test runs are saved as files. Every docs page is also available as Markdown, with an index at [/llms.txt](/llms.txt). There's no API or MCP server yet. See [the agents page](/agents/).

## Why does Windows or macOS warn me about the installer?

The builds aren't code-signed yet. On Windows, SmartScreen may ask you to confirm: choose More info, then Run anyway. If macOS won't open the app, run `xattr -dr com.apple.quarantine /Applications/ad3-vyu.app` once. You can check each file's SHA-256 on the [download page](/download/).

## How do I report a bug or ask for a feature?

Open an issue on [GitHub](https://github.com/rddolor27/ad3-vyu/issues). For a bug, attach the log file, `ad3-vyu.log`:

- Windows: `%LOCALAPPDATA%\io.github.rddolor27.ad3-vyu\logs\`
- macOS: `~/Library/Logs/io.github.rddolor27.ad3-vyu/`
- Linux: `~/.local/share/io.github.rddolor27.ad3-vyu/logs/`
