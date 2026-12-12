---
title: Apps
description: Install an APK by dropping it on a device's screen, and restart, force stop or clear the data of your app from ad3.vyu.
---

## Install an APK

Drop an `.apk` file on a device's screen, or choose **Install APK…** in the app menu. ad3.vyu installs it with `pm install -r -t -d`: it replaces an installed version, accepts test builds and allows a lower version code.

## Choose your app

**Choose app**, in the device header, opens the app menu. Pick the app you're testing in **Choose your app**: the list shows the apps installed on the device. **Change app…** picks another one.

The app you choose is the one these work on:

| Action      | What it does                                                  |
| ----------- | ------------------------------------------------------------- |
| Restart app | Stops the app and starts it again from its launcher activity. |
| Force stop  | Stops the app.                                                |
| Clear data… | Erases the app's data and cache, after you confirm.           |

It's also the app that [Only my app](/docs/logcat/) in Logcat filters for.
