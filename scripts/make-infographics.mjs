import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Bright platform mockups for launch and case-study cards.
 * 1600×1000 (8:5) for the site, 1080×1350 for Instagram.
 *
 * Rules baked into every scene:
 * - Generic UI in recognisable colours. Platform name is plain type, not a logo.
 * - No people, no photographs, no copied trademark artwork.
 * - Only facts and figures that are already in the launch or case study.
 */

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const copy = JSON.parse(readFileSync(join(root, "lib/infographic-copy.json"), "utf8"));
const FONT = "Liberation Sans, Arial, Helvetica, sans-serif";

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function n(value) {
  return Math.round(value * 100) / 100;
}

function t(x, y, value, options = {}) {
  const size = options.size ?? 32;
  const fill = options.fill ?? "#1c1917";
  const weight = options.weight ?? 700;
  const anchor = options.anchor ?? "start";
  const opacity = options.opacity ?? 1;
  return `<text x="${n(x)}" y="${n(y)}" fill="${fill}" fill-opacity="${opacity}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(value)}</text>`;
}

function rect(x, y, w, h, fill, extra = "") {
  return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" ${extra}/>`;
}

function rrect(x, y, w, h, radius, fill, extra = "") {
  return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(radius)}" fill="${fill}" ${extra}/>`;
}

function circle(cx, cy, r, fill, extra = "") {
  return `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}" ${extra}/>`;
}

function play(cx, cy, size, fill) {
  const h = size;
  const w = size * 0.86;
  return `<path d="M${n(cx - w / 2)} ${n(cy - h / 2)} L${n(cx - w / 2)} ${n(cy + h / 2)} L${n(cx + w / 2)} ${n(cy)} Z" fill="${fill}"/>`;
}

function fitSize(text, maxWidth, maxSize, minSize) {
  const estimated = Math.floor(maxWidth / (Math.max(String(text).length, 1) * 0.56));
  return Math.max(minSize, Math.min(maxSize, estimated));
}

function pill(x, y, label, fill, color) {
  const size = 22;
  const w = Math.max(148, label.length * size * 0.62 + 44);
  const h = 48;
  return {
    w,
    h,
    svg: `${rrect(x, y, w, h, 24, fill)}${t(x + w / 2, y + 32, label.toUpperCase(), { size, fill: color, anchor: "middle", weight: 700 })}`,
  };
}

function phone(screen, inner) {
  const w = 680;
  const h = 1180;
  const pad = 24;
  return {
    w,
    h,
    svg: `
      ${rrect(0, 0, w, h, 96, "#1c1917")}
      ${rrect(pad, pad, w - pad * 2, h - pad * 2, 76, screen)}
      ${rrect(246, 40, 188, 28, 14, "#1c1917")}
      ${rrect(292, 1104, 96, 10, 5, "#1c1917", 'opacity="0.28"')}
      ${inner}
    `,
  };
}

function tv(screen) {
  return {
    w: 1400,
    h: 900,
    svg: `
      ${rrect(30, 16, 1340, 760, 40, "#1c1917")}
      ${rrect(58, 44, 1284, 704, 22, "#111111")}
      ${screen}
      ${rrect(610, 792, 180, 16, 8, "#d6d3d1")}
      ${rrect(520, 808, 360, 24, 10, "#a8a29e")}
    `,
  };
}

function windowChrome(header, title, body, titleColor = "#ffffff") {
  return {
    w: 1400,
    h: 900,
    svg: `
      ${rrect(0, 0, 1400, 900, 36, "#ffffff")}
      ${rrect(0, 0, 1400, 92, 36, header)}
      ${rect(0, 48, 1400, 44, header)}
      ${circle(44, 40, 9, "#ff5f57")}
      ${circle(72, 40, 9, "#febc2e")}
      ${circle(100, 40, 9, "#28c840")}
      ${t(700, 52, title, { size: 30, fill: titleColor, anchor: "middle", weight: 700 })}
      ${body}
    `,
  };
}

function creatorRow(y, color) {
  return `
    ${rrect(48, y, 584, 112, 28, "#ffffff")}
    ${circle(108, y + 56, 32, color)}
    ${t(160, y + 48, "Creator", { size: 32, weight: 700 })}
    ${t(160, y + 84, "Fits the brief", { size: 24, fill: "#fe2c55", weight: 700 })}
  `;
}

function productTile(x, y, w, h, fill, label, glyph) {
  return `
    ${rrect(x, y, w, h, 28, fill)}
    ${glyph}
    ${t(x + w / 2, y + h - 28, label, { size: 26, anchor: "middle", fill: "#1c1917", weight: 700 })}
  `;
}

