---
title: Run Maestro flows
description: Run Maestro flows on a device from ad3.vyu's Tests panel, with test data, pre-run warnings, live output, screenshots and one-click reruns.
---

**Tests** is a tab under each device's screen. It runs [Maestro](https://maestro.dev) flows on that device and keeps every run's results. Maestro is your own install: see [Install](/docs/install/#maestro-flows).

## Choose the flows

1. Choose **Choose flows folder…** and pick a folder of Maestro flows: YAML files with an `appId` line. If the folder has a `.maestro` folder inside, that one is used.
2. Check the flows to run. With none checked, **Run all** runs every flow.

**Change…** picks another folder, and the refresh button reads the folder again.

## Test data

Type test data in **Test data**, one `KEY=value` per line, such as `USERNAME=cashier`. Flows use them as `${KEY}`. ad3.vyu keeps them in memory until it closes and never saves them.

## Run

**Run all**, or **Run 1 flow** or **Run N flows** when some are checked, starts the run. **Stop** ends it.

Before a run, ad3.vyu reads the flows and lists warnings for steps that:

- press the wake key or the power key,
- change airplane mode or the rotation setting,
- mock the device's location, or
- clear another app's data.

The run still starts; the warnings show with it, so you can check them.

## While Maestro drives the device

The device's screen shows a banner, "Maestro is driving this device", and your clicks on the screen are blocked so they don't disturb the run. **Allow my clicks** lets them through; **Block my clicks** stops them again.

[Logcat](/docs/logcat/) marks where the run starts and ends.

## Results

Each run lists its passed and failed flows, failure messages, screenshots and live output. **Run again** repeats it with the same flows and test data. **Files** opens the run's folder: the JUnit report, logs and screenshots, in `Downloads\ad3-vyu\runs`.

## Maestro Studio

**Maestro Studio** opens Maestro Studio for this device, to build flows by clicking through your app. A flow run and Maestro Studio can't drive the same device at once: close Studio before a run.

## If Maestro isn't found

The panel says "Maestro isn't installed", with the install command and a **Copy** button. Install Maestro from Git Bash, then choose **Check again**. Maestro also needs Java 17 or newer: ad3.vyu uses `JAVA_HOME` or Android Studio's bundled runtime, and otherwise the `java` on `PATH`.

To run the same flows on several devices at once, see [Run flows on every device](/docs/maestro-all-devices/).
