/* Diagrams. Each function returns SVG markup as a string; components/Figures.tsx puts it on the page.
   FIGS maps a figure name to a wide version and a phone version. Nothing here touches the page directly. */
import { ASSETS, STAGES, type NoteName } from "./content";
export function lens(
  a: number,
  b: number,
  c: number,
  amp: number,
  n: number,
  hz: boolean,
  cls: string,
  op: number,
) {
  let s = "";
  const L = b - a;
  for (let i = 0; i < n; i++) {
    const h = n === 1 ? 0 : -amp + (2 * amp * i) / (n - 1),
      k = h / 0.75;
    s += hz
      ? `<path class="${cls}" opacity="${op}" d="M${a} ${c}C${a + L * 0.3} ${c + k} ${b - L * 0.3} ${c + k} ${b} ${c}"/>`
      : `<path class="${cls}" opacity="${op}" d="M${c} ${a}C${c + k} ${a + L * 0.3} ${c + k} ${b - L * 0.3} ${c} ${b}"/>`;
  }
  return s;
}
export function curve(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  b: number,
  cls: string,
  op: number,
) {
  const dx = x2 - x1,
    dy = y2 - y1,
    L = Math.hypot(dx, dy) || 1,
    nx = (-dy / L) * b,
    ny = (dx / L) * b;
  return `<path class="${cls}" opacity="${op}" d="M${x1} ${y1}C${x1 + dx * 0.3 + nx} ${y1 + dy * 0.3 + ny} ${x2 - dx * 0.3 + nx} ${y2 - dy * 0.3 + ny} ${x2} ${y2}"/>`;
}
export function bundle(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  n: number,
  sp: number,
  cls: string = "thread",
  op: number = 0.75,
) {
  let s = "";
  for (let i = 0; i < n; i++)
    s += curve(x1, y1, x2, y2, n === 1 ? 0 : -sp + (2 * sp * i) / (n - 1), cls, op);
  return s;
}
export const dot = (x: number, y: number, r: number, cls: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>`;
/* The light on the method line: every line fills with light from Problem to Impact, slightly out
   of step so the bundles shimmer, then the end point bursts and settles into a glow.
   k = "h" (wide) or "v" (vertical) keeps the filter ids unique. Timing lives in globals.css. */
function lightDefs(k: string) {
  return `<defs><filter id="mlg-${k}" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1260" height="640"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
}
/** Copies of the given lines as light paths, each starting a little after `start` seconds. */
function flow(paths: string, cls: string, k: string, start: number, spread: number, w: number) {
  let i = 0;
  const lit = paths.replace(/<path class="[^"]*" opacity="[^"]*"/g, () => {
    const d = start + ((i++ * 0.37) % 1) * spread;
    return `<path class="ml-flow" pathLength="100" style="animation-delay:${d.toFixed(2)}s"`;
  });
  return `<g class="ml-o ${cls}" stroke-width="${w}" filter="url(#mlg-${k})">${lit}</g>`;
}
function burst(x: number, y: number, k: string) {
  let rays = "";
  for (let a = 0; a < 360; a += 45) {
    const r = (a * Math.PI) / 180,
      c = Math.cos(r),
      sn = Math.sin(r);
    rays += `<path d="M${(x + c * 12).toFixed(1)} ${(y + sn * 12).toFixed(1)}L${(x + c * 24).toFixed(1)} ${(y + sn * 24).toFixed(1)}"/>`;
  }
  const o = `style="transform-origin:${x}px ${y}px"`;
  return (
    `<circle class="ml-halo" cx="${x}" cy="${y}" r="13" filter="url(#mlg-${k})"/>` +
    `<circle class="ml-flash" cx="${x}" cy="${y}" r="9" ${o}/>` +
    `<circle class="ml-ring" cx="${x}" cy="${y}" r="8" ${o}/>` +
    `<g class="ml-rays" ${o}>${rays}</g>`
  );
}
export function methodLine(caps: boolean) {
  const P = 100,
    S = 500,
    D = 900,
    I = 1100,
    cy = 70;
  let g = "",
    scatterH = "";
  (
    [
      [8, 40],
      [22, 92],
      [34, 58],
      [14, 74],
      [46, 30],
      [52, 104],
      [40, 82],
      [62, 50],
      [28, 22],
      [66, 90],
    ] as const
  ).forEach(([x, y]) => {
    g += `<path class="rule-th" opacity=".5" d="M${x} ${y}L${P} ${cy}"/>` + dot(x, y, 1.8, "dotm");
    scatterH += `<path class="x" opacity="1" d="M${x} ${y}L${P} ${cy}"/>`;
  });
  g +=
    lens(P, S, cy, 52, 11, true, "rule-th", 0.9) +
    lens(S, D, cy, 40, 9, true, "thread", 0.85) +
    `<path class="thread" stroke-width="1.5" d="M${D} ${cy}L${I} ${cy}"/>`;
  // Light layers: hidden until the diagram plays (see .ml.play in globals.css)
  g +=
    lightDefs("h") +
    flow(scatterH, "ml-o0", "h", 0, 0.25, 1.2) +
    flow(lens(P, S, cy, 52, 11, true, "x", 1), "ml-o1", "h", 0.3, 0.3, 1.4) +
    flow(lens(S, D, cy, 40, 9, true, "x", 1), "ml-o2", "h", 1.25, 0.25, 1.7) +
    flow(`<path class="x" opacity="1" d="M${D} ${cy}L${I} ${cy}"/>`, "ml-o3", "h", 2.05, 0, 3.2);
  [950, 1000, 1050].forEach(
    (x) => (g += `<path class="thread" stroke-width="1.5" d="M${x} ${cy - 6}L${x} ${cy + 6}"/>`),
  );
  g +=
    dot(P, cy, 5, "node") +
    dot(S, cy, 5, "node") +
    dot(D, cy, 6, "node-hl") +
    dot(I, cy, 6, "node-end") +
    burst(I, cy, "h");
  const xs = [P, 300, S, 700, I + 6];
  let h = `<div class="ml ml-h"><svg viewBox="0 0 1160 132" role="img" aria-label="Method: problem, discovery, strategy, delivery, impact">${g}</svg><div style="position:relative;height:${caps ? 118 : 28}px">`;
  xs.forEach((x, i) => {
    h += `<div class="stage${i === 4 ? " r" : ""}" style="left:${(x / 1160) * 100}%"><span class="meta">${STAGES[i][0]}</span>${caps ? `<p>${STAGES[i][1]}</p>` : ""}</div>`;
  });
  h += "</div></div>";
  // vertical
  const cx = 28,
    vP = 44,
    vS = 244,
    vD = 424,
    vI = 496;
  let v = "",
    scatterV = "";
  (
    [
      [10, 4],
      [46, 8],
      [20, 20],
      [38, 16],
      [28, 2],
      [52, 24],
      [4, 22],
    ] as const
  ).forEach(([x, y]) => {
    v += `<path class="rule-th" opacity=".5" d="M${x} ${y}L${cx} ${vP}"/>` + dot(x, y, 1.6, "dotm");
    scatterV += `<path class="x" opacity="1" d="M${x} ${y}L${cx} ${vP}"/>`;
  });
  v +=
    lens(vP, vS, cx, 20, 9, false, "rule-th", 0.9) +
    lens(vS, vD, cx, 16, 7, false, "thread", 0.85) +
    `<path class="thread" stroke-width="1.5" d="M${cx} ${vD}L${cx} ${vI}"/>`;
  v +=
    lightDefs("v") +
    flow(scatterV, "ml-o0", "v", 0, 0.25, 1.2) +
    flow(lens(vP, vS, cx, 20, 9, false, "x", 1), "ml-o1", "v", 0.3, 0.3, 1.4) +
    flow(lens(vS, vD, cx, 16, 7, false, "x", 1), "ml-o2", "v", 1.25, 0.25, 1.7) +
    flow(`<path class="x" opacity="1" d="M${cx} ${vD}L${cx} ${vI}"/>`, "ml-o3", "v", 2.05, 0, 3.2);
  [442, 460, 478].forEach(
    (y) => (v += `<path class="thread" stroke-width="1.5" d="M${cx - 6} ${y}L${cx + 6} ${y}"/>`),
  );
  v +=
    dot(cx, vP, 5, "node") +
    dot(cx, vS, 5, "node") +
    dot(cx, vD, 6, "node-hl") +
    dot(cx, vI, 6, "node-end") +
    burst(cx, vI, "v");
  const ys = [vP, (vP + vS) / 2, vS, (vS + vD) / 2, vI];
  h += `<div class="ml ml-v"><svg viewBox="0 0 60 520" width="60" height="520" aria-hidden="true">${v}</svg><div class="rows" style="height:${caps ? 560 : 520}px">`;
  ys.forEach((y, i) => {
    h += `<div class="row" style="top:${y - 8}px"><span class="meta">${STAGES[i][0]}</span>${caps ? `<p>${STAGES[i][1]}</p>` : ""}</div>`;
  });
  return h + "</div></div>";
}
export function stageMarker(a: number) {
  const xs = [6, 41, 76, 111, 146];
  let s = "";
  for (let i = 0; i < 4; i++)
    s += `<path class="${i < a ? "thread" : "rule-th"}" stroke-width="${i < a ? 1.5 : 1}" d="M${xs[i]} 6L${xs[i + 1]} 6"/>`;
  xs.forEach((x, i) => {
    s +=
      i === a
        ? `<circle cx="${x}" cy="6" r="5" style="fill:var(--thread)"/>`
        : i < a
          ? `<circle cx="${x}" cy="6" r="3" style="fill:var(--thread)"/>`
          : `<circle cx="${x}" cy="6" r="3" style="fill:var(--surface);stroke:var(--rule-strong)"/>`;
  });
  return `<div class="stage-marker"><svg viewBox="0 0 152 12" aria-hidden="true">${s}</svg><span class="meta">0${a + 1} / 05 · ${STAGES[a][0]}</span></div>`;
}

