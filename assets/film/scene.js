import * as THREE from "three";
import { Reflector } from "three/addons/objects/Reflector.js";

const q = new URLSearchParams(location.search);
const PORTRAIT = q.get("v") === "portrait";
const W = +(q.get("w") || (PORTRAIT ? 720 : 1600)), H = +(q.get("h") || (PORTRAIT ? 1280 : 900));
const SUB = +(q.get("sub") || 12);

const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1); renderer.setSize(W, H); renderer.toneMapping = THREE.NoToneMapping;
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // post pass encodes sRGB itself
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.appendChild(renderer.domElement);

let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const outExpo = (x) => x >= 1 ? 1 : 1 - Math.pow(2, -9 * x);

const U = { uGlow: { value: 0 }, uLights: { value: 0 }, uTime: { value: 0 }, uSun: { value: new THREE.Vector3(0.25, 0.05, -1).normalize() }, uFog: { value: 0.02 }, uCam: { value: new THREE.Vector3() }, uGrid: { value: 0 }, uRnd: { value: new THREE.Vector2() }, uSpill: { value: 1 } };

const SKY = /* glsl */`
uniform float uGlow; uniform vec3 uSun;
vec3 skyCol(vec3 d){
  float h = clamp(d.y, -0.05, 1.0);
  float az = pow(clamp(dot(normalize(vec3(d.x,0.0,d.z)+1e-5), normalize(vec3(uSun.x,0.0,uSun.z)))*0.5+0.5,0.0,1.0), 3.0);
  vec3 night = mix(vec3(0.0062,0.0074,0.0094), vec3(0.0018,0.0022,0.0031), smoothstep(0.0,0.45,h));
  night += vec3(0.0120,0.0165,0.0235) * exp(-h*11.0) * (0.35+az);
  vec3 hor = mix(vec3(0.014,0.019,0.028), vec3(0.052,0.070,0.098), az);
  vec3 mid = mix(vec3(0.007,0.0092,0.0135), vec3(0.016,0.0215,0.031), az);
  vec3 top = vec3(0.0030,0.0040,0.0064);
  vec3 dusk = mix(hor, mid, smoothstep(0.0,0.17,h)); dusk = mix(dusk, top, smoothstep(0.08,0.46,h));
  vec3 c = mix(night, dusk, uGlow);
  float sd = max(dot(normalize(d), uSun), 0.0);
  c += uGlow * vec3(0.55,0.70,0.92)*pow(sd,26.0)*0.045;
  return c;
}`;

