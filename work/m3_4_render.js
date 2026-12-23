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
  const groups = { plan: new T.Group(), furn: new T.Group(), gard: new T.Group() }; scene.add(groups.gard, groups.plan, groups.furn);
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
  const vs = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', un = () => ({ a: { value: null }, b: { value: null }, k: { value: 0 } });
  const addM = new T.ShaderMaterial({ uniforms: un(), vertexShader: vs, fragmentShader: 'uniform sampler2D a,b; uniform float k; varying vec2 vUv; void main(){ gl_FragColor = vec4(mix(texture2D(a,vUv).rgb, min(texture2D(b,vUv).rgb, vec3(6.)), k), 1.); }', depthTest: false, depthWrite: false, toneMapped: false });
  const outM = new T.ShaderMaterial({ uniforms: un(), vertexShader: vs, fragmentShader: `uniform sampler2D a,b; uniform float k; varying vec2 vUv; void main(){ vec3 c = mix(texture2D(a,vUv).rgb, texture2D(b,vUv).rgb, k); vec2 d = vUv - .5; c *= 1. - dot(d,d) * .28; float l = dot(c, vec3(.3,.59,.11)); c = mix(vec3(l), c, 1.1); gl_FragColor = vec4(max(c, 0.), 1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`, depthTest: false, depthWrite: false });
  R3 = { T, renderer, scene, cam, ctl, sun, sky, hemi, groups, running: false, typeId: null, wallMat: null, capMat: null, n: 0, still: 0, dirty: true, sunDir: V3(-.72, .92, .34).normalize(), c: V3(), ext: 16, sig: '' };
  const pass = (m, target) => { quad.material = m; renderer.setRenderTarget(target); renderer.render(qs, qc); renderer.setRenderTarget(null); };
  const aim = (l, dir, k) => { l.position.copy(R3.c).addScaledVector(dir, 45); l.target.position.copy(R3.c); l.intensity = k; };
  R3.fit = () => { [sun, sky].forEach(l => { const s = l.shadow.camera, e = R3.ext; s.left = s.bottom = -e; s.right = s.top = e; s.near = 5; s.far = 90; s.updateProjectionMatrix(); }); };
  R3.plain = plain; R3.present = () => { if (plain) { renderer.setRenderTarget(null); renderer.render(scene, cam); return; } outM.uniforms.a.value = live.texture; outM.uniforms.b.value = acc[0].texture; outM.uniforms.k.value = R3.n ? Math.min(1, R3.n / 26) ** 1.5 : 0; pass(outM, null); };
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
