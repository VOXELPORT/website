---
title: Create your first Minecraft server
short: Create your first server
description: Make a Minecraft Java server with VoxelPort in about two minutes. Pick a template or server type, choose memory, and press Install & start.
blurb: Pick a template, choose memory, press Install & start.
time: 2 min
---
Open VoxelPort. Everything below happens in the app; you never touch a config file or a command line.

## Make the server

1. On **My servers**, press **Create your first server** or **+ Add Server**.
2. Pick a template, or choose a server type yourself. On Windows you can also choose Forge or NeoForge.

| Template | What you get |
|---|---|
| Survival SMP | Paper, normal survival. The usual choice. |
| Java + Bedrock | Paper with Geyser and Floodgate, so phone and console players can join |
| Cracked (no account needed) | Paper that lets players without a paid Minecraft account join |
| Creative Flat | Paper, creative mode on a flat world |
| Hardcore | Paper, one life |
| Peaceful Chill | Paper, no hostile mobs |
| Modded | Fabric, for mods |

3. Choose the Minecraft version. The newest is selected for you.
4. Set the memory. VoxelPort suggests an amount based on how much your computer has. 2 to 3 GB is enough for a few friends; see [performance and RAM](/guides/performance-and-ram) for more.
5. Pick the folder where the server lives, and agree to the [Minecraft EULA](https://www.minecraft.net/eula).
6. If the right Java is not installed, leave **Install Java for me** ticked.
7. Press **Install & start**. The first start downloads the server and makes the world, which takes a minute or two.

![A server's page in VoxelPort](/showcase/app-server-stopped.webp "Each server has its own page")

## Play on it yourself

When the console says the server is done, open Minecraft and join `localhost`. That works on the same computer, without making anything public.

## The server's page

Every server has buttons for the things you will need:

- **Start server**, **Stop** and **Restart**
- **Settings**: game mode, difficulty, players, world seed and more ([server settings](/guides/server-settings))
- **Backups** ([backups and restore](/guides/backups-and-restore))
- **Players**: online list with kick, ban, unban, op and deop (Java servers, Windows 2.0.5+)
- **Friends only**: a whitelist ([friends-only servers](/guides/friends-only-whitelist))
- **Plugins**, **Files** and **Open folder**
- A console where you can type server commands, and **Copy log** if you need help

## Next

[Make it public](/guides/make-your-server-public) so friends can join from anywhere, or read the full [Minecraft server manager guide](/guides/minecraft-server-manager) to see everything VoxelPort manages.
