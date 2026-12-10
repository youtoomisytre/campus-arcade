import{_ as at,O as Re,B as qe}from"./index-DoTlc5AY.js";const ot=""+new URL("atlas-0-CslGy8BI.webp",import.meta.url).href,nt=""+new URL("atlas-1-w8qM1Ey0.webp",import.meta.url).href,lt=""+new URL("atlas-2-DMg-RabZ.webp",import.meta.url).href,rt=Object.assign({"../data/atlas.js":()=>at(()=>import("./atlas-DnOvdOJj.js"),[],import.meta.url)}),st=Object.assign({"../assets/atlas/atlas-0.webp":ot,"../assets/atlas/atlas-1.webp":nt,"../assets/atlas/atlas-2.webp":lt});function it(p){if(p instanceof Uint8Array&&p.length===1024)return p;const o=new Uint8Array(1024);if(!p)return o.fill(1),o;let e=p;if(typeof p=="string")try{const t=atob(p);e=new Uint8Array(t.length);for(let d=0;d<t.length;d++)e[d]=t.charCodeAt(d)}catch{return o.fill(1),o}for(let t=0;t<1024;t++)o[t]=(e[t>>3]||0)>>7-(t&7)&1;return o}function ct(p,o,e,t,d,W=.1){const R=p.getImageData(o,e,t,d).data,_=new Uint8Array(1024);let g=0;for(let A=0;A<d;A++){const E=Math.min(31,Math.floor(A/d*32));for(let y=0;y<t;y++){const v=(A*t+y)*4;if((R[v]*.299+R[v+1]*.587+R[v+2]*.114)/255>W){const U=E*32+Math.min(31,Math.floor(y/t*32));_[U]||(_[U]=1,g++)}}}return{mask:_,fill:g/1024}}function ft(p){return new Promise(o=>{const e=new Image;e.onload=()=>e.decode?e.decode().catch(()=>{}).then(()=>o(e)):o(e),e.onerror=()=>o(null),e.src=p})}async function Ut(p){let o=null;const e=rt["../data/atlas.js"];if(e)try{o=(await e()).default||null}catch(_){console.warn("[view] atlas meta failed to load",_),o=null}const t=o&&o.pages||[],d=new Array(t.length).fill(null);let W=0;const R=t.length||1;return p&&p(0,R),await Promise.all(t.map(async(_,g)=>{const A=st["../assets/atlas/"+_];d[g]=A?await ft(A):null,d[g]||console.warn("[view] atlas page missing: "+_),W++,p&&p(W,R)})),!t.length&&p&&p(1,1),Qe(o,d)}function Qe(p,o){const e=[],t=[];(o||[]).forEach((E,y)=>{if(!E){t[y]=-1;return}t[y]=e.length,e.push({src:E,w:E.naturalWidth||E.width,h:E.naturalHeight||E.height})});const d={},W=p&&p.sprites||{};for(const E of Object.keys(W)){const y=W[E],v=t[y.p];if(v==null||v<0||!y.w||!y.h)continue;const C=it(y.mask);let U=y.fill;if(U==null){U=0;for(let I=0;I<1024;I++)U+=C[I];U/=1024}d[E]={id:E,p:v,x:y.x,y:y.y,w:y.w,h:y.h,aspect:y.w/y.h,mask:C,fill:U,inner:y.inner||null,ph:!1}}const R=ut(),_=e.length;e.push({src:R.canvas,w:R.canvas.width,h:R.canvas.height,placeholder:!0});const g={};return{meta:p,images:o,pages:e,sprites:d,real:Object.keys(d).length,sprite(E){const y=d[E];if(y)return y;if(g[E])return g[E];const v=typeof E=="string"&&E.startsWith("bag_");let C=0;const U=String(E);for(let z=0;z<U.length;z++)C=C*31+U.charCodeAt(z)>>>0;const I=R.variants[v?3:C%3];return g[E]={id:E,p:_,x:I.x,y:I.y,w:I.w,h:I.h,aspect:I.w/I.h,mask:I.mask,fill:I.fill,inner:v?{x:.18,y:.24,w:.64,h:.66}:null,ph:!0},g[E]}}}function ut(){const o=document.createElement("canvas");o.width=512,o.height=512;const e=o.getContext("2d",{willReadFrequently:!0});e.fillStyle="#000",e.fillRect(0,0,512,512);const t=(R,_,g,A,E)=>{e.beginPath(),e.moveTo(R+E,_),e.arcTo(R+g,_,R+g,_+A,E),e.arcTo(R+g,_+A,R,_+A,E),e.arcTo(R,_+A,R,_,E),e.arcTo(R,_,R+g,_,E),e.closePath()},d=(R,_,g)=>{const A=e.createRadialGradient(R,_,g*.1,R,_,g);return A.addColorStop(0,"rgb(120,120,120)"),A.addColorStop(1,"rgb(60,60,60)"),A},W=[];e.save(),e.translate(0,0),e.beginPath(),e.ellipse(128,128,104,98,0,0,Math.PI*2),e.fillStyle=d(118,118,110),e.fill(),e.lineWidth=6,e.strokeStyle="rgb(210,210,210)",e.stroke(),e.lineWidth=3,e.strokeStyle="rgb(150,150,150)";for(let R=0;R<3;R++)e.beginPath(),e.ellipse(128,128,70-R*22,64-R*20,.4,0,Math.PI*2),e.stroke();e.restore(),W.push({x:20,y:26,w:216,h:204}),t(276,58,216,142,16),e.fillStyle=d(384,129,140),e.fill(),e.lineWidth=6,e.strokeStyle="rgb(210,210,210)",e.stroke(),e.lineWidth=3,e.strokeStyle="rgb(160,160,160)",t(300,80,80,98,8),e.stroke(),t(396,80,72,40,6),e.stroke();for(let R=0;R<4;R++)e.beginPath(),e.moveTo(400,136+R*12),e.lineTo(466,136+R*12),e.stroke();W.push({x:270,y:52,w:228,h:154}),e.beginPath(),e.moveTo(106,300),e.lineTo(150,300),e.lineTo(150,322),e.quadraticCurveTo(184,334,184,368),e.lineTo(184,480),e.quadraticCurveTo(184,494,170,494),e.lineTo(86,494),e.quadraticCurveTo(72,494,72,480),e.lineTo(72,368),e.quadraticCurveTo(72,334,106,322),e.closePath(),e.fillStyle=d(128,400,120),e.fill(),e.lineWidth=6,e.strokeStyle="rgb(210,210,210)",e.stroke(),e.fillStyle="rgb(190,190,190)",e.fillRect(100,286,56,18),e.lineWidth=2,e.strokeStyle="rgb(150,150,150)",e.beginPath(),e.moveTo(76,410),e.lineTo(180,410),e.stroke(),W.push({x:66,y:280,w:124,h:220}),e.lineWidth=10,e.strokeStyle="rgb(120,120,120)",e.beginPath(),e.moveTo(350,300),e.quadraticCurveTo(384,262,418,300),e.stroke(),t(282,296,204,202,34),e.fillStyle="rgb(34,34,34)",e.fill(),e.lineWidth=7,e.strokeStyle="rgb(170,170,170)",e.stroke(),e.setLineDash([4,4]),e.lineWidth=5,e.strokeStyle="rgb(200,200,200)",e.beginPath(),e.moveTo(300,320),e.lineTo(468,320),e.stroke(),e.setLineDash([]),W.push({x:276,y:270,w:216,h:234});for(const R of W)Object.assign(R,ct(e,R.x,R.y,R.w,R.h,.08));return{canvas:o,variants:W}}const Ze=.4,Te=320,ve=32,ht=`
attribute vec2 aPos; attribute vec2 aUV; attribute vec4 aW;
uniform vec2 uRes;
varying vec2 vUV; varying vec4 vW;
void main(){ vUV = aUV; vW = aW; vec2 c = aPos / uRes * 2.0 - 1.0; gl_Position = vec4(c.x, -c.y, 0.0, 1.0); }`,dt=`
precision mediump float;
uniform sampler2D uTex;
varying vec2 vUV; varying vec4 vW;
void main(){
  float l = dot(texture2D(uTex, vUV).rgb, vec3(0.299, 0.587, 0.114));
  l = max(l - 0.025, 0.0) * 1.026;
  gl_FragColor = vW * l;
}`,Le=`
attribute vec2 aPos;
varying vec2 vUV;
void main(){ vUV = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,gt=`
precision mediump float;
uniform sampler2D uTex; uniform vec2 uTexel;
varying vec2 vUV;
void main(){
  vec2 o = uTexel;
  gl_FragColor = 0.25 * (texture2D(uTex, vUV + vec2(-o.x, -o.y)) + texture2D(uTex, vUV + vec2(o.x, -o.y))
    + texture2D(uTex, vUV + vec2(-o.x, o.y)) + texture2D(uTex, vUV + vec2(o.x, o.y)));
}`,mt=`
precision mediump float;
uniform sampler2D uTex; uniform vec2 uDir;
varying vec2 vUV;
void main(){
  vec4 s = texture2D(uTex, vUV) * 0.2270;
  s += (texture2D(uTex, vUV + uDir * 1.3846) + texture2D(uTex, vUV - uDir * 1.3846)) * 0.3162;
  s += (texture2D(uTex, vUV + uDir * 3.2308) + texture2D(uTex, vUV - uDir * 3.2308)) * 0.0703;
  gl_FragColor = s;
}`,bt=`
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

