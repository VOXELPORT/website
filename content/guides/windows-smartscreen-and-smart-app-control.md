---
title: Windows SmartScreen and Smart App Control
short: SmartScreen warnings
description: Why Windows shows "Windows protected your PC" for VoxelPort, how to check the installer is genuine, and what to do when Smart App Control blocks it.
blurb: Why Windows warns, and how to check the installer.
time: 3 min
---
## Why the warning appears

Windows trusts installers that are **code-signed**: a certificate from a certificate authority vouches for the publisher. VoxelPort is a free open-source project and is not code-signed yet, so Windows SmartScreen says *Windows protected your PC* and names the publisher as unknown.

A warning does not mean the file is harmful. It does not prove it is safe either, so check it.

## Check the installer

1. Download only from the [official release page](https://github.com/VOXELPORT/VoxelPort-App/releases) (the [download page](/download) links there).
2. Open PowerShell in the folder with the file and run:

```powershell
Get-FileHash .\VoxelPort-Setup.exe -Algorithm SHA256
```

3. Compare the result with the `VoxelPort-Setup.exe` line in `SHA256SUMS.txt` on the same release.
4. If they match, press **More info** then **Run anyway**. If anything differs, do not run it, and tell us in Discord.

Updates inside the app are checked separately, against a public key built into the app.

## Smart App Control

Windows 11's **Smart App Control** blocks unsigned installers and has no *Run anyway* button.

> **Warning:** We do not recommend turning Smart App Control off for VoxelPort. Windows cannot turn it back on without reinstalling Windows.

Safer options: keep using the VoxelPort version you have, use the [terminal app](/guides/terminal-app), or wait for a signed release. Signing is something we want but cannot afford yet.

## Antivirus

Some antivirus software flags new, unsigned programs. If yours quarantines VoxelPort, check the hash as above, then restore it and add an exception, or report it as a false positive to the antivirus vendor.
