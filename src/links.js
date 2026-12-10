// Every outside address the site links to, in one place.
export const SITE = 'https://voxelport.in';
export const DISCORD = 'https://discord.gg/JAUfmey2fP';
export const GITHUB_ORG = 'https://github.com/VOXELPORT';
export const GITHUB_APP = 'https://github.com/VOXELPORT/VoxelPort-App';
export const GITHUB_AGENT = 'https://github.com/VOXELPORT/voxelport-agent';
export const GITHUB_RELAY = 'https://github.com/VOXELPORT/relay';
export const GITHUB_SITE = 'https://github.com/VOXELPORT/website';
export const AGENT_URL = 'https://cli.voxelport.in/agent/';
export const TERMINAL_URL = 'https://cli.voxelport.in';
export const DASHBOARD_URL = 'https://web.voxelport.in/agent.html';
export const WEB_CONTROL_URL = 'https://web.voxelport.in';
export const INSTAGRAM = 'https://www.instagram.com/voxelport.in/';
export const EXAMPLE_ADDR = 'play.voxelport.in:26137';
export const UPI_ID = 'trazhub@upi';
export const UPI_LINK = 'upi://pay?pa=trazhub@upi&pn=VoxelPort&cu=INR&tn=Support%20VoxelPort';
export const CONTACT = 'traz@voxelport.in';

/** The relays. `base` serves /api/status and /api/servers (CORS open); `play` is what Java players type. */
export const RELAYS = [
  { id: 'in', label: 'India', base: 'https://relay.voxelport.in', play: 'play.voxelport.in', where: 'Mumbai region' },
  { id: 'eu', label: 'Europe', base: 'https://eu.voxelport.in', play: 'play-eu.voxelport.in', where: 'Central Europe' },
  { id: 'la', label: 'Los Angeles', base: 'https://la.voxelport.in', play: 'play-la.voxelport.in', where: 'US West' },
];

/** Every VoxelPort web address, for the /links page and the status page. */
export const SUBDOMAINS = [
  { host: 'voxelport.in', what: 'This website: downloads, guides, status and the public server list.', kind: 'site' },
  { host: 'cli.voxelport.in', url: 'https://cli.voxelport.in', what: 'Install scripts and checksums for the terminal app (beta). The agent lives at cli.voxelport.in/agent.', kind: 'site' },
  { host: 'web.voxelport.in', url: 'https://web.voxelport.in', what: 'Web dashboard: create and watch agent tunnels, and web control for Supporter+ servers. Sign in with Discord.', kind: 'site' },
  { host: 'accounts.voxelport.in', url: 'https://accounts.voxelport.in', what: 'The accounts service behind Discord sign-in, ranks and custom addresses. Its page is the supporter checkout.', kind: 'service' },
  { host: 'relay.voxelport.in', url: 'https://relay.voxelport.in', what: 'India relay (Cloudflare route) and its public status page. direct.voxelport.in is the same relay without Cloudflare.', kind: 'relay' },
  { host: 'eu.voxelport.in', url: 'https://eu.voxelport.in', what: 'Europe relay and its public status page.', kind: 'relay' },
  { host: 'la.voxelport.in', url: 'https://la.voxelport.in', what: 'Los Angeles relay and its public status page.', kind: 'relay' },
  { host: 'play.voxelport.in', what: 'The address players type for India-relay servers (play-eu and play-la for the other relays). Not a web page.', kind: 'game' },
  { host: 'yourname.voxelport.in', what: 'Custom addresses claimed by supporters. They point at a relay, not at a web page.', kind: 'game' },
  { host: 'studio.voxelport.in', url: 'https://studio.voxelport.in', what: 'VoxelOverlays, a free stream-overlay studio by the same developer. A separate project.', kind: 'sibling' },
];