void laneShade(vec2 p, vec4 R, vec4 L, vec4 S){
  if (p.x < R.x || p.x > R.z || p.y < R.y || p.y > R.w) return;
  vec2 sz = R.zw - R.xy;
  float vert = 1.0 - L.x;
  float len = mix(sz.x, sz.y, vert);
  float wid = mix(sz.y, sz.x, vert);
  vec2 q = p - R.xy;
  float a = mix(q.x, q.y, vert);
  float c = mix(q.y, q.x, vert) - wid * 0.5;
  float along = L.y > 0.0 ? a : len - a;
  float rail = S.y;
  float beltHalf = wid * 0.5 - rail;
  float ac = abs(c);
  float k = uP4.y / (1.0 + S.x * 0.5);
  float u = (along - L.z) / uRoller;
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
    float dl = (0.5 - abs(f - 0.5)) * uRoller;
    float line = 1.0 - smoothstep(0.6 * uDpr, 1.8 * uDpr, dl);
    col = uBeltA + uBeltB * line * 0.35 * k;
  }
  col *= 1.0 - 0.45 * smoothstep(beltHalf * 0.7, beltHalf, ac);
  if (ac > beltHalf) {
    float rc = clamp((ac - beltHalf) / rail, 0.0, 1.0);
    col = uRail * (0.45 + 0.55 * sin(rc * 3.14159)) + uRail * 0.6 * exp(-(rc - 0.3) * (rc - 0.3) * 81.0);
    if (uHaz > 0.5) col = mix(col * 0.35, vec3(1.0, 0.78, 0.1) * (0.45 + 0.4 * sin(rc * 3.14159)), step(0.5, fract((along + ac) / (14.0 * uDpr))));
    col *= 1.0 - 0.6 * smoothstep(0.85, 1.0, rc);
    float sp = 120.0 * uDpr;
    float la = mod(along + sp * 0.25, sp) - sp * 0.5;
    vec2 ld = vec2(max(abs(la) - 7.0 * uDpr, 0.0), max(abs(rc - 0.5) * rail - 1.5 * uDpr, 0.0));
    float dd = length(ld);
    col += uLamp * (smoothstep(1.2 * uDpr, 0.0, dd) * 1.1 + exp(-dd / (5.0 * uDpr)) * 0.35);
  }
  float scanPx = S.z * len;
  float exitPx = S.w * len;
  // tunnel mouths: dark, with a lead curtain at the entry
  float inTunnel = 1.0 - smoothstep(scanPx - 1.0, scanPx + 1.0, along);
  float outTunnel = smoothstep(exitPx - 1.0, exitPx + 1.0, along);
  float curtain = 0.5 + 0.5 * sin(c / (7.0 * uDpr) * 3.14159 + 0.6 * sin(uT * 3.0 + c * 0.05) * L.w);
  float flap = smoothstep(0.0, scanPx, along);
  vec3 tun = uBg * 0.5 + uRail * (0.15 + 0.45 * curtain * flap) * (0.5 + 0.5 * flap);
  tun *= 1.0 - 0.6 * step(abs(fract(c / (14.0 * uDpr)) - 0.5), 0.04);
  col = mix(col, tun, inTunnel);
  float curtain2 = 0.5 + 0.5 * sin(c / (7.0 * uDpr) * 3.14159);
  vec3 tun2 = uBg * 0.5 + uRail * (0.12 + 0.3 * curtain2) * smoothstep(len, exitPx, along);
  col = mix(col, tun2, outTunnel);
  // metal lip of both mouths
  float lip = exp(-abs(along - scanPx + 3.0 * uDpr) / (1.5 * uDpr)) + exp(-abs(along - exitPx - 3.0 * uDpr) / (1.5 * uDpr));
  col += uRail * 0.9 * lip * step(ac, beltHalf + rail);
  col *= mix(0.3, 1.0, smoothstep(scanPx, scanPx + len * 0.09, along));
  col *= mix(0.3, 1.0, smoothstep(exitPx, exitPx - len * 0.07, along));
  gBelt = col;
  float dsc = abs(along - scanPx);
  float on = step(ac, beltHalf + rail);
  gScan = uScanCol * on * (exp(-dsc / (1.2 * uDpr)) * (0.55 + 0.9 * L.w) + exp(-dsc / (9.0 * uDpr)) * (0.12 + 0.5 * L.w));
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
  laneShade(p, uL0R, uL0, uL0S);
  if (uLanes > 1.5) laneShade(p, uL1R, uL1, uL1S);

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
    float drop = step(1.0 - 0.06 * gli, hash(vec2(floor(uT * 7.0), 3.7)));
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
}`,He=["uDen","uGlow","uRes","uT","uDpr","uDenScale","uLanes","uBg","uCO","uCP","uCM","uCS","uCore","uTint","uMonoTint","uPaper","uScanCol","uBeltA","uBeltB","uRail","uLamp","uGridCol","uBgGlow","uP0","uP1","uP2","uP3","uP4","uSpot","uFlash","uL0R","uL1R","uL0","uL1","uL0S","uL1S","uRoller","uHaz"],je=p=>(p&p-1)===0;function xt(p,o){const e={ok:!1,lost:!1,drawCalls:0};let t=null,d=null,W,R,_,g=[],A=null,E=null,y=null,v=0,C=0;const U=new Float32Array(Te*ve),I=new Float32Array(Te*ve),z=new Int16Array(Te),V=new Int32Array(64),K=new Int32Array(64);let re=0;function P(r,S,D){const k=(i,u)=>{const c=t.createShader(i);if(t.shaderSource(c,u),t.compileShader(c),!t.getShaderParameter(c,t.COMPILE_STATUS)&&!t.isContextLost())throw new Error("[view] shader: "+t.getShaderInfoLog(c));return c},h=t.createProgram();if(t.attachShader(h,k(t.VERTEX_SHADER,r)),t.attachShader(h,k(t.FRAGMENT_SHADER,S)),D.forEach((i,u)=>t.bindAttribLocation(h,u,i)),t.linkProgram(h),!t.getProgramParameter(h,t.LINK_STATUS)&&!t.isContextLost())throw new Error("[view] link: "+t.getProgramInfoLog(h));const n={},w=t.getProgramParameter(h,t.ACTIVE_UNIFORMS)||0;for(let i=0;i<w;i++){const u=t.getActiveUniform(h,i);n[u.name]=t.getUniformLocation(h,u.name)}return{p:h,u:n}}function j(r,S){const D=t.createTexture();t.bindTexture(t.TEXTURE_2D,D),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,r,S,0,t.RGBA,t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const k=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,k),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0),t.bindFramebuffer(t.FRAMEBUFFER,null),{t:D,f:k,w:r,h:S}}function oe(r){r&&t&&(t.deleteTexture(r.t),t.deleteFramebuffer(r.f))}function ge(r){const S=t.createTexture();t.bindTexture(t.TEXTURE_2D,S),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1);try{t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,r.src)}catch(k){console.warn("[view] page upload failed",k)}const D=je(r.w)&&je(r.h);return D&&t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,D?t.LINEAR_MIPMAP_LINEAR:t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),S}function f(){e.ok=!1;try{t=p.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"})||p.getContext("experimental-webgl")}catch{t=null}if(!t){console.warn("[view] no WebGL, effects layer only");return}try{d={den:P(ht,dt,["aPos","aUV","aW"]),down:P(Le,gt,["aPos"]),blur:P(Le,mt,["aPos"]),comp:P(Le,bt,["aPos"])}}catch(S){console.error(S.message),t=null;return}W=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,W),t.bufferData(t.ARRAY_BUFFER,I.byteLength,t.DYNAMIC_DRAW);const r=new Uint16Array(Te*6);for(let S=0;S<Te;S++){const D=S*4,k=S*6;r[k]=D,r[k+1]=D+1,r[k+2]=D+2,r[k+3]=D,r[k+4]=D+2,r[k+5]=D+3}R=t.createBuffer(),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,R),t.bufferData(t.ELEMENT_ARRAY_BUFFER,r,t.STATIC_DRAW),_=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,_),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),g=o.pages.map(ge),A=E=y=null,v&&C&&T(),e.ok=!0}function T(){oe(A),oe(E),oe(y),A=j(v,C);const r=Math.max(1,Math.ceil(v/4)),S=Math.max(1,Math.ceil(C/4));E=j(r,S),y=j(r,S)}e.resize=(r,S)=>{r===v&&S===C||(v=r,C=S,t&&e.ok&&!e.lost&&T())},p.addEventListener("webglcontextlost",r=>{r.preventDefault(),e.lost=!0,e.ok=!1},!1),p.addEventListener("webglcontextrestored",()=>{e.lost=!1,f()},!1),e.begin=()=>{re=0},e.quad=(r,S,D,k,h,n,w,i,u,c,M,O,X,ne,F,q,se)=>{if(re>=Te)return;const Q=re*ve,ee=U;ee[Q]=S,ee[Q+1]=D,ee[Q+2]=c,ee[Q+3]=M,ee[Q+8]=k,ee[Q+9]=h,ee[Q+10]=O,ee[Q+11]=M,ee[Q+16]=n,ee[Q+17]=w,ee[Q+18]=O,ee[Q+19]=X,ee[Q+24]=i,ee[Q+25]=u,ee[Q+26]=c,ee[Q+27]=X;for(let pe=0;pe<4;pe++){const a=Q+pe*8+4;ee[a]=ne,ee[a+1]=F,ee[a+2]=q,ee[a+3]=se}z[re]=r,re++};function b(r){t.useProgram(r.p),t.bindBuffer(t.ARRAY_BUFFER,_),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,8,0),t.disableVertexAttribArray(1),t.disableVertexAttribArray(2)}return e.draw=r=>{if(!t||!e.ok||e.lost||!A)return;e.drawCalls=0;const S=Math.min(g.length,64);K.fill(0);for(let h=0;h<re;h++)K[z[h]]++;let D=0;for(let h=0;h<S;h++)V[h]=D,D+=K[h],K[h]=0;for(let h=0;h<re;h++){const n=z[h],w=(V[n]+K[n])*ve,i=h*ve;for(let u=0;u<ve;u++)I[w+u]=U[i+u];K[n]++}if(t.bindFramebuffer(t.FRAMEBUFFER,A.f),t.viewport(0,0,v,C),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),re){t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(d.den.p),t.uniform2f(d.den.u.uRes,v,C),t.uniform1i(d.den.u.uTex,0),t.bindBuffer(t.ARRAY_BUFFER,W),t.bufferSubData(t.ARRAY_BUFFER,0,I.subarray(0,re*ve)),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,R),t.enableVertexAttribArray(0),t.enableVertexAttribArray(1),t.enableVertexAttribArray(2),t.vertexAttribPointer(0,2,t.FLOAT,!1,32,0),t.vertexAttribPointer(1,2,t.FLOAT,!1,32,8),t.vertexAttribPointer(2,4,t.FLOAT,!1,32,16),t.activeTexture(t.TEXTURE0);for(let h=0;h<S;h++)K[h]&&(t.bindTexture(t.TEXTURE_2D,g[h]),t.drawElements(t.TRIANGLES,K[h]*6,t.UNSIGNED_SHORT,V[h]*12),e.drawCalls++);t.disable(t.BLEND)}b(d.down),t.bindFramebuffer(t.FRAMEBUFFER,E.f),t.viewport(0,0,E.w,E.h),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,A.t),t.uniform1i(d.down.u.uTex,0),t.uniform2f(d.down.u.uTexel,1/v,1/C),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.useProgram(d.blur.p),t.uniform1i(d.blur.u.uTex,0),t.bindFramebuffer(t.FRAMEBUFFER,y.f),t.bindTexture(t.TEXTURE_2D,E.t),t.uniform2f(d.blur.u.uDir,1.6/E.w,0),t.drawArrays(t.TRIANGLE_STRIP,0,4),t.bindFramebuffer(t.FRAMEBUFFER,E.f),t.bindTexture(t.TEXTURE_2D,y.t),t.uniform2f(d.blur.u.uDir,0,1.6/E.h),t.drawArrays(t.TRIANGLE_STRIP,0,4),e.drawCalls+=3,b(d.comp),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,v,C);const k=d.comp.u;t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,A.t),t.uniform1i(k.uDen,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,E.t),t.uniform1i(k.uGlow,1),t.activeTexture(t.TEXTURE0),t.uniform2f(k.uRes,v,C),t.uniform1f(k.uDenScale,1/Ze);for(let h=0;h<He.length;h++){const n=He[h],w=k[n],i=r[n];!w||i==null||(typeof i=="number"?t.uniform1f(w,i):i.length===2?t.uniform2fv(w,i):i.length===3?t.uniform3fv(w,i):t.uniform4fv(w,i))}t.drawArrays(t.TRIANGLE_STRIP,0,4),e.drawCalls++},e.pageSize=r=>o.pages[r],f(),e}const pt=["klar","farbe","organik","nacht","sw","thermo","defekt","negativ","dual","alarm","uv","bernstein","blaupause","spar"],yt={klar:"KLARBILD",farbe:"FARBE",organik:"ORGANIK-FILTER",nacht:"NACHTMODUS",sw:"SCHWARZ-WEISS",thermo:"WÄRMEBILD",defekt:"SIGNAL SCHWACH",negativ:"NEGATIV",dual:"DUAL-SCAN",alarm:"ALARMSTUFE ROT",uv:"UV-KONTROLLE",bernstein:"BERNSTEIN",blaupause:"BLAUPAUSE",spar:"STROMSPARMODUS"},vt={bg:"#020604",cO:"#ff7a1c",cP:"#3dff5a",cM:"#2f7bff",cS:"#2fe05a",core:"#fff6e8",tint:"#ffffff",gain:1.6,coreAmt:1.7,rim:1.4,glow:.75,scan:.22,noise:.045,vignette:.55,curve:.5,mono:0,monoTint:"#ffffff",invert:0,paper:"#eeeae0",thermal:0,edge:0,grid:0,gridCol:"#ffffff",spot:0,hazard:0,glitch:0,shellEdge:.15,shellW:.7,belt:0,beltK:1,beltA:"#07090a",beltB:"#4a5052",rail:"#2a3230",lamp:"#43ff6a",scanCol:"#7dffa0",bgGlow:0,bgGlowCol:"#000000",hud:"#4dff7a",ring:"#ff2b2b"},wt={klar:{bg:"#03100f",cO:"#ffa868",cP:"#9cf27a",cM:"#78aaff",cS:"#7affd6",core:"#fffaf2",tint:"#f4fffb",gain:1.3,coreAmt:2.3,rim:.9,glow:.35,scan:.06,noise:.012,vignette:.3,curve:.25,shellEdge:1,shellW:.9,belt:1,beltK:.7,beltA:"#0b1a19",beltB:"#3c6660",rail:"#28504a",lamp:"#9affe0",scanCol:"#b6fff0",hud:"#8affdf"},farbe:{},organik:{bg:"#0b0602",cO:"#ff6a00",cP:"#24302a",cM:"#1e2a40",cS:"#2a2416",core:"#ffd9a0",gain:1.8,coreAmt:2.2,rim:1.6,glow:.9,scan:.2,beltA:"#0d0804",beltB:"#5a3b1a",rail:"#3a2a14",lamp:"#ffb340",scanCol:"#ffc870",hud:"#ffb340",shellW:.55},nacht:{bg:"#05031a",cO:"#ff4fb4",cP:"#a07bff",cM:"#3fe6ff",cS:"#6a5cff",core:"#f2e8ff",gain:1.4,coreAmt:1.9,rim:1.3,glow:.9,scan:.16,noise:.03,vignette:.7,tint:"#d8d4ff",beltA:"#06041a",beltB:"#2e2a66",rail:"#1e1a48",lamp:"#8f7bff",scanCol:"#b49cff",hud:"#a99bff"},sw:{bg:"#050505",mono:1,monoTint:"#f2f2ee",gain:1.25,coreAmt:2,rim:1.5,glow:.45,scan:.3,noise:.13,vignette:1.25,curve:1,beltA:"#080808",beltB:"#505050",rail:"#2c2c2c",lamp:"#d0d0d0",scanCol:"#ffffff",hud:"#e8e8e8"},thermo:{bg:"#05010a",thermal:1,gain:2.3,rim:.6,glow:1,scan:.12,noise:.03,vignette:.6,cS:"#3a1a6a",belt:1,beltK:.6,beltA:"#07020e",beltB:"#2a1240",rail:"#2a1240",lamp:"#ff9a2a",scanCol:"#ffd04a",hud:"#ffb43a",shellEdge:.3},defekt:{glitch:1,noise:.09,scan:.32,lamp:"#c8ff3a",scanCol:"#d6ff6a",hud:"#c8ff3a",vignette:.7},negativ:{invert:1,paper:"#efece2",gain:1.9,rim:1.2,glow:.35,scan:.05,noise:.03,vignette:.35,curve:.2,cO:"#ff8a2a",cP:"#3fd06a",cM:"#2f6fe8",cS:"#4ab874",belt:2,beltK:.6,beltA:"#d6d3c8",beltB:"#f7f5ee",rail:"#b9b5a8",lamp:"#e0302a",scanCol:"#e0302a",bg:"#c9c5b8",hud:"#2a2a28",ring:"#e01818"},dual:{bg:"#010812",cO:"#ff9450",cP:"#3dffc8",cM:"#3d7bff",cS:"#3ad6ff",core:"#eefbff",tint:"#d6ecff",gain:1.35,glow:.6,scan:.24,beltA:"#03101c",beltB:"#2c5574",rail:"#163049",lamp:"#4fd8ff",scanCol:"#8fe6ff",hud:"#5fd8ff"},alarm:{bg:"#120202",tint:"#ffbcb0",hazard:1,gain:1.8,glow:1,rim:1.6,scan:.26,noise:.05,vignette:.8,cS:"#d03a2a",belt:2,beltA:"#140404",beltB:"#5a1a14",rail:"#4a0e0a",lamp:"#ff3a2a",scanCol:"#ff6a50",hud:"#ff5a46",ring:"#ffe23a",bgGlow:.35,bgGlowCol:"#5a0800"},uv:{bg:"#0b0218",cO:"#b6ff2a",cP:"#ff3fa8",cM:"#6a7bff",cS:"#9a3cff",core:"#fdf2ff",gain:1.35,glow:.9,rim:1.5,scan:.18,beltA:"#0e0420",beltB:"#4a2280",rail:"#2a1050",lamp:"#d23cff",scanCol:"#e08aff",hud:"#c46bff",bgGlow:.9,bgGlowCol:"#4a12a0"},bernstein:{bg:"#060300",mono:1,monoTint:"#ffb238",gain:1.2,coreAmt:2,rim:2,glow:.6,scan:.6,noise:.06,vignette:.8,curve:.8,beltA:"#0a0500",beltB:"#4a2a08",rail:"#3a2006",lamp:"#ffb43a",scanCol:"#ffcc70",hud:"#ffb43a"},blaupause:{bg:"#0b2f6e",edge:1,core:"#e8f4ff",cS:"#9cc8ff",gain:2.4,rim:1,glow:.25,scan:.04,noise:.02,vignette:.35,curve:.2,grid:.22,gridCol:"#8fc0ff",belt:3,beltK:1,beltA:"#0d3577",beltB:"#9cc8ff",rail:"#174896",lamp:"#e8f4ff",scanCol:"#e8f4ff",hud:"#e8f4ff",shellEdge:1},spar:{spot:1,gain:1.75,glow:.8,scan:.18,noise:.05,vignette:.5,lamp:"#4a9a56",scanCol:"#5aba6a",hud:"#3fbf5f"}},Tt=p=>[parseInt(p.slice(1,3),16)/255,parseInt(p.slice(3,5),16)/255,parseInt(p.slice(5,7),16)/255],Fe={};for(const p of pt){const o={id:p,label:yt[p],...vt,...wt[p]};o.css={};for(const e of Object.keys(o))typeof o[e]=="string"&&o[e][0]==="#"&&(o.css[e]=o[e],o[e]=Tt(o[e]));Fe[p]=o}function Ie(p){return Fe[p]||Fe.farbe}const Rt='ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, "Roboto Mono", monospace',we=Math.PI*2,At=[5,5],Et=[],me=p=>p<0?0:p>1?1:p,_e=p=>1+2.9*Math.pow(p-1,3)+1.9*Math.pow(p-1,2),ke=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,Oe=p=>String(p||"").toUpperCase(),Ue=p=>Oe(Re[p.type]&&Re[p.type].name||p.type||"?");function Mt(p,o){const e=p.getContext("2d"),t=[],d={x:0,y:0,r:0},W={x:0,y:0,w:0,h:0,x0:0,y0:0,x1:0,y1:0,lx0:0,ly0:0,lx1:0,ly1:0};let R=null,_=-10,g=-10,A=1;const E={},y=(f,T=700)=>{const b=T*1e3+f;return E[b]||(E[b]=`${T} ${f}px ${Rt}`)},v=new Float32Array(128);let C=0;function U(f){return f.t0=o.T,t.push(f),f}function I(f,T){return e.font=y(T),e.measureText(f).width}const z={};z.clear=()=>{t.length=0,R=null,_=-10,A=1};function V(f){return o.refresh(),o.objPos(f,d)}z.event=f=>{const T=o.look();switch(f.type){case"find":{const b=f.obj;if(!b||!V(b.id))break;const r=Ue(b),S="+"+(f.points!=null?f.points:100);U({k:"ring",id:b.id,x:d.x,y:d.y,r:d.r,name:r,nw:I(r,12),dur:1.15}),o.demo()||U({k:"pts",id:b.id,x:d.x,y:d.y,r:d.r,txt:S,dur:.95}),U({k:"fly",id:null,x:d.x,y:d.y,r:d.r,img:o.iconRaw(b.type,112,{look:T.id}),dur:.62,delay:.14});break}case"wrong":{const b=f.obj;if(!b||!V(b.id))break;const r=Ue(b);U({k:"wrong",id:b.id,bag:f.bag&&f.bag.id,x:d.x,y:d.y,r:d.r,name:r,nw:Math.max(I(r,11),I("ERLAUBT",14)),dur:1.25});break}case"empty":{const b=o.lastTap;U({k:"blip",x:b.x,y:b.y,dur:.35});break}case"bag:miss":{_=o.T;const b=f.missed||[];for(const r of b){if(!V(r.id))continue;const S=Ue(r);U({k:"miss",id:r.id,x:d.x,y:d.y,r:d.r,name:S,nw:I(S,12),dur:1.9})}break}case"bag:clear":{if(!f.bag)break;const b=f.mult>A;f.mult!=null&&(A=f.mult),f.clean&&U({k:"stamp",bag:f.bag.id,mult:b?"x"+f.mult:null,dur:1});break}case"mult":f.mult<A&&(A=f.mult);break;case"warn":g=o.T;break}},z.pulse=f=>{const T=f==="alarm"?"#ff2020":f==="clean"?"#4dff7a":f==="life"?"#ff5a8a":f==="white"?"#ffffff":o.look().css.hud;R={t0:o.T,dur:f==="alarm"?.45:.35,col:T,a:f==="alarm"?.45:.3},f==="alarm"&&(_=o.T)},z.banner=(f,T)=>U({k:"banner",txt:Oe(f),sub:Oe(T||""),dur:2});function K(f,T,b,r,S,D="left",k=S){e.font=y(r),e.textAlign=D,e.textBaseline="middle",e.shadowColor=k,e.shadowBlur=8,e.fillStyle=S,e.fillText(f,T,b),e.shadowBlur=0}function re(f,T,b,r,S){const D=e.globalAlpha;e.globalAlpha=D*S,e.fillStyle="rgba(0,0,0,0.55)",e.fillRect(f,T,b,r),e.globalAlpha=D}function P(f,T,b,r,S,D,k){if(e.globalAlpha=S*.5,e.strokeStyle="#000",e.lineWidth=D+3,e.beginPath(),e.arc(f,T,b,0,we),e.stroke(),e.globalAlpha=S,e.strokeStyle=r,e.shadowColor=r,e.shadowBlur=10,e.lineWidth=D,e.beginPath(),e.arc(f,T,b,0,we),e.stroke(),k){e.beginPath();for(let h=0;h<4;h++){const n=h*Math.PI/2,w=Math.cos(n),i=Math.sin(n);e.moveTo(f+w*b*.84,T+i*b*.84),e.lineTo(f+w*b*1.22,T+i*b*1.22)}e.stroke()}e.shadowBlur=0,e.globalAlpha=1}function j(f,T,b,r,S,D,k,h,n){const w=o.w,i=12,u=T+12;let c=b+S+8;c+u>w-4&&(c=b-S-8-u),c<4&&(c=Math.max(4,Math.min(w-u-4,b-u/2)));let M=r-9;c===Math.max(4,Math.min(w-u-4,b-u/2))&&(M=r+S+6);const O=h?34:18;for(let X=0;X<6;X++){let ne=!1;for(let F=0;F<C;F++){const q=F*4;c<v[q+2]&&c+u>v[q]&&M<v[q+3]&&M+O>v[q+1]&&(M=v[q+3]+2,ne=!0)}if(!ne)break}if(C<32){const X=C*4;v[X]=c,v[X+1]=M,v[X+2]=c+u,v[X+3]=M+O,C++}e.globalAlpha=k,re(c,M,u,h?34:18,1),e.fillStyle=D,e.fillRect(c,M,2,h?34:18),h?(K(h,c+7,M+9,14,n||D),K(f,c+7,M+25,11,"#ffffff","left",D)):K(f,c+7,M+9.5,i,"#ffffff","left",D),e.globalAlpha=1}function oe(f){const T=o.state();if(!(!T||!T.lanes))for(let b=0;b<T.lanes.length;b++){const S=T.lanes[b].bags||[];for(let D=0;D<S.length;D++){const k=S[D];if(!(!k.active||!o.bagBox(k.id,W))){if(k.time>0){const h=me(k.timeLeft/k.time),n=h<.3,w=Math.min(W.x1-W.x0,o.w-24)*.62,i=(W.x0+W.x1)/2-w/2;let u=Math.min(W.y1+8,W.ly1-10);u=Math.max(u,W.ly0+6);const c=n?.6+.4*Math.sin(o.T*18):1,M=n?f.css.ring:f.css.hud;e.fillStyle="rgba(0,0,0,0.5)",e.fillRect(i-2,u-3,w+4,7),e.globalAlpha=c,e.fillStyle=M,e.shadowColor=M,e.shadowBlur=8,e.fillRect(i,u-1,w*h,3),e.shadowBlur=0,e.globalAlpha=1,e.fillStyle=M,e.fillRect(i-2,u-4,1,9),e.fillRect(i+w+1,u-4,1,9)}if(k.guide){const h=k.objs||[];for(let n=0;n<h.length;n++){const w=h[n];if(!w.forbidden||w.found||w.container)continue;if(!o.objPos(w.id,d))break;const i=o.T%1.1/1.1,u=Math.min(66,Math.max(d.r*1.05,26));e.shadowColor=f.css.hud,P(d.x,d.y,u*(1+.12*Math.sin(i*we)),"#ffffff",.95,3,!1),P(d.x,d.y,u*(1+i*.7),f.css.hud,(1-i)*.8,2,!1),re(d.x-32,d.y+u+6,64,18,1),K("TIPPEN",d.x,d.y+u+15.5,12,"#ffffff","center",f.css.hud);break}}}}}}function ge(f){const T=o.pointer;if(!T.down||!T.lens)return;const b=o.glCanvas,r=64,S=2.2,D=o.dpr,k=o.w,h=o.h,n=o.area,w=Math.max(4,n.y0+4),i=Math.min(h-4,n.y1-4);let u=T.x,c=T.y-r-58;if(c-r<w){const X=T.x>k/2?-1:1;u=T.x+X*(r+62),c=T.y,(u-r<4||u+r>k-4)&&(u=T.x,c=T.y+r+58)}u=Math.max(r+4,Math.min(k-r-4,u)),c=Math.max(w+r,Math.min(i-r,c)),c=Math.max(r+4,Math.min(h-r-4,c));const M=r/S*D;e.save(),e.beginPath(),e.arc(u,c,r,0,we),e.closePath(),e.fillStyle="#000",e.fill(),e.clip();try{e.drawImage(b,T.x*D-M,T.y*D-M,M*2,M*2,u-r,c-r,r*2,r*2)}catch{}e.restore();const O=f.css.hud;e.strokeStyle=O,e.shadowColor=O,e.shadowBlur=10,e.lineWidth=2.5,e.beginPath(),e.arc(u,c,r,0,we),e.stroke(),e.shadowBlur=0,e.lineWidth=1.2,e.beginPath(),e.moveTo(u-r+8,c),e.lineTo(u-7,c),e.moveTo(u+7,c),e.lineTo(u+r-8,c),e.moveTo(u,c-r+8),e.lineTo(u,c-7),e.moveTo(u,c+7),e.lineTo(u,c+r-8),e.stroke(),e.strokeStyle=f.css.ring,e.lineWidth=1.5,e.beginPath(),e.arc(u,c,3,0,we),e.stroke(),e.strokeStyle=O,e.globalAlpha=.6,e.lineWidth=1,e.beginPath(),e.arc(T.x,T.y,14,0,we),e.stroke(),e.globalAlpha=1,e.font=y(9),e.textAlign="center",e.fillStyle=O,e.fillText("ZOOM 2.2X",u,c+r-12)}return z.draw=()=>{const f=o.look(),T=o.T,b=o.w,r=o.h,S=o.dpr;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,p.width,p.height),e.setTransform(S,0,0,S,0,0),e.lineCap="round",C=0,e.save(),e.beginPath(),e.rect(o.area.x0,o.area.y0,o.area.x1-o.area.x0,o.area.y1-o.area.y0),e.clip(),o.demo()||oe(f);for(let h=t.length-1;h>=0;h--)T-t[h].t0>t[h].dur+(t[h].delay||0)&&t.splice(h,1);for(let h=0;h<t.length;h++){const n=t[h],w=T-n.t0,i=me((n.dur-w)/.3);if(n.id!=null)if(o.objPos(n.id,d))n.x=d.x,n.y=d.y,n.r=d.r||n.r;else{n.dur=-1;continue}if(n.k==="stamp"&&!o.bagBox(n.bag,W)){n.dur=-1;continue}const u=Math.min(66,Math.max(n.r*1.08,22));switch(n.k){case"ring":{const c=_e(me(w/.24));P(n.x,n.y,u*c,f.css.ring,i,3,!0),P(n.x,n.y,u*c*1.16,f.css.ring,i*.55,1.2,!1);break}case"pts":{const c=me(w/n.dur);e.globalAlpha=1-c*c,K(n.txt,n.x,n.y-u-10-26*ke(c),18,"#ffffff","center",f.css.hud),e.globalAlpha=1;break}case"fly":{const c=w-n.delay;if(c<0)break;e.restore();const M=ke(me(c/n.dur)),O=o.tray,X=(n.x+O.x)/2,ne=Math.min(n.y,O.y)-90,F=(1-M)*(1-M)*n.x+2*(1-M)*M*X+M*M*O.x,q=(1-M)*(1-M)*n.y+2*(1-M)*M*ne+M*M*O.y,se=(1-M)*Math.max(n.r*2.4,40)+M*30;e.globalAlpha=M>.85?(1-M)/.15:1,e.globalCompositeOperation="lighter",e.drawImage(n.img,F-se/2,q-se/2,se,se),e.globalCompositeOperation="source-over",e.globalAlpha=1,e.save(),e.beginPath(),e.rect(o.area.x0,o.area.y0,o.area.x1-o.area.x0,o.area.y1-o.area.y0),e.clip();break}case"wrong":{const c=_e(me(w/.2)),M="#ffd23a";e.setLineDash(At),P(n.x,n.y,u*c,M,i,2.5,!1),e.setLineDash(Et);break}case"miss":{const c=_e(me((w-.05)/.25));if(c<=0)break;const M=w<.5&&Math.floor(w*12)%2?.5:1;P(n.x,n.y,u*c,f.css.ring,i*M,3,!0);break}case"blip":{const c=me(w/n.dur);P(n.x,n.y,8+14*c,f.css.hud,(1-c)*.8,1.5,!1);break}case"stamp":{if(!o.bagBox(n.bag,W))break;const c=(W.x0+W.x1)/2,M=(W.y0+W.y1)/2,O=me(w/.13),X=1+(1-O)*1.1,ne=f.css.hud;e.save(),e.translate(c,M),e.rotate(-.21),e.scale(X,X),e.globalAlpha=O*i;const F=190,q=62;e.fillStyle="rgba(0,0,0,0.45)",e.fillRect(-F/2,-q/2,F,q),e.strokeStyle=ne,e.shadowColor=ne,e.shadowBlur=14,e.lineWidth=4,e.strokeRect(-F/2,-q/2,F,q),e.lineWidth=1.5,e.strokeRect(-F/2+6,-q/2+6,F-12,q-12),e.font=y(34,800),e.textAlign="center",e.textBaseline="middle",e.fillStyle=ne,e.fillText("SAUBER",0,2),n.mult&&(e.font=y(30,800),e.fillStyle="#ffffff",e.fillText(n.mult,F/2-6,q/2+22)),e.shadowBlur=0,e.restore();break}case"banner":{const c=me(w/.25),M=me((w-n.dur+.3)/.3),O=-b*(1-ke(c))+b*ke(M),X=o.area.y0,ne=o.area.y1,F=(X+ne)/2-34,q=f.css.hud;e.fillStyle="rgba(0,0,0,0.78)",e.fillRect(O,F,b,68),e.fillStyle=q,e.shadowColor=q,e.shadowBlur=10,e.fillRect(O,F,b,2),e.fillRect(O,F+66,b,2);for(let se=0;se<6;se++)e.fillRect(O+10+se*8,F+8,4,10),e.fillRect(O+b-58+se*8,F+50,4,10);e.shadowBlur=0,K("MODUS",O+b/2,F+17,11,q,"center"),K(n.txt,O+b/2,F+42,n.txt.length>13?20:26,"#ffffff","center",q);break}}}for(let h=0;h<t.length;h++){const n=t[h];if(n.dur<0)continue;const w=T-n.t0,i=me((n.dur-w)/.3),u=Math.min(66,Math.max(n.r*1.08,22));n.k==="ring"&&w>.08?j(n.name,n.nw,n.x,n.y,u*1.2,f.css.ring,i):n.k==="wrong"&&w>.05?j(n.name,n.nw,n.x,n.y,u*1.1,"#ffd23a",i,"ERLAUBT","#ffd23a"):n.k==="miss"&&w>.1&&j(n.name,n.nw,n.x,n.y,u*1.15,f.css.ring,i)}e.restore();const D=T-_;D>=0&&D<.75&&(D<.36&&D%.12<.06&&(e.fillStyle="rgba(255,30,20,0.38)",e.fillRect(0,0,b,r)),e.strokeStyle=f.css.ring,e.globalAlpha=1-D/.75,e.lineWidth=10,e.strokeRect(o.area.x0+5,o.area.y0+5,o.area.x1-o.area.x0-10,o.area.y1-o.area.y0-10),e.globalAlpha=1);const k=T-g;if(k>=0&&k<.45&&(e.globalAlpha=(1-k/.45)*.8,e.strokeStyle=f.css.ring,e.lineWidth=6,e.shadowColor=f.css.ring,e.shadowBlur=20,e.strokeRect(o.area.x0+3,o.area.y0+3,o.area.x1-o.area.x0-6,o.area.y1-o.area.y0-6),e.shadowBlur=0,e.globalAlpha=1),R){const h=(T-R.t0)/R.dur;h>=1?R=null:(e.globalAlpha=R.a*(1-h),e.fillStyle=R.col,e.fillRect(0,0,b,r),e.globalAlpha=1)}ge(f)},z}function Pt(p){const o=new Map;function e(g){if(typeof g!="string")return"unknown";if(g.startsWith("bag_"))return g;const A=Re[g];return A&&A.sprite||g}function t(g){const A=[[0,0,0,0],[.25,.32,.05,.55],[.48,.95,.1,.18],[.75,1,.82,.12],[1,1,1,.95]];g=Math.max(0,Math.min(1,g));for(let E=1;E<A.length;E++)if(g<=A[E][0]){const y=A[E-1],v=A[E],C=(g-y[0])/(v[0]-y[0]);return[y[1]+(v[1]-y[1])*C,y[2]+(v[2]-y[2])*C,y[3]+(v[3]-y[3])*C]}return[1,1,1]}function d(g,A,E,y){const v=Ie(E),C=e(g),U=p.sprite(C),I=p.pages[U.p],z=Re[g],V=C.startsWith("bag_")&&!z,K=z?z.mat:"p",re=z?z.heat:0,P=document.createElement("canvas");P.width=A,P.height=A;const j=P.getContext("2d"),ge=A*(1-(y?.24:.1)*2),f=Math.min(ge/U.w,ge/U.h),T=Math.max(1,Math.round(U.w*f)),b=Math.max(1,Math.round(U.h*f)),r=Math.round((A-T)/2),S=Math.round((A-b)/2),D=document.createElement("canvas");D.width=T,D.height=b;const k=D.getContext("2d",{willReadFrequently:!0});k.imageSmoothingQuality="high",k.drawImage(I.src,U.x,U.y,U.w,U.h,0,0,T,b);const h=k.getImageData(0,0,T,b),n=h.data;let w=K==="o"?v.cO:K==="m"?v.cM:v.cP;V&&(w=v.cS);const i=v.core;for(let u=0;u<n.length;u+=4){let c=(n[u]*.299+n[u+1]*.587+n[u+2]*.114)/255;c=Math.max(0,c-.025)*1.03;let M,O,X,ne;if(v.thermal){const F=t(1-Math.exp(-c*(.6+2.2*re)*1.6));M=F[0],O=F[1],X=F[2],ne=Math.min(1,c*2.4)}else if(v.invert){const F=Math.min(1,c*1.8);M=w[0]*.55,O=w[1]*.55,X=w[2]*.55,ne=F}else if(v.edge)M=i[0],O=i[1],X=i[2],ne=Math.min(1,c*2.2);else{const F=1-Math.exp(-c*v.gain*1.4),q=Math.max(0,Math.min(1,(c-.55)/.45))*.8;M=w[0]*F*(1-q)+i[0]*q,O=w[1]*F*(1-q)+i[1]*q,X=w[2]*F*(1-q)+i[2]*q;const se=Math.max(M,O,X,.001);if(M/=se,O/=se,X/=se,ne=Math.min(1,F*1.25),v.mono){const Q=M*.3+O*.55+X*.15;M=v.monoTint[0]*Q,O=v.monoTint[1]*Q,X=v.monoTint[2]*Q}}n[u]=M*255,n[u+1]=O*255,n[u+2]=X*255,n[u+3]=ne*255}if(k.putImageData(h,0,0),!v.invert&&typeof j.filter=="string"&&j.filter==="none")j.filter=`blur(${Math.max(1,A*.045).toFixed(1)}px)`,j.globalAlpha=.9,j.drawImage(D,r,S),j.filter="none",j.globalAlpha=1,j.globalCompositeOperation="lighter";else if(!v.invert){const u=document.createElement("canvas"),c=.14;u.width=Math.max(2,Math.round(T*c)),u.height=Math.max(2,Math.round(b*c)),u.getContext("2d").drawImage(D,0,0,u.width,u.height),j.globalAlpha=.75,j.imageSmoothingEnabled=!0,j.drawImage(u,r-T*.06,S-b*.06,T*1.12,b*1.12),j.globalAlpha=1,j.globalCompositeOperation="lighter"}return j.drawImage(D,r,S),j.globalCompositeOperation="source-over",y&&W(j,A,v.css.ring||"#ff2b2b"),P}function W(g,A,E){const y=A/2,v=A*.4;g.save(),g.strokeStyle=E,g.shadowColor=E,g.shadowBlur=A*.04,g.lineWidth=Math.max(1.5,A*.018),g.beginPath(),g.arc(y,y,v,0,Math.PI*2),g.stroke();const C=v*.82,U=v*1.14;g.beginPath();for(let I=0;I<4;I++){const z=I*Math.PI/2;g.moveTo(y+Math.cos(z)*C,y+Math.sin(z)*C),g.lineTo(y+Math.cos(z)*U,y+Math.sin(z)*U)}g.stroke(),g.restore()}function R(g,A=64,E={}){A=Math.max(8,Math.round(A));const y=E.look||"farbe",v=g+"|"+A+"|"+y+"|"+(E.ring?1:0);let C=o.get(v);if(!C){try{C=d(g,A,y,!!E.ring)}catch(U){console.warn("[view] icon failed",g,U),C=document.createElement("canvas"),C.width=A,C.height=A}o.set(v,C)}return C}function _(g,A=64,E={}){const y=R(g,A,E),v=document.createElement("canvas");return v.width=y.width,v.height=y.height,v.getContext("2d").drawImage(y,0,0),v}return{icon:_,raw:R}}const Ye=.045,St=.975,Dt=1.06,kt=.06,Bt=.82,Ct=.97,Ke=.25,Lt=.3,Be=10;function Ft({gl:p,fx:o,atlas:e,onTap:t}={}){e||(e=Qe(null,[]));const d=xt(p,e),W=Pt(e);let R=1,_=1,g=1,A=0,E=0,y=null,v=null,C=Ie("farbe"),U=-1,I=0;const z={x:0,y:0,set:!1},V={x0:0,y0:0,x1:1,y1:1},K=new Map,re=new Map,P={down:!1,id:-1,x:0,y:0,sx:0,sy:0,hold:0,lens:!1,type:"",hover:!1,hx:0,hy:0},j={x:0,y:0},oe={x:0,y:0,r:150,init:!1},ge=[0,1].map(()=>({x0:0,y0:0,x1:0,y1:0,axis:0,dir:1,len:1,wid:1,rail:16,beltHalf:1,slotPx:1,flare:0,flareT:0,speed:0,belt:0,cx:0,cy:0}));let f=1;const T=[];for(let a=0;a<16;a++)T.push({bag:null,lane:0,cx:0,cy:0,s:1,cos:1,sin:0,bw:1,bh:1,x0:0,y0:0,x1:0,y1:0,along:0,half:0});let b=0;const r=()=>y&&y.state||null;function S(){V.x0=0,V.x1=R,V.y0=Math.min(A,_-40),V.y1=Math.max(V.y0+40,_-E);const a=r(),l=a&&a.lanes&&a.lanes.length?a.lanes:null;if(f=l&&l.length>1?2:1,f===1){const m=ge[0];m.x0=V.x0,m.x1=V.x1,m.y0=V.y0,m.y1=V.y1,m.axis=0,m.dir=1}else{const m=(V.y0+V.y1)/2,s=7,x=ge[0],G=ge[1];x.x0=G.x0=V.x0,x.x1=G.x1=V.x1,x.y0=V.y0,x.y1=m-s,G.y0=m+s,G.y1=V.y1,x.axis=G.axis=1,x.dir=1,G.dir=-1}b=0;for(let m=0;m<f;m++){const s=ge[m],x=s.x1-s.x0,G=s.y1-s.y0;s.len=s.axis===0?G:x,s.wid=s.axis===0?x:G,s.rail=Math.max(10,Math.min(24,s.wid*.055)),s.beltHalf=s.wid/2-s.rail,s.slotPx=s.len*Dt,s.cx=(s.x0+s.x1)/2,s.cy=(s.y0+s.y1)/2;const L=l&&l[m];if(s.belt=L&&+L.belt||0,s.speed=L?Math.abs(+L.speed||0):0,s.flareT=0,!(!L||!L.bags))for(let H=0;H<L.bags.length&&b<T.length;H++){const B=L.bags[H],N=B.slot-s.belt;!(N>-1.05&&N<1.05)||B.state==="gone"||D(s,m,B,N,T[b++])}}}function D(a,l,m,s,x){const G=e.sprite("bag_"+m.kind),L=qe[m.kind]&&qe[m.kind].w||1,H=L/G.aspect,B=+m.rot||0,N=Math.cos(B),Z=Math.sin(B),ie=L*Math.abs(N)+H*Math.abs(Z),ue=L*Math.abs(Z)+H*Math.abs(N),he=a.axis===0?ue:ie,J=a.axis===0?ie:ue,$=Math.min(a.len*Bt/he,a.wid*Ct/J),te=a.len/2-(s+kt)*a.slotPx;let ae=0;const de=re.get(m.id);if(de!=null){const le=I-de;le>=0&&le<.35&&(ae=Math.sin(le*55)*7*(1-le/.35))}a.axis===0?(x.cx=a.cx+ae,x.cy=a.y0+te):(x.cx=a.dir>0?a.x0+te:a.x1-te,x.cy=a.cy+ae),x.bag=m,x.lane=l,x.s=$,x.cos=N,x.sin=Z,x.bw=L,x.bh=H;const Y=ie*$/2,ce=ue*$/2;x.x0=x.cx-Y,x.x1=x.cx+Y,x.y0=x.cy-ce,x.y1=x.cy+ce,x.along=te,x.half=he*$/2;const fe=Ye*a.len;te-x.half<fe&&te+x.half>fe&&(a.flareT=1)}function k(a){for(let l=0;l<b;l++)if(T[l].bag.id===a)return T[l];return null}function h(a,l){for(let m=0;m<b;m++){const s=T[m],x=s.bag.objs;if(x)for(let G=0;G<x.length;G++){const L=x[G];if(L.id===a)return l.x=s.cx+s.s*(L.x*s.cos-L.y*s.sin),l.y=s.cy+s.s*(L.x*s.sin+L.y*s.cos),l.r=Math.max(6,(L.size||.2)*s.s*.45),!0}}return!1}function n(a){const l=Re[a.type];return e.sprite(a.sprite||l&&l.sprite||a.type)}const w=()=>new Float32Array(4),i={uT:0,uDpr:1,uLanes:1,uRoller:24,uP0:w(),uP1:w(),uP2:w(),uP3:w(),uP4:w(),uSpot:new Float32Array(3),uFlash:w(),uL0R:w(),uL1R:w(),uL0:w(),uL1:w(),uL0S:w(),uL1S:w()};function u(){const a=C;i.uT=I,i.uHaz=a.hazard,i.uDpr=g,i.uLanes=f,i.uRoller=24*g,i.uBg=a.bg,i.uCO=a.cO,i.uCP=a.cP,i.uCM=a.cM,i.uCS=a.cS,i.uCore=a.core,i.uTint=a.tint,i.uMonoTint=a.monoTint,i.uPaper=a.paper,i.uScanCol=a.scanCol,i.uBeltA=a.beltA,i.uBeltB=a.beltB,i.uRail=a.rail,i.uLamp=a.lamp,i.uGridCol=a.gridCol,i.uBgGlow=a.bgGlowCol;const l=Math.max(0,Math.min(1,(U-I)/.35));c(i.uP0,a.gain,a.coreAmt,a.rim,a.glow),c(i.uP1,a.scan,a.noise,a.vignette,a.curve),c(i.uP2,a.mono,a.invert,a.thermal,a.edge),c(i.uP3,a.spot,a.glitch,l,a.shellEdge),c(i.uP4,a.belt,a.beltK,a.grid,a.bgGlow),i.uSpot[0]=oe.x*g,i.uSpot[1]=oe.y*g,i.uSpot[2]=oe.r*g;for(let m=0;m<2;m++){const s=ge[Math.min(m,f-1)],x=m?i.uL1R:i.uL0R,G=m?i.uL1:i.uL0,L=m?i.uL1S:i.uL0S;c(x,s.x0*g,s.y0*g,s.x1*g,s.y1*g);const H=i.uRoller,B=(s.belt*s.slotPx*g%H+H)%H;c(G,s.axis,s.dir,B,s.flare),c(L,s.speed,s.rail*g,Ye,St)}}function c(a,l,m,s,x){a[0]=l,a[1]=m,a[2]=s,a[3]=x}function M(){d.begin();const a=C.thermal>.5,l=Ze;for(let m=0;m<b;m++){const s=T[m],x=s.bag,G=e.sprite("bag_"+x.kind);O(G,s,0,0,s.bw,s.bh,0,!1,0,0,0,C.shellW*l);const L=x.objs;if(L)for(let H=0;H<L.length;H++){const B=L[H];let N=1;if(B.found){let Y=K.get(B.id);if(Y==null&&(Y=I-Ke,K.set(B.id,Y)),N=1-(I-Y)/Ke,N<=0)continue}const Z=n(B),ie=B.size||.2,ue=Z.aspect>=1?ie:ie*Z.aspect,he=Z.aspect>=1?ie/Z.aspect:ie,J=Re[B.type];let $=0,te=0,ae=0,de=0;if(B.container||!J)de=.85*N*l;else if(a){const Y=J.heat||0;$=Y*N*l,te=(1-Y)*N*l}else J.mat==="o"?$=N*l:J.mat==="m"?ae=N*l:te=N*l;O(Z,s,B.x||0,B.y||0,ue,he,B.rot||0,!!B.flip,$,te,ae,de)}}}function O(a,l,m,s,x,G,L,H,B,N,Z,ie){const ue=e.pages[a.p],he=Math.cos(L),J=Math.sin(L),$=(H?-x:x)/2,te=G/2,ae=g,de=l.s;let Y,ce,fe,le;Y=-$,ce=-te,fe=m+Y*he-ce*J,le=s+Y*J+ce*he;const Pe=(l.cx+de*(fe*l.cos-le*l.sin))*ae,Ae=(l.cy+de*(fe*l.sin+le*l.cos))*ae;Y=$,ce=-te,fe=m+Y*he-ce*J,le=s+Y*J+ce*he;const Ce=(l.cx+de*(fe*l.cos-le*l.sin))*ae,be=(l.cy+de*(fe*l.sin+le*l.cos))*ae;Y=$,ce=te,fe=m+Y*he-ce*J,le=s+Y*J+ce*he;const xe=(l.cx+de*(fe*l.cos-le*l.sin))*ae,ye=(l.cy+de*(fe*l.sin+le*l.cos))*ae;Y=-$,ce=te,fe=m+Y*he-ce*J,le=s+Y*J+ce*he;const Se=(l.cx+de*(fe*l.cos-le*l.sin))*ae,De=(l.cy+de*(fe*l.sin+le*l.cos))*ae;d.quad(a.p,Pe,Ae,Ce,be,xe,ye,Se,De,a.x/ue.w,a.y/ue.h,(a.x+a.w)/ue.w,(a.y+a.h)/ue.h,B,N,Z,ie)}function X(a){a>0||(a=0),a>.1&&(a=.1),I+=a,P.down&&(P.hold+=a,P.hold>.12&&(P.lens=!0));const l=Math.min(1,a*10);for(let L=0;L<2;L++)ge[L].flare+=(ge[L].flareT-ge[L].flare)*l;let m=(V.x0+V.x1)/2,s=(V.y0+V.y1)/2,x=Math.min(V.x1-V.x0,V.y1-V.y0)*.42;if(P.down)m=P.x,s=P.y,x=135;else if(P.hover)m=P.hx,s=P.hy,x=135;else for(let L=0;L<b;L++)if(T[L].bag.active){const H=T[L];m=H.cx,s=H.cy,x=Math.max(135,.5*Math.max(H.x1-H.x0,H.y1-H.y0));break}oe.r+=(x-oe.r)*Math.min(1,a*6),oe.init||(oe.x=m,oe.y=s,oe.init=!0);const G=Math.min(1,a*9);oe.x+=(m-oe.x)*G,oe.y+=(s-oe.y)*G}const ne={get T(){return I},get w(){return R},get h(){return _},get dpr(){return g},look:()=>C,state:r,area:V,pointer:P,lastTap:j,glCanvas:p,get tray(){return z.set||(z.x=R-34,z.y=V.y1-34),z},objPos:h,refresh:()=>S(),demo:()=>{const a=r();return!!(a&&a.mode==="demo")},iconRaw:W.raw,bagBox(a,l){const m=k(a);if(!m)return!1;l.x0=m.x0,l.y0=m.y0,l.x1=m.x1,l.y1=m.y1;const s=ge[m.lane];return l.lx0=s.x0,l.ly0=s.y0,l.lx1=s.x1,l.ly1=s.y1,!0}},F=Mt(o,ne);function q(a){!a||!a.type||(a.type==="find"&&a.obj&&K.set(a.obj.id,I),a.type==="wrong"&&a.bag&&re.set(a.bag.id,I),a.type==="segment"&&a.segment&&a.segment.look&&pe.setLook(a.segment.look,{instant:!!a.first}),F.event(a))}function se(a,l){S();const m={bagId:null,hits:[]};for(let s=0;s<b;s++){const x=T[s],G=x.bag;if(!G.active)continue;const L=a-x.cx,H=l-x.cy,B=(L*x.cos+H*x.sin)/x.s,N=(-L*x.sin+H*x.cos)/x.s,Z=Math.abs(B)<=x.bw/2&&Math.abs(N)<=x.bh/2,ie=G.objs||[];let ue=!1;const he=[];for(let J=0;J<ie.length;J++){const $=ie[J],te=n($),ae=$.size||.2,de=te.aspect>=1?ae:ae*te.aspect,Y=te.aspect>=1?ae/te.aspect:ae,ce=Math.cos($.rot||0),fe=Math.sin($.rot||0),le=B-($.x||0),Pe=N-($.y||0);let Ae=le*ce+Pe*fe;const Ce=-le*fe+Pe*ce;$.flip&&(Ae=-Ae);const be=(Ae/de+.5)*32,xe=(Ce/Y+.5)*32;let ye=!1;if(be>=0&&be<32&&xe>=0&&xe<32&&(ye=!!te.mask[(xe|0)*32+(be|0)]),!ye&&ae<Lt){const Se=de/32*x.s,De=Y/32*x.s,Ge=Math.ceil(Be/Se)+1,We=Math.ceil(Be/De)+1,Ne=Math.floor(be),Ve=Math.floor(xe),$e=Math.max(0,Ne-Ge),Je=Math.min(31,Ne+Ge),et=Math.max(0,Ve-We),tt=Math.min(31,Ve+We);for(let Ee=et;Ee<=tt&&!ye;Ee++)for(let Me=$e;Me<=Je;Me++){if(!te.mask[Ee*32+Me])continue;const ze=Math.max(Me-be,0,be-(Me+1))*Se,Xe=Math.max(Ee-xe,0,xe-(Ee+1))*De;if(ze*ze+Xe*Xe<=Be*Be){ye=!0;break}}}ye&&(ue=!0,he.push($))}if((ue||Z)&&(he.sort((J,$)=>($.z||0)-(J.z||0)),m.bagId=G.id,m.hits=he.map(J=>J.id),ue))return m}return m}function Q(a,l){j.x=a,j.y=l;const m=se(a,l);let s=null;if(y&&m.bagId!=null&&y.tap)try{s=y.tap(m.bagId,m.hits)}catch(x){console.error("[view] run.tap failed",x)}return t&&t({x:a,y:l,bagId:m.bagId,hits:m.hits,result:s}),s}function ee(a){a.style.touchAction="none",a.style.userSelect="none",a.style.webkitUserSelect="none";const l=B=>{const N=p.getBoundingClientRect(),Z=N.width?R/N.width:1,ie=N.height?_/N.height:1;return[(B.clientX-N.left)*Z,(B.clientY-N.top)*ie]},m=()=>{P.down=!1,P.id=-1,P.lens=!1,P.hold=0},s=B=>{if(P.down||B.button!=null&&B.button>0)return;const[N,Z]=l(B);P.down=!0,P.id=B.pointerId,P.x=P.sx=N,P.y=P.sy=Z,P.hold=0,P.lens=!1,P.type=B.pointerType;try{a.setPointerCapture(B.pointerId)}catch{}B.cancelable&&B.preventDefault()},x=B=>{const[N,Z]=l(B);if(B.pointerType==="mouse"&&(P.hover=!0,P.hx=N,P.hy=Z),!P.down||B.pointerId!==P.id)return;P.x=N,P.y=Z;const ie=N-P.sx,ue=Z-P.sy;ie*ie+ue*ue>64&&(P.lens=!0)},G=B=>{if(!P.down||B.pointerId!==P.id)return;const[N,Z]=l(B);P.x=N,P.y=Z,m();try{a.releasePointerCapture(B.pointerId)}catch{}Q(N,Z)},L=B=>{P.down&&B.pointerId===P.id&&m()},H=B=>{B.pointerType==="mouse"&&(P.hover=!1)};return a.addEventListener("pointerdown",s),a.addEventListener("pointermove",x),a.addEventListener("pointerup",G),a.addEventListener("pointercancel",L),a.addEventListener("lostpointercapture",L),a.addEventListener("pointerleave",H),a.addEventListener("contextmenu",B=>B.preventDefault()),()=>{a.removeEventListener("pointerdown",s),a.removeEventListener("pointermove",x),a.removeEventListener("pointerup",G),a.removeEventListener("pointercancel",L),a.removeEventListener("lostpointercapture",L),a.removeEventListener("pointerleave",H)}}const pe={get look(){return C.id},resize(a,l,m=1){R=Math.max(1,a),_=Math.max(1,l),g=Math.max(.5,Math.min(2,m||1));const s=Math.max(1,Math.round(R*g)),x=Math.max(1,Math.round(_*g));for(const G of[p,o])G&&(G.width!==s&&(G.width=s),G.height!==x&&(G.height=x),G.style.width=R+"px",G.style.height=_+"px");d.resize(s,x)},setInsets({top:a=0,bottom:l=0}={}){A=Math.max(0,a),E=Math.max(0,l)},setRun(a){if(v){try{v()}catch{}v=null}y=a||null,K.clear(),re.clear(),F.clear(),y&&y.on&&(v=y.on("*",q));const l=r();l&&l.segment&&l.segment.look&&pe.setLook(l.segment.look,{instant:!0})},setLook(a,{instant:l=!1}={}){const m=Ie(a);m!==C&&(C=m,l||(U=I+.35))},advance(a){X(a),S()},render(a){X(a),S(),d.ok&&!d.lost&&(M(),u(),d.draw(i)),F.draw()},attachInput:ee,hitTest:se,objectPos(a){S();const l={x:0,y:0,r:0};return h(a,l)?l:null},setTray({x:a,y:l}={}){if(a==null||l==null){z.set=!1;return}z.x=a,z.y=l,z.set=!0},icon:W.icon,pulse(a){F.pulse(a)},banner(a,l){F.banner(a,l)},stats(){return{drawCalls:d.drawCalls,bags:b,gl:d.ok,lost:d.lost,T:I}},_tapAt:Q};return pe}export{Fe as LOOKS,pt as LOOK_IDS,yt as LOOK_LABELS,Rt as MONO,Qe as buildAtlas,Ft as createView,it as decodeMask,Ut as loadAtlas,ct as maskFromCanvas};
