---
title: Install ad3-vyu
description: Requirements, download, first run, updates and uninstalling ad3-vyu on Windows, macOS and Linux.
---

## Requirements

- **Windows 10 or 11, macOS or Linux.** Windows needs the WebView2 Runtime: Windows 11 includes it, and on Windows 10 the installer downloads it if it's missing.
- **The Android SDK platform-tools.** Android Studio installs them. ad3-vyu uses the SDK's adb and never ships its own. It finds the SDK through `ANDROID_HOME`, then `ANDROID_SDK_ROOT`, then Android Studio's default folder:
  - Windows: `%LOCALAPPDATA%\Android\Sdk`
  - macOS: `~/Library/Android/sdk`
  - Linux: `~/Android/Sdk`
- **An Android device** with USB debugging on, or an Android emulator.

On macOS and Linux, ad3-vyu started from the Dock, Finder or a desktop launcher reads `PATH`, `ANDROID_HOME`, `ANDROID_SDK_ROOT` and `JAVA_HOME` from your login shell, so tools installed with Homebrew or nvm are found.

On Linux, the screen mirror decodes H.264 in the system web view, WebKitGTK. That needs a WebKitGTK with WebCodecs, and GStreamer's codecs: `gstreamer1.0-libav` and `gstreamer1.0-plugins-good` on Debian and Ubuntu.

## Install

Download the build for your computer from the [download page](/download/) or from [Releases on GitHub](https://github.com/rddolor27/ad3-vyu/releases):

| System  | x64                                            | ARM64                          |
| ------- | ---------------------------------------------- | ------------------------------ |
| Windows | `_x64-setup.exe`                               | `_arm64-setup.exe`             |
| macOS   | `_x64.dmg` (Intel)                             | `_aarch64.dmg` (Apple silicon) |
| Linux   | `_amd64.deb`, `.x86_64.rpm`, `_amd64.AppImage` | `_arm64.deb`, `.aarch64.rpm`   |

- **Windows**: run the installer. It isn't code-signed, so SmartScreen may show "Windows protected your PC". Choose **More info**, then **Run anyway**.
- **macOS**: open the `.dmg` and drag **ad3-vyu** to **Applications**. The app isn't signed: if macOS won't open it, run `xattr -dr com.apple.quarantine /Applications/ad3-vyu.app` once in Terminal.
- **Linux**: install the `.deb` or `.rpm` with your package manager, or make the `.AppImage` executable and run it. For USB devices, adb needs udev rules: see [USB access](/docs/connect-a-device/#usb-access).

## First run

ad3-vyu uses the adb server on `127.0.0.1:5037` if Android Studio or another tool already runs it. If nothing is listening, ad3-vyu starts it with the SDK's adb.

Then [connect a device](/docs/connect-a-device/) or [start an emulator](/docs/emulators/). Each one opens as a tab.

## For tests (optional)

### Maestro flows

[Maestro flows](/docs/maestro/) need the Maestro CLI and Java 17 or newer. Install Maestro from Git Bash on Windows, or from a terminal on macOS and Linux:

```sh
curl -fsSL "https://get.maestro.mobile.dev" | bash
```

ad3-vyu looks for Maestro (`maestro.bat` on Windows, `maestro` elsewhere) on `PATH` and in `.maestro/bin` in your home folder. It looks for Java in `JAVA_HOME`, then in Android Studio's bundled runtime:

- Windows: `C:\Program Files\Android\Android Studio\jbr`
- macOS: `/Applications/Android Studio.app/Contents/jbr/Contents/Home`, or the same under `~/Applications`
- Linux: `/opt/android-studio/jbr`, `~/android-studio/jbr` or `/snap/android-studio/current/jbr`

If it can't find Maestro, the Tests panel says so, with the install command to copy and a **Check again** button.

### Playwright web tests

[Web tests](/docs/web-tests/) need Node.js and a Playwright project with its packages installed (`pnpm install` or `npm install`) and its browsers downloaded (`npx playwright install`). ad3-vyu runs the project's own copy of Playwright.

## Update

Install the newer build the same way.

On Windows, a build from before the app was renamed (ad3.vyu or tri.scrnz) installs as a separate app. After you install ad3-vyu, uninstall the old one from **Installed apps**.

## Uninstall

- **Windows**: uninstall it from **Installed apps** in Settings.
- **macOS**: move **ad3-vyu** from **Applications** to the Trash.
- **Linux**: remove the package with your package manager, or delete the `.AppImage`.

Screenshots, recordings and test runs in `Downloads/ad3-vyu` stay. [Files and folders](/docs/files-and-folders/) lists everything ad3-vyu writes.

## Build from source

You need Rust, Node.js 24, pnpm 10 and the SDK platform-tools, plus:

- **Windows**: Visual Studio Build Tools 2022 ("Desktop development with C++") and Rust's MSVC toolchain.
- **macOS**: the Xcode Command Line Tools (`xcode-select --install`).
- **Linux** (Debian, Ubuntu): `sudo apt install libwebkit2gtk-4.1-dev libayatana-appindicator3-dev librsvg2-dev libxdo-dev libssl-dev`. For other distributions, see Tauri's [prerequisites](https://v2.tauri.app/start/prerequisites/).

Then, in a clone of the [repository](https://github.com/rddolor27/ad3-vyu):

```sh
pnpm install
pnpm tauri build
```

The builds are written to `src-tauri/target/release/bundle/`: `nsis/` on Windows, `macos/` and `dmg/` on macOS, `deb/`, `rpm/` and `appimage/` on Linux.