const scene = new THREE.Scene();
// ---------- sky dome
const dome = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U,
  vertexShader: `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: `${SKY} varying vec3 vD; void main(){ vec3 d=normalize(vD); vec3 c=skyCol(d); gl_FragColor=vec4(c,1.0);} ` }));
scene.add(dome);

// ---------- city layout: towers made of stacked modules
const CELL = 2.15; const towers = [];
towers.push({ x: 0, z: 0, hero: true, w: 1.7, d: 1.7, h: 19, delay: 0 });
for (let gx = -11; gx <= 11; gx++) for (let gz = -7; gz <= 1; gz++) {
  if (gx === 0 && gz === 0) continue;
  if (Math.abs(gx) <= 1 && gz === 1) continue;
  const r = Math.hypot(gx * 0.8, gz * 1.1); if (rnd() < 0.10 + r * 0.030) continue;
  const w = 1.05 + rnd() * 0.55, d = 1.05 + rnd() * 0.55;
  const peak = 8.8 * Math.exp(-(gx * gx) / 34) + 1.2; let h = peak * (0.32 + rnd() * 0.72);
  if (gz === 1) h *= 0.45; if (rnd() > 0.93) h *= 1.35;
  towers.push({ x: gx * CELL + (rnd() - 0.5) * 0.3, z: gz * CELL + (rnd() - 0.5) * 0.3, w, d, h: Math.max(1.2, h), delay: r / 11 });
}
const mods = [];
for (const t of towers) {
  if (t.hero) {
    let y = 0, lvl = 0; const total = 17;
    while (lvl < total) { const k = lvl / total; const mh = lvl === 0 ? 1.45 : 0.98 - k * 0.12;
      const s = lvl === 0 ? 1.7 : 1.62 * Math.pow(1 - k, 0.62) + 0.1; const tw = lvl % 3 === 0 ? 0.06 : 0;
      mods.push({ x: tw * (lvl % 2 ? 1 : -1), z: 0, y, w: s, d: s * (0.92 + 0.08 * (lvl % 2)), h: mh - 0.035, seed: lvl === 0 ? 3.1 : rnd() * 100, first: lvl === 0, start: lvl === 0 ? -1 : 0.02 + k * 0.62 }); y += mh; lvl++; }
    t.hTot = y; t.spire = true;
  } else {
    const n = Math.max(2, Math.round(t.h / 0.95)); const mh = t.h / n; const step = rnd() > 0.55 ? Math.ceil(n * (0.5 + rnd() * 0.3)) : 99; let y = 0;
    for (let i = 0; i < n; i++) { const s = i >= step ? 0.72 : 1; mods.push({ x: t.x, z: t.z, y, w: t.w * s, d: t.d * s, h: mh - 0.035, seed: rnd() * 100, start: 0.05 + t.delay * 0.42 + (i / n) * 0.40 }); y += mh; }
    t.hTot = y;
  }
}
const box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, 0.5, 0);
const aDim = new Float32Array(mods.length * 3), aInfo = new Float32Array(mods.length * 3), aOn = new Float32Array(mods.length);
mods.forEach((m, i) => { aDim.set([m.w, m.h, m.d], i * 3); aInfo.set([m.seed, m.y, m.first ? 1 : 0], i * 3); });
box.setAttribute("aDim", new THREE.InstancedBufferAttribute(aDim, 3)); box.setAttribute("aInfo", new THREE.InstancedBufferAttribute(aInfo, 3));
const onAttr = new THREE.InstancedBufferAttribute(aOn, 1); box.setAttribute("aOn", onAttr);

const HASH = `float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p);} float h21(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z);} `;
const FOG = `uniform float uFog; vec3 applyFog(vec3 c, vec3 wp){ vec3 v=wp-uCam; float d=length(v); vec3 dir=v/d; float hf=exp(-max(wp.y,0.0)*0.075); float f=1.0-exp(-d*uFog*(0.35+0.65*hf)); vec3 fc=skyCol(normalize(vec3(dir.x,max(dir.y,0.0)*0.5+0.015,dir.z))); return mix(c, fc, clamp(f,0.0,1.0)); }`;

const cityMat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: `
  attribute vec3 aDim; attribute vec3 aInfo; attribute float aOn; varying vec3 vL; varying vec3 vN; varying vec3 vW; varying vec3 vInfo; varying vec3 vDim; varying float vOn;
  void main(){ vDim=aDim; vL=position*aDim; vInfo=aInfo; vN=normal; vOn=aOn; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `${SKY} uniform vec3 uCam; ${HASH} ${FOG} uniform float uLights; uniform float uTime;
  varying vec3 vL; varying vec3 vN; varying vec3 vW; varying vec3 vInfo; varying vec3 vDim; varying float vOn;
  void main(){
    if (vOn < 0.004) discard;
    vec3 n=normalize(vN); vec3 v=normalize(vW-uCam); bool side=abs(n.y)<0.5;
    float fres=0.045+0.955*pow(1.0-max(dot(n,-v),0.0),5.0);
    vec3 refl=skyCol(reflect(v,n));
    vec3 amb=skyCol(vec3(n.x*0.4,0.65,n.z*0.4)); float sun=max(dot(n,uSun),0.0)*uGlow;
    vec3 alb=vec3(0.044,0.048,0.054);
    vec3 c=alb*(amb*2.6+vec3(0.50,0.62,0.80)*sun*0.6) + refl*fres*0.9;
    float edge=0.0;
    if(side){
      float fw=abs(n.x)>0.5?vDim.z:vDim.x; float u=(abs(n.x)>0.5?vL.z:vL.x)+fw*0.5; float y=vL.y;
      float faceId=n.x*3.0+n.z*7.0; float rowH=0.128; float pad=0.10*min(fw,1.4);
      float rows=max(1.0,floor((vDim.y-0.08)/rowH)); float ry=(vDim.y-y-0.055)/rowH; float row=floor(ry); float fy=fract(ry);
      if(row>=0.0 && row<rows){
        float rs=h21(vec2(row+vInfo.x*13.7, faceId+vInfo.x*3.1));
        float indent=pad+floor(rs*3.99)*0.10*min(fw,1.3);
        float x=indent; float lit=0.0; vec3 lc=vec3(0.0);
        for(int k=0;k<7;k++){
          float hk=h21(vec2(float(k)*7.13+row*1.7+vInfo.x*5.3, faceId+vInfo.x)); float len=0.05+hk*hk*0.34;
          float maxx=fw-pad; if(x>=maxx-0.03) break; float e=min(x+len,maxx);
          vec2 c0=vec2(clamp(u,x+0.022,max(e-0.022,x+0.022)), 0.5); vec2 dd=vec2(u-c0.x,(fy-0.5)*rowH);
          float in_=1.0-smoothstep(0.018,0.026,length(vec2(dd.x, max(abs(dd.y)-0.012,0.0))));
          if(in_>0.0){ float hc=h21(vec2(float(k)*3.3+row,vInfo.x+faceId*2.0)); 
            vec3 tk = hc<0.26?vec3(1.0,0.25,0.05):(hc<0.62?vec3(0.56,0.70,0.90):vec3(0.94,0.97,1.0));
            float on = vInfo.z>0.5 ? 1.0 : smoothstep(0.0,0.10,uLights*1.18-h21(vec2(row*2.1+float(k),vInfo.x*7.0+faceId)));
            float br = (0.35+0.65*hc)*(vInfo.z>0.5?1.25:0.95); lit=in_*on; lc=tk*br; }
          x=e+0.05;
          if(h21(vec2(float(k)+row*9.1,vInfo.x*2.3))<0.13) break;
        }
        float power = vInfo.z>0.5 ? mix(1.75,1.5,uGlow) : mix(2.7,2.9,uGlow);
        c = c + lc*lit*power + vec3(0.42,0.52,0.68)*0.008*(vInfo.z>0.5?1.6:uLights);
      }
      float eg=min(min(u,fw-u),min(y,vDim.y-y)); edge=1.0-smoothstep(0.006,0.020,eg);
    } else { vec2 pe=vec2(vDim.x*0.5-abs(vL.x), vDim.z*0.5-abs(vL.z)); edge=1.0-smoothstep(0.006,0.020,min(pe.x,pe.y)); }
    float landing=clamp((1.0-vOn)*2.4,0.0,1.0);
    c += edge*(vInfo.z>0.5 ? vec3(1.0,0.26,0.05)*0.62 : vec3(0.60,0.74,0.95)*(0.045+landing*1.5));
    c = applyFog(c, vW);
    gl_FragColor=vec4(c,1.0);
  }` });
