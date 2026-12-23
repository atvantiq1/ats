/**
 * Draws the service pictures (3D laptops and phones, no people) into public/images/scene-*.jpg.
 * Run from the project root:  node design/scenes/build.mjs [name ...]
 * Then rebuild the collages, which use them:  node design/collages/build.mjs
 * Needs Google Chrome (set CHROME to its path if it is not in the usual place) and ffmpeg.
 */
import { laptop, laptopBody, laptopCss } from "../lib/laptop.mjs";
import { fontFace, icon, renderImages } from "../lib/render.mjs";

const WIDTH = 1600;
const HEIGHT = 1067;
const repeat = (count, draw) => Array.from({ length: count }, (_, index) => draw(index)).join("");
const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7"/></svg>';
const TICKS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.500 12.500l4 4 8-9M11 15l1.500 1.500 8-9"/></svg>';

const css = `${fontFace}
${laptopCss}
*{box-sizing:border-box;margin:0}
body{width:${WIDTH}px;height:${HEIGHT}px;overflow:hidden;font-family:J,sans-serif;font-weight:700;color:#0b1730;letter-spacing:-.02em}
main{position:relative;width:100%;height:100%;overflow:hidden;perspective:2600px}
.light{background:radial-gradient(900px 700px at 70% 35%,#bfe6ff,transparent 70%),radial-gradient(circle,rgb(20 83 209/.16) 2.4px,transparent 2.9px) 0 0/36px 36px,#e8f1ff}
.blue{background:radial-gradient(1000px 800px at 75% 25%,#3f8bff,transparent 70%),linear-gradient(150deg,#1453d1,#0d3fae)}
.green{background:radial-gradient(900px 700px at 70% 35%,#a9ecc6,transparent 70%),radial-gradient(circle,rgb(11 122 84/.2) 2.4px,transparent 2.9px) 0 0/36px 36px,#def5e8}
.ring{position:absolute;border:3px solid rgb(255 255 255/.16);border-radius:50%}
.badge{position:absolute;right:190px;top:560px;width:250px;height:250px;padding:54px;border-radius:70px;background:#fff;color:#1453d1;box-shadow:0 50px 70px -30px rgb(5 20 60/.7)}
.light .badge{background:#1453d1;color:#fff}
.tag{position:absolute;padding:26px 44px;border-radius:99px;background:#fff;color:#1453d1;font-size:52px;font-weight:800;white-space:nowrap;box-shadow:0 34px 54px -26px rgb(5 20 60/.7)}
.i{display:grid;place-items:center}.i svg,.badge svg{width:100%;height:100%}
.abs{position:absolute}.card{position:absolute;border-radius:18px;background:#fff;box-shadow:0 12px 24px -16px rgb(10 37 89/.55)}
.bar{border-radius:99px;background:#cbdaf3}.b{background:#1453d1}.s{background:#8fdcff}.n{background:#0a2559}.m{background:#2f7cf6}
.top{position:absolute;left:0;right:0;top:0;height:76px;padding:0 30px;display:flex;align-items:center;gap:18px;background:#fff;border-bottom:2px solid #dfe7f3;font-size:32px}
.top .i{width:44px;height:44px;color:#1453d1}
.phone{position:absolute;left:50%;top:70px;width:500px;height:1020px;margin-left:-250px;padding:18px;border-radius:76px;background:#0b1730;box-shadow:0 80px 100px -40px rgb(10 37 89/.7),inset 0 0 0 4px #33456b;transform:rotateY(-16deg) rotateX(5deg) rotateZ(3deg)}
.face{height:100%;overflow:hidden;border-radius:60px;background:#e6efea}
.head{display:flex;align-items:center;gap:20px;height:136px;padding:0 30px;color:#fff;font-size:42px}
.head .i{width:78px;height:78px;padding:15px;border-radius:50%;background:#fff}
.msg{margin:24px 24px 0;padding:24px 28px;border-radius:30px;background:#fff;font-size:38px;line-height:1.25;box-shadow:0 12px 24px -16px rgb(10 37 89/.6)}
.me{margin-left:110px}
.pic{height:210px;margin:-10px -14px 18px;border-radius:22px;background:linear-gradient(135deg,#1453d1,#46a0ff);color:#fff}
.pic svg{width:150px!important;height:150px!important}
.cta{margin:20px -28px -24px;padding:20px;border-top:2px solid #e3ebf5;color:#0a6fae;text-align:center}
.tile{position:absolute;width:190px;height:190px;padding:42px;border-radius:52px;background:#1fae6b;color:#fff;box-shadow:0 40px 60px -26px rgb(6 70 48/.7)}
.reply{position:absolute;padding:26px 42px;border-radius:42px 42px 10px 42px;background:#fff;font-size:46px;white-space:nowrap;box-shadow:0 34px 54px -24px rgb(10 37 89/.6)}`;

