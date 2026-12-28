#!/usr/bin/env node
/**
 * Build the brickbay.dev GitHub Pages site.
 *
 *   node scripts/build-site.mjs [--out <dir>]
 *
 * - Copies site/ (SPA shell, assets, animations, CNAME) to the output.
 * - Copies the sibling bricks-html dist/ modules into assets/build/bricks-html/.
 * - Copies the sibling bricks-js package dist bundles into assets/build/bricks-js/<name>/.
 * - Copies the sibling bricks-css folders into bricks-css/.
 *
 * Siblings are resolved from an environment override, from ../bricks-<name>
 * (local workspace), or from vendor/bricks-<name> (GitHub Actions checkout).
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE_DIR = path.join(REPO_ROOT, "site");

function argValue(flag, fallback) {
  const index = process.argv.indexOf(flag);
  if (index === -1) return fallback;
  const value = process.argv[index + 1];
  if (!value) throw new Error(`${flag} requires a directory argument`);
  return path.resolve(value);
}

const OUT_DIR = argValue("--out", path.join(REPO_ROOT, "_site"));

function siblingDir(name, marker) {
  const envKey = `BRICKS_${name.toUpperCase().replace(/-/g, "_")}_DIR`;
  const candidates = [
    process.env[envKey],
    path.resolve(REPO_ROOT, "..", `bricks-${name}`),
    path.join(REPO_ROOT, "vendor", `bricks-${name}`),
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (existsSync(path.join(candidate, marker))) return candidate;
  }
  throw new Error(
    `build-site: cannot find bricks-${name} with ${marker}; checked:\n  ${candidates.join("\n  ")}\n` +
      `Build the sibling repos first (cd <repo> && npm install && npm run build) or set ${envKey}.`,
  );
}

function copy(source, destination) {
  mkdirSync(path.dirname(destination), { recursive: true });
  cpSync(source, destination, { recursive: true, force: true });
}

const bricksHtml = siblingDir("html", path.join("dist", "bricks", "button", "button.js"));
const bricksJs = siblingDir("js", path.join("packages", "tabs", "dist", "index.js"));
const bricksCss = siblingDir("css", path.join("tokens", "tokens.css"));

rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR, { recursive: true });

copy(SITE_DIR, path.join(OUT_DIR, "site-tmp"));
for (const entry of readdirSync(path.join(OUT_DIR, "site-tmp"))) {
  copy(path.join(OUT_DIR, "site-tmp", entry), path.join(OUT_DIR, entry));
}
rmSync(path.join(OUT_DIR, "site-tmp"), { recursive: true, force: true });

copy(path.join(bricksHtml, "dist"), path.join(OUT_DIR, "assets", "build", "bricks-html"));

const jsOut = path.join(OUT_DIR, "assets", "build", "bricks-js");
mkdirSync(jsOut, { recursive: true });
let jsCount = 0;
for (const name of readdirSync(path.join(bricksJs, "packages")).sort()) {
  const dist = path.join(bricksJs, "packages", name, "dist", "index.js");
  if (!existsSync(dist)) continue;
  copy(dist, path.join(jsOut, name, "index.js"));
  jsCount += 1;
}

for (const part of ["tokens", "base", "themes", "components", "icons"]) {
  copy(path.join(bricksCss, part), path.join(OUT_DIR, "bricks-css", part));
}

console.log(
  `built site into ${OUT_DIR} (bricks-html from ${path.relative(REPO_ROOT, bricksHtml) || "."}, ` +
    `${jsCount} bricks-js packages, bricks-css from ${path.relative(REPO_ROOT, bricksCss) || "."})`,
);
