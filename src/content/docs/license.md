---
title: License and third-party software
description: ad3-vyu's Apache 2.0 license, the third-party software it ships with, and the programs it starts but doesn't include.
---

## ad3-vyu

ad3-vyu is licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). Every build ships `LICENSE`, `NOTICE` and `THIRD-PARTY-NOTICES.txt` with the app. The source code is on [GitHub](https://github.com/rddolor27/ad3-vyu).

## Shipped with ad3-vyu

- **scrcpy-server 5.0.1**, the unmodified server from [scrcpy](https://github.com/Genymobile/scrcpy) (Copyright (C) 2018 Genymobile, Copyright (C) 2018-2026 Romain Vimont; Apache License 2.0). Its SHA-256 is `764eb6f79811d5211fe9df341120882ba9994c7a61b897d7bf3fb662e53bc536`.
- **Open-source libraries**: Rust crates (mostly MIT or Apache-2.0), the Rust standard library, the Microsoft WebView2 loader (Windows), and JavaScript packages such as React and xterm.js. [THIRD-PARTY-NOTICES.txt](https://github.com/rddolor27/ad3-vyu/blob/main/THIRD-PARTY-NOTICES.txt) lists each one with its license text. A few of the crates are under the Mozilla Public License 2.0; ad3-vyu uses them unmodified, and the notices file links to their source code.

## Used, not shipped

ad3-vyu starts these programs when you use the matching feature. You install them separately, and they keep their own licenses; ad3-vyu doesn't include or change them.

| Program                                                                         | Used for                            | License                                                             |
| ------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------- |
| [Android SDK](https://developer.android.com/studio) platform-tools and emulator | Devices and emulators               | Android Software Development Kit License Agreement                  |
| Android system images                                                           | Emulators                           | Their own license, which you accept in the app before each download |
| [Maestro](https://github.com/mobile-dev-inc/maestro)                            | Maestro flows                       | Apache License 2.0                                                  |
| [Playwright](https://github.com/microsoft/playwright)                           | Web tests (your project's copy)     | Apache License 2.0                                                  |
| [Camoufox](https://github.com/daijro/camoufox) (coming next)                    | Web tests in an anti-detect browser | Browser: Mozilla Public License 2.0; Python package: MIT            |

## Trademarks

Android is a trademark of Google LLC. Windows is a trademark of the Microsoft group of companies. macOS is a trademark of Apple Inc. Linux is the registered trademark of Linus Torvalds in the U.S. and other countries. ad3-vyu is not affiliated with or endorsed by any of them.

## This website

This website is built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build) (MIT License) and uses the [Quicksand](https://github.com/andrew-paglinawan/QuicksandFamily) typeface (SIL Open Font License 1.1).