const LOGO_INK: Record<string, number> = { regcomply: 1 };
function tile(name: string, cx: number, cy: number, w: number, h: number) {
  const ink = LOGO_INK[name];
  return `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" style="fill:${ink ? "var(--brand-ink)" : "var(--paper)"};stroke:var(--rule)"/><image href="${ASSETS[name]}" x="${cx - w / 2 + w * 0.12}" y="${cy - h / 2 + h * 0.2}" width="${w * 0.76}" height="${h * 0.6}" preserveAspectRatio="xMidYMid meet"/>`;
}
export const txt = (
  x: number,
  y: number,
  t: string,
  cls: string = "svg-meta",
  anchor: string = "middle",
) => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${t}</text>`;
function famWide() {
  let s = "";
  const hub = [320, 180];
  const pr = [
    ["regcomply", 100, 72, "COMPLIANCE"],
    ["reglearn", 540, 72, "LEARNING"],
    ["regport", 100, 288, "REPORTING"],
    ["regwatch", 540, 288, "REGULATORY WATCH"],
  ] as const;
  pr.forEach(([n, x, y]) => {
    const hx = hub[0] + (x < 320 ? -70 : 70),
      ex = x + (x < 320 ? 60 : -60);
    s += bundle(hx, hub[1], ex, y, 5, 10) + dot(hx, hub[1], 3, "") + dot(ex, y, 3, "");
  });
  s = s.replace(/<circle([^>]*)class=""/g, '<circle$1style="fill:var(--thread)"');
  s += tile("regtech365", hub[0], hub[1], 140, 67) + txt(hub[0], hub[1] + 56, "THE PLATFORM");
  pr.forEach(([n, x, y, l]) => {
    s += tile(n, x, y, 120, 58) + txt(x, y + 48, l);
  });
  return `<svg class="wd" viewBox="0 0 640 360" role="img" aria-label="RegTech365 at the centre connected to RegComply, RegLearn, Regport and RegWatch">${s}</svg>`;
}
function famCmp() {
  let s = "";
  const hb = 67;
  s += `<path class="thread" stroke-width="1.5" d="M80 ${hb}L80 ${hb + 12}C80 ${hb + 30} 40 ${hb + 20} 40 ${hb + 40}L40 370"/>`;
  const pr = [
    ["regcomply", "COMPLIANCE"],
    ["reglearn", "LEARNING"],
    ["regport", "REPORTING"],
    ["regwatch", "REGULATORY WATCH"],
  ] as const;
  pr.forEach(([n, l], i) => {
    const y = hb + 70 + i * 72;
    for (let k = -1; k <= 1; k++)
      s += `<path class="thread" opacity=".8" d="M40 ${y - 14}C52 ${y - 14 + k * 4} 62 ${y + k * 4} 76 ${y}"/>`;
    s +=
      `<circle cx="40" cy="${y - 14}" r="3" style="fill:var(--thread)"/>` +
      tile(n, 121, y, 90, 43) +
      txt(180, y + 4, l, "svg-meta", "start");
  });
  s = tile("regtech365", 80, 34, 120, 58) + s;
  return `<svg class="cmp" viewBox="0 0 310 400" role="img" aria-label="RegTech365 connected to RegComply, RegLearn, Regport and RegWatch">${s}</svg>`;
}
function doc(x: number, y: number, w: number, h: number) {
  let s = `<rect x="${x + 14}" y="${y + 10}" width="${w}" height="${h}" transform="rotate(-3 ${x + 14 + w / 2} ${y + 10 + h / 2})" style="fill:var(--surface);stroke:var(--rule)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:var(--surface);stroke:var(--rule-strong)"/>`;
  s +=
    txt(x + 20, y + 30, "PRD · V3", "svg-meta", "start") +
    `<rect x="${x + 20}" y="${y + 42}" width="${w * 0.55}" height="10" style="fill:var(--ink)"/>`;
  const secs = ["PROBLEM", "USERS", "REQUIREMENTS", "ACCEPTANCE CRITERIA", "REGULATORY REFERENCE"],
    rh = (h - 80) / 5,
    pat = [
      [1, 0.8],
      [0.6, 0.3],
      [0.9, 0.5],
      [0.7, 0.2],
      [0.85, 0.6],
    ];
  secs.forEach((t, i) => {
    const ry = y + 72 + i * rh,
      lw = w - 72,
      red = i === 1 || i === 3;
    s +=
      txt(x + 20, ry + 11, "§ " + (i + 1), "svg-acc", "start") +
      txt(x + 52, ry + 11, t, "svg-meta", "start");
    s += `<rect x="${x + 52}" y="${ry + 20}" width="${lw * pat[i][0]}" height="5" style="fill:var(--rule)"/><rect x="${x + 52}" y="${ry + 30}" width="${lw * pat[i][1]}" height="5" style="fill:${red ? "var(--ink)" : "var(--rule)"}"/>`;
    if (red)
      s += `<rect x="${x + 52 + lw * pat[i][1] + 6}" y="${ry + 30}" width="${lw * 0.25}" height="5" style="fill:var(--rule)"/>`;
  });
  const sx = x + w - 104,
    sy = y + 18;
  s += `<g transform="rotate(-6 ${sx + 44} ${sy + 11})"><rect x="${sx}" y="${sy}" width="88" height="22" rx="2" style="fill:none;stroke:var(--accent);stroke-width:2"/>${txt(sx + 44, sy + 15, "SIGNED OFF", "svg-acc")}</g>`;
  return s;
}
function prdWide() {
  let s =
    txt(150, 10, "ONE DOCUMENT · THREE AUDIENCES", "svg-meta", "start") + doc(150, 20, 300, 320);
  (
    [
      ["Readable by the", " regulator…", 100],
      ["…and by the engineer.", "", 240],
    ] as const
  ).forEach(([a, b, ny]) => {
    s += `<path d="M452 ${ny + 10}L482 ${ny + 10}" style="stroke:var(--accent);fill:none"/><circle cx="452" cy="${ny + 10}" r="2.5" style="fill:var(--accent)"/><text x="488" y="${ny + 15}" class="svg-note">${a}<tspan x="488" dy="20">${b}</tspan></text>`;
  });
  return `<svg class="wd" viewBox="0 0 640 360" role="img" aria-label="Illustrated PRD with five sections and a sign-off stamp">${s}</svg>`;
}
function prdCmp() {
  return `<svg class="cmp" viewBox="0 0 310 420" role="img" aria-label="Illustrated PRD with five sections and a sign-off stamp">${doc(10, 10, 280, 330)}<text x="10" y="390" class="svg-note">Readable by the regulator,<tspan x="10" dy="20">and by the engineer.</tspan></text></svg>`;
}
function box(x: number, y: number, w: number, h: number, label: string, strong = false) {
  const lines = label.split("|");
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${strong ? "var(--sunk)" : "var(--surface)"};stroke:${strong ? "var(--ink)" : "var(--rule-strong)"}"/>` +
    `<text x="${x + w / 2}" y="${y + h / 2 + 5 - (lines.length - 1) * 9}" class="svg-body" text-anchor="middle">${lines.map((l, i) => `<tspan x="${x + w / 2}" dy="${i ? 18 : 0}">${l}</tspan>`).join("")}</text>`
  );
}
function flowWide() {
  let s = "";
  (
    [
      [10, 120],
      [24, 170],
      [14, 220],
      [34, 145],
      [40, 200],
      [20, 250],
      [46, 110],
      [8, 190],
    ] as const
  ).forEach(([x, y]) => {
    s += `<path class="rule-th" opacity=".5" d="M${x} ${y}L120 180"/>` + dot(x, y, 1.8, "dotm");
  });
  s +=
    dot(120, 180, 5, "node") +
    txt(120, 262, "CUSTOMER DATA") +
    txt(120, 278, "ENTERED ONCE", "svg-acc") +
    bundle(125, 180, 240, 180, 5, 6, "rule-th", 0.9);
  s +=
    box(240, 150, 140, 60, "Shared customer|profile", true) +
    txt(310, 140, "ONE SIGN-IN", "svg-acc");
  (
    [
      ["Compliance checks", 70],
      ["Regulatory reports", 180],
      ["Training records", 290],
    ] as const
  ).forEach(([l, y]) => {
    s +=
      bundle(380, 180, 470, y, 3, 6, "thread", 0.8) +
      `<circle cx="470" cy="${y}" r="3" style="fill:var(--thread)"/>` +
      box(470, y - 24, 160, 48, l);
  });
  return `<svg class="wd" viewBox="0 0 640 360" role="img" aria-label="Customer data entered once feeds a shared profile, which feeds compliance checks, regulatory reports and training records">${s}</svg>`;
}
function flowCmp() {
  let s = "";
  (
    [
      [110, 6],
      [140, 14],
      [170, 4],
      [200, 12],
      [125, 22],
      [185, 24],
    ] as const
  ).forEach(([x, y]) => {
    s += `<path class="rule-th" opacity=".5" d="M${x} ${y}L155 60"/>` + dot(x, y, 1.8, "dotm");
  });
  s +=
    dot(155, 60, 5, "node") +
    txt(155, 86, "CUSTOMER DATA · ENTERED ONCE") +
    bundle(155, 94, 155, 150, 4, 5, "rule-th", 0.9) +
    txt(170, 126, "ONE SIGN-IN", "svg-acc", "start") +
    box(65, 150, 180, 56, "Shared customer profile", true);
  (
    [
      ["Compliance|checks", 52],
      ["Regulatory|reports", 155],
      ["Training|records", 258],
    ] as const
  ).forEach(([l, x]) => {
    s +=
      bundle(155, 206, x, 290, 3, 5, "thread", 0.8) +
      `<circle cx="${x}" cy="290" r="3" style="fill:var(--thread)"/>` +
      box(x - 48, 290, 96, 64, l);
  });
  return `<svg class="cmp" viewBox="0 0 310 370" role="img" aria-label="Customer data entered once feeds a shared profile, which feeds compliance checks, regulatory reports and training records">${s}</svg>`;
}

