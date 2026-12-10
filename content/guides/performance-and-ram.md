---
title: Performance and RAM
short: Performance and RAM
description: How much RAM a Minecraft server needs, what lag and "can't keep up" mean, and how to make a VoxelPort server run smoothly.
blurb: How much memory, and what to do about lag.
time: 4 min
---
## How much memory

| Server | Memory for the server |
|---|---|
| Vanilla or Paper, 2 to 5 friends | 2 to 3 GB |
| Paper, 5 to 15 players or a big world | 4 to 6 GB |
| Modpack | 4 to 6 GB, big packs 6 to 8 GB |

Leave at least 4 GB for your computer itself (more if you play Minecraft on it at the same time). Giving a server far more memory than it needs does not make it faster.

## Two kinds of lag

**Server lag**: everyone sees mobs freeze and blocks reappear. The server cannot keep up. VoxelPort's **Performance** panel shows CPU and memory, and warns *⚠ The server fell behind…* when it happens.

- Use Paper rather than Vanilla; it is much faster.
- Lower **View distance** and **Simulation distance** in Settings (8 to 10 is plenty).
- Pre-generate or limit the world border on a big world.
- Remove heavy plugins or mods; farms with hundreds of mobs are a classic cause.

**Connection lag**: one player's actions are delayed, but the world runs smoothly. That is ping between them and the relay, or between the relay and you.

- Pick the relay closest to most players ([relays and regions](/guides/relays-and-regions)).
- Use a wired connection for the host if you can.
- Heavy uploads on the host's network (cloud backups, streaming) hurt everyone.

## The host computer

The server uses the computer's CPU. A laptop on battery saver, or a Mac in Low Power Mode, runs it slowly. Plug it in.
