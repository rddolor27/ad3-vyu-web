---
title: Connect over Wi-Fi
description: Pair a device with a code, connect by address, or switch a USB device to Wi-Fi in ad3-vyu.
---

The Wi-Fi button in the tab bar ("Find and connect devices over Wi-Fi") opens **Wi-Fi devices**: the devices adb finds on your network, and three ways to connect one. The PC and the device must be on the same network.

## Devices on your network

ad3-vyu lists what adb's network discovery finds: devices with Wireless debugging on, and devices in adb TCP mode. Each row shows the device's address and how it connects (**Wireless debugging** or **adb over TCP**), with these buttons:

- **Connect** for a device that's ready to connect.
- **Pair** for a device showing a pairing code on its screen.
- **Open** for a connected device, to go to its tab.
- **Disconnect** for a device connected by address.

If the panel says "Network search is off in adb", adb's discovery isn't available on this PC. Connect by address instead.

## Pair with a code

Android 11 and later can connect over Wi-Fi without a cable, through Wireless debugging.

1. On the device, open **Developer options › Wireless debugging**, turn it on, and choose **Pair device with pairing code**.
2. In ad3-vyu, choose **Pair** next to the device and enter the 6-digit code.
3. If the device isn't listed, choose **Pair with a code by address…** and enter the IP address and port shown in the pairing dialog, such as `192.168.1.20:37123`, with the code.

When pairing works, ad3-vyu says "Paired and connected." and opens the device's tab. If it says "Paired. The device connects as soon as adb sees it on the network.", wait a few seconds.

## Connect by address

Under **Connect by address**, enter the device's IP address and port, such as `192.168.1.20:5555`, and choose **Connect**. If ad3-vyu says the device didn't accept this PC, allow debugging in the prompt on the device's screen, or pair it with a code first if it uses Wireless debugging.

## Switch a USB device to Wi-Fi

**Switch a USB device to Wi-Fi** lists the devices connected by cable. **Switch** reads the device's network address, restarts adb on the device in TCP mode on port 5555, and connects to it over Wi-Fi. When ad3-vyu says the device is on Wi-Fi, you can unplug the cable.

TCP mode lasts until the device restarts. Emulators can't be switched.

## Reconnecting and disconnecting

ad3-vyu remembers the devices you connect over Wi-Fi and reconnects them on their own when they show up on the network again; their rows say "reconnects automatically". **Disconnect** forgets the device, so it won't reconnect on its own.

A device connected through Wireless debugging is disconnected from the device itself: turn Wireless debugging off there.
