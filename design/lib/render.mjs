/** Shared by the picture builders: turns HTML into JPEGs in public/images with headless Chrome and ffmpeg. */
import { execFile } from "node:child_process";
import { mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { SERVICE_ICON_PATHS } from "../../src/content/service-icons.ts";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PARALLEL_RENDERS = 4;
const run = promisify(execFile);
const root = resolve(import.meta.dirname, "../..");

export const photo = (name) => pathToFileURL(join(root, "public/images", `${name}.jpg`)).href;
export const icon = (slug) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${SERVICE_ICON_PATHS[slug].map((d) => `<path d="${d}"/>`).join("")}</svg>`;
export const fontFace = `@font-face{font-family:J;src:url('${pathToFileURL(join(root, "videos/hero-story/assets/fonts/plus-jakarta-sans-latin.woff2")).href}');font-weight:200 800}`;

/** Renders `{ name, width, height, html }` jobs, a few at a time, to `public/images/<name>.jpg`. */
export async function renderImages(jobs) {
  const work = mkdtempSync(join(tmpdir(), "site-pictures-"));
  const queue = [...jobs];
  const worker = async () => {
    for (let job = queue.shift(); job; job = queue.shift()) {
      const page = join(work, `${job.name}.html`);
      const png = join(work, `${job.name}.png`);
      const out = join(root, "public/images", `${job.name}.jpg`);
      writeFileSync(page, job.html);
      // A profile of its own lets the renders run side by side.
      await run(CHROME, ["--headless=new", `--user-data-dir=${join(work, `profile-${job.name}`)}`, "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1", `--window-size=${job.width},${job.height}`, "--virtual-time-budget=4000", `--screenshot=${png}`, pathToFileURL(page).href]);
      await run("ffmpeg", ["-y", "-loglevel", "error", "-i", png, "-q:v", "3", out]);
      console.log(out, `${Math.round(statSync(out).size / 1024)} KB`);
    }
  };
  try {
    await Promise.all(Array.from({ length: PARALLEL_RENDERS }, worker));
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
