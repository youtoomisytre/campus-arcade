const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ui-BTiM6xpH.js","./ui-DK2c27yK.css"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const lh="modulepreload",ch=function(n,t){return new URL(n,t).href},nc={},Cl=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let l=function(f){return Promise.all(f.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=l(e.map(f=>{if(f=ch(f,i),f in nc)return;nc[f]=!0;const h=f.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(i)for(let g=o.length-1;g>=0;g--){const _=o[g];if(_.href===f&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${d}`))return;const u=document.createElement("link");if(u.rel=h?"stylesheet":lh,h||(u.as="script"),u.crossOrigin="",u.href=f,c&&u.setAttribute("nonce",c),document.head.appendChild(u),h)return new Promise((g,_)=>{u.addEventListener("load",g),u.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${f}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},uh=""+new URL("ui-DK2c27yK.css",import.meta.url).href;const Il="180",fh=0,ic=1,hh=2,Xu=1,dh=2,Gn=3,li=0,Xe=1,De=2,oi=0,as=1,sc=2,rc=3,oc=4,ph=5,Ai=100,mh=101,gh=102,_h=103,vh=104,yh=200,xh=201,Mh=202,bh=203,Ra=204,Pa=205,Sh=206,wh=207,Eh=208,Th=209,Ah=210,Rh=211,Ph=212,Ch=213,Ih=214,Ca=0,Ia=1,Da=2,cs=3,La=4,Ua=5,Na=6,Oa=7,ju=0,Dh=1,Lh=2,ai=0,Uh=1,Nh=2,Oh=3,zh=4,Fh=5,kh=6,Bh=7,$u=300,us=301,fs=302,za=303,Fa=304,yo=306,ro=1e3,ri=1001,oo=1002,tn=1003,Hh=1004,sr=1005,Pn=1006,Ao=1007,Pi=1008,In=1009,qu=1010,Yu=1011,Vs=1012,Dl=1013,Li=1014,Vn=1015,Qs=1016,Ll=1017,Ul=1018,Ws=1020,Zu=35902,Ju=35899,Ku=1021,Qu=1022,Mn=1023,Xs=1026,js=1027,Nl=1028,Ol=1029,tf=1030,zl=1031,Fl=1033,Qr=33776,to=33777,eo=33778,no=33779,ka=35840,Ba=35841,Ha=35842,Ga=35843,Va=36196,Wa=37492,Xa=37496,ja=37808,$a=37809,qa=37810,Ya=37811,Za=37812,Ja=37813,Ka=37814,Qa=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,ll=36495,cl=36283,ul=36284,fl=36285,hl=36286,Gh=3200,Vh=3201,ef=0,Wh=1,si="",Ie="srgb",hs="srgb-linear",ao="linear",de="srgb",Hi=7680,ac=519,Xh=512,jh=513,$h=514,nf=515,qh=516,Yh=517,Zh=518,Jh=519,dl=35044,KS=35048,lc="300 es",Cn=2e3,lo=2001;class ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ro=Math.PI/180,pl=180/Math.PI;function Xn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function Kh(n,t){return(n%t+t)%t}function Po(n,t,e){return(1-e)*n+e*t}function An(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3];const d=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==d||l!==u||f!==g){let m=1-a;const p=c*d+l*u+f*g+h*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),M=Math.atan2(T,p*v);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T}const x=a*v;if(c=c*m+d*x,l=l*m+u*x,f=f*m+g*x,h=h*m+_*x,m===1-a){const T=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=T,l*=T,f*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+f*h+c*u-l*d,t[e+1]=c*g+f*d+l*h-a*u,t[e+2]=l*g+f*u+a*d-c*h,t[e+3]=f*g-a*h-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),h=a(r/2),d=c(i/2),u=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*f*h+l*u*g,this._y=l*u*h-d*f*g,this._z=l*f*g+d*u*h,this._w=l*f*h-d*u*g;break;case"YXZ":this._x=d*f*h+l*u*g,this._y=l*u*h-d*f*g,this._z=l*f*g-d*u*h,this._w=l*f*h+d*u*g;break;case"ZXY":this._x=d*f*h-l*u*g,this._y=l*u*h+d*f*g,this._z=l*f*g+d*u*h,this._w=l*f*h-d*u*g;break;case"ZYX":this._x=d*f*h-l*u*g,this._y=l*u*h+d*f*g,this._z=l*f*g-d*u*h,this._w=l*f*h+d*u*g;break;case"YZX":this._x=d*f*h+l*u*g,this._y=l*u*h+d*f*g,this._z=l*f*g-d*u*h,this._w=l*f*h-d*u*g;break;case"XZY":this._x=d*f*h-l*u*g,this._y=l*u*h-d*f*g,this._z=l*f*g+d*u*h,this._w=l*f*h+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],d=i+a+h;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>h){const u=2*Math.sqrt(1+i-a-h);this._w=(f-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>h){const u=2*Math.sqrt(1+a-i-h);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+f)/u}else{const u=2*Math.sqrt(1+h-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,d=Math.sin(e*f)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,i=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*f,this.y=i+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Co.copy(this).projectOnVector(t),this.sub(Co)}reflect(t){return this.sub(Co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Co=new C,cc=new zi;class te{constructor(t,e,i,s,r,o,a,c,l){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],d=i[2],u=i[5],g=i[8],_=s[0],m=s[3],p=s[6],v=s[1],y=s[4],x=s[7],T=s[2],M=s[5],E=s[8];return r[0]=o*_+a*v+c*T,r[3]=o*m+a*y+c*M,r[6]=o*p+a*x+c*E,r[1]=l*_+f*v+h*T,r[4]=l*m+f*y+h*M,r[7]=l*p+f*x+h*E,r[2]=d*_+u*v+g*T,r[5]=d*m+u*y+g*M,r[8]=d*p+u*x+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,d=a*c-f*r,u=l*r-o*c,g=e*h+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*l-f*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(f*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Io.makeScale(t,e)),this}rotate(t){return this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Io=new te;function sf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qh(){const n=co("canvas");return n.style.display="block",n}const uc={};function $s(n){n in uc||(uc[n]=!0,console.warn(n))}function td(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const fc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ed(){const n={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hs]:{primaries:t,whitePoint:i,transfer:ao,toXYZ:fc,fromXYZ:hc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:i,transfer:de,toXYZ:fc,fromXYZ:hc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),n}const ce=ed();function jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Gi;class nd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gi===void 0&&(Gi=co("canvas")),Gi.width=t.width,Gi.height=t.height;const s=Gi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=co("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(jn(e[i]/255)*255):e[i]=jn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let id=0;class kl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Do(s[o].image)):r.push(Do(s[o]))}else r=Do(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Do(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sd=0;const Lo=new C;class ze extends ms{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,i=ri,s=ri,r=Pn,o=Pi,a=Mn,c=In,l=ze.DEFAULT_ANISOTROPY,f=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Xn(),this.name="",this.source=new kl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ro:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ro:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=$u;ze.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,i=0,s=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],f=c[4],h=c[8],d=c[1],u=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(f-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(u+1)/2,T=(p+1)/2,M=(f+d)/4,E=(h+_)/4,R=(g+m)/4;return y>x&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=E/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=M/s,r=R/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=E/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(d-f)/v,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rd extends ms{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new ze(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new kl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends rd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class rf extends ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class od extends ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fi{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rr.copy(i.boundingBox)),rr.applyMatrix4(t.matrixWorld),this.union(rr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),or.subVectors(this.max,xs),Vi.subVectors(t.a,xs),Wi.subVectors(t.b,xs),Xi.subVectors(t.c,xs),Jn.subVectors(Wi,Vi),Kn.subVectors(Xi,Wi),_i.subVectors(Vi,Xi);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-_i.z,_i.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,_i.z,0,-_i.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-_i.y,_i.x,0];return!Uo(e,Vi,Wi,Xi,or)||(e=[1,0,0,0,1,0,0,0,1],!Uo(e,Vi,Wi,Xi,or))?!1:(ar.crossVectors(Jn,Kn),e=[ar.x,ar.y,ar.z],Uo(e,Vi,Wi,Xi,or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Un=[new C,new C,new C,new C,new C,new C,new C,new C],gn=new C,rr=new Fi,Vi=new C,Wi=new C,Xi=new C,Jn=new C,Kn=new C,_i=new C,xs=new C,or=new C,ar=new C,vi=new C;function Uo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){vi.fromArray(n,r);const a=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),c=t.dot(vi),l=e.dot(vi),f=i.dot(vi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const ad=new Fi,Ms=new C,No=new C;class Bl{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):ad.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ms,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(No.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(No)),this.expandByPoint(Ms.copy(t.center).sub(No))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Nn=new C,Oo=new C,lr=new C,Qn=new C,zo=new C,cr=new C,Fo=new C;class ld{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Oo.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(Oo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(lr),a=Qn.dot(this.direction),c=-Qn.dot(lr),l=Qn.lengthSq(),f=Math.abs(1-o*o);let h,d,u,g;if(f>0)if(h=o*c-a,d=o*a-c,g=r*f,h>=0)if(d>=-g)if(d<=g){const _=1/f;h*=_,d*=_,u=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Oo).addScaledVector(lr,d),u}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,s,r){zo.subVectors(e,t),cr.subVectors(i,t),Fo.crossVectors(zo,cr);let o=this.direction.dot(Fo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,t);const c=a*this.direction.dot(cr.crossVectors(Qn,cr));if(c<0)return null;const l=a*this.direction.dot(zo.cross(Qn));if(l<0||c+l>o)return null;const f=-a*Qn.dot(Fo);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,i,s,r,o,a,c,l,f,h,d,u,g,_,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,h,d,u,g,_,m)}set(t,e,i,s,r,o,a,c,l,f,h,d,u,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=h,p[14]=d,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*f,u=o*h,g=a*f,_=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=u+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+u*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*f,u=c*h,g=l*f,_=l*h;e[0]=d+_*a,e[4]=g*a-u,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=u*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*f,u=c*h,g=l*f,_=l*h;e[0]=d-_*a,e[4]=-o*h,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*f,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*f,u=o*h,g=a*f,_=a*h;e[0]=c*f,e[4]=g*l-u,e[8]=d*l+_,e[1]=c*h,e[5]=_*l+d,e[9]=u*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*f,e[4]=_-d*h,e[8]=g*h+u,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=u*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*c,u=o*l,g=a*c,_=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=d*h+_,e[5]=o*f,e[9]=u*h-g,e[2]=g*h-u,e[6]=a*f,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,ud)}lookAt(t,e,i){const s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ti.crossVectors(i,sn),ti.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ti.crossVectors(i,sn)),ti.normalize(),ur.crossVectors(sn,ti),s[0]=ti.x,s[4]=ur.x,s[8]=sn.x,s[1]=ti.y,s[5]=ur.y,s[9]=sn.y,s[2]=ti.z,s[6]=ur.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],d=i[9],u=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],y=i[7],x=i[11],T=i[15],M=s[0],E=s[4],R=s[8],S=s[12],b=s[1],D=s[5],O=s[9],H=s[13],W=s[2],I=s[6],N=s[10],k=s[14],z=s[3],J=s[7],rt=s[11],at=s[15];return r[0]=o*M+a*b+c*W+l*z,r[4]=o*E+a*D+c*I+l*J,r[8]=o*R+a*O+c*N+l*rt,r[12]=o*S+a*H+c*k+l*at,r[1]=f*M+h*b+d*W+u*z,r[5]=f*E+h*D+d*I+u*J,r[9]=f*R+h*O+d*N+u*rt,r[13]=f*S+h*H+d*k+u*at,r[2]=g*M+_*b+m*W+p*z,r[6]=g*E+_*D+m*I+p*J,r[10]=g*R+_*O+m*N+p*rt,r[14]=g*S+_*H+m*k+p*at,r[3]=v*M+y*b+x*W+T*z,r[7]=v*E+y*D+x*I+T*J,r[11]=v*R+y*O+x*N+T*rt,r[15]=v*S+y*H+x*k+T*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],d=t[10],u=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*u-i*c*u)+_*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*f-r*c*f)+m*(+e*l*h-e*a*u-r*o*h+i*o*u+r*a*f-i*l*f)+p*(-s*a*f-e*c*h+e*a*d+s*o*h-i*o*d+i*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],d=t[10],u=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=h*m*l-_*d*l+_*c*u-a*m*u-h*c*p+a*d*p,y=g*d*l-f*m*l-g*c*u+o*m*u+f*c*p-o*d*p,x=f*_*l-g*h*l+g*a*u-o*_*u-f*a*p+o*h*p,T=g*h*c-f*_*c-g*a*d+o*_*d+f*a*m-o*h*m,M=e*v+i*y+s*x+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/M;return t[0]=v*E,t[1]=(_*d*r-h*m*r-_*s*u+i*m*u+h*s*p-i*d*p)*E,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*E,t[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*u-i*c*u)*E,t[4]=y*E,t[5]=(f*m*r-g*d*r+g*s*u-e*m*u-f*s*p+e*d*p)*E,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*E,t[7]=(o*d*r-f*c*r+f*s*l-e*d*l-o*s*u+e*c*u)*E,t[8]=x*E,t[9]=(g*h*r-f*_*r-g*i*u+e*_*u+f*i*p-e*h*p)*E,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*p+e*a*p)*E,t[11]=(f*a*r-o*h*r-f*i*l+e*h*l+o*i*u-e*a*u)*E,t[12]=T*E,t[13]=(f*_*s-g*h*s+g*i*d-e*_*d-f*i*m+e*h*m)*E,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*m-e*a*m)*E,t[15]=(o*h*s-f*a*s+f*i*c-e*h*c-o*i*d+e*a*d)*E,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,d=r*l,u=r*f,g=r*h,_=o*f,m=o*h,p=a*h,v=c*l,y=c*f,x=c*h,T=i.x,M=i.y,E=i.z;return s[0]=(1-(_+p))*T,s[1]=(u+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(u-x)*M,s[5]=(1-(d+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(g+y)*E,s[9]=(m-v)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ji.set(s[0],s[1],s[2]).length();const o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const l=1/r,f=1/o,h=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=f,_n.elements[5]*=f,_n.elements[6]*=f,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,e.setFromRotationMatrix(_n),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Cn,c=!1){const l=this.elements,f=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Cn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===lo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Cn,c=!1){const l=this.elements,f=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Cn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===lo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ji=new C,_n=new _e,cd=new C(0,0,0),ud=new C(1,1,1),ti=new C,ur=new C,sn=new C,dc=new _e,pc=new zi;class Dn{constructor(t=0,e=0,i=0,s=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class of{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fd=0;const mc=new C,$i=new zi,On=new _e,fr=new C,bs=new C,hd=new C,dd=new zi,gc=new C(1,0,0),_c=new C(0,1,0),vc=new C(0,0,1),yc={type:"added"},pd={type:"removed"},qi={type:"childadded",child:null},ko={type:"childremoved",child:null};class He extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new C,e=new Dn,i=new zi,s=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new te}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new of,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fr.copy(t):fr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(bs,fr,this.up):On.lookAt(fr,bs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(On),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yc),qi.child=t,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),ko.child=t,this.dispatchEvent(ko),ko.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yc),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}He.DEFAULT_UP=new C(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new C,zn=new C,Bo=new C,Fn=new C,Yi=new C,Zi=new C,xc=new C,Ho=new C,Go=new C,Vo=new C,Wo=new xe,Xo=new xe,jo=new xe;class dn{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),vn.subVectors(t,e),s.cross(vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){vn.subVectors(s,e),zn.subVectors(i,e),Bo.subVectors(t,e);const o=vn.dot(vn),a=vn.dot(zn),c=vn.dot(Bo),l=zn.dot(zn),f=zn.dot(Bo),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,u=(l*c-a*f)*d,g=(o*f-a*c)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(o,Fn.y),c.addScaledVector(a,Fn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Wo.setScalar(0),Xo.setScalar(0),jo.setScalar(0),Wo.fromBufferAttribute(t,e),Xo.fromBufferAttribute(t,i),jo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wo,r.x),o.addScaledVector(Xo,r.y),o.addScaledVector(jo,r.z),o}static isFrontFacing(t,e,i,s){return vn.subVectors(i,e),zn.subVectors(t,e),vn.cross(zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),vn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return dn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Yi.subVectors(s,i),Zi.subVectors(r,i),Ho.subVectors(t,i);const c=Yi.dot(Ho),l=Zi.dot(Ho);if(c<=0&&l<=0)return e.copy(i);Go.subVectors(t,s);const f=Yi.dot(Go),h=Zi.dot(Go);if(f>=0&&h<=f)return e.copy(s);const d=c*h-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(Yi,o);Vo.subVectors(t,r);const u=Yi.dot(Vo),g=Zi.dot(Vo);if(g>=0&&u<=g)return e.copy(r);const _=u*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Zi,a);const m=f*g-u*h;if(m<=0&&h-f>=0&&u-g>=0)return xc.subVectors(r,s),a=(h-f)/(h-f+(u-g)),e.copy(s).addScaledVector(xc,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(i).addScaledVector(Yi,o).addScaledVector(Zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},hr={h:0,s:0,l:0};function $o(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Kh(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$o(o,r,t+1/3),this.g=$o(o,r,t),this.b=$o(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const i=af[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ce.workingToColorSpace(Ve.copy(this),t),Math.round(se(Ve.r*255,0,255))*65536+Math.round(se(Ve.g*255,0,255))*256+Math.round(se(Ve.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Ve.copy(this),e);const i=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ie){ce.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,i=Ve.g,s=Ve.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(hr);const i=Po(ei.h,hr.h,e),s=Po(ei.s,hr.s,e),r=Po(ei.l,hr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Xt;Xt.NAMES=af;let md=0;class gs extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=as,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Pa,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(i.blending=this.blending),this.side!==li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ra&&(i.blendSrc=this.blendSrc),this.blendDst!==Pa&&(i.blendDst=this.blendDst),this.blendEquation!==Ai&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class mn extends gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new C,dr=new ut;let gd=0;class Ae{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dl,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=An(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dl&&(t.usage=this.usage),t}}class lf extends Ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class cf extends Ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ne extends Ae{constructor(t,e,i){super(new Float32Array(t),e,i)}}let _d=0;const cn=new _e,qo=new He,Ji=new C,rn=new Fi,Ss=new Fi,Ne=new C;class Me extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sf(t)?cf:lf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return qo.lookAt(t),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(rn.min,Ss.min),rn.expandByPoint(Ne),Ne.addVectors(rn.max,Ss.max),rn.expandByPoint(Ne)):(rn.expandByPoint(Ss.min),rn.expandByPoint(Ss.max))}rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Ne.fromBufferAttribute(a,l),c&&(Ji.fromBufferAttribute(t,l),Ne.add(Ji)),s=Math.max(s,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new C,c[R]=new C;const l=new C,f=new C,h=new C,d=new ut,u=new ut,g=new ut,_=new C,m=new C;function p(R,S,b){l.fromBufferAttribute(i,R),f.fromBufferAttribute(i,S),h.fromBufferAttribute(i,b),d.fromBufferAttribute(r,R),u.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),f.sub(l),h.sub(l),u.sub(d),g.sub(d);const D=1/(u.x*g.y-g.x*u.y);isFinite(D)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(D),m.copy(h).multiplyScalar(u.x).addScaledVector(f,-g.x).multiplyScalar(D),a[R].add(_),a[S].add(_),a[b].add(_),c[R].add(m),c[S].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,S=v.length;R<S;++R){const b=v[R],D=b.start,O=b.count;for(let H=D,W=D+O;H<W;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const y=new C,x=new C,T=new C,M=new C;function E(R){T.fromBufferAttribute(s,R),M.copy(T);const S=a[R];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(M,S);const D=x.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,D)}for(let R=0,S=v.length;R<S;++R){const b=v[R],D=b.start,O=b.count;for(let H=D,W=D+O;H<W;H+=3)E(t.getX(H+0)),E(t.getX(H+1)),E(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,f=new C,h=new C;if(t)for(let d=0,u=t.count;d<u;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){const l=a.array,f=a.itemSize,h=a.normalized,d=new l.constructor(c.length*f);let u=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*f;for(let p=0;p<f;p++)d[g++]=l[u++]}return new Ae(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){const d=l[f],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,d=l.length;h<d;h++){const u=l[h];f.push(u.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(e))}const r=t.morphAttributes;for(const l in r){const f=[],h=r[l];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,f=o.length;l<f;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mc=new _e,yi=new ld,pr=new Bl,bc=new C,mr=new C,gr=new C,_r=new C,Yo=new C,vr=new C,Sc=new C,yr=new C;class L extends He{constructor(t=new Me,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],h=r[c];f!==0&&(Yo.fromBufferAttribute(h,t),o?vr.addScaledVector(Yo,f):vr.addScaledVector(Yo.sub(e),f))}e.add(vr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(pr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(pr,bc)===null||yi.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Mc.copy(r).invert(),yi.copy(t.ray).applyMatrix4(Mc),!(i.boundingBox!==null&&yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let x=v,T=y;x<T;x+=3){const M=a.getX(x),E=a.getX(x+1),R=a.getX(x+2);s=xr(this,p,t,i,l,f,h,M,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=xr(this,o,t,i,l,f,h,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,u.start),y=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let x=v,T=y;x<T;x+=3){const M=x,E=x+1,R=x+2;s=xr(this,p,t,i,l,f,h,M,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const v=m,y=m+1,x=m+2;s=xr(this,o,t,i,l,f,h,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function vd(n,t,e,i,s,r,o,a){let c;if(t.side===Xe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===li,a),c===null)return null;yr.copy(a),yr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(yr);return l<e.near||l>e.far?null:{distance:l,point:yr.clone(),object:n}}function xr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,mr),n.getVertexPosition(c,gr),n.getVertexPosition(l,_r);const f=vd(n,t,e,i,mr,gr,_r,Sc);if(f){const h=new C;dn.getBarycoord(Sc,mr,gr,_r,h),s&&(f.uv=dn.getInterpolatedAttribute(s,a,c,l,h,new ut)),r&&(f.uv1=dn.getInterpolatedAttribute(r,a,c,l,h,new ut)),o&&(f.normal=dn.getInterpolatedAttribute(o,a,c,l,h,new C),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new C,materialIndex:0};dn.getNormal(mr,gr,_r,d.normal),f.face=d,f.barycoord=h}return f}class qn extends Me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],h=[];let d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(h,2));function g(_,m,p,v,y,x,T,M,E,R,S){const b=x/E,D=T/R,O=x/2,H=T/2,W=M/2,I=E+1,N=R+1;let k=0,z=0;const J=new C;for(let rt=0;rt<N;rt++){const at=rt*D-H;for(let bt=0;bt<I;bt++){const Dt=bt*b-O;J[_]=Dt*v,J[m]=at*y,J[p]=W,l.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[p]=M>0?1:-1,f.push(J.x,J.y,J.z),h.push(bt/E),h.push(1-rt/R),k+=1}}for(let rt=0;rt<R;rt++)for(let at=0;at<E;at++){const bt=d+at+I*rt,Dt=d+at+I*(rt+1),Bt=d+(at+1)+I*(rt+1),Gt=d+(at+1)+I*rt;c.push(bt,Dt,Gt),c.push(Dt,Bt,Gt),z+=6}a.addGroup(u,z,S),u+=z,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function qe(n){const t={};for(let e=0;e<n.length;e++){const i=ds(n[e]);for(const s in i)t[s]=i[s]}return t}function yd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const xd={clone:ds,merge:qe};var Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ff extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new C,wc=new ut,Ec=new ut;class yn extends ff{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pl*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,wc,Ec),e.subVectors(Ec,wc)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ro*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ki=-90,Qi=1;class Sd extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(Ki,Qi,t,e);s.layers=this.layers,this.add(s);const r=new yn(Ki,Qi,t,e);r.layers=this.layers,this.add(r);const o=new yn(Ki,Qi,t,e);o.layers=this.layers,this.add(o);const a=new yn(Ki,Qi,t,e);a.layers=this.layers,this.add(a);const c=new yn(Ki,Qi,t,e);c.layers=this.layers,this.add(c);const l=new yn(Ki,Qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class hf extends ze{constructor(t=[],e=us,i,s,r,o,a,c,l,f){super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wd extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new hf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:oi});r.uniforms.tEquirect.value=e;const o=new L(s,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Pn),new Sd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Pt extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ed={type:"move"};class Zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Td extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ad{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dl,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $e=new C;class uo{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=An(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new uo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class tr extends gs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ts;const ws=new C,es=new C,ns=new C,is=new ut,Es=new ut,df=new _e,Mr=new C,Ts=new C,br=new C,Tc=new ut,Jo=new ut,Ac=new ut;class xo extends He{constructor(t=new tr){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new Me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ad(e,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new uo(i,3,0,!1)),ts.setAttribute("uv",new uo(i,2,3,!1))}this.geometry=ts,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),es.setFromMatrixScale(this.matrixWorld),df.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&es.multiplyScalar(-ns.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Sr(Mr.set(-.5,-.5,0),ns,o,es,s,r),Sr(Ts.set(.5,-.5,0),ns,o,es,s,r),Sr(br.set(.5,.5,0),ns,o,es,s,r),Tc.set(0,0),Jo.set(1,0),Ac.set(1,1);let a=t.ray.intersectTriangle(Mr,Ts,br,!1,ws);if(a===null&&(Sr(Ts.set(-.5,.5,0),ns,o,es,s,r),Jo.set(0,1),a=t.ray.intersectTriangle(Mr,br,Ts,!1,ws),a===null))return;const c=t.ray.origin.distanceTo(ws);c<t.near||c>t.far||e.push({distance:c,point:ws.clone(),uv:dn.getInterpolation(ws,Mr,Ts,br,Tc,Jo,Ac,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Sr(n,t,e,i,s,r){is.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Es.x=r*is.x-s*is.y,Es.y=s*is.x+r*is.y):Es.copy(is),n.copy(t),n.x+=Es.x,n.y+=Es.y,n.applyMatrix4(df)}class Rd extends ze{constructor(t=null,e=1,i=1,s,r,o,a,c,l=tn,f=tn,h,d){super(null,o,a,c,l,f,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class QS extends Ae{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ko=new C,Pd=new C,Cd=new te;class En{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ko.subVectors(i,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ko),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Cd.getNormalMatrix(t),s=this.coplanarPoint(Ko).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Bl,Id=new ut(.5,.5),wr=new C;class Hl{constructor(t=new En,e=new En,i=new En,s=new En,r=new En,o=new En){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Cn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],h=r[5],d=r[6],u=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,u-f,p-g,T-v).normalize(),s[1].setComponents(l+o,u+f,p+g,T+v).normalize(),s[2].setComponents(l+a,u+h,p+_,T+y).normalize(),s[3].setComponents(l-a,u-h,p-_,T-y).normalize(),i)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,u-d,p-m,T-x).normalize();else if(s[4].setComponents(l-c,u-d,p-m,T-x).normalize(),e===Cn)s[5].setComponents(l+c,u+d,p+m,T+x).normalize();else if(e===lo)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){xi.center.set(0,0,0);const e=Id.distanceTo(t.center);return xi.radius=.7071067811865476+e,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(wr.x=s.normal.x>0?t.max.x:t.min.x,wr.y=s.normal.y>0?t.max.y:t.min.y,wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mo extends ze{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pf extends ze{constructor(t,e,i=Li,s,r,o,a=tn,c=tn,l,f=Xs,h=1){if(f!==Xs&&f!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class mf extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Oe extends Me{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],f=e/2,h=Math.PI/2*t,d=e,u=2*h+d,g=i*2+r,_=s+1,m=new C,p=new C;for(let v=0;v<=g;v++){let y=0,x=0,T=0,M=0;if(v<=i){const S=v/i,b=S*Math.PI/2;x=-f-t*Math.cos(b),T=t*Math.sin(b),M=-t*Math.cos(b),y=S*h}else if(v<=i+r){const S=(v-i)/r;x=-f+S*e,T=t,M=0,y=h+S*d}else{const S=(v-i-r)/i,b=S*Math.PI/2;x=f+t*Math.sin(b),T=t*Math.cos(b),M=t*Math.sin(b),y=h+d+S*h}const E=Math.max(0,Math.min(1,y/u));let R=0;v===0?R=.5/s:v===g&&(R=-.5/s);for(let S=0;S<=s;S++){const b=S/s,D=b*Math.PI*2,O=Math.sin(D),H=Math.cos(D);p.x=-T*H,p.y=x,p.z=T*O,a.push(p.x,p.y,p.z),m.set(-T*H,M,T*O),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+R,E)}if(v>0){const S=(v-1)*_;for(let b=0;b<s;b++){const D=S+b,O=S+b+1,H=v*_+b,W=v*_+b+1;o.push(D,O,H),o.push(O,W,H)}}}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Fe extends Me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new C,f=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const u=i+h/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qe extends Me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const f=[],h=[],d=[],u=[];let g=0;const _=[],m=i/2;let p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function v(){const x=new C,T=new C;let M=0;const E=(e-t)/i;for(let R=0;R<=r;R++){const S=[],b=R/r,D=b*(e-t)+t;for(let O=0;O<=s;O++){const H=O/s,W=H*c+a,I=Math.sin(W),N=Math.cos(W);T.x=D*I,T.y=-b*i+m,T.z=D*N,h.push(T.x,T.y,T.z),x.set(I,E,N).normalize(),d.push(x.x,x.y,x.z),u.push(H,1-b),S.push(g++)}_.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const b=_[S][R],D=_[S+1][R],O=_[S+1][R+1],H=_[S][R+1];(t>0||S!==0)&&(f.push(b,D,H),M+=3),(e>0||S!==r-1)&&(f.push(D,O,H),M+=3)}l.addGroup(p,M,0),p+=M}function y(x){const T=g,M=new ut,E=new C;let R=0;const S=x===!0?t:e,b=x===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*b,0),d.push(0,b,0),u.push(.5,.5),g++;const D=g;for(let O=0;O<=s;O++){const W=O/s*c+a,I=Math.cos(W),N=Math.sin(W);E.x=S*N,E.y=m*b,E.z=S*I,h.push(E.x,E.y,E.z),d.push(0,b,0),M.x=I*.5+.5,M.y=N*.5*b+.5,u.push(M.x,M.y),g++}for(let O=0;O<s;O++){const H=T+O,W=D+O;x===!0?f.push(W,W+1,H):f.push(W+1,W,H),R+=3}l.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bo extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new C,x=new C,T=new C;for(let M=0;M<e.length;M+=3)u(e[M+0],y),u(e[M+1],x),u(e[M+2],T),c(y,x,T,v)}function c(v,y,x,T){const M=T+1,E=[];for(let R=0;R<=M;R++){E[R]=[];const S=v.clone().lerp(x,R/M),b=y.clone().lerp(x,R/M),D=M-R;for(let O=0;O<=D;O++)O===0&&R===M?E[R][O]=S:E[R][O]=S.clone().lerp(b,O/D)}for(let R=0;R<M;R++)for(let S=0;S<2*(M-R)-1;S++){const b=Math.floor(S/2);S%2===0?(d(E[R][b+1]),d(E[R+1][b]),d(E[R][b])):(d(E[R][b+1]),d(E[R+1][b+1]),d(E[R+1][b]))}}function l(v){const y=new C;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function f(){const v=new C;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const x=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(x,1-T)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],T=o[v+4],M=Math.max(y,x,T),E=Math.min(y,x,T);M>.9&&E<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,y){const x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const v=new C,y=new C,x=new C,T=new C,M=new ut,E=new ut,R=new ut;for(let S=0,b=0;S<r.length;S+=9,b+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),M.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),T.copy(v).add(y).add(x).divideScalar(3);const D=m(T);_(M,b+0,v,D),_(E,b+2,y,D),_(R,b+4,x,D)}}function _(v,y,x,T){T<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.vertices,t.indices,t.radius,t.details)}}class bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const f=i[s],d=i[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ut:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new C,s=[],r=[],o=[],a=new C,c=new _e;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE;const f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Gl extends bn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*f-u*h+this.aX,l=d*h+u*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Dd extends Gl{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let d=(o-r)/l-(a-r)/(l+f)+(a-o)/f,u=(a-o)/f-(c-o)/(f+h)+(c-a)/h;d*=f,u*=f,s(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Er=new C,Qo=new Vl,ta=new Vl,ea=new Vl;class di extends bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new C){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Er.subVectors(s[0],s[1]).add(s[0]),l=Er);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Er.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Er),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(f),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Qo.initNonuniformCatmullRom(l.x,h.x,d.x,f.x,g,_,m),ta.initNonuniformCatmullRom(l.y,h.y,d.y,f.y,g,_,m),ea.initNonuniformCatmullRom(l.z,h.z,d.z,f.z,g,_,m)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(l.x,h.x,d.x,f.x,this.tension),ta.initCatmullRom(l.y,h.y,d.y,f.y,this.tension),ea.initCatmullRom(l.z,h.z,d.z,f.z,this.tension));return i.set(Qo.calc(c),ta.calc(c),ea.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Rc(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Ld(n,t){const e=1-n;return e*e*t}function Ud(n,t){return 2*(1-n)*n*t}function Nd(n,t){return n*n*t}function zs(n,t,e,i){return Ld(n,t)+Ud(n,e)+Nd(n,i)}function Od(n,t){const e=1-n;return e*e*e*t}function zd(n,t){const e=1-n;return 3*e*e*n*t}function Fd(n,t){return 3*(1-n)*n*n*t}function kd(n,t){return n*n*n*t}function Fs(n,t,e,i,s){return Od(n,t)+zd(n,e)+Fd(n,i)+kd(n,s)}class gf extends bn{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fs(t,s.x,r.x,o.x,a.x),Fs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bd extends bn{constructor(t=new C,e=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new C){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fs(t,s.x,r.x,o.x,a.x),Fs(t,s.y,r.y,o.y,a.y),Fs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _f extends bn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hd extends bn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vf extends bn{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(zs(t,s.x,r.x,o.x),zs(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wl extends bn{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(zs(t,s.x,r.x,o.x),zs(t,s.y,r.y,o.y),zs(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yf extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Rc(a,c.x,l.x,f.x,h.x),Rc(a,c.y,l.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var fo=Object.freeze({__proto__:null,ArcCurve:Dd,CatmullRomCurve3:di,CubicBezierCurve:gf,CubicBezierCurve3:Bd,EllipseCurve:Gl,LineCurve:_f,LineCurve3:Hd,QuadraticBezierCurve:vf,QuadraticBezierCurve3:Wl,SplineCurve:yf});class Gd extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new fo[s.type]().fromJSON(s))}return this}}class ml extends Gd{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new _f(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new vf(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new gf(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new yf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Gl(t,e,i,s,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class pi extends ml{constructor(t){super(t),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new ml().fromJSON(s))}return this}}function Vd(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=xf(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=qd(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let f=-1/0,h=-1/0;for(let d=e;d<s;d+=e){const u=n[d],g=n[d+1];u<a&&(a=u),g<c&&(c=g),u>f&&(f=u),g>h&&(h=g)}l=Math.max(f-a,h-c),l=l!==0?32767/l:0}return qs(r,o,e,a,c,l,0),o}function xf(n,t,e,i,s){let r;if(s===rp(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Pc(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Pc(o/i|0,n[o],n[o+1],r);return r&&ps(r,r.next)&&(Zs(r),r=r.next),r}function Ni(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ps(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Zs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function qs(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Qd(n,i,s,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Xd(n,i,s,r):Wd(n)){t.push(c.i,n.i,l.i),Zs(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=jd(Ni(n),t),qs(n,t,e,i,s,r,2)):o===2&&$d(n,t,e,i,s,r):qs(Ni(n),t,e,i,s,r,1);break}}}function Wd(n){const t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,f=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),u=Math.max(a,c,l);let g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=d&&g.y>=h&&g.y<=u&&Us(s,a,r,c,o,l,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xd(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Ee(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,f=s.y,h=r.y,d=o.y,u=Math.min(a,c,l),g=Math.min(f,h,d),_=Math.max(a,c,l),m=Math.max(f,h,d),p=gl(u,g,t,e,i),v=gl(_,m,t,e,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=v;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Us(a,f,c,h,l,d,y.x,y.y)&&Ee(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=u&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Us(a,f,c,h,l,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Us(a,f,c,h,l,d,y.x,y.y)&&Ee(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=u&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Us(a,f,c,h,l,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function jd(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ps(i,s)&&bf(i,e,e.next,s)&&Ys(i,s)&&Ys(s,i)&&(t.push(i.i,e.i,s.i),Zs(e),Zs(e.next),e=n=s),e=e.next}while(e!==n);return Ni(e)}function $d(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&np(o,a)){let c=Sf(o,a);o=Ni(o,o.next),c=Ni(c,c.next),qs(o,t,e,i,s,r,0),qs(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function qd(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=xf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(ep(l))}s.sort(Yd);for(let r=0;r<s.length;r++)e=Zd(s[r],e);return e}function Yd(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Zd(n,t){const e=Jd(n,t);if(!e)return t;const i=Sf(e,n);return Ni(i,i.next),Ni(e,e.next)}function Jd(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(ps(n,e))return e;do{if(ps(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Mf(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const h=Math.abs(s-e.y)/(i-e.x);Ys(e,n)&&(h<f||h===f&&(e.x>o.x||e.x===o.x&&Kd(o,e)))&&(o=e,f=h)}e=e.next}while(e!==a);return o}function Kd(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function Qd(n,t,e,i){let s=n;do s.z===0&&(s.z=gl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tp(s)}function tp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function gl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ep(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Us(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Mf(n,t,e,i,s,r,o,a)}function np(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ip(n,t)&&(Ys(n,t)&&Ys(t,n)&&sp(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||ps(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ps(n,t){return n.x===t.x&&n.y===t.y}function bf(n,t,e,i){const s=Ar(Ee(n,t,e)),r=Ar(Ee(n,t,i)),o=Ar(Ee(e,i,n)),a=Ar(Ee(e,i,t));return!!(s!==r&&o!==a||s===0&&Tr(n,e,t)||r===0&&Tr(n,i,t)||o===0&&Tr(e,n,i)||a===0&&Tr(e,t,i))}function Tr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ar(n){return n>0?1:n<0?-1:0}function ip(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&bf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ys(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function sp(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Sf(n,t){const e=_l(n.i,n.x,n.y),i=_l(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Pc(n,t,e,i){const s=_l(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Zs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _l(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rp(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class op{static triangulate(t,e,i=2){return Vd(t,e,i)}}class Wn{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Wn.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Cc(t),Ic(i,t);let o=t.length;e.forEach(Cc);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ic(i,e[c]);const a=op.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Cc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ic(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ki extends Me{constructor(t=new pi([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ap;let y,x=!1,T,M,E,R;p&&(y=p.getSpacedPoints(f),x=!0,d=!1,T=p.computeFrenetFrames(f,!1),M=new C,E=new C,R=new C),d||(m=0,u=0,g=0,_=0);const S=a.extractPoints(l);let b=S.shape;const D=S.holes;if(!Wn.isClockWise(b)){b=b.reverse();for(let it=0,et=D.length;it<et;it++){const Q=D[it];Wn.isClockWise(Q)&&(D[it]=Q.reverse())}}function H(it){const Q=10000000000000001e-36;let tt=it[0];for(let gt=1;gt<=it.length;gt++){const ct=gt%it.length,ft=it[ct],Ft=ft.x-tt.x,j=ft.y-tt.y,A=Ft*Ft+j*j,w=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(tt.x),Math.abs(tt.y)),B=Q*w*w;if(A<=B){it.splice(ct,1),gt--;continue}tt=ft}}H(b),D.forEach(H);const W=D.length,I=b;for(let it=0;it<W;it++){const et=D[it];b=b.concat(et)}function N(it,et,Q){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(et,Q)}const k=b.length;function z(it,et,Q){let tt,gt,ct;const ft=it.x-et.x,Ft=it.y-et.y,j=Q.x-it.x,A=Q.y-it.y,w=ft*ft+Ft*Ft,B=ft*A-Ft*j;if(Math.abs(B)>Number.EPSILON){const X=Math.sqrt(w),nt=Math.sqrt(j*j+A*A),Y=et.x-Ft/X,It=et.y+ft/X,_t=Q.x-A/nt,Nt=Q.y+j/nt,Ot=((_t-Y)*A-(Nt-It)*j)/(ft*A-Ft*j);tt=Y+ft*Ot-it.x,gt=It+Ft*Ot-it.y;const ht=tt*tt+gt*gt;if(ht<=2)return new ut(tt,gt);ct=Math.sqrt(ht/2)}else{let X=!1;ft>Number.EPSILON?j>Number.EPSILON&&(X=!0):ft<-Number.EPSILON?j<-Number.EPSILON&&(X=!0):Math.sign(Ft)===Math.sign(A)&&(X=!0),X?(tt=-Ft,gt=ft,ct=Math.sqrt(w)):(tt=ft,gt=Ft,ct=Math.sqrt(w/2))}return new ut(tt/ct,gt/ct)}const J=[];for(let it=0,et=I.length,Q=et-1,tt=it+1;it<et;it++,Q++,tt++)Q===et&&(Q=0),tt===et&&(tt=0),J[it]=z(I[it],I[Q],I[tt]);const rt=[];let at,bt=J.concat();for(let it=0,et=W;it<et;it++){const Q=D[it];at=[];for(let tt=0,gt=Q.length,ct=gt-1,ft=tt+1;tt<gt;tt++,ct++,ft++)ct===gt&&(ct=0),ft===gt&&(ft=0),at[tt]=z(Q[tt],Q[ct],Q[ft]);rt.push(at),bt=bt.concat(at)}let Dt;if(m===0)Dt=Wn.triangulateShape(I,D);else{const it=[],et=[];for(let Q=0;Q<m;Q++){const tt=Q/m,gt=u*Math.cos(tt*Math.PI/2),ct=g*Math.sin(tt*Math.PI/2)+_;for(let ft=0,Ft=I.length;ft<Ft;ft++){const j=N(I[ft],J[ft],ct);wt(j.x,j.y,-gt),tt===0&&it.push(j)}for(let ft=0,Ft=W;ft<Ft;ft++){const j=D[ft];at=rt[ft];const A=[];for(let w=0,B=j.length;w<B;w++){const X=N(j[w],at[w],ct);wt(X.x,X.y,-gt),tt===0&&A.push(X)}tt===0&&et.push(A)}}Dt=Wn.triangulateShape(it,et)}const Bt=Dt.length,Gt=g+_;for(let it=0;it<k;it++){const et=d?N(b[it],bt[it],Gt):b[it];x?(E.copy(T.normals[0]).multiplyScalar(et.x),M.copy(T.binormals[0]).multiplyScalar(et.y),R.copy(y[0]).add(E).add(M),wt(R.x,R.y,R.z)):wt(et.x,et.y,0)}for(let it=1;it<=f;it++)for(let et=0;et<k;et++){const Q=d?N(b[et],bt[et],Gt):b[et];x?(E.copy(T.normals[it]).multiplyScalar(Q.x),M.copy(T.binormals[it]).multiplyScalar(Q.y),R.copy(y[it]).add(E).add(M),wt(R.x,R.y,R.z)):wt(Q.x,Q.y,h/f*it)}for(let it=m-1;it>=0;it--){const et=it/m,Q=u*Math.cos(et*Math.PI/2),tt=g*Math.sin(et*Math.PI/2)+_;for(let gt=0,ct=I.length;gt<ct;gt++){const ft=N(I[gt],J[gt],tt);wt(ft.x,ft.y,h+Q)}for(let gt=0,ct=D.length;gt<ct;gt++){const ft=D[gt];at=rt[gt];for(let Ft=0,j=ft.length;Ft<j;Ft++){const A=N(ft[Ft],at[Ft],tt);x?wt(A.x,A.y+y[f-1].y,y[f-1].x+Q):wt(A.x,A.y,h+Q)}}}Z(),K();function Z(){const it=s.length/3;if(d){let et=0,Q=k*et;for(let tt=0;tt<Bt;tt++){const gt=Dt[tt];Tt(gt[2]+Q,gt[1]+Q,gt[0]+Q)}et=f+m*2,Q=k*et;for(let tt=0;tt<Bt;tt++){const gt=Dt[tt];Tt(gt[0]+Q,gt[1]+Q,gt[2]+Q)}}else{for(let et=0;et<Bt;et++){const Q=Dt[et];Tt(Q[2],Q[1],Q[0])}for(let et=0;et<Bt;et++){const Q=Dt[et];Tt(Q[0]+k*f,Q[1]+k*f,Q[2]+k*f)}}i.addGroup(it,s.length/3-it,0)}function K(){const it=s.length/3;let et=0;yt(I,et),et+=I.length;for(let Q=0,tt=D.length;Q<tt;Q++){const gt=D[Q];yt(gt,et),et+=gt.length}i.addGroup(it,s.length/3-it,1)}function yt(it,et){let Q=it.length;for(;--Q>=0;){const tt=Q;let gt=Q-1;gt<0&&(gt=it.length-1);for(let ct=0,ft=f+m*2;ct<ft;ct++){const Ft=k*ct,j=k*(ct+1),A=et+tt+Ft,w=et+gt+Ft,B=et+gt+j,X=et+tt+j;Zt(A,w,B,X)}}}function wt(it,et,Q){c.push(it),c.push(et),c.push(Q)}function Tt(it,et,Q){ae(it),ae(et),ae(Q);const tt=s.length/3,gt=v.generateTopUV(i,s,tt-3,tt-2,tt-1);U(gt[0]),U(gt[1]),U(gt[2])}function Zt(it,et,Q,tt){ae(it),ae(et),ae(tt),ae(et),ae(Q),ae(tt);const gt=s.length/3,ct=v.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);U(ct[0]),U(ct[1]),U(ct[3]),U(ct[1]),U(ct[2]),U(ct[3])}function ae(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function U(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return lp(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fo[s.type]().fromJSON(s)),new ki(i,t.options)}}const ap={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new ut(r,o),new ut(a,c),new ut(l,f)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],f=t[i*3+1],h=t[i*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-h),new ut(d,1-g),new ut(_,1-p)]:[new ut(a,1-c),new ut(f,1-h),new ut(u,1-g),new ut(m,1-p)]}};function lp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class er extends bo{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new er(t.radius,t.detail)}}class Yn extends Me{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/e,h=new C,d=new ut,u=new C,g=new C,_=new C;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(g)}for(let v=0;v<=e;v++){const y=i+v*f*s,x=Math.sin(y),T=Math.cos(y);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*x,h.y=t[M].y,h.z=t[M].x*T,o.push(h.x,h.y,h.z),d.x=v/e,d.y=M/(t.length-1),a.push(d.x,d.y);const E=c[3*M+0]*x,R=c[3*M+1],S=c[3*M+0]*T;l.push(E,R,S)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){const x=y+v*t.length,T=x,M=x+t.length,E=x+t.length+1,R=x+1;r.push(T,M,R),r.push(E,R,M)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.points,t.segments,t.phiStart,t.phiLength)}}class So extends bo{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new So(t.radius,t.detail)}}class Ce extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,h=t/a,d=e/c,u=[],g=[],_=[],m=[];for(let p=0;p<f;p++){const v=p*d-o;for(let y=0;y<l;y++){const x=y*h-r;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const y=v+l*p,x=v+l*(p+1),T=v+1+l*(p+1),M=v+1+l*p;u.push(y,x,M),u.push(x,T,M)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ce(t.width,t.height,t.widthSegments,t.heightSegments)}}class Oi extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],f=[];let h=t;const d=(e-t)/s,u=new C,g=new ut;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*o;u.x=h*Math.cos(p),u.y=h*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,f.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const v=p+m,y=v,x=v+i+1,T=v+i+2,M=v+1;a.push(y,x,M),a.push(x,T,M)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xl extends Me{constructor(t=new pi([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function l(f){const h=s.length/3,d=f.extractPoints(e);let u=d.shape;const g=d.holes;Wn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];Wn.isClockWise(v)===!0&&(g[m]=v.reverse())}const _=Wn.triangulateShape(u,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];u=u.concat(v)}for(let m=0,p=u.length;m<p;m++){const v=u[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=_.length;m<p;m++){const v=_[m],y=v[0]+h,x=v[1]+h,T=v[2]+h;i.push(y,x,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return cp(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new Xl(i,t.curveSegments)}}function cp(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Kt extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const f=[],h=new C,d=new C,u=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const v=[],y=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const M=T/e;h.x=-t*Math.cos(s+M*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+M*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(M+x,1-y),v.push(l++)}f.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){const y=f[p][v+1],x=f[p][v],T=f[p+1][v],M=f[p+1][v+1];(p!==0||o>0)&&u.push(y,x,M),(p!==i-1||c<Math.PI)&&u.push(x,T,M)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class on extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],f=new C,h=new C,d=new C;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){const _=g/s*r,m=u/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){const _=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,v=(s+1)*u+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Sn extends Me{constructor(t=new Wl(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,c=new C,l=new ut;let f=new C;const h=[],d=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),p()}function m(y){f=t.getPointAt(y/e,f);const x=o.normals[y],T=o.binormals[y];for(let M=0;M<=s;M++){const E=M/s*Math.PI*2,R=Math.sin(E),S=-Math.cos(E);c.x=S*x.x+R*T.x,c.y=S*x.y+R*T.y,c.z=S*x.z+R*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){const T=(s+1)*(y-1)+(x-1),M=(s+1)*y+(x-1),E=(s+1)*y+x,R=(s+1)*(y-1)+x;g.push(T,M,R),g.push(M,E,R)}}function v(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)l.x=y/e,l.y=x/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Sn(new fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class wf extends gs{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Xt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ef,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class up extends gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fp extends gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ef extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const na=new _e,Dc=new C,Lc=new C;class hp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hl,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Dc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class jl extends ff{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class dp extends hp{constructor(){super(new jl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pp extends Ef{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new dp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class mp extends Ef{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class t2 extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class gp extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Uc(n,t,e,i){const s=_p(i);switch(e){case Ku:return n*t;case Nl:return n*t/s.components*s.byteLength;case Ol:return n*t/s.components*s.byteLength;case tf:return n*t*2/s.components*s.byteLength;case zl:return n*t*2/s.components*s.byteLength;case Qu:return n*t*3/s.components*s.byteLength;case Mn:return n*t*4/s.components*s.byteLength;case Fl:return n*t*4/s.components*s.byteLength;case Qr:case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ba:case Ga:return Math.max(n,16)*Math.max(t,8)/4;case ka:case Ha:return Math.max(n,8)*Math.max(t,8)/2;case Va:case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ol:case al:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cl:case ul:return Math.ceil(n/4)*Math.ceil(t/4)*8;case fl:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _p(n){switch(n){case In:case qu:return{byteLength:1,components:1};case Vs:case Yu:case Qs:return{byteLength:2,components:1};case Ll:case Ul:return{byteLength:2,components:4};case Li:case Dl:case Vn:return{byteLength:4,components:1};case Zu:case Ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);function Tf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function vp(n){const t=new WeakMap;function e(a,c){const l=a.array,f=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,f),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){const f=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,f);else{h.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<h.length;u++){const g=h[d],_=h[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let u=0,g=h.length;u<g;u++){const _=h[u];n.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dp=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Gp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Vp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Wp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,f0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,_0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,v0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,im=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Om=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,km=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bm=`#define PHONG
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
}`,Hm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jm=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zm=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:yp,alphahash_pars_fragment:xp,alphamap_fragment:Mp,alphamap_pars_fragment:bp,alphatest_fragment:Sp,alphatest_pars_fragment:wp,aomap_fragment:Ep,aomap_pars_fragment:Tp,batching_pars_vertex:Ap,batching_vertex:Rp,begin_vertex:Pp,beginnormal_vertex:Cp,bsdfs:Ip,iridescence_fragment:Dp,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Op,clipping_planes_vertex:zp,color_fragment:Fp,color_pars_fragment:kp,color_pars_vertex:Bp,color_vertex:Hp,common:Gp,cube_uv_reflection_fragment:Vp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:jp,emissivemap_fragment:$p,emissivemap_pars_fragment:qp,colorspace_fragment:Yp,colorspace_pars_fragment:Zp,envmap_fragment:Jp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:Qp,envmap_pars_vertex:t0,envmap_physical_pars_fragment:f0,envmap_vertex:e0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:r0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:a0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:u0,lights_toon_fragment:h0,lights_toon_pars_fragment:d0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:_0,lights_fragment_begin:v0,lights_fragment_maps:y0,lights_fragment_end:x0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:w0,map_fragment:E0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:R0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:C0,morphinstance_vertex:I0,morphcolor_vertex:D0,morphnormal_vertex:L0,morphtarget_pars_vertex:U0,morphtarget_vertex:N0,normal_fragment_begin:O0,normal_fragment_maps:z0,normal_pars_fragment:F0,normal_pars_vertex:k0,normal_vertex:B0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:j0,packing:$0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:Z0,dithering_pars_fragment:J0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:em,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:om,skinnormal_vertex:am,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:um,tonemapping_pars_fragment:fm,transmission_fragment:hm,transmission_pars_fragment:dm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:_m,background_vert:vm,background_frag:ym,backgroundCube_vert:xm,backgroundCube_frag:Mm,cube_vert:bm,cube_frag:Sm,depth_vert:wm,depth_frag:Em,distanceRGBA_vert:Tm,distanceRGBA_frag:Am,equirect_vert:Rm,equirect_frag:Pm,linedashed_vert:Cm,linedashed_frag:Im,meshbasic_vert:Dm,meshbasic_frag:Lm,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Om,meshmatcap_frag:zm,meshnormal_vert:Fm,meshnormal_frag:km,meshphong_vert:Bm,meshphong_frag:Hm,meshphysical_vert:Gm,meshphysical_frag:Vm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:jm,points_frag:$m,shadow_vert:qm,shadow_frag:Ym,sprite_vert:Zm,sprite_frag:Jm},xt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Tn={basic:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:qe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:qe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:qe([xt.points,xt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:qe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:qe([xt.common,xt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:qe([xt.sprite,xt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:qe([xt.common,xt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:qe([xt.lights,xt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Tn.physical={uniforms:qe([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Rr={r:0,b:0,g:0},Mi=new Dn,Km=new _e;function Qm(n,t,e,i,s,r,o){const a=new Xt(0);let c=r===!0?0:1,l,f,h=null,d=0,u=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const T=g(y);T===null?p(a,c):T&&T.isColor&&(p(T,1),x=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===yo)?(f===void 0&&(f=new L(new qn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:ds(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Mi.copy(x.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Mi)),f.material.toneMapped=ce.getTransfer(T.colorSpace)!==de,(h!==T||d!==T.version||u!==n.toneMapping)&&(f.material.needsUpdate=!0,h=T,d=T.version,u=n.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new L(new Ce(2,2),new ci({name:"BackgroundMaterial",uniforms:ds(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ce.getTransfer(T.colorSpace)!==de,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=T,d=T.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Rr,uf(n)),i.buffers.color.setClear(Rr.r,Rr.g,Rr.b,x,o)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:m,dispose:v}}function tg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(b,D,O,H,W){let I=!1;const N=h(H,O,D);r!==N&&(r=N,l(r.object)),I=u(b,H,O,W),I&&g(b,H,O,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,x(b,D,O,H),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function f(b){return n.deleteVertexArray(b)}function h(b,D,O){const H=O.wireframe===!0;let W=i[b.id];W===void 0&&(W={},i[b.id]=W);let I=W[D.id];I===void 0&&(I={},W[D.id]=I);let N=I[H];return N===void 0&&(N=d(c()),I[H]=N),N}function d(b){const D=[],O=[],H=[];for(let W=0;W<e;W++)D[W]=0,O[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:H,object:b,attributes:{},index:null}}function u(b,D,O,H){const W=r.attributes,I=D.attributes;let N=0;const k=O.getAttributes();for(const z in k)if(k[z].location>=0){const rt=W[z];let at=I[z];if(at===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),rt===void 0||rt.attribute!==at||at&&rt.data!==at.data)return!0;N++}return r.attributesNum!==N||r.index!==H}function g(b,D,O,H){const W={},I=D.attributes;let N=0;const k=O.getAttributes();for(const z in k)if(k[z].location>=0){let rt=I[z];rt===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor));const at={};at.attribute=rt,rt&&rt.data&&(at.data=rt.data),W[z]=at,N++}r.attributes=W,r.attributesNum=N,r.index=H}function _(){const b=r.newAttributes;for(let D=0,O=b.length;D<O;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){const O=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;O[b]=1,H[b]===0&&(n.enableVertexAttribArray(b),H[b]=1),W[b]!==D&&(n.vertexAttribDivisor(b,D),W[b]=D)}function v(){const b=r.newAttributes,D=r.enabledAttributes;for(let O=0,H=D.length;O<H;O++)D[O]!==b[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function y(b,D,O,H,W,I,N){N===!0?n.vertexAttribIPointer(b,D,O,W,I):n.vertexAttribPointer(b,D,O,H,W,I)}function x(b,D,O,H){_();const W=H.attributes,I=O.getAttributes(),N=D.defaultAttributeValues;for(const k in I){const z=I[k];if(z.location>=0){let J=W[k];if(J===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){const rt=J.normalized,at=J.itemSize,bt=t.get(J);if(bt===void 0)continue;const Dt=bt.buffer,Bt=bt.type,Gt=bt.bytesPerElement,Z=Bt===n.INT||Bt===n.UNSIGNED_INT||J.gpuType===Dl;if(J.isInterleavedBufferAttribute){const K=J.data,yt=K.stride,wt=J.offset;if(K.isInstancedInterleavedBuffer){for(let Tt=0;Tt<z.locationSize;Tt++)p(z.location+Tt,K.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Tt=0;Tt<z.locationSize;Tt++)m(z.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Tt=0;Tt<z.locationSize;Tt++)y(z.location+Tt,at/z.locationSize,Bt,rt,yt*Gt,(wt+at/z.locationSize*Tt)*Gt,Z)}else{if(J.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)p(z.location+K,J.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let K=0;K<z.locationSize;K++)m(z.location+K);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let K=0;K<z.locationSize;K++)y(z.location+K,at/z.locationSize,Bt,rt,at*Gt,at/z.locationSize*K*Gt,Z)}}else if(N!==void 0){const rt=N[k];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(z.location,rt);break;case 3:n.vertexAttrib3fv(z.location,rt);break;case 4:n.vertexAttrib4fv(z.location,rt);break;default:n.vertexAttrib1fv(z.location,rt)}}}}v()}function T(){R();for(const b in i){const D=i[b];for(const O in D){const H=D[O];for(const W in H)f(H[W].object),delete H[W];delete D[O]}delete i[b]}}function M(b){if(i[b.id]===void 0)return;const D=i[b.id];for(const O in D){const H=D[O];for(const W in H)f(H[W].object),delete H[W];delete D[O]}delete i[b.id]}function E(b){for(const D in i){const O=i[D];if(O[b.id]===void 0)continue;const H=O[b.id];for(const W in H)f(H[W].object),delete H[W];delete O[b.id]}}function R(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function eg(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),e.update(f,i,h))}function a(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let u=0;for(let g=0;g<h;g++)u+=f[g];e.update(u,i,1)}function c(l,f,h,d){if(h===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],f[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,f,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=f[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ng(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Mn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const R=E===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==In&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Vn&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:M}}function ig(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new En,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const u=h.length!==0||d||i!==0||s;return s=d,i=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,u){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{const v=r?0:i,y=v*4;let x=p.clippingState||null;c.value=x,x=f(g,d,y,u);for(let T=0;T!==y;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,d,u,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=u+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=u;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function sg(n){let t=new WeakMap;function e(o,a){return a===za?o.mapping=us:a===Fa&&(o.mapping=fs),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===za||a===Fa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new wd(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const rs=4,Nc=[.125,.215,.35,.446,.526,.582],Ri=20,ia=new jl,Oc=new Xt;let sa=null,ra=0,oa=0,aa=!1;const Ei=(1+Math.sqrt(5))/2,ss=1/Ei,zc=[new C(-Ei,ss,0),new C(Ei,ss,0),new C(-ss,0,Ei),new C(ss,0,Ei),new C(0,Ei,-ss),new C(0,Ei,ss),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],rg=new C;class Fc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=rg}=r;sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sa,ra,oa),this._renderer.xr.enabled=aa,t.scissorTest=!1,Pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Qs,format:Mn,colorSpace:hs,depthBuffer:!1},s=kc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kc(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=og(r)),this._blurMaterial=ag(r,t,e)}return s}_compileMaterial(t){const e=new L(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,i,s,r){const c=new yn(90,1,e,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Oc),h.toneMapping=ai,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new mn({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new L(new qn,_);let p=!1;const v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,p=!0):(_.color.copy(Oc),p=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[y]));const T=this._cubeSize;Pr(s,x*T,y>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=v}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===us||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new L(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Pr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ia)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zc[(s-r-1)%zc.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new L(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ri-1),_=r/g,m=isFinite(r)?1+Math.floor(f*_):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const p=[];let v=0;for(let E=0;E<Ri;++E){const R=E/_,S=Math.exp(-R*R/2);p.push(S),E===0?v+=S:E<m&&(v+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const x=this._sizeLods[s],T=3*x*(s>y-rs?s-y+rs:0),M=4*(this._cubeSize-x);Pr(e,T,M,3*x,2*x),c.setRenderTarget(e),c.render(h,ia)}}function og(n){const t=[],e=[],i=[];let s=n;const r=n-rs+1+Nc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-rs?c=Nc[o-n+rs-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),f=-l,h=1+l,d=[f,f,h,f,h,h,f,f,h,h,f,h],u=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*u),y=new Float32Array(m*g*u),x=new Float32Array(p*g*u);for(let M=0;M<u;M++){const E=M%3*2/3-1,R=M>2?0:-1,S=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];v.set(S,_*g*M),y.set(d,m*g*M);const b=[M,M,M,M,M,M];x.set(b,p*g*M)}const T=new Me;T.setAttribute("position",new Ae(v,_)),T.setAttribute("uv",new Ae(y,m)),T.setAttribute("faceIndex",new Ae(x,p)),t.push(T),s>rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function kc(n,t,e){const i=new Ui(n,t,e);return i.texture.mapping=yo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ag(n,t,e){const i=new Float32Array(Ri),s=new C(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Bc(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Hc(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function $l(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function lg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===za||c===Fa,f=c===us||c===fs;if(l||f){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Fc(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const u=a.image;return l&&u&&u.height>0||f&&u&&s(u)?(e===null&&(e=new Fc(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function cg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&$s("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ug(n,t,e,i){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(h){const d=[],u=h.index,g=h.attributes.position;let _=0;if(u!==null){const v=u.array;_=u.version;for(let y=0,x=v.length;y<x;y+=3){const T=v[y+0],M=v[y+1],E=v[y+2];d.push(T,M,M,E,E,T)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const T=y+0,M=y+1,E=y+2;d.push(T,M,M,E,E,T)}}else return;const m=new(sf(d)?cf:lf)(d,1);m.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function f(h){const d=r.get(h);if(d){const u=h.index;u!==null&&d.version<u.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function fg(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function l(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*o,g),e.update(u,i,g))}function f(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,i,1)}function h(d,u,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,u[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=u[v]*_[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function hg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dg(n,t,e){const i=new WeakMap,s=new xe;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let S=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;u===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const M=new Float32Array(x*T*4*h),E=new rf(M,x,T,h);E.type=Vn,E.needsUpdate=!0;const R=y*4;for(let b=0;b<h;b++){const D=m[b],O=p[b],H=v[b],W=x*T*4*b;for(let I=0;I<D.count;I++){const N=I*R;u===!0&&(s.fromBufferAttribute(D,I),M[W+N+0]=s.x,M[W+N+1]=s.y,M[W+N+2]=s.z,M[W+N+3]=0),g===!0&&(s.fromBufferAttribute(O,I),M[W+N+4]=s.x,M[W+N+5]=s.y,M[W+N+6]=s.z,M[W+N+7]=0),_===!0&&(s.fromBufferAttribute(H,I),M[W+N+8]=s.x,M[W+N+9]=s.y,M[W+N+10]=s.z,M[W+N+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new ut(x,T)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];const g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function pg(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Af=new ze,Gc=new pf(1,1),Rf=new rf,Pf=new od,Cf=new hf,Vc=[],Wc=[],Xc=new Float32Array(16),jc=new Float32Array(9),$c=new Float32Array(4);function _s(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wo(n,t){let e=Wc[t];e===void 0&&(e=new Int32Array(t),Wc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function _g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function yg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,i))return;$c.set(i),n.uniformMatrix2fv(this.addr,!1,$c),Ue(e,i)}}function xg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,i))return;jc.set(i),n.uniformMatrix3fv(this.addr,!1,jc),Ue(e,i)}}function Mg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Le(e,i))return;Xc.set(i),n.uniformMatrix4fv(this.addr,!1,Xc),Ue(e,i)}}function bg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function Eg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function Tg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function Rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function Pg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function Cg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Gc.compareFunction=nf,r=Gc):r=Af,e.setTexture2D(t||r,s)}function Ig(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Pf,s)}function Dg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Cf,s)}function Lg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Rf,s)}function Ug(n){switch(n){case 5126:return mg;case 35664:return gg;case 35665:return _g;case 35666:return vg;case 35674:return yg;case 35675:return xg;case 35676:return Mg;case 5124:case 35670:return bg;case 35667:case 35671:return Sg;case 35668:case 35672:return wg;case 35669:case 35673:return Eg;case 5125:return Tg;case 36294:return Ag;case 36295:return Rg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ng(n,t){n.uniform1fv(this.addr,t)}function Og(n,t){const e=_s(t,this.size,2);n.uniform2fv(this.addr,e)}function zg(n,t){const e=_s(t,this.size,3);n.uniform3fv(this.addr,e)}function Fg(n,t){const e=_s(t,this.size,4);n.uniform4fv(this.addr,e)}function kg(n,t){const e=_s(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Bg(n,t){const e=_s(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Hg(n,t){const e=_s(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Gg(n,t){n.uniform1iv(this.addr,t)}function Vg(n,t){n.uniform2iv(this.addr,t)}function Wg(n,t){n.uniform3iv(this.addr,t)}function Xg(n,t){n.uniform4iv(this.addr,t)}function jg(n,t){n.uniform1uiv(this.addr,t)}function $g(n,t){n.uniform2uiv(this.addr,t)}function qg(n,t){n.uniform3uiv(this.addr,t)}function Yg(n,t){n.uniform4uiv(this.addr,t)}function Zg(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Af,r[o])}function Jg(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pf,r[o])}function Kg(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Cf,r[o])}function Qg(n,t,e){const i=this.cache,s=t.length,r=wo(e,s);Le(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rf,r[o])}function t_(n){switch(n){case 5126:return Ng;case 35664:return Og;case 35665:return zg;case 35666:return Fg;case 35674:return kg;case 35675:return Bg;case 35676:return Hg;case 5124:case 35670:return Gg;case 35667:case 35671:return Vg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return jg;case 36294:return $g;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Qg}}class e_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ug(e.type)}}class n_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t_(e.type)}}class i_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const la=/(\w+)(\])?(\[|\.)?/g;function qc(n,t){n.seq.push(t),n.map[t.id]=t}function s_(n,t,e){const i=n.name,s=i.length;for(la.lastIndex=0;;){const r=la.exec(i),o=la.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qc(e,l===void 0?new e_(a,n,t):new n_(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new i_(a),qc(e,h)),e=h}}}class io{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);s_(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Yc(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const r_=37297;let o_=0;function a_(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Zc=new te;function l_(n){ce._getMatrix(Zc,ce.workingColorSpace,n);const t=`mat3( ${Zc.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case ao:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+a_(n.getShaderSource(t),a)}else return r}function c_(n,t){const e=l_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function u_(n,t){let e;switch(t){case Uh:e="Linear";break;case Nh:e="Reinhard";break;case Oh:e="Cineon";break;case zh:e="ACESFilmic";break;case kh:e="AgX";break;case Bh:e="Neutral";break;case Fh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Cr=new C;function f_(){ce.getLuminanceCoefficients(Cr);const n=Cr.x.toFixed(4),t=Cr.y.toFixed(4),e=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function d_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function p_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ns(n){return n!==""}function Kc(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(n){return n.replace(m_,__)}const g_=new Map;function __(n,t){let e=ee[t];if(e===void 0){const i=g_.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vl(e)}const v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(n){return n.replace(v_,y_)}function y_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function x_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===dh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function M_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case us:case fs:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function b_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fs&&(t="ENVMAP_MODE_REFRACTION"),t}function S_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ju:t="ENVMAP_BLENDING_MULTIPLY";break;case Dh:t="ENVMAP_BLENDING_MIX";break;case Lh:t="ENVMAP_BLENDING_ADD";break}return t}function w_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function E_(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=x_(e),l=M_(e),f=b_(e),h=S_(e),d=w_(e),u=h_(e),g=d_(r),_=s.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ns).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ns).join(`
`),p.length>0&&(p+=`
`)):(m=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),p=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?ee.tonemapping_pars_fragment:"",e.toneMapping!==ai?u_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,c_("linearToOutputTexel",e.outputColorSpace),f_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ns).join(`
`)),o=vl(o),o=Kc(o,e),o=Qc(o,e),a=vl(a),a=Kc(a,e),a=Qc(a,e),o=tu(o),a=tu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+o,x=v+p+a,T=Yc(s,s.VERTEX_SHADER,y),M=Yc(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,M),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(D){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(T)||"",W=s.getShaderInfoLog(M)||"",I=O.trim(),N=H.trim(),k=W.trim();let z=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,M);else{const rt=Jc(s,T,"vertex"),at=Jc(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+I+`
`+rt+`
`+at)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||k==="")&&(J=!1);J&&(D.diagnostics={runnable:z,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(T),s.deleteShader(M),R=new io(s,_),S=p_(s,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,r_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=M,this}let T_=0;class A_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new R_(t),e.set(t,i)),i}}class R_{constructor(t){this.id=T_++,this.code=t,this.usedTimes=0}}function P_(n,t,e,i,s,r,o){const a=new of,c=new A_,l=new Set,f=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,D,O,H){const W=O.fog,I=H.geometry,N=S.isMeshStandardMaterial?O.environment:null,k=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),z=k&&k.mapping===yo?k.image.height:null,J=g[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const rt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,at=rt!==void 0?rt.length:0;let bt=0;I.morphAttributes.position!==void 0&&(bt=1),I.morphAttributes.normal!==void 0&&(bt=2),I.morphAttributes.color!==void 0&&(bt=3);let Dt,Bt,Gt,Z;if(J){const ue=Tn[J];Dt=ue.vertexShader,Bt=ue.fragmentShader}else Dt=S.vertexShader,Bt=S.fragmentShader,c.update(S),Gt=c.getVertexShaderID(S),Z=c.getFragmentShaderID(S);const K=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),wt=H.isInstancedMesh===!0,Tt=H.isBatchedMesh===!0,Zt=!!S.map,ae=!!S.matcap,U=!!k,it=!!S.aoMap,et=!!S.lightMap,Q=!!S.bumpMap,tt=!!S.normalMap,gt=!!S.displacementMap,ct=!!S.emissiveMap,ft=!!S.metalnessMap,Ft=!!S.roughnessMap,j=S.anisotropy>0,A=S.clearcoat>0,w=S.dispersion>0,B=S.iridescence>0,X=S.sheen>0,nt=S.transmission>0,Y=j&&!!S.anisotropyMap,It=A&&!!S.clearcoatMap,_t=A&&!!S.clearcoatNormalMap,Nt=A&&!!S.clearcoatRoughnessMap,Ot=B&&!!S.iridescenceMap,ht=B&&!!S.iridescenceThicknessMap,Et=X&&!!S.sheenColorMap,jt=X&&!!S.sheenRoughnessMap,kt=!!S.specularMap,Mt=!!S.specularColorMap,Qt=!!S.specularIntensityMap,F=nt&&!!S.transmissionMap,mt=nt&&!!S.thicknessMap,vt=!!S.gradientMap,Ct=!!S.alphaMap,dt=S.alphaTest>0,ot=!!S.alphaHash,zt=!!S.extensions;let Yt=ai;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Yt=n.toneMapping);const ge={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:Dt,fragmentShader:Bt,defines:S.defines,customVertexShaderID:Gt,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Tt,batchingColor:Tt&&H._colorsTexture!==null,instancing:wt,instancingColor:wt&&H.instanceColor!==null,instancingMorph:wt&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:hs,alphaToCoverage:!!S.alphaToCoverage,map:Zt,matcap:ae,envMap:U,envMapMode:U&&k.mapping,envMapCubeUVHeight:z,aoMap:it,lightMap:et,bumpMap:Q,normalMap:tt,displacementMap:d&&gt,emissiveMap:ct,normalMapObjectSpace:tt&&S.normalMapType===Wh,normalMapTangentSpace:tt&&S.normalMapType===ef,metalnessMap:ft,roughnessMap:Ft,anisotropy:j,anisotropyMap:Y,clearcoat:A,clearcoatMap:It,clearcoatNormalMap:_t,clearcoatRoughnessMap:Nt,dispersion:w,iridescence:B,iridescenceMap:Ot,iridescenceThicknessMap:ht,sheen:X,sheenColorMap:Et,sheenRoughnessMap:jt,specularMap:kt,specularColorMap:Mt,specularIntensityMap:Qt,transmission:nt,transmissionMap:F,thicknessMap:mt,gradientMap:vt,opaque:S.transparent===!1&&S.blending===as&&S.alphaToCoverage===!1,alphaMap:Ct,alphaTest:dt,alphaHash:ot,combine:S.combine,mapUv:Zt&&_(S.map.channel),aoMapUv:it&&_(S.aoMap.channel),lightMapUv:et&&_(S.lightMap.channel),bumpMapUv:Q&&_(S.bumpMap.channel),normalMapUv:tt&&_(S.normalMap.channel),displacementMapUv:gt&&_(S.displacementMap.channel),emissiveMapUv:ct&&_(S.emissiveMap.channel),metalnessMapUv:ft&&_(S.metalnessMap.channel),roughnessMapUv:Ft&&_(S.roughnessMap.channel),anisotropyMapUv:Y&&_(S.anisotropyMap.channel),clearcoatMapUv:It&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:_t&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:jt&&_(S.sheenRoughnessMap.channel),specularMapUv:kt&&_(S.specularMap.channel),specularColorMapUv:Mt&&_(S.specularColorMap.channel),specularIntensityMapUv:Qt&&_(S.specularIntensityMap.channel),transmissionMapUv:F&&_(S.transmissionMap.channel),thicknessMapUv:mt&&_(S.thicknessMap.channel),alphaMapUv:Ct&&_(S.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(tt||j),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!I.attributes.uv&&(Zt||Ct),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:H.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:bt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Zt&&S.map.isVideoTexture===!0&&ce.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:ct&&S.emissiveMap.isVideoTexture===!0&&ce.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===De,flipSided:S.side===Xe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||Tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const b=g[S.type];let D;if(b){const O=Tn[b];D=xd.clone(O.uniforms)}else D=S.uniforms;return D}function T(S,b){let D;for(let O=0,H=f.length;O<H;O++){const W=f[O];if(W.cacheKey===b){D=W,++D.usedTimes;break}}return D===void 0&&(D=new E_(n,b,S,r),f.push(D)),D}function M(S){if(--S.usedTimes===0){const b=f.indexOf(S);f[b]=f[f.length-1],f.pop(),S.destroy()}}function E(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:f,dispose:R}}function C_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function I_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function nu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function iu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,d,u,g,_,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:u,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,d,u,g,_,m){const p=o(h,d,u,g,_,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(h,d,u,g,_,m){const p=o(h,d,u,g,_,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||I_),i.length>1&&i.sort(d||nu),s.length>1&&s.sort(d||nu)}function f(){for(let h=t,d=n.length;h<d;h++){const u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function D_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new iu,n.set(i,[o])):s>=r.length?(o=new iu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function L_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Xt};break;case"SpotLight":e={position:new C,direction:new C,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new C,halfWidth:new C,halfHeight:new C};break}return n[t.id]=e,e}}}function U_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let N_=0;function O_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function z_(n){const t=new L_,e=U_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);const s=new C,r=new _e,o=new _e;function a(l){let f=0,h=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,v=0,y=0,x=0,T=0,M=0,E=0;l.sort(O_);for(let S=0,b=l.length;S<b;S++){const D=l[S],O=D.color,H=D.intensity,W=D.distance,I=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=O.r*H,h+=O.g*H,d+=O.b*H;else if(D.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(D.sh.coefficients[N],H);E++}else if(D.isDirectionalLight){const N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const k=D.shadow,z=e.get(D);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,i.directionalShadow[u]=z,i.directionalShadowMap[u]=I,i.directionalShadowMatrix[u]=D.shadow.matrix,v++}i.directional[u]=N,u++}else if(D.isSpotLight){const N=t.get(D);N.position.setFromMatrixPosition(D.matrixWorld),N.color.copy(O).multiplyScalar(H),N.distance=W,N.coneCos=Math.cos(D.angle),N.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),N.decay=D.decay,i.spot[_]=N;const k=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,k.updateMatrices(D),D.castShadow&&M++),i.spotLightMatrix[_]=k.matrix,D.castShadow){const z=e.get(D);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=I,x++}_++}else if(D.isRectAreaLight){const N=t.get(D);N.color.copy(O).multiplyScalar(H),N.halfWidth.set(D.width*.5,0,0),N.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=N,m++}else if(D.isPointLight){const N=t.get(D);if(N.color.copy(D.color).multiplyScalar(D.intensity),N.distance=D.distance,N.decay=D.decay,D.castShadow){const k=D.shadow,z=e.get(D);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=D.shadow.matrix,y++}i.point[g]=N,g++}else if(D.isHemisphereLight){const N=t.get(D);N.skyColor.copy(D.color).multiplyScalar(H),N.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==u||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==E)&&(i.directional.length=u,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+T-M,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=E,R.directionalLength=u,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=E,i.version=N_++)}function c(l,f){let h=0,d=0,u=0,g=0,_=0;const m=f.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const y=l[p];if(y.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(y.isSpotLight){const x=i.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function su(n){const t=new z_(n),e=[],i=[];function s(f){l.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function F_(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new su(n),t.set(s,[a])):r>=o.length?(a=new su(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function H_(n,t,e){let i=new Hl;const s=new ut,r=new ut,o=new xe,a=new up({depthPacking:Vh}),c=new fp,l={},f=e.maxTextureSize,h={[li]:Xe,[Xe]:li,[De]:De},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:k_,fragmentShader:B_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const g=new Me;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new L(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xu;let p=this.type;this.render=function(M,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(oi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const H=p!==Gn&&this.type===Gn,W=p===Gn&&this.type!==Gn;for(let I=0,N=M.length;I<N;I++){const k=M[I],z=k.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const J=z.getFrameExtents();if(s.multiply(J),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/J.y),s.y=r.y*J.y,z.mapSize.y=r.y)),z.map===null||H===!0||W===!0){const at=this.type!==Gn?{minFilter:tn,magFilter:tn}:{};z.map!==null&&z.map.dispose(),z.map=new Ui(s.x,s.y,at),z.map.texture.name=k.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const rt=z.getViewportCount();for(let at=0;at<rt;at++){const bt=z.getViewport(at);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),O.viewport(o),z.updateMatrices(k,at),i=z.getFrustum(),x(E,R,z.camera,k,this.type)}z.isPointLightShadow!==!0&&this.type===Gn&&v(z,R),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,D)};function v(M,E){const R=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ui(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(E,null,R,d,_,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(E,null,R,u,_,null)}function y(M,E,R,S){let b=null;const D=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)b=D;else if(b=R.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const O=b.uuid,H=E.uuid;let W=l[O];W===void 0&&(W={},l[O]=W);let I=W[H];I===void 0&&(I=b.clone(),W[H]=I,E.addEventListener("dispose",T)),b=I}if(b.visible=E.visible,b.wireframe=E.wireframe,S===Gn?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:h[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=n.properties.get(b);O.light=R}return b}function x(M,E,R,S,b){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Gn)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);const H=t.update(M),W=M.material;if(Array.isArray(W)){const I=H.groups;for(let N=0,k=I.length;N<k;N++){const z=I[N],J=W[z.materialIndex];if(J&&J.visible){const rt=y(M,J,S,b);M.onBeforeShadow(n,M,E,R,H,rt,z),n.renderBufferDirect(R,null,H,rt,M,z),M.onAfterShadow(n,M,E,R,H,rt,z)}}}else if(W.visible){const I=y(M,W,S,b);M.onBeforeShadow(n,M,E,R,H,I,null),n.renderBufferDirect(R,null,H,I,M,null),M.onAfterShadow(n,M,E,R,H,I,null)}}const O=M.children;for(let H=0,W=O.length;H<W;H++)x(O[H],E,R,S,b)}function T(M){M.target.removeEventListener("dispose",T);for(const R in l){const S=l[R],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const G_={[Ca]:Ia,[Da]:Na,[La]:Oa,[cs]:Ua,[Ia]:Ca,[Na]:Da,[Oa]:La,[Ua]:cs};function V_(n,t){function e(){let F=!1;const mt=new xe;let vt=null;const Ct=new xe(0,0,0,0);return{setMask:function(dt){vt!==dt&&!F&&(n.colorMask(dt,dt,dt,dt),vt=dt)},setLocked:function(dt){F=dt},setClear:function(dt,ot,zt,Yt,ge){ge===!0&&(dt*=Yt,ot*=Yt,zt*=Yt),mt.set(dt,ot,zt,Yt),Ct.equals(mt)===!1&&(n.clearColor(dt,ot,zt,Yt),Ct.copy(mt))},reset:function(){F=!1,vt=null,Ct.set(-1,0,0,0)}}}function i(){let F=!1,mt=!1,vt=null,Ct=null,dt=null;return{setReversed:function(ot){if(mt!==ot){const zt=t.get("EXT_clip_control");ot?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),mt=ot;const Yt=dt;dt=null,this.setClear(Yt)}},getReversed:function(){return mt},setTest:function(ot){ot?K(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(ot){vt!==ot&&!F&&(n.depthMask(ot),vt=ot)},setFunc:function(ot){if(mt&&(ot=G_[ot]),Ct!==ot){switch(ot){case Ca:n.depthFunc(n.NEVER);break;case Ia:n.depthFunc(n.ALWAYS);break;case Da:n.depthFunc(n.LESS);break;case cs:n.depthFunc(n.LEQUAL);break;case La:n.depthFunc(n.EQUAL);break;case Ua:n.depthFunc(n.GEQUAL);break;case Na:n.depthFunc(n.GREATER);break;case Oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ct=ot}},setLocked:function(ot){F=ot},setClear:function(ot){dt!==ot&&(mt&&(ot=1-ot),n.clearDepth(ot),dt=ot)},reset:function(){F=!1,vt=null,Ct=null,dt=null,mt=!1}}}function s(){let F=!1,mt=null,vt=null,Ct=null,dt=null,ot=null,zt=null,Yt=null,ge=null;return{setTest:function(ue){F||(ue?K(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(ue){mt!==ue&&!F&&(n.stencilMask(ue),mt=ue)},setFunc:function(ue,Ln,wn){(vt!==ue||Ct!==Ln||dt!==wn)&&(n.stencilFunc(ue,Ln,wn),vt=ue,Ct=Ln,dt=wn)},setOp:function(ue,Ln,wn){(ot!==ue||zt!==Ln||Yt!==wn)&&(n.stencilOp(ue,Ln,wn),ot=ue,zt=Ln,Yt=wn)},setLocked:function(ue){F=ue},setClear:function(ue){ge!==ue&&(n.clearStencil(ue),ge=ue)},reset:function(){F=!1,mt=null,vt=null,Ct=null,dt=null,ot=null,zt=null,Yt=null,ge=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let f={},h={},d=new WeakMap,u=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,T=null,M=null,E=new Xt(0,0,0),R=0,S=!1,b=null,D=null,O=null,H=null,W=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,k=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=k>=2);let J=null,rt={};const at=n.getParameter(n.SCISSOR_BOX),bt=n.getParameter(n.VIEWPORT),Dt=new xe().fromArray(at),Bt=new xe().fromArray(bt);function Gt(F,mt,vt,Ct){const dt=new Uint8Array(4),ot=n.createTexture();n.bindTexture(F,ot),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<vt;zt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,Ct,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(mt+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return ot}const Z={};Z[n.TEXTURE_2D]=Gt(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(cs),Q(!1),tt(ic),K(n.CULL_FACE),it(oi);function K(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function yt(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function wt(F,mt){return h[F]!==mt?(n.bindFramebuffer(F,mt),h[F]=mt,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=mt),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function Tt(F,mt){let vt=u,Ct=!1;if(F){vt=d.get(mt),vt===void 0&&(vt=[],d.set(mt,vt));const dt=F.textures;if(vt.length!==dt.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,zt=dt.length;ot<zt;ot++)vt[ot]=n.COLOR_ATTACHMENT0+ot;vt.length=dt.length,Ct=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,Ct=!0);Ct&&n.drawBuffers(vt)}function Zt(F){return g!==F?(n.useProgram(F),g=F,!0):!1}const ae={[Ai]:n.FUNC_ADD,[mh]:n.FUNC_SUBTRACT,[gh]:n.FUNC_REVERSE_SUBTRACT};ae[_h]=n.MIN,ae[vh]=n.MAX;const U={[yh]:n.ZERO,[xh]:n.ONE,[Mh]:n.SRC_COLOR,[Ra]:n.SRC_ALPHA,[Ah]:n.SRC_ALPHA_SATURATE,[Eh]:n.DST_COLOR,[Sh]:n.DST_ALPHA,[bh]:n.ONE_MINUS_SRC_COLOR,[Pa]:n.ONE_MINUS_SRC_ALPHA,[Th]:n.ONE_MINUS_DST_COLOR,[wh]:n.ONE_MINUS_DST_ALPHA,[Rh]:n.CONSTANT_COLOR,[Ph]:n.ONE_MINUS_CONSTANT_COLOR,[Ch]:n.CONSTANT_ALPHA,[Ih]:n.ONE_MINUS_CONSTANT_ALPHA};function it(F,mt,vt,Ct,dt,ot,zt,Yt,ge,ue){if(F===oi){_===!0&&(yt(n.BLEND),_=!1);return}if(_===!1&&(K(n.BLEND),_=!0),F!==ph){if(F!==m||ue!==S){if((p!==Ai||x!==Ai)&&(n.blendEquation(n.FUNC_ADD),p=Ai,x=Ai),ue)switch(F){case as:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sc:n.blendFunc(n.ONE,n.ONE);break;case rc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case oc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case as:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,y=null,T=null,M=null,E.set(0,0,0),R=0,m=F,S=ue}return}dt=dt||mt,ot=ot||vt,zt=zt||Ct,(mt!==p||dt!==x)&&(n.blendEquationSeparate(ae[mt],ae[dt]),p=mt,x=dt),(vt!==v||Ct!==y||ot!==T||zt!==M)&&(n.blendFuncSeparate(U[vt],U[Ct],U[ot],U[zt]),v=vt,y=Ct,T=ot,M=zt),(Yt.equals(E)===!1||ge!==R)&&(n.blendColor(Yt.r,Yt.g,Yt.b,ge),E.copy(Yt),R=ge),m=F,S=!1}function et(F,mt){F.side===De?yt(n.CULL_FACE):K(n.CULL_FACE);let vt=F.side===Xe;mt&&(vt=!vt),Q(vt),F.blending===as&&F.transparent===!1?it(oi):it(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Ct=F.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ct(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(F){b!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),b=F)}function tt(F){F!==fh?(K(n.CULL_FACE),F!==D&&(F===ic?n.cullFace(n.BACK):F===hh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),D=F}function gt(F){F!==O&&(N&&n.lineWidth(F),O=F)}function ct(F,mt,vt){F?(K(n.POLYGON_OFFSET_FILL),(H!==mt||W!==vt)&&(n.polygonOffset(mt,vt),H=mt,W=vt)):yt(n.POLYGON_OFFSET_FILL)}function ft(F){F?K(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function Ft(F){F===void 0&&(F=n.TEXTURE0+I-1),J!==F&&(n.activeTexture(F),J=F)}function j(F,mt,vt){vt===void 0&&(J===null?vt=n.TEXTURE0+I-1:vt=J);let Ct=rt[vt];Ct===void 0&&(Ct={type:void 0,texture:void 0},rt[vt]=Ct),(Ct.type!==F||Ct.texture!==mt)&&(J!==vt&&(n.activeTexture(vt),J=vt),n.bindTexture(F,mt||Z[F]),Ct.type=F,Ct.texture=mt)}function A(){const F=rt[J];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(F){Dt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Dt.copy(F))}function jt(F){Bt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Bt.copy(F))}function kt(F,mt){let vt=l.get(mt);vt===void 0&&(vt=new WeakMap,l.set(mt,vt));let Ct=vt.get(F);Ct===void 0&&(Ct=n.getUniformBlockIndex(mt,F.name),vt.set(F,Ct))}function Mt(F,mt){const Ct=l.get(mt).get(F);c.get(mt)!==Ct&&(n.uniformBlockBinding(mt,Ct,F.__bindingPointIndex),c.set(mt,Ct))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},J=null,rt={},h={},d=new WeakMap,u=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,T=null,M=null,E=new Xt(0,0,0),R=0,S=!1,b=null,D=null,O=null,H=null,W=null,Dt.set(0,0,n.canvas.width,n.canvas.height),Bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:yt,bindFramebuffer:wt,drawBuffers:Tt,useProgram:Zt,setBlending:it,setMaterial:et,setFlipSided:Q,setCullFace:tt,setLineWidth:gt,setPolygonOffset:ct,setScissorTest:ft,activeTexture:Ft,bindTexture:j,unbindTexture:A,compressedTexImage2D:w,compressedTexImage3D:B,texImage2D:Ot,texImage3D:ht,updateUBOMapping:kt,uniformBlockBinding:Mt,texStorage2D:_t,texStorage3D:Nt,texSubImage2D:X,texSubImage3D:nt,compressedTexSubImage2D:Y,compressedTexSubImage3D:It,scissor:Et,viewport:jt,reset:Qt}}function W_(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,f=new WeakMap;let h;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return u?new OffscreenCanvas(A,w):co("canvas")}function _(A,w,B){let X=1;const nt=j(A);if((nt.width>B||nt.height>B)&&(X=B/Math.max(nt.width,nt.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(X*nt.width),It=Math.floor(X*nt.height);h===void 0&&(h=g(Y,It));const _t=w?g(Y,It):h;return _t.width=Y,_t.height=It,_t.getContext("2d").drawImage(A,0,0,Y,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Y+"x"+It+")."),_t}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,w,B,X,nt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=w;if(w===n.RED&&(B===n.FLOAT&&(Y=n.R32F),B===n.HALF_FLOAT&&(Y=n.R16F),B===n.UNSIGNED_BYTE&&(Y=n.R8)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.R8UI),B===n.UNSIGNED_SHORT&&(Y=n.R16UI),B===n.UNSIGNED_INT&&(Y=n.R32UI),B===n.BYTE&&(Y=n.R8I),B===n.SHORT&&(Y=n.R16I),B===n.INT&&(Y=n.R32I)),w===n.RG&&(B===n.FLOAT&&(Y=n.RG32F),B===n.HALF_FLOAT&&(Y=n.RG16F),B===n.UNSIGNED_BYTE&&(Y=n.RG8)),w===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RG8UI),B===n.UNSIGNED_SHORT&&(Y=n.RG16UI),B===n.UNSIGNED_INT&&(Y=n.RG32UI),B===n.BYTE&&(Y=n.RG8I),B===n.SHORT&&(Y=n.RG16I),B===n.INT&&(Y=n.RG32I)),w===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),B===n.UNSIGNED_INT&&(Y=n.RGB32UI),B===n.BYTE&&(Y=n.RGB8I),B===n.SHORT&&(Y=n.RGB16I),B===n.INT&&(Y=n.RGB32I)),w===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),B===n.UNSIGNED_INT&&(Y=n.RGBA32UI),B===n.BYTE&&(Y=n.RGBA8I),B===n.SHORT&&(Y=n.RGBA16I),B===n.INT&&(Y=n.RGBA32I)),w===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),w===n.RGBA){const It=nt?ao:ce.getTransfer(X);B===n.FLOAT&&(Y=n.RGBA32F),B===n.HALF_FLOAT&&(Y=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Y=It===de?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(A,w){let B;return A?w===null||w===Li||w===Ws?B=n.DEPTH24_STENCIL8:w===Vn?B=n.DEPTH32F_STENCIL8:w===Vs&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Li||w===Ws?B=n.DEPTH_COMPONENT24:w===Vn?B=n.DEPTH_COMPONENT32F:w===Vs&&(B=n.DEPTH_COMPONENT16),B}function T(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==tn&&A.minFilter!==Pn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function M(A){const w=A.target;w.removeEventListener("dispose",M),R(w),w.isVideoTexture&&f.delete(w)}function E(A){const w=A.target;w.removeEventListener("dispose",E),b(w)}function R(A){const w=i.get(A);if(w.__webglInit===void 0)return;const B=A.source,X=d.get(B);if(X){const nt=X[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(A),Object.keys(X).length===0&&d.delete(B)}i.remove(A)}function S(A){const w=i.get(A);n.deleteTexture(w.__webglTexture);const B=A.source,X=d.get(B);delete X[w.__cacheKey],o.memory.textures--}function b(A){const w=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(w.__webglFramebuffer[X]))for(let nt=0;nt<w.__webglFramebuffer[X].length;nt++)n.deleteFramebuffer(w.__webglFramebuffer[X][nt]);else n.deleteFramebuffer(w.__webglFramebuffer[X]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[X])}else{if(Array.isArray(w.__webglFramebuffer))for(let X=0;X<w.__webglFramebuffer.length;X++)n.deleteFramebuffer(w.__webglFramebuffer[X]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let X=0;X<w.__webglColorRenderbuffer.length;X++)w.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[X]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const B=A.textures;for(let X=0,nt=B.length;X<nt;X++){const Y=i.get(B[X]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(B[X])}i.remove(A)}let D=0;function O(){D=0}function H(){const A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function W(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function I(A,w){const B=i.get(A);if(A.isVideoTexture&&ft(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){const X=A.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,A,w);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}function N(A,w){const B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Z(B,A,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)}function k(A,w){const B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Z(B,A,w);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)}function z(A,w){const B=i.get(A);if(A.version>0&&B.__version!==A.version){K(B,A,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)}const J={[ro]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[oo]:n.MIRRORED_REPEAT},rt={[tn]:n.NEAREST,[Hh]:n.NEAREST_MIPMAP_NEAREST,[sr]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Ao]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},at={[Xh]:n.NEVER,[Jh]:n.ALWAYS,[jh]:n.LESS,[nf]:n.LEQUAL,[$h]:n.EQUAL,[Zh]:n.GEQUAL,[qh]:n.GREATER,[Yh]:n.NOTEQUAL};function bt(A,w){if(w.type===Vn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Pn||w.magFilter===Ao||w.magFilter===sr||w.magFilter===Pi||w.minFilter===Pn||w.minFilter===Ao||w.minFilter===sr||w.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,J[w.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,J[w.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,J[w.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,rt[w.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,at[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===tn||w.minFilter!==sr&&w.minFilter!==Pi||w.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Dt(A,w){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",M));const X=w.source;let nt=d.get(X);nt===void 0&&(nt={},d.set(X,nt));const Y=W(w);if(Y!==A.__cacheKey){nt[Y]===void 0&&(nt[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),nt[Y].usedTimes++;const It=nt[A.__cacheKey];It!==void 0&&(nt[A.__cacheKey].usedTimes--,It.usedTimes===0&&S(w)),A.__cacheKey=Y,A.__webglTexture=nt[Y].texture}return B}function Bt(A,w,B){return Math.floor(Math.floor(A/B)/w)}function Gt(A,w,B,X){const Y=A.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,B,X,w.data);else{Y.sort((ht,Et)=>ht.start-Et.start);let It=0;for(let ht=1;ht<Y.length;ht++){const Et=Y[It],jt=Y[ht],kt=Et.start+Et.count,Mt=Bt(jt.start,w.width,4),Qt=Bt(Et.start,w.width,4);jt.start<=kt+1&&Mt===Qt&&Bt(jt.start+jt.count-1,w.width,4)===Mt?Et.count=Math.max(Et.count,jt.start+jt.count-Et.start):(++It,Y[It]=jt)}Y.length=It+1;const _t=n.getParameter(n.UNPACK_ROW_LENGTH),Nt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ot=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ht=0,Et=Y.length;ht<Et;ht++){const jt=Y[ht],kt=Math.floor(jt.start/4),Mt=Math.ceil(jt.count/4),Qt=kt%w.width,F=Math.floor(kt/w.width),mt=Mt,vt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),e.texSubImage2D(n.TEXTURE_2D,0,Qt,F,mt,vt,B,X,w.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_t),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function Z(A,w,B){let X=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(X=n.TEXTURE_3D);const nt=Dt(A,w),Y=w.source;e.bindTexture(X,A.__webglTexture,n.TEXTURE0+B);const It=i.get(Y);if(Y.version!==It.__version||nt===!0){e.activeTexture(n.TEXTURE0+B);const _t=ce.getPrimaries(ce.workingColorSpace),Nt=w.colorSpace===si?null:ce.getPrimaries(w.colorSpace),Ot=w.colorSpace===si||_t===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ht=_(w.image,!1,s.maxTextureSize);ht=Ft(w,ht);const Et=r.convert(w.format,w.colorSpace),jt=r.convert(w.type);let kt=y(w.internalFormat,Et,jt,w.colorSpace,w.isVideoTexture);bt(X,w);let Mt;const Qt=w.mipmaps,F=w.isVideoTexture!==!0,mt=It.__version===void 0||nt===!0,vt=Y.dataReady,Ct=T(w,ht);if(w.isDepthTexture)kt=x(w.format===js,w.type),mt&&(F?e.texStorage2D(n.TEXTURE_2D,1,kt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,kt,ht.width,ht.height,0,Et,jt,null));else if(w.isDataTexture)if(Qt.length>0){F&&mt&&e.texStorage2D(n.TEXTURE_2D,Ct,kt,Qt[0].width,Qt[0].height);for(let dt=0,ot=Qt.length;dt<ot;dt++)Mt=Qt[dt],F?vt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Mt.width,Mt.height,Et,jt,Mt.data):e.texImage2D(n.TEXTURE_2D,dt,kt,Mt.width,Mt.height,0,Et,jt,Mt.data);w.generateMipmaps=!1}else F?(mt&&e.texStorage2D(n.TEXTURE_2D,Ct,kt,ht.width,ht.height),vt&&Gt(w,ht,Et,jt)):e.texImage2D(n.TEXTURE_2D,0,kt,ht.width,ht.height,0,Et,jt,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,kt,Qt[0].width,Qt[0].height,ht.depth);for(let dt=0,ot=Qt.length;dt<ot;dt++)if(Mt=Qt[dt],w.format!==Mn)if(Et!==null)if(F){if(vt)if(w.layerUpdates.size>0){const zt=Uc(Mt.width,Mt.height,w.format,w.type);for(const Yt of w.layerUpdates){const ge=Mt.data.subarray(Yt*zt/Mt.data.BYTES_PER_ELEMENT,(Yt+1)*zt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,Yt,Mt.width,Mt.height,1,Et,ge)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Mt.width,Mt.height,ht.depth,Et,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,kt,Mt.width,Mt.height,ht.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Mt.width,Mt.height,ht.depth,Et,jt,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,kt,Mt.width,Mt.height,ht.depth,0,Et,jt,Mt.data)}else{F&&mt&&e.texStorage2D(n.TEXTURE_2D,Ct,kt,Qt[0].width,Qt[0].height);for(let dt=0,ot=Qt.length;dt<ot;dt++)Mt=Qt[dt],w.format!==Mn?Et!==null?F?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,Mt.width,Mt.height,Et,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,kt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?vt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Mt.width,Mt.height,Et,jt,Mt.data):e.texImage2D(n.TEXTURE_2D,dt,kt,Mt.width,Mt.height,0,Et,jt,Mt.data)}else if(w.isDataArrayTexture)if(F){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,kt,ht.width,ht.height,ht.depth),vt)if(w.layerUpdates.size>0){const dt=Uc(ht.width,ht.height,w.format,w.type);for(const ot of w.layerUpdates){const zt=ht.data.subarray(ot*dt/ht.data.BYTES_PER_ELEMENT,(ot+1)*dt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,ht.width,ht.height,1,Et,jt,zt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Et,jt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,ht.width,ht.height,ht.depth,0,Et,jt,ht.data);else if(w.isData3DTexture)F?(mt&&e.texStorage3D(n.TEXTURE_3D,Ct,kt,ht.width,ht.height,ht.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Et,jt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,kt,ht.width,ht.height,ht.depth,0,Et,jt,ht.data);else if(w.isFramebufferTexture){if(mt)if(F)e.texStorage2D(n.TEXTURE_2D,Ct,kt,ht.width,ht.height);else{let dt=ht.width,ot=ht.height;for(let zt=0;zt<Ct;zt++)e.texImage2D(n.TEXTURE_2D,zt,kt,dt,ot,0,Et,jt,null),dt>>=1,ot>>=1}}else if(Qt.length>0){if(F&&mt){const dt=j(Qt[0]);e.texStorage2D(n.TEXTURE_2D,Ct,kt,dt.width,dt.height)}for(let dt=0,ot=Qt.length;dt<ot;dt++)Mt=Qt[dt],F?vt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Et,jt,Mt):e.texImage2D(n.TEXTURE_2D,dt,kt,Et,jt,Mt);w.generateMipmaps=!1}else if(F){if(mt){const dt=j(ht);e.texStorage2D(n.TEXTURE_2D,Ct,kt,dt.width,dt.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,jt,ht)}else e.texImage2D(n.TEXTURE_2D,0,kt,Et,jt,ht);m(w)&&p(X),It.__version=Y.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function K(A,w,B){if(w.image.length!==6)return;const X=Dt(A,w),nt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);const Y=i.get(nt);if(nt.version!==Y.__version||X===!0){e.activeTexture(n.TEXTURE0+B);const It=ce.getPrimaries(ce.workingColorSpace),_t=w.colorSpace===si?null:ce.getPrimaries(w.colorSpace),Nt=w.colorSpace===si||It===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Ot=w.isCompressedTexture||w.image[0].isCompressedTexture,ht=w.image[0]&&w.image[0].isDataTexture,Et=[];for(let ot=0;ot<6;ot++)!Ot&&!ht?Et[ot]=_(w.image[ot],!0,s.maxCubemapSize):Et[ot]=ht?w.image[ot].image:w.image[ot],Et[ot]=Ft(w,Et[ot]);const jt=Et[0],kt=r.convert(w.format,w.colorSpace),Mt=r.convert(w.type),Qt=y(w.internalFormat,kt,Mt,w.colorSpace),F=w.isVideoTexture!==!0,mt=Y.__version===void 0||X===!0,vt=nt.dataReady;let Ct=T(w,jt);bt(n.TEXTURE_CUBE_MAP,w);let dt;if(Ot){F&&mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Qt,jt.width,jt.height);for(let ot=0;ot<6;ot++){dt=Et[ot].mipmaps;for(let zt=0;zt<dt.length;zt++){const Yt=dt[zt];w.format!==Mn?kt!==null?F?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,0,0,Yt.width,Yt.height,kt,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,Qt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,0,0,Yt.width,Yt.height,kt,Mt,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,Qt,Yt.width,Yt.height,0,kt,Mt,Yt.data)}}}else{if(dt=w.mipmaps,F&&mt){dt.length>0&&Ct++;const ot=j(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,Qt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ht){F?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Et[ot].width,Et[ot].height,kt,Mt,Et[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Qt,Et[ot].width,Et[ot].height,0,kt,Mt,Et[ot].data);for(let zt=0;zt<dt.length;zt++){const ge=dt[zt].image[ot].image;F?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,0,0,ge.width,ge.height,kt,Mt,ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,Qt,ge.width,ge.height,0,kt,Mt,ge.data)}}else{F?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,kt,Mt,Et[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Qt,kt,Mt,Et[ot]);for(let zt=0;zt<dt.length;zt++){const Yt=dt[zt];F?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,0,0,kt,Mt,Yt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,Qt,kt,Mt,Yt.image[ot])}}}m(w)&&p(n.TEXTURE_CUBE_MAP),Y.__version=nt.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function yt(A,w,B,X,nt,Y){const It=r.convert(B.format,B.colorSpace),_t=r.convert(B.type),Nt=y(B.internalFormat,It,_t,B.colorSpace),Ot=i.get(w),ht=i.get(B);if(ht.__renderTarget=w,!Ot.__hasExternalTextures){const Et=Math.max(1,w.width>>Y),jt=Math.max(1,w.height>>Y);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Y,Nt,Et,jt,w.depth,0,It,_t,null):e.texImage2D(nt,Y,Nt,Et,jt,0,It,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),ct(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,nt,ht.__webglTexture,0,gt(w)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,nt,ht.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(A,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),w.depthBuffer){const X=w.depthTexture,nt=X&&X.isDepthTexture?X.type:null,Y=x(w.stencilBuffer,nt),It=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=gt(w);ct(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,Y,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,Y,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Y,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,A)}else{const X=w.textures;for(let nt=0;nt<X.length;nt++){const Y=X[nt],It=r.convert(Y.format,Y.colorSpace),_t=r.convert(Y.type),Nt=y(Y.internalFormat,It,_t,Y.colorSpace),Ot=gt(w);B&&ct(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,Nt,w.width,w.height):ct(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,Nt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(w.depthTexture);X.__renderTarget=w,(!X.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),I(w.depthTexture,0);const nt=X.__webglTexture,Y=gt(w);if(w.depthTexture.format===Xs)ct(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(w.depthTexture.format===js)ct(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Zt(A){const w=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){const X=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),X){const nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,X.removeEventListener("dispose",nt)};X.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=X}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const X=A.texture.mipmaps;X&&X.length>0?Tt(w.__webglFramebuffer[0],A):Tt(w.__webglFramebuffer,A)}else if(B){w.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[X]),w.__webglDepthbuffer[X]===void 0)w.__webglDepthbuffer[X]=n.createRenderbuffer(),wt(w.__webglDepthbuffer[X],A,!1);else{const nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}else{const X=A.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),wt(w.__webglDepthbuffer,A,!1);else{const nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(A,w,B){const X=i.get(A);w!==void 0&&yt(X.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Zt(A)}function U(A){const w=A.texture,B=i.get(A),X=i.get(w);A.addEventListener("dispose",E);const nt=A.textures,Y=A.isWebGLCubeRenderTarget===!0,It=nt.length>1;if(It||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=w.version,o.memory.textures++),Y){B.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[_t]=[];for(let Nt=0;Nt<w.mipmaps.length;Nt++)B.__webglFramebuffer[_t][Nt]=n.createFramebuffer()}else B.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let _t=0;_t<w.mipmaps.length;_t++)B.__webglFramebuffer[_t]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(It)for(let _t=0,Nt=nt.length;_t<Nt;_t++){const Ot=i.get(nt[_t]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&ct(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let _t=0;_t<nt.length;_t++){const Nt=nt[_t];B.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[_t]);const Ot=r.convert(Nt.format,Nt.colorSpace),ht=r.convert(Nt.type),Et=y(Nt.internalFormat,Ot,ht,Nt.colorSpace,A.isXRRenderTarget===!0),jt=gt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Et,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,B.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),wt(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),bt(n.TEXTURE_CUBE_MAP,w);for(let _t=0;_t<6;_t++)if(w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)yt(B.__webglFramebuffer[_t][Nt],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Nt);else yt(B.__webglFramebuffer[_t],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let _t=0,Nt=nt.length;_t<Nt;_t++){const Ot=nt[_t],ht=i.get(Ot);let Et=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Et=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,ht.__webglTexture),bt(Et,Ot),yt(B.__webglFramebuffer,A,Ot,n.COLOR_ATTACHMENT0+_t,Et,0),m(Ot)&&p(Et)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_t=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,X.__webglTexture),bt(_t,w),w.mipmaps&&w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)yt(B.__webglFramebuffer[Nt],A,w,n.COLOR_ATTACHMENT0,_t,Nt);else yt(B.__webglFramebuffer,A,w,n.COLOR_ATTACHMENT0,_t,0);m(w)&&p(_t),e.unbindTexture()}A.depthBuffer&&Zt(A)}function it(A){const w=A.textures;for(let B=0,X=w.length;B<X;B++){const nt=w[B];if(m(nt)){const Y=v(A),It=i.get(nt).__webglTexture;e.bindTexture(Y,It),p(Y),e.unbindTexture()}}}const et=[],Q=[];function tt(A){if(A.samples>0){if(ct(A)===!1){const w=A.textures,B=A.width,X=A.height;let nt=n.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(A),_t=w.length>1;if(_t)for(let Ot=0;Ot<w.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Nt=A.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ot=0;Ot<w.length;Ot++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ot]);const ht=i.get(w[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,B,X,0,0,B,X,nt,n.NEAREST),c===!0&&(et.length=0,Q.length=0,et.push(n.COLOR_ATTACHMENT0+Ot),A.depthBuffer&&A.resolveDepthBuffer===!1&&(et.push(Y),Q.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Ot=0;Ot<w.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ot]);const ht=i.get(w[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const w=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function gt(A){return Math.min(s.maxSamples,A.samples)}function ct(A){const w=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ft(A){const w=o.render.frame;f.get(A)!==w&&(f.set(A,w),A.update())}function Ft(A,w){const B=A.colorSpace,X=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==hs&&B!==si&&(ce.getTransfer(B)===de?(X!==Mn||nt!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function j(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=I,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=z,this.rebindTextures=ae,this.setupRenderTarget=U,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ct}function X_(n,t){function e(i,s=si){let r;const o=ce.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===Ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ju)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qu)return n.BYTE;if(i===Yu)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===Dl)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===Qs)return n.HALF_FLOAT;if(i===Ku)return n.ALPHA;if(i===Qu)return n.RGB;if(i===Mn)return n.RGBA;if(i===Xs)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===Nl)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===tf)return n.RG;if(i===zl)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===Qr||i===to||i===eo||i===no)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ka||i===Ba||i===Ha||i===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Va||i===Wa||i===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Va||i===Wa)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ja||i===$a||i===qa||i===Ya||i===Za||i===Ja||i===Ka||i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ja)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$a)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ya)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Za)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ja)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ka)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===il)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===al||i===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ol)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cl||i===ul||i===fl||i===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$_=`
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

}`;class q_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new mf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ci({vertexShader:j_,fragmentShader:$_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new L(new Ce(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Y_ extends ms{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,d=null,u=null,g=null;const _=typeof XRWebGLBinding<"u",m=new q_,p={},v=e.getContextAttributes();let y=null,x=null;const T=[],M=[],E=new ut;let R=null;const S=new yn;S.viewport=new xe;const b=new yn;b.viewport=new xe;const D=[S,b],O=new gp;let H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=T[Z];return K===void 0&&(K=new Zo,T[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=T[Z];return K===void 0&&(K=new Zo,T[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=T[Z];return K===void 0&&(K=new Zo,T[Z]=K),K.getHandSpace()};function I(Z){const K=M.indexOf(Z.inputSource);if(K===-1)return;const yt=T[K];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,l||o),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let Z=0;Z<T.length;Z++){const K=M[Z];K!==null&&(M[Z]=null,T[Z].disconnect(K))}H=null,W=null,m.reset();for(const Z in p)delete p[Z];t.setRenderTarget(y),u=null,d=null,h=null,s=null,x=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,wt=null,Tt=null;v.depth&&(Tt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?js:Xs,wt=v.stencil?Ws:Li);const Zt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ui(d.textureWidth,d.textureHeight,{format:Mn,type:In,depthTexture:new pf(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Ui(u.framebufferWidth,u.framebufferHeight,{format:Mn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(Z){for(let K=0;K<Z.removed.length;K++){const yt=Z.removed[K],wt=M.indexOf(yt);wt>=0&&(M[wt]=null,T[wt].disconnect(yt))}for(let K=0;K<Z.added.length;K++){const yt=Z.added[K];let wt=M.indexOf(yt);if(wt===-1){for(let Zt=0;Zt<T.length;Zt++)if(Zt>=M.length){M.push(yt),wt=Zt;break}else if(M[Zt]===null){M[Zt]=yt,wt=Zt;break}if(wt===-1)break}const Tt=T[wt];Tt&&Tt.connect(yt)}}const z=new C,J=new C;function rt(Z,K,yt){z.setFromMatrixPosition(K.matrixWorld),J.setFromMatrixPosition(yt.matrixWorld);const wt=z.distanceTo(J),Tt=K.projectionMatrix.elements,Zt=yt.projectionMatrix.elements,ae=Tt[14]/(Tt[10]-1),U=Tt[14]/(Tt[10]+1),it=(Tt[9]+1)/Tt[5],et=(Tt[9]-1)/Tt[5],Q=(Tt[8]-1)/Tt[0],tt=(Zt[8]+1)/Zt[0],gt=ae*Q,ct=ae*tt,ft=wt/(-Q+tt),Ft=ft*-Q;if(K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ft),Z.translateZ(ft),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Tt[10]===-1)Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const j=ae+ft,A=U+ft,w=gt-Ft,B=ct+(wt-Ft),X=it*U/A*j,nt=et*U/A*j;Z.projectionMatrix.makePerspective(w,B,X,nt,j,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function at(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let K=Z.near,yt=Z.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),O.near=b.near=S.near=K,O.far=b.far=S.far=yt,(H!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,W=O.far),O.layers.mask=Z.layers.mask|6,S.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;const wt=Z.parent,Tt=O.cameras;at(O,wt);for(let Zt=0;Zt<Tt.length;Zt++)at(Tt[Zt],wt);Tt.length===2?rt(O,S,b):O.projectionMatrix.copy(S.projectionMatrix),bt(Z,O,wt)};function bt(Z,K,yt){yt===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=pl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let Dt=null;function Bt(Z,K){if(f=K.getViewerPose(l||o),g=K,f!==null){const yt=f.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let wt=!1;yt.length!==O.cameras.length&&(O.cameras.length=0,wt=!0);for(let U=0;U<yt.length;U++){const it=yt[U];let et=null;if(u!==null)et=u.getViewport(it);else{const tt=h.getViewSubImage(d,it);et=tt.viewport,U===0&&(t.setRenderTargetTextures(x,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(x))}let Q=D[U];Q===void 0&&(Q=new yn,Q.layers.enable(U),Q.viewport=new xe,D[U]=Q),Q.matrix.fromArray(it.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(it.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(et.x,et.y,et.width,et.height),U===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),wt===!0&&O.cameras.push(Q)}const Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const U=h.getDepthInformation(yt[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let U=0;U<yt.length;U++){const it=yt[U].camera;if(it){let et=p[it];et||(et=new mf,p[it]=et);const Q=h.getCameraImage(it);et.sourceTexture=Q}}}}for(let yt=0;yt<T.length;yt++){const wt=M[yt],Tt=T[yt];wt!==null&&Tt!==void 0&&Tt.update(wt,K,l||o)}Dt&&Dt(Z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const Gt=new Tf;Gt.setAnimationLoop(Bt),this.setAnimationLoop=function(Z){Dt=Z},this.dispose=function(){}}}const bi=new Dn,Z_=new _e;function J_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,uf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,bi.copy(x),bi.x*=-1,bi.y*=-1,bi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),m.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(bi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function K_(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const x=y.program;i.uniformBlockBinding(v,x)}function l(v,y){let x=s[v.id];x===void 0&&(g(v),x=f(v),s[v.id]=x,v.addEventListener("dispose",m));const T=y.program;i.updateUBOMapping(v,T);const M=t.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function f(v){const y=h();v.__bindingPointIndex=y;const x=n.createBuffer(),T=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=s[v.id],x=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,E=x.length;M<E;M++){const R=Array.isArray(x[M])?x[M]:[x[M]];for(let S=0,b=R.length;S<b;S++){const D=R[S];if(u(D,M,S,T)===!0){const O=D.__offset,H=Array.isArray(D.value)?D.value:[D.value];let W=0;for(let I=0;I<H.length;I++){const N=H[I],k=_(N);typeof N=="number"||typeof N=="boolean"?(D.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,O+W,D.__data)):N.isMatrix3?(D.__data[0]=N.elements[0],D.__data[1]=N.elements[1],D.__data[2]=N.elements[2],D.__data[3]=0,D.__data[4]=N.elements[3],D.__data[5]=N.elements[4],D.__data[6]=N.elements[5],D.__data[7]=0,D.__data[8]=N.elements[6],D.__data[9]=N.elements[7],D.__data[10]=N.elements[8],D.__data[11]=0):(N.toArray(D.__data,W),W+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,x,T){const M=v.value,E=y+"_"+x;if(T[E]===void 0)return typeof M=="number"||typeof M=="boolean"?T[E]=M:T[E]=M.clone(),!0;{const R=T[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[E]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(v){const y=v.uniforms;let x=0;const T=16;for(let E=0,R=y.length;E<R;E++){const S=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,D=S.length;b<D;b++){const O=S[b],H=Array.isArray(O.value)?O.value:[O.value];for(let W=0,I=H.length;W<I;W++){const N=H[W],k=_(N),z=x%T,J=z%k.boundary,rt=z+J;x+=J,rt!==0&&T-rt<k.storage&&(x+=T-rt),O.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=k.storage}}}const M=x%T;return M>0&&(x+=T-M),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Q_{constructor(t={}){const{canvas:e=Qh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Ie;let M=0,E=0,R=null,S=-1,b=null;const D=new xe,O=new xe;let H=null;const W=new Xt(0);let I=0,N=e.width,k=e.height,z=1,J=null,rt=null;const at=new xe(0,0,N,k),bt=new xe(0,0,N,k);let Dt=!1;const Bt=new Hl;let Gt=!1,Z=!1;const K=new _e,yt=new C,wt=new xe,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function ae(){return R===null?z:1}let U=i;function it(P,G){return e.getContext(P,G)}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Il}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",dt,!1),U===null){const G="webgl2";if(U=it(G,P),U===null)throw it(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let et,Q,tt,gt,ct,ft,Ft,j,A,w,B,X,nt,Y,It,_t,Nt,Ot,ht,Et,jt,kt,Mt,Qt;function F(){et=new cg(U),et.init(),kt=new X_(U,et),Q=new ng(U,et,t,kt),tt=new V_(U,et),Q.reversedDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),gt=new hg(U),ct=new C_,ft=new W_(U,et,tt,ct,Q,kt,gt),Ft=new sg(x),j=new lg(x),A=new vp(U),Mt=new tg(U,A),w=new ug(U,A,gt,Mt),B=new pg(U,w,A,gt),ht=new dg(U,Q,ft),_t=new ig(ct),X=new P_(x,Ft,j,et,Q,Mt,_t),nt=new J_(x,ct),Y=new D_,It=new F_(et),Ot=new Qm(x,Ft,j,tt,B,u,c),Nt=new H_(x,B,Q),Qt=new K_(U,gt,Q,tt),Et=new eg(U,et,gt),jt=new fg(U,et,gt),gt.programs=X.programs,x.capabilities=Q,x.extensions=et,x.properties=ct,x.renderLists=Y,x.shadowMap=Nt,x.state=tt,x.info=gt}F();const mt=new Y_(x,U);this.xr=mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(P){P!==void 0&&(z=P,this.setSize(N,k,!1))},this.getSize=function(P){return P.set(N,k)},this.setSize=function(P,G,$=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,k=G,e.width=Math.floor(P*z),e.height=Math.floor(G*z),$===!0&&(e.style.width=P+"px",e.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(N*z,k*z).floor()},this.setDrawingBufferSize=function(P,G,$){N=P,k=G,z=$,e.width=Math.floor(P*$),e.height=Math.floor(G*$),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(D)},this.getViewport=function(P){return P.copy(at)},this.setViewport=function(P,G,$,q){P.isVector4?at.set(P.x,P.y,P.z,P.w):at.set(P,G,$,q),tt.viewport(D.copy(at).multiplyScalar(z).round())},this.getScissor=function(P){return P.copy(bt)},this.setScissor=function(P,G,$,q){P.isVector4?bt.set(P.x,P.y,P.z,P.w):bt.set(P,G,$,q),tt.scissor(O.copy(bt).multiplyScalar(z).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(P){tt.setScissorTest(Dt=P)},this.setOpaqueSort=function(P){J=P},this.setTransparentSort=function(P){rt=P},this.getClearColor=function(P){return P.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(P=!0,G=!0,$=!0){let q=0;if(P){let V=!1;if(R!==null){const pt=R.texture.format;V=pt===Fl||pt===zl||pt===Ol}if(V){const pt=R.texture.type,St=pt===In||pt===Li||pt===Vs||pt===Ws||pt===Ll||pt===Ul,Lt=Ot.getClearColor(),At=Ot.getClearAlpha(),Wt=Lt.r,qt=Lt.g,Ht=Lt.b;St?(g[0]=Wt,g[1]=qt,g[2]=Ht,g[3]=At,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=Wt,_[1]=qt,_[2]=Ht,_[3]=At,U.clearBufferiv(U.COLOR,0,_))}else q|=U.COLOR_BUFFER_BIT}G&&(q|=U.DEPTH_BUFFER_BIT),$&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Ot.dispose(),Y.dispose(),It.dispose(),ct.dispose(),Ft.dispose(),j.dispose(),B.dispose(),Mt.dispose(),Qt.dispose(),X.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",wn),mt.removeEventListener("sessionend",Zl),mi.stop()};function vt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const P=gt.autoReset,G=Nt.enabled,$=Nt.autoUpdate,q=Nt.needsUpdate,V=Nt.type;F(),gt.autoReset=P,Nt.enabled=G,Nt.autoUpdate=$,Nt.needsUpdate=q,Nt.type=V}function dt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ot(P){const G=P.target;G.removeEventListener("dispose",ot),zt(G)}function zt(P){Yt(P),ct.remove(P)}function Yt(P){const G=ct.get(P).programs;G!==void 0&&(G.forEach(function($){X.releaseProgram($)}),P.isShaderMaterial&&X.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,$,q,V,pt){G===null&&(G=Tt);const St=V.isMesh&&V.matrixWorld.determinant()<0,Lt=nh(P,G,$,q,V);tt.setMaterial(q,St);let At=$.index,Wt=1;if(q.wireframe===!0){if(At=w.getWireframeAttribute($),At===void 0)return;Wt=2}const qt=$.drawRange,Ht=$.attributes.position;let re=qt.start*Wt,he=(qt.start+qt.count)*Wt;pt!==null&&(re=Math.max(re,pt.start*Wt),he=Math.min(he,(pt.start+pt.count)*Wt)),At!==null?(re=Math.max(re,0),he=Math.min(he,At.count)):Ht!=null&&(re=Math.max(re,0),he=Math.min(he,Ht.count));const Te=he-re;if(Te<0||Te===1/0)return;Mt.setup(V,q,Lt,$,At);let ye,me=Et;if(At!==null&&(ye=A.get(At),me=jt,me.setIndex(ye)),V.isMesh)q.wireframe===!0?(tt.setLineWidth(q.wireframeLinewidth*ae()),me.setMode(U.LINES)):me.setMode(U.TRIANGLES);else if(V.isLine){let Vt=q.linewidth;Vt===void 0&&(Vt=1),tt.setLineWidth(Vt*ae()),V.isLineSegments?me.setMode(U.LINES):V.isLineLoop?me.setMode(U.LINE_LOOP):me.setMode(U.LINE_STRIP)}else V.isPoints?me.setMode(U.POINTS):V.isSprite&&me.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)$s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Vt=V._multiDrawStarts,Se=V._multiDrawCounts,le=V._multiDrawCount,en=At?A.get(At).bytesPerElement:1,Bi=ct.get(q).currentProgram.getUniforms();for(let nn=0;nn<le;nn++)Bi.setValue(U,"_gl_DrawID",nn),me.render(Vt[nn]/en,Se[nn])}else if(V.isInstancedMesh)me.renderInstances(re,Te,V.count);else if($.isInstancedBufferGeometry){const Vt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Se=Math.min($.instanceCount,Vt);me.renderInstances(re,Te,Se)}else me.render(re,Te)};function ge(P,G,$){P.transparent===!0&&P.side===De&&P.forceSinglePass===!1?(P.side=Xe,P.needsUpdate=!0,ir(P,G,$),P.side=li,P.needsUpdate=!0,ir(P,G,$),P.side=De):ir(P,G,$)}this.compile=function(P,G,$=null){$===null&&($=P),p=It.get($),p.init(G),y.push(p),$.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),P!==$&&P.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const q=new Set;return P.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const pt=V.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){const Lt=pt[St];ge(Lt,$,V),q.add(Lt)}else ge(pt,$,V),q.add(pt)}),p=y.pop(),q},this.compileAsync=function(P,G,$=null){const q=this.compile(P,G,$);return new Promise(V=>{function pt(){if(q.forEach(function(St){ct.get(St).currentProgram.isReady()&&q.delete(St)}),q.size===0){V(P);return}setTimeout(pt,10)}et.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ue=null;function Ln(P){ue&&ue(P)}function wn(){mi.stop()}function Zl(){mi.start()}const mi=new Tf;mi.setAnimationLoop(Ln),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(P){ue=P,mt.setAnimationLoop(P),P===null?mi.stop():mi.start()},mt.addEventListener("sessionstart",wn),mt.addEventListener("sessionend",Zl),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(G),G=mt.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,G,R),p=It.get(P,y.length),p.init(G),y.push(p),K.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Bt.setFromProjectionMatrix(K,Cn,G.reversedDepth),Z=this.localClippingEnabled,Gt=_t.init(this.clippingPlanes,Z),m=Y.get(P,v.length),m.init(),v.push(m),mt.enabled===!0&&mt.isPresenting===!0){const pt=x.xr.getDepthSensingMesh();pt!==null&&Eo(pt,G,-1/0,x.sortObjects)}Eo(P,G,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(J,rt),Zt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Zt&&Ot.addToRenderList(m,P),this.info.render.frame++,Gt===!0&&_t.beginShadows();const $=p.state.shadowsArray;Nt.render($,P,G),Gt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,V=m.transmissive;if(p.setupLights(),G.isArrayCamera){const pt=G.cameras;if(V.length>0)for(let St=0,Lt=pt.length;St<Lt;St++){const At=pt[St];Kl(q,V,P,At)}Zt&&Ot.render(P);for(let St=0,Lt=pt.length;St<Lt;St++){const At=pt[St];Jl(m,P,At,At.viewport)}}else V.length>0&&Kl(q,V,P,G),Zt&&Ot.render(P),Jl(m,P,G);R!==null&&E===0&&(ft.updateMultisampleRenderTarget(R),ft.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(x,P,G),Mt.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],Gt===!0&&_t.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Eo(P,G,$,q){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Bt.intersectsSprite(P)){q&&wt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K);const St=B.update(P),Lt=P.material;Lt.visible&&m.push(P,St,Lt,$,wt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Bt.intersectsObject(P))){const St=B.update(P),Lt=P.material;if(q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),wt.copy(P.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),wt.copy(St.boundingSphere.center)),wt.applyMatrix4(P.matrixWorld).applyMatrix4(K)),Array.isArray(Lt)){const At=St.groups;for(let Wt=0,qt=At.length;Wt<qt;Wt++){const Ht=At[Wt],re=Lt[Ht.materialIndex];re&&re.visible&&m.push(P,St,re,$,wt.z,Ht)}}else Lt.visible&&m.push(P,St,Lt,$,wt.z,null)}}const pt=P.children;for(let St=0,Lt=pt.length;St<Lt;St++)Eo(pt[St],G,$,q)}function Jl(P,G,$,q){const V=P.opaque,pt=P.transmissive,St=P.transparent;p.setupLightsView($),Gt===!0&&_t.setGlobalState(x.clippingPlanes,$),q&&tt.viewport(D.copy(q)),V.length>0&&nr(V,G,$),pt.length>0&&nr(pt,G,$),St.length>0&&nr(St,G,$),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Kl(P,G,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Ui(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Qs:In,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const pt=p.state.transmissionRenderTarget[q.id],St=q.viewport||D;pt.setSize(St.z*x.transmissionResolutionScale,St.w*x.transmissionResolutionScale);const Lt=x.getRenderTarget(),At=x.getActiveCubeFace(),Wt=x.getActiveMipmapLevel();x.setRenderTarget(pt),x.getClearColor(W),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Zt&&Ot.render($);const qt=x.toneMapping;x.toneMapping=ai;const Ht=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Gt===!0&&_t.setGlobalState(x.clippingPlanes,q),nr(P,$,q),ft.updateMultisampleRenderTarget(pt),ft.updateRenderTargetMipmap(pt),et.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let he=0,Te=G.length;he<Te;he++){const ye=G[he],me=ye.object,Vt=ye.geometry,Se=ye.material,le=ye.group;if(Se.side===De&&me.layers.test(q.layers)){const en=Se.side;Se.side=Xe,Se.needsUpdate=!0,Ql(me,$,q,Vt,Se,le),Se.side=en,Se.needsUpdate=!0,re=!0}}re===!0&&(ft.updateMultisampleRenderTarget(pt),ft.updateRenderTargetMipmap(pt))}x.setRenderTarget(Lt,At,Wt),x.setClearColor(W,I),Ht!==void 0&&(q.viewport=Ht),x.toneMapping=qt}function nr(P,G,$){const q=G.isScene===!0?G.overrideMaterial:null;for(let V=0,pt=P.length;V<pt;V++){const St=P[V],Lt=St.object,At=St.geometry,Wt=St.group;let qt=St.material;qt.allowOverride===!0&&q!==null&&(qt=q),Lt.layers.test($.layers)&&Ql(Lt,G,$,At,qt,Wt)}}function Ql(P,G,$,q,V,pt){P.onBeforeRender(x,G,$,q,V,pt),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),V.onBeforeRender(x,G,$,q,P,pt),V.transparent===!0&&V.side===De&&V.forceSinglePass===!1?(V.side=Xe,V.needsUpdate=!0,x.renderBufferDirect($,G,q,V,P,pt),V.side=li,V.needsUpdate=!0,x.renderBufferDirect($,G,q,V,P,pt),V.side=De):x.renderBufferDirect($,G,q,V,P,pt),P.onAfterRender(x,G,$,q,V,pt)}function ir(P,G,$){G.isScene!==!0&&(G=Tt);const q=ct.get(P),V=p.state.lights,pt=p.state.shadowsArray,St=V.state.version,Lt=X.getParameters(P,V.state,pt,G,$),At=X.getProgramCacheKey(Lt);let Wt=q.programs;q.environment=P.isMeshStandardMaterial?G.environment:null,q.fog=G.fog,q.envMap=(P.isMeshStandardMaterial?j:Ft).get(P.envMap||q.environment),q.envMapRotation=q.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",ot),Wt=new Map,q.programs=Wt);let qt=Wt.get(At);if(qt!==void 0){if(q.currentProgram===qt&&q.lightsStateVersion===St)return ec(P,Lt),qt}else Lt.uniforms=X.getUniforms(P),P.onBeforeCompile(Lt,x),qt=X.acquireProgram(Lt,At),Wt.set(At,qt),q.uniforms=Lt.uniforms;const Ht=q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ht.clippingPlanes=_t.uniform),ec(P,Lt),q.needsLights=sh(P),q.lightsStateVersion=St,q.needsLights&&(Ht.ambientLightColor.value=V.state.ambient,Ht.lightProbe.value=V.state.probe,Ht.directionalLights.value=V.state.directional,Ht.directionalLightShadows.value=V.state.directionalShadow,Ht.spotLights.value=V.state.spot,Ht.spotLightShadows.value=V.state.spotShadow,Ht.rectAreaLights.value=V.state.rectArea,Ht.ltc_1.value=V.state.rectAreaLTC1,Ht.ltc_2.value=V.state.rectAreaLTC2,Ht.pointLights.value=V.state.point,Ht.pointLightShadows.value=V.state.pointShadow,Ht.hemisphereLights.value=V.state.hemi,Ht.directionalShadowMap.value=V.state.directionalShadowMap,Ht.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ht.spotShadowMap.value=V.state.spotShadowMap,Ht.spotLightMatrix.value=V.state.spotLightMatrix,Ht.spotLightMap.value=V.state.spotLightMap,Ht.pointShadowMap.value=V.state.pointShadowMap,Ht.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=qt,q.uniformsList=null,qt}function tc(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=io.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function ec(P,G){const $=ct.get(P);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function nh(P,G,$,q,V){G.isScene!==!0&&(G=Tt),ft.resetTextureUnits();const pt=G.fog,St=q.isMeshStandardMaterial?G.environment:null,Lt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:hs,At=(q.isMeshStandardMaterial?j:Ft).get(q.envMap||St),Wt=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,qt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ht=!!$.morphAttributes.position,re=!!$.morphAttributes.normal,he=!!$.morphAttributes.color;let Te=ai;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Te=x.toneMapping);const ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,me=ye!==void 0?ye.length:0,Vt=ct.get(q),Se=p.state.lights;if(Gt===!0&&(Z===!0||P!==b)){const je=P===b&&q.id===S;_t.setState(q,P,je)}let le=!1;q.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Se.state.version||Vt.outputColorSpace!==Lt||V.isBatchedMesh&&Vt.batching===!1||!V.isBatchedMesh&&Vt.batching===!0||V.isBatchedMesh&&Vt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Vt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Vt.instancing===!1||!V.isInstancedMesh&&Vt.instancing===!0||V.isSkinnedMesh&&Vt.skinning===!1||!V.isSkinnedMesh&&Vt.skinning===!0||V.isInstancedMesh&&Vt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Vt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Vt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Vt.instancingMorph===!1&&V.morphTexture!==null||Vt.envMap!==At||q.fog===!0&&Vt.fog!==pt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==_t.numPlanes||Vt.numIntersection!==_t.numIntersection)||Vt.vertexAlphas!==Wt||Vt.vertexTangents!==qt||Vt.morphTargets!==Ht||Vt.morphNormals!==re||Vt.morphColors!==he||Vt.toneMapping!==Te||Vt.morphTargetsCount!==me)&&(le=!0):(le=!0,Vt.__version=q.version);let en=Vt.currentProgram;le===!0&&(en=ir(q,G,V));let Bi=!1,nn=!1,ys=!1;const we=en.getUniforms(),an=Vt.uniforms;if(tt.useProgram(en.program)&&(Bi=!0,nn=!0,ys=!0),q.id!==S&&(S=q.id,nn=!0),Bi||b!==P){tt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),we.setValue(U,"projectionMatrix",P.projectionMatrix),we.setValue(U,"viewMatrix",P.matrixWorldInverse);const Ye=we.map.cameraPosition;Ye!==void 0&&Ye.setValue(U,yt.setFromMatrixPosition(P.matrixWorld)),Q.logarithmicDepthBuffer&&we.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&we.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,nn=!0,ys=!0)}if(V.isSkinnedMesh){we.setOptional(U,V,"bindMatrix"),we.setOptional(U,V,"bindMatrixInverse");const je=V.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),we.setValue(U,"boneTexture",je.boneTexture,ft))}V.isBatchedMesh&&(we.setOptional(U,V,"batchingTexture"),we.setValue(U,"batchingTexture",V._matricesTexture,ft),we.setOptional(U,V,"batchingIdTexture"),we.setValue(U,"batchingIdTexture",V._indirectTexture,ft),we.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&we.setValue(U,"batchingColorTexture",V._colorsTexture,ft));const ln=$.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&ht.update(V,$,en),(nn||Vt.receiveShadow!==V.receiveShadow)&&(Vt.receiveShadow=V.receiveShadow,we.setValue(U,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(an.envMap.value=At,an.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&G.environment!==null&&(an.envMapIntensity.value=G.environmentIntensity),nn&&(we.setValue(U,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&ih(an,ys),pt&&q.fog===!0&&nt.refreshFogUniforms(an,pt),nt.refreshMaterialUniforms(an,q,z,k,p.state.transmissionRenderTarget[P.id]),io.upload(U,tc(Vt),an,ft)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(io.upload(U,tc(Vt),an,ft),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&we.setValue(U,"center",V.center),we.setValue(U,"modelViewMatrix",V.modelViewMatrix),we.setValue(U,"normalMatrix",V.normalMatrix),we.setValue(U,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const je=q.uniformsGroups;for(let Ye=0,To=je.length;Ye<To;Ye++){const gi=je[Ye];Qt.update(gi,en),Qt.bind(gi,en)}}return en}function ih(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function sh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,G,$){const q=ct.get(P);q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ct.get(P.texture).__webglTexture=G,ct.get(P.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,G){const $=ct.get(P);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};const rh=U.createFramebuffer();this.setRenderTarget=function(P,G=0,$=0){R=P,M=G,E=$;let q=!0,V=null,pt=!1,St=!1;if(P){const At=ct.get(P);if(At.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(At.__webglFramebuffer===void 0)ft.setupRenderTarget(P);else if(At.__hasExternalTextures)ft.rebindTextures(P,ct.get(P.texture).__webglTexture,ct.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ht=P.depthTexture;if(At.__boundDepthTexture!==Ht){if(Ht!==null&&ct.has(Ht)&&(P.width!==Ht.image.width||P.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(P)}}const Wt=P.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(St=!0);const qt=ct.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?V=qt[G][$]:V=qt[G],pt=!0):P.samples>0&&ft.useMultisampledRTT(P)===!1?V=ct.get(P).__webglMultisampledFramebuffer:Array.isArray(qt)?V=qt[$]:V=qt,D.copy(P.viewport),O.copy(P.scissor),H=P.scissorTest}else D.copy(at).multiplyScalar(z).floor(),O.copy(bt).multiplyScalar(z).floor(),H=Dt;if($!==0&&(V=rh),tt.bindFramebuffer(U.FRAMEBUFFER,V)&&q&&tt.drawBuffers(P,V),tt.viewport(D),tt.scissor(O),tt.setScissorTest(H),pt){const At=ct.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,At.__webglTexture,$)}else if(St){const At=G;for(let Wt=0;Wt<P.textures.length;Wt++){const qt=ct.get(P.textures[Wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Wt,qt.__webglTexture,$,At)}}else if(P!==null&&$!==0){const At=ct.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,At.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(P,G,$,q,V,pt,St,Lt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At){tt.bindFramebuffer(U.FRAMEBUFFER,At);try{const Wt=P.textures[Lt],qt=Wt.format,Ht=Wt.type;if(!Q.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-q&&$>=0&&$<=P.height-V&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Lt),U.readPixels(G,$,q,V,kt.convert(qt),kt.convert(Ht),pt))}finally{const Wt=R!==null?ct.get(R).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,G,$,q,V,pt,St,Lt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At)if(G>=0&&G<=P.width-q&&$>=0&&$<=P.height-V){tt.bindFramebuffer(U.FRAMEBUFFER,At);const Wt=P.textures[Lt],qt=Wt.format,Ht=Wt.type;if(!Q.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Lt),U.readPixels(G,$,q,V,kt.convert(qt),kt.convert(Ht),0);const he=R!==null?ct.get(R).__webglFramebuffer:null;tt.bindFramebuffer(U.FRAMEBUFFER,he);const Te=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await td(U,Te,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.deleteBuffer(re),U.deleteSync(Te),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,G=null,$=0){const q=Math.pow(2,-$),V=Math.floor(P.image.width*q),pt=Math.floor(P.image.height*q),St=G!==null?G.x:0,Lt=G!==null?G.y:0;ft.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,St,Lt,V,pt),tt.unbindTexture()};const oh=U.createFramebuffer(),ah=U.createFramebuffer();this.copyTextureToTexture=function(P,G,$=null,q=null,V=0,pt=null){pt===null&&(V!==0?($s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=V,V=0):pt=0);let St,Lt,At,Wt,qt,Ht,re,he,Te;const ye=P.isCompressedTexture?P.mipmaps[pt]:P.image;if($!==null)St=$.max.x-$.min.x,Lt=$.max.y-$.min.y,At=$.isBox3?$.max.z-$.min.z:1,Wt=$.min.x,qt=$.min.y,Ht=$.isBox3?$.min.z:0;else{const ln=Math.pow(2,-V);St=Math.floor(ye.width*ln),Lt=Math.floor(ye.height*ln),P.isDataArrayTexture?At=ye.depth:P.isData3DTexture?At=Math.floor(ye.depth*ln):At=1,Wt=0,qt=0,Ht=0}q!==null?(re=q.x,he=q.y,Te=q.z):(re=0,he=0,Te=0);const me=kt.convert(G.format),Vt=kt.convert(G.type);let Se;G.isData3DTexture?(ft.setTexture3D(G,0),Se=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ft.setTexture2DArray(G,0),Se=U.TEXTURE_2D_ARRAY):(ft.setTexture2D(G,0),Se=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const le=U.getParameter(U.UNPACK_ROW_LENGTH),en=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Bi=U.getParameter(U.UNPACK_SKIP_PIXELS),nn=U.getParameter(U.UNPACK_SKIP_ROWS),ys=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ye.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Wt),U.pixelStorei(U.UNPACK_SKIP_ROWS,qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ht);const we=P.isDataArrayTexture||P.isData3DTexture,an=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const ln=ct.get(P),je=ct.get(G),Ye=ct.get(ln.__renderTarget),To=ct.get(je.__renderTarget);tt.bindFramebuffer(U.READ_FRAMEBUFFER,Ye.__webglFramebuffer),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,To.__webglFramebuffer);for(let gi=0;gi<At;gi++)we&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ct.get(P).__webglTexture,V,Ht+gi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ct.get(G).__webglTexture,pt,Te+gi)),U.blitFramebuffer(Wt,qt,St,Lt,re,he,St,Lt,U.DEPTH_BUFFER_BIT,U.NEAREST);tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||P.isRenderTargetTexture||ct.has(P)){const ln=ct.get(P),je=ct.get(G);tt.bindFramebuffer(U.READ_FRAMEBUFFER,oh),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ah);for(let Ye=0;Ye<At;Ye++)we?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,V,Ht+Ye):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,V),an?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,pt,Te+Ye):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,je.__webglTexture,pt),V!==0?U.blitFramebuffer(Wt,qt,St,Lt,re,he,St,Lt,U.COLOR_BUFFER_BIT,U.NEAREST):an?U.copyTexSubImage3D(Se,pt,re,he,Te+Ye,Wt,qt,St,Lt):U.copyTexSubImage2D(Se,pt,re,he,Wt,qt,St,Lt);tt.bindFramebuffer(U.READ_FRAMEBUFFER,null),tt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else an?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Se,pt,re,he,Te,St,Lt,At,me,Vt,ye.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Se,pt,re,he,Te,St,Lt,At,me,ye.data):U.texSubImage3D(Se,pt,re,he,Te,St,Lt,At,me,Vt,ye):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pt,re,he,St,Lt,me,Vt,ye.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pt,re,he,ye.width,ye.height,me,ye.data):U.texSubImage2D(U.TEXTURE_2D,pt,re,he,St,Lt,me,Vt,ye);U.pixelStorei(U.UNPACK_ROW_LENGTH,le),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,en),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Bi),U.pixelStorei(U.UNPACK_SKIP_ROWS,nn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ys),pt===0&&G.generateMipmaps&&U.generateMipmap(Se),tt.unbindTexture()},this.initRenderTarget=function(P){ct.get(P).__webglFramebuffer===void 0&&ft.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ft.setTextureCube(P,0):P.isData3DTexture?ft.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ft.setTexture2DArray(P,0):ft.setTexture2D(P,0),tt.unbindTexture()},this.resetState=function(){M=0,E=0,R=null,tt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}function tv(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Me;let l=0;for(let f=0;f<n.length;++f){const h=n[f];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u])}if(t){let u;if(e)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,f),l+=u}}if(e){let f=0;const h=[];for(let d=0;d<n.length;++d){const u=n[d].index;for(let g=0;g<u.count;++g)h.push(u.getX(g)+f);f+=n[d].attributes.position.count}c.setIndex(h)}for(const f in r){const h=ru(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<h;++d){const u=[];for(let _=0;_<o[f].length;++_)u.push(o[f][_][d]);const g=ru(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function ru(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}const o=new t(r),a=new Ae(o,e,i);let c=0;for(let l=0;l<n.length;++l){const f=n[l];if(f.isInterleavedBufferAttribute){const h=c/e;for(let d=0,u=f.count;d<u;d++)for(let g=0;g<e;g++){const _=f.getComponent(d,g);a.setComponent(d+h,g,_)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}function ev(n,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count;let o=0;const a=Object.keys(n.attributes),c={},l={},f=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let v=0,y=a.length;v<y;v++){const x=a[v],T=n.attributes[x];c[x]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const M=n.morphAttributes[x];M&&(l[x]||(l[x]=[]),M.forEach((E,R)=>{const S=new E.array.constructor(E.count*E.itemSize);l[x][R]=new E.constructor(S,E.itemSize,E.normalized)}))}const u=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),m=u*_;for(let v=0;v<r;v++){const y=i?i.getX(v):v;let x="";for(let T=0,M=a.length;T<M;T++){const E=a[T],R=n.getAttribute(E),S=R.itemSize;for(let b=0;b<S;b++)x+=`${~~(R[h[b]](y)*_+m)},`}if(x in e)f.push(e[x]);else{for(let T=0,M=a.length;T<M;T++){const E=a[T],R=n.getAttribute(E),S=n.morphAttributes[E],b=R.itemSize,D=c[E],O=l[E];for(let H=0;H<b;H++){const W=h[H],I=d[H];if(D[I](o,R[W](y)),S)for(let N=0,k=S.length;N<k;N++)O[N][I](o,S[N][W](y))}}e[x]=o,f.push(o),o++}}const p=n.clone();for(const v in n.attributes){const y=c[v];if(p.setAttribute(v,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),v in l)for(let x=0;x<l[v].length;x++){const T=l[v][x];p.morphAttributes[v][x]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(f),p}const As=new C;function un(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;As.copy(t),As[i]=0,As.normalize();const l=.5*o/(o+a),f=1-As.angleTo(n)/c;return Math.sign(As[e])===1?f*l:a/(o+a)+l+l*(1-f)}class Ke extends qn{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new C,l=new C,f=new C(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,_=new C,m=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=f.x*Math.sign(c.x)+l.x*r,h[p+1]=f.y*Math.sign(c.y)+l.y*r,h[p+2]=f.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),u[v+0]=un(_,l,"z","y",r,i),u[v+1]=1-un(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),u[v+0]=1-un(_,l,"z","y",r,i),u[v+1]=1-un(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),u[v+0]=1-un(_,l,"x","z",r,t),u[v+1]=un(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),u[v+0]=1-un(_,l,"x","z",r,t),u[v+1]=1-un(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),u[v+0]=1-un(_,l,"x","y",r,t),u[v+1]=1-un(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),u[v+0]=un(_,l,"x","y",r,t),u[v+1]=1-un(_,l,"y","x",r,e);break}}static fromJSON(t){return new Ke(t.width,t.height,t.depth,t.segments,t.radius)}}const pn="#17120e",$t={ink:pn,paper:"#fff6e0",cream:"#fbe9c6",blue:"#0d3b8c",blueLight:"#2f6fd6",gold:"#f5b21a",goldDeep:"#e08a12",red:"#e23b2e"},If=.055,ca={};function Df(n=3){if(ca[n])return ca[n];const t=new Uint8Array(n);for(let i=0;i<n;i++)t[i]=Math.round(255*(.58+.42*(i/(n-1))));const e=new Rd(t,n,1,Nl);return e.minFilter=e.magFilter=tn,e.generateMipmaps=!1,e.needsUpdate=!0,ca[n]=e}function lt(n,t={}){const{steps:e=3,...i}=t;return new wf({color:n,gradientMap:Df(e),...i})}function Ut(n,t={}){return new mn({color:n,...t})}function Zn(n=If,t=pn){const e=new mn({color:t,side:Xe});return e.userData.outline={thickness:n,color:t},e.onBeforeCompile=i=>{i.uniforms.uThick={value:n},i.vertexShader=`uniform float uThick;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	transformed += normalize( normal ) * uThick;`)},e.customProgramCacheKey=()=>"ink-outline",e}function st(n,t=If,e=pn){const i=new L(n.geometry,Zn(t,e));return i.userData.isOutline=!0,n.add(i),n}function nv(n,t){const e=n.userData||{},i=e.outline?Zn(e.outline.thickness,e.outline.color):typeof e.remake=="function"?e.remake():n.clone();return i.clippingPlanes=t,i}function ie(n,t=!1){n.deleteAttribute("normal"),t||n.deleteAttribute("uv");const e=ev(n,1e-4);return e.computeVertexNormals(),e}function Re(n=1){let t=n>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function iv(n,t,e,i){let s=Math.imul(n,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647)^Math.imul(i,1274126177);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function ui(n,t,e,i=1){const s=Math.floor(n),r=Math.floor(t),o=Math.floor(e),a=n-s,c=t-r,l=e-o,f=a*a*(3-2*a),h=c*c*(3-2*c),d=l*l*(3-2*l),u=(_,m,p)=>_+(m-_)*p,g=(_,m,p)=>iv(s+_,r+m,o+p,i);return u(u(u(g(0,0,0),g(1,0,0),f),u(g(0,1,0),g(1,1,0),f),h),u(u(g(0,0,1),g(1,0,1),f),u(g(0,1,1),g(1,1,1),f),h),d)}function Js(n=[1,1,1],t={}){const{detail:e=3,amp:i=.08,freq:s=1.6,seed:r=1}=t,o=ie(new er(1,e)),a=o.attributes.position,c=new C;for(let l=0;l<a.count;l++){c.fromBufferAttribute(a,l);const f=ui(c.x*s+11,c.y*s+23,c.z*s+37,r)-.5;c.multiplyScalar(1+f*2*i),a.setXYZ(l,c.x*n[0],c.y*n[1],c.z*n[2])}return o.computeVertexNormals(),o}function Jt(n,t=20){const e=n.map(([i,s])=>new ut(Math.max(i,1e-4),s));return ie(new Yn(e,t))}function be(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);const s=new Mo(i);return s.colorSpace=Ie,s.anisotropy=4,s}function sv(n){const t=new pp(16777215,2.6);t.position.set(-4,7,9);const e=new mp(16777215,1.15);return n.add(t,e),{key:t,amb:e}}const Si=16,rv=.72,Lf=(()=>{try{const n=+new URLSearchParams(location.search).get("px");return n>=.5&&n<=3?n:0}catch{return 0}})();let Uf=2;const ou=()=>Lf||Math.min(window.devicePixelRatio||1,Uf);function ov(n){const t=new Q_({canvas:n,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(ou()),t.outputColorSpace=Ie,t.localClippingEnabled=!0,t.setClearColor($t.paper);const e=new Td;sv(e);const i=new jl(-4.5,4.5,Si/2,-Si/2,.1,100);i.position.set(0,0,30),i.lookAt(0,0,0);const s={w:9,h:Si},r=[];function o(){const u=window.visualViewport,g=Math.max(1,Math.round(u?u.width:window.innerWidth)),_=Math.max(1,Math.round(u?u.height:window.innerHeight));return{w:g,h:_}}let a=0,c=0;function l(){const{w:u,h:g}=o();if(u===a&&g===c)return;a=u,c=g;const _=Math.max(1,Math.min(u,Math.round(g*rv))),m=Math.round((u-_)/2),p=document.documentElement.style;p.setProperty("--gx",m+"px"),p.setProperty("--gw",_+"px"),document.documentElement.classList.toggle("is-column",m>0),t.setPixelRatio(ou()),t.setSize(_,g),s.w=Si*(_/g),i.left=-s.w/2,i.right=s.w/2,i.top=Si/2,i.bottom=-Si/2,i.updateProjectionMatrix();for(const v of r)v(s)}window.addEventListener("resize",l),window.addEventListener("orientationchange",()=>setTimeout(l,120)),window.visualViewport&&window.visualViewport.addEventListener("resize",l),l();let f=0,h=0;function d(u){if(Lf||u<=0||u>.25||(u>1/45?(f++,h=0):(h++,h>20&&(f=Math.max(0,f-1))),f<50))return!1;f=0;const g=t.getPixelRatio(),_=g>1.5?1.5:g>1.25?1.25:g>1?1:0;return _?(Uf=_,a=0,l(),!0):!1}return{renderer:t,scene:e,camera:i,stage:s,resize:l,adaptQuality:d,onResize(u){r.push(u)},toWorld(u,g,_){const m=n.getBoundingClientRect();return _.x=((u-m.left)/m.width-.5)*s.w,_.y=(.5-(g-m.top)/m.height)*Si,_}}}const av={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1},ua=-40,lv=av&&"./"||"/";function cv(n){const i=document.createElement("canvas");i.width=512,i.height=1024;const s=i.getContext("2d"),r=s.createLinearGradient(0,0,0,1024);r.addColorStop(0,n.top),r.addColorStop(1,n.bottom),s.fillStyle=r,s.fillRect(0,0,512,1024);const o=512*.5,a=1024*.36,c=14;s.save(),s.globalAlpha=.16,s.fillStyle=n.stripe;for(let d=0;d<c;d++){const u=d/c*Math.PI*2,g=u+Math.PI*2/c*.45;s.beginPath(),s.moveTo(o,a),s.lineTo(o+Math.cos(u)*1024*1.5,a+Math.sin(u)*1024*1.5),s.lineTo(o+Math.cos(g)*1024*1.5,a+Math.sin(g)*1024*1.5),s.closePath(),s.fill()}s.restore(),s.save(),s.fillStyle=n.dot||"#ffffff";const l=18;for(let d=0;d<1024+l;d+=l){const u=d/1024,g=1+u*u*6.5;s.globalAlpha=.08+u*.14;for(let _=d/l%2*l*.5;_<512+l;_+=l)s.beginPath(),s.arc(_,d,g,0,Math.PI*2),s.fill()}s.restore();const f=s.createRadialGradient(o,a,10,o,a,512*.75);f.addColorStop(0,"rgba(255,246,224,0.35)"),f.addColorStop(1,"rgba(255,246,224,0)"),s.fillStyle=f,s.fillRect(0,0,512,1024),s.fillStyle="rgba(23,18,14,0.25)",s.fillRect(0,1024*.86,512,6),s.fillStyle="rgba(255,255,255,0.18)",s.fillRect(0,1024*.86+6,512,3);const h=new Mo(i);return h.colorSpace=Ie,h}function uv(n,t,e=null){const i=new Ce(1,1),s=new mn({color:16777215,depthWrite:!1,toneMapped:!1}),r=new L(i,s);r.position.z=ua,r.renderOrder=-20,r.frustumCulled=!1,n.add(r);const o=new mn({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),a=new L(i,o);a.position.z=ua+.5,a.renderOrder=-19.5,a.frustumCulled=!1,a.visible=!1,n.add(a);const c={entry:null,id:null,t:0,dur:.6},l=new L(i,new mn({color:$t.paper,transparent:!0,opacity:.42,depthWrite:!1,toneMapped:!1}));l.position.z=ua+1,l.renderOrder=-19,l.frustumCulled=!1,n.add(l);const f=new Map;let h=null,d=null;function u(M,E){const R=t.w*1.08,S=t.h*1.08;let b=R,D=R/E;D<S&&(D=S,b=S*E),M.scale.set(b,D,1),M.position.y=(S-D)/2}function g(){u(r,h?h.aspect:.5),c.entry&&u(a,c.entry.aspect),l.scale.set(t.w*1.08*1.05,t.h*1.08*1.05,1)}function _(M){h=M,s.map!==M.tex&&(s.map=M.tex,s.needsUpdate=!0),g()}function m(){c.entry=null,c.id=null,a.visible=!1,o.opacity=0}function p(M){const E=f.get(M.id);if(E)return E;const R={tex:cv(M.colors),aspect:.5};f.set(M.id,R);const S=new Image;return S.decoding="async",S.onload=()=>{if(!S.naturalWidth)return;const b=new ze(S);b.colorSpace=Ie,b.needsUpdate=!0;const D={tex:b,aspect:S.naturalWidth/S.naturalHeight};if(e)try{e(b)}catch{}f.set(M.id,D),c.id===M.id?(c.entry=D,o.map=b,o.needsUpdate=!0,g()):d===M.id&&h===R&&_(D),R.tex.dispose()},S.onerror=()=>{},S.src=`${lv}bg/${M.id}.webp`,R}function v(M){M&&(m(),d=M.id,_(p(M)))}function y(M,E=.6){if(!M)return;c.entry&&_(c.entry),m(),d=M.id;const R=p(M);R!==h&&(c.entry=R,c.id=M.id,c.t=0,c.dur=Math.max(.05,E),o.map!==R.tex&&(o.map=R.tex,o.needsUpdate=!0),o.opacity=0,a.visible=!0,g())}function x(M){if(!c.entry)return;c.t+=M;const E=Math.min(1,c.t/c.dur);o.opacity=E*E*(3-2*E),E>=1&&(_(c.entry),m())}function T(M){for(const E of M)E&&p(E)}return{setLevel:v,crossfade:y,update:x,preload:T,resize:g,plane:r,veil:l,get fading(){return!!c.entry},get current(){return d}}}const fv={type:"apfel",label:"Apfel",kind:"food",radius:1.05,ellipsoid:[.98,.88,.98],cap:{fill:"#fbf2cf",rim:"#e23b2e",pattern:"seeds"},burst:"juice",burstColor:"#fff3b0",points:1};function hv(n,t=.06){const e=n.geometry,i=ie(e.clone()),s=(h,d)=>Math.round(h.getX(d)*1e3)+","+Math.round(h.getY(d)*1e3)+","+Math.round(h.getZ(d)*1e3),r=new Map,o=i.attributes.position,a=i.attributes.normal;for(let h=0;h<o.count;h++)r.set(s(o,h),h);const c=e.attributes.position,l=e.attributes.normal;for(let h=0;h<c.count;h++){const d=r.get(s(c,h));d!==void 0&&l.setXYZ(h,a.getX(d),a.getY(d),a.getZ(d))}l.needsUpdate=!0;const f=new L(i,Zn(t));return f.userData.isOutline=!0,n.add(f),n}function dv(){return be(512,256,(n,t,e)=>{const i=Re(8);n.fillStyle="#e3362b",n.fillRect(0,0,t,e),n.strokeStyle="#cc2a27",n.lineCap="round";for(let s=0;s<12;s++){const r=i()*t;n.lineWidth=2+i()*3,n.beginPath(),n.moveTo(r,e*(.05+i()*.2)),n.quadraticCurveTo(r+10,e*.5,r-4+i()*8,e*(.7+i()*.25)),n.stroke()}n.fillStyle="#9e1a1f",n.fillRect(0,0,t,e*.06),n.fillStyle="#9e1a1f",n.fillRect(0,e*.95,t,e*.05),n.fillStyle="#f7a07a";for(let s=0;s<90;s++)n.beginPath(),n.arc(i()*t,e*(.15+i()*.7),1.3,0,7),n.fill();n.fillStyle="#ffffff";for(const s of[.25*t-26,.75*t-26])n.beginPath(),n.ellipse(s,e*.33,14,34,.35,0,7),n.fill(),n.beginPath(),n.arc(s+10,e*.56,7,0,7),n.fill()})}function pv(){const n=new Kt(1,14,8),t=n.attributes.position;for(let e=0;e<t.count;e++){const i=t.getX(e),s=t.getY(e),r=t.getZ(e),o=Math.pow(1-i*i,.75);t.setXYZ(e,i*.34,s*.15*o+.05*i*i,r*.045*o)}return ie(n)}function mv(){const n=new Pt,t=[[0,.58],[.14,.66],[.38,.82],[.66,.84],[.88,.66],[.99,.36],[.98,.02],[.88,-.36],[.66,-.66],[.4,-.82],[.18,-.8],[0,-.72]].reverse(),e=new Yn(t.map(([c,l])=>new ut(c,l)),26);e.rotateY(-Math.PI/2);const i=new L(e,lt("#ffffff",{map:dv()}));n.add(hv(i,.06));const s=new Wl(new C(0,.55,0),new C(.02,.88,0),new C(.16,1.06,.02)),r=new L(ie(new Sn(s,6,.055,6,!1)),lt("#6b3a1a",{steps:2}));n.add(st(r,.035));const o=new L(pv(),lt("#4cb03a",{steps:2}));o.position.set(.38,.96,.05),o.rotation.set(.3,-.4,.42),n.add(st(o,.035));const a=new L(new Ce(.42,.025),lt("#2f8a2a",{steps:2,side:De}));a.userData.noOutline=!0;for(const c of[.05,-.05]){const l=a.clone();l.position.set(0,.01,c),l.userData.noOutline=!0,o.add(l)}return n}const gv=Object.freeze(Object.defineProperty({__proto__:null,build:mv,meta:fv},Symbol.toStringTag,{value:"Module"})),_v={type:"brezel",label:"Brezel",kind:"food",radius:1.3,ellipsoid:[1.35,1.05,.3],cap:{fill:"#f3d9a8",rim:"#8a4517",pattern:"crumb"},burst:"crumbs",burstColor:"#a85a22",points:1},vv=[[.42,-.6,.06],[.2,-.22,.12],[0,.08,.14],[-.3,.42,.06],[-.62,.78,0],[-1.02,.8,0],[-1.3,.38,0],[-1.24,-.22,0],[-.86,-.7,0],[-.32,-.95,0],[.32,-.95,0],[.86,-.7,0],[1.24,-.22,0],[1.3,.38,0],[1.02,.8,0],[.62,.78,0],[.3,.42,-.06],[0,.08,-.14],[-.2,-.22,-.12],[-.42,-.6,-.06]];function yv(){const n=new Pt,t=new di(vv.map(v=>new C(v[0],v[1],v[2])));t.curveType="centripetal";const e=72,i=9,s=new Sn(t,e,1,i,!1),r=s.attributes.position,o=new Float32Array(r.count*3),a=new C,c=new C,l=new Xt("#9c4f1c"),f=new Xt("#e9b46a"),h=new Xt("#7e3c14");for(let v=0;v<=e;v++){const y=v/e;t.getPointAt(y,a);const x=Math.exp(-Math.pow((y-.5)/.2,2));let T=.15+.15*x;v===0||v===e?T=.06:(v===1||v===e-1)&&(T*=.75);for(let M=0;M<=i;M++){const E=v*(i+1)+M;c.fromBufferAttribute(r,E).sub(a);const R=c.z;c.multiplyScalar(T),c.add(a),r.setXYZ(E,c.x,c.y,c.z);let S=x>.35&&R>.55?f:l;(v<3||v>e-3)&&(S=h),o[E*3]=S.r,o[E*3+1]=S.g,o[E*3+2]=S.b}}s.setAttribute("color",new Ae(o,3));const d=ie(s),u=new L(d,lt("#ffffff",{vertexColors:!0}));n.add(st(u,.055));const g=Re(9),_=new So(.05,0),m=lt("#ffffff",{steps:2}),p=new C;for(let v=0;v<30;v++){const y=.06+g()*.88;if(Math.abs(y-.5)<.09&&v%2===0)continue;t.getPointAt(y,p);const T=.15+.15*Math.exp(-Math.pow((y-.5)/.2,2)),M=v%2?-1:1,E=new L(_,m),R=(g()-.5)*1.2;E.position.set(p.x+Math.sin(R)*T*.5,p.y+Math.sin(R)*T*.5,p.z+M*T*.92),E.rotation.set(g()*3,g()*3,g()*3),E.scale.setScalar(.8+g()*.6),E.userData.noOutline=!0,n.add(E)}return n}const xv=Object.freeze(Object.defineProperty({__proto__:null,build:yv,meta:_v},Symbol.toStringTag,{value:"Module"})),Mv={type:"champignon",label:"Champignon",kind:"food",radius:1.05,ellipsoid:[1.05,.95,1.05],cap:{fill:"#f7eedb",rim:"#e0c99c",pattern:"plain"},burst:"crumbs",burstColor:"#eadbb8",points:1};function bv(){const n=new Pt,t=new Pt;t.position.y=.02,n.add(t);const e=Jt([[0,.86],[.38,.82],[.7,.66],[.92,.4],[1.04,.14],[1.04,0],[.96,-.08],[.84,-.06],[.6,.02],[.3,.06],[0,.07]].reverse(),30);t.add(st(new L(e,lt("#f0d9a8")),.06));const i=be(256,256,(h,d,u)=>{const g=d/2,_=u/2;h.fillStyle="#8b5b38",h.fillRect(0,0,d,u),h.strokeStyle="#4e2e19",h.lineWidth=3;for(let m=0;m<56;m++){const p=m/56*Math.PI*2;h.beginPath(),h.moveTo(g+Math.cos(p)*d*.12,_+Math.sin(p)*u*.12),h.lineTo(g+Math.cos(p)*d*.5,_+Math.sin(p)*u*.5),h.stroke()}}),s=new L(new Oi(.2,.9,30,1),lt("#ffffff",{map:i,steps:2,side:De}));s.rotation.x=Math.PI/2,s.position.y=-.03,s.userData.noOutline=!0,t.add(s);const r=Jt([[0,-.95],[.3,-.95],[.38,-.88],[.37,-.6],[.31,-.25],[.29,0],[0,.02]],18);t.add(st(new L(r,lt("#f8efdc")),.055));const o=lt("#d6b07a",{steps:2}),a=new Kt(1,8,4),c=new C(0,0,1),l=Re(13);for(let h=0;h<9;h++){const d=l()*Math.PI*2,u=.45+l()*.85,g=new C(Math.cos(d)*Math.cos(u),Math.sin(u),Math.sin(d)*Math.cos(u)),_=new L(a,o);_.position.set(g.x*.98,.04+g.y*.82,g.z*.98),_.quaternion.setFromUnitVectors(c,g);const m=.05+l()*.04;_.scale.set(m*1.3,m,.025),_.userData.noOutline=!0,t.add(_)}const f=Ut("#ffffff");for(const h of[0,Math.PI]){const d=h-.75,u=.75,g=new C(Math.sin(d)*Math.cos(u),Math.sin(u),Math.cos(d)*Math.cos(u)),_=new L(a,f);_.position.set(g.x*1,.04+g.y*.82,g.z*1),_.quaternion.setFromUnitVectors(c,g),_.rotateZ(.9),_.scale.set(.07,.26,.03),_.userData.noOutline=!0,t.add(_)}return n}const Sv=Object.freeze(Object.defineProperty({__proto__:null,build:bv,meta:Mv},Symbol.toStringTag,{value:"Module"})),wv={type:"chili",label:"Chili",kind:"hazard",radius:1.25,ellipsoid:[.8,1.1,.5],cap:{fill:"#ffb36b",rim:"#d61f1f",pattern:"seeds"},burst:"sparks",burstColor:"#ff7a1a",points:1},au=.99,Ir=2;function Dr(n,t,e,i){const s=(au-t)/Ir;return i.set(Ir-(Ir-n)*Math.cos(s),au-(Ir-n)*Math.sin(s),e),i}function Ev(){const n=new Pt,t=lt("#e3201b"),e=lt("#3a9a2c"),i=lt("#ff7417",{steps:2}),s=Ut("#ffd83a"),r=Ut("#ffffff"),a=Jt([[0,-1.2],[.06,-1.06],[.13,-.8],[.2,-.5],[.27,-.2],[.33,.1],[.38,.4],[.41,.62],[.4,.78],[.33,.9],[.18,.97],[0,.99]],16),c=a.attributes.position,l=new C;for(let M=0;M<c.count;M++){l.fromBufferAttribute(c,M);const R=1+(ui(l.x*3+2,l.y*2.2,l.z*3,9)-.5)*.25;Dr(l.x*R,l.y,l.z*R,l),c.setXYZ(M,l.x,l.y,l.z)}a.computeVertexNormals();const f=st(new L(a,t),.06);n.add(f);const h=new Oe(.035,.5,2,6);for(const M of[1,-1])for(const[E,R]of[[.35,1],[-.35,.6]]){const S=Dr(-.12,E,M*.3,new C),b=Dr(-.12,E-.1,M*.3,new C),D=new L(h,r);D.position.copy(S),D.scale.set(1,R,.4),D.rotation.z=Math.atan2(b.y-S.y,b.x-S.x)-Math.PI/2,D.userData.noOutline=!0,n.add(D)}const d=st(new L(Jt([[0,-.1],[.3,-.08],[.36,0],[.28,.08],[0,.12]],12),e),.045);d.position.set(0,.97,0),n.add(d);const u=new di([new C(0,1,0),new C(.03,1.22,0),new C(.16,1.38,0),new C(.32,1.44,0)]),g=st(new L(ie(new Sn(u,8,.075,6,!1)),e),.045);n.add(g);const _=st(new L(new Kt(.075,8,6),e),.045);_.position.set(.32,1.44,0),n.add(_);const m=Jt([[0,-.2],[.11,-.15],[.15,-.03],[.12,.1],[.06,.24],[0,.42]],10),p=m.clone();p.scale(1,1,.35);const v=m.clone();v.scale(.55,.6,.85),v.translate(0,-.06,0);const y=[[.55,0,1.15,-.5],[.55,Math.PI,1,.6],[0,.6,.95,-.9],[.05,-2.4,.9,1],[-.5,1.7,.8,.5],[-.55,-1.2,.75,-.4],[.75,1.9,.85,.2],[.2,3.9,.8,.3]];for(const[M,E,R,S]of y){const b=Dr(0,M,0,new C),D=.36-(.6-M)*.05,O=new Pt;O.position.copy(b),O.rotation.y=E;const H=new Pt;H.position.set(D+.2*R,.1,0),H.rotation.z=-.8+S*.3,H.scale.setScalar(R*1.55),H.add(st(new L(p,i),.04));const W=new L(v,s);W.userData.noOutline=!0,H.add(W),O.add(H),n.add(O)}n.updateMatrixWorld(!0);const T=new Fi().setFromObject(f).getCenter(new C);for(const M of n.children)M.position.sub(T);return n}const Tv=Object.freeze(Object.defineProperty({__proto__:null,build:Ev,meta:wv},Symbol.toStringTag,{value:"Module"})),Av={type:"croissant",label:"Croissant",kind:"food",radius:1.25,ellipsoid:[1.3,.8,.45],cap:{fill:"#f8dfa4",rim:"#d0802a",pattern:"crumb"},burst:"crumbs",burstColor:"#eaa53c",points:1},Rv=5;function Pv(){const n=new Pt,t=.95,e=Math.PI*1.17,i=-Math.PI*.17,s=new bn;s.getPoint=(v,y=new C)=>{const x=e+(i-e)*v,T=Math.abs(v-.5)*2;return y.set(Math.cos(x)*t*(1-.12*T*T),Math.sin(x)*t-.15*T*T*T,0)};const r=60,o=12,a=new Sn(s,r,1,o,!1),c=a.attributes.position,l=new Float32Array(c.count*3),f=new C,h=new C,d=new Xt("#b0581a"),u=new Xt("#e8952e"),g=new Xt("#f8c45c");for(let v=0;v<=r;v++){const y=v/r;s.getPointAt(y,f);const x=Math.abs(Math.sin(Math.PI*Rv*y)),T=Math.pow(Math.sin(Math.PI*Math.min(Math.max(y,.02),.98)),.75);let M=Math.max(.07,.56*T*(.78+.22*Math.sqrt(x)));(v===0||v===r)&&(M=.02);for(let E=0;E<=o;E++){const R=v*(o+1)+E;h.fromBufferAttribute(c,R).sub(f),h.multiplyScalar(M),h.z*=.8,h.add(f),c.setXYZ(R,h.x,h.y,h.z);const S=x<.3?d:x<.75?u:g;l[R*3]=S.r,l[R*3+1]=S.g,l[R*3+2]=S.b}}a.setAttribute("color",new Ae(l,3));const _=ie(a);_.computeBoundingBox();const m=_.boundingBox;_.translate(-(m.min.x+m.max.x)/2,-(m.min.y+m.max.y)/2,0);const p=new L(_,lt("#ffffff",{vertexColors:!0}));return n.add(st(p,.06)),n}const Cv=Object.freeze(Object.defineProperty({__proto__:null,build:Pv,meta:Av},Symbol.toStringTag,{value:"Module"})),Iv={type:"energydose",label:"Energydose",kind:"food",radius:.95,ellipsoid:[.43,1.06,.43],cap:{fill:"#f4d03a",rim:"#c9d2dc",pattern:"liquid"},burst:"fizz",burstColor:"#f7e04a",points:1};function Dv(n,t=.06){const e=n.geometry,i=ie(e.clone()),s=(h,d)=>Math.round(h.getX(d)*1e3)+","+Math.round(h.getY(d)*1e3)+","+Math.round(h.getZ(d)*1e3),r=new Map,o=i.attributes.position,a=i.attributes.normal;for(let h=0;h<o.count;h++)r.set(s(o,h),h);const c=e.attributes.position,l=e.attributes.normal;for(let h=0;h<c.count;h++){const d=r.get(s(c,h));d!==void 0&&l.setXYZ(h,a.getX(d),a.getY(d),a.getZ(d))}l.needsUpdate=!0;const f=new L(i,Zn(t));return f.userData.isOutline=!0,n.add(f),n}const Ci=-1.06,ks=1.07;function Lv(){return be(512,512,(n,t,e)=>{const i="#17120e",s=o=>(1-(o-Ci)/(ks-Ci))*e;n.fillStyle="#1f52c4",n.fillRect(0,0,t,e),n.fillStyle="#0d3b8c",n.beginPath(),n.moveTo(0,s(-.2)),n.lineTo(t,s(.5)),n.lineTo(t,s(-.95)),n.lineTo(0,s(-.95)),n.closePath(),n.fill(),n.fillStyle="#d5dde6",n.strokeStyle=i,n.lineWidth=4,n.beginPath(),n.moveTo(0,s(-.12)),n.lineTo(t,s(.58)),n.lineTo(t,s(.46)),n.lineTo(0,s(-.24)),n.closePath(),n.fill(),n.stroke();for(const o of[.25*t,.75*t]){const c=[[10,-70],[-22,4],[-2,4],[-14,70],[24,-12],[4,-12],[18,-70]];n.beginPath(),c.forEach(([l,f],h)=>{const d=o+l*1.15,u=s(.12)+f*1.15*1.3;h?n.lineTo(d,u):n.moveTo(d,u)}),n.closePath(),n.fillStyle="#ffd21a",n.lineWidth=7,n.strokeStyle=i,n.lineJoin="round",n.stroke(),n.fill(),n.fillStyle="#fff4a6",n.beginPath(),n.moveTo(o+8*1.15,s(.12)-60*1.15*1.3),n.lineTo(o-12*1.15,s(.12)-4),n.lineTo(o-4*1.15,s(.12)-4),n.closePath(),n.fill()}const r=(o,a)=>{n.fillStyle="#c9d2dc",n.fillRect(0,s(a),t,s(o)-s(a)),n.fillStyle="#eef3f8",n.fillRect(0,s(a)+(s(o)-s(a))*.25,t,(s(o)-s(a))*.2)};r(.86,ks),r(Ci,-.94),n.fillStyle=i,n.fillRect(0,s(.86)-2,t,5),n.fillRect(0,s(-.94)-2,t,5),n.fillStyle="rgba(255,255,255,0.55)";for(const o of[.1*t,.6*t])n.fillRect(o,s(.84),10,s(-.92)-s(.84))})}function Uv(){const n=new Pt,t=[[0,Ci+.02],[.28,Ci],[.36,-1.03],[.42,-.94],[.43,-.8],[.43,0],[.43,.8],[.4,.92],[.35,1],[.36,ks],[.33,ks+.005],[.31,1.02],[0,1.02]],e=new Yn(t.map(([a,c])=>new ut(a,c)),24),i=e.attributes.position,s=e.attributes.uv;for(let a=0;a<i.count;a++)s.setY(a,(i.getY(a)-Ci)/(ks-Ci));e.rotateY(-Math.PI/2);const r=new L(e,lt("#ffffff",{map:Lv()}));n.add(Dv(r,.055));const o=new L(new Ke(.2,.03,.13,2,.012),lt("#aeb8c4",{steps:2}));return o.position.set(0,1.04,.07),n.add(st(o,.025)),n}const Nv=Object.freeze(Object.defineProperty({__proto__:null,build:Uv,meta:Iv},Symbol.toStringTag,{value:"Module"})),Ov={type:"espresso",label:"Espresso",kind:"power",radius:1.2,ellipsoid:[1,.95,1],cap:{fill:"#3b1f10",rim:"#ffffff",pattern:"liquid"},burst:"sparks",burstColor:"#f5b21a",points:1};let Lr=null;function zv(){return Lr||(Lr=be(128,128,(n,t,e)=>{const i=[[1,"rgba(255,214,90,0.22)"],[.8,"rgba(255,205,60,0.38)"],[.62,"rgba(255,196,40,0.55)"]];for(const[s,r]of i)n.fillStyle=r,n.beginPath(),n.arc(t/2,e/2,s*t/2-1,0,Math.PI*2),n.fill()}),Lr)}function Fv(n,t){const e=new xo(new tr({map:zv(),transparent:!0,depthWrite:!1}));e.scale.set(t,t,1),e.userData.noOutline=!0,e.userData.glow=!0;const i=new C;e.onBeforeRender=function(){const s=this.parent;s&&(s.getWorldPosition(i),i.z-=1.6,s.worldToLocal(i),this.position.copy(i),this.updateMatrixWorld())},n.add(e)}function kv(n){const t=new pi;return[[.1,1],[-.45,-.05],[-.02,-.05],[-.2,-1],[.45,.15],[.02,.15],[.25,1]].forEach(([i,s],r)=>r?t.lineTo(i*n,s*n):t.moveTo(i*n,s*n)),t.closePath(),t}function Bv(){const n=new Pt;Fv(n,3.2);const t=new Pt;t.rotation.x=.42,n.add(t);const e=lt("#ffffff"),i=new L(Jt([[0,-.62],[.42,-.62],[.5,-.58],[.95,-.5],[1.02,-.44],[.98,-.41],[.55,-.48],[0,-.5]],22),e);t.add(st(i,.05));const s=new L(new on(.75,.025,4,32),Ut("#f5b21a"));s.rotation.x=Math.PI/2,s.position.y=-.455,s.userData.noOutline=!0,t.add(s);const r=[[0,-.5],[.3,-.5],[.4,-.44],[.52,-.2],[.58,.1],[.6,.3],[.58,.34],[.52,.33],[.5,.1],[0,.08]],o=new L(Jt(r,20),e);t.add(st(o,.055));const a=new L(new Fe(.51,28),Ut("#3b1f10"));a.rotation.x=-Math.PI/2,a.position.y=.24,a.userData.noOutline=!0,t.add(a);const c=new L(new Oi(.36,.5,28),Ut("#b8773c"));c.rotation.x=-Math.PI/2,c.position.y=.245,c.userData.noOutline=!0,t.add(c);const l=new L(new Fe(.07,10),Ut("#ffffff"));l.rotation.x=-Math.PI/2,l.position.set(-.15,.25,-.05),l.scale.set(1.6,1,1),l.userData.noOutline=!0,t.add(l);const f=new L(new on(.2,.065,6,12,Math.PI*1.3),e);f.position.set(.6,-.08,0),f.rotation.z=-Math.PI*.65,t.add(st(f,.045));const h=new ki(kv(.3),{depth:.05,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1}),d=ie(h.clone()),u=lt("#f5b21a",{emissive:"#7a4c00",steps:2});for(const m of[1,-1]){const p=new L(h,u),v=new L(d,Zn(.03));v.userData.isOutline=!0,p.add(v),p.position.set(0,-.08,m*.56),p.rotation.set(m>0?-.13:.13,m>0?0:Math.PI,0),t.add(p)}const g=lt("#fff6e0",{steps:2}),_=[[-.22,.95,0],[.05,1.15,1],[.3,.9,2]];for(const[m,p,v]of _){const y=[];for(let b=0;b<=6;b++){const D=b/6;y.push(new C(m+Math.sin(D*Math.PI*2+v)*.11,.42+D*(p-.42),Math.cos(D*5+v)*.05))}const x=new di(y),T=new Sn(x,14,1,5,!1),M=T.attributes.position,E=new C,R=new C;for(let b=0;b<=14;b++){x.getPointAt(b/14,E);const D=.055*(1-b/14*.65);for(let O=0;O<=5;O++){const H=b*6+O;R.fromBufferAttribute(M,H).sub(E).multiplyScalar(D).add(E),M.setXYZ(H,R.x,R.y,R.z)}}const S=new L(ie(T),g);t.add(st(S,.03))}return t.position.y=-.18,n}const Hv=Object.freeze(Object.defineProperty({__proto__:null,build:Bv,meta:Ov},Symbol.toStringTag,{value:"Module"})),Gv={type:"feuerwerk",label:"Feuerwerk",kind:"power",radius:1.2,ellipsoid:[.55,1.2,.45],cap:{fill:"#3a2a1e",rim:"#f5b21a",pattern:"plain"},burst:"sparks",burstColor:"#f5b21a",points:1},Vv="#ffd23f";function lu(n,t,e,i,s){const r=new pi;for(let a=0;a<n*2;a++){const c=a/(n*2)*Math.PI*2+Math.PI/2,l=a%2?e:t,f=Math.cos(c)*l,h=Math.sin(c)*l;a===0?r.moveTo(f,h):r.lineTo(f,h)}r.closePath();const o=new ki(r,{depth:i,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:1,curveSegments:1});return o.translate(0,0,-i/2),ie(o)}function Ur(n,t=.05,e=.13){return st(n,t),st(n,e,Vv),n}function Wv(){const n=new Pt,t=new Pt;t.rotation.z=-.45,n.add(t);const e=lt("#f5b21a",{emissive:"#6a3f00"}),i=lt("#e23b2e",{emissive:"#3a0800"}),s=lt("#4a3324",{steps:2}),r=Ut("#ffe14a"),o=Ut("#ffffff"),a=Jt([[0,-.72],[.28,-.72],[.32,-.67],[.32,.44],[.29,.48],[0,.48]],20);t.add(Ur(new L(a,e)));const c=Jt([[0,.44],[.33,.44],[.35,.5],[.27,.72],[.13,.92],[0,1]],20);t.add(Ur(new L(c,i)));for(const[T,M]of[[.12,.26],[-.22,-.08]]){const E=new L(Jt([[.32,T-.005],[.328,T],[.328,M],[.32,M+.005]],20),i);E.userData.noOutline=!0,t.add(E)}const l=new L(new Oe(1,1,2,8),o);l.scale.set(.04,.3,.015),l.position.set(-.15,0,.29),l.rotation.y=-.5,l.userData.noOutline=!0,t.add(l);const f=l.clone();f.scale.set(.035,.08,.015),f.position.set(-.15,.6,.27),t.add(f);const h=new pi;h.moveTo(0,.2),h.lineTo(.3,-.2),h.lineTo(.3,-.42),h.lineTo(0,-.3),h.closePath();const d=new ki(h,{depth:.04,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:1,curveSegments:1});d.translate(0,0,-.02);const u=ie(d);for(let T=0;T<3;T++){const M=new Pt;M.rotation.y=T/3*Math.PI*2+.5;const E=Ur(new L(u,i),.04,.1);E.position.set(.28,-.42,0),M.add(E),t.add(M)}const g=new di([new C(0,-.7,0),new C(.05,-.92,.02),new C(-.1,-1.06,0),new C(.02,-1.2,0)]);t.add(st(new L(ie(new Sn(g,10,.04,5,!1)),s),.035));const _=new Pt;_.position.set(.02,-1.24,0),t.add(_);const m=lu(6,.3,.12,.06,.02),p=Ur(new L(m,r),.04,.09);_.add(p);const v=new L(m,r);st(v,.04),v.rotation.y=Math.PI/2,_.add(v);const y=new L(new Kt(.08,10,8),o);y.userData.noOutline=!0,_.add(y);const x=lu(4,.13,.04,.03,.012);for(const[T,M,E]of[[.6,.6,.1],[-.55,-.1,.15],[.45,-.75,-.1]]){const R=st(new L(x,r),.03);R.position.set(T,M,E),n.add(R)}return n}const Xv=Object.freeze(Object.defineProperty({__proto__:null,build:Wv,meta:Gv},Symbol.toStringTag,{value:"Module"})),jv={type:"happyhour",label:"Happy Hour",kind:"power",radius:1.25,ellipsoid:[1.2,1.2,.34],cap:{fill:"#ffd75a",rim:"#e08a12",pattern:"plain"},burst:"sparks",burstColor:"#f5b21a",points:1},$v='900 {S}px Impact,Haettenschweiler,"Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif',Rs=Math.PI/5;function qv(n,t,e){let i=(n-Math.PI/2)%(2*Rs);i<0&&(i+=2*Rs);const s=Math.min(i,2*Rs-i);return t*e*Math.sin(Rs)/(t*Math.sin(s)+e*Math.sin(Rs-s))}function Yv(n,t,e){const i=new Kt(1,60,10);i.rotateX(Math.PI/2);const s=ie(i),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o),f=qv(Math.atan2(c,a),n,t),h=Math.sign(l)*Math.pow(Math.abs(l),.55)*e;r.setXYZ(o,a*f,c*f,h)}return s.computeVertexNormals(),s}function Zv(){return be(256,256,(n,t,e)=>{n.fillStyle="#e23b2e",n.fillRect(0,0,t,e),n.strokeStyle="#fff6e0",n.lineWidth=6,n.beginPath(),n.arc(t/2,e/2,t*.44,0,Math.PI*2),n.stroke(),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";const i=(s,r,o)=>{n.font=$v.replace("{S}",o),n.lineWidth=12,n.strokeStyle="#17120e",n.strokeText(s,t/2,r),n.fillStyle="#ffd23a",n.fillText(s,t/2,r)};i("HAPPY",e*.37,74),i("HOUR",e*.65,80)})}function Jv(){return be(256,256,(n,t,e)=>{const i=t/2,s=e/2;n.fillStyle="rgba(255,214,70,0.55)";for(let a=0;a<12;a++){const c=a/12*Math.PI*2;n.beginPath(),n.moveTo(i,s),n.lineTo(i+Math.cos(c-.09)*t*.5,s+Math.sin(c-.09)*e*.5),n.lineTo(i+Math.cos(c+.09)*t*.5,s+Math.sin(c+.09)*e*.5),n.closePath(),n.fill()}const r=n.createRadialGradient(i,s,0,i,s,t/2);r.addColorStop(0,"rgba(255,220,90,0.95)"),r.addColorStop(.45,"rgba(255,205,60,0.7)"),r.addColorStop(1,"rgba(255,190,40,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=r,n.fillRect(0,0,t,e),n.globalCompositeOperation="source-over";const o=n.createRadialGradient(i,s,0,i,s,t*.42);o.addColorStop(0,"rgba(255,224,110,0.8)"),o.addColorStop(1,"rgba(255,200,60,0)"),n.fillStyle=o,n.fillRect(0,0,t,e)})}const fa=new C,cu=new C;function Kv(){const n=new Pt,t=new xo(new tr({map:Jv(),transparent:!0,depthWrite:!1}));t.scale.set(3.6,3.6,1),t.userData.noOutline=!0,t.userData.fx="glow",t.onBeforeRender=function(l,f,h){fa.setFromMatrixPosition(this.parent.matrixWorld),cu.setFromMatrixColumn(h.matrixWorld,2).normalize(),fa.addScaledVector(cu,-1.6),this.matrixWorld.setPosition(fa)},n.add(t);const e=lt("#f8be22",{emissive:new Xt("#6b4300")}),i=new L(Yv(1.3,.62,.3),e);n.add(st(i,.065));const s=Jt([[0,-.36],[.5,-.36],[.6,-.31],[.63,0],[.6,.31],[.5,.36],[0,.36]],28);s.rotateX(Math.PI/2),n.add(st(new L(s,lt("#e23b2e")),.05));const r=Zv(),o=new Fe(.55,28);for(const l of[1,-1]){const f=new L(o,Ut("#ffffff",{map:r}));f.position.z=.365*l,l<0&&(f.rotation.y=Math.PI),f.userData.noOutline=!0,n.add(f)}const a=Ut("#ffffff"),c=new Kt(1,8,4);for(const l of[1,-1])for(const[f,h,d,u,g]of[[-.62,.36,.95,.05,.2],[-.12,.98,.1,.045,.14]]){const _=new L(c,a);_.position.set(f*l,h,.24*l),_.rotation.z=d*l,_.scale.set(u,g,.03),_.userData.noOutline=!0,n.add(_)}return n}const Qv=Object.freeze(Object.defineProperty({__proto__:null,build:Kv,meta:jv},Symbol.toStringTag,{value:"Module"})),ty={type:"icedlatte",label:"Iced Latte",kind:"food",radius:1.2,ellipsoid:[.72,1.05,.72],cap:{fill:"#c8915e",rim:"#e9f4fa",pattern:"liquid"},burst:"juice",burstColor:"#9a6438",points:1},Nr=[[-1.2,"#dcecf4"],[-1.08,"#4a2410"],[-.5,"#8a4f26"],[-.05,"#c8915e"],[.3,"#f2e0c2"],[.72,"#e4f2f9"]],ho=.52,Ti=.7,Bs=-1.2,Ze=.95,wi=n=>ho+(Ti-ho)*(n-Bs)/(Ze-Bs);function ey(){const n=new Pt,t=[[0,Bs],[ho-.06,Bs],[ho,Bs+.05]];for(let p=1;p<Nr.length;p++){const v=Nr[p][0];t.push([wi(v),v-.004],[wi(v),v+.004])}t.push([Ti,Ze],[Ti+.05,Ze+.02],[Ti+.05,Ze+.08],[0,Ze+.08]);const e=Jt(t,18),i=e.attributes.position,s=new Float32Array(i.count*3),r=new Xt;for(let p=0;p<i.count;p++){const v=i.getY(p);let y=Nr[0][1];for(const[x,T]of Nr)v>=x-1e-4&&(y=T);v>Ze-.01&&(y="#ffffff"),r.set(y),s[p*3]=r.r,s[p*3+1]=r.g,s[p*3+2]=r.b}e.setAttribute("color",new Ae(s,3));const o=new L(e,lt("#ffffff",{vertexColors:!0}));n.add(st(o,.06));const a=Re(4),c=new Ke(.34,.3,.2,1,.06),l=lt("#d9f1fb",{steps:2}),f=Ut("#ffffff"),h=new Ce(.16,.05);for(let p=0;p<6;p++){const v=p/6*Math.PI*2+.3+a()*.3,y=.42+p%2*.2,x=wi(y)-.02,T=new L(c,l);T.position.set(Math.sin(v)*x,y,Math.cos(v)*x),T.rotation.set(0,v,(a()-.5)*.8),n.add(st(T,.03));const M=new L(h,f);M.position.set(-.06,.06,.105),M.rotation.z=.5,M.userData.noOutline=!0,T.add(M)}const d=[[Ti+.09,Ze+.04],[Ti+.1,Ze+.12],[Ti-.02,Ze+.15],[.6,Ze+.27],[.4,Ze+.38],[.2,Ze+.42],[0,Ze+.43]],u=new L(Jt(d,18),lt("#cfe8f4",{side:De}));n.add(st(u,.05));const g=new L(new Qe(.08,.08,1,8),lt("#2f6fd6"));g.position.set(.17,Ze+.55,0),g.rotation.z=-.28,n.add(st(g,.04));const _=Ut("#ffffff");for(const p of[0,.2,.4]){const v=new L(new Qe(.084,.084,.09,8,1,!0),_);v.position.y=p,v.userData.noOutline=!0,g.add(v)}const m=Ut("#ffffff",{side:De});for(const p of[-.7,Math.PI-.7]){const v=new L(new Qe(wi(.8)+.008,wi(-.9)+.008,1.7,2,1,!0,0,.13),m);v.position.y=-.05,v.rotation.y=p;const y=new L(new Qe(wi(.8)+.008,wi(.1)+.008,.7,2,1,!0,0,.06),m);y.position.y=.45,y.rotation.y=p+.22;for(const x of[v,y])x.userData.noOutline=!0,n.add(x)}n.position.y=0;for(const p of n.children)p.position.y-=.25;return n}const ny=Object.freeze(Object.defineProperty({__proto__:null,build:ey,meta:ty},Symbol.toStringTag,{value:"Module"})),iy={type:"kaesekrainer",label:"Käsekrainer",kind:"food",radius:1.2,ellipsoid:[1.45,.55,.42],cap:{fill:"#f2a49a",rim:"#a8401f",pattern:"meat"},burst:"sauce",burstColor:"#f4c430",points:1},Nf=1.05,ql=.42,Je=3,yl=(Je-Je*Math.cos((Nf+ql)/Je))*.5,sy=new C(0,0,1);function Or(n,t,e=ql){const i=n/Je,s=e*Math.sin(t),r=new C((Je-s)*Math.sin(i),Je-(Je-s)*Math.cos(i)-yl,e*Math.cos(t)),o=new C(Je*Math.sin(i),Je-Je*Math.cos(i)-yl,0);return{p:r,n:r.clone().sub(o).normalize()}}function zr(n,{p:t,n:e},i=0,s=0){return n.position.copy(t).addScaledVector(e,s),n.quaternion.setFromUnitVectors(sy,e),n.rotateZ(i),n.userData.noOutline=!0,n}function ry(){const n=new Pt,t=new Oe(ql,2*Nf,5,14,12);t.rotateZ(-Math.PI/2);const e=ie(t),i=e.attributes.position;for(let f=0;f<i.count;f++){const h=i.getX(f),d=i.getY(f),u=i.getZ(f),g=h/Je;i.setXYZ(f,(Je-d)*Math.sin(g),Je-(Je-d)*Math.cos(g)-yl,u)}e.computeVertexNormals(),n.add(st(new L(e,lt("#b9492a")),.06));const s=new Kt(1,8,4),r=Ut("#3b170c");for(const f of[0,Math.PI,Math.PI/2,-Math.PI/2])for(const h of[-.78,-.26,.26,.78]){const d=zr(new L(s,r),Or(h,f),.55);d.scale.set(.055,.36,.065),n.add(d)}const o=lt("#ffd43a",{steps:2}),a=new Kt(1,8,4),c=Re(9);for(let f=0;f<12;f++){const h=-1.15+f/11*2.3+(c()-.5)*.15,d=f%4*(Math.PI/2)+.75+(c()-.5)*.4,u=zr(new L(a,o),Or(h,d),c()*3),g=.06+c()*.04;u.scale.set(g*1.2,g,g*.45),n.add(u)}const l=Ut("#ffffff");for(const f of[.62,Math.PI-.62]){const h=zr(new L(s,l),Or(-.45,f),Math.PI/2+.06);h.scale.set(.045,.42,.03),n.add(h);const d=zr(new L(s,l),Or(.2,f),0);d.scale.set(.05,.05,.03),n.add(d)}return n}const oy=Object.freeze(Object.defineProperty({__proto__:null,build:ry,meta:iy},Symbol.toStringTag,{value:"Module"})),ay={type:"kartoffel",label:"Kartoffel",kind:"food",radius:1,ellipsoid:[1.05,.78,.72],cap:{fill:"#fbeaa2",rim:"#e8c25a",pattern:"plain"},burst:"crumbs",burstColor:"#f3dc8a",points:1};function Ps(n,t,e,i,s=.005){const r=t.attributes.position,o=t.attributes.normal,a=new C().fromBufferAttribute(r,e),c=new C().fromBufferAttribute(o,e);return i.position.copy(a).addScaledVector(c,s),i.lookAt(a.clone().addScaledVector(c,2)),i.userData.noOutline=!0,n.add(i),i}function Fr(n,t){const e=n.attributes.position,i=new C;let s=0,r=-1/0;for(let o=0;o<e.count;o++){i.fromBufferAttribute(e,o).normalize();const a=i.dot(t);a>r&&(r=a,s=o)}return s}function ly(){const n=new Pt,t=Js([1.05,.77,.7],{detail:4,amp:.09,freq:1.2,seed:3}),e=new L(t,lt("#f2cd62"));n.add(st(e,.06));const i=Re(17),s=new Fe(1,9),r=Ut("#9c6424"),o=Ut("#d9a443"),a=[[.6,.3,.75],[-.5,-.4,.75],[.1,.6,-.8],[-.7,.2,-.6],[.8,-.4,-.3],[-.1,-.7,.2]];for(const d of a){const u=Fr(t,new C(...d).normalize()),g=.06+i()*.04,_=new L(s,o);_.scale.set(g*1.9,g*1.3,1),Ps(n,t,u,_,.004).rotateZ(i()*3);const m=new L(s,r);m.scale.set(g*1.3,g*.6,1),Ps(n,t,u,m,.009).rotateZ(i()*3)}const c=Ut("#fffbe6");for(const d of[[-.45,.4,.8],[.45,.4,-.8]]){const u=Fr(t,new C(...d).normalize()),g=new L(s,c);g.scale.set(.2,.08,1),Ps(n,t,u,g,.01).rotateZ(.6);const _=Fr(t,new C(d[0]+.25,d[1]-.12,d[2]).normalize()),m=new L(s,c);m.scale.set(.05,.05,1),Ps(n,t,_,m,.01)}const l=new Fe(1,7),f=Ut("#3a9a34"),h=Ut("#25702a");for(const d of[[.15,.75,.55],[-.2,.55,-.75]]){const u=Fr(t,new C(...d).normalize()),g=Ps(n,t,u,new Pt,.012);g.rotateZ(i()*6);for(let _=0;_<3;_++){const m=_*2.1,p=new L(l,_===1?h:f);p.scale.set(.13,.085,1),p.position.set(Math.cos(m)*.1,Math.sin(m)*.1,_*.002),p.rotation.z=m,p.userData.noOutline=!0,g.add(p)}}return n}const cy=Object.freeze(Object.defineProperty({__proto__:null,build:ly,meta:ay},Symbol.toStringTag,{value:"Module"})),uy={type:"krapfen",label:"Krapfen",kind:"food",radius:1.15,ellipsoid:[1.08,.9,.95],cap:{fill:"#d42a2a",rim:"#f3d6a0",pattern:"cream"},burst:"sauce",burstColor:"#d42a2a",points:1};function fy(){const n=new Pt,t=new Pt;t.rotation.x=.55,n.add(t);const e=1.08,i=.74,s=ie(new er(1,6)),r=s.attributes.position,o=new Float32Array(r.count*3),a=new Xt("#c9772c"),c=new Xt("#f6dca6"),l=new Xt("#ffffff"),f=new Xt("#a85a1e"),h=new C;for(let m=0;m<r.count;m++){h.fromBufferAttribute(r,m);const p=h.y,v=e*(1+.05*Math.exp(-p*p*30));r.setXYZ(m,h.x*v,Math.sign(p)*Math.pow(Math.abs(p),1.15)*i,h.z*v);let y=a;Math.abs(p)<.13?y=c:Math.abs(p)<.2?y=f:p>.35?ui(h.x*4+3,h.y*4,h.z*4+7,5)>.42-(p-.35)*.8&&(y=l):p<-.35&&ui(h.x*4+9,h.y*4,h.z*4+1,8)>.72&&(y=l),o[m*3]=y.r,o[m*3+1]=y.g,o[m*3+2]=y.b}s.setAttribute("color",new Ae(o,3)),s.computeVertexNormals();const d=new L(s,lt("#ffffff",{vertexColors:!0}));t.add(st(d,.06));const u=lt("#d42a2a",{steps:2}),g=new L(ie(new Kt(1,12,8)),u);g.geometry.scale(.3,.13,.3).computeVertexNormals(),g.position.set(.05,i*.98,.05),t.add(st(g,.035));const _=new L(new Kt(.06,6,4),Ut("#ffffff"));_.scale.set(1.3,.6,.9),_.position.set(-.04,i*.98+.11,.1),_.userData.noOutline=!0,t.add(_);for(const m of[.4,.4+Math.PI]){const p=new L(ie(new Kt(1,10,8)),u);p.geometry.scale(.14,.11,.08).computeVertexNormals(),p.position.set(Math.sin(m)*e*1.04,0,Math.cos(m)*e*1.04),p.rotation.y=m,t.add(st(p,.03))}return n}const hy=Object.freeze(Object.defineProperty({__proto__:null,build:fy,meta:uy},Symbol.toStringTag,{value:"Module"})),dy={type:"kronleuchter",label:"Kronleuchter",kind:"hazard",radius:1.25,ellipsoid:[1.2,1.2,1.2],cap:{fill:"#cfeeff",rim:"#f5b21a",pattern:"plain"},burst:"glass",burstColor:"#a9dcff",points:1};function uu(n,t){const e=ie(new So(1,0)),i=e.attributes.position;for(let s=0;s<i.count;s++){const r=i.getY(s);i.setXYZ(s,i.getX(s)*n,r>0?r*t*.45:r*t,i.getZ(s)*n)}return e.computeVertexNormals(),e}function py(){const n=new Pt,t=lt("#f5b21a"),e=lt("#a9dcff",{flatShading:!0}),i=lt("#fff6e0",{steps:2}),s=lt("#ff8a1c",{steps:2}),r=Ut("#ffe14a"),o=Ut("#ffffff"),a=Jt([[0,1],[.06,.96],[.05,.78],[.13,.66],[.06,.52],[.07,.28],[.2,.14],[.22,0],[.16,-.12],[.06,-.2],[.11,-.32],[0,-.42]].reverse(),14);n.add(st(new L(a,t),.05));const c=st(new L(new on(.1,.035,6,14),t),.04);c.position.y=1.08,n.add(c);const l=new on(.82,.055,6,32);l.rotateX(Math.PI/2);const f=st(new L(l,t),.045);f.position.y=-.02,n.add(f);const h=new di([new C(.15,.02,0),new C(.55,-.12,0),new C(.92,-.02,0),new C(1,.24,0)]),d=ie(new Sn(h,10,.045,5,!1)),u=Jt([[0,0],[.1,0],[.15,.08],[.13,.11],[0,.1]],10),g=Jt([[0,0],[.065,0],[.07,.04],[.07,.28],[.05,.31],[0,.31]],8),_=Jt([[0,-.1],[.07,-.06],[.08,.02],[.04,.12],[0,.22]],8),m=_.clone();m.scale(.5,.55,.5),m.translate(0,-.03,0);const p=5;for(let S=0;S<p;S++){const b=new Pt;b.rotation.y=S/p*Math.PI*2+.3,b.add(st(new L(d,t),.035));const D=st(new L(u,t),.035);D.position.set(1,.24,0),b.add(D);const O=st(new L(g,i),.035);O.position.set(1,.31,0),b.add(O);const H=st(new L(_,s),.03);H.position.set(1,.75,0),b.add(H);const W=new L(m,r);W.userData.noOutline=!0,H.add(W),n.add(b)}const v=uu(.085,.3),y=uu(.16,.5),x=new Qe(.012,.012,1,4),T=Ut("#c98a14"),M=10;for(let S=0;S<M;S++){const b=S/M*Math.PI*2,D=S%2?.14:.26,O=Math.cos(b)*.82,H=Math.sin(b)*.82,W=new L(x,T);W.scale.set(1,D,1),W.position.set(O,-.04-D/2,H),W.userData.noOutline=!0,n.add(W);const I=st(new L(v,e),.035);I.position.set(O,-.04-D-.13,H),I.rotation.y=b,n.add(I)}const E=st(new L(y,e),.045);E.position.y=-.42-.24,E.rotation.y=.4,n.add(E);const R=new L(new Ce(.035,.22),o);return R.position.set(-.05,0,.1),R.rotation.z=.25,R.userData.noOutline=!0,E.add(R),n.children.forEach(S=>{S.position.y+=.05}),n}const my=Object.freeze(Object.defineProperty({__proto__:null,build:py,meta:dy},Symbol.toStringTag,{value:"Module"})),gy={type:"leberkaessemmel",label:"Leberkässemmel",kind:"food",radius:1.25,ellipsoid:[1.3,.85,1],cap:{fill:"#f39a9a",rim:"#e3a04a",pattern:"layers"},burst:"crumbs",burstColor:"#f2a07a",points:1};function _y(){return be(128,128,(n,t,e)=>{const i=Re(4);n.fillStyle="#b8642e",n.fillRect(0,0,t,e),n.fillStyle="#f28f8c",n.fillRect(9,9,t-18,e-18),n.fillStyle="#ffb9b4";for(let s=0;s<40;s++)n.beginPath(),n.arc(12+i()*(t-24),12+i()*(e-24),1+i()*2,0,7),n.fill();n.fillStyle="#e0706f";for(let s=0;s<25;s++)n.beginPath(),n.arc(12+i()*(t-24),12+i()*(e-24),1+i()*1.5,0,7),n.fill()})}function vy(){return be(256,256,(n,t,e)=>{const i=Re(6),s=t/2,r=e/2,o=t/2*(1/1.1);n.fillStyle="#eaa140",n.fillRect(0,0,t,e),n.fillStyle="#f6bd5c";for(let a=0;a<18;a++)n.beginPath(),n.arc(s+(i()-.5)*t*.8,r+(i()-.5)*e*.8,6+i()*10,0,7),n.fill();n.lineCap="round";for(let a=0;a<5;a++){n.strokeStyle="#7a3c0e",n.lineWidth=6,n.beginPath();for(let c=0;c<=16;c++){const l=c/16*.62,f=a*1.2566+1.4*l,h=s+Math.cos(f)*l*o,d=r+Math.sin(f)*l*o;c?n.lineTo(h,d):n.moveTo(h,d)}n.stroke()}n.fillStyle="#fff2cf";for(let a=0;a<40;a++)n.beginPath(),n.arc(i()*t,i()*e,1+i()*1.5,0,7),n.fill()})}function yy(){const n=new Pt,t=lt("#eaa140"),e=new L(Jt([[0,-.78],[.45,-.76],[.78,-.68],[.96,-.52],[1.02,-.36],[.98,-.24],[.86,-.2],[0,-.2]],22),t);n.add(st(e,.06));const i=new L(Jt([[0,.2],[.86,.2],[.99,.27],[1.03,.42],[.95,.62],[.75,.8],[.42,.9],[0,.92]],22),t);{const f=i.geometry,h=f.attributes.position,d=new Float32Array(h.count*2);for(let u=0;u<h.count;u++)d[u*2]=.5+h.getX(u)/2.2,d[u*2+1]=.5+h.getZ(u)/2.2;f.setAttribute("uv",new Ae(d,2)),i.material=lt("#ffffff",{map:vy()})}i.rotation.z=.06,n.add(st(i,.06));const s=Ut("#fbe3ad"),r=new Qe(.93,.93,.05,22,1,!0);for(const f of[-.22,.22]){const h=new L(r,s);h.position.y=f,h.userData.noOutline=!0,n.add(h)}const o=new L(new Ke(2.35,.44,1.75,2,.12),lt("#ffffff",{map:_y()}));o.position.set(.24,0,.08),o.rotation.y=.32,n.add(st(o,.055));const a=new L(Js([.3,.1,.24],{detail:2,amp:.25,freq:2.2,seed:8}),lt("#f5c518",{steps:2}));a.position.set(1.12,.25,.36),a.rotation.y=.32,n.add(st(a,.04));const c=new L(Js([.09,.16,.08],{detail:2,amp:.1,seed:2}),a.material);c.position.set(1,.1,.72),n.add(st(c,.04));const l=new L(new Fe(.06,8),Ut("#fff6c2"));return l.position.set(1.06,.355,.36),l.rotation.x=-Math.PI/2,l.scale.set(1.6,1,1),l.userData.noOutline=!0,n.add(l),n}const xy=Object.freeze(Object.defineProperty({__proto__:null,build:yy,meta:gy},Symbol.toStringTag,{value:"Module"})),My={type:"macbook",label:"Laptop",kind:"hazard",radius:1.35,ellipsoid:[1.2,.9,.75],cap:{fill:"#3a4452",rim:"#c9d2de",pattern:"plain"},burst:"sparks",burstColor:"#9fd6ff",points:1};let kr=null,Br=null;function by(){return kr||(kr=be(256,168,(n,t,e)=>{n.fillStyle="#16202e",n.fillRect(0,0,t,e),n.fillStyle="#2a3a52",n.fillRect(0,0,t,18),n.fillStyle="#e23b2e",n.beginPath(),n.arc(12,9,4.5,0,7),n.fill(),n.fillStyle="#f5b21a",n.beginPath(),n.arc(26,9,4.5,0,7),n.fill(),n.fillStyle="#6fd08a",n.beginPath(),n.arc(40,9,4.5,0,7),n.fill(),n.fillStyle="#e9f1fb",n.fillRect(14,28,108,128),n.fillStyle="#0d3b8c",n.fillRect(24,38,70,10),n.fillStyle="#8fa3bd";for(let s=0;s<9;s++)n.fillRect(24,58+s*10,s%4===3?50:86,5);n.strokeStyle="#8fb6ea",n.lineWidth=3,n.beginPath(),n.moveTo(138,30),n.lineTo(138,152),n.lineTo(246,152),n.stroke(),[70,98,54,112,84].forEach((s,r)=>{n.fillStyle=r===3?"#9fd6ff":"#2f6fd6",n.fillRect(146+r*20,152-s,14,s)}),n.fillStyle="rgba(255,255,255,0.10)",n.beginPath(),n.moveTo(150,0),n.lineTo(200,0),n.lineTo(110,e),n.lineTo(60,e),n.fill()}),kr)}function Sy(){return Br||(Br=be(256,160,(n,t,e)=>{n.fillStyle="#c9d2de",n.fillRect(0,0,t,e),n.fillStyle="#2a3140";const i=16,s=3;for(let r=0;r<5;r++)for(let o=14;o+i<=t-14;o+=i+s)n.fillRect(o,10+r*(i+s),i,i);n.fillStyle="#c9d2de",n.fillRect(14,10+4*(i+s),t-28,i),n.fillStyle="#2a3140",n.fillRect(14,10+4*(i+s),34,i),n.fillRect(54,10+4*(i+s),148,i),n.fillRect(208,10+4*(i+s),34,i),n.strokeStyle="#8f9bb0",n.lineWidth=3,n.strokeRect(84,112,88,42)}),Br)}function wy(){const n=new Pt,t=new Pt;t.rotation.x=.32,n.add(t);const e=lt("#c9d2de"),i=2.3,s=1.45,r=.1,o=1.5,a=new L(new Ke(i,r,s,2,.045),e);a.position.set(0,-.7,s/2-.05),t.add(st(a,.05));const c=new L(new Ce(i-.16,s-.14),Ut("#ffffff",{map:Sy()}));c.rotation.x=-Math.PI/2,c.position.set(0,-.7+r/2+.003,s/2-.05),c.userData.noOutline=!0,t.add(c);const l=new Qe(.07,.07,.03,8),f=Ut("#2a3140");for(const[p,v]of[[-.95,.1],[.95,.1],[-.95,1.2],[.95,1.2]]){const y=new L(l,f);y.position.set(p,-.7-r/2-.012,v),y.userData.noOutline=!0,t.add(y)}const h=new Pt;h.position.set(0,-.7,-.05),h.rotation.x=-.12,t.add(h);const d=new L(new Ke(i,o,.08,2,.035),e);d.position.set(0,o/2,-.04),h.add(st(d,.05));const u=new L(new Ce(i-.08,o-.08),Ut("#141922"));u.position.set(0,o/2,.002),u.userData.noOutline=!0,h.add(u);const g=new L(new Ce(i-.26,o-.3),Ut("#ffffff",{map:by()}));g.position.set(0,o/2+.03,.004),g.userData.noOutline=!0,h.add(g);const _=Ut("#eef4fb");for(const[p,v]of[[-.55,.16],[-.3,.06]]){const y=new L(new Ce(v,o-.3),_);y.position.set(-p,o/2,-.082),y.rotation.set(0,Math.PI,-.35),y.userData.noOutline=!0,h.add(y)}const m=new L(new Qe(.06,.06,i-.5,10),lt("#8a95a8"));return m.rotation.z=Math.PI/2,m.position.set(0,0,-.02),h.add(st(m,.03)),t.position.set(0,.15,-.53),n}const Ey=Object.freeze(Object.defineProperty({__proto__:null,build:wy,meta:My},Symbol.toStringTag,{value:"Module"})),Ty={type:"mateflasche",label:"Mate",kind:"food",radius:1.2,ellipsoid:[.5,1.3,.5],cap:{fill:"#c9792a",rim:"#5e2c0e",pattern:"liquid"},burst:"fizz",burstColor:"#e7b04a",points:1};function Ay(){const n=new Pt,t=-1.3,e=[[0,t],[.36,t],[.47,t+.06],[.5,t+.2],[.5,.15],[.47,.38],[.36,.58],[.24,.76],[.19,.95],[.18,1.05],[.21,1.08],[.21,1.14],[0,1.14]],i=new L(Jt(e,22),lt("#7b3a12"));n.add(st(i,.06));const s=[[0,1.06],[.25,1.06],[.255,1.12],[.24,1.26],[.2,1.29],[0,1.3]],r=new L(Jt(s,14),lt("#f5c21a"));n.add(st(r,.045));const o=[[.5,-.62],[.525,-.6],[.525,.06],[.5,.08]],a=new L(Jt(o,22),lt("#f7c51c",{side:De}));n.add(st(a,.03));const c=new L(Jt([[.528,-.18],[.532,-.17],[.532,-.1],[.528,-.09]],22),lt("#e08a12",{steps:2}));c.userData.noOutline=!0,n.add(c);const l=Ut("#ffffff",{side:De}),f=new Qe(.506,.506,.5,3,1,!0,0,.2),h=new Qe(.506,.506,.18,2,1,!0,0,.1),d=new Qe(.198,.248,.19,2,1,!0,0,.32),u=new Kt(.05,6,4);for(const g of[-.75,Math.PI-.75]){const _=new L(f,l);_.position.y=-.92,_.rotation.y=g;const m=new L(h,l);m.position.y=-.86,m.rotation.y=g+.3;const p=new L(d,l);p.position.y=.855,p.rotation.y=g;const v=new L(u,l),y=g+.1;v.position.set(Math.sin(y)*.42,.45,Math.cos(y)*.42),v.scale.set(1.3,1.6,.6),v.lookAt(0,.45,0);for(const x of[_,m,p,v])x.userData.noOutline=!0,n.add(x)}return n}const Ry=Object.freeze(Object.defineProperty({__proto__:null,build:Ay,meta:Ty},Symbol.toStringTag,{value:"Module"})),Py={type:"mozzarella",label:"Mozzarella",kind:"food",radius:.98,ellipsoid:[.95,.88,.95],cap:{fill:"#fdfbf3",rim:"#dfe6ef",pattern:"cream"},burst:"cream",burstColor:"#ffffff",points:1},Cy=new C(0,0,1);function Iy(n,t){const e=ie(new Kt(1,12,12)),i=e.attributes.position;for(let s=0;s<i.count;s++){const r=i.getX(s),o=i.getY(s),a=i.getZ(s),c=Math.sqrt(Math.max(0,1-o))/1.09,l=o*n,f=-r*t*c,h=a*.05*(.4+c)-.45*(l*l+f*f)+.05*Math.abs(f)/t;i.setXYZ(s,l,f,h)}return e.computeVertexNormals(),e}function fu(n,t,e,i,s,r){const o=new Pt;o.position.copy(t).multiplyScalar(r),o.quaternion.setFromUnitVectors(Cy,t),o.rotateZ(s),o.add(st(new L(Iy(e,i),lt("#3f9e3a")),.045));const a=new L(new Kt(1,8,4),lt("#8fd46a",{steps:2}));a.scale.set(e*.7,.018,.02),a.position.set(-e*.1,0,.045),a.userData.noOutline=!0,o.add(a);const c=new L(new Kt(1,8,4),lt("#3f9e3a"));c.scale.set(.12,.03,.03),c.position.set(-e*1.05,0,-.02),o.add(st(c,.03)),n.add(o)}function Dy(){const n=new Pt,t=ie(new Kt(1,24,16)),e=t.attributes.position;for(let r=0;r<e.count;r++){const o=e.getX(r),a=e.getY(r),c=e.getZ(r),l=1+(ui(o*1.4+3,a*1.4+5,c*1.4+7,4)-.5)*.09,f=a>0?.05*Math.exp(-(o*o+c*c)/.03):0;e.setXYZ(r,o*.95*l,(a*.88+f)*l,c*.95*l)}t.computeVertexNormals(),n.add(st(new L(t,lt("#dde6f2")),.06));const i=new C(.12,.3,.95).normalize();fu(n,i,.62,.36,.55,.92);const s=new C(-.3,.3,-.9).normalize();return fu(n,s,.5,.3,2.6,.92),n}const Ly=Object.freeze(Object.defineProperty({__proto__:null,build:Dy,meta:Py},Symbol.toStringTag,{value:"Module"})),Uy={type:"paprika",label:"Paprika",kind:"food",radius:1.05,ellipsoid:[.95,1,.95],cap:{fill:"#fde98a",rim:"#f2b705",pattern:"seeds"},burst:"juice",burstColor:"#f7c21e",points:1},hu=new C(0,0,1),Of=Math.PI/4;function ha(n,t,e){const i=Math.sqrt(n*n+e*e),s=Math.atan2(e,n),r=Math.cos(4*(s-Of)),o=1-.16*Math.max(0,-t),a=i*(1+.17*r)*o*(1+.06*t)*.88;let c=t*1.04;return t>0&&(c-=.26*Math.exp(-(i*i)/.07)),t<0&&(c-=.12*r*Math.pow(i,1.5)*-t*1.6),[Math.cos(s)*a,c,Math.sin(s)*a]}function Ny(){const n=new Pt,t=ie(new Kt(1,24,14)),e=t.attributes.position;for(let g=0;g<e.count;g++){const[_,m,p]=ha(e.getX(g),e.getY(g),e.getZ(g));e.setXYZ(g,_,m,p)}t.computeVertexNormals(),n.add(st(new L(t,lt("#f9c51c")),.06));const i=lt("#3b9a3c"),s=ie(new Kt(1,20,6)),r=s.attributes.position;for(let g=0;g<r.count;g++){const _=r.getX(g),m=r.getY(g),p=r.getZ(g),v=.24*(1+.25*Math.cos(4*Math.atan2(p,_)));r.setXYZ(g,_*v,m*.07,p*v)}s.computeVertexNormals();const o=new L(s,i);o.position.y=.84,n.add(st(o,.045));const a=ie(new Oe(.085,.5,3,8,6)),c=a.attributes.position;for(let g=0;g<c.count;g++){const _=c.getX(g),m=c.getY(g)+.25,p=c.getZ(g),v=.55,y=m/v;c.setXYZ(g,v-(v-_)*Math.cos(y),(v-_)*Math.sin(y),p)}a.computeVertexNormals();const l=new L(a,lt("#2f8a33"));l.position.set(-.02,.84,0),l.rotation.y=.5,n.add(st(l,.045));const f=lt("#cf8c08",{steps:2}),h=new Kt(1,8,4);for(let g=0;g<4;g++){const _=Of+Math.PI/4+g*(Math.PI/2);for(const m of[.42,.05,-.36]){const p=Math.sqrt(1-m*m),[v,y,x]=ha(Math.cos(_)*p,m,Math.sin(_)*p),T=new C(v,y*.4,x).normalize(),M=new L(h,f);M.position.set(v,y,x),M.quaternion.setFromUnitVectors(hu,T),M.scale.set(.035,m>.3?.17:.22,.03),M.userData.noOutline=!0,n.add(M)}}const d=Ut("#ffffff"),u=new Kt(1,10,6);for(const g of[Math.PI/2+.45,-Math.PI/2+.45])for(const[_,m,p]of[[.18,.08,.3],[-.32,.05,.07]]){const v=Math.cos(g),y=Math.sin(g),x=Math.sqrt(1-_*_),[T,M,E]=ha(v*x,_,y*x),R=new C(T,M*.3,E).normalize(),S=new L(u,d);S.position.set(T,M,E),S.quaternion.setFromUnitVectors(hu,R),S.scale.set(m,p,.03),S.userData.noOutline=!0,n.add(S)}return n}const Oy=Object.freeze(Object.defineProperty({__proto__:null,build:Ny,meta:Uy},Symbol.toStringTag,{value:"Module"})),zy={type:"pausenuhr",label:"Pausenuhr",kind:"hazard",radius:1.15,ellipsoid:[.9,1.12,.08],cap:{fill:"#efe6cf",rim:"#1f5fd0",pattern:"plain"},burst:"paper",burstColor:"#2f6fd6",points:1},da=1.8,Fy=2.24,du=.16,pu='"Impact","Haettenschweiler","Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif';function ky(){return be(256,320,(n,t,e)=>{n.clearRect(0,0,t,e);const i="#17120e";n.lineJoin="round";const s=70,r=20,o=116;n.fillStyle="#ffffff",n.strokeStyle=i,n.lineWidth=7,n.beginPath(),n.roundRect(s,r,o,o,16),n.fill(),n.stroke(),n.fillStyle="#0d3b8c",n.font=`900 112px ${pu}`,n.textAlign="center",n.textBaseline="middle",n.fillText("P",t/2,r+o/2+5),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(t/2-20,152),n.lineTo(t/2+20,152),n.lineTo(t/2,184),n.closePath(),n.fill(),n.stroke();const a=t/2,c=330,l=136,f=62,h=Math.PI*1.16,d=Math.PI*1.84;n.beginPath(),n.arc(a,c,l,h,d),n.arc(a,c,f,d,h,!0),n.closePath(),n.fillStyle="#ffffff",n.fill(),n.lineWidth=7,n.stroke(),n.strokeStyle=i,n.lineWidth=3;for(let g=0;g<=16;g++){const _=h+(d-h)*(g/16),m=g%4===2;n.beginPath(),n.moveTo(a+Math.cos(_)*(l-4),c+Math.sin(_)*(l-4)),n.lineTo(a+Math.cos(_)*(l-(m?20:12)),c+Math.sin(_)*(l-(m?20:12))),n.stroke()}n.fillStyle=i,n.font=`900 30px ${pu}`;const u=["10","11","12","1","2"];u.forEach((g,_)=>{const m=h+(d-h)*((_+.5)/u.length);n.save(),n.translate(a+Math.cos(m)*(l-42),c+Math.sin(m)*(l-42)),n.rotate(m+Math.PI/2),n.fillText(g,0,0),n.restore()})})}function By(){const n=new Pt,t=new L(new Ke(da,Fy,du,3,.07),lt("#1f5fd0",{steps:2}));n.add(st(t,.06));const e=ky(),i=Ut("#ffffff",{map:e,transparent:!0,alphaTest:.5}),s=new Ce(da-.12,(da-.12)*320/256);for(const r of[1,-1]){const o=new L(s,i);o.position.z=r*(du/2+.004),o.position.y=-.02,r<0&&(o.rotation.y=Math.PI),o.userData.noOutline=!0,n.add(o)}return n}const Hy=Object.freeze(Object.defineProperty({__proto__:null,build:By,meta:zy},Symbol.toStringTag,{value:"Module"})),Gy={type:"pommes",label:"Pommes",kind:"food",radius:1.2,ellipsoid:[.75,1.3,.7],cap:{fill:"#f9cf5a",rim:"#e23b2e",pattern:"plain"},burst:"crumbs",burstColor:"#f7c444",points:1};function mu(n,t,e){const i=new L(t,Zn(e));return i.userData.isOutline=!0,n.add(i),n}const gu=[[0,-1.32],[.1,-1.22],[.3,-.76],[.5,-.27],[.64,.08],[.7,.18],[.67,.27],[0,.27]];function Vy(){const n=new Pt,t=be(256,128,(d,u,g)=>{for(let m=0;m<14;m++)d.fillStyle=m%2?"#ffffff":"#e23b2e",d.fillRect(m/14*u,0,u/14+1,g);d.fillStyle="#e23b2e",d.fillRect(0,0,u,g*.43),d.fillStyle="#ffffff",d.fillRect(0,g*.4,u,g*.04)}),e=gu.map(([d,u])=>new ut(Math.max(d,1e-4),u)),i=new Yn(e,24),s=new L(i,lt("#ffffff",{map:t}));n.add(mu(s,Jt(gu,24),.06));const r=new L(Js([.6,.2,.58],{detail:2,amp:.15,seed:3}),lt("#eeae35"));r.position.y=.3,n.add(st(r,.05));const o=lt("#f9c84d",{steps:2}),a=lt("#eaa52c",{steps:2}),c=Re(4),l=15;for(let d=0;d<l;d++){const u=.9+c()*.45,g=.15+c()*.03,_=new qn(g,u,g);_.translate(0,u/2,0);const m=ie(new qn(g,u,g).translate(0,u/2,0)),p=mu(new L(_,c()<.3?a:o),m,.085),v=d/l*Math.PI*2*2.618+c()*.4,y=d===0?0:.12+.36*Math.sqrt(c()),x=Math.cos(v)*y,T=Math.sin(v)*y;p.position.set(x,0+c()*.12,T),p.rotation.set(T*.55+(c()-.5)*.2,c()*Math.PI,-x*.55+(c()-.5)*.2,"XYZ"),n.add(p)}const f=Ut("#ffffff"),h=new Kt(1,8,4);for(const d of[0,Math.PI]){const u=d-.55,g=new L(h,f);g.position.set(Math.sin(u)*.51,-.25,Math.cos(u)*.51),g.lookAt(g.position.x*3,-.25-.4,g.position.z*3),g.rotateZ(0),g.scale.set(.045,.32,.02),g.userData.noOutline=!0,n.add(g)}return n}const Wy=Object.freeze(Object.defineProperty({__proto__:null,build:Vy,meta:Gy},Symbol.toStringTag,{value:"Module"})),Xy={type:"punschkrapferl",label:"Punschkrapferl",kind:"food",radius:1.05,ellipsoid:[1,1,.95],cap:{fill:"#c0643c",rim:"#f57fb5",pattern:"layers"},burst:"cream",burstColor:"#f57fb5",points:1},kn=1.6,pa=1.36;function jy(){const n=new Pt,t=new Pt;t.rotation.set(.6,.62,0),t.position.y=-.12,n.add(t);const e=lt("#f57fb5"),i=lt("#b8246c",{steps:2}),s=lt("#d9142a"),r=Ut("#ffffff");t.add(st(new L(new Ke(kn,pa,kn,4,.22),e),.06));const o=pa/2+.04,a=[new C(-.83,o-.3,-.45)],c=6;for(let u=0;u<=c;u++){const g=-.62+1.24*u/c;a.push(new C(g,o,u%2?.58:-.58))}a.push(new C(.83,o-.35,.5));const l=st(new L(ie(new Sn(new di(a),60,.065,6,!1)),i),.025);t.add(l);for(const[u,g,_]of[[-.3,kn/2+.03,.35],[.25,kn/2+.03,.22],[kn/2+.03,-.2,.3]]){const m=new Oe(.06,_,2,6);m.scale(1,1,.5);const p=st(new L(m,i),.025);p.position.set(u,pa/2-_*.5-.02,g),u>kn/2&&(p.rotation.y=Math.PI/2),t.add(p)}const f=st(new L(new Kt(.24,16,12),s),.045);f.position.set(0,o+.2,0),t.add(f);const h=new L(new Kt(1,8,6),r);h.scale.set(.07,.045,.03),h.position.set(-.1,.1,.17),h.rotation.z=.6,h.userData.noOutline=!0,f.add(h);const d=new L(new Oe(1,1,2,8),r);d.scale.set(.035,.45,.012),d.rotation.z=Math.PI/2,d.position.set(-.15,o-.005,kn/2-.17),d.rotation.x=Math.PI/2,d.userData.noOutline=!0,t.add(d);for(const[u,g,_]of[[-.48,kn/2+.003,0],[kn/2+.003,.48,Math.PI/2]]){const m=new L(new Oe(1,1,2,8),r);m.scale.set(.04,.3,.01),m.position.set(u,.18,g),m.rotation.y=_,m.userData.noOutline=!0,t.add(m);const p=new L(new Fe(.045,10),r);p.position.set(u,-.15,g),p.rotation.y=_,p.userData.noOutline=!0,t.add(p)}return n}const $y=Object.freeze(Object.defineProperty({__proto__:null,build:jy,meta:Xy},Symbol.toStringTag,{value:"Module"})),qy={type:"rabatt",label:"Rabatt",kind:"power",radius:1.25,ellipsoid:[1.15,1.15,.16],cap:{fill:"#ffd65a",rim:"#e08a12",pattern:"plain"},burst:"sparks",burstColor:"#f5b21a",points:1},Yy='900 {S}px "Impact","Haettenschweiler","Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif';let Hr=null,Gr=null;function Zy(){return Hr||(Hr=be(256,160,(n,t,e)=>{n.clearRect(0,0,t,e),n.font=Yy.replace("{S}",118),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.save(),n.translate(t/2,e/2+6),n.rotate(-.12),n.lineWidth=18,n.strokeStyle=pn,n.strokeText("-25%",0,0),n.fillStyle="#e23b2e",n.fillText("-25%",0,0),n.restore()}),Hr)}function Jy(){return Gr||(Gr=be(128,128,(n,t,e)=>{const i=[[1,"rgba(255,214,90,0.22)"],[.8,"rgba(255,205,60,0.38)"],[.62,"rgba(255,196,40,0.55)"]];for(const[s,r]of i)n.fillStyle=r,n.beginPath(),n.arc(t/2,e/2,s*t/2-1,0,Math.PI*2),n.fill()}),Gr)}function zf(n,t){const e=new xo(new tr({map:Jy(),transparent:!0,depthWrite:!1}));e.scale.set(t,t,1),e.userData.noOutline=!0,e.userData.glow=!0;const i=new C;return e.onBeforeRender=function(){const s=this.parent;s&&(s.getWorldPosition(i),i.z-=1.6,s.worldToLocal(i),this.position.copy(i),this.updateMatrixWorld())},n.add(e),e}function Ky(n,t,e,i){const s=new pi;for(let o=0;o<=n*2;o++){const a=Math.PI/2+o/(n*2)*Math.PI*2,c=o%2?e:t,l=Math.cos(a)*c,f=Math.sin(a)*c;o===0?s.moveTo(l,f):s.lineTo(l,f)}const r=new ml;return r.absarc(i[0],i[1],i[2],0,Math.PI*2,!0),s.holes.push(r),s}function Qy(){const n=new Pt;zf(n,3.4);const t=[0,.68,.11],e=Ky(14,1.12,.92,t),i=new ki(e,{depth:.14,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:1,curveSegments:10});i.translate(0,0,-.07);const s=new L(i,lt("#f5b21a",{emissive:"#6a4300"})),r=new L(ie(i.clone()),Zn(.06));r.userData.isOutline=!0,s.add(r),n.add(s);const o=new Oi(.74,.79,40),a=Ut("#e08a12",{side:De}),c=Ut("#ffffff",{map:Zy(),transparent:!0,alphaTest:.05}),l=new Oi(t[2],t[2]+.06,18);for(const g of[1,-1]){const _=new L(o,a);_.position.z=g*.115,_.userData.noOutline=!0,n.add(_);const m=new L(l,Ut("#fff3c0",{side:De}));m.position.set(t[0],t[1],g*.116),m.userData.noOutline=!0,n.add(m);const p=new L(new Ce(1.72,1.07),c);p.position.set(0,-.12,g*.118),g<0&&(p.rotation.y=Math.PI),p.userData.noOutline=!0,n.add(p)}const f=Ut("#fff8d8");for(const[g,_,m]of[[-.62,.42,.26],[-.44,.58,.12]]){const p=new L(new Ce(.07,m),f);p.position.set(g,_,.117),p.rotation.z=.8,p.userData.noOutline=!0,n.add(p)}const h=new di([new C(0,.62,-.18),new C(0,.66,0),new C(0,.62,.18),new C(0,.95,.2),new C(.15,1.3,.05),new C(.45,1.5,-.02),new C(.75,1.45,-.05)]);h.curveType="centripetal";const d=new L(ie(new Sn(h,28,.035,5,!1)),lt("#fbe9c6",{steps:2}));n.add(st(d,.025));const u=new L(new Kt(.06,8,6),lt("#fbe9c6",{steps:2}));u.position.set(.75,1.45,-.05),n.add(st(u,.025)),n.position.y=0;for(const g of n.children)g.userData.glow||(g.position.y-=.16);return n}const tx=Object.freeze(Object.defineProperty({__proto__:null,addGlow:zf,build:Qy,meta:qy},Symbol.toStringTag,{value:"Module"})),ex={type:"riesenpizza",label:"Riesenpizza",kind:"boss",radius:3,ellipsoid:[3.1,3.1,.35],cap:{fill:"#f6d995",rim:"#d8321f",pattern:"layers"},burst:"sauce",burstColor:"#d8321f",points:10},Bn={crust:"#eea443",dough:"#f7dc9e",sauce:"#d8321f",cheese:"#fff0a8",salami:"#b8232b",fat:"#f6a79a",basil:"#2f9a3a",olive:"#2b2421",char:"#b8742c"},ma=2.78;function xl(n,t,e=14){const i=Jt([[0,-t],[n*.86,-t],[n,-t*.35],[n,t*.35],[n*.86,t],[0,t]],e);return i.rotateX(Math.PI/2),i}let Vr=null;function Ff(){return Vr||(Vr={crust:lt(Bn.crust),dough:lt(Bn.dough),sauce:lt(Bn.sauce,{steps:2}),cheese:lt(Bn.cheese,{steps:2}),salami:lt(Bn.salami),fat:Ut(Bn.fat),basil:lt(Bn.basil),olive:lt(Bn.olive),char:Ut(Bn.char),white:Ut("#ffffff"),vein:Ut("#7fd36a")},Vr)}function kf(n,t,e=Math.PI*2,i=44){const s=new on(n,t,8,i,e),r=s.attributes.position,o=new C,a=new C;for(let c=0;c<r.count;c++){o.fromBufferAttribute(r,c);const l=Math.atan2(o.y,o.x);a.set(Math.cos(l)*n,Math.sin(l)*n,0);const f=ui(Math.cos(l)*2.6+5,Math.sin(l)*2.6+5,.5,3)-.5;o.sub(a).multiplyScalar(1+f*.45).add(a),r.setXYZ(c,o.x,o.y,o.z)}return ie(s)}function Bf(n,t,e,i,s=.4){const r=st(new L(xl(s,.045,14),n.salami),.03);r.position.set(t,e,i);const o=Re(Math.floor(t*100+e*37)>>>0),a=new Fe(1,7);for(let c=0;c<4;c++){const l=o()*6.28,f=o()*s*.6,h=new L(a,n.fat),d=.04+o()*.04;h.scale.set(d*1.3,d,1),h.position.set(Math.cos(l)*f,Math.sin(l)*f,.047),h.userData.noOutline=!0,r.add(h)}return r}function Hf(n,t,e,i,s,r){const o=st(new L(Js([.55*s,.4*s,.05],{detail:1,amp:.28,freq:2.2,seed:r}),n.cheese),.025);return o.position.set(t,e,i),o.rotation.z=r*1.7,o}let Wr=null;function Gf(n,t,e,i,s){Wr||(Wr=Jt([[0,-.3],[.1,-.2],[.14,0],[.1,.18],[0,.32]],8),Wr.scale(1,1,.22));const r=st(new L(Wr,n.basil),.025);r.position.set(t,e,i),r.rotation.z=s;const o=new L(new Ce(.025,.42),n.vein);return o.position.z=.035,o.userData.noOutline=!0,r.add(o),r}function Vf(n,t,e,i){const s=st(new L(new on(.12,.062,5,10),n.olive),.025);return s.position.set(t,e,i),s}function nx(){const n=Ff(),t=new Pt,e=st(new L(xl(2.82,.13,40),n.dough),.06);e.position.z=-.1,t.add(e);const i=st(new L(kf(ma,.31),n.crust),.065);i.position.z=.02,t.add(i);const s=new L(xl(2.6,.05,40),n.sauce);s.position.z=.1,s.userData.noOutline=!0,t.add(s);const r=Re(29),o=[],a=(f,h)=>{for(let d=0;d<60;d++){const u=r()*Math.PI*2,g=Math.sqrt(r())*h,_=Math.cos(u)*g,m=Math.sin(u)*g;if(o.every(p=>Math.hypot(p[0]-_,p[1]-m)>f))return o.push([_,m]),[_,m]}return null};for(let f=0;f<8;f++){const h=a(.75,2);h&&t.add(Hf(n,h[0],h[1],.16,.9+r()*.5,f+3))}o.length=0;for(let f=0;f<8;f++){const h=a(.95,2.05);h&&t.add(Bf(n,h[0],h[1],.22,.36+r()*.08))}for(let f=0;f<5;f++){const h=a(.6,2.1);h&&t.add(Gf(n,h[0],h[1],.24,r()*6.28))}for(let f=0;f<7;f++){const h=a(.45,2.15);h&&t.add(Vf(n,h[0],h[1],.24))}const c=new Fe(1,10);for(const f of[2.1,2.45,2.75,5.6]){const h=new L(c,n.white);h.scale.set(.2,.06,1),h.position.set(Math.cos(f)*ma,Math.sin(f)*ma,.02+.335),h.rotation.z=f+Math.PI/2,h.userData.noOutline=!0,t.add(h)}const l=new Fe(1,9);for(let f=0;f<14;f++){const h=r()*6.28,d=Math.sqrt(r())*2.4,u=new L(l,n.char),g=.1+r()*.16;u.scale.set(g*1.4,g,1),u.position.set(Math.cos(h)*d,Math.sin(h)*d,-.234),u.rotation.set(Math.PI,0,r()*3),u.userData.noOutline=!0,t.add(u)}return t}function ix(){const n=Ff(),t=new Pt,e=Math.PI/4,i=2.75,s=(d,u,g)=>{const _=new pi;_.moveTo(0,0),_.lineTo(Math.cos(-e/2)*d,Math.sin(-e/2)*d),_.absarc(0,0,d,-e/2,e/2,!1),_.lineTo(0,0);const m=new ki(_,{depth:u,bevelEnabled:!0,bevelThickness:g,bevelSize:g,bevelSegments:2,curveSegments:10});return m.translate(0,0,-u/2),ie(m)},r=st(new L(s(i,.16,.05),n.dough),.05);t.add(r);const o=s(i-.35,.03,.02);o.translate(.12,0,0);const a=new L(o,n.sauce);a.position.z=.12,a.userData.noOutline=!0,t.add(a);const c=kf(i-.12,.25,e,10);c.rotateZ(-e/2),t.add(st(new L(c,n.crust),.05));const l=new Kt(.25,10,8);for(const d of[-1,1]){const u=st(new L(l,n.crust),.05);u.position.set(Math.cos(d*e/2)*(i-.12),Math.sin(d*e/2)*(i-.12),0),t.add(u)}t.add(Hf(n,1.2,.05,.15,.8,4)),t.add(Bf(n,1.85,0,.2,.32)),t.add(Gf(n,1.05,-.12,.22,.9)),t.add(Vf(n,.75,.1,.2));const h=new Fi().setFromObject(t).getCenter(new C);for(const d of t.children)d.position.sub(h);return t}const sx=Object.freeze(Object.defineProperty({__proto__:null,build:nx,buildSlice:ix,meta:ex},Symbol.toStringTag,{value:"Module"})),rx={type:"sachertorte",label:"Sachertorte",kind:"food",radius:1.2,ellipsoid:[1.18,.95,.9],cap:{fill:"#6b3420",rim:"#f0a040",pattern:"layers"},burst:"cream",burstColor:"#5a2d1a",points:1};function ox(){const n=new Pt,t=new Pt;t.rotation.set(.68,.3,0),t.position.y=-.12,n.add(t);const e=lt("#3e1c10"),i=lt("#a9643a",{steps:2}),s=Ut("#f0a040"),r=lt("#fff8ea"),o=lt("#2c120a"),a=Ut("#ffffff"),c=st(new L(Jt([[0,-.4],[1.04,-.4],[1.12,-.34],[1.12,.3],[1.08,.38],[1,.42],[0,.42]],36),e),.06);t.add(c);const l=new L(Jt([[1.122,-.31],[1.132,-.28],[1.132,.06],[1.122,.09]],36),i);l.userData.noOutline=!0,t.add(l);const f=new L(Jt([[1.134,-.14],[1.136,-.13],[1.136,-.08],[1.134,-.07]],36),s);f.userData.noOutline=!0,t.add(f);const h=new Oe(.075,1,3,8),d=[[0,.28],[.7,.16],[1.3,.34],[2.2,.2],[2.9,.3],[3.7,.18],[4.5,.32],[5.3,.22]];for(const[M,E]of d){const R=new L(h,e);R.scale.set(1,E,.6),R.position.set(Math.sin(M)*1.13,.3-E*.5,Math.cos(M)*1.13),R.rotation.y=M,R.userData.noOutline=!0,t.add(R)}const u=new L(new on(.78,.04,4,24,1.5),a);u.rotation.set(-Math.PI/2,0,2.2),u.position.y=.425,u.userData.noOutline=!0,t.add(u);const g=new L(new Fe(.06,10),a);g.rotation.x=-Math.PI/2,g.position.set(-.62,.426,-.45),g.userData.noOutline=!0,t.add(g);const _=new L(new Oe(.035,.25,2,6),a);_.position.set(Math.sin(-.7)*1.14,.22,Math.cos(-.7)*1.14),_.userData.noOutline=!0,t.add(_);const m=[[.36,.2],[.27,.17],[.17,.15]];let p=0;for(const[M,E]of m){const R=st(new L(Jt([[0,0],[M*.85,0],[M,E*.4],[M*.8,E],[0,E*1.05]],14),r),.04);R.position.set(-.2,.41+p,-.25),t.add(R),p+=E*.8}const v=st(new L(Jt([[0,0],[.09,0],[.06,.12],[0,.22]],10),r),.035);v.position.set(-.2,.41+p,-.25),v.rotation.z=-.5,t.add(v);const y=Jt([[0,-.04],[.26,-.04],[.3,0],[.26,.04],[0,.04]],18),x=st(new L(y,o),.035);x.position.set(.38,.46,.4),x.rotation.set(.12,0,-.08);const T=new L(new on(.18,.025,4,18),lt("#8a4a2a"));return T.rotation.x=Math.PI/2,T.position.y=.042,T.userData.noOutline=!0,x.add(T),t.add(x),n}const ax=Object.freeze(Object.defineProperty({__proto__:null,build:ox,meta:rx},Symbol.toStringTag,{value:"Module"})),lx={type:"scanner",label:"Scanner",kind:"hazard",radius:1.3,ellipsoid:[1.15,.95,.55],cap:{fill:"#2a2626",rim:"#e23b2e",pattern:"plain"},burst:"sparks",burstColor:"#ff4a32",points:1},cx='900 {S}px "Impact","Haettenschweiler","Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif';let Xr=null,jr=null;function ux(){return Xr||(Xr=be(256,96,(n,t,e)=>{n.fillStyle="#120c0c",n.fillRect(0,0,t,e),n.fillStyle="#ff3b2e",n.font=cx.replace("{S}",46),n.textAlign="center",n.textBaseline="middle",n.fillText("BITTE WARTEN",t/2,e/2+2)}),Xr)}function fx(){return jr||(jr=be(256,128,(n,t,e)=>{n.fillStyle="#17120e",n.fillRect(0,0,t,e),n.strokeStyle="#7a1410",n.lineWidth=6;for(let i=-2;i<8;i++)n.beginPath(),n.moveTo(i*40,0),n.lineTo(i*40+70,e),n.stroke(),n.beginPath(),n.moveTo(i*40+70,0),n.lineTo(i*40,e),n.stroke();n.fillStyle="#ff2a1e",n.fillRect(0,e/2-14,t,28),n.fillStyle="#ffd0c0",n.fillRect(0,e/2-4,t,8),n.fillStyle="rgba(255,255,255,0.22)",n.beginPath(),n.moveTo(20,0),n.lineTo(70,0),n.lineTo(30,e),n.lineTo(-20,e),n.fill()}),jr)}function hx(){const n=new Pt,t=lt("#e23b2e"),e=lt("#26201c"),i=new L(new Ke(2.2,1.05,1,2,.16),t);i.position.y=-.15,n.add(st(i,.06));const s=new L(new Ke(2.36,.3,1.12,1,.1),e);s.position.y=-.72,n.add(st(s,.05));const r=Ut("#ffffff",{map:fx()});for(const _ of[1,-1]){const m=new L(new Ke(1.7,.62,.1,1,.04),e);m.position.set(0,-.12,_*.5),n.add(st(m,.035));const p=new L(new Ce(1.56,.5),r);p.position.set(0,-.12,_*.556),_<0&&(p.rotation.y=Math.PI),p.userData.noOutline=!0,n.add(p)}const o=new L(new Ce(1.9,.1),Ut("#ff2a1e"));o.rotation.x=-Math.PI/2,o.position.set(0,.385,.2),o.userData.noOutline=!0,n.add(o);const a=new L(new Ke(.3,.3,.3,1,.08),e);a.position.set(.45,.5,-.1),n.add(st(a,.04));const c=new L(new Ke(1.3,.56,.3,1,.1),e);c.position.set(.45,.85,-.1),n.add(st(c,.05));const l=Ut("#ffffff",{map:ux()});for(const _ of[1,-1]){const m=new L(new Ce(1.12,.4),l);m.position.set(.45,.85,-.1+_*.156),_<0&&(m.rotation.y=Math.PI),m.userData.noOutline=!0,n.add(m)}const f=new L(new Kt(.17,10,4,0,Math.PI*2,0,Math.PI/2),Ut("#ff2a1e"));f.position.set(-.7,.37,0),f.userData.noOutline=!0,n.add(f);const h=new L(new Qe(.22,.24,.1,14),e);h.position.set(-.7,.4,0),n.add(st(h,.03)),f.position.y=.44;const d=new L(new Kt(.045,6,4),Ut("#ffffff"));d.position.set(-.75,.56,.06),d.userData.noOutline=!0,n.add(d);const u=be(256,32,(_,m,p)=>{_.fillStyle="#e23b2e",_.fillRect(0,0,m,p),_.fillStyle=pn;for(let v=-40;v<m+40;v+=40)_.beginPath(),_.moveTo(v,p),_.lineTo(v+20,p),_.lineTo(v+40,0),_.lineTo(v+20,0),_.fill()}),g=Ut("#ffffff",{map:u});for(const _ of[1,-1]){const m=new L(new Ce(2,.16),g);m.position.set(0,-.72,_*.565),_<0&&(m.rotation.y=Math.PI),m.userData.noOutline=!0,n.add(m)}return n}const dx=Object.freeze(Object.defineProperty({__proto__:null,build:hx,meta:lx},Symbol.toStringTag,{value:"Module"})),px={type:"schnitzel",label:"Schnitzel",kind:"food",radius:1.25,ellipsoid:[1.5,1.05,.3],cap:{fill:"#f7e6c8",rim:"#d9892a",pattern:"meat"},burst:"crumbs",burstColor:"#e9a23a",points:1},ga=1.5,mx=1.04,gx=.27;function _x(){return be(512,512,(n,t,e)=>{const i=Re(23);n.fillStyle="#eea53a",n.fillRect(0,0,t,e);const s=(r,o,a)=>{n.beginPath();const c=5+(i()*4|0);for(let l=0;l<c;l++){const f=l/c*Math.PI*2,h=a*(.55+i()*.6),d=r+Math.cos(f)*h,u=o+Math.sin(f)*h;l?n.lineTo(d,u):n.moveTo(d,u)}n.closePath(),n.fill()};n.fillStyle="#f7bd4c";for(let r=0;r<70;r++)s(i()*t,i()*e,14+i()*18);n.fillStyle="#c66a17";for(let r=0;r<420;r++)s(i()*t,i()*e,3+i()*6);n.fillStyle="#9a4b0e";for(let r=0;r<140;r++)s(i()*t,i()*e,1.5+i()*3);n.fillStyle="#ffd877";for(let r=0;r<320;r++)s(i()*t,i()*e,2.5+i()*5);n.fillStyle="#fff1b8";for(let r=0;r<90;r++)s(i()*t,i()*e,1.5+i()*2.5)})}function vx(){const n=new Pt,t=new Kt(1,48,10);t.rotateX(Math.PI/2);const e=t.attributes.position,i=new C;for(let l=0;l<e.count;l++){i.fromBufferAttribute(e,l);const f=Math.hypot(i.x,i.y),h=Math.atan2(i.y,i.x),d=Math.cos(h),u=Math.sin(h),g=1+.16*(ui(d*1.3+4,u*1.3+2,.5,7)-.5)+.07*Math.sin(h*2+.9)+.035*Math.sin(h*11+1.3)+.025*Math.sin(h*19+.4)+.02*Math.sin(h*29+2.1),_=Math.pow(f,.5);let m=d*_*g*ga,p=u*_*g*mx;p-=.09*(m*m)/(ga*ga)-.04;const v=(ui(m*2.2,p*2.2,i.z*2,9)-.5)*.12,y=i.z*gx*(1+v)+i.z*.04*Math.sin(m*2.5+p);e.setXYZ(l,m,p,y)}const s=ie(t),r=new Float32Array(s.attributes.position.count*2),o=s.attributes.position;for(let l=0;l<o.count;l++)r[l*2]=.5+o.getX(l)/3.6+(o.getZ(l)<0?.13:0),r[l*2+1]=.5+o.getY(l)/3.6;s.setAttribute("uv",new Ae(r,2));const a=_x();a.wrapS=a.wrapT=ro;const c=new L(s,lt("#ffffff",{map:a}));return n.add(st(c,.06)),n}const yx=Object.freeze(Object.defineProperty({__proto__:null,build:vx,meta:px},Symbol.toStringTag,{value:"Module"})),xx={type:"schokoerdbeere",label:"Schoko-Erdbeere",kind:"food",radius:1.05,ellipsoid:[.72,1,.72],cap:{fill:"#ff8a8a",rim:"#d81e2c",pattern:"seeds"},burst:"juice",burstColor:"#e0202e",points:1},Os=[[0,-1],[.1,-.94],[.26,-.76],[.42,-.5],[.56,-.2],[.64,.08],[.67,.3],[.64,.5],[.55,.66],[.38,.77],[.18,.82],[0,.83]];function $r(n){for(let t=1;t<Os.length;t++)if(n<=Os[t][1]){const[e,i]=Os[t-1],[s,r]=Os[t];return e+(n-i)/(r-i)*(s-e)}return 0}const _a=.02;function Mx(){const n=new Pt,t=lt("#e3242f"),e=lt("#3f1f12"),i=lt("#3da13a"),s=Ut("#fff2a6"),r=Ut("#ffffff");n.add(st(new L(Jt(Os,22),t),.055));const o=[[0,-1.045]];for(let m=1;m<=12;m++){const p=-1+m/12*(_a+1);o.push([$r(p)*1.03+.03,p])}const a=Jt(o,28),c=a.attributes.position;for(let m=0;m<c.count;m++){const p=c.getX(m),v=c.getY(m),y=c.getZ(m),x=Math.max(0,(v+1)/(_a+1)),T=Math.atan2(p,y);c.setY(m,v+Math.sin(T*4)*.09*x*x*x)}a.computeVertexNormals(),n.add(st(new L(a,e),.055));const l=-.42,f=$r(l)*1.03+.045;for(const m of[-.5,Math.PI-.5]){const p=new L(new on(f,.03,4,16,1),r);p.rotation.set(Math.PI/2,0,0);const v=new Pt;v.rotation.y=m,v.position.y=l,p.userData.noOutline=!0,v.add(p),n.add(v)}const h=Re(23),d=new Kt(1,6,4);for(let m=0;m<26;m++){const p=_a+.14+h()*.55,v=m/26*Math.PI*2*3+h()*.4,y=$r(p)+.005,x=new L(d,s);x.scale.set(.034,.05,.034),x.position.set(Math.sin(v)*y,p,Math.cos(v)*y),x.userData.noOutline=!0,n.add(x)}const u=new L(new Kt(1,10,6),r);u.scale.set(.12,.06,.03),u.position.set(-.3,.5,$r(.5)*.83),u.rotation.set(-.3,-.45,.5),u.userData.noOutline=!0,n.add(u);const g=Jt([[0,0],[.1,.1],[.12,.24],[.07,.36],[0,.46]],8);g.scale(1,1,.3),g.rotateZ(-Math.PI/2),g.rotateX(Math.PI/2);for(let m=0;m<6;m++){const p=new Pt;p.rotation.y=m/6*Math.PI*2+.2,p.position.y=.8;const v=st(new L(g,i),.04);v.position.x=.06,v.rotation.z=-.28-m%2*.15,p.add(v),n.add(p)}const _=st(new L(new Oe(.05,.22,2,6),i),.04);return _.position.set(.03,.98,0),_.rotation.z=-.25,n.add(_),n.children.forEach(m=>{m.position.y+=.05}),n}const bx=Object.freeze(Object.defineProperty({__proto__:null,build:Mx,meta:xx},Symbol.toStringTag,{value:"Module"})),Sx={type:"sektglas",label:"Sektglas",kind:"food",radius:1.1,ellipsoid:[.42,1.28,.42],cap:{fill:"#f6d76a",rim:"#dcefee",pattern:"liquid"},burst:"fizz",burstColor:"#f6d76a",points:1},We="#d8eeee",Cs="#f4cf55",va="#fbe7a0",Hn=.55;function wx(){const n=new Pt,t=.004,e=[[0,-1.3,We],[.5,-1.3,We],[.56,-1.26,We],[.5,-1.21,We],[.16,-1.16,We],[.075,-1.06,We],[.055,-.7,We],[.07,-.45,We],[.12,-.38,We],[.122,-.38+t,Cs],[.22,-.26,Cs],[.3,-.05,Cs],[.34,.2,Cs],[.36,Hn,Cs],[.3605,Hn+t,We],[.372,.85,We],[.385,1.2,We],[.37,1.24,We],[.35,1.2,We],[.338,.85,We],[.328,Hn+.02,We],[.3275,Hn+.02-t,va],[.2,Hn+.02,va],[0,Hn+.02,va]],i=24,s=new Yn(e.map(([m,p])=>new ut(Math.max(m,1e-4),p)),i),r=new Float32Array(s.attributes.position.count*3),o=new Xt;for(let m=0;m<=i;m++)for(let p=0;p<e.length;p++){o.set(e[p][2]).convertSRGBToLinear();const v=(m*e.length+p)*3;r[v]=o.r,r[v+1]=o.g,r[v+2]=o.b}s.setAttribute("color",new Ae(r,3));const a=st(new L(ie(s),lt("#ffffff",{vertexColors:!0})),.05);n.add(a);const c=Ut("#ffffff"),l=Re(17),f=new Kt(1,6,4),h=m=>m<-.26?.122+(m+.38)*.82:m<-.05?.22+(m+.26)*.38:m<.2?.3+(m+.05)*.16:.34+(m-.2)*.057;for(let m=0;m<22;m++){const p=-.25+l()*(Hn-.3),v=l()*Math.PI*2,y=h(p)+.005,x=new L(f,c);x.scale.setScalar(.02+l()*.028),x.position.set(Math.sin(v)*y,p,Math.cos(v)*y),x.userData.noOutline=!0,n.add(x)}const d=new Kt(1,10,8),u=lt("#fff6d0",{steps:2});for(const[m,p,v,y]of[[.08,1.38,.05,.06],[-.12,1.5,-.02,.045],[.02,1.6,.08,.035]]){const x=st(new L(d,u),.025);x.scale.setScalar(y),x.position.set(m,p,v),n.add(x)}const g=new Oe(1,1,2,8);for(const[m,p,v,y]of[[-.55,.45,.62,.035],[-.85,.95,.22,.025],[-.55+Math.PI,.5,.5,.03]]){const x=new L(g,c);x.scale.set(y,v*.5,y*.4);const T=h(Math.min(p,Hn))+.012+(p>Hn?.02:0);x.position.set(Math.sin(m)*T,p,Math.cos(m)*T),x.rotation.y=m,x.userData.noOutline=!0,n.add(x)}const _=new L(new on(.4,.022,4,12,1.2),c);return _.rotation.set(-Math.PI/2,0,3.6),_.position.y=-1.2,_.userData.noOutline=!0,n.add(_),n}const Ex=Object.freeze(Object.defineProperty({__proto__:null,build:wx,meta:Sx},Symbol.toStringTag,{value:"Module"})),Tx={type:"semmel",label:"Semmel",kind:"food",radius:1.1,ellipsoid:[1.08,1.08,.52],cap:{fill:"#fbe7b8",rim:"#d98a2a",pattern:"crumb"},burst:"crumbs",burstColor:"#e9b25a",points:1},Ml=1.1;function Ax(){return be(512,512,(n,t,e)=>{const i=Re(9),s=t/2,r=e/2,o=1.08/Ml*t/2;n.fillStyle="#e6a046",n.fillRect(0,0,t,e);const a=(c,l)=>{const f=c*(Math.PI*2/5)+1.35*l-.2;return[s+Math.cos(f)*l*o,r+Math.sin(f)*l*o]};for(let c=0;c<5;c++){n.beginPath();for(let l=0;l<=20;l++){const[f,h]=a(c,l/20);l?n.lineTo(f,h):n.moveTo(f,h)}for(let l=20;l>=0;l--){const[f,h]=a(c+1,l/20);n.lineTo(f,h)}n.closePath(),n.fillStyle=c%2?"#d98328":"#e29232",n.fill()}n.fillStyle="#f4b955";for(let c=0;c<5;c++){n.beginPath();for(let l=4;l<=18;l++){const[f,h]=a(c+.42,l/20);l>4?n.lineTo(f,h):n.moveTo(f,h)}for(let l=18;l>=4;l--){const[f,h]=a(c+.62,l/20);n.lineTo(f,h)}n.closePath(),n.fill()}n.lineCap="round",n.lineJoin="round";for(let c=0;c<5;c++){n.strokeStyle="#fff0b8",n.lineWidth=7,n.beginPath();for(let l=1;l<=20;l++){const[f,h]=a(c+.06,l/20*.97);l>1?n.lineTo(f,h):n.moveTo(f,h)}n.stroke(),n.strokeStyle="#6e350c",n.lineWidth=11,n.beginPath();for(let l=0;l<=20;l++){const[f,h]=a(c,l/20*.97);l?n.lineTo(f,h):n.moveTo(f,h)}n.stroke()}n.fillStyle="#6e350c",n.beginPath(),n.arc(s,r,12,0,Math.PI*2),n.fill(),n.fillStyle="#fff4d6";for(let c=0;c<70;c++){const l=i()*Math.PI*2,f=Math.sqrt(i())*o;n.beginPath(),n.arc(s+Math.cos(l)*f,r+Math.sin(l)*f,1.5+i()*2.5,0,Math.PI*2),n.fill()}n.fillStyle="#c2741f";for(let c=0;c<60;c++){const l=i()*Math.PI*2,f=Math.sqrt(i())*o;n.beginPath(),n.arc(s+Math.cos(l)*f,r+Math.sin(l)*f,1.2+i()*2,0,Math.PI*2),n.fill()}})}function Rx(){const n=new Pt,t=new Kt(1,34,16);t.rotateX(Math.PI/2);const e=t.attributes.position;for(let u=0;u<e.count;u++){const g=e.getX(u),_=e.getY(u),m=e.getZ(u),p=Math.atan2(_,g),v=1+.035*Math.cos(5*(p+.2)-1)*Math.max(0,m+.3),y=m>0?m*.6:-.46*Math.pow(-m,.7),x=m>0?1.06:1.06-.06*Math.pow(-m,3);e.setXYZ(u,g*x*v,_*x*v,y+.04)}const i=ie(t),s=i.attributes.position,r=new Float32Array(s.count*2);for(let u=0;u<s.count;u++)r[u*2]=.5+s.getX(u)/(2*Ml),r[u*2+1]=.5+s.getY(u)/(2*Ml);i.setAttribute("uv",new Ae(r,2));const o=new L(i,lt("#ffffff",{map:Ax()}));n.add(st(o,.06));const a=i.clone(),c=a.attributes.position,l=a.attributes.normal;for(let u=0;u<c.count;u++)c.setXYZ(u,c.getX(u)+l.getX(u)*.008,c.getY(u)+l.getY(u)*.008,c.getZ(u)+l.getZ(u)*.008);const f=i.index.array,h=[];for(let u=0;u<f.length;u+=3){const g=f[u],_=f[u+1],m=f[u+2];s.getZ(g)<-.2&&s.getZ(_)<-.2&&s.getZ(m)<-.2&&h.push(g,_,m)}a.setIndex(h),a.deleteAttribute("uv");const d=new L(a,lt("#f2cf88"));return d.userData.noOutline=!0,n.add(d),n}const Px=Object.freeze(Object.defineProperty({__proto__:null,build:Rx,meta:Tx},Symbol.toStringTag,{value:"Module"})),Cx={type:"spritzer",label:"Spritzer",kind:"food",radius:1.25,ellipsoid:[.82,1.35,.82],cap:{fill:"#e6ee98",rim:"#d3ecee",pattern:"liquid"},burst:"fizz",burstColor:"#e2ee86",points:1},Ix=new C(0,0,1);function qr(n,t,e,i=0){return n.position.copy(t),n.quaternion.setFromUnitVectors(Ix,e.clone().normalize()),n.rotateZ(i),n.userData.noOutline=!0,n}const so=[[0,-.02],[.3,0],[.56,.12],[.74,.35],[.8,.6],[.78,.85],[.75,.97],[0,.97]];function Dx(n){for(let t=1;t<so.length-1;t++){const[e,i]=so[t-1],[s,r]=so[t];if(n>=i&&n<=r)return e+(s-e)*((n-i)/(r-i||1))}return .75}function Lx(){const n=new Pt,t=new Pt;t.position.y=-.1,n.add(t);const e=lt("#dff1f3"),i=lt("#dfe97f");t.add(st(new L(Jt(so,20),i),.06));const s=Jt([[.74,.92],[.77,1.1],[.76,1.26],[.72,1.29],[.7,1.25],[.71,1.1],[.71,.95],[.74,.92]],18);t.add(st(new L(s,e),.05));const r=new L(new Fe(.73,20).rotateX(-Math.PI/2),lt("#f1f6b4",{steps:2}));r.position.y=.975,r.userData.noOutline=!0,t.add(r),t.add(st(new L(Jt([[0,-1.13],[.08,-1.1],[.055,-.7],[.06,-.25],[.12,-.07],[.26,.02],[0,.04]],14),e),.05)),t.add(st(new L(Jt([[0,-1.26],[.56,-1.25],[.62,-1.21],[.57,-1.16],[.16,-1.13],[.09,-1.07],[0,-1.05]],18),e),.05));const o=Ut("#ffffff"),a=new Kt(1,6,4),c=Re(21);for(let g=0;g<18;g++){const _=.08+c()*.82,p=(g%2?0:Math.PI)+(c()-.5)*2,v=Dx(_),y=new C(Math.sin(p),.15,Math.cos(p)),x=new C(Math.sin(p)*v,_,Math.cos(p)*v),T=.035+c()*.045,M=qr(new L(a,o),x,y);M.scale.set(T,T,T*.5),t.add(M)}const l=new Kt(1,8,4);for(const g of[0,Math.PI]){const _=g-.62,m=new C(Math.sin(_),0,Math.cos(_)),p=qr(new L(l,o),new C(Math.sin(_)*.8,.52,Math.cos(_)*.8),m,.08);p.scale.set(.075,.3,.03),t.add(p);const v=qr(new L(l,o),new C(Math.sin(_)*.765,.13,Math.cos(_)*.62),m);v.position.set(Math.sin(_+.08)*.66,.16,Math.cos(_+.08)*.66),v.scale.set(.055,.07,.03),t.add(v);const y=qr(new L(l,o),new C(Math.sin(_)*.775,1.12,Math.cos(_)*.775),m);y.scale.set(.04,.1,.02),t.add(y)}const f=new Pt,h=Jt([[0,-.055],[.33,-.055],[.38,-.02],[.385,0],[.38,.02],[.33,.055],[0,.055]],16);h.rotateX(Math.PI/2),f.add(st(new L(h,lt("#f7cf1d")),.05));const d=be(128,128,(g,_,m)=>{const p=_/2,v=m/2,y=_/2;g.fillStyle="#ffffff",g.beginPath(),g.arc(p,v,y,0,Math.PI*2),g.fill(),g.fillStyle="#fff07a",g.beginPath(),g.arc(p,v,y*.86,0,Math.PI*2),g.fill(),g.strokeStyle="#ffffff",g.lineWidth=7,g.lineCap="round";for(let x=0;x<8;x++){const T=x/8*Math.PI*2;g.beginPath(),g.moveTo(p+Math.cos(T)*y*.1,v+Math.sin(T)*y*.1),g.lineTo(p+Math.cos(T)*y*.8,v+Math.sin(T)*y*.8),g.stroke()}g.fillStyle="#ffffff",g.beginPath(),g.arc(p,v,y*.12,0,Math.PI*2),g.fill()}),u=new Fe(.335,16);for(const g of[1,-1]){const _=new L(u,lt("#ffffff",{map:d,steps:2}));_.position.z=.057*g,g<0&&(_.rotation.y=Math.PI),_.userData.noOutline=!0,f.add(_)}return f.position.set(.74,1.27,0),f.rotation.set(0,.35,-.3),t.add(f),n}const Ux=Object.freeze(Object.defineProperty({__proto__:null,build:Lx,meta:Cx},Symbol.toStringTag,{value:"Module"})),Nx={type:"tomate",label:"Tomate",kind:"food",radius:1,ellipsoid:[1,.86,1],cap:{fill:"#e8463a",rim:"#ff8a76",pattern:"seeds"},burst:"juice",burstColor:"#e23b2e",points:1},Is=Math.PI/5;function Ox(n,t,e){let i=n%(2*Is);i<0&&(i+=2*Is);const s=Math.min(i,2*Is-i);return t*e*Math.sin(Is)/(t*Math.sin(s)+e*Math.sin(Is-s))}function zx(){const n=new Pt,t=ie(new Kt(1,26,16)),e=t.attributes.position;for(let h=0;h<e.count;h++){const d=e.getX(h),u=e.getY(h),g=e.getZ(h),_=Math.sqrt(d*d+g*g),m=Math.atan2(g,d),p=1+.045*Math.cos(5*m)*_*_;let v=u*.84;u>0&&(v-=.2*Math.exp(-(_*_)/.09)),u<0&&(v+=.06*Math.exp(-(_*_)/.12)),e.setXYZ(h,d*p,v,g*p)}t.computeVertexNormals(),n.add(st(new L(t,lt("#e23b2e")),.06));const i=ie(new Kt(1,40,6)),s=i.attributes.position;for(let h=0;h<s.count;h++){const d=s.getX(h),u=s.getY(h),g=s.getZ(h),_=Math.sqrt(d*d+g*g),m=Ox(Math.atan2(g,d),.58,.14),p=d*m,v=g*m,y=p*p+v*v;s.setXYZ(h,p,u*.06-.12*y+.02*_,v)}i.computeVertexNormals();const r=lt("#3d9a3a"),o=new L(i,r);o.position.y=.72,o.rotation.y=.3,n.add(st(o,.045));const a=new L(new Oe(.075,.2,3,8),r);a.position.set(.02,.8,0),a.rotation.z=-.25,n.add(st(a,.045));const c=Ut("#ffffff"),l=new Kt(1,10,6),f=new C(0,0,1);for(const h of[0,Math.PI])for(const[d,u,g,_,m]of[[-.62,.42,.13,.22,.03],[-.25,.62,.05,.05,.03]]){const p=h+d,v=new C(Math.sin(p)*Math.cos(u),Math.sin(u),Math.cos(p)*Math.cos(u)),y=new L(l,c);y.position.set(v.x*1,v.y*.84,v.z*1),y.quaternion.setFromUnitVectors(f,v),y.rotateZ(-.6),y.scale.set(g,_,m),y.userData.noOutline=!0,n.add(y)}return n}const Fx=Object.freeze(Object.defineProperty({__proto__:null,build:zx,meta:Nx},Symbol.toStringTag,{value:"Module"})),kx={type:"wecker",label:"Wecker",kind:"hazard",radius:1.2,ellipsoid:[1,1,.32],cap:{fill:"#f4f1ea",rim:"#e23b2e",pattern:"plain"},burst:"sparks",burstColor:"#ffd23a",points:1},Bx='900 {S}px Impact,Haettenschweiler,"Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif';function Hx(){return be(256,256,(n,t,e)=>{const i=t/2,s=e/2,r=t/2;n.fillStyle="#fffaf0",n.fillRect(0,0,t,e),n.strokeStyle="#17120e",n.lineCap="round";for(let a=0;a<12;a++){const c=a/12*Math.PI*2,l=a%3===0;n.lineWidth=l?12:6;const f=l?.72:.8;n.beginPath(),n.moveTo(i+Math.sin(c)*r*f,s-Math.cos(c)*r*f),n.lineTo(i+Math.sin(c)*r*.92,s-Math.cos(c)*r*.92),n.stroke()}n.fillStyle="#e23b2e",n.font=Bx.replace("{S}",46),n.textAlign="center",n.textBaseline="middle",n.fillText("8:00",i+18,s+r*.42);const o=(a,c,l)=>{n.lineWidth=l,n.beginPath(),n.moveTo(i,s),n.lineTo(i+Math.sin(a)*r*c,s-Math.cos(a)*r*c),n.stroke()};n.strokeStyle="#17120e",o(8/12*Math.PI*2,.48,18),o(0,.7,12),n.fillStyle="#e23b2e",n.beginPath(),n.arc(i,s,14,0,Math.PI*2),n.fill(),n.fillStyle="#17120e",n.beginPath(),n.arc(i,s,6,0,Math.PI*2),n.fill()})}function Gx(){const n=new Pt,t=new Pt;t.position.y=-.05,n.add(t);const e=lt("#e23b2e"),i=lt("#3a3330"),s=Ut("#ffffff"),r=Jt([[0,-.3],[.8,-.3],[.93,-.25],[.98,0],[.93,.25],[.82,.3],[0,.3]],24);r.rotateX(Math.PI/2),t.add(st(new L(r,e),.06)),t.add(st(new L(new on(.8,.065,6,24),i),.04)),t.children[t.children.length-1].position.z=.29;const o=new L(new Fe(.78,32),lt("#ffffff",{map:Hx(),steps:2}));o.position.z=.305,o.userData.noOutline=!0,t.add(o);const a=new L(new Oi(.6,.68,16,1,Math.PI*.6,Math.PI*.35),s);a.position.z=.31,a.userData.noOutline=!0,t.add(a);const c=new Pt,l=new L(new Oe(.06,.2,2,8).rotateX(Math.PI/2),i);l.position.z=-.38;const f=new L(new Oe(.08,.36,3,8).rotateZ(Math.PI/2),i);f.position.z=-.5,c.add(st(l,.04),st(f,.04)),t.add(c);const h=Jt([[0,.44],[.16,.42],[.31,.33],[.41,.17],[.45,.02],[.43,-.02],[0,-.02]],14);for(const g of[1,-1]){const _=g*.68,m=new L(h,i);m.position.set(Math.sin(_)*.9,Math.cos(_)*.9,-.02),m.rotation.z=-_,t.add(st(m,.055));const p=new L(new Kt(1,8,4),s);p.position.set(-.12,.28,.27),p.rotation.z=.7,p.scale.set(.05,.11,.03),p.userData.noOutline=!0,m.add(p);const v=g*2.45,y=new L(new Oe(.09,.26,3,8),i);y.position.set(Math.sin(v)*.98,Math.cos(v)*.98,0),y.rotation.z=-v+Math.PI,t.add(st(y,.05));for(let x=0;x<3;x++){const T=_+g*(.25+x*.32),M=new L(new qn(.07,.26,.07),Ut("#17120e")),E=1.62;M.position.set(Math.sin(T)*E,Math.cos(T)*E-.05,0),M.rotation.z=-T,M.userData.noOutline=!0,t.add(M)}}const d=new L(new Oe(.045,.3,2,6),i);d.position.set(0,1.1,-.02),t.add(st(d,.04));const u=new L(new Kt(.11,8,5),i);return u.position.set(0,1.32,-.02),t.add(st(u,.045)),n}const Vx=Object.freeze(Object.defineProperty({__proto__:null,build:Gx,meta:kx},Symbol.toStringTag,{value:"Module"})),Wx={type:"wrap",label:"Wrap",kind:"food",radius:1.15,ellipsoid:[.95,1.05,.75],cap:{fill:"#f6deaa",rim:"#e0b86a",pattern:"layers"},burst:"sauce",burstColor:"#e8553a",points:1};function Xx(n,t=.06){const e=n.geometry,i=ie(e.clone()),s=(h,d)=>Math.round(h.getX(d)*1e3)+","+Math.round(h.getY(d)*1e3)+","+Math.round(h.getZ(d)*1e3),r=new Map,o=i.attributes.position,a=i.attributes.normal;for(let h=0;h<o.count;h++)r.set(s(o,h),h);const c=e.attributes.position,l=e.attributes.normal;for(let h=0;h<c.count;h++){const d=r.get(s(c,h));d!==void 0&&l.setXYZ(h,a.getX(d),a.getY(d),a.getZ(d))}l.needsUpdate=!0;const f=new L(i,Zn(t));return f.userData.isOutline=!0,n.add(f),n}const bl=(n,t,e,i,s)=>{n.beginPath();const r=6+(t()*3|0);for(let o=0;o<r;o++){const a=o/r*Math.PI*2,c=s*(.6+t()*.5),l=e+Math.cos(a)*c,f=i+Math.sin(a)*c;o?n.lineTo(l,f):n.moveTo(l,f)}n.closePath()};function jx(){return be(512,256,(n,t,e)=>{const i=Re(12);n.fillStyle="#f4d99f",n.fillRect(0,0,t,e),n.fillStyle="#e2b268";for(let s=0;s<40;s++)bl(n,i,i()*t,i()*e,8+i()*12),n.fill();n.fillStyle="#b97a32";for(let s=0;s<50;s++)bl(n,i,i()*t,i()*e,2+i()*4),n.fill();n.lineCap="round",n.strokeStyle="#fff1c8",n.lineWidth=6,n.beginPath(),n.moveTo(-10,e*.18+5),n.bezierCurveTo(t*.3,e*.3+5,t*.6,e*.62+5,t+10,e*.9+5),n.stroke(),n.strokeStyle="#7a4a1c",n.lineWidth=6,n.beginPath(),n.moveTo(-10,e*.18),n.bezierCurveTo(t*.3,e*.3,t*.6,e*.62,t+10,e*.9),n.stroke()})}function $x(){return be(256,256,(n,t,e)=>{const i=Re(31),s=t/2,r=e/2;n.fillStyle="#f4d99f",n.beginPath(),n.arc(s,r,128,0,7),n.fill(),n.fillStyle="#fff4dc",n.beginPath(),n.arc(s,r,112,0,7),n.fill();const o="#17120e";n.lineWidth=3,n.strokeStyle=o,n.lineJoin="round";const a=(c,l,f,h)=>{n.fillStyle=c;for(let d=0;d<l;d++){const u=i()*Math.PI*2,g=Math.sqrt(i())*88;bl(n,i,s+Math.cos(u)*g,r+Math.sin(u)*g,f+i()*(h-f)),n.fill(),n.stroke()}};a("#3fa535",9,16,26),a("#e2352a",7,12,18),a("#f5c518",9,7,11),a("#6cc24a",4,10,15),n.strokeStyle="#d9b06a",n.lineWidth=6,n.beginPath();for(let c=0;c<=60;c++){const l=c/60*Math.PI*3.2,f=30+c*1.35,h=s+Math.cos(l)*f,d=r+Math.sin(l)*f;c?n.lineTo(h,d):n.moveTo(h,d)}n.stroke(),n.strokeStyle=o,n.lineWidth=6,n.beginPath(),n.arc(s,r,123,0,7),n.stroke()})}function qx(){const n=new Pt,t=new Pt,e=[[0,-1.12],[.22,-1.1],[.42,-1.02],[.56,-.86],[.62,-.62],[.63,-.2],[.63,.3],[.63,.8],[.62,1.02],[.6,1.08],[.52,1.1],[0,1.1]].map(([o,a])=>new ut(o,a)),i=new Yn(e,22),s=new L(i,lt("#ffffff",{map:jx()}));t.add(Xx(s,.06));const r=new L(new Fe(.58,26),Ut("#ffffff",{map:$x()}));return r.rotation.x=-Math.PI/2,r.position.y=1.106,r.userData.noOutline=!0,t.add(r),t.rotation.set(.75,0,-.55),n.add(t),n}const Yx=Object.freeze(Object.defineProperty({__proto__:null,build:qx,meta:Wx},Symbol.toStringTag,{value:"Module"})),Zx={type:"zitrone",label:"Zitrone",kind:"food",radius:1.05,ellipsoid:[1.2,.8,.8],cap:{fill:"#fff2a0",rim:"#f2c200",pattern:"citrus"},burst:"juice",burstColor:"#ffe14a",points:1};function Jx(n,t=.06){const e=n.geometry,i=ie(e.clone()),s=(h,d)=>Math.round(h.getX(d)*1e3)+","+Math.round(h.getY(d)*1e3)+","+Math.round(h.getZ(d)*1e3),r=new Map,o=i.attributes.position,a=i.attributes.normal;for(let h=0;h<o.count;h++)r.set(s(o,h),h);const c=e.attributes.position,l=e.attributes.normal;for(let h=0;h<c.count;h++){const d=r.get(s(c,h));d!==void 0&&l.setXYZ(h,a.getX(d),a.getY(d),a.getZ(d))}l.needsUpdate=!0;const f=new L(i,Zn(t));return f.userData.isOutline=!0,n.add(f),n}function Kx(){return be(512,256,(n,t,e)=>{const i=Re(5);n.fillStyle="#ffd820",n.fillRect(0,0,t,e),n.fillStyle="#e8c414",n.fillRect(0,0,t,e*.09),n.fillRect(0,e*.91,t,e*.09),n.fillStyle="#b9b81c",n.fillRect(0,0,t,e*.03),n.fillRect(0,e*.97,t,e*.03),n.fillStyle="#f0b000";for(let s=8;s<e;s+=11)for(let r=s%22?0:6;r<t;r+=12){const o=1.4+i()*1.4;n.beginPath(),n.arc(r+i()*4,s+i()*3,o,0,Math.PI*2),n.fill()}for(const s of[.25*t,.75*t])n.fillStyle="#ffffff",n.beginPath(),n.ellipse(s-18,e*.38,15,46,.25,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(s-6,e*.66,7,0,Math.PI*2),n.fill(),n.fillStyle="#fff6a8",n.beginPath(),n.ellipse(s-34,e*.46,10,30,.2,0,Math.PI*2),n.fill()})}function Qx(){const n=new Pt,t=[],e=19;for(let r=0;r<e;r++){const o=r/(e-1)*Math.PI,a=Math.cos(o),c=1+.3*Math.pow(Math.abs(a),14);t.push(new ut(Math.sin(o)*.8,-a*c*.93))}const i=new Yn(t,22);i.rotateY(-Math.PI/2),i.rotateZ(Math.PI/2);const s=new L(i,lt("#ffffff",{map:Kx()}));return n.add(Jx(s,.06)),n}const tM=Object.freeze(Object.defineProperty({__proto__:null,build:Qx,meta:Zx},Symbol.toStringTag,{value:"Module"})),eM={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1};function nM(){try{return new URLSearchParams(location.search).get("look")==="code"?"code":"hybrid"}catch{return"hybrid"}}const vs=nM(),iM=eM&&"./"||"/",po=new Map;function sM(){let n=0;for(const t of po.values())!t.ready&&!t.failed&&n++;return n}let mo=null;function rM(n){mo=n;for(const t of po.values())if(t.ready)try{mo(t.tex)}catch{}}function oM(n){const e=document.createElement("canvas");e.width=e.height=160;const i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0,160,160);const s=i.getImageData(0,0,160,160).data,r=(u,g)=>{const _=(g*160+u)*4;return[s[_],s[_+1],s[_+2]]},o=[r(1,1),r(158,1),r(1,158),r(158,158)],a=[0,1,2].map(u=>o.reduce((g,_)=>g+_[u],0)/4);if(o.some(u=>Math.abs(u[0]-a[0])+Math.abs(u[1]-a[1])+Math.abs(u[2]-a[2])>40))return null;let c=160,l=160,f=-1,h=-1;for(let u=0;u<160;u++)for(let g=0;g<160;g++){const _=(u*160+g)*4;Math.abs(s[_]-a[0])+Math.abs(s[_+1]-a[1])+Math.abs(s[_+2]-a[2])>60&&(g<c&&(c=g),g>f&&(f=g),u<l&&(l=u),u>h&&(h=u))}if(f<0)return null;const d=Math.max(f-c+1,h-l+1)/2/160;return{cx:(c+f+1)/2/160,cy:1-(l+h+1)/2/160,r:d}}function Wf(n,t={}){let e=po.get(n);if(e)return e;const i=new ze;i.colorSpace=Ie,i.anisotropy=4,i.wrapS=i.wrapT=t.disc?ri:oo,e={name:n,tex:i,ready:!1,failed:!1,waiting:[],uTex:{value:i},uReady:{value:0},uFit:{value:new C(.5,.5,1)}},po.set(n,e);const s=new Image;s.decoding="async";const r=()=>{if(i.image=s,t.disc){const o=oM(s);if(o){const a=o.r/.5*.985;e.uFit.value.set(o.cx,o.cy,a),i.center.set(.5,.5),i.repeat.set(a,a),i.offset.set(o.cx-.5,o.cy-.5)}}if(i.needsUpdate=!0,mo)try{mo(i)}catch{}e.uReady.value=1,e.ready=!0;for(const o of e.waiting.splice(0))o(e)};return s.onload=()=>{let o=!1;const a=()=>{o||(o=!0,r())};s.decode&&s.decode().then(a,a),setTimeout(a,400)},s.onerror=()=>{e.failed=!0},s.src=`${iM}tex/${n}.webp`,e}function aM(n,t){n.ready?t(n):n.waiting.push(t)}const lM={x:0,y:1,z:2},cM=`varying vec3 vHyPos;
varying vec3 vHyN;
`,uM=`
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
`,fM=`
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
`;function oe(n,t={}){const{mode:e="tri",size:i=2,center:s=[0,0,0],side:r=null,back:o=null,color:a="#ffffff",steps:c=3,gain:l=1}=t,f=e==="tri",h=Wf(n,{disc:!f}),d=new wf({color:a,gradientMap:Df(c)});d.defines={...d.defines,...f?{HY_TRI:1}:{HY_AXIS:lM[e]??2}};const u={value:new xe(s[0],s[1],s[2],1/i)},g=p=>{const v=new xe(0,0,0,0);if(p){const y=new Xt(p);v.set(y.r,y.g,y.b,1)}return{value:v}},_=g(r),m=g(o);return d.onBeforeCompile=p=>{p.uniforms.uHyTex=h.uTex,p.uniforms.uHyReady=h.uReady,p.uniforms.uHyFit=h.uFit,p.uniforms.uHyMap=u,p.uniforms.uHySide=_,p.uniforms.uHyBack=m,p.uniforms.uHyGain={value:l},p.vertexShader=cM+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
	vHyPos = position;
	vHyN = normal;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
`+uM).replace("#include <map_fragment>",fM)},d.customProgramCacheKey=()=>"hybrid-drawn",d.userData.remake=()=>oe(n,t),d}function ve(n,t,e){let i=0;return n.traverse(s=>{!s.isMesh||s.userData.isOutline||!t(s)||(s.material=e,i++)}),i}function fe(...n){const t=n.map(e=>new Xt(e).getHexString());return e=>e.material&&e.material.color&&t.includes(e.material.color.getHexString())}const hM="apfel",dM={image:"cut-apple"};function pM(n){ve(n,fe("#ffffff"),oe("apple",{mode:"tri",size:4.6,gain:1.05}))}const mM=Object.freeze(Object.defineProperty({__proto__:null,cap:dM,skin:pM,type:hM},Symbol.toStringTag,{value:"Module"})),gM="brezel",_M={image:"cut-bread"};function vM(n){const t=n.children[0];t&&t.isMesh&&(t.material=oe("pretzel",{mode:"tri",size:4.4,gain:1.05}))}const yM=Object.freeze(Object.defineProperty({__proto__:null,cap:_M,skin:vM,type:gM},Symbol.toStringTag,{value:"Module"})),xM="champignon",MM={image:"cut-mushroom"},bM=fe("#d6b07a");function SM(n){ve(n,fe("#f0d9a8"),oe("mushroom",{mode:"tri",size:4.4,gain:1.04,color:"#ffeccc"})),ve(n,fe("#f8efdc"),oe("mushroom",{mode:"tri",size:4.4,gain:1.12})),n.traverse(t=>{t.isMesh&&!t.userData.isOutline&&bM(t)&&(t.visible=!1)})}const wM=Object.freeze(Object.defineProperty({__proto__:null,cap:MM,skin:SM,type:xM},Symbol.toStringTag,{value:"Module"})),EM="chili";function TM(n){ve(n,fe("#e3201b"),oe("tomato",{mode:"tri",size:2.6,gain:1.05}))}const AM=Object.freeze(Object.defineProperty({__proto__:null,skin:TM,type:EM},Symbol.toStringTag,{value:"Module"})),RM="croissant",PM={image:"cut-croissant"};function CM(n){const t=n.children[0];t&&t.isMesh&&(t.material=oe("croissant",{mode:"tri",size:3.6,gain:1.05}))}const IM=Object.freeze(Object.defineProperty({__proto__:null,cap:PM,skin:CM,type:RM},Symbol.toStringTag,{value:"Module"})),DM="energydose",LM={image:"cut-drink",tint:"#f4d03a"};function _u(n,t){const e=n.index?n.toNonIndexed():n.clone(),i=e.attributes.position,s=Object.keys(e.attributes),r=Object.fromEntries(s.map(a=>[a,[]]));for(let a=0;a<i.count;a+=3){const c=[i.getY(a),i.getY(a+1),i.getY(a+2)];if(t(Math.min(...c),Math.max(...c)))for(const l of s){const f=e.attributes[l];for(let h=0;h<3;h++)for(let d=0;d<f.itemSize;d++)r[l].push(f.array[(a+h)*f.itemSize+d])}}const o=new Me;for(const a of s)o.setAttribute(a,new ne(r[a],e.attributes[a].itemSize));return o}function UM(n){const t=oe("metal",{mode:"tri",size:1.6,gain:1.05}),e=n.children[0];if(e&&e.isMesh&&e.geometry){const i=(o,a)=>a<=-.939||o>=.919,s=e.geometry,r=new L(_u(s,i),t);r.position.copy(e.position),r.quaternion.copy(e.quaternion),r.scale.copy(e.scale),e.geometry=_u(s,(o,a)=>!i(o,a)),n.add(r)}ve(n,fe("#aeb8c4"),t)}const NM=Object.freeze(Object.defineProperty({__proto__:null,cap:LM,skin:UM,type:DM},Symbol.toStringTag,{value:"Module"})),OM="espresso",zM={image:"cut-drink",tint:"#4a2614"};function FM(){}const kM=Object.freeze(Object.defineProperty({__proto__:null,cap:zM,skin:FM,type:OM},Symbol.toStringTag,{value:"Module"})),BM="happyhour";function HM(n){ve(n,fe("#f8be22"),oe("gold",{mode:"tri",size:3.4,gain:1.1}))}const GM=Object.freeze(Object.defineProperty({__proto__:null,skin:HM,type:BM},Symbol.toStringTag,{value:"Module"})),VM="icedlatte",WM={image:"cut-drink",tint:"#d4a170"};function XM(){}const jM=Object.freeze(Object.defineProperty({__proto__:null,cap:WM,skin:XM,type:VM},Symbol.toStringTag,{value:"Module"})),$M="kaesekrainer",qM={image:"cut-krainer"},YM=fe("#3b170c","#ffd43a");function ZM(n){ve(n,fe("#b9492a"),oe("sausage",{mode:"tri",size:4.4,gain:1.25})),n.traverse(t=>{t.isMesh&&!t.userData.isOutline&&YM(t)&&(t.visible=!1)})}const JM=Object.freeze(Object.defineProperty({__proto__:null,cap:qM,skin:ZM,type:$M},Symbol.toStringTag,{value:"Module"})),KM="kartoffel",QM={image:"cut-potato"},t1=fe("#9c6424","#d9a443","#3a9a34","#25702a","#fffbe6");function e1(n){ve(n,fe("#f2cd62"),oe("potato",{mode:"tri",size:2,color:"#fff2cc"})),n.traverse(t=>{t.isMesh&&!t.userData.isOutline&&t1(t)&&(t.visible=!1)})}const n1=Object.freeze(Object.defineProperty({__proto__:null,cap:QM,skin:e1,type:KM},Symbol.toStringTag,{value:"Module"})),i1="krapfen",s1={image:"cut-krapfen"};function r1(){const n={mode:"y",size:2.36,side:"#ffffff",back:"#ffffff",gain:1.05},t=()=>{const e=oe("top-krapfen",n);return e.vertexColors=!0,e.userData.remake=t,e};return t()}function o1(n){const t=n.children[0];if(!t)return;const e=t.children[0];if(e&&e.isMesh){const r=e.geometry,o=r.attributes.color,a=r.attributes.normal;if(o&&a){for(let c=0;c<o.count;c++)a.getY(c)>.3&&o.setXYZ(c,1,1,1);o.needsUpdate=!0}e.material=r1()}const i=t.children[1],s=t.children[2];i&&i.isMesh&&(i.visible=!1),s&&s.isMesh&&(s.visible=!1)}const a1=Object.freeze(Object.defineProperty({__proto__:null,cap:s1,skin:o1,type:i1},Symbol.toStringTag,{value:"Module"})),l1="kronleuchter";function c1(n){ve(n,fe("#f5b21a"),oe("gold",{mode:"tri",size:2.4,gain:1.05})),ve(n,fe("#a9dcff"),oe("glass",{mode:"tri",size:1.2,color:"#d8efff"}))}const u1=Object.freeze(Object.defineProperty({__proto__:null,skin:c1,type:l1},Symbol.toStringTag,{value:"Module"})),f1="leberkaessemmel",h1={image:"cut-bread"};function d1(n){const t=n.children.slice(0,2).filter(i=>i.isMesh&&!i.userData.isOutline),e=oe("crust",{mode:"tri",size:3.6,gain:1.05});for(const i of t)i.material=e}const p1=Object.freeze(Object.defineProperty({__proto__:null,cap:h1,skin:d1,type:f1},Symbol.toStringTag,{value:"Module"})),m1="macbook";function g1(n){ve(n,fe("#c9d2de"),oe("metal",{mode:"tri",size:3.6,gain:1.1}))}const _1=Object.freeze(Object.defineProperty({__proto__:null,skin:g1,type:m1},Symbol.toStringTag,{value:"Module"})),v1="mateflasche",y1={image:"cut-drink",tint:"#c9792a"};function x1(n){ve(n,fe("#7b3a12"),oe("amberglass",{mode:"tri",size:1.8,color:"#c08a6c"}))}const M1=Object.freeze(Object.defineProperty({__proto__:null,cap:y1,skin:x1,type:v1},Symbol.toStringTag,{value:"Module"})),b1="mozzarella",S1={image:"cut-mozzarella"};function w1(n){ve(n,fe("#dde6f2"),oe("mozzarella",{mode:"tri",size:4.6,color:"#fffdf8",gain:1.08}))}const E1=Object.freeze(Object.defineProperty({__proto__:null,cap:S1,skin:w1,type:b1},Symbol.toStringTag,{value:"Module"})),T1="paprika",A1={image:"cut-paprika"};function R1(n){ve(n,fe("#f9c51c"),oe("pepper",{mode:"tri",size:3.4,gain:1.05}))}const P1=Object.freeze(Object.defineProperty({__proto__:null,cap:A1,skin:R1,type:T1},Symbol.toStringTag,{value:"Module"})),C1="pommes";function I1(n){const t=oe("fries",{mode:"tri",size:3.6,gain:1.15}),e=oe("fries",{mode:"tri",size:3.6,color:"#f2d2a0",gain:1.05});ve(n,fe("#f9c84d"),t),ve(n,fe("#eaa52c","#eeae35"),e)}const D1=Object.freeze(Object.defineProperty({__proto__:null,skin:I1,type:C1},Symbol.toStringTag,{value:"Module"})),L1="punschkrapferl",U1={image:"cut-punsch"};function N1(n){ve(n,fe("#f57fb5"),oe("pinkglaze",{mode:"tri",size:5.6,gain:1.25}))}const O1=Object.freeze(Object.defineProperty({__proto__:null,cap:U1,skin:N1,type:L1},Symbol.toStringTag,{value:"Module"})),z1="rabatt";function F1(n){ve(n,fe("#f5b21a"),oe("gold",{mode:"tri",size:4.4,gain:1.15}))}const k1=Object.freeze(Object.defineProperty({__proto__:null,skin:F1,type:z1},Symbol.toStringTag,{value:"Module"})),B1="riesenpizza",Xf="#e39a3c",jf="#f3d79a",H1="b8742c",$f=n=>n.userData.isOutline;function G1(n){const t=oe("top-pizza",{mode:"z",size:6.45,side:Xf,back:jf,gain:1.05});n.children.forEach((i,s)=>{if(!i.isMesh||$f(i))return;if(s<2){i.material=t;return}(i.material&&i.material.color&&i.material.color.getHexString())!==H1&&(i.visible=!1)})}function V1(n){const t=n.children,e=t[0];if(!e)return;const i={mode:"z",size:6.1,side:Xf,back:jf,gain:1.05},s=oe("top-pizza",i);t.forEach((r,o)=>{if(!(!r.isMesh||$f(r))){if(o===0||o===2){r.material=s;return}if(o===3||o===4){const a=e.position.clone().sub(r.position);r.material=oe("top-pizza",{...i,center:[a.x,a.y,a.z]});return}r.visible=!1}})}const W1=Object.freeze(Object.defineProperty({__proto__:null,skin:G1,skinSlice:V1,type:B1},Symbol.toStringTag,{value:"Module"})),X1="sachertorte",j1={image:"cut-torte"},$1=fe("#fff8ea","#2c120a");function q1(n){const t=n.children[0];if(!t)return;const e=t.children[0];e&&e.isMesh&&(e.material=oe("top-torte",{mode:"y",size:2.33,side:"#40170d",back:"#40170d",gain:1.12}));for(const i of t.children){if(!i.isMesh||i===e)continue;const s=i.geometry&&i.geometry.type,r=i.material&&i.material.color&&i.material.color.getHexString()==="ffffff";($1(i)||r&&(s==="TorusGeometry"||s==="CircleGeometry"))&&(i.visible=!1)}}const Y1=Object.freeze(Object.defineProperty({__proto__:null,cap:j1,skin:q1,type:X1},Symbol.toStringTag,{value:"Module"})),Z1="scanner";function J1(n){ve(n,fe("#e23b2e"),oe("metal",{mode:"tri",size:5,color:"#ff4a36",gain:1.25}))}const K1=Object.freeze(Object.defineProperty({__proto__:null,skin:J1,type:Z1},Symbol.toStringTag,{value:"Module"})),Q1="schnitzel",tb={image:"cut-schnitzel"};function eb(n){ve(n,()=>!0,oe("breading",{mode:"tri",size:4.2,gain:1.15}))}const nb=Object.freeze(Object.defineProperty({__proto__:null,cap:tb,skin:eb,type:Q1},Symbol.toStringTag,{value:"Module"})),ib="schokoerdbeere",sb={image:"cut-strawberry"},rb=fe("#fff2a6");function ob(n){ve(n,fe("#e3242f"),oe("strawberry",{mode:"tri",size:3.4,gain:1.05})),ve(n,fe("#3f1f12"),oe("chocglaze",{mode:"tri",size:3,gain:1.15})),n.traverse(t=>{t.isMesh&&!t.userData.isOutline&&rb(t)&&(t.visible=!1)})}const ab=Object.freeze(Object.defineProperty({__proto__:null,cap:sb,skin:ob,type:ib},Symbol.toStringTag,{value:"Module"})),lb="sektglas",cb={image:"cut-drink",tint:"#f6d76a"};function ub(){}const fb=Object.freeze(Object.defineProperty({__proto__:null,cap:cb,skin:ub,type:lb},Symbol.toStringTag,{value:"Module"})),hb="semmel",db={image:"cut-bread"};function pb(n){const t=oe("top-semmel",{mode:"z",size:2.29,center:[0,0,0],side:"#dc7f22",back:"#f2cf88",gain:1.08});ve(n,fe("#ffffff"),t)}const mb=Object.freeze(Object.defineProperty({__proto__:null,cap:db,skin:pb,type:hb},Symbol.toStringTag,{value:"Module"})),gb="spritzer",_b={image:"cut-drink",tint:"#e6ee98"};function vb(){}const yb=Object.freeze(Object.defineProperty({__proto__:null,cap:_b,skin:vb,type:gb},Symbol.toStringTag,{value:"Module"})),xb="tomate",Mb={image:"cut-tomato"};function bb(n){ve(n,fe("#e23b2e"),oe("tomato",{mode:"tri",size:3.4,gain:1.05}))}const Sb=Object.freeze(Object.defineProperty({__proto__:null,cap:Mb,skin:bb,type:xb},Symbol.toStringTag,{value:"Module"})),wb="wecker";function Eb(n){const t=oe("metal",{mode:"tri",size:1.6,color:"#8e909a",gain:1});ve(n,e=>fe("#3a3330")(e)&&e.geometry&&e.geometry.type!=="TorusGeometry",t)}const Tb=Object.freeze(Object.defineProperty({__proto__:null,skin:Eb,type:wb},Symbol.toStringTag,{value:"Module"})),Ab="wrap",Rb={image:"cut-wrap"};function Pb(n){const t=oe("tortilla",{mode:"tri",size:3,gain:1.05});n.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry&&e.geometry.type==="LatheGeometry"&&(e.material=t)})}const Cb=Object.freeze(Object.defineProperty({__proto__:null,cap:Rb,skin:Pb,type:Ab},Symbol.toStringTag,{value:"Module"})),Ib="zitrone",Db={image:"cut-lemon"};function Lb(n){ve(n,()=>!0,oe("lemonpeel",{mode:"tri",size:4,gain:1.05}))}const Ub=Object.freeze(Object.defineProperty({__proto__:null,cap:Db,skin:Lb,type:Ib},Symbol.toStringTag,{value:"Module"})),vu=new Map;function Nb(n){const t=new Xt(n).getHexString();let e=vu.get(t);return e||(e=new mn({color:n,side:Xe}),vu.set(t,e)),e}const Yr=new C,yu=new C;function xu(n,t){const e=n.geometry;if(!e||!e.attributes.position)return null;const i=new Me;if(i.setAttribute("position",e.attributes.position.clone()),e.attributes.normal&&i.setAttribute("normal",e.attributes.normal.clone()),e.index&&i.setIndex(e.index.clone()),i.attributes.normal||i.computeVertexNormals(),t){const r=i.attributes.position,o=i.attributes.normal;for(let a=0;a<r.count;a++)yu.fromBufferAttribute(o,a).normalize(),Yr.fromBufferAttribute(r,a).addScaledVector(yu,t),r.setXYZ(a,Yr.x,Yr.y,Yr.z)}const s=n.matrixWorld;if(i.applyMatrix4(s),s.determinant()<0){if(!i.index){const o=[];for(let a=0;a<i.attributes.position.count;a++)o.push(a);i.setIndex(o)}const r=i.index.array;for(let o=0;o+2<r.length;o+=3){const a=r[o+1];r[o+1]=r[o+2],r[o+2]=a}}return i}function Mu(n){if(n.length===1)return n[0];const e=n.some(i=>i.index)&&n.some(i=>!i.index)?n.map(i=>i.index?i.toNonIndexed():i):n;return tv(e,!1)}function Ob(n){return!n||Array.isArray(n)||n.map||n.alphaMap||n.transparent||n.alphaTest>0||n.vertexColors||n.polygonOffset||n.userData&&(n.userData.remake||n.userData.outline||n.userData.noMerge)||!(n.isMeshToonMaterial||n.isMeshBasicMaterial)?null:[n.type,n.color.getHexString(),n.gradientMap?n.gradientMap.uuid:"",n.side,n.emissive?n.emissive.getHexString()+n.emissiveIntensity:"",n.opacity,n.depthWrite,n.depthTest,n.flatShading,n.toneMapped].join("|")}const zb=new _e;function Fb(n){const t=n.elements,e=zb.elements;for(let i=0;i<16;i++)if(Math.abs(t[i]-e[i])>1e-6)return!1;return!0}function qf(n){const t=[];n.traverse(l=>{l!==n&&l.visible===!1&&t.push(l)});for(const l of t)l.removeFromParent();n.updateMatrixWorld(!0);const e=new Map,i=new Map,s=new Map;n.traverse(l=>{if(!l.isMesh||l.userData.engineExtra||l.userData.fx||l.userData.glow||l.userData.noMerge||l.renderOrder!==0)return;const f=l.material;if(l.userData.isOutline){const u=f&&f.userData&&f.userData.outline;if(!u)return;const g=new Xt(u.color).getHexString(),_=xu(l,u.thickness);if(!_)return;let m=e.get(g);m||e.set(g,m={color:u.color,geos:[],meshes:[]}),m.geos.push(_),m.meshes.push(l);return}if(f&&f.userData&&f.userData.remake){if(!Fb(l.matrixWorld))return;let u=s.get(f);u||s.set(f,u=[]),u.push(l);return}const h=Ob(f);if(!h)return;let d=i.get(h);d||i.set(h,d={mat:f,meshes:[]}),d.meshes.push(l)});const r=new Set,o=[];for(const l of e.values()){let f=null;try{f=Mu(l.geos)}catch{f=null}if(!f)continue;const h=new L(f,Nb(l.color));h.userData.isOutline=!0,o.push(h);for(const d of l.meshes)r.add(d)}const a=(l,f)=>{if(l.length<2)return;let h=null;try{h=Mu(l.map(d=>xu(d,0)).filter(Boolean))}catch{h=null}if(h){o.push(new L(h,f));for(const d of l)r.add(d)}};for(const l of i.values())a(l.meshes,l.mat);for(const[l,f]of s)a(f,l);const c=[...r].sort((l,f)=>bu(f)-bu(l));for(const l of c){const f=l.children.filter(d=>!r.has(d)),h=l.parent;if(h){if(f.length){const d=new Pt;d.position.copy(l.position),d.quaternion.copy(l.quaternion),d.scale.copy(l.scale);for(const u of f)d.add(u);h.add(d)}h.remove(l)}}for(const l of o)n.add(l);for(;;){const l=[];if(n.traverse(f=>{f!==n&&!f.isMesh&&!f.isSprite&&!f.isLine&&!f.isPoints&&f.children.length===0&&l.push(f)}),!l.length)break;for(const f of l)f.removeFromParent()}return n.updateMatrixWorld(!0),n}function bu(n){let t=0;for(;n.parent;)t++,n=n.parent;return t}const kb=Object.assign({"./apfel.js":gv,"./brezel.js":xv,"./champignon.js":Sv,"./chili.js":Tv,"./croissant.js":Cv,"./energydose.js":Nv,"./espresso.js":Hv,"./feuerwerk.js":Xv,"./happyhour.js":Qv,"./icedlatte.js":ny,"./kaesekrainer.js":oy,"./kartoffel.js":cy,"./krapfen.js":hy,"./kronleuchter.js":my,"./leberkaessemmel.js":xy,"./macbook.js":Ey,"./mateflasche.js":Ry,"./mozzarella.js":Ly,"./paprika.js":Oy,"./pausenuhr.js":Hy,"./pommes.js":Wy,"./punschkrapferl.js":$y,"./rabatt.js":tx,"./riesenpizza.js":sx,"./sachertorte.js":ax,"./scanner.js":dx,"./schnitzel.js":yx,"./schokoerdbeere.js":bx,"./sektglas.js":Ex,"./semmel.js":Px,"./spritzer.js":Ux,"./tomate.js":Fx,"./wecker.js":Vx,"./wrap.js":Yx,"./zitrone.js":tM}),fi={};for(const n of Object.values(kb))n&&n.meta&&typeof n.build=="function"&&(fi[n.meta.type]=n);const Bb=Object.assign({"../items-hybrid/apfel.js":mM,"../items-hybrid/brezel.js":yM,"../items-hybrid/champignon.js":wM,"../items-hybrid/chili.js":AM,"../items-hybrid/croissant.js":IM,"../items-hybrid/energydose.js":NM,"../items-hybrid/espresso.js":kM,"../items-hybrid/happyhour.js":GM,"../items-hybrid/icedlatte.js":jM,"../items-hybrid/kaesekrainer.js":JM,"../items-hybrid/kartoffel.js":n1,"../items-hybrid/krapfen.js":a1,"../items-hybrid/kronleuchter.js":u1,"../items-hybrid/leberkaessemmel.js":p1,"../items-hybrid/macbook.js":_1,"../items-hybrid/mateflasche.js":M1,"../items-hybrid/mozzarella.js":E1,"../items-hybrid/paprika.js":P1,"../items-hybrid/pommes.js":D1,"../items-hybrid/punschkrapferl.js":O1,"../items-hybrid/rabatt.js":k1,"../items-hybrid/riesenpizza.js":W1,"../items-hybrid/sachertorte.js":Y1,"../items-hybrid/scanner.js":K1,"../items-hybrid/schnitzel.js":nb,"../items-hybrid/schokoerdbeere.js":ab,"../items-hybrid/sektglas.js":fb,"../items-hybrid/semmel.js":mb,"../items-hybrid/spritzer.js":yb,"../items-hybrid/tomate.js":Sb,"../items-hybrid/wecker.js":Tb,"../items-hybrid/wrap.js":Cb,"../items-hybrid/zitrone.js":Ub}),$n={};for(const n of Object.values(Bb))n&&n.type&&typeof n.skin=="function"&&($n[n.type]=n);Object.keys(fi).sort();Object.keys($n).filter(n=>fi[n]).sort();function Hb(n){return{type:n,label:n,kind:"food",radius:1,ellipsoid:[1,1,1],cap:{fill:$t.cream,rim:$t.goldDeep,pattern:"plain"},burst:"crumbs",burstColor:$t.gold,points:1,placeholder:!0}}const Su={};function Gb(n,t=vs){if(!fi[n])return Hb(n);const e=fi[n].meta;return t!=="hybrid"||!$n[n]||!$n[n].cap?e:Su[n]||(Su[n]={...e,cap:{...e.cap,...$n[n].cap}})}const Yf=(()=>{try{return new URLSearchParams(location.search).get("compact")==="0"}catch{return!1}})(),wu=new Map;function Vb(n,t){const e=n+"|"+t;let i=wu.get(e);if(i)return i;if(fi[n]?i=fi[n].build():(i=new Pt,i.add(st(new L(new er(1,2),lt($t.gold))))),t==="hybrid"&&$n[n])try{$n[n].skin(i)}catch(s){console.warn(`hybrid skin ${n}: ${s.message}`)}if(!Yf)try{qf(i)}catch(s){console.warn(`compact ${n}: ${s.message}`)}return wu.set(e,i),i}function Wb(n,t=vs){const e=Vb(n,t).clone(!0);return e.userData.type=n,e.userData.meta=Gb(n,t),e}const Eu=new Map;function Zf(n,t=vs){const e=fi[n];return!e||typeof e.buildSlice!="function"?null:()=>{const i=n+"|"+t;let s=Eu.get(i);if(!s){s=e.buildSlice();const o=t==="hybrid"&&$n[n]&&$n[n].skinSlice;if(o)try{o(s)}catch(a){console.warn(`hybrid slice ${n}: ${a.message}`)}if(!Yf)try{qf(s)}catch(a){console.warn(`compact slice ${n}: ${a.message}`)}Eu.set(i,s)}const r=s.clone(!0);return r.userData.shared=!0,r}}const Xb=10,Sl=new Map;function Ks(n){const t=Sl.get(n),e=t&&t.pop()||Wb(n);return e.visible=!0,e}function Ii(n){if(!n)return;n.removeFromParent();for(let i=n.children.length-1;i>=0;i--){const s=n.children[i];s.userData.engineExtra&&(n.remove(s),s.userData.engineExtra==="crack"&&s.geometry&&s.geometry.dispose())}n.position.set(0,0,0),n.quaternion.identity(),n.scale.setScalar(1);const t=n.userData.type;if(!t)return;let e=Sl.get(t);e||Sl.set(t,e=[]),e.length<Xb&&!e.includes(n)&&e.push(n)}function jb(n,t=2){const e=[];for(let i=0;i<t;i++)e.push(Ks(n));for(const i of e)Ii(i)}const xn=256,Tu=.95,Au=new Map,ya=new Map,$b=new Fe(1,48),Zr=document.createElement("canvas").getContext("2d");function Ru(n,t){Zr.fillStyle="#000";try{Zr.fillStyle=n||t}catch{Zr.fillStyle=t}const e=Zr.fillStyle;return e[0]==="#"?e:t}function Pu(n){const t=parseInt(n.slice(1),16);return[t>>16&255,t>>8&255,t&255]}function ke(n,t,e){const i=Pu(n),s=Pu(t);return"#"+i.map((o,a)=>Math.round(o+(s[a]-o)*e)).map(o=>o.toString(16).padStart(2,"0")).join("")}function qb(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}const wl={meat(n,t,e,i,s,r){n.lineCap="round";for(let o=0;o<10;o++){const a=t-e+(o+.5)*(2*e/10);n.strokeStyle=o%3===0?ke(i,"#ffffff",.5):ke(i,s,.42),n.globalAlpha=.75,n.lineWidth=2+r()*3.5,n.beginPath(),n.moveTo(t-e,a+(r()-.5)*10),n.bezierCurveTo(t-e/3,a-14*r(),t+e/3,a+14*r(),t+e,a+(r()-.5)*10),n.stroke()}n.globalAlpha=.45,n.fillStyle="#ffffff",n.beginPath(),n.ellipse(t-e*.32,t-e*.38,e*.34,e*.11,-.55,0,Math.PI*2),n.fill()},citrus(n,t,e,i,s,r){n.fillStyle=ke(i,"#ffffff",.78),n.fillRect(0,0,xn,xn);const o=10,a=.07;for(let c=0;c<o;c++){const l=c/o*Math.PI*2+a,f=(c+1)/o*Math.PI*2-a;n.fillStyle=c%2?i:ke(i,s,.18),n.beginPath(),n.moveTo(t+Math.cos((l+f)/2)*e*.16,t+Math.sin((l+f)/2)*e*.16),n.arc(t,t,e*.9,l,f),n.closePath(),n.fill();const h=(l+f)/2;n.fillStyle="rgba(255,255,255,0.7)",n.beginPath(),n.ellipse(t+Math.cos(h)*e*.62,t+Math.sin(h)*e*.62,e*.09,e*.035,h,0,Math.PI*2),n.fill()}n.fillStyle=ke(i,"#ffffff",.85),n.beginPath(),n.arc(t,t,e*.13,0,Math.PI*2),n.fill()},crumb(n,t,e,i,s,r){for(let o=0;o<46;o++){const a=r()*Math.PI*2,c=Math.sqrt(r())*e;n.fillStyle=ke(i,s,.35+r()*.2),n.globalAlpha=.85,n.beginPath(),n.ellipse(t+Math.cos(a)*c,t+Math.sin(a)*c,2+r()*6,1.5+r()*4,r()*3,0,Math.PI*2),n.fill()}for(let o=0;o<70;o++){const a=r()*Math.PI*2,c=Math.sqrt(r())*e;n.fillStyle=r()<.5?ke(s,pn,.25):"#ffffff",n.globalAlpha=.7,n.beginPath(),n.arc(t+Math.cos(a)*c,t+Math.sin(a)*c,1+r()*1.8,0,Math.PI*2),n.fill()}},liquid(n,t,e,i,s,r){n.fillStyle=ke(i,pn,.12),n.beginPath(),n.arc(t+e*.12,t+e*.12,e*.95,0,Math.PI*2),n.fill(),n.fillStyle=i,n.beginPath(),n.arc(t-e*.05,t-e*.05,e*.82,0,Math.PI*2),n.fill(),n.globalAlpha=.6,n.fillStyle="#ffffff",n.beginPath(),n.ellipse(t-e*.3,t-e*.36,e*.42,e*.14,-.7,0,Math.PI*2),n.fill(),n.globalAlpha=.8,n.strokeStyle="#ffffff",n.lineWidth=2.5;for(let o=0;o<6;o++){const a=r()*Math.PI*2,c=.25*e+r()*.55*e;n.beginPath(),n.arc(t+Math.cos(a)*c,t+Math.sin(a)*c,3+r()*5,0,Math.PI*2),n.stroke()}},cream(n,t,e,i,s){const r=(o,a,c)=>{n.strokeStyle=o,n.lineWidth=a,n.lineCap="round",n.beginPath();for(let l=0;l<=Math.PI*4.2;l+=.08){const f=e*.88*(1-l/(Math.PI*4.6)),h=t+c+Math.cos(l)*f,d=t+c+Math.sin(l)*f;l===0?n.moveTo(h,d):n.lineTo(h,d)}n.stroke()};r(ke(i,s,.45),5,3),r(ke(i,"#ffffff",.65),7,0)},seeds(n,t,e,i,s,r){n.fillStyle=ke(i,"#ffffff",.38),n.beginPath(),n.arc(t,t,e*.36,0,Math.PI*2),n.fill();const o=9,a=ke(s,pn,.55);for(let c=0;c<o;c++){const l=c/o*Math.PI*2+r()*.2,f=t+Math.cos(l)*e*.56,h=t+Math.sin(l)*e*.56;n.fillStyle=a,n.beginPath(),n.ellipse(f,h,e*.1,e*.055,l,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.75)",n.beginPath(),n.arc(f-Math.cos(l)*2-2,h-Math.sin(l)*2-2,2.2,0,Math.PI*2),n.fill()}},layers(n,t,e,i,s){const r=[i,ke(i,s,.7),ke(i,pn,.3),ke(i,s,.7)],o=7,a=2*e/o;for(let c=0;c<o;c++)n.fillStyle=r[c%r.length],n.fillRect(0,t-e+c*a,xn,a+1),n.fillStyle="rgba(23,18,14,0.55)",n.fillRect(0,t-e+c*a-1.5,xn,3)},plain(n,t,e,i,s){n.fillStyle=ke(i,s,.3);const r=14;for(let o=0;o<xn;o+=r)for(let a=o/r%2*r*.5;a<xn;a+=r){const c=Math.hypot(a-t,o-t)/e;n.beginPath(),n.arc(a,o,1+3.5*c*c,0,Math.PI*2),n.fill()}n.globalAlpha=.45,n.fillStyle="#ffffff",n.beginPath(),n.ellipse(t-e*.3,t-e*.35,e*.3,e*.1,-.6,0,Math.PI*2),n.fill()}};function Yb(n,t,e,i){const s=xn/2,r=xn/2,o=r*.7,a=Re(qb(t+e+i));n.clearRect(0,0,xn,xn),n.fillStyle=pn,n.beginPath(),n.arc(s,s,r,0,Math.PI*2),n.fill(),n.fillStyle=i,n.beginPath(),n.arc(s,s,r*.9,0,Math.PI*2),n.fill(),n.fillStyle=ke(i,"#ffffff",.35),n.beginPath(),n.arc(s,s,r*.86,Math.PI*.95,Math.PI*1.55),n.arc(s,s,r*.78,Math.PI*1.55,Math.PI*.95,!0),n.fill(),n.fillStyle=e,n.beginPath(),n.arc(s,s,o,0,Math.PI*2),n.fill(),n.save(),n.beginPath(),n.arc(s,s,o,0,Math.PI*2),n.clip(),(wl[t]||wl.plain)(n,s,o,e,i,a),n.restore(),n.globalAlpha=1,n.strokeStyle=pn,n.lineWidth=3,n.beginPath(),n.arc(s,s,o,0,Math.PI*2),n.stroke()}function Jf(n={}){const t=wl[n.pattern]?n.pattern:"plain",e=Ru(n.fill,"#fbe9c6"),i=Ru(n.rim,"#e08a12"),s=`${t}|${e}|${i}|${n.image||""}|${n.image&&n.tint||""}`;let r=ya.get(s);if(r)return r;if(n.image){const a=Wf(n.image,{disc:!0}),c=Jf({...n,image:null});return r=new mn({map:c.map,toneMapped:!1}),aM(a,l=>{r.map=l.tex,n.tint&&r.color.set(n.tint),r.needsUpdate=!0}),ya.set(s,r),r}let o=Au.get(s);if(!o){const a=document.createElement("canvas");a.width=a.height=xn,Yb(a.getContext("2d"),t,e,i),o=new Mo(a),o.colorSpace=Ie,o.anisotropy=4,Au.set(s,o)}return r=new mn({map:o,toneMapped:!1}),ya.set(s,r),r}const Jr=new C;function Zb(n,t){const e=[1/(n[0]*n[0]),1/(n[1]*n[1]),1/(n[2]*n[2])];Jr.set(1,0,0),Math.abs(t.x)>.9&&Jr.set(0,1,0);const i=Jr.clone().addScaledVector(t,-t.dot(Jr)).normalize(),s=new C().crossVectors(t,i),r=i.x*i.x*e[0]+i.y*i.y*e[1]+i.z*i.z*e[2],o=s.x*s.x*e[0]+s.y*s.y*e[1]+s.z*s.z*e[2],a=i.x*s.x*e[0]+i.y*s.y*e[1]+i.z*s.z*e[2],c=(r+o)/2,l=Math.sqrt(((r-o)/2)**2+a*a),f=c+l,h=Math.max(1e-9,c-l);let d,u;Math.abs(a)>1e-9?(d=f-o,u=a):r>=o?(d=1,u=0):(d=0,u=1);const g=Math.hypot(d,u);d/=g,u/=g;const _=i.clone().multiplyScalar(d).addScaledVector(s,u),m=i.clone().multiplyScalar(-u).addScaledVector(s,d);return{r1:1/Math.sqrt(f),r2:1/Math.sqrt(h),e1:_,e2:m}}const Cu=new _e,Kr=new C,Jb=new C;function Kb(n,t){const e=Array.isArray(n.ellipsoid)&&n.ellipsoid.length===3?n.ellipsoid:[1,1,1],i=t.normal,s=Zb(e,i);Kr.copy(i).negate(),Jb.crossVectors(s.e1,s.e2).dot(Kr)<0&&s.e2.negate();const r=new L($b,Jf(n.cap));return Cu.makeBasis(s.e1,s.e2,Kr),r.quaternion.setFromRotationMatrix(Cu),r.scale.set(s.r1*Tu,s.r2*Tu,1),r.position.copy(i).multiplyScalar(-t.constant).addScaledVector(Kr,.004),r.userData.engineExtra="cap",r.userData.noOutline=!0,r}const Qb=new _e,El=new Map;function tS(n,t){const e=El.get(n),i=e&&e.pop()||nv(n,t);return i.clippingPlanes=t,i.userData.clipSource=n,i}function eS(n){const t=n.userData.clipSource;if(n.clippingPlanes=null,!t){n.dispose();return}let e=El.get(t);e||El.set(t,e=[]),e.length<12?e.push(n):n.dispose()}function nS(n,t){const e=new Map,i=s=>{if(!s)return s;let r=e.get(s);return r||(r=tS(s,t),e.set(s,r)),r};return n.traverse(s=>{if(s.isSprite){s.visible&&(s.visible=!1,s.userData.hiddenByCut=!0);return}!s.material||s.userData.engineExtra||s.userData.origMat||(s.userData.origMat=s.material,s.material=Array.isArray(s.material)?s.material.map(i):i(s.material))}),[...e.values()]}function iS(n,t){n.traverse(e=>{e.userData.origMat&&(e.material=e.userData.origMat,delete e.userData.origMat),e.userData.hiddenByCut&&(e.visible=!0,delete e.userData.hiddenByCut)});for(const e of t)eS(e)}function Iu(n){let t=null;try{t=n.clone(!0)}catch{t=null}return t||(t=Ks(n.userData.type),t.position.copy(n.position),t.quaternion.copy(n.quaternion),t.scale.copy(n.scale)),t}function Kf(n,t,e,i){n.updateMatrixWorld(!0);const s=e.map(o=>o.clone().applyMatrix4(n.matrixWorld)),r=nS(n,s);return i&&n.add(Kb(t,e[0])),{obj:n,meta:t,type:n.userData.type,planes:s,local:e,mats:r,vel:new C,wAxis:new C(0,0,1),wRate:0}}function Qf(n,t,e){n.updateMatrixWorld(!0);const s=new En().setFromNormalAndCoplanarPoint(e,n.position).applyMatrix4(Qb.copy(n.matrixWorld).invert());return Kf(n,t,[s],!0)}function sS(n,t,e,i){const s=t.ellipsoid||[1,1,1];let r=0;for(let u=1;u<3;u++)s[u]<s[r]&&(r=u);const o=[new C(1,0,0),new C(0,1,0),new C(0,0,1)],a=o[(r+1)%3],c=o[(r+2)%3],l=a.clone().multiplyScalar(-Math.sin(e)).addScaledVector(c,Math.cos(e)),f=a.clone().multiplyScalar(Math.sin(i)).addScaledVector(c,-Math.cos(i)),h=Kf(n,t,[new En(l,0),new En(f,0)],!1),d=(e+i)/2;return h.outLocal=a.clone().multiplyScalar(Math.cos(d)).addScaledVector(c,Math.sin(d)),h}function rS(n){const t=n.obj.matrixWorld;for(let e=0;e<n.planes.length;e++)n.planes[e].copy(n.local[e]).applyMatrix4(t)}function Tl(n){if(n.built){if(n.obj.removeFromParent(),n.obj.userData.shared)return;n.obj.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>e.dispose())});return}iS(n.obj,n.mats),n.mats.length=0,Ii(n.obj)}let ii=Math.random;const Rt={seed(n){ii=n==null||!Number.isFinite(+n)?Math.random:Re(+n)},next(){return ii()},f(n=0,t=1){return n+(t-n)*ii()},i(n,t){return Math.min(t,Math.floor(n+(t-n+1)*ii()))},pick(n){return n[Math.floor(ii()*n.length)%n.length]},sign(){return ii()<.5?-1:1},chance(n){return ii()<n},weighted(n){let t=0;for(const i in n)t+=Math.max(0,n[i]);let e=ii()*t;for(const i in n)if(e-=Math.max(0,n[i]),e<=0)return i;return Object.keys(n)[0]}};function go(n,t,e,i,s,r){const o=s-e,a=r-i,c=o*o+a*a;let l=c>1e-9?((n-e)*o+(t-i)*a)/c:0;l=l<0?0:l>1?1:l;const f=e+l*o-n,h=i+l*a-t;return Math.sqrt(f*f+h*h)}const fn=(n,t,e)=>n<t?t:n>e?e:n,th=22,oS=3.5,aS=1.2,Du=[4.2,6.2],lS=.32,Lu=new zi,Uu=new Dn,Nu=new C,Ds=new C,xa=new C;function Ma(n,t,e){e&&(Lu.setFromAxisAngle(t,e),n.quaternion.premultiply(Lu))}function ba(n){return n.set(Rt.f(-1,1)*.75,Rt.f(-1,1)*.75,Rt.f(-1,1)),n.lengthSq()<1e-4&&n.set(0,0,1),n.normalize()}function cS(n,t){const e=[],i=[],s=[],r={items:e,pieces:i,pairs:s,gravity:th,onFall:null};function o(v,y,x,T,M,E,R={}){const S=Ks(v),b=S.userData.meta||{},D=y==="boss"&&b.placeholder?2.6:1;S.scale.setScalar(D),S.position.set(x,T,R.z??(y==="boss"?1.5:Rt.f(.2,2.6))),Uu.set(Rt.f(-.45,.45),Rt.f(-.6,.6),Rt.f(-Math.PI,Math.PI)),S.quaternion.setFromEuler(Uu),n.add(S);const O={obj:S,type:v,meta:b,role:y,scale:D,r:(b.radius||1)*D,vel:new C(M,E,0),wAxis:ba(new C),wRate:Rt.f(1.3,2.9)*Rt.sign(),alive:!0,pair:null,waltz:null,update:null,noStrike:!1,age:0};return e.push(O),O}function a(v){const y=v.pair;if(y&&(v.pair=null,y.m=y.m.filter(x=>x!==v),y.m.length===1&&(y.m[0].pair=null),y.m.length<=1)){const x=s.indexOf(y);x>=0&&s.splice(x,1)}}function c(v){const y=e.indexOf(v);y>=0&&e.splice(y,1),a(v),v.alive=!1}function l(v,y,x,T,M,E,R,S){const b=o(v,"food",x,T,M,E),D=o(y,"food",x,T,M,E),O={c:new C(x,T,1.3),v:new C(M,E,0),ang:Rt.f(0,Math.PI*2),R,omega:S,m:[b,D],id:Math.random()};return b.pair=D.pair=O,b.waltz=D.waltz=O,O.cuts=[],s.push(O),f(O),O}function f(v){for(let y=0;y<v.m.length;y++){const x=v.m[y],T=v.ang+y*Math.PI;x.obj.position.set(v.c.x+Math.cos(T)*v.R,v.c.y+Math.sin(T)*v.R,1+y),x.vel.set(v.v.x-Math.sin(T)*v.R*v.omega,v.v.y+Math.cos(T)*v.R*v.omega,0)}}function h(v){const y=r.gravity,x=-t.h/2;for(const T of s)T.v.y-=y*v,T.c.addScaledVector(T.v,v),T.ang+=T.omega*v,f(T);for(let T=e.length-1;T>=0;T--){const M=e[T],E=M.obj;if(M.age+=v,M.update){M.update(M,v);continue}if(M.pair||(M.vel.y-=y*v,E.position.x+=M.vel.x*v,E.position.y+=M.vel.y*v),Ma(E,M.wAxis,M.wRate*v),(M.pair?M.pair.v.y:M.vel.y)<0&&E.position.y<x-M.r-.4){const S=E.position.x;c(M),Ii(E),r.onFall&&r.onFall(M,S)}}for(let T=i.length-1;T>=0;T--){const M=i[T],E=M.obj;M.vel.y-=y*v,E.position.addScaledVector(M.vel,v),Ma(E,M.wAxis,M.wRate*v),(E.position.y<x-4.5||Math.abs(E.position.x)>t.w/2+6)&&(i.splice(T,1),Tl(M))}}function d(v,y,x){c(v);const T=Math.hypot(y,x)||1;Ds.set(y/T,x/T,0),xa.set(-Ds.y,Ds.x,0);const M=v.obj,E=Iu(M);n.add(E);const R=[];for(const[S,b]of[[M,1],[E,-1]]){const D=Qf(S,v.meta,Nu.copy(xa).multiplyScalar(b));D.vel.copy(v.vel).addScaledVector(xa,b*oS),D.vel.y+=aS,D.vel.z=0;const O=-b*Rt.f(Du[0],Du[1]);D.wAxis.copy(Ds).multiplyScalar(O).addScaledVector(v.wAxis,v.wRate*.25).add(Nu.set(0,0,Rt.f(-1,1)*1.2)),D.wRate=D.wAxis.length(),D.wAxis.normalize(),Ma(S,Ds,-b*lS),i.push(D),R.push(D)}return R}function u(v,y=8,x=null){if(x)try{return g(v,y,x)}catch{}c(v);const T=[v.obj];for(let E=1;E<y;E++){const R=Iu(v.obj);n.add(R),T.push(R)}const M=[];for(let E=0;E<y;E++){const R=E/y*Math.PI*2,S=(E+1)/y*Math.PI*2,b=sS(T[E],v.meta,R,S),D=b.outLocal.clone().applyQuaternion(T[E].quaternion);D.z=0,D.normalize(),b.vel.copy(D).multiplyScalar(Rt.f(5,8.5)),b.vel.y+=Rt.f(4,7),ba(b.wAxis),b.wRate=Rt.f(3,6)*Rt.sign(),i.push(b),M.push(b)}return M}function g(v,y,x){const T=[];for(let H=0;H<y;H++)T.push(x());c(v);const M=v.obj.position.clone(),E=v.obj.quaternion.clone(),R=v.obj.scale.x,S=v.meta&&v.meta.ellipsoid||[3,3,.3];Ii(v.obj);const b=[],D=new zi,O=new C(0,0,1);for(let H=0;H<y;H++){const W=(H+.5)/y*Math.PI*2,I=T[H];I.scale.setScalar(R),I.quaternion.copy(E).multiply(D.setFromAxisAngle(O,W));const N=new C(Math.cos(W),Math.sin(W),0).applyQuaternion(E);I.position.copy(M).addScaledVector(N,S[0]*.5*R),n.add(I),N.z=0,N.normalize();const k={obj:I,meta:v.meta,type:v.type+":slice",planes:[],local:[],mats:[],built:!0,vel:N.multiplyScalar(Rt.f(5,8.5)),wAxis:ba(new C),wRate:Rt.f(3,6)*Rt.sign()};k.vel.y+=Rt.f(4,7),i.push(k),b.push(k)}return b}function _(){for(const v of i)rS(v)}function m(){for(const v of e.splice(0))v.alive=!1,Ii(v.obj);for(const v of i.splice(0))Tl(v);s.length=0}function p(v){let y=0;for(const x of e)x.role===v&&y++;return y}return Object.assign(r,{spawn:o,spawnWaltz:l,step:h,cut:d,shatter:u,remove:c,syncPlanes:_,clear:m,count:p,release:Ii}),r}const _o={rabatt:{type:"rabatt",label:"DOPPELT!",word:"DOPPELTE PUNKTE!",seconds:6},espresso:{type:"espresso",label:"ZEITLUPE!",word:"ESPRESSO!",seconds:5},happyhour:{type:"happyhour",label:"HAPPY HOUR!",word:"HAPPY HOUR!",seconds:5},feuerwerk:{type:"feuerwerk",label:"FEUERWERK!",word:"FEUERWERK!",seconds:0}},uS=["ZACK!","SCHNITT!","MAHLZEIT!","WUSCH!","KNUSPER!"],Ou=[{min:0,name:"Ersti"},{min:60,name:"STEOP-Überlebende:r"},{min:140,name:"Im CBK gefangen"},{min:230,name:"SBWL-Held:in"},{min:320,name:"Mensa-Legende"},{min:400,name:"Sponsion!"}];function Sa(n){let t=Ou[0].name;for(const e of Ou)n>=e.min&&(t=e.name);return t}const fS={id:"mensa",number:1,title:"STEOP",place:"Mensa",tagline:"Mittwoch ist Schnitzeltag",foods:["schnitzel","zitrone","semmel","kartoffel"],hazards:["pausenuhr"],power:null,goal:20,spawn:{gap:[1.35,1.9],weights:{single:5,pair:3,fan:1},fanMax:3,peak:[.5,5.5],hazardChance:.16,hazardFromWave:4,maxHazards:1,maxOnScreen:4,pace:1,powerEvery:[12,18]},colors:{top:"#3f86e8",bottom:"#0d3b8c",stripe:"#f5b21a",dot:"#ffffff"},fxTier:1,fxBlade:1,unlockText:"NEU: Doppelte Punkte!",news:[["food","Schnitzel & Co."],["hazard","Pausenuhr"]]},hS={id:"spar",number:2,title:"CBK",place:"SPAR im D2",tagline:"Sparieren",foods:["leberkaessemmel","wrap","energydose","apfel","mateflasche"],hazards:["scanner"],power:"rabatt",goal:28,spawn:{gap:[1.4,1.95],weights:{single:4,pair:3,fan:2},fanMax:4,peak:[.5,5.8],hazardChance:.2,hazardFromWave:3,maxHazards:2,maxOnScreen:5,pace:1.04,powerEvery:[12,18]},colors:{top:"#ff6b5e",bottom:"#b3261c",stripe:"#ffd24a",dot:"#ffffff"},fxTier:2,fxBlade:2,unlockText:"NEU: Espresso-Zeitlupe!",news:[["hazard","Scanner"],["power","-25 % = DOPPELT"]]},dS={id:"bib",number:3,title:"SBWL",place:"Bib-Pause",tagline:"Nur kurz Kaffee",foods:["icedlatte","croissant","brezel","krapfen"],hazards:["macbook"],power:"espresso",goal:34,spawn:{gap:[1.3,1.8],weights:{single:4,pair:3,fan:3},fanMax:4,peak:[.5,5.8],hazardChance:.22,hazardFromWave:3,maxHazards:2,maxOnScreen:5,pace:1.07,powerEvery:[12,18]},colors:{top:"#c08a5a",bottom:"#4a2a17",stripe:"#f5b21a",dot:"#fbe9c6"},fxTier:3,fxBlade:3,unlockText:"NEU: Happy Hour!",news:[["hazard","MacBook"],["power","Espresso = ZEITLUPE"]]},pS={id:"spritzer",number:4,title:"Prüfungswoche",place:"Spritzerstand",tagline:"Nur ein Spritzer",foods:["spritzer","kaesekrainer","pommes","brezel","zitrone"],hazards:["wecker"],power:"happyhour",goal:40,spawn:{gap:[1.2,1.7],weights:{single:3,pair:3,fan:3,stream:2},fanMax:5,peak:[.5,6],hazardChance:.25,hazardFromWave:3,maxHazards:2,maxOnScreen:6,pace:1.1,powerEvery:[12,18]},colors:{top:"#ffb347",bottom:"#d9541e",stripe:"#fff6e0",dot:"#ffffff"},fxTier:4,fxBlade:4,unlockText:"NEU: Riesenpizza-Boss!",news:[["hazard","Wecker"],["power","HAPPY HOUR"]]},mS={id:"pizza",number:5,title:"Gruppenabgabe",place:"Pizzeria",tagline:"Wer macht die Einleitung?",foods:["tomate","mozzarella","champignon","paprika"],hazards:["chili"],power:null,goal:"boss",bossAfter:30,boss:"riesenpizza",bossHits:8,spawn:{gap:[1.1,1.6],weights:{single:3,pair:3,fan:3,stream:2},fanMax:5,peak:[.5,6],hazardChance:.26,hazardFromWave:3,maxHazards:2,maxOnScreen:6,pace:1.12,powerEvery:[12,18]},colors:{top:"#f0553f",bottom:"#2c7a3a",stripe:"#fff6e0",dot:"#ffffff"},fxTier:5,fxBlade:5,unlockText:"NEU: Feuerwerk & Walzer!",news:[["hazard","Chili"],["boss","Riesenpizza: 8 Schnitte"]]},gS={id:"ball",number:6,title:"Sponsion",place:"WU Ball",tagline:"Alles Walzer!",foods:["sachertorte","sektglas","punschkrapferl","schokoerdbeere"],hazards:["kronleuchter"],power:"feuerwerk",goal:46,spawn:{gap:[1,1.5],weights:{single:3,pair:2,fan:3,stream:2,waltz:3},fanMax:5,peak:[.5,6],hazardChance:.28,hazardFromWave:3,maxHazards:2,maxOnScreen:7,pace:1.15,powerEvery:[12,18]},colors:{top:"#3a2a7a",bottom:"#120c2e",stripe:"#f5b21a",dot:"#f5b21a"},fxTier:6,fxBlade:6,unlockText:"NEU: Endlos-Modus!",news:[["hazard","Kronleuchter"],["power","Feuerwerk"]]},vo=[fS,hS,dS,pS,mS,gS],Al=n=>[...new Set(n)],os={id:"endlos",number:7,title:"Prüfungswoche ∞",place:"Campus-Tour",tagline:"Nächste Station: Überraschung",foods:Al(vo.flatMap(n=>n.foods)),hazards:Al(vo.flatMap(n=>n.hazards)),power:null,goal:null,endless:!0,visitBoss:"riesenpizza",tour:{first:"mensa",seconds:30,bossStation:34,specialEvery:3,bossHits:6,bossSeconds:13,bossBonus:30,bonusBase:4,bonusMax:15},spawn:{gap:[1.15,1.6],weights:{single:3,pair:3,fan:3,stream:2,waltz:2},fanMax:5,peak:[.5,6],hazardChance:.26,hazardFromWave:3,maxHazards:2,maxOnScreen:7,pace:1.08,powerEvery:[12,18],ramp:{pace:.0015,paceMax:1.45,gap:.006,gapMin:.55}},colors:{top:"#2f6fd6",bottom:"#17120e",stripe:"#e23b2e",dot:"#f5b21a"},fxTier:6,fxBlade:7,unlockText:"",news:[["food","7 Stationen"],["boss","Riesenpizza-Besuch"],["speed","Immer schneller"]]},Be=[...vo,os];for(const n of Be)n.hazard=n.hazards[0],n.powers=Al(Be.filter(t=>t.number<=n.number&&t.power).map(t=>t.power));os.powers=Object.keys(_o);const _S={mensa:{pair:4,fan:3},spar:{pair:4},bib:{fan:4},spritzer:{stream:4},pizza:{fan:4,stream:3},ball:{waltz:5},endlos:{waltz:2}},Di=Be.map(n=>({id:n.id,number:os.number,endless:!0,station:!0,title:n.title,place:n.endless?"Ganzer Campus":n.place,tagline:n.endless?"Alles gemischt":n.tagline,foods:n.foods,hazards:n.hazards,hazard:n.hazards[0],powers:n.endless||!n.power?Object.keys(_o):[n.power],colors:n.colors,fxBlade:n.fxBlade,fxTier:os.fxTier,spawn:{...os.spawn,weights:{...os.spawn.weights,waltz:0,..._S[n.id]}}})),zu=n=>Di.find(t=>t.id===n)||Di[Di.length-1];function vS(n){return Be[Math.max(1,Math.min(Be.length,n|0))-1]}const yS=vo.length,xS=1.7,MS=12,Fu=1.5;function bS(n,t){const e={level:null,running:!1,mode:"waves",wave:0,timer:0,powerTimer:0,queue:[],frenzy:0,frenzyTick:0,frenzySide:1,bossTick:0,elapsed:0,pace:1,gapMul:1},i=()=>e.level.spawn,s=()=>Math.min(t.w,MS)/2;function r(u){e.pace=u,n.gravity=th*u*u}function o(u,g,_,m,p,v){const y=n.gravity,x=Math.sqrt(2*y*Math.max(.6,p-m)),T=-t.h/2-2,M=(x+Math.sqrt(x*x+2*y*Math.max(0,m-T)))/y;return n.spawn(u,g,_,m,(v-_)/M,x)}function a(u,g){u<=0?g():e.queue.push({t:u,f:g})}function c(u,g,_={}){const m=s()-Fu,p=_.x0??Rt.f(-m,m),v=_.xEnd??fn(p+Rt.f(-2.4,2.4),-m,m),y=i().peak||[.5,6],x=_.peak??Rt.f(y[0],y[1]);return o(u,g,p,-t.h/2-xS,x,v)}function l(u,g,_){const m=s(),p=_*(m+1),v=Rt.f(-6.5,-3.8),y=-_*Rt.f(.2,m-1.2);return o(u,g,p,v,Rt.f(1.5,5),y)}const f=()=>Rt.pick(e.level.foods);function h(){const u=e.level,g=i();return!u.hazards||!u.hazards.length||e.frenzy>0||e.wave<g.hazardFromWave||n.count("hazard")>=g.maxHazards?!1:Rt.chance(g.hazardChance)}function d(){const u=i();e.wave++;const g={...u.weights};e.level.number<4&&delete g.stream;const _=Rt.weighted(g),m=s()-Fu;let p=0;switch(_){case"pair":{c(f(),"food",{x0:Rt.f(-m,-.4)}),a(.12,()=>c(f(),"food",{x0:Rt.f(.4,m)})),p=.2;break}case"fan":{const v=Rt.i(3,u.fanMax||3),y=Rt.f(-.8,.8);for(let x=0;x<v;x++){const T=-m+2*m*(x/(v-1));a(x*.07,()=>c(f(),"food",{x0:y+(x-(v-1)/2)*.35,xEnd:T,peak:Rt.f(2.2,5.6)}))}p=v*.12;break}case"stream":{const v=Rt.sign(),y=Rt.i(4,6);for(let x=0;x<y;x++)a(x*.18,()=>l(f(),"food",v));p=y*.2;break}case"waltz":{const v=Math.max(.3,m-1),y=Rt.f(-v,v),x=Rt.f(-v,v),T=n.gravity,M=-t.h/2-2.2,E=Rt.f(2.2,4.8),R=Math.sqrt(2*T*(E-M)),S=(R+Math.sqrt(R*R+2*T*2))/T;let b=f(),D=f();if(e.level.foods.length>1)for(;D===b;)D=f();n.spawnWaltz(b,D,y,M,(x-y)/S,R,1.15,Rt.sign()*Rt.f(3,4)),p=.6;break}default:c(f(),"food")}return h()&&a(.15+Rt.f(0,.25),()=>c(Rt.pick(e.level.hazards),"hazard")),p}return e.start=u=>{e.level=u,e.running=!0,e.mode="waves",e.wave=0,e.timer=.7,e.powerTimer=Rt.f(u.spawn.powerEvery[0],u.spawn.powerEvery[1]),e.queue.length=0,e.frenzy=0,e.elapsed=0,e.gapMul=1,r(u.spawn.pace)},e.setStation=u=>{e.level=u,e.mode="waves",e.timer=Math.max(e.timer,.7),u.powers&&u.powers.length&&(e.powerTimer=Math.min(e.powerTimer,Rt.f(5,9)))},e.stop=()=>{e.running=!1,e.queue.length=0,e.frenzy=0},e.startFrenzy=u=>{e.frenzy=u,e.frenzyTick=0},e.bossMode=()=>{e.mode="boss",e.bossTick=3.5,e.queue.length=0},e.step=u=>{if(!e.running||!e.level)return;const g=i();e.elapsed+=u,g.ramp&&(r(Math.min(g.ramp.paceMax,g.pace+g.ramp.pace*e.elapsed)),e.gapMul=Math.max(g.ramp.gapMin,1/(1+g.ramp.gap*e.elapsed)));for(let m=e.queue.length-1;m>=0;m--){const p=e.queue[m];p.t-=u,p.t<=0&&(e.queue.splice(m,1),p.f())}if(e.frenzy>0){e.frenzy-=u,e.frenzyTick-=u,e.frenzyTick<=0&&(e.frenzyTick=.16,e.frenzySide=-e.frenzySide,l(f(),"food",e.frenzySide)),e.frenzy<=0&&(e.timer=1);return}if(e.mode==="boss"){if(e.bossTick-=u,e.bossTick<=0){e.bossTick=Rt.f(2.4,3.4);const m=c(f(),"food",{peak:Rt.f(-1,2)});m.noStrike=!0}return}if(e.level.powers.length&&(e.powerTimer-=u,e.powerTimer<=0&&(e.powerTimer=Rt.f(g.powerEvery[0],g.powerEvery[1]),c(Rt.pick(e.level.powers),"power",{peak:Rt.f(2.5,5)}))),e.timer-=u,e.timer>0)return;if(n.count("food")>=g.maxOnScreen){e.timer=.25;return}const _=d();e.timer=(Rt.f(g.gap[0],g.gap[1])+_)*e.gapMul},e}const e2={slice:{files:["slice-1","slice-2","slice-3","slice-4"],gain:.75,jitter:.5},"cut-crispy":{files:["cut-crispy-1","cut-crispy-2","cut-crispy-3"],gain:.7,jitter:.6},"cut-juicy":{files:["cut-juicy-1","cut-juicy-2","cut-juicy-3"],gain:.7,jitter:.6},"cut-soft":{files:["cut-soft-1","cut-soft-2","cut-soft-3"],gain:.7,jitter:.6},"cut-glass":{files:["cut-glass-1","cut-glass-2"],gain:.65,jitter:.5},tap:{files:["tap"],gain:.6,jitter:.3,gap:.05},combo:{files:["combo-2","combo-3","combo-4","combo-5","combo-6"],gain:.8,pick:"n",fixedPitch:!0},miss:{files:["miss-1","miss-2"],gain:.8,jitter:.4},hazard:{files:["hazard"],gain:.9,jitter:.2,gap:.15},power:{files:["power"],gain:.8,jitter:.2},boss:{files:["boss-1","boss-2"],gain:.9,jitter:.3},levelup:{files:["levelup"],gain:.85,fixedPitch:!0},gameover:{files:["gameover"],gain:.85,fixedPitch:!0},"boss-win":{files:["boss-win"],gain:.9,fixedPitch:!0},star:{files:["star"],gain:.7,gap:.1},unlock:{files:["unlock"],gain:.75,fixedPitch:!0},go:{files:["go"],gain:.75,fixedPitch:!0}},n2={menu:{file:"menu",gain:1,loopStart:.025,loopEnd:28.809},play:{file:"play",gain:1,loopStart:.015,loopEnd:38.103},boss:{file:"boss",gain:1,loopStart:.015,loopEnd:34.3}},SS={schnitzel:"crispy",semmel:"crispy",leberkaessemmel:"crispy",croissant:"crispy",brezel:"crispy",pommes:"crispy",wrap:"crispy",riesenpizza:"crispy",zitrone:"juicy",tomate:"juicy",apfel:"juicy",schokoerdbeere:"juicy",paprika:"juicy",champignon:"juicy",sachertorte:"soft",krapfen:"soft",punschkrapferl:"soft",mozzarella:"soft",kartoffel:"soft",kaesekrainer:"soft",sektglas:"glass",spritzer:"glass",mateflasche:"glass",energydose:"glass",icedlatte:"glass"},wS=9,ku=.25,ES=.2,TS=[null,null,"GENÜGEND!","BEFRIEDIGEND!","GUT!","SEHR GUT!",`MIT
AUSZEICHNUNG!`],Bu=n=>Math.pow(2,Math.min(7,Math.max(0,n-1))/12),AS=new mn({color:pn,side:De,toneMapped:!1});function RS({world:n,stage:t,fx:e,audio:i}){const s=bS(n,t),r={level:null,phase:"idle",score:0,strikes:0,cut:0,missed:0,bestCombo:0,clock:0,timeMul:1,boss:null,bossHits:0,onEnd:null,dirty:!0,rabattUntil:0,espressoUntil:0,happyUntil:0,finishAt:0,endAt:0,waitAt:0,station:null,stations:0,stationAt:0,nextStationAt:0,specials:0,happyAt:0,bossAt:0,bossNeed:8,bossVisit:!1,stationPct:-1,onStation:null};let o=[];const a={id:0,active:!1,foods:0,lastFast:-9,sx:0,sy:0,angle:0,dx:1,dy:0};r.swipe=a,r.spawner=s,r.begin=I=>{n.clear(),s.stop(),Object.assign(r,{level:I,phase:"ready",score:0,strikes:0,cut:0,missed:0,bestCombo:0,timeMul:1,boss:null,bossHits:0,rabattUntil:0,espressoUntil:0,happyUntil:0,finishAt:0,endAt:0,dirty:!0,station:null,stations:0,stationAt:0,nextStationAt:0,specials:0,happyAt:0,bossAt:0,bossNeed:I.bossHits||8,bossVisit:!1,stationPct:-1}),o=[],I.endless&&I.tour&&(r.station=zu(I.tour.first),r.stations=1),a.active=!1,a.foods=0},r.go=()=>{r.phase==="ready"&&(r.phase="play",s.start(r.station||r.level),r.dirty=!0,r.station&&(r.stationAt=r.clock,r.nextStationAt=r.clock+r.level.tour.seconds,r.onStation&&r.onStation(r.station,{n:1,bonus:0,special:null,first:!0})))},r.stop=()=>{s.stop(),r.phase="idle"},r.isLive=()=>r.phase==="play"||r.phase==="finishing"||r.phase==="boss-wait"||r.phase==="boss";const c=()=>r.level&&r.level.goal==="boss",l=()=>c()?r.level.bossAfter:r.level.goal,f=()=>r.clock<r.rabattUntil?2:1;function h(I){return r.score+=I*f(),r.dirty=!0,I*f()}function d(I,N,k){!r.isLive()||r.phase==="boss"||(r.strikes++,r.dirty=!0,k==="miss"&&(e.word("X",fn(I,-t.w/2+.8,t.w/2-.8),-t.h/2+1.2,{size:.9,color:$t.red,life:.7}),i.play("miss")),r.strikes>=3&&u())}function u(){r.phase==="lost"||r.phase==="won"||(r.phase="lost",s.stop(),e.flash($t.red,.4,220),e.shake(.6),i.play("gameover"),i.duck(.85,2200),r.endAt=r.clock+.75)}function g(){r.phase==="lost"||r.phase==="won"||(r.phase="won",s.stop(),i.play("levelup"),i.duck(.75,1800),e.sparkleShower&&e.sparkleShower(0,3,1.2),r.endAt=r.clock+.9)}n.onFall=(I,N)=>{I.role!=="food"||I.noStrike||r.phase!=="play"&&r.phase!=="boss-wait"||(r.missed++,d(N,0,"miss"))};function _(I,N,k,z=!1){const J=I.obj.position,rt=J.x,at=J.y,bt=Math.atan2(k,N),Dt=I.meta||{};if(n.cut(I,N,k),I.role==="hazard"){if(z){e.burst(Dt.burst||"sparks",rt,at,Dt.burstColor||$t.red,bt,.8);return}e.hitStop(150),e.flash($t.red,.55,170),e.shake(.9),e.starburst(rt,at,1.4,$t.red),e.burst(Dt.burst||"sparks",rt,at,Dt.burstColor||$t.red,bt,1.2),e.word("AUTSCH!",rt,at+1.3,{size:1.5,color:$t.red,tilt:Rt.f(-.2,.2),life:.9}),i.play("hazard"),d(rt,at,"hazard");return}if(I.role==="power"){m(I.type,rt,at,bt);return}r.cut++,a.foods++,a.sx+=rt,a.sy+=at;const Bt=h(Dt.points||1);if(e.splat(rt,at,Dt.burstColor||$t.gold,.9+(I.r||1)*.2),e.burst(Dt.burst||"crumbs",rt,at,Dt.burstColor||$t.gold,bt,1,z?0:a.foods),!z){e.hitStop(Rt.f(60,90)),e.shake(.16+Math.min(.2,a.foods*.04));const Z=Bu(a.foods);i.play("slice",{pitch:Z,chain:a.foods}),i.play("cut-"+(SS[I.type]||"juicy"),{pitch:Z})}e.word("+"+Bt,rt+.4,at+.9,{size:.65,color:Bt>1?$t.gold:"#ffffff",life:.7}),!z&&a.foods===1&&Rt.chance(ES)&&e.word(Rt.pick(uS),fn(rt,-t.w/2+1.6,t.w/2-1.6),at+1.9,{size:1.15,color:$t.gold,tilt:Rt.f(-.25,.25),life:.8});const Gt=I.waltz;if(Gt&&(Gt.cuts.push(a.id),Gt.cuts.length===2&&Gt.cuts[0]===Gt.cuts[1])){const Z=h(3);e.word("WALZER!",fn(rt,-t.w/2+1.8,t.w/2-1.8),at+2.2,{size:1.4,color:$t.gold,tilt:-.12,life:1}),e.word("+"+Z,rt,at+1.2,{size:.8,color:$t.gold}),e.starburst(rt,at,1.1,$t.gold),i.play("combo",{pitch:1.2})}r.dirty=!0}function m(I,N,k,z){const J=_o[I];i.play("power"),e.hitStop(90),e.flash($t.gold,.35,140),e.starburst(N,k,1.5,$t.gold),e.burst("sparks",N,k,$t.gold,z,1.4),e.shake(.3),e.word(J?J.word:I.toUpperCase()+"!",fn(N,-t.w/2+2.2,t.w/2-2.2),k+1.6,{size:1.3,color:$t.gold,tilt:Rt.f(-.15,.15),life:1.1}),I==="rabatt"?r.rabattUntil=r.clock+J.seconds:I==="espresso"?r.espressoUntil=r.clock+J.seconds:I==="happyhour"?(r.happyUntil=r.clock+J.seconds,r.phase==="play"&&s.startFrenzy(J.seconds)):I==="feuerwerk"&&p(),r.dirty=!0}function p(){e.speedLines(0,1.5),e.flash("#ffffff",.5,200),e.sparkleShower&&e.sparkleShower(0,2,1.5);let I=0;for(const N of n.items.slice()){if(N.role==="boss"||!N.alive)continue;const k=N.obj.position;if(k.y<-t.h/2-.5||Math.abs(k.x)>t.w/2+.5)continue;const z=Rt.f(0,Math.PI*2);N.role==="food"&&I++,e.starburst(k.x,k.y,.9,Rt.pick([$t.gold,$t.red,$t.blueLight,"#ffffff"])),_(N,Math.cos(z),Math.sin(z),!0)}I&&i.play("combo")}function v(){a.id++,a.active=!0,a.foods=0,a.sx=a.sy=0}function y(){if(!a.active)return;a.active=!1;const I=a.foods;if(I>r.bestCombo&&(r.bestCombo=I),I>=2&&r.isLive()){const N=fn(a.sx/I,-t.w/2+1.2,t.w/2-1.2),k=fn(a.sy/I+1.5,-4,5.5),z=TS[Math.min(6,I)];let J=null;if(e.isFallback?(e.word(`${z.replace(`
`," ")} x${I}`,N,k,{size:1.2,color:$t.gold,life:1.1}),I>=4&&e.speedLines(a.angle,1),I>=5&&e.slowMo(.35,500)):J=e.word(z,N,k,{combo:I,life:1.1}),I>=3){const rt=h(I),at=J&&Number.isFinite(J.bottom)?J.bottom-.45:k-1.3;e.word("+"+rt,N,at,{size:1,color:"#ffffff",life:1})}i.play("combo",{pitch:Math.pow(2,Math.min(10,(I-2)*2)/12),n:I}),I>=5&&i.duck(.5,900)}a.foods=0,r.dirty=!0}r.forceCut=(I,N=0)=>{!r.isLive()||!I.alive||I.role==="boss"||(a.active||v(),a.lastFast=r.clock,a.angle=N,_(I,Math.cos(N),Math.sin(N)))},r.down=()=>{},r.up=()=>{y(),r.boss&&(r.boss.inside=!1)},r.segment=(I,N,k,z,J)=>{if(!r.isLive())return 0;const rt=J>=wS;let at=k-I,bt=z-N;const Dt=Math.hypot(at,bt);Dt>1e-5?(at/=Dt,bt/=Dt):(at=a.dx,bt=a.dy),rt&&((!a.active||r.clock-a.lastFast>ku)&&(y(),v()),a.lastFast=r.clock,a.dx=at,a.dy=bt,a.angle=Math.atan2(bt,at));const Bt=r.boss;if(Bt&&Bt.alive&&Bt.ready){const K=Bt.obj.position;go(K.x,K.y,I,N,k,z)<=Bt.r&&!Bt.inside&&rt&&r.clock-Bt.lastHit>.12&&E(Bt,I,N,k,z,at,bt),Bt.inside=Math.hypot(k-K.x,z-K.y)<=Bt.r}if(!rt)return 0;let Gt=0;const Z=n.items;for(let K=Z.length-1;K>=0;K--){const yt=Z[K];if(!yt||yt.role==="boss"||!yt.alive)continue;const wt=yt.obj.position;go(wt.x,wt.y,I,N,k,z)<=yt.r&&(_(yt,at,bt),Gt++)}return Gt};function x(I=!1){const N=I?r.level.visitBoss:r.level.boss,k=n.spawn(N,"boss",0,-t.h/2-4,0,0,{z:1.2});k.startY=-t.h/2-k.r-.5,k.obj.position.y=k.startY,k.inside=!1,k.lastHit=-9,k.wob=0,k.spinZ=0,k.ready=!1,k.leaving=!1,k.sink=0,k.leaveAt=I?r.clock+r.level.tour.bossSeconds:0,k.update=T,r.boss=k,r.bossHits=0,r.bossVisit=I,r.bossNeed=I?r.level.tour.bossHits:r.level.bossHits||8,r.phase="boss",I&&(s.frenzy=0,r.happyUntil=0),s.bossMode(),e.word("RIESENPIZZA!",0,3.5,{size:1.6,color:$t.red,tilt:-.1,life:1.4}),e.speedLines(Math.PI/2,1.2),e.shake(.4),i.play("boss"),i.music("boss",{fade:.8}),r.dirty=!0}function T(I,N){const J=I.obj,rt=Math.min(1,I.age/2.4),at=1-Math.pow(1-rt,3),bt=Math.max(0,Math.min(1.2,t.w/2-I.r-.2));if(I.leaving){I.sink+=26*N,J.position.y-=I.sink*N,I.spinZ+=N*.9,J.rotation.z=I.spinZ;return}rt<1?J.position.y=I.startY+(1-I.startY)*at:(J.position.y=1+Math.sin((I.age-2.4)*1.4)*.35,I.ready=!0),rt>.6&&(I.ready=!0),J.position.x=Math.sin(I.age*.6)*bt*at,I.wob*=Math.exp(-6*N),I.spinZ+=N*.35,J.rotation.set(.38+I.wob*.25*Math.sin(I.age*40),.12*Math.sin(I.age*.8)+I.wob*.15*Math.cos(I.age*33),I.spinZ)}function M(I,N,k,z,J){const rt=I.obj,at=rt.position,bt=(at.x-N)*z+(at.y-k)*J,Dt=N+z*bt,Bt=k+J*bt,Gt=Math.hypot(Dt-at.x,Bt-at.y),Z=Math.sqrt(Math.max(0,I.r*I.r-Gt*Gt)),K=Dt-z*Z,yt=Bt-J*Z,wt=Math.max(.6,Z*2*.75),Tt=.22,Zt=-J,ae=z,U=[],it=7;for(let ft=0;ft<=it;ft++){const Ft=ft/it,j=(ft%2?1:-1)*.08;U.push([K+z*wt*Ft+Zt*(Tt*(1-Ft)+j),yt+J*wt*Ft+ae*(Tt*(1-Ft)+j)])}for(let ft=it;ft>=0;ft--){const Ft=ft/it;U.push([K+z*wt*Ft-Zt*Tt*(1-Ft),yt+J*wt*Ft-ae*Tt*(1-Ft)])}rt.updateMatrixWorld(!0);const et=(I.meta.ellipsoid||[1,1,1])[2]+.03,Q=new C,tt=new pi;U.forEach(([ft,Ft],j)=>{Q.set(ft,Ft,at.z),rt.worldToLocal(Q),j===0?tt.moveTo(Q.x,Q.y):tt.lineTo(Q.x,Q.y)});const gt=new Xl(tt),ct=new L(gt,AS);ct.position.z=et,ct.userData.engineExtra="crack",ct.userData.noOutline=!0,rt.add(ct)}function E(I,N,k,z,J,rt,at){I.lastHit=r.clock,r.bossHits++;const bt=I.obj.position,Dt=fn((N+z)/2,bt.x-I.r,bt.x+I.r),Bt=fn((k+J)/2,bt.y-I.r,bt.y+I.r),Gt=I.meta||{},Z=r.bossHits,K=r.bossNeed;h(2),M(I,N,k,rt,at),I.wob=1,e.hitStop(70),e.shake(.4),e.starburst(Dt,Bt,1.1,$t.gold),e.burst(Gt.burst||"sauce",Dt,Bt,Gt.burstColor||$t.red,Math.atan2(at,rt),1.2),e.splat(Dt,Bt,Gt.burstColor||$t.red,1.2),e.word("x"+Z,fn(bt.x+Rt.f(-1,1),-t.w/2+1,t.w/2-1),bt.y+I.r*.55,{size:1.5,color:"#ffffff",tilt:Rt.f(-.3,.3),life:.75}),i.play("boss",{pitch:Bu(Z),hit:Z}),r.dirty=!0,Z>=K&&S(I)}function R(I){for(let N=I.obj.children.length-1;N>=0;N--){const k=I.obj.children[N];k.userData.engineExtra==="crack"&&(I.obj.remove(k),k.geometry.dispose())}}function S(I){const N=I.obj.position.clone();R(I),n.shatter(I,8,Zf(I.type)),r.boss=null;const k=h(r.bossVisit?r.level.tour.bossBonus:10);e.hitStop(120),e.flash("#ffffff",.7,220),e.shake(1),e.speedLines(0,1.6),e.starburst(N.x,N.y,2.4,$t.gold);for(let z=0;z<5;z++){const J=z/5*Math.PI*2;e.burst(I.meta&&I.meta.burst||"sauce",N.x+Math.cos(J)*1.5,N.y+Math.sin(J)*1.5,I.meta&&I.meta.burstColor||$t.red,J,1.5)}if(e.word("MAHLZEIT!",0,N.y+2.2,{size:2,color:$t.gold,tilt:-.1,life:1.6}),e.word("+"+k,0,N.y+.6,{size:1.1,color:"#ffffff",life:1.2}),e.slowMo(.3,900),i.play("boss-win"),i.duck(.7,1500),r.bossVisit){b();return}r.phase="finishing",r.finishAt=r.clock,r.dirty=!0}function b(){r.boss=null,r.bossVisit=!1,r.phase="play",s.mode="waves",s.timer=Math.max(s.timer,1),i.music("play",{fade:1.2}),r.dirty=!0}function D(I){I.leaving||(I.leaving=!0,I.ready=!1,I.inside=!1,e.speedLines(-Math.PI/2,.8),i.duck(.4,600))}function O(I){const N=r.station;let k=I&&N&&N.id!==I?zu(I):null;if(k)return o=o.filter(z=>z!==k),k;if(!o.length){o=r.stations<=2?Di.filter(z=>z!==N):Di.slice();for(let z=o.length-1;z>0;z--){const J=Math.floor(Rt.next()*(z+1)),rt=o[z];o[z]=o[J],o[J]=rt}if(o[o.length-1]===N){const z=o[0];o[0]=o[o.length-1],o[o.length-1]=z}}if(k=o.pop(),k===N&&o.length){const z=o.pop();o.push(k),k=z}return k}function H(){const I=r.level.tour,N=++r.stations;let k=null;(N-1)%I.specialEvery===0&&(k=r.specials++%2===0?"boss":"happy");const z=O(k==="boss"?"pizza":null);r.station=z,s.setStation(z),r.stationAt=r.clock,r.nextStationAt=r.clock+(k==="boss"?I.bossStation:I.seconds),r.stationPct=-1;const J=h(Math.min(I.bonusMax,I.bonusBase+N));e.flash(z.colors.top,.5,260),e.speedLines(void 0,1.3),e.shake(.3),e.sparkleShower&&e.sparkleShower(0,2.5,1),i.play("levelup",{volume:.8}),i.duck(.55,1300),k==="happy"&&(r.happyAt=r.clock+1.5),k==="boss"&&(r.bossAt=r.clock+1.7),r.dirty=!0,r.onStation&&r.onStation(z,{n:N,bonus:J,special:k,first:!1})}function W(){if(r.phase==="play"){r.happyAt&&r.clock>=r.happyAt&&(r.happyAt=0,m("happyhour",0,2.5,Math.PI/2)),r.bossAt&&r.clock>=r.bossAt&&s.frenzy<=0?(r.bossAt=0,x(!0)):r.clock>=r.nextStationAt&&s.frenzy<=0&&!r.bossAt&&H();const I=Math.floor(fn((r.clock-r.stationAt)/Math.max(1,r.nextStationAt-r.stationAt),0,1)*100);I!==r.stationPct&&(r.stationPct=I,r.dirty=!0)}else if(r.phase==="boss"&&r.bossVisit&&r.boss){const I=r.boss;!I.leaving&&r.clock>=I.leaveAt&&D(I),I.leaving&&I.obj.position.y<-t.h/2-I.r-1&&(R(I),n.remove(I),n.release(I.obj),b())}}return r.step=I=>{r.isLive()&&s.step(I),n.step(I)},r.real=I=>{r.clock+=I,r.timeMul=r.clock<r.espressoUntil?.5:1,a.active&&r.clock-a.lastFast>ku&&y();const N=r.level;if(N){if(r.phase==="play"&&!N.endless&&r.cut>=l()&&(c()?(r.phase="boss-wait",r.waitAt=r.clock,s.stop()):(r.phase="finishing",r.finishAt=r.clock,s.stop()),r.dirty=!0),N.endless&&r.station&&W(),r.phase==="boss-wait"&&(!n.items.some(z=>z.role==="food"||z.role==="hazard")&&r.clock-r.waitAt>.6||r.clock-r.waitAt>3.5)&&(s.running=!0,x()),r.phase==="finishing"&&(!n.items.some(z=>z.role==="food")&&r.clock-r.finishAt>.8||r.clock-r.finishAt>3.5)&&g(),(r.phase==="won"||r.phase==="lost")&&r.endAt&&r.clock>=r.endAt){r.endAt=0;const k=r.phase;r.onEnd&&r.onEnd(k)}(r.clock<r.rabattUntil||r.clock<r.espressoUntil||r.clock<r.happyUntil)&&(r.dirty=!0)}},r.hud=()=>{const I=r.level;let N=r.cut,k=0,z=null;I&&!I.endless?c()&&(r.phase==="boss"||r.phase==="finishing"&&r.bossHits)?(N=r.bossHits,k=I.bossHits||8):(k=l(),N=Math.min(r.cut,k)):I&&r.station&&(r.phase==="boss"&&r.bossVisit?(N=r.bossHits,k=r.bossNeed):z=Math.max(0,r.stationPct)/100);let J=null;const rt=[["rabatt",r.rabattUntil],["espresso",r.espressoUntil],["happyhour",r.happyUntil]];let at=0;for(const[bt,Dt]of rt)Dt>r.clock&&Dt>at&&(at=Dt,J={name:bt,left01:fn((Dt-r.clock)/_o[bt].seconds,0,1)});return{score:r.score,strikes:r.strikes,combo:a.active?a.foods:0,progress:N,goal:k,power:J,fill01:z}},r.stats=()=>{const I=r.cut+r.missed>0?r.cut/(r.cut+r.missed):1;let N=1;r.strikes===0&&I>=.9?N=3:r.strikes<=1&&I>=.7&&(N=2);const k={level:r.level?r.level.number:0,score:r.score,cut:r.cut,bestCombo:r.bestCombo,accuracy01:I,stars:N};return r.level&&r.level.endless&&r.stations&&(k.stations=r.stations),k},r}const PS='button, a, input, select, textarea, label, [data-nocut], [role="button"]';function CS(n,t,e){let i=null;const s={x:0,y:0},r={x:0,y:0,t:0,on:!1};let o=0;function a(u,g,_){r.x=u,r.y=g,r.t=_,r.on=!0,o=0,e.down(u,g)}function c(u,g,_){if(!r.on)return;const m=Math.max(_-r.t,1/250),p=u-r.x,v=g-r.y,y=Math.hypot(p,v);if(y<1e-4)return;const x=y/m;o=o*.25+x*.75,e.segment(r.x,r.y,u,g,Math.max(o,x*.8)),r.x=u,r.y=g,r.t=_}function l(){r.on&&(r.on=!1,e.up())}window.addEventListener("pointerdown",u=>{if(i===null&&!(u.button!==void 0&&u.button>0)&&!(u.target&&u.target.closest&&u.target.closest(PS))){i=u.pointerId,e.gesture&&e.gesture();try{u.target===n&&n.setPointerCapture(u.pointerId)}catch{}t(u.clientX,u.clientY,s),a(s.x,s.y,u.timeStamp/1e3)}},{passive:!0}),window.addEventListener("pointermove",u=>{if(u.pointerId!==i)return;const g=typeof u.getCoalescedEvents=="function"?u.getCoalescedEvents():null;if(g&&g.length)for(const _ of g)t(_.clientX,_.clientY,s),c(s.x,s.y,_.timeStamp/1e3);else t(u.clientX,u.clientY,s),c(s.x,s.y,u.timeStamp/1e3)},{passive:!0});const f=u=>{u.pointerId===i&&(i=null,l())};window.addEventListener("pointerup",f,{passive:!0}),window.addEventListener("pointercancel",f,{passive:!0}),window.addEventListener("blur",()=>{i=null,l()}),n.addEventListener("contextmenu",u=>u.preventDefault());const h=[];let d=0;return{script(u,g,_,m,p=120){h.push({x0:u,y0:g,x1:_,y1:m,dur:Math.max(.016,p/1e3),t:-1})},scripting(){return h.length>0},cancelScripts(){h.length=0,i===null&&l()},update(u){d+=u;let g=u;for(;h.length&&g>0;){const _=h[0];if(_.t<0){if(i!==null)return;_.t=0,a(_.x0,_.y0,d-g)}const m=Math.min(g,_.dur-_.t,1/120);_.t+=m,g-=m;const p=Math.min(1,_.t/_.dur);c(_.x0+(_.x1-_.x0)*p,_.y0+(_.y1-_.y0)*p,d-g),p>=1&&(h.shift(),l())}},get down(){return r.on}}}const IS=30,wa=[.35,-.35,1.1,-1.1,0,1.57,.8,-.8,2.6,-2.6];function DS(n,t,e){let i=.4,s=0;function r(o,a,c,l){for(const f of n.items){if(f.role!=="hazard")continue;const h=f.obj.position,d=h.x+f.vel.x*.08,u=h.y+f.vel.y*.08;if(go(h.x,h.y,o,a,c,l)<f.r+.45||go(d,u,o,a,c,l)<f.r+.45)return!1}return!0}return{update(o,a){if(i-=o,!a||i>0||t.scripting()||t.down)return;const c=e.w/2;let l=null,f=1/0;for(const m of n.items){if(m.role==="hazard"||!m.alive)continue;const p=m.obj.position;if(m.role==="boss"){if(!m.ready)continue;l=m;break}if(p.y<-6.6||p.y>7||Math.abs(p.x)>c-.3)continue;const v=p.y-(m.vel.y<0?4:0);v<f&&(f=v,l=m)}if(!l)return;const h=l.obj.position,d=l.role==="boss"?0:.07,u=h.x+l.vel.x*d,g=h.y+l.vel.y*d,_=2*(l.r+(l.role==="boss"?.9:.7));s++;for(let m=0;m<wa.length;m++){const p=wa[(m+s)%wa.length]+(s%2?Math.PI:0),v=Math.cos(p)*_/2,y=Math.sin(p)*_/2;if(!r(u-v,g-y,u+v,g+y))continue;const x=_/IS*1e3;t.script(u-v,g-y,u+v,g+y,x),i=x/1e3+(l.role==="boss"?.25:.1);return}i=.05}}}const Hs='"Impact","Haettenschweiler","Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed","Roboto Condensed","sans-serif-condensed",sans-serif',LS='"Segoe UI",Roboto,system-ui,sans-serif';function US({scene:n,camera:t}){let e=0,i=0,s=1,r=0,o=0;const a=t.position.clone(),c=40,l=.14,f=[],h=new Float32Array(c*2*3),d=new Me;d.setAttribute("position",new Ae(h,3));const u=[];for(let M=0;M<c-1;M++){const E=M*2;u.push(E,E+1,E+2,E+1,E+3,E+2)}d.setIndex(u),d.setDrawRange(0,0);const g=new mn({color:"#fffbe8",side:De,depthTest:!1,transparent:!0,toneMapped:!1}),_=new L(d,g);_.frustumCulled=!1,_.renderOrder=50,_.position.z=5,n.add(_);function m(M,E){f.push({x:M,y:E,t:o}),f.length>c&&f.shift()}function p(){for(;f.length&&o-f[0].t>l;)f.shift();const M=f.length;if(M<2){d.setDrawRange(0,0);return}for(let E=0;E<M;E++){const R=f[Math.max(0,E-1)],S=f[Math.min(M-1,E+1)];let b=S.x-R.x,D=S.y-R.y;const O=Math.hypot(b,D)||1;b/=O,D/=O;const H=.2*(E/(M-1))*(1-(o-f[E].t)/l*.6);h.set([f[E].x-D*H,f[E].y+b*H,0,f[E].x+D*H,f[E].y-b*H,0],E*6)}d.attributes.position.needsUpdate=!0,d.setDrawRange(0,(M-1)*6)}const v=[],y=new Map;function x(M,E){const R=M+"|"+E;if(y.has(R))return y.get(R);const S=document.createElement("canvas"),b=S.getContext("2d"),D=96;b.font=`900 ${D}px ${Hs}`;const O=Math.ceil(b.measureText(M).width+40);S.width=O,S.height=D+40,b.font=`900 ${D}px ${Hs}`,b.textAlign="center",b.textBaseline="middle",b.lineJoin="round",b.lineWidth=16,b.strokeStyle=$t.ink,b.strokeText(M,O/2,S.height/2),b.fillStyle=E,b.fillText(M,O/2,S.height/2);const H=new Mo(S);H.colorSpace=Ie;const W={t:H,aspect:O/S.height};if(y.size>60){for(const I of y.values())I.t.dispose();y.clear()}return y.set(R,W),W}return{get timeScale(){return e>0?0:i>0?s:1},trail:{down(M,E){f.length=0,m(M,E)},move(M,E){m(M,E)},up(){},setSkin(){}},burst(){},splat(){},starburst(){},speedLines(){},flash(){},setTier(){},word(M,E,R,S={}){const{size:b=1,color:D=$t.gold,tilt:O=0,life:H=.8}=S,{t:W,aspect:I}=x(String(M),D),N=new xo(new tr({map:W,depthTest:!1,transparent:!0,rotation:O})),k=.9*b;N.scale.set(k*I,k,1),N.position.set(E,R,6),N.renderOrder=60,n.add(N),v.push({sp:N,age:0,life:H,h:k,aspect:I})},shake(M){r=Math.min(1,r+M)},hitStop(M){e=Math.max(e,M/1e3)},slowMo(M,E){s=M,i=Math.max(i,E/1e3)},update(M){if(o+=M,e=Math.max(0,e-M),i=Math.max(0,i-M),p(),r>0){r=Math.max(0,r-M*1.8);const E=r*r*.35;t.position.set(a.x+(Math.random()*2-1)*E,a.y+(Math.random()*2-1)*E,a.z)}for(let E=v.length-1;E>=0;E--){const R=v[E];R.age+=M;const S=R.age/R.life,b=S<.15?.6+S/.15*.6:1.2-Math.min(.2,S-.15);R.sp.scale.set(R.h*R.aspect*b,R.h*b,1),R.sp.position.y+=M*.9,R.sp.material.opacity=S>.7?Math.max(0,1-(S-.7)/.3):1,S>=1&&(n.remove(R.sp),R.sp.material.dispose(),v.splice(E,1))}},resize(){},clear(){for(const M of v)n.remove(M.sp),M.sp.material.dispose();v.length=0,f.length=0,d.setDrawRange(0,0),e=0,i=0,r=0}}}function NS(){return{muted:!1,unlock(){},setMuted(n){this.muted=!!n},play(){},music(){},duck(){}}}function OS(n,t){const e=`
  .fbui{position:absolute;inset:0;pointer-events:none;font-family:${LS};color:${$t.ink}}
  .fbui .panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);min-width:240px;max-width:86vw;
    background:${$t.paper};border:4px solid ${$t.ink};border-radius:14px;padding:16px 18px;text-align:center;
    box-shadow:6px 6px 0 ${$t.ink};pointer-events:auto}
  .fbui h1,.fbui h2{font-family:${Hs};font-weight:900;margin:0 0 6px;letter-spacing:.5px}
  .fbui h1{font-size:40px;color:${$t.blue}} .fbui h2{font-size:28px}
  .fbui p{margin:4px 0 10px;font-size:14px}
  .fbui button{font-family:${Hs};font-weight:900;font-size:20px;margin:4px;padding:8px 14px;
    background:${$t.gold};border:3px solid ${$t.ink};border-radius:10px;box-shadow:3px 3px 0 ${$t.ink};cursor:pointer}
  .fbui button.sec{background:${$t.blueLight};color:#fff;font-size:16px}
  .fbui .hud{position:absolute;left:0;right:0;top:0;padding:calc(env(safe-area-inset-top) + 8px) 12px 0;display:flex;
    justify-content:space-between;align-items:flex-start;font-family:${Hs};font-weight:900;font-size:30px;
    color:#fff;-webkit-text-stroke:1.5px ${$t.ink};text-shadow:2px 2px 0 ${$t.ink}}
  .fbui .hud .mid{font-size:16px;text-align:center}
  .fbui .hud button{pointer-events:auto;font-size:16px;padding:2px 10px}`,i=document.createElement("style");i.textContent=e,document.head.appendChild(i);const s=document.createElement("div");s.className="fbui",n.appendChild(s);const r=document.createElement("div");r.className="panel";const o=document.createElement("div");o.className="hud",o.innerHTML='<div class="score">0</div><div class="mid"></div><div><span class="strikes"></span> <button data-a="pause">II</button></div>',s.append(o,r);const a=u=>String(u??"").replace(/[&<>"]/g,g=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[g]);let c=0;function l(u){r.innerHTML=u,r.style.display="block"}function f(){r.style.display="none"}f(),o.style.display="none",s.addEventListener("click",u=>{const g=u.target.closest("button");if(!g)return;const _=g.dataset.a;_==="play"?t.onPlay&&t.onPlay(+g.dataset.i):_==="next"?t.onNext&&t.onNext():_==="retry"?t.onRetry&&t.onRetry():_==="menu"?t.onMenu&&t.onMenu():_==="pause"?t.onPause&&t.onPause():_==="resume"?t.onResume&&t.onResume():_==="share"&&t.onShare&&t.onShare(d._stats)});const h=u=>"★".repeat(u)+"☆".repeat(3-u),d={_stats:null,showMenu(u){o.style.display="none";const g=Math.max(1,u.unlocked|0);let _="";for(let m=0;m<Math.min(7,g);m++)_+=`<button data-a="play" data-i="${m}" class="${m===g-1?"":"sec"}">${m+1}</button>`;l(`<h1>SCHNITZELTAG</h1><p>Mittwoch in der Mensa · Wisch, um zu schneiden!</p>${_}`)},showLevelIntro(u){return o.style.display="none",l(`<h2>LEVEL ${u.number} · ${a(u.title)}</h2><p>${a(u.place)} · „${a(u.tagline)}“</p>`),r.style.pointerEvents="none",clearTimeout(c),new Promise(g=>{c=setTimeout(()=>{f(),r.style.pointerEvents="",g()},1500)})},showHud(u){f(),o.style.display="flex",o.querySelector(".mid").textContent=u?u.title:""},updateHud(u){o.querySelector(".score").textContent=u.score,o.querySelector(".strikes").textContent="✖".repeat(u.strikes)+"○".repeat(Math.max(0,3-u.strikes));const g=u.goal?` ${u.progress}/${u.goal}`:"";o.querySelector(".mid").textContent=(u.power?u.power.name.toUpperCase()+" ":"")+g},showPause(){l('<h2>PAUSE</h2><button data-a="resume">WEITER</button><button class="sec" data-a="menu">MENÜ</button>')},showLevelDone(u){d._stats=u,l(`<h2>GESCHAFFT!</h2><p style="font-size:28px">${h(u.stars)}</p><p>${u.score} Punkte · ${Math.round(u.accuracy01*100)} %</p>
        ${u.unlockedText?`<p><b>NEU: ${a(u.unlockedText)}</b></p>`:""}<button data-a="next">WEITER</button><button class="sec" data-a="retry">NOCHMAL</button>`)},showGameOver(u){d._stats=u,l(`<h2>3 FEHLVERSUCHE</h2><p>${u.score} Punkte</p><button data-a="retry">NOCHMAL</button><button class="sec" data-a="menu">MENÜ</button>`)},showResult(u){d._stats=u,l(`<h1>MAHLZEIT!</h1><p style="font-size:26px"><b>${u.total}</b> Punkte</p><p><b>${a(u.rank)}</b></p>
        <button data-a="next">ENDLOS</button><button class="sec" data-a="share">TEILEN</button><button class="sec" data-a="menu">MENÜ</button>`)},showHowTo(){},hideAll(){f(),o.style.display="none",clearTimeout(c)}};return d}const Hu=["burst","splat","word","starburst","speedLines","flash","shake","hitStop","slowMo","setTier","update","resize","clear"],Gu=["down","move","up","setSkin"],zS=["showMenu","showLevelIntro","showHud","updateHud","showPause","showLevelDone","showGameOver","showResult","showHowTo","hideAll","showStation"],FS=["unlock","setMuted","play","music","duck"];function Gs(n,t,e,i,s){const r=n&&typeof n[t]=="function"?n[t]:null,o=()=>e()&&typeof e()[t]=="function"?e()[t].bind(e()):()=>{};if(!r)return(...c)=>o()(...c);let a=0;return(...c)=>{try{return r.apply(n,c)}catch(l){a++<3&&i(`${s}.${t}: ${l&&l.message}`);return}}}function Yl(n){let t=null;return()=>t||(t=n())}function kS(n,t,e){const i=(c,l)=>c&&l.every(f=>typeof c[f]=="function"),s=n&&i(n,Hu)&&i(n.trail,Gu),r=Yl(()=>US(t));if(!n){const c=r();return c.isFallback=!0,c}s||r();const o=()=>r().trail,a={isFallback:!1};for(const c of Hu)a[c]=Gs(n,c,r,e,"fx");if(typeof n.sparkleShower=="function"&&(a.sparkleShower=Gs(n,"sparkleShower",r,e,"fx")),!s){const c=a.update;a.update=l=>{typeof n.update=="function"&&c(l),r().update(l)}}a.trail={};for(const c of Gu)a.trail[c]=Gs(n.trail,c,o,e,"fx.trail");return Object.defineProperty(a,"timeScale",{get(){let c;try{c=n.timeScale}catch{c=void 0}return typeof c=="number"&&Number.isFinite(c)?Math.max(0,c):r().timeScale}}),a}function BS(n,t,e,i){const s=Yl(()=>OS(t,e));if(!n)return s();const r={};for(const a of zS)r[a]=Gs(n,a,s,i,"ui");const o=r.showLevelIntro;return r.showLevelIntro=a=>Promise.resolve(o(a)),r}function HS(n,t){const e=Yl(NS);if(!n)return e();const i={};for(const s of FS)i[s]=Gs(n,s,e,t,"audio");return Object.defineProperty(i,"muted",{get(){return!!n.muted}}),i}const eh="schnitzeltag.v1",Vu=()=>({unlocked:1,best:{},total:0,muted:!1});function GS(){try{const n=JSON.parse(localStorage.getItem(eh)||"null");return!n||typeof n!="object"?Vu():{unlocked:Math.max(1,Math.min(7,n.unlocked|0||1)),best:n.best&&typeof n.best=="object"?{...n.best}:{},total:+n.total||0,muted:!!n.muted}}catch{return Vu()}}const VS=(()=>{try{const n=new URLSearchParams(location.search);return n.get("auto")==="1"||n.get("freeze")==="1"}catch{return!1}})();function Ea(n){if(!VS)try{localStorage.setItem(eh,JSON.stringify(n))}catch{}}function Ta(n,t){let e=0;for(const i of t)i.endless||(e+=n.best[i.id]||0);return e}const Ls=1/60,hi=document.createElement("button");hi.type="button";hi.id="look";hi.textContent=vs==="hybrid"?"Stil: Hybrid":"Stil: Code";hi.style.cssText='position:fixed;left:10px;top:calc(12px + env(safe-area-inset-top, 0px));z-index:5;display:none;font:900 14px/1 "Impact","Haettenschweiler","Arial Narrow Bold","HelveticaNeue-CondensedBlack","Avenir Next Condensed",sans-serif;letter-spacing:.04em;padding:9px 11px;border:3px solid #17120e;border-radius:10px;background:'+(vs==="hybrid"?"#f5b21a":"#fff6e0")+";color:#17120e;box-shadow:3px 3px 0 #17120e;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent";hi.addEventListener("click",()=>{const n=new URL(location.href);n.searchParams.set("look",vs==="hybrid"?"code":"hybrid"),n.searchParams.delete("level"),location.href=n.toString()});const Rn=new URLSearchParams(location.search);Rn.get("debug")==="1"&&document.body.appendChild(hi);const Rl=Rn.get("auto")==="1",WS=Rn.get("debug")==="1",XS=Rn.get("arcadeTest")==="1"||!(Rl||Rn.get("freeze")==="1");function Wu(n){try{window.parent&&window.parent!==window&&window.parent.postMessage({source:"campus-arcade",v:1,type:"result",game:"schnitzel",...n},"*")}catch{}}const Pl=[],hn=n=>{Pl.length<50&&Pl.push(String(n))};window.addEventListener("error",n=>hn(n.message||String(n.error)));window.addEventListener("unhandledrejection",n=>hn("promise: "+(n.reason&&n.reason.message||n.reason)));window.__game={ready:!1,errors:Pl};const jS=Object.assign({"./fx/index.js":()=>Cl(()=>import("./fx-Bj8DQu8I.js"),[],import.meta.url)}),$S=Object.assign({"./ui/index.js":()=>Cl(()=>import("./ui-BTiM6xpH.js"),__vite__mapDeps([0,1]),import.meta.url)}),qS=Object.assign({"./audio.js":()=>Cl(()=>import("./audio-BXx2wKpw.js"),[],import.meta.url)}),YS=Object.assign({"./ui/ui.css":uh});async function Aa(n,t){const e=Object.values(n)[0];if(!e)return null;try{return await e()}catch(i){return hn(`${t} failed to load: ${i&&i.message}`),null}}function ZS(){const n=Object.values(YS)[0];if(!n||document.querySelector('style[data-vite-dev-id*="ui.css"], link[data-ui-css]'))return;const t=document.createElement("link");t.rel="stylesheet",t.href=n,t.dataset.uiCss="1",document.head.appendChild(t)}async function JS(){Rn.has("seed")&&Rt.seed(+Rn.get("seed"));const n=document.getElementById("game"),t=ov(n),{renderer:e,scene:i,camera:s,stage:r}=t;rM(j=>e.initTexture(j));const o=uv(i,r,j=>e.initTexture(j)),[a,c,l]=await Promise.all([Aa(jS,"fx"),Aa($S,"ui"),Aa(qS,"audio")]);ZS();let f=null;if(a&&typeof a.createFx=="function")try{f=a.createFx({scene:i,camera:s,stage:r})}catch(j){hn("createFx: "+j.message)}const h=kS(f,{scene:i,camera:s},hn),d=HS(l&&(l.audio||l.default),hn),u=GS();d.setMuted(u.muted);const g=cS(i,r),_=RS({world:g,stage:r,fx:h,audio:d});let m="boot",p=1,v=Be[0],y=0,x=0,T=0,M=!1,E=null,R=0,S=0;function b(){y++,m="menu",_.stop(),g.clear(),h.clear(),o.setLevel(Be[Math.min(u.unlocked,Be.length)-1]),u.unlocked>=Be.length&&o.preload(Di),u.total=Ta(u,Be),K.showMenu({...u,best:{...u.best}}),hi.style.display="block",d.music("menu")}const D=new Set;let O=[];function H(j){const A=[j.boss,j.visitBoss].filter(Boolean);O=[...j.foods,...j.hazards,...j.powers,...A].filter(w=>!D.has(w)).map(w=>[w,A.includes(w)])}function W(){const j=O.shift();if(!j)return;const[A,w]=j;if(D.has(A))return;D.add(A);let B=null,X=null,nt=null;try{jb(A,w?1:3),X=Ks(A),i.add(X);const Y=Ks(A);if(i.add(Y),B=Qf(Y,Y.userData.meta,new C(1,0,0)),w){const It=Zf(A);It&&(nt=It(),i.add(nt))}I()}catch(Y){hn(`prewarm ${A}: ${Y.message}`)}B&&Tl(B),X&&Ii(X),nt&&nt.removeFromParent()}function I(){try{e.setScissorTest(!0),e.setScissor(0,0,1,1),i.updateMatrixWorld(),e.render(i,s)}catch{}e.setScissorTest(!1)}function N(j){j=Math.max(1,Math.min(Be.length,j|0||1));const A=++y;p=j,v=vS(j),hi.style.display="none",wt.cancelScripts(),h.clear(),_.begin(v);const w=_.station||v;if(v.endless&&o.preload(Di),o.setLevel(w),h.setTier(v.fxTier),h.trail.setSkin(w.fxBlade||v.fxTier),H(v),f&&typeof f.prewarm=="function")try{f.prewarm(e)}catch(B){hn("fx.prewarm: "+B.message)}S=0,d.music("play"),m="intro",T=x,K.showLevelIntro(v).then(()=>{A===y&&m==="intro"&&k()})}function k(j=!1){if(m==="intro"){if(O.length){if(!j)return;for(;O.length;)W()}!j&&sM()>0&&x-T<6||(m="play",K.showHud(v),d.play("go"),_.go(),_.dirty=!0)}}function z(){m==="play"&&(m="paused",wt.cancelScripts(),_.up(),K.showPause())}function J(){m==="paused"&&(m="play",M=!1,K.showHud(v),_.dirty=!0)}function rt(j){const A=_.stats();A.score>(u.best[v.id]||0)&&(u.best[v.id]=A.score),j&&!v.endless&&(u.unlocked=Math.max(u.unlocked,Math.min(Be.length,p+1))),u.total=Ta(u,Be),Ea(u);const w=v.endless?A.score:u.total;return{...A,level:v.id,unlockedText:j&&v.unlockText?v.unlockText.replace(/^NEU:\s*/,""):"",rank:Sa(u.total),total:w,isLast:j&&p===yS,levelId:v.id}}_.onEnd=j=>{wt.cancelScripts(),E=rt(j==="won"),XS&&(v.endless?Wu({mode:"endless",score:E.score|0}):Wu({mode:"level",level:p,won:j==="won",stars:j==="won"?E.stars|0:0,score:E.score|0})),R=x+2.8,j==="won"?(m="done",K.showLevelDone(E),at(E)):(m="over",K.showGameOver(E)),d.music("menu",{fade:1.5})},_.onStation=(j,A)=>{A.first?o.setLevel(j):o.crossfade(j,.6),h.trail.setSkin(j.fxBlade||v.fxTier),K.showStation?.({...A,id:j.id,place:j.place,tagline:j.tagline,colors:j.colors})};function at(j){const A=y,w=Math.max(1,Math.min(3,j.stars|0||1)),B=(X,nt)=>setTimeout(()=>{A===y&&m==="done"&&d.play(nt)},X*1e3);for(let X=0;X<w;X++)B(.45+X*.28,"star");j.unlockedText&&B(.45+w*.28+.3,"unlock")}function bt(){m="result",u.total=Ta(u,Be),K.showResult({...E||_.stats(),total:u.total,rank:Sa(u.total),isLast:!0}),R=x+4}async function Dt(j){const A=j||E||{},w=A.total??u.total,B=`Schnitzeltag: ${w} Punkte, Rang „${A.rank||Sa(w)}“! Mittwoch ist Schnitzeltag. Mahlzeit!`;let X=!1;try{X=window.top!==window}catch{X=!0}const nt=X?"":location.origin+location.pathname;try{if(navigator.share)return await navigator.share(nt?{title:"Schnitzeltag",text:B,url:nt}:{title:"Schnitzeltag",text:B}),"shared"}catch(Y){if(Y&&Y.name==="AbortError")return"cancelled"}try{return await navigator.clipboard.writeText(nt?B+" "+nt:B),"copied"}catch{return"failed"}}const Bt={onPlay(j){d.unlock();const A=(Number.isFinite(+j)?+j:u.unlocked-1)+1;N(Math.min(A,u.unlocked))},onNext(){m==="done"?E&&E.isLast?bt():N(Math.min(p+1,Be.length)):m==="result"&&N(Be.length)},onRetry(){N(p)},onMenu(){b()},onPause(){z()},onResume(){J()},onShare(j){return Dt(j)},onMute(j){d.setMuted(!!j),u.muted=!!j,Ea(u)},onTap(){d.unlock(),d.play("tap")}},Gt=document.getElementById("ui");let Z=null;if(c&&typeof c.createUI=="function")try{Z=c.createUI(Gt,Bt)}catch(j){hn("createUI: "+j.message)}const K=BS(Z,Gt,Bt,hn);let yt=!1;const wt=CS(n,t.toWorld,{down(j,A){m==="play"&&(h.trail.down(j,A),_.down())},segment(j,A,w,B,X){m==="play"&&(h.trail.move(w,B),_.segment(j,A,w,B,X))},up(){h.trail.up(),_.up(),yt||(yt=!0,d.unlock())}}),Tt=Rl?DS(g,wt,r):null;t.onResize(j=>{o.resize(),h.resize(j)}),o.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&m==="play"&&(z(),M=!0)});function Zt(j){if(x+=j,m!=="paused"){wt.update(j),Tt&&Tt.update(j,m==="play"&&_.isLive()),h.update(j),o.update(j),_.real(j),S+=j*h.timeScale*_.timeMul;let A=0;for(;S>=Ls&&A<8;)_.step(Ls),S-=Ls,A++;A>=8&&(S=0)}m==="intro"&&O.length&&W(),m==="intro"&&x-T>2.8&&k(),m==="play"&&_.dirty&&(_.dirty=!1,K.updateHud(_.hud())),Rl&&R&&x>R&&(R=0,m==="done"?Bt.onNext():m==="over"?Bt.onRetry():m==="result"&&N(Be.length))}let ae=0,U=60;function it(){i.updateMatrixWorld(),g.syncPlanes(),e.render(i,s),ae=e.info.render.triangles}const et=WS?Object.assign(document.createElement("div"),{id:"debug"}):null;et&&document.body.appendChild(et);let Q=0,tt=Rn.get("freeze")==="1",gt=performance.now();function ct(j){const A=Math.max(0,(j-gt)/1e3);gt=j;const w=Math.min(A,.1);A>0&&(U+=(1/Math.max(A,.001)-U)*.08);try{tt||Zt(w),it()}catch(B){hn("loop: "+(B&&B.stack||B))}!tt&&m==="play"&&!document.hidden&&t.adaptQuality(A),et&&j-Q>250&&(Q=j,et.textContent=`${U.toFixed(0)} fps · ${(ae/1e3).toFixed(1)}k tris · ${g.items.length}+${g.pieces.length} obj · ${m}`),requestAnimationFrame(ct)}function ft(){const j=[];for(const A of g.items)j.push({type:A.type,role:A.role,x:+A.obj.position.x.toFixed(2),y:+A.obj.position.y.toFixed(2),cut:!1});for(const A of g.pieces)j.push({type:A.type,role:"piece",x:+A.obj.position.x.toFixed(2),y:+A.obj.position.y.toFixed(2),cut:!0});return{screen:m,level:p,levelId:v.id,phase:_.phase,score:_.score,strikes:_.strikes,cut:_.cut,missed:_.missed,bossHits:_.bossHits,items:j,fps:Math.round(U),tris:ae,fxFallback:!!h.isFallback,station:_.station?_.station.id:null,stations:_.stations,backdrop:o.current,fading:o.fading,pace:+_.spawner.pace.toFixed(3)}}function Ft(j=16){m==="paused"&&M&&J();const A=Math.max(1,Math.round(j/(1e3*Ls)));for(let w=0;w<A;w++)Zt(Ls);return it(),ft()}Object.assign(window.__game,{state:ft,advance:Ft,startLevel(j){return N(j),ft()},swipe(j,A,w,B,X=120){return wt.script(j,A,w,B,X),Ft(X+50)},sliceAll(j=!1){let A=0;for(const w of g.items.slice())w.role==="boss"||w.role==="hazard"&&!j||(_.forceCut(w,Rt.f(-.6,.6)),A++);return _.up(),it(),A},setSeed(j){Rt.seed(j)},freeze(j=!0){return tt=!!j,tt},skipIntro(){return k(!0),ft()},menu(){return b(),ft()},getSave(){return JSON.parse(JSON.stringify(u))},resetSave(){Object.assign(u,{unlocked:1,best:{},total:0}),Ea(u)},world:g,game:_,fx:h,ui:K,audio:d,stage:r,renderer:e,camera:s,input:wt,scene:i,backdrop:o}),Rn.has("level")?N(+Rn.get("level")):b(),it(),window.__game.ready=!0,document.getElementById("boot")?.remove(),requestAnimationFrame(ct)}JS().catch(n=>{hn("boot: "+(n&&n.stack||n));const t=document.getElementById("bootmsg");t&&(t.style.animation="none",t.textContent="Das Spiel konnte hier nicht starten. Bitte die Seite neu laden oder in einem anderen Browser öffnen.")});export{Me as B,Xt as C,KS as D,Pt as G,pn as I,Pi as L,L as M,si as N,Ce as P,ci as S,xe as V,Mo as a,Pn as b,t2 as c,QS as d,ut as e,Ae as f,mn as g,De as h,$t as i,uS as j,_o as k,Ie as l,e2 as m,ui as n,n2 as o,Re as r};
