---
title: Mirror and control a device
description: Use a device's live screen in ad3-vyu with the mouse and keyboard, and the toolbar for Back, Home, power, volume, rotation and capture.
---

Each device tab opens on **Screen**: a live mirror of the device's main display. Your clicks and keys go to the device.

## Mouse and keyboard

- **Click** to tap, **drag** to swipe, and use the **mouse wheel** to scroll.
- **Right-click** is Back. **Middle-click** is Home.
- **Type** while the screen has focus, and the keys go to the device. [Keyboard and mouse shortcuts](/docs/keyboard-shortcuts/#on-a-devices-screen) lists which modifier keys reach it.
- **Ctrl+V** (**⌘V** on macOS) sends your computer's clipboard to the device and pastes it. Text you copy on the device lands on your computer's clipboard.
- **Drop an `.apk` file** on the screen to install it. See [Apps](/docs/apps/).

## The toolbar

| Button                  | What it does                                                                                 |
| ----------------------- | -------------------------------------------------------------------------------------------- |
| Back, Home, Recent apps | The Android navigation buttons.                                                              |
| Power                   | Turns the screen off, or on again.                                                           |
| Volume down, Volume up  | The volume keys.                                                                             |
| Rotate device           | Rotates the screen.                                                                          |
| Rotation lock           | **Lock in portrait**, **Lock in landscape**, or **Auto-rotate** to unlock.                   |
| Screenshot              | Saves the screen to Downloads and copies it to the clipboard. See [Capture](/docs/capture/). |
| Record                  | Records the screen to an MP4 until you choose **Stop recording**.                            |
| Reset video             | Asks the device for a fresh key frame, if the picture looks wrong.                           |

The readout at the right shows the stream size and the lag, such as `1280×720 · lag 0`.

## Rotation lock

**Lock in portrait** and **Lock in landscape** keep the device in that orientation, even in apps that ask for the other one, and the lock stays after a reboot. **Auto-rotate** unlocks: the rotation sensor and apps decide again.

On Android 10 and later the lock holds in every app. On older versions, apps that ask for an orientation still rotate.

The rotation lock is the one feature that changes a device setting, and only when you pick it.

## Power

**Power** turns the screen off with the sleep key. To turn it on again, ad3-vyu presses the power key only after the device reports that it's asleep, so it never turns off a screen it meant to wake. See [Device safety](/docs/device-safety/).

## Emulators

An emulator encodes its screen in software, so ad3-vyu streams it at up to 1280 pixels on the long side to keep the lag low. Devices stream at their own size.

A still screen sends no new frames. That's normal: the mirror updates as soon as something on the screen changes.

## Screen, Files and Info

The switch at the top right of a device tab shows **Screen**, [Files](/docs/files/) or **Info**: the device's serial, model, product, device name and adb transport id.
