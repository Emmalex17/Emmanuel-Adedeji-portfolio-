/*
 * Makes the share cards (the picture shown when a link is posted on WhatsApp, LinkedIn, Slack…).
 * One card for the home page, and one for every case study (/work/…) and post (/notes/…).
 * It reads each page from the running site, so a new post gets its card automatically.
 *
 * Usage:
 *   npm run build && npm start          (in one terminal)
 *   node scripts/share-images.mjs       (in another; writes public/og/*.jpg)
 * Needs Playwright once:  npm i -D playwright && npx playwright install chromium
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.SITE_URL ?? "http://localhost:3000";
const OUT = new URL("../public/og/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const CARD_CSS = `
  html,body{margin:0;background:#0d0c0c}
  .og{width:1200px;height:630px;position:relative;overflow:hidden;color:#f4f1f1;font-family:var(--display);
      background:radial-gradient(ellipse 75% 95% at 82% 100%,#353333 0%,#141313 62%,#0d0c0c 100%)}
  .og .eyebrow-og{font:500 18px/24px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:#f2af29}
  .og .domain{position:absolute;left:72px;bottom:52px;display:flex;align-items:center;gap:14px;
      font:600 24px/30px var(--display);color:#f4f1f1}
  .og .domain i{width:12px;height:12px;background:#f2af29;display:block}
  .og .domain span{color:#bab6b6;font-weight:500}
  /* home */
  .og-home .portrait{position:absolute;right:0;bottom:0;width:440px;height:550px;object-fit:cover;object-position:50% 20%;
      -webkit-mask-image:linear-gradient(to right,transparent 0,#000 22%,#000 80%,transparent 100%),radial-gradient(ellipse 80% 95% at 50% 100%,#000 60%,transparent 100%);
      -webkit-mask-composite:source-in;mask-composite:intersect}
  .og-home .copy{position:absolute;left:72px;top:64px;width:700px}
  .og-home h1{font:700 70px/1 var(--display);margin:18px 0 0;letter-spacing:-.02em}
  .og-home .head{font:600 40px/1.22 var(--display);margin:30px 0 0}
  .og-home .head mark{background:#f2af29;color:#0b0a0a;padding:0 8px}
  .og-home .proof{font:500 17px/24px var(--mono);letter-spacing:.06em;text-transform:uppercase;color:#bab6b6;margin-top:26px}
  /* case studies and posts */
  .og-page .copy{position:absolute;left:72px;top:60px;right:72px}
  .og-page h1{font:700 58px/1.08 var(--display);margin:22px 0 0;letter-spacing:-.015em;max-width:860px;
      display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
  .og-note h1{max-width:1056px;font-size:54px;-webkit-line-clamp:2}
  .og-page .lede-og{font:400 27px/1.42 var(--serif);color:#c9c5c5;margin:26px 0 0;max-width:900px;
      display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
  .og-page .logo{position:absolute;right:72px;top:60px;width:120px;height:120px;background:#fff;border-radius:16px;
      display:grid;place-items:center}
  .og-page .logo img{max-width:84px;max-height:84px}
  .og-page .art{position:absolute;left:72px;right:72px;top:300px;height:200px;opacity:.95}
  .og-page .art svg{width:100%;height:100%}
  .og-page .art svg *{vector-effect:non-scaling-stroke}
  .og-page .who{position:absolute;left:72px;bottom:44px;display:flex;align-items:center;gap:16px}
  .og-page .who img{width:60px;height:60px;border-radius:50%;object-fit:cover;object-position:50% 18%;border:2px solid #f2af29}
  .og-page .who b{font:600 24px/30px var(--display);display:block}
  .og-page .who span{font:500 18px/24px var(--display);color:#bab6b6}
`;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const targets = ["/", ...paths.filter((p) => /^\/(work|notes)\/[^/]+$/.test(p))];

  for (const path of targets) {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    const info = await page.evaluate(() => {
      const t = (s) => document.querySelector(s)?.textContent?.replace(/\s+/g, " ").trim() ?? "";
      const art = document.querySelector(".note-hero svg")?.cloneNode(true);
      art?.querySelectorAll("text").forEach((n) => n.remove()); // the card shows the drawing without its small labels
      return {
        css: [...document.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.href),
        portrait: new URL("/assets/img/portrait-formal.jpg", location.href).href,
        h1: t("main h1"),
        eyebrow: t("main .eyebrow"),
        logo: document.querySelector(".cs-logo img")?.src ?? null,
        lede: t("main .cs-head .lede"),
        art: art ? art.outerHTML : null,
      };
    });
    const isPost = path.startsWith("/notes/");
    const slug = path === "/" ? "home" : path.split("/").pop();
    const domain = `<div class="domain"><i></i>emmanueladedeji.com</div>`;
    const body =
      path === "/"
        ? `<div class="og og-home">
             <img class="portrait" src="${info.portrait}">
             <div class="copy">
               <div class="eyebrow-og">Product leader · B2B SaaS &amp; AI</div>
               <h1>Emmanuel Adedeji</h1>
               <p class="head">I turn complex problems into products people <mark>actually adopt.</mark></p>
               <div class="proof">RegTech · Fintech · AgriTech · Government · AI</div>
             </div>${domain}</div>`
        : `<div class="og og-page ${isPost ? "og-note" : ""}">
             <div class="copy">
               <div class="eyebrow-og">${esc(isPost ? "Field Notes · " + info.eyebrow.split("·")[0].trim() : info.eyebrow)}</div>
               <h1>${esc(info.h1)}</h1>
               ${!isPost && info.lede ? `<p class="lede-og">${esc(info.lede)}</p>` : ""}
             </div>
             ${!isPost && info.logo ? `<div class="logo"><img src="${info.logo}"></div>` : ""}
             ${isPost && info.art ? `<div class="art">${info.art}</div>` : ""}
             <div class="who"><img src="${info.portrait}"><div><b>Emmanuel Adedeji</b><span>emmanueladedeji.com</span></div></div>
           </div>`;
    await page.setContent(
      `<!doctype html><html data-theme="dark"><head>${info.css.map((h) => `<link rel="stylesheet" href="${h}">`).join("")}
       <style>${CARD_CSS}</style></head><body>${body}</body></html>`,
      { waitUntil: "networkidle" },
    );
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${OUT}${slug}.jpg`, type: "jpeg", quality: 86 });
    console.log("made", `public/og/${slug}.jpg`);
  }
  await browser.close();
})();
