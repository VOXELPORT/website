// The terminal app (beta): what /terminal says. Plain ESM, shared by the page and by scripts/prerender.mjs.

export const TERMINAL_SITE = 'https://cli.voxelport.in';

export const TERMINAL_INSTALL = [
  { title: 'LINUX · x86-64 AND ARM64', command: 'curl -fsSL https://cli.voxelport.in/install.sh | sh' },
  { title: 'WINDOWS · POWERSHELL', command: 'irm https://cli.voxelport.in/install.ps1 | iex' },
];

export const TERMINAL_STEPS = [
  ['Install and open', 'Run the command for your system, then type vp. To update later, run vp update (from version 0.4.0 on).'],
  ['Make a server', 'Press n and pick the type (Paper, Fabric or Vanilla), version, name and memory. Accept the Minecraft EULA with y. The right Java is downloaded for you.'],
  ['Start it', 'Press s. Press Enter to type console commands, and Tab to go back to the menu keys.'],
  ['Sign in', 'Press d to continue with Discord. Like the other VoxelPort apps, you join our Discord server once to make a server public.'],
  ['Make it public', 'Press p. The address your friends type appears at the top. No port forwarding.'],
];

export const TERMINAL_KEYS = [
  ['n', 'New server'],
  ['s', 'Start; on a running server, press twice to stop'],
  ['Enter', 'Type a console command'],
  ['d', 'Sign in with Discord'],
  ['p', 'Make public, or private again'],
  ['o', 'Players and whitelist, settings, backups, auto-sleep, plugins and mods, files, custom address, Bedrock players, memory'],
  ['u', 'Install an update, when the top bar says one is out'],
  ['x', 'Delete a server'],
  ['Ctrl+D', 'Linux: leave it running in the background'],
  ['q', 'Quit, once the server is stopped'],
];

export const TERMINAL_NOTES = [
  { title: 'IT KEEPS RUNNING ON LINUX', body: 'Close the terminal or lose your SSH connection and the app and your server keep running. Press Ctrl+D to leave on purpose, and type vp to come back. It does not start again by itself after a reboot. On Windows, keep the window open.' },
  { title: 'SERVERS WITH NO SCREEN', body: 'Press d, open the address it shows on your phone or computer, and approve. The browser ends on a page that cannot load, at an address starting http://127.0.0.1. Copy that whole address, paste it into the app and press Enter.' },
  { title: 'AUTO-SLEEP AND BACKUPS', body: 'A public server nobody is playing on stops by itself after 20 minutes and keeps its address; when someone joins, the relay wakes it and they join again a moment later. Backups are made every 30 minutes while someone plays and when the server stops, safely while it runs, and the newest 5 are kept. Change both under o.' },
  { title: 'YOUR DASHBOARD', body: 'Once you are signed in, your running server shows on web.voxelport.in by itself: start, stop, restart, kick players and watch the console from your phone. Only you can use it, it is free, and nobody can type commands or see your files there.' },
  { title: 'UPDATING', body: 'Run vp update, or press u in the app when the top bar says a new version is out. The download is checked against its SHA-256 checksum, and the new version is used the next time VoxelPort starts. Versions before 0.4.0: run the install command again.' },
  { title: 'IT IS A BETA', body: 'Not in the terminal app yet: voice chat, the public server list, modpacks and changing a server’s version. It keeps its own list of servers, separate from the window app.' },
  { title: 'WHAT YOU NEED', body: '64-bit Linux (x86-64 or ARM64) or 64-bit Windows, a few GB of free memory for the server, and a free Discord account to make it public. The program is not code-signed, so Windows may warn about it. The installers check each download against its SHA-256 checksum.' },
];
