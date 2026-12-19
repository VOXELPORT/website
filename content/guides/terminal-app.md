---
title: The terminal app (beta)
short: Terminal app
description: Run and share Minecraft servers from a terminal on Linux or Windows with the VoxelPort terminal app (beta): install, keys, auto-sleep, backups, updating and limits.
blurb: VoxelPort as a full-screen terminal program for Linux and Windows.
time: 4 min
---
The terminal app is VoxelPort for servers without a desktop, like a Linux VPS or a Raspberry Pi. It is the same core as the desktop app, drawn in your terminal. It is a beta.

## Install

**Linux (x86-64 and ARM64)**

```sh
curl -fsSL https://cli.voxelport.in/install.sh | sh
```

**Windows (PowerShell)**

```powershell
irm https://cli.voxelport.in/install.ps1 | iex
```

Then type `vp` to open it.

## Updating

Run `vp update`, or press <kbd>u</kbd> in the app when the top bar says a new version is out. The download is checked against its SHA-256 checksum first, and the new version is used the next time VoxelPort starts. Versions before 0.4.0 update by running the install command again.

## First server

1. Press <kbd>n</kbd> and choose the type (Paper, Fabric or Vanilla), version, name and memory. Accept the EULA with <kbd>y</kbd>. Java is downloaded for you.
2. Press <kbd>s</kbd> to start. <kbd>Enter</kbd> types a console command, <kbd>Tab</kbd> goes back to the keys.
3. Press <kbd>d</kbd> to sign in with Discord.
4. Press <kbd>p</kbd> to make it public. The address appears at the top.

## Keys

| Key | Does |
|---|---|
| <kbd>n</kbd> | New server |
| <kbd>s</kbd> | Start; on a running server press twice to stop |
| <kbd>Enter</kbd> | Type a console command |
| <kbd>d</kbd> | Sign in with Discord |
| <kbd>p</kbd> | Make public, or private again |
| <kbd>o</kbd> | Options: players, whitelist, settings, backups, auto-sleep, plugins, files, custom address, Bedrock, memory |
| <kbd>u</kbd> | Install an update, when the top bar says one is out |
| <kbd>x</kbd> | Delete a server |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Linux: leave it running in the background |
| <kbd>q</kbd> | Quit, once the server is stopped |

## Signing in on a server with no screen

Press <kbd>d</kbd> and open the address it shows on your phone or computer, then approve. The browser ends on a page at `http://127.0.0.1…` that cannot load. Copy that whole address, paste it into the app and press <kbd>Enter</kbd>.

## Your dashboard

Once you are signed in (<kbd>d</kbd>), your running server shows on your dashboard at [web.voxelport.in](https://web.voxelport.in) by itself. From there you can start, stop and restart it, kick players and watch the console, for example from your phone. Only you can use it and it is free. Nobody can type commands or see your files there, and it works while VoxelPort is running.

## Auto-sleep

A public server that nobody is playing on stops by itself after a while (20 minutes unless you change it), and its address stays. When someone joins, the relay wakes it: they see a short message and join again a moment later. It only sleeps while the server is public. Change it under <kbd>o</kbd> → Auto-sleep.

## Backups

Backups are made every 30 minutes while someone plays, and once when the server stops. A backup made while the server runs saves the world first, so it is complete. The newest 5 automatic backups are kept. Under <kbd>o</kbd> → Backups you can back up now, change how often and how many, and restore one (with the server stopped).

## Not in the beta yet

Voice chat, the public server list, modpacks and changing a server's version. It keeps its own server list, separate from the desktop app.