const city = new THREE.InstancedMesh(box, cityMat, mods.length); city.frustumCulled = false; scene.add(city);

// spire
const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.06, 3.4, 8), new THREE.ShaderMaterial({ uniforms: { ...U, uUp: { value: 0 } }, vertexShader: `varying vec3 vW; varying float vY; void main(){ vY=uv.y; vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: `${SKY} uniform vec3 uCam; ${FOG} uniform float uUp; uniform float uLights; varying vec3 vW; varying float vY; void main(){ if(uUp<0.01) discard; vec3 c=vec3(0.03)+uLights*(vec3(0.16,0.19,0.24)+vec3(1.0,0.26,0.05)*6.0*smoothstep(0.985,1.0,vY)); gl_FragColor=vec4(applyFog(c,vW),1.0);} ` }));
scene.add(spire);

// ---------- wireframe plan
const lp = [], li = [];
for (const t of towers) { const n = mods.filter((m) => (t.hero ? Math.abs(m.x) < 0.07 && m.z === 0 : m.x === t.x && m.z === t.z)); const dl = t.hero ? 0 : t.delay;
  for (const m of n) { const x0 = m.x - m.w / 2, x1 = m.x + m.w / 2, z0 = m.z - m.d / 2, z1 = m.z + m.d / 2, y0 = m.y, y1 = m.y + m.h + 0.035; let str = 1; const P = (a, b) => { lp.push(...a, ...b); li.push(dl, t.hTot, str, dl, t.hTot, str); };
    const top = m === n[n.length - 1]; for (const y of top ? [y0, y1] : [y0]) { str = (y === y1 && top) || m.y === 0 ? 1 : 0.22; P([x0, y, z0], [x1, y, z0]); P([x1, y, z0], [x1, y, z1]); P([x1, y, z1], [x0, y, z1]); P([x0, y, z1], [x0, y, z0]); }
    str = 0.8; P([x0, y0, z0], [x0, y1, z0]); P([x1, y0, z0], [x1, y1, z0]); P([x1, y0, z1], [x1, y1, z1]); P([x0, y0, z1], [x0, y1, z1]); } }
const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3)); lg.setAttribute("aL", new THREE.Float32BufferAttribute(li, 3));
const LU = { ...U, uDraw: { value: 0 }, uFade: { value: 1 } };
const lines = new THREE.LineSegments(lg, new THREE.ShaderMaterial({ uniforms: LU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute vec3 aL; varying vec3 vI; varying vec3 vW; void main(){ vI=aL; vW=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: `uniform float uDraw,uFade; uniform vec3 uCam; uniform float uFog; varying vec3 vI; varying vec3 vW; void main(){ if(uDraw-vI.x*0.55<0.001) discard; float p=clamp((uDraw-vI.x*0.55)/0.45,0.0,1.0)*(vI.y+0.4); if(vW.y>p) discard; float tip=exp(-(p-vW.y)*2.2)*step(p,vI.y+0.39); float f=exp(-length(vW-uCam)*uFog*2.1); gl_FragColor=vec4((vec3(0.50,0.63,0.84)*0.50*vI.z+vec3(1.0,0.34,0.09)*tip*3.0)*uFade*f,1.0);} ` })); lines.frustumCulled = false; scene.add(lines);

// ---------- traffic on the streets
const cars = []; for (let i = 0; i < 260; i++) { const along = rnd() > 0.42; const g = Math.floor(rnd() * (along ? 9 : 21)); cars.push({ along, lane: along ? (g - 7 + 0.5) * CELL : (g - 10 + 0.5) * CELL, off: rnd() * 60, sp: (6 + rnd() * 10) * (rnd() > 0.5 ? 1 : -1), side: rnd() > 0.5 ? 0.09 : -0.09, warm: rnd() }); }
const cg = new THREE.BoxGeometry(1, 1, 1); const cw = new Float32Array(cars.length); cars.forEach((c, i) => (cw[i] = c.sp > 0 ? 1 : 0)); cg.setAttribute("aW", new THREE.InstancedBufferAttribute(cw, 1));
const carM = new THREE.InstancedMesh(cg, new THREE.ShaderMaterial({ uniforms: { ...U, uCars: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `attribute float aW; varying float vA; varying vec3 vW; void main(){ vA=aW; vec4 w=instanceMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: `uniform float uCars; uniform vec3 uCam; uniform float uFog; varying float vA; varying vec3 vW; void main(){ float f=exp(-length(vW-uCam)*uFog); gl_FragColor=vec4(mix(vec3(1.0,0.20,0.04),vec3(0.86,0.93,1.0),vA)*3.0*uCars*f,1.0);} ` }), cars.length); carM.frustumCulled = false; scene.add(carM);

