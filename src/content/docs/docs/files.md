---
title: Device files
description: Browse a device's files in ad3-vyu, open them on your computer, upload, save, create and delete, including the private data of debuggable apps.
---

**Files**, at the top right of a device tab, shows the device's files as a tree with each entry's name, permissions and date.

## Find a folder

- Double-click a folder to expand it, or use the arrow keys.
- Type a device path in the path box, such as `/sdcard/Download`, and press Enter.
- The quick buttons go to `/sdcard`, `/sdcard/Download` and `/data/local/tmp`.
- **Synchronize** (F5) reloads every open folder from the device. **Collapse All** closes them.

## Work with files

| Action               | How                                                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Open                 | Double-click a file or press Enter. It's copied to your computer and opened with its default app. Program files are only copied, never run. |
| Save As…             | Saves the selection to a folder on your computer (Ctrl+S, ⌘S on macOS).                                                                     |
| Upload…              | Copies files from your computer into the selected folder. You can also drop files on a folder.                                              |
| New Folder, New File | Creates a folder or an empty file in the selected folder.                                                                                   |
| Copy Path            | Copies the full device path (Ctrl+C, ⌘C on macOS).                                                                                          |
| Delete               | Deletes the selection after you confirm (Del).                                                                                              |

Right-click an entry for the same actions.

Top-level folders, the main storage folders and the folder that holds every app's data are never deleted.

## App data

Android keeps an app's private files out of reach of adb. For apps built as debuggable, such as your debug builds, ad3-vyu reaches them through `run-as`, as Android Studio does. Enter the package name in the **App data** box and choose **Show app data**. A `run-as` badge shows while you work in that app's folder.
