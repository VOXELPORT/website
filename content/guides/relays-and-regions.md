---
title: Relays and regions
short: Relays and regions
description: VoxelPort's three relays (India, Europe, Los Angeles), which one to pick for low ping, and what the addresses for each region look like.
blurb: India, Europe or Los Angeles: which to pick.
time: 2 min
---
A relay is a server on the internet that your computer connects out to. Players connect to the relay, and it passes the game traffic along. That is why no port forwarding is needed.

## The three relays

| Region | Players type | Best for |
|---|---|---|
| India | `play.voxelport.in:port` | South Asia |
| Europe | `play-eu.voxelport.in:port` | Europe, Middle East, Africa |
| Los Angeles | `play-la.voxelport.in:port` | North and South America |

**Auto (fastest)** measures your ping to each and picks the lowest. You can choose one yourself under **Region** when you make a server public.

## Picking for low ping

What players feel is *their distance to the relay* plus *the relay's distance to you*. If you are in India and your friends are in Germany, Europe may beat India for them. Ask players to compare.

## Is a relay down?

The [status page](/status) shows every relay live, with uptime history. If one is down, switch **Region** to another relay and your server keeps working (with a different address, unless you have a custom address on that relay).

## What the relay lets through

Every relay carries games and nothing else, so its shared address stays clean for everyone:

- **Free:** Minecraft only, Java and Bedrock.
- **Supporter and Supporter+:** any game ([other games](/guides/other-games)), but not websites, proxies, VPNs, remote desktop, SSH, file sharing or databases.
- **Voice chat port (Supporter+):** voice chat only.

Anything else is refused at the relay, before it reaches your computer. That also turns away port scanners and bots that don't speak a game's protocol. Real players notice no difference.

## What the relay sees

To do that, the relay looks at the first packet of each connection (for Minecraft, the handshake every client sends) and at fixed packet headers. It passes the rest between players and your server without reading it, and it stores none of it. It logs only a short line per session, without IP addresses or player names. [Privacy notice](/legal#privacy-notice).