// ---------- wet ground with rippled reflection
const ground = new Reflector(new THREE.PlaneGeometry(700, 700), { textureWidth: Math.round(W * 0.75), textureHeight: Math.round(H * 0.75), clipBias: 0.001, multisample: 0, shader: { name: "wet", uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, ...U },
  vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW; void main(){ vUv=textureMatrix*vec4(position,1.0); vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `${SKY} uniform vec3 uCam; ${HASH} ${FOG} uniform sampler2D tDiffuse; uniform float uGrid,uTime,uSpill,uLights; uniform vec2 uRnd; varying vec4 vUv; varying vec3 vW;
  float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
  void main(){ vec3 v=normalize(vW-uCam); float dist=length(vW-uCam); float water=smoothstep(3.6,5.4,vW.z);
    vec2 uv=vUv.xy/vUv.w; vec2 wp=vW.xz; float r=vn(wp*vec2(1.1,3.2)+uTime*2.0)+0.5*vn(wp*vec2(3.0,8.0)-uTime*3.0)-0.75;
    float rough=mix(0.010,0.016,water); float far=1.0/(1.0+dist*0.09); uv+=vec2((r*0.30*far+uRnd.x*0.55)*rough*0.6,(r*0.9*far+uRnd.y*mix(1.6,4.2,water))*rough); 
    vec3 refl=texture2D(tDiffuse,uv).rgb; float fres=0.06+0.94*pow(1.0-max(-v.y,0.0),4.0); float g=vn(wp*0.9)*0.6+vn(wp*3.1)*0.4;
    vec3 c=vec3(0.0070,0.0080,0.0096)*(0.6+g)*(1.0+uGlow*1.5) + refl*fres*mix(0.42+0.35*g,0.92,water);
    vec2 d1=abs(wp)-vec2(0.85); float dq=length(max(d1,0.0)); c+=vec3(0.62,0.76,1.0)*uSpill*(0.17*exp(-dq*1.9)+0.022*exp(-dq*0.45))*(0.65+0.7*g);
    vec2 gr=abs(fract(wp/${CELL.toFixed(3)})-0.5)*${CELL.toFixed(3)}; float ln=min(gr.x,gr.y); float w=0.010+dist*0.0006; float rad=length(wp*vec2(0.75,1.0)); float reach=uGrid*26.0;
    float gl=(1.0-smoothstep(w,w*2.2,ln))*smoothstep(reach,reach-5.0,rad)*(1.0-water); float ring=exp(-abs(rad-reach+1.5)*1.3)*(1.0-smoothstep(0.75,1.0,uGrid));
    c+=vec3(0.50,0.64,0.86)*gl*(0.09+0.8*ring)*(1.0-0.85*uGlow)*step(0.001,uGrid);
    c=applyFog(c,vW); gl_FragColor=vec4(c,1.0); }` } });
