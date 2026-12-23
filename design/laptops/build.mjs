/**
 * Draws one picture per laptop in src/content/laptops.ts into public/images/laptop-<slug>.jpg.
 * Run from the project root:  node design/laptops/build.mjs [slug ...]
 * Needs Google Chrome (set CHROME to its path if it is not in the usual place) and ffmpeg.
 */
import { LAPTOP_IMAGE_SIZE, laptops } from "../../src/content/laptops.ts";
import { laptop, laptopCss } from "../lib/laptop.mjs";
import { fontFace, renderImages } from "../lib/render.mjs";

const { width: WIDTH, height: HEIGHT } = LAPTOP_IMAGE_SIZE;

/** Body colours by family, close to the real finish of each line. */
const FINISH = {
  black: "--lid:#15171c;--deck-top:#3a3e46;--deck-bottom:#23262c;--keys:#0d0f12;--pad:#2f333a;--edge:#15171c",
  carbon: "--lid:#1c2230;--deck-top:#4a5263;--deck-bottom:#30374a;--keys:#141925;--pad:#3e4658;--edge:#222838",
  silver: "--lid:#1b2233;--deck-top:#eef1f5;--deck-bottom:#c9cfd8;--keys:#232a36;--pad:#d7dce4;--edge:#a9b1bf",
  grey: "--lid:#1b2233;--deck-top:#b8bfca;--deck-bottom:#8e96a4;--keys:#1d2330;--pad:#a3abb8;--edge:#6f7786",
};
const finishOf = (item) => {
  if (item.brand === "Lenovo") return item.model.includes("E14") ? "grey" : "black";
  if (item.brand === "Dell") return item.model.includes("3410") ? "grey" : "carbon";
  return item.model.includes("ProBook") ? "grey" : "silver";
};

const bar = (x, y, w, colour, h = 18) => `<i style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:99px;background:${colour}"></i>`;

/** What each laptop shows on screen, by what it is good for. */
const SCREEN = {
  office: '<div class="wall"></div>',
  student: `<div style="position:absolute;inset:0;background:#eef4ff"></div><div style="position:absolute;left:150px;right:150px;top:40px;bottom:0;background:#fff;border-radius:10px 10px 0 0;box-shadow:0 10px 30px -10px rgb(10 37 89/.35)"></div>${bar(200, 90, 300, "#0a2559", 30)}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => bar(200, 160 + i * 44, [500, 460, 520, 380, 500, 440, 520, 300][i], "#cbdaf3")).join("")}`,
  coding: `<div style="position:absolute;inset:0;background:#0a1c44"></div><div style="position:absolute;left:0;top:0;bottom:0;width:170px;background:#0a2559"></div>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => bar(30, 40 + i * 50, 70 + ((i * 29) % 50), i === 2 ? "#8fdcff" : "#2f7cf6", 14) + bar(210 + [0, 40, 80, 80, 40, 0, 40, 80, 40, 0][i], 40 + i * 50, [260, 330, 210, 380, 240, 180, 300, 260, 200, 120][i], ["#8fdcff", "#5ab4ff", "#fff", "#2f7cf6"][i % 4], 20)).join("")}`,
  design: `<div style="position:absolute;inset:0;background:#1d2b4a"></div><div style="position:absolute;left:120px;top:40px;right:40px;bottom:40px;border-radius:10px;background:radial-gradient(260px 200px at 30% 40%,#8fdcff,transparent 70%),radial-gradient(280px 220px at 75% 65%,#5ab4ff,transparent 70%),linear-gradient(135deg,#1453d1,#0a2559)"></div><i style="position:absolute;left:420px;top:150px;width:220px;height:220px;border-radius:50%;border:10px solid #fff;opacity:.9"></i>${[0, 1, 2, 3, 4, 5].map((i) => `<i style="position:absolute;left:30px;top:${50 + i * 80}px;width:60px;height:60px;border-radius:14px;background:${["#2f7cf6", "#8fdcff", "#5ab4ff", "#fff", "#2f7cf6", "#8fdcff"][i]}"></i>`).join("")}`,
};

const css = `${fontFace}
${laptopCss}
*{box-sizing:border-box;margin:0}
body{width:${WIDTH}px;height:${HEIGHT}px;overflow:hidden}
main{position:relative;width:100%;height:100%;overflow:hidden;perspective:2600px;background:radial-gradient(700px 520px at 62% 38%,#cdeaff,transparent 70%),radial-gradient(circle,rgb(20 83 209/.14) 2px,transparent 2.5px) 0 0/30px 30px,#eef4ff}`;

const picture = (item) => {
  const large = item.screen.startsWith("15");
  const scale = large ? 0.7 : 0.64;
  return `<!doctype html><meta charset="utf-8"><style>${css}</style><main>${laptop(SCREEN[item.use], {
    turn: -22,
    before: `translate(60px,${large ? -10 : -4}px) scale3d(${scale},${scale},${scale}) `,
    style: FINISH[finishOf(item)],
  })}</main>`;
};

const only = process.argv.slice(2);
const chosen = laptops.filter((item) => only.length === 0 || only.includes(item.slug));
await renderImages(chosen.map((item) => ({ name: `laptop-${item.slug}`, width: WIDTH, height: HEIGHT, html: picture(item) })));
