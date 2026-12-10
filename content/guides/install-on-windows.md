---
title: Install VoxelPort on Windows
short: Install on Windows
description: Download and install the VoxelPort desktop app on Windows 10 or 11, check the download, and get past the SmartScreen warning safely.
blurb: Download, check and install the app on Windows 10 or 11.
time: 3 min
---
VoxelPort is a small desktop app (about 3 MB). It creates your Minecraft server, installs Java when a server needs it, and gives the server a public address. This guide gets it onto a Windows PC.

## What you need

- Windows 10 or Windows 11, 64-bit
- At least 8 GB of RAM in the PC (16 GB is comfortable if you also play on it)
- A free Discord account. You sign in once and join the VoxelPort Discord server before making a server public. Friends who only join never need one.

## Download and install

1. Open the [download page](/download) and press **Download for Windows**. You get `VoxelPort-Setup.exe` straight from the official GitHub release.
2. Open the file from your Downloads folder.
3. If Windows shows **Windows protected your PC**, read the next section before you continue.
4. Follow the installer. It installs for your user only and adds VoxelPort to the Start menu.
5. Open VoxelPort. You land on **My servers**, which is empty the first time.

![The library before any server exists](/showcase/app-library-empty.webp "My servers, on the first launch")

## The SmartScreen warning

The installer is not code-signed yet (a signing certificate costs money that a free student project does not have). So Windows may say the publisher is unknown. That does not mean the file is harmful, but it does not prove it is safe either, so check it:

1. Download only from the [official release page](https://github.com/VOXELPORT/VoxelPort-App/releases).
2. Compare the file's SHA-256 checksum with `SHA256SUMS.txt` on the same release. Open PowerShell in your Downloads folder and run:

```powershell
Get-FileHash .\VoxelPort-Setup.exe -Algorithm SHA256
```

3. If the hash matches, press **More info**, then **Run anyway**.

> **Warning:** If the hash does not match, do not run the file. Ask in our [Discord](https://discord.gg/JAUfmey2fP).

Windows 11 **Smart App Control** blocks unsigned installers with no way past it. We do not recommend turning it off: Windows cannot turn it back on without a reinstall. See [SmartScreen and Smart App Control](/guides/windows-smartscreen-and-smart-app-control).

## Next

[Create your first server](/guides/create-your-first-server). It takes about two minutes.
