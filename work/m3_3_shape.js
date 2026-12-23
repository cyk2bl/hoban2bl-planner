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