const arts = {
  "tiktok-creator-ai-search": () =>
    phone("#fff7f8", `
      ${circle(78, 128, 20, "#fe2c55")}
      ${circle(124, 128, 20, "#25f4ee")}
      ${t(160, 138, "TikTok One", { size: 34, weight: 700 })}
      ${t(52, 210, "Campaign brief", { size: 26, fill: "#78716c", weight: 700 })}
      ${rrect(48, 232, 584, 280, 32, "#ffffff")}
      ${rrect(48, 232, 584, 280, 32, "none", 'stroke="#ffd0dc" stroke-width="4"')}
      ${t(76, 310, "Launch film.", { size: 44, weight: 700 })}
      ${t(76, 368, "Creators who match", { size: 40, weight: 700 })}
      ${t(76, 426, "the product.", { size: 40, weight: 700 })}
      ${t(52, 572, "Shortlist", { size: 26, fill: "#78716c", weight: 700 })}
      ${creatorRow(596, "#fe2c55")}
      ${creatorRow(724, "#25f4ee")}
      ${creatorRow(852, "#7c3aed")}
    `),

  "tiktok-mena-formats": () =>
    phone("#fff5f7", `
      ${t(52, 140, "App open", { size: 24, fill: "#78716c", weight: 700 })}
      ${rrect(48, 168, 584, 220, 32, "#fe2c55")}
      ${t(340, 250, "Logo Takeover", { size: 44, fill: "#ffffff", anchor: "middle", weight: 700 })}
      ${t(340, 310, "Brand on the open", { size: 28, fill: "#ffffff", anchor: "middle", weight: 400 })}
      ${rrect(48, 420, 584, 120, 28, "#1c1917")}
      ${t(76, 478, "Prime Time", { size: 36, fill: "#ffffff", weight: 700 })}
      ${t(76, 516, "Now in MENA", { size: 24, fill: "#25f4ee", weight: 700 })}
      ${rrect(48, 564, 584, 120, 28, "#ffffff")}
      ${t(76, 622, "TopReach", { size: 36, weight: 700 })}
      ${t(76, 660, "TopView and TopFeed", { size: 24, fill: "#78716c", weight: 700 })}
      ${rrect(48, 716, 584, 250, 32, "#ffffff")}
      ${t(76, 780, "Search Hub", { size: 32, weight: 700 })}
      ${rrect(76, 808, 528, 80, 24, "#fff1f4")}
      ${t(108, 858, "Brand page at the top", { size: 28, fill: "#fe2c55", weight: 700 })}
      ${t(52, 1030, "MENA", { size: 28, fill: "#fe2c55", weight: 700 })}
    `),

  "tiktok-smart-plus-catalog": () =>
    phone("#f4fffd", `
      ${rrect(48, 112, 180, 52, 26, "#1c1917")}
      ${t(138, 146, "Smart+", { size: 26, fill: "#25f4ee", anchor: "middle", weight: 700 })}
      ${t(52, 220, "Catalog", { size: 40, weight: 700 })}
      ${t(52, 262, "Always-on products", { size: 26, fill: "#78716c", weight: 700 })}
      ${productTile(48, 300, 280, 250, "#ffe4ec", "Shop", circle(188, 390, 36, "#fe2c55"))}
      ${productTile(352, 300, 280, 250, "#e0fbff", "Auto", rrect(452, 360, 80, 48, 12, "#0891b2"))}
      ${productTile(48, 572, 280, 250, "#fff4d6", "Travel", circle(188, 662, 36, "#f59e0b"))}
      ${productTile(352, 572, 280, 250, "#ece7ff", "Streaming", play(492, 680, 48, "#7c3aed"))}
      ${t(52, 900, "Connected catalog", { size: 28, fill: "#0f766e", weight: 700 })}
    `),

  "tiktok-gmv-max-profit": () =>
    phone("#f3fffb", `
      ${t(52, 140, "TikTok Shop", { size: 28, fill: "#0f766e", weight: 700 })}
      ${t(52, 196, "GMV Max", { size: 48, weight: 700 })}
      ${rrect(48, 230, 584, 180, 28, "#ffffff")}
      ${rrect(72, 258, 120, 120, 24, "#ccfbf1")}
      ${t(220, 320, "Product", { size: 32, weight: 700 })}
      ${t(220, 364, "From the catalog", { size: 24, fill: "#78716c", weight: 700 })}
      ${t(52, 470, "Optimise for", { size: 26, fill: "#78716c", weight: 700 })}
      ${rrect(48, 496, 270, 88, 28, "#ffffff", 'stroke="#99f6e4" stroke-width="4"')}
      ${t(183, 550, "Sales", { size: 32, anchor: "middle", fill: "#78716c", weight: 700 })}
      ${rrect(338, 496, 294, 88, 28, "#0f766e")}
      ${t(485, 550, "Profit", { size: 32, anchor: "middle", fill: "#ffffff", weight: 700 })}
      ${rrect(48, 620, 584, 88, 24, "#ffffff")}
      ${t(76, 674, "Affiliate fees", { size: 30, weight: 700 })}
      ${rrect(48, 724, 584, 88, 24, "#ffffff")}
      ${t(76, 778, "Coupons", { size: 30, weight: 700 })}
      ${rrect(48, 828, 584, 88, 24, "#ffffff")}
      ${t(76, 882, "Other fees", { size: 30, weight: 700 })}
      ${t(52, 980, "Costs included", { size: 26, fill: "#0f766e", weight: 700 })}
    `),

  "tiktok-smart-asset-manager": () =>
    phone("#fff8f4", `
      ${t(52, 140, "Smart+", { size: 28, fill: "#fe2c55", weight: 700 })}
      ${t(52, 200, "Auto Selection", { size: 44, weight: 700 })}
      ${rrect(48, 240, 584, 150, 28, "#ffffff")}
      ${circle(112, 315, 32, "#fe2c55")}
      ${t(164, 300, "Creator content", { size: 30, weight: 700 })}
      ${t(164, 342, "In the mix", { size: 24, fill: "#78716c", weight: 700 })}
      ${rrect(48, 410, 584, 170, 28, "#1c1917")}
      ${circle(112, 495, 32, "#25f4ee")}
      ${t(164, 470, "Product assets", { size: 30, fill: "#ffffff", weight: 700 })}
      ${t(164, 512, "Selected", { size: 24, fill: "#25f4ee", weight: 700 })}
      ${rrect(48, 600, 584, 150, 28, "#ffffff")}
      ${circle(112, 675, 32, "#7c3aed")}
      ${t(164, 660, "Symphony creative", { size: 30, weight: 700 })}
      ${t(164, 702, "In the mix", { size: 24, fill: "#78716c", weight: 700 })}
      ${rrect(48, 790, 584, 180, 28, "#fff1f4")}
      ${t(76, 860, "AI summary", { size: 32, fill: "#fe2c55", weight: 700 })}
      ${t(76, 910, "Reviews results. Suggests", { size: 26, weight: 700 })}
      ${t(76, 946, "what to change.", { size: 26, weight: 700 })}
    `),

  "meta-product-showcase-default": () =>
    phone("#f4f7ff", `
      ${t(52, 140, "Meta", { size: 32, fill: "#0668e1", weight: 700 })}
      ${rrect(48, 176, 584, 360, 32, "#ffffff")}
      ${rrect(72, 200, 536, 210, 24, "#e0e7ff")}
      ${rrect(150, 236, 90, 140, 16, "#0668e1")}
      ${rrect(260, 260, 90, 116, 16, "#7c3aed")}
      ${rrect(370, 248, 90, 128, 16, "#db2777")}
      ${t(72, 450, "Sponsored", { size: 22, fill: "#0668e1", weight: 700 })}
      ${t(72, 492, "Product showcase", { size: 32, weight: 700 })}
      ${t(52, 590, "On unless you opt out", { size: 28, fill: "#4338ca", weight: 700 })}
      ${rrect(48, 630, 180, 150, 24, "#ffffff")}
      ${rrect(244, 630, 180, 150, 24, "#ffffff")}
      ${rrect(440, 630, 192, 150, 24, "#ffffff")}
      ${t(138, 716, "Item", { size: 26, anchor: "middle", weight: 700 })}
      ${t(334, 716, "Item", { size: 26, anchor: "middle", weight: 700 })}
      ${t(536, 716, "Item", { size: 26, anchor: "middle", weight: 700 })}
      ${rrect(48, 830, 584, 120, 28, "#1c1917")}
      ${t(76, 888, "Opt out", { size: 32, fill: "#ffffff", weight: 700 })}
      ${t(76, 926, "product extensions · OPT_OUT", { size: 22, fill: "#a5b4fc", weight: 700 })}
    `),

  "meta-threads-ads-all-markets": () =>
    phone("#fafafa", `
      ${t(52, 140, "Threads", { size: 40, weight: 700 })}
      ${t(52, 186, "All markets", { size: 26, fill: "#0668e1", weight: 700 })}
      ${rrect(48, 220, 584, 200, 28, "#ffffff")}
      ${circle(104, 292, 28, "#e5e7eb")}
      ${t(152, 280, "Post", { size: 28, weight: 700 })}
      ${t(152, 324, "A line in the feed", { size: 24, fill: "#78716c", weight: 400 })}
      ${t(152, 362, "before the ad.", { size: 24, fill: "#78716c", weight: 400 })}
      ${rrect(48, 448, 584, 430, 32, "#ffffff")}
      ${rrect(72, 472, 140, 44, 22, "#0668e1")}
      ${t(142, 502, "Sponsored", { size: 22, fill: "#ffffff", anchor: "middle", weight: 700 })}
      ${rrect(72, 536, 536, 180, 24, "#ede9fe")}
      ${t(76, 770, "Threads feed ad", { size: 32, weight: 700 })}
      ${t(76, 820, "Image, video, or carousel", { size: 26, fill: "#4338ca", weight: 700 })}
      ${t(52, 960, "Advantage+ or manual", { size: 28, fill: "#0668e1", weight: 700 })}
    `),

  "meta-newfronts-reels-trending": () =>
    phone("#fff1f6", `
      ${rrect(48, 112, 120, 44, 22, "#db2777")}
      ${t(108, 142, "Test", { size: 22, fill: "#ffffff", anchor: "middle", weight: 700 })}
      ${rrect(48, 180, 584, 460, 32, "#1c1917")}
      ${t(76, 250, "Trending Reel", { size: 36, fill: "#ffffff", weight: 700 })}
      ${t(76, 300, "Creator video", { size: 26, fill: "#fda4af", weight: 700 })}
      ${circle(340, 420, 54, "#ffffff")}
      ${play(348, 420, 40, "#db2777")}
      ${t(76, 560, "One partner in the header", { size: 24, fill: "#ffffff", weight: 700 })}
      ${rrect(48, 668, 584, 280, 32, "#ffffff")}
      ${t(76, 740, "Sponsored", { size: 22, fill: "#db2777", weight: 700 })}
      ${t(76, 800, "After this Reel", { size: 40, weight: 700 })}
      ${t(76, 860, "Topical lineup included", { size: 26, fill: "#78716c", weight: 700 })}
    `),

  "whatsapp-updates-tab-ads": () =>
    phone("#f0fdf4", `
      ${rrect(24, 100, 632, 150, 0, "#075e54")}
      ${t(52, 175, "WhatsApp", { size: 36, fill: "#ffffff", weight: 700 })}
      ${t(52, 218, "Updates", { size: 24, fill: "#bbf7d0", weight: 700 })}
      ${t(52, 300, "Status", { size: 26, fill: "#78716c", weight: 700 })}
      ${circle(110, 400, 48, "#25d366")}
      ${circle(110, 400, 40, "#f0fdf4")}
      ${t(110, 408, "Ad", { size: 22, anchor: "middle", fill: "#075e54", weight: 700 })}
      ${circle(240, 400, 48, "#d1fae5")}
      ${circle(370, 400, 48, "#d1fae5")}
      ${circle(500, 400, 48, "#d1fae5")}
      ${t(110, 480, "Status ad", { size: 22, anchor: "middle", fill: "#075e54", weight: 700 })}
      ${rrect(48, 530, 584, 100, 24, "#ffffff")}
      ${t(76, 590, "Promoted channel", { size: 30, weight: 700 })}
      ${rrect(48, 650, 584, 100, 24, "#ffffff")}
      ${t(76, 710, "Channel subscription", { size: 30, weight: 700 })}
      ${rrect(48, 790, 584, 180, 28, "#dcfce7")}
      ${t(76, 860, "Not in personal chats", { size: 32, fill: "#14532d", weight: 700 })}
      ${t(76, 910, "Chats stay clear of ads", { size: 26, fill: "#166534", weight: 400 })}
    `),

  "meta-partnership-ads-hub": () =>
    phone("#f5f3ff", `
      ${t(52, 140, "Partnership Ads Hub", { size: 30, fill: "#6d28d9", weight: 700 })}
      ${rrect(48, 180, 584, 320, 32, "#ffffff")}
      ${circle(112, 260, 32, "#c4b5fd")}
      ${t(164, 252, "Creator post", { size: 30, weight: 700 })}
      ${t(164, 292, "Organic", { size: 24, fill: "#78716c", weight: 700 })}
      ${rrect(80, 330, 520, 130, 20, "#ede9fe")}
      ${t(80, 500, "The post they already made", { size: 24, fill: "#6d28d9", weight: 700 })}
      ${t(340, 560, "↓", { size: 36, anchor: "middle", fill: "#6d28d9", weight: 700 })}
      ${rrect(48, 600, 584, 320, 32, "#1c1917")}
      ${t(76, 680, "Partnership ad", { size: 36, fill: "#ffffff", weight: 700 })}
      ${t(76, 740, "Same creator post,", { size: 28, fill: "#ddd6fe", weight: 700 })}
      ${t(76, 784, "now running as an ad", { size: 28, fill: "#ddd6fe", weight: 700 })}
      ${rrect(76, 820, 220, 56, 28, "#a78bfa")}
      ${t(186, 856, "Use as ad", { size: 24, fill: "#1c1917", anchor: "middle", weight: 700 })}
    `),

  "instagram-partnership-ads-api": () =>
    phone("#fff7ed", `
      ${circle(100, 160, 36, "#f97316")}
      ${circle(100, 160, 30, "#fff7ed")}
      ${t(156, 152, "Instagram", { size: 32, weight: 700 })}
      ${t(156, 190, "Existing post", { size: 24, fill: "#c2410c", weight: 700 })}
      ${rrect(48, 230, 584, 420, 32, "#ffffff")}
      ${rrect(72, 254, 536, 280, 24, "#ffedd5")}
      ${rrect(200, 300, 120, 180, 18, "#fb7185")}
      ${rrect(340, 330, 120, 150, 18, "#fb923c")}
      ${t(76, 580, "Creator post, already live", { size: 28, weight: 700 })}
      ${t(76, 620, "Partnership", { size: 24, fill: "#c2410c", weight: 700 })}
      ${rrect(48, 690, 584, 200, 32, "#1c1917")}
      ${t(76, 770, "Run it as an ad", { size: 40, fill: "#ffffff", weight: 700 })}
      ${t(76, 830, "Marketing API", { size: 28, fill: "#fdba74", weight: 700 })}
    `),

  "meta-partnership-catalog-card": () =>
    phone("#fdf2f8", `
      ${t(52, 140, "Catalog carousel", { size: 32, fill: "#be185d", weight: 700 })}
      ${t(52, 190, "Intro, then products", { size: 26, fill: "#78716c", weight: 700 })}
      ${rrect(48, 230, 400, 520, 32, "#1c1917")}
      ${t(76, 320, "1", { size: 28, fill: "#f9a8d4", weight: 700 })}
      ${t(76, 400, "Creator", { size: 40, fill: "#ffffff", weight: 700 })}
      ${t(76, 460, "intro card", { size: 40, fill: "#ffffff", weight: 700 })}
      ${rrect(470, 250, 162, 230, 24, "#ffffff")}
      ${t(551, 360, "2", { size: 28, anchor: "middle", fill: "#be185d", weight: 700 })}
      ${t(551, 410, "Product", { size: 24, anchor: "middle", weight: 700 })}
      ${rrect(470, 500, 162, 250, 24, "#ffffff")}
      ${t(551, 610, "3", { size: 28, anchor: "middle", fill: "#be185d", weight: 700 })}
      ${t(551, 660, "Product", { size: 24, anchor: "middle", weight: 700 })}
      ${t(52, 820, "The creator card leads.", { size: 28, weight: 700 })}
      ${t(52, 868, "Products follow.", { size: 28, fill: "#be185d", weight: 700 })}
    `),

  "snap-smart-bidding": () =>
    phone("#fffde7", `
      ${rrect(24, 100, 632, 120, 0, "#ffe600")}
      ${t(52, 172, "Snap", { size: 40, weight: 700 })}
      ${t(52, 280, "Smart Bidding", { size: 40, weight: 700 })}
      ${rrect(48, 320, 584, 200, 32, "#ffffff")}
      ${t(76, 380, "Target cost", { size: 28, fill: "#78716c", weight: 700 })}
      ${rrect(76, 408, 528, 72, 20, "#fff9c4")}
      ${t(100, 454, "Your target", { size: 30, fill: "#78716c", weight: 400 })}
      ${rrect(48, 550, 584, 120, 28, "#1c1917")}
      ${t(76, 622, "Smart Bidding", { size: 32, fill: "#ffe600", weight: 700 })}
      ${t(500, 622, "On", { size: 28, fill: "#ffffff", weight: 700 })}
      ${rrect(48, 694, 584, 120, 28, "#ffffff")}
      ${t(76, 766, "Smart Budget", { size: 32, weight: 700 })}
      ${t(52, 900, "Set the cost.", { size: 32, weight: 700 })}
      ${t(52, 948, "Snap handles the bid.", { size: 28, fill: "#854d0e", weight: 700 })}
    `),

  "wendys-sponsored-snaps": () =>
    phone("#fff5f5", `
      ${rrect(24, 100, 632, 110, 0, "#e31837")}
      ${t(52, 168, "Chat", { size: 36, fill: "#ffffff", weight: 700 })}
      ${rrect(48, 250, 584, 620, 36, "#ffe600")}
      ${t(76, 340, "Sponsored Snap", { size: 26, weight: 700 })}
      ${t(76, 430, "Wendy's", { size: 64, weight: 700 })}
      ${t(76, 510, "Full-screen video", { size: 30, weight: 700 })}
      ${t(76, 560, "in the inbox", { size: 30, weight: 700 })}
      ${t(76, 680, "Nearly 52 million", { size: 36, weight: 700 })}
      ${t(76, 730, "impressions in a day", { size: 32, weight: 700 })}
      ${t(76, 800, "+54% profile followers", { size: 28, weight: 700 })}
      ${t(52, 960, "One day in Chat", { size: 28, fill: "#e31837", weight: 700 })}
    `),

  "asics-sponsored-snaps": () =>
    phone("#eef4ff", `
      ${rrect(24, 100, 632, 110, 0, "#1d4ed8")}
      ${t(52, 168, "Chat", { size: 36, fill: "#ffffff", weight: 700 })}
      ${rrect(48, 250, 584, 640, 36, "#1e3a8a")}
      ${t(76, 330, "Sponsored Snap", { size: 26, fill: "#bfdbfe", weight: 700 })}
      ${rrect(76, 370, 200, 28, 8, "#ffffff")}
      ${rrect(96, 430, 160, 70, 16, "#93c5fd")}
      ${t(76, 580, "ASICS", { size: 64, fill: "#ffffff", weight: 700 })}
      ${t(76, 650, "Running shoe line", { size: 30, fill: "#dbeafe", weight: 700 })}
      ${t(76, 760, "2 million people", { size: 40, fill: "#ffffff", weight: 700 })}
      ${t(76, 820, "reached in Chat", { size: 30, fill: "#bfdbfe", weight: 700 })}
    `),

  "dv360-pinterest-inventory": () =>
    windowChrome("#1a73e8", "Display & Video 360", `
      ${t(48, 160, "Inventory", { size: 28, fill: "#78716c", weight: 700 })}
      ${rrect(40, 190, 1320, 280, 28, "#f8fafc")}
      ${rrect(68, 230, 16, 200, 8, "#e60023")}
      ${t(112, 300, "Pinterest", { size: 48, weight: 700 })}
      ${t(112, 360, "Video", { size: 36, fill: "#e60023", weight: 700 })}
      ${t(980, 330, "In the buy", { size: 32, fill: "#1a73e8", weight: 700 })}
      ${rrect(40, 500, 1320, 280, 28, "#f8fafc")}
      ${rrect(68, 540, 16, 200, 8, "#e60023")}
      ${t(112, 610, "Pinterest", { size: 48, weight: 700 })}
      ${t(112, 670, "Display", { size: 36, fill: "#e60023", weight: 700 })}
      ${t(980, 640, "In the buy", { size: 32, fill: "#1a73e8", weight: 700 })}
    `),

  "dv360-loblaw-canada": () =>
    windowChrome("#1a73e8", "Display & Video 360", `
      ${t(48, 160, "Commerce Media Suite · Canada", { size: 28, fill: "#78716c", weight: 700 })}
      ${rrect(40, 200, 820, 580, 32, "#f8fafc")}
      ${t(72, 290, "Audience", { size: 26, fill: "#1a73e8", weight: 700 })}
      ${t(72, 380, "Loblaw", { size: 72, weight: 700 })}
      ${t(72, 450, "shoppers", { size: 48, weight: 700 })}
      ${rrect(72, 500, 280, 64, 32, "#1a73e8")}
      ${t(212, 542, "Canada", { size: 28, fill: "#ffffff", anchor: "middle", weight: 700 })}
      ${rrect(890, 200, 470, 580, 32, "#ecfdf5")}
      ${t(922, 290, "Measurement", { size: 26, fill: "#047857", weight: 700 })}
      ${t(922, 380, "Closed-loop", { size: 40, weight: 700 })}
      ${t(922, 440, "SKUs", { size: 48, fill: "#047857", weight: 700 })}
      ${t(922, 540, "Walmart and Costco", { size: 26, fill: "#78716c", weight: 700 })}
      ${t(922, 582, "are already in the suite", { size: 26, fill: "#78716c", weight: 400 })}
    `),

  "amazon-sponsored-products-video": () =>
    windowChrome("#232f3e", "Amazon", `
      ${rrect(40, 130, 1320, 72, 36, "#f3f4f6")}
      ${t(72, 176, "Search", { size: 28, fill: "#78716c", weight: 400 })}
      ${rrect(40, 230, 760, 600, 28, "#fff7ed")}
      ${circle(420, 480, 70, "#ffffff")}
      ${play(432, 480, 56, "#ff9900")}
      ${t(80, 760, "Feature video", { size: 32, weight: 700 })}
      ${t(840, 280, "Sponsored", { size: 24, fill: "#c2410c", weight: 700 })}
      ${t(840, 350, "Sponsored", { size: 48, weight: 700 })}
      ${t(840, 410, "Products", { size: 48, fill: "#c2410c", weight: 700 })}
      ${t(840, 480, "Up to 3 thumbnails", { size: 28, fill: "#78716c", weight: 700 })}
      ${rrect(840, 520, 150, 110, 18, "#ffedd5")}
      ${play(915, 575, 28, "#232f3e")}
      ${rrect(1010, 520, 150, 110, 18, "#ffedd5")}
      ${play(1085, 575, 28, "#232f3e")}
      ${rrect(1180, 520, 150, 110, 18, "#ffedd5")}
      ${play(1255, 575, 28, "#232f3e")}
      ${rrect(840, 680, 220, 56, 28, "#ff9900")}
      ${t(950, 716, "United States", { size: 24, anchor: "middle", weight: 700 })}
    `),

  "amazon-sponsored-brands-rsov": () =>
    windowChrome("#232f3e", "Amazon", `
      ${rrect(40, 124, 1320, 72, 36, "#f3f4f6")}
      ${t(72, 170, "Your brand", { size: 28, fill: "#44403c", weight: 700 })}
      ${rrect(40, 220, 1320, 280, 28, "#ffedd5")}
      ${t(72, 300, "Sponsored Brands", { size: 28, fill: "#c2410c", weight: 700 })}
      ${t(72, 370, "Reserved top slot", { size: 52, weight: 700 })}
      ${t(72, 430, "Fixed price · self-serve", { size: 30, fill: "#78716c", weight: 700 })}
      ${rrect(40, 530, 1320, 140, 24, "#f5f5f4")}
      ${t(72, 610, "Other result", { size: 28, fill: "#a8a29e", weight: 700 })}
      ${rrect(40, 690, 1320, 140, 24, "#f5f5f4")}
      ${t(72, 770, "Other result", { size: 28, fill: "#a8a29e", weight: 700 })}
    `),

  "amazon-ads-prompts": () =>
    windowChrome("#232f3e", "Amazon", `
      ${rrect(40, 130, 640, 700, 28, "#fff7ed")}
      ${t(72, 200, "Sponsored", { size: 24, fill: "#c2410c", weight: 700 })}
      ${t(72, 270, "Product", { size: 48, weight: 700 })}
      ${rrect(72, 320, 360, 220, 24, "#ffedd5")}
      ${rrect(72, 580, 420, 72, 36, "#ffffff")}
      ${t(282, 626, "Ask about this", { size: 28, anchor: "middle", fill: "#c2410c", weight: 700 })}
      ${rrect(720, 180, 640, 560, 32, "#ffffff", 'stroke="#ffedd5" stroke-width="4"')}
      ${t(756, 260, "Sponsored prompt", { size: 26, fill: "#c2410c", weight: 700 })}
      ${t(756, 340, "Opens an answer", { size: 40, weight: 700 })}
      ${t(756, 400, "on the page", { size: 40, weight: 700 })}
      ${t(756, 490, "Or a Rufus dialog", { size: 28, fill: "#78716c", weight: 700 })}
      ${t(756, 560, "US open beta", { size: 28, fill: "#232f3e", weight: 700 })}
      ${t(756, 640, "Sponsored Products", { size: 26, fill: "#78716c", weight: 700 })}
      ${t(756, 678, "and Sponsored Brands", { size: 26, fill: "#78716c", weight: 700 })}
    `),

  "amazon-sponsored-tv-expansion": () =>
    tv(`
      ${rrect(58, 44, 1284, 704, 22, "#fff7ed")}
      ${t(110, 150, "Amazon Ads", { size: 28, fill: "#c2410c", weight: 700 })}
      ${t(110, 250, "Sponsored TV", { size: 72, weight: 700 })}
      ${t(110, 320, "Self-serve streaming", { size: 32, fill: "#78716c", weight: 700 })}
      ${t(110, 370, "No minimum spend", { size: 32, fill: "#78716c", weight: 700 })}
      ${circle(1080, 360, 70, "#ff9900")}
      ${play(1094, 360, 52, "#232f3e")}
      ${rrect(110, 460, 150, 56, 28, "#232f3e")}${t(185, 496, "US", { size: 24, fill: "#ff9900", anchor: "middle", weight: 700 })}
      ${rrect(280, 460, 190, 56, 28, "#ffffff")}${t(375, 496, "Canada", { size: 24, anchor: "middle", weight: 700 })}
      ${rrect(490, 460, 190, 56, 28, "#ffffff")}${t(585, 496, "Mexico", { size: 24, anchor: "middle", weight: 700 })}
      ${rrect(700, 460, 170, 56, 28, "#ffffff")}${t(785, 496, "Brazil", { size: 24, anchor: "middle", weight: 700 })}
      ${rrect(890, 460, 120, 56, 28, "#ffffff")}${t(950, 496, "UK", { size: 24, anchor: "middle", weight: 700 })}
    `),

  "pinterest-performance-plus": () =>
    windowChrome("#e60023", "Pinterest", `
      ${t(48, 160, "Performance+", { size: 48, weight: 700 })}
      ${t(48, 210, "About half the inputs", { size: 28, fill: "#78716c", weight: 700 })}
      ${rrect(40, 250, 760, 580, 28, "#fff1f2")}
      ${t(72, 320, "Goal", { size: 24, fill: "#e60023", weight: 700 })}
      ${rrect(72, 348, 280, 64, 32, "#ffffff")}${t(212, 390, "Consideration", { size: 22, anchor: "middle", weight: 700 })}
      ${rrect(368, 348, 250, 64, 32, "#ffffff")}${t(493, 390, "Conversions", { size: 22, anchor: "middle", weight: 700 })}
      ${rrect(72, 440, 250, 64, 32, "#e60023")}${t(197, 482, "Catalog", { size: 22, fill: "#ffffff", anchor: "middle", weight: 700 })}
      ${t(72, 570, "Budget", { size: 24, fill: "#e60023", weight: 700 })}
      ${rrect(72, 596, 520, 72, 20, "#ffffff")}
      ${t(96, 642, "Set by Performance+", { size: 26, fill: "#78716c", weight: 400 })}
      ${rrect(840, 250, 520, 580, 28, "#ffffff")}
      ${rrect(872, 282, 456, 300, 24, "#ffe4e6")}
      ${rrect(980, 340, 160, 180, 20, "#fb7185")}
      ${t(1100, 640, "Flat product shot", { size: 26, anchor: "middle", weight: 700 })}
      ${t(1100, 684, "can become a lifestyle image", { size: 22, anchor: "middle", fill: "#78716c", weight: 700 })}
    `),

  "pinterest-performance-cropping": () =>
    windowChrome("#e60023", "Pinterest", `
      ${t(48, 160, "Auto crop", { size: 48, weight: 700 })}
      ${rrect(40, 210, 820, 620, 28, "#fff1f2")}
      ${rrect(80, 250, 500, 500, 24, "#fecdd3")}
      ${rrect(230, 300, 280, 360, 8, "none", 'stroke="#e60023" stroke-width="8"')}
      ${t(640, 360, "Crop", { size: 36, fill: "#e60023", weight: 700 })}
      ${t(640, 420, "for the", { size: 32, weight: 700 })}
      ${t(640, 470, "placement", { size: 32, weight: 700 })}
      ${rrect(900, 250, 440, 500, 28, "#ffffff")}
      ${rrect(940, 290, 360, 280, 20, "#ffe4e6")}
      ${t(1120, 640, "Cropped Pin", { size: 28, anchor: "middle", weight: 700 })}
      ${t(1120, 690, "ROAS bidding", { size: 26, anchor: "middle", fill: "#e60023", weight: 700 })}
    `),

  "pinterest-media-network-connect": () =>
    windowChrome("#e60023", "Pinterest", `
      ${t(48, 155, "Media Network Connect", { size: 36, weight: 700 })}
      ${t(48, 205, "United States", { size: 26, fill: "#e60023", weight: 700 })}
      ${rrect(40, 250, 400, 520, 28, "#fff1f2")}
      ${t(68, 330, "Kroger", { size: 36, weight: 700 })}
      ${t(68, 380, "Precision Marketing", { size: 24, fill: "#78716c", weight: 700 })}
      ${t(68, 470, "Audiences", { size: 28, weight: 700 })}
      ${t(68, 520, "Catalogs", { size: 28, weight: 700 })}
      ${t(68, 570, "Conversions", { size: 28, weight: 700 })}
      ${rrect(470, 250, 400, 520, 28, "#fff7ed")}
      ${t(498, 330, "Instacart", { size: 36, weight: 700 })}
      ${t(498, 380, "Ads", { size: 28, fill: "#c2410c", weight: 700 })}
      ${t(498, 470, "Audiences", { size: 28, weight: 700 })}
      ${t(498, 520, "Catalogs", { size: 28, weight: 700 })}
      ${t(498, 570, "Conversions", { size: 28, weight: 700 })}
      ${rrect(900, 250, 460, 520, 28, "#1c1917")}
      ${t(932, 360, "Ads Manager", { size: 36, fill: "#ffffff", weight: 700 })}
      ${t(932, 450, "The brand builds", { size: 28, fill: "#fecdd3", weight: 700 })}
      ${t(932, 500, "the campaign.", { size: 28, fill: "#fecdd3", weight: 700 })}
      ${t(932, 580, "Retailer supplies", { size: 28, fill: "#ffffff", weight: 700 })}
      ${t(932, 630, "the data.", { size: 28, fill: "#ffffff", weight: 700 })}
    `),

  "wayfair-top-of-search": () =>
    windowChrome("#e60023", "Pinterest", `
      ${rrect(40, 130, 1320, 80, 40, "#f5f5f4")}
      ${t(72, 180, "Search", { size: 30, fill: "#78716c", weight: 400 })}
      ${t(48, 270, "Top of Search", { size: 28, fill: "#e60023", weight: 700 })}
      ${rrect(40, 300, 420, 520, 28, "#ffffff", 'stroke="#e60023" stroke-width="6"')}
      ${rrect(64, 324, 372, 280, 20, "#ffe4e6")}
      ${t(250, 470, "Wayfair", { size: 36, anchor: "middle", weight: 700 })}
      ${t(64, 660, "Sponsored", { size: 22, fill: "#e60023", weight: 700 })}
      ${t(64, 710, "+237% click rate", { size: 28, weight: 700 })}
      ${t(64, 754, "Two weeks", { size: 24, fill: "#78716c", weight: 700 })}
      ${rrect(490, 300, 420, 520, 28, "#fafafa")}
      ${rrect(514, 324, 372, 280, 20, "#f5f5f4")}
      ${t(700, 480, "Pin", { size: 32, anchor: "middle", fill: "#a8a29e", weight: 700 })}
      ${rrect(940, 300, 420, 520, 28, "#fafafa")}
      ${rrect(964, 324, 372, 280, 20, "#f5f5f4")}
      ${t(1150, 480, "Pin", { size: 32, anchor: "middle", fill: "#a8a29e", weight: 700 })}
    `),

  "prime-video-pinterest-invincible": () =>
    windowChrome("#e60023", "Pinterest · Brazil", `
      ${rrect(40, 140, 860, 680, 32, "#ffffff")}
      ${rrect(68, 168, 804, 400, 24, "#1c1917")}
      ${t(100, 280, "Invincible", { size: 64, fill: "#ffffff", weight: 700 })}
      ${t(100, 350, "Showcase · video · carousel", { size: 28, fill: "#fda4af", weight: 700 })}
      ${circle(760, 400, 48, "#ffffff")}
      ${play(768, 400, 36, "#e60023")}
      ${t(68, 640, "4× the clicks planned", { size: 36, weight: 700 })}
      ${t(68, 700, "2× the impressions planned", { size: 28, fill: "#e60023", weight: 700 })}
      ${t(68, 760, "Brazil", { size: 28, fill: "#78716c", weight: 700 })}
      ${rrect(930, 140, 430, 320, 28, "#fff1f2")}
      ${t(1145, 310, "Pins", { size: 40, anchor: "middle", weight: 700 })}
      ${rrect(930, 490, 430, 330, 28, "#fff7ed")}
      ${t(962, 580, "Engagement", { size: 28, weight: 700 })}
      ${t(962, 640, "almost 50% higher", { size: 30, fill: "#c2410c", weight: 700 })}
      ${t(962, 710, "CPM under target", { size: 26, fill: "#78716c", weight: 700 })}
    `, "#ffffff"),

  "canadian-tire-local-inventory": () =>
    windowChrome("#e60023", "Pinterest · Canada", `
      ${rrect(40, 150, 780, 680, 32, "#ffffff")}
      ${rrect(68, 178, 724, 340, 24, "#ffedd5")}
      ${circle(430, 340, 54, "#dc2626")}
      ${circle(430, 340, 22, "#ffffff")}
      ${t(68, 580, "Canadian Tire", { size: 40, weight: 700 })}
      ${t(68, 640, "In stock nearby", { size: 32, fill: "#e60023", weight: 700 })}
      ${t(68, 700, "Price from the store feed", { size: 26, fill: "#78716c", weight: 700 })}
      ${rrect(860, 150, 500, 320, 28, "#ecfdf5")}
      ${t(892, 250, "+16.5%", { size: 64, fill: "#047857", weight: 700 })}
      ${t(892, 320, "store visits", { size: 32, weight: 700 })}
      ${rrect(860, 500, 500, 330, 28, "#fff1f2")}
      ${t(892, 610, "48% more efficient", { size: 32, weight: 700 })}
      ${t(892, 670, "than standard shopping", { size: 26, fill: "#78716c", weight: 700 })}
      ${t(892, 730, "campaigns", { size: 26, fill: "#78716c", weight: 700 })}
    `, "#ffffff"),

  "google-marketing-live-2025-ai-ads": () =>
    windowChrome("#ffffff", "Google", `
      ${rect(0, 92, 350, 8, "#4285f4")}
      ${rect(350, 92, 350, 8, "#ea4335")}
      ${rect(700, 92, 350, 8, "#fbbc05")}
      ${rect(1050, 92, 350, 8, "#34a853")}
      ${rrect(80, 140, 1240, 80, 40, "#f3f4f6")}
      ${t(120, 190, "Search", { size: 30, fill: "#78716c", weight: 400 })}
      ${rrect(80, 260, 1240, 250, 28, "#f8fafc")}
      ${t(112, 330, "AI Overview", { size: 28, fill: "#4285f4", weight: 700 })}
      ${t(112, 390, "The answer, with an ad beside it", { size: 32, weight: 700 })}
      ${t(112, 450, "Expanding in English, on desktop and mobile", { size: 26, fill: "#78716c", weight: 400 })}
      ${rrect(80, 540, 1240, 250, 28, "#ffffff", 'stroke="#e5e7eb" stroke-width="3"')}
      ${rrect(112, 572, 160, 44, 22, "#fef3c7")}
      ${t(192, 602, "Sponsored", { size: 22, anchor: "middle", weight: 700 })}
      ${t(112, 680, "Ad in the overview", { size: 36, weight: 700 })}
      ${t(112, 740, "AI Mode is a US test, in English", { size: 28, fill: "#1a73e8", weight: 700 })}
    `, "#1c1917"),

  "linkedin-first-impression-and-ctv": () => ({
    w: 1400,
    h: 900,
    svg: `
      ${rrect(0, 0, 620, 900, 40, "#0a66c2")}
      ${t(48, 90, "LinkedIn", { size: 28, fill: "#dbeafe", weight: 700 })}
      ${t(48, 180, "First ad", { size: 64, fill: "#ffffff", weight: 700 })}
      ${t(48, 250, "of the day", { size: 48, fill: "#ffffff", weight: 700 })}
      ${rrect(48, 310, 520, 500, 32, "#083d75")}
      ${t(80, 400, "Full-screen", { size: 28, fill: "#bfdbfe", weight: 700 })}
      ${t(80, 450, "vertical video", { size: 36, fill: "#ffffff", weight: 700 })}
      ${circle(300, 580, 48, "#ffffff")}
      ${play(308, 580, 36, "#0a66c2")}
      ${t(80, 740, "Reserved as the first ad", { size: 26, fill: "#dbeafe", weight: 700 })}
      ${rrect(660, 40, 700, 820, 40, "#ffffff")}
      ${t(700, 130, "CTV", { size: 28, fill: "#0a66c2", weight: 700 })}
      ${rrect(700, 170, 620, 420, 28, "#e0f2fe")}
      ${t(740, 360, "Connected TV", { size: 40, weight: 700 })}
      ${t(740, 430, "US and Canada", { size: 36, fill: "#0a66c2", weight: 700 })}
      ${t(700, 680, "Generally available", { size: 28, weight: 700 })}
      ${t(700, 730, "for buyers there", { size: 28, fill: "#78716c", weight: 700 })}
    `,
  }),

  "lenovo-reddit-dpa": () =>
    windowChrome("#ff4500", "Reddit", `
      ${rrect(80, 160, 1240, 640, 32, "#ffffff")}
      ${rrect(120, 200, 56, 80, 12, "#ffedd5")}
      ${t(148, 250, "▲", { size: 28, anchor: "middle", fill: "#ff4500", weight: 700 })}
      ${t(210, 230, "Sponsored", { size: 24, fill: "#ff4500", weight: 700 })}
      ${t(210, 290, "Lenovo", { size: 56, weight: 700 })}
      ${rrect(210, 330, 520, 280, 24, "#f5f5f4")}
      ${rrect(360, 380, 220, 150, 16, "#d6d3d1")}
      ${t(470, 460, "Laptop", { size: 28, anchor: "middle", fill: "#44403c", weight: 700 })}
      ${t(780, 420, "Dynamic", { size: 40, weight: 700 })}
      ${t(780, 480, "Product Ads", { size: 40, fill: "#ff4500", weight: 700 })}
      ${t(780, 570, "+7% purchase", { size: 36, weight: 700 })}
      ${t(780, 620, "conversions", { size: 36, weight: 700 })}
      ${t(210, 700, "Always-on, for purchases", { size: 28, fill: "#78716c", weight: 700 })}
    `),

  "vistaprint-reddit-dpa": () =>
    windowChrome("#ff4500", "Reddit", `
      ${rrect(80, 160, 1240, 640, 32, "#faf5ff")}
      ${t(120, 240, "Sponsored", { size: 24, fill: "#ff4500", weight: 700 })}
      ${t(120, 320, "VistaPrint", { size: 56, weight: 700 })}
      ${rrect(120, 370, 180, 120, 16, "#ffffff")}
      ${rrect(320, 390, 180, 120, 16, "#ffffff")}
      ${rrect(220, 430, 180, 120, 16, "#e9d5ff")}
      ${t(310, 620, "Printed products", { size: 28, fill: "#6b21a8", weight: 700 })}
      ${t(760, 360, "4×", { size: 120, fill: "#6b21a8", weight: 700 })}
      ${t(760, 450, "return on ad spend", { size: 32, weight: 700 })}
      ${t(760, 530, "Dynamic Product Ads", { size: 28, fill: "#ff4500", weight: 700 })}
      ${t(760, 590, "One part of a full-funnel plan", { size: 26, fill: "#78716c", weight: 400 })}
    `),

  "booking-prime-video": () =>
    tv(`
      ${rrect(58, 44, 1284, 704, 22, "#e8f1ff")}
      ${t(110, 140, "Prime Video", { size: 28, fill: "#1d4ed8", weight: 700 })}
      ${t(110, 250, "The Idea of You", { size: 64, weight: 700 })}
      ${rrect(110, 300, 340, 64, 32, "#003580")}
      ${t(280, 342, "Booking.com", { size: 28, fill: "#ffffff", anchor: "middle", weight: 700 })}
      ${t(110, 470, "22.3 million viewers", { size: 44, fill: "#1e3a8a", weight: 700 })}
      ${t(110, 540, "Interactive campaign", { size: 30, fill: "#78716c", weight: 700 })}
      ${circle(1120, 380, 72, "#1d4ed8")}
      ${play(1136, 380, 52, "#ffffff")}
    `),

  "fizz-fallout": () =>
    tv(`
      ${rrect(58, 44, 1284, 704, 22, "#f5f3ff")}
      ${t(110, 140, "Prime Video · Canada", { size: 28, fill: "#6d28d9", weight: 700 })}
      ${t(110, 240, "Fallout", { size: 64, weight: 700 })}
      ${t(110, 310, "The premiere, with an ad beside it", { size: 28, fill: "#78716c", weight: 700 })}
      ${rrect(110, 370, 360, 200, 28, "#6d28d9")}
      ${t(140, 450, "Fizz", { size: 56, fill: "#ffffff", weight: 700 })}
      ${t(140, 510, "Sponsored", { size: 26, fill: "#ddd6fe", weight: 700 })}
      ${t(560, 460, "+21% awareness", { size: 40, weight: 700 })}
      ${t(560, 520, "+25% ad recall", { size: 32, fill: "#6d28d9", weight: 700 })}
    `),

  "jeep-women-era": () =>
    tv(`
      ${rrect(58, 44, 1284, 704, 22, "#f4f7ef")}
      ${t(110, 140, "Prime Video · Italy", { size: 28, fill: "#3f6212", weight: 700 })}
      ${t(110, 240, "The Women Era", { size: 64, weight: 700 })}
      ${t(110, 310, "Jeep · five episodes", { size: 32, fill: "#4d7c0f", weight: 700 })}
      ${t(110, 430, "96.3 million", { size: 56, weight: 700 })}
      ${t(110, 500, "impressions", { size: 40, weight: 700 })}
      ${t(110, 580, "On Prime Video and Fire TV", { size: 28, fill: "#78716c", weight: 700 })}
    `),

  "kerastase-premiere": () =>
    tv(`
      ${rrect(58, 44, 1284, 704, 22, "#fbf6ee")}
      ${t(110, 140, "Prime Video · Italy", { size: 28, fill: "#a16207", weight: 700 })}
      ${t(110, 230, "Kérastase", { size: 36, weight: 700 })}
      ${t(110, 330, "Première", { size: 80, weight: 700 })}
      ${t(110, 450, "Searches up 80%", { size: 48, fill: "#a16207", weight: 700 })}
      ${t(110, 530, "13.3 million people reached", { size: 32, weight: 700 })}
      ${t(110, 600, "Educational pages followed the film", { size: 26, fill: "#78716c", weight: 400 })}
    `),
};

