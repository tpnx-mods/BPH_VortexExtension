# BPH_VortexExtension

![BPH_VortexExtension](https://raw.githubusercontent.com/tpnx-mods/BPH_VortexExtension/main/docs/banner.jpg)

**[Download on Nexus Mods](https://www.nexusmods.com/site/mods/3371)** · [GitHub releases](https://github.com/tpnx-mods/BPH_VortexExtension/releases/latest) · [More mods by tpnx](https://www.nexusmods.com/profile/tpnx)

[Vortex](https://www.nexusmods.com/about/vortex/) support for **Booster Pack Heroes**: Vortex finds the game, installs BepInEx and manages your mods.

## Features

- Finds the Steam version of the game automatically (Steam app 4618570).
- Downloads and installs **BepInEx 6** bleeding edge (build 794, Unity IL2CPP, win-x64) when you start managing the game.
- Installs mods packed with a `BepInEx\` folder, such as [BPH_AutoAim](https://github.com/tpnx-mods/BPH_AutoAim).
- Installs plain plugin DLLs into their own folder below `BepInEx\plugins\`.
- Starts the game from Vortex.

## Requirements

- [Vortex](https://www.nexusmods.com/about/vortex/)
- The Steam version of Booster Pack Heroes

## Installation

### With Vortex

Download it from [Nexus Mods](https://www.nexusmods.com/site/mods/3371) with **Mod Manager Download**, restart Vortex and continue with step 2.

### Manual

1. Download `BPH_VortexExtension-<version>.zip` from the [latest release](https://github.com/tpnx-mods/BPH_VortexExtension/releases/latest) and drop it onto the drop zone under **Extensions** in Vortex. Restart Vortex.
2. Open **Games** and click **Manage** on Booster Pack Heroes, then deploy.
3. On Linux or Steam Deck, set the Steam launch option `WINEDLLOVERRIDES="winhttp=n,b" %command%`.
4. Start the game once and wait for the main menu. The first start takes a few minutes and needs an internet connection.

## How it works

| File | What it does |
|---|---|
| `index.js` | Registers the game with Vortex, downloads BepInEx and installs mods relative to the game folder. |
| `info.json` | Name and version of the extension. |
| `gameart.png` | The picture Vortex shows for the game. |

## Known limitations

- Only the Steam version is detected. With another store, set the game folder by hand in Vortex.
- Tested with Vortex on Linux (game found, mod zip installs and deploys). The automatic BepInEx download is not tested yet.
- BepInEx is pinned to build 794. A newer game version can need a newer build.

## AI disclosure

This extension was made by tpnx with the help of AI: [Claude Code](https://claude.com/claude-code) by Anthropic.

- **AI-generated:** the JavaScript code, the workflows and this README, written by Claude based on tpnx's design and requests.
- **Done by a human:** the design, decisions and testing, all by tpnx.
- **Images:** the banner and the game picture in Vortex were created with Claude Code: a drawn emblem and text over a blurred game screenshot.
- **Not included:** no AI-generated audio, voices or models.

Commits made with AI help name Claude as co-author.

## License

[MIT](LICENSE): you may use, change and share this extension, also in your own work, as long as the copyright notice is kept. Booster Pack Heroes and all game data belong to their owners and are not covered by this license.
