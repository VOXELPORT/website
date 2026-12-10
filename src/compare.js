// The comparison on /compare. Every cell says only what the sources state; "Not checked" means it was not verified.
export const COMPARE = {
  verifiedOn: '2026-12-10',
  sources: [
    ['playit.gg', 'https://playit.gg/', 'Home page: free tier, "no port forwarding", Premium from $3/month, supported games'],
    ['playit.gg agent', 'https://github.com/playit-cloud/playit-agent', 'Source repository of the agent (BSD-2-Clause license)'],
    ['ngrok pricing', 'https://ngrok.com/pricing', 'Plans: Free, Hobbyist and pay-as-you-go; TCP on the free plan needs credit-card verification'],
    ['VoxelPort', 'https://github.com/VOXELPORT', 'This project: MIT-licensed apps, agent and relay'],
  ],
  definitions: [
    ['Server management', 'Creating, installing, starting and configuring the Minecraft server itself (versions, Java, console, backups, plugins).'],
    ['Connectivity', 'Giving a server on your own device an address players can reach without opening a port on your router. This is what a tunnel or relay does.'],
    ['Hosting', 'Running the server on the provider’s computers. None of the tools here do that: the server stays on your hardware.'],
  ],
};

const Y = { k: 'yes', t: 'Yes' };
const N = { k: 'no', t: 'No' };
const P = (t) => ({ k: 'part', t });
/** Feature, then VoxelPort, playit.gg, ngrok, port forwarding. */
export const TABLE = [
  ['Creates and manages the Minecraft server', P('Desktop and terminal apps'), N, N, N],
  ['No router port forwarding needed', Y, Y, Y, N],
  ['Players join with plain Minecraft', Y, P('Not checked'), P('Not checked'), Y],
  ['Free to use', P('Minecraft free; other games need Supporter'), P('Free tier; Premium $3/mo+'), P('Free plan; paid tiers'), P('Your ISP')],
  ['Open source', P('Apps, agent and relay (MIT)'), P('Agent (BSD-2-Clause)'), P('Not checked'), P('n/a')],
  ['Players connect to a provider address, not your home IP', Y, Y, P('Not checked'), N],
  ['Works for games other than Minecraft', P('Supporters'), Y, Y, Y],
  ['Runs the server on its own computers (hosting)', N, N, N, N],
];