const page = (tone, body) => `<!doctype html><meta charset="utf-8"><style>${css}</style><main class="${tone}">${tone === "blue" ? '<i class="ring" style="left:300px;top:40px;width:1000px;height:1000px"></i><i class="ring" style="left:80px;top:-180px;width:1440px;height:1440px"></i>' : ""}${body}</main>`;
const badge = (slug) => `<div class="badge i">${icon(slug)}</div>`;
const top = (slug, title) => `<div class="top"><span class="i">${icon(slug)}</span>${title}</div>`;
const phone = ({ bar, title, slug, messages, face = "#e6efea" }) => `<div class="phone"><div class="face" style="background:${face}"><div class="head" style="background:${bar}"><span class="i" style="color:${bar}">${icon(slug)}</span>${title}</div>${messages}</div></div>`;
const line = (x, y, width, tone = "", height = 18) => `<i class="abs bar ${tone}" style="left:${x}px;top:${y}px;width:${width}px;height:${height}px"></i>`;
const tile = (left, topPx, turn, content, style = "") => `<div class="tile i" style="left:${left}px;top:${topPx}px;transform:rotate(${turn}deg);${style}">${content}</div>`;

const inbox = `${top("cloud-email-solutions", "Inbox")}<div class="abs n" style="left:0;top:76px;width:190px;bottom:0"></div>${repeat(5, (i) => line(30, 118 + i * 56, 120, i ? "m" : "s"))}${repeat(5, (i) => `<div class="card" style="left:216px;top:${98 + i * 90}px;width:660px;height:76px"></div><i class="abs bar ${["b", "m", "s", "b", "m"][i]}" style="left:236px;top:${114 + i * 90}px;width:44px;height:44px"></i>${line(304, 116 + i * 90, 190, "n", 16)}${line(304, 144 + i * 90, 470 - i * 34, "", 14)}`)}`;
const board = `${top("zoho", "Leads and sales")}${["New", "Follow-up", "Won"].map((title, col) => `<b class="abs" style="left:${34 + col * 286}px;top:98px;font-size:30px">${title}</b>${repeat(3 - (col === 1 ? 1 : 0), (row) => `<div class="card" style="left:${30 + col * 286}px;top:${148 + row * 130}px;width:260px;height:114px"></div>${line(52 + col * 286, 170 + row * 130, 150, ["b", "m", "s"][col])}${line(52 + col * 286, 202 + row * 130, 210)}${line(52 + col * 286, 232 + row * 130, 120)}`)}`).join("")}`;
const shield = `<div class="abs" style="inset:0;background:linear-gradient(150deg,#0a2559,#123a80)"></div><div class="abs i" style="left:290px;top:50px;width:320px;height:320px;padding:50px;border-radius:50%;background:#1453d1;color:#fff;box-shadow:0 0 0 26px rgb(143 220 255/.16),0 0 0 56px rgb(143 220 255/.08)">${icon("antivirus")}</div><b class="abs" style="left:0;right:0;top:430px;text-align:center;color:#fff;font-size:44px">Protected</b>${line(250, 504, 400, "s", 14)}`;
const website = `<div class="top"><i class="bar b" style="width:120px;height:26px"></i>${repeat(4, () => '<i class="bar" style="width:80px;height:16px"></i>')}<i class="bar b" style="width:130px;height:40px;margin-left:auto"></i></div>${line(40, 140, 370, "n", 40)}${line(40, 196, 290, "b", 40)}${line(40, 262, 340)}${line(40, 292, 270)}${line(40, 336, 170, "b", 50)}<div class="abs i" style="left:480px;top:112px;width:386px;height:270px;border-radius:22px;background:linear-gradient(135deg,#2f7cf6,#8fdcff);color:#fff;padding:60px">${icon("websites")}</div>${repeat(3, (i) => `<div class="card" style="left:${40 + i * 282}px;top:416px;width:262px;height:180px"></div>${line(62 + i * 282, 440, 60, ["b", "s", "m"][i], 44)}${line(62 + i * 282, 502, 180)}`)}`;
const code = `<div class="abs" style="inset:0;background:#0a1c44"></div><div class="abs" style="left:0;top:0;bottom:0;width:180px;background:#0a2559"></div>${repeat(7, (i) => line(28, 40 + i * 44, 80 + ((i * 37) % 50), i === 2 ? "s" : "m", 14))}${[[0, 200, "s"], [0, 320, "m"], [50, 260, ""], [50, 380, "s"], [100, 220, "m"], [100, 330, ""], [50, 180, "s"], [0, 90, "m"], [0, 260, ""], [50, 340, "m"], [50, 200, "s"]].map(([indent, width, tone], i) => `${line(216, 40 + i * 47, 22, "m", 18)}${line(264 + indent, 40 + i * 47, width, tone, 20)}`).join("")}<div class="card i" style="right:40px;top:70px;width:210px;height:380px;border-radius:30px;background:#fff;color:#1453d1;padding:50px">${icon("application-development")}</div>`;
const dashboard = `${top("erp-solutions", "Business overview")}${repeat(3, (i) => `<div class="card" style="left:${30 + i * 286}px;top:100px;width:262px;height:112px"></div>${line(54 + i * 286, 126, 110)}${line(54 + i * 286, 158, 160, ["b", "m", "s"][i], 30)}`)}<div class="card" style="left:30px;top:236px;width:548px;height:296px"></div>${[90, 130, 110, 170, 150, 210, 232].map((height, i) => `<i class="abs ${i % 2 ? "m" : "b"}" style="left:${62 + i * 72}px;top:${508 - height}px;width:44px;height:${height}px;border-radius:12px 12px 4px 4px"></i>`).join("")}<div class="card" style="left:602px;top:236px;width:262px;height:296px"></div><i class="abs" style="left:643px;top:278px;width:180px;height:180px;border-radius:50%;background:conic-gradient(#1453d1 0 45%,#2f7cf6 0 72%,#8fdcff 0);-webkit-mask:radial-gradient(circle,transparent 50px,#000 51px)"></i>`;
const plan = `${top("it-consultancy", "IT plan")}${["Review", "Budget", "Buy", "Set up", "Support"].map((title, i) => `<b class="abs" style="left:34px;top:${110 + i * 88}px;font-size:32px">${title}</b><i class="abs" style="left:190px;right:30px;top:${166 + i * 88}px;height:2px;background:#dfe7f3"></i><i class="abs bar ${["b", "m", "s", "b", "m"][i]}" style="left:${200 + i * 108}px;top:${108 + i * 88}px;width:${[190, 200, 190, 220, 230][i]}px;height:44px"></i>`).join("")}`;
const tickets = `${top("call-centre-dialler", "Support desk")}${["Laptop setup", "Printer offline", "New user email", "Wi-Fi in cabin"].map((title, i) => `<div class="card" style="left:30px;top:${100 + i * 112}px;width:840px;height:96px"></div><i class="abs i" style="left:52px;top:${120 + i * 112}px;width:56px;height:56px;padding:12px;border-radius:50%;background:${i < 3 ? "#1453d1" : "#8fdcff"};color:#fff">${i < 3 ? TICK : ""}</i><b class="abs" style="left:134px;top:${126 + i * 112}px;font-size:34px">${title}</b><b class="abs" style="right:52px;top:${128 + i * 112}px;padding:8px 24px;border-radius:99px;font-size:26px;background:${i < 3 ? "#e2edff" : "#0a2559"};color:${i < 3 ? "#1453d1" : "#fff"}">${i < 3 ? "Solved" : "On it"}</b>`).join("")}`;
const dialler = `${top("call-centre-dialler", "Calls")}<div class="abs n" style="left:30px;top:100px;width:440px;height:432px;border-radius:26px"></div><b class="abs" style="left:66px;top:128px;color:#fff;font-size:42px">On call 02:14</b>${repeat(17, (i) => `<i class="abs bar s" style="left:${68 + i * 22}px;top:${318 - [30, 60, 100, 70, 130, 90, 40, 110, 140, 80, 120, 60, 100, 50, 80, 40, 24][i] / 2}px;width:12px;height:${[30, 60, 100, 70, 130, 90, 40, 110, 140, 80, 120, 60, 100, 50, 80, 40, 24][i]}px"></i>`)}<b class="abs" style="left:66px;top:430px;padding:16px 38px;border-radius:99px;background:#fff;color:#1453d1;font-size:32px">Next call</b>${"123456789*0#".split("").map((key, i) => `<b class="card i" style="left:${500 + (i % 3) * 126}px;top:${100 + Math.floor(i / 3) * 110}px;width:112px;height:98px;font-size:46px">${key}</b>`).join("")}`;
const backup = `${top("data-security", "Backup")}<div class="abs i" style="left:330px;top:106px;width:240px;height:240px;padding:46px;border-radius:50%;background:#1453d1;color:#fff">${icon("data-security")}</div><b class="abs" style="left:0;right:0;top:374px;text-align:center;font-size:42px">All files backed up</b>${line(180, 452, 540, "", 26)}${line(180, 452, 540, "b", 26)}`;

