// Drawn pictures for every service. They live inside the project, so they always load (no internet needed).
const S = 'stroke="#111" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const W = `fill="#fff" ${S}`;
const L = `fill="#e0e0e0" ${S}`;
const G = `fill="#9a9a9a" ${S}`;
const D = 'fill="#111"';
const N = `fill="none" ${S}`;
const r = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" ${f}/>`;
const c = (x, y, rad, f) => `<circle cx="${x}" cy="${y}" r="${rad}" ${f}/>`;
const e = (x, y, rx, ry, f) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${f}/>`;
const p = (d, f = N) => `<path d="${d}" ${f}/>`;
const star = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-12 3-3 12 0 3 3 0 12-3 3-12 0-3-3z" ${D}/>`;
const base = (floor = "#d2d2d2", wall = "#efefef") => r(0, 0, 400, 260, `fill="${wall}"`) + r(0, 205, 400, 55, `fill="${floor}"`) + p("M0 205H400");
const shadow = (x, w) => e(x, 214, w, 6, 'fill="#000" opacity=".12"');
const drop = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0q-9 15 0 21q9-6 0-21z" ${D}/>`;

const tiles =
  Array.from({ length: 10 }, (_, i) => `M${i * 40} 0V205`).join("") +
  Array.from({ length: 6 }, (_, i) => `M0 ${i * 40}H400`).join("");

