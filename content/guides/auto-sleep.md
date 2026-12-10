---
title: Auto-sleep when nobody is playing
short: Auto-sleep
description: VoxelPort stops an empty public Minecraft server after a while and starts it again when a friend tries to join. How it works and how to change it.
blurb: The server sleeps when it is empty and wakes when someone joins.
time: 1 min
---
A running server uses memory and power even when it is empty. So a **public** server with nobody on it goes to sleep after 20 minutes, and wakes up when someone tries to join. This is on by default.

## How waking works

While the server sleeps, players see in their server list that it is sleeping. When someone joins, they are told it is waking up and to try again in about 20 seconds. Then they join normally.

> **Note:** VoxelPort and your computer must stay on and connected for the server to wake. If the computer goes to sleep, nobody can wake the server.

## Change it or stop it

1. Open your server and press **Backups**.
2. Under **Auto-sleep**, untick **Stop when nobody is playing** to stop auto-sleep, or choose how long it waits under **After**.

Untick it if the server should keep running while empty, for example for farms or scheduled tasks.

## Good to know

- Auto-sleep is for Java servers. Bedrock Dedicated Servers never sleep.
- VoxelPort asks the server how many players are on it. If the server does not answer (for example with `enable-status=false`), it stays awake.