const seal = `M${repeat(40, (i) => { const angle = (i / 40) * Math.PI * 2, radius = i % 2 ? 84 : 96; return `${i ? "L" : ""}${(100 + Math.cos(angle) * radius).toFixed(1)} ${(100 + Math.sin(angle) * radius).toFixed(1)}`; })}Z`;
const stamp = `<div class="abs" style="right:170px;top:520px;width:330px;height:330px;transform:rotate(-8deg);filter:drop-shadow(0 30px 30px rgb(5 20 60/.4))"><svg viewBox="0 0 200 200" width="330" height="330"><path d="${seal}" fill="#1453d1" stroke="#fff" stroke-width="6"/></svg><b class="abs i" style="inset:0;color:#fff;font-size:150px;font-weight:800;letter-spacing:-.06em">A+</b></div>`;
const checks = `<div class="abs" style="inset:0;background:linear-gradient(140deg,#2f7cf6,#5ab4ff 60%,#d4efff)"></div>${["Screen", "Battery", "Keyboard", "Body"].map((label, i) => `<div class="card" style="left:60px;top:${50 + i * 122}px;width:430px;height:100px;border-radius:28px"></div><i class="abs i" style="left:78px;top:${66 + i * 122}px;width:68px;height:68px;padding:14px;border-radius:20px;background:#1453d1;color:#fff">${TICK}</i><b class="abs" style="left:170px;top:${72 + i * 122}px;font-size:44px">${label}</b>`).join("")}`;
const fleet = `<div class="tilt" style="top:60%;transform:scale3d(.6,.6,.6) rotateX(-30deg) rotateY(-34deg)">${[[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]].map(([x, z]) => `<div class="lap" style="transform:translate3d(${x * 1180}px,0,${z * 1080 - 200}px)">${laptopBody('<div class="wall"></div>')}</div>`).join("")}</div>`;

