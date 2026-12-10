---
title: Tunnel a server you already run
short: Tunnel an existing server
description: Give a Minecraft server you already run (any launcher, panel or Docker) a public VoxelPort address, from the desktop app or the agent.
blurb: Keep your setup; just add an address.
time: 2 min
---
VoxelPort does not have to create the server. If one is already running on your computer or network, you can just give it an address.

## From the desktop app

1. On **My servers**, choose **Tunnel a server I already run elsewhere ›**.
2. Under **TUNNEL IT**, enter the server's local port (Minecraft's default is `25565`).
3. Press **Start hosting**. The address appears; share it like any other.

The app stays open while it tunnels.

## On a computer without a screen

Install the [agent](/guides/voxelport-agent) and create the tunnel from the web dashboard. It can run as a background service.

## Things to check

- The server must listen on that port on this computer. Test by joining `localhost:25565` first.
- If the server has its own `online-mode` or proxy settings (Velocity, BungeeCord), point the tunnel at the proxy's port, not the backend servers'.
