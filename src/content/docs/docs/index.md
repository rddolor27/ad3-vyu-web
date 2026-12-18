---
title: ad3-vyu documentation
description: What ad3-vyu does, how it connects to your Android devices, and where to start.
---

ad3-vyu is a Windows, macOS and Linux app for testing on many screens at once: Android phones, tablets, point-of-sale (POS) terminals, kiosks, rugged handhelds and emulators. Each device you connect gets its own tab with a live, clickable mirror of its screen, its second screen when it has one, and its logcat. The same window runs Maestro flows on devices and Playwright tests of web apps in desktop browsers.

## Start here

1. [Install ad3-vyu](/docs/install/) and the Android SDK platform-tools it relies on.
2. [Connect a device](/docs/connect-a-device/) over USB, or [over Wi-Fi](/docs/wi-fi/).
3. [Mirror and control it](/docs/mirror/).

## What's in the window

- **A tab per device**, with its [live screen](/docs/mirror/), its [second screen](/docs/customer-screen/), its [files](/docs/files/) and its device info. Under the screen are [Logcat](/docs/logcat/), a [Terminal](/docs/terminal/) and [Tests](/docs/maestro/).
- **[All devices](/docs/all-devices/)**: every device as a tile on one board.
- **Web**: [Playwright tests](/docs/web-tests/) in desktop browsers.
- **[Emulators](/docs/emulators/)**: create, start and manage Android emulators and the system images they run on.
- **[Wi-Fi](/docs/wi-fi/)**: pair and connect devices over your network.

## How it connects

ad3-vyu talks to the adb server on `127.0.0.1:5037`, the same one Android Studio uses. If nothing is listening there, it starts the server with the SDK's own adb. It never stops or restarts it.

To mirror a screen, ad3-vyu runs scrcpy-server 5.0.1 on the device. Maestro and Playwright are your own installs: ad3-vyu starts them and shows their output.

See [Device safety](/docs/device-safety/) for what ad3-vyu never does to a device.

## For AI agents

The [agents page](/agents/) lists the facts, paths and rules an agent needs to work next to ad3-vyu. Every docs page is also available as Markdown: put `.md` in place of the trailing slash, as in [/docs/install.md](/docs/install.md). The [llms.txt](/llms.txt) file indexes them.