ground.rotation.x = -Math.PI / 2; ground.position.y = -0.002; ground.material.uniforms = Object.assign(ground.material.uniforms, U); scene.add(ground);

// ---------- camera
const cam = new THREE.PerspectiveCamera(PORTRAIT ? 46 : 32, W / H, 0.1, 900);
const K = PORTRAIT ? [
  [0.00, [-2.9, 1.35, 7.4], [0, 0.72, 0], [0, -0.215]], [0.16, [-3.8, 2.4, 9.2], [0, 1.0, 0], [0, -0.20]], [0.36, [-7.0, 9.5, 17.5], [0, 2.4, -1], [0, -0.18]],
  [0.60, [6.5, 5.6, 28], [0, 6.2, -1], [0, -0.16]], [0.80, [4.0, 3.2, 42], [0, 8.2, -1], [0, -0.165]], [1.00, [0.6, 2.4, 50], [0, 8.6, -1], [0, -0.17]] ] : [
  [0.00, [-3.0, 1.10, 6.2], [0, 0.80, 0], [0.205, -0.02]], [0.16, [-3.9, 2.0, 7.8], [0, 1.2, 0], [0.20, -0.01]], [0.36, [-8.0, 8.4, 17.5], [0, 2.8, -1], [0.17, 0]],
  [0.60, [8.0, 4.8, 28], [0, 6.4, -1], [0.165, 0]], [0.80, [4.6, 2.9, 41], [0, 8.4, -1], [0.16, 0]], [1.00, [0.8, 2.2, 47], [0, 8.8, -1], [0.155, 0]] ];
