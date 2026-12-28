/* ========== 5. 3D 연결: 나란히 보기, 실시간 맞춤, 마감재, 3D에서 가구 고르고 끌기 ========== */
Object.assign(Q3, PHONE3 ? { frames: 96, dpr: 1.6, sunMap: 2048, skyMap: 1024 } : { frames: 120, dpr: 1.6, sunMap: 3072, skyMap: 1536 });
const on3 = () => S.vm !== '2d' && !!R3 && R3.typeId;
let s3t = 0, reT = 0, sel3 = null;
function sync3() { if (!on3() || s3t) return; s3t = requestAnimationFrame(() => { s3t = 0; if (!on3()) return; sync3DFurniture(); mark3(); }); }
const vis3 = () => S.items.filter(i => !i.hidden), elev3 = it => it.elev != null ? it.elev : it.kind === 'walltv' ? TV_CENTER - it.h / 2 : (KIND[it.kind] && KIND[it.kind].elev) || 0;
function live3(L, rebuild) { // 끄는 동안 3D도 같이 움직임
  if (!on3()) return; const V = vis3(), C = R3.groups.furn.children;
  if (rebuild || C.length !== V.length) { if (!reT) reT = setTimeout(() => { reT = 0; if (on3()) { sync3DFurniture(); mark3(); } }, 90); return; }
  L.forEach(it => { const g = C[V.indexOf(it)]; if (g) { g.position.set(M(it.x), M(elev3(it)), M(it.y)); g.rotation.y = -it.rot * Math.PI / 180; } }); WK3.solids = null; mark3(); R3.dirty = true;
}
function mark3() { // 고른 가구 테두리
  if (!R3) return; if (sel3) { R3.scene.remove(sel3); sel3.traverse(n => { if (n.geometry) n.geometry.dispose(); }); sel3 = null; } R3.dirty = true;
  const L = selItems().filter(i => !i.hidden); if (!on3() || !L.length || WK3.on) return; const T = THREE; sel3 = new T.Group(); mark3.m = mark3.m || new T.LineBasicMaterial({ color: 0xc2532f, depthTest: false, transparent: true, toneMapped: false }); mark3.f = mark3.f || new T.MeshBasicMaterial({ color: 0xc2532f, transparent: true, opacity: .55, depthWrite: false, side: T.DoubleSide });
  L.forEach(it => { const w = M(it.w) + .04, h = M(it.h) + .03, d = M(it.d) + .04, g = new T.Group(), b = new T.BoxGeometry(w, h, d), e = new T.LineSegments(new T.EdgesGeometry(b), mark3.m); b.dispose(); e.position.y = h / 2; e.renderOrder = 9; g.add(e);
    const s = new T.Shape(); const R = (x, k) => { x.moveTo(-w / 2 - k, -d / 2 - k); x.lineTo(w / 2 + k, -d / 2 - k); x.lineTo(w / 2 + k, d / 2 + k); x.lineTo(-w / 2 - k, d / 2 + k); }; R(s, .035); const o = new T.Path(); R(o, 0); s.holes.push(o); const f = new T.Mesh(new T.ShapeGeometry(s).rotateX(-Math.PI / 2), mark3.f); f.position.y = .012 - M(elev3(it)); g.add(f);
    g.position.set(M(it.x), M(elev3(it)), M(it.y)); g.rotation.y = -it.rot * Math.PI / 180; g.traverse(n => { n.castShadow = n.receiveShadow = false; n.raycast = () => {}; }); sel3.add(g); });
  R3.scene.add(sel3);
}

