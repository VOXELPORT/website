---
title: The VoxelPort agent
short: VoxelPort agent
description: Install the VoxelPort agent on Windows or Linux to give any Minecraft server (or, for supporters, other games) a public address from the web dashboard.
blurb: A small background program for servers you run yourself.
time: 4 min
---
The agent is a small background program for people who already run a server their own way: on a Linux box, a home server, in Docker, or with another panel. You manage tunnels from [web.voxelport.in](https://web.voxelport.in/agent.html) instead of an app window.

Use the **desktop app** if you want VoxelPort to create and run the server for you. Use the **agent** if the server already exists. In a Pterodactyl or Pelican panel, the [VoxelPort egg](/guides/pterodactyl-pelican-egg) does this for you.

## Install

**Windows (PowerShell)**

```powershell
irm https://cli.voxelport.in/agent/install.ps1 | iex
```

**Linux (x86-64 and ARM64)**

```sh
curl -fsSL https://cli.voxelport.in/agent/install.sh | sh
```

The installers check each download against its SHA-256 checksum. Read them first at [cli.voxelport.in/agent](https://cli.voxelport.in/agent/) if you like.

## Link it to your account

1. Run `voxelport-agent`.
2. It prints a link. Open it, sign in with Discord and approve the agent.
3. On [the dashboard](https://web.voxelport.in/agent.html), press **Create Tunnel**, enter the server's local port (for Minecraft usually `25565`) and pick a region.
4. The public address appears on the tunnel's card.

## Keep it running

```sh
voxelport-agent install
```

This makes it start with the computer. On Linux, if it runs as your user, also run `loginctl enable-linger` so it keeps running after you log out. To undo it, run `voxelport-agent uninstall`.

## Other games

With a [Supporter rank](/guides/supporter-ranks), tunnels can carry other games' multiplayer over TCP or UDP. See [other games](/guides/other-games).