function verifyWide() {
  let s = "";
  const ins = [
    ["Customer details", 70],
    ["Configured form", 150],
    ["Business details", 230],
  ] as const;
  ins.forEach(([l, y]) => {
    s += box(20, y - 22, 150, 44, l) + bundle(170, y, 250, 180, 3, 5, "rule-th", 0.8);
  });
  s += box(250, 140, 120, 80, "RegVerify", true);
  const pr = [
    ["Identity · NIN", 40],
    ["PEP", 100],
    ["Sanctions", 160],
    ["KYC · KYB", 220],
    ["FATF grey list", 280],
  ] as const;
  pr.forEach(([l, y]) => {
    s +=
      bundle(370, 180, 440, y, 2, 4, "thread", 0.75) +
      `<circle cx="440" cy="${y}" r="3" style="fill:var(--thread)"/>` +
      box(440, y - 18, 180, 36, l);
  });
  s +=
    txt(310, 250, "RESULT · RATE · ALERTS", "svg-acc") +
    txt(95, 320, "YOUR INPUTS") +
    txt(530, 330, "PROVIDER CHECKS");
  return `<svg class="wd" viewBox="0 0 640 345" role="img" aria-label="Customer and business details go into RegVerify, which checks identity and NIN, PEP, sanctions, KYC and KYB, and the FATF grey list, then returns a result, verification rate and alerts">${s}</svg>`;
}
function spine(hx: number, hb: number, ys: number[]) {
  const last = ys[ys.length - 1];
  let s = `<path class="thread" stroke-width="1.5" d="M${hx} ${hb}L${hx} ${hb + 10}C${hx} ${hb + 26} 40 ${hb + 16} 40 ${hb + 34}L40 ${last}"/>`;
  ys.forEach((y) => {
    s += `<path class="thread" stroke-width="1.5" d="M40 ${y}L56 ${y}"/><circle cx="40" cy="${y}" r="3" style="fill:var(--thread)"/>`;
  });
  return s;
}
function verifyCmp() {
  let s =
    box(55, 10, 200, 44, "Customer or business details") +
    bundle(155, 54, 155, 100, 3, 4, "rule-th", 0.8) +
    box(95, 100, 120, 56, "RegVerify", true);
  const pr = ["Identity · NIN", "PEP", "Sanctions", "KYC · KYB", "FATF grey list"];
  s += spine(
    155,
    156,
    pr.map((l, i) => 200 + i * 44),
  );
  pr.forEach((l, i) => {
    const y = 200 + i * 44;
    s += box(56, y - 16, 220, 32, l);
  });
  s += txt(155, 430, "RESULT · RATE · ALERTS", "svg-acc");
  return `<svg class="cmp" viewBox="0 0 310 440" role="img" aria-label="RegVerify checks identity and NIN, PEP, sanctions, KYC and KYB, and the FATF grey list">${s}</svg>`;
}
function archWide() {
  let s =
    txt(130, 24, "BEFORE · PHP MONOLITH") +
    `<rect x="30" y="40" width="200" height="270" style="fill:var(--sunk);stroke:var(--ink)"/>`;
  ["Audit", "AML", "Risk", "Learning", "Reporting"].forEach((l, i) => {
    s += `<rect x="50" y="${58 + i * 48}" width="160" height="36" style="fill:var(--surface);stroke:var(--rule-strong)"/>`;
  });
  ["Audit", "AML", "Risk", "Learning", "Reporting"].forEach((l, i) => {
    s += `<text x="130" y="${81 + i * 48}" class="svg-body" text-anchor="middle">${l}</text>`;
  });
  s += `<path d="M250 175L300 175" style="stroke:var(--accent);fill:none;stroke-width:1.5"/><path d="M294 169L302 175L294 181" style="stroke:var(--accent);fill:none;stroke-width:1.5"/>`;
  s += txt(470, 24, "AFTER · NEXT.JS SERVICES") + box(400, 40, 140, 44, "Shared sign-in", true);
  const sv = [
    ["RegComply", 360, 150],
    ["RegPort", 470, 150],
    ["RegWatch", 580, 150],
    ["RegLearn", 415, 250],
    ["RegGuard", 525, 250],
  ] as const;
  sv.forEach(([l, x, y]) => {
    s +=
      curve(470, 84, x, y - 20, 0, "thread", 0.8) +
      box(x - 50, y - 20, 100, 40, l) +
      `<circle cx="${x}" cy="${y + 30}" r="7" style="fill:var(--surface);stroke:var(--rule-strong)"/>`;
  });
  s += txt(470, 320, "APIS BETWEEN SERVICES · SEPARATE DATA STORES");
  return `<svg class="wd" viewBox="0 0 640 335" role="img" aria-label="Before: one PHP monolith holding every module. After: five Next.js services behind a shared sign-in, connected by APIs, each with its own data store">${s}</svg>`;
}
function archCmp() {
  let s =
    txt(155, 16, "BEFORE · ONE MONOLITH") +
    `<rect x="55" y="28" width="200" height="60" style="fill:var(--sunk);stroke:var(--ink)"/>` +
    `<text x="155" y="63" class="svg-body" text-anchor="middle">Every module in PHP</text>`;
  s += `<path d="M155 100L155 130" style="stroke:var(--accent);fill:none;stroke-width:1.5"/><path d="M149 124L155 132L161 124" style="stroke:var(--accent);fill:none;stroke-width:1.5"/>`;
  s += txt(155, 156, "AFTER · CONNECTED SERVICES") + box(85, 168, 140, 40, "Shared sign-in", true);
  s += spine(
    155,
    208,
    [0, 1, 2, 3, 4].map((i) => 240 + i * 44),
  );
  ["RegComply", "RegPort", "RegWatch", "RegLearn", "RegGuard"].forEach((l, i) => {
    const y = 240 + i * 44;
    s += box(56, y - 16, 200, 32, l);
  });
  return `<svg class="cmp" viewBox="0 0 310 470" role="img" aria-label="From one PHP monolith to five connected services behind a shared sign-in">${s}</svg>`;
}
function coderWide() {
  let s = "";
  (
    [
      ["PRD", 60],
      ["Figma designs", 140],
      ["Repository context", 220],
    ] as const
  ).forEach(([l, y]) => {
    s += box(20, y - 22, 160, 44, l) + bundle(180, y, 260, 140, 3, 5, "rule-th", 0.8);
  });
  s += box(260, 100, 130, 80, "Claude · Codex", true) + txt(325, 200, "AI GENERATES", "svg-acc");
  (
    [
      ["Code", 60],
      ["Tests", 140],
      ["Pull request", 220],
    ] as const
  ).forEach(([l, y]) => {
    s +=
      bundle(390, 140, 460, y, 2, 4, "thread", 0.75) +
      `<circle cx="460" cy="${y}" r="3" style="fill:var(--thread)"/>` +
      box(460, y - 20, 160, 40, l);
  });
  s +=
    `<path d="M540 240L540 270" style="stroke:var(--accent);fill:none;stroke-width:1.5"/>` +
    box(460, 270, 160, 40, "Engineer review", true);
  return `<svg class="wd" viewBox="0 0 640 325" role="img" aria-label="PRDs, Figma designs and repository context feed Claude and Codex, which generate code, tests and pull requests for engineer review">${s}</svg>`;
}
function coderCmp() {
  let s = "";
  ["PRD", "Figma designs", "Repository context"].forEach((l, i) => {
    s += box(55, 10 + i * 48, 200, 36, l);
  });
  s +=
    bundle(155, 154, 155, 190, 3, 4, "rule-th", 0.8) +
    box(85, 190, 140, 56, "Claude · Codex", true);
  s += spine(
    155,
    246,
    [0, 1, 2].map((i) => 290 + i * 44),
  );
  ["Code", "Tests", "Pull request"].forEach((l, i) => {
    const y = 290 + i * 44;
    s += box(56, y - 16, 200, 32, l);
  });
  s += box(56, 430, 200, 36, "Engineer review", true);
  return `<svg class="cmp" viewBox="0 0 310 476" role="img" aria-label="Product documents feed AI, which generates code, tests and pull requests for engineer review">${s}</svg>`;
}