/* ---- 붙박이장·보일러·키친핏 장 ---- */
const tallAll = tall3; tall3 = (T, G) => { G.userData.fix = 'tall'; if (S.fix.tall) tallAll(T, G); };
function fix3(T, f, group) { // 집 묶음 안에 따로 넣어 두고 켜고 끈다 (좌표는 원래 방향)
  const id = S.type.id, q = closetPx(id), side = q[4] === 'r', b = boilerPx(), w = b[2] * PX, d = b[3] * PX, g = new T.Group(), white = matPaint('#eceeee', .4), met = matMetal('#a9aeb2'), add = (ge, m, x, y, z) => { const k = new T.Mesh(ge, m); k.position.set(x, y, z); g.add(k); return k; };
  add(softGeo(w, .75, d, .015), white, 0, 1.475, 0); const hor = d < w, L = Math.max(w, d); for (let i = -1.5; i < 2; i++) add(new T.CylinderGeometry(.011, .011, .3, 10), met, hor ? i * L * .18 : 0, .96, hor ? 0 : i * L * .18); add(new T.CylinderGeometry(.045, .045, .3, 18), met, 0, 1.98, 0);
  const bo = bake3(g); bo.position.set((b[0] + b[2] / 2) * PX, 0, (b[1] + b[3] / 2) * PX);
  const cl = furniture3D(T, { kind: 'builtin', x: (q[0] + q[2] / 2) * PXM, y: (q[1] + q[3] / 2) * PXM, w: CLW - 6, d: CLD - 6, h: FIXZ.closet[1], rot: side ? 90 : 0, color: f.tone ? '#f0ece4' : '#e4dacb' });
  R3.fix = { closet: cl, boiler: bo }; R3.fixAt = id + b; Object.entries(R3.fix).forEach(([n, o]) => { o.visible = S.fix[n]; o.userData.fix = n; group.add(o); });
}
function fixSync() { // 있고 없고가 바뀌었으면 평면·3D·단추를 다시 맞춘다
  const k = JSON.stringify([S.type.id, S.fix, boilerPx()]); if (fixSync.k === k && (!R3 || !R3.fix || Object.keys(R3.fix).every(n => R3.fix[n].visible === S.fix[n]))) return; fixSync.k = k; need(true);
  if (R3 && R3.fix && R3.typeId && R3.fixAt.startsWith(S.type.id) && R3.fixAt !== S.type.id + boilerPx()) { const w = new THREE.Group(); Object.values(R3.fix).forEach(o => w.add(o)); clearGroup(w); fix3(THREE, FX3D[S.type.id], R3.groups.plan); applyWallOpacity(); }
  if (R3 && R3.fix) { Object.keys(R3.fix).forEach(n => R3.fix[n].visible = S.fix[n]); clearGroup(R3.groups.tall); tall3(THREE, R3.groups.tall); WK3.solids = null; R3.dirty = true; } if (tab === 'deco') renderDeco(); if ($('popView').classList.contains('on')) { const y = $('popView').scrollTop; popView(); $('popView').scrollTop = y; }
}