const scenes = {
  whatsapp: page("green", `${phone({ bar: "#0b7a54", title: "WhatsApp", slug: "whatsapp-business-api", messages: `<div class="msg"><div class="pic i">${icon("it-rentals")}</div>New offer for you<div class="cta">Order now</div></div><div class="msg me" style="background:#d4f7cf">Yes, order it!</div><div class="msg" style="margin-right:80px">Done. Thank you!</div>` })}${tile(250, 190, -10, icon("whatsapp-business-api"))}${tile(1190, 610, 9, TICKS)}<div class="reply" style="left:1090px;top:250px">Interested!</div><div class="reply" style="left:190px;top:640px;border-radius:42px 42px 42px 10px;background:#0b7a54;color:#fff">Send price</div>`),
  rcs: page("light", `${phone({ bar: "#1453d1", title: "Your brand", slug: "rcs-messaging", face: "#eaf1fd", messages: `<div class="msg"><div class="pic i" style="height:270px">${icon("refurbished-laptops")}</div>Laptops, A+ grade<div class="cta">See the range</div><div class="cta" style="margin-top:24px">Call us</div></div><div class="msg me" style="background:#1453d1;color:#fff">See the range</div>` })}${tile(250, 200, -10, icon("rcs-messaging"), "background:#1453d1")}<div class="reply" style="left:1090px;top:300px;color:#1453d1">Call us</div>${tile(1190, 610, 9, TICKS, "background:#0a2559;color:#8fdcff")}`),
  sms: page("blue", `${phone({ bar: "#0a2559", title: "Messages", slug: "bulk-sms", face: "#eef3fc", messages: `<div class="msg" style="margin-right:70px">OTP: 482 913</div><div class="msg" style="margin-right:70px">Sale starts today. Visit our store.</div><div class="msg" style="margin-right:70px">Your payment is received.</div>` })}${repeat(3, (i) => `<div class="reply" style="left:${[150, 90, 190][i]}px;top:${[220, 430, 640][i]}px;color:#1453d1;border-radius:42px 42px 10px 42px">${["Offer", "OTP", "Alert"][i]}</div>`)}${tile(1180, 240, 9, icon("bulk-sms"), "background:#fff;color:#1453d1")}${tile(1240, 590, -7, TICKS, "background:#8fdcff;color:#0a2559")}`),
  zoho: page("light", laptop(board) + badge("zoho")),
  antivirus: page("light", laptop(shield, { turn: 18 })),
  dialler: page("blue", laptop(dialler) + badge("call-centre-dialler")),
  email: page("blue", laptop(inbox, { turn: 18 }) + badge("cloud-email-solutions")),
  apps: page("light", laptop(code) + badge("application-development")),
  erp: page("blue", laptop(dashboard)+ badge("erp-solutions")),
  rentals: page("blue", fleet),
  refurbished: page("light", laptop(checks) + stamp),
  websites: page("light", laptop(website, { turn: 18 }) + badge("websites")),
  support: page("blue", laptop(tickets, { turn: 18 }) + badge("call-centre-dialler")),
  plan: page("light", laptop(plan) + badge("it-consultancy")),
  amc: page("light", laptop('<div class="wall"></div>', { turn: 18 }) + badge("it-amc")),
  backup: page("blue", laptop(backup) + badge("data-security")),
};

const only = process.argv.slice(2);
const names = Object.keys(scenes).filter((name) => only.length === 0 || only.includes(name));
await renderImages(names.map((name) => ({ name: `scene-${name}`, width: WIDTH, height: HEIGHT, html: scenes[name] })));
