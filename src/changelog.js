// The desktop app's release history for /changelog, summarised from the GitHub release notes
// (https://github.com/VOXELPORT/VoxelPort-App/releases). Newest first. Add an entry with every release.
export const CHANGELOG = [
  {
    version: '2.0.11', date: '2026-12-23', tag: 'v2.0.11', note: 'Windows',
    items: [
      ['New', 'A Christmas look from 10 December to 6 January: a pixel village with a campfire and falling snow, string lights, and a Santa hat on the logo. You can hide it with the button in the sidebar.'],
    ],
  },
  {
    version: '2.0.10', date: '2026-12-22', tag: 'v2.0.10', note: 'Windows',
    items: [
      ['New', 'The tunnel log now says why the tunnel stopped, restarted or dropped, so a diagnostic report shows what happened.'],
    ],
  },
  {
    version: '2.0.9', date: '2026-12-22', tag: 'v2.0.9', note: 'Windows',
    items: [
      ['New', 'Pick the Java version for each server in its settings: Automatic, or Java 8, 11, 17, 21 or 25.'],
      ['New', 'Startup flags: add your own Java options to a server in its settings.'],
      ['New', 'A small hidden surprise in the footer.'],
    ],
  },
  {
    version: '2.0.8', date: '2026-12-19', tag: 'v2.0.8', note: 'Windows',
    items: [
      ['New', 'An empty server library shows the starter island, with your first step beside it.'],
      ['New', 'Each server card shows how much memory it has.'],
      ['Changed', 'The server tabs wrap on narrow windows instead of scrolling, and the underline slides to the tab you pick.'],
    ],
  },
  {
    version: '2.0.7', date: '2026-12-16', tag: 'v2.0.7', note: 'Windows',
    items: [
      ['New', 'Cloud backups: each server can copy its backups to your own Google Drive. VoxelPort only sees the files it puts there, never the rest of your Drive. Restore a world from the cloud, or bring it to a new PC. Turn it on in a server\'s Backups screen.'],
      ['Changed', 'An automatic update now waits while a cloud upload or download is running.'],
    ],
  },
  {
    version: '2.0.6', date: '2026-12-15', tag: 'v2.0.6', note: 'Windows',
    items: [
      ['New', 'A "What\'s new" banner in the app shows the latest VoxelPort news. You can dismiss it, and it only reads a small public file from voxelport.in.'],
      ['Changed', 'The app layout now adapts from small windows to very wide screens: server cards sit in columns, the footer stays on one row and nothing is cut off.'],
    ],
  },
  {
    version: '2.0.5', date: '2026-12-15', tag: 'v2.0.5', note: 'Windows',
    items: [
      ['New', 'Mods and plugins: the app checks Modrinth for newer versions and updates one or all of them. It backs up first and rolls back if an update fails.'],
      ['New', 'A Players screen shows who is online and lets you kick, ban, unban, op and deop.'],
      ['New', 'Invite QR codes for your Java and Bedrock addresses, made on your PC.'],
      ['Fixed', 'If the relay refuses your device, the app stops retrying and tells you instead of reconnecting forever.'],
      ['Changed', 'The window opens larger, so you start in the full sidebar layout.'],
    ],
  },
  {
    version: '2.0.4', date: '2026-12-15', tag: 'v2.0.4', note: 'Windows',
    items: [
      ['New', 'Use the sidebar to switch between your servers and Account. Each server has tabs for its console, settings, backups, friends and files.'],
      ['New', 'Create Forge and NeoForge servers or import their Modrinth modpacks.'],
      ['New', 'See your plan, unlink PCs and manage custom addresses in Account.'],
      ['Fixed', 'Large packs like Cobblemon Official 1.8.4 import again. Supporter+ addresses work across linked PCs, and linking errors are clearer.'],
      ['Changed', 'Updates install automatically when no servers are running. Web control has been removed.'],
    ],
  },
  {
    version: '2.0.3', date: '2026-12-10', tag: 'v2.0.3',
    items: [
      ['New', 'The Mac app now updates itself, like the Windows app.'],
      ['Changed', 'New update keys for Windows and Mac. If you have 2.0.2 or older, download 2.0.3 by hand once and install it over your current app (your servers and settings stay); after that, updates are automatic again.'],
    ],
  },
  {
    version: '2.0.2', date: '2026-11-27', tag: 'v2.0.2', note: 'macOS build added 10 December 2026',
    items: [
      ['New', 'VoxelPort for Mac: one universal app for Apple silicon and Intel, macOS 11 or newer.'],
      ['Fixed', 'Auto-sleep also asks the server how many players are on it, so a plugin that changes join and leave messages no longer puts a busy server to sleep.'],
      ['Fixed', 'The Support buttons open voxelport.in again.'],
    ],
  },
  {
    version: '2.0.1', date: '2026-11-27', tag: 'v2.0.1',
    items: [
      ['New', 'Auto-sleep and wake-on-join: an empty public server sleeps after 20 minutes and starts again when someone tries to join. Change it under Backups › Auto-sleep.'],
    ],
  },
  {
    version: '2.0.0', date: '2026-11-18', tag: 'v2.0.0',
    items: [
      ['New', 'The new VoxelPort is out of beta: about 3 MB instead of over 100 MB, and faster to open.'],
      ['New', 'Los Angeles relay (play-la.voxelport.in) for players in the Americas. Auto picks the closest region.'],
      ['Fixed', 'The tunnel no longer stalls after a few MB of server output, and the relay connection answers faster.'],
    ],
  },
  {
    version: '2.0.0-beta.2', date: '2026-11-10', tag: 'v2.0.0-beta.2', pre: true,
    items: [
      ['Fixed', 'Players were disconnected after a few minutes (“Connection timed out”).'],
      ['Fixed', 'Extra delay on long routes, up to about 165 ms on the Europe route.'],
      ['New', 'Update the server button for Bedrock Dedicated Servers, which backs up first.'],
    ],
  },
  {
    version: '2.0.0-beta.1', date: '2026-11-08', tag: 'v2.0.0-beta.1', pre: true,
    items: [
      ['New', 'First beta of the rebuilt app, with a one-click move from the old app that keeps servers, backups, your VoxelPort ID and address.'],
    ],
  },
  {
    version: '1.18.0', date: '2026-11-19', tag: 'v1.18.0', legacy: true,
    items: [
      ['Old app', 'The last version of the previous (Electron) app. Its “Update to the new VoxelPort” button moves you to 2.0.'],
    ],
  },
];
