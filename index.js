const path = require("path");
const { fs, log, util } = require("vortex-api");

const GAME_ID = "boosterpackheroes";
const STEAM_ID = "4618570";
const EXE = "Booster Pack Heroes.exe";
const PLUGINS = path.join("BepInEx", "plugins");
// Bleeding edge build: the BepInEx 6 pre-releases cannot read this game's Unity 6 metadata.
const BEPINEX_FILE = "BepInEx-Unity.IL2CPP-win-x64-6.0.0-be.794+54792c7.zip";
const BEPINEX_URL =
  "https://builds.bepinex.dev/projects/bepinex_be/794/" + encodeURIComponent(BEPINEX_FILE);

const segmentsOf = (file) => file.split(path.sep);
const isFile = (file) => !file.endsWith(path.sep);
const indexOfSegment = (file, name) =>
  segmentsOf(file).findIndex((seg) => seg.toLowerCase() === name);

const copy = (source, destination) => ({ type: "copy", source, destination });

async function testMod(files, gameId) {
  return {
    supported: gameId === GAME_ID && files.some((f) => f.toLowerCase().endsWith(".dll")),
    requiredFiles: [],
  };
}

// Everything is installed relative to the game folder. Three layouts are understood:
// the BepInEx package itself, a mod packed with a "BepInEx" folder, and a bare plugin.
async function installMod(files, destinationPath) {
  const loader = files.find((f) => path.basename(f).toLowerCase() === "winhttp.dll");
  if (loader !== undefined) {
    const root = loader.slice(0, loader.length - path.basename(loader).length);
    return {
      instructions: files
        .filter((f) => isFile(f) && f.startsWith(root))
        .map((f) => copy(f, f.slice(root.length))),
    };
  }

  const packed = files.filter((f) => isFile(f) && indexOfSegment(f, "bepinex") !== -1);
  if (packed.length > 0) {
    return {
      instructions: packed.map((f) =>
        copy(f, path.join("BepInEx", ...segmentsOf(f).slice(indexOfSegment(f, "bepinex") + 1))),
      ),
    };
  }

  // A bare plugin gets its own folder, named after the archive, unless it brings one.
  const folder = path.basename(destinationPath, ".installing");
  return {
    instructions: files.filter(isFile).map((f) =>
      copy(f, path.join(PLUGINS, segmentsOf(f).length > 1 ? f : path.join(folder, f))),
    ),
  };
}

// Downloads and installs BepInEx once, when the game folder has none.
async function installBepInEx(api, gamePath) {
  const present = await fs.statAsync(path.join(gamePath, "winhttp.dll")).then(
    () => true,
    () => false,
  );
  const downloads = api.getState().persistent.downloads?.files ?? {};
  if (present || Object.values(downloads).some((d) => d.localPath === BEPINEX_FILE)) {
    return;
  }

  const emit = (event, ...args) =>
    new Promise((resolve, reject) =>
      api.events.emit(event, ...args, (err, id) => (err ? reject(err) : resolve(id))),
    );

  api.sendNotification({
    type: "info",
    message: "Downloading BepInEx 6 for Booster Pack Heroes",
    displayMS: 5000,
  });
  try {
    const id = await new Promise((resolve, reject) =>
      api.events.emit(
        "start-download",
        [BEPINEX_URL],
        { game: GAME_ID },
        BEPINEX_FILE,
        (err, downloadId) => (err ? reject(err) : resolve(downloadId)),
        "never",
        { allowInstall: false },
      ),
    );
    await emit("start-install-download", id, true);
  } catch (err) {
    log("warn", "BepInEx download failed", err.message);
    api.showErrorNotification("Could not install BepInEx, install it by hand", err, {
      allowReport: false,
    });
  }
}

function main(context) {
  context.registerGame({
    id: GAME_ID,
    name: "Booster Pack Heroes",
    mergeMods: true,
    queryPath: () => util.GameStoreHelper.findByAppId([STEAM_ID]).then((game) => game.gamePath),
    queryModPath: () => ".",
    logo: "gameart.png",
    executable: () => EXE,
    requiredFiles: [EXE, "GameAssembly.dll"],
    setup: util.toBlue(async (discovery) => {
      await fs.ensureDirWritableAsync(path.join(discovery.path, PLUGINS));
      await installBepInEx(context.api, discovery.path);
    }),
    environment: { SteamAPPId: STEAM_ID },
    details: { steamAppId: Number(STEAM_ID) },
  });

  context.registerInstaller(
    `${GAME_ID}-mod`,
    25,
    util.toBlue(testMod),
    util.toBlue(installMod),
  );

  return true;
}

module.exports = { default: main };
