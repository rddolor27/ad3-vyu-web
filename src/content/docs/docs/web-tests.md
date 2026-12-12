---
title: Run Playwright web tests
description: Run a Playwright project's tests in Chromium, Chrome and Edge from ad3.vyu's Web tab, record new tests, and open reports and UI mode.
---

The **Web** tab runs a [Playwright](https://playwright.dev) project's tests in desktop browsers. ad3.vyu uses the project's own copy of Playwright: see [Install](/docs/install/#playwright-web-tests).

## Choose the project

**Choose project…** picks a folder with a `playwright.config` file and `@playwright/test` installed. ad3.vyu lists its browsers and spec files. **Change…** picks another project, and the refresh button lists them again.

## Pick what to run

- **Browsers**: the projects in `playwright.config`. Chrome and Edge show here once the config has projects with `channel: 'chrome'` or `channel: 'msedge'`.
- **Spec files**: check the files to run. None checked runs them all.
- **Filter tests**: a test title or a regular expression, such as `login`.
- **Show the browser windows**: runs the browsers with their windows visible.

**Run on N browsers** starts one run per browser, side by side. **Stop** ends the runs started together.

## Results

Each run shows its status, its passed and failed counts and how long it took, with:

- **Report**: serves Playwright's HTML report and opens it in your browser.
- **Files**: the run's folder, with the JUnit report, logs and screenshots, in `Downloads\ad3-vyu\runs`.
- **Run again**: repeats the run with the same choices.

## Record a test

Under **Record a test**, enter the address to record on, pick a browser, and choose **Record**. Playwright's code generator opens the address and writes a test from your clicks.

## UI mode

**Open UI mode** opens Playwright's UI mode, to pick, watch and debug tests.

## Coming next

Web tests in anti-detect browsers, starting with [Camoufox](https://camoufox.com), a Firefox build that controls its browser fingerprint. It isn't in ad3.vyu yet.
