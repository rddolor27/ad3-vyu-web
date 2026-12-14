---
title: Emulators
description: Create, start, stop, wipe and delete Android emulators, and manage their system images, from ad3-vyu without opening Android Studio.
---

The **Emulators** button ("Create and manage Android emulators") opens the emulator manager. Emulators started from ad3-vyu run without a window of their own and open as tabs, like devices.

## Start and stop

Each emulator in the list has:

- **Start**: starts from the saved snapshot (quick boot).
- **More ways to start**: **Cold boot** starts from scratch, ignoring the snapshot. **Wipe data and start** erases the emulator's apps and data first; click it again to confirm.
- **Stop**, also in the device tab as **Stop emulator**.
- **Delete emulator**: removes the emulator and everything on it, after **Confirm delete**. Stop it first.

The status bar shows the memory used by the emulators started from ad3-vyu.

## Create an emulator

**Create emulator** asks for:

- **Name**.
- **System image**: the Android version the emulator runs. You can download one from here.
- **Hardware profile**: Phone, Small phone, Tablet, POS terminal 15.6″, POS terminal 10.1″, Handheld POS, or Custom.
- **Screen**: width and height in pixels, and density in dpi.
- **Customer screen (second display)**, with its size, to test [customer screens](/docs/customer-screen/).
- **Advanced**: memory and storage.
- **Start after creating**.

## System images

**System images** lists the Android system images from Google. Filter them by type, show tablet images, or show only the installed ones. **Refresh** checks Google's servers for new and updated images. **Download** installs an image after you read and accept its license (**Accept and download**). **Uninstall** removes it.

These downloads, from Google's servers, are the only internet requests ad3-vyu makes. See [Privacy](/privacy/).

## The emulator's screen

An emulator encodes its screen in software, so ad3-vyu streams it at up to 1280 pixels on the long side to keep the lag low.
