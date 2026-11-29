// Page copy that more than one page (or the build) uses. Plain ESM with no JSX.
import { EXAMPLE_ADDR } from './data.js';

/** The links every page's nav shares. (The Discord button is added by Nav itself.) */
export const SITE_NAV = [
  ['How it works', '/#how'],
  ['Download', '/#download'],
  ['Compare', '/#compare'],
  ['FAQ', '/#faq'],
  ['Support', '/#support'],
];

export const HOME_COPY = {
  category: ['Open-source tunnel for game servers', 'Túnel de código abierto para servidores de juegos'],
  tagline: ['Your world. Your hardware.', 'Tu mundo. Tu equipo.'],
  intro: ['VoxelPort gives a server on your own computer a public address, with no port forwarding. Install the agent, then create tunnels on the web.', 'VoxelPort da una dirección pública a un servidor en tu propio equipo, sin abrir puertos. Instala el agente y crea túneles en la web.'],
  crossplay: ['Java and Bedrock tunnels', 'Túneles Java y Bedrock'],
  openSource: ['Free and open source', 'Gratis y de código abierto'],
  playerAccounts: ['Players need no account', 'Los jugadores no necesitan cuenta'],
  download: ['Get the agent', 'Obtener el agente'],
  dashboard: ['Open my tunnels', 'Abrir mis túneles'],
  releaseLabel: ['VoxelPort agent', 'Agente de VoxelPort'],
  releaseIntro: ['Runs on Windows and Linux. You create and watch its tunnels on web.voxelport.in.', 'Funciona en Windows y Linux. Creas y vigilas sus túneles en web.voxelport.in.'],
  releaseLink: ['How it works', 'Cómo funciona'],
  discordRequirement: ['You sign in with Discord and join our Discord server.', 'Inicias sesión con Discord y te unes a nuestro servidor.'],
  connection: ["Your computer runs the server. VoxelPort's relay connects players to it, even behind CGNAT.", 'Tu equipo ejecuta el servidor. El relé de VoxelPort conecta a los jugadores, incluso detrás de CGNAT.'],
  socialTitle: ['Find us online', 'Encuéntranos en línea'],
};

export const TICKER = ['No port forwarding', 'A free .voxelport.in address', 'Bedrock players too', 'Java set up for you', 'Players need no account', 'Open source', 'Free to use'];

export const STEPS = [
  { n: '1', title: 'INSTALL', desc: 'Install the VoxelPort agent: one command on Windows or Linux.', sprite: 'grass' },
  { n: '2', title: 'LINK IT', desc: 'Run it, open the link it shows, sign in with Discord and approve.', sprite: 'bolt' },
  { n: '3', title: 'CREATE A TUNNEL', desc: 'On web.voxelport.in choose the type, local port and region. You get an address like ' + EXAMPLE_ADDR + '.', sprite: 'card' },
  { n: '4', title: 'FRIENDS JOIN', desc: 'They paste it into Multiplayer → Add Server. That is it.', sprite: 'heart' },
];

// Last checked against the sources below. Only what those pages state is claimed; "Not checked" means we did not verify it.
export const COMPARE = {
  verifiedOn: '2026-11-20',
  sources: [
    ['playit.gg', 'https://playit.gg/', 'Home page: free tier, "no port forwarding", Premium from $3/month, supported games'],
    ['playit.gg agent', 'https://github.com/playit-cloud/playit-agent', 'Source repository of the agent (BSD-2-Clause license)'],
    ['ngrok pricing', 'https://ngrok.com/pricing', 'Plans: Free, Hobbyist and pay-as-you-go; TCP on the free plan needs credit-card verification'],
    ['VoxelPort', 'https://github.com/VOXELPORT/voxelport-agent', 'This project: MIT-licensed agent and relay'],
  ],
  definitions: [
    ['Server management', 'Creating, installing, starting and configuring the Minecraft server itself (versions, Java, console, backups, plugins).'],
    ['Connectivity', 'Giving a server on your own device an address players can reach without opening a port on your router. This is what a tunnel or relay does.'],
    ['Hosting', 'Running the server on the provider’s computers. None of the tools here do that: the server stays on your hardware.'],
  ],
};

const Y = { k: 'yes', t: 'YES' };
const N = { k: 'no', t: 'NO' };
const P = (t) => ({ k: 'part', t });
/** Feature, then VoxelPort, playit.gg, ngrok, port forwarding. Each cell is what the sources above state. */
export const TABLE = [
  ['Creates and manages the Minecraft server', P('Terminal app only'), N, N, N],
  ['No router port forwarding needed', Y, Y, Y, N],
  ['Players join with plain Minecraft', Y, P('Not checked'), P('Not checked'), Y],
  ['Free to use', P('Minecraft free; other games need Supporter'), P('Free tier; Premium $3/mo+'), P('Free plan; paid tiers'), P('Your ISP')],
  ['Open source', P('Agent and relay (MIT)'), P('Agent (BSD-2-Clause)'), P('Not checked'), P('n/a')],
  ['Players connect to a provider address, not your home IP', Y, Y, P('Not checked'), N],
  ['Works for games other than Minecraft', P('Supporters'), Y, Y, Y],
  ['Runs the server on its own computers (hosting)', N, N, N, N],
];

