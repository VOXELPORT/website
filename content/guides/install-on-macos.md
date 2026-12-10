---
title: Install VoxelPort on a Mac
short: Install on macOS
description: Install the VoxelPort desktop app on macOS 11 or newer, Apple silicon or Intel, and open it the first time even though it is not notarized yet.
blurb: Install the app on macOS 11 or newer and open it the first time.
time: 3 min
---
The Mac app is the same VoxelPort as on Windows: one universal app for Apple silicon (M1 and newer) and Intel Macs.

## What you need

- macOS 11 Big Sur or newer
- At least 8 GB of memory (16 GB is comfortable if you also play on the Mac)
- A free Discord account, to sign in once and join the VoxelPort Discord server before making a server public

## Install

1. Open the [download page](/download) and press **Download for macOS**. You get `VoxelPort-macOS.dmg` from the official GitHub release.
2. Open the `.dmg` and drag **VoxelPort** onto **Applications**.
3. Eject the disk image (the eject arrow next to it in Finder).

> **Important:** Keep VoxelPort in **Applications**. It can only update itself from there.

## Open it the first time

The app is not signed with an Apple Developer ID yet, so macOS blocks it the first time you open it. You only do this once.

**macOS 15 Sequoia or newer**

1. Open VoxelPort. When macOS says it cannot check it, press **Done**.
2. Open **System Settings › Privacy & Security** and scroll down.
3. Next to *“VoxelPort” was blocked*, press **Open Anyway**, then **Open Anyway** again and enter your password.

**macOS 14 Sonoma or older**

1. In **Applications**, right-click (or Control-click) **VoxelPort** and choose **Open**.
2. Press **Open** in the dialog.

From then on it opens like any other app.

## Check the download (optional)

Each release has a `SHA256SUMS-mac.txt`. In Terminal:

```sh
shasum -a 256 ~/Downloads/VoxelPort-macOS.dmg
```

The result must match the line for `VoxelPort-macOS.dmg`.

## Mac notes

- **Java** is installed by the app when a server needs it (Eclipse Temurin), so you do not need to install a JDK.
- **Bedrock Dedicated Server** is not offered on Mac, because Mojang only makes it for Windows and Linux. Bedrock players can still join any Paper or Fabric server through [Geyser](/guides/minecraft-java-bedrock-crossplay-server).
- Your VoxelPort ID is stored encrypted with a key in your macOS Keychain.

## Next

[Create your first server](/guides/create-your-first-server).
