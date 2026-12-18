---
title: Terminal
description: Open a device shell from ad3-vyu, or a terminal in your project folder that already targets the device, in PowerShell, Git Bash or Command Prompt on Windows and your own shell on macOS and Linux.
---

**Terminal** is a tab under a device's screen. It has two kinds of terminal. In both, Ctrl+Shift+C and Ctrl+Shift+V copy and paste (⌘C and ⌘V on macOS).

## Device shell

**Device shell** opens an `adb shell` on the device, as an interactive terminal.

## A terminal in your project folder

**Open project folder…** opens a terminal in a folder you choose, already pointed at this device:

- `ANDROID_SERIAL` is set to the device's serial, so `adb`, Gradle and the React Native CLI target this device without a `-s` flag.
- The SDK's platform-tools come first on `PATH`, so `adb` is the SDK's adb.

On Windows, choose the shell: **PowerShell 7**, **Windows PowerShell**, **Git Bash** or **Command Prompt**. On macOS and Linux, it opens your `$SHELL`.

## React Native and Expo

When the folder holds a React Native or Expo project, the terminal starts building and running it on the device right away:

| Project                                            | Command                                            |
| -------------------------------------------------- | -------------------------------------------------- |
| React Native (`react-native` in `package.json`)    | `npx react-native run-android --deviceId <serial>` |
| Expo (`expo` and `react-native` in `package.json`) | `npx expo run:android --device <serial>`           |

Other folders open at a prompt. Either way, the terminal runs exactly what you type.
