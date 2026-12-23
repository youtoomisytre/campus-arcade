import{_ as Lt,O as Ge,P as Ut,c as Qe,p as vt,B as wt}from"./index-BMjjCkft.js";import{POPS as Xe,rareName as It}from"./texts-B44QxVZW.js";const Ft=""+new URL("atlas-0-BiNPgi7J.webp",import.meta.url).href,Gt=""+new URL("atlas-1-oE3R-kmN.webp",import.meta.url).href,Ot=""+new URL("atlas-2-D44jP9bk.webp",import.meta.url).href,qt=Object.assign({"../data/atlas.js":()=>Lt(()=>import("./atlas-n64wwZFq.js"),[],import.meta.url)}),Wt=Object.assign({"../assets/atlas/atlas-0.webp":Ft,"../assets/atlas/atlas-1.webp":Gt,"../assets/atlas/atlas-2.webp":Ot});function Nt(l){if(l instanceof Uint8Array&&l.length===1024)return l;const r=new Uint8Array(1024);if(!l)return r.fill(1),r;let e=l;if(typeof l=="string")try{const t=atob(l);e=new Uint8Array(t.length);for(let y=0;y<t.length;y++)e[y]=t.charCodeAt(y)}catch{return r.fill(1),r}for(let t=0;t<1024;t++)r[t]=(e[t>>3]||0)>>7-(t&7)&1;return r}function zt(l,r,e,t,y,D=.1){const m=l.getImageData(r,e,t,y).data,N=new Uint8Array(1024);let v=0;for(let b=0;b<y;b++){const w=Math.min(31,Math.floor(b/y*32));for(let A=0;A<t;A++){const R=(b*t+A)*4;if((m[R]*.299+m[R+1]*.587+m[R+2]*.114)/255>D){const X=w*32+Math.min(31,Math.floor(A/t*32));N[X]||(N[X]=1,v++)}}}return{mask:N,fill:v/1024}}function Xt(l){return new Promise(r=>{const e=new Image;e.onload=()=>e.decode?e.decode().catch(()=>{}).then(()=>r(e)):r(e),e.onerror=()=>r(null),e.src=l})}async function Oa(l){let r=null;const e=qt["../data/atlas.js"];if(e)try{r=(await e()).default||null}catch(N){console.warn("[view] atlas meta failed to load",N),r=null}const t=r&&r.pages||[],y=new Array(t.length).fill(null);let D=0;const m=t.length||1;return l&&l(0,m),await Promise.all(t.map(async(N,v)=>{const b=Wt["../assets/atlas/"+N];y[v]=b?await Xt(b):null,y[v]||console.warn("[view] atlas page missing: "+N),D++,l&&l(D,m)})),!t.length&&l&&l(1,1),Et(r,y)}function Et(l,r){const e=[],t=[];(r||[]).forEach((w,A)=>{if(!w){t[A]=-1;return}t[A]=e.length,e.push({src:w,w:w.naturalWidth||w.width,h:w.naturalHeight||w.height})});const y={},D=l&&l.sprites||{};for(const w of Object.keys(D)){const A=D[w],R=t[A.p];if(R==null||R<0||!A.w||!A.h)continue;const q=Nt(A.mask);let X=A.fill;if(X==null){X=0;for(let L=0;L<1024;L++)X+=q[L];X/=1024}y[w]={id:w,p:R,x:A.x,y:A.y,w:A.w,h:A.h,aspect:A.w/A.h,mask:q,fill:X,inner:A.inner||null,ph:!1}}const m=Ht(),N=e.length;e.push({src:m.canvas,w:m.canvas.width,h:m.canvas.height,placeholder:!0});const v={};return{meta:l,images:r,pages:e,sprites:y,real:Object.keys(y).length,sprite(w){const A=y[w];if(A)return A;if(v[w])return v[w];const R=typeof w=="string"&&w.startsWith("bag_");let q=0;const X=String(w);for(let Q=0;Q<X.length;Q++)q=q*31+X.charCodeAt(Q)>>>0;const L=m.variants[R?3:q%3];return v[w]={id:w,p:N,x:L.x,y:L.y,w:L.w,h:L.h,aspect:L.w/L.h,mask:L.mask,fill:L.fill,inner:R?{x:.18,y:.24,w:.64,h:.66}:null,ph:!0},v[w]}}}function Ht(){const r=document.createElement("canvas");r.width=512,r.height=512;const e=r.getContext("2d",{willReadFrequently:!0});e.fillStyle="#000",e.fillRect(0,0,512,512);const t=(m,N,v,b,w)=>{e.beginPath(),e.moveTo(m+w,N),e.arcTo(m+v,N,m+v,N+b,w),e.arcTo(m+v,N+b,m,N+b,w),e.arcTo(m,N+b,m,N,w),e.arcTo(m,N,m+v,N,w),e.closePath()},y=(m,N,v)=>{const b=e.createRadialGradient(m,N,v*.1,m,N,v);return b.addColorStop(0,"rgb(120,120,120)"),b.addColorStop(1,"rgb(60,60,60)"),b},D=[];e.save(),e.translate(0,0),e.beginPath(),e.ellipse(128,128,104,98,0,0,Math.PI*2),e.fillStyle=y(118,118,110),e.fill(),e.lineWidth=6,e.strokeStyle="rgb(210,210,210)",e.stroke(),e.lineWidth=3,e.strokeStyle="rgb(150,150,150)";for(let m=0;m<3;m++)e.beginPath(),e.ellipse(128,128,70-m*22,64-m*20,.4,0,Math.PI*2),e.stroke();e.restore(),D.push({x:20,y:26,w:216,h:204}),t(276,58,216,142,16),e.fillStyle=y(384,129,140),e.fill(),e.lineWidth=6,e.strokeStyle="rgb(210,210,210)",e.stroke(),e.lineWidth=3,e.strokeStyle="rgb(160,160,160)",t(300,80,80,98,8),e.stroke(),t(396,80,72,40,6),e.stroke();for(let m=0;m<4;m++)e.beginPath(),e.moveTo(400,136+m*12),e.lineTo(466,136+m*12),e.stroke();D.push({x:270,y:52,w:228,h:154}),e.beginPath(),e.moveTo(106,300),e.lineTo(150,300),e.lineTo(150,322),e.quadraticCurveTo(184,334,184,368),e.lineTo(184,480),e.quadraticCurveTo(184,494,170,494),e.lineTo(86,494),e.quadraticCurveTo(72,494,72,480),e.lineTo(72,368),e.quadraticCurveTo(72,334,106,322),e.closePath(),e.fillStyle=y(128,400,120),e.fill(),e.lineWidth=6,e.strokeStyle="rgb(210,210,210)",e.stroke(),e.fillStyle="rgb(190,190,190)",e.fillRect(100,286,56,18),e.lineWidth=2,e.strokeStyle="rgb(150,150,150)",e.beginPath(),e.moveTo(76,410),e.lineTo(180,410),e.stroke(),D.push({x:66,y:280,w:124,h:220}),e.lineWidth=10,e.strokeStyle="rgb(120,120,120)",e.beginPath(),e.moveTo(350,300),e.quadraticCurveTo(384,262,418,300),e.stroke(),t(282,296,204,202,34),e.fillStyle="rgb(34,34,34)",e.fill(),e.lineWidth=7,e.strokeStyle="rgb(170,170,170)",e.stroke(),e.setLineDash([4,4]),e.lineWidth=5,e.strokeStyle="rgb(200,200,200)",e.beginPath(),e.moveTo(300,320),e.lineTo(468,320),e.stroke(),e.setLineDash([]),D.push({x:276,y:270,w:216,h:234});for(const m of D)Object.assign(m,zt(e,m.x,m.y,m.w,m.h,.08));return{canvas:r,variants:D}}const St=.4,Ve=320,He=32,Vt=`
attribute vec2 aPos; attribute vec2 aUV; attribute vec4 aW;
uniform vec2 uRes;
varying vec2 vUV; varying vec4 vW;
void main(){ vUV = aUV; vW = aW; vec2 c = aPos / uRes * 2.0 - 1.0; gl_Position = vec4(c.x, -c.y, 0.0, 1.0); }`,Kt=`
precision mediump float;
uniform sampler2D uTex;
varying vec2 vUV; varying vec4 vW;
void main(){
  float l = dot(texture2D(uTex, vUV).rgb, vec3(0.299, 0.587, 0.114));
  l = max(l - 0.025, 0.0) * 1.026;
  gl_FragColor = vW * l;
}`,rt=`
attribute vec2 aPos;
varying vec2 vUV;
void main(){ vUV = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,jt=`
precision mediump float;
uniform sampler2D uTex; uniform vec2 uTexel;
varying vec2 vUV;
void main(){
  vec2 o = uTexel;
  gl_FragColor = 0.25 * (texture2D(uTex, vUV + vec2(-o.x, -o.y)) + texture2D(uTex, vUV + vec2(o.x, -o.y))
    + texture2D(uTex, vUV + vec2(-o.x, o.y)) + texture2D(uTex, vUV + vec2(o.x, o.y)));
}`,Yt=`
precision mediump float;
uniform sampler2D uTex; uniform vec2 uDir;
varying vec2 vUV;
void main(){
  vec4 s = texture2D(uTex, vUV) * 0.2270;
  s += (texture2D(uTex, vUV + uDir * 1.3846) + texture2D(uTex, vUV - uDir * 1.3846)) * 0.3162;
  s += (texture2D(uTex, vUV + uDir * 3.2308) + texture2D(uTex, vUV - uDir * 3.2308)) * 0.0703;
  gl_FragColor = s;
}`,$t=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uDen; uniform sampler2D uGlow;
uniform vec2 uRes; uniform float uT; uniform float uDpr; uniform float uDenScale; uniform float uLanes;
uniform vec3 uBg; uniform vec3 uCO; uniform vec3 uCP; uniform vec3 uCM; uniform vec3 uCS; uniform vec3 uCore;
uniform vec3 uTint; uniform vec3 uMonoTint; uniform vec3 uPaper; uniform vec3 uScanCol;
uniform vec3 uBeltA; uniform vec3 uBeltB; uniform vec3 uRail; uniform vec3 uLamp; uniform vec3 uGridCol; uniform vec3 uBgGlow;
uniform vec4 uP0; // gain, coreAmt, rim, glow
uniform vec4 uP1; // scan, noise, vignette, curve
uniform vec4 uP2; // mono, invert, thermal, edge
uniform vec4 uP3; // spot, glitch, static, shellEdge
uniform vec4 uP4; // beltStyle, beltContrast, grid, bgGlow
uniform vec3 uSpot;
uniform vec4 uFlash;
uniform vec4 uL0R; uniform vec4 uL1R; // lane rects (px, y down): x0 y0 x1 y1
uniform vec4 uL0;  uniform vec4 uL1;  // axis (0 = vertical travel), dir (+1 / -1), belt phase px, flare
uniform vec4 uL0S; uniform vec4 uL1S; // speed (slots/s), rail px, scan frac, exit frac
uniform float uRoller; uniform float uHaz;
uniform sampler2D uPlA; uniform sampler2D uPlB;            // the places behind the belts (view/places.js)
uniform vec4 uPl0; uniform vec4 uPl1;                      // base (share of the picture), gate kind (0 flaps, 1 rope), fade-in 0..1, focus x
uniform vec4 uGa0; uniform vec4 uGa1;                      // gate: open 0..1, red 0..1, weight of the bag box 0..1, -
uniform vec4 uBx0; uniform vec4 uBx1;                      // box of the bag in front (px)
uniform vec3 uPlTint; uniform float uPlK; uniform vec3 uGateCol;
varying vec2 vUV;

vec3 gBelt; vec3 gScan; float gReveal;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

vec3 thermal(float x){
  x = clamp(x, 0.0, 1.0);
  vec3 c = mix(vec3(0.0), vec3(0.32, 0.05, 0.55), smoothstep(0.0, 0.25, x));
  c = mix(c, vec3(0.95, 0.1, 0.18), smoothstep(0.2, 0.48, x));
  c = mix(c, vec3(1.0, 0.82, 0.12), smoothstep(0.45, 0.75, x));
  c = mix(c, vec3(1.0, 1.0, 0.95), smoothstep(0.75, 1.0, x));
  return c;
}

// line light on the monitor: adds on dark monitors, darkens on the light one
vec3 ink(vec3 base, vec3 l){
  return uP2.y > 0.5 ? base * (1.0 - clamp(l * 1.25, 0.0, 1.0) * (1.0 - uPlTint)) : base + l * uPlTint;
}

// belt surface: u = rollers, f = position on one roller, c = across, k = contrast
vec3 beltSurf(float u, float along, float c, float k){
  float f = fract(u);
  vec3 col;
  if (uP4.x < 0.5) {
    float body = sin(f * 3.14159);
    float sh = 0.18 + 0.82 * pow(max(body, 0.0001), 0.7);
    float sx = (f - 0.3) * 8.0;
    float spec = exp(-sx * sx);
    col = mix(uBeltA, uBeltB, sh * 0.55 * k) + uBeltB * spec * 0.35 * k;
    col *= 0.25 + 0.75 * smoothstep(0.0, 0.08, f) * smoothstep(1.0, 0.92, f);
  } else if (uP4.x < 1.5) {
    float rib = smoothstep(0.30, 0.48, abs(fract(u * 3.0) - 0.5));
    col = mix(uBeltA, uBeltB, (0.12 + rib * 0.35) * k);
    col *= 0.85 + 0.15 * hash(floor(vec2(along, c) / (3.0 * uDpr)));
  } else if (uP4.x < 2.5) {
    float seam = 1.0 - smoothstep(0.0, 0.05, f) * smoothstep(1.0, 0.95, f);
    float pl = 0.5 + 0.5 * sin(c / (6.0 * uDpr));
    col = mix(uBeltA, uBeltB, (0.25 + 0.12 * pl) * k);
    col = mix(col, uBeltA * 0.4, seam * 0.8 * k);
  } else {
    float dl = (0.5 - abs(f - 0.5));
    float line = 1.0 - smoothstep(0.03, 0.09, dl);
    col = uBeltA + uBeltB * line * 0.35 * k;
  }
  return col;
}

// metal of the gate: rail tone with a soft highlight; x = 0..1 across the profile
vec3 metal(float x){
  return uRail * (0.45 + 0.55 * sin(clamp(x, 0.0, 1.0) * 3.14159)) + uRail * 0.6 * exp(-(x - 0.3) * (x - 0.3) * 81.0);
}
vec3 lampAt(vec2 d, vec2 h){
  float dd = length(max(abs(d) - h, 0.0));
  return uLamp * (smoothstep(1.2 * uDpr, 0.0, dd) * 1.1 + exp(-dd / (5.0 * uDpr)) * 0.35);
}

// the place behind the belt: q in px from the top left of the lane, y0 = where the picture stands
vec3 hall(sampler2D t, vec2 q, float W, float y0, vec4 P){
  const float A = 1.512;                                   // picture aspect
  float full = W / A;
  float k = max(1.0, y0 / (P.x * full));                   // cover: grows only when the room above the gate is taller
  float mx = clamp(P.w, 0.5 / k, 1.0 - 0.5 / k);           // the middle of what stays visible
  vec2 st = vec2(mx + (q.x - 0.5 * W) / (k * W), P.x - (y0 - q.y) / (k * full));
  if (st.y < 0.0 || st.y > 1.0) return vec3(0.0);
  vec3 l = max(texture2D(t, st).rgb - 0.05, 0.0) * 1.05;
  float m = max(max(l.r, l.g), l.b);
  l *= 0.45 + 0.55 * m;                                    // surfaces fall back, lines stay
  l *= P.z * uPlK;
  if (uP2.z > 0.5) l = mix(l, vec3(1.7, 0.75, 0.12) * m * uPlK * P.z, smoothstep(0.6, 0.95, m));   // heat picture: lamps are hot
  return l * smoothstep(0.0, 10.0 * uDpr, q.y);
}

// row of turnstiles (or rope posts) standing on y0; q.x from the middle, q.y up from the floor
vec3 gateRow(vec3 col, vec2 q, float W, vec4 P, vec4 G){
  float s = 0.122 * W, h = 0.075 * W;
  if (q.y < 0.0 || q.y > h * 1.6) return col;
  float xi = q.x / s;
  float pi = clamp(floor(xi) + 0.5, -2.5, 2.5);
  float dx = abs(q.x - pi * s);
  float ci = floor(xi + 0.5);
  float px = abs(q.x - ci * s);
  float mid = step(abs(ci), 0.5);
  float open = G.x * mid;
  vec3 led = mix(uGateCol, vec3(1.0, 0.16, 0.12), G.y);
  float K = uPlK * 2.0 * P.z;
  // light that falls through the open passage
  float spill = open * exp(-px * px / (s * s * 0.09)) * (1.0 - q.y / (h * 1.6));
  if (P.y < 0.5) {
    float pw = 0.018 * W;
    float ex = s * 0.5 - pw - px;                          // distance from the next post
    float flap = step(0.0, ex) * step(ex, (s * 0.5 - pw) * 0.94 * (1.0 - open)) * step(abs(ci), 2.5) * step(q.y, h * 0.8) * step(h * 0.14, q.y);
    float rim = flap * (1.0 - smoothstep(0.0, 1.3 * uDpr, min(min(h * 0.8 - q.y, q.y - h * 0.14), abs(ex - (s * 0.5 - pw) * 0.94 * (1.0 - open)))));
    col = ink(col, vec3(0.10 * flap + 0.55 * rim) * K);
    vec2 b = vec2(dx, abs(q.y - h * 0.5)) - vec2(pw, h * 0.5) + 3.0 * uDpr;
    float sd = length(max(b, 0.0)) + min(max(b.x, b.y), 0.0) - 3.0 * uDpr;
    float body = 1.0 - smoothstep(-0.5 * uDpr, 0.5 * uDpr, sd);
    vec3 pc = uP2.y > 0.5 ? uBeltB * 0.9 : uBg + uRail * 0.35;
    col = mix(col, pc, body);
    col = ink(col, vec3(0.8 * (1.0 - smoothstep(0.0, 1.4 * uDpr, abs(sd + 0.7 * uDpr)))) * K);
    vec2 ld = max(vec2(dx - pw * 0.38, abs(q.y - h * 0.72) - h * 0.13), 0.0);
    float l = length(ld);
    float on = 0.75 + 0.6 * G.x * step(abs(pi), 0.6);
    vec3 lc = led * (smoothstep(1.0 * uDpr, 0.0, l) + exp(-l / (3.5 * uDpr)) * 0.45) * on * P.z;
    col = uP2.y > 0.5 ? mix(col, led * 0.8, clamp(smoothstep(1.0 * uDpr, 0.0, l), 0.0, 1.0)) : col + lc;
  } else {
    float pw = 0.007 * W;
    float post = (1.0 - smoothstep(pw - 0.5 * uDpr, pw + 0.5 * uDpr, dx)) * step(q.y, h);
    float ball = 1.0 - smoothstep(0.0, 1.0 * uDpr, length(vec2(dx, q.y - h * 1.08)) - pw * 1.9);
    float foot = (1.0 - smoothstep(0.0, 1.0 * uDpr, dx - pw * 3.0)) * step(q.y, 2.5 * uDpr);
    float r = px / (s * 0.5);
    float drop = open * 0.72;
    float ry = h * (0.92 - drop) - h * 0.34 * (1.0 - drop) * (1.0 - r * r);
    float rope = step(abs(ci), 2.5) * (1.0 - smoothstep(1.4 * uDpr, 2.4 * uDpr, abs(q.y - ry))) * (1.0 - open * 0.75);
    col = ink(col, vec3(0.75 * max(max(post, ball), foot)) * K);
    vec3 rc = mix(vec3(1.0, 0.24, 0.3), led, G.y);
    col = uP2.y > 0.5 ? mix(col, rc * 0.7, rope) : col + rc * rope * 0.75 * P.z;
    float l = length(vec2(dx, q.y - h * 1.08));
    if (uP2.y < 0.5) col += led * exp(-l / (3.0 * uDpr)) * (0.35 + 0.8 * G.x * step(abs(pi), 0.6)) * P.z;
  }
  return uP2.y > 0.5 ? mix(col, uGateCol * 0.8, spill * 0.5) : col + uGateCol * spill * 0.8;
}

float boxDim(vec2 p, vec4 B, float a){
  vec2 d = max(B.xy - p, p - B.zw);
  return a * (1.0 - smoothstep(-26.0 * uDpr, 10.0 * uDpr, max(d.x, d.y)));
}

void laneShade(vec2 p, vec4 R, vec4 L, vec4 S, sampler2D t, vec4 P, vec4 G, vec4 B){
  if (p.x < R.x || p.x > R.z || p.y < R.y || p.y > R.w) return;
  vec2 sz = R.zw - R.xy;
  vec2 q = p - R.xy;
  float W = sz.x, H = sz.y;
  float dim = 1.0 - 0.5 * boxDim(p, B, G.z);               // behind the things in the bag the place steps back
  float rail = S.y;
  vec3 base = uP2.y > 0.5 ? uBeltB * 0.96 : uBg * 0.7;
  if (L.x < 0.5) {
    // ---- one belt: the hall, the scanner gate, and the belt that comes out of it towards us
    float g0 = 0.42 * H, g1 = 0.468 * H, yf = 0.60 * H;
    float c = q.x - W * 0.5, ac = abs(c), xr = (W * 0.5 - ac) / rail;   // 0 at the screen edge, 1 at the inner side of the post
    vec3 col;
    if (q.y < g0) {
      col = ink(base, hall(t, q, W, g0, P) * dim);
      vec3 row = gateRow(col, vec2(c, g0 - q.y), W, P, G);
      col = mix(col, row, 0.45 + 0.55 * dim);
      col = ink(col, vec3(0.5) * uPlK * exp(-(g0 - q.y) / (2.0 * uDpr)));
    } else if (q.y < g1 && xr > -1.0) {
      float x = (q.y - g0) / (g1 - g0);
      col = metal(x) * (0.55 + 0.45 * smoothstep(0.0, 1.5, xr));
      col += lampAt(vec2(ac - 0.29 * W, q.y - mix(g0, g1, 0.55)), vec2(0.045 * W, 1.6 * uDpr));
      col *= 0.6 + 0.4 * dim;
    } else {
      // tunnel: nested frames running back into the dark, lead curtain at the far end
      float tb = 0.30 * W;                                  // half width of the belt at the far end
      float ty = clamp((q.y - g1) / (yf - g1), 0.0, 1.0);
      vec3 tun = uBg * 0.45 + uRail * 0.10 * (1.0 - ty);
      float cur = step(ac, tb) * smoothstep(0.12, 0.2, ty);
      float strip = 0.5 + 0.5 * sin(c / (7.0 * uDpr) * 3.14159 + 0.6 * sin(uT * 3.0 + c * 0.05) * L.w);
      tun = mix(tun, uBg * 0.5 + uRail * (0.10 + 0.34 * strip) * (0.4 + 0.6 * ty), cur);
      float fr = min(abs(ac - tb), abs(q.y - mix(g1, yf, 0.16)) + step(tb, ac) * 1e4);
      tun += uRail * 0.5 * exp(-fr / (1.2 * uDpr)) * step(ac, tb + 2.0 * uDpr);
      col = tun;
      if (q.y > yf) {
        float tt = (q.y - yf) / (H - yf);
        float near = W * 0.5 - rail - 1.0 * uDpr;
        float hw = mix(tb, near, tt);
        float a = tb / (near - tb);                         // vanishing point of the belt edges
        float len = H - yf;
        float u = -(1.0 + a) * (1.0 + a) * len / uRoller / (tt + a) - L.z / uRoller;
        float k = uP4.y / (1.0 + S.x * 0.5) * smoothstep(-0.05, 0.3, tt);
        vec3 belt = beltSurf(u, q.y, c / hw * near, k);
        belt *= 1.0 - 0.45 * smoothstep(0.75, 1.0, ac / hw);
        // side skirts and the edge of the belt
        vec3 skirt = uRail * (0.16 + 0.22 * smoothstep(near, hw, ac));
        float e = (ac - hw) / (2.6 * uDpr);
        belt = mix(belt, skirt, step(0.0, e)) + uRail * 0.8 * exp(-e * e);
        col = belt * mix(0.35, 1.0, smoothstep(0.0, 0.35, tt));
      }
      // light under the lintel
      col += uRail * 0.35 * exp(-(q.y - g1) / (3.0 * uDpr));
    }
    // posts of the gate, down to the end of the belt
    if (q.y >= g0 && xr < 1.0) {
      vec3 post = metal(1.0 - xr);
      if (uHaz > 0.5) post = mix(post * 0.35, vec3(1.0, 0.78, 0.1) * (0.45 + 0.4 * sin(xr * 3.14159)), step(0.5, fract((q.y + xr * rail) / (14.0 * uDpr))));
      post *= 1.0 - 0.6 * smoothstep(0.15, 0.0, xr);
      post += lampAt(vec2((xr - 0.5) * rail, q.y - 0.545 * H), vec2(1.7 * uDpr, 0.028 * H));
      post += lampAt(vec2((xr - 0.5) * rail, q.y - 0.80 * H), vec2(1.2 * uDpr, 0.012 * H)) * 0.7;
      post += uGateCol * G.x * 0.35 * exp(-abs(q.y - 0.545 * H) / (0.05 * H));
      col = post;
    }
    gBelt = col;
    float dsc = abs(q.y - g1);
    float on = step(ac, W * 0.5 - rail);
    gScan = uScanCol * on * (exp(-dsc / (1.2 * uDpr)) * (0.30 + 1.0 * L.w) + exp(-dsc / (9.0 * uDpr)) * (0.06 + 0.5 * L.w));
    gReveal = smoothstep(0.0, 3.0 * uDpr, q.y) * (1.0 - smoothstep(H - 10.0 * uDpr, H, q.y));
    return;
  }
  // ---- two belts: the hall above, the belt runs across the lower part
  float len = W;
  float along = L.y > 0.0 ? q.x : len - q.x;
  float y0 = 0.70 * H;
  vec3 col;
  float ry = (H - q.y) / rail;                              // 0 at the lower edge, 1 at the inner side of the rail
  if (q.y < y0) {
    col = ink(base, hall(t, q, W, y0, P) * dim);
    vec3 row = gateRow(col, vec2(q.x - W * 0.5, y0 - q.y), W, P, G);
    col = mix(col, row, 0.45 + 0.55 * dim);
  } else {
    float tt = (q.y - y0) / (H - rail - y0);
    float slant = (q.x - W * 0.5) * (tt - 1.0) * 0.28;      // the rollers fan out towards us
    float u = (along + (L.y > 0.0 ? slant : -slant) - L.z) / uRoller;
    col = beltSurf(u, along, q.y, uP4.y / (1.0 + S.x * 0.5));
    col *= mix(0.4, 1.0, smoothstep(0.0, 0.5, tt));
    float e = (q.y - y0) / (2.4 * uDpr);
    col += uRail * 1.1 * exp(-e * e);
    if (ry < 1.0) {
      col = metal(1.0 - ry);
      if (uHaz > 0.5) col = mix(col * 0.35, vec3(1.0, 0.78, 0.1) * 0.7, step(0.5, fract((along + q.y) / (14.0 * uDpr))));
      float sp = 120.0 * uDpr;
      float la = mod(along + sp * 0.25, sp) - sp * 0.5;
      col += lampAt(vec2(la, (ry - 0.5) * rail), vec2(7.0 * uDpr, 1.5 * uDpr));
    }
  }
  float scanPx = S.z * len;
  float exitPx = S.w * len;
  float inTunnel = 1.0 - smoothstep(scanPx - 1.0, scanPx + 1.0, along);
  float outTunnel = smoothstep(exitPx - 1.0, exitPx + 1.0, along);
  float curtain = 0.5 + 0.5 * sin(q.y / (7.0 * uDpr) * 3.14159 + 0.6 * sin(uT * 3.0 + q.y * 0.05) * L.w);
  float flap = smoothstep(0.0, scanPx, along);
  vec3 tun = uBg * 0.5 + uRail * (0.15 + 0.45 * curtain * flap) * (0.5 + 0.5 * flap);
  tun *= 1.0 - 0.6 * step(abs(fract(q.y / (14.0 * uDpr)) - 0.5), 0.04);
  col = mix(col, tun, inTunnel);
  float curtain2 = 0.5 + 0.5 * sin(q.y / (7.0 * uDpr) * 3.14159);
  vec3 tun2 = uBg * 0.5 + uRail * (0.12 + 0.3 * curtain2) * smoothstep(len, exitPx, along);
  col = mix(col, tun2, outTunnel);
  float lip = exp(-abs(along - scanPx + 3.0 * uDpr) / (1.5 * uDpr)) + exp(-abs(along - exitPx - 3.0 * uDpr) / (1.5 * uDpr));
  col += uRail * 0.9 * lip;
  col *= mix(0.45, 1.0, smoothstep(scanPx, scanPx + len * 0.05, along));
  col *= mix(0.45, 1.0, smoothstep(exitPx, exitPx - len * 0.04, along));
  gBelt = col;
  float dsc = abs(along - scanPx);
  gScan = uScanCol * (exp(-dsc / (1.2 * uDpr)) * (0.55 + 0.9 * L.w) + exp(-dsc / (9.0 * uDpr)) * (0.12 + 0.5 * L.w));
  gReveal = smoothstep(scanPx, scanPx + 2.0 * uDpr, along) * (1.0 - smoothstep(exitPx - 10.0 * uDpr, exitPx, along));
}

void main(){
  vec2 fc = gl_FragCoord.xy;
  vec2 p = vec2(fc.x, uRes.y - fc.y);
  vec2 uv = fc / uRes;
  float gli = uP3.y;
  if (gli > 0.0) {
    float st = floor(uT * 9.0);
    float band = floor(p.y / (16.0 * uDpr));
    float h = hash(vec2(band, st));
    float tear = step(1.0 - 0.11 * gli, h) * (hash(vec2(st, band + 7.0)) - 0.5) * 70.0 * uDpr * gli;
    float bar = fract(uT * 0.21);
    float by = uv.y - (1.0 - bar);
    float rb = exp(-by * by * 300.0);
    tear += rb * sin(p.y * 0.15 + uT * 40.0) * 5.0 * uDpr * gli;
    p.x += tear; uv.x += tear / uRes.x;
  }
  // housing
  vec2 q = uv * 2.0 - 1.0;
  gBelt = uBg * (0.8 + 0.2 * hash(floor(p / (4.0 * uDpr)))) + uBgGlow * uP4.w * (1.0 - smoothstep(0.0, 1.6, dot(q, q)));
  gScan = vec3(0.0); gReveal = 0.0;
  laneShade(p, uL0R, uL0, uL0S, uPlA, uPl0, uGa0, uBx0);
  if (uLanes > 1.5) laneShade(p, uL1R, uL1, uL1S, uPlB, uPl1, uGa1, uBx1);

  float sc = uDenScale;
  vec2 tx = 1.25 / uRes;
  vec4 D = texture2D(uDen, uv) * sc;
  vec4 gx = (texture2D(uDen, uv + vec2(tx.x, 0.0)) - texture2D(uDen, uv - vec2(tx.x, 0.0))) * sc;
  vec4 gy = (texture2D(uDen, uv + vec2(0.0, tx.y)) - texture2D(uDen, uv - vec2(0.0, tx.y))) * sc;
  vec4 G = texture2D(uGlow, uv) * sc;
  D *= gReveal; gx *= gReveal; gy *= gReveal; G *= gReveal;
  float gain = uP0.x;
  float shellV = mix(D.a, length(vec2(gx.a, gy.a)) * 2.2, uP3.w);
  float tot = D.r + D.g + D.b;
  float totAll = tot + shellV * 0.6;
  float edge = length(vec2(gx.r + gx.g + gx.b, gy.r + gy.g + gy.b));
  vec3 outc;
  if (uP2.z > 0.5) {
    float v = (D.r + D.g * 0.2) * gain + shellV * 0.35 + edge * uP0.z * 0.35;
    float gv = (G.r + G.g * 0.2) * gain * uP0.w * 0.6;
    vec3 th = thermal(1.0 - exp(-(v + gv) * 0.9)) + uCS * shellV * 0.6;
    outc = gBelt * (1.0 - clamp(totAll * 0.9, 0.0, 0.9)) + th;
  } else if (uP2.y > 0.5) {
    vec3 aO = max(vec3(1.12) - uCO, vec3(0.12));
    vec3 aP = max(vec3(1.12) - uCP, vec3(0.12));
    vec3 aM = max(vec3(1.12) - uCM, vec3(0.12));
    vec3 aS = max(vec3(1.0) - uCS, vec3(0.1));
    vec3 ab = (D.r * aO + D.g * aP + D.b * aM + shellV * aS * 0.7) * gain * 1.1 + edge * uP0.z * 0.4 + (D.r + D.g + D.b) * 0.18;
    outc = gBelt * exp(-ab);
    outc *= 1.0 - 0.18 * clamp((G.r + G.g + G.b) * 2.0, 0.0, 1.0);
  } else if (uP2.w > 0.5) {
    float e = length(vec2(gx.r + gx.g + gx.b + gx.a * 0.6, gy.r + gy.g + gy.b + gy.a * 0.6)) * gain;
    float line = smoothstep(0.06, 0.32, e);
    outc = gBelt + uCore * line * 0.95 + uCore * 0.1 * (1.0 - exp(-tot * gain)) + uCore * 0.25 * (1.0 - exp(-(G.r + G.g + G.b) * gain)) * uP0.w;
  } else {
    // hue weighted by density^1.5: two overlapping things keep a mixed hue, the denser one leads
    vec4 D2 = D * sqrt(D + 0.0001);
    vec3 dens = D2.r * uCO + D2.g * uCP + D2.b * uCM + shellV * sqrt(shellV + 0.0001) * uCS * 0.5;
    float mx = max(max(dens.r, dens.g), dens.b);
    vec3 hue = dens / (mx + 0.0005);
    // compressed tone: one layer ~ 0.55, two ~ 0.8, the white core only from about three layers on
    float tv = (tot + shellV * 0.8) * gain * 0.85;
    float inten = tv / (1.0 + tv) * 1.3;
    vec3 col = hue * min(inten, 1.0);
    col += hue * edge * uP0.z * (0.45 + 0.3 * gain);
    float core = smoothstep(uP0.y + 0.7, uP0.y + 2.4, tot);
    col = mix(col, uCore, core * 0.55);
    vec3 gc = G.r * uCO + G.g * uCP + G.b * uCM + G.a * uCS * 0.5;
    col += (1.0 - exp(-gc * gain * 0.9)) * uP0.w * 0.8;
    outc = gBelt * (1.0 - clamp(totAll * 0.9, 0.0, 0.88)) + col;
  }
  if (uP4.z > 0.0) {
    float sp = 22.0 * uDpr;
    vec2 gm = mod(p, vec2(sp));
    float gl1 = 1.0 - smoothstep(0.0, 1.0 * uDpr, min(gm.x, gm.y));
    vec2 gm2 = mod(p, vec2(sp * 5.0));
    float gl2 = 1.0 - smoothstep(0.0, 1.5 * uDpr, min(gm2.x, gm2.y));
    outc += uGridCol * (gl1 * 0.5 + gl2) * uP4.z;
  }
  if (gli > 0.0) {
    vec2 so = vec2(3.5 * uDpr * gli / uRes.x, 0.0);
    vec4 Dl = texture2D(uDen, uv - so) * sc * gReveal;
    vec4 Dr = texture2D(uDen, uv + so) * sc * gReveal;
    float tl = Dl.r + Dl.g + Dl.b, tr = Dr.r + Dr.g + Dr.b;
    outc.r += (tl - tot) * 0.45 * gli;
    outc.b += (tr - tot) * 0.45 * gli;
    outc.g += (tr - tot) * 0.15 * gli;
    float bar = fract(uT * 0.21);
    float by = uv.y - (1.0 - bar);
    outc *= 1.0 + 0.35 * exp(-by * by * 120.0) * gli;
    // one short picture loss at most every third of a second (never faster than 3 flashes a second)
    float slot = uT * 2.8;
    float drop = step(1.0 - 0.15 * gli, hash(vec2(floor(slot), 3.7))) * step(fract(slot), 0.38);
    outc = mix(outc, vec3(hash(p * 0.37 + uT)) * vec3(0.4, 0.5, 0.4), drop * 0.85);
  }
  outc += gScan;
  if (uP2.x > 0.5) outc = uMonoTint * dot(outc, vec3(0.3, 0.55, 0.15)) * 1.15;
  outc *= uTint;
  if (uP3.x > 0.0) {
    float d = length(p - uSpot.xy);
    float light = 0.2 + 0.8 * smoothstep(uSpot.z, uSpot.z * 0.45, d);
    outc *= mix(1.0, light, uP3.x);
  }
  float sl = 0.5 + 0.5 * cos(p.y / uDpr * 2.0944);
  outc *= 1.0 - uP1.x * (1.0 - sl);
  outc *= 1.0 + 0.05 * uP1.x * sin(uv.y * 7.0 + uT * 1.7);
  outc += (hash(p + fract(uT * 7.13) * vec2(91.7, 37.3)) - 0.5) * uP1.y;
  float v2 = dot(q, q);
  outc *= 1.0 - uP1.z * smoothstep(0.35, 2.0, v2);
  outc *= 1.0 - uP1.w * 0.6 * smoothstep(1.2, 2.0, v2);
  outc += vec3(0.035) * uP1.w * (1.0 - smoothstep(0.0, 0.9, length(q - vec2(-0.45, 0.55))));
  if (uP3.z > 0.0) {
    float s = hash(floor(p / (2.0 * uDpr)) + floor(uT * 30.0) * vec2(1.7, 9.1));
    outc = mix(outc, vec3(s) * vec3(0.75, 0.95, 0.8), uP3.z * 0.8);
  }
  outc += uFlash.rgb * uFlash.a;
  gl_FragColor = vec4(clamp(outc, 0.0, 1.0), 1.0);
}`,Tt=["uDen","uGlow","uRes","uT","uDpr","uDenScale","uLanes","uBg","uCO","uCP","uCM","uCS","uCore","uTint","uMonoTint","uPaper","uScanCol","uBeltA","uBeltB","uRail","uLamp","uGridCol","uBgGlow","uP0","uP1","uP2","uP3","uP4","uSpot","uFlash","uL0R","uL1R","uL0","uL1","uL0S","uL1S","uRoller","uHaz","uPl0","uPl1","uGa0","uGa1","uBx0","uBx1","uPlTint","uPlK","uGateCol"],Rt=l=>(l&l-1)===0;function Qt(l,r){const e={ok:!1,lost:!1,drawCalls:0};let t=null,y=null,D,m,N,v=[],b=null,w=null,A=null,R=0,q=0;const X=new Float32Array(Ve*He),L=new Float32Array(Ve*He),Q=new Int16Array(Ve),de=new Int32Array(64),ue=new Int32Array(64);let te=0;const he=new Map,fe=new Map,xe=[null,null];let Re=null;function J(k,S,V){const B=(Z,ce)=>{const Pe=t.createShader(Z);if(t.shaderSource(Pe,ce),t.compileShader(Pe),!t.getShaderParameter(Pe,t.COMPILE_STATUS)&&!t.isContextLost())throw new Error("[view] shader: "+t.getShaderInfoLog(Pe));return Pe},M=t.createProgram();if(t.attachShader(M,B(t.VERTEX_SHADER,k)),t.attachShader(M,B(t.FRAGMENT_SHADER,S)),V.forEach((Z,ce)=>t.bindAttribLocation(M,ce,Z)),t.linkProgram(M),!t.getProgramParameter(M,t.LINK_STATUS)&&!t.isContextLost())throw new Error("[view] link: "+t.getProgramInfoLog(M));const z={},ae=t.getProgramParameter(M,t.ACTIVE_UNIFORMS)||0;for(let Z=0;Z<ae;Z++){const ce=t.getActiveUniform(M,Z);z[ce.name]=t.getUniformLocation(M,ce.name)}return{p:M,u:z}}function Me(k,S){const V=t.createTexture();t.bindTexture(t.TEXTURE_2D,V),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,k,S,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const B=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,V,0),t.bindFramebuffer(t.FRAMEBUFFER,null),{t:V,f:B,w:k,h:S}}function _e(k){k&&t&&(t.deleteTexture(k.t),t.deleteFramebuffer(k.f))}function ke(k){const S=t.createTexture();t.bindTexture(t.TEXTURE_2D,S),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1);try{t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,k.src)}catch(B){console.warn("[view] page upload failed",B)}const V=Rt(k.w)&&Rt(k.h);return V&&t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,V?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),S}function Be(){e.ok=!1;try{t=l.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"})||l.getContext("experimental-webgl")}catch{t=null}if(!t){console.warn("[view] no WebGL, effects layer only");return}try{y={den:J(Vt,Kt,["aPos","aUV","aW"]),down:J(rt,jt,["aPos"]),blur:J(rt,Yt,["aPos"]),comp:J(rt,$t,["aPos"])}}catch(S){console.error(S.message),t=null;return}D=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,D),t.bufferData(t.ARRAY_BUFFER,L.byteLength,t.DYNAMIC_DRAW);const k=new Uint16Array(Ve*6);for(let S=0;S<Ve;S++){const V=S*4,B=S*6;k[B]=V,k[B+1]=V+1,k[B+2]=V+2,k[B+3]=V,k[B+4]=V+2,k[B+5]=V+3}m=t.createBuffer(),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,m),t.bufferData(t.ELEMENT_ARRAY_BUFFER,k,t.STATIC_DRAW),N=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,N),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),v=r.pages.map(ke),he.clear(),Re=t.createTexture(),t.bindTexture(t.TEXTURE_2D,Re),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),b=w=A=null,R&&q&&ye(),e.ok=!0}function ye(){_e(b),_e(w),_e(A),b=Me(R,q);const k=Math.max(1,Math.ceil(R/4)),S=Math.max(1,Math.ceil(q/4));w=Me(k,S),A=Me(k,S)}e.place=(k,S,V)=>{if(xe[k]=S,S&&V)for(fe.delete(S),fe.set(S,V);fe.size>4;)fe.delete(fe.keys().next().value)};function G(k){if(!k)return Re;let S=he.get(k);if(S)return S;const V=fe.get(k);if(!V)return Re;S=t.createTexture(),t.bindTexture(t.TEXTURE_2D,S),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGB,t.RGB,t.UNSIGNED_BYTE,V),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),he.set(k,S);for(const B of[...he.keys()]){if(he.size<=4)break;xe.includes(B)||(t.deleteTexture(he.get(B)),he.delete(B))}return S}e.resize=(k,S)=>{k===R&&S===q||(R=k,q=S,t&&e.ok&&!e.lost&&ye())},l.addEventListener("webglcontextlost",k=>{k.preventDefault(),e.lost=!0,e.ok=!1},!1),l.addEventListener("webglcontextrestored",()=>{e.lost=!1,Be()},!1),e.begin=()=>{te=0},e.quad=(k,S,V,B,M,z,ae,Z,ce,Pe,o,f,i,u,x,d,U)=>{if(te>=Ve)return;const _=te*He,n=X;n[_]=S,n[_+1]=V,n[_+2]=Pe,n[_+3]=o,n[_+8]=B,n[_+9]=M,n[_+10]=f,n[_+11]=o,n[_+16]=z,n[_+17]=ae,n[_+18]=f,n[_+19]=i,n[_+24]=Z,n[_+25]=ce,n[_+26]=Pe,n[_+27]=i;for(let T=0;T<4;T++){const H=_+T*8+4;n[H]=u,n[H+1]=x,n[H+2]=d,n[H+3]=U}Q[te]=k,te++};function Ce(k){t.useProgram(k.p),t.bindBuffer(t.ARRAY_BUFFER,N),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),t.disableVertexAttribArray(1),t.disableVertexAttribArray(2)}return e.draw=k=>{if(!t||!e.ok||e.lost||!b)return;e.drawCalls=0;const S=Math.min(v.length,64);ue.fill(0);for(let M=0;M<te;M++)ue[Q[M]]++;let V=0;for(let M=0;M<S;M++)de[M]=V,V+=ue[M],ue[M]=0;for(let M=0;M<te;M++){const z=Q[M],ae=(de[z]+ue[z])*He,Z=M*He;for(let ce=0;ce<He;ce++)L[ae+ce]=X[Z+ce];ue[z]++}if(t.bindFramebuffer(t.FRAMEBUFFER,b.f),t.viewport(0,0,R,q),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),te){t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(y.den.p),t.uniform2f(y.den.u.uRes,R,q),t.uniform1i(y.den.u.uTex,0),t.bindBuffer(t.ARRAY_BUFFER,D),t.bufferSubData(t.ARRAY_BUFFER,0,L.subarray(0,te*He)),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,m),t.enableVertexAttribArray(0),t.enableVertexAttribArray(1),t.enableVertexAttribArray(2),t.vertexAttribPointer(0,2,t.FLOAT,!1,32,0),t.vertexAttribPointer(1,2,t.FLOAT,!1,32,8),t.vertexAttribPointer(2,4,t.FLOAT,!1,32,16),t.activeTexture(t.TEXTURE0);for(let M=0;M<S;M++)ue[M]&&(t.bindTexture(t.TEXTURE_2D,v[M]),t.drawElements(t.TRIANGLES,ue[M]*6,t.UNSIGNED_SHORT,de[M]*12),e.drawCalls++);t.disable(t.BLEND)}Ce(y.down),t.bindFramebuffer(t.FRAMEBUFFER,w.f),t.viewport(0,0,w.w,w.h),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,b.t),t.uniform1i(y.down.u.uTex,0),t.uniform2f(y.down.u.uTexel,1/R,1/q),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.useProgram(y.blur.p),t.uniform1i(y.blur.u.uTex,0),t.bindFramebuffer(t.FRAMEBUFFER,A.f),t.bindTexture(t.TEXTURE_2D,w.t),t.uniform2f(y.blur.u.uDir,1.6/w.w,0),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindFramebuffer(t.FRAMEBUFFER,w.f),t.bindTexture(t.TEXTURE_2D,A.t),t.uniform2f(y.blur.u.uDir,0,1.6/w.h),t.drawArrays(t.TRIANGLE_STRIP,0,4),e.drawCalls+=3,Ce(y.comp),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,R,q);const B=y.comp.u;t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,G(xe[0])),t.uniform1i(B.uPlA,2),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,G(xe[1])),t.uniform1i(B.uPlB,3),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,b.t),t.uniform1i(B.uDen,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,w.t),t.uniform1i(B.uGlow,1),t.activeTexture(t.TEXTURE0),t.uniform2f(B.uRes,R,q),t.uniform1f(B.uDenScale,1/St);for(let M=0;M<Tt.length;M++){const z=Tt[M],ae=B[z],Z=k[z];!ae||Z==null||(typeof Z=="number"?t.uniform1f(ae,Z):Z.length===2?t.uniform2fv(ae,Z):Z.length===3?t.uniform3fv(ae,Z):t.uniform4fv(ae,Z))}t.drawArrays(t.TRIANGLE_STRIP,0,4),e.drawCalls++},e.pageSize=k=>r.pages[k],Be(),e}const Jt='ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, "Roboto Mono", monospace',Le=Math.PI*2,Zt=[5,5],ea=[],ie=l=>l<0?0:l>1?1:l,Ye=l=>1+2.9*Math.pow(l-1,3)+1.9*Math.pow(l-1,2),$e=l=>l<.5?2*l*l:1-Math.pow(-2*l+2,2)/2,Je=l=>String(l||"").toUpperCase(),st=l=>Je(Ge[l.type]&&Ge[l.type].name||l.type||"?"),Fe="#ffd75a",ta=.1,aa=.4,Oe=.11,oa=.07,la=.26,na={hand_open:[.23,.42],hand_grab:[.14,.29],hand_stamp:[.315,.79]},tt=(l,r)=>{const e=Math.sin(l*127.1+r*311.7)*43758.5453;return e-Math.floor(e)};function ra(l,r){const e=l.getContext("2d"),t=[],y={x:0,y:0,r:0},D={x:0,y:0,w:0,h:0,x0:0,y0:0,x1:0,y1:0,lx0:0,ly0:0,lx1:0,ly1:0};let m=null,N=-10,v=-10,b=0,w=null,A=0,R=1;const q={},X=(o,f=700)=>{const i=f*1e3+o;return q[i]||(q[i]=`${f} ${o}px ${Jt}`)},L=new Float32Array(128);let Q=0;function de(o){return o.t0=r.T,t.push(o),o}function ue(o,f){return e.font=X(f),e.measureText(o).width}const te={x:0,y:0,rot:0,px:0,flip:!1,type:"",a:1},he=new Map;function fe(o){const f=r.look(),i=o+"|"+f.id;let u=he.get(i);if(!u){const x=r.iconRaw(o,300,{look:f.id});u=document.createElement("canvas"),u.width=u.height=300;const d=u.getContext("2d");d.drawImage(x,0,0);const U=d.createLinearGradient(170,170,268,268);U.addColorStop(0,"rgba(0,0,0,1)"),U.addColorStop(1,"rgba(0,0,0,0)"),d.globalCompositeOperation="destination-in",d.fillStyle=U,d.fillRect(0,0,300,300),he.set(i,u),he.size>12&&he.delete(he.keys().next().value)}return u}function xe(o,f,i,u,x){if(x<=0)return;const d=na[o],U=fe(o);e.globalAlpha=Math.min(1,x),e.drawImage(U,f-d[0]*u,i-d[1]*u,u,u),e.globalCompositeOperation="source-over",e.globalAlpha=1}function Re(o,f,i,u,x=120,d=.55,U=0){r.reduced||de({k:"sparks",x:o,y:f,n:i,cols:u,speed:x,dur:d,spread:U,seed:++b})}function J(o){if(o.landed||(o.landed=!0,r.demo()))return;const f=r.tray;if(Re(f.x,f.y-8,o.gold?14:5,o.gold?[Fe,"#ffffff"]:[r.look().css.hud,"#ffffff"],o.gold?150:80,.4),r.emit("land",{type:o.type,gold:!!o.gold}),r.laneRect(0,D)>1)return;const i=t.find(u=>u.k==="seal");if(i&&r.T-i.t0<.5){i.gold=i.gold||!!o.gold;return}i&&(i.dur=-1),de({k:"seal",gold:!!o.gold,dur:1.15})}function Me(o,f){de({k:"touch",x:o,y:f,dur:.2});const i=r.pick(o,f);return i!=null&&r.objPose(i,te)&&de({k:"ping",id:null,oid:i,img:r.iconRaw(te.type,160,{look:r.look().id}),dur:.24}),i!=null}function _e(o,f,i,u,x){const d=r.look(),U=d.mono?d.css.monoTint:u==="o"?d.css.cO:u==="m"?d.css.cM:d.css.cP;de({k:"sweep",x:o,y:f,r:i,col:U,axis:x,dur:.28})}const ke={touch:Me,sweep:_e};ke.clear=()=>{t.length=0,m=null,N=-10,v=-10,R=1,w=null},ke.tick=()=>{for(let o=0;o<t.length;o++){const f=t[o];f.k==="fly"&&!f.landed&&r.T-f.t0>=f.delay+f.dur&&J(f)}for(let o=0;o<t.length;o++){const f=t[o];f.k==="stamp"&&!f.hit&&r.T-f.t0>=Oe&&(f.hit=!0,r.demo()||r.emit("thump",{power:1}))}for(let o=t.length-1;o>=0;o--)r.T-t[o].t0>t[o].dur+(t[o].delay||0)&&t.splice(o,1)};function Be(o){return r.refresh(),r.objPos(o,y)}ke.event=o=>{const f=r.look();switch(o.type){case"find":{const i=o.obj;if(!i)break;const u=!!i.gold;if(!Be(i.id)){J({type:i.type,gold:u});break}const x=u?Je(It(i.type)):st(i),d="+"+(o.points!=null?o.points:100),U=(Ge[i.type]||{}).mat;de({k:"ring",id:i.id,x:y.x,y:y.y,r:y.r,name:x,nw:ue(x,12),gold:u,dur:u?2.1:1.15}),r.demo()||de({k:"pts",id:i.id,x:y.x,y:y.y,r:y.r,txt:d,big:u?30:Math.min(26,17+3*(o.found||1)),col:f.invert?u?"#9a6b00":f.css.ring:u?Fe:"#ffffff",dur:u?1.3:.95}),Re(y.x,y.y,u?26:9,u?[Fe,"#ffffff","#ffb52e"]:[f.mono?f.css.monoTint:U==="o"?f.css.cO:U==="m"?f.css.cM:f.css.cP,f.css.core],u?230:130,u?.9:.45),u&&!r.demo()&&(m={t0:r.T,dur:.5,col:Fe,a:.22}),de({k:"fly",id:null,x:y.x,y:y.y,r:y.r,type:i.type,gold:u,img:r.iconRaw(i.type,112,{look:f.id}),dur:aa,delay:ta});break}case"wrong":{const i=o.obj;if(!i||!Be(i.id))break;const u=st(i);de({k:"wrong",id:i.id,bag:o.bag&&o.bag.id,x:y.x,y:y.y,r:y.r,name:u,nw:Math.max(ue(u,11),ue("ERLAUBT",14)),dur:1.25});break}case"empty":{const i=r.lastTap;de({k:"blip",x:i.x,y:i.y,dur:.35});break}case"bag:miss":{N=r.T;const i=o.missed||[];for(const u of i){if(!Be(u.id))continue;const x=st(u);de({k:"miss",id:u.id,x:y.x,y:y.y,r:y.r,name:x,nw:ue(x,12),dur:1.9})}break}case"bag:clear":{if(!o.bag)break;o.mult!=null&&(R=o.mult),o.clean&&de({k:"stamp",bag:o.bag.id,sub:o.bonus>0?"+"+o.bonus+" "+Xe.time:"",dur:1.15}),o.clean&&!r.demo()&&de({k:"walk",lane:o.bag.lane||0,delay:.24,dur:.95});let i=0;o.breath&&de({k:"praise",bag:o.bag.id,lane:o.bag.lane,txt:Xe.breath,pts:"+"+o.breath,row:i++,delay:.12,dur:1.25}),o.close&&de({k:"praise",bag:o.bag.id,lane:o.bag.lane,txt:Xe.close,pts:"+"+o.close,row:i++,delay:.12,dur:1.25});break}case"mult":o.mult<R&&(R=o.mult);break;case"warn":v=r.T;break;case"end":{if(!o.won||r.demo())break;const i=!!(o.result&&o.result.stars===3);de({k:"finale",txt:Je(Xe.won),sub:i?Xe.flawless:"",dur:1.5});const u=r.area,x=(u.x0+u.x1)/2,d=(u.y0+u.y1)/2,U=f.mono?[f.css.monoTint,"#ffffff"]:[f.css.cO,f.css.cP,f.css.cM,"#ffffff"];Re(x,d,i?60:30,i?[...U,Fe]:U,i?420:300,1.1,(u.x1-u.x0)*.3);break}}},ke.pulse=o=>{const f=o==="alarm"?"#ff2020":o==="clean"?"#4dff7a":o==="life"?"#ff5a8a":o==="white"?"#ffffff":r.look().css.hud;m={t0:r.T,dur:o==="alarm"?.45:.35,col:f,a:o==="alarm"?.45:.3},o==="alarm"&&(N=r.T)},ke.banner=(o,f)=>de({k:"banner",txt:Je(o),sub:Je(f||""),dur:2});function ye(o,f,i,u,x,d="left",U=x){e.font=X(u),e.textAlign=d,e.textBaseline="middle",e.shadowColor=U,e.shadowBlur=8,e.fillStyle=x,e.fillText(o,f,i),e.shadowBlur=0}function G(o,f,i,u,x){const d=e.globalAlpha;e.globalAlpha=d*x,e.fillStyle="rgba(0,0,0,0.55)",e.fillRect(o,f,i,u),e.globalAlpha=d}function Ce(o,f,i,u,x,d,U=0){const _=i*.55;e.save(),e.translate(o,f),U&&e.rotate(U),e.beginPath();for(let n=0;n<4;n++){const T=n&1?1:-1,H=n&2?1:-1;e.moveTo(T*i,H*(i-_)),e.lineTo(T*i,H*i),e.lineTo(T*(i-_),H*i)}e.globalAlpha=x*.5,e.strokeStyle="#000",e.lineWidth=d+3,e.stroke(),e.globalAlpha=x,e.strokeStyle=u,e.lineWidth=d,e.stroke(),e.restore(),e.globalAlpha=1}function k(o,f,i,u,x,d){const U=o.px*x/.8;e.save(),e.translate(i,u),e.rotate(o.rot),o.flip&&e.scale(-1,1),e.globalAlpha=d,e.drawImage(f,-U/2,-U/2,U,U),e.restore()}function S(o,f,i,u){if(r.demo())return;const x=ie(o/Oe),d=ie((o-Oe-oa)/la);if(d>=1)return;const U=r.reduced?0:(1-x*x)*.42,_=r.reduced?0:d*d;xe("hand_stamp",f+u*(U*.35+_*.5),i-u*(U+_*.32),u,Math.min(x*1.6,1-d))}function V(o,f,i,u,x,d){const U=Math.sin(u*Le*2.5),_=Math.abs(U)*.02;e.save(),e.translate(o,f),e.scale(i,i),e.translate(0,-_),e.strokeStyle=x,e.fillStyle=x,e.lineCap="round",e.lineJoin="round",e.lineWidth=1.5/i,e.beginPath();for(const n of[-1,1]){const T=.03+.05*Math.max(0,n*U);e.moveTo(n*.09,-.46),e.lineTo(n*.085,-T),e.lineTo(n*.02,-T),e.lineTo(n*.012,-.42)}e.roundRect(-.135,-.8,.27,.36,.09),e.moveTo(.085,-.915),e.arc(0,-.915,.085,0,Le),e.moveTo(-.13,-.74),e.lineTo(-.185,-.46-.02*U),e.moveTo(.13,-.74),e.lineTo(.19,-.46+.02*U),e.globalAlpha=d*.22,e.fill(),e.globalAlpha=d,e.stroke(),e.beginPath(),e.moveTo(.16,-.38),e.lineTo(.19,-.46),e.lineTo(.22,-.38),e.rect(.105,-.38,.17,.2),e.stroke(),e.restore(),e.globalAlpha=1}function B(o,f,i,u,x,d,U){if(e.globalAlpha=x*.5,e.strokeStyle="#000",e.lineWidth=d+3,e.beginPath(),e.arc(o,f,i,0,Le),e.stroke(),e.globalAlpha=x,e.strokeStyle=u,e.shadowColor=u,e.shadowBlur=10,e.lineWidth=d,e.beginPath(),e.arc(o,f,i,0,Le),e.stroke(),U){e.beginPath();for(let _=0;_<4;_++){const n=_*Math.PI/2,T=Math.cos(n),H=Math.sin(n);e.moveTo(o+T*i*.84,f+H*i*.84),e.lineTo(o+T*i*1.22,f+H*i*1.22)}e.stroke()}e.shadowBlur=0,e.globalAlpha=1}function M(o,f,i,u,x,d){return d[0]=f===0?o.x+i+8:f===1?o.x-i-8-u:Math.max(4,Math.min(r.w-u-4,o.x-u/2)),d[1]=f===2?o.y+i+5:f===3?o.y-i-5-x:o.y-x/2,d}const z=[0,0];function ae(o,f,i,u,x,d){const _=(x&&o.gold?Math.max(o.nw,ue(x,14)):o.nw)+12,n=x?34:18;if(o.side==null){let C=1/0;for(let O=0;O<4;O++){M(o,O,f,_,n,z);let g=O*2;(z[0]<4||z[0]+_>r.w-4)&&(g+=400),(z[1]<r.area.y0+2||z[1]+n>r.area.y1-2)&&(g+=300);for(let E=0;E<Q;E++){const $=E*4;z[0]<L[$+2]&&z[0]+_>L[$]&&z[1]<L[$+3]&&z[1]+n>L[$+1]&&(g+=200)}for(const E of t){if(E===o||E.nw==null)continue;const $=Math.max(z[0],Math.min(E.x,z[0]+_))-E.x,j=Math.max(z[1],Math.min(E.y,z[1]+n))-E.y,ee=Math.hypot($,j),ge=Math.max(20,E.r*1.2);ee<ge&&(g+=30+90*(1-ee/ge))}g<C&&(C=g,o.side=O)}}M(o,o.side,f,_,n,z);const T=Math.max(4,Math.min(r.w-_-4,z[0])),H=z[1],se=o.name;if(Q<32){const C=Q*4;L[C]=T,L[C+1]=H,L[C+2]=T+_,L[C+3]=H+n,Q++}e.globalAlpha=u,G(T,H,_,x?34:18,1),e.fillStyle=i,e.fillRect(T,H,2,x?34:18),x?(ye(x,T+7,H+9,14,d||i),ye(se,T+7,H+25,11,"#ffffff","left",i)):ye(se,T+7,H+9.5,12,"#ffffff","left",i),e.globalAlpha=1}function Z(o){const f=r.state();if(!(!f||!f.lanes))for(let i=0;i<f.lanes.length;i++){const x=f.lanes[i].bags||[];for(let d=0;d<x.length;d++){const U=x[d];if(!(!U.active||!r.bagBox(U.id,D))){if(U.time>0){const _=ie(U.timeLeft/U.time),n=_<.3,T=Math.min(D.x1-D.x0,r.w-24)*.62,H=(D.x0+D.x1)/2-T/2;let se=Math.min(D.y1+8,D.ly1-10);se=Math.max(se,D.ly0+6);const C=n?.6+.4*Math.sin(r.T*18):1,O=n?o.css.ring:o.css.hud;e.fillStyle="rgba(0,0,0,0.5)",e.fillRect(H-2,se-3,T+4,7),e.globalAlpha=C,e.fillStyle=O,e.shadowColor=O,e.shadowBlur=8,e.fillRect(H,se-1,T*_,3),e.shadowBlur=0,e.globalAlpha=1,e.fillStyle=O,e.fillRect(H-2,se-4,1,9),e.fillRect(H+T+1,se-4,1,9)}if(U.guide){const _=U.objs||[];for(let n=0;n<_.length;n++){const T=_[n];if(!T.forbidden||T.found||T.container)continue;if(!r.objPos(T.id,y))break;const H=r.T%1.1/1.1,se=Math.min(66,Math.max(y.r*1.05,26));e.shadowColor=o.css.hud,B(y.x,y.y,se*(1+.12*Math.sin(H*Le)),"#ffffff",.95,3,!1),B(y.x,y.y,se*(1+H*.7),o.css.hud,(1-H)*.8,2,!1),G(y.x-32,y.y+se+6,64,18,1),ye("TIPPEN",y.x,y.y+se+15.5,12,"#ffffff","center",o.css.hud);break}}}}}}function ce(o){if(o.mono||o.thermal||o.edge)return;const f=r.state();for(const i of f&&f.lanes||[])for(const u of i.bags||[])for(const x of u.objs||[])x.found||!Ge[x.type]||!Ge[x.type].tone||r.objPose(x.id,te)&&te.a>0&&k(te,r.iconRaw(x.type,256,{look:o.id}),te.x,te.y,1,.92*te.a);e.globalAlpha=1}function Pe(o){const f=r.pointer;if(!f.down||!f.lens){w=null,A=0;return}const i=r.glCanvas,u=64,x=r.dpr,d=r.pick(f.x,f.y);d!==w&&(w=d,d!=null&&r.emit("pick",{}));const U=d!=null&&r.objPose(d,te),_=U?Math.max(1.15,Math.min(2.4,u*2.1/te.px)):2.2;A=A&&!r.reduced?A+(_-A)*.3:_;const n=A,T=r.w,H=r.h,se=r.area,C=Math.max(4,se.y0+4),O=Math.min(H-4,se.y1-4);let g=f.x,E=f.y-u-58;if(E-u<C){const ee=f.x>T/2?-1:1;g=f.x+ee*(u+62),E=f.y,(g-u<4||g+u>T-4)&&(g=f.x,E=f.y+u+58)}g=Math.max(u+4,Math.min(T-u-4,g)),E=Math.max(C+u,Math.min(O-u,E)),E=Math.max(u+4,Math.min(H-u-4,E));const $=u/n*x;e.save(),e.beginPath(),e.arc(g,E,u,0,Le),e.closePath(),e.fillStyle="#000",e.fill(),e.clip();try{e.drawImage(i,f.x*x-$,f.y*x-$,$*2,$*2,g-u,E-u,u*2,u*2)}catch{}U&&(e.fillStyle=o.invert?"rgba(236,233,224,0.62)":"rgba(0,0,0,0.58)",e.fillRect(g-u,E-u,u*2,u*2),k(te,r.iconRaw(te.type,256,{look:o.id}),g+(te.x-f.x)*n,E+(te.y-f.y)*n,n,1)),e.restore();const j=o.css.hud;e.strokeStyle=j,e.shadowColor=j,e.shadowBlur=10,e.lineWidth=2.5,e.beginPath(),e.arc(g,E,u,0,Le),e.stroke(),e.shadowBlur=0,e.lineWidth=1.2,e.beginPath(),e.moveTo(g-u+8,E),e.lineTo(g-7,E),e.moveTo(g+7,E),e.lineTo(g+u-8,E),e.moveTo(g,E-u+8),e.lineTo(g,E-7),e.moveTo(g,E+7),e.lineTo(g,E+u-8),e.stroke(),e.strokeStyle=o.css.ring,e.lineWidth=1.5,e.beginPath(),e.arc(g,E,3,0,Le),e.stroke(),e.strokeStyle=j,e.globalAlpha=.6,e.lineWidth=1,e.beginPath(),e.arc(f.x,f.y,14,0,Le),e.stroke(),e.globalAlpha=1}return ke.draw=()=>{const o=r.look(),f=r.T,i=r.w,u=r.h,x=r.dpr;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,l.width,l.height),e.setTransform(x,0,0,x,0,0),e.lineCap="round",Q=0,e.save(),e.beginPath(),e.rect(r.area.x0,r.area.y0,r.area.x1-r.area.x0,r.area.y1-r.area.y0),e.clip(),r.demo()||Z(o),ce(o),ke.tick();for(let _=0;_<t.length;_++){const n=t[_],T=f-n.t0,H=ie((n.dur-T)/.3);if(n.id!=null)if(r.objPos(n.id,y))n.x=y.x,n.y=y.y,n.r=y.r||n.r;else{n.dur=-1;continue}if(n.k==="stamp"&&!r.bagBox(n.bag,D)){n.dur=-1;continue}const se=Math.min(66,Math.max(n.r*1.08,22));switch(n.k){case"ring":{const C=Ye(ie(T/.2)),O=n.gold?Fe:o.css.ring;B(n.x,n.y,se*C,O,H,3,!0),B(n.x,n.y,se*C*1.16,O,H*.55,1.2,!1);const g=ie(T/.1);T<.42&&Ce(n.x,n.y,se*(2.3-.95*g),O,1-ie((T-.2)/.22),3,r.reduced?0:(1-g)*.7);break}case"touch":{const C=ie(T/.1);Ce(n.x,n.y,38-14*C,o.css.hud,1-ie((T-.08)/.12),2);break}case"ping":{if(!r.objPose(n.oid,te)){n.dur=-1;continue}o.invert||(e.globalCompositeOperation="lighter"),k(te,n.img,te.x,te.y,1,.75*(1-ie(T/n.dur))),e.globalCompositeOperation="source-over",e.globalAlpha=1;break}case"sweep":{const C=ie(T/n.dur),O=n.r*(1.1+.5*C);e.globalAlpha=(1-C)*.9,e.fillStyle=n.col,e.shadowColor=n.col,e.shadowBlur=12,n.axis===0?e.fillRect(n.x-O,n.y-1.5,O*2,3):e.fillRect(n.x-1.5,n.y-O,3,O*2),e.shadowBlur=0,e.globalAlpha=1;break}case"sparks":{o.invert||(e.globalCompositeOperation="lighter");const O=T/n.dur,g=(1-Math.exp(-3.2*O))/.96;for(let E=0;E<n.n;E++){const $=tt(E,n.seed)*Le,j=(.35+.65*tt(E,n.seed+1))*n.speed*n.dur,ee=n.spread?(tt(E,n.seed+2)-.5)*2*n.spread:0,ge=n.x+ee+Math.cos($)*j*g,ve=n.y+Math.sin($)*j*g+60*T*T,a=(1.5+2.5*tt(E,n.seed+3))*(1-.6*O);e.globalAlpha=ie(1.25*(1-O)),e.fillStyle=n.cols[E%n.cols.length],e.fillRect(ge-a/2,ve-a/2,a,a)}e.globalAlpha=1,e.globalCompositeOperation="source-over";break}case"pts":{const C=ie(T/n.dur);e.globalAlpha=1-C*C;const O=1+.35*(1-ie(T/.14));ye(n.txt,n.x,Math.max(r.area.y0+16,n.y-se-12-26*$e(C)),Math.round(n.big*O),n.col,"center",o.css.hud),e.globalAlpha=1;break}case"fly":{const C=T-n.delay,O=Math.max(120,Math.min(170,n.r*3.4));if(C<0){if(!r.demo()){const a=T/n.delay;xe("hand_open",n.x+(1-a)*90,n.y+(1-a)*70,O,a)}break}e.restore();const g=$e(ie(C/n.dur)),E=r.tray,$=(n.x+E.x)/2,j=Math.min(n.y,E.y)-90,ee=(1-g)*(1-g)*n.x+2*(1-g)*g*$+g*g*E.x,ge=(1-g)*(1-g)*n.y+2*(1-g)*g*j+g*g*E.y,ve=(1-g)*Math.max(n.r*2.4,40)+g*36;o.invert||(e.globalCompositeOperation="lighter"),n.gold&&(e.globalAlpha=.5,e.fillStyle=Fe,e.beginPath(),e.arc(ee,ge,ve*.42,0,Le),e.fill());for(let a=r.reduced?0:2;a>=0;a--){const s=Math.max(0,g-a*.09),p=(1-s)*(1-s)*n.x+2*(1-s)*s*$+s*s*E.x,c=(1-s)*(1-s)*n.y+2*(1-s)*s*j+s*s*E.y;e.globalAlpha=a?.32/a:1,e.drawImage(n.img,p-ve/2,c-ve/2,ve,ve)}e.globalCompositeOperation="source-over",e.globalAlpha=1,r.demo()||xe("hand_grab",ee-ve*.1,ge-ve*.12,O*(1-.25*g),ie((1-g)/.18)),e.save(),e.beginPath(),e.rect(r.area.x0,r.area.y0,r.area.x1-r.area.x0,r.area.y1-r.area.y0),e.clip();break}case"wrong":{const C=Ye(ie(T/.2)),O="#ffd23a";e.setLineDash(Zt),B(n.x,n.y,se*C,O,H,2.5,!1),e.setLineDash(ea);break}case"miss":{const C=Ye(ie((T-.05)/.25));if(C<=0)break;B(n.x,n.y,se*C*(1+.06*Math.sin(Math.min(T,1)*Le*2)),o.css.ring,H,3,!0);break}case"blip":{const C=ie(T/n.dur);B(n.x,n.y,8+14*C,o.css.hud,(1-C)*.8,1.5,!1);break}case"stamp":{if(!r.bagBox(n.bag,D))break;const C=(D.x0+D.x1)/2,O=(D.y0+D.y1)/2,g=ie(T/Oe),E=1+(1-g*g)*1.5-(T>Oe?.05*(1-ie((T-Oe)/.12)):0),$=o.css.hud;e.save(),e.translate(C,O),e.rotate(-.21),e.scale(E,E);const j=190,ee=62,ge=ie((T-Oe)/.3);if(ge>0&&ge<1){const ve=46*(1-(1-ge)*(1-ge));e.globalAlpha=(1-ge)*.7,e.strokeStyle=$,e.lineWidth=3*(1-ge)+.5,e.strokeRect(-j/2-ve,-ee/2-ve,j+2*ve,ee+2*ve)}if(e.globalAlpha=g*H,e.fillStyle=o.invert?"rgba(250,248,242,0.88)":"rgba(0,0,0,0.7)",e.fillRect(-j/2,-ee/2,j,ee),e.strokeStyle=$,e.shadowColor=$,e.shadowBlur=14,e.lineWidth=4,e.strokeRect(-j/2,-ee/2,j,ee),e.lineWidth=1.5,e.strokeRect(-j/2+6,-ee/2+6,j-12,ee-12),e.font=X(34,800),e.textAlign="center",e.textBaseline="middle",e.fillStyle=$,e.fillText("SAUBER",0,2),e.shadowBlur=0,n.sub&&T>Oe){e.font=X(16,800);const ve=e.measureText(n.sub).width+16;e.fillStyle=o.invert?"rgba(250,248,242,0.85)":"rgba(0,0,0,0.6)",e.fillRect(-ve/2,ee/2+6,ve,24),e.fillStyle=o.invert?$:"#ffffff",e.fillText(n.sub,0,ee/2+19)}e.restore(),S(T,C+6,O+14,Math.min(300,i*.78));break}case"walk":{const C=T-n.delay;if(C<0)break;const O=r.laneRect(n.lane,D)>1,g=ie(C/n.dur),E=D.lx1-D.lx0,$=D.ly0+(D.ly1-D.ly0)*(O?.7:.42);V((D.lx0+D.lx1)/2,$+2-E*.045*g,E*.17*(1-.42*g),g,o.invert?o.css.hud:"#d8ffe4",Math.min(1,g*8)*(1-ie((g-.7)/.3)));break}case"seal":{const g=i-20-63,E=r.area.y1-62,$=n.gold?o.invert?"#9a6b00":Fe:o.css.hud;T>Oe&&(e.save(),e.translate(g,E),e.rotate(-.09),e.globalAlpha=H,e.fillStyle=o.invert?"rgba(250,248,242,0.9)":"rgba(0,0,0,0.72)",e.fillRect(-126/2,-30/2,126,30),e.strokeStyle=$,e.shadowColor=$,e.shadowBlur=8,e.lineWidth=2.5,e.strokeRect(-126/2,-30/2,126,30),e.font=X(17,800),e.textAlign="center",e.textBaseline="middle",e.fillStyle=$,e.fillText("EINGEZOGEN",0,1),e.shadowBlur=0,e.restore()),S(T,g,E+8,190);break}case"praise":{const C=T-n.delay;if(C<0)break;const O=r.laneRect(n.lane,D)>1,g=Ye(ie(C/.22)),E=(D.lx0+D.lx1)/2,$=D.ly0+(O?26:Math.max(34,(D.ly1-D.ly0)*.13))+n.row*38,j=n.txt+" "+n.pts;e.save(),e.translate(E,$),e.scale(r.reduced?1:g,r.reduced?1:g),e.globalAlpha=ie((n.dur-C)/.25),e.font=X(18,800);const ee=e.measureText(j).width+26;e.fillStyle=o.css.hud,e.shadowColor=o.css.hud,e.shadowBlur=12,e.fillRect(-ee/2,-16,ee,32),e.shadowBlur=0,e.fillStyle=o.invert?"#ffffff":"#04100a",e.textAlign="center",e.textBaseline="middle",e.fillText(j,0,1),e.restore();break}case"finale":{const C=r.area,O=C.y1-C.y0,g=o.css.hud,E=ie(T/.45);if(E<1){const j=C.y0+O*$e(E);e.globalAlpha=.16,e.fillStyle=g,e.fillRect(0,C.y0,i,j-C.y0),e.globalAlpha=1,e.shadowColor=g,e.shadowBlur=24,e.fillRect(0,j-2,i,4),e.shadowBlur=0}const $=ie((T-.16)/.2);if($>0){const j=Math.min(30,(i-40)/(n.txt.length*.62)),ee=n.sub?92:66,ge=(C.y0+C.y1)/2;e.save(),e.translate(i/2,ge),e.scale(1,Ye($)),e.fillStyle=o.invert?"rgba(250,248,242,0.94)":"rgba(0,0,0,0.84)",e.fillRect(-i/2,-ee/2,i,ee),e.fillStyle=g,e.fillRect(-i/2,-ee/2,i,3),e.fillRect(-i/2,ee/2-3,i,3),e.font=X(Math.round(j),800),e.textAlign="center",e.textBaseline="middle",e.fillStyle=o.invert?"#1b2431":"#ffffff",e.shadowColor=g,e.shadowBlur=o.invert?0:12,e.fillText(n.txt,0,n.sub?-13:1),e.shadowBlur=0,n.sub&&(e.font=X(20,800),e.fillStyle=o.invert?"#b8860b":Fe,e.fillText("★ "+n.sub+" ★",0,22)),e.restore()}break}case"banner":{const C=ie(T/.25),O=ie((T-n.dur+.3)/.3),g=-i*(1-$e(C))+i*$e(O),E=r.area.y0,$=r.area.y1,j=(E+$)/2-34,ee=o.css.hud;e.fillStyle="rgba(0,0,0,0.78)",e.fillRect(g,j,i,68),e.fillStyle=ee,e.shadowColor=ee,e.shadowBlur=10,e.fillRect(g,j,i,2),e.fillRect(g,j+66,i,2);for(let ge=0;ge<6;ge++)e.fillRect(g+10+ge*8,j+8,4,10),e.fillRect(g+i-58+ge*8,j+50,4,10);e.shadowBlur=0,ye("MODUS",g+i/2,j+17,11,ee,"center"),ye(n.txt,g+i/2,j+42,n.txt.length>13?20:26,"#ffffff","center",ee);break}}}for(let _=0;_<t.length;_++){const n=t[_];if(n.dur<0)continue;const T=f-n.t0,H=ie((n.dur-T)/.3),se=Math.min(66,Math.max(n.r*1.08,22));n.k==="ring"&&T>.08?ae(n,se*1.2,n.gold?Fe:o.css.ring,H,n.gold?Xe.gold:null,Fe):n.k==="wrong"&&T>.05?ae(n,se*1.1,"#ffd23a",H,Xe.allowed,"#ffd23a"):n.k==="miss"&&T>.1&&ae(n,se*1.15,o.css.ring,H)}e.restore();const d=f-N;d>=0&&d<.75&&(d<.4&&(e.globalAlpha=(r.reduced?.16:.36)*(1-d/.4),e.fillStyle="#ff1e14",e.fillRect(0,0,i,u)),e.strokeStyle=o.css.ring,e.globalAlpha=1-d/.75,e.lineWidth=10,e.strokeRect(r.area.x0+5,r.area.y0+5,r.area.x1-r.area.x0-10,r.area.y1-r.area.y0-10),e.globalAlpha=1);const U=f-v;if(U>=0&&U<.45&&(e.globalAlpha=(1-U/.45)*.8,e.strokeStyle=o.css.ring,e.lineWidth=6,e.shadowColor=o.css.ring,e.shadowBlur=20,e.strokeRect(r.area.x0+3,r.area.y0+3,r.area.x1-r.area.x0-6,r.area.y1-r.area.y0-6),e.shadowBlur=0,e.globalAlpha=1),m){const _=(f-m.t0)/m.dur;_>=1?m=null:(e.globalAlpha=m.a*(1-_),e.fillStyle=m.col,e.fillRect(0,0,i,u),e.globalAlpha=1)}Pe(o)},ke}const sa=["klar","farbe","organik","nacht","sw","thermo","defekt","negativ","dual","alarm","uv","bernstein","blaupause","spar"],ia={klar:"KLARBILD",farbe:"FARBE",organik:"ORGANIK-FILTER",nacht:"NACHTMODUS",sw:"SCHWARZ-WEISS",thermo:"WÄRMEBILD",defekt:"SIGNAL SCHWACH",negativ:"NEGATIV",dual:"DUAL-SCAN",alarm:"ALARMSTUFE ROT",uv:"UV-KONTROLLE",bernstein:"BERNSTEIN",blaupause:"BLAUPAUSE",spar:"STROMSPARMODUS"},ca={bg:"#020604",cO:"#ff7a1c",cP:"#3dff5a",cM:"#2f7bff",cS:"#2fe05a",core:"#fff6e8",tint:"#ffffff",gain:1.6,coreAmt:1.7,rim:1.4,glow:.75,scan:.22,noise:.045,vignette:.55,curve:.5,mono:0,monoTint:"#ffffff",invert:0,paper:"#eeeae0",thermal:0,edge:0,grid:0,gridCol:"#ffffff",spot:0,hazard:0,glitch:0,shellEdge:.15,shellW:.7,belt:0,beltK:1,beltA:"#07090a",beltB:"#4a5052",rail:"#2a3230",lamp:"#43ff6a",scanCol:"#7dffa0",bgGlow:0,bgGlowCol:"#000000",hud:"#4dff7a",ring:"#ff2b2b",place:"#b4d8f2",placeK:.59,gate:"#3dff6a"},fa={klar:{bg:"#03100f",cO:"#ffa868",cP:"#9cf27a",cM:"#78aaff",cS:"#7affd6",core:"#fffaf2",tint:"#f4fffb",gain:1.3,coreAmt:2.3,rim:.9,glow:.35,scan:.06,noise:.012,vignette:.3,curve:.25,shellEdge:1,shellW:.9,belt:1,beltK:.7,beltA:"#0b1a19",beltB:"#3c6660",rail:"#28504a",lamp:"#9affe0",scanCol:"#b6fff0",hud:"#8affdf",place:"#c4f0ea",placeK:.64},farbe:{},organik:{bg:"#0b0602",cO:"#ff6a00",cP:"#24302a",cM:"#1e2a40",cS:"#2a2416",core:"#ffd9a0",gain:1.8,coreAmt:2.2,rim:1.6,glow:.9,scan:.2,beltA:"#0d0804",beltB:"#5a3b1a",rail:"#3a2a14",lamp:"#ffb340",scanCol:"#ffc870",hud:"#ffb340",shellW:.55,place:"#a9b6c4",placeK:.51},nacht:{bg:"#05031a",cO:"#ff4fb4",cP:"#a07bff",cM:"#3fe6ff",cS:"#6a5cff",core:"#f2e8ff",gain:1.4,coreAmt:1.9,rim:1.3,glow:.9,scan:.16,noise:.03,vignette:.7,tint:"#d8d4ff",beltA:"#06041a",beltB:"#2e2a66",rail:"#1e1a48",lamp:"#8f7bff",scanCol:"#b49cff",hud:"#a99bff",place:"#9c98f0",placeK:.64},sw:{bg:"#050505",mono:1,monoTint:"#f2f2ee",gain:1.25,coreAmt:2,rim:1.5,glow:.45,scan:.3,noise:.13,vignette:1.25,curve:1,beltA:"#080808",beltB:"#505050",rail:"#2c2c2c",lamp:"#d0d0d0",scanCol:"#ffffff",hud:"#e8e8e8",place:"#ffffff",placeK:.51,gate:"#ffffff"},thermo:{bg:"#05010a",thermal:1,gain:2.3,rim:.6,glow:1,scan:.12,noise:.03,vignette:.6,cS:"#3a1a6a",belt:1,beltK:.6,beltA:"#07020e",beltB:"#2a1240",rail:"#2a1240",lamp:"#ff9a2a",scanCol:"#ffd04a",hud:"#ffb43a",shellEdge:.3,place:"#7440c0",placeK:.79,gate:"#ffc23a"},defekt:{glitch:1,noise:.09,scan:.32,lamp:"#c8ff3a",scanCol:"#d6ff6a",hud:"#c8ff3a",vignette:.7,place:"#c4d8a8",placeK:.54},negativ:{invert:1,paper:"#efece2",gain:1.9,rim:1.2,glow:.35,scan:.05,noise:.03,vignette:.35,curve:.2,cO:"#ff8a2a",cP:"#3fd06a",cM:"#2f6fe8",cS:"#4ab874",belt:2,beltK:.6,beltA:"#d6d3c8",beltB:"#f7f5ee",rail:"#b9b5a8",lamp:"#e0302a",scanCol:"#e0302a",bg:"#c9c5b8",hud:"#2a2a28",ring:"#e01818",place:"#4a5a72",placeK:.79,gate:"#1c9c46"},dual:{bg:"#010812",cO:"#ff9450",cP:"#3dffc8",cM:"#3d7bff",cS:"#3ad6ff",core:"#eefbff",tint:"#d6ecff",gain:1.35,glow:.6,scan:.24,beltA:"#03101c",beltB:"#2c5574",rail:"#163049",lamp:"#4fd8ff",scanCol:"#8fe6ff",hud:"#5fd8ff",place:"#8ccaf8",placeK:.59},alarm:{bg:"#120202",tint:"#ffbcb0",hazard:1,gain:1.8,glow:1,rim:1.6,scan:.26,noise:.05,vignette:.8,cS:"#d03a2a",belt:2,beltA:"#140404",beltB:"#5a1a14",rail:"#4a0e0a",lamp:"#ff3a2a",scanCol:"#ff6a50",hud:"#ff5a46",ring:"#ffe23a",bgGlow:.35,bgGlowCol:"#5a0800",place:"#e4a094",placeK:.54,gate:"#6dff8a"},uv:{bg:"#0b0218",cO:"#b6ff2a",cP:"#ff3fa8",cM:"#6a7bff",cS:"#9a3cff",core:"#fdf2ff",gain:1.35,glow:.9,rim:1.5,scan:.18,beltA:"#0e0420",beltB:"#4a2280",rail:"#2a1050",lamp:"#d23cff",scanCol:"#e08aff",hud:"#c46bff",bgGlow:.9,bgGlowCol:"#4a12a0",place:"#a884ff",placeK:.56},bernstein:{bg:"#060300",mono:1,monoTint:"#ffb238",gain:1.2,coreAmt:2,rim:2,glow:.6,scan:.6,noise:.06,vignette:.8,curve:.8,beltA:"#0a0500",beltB:"#4a2a08",rail:"#3a2006",lamp:"#ffb43a",scanCol:"#ffcc70",hud:"#ffb43a",place:"#ffffff",placeK:.46,gate:"#ffffff"},blaupause:{bg:"#0b2f6e",edge:1,core:"#e8f4ff",cS:"#9cc8ff",gain:2.4,rim:1,glow:.25,scan:.04,noise:.02,vignette:.35,curve:.2,grid:.22,gridCol:"#8fc0ff",belt:3,beltK:1,beltA:"#0d3577",beltB:"#9cc8ff",rail:"#174896",lamp:"#e8f4ff",scanCol:"#e8f4ff",hud:"#e8f4ff",shellEdge:1,place:"#dcebff",placeK:.59,gate:"#ffffff"},spar:{spot:1,gain:1.75,glow:.8,scan:.18,noise:.05,vignette:.5,lamp:"#4a9a56",scanCol:"#5aba6a",hud:"#3fbf5f",place:"#9cc8a8",placeK:.54}},ua=l=>[parseInt(l.slice(1,3),16)/255,parseInt(l.slice(3,5),16)/255,parseInt(l.slice(5,7),16)/255],pt={};for(const l of sa){const r={id:l,label:ia[l],...ca,...fa[l]};r.css={};for(const e of Object.keys(r))typeof r[e]=="string"&&r[e][0]==="#"&&(r.css[e]=r[e],r[e]=ua(r[e]));pt[l]=r}function dt(l){return pt[l]||pt.farbe}function pa(l){const r=new Map;function e(v){if(typeof v!="string")return"unknown";if(v.startsWith("bag_"))return v;const b=Ge[v];return b&&b.sprite||v}function t(v){const b=[[0,0,0,0],[.25,.32,.05,.55],[.48,.95,.1,.18],[.75,1,.82,.12],[1,1,1,.95]];v=Math.max(0,Math.min(1,v));for(let w=1;w<b.length;w++)if(v<=b[w][0]){const A=b[w-1],R=b[w],q=(v-A[0])/(R[0]-A[0]);return[A[1]+(R[1]-A[1])*q,A[2]+(R[2]-A[2])*q,A[3]+(R[3]-A[3])*q]}return[1,1,1]}function y(v,b,w,A){const R=dt(w),q=e(v),X=l.sprite(q),L=l.pages[X.p],Q=Ge[v],de=q.startsWith("bag_")&&!Q,ue=Q?Q.mat:"p",te=Q?Q.heat:q.startsWith("hand_")?.35:0,he=document.createElement("canvas");he.width=b,he.height=b;const fe=he.getContext("2d"),Re=b*(1-(A?.24:.1)*2),J=Math.min(Re/X.w,Re/X.h),Me=Math.max(1,Math.round(X.w*J)),_e=Math.max(1,Math.round(X.h*J)),ke=Math.round((b-Me)/2),Be=Math.round((b-_e)/2),ye=document.createElement("canvas");ye.width=Me,ye.height=_e;const G=ye.getContext("2d",{willReadFrequently:!0});G.imageSmoothingQuality="high",G.drawImage(L.src,X.x,X.y,X.w,X.h,0,0,Me,_e);const Ce=G.getImageData(0,0,Me,_e),k=Ce.data;let S=ue==="o"?R.cO:ue==="m"?R.cM:R.cP;de&&(S=R.cS);const V=q.startsWith("hand_");V&&(S=R.invert?[.28,.36,.5]:R.edge?R.core:[.78,.93,1]),Q&&Q.tone&&(S=[1,.2,.62]);const B=R.core;for(let M=0;M<k.length;M+=4){let z=(k[M]*.299+k[M+1]*.587+k[M+2]*.114)/255;z=Math.max(0,z-.025)*1.03;let ae,Z,ce,Pe;if(R.thermal){const o=t(1-Math.exp(-z*(.6+2.2*te)*1.6));ae=o[0],Z=o[1],ce=o[2],Pe=Math.min(1,z*2.4)}else if(V){const o=R.invert?1:.42+.58*Math.min(1,z*1.25);ae=S[0]*o,Z=S[1]*o,ce=S[2]*o,Pe=Math.min(.97,z>.012?.3+z*1.15:z*20),R.mono&&(ae=R.monoTint[0]*o,Z=R.monoTint[1]*o,ce=R.monoTint[2]*o)}else if(R.invert){const o=Math.min(1,z*1.8);ae=S[0]*.55,Z=S[1]*.55,ce=S[2]*.55,Pe=o}else if(R.edge)ae=B[0],Z=B[1],ce=B[2],Pe=Math.min(1,z*2.2);else{const o=1-Math.exp(-z*R.gain*1.4),f=Math.max(0,Math.min(1,(z-.55)/.45))*.8;ae=S[0]*o*(1-f)+B[0]*f,Z=S[1]*o*(1-f)+B[1]*f,ce=S[2]*o*(1-f)+B[2]*f;const i=Math.max(ae,Z,ce,.001);if(ae/=i,Z/=i,ce/=i,Pe=Math.min(1,o*1.25),R.mono){const u=ae*.3+Z*.55+ce*.15;ae=R.monoTint[0]*u,Z=R.monoTint[1]*u,ce=R.monoTint[2]*u}}k[M]=ae*255,k[M+1]=Z*255,k[M+2]=ce*255,k[M+3]=Pe*255}if(G.putImageData(Ce,0,0),!R.invert&&!V&&typeof fe.filter=="string"&&fe.filter==="none")fe.filter=`blur(${Math.max(1,b*.045).toFixed(1)}px)`,fe.globalAlpha=.9,fe.drawImage(ye,ke,Be),fe.filter="none",fe.globalAlpha=1,fe.globalCompositeOperation="lighter";else if(!R.invert&&!V){const M=document.createElement("canvas"),z=.14;M.width=Math.max(2,Math.round(Me*z)),M.height=Math.max(2,Math.round(_e*z)),M.getContext("2d").drawImage(ye,0,0,M.width,M.height),fe.globalAlpha=.75,fe.imageSmoothingEnabled=!0,fe.drawImage(M,ke-Me*.06,Be-_e*.06,Me*1.12,_e*1.12),fe.globalAlpha=1,fe.globalCompositeOperation="lighter"}return fe.drawImage(ye,ke,Be),fe.globalCompositeOperation="source-over",A&&D(fe,b,R.css.ring||"#ff2b2b"),he}function D(v,b,w){const A=b/2,R=b*.4;v.save(),v.strokeStyle=w,v.shadowColor=w,v.shadowBlur=b*.04,v.lineWidth=Math.max(1.5,b*.018),v.beginPath(),v.arc(A,A,R,0,Math.PI*2),v.stroke();const q=R*.82,X=R*1.14;v.beginPath();for(let L=0;L<4;L++){const Q=L*Math.PI/2;v.moveTo(A+Math.cos(Q)*q,A+Math.sin(Q)*q),v.lineTo(A+Math.cos(Q)*X,A+Math.sin(Q)*X)}v.stroke(),v.restore()}function m(v,b=64,w={}){b=Math.max(8,Math.round(b));const A=w.look||"farbe",R=v+"|"+b+"|"+A+"|"+(w.ring?1:0);let q=r.get(R);if(!q){try{q=y(v,b,A,!!w.ring)}catch(X){console.warn("[view] icon failed",v,X),q=document.createElement("canvas"),q.width=b,q.height=b}r.set(R,q)}return q}function N(v,b=64,w={}){const A=m(v,b,w),R=document.createElement("canvas");return R.width=A.width,R.height=A.height,R.getContext("2d").drawImage(A,0,0),R}return{icon:N,raw:m}}const da=""+new URL("audimax-C-exxJ2w.webp",import.meta.url).href,ha=""+new URL("ball-DdG5SkA6.webp",import.meta.url).href,ma=""+new URL("d2-2ifMAQlK.webp",import.meta.url).href,ba=""+new URL("d3-QtDNCrbL.webp",import.meta.url).href,xa=""+new URL("ea-CygC20pB.webp",import.meta.url).href,ga=""+new URL("lc-BvMw_brf.webp",import.meta.url).href,ya=""+new URL("lcplatz-BKPM7YMA.webp",import.meta.url).href,va=""+new URL("lesesaal-CpW9OffV.webp",import.meta.url).href,wa=""+new URL("mensa-C_uCYin7.webp",import.meta.url).href,Ta=""+new URL("sommerfest-2JZbxeO1.webp",import.meta.url).href,Ra=""+new URL("tc-CxSr-rg_.webp",import.meta.url).href,Pa=""+new URL("u2-ByPuuoc7.webp",import.meta.url).href,Aa=Object.assign({"../assets/places/audimax.webp":da,"../assets/places/ball.webp":ha,"../assets/places/d2.webp":ma,"../assets/places/d3.webp":ba,"../assets/places/ea.webp":xa,"../assets/places/lc.webp":ga,"../assets/places/lcplatz.webp":ya,"../assets/places/lesesaal.webp":va,"../assets/places/mensa.webp":wa,"../assets/places/sommerfest.webp":Ta,"../assets/places/tc.webp":Ra,"../assets/places/u2.webp":Pa}),at=756,ot=500,Ma='Futura, "Century Gothic", "Avenir Next", "Trebuchet MS", "Segoe UI", Roboto, Arial, sans-serif',it='ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, "Roboto Mono", monospace';function re(l,r,e,t,y,D="#fff",{font:m=Ma,w:N=700,align:v="center",max:b,sp:w=0,glow:A=8}={}){l.font=`${N} ${y}px ${m}`,"letterSpacing"in l&&(l.letterSpacing=w+"px"),l.textAlign=v,l.textBaseline="middle",l.fillStyle=D,l.shadowColor=D,l.shadowBlur=A,l.fillText(r,e,t,b),l.shadowBlur=0,"letterSpacing"in l&&(l.letterSpacing="0px")}function Ue(l,r,e,t,y,{col:D="#ffffff",rods:m=0,fill:N="rgba(2,6,9,.94)",r:v=5}={}){if(l.strokeStyle=D,l.lineWidth=2,m){l.globalAlpha=.6,l.beginPath();for(const b of[.16,.84])l.moveTo(r+t*b,e-m),l.lineTo(r+t*b,e);l.stroke(),l.globalAlpha=1}l.beginPath(),l.roundRect(r,e,t,y,v),l.fillStyle=N,l.fill(),l.shadowColor=D,l.shadowBlur=7,l.stroke(),l.shadowBlur=0}function ct(l,r,e,t,y,D="#fff"){l.save(),l.translate(r,e),l.rotate(y),l.strokeStyle=D,l.lineWidth=t*.22,l.lineCap="round",l.lineJoin="round",l.beginPath(),l.moveTo(0,-t),l.lineTo(0,t),l.moveTo(-t*.7,t*.3),l.lineTo(0,t),l.lineTo(t*.7,t*.3),l.stroke(),l.restore()}const ka={lc(l){Ue(l,236,146,284,70,{rods:60}),re(l,"EINGANG",262,170,25,"#fff",{align:"left",sp:3}),re(l,"Library & Learning Center",262,198,16,"#cfe6ff",{align:"left",w:500}),ct(l,488,181,17,0,"#7dffa0")},u2(l){l.fillStyle="rgba(2,3,8,.96)",l.fillRect(314,199,214,38),l.fillStyle="#a45cff",l.shadowColor="#a45cff",l.shadowBlur=12,l.fillRect(320,204,42,28),l.shadowBlur=0,re(l,"U2",341,219,22,"#fff",{glow:2}),re(l,"Messe-Prater",372,219,21,"#fff",{align:"left",w:600,max:150}),Ue(l,316,262,210,34,{rods:22,col:"#7dffa0"}),re(l,"Ausgang Campus",408,280,19,"#7dffa0",{w:600,max:160}),ct(l,503,279,9,Math.PI,"#7dffa0")},mensa(l){Ue(l,214,108,300,118,{rods:70,col:"#ffd98a"}),re(l,"MENSA",232,130,24,"#ffd98a",{align:"left",sp:4}),re(l,"heute",496,130,16,"#ffd98a",{align:"right",w:500}),[["Menü 1","Schnitzel"],["Menü 2","Schnitzel, andere Seite"],["Veggie","Beilage vom Schnitzel"]].forEach(([r,e],t)=>{re(l,r,232,158+t*23,16,"#ffffff",{align:"left",w:700,glow:4}),re(l,e,496,158+t*23,16,"#ffffff",{align:"right",w:500,glow:4,max:186})})},lesesaal(l){Ue(l,214,150,276,66,{rods:40,col:"#cdd2ff"}),re(l,"LESESAAL",352,173,27,"#fff",{sp:5}),re(l,"Bitte leise schlafen.",352,200,16,"#cdd2ff",{w:500})},d2(l){Ue(l,336,108,206,86,{col:"#ffffff"}),re(l,"D2 · SC",439,134,34,"#fff",{sp:2}),re(l,"Nummer ziehen:",356,174,15,"#fff",{align:"left",w:500}),re(l,"214",524,173,24,"#fff",{align:"right",font:it})},sommerfest(l){re(l,"SOMMERFEST",379,131,53,"#ffffff",{sp:6,glow:16,max:456}),Ue(l,300,252,164,32,{col:"#ffc35a"}),re(l,"Einlass ab 18:00",382,269,17,"#ffc35a",{w:600})},ea(l){l.save(),l.translate(576,164),l.rotate(.12),Ue(l,-92,-36,184,74,{}),re(l,"EA",-70,-8,34,"#fff",{align:"left"}),ct(l,60,-4,15,.6),re(l,"Lift geht. Manchmal.",0,23,14,"#fff",{w:500}),l.restore()},ball(l){Ue(l,250,206,262,40,{col:"#ffd98a"}),re(l,"GARDEROBE",381,227,25,"#ffd98a",{sp:6}),re(l,"WU BALL",381,340,24,"#fff",{sp:8}),["208","209","210","211","212","213","214"].forEach((r,e)=>re(l,r,289+e*26.4,298,10,"#ffd98a",{font:it,glow:3}))},tc(l){Ue(l,424,164,250,58,{fill:"rgba(14,5,2,.94)",col:"#ffb48a"}),re(l,"TC",442,194,38,"#fff",{align:"left"}),re(l,"Hörsäle 1 bis 5",506,185,16,"#ffd0b4",{align:"left",w:600,max:156}),re(l,"Eingang unten",506,206,15,"#ffd0b4",{align:"left",w:500})},d3(l){Ue(l,330,124,176,62,{col:"#d8ffe6"}),re(l,"D3 · AD",418,147,30,"#fff",{sp:2}),re(l,"Seiteneingang",418,172,15,"#d8ffe6",{w:500})},audimax(l){l.save(),l.transform(1,-.53,0,1,612,194),re(l,"PRÜFUNG",68,34,24,"#fff",{max:120,sp:1}),re(l,"Bitte Ruhe.",68,66,19,"#ffd9d2",{w:600}),re(l,"08:00",68,95,24,"#fff",{font:it}),l.restore(),Ue(l,232,134,250,52,{rods:40,col:"#ff9a8a"}),re(l,"AUDIMAX",357,161,32,"#fff",{sp:6})},lcplatz(l){Ue(l,496,112,176,66,{col:"#e6f1ff"}),re(l,"LC",514,145,38,"#fff",{align:"left"}),re(l,"Bibliothek",574,135,17,"#e6f1ff",{align:"left",w:600,max:92}),re(l,"Eingang",574,157,15,"#e6f1ff",{align:"left",w:500})}};function Ea(){const l=new Map,r=new Map,e=new Map,t=m=>{if(!l.has(m)){const N=Aa[`../assets/places/${m}.webp`];l.set(m,N?new Promise(v=>{const b=new Image;b.onload=()=>{r.set(m,b),v(b)},b.onerror=()=>{console.warn("[view] place missing: "+m),v(null)},b.src=N}):Promise.resolve(null))}return l.get(m)};function y(m,N){const v=document.createElement("canvas");v.width=at,v.height=ot;const b=v.getContext("2d");b.fillStyle="#000",b.fillRect(0,0,at,ot),b.drawImage(N,0,0,at,ot);for(const[w,A,R,q,X]of Qe[m].tints){const L=document.createElement("canvas");L.width=64,L.height=64;const Q=L.getContext("2d");Q.fillStyle="#fff",Q.fillRect(0,0,64,64),Q.filter="blur(4px)",Q.fillStyle=X,Q.fillRect(w<=0?-12:w*64,A<=0?-12:A*64,(R>=1?80:R*64)-(w<=0?-12:w*64),(q>=1?80:q*64)-(A<=0?-12:A*64)),Q.filter="none",b.globalCompositeOperation="multiply",b.drawImage(L,0,0,at,ot),b.globalCompositeOperation="source-over"}b.save();try{ka[m]?.(b)}catch(w){console.warn("[view] sign failed: "+m,w)}return b.restore(),v}function D(m,N){const v=e.get(m);if(v)return e.delete(m),e.set(m,v),v;if(r.has(m)){const b=y(m,r.get(m));for(e.set(m,b);e.size>4;)e.delete(e.keys().next().value);return b}return t(m).then(b=>{b&&N&&N(m)}),null}return{get:D,load:t,all:()=>Promise.all(Ut.map(t))}}const ft=.045,Sa=.975,Da=1.06,Pt=.06,_a=.82,Ba=.97,Ca=2.4,At=.5125,Mt=.16,ut=1.05,La=1.45,kt=.25,Ua=.3,lt=10,Ia=[.06,.9,0];function qa({gl:l,fx:r,atlas:e,onTap:t,onFx:y,frozen:D=!1}={}){e||(e=Et(null,[]));const m=Qt(l,e),N=pa(e),v=Ea(),b=[null,null],w=[0,0],A=[-10,-10],R=[-10,-10];let q=1,X=1,L=1,Q=0,de=0,ue=null,te=null,he=dt("farbe"),fe=-1,xe=0;const Re={x:0,y:0,set:!1},J={x0:0,y0:0,x1:1,y1:1},Me=new Map,_e=new Map,ke=new Set,Be=!!(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches),ye=(a,s)=>{if(y)try{y(a,s||{})}catch(p){console.error("[view] onFx failed",p)}},G={down:!1,id:-1,x:0,y:0,sx:0,sy:0,hold:0,lens:!1,type:"",hover:!1,hx:0,hy:0},Ce={x:0,y:0},k={x:0,y:0,r:150,init:!1},S=[0,1].map(()=>({x0:0,y0:0,x1:0,y1:0,axis:0,dir:1,len:1,wid:1,rail:16,beltHalf:1,slotPx:1,flare:0,flareT:0,speed:0,belt:0,cx:0,cy:0}));let V=1;const B=[];for(let a=0;a<16;a++)B.push({bag:null,lane:0,cx:0,cy:0,s:1,cos:1,sin:0,bw:1,bh:1,x0:0,y0:0,x1:0,y1:0,along:0,half:0,d:0,a:1});let M=0;const z=()=>ue&&ue.state||null;function ae(){J.x0=0,J.x1=q,J.y0=Math.min(Q,X-40),J.y1=Math.max(J.y0+40,X-de);const a=z(),s=a&&a.lanes&&a.lanes.length?a.lanes:null;if(V=s&&s.length>1?2:1,V===1){const p=S[0];p.x0=J.x0,p.x1=J.x1,p.y0=J.y0,p.y1=J.y1,p.axis=0,p.dir=1}else{const p=(J.y0+J.y1)/2,c=7,h=S[0],F=S[1];h.x0=F.x0=J.x0,h.x1=F.x1=J.x1,h.y0=J.y0,h.y1=p-c,F.y0=p+c,F.y1=J.y1,h.axis=F.axis=1,h.dir=1,F.dir=-1}M=0;for(let p=0;p<V;p++){const c=S[p],h=c.x1-c.x0,F=c.y1-c.y0;c.len=c.axis===0?F:h,c.wid=c.axis===0?h:F,c.rail=Math.max(10,Math.min(24,c.wid*.055)),c.beltHalf=c.wid/2-c.rail,c.slotPx=c.len*Da,c.cx=(c.x0+c.x1)/2,c.cy=(c.y0+c.y1)/2;const P=s&&s[p];if(c.belt=P&&+P.belt||0,c.speed=P?Math.abs(+P.speed||0):0,c.flareT=0,!(!P||!P.bags))for(let oe=0;oe<P.bags.length&&M<B.length;oe++){const I=P.bags[oe],W=I.slot-c.belt;!(W>-1.05&&W<1.05)||I.state==="gone"||Z(c,p,I,W,B[M++])}}}function Z(a,s,p,c,h){const F=e.sprite("bag_"+p.kind),P=wt[p.kind]&&wt[p.kind].w||1,oe=P/F.aspect,I=+p.rot||0,W=Math.cos(I),le=Math.sin(I),me=P*Math.abs(W)+oe*Math.abs(le),we=P*Math.abs(le)+oe*Math.abs(W),Ae=a.axis===0?we:me,pe=a.axis===0?me:we,K=Math.min(a.len*_a/Ae,a.wid*Ba/pe);let be=a.len/2-(c+Pt)*a.slotPx,Y=K;if(h.a=1,h.d=c,a.axis===0)if(c>0){const Ie=a.len/2-Pt*a.slotPx,qe=1/(1+Ca*c);Y=K*qe,be=At*a.len+(Ie-At*a.len)*qe,h.a=1-Math.max(0,Math.min(1,(c-.5)/.36))}else c<-.14&&(Y=K*(1+.2*(-c-.14)));let Te=0;const ne=_e.get(p.id);if(ne!=null&&!Be){const Ie=xe-ne;Ie>=0&&Ie<.35&&(Te=Math.sin(Ie*55)*7*(1-Ie/.35))}a.axis===0?(h.cx=a.cx+Te,h.cy=a.y0+be):(h.cx=a.dir>0?a.x0+be:a.x1-be,h.cy=a.cy+Te),h.bag=p,h.lane=s,h.s=Y,h.cos=W,h.sin=le,h.bw=P,h.bh=oe;const Ee=me*Y/2,Se=we*Y/2;h.x0=h.cx-Ee,h.x1=h.cx+Ee,h.y0=h.cy-Se,h.y1=h.cy+Se,h.along=be,h.half=Ae*Y/2;const De=ft*a.len;(a.axis===0?c>.06&&c<.8:be-h.half<De&&be+h.half>De)&&(a.flareT=1)}function ce(a){for(let s=0;s<M;s++)if(B[s].bag.id===a)return B[s];return null}function Pe(a,s){for(let p=0;p<M;p++){const c=B[p],h=c.bag.objs;if(h)for(let F=0;F<h.length;F++){const P=h[F];if(P.id===a)return s.x=c.cx+c.s*(P.x*c.cos-P.y*c.sin),s.y=c.cy+c.s*(P.x*c.sin+P.y*c.cos),s.r=Math.max(6,(P.size||.2)*c.s*.45),!0}}return!1}function o(a,s){for(let p=0;p<M;p++){const c=B[p],h=c.bag.objs;if(h)for(let F=0;F<h.length;F++){const P=h[F];if(P.id===a)return s.x=c.cx+c.s*(P.x*c.cos-P.y*c.sin),s.y=c.cy+c.s*(P.x*c.sin+P.y*c.cos),s.rot=(+c.bag.rot||0)+(P.rot||0),s.px=(P.size||.2)*c.s,s.flip=!!P.flip,s.type=P.type,s.a=c.a,!0}}return!1}function f(a,s){const p=j(a,s);if(p.bagId==null||!p.hits.length)return null;const c=ce(p.bagId);let h=null;for(const F of c?c.bag.objs:[])F.found||F.container||F.flagged||!p.hits.includes(F.id)||(!h||F.size<h.size)&&(h=F);return h?h.id:null}function i(){for(let a=0;a<M;a++){const s=B[a],p=S[s.lane],c=s.bag.objs;if(s.bag.state!=="feed"||!c)continue;const h=ft*p.len;for(let F=0;F<c.length;F++){const P=c[F];if(P.container||ke.has(P.id))continue;const oe=s.cx+s.s*(P.x*s.cos-P.y*s.sin),I=s.cy+s.s*(P.x*s.sin+P.y*s.cos);if(p.axis===0){if(s.d>.1+.34*Math.max(0,Math.min(1,(I-s.y0)/Math.max(1,s.y1-s.y0))))continue}else if((p.dir>0?oe-p.x0:p.x1-oe)<h)continue;ke.add(P.id);const W=(P.size||.2)*s.s*.45,le=(Ge[P.type]||{}).mat||"p";p.axis===0?O.sweep(oe,I,W,le,0):O.sweep(p.dir>0?p.x0+h:p.x1-h,I,W,le,1),ye("sweep",{mat:le,size:P.size||.2})}}}function u(a){const s=Ge[a.type];return e.sprite(a.sprite||s&&s.sprite||a.type)}const x=()=>new Float32Array(4),d={uT:0,uDpr:1,uLanes:1,uRoller:24,uP0:x(),uP1:x(),uP2:x(),uP3:x(),uP4:x(),uSpot:new Float32Array(3),uFlash:x(),uL0R:x(),uL1R:x(),uL0:x(),uL1:x(),uL0S:x(),uL1S:x(),uPl0:x(),uPl1:x(),uGa0:x(),uGa1:x(),uBx0:x(),uBx1:x()};function U(){const a=he;d.uT=xe,d.uHaz=a.hazard,d.uDpr=L,d.uLanes=V,d.uRoller=24*L,d.uBg=a.bg,d.uCO=a.cO,d.uCP=a.cP,d.uCM=a.cM,d.uCS=a.cS,d.uCore=a.core,d.uTint=a.tint,d.uMonoTint=a.monoTint,d.uPaper=a.paper,d.uScanCol=a.scanCol,d.uBeltA=a.beltA,d.uBeltB=a.beltB,d.uRail=a.rail,d.uLamp=a.lamp,d.uGridCol=a.gridCol,d.uBgGlow=a.bgGlowCol;const s=Math.max(0,Math.min(1,(fe-xe)/.35))*(Be?.3:1);n(d.uP0,a.gain,a.coreAmt,a.rim,a.glow),n(d.uP1,a.scan,a.noise,a.vignette,a.curve),n(d.uP2,a.mono,a.invert,a.thermal,a.edge),n(d.uP3,a.spot,a.glitch*(Be?.25:1),s,a.shellEdge),n(d.uP4,a.belt,a.beltK,a.grid,a.bgGlow),d.uSpot[0]=k.x*L,d.uSpot[1]=k.y*L,d.uSpot[2]=k.r*L;for(let p=0;p<2;p++){const c=S[Math.min(p,V-1)],h=p?d.uL1R:d.uL0R,F=p?d.uL1:d.uL0,P=p?d.uL1S:d.uL0S;n(h,c.x0*L,c.y0*L,c.x1*L,c.y1*L);const oe=d.uRoller,I=(c.belt*c.slotPx*L%oe+oe)%oe;n(F,c.axis,c.dir,I,c.flare),n(P,c.speed,c.rail*L,ft,Sa);const W=Math.min(p,V-1),le=Qe[b[W]]||Qe.lc;n(p?d.uPl1:d.uPl0,le.base,le.gate,w[W],le.mid);const me=xe-A[W],we=xe-R[W],Ae=me<0?0:me<Mt+.18?_((me-Mt)/.18):me<ut?1:1-_((me-ut)/(La-ut)),pe=we<0||we>1.3?0:Math.min(1,(1.3-we)/.3);let K=null;for(let Y=0;Y<M;Y++)B[Y].lane===W&&B[Y].a>0&&(!K||Math.abs(B[Y].d)<Math.abs(K.d))&&(K=B[Y]);const be=K?K.a*Math.max(0,1-Math.max(0,Math.abs(K.d)-.2)/.5):0;if(n(p?d.uGa1:d.uGa0,Ae,pe,be,0),K){const Y=e.sprite("bag_"+K.bag.kind).inner||{x:0,y:0,w:1,h:1},Te=K.x1-K.x0,ne=K.y1-K.y0;n(p?d.uBx1:d.uBx0,(K.x0+Te*Y.x)*L,(K.y0+ne*Y.y)*L,(K.x0+Te*(Y.x+Y.w))*L,(K.y0+ne*(Y.y+Y.h))*L)}}d.uPlTint=a.place,d.uPlK=a.placeK,d.uGateCol=a.gate}const _=a=>(a=Math.max(0,Math.min(1,a)),a*a*(3-2*a));function n(a,s,p,c,h){a[0]=s,a[1]=p,a[2]=c,a[3]=h}function T(){m.begin();const a=he.thermal>.5,s=St;for(let p=0;p<M;p++){const c=B[p],h=c.bag;if(c.a<=0)continue;const F=e.sprite("bag_"+h.kind);H(F,c,0,0,c.bw,c.bh,0,!1,0,0,0,he.shellW*s*c.a);const P=h.objs;if(P)for(let oe=0;oe<P.length;oe++){const I=P[oe];let W=c.a;if(I.found){let ne=Me.get(I.id);if(ne==null&&(ne=xe-kt,Me.set(I.id,ne)),W=c.a*(1-(xe-ne)/kt),W<=0)continue}const le=u(I),me=I.size||.2,we=le.aspect>=1?me:me*le.aspect,Ae=le.aspect>=1?me/le.aspect:me,pe=Ge[I.type];let K=0,be=0,Y=0,Te=0;if(I.container||!pe)Te=.85*W*s;else if(pe.tone){const ne=a?Ia:pe.tone;K=ne[0]*W*s,be=ne[1]*W*s,Y=ne[2]*W*s}else if(a){const ne=pe.heat||0;K=ne*W*s,be=(1-ne)*W*s}else pe.mat==="o"?K=W*s:pe.mat==="m"?Y=W*s:be=W*s;H(le,c,I.x||0,I.y||0,we,Ae,I.rot||0,!!I.flip,K,be,Y,Te)}}}function H(a,s,p,c,h,F,P,oe,I,W,le,me){const we=e.pages[a.p],Ae=Math.cos(P),pe=Math.sin(P),K=(oe?-h:h)/2,be=F/2,Y=L,Te=s.s;let ne,Ee,Se,De;ne=-K,Ee=-be,Se=p+ne*Ae-Ee*pe,De=c+ne*pe+Ee*Ae;const Ie=(s.cx+Te*(Se*s.cos-De*s.sin))*Y,qe=(s.cy+Te*(Se*s.sin+De*s.cos))*Y;ne=K,Ee=-be,Se=p+ne*Ae-Ee*pe,De=c+ne*pe+Ee*Ae;const nt=(s.cx+Te*(Se*s.cos-De*s.sin))*Y,We=(s.cy+Te*(Se*s.sin+De*s.cos))*Y;ne=K,Ee=be,Se=p+ne*Ae-Ee*pe,De=c+ne*pe+Ee*Ae;const Ne=(s.cx+Te*(Se*s.cos-De*s.sin))*Y,ze=(s.cy+Te*(Se*s.sin+De*s.cos))*Y;ne=-K,Ee=be,Se=p+ne*Ae-Ee*pe,De=c+ne*pe+Ee*Ae;const Ze=(s.cx+Te*(Se*s.cos-De*s.sin))*Y,et=(s.cy+Te*(Se*s.sin+De*s.cos))*Y;m.quad(a.p,Ie,qe,nt,We,Ne,ze,Ze,et,a.x/we.w,a.y/we.h,(a.x+a.w)/we.w,(a.y+a.h)/we.h,I,W,le,me)}function se(a){a>0||(a=0),a>.1&&(a=.1),xe+=a,G.down&&(G.hold+=a,G.hold>.12&&(G.lens=!0));const s=Math.min(1,a*10);for(let P=0;P<2;P++)b[P]&&g[P]&&(w[P]=Math.min(1,w[P]+a*4));for(let P=0;P<2;P++)S[P].flare+=(S[P].flareT-S[P].flare)*s;let p=(J.x0+J.x1)/2,c=(J.y0+J.y1)/2,h=Math.min(J.x1-J.x0,J.y1-J.y0)*.42;if(G.down)p=G.x,c=G.y,h=135;else if(G.hover)p=G.hx,c=G.hy,h=135;else for(let P=0;P<M;P++)if(B[P].bag.active){const oe=B[P];p=oe.cx,c=oe.cy,h=Math.max(135,.5*Math.max(oe.x1-oe.x0,oe.y1-oe.y0));break}k.r+=(h-k.r)*Math.min(1,a*6),k.init||(k.x=p,k.y=c,k.init=!0);const F=Math.min(1,a*9);k.x+=(p-k.x)*F,k.y+=(c-k.y)*F}const C={get T(){return xe},get w(){return q},get h(){return X},get dpr(){return L},look:()=>he,state:z,area:J,pointer:G,lastTap:Ce,glCanvas:l,reduced:Be,emit:ye,pick:(a,s)=>f(a,s),objPose:o,laneRect(a,s){const p=S[Math.min(a||0,V-1)];return s.lx0=p.x0,s.ly0=p.y0,s.lx1=p.x1,s.ly1=p.y1,V},get tray(){return Re.set||(Re.x=q-34,Re.y=J.y1-34),Re},objPos:Pe,refresh:()=>ae(),demo:()=>{const a=z();return!!(a&&a.mode==="demo")},iconRaw:N.raw,bagBox(a,s){const p=ce(a);if(!p)return!1;s.x0=p.x0,s.y0=p.y0,s.x1=p.x1,s.y1=p.y1;const c=S[p.lane];return s.lx0=c.x0,s.ly0=c.y0,s.lx1=c.x1,s.ly1=c.y1,!0}},O=ra(r,C),g=[!1,!1];function E(a){for(let s=0;s<2;s++){const p=Qe[a&&a[s]]?a[s]:a&&Qe[a[0]]?a[0]:"lc";if(p===b[s])continue;b[s]=p,w[s]=0,g[s]=!1;const c=()=>{if(b[s]!==p)return;const h=v.get(p);h&&(m.place(s,p,h),g[s]=!0,D&&(w[s]=1))};v.get(p,c)&&c()}}function $(a){!a||!a.type||(a.type==="bag:clear"&&a.clean&&a.bag&&(A[a.bag.lane||0]=xe,ye("gate",{})),(a.type==="bag:miss"||a.type==="wrong")&&a.bag&&(R[a.bag.lane||0]=xe),a.type==="find"&&a.obj&&Me.set(a.obj.id,xe),a.type==="wrong"&&a.bag&&_e.set(a.bag.id,xe),a.type==="segment"&&a.segment&&a.segment.look&&(ve.setLook(a.segment.look,{instant:!!a.first}),E(vt(a.segment))),O.event(a))}function j(a,s){ae();const p={bagId:null,hits:[]};for(let c=0;c<M;c++){const h=B[c],F=h.bag;if(!F.active)continue;const P=a-h.cx,oe=s-h.cy,I=(P*h.cos+oe*h.sin)/h.s,W=(-P*h.sin+oe*h.cos)/h.s,le=Math.abs(I)<=h.bw/2&&Math.abs(W)<=h.bh/2,me=F.objs||[];let we=!1;const Ae=[];for(let pe=0;pe<me.length;pe++){const K=me[pe],be=u(K),Y=K.size||.2,Te=be.aspect>=1?Y:Y*be.aspect,ne=be.aspect>=1?Y/be.aspect:Y,Ee=Math.cos(K.rot||0),Se=Math.sin(K.rot||0),De=I-(K.x||0),Ie=W-(K.y||0);let qe=De*Ee+Ie*Se;const nt=-De*Se+Ie*Ee;K.flip&&(qe=-qe);const We=(qe/Te+.5)*32,Ne=(nt/ne+.5)*32;let ze=!1;if(We>=0&&We<32&&Ne>=0&&Ne<32&&(ze=!!be.mask[(Ne|0)*32+(We|0)]),!ze&&Y<Ua){const Ze=Te/32*h.s,et=ne/32*h.s,ht=Math.ceil(lt/Ze)+1,mt=Math.ceil(lt/et)+1,bt=Math.floor(We),xt=Math.floor(Ne),Dt=Math.max(0,bt-ht),_t=Math.min(31,bt+ht),Bt=Math.max(0,xt-mt),Ct=Math.min(31,xt+mt);for(let Ke=Bt;Ke<=Ct&&!ze;Ke++)for(let je=Dt;je<=_t;je++){if(!be.mask[Ke*32+je])continue;const gt=Math.max(je-We,0,We-(je+1))*Ze,yt=Math.max(Ke-Ne,0,Ne-(Ke+1))*et;if(gt*gt+yt*yt<=lt*lt){ze=!0;break}}}ze&&(we=!0,Ae.push(K))}if((we||le)&&(Ae.sort((pe,K)=>(K.z||0)-(pe.z||0)),p.bagId=F.id,p.hits=Ae.map(pe=>pe.id),we))return p}return p}function ee(a,s){Ce.x=a,Ce.y=s;const p=j(a,s);let c=null;if(ue&&p.bagId!=null&&ue.tap)try{c=ue.tap(p.bagId,p.hits)}catch(h){console.error("[view] run.tap failed",h)}return t&&t({x:a,y:s,bagId:p.bagId,hits:p.hits,result:c}),c}function ge(a){a.style.touchAction="none",a.style.userSelect="none",a.style.webkitUserSelect="none";const s=I=>{const W=l.getBoundingClientRect(),le=W.width?q/W.width:1,me=W.height?X/W.height:1;return[(I.clientX-W.left)*le,(I.clientY-W.top)*me]},p=()=>{G.down=!1,G.id=-1,G.lens=!1,G.hold=0},c=I=>{if(G.down||I.button!=null&&I.button>0)return;const[W,le]=s(I);G.down=!0,G.id=I.pointerId,G.x=G.sx=W,G.y=G.sy=le,G.hold=0,G.lens=!1,G.type=I.pointerType;try{a.setPointerCapture(I.pointerId)}catch{}I.cancelable&&I.preventDefault();const me=O.touch(W,le);ye("down",{hit:me})},h=I=>{const[W,le]=s(I);if(I.pointerType==="mouse"&&(G.hover=!0,G.hx=W,G.hy=le),!G.down||I.pointerId!==G.id)return;G.x=W,G.y=le;const me=W-G.sx,we=le-G.sy;me*me+we*we>64&&(G.lens=!0)},F=I=>{if(!G.down||I.pointerId!==G.id)return;const[W,le]=s(I);G.x=W,G.y=le,p();try{a.releasePointerCapture(I.pointerId)}catch{}ee(W,le)},P=I=>{G.down&&I.pointerId===G.id&&p()},oe=I=>{I.pointerType==="mouse"&&(G.hover=!1)};return a.addEventListener("pointerdown",c),a.addEventListener("pointermove",h),a.addEventListener("pointerup",F),a.addEventListener("pointercancel",P),a.addEventListener("lostpointercapture",P),a.addEventListener("pointerleave",oe),a.addEventListener("contextmenu",I=>I.preventDefault()),()=>{a.removeEventListener("pointerdown",c),a.removeEventListener("pointermove",h),a.removeEventListener("pointerup",F),a.removeEventListener("pointercancel",P),a.removeEventListener("lostpointercapture",P),a.removeEventListener("pointerleave",oe)}}const ve={get look(){return he.id},resize(a,s,p=1){q=Math.max(1,a),X=Math.max(1,s),L=Math.max(.5,Math.min(2,p||1));const c=Math.max(1,Math.round(q*L)),h=Math.max(1,Math.round(X*L));for(const F of[l,r])F&&(F.width!==c&&(F.width=c),F.height!==h&&(F.height=h),F.style.width=q+"px",F.style.height=X+"px");m.resize(c,h)},setInsets({top:a=0,bottom:s=0}={}){Q=Math.max(0,a),de=Math.max(0,s)},setRun(a){if(te){try{te()}catch{}te=null}ue=a||null,Me.clear(),_e.clear(),ke.clear(),O.clear(),A[0]=A[1]=R[0]=R[1]=-10,ue&&ue.on&&(te=ue.on("*",$));const s=z();s&&s.segment&&s.segment.look&&(ve.setLook(s.segment.look,{instant:!0}),E(vt(s.segment)))},setLook(a,{instant:s=!1}={}){const p=dt(a);p!==he&&(he=p,s||(fe=xe+.35))},advance(a){se(a),ae(),i(),O.tick()},render(a){se(a),ae(),i(),m.ok&&!m.lost&&(T(),U(),m.draw(d)),O.draw()},attachInput:ge,hitTest:j,objectPos(a){ae();const s={x:0,y:0,r:0};return Pe(a,s)?s:null},setTray({x:a,y:s}={}){if(a==null||s==null){Re.set=!1;return}Re.x=a,Re.y=s,Re.set=!0},icon:N.icon,setPlaces:E,get places(){return b.slice(0,V)},preloadPlaces:a=>{for(const s of a)v.load(s)},placesReady:()=>v.all().then(()=>new Promise(a=>setTimeout(a,0))),pulse(a){O.pulse(a)},banner(a,s){O.banner(a,s)},stats(){return{drawCalls:m.drawCalls,bags:M,gl:m.ok,lost:m.lost,T:xe}},_tapAt:ee,get reduced(){return Be}};return ve}export{pt as LOOKS,sa as LOOK_IDS,ia as LOOK_LABELS,Jt as MONO,Et as buildAtlas,qa as createView,Nt as decodeMask,Oa as loadAtlas,zt as maskFromCanvas};
