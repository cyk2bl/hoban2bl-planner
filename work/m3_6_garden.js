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
    const f = (window.FX3D || {})[t.id]; if (f) { house3(T, f, groups.plan); varWalls3(T, f, groups.plan); }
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
  const p = planSize(), { cam, ctl } = R3; resize3D();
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
  ctl.minDistance = kind === 'eye' ? .05 : .4;
  if (kind === 'top') see(24, 89.9, 0, 1);
  else if (kind === 'eye' && L) { // 거실 안쪽에 서서 큰 창을 바라봄
    const mx = L[1] + L[3] / 2, my = L[2] + L[4] / 2, a = R3.toW(mx, my - 4.9 / PX), b = R3.toW(mx, my); cam.fov = 64; cam.position.set(a[0], 1.55, a[1]); ctl.target.set(a[0] + (b[0] - a[0]) * .45, 1.2, a[1] + (b[1] - a[1]) * .45);
  } else if (kind === 'persp') see(34, 38, 24, 1);
  else see(26, 50, cam.aspect < .8 ? -62 : -34, 1);
  cam.updateProjectionMatrix(); ctl.update(); R3.dirty = true;
}
