---
title: Install plugins and mods
short: Plugins and mods
description: Find and install Paper plugins and Fabric mods from Modrinth inside VoxelPort, or add your own jar files.
blurb: Search Modrinth and install with one click.
time: 3 min
---
**Paper** servers run *plugins*. **Fabric** servers run *mods*. On Windows, you can also use **Forge** or **NeoForge**. VoxelPort can install both from [Modrinth](https://modrinth.com), the open mod library.

## Install from Modrinth

1. Press **Plugins** on your server's page (choose **Mods** on a modded server).
2. Search, for example *EssentialsX*, *LuckPerms* or *Simple Voice Chat*.
3. Press **Find and install**. VoxelPort picks the build that matches your Minecraft version.
4. Restart the server.

## Check for and install updates

On Windows (2.0.5 and newer), the **Plugins** / **Mods** screen checks Modrinth for newer compatible versions of add-ons you installed through VoxelPort. Stop the server, then update one add-on or press **Update all**—VoxelPort creates a backup first and rolls back automatically if an update fails.

## Add your own jar

Have a `.jar` from elsewhere? Press **Open folder**, put it in `plugins` (Paper) or `mods` (Fabric, Forge or NeoForge), and restart.

> **Warning:** Only download plugins and mods from places you trust, like Modrinth or the author's own page. A jar can run any code on your computer.

## Mods and players

Server-side mods (performance mods like Lithium, admin tools) need nothing on the players' side. Mods that add blocks or items need the **same mods on every player's game**. For a whole pack, use a modpack instead: see [play a modpack with friends](/guides/play-minecraft-modpack-with-friends-free).

## If the server stops starting

A new plugin or mod is the most common reason. Remove the last one you added (**Open folder**) and start again. The **Why it stopped** message often names it. See [crash fixes](/guides/minecraft-server-crash-fixes).
