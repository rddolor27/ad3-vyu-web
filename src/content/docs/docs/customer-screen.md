---
title: Second screens
description: See a device's second screen, such as an Android POS terminal's customer display, live next to its main screen in ad3-vyu, record both, or test one on an emulator.
---

Many Android point-of-sale (POS) terminals, and some kiosks, have a second display, often facing the customer. ad3-vyu finds it and mirrors it next to the main screen. The app calls it the customer screen.

## How it's found

ad3-vyu treats a display as a second screen when it:

- isn't the main display (its id isn't 0),
- is a presentation display, the kind Android apps draw customer-facing content on,
- is switched on, and
- wasn't created by a screen-mirroring or screen-sharing tool, or by the shell.

The second screen appears when a display like that turns up, and goes away when it does.

## View only

The second screen is **view only**: clicks and keys aren't sent to it.

**Show the customer screen** and **Hide the customer screen** toggle it in the device tab. In [All devices](/docs/all-devices/), drag the divider between a device's two screens to resize them.

## Recording both screens

**Record both** records the main and second screens side by side in one MP4. See [Capture](/docs/capture/).

## Emulators with a second screen

When you [create an emulator](/docs/emulators/), you can give it a second display, with the size you choose. It's mirrored like a real one.
