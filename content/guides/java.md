---
title: Java and Minecraft servers
short: Java
description: Which Java a Minecraft server needs, how VoxelPort installs it for you, and what to do when Java is missing or the wrong version.
blurb: Which Java, and how the app installs it.
time: 2 min
---
Minecraft Java servers run on Java. Newer Minecraft needs newer Java:

| Minecraft | Java |
|---|---|
| 1.20.5 and newer | Java 21 |
| 1.18 to 1.20.4 | Java 17 |
| 1.17 | Java 16 or 17 |
| 1.16 and older | Java 8 (some work with 11) |

## VoxelPort does it for you

When you make a server with **Install Java for me** ticked, VoxelPort downloads the right [Eclipse Temurin](https://adoptium.net) build, checks its checksum, and keeps it in its own folder. It does not change your system's Java or affect other programs.

On a Mac, VoxelPort uses its own Java too, so you never see Apple's *install a JDK* popup.

## When something goes wrong

- *Unsupported class file major version* or *has been compiled by a more recent version*: the server needs newer Java. Open the server's Settings and let VoxelPort install the right one.
- Java download fails: check your internet, then try again. Antivirus software sometimes blocks the download; allow VoxelPort if so.
