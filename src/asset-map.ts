/// <reference types="vite/client" />
/**
 * Preview-build helper only (NOT part of the GitHub Pages ZIP).
 *
 * `npm run build` inlines the whole site into one self-contained dist/index.html.
 * This map lets assets/js/utils.js swap config.js image paths for inlined data
 * URIs. In the ZIP package this file does not exist and plain relative paths are used.
 */
const files = import.meta.glob(
  ["../assets/images/**/*.{svg,png,jpg,jpeg,webp,gif}", "!../assets/images/social/**"],
  { eager: true, query: "?url", import: "default" }
) as Record<string, string>;

const map: Record<string, string> = {};
for (const [key, url] of Object.entries(files)) {
  map[key.replace("../", "")] = url;
}

(window as unknown as { __ASSET_MAP__: Record<string, string> }).__ASSET_MAP__ = map;

export {};
