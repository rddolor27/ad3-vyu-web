---
title: Customer screens
description: For POS developers. See a terminal's customer screen (second display) live next to its main screen in ad3-vyu, record both, or use an emulator.
---

Many POS terminals have a second display that faces the customer. ad3-vyu finds it and mirrors it next to the main screen, so you can check what the customer sees without walking round the counter.

## How it's found

ad3-vyu treats a display as a customer screen when it:

- isn't the main display (its id isn't 0),
- is a presentation display, the kind Android apps draw customer-facing content on,
- is switched on, and
- wasn't created by a screen-mirroring or screen-sharing tool, or by the shell.

The customer screen appears when a display like that turns up, and goes away when it does.

## View only

The customer screen is **view only**: clicks and keys aren't sent to it. Use the main screen to drive the app; the customer screen shows the result.

**Show the customer screen** and **Hide the customer screen** toggle it in the device tab. In [All devices](/docs/all-devices/), drag the divider between a device's two screens to resize them.

## Recording both screens

**Record both** records the main and customer screens side by side in one MP4. See [Capture](/docs/capture/).

## Emulators with a customer screen

When you [create an emulator](/docs/emulators/), you can give it a customer screen as a second display, with the size you choose. It's mirrored like a real one.