/* AgriTech case study: FarmsAgora modules carried over into Plateau Agric */
function agriWide() {
  let s = txt(130, 32, "FARMSAGORA · 2023") + txt(510, 32, "PLATEAU AGRIC · 2026", "svg-acc");
  const left = [
    "Agri-loans · ROI",
    "Lender · agent · farmer apps",
    "Marketplace",
    "Warehouse inventory",
  ];
  const right = ["Farmer registry", "Input distribution", "Warehouse to sale", "Sales and revenue"];
  left.forEach((l, i) => {
    const y = 50 + i * 62;
    s += box(30, y, 200, 44, l) + bundle(230, y + 22, 320, 165, 3, 5, "rule-th", 0.55);
  });
  s += dot(320, 165, 5, "node");
  right.forEach((l, i) => {
    const y = 50 + i * 62;
    s +=
      bundle(325, 165, 410, y + 22, 3, 5, "thread", 0.8) +
      `<circle cx="410" cy="${y + 22}" r="3" style="fill:var(--thread)"/>` +
      box(410, y, 200, 44, l, i === 1);
  });
  const halo =
    'style="paint-order:stroke;stroke:var(--sunk);stroke-width:6px;stroke-linejoin:round"';
  s +=
    `<text x="320" y="198" class="svg-meta" text-anchor="middle" ${halo}>CONCEPTS</text>` +
    `<text x="320" y="214" class="svg-meta" text-anchor="middle" ${halo}>CARRIED OVER</text>` +
    txt(130, 320, "DID NOT REACH ADOPTION") +
    bundle(510, 294, 510, 312, 3, 4, "thread", 0.8) +
    dot(510, 318, 5, "node") +
    txt(510, 344, "200,000+ FARMERS", "svg-acc");
  return `<svg class="wd" viewBox="0 0 640 360" role="img" aria-label="FarmsAgora's agri-loans, user apps, marketplace and warehouse inventory carried over into Plateau Agric's farmer registry, input distribution, warehouse-to-sale tracking and sales, which reached 200,000+ farmers">${s}</svg>`;
}
function agriCmp() {
  let s = txt(155, 18, "FARMSAGORA · 2023");
  ["Agri-loans · apps", "Marketplace · inventory"].forEach((l, i) => {
    s += box(55, 30 + i * 52, 200, 40, l);
  });
  s +=
    bundle(155, 122, 155, 170, 3, 5, "rule-th", 0.8) +
    txt(170, 152, "CARRIED OVER", "svg-meta", "start") +
    txt(155, 188, "PLATEAU AGRIC · 2026", "svg-acc");
  ["Farmer registry", "Input distribution", "Warehouse to sale"].forEach((l, i) => {
    s += box(55, 200 + i * 52, 200, 40, l, i === 1);
  });
  s +=
    bundle(155, 352, 155, 372, 3, 4, "thread", 0.8) +
    dot(155, 380, 5, "node") +
    txt(155, 404, "200,000+ FARMERS", "svg-acc");
  return `<svg class="cmp" viewBox="0 0 310 414" role="img" aria-label="FarmsAgora's loans, apps, marketplace and inventory carried over into Plateau Agric's farmer registry, input distribution and warehouse tracking, which reached 200,000+ farmers">${s}</svg>`;
}

