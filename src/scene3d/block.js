// The estate as one block of stone. It splits into the shares the calculator reports (window 'estate' events). Renders only when something moves.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MAX = 7, LEN = 6, HGT = 1.18, DEP = 1.5, R = 0.035;

const breathe = () => new Promise((r) => setTimeout(r, 0)); // splits the start into short tasks so taps stay responsive
async function start() {
  const stage = document.querySelector('#stage'), labs = document.querySelector('#labs'); if (!stage) return;
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.debug.checkShaderErrors = false; r.setClearColor(0, 0); r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.0; r.shadowMap.enabled = true; r.shadowMap.type = T.VSMShadowMap;
  await breathe();
  const small = innerWidth < 700, scene = new T.Scene(), cam = new T.PerspectiveCamera(11, 1, 1, 120);

  // light: soft daylight from above, a weak fill from the right, the sun from the left. No light map: computing one blocked the page for up to 2 s.
  scene.add(new T.HemisphereLight(0xffffff, 0xb9b4aa, 1.55)); { const f = new T.DirectionalLight(0xffffff, 0.55); f.position.set(6, 2.5, 5); scene.add(f); }
  const sun = new T.DirectionalLight(0xfff6ea, 2.0); sun.position.set(-4.5, 6.5, 4.2); sun.castShadow = true; sun.shadow.mapSize.set(small ? 512 : 1024, small ? 512 : 1024); sun.shadow.radius = 14; sun.shadow.blurSamples = small ? 10 : 20; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -6, right: 8, top: 5, bottom: -5, near: 1, far: 22 }); scene.add(sun);
  const floor = new T.Mesh(new T.PlaneGeometry(40, 20), new T.ShadowMaterial({ opacity: 0.13, color: 0x2a2620 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  await breathe();
  // soft contact shadow under every piece
  const cs = document.createElement('canvas'); cs.width = 256; cs.height = 128; { const g = cs.getContext('2d'); g.filter = 'blur(13px)'; g.fillStyle = '#1f1b16'; g.fillRect(34, 34, 188, 60); }
  const contactTex = new T.CanvasTexture(cs);

  // stone: warm grey with fine grain and slow bands that run through the whole block; cut faces are polished ink blue
  const noise = `
    float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
    float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n3(p);p=p*2.03+7.1;a*=.5;}return s;}`;
  const base = new RoundedBoxGeometry(1, HGT, DEP, small ? 2 : 4, R), P0 = base.attributes.position.array.slice();
  const pieces = [];
  for (let i = 0; i < MAX; i++) {
    const g = base.clone(), u = { uOff: { value: 0 }, uL: { value: 0 }, uR: { value: 0 } };
    const m = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62, metalness: 0 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uOff,uL,uR;varying vec3 vE;varying float vCut;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvE=position+vec3(uOff,0.,0.);vCut=normal.x>0.?normal.x*uR:-normal.x*uL;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vE;varying float vCut;float gCut;' + noise)
        .replace('#include <color_fragment>', `#include <color_fragment>
          gCut=smoothstep(.93,.97,vCut);
          float band=fb(vec3(vE.x*.55+vE.y*.5,vE.y*2.6-vE.x*.35,vE.z*.8));
          float grain=n3(vE*70.)*.5+n3(vE*150.)*.5;
          float vein=smoothstep(.035,.0,abs(fb(vE*vec3(.9,1.5,1.1)+3.7)-.47));
          vec3 st=mix(vec3(.60,.575,.53),vec3(.77,.75,.71),smoothstep(.25,.7,band));st*=.93+.13*grain;st=mix(st,vec3(.47,.44,.40),vein*.38);
          float pit=smoothstep(.70,.95,n3(vE*vec3(30.,95.,30.))*n3(vE*vec3(7.,20.,7.)+9.)*1.7);st*=1.-pit*.22;
          vec3 ink=vec3(.022,.056,.60)*(.94+.12*fb(vE*4.));
          diffuseColor.rgb=mix(st,ink,gCut);`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(.6+.16*grain,.48,gCut);');
    };
    const mesh = new T.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; mesh.position.y = HGT / 2; mesh.visible = false; scene.add(mesh);
    const c = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: contactTex, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false })); c.rotation.x = -Math.PI / 2; c.position.y = 0.004; scene.add(c);
    pieces.push({ mesh, g, u, c, w: 0, from: 0, to: 0 });
  }
  function shape(p, w) { const a = p.g.attributes.position, d = (w - 1) / 2; for (let i = 0; i < P0.length; i += 3) a.array[i] = P0[i] + (P0[i] > 0 ? d : -d); a.needsUpdate = true; p.g.boundingSphere = null; }

  let W = 1, H = 1, gap = 0, gapFrom = 0, gapTo = 0, t0 = 0, dur = 0, raf = 0, az = 0, azT = 0, last = 0, inView = true;
  pieces[0].w = 1;
  const ease = (x) => 1 - Math.pow(1 - x, 4);
  function layout() {
    const vis = pieces.filter((p) => p.w > 0.004), n = vis.length, g = gap * (n > 5 ? 0.8 : 1), body = LEN - g * (n - 1); let x = -LEN / 2, off = -LEN / 2; const sum = vis.reduce((a, p) => a + p.w, 0) || 1;
    pieces.forEach((p) => { p.mesh.visible = p.c.visible = false; });
    vis.forEach((p, i) => { const w = Math.max(2.2 * R, body * p.w / sum); shape(p, w); p.mesh.visible = p.c.visible = true; p.mesh.position.x = x + w / 2; p.u.uOff.value = off + w / 2; p.u.uL.value = i ? 1 : 0; p.u.uR.value = i < n - 1 ? 1 : 0; p.c.position.x = x + w / 2; p.c.scale.set(w * 1.36 + 0.12, DEP * 2.13, 1); x += w + g; off += w; });
  }
  const v = new T.Vector3();
  function draw() {
    layout();
    const narrow = W < 640, tall = narrow ? 1.7 : 1, a = (narrow ? -0.2 : -0.36) + az, el = narrow ? 0.3 : 0.33, half = LEN / 2 + (narrow ? 0.1 : 0.42), asp = W / H, tan = Math.tan(cam.fov * Math.PI / 360);
    const D = Math.max((half * Math.cos(a) + 0.5) / (tan * asp) + 1.2, (narrow ? 1.5 : 1.22) / tan);
    pieces.forEach((p) => { p.mesh.scale.y = tall; p.mesh.position.y = HGT * tall / 2; });
    cam.position.set(Math.sin(-a) * Math.cos(el) * D, Math.sin(el) * D, Math.cos(a) * Math.cos(el) * D); cam.lookAt(0, HGT * tall * 0.42, 0); cam.aspect = asp; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    r.render(scene, cam);
    pieces.forEach((p, i) => { const l = labs.children[i]; if (!l) return; const w = p.g.attributes.position; if (!p.mesh.visible) { l.style.opacity = 0; return; }
      let hw = 0; for (let k = 0; k < w.array.length; k += 3) hw = Math.max(hw, w.array[k]);
      v.set(p.mesh.position.x - hw, HGT * tall / 2, DEP / 2).project(cam); const x0 = (v.x + 1) / 2 * W; const y0 = v.y; v.set(p.mesh.position.x + hw, HGT * tall / 2, DEP / 2).project(cam); const x1 = (v.x + 1) / 2 * W, y = (1 - (y0 + v.y) / 2) / 2 * H;
      l.style.transform = `translate(${((x0 + x1) / 2).toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; l.classList.toggle('slim', x1 - x0 < 62); l.style.opacity = dur ? Math.min(1, gap / 0.08) : 1; });
  }
  function frame(t) {
    raf = 0; let busy = false;
    if (dur) { const k = Math.min(1, (t - t0) / dur), e = ease(Math.max(0, k)); pieces.forEach((p) => { p.w = p.from + (p.to - p.from) * e; }); gap = gapFrom + (gapTo - gapFrom) * e; if (k < 1) busy = true; else dur = 0; }
    if (Math.abs(azT - az) > 0.0006) { az += (azT - az) * Math.min(1, (t - last) / 1000 * 5 || 0.08); busy = true; } last = t;
    if (inView) draw(); if (busy && inView) wake();
  }
  let ready = false; function wake() { if (ready && !raf) raf = requestAnimationFrame(frame); }
  function apply(d, ms) { const s = d.shares; pieces.forEach((p, i) => { p.from = p.w; p.to = s[i] || 0; }); gapFrom = gap; gapTo = s.length > 1 ? 0.24 : 0; t0 = performance.now(); dur = still ? 1 : ms; last = t0; wake(); }
  function size() { W = stage.clientWidth || 1; H = stage.clientHeight || 1; r.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75)); r.setSize(W, H, false); wake(); }

  stage.prepend(canvas); W = stage.clientWidth || 1; H = stage.clientHeight || 1; r.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75)); r.setSize(W, H, false);
  new IntersectionObserver((e) => { inView = e[0].isIntersecting; if (inView) wake(); }).observe(stage);
  if (!still && matchMedia('(hover: hover)').matches) stage.addEventListener('pointermove', (e) => { const b = stage.getBoundingClientRect(); azT = ((e.clientX - b.left) / b.width - 0.5) * 0.16; wake(); });
  canvas.addEventListener('webglcontextlost', () => root.classList.remove('has3d'));
  layout(); await breathe(); await r.compileAsync(scene, cam); await breathe(); ready = true; draw(); root.classList.add('has3d'); new ResizeObserver(size).observe(stage);
  addEventListener('estate', (e) => apply(e.detail, 900));
  if (window.EST) setTimeout(() => apply(window.EST, 1500), still ? 0 : 350); // "estate-split"
}
start().catch(() => root.classList.remove('has3d'));
