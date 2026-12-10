---
title: Change the Minecraft version
short: Change version
description: Update your Minecraft server to a newer version, or change its version, in VoxelPort without losing your world.
blurb: Move to a new Minecraft version safely.
time: 2 min
---
When a new Minecraft version comes out, players on the new version cannot join an older server (and the other way round).

## Before you change

1. Press **Back up now** in [Backups](/guides/backups-and-restore).
2. Check your plugins or mods have builds for the new version. Paper and Fabric often take a few days after a release.

## Change it

1. Stop the server.
2. Open **Settings** and press **Change version**.
3. Pick the version and confirm. VoxelPort downloads the new server and the right Java if needed.
4. Start the server. The first start upgrades the world, which can take a while for a big world.

> **Warning:** Going **back** to an older version is not supported by Minecraft and can corrupt a world. If you need to, restore the backup you made instead.

## Small updates

**Update the server** (also in Settings) gets the newest build of the *same* version. Do this now and then: Paper and Fabric builds fix bugs and exploits.
