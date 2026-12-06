// Builds the downloadable GitHub-Pages ZIP:  node scripts/package.mjs
//
// Why this exists: `npm run build` produces a single self-contained preview file
// (dist/index.html). The ZIP below is the REAL deliverable – the plain multi-file
// static site (index.html + assets/ …) that is uploaded to GitHub.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execSync } from "node:child_process";

const root = process.cwd();
const NAME = "adult-creator-landing-page";
const stage = path.join(root, "dist-zip", NAME);

const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const exists = (p) => fs.existsSync(path.join(root, p));
const fail = (msg) => { console.error("✖ " + msg); process.exit(1); };

fs.rmSync(path.join(root, "dist-zip"), { recursive: true, force: true });
fs.mkdirSync(stage, { recursive: true });

/* ---------- 1. Build the packaged index.html (classic scripts, relative paths) ---------- */
const scripts = [
  "assets/js/utils.js",
  "assets/js/config.js",
  "assets/js/age-verification.js",
  "assets/js/gallery.js",
  "assets/js/main.js",
];
let html = read("index.html");
const tags = scripts.map((s) => `    <script src="${s}" defer></script>`).join("\n");
const re = /<!-- SCRIPTS:START -->[\s\S]*?<!-- SCRIPTS:END -->/;
if (!re.test(html)) fail("SCRIPTS markers missing in index.html");
html = html.replace(re, tags);
fs.writeFileSync(path.join(stage, "index.html"), html);

/* ---------- 2. Copy everything else ---------- */
const copy = (from, to = from) => {
  fs.cpSync(path.join(root, from), path.join(stage, to), { recursive: true });
};
copy("assets");
for (const f of ["404.html", "robots.txt", "sitemap.xml"]) copy(path.join("public", f), f);
for (const f of ["README.md", "LICENSE"]) copy(f);
copy(".github");
fs.writeFileSync(path.join(stage, ".nojekyll"), "");
fs.writeFileSync(path.join(stage, ".gitignore"), ".DS_Store\nThumbs.db\n");

/* ---------- 3. Verify: every referenced file exists ---------- */
let problems = 0;
const check = (p, from) => {
  if (/^(https?:|data:|mailto:|#)/.test(p)) return;
  if (!fs.existsSync(path.join(stage, p))) { console.error(`✖ missing: ${p}  (referenced in ${from})`); problems++; }
};

// 3a. index.html href/src
for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (m[1].startsWith("/")) { console.error(`✖ absolute path in index.html: ${m[1]}`); problems++; continue; }
  check(m[1], "index.html");
}
// 3b. config.js asset strings
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(read("assets/js/config.js"), sandbox);
const cfg = sandbox.window.SITE_CONFIG;
if (!cfg) fail("config.js did not define window.SITE_CONFIG");
const found = new Set();
(function walk(v) {
  if (typeof v === "string") { if (/^assets\/.+\.[a-z0-9]+$/i.test(v)) found.add(v); }
  else if (Array.isArray(v)) v.forEach(walk);
  else if (v && typeof v === "object") Object.values(v).forEach(walk);
})(cfg);
found.forEach((p) => check(p, "config.js"));
// 3c. no root-absolute asset paths in config
JSON.stringify(cfg, (k, v) => { if (typeof v === "string" && /^\/assets\//.test(v)) { console.error("✖ absolute path in config: " + v); problems++; } return v; });
// 3d. no absolute asset URLs in CSS/JS
for (const f of ["assets/css/style.css", "assets/css/themes.css", ...scripts]) {
  if (/url\(\s*["']?\//.test(read(f))) { console.error(`✖ absolute url() in ${f}`); problems++; }
}
if (problems) fail(`${problems} problem(s) found – ZIP not created.`);
console.log(`✔ verified ${found.size} config asset paths + index.html references`);

/* ---------- 4. Zip ---------- */
const zipPath = path.join(root, "dist-zip", `${NAME}.zip`);
execSync(`zip -r -q "${zipPath}" "${NAME}"`, { cwd: path.join(root, "dist-zip") });
fs.mkdirSync(path.join(root, "public"), { recursive: true });
fs.copyFileSync(zipPath, path.join(root, "public", `${NAME}.zip`));
console.log(`✔ created public/${NAME}.zip (${(fs.statSync(zipPath).size / 1024).toFixed(0)} KB)`);