/* ---- 바닥재·벽 색 ---- */
const rgb3 = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const planksC = c => (x, w, h) => { // 색을 바꾼 마루
  const rows = 8, rh = h / rows, len = w / 2, b = rgb3(c), dark = b[0] + b[1] + b[2] < 400, seam = dark ? 'rgba(20,12,8,.55)' : 'rgba(70,50,34,.4)';
  for (let j = 0; j < rows; j++) { const off = (j * .37 % 1) * len; for (let i = -1; i < 3; i++) { const id = (i + 2) % 2, r = rng3(j * 91 + id * 17 + 3), p = off + i * len, k = .92 + r() * .15, wm = (r() - .5) * 8; x.save(); x.beginPath(); x.rect(p, j * rh, len, rh); x.clip(); x.fillStyle = `rgb(${b[0] * k + wm},${b[1] * k},${b[2] * k - wm})`; x.fillRect(p, j * rh, len, rh); for (let n = 0; n < 46; n++) { const y = j * rh + r() * rh, a = r() * 3.5, ph = r() * 6, f = .004 + r() * .006; x.strokeStyle = r() < .7 ? `rgba(60,38,22,${.04 + r() * .09})` : `rgba(255,246,230,${.04 + r() * .09})`; x.lineWidth = .6 + r() * 1.8; x.beginPath(); for (let q = 0; q <= len; q += 32) x.lineTo(p + q, y + Math.sin(q * f + ph) * a); x.stroke(); } x.restore(); x.fillStyle = seam; x.fillRect(p, j * rh, 1.6, rh); } x.fillStyle = seam; x.fillRect(0, j * rh, w, 1.6); }
};
const herringC = c => (x, w, h) => { // 90×450mm 조각. 한 장 = 900×900mm
  const b = rgb3(c), u = w / 10; x.fillStyle = `rgb(${b.map(v => v * .8 | 0)})`; x.fillRect(0, 0, w, h);
  const put = (px, py, ww, hh, id, up) => { const r = rng3(id * 131 + 7), k = .9 + r() * .2; x.fillStyle = `rgb(${b.map(v => Math.min(255, v * k | 0))})`; x.fillRect(px + 1, py + 1, ww - 2, hh - 2); x.strokeStyle = 'rgba(60,38,22,.12)'; x.lineWidth = 1; for (let n = 0; n < 9; n++) { const t = r(); x.beginPath(); if (up) { x.moveTo(px + ww * t, py + 2); x.lineTo(px + ww * t, py + hh - 2); } else { x.moveTo(px + 2, py + hh * t); x.lineTo(px + ww - 2, py + hh * t); } x.stroke(); } };
  for (let j = -10; j < 20; j++) for (let n = -2; n < 3; n++) { const ox = (j + n * 10) * u, oy = j * u, id = ((j % 10) + 10) % 10; put(ox, oy, u * 5, u, id, false); put(ox + 5 * u, oy, u, u * 5, id + 20, true); }
};
const FLOOR3 = { oak: '#dcc09a', natural: '#c79f70', walnut: '#8a6348', ash: '#b7b1a8' };
function floorTex3(id) {
  if (FLOOR3[id]) return [tex3('fl_' + id, 2048, 1024, [2.4, 1.2], planksC(FLOOR3[id])), .42, 1.1];
  if (id === 'herring') return [tex3('fl_h', 1024, 1024, [.9, .9], herringC('#cfae83')), .4, 0];
  if (id === 'porcelain') return [tex3('fl_p', 1024, 1024, [1.2, 1.2], drawTile(2, [222, 217, 208], '#c4beb3', .03)), .34, 0];
  if (id === 'marble') return [tex3('fl_m', 1024, 1024, [1.2, 1.2], (x, w, h, r) => { drawMarble([240, 238, 234], '148,144,138')(x, w, h, r); x.fillStyle = 'rgba(178,173,165,.9)'; [0, w / 2].forEach(v => { x.fillRect(v, 0, 2.5, h); x.fillRect(0, v, w, 2.5); }); }), .14, 0];
  return null;
}
function finish3() {
  if (!R3 || !R3.wallMat) return; R3.wallMat.color.set(S.finish.wall); const tone = FX3D[S.type.id].tone, m = MT3['floor' + tone]; if (m) { if (!m.userData.orig) m.userData.orig = [m.map, m.roughness, m.bumpScale, m.bumpMap]; const t = floorTex3(S.finish.floor), o = m.userData.orig; [m.map, m.roughness, m.bumpScale] = t || o; const bp = t && !t[2] ? null : o[3]; if (m.bumpMap !== bp) m.bumpMap = bp; m.needsUpdate = true; } R3.dirty = true;
}
function open3() { build3D(); if (!R3) return false; if (!open3.on) { open3.on = true; bind3(); keys3(); R3.ctl.screenSpacePanning = false; R3.ctl.addEventListener('change', () => { placeMini(); tag3(); }); mini.addEventListener('wheel', e => { if (S.vm !== '3d') return; e.preventDefault(); R3.renderer.domElement.dispatchEvent(new WheelEvent('wheel', { deltaX: e.deltaX, deltaY: e.deltaY, deltaMode: e.deltaMode, clientX: e.clientX, clientY: e.clientY, ctrlKey: e.ctrlKey, bubbles: true, cancelable: true })); }, { passive: false }); $('bCamAll').onclick = () => { camPreset(S.vm === 'split' ? 'split' : 'iso', true); placeMini(); }; } finish3(); mark3(); return true; }
function shut3() { if (R3) R3.running = false; walkOff(); }
function setVar(on) { showVar = on; base = null; if (R3 && R3.varG) { R3.varG.visible = on; WK3.solids = null; R3.dirty = true; } need(true); if (S.path) runPath(); }

/* ---- 3D 가운데 옮기기: 두 번 누르면 그 자리가 가운데로, 두 번째에 누른 채 끌면 집이 손을 따라온다 ----
   가운데를 옮긴 뒤에는 비스듬히·앞에서·위에서를 눌러도 그 자리와 크기를 지키고, '집 전체'를 누르면 처음으로 돌아간다. */
