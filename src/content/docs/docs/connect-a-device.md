---
title: Connect a device
description: Turn on USB debugging, accept the prompt, set up USB access on Windows, macOS or Linux, and read the device states ad3-vyu shows next to each device.
---

## Over USB

1. On the device, turn on **Developer options**: on most devices, tap **Build number** seven times in **Settings › About phone**.
2. In **Developer options**, turn on **USB debugging**.
3. Connect the device to the computer with a USB cable that carries data.
4. Accept the **Allow USB debugging?** prompt on the device.

The device opens as a tab. ad3-vyu sees what the adb server sees: a device listed by `adb devices` shows up in ad3-vyu too.

To connect without a cable, see [Connect over Wi-Fi](/docs/wi-fi/). Emulators are covered in [Emulators](/docs/emulators/).

## USB access

- **Windows**: some devices need their maker's USB driver.
- **macOS**: no driver needed.
- **Linux**: without udev rules, adb lists the device as "no permissions". On Debian and Ubuntu, run `sudo apt install android-sdk-platform-tools-common` and `sudo usermod -aG plugdev $LOGNAME`, then log out and back in, and plug the device in again.

## Device states

The square next to a device's name shows its state: green when it's online, amber while it's connecting, red when it needs you, and gray when it's gone. A label names any state other than online.

| Label                                              | Meaning                                   | What to do                                                                                                          |
| -------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| (none, green)                                      | Online                                    | Nothing. The screen and logcat start.                                                                               |
| **unauthorized**                                   | The device hasn't accepted this computer  | Accept the USB debugging prompt on the device.                                                                      |
| **authorizing**, **connecting**                    | The device is still connecting            | Wait a moment.                                                                                                      |
| **offline**                                        | adb lost the device                       | Reconnect the USB cable. Ports directly on the computer are more reliable than hub ports.                           |
| **no-permissions**                                 | adb isn't allowed to talk to the device   | Set up [USB access](#usb-access), then reconnect the device.                                                        |
| **starting**                                       | An emulator is booting                    | Its screen appears once Android has booted, usually within a minute. The first boot of a new emulator takes longer. |
| **disconnected**, **stopped**                      | The device or emulator went away          | The tab closes shortly unless it comes back.                                                                        |
| Another mode, such as **recovery** or **sideload** | The device isn't running Android normally | Restart it into Android.                                                                                            |

## When a USB link drops

When the device comes back, its screen and logcat reconnect on their own. Links drop more often through USB hubs.

More fixes are in [Troubleshooting](/docs/troubleshooting/).
