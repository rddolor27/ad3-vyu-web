---
title: Troubleshooting
description: Fixes for common problems in ad3-vyu, from devices that don't show up to a still mirror, Wi-Fi connections, Maestro and Playwright.
---

## The installer is blocked

Windows SmartScreen warns about installers that aren't code-signed, and ad3-vyu's isn't yet. Choose **More info**, then **Run anyway**. Check the installer's SHA-256 against the one on the [download page](/download/) first if you like.

## A device doesn't show up

- Check that USB debugging is on, and that the cable carries data: some cables only charge.
- Run `adb devices` in a terminal. ad3-vyu shows what the adb server shows, so a device missing there is missing in ad3-vyu too. On Windows, some devices need their maker's USB driver.
- Try a USB port directly on the PC rather than a hub.

## A device says unauthorized

Accept the **Allow USB debugging?** prompt on the device. If no prompt appears, unplug the device, choose **Revoke USB debugging authorizations** in its Developer options, and plug it in again.

## A device keeps going offline

Reconnect the cable, preferably to a port directly on the PC. ad3-vyu reconnects the screen and logcat when the device comes back. See [Connect a device](/docs/connect-a-device/#device-states).

## The PC goes offline with a device

If the PC and its emulators lose their internet when you turn on airplane mode or turn off Wi-Fi on a device, that device is probably USB tethering. Tethering turns the device into a network adapter for the PC (a "Remote NDIS" Ethernet adapter in Windows), and Windows prefers it to Wi-Fi, so the PC's traffic goes through the device. ad3-vyu marks a tethering device with a warning on its tab.

- Turn off USB tethering on the device, under **Hotspot & tethering** in its network settings. adb only needs USB debugging.
- Reconnect the PC to its Wi-Fi.
- Restart any emulator that started while the PC was online through the device: an emulator keeps the DNS servers the PC had when it started.

## The mirror doesn't change

A still screen sends no new frames, so the mirror only updates when something on the device changes. Touch the screen to check. If the picture looks wrong, choose **Reset video** in the toolbar to ask the device for a fresh key frame.

## An emulator's mirror looks smaller

On purpose: an emulator encodes its screen in software, so ad3-vyu streams it at up to 1280 pixels on the long side to keep the lag low.

## Wi-Fi

- **"Network search is off in adb"**: adb's network discovery isn't available on this PC. Connect by address instead.
- **The device didn't accept this PC**: allow debugging in the prompt on the device, or pair it with a code first if it uses Wireless debugging.
- **The device didn't answer at its address**: check that the PC and the device are on the same network.

More in [Connect over Wi-Fi](/docs/wi-fi/).

## Maestro

- **"Maestro isn't installed"**: install it from Git Bash, then choose **Check again**. ad3-vyu looks for `maestro.bat` on `PATH` and in `.maestro\bin` in your user folder.
- **Java**: Maestro needs Java 17 or newer. If ad3-vyu finds no `JAVA_HOME` and no Android Studio runtime, Maestro uses the `java` on `PATH`.
- **Run is disabled**: choose a flows folder with flows in it, wait for the device's current run to end, and close Maestro Studio.

## Playwright

- **Chrome or Edge isn't listed**: add projects with `channel: 'chrome'` or `channel: 'msedge'` to `playwright.config`.
- **A browser fails to start**: download the project's browsers with `npx playwright install`.
- **Run is disabled**: choose a project and check at least one browser.

## Still stuck

Open an issue on [GitHub](https://github.com/rddolor27/ad3-vyu/issues) with what you did, what happened, and the log file: `%LOCALAPPDATA%\io.github.rddolor27.ad3-vyu\logs\ad3-vyu.log`.
