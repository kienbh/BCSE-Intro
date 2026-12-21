// Front page 3D các dịch vụ BCSE: mỗi dịch vụ là một khối logo nổi, xếp theo nhóm trên một vòng cung
// Dữ liệu: data/services.json · Logo: logos/svg/<id>.svg (sinh bằng tools/make_logos.mjs)
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const R = 7.5;               // bán kính vòng cung
const STEP = 1.2;            // khoảng cách giữa 2 cột khối
const GAP = 0.8;             // khoảng trống giữa 2 nhóm
const ROWS = [2.05, 0.8];    // độ cao 2 hàng
const TILE = 1;              // cạnh khối

const data = await (await fetch('./data/services.json')).json();
const groups = Object.fromEntries(data.groups.map((g) => [g.id, g]));
const $ = (s) => document.querySelector(s);

// ===== Cảnh =====
const host = $('#scene');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0f17);
scene.fog = new THREE.Fog(0x0b0f17, 12, 32);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
const key = new THREE.DirectionalLight(0xffffff, 1.2); key.position.set(2, 6, 5); scene.add(key);

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 3; controls.maxDistance = 24;
controls.minPolarAngle = 1.05; controls.maxPolarAngle = 1.75;
controls.minAzimuthAngle = -0.9; controls.maxAzimuthAngle = 0.9;
const HOME = { pos: new THREE.Vector3(0, 2.3, 7.2), target: new THREE.Vector3(0, 1.3, -R + 2) };

// Sàn: lưới tròn mờ + vầng sáng dưới vòng cung
const grid = new THREE.PolarGridHelper(R + 3, 24, 10, 96, 0x1f2a3d, 0x161e2c);
grid.position.y = 0; scene.add(grid);
const halo = new THREE.Mesh(new THREE.RingGeometry(R - 0.9, R + 0.9, 128, 1, Math.PI * 0.5 - 1.3, 2.6),
  new THREE.MeshBasicMaterial({ color: 0x2b5dbb, transparent: true, opacity: 0.12, side: THREE.DoubleSide }));
halo.rotation.x = -Math.PI / 2; halo.position.y = 0.01; scene.add(halo);

// Bụi sáng lơ lửng
const dust = new THREE.BufferGeometry();
const dp = new Float32Array(600 * 3);
for (let i = 0; i < 600; i++) {
  const a = Math.random() * Math.PI * 2, r = 2 + Math.random() * 14;
  dp.set([Math.sin(a) * r, Math.random() * 6, -Math.cos(a) * r], i * 3);
}
dust.setAttribute('position', new THREE.BufferAttribute(dp, 3));
scene.add(new THREE.Points(dust, new THREE.PointsMaterial({ color: 0x8fb4ff, size: 0.03, transparent: true, opacity: 0.6 })));

// ===== Khối logo =====
// Hình vuông bo góc, bán kính góc khớp logo SVG (rx 56 trên khung 240)
function roundedSquare(s, r) {
  const h = s / 2, sh = new THREE.Shape();
  sh.moveTo(-h + r, -h); sh.lineTo(h - r, -h); sh.quadraticCurveTo(h, -h, h, -h + r);
  sh.lineTo(h, h - r); sh.quadraticCurveTo(h, h, h - r, h); sh.lineTo(-h + r, h);
  sh.quadraticCurveTo(-h, h, -h, h - r); sh.lineTo(-h, -h + r); sh.quadraticCurveTo(-h, -h, -h + r, -h);
  return sh;
}
const geo = new THREE.ExtrudeGeometry(roundedSquare(TILE, TILE * 56 / 240), {
  depth: 0.16, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 4, curveSegments: 10,
});
geo.translate(0, 0, -0.08);
// UV mặt trước/sau lấy theo toạ độ x, y: dời về 0..1 để ảnh logo phủ khít
{
  const uv = geo.attributes.uv, pos = geo.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / TILE + 0.5, pos.getY(i) / TILE + 0.5);
}

// Vẽ SVG lên canvas để làm texture; cắt bỏ lề 8px của SVG cho khớp mép khối
function logoTexture(id) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = c.height = 512;
      c.getContext('2d').drawImage(img, 8, 8, 240, 240, 0, 0, 512, 512);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      resolve(t);
    };
    img.src = `./logos/svg/${id}.svg`;
  });
}