const looks = {
  "tiktok-creator-ai-search": ["#ffe4ee", "#fff6f8", "#d9fffb", "#fe2c55", "#ffffff", "#fe2c55"],
  "tiktok-mena-formats": ["#fff1f4", "#fff7f5", "#e0fbff", "#fe2c55", "#ffffff", "#0891b2"],
  "tiktok-smart-plus-catalog": ["#f0fdfa", "#f7fffe", "#ffe4ec", "#0f766e", "#ffffff", "#fe2c55"],
  "tiktok-gmv-max-profit": ["#ecfdf5", "#f7fffb", "#ccfbf1", "#0f766e", "#ffffff", "#0f766e"],
  "tiktok-smart-asset-manager": ["#fff7ed", "#fffaf7", "#ffe4e6", "#fe2c55", "#ffffff", "#7c3aed"],
  "meta-product-showcase-default": ["#eef2ff", "#f8f7ff", "#fce7f3", "#0668e1", "#ffffff", "#6d28d9"],
  "meta-threads-ads-all-markets": ["#f8fafc", "#ffffff", "#e0e7ff", "#111111", "#ffffff", "#0668e1"],
  "meta-newfronts-reels-trending": ["#fff1f2", "#fff7f8", "#ffe4e6", "#db2777", "#ffffff", "#9f1239"],
  "whatsapp-updates-tab-ads": ["#ecfdf3", "#f6fff9", "#d1fae5", "#075e54", "#ffffff", "#15803d"],
  "meta-partnership-ads-hub": ["#f5f3ff", "#faf8ff", "#ede9fe", "#6d28d9", "#ffffff", "#6d28d9"],
  "instagram-partnership-ads-api": ["#fff7ed", "#fffaf5", "#ffedd5", "#ea580c", "#ffffff", "#c2410c"],
  "meta-partnership-catalog-card": ["#fdf2f8", "#fff7fb", "#fce7f3", "#be185d", "#ffffff", "#be185d"],
  "snap-smart-bidding": ["#fffde7", "#fffef4", "#fef9c3", "#1c1917", "#ffe600", "#854d0e"],
  "wendys-sponsored-snaps": ["#fff1f2", "#fff7f7", "#ffe4e6", "#e31837", "#ffffff", "#e31837"],
  "asics-sponsored-snaps": ["#eff6ff", "#f8fbff", "#dbeafe", "#1d4ed8", "#ffffff", "#1e3a8a"],
  "dv360-pinterest-inventory": ["#eff6ff", "#f8fbff", "#ffe4e6", "#1a73e8", "#ffffff", "#e60023"],
  "dv360-loblaw-canada": ["#eff6ff", "#f7fbff", "#ecfdf5", "#1a73e8", "#ffffff", "#047857"],
  "amazon-sponsored-products-video": ["#fff7ed", "#fffaf5", "#ffedd5", "#232f3e", "#ff9900", "#c2410c"],
  "amazon-sponsored-brands-rsov": ["#fff7ed", "#fffaf5", "#ffedd5", "#232f3e", "#ff9900", "#c2410c"],
  "amazon-ads-prompts": ["#fff7ed", "#fffaf5", "#ffedd5", "#232f3e", "#ff9900", "#c2410c"],
  "amazon-sponsored-tv-expansion": ["#fff7ed", "#fffaf5", "#ffedd5", "#232f3e", "#ff9900", "#c2410c"],
  "pinterest-performance-plus": ["#fff1f2", "#fff7f8", "#ffe4e6", "#e60023", "#ffffff", "#be123c"],
  "pinterest-performance-cropping": ["#fff1f2", "#fff7f8", "#ffe4e6", "#e60023", "#ffffff", "#be123c"],
  "pinterest-media-network-connect": ["#fff1f2", "#fff7f8", "#fff7ed", "#e60023", "#ffffff", "#c2410c"],
  "wayfair-top-of-search": ["#fff1f2", "#fff7f8", "#ffe4e6", "#e60023", "#ffffff", "#be123c"],
  "prime-video-pinterest-invincible": ["#fff1f2", "#fff7f8", "#ffedd5", "#e60023", "#ffffff", "#9f1239"],
  "canadian-tire-local-inventory": ["#fff7ed", "#fffaf5", "#ecfdf5", "#dc2626", "#ffffff", "#047857"],
  "google-marketing-live-2025-ai-ads": ["#f8fafc", "#ffffff", "#eff6ff", "#1a73e8", "#ffffff", "#1a73e8"],
  "linkedin-first-impression-and-ctv": ["#e0f2fe", "#f0f9ff", "#dbeafe", "#0a66c2", "#ffffff", "#0a66c2"],
  "lenovo-reddit-dpa": ["#fff7ed", "#fffaf5", "#ffedd5", "#ff4500", "#ffffff", "#c2410c"],
  "vistaprint-reddit-dpa": ["#faf5ff", "#fdfaff", "#f3e8ff", "#6b21a8", "#ffffff", "#ff4500"],
  "booking-prime-video": ["#eff6ff", "#f8fbff", "#dbeafe", "#1d4ed8", "#ffffff", "#1e3a8a"],
  "fizz-fallout": ["#f5f3ff", "#faf8ff", "#ede9fe", "#6d28d9", "#ffffff", "#5b21b6"],
  "jeep-women-era": ["#f7fee7", "#fbfff5", "#ecfccb", "#3f6212", "#ffffff", "#3f6212"],
  "kerastase-premiere": ["#fffbeb", "#fffdf7", "#fef3c7", "#a16207", "#ffffff", "#a16207"],
};