export const scenes = {
  wiring: () =>
    base() +
    r(130, 45, 140, 125, W, 8) + r(150, 65, 38, 60, L, 4) + r(160, 75, 18, 20, D, 2) + r(212, 65, 38, 60, L, 4) + r(222, 98, 18, 20, D, 2) + c(200, 148, 9, D) +
    p("M200 45C200 20 240 20 252 4", `fill="none" stroke="#111" stroke-width="6" stroke-linecap="round"`) +
    p("M270 110C320 110 320 170 360 195", `fill="none" stroke="#111" stroke-width="6" stroke-linecap="round"`) +
    `<g transform="rotate(28 310 90)">` + r(301, 45, 18, 46, D, 6) + r(307, 90, 6, 56, G, 1) + `</g>` +
    shadow(200, 90),

  ups: () =>
    base() +
    r(100, 90, 160, 112, D, 12) + r(120, 108, 54, 26, W, 3) + p("M128 118h30M128 126h20", `fill="none" stroke="#111" stroke-width="3"`) +
    c(200, 121, 5, 'fill="#fff"') + c(220, 121, 5, 'fill="#fff"') + c(240, 121, 5, 'fill="#fff"') +
    p("M120 158h120M120 174h120M120 190h120", `fill="none" stroke="#fff" stroke-width="3"`) +
    p("M260 150C300 150 295 195 330 188", `fill="none" stroke="#111" stroke-width="6" stroke-linecap="round"`) + r(326, 174, 36, 28, W, 4) + r(362, 180, 10, 4, D) + r(362, 192, 10, 4, D) +
    `<path d="M290 36h74l-14 58h-70z" fill="#111"/>` + p("M303 36 289 94M327 36l-14 58M351 36l-14 58M296 65h66", `fill="none" stroke="#fff" stroke-width="2"`) +
    c(52, 56, 20, W) + p("M52 18v10M52 84v10M14 56h10M80 56h10M25 29l7 7M79 83l-7-7M25 83l7-7M79 29l-7 7", `fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"`) +
    shadow(180, 100),

  fitting: () =>
    base() +
    r(0, 0, 400, 26, L) + r(196, 26, 8, 40, D) + r(172, 64, 56, 24, D, 10) +
    p("M174 74 46 86Q40 96 46 104L174 88z", W) + p("M226 74 354 86Q360 96 354 104L226 88z", W) + p("M186 90l-8 62Q200 164 222 152l-8-62z", W) +
    p("M310 26v92", `fill="none" stroke="#111" stroke-width="3"`) + r(300, 112, 20, 16, D, 3) + c(310, 148, 22, W) +
    p("M270 148h-12M362 148h-12M280 120l-8-8M340 120l8-8M280 176l-8 8M340 176l8 8", `fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"`) +
    shadow(200, 120),

  leak: () =>
    base() +
    r(0, 128, 140, 36, G) + r(118, 128, 36, 77, G) + r(104, 122, 12, 48, D, 2) + r(112, 190, 50, 15, D, 2) +
    p("M150 150l8 10M156 138l10 4", `fill="none" stroke="#111" stroke-width="3"`) +
    drop(166, 160) + drop(176, 178, .8) + drop(160, 186, .7) + e(150, 208, 54, 7, 'fill="#bdbdbd"') +
    `<g transform="rotate(32 268 150)">` + r(258, 98, 20, 112, W, 8) + c(268, 90, 26, W) + r(260, 58, 16, 28, 'fill="#efefef"') + `</g>` +
    shadow(260, 60),

  motor: () =>
    base() +
    r(86, 190, 222, 14, D, 3) +
    r(112, 112, 150, 72, L, 12) + p("M140 112v72M166 112v72M192 112v72M218 112v72", `fill="none" stroke="#111" stroke-width="3"`) +
    r(262, 124, 36, 48, G, 6) + c(104, 148, 42, G) + c(104, 148, 18, W) +
    r(0, 137, 62, 22, W) + r(92, 52, 24, 60, W) + r(84, 46, 40, 10, D, 2) +
    c(172, 70, 20, W) + p("M172 70l10-10", `fill="none" stroke="#111" stroke-width="3"`) + p("M172 52v4M154 70h4M190 70h4", `fill="none" stroke="#111" stroke-width="2"`) +
    p("M60 20q10-14 20 0t20 0", `fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"`),

  geyser: () =>
    base() +
    r(150, 28, 100, 160, W, 50) + c(200, 92, 24, L) + p("M200 92l13-11", `fill="none" stroke="#111" stroke-width="4"`) + p("M186 130h28M190 142h20", `fill="none" stroke="#111" stroke-width="3"`) +
    r(170, 186, 12, 28, G, 2) + r(218, 186, 12, 28, G, 2) +
    `<path d="M62 196q-26-34 0-72q4 24 22 34q12-12 7-30q38 34-3 68z" fill="#111"/>` + `<path d="M64 196q-10-14 0-28q8 8 10 18q-2 8-10 10z" fill="#fff"/>` +
    p("M300 130q12-16 0-32q-12-16 0-32M330 150q12-16 0-32q-12-16 0-32", `fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"`) +
    shadow(200, 70),

  bathroom: () =>
    base() + p(tiles, 'fill="none" stroke="#cdcdcd" stroke-width="2"') +
    r(140, 22, 110, 84, W, 8) + p("M158 38l30 0M156 52l16 0", `fill="none" stroke="#bdbdbd" stroke-width="4" stroke-linecap="round"`) +
    p("M120 138h160q0 44-44 44h-72q-44 0-44-44z", W) + r(186, 180, 28, 25, L) +
    p("M200 138V114q0-10 10-10h14v10", `fill="none" stroke="#111" stroke-width="8" stroke-linecap="round"`) + c(172, 130, 6, D) + c(228, 130, 6, D) + drop(224, 122, .6) +
    p("M330 4v54", `fill="none" stroke="#111" stroke-width="6"`) + p("M308 62h44l-8 16h-28z", D) + p("M316 90v22M330 90v30M344 90v22", `fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"`) +
    shadow(200, 70),

  ac: () =>
    base() +
    r(50, 36, 300, 76, W, 18) + r(70, 88, 260, 10, D, 4) + c(316, 60, 4, D) + p("M72 60h70M72 72h40", `fill="none" stroke="#bdbdbd" stroke-width="4" stroke-linecap="round"`) +
    p("M100 124q12 22 0 44M150 124q12 22 0 44M200 124q12 22 0 44M250 124q12 22 0 44M300 124q12 22 0 44", `fill="none" stroke="#111" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"`) +
    p("M100 124q12 22 0 44M200 124q12 22 0 44M300 124q12 22 0 44") +
    star(60, 170, 1.2) + star(350, 160, 1) +
    shadow(200, 120),

  fridge: () =>
    base() +
    r(60, 26, 104, 179, W, 8) + p("M60 92h104") + r(146, 44, 7, 32, D, 3) + r(146, 108, 7, 54, D, 3) + r(76, 40, 30, 8, L, 2) +
    r(200, 92, 130, 113, W, 8) + r(200, 92, 130, 24, L, 8) + c(222, 104, 5, D) + c(242, 104, 5, D) + c(310, 104, 6, W) +
    c(265, 160, 38, W) + c(265, 160, 28, L) + p("M248 160q17-16 34 0", `fill="none" stroke="#fff" stroke-width="3"`) +
    star(370, 60, 1) + star(30, 70, .8) +
    shadow(200, 150),

  split: () =>
    base() +
    r(26, 34, 112, 38, W, 12) + r(38, 58, 88, 5, D, 2) +
    p("M138 52C190 52 180 120 214 124", `fill="none" stroke="#111" stroke-width="9" stroke-linecap="round"`) + p("M138 52C190 52 180 120 214 124", `fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"`) +
    r(212, 90, 140, 104, W, 8) + c(282, 142, 40, L) + c(282, 142, 6, D) +
    p("M282 142c-4-24 20-34 34-22M282 142c22-10 38 12 26 30M282 142c-22 14-48-2-38-26", D) +
    p("M222 100h8M222 108h8M222 116h8", `fill="none" stroke="#111" stroke-width="3"`) +
    r(200, 192, 164, 10, D, 2) + r(216, 202, 12, 6, D) + r(336, 202, 12, 6, D) +
    shadow(282, 80),

  deep: () =>
    base() +
    p("M52 120h98l-14 85H66z", W) + p("M56 120q43-56 90 0", N) +
    c(84, 102, 9, W) + c(112, 88, 6, W) + c(136, 104, 8, W) + c(100, 76, 5, W) +
    p("M250 14 226 168", `fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"`) + p("M190 168h72l10 37h-92z", L) + p("M202 172v30M218 172v30M234 172v30M250 172v30", `fill="none" stroke="#111" stroke-width="2"`) +
    r(296, 124, 50, 81, W, 10) + r(310, 102, 22, 24, D, 3) + r(318, 92, 46, 12, D, 4) + p("M346 124h20v10h-20z", D) +
    c(378, 94, 3, D) + c(386, 104, 3, D) + c(378, 112, 3, D) +
    star(280, 60, 1.2) + star(330, 40, .9) + star(170, 40, .8) +
    shadow(210, 120),

  tank: () =>
    base() +
    r(96, 186, 208, 14, D, 3) + r(116, 200, 14, 8, D) + r(270, 200, 14, 8, D) +
    p("M108 66v112a92 18 0 0 0 184 0V66", W) + e(200, 66, 92, 18, L) + e(200, 66, 30, 6, D) + p("M108 112a92 18 0 0 0 184 0", N) +
    r(18, 150, 64, 14, D, 6) + r(18, 164, 64, 14, G, 4) + p("M26 168v6M38 168v6M50 168v6M62 168v6M74 168v6", `fill="none" stroke="#111" stroke-width="2"`) +
    p("M292 140C344 140 344 196 312 204", `fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"`) +
    drop(330, 100) + drop(350, 120, .8) + drop(46, 90, .8) +
    shadow(200, 120),

  sofa: () =>
    base() +
    r(80, 78, 240, 78, W, 24) + p("M200 86v62", N) + r(56, 118, 46, 84, W, 18) + r(298, 118, 46, 84, W, 18) + r(84, 144, 232, 48, L, 14) +
    r(74, 192, 12, 14, D) + r(314, 192, 12, 14, D) +
    c(120, 50, 10, W) + c(146, 36, 6, W) + c(290, 48, 9, W) + c(316, 30, 5, W) + star(210, 40, 1.3) + star(360, 90, .9) +
    shadow(200, 150),

  furniture: () =>
    base() +
    r(100, 14, 116, 192, W, 4) + r(114, 32, 88, 64, L, 2) + r(114, 112, 88, 80, L, 2) +
    r(96, 44, 10, 28, D, 2) + r(96, 150, 10, 28, D, 2) + r(190, 102, 20, 42, D, 4) + c(200, 116, 3, 'fill="#fff"') + c(200, 134, 6, W) +
    `<g transform="rotate(-24 290 150)">` + r(283, 88, 14, 118, W, 5) + r(258, 72, 66, 26, D, 4) + `</g>` +
    r(250, 192, 110, 13, L, 2) + r(262, 179, 88, 13, W, 2) +
    shadow(200, 130),

  wardrobe: () =>
    base() +
    r(70, 14, 260, 12, D, 3) + r(80, 26, 240, 178, W, 4) + p("M200 26V204", N) + r(94, 42, 92, 148, L, 2) + r(214, 42, 92, 148, L, 2) +
    r(176, 96, 7, 38, D, 3) + r(217, 96, 7, 38, D, 3) + r(90, 204, 18, 6, D) + r(292, 204, 18, 6, D) +
    c(358, 180, 24, D) + c(358, 180, 10, W) + p("M334 180H314", `fill="none" stroke="#111" stroke-width="7"`) + p("M322 174v12M330 176v8", `fill="none" stroke="#111" stroke-width="2"`) +
    shadow(200, 150),

  paint: () =>
    base() +
    `<path d="M0 0H190V58H260V92H190V205H0z" fill="#3b3b3b"/>` + `<path d="M0 205H400" ${N}/>` +
    r(140, 58, 120, 34, W, 12) + p("M260 75h24v44h-72v28", `fill="none" stroke="#111" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`) + r(204, 147, 18, 58, D, 7) +
    drop(178, 96, .8) + drop(60, 140, .8) +
    r(300, 158, 66, 47, W, 4) + e(333, 158, 33, 8, L) + e(333, 158, 26, 5, D) + p("M310 164v14", `fill="none" stroke="#111" stroke-width="3"`) +
    shadow(333, 40),

  exterior: () =>
    base() +
    r(90, 92, 220, 113, W) + r(200, 92, 110, 113, 'fill="#3b3b3b" stroke="#111" stroke-width="3"') +
    p("M66 96 200 26l134 70z", D) + r(180, 142, 40, 63, L) + r(108, 118, 52, 38, L) + p("M134 118v38M108 137h52", N) + r(240, 118, 52, 38, 'fill="#e0e0e0" stroke="#fff" stroke-width="3"') + p("M266 118v38M240 137h52", `fill="none" stroke="#fff" stroke-width="3"`) +
    p("M36 205 66 80M70 205 100 80", N) + p("M44 175h30M50 145h30M56 115h30M62 88h28", N) +
    r(350, 150, 12, 56, D, 4) + r(344, 134, 24, 18, G, 3) +
    shadow(200, 150),

  termite: () =>
    base() +
    r(56, 130, 288, 62, W, 6) + p("M66 150h268M66 166h200M66 180h240", `fill="none" stroke="#bdbdbd" stroke-width="3" stroke-linecap="round"`) +
    c(120, 146, 7, D) + c(190, 168, 6, D) + c(258, 150, 8, D) + c(312, 172, 6, D) +
    e(150, 122, 10, 5, D) + p("M142 126l-4 6M150 128v7M158 126l4 6", `fill="none" stroke="#111" stroke-width="2"`) + e(228, 120, 9, 4.5, D) + p("M221 124l-4 6M229 126v6M237 124l4 6", `fill="none" stroke="#111" stroke-width="2"`) +
    r(24, 28, 38, 82, W, 8) + r(30, 14, 26, 16, D, 3) + r(56, 18, 20, 8, D, 3) +
    c(92, 22, 3, D) + c(104, 34, 3, D) + c(94, 46, 3, D) + c(110, 22, 2, D) + c(106, 54, 2, D) +
    shadow(200, 150),

  pest: () =>
    base() +
    r(116, 58, 104, 124, W, 20) + r(148, 42, 40, 18, D, 3) + p("M220 86q58-12 68 38", `fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"`) +
    p("M220 160C272 160 270 120 312 112", `fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"`) + `<g transform="rotate(-14 336 106)">` + r(310, 100, 56, 12, D, 4) + `</g>` +
    c(376, 96, 3, D) + c(386, 108, 3, D) + c(376, 120, 3, D) + c(388, 128, 2, D) +
    e(66, 66, 14, 5, D) + p("M52 66l-18-6M80 66l16-4M60 60l-6-14M72 60l6-14M58 72l-6 12M74 72l6 12", `fill="none" stroke="#111" stroke-width="2"`) + e(58, 52, 10, 4, 'fill="#fff" stroke="#111" stroke-width="2"') +
    e(60, 190, 18, 9, D) + p("M44 186q-14-8-22-4M44 194q-14 8-22 4M74 188q16-10 24-6", `fill="none" stroke="#111" stroke-width="2"`) +
    shadow(168, 70),
};

export const sceneSvg = (id) => (scenes[id] ? scenes[id]() : scenes.wiring());