const mid3 = { home: null, id: null, go: 0, half: 5, wait: 0 }, CAM3 = { top: [24, 89.9, 0], persp: [34, 38, 24], split: [28, 61, -13], iso: [26, 50, -34] };
const moved3 = () => !!(R3 && mid3.home && mid3.id === R3.typeId && Math.hypot(R3.ctl.target.x - mid3.home.x, R3.ctl.target.z - mid3.home.z) > .3);
const half3 = () => Math.tan(R3.cam.fov * Math.PI / 360) * R3.cam.position.distanceTo(R3.ctl.target); // 가운데에서 보이는 높이의 절반(m)
function tag3() { $('bCamAll').hidden = WK3.on || !moved3(); }
function shift3(dx, dz) { // 각도와 크기는 그대로, 가운데만 옮긴다 (집에서 1m 넘게는 못 벗어남)
  const t = R3.ctl.target, c = R3.cam.position, b = R3.rect || [0, 0, 20, 20], x = clamp(t.x + dx, b[0] - 1, b[2] + 1), z = clamp(t.z + dz, b[1] - 1, b[3] + 1); c.x += x - t.x; c.z += z - t.z; t.x = x; t.z = z; R3.cam.updateMatrixWorld();
}
function glide3(dx, dz) { const id = ++mid3.go, t0 = performance.now(); let k0 = 0; (function f() { if (id !== mid3.go || WK3.on || !on3()) return; const u = Math.min(1, (performance.now() - t0) / 380), k = 1 - (1 - u) ** 3; shift3(dx * (k - k0), dz * (k - k0)); k0 = k; placeMini(); if (u < 1) requestAnimationFrame(f); else tag3(); })(); }
function center3(x, z, y) { // 그 점(m)이 화면 한가운데에 오게
  const t = R3.ctl.target, c = R3.cam.position, d = V3().subVectors(t, c); let ax = t.x, az = t.z; if (d.y / d.length() < -.08) { const s = ((y || 0) - c.y) / d.y; ax = c.x + d.x * s; az = c.z + d.z * s; } glide3(x - ax, z - az);
}
const camAll = camPreset; camPreset = function (kind, all) {
  const at = CAM3[kind], keep = !all && moved3(); mid3.go++;
  if (kind === 'eye' && keep) { const t = R3.ctl.target, c = R3.cam.position; if (roomAt(t.x * 1000, t.z * 1000)) { mid3.half = half3(); walkOn(t.x, t.z, Math.atan2(c.x - t.x, c.z - t.z)); R3.dirty = true; tag3(); return; } } // 보던 방에서 걷기 시작
  if (!at || !keep) { camAll(kind); if (at) { mid3.home = R3.ctl.target.clone(); mid3.id = R3.typeId; } tag3(); return; }
  const { cam, ctl } = R3, t = ctl.target, h = WK3.on ? mid3.half : half3(); resize3D(); walkOff(); const fov = at[0], el = at[1] * Math.PI / 180, az = (kind === 'iso' && cam.aspect < .8 ? -62 : at[2]) * Math.PI / 180, r = clamp(h / Math.tan(fov * Math.PI / 360), ctl.minDistance, ctl.maxDistance); t.y = 0;
  cam.fov = fov; cam.position.set(t.x + Math.sin(az) * Math.cos(el) * r, Math.sin(el) * r, t.z + Math.cos(az) * Math.cos(el) * r); cam.updateProjectionMatrix(); ctl.update(); R3.dirty = true; tag3();
};
function hint3() { if (store.get('hint3', 0)) return; store.set('hint3', 1); toast('보고 싶은 자리를 두 번 누르면 가운데로 와요. 두 번째에 누른 채 끌어도 돼요', 5000); }

