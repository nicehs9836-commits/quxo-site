'use strict';
/* renderer helpers, shared shader patch, sky, textures, builder, post */
const T3 = THREE, V3 = (x, y, z) => new T3.Vector3(x, y, z), lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => v < a ? a : v > b ? b : v, sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const RNG = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash2 = (x, y) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const vnoise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(hash2(i, j), hash2(i + 1, j), a), lerp(hash2(i, j + 1), hash2(i + 1, j + 1), a), b); };
const fbm = (x, y, o = 4) => { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x, y); n += a; a *= .5; x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; } return s / n; };

const GFX = (() => {
  const U = { uSun: { value: V3(0, 1, 0) }, uSunCol: { value: new T3.Color(1, 1, 1) }, uFog: { value: new T3.Color(.5, .6, .7) }, uFogD: { value: new T3.Vector4(.0012, 0, .004, 40) }, uTime: { value: 0 }, uLamp: { value: new T3.Vector4(0, 32, 7, 0) }, uLampCol: { value: new T3.Color(1, .7, .4) }, uRefl: { value: null }, uReflOn: { value: 0 }, uRes: { value: new T3.Vector2(1, 1) }, uSnowAmt: { value: 0 } };
  const FOGV = `#ifdef USE_FOGX
  vec4 fxw=vec4(transformed,1.0);
  #ifdef USE_INSTANCING
   fxw=instanceMatrix*fxw;
  #endif
  vFxW=(modelMatrix*fxw).xyz;
  #endif
  `;
  const FOGF = `{vec3 fd=vFxW-cameraPosition;float dl=length(fd);vec3 fr=fd/max(dl,.01);
   float hf=uFogD.w>0.?exp(-max(0.,(vFxW.y-uFogD.y))/uFogD.w):1.;
   float f=1.-exp(-pow(dl*uFogD.x,1.35)*mix(.35,1.,hf));
   float sn=pow(max(dot(fr,uSun),0.),7.);
   vec3 fc=mix(uFog,uFog*.55+uSunCol*uFogD.z*100.,sn*.65);
   vec3 gc=gl_FragColor.rgb;gc=vec3(gc.x>=0.?min(gc.x,80.):0.,gc.y>=0.?min(gc.y,80.):0.,gc.z>=0.?min(gc.z,80.):0.);gl_FragColor.rgb=mix(gc,fc,clamp(f,0.,1.));}
  `;
  // every world material goes through here so that fog, sun scatter and lamps match
  const patch = (m, o = {}) => {
    m.fog = false; const key = (o.key || '') + JSON.stringify(Object.keys(o)) + (o.id || '');
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, U, o.u || {}); m.userData.sh = sh;
      sh.vertexShader = '#define USE_FOGX\nvarying vec3 vFxW;\n' + (o.vp || '') + '\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (o.vb || '')).replace('#include <project_vertex>', '#include <project_vertex>\n' + FOGV + (o.vm || ''));
      let f = 'varying vec3 vFxW;uniform vec3 uSun,uSunCol,uFog,uLampCol;uniform vec4 uFogD,uLamp;uniform float uTime,uReflOn,uSnowAmt;uniform sampler2D uRefl;uniform vec2 uRes;\n' + (o.fp || '') + '\n' + sh.fragmentShader;
      if (o.color) f = f.replace('#include <color_fragment>', '#include <color_fragment>\n' + o.color);
      if (o.normal) f = f.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + o.normal);
      if (o.rough) f = f.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + o.rough);
      if (o.metal) f = f.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + o.metal);
      if (o.emis) f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + o.emis);
      if (o.lit) f = f.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + o.lit);
      f = f.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n' + (o.out || '') + (o.nofog ? '' : FOGF)); sh.fragmentShader = f;
    }; m.customProgramCacheKey = () => key; return m;
  };
  const std = (p, o) => patch(new T3.MeshStandardMaterial(p), o);
  const TL = new T3.TextureLoader(), cache = {};
  const tex = (n, rep, srgb) => { const k = n + rep; if (cache[k]) return cache[k]; const t = TL.load('tex/' + n + '.webp'); t.wrapS = t.wrapT = T3.RepeatWrapping; if (rep) t.repeat.set(rep, rep); if (srgb) t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 8; return cache[k] = t; };
  const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
  const ctex = (c, srgb = true, wrap = true) => { const t = new T3.CanvasTexture(c); if (srgb) t.colorSpace = T3.SRGBColorSpace; if (wrap) t.wrapS = t.wrapT = T3.RepeatWrapping; t.anisotropy = 8; return t; };
  // height canvas -> normal map
  const nmap = (c, k = 2) => { const w = c.width, h = c.height, s = c.getContext('2d').getImageData(0, 0, w, h).data, H = (x, y) => s[(((y + h) % h) * w + (x + w) % w) * 4]; return cv(w, h, g => { const d = g.createImageData(w, h), o = d.data; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let nx = (H(x - 1, y) - H(x + 1, y)) / 255 * k, ny = (H(x, y - 1) - H(x, y + 1)) / 255 * k; const l = 1 / Math.hypot(nx, ny, 1), i = (y * w + x) * 4; o[i] = (nx * l * .5 + .5) * 255; o[i + 1] = (-ny * l * .5 + .5) * 255; o[i + 2] = (l * .5 + .5) * 255; o[i + 3] = 255; } g.putImageData(d, 0, 0); }); };
  const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
   float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s;}
  `;
  // sky dome
  const skyMat = new T3.ShaderMaterial({ side: T3.BackSide, depthWrite: false, depthTest: false, uniforms: { ...U, top: { value: new T3.Color() }, mid: { value: new T3.Color() }, hor: { value: new T3.Color() }, gnd: { value: new T3.Color() }, cl: { value: new T3.Vector4(.5, .5, 1, 0) }, clA: { value: new T3.Color() }, clB: { value: new T3.Color() }, star: { value: 0 }, sunSz: { value: 1 }, aur: { value: 0 }, envOnly: { value: 0 } },
    vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: NOISE + `varying vec3 d;uniform vec3 top,mid,hor,gnd,uSun,uSunCol,clA,clB;uniform vec4 cl;uniform float star,sunSz,aur,uTime,envOnly;
    void main(){vec3 r=normalize(d);float y=r.y;vec3 c=mix(hor,mid,smoothstep(0.,.18,y));c=mix(c,top,smoothstep(.12,.75,y));c=mix(c,gnd,smoothstep(0.,-.06,y));
    float s=max(dot(r,uSun),0.);float disk=smoothstep(.9993-.0006*sunSz,.99955,s);
    if(y>-.01){if(star>0.){vec2 q=r.xz/(abs(y)+.35)*90.;vec2 iq=floor(q);float h=h21(iq);float st=step(.988,h)*smoothstep(.35,.0,length(fract(q)-.5))*(.4+h21(iq+3.)*.8);c+=st*star*smoothstep(.02,.3,y);}
    c+=uSunCol*(pow(s,6.)*.10+pow(s,48.)*.22+pow(s,500.)*.6)*sunSz;
    if(aur>0.){vec2 q=r.xz/(y+.18);float a=0.;for(int i=0;i<3;i++){float k=float(i);float w=q.x*.5+sin(q.y*.5+k*1.9+uTime*.05)*.9+vn(q*.7+k*7.+uTime*.03)*1.3-k*.9+.3;a+=exp(-w*w*14.)*(.5+.5*vn(vec2(q.y*5.,k*9.+uTime*.12)));}
     c+=aur*a*mix(vec3(.05,.95,.45),vec3(.45,.15,.9),smoothstep(.2,.75,y))*smoothstep(.03,.25,y)*.55;}
    vec2 p=r.xz/(y+.13)*cl.z;float n=fbm(p+uTime*.004);float n2=fbm(p*2.7+n*1.5);float k=smoothstep(cl.x,cl.x+cl.y,n*.75+n2*.33);k*=smoothstep(.0,.16,y);
    vec3 cc=mix(clA,clB,smoothstep(.2,1.,k)*.8+.2*n2);cc+=uSunCol*pow(s,5.)*.35*(1.-k)*sunSz;c=mix(c,cc,k*cl.w);c+=uSunCol*disk*14.*sunSz*(1.-k*cl.w)*(1.-envOnly*.75);}
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` });
  const sky = new T3.Mesh(new T3.SphereGeometry(10, 48, 32), skyMat); sky.frustumCulled = false; sky.renderOrder = -10;
  // merged geometry by cell and material
  class Builder { constructor(cell = 220) { this.c = cell; this.m = new Map(); this.mats = {}; }
    get(mat, x, z) { const k = mat.uuid + '|' + Math.floor(x / this.c) + '|' + Math.floor(z / this.c); let g = this.m.get(k); if (!g) { g = { mat, p: [], n: [], u: [], c: [], i: [] }; this.m.set(k, g); } return g; }
    quad(mat, a, b, c, d, uv, col = [1, 1, 1], n) { const g = this.get(mat, a[0], a[2]), k = g.p.length / 3; if (!n) { const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const l = Math.hypot(...n) || 1; n = n.map(v => v / l); } const N = n.length === 12 ? n : [...n, ...n, ...n, ...n]; g.p.push(...a, ...b, ...c, ...d); g.n.push(...N); g.u.push(...(uv || [0, 0, 1, 0, 1, 1, 0, 1])); for (let q = 0; q < 4; q++) g.c.push(...(col.length === 12 ? col.slice(q * 3, q * 3 + 3) : col)); g.i.push(k, k + 1, k + 2, k, k + 2, k + 3); }
    // box with local frame: centre x,z base y, size, yaw
    box(mat, x, y, z, w, h, d, yaw = 0, o = {}) { const s = Math.sin(yaw), c = Math.cos(yaw), P = (lx, ly, lz) => [x + lx * c + lz * s, y + ly, z - lx * s + lz * c], W = w / 2, D = d / 2, us = o.us || 1, col = o.col, T = o.top === undefined ? mat : o.top, ox = o.ox || 0, oy = o.oy || 0, U = (a, b) => [ox, oy, ox + a * us, oy, ox + a * us, oy + b * (o.vs || us), ox, oy + b * (o.vs || us)];
      this.quad(mat, P(-W, 0, D), P(W, 0, D), P(W, h, D), P(-W, h, D), o.fit ? null : U(w, h), col); this.quad(mat, P(W, 0, -D), P(-W, 0, -D), P(-W, h, -D), P(W, h, -D), o.fit ? null : U(w, h), col); this.quad(mat, P(W, 0, D), P(W, 0, -D), P(W, h, -D), P(W, h, D), o.fit ? null : U(d, h), col); this.quad(mat, P(-W, 0, -D), P(-W, 0, D), P(-W, h, D), P(-W, h, -D), o.fit ? null : U(d, h), col);
      if (T) this.quad(T, P(-W, h, D), P(W, h, D), P(W, h, -D), P(-W, h, -D), U(w, d), o.topCol || col); if (o.bot) this.quad(mat, P(-W, 0, -D), P(W, 0, -D), P(W, 0, D), P(-W, 0, D), U(w, d), col); }
    build(parent, f) { let n = 0; for (const g of this.m.values()) { const b = new T3.BufferGeometry(); b.setAttribute('position', new T3.Float32BufferAttribute(g.p, 3)); b.setAttribute('normal', new T3.Float32BufferAttribute(g.n, 3)); b.setAttribute('uv', new T3.Float32BufferAttribute(g.u, 2)); b.setAttribute('color', new T3.Float32BufferAttribute(g.c, 3)); b.setIndex(g.i); const m = new T3.Mesh(b, g.mat); m.matrixAutoUpdate = false; m.receiveShadow = !g.mat.userData.noRecv; m.castShadow = !!g.mat.userData.cast; if (g.mat.userData.layer) m.layers.enable(g.mat.userData.layer); if (g.mat.userData.order) m.renderOrder = g.mat.userData.order; if (f) f(m); parent.add(m); n++; } this.m.clear(); return n; } }
  // instances split into cells so that they can be culled
  const scatter = (parent, geo, mat, list, cell = 160, o = {}) => { const m = new Map(); for (const t of list) { const k = Math.floor(t[0] / cell) + '|' + Math.floor(t[2] / cell); (m.get(k) || m.set(k, []).get(k)).push(t); } const D = new T3.Object3D(), C = new T3.Color(); const out = []; for (const L of m.values()) { const I = new T3.InstancedMesh(geo, mat, L.length); L.forEach((t, i) => { D.position.set(t[0], t[1], t[2]); D.rotation.set(0, t[3] || 0, 0); const s = t[4] || 1; D.scale.set(s * (t[6] || 1), s * (t[5] || 1), s * (t[6] || 1)); D.updateMatrix(); I.setMatrixAt(i, D.matrix); const q = t[7] || 1; I.setColorAt(i, Array.isArray(q) ? C.setRGB(...q) : C.setRGB(q, q, q)); }); I.computeBoundingSphere(); I.castShadow = o.cast !== false; I.receiveShadow = o.recv !== false; I.matrixAutoUpdate = false; if (o.layer) I.layers.enable(o.layer); let cx = 0, cz = 0; for (const t of L) { cx += t[0]; cz += t[2]; } I.userData.c = [cx / L.length, cz / L.length]; I.userData.far = o.far || 0; parent.add(I); out.push(I); } return out; };
  return { U, patch, std, tex, cv, ctex, nmap, NOISE, sky, skyMat, Builder, scatter };
})();
