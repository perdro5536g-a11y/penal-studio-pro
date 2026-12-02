import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const readJSON = (p) => JSON.parse(read(p));
const pkg = readJSON("package.json");
const articles = readJSON("src/data/articles.json");
const media = readJSON("src/data/media.json");
const extendedPath = path.join(root, "src/data/extended.json");
const extended = fs.existsSync(extendedPath)
  ? JSON.parse(fs.readFileSync(extendedPath, "utf8"))
  : [];
const allMedia = [
  ...media.filter((m) => !extended.some((x) => x.id === m.id)),
  ...extended,
];
const css = read("src/style.css");
const body = read("src/body.html");
const app = read("src/app.js");
const enhance = read("src/enhance.js");

// JSON dentro de <script>: escapa "<" para que nunca cierre el bloque.
const jsonForScript = (value) =>
  JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

let appOut = app
  .split("__DATA__")
  .join(jsonForScript(articles))
  .split("__MEDIA__")
  .join(jsonForScript(allMedia));

const builtAt = new Date().toISOString();
const contentHash = crypto
  .createHash("sha256")
  .update(
    JSON.stringify(articles) +
      JSON.stringify(allMedia) +
      css +
      appOut +
      enhance,
  )
  .digest("hex")
  .slice(0, 10);

const head = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Penal · Studio Pro</title>
<meta name="description" content="Estudio de Derecho Penal II · UAGRM. 127 artículos, podcasts extendidos, examen oral y repaso espaciado.">
<meta name="theme-color" content="#f3f3f5" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#202023" media="(prefers-color-scheme: dark)">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Penal">
<link rel="manifest" href="./manifest.webmanifest">
<link rel="apple-touch-icon" href="./assets/apple-touch-icon.png">
<link rel="icon" href="./assets/icon-192.png" sizes="192x192">
<link rel="icon" href="./assets/favicon.svg" type="image/svg+xml">
<style>
${css}
</style>`;

const html = `${head}
${body}
${appOut}
</script>
<script>
${enhance}
</script>
</body>
</html>
`;

fs.rmSync(path.join(root, "public"), { recursive: true, force: true });
fs.mkdirSync(path.join(root, "public/audio"), { recursive: true });
fs.mkdirSync(path.join(root, "public/assets"), { recursive: true });

fs.writeFileSync(path.join(root, "public/index.html"), html, "utf8");

for (const dir of ["src/audio", "src/extended-audio"]) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) continue;
  for (const name of fs.readdirSync(full)) {
    if (!name.endsWith(".mp3")) continue;
    fs.copyFileSync(
      path.join(full, name),
      path.join(root, "public/audio", name),
    );
  }
}

for (const name of fs.readdirSync(path.join(root, "src/static"))) {
  const from = path.join(root, "src/static", name);
  const to = path.join(root, "public", name);
  if (fs.statSync(from).isDirectory()) {
    fs.cpSync(from, to, { recursive: true });
  } else if (name === "sw.js") {
    fs.writeFileSync(
      to,
      fs.readFileSync(from, "utf8").replace("__BUILD__", contentHash),
      "utf8",
    );
  } else {
    fs.copyFileSync(from, to);
  }
}

const audioManifest = allMedia.map((m) => {
  const file = m.audioFile || `${m.id}.mp3`;
  const full = path.join(root, "public/audio", file);
  const hash = fs.existsSync(full)
    ? crypto
        .createHash("sha256")
        .update(fs.readFileSync(full))
        .digest("hex")
        .slice(0, 12)
    : null;
  return {
    id: m.id,
    title: m.title,
    file: `./audio/${file}`,
    duration: m.duration,
    type: m.type,
    extended: Boolean(m.extended),
    version: hash,
  };
});

const versionInfo = {
  appVersion: pkg.version,
  contentVersion: "2026.12.01",
  schemaVersion: 2,
  build: contentHash,
  builtAt,
  articles: articles.length,
  episodes: allMedia.length,
  audio: audioManifest,
};
fs.writeFileSync(
  path.join(root, "public/version.json"),
  JSON.stringify(versionInfo, null, 2) + "\n",
  "utf8",
);
fs.writeFileSync(
  path.join(root, "public/audio/manifest.json"),
  JSON.stringify(audioManifest, null, 2) + "\n",
  "utf8",
);
for (const name of ["CHANGELOG.md", "README.md"]) {
  if (fs.existsSync(path.join(root, name))) {
    fs.copyFileSync(path.join(root, name), path.join(root, "public", name));
  }
}

const dirSize = (p) => {
  const full = path.join(root, p);
  if (!fs.existsSync(full)) return 0;
  if (fs.statSync(full).isFile()) return fs.statSync(full).size;
  return fs
    .readdirSync(full)
    .reduce((sum, name) => sum + dirSize(path.join(p, name)), 0);
};
const size = (p) => {
  const n = dirSize(p);
  return n > 1024 * 1024
    ? `${(n / 1024 / 1024).toFixed(2)} MB`
    : `${(n / 1024).toFixed(1)} KB`;
};
console.log(`public/index.html  ${size("public/index.html")}`);
console.log(`audio             ${size("public/audio")}`);
console.log(
  `versión           ${pkg.version} · build ${contentHash} · ${builtAt}`,
);
console.log(`artículos         ${articles.length}`);
console.log(`episodios         ${allMedia.length}`);
