---
title: Friends can't connect
short: Friends can't connect
description: Fix "Can't connect to server", "Connection timed out" and "Unknown host" on a VoxelPort Minecraft server, step by step.
blurb: A checklist for "Can't connect" and timeouts.
time: 4 min
---
Work down this list. Most problems are one of the first four.

## 1. Is the server running and public?

The address only works while the server is **running** and **public** in VoxelPort. If you closed the app or stopped the server, nobody can join. Check that your own computer can join with the public address too.

## 2. Did they type the whole address?

Java players need the port: `play.voxelport.in:26137`, not `play.voxelport.in`. Bedrock players put the port in the separate **Port** box. A typo in the number lands on someone else's server or nothing at all.

## 3. Same Minecraft version?

*Outdated client* or *Outdated server* means versions differ. Either the players change version in their launcher, or you [change the server's version](/guides/change-minecraft-version). On Paper you can also install ViaVersion to let newer clients join.

## 4. Whitelist or ban?

*You are not whitelisted* means Friends only is on. Add them in **Friends only** and restart ([whitelist](/guides/friends-only-whitelist)).

## 5. Is the relay up?

Check the [status page](/status). If the relay for your region is down, switch **Region** to another one.

## 6. "Unknown host" or "Can't resolve hostname"

Their network cannot look up the address. Ask them to try mobile data, or set their DNS to `1.1.1.1` or `8.8.8.8`. Some school and office networks block game servers entirely.

## 7. Bedrock players can't join

- They must join from **Play › Servers › Add Server**, not from the Friends tab. "Multiplayer Connection Failed" with the word *Door* (the details say NetherNet or "friends") means the Friends tab was used.
- They must use the **Bedrock** port the app shows on its Bedrock line, in the Port box. It is not the same as the Java port.
- **Let Bedrock players join** must be on. The first time, the app restarts the server once to switch the Bedrock address on: wait for that.
- "Outdated server" or "Outdated client": their Minecraft and the server's Geyser don't match. Update Geyser, or update Minecraft.
- Consoles need a workaround to add custom servers ([how friends join](/guides/how-friends-join)).

## 8. Hosting another game?

Without a Supporter rank a tunnel carries Minecraft only, and the relay refuses anything else, so other games can't connect. With a rank, any game works, but websites, proxies, VPNs, remote desktop and similar are always refused. See [other games](/guides/other-games).

## Still stuck?

Press **Copy log** on the server page and **Export error report** in App settings, then open a ticket in our [Discord](https://discord.gg/JAUfmey2fP). See [error reports and support](/guides/error-reports-and-support).
