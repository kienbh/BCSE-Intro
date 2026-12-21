'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/**
 * BCSE 3D services — mâm xoay elip, nhúng trong layout SV08.
 * Mỗi cổng là một mô hình 3D; kéo để xoay, cuộn/nút để phóng to, chip lọc theo cụm.
 */

type Group = { id: string; short: string; color: string };
type Service = { id: string; group: string; name: string; desc: string; url: string };

const GROUPS: Group[] = [
  { id: 'learn', short: 'Học tập', color: '#2dd4bf' },
  { id: 'research', short: 'Nghiên cứu', color: '#60a5fa' },
  { id: 'career', short: 'Nghề nghiệp', color: '#a78bfa' },
  { id: 'lab', short: 'Lab', color: '#fb923c' },
  { id: 'life', short: 'Cộng đồng', color: '#f472b6' },
];
const SERVICES: Service[] = [
  { id: 'compass', group: 'learn', name: 'BCSE Compass', desc: 'La bàn học tập — tiến độ, định hướng.', url: 'https://sv02.bcse-vju.com' },
  { id: 'books', group: 'learn', name: 'Tủ sách BCSE', desc: 'Tra giáo trình, mượn & trao tay.', url: 'https://sv01.bcse-vju.com' },
  { id: 'tracker', group: 'learn', name: 'BCSE Tracker', desc: 'Rà soát tín chỉ, cảnh báo tốt nghiệp.', url: 'https://sv18.bcse-vju.com' },
  { id: 'arena', group: 'learn', name: 'Code Arena', desc: 'Luyện lập trình, chấm tự động.', url: 'https://sv12.bcse-vju.com' },
  { id: 'lambda', group: 'research', name: 'λ Lab · AIoT', desc: 'Nghiên cứu khoa học, nhóm NCKH.', url: 'https://sv03.bcse-vju.com' },
  { id: 'delta', group: 'research', name: 'Δ Lab', desc: 'Agri-robotics, drone, computer vision.', url: 'https://sv17.bcse-vju.com' },
  { id: 'codex', group: 'research', name: 'Lambda Codex', desc: 'Kho tri thức mở, khóa học chuyên môn.', url: 'https://sv16.bcse-vju.com' },
  { id: 'intern', group: 'career', name: 'Thực tập', desc: 'Kết nối doanh nghiệp, tin tuyển dụng.', url: 'https://sv09.bcse-vju.com' },
  { id: 'thesis', group: 'career', name: 'Khóa luận', desc: 'Đề tài, hội đồng, kho tham khảo.', url: 'https://sv13.bcse-vju.com' },
  { id: 'hwlab', group: 'lab', name: 'Hardware Lab', desc: 'FPGA · Jetson · RPi từ xa.', url: 'https://sv14.bcse-vju.com' },
  { id: 'lab3d', group: 'lab', name: 'In 3D & Lab', desc: 'Đặt lịch máy in 3D, laser.', url: 'https://sv10.bcse-vju.com' },
  { id: 'world', group: 'life', name: 'BCSE World', desc: 'Campus 2D, gặp gỡ senpai.', url: 'https://sv15.bcse-vju.com' },
  { id: 'kokoro', group: 'life', name: 'Kokoro', desc: 'Thư giãn, hít thở, dễ ngủ.', url: 'https://sv06.bcse-vju.com' },
  { id: 'frontdoor', group: 'life', name: 'Cổng chung', desc: 'Tổng quan chương trình & dịch vụ.', url: 'https://sv08.bcse-vju.com' },
];
const AVAILABLE = new Set(['sv01', 'sv02', 'sv03', 'sv06', 'sv08', 'sv09', 'sv10', 'sv12', 'sv13', 'sv14', 'sv15', 'sv16', 'sv17', 'sv18', 'sv19']);

const RX = 7.2, RZ = 3.6, MODEL_SIZE = 1.15;
const N = SERVICES.length, SEG = (Math.PI * 2) / N;
const portOf = (url: string) => url.match(/sv(\d{2})/)?.[0] ?? null;
const groups = Object.fromEntries(GROUPS.map((g) => [g.id, g]));

