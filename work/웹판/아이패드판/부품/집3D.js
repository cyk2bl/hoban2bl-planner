/* ---- 3D 실사판 (시험판) 1: 재질 ----
   멈춰 있을 때 해·하늘빛 방향을 조금씩 바꿔 가며 여러 장을 겹쳐 진짜처럼 부드러운 그림자를 만든다.
   집 안 창·문·주방·욕실 자리는 FX3D (fixtures3d.py) 에서 온다. */
const PX = 0.0178; // 평면 그림 1px = 17.8mm
const PHONE3 = matchMedia('(pointer:coarse)').matches || innerWidth < 760;
const Q3 = { frames: PHONE3 ? 64 : 160, dpr: PHONE3 ? 1.5 : 2, sunMap: PHONE3 ? 2048 : 4096, skyMap: PHONE3 ? 1024 : 2048, sun: 4.2, sky: 2.7, hemi: .2, exp: .84 };
let showTrees = true, showVar = true;
const rng3 = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const M = v => v / 1000; // mm -> m

/* 재질 그림: 한 번만 그려서 돌려 씀. size = 그림 한 장이 덮는 실제 크기 [가로 m, 세로 m] */
const TX3 = {};
function tex3(key, w, h, size, draw, o) {
  if (TX3[key]) return TX3[key];
  const T = THREE, c = document.createElement('canvas'); c.width = w; c.height = h;
  let seed = 7; for (const ch of key) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  draw(c.getContext('2d'), w, h, rng3(seed));
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = (o && o.clamp) ? T.ClampToEdgeWrapping : T.RepeatWrapping;
  if (!(o && o.data)) t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8; if (size) t.repeat.set(1 / size[0], 1 / size[1]);
  return TX3[key] = t;
}
function drawPlanks(tone, bump) { // 마루: 줄마다 이음매가 어긋나고, 그림 끝이 이어지게
  return (x, w, h) => {
    const rows = 8, rh = h / rows, len = w / 2, base = tone ? [222, 212, 197] : [196, 176, 153], seam = bump ? '#303030' : 'rgba(70,50,34,.42)', sw = bump ? 2.5 : 1.6;
    for (let j = 0; j < rows; j++) {
      const off = (j * 0.37 % 1) * len;
      for (let i = -1; i < 3; i++) {
        const id = (i + 2) % 2, rr = rng3(j * 91 + id * 17 + 3), px0 = off + i * len, k = bump ? 1 : 0.92 + rr() * 0.14, warm = bump ? 0 : (rr() - .5) * 9;
        x.save(); x.beginPath(); x.rect(px0, j * rh, len, rh); x.clip();
        x.fillStyle = bump ? '#c8c8c8' : `rgb(${base[0] * k + warm},${base[1] * k},${base[2] * k - warm})`; x.fillRect(px0, j * rh, len, rh);
        for (let n = 0; n < 46; n++) {
          const y = j * rh + rr() * rh, a = rr() * 3.5, ph = rr() * 6, f = .004 + rr() * .006;
          x.strokeStyle = bump ? `rgba(0,0,0,${.04 + rr() * .06})` : rr() < .7 ? `rgba(92,66,42,${.03 + rr() * .075})` : `rgba(255,246,230,${.05 + rr() * .1})`; x.lineWidth = .6 + rr() * 1.8;
          x.beginPath(); for (let q = 0; q <= len; q += 32) x.lineTo(px0 + q, y + Math.sin(q * f + ph) * a); x.stroke();
        }
        x.restore(); x.fillStyle = seam; x.fillRect(px0, j * rh, sw, rh);
      }
      x.fillStyle = seam; x.fillRect(0, j * rh, w, sw);
    }
  };
}
const drawTile = (n, col, line, vary) => (x, w, h, r) => {
  const s = w / n, lw = Math.max(2, w * .006);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = 1 - vary / 2 + r() * vary; x.fillStyle = `rgb(${col.map(v => v * k | 0)})`; x.fillRect(i * s, j * s, s, s);
    for (let q = 0; q < 260; q++) { x.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${r() * .05})`; x.fillRect(i * s + r() * s, j * s + r() * s, 1 + r() * 7, 1 + r() * 4); }
  }
  x.fillStyle = line; for (let i = 0; i <= n; i++) { x.fillRect(i * s - lw / 2, 0, lw, h); x.fillRect(0, i * s - lw / 2, w, lw); }
};
const drawMarble = (col, vein, line) => (x, w, h, r) => {
  x.fillStyle = `rgb(${col})`; x.fillRect(0, 0, w, h);
  for (let n = 0; n < 26; n++) { let a = r() * w, b = r() * h, d = r() * 6.3; x.strokeStyle = `rgba(${vein},${.05 + r() * .16})`; x.lineWidth = .8 + r() * 3.5; x.beginPath(); x.moveTo(a, b); for (let q = 0; q < 22; q++) { d += (r() - .5) * .8; a += Math.cos(d) * 18; b += Math.sin(d) * 18; x.lineTo(a, b); } x.stroke(); }
  if (line) { x.fillStyle = line; x.fillRect(0, 0, w, 3); x.fillRect(0, 0, 3, h); }
};
const drawSpeck = (col, n, cols, smax) => (x, w, h, r) => { x.fillStyle = `rgb(${col})`; x.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { x.fillStyle = cols[r() * cols.length | 0]; const s = .8 + r() * smax; x.beginPath(); x.ellipse(r() * w, r() * h, s, s * (.5 + r() * .5), r() * 3, 0, 7); x.fill(); } };
const drawGrain = (x, w, h, r) => { // 가구 나무결: 흰 바탕이라 가구 색이 그대로 곱해짐
  x.fillStyle = '#f2efeb'; x.fillRect(0, 0, w, h);
  for (let n = 0; n < 260; n++) { const y = r() * h, a = 1 + r() * 5, f = 6.283 / w * (1 + (r() * 3 | 0)), ph = r() * 6; x.strokeStyle = r() < .72 ? `rgba(70,45,25,${.03 + r() * .1})` : `rgba(255,255,255,${.1 + r() * .25})`; x.lineWidth = .5 + r() * 2; x.beginPath(); for (let q = 0; q <= w; q += 16) x.lineTo(q, y + Math.sin(q * f + ph) * a); x.stroke(); }
};
const drawWeave = (x, w, h, r) => { x.fillStyle = '#e9e9e9'; x.fillRect(0, 0, w, h); const s = w / 32; for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) { const k = (i + j) % 2, v = 205 + r() * 50 | 0; x.fillStyle = `rgb(${v},${v},${v})`; if (k) x.fillRect(i * s + 1, j * s, s - 2, s); else x.fillRect(i * s, j * s + 1, s, s - 2); } };
const drawGrass = (x, w, h, r) => { x.fillStyle = '#7f9160'; x.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const g = r(), a = r() * w, b = r() * h; x.strokeStyle = `rgba(${90 + g * 85 | 0},${112 + g * 70 | 0},${58 + g * 44 | 0},.55)`; x.lineWidth = 1 + r(); x.beginPath(); x.moveTo(a, b); x.lineTo(a + (r() - .5) * 8, b - 3 - r() * 8); x.stroke(); } };

/* ---- 3D 실사판 2: 잎 그림과 재질 목록 ---- */
function leafShape(x, px0, py, L, W, ang, col) {
  x.save(); x.translate(px0, py); x.rotate(ang); x.fillStyle = col; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(L * .3, -W, L * .75, -W * .8, L, 0); x.bezierCurveTo(L * .75, W * .8, L * .3, W, 0, 0); x.fill();
  x.strokeStyle = 'rgba(255,255,220,.28)'; x.lineWidth = Math.max(1, W * .1); x.beginPath(); x.moveTo(0, 0); x.lineTo(L * .92, 0); x.stroke(); x.restore();
}
const g3 = (r, lo) => { const v = (lo || 150) + r() * 95 | 0; return `rgb(${v * .93 | 0},${v},${v * .86 | 0})`; };
const LEAF = {
  // 잎다발
  broad: (x, w, h, r) => {
    x.strokeStyle = '#8b8468'; x.lineWidth = 4; x.beginPath(); x.moveTo(w / 2, h * .97); x.lineTo(w / 2, h * .2); x.stroke();
    for (let i = 0; i < 17; i++) { const t = i / 16, a = -Math.PI / 2 + (i % 2 ? 1 : -1) * (1.15 - t * .9) + (r() - .5) * .35; leafShape(x, w / 2, h * (.92 - t * .66), w * (.3 + r() * .13), w * .085, a, g3(r)); }
  },
  small: (x, w, h, r) => {
    for (let k = 0; k < 3; k++) {
      const bx = w * (.2 + k * .3); x.strokeStyle = '#a29b82'; x.lineWidth = 3; x.beginPath(); x.moveTo(w / 2, h); x.lineTo(bx, h * .12); x.stroke();
      for (let i = 0; i < 15; i++) { const t = i / 14, a = -Math.PI / 2 + (i % 2 ? 1 : -1) * (.9 - t * .5); leafShape(x, w / 2 + (bx - w / 2) * t, h * (1 - t * .86), w * .17, w * .03, a, g3(r, 165)); }
    }
  },
  needle: (x, w, h, r) => {
    x.strokeStyle = '#7b6b52'; x.lineWidth = 6; x.beginPath(); x.moveTo(w / 2, h); x.lineTo(w / 2, h * .05); x.stroke();
    for (let k = 0; k < 9; k++) for (const s of [-1, 1]) {
      const by = h * (.95 - k * .095), ex = w / 2 + s * w * (.44 - k * .034), ey = by - h * .13; x.strokeStyle = '#7b6b52'; x.lineWidth = 3; x.beginPath(); x.moveTo(w / 2, by); x.lineTo(ex, ey); x.stroke();
      for (let i = 0; i < 20; i++) { const t = i / 20, a = w / 2 + (ex - w / 2) * t, b = by + (ey - by) * t; x.strokeStyle = g3(r, 140); x.lineWidth = 2.6; for (const q of [-1, 1]) { x.beginPath(); x.moveTo(a, b); x.lineTo(a + s * 9, b + q * 15 - 3); x.stroke(); } }
    }
  },
  shrub: (x, w, h, r) => { for (let i = 0; i < 46; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * w * .33; leafShape(x, w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, w * .15, w * .05, a + (r() - .5), g3(r, 140)); } },
  flower: (x, w, h, r) => {
    for (let i = 0; i < 16; i++) {
      const cx = w * (.14 + r() * .72), cy = h * (.14 + r() * .72), s = w * .07; x.fillStyle = `rgb(255,${236 + r() * 19 | 0},${232 + r() * 20 | 0})`;
      for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + Math.cos(k * 1.2566) * s * .7, cy + Math.sin(k * 1.2566) * s * .7, s * .62, s * .46, k * 1.2566, 0, 7); x.fill(); }
      x.fillStyle = '#e8c14e'; x.beginPath(); x.arc(cx, cy, s * .3, 0, 7); x.fill();
    }
  },
  // 잎 한 장 (그림 아래 = 줄기 쪽)
  ficus: (x, w, h) => {
    x.fillStyle = '#d2e0c0'; x.beginPath(); x.moveTo(w / 2, h); x.bezierCurveTo(w * .28, h * .82, w * .3, h * .62, w * .12, h * .42); x.bezierCurveTo(-w * .06, h * .1, w * .3, 0, w / 2, h * .02); x.bezierCurveTo(w * .7, 0, w * 1.06, h * .1, w * .88, h * .42); x.bezierCurveTo(w * .7, h * .62, w * .72, h * .82, w / 2, h); x.fill();
    x.strokeStyle = 'rgba(250,255,225,.6)'; x.lineWidth = w * .018; x.beginPath(); x.moveTo(w / 2, h); x.lineTo(w / 2, h * .06); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { x.moveTo(w / 2, h * (.86 - i * .13)); x.quadraticCurveTo(w * (.5 + s * .16), h * (.8 - i * .13), w * (.5 + s * .22), h * (.7 - i * .12)); } x.stroke();
  },
  oval: (x, w, h) => { x.fillStyle = '#cfdcc4'; x.beginPath(); x.moveTo(w / 2, h); x.bezierCurveTo(-w * .1, h * .72, w * .02, h * .16, w / 2, 0); x.bezierCurveTo(w * .98, h * .16, w * 1.1, h * .72, w / 2, h); x.fill(); x.strokeStyle = 'rgba(250,255,225,.55)'; x.lineWidth = w * .02; x.beginPath(); x.moveTo(w / 2, h); x.lineTo(w / 2, h * .04); x.stroke(); },
  monstera: (x, w, h) => {
    x.fillStyle = '#cfdfbb'; x.beginPath(); x.moveTo(w / 2, h * .9); x.bezierCurveTo(w * .1, h * 1.08, -w * .08, h * .6, w * .1, h * .34); x.bezierCurveTo(w * .22, h * .14, w * .4, h * .1, w / 2, 0); x.bezierCurveTo(w * .6, h * .1, w * .78, h * .14, w * .9, h * .34); x.bezierCurveTo(w * 1.08, h * .6, w * .9, h * 1.08, w / 2, h * .9); x.fill();
    x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const y = h * (.2 + i * .14); x.beginPath(); x.moveTo(w * (.5 + s * .6), y - h * .06); x.lineTo(w * (.5 + s * .17), y + h * .055); x.lineTo(w * (.5 + s * .6), y); x.fill(); }
    x.globalCompositeOperation = 'source-over'; x.strokeStyle = 'rgba(248,255,225,.6)'; x.lineWidth = w * .014; x.beginPath(); x.moveTo(w / 2, h * .92); x.lineTo(w / 2, h * .05); x.stroke();
  },
  palm: (x, w, h, r) => { x.strokeStyle = '#d9dba0'; x.lineWidth = w * .025; x.beginPath(); x.moveTo(w / 2, h); x.lineTo(w / 2, h * .04); x.stroke(); for (let i = 0; i < 26; i++) for (const s of [-1, 1]) { const t = i / 25, L = w * .5 * Math.sin(Math.PI * (.16 + t * .8)); leafShape(x, w / 2, h * (.9 - t * .8), L * 1.1, w * .035, s > 0 ? -.75 : Math.PI + .75, g3(r, 165)); } },
  blade: (x, w, h, r) => {
    x.save(); x.beginPath(); x.moveTo(w * .22, h); x.bezierCurveTo(0, h * .6, w * .1, h * .2, w / 2, 0); x.bezierCurveTo(w * .9, h * .2, w, h * .6, w * .78, h); x.closePath(); x.clip(); x.fillStyle = '#d8d98a'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#9fb58c'; x.beginPath(); x.moveTo(w * .34, h); x.bezierCurveTo(w * .16, h * .6, w * .24, h * .22, w / 2, h * .05); x.bezierCurveTo(w * .76, h * .22, w * .84, h * .6, w * .66, h); x.fill();
    for (let i = 0; i < 26; i++) { const y = h * i / 26; x.strokeStyle = 'rgba(70,95,66,.5)'; x.lineWidth = 3 + r() * 5; x.beginPath(); x.moveTo(0, y); for (let q = 0; q <= 4; q++) x.lineTo(w * q / 4, y + (r() - .5) * 14); x.stroke(); } x.restore();
  }
};
const LEAFSIZE = { ficus: [256, 512], oval: [256, 512], palm: [256, 512], blade: [64, 512], monstera: [384, 384] };
const leafTex = k => { const s = LEAFSIZE[k] || [256, 256]; return tex3('leaf_' + k, s[0], s[1], null, LEAF[k], { clamp: 1 }); };

const MT3 = {};
function mt3(key, o) { if (MT3[key]) return MT3[key]; const m = new THREE.MeshStandardMaterial({ envMapIntensity: o.metalness ? 1 : .5, shadowSide: THREE.DoubleSide, ...o }); m.userData.keep = true; return MT3[key] = m; }
const matPaint = (c, rough) => mt3('p' + c + (rough || ''), { color: c, roughness: rough || .55 });
const matWood = c => mt3('w' + c, { color: c, roughness: .55, map: tex3('grain', 1024, 512, [1.3, .5], drawGrain) });
const matFab = c => { const m = mt3('f' + c, { color: c, roughness: 1, map: tex3('weavec', 256, 256, [.1, .1], drawWeave), bumpMap: tex3('weave', 256, 256, [.1, .1], drawWeave, { data: 1 }), bumpScale: .6 }); m.userData.soft = true; return m; };
const matLeather = c => { const m = mt3('l' + c, { color: c, roughness: .42 }); m.userData.soft = true; return m; };
const matMetal = c => mt3('m' + (c || ''), { color: c || '#c9ccd0', roughness: .24, metalness: .95 });
const matGlass = () => { const m = mt3('glass', { color: '#e4f0f2', transparent: true, opacity: .1, roughness: .04, metalness: .1, envMapIntensity: 1.5, depthWrite: false }); m.userData.noCast = true; return m; };
const matSheer = c => { const m = mt3('sheer' + (c || ''), { color: c || '#ffffff', transparent: true, opacity: .62, roughness: 1, side: THREE.DoubleSide, depthWrite: false }); m.userData.noCast = true; return m; };
const matMirror = () => mt3('mirror', { color: '#e6edf0', roughness: .05, metalness: 1, envMapIntensity: 1.1 });
const matGlow = (c, k) => mt3('g' + (c || '') + (k || 1), { color: '#fff4dc', emissive: c || '#ffdca0', emissiveIntensity: k || 1.1, roughness: .8 });
const matCer = () => mt3('cer', { color: '#fbfbf9', roughness: .12, envMapIntensity: 1.2 });
const matTop = tone => tone ? mt3('topD', { map: tex3('stoneD', 512, 512, [.9, .9], drawSpeck([98, 96, 94], 2600, ['rgba(140,138,134,.5)', 'rgba(58,56,54,.5)', 'rgba(170,168,160,.35)'], 2.4)), roughness: .38 }) : mt3('topL', { map: tex3('stoneL', 512, 512, [.9, .9], drawSpeck([236, 232, 223], 2600, ['rgba(180,170,150,.45)', 'rgba(255,255,255,.7)', 'rgba(150,140,124,.35)'], 2.4)), roughness: .34 });
const matMarble = () => mt3('marbT', { map: tex3('marT', 512, 512, [1.1, 1.1], drawMarble([241, 239, 235], '140,136,130')), roughness: .16 });
function leafMat(k, c, bent) { // bent = 잎다발 나무 (둥근 방향을 따로 넣어 폭신하게)
  const key = 'lf' + k + c + (bent ? 1 : 0); if (MT3[key]) return MT3[key];
  const m = mt3(key, { map: leafTex(k), color: c || '#ffffff', alphaTest: .42, side: THREE.DoubleSide, roughness: .72, vertexColors: !!bent, envMapIntensity: .8 });
  if (bent) { m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal = normalize( vNormal );'); }; m.customProgramCacheKey = () => 'bent'; }
  return m;
}

/* ---- 3D 실사판 3: 모양 만들기와 나무 ---- */
const GEO3 = new Map();
// 모서리가 둥근 상자. puff = 쿠션처럼 볼록한 정도(m)
function softGeo(w, h, d, r, puff, k) {
  const key = [w, h, d, r, puff || 0, k || 0].map(v => Math.round(v * 2000)).join(); if (GEO3.has(key)) return GEO3.get(key);
  const T = THREE, half = [w / 2, h / 2, d / 2]; r = Math.min(r, half[0] * .98, half[1] * .98, half[2] * .98); k = k || (r > .012 ? 3 : 1);
  const m = puff ? 6 : 1, n = 2 * k + m, g = new T.BoxGeometry(1, 1, 1, n, n, n), P = g.attributes.position, N = g.attributes.normal, uv = g.attributes.uv;
  const long = w >= d ? 0 : 2, off = ((w * 7.3 + h * 3.1 + d * 5.7) % 1), p = [0, 0, 0], q = [0, 0, 0];
  for (let i = 0; i < P.count; i++) {
    const fn = [N.getX(i), N.getY(i), N.getZ(i)];
    for (let a = 0; a < 3; a++) {
      const t = Math.round((P.getComponent(i, a) + .5) * n), H = half[a], I = H - r;
      p[a] = t <= k ? -H + r * t / k : t >= n - k ? H - r * (n - t) / k : -I + 2 * I * (t - k) / m;
      q[a] = Math.max(-I, Math.min(I, p[a]));
    }
    let dx = p[0] - q[0], dy = p[1] - q[1], dz = p[2] - q[2], L = Math.hypot(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
    let X = q[0] + dx * r, Y = q[1] + dy * r, Z = q[2] + dz * r;
    if (puff) {
      const u = X / half[0], v = Y / half[1], s = Z / half[2], b = (1 - u * u) * (1 - s * s), ay = Math.abs(dy);
      Y += Math.sign(Y) * puff * b * Math.abs(v); dx += 2 * puff * u * (1 - s * s) / half[0] * ay; dz += 2 * puff * s * (1 - u * u) / half[2] * ay;
      const c = (1 - u * u) * (1 - v * v); Z += Math.sign(Z) * puff * .5 * c * Math.abs(s); L = Math.hypot(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
    }
    P.setXYZ(i, X, Y, Z); N.setXYZ(i, dx, dy, dz);
    let a, b; // 나무결은 긴 쪽을 따라
    if (fn[1]) { a = long ? Z : X; b = long ? X : Z; } else if (fn[0]) { a = d >= h ? Z : Y; b = d >= h ? Y : Z; } else { a = w >= h ? X : Y; b = w >= h ? Y : X; }
    uv.setXY(i, a + off, b + off * 1.7);
  }
  g.userData.keep = true; if (GEO3.size > 1500) GEO3.clear(); GEO3.set(key, g); return g;
}
// 층층이 쌓은 둥근 테두리로 만드는 모양 (변기·세면대·욕조·화분). ring = [높이, 반폭x, 반폭z, 가운데z, 각진 정도]
function loftGeo(rings, seg) {
  const T = THREE; seg = seg || 32; const pos = [], idx = [], uv = [];
  if (rings.length > 2 && rings[0][1] > .003) { const f = rings[0]; rings = [[f[0], .001, .001, f[3], f[4]], [...f], ...rings]; } // 바닥을 막아야 그림자가 제대로 진다
  rings.forEach(([y, rx, rz, cz, e], j) => {
    for (let i = 0; i < seg; i++) {
      const a = i / seg * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), q = 2 / (e || 2);
      pos.push(Math.sign(c) * Math.pow(Math.abs(c), q) * rx, y, (cz || 0) + Math.sign(s) * Math.pow(Math.abs(s), q) * rz); uv.push(i / seg, y);
      if (j) { const A = (j - 1) * seg + i, B = (j - 1) * seg + (i + 1) % seg, C = j * seg + i, D = j * seg + (i + 1) % seg; idx.push(A, C, B, B, C, D); }
    }
  });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const V3 = (x, y, z) => new THREE.Vector3(x || 0, y || 0, z || 0);
function tubeGeo(a, b, r0, r1, seg) { // a→b 로 가는 막대
  const T = THREE, d = b.clone().sub(a), L = d.length() || .001, g = new T.CylinderGeometry(r1, r0, L, seg || 7, 1, true);
  g.applyMatrix4(new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.multiplyScalar(1 / L)), V3(1, 1, 1))); return g;
}
const geoOf3 = (P, N, U, C) => { const T = THREE, g = new T.BufferGeometry(), A = (n, a, s) => g.setAttribute(n, new T.Float32BufferAttribute(a, s)); A('position', P, 3); A('normal', N, 3); A('uv', U, 2); if (C) A('color', C, 3); return g; };
function mergeGeo(list) { // 여러 모양을 하나로
  const P = [], N = [], U = [];
  list.forEach(g => { const h = g.index ? g.toNonIndexed() : g, p = h.attributes.position, n = h.attributes.normal, u = h.attributes.uv; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); U.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0); } });
  return geoOf3(P, N, U);
}
// 같은 재질끼리 한 덩어리로 합쳐 빠르게 그린다
function bake3(group) {
  const T = THREE, by = new Map(), out = new T.Group(), v = new T.Vector3(), nm = new T.Matrix3(); group.updateMatrixWorld(true);
  group.traverse(n => {
    if (!n.isMesh) return; const m = n.material; let e = by.get(m); if (!e) by.set(m, e = { P: [], N: [], U: [], C: m.vertexColors ? [] : null });
    const g = n.geometry, p = g.attributes.position, nn = g.attributes.normal, u = g.attributes.uv, c = g.attributes.color, ix = g.index, cnt = ix ? ix.count : p.count, flip = n.matrixWorld.determinant() < 0; nm.getNormalMatrix(n.matrixWorld);
    for (let i = 0; i < cnt; i++) {
      let j = flip ? i - i % 3 + [0, 2, 1][i % 3] : i; if (ix) j = ix.getX(j);
      v.fromBufferAttribute(p, j).applyMatrix4(n.matrixWorld); e.P.push(v.x, v.y, v.z); v.fromBufferAttribute(nn, j).applyMatrix3(nm).normalize(); e.N.push(v.x, v.y, v.z); e.U.push(u ? u.getX(j) : 0, u ? u.getY(j) : 0);
      if (e.C) e.C.push(c ? c.getX(j) : 1, c ? c.getY(j) : 1, c ? c.getZ(j) : 1);
    }
  });
  by.forEach((e, m) => { const q = new T.Mesh(geoOf3(e.P, e.N, e.U, e.C), m); q.castShadow = !(m.userData.noCast || (m.transparent && !m.userData.wall)); q.receiveShadow = !m.userData.noCast; out.add(q); });
  return out;
}
function clearGroup(g) { while (g.children.length) { const o = g.children[g.children.length - 1]; g.remove(o); o.traverse(n => { if (n.geometry && !n.geometry.userData.keep) n.geometry.dispose(); if (n.material) [].concat(n.material).forEach(m => { if (!m.userData.keep) m.dispose(); }); if (n.isInstancedMesh) n.dispose(); }); } }

/* ---------- 나무 ---------- */
const TREE3 = {
  zelkova: { h: 4.6, trunk: 1.5, rx: 1.75, ry: 1.45, blobs: 15, n: 900, card: .5, leaf: 'broad', col: '#93b168', bark: '#75685a' },
  birch: { h: 4.9, trunk: 1.5, rx: 1.15, ry: 1.7, blobs: 13, n: 720, card: .42, leaf: 'broad', col: '#abc27a', bark: '#d8d3c8' },
  maple: { h: 3.1, trunk: .85, rx: 1.35, ry: .95, blobs: 11, n: 640, card: .4, leaf: 'broad', col: '#cf8d4d', bark: '#6e5a4a' },
  cherry: { h: 3.5, trunk: 1.1, rx: 1.45, ry: 1.0, blobs: 12, n: 680, card: .36, leaf: 'flower', col: '#f6c9d2', bark: '#5f4b42' },
  pine: { h: 5, trunk: .5, cone: 1.35, n: 620, card: .8, leaf: 'needle', col: '#6f8f66', bark: '#6a5544' },
  xmas: { h: 5, trunk: .45, cone: 1.5, n: 900, card: .72, leaf: 'needle', col: '#5f8a5c', bark: '#6a5544' },
  olive: { h: 2.6, trunk: .9, rx: .95, ry: .8, blobs: 10, n: 560, card: .34, leaf: 'small', col: '#a9b894', bark: '#8b8072' },
  ball: { h: 1, trunk: .5, rx: .27, ry: .25, blobs: 7, n: 260, card: .15, leaf: 'shrub', col: '#7d9f5b', bark: '#75685a' },
  shrub: { h: .8, trunk: .05, rx: .62, ry: .4, blobs: 6, n: 210, card: .32, leaf: 'shrub', col: '#86a562', bark: '#6a5a48' },
  bush2: { h: .6, trunk: .05, rx: .55, ry: .3, blobs: 5, n: 170, card: .28, leaf: 'flower', col: '#f3e6ea', bark: '#6a5a48' }
};
const TREEG = {};
function treeGeo(kind, seed) {
  const key = kind + seed; if (TREEG[key]) return TREEG[key];
  const o = TREE3[kind], r = rng3(seed * 977 + kind.length * 131), wood = [], P = [], N = [], U = [], C = [], n = V3(), t = V3(), b = V3(), c = V3();
  const card = (p, nor, s, up, lum) => { // 잎다발 한 장
    n.copy(nor).normalize(); if (up) t.copy(up); else t.set(r() - .5, r() - .5, r() - .5); t.addScaledVector(n, -t.dot(n)).normalize(); b.crossVectors(n, t);
    [[-1, -1, 0, 0], [1, -1, 1, 0], [1, 1, 1, 1], [-1, -1, 0, 0], [1, 1, 1, 1], [-1, 1, 0, 1]].forEach(([a, e, u, v]) => { P.push(p.x + (b.x * a + t.x * e) * s / 2, p.y + (b.y * a + t.y * e) * s / 2, p.z + (b.z * a + t.z * e) * s / 2); N.push(c.x, c.y, c.z); U.push(u, v); C.push(lum[0], lum[1], lum[2]); });
  };
  const lean = (r() - .5) * .16 * o.h;
  if (o.cone) {
    wood.push(tubeGeo(V3(), V3(0, o.h * .93, 0), .1 * o.h / 5, .015, 8));
    for (let i = 0; i < o.n; i++) {
      const f = 1 - Math.sqrt(1 - r() * .985), y = o.trunk + (o.h - o.trunk) * f, tier = .8 + .2 * Math.cos(f * 44), R = o.cone * (1 - f) * tier + .06, a = r() * 6.283, d = R * (.45 + .55 * Math.sqrt(r()));
      const p = V3(Math.cos(a) * d, y - d * .22, Math.sin(a) * d), out = V3(Math.cos(a), -.25, Math.sin(a)); c.set(Math.cos(a) * .8, .65, Math.sin(a) * .8).normalize();
      const l = .55 + .5 * d / (R + .01) + (r() - .5) * .18; card(p, V3(Math.cos(a) * .3 + (r() - .5) * .5, 1, Math.sin(a) * .3 + (r() - .5) * .5), o.card * (.5 + .6 * (1 - f)), out, [l, l, l * .96]);
    }
  } else {
    const cy = o.h - o.ry, top = V3(lean, o.trunk, (r() - .5) * .1 * o.h), bl = [], cc = V3(lean, cy, 0); if (o.trunk > .2) wood.push(tubeGeo(V3(), top, .034 * o.h, .024 * o.h, 9));
    for (let i = 0; i < o.blobs; i++) {
      const u = (i + .5) / o.blobs * 2 - 1, a = i * 2.39996 + r() * .5, s = Math.sqrt(1 - u * u), k = .62 + r() * .14, p = V3(lean + Math.cos(a) * s * o.rx * k, cy + u * o.ry * k, Math.sin(a) * s * o.rx * k), R = Math.min(o.rx, o.ry) * (.44 + r() * .2);
      bl.push([p, R]); if (o.trunk > .2) { const mid = top.clone().lerp(p, .5); mid.y += (r() - .2) * .06 * o.h; wood.push(tubeGeo(top, mid, .017 * o.h, .01 * o.h, 6), tubeGeo(mid, p, .01 * o.h, .003 * o.h, 5)); }
    }
    for (let i = 0; i < o.n; i++) {
      const [bp, R] = bl[i % bl.length], u = r() * 2 - 1, a = r() * 6.283, s = Math.sqrt(1 - u * u), dir = V3(Math.cos(a) * s, u, Math.sin(a) * s), p = bp.clone().addScaledVector(dir, R * (.72 + r() * .34)); if (p.y < .06) p.y = .06 + r() * .08;
      c.copy(p).sub(cc).normalize().multiplyScalar(.6).addScaledVector(dir, .55); c.y += .15; c.normalize();
      const l = .78 + .26 * (p.y - (cy - o.ry)) / (2 * o.ry) + (r() - .5) * .22, w = (r() - .5) * .1; card(p, dir.clone().add(V3((r() - .5) * 1.1, (r() - .5) * 1.1, (r() - .5) * 1.1)), o.card * (.8 + r() * .5), null, [l + w, l, l * (.95 - w)]);
    }
  }
  const leaf = geoOf3(P, N, U, C), w = wood.length ? mergeGeo(wood) : null; leaf.userData.keep = true; if (w) w.userData.keep = true;
  return TREEG[key] = { wood: w, leaf, o };
}
function treeMesh(kind, seed, col) { const T = THREE, t = treeGeo(kind, seed), g = new T.Group(); if (t.wood) g.add(new T.Mesh(t.wood, matPaint(t.o.bark, .95))); g.add(new T.Mesh(t.leaf, leafMat(t.o.leaf, col || t.o.col, 1))); return g; }

/* ---- 3D 실사판 4: 화면과 조명 ---- */
function env3(T, renderer) { // 하늘 + 따뜻한 땅 + 해 쪽 밝은 빛 → 반사와 은은한 빛
  const s = new T.Scene(), sky = new T.Mesh(new T.SphereGeometry(40, 32, 20), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }', fragmentShader: 'varying vec3 p; void main(){ float y = normalize(p).y; vec3 up = mix(vec3(1.05,1.04,1.02), vec3(.62,.76,.98), smoothstep(0.,.8,y)); vec3 dn = vec3(.62,.57,.5); gl_FragColor = vec4(mix(dn, up, smoothstep(-.12,.06,y)), 1.); }' })); s.add(sky);
  const lamp = new T.Mesh(new T.SphereGeometry(3, 16, 12), new T.MeshBasicMaterial({ color: new T.Color(9, 8.4, 7.4) })); lamp.position.set(-20, 19, 9); s.add(lamp);
  const pm = new T.PMREMGenerator(renderer), rt = pm.fromScene(s, .02); pm.dispose(); return rt.texture;
}
function init3D() {
  if (R3) return R3;
  if (!window.THREE) { alert('3D 기능을 불러오지 못했어요.'); return null; }
  const T = THREE, box = $('v3d');
  let renderer; try { renderer = new T.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); } catch (e) { alert('이 기기에서는 3D 화면을 열 수 없어요.'); return null; }
  renderer.setPixelRatio(Math.min(Q3.dpr, devicePixelRatio || 1));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.outputColorSpace = T.SRGBColorSpace; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = Q3.exp;
  box.appendChild(renderer.domElement);
  const scene = new T.Scene(); scene.background = new T.Color('#dfe3e0'); scene.environment = env3(T, renderer);
  const cam = new T.PerspectiveCamera(26, 1, .1, 400), OC = (window.THREE_ADDONS && THREE_ADDONS.OrbitControls) || T.OrbitControls;
  const ctl = new OC(cam, renderer.domElement); ctl.enableDamping = true; ctl.maxPolarAngle = Math.PI * .495; ctl.minDistance = .4; ctl.maxDistance = 70;
  const hemi = new T.HemisphereLight(0xeaf2ff, 0xd6cbbb, 0); scene.add(hemi);
  const dl = (c, size, bias, nb) => { const l = new T.DirectionalLight(c, 1); l.castShadow = true; l.shadow.mapSize.set(size, size); l.shadow.bias = bias; l.shadow.normalBias = nb; scene.add(l); scene.add(l.target); return l; };
  const sun = dl(0xfff0dc, Q3.sunMap, -.0002, .02), sky = dl(0xe9f1ff, Q3.skyMap, -.0004, .025);
  const groups = { plan: new T.Group(), furn: new T.Group(), tall: new T.Group(), gard: new T.Group() }; scene.add(groups.gard, groups.plan, groups.tall, groups.furn);
  groups.plan.matrixAutoUpdate = false;
  // 겹쳐 그리기용 화면들
  const fl = renderer.extensions.has('EXT_color_buffer_float') ? T.FloatType : T.HalfFloatType;
  const rt = (type, s, depth) => new T.WebGLRenderTarget(4, 4, { type, samples: s, depthBuffer: depth, minFilter: T.NearestFilter, magFilter: T.NearestFilter });
  let live = rt(T.HalfFloatType, 4, true); const one = rt(T.HalfFloatType, 0, true); let acc = [rt(fl, 0, false), rt(fl, 0, false)];
  // 기기가 못 다루는 형식이면 단계별로 낮추고, 그래도 안 되면 한 장으로만 그림
  const good = x => { renderer.setRenderTarget(x); const g = renderer.getContext(), k = !g.isContextLost() && g.checkFramebufferStatus(g.FRAMEBUFFER) === g.FRAMEBUFFER_COMPLETE; renderer.setRenderTarget(null); return k; };
  if (!good(live)) live = rt(T.HalfFloatType, 0, true);
  if (!good(acc[0])) acc = [rt(T.HalfFloatType, 0, false), rt(T.HalfFloatType, 0, false)];
  const plain = !!window.__plain3 || !(good(live) && good(one) && good(acc[0]));
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; qs.add(quad);
  const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', un = () => ({ a: { value: null }, b: { value: null }, k: { value: 0 }, top: { value: 6 } });
  const addM = new T.ShaderMaterial({ uniforms: un(), vertexShader: vs, fragmentShader: 'uniform sampler2D a,b; uniform float k,top; varying vec2 vUv; void main(){ gl_FragColor = vec4(mix(texture2D(a,vUv).rgb, min(texture2D(b,vUv).rgb, vec3(top)), k), 1.); }', depthTest: false, depthWrite: false, toneMapped: false });
  const outM = new T.ShaderMaterial({ uniforms: un(), vertexShader: vs, fragmentShader: `uniform sampler2D a,b; uniform float k; varying vec2 vUv; void main(){ vec3 c = mix(texture2D(a,vUv).rgb, texture2D(b,vUv).rgb, k); vec2 d = vUv - .5; c *= 1. - dot(d,d) * .28; float l = dot(c, vec3(.3,.59,.11)); c = mix(vec3(l), c, 1.1); gl_FragColor = vec4(max(c, 0.), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`, depthTest: false, depthWrite: false });
  R3 = { T, renderer, scene, cam, ctl, sun, sky, hemi, groups, running: false, typeId: null, wallMat: null, capMat: null, n: 0, still: 0, dirty: true, sunDir: V3(-.72, .92, .34).normalize(), c: V3(), ext: 16, sig: '' };
  const pass = (m, target) => { quad.material = m; renderer.setRenderTarget(target); renderer.render(qs, qc); renderer.setRenderTarget(null); };
  const aim = (l, dir, k) => { l.position.copy(R3.c).addScaledVector(dir, 45); l.target.position.copy(R3.c); l.intensity = k; };
  R3.fit = () => { [sun, sky].forEach(l => { const s = l.shadow.camera, e = R3.ext; s.left = s.bottom = -e; s.right = s.top = e; s.near = 5; s.far = 90; s.updateProjectionMatrix(); }); };
  R3.plain = plain; R3.addM = addM; R3.present = () => { if (plain) { renderer.setRenderTarget(null); renderer.render(scene, cam); return; } outM.uniforms.a.value = live.texture; outM.uniforms.b.value = acc[0].texture; outM.uniforms.k.value = R3.n ? Math.min(1, R3.n / 26) ** 1.5 : 0; pass(outM, null); };
  R3.setSize = (w, h) => { [live, one, acc[0], acc[1]].forEach(x => x.setSize(w, h)); R3.n = 0; R3.dirty = true; };
  const hal = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
  const d = V3(), u1 = V3(), u2 = V3(); let quick = false;
  R3.step = () => {
    cam.updateMatrixWorld(); const sig = [...cam.matrixWorld.elements, cam.fov, cam.aspect].map(v => v.toFixed(4)).join(), moved = sig !== R3.sig; R3.sig = sig;
    const inside = cam.position.y < 2.3; renderer.toneMappingExposure = Q3.exp * (inside ? 1.24 : 1);
    if (moved || R3.dirty) { // 움직이는 동안: 한 장으로 빠르게
      if (R3.dirty || !quick) { aim(sun, R3.sunDir, Q3.sun); aim(sky, d.set(.18, 1, .3).normalize(), .75); hemi.intensity = inside ? 1.15 : .85; renderer.shadowMap.needsUpdate = true; quick = true; }
      if (!plain) { renderer.setRenderTarget(live); renderer.render(scene, cam); } R3.dirty = false; R3.n = 0; R3.still = 0; R3.present(); R3.note(0); return;
    }
    if (plain || ++R3.still < 4 || R3.n >= Q3.frames) return;
    quick = false; const i = R3.n + 1, W = one.width, H = one.height;
    // 해는 살짝 넓은 원, 하늘빛은 반구 전체에서
    u1.set(0, 1, 0).cross(R3.sunDir).normalize(); u2.crossVectors(R3.sunDir, u1); const ra = Math.sqrt(hal(i, 2)) * .022, an = hal(i, 3) * 6.283;
    d.copy(R3.sunDir).addScaledVector(u1, Math.cos(an) * ra).addScaledVector(u2, Math.sin(an) * ra).normalize(); aim(sun, d, Q3.sun);
    const z = .05 + .95 * hal(i, 5), ph = hal(i, 7) * 6.283, s = Math.sqrt(1 - z * z); aim(sky, d.set(Math.cos(ph) * s, z, Math.sin(ph) * s), Q3.sky); hemi.intensity = inside ? .42 : Q3.hemi;
    renderer.shadowMap.needsUpdate = true;
    cam.setViewOffset(W, H, (hal(i, 2) - .5) * 1.25, (hal(i, 3) - .5) * 1.25, W, H);
    renderer.setRenderTarget(one); renderer.render(scene, cam); cam.clearViewOffset();
    addM.uniforms.a.value = acc[0].texture; addM.uniforms.b.value = one.texture; addM.uniforms.k.value = 1 / i; pass(addM, acc[1]); acc = [acc[1], acc[0]];
    R3.n = i; R3.present(); R3.note(i / Q3.frames);
  };
  let last = -1; R3.note = k => { const el = $('v3note'); if (!el) return; const p = Math.round(k * 20) * 5; if (p === last) return; last = p; el.textContent = p && p < 100 ? `실사로 그리는 중 ${p}%` : ''; el.style.display = p && p < 100 ? 'block' : 'none'; };
  let t0 = 0; R3.loop = t => { if (!R3.running) return; requestAnimationFrame(R3.loop); const dt = Math.max(0, (t - t0) / 1000) || 0; t0 = t; if (document.hidden) return; resize3D(); if (WK3.on) walk3(dt); else ctl.update(); R3.step(); };
  bindWalk3(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost', ev => { ev.preventDefault(); toast('3D 화면이 멈췄어요. 새로고침하면 다시 나와요 (배치는 그대로 있어요)', 4000); });
  renderer.domElement.addEventListener('webglcontextrestored', () => { R3.dirty = true; R3.n = 0; });
  return R3;
}
function resize3D() {
  const r = $('v3d').getBoundingClientRect(); if (!r.width) return;
  const c = R3.renderer.domElement, pr = R3.renderer.getPixelRatio(), w = Math.floor(r.width * pr), h = Math.floor(r.height * pr);
  if (c.width !== w || c.height !== h) { R3.renderer.setSize(r.width, r.height, false); c.style.width = r.width + 'px'; c.style.height = r.height + 'px'; R3.cam.aspect = r.width / r.height; R3.cam.updateProjectionMatrix(); R3.setSize(c.width, c.height); }
}

/* ---- 3D 실사판 5: 집 (벽·창·문·바닥·주방·욕실) ---- */
// 사각형 묶음의 바깥 면만 뽑기 → [x0,z0,x1,z1,nx,nz]
function outline3(rects) {
  const xs = [...new Set(rects.flatMap(r => [r[0], r[0] + r[2]]))].sort((a, b) => a - b), ys = [...new Set(rects.flatMap(r => [r[1], r[1] + r[3]]))].sort((a, b) => a - b), nx = xs.length - 1, ny = ys.length - 1, out = [];
  const G = []; for (let j = 0; j < ny; j++) { G.push([]); for (let i = 0; i < nx; i++) { const x = (xs[i] + xs[i + 1]) / 2, y = (ys[j] + ys[j + 1]) / 2; G[j].push(rects.some(r => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3])); } }
  const g = (i, j) => !!(G[j] && G[j][i]);
  for (let j = 0; j <= ny; j++) for (const s of [-1, 1]) { let st = -1; for (let i = 0; i <= nx; i++) { const f = i < nx && (s < 0 ? g(i, j) && !g(i, j - 1) : g(i, j - 1) && !g(i, j)); if (f && st < 0) st = i; if (!f && st >= 0) { out.push([xs[st], ys[j], xs[i], ys[j], 0, s]); st = -1; } } }
  for (let i = 0; i <= nx; i++) for (const s of [-1, 1]) { let st = -1; for (let j = 0; j <= ny; j++) { const f = j < ny && (s < 0 ? g(i, j) && !g(i - 1, j) : g(i - 1, j) && !g(i, j)); if (f && st < 0) st = j; if (!f && st >= 0) { out.push([xs[i], ys[st], xs[i], ys[j], s, 0]); st = -1; } } }
  return out;
}
const inR = (rs, x, y) => rs.some(r => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3]);
/* 욕실 기구: 뒤(벽 쪽) = -z */
function toilet3(g, W, D) {
  const T = THREE, m = matCer(), add = (ge, x, y, z) => { const k = new T.Mesh(ge, m); k.position.set(x, y, z); g.add(k); }, s = Math.min(1.15, W / .4), w = .185 * s, l = D * .36;
  add(loftGeo([[0, .11, l * .72, -.02, 2.6], [.12, .115, l * .74, -.02, 2.5], [.28, w * .85, l * .92, .01, 2.3], [.385, w, l, .02, 2.2], [.4, w * .96, l * .97, .02, 2.2], [.4, .001, .001, .02]]), 0, 0, D * .13);
  add(loftGeo([[.402, w * 1.02, l * 1.02, 0, 2.25], [.425, w * 1.02, l * 1.02, 0, 2.25], [.438, w * .94, l * .95, 0, 2.25], [.44, .001, .001, 0]]), 0, 0, D * .15);
  add(softGeo(W * .94, .38, .17, .03), 0, .58, -D / 2 + .09); add(softGeo(W * .98, .03, .185, .012), 0, .785, -D / 2 + .092);
}
function faucet3(g, x, y, z) { const T = THREE, f = matMetal(), a = new T.Mesh(new T.CylinderGeometry(.016, .02, .13, 14), f), b = new T.Mesh(softGeo(.026, .016, .13, .006), f); a.position.set(x, y + .065, z); b.position.set(x, y + .125, z + .055); g.add(a, b); }
function basin3(g, W, D, y) {
  const T = THREE, m = matCer(), k = new T.Mesh(loftGeo([[-.2, W * .16, D * .2, -D * .2, 3], [-.12, W * .34, D * .36, -D * .08, 3], [-.03, W * .49, D * .49, 0, 4], [0, W * .5, D * .5, 0, 4.4], [.004, W * .47, D * .47, 0, 4.2], [-.02, W * .4, D * .34, D * .06, 3], [-.1, W * .28, D * .24, D * .06, 2.4], [-.115, .001, .001, D * .06]]), m); k.position.y = y; g.add(k);
  faucet3(g, 0, y, -D * .37); const p = new T.Mesh(softGeo(.18, y - .2, .15, .05), m); p.position.set(0, (y - .2) / 2, -D * .3); g.add(p);
}
function tub3(g, W, D, h) { const a = W / 2, b = D / 2, s = (h || .55) / .55; g.add(new THREE.Mesh(loftGeo([[0, a, b, 0, 16], [.53 * s, a, b, 0, 16], [.55 * s, a * .992, b * .985, 0, 14], [.55 * s, a * .9, b * .82, 0, 6], [.5 * s, a * .87, b * .77, 0, 5], [.18 * s, a * .78, b * .64, 0, 4], [.13 * s, a * .7, b * .55, 0, 3.5], [.13 * s, .001, .001, 0]], 48), matCer())); }

function house3(T, f, group) {
  const g = new T.Group(), H = M(CEIL), U = v => v * PX, tone = f.tone, W3 = R3.wallMat, CAP = R3.capMat;
  const box = (x, z, w, d, y0, y1, m, r) => { const k = new T.Mesh(softGeo(w, y1 - y0, d, r == null ? .004 : r), m); k.position.set(x + w / 2, (y0 + y1) / 2, z + d / 2); g.add(k); return k; };
  const bx = (q, y0, y1, m, r, gr) => { gr = gr || 0; return box(U(q[0]) - gr, U(q[1]) - gr, U(q[2]) + 2 * gr, U(q[3]) + 2 * gr, y0, y1, m, r); };
  const inset = (q, v) => [q[0] + v, q[1] + v, q[2] - 2 * v, q[3] - 2 * v];
  const quads = (list, m) => { const P = [], N = [], uv = []; list.forEach(([a, b, c, d, n, t]) => [a, b, c, a, c, d].forEach(v => { P.push(...v); N.push(...n); const q = t(v); uv.push(q[0], q[1]); })); const k = new T.Mesh(geoOf3(P, N, uv), m); g.add(k); return k; };
  const floor = (rects, y, m, swap) => quads(rects.map(([a, b, w, h]) => { const x0 = U(a), z0 = U(b), x1 = U(a + w), z1 = U(b + h); return [[x0, y, z0], [x0, y, z1], [x1, y, z1], [x1, y, z0], [0, 1, 0], v => swap ? [v[2], v[0]] : [v[0], v[2]]]; }), m);
  const under = (rects, y, m) => quads(rects.map(([a, b, w, h]) => { const x0 = U(a), z0 = U(b), x1 = U(a + w), z1 = U(b + h); return [[x0, y, z1], [x0, y, z0], [x1, y, z0], [x1, y, z1], [0, -1, 0], v => [v[0], v[2]]]; }), m);
  const wallFaces = (rects, y0, y1, m) => quads(outline3(rects).map(([a, b, c, d, nx, nz]) => { const rev = nx < 0 || nz > 0, A = rev ? [U(a), U(b)] : [U(c), U(d)], B = rev ? [U(c), U(d)] : [U(a), U(b)]; return [[A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], [nx, 0, nz], v => [v[0] + v[2], v[1]]]; }), m);
  const put = (q, side, build) => { const o = new T.Group(), w = U(q[2]), d = U(q[3]), s = side === 'l' || side === 'r'; build(o, s ? d : w, s ? w : d); o.position.set(U(q[0]) + w / 2, 0, U(q[1]) + d / 2); o.rotation.y = { u: 0, r: -Math.PI / 2, l: Math.PI / 2, d: Math.PI }[side]; g.add(o); };
  /* 바닥 */
  const wood = mt3('floor' + tone, { map: tex3('planks' + tone, 2048, 1024, [2.4, 1.2], drawPlanks(tone)), bumpMap: tex3('planksB', 2048, 1024, [2.4, 1.2], drawPlanks(0, 1), { data: 1 }), bumpScale: 1.1, roughness: .42, envMapIntensity: .5 });
  const bathF = mt3('bathF', { map: tex3('tileD', 512, 512, [.6, .6], drawTile(2, [128, 127, 126], '#a5a4a2', .1)), roughness: .5 }), balF = mt3('balF', { map: tex3('tileL', 512, 512, [.6, .6], drawTile(2, [205, 198, 190], '#efece7', .07)), roughness: .62 });
  const grey = f.dir || (tone && !f.isl), hallF = mt3('hallF' + (grey ? 1 : 0), { map: grey ? tex3('marG', 512, 512, [.6, .6], drawMarble([150, 149, 147], '215,215,212', 'rgba(110,110,108,.7)')) : tex3('marW', 512, 512, [.6, .6], drawMarble([236, 233, 227], '150,146,138', 'rgba(190,186,178,.8)')), roughness: .2 });
  floor(f.foot, 0, wood, f.dir); floor(f.bath, .003, bathF); floor(f.bal, .003, balF); floor(f.hall, .003, hallF); floor(f.sill, .006, matTop(tone));
  // 천장: 아래에서 볼 때만 보이는 면 (위에서 보면 저절로 사라짐)
  const ceil = mt3('ceil', { color: '#f7f5f1', roughness: 1, envMapIntensity: 1.15 }); ceil.userData.noCast = true; under(f.foot, H - .005, ceil);
  /* 벽 + 창 */
  wallFaces(f.w, 0, H, W3); const caps = [...f.w];
  const frame = matPaint('#f4f4f1', .4), gl = matGlass(), HEAD = 2.2, SILL = { L: .12, N: .9, K: 1.12, B: .95, D: .06, V: 1.05 };
  f.win.forEach(([k, x, y, w, h]) => {
    const hor = w > h, y0 = SILL[k], r = [[x, y, w, h]]; wallFaces(r, 0, y0, W3); wallFaces(r, HEAD, H, W3); under(r, HEAD, W3); caps.push(r[0]);
    box(U(x) + .001, U(y) - .015, U(w) - .002, U(h) + .03, y0 - .02, y0 + .012, matTop(0));
    const L = U(hor ? w : h), th = U(hor ? h : w), o = new T.Group(), A = (ww, hh, dd, a, b, c, m) => { const q = new T.Mesh(softGeo(ww, hh, dd, .004), m); q.position.set(a, b, c); o.add(q); return q; }, hh = HEAD - y0, d = Math.min(.12, th * .6);
    A(L, .045, d, 0, y0 + .03, 0, frame); A(L, .045, d, 0, HEAD - .0225, 0, frame); [-1, 1].forEach(s => A(.045, hh, d, s * (L / 2 - .0225), y0 + hh / 2, 0, frame));
    if (k === 'V') for (let q = y0 + .1; q < HEAD - .06; q += .075) A(L - .08, .012, .07, 0, q, 0, matPaint('#8f9599', .5)).rotation.x = .6;
    else { const n = L > 2.6 ? 3 : 2, pw = (L - .09) / n; for (let i = 0; i < n; i++) { const cx = -L / 2 + .045 + pw * (i + .5), cz = (i % 2 ? 1 : -1) * d * .22, a = pw + .03, hy = y0 + hh / 2; [-1, 1].forEach(s => { A(.045, hh - .09, .035, cx + s * (a / 2 - .0225), hy, cz, frame); A(a, .05, .035, cx, hy + s * (hh / 2 - .07), cz, frame); }); A(a - .08, hh - .18, .008, cx, hy, cz, gl); } }
    o.position.set(U(x + w / 2), 0, U(y + h / 2)); if (!hor) o.rotation.y = Math.PI / 2; g.add(o);
  });
  caps.push(f.ent); wallFaces([f.ent], 2.12, H, W3); under([f.ent], 2.12, W3); floor([f.ent], .008, matTop(1));
  floor(caps, H, CAP); // 자른 면
  /* 걸레받이 */
  const bb = matPaint(tone ? '#efece5' : '#e9e3d8', .5), noB = [...f.bath, ...f.bal, ...f.hall, ...f.shoe, ...f.pan, ...f.counter, ...f.win.map(q => q.slice(1))];
  outline3(f.w).forEach(([a, b, c, d, nx, nz]) => { const mx = (a + c) / 2 + nx * 3, my = (b + d) / 2 + nz * 3; if (!inR(f.foot, mx, my) || inR(noB, mx, my) || inR(f.w, mx, my)) return; const L = nz ? U(c - a) : U(d - b); if (L < .06) return; const k = new T.Mesh(softGeo(nz ? L : .012, .07, nz ? .012 : L, .003), bb); k.position.set(U((a + c) / 2) + nx * .006, .035, U((b + d) / 2) + nz * .006); g.add(k); });
  /* 문 */
  f.door.forEach(([hx, hy, ex, ey, L, k]) => {
    const o = new T.Group(), w = U(L), m = k === 'e' ? matPaint('#4b4038', .4) : matPaint(tone ? '#f1eee8' : '#e2d8c9', .45), h = 2.08, A = (ww, hh, dd, a, b, c, mm, r) => { const q = new T.Mesh(softGeo(ww, hh, dd, r || .005), mm); q.position.set(a, b, c); o.add(q); };
    if (k === 'g') { [.03, w - .03].forEach(x => A(.06, h, .04, x, h / 2, 0, frame)); [.05, 1.0, h - .04].forEach(y => A(w, .08, .04, w / 2, y, 0, frame)); A(w - .1, h - .1, .008, w / 2, h / 2, 0, gl); }
    else { A(w, h, .042, w / 2, h / 2 + .01, 0, m); if (k === 'i') [.52, 1.5].forEach((y, i) => [-1, 1].forEach(s => A(w - .24, i ? .95 : .7, .008, w / 2, y, s * .021, m, .003))); }
    [-1, 1].forEach(s => { A(.025, .025, .05, w - .07, 1, s * .04, matMetal()); if (k === 'e') A(.025, .4, .02, w - .07, 1, s * .07, matMetal('#8c8780')); else A(.12, .018, .018, w - .12, 1, s * .06, matMetal()); });
    o.position.set(U(hx), 0, U(hy)); o.rotation.y = -Math.atan2(ey - hy, ex - hx); g.add(o);
  });
  /* 수납: 신발장·팬트리·키큰장 */
  const cab = matPaint(tone ? '#f2f1ed' : '#e6ded1', .42), gap = matPaint('#6d675f', .9);
  const seams = (q, y0, y1, step) => { const x = U(q[0]), z = U(q[1]), w = U(q[2]), d = U(q[3]), hor = w > d, L = hor ? w : d, n = Math.max(1, Math.round(L / step)); for (let i = 1; i < n; i++) { const t = L * i / n; [0, 1].forEach(s => { if (hor) box(x + t - .002, z + (s ? d - .001 : -.002), .004, .003, y0 + .01, y1 - .01, gap, .0005); else box(x + (s ? w - .001 : -.002), z + t - .002, .003, .004, y0 + .01, y1 - .01, gap, .0005); }); } };
  f.shoe.forEach(q => { const p = inset(q, .6); bx(p, .3, 1.02, cab); bx(p, 1.34, 2.25, cab); bx(p, .02, .3, gap, .004, -.04); bx(p, 1.02, 1.05, matTop(tone)); seams(p, .3, 1.02, .42); seams(p, 1.34, 2.25, .42); bx(p, 1.05, 1.34, matPaint('#cfc6b8', .7), .004, -.05); });
  const rr = rng3(5); f.pan.forEach(q => { const hor = q[2] > q[3], L = U(hor ? q[2] : q[3]); [.05, .5, .95, 1.4, 1.85].forEach((y, i) => { bx(q, y, y + .022, cab, .003); if (i < 4) for (let t = .08; t < L - .14; t += .24) { if (rr() < .3) continue; const s = .13 + rr() * .07, h = .12 + rr() * .2, c = matPaint(['#d9cdb9', '#b9a58a', '#e9e6df', '#a8b0a4', '#c4b7a6'][rr() * 5 | 0], .85); box(U(q[0]) + (hor ? t : U(q[2]) / 2 - s / 2), U(q[1]) + (hor ? U(q[3]) / 2 - s / 2 : t), s, s, y + .022, y + .022 + h, c, .01); } }); });
  R3.tallM = { cab, gap }; // 키큰장(냉장고장)은 냉장고를 넣으면 모양이 바뀌므로 tall3 에서 그림
  /* 주방 */
  f.counter.forEach(q => { const p = inset(q, .4); bx(p, .1, .83, cab, .005, -.012); bx(p, 0, .1, gap, .003, -.05); bx(p, .83, .86, matTop(tone), .006, .004); seams(inset(p, .7), .1, .83, .55); });
  if (f.isl) { bx(f.isl, 0, .82, matMarble(), .006, -.004); bx(f.isl, .82, .86, matMarble(), .006, .004); }
  f.upper.forEach(q => { const p = inset(q, .4); bx(p, 1.48, 2.24, cab, .005); seams(p, 1.48, 2.24, .45); });
  if (f.sink) {
    const [x, y, w, h] = f.sink, st = matMetal('#b9bdc0'), a = U(w) / 2, b = U(h) / 2, k = new T.Mesh(loftGeo([[.861, a, b, 0, 14], [.868, a * .985, b * .98, 0, 14], [.867, a * .92, b * .88, 0, 12], [.8635, a * .9, b * .85, 0, 10], [.8632, .02, .02, 0, 2]], 40), st); k.position.set(U(x) + a, 0, U(y) + b); g.add(k);
    const dk = new T.Mesh(loftGeo([[.8642, a * .86, b * .8, 0, 9], [.8642, .01, .01, 0, 2]], 32), matPaint('#6d7276', .35)); dk.position.copy(k.position); g.add(dk);
    // 수전은 가까운 벽 쪽에
    const side = [[0, -1], [1, 0], [-1, 0], [0, 1]].map(d => { let n = 0; while (n < 40 && !inR(f.w, x + w / 2 + d[0] * (w / 2 + n), y + h / 2 + d[1] * (h / 2 + n)) && !f.win.some(q => inR([q.slice(1)], x + w / 2 + d[0] * (w / 2 + n), y + h / 2 + d[1] * (h / 2 + n)))) n++; return [n, d]; }).sort((p, q) => p[0] - q[0])[0][1];
    const fx = U(x) + a + side[0] * a * .9, fz = U(y) + b + side[1] * b * .9, p = new T.Mesh(new T.CylinderGeometry(.013, .017, .3, 14), matMetal()); p.position.set(fx, 1.01, fz); g.add(p);
    const t = new T.Mesh(new T.TorusGeometry(.07, .011, 10, 18, Math.PI), matMetal()); t.position.set(fx - side[0] * .07, 1.16, fz - side[1] * .07); if (side[1]) t.rotation.y = Math.PI / 2; g.add(t);
  }
  if (f.cook) { const [x, y, w, h] = f.cook; bx(f.cook, .86, .872, matPaint('#17181a', .12), .004); [[.3, .3, .085], [.72, .3, .065], [.3, .72, .065], [.72, .72, .085]].forEach(([a, b, r]) => { const k = new T.Mesh(new T.TorusGeometry(r, .0022, 6, 28), matPaint('#8f9396', .4)); k.rotation.x = Math.PI / 2; k.position.set(U(x + w * a), .873, U(y + h * b)); g.add(k); }); }
  if (f.hood) bx(f.hood, 1.42, 1.48, matMetal('#aeb2b5'), .006);
  /* 욕실 */
  if (f.tub) put(f.tub, 'u', (o, W, D) => { const i = new T.Group(); tub3(i, Math.max(W, D) - .01, Math.min(W, D) - .01); if (W < D) i.rotation.y = Math.PI / 2; o.add(i); });
  f.wc.forEach(([x, y, w, h, s]) => put([x, y, w, h], s, (o, W, D) => toilet3(o, W * .92, D * .98)));
  f.basin.forEach(([x, y, w, h, s]) => put([x, y, w, h], s, (o, W, D) => basin3(o, W, D, .82)));
  f.ledge.forEach(q => { bx(q, 0, 1.08, matPaint('#d9d6d1', .5), .004); bx(q, 1.08, 1.105, matTop(0), .004, .006); const m = q[2] < q[3] ? [q[0] + 1, q[1] + 3, q[2] - 2, q[3] * .55] : [q[0] + q[2] * .42, q[1] + 1, q[2] * .55, q[3] - 2]; bx(m, 1.3, 2.02, matMirror(), .004); });
  if (f.sinkv) { const [a, b, c, d, x, y, w, h] = f.sinkv; bx([a, b, c, d], .1, .8, cab, .005, -.01); bx([a, b, c, d], .8, .83, matTop(1), .005); const k = new T.Mesh(loftGeo([[.83, U(w) * .42, U(h) * .42, 0, 6], [.95, U(w) * .5, U(h) * .5, 0, 7], [.955, U(w) * .46, U(h) * .45, 0, 6], [.87, U(w) * .4, U(h) * .38, 0, 5], [.865, .001, .001, 0]]), matCer()); k.position.set(U(x + w / 2), 0, U(y + h / 2)); g.add(k); bx([a + 6, b + .5, c - 12, 2], 1.15, 2.0, matMirror(), .003); }
  if (f.shower) { const [x, y, w, h, s] = f.shower; put([x, y, w, h], s, (o, W, D) => { const A = (ge, a, b, c) => { const k = new T.Mesh(ge, matMetal()); k.position.set(a, b, c); o.add(k); }; A(softGeo(W * .8, .05, .07, .01), 0, 1, -D / 2 + .05); A(new T.CylinderGeometry(.011, .011, 1.1, 10), 0, 1.55, -D / 2 + .06); A(new T.CylinderGeometry(.011, .011, .26, 10).rotateX(Math.PI / 2), 0, 2.08, -D / 2 + .18); A(new T.CylinderGeometry(.11, .11, .012, 28), 0, 2.06, -D / 2 + .3); }); }
  (f.glass || []).forEach(q => { const w = U(q[2]), d = U(q[3]), hor = w > d; box(U(q[0]), U(q[1]), hor ? w * .55 : .01, hor ? .01 : d * .55, .02, 1.95, gl, .002); box(U(q[0]), U(q[1]) - .004, hor ? w * .55 : .018, hor ? .018 : d * .55, 1.95, 1.965, matMetal(), .003); });
  /* 실외기·보일러 */
  if (f.ac) { bx(f.ac, .08, .95, matPaint('#d8dad9', .5), .02); const [x, y, w, h] = f.ac, k = new T.Mesh(new T.CylinderGeometry(.24, .24, .02, 32), matPaint('#8d9295', .5)); k.position.set(U(x + w / 2), .955, U(y + h / 2)); g.add(k); }
  group.add(bake3(g));
}
function varWalls3(T, f, group) { // 가변벽 (평면 그림의 빨간 점선 자리)
  const g = new T.Group(), H = M(CEIL), U = v => v * PX;
  (f.var || []).forEach(([x, y, w, h]) => { const k = new T.Mesh(new T.BoxGeometry(U(w), H - .002, U(h)), R3.wallMat), c = new T.Mesh(new T.PlaneGeometry(U(w), U(h)).rotateX(-Math.PI / 2), R3.capMat); k.position.set(U(x + w / 2), H / 2, U(y + h / 2)); c.position.set(U(x + w / 2), H, U(y + h / 2)); g.add(k, c); });
  const o = bake3(g); o.visible = showVar; group.add(o); R3.varG = o;
}

/* ---- 3D 실사판 6: 마당·나무, 화면 만들기, 보는 위치 ---- */
function garden3(T, rects, group) { // rects: 화면 방향으로 돌린 집 모양 [x0,z0,x1,z1] m
  const g = new T.Group(), dist = (x, z) => Math.min(...rects.map(r => Math.hypot(Math.max(r[0] - x, 0, x - r[2]), Math.max(r[1] - z, 0, z - r[3])))), c = R3.c;
  const pave = mt3('pave', { map: tex3('pave', 512, 512, [1.2, 1.2], drawTile(2, [206, 202, 194], '#aaa59b', .08)), roughness: .85 }), plinth = matPaint('#8d8a84', .9);
  const P = [], N = [], UV = []; rects.forEach(r => { const x0 = r[0] - 1.05, z0 = r[1] - 1.05, x1 = r[2] + 1.05, z1 = r[3] + 1.05; [[x0, z0], [x0, z1], [x1, z1], [x0, z0], [x1, z1], [x1, z0]].forEach(([x, z]) => { P.push(x, -.1, z); N.push(0, 1, 0); UV.push(x, z); }); const k = new T.Mesh(new T.BoxGeometry(r[2] - r[0] + .04, .14, r[3] - r[1] + .04), plinth); k.position.set((r[0] + r[2]) / 2, -.075, (r[1] + r[3]) / 2); g.add(k); });
  g.add(new T.Mesh(geoOf3(P, N, UV), pave)); group.add(bake3(g));
  // 잔디: 멀어질수록 배경으로 사라짐
  const circ = new T.CircleGeometry(30, 72).rotateX(-Math.PI / 2), p = circ.attributes.position, uv = circ.attributes.uv; circ.setAttribute('uv1', uv.clone()); for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getZ(i));
  const fade = tex3('fade', 256, 256, null, (x, w) => { const q = x.createRadialGradient(w / 2, w / 2, w * .2, w / 2, w / 2, w * .5); q.addColorStop(0, '#fff'); q.addColorStop(1, '#000'); x.fillStyle = q; x.fillRect(0, 0, w, w); }, { clamp: 1, data: 1 }); fade.channel = 1;
  const lawn = new T.Mesh(circ, mt3('lawn', { map: tex3('grass', 512, 512, [1.7, 1.7], drawGrass), alphaMap: fade, transparent: true, roughness: 1, envMapIntensity: .4 })); lawn.position.set(c.x, -.12, c.z); lawn.receiveShadow = true; lawn.renderOrder = -2; group.add(lawn);
  // 나무 심기: 보는 쪽(앞·왼쪽)은 낮게, 뒤쪽은 크게
  const r = rng3(20261212), put = {}, spots = [], add = (k, s, x, z, sc) => { (put[k + ':' + s] = put[k + ':' + s] || []).push([x, z, sc, r() * 6.28]); }, x0 = Math.min(...rects.map(q => q[0])), x1 = Math.max(...rects.map(q => q[2])), z0 = Math.min(...rects.map(q => q[1])), z1 = Math.max(...rects.map(q => q[3]));
  const want = PHONE3 ? 17 : 27;
  for (let t = 0; t < 4000 && spots.length < want; t++) {
    const x = x0 - 8 + r() * (x1 - x0 + 16), z = z0 - 8 + r() * (z1 - z0 + 16), d = dist(x, z), vx = x - c.x, vz = z - c.z, front = (vx * -.56 + vz * .83) / Math.hypot(vx, vz) > -.05; if (d < 2.4 || d > 7.5) continue;
    if (front && spots.filter(q => q[3]).length >= want * .4) continue;
    const rad = front ? 1.5 : 2.05; if (spots.some(q => Math.hypot(q[0] - x, q[1] - z) < rad + q[2])) continue; spots.push([x, z, rad, front]); const n = spots.length;
    if (front) add(['maple', 'olive', 'cherry', 'olive', 'maple'][n % 5], n % 2, x, z, d < 4 ? .6 + r() * .12 : .75 + r() * .15); else add(['zelkova', 'pine', 'birch', 'zelkova', 'cherry', 'pine', 'birch'][n % 7], n % 2, x, z, .85 + r() * .3);
  }
  const near = []; for (let t = 0; t < 6000 && near.length < (PHONE3 ? 46 : 90); t++) { const x = x0 - 3 + r() * (x1 - x0 + 6), z = z0 - 3 + r() * (z1 - z0 + 6), d = dist(x, z); if (d < 1.55 || d > 2.6 || near.some(q => Math.hypot(q[0] - x, q[1] - z) < .72)) continue; near.push([x, z]); add(r() < .74 ? 'shrub' : 'bush2', near.length % 2, x, z, .7 + r() * .5); }
  const m4 = new T.Matrix4(), q4 = new T.Quaternion(), up = V3(0, 1, 0), tg = new T.Group(); R3.treeCount = [spots.length, near.length];
  Object.entries(put).forEach(([k, list]) => { const [kind, s] = k.split(':'), t = treeGeo(kind, +s + 1); [[t.wood, matPaint(t.o.bark, .95)], [t.leaf, leafMat(t.o.leaf, t.o.col, 1)]].forEach(([ge, m]) => { if (!ge) return; const im = new T.InstancedMesh(ge, m, list.length); list.forEach(([x, z, sc, a], i) => im.setMatrixAt(i, m4.compose(V3(x, -.12, z), q4.setFromAxisAngle(up, a), V3(sc, sc, sc)))); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; tg.add(im); }); });
  tg.visible = showTrees; group.add(tg); R3.treeG = tg;
}
function build3D() {
  if (!init3D()) return;
  const { T, groups } = R3, t = S.type, p = planSize(), b = baseType(t), key = t.id + ':' + JSON.stringify(mpp(t)) + JSON.stringify(t.o || 0);
  if (R3.typeId !== key) {
    Object.values(groups).forEach(clearGroup);
    if (!R3.wallMat) {
      R3.wallMat = new T.MeshStandardMaterial({ color: 0xf2f0ea, roughness: .94, envMapIntensity: .4, shadowSide: T.DoubleSide }); R3.capMat = new T.MeshStandardMaterial({ color: 0x55524d, roughness: .85, envMapIntensity: .6 });
      [R3.wallMat, R3.capMat].forEach(m => { m.userData.keep = m.userData.wall = true; });
    }
    // 원래 방향 평면(m) → 지금 화면 방향(m)
    const o = t.o || NO_TURN, bm = baseMpp(b), W = b.imgW * bm.x, H = b.imgH * bm.y, tp = (x, y) => { const q = turnPt(x, y, o, W, H); return [M(q[0] * p.kx), M(q[1] * p.ky)]; }, O = tp(0, 0), X = tp(1000, 0), Z = tp(0, 1000);
    groups.plan.matrix.set(X[0] - O[0], 0, Z[0] - O[0], O[0], 0, 1, 0, 0, X[1] - O[1], 0, Z[1] - O[1], O[1], 0, 0, 0, 1); groups.plan.matrixWorldNeedsUpdate = true;
    R3.toW = (x, y) => tp(x * PX * 1000, y * PX * 1000);
    R3.c.set(M(p.w / 2), 0, M(p.h / 2)); R3.ext = Math.max(M(p.w), M(p.h)) / 2 + (PHONE3 ? 6 : 8.5); R3.fit();
    const f = (window.FX3D || {})[t.id]; if (f) { house3(T, f, groups.plan); varWalls3(T, f, groups.plan); fix3(T, f, groups.plan); }
    const rs = (f ? f.foot.concat(f.w) : [[0, 0, b.imgW, b.imgH]]).map(q => { const a = R3.toW(q[0], q[1]), e = R3.toW(q[0] + q[2], q[1] + q[3]); return [Math.min(a[0], e[0]), Math.min(a[1], e[1]), Math.max(a[0], e[0]), Math.max(a[1], e[1])]; });
    R3.rect = [Math.min(...rs.map(q => q[0])), Math.min(...rs.map(q => q[1])), Math.max(...rs.map(q => q[2])), Math.max(...rs.map(q => q[3]))];
    garden3(T, rs, groups.gard); applyWallOpacity();
    R3.typeId = key; camPreset('iso');
  }
  sync3DFurniture(); R3.dirty = true;
  if (!R3.running) { R3.running = true; R3.loop(); }
}
function applyWallOpacity() {
  if (!R3) return;
  [R3.wallMat, R3.capMat].forEach(m => { if (!m) return; const tr = wallOpacity > .01; if (m.transparent !== tr) m.needsUpdate = true; m.transparent = tr; m.opacity = 1 - wallOpacity; m.depthWrite = wallOpacity < .05; });
  R3.groups.plan.traverse(n => { if (n.isMesh && (n.material === R3.wallMat || n.material === R3.capMat)) n.castShadow = wallOpacity < .5; }); R3.dirty = true;
}
function camPreset(kind) {
  const p = planSize(), { cam, ctl } = R3; resize3D(); walkOff();
  const see = (fov, el, az, k) => { // 집 전체가 화면에 꽉 차게
    cam.fov = fov; cam.updateProjectionMatrix(); el *= Math.PI / 180; az *= Math.PI / 180; const b = R3.rect || [0, 0, M(p.w), M(p.h)], tv = Math.tan(fov * Math.PI / 360), t = V3((b[0] + b[2]) / 2, 0, (b[1] + b[3]) / 2), v = V3(); let r = 30;
    for (let i = 0; i < 14; i++) {
      cam.position.set(t.x + Math.sin(az) * Math.cos(el) * r, Math.sin(el) * r, t.z + Math.cos(az) * Math.cos(el) * r); cam.lookAt(t); cam.updateMatrixWorld(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      [b[0], b[2]].forEach(x => [b[1], b[3]].forEach(z => [0, 2.35].forEach(y => { v.set(x, y, z).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); })));
      const mx = (x0 + x1) / 2 * tv * cam.aspect * r, my = ((y0 + y1) / 2 + .03) * tv * r / Math.max(.3, Math.sin(el)); t.x += Math.cos(az) * mx - Math.sin(az) * my; t.z += -Math.sin(az) * mx - Math.cos(az) * my;
      r *= Math.min(1.6, Math.max(.6, Math.max((x1 - x0) / 2 / .95, (y1 - y0) / 2 / .84) * k));
    }
    cam.position.set(t.x + Math.sin(az) * Math.cos(el) * r, Math.sin(el) * r, t.z + Math.cos(az) * Math.cos(el) * r); ctl.target.copy(t); };
  const f = (window.FX3D || {})[S.type.id], L = f && f.win.find(q => q[0] === 'L');
  if (kind === 'top') see(24, 89.9, 0, 1);
  else if (kind === 'eye' && L) { // 거실 안쪽에 서서 큰 창을 바라봄
    const mx = L[1] + L[3] / 2, my = L[2] + L[4] / 2, a = R3.toW(mx, my - 4.9 / PX), b = R3.toW(mx, my); walkOn(a[0], a[1], Math.atan2(a[0] - b[0], a[1] - b[1])); R3.dirty = true; return;
  } else if (kind === 'persp') see(34, 38, 24, 1);
  else if (kind === 'split') see(28, 61, -13, 1); // 나란히 보기: 평면과 같은 방향
  else see(26, 50, cam.aspect < .8 ? -62 : -34, 1);
  cam.updateProjectionMatrix(); ctl.update(); R3.dirty = true;
}

/* ---- 3D 실사판 7: 가구 ---- */
const FAB3 = new Set(['sofa1', 'sofa2', 'sofa3', 'sofa4', 'sofaL', 'sofaM', 'lounge', 'beanbag', 'footb', 'chairA', 'pouf', 'sofabed', 'daybed', 'petbed', 'rug', 'bedK', 'bedQ', 'bedSS', 'bedS', 'bedH', 'campch', 'curtain', 'tent', 'stroller', 'hamper', 'ottoman']);
const LEA3 = new Set(['recliner', 'massage', 'gaming', 'sofaR']);
const PNT3 = new Set(['fridge', 'fridge1', 'kimchi', 'dishw', 'washer', 'dryer', 'wtower', 'styler', 'purifier', 'aircon', 'robot', 'treadmill', 'bike', 'walltv', 'door1', 'door3', 'doorS', 'doorW', 'doorF', 'glassW', 'builtin', 'ward3', 'ward4', 'wardS', 'rack', 'hanger', 'syshanger', 'trolley', 'lamp', 'island', 'range', 'piano', 'oventw', 'winec', 'dehum', 'fan', 'cooler', 'desktop', 'sinkP', 'bikeR', 'slide', 'litter', 'yoga', 'pendant', 'pendant3', 'ceill', 'tlamp', 'arcl', 'rollb', 'fishtank', 'firep', 'dryrack', 'chair', ...Object.keys(ELEC6).filter(k => k !== 'massage')]);
function kit3(T, g, it) { // 모델 하나를 만들 때 쓰는 도구 모음
  const W = M(it.w), D = M(it.d), H = M(it.h), c = it.color, k = it.kind, stone = ['dineC6', 'tableC', 'dineR2', 'tableR', 'sidet'].includes(k) && hsl3(c).l > .8;
  const mk = LEA3.has(k) ? matLeather : FAB3.has(k) ? matFab : PNT3.has(k) ? (x => matPaint(x, .42)) : matWood;
  const base = stone ? matMarble() : mk(c), dark = mk(shade(c, -.2)), light = mk(shade(c, .4));
  const put = (ge, x, y, z, m) => { const b = new T.Mesh(ge, m || base); b.position.set(x, y, z); g.add(b); return b; };
  const q = { W, D, H, T, g, it, color: c, base, dark, light, white: matPaint('#f8f8f6', .5), black: matPaint('#2b2f33', .45), put,
    mat: x => matPaint(x, .6), paint: x => matPaint(x || c, .5), wood: x => matWood(x || c), fab: x => matFab(x || c), leather: x => matLeather(x || c), metal: x => matMetal(x), glass: matGlass, mirror: matMirror, sheer: matSheer, glow: (x, k2) => matGlow(x, k2),
    boxAt: (w, h, d, x, y, z, m, r) => { w = Math.max(.004, w); h = Math.max(.002, h); d = Math.max(.004, d); const s = Math.min(w, h, d), soft = (m || base).userData.soft; return put(softGeo(w, h, d, r != null ? r : soft ? Math.min(.05, s * .42) : s > .02 ? Math.min(.007, s * .2) : s * .1, soft && s > .07 && r == null ? s * .06 : 0), x, y, z, m); },
    soft: (w, h, d, x, y, z, m, r, p) => put(softGeo(Math.max(.01, w), Math.max(.01, h), Math.max(.01, d), r == null ? Math.min(w, h, d) * .4 : r, p == null ? Math.min(w, h, d) * .1 : p), x, y, z, m),
    cyl: (r, h, x, y, z, m) => put(new T.CylinderGeometry(r, r, h, r > .06 ? 40 : 16), x, y, z, m),
    cone: (r0, r1, h, x, y, z, m) => put(new T.CylinderGeometry(r1, r0, h, 36), x, y, z, m),
    ball: (r, x, y, z, m) => put(new T.SphereGeometry(r, 28, 20), x, y, z, m),
    tube: (pts, r, m) => { const v = pts.map(p => V3(p[0], p[1], p[2])), l = []; for (let i = 1; i < v.length; i++) if (v[i].distanceTo(v[i - 1]) > 1e-5) l.push(tubeGeo(v[i - 1], v[i], r, r, 10)); v.forEach(p => { const s = new T.SphereGeometry(r, 10, 8); s.translate(p.x, p.y, p.z); l.push(s); }); return put(mergeGeo(l), 0, 0, 0, m); },
    loft: (rings, x, y, z, m, seg) => put(loftGeo(rings, seg), x, y, z, m) };
  return q;
}
const hsl3 = c => { const h = {}; new THREE.Color(c).getHSL(h, THREE.SRGBColorSpace); return h; };
const tint3 = c => hsl3(c).l > .72 ? shade(c, -.12) : shade(c, .25);
/* 공통 부품 */
function seat3s(q, x0, w, d, z, n, o) { // 앉는 자리: 폭 w 를 n 칸으로
  const s = q.H * .5, bk = Math.min(.2, d * .24), p = w / n; o = o || {};
  for (let i = 0; i < n; i++) { const x = x0 + p * (i + .5); q.soft(p - .012, s * .42, d - bk * .7, x, s * .82, z + bk * .35, q.base, .045, .018); if (!o.noBack) q.soft(p - .03, q.H * .52, bk * .95, x, s * 1.02 + q.H * .25, z - d / 2 + bk * .95, q.base, .06, .03).rotation.x = -.12; }
}
function legs3s(q, w, d, h, x, z, m) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => q.cone(.012, .018, h, x + a * (w / 2 - .07), h / 2, z + b * (d / 2 - .07), m || q.wood('#6f5643'))); }
function pillow3(q, w, x, y, z, c, ry) { const p = q.soft(w, .13, w, x, y, z, q.fab(c), .06, .03); p.rotation.set(1.22, ry || 0, 0, 'YXZ'); return p; }
function sofa3s(q, n) {
  const arm = Math.min(.17, q.W * .12), s = q.H * .5, lh = .1;
  q.boxAt(q.W - .02, s * .45, q.D - .03, 0, lh + s * .22, 0, q.dark, .03); legs3s(q, q.W, q.D, lh, 0, 0); q.soft(q.W - .02, q.H * .74, .13, 0, lh + q.H * .37, -q.D / 2 + .07, q.base, .05, .006);
  [-1, 1].forEach(a => q.soft(arm, q.H * .66, q.D - .02, a * (q.W / 2 - arm / 2), lh + q.H * .33, 0, q.base, .05, .008)); seat3s(q, -q.W / 2 + arm, q.W - 2 * arm, q.D - .04, 0, n);
  if (n > 1) { pillow3(q, .42, -q.W / 2 + arm + .24, s + .27, -q.D * .1, tint3(q.color), .25); pillow3(q, .38, q.W / 2 - arm - .22, s + .25, -q.D * .1, '#c98f6b', -.25); }
}
function bedding3(q, x, w, z0, d, y, o) { // 매트리스 + 이불 + 베개. z0 = 머리 쪽 끝
  o = o || {}; const mh = o.mh || .22, zc = z0 + d / 2, two = w >= 1.35, cov = o.cover || shade(q.color, hsl3(q.color).l > .75 ? -.04 : .35), pw = two ? Math.min(.68, w * .43) : Math.min(.62, w * .72);
  q.soft(w, mh, d, x, y + mh / 2, zc, q.fab('#f6f4ef'), .05, .008); const t = y + mh, dv = d * .66;
  q.soft(w + .07, .085, dv, x, t + .025, z0 + d - dv / 2 + .02, q.fab(cov), .04, .02); [-1, 1].forEach(a => q.soft(.035, mh * .8, dv - .02, x + a * (w / 2 + .02), t - mh * .36, z0 + d - dv / 2 + .02, q.fab(cov), .015, 0)); q.soft(w + .06, mh * .8, .035, x, t - mh * .36, z0 + d + .025, q.fab(cov), .015, 0);
  q.soft(w + .075, .06, .26, x, t + .06, z0 + d - dv + .13, q.fab('#fbfaf6'), .028, .008); // 접은 이불깃
  const n = two ? 2 : 1; for (let i = 0; i < n; i++) { const px = x + (two ? (i ? 1 : -1) * w * .235 : 0); q.soft(pw, .15, .42, px, t + .1, z0 + .27, q.fab('#fdfcf9'), .07, .03).rotation.x = .24; q.soft(pw * .86, .13, .36, px, t + .16, z0 + .4, q.fab(tint3(cov)), .06, .025).rotation.x = .5; }
  if (!o.plain) q.soft(w + .09, .03, d * .2, x, t + .085, z0 + d * .84, q.fab('#b98d6a'), .012, .004);
}
function bed3s(q) {
  const wood = q.wood('#a98563'), hb = Math.max(q.H * 2.1, .95), ph = Math.max(.12, q.H - .24);
  q.boxAt(q.W, ph * .62, q.D - .03, 0, ph * .69, .01, wood, .012); q.boxAt(q.W * .86, ph * .4, q.D * .9, 0, ph * .2, 0, q.black);
  q.boxAt(q.W, hb, .05, 0, hb / 2, -q.D / 2 + .025, wood, .012); const n = Math.max(2, Math.round(q.W / .45)), p = (q.W - .06) / n; for (let i = 0; i < n; i++) q.soft(p - .008, hb * .5, .07, -q.W / 2 + .03 + p * (i + .5), hb * .7, -q.D / 2 + .075, q.fab(shade(q.color, -.1)), .03, .008);
  bedding3(q, 0, q.W - .08, -q.D / 2 + .11, q.D - .17, ph, { mh: q.H - ph });
}
// 문짝·서랍 앞판. rows = [높이비율, 칸수, 'd'문/'r'서랍]
function fronts3(q, o) {
  o = o || {}; const f = o.foot == null ? .06 : o.foot, y1 = q.H - (o.top || .02), z = q.D / 2, x0 = -q.W / 2, me = q.metal(o.metal || '#a9a39a');
  q.boxAt(q.W, q.H - f, q.D - .02, 0, f + (q.H - f) / 2, -.01, o.body || q.base, .006); if (f) q.boxAt(q.W - .05, f, q.D - .08, 0, f / 2, -.01, q.black);
  let y = f; const tot = o.rows.reduce((a, r) => a + r[0], 0);
  o.rows.forEach(([k, n, ty]) => { const h = (y1 - f) * k / tot, w = q.W / n; for (let i = 0; i < n; i++) { const cx = x0 + w * (i + .5); q.boxAt(w - .005, h - .005, .019, cx, y + h / 2, z - .009, o.front || q.base, .003); if (o.none) continue; if (ty === 'r') q.boxAt(Math.min(.16, w * .4), .012, .018, cx, y + h - .045, z + .009, me); else { const s = n === 1 ? 1 : i % 2 ? -1 : 1; q.boxAt(.012, Math.min(.32, h * .4), .018, cx + s * (w / 2 - .04), Math.min(y + h / 2, Math.max(1.05, y + h * .3)), z + .009, me); } } y += h; });
}
function books3(q, x0, x1, y, z, d, h, r) { let x = x0; const C = ['#b9785a', '#e4ddd2', '#5f7386', '#8d9a7b', '#d9b98a', '#3f4a55', '#c9c2b8', '#a65a4a']; while (x < x1 - .02) { const t = .018 + r() * .03, bh = h * (.62 + r() * .3); if (x + t > x1) break; q.boxAt(t - .002, bh, d * (.65 + r() * .2), x + t / 2, y + bh / 2, z, q.paint(C[r() * C.length | 0]), .002); x += t; if (r() < .08) x += .07; } }
function shelf3s(q) {
  const t = .022, n = Math.max(1, Math.round(q.H / .36)), st = (q.H - t) / n, m = Math.max(1, Math.round(q.W / .85)), sw = q.W / m, r = rng3(q.it.w + 7); q.boxAt(q.W - .01, q.H - .01, .008, 0, q.H / 2, -q.D / 2 + .006, q.dark);
  for (let i = 0; i <= n; i++) q.boxAt(q.W, t, q.D, 0, i * st + t / 2, 0, q.base); for (let j = 0; j <= m; j++) q.boxAt(t, q.H, q.D, -q.W / 2 + Math.min(q.W - t / 2, Math.max(t / 2, j * sw)), q.H / 2, 0, q.base);
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const x = -q.W / 2 + j * sw + t, k = r(); if (k < .62) books3(q, x + .01, x + (sw - 2 * t) * (.45 + r() * .5), i * st + t, 0, q.D * .8, st - t, r); else if (k < .85) q.boxAt(sw * .5, st * .55, q.D * .75, x + sw * .45, i * st + t + st * .275, 0, q.fab('#cdbda4'), .015); else q.loft([[0, .04, .04], [.06, .07, .07], [.13, .05, .05], [.16, .03, .03]], x + sw * .4, i * st + t, 0, q.paint('#e8e4dc')); }
}
function chair3s(q, x, z, ry, c) { // 식탁 의자
  const G = q.g, o = new q.T.Group(); q.g = o; const k = kit3(q.T, o, q.it), m = c || k.wood(shade(q.color, hsl3(q.color).l > .8 ? -.35 : -.05)), s = .45;
  k.soft(.43, .055, .42, 0, s, .01, k.fab('#e3dccf'), .025, .008); k.boxAt(.42, .02, .4, 0, s - .035, 0, m); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { const l = k.cone(.011, .016, s - .04, a * .175, (s - .04) / 2, b * .17, m); l.rotation.set(b * -.05, 0, a * .05); });
  [-1, 1].forEach(a => k.boxAt(.024, .38, .024, a * .18, s + .17, -.195, m).rotation.x = -.1); k.soft(.42, .17, .028, 0, s + .29, -.212, m, .012, .004).rotation.x = -.12; q.g = G; o.position.set(x, 0, z); o.rotation.y = ry; G.add(o);
}
function dining3(q, o) {
  o = o || {}; const leg = o.leg || q.dark; if (o.round) { q.loft([[q.H - .035, q.W / 2 - .02, q.D / 2 - .02, 0], [q.H - .02, q.W / 2, q.D / 2, 0], [q.H, q.W / 2, q.D / 2, 0], [q.H, .001, .001, 0]], 0, 0, 0, q.base, 56); if (q.W > 1.5) [-1, 1].forEach(a => q.cone(.2, .06, q.H - .035, a * q.W * .22, (q.H - .035) / 2, 0, leg)); else { q.cone(.09, .045, q.H - .04, 0, (q.H - .04) / 2, 0, leg); q.loft([[0, q.W * .28, q.W * .28], [.012, q.W * .28, q.W * .28], [.03, .08, .08]], 0, 0, 0, leg); } }
  else { q.boxAt(q.W, .032, q.D, 0, q.H - .016, 0, q.base, .008); q.boxAt(q.W - .16, .06, q.D - .16, 0, q.H - .062, 0, leg); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => q.cone(.02, .032, q.H - .03, a * (q.W / 2 - .06), (q.H - .03) / 2, b * (q.D / 2 - .06), leg)); }
  if (o.row) for (let i = 0; i < o.row; i++) { const x = q.W * (o.round ? .72 : 1) * ((i + .5) / o.row - .5); chair3s(q, x, -q.D / 2 - .1, 0); if (!o.one) chair3s(q, x, q.D / 2 + .1, Math.PI); }
  if (o.ring) for (let i = 0; i < o.ring; i++) { const a = i / o.ring * 6.2832 + (o.ring === 2 ? 0 : Math.PI / o.ring), r = q.W / 2 + .1; chair3s(q, Math.cos(a) * r, Math.sin(a) * r, -a - Math.PI / 2); }
  if (o.row || o.ring) { q.loft([[q.H, .05, .05], [q.H + .1, .075, .075], [q.H + .2, .04, .04], [q.H + .24, .045, .045]], 0, 0, 0, q.paint('#e9e4da')); const t = treeMesh('ball', 3, '#93a77c'); t.scale.setScalar(.55); t.position.set(0, q.H - .05, 0); q.g.add(t); }
}

/* ---- 3D 실사판 8: 제품별 모양 (있던 제품을 더 진짜처럼) ---- */
const ward3s = n => q => fronts3(q, { rows: [[1, Math.max(n, Math.round(q.W / .5)), 'd']] });
const fridge3s = (rows, metal) => q => fronts3(q, { rows, foot: .04, metal: metal || '#8f9498', top: .004, front: q.paint(q.color) });
const drumFront3 = (q, y, r) => { const z = q.D / 2; const ring = q.put(new q.T.TorusGeometry(r, .022, 12, 44), 0, y, z + .004, q.metal('#b4b9bd')); ring.castShadow = true; const gl = q.put(new q.T.SphereGeometry(r * .92, 32, 12, 0, 6.2832, 0, 1.1), 0, y, z - r * .21, q.paint('#1c2126')); gl.rotation.x = Math.PI / 2; gl.scale.y = .5; };
const flush6 = (f, k) => q => { const n = q.g.children.length; f({ ...q, D: q.D - k }); q.g.children.slice(n).forEach(c => c.position.z -= k / 2); }; // 문·손잡이까지 넣은 깊이가 제품 크기와 같게
const bodyBox3 = (q, r) => q.boxAt(q.W, q.H - .02, q.D, 0, q.H / 2 + .01, 0, q.base, r || .014);
const wash3 = q => { bodyBox3(q); q.boxAt(q.W * .96, .09, .012, 0, q.H - .07, q.D / 2 + .002, q.paint('#dfe2e4')); q.boxAt(q.W * .26, .045, .006, q.W * .18, q.H - .07, q.D / 2 + .009, q.black); q.cyl(.028, .03, -q.W * .05, q.H - .07, q.D / 2 + .015, q.metal()).rotation.x = Math.PI / 2; drumFront3(q, q.H * .45, Math.min(q.W, q.H) * .3); };
const pot3 = (q, r, h, c) => { q.loft([[0, r * .72, r * .72], [.01, r * .76, r * .76], [h * .96, r, r], [h, r * .99, r * .99], [h, r * .88, r * .88], [h * .9, r * .86, r * .86]], 0, 0, 0, q.mat(c || '#e7e2d8'), 40); q.cyl(r * .86, .01, 0, h * .9, 0, q.mat('#4d3b2c')); };
// 잎 한 장씩 심기: list = [뿌리[x,y,z], 방향각, 기울기(0=곧게), 길이, 폭]
function leaves3(q, tex, col, list, bend) {
  const m = leafMat(tex, col), P = [], N = [], U = [], a = V3(), up = V3(), sd = V3(), nr = V3(); bend = bend || 0;
  list.forEach(([o, az, tilt, L, w]) => {
    const n = 5, pts = []; let x = 0, y = 0, t = tilt; for (let i = 0; i <= n; i++) { pts.push([x, y, t]); x += Math.sin(t) * L / n; y += Math.cos(t) * L / n; t += bend / n; }
    const ca = Math.cos(az), sa = Math.sin(az); sd.set(-sa, 0, ca).multiplyScalar(w / 2);
    for (let i = 0; i < n; i++) { const V = [i, i + 1].map(k => { const [r, h, tt] = pts[k]; a.set(o[0] + ca * r, o[1] + h, o[2] + sa * r); nr.set(-ca * Math.cos(tt), Math.sin(tt), -sa * Math.cos(tt)); return [a.clone(), nr.clone(), k / n]; }); const [A, B] = V, q4 = [[A, -1], [A, 1], [B, 1], [A, -1], [B, 1], [B, -1]]; q4.forEach(([e, s]) => { P.push(e[0].x + sd.x * s, e[0].y, e[0].z + sd.z * s); N.push(e[1].x, e[1].y, e[1].z); U.push((s + 1) / 2, e[2]); }); }
  });
  const k = new q.T.Mesh(geoOf3(P, N, U), m); q.g.add(k); return k;
}
const growTree3 = (q, kind, seed, pr, ph, pc) => { const o = TREE3[kind], h = q.H - ph, s = h / o.h, sx = Math.min(q.W, q.D) / 2 / ((o.cone || o.rx) * 1.1); pot3(q, pr, ph, pc); const t = treeMesh(kind, seed); t.scale.set(Math.max(sx, s * .7), s, Math.max(sx, s * .7)); t.position.y = ph * .88; q.g.add(t); };
const PICT3 = ['#d9c7ae', '#b7c0b0', '#d3b7a4'];
const BETTER3 = {
  beanbag: q => { const a = q.W / 2, b = q.D / 2, h = q.H; q.loft([[0, a * .72, b * .74], [h * .06, a * .9, b * .92], [h * .3, a, b, 0, 2.2], [h * .52, a * .92, b * .84, -b * .06], [h * .72, a * .66, b * .5, -b * .28], [h * .9, a * .36, b * .26, -b * .42], [h * .98, a * .12, b * .1, -b * .46], [h, .001, .001, -b * .46]], 0, 0, 0, q.base, 48); for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3 + .5, c = Math.cos(t), s = Math.sin(t); q.tube([[c * a * .9, h * .06, s * b * .92], [c * a * 1.003, h * .3, s * b * 1.003], [c * a * .925, h * .52, -b * .06 + s * b * .845], [c * a * .665, h * .72, -b * .28 + s * b * .505], [c * a * .13, h * .975, -b * .46 + s * b * .11]], .004, q.dark); } },
  sofa1: q => sofa3s(q, 1), sofa2: q => sofa3s(q, 2), sofa3: q => sofa3s(q, 3), sofa4: q => sofa3s(q, 4),
  sofaL: q => { const t = .92, s = q.H * .5; q.boxAt(q.W - .02, s * .45, t, 0, .1 + s * .22, -q.D / 2 + t / 2, q.dark, .03); q.boxAt(t, s * .45, q.D - t, q.W / 2 - t / 2, .1 + s * .22, t / 2, q.dark, .03); legs3s(q, q.W, t, .1, 0, -q.D / 2 + t / 2); legs3s(q, t, q.D - t, .1, q.W / 2 - t / 2, t / 2); q.soft(q.W - .02, q.H * .74, .14, 0, .1 + q.H * .37, -q.D / 2 + .08, q.base, .05, .006); q.soft(.14, q.H * .74, q.D - .02, q.W / 2 - .08, .1 + q.H * .37, 0, q.base, .05, .006); q.soft(.16, q.H * .66, t, -q.W / 2 + .08, .1 + q.H * .33, -q.D / 2 + t / 2, q.base, .05, .008); seat3s(q, -q.W / 2 + .16, q.W - .16 - .14, t - .04, -q.D / 2 + t / 2 + .02, Math.max(2, Math.round(q.W / .85)));
    const d2 = q.D - t, n = Math.max(1, Math.round(d2 / .85)); for (let i = 0; i < n; i++) { const z = -q.D / 2 + t + d2 / n * (i + .5); q.soft(t - .16, s * .42, d2 / n - .012, q.W / 2 - .14 - (t - .16) / 2, s * .82, z, q.base, .045, .018); q.soft(.18, q.H * .5, d2 / n - .03, q.W / 2 - .22, s * 1.02 + q.H * .24, z, q.base, .06, .03); } pillow3(q, .42, -q.W * .3, s + .27, -q.D / 2 + t * .45, tint3(q.color), .2); pillow3(q, .4, q.W * .2, s + .26, -q.D / 2 + t * .45, '#c98f6b', -.2); },
  sofaM: q => { const t = Math.min(.95, q.D * .6), cw = Math.min(1, q.W * .34), s = q.H * .5; q.boxAt(q.W - cw, s * .45, t, -cw / 2, .1 + s * .22, -q.D / 2 + t / 2, q.dark, .03); q.boxAt(cw, s * .45, q.D - .02, q.W / 2 - cw / 2, .1 + s * .22, 0, q.dark, .03); legs3s(q, q.W, t, .1, 0, -q.D / 2 + t / 2); legs3s(q, cw, q.D, .1, q.W / 2 - cw / 2, 0); q.soft(q.W - .02, q.H * .74, .14, 0, .1 + q.H * .37, -q.D / 2 + .08, q.base, .05, .006); [-1, 1].forEach(a => q.soft(.17, q.H * .66, t, a * (q.W / 2 - .085), .1 + q.H * .33, -q.D / 2 + t / 2, q.base, .05, .008)); seat3s(q, -q.W / 2 + .17, q.W - cw - .17, t - .04, -q.D / 2 + t / 2 + .02, 2); q.soft(cw - .18, s * .42, q.D - .2, q.W / 2 - .17 - (cw - .18) / 2, s * .82, .08, q.base, .045, .018); q.soft(cw - .2, q.H * .52, .2, q.W / 2 - .17 - (cw - .18) / 2, s * 1.02 + q.H * .25, -q.D / 2 + .2, q.base, .06, .03); pillow3(q, .42, -q.W * .3, s + .27, -q.D / 2 + t * .45, tint3(q.color), .2); },
  bedK: bed3s, bedQ: bed3s, bedSS: bed3s, bedS: bed3s,
  dine4: q => dining3(q, { row: 2 }), dine6: q => dining3(q, { row: 3 }), dineR: q => dining3(q, { round: 1, ring: 4 }), dine2: q => dining3(q, { row: 1 }), dine8: q => dining3(q, { row: 4 }), dineC6: q => dining3(q, { row: 3, leg: q.black }), dineO: q => dining3(q, { round: 1, row: 3 }), dineR2: q => dining3(q, { round: 1, ring: 2, leg: q.black }), dineR6: q => dining3(q, { round: 1, ring: 6 }),
  dineB4: q => { dining3(q, { row: 2, one: 1 }); q.boxAt(q.W * .84, .035, .35, 0, .43, q.D / 2 + .1, q.base); [-1, 1].forEach(a => [-1, 1].forEach(b => q.cone(.014, .02, .41, a * q.W * .38, .205, q.D / 2 + .1 + b * .12, q.dark))); },
  table4: q => dining3(q), tableC: q => dining3(q, { leg: q.black }), tableR: q => dining3(q, { round: 1, leg: q.black }), tableF: q => dining3(q), bartable: q => dining3(q, { leg: q.black }), ctableR: q => dining3(q, { round: 1 }), sidet: q => dining3(q, { round: 1, leg: q.black }), console: q => dining3(q), ctable: q => { dining3(q); q.boxAt(q.W - .2, .018, q.D - .16, 0, q.H * .35, 0, q.base); q.boxAt(.26, .03, .19, -q.W * .22, q.H + .015, 0, q.paint('#b9785a')); q.boxAt(.23, .025, .17, -q.W * .22, q.H + .042, .01, q.paint('#ece6da')).rotation.y = .2; q.loft([[0, .05, .05], [.05, .1, .1], [.055, .095, .095], [.012, .05, .05]], q.W * .2, q.H, 0, q.paint('#8d9a7b')); },
  desk: q => { dining3(q); q.boxAt(q.W * .3, q.H - .14, q.D * .88, q.W * .3, (q.H - .14) / 2 + .06, 0, q.dark); [0, 1, 2].forEach(i => q.boxAt(q.W * .29, (q.H - .16) / 3 - .006, .016, q.W * .3, .07 + (q.H - .16) / 3 * (i + .5), q.D * .44 + .006, q.base, .003)); },
  vanity: q => { dining3(q); const m = q.cyl(Math.min(.32, q.W * .3), .02, 0, q.H + .4, -q.D / 2 + .05, q.base), k = q.cyl(Math.min(.3, q.W * .28), .022, 0, q.H + .4, -q.D / 2 + .052, q.mirror()); m.rotation.x = k.rotation.x = Math.PI / 2; q.boxAt(q.W * .9, .11, q.D * .85, 0, q.H - .09, 0, q.base); [[.03, .1, '#d9b98a'], [.02, .14, '#e9e4da'], [.024, .08, '#a9b3a0']].forEach(([r, h, c], i) => q.cyl(r, h, q.W * (.2 + i * .07), q.H + h / 2, -q.D * .2, q.paint(c))); },
  island: q => { q.boxAt(q.W - .08, q.H - .13, q.D - .08, 0, .09 + (q.H - .13) / 2, 0, q.base); q.boxAt(q.W - .16, .1, q.D - .16, 0, .05, 0, q.black); q.boxAt(q.W, .04, q.D, 0, q.H - .02, 0, matMarble(), .005); const n = Math.max(2, Math.round(q.W / .5)); for (let i = 1; i < n; i++) q.boxAt(.004, q.H - .16, .003, -q.W / 2 + q.W * i / n, .09 + (q.H - .13) / 2, q.D / 2 - .038, q.black); q.loft([[0, .08, .08], [.06, .15, .15], [.07, .145, .145], [.015, .07, .07]], -q.W * .22, q.H, 0, q.wood('#8a6a4f')); [[0, 0], [.07, .03], [-.05, .05]].forEach(([a, b]) => q.ball(.04, -q.W * .22 + a, q.H + .06, b, q.paint('#d98a3a'))); },
  chair: q => { const r = Math.min(q.W, q.D) * .44; for (let i = 0; i < 5; i++) { const a = i * 1.2566; q.tube([[0, .09, 0], [Math.cos(a) * r, .055, Math.sin(a) * r]], .014, q.black); q.ball(.026, Math.cos(a) * r, .026, Math.sin(a) * r, q.black); } q.cyl(.024, .34, 0, .25, 0, q.metal()); q.soft(q.W * .8, .08, q.D * .76, 0, .46, .02, q.fab(q.color), .03, .012); q.soft(q.W * .74, q.H - .56, .05, 0, .54 + (q.H - .56) / 2, -q.D * .36, q.fab(q.color), .022, .012).rotation.x = -.1; q.tube([[0, .4, -q.D * .2], [0, .5, -q.D * .42], [0, q.H * .75, -q.D * .4]], .016, q.black); [-1, 1].forEach(a => { q.tube([[a * q.W * .38, .44, -.05], [a * q.W * .45, .5, -.05], [a * q.W * .45, .66, -.03]], .012, q.black); q.soft(.06, .03, .26, a * q.W * .45, .675, 0, q.black, .012, 0); }); },
  chairD: q => { const s = Math.min(q.W / .45, q.D / .5), o = new q.T.Group(), G = q.g; q.g = o; chair3s(q, 0, .03, 0, q.base); q.g = G; o.scale.set(q.W / .45, q.H / .83, q.D / .5); G.add(o); },
  ward3: ward3s(2), ward4: ward3s(2), builtin: q => fronts3(q, { rows: [[1, Math.max(1, Math.round(q.W / .5)), 'd']], front: q.paint(q.color), body: q.paint(q.color) }), shoe: q => fronts3(q, { rows: [[.5, Math.max(1, Math.round(q.W / .4)), 'd'], [.5, Math.max(1, Math.round(q.W / .4)), 'd']] }),
  drawer: q => fronts3(q, { rows: [[1, 1, 'r'], [1, 1, 'r'], [1, 1, 'r'], [.7, 2, 'r']] }), chest5: q => fronts3(q, { rows: [[1, 1, 'r'], [1, 1, 'r'], [1, 1, 'r'], [1, 1, 'r'], [.8, 2, 'r']] }), night: q => { fronts3(q, { rows: [[1, 1, 'r'], [1, 1, 'r']], foot: .1 }); q.boxAt(.2, .025, .14, -.05, q.H - .006, .03, q.paint('#5f7386')); }, cabinet: q => fronts3(q, { rows: [[1.6, 2, 'd'], [.6, 2, 'r']] }),
  fridge: fridge3s([[1, 2, 'd']]), fridgeB: fridge3s([[.45, 2, 'd'], [.55, 2, 'd']]), fridge1: fridge3s([[1, 1, 'd']]), kimchi: q => { bodyBox3(q, .02); q.boxAt(q.W * .49, .05, q.D * .92, -q.W * .25, q.H - .01, .02, q.base, .015); q.boxAt(q.W * .49, .05, q.D * .92, q.W * .25, q.H - .01, .02, q.base, .015); q.boxAt(q.W * .24, .05, .006, 0, q.H * .84, q.D / 2 + .002, q.black); }, dishw: q => { bodyBox3(q); q.boxAt(q.W * .97, q.H - .14, .016, 0, q.H / 2 - .02, q.D / 2 + .004, q.base); q.tube([[-q.W * .38, q.H * .86, q.D / 2 + .035], [q.W * .38, q.H * .86, q.D / 2 + .035]], .009, q.metal()); },
  washer: wash3, dryer: wash3, wtower: q => { bodyBox3(q); drumFront3(q, q.H * .25, q.W * .32); drumFront3(q, q.H * .74, q.W * .32); q.boxAt(q.W * .96, .1, .012, 0, q.H * .5, q.D / 2 + .003, q.black); }, styler: q => { bodyBox3(q, .01); q.boxAt(q.W - .02, q.H - .06, .014, 0, q.H / 2 + .01, q.D / 2 + .004, q.mirror(), .003); },
  purifier: q => { const r = Math.min(q.W, q.D) / 2; q.loft([[0, r * .92, r * .92], [.02, r, r], [q.H - .03, r, r], [q.H, r * .94, r * .94], [q.H, r * .8, r * .8], [q.H - .03, r * .76, r * .76], [q.H - .03, .001, .001]], 0, 0, 0, q.base, 48); for (let i = 0; i < 16; i++) { const y = q.H * (.1 + i * .035), k = q.put(new q.T.TorusGeometry(r + .0005, .0025, 6, 48), 0, y, 0, q.paint('#b9bec2')); k.rotation.x = Math.PI / 2; } q.cyl(r * .3, .004, 0, q.H - .026, 0, q.black); }, aircon: q => { const r = Math.min(q.W, q.D) / 2; q.loft([[0, r * 1.05, r * 1.05], [.03, r * 1.05, r * 1.05], [.05, r * .9, r * .9], [q.H - .03, r * .9, r * .9], [q.H, r * .8, r * .8], [q.H, .001, .001]], 0, 0, 0, q.base, 48); [.62, .78, .92].forEach(k => { const t = q.put(new q.T.TorusGeometry(.085, .012, 10, 36), 0, q.H * k - .02, r * .88, q.metal('#c5c9cc')), b = q.cyl(.078, .01, 0, q.H * k - .02, r * .88, q.black); b.rotation.x = Math.PI / 2; }); },
  shelf: shelf3s, tv: q => { fronts3(q, { rows: [[1, Math.max(2, Math.round(q.W / .6)), 'd']], foot: .08, none: 1 }); if (tvOn6(q.it)) return; const w = Math.min(1.45, q.W * .72), h = w * .565; q.boxAt(w * .3, .015, .2, 0, q.H - .008, 0, q.black); q.boxAt(.06, .08, .03, 0, q.H + .03, -.02, q.black); q.boxAt(w, h, .035, 0, q.H + .06 + h / 2, 0, q.black); q.boxAt(w - .02, h - .02, .003, 0, q.H + .06 + h / 2, .0185, mt3('screen', { color: '#10151b', roughness: .12, envMapIntensity: 1.3 })); },
  walltv: q => { q.boxAt(q.W * .4, q.H * .4, q.D * .45, 0, q.H / 2, -q.D / 2 + q.D * .225, q.mat('#6b7178')); q.boxAt(q.W, q.H, q.D * .55, 0, q.H / 2, q.D / 2 - q.D * .275, q.black); q.boxAt(q.W - .018, q.H - .018, .004, 0, q.H / 2, q.D / 2 + .001, mt3('screen', { color: '#10151b', roughness: .12, envMapIntensity: 1.3 })); },
  rug: q => { q.boxAt(q.W, .012, q.D, 0, .007, 0, q.fab(q.color), .005); const c = q.fab(shade(q.color, -.22)), i = .1; [-1, 1].forEach(a => { q.boxAt(q.W - 2 * i, .0135, .018, 0, .0075, a * (q.D / 2 - i), c, .002); q.boxAt(.018, .0135, q.D - 2 * i, a * (q.W / 2 - i), .0075, 0, c, .002); }); },
  crib: q => { const w = q.wood(q.color); q.boxAt(q.W, .03, q.D, 0, .3, 0, w); q.soft(q.W - .07, .12, q.D - .07, 0, .375, 0, q.fab('#f8f6f0'), .04, .01); [-1, 1].forEach(a => { q.boxAt(.03, .05, q.D, a * (q.W / 2 - .015), q.H - .025, 0, w); for (let z = -q.D / 2 + .08; z < q.D / 2 - .05; z += .085) q.cyl(.009, q.H - .32, a * (q.W / 2 - .015), .3 + (q.H - .32) / 2, z, w); q.boxAt(q.W, q.H - .1, .025, 0, .1 + (q.H - .1) / 2, a * (q.D / 2 - .013), w); [-1, 1].forEach(b => q.boxAt(.04, q.H, .04, a * (q.W / 2 - .02), q.H / 2, b * (q.D / 2 - .02), w)); }); q.soft(q.W * .8, .05, q.D * .5, 0, .45, q.D * .18, q.fab('#c5d3dc'), .02, .01); },
  hanger: q => { const m = q.metal('#8d969e'); [-1, 1].forEach(s => { q.tube([[s * (q.W / 2 - .03), .02, 0], [s * (q.W / 2 - .03), q.H - .03, 0]], .014, m); q.tube([[s * (q.W / 2 - .03), .02, -q.D / 2 + .03], [s * (q.W / 2 - .03), .02, q.D / 2 - .03]], .014, m); }); q.tube([[-q.W / 2 + .03, q.H - .03, 0], [q.W / 2 - .03, q.H - .03, 0]], .014, m); q.boxAt(q.W - .08, .018, q.D * .8, 0, .16, 0, q.wood('#b89b78')); clothes3(q, -q.W / 2 + .1, q.W / 2 - .1, q.H - .05, Math.min(.46, q.D * .9), q.H * .5); },
  piano: q => { const m = matPaint(q.color, .12); q.boxAt(q.W, q.H, q.D * .5, 0, q.H / 2, -q.D * .25, m, .01); q.boxAt(q.W, .16, q.D * .5, 0, .66, q.D * .22, m, .01); q.boxAt(q.W * .92, .02, .14, 0, .75, q.D * .36, q.white, .003); for (let i = 0; i < 36; i++) if (![2, 6].includes(i % 7)) q.boxAt(.011, .012, .085, -q.W * .44 + q.W * .88 / 36 * (i + 1), .765, q.D * .33, q.black, .002); [-1, 1].forEach(a => q.boxAt(.06, .6, .06, a * (q.W / 2 - .05), .3, q.D * .42, m)); q.boxAt(q.W * .5, .25, .015, 0, .95, .02, m).rotation.x = -.2; },
  doghouse: q => { const h = q.H * .62; q.boxAt(q.W, h, q.D, 0, h / 2, 0, q.base); [-1, 1].forEach(a => { const r = q.boxAt(q.W * .66, .03, q.D * 1.06, a * q.W * .26, h + (q.H - h) * .48, 0, q.dark); r.rotation.z = -a * Math.atan2(q.H - h, q.W * .52); }); const k = q.cyl(q.W * .22, .01, 0, h * .45, q.D / 2 + .002, q.black); k.rotation.x = Math.PI / 2; q.boxAt(q.W * .44, h * .45, .01, 0, h * .225, q.D / 2 + .002, q.black); },
  mirror: q => { const o = new q.T.Group(), G = q.g; q.g = o; const k = kit3(q.T, o, q.it); k.boxAt(q.W, q.H, .035, 0, q.H / 2, 0, q.base, .012); k.boxAt(q.W - .05, q.H - .05, .006, 0, q.H / 2, .018, q.mirror(), .002); o.rotation.x = -.09; o.position.z = q.D * .2; q.g = G; G.add(o); q.tube([[0, q.H * .75, 0], [0, .01, -q.D / 2 + .02]], .012, q.base); },
  lamp: q => { q.loft([[0, q.W * .36, q.W * .36], [.02, q.W * .36, q.W * .36], [.03, .02, .02]], 0, 0, 0, q.black, 40); q.cyl(.011, q.H - .3, 0, (q.H - .3) / 2, 0, q.black); q.loft([[q.H - .32, q.W * .5, q.W * .5], [q.H, q.W * .36, q.W * .36]], 0, 0, 0, mt3('shade', { color: '#fff3d8', emissive: '#ffd99a', emissiveIntensity: .55, side: q.T.DoubleSide, roughness: .9 }), 44); q.ball(.05, 0, q.H - .2, 0, q.glow('#ffe2ae', 2)); },
  plant: q => growTree3(q, 'ball', 1, Math.min(q.W, q.D) * .32, Math.min(.36, q.H * .36))
};
function clothes3(q, x0, x1, top, w, len) { // 걸린 옷
  const C = ['#9fb3c8', '#cbb59a', '#7d8a78', '#e4ddd2', '#5b6b7a', '#b9785a', '#f1eee8'], r = rng3(q.it.w + 3); for (let x = x0; x <= x1; x += .055 + r() * .03) { const h = len * (.7 + r() * .3), c = q.fab(C[r() * C.length | 0]); q.soft(.035, h, w * (.82 + r() * .16), x, top - .06 - h / 2, 0, c, .016, .008); q.tube([[x, top + .015, 0], [x, top - .04, 0]], .003, q.metal()); }
}
BETTER3.syshanger = q => { const n = Math.max(1, Math.round(q.W / .8)), sw = q.W / n, m = q.metal('#6d7378'), wd = q.wood('#c9ab86'); for (let i = 0; i <= n; i++) q.boxAt(.03, q.H, .03, -q.W / 2 + Math.min(q.W - .02, Math.max(.02, i * sw)), q.H / 2, -q.D / 2 + .03, m); q.boxAt(q.W, .022, q.D * .9, 0, q.H - .25, 0, wd); for (let i = 0; i < n; i++) { const x0 = -q.W / 2 + i * sw; if (i === n - 1 && n > 1) { q.boxAt(sw - .05, .75, q.D * .88, x0 + sw / 2, .4, 0, wd); [.2, .44, .68].forEach(y => { q.boxAt(sw - .06, .225, .014, x0 + sw / 2, y - .03, q.D * .44 + .008, wd, .003); q.boxAt(.14, .01, .016, x0 + sw / 2, y + .05, q.D * .44 + .02, m); }); [1.15, 1.5].forEach(y => q.boxAt(sw - .05, .02, q.D * .85, x0 + sw / 2, y, 0, wd)); [0, 1, 2].forEach(k => q.soft(.26, .05, .3, x0 + sw * .4, 1.19 + k * .052, 0, q.fab(['#e4ddd2', '#9fb3c8', '#cbb59a'][k]), .02, .005)); } else { q.tube([[x0 + .03, q.H - .34, 0], [x0 + sw - .03, q.H - .34, 0]], .013, m); clothes3(q, x0 + .1, x0 + sw - .1, q.H - .35, Math.min(.46, q.D * .88), q.H * .45); } } };
function furniture3D(T, it) {
  const inner = new T.Group(), k = SAME[it.kind] || it.kind, q = kit3(T, inner, it), f = (k !== it.kind && ELEC6[it.kind] && (BETTER3[k] || MODEL3[k])) || BETTER3[it.kind] || MODEL3[it.kind] || BETTER3[k] || MODEL3[k];
  try { if (f) f(q); else q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base); } catch (e) { console.error('3D 모형 오류', it.kind, e); while (inner.children.length) inner.remove(inner.children[0]); q.g = inner; q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base); }
  const g = bake3(inner), el = it.elev != null ? it.elev : it.kind === 'walltv' ? TV_CENTER - it.h / 2 : (KIND[it.kind] && KIND[it.kind].elev) || 0;
  g.position.set(M(it.x), M(el), M(it.y)); g.rotation.y = -it.rot * Math.PI / 180; if (it.flip) g.scale.x = -1; g.userData.kind = it.kind; return g;
}
function tall3(T, G) { // 냉장고장: 냉장고·김치냉장고를 넣은 칸은 비우고, 남는 폭과 위쪽만 장으로
  const f = (window.FX3D || {})[baseType(S.type).id], K = R3.tallM; if (!f || !K) return; const g = new T.Group();
  const box = (x0, z0, x1, z1, y0, y1, m, r) => { const k = new T.Mesh(softGeo(x1 - x0, y1 - y0, z1 - z0, r == null ? .005 : r), m); k.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(k); };
  fxRects6(f.tall).forEach(R => {
    const x0 = M(R.x1) + .009, x1 = M(R.x2) - .009, z0 = M(R.y1) + .009, z1 = M(R.y2) - .009, hor = x1 - x0 > z1 - z0, a0 = hor ? x0 : z0, a1 = hor ? x1 : z1;
    const at = (a, b, y0, y1, m, k) => hor ? box(a, z0 + k, b, z1 - k, y0, y1, m) : box(x0 + k, a, x1 - k, b, y0, y1, m);
    const cabi = (a, b, y0, y1) => { at(a, b, y0, y1, K.cab, 0); const n = Math.max(1, Math.round((b - a) / .62)); for (let i = 1; i < n; i++) { const t = a + (b - a) * i / n; at(t - .002, t + .002, y0 + .01, y1 - .01, K.gap, -.002); } };
    let a = a0; S.items.filter(it => !it.hidden && !(it.elev > 0) && it.h > 700 && !FLAT.has(it.kind) && it.x > R.x1 && it.x < R.x2 && it.y > R.y1 && it.y < R.y2).map(it => { const b = bbox(it); return { h: M(it.h), a: M(hor ? b.x1 : b.y1) - .012, b: M(hor ? b.x2 : b.y2) + .012 }; }).sort((p, q) => p.a - q.a).forEach(s => {
      const e = Math.min(a1, s.b), b = Math.max(a, s.a); if (b - a > .1) { cabi(a, b, .06, 2.25); at(a, b, 0, .06, K.gap, .02); } if (e - b > .1 && s.h < 2.05) cabi(b, e, s.h + .04, 2.25); a = Math.max(a, e);
    });
    if (a1 - a > .1) { cabi(a, a1, .06, 2.25); at(a, a1, 0, .06, K.gap, .02); }
  });
  if (g.children.length) G.add(bake3(g));
}
function sync3DFurniture() { if (!R3) return; const { T, groups } = R3; clearGroup(groups.tall); tall3(T, groups.tall); clearGroup(groups.furn); S.items.forEach(it => { if (!it.hidden) groups.furn.add(furniture3D(T, it)); }); WK3.solids = null; R3.dirty = true; }
Object.entries({ washer: .055, dryer: .055, wtower: .055, dishw: .044 }).forEach(([k, v]) => { BETTER3[k] = flush6(BETTER3[k], v); });
window.__p3 = { get R3() { return R3; }, cardSVG, CATALOG, MODEL3, BETTER3, ICON2, KIND, camPreset, furniture3D, get wallOpacity() { return wallOpacity; }, set wallOpacity(v) { wallOpacity = v; applyWallOpacity(); }, Q3, get WK3() { return WK3; }, solids3, free3: (x, z, r) => free3(x, z, r), go3: (x, z) => go3(x, z) }; // 점검용

/* ---- 3D 실사판 9: 집 안 걸어 다니기 (사람 눈높이) ----
   끌면 고개 돌리기, 바닥을 톡 누르면 그쪽으로 걷기, 버튼·화살표·WASD·바퀴·두 손가락으로 앞뒤. 벽·붙박이·가구는 못 지나감. */
const WALK3 = { eye: 1.55, r: .2, v: 1.35, turn: 1.6 }; // 눈높이 m, 몸 반지름 m, 걷는 빠르기 m/s, 도는 빠르기 rad/s
const WK3 = { on: false, x: 0, z: 0, yaw: 0, pitch: 0, vf: 0, vs: 0, vt: 0, push: 0, step: [0, 0, 0], held: {}, keys: new Set(), ptr: new Map(), goal: null, solids: null, foot: null, hint: 0 };
const flat4 = v => !v ? [] : typeof v[0] === 'number' ? [v.slice(0, 4)] : v.map(q => q.slice(0, 4));
function solids3() { // 부딪히는 것들: 가운데(m), 반 크기, 방향
  const f = (window.FX3D || {})[S.type.id] || {}, L = [], F = [], toBox = q => { const a = R3.toW(q[0], q[1]), b = R3.toW(q[0] + q[2], q[1] + q[3]); return { x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, hw: Math.abs(a[0] - b[0]) / 2, hd: Math.abs(a[1] - b[1]) / 2, c: 1, s: 0 }; };
  [f.w, (f.win || []).filter(q => q[0] !== 'D').map(q => q.slice(1)), f.ent, showVar ? f.var : null, f.duct, f.counter, f.isl, S.fix.tall ? f.tall : null, f.shoe, f.pan, f.tub, f.wc, f.basin, f.sinkv, f.ledge, f.ac, S.fix.boiler ? boilerPx() : null, S.fix.closet ? closetPx(S.type.id) : null].forEach(v => flat4(v).forEach(q => L.push(toBox(q))));
  [f.foot, (f.win || []).filter(q => q[0] === 'D').map(q => q.slice(1))].forEach(v => flat4(v).forEach(q => F.push(toBox(q))));
  S.items.forEach(it => { // 문·커튼처럼 얇은 것, 깔개, 머리 위에 걸린 것은 지나감
    if (it.hidden || FLAT.has(it.kind) || /^door|curtain/.test(it.kind) || Math.min(it.w, it.d) < 200 || (it.elev || 0) > 1700 || (it.elev || 0) + it.h < 150) return;
    const a = it.rot * Math.PI / 180; L.push({ x: M(it.x), z: M(it.y), hw: M(it.w) / 2, hd: M(it.d) / 2, c: Math.cos(a), s: Math.sin(a), item: 1 });
  });
  WK3.solids = L; WK3.foot = F;
}
function sd3(b, x, z) { // 상자까지 거리(안쪽이면 음수)와 밀어낼 방향
  const dx = x - b.x, dz = z - b.z, lx = dx * b.c + dz * b.s, lz = -dx * b.s + dz * b.c, qx = Math.abs(lx) - b.hw, qz = Math.abs(lz) - b.hd; let d, nx, nz;
  if (qx > 0 && qz > 0) { d = Math.hypot(qx, qz); nx = qx / d * Math.sign(lx); nz = qz / d * Math.sign(lz); }
  else if (qx > qz) { d = qx; nx = Math.sign(lx) || 1; nz = 0; } else { d = qz; nx = 0; nz = Math.sign(lz) || 1; }
  return [d, nx * b.c - nz * b.s, nx * b.s + nz * b.c];
}
const inFoot3 = (x, z) => WK3.foot.some(b => sd3(b, x, z)[0] <= .01);
const free3 = (x, z, r) => inFoot3(x, z) && WK3.solids.every(b => sd3(b, x, z)[0] >= (r || WALK3.r) - .002);
function near3(x, z) { // 가구 속이면 가장 가까운 빈자리에서 시작
  if (free3(x, z)) return [x, z];
  for (let r = .1; r < 6; r += .1) for (let i = 0, n = Math.ceil(r * 40); i < n; i++) { const a = i / n * 6.2832, p = [x + Math.cos(a) * r, z + Math.sin(a) * r]; if (free3(...p)) return p; }
  return [x, z];
}
function go3(dx, dz) { // 조금씩 가며 부딪히면 벽을 따라 미끄러짐
  if (!WK3.solids) solids3();
  const n = Math.ceil(Math.hypot(dx, dz) / .04); if (!n) return 0; dx /= n; dz /= n; const x0 = WK3.x, z0 = WK3.z;
  const stuck = WK3.solids.filter(b => sd3(b, WK3.x, WK3.z)[0] < WALK3.r - .01), L = stuck.length ? WK3.solids.filter(b => !stuck.includes(b)) : WK3.solids; // 가구를 몸 위에 놓았을 때는 빠져나올 수 있게
  for (let i = 0; i < n; i++) {
    let x = WK3.x + dx, z = WK3.z + dz;
    for (let k = 0; k < 4; k++) { let hit = false; L.forEach(b => { const [d, nx, nz] = sd3(b, x, z), p = WALK3.r - d; if (p > 1e-4) { x += nx * p; z += nz * p; hit = true; } }); if (!hit) break; }
    if (Math.hypot(x - WK3.x, z - WK3.z) > .12 || !inFoot3(x, z) || L.some(b => sd3(b, x, z)[0] < WALK3.r - .004)) break;
    WK3.x = x; WK3.z = z;
  }
  return Math.hypot(WK3.x - x0, WK3.z - z0);
}
/* 누르고 있으면 계속, 톡 누르면 한 걸음(40cm)이나 한 번 돌기(20°) */
const STEP3 = { f: [0, 1], b: [0, -1], r: [1, 1], l: [1, -1], tl: [2, 1], tr: [2, -1] };
function press3(k) { if (WK3.keys.has(k)) return; WK3.keys.add(k); const q = STEP3[k]; if (q && WK3.step[q[0]] * q[1] < 0) WK3.step[q[0]] = 0; WK3.held[k] = [performance.now(), WK3.x, WK3.z, WK3.yaw, q ? Math.abs(WK3.step[q[0]]) : 0]; if (k !== 'fast') { WK3.goal = null; WK3.push = 0; } }
function release3(k, cancel) {
  if (!WK3.keys.delete(k)) return; const h = WK3.held[k], q = STEP3[k]; delete WK3.held[k]; if (cancel || !h || !q || performance.now() - h[0] > 450) return;
  const [i, dir] = q, full = i === 2 ? .35 : .4, moved = i === 2 ? Math.abs(WK3.yaw - h[3]) : Math.hypot(WK3.x - h[1], WK3.z - h[2]), done = Math.max(0, moved - (h[4] - Math.abs(WK3.step[i]))), max = 1.6; WK3[['vf', 'vs', 'vt'][i]] = 0;
  WK3.step[i] = Math.max(-max, Math.min(max, (WK3.step[i] * dir > 0 ? WK3.step[i] : 0) + dir * Math.max(0, full - done)));
}
const fov3 = () => R3.cam.aspect < 1 ? 76 : 64;
function pose3() { const c = R3.cam, f = fov3(); if (c.fov !== f) { c.fov = f; c.updateProjectionMatrix(); } c.position.set(WK3.x, WALK3.eye, WK3.z); c.rotation.set(WK3.pitch, WK3.yaw, 0, 'YXZ'); }
function walkOn(x, z, yaw) {
  solids3(); [WK3.x, WK3.z] = near3(x, z); Object.assign(WK3, { on: true, yaw, pitch: -.07, vf: 0, vs: 0, vt: 0, push: 0, step: [0, 0, 0], held: {}, goal: null }); WK3.keys.clear(); WK3.ptr.clear(); R3.ctl.enabled = false; pose3(); walkUI(true);
}
function walkOff() { if (!WK3.on) return; WK3.on = false; WK3.keys.clear(); WK3.ptr.clear(); WK3.goal = null; if (WK3.ring) WK3.ring.visible = false; if (R3) R3.ctl.enabled = true; walkUI(); }
function walkUI(hint) {
  const on = WK3.on && S.mode === '3d'; $('walkpad').classList.toggle('show', on); $('bCamEye').classList.toggle('on', on); if (!on) WK3.keys.clear();
  clearTimeout(WK3.hint); $('walkhint').classList.toggle('show', !!(on && hint)); if (on && hint) { if (innerWidth <= 900) hideRightMobile(); WK3.hint = setTimeout(() => $('walkhint').classList.remove('show'), 6000); }
}
function walk3(dt) {
  dt = Math.min(.14, dt); const K = WK3.keys, h = k => K.has(k) ? 1 : 0, fast = h('fast') ? 1.8 : 1;
  let f = h('f') - h('b'), s = h('r') - h('l'), t = h('tl') - h('tr'); if (f && s) { f *= .71; s *= .71; }
  const ease = (a, b) => { const v = a + (b - a) * Math.min(1, dt * 11); return Math.abs(v - b) < .004 ? b : v; };
  WK3.vf = ease(WK3.vf, f * fast); WK3.vs = ease(WK3.vs, s * fast); WK3.vt = ease(WK3.vt, t);
  WK3.yaw += WK3.vt * WALK3.turn * dt; if (f || s || WK3.push) WK3.goal = null;
  const V = WALK3.v * dt, sn = Math.sin(WK3.yaw), cs = Math.cos(WK3.yaw); let a = WK3.vf * V, b = WK3.vs * V;
  if (WK3.push) { const p = Math.sign(WK3.push) * Math.min(Math.abs(WK3.push), V * 2.2); a += p; WK3.push -= p; if (Math.abs(WK3.push) < .002) WK3.push = 0; }
  const take = (i, m) => { const v = WK3.step[i]; if (!v) return 0; const p = Math.sign(v) * Math.min(Math.abs(v), m); WK3.step[i] = Math.abs(v - p) < .002 ? 0 : v - p; return p; };
  a += take(0, V * 1.15); b += take(1, V * 1.15); WK3.yaw += take(2, WALK3.turn * dt * 1.2);
  if (a || b) go3(-sn * a + cs * b, -cs * a - sn * b);
  if (WK3.goal) {
    const g = WK3.goal, dx = g.x - WK3.x, dz = g.z - WK3.z, d = Math.hypot(dx, dz), v = Math.min(d, V * 1.5 * Math.min(1, d / .5 + .2)), m = d > .02 ? go3(dx / d * v, dz / d * v) : 0;
    g.slow = m < v * .25 ? (g.slow || 0) + dt : 0; if (d <= .03 || g.slow > .25) WK3.goal = null;
  }
  if (WK3.ring) WK3.ring.visible = !!WK3.goal;
  pose3();
}
function tap3(cx, cy) { // 누른 바닥으로 걷기. 벽이나 하늘을 누르면 그쪽으로 몇 걸음
  const r = R3.renderer.domElement.getBoundingClientRect(), c = R3.cam; c.updateMatrixWorld();
  const p = V3((cx - r.left) / r.width * 2 - 1, 1 - (cy - r.top) / r.height * 2, .5).unproject(c).sub(c.position), l = Math.hypot(p.x, p.z) || 1; let d = p.y < 0 ? l * WALK3.eye / -p.y : 9; d = Math.min(d, p.y < -.02 * l ? 9 : 2);
  WK3.push = 0; WK3.step = [0, 0, 0]; WK3.goal = { x: c.position.x + p.x / l * d, z: c.position.z + p.z / l * d };
  if (!WK3.ring) { const T = THREE; WK3.ring = new T.Mesh(new T.RingGeometry(.1, .15, 36).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xb5563a, transparent: true, opacity: .8, depthWrite: false })); WK3.ring.position.y = .03; R3.scene.add(WK3.ring); }
  WK3.ring.position.set(WK3.goal.x, .03, WK3.goal.z); WK3.ring.visible = true;
}
function bindWalk3(cv) {
  const P = WK3.ptr, gap = () => { const [a, b] = [...P.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }; let moved = false, d0 = 0;
  cv.addEventListener('pointerdown', e => {
    if (!WK3.on || (e.pointerType === 'mouse' && e.button > 0)) return; if (e.isPrimary) { P.clear(); moved = false; } if (P.size > 1) return;
    try { cv.setPointerCapture(e.pointerId); } catch (x) {} P.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY }); if (P.size === 2) { moved = true; d0 = gap(); }
  });
  cv.addEventListener('pointermove', e => {
    const p = P.get(e.pointerId); if (!WK3.on || !p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (!moved && Math.hypot(e.clientX - p.sx, e.clientY - p.sy) < (e.pointerType === 'mouse' ? 4 : 8)) return; moved = true; p.x = e.clientX; p.y = e.clientY;
    if (P.size === 2) { const d = gap(); WK3.push = Math.max(-2, Math.min(2, WK3.push + (d - d0) * .012)); d0 = d; return; }
    const k = R3.cam.fov * Math.PI / 180 / cv.clientHeight * (e.pointerType === 'mouse' ? 1.2 : 1.6); WK3.yaw += dx * k; WK3.pitch = Math.max(-1.25, Math.min(1.1, WK3.pitch + dy * k)); // 화면을 손으로 잡아 끄는 느낌
  });
  const up = e => { const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); if (WK3.on && e.type === 'pointerup' && !moved) tap3(e.clientX, e.clientY); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { if (!WK3.on) return; e.preventDefault(); const u = e.deltaMode ? 30 : 1; WK3.push = Math.max(-2, Math.min(2, WK3.push - e.deltaY * u * .003)); }, { passive: false });
}
const KEY3 = { ArrowUp: 'f', KeyW: 'f', ArrowDown: 'b', KeyS: 'b', ArrowLeft: 'tl', ArrowRight: 'tr', KeyQ: 'tl', KeyE: 'tr', KeyA: 'l', KeyD: 'r', ShiftLeft: 'fast', ShiftRight: 'fast' };
function keys3() { // 걷는 동안 화살표는 가구가 아니라 사람을 움직임
  addEventListener('keydown', e => { const k = KEY3[e.code]; if (!k || !WK3.on || S.mode !== '3d' || e.ctrlKey || e.metaKey || e.altKey || /^(input|textarea|select)$/i.test(e.target.tagName || '')) return; press3(k); if (k !== 'fast') { e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener('keyup', e => { const k = KEY3[e.code]; if (k) release3(k); }, true); addEventListener('blur', () => WK3.keys.clear());
  $('walkpad').querySelectorAll('button').forEach(b => {
    const k = b.dataset.w, off = e => { release3(k, e.type !== 'pointerup' && e.type !== 'keyup'); b.classList.remove('hold'); };
    b.addEventListener('pointerdown', e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) {} press3(k); b.classList.add('hold'); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => b.addEventListener(n, off)); b.addEventListener('contextmenu', e => e.preventDefault());
    b.addEventListener('keydown', e => { if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); e.stopPropagation(); press3(k); } }); b.addEventListener('keyup', off); b.addEventListener('blur', off);
  });
}
