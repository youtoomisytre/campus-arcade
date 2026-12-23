(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const bu="188",_p=0,rf=1,vp=2,_a=1,Mp=2,Dr=3,ws=0,Tn=1,tn=2,tr=0,Fr=1,of=2,af=3,lf=4,xp=5,Js=100,bp=101,yp=102,Sp=103,wp=104,Ep=200,Tp=201,Ap=202,Rp=203,Eh=204,Th=205,Pp=206,Cp=207,Lp=208,Ip=209,Dp=210,Np=211,Up=212,Op=213,kp=214,fc=0,dc=1,hc=2,Zr=3,pc=4,mc=5,gc=6,_c=7,Ah=0,Fp=1,zp=2,zi=0,Rh=1,Ph=2,Ch=3,Lh=4,Ih=5,Dh=6,Nh=7,Uh=300,ns=301,Es=302,va=303,Ma=304,Da=1e3,vi=1001,Na=1002,Ze=1003,rl=1004,cf=1005,_n=1006,Bp=1007,Ts=1008,Hn=1009,Oh=1010,kh=1011,jr=1012,yu=1013,bi=1014,Xn=1015,yi=1016,Su=1017,wu=1018,rr=1020,Fh=35902,zh=35899,Bh=1021,Hh=1022,Mi=1023,Gi=1026,Ni=1027,Eu=1028,Tu=1029,As=1030,Au=1031,Ru=1033,xa=33776,ba=33777,ya=33778,Sa=33779,vc=35840,Mc=35841,xc=35842,bc=35843,yc=36196,Sc=37492,wc=37496,Ec=37488,Tc=37489,Ua=37490,Ac=37491,Rc=37808,Pc=37809,Cc=37810,Lc=37811,Ic=37812,Dc=37813,Nc=37814,Uc=37815,Oc=37816,kc=37817,Fc=37818,zc=37819,Bc=37820,Hc=37821,Gc=36492,Vc=36494,Wc=36495,$c=36283,Xc=36284,Oa=36285,qc=36286,Hp=3200,Yc=0,Gp=1,Ui="",nn="srgb",ka="srgb-linear",Fa="linear",Le="srgb",ol=7680,Vp=519,Wp=512,$p=513,Xp=514,Gh=515,qp=516,Yp=517,Vh=518,Wh=519,$h=35044,wa=35048,uf="300 es",si=2e3,Kr=2001;function Zp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jp(){const n=za("canvas");return n.style.display="block",n}const ff={};function Ba(...n){const t="THREE."+n.shift();console.log(t,...n)}function Xh(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function fe(...n){n=Xh(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ee(...n){n=Xh(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ki(...n){const t=n.join(" ");t in ff||(ff[t]=!0,fe(...n))}function Kp(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Jp={[fc]:fc,[hc]:gc,[pc]:pc,[Zr]:mc,[dc]:dc,[gc]:hc,[_c]:_c,[mc]:Zr};class Cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],al=Math.PI/180,Zc=180/Math.PI;function os(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function Qp(n,t){return(n%t+t)%t}function ll(n,t,e){return(1-e)*n+e*t}function jc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ja(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qh(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=Ja(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Yh(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;const e=Ja(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}const Yu=class Yu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yu.prototype.isVector2=!0;let Pt=Yu;class as{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],p=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(d!==v||l!==p||c!==f||u!==g){let m=l*p+c*f+u*g+d*v;m<0&&(p=-p,f=-f,g=-g,v=-v,m=-m);let h=1-a;if(m<.9995){const _=Math.acos(m),x=Math.sin(_);h=Math.sin(h*_)/x,a=Math.sin(a*_)/x,l=l*h+p*a,c=c*h+f*a,u=u*h+g*a,d=d*h+v*a}else{l=l*h+p*a,c=c*h+f*a,u=u*h+g*a,d=d*h+v*a;const _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,o,r){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=o[r],p=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+u*d+l*f-c*p,t[e+1]=l*g+u*p+c*d-a*f,t[e+2]=c*g+u*f+a*p-l*d,t[e+3]=u*g-a*d-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(o/2),p=l(i/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=p*u*d+c*f*g,this._y=c*f*d-p*u*g,this._z=c*u*g+p*f*d,this._w=c*u*d-p*f*g;break;case"YXZ":this._x=p*u*d+c*f*g,this._y=c*f*d-p*u*g,this._z=c*u*g-p*f*d,this._w=c*u*d+p*f*g;break;case"ZXY":this._x=p*u*d-c*f*g,this._y=c*f*d+p*u*g,this._z=c*u*g+p*f*d,this._w=c*u*d-p*f*g;break;case"ZYX":this._x=p*u*d-c*f*g,this._y=c*f*d+p*u*g,this._z=c*u*g-p*f*d,this._w=c*u*d+p*f*g;break;case"YZX":this._x=p*u*d+c*f*g,this._y=c*f*d+p*u*g,this._z=c*u*g-p*f*d,this._w=c*u*d-p*f*g;break;case"XZY":this._x=p*u*d-c*f*g,this._y=c*f*d-p*u*g,this._z=c*u*g+p*f*d,this._w=c*u*d+p*f*g;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],p=i+a+d;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+r*a+s*c-o*l,this._y=s*u+r*l+o*a-i*c,this._z=o*u+r*c+i*l-s*a,this._w=r*u-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zu=class Zu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(df.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),u=2*(a*e-o*s),d=2*(o*i-r*e);return this.x=e+l*c+r*d-a*u,this.y=i+l*u+a*c-o*d,this.z=s+l*d+o*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zu.prototype.isVector3=!0;let L=Zu;const cl=new L,df=new as,ju=class ju{constructor(t,e,i,s,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],p=i[2],f=i[5],g=i[8],v=s[0],m=s[3],h=s[6],_=s[1],x=s[4],y=s[7],w=s[2],b=s[5],M=s[8];return o[0]=r*v+a*_+l*w,o[3]=r*m+a*x+l*b,o[6]=r*h+a*y+l*M,o[1]=c*v+u*_+d*w,o[4]=c*m+u*x+d*b,o[7]=c*h+u*y+d*M,o[2]=p*v+f*_+g*w,o[5]=p*m+f*x+g*b,o[8]=p*h+f*y+g*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*a*c-i*o*u+i*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*r-a*c,p=a*l-u*o,f=c*o-r*l,g=e*d+i*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*c-u*i)*v,t[2]=(a*i-s*r)*v,t[3]=p*v,t[4]=(u*e-s*l)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(t,e)),this}rotate(t){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ju.prototype.isMatrix3=!0;let de=ju;const ul=new de,hf=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){const n={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Le&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Le&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ka]:{primaries:t,whitePoint:i,transfer:Fa,toXYZ:hf,fromXYZ:pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:i,transfer:Le,toXYZ:hf,fromXYZ:pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}const Se=tm();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ds;class em{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ds===void 0&&(Ds=za("canvas")),Ds.width=t.width,Ds.height=t.height;const s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=za("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Bi(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bi(e[i]/255)*255):e[i]=Bi(e[i]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nm=0;class Pu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(fl(s[r].image)):o.push(fl(s[r]))}else o=fl(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function fl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?em.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}let im=0;const dl=new L;class mn extends Cs{constructor(t=mn.DEFAULT_IMAGE,e=mn.DEFAULT_MAPPING,i=vi,s=vi,o=_n,r=Ts,a=Mi,l=Hn,c=mn.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=os(),this.name="",this.source=new Pu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Da:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Da:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Uh;mn.DEFAULT_ANISOTROPY=1;const Ku=class Ku{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=_e(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const l=t.elements,c=l[0],u=l[4],d=l[8],p=l[1],f=l[5],g=l[9],v=l[2],m=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(f+1)/2,w=(h+1)/2,b=(u+p)/4,M=(d+v)/4,S=(g+m)/4;return x>y&&x>w?x<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(x),s=b/i,o=M/i):y>w?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=b/s,o=S/s):w<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(w),i=M/o,s=S/o),this.set(i,s,o,e),this}let _=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-v)/_,this.z=(p-u)/_,this.w=Math.acos((c+f+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ku.prototype.isVector4=!0;let Ie=Ku;class sm extends Cs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];const s=i.count;for(let o=0;o<s;o++)this.textures[o]=new mn({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,r=this.textures.length;o<r;o++){const a=this.textures[o],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pu(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends sm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Zh extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rm extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ka=class Ka{constructor(t,e,i,s,o,r,a,l,c,u,d,p,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,u,d,p,f,g,v,m)}set(t,e,i,s,o,r,a,l,c,u,d,p,f,g,v,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=s,h[1]=o,h[5]=r,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=p,h[3]=f,h[7]=g,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ka().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),o=1/Ns.setFromMatrixColumn(t,1).length(),r=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const p=r*u,f=r*d,g=a*u,v=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const p=l*u,f=l*d,g=c*u,v=c*d;e[0]=p+v*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*d,e[5]=r*u,e[9]=-a,e[2]=f*a-g,e[6]=v+p*a,e[10]=r*l}else if(t.order==="ZXY"){const p=l*u,f=l*d,g=c*u,v=c*d;e[0]=p-v*a,e[4]=-r*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*u,e[9]=v-p*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const p=r*u,f=r*d,g=a*u,v=a*d;e[0]=l*u,e[4]=g*c-f,e[8]=p*c+v,e[1]=l*d,e[5]=v*c+p,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const p=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*u,e[4]=v-p*d,e[8]=g*d+f,e[1]=d,e[5]=r*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+g,e[10]=p-v*d}else if(t.order==="XZY"){const p=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=p*d+v,e[5]=r*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*u,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(om,t,am)}lookAt(t,e,i){const s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),qi.crossVectors(i,Un),qi.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),qi.crossVectors(i,Un)),qi.normalize(),uo.crossVectors(Un,qi),s[0]=qi.x,s[4]=uo.x,s[8]=Un.x,s[1]=qi.y,s[5]=uo.y,s[9]=Un.y,s[2]=qi.z,s[6]=uo.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],p=i[9],f=i[13],g=i[2],v=i[6],m=i[10],h=i[14],_=i[3],x=i[7],y=i[11],w=i[15],b=s[0],M=s[4],S=s[8],R=s[12],A=s[1],I=s[5],z=s[9],N=s[13],X=s[2],q=s[6],tt=s[10],Q=s[14],_t=s[3],st=s[7],mt=s[11],ct=s[15];return o[0]=r*b+a*A+l*X+c*_t,o[4]=r*M+a*I+l*q+c*st,o[8]=r*S+a*z+l*tt+c*mt,o[12]=r*R+a*N+l*Q+c*ct,o[1]=u*b+d*A+p*X+f*_t,o[5]=u*M+d*I+p*q+f*st,o[9]=u*S+d*z+p*tt+f*mt,o[13]=u*R+d*N+p*Q+f*ct,o[2]=g*b+v*A+m*X+h*_t,o[6]=g*M+v*I+m*q+h*st,o[10]=g*S+v*z+m*tt+h*mt,o[14]=g*R+v*N+m*Q+h*ct,o[3]=_*b+x*A+y*X+w*_t,o[7]=_*M+x*I+y*q+w*st,o[11]=_*S+x*z+y*tt+w*mt,o[15]=_*R+x*N+y*Q+w*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],p=t[10],f=t[14],g=t[3],v=t[7],m=t[11],h=t[15],_=l*f-c*p,x=a*f-c*d,y=a*p-l*d,w=r*f-c*u,b=r*p-l*u,M=r*d-a*u;return e*(v*_-m*x+h*y)-i*(g*_-m*w+h*b)+s*(g*x-v*w+h*M)-o*(g*y-v*b+m*M)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(r*u-a*c)-i*(o*u-a*l)+s*(o*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],p=t[10],f=t[11],g=t[12],v=t[13],m=t[14],h=t[15],_=e*a-i*r,x=e*l-s*r,y=e*c-o*r,w=i*l-s*a,b=i*c-o*a,M=s*c-o*l,S=u*v-d*g,R=u*m-p*g,A=u*h-f*g,I=d*m-p*v,z=d*h-f*v,N=p*h-f*m,X=_*N-x*z+y*I+w*A-b*R+M*S;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/X;return t[0]=(a*N-l*z+c*I)*q,t[1]=(s*z-i*N-o*I)*q,t[2]=(v*M-m*b+h*w)*q,t[3]=(p*b-d*M-f*w)*q,t[4]=(l*A-r*N-c*R)*q,t[5]=(e*N-s*A+o*R)*q,t[6]=(m*y-g*M-h*x)*q,t[7]=(u*M-p*y+f*x)*q,t[8]=(r*z-a*A+c*S)*q,t[9]=(i*A-e*z-o*S)*q,t[10]=(g*b-v*y+h*_)*q,t[11]=(d*y-u*b-f*_)*q,t[12]=(a*R-r*I-l*S)*q,t[13]=(e*I-i*R+s*S)*q,t[14]=(v*x-g*w-m*_)*q,t[15]=(u*w-d*x+p*_)*q,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,u=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*r,0,c*l-s*a,u*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,u=r+r,d=a+a,p=o*c,f=o*u,g=o*d,v=r*u,m=r*d,h=a*d,_=l*c,x=l*u,y=l*d,w=i.x,b=i.y,M=i.z;return s[0]=(1-(v+h))*w,s[1]=(f+y)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(p+h))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(g+x)*M,s[9]=(m-_)*M,s[10]=(1-(p+v))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=Ns.set(s[0],s[1],s[2]).length();const a=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();o<0&&(r=-r),Yn.copy(this);const c=1/r,u=1/a,d=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,e.setFromRotationMatrix(Yn),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=si,l=!1){const c=this.elements,u=2*o/(e-t),d=2*o/(i-s),p=(e+t)/(e-t),f=(i+s)/(i-s);let g,v;if(l)g=o/(r-o),v=r*o/(r-o);else if(a===si)g=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===Kr)g=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=si,l=!1){const c=this.elements,u=2/(e-t),d=2/(i-s),p=-(e+t)/(e-t),f=-(i+s)/(i-s);let g,v;if(l)g=1/(r-o),v=r/(r-o);else if(a===si)g=-2/(r-o),v=-(r+o)/(r-o);else if(a===Kr)g=-1/(r-o),v=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ka.prototype.isMatrix4=!0;let De=Ka;const Ns=new L,Yn=new De,om=new L(0,0,0),am=new L(1,1,1),qi=new L,uo=new L,Un=new L,mf=new De,gf=new as;class is{constructor(t=0,e=0,i=0,s=is.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}is.DEFAULT_ORDER="XYZ";class jh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lm=0;const _f=new L,Us=new as,wi=new De,fo=new L,_r=new L,cm=new L,um=new as,vf=new L(1,0,0),Mf=new L(0,1,0),xf=new L(0,0,1),bf={type:"added"},fm={type:"removed"},Os={type:"childadded",child:null},hl={type:"childremoved",child:null};let pl=!0,ml=!0;class Gn extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gn.DEFAULT_UP.clone();const t=new L,e=new is,i=new as,s=new L(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new de}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=pl,this.matrixWorldAutoUpdate=ml,this.matrixWorldNeedsUpdate=!1,this.layers=new jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(vf,t)}rotateY(t){return this.rotateOnAxis(Mf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vf,t)}translateY(t){return this.translateOnAxis(Mf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fo.copy(t):fo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(_r,fo,this.up):wi.lookAt(fo,_r,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(wi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bf),Os.child=t,this.dispatchEvent(Os),Os.child=null):Ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fm),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bf),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),d=r(t.shapes),p=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml=t}}Gn.DEFAULT_UP=new L(0,1,0);class te extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dm={type:"move"};class gl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),h=this._getHandJoint(c,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},ds={h:0,s:0,l:0};function _l(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Qp(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=_l(r,o,t+1/3),this.g=_l(r,o,t),this.b=_l(r,o,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function i(o){o!==void 0&&parseFloat(o)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const i=Kh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Se.workingToColorSpace(yn.copy(this),t),Math.round(_e(yn.r*255,0,255))*65536+Math.round(_e(yn.g*255,0,255))*256+Math.round(_e(yn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(yn.copy(this),e);const i=yn.r,s=yn.g,o=yn.b,r=Math.max(i,s,o),a=Math.min(i,s,o);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=u<=.5?d/(r+a):d/(2-r-a),r){case i:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-i)/d+2;break;case o:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=nn){Se.workingToColorSpace(yn.copy(this),t);const e=yn.r,i=yn.g,s=yn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(ds),Zn.s===0&&(Zn.h=ds.h),ds.s===0&&(ds.h=Zn.h);const i=ll(Zn.h,ds.h,e),s=ll(Zn.s,ds.s,e),o=ll(Zn.l,ds.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Wt;Wt.NAMES=Kh;class hm extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const jn=new L,Ei=new L,vl=new L,Ti=new L,ks=new L,Fs=new L,yf=new L,Ml=new L,xl=new L,bl=new L,yl=new Ie,Sl=new Ie,wl=new Ie;class Oi{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),jn.subVectors(t,e),s.cross(jn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){jn.subVectors(s,e),Ei.subVectors(i,e),vl.subVectors(t,e);const r=jn.dot(jn),a=jn.dot(Ei),l=jn.dot(vl),c=Ei.dot(Ei),u=Ei.dot(vl),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const p=1/d,f=(c*l-a*u)*p,g=(r*u-a*l)*p;return o.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ti.x),l.addScaledVector(r,Ti.y),l.addScaledVector(a,Ti.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return yl.setScalar(0),Sl.setScalar(0),wl.setScalar(0),yl.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,i),wl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(yl,o.x),r.addScaledVector(Sl,o.y),r.addScaledVector(wl,o.z),r}static isFrontFacing(t,e,i,s){return jn.subVectors(i,e),Ei.subVectors(t,e),jn.cross(Ei).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return Oi.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return Oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,a;ks.subVectors(s,i),Fs.subVectors(o,i),Ml.subVectors(t,i);const l=ks.dot(Ml),c=Fs.dot(Ml);if(l<=0&&c<=0)return e.copy(i);xl.subVectors(t,s);const u=ks.dot(xl),d=Fs.dot(xl);if(u>=0&&d<=u)return e.copy(s);const p=l*d-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),e.copy(i).addScaledVector(ks,r);bl.subVectors(t,o);const f=ks.dot(bl),g=Fs.dot(bl);if(g>=0&&f<=g)return e.copy(o);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Fs,a);const m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return yf.subVectors(o,s),a=(d-u)/(d-u+(f-g)),e.copy(s).addScaledVector(yf,a);const h=1/(m+v+p);return r=v*h,a=p*h,e.copy(i).addScaledVector(ks,r).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ls{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Kn):Kn.fromBufferAttribute(o,r),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(vr),po.subVectors(this.max,vr),zs.subVectors(t.a,vr),Bs.subVectors(t.b,vr),Hs.subVectors(t.c,vr),!El(pm,zs,Bs,Hs,po)))return!1;Yi.subVectors(Bs,zs),Zi.subVectors(Hs,Bs),hs.subVectors(zs,Hs);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-hs.z,hs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,hs.z,0,-hs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-hs.y,hs.x,0];return El(e,zs,Bs,Hs,po)?(mo.crossVectors(Yi,Zi),e=[mo.x,mo.y,mo.z],El(e,zs,Bs,Hs,po)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ai=[new L,new L,new L,new L,new L,new L,new L,new L],Kn=new L,ho=new Ls,zs=new L,Bs=new L,Hs=new L,Yi=new L,Zi=new L,hs=new L,vr=new L,po=new L,mo=new L,ps=new L,pm=[1,0,0,0,1,0,0,0,1];function El(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){ps.fromArray(n,o);const a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),u=i.dot(ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const en=new L,go=new Pt;let mm=0;class We extends Cs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$h,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?Ja(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yh(t,this.array)}}class Cu extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Lu extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class me extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}}const gm=new Ls,Mr=new L,Tl=new L;class Iu{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):gm.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);const e=Mr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Mr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(Tl)),this.expandByPoint(Mr.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let _m=0;const Wn=new De,Al=new Gn,Gs=new L,On=new Ls,xr=new Ls,ci=new L,_o=new L,vo=new L;class Ge extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zp(t)?Lu:Cu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new de().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,i){return Wn.makeTranslation(t,e,i),this.applyMatrix4(Wn),this}scale(t,e,i){return Wn.makeScale(t,e,i),this.applyMatrix4(Wn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new me(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];On.setFromBufferAttribute(o),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,On.min),vo.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(vo)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Iu);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(_o.addVectors(On.min,xr.min),vo.addVectors(On.max,xr.max),On.expandByPoint(_o),On.expandByPoint(vo)):(On.expandByPoint(xr.min),On.expandByPoint(xr.max))}On.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)ci.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(ci));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ci.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(t,c),ci.add(Gs)),s=Math.max(s,i.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new We(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new L,l[R]=new L;const u=new L,d=new L,p=new L,f=new Pt,g=new Pt,v=new Pt,m=new L,h=new L;function _(R,A,I){c[R]=c[A]=c[I]=1,u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),p.fromBufferAttribute(i,I),f.fromBufferAttribute(o,R),g.fromBufferAttribute(o,A),v.fromBufferAttribute(o,I),d.sub(u),p.sub(u),g.sub(f),v.sub(f);const z=1/(g.x*v.y-v.x*g.y);isFinite(z)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(z),h.copy(p).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(z),a[R].add(m),a[A].add(m),a[I].add(m),l[R].add(h),l[A].add(h),l[I].add(h))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,A=x.length;R<A;++R){const I=x[R],z=I.start,N=I.count;for(let X=z,q=Math.min(t.count,z+N);X<q;X+=3)_(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const y=new L,w=new L,b=new L,M=new L;function S(R){b.fromBufferAttribute(s,R),M.copy(b);const A=a[R];y.copy(A),y.sub(b.multiplyScalar(b.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(M.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(M,y).normalize()),w.crossVectors(M,A);const z=w.dot(l[R])<0?-1:1;r.setXYZW(R,y.x,y.y,y.z,z)}for(let R=0,A=i.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const s=new L,o=new L,r=new L,a=new L,l=new L,c=new L,u=new L,d=new L;if(t)for(let p=0,f=t.count;p<f;p+=3){const g=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ci.fromBufferAttribute(t,e),ci.normalize(),t.setXYZ(e,ci.x,ci.y,ci.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let h=0;h<u;h++)p[g++]=c[f++]}return new We(p,u,d)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let u=0,d=c.length;u<d;u++){const p=c[u],f=t(p,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){const f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const o=t.morphAttributes;for(const c in o){const u=[],d=o[c];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$h,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Sf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Sf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=os()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Rn=new L;class Ha{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Ja(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ha(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yh(t,this.data.array)}}const Rl=new L,Mm=new L,xm=new de;class ei{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Rl.subVectors(i,e).cross(Mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(Rl),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||xm.getNormalMatrix(t),s=this.coplanarPoint(Rl).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let bm=0;class fr extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Fr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Th,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ao extends fr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vs;const br=new L,Ws=new L,$s=new L,Xs=new Pt,yr=new Pt,Jh=new De,Mo=new L,Sr=new L,xo=new L,wf=new Pt,Pl=new Pt,Ef=new Pt;class Qa extends Gn{constructor(t=new ao){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new Ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new vm(e,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new Ha(i,3,0,!1)),Vs.setAttribute("uv",new Ha(i,2,3,!1))}this.geometry=Vs,this.material=t,this.center=new Pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Jh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-$s.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;bo(Mo.set(-.5,-.5,0),$s,r,Ws,s,o),bo(Sr.set(.5,-.5,0),$s,r,Ws,s,o),bo(xo.set(.5,.5,0),$s,r,Ws,s,o),wf.set(0,0),Pl.set(1,0),Ef.set(1,1);let a=t.ray.intersectTriangle(Mo,Sr,xo,!1,br);if(a===null&&(bo(Sr.set(-.5,.5,0),$s,r,Ws,s,o),Pl.set(0,1),a=t.ray.intersectTriangle(Mo,xo,Sr,!1,br),a===null))return;const l=t.ray.origin.distanceTo(br);l<t.near||l>t.far||e.push({distance:l,point:br.clone(),uv:Oi.getInterpolation(br,Mo,Sr,xo,wf,Pl,Ef,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function bo(n,t,e,i,s,o){Xs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(yr.x=o*Xs.x-s*Xs.y,yr.y=s*Xs.x+o*Xs.y):yr.copy(Xs),n.copy(t),n.x+=yr.x,n.y+=yr.y,n.applyMatrix4(Jh)}const Ri=new L,Cl=new L,yo=new L,So=new L;class ym{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Cl.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),So.copy(this.origin).sub(Cl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(yo),a=So.dot(this.direction),l=-So.dot(yo),c=So.lengthSq(),u=Math.abs(1-r*r);let d,p,f,g;if(u>0)if(d=r*l-a,p=r*a-l,g=o*u,d>=0)if(p>=-g)if(p<=g){const v=1/u;d*=v,p*=v,f=d*(d+r*p+2*a)+p*(r*d+p+2*l)+c}else p=o,d=Math.max(0,-(r*p+a)),f=-d*d+p*(p+2*l)+c;else p=-o,d=Math.max(0,-(r*p+a)),f=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-r*o+a)),p=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-o,-l),o),f=p*(p+2*l)+c):(d=Math.max(0,-(r*o+a)),p=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+p*(p+2*l)+c);else p=r>0?-o:o,d=Math.max(0,-(r*p+a)),f=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Cl).addScaledVector(yo,p),f}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);const i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(o=(t.min.y-p.y)*u,r=(t.max.y-p.y)*u):(o=(t.max.y-p.y)*u,r=(t.min.y-p.y)*u),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,i,s,o){const r=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-r.x,p=t.y-r.y,f=t.z-r.z,g=e.x-r.x,v=e.y-r.y,m=e.z-r.z,h=i.x-r.x,_=i.y-r.y,x=i.z-r.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(u);let M,S,R,A,I,z,N,X,q,tt,Q,_t;if(y>=w&&y>=b?(R=l,z=d,q=g,_t=h,l>=0?(M=c,S=u,A=p,I=f,N=v,X=m,tt=_,Q=x):(M=u,S=c,A=f,I=p,N=m,X=v,tt=x,Q=_)):w>=b?(R=c,z=p,q=v,_t=_,c>=0?(M=u,S=l,A=f,I=d,N=m,X=g,tt=x,Q=h):(M=l,S=u,A=d,I=f,N=g,X=m,tt=h,Q=x)):(R=u,z=f,q=m,_t=x,u>=0?(M=l,S=c,A=d,I=p,N=g,X=v,tt=h,Q=_):(M=c,S=l,A=p,I=d,N=v,X=g,tt=_,Q=h)),R===0)return null;const st=M/R,mt=S/R,ct=1/R,yt=A-st*z,kt=I-mt*z,rt=N-st*q,nt=X-mt*q,Et=tt-st*_t,Ft=Q-mt*_t,bt=Et*nt-Ft*rt,Ot=yt*Ft-kt*Et,le=rt*kt-nt*yt;if(s){if(bt<0||Ot<0||le<0)return null}else if((bt<0||Ot<0||le<0)&&(bt>0||Ot>0||le>0))return null;const Gt=bt+Ot+le;if(Gt===0)return null;const Qt=ct*(bt*z+Ot*q+le*_t);return(Gt>0?Qt<0:Qt>0)?null:this.at(Qt/Gt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Cn extends fr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Tf=new De,ms=new ym,wo=new Iu,Af=new L,Eo=new L,To=new L,Ao=new L,Rf=new L,Pf=new L,Cf=new L,Ro=new Pt,Po=new Pt,Co=new Pt,Ll=new Ie,Lo=new Ie,Lf=new L,Io=new L;class B extends Gn{constructor(t=new Ge,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const s=this.geometry,o=s.attributes[t],r=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(o,e);const l=this.morphTargetInfluences;if(r&&l){Lo.setScalar(0);for(let c=0,u=r.length;c<u;c++){const d=l[c];d!==0&&(Ll.fromBufferAttribute(r[c],e),a?Lo.addScaledVector(Ll,d):Lo.addScaledVector(Ll.sub(i),d))}i.add(Lo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(o),ms.copy(t.ray).recast(t.near),!(wo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(wo,Af)===null||ms.origin.distanceToSquared(Af)>(t.far-t.near)**2))&&(Tf.copy(o).invert(),ms.copy(t.ray).applyMatrix4(Tf),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,p=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],h=r[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,w=x;y<w;y+=3){const b=a.getX(y),M=a.getX(y+1),S=a.getX(y+2);s=Do(this,h,t,i,c,u,d,b,M,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,h=v;m<h;m+=3){const _=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=Do(this,r,t,i,c,u,d,_,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=p.length;g<v;g++){const m=p[g],h=r[m.materialIndex],_=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,w=x;y<w;y+=3){const b=y,M=y+1,S=y+2;s=Do(this,h,t,i,c,u,d,b,M,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,h=v;m<h;m+=3){const _=m,x=m+1,y=m+2;s=Do(this,r,t,i,c,u,d,_,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Sm(n,t,e,i,s,o,r,a){let l;if(t.side===Tn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===ws,a),l===null)return null;Io.copy(a),Io.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:n}}function Do(n,t,e,i,s,o,r,a,l,c){n.getVertexAttribute("position",a,Eo),n.getVertexAttribute("position",l,To),n.getVertexAttribute("position",c,Ao);const u=Sm(n,t,e,i,Eo,To,Ao,Lf);if(u){const d=new L;Oi.getBarycoord(Lf,Eo,To,Ao,d),s&&(n.getVertexAttribute("uv",a,Ro),n.getVertexAttribute("uv",l,Po),n.getVertexAttribute("uv",c,Co),u.uv=new Pt().addScaledVector(Ro,d.x).addScaledVector(Po,d.y).addScaledVector(Co,d.z)),o&&(n.getVertexAttribute("uv1",a,Ro),n.getVertexAttribute("uv1",l,Po),n.getVertexAttribute("uv1",c,Co),u.uv1=new Pt().addScaledVector(Ro,d.x).addScaledVector(Po,d.y).addScaledVector(Co,d.z)),r&&(n.getVertexAttribute("normal",a,Rf),n.getVertexAttribute("normal",l,Pf),n.getVertexAttribute("normal",c,Cf),u.normal=new L().addScaledVector(Rf,d.x).addScaledVector(Pf,d.y).addScaledVector(Cf,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new L,materialIndex:0};Oi.getNormal(Eo,To,Ao,p.normal),u.face=p,u.barycoord=d}return u}class Qh extends mn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=Ze,u=Ze,d,p){super(null,r,a,l,c,u,s,o,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Il extends We{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gs=new Iu,wm=new Pt(.5,.5),No=new L;class Jr{constructor(t=new ei,e=new ei,i=new ei,s=new ei,o=new ei,r=new ei){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],u=o[4],d=o[5],p=o[6],f=o[7],g=o[8],v=o[9],m=o[10],h=o[11],_=o[12],x=o[13],y=o[14],w=o[15];if(s[0].setComponents(c-r,f-u,h-g,w-_).normalize(),s[1].setComponents(c+r,f+u,h+g,w+_).normalize(),s[2].setComponents(c+a,f+d,h+v,w+x).normalize(),s[3].setComponents(c-a,f-d,h-v,w-x).normalize(),i)s[4].setComponents(l,p,m,y).normalize(),s[5].setComponents(c-l,f-p,h-m,w-y).normalize();else if(s[4].setComponents(c-l,f-p,h-m,w-y).normalize(),e===si)s[5].setComponents(c+l,f+p,h+m,w+y).normalize();else if(e===Kr)s[5].setComponents(l,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);const e=wm.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const If=new De;class Du{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const o=e[s];If.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[s]===void 0&&(i[s]=new Jr),i[s].setFromProjectionMatrix(If,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Jr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new Du().copy(this)}}class t0 extends mn{constructor(t=[],e=ns,i,s,o,r,a,l,c,u){super(t,e,i,s,o,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dr extends mn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class or extends mn{constructor(t,e,i=bi,s,o,r,a=Ze,l=Ze,c,u=Gi,d=1){if(u!==Gi&&u!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:d};super(p,s,o,r,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class e0 extends or{constructor(t,e=bi,i=ns,s,o,r=Ze,a=Ze,l,c=Gi){const u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,o,r,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class n0 extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vi extends Ge{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],u=[],d=[];let p=0,f=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2));function g(v,m,h,_,x,y,w,b,M,S,R){const A=y/M,I=w/S,z=y/2,N=w/2,X=b/2,q=M+1,tt=S+1;let Q=0,_t=0;const st=new L;for(let mt=0;mt<tt;mt++){const ct=mt*I-N;for(let yt=0;yt<q;yt++){const kt=yt*A-z;st[v]=kt*_,st[m]=ct*x,st[h]=X,c.push(st.x,st.y,st.z),st[v]=0,st[m]=0,st[h]=b>0?1:-1,u.push(st.x,st.y,st.z),d.push(yt/M),d.push(1-mt/S),Q+=1}}for(let mt=0;mt<S;mt++)for(let ct=0;ct<M;ct++){const yt=p+ct+q*mt,kt=p+ct+q*(mt+1),rt=p+(ct+1)+q*(mt+1),nt=p+(ct+1)+q*mt;l.push(yt,kt,nt),l.push(kt,rt,nt),_t+=6}a.addGroup(f,_t,R),f+=_t,p+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class pn extends Ge{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],c=[],u=e/2,d=Math.PI/2*t,p=e,f=2*d+p,g=i*2+o,v=s+1,m=new L,h=new L;for(let _=0;_<=g;_++){let x=0,y=0,w=0,b=0;if(_<=i){const R=_/i,A=R*Math.PI/2;y=-u-t*Math.cos(A),w=t*Math.sin(A),b=-t*Math.cos(A),x=R*d}else if(_<=i+o){const R=(_-i)/o;y=-u+R*e,w=t,b=0,x=d+R*p}else{const R=(_-i-o)/i,A=R*Math.PI/2;y=u+t*Math.sin(A),w=t*Math.cos(A),b=t*Math.sin(A),x=d+p+R*d}const M=Math.max(0,Math.min(1,x/f));let S=0;_===0?S=-.5/s:_===g&&(S=.5/s);for(let R=0;R<=s;R++){const A=R/s,I=A*Math.PI*2,z=Math.sin(I),N=Math.cos(I);h.x=-w*N,h.y=y,h.z=w*z,a.push(h.x,h.y,h.z),m.set(-w*N,b,w*z),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,M)}if(_>0){const R=(_-1)*v;for(let A=0;A<s;A++){const I=R+A,z=R+A+1,N=_*v+A,X=_*v+A+1;r.push(I,z,N),r.push(z,X,N)}}}this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class an extends Ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new L,u=new Pt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(r[p]/t+1)/2,u.y=(r[p+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Nn extends Ge{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],d=[],p=[],f=[];let g=0;const v=[],m=i/2;let h=0;_(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(p,3)),this.setAttribute("uv",new me(f,2));function _(){const y=new L,w=new L;let b=0;const M=(e-t)/i;for(let S=0;S<=o;S++){const R=[],A=S/o,I=A*(e-t)+t;for(let z=0;z<=s;z++){const N=z/s,X=N*l+a,q=Math.sin(X),tt=Math.cos(X);w.x=I*q,w.y=-A*i+m,w.z=I*tt,d.push(w.x,w.y,w.z),y.set(q,M,tt).normalize(),p.push(y.x,y.y,y.z),f.push(N,1-A),R.push(g++)}v.push(R)}for(let S=0;S<s;S++)for(let R=0;R<o;R++){const A=v[R][S],I=v[R+1][S],z=v[R+1][S+1],N=v[R][S+1];(t>0||R!==0)&&(u.push(A,I,N),b+=3),(e>0||R!==o-1)&&(u.push(I,z,N),b+=3)}c.addGroup(h,b,0),h+=b}function x(y){const w=g,b=new Pt,M=new L;let S=0;const R=y===!0?t:e,A=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,m*A,0),p.push(0,A,0),f.push(.5,.5),g++;const I=g;for(let z=0;z<=s;z++){const X=z/s*l+a,q=Math.cos(X),tt=Math.sin(X);M.x=R*tt,M.y=m*A,M.z=R*q,d.push(M.x,M.y,M.z),p.push(0,A,0),b.x=q*.5+.5,b.y=tt*.5*A+.5,f.push(b.x,b.y),g++}for(let z=0;z<s;z++){const N=w+z,X=I+z;y===!0?u.push(X,X+1,N):u.push(X+1,X,N),S+=3}c.addGroup(h,S,y===!0?1:2),h+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tl extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const o=[],r=[];a(s),c(i),u(),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(o.slice(),3)),this.setAttribute("uv",new me(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new L,y=new L,w=new L;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],y),f(e[b+2],w),l(x,y,w,_)}function l(_,x,y,w){const b=w+1,M=[];for(let S=0;S<=b;S++){M[S]=[];const R=_.clone().lerp(y,S/b),A=x.clone().lerp(y,S/b),I=b-S;for(let z=0;z<=I;z++)z===0&&S===b?M[S][z]=R:M[S][z]=R.clone().lerp(A,z/I)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){const A=Math.floor(R/2);R%2===0?(p(M[S][A+1]),p(M[S+1][A]),p(M[S][A])):(p(M[S][A+1]),p(M[S+1][A+1]),p(M[S+1][A]))}}function c(_){const x=new L;for(let y=0;y<o.length;y+=3)x.x=o[y+0],x.y=o[y+1],x.z=o[y+2],x.normalize().multiplyScalar(_),o[y+0]=x.x,o[y+1]=x.y,o[y+2]=x.z}function u(){const _=new L;for(let x=0;x<o.length;x+=3){_.x=o[x+0],_.y=o[x+1],_.z=o[x+2];const y=m(_)/2/Math.PI+.5,w=h(_)/Math.PI+.5;r.push(y,1-w)}g(),d()}function d(){for(let _=0;_<r.length;_+=6){const x=r[_+0],y=r[_+2],w=r[_+4],b=Math.max(x,y,w),M=Math.min(x,y,w);b>.9&&M<.1&&(x<.2&&(r[_+0]+=1),y<.2&&(r[_+2]+=1),w<.2&&(r[_+4]+=1))}}function p(_){o.push(_.x,_.y,_.z)}function f(_,x){const y=_*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){const _=new L,x=new L,y=new L,w=new L,b=new Pt,M=new Pt,S=new Pt;for(let R=0,A=0;R<o.length;R+=9,A+=6){_.set(o[R+0],o[R+1],o[R+2]),x.set(o[R+3],o[R+4],o[R+5]),y.set(o[R+6],o[R+7],o[R+8]),b.set(r[A+0],r[A+1]),M.set(r[A+2],r[A+3]),S.set(r[A+4],r[A+5]),w.copy(_).add(x).add(y).divideScalar(3);const I=m(w);v(b,A+0,_,I),v(M,A+2,x,I),v(S,A+4,y,I)}}function v(_,x,y,w){w<0&&_.x===1&&(r[x]=_.x-1),y.x===0&&y.z===0&&(r[x]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function h(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.vertices,t.indices,t.radius,t.detail)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fe("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(o-1);const u=i[s],p=i[s+1]-u,f=(r-u)/p;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new Pt:new L);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new L,s=[],o=[],r=[],a=new L,l=new De;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}o[0]=new L,r[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(_e(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(_e(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Nu extends oi{constructor(t=0,e=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){const i=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*u-f*d+this.aX,c=p*d+f*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Em extends Nu{constructor(t,e,i,s,o,r){super(t,e,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Uu(){let n=0,t=0,e=0,i=0;function s(o,r,a,l){n=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,u,d){let p=(r-o)/c-(a-o)/(c+u)+(a-r)/u,f=(a-r)/u-(l-r)/(u+d)+(l-a)/d;p*=u,f*=u,s(r,a,p,f)},calc:function(o){const r=o*o,a=r*o;return n+t*o+e*r+i*a}}}const Df=new L,Nf=new L,Dl=new Uu,Nl=new Uu,Ul=new Uu;class ls extends oi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){const i=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%o]:(Nf.subVectors(s[0],s[1]).add(s[0]),c=Nf);const d=s[a%o],p=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(Df.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Df),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Dl.initNonuniformCatmullRom(c.x,d.x,p.x,u.x,g,v,m),Nl.initNonuniformCatmullRom(c.y,d.y,p.y,u.y,g,v,m),Ul.initNonuniformCatmullRom(c.z,d.z,p.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(c.x,d.x,p.x,u.x,this.tension),Nl.initCatmullRom(c.y,d.y,p.y,u.y,this.tension),Ul.initCatmullRom(c.z,d.z,p.z,u.z,this.tension));return i.set(Dl.calc(l),Nl.calc(l),Ul.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uf(n,t,e,i,s){const o=(i-t)*.5,r=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+o+r)*l+(-3*e+3*i-2*o-r)*a+o*n+e}function Tm(n,t){const e=1-n;return e*e*t}function Am(n,t){return 2*(1-n)*n*t}function Rm(n,t){return n*n*t}function zr(n,t,e,i){return Tm(n,t)+Am(n,e)+Rm(n,i)}function Pm(n,t){const e=1-n;return e*e*e*t}function Cm(n,t){const e=1-n;return 3*e*e*n*t}function Lm(n,t){return 3*(1-n)*n*n*t}function Im(n,t){return n*n*n*t}function Br(n,t,e,i,s){return Pm(n,t)+Cm(n,e)+Lm(n,i)+Im(n,s)}class i0 extends oi{constructor(t=new Pt,e=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Pt){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Br(t,s.x,o.x,r.x,a.x),Br(t,s.y,o.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dm extends oi{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){const i=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Br(t,s.x,o.x,r.x,a.x),Br(t,s.y,o.y,r.y,a.y),Br(t,s.z,o.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class s0 extends oi{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nm extends oi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class r0 extends oi{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(zr(t,s.x,o.x,r.x),zr(t,s.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ou extends oi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){const i=e,s=this.v0,o=this.v1,r=this.v2;return i.set(zr(t,s.x,o.x,r.x),zr(t,s.y,o.y,r.y),zr(t,s.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class o0 extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const i=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(Uf(a,l.x,c.x,u.x,d.x),Uf(a,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}}var Ga=Object.freeze({__proto__:null,ArcCurve:Em,CatmullRomCurve3:ls,CubicBezierCurve:i0,CubicBezierCurve3:Dm,EllipseCurve:Nu,LineCurve:s0,LineCurve3:Nm,QuadraticBezierCurve:r0,QuadraticBezierCurve3:Ou,SplineCurve:o0});class Um extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=i){const r=s[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Ga[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Kc extends Um{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new s0(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const o=new r0(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,r){const a=new i0(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s),new Pt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new o0(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,o,r),this}absarc(t,e,i,s,o,r){return this.absellipse(t,e,i,i,s,o,r),this}ellipse(t,e,i,s,o,r,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,o,r,a,l),this}absellipse(t,e,i,s,o,r,a,l){const c=new Nu(t,e,i,s,o,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class cs extends Kc{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Kc().fromJSON(s))}return this}}function Om(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let o=a0(n,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c;if(i&&(o=Hm(n,t,o,e)),n.length>80*e){a=n[0],l=n[1];let u=a,d=l;for(let p=e;p<s;p+=e){const f=n[p],g=n[p+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Qr(o,r,e,a,l,c,0),r}function a0(n,t,e,i,s){let o;if(s===Jm(n,t,e,i)>0)for(let r=t;r<e;r+=i)o=Of(r/i|0,n[r],n[r+1],o);else for(let r=e-i;r>=t;r-=i)o=Of(r/i|0,n[r],n[r+1],o);return o&&ar(o,o.next)&&(eo(o),o=o.next),o}function Rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ar(e,e.next)||je(e.prev,e,e.next)===0)){if(eo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Qr(n,t,e,i,s,o,r){if(!n)return;!r&&o&&Xm(n,i,s,o);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(o?Fm(n,i,s,o):km(n)){t.push(l.i,n.i,c.i),eo(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=zm(Rs(n),t),Qr(n,t,e,i,s,o,2)):r===2&&Bm(n,t,e,i,s,o):Qr(Rs(n),t,e,i,s,o,1);break}}}function km(n){const t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;const s=t.x,o=e.x,r=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,o,r),d=Math.min(a,l,c),p=Math.max(s,o,r),f=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=d&&g.y<=f&&Nr(s,a,o,l,r,c,g.x,g.y)&&je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fm(n,t,e,i){const s=n.prev,o=n,r=n.next;if(je(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,u=s.y,d=o.y,p=r.y,f=Math.min(a,l,c),g=Math.min(u,d,p),v=Math.max(a,l,c),m=Math.max(u,d,p),h=Jc(f,g,t,e,i),_=Jc(v,m,t,e,i);let x=n.prevZ,y=n.nextZ;for(;x&&x.z>=h&&y&&y.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&Nr(a,u,l,d,c,p,x.x,x.y)&&je(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Nr(a,u,l,d,c,p,y.x,y.y)&&je(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=h;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&Nr(a,u,l,d,c,p,x.x,x.y)&&je(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Nr(a,u,l,d,c,p,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zm(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ar(i,s)&&c0(i,e,e.next,s)&&to(i,s)&&to(s,i)&&(t.push(i.i,e.i,s.i),eo(e),eo(e.next),e=n=s),e=e.next}while(e!==n);return Rs(e)}function Bm(n,t,e,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Zm(r,a)){let l=u0(r,a);r=Rs(r,r.next),l=Rs(l,l.next),Qr(r,t,e,i,s,o,0),Qr(l,t,e,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Hm(n,t,e,i){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*i,l=o<r-1?t[o+1]*i:n.length,c=a0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Ym(c))}s.sort(Gm);for(let o=0;o<s.length;o++)e=Vm(s[o],e);return e}function Gm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Vm(n,t){const e=Wm(n,t);if(!e)return t;const i=u0(e,n);return Rs(i,i.next),Rs(e,e.next)}function Wm(n,t){let e=t;const i=n.x,s=n.y;let o=-1/0,r;if(ar(n,e))return e;do{if(ar(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>o&&(o=d,r=e.x<e.next.x?e:e.next,d===i))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,l=r.x,c=r.y;let u=1/0;e=r;do{if(i>=e.x&&e.x>=l&&i!==e.x&&l0(s<c?i:o,s,l,c,s<c?o:i,s,e.x,e.y)){const d=Math.abs(s-e.y)/(i-e.x);to(e,n)&&(d<u||d===u&&(e.x>r.x||e.x===r.x&&$m(r,e)))&&(r=e,u=d)}e=e.next}while(e!==a);return r}function $m(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function Xm(n,t,e,i){let s=n;do s.z===0&&(s.z=Jc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,qm(s)}function qm(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let r=i,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let l=e;for(;a>0||l>0&&r;)a!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,a--):(s=r,r=r.nextZ,l--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=r}o.nextZ=null,e*=2}while(t>1);return n}function Jc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ym(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function l0(n,t,e,i,s,o,r,a){return(s-r)*(t-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(i-a)}function Nr(n,t,e,i,s,o,r,a){return!(n===r&&t===a)&&l0(n,t,e,i,s,o,r,a)}function Zm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!jm(n,t)&&(to(n,t)&&to(t,n)&&Km(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||ar(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ar(n,t){return n.x===t.x&&n.y===t.y}function c0(n,t,e,i){const s=Oo(je(n,t,e)),o=Oo(je(n,t,i)),r=Oo(je(e,i,n)),a=Oo(je(e,i,t));return!!(s!==o&&r!==a||s===0&&Uo(n,e,t)||o===0&&Uo(n,i,t)||r===0&&Uo(e,n,i)||a===0&&Uo(e,t,i))}function Uo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Oo(n){return n>0?1:n<0?-1:0}function jm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&c0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function to(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function Km(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function u0(n,t){const e=Qc(n.i,n.x,n.y),i=Qc(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Of(n,t,e,i){const s=Qc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function eo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jm(n,t,e,i){let s=0;for(let o=t,r=e-i;o<e;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}class Qm{static triangulate(t,e,i=2){return Om(t,e,i)}}class Fi{static area(t){const e=t.length;let i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return Fi.area(t)<0}static triangulateShape(t,e){const i=[],s=[],o=[];kf(t),Ff(i,t);let r=t.length;e.forEach(kf);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Ff(i,e[l]);const a=Qm.triangulate(i,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function kf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ff(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Is extends Ge{constructor(t=new cs([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const h=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:tg;let x,y=!1,w,b,M,S;if(h){x=h.getSpacedPoints(u),y=!0,p=!1;const U=h.isCatmullRomCurve3?h.closed:!1;w=h.computeFrenetFrames(u,U),b=new L,M=new L,S=new L}p||(m=0,f=0,g=0,v=0);const R=a.extractPoints(c);let A=R.shape;const I=R.holes;!Fi.isClockWise(A)&&(A=A.reverse());for(let U=0,$=I.length;U<$;U++){const K=I[U];Fi.isClockWise(K)&&(I[U]=K.reverse())}function N(U){const K=10000000000000001e-36;let xt=U[0];for(let V=1;V<=U.length;V++){const J=V%U.length,Mt=U[J],Ct=Mt.x-xt.x,Rt=Mt.y-xt.y,Vt=Ct*Ct+Rt*Rt,F=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(xt.x),Math.abs(xt.y)),Nt=K*F*F;if(Vt<=Nt){U.splice(J,1),V--;continue}xt=Mt}}N(A),I.forEach(N);const X=I.length,q=A;for(let U=0;U<X;U++){const $=I[U];A=A.concat($)}function tt(U,$,K){return $||Ee("ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector($,K)}const Q=A.length;function _t(U,$,K){let xt,V,J;const Mt=U.x-$.x,Ct=U.y-$.y,Rt=K.x-U.x,Vt=K.y-U.y,F=Mt*Mt+Ct*Ct,Nt=Mt*Vt-Ct*Rt;if(Math.abs(Nt)>Number.EPSILON){const zt=Math.sqrt(F),Y=Math.sqrt(Rt*Rt+Vt*Vt),D=$.x-Ct/zt,it=$.y+Mt/zt,dt=K.x-Vt/Y,pt=K.y+Rt/Y,T=((dt-D)*Vt-(pt-it)*Rt)/(Mt*Vt-Ct*Rt);xt=D+Mt*T-U.x,V=it+Ct*T-U.y;const E=xt*xt+V*V;if(E<=2)return new Pt(xt,V);J=Math.sqrt(E/2)}else{let zt=!1;Mt>Number.EPSILON?Rt>Number.EPSILON&&(zt=!0):Mt<-Number.EPSILON?Rt<-Number.EPSILON&&(zt=!0):Math.sign(Ct)===Math.sign(Vt)&&(zt=!0),zt?(xt=-Ct,V=Mt,J=Math.sqrt(F)):(xt=Mt,V=Ct,J=Math.sqrt(F/2))}return new Pt(xt/J,V/J)}const st=[];for(let U=0,$=q.length,K=$-1,xt=U+1;U<$;U++,K++,xt++)K===$&&(K=0),xt===$&&(xt=0),st[U]=_t(q[U],q[K],q[xt]);const mt=[];let ct,yt=st.concat();for(let U=0,$=X;U<$;U++){const K=I[U];ct=[];for(let xt=0,V=K.length,J=V-1,Mt=xt+1;xt<V;xt++,J++,Mt++)J===V&&(J=0),Mt===V&&(Mt=0),ct[xt]=_t(K[xt],K[J],K[Mt]);mt.push(ct),yt=yt.concat(ct)}let kt;if(m===0)kt=Fi.triangulateShape(q,I);else{const U=[],$=[];for(let K=0;K<m;K++){const xt=K/m,V=f*Math.cos(xt*Math.PI/2),J=g*Math.sin(xt*Math.PI/2)+v;for(let Mt=0,Ct=q.length;Mt<Ct;Mt++){const Rt=tt(q[Mt],st[Mt],J);Ot(Rt.x,Rt.y,-V),xt===0&&U.push(Rt)}for(let Mt=0,Ct=X;Mt<Ct;Mt++){const Rt=I[Mt];ct=mt[Mt];const Vt=[];for(let F=0,Nt=Rt.length;F<Nt;F++){const zt=tt(Rt[F],ct[F],J);Ot(zt.x,zt.y,-V),xt===0&&Vt.push(zt)}xt===0&&$.push(Vt)}}kt=Fi.triangulateShape(U,$)}const rt=kt.length,nt=g+v;for(let U=0;U<Q;U++){const $=p?tt(A[U],yt[U],nt):A[U];y?(M.copy(w.normals[0]).multiplyScalar($.x),b.copy(w.binormals[0]).multiplyScalar($.y),S.copy(x[0]).add(M).add(b),Ot(S.x,S.y,S.z)):Ot($.x,$.y,0)}for(let U=1;U<=u;U++)for(let $=0;$<Q;$++){const K=p?tt(A[$],yt[$],nt):A[$];y?(M.copy(w.normals[U]).multiplyScalar(K.x),b.copy(w.binormals[U]).multiplyScalar(K.y),S.copy(x[U]).add(M).add(b),Ot(S.x,S.y,S.z)):Ot(K.x,K.y,d/u*U)}for(let U=m-1;U>=0;U--){const $=U/m,K=f*Math.cos($*Math.PI/2),xt=g*Math.sin($*Math.PI/2)+v;for(let V=0,J=q.length;V<J;V++){const Mt=tt(q[V],st[V],xt);Ot(Mt.x,Mt.y,d+K)}for(let V=0,J=I.length;V<J;V++){const Mt=I[V];ct=mt[V];for(let Ct=0,Rt=Mt.length;Ct<Rt;Ct++){const Vt=tt(Mt[Ct],ct[Ct],xt);y?Ot(Vt.x,Vt.y+x[u-1].y,x[u-1].x+K):Ot(Vt.x,Vt.y,d+K)}}}Et(),Ft();function Et(){const U=s.length/3;if(p){let $=0,K=Q*$;for(let xt=0;xt<rt;xt++){const V=kt[xt];le(V[2]+K,V[1]+K,V[0]+K)}$=u+m*2,K=Q*$;for(let xt=0;xt<rt;xt++){const V=kt[xt];le(V[0]+K,V[1]+K,V[2]+K)}}else{for(let $=0;$<rt;$++){const K=kt[$];le(K[2],K[1],K[0])}for(let $=0;$<rt;$++){const K=kt[$];le(K[0]+Q*u,K[1]+Q*u,K[2]+Q*u)}}i.addGroup(U,s.length/3-U,0)}function Ft(){const U=s.length/3;let $=0;bt(q,$),$+=q.length;for(let K=0,xt=I.length;K<xt;K++){const V=I[K];bt(V,$),$+=V.length}i.addGroup(U,s.length/3-U,1)}function bt(U,$){let K=U.length;for(;--K>=0;){const xt=K;let V=K-1;V<0&&(V=U.length-1);for(let J=0,Mt=u+m*2;J<Mt;J++){const Ct=Q*J,Rt=Q*(J+1),Vt=$+xt+Ct,F=$+V+Ct,Nt=$+V+Rt,zt=$+xt+Rt;Gt(Vt,F,Nt,zt)}}}function Ot(U,$,K){l.push(U),l.push($),l.push(K)}function le(U,$,K){Qt(U),Qt($),Qt(K);const xt=s.length/3,V=_.generateTopUV(i,s,xt-3,xt-2,xt-1);O(V[0]),O(V[1]),O(V[2])}function Gt(U,$,K,xt){Qt(U),Qt($),Qt(xt),Qt($),Qt(K),Qt(xt);const V=s.length/3,J=_.generateSideWallUV(i,s,V-6,V-3,V-2,V-1);O(J[0]),O(J[1]),O(J[3]),O(J[1]),O(J[2]),O(J[3])}function Qt(U){s.push(l[U*3+0]),s.push(l[U*3+1]),s.push(l[U*3+2])}function O(U){o.push(U.x),o.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return eg(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ga[s.type]().fromJSON(s)),new Is(i,t.options)}}const tg={generateTopUV:function(n,t,e,i,s){const o=t[e*3],r=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new Pt(o,r),new Pt(a,l),new Pt(c,u)]},generateSideWallUV:function(n,t,e,i,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],p=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[o*3],m=t[o*3+1],h=t[o*3+2];return Math.abs(a-u)<Math.abs(r-c)?[new Pt(r,1-l),new Pt(c,1-d),new Pt(p,1-g),new Pt(v,1-h)]:[new Pt(a,1-l),new Pt(u,1-d),new Pt(f,1-g),new Pt(m,1-h)]}};function eg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class lo extends tl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lo(t.radius,t.detail)}}class Wi extends Ge{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],u=1/e,d=new L,p=new Pt,f=new L,g=new L,v=new L;let m=0,h=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,f.x=h*1,f.y=-m,f.z=h*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,h=t[_+1].y-t[_].y,f.x=h*1,f.y=-m,f.z=h*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=e;_++){const x=i+_*u*s,y=Math.sin(x),w=Math.cos(x);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*y,d.y=t[b].y,d.z=t[b].x*w,r.push(d.x,d.y,d.z),p.x=_/e,p.y=b/(t.length-1),a.push(p.x,p.y);const M=l[3*b+0]*y,S=l[3*b+1],R=l[3*b+0]*w;c.push(M,S,R)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){const y=x+_*t.length,w=y,b=y+t.length,M=y+t.length+1,S=y+1;o.push(w,b,S),o.push(M,S,b)}this.setIndex(o),this.setAttribute("position",new me(r,3)),this.setAttribute("uv",new me(a,2)),this.setAttribute("normal",new me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.points,t.segments,t.phiStart,t.phiLength)}}class el extends tl{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new el(t.radius,t.detail)}}class Ke extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=t/a,p=e/l,f=[],g=[],v=[],m=[];for(let h=0;h<u;h++){const _=h*p-r;for(let x=0;x<c;x++){const y=x*d-o;g.push(y,-_,0),v.push(0,0,1),m.push(x/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<a;_++){const x=_+c*h,y=_+c*(h+1),w=_+1+c*(h+1),b=_+1+c*h;f.push(x,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ps extends Ge{constructor(t=.5,e=1,i=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:o,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let d=t;const p=(e-t)/s,f=new L,g=new Pt;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const h=o+m/i*r;f.x=d*Math.cos(h),f.y=d*Math.sin(h),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}d+=p}for(let v=0;v<s;v++){const m=v*(i+1);for(let h=0;h<i;h++){const _=h+m,x=_,y=_+i+1,w=_+i+2,b=_+1;a.push(x,y,b),a.push(y,w,b)}}this.setIndex(a),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ku extends Ge{constructor(t=new cs([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(r,2));function c(u){const d=s.length/3,p=u.extractPoints(e);let f=p.shape;const g=p.holes;Fi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,h=g.length;m<h;m++){const _=g[m];Fi.isClockWise(_)===!0&&(g[m]=_.reverse())}const v=Fi.triangulateShape(f,g);for(let m=0,h=g.length;m<h;m++){const _=g[m];f=f.concat(_)}for(let m=0,h=f.length;m<h;m++){const _=f[m];s.push(_.x,_.y,0),o.push(0,0,1),r.push(_.x,_.y)}for(let m=0,h=v.length;m<h;m++){const _=v[m],x=_[0]+d,y=_[1]+d,w=_[2]+d;i.push(x,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return ng(e,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];i.push(r)}return new ku(i,t.curveSegments)}}function ng(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class pe extends Ge{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const u=[],d=new L,p=new L,f=[],g=[],v=[],m=[];for(let h=0;h<=i;h++){const _=[],x=h/i,y=r+x*a,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w);let M=0;h===0&&r===0?M=.5/e:h===i&&l===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){const R=S/e,A=s+R*o;d.x=-b*Math.cos(A),d.y=w,d.z=b*Math.sin(A),g.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),m.push(R+M,1-x),_.push(c++)}u.push(_)}for(let h=0;h<i;h++)for(let _=0;_<e;_++){const x=u[h][_+1],y=u[h][_],w=u[h+1][_],b=u[h+1][_+1];(h!==0||r>0)&&f.push(x,y,b),(h!==i-1||l<Math.PI)&&f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vn extends Ge{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],d=[],p=new L,f=new L,g=new L;for(let v=0;v<=i;v++){const m=r+v/i*a;for(let h=0;h<=s;h++){const _=h/s*o;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),g.subVectors(f,p).normalize(),u.push(g.x,g.y,g.z),d.push(h/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){const h=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,x=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(h,_,y),l.push(_,x,y)}this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class ai extends Ge{constructor(t=new Ou(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new L,l=new L,c=new Pt;let u=new L;const d=[],p=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(p,3)),this.setAttribute("uv",new me(f,2));function v(){for(let x=0;x<e;x++)m(x);m(o===!1?e:0),_(),h()}function m(x){u=t.getPointAt(x/e,u);const y=r.normals[x],w=r.binormals[x];for(let b=0;b<=s;b++){const M=b/s*Math.PI*2,S=Math.sin(M),R=-Math.cos(M);l.x=R*y.x+S*w.x,l.y=R*y.y+S*w.y,l.z=R*y.z+S*w.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function h(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){const w=(s+1)*(x-1)+(y-1),b=(s+1)*x+(y-1),M=(s+1)*x+y,S=(s+1)*(x-1)+y;g.push(w,b,S),g.push(b,M,S)}}function _(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)c.x=x/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ai(new Ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function lr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(zf(s))s.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(zf(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Pn(n){const t={};for(let e=0;e<n.length;e++){const i=lr(n[e]);for(const s in i)t[s]=i[s]}return t}function zf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ig(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function f0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}const sg={clone:lr,merge:Pn};var rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends fr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rg,this.fragmentShader=og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=ig(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[i].value=new de().fromArray(s.value);break;case"m4":this.uniforms[i].value=new De().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class ag extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class d0 extends fr{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Wt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class lg extends fr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cg extends fr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class h0 extends Gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}const Ol=new De,Bf=new L,Hf=new L;class ug{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bf),Hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ol,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,l=s?s.x/o.x:0,c=s?s.y/o.y:0;t.coordinateSystem===Kr||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ol)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ko=new L,Fo=new as,ui=new L;class p0 extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,Fo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Fo,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ko,Fo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Fo,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ji=new L,Gf=new Pt,Vf=new Pt;class hi extends p0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zc*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Gf,Vf),e.subVectors(Vf,Gf)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(al*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Fu extends p0{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class fg extends ug{constructor(){super(new Fu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dg extends h0{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new fg}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class hg extends h0{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class pg extends Ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const qs=-90,Ys=1;class zu extends Gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hi(qs,Ys,t,e);s.layers=this.layers,this.add(s);const o=new hi(qs,Ys,t,e);o.layers=this.layers,this.add(o);const r=new hi(qs,Ys,t,e);r.layers=this.layers,this.add(r);const a=new hi(qs,Ys,t,e);a.layers=this.layers,this.add(a);const l=new hi(qs,Ys,t,e);l.layers=this.layers,this.add(l);const c=new hi(qs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,p,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class mg extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Wf(n,t,e,i){const s=gg(i);switch(e){case Bh:return n*t;case Eu:return n*t/s.components*s.byteLength;case Tu:return n*t/s.components*s.byteLength;case As:return n*t*2/s.components*s.byteLength;case Au:return n*t*2/s.components*s.byteLength;case Hh:return n*t*3/s.components*s.byteLength;case Mi:return n*t*4/s.components*s.byteLength;case Ru:return n*t*4/s.components*s.byteLength;case xa:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ya:case Sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:case bc:return Math.max(n,16)*Math.max(t,8)/4;case vc:case xc:return Math.max(n,8)*Math.max(t,8)/2;case yc:case Sc:case Ec:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wc:case Ua:case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Vc:case Wc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $c:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Oa:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gg(n){switch(n){case Hn:case Oh:return{byteLength:1,components:1};case jr:case kh:case yi:return{byteLength:2,components:1};case Su:case wu:return{byteLength:2,components:4};case bi:case yu:case Xn:return{byteLength:4,components:1};case Fh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bu}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bu);function m0(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function _g(n){const t=new WeakMap;function e(l,c){const u=l.array,d=l.usage,p=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,u){const d=c.array,p=c.updateRanges;if(n.bindBuffer(u,l),p.length===0)n.bufferSubData(u,0,d);else{p.sort(s);let f=0;for(let g=1;g<p.length;g++){const v=p[f],m=p[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,p[f]=m)}p.length=f+1;for(let g=0,v=p.length;g<v;g++){const m=p[g];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:o,remove:r,update:a}}var vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ig=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Hg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,t_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,r_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,c_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,u_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,m_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,g_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,__=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,A_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,N_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,H_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,nv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ov=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ev=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Tv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Iv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ov=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Fv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$v=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Xv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:vg,alphahash_pars_fragment:Mg,alphamap_fragment:xg,alphamap_pars_fragment:bg,alphatest_fragment:yg,alphatest_pars_fragment:Sg,aomap_fragment:wg,aomap_pars_fragment:Eg,batching_pars_vertex:Tg,batching_vertex:Ag,begin_vertex:Rg,beginnormal_vertex:Pg,bsdfs:Cg,iridescence_fragment:Lg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Ug,clipping_planes_vertex:Og,color_fragment:kg,color_pars_fragment:Fg,color_pars_vertex:zg,color_vertex:Bg,common:Hg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Vg,displacementmap_vertex:Wg,emissivemap_fragment:$g,emissivemap_pars_fragment:Xg,colorspace_fragment:qg,colorspace_pars_fragment:Yg,envmap_fragment:Zg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Kg,envmap_pars_vertex:Jg,envmap_physical_pars_fragment:c_,envmap_vertex:Qg,fog_vertex:t_,fog_pars_vertex:e_,fog_fragment:n_,fog_pars_fragment:i_,gradientmap_pars_fragment:s_,lightmap_pars_fragment:r_,lights_lambert_fragment:o_,lights_lambert_pars_fragment:a_,lights_pars_begin:l_,lights_toon_fragment:u_,lights_toon_pars_fragment:f_,lights_phong_fragment:d_,lights_phong_pars_fragment:h_,lights_physical_fragment:p_,lights_physical_pars_fragment:m_,lights_fragment_begin:g_,lights_fragment_maps:__,lights_fragment_end:v_,lightprobes_pars_fragment:M_,logdepthbuf_fragment:x_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:y_,logdepthbuf_vertex:S_,map_fragment:w_,map_pars_fragment:E_,map_particle_fragment:T_,map_particle_pars_fragment:A_,metalnessmap_fragment:R_,metalnessmap_pars_fragment:P_,morphinstance_vertex:C_,morphcolor_vertex:L_,morphnormal_vertex:I_,morphtarget_pars_vertex:D_,morphtarget_vertex:N_,normal_fragment_begin:U_,normal_fragment_maps:O_,normal_pars_fragment:k_,normal_pars_vertex:F_,normal_vertex:z_,normalmap_pars_fragment:B_,clearcoat_normal_fragment_begin:H_,clearcoat_normal_fragment_maps:G_,clearcoat_pars_fragment:V_,iridescence_pars_fragment:W_,opaque_fragment:$_,packing:X_,premultiplied_alpha_fragment:q_,project_vertex:Y_,dithering_fragment:Z_,dithering_pars_fragment:j_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:J_,shadowmap_pars_fragment:Q_,shadowmap_pars_vertex:tv,shadowmap_vertex:ev,shadowmask_pars_fragment:nv,skinbase_vertex:iv,skinning_pars_vertex:sv,skinning_vertex:rv,skinnormal_vertex:ov,specularmap_fragment:av,specularmap_pars_fragment:lv,tonemapping_fragment:cv,tonemapping_pars_fragment:uv,transmission_fragment:fv,transmission_pars_fragment:dv,uv_pars_fragment:hv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:_v,background_frag:vv,backgroundCube_vert:Mv,backgroundCube_frag:xv,cube_vert:bv,cube_frag:yv,depth_vert:Sv,depth_frag:wv,distance_vert:Ev,distance_frag:Tv,equirect_vert:Av,equirect_frag:Rv,linedashed_vert:Pv,linedashed_frag:Cv,meshbasic_vert:Lv,meshbasic_frag:Iv,meshlambert_vert:Dv,meshlambert_frag:Nv,meshmatcap_vert:Uv,meshmatcap_frag:Ov,meshnormal_vert:kv,meshnormal_frag:Fv,meshphong_vert:zv,meshphong_frag:Bv,meshphysical_vert:Hv,meshphysical_frag:Gv,meshtoon_vert:Vv,meshtoon_frag:Wv,points_vert:$v,points_frag:Xv,shadow_vert:qv,shadow_frag:Yv,sprite_vert:Zv,sprite_frag:jv};class Bu extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new t0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Vi(5,5,5),o=new Si({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:tr});o.uniforms.tEquirect.value=e;const r=new B(s,o),a=e.minFilter;return e.minFilter===Ts&&(e.minFilter=_n),new zu(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class g0{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zu(1,10,null),this._boxMesh=new B(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ns||t.mapping===Es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const s=this._boxMesh,o=this._cubeCamera;s.material=i,o.renderTarget=t,o.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Va(n,t,e){return new Bu(n,{minFilter:Ts,generateMipmaps:t,type:yi,colorSpace:ka,depthBuffer:e})}function hr(n,t,e){return new Si({name:n,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:Tn,blending:tr,depthTest:!1,depthWrite:!1})}function $f(n){return hr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Xf(n){return hr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Kv=256,qf=256,Jv=512;class Qv{constructor(t){this._cubeMapGenerator=new g0(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const s=e*9-1,o=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(jc(6/o),16),Kv),a=Math.min(2*r,qf),l=2/a,c=2/r,u=Math.max(Math.sqrt(Math.max(o*o-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Va(r,!1,!1),i.texture.minFilter=_n);const d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=t1());const p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(d.width/a),p.sourceSize.value=a,p.radius.value=r>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===ns||t.mapping===Es?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(jc(s),qf),Jv);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Va(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function t1(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Xt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},pi={basic:{uniforms:Pn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Pn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Pn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Pn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Pn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Pn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Pn([Xt.points,Xt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Pn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Pn([Xt.common,Xt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Pn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Pn([Xt.sprite,Xt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:Pn([Xt.common,Xt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:Pn([Xt.lights,Xt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};pi.physical={uniforms:Pn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const zo={r:0,b:0,g:0},e1=new De,_0=new de;_0.set(-1,0,0,0,1,0,0,0,1);function n1(n,t,e,i,s,o){const r=new Wt(0);let a=s===!0?0:1,l,c,u=null,d=0,p=null,f=new WeakMap,g=null;function v(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){const M=b.mapping;(M===ns||M===Es||M===va||M===Ma)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){const b=w.background;let M=f.get(w);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},f.set(w,M));const S=w.backgroundBlurriness;if(M.texture!==b||M.version!==b.pmremVersion||M.blurriness!==S){const R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Qv(n)),M.renderTarget=g.fromTexture(b,S,M.renderTarget),M.texture!==b&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),b.addEventListener("dispose",M.onTextureDispose),M.texture=b),M.version=b.pmremVersion,M.blurriness=S}return M.renderTarget.texture}function h(w){let b=!1;const M=v(w);M===null?x(r,a):M&&M.isColor&&(x(M,1),b=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,b){const M=v(b);M&&M.isCubeTexture?(c===void 0&&(c=new B(new Vi(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:lr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_0),c.material.toneMapped=Se.getTransfer(M.colorSpace)!==Le,(u!==M||d!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new B(new Ke(2,2),new Si({name:"BackgroundMaterial",uniforms:lr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Se.getTransfer(M.colorSpace)!==Le,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function x(w,b){w.getRGB(zo,f0(n)),e.buffers.color.setClear(zo.r,zo.g,zo.b,b,o)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return r},setClearColor:function(w,b=1){r.set(w),a=b,x(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,x(r,a)},render:h,addToRenderList:_,dispose:y}}function i1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let o=s,r=!1;function a(I,z,N,X,q){let tt=!1;const Q=d(I,X,N,z);o!==Q&&(o=Q,c(o.object)),tt=f(I,X,N,q),tt&&g(I,X,N,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(tt||r)&&(r=!1,y(I,z,N,X),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function d(I,z,N,X){const q=X.wireframe===!0;let tt=i[z.id];tt===void 0&&(tt={},i[z.id]=tt);const Q=I.isInstancedMesh===!0?I.id:0;let _t=tt[Q];_t===void 0&&(_t={},tt[Q]=_t);let st=_t[N.id];st===void 0&&(st={},_t[N.id]=st);let mt=st[q];return mt===void 0&&(mt=p(l()),st[q]=mt),mt}function p(I){const z=[],N=[],X=[];for(let q=0;q<e;q++)z[q]=0,N[q]=0,X[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:X,object:I,attributes:{},index:null}}function f(I,z,N,X){const q=o.attributes,tt=z.attributes;let Q=0;const _t=N.getAttributes();for(const st in _t)if(_t[st].location>=0){const ct=q[st];let yt=tt[st];if(yt===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(yt=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(yt=I.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;Q++}return o.attributesNum!==Q||o.index!==X}function g(I,z,N,X){const q={},tt=z.attributes;let Q=0;const _t=N.getAttributes();for(const st in _t)if(_t[st].location>=0){let ct=tt[st];ct===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(ct=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(ct=I.instanceColor));const yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),q[st]=yt,Q++}o.attributes=q,o.attributesNum=Q,o.index=X}function v(){const I=o.newAttributes;for(let z=0,N=I.length;z<N;z++)I[z]=0}function m(I){h(I,0)}function h(I,z){const N=o.newAttributes,X=o.enabledAttributes,q=o.attributeDivisors;N[I]=1,X[I]===0&&(n.enableVertexAttribArray(I),X[I]=1),q[I]!==z&&(n.vertexAttribDivisor(I,z),q[I]=z)}function _(){const I=o.newAttributes,z=o.enabledAttributes;for(let N=0,X=z.length;N<X;N++)z[N]!==I[N]&&(n.disableVertexAttribArray(N),z[N]=0)}function x(I,z,N,X,q,tt,Q){Q===!0?n.vertexAttribIPointer(I,z,N,q,tt):n.vertexAttribPointer(I,z,N,X,q,tt)}function y(I,z,N,X){v();const q=X.attributes,tt=N.getAttributes(),Q=z.defaultAttributeValues;for(const _t in tt){const st=tt[_t];if(st.location>=0){let mt=q[_t];if(mt===void 0&&(_t==="instanceMatrix"&&I.instanceMatrix&&(mt=I.instanceMatrix),_t==="instanceColor"&&I.instanceColor&&(mt=I.instanceColor)),mt!==void 0){const ct=mt.normalized,yt=mt.itemSize,kt=t.get(mt);if(kt===void 0)continue;const rt=kt.buffer,nt=kt.type,Et=kt.bytesPerElement,Ft=nt===n.INT||nt===n.UNSIGNED_INT||mt.gpuType===yu;if(mt.isInterleavedBufferAttribute){const bt=mt.data,Ot=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,le=mt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Gt=0;Gt<st.locationSize;Gt++)h(st.location+Gt,bt.meshPerAttribute);I.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Gt=0;Gt<st.locationSize;Gt++)m(st.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Gt=0;Gt<st.locationSize;Gt++)x(st.location+Gt,yt/st.locationSize,nt,ct,Ot*Et,(le+yt/st.locationSize*Gt)*Et,Ft)}else{if(mt.isInstancedBufferAttribute){for(let bt=0;bt<st.locationSize;bt++)h(st.location+bt,mt.meshPerAttribute);I.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let bt=0;bt<st.locationSize;bt++)m(st.location+bt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let bt=0;bt<st.locationSize;bt++)x(st.location+bt,yt/st.locationSize,nt,ct,yt*Et,yt/st.locationSize*bt*Et,Ft)}}else if(Q!==void 0){const ct=Q[_t];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(st.location,ct);break;case 3:n.vertexAttrib3fv(st.location,ct);break;case 4:n.vertexAttrib4fv(st.location,ct);break;default:n.vertexAttrib1fv(st.location,ct)}}}}_()}function w(){R();for(const I in i){const z=i[I];for(const N in z){const X=z[N];for(const q in X){const tt=X[q];for(const Q in tt)u(tt[Q].object),delete tt[Q];delete X[q]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;const z=i[I.id];for(const N in z){const X=z[N];for(const q in X){const tt=X[q];for(const Q in tt)u(tt[Q].object),delete tt[Q];delete X[q]}}delete i[I.id]}function M(I){for(const z in i){const N=i[z];for(const X in N){const q=N[X];if(q[I.id]===void 0)continue;const tt=q[I.id];for(const Q in tt)u(tt[Q].object),delete tt[Q];delete q[I.id]}}}function S(I){for(const z in i){const N=i[z],X=I.isInstancedMesh===!0?I.id:0,q=N[X];if(q!==void 0){for(const tt in q){const Q=q[tt];for(const _t in Q)u(Q[_t].object),delete Q[_t];delete q[tt]}delete N[X],Object.keys(N).length===0&&delete i[z]}}}function R(){A(),r=!0,o!==s&&(o=s,c(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function s1(n,t,e){let i;function s(l){i=l}function o(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let f=0;f<u;f++)p+=c[f];e.update(p,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function r1(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(M){return!(M!==Mi&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const S=M===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Hn&&M!==Xn&&!S&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(fe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,maxSamples:w,samples:b}}function o1(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new ei,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const f=d.length!==0||p||i!==0||s;return s=p,i=d.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,h=n.get(d);if(!s||g===null||g.length===0||o&&!m)o?u(null):c();else{const _=o?0:i,x=_*4;let y=h.clippingState||null;l.value=y,y=u(g,p,x,f);for(let w=0;w!==x;++w)y[w]=e[w];h.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,p,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const h=f+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<h)&&(m=new Float32Array(h));for(let x=0,y=f;x!==v;++x,y+=4)r.copy(d[x]).applyMatrix4(_,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const Yf=256,a1=3,l1=20,v0=256,M0=16,c1=3,u1=new L,f1=new Wt;class Wa{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new g0(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:a=u1}=o,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(f1));const m=new zu(i,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=g,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yf,jc(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===Es?this._setSize(t.image.length===0?Yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Va(t,!1,!1),i=Math.log2(t)-a1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Va(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d1(),this._integrationMaterial=h1());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/M0);for(let r=0;r<=i;r++){const a=Wa.lodToRoughness(r,i);if(r>i-c1)o.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(v0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p1());const i=this._blurMaterial,s=i.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,i)}}function d1(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${v0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h1(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:M0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function p1(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function m1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,f=!1){return p==null?null:f?r(p):o(p)}function o(p){if(p&&p.isTexture){const f=p.mapping;if(f===va||f===Ma)if(t.has(p)){const g=t.get(p).texture;return a(g,p.mapping)}else{const g=p.image;if(g&&g.height>0){const v=new Bu(g.height);return v.fromEquirectangularTexture(n,p),t.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function r(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const f=p.mapping,g=f===va||f===Ma,v=f===ns||f===Es;if(g||v){let m=e.get(p);const h=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return i===null&&(i=new Wa(n)),m=g?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{const _=p.image;return g&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Wa(n)),m=g?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function a(p,f){return f===va?p.mapping=ns:f===Ma&&(p.mapping=Es),p}function l(p){let f=0;const g=6;for(let v=0;v<g;v++)p[v]!==void 0&&f++;return f===g}function c(p){const f=p.target;f.removeEventListener("dispose",c);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(p){const f=p.target;f.removeEventListener("dispose",u);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function g1(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ki("WebGLRenderer: "+i+" extension not supported."),s}}}function _1(n,t,e,i){const s={},o=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],r.unregister(g);const v=o.get(g);v&&(t.remove(v),o.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function u(g){const v=g.attributes;for(const m in v)t.update(v[m],n.ARRAY_BUFFER)}function d(g){const v=g.index,m=g.attributes.position;let h=0;if(m===void 0)return;const _=v!==null?v.count:m.count-1,x=m.count>=65535?Lu:Cu,y=new x(Math.ceil(_/3)*6,1),w=y.array;if(v!==null){const M=v.array;h=v.version;for(let S=0,R=0;S<_;S+=3){const A=M[S+0],I=M[S+1],z=M[S+2];w[R++]=A,w[R++]=I,w[R++]=I,w[R++]=z,w[R++]=z,w[R++]=A}}else{h=m.version;for(let M=0,S=0;M<_;M+=3){const R=M+0,A=M+1,I=M+2;w[S++]=R,w[S++]=A,w[S++]=A,w[S++]=I,w[S++]=I,w[S++]=R}}y.version=h;const b=o.get(g);b&&t.remove(b),o.set(g,y)}function p(g){const v=o.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&d(g)}else d(g);return o.get(g)}function f(){for(const g in s){const v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:p,dispose:f}}function v1(n,t,e){let i;function s(d){i=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,p){n.drawElements(i,p,o,d*r),e.update(p,i,1)}function c(d,p,f){f!==0&&(n.drawElementsInstanced(i,p,o,d*r,f),e.update(p,i,f))}function u(d,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,d,0,f);let v=0;for(let m=0;m<f;m++)v+=p[m];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function M1(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:Ee("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function x1(n,t,e){const i=new WeakMap,s=new Ie;function o(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let p=i.get(a);if(p===void 0||p.count!==d){let R=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const b=new Float32Array(y*w*4*d),M=new Zh(b,y,w,d);M.type=Xn,M.needsUpdate=!0;const S=x*4;for(let A=0;A<d;A++){const I=m[A],z=h[A],N=_[A],X=y*w*4*A;for(let q=0;q<I.count;q++){const tt=q*S;f===!0&&(s.fromBufferAttribute(I,q),b[X+tt+0]=s.x,b[X+tt+1]=s.y,b[X+tt+2]=s.z,b[X+tt+3]=0),g===!0&&(s.fromBufferAttribute(z,q),b[X+tt+4]=s.x,b[X+tt+5]=s.y,b[X+tt+6]=s.z,b[X+tt+7]=0),v===!0&&(s.fromBufferAttribute(N,q),b[X+tt+8]=s.x,b[X+tt+9]=s.y,b[X+tt+10]=s.z,b[X+tt+11]=N.itemSize===4?s.w:1)}}p={count:d,texture:M,size:new Pt(y,w)},i.set(a,p),a.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:o}}function b1(n,t,e,i,s){let o=new WeakMap;function r(c){const u=s.render.frame,d=c.geometry,p=t.get(c,d);if(o.get(p)!==u&&(t.update(p),o.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;o.get(f)!==u&&(f.update(),o.set(f,u))}return p}function a(){o=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:a}}const y1={[Rh]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Nh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function S1(n,t,e,i,s,o){const r=new xi(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Ge;u.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new me([0,2,0,0,2,0],2));const d=new ag({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new B(u,d),f=new Fu(-1,1,1,-1,0,1);let g=null,v=null,m=!1,h,_=null,x=[],y=!1,w=performance.now();this.setSize=function(b,M){r.setSize(b,M),a!==null&&a.setSize(b,M),l!==null&&l.setSize(b,M);for(let S=0;S<x.length;S++){const R=x[S];R.setSize&&R.setSize(b,M)}},this.setEffects=function(b){x=b,y=x.length>0&&x[0].isRenderPass===!0;const M=r.width,S=r.height;x.length>0&&a===null&&(a=new xi(M,S,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new xi(M,S,{type:yi,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&x.some(A=>A.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&c===null&&(c=new or(M,S),o===!0&&(c.format=Ni,c.type=rr)),r.dispose(),r.depthTexture=R?c:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let A=0;A<x.length;A++){const I=x[A];I.setSize&&I.setSize(M,S),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,M){if(m||b.toneMapping===zi&&x.length===0)return!1;if(_=M,M!==null){const S=M.width,R=M.height;(r.width!==S||r.height!==R)&&this.setSize(S,R)}return y===!1&&b.setRenderTarget(r),h=b.toneMapping,b.toneMapping=zi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=h,m=!0;const M=performance.now(),S=(M-w)/1e3;w=M;let R=r,A=a;for(let I=0;I<x.length;I++){const z=x[I];z.enabled!==!1&&(z.render(b,A,R,S),z.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,d.defines={},Se.getTransfer(g)===Le&&(d.defines.SRGB_TRANSFER="");const I=y1[v];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(_),b.render(p,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}const x0=new mn,b0=new or(1,1),y0=new e0(1),S0=new Zh,w0=new rm,E0=new t0,Zf=[],jf=[],Kf=new Float32Array(16),Jf=new Float32Array(9),Qf=new Float32Array(4);function pr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=Zf[s];if(o===void 0&&(o=new Float32Array(s),Zf[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nl(n,t){let e=jf[t];e===void 0&&(e=new Int32Array(t),jf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function w1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function E1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),cn(e,t)}}function T1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),cn(e,t)}}function A1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),cn(e,t)}}function R1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),cn(e,i)}}function P1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;Jf.set(i),n.uniformMatrix3fv(this.addr,!1,Jf),cn(e,i)}}function C1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;Kf.set(i),n.uniformMatrix4fv(this.addr,!1,Kf),cn(e,i)}}function L1(n,t){const e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function I1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),cn(e,t)}}function D1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),cn(e,t)}}function N1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),cn(e,t)}}function U1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function O1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),cn(e,t)}}function k1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),cn(e,t)}}function F1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),cn(e,t)}}function il(n){return n.version===0&&(n.compareFunction=Wh,n.needsUpdate=!0),n}function z1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?o=il(b0):o=x0,e.setTexture2D(t||o,s)}function B1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||w0,s)}function H1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=il(y0):o=E0,e.setTextureCube(t||o,s)}function G1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||S0,s)}function V1(n){switch(n){case 5126:return w1;case 35664:return E1;case 35665:return T1;case 35666:return A1;case 35674:return R1;case 35675:return P1;case 35676:return C1;case 5124:case 35670:return L1;case 35667:case 35671:return I1;case 35668:case 35672:return D1;case 35669:case 35673:return N1;case 5125:return U1;case 36294:return O1;case 36295:return k1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return G1}}function W1(n,t){n.uniform1fv(this.addr,t)}function $1(n,t){const e=pr(t,this.size,2);n.uniform2fv(this.addr,e)}function X1(n,t){const e=pr(t,this.size,3);n.uniform3fv(this.addr,e)}function q1(n,t){const e=pr(t,this.size,4);n.uniform4fv(this.addr,e)}function Y1(n,t){const e=pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Z1(n,t){const e=pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function j1(n,t){const e=pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function K1(n,t){n.uniform1iv(this.addr,t)}function J1(n,t){n.uniform2iv(this.addr,t)}function Q1(n,t){n.uniform3iv(this.addr,t)}function tM(n,t){n.uniform4iv(this.addr,t)}function eM(n,t){n.uniform1uiv(this.addr,t)}function nM(n,t){n.uniform2uiv(this.addr,t)}function iM(n,t){n.uniform3uiv(this.addr,t)}function sM(n,t){n.uniform4uiv(this.addr,t)}function rM(n,t,e){const i=this.cache,s=t.length,o=nl(e,s);ln(i,o)||(n.uniform1iv(this.addr,o),cn(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=il(b0):r=x0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function oM(n,t,e){const i=this.cache,s=t.length,o=nl(e,s);ln(i,o)||(n.uniform1iv(this.addr,o),cn(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||w0,o[r])}function aM(n,t,e){const i=this.cache,s=t.length,o=nl(e,s);ln(i,o)||(n.uniform1iv(this.addr,o),cn(i,o));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=il(y0):r=E0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||r,o[a])}function lM(n,t,e){const i=this.cache,s=t.length,o=nl(e,s);ln(i,o)||(n.uniform1iv(this.addr,o),cn(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||S0,o[r])}function cM(n){switch(n){case 5126:return W1;case 35664:return $1;case 35665:return X1;case 35666:return q1;case 35674:return Y1;case 35675:return Z1;case 35676:return j1;case 5124:case 35670:return K1;case 35667:case 35671:return J1;case 35668:case 35672:return Q1;case 35669:case 35673:return tM;case 5125:return eM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return lM}}class uM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=V1(e.type)}}class fM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cM(e.type)}}class dM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],i)}}}const kl=/(\w+)(\])?(\[|\.)?/g;function td(n,t){n.seq.push(t),n.map[t.id]=t}function hM(n,t,e){const i=n.name,s=i.length;for(kl.lastIndex=0;;){const o=kl.exec(i),r=kl.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){td(e,c===void 0?new uM(a,n,t):new fM(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new dM(a),td(e,d)),e=d}}}class Ea{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);hM(a,l,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function ed(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const pM=37297;let mM=0;function gM(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const nd=new de;function _M(n){Se._getMatrix(nd,Se.workingColorSpace,n);const t=`mat3( ${nd.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case Fa:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function id(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+gM(n.getShaderSource(t),a)}else return o}function vM(n,t){const e=_M(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const MM={[Rh]:"Linear",[Ph]:"Reinhard",[Ch]:"Cineon",[Lh]:"ACESFilmic",[Dh]:"AgX",[Nh]:"Neutral",[Ih]:"Custom"};function xM(n,t){const e=MM[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Bo=new L;function bM(){Se.getLuminanceCoefficients(Bo);const n=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function SM(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function wM(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Ur(n){return n!==""}function sd(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const EM=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(n){return n.replace(EM,TM)}function TM(n,t){const e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tu(e)}const AM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(n){return n.replace(AM,RM)}function RM(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function ad(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const PM={[_a]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function CM(n){return PM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const LM={[Es]:"ENVMAP_MODE_REFRACTION"};function IM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":LM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const DM={[Ah]:"ENVMAP_BLENDING_MULTIPLY",[Fp]:"ENVMAP_BLENDING_MIX",[zp]:"ENVMAP_BLENDING_ADD"};function NM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":DM[n.combine]||"ENVMAP_BLENDING_NONE"}function UM(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=CM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=IM(e),d=NM(e),p=yM(e),f=SM(o),g=s.createProgram();let v,m,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ur).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ur).join(`
`),m.length>0&&(m+=`
`)):(v=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),m=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?ge.tonemapping_pars_fragment:"",e.toneMapping!==zi?xM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,vM("linearToOutputTexel",e.outputColorSpace),bM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),r=tu(r),r=sd(r,e),r=rd(r,e),a=tu(a),a=sd(a,e),a=rd(a,e),r=od(r),a=od(a),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=h+v+r,x=h+m+a,y=ed(s,s.VERTEX_SHADER,_),w=ed(s,s.FRAGMENT_SHADER,x);s.attachShader(g,y),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(A){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(w)||"",X=I.trim(),q=z.trim(),tt=N.trim();let Q=!0,_t=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,w);else{const st=id(s,y,"vertex"),mt=id(s,w,"fragment");Ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+X+`
`+st+`
`+mt)}else X!==""?fe("WebGLProgram: Program Info Log:",X):(q===""||tt==="")&&(_t=!1);_t&&(A.diagnostics={runnable:Q,programLog:X,vertexShader:{log:q,prefix:v},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(y),s.deleteShader(w),M=new Ea(s,g),S=wM(s,g)}let M;this.getUniforms=function(){return M===void 0&&b(this),M};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,pM)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}let OM=0;class kM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new FM(t),e.set(t,i)),i}}class FM{constructor(t){this.id=OM++,this.code=t,this.usedTimes=0}}function zM(n){return n===As||n===Ua||n===Oa}function BM(n,t,e,i,s,o){const r=new jh,a=new kM,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,S,R,A,I,z){const N=A.fog,X=I.geometry,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,tt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Q=t.get(M.envMap||q,tt),_t=p[M.type];let st=i.precision;M.precision!==null&&(st=i.getMaxPrecision(M.precision),st!==M.precision&&fe("WebGLProgram.getParameters:",M.precision,"not supported, using",st,"instead."));const mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ct=mt!==void 0?mt.length:0;let yt=0;X.morphAttributes.position!==void 0&&(yt=1),X.morphAttributes.normal!==void 0&&(yt=2),X.morphAttributes.color!==void 0&&(yt=3);let kt,rt,nt,Et;if(_t){const Dt=pi[_t];kt=Dt.vertexShader,rt=Dt.fragmentShader}else{kt=M.vertexShader,rt=M.fragmentShader;const Dt=a.getVertexShaderStage(M),re=a.getFragmentShaderStage(M);a.update(M,Dt,re),nt=Dt.id,Et=re.id}const Ft=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),Ot=I.isInstancedMesh===!0,le=I.isBatchedMesh===!0,Gt=!!M.map,Qt=!!M.matcap,O=!!Q,U=O&&Q.isPMREMTexture===!0,$=!!M.aoMap,K=!!M.lightMap,xt=!!M.bumpMap&&M.wireframe===!1,V=!!M.normalMap,J=!!M.displacementMap,Mt=!!M.emissiveMap,Ct=!!M.metalnessMap,Rt=!!M.roughnessMap,Vt=M.anisotropy>0,F=M.clearcoat>0,Nt=M.diffuseRoughness>0,zt=M.dispersion>0,Y=M.retroreflectivity>0,D=M.iridescence>0,it=M.sheen>0,dt=M.transmission>0,pt=Vt&&!!M.anisotropyMap,T=F&&!!M.clearcoatMap,E=F&&!!M.clearcoatNormalMap,H=F&&!!M.clearcoatRoughnessMap,vt=Nt&&!!M.diffuseRoughnessMap,ht=D&&!!M.iridescenceMap,wt=D&&!!M.iridescenceThicknessMap,St=it&&!!M.sheenColorMap,ot=it&&!!M.sheenRoughnessMap,lt=!!M.specularMap,It=!!M.specularColorMap,Zt=!!M.specularIntensityMap,P=dt&&!!M.transmissionMap,k=dt&&!!M.thicknessMap,W=!!M.gradientMap,j=!!M.alphaMap,G=M.alphaTest>0,et=!!M.alphaHash,At=!!M.extensions;let ut=zi;M.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ut=n.toneMapping);const $t=U?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Ut={shaderID:_t,shaderType:M.type,shaderName:M.name,vertexShader:kt,fragmentShader:rt,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:st,batching:le,batchingColor:le&&I._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&I.instanceColor!==null,instancingMorph:Ot&&I.morphTexture!==null,outputColorSpace:Ft===null?n.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Gt,matcap:Qt,envMap:O,envMapMode:O&&Q.mapping,envMapPMREM:U,envMapMaxLod:U?$t.length-1:null,envMapSize:U?$t[0].width:null,aoMap:$,lightMap:K,bumpMap:xt,normalMap:V,displacementMap:J,emissiveMap:Mt,normalMapObjectSpace:V&&M.normalMapType===Gp,normalMapTangentSpace:V&&M.normalMapType===Yc,packedNormalMap:V&&M.normalMapType===Yc&&zM(M.normalMap.format),metalnessMap:Ct,roughnessMap:Rt,anisotropy:Vt,anisotropyMap:pt,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Nt,diffuseRoughnessMap:vt,dispersion:zt,retroreflection:Y,iridescence:D,iridescenceMap:ht,iridescenceThicknessMap:wt,sheen:it,sheenColorMap:St,sheenRoughnessMap:ot,specularMap:lt,specularColorMap:It,specularIntensityMap:Zt,transmission:dt,transmissionMap:P,thicknessMap:k,gradientMap:W,opaque:M.transparent===!1&&M.blending===Fr&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:G,alphaHash:et,combine:M.combine,mapUv:Gt&&f(M.map.channel),aoMapUv:$&&f(M.aoMap.channel),lightMapUv:K&&f(M.lightMap.channel),bumpMapUv:xt&&f(M.bumpMap.channel),normalMapUv:V&&f(M.normalMap.channel),displacementMapUv:J&&f(M.displacementMap.channel),emissiveMapUv:Mt&&f(M.emissiveMap.channel),metalnessMapUv:Ct&&f(M.metalnessMap.channel),roughnessMapUv:Rt&&f(M.roughnessMap.channel),anisotropyMapUv:pt&&f(M.anisotropyMap.channel),clearcoatMapUv:T&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:ot&&f(M.sheenRoughnessMap.channel),specularMapUv:lt&&f(M.specularMap.channel),specularColorMapUv:It&&f(M.specularColorMap.channel),specularIntensityMapUv:Zt&&f(M.specularIntensityMap.channel),transmissionMapUv:P&&f(M.transmissionMap.channel),thicknessMapUv:k&&f(M.thicknessMap.channel),alphaMapUv:j&&f(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(V||Vt),vertexNormals:!!X.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!X.attributes.uv&&(Gt||j),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||X.attributes.normal===void 0&&V===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Gt&&M.map.isVideoTexture===!0&&Se.getTransfer(M.map.colorSpace)===Le,decodeVideoTextureEmissive:Mt&&M.emissiveMap.isVideoTexture===!0&&Se.getTransfer(M.emissiveMap.colorSpace)===Le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===tn,flipSided:M.side===Tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:At&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&M.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function v(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(m(S,M),h(S,M)),S.push(M.customProgramCacheKey),S.join()}function m(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapPMREM),M.push(S.envMapMaxLod),M.push(S.envMapSize),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.diffuseRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.numSunLights),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numSunLightShadows),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbeGrids),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function h(M,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function _(M){const S=p[M.type];let R;if(S){const A=pi[S];R=sg.clone(A.uniforms)}else R=M.uniforms;return R}function x(M,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new UM(n,S,M,s),c.push(R),u.set(S,R)),R}function y(M){if(--M.usedTimes===0){const S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),u.delete(M.cacheKey),M.destroy()}}function w(M){a.remove(M)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:x,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function HM(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function GM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ld(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cd(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,g,v,m,h){let _=n[t];return _===void 0?(_={id:p.id,object:p,geometry:f,material:g,materialVariant:r(p),groupOrder:v,renderOrder:p.renderOrder,z:m,group:h},n[t]=_):(_.id=p.id,_.object=p,_.geometry=f,_.material=g,_.materialVariant=r(p),_.groupOrder=v,_.renderOrder=p.renderOrder,_.z=m,_.group=h),t++,_}function l(p,f,g,v,m,h,_){_.reversedDepth===!0&&(m=-m);const x=a(p,f,g,v,m,h);g.transmission>0?i.push(x):g.transparent===!0?s.push(x):e.push(x)}function c(p,f,g,v,m,h){const _=a(p,f,g,v,m,h);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function u(p,f){e.length>1&&e.sort(p||GM),i.length>1&&i.sort(f||ld),s.length>1&&s.sort(f||ld)}function d(){for(let p=t,f=n.length;p<f;p++){const g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:c,finish:d,sort:u}}function VM(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new cd,n.set(i,[r])):s>=o.length?(r=new cd,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function WM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Wt};break;case"SpotLight":e={position:new L,direction:new L,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function $M(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let XM=0;function qM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function YM(n){const t=new WM,e=$M(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,o=new De,r=new De;function a(c){let u=0,d=0,p=0,f=0,g=0,v=0,m=0,h=0,_=0,x=0,y=0,w=0,b=0,M=0,S=0,R=0;c.sort(qM);for(let I=0,z=c.length;I<z;I++){const N=c[I],X=N.color,q=N.intensity,tt=N.distance;let Q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===As?Q=N.shadow.map.texture:Q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=X.r*q,d+=X.g*q,p+=X.b*q;else if(N.isSunLight){const _t=t.get(N);if(_t.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const st=N.shadow,mt=e.get(N);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[g]=mt,i.sunShadowMap[g]=Q;const ct=st.getViewportCount();for(let yt=0;yt<ct;yt++)i.sunShadowMatrix[v+yt]=st.getMatrix(yt),i.sunShadowCascade[v+yt]=st._cascadeData[yt];v+=ct,g++}i.sun[f]=_t,f++}else if(N.isDirectionalLight){const _t=t.get(N);if(_t.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const st=N.shadow,mt=e.get(N);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,i.directionalShadow[m]=mt,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=N.shadow.matrix,w++}i.directional[m]=_t,m++}else if(N.isSpotLight){const _t=t.get(N);_t.position.setFromMatrixPosition(N.matrixWorld),_t.color.copy(X).multiplyScalar(q),_t.distance=tt,_t.coneCos=Math.cos(N.angle),_t.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),_t.decay=N.decay,i.spot[_]=_t;const st=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,st.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[_]=st.matrix,N.castShadow){const mt=e.get(N);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,i.spotShadow[_]=mt,i.spotShadowMap[_]=Q,M++}_++}else if(N.isRectAreaLight){const _t=t.get(N);_t.color.copy(X).multiplyScalar(q),_t.halfWidth.set(N.width*.5,0,0),_t.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=_t,x++}else if(N.isPointLight){const _t=t.get(N);if(_t.color.copy(N.color).multiplyScalar(N.intensity),_t.distance=N.distance,_t.decay=N.decay,N.castShadow){const st=N.shadow,mt=e.get(N);mt.shadowIntensity=st.intensity,mt.shadowBias=st.bias,mt.shadowNormalBias=st.normalBias,mt.shadowRadius=st.radius,mt.shadowMapSize=st.mapSize,mt.shadowCameraNear=st.camera.near,mt.shadowCameraFar=st.camera.far,i.pointShadow[h]=mt,i.pointShadowMap[h]=Q,i.pointShadowMatrix[h]=N.shadow.matrix,b++}i.point[h]=_t,h++}else if(N.isHemisphereLight){const _t=t.get(N);_t.skyColor.copy(N.color).multiplyScalar(q),_t.groundColor.copy(N.groundColor).multiplyScalar(q),i.hemi[y]=_t,y++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;const A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==h||A.spotLength!==_||A.rectAreaLength!==x||A.hemiLength!==y||A.numSunShadows!==g||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==M||A.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=x,i.point.length=h,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=m,A.pointLength=h,A.spotLength=_,A.rectAreaLength=x,A.hemiLength=y,A.numSunShadows=g,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=M,A.numSpotMaps=S,i.version=XM++)}function l(c,u){let d=0,p=0,f=0,g=0,v=0,m=0;const h=u.matrixWorldInverse;for(let _=0,x=c.length;_<x;_++){const y=c[_];if(y.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(h),d++}else if(y.isDirectionalLight){const w=i.directional[p];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(h),p++}else if(y.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(h),g++}else if(y.isRectAreaLight){const w=i.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),r.identity(),o.copy(y.matrixWorld),o.premultiply(h),r.extractRotation(o),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),v++}else if(y.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(h),f++}else if(y.isHemisphereLight){const w=i.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(h),m++}}}return{setup:a,setupView:l,state:i}}function ud(n){const t=new YM(n),e=[],i=[],s=[];function o(d){u.camera=d,e.length=0,i.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function ZM(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new ud(n),t.set(s,[a])):o>=r.length?(a=new ud(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,JM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],QM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],fd=new De,wr=new L,Fl=new L;function tx(n,t,e){let i=new Jr;const s=new Pt,o=new Pt,r=new Ie,a=new lg,l=new cg,c={},u=e.maxTextureSize,d={[ws]:Tn,[Tn]:ws,[tn]:tn},p=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:jM,fragmentShader:KM}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ge;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new B(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let h=this.type;this.render=function(b,M,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Mp&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);const R=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),z=n.state;z.setBlending(tr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const N=h!==this.type;N&&M.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(q=>q.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,q=b.length;X<q;X++){const tt=b[X],Q=tt.shadow;if(Q===void 0){fe("WebGLShadowMap:",tt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);const _t=Q.getFrameExtents();s.multiply(_t),o.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/_t.x),s.x=o.x*_t.x,Q.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/_t.y),s.y=o.y*_t.y,Q.mapSize.y=o.y));const st=n.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=st,Q.map===null||N===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Dr){if(tt.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new xi(s.x,s.y,{format:As,type:yi,minFilter:_n,magFilter:_n,generateMipmaps:!1}),Q.map.texture.name=tt.name+".shadowMap",Q.map.depthTexture=new or(s.x,s.y,Xn),Q.map.depthTexture.name=tt.name+".shadowMapDepth",Q.map.depthTexture.format=Gi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ze,Q.map.depthTexture.magFilter=Ze}else tt.isPointLight?(Q.map=new Bu(s.x),Q.map.depthTexture=new e0(s.x,bi)):(Q.map=new xi(s.x,s.y),Q.map.depthTexture=new or(s.x,s.y,bi)),Q.map.depthTexture.name=tt.name+".shadowMap",Q.map.depthTexture.format=Gi,this.type===_a?(Q.map.depthTexture.compareFunction=st?Vh:Gh,Q.map.depthTexture.minFilter=_n,Q.map.depthTexture.magFilter=_n):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ze,Q.map.depthTexture.magFilter=Ze);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);const mt=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();tt.isPointLight!==!0&&Q.updateMatrices(tt,S);const ct=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:S.layers;for(let yt=0;yt<mt;yt++){const kt=Q.getCamera(yt);if(tt.isPointLight){const rt=Q.camera,nt=Q.matrix,Et=tt.distance||rt.far;Et!==rt.far&&(rt.far=Et,rt.updateProjectionMatrix()),wr.setFromMatrixPosition(tt.matrixWorld),rt.position.copy(wr),Fl.copy(rt.position),Fl.add(JM[yt]),rt.up.copy(QM[yt]),rt.lookAt(Fl),rt.updateMatrixWorld(),nt.makeTranslation(-wr.x,-wr.y,-wr.z),fd.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(fd,rt.coordinateSystem,rt.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)n.setRenderTarget(Q.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(Q.map),n.clear());const rt=Q.getViewport(yt);r.set(o.x*rt.x,o.y*rt.y,o.x*rt.z,o.y*rt.w),z.viewport(r)}i=Q.getFrustum(yt),y(M,S,kt,tt,ct,this.type)}Q.isPointLightShadow!==!0&&this.type===Dr&&_(Q,S),Q.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,I)};function _(b,M){const S=t.update(v);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new xi(s.x,s.y,{format:As,type:yi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(M,null,S,p,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(M,null,S,f,v,null)}function x(b,M,S,R){let A=null;const I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const z=A.uuid,N=M.uuid;let X=c[z];X===void 0&&(X={},c[z]=X);let q=X[N];q===void 0&&(q=A.clone(),X[N]=q,M.addEventListener("dispose",w)),A=q}if(A.visible=M.visible,A.wireframe=M.wireframe,R===Dr?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:d[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const z=n.properties.get(A);z.light=S}return A}function y(b,M,S,R,A,I){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Dr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const X=t.update(b),q=b.material;if(Array.isArray(q)){const tt=X.groups;for(let Q=0,_t=tt.length;Q<_t;Q++){const st=tt[Q],mt=q[st.materialIndex];if(mt&&mt.visible){const ct=x(b,mt,R,I);b.onBeforeShadow(n,b,M,S,X,ct,st),n.renderBufferDirect(S,null,X,ct,b,st),b.onAfterShadow(n,b,M,S,X,ct,st)}}}else if(q.visible){const tt=x(b,q,R,I);b.onBeforeShadow(n,b,M,S,X,tt,null),n.renderBufferDirect(S,null,X,tt,b,null),b.onAfterShadow(n,b,M,S,X,tt,null)}}const N=b.children;for(let X=0,q=N.length;X<q;X++)y(N[X],M,S,R,A,I)}function w(b){b.target.removeEventListener("dispose",w);for(const S in c){const R=c[S],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function ex(n,t){function e(){let P=!1;const k=new Ie;let W=null;const j=new Ie(0,0,0,0);return{setMask:function(G){W!==G&&!P&&(n.colorMask(G,G,G,G),W=G)},setLocked:function(G){P=G},setClear:function(G,et,At,ut,$t){$t===!0&&(G*=ut,et*=ut,At*=ut),k.set(G,et,At,ut),j.equals(k)===!1&&(n.clearColor(G,et,At,ut),j.copy(k))},reset:function(){P=!1,W=null,j.set(-1,0,0,0)}}}function i(){let P=!1,k=!1,W=null,j=null,G=null;return{setReversed:function(et){if(k!==et){const At=t.get("EXT_clip_control");et?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),k=et;const ut=G;G=null,this.setClear(ut)}},getReversed:function(){return k},setTest:function(et){et?bt(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(et){W!==et&&!P&&(n.depthMask(et),W=et)},setFunc:function(et){if(k&&(et=Jp[et]),j!==et){switch(et){case fc:n.depthFunc(n.NEVER);break;case dc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case Zr:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case _c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=et}},setLocked:function(et){P=et},setClear:function(et){G!==et&&(G=et,k&&(et=1-et),n.clearDepth(et))},reset:function(){P=!1,W=null,j=null,G=null,k=!1}}}function s(){let P=!1,k=null,W=null,j=null,G=null,et=null,At=null,ut=null,$t=null;return{setTest:function(Ut){P||(Ut?bt(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(Ut){k!==Ut&&!P&&(n.stencilMask(Ut),k=Ut)},setFunc:function(Ut,Dt,re){(W!==Ut||j!==Dt||G!==re)&&(n.stencilFunc(Ut,Dt,re),W=Ut,j=Dt,G=re)},setOp:function(Ut,Dt,re){(et!==Ut||At!==Dt||ut!==re)&&(n.stencilOp(Ut,Dt,re),et=Ut,At=Dt,ut=re)},setLocked:function(Ut){P=Ut},setClear:function(Ut){$t!==Ut&&(n.clearStencil(Ut),$t=Ut)},reset:function(){P=!1,k=null,W=null,j=null,G=null,et=null,At=null,ut=null,$t=null}}}const o=new e,r=new i,a=new s;let l={};const c=new WeakMap;let u={},d={},p={},f=new WeakMap,g=[],v=null,m=!1,h=null,_=null,x=null,y=null,w=null,b=null,M=null,S=new Wt(0,0,0),R=0,A=!1,I=null,z=null,N=null,X=null,q=null;const tt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,_t=0;const st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(st)[1]),Q=_t>=1):st.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),Q=_t>=2);let mt=null,ct={};const yt=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),rt=new Ie().fromArray(yt),nt=new Ie().fromArray(kt);function Et(P,k,W,j){const G=new Uint8Array(4),et=n.createTexture();n.bindTexture(P,et),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<W;At++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(k,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,G):n.texImage2D(k+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,G);return et}const Ft={};Ft[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),bt(n.DEPTH_TEST),r.setFunc(Zr),V(!1),J(rf),bt(n.CULL_FACE),K(tr);function bt(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Ot(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function le(P,k){return P===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===k&&p[n.READ_FRAMEBUFFER]===k?!1:(n.bindFramebuffer(n.FRAMEBUFFER,k),p[n.DRAW_FRAMEBUFFER]=k,p[n.READ_FRAMEBUFFER]=k,!0):p[P]===k?!1:(n.bindFramebuffer(P,k),p[P]=k,!0)}function Gt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),p[P]||null}function Qt(P,k){let W=g,j=!1;if(P){W=f.get(k),W===void 0&&(W=[],f.set(k,W));const G=P.textures;if(W.length!==G.length||W[0]!==n.COLOR_ATTACHMENT0){for(let et=0,At=G.length;et<At;et++)W[et]=n.COLOR_ATTACHMENT0+et;W.length=G.length,j=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,j=!0);j&&n.drawBuffers(W)}function O(P){return v!==P?(n.useProgram(P),v=P,!0):!1}const U={[Js]:n.FUNC_ADD,[bp]:n.FUNC_SUBTRACT,[yp]:n.FUNC_REVERSE_SUBTRACT};U[Sp]=n.MIN,U[wp]=n.MAX;const $={[Ep]:n.ZERO,[Tp]:n.ONE,[Ap]:n.SRC_COLOR,[Eh]:n.SRC_ALPHA,[Dp]:n.SRC_ALPHA_SATURATE,[Lp]:n.DST_COLOR,[Pp]:n.DST_ALPHA,[Rp]:n.ONE_MINUS_SRC_COLOR,[Th]:n.ONE_MINUS_SRC_ALPHA,[Ip]:n.ONE_MINUS_DST_COLOR,[Cp]:n.ONE_MINUS_DST_ALPHA,[Np]:n.CONSTANT_COLOR,[Up]:n.ONE_MINUS_CONSTANT_COLOR,[Op]:n.CONSTANT_ALPHA,[kp]:n.ONE_MINUS_CONSTANT_ALPHA};function K(P,k,W,j,G,et,At,ut,$t,Ut){if(P===tr){m===!0&&(Ot(n.BLEND),m=!1);return}if(m===!1&&(bt(n.BLEND),m=!0),P!==xp){if(P!==h||Ut!==A){if((_!==Js||w!==Js)&&(n.blendEquation(n.FUNC_ADD),_=Js,w=Js),Ut)switch(P){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case of:n.blendFunc(n.ONE,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ee("WebGLState: Invalid blending: ",P);break}else switch(P){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case of:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case af:Ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lf:Ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ee("WebGLState: Invalid blending: ",P);break}x=null,y=null,b=null,M=null,S.set(0,0,0),R=0,h=P,A=Ut}return}G=G||k,et=et||W,At=At||j,(k!==_||G!==w)&&(n.blendEquationSeparate(U[k],U[G]),_=k,w=G),(W!==x||j!==y||et!==b||At!==M)&&(n.blendFuncSeparate($[W],$[j],$[et],$[At]),x=W,y=j,b=et,M=At),(ut.equals(S)===!1||$t!==R)&&(n.blendColor(ut.r,ut.g,ut.b,$t),S.copy(ut),R=$t),h=P,A=!1}function xt(P,k){P.side===tn?Ot(n.CULL_FACE):bt(n.CULL_FACE);let W=P.side===Tn;k&&(W=!W),V(W),P.blending===Fr&&P.transparent===!1?K(tr):K(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),o.setMask(P.colorWrite);const j=P.stencilWrite;a.setTest(j),j&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ct(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function V(P){I!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),I=P)}function J(P){P!==_p?(bt(n.CULL_FACE),P!==z&&(P===rf?n.cullFace(n.BACK):P===vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),z=P}function Mt(P){P!==N&&(Q&&n.lineWidth(P),N=P)}function Ct(P,k,W){P?(bt(n.POLYGON_OFFSET_FILL),(X!==k||q!==W)&&(X=k,q=W,r.getReversed()&&(k=-k,W=-W),n.polygonOffset(k,W))):Ot(n.POLYGON_OFFSET_FILL)}function Rt(P){P?bt(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function Vt(P){P===void 0&&(P=n.TEXTURE0+tt-1),mt!==P&&(n.activeTexture(P),mt=P)}function F(P,k,W){W===void 0&&(mt===null?W=n.TEXTURE0+tt-1:W=mt);let j=ct[W];j===void 0&&(j={type:void 0,texture:void 0},ct[W]=j),(j.type!==P||j.texture!==k)&&(mt!==W&&(n.activeTexture(W),mt=W),n.bindTexture(P,k||Ft[P]),j.type=P,j.texture=k)}function Nt(){const P=ct[mt];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(P){Ee("WebGLState:",P)}}function Y(){try{n.compressedTexImage3D(...arguments)}catch(P){Ee("WebGLState:",P)}}function D(){try{n.texSubImage2D(...arguments)}catch(P){Ee("WebGLState:",P)}}function it(){try{n.texSubImage3D(...arguments)}catch(P){Ee("WebGLState:",P)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ee("WebGLState:",P)}}function pt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ee("WebGLState:",P)}}function T(){try{n.texStorage2D(...arguments)}catch(P){Ee("WebGLState:",P)}}function E(){try{n.texStorage3D(...arguments)}catch(P){Ee("WebGLState:",P)}}function H(){try{n.texImage2D(...arguments)}catch(P){Ee("WebGLState:",P)}}function vt(){try{n.texImage3D(...arguments)}catch(P){Ee("WebGLState:",P)}}function ht(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function wt(P,k){d[P]!==k&&(n.pixelStorei(P,k),d[P]=k)}function St(P){rt.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),rt.copy(P))}function ot(P){nt.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),nt.copy(P))}function lt(P,k){let W=c.get(k);W===void 0&&(W=new WeakMap,c.set(k,W));let j=W.get(P);j===void 0&&(j=n.getUniformBlockIndex(k,P.name),n.uniformBlockBinding(k,j,j),W.set(P,j))}function It(P,k,W){const G=c.get(k).get(P);l[G]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,G,W),l[G]=W)}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},mt=null,ct={},p={},l={},f=new WeakMap,g=[],v=null,m=!1,h=null,_=null,x=null,y=null,w=null,b=null,M=null,S=new Wt(0,0,0),R=0,A=!1,I=null,z=null,N=null,X=null,q=null,rt.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:bt,disable:Ot,bindFramebuffer:le,getBoundFramebuffer:Gt,drawBuffers:Qt,useProgram:O,setBlending:K,setMaterial:xt,setFlipSided:V,setCullFace:J,setLineWidth:Mt,setPolygonOffset:Ct,setScissorTest:Rt,activeTexture:Vt,bindTexture:F,unbindTexture:Nt,compressedTexImage2D:zt,compressedTexImage3D:Y,texImage2D:H,texImage3D:vt,pixelStorei:wt,getParameter:ht,updateUBOMapping:lt,uniformBlockBinding:It,texStorage2D:T,texStorage3D:E,texSubImage2D:D,texSubImage3D:it,compressedTexSubImage2D:dt,compressedTexSubImage3D:pt,scissor:St,viewport:ot,reset:Zt}}function nx(n,t,e,i,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,u=new WeakMap,d=new Set;let p;const f=new WeakMap,g=new Set,v=new FinalizationRegistry(T=>g.delete(T));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(T,E){return m?new OffscreenCanvas(T,E):za("canvas")}function _(T,E,H){let vt=1;const ht=pt(T);if((ht.width>H||ht.height>H)&&(vt=H/Math.max(ht.width,ht.height)),vt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const wt=Math.floor(vt*ht.width),St=Math.floor(vt*ht.height);p===void 0&&(p=h(wt,St));const ot=E?h(wt,St):p;return ot.width=wt,ot.height=St,ot.getContext("2d").drawImage(T,0,0,wt,St),fe("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+wt+"x"+St+")."),ot}else return"data"in T&&fe("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),T;return T}function x(T){return T.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function y(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,E,H,vt,ht,wt=!1){if(T!==null){if(n[T]!==void 0)return n[T];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let St;vt&&(St=t.get("EXT_texture_norm16"),St||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=E;if(E===n.RED&&(H===n.FLOAT&&(ot=n.R32F),H===n.HALF_FLOAT&&(ot=n.R16F),H===n.UNSIGNED_BYTE&&(ot=n.R8),H===n.UNSIGNED_SHORT&&St&&(ot=St.R16_EXT),H===n.SHORT&&St&&(ot=St.R16_SNORM_EXT)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(ot=n.R8UI),H===n.UNSIGNED_SHORT&&(ot=n.R16UI),H===n.UNSIGNED_INT&&(ot=n.R32UI),H===n.BYTE&&(ot=n.R8I),H===n.SHORT&&(ot=n.R16I),H===n.INT&&(ot=n.R32I)),E===n.RG&&(H===n.FLOAT&&(ot=n.RG32F),H===n.HALF_FLOAT&&(ot=n.RG16F),H===n.UNSIGNED_BYTE&&(ot=n.RG8),H===n.UNSIGNED_SHORT&&St&&(ot=St.RG16_EXT),H===n.SHORT&&St&&(ot=St.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(ot=n.RG8UI),H===n.UNSIGNED_SHORT&&(ot=n.RG16UI),H===n.UNSIGNED_INT&&(ot=n.RG32UI),H===n.BYTE&&(ot=n.RG8I),H===n.SHORT&&(ot=n.RG16I),H===n.INT&&(ot=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),H===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),H===n.UNSIGNED_INT&&(ot=n.RGB32UI),H===n.BYTE&&(ot=n.RGB8I),H===n.SHORT&&(ot=n.RGB16I),H===n.INT&&(ot=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),H===n.UNSIGNED_INT&&(ot=n.RGBA32UI),H===n.BYTE&&(ot=n.RGBA8I),H===n.SHORT&&(ot=n.RGBA16I),H===n.INT&&(ot=n.RGBA32I)),E===n.RGB&&(H===n.UNSIGNED_SHORT&&St&&(ot=St.RGB16_EXT),H===n.SHORT&&St&&(ot=St.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),E===n.RGBA){const lt=wt?Fa:Se.getTransfer(ht);H===n.FLOAT&&(ot=n.RGBA32F),H===n.HALF_FLOAT&&(ot=n.RGBA16F),H===n.UNSIGNED_BYTE&&(ot=lt===Le?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&St&&(ot=St.RGBA16_EXT),H===n.SHORT&&St&&(ot=St.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function M(T,E){let H;return T?E===null||E===bi||E===rr?H=n.DEPTH24_STENCIL8:E===Xn?H=n.DEPTH32F_STENCIL8:E===jr&&(H=n.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===bi||E===rr?H=n.DEPTH_COMPONENT24:E===Xn?H=n.DEPTH_COMPONENT32F:E===jr&&(H=n.DEPTH_COMPONENT16),H}function S(T,E){return x(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ze&&T.minFilter!==_n?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function R(T){const E=new WeakRef(T);i.get(T).__ref=E,g.add(E),v.register(T,E,E)}function A(T){const E=i.get(T).__ref;E!==void 0&&(g.delete(E),v.unregister(E))}function I(T){N(T.target)}function z(T){X(T.target)}function N(T){T.removeEventListener("dispose",I),A(T),tt(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&d.delete(T)}function X(T){T.removeEventListener("dispose",z),A(T),_t(T)}function q(){for(const T of g){const E=T.deref();E!==void 0&&(E.isRenderTarget===!0?X(E):N(E))}g.clear(),d.clear()}function tt(T){const E=i.get(T);if(E.__webglInit===void 0)return;const H=T.source,vt=f.get(H);if(vt){const ht=vt[E.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&Q(T),Object.keys(vt).length===0&&f.delete(H)}i.remove(T)}function Q(T){const E=i.get(T);n.deleteTexture(E.__webglTexture);const H=T.source,vt=f.get(H);delete vt[E.__cacheKey],r.memory.textures--}function _t(T){const E=i.get(T);E.__depthDisposeCallback&&E.__depthDisposeCallback();const H=T.depthTexture;if(H&&H.renderTarget===T&&N(H),T.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(E.__webglFramebuffer[ht]))for(let wt=0;wt<E.__webglFramebuffer[ht].length;wt++)n.deleteFramebuffer(E.__webglFramebuffer[ht][wt]);else n.deleteFramebuffer(E.__webglFramebuffer[ht]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ht])}else{if(Array.isArray(E.__webglFramebuffer))for(let ht=0;ht<E.__webglFramebuffer.length;ht++)n.deleteFramebuffer(E.__webglFramebuffer[ht]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ht=0;ht<E.__webglColorRenderbuffer.length;ht++)E.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ht]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const vt=T.textures;for(let ht=0,wt=vt.length;ht<wt;ht++){const St=i.get(vt[ht]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),r.memory.textures--),i.remove(vt[ht])}i.remove(T)}let st=0;function mt(){st=0}function ct(){return st}function yt(T){st=T}function kt(){const T=st;return T>=s.maxTextures&&fe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,T}function rt(T){const E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.mipmapsAutoUpdate),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function nt(T,E){const H=i.get(T);if(T.isVideoTexture&&it(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){const vt=T.image;if(vt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,T,E);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function Et(T,E){const H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){K(H,T,E);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function Ft(T,E){const H=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){K(H,T,E);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function bt(T,E){const H=i.get(T);if(T.version>0&&H.__version!==T.version){xt(H,T,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}const Ot={[Da]:n.REPEAT,[vi]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},le={[Ze]:n.NEAREST,[rl]:n.NEAREST_MIPMAP_NEAREST,[cf]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[Bp]:n.LINEAR_MIPMAP_NEAREST,[Ts]:n.LINEAR_MIPMAP_LINEAR},Gt={[Wp]:n.NEVER,[Wh]:n.ALWAYS,[$p]:n.LESS,[Gh]:n.LEQUAL,[Xp]:n.EQUAL,[Vh]:n.GEQUAL,[qp]:n.GREATER,[Yp]:n.NOTEQUAL};function Qt(T,E){let H=E.magFilter,vt=E.minFilter;if(E.type===Xn&&E.format!==Gi&&E.format!==Ni&&t.has("OES_texture_float_linear")===!1&&((H!==Ze||vt!==Ze&&vt!==rl)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ze,vt=vt!==Ze&&vt!==_n&&E.mipmaps.length>0?rl:Ze),n.texParameteri(T,n.TEXTURE_WRAP_S,Ot[E.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Ot[E.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Ot[E.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,le[H]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,le[vt]),E.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ze||E.minFilter!==cf&&E.minFilter!==Ts||E.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const ht=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function O(T,E){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",I),R(E));const vt=E.source;let ht=f.get(vt);ht===void 0&&(ht={},f.set(vt,ht));const wt=rt(E);if(wt!==T.__cacheKey){ht[wt]===void 0&&(ht[wt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,H=!0),ht[wt].usedTimes++;const St=ht[T.__cacheKey];St!==void 0&&(ht[T.__cacheKey].usedTimes--,St.usedTimes===0&&Q(E)),T.__cacheKey=wt,T.__webglTexture=ht[wt].texture}return H}function U(T,E,H){return Math.floor(Math.floor(T/H)/E)}function $(T,E,H,vt){const wt=T.updateRanges;if(wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,H,vt,E.data);else{wt.sort((Zt,P)=>Zt.start-P.start);let St=0;for(let Zt=1;Zt<wt.length;Zt++){const P=wt[St],k=wt[Zt],W=P.start+P.count,j=U(k.start,E.width,4),G=U(P.start,E.width,4);k.start<=W+1&&j===G&&U(k.start+k.count-1,E.width,4)===j?P.count=Math.max(P.count,k.start+k.count-P.start):(++St,wt[St]=k)}wt.length=St+1;const ot=e.getParameter(n.UNPACK_ROW_LENGTH),lt=e.getParameter(n.UNPACK_SKIP_PIXELS),It=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Zt=0,P=wt.length;Zt<P;Zt++){const k=wt[Zt],W=Math.floor(k.start/4),j=Math.ceil(k.count/4),G=W%E.width,et=Math.floor(W/E.width),At=j,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,G),e.pixelStorei(n.UNPACK_SKIP_ROWS,et),e.texSubImage2D(n.TEXTURE_2D,0,G,et,At,ut,H,vt,E.data)}T.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ot),e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function K(T,E,H){let vt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(vt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(vt=n.TEXTURE_3D);const ht=O(T,E),wt=E.source;e.bindTexture(vt,T.__webglTexture,n.TEXTURE0+H);const St=i.get(wt);if(wt.version!==St.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ut=Se.getPrimaries(Se.workingColorSpace),$t=E.colorSpace===Ui?null:Se.getPrimaries(E.colorSpace),Ut=E.colorSpace===Ui||ut===$t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let lt=_(E.image,!1,s.maxTextureSize);lt=dt(E,lt);const It=o.convert(E.format,E.colorSpace),Zt=o.convert(E.type);let P=b(E.internalFormat,It,Zt,E.normalized,E.colorSpace,E.isVideoTexture);Qt(vt,E);let k;const W=E.mipmaps,j=E.isVideoTexture!==!0,G=St.__version===void 0||ht===!0,et=wt.dataReady,At=S(E,lt);if(E.isDepthTexture)P=M(E.format===Ni,E.type),G&&(j?e.texStorage2D(n.TEXTURE_2D,1,P,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,P,lt.width,lt.height,0,It,Zt,null));else if(E.isDataTexture)if(W.length>0){j&&G&&e.texStorage2D(n.TEXTURE_2D,At,P,W[0].width,W[0].height);for(let ut=0,$t=W.length;ut<$t;ut++)k=W[ut],j?et&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,k.width,k.height,It,Zt,k.data):e.texImage2D(n.TEXTURE_2D,ut,P,k.width,k.height,0,It,Zt,k.data);E.generateMipmaps=!1}else j?(G&&e.texStorage2D(n.TEXTURE_2D,At,P,lt.width,lt.height),et&&$(E,lt,It,Zt)):e.texImage2D(n.TEXTURE_2D,0,P,lt.width,lt.height,0,It,Zt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){j&&G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,P,W[0].width,W[0].height,lt.depth);for(let ut=0,$t=W.length;ut<$t;ut++)if(k=W[ut],E.format!==Mi)if(It!==null)if(j){if(et)if(E.layerUpdates.size>0){const Ut=Wf(k.width,k.height,E.format,E.type);for(const Dt of E.layerUpdates){const re=k.data.subarray(Dt*Ut/k.data.BYTES_PER_ELEMENT,(Dt+1)*Ut/k.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,Dt,k.width,k.height,1,It,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,k.width,k.height,lt.depth,It,k.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,P,k.width,k.height,lt.depth,0,k.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,k.width,k.height,lt.depth,It,Zt,k.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,P,k.width,k.height,lt.depth,0,It,Zt,k.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{j&&G&&e.texStorage2D(n.TEXTURE_2D,At,P,W[0].width,W[0].height);for(let ut=0,$t=W.length;ut<$t;ut++)k=W[ut],E.format!==Mi?It!==null?j?et&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,k.width,k.height,It,k.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,P,k.width,k.height,0,k.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?et&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,k.width,k.height,It,Zt,k.data):e.texImage2D(n.TEXTURE_2D,ut,P,k.width,k.height,0,It,Zt,k.data)}else if(E.isDataArrayTexture)if(j){if(G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,P,lt.width,lt.height,lt.depth),et)if(E.layerUpdates.size>0){const ut=Wf(lt.width,lt.height,E.format,E.type);for(const $t of E.layerUpdates){const Ut=lt.data.subarray($t*ut/lt.data.BYTES_PER_ELEMENT,($t+1)*ut/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$t,lt.width,lt.height,1,It,Zt,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,It,Zt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,lt.width,lt.height,lt.depth,0,It,Zt,lt.data);else if(E.isData3DTexture)j?(G&&e.texStorage3D(n.TEXTURE_3D,At,P,lt.width,lt.height,lt.depth),et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,It,Zt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,P,lt.width,lt.height,lt.depth,0,It,Zt,lt.data);else if(E.isFramebufferTexture){if(G)if(j)e.texStorage2D(n.TEXTURE_2D,At,P,lt.width,lt.height);else{let ut=lt.width,$t=lt.height;for(let Ut=0;Ut<At;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,P,ut,$t,0,It,Zt,null),ut>>=1,$t>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==ut){ut.appendChild(lt),d.add(E),ut.onpaint=re=>{const xe=re.changedElements;for(const Kt of d)xe.includes(Kt.image)&&(Kt.needsUpdate=!0)},ut.requestPaint();return}let $t;try{$t=ut.getElementImageDefaultSize(lt)}catch(re){if(re.name!=="InvalidStateError")throw re;ut.requestPaint();return}const Ut=Math.ceil($t.width),Dt=Math.ceil($t.height);if(Ut===0||Dt===0)return;(G||T.__width!==Ut||T.__height!==Dt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,Dt,0,n.RGBA,n.UNSIGNED_BYTE,null),T.__width=Ut,T.__height=Dt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,lt,{width:Ut,height:Dt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(W.length>0){if(j&&G){const ut=pt(W[0]);e.texStorage2D(n.TEXTURE_2D,At,P,ut.width,ut.height)}for(let ut=0,$t=W.length;ut<$t;ut++)k=W[ut],j?et&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,It,Zt,k):e.texImage2D(n.TEXTURE_2D,ut,P,It,Zt,k);E.generateMipmaps=!1}else if(j){if(G){const ut=pt(lt);e.texStorage2D(n.TEXTURE_2D,At,P,ut.width,ut.height)}et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,Zt,lt)}else e.texImage2D(n.TEXTURE_2D,0,P,It,Zt,lt);x(E)&&E.mipmapsAutoUpdate===!0&&y(vt),St.__version=wt.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function xt(T,E,H){if(E.image.length!==6)return;const vt=O(T,E),ht=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+H);const wt=i.get(ht);if(ht.version!==wt.__version||vt===!0){e.activeTexture(n.TEXTURE0+H);const St=Se.getPrimaries(Se.workingColorSpace),ot=E.colorSpace===Ui?null:Se.getPrimaries(E.colorSpace),lt=E.colorSpace===Ui||St===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const It=E.isCompressedTexture||E.image[0].isCompressedTexture,Zt=E.image[0]&&E.image[0].isDataTexture,P=[];for(let Dt=0;Dt<6;Dt++)!It&&!Zt?P[Dt]=_(E.image[Dt],!0,s.maxCubemapSize):P[Dt]=Zt?E.image[Dt].image:E.image[Dt],P[Dt]=dt(E,P[Dt]);const k=P[0],W=o.convert(E.format,E.colorSpace),j=o.convert(E.type);let G=b(E.internalFormat,W,j,E.normalized,E.colorSpace);const et=E.isVideoTexture!==!0,At=wt.__version===void 0||vt===!0,ut=ht.dataReady;let $t=S(E,k);Qt(n.TEXTURE_CUBE_MAP,E);let Ut;if(E.isDepthTexture){if(G=M(E.format===Ni,E.type),At)if(et)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,G,k.width,k.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,G,k.width,k.height,0,W,j,null)}else if(It){et&&At&&e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,G,k.width,k.height);for(let Dt=0;Dt<6;Dt++){Ut=P[Dt].mipmaps;for(let re=0;re<Ut.length;re++){const xe=Ut[re];E.format!==Mi?W!==null?et?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re,0,0,xe.width,xe.height,W,xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re,G,xe.width,xe.height,0,xe.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re,0,0,xe.width,xe.height,W,j,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re,G,xe.width,xe.height,0,W,j,xe.data)}}}else{if(Ut=E.mipmaps,et&&At){Ut.length>0&&$t++;const Dt=pt(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,G,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Zt){et?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,P[Dt].width,P[Dt].height,W,j,P[Dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,G,P[Dt].width,P[Dt].height,0,W,j,P[Dt].data);for(let re=0;re<Ut.length;re++){const Kt=Ut[re].image[Dt].image;et?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re+1,0,0,Kt.width,Kt.height,W,j,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re+1,G,Kt.width,Kt.height,0,W,j,Kt.data)}}else{et?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,W,j,P[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,G,W,j,P[Dt]);for(let re=0;re<Ut.length;re++){const xe=Ut[re];et?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re+1,0,0,W,j,xe.image[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,re+1,G,W,j,xe.image[Dt])}}}x(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),wt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function V(T,E,H,vt,ht,wt){const St=o.convert(H.format,H.colorSpace),ot=o.convert(H.type),lt=b(H.internalFormat,St,ot,H.normalized,H.colorSpace),It=i.get(E),Zt=i.get(H);if(Zt.__renderTarget=E,!It.__hasExternalTextures){const P=Math.max(1,E.width>>wt),k=Math.max(1,E.height>>wt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,wt,lt,P,k,E.depth,0,St,ot,null):e.texImage2D(ht,wt,lt,P,k,0,St,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),D(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,ht,Zt.__webglTexture,0,Y(E)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,vt,ht,Zt.__webglTexture,wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function J(T,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,T),E.depthBuffer){const vt=E.depthTexture,ht=vt&&vt.isDepthTexture?vt.type:null,wt=M(E.stencilBuffer,ht),St=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;D(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Y(E),wt,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Y(E),wt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,wt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,T)}else{const vt=E.textures;for(let ht=0;ht<vt.length;ht++){const wt=vt[ht],St=o.convert(wt.format,wt.colorSpace),ot=o.convert(wt.type),lt=b(wt.internalFormat,St,ot,wt.normalized,wt.colorSpace);D(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Y(E),lt,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Y(E),lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,lt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(T,E,H){const vt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ht=i.get(E.depthTexture);ht.__renderTarget=E;const wt=vt?E.depthTexture.image[0]:E.depthTexture.image;(!ht.__webglTexture||wt.width!==E.width||wt.height!==E.height)&&(wt.width=E.width,wt.height=E.height,E.depthTexture.needsUpdate=!0),vt?bt(E.depthTexture,0):nt(E.depthTexture,0);const St=ht.__webglTexture,ot=Y(E),lt=vt?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,It=E.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Gi)D(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,It,lt,St,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,It,lt,St,0);else if(E.depthTexture.format===Ni)D(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,It,lt,St,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,It,lt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(T){const E=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){const vt=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),vt){const ht=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,vt.removeEventListener("dispose",ht)};vt.addEventListener("dispose",ht),E.__depthDisposeCallback=ht}E.__boundDepthTexture=vt}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let vt=0;vt<6;vt++)Mt(E.__webglFramebuffer[vt],T,vt);else T.texture.mipmaps.length>0?Mt(E.__webglFramebuffer[0],T,0):Mt(E.__webglFramebuffer,T,0);else if(H){E.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[vt]),E.__webglDepthbuffer[vt]===void 0)E.__webglDepthbuffer[vt]=n.createRenderbuffer(),J(E.__webglDepthbuffer[vt],T,!1);else{const ht=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer[vt];n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,wt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),J(E.__webglDepthbuffer,T,!1);else{const ht=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(T,E,H){const vt=i.get(T);E!==void 0&&V(vt.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ct(T)}function Vt(T){const E=T.texture,H=i.get(T),vt=i.get(E);T.addEventListener("dispose",z),R(T);const ht=T.textures,wt=T.isWebGLCubeRenderTarget===!0,St=ht.length>1;if(St||(vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture()),vt.__version=E.version,r.memory.textures++),wt){H.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(E.mipmaps.length>0){H.__webglFramebuffer[ot]=[];for(let lt=0;lt<E.mipmaps.length;lt++)H.__webglFramebuffer[ot][lt]=n.createFramebuffer()}else H.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let ot=0;ot<E.mipmaps.length;ot++)H.__webglFramebuffer[ot]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(St)for(let ot=0,lt=ht.length;ot<lt;ot++){const It=i.get(ht[ot]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),r.memory.textures++)}if(T.samples>0&&D(T)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ot=0;ot<ht.length;ot++){const lt=ht[ot];H.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ot]);const It=o.convert(lt.format,lt.colorSpace),Zt=o.convert(lt.type),P=b(lt.internalFormat,It,Zt,lt.normalized,lt.colorSpace,T.isXRRenderTarget===!0),k=Y(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,k,P,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,H.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),J(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(wt){e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),Qt(n.TEXTURE_CUBE_MAP,E);for(let ot=0;ot<6;ot++)if(E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)V(H.__webglFramebuffer[ot][lt],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,lt);else V(H.__webglFramebuffer[ot],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);x(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(St){for(let ot=0,lt=ht.length;ot<lt;ot++){const It=ht[ot],Zt=i.get(It);let P=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,Zt.__webglTexture),Qt(P,It),V(H.__webglFramebuffer,T,It,n.COLOR_ATTACHMENT0+ot,P,0),x(It)&&y(P)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ot=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,vt.__webglTexture),Qt(ot,E),E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)V(H.__webglFramebuffer[lt],T,E,n.COLOR_ATTACHMENT0,ot,lt);else V(H.__webglFramebuffer,T,E,n.COLOR_ATTACHMENT0,ot,0);x(E)?y(ot):E.mipmaps.length>0&&n.texParameteri(ot,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Ct(T)}function F(T){const E=T.textures;for(let H=0,vt=E.length;H<vt;H++){const ht=E[H];if(x(ht)&&ht.mipmapsAutoUpdate===!0){const wt=w(T),St=i.get(ht).__webglTexture;e.bindTexture(wt,St),y(wt),e.unbindTexture()}}}const Nt=[];function zt(T){if(T.samples>0){if(D(T)===!1){const E=T.textures,H=T.width,vt=T.height;let ht=n.COLOR_BUFFER_BIT;const wt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(T),ot=E.length>1;if(ot)for(let It=0;It<E.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let It=0;It<E.length;It++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[It]);const Zt=i.get(E[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,H,vt,0,0,H,vt,ht,n.NEAREST),l===!0&&(Nt.length=0,Nt.push(n.COLOR_ATTACHMENT0+It),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Nt.push(wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let It=0;It<E.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,St.__webglColorRenderbuffer[It]);const Zt=i.get(E[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){const E=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Y(T){return Math.min(s.maxSamples,T.samples)}function D(T){const E=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function it(T){const E=r.render.frame;u.get(T)!==E&&(u.set(T,E),T.update())}function dt(T,E){const H=T.colorSpace,vt=T.format,ht=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==ka&&H!==Ui&&(Se.getTransfer(H)===Le?(vt!==Mi||ht!==Hn)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ee("WebGLTextures: Unsupported texture color space:",H)),E}function pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=mt,this.getTextureUnits=ct,this.setTextureUnits=yt,this.setTexture2D=nt,this.setTexture2DArray=Et,this.setTexture3D=Ft,this.setTextureCube=bt,this.rebindTextures=Rt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=V,this.useMultisampledRTT=D,this.dispose=q}function ix(n,t){function e(i,s=Ui){let o;const r=Se.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Su)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Oh)return n.BYTE;if(i===kh)return n.SHORT;if(i===jr)return n.UNSIGNED_SHORT;if(i===yu)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===yi)return n.HALF_FLOAT;if(i===Bh)return n.ALPHA;if(i===Hh)return n.RGB;if(i===Mi)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===Eu)return n.RED;if(i===Tu)return n.RED_INTEGER;if(i===As)return n.RG;if(i===Au)return n.RG_INTEGER;if(i===Ru)return n.RGBA_INTEGER;if(i===xa||i===ba||i===ya||i===Sa)if(r===Le)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===xa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===xa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===Mc||i===xc||i===bc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===vc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yc||i===Sc||i===wc||i===Ec||i===Tc||i===Ua||i===Ac)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===yc||i===Sc)return r===Le?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===wc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ec)return o.COMPRESSED_R11_EAC;if(i===Tc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Ua)return o.COMPRESSED_RG11_EAC;if(i===Ac)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rc||i===Pc||i===Cc||i===Lc||i===Ic||i===Dc||i===Nc||i===Uc||i===Oc||i===kc||i===Fc||i===zc||i===Bc||i===Hc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Rc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ic)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Vc||i===Wc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Gc)return r===Le?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$c||i===Xc||i===Oa||i===qc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===$c)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class ox{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new n0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Si({vertexShader:sx,fragmentShader:rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new B(new Ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ax extends Cs{constructor(t,e){super();const i=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,u=null,d=null,p=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new ox,h={},_=e.getContextAttributes();let x=null,y=null;const w=[],b=[],M=new Pt;let S=null,R=null;const A=new hi;A.viewport=new Ie;const I=new hi;I.viewport=new Ie;const z=[A,I],N=new mg;let X=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let nt=w[rt];return nt===void 0&&(nt=new gl,w[rt]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(rt){let nt=w[rt];return nt===void 0&&(nt=new gl,w[rt]=nt),nt.getGripSpace()},this.getHand=function(rt){let nt=w[rt];return nt===void 0&&(nt=new gl,w[rt]=nt),nt.getHandSpace()};function tt(rt){const nt=b.indexOf(rt.inputSource);if(nt===-1)return;const Et=w[nt];Et!==void 0&&(Et.update(rt.inputSource,rt.frame,c||r),Et.dispatchEvent({type:rt.type,data:rt.inputSource}))}function Q(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",_t);for(let rt=0;rt<w.length;rt++){const nt=b[rt];nt!==null&&(b[rt]=null,w[rt].disconnect(nt))}X=null,q=null,m.reset();for(const rt in h)delete h[rt];if(t.setRenderTarget(x),f=null,p=null,d=null,s=null,y=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),R!==null){const rt=R.camera;rt.fov=R.fov,rt.zoom=R.zoom,rt.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){o=rt,i.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,i.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",_t),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ft=null,bt=null;_.depth&&(bt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=_.stencil?Ni:Gi,Ft=_.stencil?rr:bi);const Ot={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:o};d=this.getBinding(),p=d.createProjectionLayer(Ot),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new xi(p.textureWidth,p.textureHeight,{format:Mi,type:Hn,depthTexture:new or(p.textureWidth,p.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const Et={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xi(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function _t(rt){for(let nt=0;nt<rt.removed.length;nt++){const Et=rt.removed[nt],Ft=b.indexOf(Et);Ft>=0&&(b[Ft]=null,w[Ft].disconnect(Et))}for(let nt=0;nt<rt.added.length;nt++){const Et=rt.added[nt];let Ft=b.indexOf(Et);if(Ft===-1){for(let Ot=0;Ot<w.length;Ot++)if(Ot>=b.length){b.push(Et),Ft=Ot;break}else if(b[Ot]===null){b[Ot]=Et,Ft=Ot;break}if(Ft===-1)break}const bt=w[Ft];bt&&bt.connect(Et)}}function st(rt,nt){nt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(nt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let nt=rt.near,Et=rt.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),N.near=I.near=A.near=nt,N.far=I.far=A.far=Et,(X!==N.near||q!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),X=N.near,q=N.far),N.layers.mask=rt.layers.mask|6,A.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;const Ft=rt.parent,bt=N.cameras;st(N,Ft);for(let Ot=0;Ot<bt.length;Ot++)st(bt[Ot],Ft);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&rt.isPerspectiveCamera&&(R={camera:rt,fov:rt.fov,zoom:rt.zoom}),mt(rt,N,Ft)};function mt(rt,nt,Et){Et===null?rt.matrix.copy(nt.matrixWorld):(rt.matrix.copy(Et.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(nt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(nt.projectionMatrix),rt.projectionMatrixInverse.copy(nt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Zc*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(rt){l=rt,p!==null&&(p.fixedFoveation=rt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=rt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(rt){return h[rt]};let ct=null;function yt(rt,nt){if(u=nt.getViewerPose(c||r),g=nt,u!==null){const Et=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ft=!1;Et.length!==N.cameras.length&&(N.cameras.length=0,Ft=!0);for(let Gt=0;Gt<Et.length;Gt++){const Qt=Et[Gt];let O=null;if(f!==null)O=f.getViewport(Qt);else{const $=d.getViewSubImage(p,Qt);O=$.viewport,Gt===0&&(t.setRenderTargetTextures(y,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(y))}let U=z[Gt];U===void 0&&(U=new hi,U.layers.enable(Gt),U.viewport=new Ie,z[Gt]=U),U.matrix.fromArray(Qt.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(Qt.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(O.x,O.y,O.width,O.height),Gt===0&&(N.matrix.copy(U.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ft===!0&&N.cameras.push(U)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const Gt=d.getDepthInformation(Et[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,s.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let Gt=0;Gt<Et.length;Gt++){const Qt=Et[Gt].camera;if(Qt){let O=h[Qt];O||(O=new n0,h[Qt]=O);const U=d.getCameraImage(Qt);O.sourceTexture=U}}}}for(let Et=0;Et<w.length;Et++){const Ft=b[Et],bt=w[Et];Ft!==null&&bt!==void 0&&bt.update(Ft,nt,c||r)}ct&&ct(rt,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}const kt=new m0;kt.setAnimationLoop(yt),this.setAnimationLoop=function(rt){ct=rt},this.dispose=function(){}}}const lx=new De,T0=new de;T0.set(-1,0,0,0,1,0,0,0,1);function cx(n,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,f0(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,_,x,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?o(m,h):h.isMeshLambertMaterial?(o(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(o(m,h),d(m,h)):h.isMeshPhongMaterial?(o(m,h),u(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(o(m,h),p(m,h),h.isMeshPhysicalMaterial&&f(m,h,y)):h.isMeshMatcapMaterial?(o(m,h),g(m,h)):h.isMeshDepthMaterial?o(m,h):h.isMeshDistanceMaterial?(o(m,h),v(m,h)):h.isMeshNormalMaterial?o(m,h):h.isLineBasicMaterial?(r(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,_,x):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Tn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Tn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const _=t.get(h),x=_.envMap,y=_.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(T0),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function r(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,_,x){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*_,m.scale.value=x*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function f(m,h,_){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Tn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){const _=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ux(n,t,e,i){let s={},o={};function r(_,x){const y=x.program;i.uniformBlockBinding(_,y,s[_.id])}function a(_,x){let y=s[_.id];y===void 0&&(g(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));const w=x.program;i.updateUBOMapping(_,w);const b=t.render.frame;o[_.id]!==b&&(c(_),o[_.id]=b)}function l(_){const x=n.createBuffer(),y=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(_){const x=s[_.id],y=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let b=0,M=y.length;b<M;b++){const S=y[b];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)u(S[R],b,R,w);else u(S,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,x,y,w){if(p(_,x,y,w)===!0){const b=_.__offset,M=_.value;if(Array.isArray(M)){let S=0;for(let R=0;R<M.length;R++){const A=M[R],I=v(A,!0);d(A,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(M,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function d(_,x,y){typeof _=="number"||typeof _=="boolean"?x[y]=_:_.isMatrix3?(x[y]=_.elements[0],x[y+1]=_.elements[1],x[y+2]=_.elements[2],x[y+3]=0,x[y+4]=_.elements[3],x[y+5]=_.elements[4],x[y+6]=_.elements[5],x[y+7]=0,x[y+8]=_.elements[6],x[y+9]=_.elements[7],x[y+10]=_.elements[8],x[y+11]=0):ArrayBuffer.isView(_)?x.set(_.subarray(0,x.length-y),y):_.toArray(x,y)}function p(_,x,y,w){const b=_.value,M=x+"_"+y;if(Array.isArray(b)){w[M]===void 0&&(w[M]=[]);const S=w[M];let R=!1;for(let A=0;A<b.length;A++)f(b[A],S,A)===!0&&(R=!0);return R}return f(b,w,M)}function f(_,x,y){if(x[y]===void 0)return typeof _=="number"||typeof _=="boolean"?x[y]=_:ArrayBuffer.isView(_)?x[y]=_.slice():x[y]=_.clone(),!0;{const w=x[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return x[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function g(_){const x=_.uniforms;let y=0;const w=16;for(let M=0,S=x.length;M<S;M++){const R=Array.isArray(x[M])?x[M]:[x[M]];for(let A=0,I=R.length;A<I;A++){const z=R[A],N=Array.isArray(z.value)?z.value:[z.value],X=Array.isArray(x[M])||Array.isArray(z.value);let q=y;for(let Q=0,_t=N.length;Q<_t;Q++){const st=N[Q],mt=v(st,X),ct=y%w,yt=ct%mt.boundary,kt=ct+yt;y+=yt,kt!==0&&w-kt<mt.storage&&(y+=w-kt),Q===0&&(q=y),y+=mt.storage}const tt=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new tt((y-q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=q}}const b=y%w;return b>0&&(y+=w-b),_.__size=y,_.__cache={},this}function v(_,x){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",_),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){const x=_.target;x.removeEventListener("dispose",m),n.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function h(){for(const _ in s)n.deleteBuffer(s[_]);s={},o={}}return{bind:r,update:a,dispose:h}}const fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let fi=null;function dx(){return fi===null&&(fi=new Qh(fx,16,16,As,yi),fi.name="DFG_LUT",fi.minFilter=_n,fi.magFilter=_n,fi.wrapS=vi,fi.wrapT=vi,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}class hx{constructor(t={}){const{canvas:e=jp(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Hn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const v=f,m=new Set([Ru,Au,Tu]),h=new Set([Hn,bi,jr,rr,Su,wu]),_=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,b=null;const M=[],S=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,z=null,N=null,X=null,q=null;this._outputColorSpace=nn;let tt=0,Q=0,_t=null,st=-1,mt=null;const ct=new Ie,yt=new Ie;let kt=null;const rt=new Wt(0);let nt=0,Et=e.width,Ft=e.height,bt=1,Ot=null,le=null;const Gt=new Ie(0,0,Et,Ft),Qt=new Ie(0,0,Et,Ft);let O=!1;const U=new Jr,$=new Du;let K=!1,xt=!1;const V=new De,J=new L,Mt=new Ie,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function Vt(){return _t===null?bt:1}let F=i;function Nt(C,Z){return e.getContext(C,Z)}let zt,Y,D,it,dt,pt,T,E,H,vt,ht,wt,St,ot,lt,It,Zt,P,k,W,j,G,et;try{const C={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bu}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),F===null){const Z="webgl2";if(F=Nt(Z,C),F===null)throw Nt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(C){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Ee("WebGLRenderer: "+C.message),C}function At(){zt=new g1(F),zt.init(),j=new ix(F,zt),Y=new r1(F,zt,t,j),D=new ex(F,zt),Y.reversedDepthBuffer&&p&&D.buffers.depth.setReversed(!0),N=F.createFramebuffer(),X=F.createFramebuffer(),q=F.createFramebuffer(),it=new M1(F),dt=new HM,pt=new nx(F,zt,D,dt,Y,j,it),T=new m1(A),E=new _g(F),G=new i1(F,E),H=new _1(F,E,it,G),vt=new b1(F,H,E,G,it),P=new x1(F,Y,pt),lt=new o1(dt),ht=new BM(A,T,zt,Y,G,lt),wt=new cx(A,dt),St=new VM,ot=new ZM(zt),Zt=new n1(A,T,D,vt,g,l),It=new tx(A,vt,Y),et=new ux(F,it,Y,D),k=new s1(F,zt,it),W=new v1(F,zt,it),it.programs=ht.programs,A.capabilities=Y,A.extensions=zt,A.properties=dt,A.renderLists=St,A.shadowMap=It,A.state=D,A.info=it}v!==Hn&&(R=new S1(v,e.width,e.height,a,s,o));const ut=new ax(A,F);this.xr=ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=zt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=zt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(C){C===void 0||C===bt||(bt=C,this.setSize(Et,Ft,!1))},this.getSize=function(C){return C.set(Et,Ft)},this.setSize=function(C,Z,gt=!0){if(ut.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=C,Ft=Z,e.width=Math.floor(C*bt),e.height=Math.floor(Z*bt),gt===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(Et*bt,Ft*bt).floor()},this.setDrawingBufferSize=function(C,Z,gt){Et=C,Ft=Z,bt=gt,e.width=Math.floor(C*gt),e.height=Math.floor(Z*gt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(v===Hn){Ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ct)},this.getViewport=function(C){return C.copy(Gt)},this.setViewport=function(C,Z,gt,at){C.isVector4?Gt.set(C.x,C.y,C.z,C.w):Gt.set(C,Z,gt,at),D.viewport(ct.copy(Gt).multiplyScalar(Vt()).round())},this.getScissor=function(C){return C.copy(Qt)},this.setScissor=function(C,Z,gt,at){C.isVector4?Qt.set(C.x,C.y,C.z,C.w):Qt.set(C,Z,gt,at),D.scissor(yt.copy(Qt).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return O},this.setScissorTest=function(C){D.setScissorTest(O=C)},this.setOpaqueSort=function(C){Ot=C},this.setTransparentSort=function(C){le=C},this.getClearColor=function(C){return C.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,gt=!0){let at=0;if(C){let ft=!1;if(_t!==null){const Bt=_t.texture.format;ft=m.has(Bt)}if(ft){const Bt=_t.texture.type,ee=h.has(Bt),Ht=Zt.getClearColor(),jt=Zt.getClearAlpha(),ae=Ht.r,ce=Ht.g,ye=Ht.b;ee?(_[0]=ae,_[1]=ce,_[2]=ye,_[3]=jt,F.clearBufferuiv(F.COLOR,0,_)):(x[0]=ae,x[1]=ce,x[2]=ye,x[3]=jt,F.clearBufferiv(F.COLOR,0,x))}else at|=F.COLOR_BUFFER_BIT}Z&&(at|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(at|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&F.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),z=C},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),R!==null&&R.dispose(),Zt.dispose(),St.dispose(),ot.dispose(),pt.dispose(),dt.dispose(),T.dispose(),vt.dispose(),H.dispose(),G.dispose(),et.dispose(),ht.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Xe),ut.removeEventListener("sessionend",ze),qe.stop()};function $t(C){C.preventDefault(),Ba("WebGLRenderer: Context Lost."),I=!0}function Ut(){Ba("WebGLRenderer: Context Restored."),I=!1;const C=it.autoReset,Z=It.enabled,gt=It.autoUpdate,at=It.needsUpdate,ft=It.type;At(),it.autoReset=C,It.enabled=Z,It.autoUpdate=gt,It.needsUpdate=at,It.type=ft}function Dt(C){Ee("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function re(C){const Z=C.target;Z.removeEventListener("dispose",re),xe(Z)}function xe(C){Kt(C),dt.remove(C)}function Kt(C){const Z=dt.get(C).programs;Z!==void 0&&(Z.forEach(function(gt){ht.releaseProgram(gt)}),(C.isShaderMaterial||C.isNodeMaterial)&&ht.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,gt,at,ft,Bt){Z===null&&(Z=Ct);const ee=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,Ht=pp(C,Z,gt,at,ft);D.setMaterial(at,ee);let jt=gt.index,ae=1;if(at.wireframe===!0){if(jt=H.getWireframeAttribute(gt),jt===void 0)return;ae=2}const ce=gt.drawRange,ye=gt.attributes.position;let se=ce.start*ae,Me=(ce.start+ce.count)*ae;Bt!==null&&(se=Math.max(se,Bt.start*ae),Me=Math.min(Me,(Bt.start+Bt.count)*ae)),jt!==null?(se=Math.max(se,0),Me=Math.min(Me,jt.count)):ye!=null&&(se=Math.max(se,0),Me=Math.min(Me,ye.count));const Je=Me-se;if(Je<0||Je===1/0)return;G.setup(ft,at,Ht,gt,jt);let He,Ue=k;if(jt!==null&&(He=E.get(jt),Ue=W,Ue.setIndex(He)),ft.isMesh)at.wireframe===!0?(D.setLineWidth(at.wireframeLinewidth*Vt()),Ue.setMode(F.LINES)):Ue.setMode(F.TRIANGLES);else if(ft.isLine){let Mn=at.linewidth;Mn===void 0&&(Mn=1),D.setLineWidth(Mn*Vt()),ft.isLineSegments?Ue.setMode(F.LINES):ft.isLineLoop?Ue.setMode(F.LINE_LOOP):Ue.setMode(F.LINE_STRIP)}else ft.isPoints?Ue.setMode(F.POINTS):ft.isSprite&&Ue.setMode(F.TRIANGLES);if(ft.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{const Mn=ft._multiDrawStarts,ne=ft._multiDrawCounts,An=ft._multiDrawCount,Ae=jt?E.get(jt).bytesPerElement:1,us=dt.get(at).currentProgram.getUniforms();for(let xn=0;xn<An;xn++)us.setValue(F,"_gl_DrawID",xn),Ue.render(Mn[xn]/Ae,ne[xn])}else if(ft.isInstancedMesh)Ue.renderInstances(se,Je,ft.count);else if(gt.isInstancedBufferGeometry){const Mn=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,ne=Math.min(gt.instanceCount,Mn);Ue.renderInstances(se,Je,ne)}else Ue.render(se,Je)};function Ne(C,Z,gt,at){z!==null&&C.isNodeMaterial&&z.setObject(at,C),K===!0&&lt.setState(C,gt,!1),C.transparent===!0&&C.side===tn&&C.forceSinglePass===!1?(C.side=Tn,C.needsUpdate=!0,gr(C,Z,at),C.side=ws,C.needsUpdate=!0,gr(C,Z,at),C.side=tn):gr(C,Z,at)}this.compile=function(C,Z,gt=null){gt===null&&(gt=C),z!==null&&z.renderStart(C,Z,gt),b=ot.get(gt),b.init(Z),S.push(b),gt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(Z.layers)&&(b.pushLight(ft),ft.castShadow&&b.pushShadow(ft))}),C!==gt&&C.traverseVisible(function(ft){ft.isLight&&ft.layers.test(Z.layers)&&(b.pushLight(ft),ft.castShadow&&b.pushShadow(ft))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),xt=this.localClippingEnabled,K=lt.init(this.clippingPlanes,xt),K===!0&&lt.setGlobalState(this.clippingPlanes,Z),z!==null&&It.render(b.state.shadowsArray,gt,Z);const at=new Set;return C.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;const Bt=ft.material;if(Bt)if(Array.isArray(Bt))for(let ee=0;ee<Bt.length;ee++){const Ht=Bt[ee];Ne(Ht,gt,Z,ft),at.add(Ht)}else Ne(Bt,gt,Z,ft),at.add(Bt)}),b=S.pop(),z!==null&&z.renderEnd(),at},this.compileAsync=function(C,Z,gt=null){const at=this.compile(C,Z,gt);return new Promise(ft=>{function Bt(){if(at.forEach(function(ee){const jt=dt.get(ee).currentProgram;(jt===void 0||jt.isReady())&&at.delete(ee)}),at.size===0){ft(C);return}setTimeout(Bt,10)}zt.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Fe=null;function un(C){Fe&&Fe(C)}function Xe(){qe.stop()}function ze(){qe.start()}const qe=new m0;qe.setAnimationLoop(un),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(C){Fe=C,ut.setAnimationLoop(C),C===null?qe.stop():qe.start()},ut.addEventListener("sessionstart",Xe),ut.addEventListener("sessionend",ze),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){Ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;z!==null&&z.renderStart(C,Z);const gt=ut.enabled===!0&&ut.isPresenting===!0,at=R!==null&&(_t===null||gt)&&R.begin(A,_t);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Z),Z=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Z,_t),b=ot.get(C,S.length),b.init(Z),b.state.textureUnits=pt.getTextureUnits(),S.push(b),V.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?$.setFromArrayCamera(Z):U.setFromProjectionMatrix(V,si,Z.reversedDepth),xt=this.localClippingEnabled,K=lt.init(this.clippingPlanes,xt),w=St.get(C,M.length),w.init(),M.push(w),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){const ee=A.xr.getDepthSensingMesh();ee!==null&&Be(ee,Z,-1/0,A.sortObjects)}Be(C,Z,0,A.sortObjects),w.finish(),z!==null&&z.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(Ot,le),Rt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Rt&&Zt.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),K===!0&&lt.beginShadows();const ft=b.state.shadowsArray;if(It.render(ft,C,Z),K===!0&&lt.endShadows(),(at&&R.hasRenderPass())===!1){const ee=w.opaque,Ht=w.transmissive;if(b.setupLights(),Z.isArrayCamera){const jt=Z.cameras;if(Ht.length>0)for(let ae=0,ce=jt.length;ae<ce;ae++){const ye=jt[ae];Pe(ee,Ht,C,ye)}Rt&&Zt.render(C);for(let ae=0,ce=jt.length;ae<ce;ae++){const ye=jt[ae];Qe(w,C,ye,ye.viewport)}}else Ht.length>0&&Pe(ee,Ht,C,Z),Rt&&Zt.render(C),Qe(w,C,Z)}_t!==null&&Q===0&&(pt.updateMultisampleRenderTarget(_t),pt.updateRenderTargetMipmap(_t)),at&&R.end(A),C.isScene===!0&&C.onAfterRender(A,C,Z),G.resetDefaultState(),st=-1,mt=null,S.pop(),S.length>0?(b=S[S.length-1],pt.setTextureUnits(b.state.textureUnits),K===!0&&lt.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,M.pop(),M.length>0?w=M[M.length-1]:w=null,z!==null&&z.renderEnd()};function Be(C,Z,gt,at){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)gt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){const ee=Z.isArrayCamera?$:U;if(!C.frustumCulled||C.intersectsFrustum(ee)){at&&Mt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(V);const Ht=vt.update(C),jt=C.material;jt.visible&&w.push(C,Ht,jt,gt,Mt.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){const ee=Z.isArrayCamera?$:U;if(!C.frustumCulled||C.intersectsFrustum(ee)){const Ht=vt.update(C),jt=C.material;if(at&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Mt.copy(C.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Mt.copy(Ht.boundingSphere.center)),Mt.applyMatrix4(C.matrixWorld).applyMatrix4(V)),Array.isArray(jt)){const ae=Ht.groups;for(let ce=0,ye=ae.length;ce<ye;ce++){const se=ae[ce],Me=jt[se.materialIndex];Me&&Me.visible&&w.push(C,Ht,Me,gt,Mt.z,se,Z)}}else jt.visible&&w.push(C,Ht,jt,gt,Mt.z,null,Z)}}}const Bt=C.children;for(let ee=0,Ht=Bt.length;ee<Ht;ee++)Be(Bt[ee],Z,gt,at)}function Qe(C,Z,gt,at){const{opaque:ft,transmissive:Bt,transparent:ee}=C;b.setupLightsView(gt),K===!0&&lt.setGlobalState(A.clippingPlanes,gt),at&&D.viewport(ct.copy(at)),ft.length>0&&Ce(ft,Z,gt),Bt.length>0&&Ce(Bt,Z,gt),ee.length>0&&Ce(ee,Z,gt),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Pe(C,Z,gt,at){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[at.id]===void 0){const se=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[at.id]=new xi(1,1,{generateMipmaps:!0,type:se?yi:Hn,minFilter:Ts,samples:Math.max(4,Y.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}const Bt=b.state.transmissionRenderTarget[at.id],ee=at.viewport||ct;Bt.setSize(ee.z*A.transmissionResolutionScale,ee.w*A.transmissionResolutionScale);const Ht=A.getRenderTarget(),jt=A.getActiveCubeFace(),ae=A.getActiveMipmapLevel();A.setRenderTarget(Bt),A.getClearColor(rt),nt=A.getClearAlpha(),nt<1&&A.setClearColor(16777215,.5),A.clear(),Rt&&Zt.render(gt);const ce=A.toneMapping;A.toneMapping=zi;const ye=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),b.setupLightsView(at),K===!0&&lt.setGlobalState(A.clippingPlanes,at),Ce(C,gt,at),pt.updateMultisampleRenderTarget(Bt),pt.updateRenderTargetMipmap(Bt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Me=0,Je=Z.length;Me<Je;Me++){const He=Z[Me],{object:Ue,geometry:Mn,material:ne,group:An}=He;if(ne.side===tn&&Ue.layers.test(at.layers)){const Ae=ne.side;ne.side=Tn,ne.needsUpdate=!0,Ju(Ue,gt,at,Mn,ne,An),ne.side=Ae,ne.needsUpdate=!0,se=!0}}se===!0&&(pt.updateMultisampleRenderTarget(Bt),pt.updateRenderTargetMipmap(Bt))}A.setRenderTarget(Ht,jt,ae),A.setClearColor(rt,nt),ye!==void 0&&(at.viewport=ye),A.toneMapping=ce}function Ce(C,Z,gt){const at=Z.isScene===!0?Z.overrideMaterial:null;for(let ft=0,Bt=C.length;ft<Bt;ft++){const ee=C[ft],{object:Ht,geometry:jt,group:ae}=ee;let ce=ee.material;ce.allowOverride===!0&&at!==null&&(ce=at),Ht.layers.test(gt.layers)&&Ju(Ht,Z,gt,jt,ce,ae)}}function Ju(C,Z,gt,at,ft,Bt){z!==null&&ft.isNodeMaterial&&z.setObject(C,ft),C.onBeforeRender(A,Z,gt,at,ft,Bt),C.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ft.onBeforeRender(A,Z,gt,at,C,Bt),ft.transparent===!0&&ft.side===tn&&ft.forceSinglePass===!1?(ft.side=Tn,ft.needsUpdate=!0,A.renderBufferDirect(gt,Z,at,ft,C,Bt),ft.side=ws,ft.needsUpdate=!0,A.renderBufferDirect(gt,Z,at,ft,C,Bt),ft.side=tn):A.renderBufferDirect(gt,Z,at,ft,C,Bt),C.onAfterRender(A,Z,gt,at,ft,Bt)}function Qu(C){let Z=0;for(const gt of C)gt.texture!==null&&Z++;return Z}function gr(C,Z,gt){Z.isScene!==!0&&(Z=Ct);const at=dt.get(C),ft=b.state.lights,Bt=b.state.shadowsArray,ee=ft.state.version,Ht=ht.getParameters(C,ft.state,Bt,Z,gt,b.state.lightProbeGridArray),jt=ht.getProgramCacheKey(Ht);let ae=at.programs;at.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,at.fog=Z.fog;const ce=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;at.envMap=T.get(C.envMap||at.environment,ce),at.envMapRotation=at.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,ae===void 0&&(C.addEventListener("dispose",re),ae=new Map,at.programs=ae,at.programVariants=new Map);let ye=ae.get(jt);if(ye!==void 0){if(at.currentProgram===ye&&at.lightsStateVersion===ee)return ef(C,Ht),ye}else Ht.uniforms=ht.getUniforms(C),z!==null&&C.isNodeMaterial&&z.build(C,gt,Ht),C.onBeforeCompile(Ht,A),ye=ht.acquireProgram(Ht,jt),ae.set(jt,ye),at.uniforms=Ht.uniforms;const se=at.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(se.clippingPlanes=lt.uniform),ef(C,Ht),at.needsLights=gp(C),at.lightsStateVersion=ee,at.needsLights&&(se.ambientLightColor.value=ft.state.ambient,se.sunLights.value=ft.state.sun,se.sunLightShadows.value=ft.state.sunShadow,se.directionalLights.value=ft.state.directional,se.directionalLightShadows.value=ft.state.directionalShadow,se.spotLights.value=ft.state.spot,se.spotLightShadows.value=ft.state.spotShadow,se.rectAreaLights.value=ft.state.rectArea,se.ltc_1.value=ft.state.rectAreaLTC1,se.ltc_2.value=ft.state.rectAreaLTC2,se.pointLights.value=ft.state.point,se.pointLightShadows.value=ft.state.pointShadow,se.hemisphereLights.value=ft.state.hemi,se.sunShadowMatrix.value=ft.state.sunShadowMatrix,se.sunShadowCascade.value=ft.state.sunShadowCascade,se.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,se.spotLightMatrix.value=ft.state.spotLightMatrix,se.spotLightMap.value=ft.state.spotLightMap,se.pointShadowMatrix.value=ft.state.pointShadowMatrix),at.numLightProbeGrids=Qu(b.state.lightProbeGridArray),at.currentProgram=ye,at.uniformsList=null,ye}function hp(C,Z,gt,at,ft){const Bt=dt.get(C),ee=Bt.currentProgram.id+","+at+","+ft;let Ht=Bt.programVariants.get(ee);return Ht===void 0?(Ht=gr(C,Z,gt),Bt.programVariants.set(ee,Ht)):(Bt.currentProgram=Ht,Bt.uniformsList=null,Bt.outputColorSpace=at,Bt.toneMapping=ft),Ht}function tf(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=Ea.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function ef(C,Z){const gt=dt.get(C);gt.outputColorSpace=Z.outputColorSpace,gt.batching=Z.batching,gt.batchingColor=Z.batchingColor,gt.instancing=Z.instancing,gt.instancingColor=Z.instancingColor,gt.instancingMorph=Z.instancingMorph,gt.skinning=Z.skinning,gt.morphTargets=Z.morphTargets,gt.morphNormals=Z.morphNormals,gt.morphColors=Z.morphColors,gt.morphTargetsCount=Z.morphTargetsCount,gt.numClippingPlanes=Z.numClippingPlanes,gt.numIntersection=Z.numClipIntersection,gt.vertexAlphas=Z.vertexAlphas,gt.vertexTangents=Z.vertexTangents,gt.toneMapping=Z.toneMapping}function pp(C,Z,gt,at,ft){Z.isScene!==!0&&(Z=Ct),pt.resetTextureUnits();const Bt=Z.fog,ee=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?Z.environment:null,Ht=_t===null?A.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Se.workingColorSpace,jt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,ae=T.get(at.envMap||ee,jt),ce=at.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,ye=!!gt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),se=!!gt.morphAttributes.position,Me=!!gt.morphAttributes.normal,Je=!!gt.morphAttributes.color;let He=zi;at.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(He=A.toneMapping);const Ue=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Mn=Ue!==void 0?Ue.length:0,ne=dt.get(at),An=b.state.lights;if(K===!0&&(xt===!0||C!==mt)){const Ve=C===mt&&at.id===st;lt.setState(at,C,Ve)}let Ae=!1,us=!1;at.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==An.state.version||ft.isBatchedMesh&&ne.batching===!1||!ft.isBatchedMesh&&ne.batching===!0||ft.isBatchedMesh&&ne.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&ne.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&ne.instancing===!1||!ft.isInstancedMesh&&ne.instancing===!0||ft.isSkinnedMesh&&ne.skinning===!1||!ft.isSkinnedMesh&&ne.skinning===!0||ft.isInstancedMesh&&ne.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&ne.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&ne.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&ne.instancingMorph===!1&&ft.morphTexture!==null||ne.envMap!==ae||at.fog===!0&&ne.fog!==Bt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==lt.numPlanes||ne.numIntersection!==lt.numIntersection)||ne.vertexAlphas!==ce||ne.vertexTangents!==ye||ne.morphTargets!==se||ne.morphNormals!==Me||ne.morphColors!==Je||ne.morphTargetsCount!==Mn||ne.numLightProbeGrids!==Qu(b.state.lightProbeGridArray)?Ae=!0:(ne.outputColorSpace!==Ht||ne.toneMapping!==He)&&(us=!0):(Ae=!0,ne.__version=at.version);let xn=ne.currentProgram;(Ae===!0||us===!0)&&(xn=us===!0?hp(at,Z,ft,Ht,He):gr(at,Z,ft),z&&at.isNodeMaterial&&z.onUpdateProgram(at,xn,ne));let co=!1,Xi=!1,fs=!1;const we=xn.getUniforms(),fn=ne.uniforms;if(D.useProgram(xn.program)&&(co=!0,Xi=!0,fs=!0),at.id!==st&&(st=at.id,Xi=!0),co||mt!==C){D.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),we.setValue(F,"projectionMatrix",C.projectionMatrix),we.setValue(F,"viewMatrix",C.matrixWorldInverse);const sn=we.map.cameraPosition;sn!==void 0&&sn.setValue(F,J.setFromMatrixPosition(C.matrixWorld)),Y.logarithmicDepthBuffer&&we.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&we.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),mt!==C&&(mt=C,Xi=!0,fs=!0)}if(ne.needsLights&&(An.state.sunShadowMap.length>0&&we.setValue(F,"sunShadowMap",An.state.sunShadowMap,pt),An.state.directionalShadowMap.length>0&&we.setValue(F,"directionalShadowMap",An.state.directionalShadowMap,pt),An.state.spotShadowMap.length>0&&we.setValue(F,"spotShadowMap",An.state.spotShadowMap,pt),An.state.pointShadowMap.length>0&&we.setValue(F,"pointShadowMap",An.state.pointShadowMap,pt)),ft.isSkinnedMesh){we.setOptional(F,ft,"bindMatrix"),we.setOptional(F,ft,"bindMatrixInverse");const Ve=ft.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),we.setValue(F,"boneTexture",Ve.boneTexture,pt))}ft.isBatchedMesh&&(we.setOptional(F,ft,"batchingTexture"),we.setValue(F,"batchingTexture",ft._matricesTexture,pt),we.setOptional(F,ft,"batchingIdTexture"),we.setValue(F,"batchingIdTexture",ft._indirectTexture,pt),we.setOptional(F,ft,"batchingColorTexture"),ft._colorsTexture!==null&&we.setValue(F,"batchingColorTexture",ft._colorsTexture,pt));const qn=gt.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&P.update(ft,gt,xn),(Xi||ne.receiveShadow!==ft.receiveShadow)&&(ne.receiveShadow=ft.receiveShadow,we.setValue(F,"receiveShadow",ft.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&Z.environment!==null&&(fn.envMapIntensity.value=Z.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=dx()),Xi){if(we.setValue(F,"toneMappingExposure",A.toneMappingExposure),ne.needsLights&&mp(fn,fs),Bt&&at.fog===!0&&wt.refreshFogUniforms(fn,Bt),wt.refreshMaterialUniforms(fn,at,bt,Ft,b.state.transmissionRenderTarget[C.id]),ne.needsLights&&ne.numLightProbeGrids>0){const Ve=y;let sn=0;for(const li of b.state.lightProbeGridArray)li.texture!==null&&(Ve.textures[sn]=li.texture,Ve.min[sn]=li.boundingBox.min,Ve.max[sn]=li.boundingBox.max,Ve.resolution[sn]=li.resolution,Ve.intensity[sn]=li.intensity,sn++);for(const li in Ve)Ve[li].length=sn;fn.probesSH.value=Ve.textures,fn.probesMin.value=Ve.min,fn.probesMax.value=Ve.max,fn.probesResolution.value=Ve.resolution,fn.probesIntensity.value=Ve.intensity}Ea.upload(F,tf(ne),fn,pt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Ea.upload(F,tf(ne),fn,pt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&we.setValue(F,"center",ft.center),we.setValue(F,"modelViewMatrix",ft.modelViewMatrix),we.setValue(F,"normalMatrix",ft.normalMatrix),we.setValue(F,"modelMatrix",ft.matrixWorld),at.uniformsGroups!==void 0){const Ve=at.uniformsGroups;for(let sn=0,li=Ve.length;sn<li;sn++){const sf=Ve[sn];et.update(sf,xn),et.bind(sf,xn)}}return xn}function mp(C,Z){C.ambientLightColor.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function gp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return _t},this.setRenderTargetTextures=function(C,Z,gt){const at=dt.get(C);at.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),dt.get(C.texture).__webglTexture=Z,dt.get(C.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:gt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){const gt=dt.get(C);gt.__webglFramebuffer=Z,gt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,gt=0){_t=C,tt=Z,Q=gt;let at=null,ft=!1,Bt=!1;if(C){const Ht=dt.get(C);if(Ht.__useDefaultFramebuffer!==void 0){D.bindFramebuffer(F.FRAMEBUFFER,Ht.__webglFramebuffer),ct.copy(C.viewport),yt.copy(C.scissor),kt=C.scissorTest,D.viewport(ct),D.scissor(yt),D.setScissorTest(kt),st=-1;return}else if(Ht.__webglFramebuffer===void 0)pt.setupRenderTarget(C);else if(Ht.__hasExternalTextures)pt.rebindTextures(C,dt.get(C.texture).__webglTexture,dt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ce=C.depthTexture;if(Ht.__boundDepthTexture!==ce){if(ce!==null&&dt.has(ce)&&(C.width!==ce.image.width||C.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(C)}}const jt=C.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Bt=!0);const ae=dt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ae[Z])?at=ae[Z][gt]:at=ae[Z],ft=!0):C.samples>0&&pt.useMultisampledRTT(C)===!1?at=dt.get(C).__webglMultisampledFramebuffer:Array.isArray(ae)?at=ae[gt]:at=ae,ct.copy(C.viewport),yt.copy(C.scissor),kt=C.scissorTest}else ct.copy(Gt).multiplyScalar(bt).round(),yt.copy(Qt).multiplyScalar(bt).round(),kt=O;if(gt!==0&&(at=N),D.bindFramebuffer(F.FRAMEBUFFER,at)&&D.drawBuffers(C,at),D.viewport(ct),D.scissor(yt),D.setScissorTest(kt),ft){const Ht=dt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ht.__webglTexture,gt)}else if(Bt){const Ht=Z;for(let jt=0;jt<C.textures.length;jt++){const ae=dt.get(C.textures[jt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+jt,ae.__webglTexture,gt,Ht)}}else if(C!==null&&gt!==0){const Ht=dt.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ht.__webglTexture,gt)}st=-1};function nf(C){const Z=dt.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=Y.textureFormatReadable(C.format),Z.__typeReadable=Y.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,gt,at,ft,Bt,ee,Ht=0){if(!(C&&C.isWebGLRenderTarget)){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ee!==void 0&&(jt=jt[ee]),Array.isArray(jt)&&(jt=jt[0]),jt){const ae=D.getBoundFramebuffer(F.READ_FRAMEBUFFER);D.bindFramebuffer(F.READ_FRAMEBUFFER,jt);try{const ce=C.textures[Ht],ye=ce.format,se=ce.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ht);const Me=nf(ce);if(Me.__formatReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-at&&gt>=0&&gt<=C.height-ft&&F.readPixels(Z,gt,at,ft,j.convert(ye),j.convert(se),Bt)}finally{D.bindFramebuffer(F.READ_FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(C,Z,gt,at,ft,Bt,ee,Ht=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=dt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ee!==void 0&&(jt=jt[ee]),Array.isArray(jt)&&(jt=jt[0]),jt)if(Z>=0&&Z<=C.width-at&&gt>=0&&gt<=C.height-ft){const ae=D.getBoundFramebuffer(F.READ_FRAMEBUFFER);D.bindFramebuffer(F.READ_FRAMEBUFFER,jt);const ce=C.textures[Ht],ye=ce.format,se=ce.type;C.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ht);const Me=nf(ce);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.bufferData(F.PIXEL_PACK_BUFFER,Bt.byteLength,F.STREAM_READ),F.readPixels(Z,gt,at,ft,j.convert(ye),j.convert(se),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),D.bindFramebuffer(F.READ_FRAMEBUFFER,ae);const He=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Kp(F,He,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Bt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Je),F.deleteSync(He),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,gt=0){const at=Math.pow(2,-gt),ft=Math.floor(C.image.width*at),Bt=Math.floor(C.image.height*at),ee=Z!==null?Z.x:0,Ht=Z!==null?Z.y:0;pt.setTexture2D(C,0),D.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,gt,0,0,ee,Ht,ft,Bt),D.unbindTexture()},this.copyTextureToTexture=function(C,Z,gt=null,at=null,ft=0,Bt=0){let ee,Ht,jt,ae,ce,ye,se,Me,Je;const He=C.isCompressedTexture?C.mipmaps[Bt]:C.image;if(gt!==null)ee=gt.max.x-gt.min.x,Ht=gt.max.y-gt.min.y,jt=gt.isBox3?gt.max.z-gt.min.z:1,ae=gt.min.x,ce=gt.min.y,ye=gt.isBox3?gt.min.z:0;else{const we=Math.pow(2,-ft);ee=Math.floor(C.width*we),Ht=Math.floor(C.height*we),C.isDataArrayTexture?jt=He.depth:C.isData3DTexture?jt=Math.floor(He.depth*we):jt=1,ae=0,ce=0,ye=0}at!==null?(se=at.x,Me=at.y,Je=at.z):(se=0,Me=0,Je=0);const Ue=j.convert(Z.format),Mn=j.convert(Z.type);let ne;Z.isData3DTexture?(pt.setTexture3D(Z,0),ne=F.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(pt.setTexture2DArray(Z,0),ne=F.TEXTURE_2D_ARRAY):(pt.setTexture2D(Z,0),ne=F.TEXTURE_2D),D.activeTexture(F.TEXTURE0),D.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Z.flipY),D.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),D.pixelStorei(F.UNPACK_ALIGNMENT,Z.unpackAlignment);const An=D.getParameter(F.UNPACK_ROW_LENGTH),Ae=D.getParameter(F.UNPACK_IMAGE_HEIGHT),us=D.getParameter(F.UNPACK_SKIP_PIXELS),xn=D.getParameter(F.UNPACK_SKIP_ROWS),co=D.getParameter(F.UNPACK_SKIP_IMAGES);D.pixelStorei(F.UNPACK_ROW_LENGTH,He.width),D.pixelStorei(F.UNPACK_IMAGE_HEIGHT,He.height),D.pixelStorei(F.UNPACK_SKIP_PIXELS,ae),D.pixelStorei(F.UNPACK_SKIP_ROWS,ce),D.pixelStorei(F.UNPACK_SKIP_IMAGES,ye);const Xi=C.isDataArrayTexture||C.isData3DTexture,fs=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){const we=dt.get(C),fn=dt.get(Z),qn=dt.get(we.__renderTarget),Ve=dt.get(fn.__renderTarget);D.bindFramebuffer(F.READ_FRAMEBUFFER,qn.__webglFramebuffer),D.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let sn=0;sn<jt;sn++)Xi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.get(C).__webglTexture,ft,ye+sn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.get(Z).__webglTexture,Bt,Je+sn)),F.blitFramebuffer(ae,ce,ae+ee,ce+Ht,se,Me,se+ee,Me+Ht,F.DEPTH_BUFFER_BIT,F.NEAREST);D.bindFramebuffer(F.READ_FRAMEBUFFER,null),D.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ft!==0||C.isRenderTargetTexture||dt.has(C)){const we=dt.get(C),fn=dt.get(Z);D.bindFramebuffer(F.READ_FRAMEBUFFER,X),D.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let qn=0;qn<jt;qn++)Xi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,we.__webglTexture,ft,ye+qn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,we.__webglTexture,ft),fs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fn.__webglTexture,Bt,Je+qn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fn.__webglTexture,Bt),ft!==0?F.blitFramebuffer(ae,ce,ae+ee,ce+Ht,se,Me,se+ee,Me+Ht,F.COLOR_BUFFER_BIT,F.NEAREST):fs?F.copyTexSubImage3D(ne,Bt,se,Me,Je+qn,ae,ce,ee,Ht):F.copyTexSubImage2D(ne,Bt,se,Me,ae,ce,ee,Ht);D.bindFramebuffer(F.READ_FRAMEBUFFER,null),D.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else fs?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(ne,Bt,se,Me,Je,ee,Ht,jt,Ue,Mn,He.data):Z.isCompressedArrayTexture?F.compressedTexSubImage3D(ne,Bt,se,Me,Je,He.width,He.height,jt,Ue,He.data):F.texSubImage3D(ne,Bt,se,Me,Je,ee,Ht,jt,Ue,Mn,He):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Bt,se,Me,ee,Ht,Ue,Mn,He.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Bt,se,Me,He.width,He.height,Ue,He.data):F.texSubImage2D(F.TEXTURE_2D,Bt,se,Me,ee,Ht,Ue,Mn,He);D.pixelStorei(F.UNPACK_ROW_LENGTH,An),D.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae),D.pixelStorei(F.UNPACK_SKIP_PIXELS,us),D.pixelStorei(F.UNPACK_SKIP_ROWS,xn),D.pixelStorei(F.UNPACK_SKIP_IMAGES,co),Bt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&F.generateMipmap(ne),D.unbindTexture()},this.initRenderTarget=function(C){dt.get(C).__webglFramebuffer===void 0&&pt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?pt.setTextureCube(C,0):C.isData3DTexture?pt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?pt.setTexture2DArray(C,0):pt.setTexture2D(C,0),D.unbindTexture()},this.resetState=function(){tt=0,Q=0,_t=null,D.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}function px(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,l=new Ge;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const d=n[u];let p=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.attributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(e){let u=0;const d=[];for(let p=0;p<n.length;++p){const f=n[p].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=n[p].attributes.position.count}l.setIndex(d)}for(const u in o){const d=dd(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in r){const d=r[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<d;++p){const f=[];for(let v=0;v<r[u].length;++v)f.push(r[u][v][p]);const g=dd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function dd(n){let t,e,i,s=-1,o=0;for(let c=0;c<n.length;++c){const u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const d=u.isInterleavedBufferAttribute?Xn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*e}const r=new t(o),a=new We(r,e,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const d=l/e;for(let p=0,f=u.count;p<f;p++)for(let g=0;g<e;g++){const v=u.getComponent(p,g);a.setComponent(p+d,g,v)}}else r.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const A0=new Float64Array(1),hd=new Int32Array(A0.buffer);function mx(n,t=1e-4){t=Math.max(t,Number.EPSILON);const e=n.getIndex(),i=Object.values(n.attributes);let s=0;for(const b of i)s+=b.itemSize;const o=i.length>0?i[0].count:0,r=e?e.count:o,a=t*.5,l=Math.pow(10,Math.log10(1/t)),c=a*l,u=new Float64Array(o*s);let d=0;for(const b of i){const M=b.itemSize;for(let S=0;S<o;S++)for(let R=0;R<M;R++){const A=Math.trunc(b.getComponent(S,R)*l+c)+0;u[S*s+d+R]=A===A?A:.5}d+=M}let p=1;for(;p<o*2;)p<<=1;const f=p-1,g=new Uint32Array(p).fill(4294967295),v=new Uint32Array(o).fill(4294967295),m=new Uint32Array(o),h=new Uint32Array(r);let _=0;for(let b=0;b<r;b++){const M=e?e.getX(b):b;let S=v[M];if(S===4294967295){const R=M*s;let A=-2128831035;for(let z=0;z<s;z++)A0[0]=u[R+z],A^=hd[0]^hd[1],A=Math.imul(A,2654435761),A^=A>>>16;A=Math.imul(A,2246822507),A^=A>>>13,A=Math.imul(A,3266489909),A^=A>>>16;let I=A&f;for(;;){const z=g[I];if(z===4294967295){m[_]=M,S=_++,g[I]=M;break}const N=z*s;let X=!0;for(let q=0;q<s;q++)if(u[N+q]!==u[R+q]){X=!1;break}if(X){S=v[z];break}I=I+1&f}v[M]=S}h[b]=S}const x=m.subarray(0,_),y=new Map,w=n.clone();for(const b in n.attributes)w.setAttribute(b,pd(n.attributes[b],x,y));for(const b in n.morphAttributes)w.morphAttributes[b]=n.morphAttributes[b].map(M=>pd(M,x,y));return w.setIndex(_>65535?new Lu(h.buffer,1):new Cu(h,1)),w}function pd(n,t,e=new Map){const i=n.isInterleavedBufferAttribute,s=i?n.data:n,o=i?s.stride:n.itemSize;let r=i?e.get(s):void 0;if(r===void 0){const l=new s.array.constructor(t.length*o);for(let c=0;c<t.length;c++)for(let u=0;u<o;u++)l[c*o+u]=s.array[t[c]*o+u];r=i?new s.constructor(l,o,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),r.setUsage(s.usage),i&&e.set(s,r)}const a=i?new n.constructor(r,n.itemSize,n.offset,n.normalized):r;return a.name=n.name,i||(a.gpuType=n.gpuType),a}const Er=new L;function $n(n,t,e,i,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Er.copy(t),Er[i]=0,Er.normalize();const c=.5*r/(r+a),u=1-Er.angleTo(n)/l;return Math.sign(Er[e])===1?u*c:a/(r+a)+c+c*(1-u)}class Dn extends Vi{constructor(t=1,e=1,i=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new L,c=new L,u=new L(t,e,i).divideScalar(2).subScalar(o),d=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,v=new L,m=.5/r;for(let h=0,_=0;h<d.length;h+=3,_+=2)switch(l.fromArray(d,h),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[h+0]=u.x*Math.sign(l.x)+c.x*o,d[h+1]=u.y*Math.sign(l.y)+c.y*o,d[h+2]=u.z*Math.sign(l.z)+c.z*o,p[h+0]=c.x,p[h+1]=c.y,p[h+2]=c.z,Math.floor(h/g)){case 0:v.set(1,0,0),f[_+0]=$n(v,c,"z","y",o,i),f[_+1]=1-$n(v,c,"y","z",o,e);break;case 1:v.set(-1,0,0),f[_+0]=1-$n(v,c,"z","y",o,i),f[_+1]=1-$n(v,c,"y","z",o,e);break;case 2:v.set(0,1,0),f[_+0]=1-$n(v,c,"x","z",o,t),f[_+1]=$n(v,c,"z","x",o,i);break;case 3:v.set(0,-1,0),f[_+0]=1-$n(v,c,"x","z",o,t),f[_+1]=1-$n(v,c,"z","x",o,i);break;case 4:v.set(0,0,1),f[_+0]=1-$n(v,c,"x","y",o,t),f[_+1]=1-$n(v,c,"y","x",o,e);break;case 5:v.set(0,0,-1),f[_+0]=$n(v,c,"x","y",o,t),f[_+1]=1-$n(v,c,"y","x",o,e);break}}static fromJSON(t){return new Dn(t.width,t.height,t.depth,t.segments,t.radius)}}const vn="#17120e",qt={ink:vn,paper:"#fff6e0",cream:"#fbe9c6",blue:"#0d3b8c",blueLight:"#2f6fd6",gold:"#f5b21a",goldDeep:"#e08a12",red:"#e23b2e"},R0=.055,zl={};function P0(n=3){if(zl[n])return zl[n];const t=new Uint8Array(n);for(let i=0;i<n;i++)t[i]=Math.round(255*(.58+.42*(i/(n-1))));const e=new Qh(t,n,1,Eu);return e.minFilter=e.magFilter=Ze,e.generateMipmaps=!1,e.needsUpdate=!0,zl[n]=e}function Lt(n,t={}){const{steps:e=3,...i}=t;return new d0({color:n,gradientMap:P0(e),...i})}function ie(n,t={}){return new Cn({color:n,...t})}function $i(n=R0,t=vn){const e=new Cn({color:t,side:Tn});return e.userData.outline={thickness:n,color:t},e.onBeforeCompile=i=>{i.uniforms.uThick={value:n},i.vertexShader=`uniform float uThick;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	transformed += normalize( normal ) * uThick;`)},e.customProgramCacheKey=()=>"ink-outline",e}function Tt(n,t=R0,e=vn){const i=new B(n.geometry,$i(t,e));return i.userData.isOutline=!0,n.add(i),n}function gx(n,t){const e=n.userData||{},i=e.outline?$i(e.outline.thickness,e.outline.color):typeof e.remake=="function"?e.remake():n.clone();return i.clippingPlanes=t,i}function ve(n,t=!1){n.deleteAttribute("normal"),t||n.deleteAttribute("uv");const e=mx(n,1e-4);return e.computeVertexNormals(),e}function Oe(n=1){let t=n>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function _x(n,t,e,i){let s=Math.imul(n,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647)^Math.imul(i,1274126177);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function ri(n,t,e,i=1){const s=Math.floor(n),o=Math.floor(t),r=Math.floor(e),a=n-s,l=t-o,c=e-r,u=a*a*(3-2*a),d=l*l*(3-2*l),p=c*c*(3-2*c),f=(v,m,h)=>v+(m-v)*h,g=(v,m,h)=>_x(s+v,o+m,r+h,i);return f(f(f(g(0,0,0),g(1,0,0),u),f(g(0,1,0),g(1,1,0),u),d),f(f(g(0,0,1),g(1,0,1),u),f(g(0,1,1),g(1,1,1),u),d),p)}function no(n=[1,1,1],t={}){const{detail:e=3,amp:i=.08,freq:s=1.6,seed:o=1}=t,r=ve(new lo(1,e)),a=r.attributes.position,l=new L;for(let c=0;c<a.count;c++){l.fromBufferAttribute(a,c);const u=ri(l.x*s+11,l.y*s+23,l.z*s+37,o)-.5;l.multiplyScalar(1+u*2*i),a.setXYZ(c,l.x*n[0],l.y*n[1],l.z*n[2])}return r.computeVertexNormals(),r}function he(n,t=20){const e=n.map(([i,s])=>new Pt(Math.max(i,1e-4),s));return ve(new Wi(e,t))}function $e(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);const s=new dr(i);return s.colorSpace=nn,s.anisotropy=4,s}function vx(n){const t=new dg(16777215,2.6);t.position.set(-4,7,9);const e=new hg(16777215,1.15);return n.add(t,e),{key:t,amb:e}}const cr="#000000",nr="#ff0000",$a="#ff00ff",Fn="#ffff00",C0=`
uniform vec3 uInk;
vec3 maskColor(vec4 m, vec3 tint) {
  vec3 c = mix(uInk, tint, m.r);
  c = mix(c, tint * 0.62, m.b);
  c = mix(c, vec3(1.0), m.g);
  return c;
}`,Hu=()=>new Wt(vn);function sl(n){const t=new dr(n);return t.colorSpace=Ui,t.premultiplyAlpha=!1,t.anisotropy=4,t.minFilter=Ts,t.magFilter=_n,t}function eu(n,t={}){return new Si({uniforms:{uMap:{value:n},uRect:{value:new Ie(0,0,1,1)},uTint:{value:new Wt("#ffffff")},uAlpha:{value:1},uInk:{value:Hu()}},vertexShader:`
      uniform vec4 uRect;
      varying vec2 vUv;
      void main() {
        vUv = uRect.xy + uv * uRect.zw;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uMap; uniform vec3 uTint; uniform float uAlpha;
      varying vec2 vUv;
      ${C0}
      void main() {
        vec4 m = texture2D(uMap, vUv);
        if (m.a < 0.01) discard;
        gl_FragColor = vec4(maskColor(m, uTint), m.a * uAlpha);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthTest:t.depthTest??!1})}function Ta(n,t,e,i=new Ie){const s=n%t,o=Math.floor(n/t);return i.set(s/t,(e-1-o)/e,1/t,1/e)}function En(n,t,{ink:e=.2,shade:i=.16,shadeOff:s=null,hi:o=null,fillAlpha:r=1}={}){if(n.lineJoin="round",n.lineCap="round",n.beginPath(),t(n),n.strokeStyle=cr,n.lineWidth=e*2,n.stroke(),n.fillStyle=cr,n.fill(),n.save(),n.beginPath(),t(n),n.clip(),n.globalAlpha=r,i>0){n.fillStyle=$a,n.fillRect(-2e3,-2e3,4e3,4e3);const[a,l]=s||[-i,-i];n.translate(a,l),n.beginPath(),t(n),n.fillStyle=nr,n.fill()}else n.fillStyle=nr,n.fillRect(-2e3,-2e3,4e3,4e3);n.restore(),o&&(n.save(),n.beginPath(),t(n),n.clip(),o(n),n.restore())}function kn(n){return t=>{t.moveTo(n[0][0],n[0][1]);for(let e=1;e<n.length;e++)t.lineTo(n[e][0],n[e][1]);t.closePath()}}function Gu(n,t,e,i,s=.3,o=0){const r=[];for(let a=0;a<n*2;a++){const l=o+a/(n*2)*Math.PI*2+(i()-.5)*(Math.PI/n)*.5,c=a%2===0?t*(1-s+i()*s):e*(.85+i()*.25);r.push([Math.cos(l)*c,Math.sin(l)*c])}return r}const Yt={crumbA:0,crumbB:1,crumbC:2,drop:3,bubble:4,shard:5,paper:6,star:7,streak:8,cream:9,dot:10,glitter:11,chunk:12,ring:13,puff:14,tri:15},Aa=8,L0=2,Zs=128,md=46;function Mx(){const n=document.createElement("canvas");n.width=Aa*Zs,n.height=L0*Zs;const t=n.getContext("2d"),e=(r,a)=>{t.save(),t.translate(r%Aa*Zs+Zs/2,Math.floor(r/Aa)*Zs+Zs/2),t.scale(md,md),a(t),t.restore()},i=(r,a,l)=>{const c=Oe(r),u=[];for(let d=0;d<a;d++){const p=d/a*Math.PI*2+(c()-.5)*.5,f=.72+c()*l;u.push([Math.cos(p)*f,Math.sin(p)*f*.9])}return u},s=r=>a=>{const l=Oe(r);a.fillStyle=$a;for(let c=0;c<5;c++)a.beginPath(),a.arc((l()-.5)*1.1,(l()-.5)*1.1,.07+l()*.07,0,7),a.fill();a.fillStyle=Fn,a.beginPath(),a.ellipse(-.32,-.34,.16,.1,-.6,0,7),a.fill()};e(Yt.crumbA,r=>En(r,kn(i(3,7,.32)),{ink:.16,shade:.22,hi:s(1)})),e(Yt.crumbB,r=>En(r,kn(i(8,6,.4)),{ink:.16,shade:.22,hi:s(2)})),e(Yt.crumbC,r=>En(r,kn(i(13,9,.28)),{ink:.16,shade:.22,hi:s(3)})),e(Yt.chunk,r=>{const a=Oe(77),l=[];for(let c=0;c<14;c++){const u=c/14*Math.PI*2,d=(c%2?.78:.95)+a()*.12;l.push([Math.cos(u)*d,Math.sin(u)*d*.8])}En(r,kn(l),{ink:.15,shade:.24,hi:s(9)})}),e(Yt.drop,r=>En(r,a=>{a.moveTo(-1,0),a.bezierCurveTo(-.5,-.2,-.2,-.55,.3,-.55),a.arc(.3,0,.55,-Math.PI/2,Math.PI/2),a.bezierCurveTo(-.2,.55,-.5,.2,-1,0),a.closePath()},{ink:.15,shade:0,hi:a=>{a.fillStyle=Fn,a.beginPath(),a.ellipse(.38,-.22,.17,.1,.2,0,7),a.fill()}})),e(Yt.bubble,r=>{r.beginPath(),r.arc(0,0,.86,0,7),r.lineWidth=.16,r.strokeStyle=cr,r.stroke(),r.beginPath(),r.arc(0,0,.72,0,7),r.lineWidth=.14,r.strokeStyle=nr,r.stroke(),r.globalAlpha=.32,r.fillStyle=nr,r.beginPath(),r.arc(0,0,.65,0,7),r.fill(),r.globalAlpha=1,r.strokeStyle=Fn,r.lineWidth=.13,r.beginPath(),r.arc(0,0,.5,Math.PI*1.05,Math.PI*1.45),r.stroke(),r.fillStyle=Fn,r.beginPath(),r.arc(.3,.32,.08,0,7),r.fill()}),e(Yt.shard,r=>En(r,kn([[-.9,.55],[.15,-.95],[.85,.7]]),{ink:.12,shade:.2,shadeOff:[.15,-.2],hi:a=>{a.fillStyle=Fn,a.beginPath(),a.moveTo(-.55,.3),a.lineTo(.08,-.62),a.lineTo(.18,-.4),a.lineTo(-.35,.36),a.closePath(),a.fill()}})),e(Yt.paper,r=>En(r,kn([[-.95,-.55],[.95,-.62],[.9,.58],[-.9,.55]]),{ink:.12,shade:0,hi:a=>{a.fillStyle=$a,a.fillRect(.05,-1,1,2)}}));const o=(r,a)=>kn(Gu(4,r,a,()=>.5,0,-Math.PI/2));return e(Yt.star,r=>En(r,o(1,.28),{ink:.11,shade:0,hi:a=>{a.beginPath(),o(.55,.14)(a),a.fillStyle=Fn,a.fill()}})),e(Yt.streak,r=>En(r,kn([[-1.05,0],[.2,-.24],[1.05,0],[.2,.24]]),{ink:.1,shade:0,hi:a=>{a.fillStyle=Fn,a.beginPath(),a.moveTo(-.6,0),a.lineTo(.25,-.09),a.lineTo(.85,0),a.lineTo(.25,.09),a.closePath(),a.fill()}})),e(Yt.cream,r=>{const a=[];for(let l=0;l<40;l++){const c=l/40*Math.PI*2,u=.8+Math.sin(c*5)*.08+Math.sin(c*3+1)*.05;a.push([Math.cos(c)*u,Math.sin(c)*u*.9])}En(r,kn(a),{ink:.15,shade:.2,hi:l=>{l.strokeStyle=Fn,l.lineWidth=.13,l.beginPath(),l.arc(-.05,-.05,.45,Math.PI*1,Math.PI*1.6),l.stroke()}})}),e(Yt.dot,r=>En(r,a=>a.arc(0,0,.82,0,Math.PI*2),{ink:.17,shade:.2,hi:a=>{a.fillStyle=Fn,a.beginPath(),a.arc(-.3,-.3,.16,0,7),a.fill()}})),e(Yt.glitter,r=>En(r,kn([[0,-1],[.55,0],[0,1],[-.55,0]]),{ink:.12,shade:0,hi:a=>{a.fillStyle=Fn,a.beginPath(),a.moveTo(0,-1),a.lineTo(.55,0),a.lineTo(0,0),a.closePath(),a.fill()}})),e(Yt.ring,r=>{r.lineWidth=.22,r.strokeStyle=cr,r.beginPath(),r.arc(0,0,.86,0,7),r.stroke(),r.lineWidth=.1,r.strokeStyle=nr,r.beginPath(),r.arc(0,0,.86,0,7),r.stroke()}),e(Yt.puff,r=>En(r,a=>{const l=[[0,-.35,.5],[.45,-.05,.45],[.25,.4,.42],[-.3,.38,.44],[-.5,-.05,.42]];for(const[c,u,d]of l)a.moveTo(c+d,u),a.arc(c,u,d,0,Math.PI*2)},{ink:.13,shade:.18})),e(Yt.tri,r=>En(r,kn([[-.8,.6],[.9,.1],[-.3,-.85]]),{ink:.14,shade:.2})),sl(n)}function xx(n,t=560){const e=Mx(),i=new Ke(1,1),s=new pg;s.index=i.index,s.setAttribute("position",i.attributes.position),s.setAttribute("uv",i.attributes.uv);const o=new Il(new Float32Array(t*4),4),r=new Il(new Float32Array(t*2),2),a=new Il(new Float32Array(t*4),4);for(const ct of[o,r,a])ct.setUsage(wa);s.setAttribute("aPos",o),s.setAttribute("aScl",r),s.setAttribute("aCol",a),s.instanceCount=0;const l=new Si({uniforms:{uMap:{value:e},uInk:{value:Hu()},uGrid:{value:new Pt(Aa,L0)}},vertexShader:`
      attribute vec4 aPos; attribute vec2 aScl; attribute vec4 aCol;
      uniform vec2 uGrid;
      varying vec2 vUv; varying vec4 vCol;
      void main() {
        float c = cos(aPos.z), s = sin(aPos.z);
        vec2 p = position.xy * aScl;
        p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
        float col = mod(aPos.w, uGrid.x), row = floor(aPos.w / uGrid.x + 0.001);
        vUv = (vec2(col, uGrid.y - 1.0 - row) + uv) / uGrid;
        vCol = aCol;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(aPos.xy + p, 0.0, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uMap;
      varying vec2 vUv; varying vec4 vCol;
      ${C0}
      void main() {
        vec4 m = texture2D(uMap, vUv);
        if (m.a * vCol.a < 0.02) discard;
        gl_FragColor = vec4(maskColor(m, vCol.rgb), m.a * vCol.a);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthTest:!1}),c=new B(s,l);c.frustumCulled=!1,c.renderOrder=20,c.position.z=3.6,n.add(c);const u=(ct=t)=>new Float32Array(ct),d=u(),p=u(),f=u(),g=u(),v=u(),m=u(),h=u(),_=u(),x=u(),y=u(),w=u(),b=u(),M=u(),S=u(),R=u(),A=u(),I=u(),z=u(),N=u(),X=u(),q=u();let tt=0;function Q(ct){return _t(ct.x,ct.y,ct.vx||0,ct.vy||0,ct.size,ct.sizeEnd??ct.size*.2,ct.life||.6,ct.cell||0,ct.color,ct.grav??-20,ct.drag??.5,ct.mode||0,ct.stretch||0,ct.spin||0,ct.aspect||1,ct.pop??.05,ct.rot)}function _t(ct,yt,kt,rt,nt,Et,Ft,bt,Ot,le,Gt,Qt,O,U,$,K,xt){if(tt>=t)return!1;const V=tt++;return d[V]=ct,p[V]=yt,f[V]=kt,g[V]=rt,v[V]=xt??Math.random()*6.283,m[V]=U||0,h[V]=nt,_[V]=Et,x[V]=$||1,y[V]=0,w[V]=Ft,b[V]=bt,M[V]=Ot.r,S[V]=Ot.g,R[V]=Ot.b,A[V]=le,I[V]=Gt,z[V]=Qt,N[V]=O,X[V]=Math.random()*6.283,q[V]=K??.05,!0}function st(ct,yt){d[ct]=d[yt],p[ct]=p[yt],f[ct]=f[yt],g[ct]=g[yt],v[ct]=v[yt],m[ct]=m[yt],h[ct]=h[yt],_[ct]=_[yt],x[ct]=x[yt],y[ct]=y[yt],w[ct]=w[yt],b[ct]=b[yt],M[ct]=M[yt],S[ct]=S[yt],R[ct]=R[yt],A[ct]=A[yt],I[ct]=I[yt],z[ct]=z[yt],N[ct]=N[yt],X[ct]=X[yt],q[ct]=q[yt]}function mt(ct){const yt=o.array,kt=r.array,rt=a.array;for(let nt=0;nt<tt;nt++){if(y[nt]+=ct,y[nt]>=w[nt]){tt--,nt!==tt&&st(nt,tt),nt--;continue}const Et=Math.max(0,1-I[nt]*ct);f[nt]*=Et,g[nt]=g[nt]*Et+A[nt]*ct,d[nt]+=f[nt]*ct,p[nt]+=g[nt]*ct;const Ft=y[nt]/w[nt];let bt=h[nt]+(_[nt]-h[nt])*Ft*Ft*Ft;y[nt]<q[nt]&&(bt*=.4+.6*(y[nt]/q[nt]));let Ot=bt*x[nt],le=bt,Gt=v[nt];const Qt=z[nt];if(Qt===1){Gt=Math.atan2(g[nt],f[nt]);const K=Math.sqrt(f[nt]*f[nt]+g[nt]*g[nt]);Ot*=1+N[nt]*Math.min(K,30)*.06}else if(Qt===2)v[nt]+=m[nt]*ct,Gt=v[nt],Ot*=.25+.75*Math.abs(Math.cos(y[nt]*9+X[nt])),f[nt]+=Math.sin(y[nt]*5+X[nt])*6*ct;else if(Qt===3){v[nt]+=m[nt]*ct,Gt=v[nt];const K=.55+.45*Math.sin(y[nt]*26+X[nt]);Ot*=K,le*=K}else Qt===4?(bt=h[nt]+(_[nt]-h[nt])*(1-(1-Ft)*(1-Ft)),Ot=le=bt,Gt=0):(v[nt]+=m[nt]*ct,Gt=v[nt]);const O=Ft>.72?(1-Ft)/.28:1,U=nt*4,$=nt*2;yt[U]=d[nt],yt[U+1]=p[nt],yt[U+2]=Gt,yt[U+3]=b[nt],kt[$]=Ot,kt[$+1]=le,rt[U]=M[nt],rt[U+1]=S[nt],rt[U+2]=R[nt],rt[U+3]=Qt===4?O*(1-Ft):O}s.instanceCount=tt,tt>0&&(o.clearUpdateRanges(),o.addUpdateRange(0,tt*4),o.needsUpdate=!0,r.clearUpdateRanges(),r.addUpdateRange(0,tt*2),r.needsUpdate=!0,a.clearUpdateRanges(),a.addUpdateRange(0,tt*4),a.needsUpdate=!0),c.visible=tt>0}return{emit:Q,put:_t,update:mt,mesh:c,tex:e,max:t,get count(){return tt},clear(){tt=0,s.instanceCount=0,c.visible=!1}}}const bx=.26,Ho=24,mi=192,gd=.07,yx=4.2,Sx=1.7,wx=9,Ex=.25,_d={1:{name:"mensa",tail:"#e9a21a",head:"#fff4c8",core:"#ffffff",w:.2,shade:.86,coreFrac:.46,tip:"#fff1a0",accent:"#f5b21a"},2:{name:"spar",tail:"#9e1208",head:"#ff5a12",core:"#ffe27a",w:.22,shade:.76,ghosts:"#ff3a12",tip:"#ffb347",accent:"#ff5a1f",extra:"embers"},3:{name:"bib",tail:"#3a1f10",head:"#9b5a2c",core:"#fff0d2",w:.23,shade:.74,coreFrac:.5,tip:"#fbe9c6",accent:"#d9934f",extra:"steam"},4:{name:"spritzer",tail:"#1c8c22",head:"#b4f02a",core:"#fffca8",w:.23,shade:.8,tip:"#f4ff6a",accent:"#a6ec2a",extra:"bubbles"},5:{name:"pizza",tail:"#7c120a",head:"#ff3a26",core:"#fff3e0",w:.23,shade:.76,tip:"#5fe05a",accent:"#3fd14a",extra:"basil",ghosts:"#2fbf3a"},6:{name:"ball",tail:"#a8590a",head:"#ffd23a",core:"#fffbe6",w:.25,shade:.78,mode:2,tip:"#fff1a0",accent:"#ffd23a",extra:"glitter"},7:{name:"endlos",tail:"#ff3b6b",head:"#3fd0ff",core:"#ffffff",w:.25,shade:1,mode:1,tip:"#ffffff",accent:"rainbow",extra:"rainbow",ghosts:"#b04cff",bolt:!0}},Tx=[null,null,"#5aa8ff","#ffc81e","#ff7a12","#ff2414","rainbow"];function Ax(){return new Si({uniforms:{uTail:{value:new Wt},uHead:{value:new Wt},uCore:{value:new Wt},uInk:{value:Hu()},uInkW:{value:.045},uCoreFrac:{value:.42},uShade:{value:.8},uMode:{value:0},uTime:{value:0},uAlpha:{value:1},uGlow:{value:1.7},uGlowA:{value:.4},uHeat:{value:new Wt},uHeatA:{value:0},uHeatRain:{value:0}},vertexShader:`
      attribute vec2 aUV; attribute float aW;
      varying vec2 vUv; varying float vW; varying vec2 vWorld;
      void main() {
        vUv = aUV; vW = aW; vWorld = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform vec3 uTail, uHead, uCore, uInk, uHeat;
      uniform float uInkW, uCoreFrac, uShade, uMode, uTime, uAlpha, uGlow, uGlowA, uHeatA, uHeatRain;
      varying vec2 vUv; varying float vW; varying vec2 vWorld;
      vec3 hue(float h) {
        vec3 c = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
        return pow(c, vec3(2.2));
      }
      void main() {
        float u = vUv.x, v = vUv.y;
        float w = max(vW, 1e-4);
        float d = abs(v) * w * uGlow;               // world distance from the centre line
        float aa = max(fwidth(d), 1e-4) * 0.9;
        float cover = 1.0 - smoothstep(w - aa, w, d);
        float gl = clamp(1.0 - (d - w) / max(w * (uGlow - 1.0), 1e-4), 0.0, 1.0);
        float glow = uGlow > 1.01 ? gl * gl * uGlowA : 0.0;
        float inkW = min(uInkW, w * 0.42);
        float body = 1.0 - smoothstep(w - inkW - aa, w - inkW, d);
        float coreW = w * uCoreFrac * smoothstep(0.05, 0.7, u);
        float core = 1.0 - smoothstep(coreW - aa, coreW, d);
        vec3 col = mix(uTail, uHead, smoothstep(0.0, 1.0, u));
        if (uMode > 0.5 && uMode < 1.5) {          // halftone rainbow, cycling
          col = hue(fract(u * 1.3 - uTime * 0.9));
          vec2 g = fract(vWorld / 0.085) - 0.5;
          float r = 0.12 + 0.3 * abs(v);
          float dots = 1.0 - smoothstep(r - 0.06, r, length(g));
          col = mix(col, col * 0.45, dots * step(0.0, -v));
        } else if (uMode > 1.5) {                  // gold: metallic stripes
          float st = step(0.5, fract((vWorld.x + vWorld.y) * 3.0 - uTime * 1.4));
          col = mix(col, col * 1.25 + 0.05, st * 0.5 * (1.0 - abs(v)));
        }
        // combo heat: grade colour flows in from the head
        vec3 hc = uHeatRain > 0.5 ? hue(fract(u * 2.0 - uTime * 0.9)) : uHeat;
        col = mix(col, mix(hc * 0.55, hc, smoothstep(0.0, 0.8, u)), uHeatA);
        col *= mix(1.0, uShade, smoothstep(0.3, 0.38, v)); // hard two-tone shade on one side
        vec3 c = mix(uInk, col, body);
        c = mix(c, uCore, core);
        vec3 haloC = mix(mix(uHead, hc, uHeatA), vec3(1.0), 0.35);
        c = mix(haloC, c, cover);
        float alpha = max(cover, glow) * uAlpha * smoothstep(0.0, 0.16, u);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(c, alpha);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthTest:!1,extensions:{}})}function Rx(){const n=new Ge;n.setAttribute("position",new We(new Float32Array(mi*2*3),3).setUsage(wa)),n.setAttribute("aUV",new We(new Float32Array(mi*2*2),2).setUsage(wa)),n.setAttribute("aW",new We(new Float32Array(mi*2),1).setUsage(wa));const t=[];for(let e=0;e<mi-1;e++){const i=e*2;t.push(i,i+1,i+2,i+1,i+3,i+2)}return n.setIndex(t),n.setDrawRange(0,0),n}function vd(n,t,e,i,s,o=1){const r=n.attributes.position.array,a=n.attributes.aUV.array,l=n.attributes.aW.array;let c=0;for(let f=1;f<i;f++)c+=Math.hypot(t[f]-t[f-1],e[f]-e[f-1]);let u=0,d=0,p=1;for(let f=0;f<i;f++){f>0&&(u+=Math.hypot(t[f]-t[f-1],e[f]-e[f-1]));const g=Math.max(0,f-1),v=Math.min(i-1,f+1),m=t[v]-t[g],h=e[v]-e[g],_=Math.hypot(m,h);let x,y;_<1e-5?(x=d,y=p):(x=-h/_,y=m/_),f>0&&x*d+y*p<0&&(x=-x,y=-y),d=x,p=y;const w=c>0?u/c:1,b=s(w),M=b*o,S=f*6;r[S]=t[f]+x*M,r[S+1]=e[f]+y*M,r[S+2]=0,r[S+3]=t[f]-x*M,r[S+4]=e[f]-y*M,r[S+5]=0;const R=f*4;a[R]=w,a[R+1]=1,a[R+2]=w,a[R+3]=-1,l[f*2]=b,l[f*2+1]=b}return n.attributes.position.needsUpdate=!0,n.attributes.aUV.needsUpdate=!0,n.attributes.aW.needsUpdate=!0,n.setDrawRange(0,Math.max(0,i-1)*6),c}function ts(n,t){t=t-Math.floor(t);const e=i=>{const s=Math.min(1,Math.max(0,Math.abs((t*6+i)%6-3)-1));return Math.pow(s,2.2)};return n.setRGB(e(0),e(4),e(2))}function Px(n,t){const e=new Float32Array(Ho),i=new Float32Array(Ho),s=new Float32Array(Ho);let o=0,r=!1,a=-1,l=0,c=1,u=_d[1],d=0,p=0,f=0,g=0;const v=new Float32Array(mi),m=new Float32Array(mi);let h=0;const _=new Float32Array(mi),x=new Float32Array(mi),y=new te;y.position.z=yx,y.renderOrder=30,n.add(y);const w=V=>{const J=new B(Rx(),Ax());return J.frustumCulled=!1,J.renderOrder=V,y.add(J),J.visible=!1,J},b=[w(28),w(28),w(28)].map(V=>({mesh:V,age:9})),M=w(30),S=w(31);let R=0,A=0;const I=eu(t.tex);Ta(Yt.star,8,2,I.uniforms.uRect.value);const z=new B(new Ke(1,1),I);z.renderOrder=32,z.frustumCulled=!1,z.visible=!1,z.position.z=.01,y.add(z);const N=new Wt,X=new Wt("#ffffff"),q=new Wt,tt=new Wt,Q=new Wt,_t=new Wt,st=new Wt("#f5b21a"),mt={};for(const V of["#ffb347","#ffe27a","#ff3a12","#fff6e0","#fbe9c6","#e9d2b0","#d8ff6a","#fffca8","#3fd14a","#9cff6a","#1f9a2a","#ffffff","#ffd23a","#f5b21a","#9ff3ff"])mt[V]=new Wt(V);const ct=Tx.map(V=>V&&V!=="rainbow"?new Wt(V):null),yt=new Wt("#fff0a0");let kt=0,rt=-9,nt=0,Et=1;const Ft=new Wt("#ffffff");function bt(V){c=Math.max(1,Math.min(7,V|0||1)),u=_d[c],q.set(u.tail),tt.set(u.head),Q.set(u.core),_t.set(u.tip||"#ffe066"),u.accent!=="rainbow"&&st.set(u.accent);for(const Mt of[M,b[0].mesh,b[1].mesh,b[2].mesh]){const Ct=Mt.material.uniforms;Ct.uTail.value.copy(q),Ct.uHead.value.copy(tt),Ct.uCore.value.copy(Q),Ct.uShade.value=u.shade,Ct.uMode.value=u.mode||0,Ct.uCoreFrac.value=u.coreFrac||.42,Ct.uHeatA.value=0,Ct.uHeatRain.value=0}for(const Mt of b){const Ct=Mt.mesh.material.uniforms;u.ghosts&&(Ct.uTail.value.set(u.ghosts),Ct.uHead.value.set(u.ghosts)),Ct.uCoreFrac.value=.2,Ct.uMode.value=0}const J=S.material.uniforms;J.uTail.value.set("#7a5cff"),J.uHead.value.set("#9ff3ff"),J.uCore.value.set("#ffffff"),J.uInkW.value=.025,J.uCoreFrac.value=.45,J.uShade.value=1,J.uGlow.value=1,I.uniforms.uTint.value.copy(_t),kt=0,nt=0,Et=1}bt(1);function Ot(V,J){o===Ho&&(e.copyWithin(0,1),i.copyWithin(0,1),s.copyWithin(0,1),o--),e[o]=V,i[o]=J,s[o]=l,o++}const le={down(V,J){r=!0,a=-1,o=0,Ot(V,J),p=V,f=J,d=0,kt=0},move(V,J){if(!r)return;const Mt=Math.hypot(V-p,J-f);if(g+=Mt,p=V,f=J,o>0){l-s[o-1]>.05&&(s[o-1]=l-.016);const Ct=Math.hypot(V-e[o-1],J-i[o-1]);if(Ct<gd&&o>1){e[o-1]=V,i[o-1]=J,s[o-1]=l;return}if(Ct<gd)return}Ot(V,J)},up(){r&&(r=!1,a=l),kt=0},setSkin:bt,setCombo(V){V>kt&&(kt=V,rt=l)},get combo(){return kt},get skin(){return c},get skinName(){return u.name},accent(V){return u.accent==="rainbow"?ts(V,l*.35):V.copy(st)},clear(){o=0,h=0,r=!1,kt=0,nt=0,Et=1,M.visible=S.visible=z.visible=!1;for(const V of b)V.age=9,V.mesh.visible=!1},meshes:[M,S,z,b[0].mesh,b[1].mesh,b[2].mesh]};function Gt(){if(h=0,o<2)return;let V=0;for(let Mt=0;Mt<o-1;Mt++)V+=Math.hypot(e[Mt+1]-e[Mt],i[Mt+1]-i[Mt]);const J=Math.max(.12,V/(mi-o-2));for(let Mt=0;Mt<o-1;Mt++){const Ct=Math.max(0,Mt-1),Rt=Math.min(o-1,Mt+2),Vt=e[Ct],F=i[Ct],Nt=e[Mt],zt=i[Mt],Y=e[Mt+1],D=i[Mt+1],it=e[Rt],dt=i[Rt],pt=Math.hypot(Y-Nt,D-zt),T=Math.max(1,Math.min(12,Math.ceil(pt/J)));for(let E=0;E<T&&!(h>=mi-1);E++){const H=E/T,vt=H*H,ht=vt*H;v[h]=.5*(2*Nt+(-Vt+Y)*H+(2*Vt-5*Nt+4*Y-it)*vt+(-Vt+3*Nt-3*Y+it)*ht),m[h]=.5*(2*zt+(-F+D)*H+(2*F-5*zt+4*D-dt)*vt+(-F+3*zt-3*D+dt)*ht),h++}}v[h]=e[o-1],m[h]=i[o-1],h++}let Qt=1;const O=V=>{const J=Math.sin(Math.PI*Math.min(1,Math.pow(V,1.7))*.94+.03);return u.w*Qt*Et*Math.pow(Math.max(0,J),.75)+.004},U=V=>.085*Math.min(1,V*3)*(V>.9?(1-V)*10:1)+.012,$=(V=.3)=>Math.max(0,Math.min(h-1,Math.floor(h*(V+Math.random()*(1-V)))-1));function K(){const V=t.put,J=Math.random;switch(u.extra){case"embers":if(J()<.5){const Mt=J()*6.283,Ct=3+J()*5;N.copy(J()<.5?mt["#ffb347"]:mt["#ffe27a"]),V(v[h-1],m[h-1],Math.cos(Mt)*Ct,Math.sin(Mt)*Ct+2,.24,.05,.32,Yt.dot,N,-6,2.5,0,0,0,1,0)}break;case"steam":if(J()<.75){const Mt=$(.25);N.copy(J()<.5?mt["#fff6e0"]:mt["#e9d2b0"]),V(v[Mt]+(J()-.5)*.2,m[Mt],(J()-.5)*.8,1.2+J()*1.2,.34+J()*.12,.8,.7+J()*.3,Yt.puff,N,2.2,1.6,0,0,(J()-.5)*2,1,.12)}break;case"bubbles":if(J()<.6){const Mt=$(.3);N.copy(J()<.5?mt["#d8ff6a"]:mt["#fffca8"]),V(v[Mt]+(J()-.5)*.3,m[Mt]+(J()-.5)*.3,(J()-.5)*1.5,1.5+J()*2,.2+J()*.16,.12,.5+J()*.35,Yt.bubble,N,4,1.5,0,0,0,1,.06)}break;case"basil":for(let Mt=0;Mt<2;Mt++){const Ct=J()*6.283,Rt=6+J()*6,Vt=J()<.25;N.copy(Vt?mt["#1f9a2a"]:J()<.6?mt["#3fd14a"]:mt["#9cff6a"]);const F=Vt?$(.5):Mt===0?h-1:$(.5);Vt?V(v[F],m[F],Math.cos(Ct)*2,Math.sin(Ct)*2+1,.3,.16,.6,Yt.tri,N,-4,1.8,2,0,(J()-.5)*8,.8,.05):V(v[F],m[F],Math.cos(Ct)*Rt,Math.sin(Ct)*Rt,.34,.06,.26+J()*.12,Yt.streak,N,-6,3.5,1,1.1,0,1,0)}break;case"glitter":{const Mt=Math.min(4,1+Math.floor(d/12));for(let Ct=0;Ct<Mt;Ct++){const Rt=$(.3);N.copy(J()<.3?mt["#ffffff"]:J()<.5?mt["#ffd23a"]:mt["#f5b21a"]);const Vt=J()*6.283,F=1.5+J()*2.5;V(v[Rt],m[Rt],Math.cos(Vt)*F,Math.sin(Vt)*F+.5,.22+J()*.2,.05,.6+J()*.5,J()<.5?Yt.glitter:Yt.star,N,-4,1.4,3,0,(J()-.5)*8,1,.05)}}break;case"rainbow":{const Mt=1+(J()<.5?1:0);for(let Ct=0;Ct<Mt;Ct++){const Rt=$(.4);ts(N,l*.8+J()*.3);const Vt=J()*6.283;V(v[Rt],m[Rt],Math.cos(Vt)*3.5,Math.sin(Vt)*3.5,.22+J()*.16,.05,.5+J()*.35,Yt.star,N,-4,2,3,0,(J()-.5)*8,1,.05)}}break;default:if(J()<.2){N.copy(_t);const Mt=J()*6.283;V(v[h-1],m[h-1],Math.cos(Mt)*5,Math.sin(Mt)*5,.2,.04,.2,Yt.streak,N,-8,3,1,.8,0,1,0)}}if(kt>=3&&nt>.3){const Mt=kt>=6?3:kt>=5?2:1;for(let Ct=0;Ct<Mt;Ct++){kt>=6?ts(N,l*1.5+Ct*.33):N.copy(Ft),J()<.3&&N.copy(X);const Rt=J()*6.283,Vt=7+J()*7;V(v[h-1],m[h-1],Math.cos(Rt)*Vt,Math.sin(Rt)*Vt,.3+.03*kt,.05,.22,Yt.streak,N,-4,4,1,1.2,0,1,0)}}}function xt(V){l+=V;let J=0;for(;J<o&&l-s[J]>bx&&!(r&&J===o-1);)J++;J>0&&(e.copyWithin(0,J,o),i.copyWithin(0,J,o),s.copyWithin(0,J,o),o-=J);const Mt=V>0?g/V:0;g=0,Mt>=wx&&(rt=l),d+=(Mt-d)*Math.min(1,V*12);const Ct=a>=0?Math.max(0,1-(l-a)/.22):1;Qt=(.7+.55*Math.min(1,d/28))*(.35+.65*Ct),kt>0&&(!r||l-rt>Ex)&&(kt=0);const Rt=Math.min(6,kt),Vt=Rt>=2?Math.min(.95,.78+.05*(Rt-2)):0,F=Rt>=2?1+.16*(Rt-1):1,Nt=Math.min(1,V*(Vt>nt?22:5));nt+=(Vt-nt)*Nt,Et+=(F-Et)*Math.min(1,V*(F>Et?18:5)),Rt>=2&&Rt<6&&Ft.lerp(ct[Rt],Math.min(1,V*20));const zt=Rt>=6&&u.mode!==1;Rt>=6&&!zt&&Ft.lerp(yt,Math.min(1,V*20));{const pt=M.material.uniforms;pt.uHeat.value.copy(Ft),pt.uHeatA.value=nt,pt.uHeatRain.value=zt?1:0,pt.uCoreFrac.value=(u.coreFrac||.42)*(1-.25*nt)+.04*Math.max(0,Rt-2)*nt,pt.uGlowA.value=.4+.35*nt}Gt();const Y=l,D=h>=2;let it=0;D&&(it=vd(M.geometry,v,m,h,O,Sx)),M.visible=D&&it>.02,M.material.uniforms.uTime.value=Y;const dt=r&&M.visible;if(z.visible=dt&&d>2,z.visible){z.position.set(v[h-1],m[h-1],.01);const pt=(.42+.12*Math.sin(Y*15))*(.8+u.w*2)*Math.min(1,.5+d/30)*(1+.5*nt);z.scale.set(pt,pt,1),z.rotation.z=Y*9;const T=I.uniforms.uTint.value;u.accent==="rainbow"?ts(T,Y*.9):T.copy(_t),nt>.05&&(zt?ts(N,Y*1.5):N.copy(Ft),T.lerp(N,nt))}R+=V;for(const pt of b){pt.age+=V;const T=u.ghosts?Math.max(0,.5*(1-pt.age/.2)):0;pt.mesh.visible=T>.01,pt.mesh.material.uniforms.uAlpha.value=T,pt.mesh.material.uniforms.uTime.value=Y}if(u.ghosts&&M.visible&&R>.045&&d>4){R=0;const pt=b[A];A=(A+1)%b.length;const T=M.geometry,E=pt.mesh.geometry,H=T.attributes.position.array,vt=E.attributes.position.array,ht=T.attributes.aUV.array,wt=E.attributes.aUV.array,St=T.attributes.aW.array,ot=E.attributes.aW.array;for(let lt=0,It=h*6;lt<It;lt++)vt[lt]=H[lt];for(let lt=0,It=h*4;lt<It;lt++)wt[lt]=ht[lt];for(let lt=0,It=h*2;lt<It;lt++)ot[lt]=St[lt];E.attributes.position.needsUpdate=!0,E.attributes.aUV.needsUpdate=!0,E.attributes.aW.needsUpdate=!0,E.setDrawRange(0,T.drawRange.count),pt.age=0}if(S.visible=!!u.bolt&&M.visible&&h>3,S.visible){const pt=Math.floor(Y/.36);for(let T=0;T<h;T++){const E=Math.max(0,T-1),H=Math.min(h-1,T+1),vt=v[H]-v[E],ht=m[H]-m[E],wt=Math.hypot(vt,ht)||1,St=T%3===0?Math.sin(pt*12.9898+T*78.233)*43758.5453:0,ot=T%3===0?(St-Math.floor(St)-.5)*u.w*3.2*Math.min(1,.3+T/h):0;_[T]=v[T]-ht/wt*ot,x[T]=m[T]+vt/wt*ot}for(let T=0;T<h;T++)if(T%3!==0){const E=T-T%3,H=Math.min(h-1,E+3),vt=(T-E)/Math.max(1,H-E);_[T]=_[E]+(_[H]-_[E])*vt,x[T]=x[E]+(x[H]-x[E])*vt}vd(S.geometry,_,x,h,U)}dt&&d>3&&h>1&&K()}return le.update=xt,le.group=y,le.debug=()=>({points:o,samples:h,speed:d,skin:u.name,combo:kt,heat:+nt.toFixed(2),heatW:+Et.toFixed(2)}),le}const ur={rabatt:{type:"rabatt",label:"DOPPELT!",word:"DOPPELTE PUNKTE!",seconds:6},espresso:{type:"espresso",label:"ZEITLUPE!",word:"ESPRESSO!",seconds:5},happyhour:{type:"happyhour",label:"HAPPY HOUR!",word:"HAPPY HOUR!",seconds:5},feuerwerk:{type:"feuerwerk",label:"FEUERWERK!",word:"FEUERWERK!",seconds:0}},I0=["ZACK!","SCHNITT!","MAHLZEIT!","WUSCH!","KNUSPER!"],nu=[{min:0,name:"Ersti"},{min:60,name:"STEOP-Überlebende:r"},{min:140,name:"Im CBK gefangen"},{min:230,name:"SBWL-Held:in"},{min:320,name:"Mensa-Legende"},{min:400,name:"Sponsion!"}];function js(n){let t=nu[0].name;for(const e of nu)n>=e.min&&(t=e.name);return t}const Cx={id:"mensa",number:1,title:"STEOP",place:"Mensa",tagline:"Mittwoch ist Schnitzeltag",foods:["schnitzel","zitrone","semmel","kartoffel"],hazards:["pausenuhr"],power:null,goal:20,practice:3,spawn:{gap:[1.35,1.9],weights:{single:5,pair:3,fan:1},fanMax:3,peak:[.5,5.5],hazardChance:.16,hazardFromWave:4,maxHazards:1,maxOnScreen:4,pace:1,powerEvery:[12,18]},colors:{top:"#3f86e8",bottom:"#0d3b8c",stripe:"#f5b21a",dot:"#ffffff"},fxTier:1,fxBlade:1,unlockText:"NEU: Doppelte Punkte!",news:[["food","Schnitzel & Co."],["hazard","Pausenuhr"]]},Lx={id:"spar",number:2,title:"CBK",place:"SPAR im D2",tagline:"Sparieren",foods:["leberkaessemmel","wrap","energydose","apfel","mateflasche"],hazards:["scanner"],power:"rabatt",goal:28,spawn:{gap:[1.4,1.95],weights:{single:4,pair:3,fan:2},fanMax:4,peak:[.5,5.8],hazardChance:.2,hazardFromWave:3,maxHazards:2,maxOnScreen:5,pace:1.04,powerEvery:[12,18]},colors:{top:"#ff6b5e",bottom:"#b3261c",stripe:"#ffd24a",dot:"#ffffff"},fxTier:2,fxBlade:2,unlockText:"NEU: Espresso-Zeitlupe!",news:[["hazard","Scanner"],["power","-25 % = DOPPELT"]]},Ix={id:"bib",number:3,title:"SBWL",place:"Bib-Pause",tagline:"Nur kurz Kaffee",foods:["icedlatte","croissant","brezel","krapfen"],hazards:["macbook"],power:"espresso",goal:34,spawn:{gap:[1.3,1.8],weights:{single:4,pair:3,fan:3},fanMax:4,peak:[.5,5.8],hazardChance:.22,hazardFromWave:3,maxHazards:2,maxOnScreen:5,pace:1.07,powerEvery:[12,18]},colors:{top:"#c08a5a",bottom:"#4a2a17",stripe:"#f5b21a",dot:"#fbe9c6"},fxTier:3,fxBlade:3,unlockText:"NEU: Endlos-Tour ist offen!",news:[["hazard","MacBook"],["power","Espresso = ZEITLUPE"]]},Dx={id:"spritzer",number:4,title:"Prüfungswoche",place:"Spritzerstand",tagline:"Nur ein Spritzer",foods:["spritzer","kaesekrainer","pommes","brezel","zitrone"],hazards:["wecker"],power:"happyhour",goal:40,spawn:{gap:[1.2,1.7],weights:{single:3,pair:3,fan:3,stream:2},fanMax:5,peak:[.5,6],hazardChance:.25,hazardFromWave:3,maxHazards:2,maxOnScreen:6,pace:1.1,powerEvery:[12,18]},colors:{top:"#ffb347",bottom:"#d9541e",stripe:"#fff6e0",dot:"#ffffff"},fxTier:4,fxBlade:4,unlockText:"NEU: Riesenpizza-Boss!",news:[["hazard","Wecker"],["power","HAPPY HOUR"]]},Nx={id:"pizza",number:5,title:"Gruppenabgabe",place:"Pizzeria",tagline:"Wer macht die Einleitung?",foods:["tomate","mozzarella","champignon","paprika"],hazards:["chili"],power:null,goal:"boss",bossAfter:30,boss:"riesenpizza",bossHits:8,spawn:{gap:[1.1,1.6],weights:{single:3,pair:3,fan:3,stream:2},fanMax:5,peak:[.5,6],hazardChance:.26,hazardFromWave:3,maxHazards:2,maxOnScreen:6,pace:1.12,powerEvery:[12,18]},colors:{top:"#f0553f",bottom:"#2c7a3a",stripe:"#fff6e0",dot:"#ffffff"},fxTier:5,fxBlade:5,unlockText:"NEU: Feuerwerk & Walzer!",news:[["hazard","Chili"],["boss","Riesenpizza: 8 Schnitte"]]},Ux={id:"ball",number:6,title:"Sponsion",place:"WU Ball",tagline:"Alles Walzer!",foods:["sachertorte","sektglas","punschkrapferl","schokoerdbeere"],hazards:["kronleuchter"],power:"feuerwerk",goal:46,spawn:{gap:[1,1.5],weights:{single:3,pair:2,fan:3,stream:2,waltz:3},fanMax:5,peak:[.5,6],hazardChance:.28,hazardFromWave:3,maxHazards:2,maxOnScreen:7,pace:1.15,powerEvery:[12,18]},colors:{top:"#3a2a7a",bottom:"#120c2e",stripe:"#f5b21a",dot:"#f5b21a"},fxTier:6,fxBlade:6,unlockText:"",news:[["hazard","Kronleuchter"],["power","Feuerwerk"]]},io=[Cx,Lx,Ix,Dx,Nx,Ux],iu=n=>[...new Set(n)],Qs={id:"endlos",number:7,title:"Prüfungswoche ∞",place:"Campus-Tour",tagline:"Nächste Station: Überraschung",foods:iu(io.flatMap(n=>n.foods)),hazards:iu(io.flatMap(n=>n.hazards)),power:null,goal:null,endless:!0,visitBoss:"riesenpizza",tour:{first:"mensa",seconds:30,bossStation:34,specialEvery:3,bossHits:6,bossSeconds:13,bossBonus:30,bonusBase:4,bonusMax:15},spawn:{gap:[1.15,1.6],weights:{single:3,pair:3,fan:3,stream:2,waltz:2},fanMax:5,peak:[.5,6],hazardChance:.26,hazardFromWave:3,maxHazards:2,maxOnScreen:7,pace:1.08,powerEvery:[12,18],ramp:{pace:.0015,paceMax:1.45,gap:.006,gapMin:.55}},colors:{top:"#2f6fd6",bottom:"#17120e",stripe:"#e23b2e",dot:"#f5b21a"},fxTier:6,fxBlade:7,unlockText:"",news:[["food","7 Stationen"],["boss","Riesenpizza-Besuch"],["speed","Immer schneller"]]},on=[...io,Qs];for(const n of on)n.hazard=n.hazards[0],n.powers=iu(on.filter(t=>t.number<=n.number&&t.power).map(t=>t.power));Qs.powers=Object.keys(ur);const Ox={mensa:{pair:4,fan:3},spar:{pair:4},bib:{fan:4},spritzer:{stream:4},pizza:{fan:4,stream:3},ball:{waltz:5},endlos:{waltz:2}},gi=on.map(n=>({id:n.id,number:Qs.number,endless:!0,station:!0,title:n.title,place:n.endless?"Ganzer Campus":n.place,tagline:n.endless?"Alles gemischt":n.tagline,foods:n.foods,hazards:n.hazards,hazard:n.hazards[0],powers:n.endless||!n.power?Object.keys(ur):[n.power],colors:n.colors,fxBlade:n.fxBlade,fxTier:Qs.fxTier,spawn:{...Qs.spawn,weights:{...Qs.spawn.weights,waltz:0,...Ox[n.id]}}})),Md=n=>gi.find(t=>t.id===n)||gi[gi.length-1];function kx(n){return on[Math.max(1,Math.min(on.length,n|0))-1]}const Fx=io.length,zx=3,Bl=n=>n>zx,ir=io.flatMap(n=>[...n.hazards.map(t=>({type:t,kind:"hazard",level:n.number})),...n.number===4?[{type:"stream",kind:"wave",level:4}]:[],...n.number===6?[{type:"waltz",kind:"wave",level:6}]:[],...n.power?[{type:n.power,kind:"power",level:n.number}]:[]]),Hl=[[80,"Bronze"],[200,"Silber"],[400,"Gold"],[700,"Platin"],[1100,"Diamant"]].map(([n,t])=>({min:n,name:t})),Bx='"Impact","Haettenschweiler","Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif',xd=-1.5,bd=3.5,Go=4.6,Hx=4.8,yd=4.9,Gx=[0,.55,.8,1.05,1.35,1.65,2],Vx=[0,1.3,1.36,1.42,1.5,1.58,1.66],Wx=[0,.75,.86,1,1.12,1.24,1.38],Sd={crumbs:{n:16,cells:[Yt.crumbA,Yt.crumbB,Yt.crumbC,Yt.chunk],speed:[4,10],size:[.2,.44],grav:-24,drag:.6,spin:12,life:[.5,.95],dots:Yt.dot},juice:{n:15,cells:[Yt.drop],mode:1,stretch:.9,speed:[6,13],size:[.2,.36],grav:-26,drag:.4,life:[.45,.8],dots:Yt.dot},fizz:{n:14,cells:[Yt.bubble],speed:[2.5,7.5],size:[.16,.38],grav:3,drag:2.4,life:[.6,1.1],light:.35,dots:Yt.drop},cream:{n:12,cells:[Yt.cream,Yt.cream,Yt.dot],speed:[3,8],size:[.22,.44],grav:-20,drag:1,spin:4,life:[.5,.9],dots:Yt.dot},sauce:{n:14,cells:[Yt.drop,Yt.drop,Yt.cream],mode:1,stretch:1.1,speed:[5,12],size:[.2,.36],grav:-26,drag:.5,life:[.45,.85],dots:Yt.dot},sparks:{n:18,cells:[Yt.streak,Yt.streak,Yt.star],mode:1,stretch:1.4,speed:[8,18],size:[.2,.36],grav:-6,drag:2.6,life:[.25,.5],light:.5,dots:Yt.glitter},paper:{n:14,cells:[Yt.paper],mode:2,speed:[3,9],size:[.22,.36],aspect:.7,grav:-5,drag:2.6,spin:5,life:[.8,1.4],dots:Yt.tri},glass:{n:16,cells:[Yt.shard,Yt.shard,Yt.glitter],speed:[6,13],size:[.18,.36],grav:-22,drag:.5,spin:16,life:[.45,.8],light:.3,dots:Yt.glitter}},$x={paper:1,sparks:1,glass:1},wd=2.2,Ji={2:{text:"GENÜGEND!",color:"#4f9bff",size:.95,burst:!1,multC:"#4f9bff",life:.9},3:{text:"BEFRIEDIGEND!",color:"#f5b21a",size:1.2,burst:!1,multC:"#f5b21a",life:1,stretchY:1.15},4:{text:"GUT!",color:"#ff8a1a",size:1.9,burst:"#fff6e0",multC:"#ff8a1a",life:1.1},5:{text:"SEHR GUT!",color:"#e23b2e",size:1.75,burst:"#f5b21a",multC:"#e23b2e",life:1.25,stretchY:1.1},6:{text:`MIT
AUSZEICHNUNG!`,color:"rainbow",size:1.5,burst:"#0d3b8c",multC:"rainbow",life:1.5,stretchY:1.3}},su=n=>Ji[Math.max(2,Math.min(6,n|0))],Te=(n,t)=>n+Math.random()*(t-n),Tr=()=>(Math.random()+Math.random()+Math.random()-1.5)*.8;function Xx(){const i=document.createElement("canvas");i.width=i.height=2*256;const s=i.getContext("2d");for(let o=0;o<4;o++){const r=Oe(101+o*17);s.save(),s.translate(o%2*256+256/2,Math.floor(o/2)*256+256/2-18),s.scale(74,74);const a=9+Math.floor(r()*4),l=[],c=[],u=[];for(let f=0;f<a;f++){const g=f/a*Math.PI*2+r()*.3,v=r()<.3;l.push({a:g,ro:v?1.15+r()*.3:.82+r()*.22,ri:.55+r()*.12,spike:v})}for(let f=0;f<6;f++){const g=r()*Math.PI*2,v=1.15+r()*.35;c.push([Math.cos(g)*v,Math.sin(g)*v*.9,.05+r()*.09])}const d=2+Math.floor(r()*2);for(let f=0;f<d;f++)u.push([-.45+(f+r()*.6)*(.9/d),.95+r()*.45,.08+r()*.06]);En(s,f=>{const g=l.length,v=(m,h)=>[Math.cos(m.a)*h,Math.sin(m.a)*h*.92];for(let m=0;m<g;m++){const h=l[m],_=l[(m+1)%g],x=(h.a+(_.a<h.a?_.a+Math.PI*2:_.a))/2,y=(h.ri+_.ri)/2,[w,b]=[Math.cos(x)*y,Math.sin(x)*y*.92];if(m===0){const[R,A]=v(h,h.ri);f.moveTo(R,A)}const[M,S]=v(h,h.ro);h.spike?(f.lineTo(M,S),f.lineTo(w,b)):f.quadraticCurveTo(M*1.25,S*1.25,w,b)}f.closePath();for(const[m,h,_]of u)f.moveTo(m+_,.2),f.lineTo(m+_,h),f.arc(m,h,_,0,Math.PI,!1),f.lineTo(m-_,.2),f.closePath(),f.moveTo(m+_*1.4,h+_*2.6),f.arc(m,h+_*2.6,_*1.4,0,Math.PI*2);for(const[m,h,_]of c)f.moveTo(m+_,h),f.arc(m,h,_,0,Math.PI*2)},{ink:.07,shade:.12,shadeOff:[-.1,-.12],hi:f=>{f.fillStyle=Fn,f.beginPath(),f.ellipse(-.32,-.38,.17,.09,-.6,0,7),f.fill(),f.beginPath(),f.arc(-.08,-.52,.05,0,7),f.fill()}}),s.restore()}return sl(i)}function qx(){const i=document.createElement("canvas");i.width=i.height=2*256;const s=i.getContext("2d");for(let o=0;o<4;o++){const r=Oe(7+o*31);s.save(),s.translate(o%2*256+256/2,Math.floor(o/2)*256+256/2),s.scale(116,116);const a=11+Math.floor(r()*5),l=r()*6,c=Gu(a,1,.5,r,.42,l),u=c.map(([d,p])=>[d*.52,p*.52]);En(s,kn(c),{ink:.06,shade:0,hi:d=>{d.beginPath(),kn(u)(d),d.fillStyle=Fn,d.fill()}}),s.restore()}return sl(i)}const Yx=(n,t)=>"#"+new Wt(n).multiplyScalar(t).getHexString();function Zx(){const t=document.createElement("canvas");t.width=512*2,t.height=512;const e=t.getContext("2d");e.lineJoin="round",e.lineCap="round";for(let i=0;i<2;i++){const s=Oe(5+i*29),o=Gu(15,1,.74,s,.32,.2),r=512*.46;e.save(),e.translate(i*512+512/2,512/2);const a=l=>{e.beginPath(),o.forEach(([c,u],d)=>(d?e.lineTo:e.moveTo).call(e,c*r*l,u*r*l)),e.closePath()};a(1),e.fillStyle=cr,e.lineWidth=14,e.strokeStyle=cr,e.stroke(),e.fill(),e.save(),e.translate(-8,-8),a(.97),e.fillStyle=nr,e.fill(),e.restore(),e.save(),e.translate(-8,-8),a(.97),e.clip(),e.fillStyle=$a;for(let l=-512/2;l<512/2;l+=14)for(let c=-512/2+(l/14%2?7:0);c<512/2;c+=14){const u=c/512+.5+(l/512+.5)-1.05;u>0&&(e.beginPath(),e.arc(c,l,Math.min(6.5,u*11),0,7),e.fill())}e.restore(),e.globalAlpha=.3,a(.55),e.fillStyle=Fn,e.fill(),e.globalAlpha=1,e.restore()}return sl(t)}function jx(n,t){const e=t==="rainbow",i=/^[+\-x×]?\s*\d+$/.test(n)?84:120,s=`900 ${i}px ${Bx}`,o=String(n).split(`
`),r=document.createElement("canvas").getContext("2d");r.font=s;const a=Math.max(...o.map(b=>r.measureText(b).width),i*.5),l=i*1.02,c=.2,u=i*.32+l*o.length*c*.5,d=i*.3,p=Math.ceil(a+u*2),f=Math.ceil(l*o.length+d*2),g=document.createElement("canvas");g.width=p,g.height=f;const v=g.getContext("2d");v.lineJoin="round",v.lineCap="round",v.font=s,v.textAlign="center",v.textBaseline="middle";const m=e?"#000000":Yx(t,.8),h=f/2-l*(o.length-1)/2,_=i*.085,x=i*.2,y=b=>o.forEach((M,S)=>{const R=h+S*l;if(v.save(),v.setTransform(1,0,-c,1,p/2+c*R,0),b===0)v.translate(_,_),v.lineWidth=x,v.strokeStyle=vn,v.strokeText(M,0,R),v.fillStyle=vn,v.fillText(M,0,R);else if(b===1)v.lineWidth=x,v.strokeStyle=vn,v.strokeText(M,0,R);else if(e){const A=r.measureText(M).width/2,I=v.createLinearGradient(-A,0,A,0),z=["#ff3b3b","#ff9a1a","#ffe02a","#46d64a","#2fb4ff","#7a5cff","#ff4fd8"];z.forEach((X,q)=>I.addColorStop(q/(z.length-1),X)),v.fillStyle=I,v.fillText(M,0,R);const N=v.createLinearGradient(0,R-i*.45,0,R+i*.45);N.addColorStop(0,"rgba(255,255,255,0.35)"),N.addColorStop(.2,"rgba(255,255,255,0)"),N.addColorStop(.58,"rgba(0,0,0,0)"),N.addColorStop(.58,"rgba(0,0,0,0.22)"),N.addColorStop(1,"rgba(0,0,0,0.22)"),v.fillStyle=N,v.fillText(M,0,R)}else{const A=v.createLinearGradient(0,R-i*.45,0,R+i*.45);A.addColorStop(0,t),A.addColorStop(.58,t),A.addColorStop(.58,m),A.addColorStop(1,m),v.fillStyle=A,v.fillText(M,0,R)}v.restore()});y(0),y(1),y(2);const w=new dr(g);return w.colorSpace=nn,w.generateMipmaps=!1,w.minFilter=_n,w.magFilter=_n,{tex:w,w:p,h:f,px:i,lines:o.length}}const Kx=.5,Ed=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null,Vo=()=>!!(Ed&&Ed.matches);function Jx({scene:n,camera:t,stage:e}){e={w:e?.w||7.4,h:e?.h||16};let i=1,s=0;const o=xx(n,720),r=Px(n,o),a=o.put,l=new Ke(1,1),c=Xx(),u=qx();function d(P,k,W,j,G){const et=[];for(let At=0;At<P;At++){const ut=eu(k,{depthTest:G}),$t=new B(l,ut);$t.renderOrder=j,$t.visible=!1,$t.frustumCulled=!1,$t.position.z=W,n.add($t),et.push({mesh:$t,mat:ut,age:0,life:0,size:1,x:0,y:0,active:!1,rot:0,delay:0})}return et}const p=d(14,c,xd,-5,!0),f=d(16,u,bd,15,!1);let g=0,v=0,m=-1;const h=(P,k)=>{for(let j=0;j<P.length;j++){const G=P[(k+j)%P.length];if(!G.active)return G}let W=P[0];for(const j of P)j.age/j.life>W.age/W.life&&(W=j);return W},_=120,x=new Map,y=(P,k)=>{const W=P+"|"+k;let j=x.get(W);return j?(j.used=s,j):(j=jx(P,k),j.used=s,j.key=W,x.set(W,j),j)},w=Zx(),b=[];for(let P=0;P<8;P++){const k=eu(w),W=new B(l,k);W.renderOrder=38.5,W.visible=!1,W.frustumCulled=!1,W.position.z=Go-.01,n.add(W),b.push({mesh:W,mat:k,owner:null})}const M=[];for(let P=0;P<18;P++){const k=new Cn({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),W=new B(l,k);W.renderOrder=40,W.visible=!1,W.frustumCulled=!1,W.position.z=Go,n.add(W),M.push({mesh:W,mat:k,active:!1,age:0,life:1,x:0,y:0,w:1,h:1,tilt:0,echo:!1,delay:0,big:!1,back:null,bw:0,bh:0,spin:0})}const S=P=>{P.back&&(P.back.owner=null,P.back.mesh.visible=!1,P.back=null)},R=()=>{for(const k of b)if(!k.owner)return k;let P=b[0];for(const k of b)k.owner.age/k.owner.life>P.owner.age/P.owner.life&&(P=k);return S(P.owner),P};let A=0;const I={x:0,y:0,w:0,h:0,top:0,bottom:0},z=80,N=new Ge;N.setAttribute("position",new We(new Float32Array(z*9),3)),N.setAttribute("color",new We(new Float32Array(z*9),3));const X=new Cn({vertexColors:!0,side:tn,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),q=new B(N,X);q.renderOrder=45,q.visible=!1,q.frustumCulled=!1,q.position.z=Hx,n.add(q);const tt={age:0,life:.3,radial:!0,angle:0,active:!1},Q=new Cn({color:"#ffffff",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),_t=new B(l,Q);_t.renderOrder=50,_t.visible=!1,_t.frustumCulled=!1,_t.position.z=yd,n.add(_t);const st={age:0,life:.12,alpha:0,last:-9};let mt=0,ct=1,yt=0,kt=0,rt=0,nt=!1;const Et=new Wt,Ft=new Wt,bt=new Wt("#ffffff"),Ot=new Wt,le=new Wt(qt.gold),Gt=new Wt("#fff1a0"),Qt=new Wt(vn),O={};for(const P of[2,3,4,5])O[P]=new Wt(Ji[P].color);function U(P,k,W,j="#e9a23a",G=0,et=1,At=0){At>0&&r.setCombo(At);const ut=Sd[P]||Sd.crumbs;Ft.set(j||"#e9a23a"),r.accent(Ot);const $t=Gx[i],Ut=Vx[i],Dt=Math.round(ut.n*$t*Math.min(2,Math.max(.3,et))),re=Number.isFinite(G)?G:0,xe=(Kt,Ne,Fe,un)=>{const Xe=Math.random();let ze;Xe<.5?ze=re+Tr()*.45:Xe<.62?ze=re+Math.PI+Tr()*.4:ze=re+(Math.random()<.5?1:-1)*Math.PI/2+Tr()*.5;const qe=Te(ut.speed[0],ut.speed[1])*Fe*(.8+.2*et);un?Et.copy(Ot).lerp(bt,Math.random()*.25):(Et.copy(Ft).multiplyScalar(.82+Math.random()*.36),ut.light&&Et.lerp(bt,Math.random()*ut.light),P==="sparks"&&Math.random()<.4&&Et.copy(Math.random()<.5?bt:Gt));const Be=Te(ut.size[0],ut.size[1])*Ut*Ne;a(k+(Math.random()-.5)*.4,W+(Math.random()-.5)*.4,Math.cos(ze)*qe,Math.sin(ze)*qe+Te(1,4),Be,Be*.4,Te(ut.life[0],ut.life[1]),Kt,Et,ut.grav,ut.drag,Kt===Yt.drop||Kt===Yt.streak?1:ut.mode===2?2:0,ut.stretch||0,(Math.random()-.5)*(ut.spin||0)*2,ut.aspect||1,.05)};for(let Kt=0;Kt<Dt;Kt++)xe(ut.cells[Kt%ut.cells.length],1,1,!1);if(i>=2)for(let Kt=0;Kt<Math.round(5*$t);Kt++)xe(ut.dots,.45,1.25,Kt%2===0);if(i>=3&&Nt(k,W,.5+.08*i,Ot,!0),i>=4&&s-m>.12&&!$x[P]&&F(k,W,j,.75,!0),i>=5){for(let Kt=0;Kt<8;Kt++){const Ne=re+(Kt%2?1:-1)*Math.PI/2+Tr()*.35,Fe=Te(12,20);Et.copy(Kt%3?bt:Ot),a(k,W,Math.cos(Ne)*Fe,Math.sin(Ne)*Fe,Te(.3,.45),.05,Te(.18,.3),Yt.streak,Et,0,5,1,1.3,0,1,0)}a(k,W,0,0,.6,3.4+.4*(i-5),.28,Yt.ring,bt,0,0,4,0,0,1,0)}i>=6&&$(k,W,1)}function $(P,k,W=1,j){const G=Math.round(16*W);for(let et=0;et<G;et++){j==="rainbow"?et%4===0?Et.copy(bt):ts(Et,et/G+s*.3):j&&j.isColor?Et.copy(et%3===0?bt:j):Et.copy(et%4===0?bt:et%2?le:Gt);const At=Math.PI/2+Tr()*1.1,ut=Te(4,10);a(P+(Math.random()-.5)*.6,k+(Math.random()-.5)*.6,Math.cos(At)*ut,Math.sin(At)*ut,Te(.2,.38),.06,Te(.8,1.4),et%3?Yt.star:Yt.glitter,Et,-9,1.6,3,0,(Math.random()-.5)*10,1,.05)}}function K(P=1){const k=Math.round(26*P),W=e.h/2-wd;for(let j=0;j<k;j++)j%3===0?Et.copy(bt):ts(Et,j/k),a((Math.random()-.5)*e.w*.95,W-Math.random()*1.5,(Math.random()-.5)*1.5,-Te(1,4),Te(.22,.4),.08,Te(1,1.6),j%2?Yt.star:Yt.glitter,Et,-5,.8,3,0,(Math.random()-.5)*8,1,.08)}const xt=["#f5b21a","#e23b2e","#2f6fd6","#ffffff","#3fd14a","#ff8a1a"].map(P=>new Wt(P));function V(P=1){const k=Math.round(46*P*(Vo()?.35:1));for(let W=0;W<k;W++){const j=W%2?1:-1,G=Math.PI/2+j*Te(.12,.62),et=Te(13,25);Et.copy(xt[W%xt.length]),a(j*(e.w/2-.2),-e.h/2+.4,Math.cos(G)*et,Math.sin(G)*et,Te(.26,.42),.2,Te(1.3,2.1),W%4?Yt.paper:Yt.tri,Et,-11,1.1,2,0,(Math.random()-.5)*14,.7,.05)}}function J(P=4){const k=[qt.gold,qt.red,qt.blueLight,"#ffffff"];for(let W=0;W<P;W++)Nt((Math.random()-.5)*e.w*.7,Te(-.5,4.6),Te(1.5,2.3),k[W%4],!1,.12+W*.36)}function Mt(P,k){r.accent(Ot),Rt(P,k,1.1,Ot,.2)}function Ct(P,k){Et.copy(Math.random()<.4?bt:Gt),a(P+(Math.random()-.5)*2.2,k+(Math.random()-.5)*1.6,Math.random()-.5,Te(-.6,1),Te(.22,.4),.05,Te(.45,.8),Yt.star,Et,-2,1,3,0,(Math.random()-.5)*6,1,.05)}function Rt(P,k,W,j,G=.3){a(P,k,0,0,.6,W,G,Yt.ring,j,0,0,4,0,0,1,0)}function Vt(P,k,W,j,G,et,At){for(let ut=0;ut<W;ut++){const $t=ut/W*Math.PI*2+Math.random()*.3,Ut=et*Te(.7,1.2);j==="rainbow"?ts(Et,ut/W):Et.copy(j),ut%3===0&&Et.copy(bt),a(P,k,Math.cos($t)*Ut,Math.sin($t)*Ut,At*Te(.8,1.2),At*.15,Te(.3,.5),G,Et,G===Yt.streak?0:-8,3,G===Yt.streak?1:3,1.2,(Math.random()-.5)*8,1,0)}}function F(P,k,W="#e9a23a",j=1,G=!1){const et=h(p,g);g=(g+1)%p.length;const At=.85+.05*i;et.active=!0,et.age=0,et.life=2+Math.random()*.4,et.size=2.5*j*At*Te(.9,1.1),et.x=P,et.y=k,et.rot=(Math.random()-.5)*.5,Ta(Math.floor(Math.random()*4),2,2,et.mat.uniforms.uRect.value),et.mat.uniforms.uTint.value.set(W||"#e9a23a"),et.mesh.visible=!0,et.mesh.rotation.z=et.rot,m=s}function Nt(P,k,W=1,j,G=!1,et=0){const At=h(f,v);v=(v+1)%f.length,At.active=!0,At.age=-et,At.life=G?.2:.25,At.size=1.7*W*(G?1:.9+.04*i),At.x=P,At.y=k,At.rot=Math.random()*Math.PI*2,Ta(Math.floor(Math.random()*4),2,2,At.mat.uniforms.uRect.value),At.mat.uniforms.uTint.value.set(j||(G?qt.gold:"#ffffff")),At.mesh.visible=et<=0,et>0&&At.mesh.scale.set(.001,.001,1)}let zt=!1,Y=null;function D(P,k){const W=zt=/^[+\-x×]?\s*\d/.test(P),j=k.color||(W?qt.gold:"#ffffff");let G=k.burst??(!W&&i>=3);return G===!0&&(G=qt.gold),Y=G||null,y(P,j)}function it(P,k,W,j,G,et,At,ut,$t,Ut,Dt,re,xe){const Kt=M[A];if(A=(A+1)%M.length,S(Kt),Kt.active=!0,Kt.age=-($t||0),Kt.life=ut?.26:et,Kt.x=k,Kt.y=W,Kt.w=j,Kt.h=G,Kt.tilt=At,Kt.echo=ut,Kt.big=!!Ut,Kt.mat.map!==P.tex&&(Kt.mat.map||(Kt.mat.needsUpdate=!0),Kt.mat.map=P.tex),Kt.mat.opacity=0,Kt.mesh.renderOrder=ut?39:Ut?41:40,Kt.mesh.visible=!1,Dt&&!ut){const Ne=R();Ne.owner=Kt,Kt.back=Ne,Kt.bw=re,Kt.bh=xe,Kt.spin=(Math.random()-.5)*.3,Ne.mat.uniforms.uTint.value.set(Dt),Ta(Math.random()<.5?0:1,2,1,Ne.mat.uniforms.uRect.value),Ne.mesh.visible=!1,Ne.mesh.renderOrder=Ut?38.6:38.5}}function dt(P,k=0,W=0,j={}){if(P=String(P),j.combo>=2)return pt(j.combo,k,W,j);const G=D(P,j),et=zt,At=Y;let $t=.95*(j.raw?j.size??1:(j.size??(et?.7:1))*Wx[i])/G.px;const Ut=j.stretchY||1,Dt=G.w/(G.h*Ut),re=Dt>2.6?1.2:1.45,xe=Math.max(re,1.6/Dt);G.w*$t>e.w*.94&&($t=e.w*.94/G.w),At&&G.w*$t*xe>e.w*1.08&&($t=e.w*1.08/(G.w*xe));const Kt=G.w*$t,Ne=G.h*$t*Ut,Fe=At?Kt*xe:Kt,un=At?Math.max(Ne*(re>1.3?1.75:1.55),Fe*(re>1.3?.62:.5)):Ne,Xe=e.w/2-.15,ze=Math.min(Fe,e.w);ze/2<Xe?k=Math.min(Xe-ze/2,Math.max(-Xe+ze/2,k)):k=0;const qe=e.h/2-wd,Be=-e.h/2+.3;W=Math.min(W,qe-.45-un*.56-(j.topPad||0)),W=Math.max(W,Be+un*.5);const Qe=j.life??(et?.7:1),Pe=j.tilt??(Math.random()-.5)*.24,Ce=j.delay||0;return it(G,k,W,Kt,Ne,Qe,Pe,!1,Ce,j.big,At,Fe,un),(j.echo??(i>=4&&!et))&&it(G,k,W,Kt,Ne,Qe,Pe,!0,Ce,!1,null,0,0),i>=3&&/COMBO/i.test(P)&&!tt.active&&H(void 0,.5+.1*i),I.x=k,I.y=W,I.w=Fe,I.h=un,I.top=W+un/2,I.bottom=W-un/2,I}function pt(P,k,W,j={}){const G=su(P),et=Math.min(6,P),At=1+.05*(i-1),ut=.75+.1*i,$t="x"+P,Ut=dt(G.text,k,W,{raw:!0,size:G.size*At,color:G.color,burst:G.burst,life:G.life,tilt:j.tilt??(et>=4?-.1:(Math.random()-.5)*.16),echo:et>=4||et>=3&&i>=4,big:!0,topPad:.55,stretchY:G.stretchY||1}),Dt=Ut.x,re=Ut.y,xe=Ut.w,Kt=Ut.h,Ne=Ut.top,Fe=Ut.bottom,un=(.62+.1*et)*At,ze=e.w/2-(Dt+xe/2)>1,qe=ze?Dt+xe/2+.5:Math.min(e.w/2-.6,Dt+xe/2-.7),Be=ze?re+Kt*.2:Ne+.2-(G.burst?Kt*.18:0);dt($t,qe,Be,{raw:!0,size:un,color:G.multC,burst:!1,life:G.life,tilt:.22,echo:!1,delay:.06,big:!0});const Qe=et>=6?"rainbow":O[et],Pe=Dt,Ce=re;switch(et){case 2:Nt(Pe,Ce,.9,Ji[2].color,!1),Vt(Pe,Ce,Math.round(8*ut),Qe,Yt.dot,7,.22),rt=Math.min(1,rt+.12);break;case 3:Nt(Pe,Ce,1.35,Ji[3].color,!1),Rt(Pe,Ce,3.4,bt),Vt(Pe,Ce,Math.round(12*ut),Qe,Yt.star,9,.32),rt=Math.min(1,rt+.22),mt=Math.max(mt,.04);break;case 4:Nt(Pe,Ce,1.9,Ji[4].color,!1),Nt(Pe,Ce,1.1,"#ffffff",!1,.05),H(void 0,1),Rt(Pe,Ce,4.4,bt),Vt(Pe,Ce,Math.round(18*ut),Qe,Yt.streak,15,.42),rt=Math.min(1,rt+.35),mt=Math.max(mt,.06);break;case 5:vt("#fff4e8",.5,160),ht(.35,550),H(void 0,1.3),Nt(Pe,Ce,2.3,Ji[5].color,!1),Nt(Pe,Ce,1.4,"#ffffff",!1,.06),Rt(Pe,Ce,5.2,bt,.36),Vt(Pe,Ce,Math.round(24*ut),Qe,Yt.streak,17,.48),Vt(Pe,Ce,Math.round(8*ut),le,Yt.star,8,.36),$(Pe,Fe,.6*ut),rt=Math.min(1,rt+.6);break;default:vt("#ffffff",.75,240),ht(.25,900),H(void 0,1.6,le),Nt(Pe,Ce,2.7,qt.gold,!1),Nt(Pe,Ce,1.7,"#ffffff",!1,.07),Nt(Pe,Ce,2.2,"#2fb4ff",!1,.16),Rt(Pe,Ce,5.8,bt,.4),Rt(Pe,Ce,3.6,le,.5),Vt(Pe,Ce,Math.round(28*ut),"rainbow",Yt.streak,18,.5),$(Pe,Fe,1.6*ut,"rainbow"),K(ut),rt=Math.min(1,rt+.8);break}return i>=5&&et>=3&&Rt(Pe,Ce,2.4+.5*et,i>=6?le:bt,.42),I.x=Dt,I.y=re,I.w=xe,I.h=Kt,I.top=Ne,I.bottom=Fe,I}const T=Qt,E=bt;function H(P,k=1,W){if(Vo())return;const j=N.attributes.position.array,G=N.attributes.color.array,et=!Number.isFinite(P),At=e.w/2+.6,ut=e.h/2+.6,$t=Math.hypot(At,ut),Ut=Math.min(z,Math.round(30+34*Math.min(1.5,k))),Dt=W&&W.isColor?W:E;let re=0;const xe=(Kt,Ne,Fe,un,Xe,ze,qe)=>{const Be=re*9;j[Be]=Kt,j[Be+1]=Ne,j[Be+2]=0,j[Be+3]=Fe,j[Be+4]=un,j[Be+5]=0,j[Be+6]=Xe,j[Be+7]=ze,j[Be+8]=0;for(let Qe=0;Qe<3;Qe++)G[Be+Qe*3]=qe.r,G[Be+Qe*3+1]=qe.g,G[Be+Qe*3+2]=qe.b;re++};for(let Kt=0;Kt<Ut;Kt++){const Ne=Math.random()<.72?T:Dt,Fe=Te(.04,.16)*(.7+.3*k);if(et){const un=Kt/Ut*Math.PI*2+Te(-.04,.04),Xe=Math.cos(un),ze=Math.sin(un),Be=Math.min(At/Math.max(.001,Math.abs(Xe)),ut/Math.max(.001,Math.abs(ze)))*Te(.6,.86)-.4*k,Qe=$t*1.1;xe(Xe*Be,ze*Be,Xe*Qe-ze*Fe*4,ze*Qe+Xe*Fe*4,Xe*Qe+ze*Fe*4,ze*Qe-Xe*Fe*4,Ne)}else{const Xe=(Math.random()<.5?-1:1)*Te($t*.42,$t*1),ze=Te(2.5,7)*(.7+.3*k),qe=Te(-$t,$t);xe(qe+ze,Xe,qe,Xe-Fe*1.6,qe,Xe+Fe*1.6,Ne)}}N.setDrawRange(0,re*3),N.attributes.position.needsUpdate=!0,N.attributes.color.needsUpdate=!0,tt.active=!0,tt.age=0,tt.life=k>1.2?.4:.3,tt.radial=et,tt.angle=et?0:P,q.rotation.z=tt.angle,q.visible=!0,X.opacity=1}function vt(P="#fff",k=.6,W=120){s-st.last<Kx||(st.last=s,Vo()&&(k*=.3,W*=2),Q.color.set(P),st.age=0,st.life=Math.max(.02,W/1e3),st.alpha=k,_t.visible=!0,Q.opacity=k)}function ht(P,k){ct=Math.max(.02,P??.4),yt=kt=Math.max(0,(k||0)/1e3)}function wt(P){const k=Math.min(Math.max(P||0,0),.1);s+=k;const W=St(),j=k*W;mt=Math.max(0,mt-k),yt>0&&(yt-=k,yt<=0&&(yt=0,ct=1)),r.update(k),o.update(j>0?j:0);for(const G of p){if(!G.active)continue;G.age+=j;const et=G.age/G.life;if(et>=1){G.active=!1,G.mesh.visible=!1;continue}const At=G.age<.09?.55+.55*(G.age/.09):1.1-.1*Math.min(1,(G.age-.09)/.08),ut=1+.06*et;G.mesh.scale.set(G.size*At,G.size*At*ut,1),G.mesh.position.set(G.x,G.y-.15*et*G.size,xd),G.mat.uniforms.uAlpha.value=.92*(et>.55?1-(et-.55)/.45:1)}for(const G of f){if(!G.active||(G.age+=k,G.age<0))continue;G.mesh.visible=!0;const et=G.age/G.life;if(et>=1){G.active=!1,G.mesh.visible=!1;continue}const At=et<.25?.35+.95*(et/.25):et<.55?1.3-.3*((et-.25)/.3):1*(1-(et-.55)/.45*.6);G.mesh.scale.set(G.size*At,G.size*At,1),G.mesh.position.set(G.x,G.y,bd),G.mesh.rotation.z=G.rot+et*.25,G.mat.uniforms.uAlpha.value=et>.7?(1-et)/.3:1}for(const G of M){if(!G.active||(G.age+=k,G.age<0))continue;G.mesh.visible=!0;const et=G.age/G.life;if(et>=1){G.active=!1,G.mesh.visible=!1,S(G);continue}let At,ut,$t=G.y;if(G.echo){const Ut=Math.max(0,G.age-.06);At=Math.min(1,G.age/.06)*(1+Ut*1.8),ut=G.age<.06?0:.3*(1-et)}else{const Ut=Math.min(1,G.age/.42);At=G.age<.42?1-Math.pow(2,-9*Ut)*Math.cos(Ut*Math.PI*2.6):1,At=Math.max(.05,At);const Dt=Math.max(0,(et-.7)/.3);At*=1+.12*Dt,ut=1-Dt*Dt,$t+=.45*(1-Math.pow(1-Math.min(1,et*1.4),2)),G.big&&(At*=1+.03*Math.sin(G.age*15)*(1-et))}if(G.mesh.position.set(G.x,$t,Go),G.mesh.scale.set(G.w*At,G.h*At,1),G.mesh.rotation.z=G.tilt*(G.echo?1:1-.3*Math.min(1,G.age/.3)),G.mat.opacity=ut,G.back){const Ut=G.back,Dt=At*(1+.05*Math.min(1,G.age/.3));Ut.mesh.visible=!0,Ut.mesh.position.set(G.x,$t,Go-.01),Ut.mesh.scale.set(G.bw*Dt,G.bh*Dt,1),Ut.mesh.rotation.z=G.mesh.rotation.z+G.spin*Math.min(1,G.age/.4),Ut.mat.uniforms.uAlpha.value=ut}}if(tt.active){tt.age+=k;const G=tt.age/tt.life;if(G>=1)tt.active=!1,q.visible=!1;else if(X.opacity=G<.15?G/.15:1-Math.pow((G-.15)/.85,1.5),tt.radial){const et=1.06-.1*G;q.scale.set(et,et,1),q.position.x=q.position.y=0}else q.scale.set(1,1,1),q.position.x=-Math.cos(tt.angle)*G*3,q.position.y=-Math.sin(tt.angle)*G*3}if(_t.visible){st.age+=k;const G=st.age/st.life;G>=1?(_t.visible=!1,Q.opacity=0):Q.opacity=st.alpha*Math.pow(1-G,1.6),_t.scale.set(e.w+4,e.h+4,1)}if(t){if(rt>0){rt=Math.max(0,rt-1.2*k);const G=Vo()?0:rt*rt,et=s*28;t.position.x=.85*G*(ri(et,.5,1.5,3)*2-1),t.position.y=.85*G*(ri(et,7.5,3.5,5)*2-1),t.rotation.z=.035*G*(ri(et,13.5,9.5,9)*2-1),nt=!0}else nt&&(t.position.x=0,t.position.y=0,t.rotation.z=0,nt=!1);_t.position.set(t.position.x,t.position.y,yd)}}function St(){if(mt>0)return 0;if(yt>0){const P=Math.min(1,yt/Math.min(.25,kt*.3||.25));return 1+(ct-1)*P}return 1}function ot(){o.clear(),r.clear();for(const P of[p,f,M])for(const k of P)k.active=!1,k.mesh.visible=!1;for(const P of M)P.back=null;for(const P of b)P.owner=null,P.mesh.visible=!1;tt.active=!1,q.visible=!1,_t.visible=!1,Q.opacity=0,mt=0,yt=0,ct=1,rt=0,t&&nt&&(t.position.x=0,t.position.y=0,t.rotation.z=0,nt=!1)}function lt(){const P=[],k=(W,j)=>P.push(D(W,j));for(let W=2;W<=6;W++){const j=Ji[W];k(j.text,{color:j.color,burst:j.burst})}for(let W=2;W<=9;W++)k("x"+W,{color:su(W).multC,burst:!1});for(let W=1;W<=8;W++)k("+"+W,{color:"#ffffff"});for(const W of[2,3,4,6,8,10,12])k("+"+W,{color:qt.gold});for(let W=1;W<=8;W++)k("x"+W,{color:"#ffffff"});for(const W of I0)k(W,{color:qt.gold});for(const W in ur)k(ur[W].word,{color:qt.gold});k("AUTSCH!",{color:qt.red}),k("WALZER!",{color:qt.gold}),k("X",{color:qt.red}),k("RIESENPIZZA!",{color:qt.red}),k("MAHLZEIT!",{color:qt.gold});for(const W of["LÄUFT!","STABIL!","STREBER!","VORZUG!","LEGENDE!","SATT!","GOLD!","REKORD!"])k(W,{color:qt.gold});return k("KNAPP!",{color:"#ffffff"}),k("NUR ÜBUNG",{color:"#ffffff"}),k("GLÜCK GEHABT!",{color:"#ffffff"}),k("LOS!",{color:"#ffffff"}),k("GERADE NOCH!",{color:"#ffffff"}),k("NOCH 1!",{color:qt.red}),P}function It(P){const k=new Set(lt());if(x.size>_){const W=[...x.values()].filter(j=>!k.has(j)).sort((j,G)=>j.used-G.used);for(let j=0;j<W.length&&x.size>_;j++)W[j].tex.dispose(),x.delete(W[j].key)}if(P)try{for(const et of k)P.initTexture(et.tex);for(const et of[o.tex,c,u,w])P.initTexture(et);const W=k.values().next().value.tex;for(const et of M)et.mat.map||(et.mat.map=W,et.mat.needsUpdate=!0);const j=[o.mesh,q,_t,...r.meshes];for(const et of[p,f,M,b])for(const At of et)j.push(At.mesh);const G=j.map(et=>et.visible);for(const et of j)et.visible=!0;P.compile(n,t),j.forEach((et,At)=>{et.visible=G[At]})}catch{}}return{trail:r,burst:U,splat:(P,k,W,j=1)=>F(P,k,W,j,!1),word:dt,starburst:(P,k,W=1,j)=>Nt(P,k,W,j,!1),combo:(P,k,W,j)=>pt(P,k,W,j),speedLines:H,flash:vt,sparkleShower:$,prewarm:It,confetti:V,fireworks:J,touch:Mt,glint:Ct,shake(P){rt=Math.min(1,rt+Math.max(0,P||0))},hitStop(P){mt=Math.max(mt,(P||0)/1e3)},slowMo:ht,setTier(P){i=Math.max(1,Math.min(6,Math.round(P)||1))},get tier(){return i},get timeScale(){return St()},update:wt,resize(P){P&&(e.w=P.w||e.w,e.h=P.h||e.h)},clear:ot,stats(){return{particles:o.count,splats:p.filter(P=>P.active).length,stars:f.filter(P=>P.active).length,words:M.filter(P=>P.active).length,wordTextures:x.size,wordMB:+([...x.values()].reduce((P,k)=>P+k.w*k.h,0)*4/1048576).toFixed(1),trail:r.debug()}}}}const Qx=Object.freeze(Object.defineProperty({__proto__:null,GRADES:Ji,createFx:Jx,gradeFor:su},Symbol.toStringTag,{value:"Module"})),ue="#17120e";function Vu(n){let t=n>>>0||1;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function ru(n=1,t=14,e=96,i=62,s=.16){const o=Vu(n),r=[];for(let a=0;a<t*2;a++){const l=a/(t*2)*Math.PI*2-Math.PI/2+(o()-.5)*.12,c=(a%2?i:e)*(1-s/2+o()*s);r.push((Math.cos(l)*c).toFixed(1)+","+(Math.sin(l)*c*.82).toFixed(1))}return r.join(" ")}function Wo({seed:n=1,spikes:t=14,fill:e="#f5b21a",inner:i="#ffd54f",cls:s=""}={}){const o=ru(n,t),r=ru(n+7,t,70,48,.2);return`<svg class="${s}" viewBox="-110 -100 224 196" preserveAspectRatio="none" aria-hidden="true">
    <polygon points="${o}" transform="translate(7 8)" fill="${ue}"/>
    <polygon points="${o}" fill="${e}" stroke="${ue}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="${r}" fill="${i}" opacity=".85"/>
  </svg>`}function tb(n){const t=n.length,e=s=>s.toFixed(1);let i=`M${e(n[0][0])} ${e(n[0][1])}`;for(let s=0;s<t;s++){const o=n[(s-1+t)%t],r=n[s],a=n[(s+1)%t],l=n[(s+2)%t];i+=`C${e(r[0]+(a[0]-o[0])/6)} ${e(r[1]+(a[1]-o[1])/6)} ${e(a[0]-(l[0]-r[0])/6)} ${e(a[1]-(l[1]-r[1])/6)} ${e(a[0])} ${e(a[1])}`}return i+"Z"}function D0(n,t,e,i,s,o=34,r=.07){const a=Vu(s),l=[];for(let c=0;c<o;c++){const u=c/o*Math.PI*2,p=(1+.09*Math.sin(u*2+.6)+.06*Math.sin(u*3+1.9))*(1+(c%2?-r:r*.4)+(a()-.5)*r);l.push([n+Math.cos(u)*e*p,t+Math.sin(u)*i*p])}return tb(l)}const Td=D0(50,33,45,25,9),eb=D0(46,28,33,15,4,24,.09);let N0="";{const n=Vu(77);for(let t=0;t<26;t++){const e=n()*Math.PI*2,i=Math.sqrt(n()),s=50+Math.cos(e)*38*i,o=34+Math.sin(e)*19*i;N0+=`<circle cx="${s.toFixed(1)}" cy="${o.toFixed(1)}" r="${(1.1+n()*1.9).toFixed(1)}" fill="${n()<.6?"#b45a12":"#ffe2a0"}"/>`}}const ou=(n="")=>`<svg class="${n}" viewBox="0 0 100 66" aria-hidden="true">
  <path d="${Td}" fill="${ue}" transform="translate(3 4)"/>
  <path d="${Td}" fill="#e3801f" stroke="${ue}" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="${eb}" fill="#f5a83a"/>
  <path d="M22 22C30 15 44 13 56 15" fill="none" stroke="#ffd98a" stroke-width="3.5" stroke-linecap="round"/>
  ${N0}
</svg>`,nb=(n="")=>`<svg class="${n}" viewBox="0 0 64 42" aria-hidden="true">
  <path d="M5 7A27 27 0 0 0 59 7Z" fill="${ue}" transform="translate(3 4)"/>
  <path d="M5 7A27 27 0 0 0 59 7Z" fill="#ffd21f" stroke="${ue}" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M12 9A20 20 0 0 0 52 9Z" fill="#fff3a6"/>
  <g stroke="#f0b400" stroke-width="2.6" stroke-linecap="round"><path d="M32 9L32 28"/><path d="M32 9L18 22"/><path d="M32 9L46 22"/></g>
</svg>`,Pi=(n=!1)=>`<svg class="st-tray${n?" is-x":""}" viewBox="0 0 60 40" aria-hidden="true">
  <rect x="5" y="6" width="52" height="31" rx="7" fill="${ue}"/>
  <rect x="2" y="3" width="52" height="31" rx="7" fill="#d5dde8" stroke="${ue}" stroke-width="3.5"/>
  <rect x="8" y="9" width="40" height="19" rx="4" fill="#f4f7fb" stroke="#8d9bb0" stroke-width="2"/>
  <g class="st-tray__food">
    <path d="M12 21C10 15 16 12 21 13C26 11 31 13 32 17C33 23 27 25 22 24C17 26 13 25 12 21Z" fill="#e9962b" stroke="${ue}" stroke-width="2.2"/>
    <circle cx="38" cy="16" r="4" fill="#ffe066" stroke="${ue}" stroke-width="2"/>
    <circle cx="42" cy="22" r="3.4" fill="#ffe066" stroke="${ue}" stroke-width="2"/>
  </g>
  <g class="st-tray__x" stroke-linecap="round">
    <path d="M12 6L48 32M48 6L12 32" stroke="${ue}" stroke-width="10"/>
    <path d="M12 6L48 32M48 6L12 32" stroke="#e23b2e" stroke-width="5.5"/>
  </g>
</svg>`,ib=()=>`<svg class="st-lock" viewBox="0 0 40 46" aria-hidden="true">
  <path d="M11 20V14a9 9 0 0 1 18 0v6" fill="none" stroke="${ue}" stroke-width="5"/>
  <rect x="5" y="19" width="30" height="24" rx="5" fill="#9aa3b0" stroke="${ue}" stroke-width="4"/>
  <circle cx="20" cy="30" r="3.5" fill="${ue}"/><path d="M20 31v6" stroke="${ue}" stroke-width="3.5" stroke-linecap="round"/>
</svg>`,Ad=n=>`<svg viewBox="0 0 48 48" aria-hidden="true">
  <path d="M8 18h8l11-9v30l-11-9H8z" fill="#fff" stroke="${ue}" stroke-width="4" stroke-linejoin="round"/>
  ${n?'<path d="M32 18l10 12M42 18L32 30" stroke="#e23b2e" stroke-width="4.5" stroke-linecap="round"/>':`<path d="M32 17c4 4 4 10 0 14M37 12c7 7 7 17 0 24" fill="none" stroke="${ue}" stroke-width="4" stroke-linecap="round"/>`}
</svg>`,sb=()=>`<svg viewBox="0 0 40 40" aria-hidden="true">
  <rect x="9" y="8" width="8" height="24" rx="2" fill="#fff" stroke="${ue}" stroke-width="3"/>
  <rect x="23" y="8" width="8" height="24" rx="2" fill="#fff" stroke="${ue}" stroke-width="3"/>
</svg>`,rb=(n="")=>`<svg class="${n}" viewBox="0 0 100 100" aria-hidden="true">
  <polygon points="50,6 62,36 95,38 69,59 78,93 50,74 22,93 31,59 5,38 38,36" transform="translate(4 5)" fill="${ue}"/>
  <polygon points="50,6 62,36 95,38 69,59 78,93 50,74 22,93 31,59 5,38 38,36" stroke="${ue}" stroke-width="6" stroke-linejoin="round" class="st-star__fill"/>
  <path d="M40 40L50 16L56 34Z" fill="#fff" opacity=".55" class="st-star__hi"/>
</svg>`,Rd=(n=!1)=>{let t="";for(let e=0;e<6;e++){const i=(200+e*26)*Math.PI/180,s=50+Math.cos(i)*34,o=52+Math.sin(i)*40,r=200+e*26+90+25;t+=`<ellipse cx="${s.toFixed(1)}" cy="${(100-o).toFixed(1)}" rx="6" ry="12" transform="rotate(${-r} ${s.toFixed(1)} ${(100-o).toFixed(1)})" fill="#f5b21a" stroke="${ue}" stroke-width="3"/>`}return`<svg class="st-laurel" viewBox="0 0 60 100" aria-hidden="true"${n?' style="transform:scaleX(-1)"':""}>
    <path d="M26 92C10 70 10 32 26 10" fill="none" stroke="${ue}" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(-24 0)">${t}</g>
  </svg>`};function ob(n){switch(n){case"hazard":return`<svg viewBox="0 0 44 44" aria-hidden="true">
      <rect x="6" y="6" width="32" height="32" rx="7" fill="#2f6fd6" stroke="${ue}" stroke-width="4"/>
      <circle cx="22" cy="22" r="13" fill="none" stroke="#e23b2e" stroke-width="5"/>
      <path d="M13 13L31 31" stroke="#e23b2e" stroke-width="5" stroke-linecap="round"/></svg>`;case"power":return`<svg viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="18" fill="#f5b21a" stroke="${ue}" stroke-width="4"/>
      <path d="M25 7L13 25h9l-3 12 12-18h-9z" fill="#fff" stroke="${ue}" stroke-width="3" stroke-linejoin="round"/></svg>`;case"boss":return`<svg viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="18" fill="#e9962b" stroke="${ue}" stroke-width="4"/>
      <circle cx="22" cy="22" r="13" fill="#ffd966"/>
      <g fill="#e23b2e" stroke="${ue}" stroke-width="2"><circle cx="16" cy="17" r="3.5"/><circle cx="27" cy="15" r="3"/><circle cx="25" cy="27" r="3.5"/><circle cx="15" cy="27" r="2.6"/></g></svg>`;case"speed":return`<svg viewBox="0 0 44 44" aria-hidden="true">
      <path d="M6 14h16M3 22h22M6 30h16" stroke="${ue}" stroke-width="4" stroke-linecap="round"/>
      <path d="M26 10l14 12-14 12z" fill="#e23b2e" stroke="${ue}" stroke-width="3.5" stroke-linejoin="round"/></svg>`;default:return ou("st-ico-food")}}const Gl="-7 -6 134 92",Vl={swipe:()=>`<svg viewBox="${Gl}" aria-hidden="true">
    <g transform="translate(6 18) rotate(-12 26 22)"><path d="M4 26C1 14 14 6 26 8C34 6 40 9 42 14L32 40C22 44 8 40 4 26Z" fill="#e9962b" stroke="${ue}" stroke-width="4" stroke-linejoin="round"/><path d="M42 14L32 40" stroke="#fbe9c6" stroke-width="3"/></g>
    <g transform="translate(58 8) rotate(10 26 22)"><path d="M10 8C20 2 40 4 48 14C56 26 46 40 32 40C22 42 14 40 4 34Z" fill="#e9962b" stroke="${ue}" stroke-width="4" stroke-linejoin="round"/><path d="M10 8L4 34" stroke="#fbe9c6" stroke-width="3"/></g>
    <path d="M4 70C40 56 80 34 116 8" fill="none" stroke="${ue}" stroke-width="9" stroke-linecap="round"/>
    <path d="M4 70C40 56 80 34 116 8" fill="none" stroke="#f5b21a" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 60C56 48 84 30 112 10" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,combo:()=>`<svg viewBox="${Gl}" aria-hidden="true">
    <polygon points="${ru(5,10,40,26)}" transform="translate(88 24) scale(.8)" fill="#e23b2e" stroke="${ue}" stroke-width="5"/>
    <text x="88" y="30" text-anchor="middle" font-family="Impact,Haettenschweiler,'Arial Narrow Bold','HelveticaNeue-CondensedBlack','Avenir Next Condensed',sans-serif" font-weight="900" font-size="17" fill="#fff" stroke="${ue}" stroke-width="1">x3</text>
    <circle cx="20" cy="56" r="12" fill="#ffd21f" stroke="${ue}" stroke-width="4"/>
    <circle cx="46" cy="46" r="12" fill="#f0c27a" stroke="${ue}" stroke-width="4"/><path d="M40 42q6 4 12 0" stroke="${ue}" stroke-width="2.5" fill="none"/>
    <path d="M60 62c-2-8 6-12 12-11 6-2 12 2 11 8-1 7-8 8-12 7-6 2-10 0-11-4z" fill="#e9962b" stroke="${ue}" stroke-width="4"/>
    <path d="M4 72L104 36" stroke="${ue}" stroke-width="8" stroke-linecap="round"/>
    <path d="M4 72L104 36" stroke="#f5b21a" stroke-width="4" stroke-linecap="round"/></svg>`,hazard:()=>`<svg viewBox="${Gl}" aria-hidden="true">
    <rect x="10" y="16" width="44" height="50" rx="8" fill="#2f6fd6" stroke="${ue}" stroke-width="4" transform="rotate(-8 32 41)"/>
    <circle cx="32" cy="41" r="13" fill="#fff" stroke="${ue}" stroke-width="3" transform="rotate(-8 32 41)"/>
    <path d="M32 33v9l6 4" stroke="${ue}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M70 22c10-10 26-6 30 6 6 16-6 34-20 40-6 2-10-2-8-6 8-10 10-22 4-30-4-6-10-6-6-10z" fill="#e23b2e" stroke="${ue}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M76 18c-2-6 2-12 8-12" stroke="#2f9e44" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="60" cy="40" r="34" fill="none" stroke="${ue}" stroke-width="9"/>
    <circle cx="60" cy="40" r="34" fill="none" stroke="#e23b2e" stroke-width="5"/>
    <path d="M36 16L84 64" stroke="${ue}" stroke-width="9" stroke-linecap="round"/>
    <path d="M36 16L84 64" stroke="#e23b2e" stroke-width="5" stroke-linecap="round"/></svg>`},zn=[{id:"mensa",title:"STEOP",place:"Mensa",tagline:"Mittwoch ist Schnitzeltag",news:[["food","Schnitzel & Co."],["hazard","Pausenuhr"]]},{id:"spar",title:"CBK",place:"SPAR im D2",tagline:"Sparieren",news:[["hazard","Scanner"],["power","-25 % = DOPPELT"]]},{id:"bib",title:"SBWL",place:"Bib-Pause",tagline:"Nur kurz Kaffee",news:[["hazard","MacBook"],["power","Espresso = ZEITLUPE"]]},{id:"spritzer",title:"Prüfungswoche",place:"Spritzerstand",tagline:"Nur ein Spritzer",news:[["hazard","Wecker"],["power","HAPPY HOUR"]]},{id:"pizza",title:"Gruppenabgabe",place:"Pizzeria",tagline:"Wer macht die Einleitung?",news:[["hazard","Chili"],["boss","Riesenpizza: 8 Schnitte"]]},{id:"ball",title:"Sponsion",place:"WU Ball",tagline:"Alles Walzer!",news:[["hazard","Kronleuchter"],["power","Feuerwerk"]]},{id:"endlos",title:"Prüfungswoche ∞",place:"Campus-Tour",tagline:"Nächste Station: Überraschung",news:[["food","7 Stationen"],["boss","Riesenpizza-Besuch"],["speed","Immer schneller"]]}],so=["Ersti","STEOP-Überlebende:r","Im CBK gefangen","SBWL-Held:in","Mensa-Legende","Sponsion!"],ab={pizza:"PIZZA!",rabatt:"DOPPELT!",double:"DOPPELT!",espresso:"ZEITLUPE!",slowmo:"ZEITLUPE!",happyhour:"HAPPY HOUR!",frenzy:"HAPPY HOUR!",feuerwerk:"FEUERWERK!"},lb=["food","hazard","power","boss","speed"],rn=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),dn=n=>Math.round(+n||0).toLocaleString("de-AT"),cb=n=>n.replace(/(Prüfungs|Gruppen)(?=[a-zäöü])/g,"$1­"),Ks=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function ub(){try{if(window.top===window)return!1;const n=window.top;return Math.abs(n.innerWidth-innerWidth)<3&&Math.abs(n.innerHeight-innerHeight)<3}catch{return innerWidth<820}}const U0=(n,t,e)=>`${dn(n)} ${n===1?t:e}`;function fb(n){const t=Math.max(1,Math.min(3,n.stars|0||1));if(t===3)return"Fehlerfrei! So ein Streber.";const e=(n.strikes|0)-(t===2?0:1);return e>0?`${U0(e,"Fehlversuch","Fehlversuche")} weniger = ${t+1} Sterne!`:`Ab ${t===2?90:70} % Treffer = ${t+1} Sterne!`}function $o(n){let t=0;if(typeof n=="number")t=n;else if(typeof n=="string")t=Math.max(0,zn.findIndex(r=>r.id===n));else if(n&&typeof n=="object"){const r=zn.findIndex(a=>a.id===n.id);r>=0?t=r:Number.isFinite(n.num??n.number??n.n)?t=(n.num??n.number??n.n)-1:Number.isFinite(n.index)&&(t=n.index)}t=Math.min(zn.length-1,Math.max(0,t|0));const e=zn[t],i=n&&typeof n=="object"?n:{};let s=e.news;const o=i.news||i.newItems||i.new;return Array.isArray(o)&&o.length&&(s=o.map(r=>Array.isArray(r)?r:[r.kind||"food",r.label||r.name||r.type||""])),{i:t,num:t+1,id:i.id||e.id,title:i.title||e.title,place:i.place||e.place,tagline:(i.tagline||e.tagline).replace(/^["„“]+|["“”]+$/g,""),news:s}}function db(n,t){const e=so.indexOf(n);return e>=0?e:Math.max(0,Math.min(so.length-1,Math.floor((+t||0)/400)))}const Sn=(n,t,e="st-btn--gold",i="")=>`<button type="button" class="st-btn ${e}" data-act="${n}" ${i}><span>${t}</span></button>`;function Pd(n,t={}){const e=t,i=document.createElement("div");i.className="stui",getComputedStyle(n).position==="static"&&i.classList.add("stui--fixed");const s=()=>i.classList.toggle("is-framed",ub());s(),addEventListener("resize",s),n.style.pointerEvents="none",n.appendChild(i);let o={unlocked:1,best:{},total:0,muted:!1},r=!1,a=null,l=null,c=null,u=0;const d=(Y,D="")=>{const it=document.createElement("section");return it.className="st-screen "+Y,it.innerHTML=D,i.appendChild(it),it},p=d("st-hud",`
    <div class="st-hud__top">
      <div class="st-score"><span class="st-score__ico">${ou()}</span><b class="st-score__n">0</b></div>
      <div class="st-combo" aria-hidden="true"></div>
      <div class="st-trays">${Pi()}${Pi()}${Pi()}</div>
    </div>
    <div class="st-hud__row">
      <div class="st-prog">
        <span class="st-prog__title"></span>
        <div class="st-prog__bar"><i class="st-prog__fill"></i><b class="st-prog__txt">0 / 0</b></div>
      </div>
      <button type="button" class="st-icon-btn st-pausebtn" data-act="pause" aria-label="Pause">${sb()}</button>
    </div>
    <div class="st-power" hidden>
      <svg class="st-power__ring" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="42" fill="#0d3b8c" stroke="#17120e" stroke-width="7"/>
        <circle class="st-power__arc" cx="50" cy="50" r="42" fill="none" stroke="#f5b21a" stroke-width="9" stroke-dasharray="263.9" stroke-dashoffset="0" transform="rotate(-90 50 50)"/>
      </svg>
      <span class="st-power__txt"></span>
    </div>
    <div class="st-streak" aria-hidden="true"><span></span></div>
    <div class="st-tip" aria-live="polite"><span></span></div>
    <div class="st-station" aria-hidden="true"></div>`),f=Y=>p.querySelector(Y),g=f(".st-station");let v="";const m=f(".st-score__n"),h=f(".st-prog__title"),_=f(".st-prog__fill"),x=f(".st-prog__txt"),y=[...p.querySelectorAll(".st-tray")],w=f(".st-power"),b=f(".st-power__arc"),M=f(".st-power__txt"),S=f(".st-combo"),R=f(".st-streak"),A=f(".st-streak span"),I=f(".st-tip"),z=f(".st-tip span"),N=f(".st-score"),X=f(".st-trays"),q=f(".st-prog__bar");let tt=0,Q=0;const _t=()=>{clearTimeout(tt),I.classList.remove("is-on")};let st=[];function mt(){for(const Y of st)clearTimeout(Y.id);st=[]}function ct(Y,D){const it={done:!1,run(dt){it.done||(it.done=!0,D(dt))}};it.id=setTimeout(()=>it.run(!1),Y*1e3),st.push(it)}function yt(){if(!st.some(Y=>!Y.done))return!1;for(const Y of st)clearTimeout(Y.id),Y.run(!0);return st=[],!0}const kt=(Y,D=0,it=1)=>e.onBeat?.(Y,D,it);function rt(Y,D,it){const dt=Math.max(0,Math.min(16,Math.round(D)));if(!Y)return 0;if(dt<1)return Y.textContent=dn(D),0;Y.textContent="0";const pt=dt>6?.045:.07;for(let T=1;T<=dt;T++)ct(it+T*pt,E=>{const H=T/dt;Y.textContent=dn(T===dt?D:D*(1-(1-H)*(1-H))),(!E||T===dt)&&kt(T===dt?"total":"count",T,dt),T===dt&&!Ks()&&Y.animate?.([{transform:"scale(1.35)"},{transform:"scale(1)"}],{duration:240,easing:"cubic-bezier(.2,1.6,.4,1)"})});return dt*pt}function nt(Y,D,it,dt){Y&&ct(D,pt=>{Y.classList.add("is-in"),it&&!(pt&&it==="star")&&kt(it,dt)})}const Et=(Y,D)=>{Y&&ct(D,()=>{Y.textContent="NEUER REKORD!",Y.classList.add("st-record"),kt("record")})},Ft=(Y,D,it)=>`<div class="st-near"><i style="--k:${Math.max(.03,Math.min(1,Y/D)).toFixed(3)}"></i><b>${it}</b></div>`,bt=d("st-menu st-veil"),Ot=d("st-intro"),le=d("st-modal st-veil",`
    <div class="st-card st-card--pause">
      <div class="st-title st-title--blue">PAUSE</div>
      <div class="st-stack">${Sn("resume","Weiter")}${Sn("retry","Neu starten","st-btn--blue")}${Sn("menu","Menü","st-btn--paper")}</div>
    </div>`),Gt=d("st-modal st-veil"),Qt=d("st-modal st-veil st-veil--red"),O=d("st-modal st-veil"),U=d("st-modal st-veil",`
    <div class="st-card st-card--how">
      <div class="st-title st-title--blue st-title--sm">SO GEHT'S</div>
      <div class="st-panels">
        <div class="st-panel"><div class="st-panel__art">${Vl.swipe()}</div><p><b>Wischen</b> = schneiden</p></div>
        <div class="st-panel st-panel--b"><div class="st-panel__art">${Vl.combo()}</div><p><b>3 auf einmal</b> = COMBO</p></div>
        <div class="st-panel st-panel--c"><div class="st-panel__art">${Vl.hazard()}</div><p><b>Blaues und Rotes</b> nicht schneiden!</p></div>
      </div>
      <div class="st-strikes-line"><span class="st-trays st-trays--sm">${Pi(!0)}${Pi(!0)}${Pi(!0)}</span><p>3 Fehlversuche = durchgefallen</p></div>
      ${Sn("howok","Alles klar")}
    </div>`),$=[p,bt,Ot,le,Gt,Qt,O,U];function K(...Y){mt();for(const D of $)D.classList.toggle("is-on",Y.includes(D))}const xt=Y=>`<span class="st-lvl__stars" aria-label="${Y} von 3 Sternen">${[1,2,3].map(D=>`<i class="${D<=Y?"is-on":""}">★</i>`).join("")}</span>`;function V(){const Y=Math.max(1,Math.min(zn.length,o.unlocked|0||1)),D=zn[Y-1],it=zn.map((wt,St)=>{const ot=St<Y||wt.id==="endlos"&&!!o.endless,lt=o.best?.[wt.id];return`<button type="button" class="st-lvl${ot?"":" is-locked"}${St===Y-1?" is-cur":""}" data-act="level" data-i="${St}" ${ot?"":'aria-disabled="true"'}>
        <span class="st-lvl__num">${St+1}</span>
        <span class="st-lvl__title${wt.title.length>9?" is-long":""}">${cb(rn(wt.title))}</span>
        <span class="st-lvl__place">${rn(wt.place)}</span>
        ${ot?`${o.stars?.[wt.id]?xt(o.stars[wt.id]):""}<span class="st-lvl__best">${lt?(wt.id==="endlos"?"Rekord ":"")+dn(lt):"Neu!"}</span>`:`<span class="st-lvl__lock">${ib()}<small>${wt.id==="endlos"?"Ab Level 3":`Erst Level ${St} schaffen`}</small></span>`}
      </button>`}).join("");bt.innerHTML=`
      <button type="button" class="st-icon-btn st-mute" data-act="mute" aria-label="Ton an/aus">${Ad(r)}</button>
      <div class="st-menu__in">
        <header class="st-logo">
          ${Wo({seed:3,spikes:15,cls:"st-logo__burst"})}
          <span class="st-logo__food">${ou("st-logo__schnitzel")}${nb("st-logo__lemon")}</span>
          <h1 class="st-logo__word" aria-label="Schnitzeltag">SCHNITZELTAG</h1>
          <div class="st-ribbon">Mittwoch in der Mensa</div>
        </header>
        <button type="button" class="st-btn st-btn--gold st-btn--xl" data-act="play"><span>SPIELEN<small>Level ${Y} · ${rn(D.title)}</small></span></button>
        <div class="st-levels">
          <div class="st-strip" role="list">${it}</div>
          <div class="st-dots" aria-hidden="true">${zn.map(()=>"<i></i>").join("")}</div>
        </div>
        <div class="st-menu__row${Y<zn.length?" is-two":""}">${Sn("howto","So geht's","st-btn--blue st-btn--sm")}${Y<zn.length?`<button type="button" class="st-btn st-btn--sm st-endless${o.endless?"":" st-btn--paper is-locked"}" data-act="level" data-i="${zn.length-1}" ${o.endless?"":'aria-disabled="true"'}><span>Endlos</span><small>${o.endless?o.best?.endlos?"Rekord "+dn(o.best.endlos):"Campus-Tour":"ab Level 3"}</small></button>`:""}</div>
      </div>
      <footer class="st-foot"><span>${o.total>0&&o.rank?`${rn(o.rank)} · ${dn(o.total)} P.`:"Campus WU"}</span></footer>`;const dt=bt.querySelector(".st-strip"),pt=bt.querySelector(".st-levels"),T=[...bt.querySelectorAll(".st-dots i")],E=[...dt.children],H=E[Y-1],vt=()=>{const wt=dt.scrollLeft,St=wt+dt.clientWidth;let ot=!0;E.forEach((lt,It)=>{const Zt=lt.offsetLeft>=wt-2&&lt.offsetLeft+lt.offsetWidth<=St+2;Zt||(ot=!1),T[It]?.classList.toggle("is-in",Zt)}),pt.classList.toggle("is-all",ot)},ht=()=>{H&&(dt.scrollLeft=Math.max(0,H.offsetLeft-(dt.clientWidth-H.offsetWidth)/2)),vt()};dt.addEventListener("scroll",vt,{passive:!0}),ht(),requestAnimationFrame(ht),J?.disconnect(),J=typeof ResizeObserver=="function"?new ResizeObserver(vt):null,J?.observe(dt)}let J=null;const Mt=(Y,D)=>`<div class="st-stat"><span>${Y}</span><b>${D}</b></div>`;function Ct(Y){const D=Math.max(1,Math.min(3,Y.stars|0||1)),it=$o(Y.level),dt=[0,1,2].map(()=>`<span class="st-star">${rb()}</span>`).join("");Gt.innerHTML=`
      <div class="st-card st-card--done st-card--split">
        <div class="st-card__a">
        <div class="st-burst-title">${Wo({seed:11,spikes:14})}<span>GESCHAFFT!</span></div>
        <div class="st-sub">Level ${it.num} · ${rn(it.title)}</div>
        <div class="st-stars">${dt}</div>
        <p class="st-hint${D===3?" is-top":""}">${rn(fb(Y))}</p>
        </div><div class="st-card__b">
        <div class="st-stats">
          ${Mt("Punkte","0")}${Mt("Geschnitten",dn(Y.cut))}
          ${Mt("Beste Combo","x"+dn(Y.bestCombo))}${Y.bestStreak>=10&&Y.accuracy01>=.9?Mt("Beste Serie",dn(Y.bestStreak)):Mt("Treffer",Math.round((+Y.accuracy01||0)*100)+" %")}
        </div>
        ${Y.isLast?`<p class="st-queue">Mahlzeit! ${dn(Y.total)} Punkte gesamt.</p>`:""}
        ${Y.unlockedText?`<div class="st-unlock"><span>NEU</span>${rn(Y.unlockedText)}</div>`:""}
        <div class="st-stack">${Sn("next",Y.isLast?"ENDLOS-TOUR":"WEITER")}<div class="st-duo">${Sn("retry",D<3?"Mehr Sterne":"Nochmal","st-btn--blue st-btn--sm")}${Y.isLast?Sn("report","Zeugnis","st-btn--paper st-btn--sm"):Sn("menu","Menü","st-btn--paper st-btn--sm")}</div></div>
        </div>
      </div>`;const pt=E=>Gt.querySelector(E);let T=.3+rt(pt(".st-stat b"),Y.score,.3)+.22;if(Gt.querySelectorAll(".st-star").forEach((E,H)=>{H>=D||ct(T+H*.36,vt=>{E.classList.add("is-on"),(!vt||H===D-1)&&kt("star",H,D)})}),T+=D*.36+.06,nt(pt(".st-hint"),T,D===3?"perfect":"hint"),Y.record&&(T+=.4,Et(pt(".st-stat span"),T)),Y.unlockedText&&(T+=Y.record?.7:.45,nt(pt(".st-unlock"),T,"unlock")),Y.rankUp){T+=.6;const E=pt(".st-sub");ct(T,()=>{E.innerHTML=`<b>Neuer Rang: ${rn(Y.rank)}</b>`,E.classList.add("is-rank"),kt("rank")})}}function Rt(Y){const D=$o(Y.level).id==="endlos",it=Y.prevBest|0,dt=Y.cut+Y.left;let pt="";if(D){if(Y.record?pt=it>0?`<p class="st-line st-line--sm">Alter Rekord: ${dn(it)}</p>`:"":it>0&&(pt=Ft(Y.score,it,Y.score===it?"Rekord eingestellt!":`Noch ${dn(it-Y.score)} bis zum Rekord (${dn(it)})`)),Y.medals){const E=Y.medal,H=Y.medals[E+1];pt+=`<div class="st-medals${Y.medalNew?" is-new":""}" aria-label="${E<0?"Noch keine Medaille":"Medaille: "+rn(Y.medals[E].name)}">${Y.medals.map((vt,ht)=>`<i class="m${ht}${ht<=E?" is-got":""}${ht===E?" is-top":""}${ht===E+1?" is-next":""}"></i>`).join("")}</div>`+Ft(Y.score,H?H.min:1,H?`Noch ${dn(H.min-Y.score)} bis ${rn(H.name)}`:"Diamant! Mehr geht nicht.")}}else Y.bossClose?pt=Ft(Y.bossHits,Y.bossNeed,`Pizza: ${Y.bossHits} von ${Y.bossNeed} Schnitten`):dt>0&&(pt=Ft(Y.cut,dt,Y.left<=5?`Nur noch ${Y.left} bis zum Ziel!`:`${Y.cut} von ${dt} geschnitten`));Qt.innerHTML=`
      <div class="st-card st-card--over st-card--split">
        <div class="st-card__a">
        <div class="st-burst-title st-burst-title--red">${Wo({seed:21,spikes:16,fill:"#e23b2e",inner:"#ff6a4d"})}<span>DURCHGEFALLEN!</span></div>
        ${D?"":`<div class="st-trays st-trays--mid">${Pi(!0)}${Pi(!0)}${Pi(!0)}</div>
        <p class="st-line">3 Fehlversuche. Nächster Antritt?</p>`}
        </div><div class="st-card__b">
        <div class="st-bigscore"><b>0</b><span>Punkte</span></div>
        ${pt}
        ${Y.stations>0?`<div class="st-tourstat"><b>${dn(Y.stations)}</b> ${Y.stations===1?"Station":"Stationen"}${Y.bestStreak>=10?` · Serie <b>${dn(Y.bestStreak)}</b>`:" besucht"}</div>`:""}
        <div class="st-stack">${Sn("retry","NOCHMAL")}${D?`<div class="st-duo">${Sn("share","TEILEN","st-btn--blue st-btn--sm")}${Sn("menu","Menü","st-btn--paper st-btn--sm")}</div>`:Sn("menu","Menü","st-btn--blue st-btn--sm")}</div>
        </div>
      </div>`;let T=.35+rt(Qt.querySelector(".st-bigscore b"),Y.score,.35)+.2;Y.record&&(Et(Qt.querySelector(".st-bigscore span"),T+.1),T+=.75),Y.medalNew?(nt(Qt.querySelector(".st-medals"),T,"medal",Y.medal),T+=.5):nt(Qt.querySelector(".st-medals"),T),Qt.querySelectorAll(".st-near").forEach((E,H)=>nt(E,T+H*.25,H?void 0:"hint"))}function Vt(Y){const D=Y.total??Y.score,it=db(Y.rank,D),dt=Y.rank||so[it],pt=so.map((E,H)=>`<i class="${H<=it?"is-on":""}" title="${rn(E)}"></i>`).join("");O.innerHTML=`
      <div class="st-card st-card--result st-card--split">
        <div class="st-card__a">
        <div class="st-burst-title st-burst-title--mz">${Wo({seed:31,spikes:15})}<span>Mahlzeit!</span></div>
        <div class="st-total">${Rd()}<div><b>0</b><span>Punkte</span></div>${Rd(!0)}</div>
        <div class="st-rank is-stamped"><span>${rn(dt)}</span></div>
        <div class="st-pips" aria-hidden="true">${pt}</div>
        </div><div class="st-card__b">
        <p class="st-queue">${Y.nextRank?`Noch ${U0(Y.nextRank.left,"Punkt","Punkte")} bis „${rn(Y.nextRank.name)}“`:"Höchster Rang. Warteschlange: Platz 19"}</p>
        <div class="st-stack">${Sn("next","ENDLOS-TOUR")}${Sn("share","In Story teilen","st-btn--blue st-btn--sm")}${Sn("menu","Menü","st-btn--paper st-btn--sm")}</div>
        </div>
      </div>`;const T=.35+rt(O.querySelector(".st-total b"),D,.35)+.25;nt(O.querySelector(".st-rank"),T,"rank")}function F(){clearTimeout(u),Ot.classList.remove("is-on","is-play");const Y=c;c=null,Y&&Y()}i.addEventListener("click",Y=>{const D=Y.target.closest("[data-act]");if(!D||!i.contains(D)){Y.target.closest(".st-modal")&&yt();return}switch(D.classList.contains("is-locked")?kt("locked"):e.onTap?.(),D.dataset.act){case"play":e.onPlay?.(Math.max(0,Math.min(zn.length,o.unlocked|0||1)-1));break;case"level":{if(D.classList.contains("is-locked")){Ks()||D.animate?.([{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"translateX(0)"}],{duration:260});break}e.onPlay?.(+D.dataset.i);break}case"mute":r=!r,D.innerHTML=Ad(r),D.classList.toggle("is-muted",r),e.onMute?.(r);break;case"howto":l=bt,K(U);break;case"howok":l?(K(l),l=null):K();break;case"pause":e.onPause?.();break;case"resume":e.onResume?.();break;case"retry":e.onRetry?.();break;case"menu":e.onMenu?.();break;case"next":e.onNext?.();break;case"report":e.onReport?.();break;case"restart":e.onPlay?.(0);break;case"share":{const dt=D.querySelector("span"),pt=D.closest(".st-duo")?"TEILEN":"In Story teilen";Promise.resolve(e.onShare?.(a)).then(T=>{T!=="copied"&&T!=="failed"||(dt.textContent=T==="copied"?"Kopiert!":"Geht nicht",T==="copied"&&kt("hint"),clearTimeout(Q),Q=setTimeout(()=>{dt.textContent=pt},1800))});break}}}),i.addEventListener("contextmenu",Y=>{Y.target.closest(".stui .st-screen")&&Y.preventDefault()});const Nt={score:-1,strikes:-1,progress:-1,goal:-1,power:"",left:-1,combo:-1,fill:-2,streak:-1,toBest:-1,record:-1},zt={root:i,showMenu(Y={}){F(),o={unlocked:1,best:{},total:0,muted:!1,...Y},r=!!o.muted,V(),K(bt)},showLevelIntro(Y,D={}){F(),v="",g.classList.remove("is-play");const it=$o(Y),dt=it.news.filter(T=>T&&T[1]).slice(0,3).map(([T,E])=>`<span class="st-chip st-chip--${lb.includes(T)?T:"food"}">${ob(T)}<span>${rn(E)}</span></span>`).join("");Ot.innerHTML=`
        <div class="st-intro__lines" aria-hidden="true"></div>
        <div class="st-intro__band">
          <div class="st-intro__lvl"><span>LEVEL ${it.num}</span></div>
          <div class="st-intro__title${it.title.length>9?" is-long":""}">${rn(it.title)}</div>
          <div class="st-intro__place">${rn(it.place)}</div>
          <div class="st-intro__tag">„${rn(it.tagline)}“</div>
          ${dt?`<div class="st-intro__new"><b>NEU</b>${dt}</div>`:""}
        </div>`;const pt=Ot.querySelector(".st-intro__title");if(pt?.firstChild){const T=document.createRange();T.selectNodeContents(pt);const E=i.getBoundingClientRect().width/(i.clientWidth||1)||1,H=T.getBoundingClientRect().width/E*1.06,vt=Math.min(pt.clientWidth,i.clientWidth-24);if(H>vt&&vt>0){const ht=parseFloat(getComputedStyle(pt).fontSize);pt.style.fontSize=Math.floor(ht*vt/H)+"px"}}for(const T of $)T!==p&&T.classList.remove("is-on");return Ot.classList.add("is-on"),Ot.offsetWidth,Ot.classList.add("is-play"),new Promise(T=>{c=T,D.hold||(u=setTimeout(F,1600))})},showHud(Y){F();const D=$o(Y);h.textContent=D.id==="endlos"&&v?v:`${D.num} · ${D.title}`,K(p),_t();for(const it in Nt)Nt[it]=it==="power"?"":-1;w.hidden=!0,zt.updateHud({score:0,strikes:0,combo:0,progress:0,goal:0,power:null})},showStation(Y={}){const D=Y.colors||{},it=Y.special==="boss"?"RIESENPIZZA-BESUCH!":Y.special==="happy"?"HAPPY HOUR!":"";v=`∞ · Station ${Y.n|0||1} · ${Y.place||""}`,h.textContent=v,g.style.setProperty("--st-top",D.top||"#2f6fd6"),g.style.setProperty("--st-bot",D.bottom||"#17120e"),g.innerHTML=`
        <div class="st-station__band">
          <div class="st-station__tag"><span>STATION ${Y.n|0||1}</span></div>
          <div class="st-station__place">${rn(Y.place)}</div>
          ${it?`<div class="st-station__special">${it}</div>`:Y.tagline?`<div class="st-station__line">„${rn(Y.tagline)}“</div>`:""}
          ${Y.bonus>0?`<b class="st-station__bonus">+${dn(Y.bonus)}</b>`:""}
        </div>`;const dt=g.querySelector(".st-station__place");dt&&String(Y.place||"").length>9&&dt.classList.add("is-long"),g.classList.remove("is-play"),g.offsetWidth,g.classList.add("is-play")},tip(Y="",D=3200){_t(),Y&&(z.textContent=Y,I.classList.add("is-on"),D>0&&(tt=setTimeout(_t,D)))},updateHud({score:Y=0,strikes:D=0,combo:it=0,progress:dt=0,goal:pt=0,power:T=null,fill01:E=null,left:H=0,streak:vt=0,toBest:ht=0,record:wt=!1}={}){const St=wt?1:0;St!==Nt.record&&(Nt.record=St,N.classList.toggle("is-record",!!St));const ot=vt>=5?vt:0;if(ot!==Nt.streak){const k=ot>Nt.streak&&Nt.streak>=0;Nt.streak=ot,ot&&(A.textContent="SERIE "+ot),R.classList.toggle("is-on",ot>0),R.classList.toggle("is-hot",ot>=20),k&&!Ks()&&A.animate?.([{transform:`scale(${ot%10?1.18:1.6})`},{transform:"scale(1)"}],{duration:ot%10?160:320,easing:"cubic-bezier(.2,1.6,.4,1)"})}if(Y!==Nt.score){const k=Y>Nt.score&&Nt.score>=0;Nt.score=Y,m.textContent=dn(Y),k&&!Ks()&&m.animate?.([{transform:"scale(1.45) rotate(-6deg)"},{transform:"scale(1)"}],{duration:220,easing:"cubic-bezier(.2,1.6,.4,1)"})}const lt=Math.max(0,Math.min(3,D|0));lt!==Nt.strikes&&(y.forEach((k,W)=>{const j=k.classList.contains("is-x"),G=W<lt;k.classList.toggle("is-x",G),G&&!j&&Nt.strikes>=0&&!Ks()&&k.animate?.([{transform:"scale(1.5) rotate(-12deg)"},{transform:"scale(1)"}],{duration:300,easing:"cubic-bezier(.2,1.6,.4,1)"})}),Nt.strikes=lt,X.classList.toggle("is-last",lt===2));const It=it|0;It!==Nt.combo&&(Nt.combo=It,S.textContent=It>=3?`COMBO x${It}`:"",S.classList.toggle("is-on",It>=3));const Zt=E==null?-1:Math.round(Math.max(0,Math.min(1,+E||0))*100)/100;if(dt!==Nt.progress||pt!==Nt.goal||Zt!==Nt.fill||ht!==Nt.toBest){Nt.progress=dt,Nt.goal=pt,Nt.fill=Zt,Nt.toBest=ht;const k=Zt>=0&&!(pt>0)?Zt:pt>0?Math.max(0,Math.min(1,dt/pt)):0;_.style.transform=`scaleX(${k})`;const W=pt>0&&H>0&&H<=5;x.textContent=W?`NOCH ${H}!`:pt>0?`${dt|0} / ${pt|0}`:ht>0?`REKORD: NOCH ${ht}`:`${dt|0}`,q.classList.toggle("is-close",W||!pt&&ht>0)}const P=T?String(T.name||""):"";if(P!==Nt.power&&(Nt.power=P,w.hidden=!T,T)){const k=ab[P.toLowerCase()]||(P.toUpperCase().endsWith("!")?P.toUpperCase():P.toUpperCase()+"!");M.textContent=k,w.classList.toggle("is-long",k.length>9),Ks()||w.animate?.([{transform:"scale(.3) rotate(-30deg)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:260,easing:"cubic-bezier(.2,1.6,.4,1)"})}if(T){const k=Math.round(Math.max(0,Math.min(1,+T.left01||0))*200)/200;k!==Nt.left&&(Nt.left=k,b.setAttribute("stroke-dashoffset",(263.9*(1-k)).toFixed(1)))}},showPause(){F(),K(p,le)},showLevelDone(Y={}){F(),a=Y,K(Gt),Ct(Y)},showGameOver(Y={}){F(),a=Y,K(Qt),Rt(Y)},showResult(Y={}){F(),a=Y,K(O),Vt(Y)},showHowTo(){F(),l=bt.classList.contains("is-on")?bt:null,K(U)},hideAll(){F(),K()},skipCard(){return yt()}};return zt}const hb=Object.freeze(Object.defineProperty({__proto__:null,LEVELS:zn,RANKS:so,createUI:Pd,default:Pd},Symbol.toStringTag,{value:"Module"})),Hr={tap:{files:["tap"],gain:.5,jitter:.3,gap:.05},slice:{files:["slice-1","slice-2","slice-3","slice-4"],trim:[1.1,.8,1.15,.95],gain:.75,jitter:.5},"cut-crispy":{files:["cut-crispy-1","cut-crispy-2","cut-crispy-3"],gain:.95,jitter:.6},"cut-juicy":{files:["cut-juicy-1","cut-juicy-2","cut-juicy-3"],trim:[.85,1.15,1.2],gain:.95,jitter:.6},"cut-soft":{files:["cut-soft-1","cut-soft-2","cut-soft-3"],gain:.95,jitter:.6},"cut-glass":{files:["cut-glass-1","cut-glass-2"],trim:[.8,1.15],gain:.8,jitter:.5},note:{files:["note"],gain:.55,ladder:!0},throw:{files:["throw-1","throw-2"],trim:[1,.75],gain:.34,jitter:.8,gap:.05},combo:{files:["combo-2","combo-3","combo-4","combo-5","combo-6"],trim:[.55,.65,1.15,1.3,1.45],gain:.8,pick:"n",fixedPitch:!0},miss:{files:["miss-1","miss-2"],trim:[1.1,.55],gain:.8,jitter:.4},alarm:{files:["alarm"],gain:.4,jitter:.2,gap:.3},hazard:{files:["hazard"],gain:1.2,jitter:.2,gap:.15},power:{files:["power"],gain:.9,jitter:.2},gold:{files:["gold"],gain:.8,gap:.1},go:{files:["go"],gain:.75,fixedPitch:!0},boss:{files:["boss-1","boss-2"],trim:[.9,1.3],gain:.9,jitter:.3},stamp:{files:["stamp"],gain:.95,jitter:.2,gap:.08},star:{files:["star"],gain:.6,gap:.05},levelup:{files:["levelup"],gain:.85,fixedPitch:!0},gameover:{files:["gameover"],gain:.6,fixedPitch:!0},"boss-win":{files:["boss-win"],gain:.9,fixedPitch:!0},cheer:{files:["cheer"],gain:.55},record:{files:["record"],gain:.75,fixedPitch:!0},unlock:{files:["unlock"],gain:.6,fixedPitch:!0},swish:{files:["slice-1","slice-2","slice-4"],trim:[1.2,.7,.9],gain:.3,semis:-3,jitter:1.2,gap:.12},whoosh:{files:["slice-1"],gain:1,semis:-8,jitter:.5,gap:.1},beat:{files:["boss-1"],gain:.4,semis:-7,gap:.12},rumble:{files:["boss-1"],gain:.75,semis:-12,gap:.1},tick:{files:["tap"],gain:.4,semis:5,gap:.05},count:{files:["tap"],gain:.24,semis:3,gap:.03},locked:{files:["miss-1"],gain:.55,semis:-2,gap:.1}},es={menu:{file:"menu",gain:1.45,loopStart:.025,loopEnd:28.809,scale:"menu"},play:{file:"play",gain:1,loopStart:.015,loopEnd:38.103,scale:"play"},boss:{file:"boss",gain:1,loopStart:.015,loopEnd:34.3,scale:"boss"}},O0={menu:[-5,-3,-1,2,4,7,9,11,14,16,19],play:[-5,0,2,5,7,12,14,17,19,24],boss:[-7,-4,-2,0,3,5,8,10,12,15,17,20]},pb={schnitzel:"crispy",semmel:"crispy",leberkaessemmel:"crispy",croissant:"crispy",brezel:"crispy",pommes:"crispy",wrap:"crispy",riesenpizza:"crispy",goldschnitzel:"crispy",zitrone:"juicy",tomate:"juicy",apfel:"juicy",schokoerdbeere:"juicy",paprika:"juicy",champignon:"juicy",sachertorte:"soft",krapfen:"soft",punschkrapferl:"soft",mozzarella:"soft",kartoffel:"soft",kaesekrainer:"soft",sektglas:"glass",spritzer:"glass",mateflasche:"glass",energydose:"glass",icedlatte:"glass"},mb={},gb=mb&&"./"||"/",au=.35,_b=20,Cd=19e3,vb=420;let oe=null,ii=null,Di=null,lu=null,cu=null,sr=null,Qi=null,Ra=0,Xa=O0.menu;const k0=()=>Cd*Math.pow(vb/Cd,Ra);let Or=!1,Gr=!1;const Wl={},uu=(()=>{try{const n=new URLSearchParams(location.search);return n.get("freeze")==="1"||n.get("auto")==="1"?!1:n.get("quiet")!=="1"}catch{return!1}})();function Xo(){if(oe)return oe;const n=window.AudioContext||window.webkitAudioContext;if(!n)return null;oe=new n,Di=oe.createDynamicsCompressor(),Di.threshold.value=-12,Di.knee.value=6,Di.ratio.value=14,Di.attack.value=.002,Di.release.value=.12,ii=oe.createGain(),ii.gain.value=Or?0:.7,ii.connect(Di),Di.connect(oe.destination),cu=oe.createGain(),cu.connect(ii),sr=oe.createGain(),sr.gain.value=au,Qi=oe.createBiquadFilter(),Qi.type="lowpass",Qi.Q.value=.4,Qi.frequency.value=k0(),sr.connect(Qi),Qi.connect(ii);const t=Math.floor(oe.sampleRate*1);lu=oe.createBuffer(1,t,oe.sampleRate);const e=lu.getChannelData(0);for(let i=0;i<t;i++)e[i]=Math.random()*2-1;return oe}function F0(n,t,e,i,s,o="exp"){n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(i,t+e),o==="exp"?n.gain.exponentialRampToValueAtTime(1e-4,t+e+s):n.gain.linearRampToValueAtTime(1e-4,t+e+s)}function Ye(n,{type:t="sine",f0:e,f1:i=e,dur:s=.2,vol:o=.3,a:r=.004,out:a=ii,glide:l="exp",detune:c=0}){const u=oe.createOscillator(),d=oe.createGain();return u.type=t,u.detune.value=c,u.frequency.setValueAtTime(e,n),i!==e&&(l==="exp"?u.frequency.exponentialRampToValueAtTime(Math.max(1,i),n+s):u.frequency.linearRampToValueAtTime(i,n+s)),F0(d,n,r,o,s),u.connect(d),d.connect(a),u.start(n),u.stop(n+r+s+.05),u}function Jn(n,{dur:t=.15,vol:e=.3,a:i=.003,filter:s="bandpass",f0:o=1e3,f1:r=o,q:a=1,rate:l=1,out:c=ii}){const u=oe.createBufferSource();u.buffer=lu,u.playbackRate.value=l;const d=oe.createBiquadFilter();d.type=s,d.Q.value=a,d.frequency.setValueAtTime(o,n),r!==o&&d.frequency.exponentialRampToValueAtTime(Math.max(20,r),n+t);const p=oe.createGain();F0(p,n,i,e,t),u.connect(d),d.connect(p),p.connect(c);const f=Math.random()*.5;u.start(n,f),u.stop(n+i+t+.05)}const di=n=>440*Math.pow(2,n/12),Qn={slice(n,t,e){Jn(n,{dur:.13,vol:.5*e,filter:"bandpass",f0:900*t,f1:5200*t,q:1.4}),Ye(n,{type:"triangle",f0:1300*t,f1:380*t,dur:.09,vol:.12*e})},slice2(n,t,e){Jn(n,{dur:.11,vol:.45*e,filter:"highpass",f0:2200*t,f1:6e3*t,q:.8}),Ye(n,{type:"sawtooth",f0:1900*t,f1:520*t,dur:.08,vol:.06*e}),Ye(n+.01,{type:"sine",f0:2600*t,f1:1500*t,dur:.06,vol:.08*e})},splat(n,t,e){Jn(n,{dur:.2,vol:.55*e,filter:"lowpass",f0:1400*t,f1:180*t,q:3}),Ye(n,{type:"sine",f0:210*t,f1:60*t,dur:.16,vol:.4*e}),Jn(n+.04,{dur:.08,vol:.18*e,filter:"bandpass",f0:600*t,f1:300*t,q:4})},combo(n,t,e,i){const s=Math.max(2,Math.min(8,i&&i.n||3)),o=[0,4,7,12,16,19,24].slice(0,i&&i.n?Math.min(7,s+1):5),r=s>=5?.045:.055;o.forEach((l,c)=>{Ye(n+c*r,{type:"square",f0:di(3+l)*t,dur:.11,vol:.08*e}),Ye(n+c*r,{type:"triangle",f0:di(15+l)*t,dur:.12,vol:.1*e})});const a=n+o.length*r;if(s>=4&&Jn(n,{dur:.16+.05*(s-4),vol:.12*e,filter:"highpass",f0:5e3,f1:9e3,q:.7}),s>=5){Jn(a,{dur:.55,vol:.22*e,filter:"highpass",f0:3500,f1:7e3,q:.6});for(const l of[0,4,7,12])Ye(a,{type:"triangle",f0:di(15+l)*t,dur:.38+.12*(s-5),vol:.07*e})}if(s>=6)for(let l=0;l<8;l++)Ye(a+.04+l*.04,{type:"sine",f0:di(27+[0,4,7,12][l%4]+12*Math.floor(l/4))*t,dur:.09,vol:.06*e})},hazard(n,t,e){const i=oe.createBiquadFilter();i.type="lowpass",i.frequency.value=900,i.connect(ii);const s=oe.createGain();s.connect(i);const o=oe.createOscillator(),r=oe.createGain();o.frequency.value=22,r.gain.value=.5,o.connect(r),r.connect(s.gain),o.start(n),o.stop(n+.55),Ye(n,{type:"sawtooth",f0:110*t,f1:92*t,dur:.45,vol:.32*e,out:s}),Ye(n,{type:"square",f0:116.5*t,f1:97*t,dur:.45,vol:.16*e,out:s}),Jn(n,{dur:.1,vol:.25*e,filter:"lowpass",f0:1200,q:1})},miss(n,t,e){Ye(n,{type:"sine",f0:150*t,f1:62*t,dur:.22,vol:.45*e}),Jn(n,{dur:.09,vol:.12*e,filter:"lowpass",f0:500,f1:150,q:1})},power(n,t,e){Ye(n,{type:"sine",f0:600*t,f1:2400*t,dur:.3,vol:.1*e});for(let i=0;i<7;i++)Ye(n+.03+i*.045,{type:"sine",f0:(2e3+Math.random()*2200)*t,dur:.09,vol:.09*e});Jn(n,{dur:.35,vol:.06*e,filter:"highpass",f0:7e3,q:.7})},levelup(n,t,e){const i=[[-2,.1],[3,.1],[7,.1],[10,.42]];let s=n;for(const[o,r]of i)Ye(s,{type:"square",f0:di(o)*t,dur:r,vol:.08*e}),Ye(s,{type:"triangle",f0:di(o+12)*t,dur:r,vol:.12*e}),s+=r*.95;Ye(s-.42*.95,{type:"triangle",f0:di(14)*t,dur:.42,vol:.08*e}),Ye(s-.42*.95,{type:"triangle",f0:di(17)*t,dur:.42,vol:.07*e})},gameover(n,t,e){[[-2,.2],[-3,.2],[-4,.2],[-5,.6]].reduce((i,[s,o])=>{const r=Ye(i,{type:"triangle",f0:di(s)*t,dur:o,vol:.22*e});if(o>.3){const a=oe.createOscillator(),l=oe.createGain();a.frequency.value=6,l.gain.value=9,a.connect(l),l.connect(r.frequency),a.start(i),a.stop(i+o+.05)}return Ye(i,{type:"square",f0:di(s-12)*t,dur:o,vol:.05*e}),i+o},n)},tap(n,t,e){Ye(n,{type:"sine",f0:900*t,f1:700*t,dur:.05,vol:.22*e}),Ye(n,{type:"triangle",f0:1800*t,dur:.025,vol:.05*e})},boss(n,t,e){Ye(n,{type:"sine",f0:120*t,f1:36*t,dur:.5,vol:.7*e}),Ye(n,{type:"triangle",f0:220*t,f1:60*t,dur:.18,vol:.25*e}),Jn(n,{dur:.3,vol:.5*e,filter:"lowpass",f0:2600,f1:200,q:1.5}),Jn(n,{dur:.06,vol:.3*e,filter:"highpass",f0:3e3,q:.7})}},Mb={slice:(n,t,e,i)=>(i.chain>1?Qn.slice2:Qn.slice)(n,t,e),"cut-crispy":(n,t,e)=>Qn.splat(n,1,e*.5),"cut-juicy":(n,t,e)=>Qn.splat(n,1,e*.5),"cut-soft":(n,t,e)=>Qn.splat(n,1,e*.5),"cut-glass":(n,t,e)=>Qn.splat(n,1,e*.5),boss:(n,t,e,i)=>i.hit?Qn.slice(n,.75+i.hit*.04,e):Qn.boss(n,t,e),"boss-win":(n,t,e)=>{Qn.boss(n,1,e),Qn.combo(n,1,e)}},Vr={},Ms={};let Ld=!1;const Id=()=>Object.assign(new Error("missing"),{missing:!0});let $l=null;function Wu(){if(oe)return oe;const n=window.OfflineAudioContext||window.webkitOfflineAudioContext;return!$l&&n&&($l=new n(1,1,44100)),$l}function xb(n){return new Promise((t,e)=>{try{const i=Wu().decodeAudioData(n,t,s=>e(s||new Error("decode")));i&&typeof i.then=="function"&&i.then(null,()=>{})}catch(i){e(i)}})}function z0(n){return typeof fetch!="function"?Promise.reject(Id()):fetch(gb+n).then(t=>{const e=t.headers&&t.headers.get("content-type")||"";if(!t.ok||e.indexOf("text/html")>=0)throw Id();return t.arrayBuffer()}).then(xb)}function Dd(){if(Ld||!Wu())return;Ld=!0;const n=[];for(const s in Hr)for(const o of Hr[s].files)Ms[o]||(n.push(o),Ms[o]="idle");let t=n.length,e=0;const i=()=>{const s=n.shift();s&&(Ms[s]="loading",z0("sfx/"+s+".mp3").then(o=>{Vr[s]=o,Ms[s]="ok"},o=>{Ms[s]=o&&o.missing?"missing":"error",e++}).then(()=>{--t===0&&e&&console.debug(`audio: ${e} of ${Object.keys(Ms).length} sound files not available, using synth sounds for them`),i()}).catch(()=>{}))};for(let s=0;s<3;s++)i()}const xs=[],Nd=n=>Math.pow(2,n/12),Pa={};function bb(n,t,e){const i=t.files;if(t.pick==="n"){const o=Math.max(0,Math.min(i.length-1,Math.max(2,Math.min(6,e.n|0||3))-2));return Vr[i[o]]?o:-1}const s=[];for(let o=0;o<i.length;o++)Vr[i[o]]&&(o!==Pa[n]||i.length===1)&&s.push(o);return s.length?s[Math.floor(Math.random()*s.length)]:Vr[i[Pa[n]]]?Pa[n]:-1}function yb(n,t,e,i,s){const o=bb(n,t,i);if(o<0)return!1;Pa[n]=o;const r=Vr[t.files[o]];for(let d=xs.length-1;d>=0;d--)xs[d].end<e&&xs.splice(d,1);if(xs.length>=_b){const d=xs.shift();d.g.gain.setTargetAtTime(0,e,.01);try{d.s.stop(e+.06)}catch{}}const a=t.jitter?Math.pow(2,(Math.random()*2-1)*t.jitter/12):1;let l=(t.fixedPitch?1:i.pitch??1)*a*Nd(t.semis||0);t.ladder&&(l*=Nd(Xa[Math.max(0,Math.min(Xa.length-1,Math.round(i.step??1)))])),l=Math.max(.25,Math.min(4,l));const c=oe.createBufferSource(),u=oe.createGain();return c.buffer=r,c.playbackRate.value=l,u.gain.value=(t.gain??1)*(t.trim&&t.trim[o]||1)*s,c.connect(u),u.connect(cu),c.start(e),xs.push({s:c,g:u,end:e+r.duration/l}),!0}const Wr={};let $r=null,B0=1,fu=!1,Bn=null,Ud=1,Xl=0;function Sb(n,t){let e=t.loopStart,i=t.loopEnd;if(e==null||i==null){const s=n.length,o=[];for(let c=0;c<n.numberOfChannels;c++)o.push(n.getChannelData(c));const r=c=>o.some(u=>u[c]>.001||u[c]<-.001);let a=0,l=s-1;for(;a<s&&!r(a);)a++;for(;l>a&&!r(l);)l--;e==null&&(e=a/n.sampleRate),i==null&&(i=(l+1)/n.sampleRate)}return e=Math.max(0,Math.min(e,n.duration)),i=Math.max(0,Math.min(i,n.duration)),i>e+.5?[e,i]:[0,n.duration]}function Ca(n){const t=es[n];if(!t)return Promise.resolve(null);if(Wr[n])return Wr[n].promise;const e=Wr[n]={state:"loading"};return e.promise=z0("music/"+t.file+".mp3").then(i=>([e.a,e.b]=Sb(i,t),e.buf=i,e.state="ok",e),i=>(e.state=i&&i.missing?"missing":"error",null)),e.promise}let Od=!0,kd=-1e9;function wb(n,t,e){const i=es[t];Od&&(Od=!1,e=Math.min(e,.12));const s=oe.currentTime+.03,o=oe.createGain();o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(i.gain??1,s+Math.max(.01,e)),o.connect(sr);const r=Bn={name:t,g:o,srcs:[],timer:0},a=n.b-n.a,l=Math.min(i.xfade||0,a/2);if(!(l>0)){const d=oe.createBufferSource();d.buffer=n.buf,d.loop=!0,d.loopStart=n.a,d.loopEnd=n.b,d.connect(o),d.start(s,n.a),r.srcs.push(d);return}const c=(d,p)=>{const f=oe.createBufferSource(),g=oe.createGain();f.buffer=n.buf,f.connect(g),g.connect(o),g.gain.setValueAtTime(p?1e-4:1,d),p&&g.gain.linearRampToValueAtTime(1,d+l),g.gain.setValueAtTime(1,d+a-l),g.gain.linearRampToValueAtTime(1e-4,d+a),f.start(d,n.a),f.stop(d+a+.05),r.srcs.push(f),r.srcs.length>3&&r.srcs.shift()};c(s,!1);let u=s+a-l;r.timer=setInterval(()=>{try{Bn===r&&oe.currentTime>u-2&&(c(u,!0),u+=a-l)}catch{clearInterval(r.timer)}},500)}function Fd(n){const t=Bn;if(!t)return;Bn=null,clearInterval(t.timer);const e=oe.currentTime,i=t.g.gain;try{i.cancelScheduledValues(e),i.setValueAtTime(Math.max(1e-4,i.value),e),i.linearRampToValueAtTime(1e-4,e+Math.max(.01,n))}catch{}for(const s of t.srcs)try{s.stop(e+n+.05)}catch{}setTimeout(()=>{try{t.g.disconnect()}catch{}},(n+.2)*1e3)}function zd(){if(!oe||!Gr||!uu&&!fu)return;const n=$r,t=B0;n&&es[n].scale&&(Xa=O0[es[n].scale]||Xa),!(Bn&&Bn.name===n)&&(Bn&&Fd(t),n&&Ca(n).then(e=>{!e||$r!==n||Bn&&Bn.name===n||(Bn&&Fd(t),wb(e,n,t))}).catch(()=>{}))}function Eb(){!oe||!Gr||(document.visibilityState==="visible"?oe.state!=="running"&&oe.resume().catch(()=>{}):oe.state==="running"&&oe.suspend().catch(()=>{}))}typeof document<"u"&&document.addEventListener("visibilitychange",Eb);const Bd={unlock(){if(Xo()){if(Gr=!0,kd=performance.now(),oe.state!=="running"){try{const e=oe.resume();e&&e.catch&&e.catch(()=>{})}catch{}const n=oe.createBuffer(1,1,22050),t=oe.createBufferSource();t.buffer=n,t.connect(oe.destination),t.start(0)}try{Dd(),$r&&!Bn&&zd()}catch{}}},get running(){return!!oe&&oe.state==="running"},prefetch(){try{if(Xo(),!Wu())return;uu&&Ca("menu").then(()=>Ca("play")).catch(()=>{}),Dd()}catch{}},setMuted(n){Or=!!n,ii&&ii.gain.setTargetAtTime(Or?0:.7,oe.currentTime,.02)},get muted(){return Or},graph(){return Xo()?{ctx:oe,master:ii,comp:Di}:null},play(n,t={}){if(Or||!oe||!Gr||oe.state==="closed"||oe.state!=="running"&&(document.visibilityState!=="visible"||performance.now()-kd>400))return;const e=Hr[n],i=Mb[n]||Qn[n];if(!e&&!i)return;const s=oe.currentTime+Math.max(0,t.delay||0);if(Wl[n]&&Math.abs(s-Wl[n])<Math.max(.03,e&&e.gap||0))return;Wl[n]=s;const o=t.pitch??1,r=Math.min(1.5,Math.max(0,t.volume??1));try{if(e&&yb(n,e,s+.005,t,r))return;i&&i(s+.005,o,r,t)}catch{}},music(n,t={}){$r=n&&es[n]?n:null,B0=Math.max(0,t.fade??1),t.force&&(fu=!0);try{zd()}catch{}},duck(n=.5,t=800){if(sr)try{const e=oe.currentTime,i=sr.gain;let s=1-Math.max(0,Math.min(1,n)),o=e+Math.max(0,t)/1e3;e<Xl&&(s=Math.min(s,Ud),o=Math.max(o,Xl)),Ud=s,Xl=o,i.cancelScheduledValues(e),i.setValueAtTime(i.value,e),i.setTargetAtTime(au*s,e,.04),i.setTargetAtTime(au,o,.3)}catch{}},setDull(n){const t=Math.max(0,Math.min(1,+n||0));if(t!==Ra){Ra=t;try{Qi&&Qi.frequency.setTargetAtTime(k0(),oe.currentTime,.08)}catch{}}},preloadMusic(){if(Xo())for(const n in es)Ca(n)},status(){const n={};for(const e in Hr)for(const i of Hr[e].files)n["sfx/"+i+".mp3"]=Ms[i]||"idle";const t={};for(const e in es)t["music/"+es[e].file+".mp3"]=Wr[e]&&Wr[e].state||"idle";return{sfx:n,music:t,playing:Bn?Bn.name:null,wish:$r,voices:xs.length,musicAllowed:uu||fu,unlocked:Gr,context:oe?oe.state:"none",dull:Ra}}},Tb=Object.freeze(Object.defineProperty({__proto__:null,audio:Bd,default:Bd},Symbol.toStringTag,{value:"Module"})),Ab=""+new URL("ui-DquQW8HM.css",import.meta.url).href,_s=16,Rb=.72,H0=(()=>{try{const n=+new URLSearchParams(location.search).get("px");return n>=.5&&n<=3?n:0}catch{return 0}})();let G0=2;const Hd=()=>H0||Math.min(window.devicePixelRatio||1,G0);function Pb(n){const t=new hx({canvas:n,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Hd()),t.outputColorSpace=nn,t.localClippingEnabled=!0,t.setClearColor(qt.paper);const e=new hm;vx(e);const i=new Fu(-4.5,4.5,_s/2,-_s/2,.1,100);i.position.set(0,0,30),i.lookAt(0,0,0);const s={w:9,h:_s},o=[];function r(){const f=window.visualViewport,g=Math.max(1,Math.round(f?f.width:window.innerWidth)),v=Math.max(1,Math.round(f?f.height:window.innerHeight));return{w:g,h:v}}let a=0,l=0;function c(){const{w:f,h:g}=r();if(f===a&&g===l)return;a=f,l=g;const v=Math.max(1,Math.min(f,Math.round(g*Rb))),m=Math.round((f-v)/2),h=document.documentElement.style;h.setProperty("--gx",m+"px"),h.setProperty("--gw",v+"px"),document.documentElement.classList.toggle("is-column",m>0),t.setPixelRatio(Hd()),t.setSize(v,g),s.w=_s*(v/g),i.left=-s.w/2,i.right=s.w/2,i.top=_s/2,i.bottom=-_s/2,i.updateProjectionMatrix();for(const _ of o)_(s)}window.addEventListener("resize",c),window.addEventListener("orientationchange",()=>setTimeout(c,120)),window.visualViewport&&window.visualViewport.addEventListener("resize",c),c();let u=0,d=0;function p(f){if(H0||f<=0||f>.25||(f>1/45?(u++,d=0):(d++,d>20&&(u=Math.max(0,u-1))),u<50))return!1;u=0;const g=t.getPixelRatio(),v=g>1.5?1.5:g>1.25?1.25:g>1?1:0;return v?(G0=v,a=0,c(),!0):!1}return{renderer:t,scene:e,camera:i,stage:s,resize:c,adaptQuality:p,onResize(f){o.push(f)},toWorld(f,g,v){const m=n.getBoundingClientRect();return v.x=((f-m.left)/m.width-.5)*s.w,v.y=(.5-(g-m.top)/m.height)*_s,v}}}const Cb={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1},ql=-40,Lb=Cb&&"./"||"/";function Ib(n){const i=document.createElement("canvas");i.width=512,i.height=1024;const s=i.getContext("2d"),o=s.createLinearGradient(0,0,0,1024);o.addColorStop(0,n.top),o.addColorStop(1,n.bottom),s.fillStyle=o,s.fillRect(0,0,512,1024);const r=512*.5,a=1024*.36,l=14;s.save(),s.globalAlpha=.16,s.fillStyle=n.stripe;for(let p=0;p<l;p++){const f=p/l*Math.PI*2,g=f+Math.PI*2/l*.45;s.beginPath(),s.moveTo(r,a),s.lineTo(r+Math.cos(f)*1024*1.5,a+Math.sin(f)*1024*1.5),s.lineTo(r+Math.cos(g)*1024*1.5,a+Math.sin(g)*1024*1.5),s.closePath(),s.fill()}s.restore(),s.save(),s.fillStyle=n.dot||"#ffffff";const c=18;for(let p=0;p<1024+c;p+=c){const f=p/1024,g=1+f*f*6.5;s.globalAlpha=.08+f*.14;for(let v=p/c%2*c*.5;v<512+c;v+=c)s.beginPath(),s.arc(v,p,g,0,Math.PI*2),s.fill()}s.restore();const u=s.createRadialGradient(r,a,10,r,a,512*.75);u.addColorStop(0,"rgba(255,246,224,0.35)"),u.addColorStop(1,"rgba(255,246,224,0)"),s.fillStyle=u,s.fillRect(0,0,512,1024),s.fillStyle="rgba(23,18,14,0.25)",s.fillRect(0,1024*.86,512,6),s.fillStyle="rgba(255,255,255,0.18)",s.fillRect(0,1024*.86+6,512,3);const d=new dr(i);return d.colorSpace=nn,d}function Db(n,t,e=null){const i=new Ke(1,1),s=new Cn({color:16777215,depthWrite:!1,toneMapped:!1}),o=new B(i,s);o.position.z=ql,o.renderOrder=-20,o.frustumCulled=!1,n.add(o);const r=new Cn({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),a=new B(i,r);a.position.z=ql+.5,a.renderOrder=-19.5,a.frustumCulled=!1,a.visible=!1,n.add(a);const l={entry:null,id:null,t:0,dur:.6},c=new B(i,new Cn({color:qt.paper,transparent:!0,opacity:.42,depthWrite:!1,toneMapped:!1}));c.position.z=ql+1,c.renderOrder=-19,c.frustumCulled=!1,n.add(c);const u=new Map;let d=null,p=null;function f(b,M){const S=t.w*1.08,R=t.h*1.08;let A=S,I=S/M;I<R&&(I=R,A=R*M),b.scale.set(A,I,1),b.position.y=(R-I)/2}function g(){f(o,d?d.aspect:.5),l.entry&&f(a,l.entry.aspect),c.scale.set(t.w*1.08*1.05,t.h*1.08*1.05,1)}function v(b){d=b,s.map!==b.tex&&(s.map=b.tex,s.needsUpdate=!0),g()}function m(){l.entry=null,l.id=null,a.visible=!1,r.opacity=0}function h(b){const M=u.get(b.id);if(M)return M;const S={tex:Ib(b.colors),aspect:.5};u.set(b.id,S);const R=new Image;return R.decoding="async",R.onload=()=>{if(!R.naturalWidth)return;const A=new mn(R);A.colorSpace=nn,A.needsUpdate=!0;const I={tex:A,aspect:R.naturalWidth/R.naturalHeight};if(e)try{e(A)}catch{}u.set(b.id,I),l.id===b.id?(l.entry=I,r.map=A,r.needsUpdate=!0,g()):p===b.id&&d===S&&v(I),S.tex.dispose()},R.onerror=()=>{},R.src=`${Lb}bg/${b.id}.webp`,S}function _(b){b&&(m(),p=b.id,v(h(b)))}function x(b,M=.6){if(!b)return;l.entry&&v(l.entry),m(),p=b.id;const S=h(b);S!==d&&(l.entry=S,l.id=b.id,l.t=0,l.dur=Math.max(.05,M),r.map!==S.tex&&(r.map=S.tex,r.needsUpdate=!0),r.opacity=0,a.visible=!0,g())}function y(b){if(!l.entry)return;l.t+=b;const M=Math.min(1,l.t/l.dur);r.opacity=M*M*(3-2*M),M>=1&&(v(l.entry),m())}function w(b){for(const M of b)M&&h(M)}return{setLevel:_,crossfade:x,update:y,preload:w,resize:g,plane:o,veil:c,get fading(){return!!l.entry},get current(){return p}}}const Nb={type:"apfel",label:"Apfel",kind:"food",radius:1.05,ellipsoid:[.98,.88,.98],cap:{fill:"#fbf2cf",rim:"#e23b2e",pattern:"seeds"},burst:"juice",burstColor:"#fff3b0",points:1};function Ub(n,t=.06){const e=n.geometry,i=ve(e.clone()),s=(d,p)=>Math.round(d.getX(p)*1e3)+","+Math.round(d.getY(p)*1e3)+","+Math.round(d.getZ(p)*1e3),o=new Map,r=i.attributes.position,a=i.attributes.normal;for(let d=0;d<r.count;d++)o.set(s(r,d),d);const l=e.attributes.position,c=e.attributes.normal;for(let d=0;d<l.count;d++){const p=o.get(s(l,d));p!==void 0&&c.setXYZ(d,a.getX(p),a.getY(p),a.getZ(p))}c.needsUpdate=!0;const u=new B(i,$i(t));return u.userData.isOutline=!0,n.add(u),n}function Ob(){return $e(512,256,(n,t,e)=>{const i=Oe(8);n.fillStyle="#e3362b",n.fillRect(0,0,t,e),n.strokeStyle="#cc2a27",n.lineCap="round";for(let s=0;s<12;s++){const o=i()*t;n.lineWidth=2+i()*3,n.beginPath(),n.moveTo(o,e*(.05+i()*.2)),n.quadraticCurveTo(o+10,e*.5,o-4+i()*8,e*(.7+i()*.25)),n.stroke()}n.fillStyle="#9e1a1f",n.fillRect(0,0,t,e*.06),n.fillStyle="#9e1a1f",n.fillRect(0,e*.95,t,e*.05),n.fillStyle="#f7a07a";for(let s=0;s<90;s++)n.beginPath(),n.arc(i()*t,e*(.15+i()*.7),1.3,0,7),n.fill();n.fillStyle="#ffffff";for(const s of[.25*t-26,.75*t-26])n.beginPath(),n.ellipse(s,e*.33,14,34,.35,0,7),n.fill(),n.beginPath(),n.arc(s+10,e*.56,7,0,7),n.fill()})}function kb(){const n=new pe(1,14,8),t=n.attributes.position;for(let e=0;e<t.count;e++){const i=t.getX(e),s=t.getY(e),o=t.getZ(e),r=Math.pow(1-i*i,.75);t.setXYZ(e,i*.34,s*.15*r+.05*i*i,o*.045*r)}return ve(n)}function Fb(){const n=new te,t=[[0,.58],[.14,.66],[.38,.82],[.66,.84],[.88,.66],[.99,.36],[.98,.02],[.88,-.36],[.66,-.66],[.4,-.82],[.18,-.8],[0,-.72]].reverse(),e=new Wi(t.map(([l,c])=>new Pt(l,c)),26);e.rotateY(-Math.PI/2);const i=new B(e,Lt("#ffffff",{map:Ob()}));n.add(Ub(i,.06));const s=new Ou(new L(0,.55,0),new L(.02,.88,0),new L(.16,1.06,.02)),o=new B(ve(new ai(s,6,.055,6,!1)),Lt("#6b3a1a",{steps:2}));n.add(Tt(o,.035));const r=new B(kb(),Lt("#4cb03a",{steps:2}));r.position.set(.38,.96,.05),r.rotation.set(.3,-.4,.42),n.add(Tt(r,.035));const a=new B(new Ke(.42,.025),Lt("#2f8a2a",{steps:2,side:tn}));a.userData.noOutline=!0;for(const l of[.05,-.05]){const c=a.clone();c.position.set(0,.01,l),c.userData.noOutline=!0,r.add(c)}return n}const zb=Object.freeze(Object.defineProperty({__proto__:null,build:Fb,meta:Nb},Symbol.toStringTag,{value:"Module"})),Bb={type:"brezel",label:"Brezel",kind:"food",radius:1.3,ellipsoid:[1.35,1.05,.3],cap:{fill:"#f3d9a8",rim:"#8a4517",pattern:"crumb"},burst:"crumbs",burstColor:"#a85a22",points:1},Hb=[[.42,-.6,.06],[.2,-.22,.12],[0,.08,.14],[-.3,.42,.06],[-.62,.78,0],[-1.02,.8,0],[-1.3,.38,0],[-1.24,-.22,0],[-.86,-.7,0],[-.32,-.95,0],[.32,-.95,0],[.86,-.7,0],[1.24,-.22,0],[1.3,.38,0],[1.02,.8,0],[.62,.78,0],[.3,.42,-.06],[0,.08,-.14],[-.2,-.22,-.12],[-.42,-.6,-.06]];function Gb(){const n=new te,t=new ls(Hb.map(_=>new L(_[0],_[1],_[2])));t.curveType="centripetal";const e=72,i=9,s=new ai(t,e,1,i,!1),o=s.attributes.position,r=new Float32Array(o.count*3),a=new L,l=new L,c=new Wt("#9c4f1c"),u=new Wt("#e9b46a"),d=new Wt("#7e3c14");for(let _=0;_<=e;_++){const x=_/e;t.getPointAt(x,a);const y=Math.exp(-Math.pow((x-.5)/.2,2));let w=.15+.15*y;_===0||_===e?w=.06:(_===1||_===e-1)&&(w*=.75);for(let b=0;b<=i;b++){const M=_*(i+1)+b;l.fromBufferAttribute(o,M).sub(a);const S=l.z;l.multiplyScalar(w),l.add(a),o.setXYZ(M,l.x,l.y,l.z);let R=y>.35&&S>.55?u:c;(_<3||_>e-3)&&(R=d),r[M*3]=R.r,r[M*3+1]=R.g,r[M*3+2]=R.b}}s.setAttribute("color",new We(r,3));const p=ve(s),f=new B(p,Lt("#ffffff",{vertexColors:!0}));n.add(Tt(f,.055));const g=Oe(9),v=new el(.05,0),m=Lt("#ffffff",{steps:2}),h=new L;for(let _=0;_<30;_++){const x=.06+g()*.88;if(Math.abs(x-.5)<.09&&_%2===0)continue;t.getPointAt(x,h);const w=.15+.15*Math.exp(-Math.pow((x-.5)/.2,2)),b=_%2?-1:1,M=new B(v,m),S=(g()-.5)*1.2;M.position.set(h.x+Math.sin(S)*w*.5,h.y+Math.sin(S)*w*.5,h.z+b*w*.92),M.rotation.set(g()*3,g()*3,g()*3),M.scale.setScalar(.8+g()*.6),M.userData.noOutline=!0,n.add(M)}return n}const Vb=Object.freeze(Object.defineProperty({__proto__:null,build:Gb,meta:Bb},Symbol.toStringTag,{value:"Module"})),Wb={type:"champignon",label:"Champignon",kind:"food",radius:1.05,ellipsoid:[1.05,.95,1.05],cap:{fill:"#f7eedb",rim:"#e0c99c",pattern:"plain"},burst:"crumbs",burstColor:"#eadbb8",points:1};function $b(){const n=new te,t=new te;t.position.y=.02,n.add(t);const e=he([[0,.86],[.38,.82],[.7,.66],[.92,.4],[1.04,.14],[1.04,0],[.96,-.08],[.84,-.06],[.6,.02],[.3,.06],[0,.07]].reverse(),30);t.add(Tt(new B(e,Lt("#f0d9a8")),.06));const i=$e(256,256,(d,p,f)=>{const g=p/2,v=f/2;d.fillStyle="#8b5b38",d.fillRect(0,0,p,f),d.strokeStyle="#4e2e19",d.lineWidth=3;for(let m=0;m<56;m++){const h=m/56*Math.PI*2;d.beginPath(),d.moveTo(g+Math.cos(h)*p*.12,v+Math.sin(h)*f*.12),d.lineTo(g+Math.cos(h)*p*.5,v+Math.sin(h)*f*.5),d.stroke()}}),s=new B(new Ps(.2,.9,30,1),Lt("#ffffff",{map:i,steps:2,side:tn}));s.rotation.x=Math.PI/2,s.position.y=-.03,s.userData.noOutline=!0,t.add(s);const o=he([[0,-.95],[.3,-.95],[.38,-.88],[.37,-.6],[.31,-.25],[.29,0],[0,.02]],18);t.add(Tt(new B(o,Lt("#f8efdc")),.055));const r=Lt("#d6b07a",{steps:2}),a=new pe(1,8,4),l=new L(0,0,1),c=Oe(13);for(let d=0;d<9;d++){const p=c()*Math.PI*2,f=.45+c()*.85,g=new L(Math.cos(p)*Math.cos(f),Math.sin(f),Math.sin(p)*Math.cos(f)),v=new B(a,r);v.position.set(g.x*.98,.04+g.y*.82,g.z*.98),v.quaternion.setFromUnitVectors(l,g);const m=.05+c()*.04;v.scale.set(m*1.3,m,.025),v.userData.noOutline=!0,t.add(v)}const u=ie("#ffffff");for(const d of[0,Math.PI]){const p=d-.75,f=.75,g=new L(Math.sin(p)*Math.cos(f),Math.sin(f),Math.cos(p)*Math.cos(f)),v=new B(a,u);v.position.set(g.x*1,.04+g.y*.82,g.z*1),v.quaternion.setFromUnitVectors(l,g),v.rotateZ(.9),v.scale.set(.07,.26,.03),v.userData.noOutline=!0,t.add(v)}return n}const Xb=Object.freeze(Object.defineProperty({__proto__:null,build:$b,meta:Wb},Symbol.toStringTag,{value:"Module"})),qb={type:"chili",label:"Chili",kind:"hazard",radius:1.25,ellipsoid:[.8,1.1,.5],cap:{fill:"#ffb36b",rim:"#d61f1f",pattern:"seeds"},burst:"sparks",burstColor:"#ff7a1a",points:1},Gd=.99,qo=2;function Yo(n,t,e,i){const s=(Gd-t)/qo;return i.set(qo-(qo-n)*Math.cos(s),Gd-(qo-n)*Math.sin(s),e),i}function Yb(){const n=new te,t=Lt("#e3201b"),e=Lt("#3a9a2c"),i=Lt("#ff7417",{steps:2}),s=ie("#ffd83a"),o=ie("#ffffff"),a=he([[0,-1.2],[.06,-1.06],[.13,-.8],[.2,-.5],[.27,-.2],[.33,.1],[.38,.4],[.41,.62],[.4,.78],[.33,.9],[.18,.97],[0,.99]],16),l=a.attributes.position,c=new L;for(let b=0;b<l.count;b++){c.fromBufferAttribute(l,b);const S=1+(ri(c.x*3+2,c.y*2.2,c.z*3,9)-.5)*.25;Yo(c.x*S,c.y,c.z*S,c),l.setXYZ(b,c.x,c.y,c.z)}a.computeVertexNormals();const u=Tt(new B(a,t),.06);n.add(u);const d=new pn(.035,.5,2,6);for(const b of[1,-1])for(const[M,S]of[[.35,1],[-.35,.6]]){const R=Yo(-.12,M,b*.3,new L),A=Yo(-.12,M-.1,b*.3,new L),I=new B(d,o);I.position.copy(R),I.scale.set(1,S,.4),I.rotation.z=Math.atan2(A.y-R.y,A.x-R.x)-Math.PI/2,I.userData.noOutline=!0,n.add(I)}const p=Tt(new B(he([[0,-.1],[.3,-.08],[.36,0],[.28,.08],[0,.12]],12),e),.045);p.position.set(0,.97,0),n.add(p);const f=new ls([new L(0,1,0),new L(.03,1.22,0),new L(.16,1.38,0),new L(.32,1.44,0)]),g=Tt(new B(ve(new ai(f,8,.075,6,!1)),e),.045);n.add(g);const v=Tt(new B(new pe(.075,8,6),e),.045);v.position.set(.32,1.44,0),n.add(v);const m=he([[0,-.2],[.11,-.15],[.15,-.03],[.12,.1],[.06,.24],[0,.42]],10),h=m.clone();h.scale(1,1,.35);const _=m.clone();_.scale(.55,.6,.85),_.translate(0,-.06,0);const x=[[.55,0,1.15,-.5],[.55,Math.PI,1,.6],[0,.6,.95,-.9],[.05,-2.4,.9,1],[-.5,1.7,.8,.5],[-.55,-1.2,.75,-.4],[.75,1.9,.85,.2],[.2,3.9,.8,.3]];for(const[b,M,S,R]of x){const A=Yo(0,b,0,new L),I=.36-(.6-b)*.05,z=new te;z.position.copy(A),z.rotation.y=M;const N=new te;N.position.set(I+.2*S,.1,0),N.rotation.z=-.8+R*.3,N.scale.setScalar(S*1.55),N.add(Tt(new B(h,i),.04));const X=new B(_,s);X.userData.noOutline=!0,N.add(X),z.add(N),n.add(z)}n.updateMatrixWorld(!0);const w=new Ls().setFromObject(u).getCenter(new L);for(const b of n.children)b.position.sub(w);return n}const Zb=Object.freeze(Object.defineProperty({__proto__:null,build:Yb,meta:qb},Symbol.toStringTag,{value:"Module"})),jb={type:"croissant",label:"Croissant",kind:"food",radius:1.25,ellipsoid:[1.3,.8,.45],cap:{fill:"#f8dfa4",rim:"#d0802a",pattern:"crumb"},burst:"crumbs",burstColor:"#eaa53c",points:1},Kb=5;function Jb(){const n=new te,t=.95,e=Math.PI*1.17,i=-Math.PI*.17,s=new oi;s.getPoint=(_,x=new L)=>{const y=e+(i-e)*_,w=Math.abs(_-.5)*2;return x.set(Math.cos(y)*t*(1-.12*w*w),Math.sin(y)*t-.15*w*w*w,0)};const o=60,r=12,a=new ai(s,o,1,r,!1),l=a.attributes.position,c=new Float32Array(l.count*3),u=new L,d=new L,p=new Wt("#b0581a"),f=new Wt("#e8952e"),g=new Wt("#f8c45c");for(let _=0;_<=o;_++){const x=_/o;s.getPointAt(x,u);const y=Math.abs(Math.sin(Math.PI*Kb*x)),w=Math.pow(Math.sin(Math.PI*Math.min(Math.max(x,.02),.98)),.75);let b=Math.max(.07,.56*w*(.78+.22*Math.sqrt(y)));(_===0||_===o)&&(b=.02);for(let M=0;M<=r;M++){const S=_*(r+1)+M;d.fromBufferAttribute(l,S).sub(u),d.multiplyScalar(b),d.z*=.8,d.add(u),l.setXYZ(S,d.x,d.y,d.z);const R=y<.3?p:y<.75?f:g;c[S*3]=R.r,c[S*3+1]=R.g,c[S*3+2]=R.b}}a.setAttribute("color",new We(c,3));const v=ve(a);v.computeBoundingBox();const m=v.boundingBox;v.translate(-(m.min.x+m.max.x)/2,-(m.min.y+m.max.y)/2,0);const h=new B(v,Lt("#ffffff",{vertexColors:!0}));return n.add(Tt(h,.06)),n}const Qb=Object.freeze(Object.defineProperty({__proto__:null,build:Jb,meta:jb},Symbol.toStringTag,{value:"Module"})),ty={type:"energydose",label:"Energydose",kind:"food",radius:.95,ellipsoid:[.43,1.06,.43],cap:{fill:"#f4d03a",rim:"#c9d2dc",pattern:"liquid"},burst:"fizz",burstColor:"#f7e04a",points:1};function ey(n,t=.06){const e=n.geometry,i=ve(e.clone()),s=(d,p)=>Math.round(d.getX(p)*1e3)+","+Math.round(d.getY(p)*1e3)+","+Math.round(d.getZ(p)*1e3),o=new Map,r=i.attributes.position,a=i.attributes.normal;for(let d=0;d<r.count;d++)o.set(s(r,d),d);const l=e.attributes.position,c=e.attributes.normal;for(let d=0;d<l.count;d++){const p=o.get(s(l,d));p!==void 0&&c.setXYZ(d,a.getX(p),a.getY(p),a.getZ(p))}c.needsUpdate=!0;const u=new B(i,$i(t));return u.userData.isOutline=!0,n.add(u),n}const ys=-1.06,Xr=1.07;function ny(){return $e(512,512,(n,t,e)=>{const i="#17120e",s=r=>(1-(r-ys)/(Xr-ys))*e;n.fillStyle="#1f52c4",n.fillRect(0,0,t,e),n.fillStyle="#0d3b8c",n.beginPath(),n.moveTo(0,s(-.2)),n.lineTo(t,s(.5)),n.lineTo(t,s(-.95)),n.lineTo(0,s(-.95)),n.closePath(),n.fill(),n.fillStyle="#d5dde6",n.strokeStyle=i,n.lineWidth=4,n.beginPath(),n.moveTo(0,s(-.12)),n.lineTo(t,s(.58)),n.lineTo(t,s(.46)),n.lineTo(0,s(-.24)),n.closePath(),n.fill(),n.stroke();for(const r of[.25*t,.75*t]){const l=[[10,-70],[-22,4],[-2,4],[-14,70],[24,-12],[4,-12],[18,-70]];n.beginPath(),l.forEach(([c,u],d)=>{const p=r+c*1.15,f=s(.12)+u*1.15*1.3;d?n.lineTo(p,f):n.moveTo(p,f)}),n.closePath(),n.fillStyle="#ffd21a",n.lineWidth=7,n.strokeStyle=i,n.lineJoin="round",n.stroke(),n.fill(),n.fillStyle="#fff4a6",n.beginPath(),n.moveTo(r+8*1.15,s(.12)-60*1.15*1.3),n.lineTo(r-12*1.15,s(.12)-4),n.lineTo(r-4*1.15,s(.12)-4),n.closePath(),n.fill()}const o=(r,a)=>{n.fillStyle="#c9d2dc",n.fillRect(0,s(a),t,s(r)-s(a)),n.fillStyle="#eef3f8",n.fillRect(0,s(a)+(s(r)-s(a))*.25,t,(s(r)-s(a))*.2)};o(.86,Xr),o(ys,-.94),n.fillStyle=i,n.fillRect(0,s(.86)-2,t,5),n.fillRect(0,s(-.94)-2,t,5),n.fillStyle="rgba(255,255,255,0.55)";for(const r of[.1*t,.6*t])n.fillRect(r,s(.84),10,s(-.92)-s(.84))})}function iy(){const n=new te,t=[[0,ys+.02],[.28,ys],[.36,-1.03],[.42,-.94],[.43,-.8],[.43,0],[.43,.8],[.4,.92],[.35,1],[.36,Xr],[.33,Xr+.005],[.31,1.02],[0,1.02]],e=new Wi(t.map(([a,l])=>new Pt(a,l)),24),i=e.attributes.position,s=e.attributes.uv;for(let a=0;a<i.count;a++)s.setY(a,(i.getY(a)-ys)/(Xr-ys));e.rotateY(-Math.PI/2);const o=new B(e,Lt("#ffffff",{map:ny()}));n.add(ey(o,.055));const r=new B(new Dn(.2,.03,.13,2,.012),Lt("#aeb8c4",{steps:2}));return r.position.set(0,1.04,.07),n.add(Tt(r,.025)),n}const sy=Object.freeze(Object.defineProperty({__proto__:null,build:iy,meta:ty},Symbol.toStringTag,{value:"Module"})),ry={type:"espresso",label:"Espresso",kind:"power",radius:1.2,ellipsoid:[1,.95,1],cap:{fill:"#3b1f10",rim:"#ffffff",pattern:"liquid"},burst:"sparks",burstColor:"#f5b21a",points:1};let Zo=null;function oy(){return Zo||(Zo=$e(128,128,(n,t,e)=>{const i=[[1,"rgba(255,214,90,0.22)"],[.8,"rgba(255,205,60,0.38)"],[.62,"rgba(255,196,40,0.55)"]];for(const[s,o]of i)n.fillStyle=o,n.beginPath(),n.arc(t/2,e/2,s*t/2-1,0,Math.PI*2),n.fill()}),Zo)}function ay(n,t){const e=new Qa(new ao({map:oy(),transparent:!0,depthWrite:!1}));e.scale.set(t,t,1),e.userData.noOutline=!0,e.userData.glow=!0;const i=new L;e.onBeforeRender=function(){const s=this.parent;s&&(s.getWorldPosition(i),i.z-=1.6,s.worldToLocal(i),this.position.copy(i),this.updateMatrixWorld())},n.add(e)}function ly(n){const t=new cs;return[[.1,1],[-.45,-.05],[-.02,-.05],[-.2,-1],[.45,.15],[.02,.15],[.25,1]].forEach(([i,s],o)=>o?t.lineTo(i*n,s*n):t.moveTo(i*n,s*n)),t.closePath(),t}function cy(){const n=new te;ay(n,3.2);const t=new te;t.rotation.x=.42,n.add(t);const e=Lt("#ffffff"),i=new B(he([[0,-.62],[.42,-.62],[.5,-.58],[.95,-.5],[1.02,-.44],[.98,-.41],[.55,-.48],[0,-.5]],22),e);t.add(Tt(i,.05));const s=new B(new Vn(.75,.025,4,32),ie("#f5b21a"));s.rotation.x=Math.PI/2,s.position.y=-.455,s.userData.noOutline=!0,t.add(s);const o=[[0,-.5],[.3,-.5],[.4,-.44],[.52,-.2],[.58,.1],[.6,.3],[.58,.34],[.52,.33],[.5,.1],[0,.08]],r=new B(he(o,20),e);t.add(Tt(r,.055));const a=new B(new an(.51,28),ie("#3b1f10"));a.rotation.x=-Math.PI/2,a.position.y=.24,a.userData.noOutline=!0,t.add(a);const l=new B(new Ps(.36,.5,28),ie("#b8773c"));l.rotation.x=-Math.PI/2,l.position.y=.245,l.userData.noOutline=!0,t.add(l);const c=new B(new an(.07,10),ie("#ffffff"));c.rotation.x=-Math.PI/2,c.position.set(-.15,.25,-.05),c.scale.set(1.6,1,1),c.userData.noOutline=!0,t.add(c);const u=new B(new Vn(.2,.065,6,12,Math.PI*1.3),e);u.position.set(.6,-.08,0),u.rotation.z=-Math.PI*.65,t.add(Tt(u,.045));const d=new Is(ly(.3),{depth:.05,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1}),p=ve(d.clone()),f=Lt("#f5b21a",{emissive:"#7a4c00",steps:2});for(const m of[1,-1]){const h=new B(d,f),_=new B(p,$i(.03));_.userData.isOutline=!0,h.add(_),h.position.set(0,-.08,m*.56),h.rotation.set(m>0?-.13:.13,m>0?0:Math.PI,0),t.add(h)}const g=Lt("#fff6e0",{steps:2}),v=[[-.22,.95,0],[.05,1.15,1],[.3,.9,2]];for(const[m,h,_]of v){const x=[];for(let A=0;A<=6;A++){const I=A/6;x.push(new L(m+Math.sin(I*Math.PI*2+_)*.11,.42+I*(h-.42),Math.cos(I*5+_)*.05))}const y=new ls(x),w=new ai(y,14,1,5,!1),b=w.attributes.position,M=new L,S=new L;for(let A=0;A<=14;A++){y.getPointAt(A/14,M);const I=.055*(1-A/14*.65);for(let z=0;z<=5;z++){const N=A*6+z;S.fromBufferAttribute(b,N).sub(M).multiplyScalar(I).add(M),b.setXYZ(N,S.x,S.y,S.z)}}const R=new B(ve(w),g);t.add(Tt(R,.03))}return t.position.y=-.18,n}const uy=Object.freeze(Object.defineProperty({__proto__:null,build:cy,meta:ry},Symbol.toStringTag,{value:"Module"})),fy={type:"feuerwerk",label:"Feuerwerk",kind:"power",radius:1.2,ellipsoid:[.55,1.2,.45],cap:{fill:"#3a2a1e",rim:"#f5b21a",pattern:"plain"},burst:"sparks",burstColor:"#f5b21a",points:1},dy="#ffd23f";function Vd(n,t,e,i,s){const o=new cs;for(let a=0;a<n*2;a++){const l=a/(n*2)*Math.PI*2+Math.PI/2,c=a%2?e:t,u=Math.cos(l)*c,d=Math.sin(l)*c;a===0?o.moveTo(u,d):o.lineTo(u,d)}o.closePath();const r=new Is(o,{depth:i,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:1,curveSegments:1});return r.translate(0,0,-i/2),ve(r)}function jo(n,t=.05,e=.13){return Tt(n,t),Tt(n,e,dy),n}function hy(){const n=new te,t=new te;t.rotation.z=-.45,n.add(t);const e=Lt("#f5b21a",{emissive:"#6a3f00"}),i=Lt("#e23b2e",{emissive:"#3a0800"}),s=Lt("#4a3324",{steps:2}),o=ie("#ffe14a"),r=ie("#ffffff"),a=he([[0,-.72],[.28,-.72],[.32,-.67],[.32,.44],[.29,.48],[0,.48]],20);t.add(jo(new B(a,e)));const l=he([[0,.44],[.33,.44],[.35,.5],[.27,.72],[.13,.92],[0,1]],20);t.add(jo(new B(l,i)));for(const[w,b]of[[.12,.26],[-.22,-.08]]){const M=new B(he([[.32,w-.005],[.328,w],[.328,b],[.32,b+.005]],20),i);M.userData.noOutline=!0,t.add(M)}const c=new B(new pn(1,1,2,8),r);c.scale.set(.04,.3,.015),c.position.set(-.15,0,.29),c.rotation.y=-.5,c.userData.noOutline=!0,t.add(c);const u=c.clone();u.scale.set(.035,.08,.015),u.position.set(-.15,.6,.27),t.add(u);const d=new cs;d.moveTo(0,.2),d.lineTo(.3,-.2),d.lineTo(.3,-.42),d.lineTo(0,-.3),d.closePath();const p=new Is(d,{depth:.04,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1,curveSegments:1});p.translate(0,0,-.02);const f=ve(p);for(let w=0;w<3;w++){const b=new te;b.rotation.y=w/3*Math.PI*2+.5;const M=jo(new B(f,i),.04,.1);M.position.set(.28,-.42,0),b.add(M),t.add(b)}const g=new ls([new L(0,-.7,0),new L(.05,-.92,.02),new L(-.1,-1.06,0),new L(.02,-1.2,0)]);t.add(Tt(new B(ve(new ai(g,10,.04,5,!1)),s),.035));const v=new te;v.position.set(.02,-1.24,0),t.add(v);const m=Vd(6,.3,.12,.06,.02),h=jo(new B(m,o),.04,.09);v.add(h);const _=new B(m,o);Tt(_,.04),_.rotation.y=Math.PI/2,v.add(_);const x=new B(new pe(.08,10,8),r);x.userData.noOutline=!0,v.add(x);const y=Vd(4,.13,.04,.03,.012);for(const[w,b,M]of[[.6,.6,.1],[-.55,-.1,.15],[.45,-.75,-.1]]){const S=Tt(new B(y,o),.03);S.position.set(w,b,M),n.add(S)}return n}const py=Object.freeze(Object.defineProperty({__proto__:null,build:hy,meta:fy},Symbol.toStringTag,{value:"Module"})),V0={type:"schnitzel",label:"Schnitzel",kind:"food",radius:1.25,ellipsoid:[1.5,1.05,.3],cap:{fill:"#f7e6c8",rim:"#d9892a",pattern:"meat"},burst:"crumbs",burstColor:"#e9a23a",points:1},Yl=1.5,my=1.04,gy=.27;function _y(){return $e(512,512,(n,t,e)=>{const i=Oe(23);n.fillStyle="#eea53a",n.fillRect(0,0,t,e);const s=(o,r,a)=>{n.beginPath();const l=5+(i()*4|0);for(let c=0;c<l;c++){const u=c/l*Math.PI*2,d=a*(.55+i()*.6),p=o+Math.cos(u)*d,f=r+Math.sin(u)*d;c?n.lineTo(p,f):n.moveTo(p,f)}n.closePath(),n.fill()};n.fillStyle="#f7bd4c";for(let o=0;o<70;o++)s(i()*t,i()*e,14+i()*18);n.fillStyle="#c66a17";for(let o=0;o<420;o++)s(i()*t,i()*e,3+i()*6);n.fillStyle="#9a4b0e";for(let o=0;o<140;o++)s(i()*t,i()*e,1.5+i()*3);n.fillStyle="#ffd877";for(let o=0;o<320;o++)s(i()*t,i()*e,2.5+i()*5);n.fillStyle="#fff1b8";for(let o=0;o<90;o++)s(i()*t,i()*e,1.5+i()*2.5)})}function W0(){const n=new te,t=new pe(1,48,10);t.rotateX(Math.PI/2);const e=t.attributes.position,i=new L;for(let c=0;c<e.count;c++){i.fromBufferAttribute(e,c);const u=Math.hypot(i.x,i.y),d=Math.atan2(i.y,i.x),p=Math.cos(d),f=Math.sin(d),g=1+.16*(ri(p*1.3+4,f*1.3+2,.5,7)-.5)+.07*Math.sin(d*2+.9)+.035*Math.sin(d*11+1.3)+.025*Math.sin(d*19+.4)+.02*Math.sin(d*29+2.1),v=Math.pow(u,.5);let m=p*v*g*Yl,h=f*v*g*my;h-=.09*(m*m)/(Yl*Yl)-.04;const _=(ri(m*2.2,h*2.2,i.z*2,9)-.5)*.12,x=i.z*gy*(1+_)+i.z*.04*Math.sin(m*2.5+h);e.setXYZ(c,m,h,x)}const s=ve(t),o=new Float32Array(s.attributes.position.count*2),r=s.attributes.position;for(let c=0;c<r.count;c++)o[c*2]=.5+r.getX(c)/3.6+(r.getZ(c)<0?.13:0),o[c*2+1]=.5+r.getY(c)/3.6;s.setAttribute("uv",new We(o,2));const a=_y();a.wrapS=a.wrapT=Da;const l=new B(s,Lt("#ffffff",{map:a}));return n.add(Tt(l,.06)),n}const vy=Object.freeze(Object.defineProperty({__proto__:null,build:W0,meta:V0},Symbol.toStringTag,{value:"Module"})),My={...V0,type:"goldschnitzel",label:"Gold-Schnitzel",cap:{fill:"#fff1b0",rim:"#e08a12",pattern:"meat"},burst:"sparks",burstColor:"#ffd23a",points:5};function xy(){const n=W0(),t=Lt(qt.gold);n.traverse(i=>{i.isMesh&&!i.userData.isOutline&&(i.material.map&&i.material.map.dispose(),i.material=t)});const e=new Cn({color:"#fffbe6",side:tn,toneMapped:!1});for(const[i,s,o,r]of[[-.62,.34,.62,.13],[-.16,.5,.2,.12]])for(const a of[.33,-.33]){const l=new B(new an(.5,14).scale(o,r,1),e);l.position.set(i,s,a),l.rotation.z=.35,l.userData.noOutline=!0,n.add(l)}return n}const by=Object.freeze(Object.defineProperty({__proto__:null,build:xy,meta:My},Symbol.toStringTag,{value:"Module"})),yy={type:"happyhour",label:"Happy Hour",kind:"power",radius:1.25,ellipsoid:[1.2,1.2,.34],cap:{fill:"#ffd75a",rim:"#e08a12",pattern:"plain"},burst:"sparks",burstColor:"#f5b21a",points:1},Sy='900 {S}px Impact,Haettenschweiler,"Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif',Ar=Math.PI/5;function wy(n,t,e){let i=(n-Math.PI/2)%(2*Ar);i<0&&(i+=2*Ar);const s=Math.min(i,2*Ar-i);return t*e*Math.sin(Ar)/(t*Math.sin(s)+e*Math.sin(Ar-s))}function Ey(n,t,e){const i=new pe(1,60,10);i.rotateX(Math.PI/2);const s=ve(i),o=s.attributes.position;for(let r=0;r<o.count;r++){const a=o.getX(r),l=o.getY(r),c=o.getZ(r),u=wy(Math.atan2(l,a),n,t),d=Math.sign(c)*Math.pow(Math.abs(c),.55)*e;o.setXYZ(r,a*u,l*u,d)}return s.computeVertexNormals(),s}function Ty(){return $e(256,256,(n,t,e)=>{n.fillStyle="#e23b2e",n.fillRect(0,0,t,e),n.strokeStyle="#fff6e0",n.lineWidth=6,n.beginPath(),n.arc(t/2,e/2,t*.44,0,Math.PI*2),n.stroke(),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";const i=(s,o,r)=>{n.font=Sy.replace("{S}",r),n.lineWidth=12,n.strokeStyle="#17120e",n.strokeText(s,t/2,o),n.fillStyle="#ffd23a",n.fillText(s,t/2,o)};i("HAPPY",e*.37,74),i("HOUR",e*.65,80)})}function Ay(){return $e(256,256,(n,t,e)=>{const i=t/2,s=e/2;n.fillStyle="rgba(255,214,70,0.55)";for(let a=0;a<12;a++){const l=a/12*Math.PI*2;n.beginPath(),n.moveTo(i,s),n.lineTo(i+Math.cos(l-.09)*t*.5,s+Math.sin(l-.09)*e*.5),n.lineTo(i+Math.cos(l+.09)*t*.5,s+Math.sin(l+.09)*e*.5),n.closePath(),n.fill()}const o=n.createRadialGradient(i,s,0,i,s,t/2);o.addColorStop(0,"rgba(255,220,90,0.95)"),o.addColorStop(.45,"rgba(255,205,60,0.7)"),o.addColorStop(1,"rgba(255,190,40,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=o,n.fillRect(0,0,t,e),n.globalCompositeOperation="source-over";const r=n.createRadialGradient(i,s,0,i,s,t*.42);r.addColorStop(0,"rgba(255,224,110,0.8)"),r.addColorStop(1,"rgba(255,200,60,0)"),n.fillStyle=r,n.fillRect(0,0,t,e)})}const Zl=new L,Wd=new L;function Ry(){const n=new te,t=new Qa(new ao({map:Ay(),transparent:!0,depthWrite:!1}));t.scale.set(3.6,3.6,1),t.userData.noOutline=!0,t.userData.fx="glow",t.onBeforeRender=function(c,u,d){Zl.setFromMatrixPosition(this.parent.matrixWorld),Wd.setFromMatrixColumn(d.matrixWorld,2).normalize(),Zl.addScaledVector(Wd,-1.6),this.matrixWorld.setPosition(Zl)},n.add(t);const e=Lt("#f8be22",{emissive:new Wt("#6b4300")}),i=new B(Ey(1.3,.62,.3),e);n.add(Tt(i,.065));const s=he([[0,-.36],[.5,-.36],[.6,-.31],[.63,0],[.6,.31],[.5,.36],[0,.36]],28);s.rotateX(Math.PI/2),n.add(Tt(new B(s,Lt("#e23b2e")),.05));const o=Ty(),r=new an(.55,28);for(const c of[1,-1]){const u=new B(r,ie("#ffffff",{map:o}));u.position.z=.365*c,c<0&&(u.rotation.y=Math.PI),u.userData.noOutline=!0,n.add(u)}const a=ie("#ffffff"),l=new pe(1,8,4);for(const c of[1,-1])for(const[u,d,p,f,g]of[[-.62,.36,.95,.05,.2],[-.12,.98,.1,.045,.14]]){const v=new B(l,a);v.position.set(u*c,d,.24*c),v.rotation.z=p*c,v.scale.set(f,g,.03),v.userData.noOutline=!0,n.add(v)}return n}const Py=Object.freeze(Object.defineProperty({__proto__:null,build:Ry,meta:yy},Symbol.toStringTag,{value:"Module"})),Cy={type:"icedlatte",label:"Iced Latte",kind:"food",radius:1.2,ellipsoid:[.72,1.05,.72],cap:{fill:"#c8915e",rim:"#e9f4fa",pattern:"liquid"},burst:"juice",burstColor:"#9a6438",points:1},Ko=[[-1.2,"#dcecf4"],[-1.08,"#4a2410"],[-.5,"#8a4f26"],[-.05,"#c8915e"],[.3,"#f2e0c2"],[.72,"#e4f2f9"]],qa=.52,bs=.7,qr=-1.2,Ln=.95,vs=n=>qa+(bs-qa)*(n-qr)/(Ln-qr);function Ly(){const n=new te,t=[[0,qr],[qa-.06,qr],[qa,qr+.05]];for(let h=1;h<Ko.length;h++){const _=Ko[h][0];t.push([vs(_),_-.004],[vs(_),_+.004])}t.push([bs,Ln],[bs+.05,Ln+.02],[bs+.05,Ln+.08],[0,Ln+.08]);const e=he(t,18),i=e.attributes.position,s=new Float32Array(i.count*3),o=new Wt;for(let h=0;h<i.count;h++){const _=i.getY(h);let x=Ko[0][1];for(const[y,w]of Ko)_>=y-1e-4&&(x=w);_>Ln-.01&&(x="#ffffff"),o.set(x),s[h*3]=o.r,s[h*3+1]=o.g,s[h*3+2]=o.b}e.setAttribute("color",new We(s,3));const r=new B(e,Lt("#ffffff",{vertexColors:!0}));n.add(Tt(r,.06));const a=Oe(4),l=new Dn(.34,.3,.2,1,.06),c=Lt("#d9f1fb",{steps:2}),u=ie("#ffffff"),d=new Ke(.16,.05);for(let h=0;h<6;h++){const _=h/6*Math.PI*2+.3+a()*.3,x=.42+h%2*.2,y=vs(x)-.02,w=new B(l,c);w.position.set(Math.sin(_)*y,x,Math.cos(_)*y),w.rotation.set(0,_,(a()-.5)*.8),n.add(Tt(w,.03));const b=new B(d,u);b.position.set(-.06,.06,.105),b.rotation.z=.5,b.userData.noOutline=!0,w.add(b)}const p=[[bs+.09,Ln+.04],[bs+.1,Ln+.12],[bs-.02,Ln+.15],[.6,Ln+.27],[.4,Ln+.38],[.2,Ln+.42],[0,Ln+.43]],f=new B(he(p,18),Lt("#cfe8f4",{side:tn}));n.add(Tt(f,.05));const g=new B(new Nn(.08,.08,1,8),Lt("#2f6fd6"));g.position.set(.17,Ln+.55,0),g.rotation.z=-.28,n.add(Tt(g,.04));const v=ie("#ffffff");for(const h of[0,.2,.4]){const _=new B(new Nn(.084,.084,.09,8,1,!0),v);_.position.y=h,_.userData.noOutline=!0,g.add(_)}const m=ie("#ffffff",{side:tn});for(const h of[-.7,Math.PI-.7]){const _=new B(new Nn(vs(.8)+.008,vs(-.9)+.008,1.7,2,1,!0,0,.13),m);_.position.y=-.05,_.rotation.y=h;const x=new B(new Nn(vs(.8)+.008,vs(.1)+.008,.7,2,1,!0,0,.06),m);x.position.y=.45,x.rotation.y=h+.22;for(const y of[_,x])y.userData.noOutline=!0,n.add(y)}n.position.y=0;for(const h of n.children)h.position.y-=.25;return n}const Iy=Object.freeze(Object.defineProperty({__proto__:null,build:Ly,meta:Cy},Symbol.toStringTag,{value:"Module"})),Dy={type:"kaesekrainer",label:"Käsekrainer",kind:"food",radius:1.2,ellipsoid:[1.45,.55,.42],cap:{fill:"#f2a49a",rim:"#a8401f",pattern:"meat"},burst:"sauce",burstColor:"#f4c430",points:1},$0=1.05,$u=.42,In=3,du=(In-In*Math.cos(($0+$u)/In))*.5,Ny=new L(0,0,1);function Jo(n,t,e=$u){const i=n/In,s=e*Math.sin(t),o=new L((In-s)*Math.sin(i),In-(In-s)*Math.cos(i)-du,e*Math.cos(t)),r=new L(In*Math.sin(i),In-In*Math.cos(i)-du,0);return{p:o,n:o.clone().sub(r).normalize()}}function Qo(n,{p:t,n:e},i=0,s=0){return n.position.copy(t).addScaledVector(e,s),n.quaternion.setFromUnitVectors(Ny,e),n.rotateZ(i),n.userData.noOutline=!0,n}function Uy(){const n=new te,t=new pn($u,2*$0,5,14,12);t.rotateZ(-Math.PI/2);const e=ve(t),i=e.attributes.position;for(let u=0;u<i.count;u++){const d=i.getX(u),p=i.getY(u),f=i.getZ(u),g=d/In;i.setXYZ(u,(In-p)*Math.sin(g),In-(In-p)*Math.cos(g)-du,f)}e.computeVertexNormals(),n.add(Tt(new B(e,Lt("#b9492a")),.06));const s=new pe(1,8,4),o=ie("#3b170c");for(const u of[0,Math.PI,Math.PI/2,-Math.PI/2])for(const d of[-.78,-.26,.26,.78]){const p=Qo(new B(s,o),Jo(d,u),.55);p.scale.set(.055,.36,.065),n.add(p)}const r=Lt("#ffd43a",{steps:2}),a=new pe(1,8,4),l=Oe(9);for(let u=0;u<12;u++){const d=-1.15+u/11*2.3+(l()-.5)*.15,p=u%4*(Math.PI/2)+.75+(l()-.5)*.4,f=Qo(new B(a,r),Jo(d,p),l()*3),g=.06+l()*.04;f.scale.set(g*1.2,g,g*.45),n.add(f)}const c=ie("#ffffff");for(const u of[.62,Math.PI-.62]){const d=Qo(new B(s,c),Jo(-.45,u),Math.PI/2+.06);d.scale.set(.045,.42,.03),n.add(d);const p=Qo(new B(s,c),Jo(.2,u),0);p.scale.set(.05,.05,.03),n.add(p)}return n}const Oy=Object.freeze(Object.defineProperty({__proto__:null,build:Uy,meta:Dy},Symbol.toStringTag,{value:"Module"})),ky={type:"kartoffel",label:"Kartoffel",kind:"food",radius:1,ellipsoid:[1.05,.78,.72],cap:{fill:"#fbeaa2",rim:"#e8c25a",pattern:"plain"},burst:"crumbs",burstColor:"#f3dc8a",points:1};function Rr(n,t,e,i,s=.005){const o=t.attributes.position,r=t.attributes.normal,a=new L().fromBufferAttribute(o,e),l=new L().fromBufferAttribute(r,e);return i.position.copy(a).addScaledVector(l,s),i.lookAt(a.clone().addScaledVector(l,2)),i.userData.noOutline=!0,n.add(i),i}function ta(n,t){const e=n.attributes.position,i=new L;let s=0,o=-1/0;for(let r=0;r<e.count;r++){i.fromBufferAttribute(e,r).normalize();const a=i.dot(t);a>o&&(o=a,s=r)}return s}function Fy(){const n=new te,t=no([1.05,.77,.7],{detail:4,amp:.09,freq:1.2,seed:3}),e=new B(t,Lt("#f2cd62"));n.add(Tt(e,.06));const i=Oe(17),s=new an(1,9),o=ie("#9c6424"),r=ie("#d9a443"),a=[[.6,.3,.75],[-.5,-.4,.75],[.1,.6,-.8],[-.7,.2,-.6],[.8,-.4,-.3],[-.1,-.7,.2]];for(const p of a){const f=ta(t,new L(...p).normalize()),g=.06+i()*.04,v=new B(s,r);v.scale.set(g*1.9,g*1.3,1),Rr(n,t,f,v,.004).rotateZ(i()*3);const m=new B(s,o);m.scale.set(g*1.3,g*.6,1),Rr(n,t,f,m,.009).rotateZ(i()*3)}const l=ie("#fffbe6");for(const p of[[-.45,.4,.8],[.45,.4,-.8]]){const f=ta(t,new L(...p).normalize()),g=new B(s,l);g.scale.set(.2,.08,1),Rr(n,t,f,g,.01).rotateZ(.6);const v=ta(t,new L(p[0]+.25,p[1]-.12,p[2]).normalize()),m=new B(s,l);m.scale.set(.05,.05,1),Rr(n,t,v,m,.01)}const c=new an(1,7),u=ie("#3a9a34"),d=ie("#25702a");for(const p of[[.15,.75,.55],[-.2,.55,-.75]]){const f=ta(t,new L(...p).normalize()),g=Rr(n,t,f,new te,.012);g.rotateZ(i()*6);for(let v=0;v<3;v++){const m=v*2.1,h=new B(c,v===1?d:u);h.scale.set(.13,.085,1),h.position.set(Math.cos(m)*.1,Math.sin(m)*.1,v*.002),h.rotation.z=m,h.userData.noOutline=!0,g.add(h)}}return n}const zy=Object.freeze(Object.defineProperty({__proto__:null,build:Fy,meta:ky},Symbol.toStringTag,{value:"Module"})),By={type:"krapfen",label:"Krapfen",kind:"food",radius:1.15,ellipsoid:[1.08,.9,.95],cap:{fill:"#d42a2a",rim:"#f3d6a0",pattern:"cream"},burst:"sauce",burstColor:"#d42a2a",points:1};function Hy(){const n=new te,t=new te;t.rotation.x=.55,n.add(t);const e=1.08,i=.74,s=ve(new lo(1,6)),o=s.attributes.position,r=new Float32Array(o.count*3),a=new Wt("#c9772c"),l=new Wt("#f6dca6"),c=new Wt("#ffffff"),u=new Wt("#a85a1e"),d=new L;for(let m=0;m<o.count;m++){d.fromBufferAttribute(o,m);const h=d.y,_=e*(1+.05*Math.exp(-h*h*30));o.setXYZ(m,d.x*_,Math.sign(h)*Math.pow(Math.abs(h),1.15)*i,d.z*_);let x=a;Math.abs(h)<.13?x=l:Math.abs(h)<.2?x=u:h>.35?ri(d.x*4+3,d.y*4,d.z*4+7,5)>.42-(h-.35)*.8&&(x=c):h<-.35&&ri(d.x*4+9,d.y*4,d.z*4+1,8)>.72&&(x=c),r[m*3]=x.r,r[m*3+1]=x.g,r[m*3+2]=x.b}s.setAttribute("color",new We(r,3)),s.computeVertexNormals();const p=new B(s,Lt("#ffffff",{vertexColors:!0}));t.add(Tt(p,.06));const f=Lt("#d42a2a",{steps:2}),g=new B(ve(new pe(1,12,8)),f);g.geometry.scale(.3,.13,.3).computeVertexNormals(),g.position.set(.05,i*.98,.05),t.add(Tt(g,.035));const v=new B(new pe(.06,6,4),ie("#ffffff"));v.scale.set(1.3,.6,.9),v.position.set(-.04,i*.98+.11,.1),v.userData.noOutline=!0,t.add(v);for(const m of[.4,.4+Math.PI]){const h=new B(ve(new pe(1,10,8)),f);h.geometry.scale(.14,.11,.08).computeVertexNormals(),h.position.set(Math.sin(m)*e*1.04,0,Math.cos(m)*e*1.04),h.rotation.y=m,t.add(Tt(h,.03))}return n}const Gy=Object.freeze(Object.defineProperty({__proto__:null,build:Hy,meta:By},Symbol.toStringTag,{value:"Module"})),Vy={type:"kronleuchter",label:"Kronleuchter",kind:"hazard",radius:1.25,ellipsoid:[1.2,1.2,1.2],cap:{fill:"#cfeeff",rim:"#f5b21a",pattern:"plain"},burst:"glass",burstColor:"#a9dcff",points:1};function $d(n,t){const e=ve(new el(1,0)),i=e.attributes.position;for(let s=0;s<i.count;s++){const o=i.getY(s);i.setXYZ(s,i.getX(s)*n,o>0?o*t*.45:o*t,i.getZ(s)*n)}return e.computeVertexNormals(),e}function Wy(){const n=new te,t=Lt("#f5b21a"),e=Lt("#a9dcff"),i=Lt("#fff6e0",{steps:2}),s=Lt("#ff8a1c",{steps:2}),o=ie("#ffe14a"),r=ie("#ffffff"),a=he([[0,1],[.06,.96],[.05,.78],[.13,.66],[.06,.52],[.07,.28],[.2,.14],[.22,0],[.16,-.12],[.06,-.2],[.11,-.32],[0,-.42]].reverse(),14);n.add(Tt(new B(a,t),.05));const l=Tt(new B(new Vn(.1,.035,6,14),t),.04);l.position.y=1.08,n.add(l);const c=new Vn(.82,.055,6,32);c.rotateX(Math.PI/2);const u=Tt(new B(c,t),.045);u.position.y=-.02,n.add(u);const d=new ls([new L(.15,.02,0),new L(.55,-.12,0),new L(.92,-.02,0),new L(1,.24,0)]),p=ve(new ai(d,10,.045,5,!1)),f=he([[0,0],[.1,0],[.15,.08],[.13,.11],[0,.1]],10),g=he([[0,0],[.065,0],[.07,.04],[.07,.28],[.05,.31],[0,.31]],8),v=he([[0,-.1],[.07,-.06],[.08,.02],[.04,.12],[0,.22]],8),m=v.clone();m.scale(.5,.55,.5),m.translate(0,-.03,0);const h=5;for(let R=0;R<h;R++){const A=new te;A.rotation.y=R/h*Math.PI*2+.3,A.add(Tt(new B(p,t),.035));const I=Tt(new B(f,t),.035);I.position.set(1,.24,0),A.add(I);const z=Tt(new B(g,i),.035);z.position.set(1,.31,0),A.add(z);const N=Tt(new B(v,s),.03);N.position.set(1,.75,0),A.add(N);const X=new B(m,o);X.userData.noOutline=!0,N.add(X),n.add(A)}const _=$d(.085,.3),x=$d(.16,.5),y=new Nn(.012,.012,1,4),w=ie("#c98a14"),b=10;for(let R=0;R<b;R++){const A=R/b*Math.PI*2,I=R%2?.14:.26,z=Math.cos(A)*.82,N=Math.sin(A)*.82,X=new B(y,w);X.scale.set(1,I,1),X.position.set(z,-.04-I/2,N),X.userData.noOutline=!0,n.add(X);const q=Tt(new B(_,e),.035);q.position.set(z,-.04-I-.13,N),q.rotation.y=A,n.add(q)}const M=Tt(new B(x,e),.045);M.position.y=-.42-.24,M.rotation.y=.4,n.add(M);const S=new B(new Ke(.035,.22),r);return S.position.set(-.05,0,.1),S.rotation.z=.25,S.userData.noOutline=!0,M.add(S),n.children.forEach(R=>{R.position.y+=.05}),n}const $y=Object.freeze(Object.defineProperty({__proto__:null,build:Wy,meta:Vy},Symbol.toStringTag,{value:"Module"})),Xy={type:"leberkaessemmel",label:"Leberkässemmel",kind:"food",radius:1.25,ellipsoid:[1.3,.85,1],cap:{fill:"#f39a9a",rim:"#e3a04a",pattern:"layers"},burst:"crumbs",burstColor:"#f2a07a",points:1};function qy(){return $e(128,128,(n,t,e)=>{const i=Oe(4);n.fillStyle="#b8642e",n.fillRect(0,0,t,e),n.fillStyle="#f28f8c",n.fillRect(9,9,t-18,e-18),n.fillStyle="#ffb9b4";for(let s=0;s<40;s++)n.beginPath(),n.arc(12+i()*(t-24),12+i()*(e-24),1+i()*2,0,7),n.fill();n.fillStyle="#e0706f";for(let s=0;s<25;s++)n.beginPath(),n.arc(12+i()*(t-24),12+i()*(e-24),1+i()*1.5,0,7),n.fill()})}function Yy(){return $e(256,256,(n,t,e)=>{const i=Oe(6),s=t/2,o=e/2,r=t/2*(1/1.1);n.fillStyle="#eaa140",n.fillRect(0,0,t,e),n.fillStyle="#f6bd5c";for(let a=0;a<18;a++)n.beginPath(),n.arc(s+(i()-.5)*t*.8,o+(i()-.5)*e*.8,6+i()*10,0,7),n.fill();n.lineCap="round";for(let a=0;a<5;a++){n.strokeStyle="#7a3c0e",n.lineWidth=6,n.beginPath();for(let l=0;l<=16;l++){const c=l/16*.62,u=a*1.2566+1.4*c,d=s+Math.cos(u)*c*r,p=o+Math.sin(u)*c*r;l?n.lineTo(d,p):n.moveTo(d,p)}n.stroke()}n.fillStyle="#fff2cf";for(let a=0;a<40;a++)n.beginPath(),n.arc(i()*t,i()*e,1+i()*1.5,0,7),n.fill()})}function Zy(){const n=new te,t=Lt("#eaa140"),e=new B(he([[0,-.78],[.45,-.76],[.78,-.68],[.96,-.52],[1.02,-.36],[.98,-.24],[.86,-.2],[0,-.2]],22),t);n.add(Tt(e,.06));const i=new B(he([[0,.2],[.86,.2],[.99,.27],[1.03,.42],[.95,.62],[.75,.8],[.42,.9],[0,.92]],22),t);{const u=i.geometry,d=u.attributes.position,p=new Float32Array(d.count*2);for(let f=0;f<d.count;f++)p[f*2]=.5+d.getX(f)/2.2,p[f*2+1]=.5+d.getZ(f)/2.2;u.setAttribute("uv",new We(p,2)),i.material=Lt("#ffffff",{map:Yy()})}i.rotation.z=.06,n.add(Tt(i,.06));const s=ie("#fbe3ad"),o=new Nn(.93,.93,.05,22,1,!0);for(const u of[-.22,.22]){const d=new B(o,s);d.position.y=u,d.userData.noOutline=!0,n.add(d)}const r=new B(new Dn(2.35,.44,1.75,2,.12),Lt("#ffffff",{map:qy()}));r.position.set(.24,0,.08),r.rotation.y=.32,n.add(Tt(r,.055));const a=new B(no([.3,.1,.24],{detail:2,amp:.25,freq:2.2,seed:8}),Lt("#f5c518",{steps:2}));a.position.set(1.12,.25,.36),a.rotation.y=.32,n.add(Tt(a,.04));const l=new B(no([.09,.16,.08],{detail:2,amp:.1,seed:2}),a.material);l.position.set(1,.1,.72),n.add(Tt(l,.04));const c=new B(new an(.06,8),ie("#fff6c2"));return c.position.set(1.06,.355,.36),c.rotation.x=-Math.PI/2,c.scale.set(1.6,1,1),c.userData.noOutline=!0,n.add(c),n}const jy=Object.freeze(Object.defineProperty({__proto__:null,build:Zy,meta:Xy},Symbol.toStringTag,{value:"Module"})),Ky={type:"macbook",label:"Laptop",kind:"hazard",radius:1.35,ellipsoid:[1.2,.9,.75],cap:{fill:"#3a4452",rim:"#c9d2de",pattern:"plain"},burst:"sparks",burstColor:"#9fd6ff",points:1};let ea=null,na=null;function Jy(){return ea||(ea=$e(256,168,(n,t,e)=>{n.fillStyle="#16202e",n.fillRect(0,0,t,e),n.fillStyle="#2a3a52",n.fillRect(0,0,t,18),n.fillStyle="#e23b2e",n.beginPath(),n.arc(12,9,4.5,0,7),n.fill(),n.fillStyle="#f5b21a",n.beginPath(),n.arc(26,9,4.5,0,7),n.fill(),n.fillStyle="#6fd08a",n.beginPath(),n.arc(40,9,4.5,0,7),n.fill(),n.fillStyle="#e9f1fb",n.fillRect(14,28,108,128),n.fillStyle="#0d3b8c",n.fillRect(24,38,70,10),n.fillStyle="#8fa3bd";for(let s=0;s<9;s++)n.fillRect(24,58+s*10,s%4===3?50:86,5);n.strokeStyle="#8fb6ea",n.lineWidth=3,n.beginPath(),n.moveTo(138,30),n.lineTo(138,152),n.lineTo(246,152),n.stroke(),[70,98,54,112,84].forEach((s,o)=>{n.fillStyle=o===3?"#9fd6ff":"#2f6fd6",n.fillRect(146+o*20,152-s,14,s)}),n.fillStyle="rgba(255,255,255,0.10)",n.beginPath(),n.moveTo(150,0),n.lineTo(200,0),n.lineTo(110,e),n.lineTo(60,e),n.fill()}),ea)}function Qy(){return na||(na=$e(256,160,(n,t,e)=>{n.fillStyle="#c9d2de",n.fillRect(0,0,t,e),n.fillStyle="#2a3140";const i=16,s=3;for(let o=0;o<5;o++)for(let r=14;r+i<=t-14;r+=i+s)n.fillRect(r,10+o*(i+s),i,i);n.fillStyle="#c9d2de",n.fillRect(14,10+4*(i+s),t-28,i),n.fillStyle="#2a3140",n.fillRect(14,10+4*(i+s),34,i),n.fillRect(54,10+4*(i+s),148,i),n.fillRect(208,10+4*(i+s),34,i),n.strokeStyle="#8f9bb0",n.lineWidth=3,n.strokeRect(84,112,88,42)}),na)}function tS(){const n=new te,t=new te;t.rotation.x=.32,n.add(t);const e=Lt("#c9d2de"),i=2.3,s=1.45,o=.1,r=1.5,a=new B(new Dn(i,o,s,2,.045),e);a.position.set(0,-.7,s/2-.05),t.add(Tt(a,.05));const l=new B(new Ke(i-.16,s-.14),ie("#ffffff",{map:Qy()}));l.rotation.x=-Math.PI/2,l.position.set(0,-.7+o/2+.003,s/2-.05),l.userData.noOutline=!0,t.add(l);const c=new Nn(.07,.07,.03,8),u=ie("#2a3140");for(const[h,_]of[[-.95,.1],[.95,.1],[-.95,1.2],[.95,1.2]]){const x=new B(c,u);x.position.set(h,-.7-o/2-.012,_),x.userData.noOutline=!0,t.add(x)}const d=new te;d.position.set(0,-.7,-.05),d.rotation.x=-.12,t.add(d);const p=new B(new Dn(i,r,.08,2,.035),e);p.position.set(0,r/2,-.04),d.add(Tt(p,.05));const f=new B(new Ke(i-.08,r-.08),ie("#141922"));f.position.set(0,r/2,.002),f.userData.noOutline=!0,d.add(f);const g=new B(new Ke(i-.26,r-.3),ie("#ffffff",{map:Jy()}));g.position.set(0,r/2+.03,.004),g.userData.noOutline=!0,d.add(g);const v=ie("#eef4fb");for(const[h,_]of[[-.55,.16],[-.3,.06]]){const x=new B(new Ke(_,r-.3),v);x.position.set(-h,r/2,-.082),x.rotation.set(0,Math.PI,-.35),x.userData.noOutline=!0,d.add(x)}const m=new B(new Nn(.06,.06,i-.5,10),Lt("#8a95a8"));return m.rotation.z=Math.PI/2,m.position.set(0,0,-.02),d.add(Tt(m,.03)),t.position.set(0,.15,-.53),n}const eS=Object.freeze(Object.defineProperty({__proto__:null,build:tS,meta:Ky},Symbol.toStringTag,{value:"Module"})),nS={type:"mateflasche",label:"Mate",kind:"food",radius:1.2,ellipsoid:[.5,1.3,.5],cap:{fill:"#c9792a",rim:"#5e2c0e",pattern:"liquid"},burst:"fizz",burstColor:"#e7b04a",points:1};function iS(){const n=new te,t=-1.3,e=[[0,t],[.36,t],[.47,t+.06],[.5,t+.2],[.5,.15],[.47,.38],[.36,.58],[.24,.76],[.19,.95],[.18,1.05],[.21,1.08],[.21,1.14],[0,1.14]],i=new B(he(e,22),Lt("#7b3a12"));n.add(Tt(i,.06));const s=[[0,1.06],[.25,1.06],[.255,1.12],[.24,1.26],[.2,1.29],[0,1.3]],o=new B(he(s,14),Lt("#f5c21a"));n.add(Tt(o,.045));const r=[[.5,-.62],[.525,-.6],[.525,.06],[.5,.08]],a=new B(he(r,22),Lt("#f7c51c",{side:tn}));n.add(Tt(a,.03));const l=new B(he([[.528,-.18],[.532,-.17],[.532,-.1],[.528,-.09]],22),Lt("#e08a12",{steps:2}));l.userData.noOutline=!0,n.add(l);const c=ie("#ffffff",{side:tn}),u=new Nn(.506,.506,.5,3,1,!0,0,.2),d=new Nn(.506,.506,.18,2,1,!0,0,.1),p=new Nn(.198,.248,.19,2,1,!0,0,.32),f=new pe(.05,6,4);for(const g of[-.75,Math.PI-.75]){const v=new B(u,c);v.position.y=-.92,v.rotation.y=g;const m=new B(d,c);m.position.y=-.86,m.rotation.y=g+.3;const h=new B(p,c);h.position.y=.855,h.rotation.y=g;const _=new B(f,c),x=g+.1;_.position.set(Math.sin(x)*.42,.45,Math.cos(x)*.42),_.scale.set(1.3,1.6,.6),_.lookAt(0,.45,0);for(const y of[v,m,h,_])y.userData.noOutline=!0,n.add(y)}return n}const sS=Object.freeze(Object.defineProperty({__proto__:null,build:iS,meta:nS},Symbol.toStringTag,{value:"Module"})),rS={type:"mozzarella",label:"Mozzarella",kind:"food",radius:.98,ellipsoid:[.95,.88,.95],cap:{fill:"#fdfbf3",rim:"#dfe6ef",pattern:"cream"},burst:"cream",burstColor:"#ffffff",points:1},oS=new L(0,0,1);function aS(n,t){const e=ve(new pe(1,12,12)),i=e.attributes.position;for(let s=0;s<i.count;s++){const o=i.getX(s),r=i.getY(s),a=i.getZ(s),l=Math.sqrt(Math.max(0,1-r))/1.09,c=r*n,u=-o*t*l,d=a*.05*(.4+l)-.45*(c*c+u*u)+.05*Math.abs(u)/t;i.setXYZ(s,c,u,d)}return e.computeVertexNormals(),e}function Xd(n,t,e,i,s,o){const r=new te;r.position.copy(t).multiplyScalar(o),r.quaternion.setFromUnitVectors(oS,t),r.rotateZ(s),r.add(Tt(new B(aS(e,i),Lt("#3f9e3a")),.045));const a=new B(new pe(1,8,4),Lt("#8fd46a",{steps:2}));a.scale.set(e*.7,.018,.02),a.position.set(-e*.1,0,.045),a.userData.noOutline=!0,r.add(a);const l=new B(new pe(1,8,4),Lt("#3f9e3a"));l.scale.set(.12,.03,.03),l.position.set(-e*1.05,0,-.02),r.add(Tt(l,.03)),n.add(r)}function lS(){const n=new te,t=ve(new pe(1,24,16)),e=t.attributes.position;for(let o=0;o<e.count;o++){const r=e.getX(o),a=e.getY(o),l=e.getZ(o),c=1+(ri(r*1.4+3,a*1.4+5,l*1.4+7,4)-.5)*.09,u=a>0?.05*Math.exp(-(r*r+l*l)/.03):0;e.setXYZ(o,r*.95*c,(a*.88+u)*c,l*.95*c)}t.computeVertexNormals(),n.add(Tt(new B(t,Lt("#dde6f2")),.06));const i=new L(.12,.3,.95).normalize();Xd(n,i,.62,.36,.55,.92);const s=new L(-.3,.3,-.9).normalize();return Xd(n,s,.5,.3,2.6,.92),n}const cS=Object.freeze(Object.defineProperty({__proto__:null,build:lS,meta:rS},Symbol.toStringTag,{value:"Module"})),uS={type:"paprika",label:"Paprika",kind:"food",radius:1.05,ellipsoid:[.95,1,.95],cap:{fill:"#fde98a",rim:"#f2b705",pattern:"seeds"},burst:"juice",burstColor:"#f7c21e",points:1},qd=new L(0,0,1),X0=Math.PI/4;function jl(n,t,e){const i=Math.sqrt(n*n+e*e),s=Math.atan2(e,n),o=Math.cos(4*(s-X0)),r=1-.16*Math.max(0,-t),a=i*(1+.17*o)*r*(1+.06*t)*.88;let l=t*1.04;return t>0&&(l-=.26*Math.exp(-(i*i)/.07)),t<0&&(l-=.12*o*Math.pow(i,1.5)*-t*1.6),[Math.cos(s)*a,l,Math.sin(s)*a]}function fS(){const n=new te,t=ve(new pe(1,24,14)),e=t.attributes.position;for(let g=0;g<e.count;g++){const[v,m,h]=jl(e.getX(g),e.getY(g),e.getZ(g));e.setXYZ(g,v,m,h)}t.computeVertexNormals(),n.add(Tt(new B(t,Lt("#f9c51c")),.06));const i=Lt("#3b9a3c"),s=ve(new pe(1,20,6)),o=s.attributes.position;for(let g=0;g<o.count;g++){const v=o.getX(g),m=o.getY(g),h=o.getZ(g),_=.24*(1+.25*Math.cos(4*Math.atan2(h,v)));o.setXYZ(g,v*_,m*.07,h*_)}s.computeVertexNormals();const r=new B(s,i);r.position.y=.84,n.add(Tt(r,.045));const a=ve(new pn(.085,.5,3,8,6)),l=a.attributes.position;for(let g=0;g<l.count;g++){const v=l.getX(g),m=l.getY(g)+.25,h=l.getZ(g),_=.55,x=m/_;l.setXYZ(g,_-(_-v)*Math.cos(x),(_-v)*Math.sin(x),h)}a.computeVertexNormals();const c=new B(a,Lt("#2f8a33"));c.position.set(-.02,.84,0),c.rotation.y=.5,n.add(Tt(c,.045));const u=Lt("#cf8c08",{steps:2}),d=new pe(1,8,4);for(let g=0;g<4;g++){const v=X0+Math.PI/4+g*(Math.PI/2);for(const m of[.42,.05,-.36]){const h=Math.sqrt(1-m*m),[_,x,y]=jl(Math.cos(v)*h,m,Math.sin(v)*h),w=new L(_,x*.4,y).normalize(),b=new B(d,u);b.position.set(_,x,y),b.quaternion.setFromUnitVectors(qd,w),b.scale.set(.035,m>.3?.17:.22,.03),b.userData.noOutline=!0,n.add(b)}}const p=ie("#ffffff"),f=new pe(1,10,6);for(const g of[Math.PI/2+.45,-Math.PI/2+.45])for(const[v,m,h]of[[.18,.08,.3],[-.32,.05,.07]]){const _=Math.cos(g),x=Math.sin(g),y=Math.sqrt(1-v*v),[w,b,M]=jl(_*y,v,x*y),S=new L(w,b*.3,M).normalize(),R=new B(f,p);R.position.set(w,b,M),R.quaternion.setFromUnitVectors(qd,S),R.scale.set(m,h,.03),R.userData.noOutline=!0,n.add(R)}return n}const dS=Object.freeze(Object.defineProperty({__proto__:null,build:fS,meta:uS},Symbol.toStringTag,{value:"Module"})),hS={type:"pausenuhr",label:"Pausenuhr",kind:"hazard",radius:1.15,ellipsoid:[.9,1.12,.08],cap:{fill:"#efe6cf",rim:"#1f5fd0",pattern:"plain"},burst:"paper",burstColor:"#2f6fd6",points:1},Kl=1.8,pS=2.24,Yd=.16,Zd='"Impact","Haettenschweiler","Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif';function mS(){return $e(256,320,(n,t,e)=>{n.clearRect(0,0,t,e);const i="#17120e";n.lineJoin="round";const s=70,o=20,r=116;n.fillStyle="#ffffff",n.strokeStyle=i,n.lineWidth=7,n.beginPath(),n.roundRect(s,o,r,r,16),n.fill(),n.stroke(),n.fillStyle="#0d3b8c",n.font=`900 112px ${Zd}`,n.textAlign="center",n.textBaseline="middle",n.fillText("P",t/2,o+r/2+5),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(t/2-20,152),n.lineTo(t/2+20,152),n.lineTo(t/2,184),n.closePath(),n.fill(),n.stroke();const a=t/2,l=330,c=136,u=62,d=Math.PI*1.16,p=Math.PI*1.84;n.beginPath(),n.arc(a,l,c,d,p),n.arc(a,l,u,p,d,!0),n.closePath(),n.fillStyle="#ffffff",n.fill(),n.lineWidth=7,n.stroke(),n.strokeStyle=i,n.lineWidth=3;for(let g=0;g<=16;g++){const v=d+(p-d)*(g/16),m=g%4===2;n.beginPath(),n.moveTo(a+Math.cos(v)*(c-4),l+Math.sin(v)*(c-4)),n.lineTo(a+Math.cos(v)*(c-(m?20:12)),l+Math.sin(v)*(c-(m?20:12))),n.stroke()}n.fillStyle=i,n.font=`900 30px ${Zd}`;const f=["10","11","12","1","2"];f.forEach((g,v)=>{const m=d+(p-d)*((v+.5)/f.length);n.save(),n.translate(a+Math.cos(m)*(c-42),l+Math.sin(m)*(c-42)),n.rotate(m+Math.PI/2),n.fillText(g,0,0),n.restore()})})}function gS(){const n=new te,t=new B(new Dn(Kl,pS,Yd,3,.07),Lt("#1f5fd0",{steps:2}));n.add(Tt(t,.06));const e=mS(),i=ie("#ffffff",{map:e,transparent:!0,alphaTest:.5}),s=new Ke(Kl-.12,(Kl-.12)*320/256);for(const o of[1,-1]){const r=new B(s,i);r.position.z=o*(Yd/2+.004),r.position.y=-.02,o<0&&(r.rotation.y=Math.PI),r.userData.noOutline=!0,n.add(r)}return n}const _S=Object.freeze(Object.defineProperty({__proto__:null,build:gS,meta:hS},Symbol.toStringTag,{value:"Module"})),vS={type:"pommes",label:"Pommes",kind:"food",radius:1.2,ellipsoid:[.75,1.3,.7],cap:{fill:"#f9cf5a",rim:"#e23b2e",pattern:"plain"},burst:"crumbs",burstColor:"#f7c444",points:1};function jd(n,t,e){const i=new B(t,$i(e));return i.userData.isOutline=!0,n.add(i),n}const Kd=[[0,-1.32],[.1,-1.22],[.3,-.76],[.5,-.27],[.64,.08],[.7,.18],[.67,.27],[0,.27]];function MS(){const n=new te,t=$e(256,128,(p,f,g)=>{for(let m=0;m<14;m++)p.fillStyle=m%2?"#ffffff":"#e23b2e",p.fillRect(m/14*f,0,f/14+1,g);p.fillStyle="#e23b2e",p.fillRect(0,0,f,g*.43),p.fillStyle="#ffffff",p.fillRect(0,g*.4,f,g*.04)}),e=Kd.map(([p,f])=>new Pt(Math.max(p,1e-4),f)),i=new Wi(e,24),s=new B(i,Lt("#ffffff",{map:t}));n.add(jd(s,he(Kd,24),.06));const o=new B(no([.6,.2,.58],{detail:2,amp:.15,seed:3}),Lt("#eeae35"));o.position.y=.3,n.add(Tt(o,.05));const r=Lt("#f9c84d",{steps:2}),a=Lt("#eaa52c",{steps:2}),l=Oe(4),c=15;for(let p=0;p<c;p++){const f=.9+l()*.45,g=.15+l()*.03,v=new Vi(g,f,g);v.translate(0,f/2,0);const m=ve(new Vi(g,f,g).translate(0,f/2,0)),h=jd(new B(v,l()<.3?a:r),m,.085),_=p/c*Math.PI*2*2.618+l()*.4,x=p===0?0:.12+.36*Math.sqrt(l()),y=Math.cos(_)*x,w=Math.sin(_)*x;h.position.set(y,0+l()*.12,w),h.rotation.set(w*.55+(l()-.5)*.2,l()*Math.PI,-y*.55+(l()-.5)*.2,"XYZ"),n.add(h)}const u=ie("#ffffff"),d=new pe(1,8,4);for(const p of[0,Math.PI]){const f=p-.55,g=new B(d,u);g.position.set(Math.sin(f)*.51,-.25,Math.cos(f)*.51),g.lookAt(g.position.x*3,-.25-.4,g.position.z*3),g.rotateZ(0),g.scale.set(.045,.32,.02),g.userData.noOutline=!0,n.add(g)}return n}const xS=Object.freeze(Object.defineProperty({__proto__:null,build:MS,meta:vS},Symbol.toStringTag,{value:"Module"})),bS={type:"punschkrapferl",label:"Punschkrapferl",kind:"food",radius:1.05,ellipsoid:[1,1,.95],cap:{fill:"#c0643c",rim:"#f57fb5",pattern:"layers"},burst:"cream",burstColor:"#f57fb5",points:1},Ci=1.6,Jl=1.36;function yS(){const n=new te,t=new te;t.rotation.set(.6,.62,0),t.position.y=-.12,n.add(t);const e=Lt("#f57fb5"),i=Lt("#b8246c",{steps:2}),s=Lt("#d9142a"),o=ie("#ffffff");t.add(Tt(new B(new Dn(Ci,Jl,Ci,4,.22),e),.06));const r=Jl/2+.04,a=[new L(-.83,r-.3,-.45)],l=6;for(let f=0;f<=l;f++){const g=-.62+1.24*f/l;a.push(new L(g,r,f%2?.58:-.58))}a.push(new L(.83,r-.35,.5));const c=Tt(new B(ve(new ai(new ls(a),60,.065,6,!1)),i),.025);t.add(c);for(const[f,g,v]of[[-.3,Ci/2+.03,.35],[.25,Ci/2+.03,.22],[Ci/2+.03,-.2,.3]]){const m=new pn(.06,v,2,6);m.scale(1,1,.5);const h=Tt(new B(m,i),.025);h.position.set(f,Jl/2-v*.5-.02,g),f>Ci/2&&(h.rotation.y=Math.PI/2),t.add(h)}const u=Tt(new B(new pe(.24,16,12),s),.045);u.position.set(0,r+.2,0),t.add(u);const d=new B(new pe(1,8,6),o);d.scale.set(.07,.045,.03),d.position.set(-.1,.1,.17),d.rotation.z=.6,d.userData.noOutline=!0,u.add(d);const p=new B(new pn(1,1,2,8),o);p.scale.set(.035,.45,.012),p.rotation.z=Math.PI/2,p.position.set(-.15,r-.005,Ci/2-.17),p.rotation.x=Math.PI/2,p.userData.noOutline=!0,t.add(p);for(const[f,g,v]of[[-.48,Ci/2+.003,0],[Ci/2+.003,.48,Math.PI/2]]){const m=new B(new pn(1,1,2,8),o);m.scale.set(.04,.3,.01),m.position.set(f,.18,g),m.rotation.y=v,m.userData.noOutline=!0,t.add(m);const h=new B(new an(.045,10),o);h.position.set(f,-.15,g),h.rotation.y=v,h.userData.noOutline=!0,t.add(h)}return n}const SS=Object.freeze(Object.defineProperty({__proto__:null,build:yS,meta:bS},Symbol.toStringTag,{value:"Module"})),wS={type:"rabatt",label:"Rabatt",kind:"power",radius:1.25,ellipsoid:[1.15,1.15,.16],cap:{fill:"#ffd65a",rim:"#e08a12",pattern:"plain"},burst:"sparks",burstColor:"#f5b21a",points:1},ES='900 {S}px "Impact","Haettenschweiler","Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif';let ia=null,sa=null;function TS(){return ia||(ia=$e(256,160,(n,t,e)=>{n.clearRect(0,0,t,e),n.font=ES.replace("{S}",118),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.save(),n.translate(t/2,e/2+6),n.rotate(-.12),n.lineWidth=18,n.strokeStyle=vn,n.strokeText("-25%",0,0),n.fillStyle="#e23b2e",n.fillText("-25%",0,0),n.restore()}),ia)}function AS(){return sa||(sa=$e(128,128,(n,t,e)=>{const i=[[1,"rgba(255,214,90,0.22)"],[.8,"rgba(255,205,60,0.38)"],[.62,"rgba(255,196,40,0.55)"]];for(const[s,o]of i)n.fillStyle=o,n.beginPath(),n.arc(t/2,e/2,s*t/2-1,0,Math.PI*2),n.fill()}),sa)}function q0(n,t){const e=new Qa(new ao({map:AS(),transparent:!0,depthWrite:!1}));e.scale.set(t,t,1),e.userData.noOutline=!0,e.userData.glow=!0;const i=new L;return e.onBeforeRender=function(){const s=this.parent;s&&(s.getWorldPosition(i),i.z-=1.6,s.worldToLocal(i),this.position.copy(i),this.updateMatrixWorld())},n.add(e),e}function RS(n,t,e,i){const s=new cs;for(let r=0;r<=n*2;r++){const a=Math.PI/2+r/(n*2)*Math.PI*2,l=r%2?e:t,c=Math.cos(a)*l,u=Math.sin(a)*l;r===0?s.moveTo(c,u):s.lineTo(c,u)}const o=new Kc;return o.absarc(i[0],i[1],i[2],0,Math.PI*2,!0),s.holes.push(o),s}function PS(){const n=new te;q0(n,3.4);const t=[0,.68,.11],e=RS(14,1.12,.92,t),i=new Is(e,{depth:.14,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1,curveSegments:10});i.translate(0,0,-.07);const s=new B(i,Lt("#f5b21a",{emissive:"#6a4300"})),o=new B(ve(i.clone()),$i(.06));o.userData.isOutline=!0,s.add(o),n.add(s);const r=new Ps(.74,.79,40),a=ie("#e08a12",{side:tn}),l=ie("#ffffff",{map:TS(),transparent:!0,alphaTest:.05}),c=new Ps(t[2],t[2]+.06,18);for(const g of[1,-1]){const v=new B(r,a);v.position.z=g*.115,v.userData.noOutline=!0,n.add(v);const m=new B(c,ie("#fff3c0",{side:tn}));m.position.set(t[0],t[1],g*.116),m.userData.noOutline=!0,n.add(m);const h=new B(new Ke(1.72,1.07),l);h.position.set(0,-.12,g*.118),g<0&&(h.rotation.y=Math.PI),h.userData.noOutline=!0,n.add(h)}const u=ie("#fff8d8");for(const[g,v,m]of[[-.62,.42,.26],[-.44,.58,.12]]){const h=new B(new Ke(.07,m),u);h.position.set(g,v,.117),h.rotation.z=.8,h.userData.noOutline=!0,n.add(h)}const d=new ls([new L(0,.62,-.18),new L(0,.66,0),new L(0,.62,.18),new L(0,.95,.2),new L(.15,1.3,.05),new L(.45,1.5,-.02),new L(.75,1.45,-.05)]);d.curveType="centripetal";const p=new B(ve(new ai(d,28,.035,5,!1)),Lt("#fbe9c6",{steps:2}));n.add(Tt(p,.025));const f=new B(new pe(.06,8,6),Lt("#fbe9c6",{steps:2}));f.position.set(.75,1.45,-.05),n.add(Tt(f,.025)),n.position.y=0;for(const g of n.children)g.userData.glow||(g.position.y-=.16);return n}const CS=Object.freeze(Object.defineProperty({__proto__:null,addGlow:q0,build:PS,meta:wS},Symbol.toStringTag,{value:"Module"})),LS={type:"riesenpizza",label:"Riesenpizza",kind:"boss",radius:3,ellipsoid:[3.1,3.1,.35],cap:{fill:"#f6d995",rim:"#d8321f",pattern:"layers"},burst:"sauce",burstColor:"#d8321f",points:10},Li={crust:"#eea443",dough:"#f7dc9e",sauce:"#d8321f",cheese:"#fff0a8",salami:"#b8232b",fat:"#f6a79a",basil:"#2f9a3a",olive:"#2b2421",char:"#b8742c"},Ql=2.78;function hu(n,t,e=14){const i=he([[0,-t],[n*.86,-t],[n,-t*.35],[n,t*.35],[n*.86,t],[0,t]],e);return i.rotateX(Math.PI/2),i}let ra=null;function Y0(){return ra||(ra={crust:Lt(Li.crust),dough:Lt(Li.dough),sauce:Lt(Li.sauce,{steps:2}),cheese:Lt(Li.cheese,{steps:2}),salami:Lt(Li.salami),fat:ie(Li.fat),basil:Lt(Li.basil),olive:Lt(Li.olive),char:ie(Li.char),white:ie("#ffffff"),vein:ie("#7fd36a")},ra)}function Z0(n,t,e=Math.PI*2,i=44){const s=new Vn(n,t,8,i,e),o=s.attributes.position,r=new L,a=new L;for(let l=0;l<o.count;l++){r.fromBufferAttribute(o,l);const c=Math.atan2(r.y,r.x);a.set(Math.cos(c)*n,Math.sin(c)*n,0);const u=ri(Math.cos(c)*2.6+5,Math.sin(c)*2.6+5,.5,3)-.5;r.sub(a).multiplyScalar(1+u*.45).add(a),o.setXYZ(l,r.x,r.y,r.z)}return ve(s)}function j0(n,t,e,i,s=.4){const o=Tt(new B(hu(s,.045,14),n.salami),.03);o.position.set(t,e,i);const r=Oe(Math.floor(t*100+e*37)>>>0),a=new an(1,7);for(let l=0;l<4;l++){const c=r()*6.28,u=r()*s*.6,d=new B(a,n.fat),p=.04+r()*.04;d.scale.set(p*1.3,p,1),d.position.set(Math.cos(c)*u,Math.sin(c)*u,.047),d.userData.noOutline=!0,o.add(d)}return o}function K0(n,t,e,i,s,o){const r=Tt(new B(no([.55*s,.4*s,.05],{detail:1,amp:.28,freq:2.2,seed:o}),n.cheese),.025);return r.position.set(t,e,i),r.rotation.z=o*1.7,r}let oa=null;function J0(n,t,e,i,s){oa||(oa=he([[0,-.3],[.1,-.2],[.14,0],[.1,.18],[0,.32]],8),oa.scale(1,1,.22));const o=Tt(new B(oa,n.basil),.025);o.position.set(t,e,i),o.rotation.z=s;const r=new B(new Ke(.025,.42),n.vein);return r.position.z=.035,r.userData.noOutline=!0,o.add(r),o}function Q0(n,t,e,i){const s=Tt(new B(new Vn(.12,.062,5,10),n.olive),.025);return s.position.set(t,e,i),s}function IS(){const n=Y0(),t=new te,e=Tt(new B(hu(2.82,.13,40),n.dough),.06);e.position.z=-.1,t.add(e);const i=Tt(new B(Z0(Ql,.31),n.crust),.065);i.position.z=.02,t.add(i);const s=new B(hu(2.6,.05,40),n.sauce);s.position.z=.1,s.userData.noOutline=!0,t.add(s);const o=Oe(29),r=[],a=(u,d)=>{for(let p=0;p<60;p++){const f=o()*Math.PI*2,g=Math.sqrt(o())*d,v=Math.cos(f)*g,m=Math.sin(f)*g;if(r.every(h=>Math.hypot(h[0]-v,h[1]-m)>u))return r.push([v,m]),[v,m]}return null};for(let u=0;u<8;u++){const d=a(.75,2);d&&t.add(K0(n,d[0],d[1],.16,.9+o()*.5,u+3))}r.length=0;for(let u=0;u<8;u++){const d=a(.95,2.05);d&&t.add(j0(n,d[0],d[1],.22,.36+o()*.08))}for(let u=0;u<5;u++){const d=a(.6,2.1);d&&t.add(J0(n,d[0],d[1],.24,o()*6.28))}for(let u=0;u<7;u++){const d=a(.45,2.15);d&&t.add(Q0(n,d[0],d[1],.24))}const l=new an(1,10);for(const u of[2.1,2.45,2.75,5.6]){const d=new B(l,n.white);d.scale.set(.2,.06,1),d.position.set(Math.cos(u)*Ql,Math.sin(u)*Ql,.02+.335),d.rotation.z=u+Math.PI/2,d.userData.noOutline=!0,t.add(d)}const c=new an(1,9);for(let u=0;u<14;u++){const d=o()*6.28,p=Math.sqrt(o())*2.4,f=new B(c,n.char),g=.1+o()*.16;f.scale.set(g*1.4,g,1),f.position.set(Math.cos(d)*p,Math.sin(d)*p,-.234),f.rotation.set(Math.PI,0,o()*3),f.userData.noOutline=!0,t.add(f)}return t}function DS(){const n=Y0(),t=new te,e=Math.PI/4,i=2.75,s=(p,f,g)=>{const v=new cs;v.moveTo(0,0),v.lineTo(Math.cos(-e/2)*p,Math.sin(-e/2)*p),v.absarc(0,0,p,-e/2,e/2,!1),v.lineTo(0,0);const m=new Is(v,{depth:f,bevelEnabled:!0,bevelThickness:g,bevelSize:g,bevelSegments:2,curveSegments:10});return m.translate(0,0,-f/2),ve(m)},o=Tt(new B(s(i,.16,.05),n.dough),.05);t.add(o);const r=s(i-.35,.03,.02);r.translate(.12,0,0);const a=new B(r,n.sauce);a.position.z=.12,a.userData.noOutline=!0,t.add(a);const l=Z0(i-.12,.25,e,10);l.rotateZ(-e/2),t.add(Tt(new B(l,n.crust),.05));const c=new pe(.25,10,8);for(const p of[-1,1]){const f=Tt(new B(c,n.crust),.05);f.position.set(Math.cos(p*e/2)*(i-.12),Math.sin(p*e/2)*(i-.12),0),t.add(f)}t.add(K0(n,1.2,.05,.15,.8,4)),t.add(j0(n,1.85,0,.2,.32)),t.add(J0(n,1.05,-.12,.22,.9)),t.add(Q0(n,.75,.1,.2));const d=new Ls().setFromObject(t).getCenter(new L);for(const p of t.children)p.position.sub(d);return t}const NS=Object.freeze(Object.defineProperty({__proto__:null,build:IS,buildSlice:DS,meta:LS},Symbol.toStringTag,{value:"Module"})),US={type:"sachertorte",label:"Sachertorte",kind:"food",radius:1.2,ellipsoid:[1.18,.95,.9],cap:{fill:"#6b3420",rim:"#f0a040",pattern:"layers"},burst:"cream",burstColor:"#5a2d1a",points:1};function OS(){const n=new te,t=new te;t.rotation.set(.68,.3,0),t.position.y=-.12,n.add(t);const e=Lt("#3e1c10"),i=Lt("#a9643a",{steps:2}),s=ie("#f0a040"),o=Lt("#fff8ea"),r=Lt("#2c120a"),a=ie("#ffffff"),l=Tt(new B(he([[0,-.4],[1.04,-.4],[1.12,-.34],[1.12,.3],[1.08,.38],[1,.42],[0,.42]],36),e),.06);t.add(l);const c=new B(he([[1.122,-.31],[1.132,-.28],[1.132,.06],[1.122,.09]],36),i);c.userData.noOutline=!0,t.add(c);const u=new B(he([[1.134,-.14],[1.136,-.13],[1.136,-.08],[1.134,-.07]],36),s);u.userData.noOutline=!0,t.add(u);const d=new pn(.075,1,3,8),p=[[0,.28],[.7,.16],[1.3,.34],[2.2,.2],[2.9,.3],[3.7,.18],[4.5,.32],[5.3,.22]];for(const[b,M]of p){const S=new B(d,e);S.scale.set(1,M,.6),S.position.set(Math.sin(b)*1.13,.3-M*.5,Math.cos(b)*1.13),S.rotation.y=b,S.userData.noOutline=!0,t.add(S)}const f=new B(new Vn(.78,.04,4,24,1.5),a);f.rotation.set(-Math.PI/2,0,2.2),f.position.y=.425,f.userData.noOutline=!0,t.add(f);const g=new B(new an(.06,10),a);g.rotation.x=-Math.PI/2,g.position.set(-.62,.426,-.45),g.userData.noOutline=!0,t.add(g);const v=new B(new pn(.035,.25,2,6),a);v.position.set(Math.sin(-.7)*1.14,.22,Math.cos(-.7)*1.14),v.userData.noOutline=!0,t.add(v);const m=[[.36,.2],[.27,.17],[.17,.15]];let h=0;for(const[b,M]of m){const S=Tt(new B(he([[0,0],[b*.85,0],[b,M*.4],[b*.8,M],[0,M*1.05]],14),o),.04);S.position.set(-.2,.41+h,-.25),t.add(S),h+=M*.8}const _=Tt(new B(he([[0,0],[.09,0],[.06,.12],[0,.22]],10),o),.035);_.position.set(-.2,.41+h,-.25),_.rotation.z=-.5,t.add(_);const x=he([[0,-.04],[.26,-.04],[.3,0],[.26,.04],[0,.04]],18),y=Tt(new B(x,r),.035);y.position.set(.38,.46,.4),y.rotation.set(.12,0,-.08);const w=new B(new Vn(.18,.025,4,18),Lt("#8a4a2a"));return w.rotation.x=Math.PI/2,w.position.y=.042,w.userData.noOutline=!0,y.add(w),t.add(y),n}const kS=Object.freeze(Object.defineProperty({__proto__:null,build:OS,meta:US},Symbol.toStringTag,{value:"Module"})),FS={type:"scanner",label:"Scanner",kind:"hazard",radius:1.3,ellipsoid:[1.15,.95,.55],cap:{fill:"#2a2626",rim:"#e23b2e",pattern:"plain"},burst:"sparks",burstColor:"#ff4a32",points:1},zS='900 {S}px "Impact","Haettenschweiler","Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif';let aa=null,la=null;function BS(){return aa||(aa=$e(256,96,(n,t,e)=>{n.fillStyle="#120c0c",n.fillRect(0,0,t,e),n.fillStyle="#ff3b2e",n.font=zS.replace("{S}",46),n.textAlign="center",n.textBaseline="middle",n.fillText("BITTE WARTEN",t/2,e/2+2)}),aa)}function HS(){return la||(la=$e(256,128,(n,t,e)=>{n.fillStyle="#17120e",n.fillRect(0,0,t,e),n.strokeStyle="#7a1410",n.lineWidth=6;for(let i=-2;i<8;i++)n.beginPath(),n.moveTo(i*40,0),n.lineTo(i*40+70,e),n.stroke(),n.beginPath(),n.moveTo(i*40+70,0),n.lineTo(i*40,e),n.stroke();n.fillStyle="#ff2a1e",n.fillRect(0,e/2-14,t,28),n.fillStyle="#ffd0c0",n.fillRect(0,e/2-4,t,8),n.fillStyle="rgba(255,255,255,0.22)",n.beginPath(),n.moveTo(20,0),n.lineTo(70,0),n.lineTo(30,e),n.lineTo(-20,e),n.fill()}),la)}function GS(){const n=new te,t=Lt("#e23b2e"),e=Lt("#26201c"),i=new B(new Dn(2.2,1.05,1,2,.16),t);i.position.y=-.15,n.add(Tt(i,.06));const s=new B(new Dn(2.36,.3,1.12,1,.1),e);s.position.y=-.72,n.add(Tt(s,.05));const o=ie("#ffffff",{map:HS()});for(const v of[1,-1]){const m=new B(new Dn(1.7,.62,.1,1,.04),e);m.position.set(0,-.12,v*.5),n.add(Tt(m,.035));const h=new B(new Ke(1.56,.5),o);h.position.set(0,-.12,v*.556),v<0&&(h.rotation.y=Math.PI),h.userData.noOutline=!0,n.add(h)}const r=new B(new Ke(1.9,.1),ie("#ff2a1e"));r.rotation.x=-Math.PI/2,r.position.set(0,.385,.2),r.userData.noOutline=!0,n.add(r);const a=new B(new Dn(.3,.3,.3,1,.08),e);a.position.set(.45,.5,-.1),n.add(Tt(a,.04));const l=new B(new Dn(1.3,.56,.3,1,.1),e);l.position.set(.45,.85,-.1),n.add(Tt(l,.05));const c=ie("#ffffff",{map:BS()});for(const v of[1,-1]){const m=new B(new Ke(1.12,.4),c);m.position.set(.45,.85,-.1+v*.156),v<0&&(m.rotation.y=Math.PI),m.userData.noOutline=!0,n.add(m)}const u=new B(new pe(.17,10,4,0,Math.PI*2,0,Math.PI/2),ie("#ff2a1e"));u.position.set(-.7,.37,0),u.userData.noOutline=!0,n.add(u);const d=new B(new Nn(.22,.24,.1,14),e);d.position.set(-.7,.4,0),n.add(Tt(d,.03)),u.position.y=.44;const p=new B(new pe(.045,6,4),ie("#ffffff"));p.position.set(-.75,.56,.06),p.userData.noOutline=!0,n.add(p);const f=$e(256,32,(v,m,h)=>{v.fillStyle="#e23b2e",v.fillRect(0,0,m,h),v.fillStyle=vn;for(let _=-40;_<m+40;_+=40)v.beginPath(),v.moveTo(_,h),v.lineTo(_+20,h),v.lineTo(_+40,0),v.lineTo(_+20,0),v.fill()}),g=ie("#ffffff",{map:f});for(const v of[1,-1]){const m=new B(new Ke(2,.16),g);m.position.set(0,-.72,v*.565),v<0&&(m.rotation.y=Math.PI),m.userData.noOutline=!0,n.add(m)}return n}const VS=Object.freeze(Object.defineProperty({__proto__:null,build:GS,meta:FS},Symbol.toStringTag,{value:"Module"})),WS={type:"schokoerdbeere",label:"Schoko-Erdbeere",kind:"food",radius:1.05,ellipsoid:[.72,1,.72],cap:{fill:"#ff8a8a",rim:"#d81e2c",pattern:"seeds"},burst:"juice",burstColor:"#e0202e",points:1},kr=[[0,-1],[.1,-.94],[.26,-.76],[.42,-.5],[.56,-.2],[.64,.08],[.67,.3],[.64,.5],[.55,.66],[.38,.77],[.18,.82],[0,.83]];function ca(n){for(let t=1;t<kr.length;t++)if(n<=kr[t][1]){const[e,i]=kr[t-1],[s,o]=kr[t];return e+(n-i)/(o-i)*(s-e)}return 0}const tc=.02;function $S(){const n=new te,t=Lt("#e3242f"),e=Lt("#3f1f12"),i=Lt("#3da13a"),s=ie("#fff2a6"),o=ie("#ffffff");n.add(Tt(new B(he(kr,22),t),.055));const r=[[0,-1.045]];for(let m=1;m<=12;m++){const h=-1+m/12*(tc+1);r.push([ca(h)*1.03+.03,h])}const a=he(r,28),l=a.attributes.position;for(let m=0;m<l.count;m++){const h=l.getX(m),_=l.getY(m),x=l.getZ(m),y=Math.max(0,(_+1)/(tc+1)),w=Math.atan2(h,x);l.setY(m,_+Math.sin(w*4)*.09*y*y*y)}a.computeVertexNormals(),n.add(Tt(new B(a,e),.055));const c=-.42,u=ca(c)*1.03+.045;for(const m of[-.5,Math.PI-.5]){const h=new B(new Vn(u,.03,4,16,1),o);h.rotation.set(Math.PI/2,0,0);const _=new te;_.rotation.y=m,_.position.y=c,h.userData.noOutline=!0,_.add(h),n.add(_)}const d=Oe(23),p=new pe(1,6,4);for(let m=0;m<26;m++){const h=tc+.14+d()*.55,_=m/26*Math.PI*2*3+d()*.4,x=ca(h)+.005,y=new B(p,s);y.scale.set(.034,.05,.034),y.position.set(Math.sin(_)*x,h,Math.cos(_)*x),y.userData.noOutline=!0,n.add(y)}const f=new B(new pe(1,10,6),o);f.scale.set(.12,.06,.03),f.position.set(-.3,.5,ca(.5)*.83),f.rotation.set(-.3,-.45,.5),f.userData.noOutline=!0,n.add(f);const g=he([[0,0],[.1,.1],[.12,.24],[.07,.36],[0,.46]],8);g.scale(1,1,.3),g.rotateZ(-Math.PI/2),g.rotateX(Math.PI/2);for(let m=0;m<6;m++){const h=new te;h.rotation.y=m/6*Math.PI*2+.2,h.position.y=.8;const _=Tt(new B(g,i),.04);_.position.x=.06,_.rotation.z=-.28-m%2*.15,h.add(_),n.add(h)}const v=Tt(new B(new pn(.05,.22,2,6),i),.04);return v.position.set(.03,.98,0),v.rotation.z=-.25,n.add(v),n.children.forEach(m=>{m.position.y+=.05}),n}const XS=Object.freeze(Object.defineProperty({__proto__:null,build:$S,meta:WS},Symbol.toStringTag,{value:"Module"})),qS={type:"sektglas",label:"Sektglas",kind:"food",radius:1.1,ellipsoid:[.42,1.28,.42],cap:{fill:"#f6d76a",rim:"#dcefee",pattern:"liquid"},burst:"fizz",burstColor:"#f6d76a",points:1},wn="#d8eeee",Pr="#f4cf55",ec="#fbe7a0",Ii=.55;function YS(){const n=new te,t=.004,e=[[0,-1.3,wn],[.5,-1.3,wn],[.56,-1.26,wn],[.5,-1.21,wn],[.16,-1.16,wn],[.075,-1.06,wn],[.055,-.7,wn],[.07,-.45,wn],[.12,-.38,wn],[.122,-.38+t,Pr],[.22,-.26,Pr],[.3,-.05,Pr],[.34,.2,Pr],[.36,Ii,Pr],[.3605,Ii+t,wn],[.372,.85,wn],[.385,1.2,wn],[.37,1.24,wn],[.35,1.2,wn],[.338,.85,wn],[.328,Ii+.02,wn],[.3275,Ii+.02-t,ec],[.2,Ii+.02,ec],[0,Ii+.02,ec]],i=24,s=new Wi(e.map(([m,h])=>new Pt(Math.max(m,1e-4),h)),i),o=new Float32Array(s.attributes.position.count*3),r=new Wt;for(let m=0;m<=i;m++)for(let h=0;h<e.length;h++){r.set(e[h][2]).convertSRGBToLinear();const _=(m*e.length+h)*3;o[_]=r.r,o[_+1]=r.g,o[_+2]=r.b}s.setAttribute("color",new We(o,3));const a=Tt(new B(ve(s),Lt("#ffffff",{vertexColors:!0})),.05);n.add(a);const l=ie("#ffffff"),c=Oe(17),u=new pe(1,6,4),d=m=>m<-.26?.122+(m+.38)*.82:m<-.05?.22+(m+.26)*.38:m<.2?.3+(m+.05)*.16:.34+(m-.2)*.057;for(let m=0;m<22;m++){const h=-.25+c()*(Ii-.3),_=c()*Math.PI*2,x=d(h)+.005,y=new B(u,l);y.scale.setScalar(.02+c()*.028),y.position.set(Math.sin(_)*x,h,Math.cos(_)*x),y.userData.noOutline=!0,n.add(y)}const p=new pe(1,10,8),f=Lt("#fff6d0",{steps:2});for(const[m,h,_,x]of[[.08,1.38,.05,.06],[-.12,1.5,-.02,.045],[.02,1.6,.08,.035]]){const y=Tt(new B(p,f),.025);y.scale.setScalar(x),y.position.set(m,h,_),n.add(y)}const g=new pn(1,1,2,8);for(const[m,h,_,x]of[[-.55,.45,.62,.035],[-.85,.95,.22,.025],[-.55+Math.PI,.5,.5,.03]]){const y=new B(g,l);y.scale.set(x,_*.5,x*.4);const w=d(Math.min(h,Ii))+.012+(h>Ii?.02:0);y.position.set(Math.sin(m)*w,h,Math.cos(m)*w),y.rotation.y=m,y.userData.noOutline=!0,n.add(y)}const v=new B(new Vn(.4,.022,4,12,1.2),l);return v.rotation.set(-Math.PI/2,0,3.6),v.position.y=-1.2,v.userData.noOutline=!0,n.add(v),n}const ZS=Object.freeze(Object.defineProperty({__proto__:null,build:YS,meta:qS},Symbol.toStringTag,{value:"Module"})),jS={type:"semmel",label:"Semmel",kind:"food",radius:1.1,ellipsoid:[1.08,1.08,.52],cap:{fill:"#fbe7b8",rim:"#d98a2a",pattern:"crumb"},burst:"crumbs",burstColor:"#e9b25a",points:1},pu=1.1;function KS(){return $e(512,512,(n,t,e)=>{const i=Oe(9),s=t/2,o=e/2,r=1.08/pu*t/2;n.fillStyle="#e6a046",n.fillRect(0,0,t,e);const a=(l,c)=>{const u=l*(Math.PI*2/5)+1.35*c-.2;return[s+Math.cos(u)*c*r,o+Math.sin(u)*c*r]};for(let l=0;l<5;l++){n.beginPath();for(let c=0;c<=20;c++){const[u,d]=a(l,c/20);c?n.lineTo(u,d):n.moveTo(u,d)}for(let c=20;c>=0;c--){const[u,d]=a(l+1,c/20);n.lineTo(u,d)}n.closePath(),n.fillStyle=l%2?"#d98328":"#e29232",n.fill()}n.fillStyle="#f4b955";for(let l=0;l<5;l++){n.beginPath();for(let c=4;c<=18;c++){const[u,d]=a(l+.42,c/20);c>4?n.lineTo(u,d):n.moveTo(u,d)}for(let c=18;c>=4;c--){const[u,d]=a(l+.62,c/20);n.lineTo(u,d)}n.closePath(),n.fill()}n.lineCap="round",n.lineJoin="round";for(let l=0;l<5;l++){n.strokeStyle="#fff0b8",n.lineWidth=7,n.beginPath();for(let c=1;c<=20;c++){const[u,d]=a(l+.06,c/20*.97);c>1?n.lineTo(u,d):n.moveTo(u,d)}n.stroke(),n.strokeStyle="#6e350c",n.lineWidth=11,n.beginPath();for(let c=0;c<=20;c++){const[u,d]=a(l,c/20*.97);c?n.lineTo(u,d):n.moveTo(u,d)}n.stroke()}n.fillStyle="#6e350c",n.beginPath(),n.arc(s,o,12,0,Math.PI*2),n.fill(),n.fillStyle="#fff4d6";for(let l=0;l<70;l++){const c=i()*Math.PI*2,u=Math.sqrt(i())*r;n.beginPath(),n.arc(s+Math.cos(c)*u,o+Math.sin(c)*u,1.5+i()*2.5,0,Math.PI*2),n.fill()}n.fillStyle="#c2741f";for(let l=0;l<60;l++){const c=i()*Math.PI*2,u=Math.sqrt(i())*r;n.beginPath(),n.arc(s+Math.cos(c)*u,o+Math.sin(c)*u,1.2+i()*2,0,Math.PI*2),n.fill()}})}function JS(){const n=new te,t=new pe(1,34,16);t.rotateX(Math.PI/2);const e=t.attributes.position;for(let f=0;f<e.count;f++){const g=e.getX(f),v=e.getY(f),m=e.getZ(f),h=Math.atan2(v,g),_=1+.035*Math.cos(5*(h+.2)-1)*Math.max(0,m+.3),x=m>0?m*.6:-.46*Math.pow(-m,.7),y=m>0?1.06:1.06-.06*Math.pow(-m,3);e.setXYZ(f,g*y*_,v*y*_,x+.04)}const i=ve(t),s=i.attributes.position,o=new Float32Array(s.count*2);for(let f=0;f<s.count;f++)o[f*2]=.5+s.getX(f)/(2*pu),o[f*2+1]=.5+s.getY(f)/(2*pu);i.setAttribute("uv",new We(o,2));const r=new B(i,Lt("#ffffff",{map:KS()}));n.add(Tt(r,.06));const a=i.clone(),l=a.attributes.position,c=a.attributes.normal;for(let f=0;f<l.count;f++)l.setXYZ(f,l.getX(f)+c.getX(f)*.008,l.getY(f)+c.getY(f)*.008,l.getZ(f)+c.getZ(f)*.008);const u=i.index.array,d=[];for(let f=0;f<u.length;f+=3){const g=u[f],v=u[f+1],m=u[f+2];s.getZ(g)<-.2&&s.getZ(v)<-.2&&s.getZ(m)<-.2&&d.push(g,v,m)}a.setIndex(d),a.deleteAttribute("uv");const p=new B(a,Lt("#f2cf88"));return p.userData.noOutline=!0,n.add(p),n}const QS=Object.freeze(Object.defineProperty({__proto__:null,build:JS,meta:jS},Symbol.toStringTag,{value:"Module"})),t2={type:"spritzer",label:"Spritzer",kind:"food",radius:1.25,ellipsoid:[.82,1.35,.82],cap:{fill:"#e6ee98",rim:"#d3ecee",pattern:"liquid"},burst:"fizz",burstColor:"#e2ee86",points:1},e2=new L(0,0,1);function ua(n,t,e,i=0){return n.position.copy(t),n.quaternion.setFromUnitVectors(e2,e.clone().normalize()),n.rotateZ(i),n.userData.noOutline=!0,n}const La=[[0,-.02],[.3,0],[.56,.12],[.74,.35],[.8,.6],[.78,.85],[.75,.97],[0,.97]];function n2(n){for(let t=1;t<La.length-1;t++){const[e,i]=La[t-1],[s,o]=La[t];if(n>=i&&n<=o)return e+(s-e)*((n-i)/(o-i||1))}return .75}function i2(){const n=new te,t=new te;t.position.y=-.1,n.add(t);const e=Lt("#dff1f3"),i=Lt("#dfe97f");t.add(Tt(new B(he(La,20),i),.06));const s=he([[.74,.92],[.77,1.1],[.76,1.26],[.72,1.29],[.7,1.25],[.71,1.1],[.71,.95],[.74,.92]],18);t.add(Tt(new B(s,e),.05));const o=new B(new an(.73,20).rotateX(-Math.PI/2),Lt("#f1f6b4",{steps:2}));o.position.y=.975,o.userData.noOutline=!0,t.add(o),t.add(Tt(new B(he([[0,-1.13],[.08,-1.1],[.055,-.7],[.06,-.25],[.12,-.07],[.26,.02],[0,.04]],14),e),.05)),t.add(Tt(new B(he([[0,-1.26],[.56,-1.25],[.62,-1.21],[.57,-1.16],[.16,-1.13],[.09,-1.07],[0,-1.05]],18),e),.05));const r=ie("#ffffff"),a=new pe(1,6,4),l=Oe(21);for(let g=0;g<18;g++){const v=.08+l()*.82,h=(g%2?0:Math.PI)+(l()-.5)*2,_=n2(v),x=new L(Math.sin(h),.15,Math.cos(h)),y=new L(Math.sin(h)*_,v,Math.cos(h)*_),w=.035+l()*.045,b=ua(new B(a,r),y,x);b.scale.set(w,w,w*.5),t.add(b)}const c=new pe(1,8,4);for(const g of[0,Math.PI]){const v=g-.62,m=new L(Math.sin(v),0,Math.cos(v)),h=ua(new B(c,r),new L(Math.sin(v)*.8,.52,Math.cos(v)*.8),m,.08);h.scale.set(.075,.3,.03),t.add(h);const _=ua(new B(c,r),new L(Math.sin(v)*.765,.13,Math.cos(v)*.62),m);_.position.set(Math.sin(v+.08)*.66,.16,Math.cos(v+.08)*.66),_.scale.set(.055,.07,.03),t.add(_);const x=ua(new B(c,r),new L(Math.sin(v)*.775,1.12,Math.cos(v)*.775),m);x.scale.set(.04,.1,.02),t.add(x)}const u=new te,d=he([[0,-.055],[.33,-.055],[.38,-.02],[.385,0],[.38,.02],[.33,.055],[0,.055]],16);d.rotateX(Math.PI/2),u.add(Tt(new B(d,Lt("#f7cf1d")),.05));const p=$e(128,128,(g,v,m)=>{const h=v/2,_=m/2,x=v/2;g.fillStyle="#ffffff",g.beginPath(),g.arc(h,_,x,0,Math.PI*2),g.fill(),g.fillStyle="#fff07a",g.beginPath(),g.arc(h,_,x*.86,0,Math.PI*2),g.fill(),g.strokeStyle="#ffffff",g.lineWidth=7,g.lineCap="round";for(let y=0;y<8;y++){const w=y/8*Math.PI*2;g.beginPath(),g.moveTo(h+Math.cos(w)*x*.1,_+Math.sin(w)*x*.1),g.lineTo(h+Math.cos(w)*x*.8,_+Math.sin(w)*x*.8),g.stroke()}g.fillStyle="#ffffff",g.beginPath(),g.arc(h,_,x*.12,0,Math.PI*2),g.fill()}),f=new an(.335,16);for(const g of[1,-1]){const v=new B(f,Lt("#ffffff",{map:p,steps:2}));v.position.z=.057*g,g<0&&(v.rotation.y=Math.PI),v.userData.noOutline=!0,u.add(v)}return u.position.set(.74,1.27,0),u.rotation.set(0,.35,-.3),t.add(u),n}const s2=Object.freeze(Object.defineProperty({__proto__:null,build:i2,meta:t2},Symbol.toStringTag,{value:"Module"})),r2={type:"tomate",label:"Tomate",kind:"food",radius:1,ellipsoid:[1,.86,1],cap:{fill:"#e8463a",rim:"#ff8a76",pattern:"seeds"},burst:"juice",burstColor:"#e23b2e",points:1},Cr=Math.PI/5;function o2(n,t,e){let i=n%(2*Cr);i<0&&(i+=2*Cr);const s=Math.min(i,2*Cr-i);return t*e*Math.sin(Cr)/(t*Math.sin(s)+e*Math.sin(Cr-s))}function a2(){const n=new te,t=ve(new pe(1,26,16)),e=t.attributes.position;for(let d=0;d<e.count;d++){const p=e.getX(d),f=e.getY(d),g=e.getZ(d),v=Math.sqrt(p*p+g*g),m=Math.atan2(g,p),h=1+.045*Math.cos(5*m)*v*v;let _=f*.84;f>0&&(_-=.2*Math.exp(-(v*v)/.09)),f<0&&(_+=.06*Math.exp(-(v*v)/.12)),e.setXYZ(d,p*h,_,g*h)}t.computeVertexNormals(),n.add(Tt(new B(t,Lt("#e23b2e")),.06));const i=ve(new pe(1,40,6)),s=i.attributes.position;for(let d=0;d<s.count;d++){const p=s.getX(d),f=s.getY(d),g=s.getZ(d),v=Math.sqrt(p*p+g*g),m=o2(Math.atan2(g,p),.58,.14),h=p*m,_=g*m,x=h*h+_*_;s.setXYZ(d,h,f*.06-.12*x+.02*v,_)}i.computeVertexNormals();const o=Lt("#3d9a3a"),r=new B(i,o);r.position.y=.72,r.rotation.y=.3,n.add(Tt(r,.045));const a=new B(new pn(.075,.2,3,8),o);a.position.set(.02,.8,0),a.rotation.z=-.25,n.add(Tt(a,.045));const l=ie("#ffffff"),c=new pe(1,10,6),u=new L(0,0,1);for(const d of[0,Math.PI])for(const[p,f,g,v,m]of[[-.62,.42,.13,.22,.03],[-.25,.62,.05,.05,.03]]){const h=d+p,_=new L(Math.sin(h)*Math.cos(f),Math.sin(f),Math.cos(h)*Math.cos(f)),x=new B(c,l);x.position.set(_.x*1,_.y*.84,_.z*1),x.quaternion.setFromUnitVectors(u,_),x.rotateZ(-.6),x.scale.set(g,v,m),x.userData.noOutline=!0,n.add(x)}return n}const l2=Object.freeze(Object.defineProperty({__proto__:null,build:a2,meta:r2},Symbol.toStringTag,{value:"Module"})),c2={type:"wecker",label:"Wecker",kind:"hazard",radius:1.2,ellipsoid:[1,1,.32],cap:{fill:"#f4f1ea",rim:"#e23b2e",pattern:"plain"},burst:"sparks",burstColor:"#ffd23a",points:1},u2='900 {S}px Impact,Haettenschweiler,"Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif';function f2(){return $e(256,256,(n,t,e)=>{const i=t/2,s=e/2,o=t/2;n.fillStyle="#fffaf0",n.fillRect(0,0,t,e),n.strokeStyle="#17120e",n.lineCap="round";for(let a=0;a<12;a++){const l=a/12*Math.PI*2,c=a%3===0;n.lineWidth=c?12:6;const u=c?.72:.8;n.beginPath(),n.moveTo(i+Math.sin(l)*o*u,s-Math.cos(l)*o*u),n.lineTo(i+Math.sin(l)*o*.92,s-Math.cos(l)*o*.92),n.stroke()}n.fillStyle="#e23b2e",n.font=u2.replace("{S}",46),n.textAlign="center",n.textBaseline="middle",n.fillText("8:00",i+18,s+o*.42);const r=(a,l,c)=>{n.lineWidth=c,n.beginPath(),n.moveTo(i,s),n.lineTo(i+Math.sin(a)*o*l,s-Math.cos(a)*o*l),n.stroke()};n.strokeStyle="#17120e",r(8/12*Math.PI*2,.48,18),r(0,.7,12),n.fillStyle="#e23b2e",n.beginPath(),n.arc(i,s,14,0,Math.PI*2),n.fill(),n.fillStyle="#17120e",n.beginPath(),n.arc(i,s,6,0,Math.PI*2),n.fill()})}function d2(){const n=new te,t=new te;t.position.y=-.05,n.add(t);const e=Lt("#e23b2e"),i=Lt("#3a3330"),s=ie("#ffffff"),o=he([[0,-.3],[.8,-.3],[.93,-.25],[.98,0],[.93,.25],[.82,.3],[0,.3]],24);o.rotateX(Math.PI/2),t.add(Tt(new B(o,e),.06)),t.add(Tt(new B(new Vn(.8,.065,6,24),i),.04)),t.children[t.children.length-1].position.z=.29;const r=new B(new an(.78,32),Lt("#ffffff",{map:f2(),steps:2}));r.position.z=.305,r.userData.noOutline=!0,t.add(r);const a=new B(new Ps(.6,.68,16,1,Math.PI*.6,Math.PI*.35),s);a.position.z=.31,a.userData.noOutline=!0,t.add(a);const l=new te,c=new B(new pn(.06,.2,2,8).rotateX(Math.PI/2),i);c.position.z=-.38;const u=new B(new pn(.08,.36,3,8).rotateZ(Math.PI/2),i);u.position.z=-.5,l.add(Tt(c,.04),Tt(u,.04)),t.add(l);const d=he([[0,.44],[.16,.42],[.31,.33],[.41,.17],[.45,.02],[.43,-.02],[0,-.02]],14);for(const g of[1,-1]){const v=g*.68,m=new B(d,i);m.position.set(Math.sin(v)*.9,Math.cos(v)*.9,-.02),m.rotation.z=-v,t.add(Tt(m,.055));const h=new B(new pe(1,8,4),s);h.position.set(-.12,.28,.27),h.rotation.z=.7,h.scale.set(.05,.11,.03),h.userData.noOutline=!0,m.add(h);const _=g*2.45,x=new B(new pn(.09,.26,3,8),i);x.position.set(Math.sin(_)*.98,Math.cos(_)*.98,0),x.rotation.z=-_+Math.PI,t.add(Tt(x,.05));for(let y=0;y<3;y++){const w=v+g*(.25+y*.32),b=new B(new Vi(.07,.26,.07),ie("#17120e")),M=1.62;b.position.set(Math.sin(w)*M,Math.cos(w)*M-.05,0),b.rotation.z=-w,b.userData.noOutline=!0,t.add(b)}}const p=new B(new pn(.045,.3,2,6),i);p.position.set(0,1.1,-.02),t.add(Tt(p,.04));const f=new B(new pe(.11,8,5),i);return f.position.set(0,1.32,-.02),t.add(Tt(f,.045)),n}const h2=Object.freeze(Object.defineProperty({__proto__:null,build:d2,meta:c2},Symbol.toStringTag,{value:"Module"})),p2={type:"wrap",label:"Wrap",kind:"food",radius:1.15,ellipsoid:[.95,1.05,.75],cap:{fill:"#f6deaa",rim:"#e0b86a",pattern:"layers"},burst:"sauce",burstColor:"#e8553a",points:1};function m2(n,t=.06){const e=n.geometry,i=ve(e.clone()),s=(d,p)=>Math.round(d.getX(p)*1e3)+","+Math.round(d.getY(p)*1e3)+","+Math.round(d.getZ(p)*1e3),o=new Map,r=i.attributes.position,a=i.attributes.normal;for(let d=0;d<r.count;d++)o.set(s(r,d),d);const l=e.attributes.position,c=e.attributes.normal;for(let d=0;d<l.count;d++){const p=o.get(s(l,d));p!==void 0&&c.setXYZ(d,a.getX(p),a.getY(p),a.getZ(p))}c.needsUpdate=!0;const u=new B(i,$i(t));return u.userData.isOutline=!0,n.add(u),n}const mu=(n,t,e,i,s)=>{n.beginPath();const o=6+(t()*3|0);for(let r=0;r<o;r++){const a=r/o*Math.PI*2,l=s*(.6+t()*.5),c=e+Math.cos(a)*l,u=i+Math.sin(a)*l;r?n.lineTo(c,u):n.moveTo(c,u)}n.closePath()};function g2(){return $e(512,256,(n,t,e)=>{const i=Oe(12);n.fillStyle="#f4d99f",n.fillRect(0,0,t,e),n.fillStyle="#e2b268";for(let s=0;s<40;s++)mu(n,i,i()*t,i()*e,8+i()*12),n.fill();n.fillStyle="#b97a32";for(let s=0;s<50;s++)mu(n,i,i()*t,i()*e,2+i()*4),n.fill();n.lineCap="round",n.strokeStyle="#fff1c8",n.lineWidth=6,n.beginPath(),n.moveTo(-10,e*.18+5),n.bezierCurveTo(t*.3,e*.3+5,t*.6,e*.62+5,t+10,e*.9+5),n.stroke(),n.strokeStyle="#7a4a1c",n.lineWidth=6,n.beginPath(),n.moveTo(-10,e*.18),n.bezierCurveTo(t*.3,e*.3,t*.6,e*.62,t+10,e*.9),n.stroke()})}function _2(){return $e(256,256,(n,t,e)=>{const i=Oe(31),s=t/2,o=e/2;n.fillStyle="#f4d99f",n.beginPath(),n.arc(s,o,128,0,7),n.fill(),n.fillStyle="#fff4dc",n.beginPath(),n.arc(s,o,112,0,7),n.fill();const r="#17120e";n.lineWidth=3,n.strokeStyle=r,n.lineJoin="round";const a=(l,c,u,d)=>{n.fillStyle=l;for(let p=0;p<c;p++){const f=i()*Math.PI*2,g=Math.sqrt(i())*88;mu(n,i,s+Math.cos(f)*g,o+Math.sin(f)*g,u+i()*(d-u)),n.fill(),n.stroke()}};a("#3fa535",9,16,26),a("#e2352a",7,12,18),a("#f5c518",9,7,11),a("#6cc24a",4,10,15),n.strokeStyle="#d9b06a",n.lineWidth=6,n.beginPath();for(let l=0;l<=60;l++){const c=l/60*Math.PI*3.2,u=30+l*1.35,d=s+Math.cos(c)*u,p=o+Math.sin(c)*u;l?n.lineTo(d,p):n.moveTo(d,p)}n.stroke(),n.strokeStyle=r,n.lineWidth=6,n.beginPath(),n.arc(s,o,123,0,7),n.stroke()})}function v2(){const n=new te,t=new te,e=[[0,-1.12],[.22,-1.1],[.42,-1.02],[.56,-.86],[.62,-.62],[.63,-.2],[.63,.3],[.63,.8],[.62,1.02],[.6,1.08],[.52,1.1],[0,1.1]].map(([r,a])=>new Pt(r,a)),i=new Wi(e,22),s=new B(i,Lt("#ffffff",{map:g2()}));t.add(m2(s,.06));const o=new B(new an(.58,26),ie("#ffffff",{map:_2()}));return o.rotation.x=-Math.PI/2,o.position.y=1.106,o.userData.noOutline=!0,t.add(o),t.rotation.set(.75,0,-.55),n.add(t),n}const M2=Object.freeze(Object.defineProperty({__proto__:null,build:v2,meta:p2},Symbol.toStringTag,{value:"Module"})),x2={type:"zitrone",label:"Zitrone",kind:"food",radius:1.05,ellipsoid:[1.2,.8,.8],cap:{fill:"#fff2a0",rim:"#f2c200",pattern:"citrus"},burst:"juice",burstColor:"#ffe14a",points:1};function b2(n,t=.06){const e=n.geometry,i=ve(e.clone()),s=(d,p)=>Math.round(d.getX(p)*1e3)+","+Math.round(d.getY(p)*1e3)+","+Math.round(d.getZ(p)*1e3),o=new Map,r=i.attributes.position,a=i.attributes.normal;for(let d=0;d<r.count;d++)o.set(s(r,d),d);const l=e.attributes.position,c=e.attributes.normal;for(let d=0;d<l.count;d++){const p=o.get(s(l,d));p!==void 0&&c.setXYZ(d,a.getX(p),a.getY(p),a.getZ(p))}c.needsUpdate=!0;const u=new B(i,$i(t));return u.userData.isOutline=!0,n.add(u),n}function y2(){return $e(512,256,(n,t,e)=>{const i=Oe(5);n.fillStyle="#ffd820",n.fillRect(0,0,t,e),n.fillStyle="#e8c414",n.fillRect(0,0,t,e*.09),n.fillRect(0,e*.91,t,e*.09),n.fillStyle="#b9b81c",n.fillRect(0,0,t,e*.03),n.fillRect(0,e*.97,t,e*.03),n.fillStyle="#f0b000";for(let s=8;s<e;s+=11)for(let o=s%22?0:6;o<t;o+=12){const r=1.4+i()*1.4;n.beginPath(),n.arc(o+i()*4,s+i()*3,r,0,Math.PI*2),n.fill()}for(const s of[.25*t,.75*t])n.fillStyle="#ffffff",n.beginPath(),n.ellipse(s-18,e*.38,15,46,.25,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(s-6,e*.66,7,0,Math.PI*2),n.fill(),n.fillStyle="#fff6a8",n.beginPath(),n.ellipse(s-34,e*.46,10,30,.2,0,Math.PI*2),n.fill()})}function S2(){const n=new te,t=[],e=19;for(let o=0;o<e;o++){const r=o/(e-1)*Math.PI,a=Math.cos(r),l=1+.3*Math.pow(Math.abs(a),14);t.push(new Pt(Math.sin(r)*.8,-a*l*.93))}const i=new Wi(t,22);i.rotateY(-Math.PI/2),i.rotateZ(Math.PI/2);const s=new B(i,Lt("#ffffff",{map:y2()}));return n.add(b2(s,.06)),n}const w2=Object.freeze(Object.defineProperty({__proto__:null,build:S2,meta:x2},Symbol.toStringTag,{value:"Module"})),E2={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1};function T2(){try{return new URLSearchParams(location.search).get("look")==="code"?"code":"hybrid"}catch{return"hybrid"}}const mr=T2(),A2=E2&&"./"||"/",Ya=new Map;function R2(){let n=0;for(const t of Ya.values())!t.ready&&!t.failed&&n++;return n}let Za=null;function P2(n){Za=n;for(const t of Ya.values())if(t.ready)try{Za(t.tex)}catch{}}function C2(n){const e=document.createElement("canvas");e.width=e.height=160;const i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0,160,160);const s=i.getImageData(0,0,160,160).data,o=(f,g)=>{const v=(g*160+f)*4;return[s[v],s[v+1],s[v+2]]},r=[o(1,1),o(158,1),o(1,158),o(158,158)],a=[0,1,2].map(f=>r.reduce((g,v)=>g+v[f],0)/4);if(r.some(f=>Math.abs(f[0]-a[0])+Math.abs(f[1]-a[1])+Math.abs(f[2]-a[2])>40))return null;let l=160,c=160,u=-1,d=-1;for(let f=0;f<160;f++)for(let g=0;g<160;g++){const v=(f*160+g)*4;Math.abs(s[v]-a[0])+Math.abs(s[v+1]-a[1])+Math.abs(s[v+2]-a[2])>60&&(g<l&&(l=g),g>u&&(u=g),f<c&&(c=f),f>d&&(d=f))}if(u<0)return null;const p=Math.max(u-l+1,d-c+1)/2/160;return{cx:(l+u+1)/2/160,cy:1-(c+d+1)/2/160,r:p}}function tp(n,t={}){let e=Ya.get(n);if(e)return e;const i=new mn;i.colorSpace=nn,i.anisotropy=4,i.wrapS=i.wrapT=t.disc?vi:Na,e={name:n,tex:i,ready:!1,failed:!1,waiting:[],uTex:{value:i},uReady:{value:0},uFit:{value:new L(.5,.5,1)}},Ya.set(n,e);const s=new Image;s.decoding="async";const o=()=>{if(i.image=s,t.disc){const r=C2(s);if(r){const a=r.r/.5*.985;e.uFit.value.set(r.cx,r.cy,a),i.center.set(.5,.5),i.repeat.set(a,a),i.offset.set(r.cx-.5,r.cy-.5)}}if(i.needsUpdate=!0,Za)try{Za(i)}catch{}e.uReady.value=1,e.ready=!0;for(const r of e.waiting.splice(0))r(e)};return s.onload=()=>{let r=!1;const a=()=>{r||(r=!0,o())};s.decode&&s.decode().then(a,a),setTimeout(a,400)},s.onerror=()=>{e.failed=!0},s.src=`${A2}tex/${n}.webp`,e}function L2(n,t){n.ready?t(n):n.waiting.push(t)}const I2={x:0,y:1,z:2},D2=`varying vec3 vHyPos;
varying vec3 vHyN;
`,N2=`
uniform sampler2D uHyTex;
uniform float uHyReady;
uniform vec3 uHyFit;
uniform vec4 uHyMap;
uniform vec4 uHySide;
uniform vec4 uHyBack;
uniform float uHyGain;
varying vec3 vHyPos;
varying vec3 vHyN;
vec4 hySample( vec2 q ) { return texture2D( uHyTex, uHyFit.xy + q * uHyMap.w * uHyFit.z ); }
`,U2=`
{
	vec3 hp = vHyPos - uHyMap.xyz;
	vec3 hn = normalize( vHyN );
	vec4 hc;
	#ifdef HY_TRI
		vec3 hw = pow( abs( hn ), vec3( 6.0 ) );
		hw /= ( hw.x + hw.y + hw.z );
		hc = hySample( hp.zy ) * hw.x + hySample( hp.xz ) * hw.y + hySample( hp.xy ) * hw.z;
	#else
		#if HY_AXIS == 0
			float ha = hn.x; vec2 hq = vec2( -hp.z, hp.y );
		#elif HY_AXIS == 1
			float ha = hn.y; vec2 hq = vec2( hp.x, -hp.z );
		#else
			float ha = hn.z; vec2 hq = hp.xy;
		#endif
		hc = hySample( hq );
		hc.rgb = mix( hc.rgb, uHySide.rgb, uHySide.a * ( 1.0 - smoothstep( 0.3, 0.55, abs( ha ) ) ) );
		hc.rgb = mix( hc.rgb, uHyBack.rgb, uHyBack.a * smoothstep( 0.0, 0.3, -ha ) );
	#endif
	diffuseColor.rgb *= mix( vec3( 1.0 ), hc.rgb * uHyGain, uHyReady );
}
`;function be(n,t={}){const{mode:e="tri",size:i=2,center:s=[0,0,0],side:o=null,back:r=null,color:a="#ffffff",steps:l=3,gain:c=1}=t,u=e==="tri",d=tp(n,{disc:!u}),p=new d0({color:a,gradientMap:P0(l)});p.defines={...p.defines,...u?{HY_TRI:1}:{HY_AXIS:I2[e]??2}};const f={value:new Ie(s[0],s[1],s[2],1/i)},g=h=>{const _=new Ie(0,0,0,0);if(h){const x=new Wt(h);_.set(x.r,x.g,x.b,1)}return{value:_}},v=g(o),m=g(r);return p.onBeforeCompile=h=>{h.uniforms.uHyTex=d.uTex,h.uniforms.uHyReady=d.uReady,h.uniforms.uHyFit=d.uFit,h.uniforms.uHyMap=f,h.uniforms.uHySide=v,h.uniforms.uHyBack=m,h.uniforms.uHyGain={value:c},h.vertexShader=D2+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vHyPos = position;
	vHyN = normal;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
`+N2).replace("#include <map_fragment>",U2)},p.customProgramCacheKey=()=>"hybrid-drawn",p.userData.remake=()=>be(n,t),p}function ke(n,t,e){let i=0;return n.traverse(s=>{!s.isMesh||s.userData.isOutline||!t(s)||(s.material=e,i++)}),i}function Re(...n){const t=n.map(e=>new Wt(e).getHexString());return e=>e.material&&e.material.color&&t.includes(e.material.color.getHexString())}const O2="apfel",k2={image:"cut-apple"};function F2(n){ke(n,Re("#ffffff"),be("apple",{mode:"tri",size:4.6,gain:1.05}))}const z2=Object.freeze(Object.defineProperty({__proto__:null,cap:k2,skin:F2,type:O2},Symbol.toStringTag,{value:"Module"})),B2="brezel",H2={image:"cut-bread"};function G2(n){const t=n.children[0];t&&t.isMesh&&(t.material=be("pretzel",{mode:"tri",size:4.4,gain:1.05}))}const V2=Object.freeze(Object.defineProperty({__proto__:null,cap:H2,skin:G2,type:B2},Symbol.toStringTag,{value:"Module"})),W2="champignon",$2={image:"cut-mushroom"},X2=Re("#d6b07a");function q2(n){ke(n,Re("#f0d9a8"),be("mushroom",{mode:"tri",size:4.4,gain:1.04,color:"#ffeccc"})),ke(n,Re("#f8efdc"),be("mushroom",{mode:"tri",size:4.4,gain:1.12})),n.traverse(t=>{t.isMesh&&!t.userData.isOutline&&X2(t)&&(t.visible=!1)})}const Y2=Object.freeze(Object.defineProperty({__proto__:null,cap:$2,skin:q2,type:W2},Symbol.toStringTag,{value:"Module"})),Z2="chili";function j2(n){ke(n,Re("#e3201b"),be("tomato",{mode:"tri",size:2.6,gain:1.05}))}const K2=Object.freeze(Object.defineProperty({__proto__:null,skin:j2,type:Z2},Symbol.toStringTag,{value:"Module"})),J2="croissant",Q2={image:"cut-croissant"};function tw(n){const t=n.children[0];t&&t.isMesh&&(t.material=be("croissant",{mode:"tri",size:3.6,gain:1.05}))}const ew=Object.freeze(Object.defineProperty({__proto__:null,cap:Q2,skin:tw,type:J2},Symbol.toStringTag,{value:"Module"})),nw="energydose",iw={image:"cut-drink",tint:"#f4d03a"};function Jd(n,t){const e=n.index?n.toNonIndexed():n.clone(),i=e.attributes.position,s=Object.keys(e.attributes),o=Object.fromEntries(s.map(a=>[a,[]]));for(let a=0;a<i.count;a+=3){const l=[i.getY(a),i.getY(a+1),i.getY(a+2)];if(t(Math.min(...l),Math.max(...l)))for(const c of s){const u=e.attributes[c];for(let d=0;d<3;d++)for(let p=0;p<u.itemSize;p++)o[c].push(u.array[(a+d)*u.itemSize+p])}}const r=new Ge;for(const a of s)r.setAttribute(a,new me(o[a],e.attributes[a].itemSize));return r}function sw(n){const t=be("metal",{mode:"tri",size:1.6,gain:1.05}),e=n.children[0];if(e&&e.isMesh&&e.geometry){const i=(r,a)=>a<=-.939||r>=.919,s=e.geometry,o=new B(Jd(s,i),t);o.position.copy(e.position),o.quaternion.copy(e.quaternion),o.scale.copy(e.scale),e.geometry=Jd(s,(r,a)=>!i(r,a)),n.add(o)}ke(n,Re("#aeb8c4"),t)}const rw=Object.freeze(Object.defineProperty({__proto__:null,cap:iw,skin:sw,type:nw},Symbol.toStringTag,{value:"Module"})),ow="espresso",aw={image:"cut-drink",tint:"#4a2614"};function lw(){}const cw=Object.freeze(Object.defineProperty({__proto__:null,cap:aw,skin:lw,type:ow},Symbol.toStringTag,{value:"Module"})),uw="goldschnitzel",fw={image:"cut-schnitzel"};function dw(n){ke(n,Re("#f5b21a"),be("gold",{mode:"tri",size:3.6,gain:1.25}))}const hw=Object.freeze(Object.defineProperty({__proto__:null,cap:fw,skin:dw,type:uw},Symbol.toStringTag,{value:"Module"})),pw="happyhour";function mw(n){ke(n,Re("#f8be22"),be("gold",{mode:"tri",size:3.4,gain:1.1}))}const gw=Object.freeze(Object.defineProperty({__proto__:null,skin:mw,type:pw},Symbol.toStringTag,{value:"Module"})),_w="icedlatte",vw={image:"cut-drink",tint:"#d4a170"};function Mw(){}const xw=Object.freeze(Object.defineProperty({__proto__:null,cap:vw,skin:Mw,type:_w},Symbol.toStringTag,{value:"Module"})),bw="kaesekrainer",yw={image:"cut-krainer"},Sw=Re("#3b170c","#ffd43a");function ww(n){ke(n,Re("#b9492a"),be("sausage",{mode:"tri",size:4.4,gain:1.25})),n.traverse(t=>{t.isMesh&&!t.userData.isOutline&&Sw(t)&&(t.visible=!1)})}const Ew=Object.freeze(Object.defineProperty({__proto__:null,cap:yw,skin:ww,type:bw},Symbol.toStringTag,{value:"Module"})),Tw="kartoffel",Aw={image:"cut-potato"},Rw=Re("#9c6424","#d9a443","#3a9a34","#25702a","#fffbe6");function Pw(n){ke(n,Re("#f2cd62"),be("potato",{mode:"tri",size:2,color:"#fff2cc"})),n.traverse(t=>{t.isMesh&&!t.userData.isOutline&&Rw(t)&&(t.visible=!1)})}const Cw=Object.freeze(Object.defineProperty({__proto__:null,cap:Aw,skin:Pw,type:Tw},Symbol.toStringTag,{value:"Module"})),Lw="krapfen",Iw={image:"cut-krapfen"};function Dw(){const n={mode:"y",size:2.36,side:"#ffffff",back:"#ffffff",gain:1.05},t=()=>{const e=be("top-krapfen",n);return e.vertexColors=!0,e.userData.remake=t,e};return t()}function Nw(n){const t=n.children[0];if(!t)return;const e=t.children[0];if(e&&e.isMesh){const o=e.geometry,r=o.attributes.color,a=o.attributes.normal;if(r&&a){for(let l=0;l<r.count;l++)a.getY(l)>.3&&r.setXYZ(l,1,1,1);r.needsUpdate=!0}e.material=Dw()}const i=t.children[1],s=t.children[2];i&&i.isMesh&&(i.visible=!1),s&&s.isMesh&&(s.visible=!1)}const Uw=Object.freeze(Object.defineProperty({__proto__:null,cap:Iw,skin:Nw,type:Lw},Symbol.toStringTag,{value:"Module"})),Ow="kronleuchter";function kw(n){ke(n,Re("#f5b21a"),be("gold",{mode:"tri",size:2.4,gain:1.05})),ke(n,Re("#a9dcff"),be("glass",{mode:"tri",size:1.2,color:"#d8efff"}))}const Fw=Object.freeze(Object.defineProperty({__proto__:null,skin:kw,type:Ow},Symbol.toStringTag,{value:"Module"})),zw="leberkaessemmel",Bw={image:"cut-bread"};function Hw(n){const t=n.children.slice(0,2).filter(i=>i.isMesh&&!i.userData.isOutline),e=be("crust",{mode:"tri",size:3.6,gain:1.05});for(const i of t)i.material=e}const Gw=Object.freeze(Object.defineProperty({__proto__:null,cap:Bw,skin:Hw,type:zw},Symbol.toStringTag,{value:"Module"})),Vw="macbook";function Ww(n){ke(n,Re("#c9d2de"),be("metal",{mode:"tri",size:3.6,gain:1.1}))}const $w=Object.freeze(Object.defineProperty({__proto__:null,skin:Ww,type:Vw},Symbol.toStringTag,{value:"Module"})),Xw="mateflasche",qw={image:"cut-drink",tint:"#c9792a"};function Yw(n){ke(n,Re("#7b3a12"),be("amberglass",{mode:"tri",size:1.8,color:"#c08a6c"}))}const Zw=Object.freeze(Object.defineProperty({__proto__:null,cap:qw,skin:Yw,type:Xw},Symbol.toStringTag,{value:"Module"})),jw="mozzarella",Kw={image:"cut-mozzarella"};function Jw(n){ke(n,Re("#dde6f2"),be("mozzarella",{mode:"tri",size:4.6,color:"#fffdf8",gain:1.08}))}const Qw=Object.freeze(Object.defineProperty({__proto__:null,cap:Kw,skin:Jw,type:jw},Symbol.toStringTag,{value:"Module"})),tE="paprika",eE={image:"cut-paprika"};function nE(n){ke(n,Re("#f9c51c"),be("pepper",{mode:"tri",size:3.4,gain:1.05}))}const iE=Object.freeze(Object.defineProperty({__proto__:null,cap:eE,skin:nE,type:tE},Symbol.toStringTag,{value:"Module"})),sE="pommes";function rE(n){const t=be("fries",{mode:"tri",size:3.6,gain:1.15}),e=be("fries",{mode:"tri",size:3.6,color:"#f2d2a0",gain:1.05});ke(n,Re("#f9c84d"),t),ke(n,Re("#eaa52c","#eeae35"),e)}const oE=Object.freeze(Object.defineProperty({__proto__:null,skin:rE,type:sE},Symbol.toStringTag,{value:"Module"})),aE="punschkrapferl",lE={image:"cut-punsch"};function cE(n){ke(n,Re("#f57fb5"),be("pinkglaze",{mode:"tri",size:5.6,gain:1.25}))}const uE=Object.freeze(Object.defineProperty({__proto__:null,cap:lE,skin:cE,type:aE},Symbol.toStringTag,{value:"Module"})),fE="rabatt";function dE(n){ke(n,Re("#f5b21a"),be("gold",{mode:"tri",size:4.4,gain:1.15}))}const hE=Object.freeze(Object.defineProperty({__proto__:null,skin:dE,type:fE},Symbol.toStringTag,{value:"Module"})),pE="riesenpizza",ep="#e39a3c",np="#f3d79a",mE="b8742c",ip=n=>n.userData.isOutline;function gE(n){const t=be("top-pizza",{mode:"z",size:6.45,side:ep,back:np,gain:1.05});n.children.forEach((i,s)=>{if(!i.isMesh||ip(i))return;if(s<2){i.material=t;return}(i.material&&i.material.color&&i.material.color.getHexString())!==mE&&(i.visible=!1)})}function _E(n){const t=n.children,e=t[0];if(!e)return;const i={mode:"z",size:6.1,side:ep,back:np,gain:1.05},s=be("top-pizza",i);t.forEach((o,r)=>{if(!(!o.isMesh||ip(o))){if(r===0||r===2){o.material=s;return}if(r===3||r===4){const a=e.position.clone().sub(o.position);o.material=be("top-pizza",{...i,center:[a.x,a.y,a.z]});return}o.visible=!1}})}const vE=Object.freeze(Object.defineProperty({__proto__:null,skin:gE,skinSlice:_E,type:pE},Symbol.toStringTag,{value:"Module"})),ME="sachertorte",xE={image:"cut-torte"},bE=Re("#fff8ea","#2c120a");function yE(n){const t=n.children[0];if(!t)return;const e=t.children[0];e&&e.isMesh&&(e.material=be("top-torte",{mode:"y",size:2.33,side:"#40170d",back:"#40170d",gain:1.12}));for(const i of t.children){if(!i.isMesh||i===e)continue;const s=i.geometry&&i.geometry.type,o=i.material&&i.material.color&&i.material.color.getHexString()==="ffffff";(bE(i)||o&&(s==="TorusGeometry"||s==="CircleGeometry"))&&(i.visible=!1)}}const SE=Object.freeze(Object.defineProperty({__proto__:null,cap:xE,skin:yE,type:ME},Symbol.toStringTag,{value:"Module"})),wE="scanner";function EE(n){ke(n,Re("#e23b2e"),be("metal",{mode:"tri",size:5,color:"#ff4a36",gain:1.25}))}const TE=Object.freeze(Object.defineProperty({__proto__:null,skin:EE,type:wE},Symbol.toStringTag,{value:"Module"})),AE="schnitzel",RE={image:"cut-schnitzel"};function PE(n){ke(n,()=>!0,be("breading",{mode:"tri",size:4.2,gain:1.15}))}const CE=Object.freeze(Object.defineProperty({__proto__:null,cap:RE,skin:PE,type:AE},Symbol.toStringTag,{value:"Module"})),LE="schokoerdbeere",IE={image:"cut-strawberry"},DE=Re("#fff2a6");function NE(n){ke(n,Re("#e3242f"),be("strawberry",{mode:"tri",size:3.4,gain:1.05})),ke(n,Re("#3f1f12"),be("chocglaze",{mode:"tri",size:3,gain:1.15})),n.traverse(t=>{t.isMesh&&!t.userData.isOutline&&DE(t)&&(t.visible=!1)})}const UE=Object.freeze(Object.defineProperty({__proto__:null,cap:IE,skin:NE,type:LE},Symbol.toStringTag,{value:"Module"})),OE="sektglas",kE={image:"cut-drink",tint:"#f6d76a"};function FE(){}const zE=Object.freeze(Object.defineProperty({__proto__:null,cap:kE,skin:FE,type:OE},Symbol.toStringTag,{value:"Module"})),BE="semmel",HE={image:"cut-bread"};function GE(n){const t=be("top-semmel",{mode:"z",size:2.29,center:[0,0,0],side:"#dc7f22",back:"#f2cf88",gain:1.08});ke(n,Re("#ffffff"),t)}const VE=Object.freeze(Object.defineProperty({__proto__:null,cap:HE,skin:GE,type:BE},Symbol.toStringTag,{value:"Module"})),WE="spritzer",$E={image:"cut-drink",tint:"#e6ee98"};function XE(){}const qE=Object.freeze(Object.defineProperty({__proto__:null,cap:$E,skin:XE,type:WE},Symbol.toStringTag,{value:"Module"})),YE="tomate",ZE={image:"cut-tomato"};function jE(n){ke(n,Re("#e23b2e"),be("tomato",{mode:"tri",size:3.4,gain:1.05}))}const KE=Object.freeze(Object.defineProperty({__proto__:null,cap:ZE,skin:jE,type:YE},Symbol.toStringTag,{value:"Module"})),JE="wecker";function QE(n){const t=be("metal",{mode:"tri",size:1.6,color:"#8e909a",gain:1});ke(n,e=>Re("#3a3330")(e)&&e.geometry&&e.geometry.type!=="TorusGeometry",t)}const tT=Object.freeze(Object.defineProperty({__proto__:null,skin:QE,type:JE},Symbol.toStringTag,{value:"Module"})),eT="wrap",nT={image:"cut-wrap"};function iT(n){const t=be("tortilla",{mode:"tri",size:3,gain:1.05});n.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry&&e.geometry.type==="LatheGeometry"&&(e.material=t)})}const sT=Object.freeze(Object.defineProperty({__proto__:null,cap:nT,skin:iT,type:eT},Symbol.toStringTag,{value:"Module"})),rT="zitrone",oT={image:"cut-lemon"};function aT(n){ke(n,()=>!0,be("lemonpeel",{mode:"tri",size:4,gain:1.05}))}const lT=Object.freeze(Object.defineProperty({__proto__:null,cap:oT,skin:aT,type:rT},Symbol.toStringTag,{value:"Module"})),Qd=new Map;function cT(n){const t=new Wt(n).getHexString();let e=Qd.get(t);return e||(e=new Cn({color:n,side:Tn}),Qd.set(t,e)),e}const fa=new L,th=new L;function eh(n,t){const e=n.geometry;if(!e||!e.attributes.position)return null;const i=new Ge;if(i.setAttribute("position",e.attributes.position.clone()),e.attributes.normal&&i.setAttribute("normal",e.attributes.normal.clone()),e.index&&i.setIndex(e.index.clone()),i.attributes.normal||i.computeVertexNormals(),t){const o=i.attributes.position,r=i.attributes.normal;for(let a=0;a<o.count;a++)th.fromBufferAttribute(r,a).normalize(),fa.fromBufferAttribute(o,a).addScaledVector(th,t),o.setXYZ(a,fa.x,fa.y,fa.z)}const s=n.matrixWorld;if(i.applyMatrix4(s),s.determinant()<0){if(!i.index){const r=[];for(let a=0;a<i.attributes.position.count;a++)r.push(a);i.setIndex(r)}const o=i.index.array;for(let r=0;r+2<o.length;r+=3){const a=o[r+1];o[r+1]=o[r+2],o[r+2]=a}}return i}function nh(n){if(n.length===1)return n[0];const e=n.some(i=>i.index)&&n.some(i=>!i.index)?n.map(i=>i.index?i.toNonIndexed():i):n;return px(e,!1)}function uT(n){return!n||Array.isArray(n)||n.map||n.alphaMap||n.transparent||n.alphaTest>0||n.vertexColors||n.polygonOffset||n.userData&&(n.userData.remake||n.userData.outline||n.userData.noMerge)||!(n.isMeshToonMaterial||n.isMeshBasicMaterial)?null:[n.type,n.color.getHexString(),n.gradientMap?n.gradientMap.uuid:"",n.side,n.emissive?n.emissive.getHexString()+n.emissiveIntensity:"",n.opacity,n.depthWrite,n.depthTest,n.flatShading,n.toneMapped].join("|")}const fT=new De;function dT(n){const t=n.elements,e=fT.elements;for(let i=0;i<16;i++)if(Math.abs(t[i]-e[i])>1e-6)return!1;return!0}function sp(n){const t=[];n.traverse(c=>{c!==n&&c.visible===!1&&t.push(c)});for(const c of t)c.removeFromParent();n.updateMatrixWorld(!0);const e=new Map,i=new Map,s=new Map;n.traverse(c=>{if(!c.isMesh||c.userData.engineExtra||c.userData.fx||c.userData.glow||c.userData.noMerge||c.renderOrder!==0)return;const u=c.material;if(c.userData.isOutline){const f=u&&u.userData&&u.userData.outline;if(!f)return;const g=new Wt(f.color).getHexString(),v=eh(c,f.thickness);if(!v)return;let m=e.get(g);m||e.set(g,m={color:f.color,geos:[],meshes:[]}),m.geos.push(v),m.meshes.push(c);return}if(u&&u.userData&&u.userData.remake){if(!dT(c.matrixWorld))return;let f=s.get(u);f||s.set(u,f=[]),f.push(c);return}const d=uT(u);if(!d)return;let p=i.get(d);p||i.set(d,p={mat:u,meshes:[]}),p.meshes.push(c)});const o=new Set,r=[];for(const c of e.values()){let u=null;try{u=nh(c.geos)}catch{u=null}if(!u)continue;const d=new B(u,cT(c.color));d.userData.isOutline=!0,r.push(d);for(const p of c.meshes)o.add(p)}const a=(c,u)=>{if(c.length<2)return;let d=null;try{d=nh(c.map(p=>eh(p,0)).filter(Boolean))}catch{d=null}if(d){r.push(new B(d,u));for(const p of c)o.add(p)}};for(const c of i.values())a(c.meshes,c.mat);for(const[c,u]of s)a(u,c);const l=[...o].sort((c,u)=>ih(u)-ih(c));for(const c of l){const u=c.children.filter(p=>!o.has(p)),d=c.parent;if(d){if(u.length){const p=new te;p.position.copy(c.position),p.quaternion.copy(c.quaternion),p.scale.copy(c.scale);for(const f of u)p.add(f);d.add(p)}d.remove(c)}}for(const c of r)n.add(c);for(;;){const c=[];if(n.traverse(u=>{u!==n&&!u.isMesh&&!u.isSprite&&!u.isLine&&!u.isPoints&&u.children.length===0&&c.push(u)}),!c.length)break;for(const u of c)u.removeFromParent()}return n.updateMatrixWorld(!0),n}function ih(n){let t=0;for(;n.parent;)t++,n=n.parent;return t}const hT=Object.assign({"./apfel.js":zb,"./brezel.js":Vb,"./champignon.js":Xb,"./chili.js":Zb,"./croissant.js":Qb,"./energydose.js":sy,"./espresso.js":uy,"./feuerwerk.js":py,"./goldschnitzel.js":by,"./happyhour.js":Py,"./icedlatte.js":Iy,"./kaesekrainer.js":Oy,"./kartoffel.js":zy,"./krapfen.js":Gy,"./kronleuchter.js":$y,"./leberkaessemmel.js":jy,"./macbook.js":eS,"./mateflasche.js":sS,"./mozzarella.js":cS,"./paprika.js":dS,"./pausenuhr.js":_S,"./pommes.js":xS,"./punschkrapferl.js":SS,"./rabatt.js":CS,"./riesenpizza.js":NS,"./sachertorte.js":kS,"./scanner.js":VS,"./schnitzel.js":vy,"./schokoerdbeere.js":XS,"./sektglas.js":ZS,"./semmel.js":QS,"./spritzer.js":s2,"./tomate.js":l2,"./wecker.js":h2,"./wrap.js":M2,"./zitrone.js":w2}),ss={};for(const n of Object.values(hT))n&&n.meta&&typeof n.build=="function"&&(ss[n.meta.type]=n);const pT=Object.assign({"../items-hybrid/apfel.js":z2,"../items-hybrid/brezel.js":V2,"../items-hybrid/champignon.js":Y2,"../items-hybrid/chili.js":K2,"../items-hybrid/croissant.js":ew,"../items-hybrid/energydose.js":rw,"../items-hybrid/espresso.js":cw,"../items-hybrid/goldschnitzel.js":hw,"../items-hybrid/happyhour.js":gw,"../items-hybrid/icedlatte.js":xw,"../items-hybrid/kaesekrainer.js":Ew,"../items-hybrid/kartoffel.js":Cw,"../items-hybrid/krapfen.js":Uw,"../items-hybrid/kronleuchter.js":Fw,"../items-hybrid/leberkaessemmel.js":Gw,"../items-hybrid/macbook.js":$w,"../items-hybrid/mateflasche.js":Zw,"../items-hybrid/mozzarella.js":Qw,"../items-hybrid/paprika.js":iE,"../items-hybrid/pommes.js":oE,"../items-hybrid/punschkrapferl.js":uE,"../items-hybrid/rabatt.js":hE,"../items-hybrid/riesenpizza.js":vE,"../items-hybrid/sachertorte.js":SE,"../items-hybrid/scanner.js":TE,"../items-hybrid/schnitzel.js":CE,"../items-hybrid/schokoerdbeere.js":UE,"../items-hybrid/sektglas.js":zE,"../items-hybrid/semmel.js":VE,"../items-hybrid/spritzer.js":qE,"../items-hybrid/tomate.js":KE,"../items-hybrid/wecker.js":tT,"../items-hybrid/wrap.js":sT,"../items-hybrid/zitrone.js":lT}),Hi={};for(const n of Object.values(pT))n&&n.type&&typeof n.skin=="function"&&(Hi[n.type]=n);Object.keys(ss).sort();Object.keys(Hi).filter(n=>ss[n]).sort();function mT(n){return{type:n,label:n,kind:"food",radius:1,ellipsoid:[1,1,1],cap:{fill:qt.cream,rim:qt.goldDeep,pattern:"plain"},burst:"crumbs",burstColor:qt.gold,points:1,placeholder:!0}}const sh={};function rp(n,t=mr){if(!ss[n])return mT(n);const e=ss[n].meta;return t!=="hybrid"||!Hi[n]||!Hi[n].cap?e:sh[n]||(sh[n]={...e,cap:{...e.cap,...Hi[n].cap}})}const op=(()=>{try{return new URLSearchParams(location.search).get("compact")==="0"}catch{return!1}})(),rh=new Map;function gT(n,t){const e=n+"|"+t;let i=rh.get(e);if(i)return i;if(ss[n]?i=ss[n].build():(i=new te,i.add(Tt(new B(new lo(1,2),Lt(qt.gold))))),t==="hybrid"&&Hi[n])try{Hi[n].skin(i)}catch(s){console.warn(`hybrid skin ${n}: ${s.message}`)}if(!op)try{sp(i)}catch(s){console.warn(`compact ${n}: ${s.message}`)}return rh.set(e,i),i}function _T(n,t=mr){const e=gT(n,t).clone(!0);return e.userData.type=n,e.userData.meta=rp(n,t),e}const oh=new Map;function ap(n,t=mr){const e=ss[n];return!e||typeof e.buildSlice!="function"?null:()=>{const i=n+"|"+t;let s=oh.get(i);if(!s){s=e.buildSlice();const r=t==="hybrid"&&Hi[n]&&Hi[n].skinSlice;if(r)try{r(s)}catch(a){console.warn(`hybrid slice ${n}: ${a.message}`)}if(!op)try{sp(s)}catch(a){console.warn(`compact slice ${n}: ${a.message}`)}oh.set(i,s)}const o=s.clone(!0);return o.userData.shared=!0,o}}const vT=10,gu=new Map;function ro(n){const t=gu.get(n),e=t&&t.pop()||_T(n);return e.visible=!0,e}function Ss(n){if(!n)return;n.removeFromParent();for(let i=n.children.length-1;i>=0;i--){const s=n.children[i];s.userData.engineExtra&&(n.remove(s),s.userData.engineExtra==="crack"&&s.geometry&&s.geometry.dispose())}n.position.set(0,0,0),n.quaternion.identity(),n.scale.setScalar(1);const t=n.userData.type;if(!t)return;let e=gu.get(t);e||gu.set(t,e=[]),e.length<vT&&!e.includes(n)&&e.push(n)}function MT(n,t=2){const e=[];for(let i=0;i<t;i++)e.push(ro(n));for(const i of e)Ss(i)}const ni=256,ah=.95,lh=new Map,nc=new Map,xT=new an(1,48),da=document.createElement("canvas").getContext("2d");function ch(n,t){da.fillStyle="#000";try{da.fillStyle=n||t}catch{da.fillStyle=t}const e=da.fillStyle;return e[0]==="#"?e:t}function uh(n){const t=parseInt(n.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function gn(n,t,e){const i=uh(n),s=uh(t);return"#"+i.map((r,a)=>Math.round(r+(s[a]-r)*e)).map(r=>r.toString(16).padStart(2,"0")).join("")}function bT(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}const _u={meat(n,t,e,i,s,o){n.lineCap="round";for(let r=0;r<10;r++){const a=t-e+(r+.5)*(2*e/10);n.strokeStyle=r%3===0?gn(i,"#ffffff",.5):gn(i,s,.42),n.globalAlpha=.75,n.lineWidth=2+o()*3.5,n.beginPath(),n.moveTo(t-e,a+(o()-.5)*10),n.bezierCurveTo(t-e/3,a-14*o(),t+e/3,a+14*o(),t+e,a+(o()-.5)*10),n.stroke()}n.globalAlpha=.45,n.fillStyle="#ffffff",n.beginPath(),n.ellipse(t-e*.32,t-e*.38,e*.34,e*.11,-.55,0,Math.PI*2),n.fill()},citrus(n,t,e,i,s,o){n.fillStyle=gn(i,"#ffffff",.78),n.fillRect(0,0,ni,ni);const r=10,a=.07;for(let l=0;l<r;l++){const c=l/r*Math.PI*2+a,u=(l+1)/r*Math.PI*2-a;n.fillStyle=l%2?i:gn(i,s,.18),n.beginPath(),n.moveTo(t+Math.cos((c+u)/2)*e*.16,t+Math.sin((c+u)/2)*e*.16),n.arc(t,t,e*.9,c,u),n.closePath(),n.fill();const d=(c+u)/2;n.fillStyle="rgba(255,255,255,0.7)",n.beginPath(),n.ellipse(t+Math.cos(d)*e*.62,t+Math.sin(d)*e*.62,e*.09,e*.035,d,0,Math.PI*2),n.fill()}n.fillStyle=gn(i,"#ffffff",.85),n.beginPath(),n.arc(t,t,e*.13,0,Math.PI*2),n.fill()},crumb(n,t,e,i,s,o){for(let r=0;r<46;r++){const a=o()*Math.PI*2,l=Math.sqrt(o())*e;n.fillStyle=gn(i,s,.35+o()*.2),n.globalAlpha=.85,n.beginPath(),n.ellipse(t+Math.cos(a)*l,t+Math.sin(a)*l,2+o()*6,1.5+o()*4,o()*3,0,Math.PI*2),n.fill()}for(let r=0;r<70;r++){const a=o()*Math.PI*2,l=Math.sqrt(o())*e;n.fillStyle=o()<.5?gn(s,vn,.25):"#ffffff",n.globalAlpha=.7,n.beginPath(),n.arc(t+Math.cos(a)*l,t+Math.sin(a)*l,1+o()*1.8,0,Math.PI*2),n.fill()}},liquid(n,t,e,i,s,o){n.fillStyle=gn(i,vn,.12),n.beginPath(),n.arc(t+e*.12,t+e*.12,e*.95,0,Math.PI*2),n.fill(),n.fillStyle=i,n.beginPath(),n.arc(t-e*.05,t-e*.05,e*.82,0,Math.PI*2),n.fill(),n.globalAlpha=.6,n.fillStyle="#ffffff",n.beginPath(),n.ellipse(t-e*.3,t-e*.36,e*.42,e*.14,-.7,0,Math.PI*2),n.fill(),n.globalAlpha=.8,n.strokeStyle="#ffffff",n.lineWidth=2.5;for(let r=0;r<6;r++){const a=o()*Math.PI*2,l=.25*e+o()*.55*e;n.beginPath(),n.arc(t+Math.cos(a)*l,t+Math.sin(a)*l,3+o()*5,0,Math.PI*2),n.stroke()}},cream(n,t,e,i,s){const o=(r,a,l)=>{n.strokeStyle=r,n.lineWidth=a,n.lineCap="round",n.beginPath();for(let c=0;c<=Math.PI*4.2;c+=.08){const u=e*.88*(1-c/(Math.PI*4.6)),d=t+l+Math.cos(c)*u,p=t+l+Math.sin(c)*u;c===0?n.moveTo(d,p):n.lineTo(d,p)}n.stroke()};o(gn(i,s,.45),5,3),o(gn(i,"#ffffff",.65),7,0)},seeds(n,t,e,i,s,o){n.fillStyle=gn(i,"#ffffff",.38),n.beginPath(),n.arc(t,t,e*.36,0,Math.PI*2),n.fill();const r=9,a=gn(s,vn,.55);for(let l=0;l<r;l++){const c=l/r*Math.PI*2+o()*.2,u=t+Math.cos(c)*e*.56,d=t+Math.sin(c)*e*.56;n.fillStyle=a,n.beginPath(),n.ellipse(u,d,e*.1,e*.055,c,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.75)",n.beginPath(),n.arc(u-Math.cos(c)*2-2,d-Math.sin(c)*2-2,2.2,0,Math.PI*2),n.fill()}},layers(n,t,e,i,s){const o=[i,gn(i,s,.7),gn(i,vn,.3),gn(i,s,.7)],r=7,a=2*e/r;for(let l=0;l<r;l++)n.fillStyle=o[l%o.length],n.fillRect(0,t-e+l*a,ni,a+1),n.fillStyle="rgba(23,18,14,0.55)",n.fillRect(0,t-e+l*a-1.5,ni,3)},plain(n,t,e,i,s){n.fillStyle=gn(i,s,.3);const o=14;for(let r=0;r<ni;r+=o)for(let a=r/o%2*o*.5;a<ni;a+=o){const l=Math.hypot(a-t,r-t)/e;n.beginPath(),n.arc(a,r,1+3.5*l*l,0,Math.PI*2),n.fill()}n.globalAlpha=.45,n.fillStyle="#ffffff",n.beginPath(),n.ellipse(t-e*.3,t-e*.35,e*.3,e*.1,-.6,0,Math.PI*2),n.fill()}};function yT(n,t,e,i){const s=ni/2,o=ni/2,r=o*.7,a=Oe(bT(t+e+i));n.clearRect(0,0,ni,ni),n.fillStyle=vn,n.beginPath(),n.arc(s,s,o,0,Math.PI*2),n.fill(),n.fillStyle=i,n.beginPath(),n.arc(s,s,o*.9,0,Math.PI*2),n.fill(),n.fillStyle=gn(i,"#ffffff",.35),n.beginPath(),n.arc(s,s,o*.86,Math.PI*.95,Math.PI*1.55),n.arc(s,s,o*.78,Math.PI*1.55,Math.PI*.95,!0),n.fill(),n.fillStyle=e,n.beginPath(),n.arc(s,s,r,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(s,s,r,0,Math.PI*2),n.clip(),(_u[t]||_u.plain)(n,s,r,e,i,a),n.restore(),n.globalAlpha=1,n.strokeStyle=vn,n.lineWidth=3,n.beginPath(),n.arc(s,s,r,0,Math.PI*2),n.stroke()}function lp(n={}){const t=_u[n.pattern]?n.pattern:"plain",e=ch(n.fill,"#fbe9c6"),i=ch(n.rim,"#e08a12"),s=`${t}|${e}|${i}|${n.image||""}|${n.image&&n.tint||""}`;let o=nc.get(s);if(o)return o;if(n.image){const a=tp(n.image,{disc:!0}),l=lp({...n,image:null});return o=new Cn({map:l.map,toneMapped:!1}),L2(a,c=>{o.map=c.tex,n.tint&&o.color.set(n.tint),o.needsUpdate=!0}),nc.set(s,o),o}let r=lh.get(s);if(!r){const a=document.createElement("canvas");a.width=a.height=ni,yT(a.getContext("2d"),t,e,i),r=new dr(a),r.colorSpace=nn,r.anisotropy=4,lh.set(s,r)}return o=new Cn({map:r,toneMapped:!1}),nc.set(s,o),o}const ha=new L;function ST(n,t){const e=[1/(n[0]*n[0]),1/(n[1]*n[1]),1/(n[2]*n[2])];ha.set(1,0,0),Math.abs(t.x)>.9&&ha.set(0,1,0);const i=ha.clone().addScaledVector(t,-t.dot(ha)).normalize(),s=new L().crossVectors(t,i),o=i.x*i.x*e[0]+i.y*i.y*e[1]+i.z*i.z*e[2],r=s.x*s.x*e[0]+s.y*s.y*e[1]+s.z*s.z*e[2],a=i.x*s.x*e[0]+i.y*s.y*e[1]+i.z*s.z*e[2],l=(o+r)/2,c=Math.sqrt(((o-r)/2)**2+a*a),u=l+c,d=Math.max(1e-9,l-c);let p,f;Math.abs(a)>1e-9?(p=u-r,f=a):o>=r?(p=1,f=0):(p=0,f=1);const g=Math.hypot(p,f);p/=g,f/=g;const v=i.clone().multiplyScalar(p).addScaledVector(s,f),m=i.clone().multiplyScalar(-f).addScaledVector(s,p);return{r1:1/Math.sqrt(u),r2:1/Math.sqrt(d),e1:v,e2:m}}const fh=new De,pa=new L,wT=new L;function ET(n,t){const e=Array.isArray(n.ellipsoid)&&n.ellipsoid.length===3?n.ellipsoid:[1,1,1],i=t.normal,s=ST(e,i);pa.copy(i).negate(),wT.crossVectors(s.e1,s.e2).dot(pa)<0&&s.e2.negate();const o=new B(xT,lp(n.cap));return fh.makeBasis(s.e1,s.e2,pa),o.quaternion.setFromRotationMatrix(fh),o.scale.set(s.r1*ah,s.r2*ah,1),o.position.copy(i).multiplyScalar(-t.constant).addScaledVector(pa,.004),o.userData.engineExtra="cap",o.userData.noOutline=!0,o}const TT=new De,vu=new Map;function AT(n,t){const e=vu.get(n),i=e&&e.pop()||gx(n,t);return i.clippingPlanes=t,i.userData.clipSource=n,i}function RT(n){const t=n.userData.clipSource;if(n.clippingPlanes=null,!t){n.dispose();return}let e=vu.get(t);e||vu.set(t,e=[]),e.length<12?e.push(n):n.dispose()}function PT(n,t){const e=new Map,i=s=>{if(!s)return s;let o=e.get(s);return o||(o=AT(s,t),e.set(s,o)),o};return n.traverse(s=>{if(s.isSprite){s.visible&&(s.visible=!1,s.userData.hiddenByCut=!0);return}!s.material||s.userData.engineExtra||s.userData.origMat||(s.userData.origMat=s.material,s.material=Array.isArray(s.material)?s.material.map(i):i(s.material))}),[...e.values()]}function CT(n,t){n.traverse(e=>{e.userData.origMat&&(e.material=e.userData.origMat,delete e.userData.origMat),e.userData.hiddenByCut&&(e.visible=!0,delete e.userData.hiddenByCut)});for(const e of t)RT(e)}function dh(n){let t=null;try{t=n.clone(!0)}catch{t=null}return t||(t=ro(n.userData.type),t.position.copy(n.position),t.quaternion.copy(n.quaternion),t.scale.copy(n.scale)),t}function cp(n,t,e,i){n.updateMatrixWorld(!0);const s=e.map(r=>r.clone().applyMatrix4(n.matrixWorld)),o=PT(n,s);return i&&n.add(ET(t,e[0])),{obj:n,meta:t,type:n.userData.type,planes:s,local:e,mats:o,vel:new L,wAxis:new L(0,0,1),wRate:0}}function up(n,t,e){n.updateMatrixWorld(!0);const s=new ei().setFromNormalAndCoplanarPoint(e,n.position).applyMatrix4(TT.copy(n.matrixWorld).invert());return cp(n,t,[s],!0)}function LT(n,t,e,i){const s=t.ellipsoid||[1,1,1];let o=0;for(let f=1;f<3;f++)s[f]<s[o]&&(o=f);const r=[new L(1,0,0),new L(0,1,0),new L(0,0,1)],a=r[(o+1)%3],l=r[(o+2)%3],c=a.clone().multiplyScalar(-Math.sin(e)).addScaledVector(l,Math.cos(e)),u=a.clone().multiplyScalar(Math.sin(i)).addScaledVector(l,-Math.cos(i)),d=cp(n,t,[new ei(c,0),new ei(u,0)],!1),p=(e+i)/2;return d.outLocal=a.clone().multiplyScalar(Math.cos(p)).addScaledVector(l,Math.sin(p)),d}function IT(n){const t=n.obj.matrixWorld;for(let e=0;e<n.planes.length;e++)n.planes[e].copy(n.local[e]).applyMatrix4(t)}function Mu(n){if(n.built){if(n.obj.removeFromParent(),n.obj.userData.shared)return;n.obj.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>e.dispose())});return}CT(n.obj,n.mats),n.mats.length=0,Ss(n.obj)}let Ki=Math.random;const Jt={seed(n){Ki=n==null||!Number.isFinite(+n)?Math.random:Oe(+n)},next(){return Ki()},f(n=0,t=1){return n+(t-n)*Ki()},i(n,t){return Math.min(t,Math.floor(n+(t-n+1)*Ki()))},pick(n){return n[Math.floor(Ki()*n.length)%n.length]},sign(){return Ki()<.5?-1:1},chance(n){return Ki()<n},weighted(n){let t=0;for(const i in n)t+=Math.max(0,n[i]);let e=Ki()*t;for(const i in n)if(e-=Math.max(0,n[i]),e<=0)return i;return Object.keys(n)[0]}};function ja(n,t,e,i,s,o){const r=s-e,a=o-i,l=r*r+a*a;let c=l>1e-9?((n-e)*r+(t-i)*a)/l:0;c=c<0?0:c>1?1:c;const u=e+c*r-n,d=i+c*a-t;return Math.sqrt(u*u+d*d)}const hn=(n,t,e)=>n<t?t:n>e?e:n,fp=22,DT=3.5,NT=1.2,hh=[4.2,6.2],UT=.32,ph=new as,mh=new is,gh=new L,Lr=new L,ic=new L;function sc(n,t,e){e&&(ph.setFromAxisAngle(t,e),n.quaternion.premultiply(ph))}function rc(n){return n.set(Jt.f(-1,1)*.75,Jt.f(-1,1)*.75,Jt.f(-1,1)),n.lengthSq()<1e-4&&n.set(0,0,1),n.normalize()}function OT(n,t){const e=[],i=[],s=[],o={items:e,pieces:i,pairs:s,gravity:fp,onFall:null};function r(_,x,y,w,b,M,S={}){const R=ro(_),A=R.userData.meta||{},I=x==="boss"&&A.placeholder?2.6:1;R.scale.setScalar(I),R.position.set(y,w,S.z??(x==="boss"?1.5:Jt.f(.2,2.6))),mh.set(Jt.f(-.45,.45),Jt.f(-.6,.6),Jt.f(-Math.PI,Math.PI)),R.quaternion.setFromEuler(mh),n.add(R);const z={obj:R,type:_,meta:A,role:x,scale:I,r:(A.radius||1)*I,vel:new L(b,M,0),wAxis:rc(new L),wRate:Jt.f(1.3,2.9)*Jt.sign(),alive:!0,pair:null,waltz:null,update:null,noStrike:!1,age:0};return e.push(z),z}function a(_){const x=_.pair;if(x&&(_.pair=null,x.m=x.m.filter(y=>y!==_),x.m.length===1&&(x.m[0].pair=null),x.m.length<=1)){const y=s.indexOf(x);y>=0&&s.splice(y,1)}}function l(_){const x=e.indexOf(_);x>=0&&e.splice(x,1),a(_),_.alive=!1}function c(_,x,y,w,b,M,S,R){const A=r(_,"food",y,w,b,M),I=r(x,"food",y,w,b,M),z={c:new L(y,w,1.3),v:new L(b,M,0),ang:Jt.f(0,Math.PI*2),R:S,omega:R,m:[A,I],id:Math.random()};return A.pair=I.pair=z,A.waltz=I.waltz=z,z.cuts=[],s.push(z),u(z),z}function u(_){for(let x=0;x<_.m.length;x++){const y=_.m[x],w=_.ang+x*Math.PI;y.obj.position.set(_.c.x+Math.cos(w)*_.R,_.c.y+Math.sin(w)*_.R,1+x),y.vel.set(_.v.x-Math.sin(w)*_.R*_.omega,_.v.y+Math.cos(w)*_.R*_.omega,0)}}function d(_){const x=o.gravity,y=-t.h/2;for(const w of s)w.v.y-=x*_,w.c.addScaledVector(w.v,_),w.ang+=w.omega*_,u(w);for(let w=e.length-1;w>=0;w--){const b=e[w],M=b.obj;if(b.age+=_,b.update){b.update(b,_);continue}if(b.pair||(b.vel.y-=x*_,M.position.x+=b.vel.x*_,M.position.y+=b.vel.y*_),sc(M,b.wAxis,b.wRate*_),(b.pair?b.pair.v.y:b.vel.y)<0&&M.position.y<y-b.r-.4){const R=M.position.x;l(b),Ss(M),o.onFall&&o.onFall(b,R)}}for(let w=i.length-1;w>=0;w--){const b=i[w],M=b.obj;b.vel.y-=x*_,M.position.addScaledVector(b.vel,_),sc(M,b.wAxis,b.wRate*_),(M.position.y<y-4.5||Math.abs(M.position.x)>t.w/2+6)&&(i.splice(w,1),Mu(b))}}function p(_,x,y){l(_);const w=Math.hypot(x,y)||1;Lr.set(x/w,y/w,0),ic.set(-Lr.y,Lr.x,0);const b=_.obj,M=dh(b);n.add(M);const S=[];for(const[R,A]of[[b,1],[M,-1]]){const I=up(R,_.meta,gh.copy(ic).multiplyScalar(A));I.vel.copy(_.vel).addScaledVector(ic,A*DT),I.vel.y+=NT,I.vel.z=0;const z=-A*Jt.f(hh[0],hh[1]);I.wAxis.copy(Lr).multiplyScalar(z).addScaledVector(_.wAxis,_.wRate*.25).add(gh.set(0,0,Jt.f(-1,1)*1.2)),I.wRate=I.wAxis.length(),I.wAxis.normalize(),sc(R,Lr,-A*UT),i.push(I),S.push(I)}return S}function f(_,x=8,y=null){if(y)try{return g(_,x,y)}catch{}l(_);const w=[_.obj];for(let M=1;M<x;M++){const S=dh(_.obj);n.add(S),w.push(S)}const b=[];for(let M=0;M<x;M++){const S=M/x*Math.PI*2,R=(M+1)/x*Math.PI*2,A=LT(w[M],_.meta,S,R),I=A.outLocal.clone().applyQuaternion(w[M].quaternion);I.z=0,I.normalize(),A.vel.copy(I).multiplyScalar(Jt.f(5,8.5)),A.vel.y+=Jt.f(4,7),rc(A.wAxis),A.wRate=Jt.f(3,6)*Jt.sign(),i.push(A),b.push(A)}return b}function g(_,x,y){const w=[];for(let N=0;N<x;N++)w.push(y());l(_);const b=_.obj.position.clone(),M=_.obj.quaternion.clone(),S=_.obj.scale.x,R=_.meta&&_.meta.ellipsoid||[3,3,.3];Ss(_.obj);const A=[],I=new as,z=new L(0,0,1);for(let N=0;N<x;N++){const X=(N+.5)/x*Math.PI*2,q=w[N];q.scale.setScalar(S),q.quaternion.copy(M).multiply(I.setFromAxisAngle(z,X));const tt=new L(Math.cos(X),Math.sin(X),0).applyQuaternion(M);q.position.copy(b).addScaledVector(tt,R[0]*.5*S),n.add(q),tt.z=0,tt.normalize();const Q={obj:q,meta:_.meta,type:_.type+":slice",planes:[],local:[],mats:[],built:!0,vel:tt.multiplyScalar(Jt.f(5,8.5)),wAxis:rc(new L),wRate:Jt.f(3,6)*Jt.sign()};Q.vel.y+=Jt.f(4,7),i.push(Q),A.push(Q)}return A}function v(){for(const _ of i)IT(_)}function m(){for(const _ of e.splice(0))_.alive=!1,Ss(_.obj);for(const _ of i.splice(0))Mu(_);s.length=0}function h(_){let x=0;for(const y of e)y.role===_&&x++;return x}return Object.assign(o,{spawn:r,spawnWaltz:c,step:d,cut:p,shatter:f,remove:l,syncPlanes:v,clear:m,count:h,release:Ss}),o}const kT=1.7,FT=12,oc=1.5;function zT(n,t){const e={level:null,running:!1,mode:"waves",wave:0,timer:0,powerTimer:0,queue:[],frenzy:0,frenzyTick:0,frenzySide:1,bossTick:0,elapsed:0,pace:1,gapMul:1,onThrow:null,hold:!1,blocked:new Set},i=m=>e.blocked.size?m.filter(h=>!e.blocked.has(h)):m,s=()=>e.level.spawn,o=()=>Math.min(t.w,FT)/2;function r(m){e.pace=m,n.gravity=fp*m*m}function a(m,h,_,x,y,w){const b=n.gravity,M=Math.sqrt(2*b*Math.max(.6,y-x)),S=-t.h/2-2,R=(M+Math.sqrt(M*M+2*b*Math.max(0,x-S)))/b,A=n.spawn(m,h,_,x,(w-_)/R,M);return e.onThrow&&e.onThrow(A),A}function l(m,h){m<=0?h():e.queue.push({t:m,f:h})}function c(m,h,_={}){const x=o()-oc,y=_.x0??Jt.f(-x,x),w=_.xEnd??hn(y+Jt.f(-2.4,2.4),-x,x),b=s().peak||[.5,6],M=_.peak??Jt.f(b[0],b[1]);return a(m,h,y,-t.h/2-kT,M,w)}function u(m,h,_){const x=o(),y=_*(x+1),w=Jt.f(-6.5,-3.8),b=-_*Jt.f(.2,x-1.2);return a(m,h,y,w,Jt.f(1.5,5),b)}const d=()=>Jt.pick(e.level.foods);function p(){const m=e.level,h=s();return!m.hazards||!i(m.hazards).length||e.frenzy>0||e.hold||e.wave<h.hazardFromWave||n.count("hazard")>=h.maxHazards?!1:Jt.chance(h.hazardChance)}function f(){const m=s();e.wave=e.hold?1:e.wave+1;const h={...m.weights};(e.level.number<4||e.blocked.has("stream"))&&delete h.stream,e.blocked.has("waltz")&&delete h.waltz;const _=e.hold?"single":Jt.weighted(h),x=o()-oc;let y=0;switch(_){case"pair":{c(d(),"food",{x0:Jt.f(-x,-.4)}),l(.12,()=>c(d(),"food",{x0:Jt.f(.4,x)})),y=.2;break}case"fan":{const w=Jt.i(3,m.fanMax||3),b=Jt.f(-.8,.8);for(let M=0;M<w;M++){const S=-x+2*x*(M/(w-1));l(M*.07,()=>c(d(),"food",{x0:b+(M-(w-1)/2)*.35,xEnd:S,peak:Jt.f(2.2,5.6)}))}y=w*.12;break}case"stream":y=g();break;case"waltz":y=v();break;default:c(d(),"food")}return p()&&l(.15+Jt.f(0,.25),()=>c(Jt.pick(i(e.level.hazards)),"hazard")),y}function g(){const m=Jt.sign(),h=Jt.i(4,6);for(let _=0;_<h;_++)l(_*.18,()=>u(d(),"food",m));return h*.2}function v(){const m=o()-oc,h=Math.max(.3,m-1),_=Jt.f(-h,h),x=Jt.f(-h,h),y=n.gravity,w=-t.h/2-2.2,b=Jt.f(2.2,4.8),M=Math.sqrt(2*y*(b-w)),S=(M+Math.sqrt(M*M+2*y*2))/y;let R=d(),A=d();if(e.level.foods.length>1)for(;A===R;)A=d();const I=n.spawnWaltz(R,A,_,w,(x-_)/S,M,1.15,Jt.sign()*Jt.f(3,4));return e.onThrow&&(e.onThrow(I.m[0]),e.onThrow(I.m[1])),.6}return e.introduce=m=>{e.blocked.delete(m.type),e.queue.length=0,e.timer=Math.max(e.timer,1.9),m.type==="stream"?g():m.type==="waltz"?v():c(m.type,m.kind,{x0:Jt.f(-1,1),xEnd:Jt.f(-.6,.6),peak:3.6})},e.start=m=>{e.level=m,e.running=!0,e.mode="waves",e.wave=0,e.timer=.7,e.powerTimer=Jt.f(m.spawn.powerEvery[0],m.spawn.powerEvery[1]),e.queue.length=0,e.frenzy=0,e.elapsed=0,e.gapMul=1,e.hold=!1,r(m.spawn.pace)},e.setStation=m=>{e.level=m,e.mode="waves",e.timer=Math.max(e.timer,.7),m.powers&&m.powers.length&&(e.powerTimer=Math.min(e.powerTimer,Jt.f(5,9)))},e.throwGold=()=>{const m=c("goldschnitzel","food",{peak:Jt.f(3.6,5.6)});return m.noStrike=!0,m.gold=!0,m},e.stop=()=>{e.running=!1,e.queue.length=0,e.frenzy=0},e.startFrenzy=m=>{e.frenzy=m,e.frenzyTick=0},e.bossMode=()=>{e.mode="boss",e.bossTick=3.5,e.queue.length=0},e.step=m=>{if(!e.running||!e.level)return;const h=s();e.elapsed+=m,h.ramp&&(r(Math.min(h.ramp.paceMax,h.pace+h.ramp.pace*e.elapsed)),e.gapMul=Math.max(h.ramp.gapMin,1/(1+h.ramp.gap*e.elapsed)));for(let y=e.queue.length-1;y>=0;y--){const w=e.queue[y];w.t-=m,w.t<=0&&(e.queue.splice(y,1),w.f())}if(e.frenzy>0){e.frenzy-=m,e.frenzyTick-=m,e.frenzyTick<=0&&(e.frenzyTick=.16,e.frenzySide=-e.frenzySide,u(d(),"food",e.frenzySide)),e.frenzy<=0&&(e.timer=1);return}if(e.mode==="boss"){if(e.bossTick-=m,e.bossTick<=0){e.bossTick=Jt.f(2.4,3.4);const y=c(d(),"food",{peak:Jt.f(-1,2)});y.noStrike=!0}return}const _=i(e.level.powers);if(_.length&&(e.powerTimer-=m,e.powerTimer<=0&&(e.powerTimer=Jt.f(h.powerEvery[0],h.powerEvery[1]),c(Jt.pick(_),"power",{peak:Jt.f(2.5,5)}))),e.timer-=m,e.timer>0)return;if(n.count("food")>=h.maxOnScreen){e.timer=.25;return}const x=f();e.timer=(Jt.f(h.gap[0],h.gap[1])+x)*e.gapMul},e}const BT=9,_h=.25,HT=.2,GT=[null,null,"GENÜGEND!","BEFRIEDIGEND!","GUT!","SEHR GUT!",`MIT
AUSZEICHNUNG!`],ac=n=>Math.pow(2,Math.min(7,Math.max(0,n-1))/12),lc=[10,20,30,50,75,100],VT={10:"LÄUFT!",20:"STABIL!",30:"STREBER!",50:"VORZUG!",75:"LEGENDE!",100:"LEGENDE!"},WT=.5,$T=1.8,XT=[9,17],qT=[38,60],YT=.65,ZT=new Cn({color:vn,side:tn,toneMapped:!1});function jT({world:n,stage:t,fx:e,audio:i,buzz:s=()=>{}}){const o=zT(n,t),r={level:null,phase:"idle",score:0,strikes:0,cut:0,missed:0,bestCombo:0,clock:0,timeMul:1,boss:null,bossHits:0,onEnd:null,dirty:!0,rabattUntil:0,espressoUntil:0,happyUntil:0,finishAt:0,endAt:0,waitAt:0,station:null,stations:0,stationAt:0,nextStationAt:0,specials:0,happyAt:0,bossAt:0,bossNeed:8,bossVisit:!1,stationPct:-1,onStation:null,streak:0,bestStreak:0,goldAt:0,golds:0,beatAt:0,tickS:-1,powerOn:"",best:0,recordTold:!1,onRecord:null,onThrow:null,practice:0,learning:!1,known:null,introAt:0,onNew:null},a={streak:0,bestStreak:0,goldAt:0,golds:0,beatAt:0,tickS:-1,powerOn:"",recordTold:!1},l=[];let c=null,u={id:-1,foods:0},d=-9,p=-9,f=0,g=0;const v=(O,U=0,$=1)=>i.play("note",{step:O,delay:U,volume:$});o.onThrow=O=>{if(O.role==="food"&&!O.gold&&r.practice>0&&(r.practice--,O.free=!0),r.onThrow&&r.onThrow(O),O.role==="hazard"){i.play("alarm");return}if(f=r.clock-p<.3?f+1:0,p=r.clock,O.type==="goldschnitzel"){i.play("gold",{volume:.55,pitch:.89});return}i.play("throw",{pitch:Math.pow(2,Math.min(9,f*1.5)/12)*(O.role==="power"?1.33:1),volume:f>5?.6:1})};let m=[];const h={id:0,active:!1,foods:0,lastFast:-9,sx:0,sy:0,angle:0,dx:1,dy:0};r.swipe=h,r.spawner=o,r.begin=O=>{if(n.clear(),o.stop(),Object.assign(r,{level:O,phase:"ready",score:0,strikes:0,cut:0,missed:0,bestCombo:0,timeMul:1,boss:null,bossHits:0,rabattUntil:0,espressoUntil:0,happyUntil:0,finishAt:0,endAt:0,dirty:!0,station:null,stations:0,stationAt:0,nextStationAt:0,specials:0,happyAt:0,bossAt:0,bossNeed:O.bossHits||8,bossVisit:!1,stationPct:-1,...a}),m=[],r.practice=O.practice||0,o.blocked.clear(),O.endless&&r.known)for(const U of ir)r.known.has(U.type)||o.blocked.add(U.type);l.length=0,c=null,d=p=-9,i.setDull(0),O.endless&&O.tour&&(r.station=Md(O.tour.first),r.stations=1),h.active=!1,h.foods=0},r.go=()=>{r.phase==="ready"&&(r.phase="play",o.start(r.station||r.level),o.hold=!!r.level.practice,r.introAt=r.clock+3,r.goldAt=r.level.endless||Math.random()<YT?r.clock+_(XT):0,r.dirty=!0,r.station&&(r.stationAt=r.clock,r.nextStationAt=r.clock+r.level.tour.seconds,r.onStation&&r.onStation(r.station,{n:1,bonus:0,special:null,first:!0})))},r.stop=()=>{o.stop(),r.phase="idle"},r.isLive=()=>r.phase==="play"||r.phase==="finishing"||r.phase==="boss-wait"||r.phase==="boss";const _=([O,U])=>O+Math.random()*(U-O),x=()=>r.level&&r.level.goal==="boss",y=()=>x()?r.level.bossAfter:r.level.goal,w=()=>r.clock<r.rabattUntil?2:1;function b(O){return r.score+=O*w(),r.dirty=!0,r.best>0&&!r.recordTold&&r.level&&r.level.endless&&r.score>r.best&&(r.recordTold=!0,i.play("record",{volume:.9}),i.duck(.6,1600),e.confetti(.8),s([20,40,20,40,60]),r.onRecord&&r.onRecord(r.score)),O*w()}const M=(O,U=1.6)=>hn(O,-t.w/2+U,t.w/2-U);function S(){r.streak>=lc[0]&&(v(3,.08,.5),v(1,.2,.5)),r.streak=0}function R(O,U,$){r.streak++,r.streak>r.bestStreak&&(r.bestStreak=r.streak);const K=lc.indexOf(r.streak);if(K<0&&(r.streak<=100||r.streak%50))return;const xt=K<0?lc.length-1:K;$||(c={text:VT[r.streak]||"LEGENDE!",x:M(O,2),y:hn(U+2.3,-3,3.9),lv:xt});for(let V=0;V<3+Math.min(2,xt);V++)v(3+xt+V,.06+V*.075,.9);xt>=2&&e.sparkleShower(M(O),U,.5+xt*.2),s([12,30,20])}function A(O,U,$){!r.isLive()||r.phase==="boss"||(r.strikes++,r.dirty=!0,S(),s($==="miss"?30:70),r.beatAt=r.clock+.9,$==="miss"&&(e.word("X",hn(O,-t.w/2+.8,t.w/2-.8),-t.h/2+1.2,{size:.9,color:qt.red,life:.7}),i.play("miss")),r.strikes>=3&&I())}function I(){r.phase==="lost"||r.phase==="won"||(r.phase="lost",o.stop(),e.flash(qt.red,.4,220),e.shake(.6),i.setDull(0),s([60,40,90]),i.play("gameover"),i.duck(.85,2200),r.endAt=r.clock+.75)}function z(){if(r.phase==="lost"||r.phase==="won")return;r.phase="won",o.stop(),i.setDull(0),i.play("levelup"),i.duck(.75,1800),e.sparkleShower(0,3,1.2);const O=r.strikes===0,U=r.level&&r.level.number===6;e.confetti(U?2:O?1.4:.8),(U||x())&&e.fireworks(U?5:3),(O||U)&&i.play("cheer",{delay:.25,volume:U?1.15:.9}),s(O?[20,40,20,40,60]:[20,40,40]),r.endAt=r.clock+(U?2.1:x()?1.6:1.15)}n.onFall=(O,U)=>{if(!(O.role!=="food"||O.noStrike)&&!(r.phase!=="play"&&r.phase!=="boss-wait")){if(O.free||r.level.practice&&!r.cut){e.word("NUR ÜBUNG",hn(U,-t.w/2+1.7,t.w/2-1.7),-t.h/2+2.6,{size:.6,color:"#ffffff",burst:!1,life:.9}),v(0,0,.5);return}if(r.missed++,r.learning&&r.strikes>=2){S(),e.word("GLÜCK GEHABT!",hn(U,-t.w/2+2.2,t.w/2-2.2),-t.h/2+2.6,{size:.6,color:"#ffffff",burst:!1,life:.9}),v(0,0,.5);return}A(U,0,"miss")}};function N(O,U,$,K=!1){const xt=O.obj.position,V=xt.x,J=xt.y,Mt=(O.pair?O.pair.v.y:O.vel.y)<0,Ct=Math.atan2($,U),Rt=O.meta||{};if(n.cut(O,U,$),O.role==="hazard"){if(K){e.burst(Rt.burst||"sparks",V,J,Rt.burstColor||qt.red,Ct,.8);return}e.hitStop(150),e.flash(qt.red,.55,170),e.shake(.9),e.starburst(V,J,1.4,qt.red),e.burst(Rt.burst||"sparks",V,J,Rt.burstColor||qt.red,Ct,1.2),e.word("AUTSCH!",V,J+1.3,{size:1.5,color:qt.red,tilt:Jt.f(-.2,.2),life:.9}),i.play("hazard"),A(V,J,"hazard");return}if(O.role==="power"){q(O.type,V,J,Ct);return}r.cut++,o.hold=!1,h.foods++,h.sx+=V,h.sy+=J,O.gold&&X(V,J);const Vt=b(Rt.points||1);if(R(V,J,K),e.splat(V,J,Rt.burstColor||qt.gold,.9+(O.r||1)*.2),e.burst(Rt.burst||"crumbs",V,J,Rt.burstColor||qt.gold,Ct,1,K?0:h.foods),!K){e.hitStop(Jt.f(60,90)),e.shake(.16+Math.min(.2,h.foods*.04));const Nt=ac(h.foods);i.play("slice",{pitch:Nt,chain:h.foods}),i.play("cut-"+(pb[O.type]||"juicy"),{pitch:Nt}),s(9);const zt=r.level&&!r.level.endless&&r.phase==="play"?y()-r.cut:99;zt>=0&&zt<5?v(8-zt,.02,.9):h.foods>=2&&v(1+h.foods,.02,.75),Mt&&!O.noStrike&&J<-t.h/2+$T&&r.phase==="play"&&r.clock-d>3&&(d=r.clock,e.word("GERADE NOCH!",M(V,2.2),J+1.9,{size:.85,color:"#ffffff",burst:!1,life:.8}),v(4,.1,.8),v(6,.19,.8))}e.word("+"+Vt,V+.4,J+.9,{size:.65,color:Vt>1?qt.gold:"#ffffff",life:.7}),!K&&h.foods===1&&Jt.chance(HT)&&e.word(Jt.pick(I0),hn(V,-t.w/2+1.6,t.w/2-1.6),J+1.9,{size:1.15,color:qt.gold,tilt:Jt.f(-.25,.25),life:.8});const F=O.waltz;if(F&&(F.cuts.push(h.id),F.cuts.length===2&&F.cuts[0]===F.cuts[1])){const Nt=b(3);e.word("WALZER!",hn(V,-t.w/2+1.8,t.w/2-1.8),J+2.2,{size:1.4,color:qt.gold,tilt:-.12,life:1}),e.word("+"+Nt,V,J+1.2,{size:.8,color:qt.gold}),e.starburst(V,J,1.1,qt.gold),i.play("combo",{pitch:1.2})}r.dirty=!0}function X(O,U){r.golds++,i.play("gold",{pitch:1.12});for(let $=0;$<4;$++)v(4+$,.05+$*.07,.8);i.duck(.4,700),e.flash(qt.gold,.35,160),e.starburst(O,U,1.7,qt.gold),e.sparkleShower(O,U,1.6),e.word("GOLD!",M(O,1.8),U+2.1,{size:1.3,color:qt.gold,tilt:-.12,life:.95,burst:!1}),s([12,30,25])}function q(O,U,$,K){const xt=ur[O];i.play("power");for(let V=0;V<4;V++)v(2+V*2,.04+V*.06,.85);i.duck(.4,600),s([15,25,25]),e.hitStop(90),e.flash(qt.gold,.35,140),e.starburst(U,$,1.5,qt.gold),e.burst("sparks",U,$,qt.gold,K,1.4),e.shake(.3),e.word(xt?xt.word:O.toUpperCase()+"!",hn(U,-t.w/2+2.2,t.w/2-2.2),$+1.6,{size:1.3,color:qt.gold,tilt:Jt.f(-.15,.15),life:1.1}),O==="rabatt"?r.rabattUntil=r.clock+xt.seconds:O==="espresso"?r.espressoUntil=r.clock+xt.seconds:O==="happyhour"?(r.happyUntil=r.clock+xt.seconds,r.phase==="play"&&o.startFrenzy(xt.seconds)):O==="feuerwerk"&&tt(),r.dirty=!0}function tt(){e.speedLines(0,1.5),e.flash("#ffffff",.5,200),e.sparkleShower&&e.sparkleShower(0,2,1.5);let O=0;for(const U of n.items.slice()){if(U.role==="boss"||!U.alive)continue;const $=U.obj.position;if($.y<-t.h/2-.5||Math.abs($.x)>t.w/2+.5)continue;const K=Jt.f(0,Math.PI*2);U.role==="food"&&O++,e.starburst($.x,$.y,.9,Jt.pick([qt.gold,qt.red,qt.blueLight,"#ffffff"])),N(U,Math.cos(K),Math.sin(K),!0)}O&&i.play("combo",{n:Math.min(6,O+1)});for(let U=0;U<Math.min(8,O);U++)v(1+U,.05+U*.07,.7);e.confetti(.5)}function Q(){h.id++,h.active=!0,h.foods=0,h.sx=h.sy=0}function _t(){if(!h.active)return;h.active=!1;const O=h.foods;if(u={id:h.id,foods:O},c){const U=c;c=null,O<3&&e.word(U.text,U.x,U.y,{size:.95+U.lv*.08,color:qt.gold,tilt:-.1,life:.95,burst:!1})}if(O>r.bestCombo&&(r.bestCombo=O),O>=2&&r.isLive()){const U=hn(h.sx/O,-t.w/2+1.2,t.w/2-1.2),$=hn(h.sy/O+2.2,2.4,5.5),K=GT[Math.min(6,O)];let xt=null;if(e.isFallback?(e.word(`${K.replace(`
`," ")} x${O}`,U,$,{size:1.2,color:qt.gold,life:1.1}),O>=4&&e.speedLines(h.angle,1),O>=5&&e.slowMo(.35,500)):xt=e.word(K,U,$,{combo:O,life:1.1}),O>=3){const V=b(O),J=xt&&Number.isFinite(xt.bottom)?xt.bottom-.45:$-1.3;e.word("+"+V,U,J,{size:1,color:"#ffffff",life:1})}i.play("combo",{pitch:Math.pow(2,Math.min(10,(O-2)*2)/12),n:O}),O>=3&&s(O>=5?[18,30,18,30,40]:[15,25,20]),O>=5&&i.duck(.5,900),O>=6&&(e.confetti(.7),i.play("cheer",{delay:.12,volume:.8}))}h.foods=0,r.dirty=!0}r.forceCut=(O,U=0)=>{!r.isLive()||!O.alive||O.role==="boss"||(h.active||Q(),h.lastFast=r.clock,h.angle=U,N(O,Math.cos(U),Math.sin(U)))},r.down=()=>{},r.up=()=>{_t(),r.boss&&(r.boss.inside=!1)},r.segment=(O,U,$,K,xt)=>{if(!r.isLive())return 0;const V=xt>=BT;let J=$-O,Mt=K-U;const Ct=Math.hypot(J,Mt);Ct>1e-5?(J/=Ct,Mt/=Ct):(J=h.dx,Mt=h.dy),V&&((!h.active||r.clock-h.lastFast>_h)&&(_t(),Q(),i.play("swish")),h.lastFast=r.clock,h.dx=J,h.dy=Mt,h.angle=Math.atan2(Mt,J));const Rt=r.boss;if(Rt&&Rt.alive&&Rt.ready){const Nt=Rt.obj.position;ja(Nt.x,Nt.y,O,U,$,K)<=Rt.r&&!Rt.inside&&V&&r.clock-Rt.lastHit>.12&&kt(Rt,O,U,$,K,J,Mt),Rt.inside=Math.hypot($-Nt.x,K-Nt.y)<=Rt.r}if(!V)return 0;let Vt=0;const F=n.items;for(let Nt=F.length-1;Nt>=0;Nt--){const zt=F[Nt];if(!zt||zt.role==="boss"||!zt.alive)continue;const Y=zt.obj.position,D=ja(Y.x,Y.y,O,U,$,K);D<=zt.r?(N(zt,J,Mt),Vt++):zt.role==="hazard"&&D<=zt.r+WT&&!zt.near&&(zt.near=!0,l.push({e:zt,id:h.id,at:r.clock}))}return Vt};function st(){for(let O=l.length-1;O>=0;O--){const U=l[O];if(r.clock-U.at<.3||(l.splice(O,1),!(h.active&&h.id===U.id?h.foods:u.id===U.id?u.foods:0)||!U.e.alive||r.phase!=="play"))continue;const K=U.e.obj.position;e.word("KNAPP!",M(K.x,1.4),hn(K.y+1.7,-5,5.5),{size:.95,color:"#ffffff",burst:!1,life:.8}),v(5,0,.8),v(7,.08,.8),s(15)}}function mt(O=!1){const U=O?r.level.visitBoss:r.level.boss,$=n.spawn(U,"boss",0,-t.h/2-4,0,0,{z:1.2});$.startY=-t.h/2-$.r-.5,$.obj.position.y=$.startY,$.inside=!1,$.lastHit=-9,$.wob=0,$.spinZ=0,$.ready=!1,$.leaving=!1,$.sink=0,$.leaveAt=O?r.clock+r.level.tour.bossSeconds:0,$.update=ct,r.boss=$,r.bossHits=0,r.bossVisit=O,r.bossNeed=O?r.level.tour.bossHits:r.level.bossHits||8,r.phase="boss",O&&(o.frenzy=0,r.happyUntil=0),r.onNew&&r.onNew({type:U,kind:"boss",need:r.bossNeed}),o.bossMode(),O||e.word("RIESENPIZZA!",0,3.5,{size:1.6,color:qt.red,tilt:-.1,life:1.4}),e.speedLines(Math.PI/2,1.2),e.shake(.4);for(let K=0;K<4;K++)i.play("rumble",{delay:K*.34,pitch:1+K*.22,volume:.7+K*.12});i.play("boss",{delay:.02}),s([40,60,40,60,60]),i.music("boss",{fade:.8}),r.dirty=!0}function ct(O,U){const xt=O.obj,V=Math.min(1,O.age/2.4),J=1-Math.pow(1-V,3),Mt=Math.max(0,Math.min(1.2,t.w/2-O.r-.2));if(O.leaving){O.sink+=26*U,xt.position.y-=O.sink*U,O.spinZ+=U*.9,xt.rotation.z=O.spinZ;return}V<1?xt.position.y=O.startY+(1-O.startY)*J:(xt.position.y=1+Math.sin((O.age-2.4)*1.4)*.35,O.ready=!0),V>.6&&(O.ready=!0),xt.position.x=Math.sin(O.age*.6)*Mt*J,O.wob*=Math.exp(-6*U),O.spinZ+=U*.35,xt.rotation.set(.38+O.wob*.25*Math.sin(O.age*40),.12*Math.sin(O.age*.8)+O.wob*.15*Math.cos(O.age*33),O.spinZ)}function yt(O,U,$,K,xt){const V=O.obj,J=V.position,Mt=(J.x-U)*K+(J.y-$)*xt,Ct=U+K*Mt,Rt=$+xt*Mt,Vt=Math.hypot(Ct-J.x,Rt-J.y),F=Math.sqrt(Math.max(0,O.r*O.r-Vt*Vt)),Nt=Ct-K*F,zt=Rt-xt*F,Y=Math.max(.6,F*2*.75),D=.22,it=-xt,dt=K,pt=[],T=7;for(let St=0;St<=T;St++){const ot=St/T,lt=(St%2?1:-1)*.08;pt.push([Nt+K*Y*ot+it*(D*(1-ot)+lt),zt+xt*Y*ot+dt*(D*(1-ot)+lt)])}for(let St=T;St>=0;St--){const ot=St/T;pt.push([Nt+K*Y*ot-it*D*(1-ot),zt+xt*Y*ot-dt*D*(1-ot)])}V.updateMatrixWorld(!0);const E=(O.meta.ellipsoid||[1,1,1])[2]+.03,H=new L,vt=new cs;pt.forEach(([St,ot],lt)=>{H.set(St,ot,J.z),V.worldToLocal(H),lt===0?vt.moveTo(H.x,H.y):vt.lineTo(H.x,H.y)});const ht=new ku(vt),wt=new B(ht,ZT);wt.position.z=E,wt.userData.engineExtra="crack",wt.userData.noOutline=!0,V.add(wt)}function kt(O,U,$,K,xt,V,J){O.lastHit=r.clock,r.bossHits++;const Mt=O.obj.position,Ct=hn((U+K)/2,Mt.x-O.r,Mt.x+O.r),Rt=hn(($+xt)/2,Mt.y-O.r,Mt.y+O.r),Vt=O.meta||{},F=r.bossHits,Nt=r.bossNeed;b(2),yt(O,U,$,V,J),O.wob=1,e.hitStop(70),e.shake(.4),e.starburst(Ct,Rt,1.1,qt.gold),e.burst(Vt.burst||"sauce",Ct,Rt,Vt.burstColor||qt.red,Math.atan2(J,V),1.2),e.splat(Ct,Rt,Vt.burstColor||qt.red,1.2);const zt=F%2?-1:1;Nt-F===1?e.word("NOCH 1!",0,Math.min(5.2,Mt.y+O.r+.6),{size:1.15,color:qt.red,tilt:-.1,life:.95,burst:!1}):F<Nt&&e.word("x"+F,hn(Mt.x+zt*1.5+Jt.f(-.2,.2),-t.w/2+1,t.w/2-1),Mt.y+O.r*.55,{size:1.5,color:"#ffffff",tilt:zt*.2,life:.6}),i.play("boss",{pitch:ac(F),hit:F}),i.play("cut-crispy",{pitch:ac(F)}),v(Math.round(1+F*8/Nt),.02,.95),s(22),r.dirty=!0,F>=Nt&&nt(O)}function rt(O){for(let U=O.obj.children.length-1;U>=0;U--){const $=O.obj.children[U];$.userData.engineExtra==="crack"&&(O.obj.remove($),$.geometry.dispose())}}function nt(O){const U=O.obj.position.clone();rt(O),n.shatter(O,8,ap(O.type)),r.boss=null;const $=b(r.bossVisit?r.level.tour.bossBonus:10);e.hitStop(120),e.flash("#ffffff",.7,220),e.shake(1),e.speedLines(0,1.6),e.starburst(U.x,U.y,2.4,qt.gold);for(let K=0;K<5;K++){const xt=K/5*Math.PI*2;e.burst(O.meta&&O.meta.burst||"sauce",U.x+Math.cos(xt)*1.5,U.y+Math.sin(xt)*1.5,O.meta&&O.meta.burstColor||qt.red,xt,1.5)}if(e.word("MAHLZEIT!",0,U.y+2.2,{size:2,color:qt.gold,tilt:-.1,life:1.6}),e.word("+"+$,0,U.y+.6,{size:1.1,color:"#ffffff",life:1.2}),e.slowMo(.3,900),e.confetti(1.4),i.play("boss-win"),i.play("cheer",{delay:.35}),i.duck(.7,1500),s([30,40,30,40,90]),r.bossVisit){Et();return}r.phase="finishing",r.finishAt=r.clock,r.dirty=!0}function Et(){r.boss=null,r.bossVisit=!1,r.phase="play",o.mode="waves",o.timer=Math.max(o.timer,1),r.introAt=Math.max(r.introAt,r.clock+1.2),i.music("play",{fade:1.2}),r.dirty=!0}function Ft(O){O.leaving||(O.leaving=!0,O.ready=!1,O.inside=!1,e.speedLines(-Math.PI/2,.8),i.duck(.4,600),i.play("whoosh"),v(2,.1,.6),v(0,.24,.6))}function bt(){if(!o.blocked.size||r.clock<r.introAt||o.frenzy>0||r.bossAt||r.happyAt||r.nextStationAt-r.clock<4)return;const O=r.station.id,U=ir.find($=>o.blocked.has($.type)&&(O===gi[$.level-1].id||O==="endlos"));U&&(n.count("food")>1||(r.introAt=r.clock+6.5,r.known&&r.known.add(U.type),o.introduce(U),r.onNew&&r.onNew(U)))}function Ot(O){const U=r.station;let $=O&&U&&U.id!==O?Md(O):null;if($)return m=m.filter(K=>K!==$),$;if(!m.length){m=r.stations<=2?gi.filter(K=>K!==U):gi.slice();for(let K=m.length-1;K>0;K--){const xt=Math.floor(Jt.next()*(K+1)),V=m[K];m[K]=m[xt],m[xt]=V}if(m[m.length-1]===U){const K=m[0];m[0]=m[m.length-1],m[m.length-1]=K}if(o.blocked.size){const K=xt=>xt.id==="endlos"||ir.some(V=>o.blocked.has(V.type)&&gi[V.level-1]===xt)?gi.indexOf(xt)+1:0;m.sort((xt,V)=>K(V)-K(xt))}}if($=m.pop(),$===U&&m.length){const K=m.pop();m.push($),$=K}return $}function le(){const O=r.level.tour,U=++r.stations;let $=null;(U-1)%O.specialEvery===0&&($=r.specials++%2===0?"boss":"happy");const K=Ot($==="boss"?"pizza":null);r.station=K,o.setStation(K),r.stationAt=r.clock,r.nextStationAt=r.clock+($==="boss"?O.bossStation:O.seconds),r.introAt=r.clock+2.8,r.stationPct=-1;const xt=b(Math.min(O.bonusMax,O.bonusBase+U));e.flash(K.colors.top,.5,260),e.speedLines(void 0,1.3),e.shake(.3),e.sparkleShower&&e.sparkleShower(0,2.5,1),i.play("levelup",{volume:.8}),i.duck(.55,1300),$==="happy"&&(r.happyAt=r.clock+1.5),$==="boss"&&(r.bossAt=r.clock+1.7),r.dirty=!0,r.onStation&&r.onStation(K,{n:U,bonus:xt,special:$,first:!1})}function Gt(){if(r.phase==="play"){r.happyAt&&r.clock>=r.happyAt&&(r.happyAt=0,q("happyhour",0,2.5,Math.PI/2));const O=r.nextStationAt-r.clock;O<1.1&&!r.bossAt&&(o.timer=Math.max(o.timer,O+.75)),r.bossAt&&r.clock>=r.bossAt&&o.frenzy<=0?(r.bossAt=0,mt(!0)):r.clock>=r.nextStationAt&&o.frenzy<=0&&!r.bossAt&&le(),bt();const U=Math.floor(hn((r.clock-r.stationAt)/Math.max(1,r.nextStationAt-r.stationAt),0,1)*100);U!==r.stationPct&&(r.stationPct=U,r.dirty=!0)}else if(r.phase==="boss"&&r.bossVisit&&r.boss){const O=r.boss;!O.leaving&&r.clock>=O.leaveAt&&Ft(O),O.leaving&&O.obj.position.y<-t.h/2-O.r-1&&(rt(O),n.remove(O),n.release(O.obj),Et())}}r.step=O=>{r.isLive()&&o.step(O),n.step(O)};function Qt(){if(l.length&&st(),r.phase==="play"&&(r.goldAt&&r.clock>=r.goldAt&&o.frenzy<=0&&!r.bossAt&&(o.throwGold(),r.goldAt=r.level.endless?r.clock+_(qT):0),r.strikes===2&&r.clock>=r.beatAt&&(r.beatAt=r.clock+1.5,i.play("beat"),i.play("beat",{delay:.2,volume:.7,pitch:.92}))),r.clock>=g){g=r.clock+.07;for(const $ of n.items)$.gold&&e.glint($.obj.position.x,$.obj.position.y)}let O=0,U="";if(r.boss&&r.bossVisit&&r.boss.ready)O=r.boss.leaveAt-r.clock,U="pizza";else for(const[$,K]of[["rabatt",r.rabattUntil],["espresso",r.espressoUntil],["happyhour",r.happyUntil]])K-r.clock>O&&(O=K-r.clock,U=$);if(U&&r.phase!=="lost"){const $=Math.ceil(O);$!==r.tickS&&$<=3&&$>=1&&i.play("tick",{pitch:Math.pow(2,(3-$)*2/12)}),r.tickS=$}else r.powerOn&&r.powerOn!=="pizza"&&r.phase!=="lost"&&(i.play("whoosh",{volume:.45,pitch:1.3}),v(3,.05,.5),v(1,.15,.5),r.tickS=-1);r.powerOn=U,i.setDull(U==="espresso"&&r.isLive()?.55:0)}return r.real=O=>{r.clock+=O,r.timeMul=r.clock<r.espressoUntil?.5:1,h.active&&r.clock-h.lastFast>_h&&_t(),r.isLive()&&Qt();const U=r.level;if(U){if(r.phase==="play"&&!U.endless&&r.cut>=y()&&(x()?(r.phase="boss-wait",r.waitAt=r.clock,o.stop()):(r.phase="finishing",r.finishAt=r.clock,o.stop(),e.word("SATT!",0,3.4,{size:1.9,color:qt.gold,tilt:-.1,life:1.2}),e.speedLines(void 0,1.1),v(9,.12),v(9,.24,.7),s([20,30,30])),r.dirty=!0),U.endless&&r.station&&Gt(),r.phase==="boss-wait"&&(!n.items.some(K=>K.role==="food"||K.role==="hazard")&&r.clock-r.waitAt>.6||r.clock-r.waitAt>3.5)&&(o.running=!0,mt()),r.phase==="finishing"&&(!n.items.some(K=>K.role==="food")&&r.clock-r.finishAt>.8||r.clock-r.finishAt>3.5)&&z(),(r.phase==="won"||r.phase==="lost")&&r.endAt&&r.clock>=r.endAt){r.endAt=0;const $=r.phase;r.onEnd&&r.onEnd($)}(r.clock<r.rabattUntil||r.clock<r.espressoUntil||r.clock<r.happyUntil||r.boss&&r.bossVisit)&&(r.dirty=!0)}},r.hud=()=>{const O=r.level;let U=r.cut,$=0,K=null;O&&!O.endless?x()&&(r.phase==="boss"||r.phase==="finishing"&&r.bossHits)?(U=r.bossHits,$=O.bossHits||8):($=y(),U=Math.min(r.cut,$)):O&&r.station&&(r.phase==="boss"&&r.bossVisit?(U=r.bossHits,$=r.bossNeed):K=Math.max(0,r.stationPct)/100);let xt=null;r.boss&&r.bossVisit&&r.boss.ready&&(xt={name:"pizza",left01:hn((r.boss.leaveAt-r.clock)/r.level.tour.bossSeconds,0,1)});const V=[["rabatt",r.rabattUntil],["espresso",r.espressoUntil],["happyhour",r.happyUntil]];let J=0;for(const[Ct,Rt]of V)Rt>r.clock&&Rt>J&&(J=Rt,xt={name:Ct,left01:hn((Rt-r.clock)/ur[Ct].seconds,0,1)});const Mt=O&&O.endless&&r.best>20&&r.score<=r.best&&r.score>=r.best*.75?r.best-r.score+1:0;return{score:r.score,strikes:r.strikes,combo:h.active?h.foods:0,progress:U,goal:$,power:xt,fill01:K,left:$>0&&r.phase==="play"?$-U:0,streak:r.streak,toBest:Mt,record:r.recordTold}},r.stats=()=>{const O=r.cut+r.missed>0?r.cut/(r.cut+r.missed):1;let U=1;r.strikes===0&&O>=.9?U=3:r.strikes<=1&&O>=.7&&(U=2);const $={level:r.level?r.level.number:0,score:r.score,cut:r.cut,bestCombo:r.bestCombo,accuracy01:O,stars:U,strikes:r.strikes,bossHits:r.bossHits,bossNeed:r.bossNeed,bestStreak:r.bestStreak,golds:r.golds,left:r.level&&!r.level.endless?Math.max(0,y()-r.cut):0,bossClose:x()&&r.cut>=y()};return r.level&&r.level.endless&&r.stations&&($.stations=r.stations),$},r}const KT='button, a, input, select, textarea, label, [data-nocut], [role="button"]';function JT(n,t,e){let i=null;const s={x:0,y:0},o={x:0,y:0,t:0,on:!1};let r=0;function a(f,g,v){o.x=f,o.y=g,o.t=v,o.on=!0,r=0,e.down(f,g)}function l(f,g,v){if(!o.on)return;const m=Math.max(v-o.t,1/250),h=f-o.x,_=g-o.y,x=Math.hypot(h,_);if(x<1e-4)return;const y=x/m;r=r*.25+y*.75,e.segment(o.x,o.y,f,g,Math.max(r,y*.8)),o.x=f,o.y=g,o.t=v}function c(){o.on&&(o.on=!1,e.up())}window.addEventListener("pointerdown",f=>{if(i===null&&!(f.button!==void 0&&f.button>0)&&!(f.target&&f.target.closest&&f.target.closest(KT))){i=f.pointerId,e.gesture&&e.gesture();try{f.target===n&&n.setPointerCapture(f.pointerId)}catch{}t(f.clientX,f.clientY,s),a(s.x,s.y,f.timeStamp/1e3)}},{passive:!0}),window.addEventListener("pointermove",f=>{if(f.pointerId!==i)return;const g=typeof f.getCoalescedEvents=="function"?f.getCoalescedEvents():null;if(g&&g.length)for(const v of g)t(v.clientX,v.clientY,s),l(s.x,s.y,v.timeStamp/1e3);else t(f.clientX,f.clientY,s),l(s.x,s.y,f.timeStamp/1e3)},{passive:!0});const u=f=>{f.pointerId===i&&(i=null,c())};window.addEventListener("pointerup",u,{passive:!0}),window.addEventListener("pointercancel",u,{passive:!0}),window.addEventListener("blur",()=>{i=null,c()}),n.addEventListener("contextmenu",f=>f.preventDefault());const d=[];let p=0;return{script(f,g,v,m,h=120){d.push({x0:f,y0:g,x1:v,y1:m,dur:Math.max(.016,h/1e3),t:-1})},scripting(){return d.length>0},cancelScripts(){d.length=0,i===null&&c()},update(f){p+=f;let g=f;for(;d.length&&g>0;){const v=d[0];if(v.t<0){if(i!==null)return;v.t=0,a(v.x0,v.y0,p-g)}const m=Math.min(g,v.dur-v.t,1/120);v.t+=m,g-=m;const h=Math.min(1,v.t/v.dur);l(v.x0+(v.x1-v.x0)*h,v.y0+(v.y1-v.y0)*h,p-g),h>=1&&(d.shift(),c())}},get down(){return o.on}}}const QT=30,cc=[.35,-.35,1.1,-1.1,0,1.57,.8,-.8,2.6,-2.6];function t3(n,t,e){let i=.4,s=0;function o(r,a,l,c){for(const u of n.items){if(u.role!=="hazard")continue;const d=u.obj.position,p=d.x+u.vel.x*.08,f=d.y+u.vel.y*.08;if(ja(d.x,d.y,r,a,l,c)<u.r+.45||ja(p,f,r,a,l,c)<u.r+.45)return!1}return!0}return{update(r,a){if(i-=r,!a||i>0||t.scripting()||t.down)return;const l=e.w/2;let c=null,u=1/0;for(const m of n.items){if(m.role==="hazard"||!m.alive)continue;const h=m.obj.position;if(m.role==="boss"){if(!m.ready)continue;c=m;break}if(h.y<-6.6||h.y>7||Math.abs(h.x)>l-.3)continue;const _=h.y-(m.vel.y<0?4:0);_<u&&(u=_,c=m)}if(!c)return;const d=c.obj.position,p=c.role==="boss"?0:.07,f=d.x+c.vel.x*p,g=d.y+c.vel.y*p,v=2*(c.r+(c.role==="boss"?.9:.7));s++;for(let m=0;m<cc.length;m++){const h=cc[(m+s)%cc.length]+(s%2?Math.PI:0),_=Math.cos(h)*v/2,x=Math.sin(h)*v/2;if(!o(f-_,g-x,f+_,g+x))continue;const y=v/QT*1e3;t.script(f-_,g-x,f+_,g+x,y),i=y/1e3+(c.role==="boss"?.25:.1);return}i=.05}}}const Yr='"Impact","Haettenschweiler","Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif',e3='"Segoe UI",Roboto,system-ui,sans-serif';function n3({scene:n,camera:t}){let e=0,i=0,s=1,o=0,r=0;const a=t.position.clone(),l=40,c=.14,u=[],d=new Float32Array(l*2*3),p=new Ge;p.setAttribute("position",new We(d,3));const f=[];for(let b=0;b<l-1;b++){const M=b*2;f.push(M,M+1,M+2,M+1,M+3,M+2)}p.setIndex(f),p.setDrawRange(0,0);const g=new Cn({color:"#fffbe8",side:tn,depthTest:!1,transparent:!0,toneMapped:!1}),v=new B(p,g);v.frustumCulled=!1,v.renderOrder=50,v.position.z=5,n.add(v);function m(b,M){u.push({x:b,y:M,t:r}),u.length>l&&u.shift()}function h(){for(;u.length&&r-u[0].t>c;)u.shift();const b=u.length;if(b<2){p.setDrawRange(0,0);return}for(let M=0;M<b;M++){const S=u[Math.max(0,M-1)],R=u[Math.min(b-1,M+1)];let A=R.x-S.x,I=R.y-S.y;const z=Math.hypot(A,I)||1;A/=z,I/=z;const N=.2*(M/(b-1))*(1-(r-u[M].t)/c*.6);d.set([u[M].x-I*N,u[M].y+A*N,0,u[M].x+I*N,u[M].y-A*N,0],M*6)}p.attributes.position.needsUpdate=!0,p.setDrawRange(0,(b-1)*6)}const _=[],x=new Map;function y(b,M){const S=b+"|"+M;if(x.has(S))return x.get(S);const R=document.createElement("canvas"),A=R.getContext("2d"),I=96;A.font=`900 ${I}px ${Yr}`;const z=Math.ceil(A.measureText(b).width+40);R.width=z,R.height=I+40,A.font=`900 ${I}px ${Yr}`,A.textAlign="center",A.textBaseline="middle",A.lineJoin="round",A.lineWidth=16,A.strokeStyle=qt.ink,A.strokeText(b,z/2,R.height/2),A.fillStyle=M,A.fillText(b,z/2,R.height/2);const N=new dr(R);N.colorSpace=nn;const X={t:N,aspect:z/R.height};if(x.size>60){for(const q of x.values())q.t.dispose();x.clear()}return x.set(S,X),X}return{get timeScale(){return e>0?0:i>0?s:1},trail:{down(b,M){u.length=0,m(b,M)},move(b,M){m(b,M)},up(){},setSkin(){}},burst(){},splat(){},starburst(){},speedLines(){},flash(){},setTier(){},word(b,M,S,R={}){const{size:A=1,color:I=qt.gold,tilt:z=0,life:N=.8}=R,{t:X,aspect:q}=y(String(b),I),tt=new Qa(new ao({map:X,depthTest:!1,transparent:!0,rotation:z})),Q=.9*A;tt.scale.set(Q*q,Q,1),tt.position.set(M,S,6),tt.renderOrder=60,n.add(tt),_.push({sp:tt,age:0,life:N,h:Q,aspect:q})},shake(b){o=Math.min(1,o+b)},hitStop(b){e=Math.max(e,b/1e3)},slowMo(b,M){s=b,i=Math.max(i,M/1e3)},update(b){if(r+=b,e=Math.max(0,e-b),i=Math.max(0,i-b),h(),o>0){o=Math.max(0,o-b*1.8);const M=o*o*.35;t.position.set(a.x+(Math.random()*2-1)*M,a.y+(Math.random()*2-1)*M,a.z)}for(let M=_.length-1;M>=0;M--){const S=_[M];S.age+=b;const R=S.age/S.life,A=R<.15?.6+R/.15*.6:1.2-Math.min(.2,R-.15);S.sp.scale.set(S.h*S.aspect*A,S.h*A,1),S.sp.position.y+=b*.9,S.sp.material.opacity=R>.7?Math.max(0,1-(R-.7)/.3):1,R>=1&&(n.remove(S.sp),S.sp.material.dispose(),_.splice(M,1))}},resize(){},clear(){for(const b of _)n.remove(b.sp),b.sp.material.dispose();_.length=0,u.length=0,p.setDrawRange(0,0),e=0,i=0,o=0}}}function i3(){return{muted:!1,unlock(){},setMuted(n){this.muted=!!n},play(){},music(){},duck(){}}}function s3(n,t){const e=`
  .fbui{position:absolute;inset:0;pointer-events:none;font-family:${e3};color:${qt.ink}}
  .fbui .panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);min-width:240px;max-width:86vw;
    background:${qt.paper};border:4px solid ${qt.ink};border-radius:14px;padding:16px 18px;text-align:center;
    box-shadow:6px 6px 0 ${qt.ink};pointer-events:auto}
  .fbui h1,.fbui h2{font-family:${Yr};font-weight:900;margin:0 0 6px;letter-spacing:.5px}
  .fbui h1{font-size:40px;color:${qt.blue}} .fbui h2{font-size:28px}
  .fbui p{margin:4px 0 10px;font-size:14px}
  .fbui button{font-family:${Yr};font-weight:900;font-size:20px;margin:4px;padding:8px 14px;
    background:${qt.gold};border:3px solid ${qt.ink};border-radius:10px;box-shadow:3px 3px 0 ${qt.ink};cursor:pointer}
  .fbui button.sec{background:${qt.blueLight};color:#fff;font-size:16px}
  .fbui .hud{position:absolute;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top) + 8px) 12px 0;display:flex;
    justify-content:space-between;align-items:flex-start;font-family:${Yr};font-weight:900;font-size:30px;
    color:#fff;-webkit-text-stroke:1.5px ${qt.ink};text-shadow:2px 2px 0 ${qt.ink}}
  .fbui .hud .mid{font-size:16px;text-align:center}
  .fbui .hud button{pointer-events:auto;font-size:16px;padding:2px 10px}`,i=document.createElement("style");i.textContent=e,document.head.appendChild(i);const s=document.createElement("div");s.className="fbui",n.appendChild(s);const o=document.createElement("div");o.className="panel";const r=document.createElement("div");r.className="hud",r.innerHTML='<div class="score">0</div><div class="mid"></div><div><span class="strikes"></span> <button data-a="pause">II</button></div>',s.append(r,o);const a=f=>String(f??"").replace(/[&<>"]/g,g=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[g]);let l=0;function c(f){o.innerHTML=f,o.style.display="block"}function u(){o.style.display="none"}u(),r.style.display="none",s.addEventListener("click",f=>{const g=f.target.closest("button");if(!g)return;const v=g.dataset.a;v==="play"?t.onPlay&&t.onPlay(+g.dataset.i):v==="next"?t.onNext&&t.onNext():v==="retry"?t.onRetry&&t.onRetry():v==="menu"?t.onMenu&&t.onMenu():v==="pause"?t.onPause&&t.onPause():v==="resume"?t.onResume&&t.onResume():v==="share"&&t.onShare&&t.onShare(p._stats)});const d=f=>"★".repeat(f)+"☆".repeat(3-f),p={_stats:null,showMenu(f){r.style.display="none";const g=Math.max(1,f.unlocked|0);let v="";for(let m=0;m<Math.min(7,g);m++)v+=`<button data-a="play" data-i="${m}" class="${m===g-1?"":"sec"}">${m+1}</button>`;c(`<h1>SCHNITZELTAG</h1><p>Mittwoch in der Mensa · Wisch, um zu schneiden!</p>${v}`)},showLevelIntro(f){return r.style.display="none",c(`<h2>LEVEL ${f.number} · ${a(f.title)}</h2><p>${a(f.place)} · „${a(f.tagline)}“</p>`),o.style.pointerEvents="none",clearTimeout(l),new Promise(g=>{l=setTimeout(()=>{u(),o.style.pointerEvents="",g()},1500)})},showHud(f){u(),r.style.display="flex",r.querySelector(".mid").textContent=f?f.title:""},updateHud(f){r.querySelector(".score").textContent=f.score,r.querySelector(".strikes").textContent="✖".repeat(f.strikes)+"○".repeat(Math.max(0,3-f.strikes));const g=f.goal?` ${f.progress}/${f.goal}`:"";r.querySelector(".mid").textContent=(f.power?f.power.name.toUpperCase()+" ":"")+g},showPause(){c('<h2>PAUSE</h2><button data-a="resume">WEITER</button><button class="sec" data-a="menu">MENÜ</button>')},showLevelDone(f){p._stats=f,c(`<h2>GESCHAFFT!</h2><p style="font-size:28px">${d(f.stars)}</p><p>${f.score} Punkte · ${Math.round(f.accuracy01*100)} %</p>
        ${f.unlockedText?`<p><b>NEU: ${a(f.unlockedText)}</b></p>`:""}<button data-a="next">WEITER</button><button class="sec" data-a="retry">NOCHMAL</button>`)},showGameOver(f){p._stats=f,c(`<h2>3 FEHLVERSUCHE</h2><p>${f.score} Punkte</p><button data-a="retry">NOCHMAL</button><button class="sec" data-a="menu">MENÜ</button>`)},showResult(f){p._stats=f,c(`<h1>MAHLZEIT!</h1><p style="font-size:26px"><b>${f.total}</b> Punkte</p><p><b>${a(f.rank)}</b></p>
        <button data-a="next">ENDLOS</button><button class="sec" data-a="share">TEILEN</button><button class="sec" data-a="menu">MENÜ</button>`)},showHowTo(){},hideAll(){u(),r.style.display="none",clearTimeout(l)}};return p}const vh=["burst","splat","word","starburst","speedLines","flash","shake","hitStop","slowMo","setTier","update","resize","clear"],Mh=["down","move","up","setSkin"],xh=["sparkleShower","confetti","fireworks","touch","glint"],bh=["tip","hint","record"],yh=["prefetch","setDull"],Xu=(n,t,e,i)=>typeof n[t]=="function"?oo(n,t,()=>null,e,i):()=>{},r3=["showMenu","showLevelIntro","showHud","updateHud","showPause","showLevelDone","showGameOver","showResult","showHowTo","hideAll","showStation"],o3=["unlock","setMuted","play","music","duck"];function oo(n,t,e,i,s){const o=n&&typeof n[t]=="function"?n[t]:null,r=()=>e()&&typeof e()[t]=="function"?e()[t].bind(e()):()=>{};if(!o)return(...l)=>r()(...l);let a=0;return(...l)=>{try{return o.apply(n,l)}catch(c){a++<3&&i(`${s}.${t}: ${c&&c.message}`);return}}}function qu(n){let t=null;return()=>t||(t=n())}function a3(n,t,e){const i=(l,c)=>l&&c.every(u=>typeof l[u]=="function"),s=n&&i(n,vh)&&i(n.trail,Mh),o=qu(()=>n3(t));if(!n){const l=o();l.isFallback=!0;for(const c of xh)l[c]=l[c]||(()=>{});return l}s||o();const r=()=>o().trail,a={isFallback:!1};for(const l of vh)a[l]=oo(n,l,o,e,"fx");for(const l of xh)a[l]=Xu(n,l,e,"fx");if(!s){const l=a.update;a.update=c=>{typeof n.update=="function"&&l(c),o().update(c)}}a.trail={};for(const l of Mh)a.trail[l]=oo(n.trail,l,r,e,"fx.trail");return Object.defineProperty(a,"timeScale",{get(){let l;try{l=n.timeScale}catch{l=void 0}return typeof l=="number"&&Number.isFinite(l)?Math.max(0,l):o().timeScale}}),a}function l3(n,t,e,i){const s=qu(()=>s3(t,e));if(!n){const a=s();for(const l of bh)a[l]=a[l]||(()=>{});return a}const o={};for(const a of r3)o[a]=oo(n,a,s,i,"ui");for(const a of bh)o[a]=Xu(n,a,i,"ui");const r=o.showLevelIntro;return o.showLevelIntro=a=>Promise.resolve(r(a)),o}function c3(n,t){const e=qu(i3);if(!n){const s=e();for(const o of yh)s[o]=s[o]||(()=>{});return s.running=!0,s}const i={};for(const s of o3)i[s]=oo(n,s,e,t,"audio");for(const s of yh)i[s]=Xu(n,s,t,"audio");return i.status=()=>typeof n.status=="function"?n.status():null,Object.defineProperty(i,"running",{get(){return!!n.running}}),Object.defineProperty(i,"muted",{get(){return!!n.muted}}),i}const dp="schnitzeltag.v1",Sh=()=>({unlocked:1,best:{},total:0,muted:!1,stars:{},seen:{}});function u3(){try{const n=JSON.parse(localStorage.getItem(dp)||"null");return!n||typeof n!="object"?Sh():{unlocked:Math.max(1,Math.min(7,n.unlocked|0||1)),best:n.best&&typeof n.best=="object"?{...n.best}:{},total:+n.total||0,muted:!!n.muted,stars:n.stars&&typeof n.stars=="object"?{...n.stars}:{},seen:n.seen&&typeof n.seen=="object"?{...n.seen}:{}}}catch{return Sh()}}const f3=(()=>{try{const n=new URLSearchParams(location.search);return n.get("auto")==="1"||n.get("freeze")==="1"}catch{return!1}})();function ma(n){if(!f3)try{localStorage.setItem(dp,JSON.stringify(n))}catch{}}function ga(n,t){let e=0;for(const i of t)i.endless||(e+=n.best[i.id]||0);return e}const Ir=1/60,rs=document.createElement("button");rs.type="button";rs.id="look";rs.textContent=mr==="hybrid"?"Stil: Hybrid":"Stil: Code";rs.style.cssText='position:fixed;left:10px;top:calc(12px + env(safe-area-inset-top, 0px));z-index:5;display:none;font:900 14px/1 "Impact","Haettenschweiler","Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed",sans-serif;letter-spacing:.04em;padding:9px 11px;border:3px solid #17120e;border-radius:10px;background:'+(mr==="hybrid"?"#f5b21a":"#fff6e0")+";color:#17120e;box-shadow:3px 3px 0 #17120e;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent";rs.addEventListener("click",()=>{const n=new URL(location.href);n.searchParams.set("look",mr==="hybrid"?"code":"hybrid"),n.searchParams.delete("level"),location.href=n.toString()});const _i=new URLSearchParams(location.search);_i.get("debug")==="1"&&document.body.appendChild(rs);const Ia=_i.get("auto")==="1",d3=_i.get("debug")==="1",h3=_i.get("arcadeTest")==="1"||!(Ia||_i.get("freeze")==="1");function wh(n){try{window.parent&&window.parent!==window&&window.parent.postMessage({source:"campus-arcade",v:1,type:"result",game:"schnitzel",...n},"*")}catch{}}const xu=[],ti=n=>{xu.length<50&&xu.push(String(n))};window.addEventListener("error",n=>ti(n.message||String(n.error)));window.addEventListener("unhandledrejection",n=>ti("promise: "+(n.reason&&n.reason.message||n.reason)));window.__game={ready:!1,errors:xu};const p3=Object.assign({"./fx/index.js":Qx}),m3=Object.assign({"./ui/index.js":hb}),g3=Object.assign({"./audio.js":Tb}),_3=Object.assign({"./ui/ui.css":Ab}),uc=n=>Object.values(n)[0]||null;function v3(){const n=Object.values(_3)[0];if(!n||document.querySelector('style[data-vite-dev-id*="ui.css"], link[data-ui-css]'))return;const t=document.createElement("link");t.rel="stylesheet",t.href=n,t.dataset.uiCss="1",document.head.appendChild(t)}async function M3(){_i.has("seed")&&Jt.seed(+_i.get("seed"));const n=document.getElementById("game"),t=Pb(n),{renderer:e,scene:i,camera:s,stage:o}=t;P2(D=>e.initTexture(D));const r=Db(i,o,D=>e.initTexture(D)),a=uc(p3),l=uc(m3),c=uc(g3);v3();let u=null;if(a&&typeof a.createFx=="function")try{u=a.createFx({scene:i,camera:s,stage:o})}catch(D){ti("createFx: "+D.message)}const d=a3(u,{scene:i,camera:s},ti),p=c3(c&&(c.audio||c.default),ti),f=u3();p.setMuted(f.muted),p.prefetch();const g=()=>{p.running||p.unlock()};for(const D of["pointerdown","mousedown","pointerup","touchend","click","keydown"])window.addEventListener(D,g,{capture:!0,passive:!0});const v=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null,m=D=>{if(!(f.muted||Ia||v&&v.matches||typeof navigator.vibrate!="function")&&!(navigator.userActivation&&!navigator.userActivation.hasBeenActive))try{navigator.vibrate(D)}catch{}},h=OT(i,o),_=jT({world:h,stage:o,fx:d,audio:p,buzz:m});let x="boot",y=1,w=on[0],b=0,M=0,S=0,R=!1,A=null,I=0,z=0;function N(){b++,x="menu",_.stop(),h.clear(),d.clear(),r.setLevel(on[Math.min(f.unlocked,on.length)-1]),Bl(f.unlocked)&&r.preload(gi),f.total=ga(f,on),U.showMenu({...f,best:{...f.best},stars:{...f.stars},rank:js(f.total),endless:Bl(f.unlocked)}),rs.style.display="block",p.setDull(0),p.music("menu")}const X=new Set;let q=[];function tt(D){const it=[D.boss,D.visitBoss].filter(Boolean);q=[...D.foods,...D.hazards,...D.powers,...it].filter(dt=>!X.has(dt)).map(dt=>[dt,it.includes(dt)])}function Q(){const D=q.shift();if(!D)return;const[it,dt]=D;if(X.has(it))return;X.add(it);let pt=null,T=null,E=null;try{MT(it,dt?1:3),T=ro(it),i.add(T);const H=ro(it);if(i.add(H),pt=up(H,H.userData.meta,new L(1,0,0)),dt){const vt=ap(it);vt&&(E=vt(),i.add(E))}_t()}catch(H){ti(`prewarm ${it}: ${H.message}`)}pt&&Mu(pt),T&&Ss(T),E&&E.removeFromParent()}function _t(){try{e.setScissorTest(!0),e.setScissor(0,0,1,1),i.updateMatrixWorld(),e.render(i,s)}catch{}e.setScissorTest(!1)}function st(D){D=Math.max(1,Math.min(on.length,D|0||1));const it=++b;y=D,w=kx(D),rs.style.display="none",$.cancelScripts(),d.clear(),_.best=f.best[w.id]||0,_.learning=!!w.practice&&f.unlocked===1,_.known=w.endless?new Set([...ir.filter(T=>T.level<f.unlocked||f.best[on[T.level-1].id]>0).map(T=>T.type),...Object.keys(f.seen)]):null,_.begin(w);const dt=_.station||w;if(w.endless&&r.preload(gi),r.setLevel(dt),d.setTier(w.fxTier),d.trail.setSkin(dt.fxBlade||w.fxTier),tt(w),X.has("goldschnitzel")||q.push(["goldschnitzel",!1]),u&&typeof u.prewarm=="function")try{u.prewarm(e)}catch(T){ti("fx.prewarm: "+T.message)}z=0,p.music("play"),x="intro",S=M,U.showLevelIntro(w).then(()=>{it===b&&x==="intro"&&mt()}),p.play("whoosh"),p.play("stamp",{delay:.36,volume:.7,pitch:.8});const pt=Math.min(3,(w.news||[]).length||2);for(let T=0;T<pt;T++)p.play("note",{step:2+T*2,delay:.56+T*.1,volume:.6});p.play("tick",{delay:1.1}),p.play("tick",{delay:1.36,pitch:1.19})}function mt(D=!1){if(x!=="intro")return;if(q.length){if(!D)return;for(;q.length;)Q()}if(!D&&R2()>0&&M-S<6)return;x="play",U.showHud(w),p.play("go"),w.endless||d.word("LOS!",0,1.2,{size:1.7,color:"#ffffff",tilt:-.1,life:.55,burst:!1}),_.go();const it=!(f.best[w.id]>0)&&!w.endless;ct=!!w.practice&&it,yt=new Set(it?ir.filter(dt=>dt.level===w.number).map(dt=>dt.type):[]),ct&&U.tip("Wischen = schneiden!",0),_.dirty=!0}let ct=!1,yt=new Set;const kt={rabatt:"−25 % = doppelte Punkte!",espresso:"Espresso = Zeitlupe!",happyhour:"Happy Hour = Essensregen!",feuerwerk:"Feuerwerk = alles zerlegt!"},rt=D=>D.kind==="hazard"?`${rp(D.type).label}: nicht schneiden!`:D.kind==="power"?kt[D.type]||"":D.kind==="boss"?`Riesenpizza: ${D.need} Schnitte!`:D.type==="stream"?"Achtung, von der Seite!":"Walzer: beide auf einmal!";_.onThrow=D=>{if(!yt.size||ct||x!=="play")return;const it=D.pair?"waltz":D.role==="food"&&Math.abs(D.obj.position.x)>o.w/2?"stream":D.type,dt=ir.find(pt=>pt.type===it&&yt.has(it));dt&&(yt.delete(it),U.tip(rt(dt),2600))},_.onNew=D=>{x==="play"&&(D.kind==="boss"&&(w.endless?f.seen[D.type]||f.best.pizza>0:f.best[w.id]>0)||(w.endless&&(f.seen[D.type]=1,ma(f)),U.tip("NEU! "+rt(D),3200),p.play("note",{step:5,volume:.8}),p.play("note",{step:7,delay:.1,volume:.8})))},_.onRecord=()=>{d.word("REKORD!",0,4.6,{size:1.35,color:qt.gold,tilt:-.1,life:1.3,burst:!1})};function nt(){x==="play"&&(x="paused",p.setDull(.85),$.cancelScripts(),_.up(),U.showPause())}function Et(){x==="paused"&&(x="play",R=!1,p.setDull(0),p.play("go",{volume:.7}),U.showHud(w),_.dirty=!0)}function Ft(D){const it=_.stats(),dt=f.best[w.id]||0,pt=f.unlocked,T=js(ga(f,on));it.score>dt&&(f.best[w.id]=it.score),D&&!w.endless&&(f.unlocked=Math.max(f.unlocked,Math.min(on.length,y+1)),f.stars[w.id]=Math.max(f.stars[w.id]|0,it.stars)),f.total=ga(f,on),ma(f);const E=w.endless?it.score:f.total,H=Math.max(dt,it.score),vt=Hl.reduce((ht,wt,St)=>H>=wt.min?St:ht,-1);return{...it,level:w.id,prevBest:dt,record:it.score>dt&&(w.endless?it.score>0:D&&dt>0),endless:!!w.endless,medals:w.endless?Hl:null,medal:w.endless?vt:-1,medalNew:!!w.endless&&vt>=0&&dt<Hl[vt].min,rankUp:D&&js(f.total)!==T,unlockedText:D&&f.unlocked>pt&&w.unlockText?w.unlockText.replace(/^NEU:\s*/,""):"",rank:js(f.total),total:E,isLast:D&&y===Fx,levelId:w.id}}_.onEnd=D=>{$.cancelScripts(),A=Ft(D==="won"),h3&&(w.endless?wh({mode:"endless",score:A.score|0}):wh({mode:"level",level:y,won:D==="won",stars:D==="won"?A.stars|0:0,score:A.score|0})),I=M+2.8,D==="won"?(x="done",U.showLevelDone(A)):(x="over",U.showGameOver(A)),p.music("menu",{fade:1.5})},_.onStation=(D,it)=>{it.first?r.setLevel(D):r.crossfade(D,.6),d.trail.setSkin(D.fxBlade||w.fxTier),U.showStation?.({...it,id:D.id,place:D.place,tagline:D.tagline,colors:D.colors})};function bt(D,it,dt){const pt=(T,E=0,H=.9)=>p.play("note",{step:T,delay:E,volume:H});switch(D){case"count":p.play("count",{pitch:1+.5*it/dt});break;case"total":p.play("tap",{pitch:1.26}),pt(3);break;case"star":p.play("stamp",{pitch:1+it*.12}),p.play("star",{delay:.05,pitch:1+it*.12,volume:.7}),pt(4+it*2,.02),it===2&&(pt(9,.12),pt(10,.22),p.play("cheer",{delay:.1})),d.confetti(it===2?1:.3),m(it===2?[20,30,40]:15);break;case"record":p.play("stamp"),p.play("record",{delay:.05}),p.duck(.6,1500),d.confetti(1.2),d.fireworks(3),m([20,40,20,40,60]);break;case"unlock":p.play("whoosh",{pitch:1.2}),p.play("unlock",{delay:.08}),p.duck(.4,900);break;case"rank":p.play("stamp",{pitch:.85});for(let T=0;T<4;T++)pt(4+T,.05+T*.08);d.confetti(.6),m([20,40,40]);break;case"medal":p.play("stamp",{pitch:.9});for(let T=0;T<4;T++)pt(3+(it|0)+T,.05+T*.08);d.confetti(.8),m([20,40,40]);break;case"perfect":pt(8,0,.6);break;case"hint":pt(2,0,.6),pt(4,.1,.6);break;case"locked":p.play("locked"),m(25);break}}function Ot(){x="result",f.total=ga(f,on);const D=nu.find(it=>it.min>f.total);U.showResult({...A||_.stats(),total:f.total,rank:js(f.total),isLast:!0,nextRank:D?{name:D.name,left:D.min-f.total}:null}),I=M+4}async function le(D){const it=D||A||{},dt=it.total??f.total,pt=it.endless?`Schnitzeltag: ${it.score} Punkte auf der Endlos-Tour, ${it.stations} ${it.stations===1?"Station":"Stationen"}! Wer schafft mehr?`:`Schnitzeltag: ${dt} Punkte, Rang „${it.rank||js(dt)}“! Mittwoch ist Schnitzeltag. Mahlzeit!`;let T=!1;try{T=window.top!==window}catch{T=!0}const E=T?"":location.origin+location.pathname;try{if(navigator.share)return await navigator.share(E?{title:"Schnitzeltag",text:pt,url:E}:{title:"Schnitzeltag",text:pt}),"shared"}catch(H){if(H&&H.name==="AbortError")return"cancelled"}try{return await navigator.clipboard.writeText(E?pt+" "+E:pt),"copied"}catch{return"failed"}}const Gt={onPlay(D){p.unlock();const it=(Number.isFinite(+D)?+D:f.unlocked-1)+1;st(it===on.length&&Bl(f.unlocked)?it:Math.min(it,f.unlocked))},onNext(){x==="done"?st(Math.min(y+1,on.length)):x==="result"&&st(on.length)},onReport(){x==="done"&&Ot()},onRetry(){st(y)},onMenu(){N()},onPause(){nt()},onResume(){Et()},onShare(D){return le(D)},onMute(D){p.setMuted(!!D),f.muted=!!D,ma(f),D||p.play("go")},onBeat(D,it,dt){bt(D,it,dt)},onTap(){p.unlock(),p.play("tap")}},Qt=document.getElementById("ui");let O=null;if(l&&typeof l.createUI=="function")try{O=l.createUI(Qt,Gt)}catch(D){ti("createUI: "+D.message)}const U=l3(O,Qt,Gt,ti),$=JT(n,t.toWorld,{down(D,it){x==="play"&&(d.trail.down(D,it),d.touch(D,it),_.down())},segment(D,it,dt,pt,T){x==="play"&&(d.trail.move(dt,pt),_.segment(D,it,dt,pt,T),ct&&_.cut>0&&(ct=!1,U.tip("")))},up(){d.trail.up(),_.up()}});window.addEventListener("keydown",D=>{D.repeat||D.key!=="Escape"&&D.key!=="p"&&D.key!=="P"||(x==="play"?(p.play("tap"),nt()):x==="paused"&&(p.play("tap"),Et()))});const K=Ia?t3(h,$,o):null;t.onResize(D=>{r.resize(),d.resize(D)}),r.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&x==="play"&&(nt(),R=!0)});function xt(D){if(M+=D,x!=="paused"){$.update(D),K&&K.update(D,x==="play"&&_.isLive()),d.update(D),r.update(D),_.real(D),z+=D*d.timeScale*_.timeMul;let it=0;for(;z>=Ir&&it<8;)_.step(Ir),z-=Ir,it++;it>=8&&(z=0)}x==="intro"&&q.length&&Q(),x==="intro"&&M-S>2.8&&mt(),x==="play"&&_.dirty&&(_.dirty=!1,U.updateHud(_.hud())),Ia&&I&&M>I&&(I=0,x==="done"?Gt.onNext():x==="over"?Gt.onRetry():x==="result"&&st(on.length))}let V=0,J=60;function Mt(){i.updateMatrixWorld(),h.syncPlanes(),e.render(i,s),V=e.info.render.triangles}const Ct=d3?Object.assign(document.createElement("div"),{id:"debug"}):null;Ct&&document.body.appendChild(Ct);let Rt=0,Vt=_i.get("freeze")==="1",F=performance.now();function Nt(D){const it=Math.max(0,(D-F)/1e3);F=D;const dt=Math.min(it,.1);it>0&&(J+=(1/Math.max(it,.001)-J)*.08);try{Vt||xt(dt),Mt()}catch(pt){ti("loop: "+(pt&&pt.stack||pt))}!Vt&&x==="play"&&!document.hidden&&t.adaptQuality(it),Ct&&D-Rt>250&&(Rt=D,Ct.textContent=`${J.toFixed(0)} fps · ${(V/1e3).toFixed(1)}k tris · ${h.items.length}+${h.pieces.length} obj · ${x}`),requestAnimationFrame(Nt)}function zt(){const D=[];for(const it of h.items)D.push({type:it.type,role:it.role,x:+it.obj.position.x.toFixed(2),y:+it.obj.position.y.toFixed(2),cut:!1});for(const it of h.pieces)D.push({type:it.type,role:"piece",x:+it.obj.position.x.toFixed(2),y:+it.obj.position.y.toFixed(2),cut:!0});return{screen:x,level:y,levelId:w.id,phase:_.phase,score:_.score,strikes:_.strikes,cut:_.cut,missed:_.missed,bossHits:_.bossHits,items:D,fps:Math.round(J),tris:V,fxFallback:!!d.isFallback,station:_.station?_.station.id:null,stations:_.stations,backdrop:r.current,fading:r.fading,pace:+_.spawner.pace.toFixed(3)}}function Y(D=16){x==="paused"&&R&&Et();const it=Math.max(1,Math.round(D/(1e3*Ir)));for(let dt=0;dt<it;dt++)xt(Ir);return Mt(),zt()}Object.assign(window.__game,{state:zt,advance:Y,startLevel(D){return st(D),zt()},swipe(D,it,dt,pt,T=120){return $.script(D,it,dt,pt,T),Y(T+50)},sliceAll(D=!1){let it=0;for(const dt of h.items.slice())dt.role==="boss"||dt.role==="hazard"&&!D||(_.forceCut(dt,Jt.f(-.6,.6)),it++);return _.up(),Mt(),it},setSeed(D){Jt.seed(D)},freeze(D=!0){return Vt=!!D,Vt},skipIntro(){return mt(!0),zt()},menu(){return N(),zt()},getSave(){return JSON.parse(JSON.stringify(f))},resetSave(){Object.assign(f,{unlocked:1,best:{},total:0}),ma(f)},world:h,game:_,fx:d,ui:U,audio:p,stage:o,renderer:e,camera:s,input:$,scene:i,backdrop:r}),_i.has("level")?st(+_i.get("level")):N(),Mt(),window.__game.ready=!0,document.getElementById("boot")?.remove(),requestAnimationFrame(Nt)}window.__schnitzelBoot?console.warn("schnitzeltag: second start ignored"):(window.__schnitzelBoot=M3()).catch(n=>{ti("boot: "+(n&&n.stack||n));const t=document.getElementById("bootmsg");t&&(t.style.animation="none",t.textContent="Das Spiel konnte hier nicht starten. Bitte die Seite neu laden oder in einem anderen Browser öffnen.")});
