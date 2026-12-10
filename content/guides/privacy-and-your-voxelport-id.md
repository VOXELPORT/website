---
title: Privacy and your VoxelPort ID
short: Privacy and your ID
description: What your VoxelPort ID and device token are, what VoxelPort stores, what the relay sees, and what is never collected.
blurb: What is stored, and what never is.
time: 3 min
---
## Your VoxelPort ID

When you first use VoxelPort, it makes a random **device token** on your computer. The relay uses it to give you the same address every time. The app shows a 12-character **VoxelPort ID**, a short form you can share for support. Never share the full token: whoever has it controls your address.

On Windows and macOS the token is stored encrypted, using your system's keychain.

## Discord sign-in

To make servers public you sign in with Discord. VoxelPort gets your Discord ID, display name and whether you are in the VoxelPort server. It never gets your email, password or a Discord access token.

## What the relay sees

The relay passes game traffic without reading or storing it. Per session it logs only the first characters of your token, the port, how long it ran, the number of connections and bytes. No IP addresses, player names or chat.

## Never collected

- Email, password or Discord tokens
- Chat, inventories, worlds or other game data
- Location or device fingerprints
- Analytics or crash reports from the app

Everything else is in the full [privacy notice](/legal#privacy-notice).
