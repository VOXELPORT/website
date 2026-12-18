---
title: Tunnels for other games
short: Other games
description: Supporters can use VoxelPort tunnels for other games' multiplayer servers (TCP or UDP), like Terraria, Valheim or Palworld, with the agent.
blurb: Terraria, Valheim and more, for supporters.
time: 2 min
---
Minecraft tunnels are free. With a [Supporter rank](/guides/supporter-ranks), the [agent](/guides/voxelport-agent) can also tunnel other games' dedicated servers that you run yourself.

## Set one up

1. Install the agent and link it.
2. On the dashboard press **Create Tunnel**, choose **TCP** or **UDP** (check the game's server docs), and enter the server's local port.
3. Players connect to the address on the tunnel's card.

## Limits

- Game multiplayer only. Remote desktop, websites, file sharing, proxies, VPNs and similar are not allowed ([terms](/legal#terms-of-use)).
- The relays check this for you. A connection that opens like a website (HTTP or HTTPS), SSH, remote desktop, a proxy or VPN (SOCKS, OpenVPN, WireGuard), file sharing (SMB, BitTorrent) or a database is refused at the relay and never reaches your computer. Game traffic passes as before.
- Without a Supporter rank a tunnel carries Minecraft only (Java and Bedrock). Anything else is refused at the relay.
- Other games are not tested with VoxelPort and some will not work through a relay, especially ones that need peer-to-peer connections or several ports.
