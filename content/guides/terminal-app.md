---
title: The terminal app (beta)
short: Terminal app
description: Run and share Minecraft servers from a terminal on Linux or Windows with the VoxelPort terminal app: install, keys, web control and limits.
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

Then type `vp` to open it. Run the same command again to update.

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
| <kbd>o</kbd> | Options: players, whitelist, settings, backups, plugins, files, custom address, Bedrock, memory |
| <kbd>x</kbd> | Delete a server |
| <kbd>Ctrl</kbd>+<kbd>D</kbd> | Linux: leave it running in the background |
| <kbd>q</kbd> | Quit, once the server is stopped |

## Signing in on a server with no screen

Press <kbd>d</kbd> and open the address it shows on your phone or computer, then approve. The browser ends on a page at `http://127.0.0.1…` that cannot load. Copy that whole address, paste it into the app and press <kbd>Enter</kbd>.

## Web control (Supporter+)

Press <kbd>o</kbd>, choose **Web control** and turn it on. Then at [web.voxelport.in](https://web.voxelport.in) you can start, stop, restart, kick players and read the console from any phone. Nobody can type commands or see files there.

## Not in the beta yet

Automatic backups, voice chat, auto-sleep, the public server list, modpacks and changing a server's version. It keeps its own server list, separate from the desktop app.
