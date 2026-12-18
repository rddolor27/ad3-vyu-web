---
title: Troubleshooting
description: Fixes for common problems in ad3-vyu on Windows, macOS and Linux, from devices that don't show up to a still mirror, Wi-Fi connections, Maestro and Playwright.
---

## The app won't install or open

The Windows and macOS builds aren't code-signed yet.

- **Windows**: SmartScreen warns about the installer. Choose **More info**, then **Run anyway**.
- **macOS**: if macOS won't open the app, run `xattr -dr com.apple.quarantine /Applications/ad3-vyu.app` once.

Check the download's SHA-256 against the one on the [download page](/download/) first if you like.

## A device doesn't show up

- Check that USB debugging is on, and that the cable carries data: some cables only charge.
- Run `adb devices` in a terminal. ad3-vyu shows what the adb server shows, so a device missing there is missing in ad3-vyu too. On Windows, some devices need their maker's USB driver.
- Try a USB port directly on the computer rather than a hub.

## A device says unauthorized

Accept the **Allow USB debugging?** prompt on the device. If no prompt appears, unplug the device, choose **Revoke USB debugging authorizations** in its Developer options, and plug it in again.

## A device says no-permissions

adb isn't allowed to open the device's USB connection. Set up [USB access](/docs/connect-a-device/#usb-access) for your system, then plug the device in again.

## A device keeps going offline

Reconnect the cable, preferably to a port directly on the computer. ad3-vyu reconnects the screen and logcat when the device comes back. See [Connect a device](/docs/connect-a-device/#device-states).

## The computer goes offline with a device

If the computer and its emulators lose their internet when you turn on airplane mode or turn off Wi-Fi on a device, that device is probably USB tethering. Tethering turns the device into a network adapter for the computer (a "Remote NDIS" Ethernet adapter in Windows), and the computer can send its traffic through it instead of Wi-Fi. ad3-vyu marks a tethering device with a warning on its tab.

- Turn off USB tethering on the device, under **Hotspot & tethering** in its network settings. adb only needs USB debugging.
- Reconnect the computer to its Wi-Fi.
- Restart any emulator that started while the computer was online through the device: an emulator keeps the DNS servers the computer had when it started.

## The mirror doesn't change

A still screen sends no new frames, so the mirror only updates when something on the device changes. Touch the screen to check. If the picture looks wrong, choose **Reset video** in the toolbar to ask the device for a fresh key frame.

## The screen says the web view can't decode H.264

On Linux, the mirror decodes video in WebKitGTK, which needs WebCodecs and GStreamer's codecs. On Debian and Ubuntu, install `gstreamer1.0-libav` and `gstreamer1.0-plugins-good`, then restart ad3-vyu.

## An emulator's mirror looks smaller

On purpose: an emulator encodes its screen in software, so ad3-vyu streams it at up to 1280 pixels on the long side to keep the lag low.

## Wi-Fi

- **"Network search is off in adb"**: adb's network discovery isn't available on this computer. Connect by address instead.
- **The device didn't accept this computer**: allow debugging in the prompt on the device, or pair it with a code first if it uses Wireless debugging.
- **The device didn't answer at its address**: check that the computer and the device are on the same network.

More in [Connect over Wi-Fi](/docs/wi-fi/).

## Maestro

- **"Maestro isn't installed"**: install it from Git Bash on Windows or a terminal on macOS and Linux, then choose **Check again**. ad3-vyu looks for Maestro (`maestro.bat` on Windows, `maestro` elsewhere) on `PATH` and in `.maestro/bin` in your home folder.
- **Installed but not found, on macOS or Linux**: started from the Dock, Finder or a desktop launcher, ad3-vyu takes `PATH` and `JAVA_HOME` from your login shell, but only if the shell answers within 5 seconds. Otherwise, start ad3-vyu from a terminal.
- **Java**: Maestro needs Java 17 or newer. If ad3-vyu finds no `JAVA_HOME` and no Android Studio runtime, Maestro uses the `java` on `PATH`.
- **Run is disabled**: choose a flows folder with flows in it, wait for the device's current run to end, and close Maestro Studio.

## Playwright

- **Chrome or Edge isn't listed**: add projects with `channel: 'chrome'` or `channel: 'msedge'` to `playwright.config`.
- **A browser fails to start**: download the project's browsers with `npx playwright install`.
- **Run is disabled**: choose a project and check at least one browser.

## Still stuck

Open an issue on [GitHub](https://github.com/rddolor27/ad3-vyu/issues) with what you did, what happened, and the log file `ad3-vyu.log`, from:

- Windows: `%LOCALAPPDATA%\io.github.rddolor27.ad3-vyu\logs\`
- macOS: `~/Library/Logs/io.github.rddolor27.ad3-vyu/`
- Linux: `~/.local/share/io.github.rddolor27.ad3-vyu/logs/`
