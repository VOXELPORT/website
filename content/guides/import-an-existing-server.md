---
title: Import a server or a modpack
short: Import a server
description: Bring an existing Minecraft server folder or a Modrinth .mrpack modpack into VoxelPort, or tunnel a server you already run elsewhere.
blurb: Bring your world, a modpack, or a server you already run.
time: 3 min
---
You do not have to start from scratch.

## Import an existing server folder

1. On **My servers**, choose **Import Existing Server**.
2. Pick the folder that contains your server's jar, `server.properties` and world.
3. VoxelPort detects the type and version. Check them and confirm.

The folder stays where it is; VoxelPort just manages it from now on.

## Import a modpack

1. Choose **Import a Modpack**.
2. Pick a Modrinth modpack file (`.mrpack`). You can download one from the pack's page on [Modrinth](https://modrinth.com/modpacks).
3. VoxelPort installs the right Fabric, Forge or NeoForge version and the server-side mods.

Modpacks need more memory: 4 to 6 GB is recommended. Players install the same pack in their launcher. Full walkthrough: [play a modpack with friends](/guides/play-minecraft-modpack-with-friends-free).

## Tunnel a server you already run

Running a server another way (a different launcher, a server panel, a Docker container)? Choose **Tunnel a server I already run elsewhere ›**, enter its local port under **TUNNEL IT** (usually `25565`), and press **Start hosting**. VoxelPort only gives it an address; it does not manage it.

On a computer without a screen, the [VoxelPort agent](/guides/voxelport-agent) does the same job.
