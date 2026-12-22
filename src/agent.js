// The VoxelPort agent: what the page and the build say about it. Plain ESM with no JSX.
export const AGENT_INSTALL = [
  { title: 'WINDOWS · POWERSHELL', command: 'irm https://cli.voxelport.in/agent/install.ps1 | iex' },
  { title: 'LINUX · x86-64 AND ARM64', command: 'curl -fsSL https://cli.voxelport.in/agent/install.sh | sh' },
];
export const CLOSED_APPS = "The VoxelPort terminal app, Android app and Fabric mod are closed. If you already have one it keeps working, but it gets no more updates or fixes.";
