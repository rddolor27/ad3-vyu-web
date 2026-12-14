---
title: Install ad3-vyu
description: Requirements, download, first run, updates and uninstalling ad3-vyu on Windows 10 and 11.
---

## Requirements

- **Windows 10 or 11**, 64-bit, with the WebView2 Runtime. Windows 11 includes it; on Windows 10 the installer downloads it if it's missing.
- **The Android SDK platform-tools.** Android Studio installs them. ad3-vyu uses the SDK's adb and never ships its own. It finds the SDK through `ANDROID_HOME`, then `ANDROID_SDK_ROOT`, then `%LOCALAPPDATA%\Android\Sdk`.
- **An Android device** with USB debugging on, or an Android emulator.

## Install

1. Download `ad3-vyu_<version>_x64-setup.exe` from the [download page](/download/) or from [Releases on GitHub](https://github.com/rddolor27/ad3-vyu/releases).
2. Run it. The installer isn't code-signed, so Windows SmartScreen may show "Windows protected your PC". Choose **More info**, then **Run anyway**.
3. Start ad3-vyu from the Start menu.

## First run

ad3-vyu looks for the adb server on `127.0.0.1:5037`. If Android Studio or another tool already runs it, ad3-vyu uses that server. If nothing is listening, ad3-vyu starts it with the SDK's adb.

Then [connect a device](/docs/connect-a-device/) or [start an emulator](/docs/emulators/). Each one opens as a tab.

## For tests (optional)

### Maestro flows

[Maestro flows](/docs/maestro/) need the Maestro CLI and Java 17 or newer. Install Maestro from Git Bash:

```sh
curl -fsSL "https://get.maestro.mobile.dev" | bash
```

ad3-vyu looks for `maestro.bat` on `PATH` and in `.maestro\bin` in your user folder, and for Java in `JAVA_HOME` or in Android Studio's bundled runtime. If it can't find Maestro, the Tests panel says so, with the install command to copy and a **Check again** button.

### Playwright web tests

[Web tests](/docs/web-tests/) need Node.js and a Playwright project with its packages installed (`pnpm install` or `npm install`) and its browsers downloaded (`npx playwright install`). ad3-vyu runs the project's own copy of Playwright.

## Update

Download and run the newer installer.

A build from before the app was renamed (ad3.vyu or tri.scrnz) installs as a separate app. After you install ad3-vyu, uninstall the old one from **Installed apps**.

## Uninstall

Use **Installed apps** in Windows Settings (**Apps & features** on Windows 10). Screenshots, recordings and test runs in `Downloads\ad3-vyu` are left for you to keep or delete. [Files and folders](/docs/files-and-folders/) lists everything ad3-vyu writes.

## Build from source

You need Visual Studio Build Tools 2022 ("Desktop development with C++"), Rust with the MSVC toolchain, Node.js 24, pnpm 10 and the SDK platform-tools. Then, in a clone of the [repository](https://github.com/rddolor27/ad3-vyu):

```sh
pnpm install
pnpm tauri build
```

The installer is written to `src-tauri\target\release\bundle\nsis`.
