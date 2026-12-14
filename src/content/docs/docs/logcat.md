---
title: Logcat
description: Read a device's live log in ad3-vyu, filtered by level, tag, text, regular expression or app, without clearing the device's own log.
---

**Logcat** is the first tab under a device's screen. It streams the device's log live, one panel per device.

## Filters

| Control       | What it does                                                                                                          |
| ------------- | --------------------------------------------------------------------------------------------------------------------- |
| Minimum level | Shows lines at this level and above: Verbose, Debug, Info, Warn, Error or Fatal.                                      |
| Tag           | Shows lines whose tag matches.                                                                                        |
| Search        | Shows lines that contain the text.                                                                                    |
| `.*`          | Treats the search as a regular expression. If the expression is invalid, the panel says "Filter not applied" and why. |
| Only my app   | Shows only the lines of the app you chose in the app menu. It's off until you choose an app. See [Apps](/docs/apps/). |

**Ctrl+Shift+L** puts the cursor in the Search box.

## Pause and Clear

- **Pause** freezes the list so you can read it; new lines keep arriving behind it. **Resume** shows them.
- **Clear** empties the list. The device's own log is untouched: ad3-vyu never clears it.

The line count is at the right. If the device logs faster than the panel can show, the lines that didn't fit are counted as skipped.

## Test run markers

When a [Maestro run](/docs/maestro/) starts and ends, ad3-vyu adds a marker line to the panel, tagged `ad3-vyu`: "▶ Maestro run started" and "■ Maestro run ended", with how it ended. Markers show whatever the filter, so you can find where a run's lines begin and end. They're added in ad3-vyu only; nothing is written to the device's log.

## If logcat stops

If the device disconnects, the panel picks up again when it comes back. If it says "Logcat unavailable", choose **Retry**.
