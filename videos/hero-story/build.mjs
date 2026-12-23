/** Writes index.html from source/film.tmpl, adding the site's own service icons. Run: node build.mjs */
import { readFileSync, writeFileSync } from "node:fs";
import { SERVICE_ICON_PATHS } from "../../src/content/service-icons.ts";
const src = readFileSync(new URL("source/film.tmpl", import.meta.url), "utf8");
const icon = (_, slug) =>
  `<svg class="ico" viewBox="0 0 24 24">${SERVICE_ICON_PATHS[slug].map((d) => `<path d="${d}"/>`).join("")}</svg>`;
writeFileSync(new URL("index.html", import.meta.url), src.replace(/\{\{icon:([\w-]+)\}\}/g, icon));
