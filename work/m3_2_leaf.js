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