// Xếp cột: mỗi nhóm chiếm ceil(n/2) cột, 2 hàng; giữa các nhóm có khoảng trống
const order = data.groups.map((g) => ({ g, items: data.services.filter((s) => s.group === g.id) })).filter((x) => x.items.length);
let cursor = 0;
const slots = [];
const groupCenter = {};
for (const { g, items } of order) {
  const cols = Math.ceil(items.length / 2), start = cursor;
  items.forEach((s, i) => slots.push({ s, col: start + Math.floor(i / 2) * STEP, row: i % 2 }));   // col: vị trí trên cung
  groupCenter[g.id] = start + (cols - 1) * STEP / 2;
  cursor += cols * STEP + GAP;
}
const span = cursor - GAP;
const angleOf = (col) => (col - (span - STEP) / 2) / R;   // độ dài cung -> góc
const onArc = (a, y) => new THREE.Vector3(Math.sin(a) * R, y, -Math.cos(a) * R);

const tiles = [];
await Promise.all(slots.map(async ({ s, col, row }) => {
  const g = groups[s.group];
  const face = new THREE.MeshStandardMaterial({ map: await logoTexture(s.id), roughness: 0.35, metalness: 0.1, transparent: !s.live, opacity: s.live ? 1 : 0.55 });
  const side = new THREE.MeshStandardMaterial({ color: new THREE.Color(g.color).multiplyScalar(0.55), roughness: 0.4, metalness: 0.3, transparent: !s.live, opacity: s.live ? 1 : 0.55 });
  const m = new THREE.Mesh(geo, [face, side]);
  const a = angleOf(col);
  m.userData = { s, base: onArc(a, ROWS[row]), a, phase: Math.random() * 6.28, lift: 0 };
  m.position.copy(m.userData.base);
  m.lookAt(0, ROWS[row], 0);
  scene.add(m); tiles.push(m);
}));

// Nhãn tên nhóm phía trên mỗi cụm (sprite chữ)
function textSprite(text, color) {
  const c = document.createElement('canvas'), ctx = c.getContext('2d');
  ctx.font = '600 44px system-ui,sans-serif';
  c.width = Math.ceil(ctx.measureText(text).width) + 60; c.height = 72;
  ctx.font = '600 44px system-ui,sans-serif';
  ctx.fillStyle = color; ctx.fillRect(0, 22, 16, 30);
  ctx.fillStyle = '#e8ecf3'; ctx.textBaseline = 'middle'; ctx.fillText(text, 30, 38);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false }));
  sp.scale.set(c.width / 230, c.height / 230, 1);
  return sp;
}
for (const { g } of order) {
  const sp = textSprite(g.short || g.name, g.color);
  sp.position.copy(onArc(angleOf(groupCenter[g.id]), ROWS[0] + 0.95));
  scene.add(sp);
}

// ===== Camera =====
let fly = null;   // { pos, target } đích đang bay tới
function home() {
  const portrait = host.clientWidth < host.clientHeight;
  fly = { pos: portrait ? new THREE.Vector3(0, 3.2, 15) : HOME.pos.clone(), target: HOME.target.clone() };
}
function focusGroup(id) {
  const a = angleOf(groupCenter[id]), mid = (ROWS[0] + ROWS[1]) / 2;
  const portrait = host.clientWidth < host.clientHeight;
  // Camera đứng trên đường nối tâm vòng cung với cụm; màn dọc lùi gần tâm hơn để thấy đủ 3 cột
  fly = { target: onArc(a, mid), pos: onArc(a, mid).multiplyScalar(portrait ? 0.1 : 0.3).setY(mid + 0.3) };
}
function resize() {
  const w = host.clientWidth, h = host.clientHeight;
  renderer.setSize(w, h); camera.aspect = w / h;
  camera.fov = w < h ? 62 : 45; camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();
camera.position.copy(HOME.pos).add(new THREE.Vector3(0, 1.5, 4)); controls.target.copy(HOME.target);
home();

// ===== Tương tác =====
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
let hover = null, pinned = null, activeGroup = null;
const card = $('#card');

function pick(e) {
  const r = renderer.domElement.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  return ray.intersectObjects(tiles, false)[0]?.object || null;
}
function showCard(m) {
  if (!m) { card.classList.remove('show'); return; }
  const { s } = m.userData, g = groups[s.group];
  card.innerHTML = `<div class="grp"><i style="background:${g.color}"></i>${g.name}</div>
    <h2>${s.name}</h2><p>${s.desc}</p>
    ${s.live ? `<a class="go" href="${s.url}" target="_blank" rel="noopener">Truy cập ${new URL(s.url).host} →</a>` : '<span class="soon">Sắp ra mắt</span>'}`;
  card.classList.add('show');
}
function placeCard(m) {
  if (!m || innerWidth <= 720) return;
  const p = m.position.clone().project(camera);
  let x = (p.x + 1) / 2 * innerWidth + 70, y = (1 - p.y) / 2 * innerHeight - 60;
  if (x + 310 > innerWidth) x -= 440;
  card.style.left = Math.max(12, x) + 'px'; card.style.top = Math.min(Math.max(90, y), innerHeight - 220) + 'px';
}

renderer.domElement.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  const m = pick(e);
  renderer.domElement.style.cursor = m ? 'pointer' : '';
  if (m !== hover) { hover = m; if (!pinned) showCard(m); }
});
let down = null;
renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;   // đang kéo xoay
  const m = pick(e);
  // Chuột: bấm là mở luôn. Cảm ứng: chạm lần 1 hiện thẻ, chạm lần 2 vào cùng khối mới mở
  if (m && m.userData.s.live && (e.pointerType === 'mouse' || pinned === m)) {
    window.open(m.userData.s.url, '_blank', 'noopener');
  }
  pinned = m; showCard(m);
});
controls.addEventListener('start', () => { fly = null; });