type NodeData = {
  s: Service; g: Group; i: number; port: string | null; baseAngle: number;
  phase: number; spin: number; ring: THREE.Mesh; model: THREE.Object3D;
  placeholder: THREE.Mesh; front: number; fadeIn?: number; dim: number;
};

export default function Galaxy3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null); // nhóm đang lọc
  const [front, setFront] = useState<Service | null>(null);   // cổng đang ở trước
  // cầu nối React → scene (cập nhật khi state đổi)
  const ctrl = useRef<{ setGroup: (id: string | null) => void; zoomBy: (d: number) => void } | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x04060e, 16, 40);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    const keyL = new THREE.DirectionalLight(0xffffff, 1.7); keyL.position.set(2, 7, 7); scene.add(keyL);
    const rimL = new THREE.DirectionalLight(0x4fd1c5, 0.8); rimL.position.set(-4, 3, -4); scene.add(rimL);
    scene.add(new THREE.AmbientLight(0x3a4668, 0.55));

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    const CAM = new THREE.Vector3(0, 4.2, 10.5);
    const LOOK = new THREE.Vector3(0, 0.3, 0);

    // sàn đĩa elip
    const disc = new THREE.Mesh(new THREE.CircleGeometry(1, 96),
      new THREE.MeshBasicMaterial({ color: 0x0e2230, transparent: true, opacity: 0.32, side: THREE.DoubleSide }));
    disc.rotation.x = -Math.PI / 2; disc.scale.set(RX + 1.4, RZ + 1.4, 1); disc.position.y = -0.9; scene.add(disc);
    const ringLine = new THREE.Mesh(new THREE.RingGeometry(0.985, 1, 128),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.32, side: THREE.DoubleSide }));
    ringLine.rotation.x = -Math.PI / 2; ringLine.scale.set(RX, RZ, 1); ringLine.position.y = -0.88; scene.add(ringLine);

    // ===== NỀN DẢI NGÂN HÀ =====
    // (a) Nebula vẽ bằng canvas → texture, ốp lên panel nền xa (trôi rất chậm)
    const makeNebula = () => {
      const S = 1280;
      const c = document.createElement('canvas'); c.width = c.height = S;
      const g = c.getContext('2d')!;
      g.fillStyle = '#04060e'; g.fillRect(0, 0, S, S);
      g.globalCompositeOperation = 'screen'; // cộng sáng → mây rực hơn
      // các vệt mây màu ĐẬM, to, chồng lớp — teal / tím / lam / hồng
      const clouds: [number, number, number, string][] = [
        [380, 420, 560, 'rgba(45,212,191,0.55)'],
        [900, 360, 600, 'rgba(124,92,255,0.50)'],
        [640, 840, 640, 'rgba(56,120,220,0.45)'],
        [250, 940, 420, 'rgba(232,182,76,0.22)'],
        [1040, 920, 460, 'rgba(244,114,182,0.30)'],
        [640, 560, 760, 'rgba(45,120,160,0.30)'],
      ];
      for (const [x, y, r, col] of clouds) {
        const rad = g.createRadialGradient(x, y, 0, x, y, r);
        rad.addColorStop(0, col); rad.addColorStop(0.5, col.replace(/[\d.]+\)$/, '0.12)')); rad.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = rad; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
      // DẢI NGÂN HÀ: vệt sáng dày chéo qua khung
      g.save();
      g.translate(S / 2, S / 2); g.rotate(-0.5); g.translate(-S / 2, -S / 2);
      const band = g.createLinearGradient(0, S * 0.42, 0, S * 0.58);
      band.addColorStop(0, 'rgba(0,0,0,0)'); band.addColorStop(0.5, 'rgba(180,200,255,0.18)'); band.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = band; g.fillRect(-S * 0.3, S * 0.42, S * 1.6, S * 0.16);
      // sao dày đặc trong dải
      g.fillStyle = 'rgba(255,255,255,1)';
      for (let i = 0; i < 1400; i++) {
        const x = Math.random() * S * 1.6 - S * 0.3;
        const y = S * 0.5 + (Math.random() - 0.5) * S * 0.14 * (Math.random());
        g.globalAlpha = 0.4 + Math.random() * 0.6;
        g.beginPath(); g.arc(x, y, Math.random() * 1.1, 0, Math.PI * 2); g.fill();
      }
      g.restore();
      g.globalCompositeOperation = 'source-over';
      // sao rải toàn khung + vài sao lớn có quầng
      for (let i = 0; i < 900; i++) {
        const x = Math.random() * S, y = Math.random() * S, r = Math.random() * 1.2;
        g.globalAlpha = 0.3 + Math.random() * 0.6; g.fillStyle = 'rgba(255,255,255,1)';
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
      for (let i = 0; i < 40; i++) {
        const x = Math.random() * S, y = Math.random() * S, r = 2 + Math.random() * 2;
        const halo = g.createRadialGradient(x, y, 0, x, y, r * 4);
        halo.addColorStop(0, 'rgba(255,255,255,0.9)'); halo.addColorStop(1, 'rgba(255,255,255,0)');
        g.globalAlpha = 1; g.fillStyle = halo; g.beginPath(); g.arc(x, y, r * 4, 0, Math.PI * 2); g.fill();
      }
      g.globalAlpha = 1;
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };
    const nebulaTex = makeNebula();
    const nebula = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 62),
      new THREE.MeshBasicMaterial({ map: nebulaTex, transparent: true, opacity: 0.92, depthWrite: false, depthTest: false }),
    );
    nebula.position.set(0, 2, -24); nebula.renderOrder = -10; scene.add(nebula);

    // (b) 3 lớp sao parallax (gần/giữa/xa) — trôi tốc độ khác nhau tạo chiều sâu
    const starLayers: { pts: THREE.Points; speed: number }[] = [];
    const mkStars = (count: number, spread: number, size: number, color: number, op: number, speed: number) => {
      const geo = new THREE.BufferGeometry();
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        arr[i * 3] = (Math.random() - 0.5) * spread;
        arr[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.6 + 2;
        arr[i * 3 + 2] = -6 - Math.random() * 30;
      }
      geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: op, depthWrite: false, sizeAttenuation: true }));
      scene.add(pts); starLayers.push({ pts, speed });
      return pts;
    };
    mkStars(400, 60, 0.07, 0xffffff, 0.9, 0.012);   // gần, to, sáng
    mkStars(600, 80, 0.045, 0xbfe8ff, 0.7, 0.006);  // giữa, lam nhạt
    mkStars(900, 100, 0.03, 0x8fa0d0, 0.5, 0.003);  // xa, mờ

    // (c) bụi sáng quanh mâm (giữ chút không khí sát đĩa)
    const dust = new THREE.BufferGeometry();
    const dp = new Float32Array(400 * 3);
    for (let i = 0; i < 400; i++) {
      const a = Math.random() * Math.PI * 2, r = 2 + Math.random() * 13;
      dp.set([Math.sin(a) * r, Math.random() * 7 - 1, -Math.cos(a) * r], i * 3);
    }
    dust.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    scene.add(new THREE.Points(dust, new THREE.PointsMaterial({ color: 0x8fe8dd, size: 0.03, transparent: true, opacity: 0.4, depthWrite: false })));

    const loader = new GLTFLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const normalize = (s3d: THREE.Object3D) => {
      const box = new THREE.Box3().setFromObject(s3d);
      const size = new THREE.Vector3(); box.getSize(size);
      const center = new THREE.Vector3(); box.getCenter(center);
      const scale = MODEL_SIZE / Math.max(size.x, size.y, size.z);
      s3d.position.sub(center);
      s3d.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh && m.material) {
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          for (const mat of mats as THREE.MeshStandardMaterial[]) {
            for (const k of ['map', 'emissiveMap', 'roughnessMap', 'metalnessMap', 'normalMap'] as const) {
              const tex = mat[k] as THREE.Texture | null;
              if (tex) { tex.anisotropy = maxAniso; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true; }
            }
          }
        }
      });
      const wrap = new THREE.Group(); wrap.add(s3d); wrap.scale.setScalar(scale);
      return wrap;
    };

    const phGeo = new THREE.IcosahedronGeometry(MODEL_SIZE * 0.42, 0);
    const ringGeo = new THREE.RingGeometry(0.6, 0.7, 48);
    const nodes: THREE.Group[] = [];
    SERVICES.forEach((s, i) => {
      const g = groups[s.group];
      const holder = new THREE.Group();
      const ph = new THREE.Mesh(phGeo, new THREE.MeshStandardMaterial({ color: g.color, roughness: 0.3, metalness: 0.4, transparent: true, opacity: 0.9, flatShading: true }));
      holder.add(ph);
      const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: g.color, transparent: true, opacity: 0, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = -0.78; holder.add(ring);
      const data: NodeData = { s, g, i, port: portOf(s.url), baseAngle: i * SEG, phase: Math.random() * 6.28, spin: 0.3 + Math.random() * 0.2, ring, model: ph, placeholder: ph, front: 0, dim: 0 };
      holder.userData = data;
      scene.add(holder); nodes.push(holder);
    });

    // nạp model thật ở nền
    const applyModel = (holder: THREE.Group, protoWrap: THREE.Group) => {
      const u = holder.userData as NodeData;
      const real = protoWrap.clone(true);
      real.traverse((o) => { const m = o as THREE.Mesh; if (m.material) { m.material = (m.material as THREE.Material).clone(); (m.material as THREE.Material).transparent = true; (m.material as THREE.MeshStandardMaterial).opacity = 0; } });
      holder.remove(u.placeholder); (u.placeholder.material as THREE.Material).dispose();
      holder.add(real); u.model = real; u.fadeIn = 0;
    };
    const ports = Array.from(new Set(nodes.map((n) => (n.userData as NodeData).port).filter((p): p is string => !!p && AVAILABLE.has(p))));
    ports.forEach((p) => {
      loader.loadAsync(`/services-3d/models/${p}.glb`).then((gltf) => {
        const wrap = normalize(gltf.scene);
        nodes.filter((n) => (n.userData as NodeData).port === p).forEach((n) => applyModel(n as THREE.Group, wrap));
      }).catch((e) => console.error('GLB load failed', p, e));
    });

    // ===== state xoay/zoom =====
    let dialAngle = 0, velocity = 0, snap = true;
    let zoom = 1, zoomTarget = 1;              // 1 = mặc định; nhỏ hơn = gần hơn
    let activeGroup: string | null = null;
    const normA = (a: number) => { a %= Math.PI * 2; if (a > Math.PI) a -= Math.PI * 2; if (a < -Math.PI) a += Math.PI * 2; return a; };
    const frontIdx = () => {
      let best = 0, bd = 1e9;
      for (const n of nodes) { const d = Math.abs(normA((n.userData as NodeData).baseAngle + dialAngle)); if (d < bd) { bd = d; best = (n.userData as NodeData).i; } }
      return best;
    };
    let targetIdx: number | null = null;

    // cầu nối cho React
    ctrl.current = {
      setGroup: (id) => {
        activeGroup = id;
        if (id) { const f = nodes.find((n) => (n.userData as NodeData).s.group === id); if (f) { targetIdx = (f.userData as NodeData).i; snap = true; velocity = 0; } }
      },
      zoomBy: (d) => { zoomTarget = Math.min(1.25, Math.max(0.5, zoomTarget + d)); },
    };

    // ===== tương tác =====
    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
    let dragging = false, down: [number, number] | null = null, moved = false, lastX = 0;
    const el = renderer.domElement;
    const pick = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ptr, camera);
      const hit = ray.intersectObjects(nodes, true)[0];
      if (!hit) return null;
      let o: THREE.Object3D | null = hit.object;
      while (o && !(o.userData as NodeData).s) o = o.parent;
      return o;
    };
    const onDown = (e: PointerEvent) => { down = [e.clientX, e.clientY]; lastX = e.clientX; dragging = true; moved = false; snap = false; velocity = 0; targetIdx = null; el.setPointerCapture?.(e.pointerId); };
    const onMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX; lastX = e.clientX;
        if (down && Math.abs(e.clientX - down[0]) > 4) moved = true;
        dialAngle += dx * 0.006; velocity = dx * 0.006; return;
      }
      el.style.cursor = pick(e) ? 'pointer' : 'grab';
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      const m = !moved ? pick(e) : null;
      if (m) {
        const fi = frontIdx();
        if ((m.userData as NodeData).i === fi) window.open((m.userData as NodeData).s.url, '_blank', 'noopener');
        else { targetIdx = (m.userData as NodeData).i; snap = true; velocity = 0; }
      } else snap = true;
      down = null;
    };
    const onWheel = (e: WheelEvent) => { e.preventDefault(); zoomTarget = Math.min(1.25, Math.max(0.5, zoomTarget + Math.sign(e.deltaY) * 0.08)); };
    const onLeave = () => { dragging = false; snap = true; };
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('wheel', onWheel, { passive: false });
    el.style.cursor = 'grab';

    // ===== resize =====
    const resize = () => {
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h); camera.aspect = w / h;
      camera.fov = w < h ? 56 : 42; camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize); ro.observe(mount); resize();

    // ===== vòng vẽ =====
    const clock = new THREE.Clock();
    let lastFront = -1;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();

      // zoom mượt → dời camera trên đường CAM
      zoom += (zoomTarget - zoom) * 0.12;
      camera.position.copy(CAM).multiplyScalar(zoom);
      camera.lookAt(LOOK);

      // nền ngân hà: sao parallax trôi ngang (wrap), nebula xoay rất chậm
      for (const L of starLayers) {
        const pos = L.pts.geometry.attributes.position as THREE.BufferAttribute;
        const arr = pos.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
          arr[i] -= L.speed;
          if (arr[i] < -50) arr[i] += 100;   // wrap vòng
        }
        pos.needsUpdate = true;
      }
      nebula.rotation.z = t * 0.006;
      nebula.position.x = Math.sin(t * 0.04) * 1.5;

      if (dragging) {
        // kéo: dialAngle đã cập nhật
      } else if (targetIdx !== null) {
        const tgt = -nodes[targetIdx].userData.baseAngle;
        dialAngle += normA(tgt - dialAngle) * 0.14;
        if (Math.abs(normA(tgt - dialAngle)) < 0.002) targetIdx = null;
      } else if (snap && Math.abs(velocity) < 0.0015) {
        const fi = frontIdx();
        dialAngle += normA(-nodes[fi].userData.baseAngle - dialAngle) * 0.12;
      } else {
        dialAngle += velocity; velocity *= 0.92;
        if (Math.abs(velocity) < 0.0015) velocity = 0;
      }

      const fi = frontIdx();
      for (const n of nodes) {
        const u = n.userData as NodeData;
        const ang = u.baseAngle + dialAngle;
        const x = Math.sin(ang) * RX, z = -Math.cos(ang) * RZ;
        const f = (Math.cos(ang) + 1) / 2;
        u.front += (f - u.front) * 0.2;
        // lọc nhóm: cổng ngoài nhóm mờ + co
        const wantDim = activeGroup && u.s.group !== activeGroup ? 1 : 0;
        u.dim += (wantDim - u.dim) * 0.15;

        const lift = 0.35 + 0.9 * u.front;
        n.position.set(x, lift + Math.sin(t * 0.9 + u.phase) * 0.05, z);

        const SWING = 0.26, amp = SWING * (0.35 + 0.65 * u.front);
        u.model.rotation.y = Math.sin(t * 0.8 + u.phase) * amp;
        u.model.rotation.x = Math.sin(t * 0.55 + u.phase * 1.3) * 0.05;

        const isFront = u.i === fi;
        const scale = (0.55 + 0.85 * u.front) * (isFront ? 1.08 : 1) * (1 - 0.35 * u.dim);
        n.scale.setScalar(scale);
        (u.ring.material as THREE.MeshBasicMaterial).opacity = (0.15 + 0.5 * u.front * (isFront ? 1.3 : 1)) * (1 - 0.7 * u.dim);

        if (u.fadeIn !== undefined && u.fadeIn < 1) u.fadeIn = Math.min(1, u.fadeIn + 0.06);
        const appear = u.fadeIn === undefined ? 1 : u.fadeIn;
        const op = (0.28 + 0.72 * u.front) * appear * (1 - 0.72 * u.dim);
        u.model.traverse((o) => { const m = o as THREE.Mesh; if (m.material && 'opacity' in (m.material as THREE.Material)) { (m.material as THREE.Material).transparent = true; (m.material as THREE.MeshStandardMaterial).opacity = op; } });
      }

      if (fi !== lastFront) { lastFront = fi; setFront((nodes[fi].userData as NodeData).s); }
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('wheel', onWheel);
      renderer.dispose();
      if (el.parentNode) el.parentNode.removeChild(el);
    };
  }, []);

  const pickGroup = (id: string | null) => { setActive(id); ctrl.current?.setGroup(id); };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-line/10 bg-[#04060e]"
         style={{ height: 'min(72vh, 680px)' }}>
      {/* canvas */}
      <div ref={mountRef} className="absolute inset-0" />

      {/* nút zoom */}
      <div className="absolute right-3 top-3 z-10 flex flex-col gap-1.5">
        <button onClick={() => ctrl.current?.zoomBy(-0.12)} aria-label="Phóng to"
          className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-black/40 text-lg font-bold text-white backdrop-blur hover:border-teal-400/60">+</button>
        <button onClick={() => ctrl.current?.zoomBy(0.12)} aria-label="Thu nhỏ"
          className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-black/40 text-lg font-bold text-white backdrop-blur hover:border-teal-400/60">−</button>
      </div>

      {/* nhãn tên cổng ở trước */}
      {front && (
        <div className="pointer-events-none absolute left-1/2 top-4 z-10 -translate-x-1/2">
          <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/15 bg-black/55 py-2 pl-4 pr-2 backdrop-blur">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: groups[front.group].color }} />
            <span className="text-sm font-semibold text-white">{front.name}</span>
            <a href={front.url} target="_blank" rel="noopener noreferrer"
              className="rounded-full bg-gradient-to-r from-teal-400 to-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:brightness-110">
              Vào cổng →
            </a>
          </div>
        </div>
      )}

      {/* chip lọc nhóm */}
      <div className="absolute bottom-3 left-1/2 z-10 flex max-w-[calc(100%-24px)] -translate-x-1/2 flex-wrap justify-center gap-2 overflow-x-auto">
        <GroupChip label="Tất cả" on={active === null} onClick={() => pickGroup(null)} />
        {GROUPS.map((g) => (
          <GroupChip key={g.id} label={`${g.short} · ${SERVICES.filter((s) => s.group === g.id).length}`}
            color={g.color} on={active === g.id} onClick={() => pickGroup(g.id)} />
        ))}
      </div>

      {/* gợi ý thao tác */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-10 hidden text-xs text-white/55 md:block">
        Kéo để xoay · cuộn/nút +− để phóng · bấm cổng giữa để vào
      </div>
    </div>
  );
}

function GroupChip({ label, color, on, onClick }: { label: string; color?: string; on: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur transition ${
        on ? 'border-white bg-white/15 text-white' : 'border-white/15 bg-black/40 text-white/75 hover:text-white'
      }`}>
      {color && <i className="h-2 w-2 rounded-sm" style={{ background: color }} />}
      {label}
    </button>
  );
}