function cr(a, b, c, d, t) { return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); }
function camAt(t) { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const k = clamp((t - K[i][0]) / (K[i + 1][0] - K[i][0])); const g = (j) => K[clamp(j, 0, K.length - 1)]; const e = k;
  const f = (c, x) => cr(g(i - 1)[c][x], g(i)[c][x], g(i + 1)[c][x], g(i + 2)[c][x], e); return { p: [f(1, 0), f(1, 1), f(1, 2)], a: [f(2, 0), f(2, 1), f(2, 2)], s: [f(3, 0), f(3, 1)] }; }

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3();
function setTime(t) {
  const draw = ss(0.10, 0.36, t), build = clamp((t - 0.36) / 0.36), lights = ss(0.60, 0.79, t), glow = ss(0.70, 1.0, t);
  U.uTime.value = t; U.uGrid.value = ss(0.08, 0.34, t); U.uLights.value = lights; U.uGlow.value = glow; U.uFog.value = 0.030 - 0.0145 * ss(0.05, 0.40, t) - 0.0068 * glow; U.uSpill.value = 1 - 0.75 * ss(0.5, 0.8, t);
  U.uSun.value.set(PORTRAIT ? 0.085 : 0.12, -0.035 + 0.115 * ss(0.74, 1.0, t), -1).normalize();
  LU.uDraw.value = draw; LU.uFade.value = 1 - ss(0.56, 0.72, t);
  mods.forEach((m, i) => { const k = m.start < 0 ? 1 : outExpo(clamp((build - m.start) / 0.16)); const on = m.start < 0 ? 1 : clamp((build - m.start) / 0.14);
    V.set(m.x, m.y + (1 - k) * 3.2, m.z); S.set(m.w, m.h, m.d); if (on <= 0) S.setScalar(0.00001); M.compose(V, Q, S); city.setMatrixAt(i, M); aOn[i] = m.start < 0 ? 1 : (on <= 0 ? 0 : 0.3 + 0.7 * on); }); city.instanceMatrix.needsUpdate = true; onAttr.needsUpdate = true;
  const up = outExpo(clamp((build - 0.70) / 0.22)); spire.material.uniforms.uUp.value = up; spire.position.set(0, towers[0].hTot + 1.7 + (1 - up) * 4, 0);
  const co = ss(0.56, 0.74, t); carM.material.uniforms.uCars.value = co * (1 - 0.35 * glow);
  cars.forEach((c, i) => { const L = 46; let p = ((c.off + c.sp * t * 3.2) % L + L) % L - L / 2; c.along ? V.set(p, 0.05, c.lane + c.side) : V.set(c.lane + c.side, 0.05, p * 0.36 - 5.2); c.along ? S.set(0.34, 0.022, 0.03) : S.set(0.03, 0.022, 0.34); M.compose(V, Q, S); carM.setMatrixAt(i, M); }); carM.instanceMatrix.needsUpdate = true;
}
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };

