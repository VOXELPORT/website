---
title: Backups and restore
short: Backups
description: Back up your Minecraft world automatically with VoxelPort, choose how many backups to keep, and restore an older copy safely.
blurb: Automatic backups and a safe restore.
time: 3 min
---
Worlds get griefed, corrupted by a mod, or blown up by a friend with TNT. Backups let you go back.

## Automatic backups

1. Press **Backups** on your server's page.
2. Turn on **Back up automatically**.
3. Choose how often under **Every**, and how many to **Keep the latest**. Older ones are deleted to save space.

While the server runs, VoxelPort backs it up regularly, but only if someone actually played since the last backup. It makes one more when the server stops.

## Back up now

Press **Back up now** before anything risky: a version change, a new plugin, a big mod update.

## Restore

1. **Stop** the server. Restoring only works while it is stopped.
2. In **Backups**, pick the copy you want and press restore.
3. VoxelPort first saves the current world as a **Before a restore** backup, so a restore can always be undone.
4. Start the server.

## Cloud backups in Google Drive

Backups on your PC are lost if the disk dies or the PC is stolen. The desktop app (2.0.7 and newer) can keep copies in your own Google Drive as well.

1. In **Backups**, under **Cloud backups**, press **Connect Google Drive** and sign in to Google in your browser. You can also connect from **Account**.
2. Turn on **Copy backups to Google Drive**. The newest backup is uploaded straight away, and every new backup after that, in the background.
3. Choose how many to **Keep in the cloud**. Older cloud copies are deleted.

VoxelPort only asks for permission to see the files it creates, so it never sees the rest of your Drive. The files go from your PC to your Drive directly, in a **VoxelPort Backups** folder, and never pass through VoxelPort's servers.

To restore from the cloud, stop the server and press **Restore** on a cloud backup. The app downloads it, checks it is exactly the file that was uploaded, and then restores it like any other backup, saving the current world first.

### Move a world to a new PC

Install VoxelPort on the new PC, create a server of the same kind (Java or Bedrock), connect the same Google account, and pick the old server under **Show backups from**. Restore its newest backup.

**Disconnect** stops uploads and removes the Google sign-in from your PC. Your backups stay in your Drive until you delete them.

> **Tip:** Without cloud backups, your backups live on the same disk as the server. Press **Open folder** to see them, and copy one somewhere safe now and then.