function backdrop(w, h, wash, index) {
  const [base, mid, glow] = wash;
  const dx = (index % 4) * 0.06;
  return `
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${base}"/>
        <stop offset="58%" stop-color="${mid}"/>
        <stop offset="100%" stop-color="${glow}"/>
      </linearGradient>
      <filter id="sh" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#1c1917" flood-opacity="0.16"/>
      </filter>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    <circle cx="${n(w * (0.08 + dx))}" cy="${n(h * 0.12)}" r="${n(Math.min(w, h) * 0.22)}" fill="#ffffff" opacity="0.38"/>
    <circle cx="${n(w * (0.92 - dx))}" cy="${n(h * 0.88)}" r="${n(Math.min(w, h) * 0.26)}" fill="#ffffff" opacity="0.28"/>
  `;
}

function place(art, box, align = "center") {
  const scale = Math.min(box.w / art.w, box.h / art.h);
  const x = box.x + (box.w - art.w * scale) / 2;
  const y = align === "start" ? box.y : box.y + (box.h - art.h * scale) / 2;
  return `<g filter="url(#sh)" transform="translate(${n(x)} ${n(y)}) scale(${n(scale)})">${art.svg}</g>`;
}

function copyColumn(x, y, maxWidth, scene) {
  const badge = pill(x, y, scene.kicker, scene.accent, scene.on);
  const first = fitSize(scene.lines[0], maxWidth, 78, 46);
  const second = fitSize(scene.lines[1], maxWidth, 72, 42);
  const y1 = y + 120;
  const y2 = y1 + first + 8;
  const foot = fitSize(scene.foot, maxWidth, 30, 20);
  return `
    ${badge.svg}
    ${t(x, y1, scene.lines[0], { size: first, weight: 700, fill: "#1c1917" })}
    ${t(x, y2, scene.lines[1], { size: second, weight: 700, fill: scene.ink2 })}
    ${t(x, y2 + second + 42, scene.foot, { size: foot, weight: 400, fill: "#44403c" })}
  `;
}