// Thanh chọn nhóm
const chips = $('#chips');
const chip = (label, color, onClick) => {
  const b = document.createElement('button');
  b.className = 'btn chip'; b.innerHTML = (color ? `<i style="background:${color}"></i>` : '') + label;
  b.onclick = () => { chips.querySelectorAll('.chip').forEach((x) => x.classList.remove('on')); b.classList.add('on'); onClick(); };
  chips.appendChild(b); return b;
};
chip('Tất cả', null, () => { activeGroup = null; home(); }).classList.add('on');
for (const { g, items } of order) chip(`${g.short || g.name} · ${items.length}`, g.color, () => { activeGroup = g.id; focusGroup(g.id); });

// Dạng danh sách
const list = $('#list');
list.innerHTML = order.map(({ g, items }) => `<h3><i style="background:${g.color}"></i>${g.name}</h3><div class="grid">${items.map((s) =>
  `<${s.live ? `a href="${s.url}" target="_blank" rel="noopener"` : 'div class="item"'}><img src="logos/svg/${s.id}.svg" alt=""><span><b>${s.name}</b><small>${s.live ? s.desc : 'Sắp ra mắt · ' + s.desc}</small></span></${s.live ? 'a' : 'div'}>`).join('')}</div>`).join('');
$('#toggleList').onclick = () => {
  const on = list.classList.toggle('show');
  $('#toggleList').textContent = on ? 'Xem dạng 3D' : 'Xem dạng danh sách';
};

// Màn dọc (điện thoại): cả vòng cung quá nhỏ, mở sẵn nhóm đầu tiên, vuốt thanh nhóm để chuyển
if (host.clientWidth < host.clientHeight) chips.children[1].click();

$('#loading').remove();

// ===== Vòng vẽ =====
const clock = new THREE.Clock();
const tmp = new THREE.Vector3();
renderer.setAnimationLoop(() => {
  const t = clock.getElapsedTime();
  if (fly) {
    camera.position.lerp(fly.pos, 0.05); controls.target.lerp(fly.target, 0.05);
    if (camera.position.distanceTo(fly.pos) < 0.01) fly = null;
  }
  for (const m of tiles) {
    const u = m.userData, focus = m === hover || m === pinned;
    u.lift += ((focus ? 1 : 0) - u.lift) * 0.15;
    const dim = activeGroup && u.s.group !== activeGroup;
    // Nhô về phía tâm (phía người xem) khi được chọn, các khối khác nhấp nhô nhẹ
    tmp.copy(u.base).multiplyScalar(1 - 0.06 * u.lift);
    tmp.y += Math.sin(t * 1.2 + u.phase) * 0.04 * (1 - u.lift);
    m.position.copy(tmp);
    m.rotation.z = Math.sin(t * 0.8 + u.phase) * 0.03 * (1 - u.lift);
    const k = 1 + 0.1 * u.lift; m.scale.set(k, k, k);
    for (const mat of m.material) mat.opacity = (u.s.live ? 1 : 0.55) * (dim ? 0.25 : 1);
    for (const mat of m.material) mat.transparent = !u.s.live || dim;
  }
  placeCard(pinned || hover);
  controls.update();
  renderer.render(scene, camera);
});