export const FIGS: Record<string, [() => string, () => string]> = {
  agri: [agriWide, agriCmp],
  family: [famWide, famCmp],
  prd: [prdWide, prdCmp],
  flow: [flowWide, flowCmp],
  verify: [verifyWide, verifyCmp],
  arch: [archWide, archCmp],
  coder: [coderWide, coderCmp],
};

/* Field Notes concept art. One drawing per post, used large under the post title and small on the
   Field Notes list. lbl=false drops the words for thumbnails and phones. Ideas only, no figures. */
function noteCompliance(lbl: boolean) {
  const x0 = lbl ? 170 : 30,
    x1 = 1130,
    yR = 100,
    yP = 214;
  let s = "",
    d = `M${x0} ${yR}`;
  (
    [
      [340, "AUDIT"],
      [640, "NEW CIRCULAR"],
      [930, "AUDIT"],
    ] as const
  ).forEach(([x, t]) => {
    d += `L${x - 22} ${yR}L${x - 6} ${yR - 66}L${x + 4} ${yR + 22}L${x + 16} ${yR}`;
    s += dot(x - 6, yR - 66, 3, "dotm");
    if (lbl) s += txt(x - 6, yR - 76, t, "svg-acc");
  });
  s += `<path class="rule-th" stroke-width="1.5" d="${d}L${x1} ${yR}"/>`;
  let w = `M${x0} ${yP}`;
  for (let x = x0; x < x1; x += 40) w += `Q${x + 10} ${yP - 7} ${x + 20} ${yP}T${x + 40} ${yP}`;
  s += `<path class="thread" stroke-width="1.5" d="${w}"/>`;
  for (let x = x0 + 80; x < x1 - 40; x += 80)
    s += `<circle cx="${x}" cy="${yP}" r="3" style="fill:var(--thread)"/>`;
  s += dot(x1, yP, 6, "node-end");
  if (lbl)
    s +=
      txt(0, yR + 4, "REACTIVE", "svg-meta", "start") +
      txt(0, yP + 4, "PROACTIVE", "svg-meta", "start") +
      txt(x0, yR + 34, "QUIET UNTIL SOMETHING FORCES IT", "svg-meta", "start") +
      txt(x0, yP + 34, "A LITTLE EVERY DAY", "svg-meta", "start");
  return `<svg viewBox="0 0 1160 270" role="img" aria-label="Reactive compliance spikes at every audit and circular; proactive compliance is a steady daily line">${s}</svg>`;
}
function noteAI(lbl: boolean) {
  const ax = 560,
    cy = 140,
    fx = 900,
    px = 1090;
  let s = "";
  const docs = [
    [40, 40],
    [110, 70],
    [60, 120],
    [170, 30],
    [150, 130],
    [230, 80],
    [30, 190],
    [100, 200],
    [210, 180],
    [280, 140],
    [260, 220],
    [320, 60],
    [180, 240],
    [340, 200],
    [380, 120],
    [50, 250],
  ] as const;
  docs.forEach(([x, y]) => {
    s += `<path class="rule-th" opacity=".45" d="M${x + 8} ${y + 10}L${ax} ${cy}"/>`;
  });
  docs.forEach(([x, y]) => {
    s += `<rect x="${x}" y="${y}" width="16" height="20" style="fill:var(--surface);stroke:var(--rule-strong)"/><path d="M${x + 4} ${y + 7}h8M${x + 4} ${y + 12}h6" style="stroke:var(--rule);fill:none"/>`;
  });
  s += lens(ax, 780, cy, 16, 5, true, "thread", 0.85);
  [cy - 56, cy, cy + 56].forEach((y) => {
    s +=
      curve(780, cy, fx - 12, y, 0, "thread", 0.85) +
      `<path class="thread" d="M${fx + 14} ${y}L${px} ${cy}" opacity=".85"/>`;
    s += `<rect x="${fx - 12}" y="${y - 13}" width="26" height="26" style="fill:var(--surface);stroke:var(--accent);stroke-width:1.5"/><path d="M${fx - 4} ${y - 5}v12M${fx - 4} ${y - 5}h10l-3 3 3 3h-10" style="stroke:var(--accent);fill:none"/>`;
  });
  s += dot(ax, cy, 7, "node") + dot(780, cy, 4, "node") + dot(px, cy, 9, "node-hl");
  if (lbl)
    s +=
      txt(0, 20, "CIRCULARS · POLICIES · PROCESSES", "svg-meta", "start") +
      txt(ax, cy + 34, "AI SEARCHES", "svg-meta") +
      txt(fx, cy - 84, "FLAGGED", "svg-acc") +
      txt(px, cy + 36, "PEOPLE JUDGE", "svg-meta");
  return `<svg viewBox="0 0 1160 270" role="img" aria-label="Many documents funnel through AI into a few flagged items, which a person then judges">${s}</svg>`;
}
function noteAgile(lbl: boolean) {
  const cx = 230,
    cy = 128,
    r = 78,
    p = 600,
    m = 960,
    o = 1120;
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" class="rule-th" stroke-width="1.5"/>`;
  // arrowhead at the top-right of the loop, pointing clockwise
  const ax = cx + r * Math.SQRT1_2,
    ay = cy - r * Math.SQRT1_2;
  s += `<path d="M${ax - 6} ${ay - 6}L${ax + 2} ${ay}L${ax - 6} ${ay + 6}" transform="rotate(45 ${ax} ${ay})" class="rule-th" stroke-width="1.5"/>`;
  const names = ["STAND-UP", "SPRINT", "REVIEW", "RETRO"];
  [0, 90, 180, 270].forEach((a, i) => {
    const t = (a * Math.PI) / 180,
      x = cx + r * Math.cos(t),
      y = cy + r * Math.sin(t);
    s += dot(x, y, 5, "node");
    if (lbl) {
      const off = (
        [
          [14, 4, "start"],
          [0, 26, "middle"],
          [-14, 4, "end"],
          [0, -16, "middle"],
        ] as const
      )[i];
      s += txt(x + off[0], y + off[1], names[i], "svg-meta", off[2]);
    }
  });
  s += `<path d="M430 30V240" class="rule-th" stroke-dasharray="3 5"/>`;
  s +=
    lens(p, m, cy, 40, 9, true, "thread", 0.85) +
    `<path class="thread" stroke-width="1.5" d="M${m} ${cy}L${o} ${cy}"/>`;
  [1000, 1040, 1080].forEach(
    (x) => (s += `<path class="thread" stroke-width="1.5" d="M${x} ${cy - 6}L${x} ${cy + 6}"/>`),
  );
  s += dot(p, cy, 6, "node") + dot(m, cy, 6, "node-hl") + dot(o, cy, 6, "node-end");
  if (lbl)
    s +=
      txt(p, cy + 70, "PROBLEM", "svg-meta") +
      txt(o, cy + 70, "OUTCOME", "svg-meta", "end") +
      txt(cx, 262, "CEREMONIES ONLY: GOING ROUND", "svg-meta") +
      txt(860, 262, "PRODUCT OPERATING MODEL: MOVING FORWARD", "svg-acc");
  return `<svg viewBox="0 0 1160 270" role="img" aria-label="Ceremonies alone go round in a loop; a product operating model moves from problem to outcome">${s}</svg>`;
}
function noteTeams(lbl: boolean) {
  let s = "";
  // feature team: a list goes in one end, features come out the other
  s += `<rect x="40" y="70" width="90" height="120" style="fill:var(--surface);stroke:var(--rule-strong)"/>`;
  for (let i = 0; i < 6; i++)
    s += `<path d="M54 ${92 + i * 16}h${i % 2 ? 46 : 62}" style="stroke:var(--rule-strong);fill:none"/>`;
  s += `<path class="rule-th" stroke-width="1.5" d="M130 130H230"/><path class="rule-th" stroke-width="1.5" d="M222 124L230 130L222 136"/>`;
  s += `<rect x="232" y="100" width="80" height="60" style="fill:var(--surface);stroke:var(--rule-strong)"/>`;
  [116, 130, 144].forEach((y, i) => (s += dot(252 + i * 20, y, 4, "dotm")));
  [95, 130, 165].forEach((y) => {
    s += `<path class="rule-th" d="M312 130L372 ${y}"/><rect x="374" y="${y - 9}" width="18" height="18" style="fill:var(--surface);stroke:var(--rule-strong)"/>`;
  });
  s += `<path d="M450 30V240" class="rule-th" stroke-dasharray="3 5"/>`;
  // empowered team: product, design and engineering around the customer; others join as needed
  const C = [800, 140],
    core = [
      [800, 44, "PRODUCT", 0, -16, "middle"],
      [690, 214, "DESIGN", 0, 30, "middle"],
      [910, 214, "ENGINEERING", 0, 30, "middle"],
    ] as const,
    extra = [
      [1040, 80, "DATA"],
      [1060, 196, "AI"],
    ] as const;
  s += `<path class="rule-th" d="M800 44L690 214L910 214Z" opacity=".6"/>`;
  core.forEach(([x, y]) => (s += bundle(x, y, C[0], C[1], 4, 10, "thread", 0.8)));
  extra.forEach(
    ([x, y]) =>
      (s += `<path class="rule-th" stroke-dasharray="4 5" d="M${x} ${y}L${C[0]} ${C[1]}"/>`),
  );
  core.forEach(([x, y]) => (s += dot(x, y, 7, "node")));
  extra.forEach(
    ([x, y]) => (s += `<circle cx="${x}" cy="${y}" r="7" class="node" stroke-dasharray="3 3"/>`),
  );
  s += dot(C[0], C[1], 10, "node-hl");
  if (lbl) {
    s +=
      txt(85, 58, "FEATURE LIST", "svg-meta") +
      txt(272, 88, "TEAM", "svg-meta") +
      txt(383, 72, "SHIPPED", "svg-meta");
    s += txt(225, 262, "FEATURE TEAM: BUILD WHAT'S ASKED", "svg-meta");
    core.forEach(([x, y, t, dx, dy, a]) => (s += txt(x + dx, y + dy, t, "svg-meta", a)));
    extra.forEach(([x, y, t]) => (s += txt(x + 16, y + 4, t, "svg-meta", "start")));
    s += txt(C[0], C[1] + 34, "CUSTOMER", "svg-acc");
    s += txt(860, 262, "EMPOWERED TEAM: SOLVE THE PROBLEM", "svg-acc");
  }
  return `<svg viewBox="0 0 1160 270" role="img" aria-label="A feature team turns a list into shipped features; an empowered team of product, design and engineering works around the customer, with data and AI joining as needed">${s}</svg>`;
}
export function noteFocus(lbl: boolean) {
  let s = "";
  // everything is a priority: one start point, effort scattering in many directions, none arriving
  const o = [90, 140] as const;
  const rays = [
    [-58, 150],
    [-34, 175],
    [-12, 190],
    [8, 185],
    [28, 170],
    [50, 118],
    [-74, 120],
    [70, 100],
  ] as const;
  rays.forEach(([deg, len]) => {
    const t = (deg * Math.PI) / 180,
      ux = Math.cos(t),
      uy = Math.sin(t),
      x = o[0] + len * ux,
      y = o[1] + len * uy;
    s += `<path class="rule-th" stroke-width="1.5" d="M${o[0]} ${o[1]}L${x.toFixed(1)} ${y.toFixed(1)}"/>`;
    s += `<path class="rule-th" stroke-width="1.5" d="M${(x - 9 * ux - 5 * uy).toFixed(1)} ${(y - 9 * uy + 5 * ux).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}L${(x - 9 * ux + 5 * uy).toFixed(1)} ${(y - 9 * uy - 5 * ux).toFixed(1)}"/>`;
  });
  s += dot(o[0], o[1], 6, "node");
  s += `<path d="M470 30V240" class="rule-th" stroke-dasharray="3 5"/>`;
  // one clear objective: the same start, one line, the target reached
  const a = [560, 140] as const,
    tx = 1040;
  s += lens(a[0], 900, a[1], 14, 7, true, "thread", 0.85);
  s += `<path class="thread" stroke-width="1.5" d="M900 ${a[1]}L${tx - 46} ${a[1]}"/>`;
  [46, 30, 14].forEach(
    (r) => (s += `<circle cx="${tx}" cy="${a[1]}" r="${r}" class="rule-th" stroke-width="1.5"/>`),
  );
  s += dot(a[0], a[1], 6, "node") + dot(tx, a[1], 7, "node-hl");
  if (lbl) {
    s += txt(250, 262, "EVERYTHING IS A PRIORITY", "svg-meta");
    s += txt(800, 262, "ONE CLEAR OBJECTIVE, FINISHED", "svg-acc");
    s += txt(tx, a[1] + 74, "OUTCOME", "svg-meta");
  }
  return `<svg viewBox="0 0 1160 270" role="img" aria-label="Effort scattered across many priorities reaches nothing; one clear objective reaches its target">${s}</svg>`;
}

export const NOTE_ART: Record<NoteName, (lbl: boolean) => string> = {
  compliance: noteCompliance,
  ai: noteAI,
  agile: noteAgile,
  teams: noteTeams,
  focus: noteFocus,
};
