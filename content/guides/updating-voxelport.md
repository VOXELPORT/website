---
title: Updating VoxelPort
short: Updating
description: How the VoxelPort desktop app updates itself on Windows and macOS, how to check for updates, and how updates are verified.
blurb: How the app updates itself, and how it's checked.
time: 1 min
---
VoxelPort checks for a new version shortly after it starts and every four hours. It downloads an update in the background but never installs it by itself.

1. When an update is ready, VoxelPort tells you.
2. Press **Restart & Update**. Your servers stop, the app updates and opens again.

To check by hand, open **App settings** and press **Check for updates**.

## How updates are verified

Every update is signed with VoxelPort's private key, and the app checks it against the public key built into it before installing. An update that fails the check is refused, so a tampered download cannot be installed.

## Coming from 2.0.2 or older

Version 2.0.3 changed the keys updates are signed with, so 2.0.2 and older cannot update to it by themselves. Download 2.0.3 once from the [download page](/download) and install it over your current app; your servers and settings stay. From 2.0.3 on, updates are automatic again, on Windows and Mac.

## Mac

The app can only update itself if it is in **Applications**. If it says it cannot update, move it there.

## Release notes

See the [changelog](/changelog) or the [GitHub releases](https://github.com/VOXELPORT/VoxelPort-App/releases).