/* ---- 3D 화면에서 가구를 톡 누르면 고르고, 고른 가구를 끌면 옮긴다 ---- */
function bind3() {
  const cv = R3.renderer.domElement, box = $('v3d'), ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), P = new Map(); let q = null, tap = null, pull = null, late = 0; cv.style.touchAction = 'none';
  const aim = e => { const r = cv.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v2, R3.cam); }, shown = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; }, fixOf = o => { for (; o; o = o.parent) if (o.userData.fix) return o.userData.fix; return null; }, hit = e => { aim(e); const L = ray.intersectObjects([R3.groups.furn, R3.groups.tall, ...(wallOpacity > .4 ? Object.values(R3.fix || {}) : [R3.groups.plan])], true); for (const h of L) { if (!shown(h.object)) continue; const fx = fixOf(h.object); if (fx) return { fix: fx, p: h.point }; let o = h.object; while (o && o.parent !== R3.groups.furn && o.parent) o = o.parent; if (o && o.parent === R3.groups.furn) return { it: vis3()[R3.groups.furn.children.indexOf(o)], p: h.point }; if (h.point.y < 2.2) return { p: h.point }; } return null; };
  const onFloor = (e, y) => { aim(e); const d = ray.ray.direction, o = ray.ray.origin; if (d.y > -.02) return null; const t = (y - o.y) / d.y; return { x: (o.x + d.x * t) * 1000, y: (o.z + d.z * t) * 1000 }; };
  box.addEventListener('pointerdown', e => {
    if (e.target !== cv) return; closePops(); if (e.isPrimary) P.clear(); P.set(e.pointerId, 1); if (WK3.on || e.button) return; if (P.size > 1) { if (q && q.go) { q.grp.forEach((i, n) => Object.assign(i, q.st[n])); live3(q.grp); drag = null; need(); } q = pull = tap = null; return; }
    const dbl = tap && e.timeStamp - tap.t < 400 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < (e.pointerType === 'mouse' ? 9 : 28); tap = null;
    if (dbl) { clearTimeout(late); mid3.wait = 0; const h = hit(e), y = h ? h.p.y : 0, f = onFloor(e, y) || (h ? { x: h.p.x * 1000, y: h.p.z * 1000 } : null); q = null; mid3.go++; pull = { x: e.clientX, y: e.clientY, f, py: y }; hideMini(); e.stopPropagation(); e.preventDefault(); try { box.setPointerCapture(e.pointerId); } catch (x) {} return; }
    const h = hit(e); q = { x: e.clientX, y: e.clientY, h, t: performance.now(), before: snap() };
    if (h && h.it && S.sel.includes(h.it.id) && !h.it.lock) { const f = onFloor(e, h.p.y); if (f) { Object.assign(q, grab(selItems().filter(i => !i.lock && !i.hidden))); q.f = f; q.py = h.p.y; e.stopPropagation(); e.preventDefault(); try { box.setPointerCapture(e.pointerId); } catch (x) {} } }
  }, true);
  box.addEventListener('pointermove', e => { if (pull) { if (!pull.go && Math.hypot(e.clientX - pull.x, e.clientY - pull.y) < 6) return; pull.go = true; cv.style.cursor = 'grabbing'; const f = pull.f && onFloor(e, pull.py); if (f) shift3(clamp((pull.f.x - f.x) / 1000, -2, 2), clamp((pull.f.y - f.y) / 1000, -2, 2)); return; } if (!q || !q.grp) return; if (!q.go && Math.hypot(e.clientX - q.x, e.clientY - q.y) < 7) return; if (!q.go) { q.go = true; hideMini(); drag = { type: 'move', moved: true, touch: true }; } const f = onFloor(e, q.py); if (!f) return; drag.guide = moveBy(q.grp, q.st, q.box, clamp(f.x - q.f.x, -2e4, 2e4), clamp(f.y - q.f.y, -2e4, 2e4)); live3(q.grp); need(); }, true);
  const up = e => { P.delete(e.pointerId); if (pull) { const u = pull; pull = null; cv.style.cursor = ''; if (!u.go && u.f && e.type === 'pointerup') center3(u.f.x / 1000, u.f.y / 1000, u.py); placeMini(); tag3(); return; } const d = q; q = null; if (!d) return; if (d.go) { drag = null; if (e.type === 'pointercancel') { d.grp.forEach((i, n) => Object.assign(i, d.st[n])); live3(d.grp); } else commit(d.before); panelSel(true); placeMini(); need(); return; } if (e.type === 'pointerup' && !WK3.on && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8 && performance.now() - d.t < 600) { if (performance.now() - d.t < 350) { tap = { x: e.clientX, y: e.clientY, t: e.timeStamp }; mid3.wait = performance.now() + 380; setTimeout(placeMini, 400); } const had = S.sel.length, f = d.h ? null : wallOpacity > .4 ? onFloor(e, 0) : null; select(d.h && d.h.it ? [d.h.it.id] : []); clearTimeout(late); if (d.h && d.h.fix) late = setTimeout(() => flipFix(d.h.fix), 400); else if (!had && !(d.h && d.h.it)) late = setTimeout(() => tapFloor3(d.h, f), 400); /* 두 번 누르기인지 잠깐 기다림 */ } };
  box.addEventListener('pointerup', up, true); box.addEventListener('pointercancel', up, true); box.addEventListener('contextmenu', e => e.preventDefault());
  let lx = 0, lz = 0, ly = 0; (function me() { requestAnimationFrame(me); if (WK3.on && S.vm === 'split' && (lx !== WK3.x || lz !== WK3.z || ly !== WK3.yaw)) { lx = WK3.x; lz = WK3.z; ly = WK3.yaw; need(); } })();
}
function drawMe(g) { // 나란히 보기에서 걷는 중이면 평면도에 내 자리 표시
  if (!WK3.on || S.vm !== 'split') return; const p = toScreen(WK3.x * 1000, WK3.z * 1000), a = Math.atan2(-Math.cos(WK3.yaw), -Math.sin(WK3.yaw)), R = Math.max(46, 2600 * S.view.k), gr = g.createRadialGradient(p.x, p.y, 4, p.x, p.y, R); gr.addColorStop(0, 'rgba(23,113,138,.45)'); gr.addColorStop(1, 'rgba(23,113,138,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(p.x, p.y); g.arc(p.x, p.y, R, a - .56, a + .56); g.closePath(); g.fill(); g.fillStyle = TEAL; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(p.x, p.y, 9, 0, 7); g.fill(); g.stroke();
}