function copyBanner(scene) {
  const badge = pill(48, 36, scene.kicker, scene.accent, scene.on);
  const first = fitSize(scene.lines[0], 620, 46, 32);
  const rest = `${scene.lines[1]}  ·  ${scene.foot}`;
  const second = fitSize(rest, 980, 28, 18);
  const tx = 48 + badge.w + 28;
  return `
    ${rrect(28, 22, 1544, 112, 28, "#ffffff", 'opacity="0.82"')}
    ${badge.svg}
    ${t(tx, 78, scene.lines[0], { size: first, weight: 700, fill: "#1c1917" })}
    ${t(tx, 116, rest, { size: second, weight: 700, fill: scene.ink2 })}
  `;
}

function documentSvg(w, h, label, body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">
${body}
</svg>
`;
}

function sceneBody(scene, index, w, h, mode) {
  const art = scene.art();
  const portrait = art.h > art.w;
  const bg = backdrop(w, h, scene.wash, index);
  if (mode === "card" && portrait) {
    return bg + place(art, { x: 28, y: 24, w: 700, h: 952 }) + copyColumn(760, 250, 780, scene);
  }
  if (mode === "card") {
    return bg + copyBanner(scene) + place(art, { x: 36, y: 156, w: 1528, h: 812 });
  }
  const badge = pill(64, 64, scene.kicker, scene.accent, scene.on);
  const first = fitSize(scene.lines[0], 940, 72, 42);
  const second = fitSize(scene.lines[1], 940, 64, 36);
  const foot = fitSize(scene.foot, 940, 32, 22);
  const y1 = 188;
  const y2 = y1 + first + 6;
  const textBottom = y2 + second + 36 + foot;
  const deviceY = Math.min(textBottom + 36, 500);
  const text = `
    ${badge.svg}
    ${t(64, y1, scene.lines[0], { size: first, weight: 700, fill: "#1c1917" })}
    ${t(64, y2, scene.lines[1], { size: second, weight: 700, fill: scene.ink2 })}
    ${t(64, y2 + second + 36, scene.foot, { size: foot, weight: 400, fill: "#44403c" })}
  `;
  return bg + text + place(art, { x: 64, y: deviceY, w: 952, h: h - deviceY - 48 }, "start");
}

function build(item, index) {
  const look = looks[item.slug];
  const art = arts[item.slug];
  if (!look || !art) throw new Error(`Missing mockup for ${item.slug}`);
  return {
    slug: item.slug,
    kicker: item.kicker,
    lines: item.lines,
    foot: item.foot,
    wash: look.slice(0, 3),
    accent: look[3],
    on: look[4],
    ink2: look[5],
    art,
    label: `${item.kicker}. ${item.lines.join(" ")} ${item.foot}`,
    index,
  };
}

const cardDir = join(root, "public/infographics");
const socialDir = join(root, "public/social");
mkdirSync(cardDir, { recursive: true });
mkdirSync(socialDir, { recursive: true });

for (const [index, item] of copy.entries()) {
  const scene = build(item, index);
  writeFileSync(join(cardDir, `${scene.slug}.svg`), documentSvg(1600, 1000, scene.label, sceneBody(scene, index, 1600, 1000, "card")));
  writeFileSync(join(socialDir, `${scene.slug}.svg`), documentSvg(1080, 1350, scene.label, sceneBody(scene, index, 1080, 1350, "social")));
}

console.log(`wrote ${copy.length} card mockups at 1600x1000 and ${copy.length} Instagram mockups at 1080x1350`);
