---
title: Privacy
description: 'What ad3-vyu and this website collect, which is nothing: no account, no telemetry, no analytics, and only the network connections the app needs.'
---

## The app

ad3-vyu has no account, no telemetry and no analytics. It doesn't send your screens, logs, files or test results anywhere.

The connections it makes:

| Connection                                           | When                                                       | Why                                                                |
| ---------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------ |
| The adb server on `127.0.0.1:5037`, on your computer | While it runs                                              | To reach your devices                                              |
| Loopback ports on `127.0.0.1`, on your computer      | While a screen is mirrored                                 | To pass video and input between ad3-vyu's own parts                |
| Devices on your local network                        | When adb finds devices over Wi-Fi and when you connect one | adb's own network discovery and connections, run by the adb server |
| Google's servers (`dl.google.com`)                   | Only when you list, download or update system images       | To get the Android system images you ask for                       |

Everything ad3-vyu saves stays on your computer: its settings, its log, your screenshots, recordings and test runs. [Files and folders](/docs/files-and-folders/) lists where. Maestro test data is kept in memory and never saved.

The Android SDK, Maestro and Playwright are separate programs with their own privacy terms.

## This website

This website is a static site. It sets no cookies and runs no analytics or tracking scripts, and its fonts are served from the site itself. The host keeps standard server logs, which can include visitors' IP addresses.

The download links point to GitHub, which serves the downloads under the [GitHub Privacy Statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).

## Questions

Open an issue on [GitHub](https://github.com/rddolor27/ad3-vyu/issues).
