---
title: Connect a device
description: Turn on USB debugging, accept the prompt, and read the device states ad3-vyu shows next to each device.
---

## Over USB

1. On the device, turn on **Developer options**: on most devices, tap **Build number** seven times in **Settings › About phone**.
2. In **Developer options**, turn on **USB debugging**.
3. Connect the device to the PC with a USB cable that carries data.
4. Accept the **Allow USB debugging?** prompt on the device.

The device opens as a tab. ad3-vyu sees what the adb server sees: a device listed by `adb devices` shows up in ad3-vyu too.

To connect without a cable, see [Connect over Wi-Fi](/docs/wi-fi/). Emulators are covered in [Emulators](/docs/emulators/).

## Device states

The square next to a device's name shows its state: green when it's online, amber while it's connecting, red when it needs you, and gray when it's gone. A label names any state other than online.

| Label                                              | Meaning                                   | What to do                                                                                                          |
| -------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| (none, green)                                      | Online                                    | Nothing. The screen and logcat start.                                                                               |
| **unauthorized**                                   | The device hasn't accepted this PC        | Accept the USB debugging prompt on the device.                                                                      |
| **authorizing**, **connecting**                    | The device is still connecting            | Wait a moment.                                                                                                      |
| **offline**                                        | adb lost the device                       | Reconnect the USB cable. Ports directly on the PC are more reliable than hub ports.                                 |
| **no-permissions**                                 | adb isn't allowed to talk to the device   | Reconnect the device and check its USB driver.                                                                      |
| **starting**                                       | An emulator is booting                    | Its screen appears once Android has booted, usually within a minute. The first boot of a new emulator takes longer. |
| **disconnected**, **stopped**                      | The device or emulator went away          | The tab closes shortly unless it comes back.                                                                        |
| Another mode, such as **recovery** or **sideload** | The device isn't running Android normally | Restart it into Android.                                                                                            |

## When a USB link drops

USB links drop now and then, more often through hubs. ad3-vyu treats a drop as temporary: when the device comes back, its screen and logcat reconnect on their own.

More fixes are in [Troubleshooting](/docs/troubleshooting/).
