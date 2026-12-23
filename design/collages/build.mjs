/**
 * Builds the collage images for the Digital and IT areas from the site's own pictures and icons.
 * Run from the project root, after design/scenes/build.mjs:  node design/collages/build.mjs
 * Needs Google Chrome (set CHROME to its path if it is not in the usual place) and ffmpeg.
 */
import { fontFace, icon, photo, renderImages } from "../lib/render.mjs";

const picture = (area, name, label, style = "") =>
  `<div class="tile" style="grid-area:${area}"><div class="photo" style="background-image:url('${photo(name)}');${style}"></div><b class="label">${label}</b></div>`;
const service = (area, slug, label, tone) =>
  `<div class="tile service ${tone}" style="grid-area:${area}">${icon(slug)}<b>${label}</b></div>`;

const chat = (area) => `<div class="tile chat" style="grid-area:${area}">
  <div class="bar">${icon("whatsapp-business-api")}<b>WhatsApp API</b></div>
  <div class="thread">
    <p class="in"><i class="shot">${icon("it-rentals")}</i>Your order is ready.</p>
    <p class="out">Great, thank you! <span>✓✓</span></p>
  </div></div>`;

const collages = {
  digital: {
    tiles: [
      picture("rcs", "scene-rcs", "RCS", "background-position:50% 30%"),
      chat("chat"),
      picture("sms", "scene-sms", "Bulk SMS", "background-position:50% 22%"),
      service("a", "call-centre-dialler", "Dialler", "blue"),
      service("b", "cloud-email-solutions", "Email", "white"),
      service("c", "antivirus", "Antivirus", "navy"),
      service("d", "application-development", "Apps", "sky"),
      service("e", "erp-solutions", "ERP", "blue"),
    ],
    wide: `"rcs rcs rcs rcs chat chat chat chat chat chat chat sms sms sms sms"
           "rcs rcs rcs rcs chat chat chat chat chat chat chat sms sms sms sms"
           "a a a b b b c c c d d d e e e"`,
    tall: `"chat chat chat chat rcs rcs" "chat chat chat chat rcs rcs" "sms sms sms sms rcs rcs" "a a b b c c" "d d d e e e"`,
    tallRows: "1.4fr 1.4fr 1.1fr 1fr 1fr",
  },
  it: {
    tiles: [
      picture("rent", "rentals", "Laptops on rent", "background-position:45% 60%"),
      picture("fix", "scene-refurbished", "Refurbished laptops", "background-position:50% 44%"),
      picture("cam", "cctv", "CCTV", "background-size:330%;background-position:8% 6%"),
      picture("fleet", "scene-rentals", "Office IT", "background-position:45% 60%"),
      service("a", "biometric", "Biometric", "blue"),
      service("b", "firewall", "Firewall", "white"),
      service("c", "networking", "Wi-Fi", "navy"),
      service("d", "websites", "Websites", "sky"),
      service("e", "it-amc", "AMC", "blue"),
    ],
    wide: `"rent rent rent rent rent rent rent rent fix fix fix fix fix fix fix"
           "rent rent rent rent rent rent rent rent cam cam cam fleet fleet fleet fleet"
           "a a a b b b c c c d d d e e e"`,
    tall: `"rent rent rent rent rent rent" "rent rent rent rent rent rent" "fix fix fix fix cam cam" "fleet fleet fleet a a a" "b b b c c c"`,
  },
};
const shapes = {
  wide: { width: 1600, height: 1000, rows: "1fr 1fr 0.62fr", columns: 15 },
  tall: { width: 1200, height: 1400, rows: "1fr 1fr 1.1fr 0.85fr 0.85fr", columns: 6 },
};

const css = `
${fontFace}
*{box-sizing:border-box;margin:0}
body{font-family:J,sans-serif;background:#cfe0ff;color:#0b1730}
main{display:grid;gap:18px;padding:18px;background:linear-gradient(135deg,#bcd4ff,#e2edff 55%,#c7ecff)}
.tile{position:relative;overflow:hidden;border-radius:38px;min-width:0;min-height:0}
.photo{position:absolute;inset:0;background-size:cover}
.photo::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 55%,rgb(10 37 89/.45))}
.label{position:absolute;left:22px;bottom:22px;padding:13px 26px;border-radius:99px;background:#fff;color:#1453d1;font-size:42px;line-height:1.1;letter-spacing:-.02em;white-space:nowrap}
.service{display:grid;place-content:center;justify-items:center;gap:12px;font-size:42px;letter-spacing:-.02em}
.service svg{width:104px;height:104px}
.blue{background:#1453d1;color:#fff}.navy{background:#0a2559;color:#8fdcff}.white{background:#fff;color:#1453d1}.sky{background:#8fdcff;color:#0a2559}
.chat{display:flex;flex-direction:column;background:#fff}
.bar{display:flex;align-items:center;gap:18px;padding:26px 34px;background:#0b7a54;color:#fff;font-size:50px;letter-spacing:-.02em}
.bar svg{width:74px;height:74px}
.thread{flex:1;display:flex;flex-direction:column;justify-content:center;gap:24px;padding:26px 30px;background:#eaf2ee}
.thread p{max-width:88%;padding:22px 28px;border-radius:30px;font-size:42px;font-weight:600;line-height:1.25;background:#fff;box-shadow:0 8px 20px -12px rgb(12 38 92/.4)}
.thread .in{border-bottom-left-radius:8px}
.thread .out{align-self:flex-end;background:#d4f7cf;border-bottom-right-radius:8px}
.out span{color:#1da1f2;letter-spacing:-.22em}
.shot{display:grid;place-items:center;height:170px;margin:-8px -14px 16px;border-radius:22px;background:linear-gradient(135deg,#1453d1,#2f7cf6);color:#fff}
.shot svg{width:150px;height:150px}`;

await renderImages(
  Object.entries(collages).flatMap(([name, collage]) =>
    Object.entries(shapes).map(([shapeName, shape]) => ({
      name: `collage-${name}-${shapeName}`,
      width: shape.width,
      height: shape.height,
      html: `<!doctype html><meta charset="utf-8"><style>${css}
main{width:${shape.width}px;height:${shape.height}px;grid-template-columns:repeat(${shape.columns},minmax(0,1fr));grid-template-rows:${collage[`${shapeName}Rows`] ?? shape.rows};grid-template-areas:${collage[shapeName]}}</style>
<main>${collage.tiles.filter((tile) => collage[shapeName].match(new RegExp(`\\b${tile.match(/grid-area:(\w+)/)[1]}\\b`))).join("")}</main>`,
    })),
  ),
);
