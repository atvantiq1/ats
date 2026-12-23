/**
 * The 3D laptop drawn in the site's pictures, shared by the scene and laptop builders.
 * Body colours are CSS variables on `.lap`; the defaults are the site's own navy and silver.
 */
export const laptopCss = `.lap,.lap *{transform-style:preserve-3d}
.tilt{position:absolute;left:50%;top:67%;transform-style:preserve-3d}
.lap{position:absolute;width:940px;height:0;left:-470px;top:0}
.lid{position:absolute;left:0;bottom:0;width:940px;height:610px;transform-origin:50% 100%;transform:rotateX(14deg);border-radius:30px 30px 8px 8px;padding:20px 20px 34px;background:var(--lid,#16233f)}
.screen{position:relative;width:100%;height:100%;overflow:hidden;border-radius:12px;background:#f3f7ff;transform-style:flat}
.screen *{transform-style:flat}
.deck{position:absolute;left:0;top:0;width:940px;height:620px;border-radius:8px 8px 34px 34px;background:linear-gradient(var(--deck-top,#e9f0fb),var(--deck-bottom,#c5d2e8));transform-origin:50% 0;transform:rotateX(90deg)}
.keys{position:absolute;left:60px;right:60px;top:50px;height:300px;border-radius:14px;background:linear-gradient(90deg,var(--deck-bottom,#c5d2e8) 0 8px,transparent 8px) 0 0/68.3px 100%,linear-gradient(var(--deck-bottom,#c5d2e8) 0 8px,transparent 8px) 0 0/100% 75px,var(--keys,#1d2b4a)}
.pad{position:absolute;left:310px;width:320px;top:385px;height:195px;border-radius:18px;background:var(--pad,#b3c3de)}
.edge{position:absolute;left:16px;right:16px;bottom:-24px;height:24px;border-radius:0 0 22px 22px;background:var(--edge,#90a4c8);transform-origin:50% 0;transform:rotateX(-90deg)}
.shade{position:absolute;inset:20px -40px -70px;border-radius:60px;background:rgb(5 20 60/.42);filter:blur(34px);transform:translateZ(-28px)}
.wall{position:absolute;inset:0;background:radial-gradient(500px 380px at 80% 15%,#b9ecff,transparent 70%),linear-gradient(140deg,#2f7cf6,#5ab4ff 60%,#d4efff)}
.wall::before{content:"";position:absolute;left:64px;top:64px;width:400px;height:260px;border-radius:22px;background:linear-gradient(#fff 0 58px,rgb(255 255 255/.86) 58px);box-shadow:0 30px 50px -24px rgb(10 37 89/.5)}
.wall::after{content:"";position:absolute;left:240px;right:240px;bottom:24px;height:54px;border-radius:20px;background:rgb(255 255 255/.85)}`;

/** The laptop itself, open, with `screen` as the HTML on its display. */
export const laptopBody = (screen) =>
  `<div class="deck"><i class="shade"></i><div class="keys"></div><div class="pad"></div><div class="edge"></div></div><div class="lid"><div class="screen">${screen}</div></div>`;

/** One laptop placed in the frame, turned `turn` degrees, with optional body colours and extra transform. */
export const laptop = (screen, { turn = -20, x = 0, style = "", before = "" } = {}) =>
  `<div class="tilt" style="transform:${before}translateX(${x}px) rotateX(-17deg) rotateY(${turn}deg)"><div class="lap" style="${style}">${laptopBody(screen)}</div></div>`;
