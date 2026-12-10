---
title: Let cracked players join (with AuthMe)
short: Cracked players
description: Allow players without a paid Minecraft account to join your VoxelPort server, and protect their names with AuthMe login.
blurb: Allow players without a paid account, safely.
time: 3 min
---
Normally a Minecraft server checks that every player owns the game. A *cracked* (offline-mode) server skips that check, so players without a paid account can join. VoxelPort can set this up for you, but it has a catch.

## The catch

Without the account check, anyone can join under **any name**, including yours. Someone could log in as you and use your admin rights. That is why VoxelPort offers login protection.

## Turn it on

1. Make a server from the **Cracked (no account needed)** template, or open an existing Paper server's **Friends only** panel.
2. Turn on **Allow cracked players**.
3. Leave **Add login protection (AuthMe)** on. VoxelPort installs the AuthMe plugin.
4. Restart the server.

## What players do

The first time, each player types in chat:

```
/register yourpassword yourpassword
```

After that, every time they join:

```
/login yourpassword
```

Until they log in they cannot move or chat, so nobody can use a name that is already registered.

> **Warning:** Respect the [Minecraft EULA](https://www.minecraft.net/eula). Cracked servers are common for friends who share a computer or play on a LAN, but buying the game supports the people who make it.
