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

## What the relay sees

The relay passes bytes between players and your server without reading or storing them. It logs only a short line per session, without IP addresses or player names. [Privacy notice](/legal#privacy-notice).
