# vp-uptime: the status page's uptime monitor

Runs on `voxelport-oracle` once a minute and writes the history that https://voxelport.in/status shows
(`/dl/uptime.json`).

| File here | Installed as |
|---|---|
| `vp-uptime.cjs` | `/usr/local/sbin/vp-uptime.cjs` |
| `vp-uptime.service` | `/etc/systemd/system/vp-uptime.service` |
| `vp-uptime.timer` | `/etc/systemd/system/vp-uptime.timer` |

State (private) is kept in `/var/lib/voxelport-uptime/state.json`.

To install a change: copy `vp-uptime.cjs` over the installed one (`install -m 0755`), then
`systemctl start vp-uptime.service` once and check `/dl/uptime.json`. The timer picks it up from the next minute.

**Never probe a release file itself.** GitHub counts every request that reaches a release asset as a download. Until
2026-12-11 this monitor fetched `VoxelPort-Setup.exe` every minute, which added about 1,440 downloads a day and made
the public download count meaningless. The Windows check now reads the release's file list from the API (every 10
minutes) and only follows the first redirect of the public download link.