// ---------- accumulate + bloom + grade
const rt = (w, h) => new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
const one = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthBuffer: true }); const acc = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
const L = 6; const down = [], up = []; for (let i = 0; i < L; i++) { const w = Math.max(2, W >> (i + 1)), h = Math.max(2, H >> (i + 1)); down.push(rt(w, h)); up.push(rt(w, h)); }
const fsCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), fsScene = new THREE.Scene(), fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsScene.add(fsQuad); fsQuad.frustumCulled = false;
const VS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0);} `;
const mk = (fs, u, o = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: "varying vec2 vUv;" + fs, uniforms: u, depthTest: false, depthWrite: false, ...o });
const mAdd = mk(`uniform sampler2D t; uniform float k; void main(){ gl_FragColor=vec4(min(texture2D(t,vUv).rgb,vec3(24.0))*k,1.0);} `, { t: { value: null }, k: { value: 1 } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true });
const mDown = mk(`uniform sampler2D t; uniform vec2 px; uniform float first; void main(){ vec3 c=texture2D(t,vUv).rgb*4.0; c+=texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb; c/=8.0; if(first>0.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(0.35,1.5,l);} gl_FragColor=vec4(c,1.0);} `, { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
const mUp = mk(`uniform sampler2D t,b; uniform vec2 px; void main(){ vec3 c=vec3(0.0); c+=texture2D(t,vUv+vec2(-px.x*2.,0.)).rgb+texture2D(t,vUv+vec2(px.x*2.,0.)).rgb+texture2D(t,vUv+vec2(0.,px.y*2.)).rgb+texture2D(t,vUv+vec2(0.,-px.y*2.)).rgb; c+=2.0*(texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb); gl_FragColor=vec4(c/12.0+texture2D(b,vUv).rgb,1.0);} `, { t: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() } });
const mOut = mk(`uniform sampler2D t,b; uniform float ex; vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0);} 
  void main(){ vec3 c=texture2D(t,vUv).rgb+texture2D(b,vUv).rgb*0.085; vec2 q=vUv-0.5; c*=1.0-dot(q,q)*0.45; c=aces(c*ex); c=pow(c,vec3(1.0/2.2)); float l=dot(c,vec3(0.3,0.59,0.11)); c=mix(vec3(l),c,1.06); 
  float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); c+=(n-0.5)/255.0*1.5; gl_FragColor=vec4(c,1.0);} `, { t: { value: null }, b: { value: null }, ex: { value: 1.25 } });
const pass = (m, target) => { fsQuad.material = m; renderer.setRenderTarget(target); renderer.render(fsScene, fsCam); };

window.renderAt = (t, shutter = 0.0007) => {
  renderer.autoClear = true; renderer.setRenderTarget(acc); renderer.setClearColor(0x000000, 1); renderer.clear();
  for (let s = 0; s < SUB; s++) {
    const jt = clamp(t + ((s + 0.5) / SUB - 0.5) * shutter); setTime(jt); const c = camAt(jt); if (q.has("shift")) c.s[0] = +q.get("shift"); // reframe a still, e.g. to clear a form
    const r = Math.sqrt(halton(s + 1, 2)), a = 6.2831 * halton(s + 1, 3); const ap = 0.02 * (1 - ss(0.0, 0.3, jt)) + 0.004;
    cam.position.set(c.p[0] + r * Math.cos(a) * ap, c.p[1] + r * Math.sin(a) * ap, c.p[2]); cam.lookAt(...c.a);
    cam.setViewOffset(W, H, -c.s[0] * W + (halton(s + 1, 5) - 0.5), c.s[1] * H + (halton(s + 1, 7) - 0.5), W, H); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    U.uCam.value.copy(cam.position); U.uRnd.value.set(halton(s + 1, 11) - 0.5, halton(s + 1, 13) - 0.5); dome.position.copy(cam.position);
    renderer.autoClear = true; renderer.setRenderTarget(one); renderer.clear(); renderer.render(scene, cam);
    renderer.autoClear = false; mAdd.uniforms.t.value = one.texture; mAdd.uniforms.k.value = 1 / SUB; pass(mAdd, acc);
  }
  renderer.autoClear = true; let src = acc;
  for (let i = 0; i < L; i++) { mDown.uniforms.t.value = src.texture; mDown.uniforms.px.value.set(1 / src.width, 1 / src.height); mDown.uniforms.first.value = i === 0 ? 1 : 0; pass(mDown, down[i]); src = down[i]; }
  let prev = down[L - 1]; for (let i = L - 2; i >= 0; i--) { mUp.uniforms.t.value = prev.texture; mUp.uniforms.b.value = down[i].texture; mUp.uniforms.px.value.set(0.5 / prev.width, 0.5 / prev.height); pass(mUp, up[i]); prev = up[i]; }
  mOut.uniforms.t.value = acc.texture; mOut.uniforms.b.value = prev.texture; mOut.uniforms.ex.value = 1.25; pass(mOut, null);
};
window.grab = (type = "image/jpeg", ql = 0.95) => renderer.domElement.toDataURL(type, ql).split(",")[1];
window.info = () => { const g = renderer.getContext(); const e = g.getExtension("WEBGL_debug_renderer_info"); return { gpu: e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : "?", mods: mods.length, towers: towers.length, errs: g.getError() }; };
window.ready = true;
