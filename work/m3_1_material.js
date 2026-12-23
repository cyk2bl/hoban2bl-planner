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
