---
title: “VoxelPort can't be opened” on a Mac
short: Mac won't open it
description: Fix "VoxelPort can't be opened because Apple cannot check it for malicious software" and the "damaged" message on macOS.
blurb: Get past Gatekeeper the first time.
time: 2 min
---
VoxelPort is not signed with an Apple Developer ID yet, so macOS's Gatekeeper blocks the first launch. This is expected, and you only have to allow it once.

## macOS 15 Sequoia or newer

1. Try to open VoxelPort, then press **Done** on the message.
2. Open **System Settings › Privacy & Security**.
3. Scroll to *“VoxelPort” was blocked to protect your Mac* and press **Open Anyway**.
4. Press **Open Anyway** again and enter your password.

## macOS 14 Sonoma or older

Right-click (Control-click) **VoxelPort** in **Applications**, choose **Open**, then **Open**.

## “VoxelPort is damaged and can't be opened”

That message usually means the app was opened straight from the disk image or the Downloads folder, or the download was cut off.

1. Drag VoxelPort into **Applications** and open it from there.
2. If it still says damaged, download the `.dmg` again from the [download page](/download) and check it:

```sh
shasum -a 256 ~/Downloads/VoxelPort-macOS.dmg
```

The result must match `SHA256SUMS-mac.txt` on the release.

## Updates

Keep VoxelPort in Applications. The app updates itself from there and checks every update against a key built into it.
