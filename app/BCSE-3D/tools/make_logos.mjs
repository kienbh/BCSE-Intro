// Sinh bộ logo SVG đồng bộ cho các dịch vụ BCSE từ data/services.json
// Chạy: node tools/make_logos.mjs  ->  logos/svg/<id>.svg + logos/index.html (bảng xem trước)
// Icon: Lucide (ISC, xem tools/icons/LICENSE-lucide). Dịch vụ có "glyph" dùng chữ thay icon.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/services.json'), 'utf8'));
const groups = Object.fromEntries(data.groups.map((g) => [g.id, g]));
const OUT = path.join(ROOT, 'logos/svg');
fs.mkdirSync(OUT, { recursive: true });

// Làm tối/sáng màu hex theo tỉ lệ k (-1..1)
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
}

// Lấy phần thân (path, circle, rect...) của icon Lucide, bỏ thẻ <svg> bao ngoài
function iconBody(name) {
  const svg = fs.readFileSync(path.join(ROOT, 'tools/icons', name + '.svg'), 'utf8');
  return svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
}

// Chữ Hán dùng font Mincho, chữ Hy Lạp dùng serif để giống favicon Δ Lab
const glyphFont = (g) => (/[㐀-鿿]/.test(g)
  ? "'Hiragino Mincho ProN','Yu Mincho','Noto Serif JP',serif"
  : "Georgia,'Times New Roman',serif");

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function logo(s) {
  const c = groups[s.group].color;
  const mark = s.glyph
    ? `<text x="128" y="128" dy="0.35em" text-anchor="middle" font-family="${glyphFont(s.glyph)}" font-size="${/[㐀-鿿]/.test(s.glyph) ? 132 : 150}" font-weight="600" fill="#fff">${s.glyph}</text>`
    : `<g transform="translate(64 64) scale(5.3333)" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${iconBody(s.icon)}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  <title>${esc(s.name)}</title>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${shade(c, 0.18)}"/><stop offset="1" stop-color="${shade(c, -0.28)}"/>
    </linearGradient>
    <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="240" height="240" rx="56" fill="url(#bg)"/>
  <rect x="8" y="8" width="240" height="240" rx="56" fill="url(#gloss)"/>
  ${mark}
</svg>
`;
}

for (const s of data.services) fs.writeFileSync(path.join(OUT, s.id + '.svg'), logo(s));

// Bảng xem trước: mỗi nhóm một hàng, logo gốc (nếu có) đặt cạnh để so sánh
const card = (s) => `<figure${s.live ? '' : ' class="soon"'}>
  <img src="svg/${s.id}.svg" alt="">${s.original ? `<img class="orig" src="original/${s.original}" alt="logo gốc" title="Logo gốc">` : ''}
  <figcaption>${s.name}${s.live ? '' : ' <em>sắp ra mắt</em>'}</figcaption></figure>`;
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Logo dịch vụ BCSE</title><style>
:root{--bg:#f5f6f8;--fg:#1c2230;--mut:#667085;--card:#fff;--line:#e4e7ec}
@media (prefers-color-scheme:dark){:root{--bg:#0f1218;--fg:#e6e9ef;--mut:#98a2b3;--card:#171b23;--line:#262c38}}
body{margin:0;padding:24px 16px;background:var(--bg);color:var(--fg);font:14px/1.45 system-ui,sans-serif}
h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:26px 0 10px;display:flex;align-items:center;gap:8px}
h2 i{width:12px;height:12px;border-radius:3px;display:inline-block}
.row{display:flex;flex-wrap:wrap;gap:14px}
figure{margin:0;width:150px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;text-align:center;position:relative}
figure img{width:96px;height:96px}figure .orig{position:absolute;top:8px;right:8px;width:34px;height:34px;border-radius:8px;border:1px solid var(--line);background:#fff}
figcaption{font-size:12.5px;margin-top:6px}em{display:block;color:var(--mut);font-style:normal;font-size:11px}
.soon img:first-child{opacity:.55}p{color:var(--mut);margin:0}
</style></head><body><h1>Bộ logo dịch vụ BCSE</h1><p>${data.services.length} dịch vụ · ô nhỏ góc phải là logo gốc đang dùng (nếu có)</p>
${data.groups.map((g) => `<h2><i style="background:${g.color}"></i>${g.name}</h2><div class="row">${data.services.filter((s) => s.group === g.id).map(card).join('')}</div>`).join('\n')}
</body></html>`;
fs.writeFileSync(path.join(ROOT, 'logos/index.html'), html);
console.log(`Đã tạo ${data.services.length} logo trong logos/svg + logos/index.html`);
