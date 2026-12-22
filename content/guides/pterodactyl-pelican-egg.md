---
title: VoxelPort egg for Pterodactyl and Pelican
short: Panel egg (beta)
description: A Minecraft Java egg for Pterodactyl and Pelican panels with a free public VoxelPort address built in, so players join without port forwarding.
blurb: For servers you run in a Pterodactyl or Pelican panel.
time: 5 min
---
The egg runs a Paper or vanilla Minecraft Java server in a Pterodactyl or Pelican panel and gives it a public VoxelPort address, with no port forwarding.

It is a **beta**. We have tested it with the real VoxelPort agent in the same container images a panel uses, but not yet inside a running Pterodactyl or Pelican panel. If something does not work, tell us on [Discord](https://discord.gg/JAUfmey2fP).

## Install it

1. Download [egg-voxelport-minecraft.json](/egg/egg-voxelport-minecraft.json).
2. In your panel's admin area, import the file as an egg. In Pterodactyl, pick a nest first.
3. Create a server from the egg. Leave **VoxelPort tunnel** at `1`.

## Get your address

1. Start the server and open its console. The first time, it shows a sign-in link. Your panel may also ask you to accept the Minecraft EULA.
2. Open the link and sign in with Discord. You need to be in the VoxelPort Discord server.
3. Your browser then shows an error page, for an address that starts `http://127.0.0.1`. That is expected. Copy the whole address.
4. In the console, type `vp`, a space, then that address.
5. The console shows `Public address:` with the address to give your players. It is also saved in `voxelport-address.txt` in the server's files.

You sign in once per server. Console lines that start with `vp` go to VoxelPort, everything else goes to Minecraft.

## Settings

| Setting | Default | What it does |
|---|---|---|
| Server type | `paper` | `paper`, `vanilla`, or `custom` to upload your own jar |
| Minecraft version | `latest` | Used when the server is installed or reinstalled |
| Startup flags | empty | Extra Java options. Memory comes from the server's limit |
| VoxelPort tunnel | `1` | `0` turns the public address off |
| Tunnel region | `auto` | `in` (India), `eu` (Europe), `la` (Los Angeles) or `auto` |

Choose the Java version with the Docker image in the server's Startup tab.

## Not in the egg yet

Bedrock players (Geyser), voice chat, and ready-made Forge or Fabric servers. For a mod loader, choose `custom` and upload its jar.
