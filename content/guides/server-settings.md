---
title: Server settings
short: Server settings
description: Change game mode, difficulty, max players, world seed, hardcore, flight and other Minecraft server settings in VoxelPort without editing files.
blurb: Game mode, difficulty, players, seed and more.
time: 3 min
---
Press **Settings** on a server's page. VoxelPort writes `server.properties` for you, so you do not have to know the file format.

## Common settings

| Setting | What it does |
|---|---|
| Description (MOTD) | The line shown under your server in the multiplayer list |
| Game mode | Survival, Creative, Adventure or Spectator for new players |
| Difficulty | Peaceful, Easy, Normal or Hard |
| Hardcore (one life) | A player who dies becomes a spectator |
| PvP | Whether players can hurt each other |
| Max players | How many can be online at once |
| Whitelist (only approved players) | Same as [Friends only](/guides/friends-only-whitelist) |
| Allow flight | Stops the server kicking players for flying (some mods and plugins need it) |
| View distance (chunks) | How far players see. Lower is lighter on your computer; 8 to 10 is plenty |
| Simulation distance (chunks) | How far from players mobs and farms keep working |
| Spawn protection (blocks) | Only admins can build this close to spawn |
| World seed (new worlds only) | The seed for a *new* world. It does not change an existing one |

Bedrock Dedicated Servers (Windows only) have their own short list: name in the server list, game mode, difficulty, max players, allow-list and allow cheats.

Most changes apply on the next start, so press **Restart** afterwards.

## Updating or changing the version

- **Update the server** downloads the newest build of the same Minecraft version (Paper and Fabric get frequent fixes).
- **Change version** moves the server to another Minecraft version. Read [change Minecraft version](/guides/change-minecraft-version) first: going back to an older version can break a world.

## Anything else

Settings that are not in the panel live in files. Press **Files** to edit `server.properties` or a plugin's config in the app ([edit server files](/guides/edit-server-files)).
