---
title: Device safety
description: What ad3-vyu never does to a device or to the adb server, and why, including the wake key that puts some Android POS terminals to sleep.
---

ad3-vyu is made for test devices that stay connected all day, next to Android Studio. These rules hold in every version, with no setting to turn them off.

## Keys and displays

- **It never sends the wake key** (`KEYCODE_WAKEUP`, 224). On some POS terminals, that key toggles the screen and puts an awake device to sleep. Mirroring tools that send it on every interaction make those screens go dark.
- **It never switches the displays' power** with scrcpy's display-power message. On Android 10 to 13 that message switches every physical display, the second screen included.
- **Power is never pressed blindly.** The Power button turns the screen off with the sleep key (`KEYCODE_SLEEP`). It sends the power key only after the device reports that it's asleep, so it can't turn off a screen it meant to wake.

## The adb server

- **It never stops or restarts the adb server**, so Android Studio and other tools keep their connections.
- **It uses only the SDK's adb**, found through `ANDROID_HOME`, `ANDROID_SDK_ROOT` or [Android Studio's default SDK folder](/docs/install/#requirements), and starts the server only when nothing is listening on `127.0.0.1:5037`.

## Logs and settings

- **It never clears the device's log.** Clear in [Logcat](/docs/logcat/) only empties ad3-vyu's list.
- **It doesn't change device settings**, such as stay awake, show touches or the screen timeout. The one exception is the [rotation lock](/docs/mirror/#rotation-lock), and only when you pick it.

## Sessions

- **It cleans up after itself.** When a mirror session ends, ad3-vyu closes its connections in order and makes sure the scrcpy server on the device has stopped.
- **It treats a dropped USB link as temporary** and reconnects when the device comes back.

## Test runs

- **Risky flow steps are flagged** before a [Maestro run](/docs/maestro/): power keys, airplane mode, rotation, mocked locations and clearing another app's data.
- **Your clicks are blocked** while Maestro drives a device, until you allow them.
