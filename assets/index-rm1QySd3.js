if((function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})(),Array.prototype.at||Object.defineProperty(Array.prototype,"at",{configurable:!0,writable:!0,value:function(e){if((e=Math.trunc(e)||0)<0&&(e+=this.length),!(e<0||e>=this.length))return this[e]}}),String.prototype.at||Object.defineProperty(String.prototype,"at",{configurable:!0,writable:!0,value:function(e){if((e=Math.trunc(e)||0)<0&&(e+=this.length),!(e<0||e>=this.length))return this.charAt(e)}}),String.prototype.replaceAll||Object.defineProperty(String.prototype,"replaceAll",{configurable:!0,writable:!0,value:function(e,t){return e instanceof RegExp?this.replace(e,t):this.split(String(e)).join(String(t))}}),Object.hasOwn||(Object.hasOwn=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)}),typeof globalThis>`u`)try{window.globalThis=window}catch{}Promise.allSettled||(Promise.allSettled=function(e){return Promise.all(Array.prototype.map.call(e,function(e){return Promise.resolve(e).then(function(e){return{status:`fulfilled`,value:e}},function(e){return{status:`rejected`,reason:e}})}))});var i=[{id:`solar`,name:`Solar Flare`,color:`#ff7d1f`,swatch:`linear-gradient(135deg,#ffc866,#ff7a1a 55%,#b33000)`,metallic:.52,roughness:.27},{id:`ion`,name:`Ion Cyan`,color:`#08c8ea`,swatch:`linear-gradient(135deg,#b4fbff,#08c8ea 55%,#045a80)`,metallic:.66,roughness:.22},{id:`magenta`,name:`Ultra Magenta`,color:`#e61f86`,swatch:`linear-gradient(135deg,#ff9ed2,#e61f86 55%,#6d0944)`,metallic:.62,roughness:.24},{id:`lime`,name:`Acid Lime`,color:`#9fe62b`,swatch:`linear-gradient(135deg,#f0ffa8,#9fe62b 55%,#3d6e00)`,metallic:.55,roughness:.26},{id:`violet`,name:`Night Violet`,color:`#6f3dff`,swatch:`linear-gradient(135deg,#c3a6ff,#6f3dff 55%,#2a0b87)`,metallic:.7,roughness:.22},{id:`titanium`,name:`Liquid Titanium`,color:`#9ea8b4`,swatch:`linear-gradient(135deg,#ffffff,#9ea8b4 55%,#4c5560)`,metallic:.92,roughness:.18},{id:`obsidian`,name:`Obsidian`,color:`#15181f`,swatch:`linear-gradient(135deg,#5d6575,#15181f 55%,#040507)`,metallic:.82,roughness:.2},{id:`rosso`,name:`Rosso Vanta`,color:`#cc1020`,swatch:`linear-gradient(135deg,#ff7a7a,#cc1020 55%,#5b020b)`,metallic:.6,roughness:.24},{id:`pearl`,name:`Pearl White`,color:`#e7eaf0`,swatch:`linear-gradient(135deg,#ffffff,#e7eaf0 55%,#9299a6)`,metallic:.35,roughness:.26}],a=Object.fromEntries(i.map(e=>[e.id,e])),o=[{name:`KAI RIVERA`,tag:`KAI`,paint:`ion`,number:7,skill:1},{name:`MIRA VOSS`,tag:`VOSS`,paint:`magenta`,number:3,skill:.985},{name:`DEX OKORO`,tag:`DEX`,paint:`lime`,number:21,skill:.97},{name:`JUNO SATO`,tag:`JUNO`,paint:`violet`,number:44,skill:.985},{name:`ELIAS KANE`,tag:`KANE`,paint:`pearl`,number:9,skill:.955},{name:`NYX`,tag:`NYX`,paint:`obsidian`,number:0,skill:.965},{name:`ZARA VALE`,tag:`ZARA`,paint:`rosso`,number:11,skill:.95}],s=[{color:`#c9ced6`,metallic:.6,roughness:.3},{color:`#1c6a8f`,metallic:.55,roughness:.32},{color:`#7a2630`,metallic:.55,roughness:.32},{color:`#3d5b45`,metallic:.5,roughness:.35},{color:`#d9d2c3`,metallic:.5,roughness:.34},{color:`#2a2d36`,metallic:.65,roughness:.28}],e,t,n,r,c,l,u,d,f,p=`attached`,m=1e3,h=1001,g=1002,_=1003,v=1004,y=1005,b=1006,x=1007,S=1008,C=1009,w=1010,T=1011,E=1012,D=1013,O=1014,k=1015,A=1016,j=1017,M=1018,ee=1020,N=35902,P=35899,te=1021,F=1022,ne=1023,re=1026,ie=1027,ae=1028,oe=1029,se=1030,ce=1031,le=1033,ue=33776,I=33777,de=33778,fe=33779,pe=35840,me=35841,he=35842,ge=35843,_e=36196,ve=37492,ye=37496,be=37488,xe=37489,Se=37490,Ce=37491,we=37808,Te=37809,Ee=37810,et=37811,tt=37812,nt=37813,rt=37814,it=37815,at=37816,ot=37817,st=37818,ct=37819,L=37820,lt=37821,ut=36492,dt=36494,R=36495,ft=36283,z=36284,B=36285,pt=36286,mt=2300,ht=2301,gt=2302,_t=2303,vt=2400,yt=2401,bt=2402,xt=2500,St=3200,Ct=`srgb`,wt=`srgb-linear`,Tt=`linear`,Et=`srgb`,en=7680,tn=35044,nn=35048,rn=2e3;function an(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var on={};function sn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function cn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=cn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=cn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ln(...e){let t=e.join(` `);t in on||(on[t]=!0,V(...e))}var un={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},fn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pn=1234567,mn=Math.PI/180,hn=180/Math.PI;function gn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(fn[e&255]+fn[e>>8&255]+fn[e>>16&255]+fn[e>>24&255]+`-`+fn[t&255]+fn[t>>8&255]+`-`+fn[t>>16&15|64]+fn[t>>24&255]+`-`+fn[n&63|128]+fn[n>>8&255]+`-`+fn[n>>16&255]+fn[n>>24&255]+fn[r&255]+fn[r>>8&255]+fn[r>>16&255]+fn[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function _n(e,t){return(e%t+t)%t}function vn(e,t,n){return(1-n)*e+n*t}function yn(e){return 2**Math.floor(Math.log2(e))}function bn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function xn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Sn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Cn={DEG2RAD:mn,RAD2DEG:hn,generateUUID:gn,clamp:U,euclideanModulo:_n,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:vn,damp:function(e,t,n,r){return vn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(_n(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(pn=e);let t=pn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*mn},radToDeg:function(e){return e*hn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:yn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Sn,denormalize:xn};u=Symbol.iterator;var W=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[u](){yield this.x,yield this.y}};e=W,e.prototype.isVector2=!0;var wn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};d=Symbol.iterator;var G=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(En.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(En.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tn.copy(this).projectOnVector(e),this.sub(Tn)}reflect(e){return this.sub(Tn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[d](){yield this.x,yield this.y,yield this.z}};t=G,t.prototype.isVector3=!0;var Tn=new G,En=new wn,K=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ln(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(er.makeScale(e,t)),this}rotate(e){return ln(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(er.makeRotation(-e)),this}translate(e,t){return ln(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=K,n.prototype.isMatrix3=!0;var er=new K,tr=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nr=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),q=function(){let e={enabled:!0,workingColorSpace:wt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Tt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[wt]:{primaries:t,whitePoint:r,transfer:Tt,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:t,whitePoint:r,transfer:Et,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),e}();function rr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ir(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ar,or=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=an(`canvas`)),ar.width=e.width,ar.height=e.height;let t=ar.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=an(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=rr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(rr(t[e]/255)*255):t[e]=rr(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},sr=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lr(r[t].image)):e.push(lr(r[t]))}else e=lr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function lr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?or.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var ur=0,dr=new G,fr=class e extends dn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=h,i=h,a=b,o=S,s=ne,c=C,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ur++}),this.uuid=gn(),this.name=``,this.source=new cr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dr).x}get height(){return this.source.getSize(dr).y}get depth(){return this.source.getSize(dr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case m:e.x-=Math.floor(e.x);break;case h:e.x=e.x<0?0:1;break;case g:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case m:e.y-=Math.floor(e.y);break;case h:e.y=e.y<0?0:1;break;case g:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fr.DEFAULT_IMAGE=null,fr.DEFAULT_MAPPING=300,fr.DEFAULT_ANISOTROPY=1,f=Symbol.iterator;var pr=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[f](){yield this.x,yield this.y,yield this.z,yield this.w}};r=pr,r.prototype.isVector4=!0;var mr=class extends dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:b,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pr(0,0,e,t),this.scissorTest=!1,this.viewport=new pr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new fr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:b,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hr=class extends mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_,this.minFilter=_,this.wrapR=h,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_r=class extends fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_,this.minFilter=_,this.wrapR=h,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},J=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),i=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(br,e,xr)}lookAt(e,t,n){let r=this.elements;return wr.subVectors(e,t),wr.lengthSq()===0&&(wr.z=1),wr.normalize(),Sr.crossVectors(n,wr),Sr.lengthSq()===0&&(Math.abs(n.z)===1?wr.x+=1e-4:wr.z+=1e-4,wr.normalize(),Sr.crossVectors(n,wr)),Sr.normalize(),Cr.crossVectors(wr,Sr),r[0]=Sr.x,r[4]=Cr.x,r[8]=wr.x,r[1]=Sr.y,r[5]=Cr.y,r[9]=wr.y,r[2]=Sr.z,r[6]=Cr.z,r[10]=wr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=vr.set(r[0],r[1],r[2]).length(),o=vr.set(r[4],r[5],r[6]).length(),s=vr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),yr.copy(this);let c=1/a,l=1/o,u=1/s;return yr.elements[0]*=c,yr.elements[1]*=c,yr.elements[2]*=c,yr.elements[4]*=l,yr.elements[5]*=l,yr.elements[6]*=l,yr.elements[8]*=u,yr.elements[9]*=u,yr.elements[10]*=u,t.setFromRotationMatrix(yr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=rn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=rn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};c=J,c.prototype.isMatrix4=!0;var vr=new G,yr=new J,br=new G(0,0,0),xr=new G(1,1,1),Sr=new G,Cr=new G,wr=new G,Tr=new J,Er=new wn,ei=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Er.setFromEuler(this),this.setFromQuaternion(Er,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER=`XYZ`;var ti=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ni=0,ri=new G,ii=new wn,ai=new J,oi=new G,si=new G,ci=new G,li=new wn,ui=new G(1,0,0),di=new G(0,1,0),fi=new G(0,0,1),pi={type:`added`},mi={type:`removed`},hi={type:`childadded`,child:null},gi={type:`childremoved`,child:null},_i=!0,vi=!0,yi=class e extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=gn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new ei,r=new wn,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new J},normalMatrix:{value:new K}}),this.matrix=new J,this.matrixWorld=new J,this.matrixAutoUpdate=_i,this.matrixWorldAutoUpdate=vi,this.matrixWorldNeedsUpdate=!1,this.layers=new ti,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(ui,e)}rotateY(e){return this.rotateOnAxis(di,e)}rotateZ(e){return this.rotateOnAxis(fi,e)}translateOnAxis(e,t){return ri.copy(e).applyQuaternion(this.quaternion),this.position.add(ri.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ui,e)}translateY(e){return this.translateOnAxis(di,e)}translateZ(e){return this.translateOnAxis(fi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oi.copy(e):oi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),si.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(si,oi,this.up):ai.lookAt(oi,si,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),ii.setFromRotationMatrix(ai),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,e,ci),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(si,li,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ln(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ln(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_i=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ln(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ln(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),vi=e}};yi.DEFAULT_UP=new G(0,1,0);var bi=class extends yi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},xi={type:`move`},Si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ci={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},wi={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function Ei(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,q.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=q.workingColorSpace){return this.r=e,this.g=t,this.b=n,q.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=q.workingColorSpace){if(e=_n(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ei(i,r,e+1/3),this.g=Ei(i,r,e),this.b=Ei(i,r,e-1/3)}return q.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Ci[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return q.workingToColorSpace(ea.copy(this),e),Math.round(U(ea.r*255,0,255))*65536+Math.round(U(ea.g*255,0,255))*256+Math.round(U(ea.b*255,0,255))}getHexString(e=Ct){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=q.workingColorSpace){q.workingToColorSpace(ea.copy(this),t);let n=ea.r,r=ea.g,i=ea.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=q.workingColorSpace){return q.workingToColorSpace(ea.copy(this),t),e.r=ea.r,e.g=ea.g,e.b=ea.b,e}getStyle(e=Ct){q.workingToColorSpace(ea.copy(this),e);let t=ea.r,n=ea.g,r=ea.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ti),wi.s===0&&(wi.h=Ti.h),Ti.s===0&&(Ti.h=wi.h);let n=vn(wi.h,Ti.h,t),r=vn(wi.s,Ti.s,t),i=vn(wi.l,Ti.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ea=new Y;Y.NAMES=Ci;var ta=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Y(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},na=class extends yi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ra=new G,ia=new G,aa=new G,oa=new G,sa=new G,ca=new G,la=new G,ua=new G,da=new G,fa=new G,pa=new pr,ma=new pr,ha=new pr,ga=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ra.subVectors(e,t),r.cross(ra);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ra.subVectors(r,t),ia.subVectors(n,t),aa.subVectors(e,t);let a=ra.dot(ra),o=ra.dot(ia),s=ra.dot(aa),c=ia.dot(ia),l=ia.dot(aa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,oa)!==null&&oa.x>=0&&oa.y>=0&&oa.x+oa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,oa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,oa.x),s.addScaledVector(a,oa.y),s.addScaledVector(o,oa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return pa.setScalar(0),ma.setScalar(0),ha.setScalar(0),pa.fromBufferAttribute(e,t),ma.fromBufferAttribute(e,n),ha.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pa,i.x),a.addScaledVector(ma,i.y),a.addScaledVector(ha,i.z),a}static isFrontFacing(e,t,n,r){return ra.subVectors(n,t),ia.subVectors(e,t),ra.cross(ia).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ra.subVectors(this.c,this.b),ia.subVectors(this.a,this.b),ra.cross(ia).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;sa.subVectors(r,n),ca.subVectors(i,n),ua.subVectors(e,n);let s=sa.dot(ua),c=ca.dot(ua);if(s<=0&&c<=0)return t.copy(n);da.subVectors(e,r);let l=sa.dot(da),u=ca.dot(da);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(sa,a);fa.subVectors(e,i);let f=sa.dot(fa),p=ca.dot(fa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ca,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return la.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(la,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(sa,a).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_a=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ya.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ya.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ya.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ya):ya.fromBufferAttribute(r,t),ya.applyMatrix4(e.matrixWorld),this.expandByPoint(ya);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ya),ya.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(eo),to.subVectors(this.max,eo),xa.subVectors(e.a,eo),Sa.subVectors(e.b,eo),Ca.subVectors(e.c,eo),!ao(io,xa,Sa,Ca,to)))return!1;wa.subVectors(Sa,xa),Ta.subVectors(Ca,Sa),Ea.subVectors(xa,Ca);let t=[0,-wa.z,wa.y,0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,wa.z,0,-wa.x,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,-wa.y,wa.x,0,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0];return ao(t,xa,Sa,Ca,to)?(no.crossVectors(wa,Ta),t=[no.x,no.y,no.z],ao(t,xa,Sa,Ca,to)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ya).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ya).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},va=[new G,new G,new G,new G,new G,new G,new G,new G],ya=new G,ba=new _a,xa=new G,Sa=new G,Ca=new G,wa=new G,Ta=new G,Ea=new G,eo=new G,to=new G,no=new G,ro=new G,io=[1,0,0,0,1,0,0,0,1];function ao(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ro.fromArray(e,a);let o=i.x*Math.abs(ro.x)+i.y*Math.abs(ro.y)+i.z*Math.abs(ro.z),s=t.dot(ro),c=n.dot(ro),l=r.dot(ro);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var oo=new G,so=new W,co=0,lo=class extends dn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:co++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=tn,this.updateRanges=[],this.gpuType=k,this.version=0,this._normalizationScale=e===void 0?void 0:bn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix4(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyNormalMatrix(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.transformDirection(e),this.setXYZ(t,oo.x,oo.y,oo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.array):Math.round(e*t)}},uo=class extends lo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fo=class extends lo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},po=class extends lo{constructor(e,t,n){super(new Float32Array(e),t,n)}},mo=new _a,ho=new G,go=new G,_o=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?mo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ho,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(go)),this.expandByPoint(ho.copy(e.center).sub(go)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vo=0,yo=new J,bo=new yi,xo=new G,So=new _a,Co=new _a,wo=new G,To=new G,Eo=new G,es=class e extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=gn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?fo:uo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yo.makeRotationFromQuaternion(e),this.applyMatrix4(yo),this}rotateX(e){return yo.makeRotationX(e),this.applyMatrix4(yo),this}rotateY(e){return yo.makeRotationY(e),this.applyMatrix4(yo),this}rotateZ(e){return yo.makeRotationZ(e),this.applyMatrix4(yo),this}translate(e,t,n){return yo.makeTranslation(e,t,n),this.applyMatrix4(yo),this}scale(e,t,n){return yo.makeScale(e,t,n),this.applyMatrix4(yo),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new po(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _a);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];So.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,So.min),Eo.addVectors(this.boundingBox.max,So.max),this.boundingBox.expandByPoint(To),this.boundingBox.expandByPoint(Eo)):(this.boundingBox.expandByPoint(So.min),this.boundingBox.expandByPoint(So.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(So.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(To.addVectors(So.min,Co.min),Eo.addVectors(So.max,Co.max),So.expandByPoint(To),So.expandByPoint(Eo)):(So.expandByPoint(Co.min),So.expandByPoint(Co.max))}So.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)wo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(wo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)wo.fromBufferAttribute(a,t),o&&(xo.fromBufferAttribute(e,t),wo.add(xo)),r=Math.max(r,n.distanceToSquared(wo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new lo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new lo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wo.fromBufferAttribute(e,t),wo.normalize(),e.setXYZ(t,wo.x,wo.y,wo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lo(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=tn,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ns(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ns(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ns(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=gn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var rs=new G,is=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:bn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyMatrix4(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.applyNormalMatrix(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rs.fromBufferAttribute(this,t),rs.transformDirection(e),this.setXYZ(t,rs.x,rs.y,rs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){sn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new lo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?xn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.data.array):Math.round(e*t)}},as=new G,os=new G,ss=new K,cs=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=as.subVectors(n,t).cross(os.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(as),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ss.getNormalMatrix(e),r=this.coplanarPoint(as).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ls=0,us=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ls++}),this.uuid=gn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=en,this.stencilZFail=en,this.stencilZPass=en,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ds=class extends us{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fs,ps=new G,ms=new G,hs=new G,gs=new W,_s=new W,vs=new J,ys=new G,bs=new G,xs=new G,Ss=new W,Cs=new W,ws=new W,Ts=class extends yi{constructor(e=new ds){if(super(),this.isSprite=!0,this.type=`Sprite`,fs===void 0){fs=new es;let e=new ts(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute(`position`,new is(e,3,0,!1)),fs.setAttribute(`uv`,new is(e,2,3,!1))}this.geometry=fs,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&H(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ms.setFromMatrixScale(this.matrixWorld),vs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-hs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Es(ys.set(-.5,-.5,0),hs,a,ms,r,i),Es(bs.set(.5,-.5,0),hs,a,ms,r,i),Es(xs.set(.5,.5,0),hs,a,ms,r,i),Ss.set(0,0),Cs.set(1,0),ws.set(1,1);let o=e.ray.intersectTriangle(ys,bs,xs,!1,ps);if(o===null&&(Es(bs.set(-.5,.5,0),hs,a,ms,r,i),Cs.set(0,1),(o=e.ray.intersectTriangle(ys,xs,bs,!1,ps))===null))return;let s=e.ray.origin.distanceTo(ps);s<e.near||s>e.far||t.push({distance:s,point:ps.clone(),uv:ga.getInterpolation(ps,ys,bs,xs,Ss,Cs,ws,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Es(e,t,n,r,i,a){gs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?_s.copy(gs):(_s.x=a*gs.x-i*gs.y,_s.y=i*gs.x+a*gs.y),e.copy(t),e.x+=_s.x,e.y+=_s.y,e.applyMatrix4(vs)}var ec=new G,tc=new G,nc=new G,rc=new G,ic=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ec)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ec.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ec.copy(this.origin).addScaledVector(this.direction,t),ec.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tc.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),rc.copy(this.origin).sub(tc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(nc),o=rc.dot(this.direction),s=-rc.dot(nc),c=rc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tc).addScaledVector(nc,d),f}intersectSphere(e,t){if(e.radius<0)return null;ec.subVectors(e.center,this.origin);let n=ec.dot(this.direction),r=ec.dot(ec)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ec)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,F=T-N*D,ne=E-P*D,re=O-N*A,ie=k-P*A,ae=j-N*ee,oe=M-P*ee,se=ae*ie-oe*re,ce=F*oe-ne*ae,le=re*ne-ie*F;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let I=te*(se*D+ce*A+le*ee);return(ue>0?I<0:I>0)?null:this.at(I/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ac=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oc=new J,sc=new ic,cc=new _o,lc=new G,uc=new G,dc=new G,fc=new G,pc=new G,mc=new G,hc=new G,gc=new W,_c=new W,vc=new W,yc=new pr,bc=new pr,xc=new G,Sc=new G,Cc=class extends yi{constructor(e=new es,t=new ac){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(yc.fromBufferAttribute(a[e],t),o?bc.addScaledVector(yc,r):bc.addScaledVector(yc.sub(n),r))}n.add(bc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cc.copy(n.boundingSphere),cc.applyMatrix4(i),sc.copy(e.ray).recast(e.near),cc.containsPoint(sc.origin)===!1&&(sc.intersectSphere(cc,lc)===null||sc.origin.distanceToSquared(lc)>(e.far-e.near)**2)||(oc.copy(i).invert(),sc.copy(e.ray).applyMatrix4(oc),(n.boundingBox===null||sc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,sc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=wc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=wc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=wc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=wc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,uc),e.getVertexAttribute(`position`,c,dc),e.getVertexAttribute(`position`,l,fc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Sc.copy(s),Sc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Sc);return c<n.near||c>n.far?null:{distance:c,point:Sc.clone(),object:e}}(e,t,n,r,uc,dc,fc,xc);if(u){let t=new G;ga.getBarycoord(xc,uc,dc,fc,t),i&&(e.getVertexAttribute(`uv`,s,gc),e.getVertexAttribute(`uv`,c,_c),e.getVertexAttribute(`uv`,l,vc),u.uv=new W().addScaledVector(gc,t.x).addScaledVector(_c,t.y).addScaledVector(vc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gc),e.getVertexAttribute(`uv1`,c,_c),e.getVertexAttribute(`uv1`,l,vc),u.uv1=new W().addScaledVector(gc,t.x).addScaledVector(_c,t.y).addScaledVector(vc,t.z)),o&&(e.getVertexAttribute(`normal`,s,pc),e.getVertexAttribute(`normal`,c,mc),e.getVertexAttribute(`normal`,l,hc),u.normal=new G().addScaledVector(pc,t.x).addScaledVector(mc,t.y).addScaledVector(hc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};ga.getNormal(uc,dc,fc,n.normal),u.face=n,u.barycoord=t}return u}var Tc=new pr,Ec=new pr,el=new pr,tl=new pr,nl=new pr,rl=new G,il=new _o,al=new J,ol=new ic,sl=class extends Cc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=p,this.bindMatrix=new J,this.bindMatrixInverse=new J,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _a),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _o),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,rl),this.boundingSphere.expandByPoint(rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(r),e.ray.intersectsSphere(il)!==!1&&(al.copy(r).invert(),ol.copy(e.ray).applyMatrix4(al),this.boundingBox===null||ol.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ol))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(nl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,nl),n.x=nl.x,n.y=nl.y,n.z=nl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ec.fromBufferAttribute(r.attributes.skinIndex,e),el.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Tc.copy(t),t.set(0,0,0,0)):(Tc.set(t.x,t.y,t.z,1),t.set(0,0,0)),Tc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=el.getComponent(e);if(r!==0){let i=Ec.getComponent(e);tl.copy(Tc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(tl,r)}}return t.isVector4&&(t.w=Tc.w),t.applyMatrix4(this.bindMatrixInverse)}},cl=class extends yi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ll=class extends fr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_,l=_,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ul=new J,dl=new J,fl=class e{constructor(e=[],t=[]){this.uuid=gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new J)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new J;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:dl;ul.multiplyMatrices(i,t[r]),ul.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ll(t,e,e,ne,k);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new cl),this.bones.push(i),this.boneInverses.push(new J().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},pl=class extends lo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ml=new J,hl=new J,gl=[],_l=new _a,vl=new J,yl=new Cc,bl=new _o,xl=class extends Cc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,vl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _a),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ml),_l.copy(e.boundingBox).applyMatrix4(ml),this.boundingBox.union(_l)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _o),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ml),bl.copy(e.boundingSphere).applyMatrix4(ml),this.boundingSphere.union(bl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yl.geometry=this.geometry,yl.material=this.material,yl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(n),e.ray.intersectsSphere(bl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ml),hl.multiplyMatrices(n,ml),yl.matrixWorld=hl,yl.raycast(e,gl);for(let e=0,n=gl.length;e<n;e++){let n=gl[e];n.instanceId=i,n.object=this,t.push(n)}gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(r*this.count),r,this.count,ae,k));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sl=new _o,Cl=new W(.5,.5),wl=new G,Tl=class{constructor(e=new cs,t=new cs,n=new cs,r=new cs,i=new cs,a=new cs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sl)}intersectsSprite(e){return Sl.center.set(0,0,0),Sl.radius=.7071067811865476+Cl.distanceTo(e.center),Sl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wl.x=r.normal.x>0?e.max.x:e.min.x,wl.y=r.normal.y>0?e.max.y:e.min.y,wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},El=new J,eu=class e{constructor(){this.coordinateSystem=rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];El.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Tl),n[e].setFromProjectionMatrix(El,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Tl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},tu=class extends us{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nu=new G,ru=new G,iu=new J,au=new ic,ou=new _o,su=new G,cu=new G,lu=class extends yi{constructor(e=new es,t=new tu){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)nu.fromBufferAttribute(t,e-1),ru.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=nu.distanceTo(ru);e.setAttribute(`lineDistance`,new po(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ou.copy(n.boundingSphere),ou.applyMatrix4(r),ou.radius+=i,e.ray.intersectsSphere(ou)===!1)return;iu.copy(r).invert(),au.copy(e.ray).applyMatrix4(iu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=uu(this,e,au,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=uu(this,e,au,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=uu(this,e,au,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=uu(this,e,au,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function uu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(nu.fromBufferAttribute(s,i),ru.fromBufferAttribute(s,a),n.distanceSqToSegment(nu,ru,su,cu)>r)return;su.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(su);if(!(c<t.near||c>t.far))return{distance:c,point:cu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var du=new G,fu=new G,pu=class extends lu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)du.fromBufferAttribute(t,e),fu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+du.distanceTo(fu);e.setAttribute(`lineDistance`,new po(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},mu=class extends lu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},hu=class extends us{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gu=new J,_u=new ic,vu=new _o,yu=new G,bu=class extends yi{constructor(e=new es,t=new hu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vu.copy(n.boundingSphere),vu.applyMatrix4(r),vu.radius+=i,e.ray.intersectsSphere(vu)===!1)return;gu.copy(r).invert(),_u.copy(e.ray).applyMatrix4(gu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);yu.fromBufferAttribute(l,n),xu(yu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)yu.fromBufferAttribute(l,a),xu(yu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xu(e,t,n,r,i,a,o){let s=_u.distanceSqToPoint(e);if(s<n){let n=new G;_u.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Su=class extends fr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cu=class extends fr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wu=class extends fr{constructor(e,t,n=O,r,i,a,o=_,s=_,c,l=re,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tu=class extends wu{constructor(e,t=O,n=301,r,i,a=_,o=_,s,c=re){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eu=class extends fr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ed=class e extends es{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new po(c,3)),this.setAttribute(`normal`,new po(l,3)),this.setAttribute(`uv`,new po(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},td=class e extends es{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new po(u,3)),this.setAttribute(`normal`,new po(d,3)),this.setAttribute(`uv`,new po(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nd=class e extends td{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rd=class e extends es{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},id=class e extends es{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new po(p,3)),this.setAttribute(`normal`,new po(m,3)),this.setAttribute(`uv`,new po(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ad(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sd(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function od(e){let t={};for(let n=0;n<e.length;n++){let r=ad(e[n]);for(let e in r)t[e]=r[e]}return t}function sd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function cd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:q.workingColorSpace}var ld={clone:ad,merge:od},ud=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fd=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ud,this.fragmentShader=dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ad(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new J().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pd=class extends fd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},md=class extends us{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hd=class extends md{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return U(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ln(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ln(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},gd=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=St,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_d=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function bd(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function xd(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var Sd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cd=class extends Sd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vt,endingEnd:vt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case yt:i=e,o=2*t-n;break;case bt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case yt:a=e,s=2*n-t;break;case bt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wd=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Td=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ed=class extends Sd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nf(n,t,g,y,r);i[p]=ef(x,o,_,b,m)}return i}};function ef(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ef(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vd(t,this.TimeBufferType),this.values=vd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vd(e.times,Array),values:vd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yd(e.settings)&&(n.settings={inTangents:vd(e.settings.inTangents,Array),outTangents:vd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ed(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mt:t=this.InterpolantFactoryMethodDiscrete;break;case ht:t=this.InterpolantFactoryMethodLinear;break;case gt:t=this.InterpolantFactoryMethodSmooth;break;case _t:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mt;case this.InterpolantFactoryMethodLinear:return ht;case this.InterpolantFactoryMethodSmooth:return gt;case this.InterpolantFactoryMethodBezier:return _t}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yd(this.settings)&&(af(this.settings.inTangents,e),af(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yd(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===gt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,yd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function af(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function of(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rf.prototype.ValueTypeName=``,rf.prototype.TimeBufferType=Float32Array,rf.prototype.ValueBufferType=Float32Array,rf.prototype.DefaultInterpolation=ht;var sf=class extends rf{constructor(e,t,n){super(e,t,n)}};sf.prototype.ValueTypeName=`bool`,sf.prototype.ValueBufferType=Array,sf.prototype.DefaultInterpolation=mt,sf.prototype.InterpolantFactoryMethodLinear=void 0,sf.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};cf.prototype.ValueTypeName=`color`;var lf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};lf.prototype.ValueTypeName=`number`;var uf=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)wn.slerpFlat(i,0,a,c-o,a,c,s);return i}},df=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new uf(this.times,this.values,this.getValueSize(),e)}};df.prototype.ValueTypeName=`quaternion`,df.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends rf{constructor(e,t,n){super(e,t,n)}};ff.prototype.ValueTypeName=`string`,ff.prototype.ValueBufferType=Array,ff.prototype.DefaultInterpolation=mt,ff.prototype.InterpolantFactoryMethodLinear=void 0,ff.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};pf.prototype.ValueTypeName=`vector`;var mf=class{constructor(e=``,t=-1,n=[],r=xt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(hf(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(rf.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=bd(o);o=xd(o,1,c),s=xd(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new lf(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function hf(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return lf;case`vector`:case`vector2`:case`vector3`:case`vector4`:return pf;case`color`:return cf;case`quaternion`:return df;case`bool`:case`boolean`:return sf;case`string`:return ff}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),yd(e.settings)&&(n.settings={inTangents:vd(e.settings.inTangents,Float32Array),outTangents:vd(e.settings.outTangents,Float32Array)}),n}var gf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(_f(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!_f(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function _f(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var vf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},yf=class{constructor(e){this.manager=e===void 0?vf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var bf={},xf=class extends Error{constructor(e,t){super(e),this.response=t}},Sf=class extends yf{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=gf.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(bf[e]!==void 0){bf[e].push({onLoad:t,onProgress:n,onError:r});return}bf[e]=[],bf[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=bf[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new xf(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{gf.add(`file:${e}`,t);let n=bf[e];delete bf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=bf[e];if(n===void 0)throw this.manager.itemError(e),t;delete bf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Cf=new WeakMap,wf=class extends yf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=gf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Cf.get(a);e===void 0&&(e=[],Cf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=an(`img`);function s(){l(),t&&t(this);let n=Cf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Cf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),gf.remove(`image:${e}`);let n=Cf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Cf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Tf=class extends yf{constructor(e){super(e)}load(e,t,n,r){let i=new fr,a=new wf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Ef=class extends yi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ep=class extends Ef{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tp=new J,np=new G,rp=new G,ip=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=C,this.map=null,this.mapPass=null,this.matrix=new J,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tl,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new pr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;np.setFromMatrixPosition(e.matrixWorld),t.position.copy(np),rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){tp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(tp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ap=new G,op=new wn,sp=new G,cp=class extends yi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new J,this.projectionMatrix=new J,this.projectionMatrixInverse=new J,this.coordinateSystem=rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ap,op,sp),sp.x===1&&sp.y===1&&sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ap,op,sp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ap,op,sp),sp.x===1&&sp.y===1&&sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ap,op,sp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lp=new G,up=new W,dp=new W,fp=class extends cp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hn*2*Math.atan(Math.tan(mn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lp.x,lp.y).multiplyScalar(-e/lp.z),lp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lp.x,lp.y).multiplyScalar(-e/lp.z)}getViewSize(e,t){return this.getViewBounds(e,up,dp),t.subVectors(dp,up)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pp=class extends ip{constructor(){super(new fp(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=hn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mp=class extends Ef{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new pp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hp=class extends ip{constructor(){super(new fp(90,1,.5,500)),this.isPointLightShadow=!0}},gp=class extends Ef{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new hp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_p=class extends cp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vp=class extends ip{constructor(){super(new _p(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yp=class extends Ef{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new vp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},bp=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},xp=new WeakMap,Sp=class extends yf{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&V(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&V(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=gf.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{xp.has(a)===!0?(r&&r(xp.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return gf.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),xp.set(s,t),gf.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});gf.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Cp=-90,wp=1,Tp=class extends yi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fp(Cp,wp,e,t);r.layers=this.layers,this.add(r);let i=new fp(Cp,wp,e,t);i.layers=this.layers,this.add(i);let a=new fp(Cp,wp,e,t);a.layers=this.layers,this.add(a);let o=new fp(Cp,wp,e,t);o.layers=this.layers,this.add(o);let s=new fp(Cp,wp,e,t);s.layers=this.layers,this.add(s);let c=new fp(Cp,wp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ep=class extends fp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},em=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=tm.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function tm(){this._document.hidden===!1&&this.reset()}var nm=RegExp(`[\\[\\]\\.:\\/]`,`g`),rm=`[^\\[\\]\\.:\\/]`,im=`((?:WC+[\\/:])*)`.replace(`WC`,rm),am=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rm),om=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rm),sm=RegExp(`^`+im+`([^\\[\\]:\\/]+)?`+am+om+`$`),cm=[`material`,`materials`,`bones`,`map`],lm=[`__proto__`,`constructor`,`prototype`],um=class{constructor(e,t,n){let r=n||dm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(nm,``)}static parseTrackName(e){let t=sm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(lm.includes(r)||lm.includes(n.objectIndex)||lm.includes(i)||lm.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function fm(e,t,n,r){let i=function(e){switch(e){case C:case w:return{byteLength:1,components:1};case E:case T:case A:return{byteLength:2,components:1};case j:case M:return{byteLength:2,components:4};case O:case D:case k:return{byteLength:4,components:1};case N:case P:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case te:return e*t;case ae:case oe:return e*t/i.components*i.byteLength;case se:case ce:return e*t*2/i.components*i.byteLength;case F:return e*t*3/i.components*i.byteLength;case ne:case le:return e*t*4/i.components*i.byteLength;case ue:case I:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:case ge:return Math.max(e,16)*Math.max(t,8)/4;case pe:case he:return Math.max(e,8)*Math.max(t,8)/2;case _e:case ve:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ye:case Se:case Ce:case we:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Te:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ee:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case st:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case L:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case lt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ut:case dt:case R:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ft:case z:return Math.ceil(e/4)*Math.ceil(t/4)*8;case B:case pt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}dm.Composite=um,dm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dm.prototype.GetterByBindingType=[dm.prototype._getValue_direct,dm.prototype._getValue_array,dm.prototype._getValue_arrayElement,dm.prototype._getValue_toArray],dm.prototype.SetterByBindingTypeAndVersioning=[[dm.prototype._setValue_direct,dm.prototype._setValue_direct_setNeedsUpdate,dm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dm.prototype._setValue_array,dm.prototype._setValue_array_setNeedsUpdate,dm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dm.prototype._setValue_arrayElement,dm.prototype._setValue_arrayElement_setNeedsUpdate,dm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dm.prototype._setValue_fromArray,dm.prototype._setValue_fromArray_setNeedsUpdate,dm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],l=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},l.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function pm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function mm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},hm=class extends hr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Su(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ed(5,5,5),i=new fd({name:`CubemapFromEquirect`,uniforms:ad(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=b),new Tp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tp(1,10,null),this._boxMesh=new Cc(new ed(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _m(e,t,n){return new hm(e,{minFilter:S,generateMipmaps:t,type:A,colorSpace:wt,depthBuffer:n})}function vm(e,t,n){return new fd({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ym(e){return vm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bm(e){return vm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xm=256,Sm=256,Cm=512,wm=class{constructor(e){this._cubeMapGenerator=new gm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(yn(6/i),16),xm),o=Math.min(2*a,Sm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_m(a,!1,!1),n.texture.minFilter=b);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yn(n),Sm),Cm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_m(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},Tm={basic:{uniforms:od([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:od([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:od([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:od([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:od([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Y(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:od([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:od([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:od([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:od([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:od([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:od([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:od([Z.common,Z.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:od([Z.lights,Z.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};Tm.physical={uniforms:od([Tm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Em={r:0,b:0,g:0},eh=new J,th=new K;th.set(-1,0,0,0,1,0,0,0,1);function nh(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new wm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Em,cd(e)),n.buffers.color.setClear(Em.r,Em.g,Em.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cc(new ed(1,1,1),new fd({name:`BackgroundCubeMaterial`,uniforms:ad(Tm.backgroundCube.uniforms),vertexShader:Tm.backgroundCube.vertexShader,fragmentShader:Tm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(th),l.material.toneMapped=q.getTransfer(i.colorSpace)!==Et,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cc(new rd(2,2),new fd({name:`BackgroundMaterial`,uniforms:ad(Tm.background.uniforms),vertexShader:Tm.background.vertexShader,fragmentShader:Tm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=q.getTransfer(i.colorSpace)!==Et,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function rh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ih(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ah(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function oh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cs,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sh=256,ch=3,lh=20,uh=256,dh=16,fh=3,ph=new G,mh=new Y,hh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ph}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(mh));let h=new Tp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sh,yn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?sh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_m(e,!1,!1),n=Math.log2(e)-ch;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_m(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uh}u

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
	`),this._integrationMaterial=vm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dh}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/dh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-fh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(uh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lh}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function gh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new hh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new hh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new hm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function _h(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ln(`WebGLRenderer: `+e+` extension not supported.`),t}}}function vh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?fo:uo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function yh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function bh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function xh(e,t,n){let r=new WeakMap,i=new pr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gr(h,p,m,u);g.type=k,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Sh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Ch={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function wh(e,t,n,r,i,a){let o=new hr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new es;u.setAttribute(`position`,new po([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new po([0,2,0,0,2,0],2));let d=new pd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Cc(u,d),p=new _p(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new hr(t,n,{type:A,depthBuffer:!1,stencilBuffer:!1}),c=new hr(t,n,{type:A,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wu(t,n),a===!0&&(l.format=ie,l.type=ee)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},q.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ch[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Th=new fr,Eh=new wu(1,1),eg=new Tu(1),tg=new gr,ng=new _r,rg=new Su,ig=[],ag=[],og=new Float32Array(16),sg=new Float32Array(9),cg=new Float32Array(4);function lg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ig[i];if(a===void 0&&(a=new Float32Array(i),ig[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ug(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function dg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fg(e,t){let n=ag[t];n===void 0&&(n=new Int32Array(t),ag[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function pg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ug(n,t))return;e.uniform2fv(this.addr,t),dg(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ug(n,t))return;e.uniform3fv(this.addr,t),dg(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ug(n,t))return;e.uniform4fv(this.addr,t),dg(n,t)}}function _g(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ug(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dg(n,t)}else{if(ug(n,r))return;cg.set(r),e.uniformMatrix2fv(this.addr,!1,cg),dg(n,r)}}function vg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ug(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dg(n,t)}else{if(ug(n,r))return;sg.set(r),e.uniformMatrix3fv(this.addr,!1,sg),dg(n,r)}}function yg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ug(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dg(n,t)}else{if(ug(n,r))return;og.set(r),e.uniformMatrix4fv(this.addr,!1,og),dg(n,r)}}function bg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ug(n,t))return;e.uniform2iv(this.addr,t),dg(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ug(n,t))return;e.uniform3iv(this.addr,t),dg(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ug(n,t))return;e.uniform4iv(this.addr,t),dg(n,t)}}function wg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ug(n,t))return;e.uniform2uiv(this.addr,t),dg(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ug(n,t))return;e.uniform3uiv(this.addr,t),dg(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ug(n,t))return;e.uniform4uiv(this.addr,t),dg(n,t)}}function t_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function n_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?t_(Eh):Th,n.setTexture2D(t||a,i)}function r_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ng,i)}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?t_(eg):rg,n.setTextureCube(t||a,i)}function a_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||tg,i)}function o_(e,t){e.uniform1fv(this.addr,t)}function s_(e,t){let n=lg(t,this.size,2);e.uniform2fv(this.addr,n)}function c_(e,t){let n=lg(t,this.size,3);e.uniform3fv(this.addr,n)}function l_(e,t){let n=lg(t,this.size,4);e.uniform4fv(this.addr,n)}function u_(e,t){let n=lg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function d_(e,t){let n=lg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function f_(e,t){let n=lg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function p_(e,t){e.uniform1iv(this.addr,t)}function m_(e,t){e.uniform2iv(this.addr,t)}function h_(e,t){e.uniform3iv(this.addr,t)}function g_(e,t){e.uniform4iv(this.addr,t)}function __(e,t){e.uniform1uiv(this.addr,t)}function v_(e,t){e.uniform2uiv(this.addr,t)}function y_(e,t){e.uniform3uiv(this.addr,t)}function b_(e,t){e.uniform4uiv(this.addr,t)}function x_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i),o;ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?t_(Eh):Th;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function S_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i);ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ng,a[e])}function C_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i),o;ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?t_(eg):rg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function w_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i);ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||tg,a[e])}var T_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return pg;case 35664:return mg;case 35665:return hg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return bg;case 35667:case 35671:return xg;case 35668:case 35672:return Sg;case 35669:case 35673:return Cg;case 5125:return wg;case 36294:return Tg;case 36295:return Eg;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return a_}}(t.type)}},E_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return o_;case 35664:return s_;case 35665:return c_;case 35666:return l_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return h_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return v_;case 36295:return y_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return w_}}(t.type)}},e1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},t1=/(\w+)(\])?(\[|\.)?/g;function n1(e,t){e.seq.push(t),e.map[t.id]=t}function r1(e,t,n){let r=e.name,i=r.length;for(t1.lastIndex=0;;){let a=t1.exec(r),o=t1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){n1(n,l===void 0?new T_(s,e,t):new E_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new e1(s),n1(n,e)),n=e}}}var i1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);r1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function a1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var o1=37297,s1=0,c1=new K;function l1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var u1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},d1=new G;function f1(e){return e!==``}function p1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function m1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function g1(e){return e.replace(h1,_1)}function _1(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return g1(n)}var v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y1(e){return e.replace(v1,b1)}function b1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function x1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var S1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},C1={302:`ENVMAP_MODE_REFRACTION`},w1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function T1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return S1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:C1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:w1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(f1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f1).join(`
`)).length>0&&(g+=`
`)):(h=[x1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(f1).join(`
`),g=[x1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=u1[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=function(e){q._getMatrix(c1,q.workingColorSpace,e);let t=`mat3( ${c1.elements.map(e=>e.toFixed(4))} )`;switch(q.getTransfer(e)){case Tt:return[t,`LinearTransferOETF`];case Et:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(q.getLuminanceCoefficients(d1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${d1.x.toFixed(4)}, ${d1.y.toFixed(4)}, ${d1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(f1).join(`
`)),o=g1(o),o=p1(o,n),o=m1(o,n),s=g1(s),s=p1(s,n),s=m1(s,n),o=y1(o),s=y1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=a1(i,i.VERTEX_SHADER,v),x=a1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=l1(i,b,`vertex`),n=l1(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new i1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,o1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=s1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var E1=0,e0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new t0(e),t.set(e,n)),n}},t0=class{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}};function n0(e,t,n,r,i,a){let o=new ti,s=new e0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Tm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,F=!!x,ne=F&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,I=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=I&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,L=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:q.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ut.length-1:null,envMapSize:ne?ut[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:I,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||I),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&q.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&q.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:L&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(L&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Tm[t];n=ld.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new T1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function r0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function i0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||i0),r.length>1&&r.sort(t||a0),i.length>1&&i.sort(t||a0)}}}function s0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new o0,e.set(t,[i])):n>=r.length?(i=new o0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function c0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new Y};break;case`SpotLight`:n={position:new G,direction:new G,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var l0=0;function u0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function d0(e){let t=new c0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new J,o=new J;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(u0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=l0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function f0(e){let t=new d0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function p0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new f0(e),t.set(n,[a])):r>=i.length?(a=new f0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var m0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h0=`uniform sampler2D shadow_pass;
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
}`,g0=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],_0=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],v0=new J,y0=new G,b0=new G;function x0(e,t,n){let r=new Tl,i=new W,a=new W,o=new pr,s=new gd,c=new _d,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new fd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:m0,fragmentShader:h0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new es;m.setAttribute(`position`,new lo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Cc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=v!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new hr(i.x,i.y,{format:se,type:A,minFilter:b,magFilter:b,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new wu(i.x,i.y,k),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=re,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_}else l.isPointLight?(d.map=new hm(i.x),d.map.depthTexture=new Tu(i.x,O)):(d.map=new hr(i.x,i.y),d.map.depthTexture=new wu(i.x,i.y,O)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=re,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=b,d.map.depthTexture.magFilter=b):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let v=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),y0.setFromMatrixPosition(l.matrixWorld),e.position.copy(y0),b0.copy(e.position),b0.add(g0[t]),e.up.copy(_0[t]),e.lookAt(b0),e.updateMatrixWorld(),n.makeTranslation(-y0.x,-y0.y,-y0.z),v0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(v0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,v,this.type)}d.isPointLightShadow!==!0&&this.type===3&&y(d,s),d.needsUpdate=!1}v=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function y(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new hr(i.x,i.y,{format:se,type:A}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function S0(e,t){let n=new function(){let t=!1,n=new pr,r=null,i=new pr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=un[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let ee=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new pr().fromArray(P),ne=new pr().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),I(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function I(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:I,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),ee!==t&&(e.activeTexture(t),ee=t)},bindTexture:function(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+k-1:ee);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ee=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function C0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):an(`canvas`)}function D(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=E(n,a));let o=t?E(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Tt:q.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){ne(e.target)}function F(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,te),P(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function re(t){t.removeEventListener(`dispose`,F),P(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let oe=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=ee(o,h),C;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===ie,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let le={[m]:e.REPEAT,[h]:e.CLAMP_TO_EDGE,[g]:e.MIRRORED_REPEAT},ue={[_]:e.NEAREST,[v]:e.NEAREST_MIPMAP_NEAREST,[y]:e.NEAREST_MIPMAP_LINEAR,[b]:e.LINEAR,[x]:e.LINEAR_MIPMAP_NEAREST,[S]:e.LINEAR_MIPMAP_LINEAR},I={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ln(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_,s=s!==1003&&s!==1006&&a.mipmaps.length>0?v:_),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,I[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),N(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=Se(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,x=ee(o,r);if(o.isDepthTexture)h=M(o.format===ie,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(b){if(o.layerUpdates.size>0){let r=fm(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,r.width,r.height,r.depth),b){if(o.layerUpdates.size>0){let t=fm(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,be(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let u=c.__webglTexture,d=be(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(q.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=oe;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,F),N(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),d.clear()}}function w0(e,t){return{convert:function(n,r=``){let i,a=q.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E0=`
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

}`,ev=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fd({vertexShader:T0,fragmentShader:E0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cc(new rd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tv=class extends dn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ev,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,w=null,T=null,E=new fp;E.viewport=new pr;let D=new fp;D.viewport=new pr;let k=[E,D],A=new Ep,j=null,M=null;function N(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}j=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Si,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Si,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Si,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ie:re,a=_.stencil?ee:O);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hr(d.textureWidth,d.textureHeight,{format:ne,type:C,depthTexture:new wu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hr(f.framebufferWidth,f.framebufferHeight,{format:ne,type:C,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=D.near=E.near=t,A.far=D.far=E.far=n,(j!==A.near||M!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,M=A.far),A.layers.mask=e.layers.mask|6,E.layers.mask=A.layers.mask&-5,D.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;F(A,i);for(let e=0;e<a.length;e++)F(a[e],i);A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let ae=null,oe=new pm;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new fp,o.layers.enable(n),o.viewport=new pr,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Eu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},nv=new J,rv=new K;rv.set(-1,0,0,0,1,0,0,0,1);function iv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(rv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function av(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sv=null,cv=class{constructor(e={}){let{canvas:t=function(){let e=an(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=C}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,g=new Set([le,ce,oe]),_=new Set([C,O,E,ee,j,M]),v=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,D=[],k=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,te=!1,F=null,ne=null,re=null,ie=null;this._outputColorSpace=Ct;let ae=0,ue=0,I=null,de=-1,fe=null,pe=new pr,me=new pr,he=null,ge=new Y(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new pr(0,0,ve,ye),we=new pr(0,0,ve,ye),Te=!1,Ee=new Tl,et=new eu,tt=!1,nt=!1,rt=new J,it=new G,at=new pr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return I===null?be:1}let L=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,R,ft,z,B,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,wt,Tt,Et,en,tn,nn,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),L===null){let t=`webgl2`;if((L=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),H(`WebGLRenderer: `+e.message),e}function cn(){ut=new _h(L),ut.init(),tn=new w0(L,ut),dt=new ah(L,ut,e,tn),R=new S0(L,ut),dt.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),ne=L.createFramebuffer(),re=L.createFramebuffer(),ie=L.createFramebuffer(),ft=new bh(L),z=new r0,B=new C0(L,ut,R,z,dt,tn,ft),pt=new gh(P),mt=new mm(L),nn=new rh(L,mt),ht=new vh(L,mt,ft,nn),gt=new Sh(L,ht,mt,nn,ft),Tt=new xh(L,dt,B),xt=new oh(z),_t=new n0(P,pt,ut,dt,nn,xt),vt=new iv(P,z),yt=new s0,bt=new p0(ut),wt=new nh(P,pt,R,gt,p,s),St=new x0(P,gt,dt),on=new av(L,ft,dt,R),Et=new ih(L,ut,ft),en=new yh(L,ut,ft),ft.programs=_t.programs,P.capabilities=dt,P.extensions=ut,P.properties=z,P.renderLists=yt,P.shadowMap=St,P.state=R,P.info=ft}m!==1009&&(N=new wh(m,t.width,t.height,o,r,i));let ln=new tv(P,L);function un(e){e.preventDefault(),sn(`WebGLRenderer: Context Lost.`),te=!0}function dn(){sn(`WebGLRenderer: Context Restored.`),te=!1;let e=ft.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;cn(),ft.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function fn(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),z.remove(e)}(t)}function mn(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),tt===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,W(e,t,r),e.side=0,e.needsUpdate=!0,W(e,t,r),e.side=2):W(e,t,r)}this.xr=ln,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){ln.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),R.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),R.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){R.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=g.has(t)}if(e){let e=I.texture.type,t=_.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferuiv(L.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,L.clearBufferiv(L.COLOR,0,y))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),N!==null&&N.dispose(),wt.dispose(),yt.dispose(),bt.dispose(),B.dispose(),z.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),nn.dispose(),on.dispose(),_t.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,gn),ln.removeEventListener(`sessionend`,U),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?P.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:q.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,g=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(g=P.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=z.get(r),S=T.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;xt.setState(r,e,t)}let C=!1,w=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==S.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?C=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==xt.numPlanes||y.numIntersection!==xt.numIntersection)?C=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===m&&y.morphTargetsCount===v&&y.numLightProbeGrids===Cn(T.state.lightProbeGridArray)?(y.outputColorSpace!==s||y.toneMapping!==g)&&(w=!0):C=!0:C=!0:(C=!0,y.__version=r.version);let E=y.currentProgram;(C===!0||w===!0)&&(E=w===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=W(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,g):W(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,E,y));let D=!1,O=!1,k=!1,j=E.getUniforms(),M=y.uniforms;if(R.useProgram(E.program)&&(k=O=D=!0),r.id!==de&&(de=r.id,O=!0),D||fe!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),j.setValue(L,`projectionMatrix`,e.projectionMatrix),j.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=j.map.cameraPosition;t!==void 0&&t.setValue(L,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&j.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&j.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,k=O=!0)}if(y.needsLights&&(S.state.sunShadowMap.length>0&&j.setValue(L,`sunShadowMap`,S.state.sunShadowMap,B),S.state.directionalShadowMap.length>0&&j.setValue(L,`directionalShadowMap`,S.state.directionalShadowMap,B),S.state.spotShadowMap.length>0&&j.setValue(L,`spotShadowMap`,S.state.spotShadowMap,B),S.state.pointShadowMap.length>0&&j.setValue(L,`pointShadowMap`,S.state.pointShadowMap,B)),i.isSkinnedMesh){j.setOptional(L,i,`bindMatrix`),j.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),j.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(j.setOptional(L,i,`batchingTexture`),j.setValue(L,`batchingTexture`,i._matricesTexture,B),j.setOptional(L,i,`batchingIdTexture`),j.setValue(L,`batchingIdTexture`,i._indirectTexture,B),j.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&j.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Tt.update(i,n,E),(O||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,j.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(sv===null&&(sv=new ll(ov,16,16,se,A),sv.name=`DFG_LUT`,sv.minFilter=b,sv.magFilter=b,sv.wrapS=h,sv.wrapT=h,sv.generateMipmaps=!1,sv.needsUpdate=!0),sv)),O){if(j.setValue(L,`toneMappingExposure`,P.toneMappingExposure),y.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,k),a&&r.fog===!0&&vt.refreshFogUniforms(M,a),vt.refreshMaterialUniforms(M,r,be,ye,T.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=x,t=0;for(let n of T.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}i1.upload(L,wn(y),M,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(i1.upload(L,wn(y),M,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&j.setValue(L,`center`,i.center),j.setValue(L,`modelViewMatrix`,i.modelViewMatrix),j.setValue(L,`normalMatrix`,i.normalMatrix),j.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,E),on.bind(n,E)}}return E}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nn.setup(i,r,s,n,c);let g,_=Et;if(c!==null&&(g=mt.get(c),(_=en).setIndex(g)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ct()),_.setMode(L.LINES)):_.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ct()),i.isLineSegments?_.setMode(L.LINES):i.isLineLoop?_.setMode(L.LINE_LOOP):_.setMode(L.LINE_STRIP)}else i.isPoints?_.setMode(L.POINTS):i.isSprite&&_.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),_.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),T=bt.get(n),T.init(t),k.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),nt=this.localClippingEnabled,(tt=xt.init(this.clippingPlanes,nt))===!0&&xt.setGlobalState(this.clippingPlanes,t),F!==null&&St.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),T=k.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){_n.stop()}function U(){_n.start()}let _n=new pm;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=gt.update(e),a=e.material;a.visible&&w.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,at.z,s,t)}}else a.visible&&w.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),tt===!0&&xt.setGlobalState(P.clippingPlanes,n),r&&R.viewport(pe.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[r.id]=new hr(1,1,{generateMipmaps:!0,type:e?A:C,minFilter:S,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:q.workingColorSpace})}let a=T.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),l=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(ge),(_e=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),st&&wt.render(n);let u=P.toneMapping;P.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),T.setupLightsView(r),tt===!0&&xt.setGlobalState(P.clippingPlanes,r),xn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,l),P.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),P.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function W(e,t,n){t.isScene!==!0&&(t=ot);let r=z.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=_t.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(T.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=i1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){hn=e,ln.setAnimationLoop(e),e===null?_n.stop():_n.start()},ln.addEventListener(`sessionstart`,gn),ln.addEventListener(`sessionend`,U),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;F!==null&&F.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=N!==null&&(I===null||n)&&N.begin(P,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,I),T=bt.get(e,k.length),T.init(t),T.state.textureUnits=B.getTextureUnits(),k.push(T),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,rn,t.reversedDepth),nt=this.localClippingEnabled,tt=xt.init(this.clippingPlanes,nt),w=yt.get(e,D.length),w.init(),D.push(w),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,P.sortObjects)}vn(e,t,0,P.sortObjects),w.finish(),F!==null&&F.updateLights(T.state.lightsArray),P.sortObjects===!0&&w.sort(xe,Se),(st=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&wt.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&xt.beginShadows();let i=T.state.shadowsArray;if(St.render(i,e,t),tt===!0&&xt.endShadows(),(r&&N.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);st&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(w,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),st&&wt.render(e),yn(w,e,t)}I!==null&&ue===0&&(B.updateMultisampleRenderTarget(I),B.updateRenderTargetMipmap(I)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),nn.resetDefaultState(),de=-1,fe=null,k.pop(),k.length>0?(T=k[k.length-1],B.setTextureUnits(T.state.textureUnits),tt===!0&&xt.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,D.pop(),w=D.length>0?D[D.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,ae=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,R.viewport(pe),R.scissor(me),R.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ne),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(pe),R.scissor(me),R.setScissorTest(he),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,re),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ae=0,ue=0,I=null,R.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=q._getDrawingBufferColorSpace(e),t.unpackColorSpace=q._getUnpackColorSpace()}},Q=(e,t,n)=>Math.max(t,Math.min(n,e)),lv=(e,t,n)=>{let r=Q((n-e)/(t-e),0,1);return r*r*(3-2*r)},uv=(e,t,n,r)=>((e,t,n)=>e+(t-e)*n)(e,t,1-Math.exp(-n*r));function dv(e){if(e==null||!isFinite(e)||e<0)return`--:--.--`;let t=Math.floor(e/60),n=Math.floor(e%60),r=Math.floor(e%1*100);return`${t}:${String(n).padStart(2,`0`)}.${String(r).padStart(2,`0`)}`}function fv(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`),e);let r=new Cu(n);return r.colorSpace=Ct,r.anisotropy=4,r}function pv(e){let t=e>>>0;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function mv(e){try{localStorage.setItem(`krace.settings.v1`,JSON.stringify(e))}catch{}}var hv={play:`<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>`,arrow:`<svg viewBox="0 0 24 24"><path d="M5 12h13M12 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,gear:`<svg viewBox="0 0 24 24"><path d="M12 8.2a3.8 3.8 0 100 7.6 3.8 3.8 0 000-7.6zm8.1 5.1l1.7 1.2-1.6 2.8-2-.7c-.5.4-1 .8-1.6 1l-.3 2.1h-3.2l-.3-2.1c-.6-.2-1.1-.6-1.6-1l-2 .7-1.6-2.8 1.7-1.2a8 8 0 010-2.4L3.6 9.7l1.6-2.8 2 .7c.5-.4 1-.8 1.6-1l.3-2.1h3.2l.3 2.1c.6.2 1.1.6 1.6 1l2-.7 1.6 2.8-1.7 1.2c.1.4.1.8.1 1.2s0 .8-.1 1.2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,sound:`<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 010 6M18 6.6a7.5 7.5 0 010 10.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,mute:`<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,close:`<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,pad:`<svg viewBox="0 0 24 24"><path d="M7 8h10a5 5 0 015 5l-.6 2.7a2.2 2.2 0 01-3.8 1L16 15H8l-1.6 1.7a2.2 2.2 0 01-3.8-1L2 13a5 5 0 015-5z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7.5 10.8v3.4M5.8 12.5h3.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="16" cy="11.7" r="1" fill="currentColor"/><circle cx="17.8" cy="13.4" r="1" fill="currentColor"/></svg>`,trophy:`<svg viewBox="0 0 24 24"><path d="M7 4h10v5a5 5 0 01-10 0zM7 5H4v2a3 3 0 003 3M17 5h3v2a3 3 0 01-3 3M12 14v4M8 20h8M9 18h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`},gv=[`HOLD SPACE + STEER TO FLICK THE REAR OUT, THEN RELEASE AND HOLD THROTTLE TO DRIFT.`,`DRIFTING AND NEAR MISSES RECHARGE YOUR NITRO TANK. SAVE IT FOR THE LONG BACK STRAIGHT.`,`TAP BRAKE BEFORE THE APEX, ROLL THROUGH, AND GET ON THE THROTTLE EARLY.`,`THE BUMPER CAM (C) IS FASTER THROUGH THE HAIRPIN AT TURN 7.`],_v=class{constructor(e,t,n){this.root=e,this.settings=t,this.cb=n||{},this.tvMode=document.documentElement.classList.contains(`tv-mode`),this.onTouch=null,this.modalType=null,this.touchVisible=!1,this._tipIndex=0,this._build(),this._bind(),this._applySettingsToForm(),this._showTip(!0),this._tipTimer=setInterval(()=>this._showTip(!1),4200),this.isTouchDevice=window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches}_build(){let e=i.map(e=>`<button class="swatch" data-paint="${e.id}" style="--sw:${e.swatch}" title="${e.name}" aria-label="${e.name}"></button>`).join(``);this.root.innerHTML=`
      <div id="loading" class="loading-screen">
        <div class="loading-bg"></div>
        <div class="loading-grid"></div>
        <div class="loading-inner">
          <div class="loading-kicker">HALCYON CITY PRESENTS</div>
          <div class="loading-logo">KRACE<small>AFTER HOURS</small></div>
          <div class="loading-sub" id="loading-status">ESTABLISHING UPLINK TO HALCYON CITY</div>
          <div class="loading-bar"><i id="loading-fill"></i></div>
          <div class="loading-row"><span id="loading-pct">0%</span><span class="loading-tip" id="loading-tip"></span></div>
        </div>
        <div class="loading-foot">VANTA R9 · 640 HP · HALCYON LOOP · 3.81 KM · NIGHT RUN${this.tvMode?` · VIDAA TV EDITION`:``}</div>
      </div>

      <div id="menu" class="screen menu hidden">
        <div class="menu-shade"></div>
        <header class="topbar">
          <div class="logo">KRACE<small>AFTER HOURS</small></div>
          <nav class="topnav">
            <button class="nav-btn" data-open="garage">${hv.gear}<span>GARAGE</span></button>
            <button class="nav-btn" data-open="controls">${hv.pad}<span>CONTROLS</span></button>
            <button class="nav-btn" data-open="settings">${hv.gear}<span>SETTINGS</span></button>
            <button class="icon-btn" id="btn-sound" title="Mute / unmute (M)">${hv.sound}</button>
          </nav>
        </header>

        <section class="menu-hero">
          <div class="kicker"><i></i> HALCYON CITY · NIGHT DISTRICT · 02:14 AM</div>
          <h1>OWN THE<br><em>MIDNIGHT.</em></h1>
          <p class="lead"><span id="lead-laps-word">Three</span> laps of wet neon asphalt. Seven rivals. One 640-horsepower prototype built to bend the skyline. Flick the rear out, ride the redline, and leave the city chasing your tail-lights.</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-xl" data-action="start">${hv.play}<span>START RACE</span>${hv.arrow}</button>
            <button class="btn btn-ghost" data-open="garage"><span>GARAGE</span></button>
            <button class="btn btn-ghost" data-open="controls"><span>HOW TO PLAY</span></button>
          </div>
          <div class="hero-meta">
            <div><span>TRACK</span><b>HALCYON LOOP</b></div>
            <div><span>LENGTH</span><b>3.81 KM</b></div>
            <div><span>GRID</span><b>8 RACERS</b></div>
            <div><span>FORMAT</span><b><i id="meta-laps">3</i> LAPS</b></div>
            <div><span>DIFFICULTY</span><b id="meta-difficulty">PRO</b></div>
          </div>
        </section>

        <aside class="garage-card glass">
          <div class="garage-head">
            <div><span class="micro">FEATURED MACHINE</span><h3>VANTA <em>R9</em></h3></div>
            <span class="badge">HYPERCAR</span>
          </div>
          <div class="spec-grid">
            <div class="spec"><span>POWER</span><b>640 <small>HP</small></b></div>
            <div class="spec"><span>0–100 KM/H</span><b>3.1 <small>S</small></b></div>
            <div class="spec"><span>TOP SPEED</span><b>355 <small>KM/H</small></b></div>
            <div class="spec"><span>DRIVETRAIN</span><b>RWD</b></div>
          </div>
          <div class="paint-row">
            <div class="paint-label"><span class="micro">PAINT</span><b id="paint-name">SOLAR FLARE</b></div>
            <div class="swatches">${e}</div>
          </div>
        </aside>

        <footer class="menu-foot">
          <div class="now-playing"><div class="eq"><i></i><i></i><i></i><i></i></div><div><span class="micro">NOW PLAYING</span><b>MIDNIGHT CIRCUIT</b><em>original soundtrack · 118 BPM</em></div></div>
          <div class="press-enter">${this.tvMode?`<kbd>OK</kbd> SELECT <i></i> <kbd>◀ ▶ ▲ ▼</kbd> NAVIGATE`:`<kbd>ENTER</kbd> START RACE <i></i> <kbd>M</kbd> MUTE`}</div>
        </footer>
      </div>

      <div id="pause" class="screen overlay hidden">
        <div class="modal-backdrop"></div>
        <div class="pause-panel glass">
          <span class="micro">RACE ON HOLD</span>
          <h2>PAUSED</h2>
          <div class="pause-stats" id="pause-stats"></div>
          <div class="pause-actions">
            <button class="btn btn-primary" data-action="resume">${hv.play}<span>RESUME</span></button>
            <button class="btn btn-ghost" data-action="restart"><span>RESTART RACE</span></button>
            <button class="btn btn-ghost" data-open="settings"><span>SETTINGS</span></button>
            <button class="btn btn-ghost" data-action="quit"><span>QUIT TO MENU</span></button>
          </div>
          <div class="pause-hint">${this.tvMode?`<kbd>BACK</kbd> RESUME · <kbd>▲ ▼ ◀ ▶</kbd> NAVIGATE · <kbd>OK</kbd> SELECT`:`<kbd>ESC</kbd> RESUME · <kbd>M</kbd> MUTE`}</div>
        </div>
      </div>

      <div id="results" class="screen overlay hidden">
        <div class="modal-backdrop"></div>
        <div class="results-panel">
          <div class="results-left">
            <span class="micro">HALCYON LOOP · <i id="res-laps">3</i> <span id="res-laps-label">LAPS</span> · <i id="res-difficulty">PRO</i></span>
            <div class="results-place"><span id="res-pos">P1</span><small>/ <i id="res-total">8</i></small></div>
            <h2 id="res-title">RACE COMPLETE</h2>
            <p id="res-sub">Halcyon City is yours tonight.</p>
            <div class="res-time"><span>FINISH TIME</span><b id="res-time">0:00.00</b></div>
            <div class="res-stats" id="res-stats"></div>
            <div class="res-actions">
              <button class="btn btn-primary" data-action="again">${hv.play}<span>RACE AGAIN</span></button>
              <button class="btn btn-ghost" data-action="results-garage"><span>GARAGE</span></button>
              <button class="btn btn-ghost" data-action="quit"><span>MAIN MENU</span></button>
            </div>
          </div>
          <div class="results-right glass">
            <div class="standings-head"><span class="micro">FINAL CLASSIFICATION</span><span class="micro">TIME / GAP</span></div>
            <div class="standings" id="res-standings"></div>
          </div>
        </div>
      </div>

      <div id="modal" class="modal hidden">
        <div class="modal-backdrop" data-close="1"></div>
        <div class="modal-panel glass" id="modal-panel"></div>
      </div>

      <div id="touch" class="touch-ui hidden">
        <div class="touch-left">
          <button class="touch-btn" data-touch="left" aria-label="Steer left">◀</button>
          <button class="touch-btn" data-touch="right" aria-label="Steer right">▶</button>
        </div>
        <div class="touch-right">
          <button class="touch-btn small" data-touch="handbrake">DRIFT</button>
          <button class="touch-btn small nitro" data-touch="nitro">NITRO</button>
          <button class="touch-btn small" data-touch="brake">BRAKE</button>
          <button class="touch-btn gas" data-touch="throttle">GAS</button>
        </div>
      </div>
    `;let t=`loading.loading-status.loading-fill.loading-pct.loading-tip.menu.pause.results.modal.modal-panel.touch.btn-sound.paint-name.meta-laps.meta-difficulty.lead-laps-word.pause-stats.res-pos.res-total.res-title.res-sub.res-time.res-stats.res-standings.res-laps.res-laps-label.res-difficulty`.split(`.`);this.el={};for(let e of t)this.el[e]=this.root.querySelector(`#`+e)}_bind(){this.root.addEventListener(`click`,e=>{var t,n,r,i,a,o,s,c;let l=e.target.closest(`[data-action],[data-open],[data-paint],[data-close],[data-tab],[data-stab]`);if(!l)return;if((t=(n=this.cb).onClickSound)==null||t.call(n),l.dataset.close){this.closeModal();return}if(l.dataset.paint){this._selectPaint(l.dataset.paint);return}if(l.dataset.stab){this._switchSettingsTab(l.dataset.stab,!0);return}if(l.dataset.tab){this._setSetting(l.dataset.tab,l.dataset.value);return}if(l.dataset.open){this.openModal(l.dataset.open);return}let u=l.dataset.action;if(u){if(u===`start`||u===`again`)(r=(i=this.cb).onStartRace)==null||r.call(i);else if(u===`resume`)(a=(o=this.cb).onResume)==null||a.call(o);else if(u===`restart`)(s=(c=this.cb).onRestart)==null||s.call(c);else if(u===`quit`){var d,f;this.closeModal(),(d=(f=this.cb).onQuit)==null||d.call(f)}else if(u===`results-garage`){var p,m;this.closeModal(),(p=(m=this.cb).onQuit)==null||p.call(m,`garage`)}}}),this.el[`btn-sound`].addEventListener(`click`,()=>this.toggleMute()),this.el.modal.addEventListener(`input`,e=>{let t=e.target;if(t.matches(`input[type=range][data-setting]`)){let e=t.dataset.setting,n=Number(t.value)/100;this._setSetting(e,n),this._updateRangeFill(t)}});let e=this.el.touch;for(let t of e.querySelectorAll(`[data-touch]`)){let e=t.dataset.touch,n=n=>{var r;t.classList.toggle(`active`,n),(r=this.onTouch)==null||r.call(this,e,n)};t.addEventListener(`pointerdown`,e=>{var r;e.preventDefault(),(r=t.setPointerCapture)==null||r.call(t,e.pointerId),n(!0)}),t.addEventListener(`pointerup`,e=>{e.preventDefault(),n(!1)}),t.addEventListener(`pointercancel`,()=>n(!1)),t.addEventListener(`lostpointercapture`,()=>n(!1))}}setProgress(e,t){let n=Math.round(Q(e,0,1)*100);this.el[`loading-fill`].style.width=n+`%`,this.el[`loading-pct`].textContent=n+`%`,t&&(this.el[`loading-status`].textContent=t)}finishLoading(){this.setProgress(1,`WELCOME TO HALCYON CITY`),setTimeout(()=>{this.el.loading.classList.add(`done`),setTimeout(()=>{this.el.loading.style.display=`none`},750)},250)}_showTip(e){this._tipIndex=e?0:(this._tipIndex+1)%gv.length;let t=this.el[`loading-tip`];t.style.opacity=0,setTimeout(()=>{t.textContent=gv[this._tipIndex],t.style.opacity=1},240)}showMenu(){this.el.menu.classList.remove(`hidden`),this.el.results.classList.add(`hidden`),this.el.pause.classList.add(`hidden`),this.closeModal(),this.setTouch(!1)}hideMenu(){this.el.menu.classList.add(`hidden`),this.closeModal()}showPause(e){this.el.pause.classList.remove(`hidden`),e&&this.el[`pause-stats`]&&(this.el[`pause-stats`].innerHTML=`
        <div><span class="micro">POSITION</span><b>P${e.position} <small>/ ${e.total}</small></b></div>
        <div><span class="micro">LAP</span><b>${e.lap} <small>/ ${e.laps}</small></b></div>
        <div><span class="micro">RACE TIME</span><b>${dv(e.raceTime)}</b></div>`)}hidePause(){this.el.pause.classList.add(`hidden`)}showResults(e){this.el.results.classList.remove(`hidden`),this.el.pause.classList.add(`hidden`),this.el[`res-pos`].textContent=`P`+e.position,this.el[`res-total`].textContent=e.totalRacers,this.el[`res-laps`].textContent=e.laps,this.el[`res-laps-label`].textContent=e.laps===1?`LAP`:`LAPS`,this.el[`res-difficulty`].textContent=e.difficulty.toUpperCase();let t=e.position===1;this.el[`res-title`].textContent=t?`HALCYON IS YOURS`:e.position<=3?`ON THE PODIUM`:`RACE COMPLETE`,this.el[`res-sub`].textContent=t?`Untouchable on the wet asphalt. The city will remember that lap.`:e.position<=3?`A hard-earned podium under the neon. The gap up front is only a heartbeat.`:`The night is young and the loop is still hungry. Tune the line, find the drifts, go again.`,this.el[`res-time`].textContent=dv(e.finishTime),this.el[`res-stats`].innerHTML=`
      <div class="res-stat"><span>BEST LAP</span><b>${dv(e.bestLap)}</b></div>
      <div class="res-stat"><span>TOP SPEED</span><b>${Math.round(e.topSpeed)} <small>KM/H</small></b></div>
      <div class="res-stat"><span>DRIFT BANK</span><b>${Math.round(e.driftBank).toLocaleString()}</b></div>
      <div class="res-stat"><span>NEAR MISSES</span><b>${e.nearMisses}</b></div>`;let n=e.standings.map(e=>{let t=e.isPlayer||e.position===1?dv(e.time):e.gap!==null&&e.gap!==void 0?`+`+e.gap.toFixed(2)+`s`:`—`;return`<div class="standing-row ${e.isPlayer?`me`:``}">
        <span class="st-pos">${e.position}</span>
        <i class="st-color" style="background:${e.color}"></i>
        <span class="st-name">${e.name}${e.isPlayer?` <em>YOU</em>`:``}</span>
        <span class="st-gap">${t}</span>
      </div>`}).join(``);this.el[`res-standings`].innerHTML=n,this._resultsVisible=!0}hideResults(){this.el.results.classList.add(`hidden`),this._resultsVisible=!1}get resultsVisible(){return!!this._resultsVisible}openModal(e){this.closeModal(!0),this.modalType=e;let t=this.el[`modal-panel`];if(e===`settings`?t.innerHTML=this._settingsHTML():e===`controls`?t.innerHTML=this._controlsHTML():e===`garage`&&(t.innerHTML=this._garageHTML()),this.el.modal.classList.remove(`hidden`),e===`settings`){for(let e of t.querySelectorAll(`input[type=range]`))this._updateRangeFill(e);this.tvMode&&this._switchSettingsTab(`audio`,!1)}}_switchSettingsTab(e,t){let n=this.el[`modal-panel`];n&&(n.querySelectorAll(`[data-stab]`).forEach(t=>t.classList.toggle(`active`,t.dataset.stab===e)),n.querySelectorAll(`.settings-col`).forEach(t=>t.classList.toggle(`tv-active`,t.dataset.col===e)),t&&this.tvMode&&setTimeout(()=>{let e=n.querySelector(`.settings-col.tv-active`);if(!e)return;let t=e.querySelector(`input[type="range"], .seg-btn.active, button`);t&&t.focus({preventScroll:!0})},20))}closeModal(e=!1){if(!this.el.modal.classList.contains(`hidden`)&&(this.el.modal.classList.add(`hidden`),!e)){var t,n;let e=this.modalType;this.modalType=null,(t=(n=this.cb).onModalClose)==null||t.call(n,e)}}get modalOpen(){return!this.el.modal.classList.contains(`hidden`)}_settingsHTML(){let e=this.settings,t=(t,n)=>`<div class="setting-row"><label>${n}</label><div class="slider-wrap"><input type="range" min="0" max="100" step="1" data-setting="${t}" value="${Math.round((e[t]??0)*100)}"><b data-val="${t}">${Math.round((e[t]??0)*100)}</b></div></div>`,n=(t,n)=>`<div class="seg">${n.map(([n,r])=>`<button class="seg-btn ${String(e[t])===String(n)?`active`:``}" data-tab="${t}" data-value="${n}">${r}</button>`).join(``)}</div>`,r=(t,n)=>`<button class="toggle-row" data-tab="${t}" data-value="${!e[t]}"><span>${n}</span><i class="toggle ${e[t]?`on`:``}"></i></button>`,i=this.tvMode?[[`low`,`PERFORMANCE`],[`medium`,`BALANCED`],[`high`,`CINEMATIC`]]:[[`low`,`LOW`],[`medium`,`MED`],[`high`,`HIGH`]];return`<div class="modal-head"><div><span class="micro">SYSTEM</span><h3>SETTINGS</h3></div><button class="icon-btn" data-close="1">${hv.close}</button></div>
      ${this.tvMode?`<div class="settings-tabs" role="tablist"><button class="settings-tab active" data-stab="audio" role="tab">AUDIO</button><button class="settings-tab" data-stab="race" role="tab">RACE &amp; VIDEO</button></div>`:``}
      <div class="settings-grid">
        <div class="settings-col${this.tvMode?` tv-active`:``}" data-col="audio">
          <h4>AUDIO</h4>
          ${t(`master`,`MASTER VOLUME`)}
          ${t(`music`,`SOUNDTRACK`)}
          ${t(`engine`,`ENGINE & INTAKE`)}
          ${t(`sfx`,`TYRES & EFFECTS`)}
        </div>
        <div class="settings-col" data-col="race">
          <h4>RACE</h4>
          <div class="setting-row"><label>DIFFICULTY</label>${n(`difficulty`,[[`rookie`,`ROOKIE`],[`pro`,`PRO`],[`legend`,`LEGEND`]])}</div>
          <div class="setting-row"><label>RACE LAPS</label>${n(`laps`,[[2,`2 LAPS`],[3,`3 LAPS`],[5,`5 LAPS`]])}</div>
          <div class="setting-row"><label>GRAPHICS QUALITY${this.tvMode?` · TV RENDER`:``}</label>${n(`quality`,i)}</div>
          ${r(`rain`,`RAIN & WET WEATHER`)}
          ${r(`cameraShake`,`CAMERA SHAKE`)}
        </div>
      </div>
      <div class="modal-foot">${this.tvMode?`Performance: 540p direct. Balanced: 720p-class with light post FX. Cinematic: up to 1080p with bloom. The TV edition also lowers resolution automatically if frames run slow.`:`Settings save automatically to this browser.`} <button class="btn btn-primary btn-sm" data-close="1"><span>DONE</span></button></div>`}_controlsHTML(){return this.tvMode?this._tvControlsHTML():`<div class="modal-head"><div><span class="micro">DRIVER BRIEFING</span><h3>CONTROLS</h3></div><button class="icon-btn" data-close="1">${hv.close}</button></div>
      <div class="controls-grid">
        <div class="key-table">${[[`W / ↑`,`Throttle`],[`S / ↓`,`Brake / reverse`],[`A D / ← →`,`Steer`],[`SPACE`,`Handbrake — flick to start a drift`],[`SHIFT`,`Nitrous (drains the blue tank)`],[`C`,`Cycle camera: chase / far / bumper`],[`R`,`Reset car onto the track`],[`ESC or P`,`Pause race`],[`ENTER`,`Start race from menu`],[`M`,`Mute / unmute`]].map(([e,t])=>`<div class="key-row"><span class="keys">${e.split(` `).map(e=>e===`/`?`<i>/</i>`:`<kbd>${e}</kbd>`).join(``)}</span><span>${t}</span></div>`).join(``)}</div>
        <div class="tips-col">
          <h4>HOW TO DRIVE HALCYON</h4>
          <p><b>Trail-brake into corners.</b> Release throttle, tap <kbd>S</kbd>, then roll back onto <kbd>W</kbd> as the apex opens. The R9 rewards smooth hands.</p>
          <p><b>Drift for nitro.</b> Hold <kbd>SPACE</kbd> with steering at 80+ km/h to break rear traction, release and hold throttle to carry the slide. The meter feeds your nitro tank.</p>
          <p><b>Use the whole road.</b> Orange-topped barriers and amber LEDs mark the edge. Cutting too close scrubs speed — brushing them throws sparks but costs momentum.</p>
          <p><b>Gamepad supported:</b> RT throttle, LT brake, left stick steer, A handbrake, B nitrous, X reset, Y camera.</p>
        </div>
      </div>
      <div class="modal-foot">Every 3D asset in this game — car, city, track, lighting meshes — was modelled procedurally in Blender. <button class="btn btn-primary btn-sm" data-close="1"><span>GOT IT</span></button></div>`}_tvControlsHTML(){return`<div class="modal-head"><div><span class="micro">DRIVER BRIEFING · TV REMOTE</span><h3>CONTROLS</h3></div><button class="icon-btn" data-close="1">${hv.close}</button></div>
      <div class="controls-grid">
        <div class="key-table">${[[`▲`,`Throttle`],[`▼`,`Brake / reverse`],[`◀ ▶`,`Steer`],[`OK`,`Nitrous (hold) — drains the blue tank`],[`RED / 1`,`Handbrake — flick into a drift`],[`GREEN / 2`,`Cycle camera: chase / far / bumper`],[`YELLOW / 3`,`Reset car onto the track`],[`BLUE / 4`,`Nitrous (alternate button)`],[`BACK`,`Pause / resume / step back through menus`],[`PLAY / PAUSE`,`Pause or resume a race`],[`◀ ▶ ▲ ▼ + OK`,`Navigate menus, settings, garage and results`]].map(([e,t])=>`<div class="key-row"><span class="keys">${e.split(` `).map(e=>e===`/`?`<i>/</i>`:e===`+`?`<i>+</i>`:`<kbd>${e}</kbd>`).join(``)}</span><span>${t}</span></div>`).join(``)}</div>
        <div class="tips-col">
          <h4>RACING WITH THE TV REMOTE</h4>
          <p><b>Hold ▲ to accelerate.</b> Tap <kbd>▼</kbd> to brake, or hold it at a standstill to reverse. <kbd>◀</kbd> <kbd>▶</kbd> steer with speed-sensitive lock, so gentle taps are best in fast corners.</p>
          <p><b>Drift with RED (or 1).</b> Hold <kbd>RED</kbd> while steering at 80+ km/h to break rear grip, release and keep <kbd>▲</kbd> held to carry the slide. It also refills your nitrous tank.</p>
          <p><b>Nitrous with OK (or BLUE / 4).</b> Use it on the long back straight. Drifting, near misses and slipstreaming refill the tank.</p>
          <p><b>Back pauses anywhere.</b> Press <kbd>BACK</kbd> during a race to pause, open settings, restart or quit. Menus are fully remote-navigable with the arrow keys and <kbd>OK</kbd>.</p>
          <p><b>Picture modes:</b> Performance, Balanced and Cinematic are in Settings. The game also lowers internal resolution automatically if your TV needs more headroom.</p>
        </div>
      </div>
      <div class="modal-foot">KRACE TV edition targets Hisense VIDAA U6 and newer (Chromium 88+; VIDAA 9 / Chromium 111 recommended). <button class="btn btn-primary btn-sm" data-close="1"><span>GOT IT</span></button></div>`}_garageHTML(){let e=a[this.settings.paint]||i[0],t=i.map(t=>`<button class="swatch big ${t.id===e.id?`active`:``}" data-paint="${t.id}" style="--sw:${t.swatch}" title="${t.name}"></button>`).join(``);return`<div class="modal-head"><div><span class="micro">HALCYON MOTORWORKS</span><h3>GARAGE <em>// VANTA R9</em></h3></div><button class="icon-btn" data-close="1">${hv.close}</button></div>
      <div class="garage-modal-grid">
        <div class="garage-specs">
          <div class="spec-big"><span>TWIN-TURBO V8 HYBRID</span><b>640 <small>HP</small></b><i>torque-vectored rear drive · 8 800 rpm redline</i></div>
          ${[[`ACCELERATION`,.92,`0–100 in 3.1s`],[`TOP SPEED`,.86,`355 km/h with nitrous`],[`GRIP`,.84,`1.30 lateral g`],[`DRIFT`,.9,`handbrake-biased, throttle-sustained`]].map(([e,t,n])=>`<div class="bar-row"><div class="bar-top"><span>${e}</span><em>${n}</em></div><div class="bar"><i style="width:${t*100}%"></i></div></div>`).join(``)}
          <p class="garage-note">A mid-engined, rear-drive prototype from Halcyon Motorworks. Hand-built in Blender, tuned for wet city streets and very late nights.</p>
        </div>
        <div class="garage-paints">
          <span class="micro">PAINTWORK</span>
          <h4 id="garage-paint-name">${e.name.toUpperCase()}</h4>
          <div class="swatches big">${t}</div>
          <div class="garage-current" id="garage-paint-preview" style="--sw:${e.swatch}"><i></i><span>${e.id.toUpperCase()}-01</span></div>
          <div class="modal-foot inner"><button class="btn btn-primary btn-sm" data-close="1"><span>BACK TO THE NIGHT</span></button></div>
        </div>
      </div>`}_updateRangeFill(e){let t=Number(e.value);e.style.setProperty(`--val`,t+`%`);let n=this.el[`modal-panel`].querySelector(`[data-val="${e.dataset.setting}"]`);n&&(n.textContent=String(t))}_applySettingsToForm(){let e=this.settings;if(this.root.querySelectorAll(`.seg-btn`).forEach(t=>t.classList.toggle(`active`,String(e[t.dataset.tab])===String(t.dataset.value))),this.root.querySelectorAll(`.toggle-row`).forEach(t=>{let n=t.querySelector(`.toggle`);n&&n.classList.toggle(`on`,!!e[t.dataset.tab])}),this.modalType===`settings`)for(let t of this.el[`modal-panel`].querySelectorAll(`input[type=range]`)){let n=t.dataset.setting;t.value=Math.round((e[n]??0)*100),this._updateRangeFill(t)}this.el[`meta-laps`].textContent=e.laps,this.el[`meta-difficulty`].textContent=String(e.difficulty).toUpperCase();let t={1:`One`,2:`Two`,3:`Three`,4:`Four`,5:`Five`,6:`Six`};this.el[`lead-laps-word`]&&(this.el[`lead-laps-word`].textContent=t[e.laps]||String(e.laps))}_setSetting(e,t){var n,r;let i=t;e===`laps`&&(i=Number(t)),typeof this.settings[e]==`boolean`&&(i=t===!0||t===`true`),(e===`cameraShake`||e===`rain`)&&(i=t===!0||t===`true`),this.settings[e]=i,mv(this.settings),(n=(r=this.cb).onSettingsChange)==null||n.call(r,this.settings,e),this._applySettingsToForm(),this.modalType===`garage`&&this._refreshGarage()}_selectPaint(e){var t,n;if(!a[e])return;this.settings.paint=e,mv(this.settings),this.root.querySelectorAll(`[data-paint]`).forEach(t=>t.classList.toggle(`active`,t.dataset.paint===e));let r=a[e];this.el[`paint-name`].textContent=r.name.toUpperCase(),(t=(n=this.cb).onPaintChange)==null||t.call(n,r),this.modalType===`garage`&&this._refreshGarage()}_refreshGarage(){let e=a[this.settings.paint]||i[0],t=this.el[`modal-panel`].querySelector(`#garage-paint-name`);t&&(t.textContent=e.name.toUpperCase());let n=this.el[`modal-panel`].querySelector(`#garage-paint-preview`);n&&(n.style.setProperty(`--sw`,e.swatch),n.querySelector(`span`).textContent=e.id.toUpperCase()+`-01`),this.el[`modal-panel`].querySelectorAll(`[data-paint]`).forEach(t=>t.classList.toggle(`active`,t.dataset.paint===e.id))}syncPaint(e){this.root.querySelectorAll(`[data-paint]`).forEach(t=>t.classList.toggle(`active`,t.dataset.paint===e));let t=a[e]||i[0];this.el[`paint-name`].textContent=t.name.toUpperCase()}toggleMute(){let e=this.settings;e.master>.001?(this._lastMaster=e.master,this._setSetting(`master`,0)):this._setSetting(`master`,this._lastMaster||.85)}setSoundIcon(e){this.el[`btn-sound`].innerHTML=e?hv.mute:hv.sound,this.el[`btn-sound`].classList.toggle(`muted`,e)}setTouch(e){this.touchVisible=e&&this.isTouchDevice,this.el.touch.classList.toggle(`hidden`,!this.touchVisible)}},vv=150,yv=130,bv=86,xv=148,Sv=244,Cv=9e3;function wv(e,t,n,r){let i=r*Math.PI/180;return[e+Math.cos(i)*n,t+Math.sin(i)*n]}function Tv(e,t,n,r,i){let[a,o]=wv(e,t,n,r),[s,c]=wv(e,t,n,i),l=+(i-r>180);return`M ${a.toFixed(2)} ${o.toFixed(2)} A ${n} ${n} 0 ${l} 1 ${s.toFixed(2)} ${c.toFixed(2)}`}var Ev=class{constructor(e,t){this.root=e,this.track=t,this.el={},this._cache={},this._announceTimer=null,this._driftHideTimer=null,this._feed=[],this._minimapDpr=1,this.tvMode=document.documentElement.classList.contains(`tv-mode`),this.nitroKeyLabel=this.tvMode?`OK`:`SHIFT`,this._build(),this._buildGauge(),this._buildMinimap()}_q(e){return this.root.querySelector(`#`+e)}_build(){this.root.innerHTML=`
      <div class="hud-layer hidden" id="hud">
        <div class="hud-tl hud-card">
          <div class="pos-block">
            <div class="micro">POSITION</div>
            <div class="pos-line"><span id="hud-pos">6</span><span class="pos-of">/ <span id="hud-pos-total">8</span></span></div>
          </div>
          <div class="hud-sep"></div>
          <div class="lap-block">
            <div class="lap-top">
              <div><div class="micro">LAP</div><div class="lap-line"><span id="hud-lap">1</span><span class="pos-of">/ <span id="hud-laps">3</span></span></div></div>
              <div class="time-col">
                <div class="time-row"><span class="micro">RACE TIME</span><b id="hud-time">0:00.00</b></div>
                <div class="time-row"><span class="micro">BEST LAP</span><b id="hud-best" class="accent">--:--.--</b></div>
              </div>
            </div>
          </div>
        </div>

        <div class="hud-tr">
          <div class="minimap-card hud-card">
            <div class="minimap-head"><span>HALCYON LOOP</span><em>3.81 KM</em></div>
            <canvas id="minimap-canvas"></canvas>
          </div>
        </div>

        <div class="hud-center">
          <div id="hud-announce" class="announce"><b></b><span></span></div>
          <div id="hud-countdown" class="countdown"></div>
          <div id="hud-wrongway" class="wrongway"><span>!</span> WRONG WAY <span>!</span></div>
        </div>

        <div class="hud-bl">
          <div class="feed" id="hud-feed"></div>
          <div class="drift-card hud-card" id="hud-drift">
            <div class="drift-head">
              <span class="drift-label">DRIFT</span>
              <span class="drift-angle" id="hud-drift-angle">0°</span>
              <b class="drift-score" id="hud-drift-score">0</b>
            </div>
            <div class="drift-bar"><i id="hud-drift-bar"></i></div>
            <div class="drift-bank"><span>DRIFT BANK</span><b id="hud-drift-total">0</b></div>
          </div>
          <div class="car-id"><i class="car-dot" id="hud-paint-dot"></i><b>VANTA R9</b><em>// HALCYON NIGHT RUN</em></div>
        </div>

        <div class="hud-br">
          <div class="speedo" id="speedo">
            <div class="speedo-glow"></div>
            <svg class="tach" viewBox="0 0 300 238" aria-hidden="true"></svg>
            <div class="speed-center"><span class="speed-num" id="hud-speed">0</span><span class="speed-unit">KM/H</span></div>
            <div class="gear-pill"><span>GEAR</span><b id="hud-gear">1</b></div>
            <div class="nitro-row">
              <div class="nitro-top"><span>NITRO</span><em id="hud-nitro-hint">SHIFT</em></div>
              <div class="nitro-track"><i id="hud-nitro-bar"></i><div class="nitro-ticks"></div></div>
            </div>
          </div>
        </div>

        <div class="hud-hints" id="hud-hints">
          ${document.documentElement.classList.contains(`tv-mode`)?`<span><kbd>▲</kbd> GAS</span><span><kbd>▼</kbd> BRAKE</span><span><kbd>◀</kbd><kbd>▶</kbd> STEER</span><span><kbd class="k-ok">OK</kbd> NITRO</span><span><kbd class="k-red">RED</kbd> DRIFT</span><span><kbd>BACK</kbd> PAUSE</span>`:`<span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> DRIVE</span><span><kbd>SPACE</kbd> DRIFT</span><span><kbd>SHIFT</kbd> NITRO</span><span><kbd>C</kbd> CAMERA</span><span><kbd>R</kbd> RESET</span><span><kbd>ESC</kbd> PAUSE</span>`}
        </div>
      </div>`;for(let e of[`hud`,`hud-pos`,`hud-pos-total`,`hud-lap`,`hud-laps`,`hud-time`,`hud-best`,`hud-feed`,`hud-drift`,`hud-drift-angle`,`hud-drift-score`,`hud-drift-bar`,`hud-drift-total`,`hud-paint-dot`,`hud-speed`,`hud-gear`,`hud-nitro-bar`,`hud-nitro-hint`,`hud-announce`,`hud-countdown`,`hud-wrongway`,`hud-hints`,`speedo`,`minimap-canvas`])this.el[e]=this._q(e);this.el.feed=this.el[`hud-feed`],this.el.announce=this.el[`hud-announce`],this.el.countdown=this.el[`hud-countdown`],this.el.wrongway=this.el[`hud-wrongway`],this.el.drift=this.el[`hud-drift`]}_buildGauge(){let e=this.root.querySelector(`.tach`),t=(e,t={})=>{let n=document.createElementNS(`http://www.w3.org/2000/svg`,e);for(let e in t)n.setAttribute(e,t[e]);return n};e.innerHTML=``;let n=t(`defs`);n.innerHTML=`
      <linearGradient id="rpmGrad" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#1bc9ff"/><stop offset="55%" stop-color="#ffb02e"/><stop offset="100%" stop-color="#ff3d2e"/>
      </linearGradient>
      <radialGradient id="dialGlow" cx="50%" cy="55%" r="55%">
        <stop offset="0%" stop-color="rgba(40,60,110,0.40)"/><stop offset="100%" stop-color="rgba(5,8,16,0)"/>
      </radialGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`,e.appendChild(n),e.appendChild(t(`circle`,{cx:vv,cy:yv,r:112,fill:`url(#dialGlow)`})),e.appendChild(t(`path`,{d:Tv(vv,yv,bv,xv,392),fill:`none`,stroke:`rgba(160,185,230,0.16)`,"stroke-width":9,"stroke-linecap":`round`})),e.appendChild(t(`path`,{d:Tv(vv,yv,bv,354.0444444444445,392),fill:`none`,stroke:`rgba(255,55,60,0.42)`,"stroke-width":9,"stroke-linecap":`round`}));for(let n=0;n<=9;n++){let r=xv+n/9*Sv,[i,a]=wv(vv,yv,81,r),[o,s]=wv(vv,yv,73,r);e.appendChild(t(`line`,{x1:i,y1:a,x2:o,y2:s,stroke:n>=8?`rgba(255,90,90,0.85)`:`rgba(205,220,245,0.6)`,"stroke-width":2,"stroke-linecap":`round`}));let[c,l]=wv(vv,yv,101,r),u=t(`text`,{x:c,y:l+4,"text-anchor":`middle`,fill:n>=8?`rgba(255,120,120,0.95)`:`rgba(205,220,244,0.72)`,"font-size":12.5,"font-family":`Rajdhani, sans-serif`,"font-weight":700});if(u.textContent=String(n),e.appendChild(u),n<9){let r=xv+Sv*((n+.5)/9),[i,a]=wv(vv,yv,81,r),[o,s]=wv(vv,yv,77,r);e.appendChild(t(`line`,{x1:i,y1:a,x2:o,y2:s,stroke:`rgba(190,205,235,0.38)`,"stroke-width":1.4}))}}let r=t(`path`,{d:Tv(vv,yv,bv,xv,392),fill:`none`,stroke:`url(#rpmGrad)`,"stroke-width":9,"stroke-linecap":`round`,pathLength:100,"stroke-dasharray":`0 100`,filter:`url(#glow)`});e.appendChild(r),e.appendChild(t(`path`,{d:Tv(vv,yv,64,158,382),fill:`none`,stroke:`rgba(150,180,230,0.14)`,"stroke-width":1.2}));let i=t(`g`,{});i.appendChild(t(`line`,{x1:vv,y1:yv,x2:vv,y2:68,stroke:`#ff7a24`,"stroke-width":2.6,"stroke-linecap":`round`,filter:`url(#glow)`})),i.appendChild(t(`circle`,{cx:vv,cy:yv,r:3.6,fill:`#ff8a3a`,opacity:`0.55`})),e.appendChild(i),this.el.rpmArc=r,this.el.needle=i}_buildMinimap(){let e=this.el[`minimap-canvas`],t=Math.min(window.devicePixelRatio||1,2);this._minimapDpr=t,e.width=216*t,e.height=158*t,e.style.width=`216px`,e.style.height=`158px`;let n=this.track.samples.map(e=>e.x),r=this.track.samples.map(e=>e.z),i=Math.min(...n),a=Math.max(...n),o=Math.min(...r),s=Math.max(...r);i-=30,a+=30,o-=30,s+=30;let c=Math.min(216/(a-i),158/(s-o)),l=(216-(a-i)*c)/2,u=(158-(s-o)*c)/2;this._map=(e,t)=>[l+(e-i)*c,u+(t-o)*c];let d=document.createElement(`canvas`);d.width=e.width,d.height=e.height;let f=d.getContext(`2d`);f.scale(t,t);let p=new Path2D;this.track.samples.forEach((e,t)=>{let[n,r]=this._map(e.x,e.z);t===0?p.moveTo(n,r):p.lineTo(n,r)}),p.closePath(),f.lineJoin=`round`,f.lineCap=`round`,f.strokeStyle=`rgba(3,6,14,0.85)`,f.lineWidth=9,f.stroke(p),f.strokeStyle=`rgba(125,155,205,0.42)`,f.lineWidth=4.2,f.stroke(p),f.strokeStyle=`rgba(225,238,255,0.28)`,f.lineWidth=1.2,f.stroke(p);let m=this.track.samples[0],[h,g]=this._map(m.x,m.z),_=m.nx,v=m.nz;f.strokeStyle=`#ffffff`,f.lineWidth=2.4,f.beginPath(),f.moveTo(...this._map(m.x+_*9,m.z+v*9)),f.lineTo(...this._map(m.x-_*9,m.z-v*9)),f.stroke(),f.strokeStyle=`rgba(255,140,40,0.7)`,f.lineWidth=1.4;for(let e of[1/3,2/3]){let t=this.track.sampleAt(this.track.length*e);f.beginPath(),f.moveTo(...this._map(t.x+t.nx*5,t.z+t.nz*5)),f.lineTo(...this._map(t.x-t.nx*5,t.z-t.nz*5)),f.stroke()}let y=this.track.sampleAt(this.track.length*.12),[b,x]=this._map(y.x,y.z);f.save(),f.translate(b,x),f.rotate(Math.atan2(y.tz,y.tx)),f.strokeStyle=`rgba(255,255,255,0.45)`,f.lineWidth=1.4,f.beginPath(),f.moveTo(-5,-4),f.lineTo(3,0),f.lineTo(-5,4),f.stroke(),f.restore(),this._mapBg=d,this._mapCtx=e.getContext(`2d`)}reset(){this._cache={},this.el.feed.innerHTML=``,this._feed=[],this.el[`hud-announce`].classList.remove(`show`),this.el[`hud-countdown`].classList.remove(`show`,`go`),this.el[`hud-wrongway`].classList.remove(`show`),this.el[`hud-drift`].classList.remove(`show`),this.el[`hud-countdown`].textContent=``,this._clearTimer&&clearTimeout(this._clearTimer),this._announceTimer&&clearTimeout(this._announceTimer),this.el[`hud-countdown`].classList.remove(`show`,`go`,`ready`,`pop`)}show(){this.el.hud.classList.remove(`hidden`)}hide(){this.el.hud.classList.add(`hidden`)}_set(e,t,n){this._cache[e]!==n&&(this._cache[e]=n,t.textContent=n)}update(e){let t=this.el;this._set(`pos`,t[`hud-pos`],String(e.position)),this._set(`posTotal`,t[`hud-pos-total`],String(e.totalRacers)),this._set(`lap`,t[`hud-lap`],String(e.lap)),this._set(`laps`,t[`hud-laps`],String(e.laps)),this._set(`time`,t[`hud-time`],dv(e.raceTime)),this._set(`best`,t[`hud-best`],dv(e.bestLap));let n=Math.round(Q(e.speedKph,0,999));this._cache.speed!==n&&(this._cache.speed=n,t[`hud-speed`].textContent=String(n));let r=e.speedKph<-.5?`R`:String(e.gear);this._cache.gear!==r&&(this._cache.gear=r,t[`hud-gear`].textContent=r,t[`hud-gear`].classList.remove(`shift`),t[`hud-gear`].offsetWidth,t[`hud-gear`].classList.add(`shift`));let i=Q(e.rpm/Cv,0,1)*100,a=Math.round(i*4)/4;if(this._cache.rpm!==a){this._cache.rpm=a,t.rpmArc.setAttribute(`stroke-dasharray`,`${a} 100`);let n=(xv+Sv*a/100)*Math.PI/180,r=t.needle.firstChild;r.setAttribute(`x2`,(vv+Math.cos(n)*66).toFixed(1)),r.setAttribute(`y2`,(yv+Math.sin(n)*66).toFixed(1)),t.speedo.classList.toggle(`redline`,e.rpm>7700)}t.speedo.classList.toggle(`nitro`,!!e.nitroActive);let o=Math.round(Q(e.nitro,0,1)*100);this._cache.nitro!==o&&(this._cache.nitro=o,t[`hud-nitro-bar`].style.width=o+`%`,t[`hud-nitro-bar`].classList.toggle(`low`,o<18)),t[`hud-nitro-hint`].textContent=e.nitroActive?`ENGAGED`:this.nitroKeyLabel;let s=e.drifting||e.driftIntensity>.04;if(t[`hud-drift`].classList.toggle(`show`,s),s){let n=Math.round(Math.abs(e.slipAngle*57.2958));this._set(`driftAngle`,t[`hud-drift-angle`],`${n}°`),this._set(`driftScore`,t[`hud-drift-score`],`+${Math.round(e.driftPending)}`),t[`hud-drift-bar`].style.width=`${Math.round(Q(e.driftIntensity,0,1)*100)}%`}this._set(`driftTotal`,t[`hud-drift-total`],String(Math.round(e.driftBank))),t[`hud-wrongway`].classList.toggle(`show`,!!e.wrongWay),this._drawMinimap(e)}_drawMinimap(e){let t=this._mapCtx,n=this._minimapDpr;if(!t)return;if(t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,t.canvas.width,t.canvas.height),t.drawImage(this._mapBg,0,0),t.setTransform(n,0,0,n,0,0),e.traffic)for(let n of e.traffic){let[e,r]=this._map(n.x,n.z);t.fillStyle=`rgba(150,165,190,0.65)`,t.beginPath(),t.arc(e,r,2.2,0,Math.PI*2),t.fill()}if(e.ai)for(let n of e.ai){let[e,r]=this._map(n.x,n.z);t.beginPath(),t.arc(e,r,n.finished?2.6:3.2,0,Math.PI*2),t.fillStyle=n.color,t.fill(),t.lineWidth=1,t.strokeStyle=`rgba(4,6,12,0.9)`,t.stroke()}let[r,i]=this._map(e.player.x,e.player.z),a=e.player.yaw;t.save(),t.translate(r,i),t.rotate(-a),t.shadowColor=`rgba(255,120,30,0.95)`,t.shadowBlur=10,t.fillStyle=`#ff7a22`,t.beginPath(),t.moveTo(0,-7.5),t.lineTo(5.2,5.5),t.lineTo(0,2.8),t.lineTo(-5.2,5.5),t.closePath(),t.fill(),t.shadowBlur=0,t.lineWidth=1.4,t.strokeStyle=`#fff5ea`,t.stroke(),t.restore()}setPaintDot(e){this.el[`hud-paint-dot`]&&(this.el[`hud-paint-dot`].style.background=e)}countdown(e,t=!1){let n=this.el[`hud-countdown`];n.textContent=e,n.classList.remove(`show`,`go`,`pop`,`ready`),n.offsetWidth,n.classList.add(`show`),e===`READY`?n.classList.add(`ready`):(n.classList.add(`pop`),t&&n.classList.add(`go`)),this._clearTimer&&clearTimeout(this._clearTimer),this._clearTimer=setTimeout(()=>n.classList.remove(`show`,`go`,`ready`,`pop`),e===`READY`?620:t?1050:780)}clearCountdown(){clearTimeout(this._clearTimer),this.el[`hud-countdown`].classList.remove(`show`,`go`,`ready`,`pop`)}announce(e,t=``,n=`orange`,r=1900){let i=this.el[`hud-announce`];i.querySelector(`b`).textContent=e,i.querySelector(`span`).textContent=t,i.dataset.tone=n,i.classList.remove(`show`),i.offsetWidth,i.classList.add(`show`),this._announceTimer&&clearTimeout(this._announceTimer),this._announceTimer=setTimeout(()=>i.classList.remove(`show`),r)}feed(e,t=``,n=`cyan`){let r=this.el.feed,i=document.createElement(`div`);for(i.className=`feed-item tone-${n}`,i.innerHTML=`<i></i><div><b>${e}</b><span>${t}</span></div>`,r.prepend(i);r.children.length>4;)r.removeChild(r.lastChild);setTimeout(()=>{i.classList.add(`out`),setTimeout(()=>i.remove(),450)},3800)}},ey={name:`Halcyon Loop`,length:3805.5929216018476,spacing:2.537061947734565,count:1500,halfWidth:9,shoulder:.7,sidewalk:3.6,barrierOffset:9.85,startIdx:1480,minRadius:37.63094248955333,p95Radius:93.0082748540358,maxCurvature:.026573876013804558,rawPoints:[[-320,380],[-320,200],[-320,0],[-320,-110],[-300,-210],[-240,-280],[-150,-310],[-20,-310],[100,-310],[180,-295],[232,-245],[245,-175],[250,-105],[300,-62],[380,-60],[520,-60],[600,-45],[665,10],[690,90],[690,220],[688,360],[660,430],[600,472],[510,480],[330,480],[230,490],[175,525],[155,580],[155,680],[175,745],[125,790],[40,800],[-100,800],[-190,790],[-270,740],[-300,660],[-316,560],[-320,470]],samples:[{x:-320.27,z:430.74,tx:.00464,tz:-.99999,nx:.99999,nz:.00464,s:0,k:337e-6,rl:.023},{x:-320.257,z:428.203,tx:.00543,tz:-.99999,nx:.99999,nz:.00543,s:2.537,k:288e-6,rl:.022},{x:-320.242,z:425.666,tx:.00609,tz:-.99998,nx:.99998,nz:.00609,s:5.074,k:239e-6,rl:.02},{x:-320.226,z:423.129,tx:.0066,tz:-.99998,nx:.99998,nz:.0066,s:7.611,k:19e-5,rl:.019},{x:-320.209,z:420.592,tx:.00699,tz:-.99998,nx:.99998,nz:.00699,s:10.148,k:143e-6,rl:.017},{x:-320.191,z:418.055,tx:.00725,tz:-.99997,nx:.99997,nz:.00725,s:12.685,k:96e-6,rl:.016},{x:-320.172,z:415.518,tx:.00738,tz:-.99997,nx:.99997,nz:.00738,s:15.222,k:52e-6,rl:.014},{x:-320.153,z:412.981,tx:.0074,tz:-.99997,nx:.99997,nz:.0074,s:17.759,k:9e-6,rl:.013},{x:-320.134,z:410.445,tx:.0073,tz:-.99997,nx:.99997,nz:.0073,s:20.296,k:-31e-6,rl:.012},{x:-320.116,z:407.907,tx:.0071,tz:-.99997,nx:.99997,nz:.0071,s:22.834,k:-69e-6,rl:.01},{x:-320.098,z:405.371,tx:.00681,tz:-.99998,nx:.99998,nz:.00681,s:25.371,k:-102e-6,rl:.009},{x:-320.082,z:402.834,tx:.00642,tz:-.99998,nx:.99998,nz:.00642,s:27.908,k:-132e-6,rl:.008},{x:-320.066,z:400.296,tx:.00595,tz:-.99998,nx:.99998,nz:.00595,s:30.445,k:-158e-6,rl:.007},{x:-320.051,z:397.759,tx:.0054,tz:-.99999,nx:.99999,nz:.0054,s:32.982,k:-177e-6,rl:.006},{x:-320.038,z:395.222,tx:.00478,tz:-.99999,nx:.99999,nz:.00478,s:35.519,k:-191e-6,rl:.005},{x:-320.027,z:392.685,tx:.0041,tz:-.99999,nx:.99999,nz:.0041,s:38.056,k:-199e-6,rl:.004},{x:-320.018,z:390.148,tx:.00337,tz:-.99999,nx:.99999,nz:.00337,s:40.593,k:-2e-4,rl:.003},{x:-320.01,z:387.611,tx:.00258,tz:-1,nx:1,nz:.00258,s:43.13,k:-195e-6,rl:.002},{x:-320.005,z:385.074,tx:.00176,tz:-1,nx:1,nz:.00176,s:45.667,k:-183e-6,rl:.001},{x:-320.001,z:382.537,tx:89e-5,tz:-1,nx:1,nz:89e-5,s:48.204,k:-167e-6,rl:.001},{x:-320,z:380,tx:23e-5,tz:-1,nx:1,nz:23e-5,s:50.741,k:-148e-6,rl:0},{x:-320,z:377.463,tx:0,tz:-1,nx:1,nz:0,s:53.278,k:-126e-6,rl:0},{x:-320,z:374.926,tx:0,tz:-1,nx:1,nz:0,s:55.815,k:-104e-6,rl:-.001},{x:-320,z:372.389,tx:0,tz:-1,nx:1,nz:0,s:58.352,k:-83e-6,rl:-.001},{x:-320,z:369.852,tx:0,tz:-1,nx:1,nz:0,s:60.889,k:-63e-6,rl:-.002},{x:-320,z:367.315,tx:0,tz:-1,nx:1,nz:0,s:63.427,k:-47e-6,rl:-.002},{x:-320,z:364.778,tx:0,tz:-1,nx:1,nz:0,s:65.964,k:-33e-6,rl:-.002},{x:-320,z:362.241,tx:0,tz:-1,nx:1,nz:0,s:68.501,k:-22e-6,rl:-.002},{x:-320,z:359.704,tx:0,tz:-1,nx:1,nz:0,s:71.038,k:-14e-6,rl:-.002},{x:-320,z:357.166,tx:0,tz:-1,nx:1,nz:0,s:73.575,k:-9e-6,rl:-.002},{x:-320,z:354.63,tx:0,tz:-1,nx:1,nz:0,s:76.112,k:-5e-6,rl:-.003},{x:-320,z:352.093,tx:0,tz:-1,nx:1,nz:0,s:78.649,k:-3e-6,rl:-.003},{x:-320,z:349.556,tx:0,tz:-1,nx:1,nz:0,s:81.186,k:-1e-6,rl:-.003},{x:-320,z:347.019,tx:0,tz:-1,nx:1,nz:0,s:83.723,k:-1e-6,rl:-.002},{x:-320,z:344.481,tx:0,tz:-1,nx:1,nz:0,s:86.26,k:0,rl:-.002},{x:-320,z:341.944,tx:0,tz:-1,nx:1,nz:0,s:88.797,k:0,rl:-.002},{x:-320,z:339.407,tx:0,tz:-1,nx:1,nz:0,s:91.334,k:0,rl:-.002},{x:-320,z:336.87,tx:0,tz:-1,nx:1,nz:0,s:93.871,k:0,rl:-.002},{x:-320,z:334.333,tx:0,tz:-1,nx:1,nz:0,s:96.408,k:0,rl:-.002},{x:-320,z:331.796,tx:0,tz:-1,nx:1,nz:0,s:98.945,k:0,rl:-.002},{x:-320,z:329.259,tx:0,tz:-1,nx:1,nz:0,s:101.482,k:0,rl:-.002},{x:-320,z:326.722,tx:0,tz:-1,nx:1,nz:0,s:104.02,k:0,rl:-.002},{x:-320,z:324.185,tx:0,tz:-1,nx:1,nz:0,s:106.557,k:0,rl:-.001},{x:-320,z:321.648,tx:0,tz:-1,nx:1,nz:0,s:109.094,k:0,rl:-.001},{x:-320,z:319.111,tx:0,tz:-1,nx:1,nz:0,s:111.631,k:0,rl:-.001},{x:-320,z:316.573,tx:0,tz:-1,nx:1,nz:0,s:114.168,k:0,rl:-.001},{x:-320,z:314.037,tx:0,tz:-1,nx:1,nz:0,s:116.705,k:0,rl:-.001},{x:-320,z:311.5,tx:0,tz:-1,nx:1,nz:0,s:119.242,k:0,rl:-.001},{x:-320,z:308.963,tx:0,tz:-1,nx:1,nz:0,s:121.779,k:0,rl:-.001},{x:-320,z:306.425,tx:0,tz:-1,nx:1,nz:0,s:124.316,k:0,rl:-.001},{x:-320,z:303.888,tx:0,tz:-1,nx:1,nz:0,s:126.853,k:0,rl:-.001},{x:-320,z:301.351,tx:0,tz:-1,nx:1,nz:0,s:129.39,k:0,rl:-.001},{x:-320,z:298.814,tx:0,tz:-1,nx:1,nz:0,s:131.927,k:0,rl:0},{x:-320,z:296.277,tx:0,tz:-1,nx:1,nz:0,s:134.464,k:0,rl:0},{x:-320,z:293.74,tx:0,tz:-1,nx:1,nz:0,s:137.001,k:0,rl:0},{x:-320,z:291.203,tx:0,tz:-1,nx:1,nz:0,s:139.538,k:0,rl:0},{x:-320,z:288.666,tx:0,tz:-1,nx:1,nz:0,s:142.075,k:0,rl:0},{x:-320,z:286.129,tx:0,tz:-1,nx:1,nz:0,s:144.613,k:0,rl:0},{x:-320,z:283.592,tx:0,tz:-1,nx:1,nz:0,s:147.15,k:0,rl:0},{x:-320,z:281.055,tx:0,tz:-1,nx:1,nz:0,s:149.687,k:0,rl:0},{x:-320,z:278.518,tx:0,tz:-1,nx:1,nz:0,s:152.224,k:0,rl:0},{x:-320,z:275.981,tx:0,tz:-1,nx:1,nz:0,s:154.761,k:0,rl:0},{x:-320,z:273.443,tx:0,tz:-1,nx:1,nz:0,s:157.298,k:0,rl:0},{x:-320,z:270.906,tx:0,tz:-1,nx:1,nz:0,s:159.835,k:0,rl:0},{x:-320,z:268.369,tx:0,tz:-1,nx:1,nz:0,s:162.372,k:0,rl:0},{x:-320,z:265.832,tx:0,tz:-1,nx:1,nz:0,s:164.909,k:0,rl:0},{x:-320,z:263.295,tx:0,tz:-1,nx:1,nz:0,s:167.446,k:0,rl:0},{x:-320,z:260.758,tx:0,tz:-1,nx:1,nz:0,s:169.983,k:0,rl:0},{x:-320,z:258.221,tx:0,tz:-1,nx:1,nz:0,s:172.52,k:0,rl:0},{x:-320,z:255.684,tx:0,tz:-1,nx:1,nz:0,s:175.057,k:0,rl:0},{x:-320,z:253.147,tx:0,tz:-1,nx:1,nz:0,s:177.594,k:0,rl:0},{x:-320,z:250.61,tx:0,tz:-1,nx:1,nz:0,s:180.131,k:0,rl:0},{x:-320,z:248.073,tx:0,tz:-1,nx:1,nz:0,s:182.668,k:0,rl:0},{x:-320,z:245.536,tx:0,tz:-1,nx:1,nz:0,s:185.206,k:0,rl:0},{x:-320,z:242.999,tx:0,tz:-1,nx:1,nz:0,s:187.743,k:0,rl:0},{x:-320,z:240.462,tx:0,tz:-1,nx:1,nz:0,s:190.28,k:0,rl:0},{x:-320,z:237.925,tx:0,tz:-1,nx:1,nz:0,s:192.817,k:0,rl:0},{x:-320,z:235.387,tx:0,tz:-1,nx:1,nz:0,s:195.354,k:0,rl:0},{x:-320,z:232.85,tx:0,tz:-1,nx:1,nz:0,s:197.891,k:0,rl:0},{x:-320,z:230.313,tx:0,tz:-1,nx:1,nz:0,s:200.428,k:0,rl:0},{x:-320,z:227.776,tx:0,tz:-1,nx:1,nz:0,s:202.965,k:0,rl:0},{x:-320,z:225.239,tx:0,tz:-1,nx:1,nz:0,s:205.502,k:0,rl:0},{x:-320,z:222.702,tx:0,tz:-1,nx:1,nz:0,s:208.039,k:0,rl:0},{x:-320,z:220.165,tx:0,tz:-1,nx:1,nz:0,s:210.576,k:0,rl:0},{x:-320,z:217.628,tx:0,tz:-1,nx:1,nz:0,s:213.113,k:0,rl:0},{x:-320,z:215.091,tx:0,tz:-1,nx:1,nz:0,s:215.65,k:0,rl:0},{x:-320,z:212.554,tx:0,tz:-1,nx:1,nz:0,s:218.187,k:0,rl:0},{x:-320,z:210.017,tx:0,tz:-1,nx:1,nz:0,s:220.724,k:0,rl:0},{x:-320,z:207.48,tx:0,tz:-1,nx:1,nz:0,s:223.261,k:0,rl:0},{x:-320,z:204.943,tx:0,tz:-1,nx:1,nz:0,s:225.799,k:0,rl:0},{x:-320,z:202.406,tx:0,tz:-1,nx:1,nz:0,s:228.336,k:0,rl:0},{x:-320,z:199.869,tx:0,tz:-1,nx:1,nz:0,s:230.873,k:0,rl:0},{x:-320,z:197.332,tx:0,tz:-1,nx:1,nz:0,s:233.41,k:0,rl:0},{x:-320,z:194.795,tx:0,tz:-1,nx:1,nz:0,s:235.947,k:0,rl:0},{x:-320,z:192.258,tx:0,tz:-1,nx:1,nz:0,s:238.484,k:0,rl:0},{x:-320,z:189.721,tx:0,tz:-1,nx:1,nz:0,s:241.021,k:0,rl:0},{x:-320,z:187.183,tx:0,tz:-1,nx:1,nz:0,s:243.558,k:0,rl:0},{x:-320,z:184.646,tx:0,tz:-1,nx:1,nz:0,s:246.095,k:0,rl:0},{x:-320,z:182.109,tx:0,tz:-1,nx:1,nz:0,s:248.632,k:0,rl:0},{x:-320,z:179.572,tx:0,tz:-1,nx:1,nz:0,s:251.169,k:0,rl:0},{x:-320,z:177.035,tx:0,tz:-1,nx:1,nz:0,s:253.706,k:0,rl:0},{x:-320,z:174.498,tx:0,tz:-1,nx:1,nz:0,s:256.243,k:0,rl:0},{x:-320,z:171.961,tx:0,tz:-1,nx:1,nz:0,s:258.78,k:0,rl:0},{x:-320,z:169.424,tx:0,tz:-1,nx:1,nz:0,s:261.317,k:0,rl:0},{x:-320,z:166.887,tx:0,tz:-1,nx:1,nz:0,s:263.854,k:0,rl:0},{x:-320,z:164.35,tx:0,tz:-1,nx:1,nz:0,s:266.392,k:0,rl:0},{x:-320,z:161.813,tx:0,tz:-1,nx:1,nz:0,s:268.929,k:0,rl:0},{x:-320,z:159.276,tx:0,tz:-1,nx:1,nz:0,s:271.466,k:0,rl:0},{x:-320,z:156.739,tx:0,tz:-1,nx:1,nz:0,s:274.003,k:0,rl:0},{x:-320,z:154.202,tx:0,tz:-1,nx:1,nz:0,s:276.54,k:0,rl:0},{x:-320,z:151.665,tx:0,tz:-1,nx:1,nz:0,s:279.077,k:0,rl:0},{x:-320,z:149.128,tx:0,tz:-1,nx:1,nz:0,s:281.614,k:0,rl:0},{x:-320,z:146.59,tx:0,tz:-1,nx:1,nz:0,s:284.151,k:0,rl:0},{x:-320,z:144.053,tx:0,tz:-1,nx:1,nz:0,s:286.688,k:0,rl:0},{x:-320,z:141.516,tx:0,tz:-1,nx:1,nz:0,s:289.225,k:0,rl:0},{x:-320,z:138.979,tx:0,tz:-1,nx:1,nz:0,s:291.762,k:0,rl:0},{x:-320,z:136.442,tx:0,tz:-1,nx:1,nz:0,s:294.299,k:0,rl:0},{x:-320,z:133.905,tx:0,tz:-1,nx:1,nz:0,s:296.836,k:0,rl:0},{x:-320,z:131.368,tx:0,tz:-1,nx:1,nz:0,s:299.373,k:0,rl:0},{x:-320,z:128.831,tx:0,tz:-1,nx:1,nz:0,s:301.91,k:0,rl:0},{x:-320,z:126.294,tx:0,tz:-1,nx:1,nz:0,s:304.447,k:0,rl:0},{x:-320,z:123.757,tx:0,tz:-1,nx:1,nz:0,s:306.984,k:0,rl:0},{x:-320,z:121.22,tx:0,tz:-1,nx:1,nz:0,s:309.522,k:0,rl:0},{x:-320,z:118.683,tx:0,tz:-1,nx:1,nz:0,s:312.059,k:0,rl:0},{x:-320,z:116.146,tx:0,tz:-1,nx:1,nz:0,s:314.596,k:0,rl:0},{x:-320,z:113.608,tx:0,tz:-1,nx:1,nz:0,s:317.133,k:0,rl:0},{x:-320,z:111.071,tx:0,tz:-1,nx:1,nz:0,s:319.67,k:0,rl:0},{x:-320,z:108.534,tx:0,tz:-1,nx:1,nz:0,s:322.207,k:0,rl:0},{x:-320,z:105.997,tx:0,tz:-1,nx:1,nz:0,s:324.744,k:0,rl:0},{x:-320,z:103.46,tx:0,tz:-1,nx:1,nz:0,s:327.281,k:0,rl:0},{x:-320,z:100.923,tx:0,tz:-1,nx:1,nz:0,s:329.818,k:0,rl:-.001},{x:-320,z:98.386,tx:0,tz:-1,nx:1,nz:0,s:332.355,k:0,rl:-.001},{x:-320,z:95.849,tx:0,tz:-1,nx:1,nz:0,s:334.892,k:0,rl:-.001},{x:-320,z:93.312,tx:0,tz:-1,nx:1,nz:0,s:337.429,k:0,rl:-.001},{x:-320,z:90.775,tx:0,tz:-1,nx:1,nz:0,s:339.966,k:0,rl:-.001},{x:-320,z:88.238,tx:0,tz:-1,nx:1,nz:0,s:342.503,k:0,rl:-.001},{x:-320,z:85.701,tx:0,tz:-1,nx:1,nz:0,s:345.04,k:0,rl:-.001},{x:-320,z:83.164,tx:0,tz:-1,nx:1,nz:0,s:347.577,k:0,rl:-.002},{x:-320,z:80.627,tx:0,tz:-1,nx:1,nz:0,s:350.115,k:0,rl:-.002},{x:-320,z:78.089,tx:0,tz:-1,nx:1,nz:0,s:352.652,k:0,rl:-.002},{x:-320,z:75.552,tx:0,tz:-1,nx:1,nz:0,s:355.189,k:0,rl:-.003},{x:-320,z:73.015,tx:0,tz:-1,nx:1,nz:0,s:357.726,k:0,rl:-.003},{x:-320,z:70.478,tx:0,tz:-1,nx:1,nz:0,s:360.263,k:0,rl:-.003},{x:-320,z:67.941,tx:0,tz:-1,nx:1,nz:0,s:362.8,k:0,rl:-.004},{x:-320,z:65.404,tx:0,tz:-1,nx:1,nz:0,s:365.337,k:0,rl:-.004},{x:-320,z:62.867,tx:0,tz:-1,nx:1,nz:0,s:367.874,k:0,rl:-.005},{x:-320,z:60.33,tx:0,tz:-1,nx:1,nz:0,s:370.411,k:0,rl:-.005},{x:-320,z:57.793,tx:0,tz:-1,nx:1,nz:0,s:372.948,k:0,rl:-.006},{x:-320,z:55.256,tx:0,tz:-1,nx:1,nz:0,s:375.485,k:0,rl:-.007},{x:-320,z:52.719,tx:0,tz:-1,nx:1,nz:0,s:378.022,k:0,rl:-.007},{x:-320,z:50.182,tx:0,tz:-1,nx:1,nz:0,s:380.559,k:0,rl:-.008},{x:-320,z:47.645,tx:0,tz:-1,nx:1,nz:0,s:383.096,k:0,rl:-.009},{x:-320,z:45.108,tx:0,tz:-1,nx:1,nz:0,s:385.633,k:0,rl:-.009},{x:-320,z:42.571,tx:0,tz:-1,nx:1,nz:0,s:388.17,k:0,rl:-.01},{x:-320,z:40.033,tx:0,tz:-1,nx:1,nz:0,s:390.708,k:0,rl:-.011},{x:-320,z:37.496,tx:0,tz:-1,nx:1,nz:0,s:393.245,k:0,rl:-.012},{x:-320,z:34.959,tx:0,tz:-1,nx:1,nz:0,s:395.782,k:-1e-6,rl:-.012},{x:-320,z:32.422,tx:0,tz:-1,nx:1,nz:0,s:398.319,k:-3e-6,rl:-.013},{x:-320,z:29.885,tx:0,tz:-1,nx:1,nz:0,s:400.856,k:-6e-6,rl:-.014},{x:-320,z:27.348,tx:0,tz:-1,nx:1,nz:0,s:403.393,k:-11e-6,rl:-.014},{x:-320,z:24.811,tx:0,tz:-1,nx:1,nz:0,s:405.93,k:-2e-5,rl:-.015},{x:-320,z:22.274,tx:0,tz:-1,nx:1,nz:0,s:408.467,k:-35e-6,rl:-.015},{x:-320,z:19.737,tx:0,tz:-1,nx:1,nz:0,s:411.004,k:-58e-6,rl:-.015},{x:-320,z:17.2,tx:0,tz:-1,nx:1,nz:0,s:413.541,k:-89e-6,rl:-.015},{x:-320,z:14.663,tx:0,tz:-1,nx:1,nz:0,s:416.078,k:-132e-6,rl:-.015},{x:-320,z:12.126,tx:0,tz:-1,nx:1,nz:0,s:418.615,k:-186e-6,rl:-.015},{x:-320,z:9.589,tx:0,tz:-1,nx:1,nz:0,s:421.152,k:-252e-6,rl:-.015},{x:-320,z:7.051,tx:0,tz:-1,nx:1,nz:0,s:423.689,k:-327e-6,rl:-.014},{x:-320,z:4.514,tx:0,tz:-1,nx:1,nz:0,s:426.226,k:-409e-6,rl:-.013},{x:-320,z:1.978,tx:-4e-5,tz:-1,nx:1,nz:-4e-5,s:428.763,k:-494e-6,rl:-.013},{x:-320,z:-.56,tx:-.00124,tz:-1,nx:1,nz:-.00124,s:431.301,k:-578e-6,rl:-.011},{x:-320.006,z:-3.097,tx:-.004,tz:-.99999,nx:.99999,nz:-.004,s:433.838,k:-654e-6,rl:-.01},{x:-320.021,z:-5.633,tx:-.00716,tz:-.99997,nx:.99997,nz:-.00716,s:436.375,k:-718e-6,rl:-.008},{x:-320.043,z:-8.17,tx:-.01019,tz:-.99995,nx:.99995,nz:-.01019,s:438.912,k:-767e-6,rl:-.006},{x:-320.072,z:-10.707,tx:-.01308,tz:-.99991,nx:.99991,nz:-.01308,s:441.449,k:-796e-6,rl:-.004},{x:-320.109,z:-13.244,tx:-.0158,tz:-.99988,nx:.99988,nz:-.0158,s:443.986,k:-805e-6,rl:-.001},{x:-320.152,z:-15.781,tx:-.01836,tz:-.99983,nx:.99983,nz:-.01836,s:446.523,k:-793e-6,rl:.002},{x:-320.202,z:-18.318,tx:-.02074,tz:-.99978,nx:.99978,nz:-.02074,s:449.06,k:-762e-6,rl:.005},{x:-320.258,z:-20.854,tx:-.02292,tz:-.99974,nx:.99974,nz:-.02292,s:451.597,k:-714e-6,rl:.008},{x:-320.318,z:-23.39,tx:-.0249,tz:-.99969,nx:.99969,nz:-.0249,s:454.134,k:-65e-5,rl:.012},{x:-320.384,z:-25.926,tx:-.02665,tz:-.99964,nx:.99964,nz:-.02665,s:456.671,k:-574e-6,rl:.016},{x:-320.454,z:-28.463,tx:-.02817,tz:-.9996,nx:.9996,nz:-.02817,s:459.208,k:-487e-6,rl:.02},{x:-320.527,z:-30.999,tx:-.02944,tz:-.99957,nx:.99957,nz:-.02944,s:461.745,k:-391e-6,rl:.024},{x:-320.603,z:-33.534,tx:-.03045,tz:-.99954,nx:.99954,nz:-.03045,s:464.282,k:-289e-6,rl:.029},{x:-320.681,z:-36.07,tx:-.03118,tz:-.99951,nx:.99951,nz:-.03118,s:466.819,k:-18e-5,rl:.034},{x:-320.761,z:-38.606,tx:-.03163,tz:-.9995,nx:.9995,nz:-.03163,s:469.356,k:-66e-6,rl:.039},{x:-320.842,z:-41.142,tx:-.03177,tz:-.9995,nx:.9995,nz:-.03177,s:471.894,k:53e-6,rl:.044},{x:-320.923,z:-43.678,tx:-.0316,tz:-.9995,nx:.9995,nz:-.0316,s:474.431,k:177e-6,rl:.049},{x:-321.002,z:-46.213,tx:-.0311,tz:-.99952,nx:.99952,nz:-.0311,s:476.968,k:304e-6,rl:.054},{x:-321.08,z:-48.749,tx:-.03027,tz:-.99954,nx:.99954,nz:-.03027,s:479.505,k:436e-6,rl:.06},{x:-321.156,z:-51.285,tx:-.02909,tz:-.99958,nx:.99958,nz:-.02909,s:482.042,k:571e-6,rl:.066},{x:-321.228,z:-53.821,tx:-.02755,tz:-.99962,nx:.99962,nz:-.02755,s:484.579,k:709e-6,rl:.071},{x:-321.296,z:-56.357,tx:-.02564,tz:-.99967,nx:.99967,nz:-.02564,s:487.116,k:849e-6,rl:.077},{x:-321.358,z:-58.894,tx:-.02336,tz:-.99973,nx:.99973,nz:-.02336,s:489.653,k:992e-6,rl:.082},{x:-321.414,z:-61.43,tx:-.02071,tz:-.99979,nx:.99979,nz:-.02071,s:492.19,k:.001136,rl:.088},{x:-321.463,z:-63.967,tx:-.01767,tz:-.99984,nx:.99984,nz:-.01767,s:494.727,k:.001281,rl:.093},{x:-321.504,z:-66.503,tx:-.01424,tz:-.9999,nx:.9999,nz:-.01424,s:497.264,k:.001427,rl:.099},{x:-321.535,z:-69.04,tx:-.01043,tz:-.99995,nx:.99995,nz:-.01043,s:499.801,k:.001572,rl:.104},{x:-321.557,z:-71.577,tx:-.00622,tz:-.99998,nx:.99998,nz:-.00622,s:502.338,k:.001716,rl:.109},{x:-321.567,z:-74.114,tx:-.00164,tz:-1,nx:1,nz:-.00164,s:504.875,k:.001858,rl:.114},{x:-321.565,z:-76.651,tx:.00333,tz:-.99999,nx:.99999,nz:.00333,s:507.412,k:.001996,rl:.119},{x:-321.55,z:-79.188,tx:.00867,tz:-.99996,nx:.99996,nz:.00867,s:509.949,k:.002127,rl:.124},{x:-321.521,z:-81.725,tx:.01437,tz:-.9999,nx:.9999,nz:.01437,s:512.487,k:.002249,rl:.129},{x:-321.477,z:-84.262,tx:.02044,tz:-.99979,nx:.99979,nz:.02044,s:515.024,k:.002356,rl:.134},{x:-321.417,z:-86.798,tx:.02684,tz:-.99964,nx:.99964,nz:.02684,s:517.561,k:.002443,rl:.138},{x:-321.341,z:-89.334,tx:.03358,tz:-.99944,nx:.99944,nz:.03358,s:520.098,k:.002505,rl:.143},{x:-321.247,z:-91.869,tx:.04063,tz:-.99917,nx:.99917,nz:.04063,s:522.635,k:.002533,rl:.147},{x:-321.135,z:-94.404,tx:.04797,tz:-.99885,nx:.99885,nz:.04797,s:525.172,k:.002524,rl:.152},{x:-321.004,z:-96.938,tx:.05559,tz:-.99845,nx:.99845,nz:.05559,s:527.709,k:.002471,rl:.156},{x:-320.853,z:-99.47,tx:.06347,tz:-.99798,nx:.99798,nz:.06347,s:530.246,k:.002374,rl:.16},{x:-320.682,z:-102.001,tx:.07159,tz:-.99743,nx:.99743,nz:.07159,s:532.783,k:.002236,rl:.165},{x:-320.489,z:-104.531,tx:.07992,tz:-.9968,nx:.9968,nz:.07992,s:535.32,k:.002062,rl:.169},{x:-320.276,z:-107.059,tx:.08844,tz:-.99608,nx:.99608,nz:.08844,s:537.857,k:.001864,rl:.174},{x:-320.041,z:-109.586,tx:.09534,tz:-.99545,nx:.99545,nz:.09534,s:540.394,k:.001653,rl:.179},{x:-319.792,z:-112.11,tx:.09744,tz:-.99524,nx:.99524,nz:.09744,s:542.931,k:.001446,rl:.184},{x:-319.546,z:-114.635,tx:.09661,tz:-.99532,nx:.99532,nz:.09661,s:545.468,k:.001258,rl:.189},{x:-319.302,z:-117.161,tx:.09618,tz:-.99536,nx:.99536,nz:.09618,s:548.005,k:.0011,rl:.194},{x:-319.058,z:-119.686,tx:.09619,tz:-.99536,nx:.99536,nz:.09619,s:550.542,k:983e-6,rl:.199},{x:-318.814,z:-122.211,tx:.09665,tz:-.99532,nx:.99532,nz:.09665,s:553.08,k:912e-6,rl:.205},{x:-318.568,z:-124.736,tx:.09754,tz:-.99523,nx:.99523,nz:.09754,s:555.617,k:89e-5,rl:.211},{x:-318.319,z:-127.261,tx:.09888,tz:-.9951,nx:.9951,nz:.09888,s:558.154,k:914e-6,rl:.218},{x:-318.066,z:-129.786,tx:.10064,tz:-.99492,nx:.99492,nz:.10064,s:560.691,k:98e-5,rl:.225},{x:-317.808,z:-132.31,tx:.10284,tz:-.9947,nx:.9947,nz:.10284,s:563.228,k:.001079,rl:.232},{x:-317.544,z:-134.833,tx:.10548,tz:-.99442,nx:.99442,nz:.10548,s:565.765,k:.001206,rl:.239},{x:-317.273,z:-137.355,tx:.10854,tz:-.99409,nx:.99409,nz:.10854,s:568.302,k:.001353,rl:.247},{x:-316.994,z:-139.877,tx:.11205,tz:-.9937,nx:.9937,nz:.11205,s:570.839,k:.001515,rl:.255},{x:-316.705,z:-142.398,tx:.11599,tz:-.99325,nx:.99325,nz:.11599,s:573.376,k:.001687,rl:.264},{x:-316.405,z:-144.917,tx:.12038,tz:-.99273,nx:.99273,nz:.12038,s:575.913,k:.001866,rl:.273},{x:-316.094,z:-147.435,tx:.12522,tz:-.99213,nx:.99213,nz:.12522,s:578.45,k:.00205,rl:.282},{x:-315.77,z:-149.951,tx:.13052,tz:-.99145,nx:.99145,nz:.13052,s:580.987,k:.00224,rl:.291},{x:-315.432,z:-152.466,tx:.13629,tz:-.99067,nx:.99067,nz:.13629,s:583.524,k:.002434,rl:.301},{x:-315.078,z:-154.978,tx:.14253,tz:-.98979,nx:.98979,nz:.14253,s:586.061,k:.002632,rl:.311},{x:-314.708,z:-157.488,tx:.14926,tz:-.9888,nx:.9888,nz:.14926,s:588.598,k:.002835,rl:.321},{x:-314.321,z:-159.995,tx:.15648,tz:-.98768,nx:.98768,nz:.15648,s:591.135,k:.003044,rl:.331},{x:-313.914,z:-162.499,tx:.16422,tz:-.98642,nx:.98642,nz:.16422,s:593.672,k:.003258,rl:.342},{x:-313.488,z:-165,tx:.17247,tz:-.98501,nx:.98501,nz:.17247,s:596.21,k:.003478,rl:.352},{x:-313.039,z:-167.497,tx:.18127,tz:-.98343,nx:.98343,nz:.18127,s:598.747,k:.003705,rl:.363},{x:-312.568,z:-169.99,tx:.19061,tz:-.98167,nx:.98167,nz:.19061,s:601.284,k:.003939,rl:.373},{x:-312.072,z:-172.478,tx:.20052,tz:-.97969,nx:.97969,nz:.20052,s:603.821,k:.00418,rl:.384},{x:-311.55,z:-174.961,tx:.211,tz:-.97749,nx:.97749,nz:.211,s:606.358,k:.004429,rl:.394},{x:-311.001,z:-177.438,tx:.22209,tz:-.97503,nx:.97503,nz:.22209,s:608.895,k:.004684,rl:.404},{x:-310.423,z:-179.909,tx:.23378,tz:-.97229,nx:.97229,nz:.23378,s:611.432,k:.004944,rl:.414},{x:-309.815,z:-182.372,tx:.2461,tz:-.96924,nx:.96924,nz:.2461,s:613.969,k:.005208,rl:.424},{x:-309.175,z:-184.827,tx:.25906,tz:-.96586,nx:.96586,nz:.25906,s:616.506,k:.005473,rl:.433},{x:-308.501,z:-187.272,tx:.27268,tz:-.9621,nx:.9621,nz:.27268,s:619.043,k:.005733,rl:.442},{x:-307.791,z:-189.708,tx:.28697,tz:-.95794,nx:.95794,nz:.28697,s:621.58,k:.005982,rl:.451},{x:-307.045,z:-192.133,tx:.30194,tz:-.95333,nx:.95333,nz:.30194,s:624.117,k:.006212,rl:.459},{x:-306.259,z:-194.545,tx:.3176,tz:-.94822,nx:.94822,nz:.3176,s:626.654,k:.006415,rl:.467},{x:-305.433,z:-196.944,tx:.33396,tz:-.94259,nx:.94259,nz:.33396,s:629.191,k:.006582,rl:.475},{x:-304.565,z:-199.328,tx:.35102,tz:-.93637,nx:.93637,nz:.35102,s:631.728,k:.006705,rl:.482},{x:-303.652,z:-201.695,tx:.36877,tz:-.92952,nx:.92952,nz:.36877,s:634.265,k:.006779,rl:.489},{x:-302.694,z:-204.044,tx:.38722,tz:-.92199,nx:.92199,nz:.38722,s:636.803,k:.006801,rl:.495},{x:-301.687,z:-206.373,tx:.40634,tz:-.91372,nx:.91372,nz:.40634,s:639.34,k:.006772,rl:.501},{x:-300.632,z:-208.68,tx:.4258,tz:-.90482,nx:.90482,nz:.4258,s:641.877,k:.006696,rl:.506},{x:-299.527,z:-210.964,tx:.44283,tz:-.89661,nx:.89661,nz:.44283,s:644.414,k:.006582,rl:.511},{x:-298.385,z:-213.229,tx:.45671,tz:-.88962,nx:.88962,nz:.45671,s:646.951,k:.00644,rl:.516},{x:-297.21,z:-215.478,tx:.46971,tz:-.88282,nx:.88282,nz:.46971,s:649.488,k:.00628,rl:.52},{x:-296.002,z:-217.709,tx:.48242,tz:-.87594,nx:.87594,nz:.48242,s:652.025,k:.006116,rl:.524},{x:-294.762,z:-219.922,tx:.49484,tz:-.86898,nx:.86898,nz:.49484,s:654.562,k:.005957,rl:.527},{x:-293.491,z:-222.118,tx:.507,tz:-.86194,nx:.86194,nz:.507,s:657.099,k:.005809,rl:.53},{x:-292.189,z:-224.296,tx:.51892,tz:-.85482,nx:.85482,nz:.51892,s:659.636,k:.00568,rl:.533},{x:-290.858,z:-226.455,tx:.53062,tz:-.84761,nx:.84761,nz:.53062,s:662.173,k:.005571,rl:.535},{x:-289.497,z:-228.596,tx:.54211,tz:-.84031,nx:.84031,nz:.54211,s:664.71,k:.005482,rl:.537},{x:-288.107,z:-230.719,tx:.5534,tz:-.83291,nx:.83291,nz:.5534,s:667.247,k:.005412,rl:.54},{x:-286.689,z:-232.822,tx:.56452,tz:-.82542,nx:.82542,nz:.56452,s:669.784,k:.005359,rl:.541},{x:-285.243,z:-234.907,tx:.57548,tz:-.81781,nx:.81781,nz:.57548,s:672.321,k:.005321,rl:.543},{x:-283.769,z:-236.972,tx:.5863,tz:-.8101,nx:.8101,nz:.5863,s:674.858,k:.005294,rl:.545},{x:-282.268,z:-239.017,tx:.59697,tz:-.80226,nx:.80226,nz:.59697,s:677.396,k:.005277,rl:.546},{x:-280.74,z:-241.043,tx:.60753,tz:-.7943,nx:.7943,nz:.60753,s:679.933,k:.005269,rl:.547},{x:-279.186,z:-243.048,tx:.61797,tz:-.7862,nx:.7862,nz:.61797,s:682.47,k:.005269,rl:.548},{x:-277.605,z:-245.032,tx:.62831,tz:-.77796,nx:.77796,nz:.62831,s:685.007,k:.005276,rl:.55},{x:-275.998,z:-246.995,tx:.63857,tz:-.76957,nx:.76957,nz:.63857,s:687.544,k:.00529,rl:.551},{x:-274.365,z:-248.937,tx:.64874,tz:-.76101,nx:.76101,nz:.64874,s:690.081,k:.005311,rl:.552},{x:-272.706,z:-250.856,tx:.65884,tz:-.75228,nx:.75228,nz:.65884,s:692.618,k:.005338,rl:.553},{x:-271.022,z:-252.754,tx:.66889,tz:-.74336,nx:.74336,nz:.66889,s:695.155,k:.005373,rl:.554},{x:-269.312,z:-254.628,tx:.67888,tz:-.73425,nx:.73425,nz:.67888,s:697.692,k:.005414,rl:.554},{x:-267.577,z:-256.479,tx:.68883,tz:-.72493,nx:.72493,nz:.68883,s:700.229,k:.005463,rl:.555},{x:-265.817,z:-258.306,tx:.69874,tz:-.71538,nx:.71538,nz:.69874,s:702.766,k:.005519,rl:.556},{x:-264.032,z:-260.109,tx:.70862,tz:-.70559,nx:.70559,nz:.70862,s:705.303,k:.005584,rl:.556},{x:-262.221,z:-261.887,tx:.71848,tz:-.69555,nx:.69555,nz:.71848,s:707.84,k:.005657,rl:.557},{x:-260.386,z:-263.638,tx:.72832,tz:-.68524,nx:.68524,nz:.72832,s:710.377,k:.005739,rl:.557},{x:-258.526,z:-265.363,tx:.73816,tz:-.67463,nx:.67463,nz:.73816,s:712.914,k:.005831,rl:.557},{x:-256.641,z:-267.061,tx:.74798,tz:-.66372,nx:.66372,nz:.74798,s:715.451,k:.005933,rl:.557},{x:-254.731,z:-268.731,tx:.75781,tz:-.65247,nx:.65247,nz:.75781,s:717.989,k:.006045,rl:.557},{x:-252.796,z:-270.372,tx:.76764,tz:-.64088,nx:.64088,nz:.76764,s:720.526,k:.006166,rl:.557},{x:-250.836,z:-271.983,tx:.77748,tz:-.62891,nx:.62891,nz:.77748,s:723.063,k:.006294,rl:.556},{x:-248.851,z:-273.563,tx:.78732,tz:-.61654,nx:.61654,nz:.78732,s:725.6,k:.006425,rl:.555},{x:-246.841,z:-275.111,tx:.79718,tz:-.60375,nx:.60375,nz:.79718,s:728.137,k:.006555,rl:.554},{x:-244.806,z:-276.626,tx:.80704,tz:-.5905,nx:.5905,nz:.80704,s:730.674,k:.006679,rl:.552},{x:-242.746,z:-278.107,tx:.81691,tz:-.57677,nx:.57677,nz:.81691,s:733.211,k:.006789,rl:.55},{x:-240.661,z:-279.553,tx:.82697,tz:-.56224,nx:.56224,nz:.82697,s:735.748,k:.00688,rl:.548},{x:-238.55,z:-280.96,tx:.83765,tz:-.5462,nx:.5462,nz:.83765,s:738.285,k:.006944,rl:.545},{x:-236.411,z:-282.324,tx:.84848,tz:-.52923,nx:.52923,nz:.84848,s:740.822,k:.006977,rl:.542},{x:-234.245,z:-283.645,tx:.85874,tz:-.51241,nx:.51241,nz:.85874,s:743.359,k:.006976,rl:.538},{x:-232.054,z:-284.924,tx:.86841,tz:-.49584,nx:.49584,nz:.86841,s:745.896,k:.00694,rl:.534},{x:-229.839,z:-286.161,tx:.87751,tz:-.47956,nx:.47956,nz:.87751,s:748.433,k:.006868,rl:.53},{x:-227.602,z:-287.357,tx:.88604,tz:-.4636,nx:.4636,nz:.88604,s:750.97,k:.006764,rl:.525},{x:-225.343,z:-288.513,tx:.89404,tz:-.44798,nx:.44798,nz:.89404,s:753.507,k:.006633,rl:.52},{x:-223.065,z:-289.63,tx:.90153,tz:-.43272,nx:.43272,nz:.90153,s:756.044,k:.006478,rl:.515},{x:-220.769,z:-290.709,tx:.90852,tz:-.41784,nx:.41784,nz:.90852,s:758.582,k:.006305,rl:.509},{x:-218.456,z:-291.75,tx:.91504,tz:-.40335,nx:.40335,nz:.91504,s:761.119,k:.006119,rl:.503},{x:-216.126,z:-292.755,tx:.92112,tz:-.38927,nx:.38927,nz:.92112,s:763.656,k:.005925,rl:.497},{x:-213.782,z:-293.725,tx:.92678,tz:-.37561,nx:.37561,nz:.92678,s:766.193,k:.005726,rl:.49},{x:-211.424,z:-294.661,tx:.93204,tz:-.36236,nx:.36236,nz:.93204,s:768.73,k:.005525,rl:.483},{x:-209.053,z:-295.564,tx:.93692,tz:-.34954,nx:.34954,nz:.93692,s:771.267,k:.005325,rl:.476},{x:-206.67,z:-296.435,tx:.94145,tz:-.33715,nx:.33715,nz:.94145,s:773.804,k:.005126,rl:.469},{x:-204.276,z:-297.275,tx:.94565,tz:-.32519,nx:.32519,nz:.94565,s:776.341,k:.004929,rl:.462},{x:-201.872,z:-298.085,tx:.94954,tz:-.31365,nx:.31365,nz:.94954,s:778.878,k:.004736,rl:.454},{x:-199.458,z:-298.866,tx:.95314,tz:-.30253,nx:.30253,nz:.95314,s:781.415,k:.004546,rl:.447},{x:-197.035,z:-299.62,tx:.95647,tz:-.29184,nx:.29184,nz:.95647,s:783.952,k:.00436,rl:.439},{x:-194.605,z:-300.347,tx:.95955,tz:-.28156,nx:.28156,nz:.95955,s:786.489,k:.004178,rl:.431},{x:-192.167,z:-301.048,tx:.96239,tz:-.27169,nx:.27169,nz:.96239,s:789.026,k:.003999,rl:.424},{x:-189.722,z:-301.725,tx:.96501,tz:-.26222,nx:.26222,nz:.96501,s:791.563,k:.003825,rl:.416},{x:-187.27,z:-302.379,tx:.96743,tz:-.25315,nx:.25315,nz:.96743,s:794.1,k:.003656,rl:.409},{x:-184.813,z:-303.01,tx:.96966,tz:-.24448,nx:.24448,nz:.96966,s:796.637,k:.003491,rl:.401},{x:-182.35,z:-303.619,tx:.97171,tz:-.23618,nx:.23618,nz:.97171,s:799.175,k:.003333,rl:.394},{x:-179.882,z:-304.208,tx:.9736,tz:-.22827,nx:.22827,nz:.9736,s:801.712,k:.003183,rl:.387},{x:-177.41,z:-304.778,tx:.97534,tz:-.22073,nx:.22073,nz:.97534,s:804.249,k:.003045,rl:.38},{x:-174.933,z:-305.328,tx:.97693,tz:-.21355,nx:.21355,nz:.97693,s:806.786,k:.002922,rl:.373},{x:-172.453,z:-305.861,tx:.9784,tz:-.20672,nx:.20672,nz:.9784,s:809.323,k:.002819,rl:.366},{x:-169.969,z:-306.377,tx:.97975,tz:-.20024,nx:.20024,nz:.97975,s:811.86,k:.002744,rl:.359},{x:-167.482,z:-306.877,tx:.98098,tz:-.19411,nx:.19411,nz:.98098,s:814.397,k:.002702,rl:.352},{x:-164.991,z:-307.362,tx:.98211,tz:-.18831,nx:.18831,nz:.98211,s:816.934,k:.002699,rl:.346},{x:-162.498,z:-307.833,tx:.98314,tz:-.18284,nx:.18284,nz:.98314,s:819.471,k:.002738,rl:.339},{x:-160.003,z:-308.29,tx:.98408,tz:-.1777,nx:.1777,nz:.98408,s:822.008,k:.00282,rl:.333},{x:-157.505,z:-308.735,tx:.98494,tz:-.17287,nx:.17287,nz:.98494,s:824.545,k:.00294,rl:.327},{x:-155.005,z:-309.167,tx:.98573,tz:-.16835,nx:.16835,nz:.98573,s:827.082,k:.003091,rl:.321},{x:-152.503,z:-309.589,tx:.98643,tz:-.16416,nx:.16416,nz:.98643,s:829.619,k:.003262,rl:.314},{x:-150.022,z:-309.996,tx:.98753,tz:-.15745,nx:.15745,nz:.98753,s:832.156,k:.003439,rl:.308},{x:-147.493,z:-310.388,tx:.98933,tz:-.14572,nx:.14572,nz:.98933,s:834.693,k:.003605,rl:.302},{x:-144.98,z:-310.739,tx:.99128,tz:-.13177,nx:.13177,nz:.99128,s:837.23,k:.003747,rl:.296},{x:-142.463,z:-311.056,tx:.99294,tz:-.11864,nx:.11864,nz:.99294,s:839.768,k:.003852,rl:.29},{x:-139.942,z:-311.341,tx:.99434,tz:-.10623,nx:.10623,nz:.99434,s:842.305,k:.003912,rl:.283},{x:-137.417,z:-311.595,tx:.99552,tz:-.09451,nx:.09451,nz:.99552,s:844.842,k:.003924,rl:.277},{x:-134.891,z:-311.821,tx:.99651,tz:-.08343,nx:.08343,nz:.99651,s:847.379,k:.003888,rl:.27},{x:-132.361,z:-312.019,tx:.99733,tz:-.07298,nx:.07298,nz:.99733,s:849.916,k:.003808,rl:.263},{x:-129.83,z:-312.191,tx:.99801,tz:-.06311,nx:.06311,nz:.99801,s:852.453,k:.003692,rl:.256},{x:-127.297,z:-312.339,tx:.99855,tz:-.05382,nx:.05382,nz:.99855,s:854.99,k:.003548,rl:.249},{x:-124.763,z:-312.464,tx:.99898,tz:-.04506,nx:.04506,nz:.99898,s:857.527,k:.003386,rl:.242},{x:-122.228,z:-312.567,tx:.99932,tz:-.03681,nx:.03681,nz:.99932,s:860.064,k:.003212,rl:.234},{x:-119.693,z:-312.651,tx:.99958,tz:-.02905,nx:.02905,nz:.99958,s:862.601,k:.003034,rl:.227},{x:-117.156,z:-312.715,tx:.99976,tz:-.02177,nx:.02177,nz:.99976,s:865.138,k:.002855,rl:.219},{x:-114.62,z:-312.761,tx:.99989,tz:-.01493,nx:.01493,nz:.99989,s:867.675,k:.00268,rl:.211},{x:-112.083,z:-312.791,tx:.99996,tz:-.00853,nx:.00853,nz:.99996,s:870.212,k:.002509,rl:.203},{x:-109.546,z:-312.804,tx:1,tz:-.00254,nx:.00254,nz:1,s:872.749,k:.002344,rl:.194},{x:-107.009,z:-312.804,tx:1,tz:.00305,nx:-.00305,nz:1,s:875.286,k:.002184,rl:.185},{x:-104.472,z:-312.789,tx:.99997,tz:.00825,nx:-.00825,nz:.99997,s:877.823,k:.002031,rl:.177},{x:-101.935,z:-312.762,tx:.99991,tz:.01308,nx:-.01308,nz:.99991,s:880.36,k:.001882,rl:.168},{x:-99.398,z:-312.723,tx:.99985,tz:.01755,nx:-.01755,nz:.99985,s:882.898,k:.001738,rl:.159},{x:-96.861,z:-312.673,tx:.99977,tz:.02168,nx:-.02168,nz:.99977,s:885.435,k:.001598,rl:.149},{x:-94.325,z:-312.613,tx:.99968,tz:.02546,nx:-.02546,nz:.99968,s:887.972,k:.001463,rl:.14},{x:-91.789,z:-312.543,tx:.99958,tz:.02892,nx:-.02892,nz:.99958,s:890.509,k:.001331,rl:.131},{x:-89.253,z:-312.466,tx:.99949,tz:.03205,nx:-.03205,nz:.99949,s:893.046,k:.001202,rl:.121},{x:-86.717,z:-312.381,tx:.99939,tz:.03487,nx:-.03487,nz:.99939,s:895.583,k:.001075,rl:.112},{x:-84.182,z:-312.289,tx:.9993,tz:.03738,nx:-.03738,nz:.9993,s:898.12,k:951e-6,rl:.103},{x:-81.647,z:-312.191,tx:.99922,tz:.03959,nx:-.03959,nz:.99922,s:900.657,k:83e-5,rl:.093},{x:-79.112,z:-312.088,tx:.99914,tz:.0415,nx:-.0415,nz:.99914,s:903.194,k:71e-5,rl:.084},{x:-76.577,z:-311.981,tx:.99907,tz:.04312,nx:-.04312,nz:.99907,s:905.731,k:591e-6,rl:.075},{x:-74.043,z:-311.869,tx:.99901,tz:.04444,nx:-.04444,nz:.99901,s:908.268,k:473e-6,rl:.066},{x:-71.508,z:-311.755,tx:.99897,tz:.04548,nx:-.04548,nz:.99897,s:910.805,k:356e-6,rl:.057},{x:-68.974,z:-311.639,tx:.99893,tz:.04623,nx:-.04623,nz:.99893,s:913.342,k:24e-5,rl:.049},{x:-66.439,z:-311.52,tx:.99891,tz:.04669,nx:-.04669,nz:.99891,s:915.879,k:123e-6,rl:.041},{x:-63.905,z:-311.402,tx:.9989,tz:.04686,nx:-.04686,nz:.9989,s:918.416,k:7e-6,rl:.033},{x:-61.371,z:-311.283,tx:.99891,tz:.04675,nx:-.04675,nz:.99891,s:920.953,k:-11e-5,rl:.025},{x:-58.836,z:-311.164,tx:.99893,tz:.04635,nx:-.04635,nz:.99893,s:923.491,k:-228e-6,rl:.018},{x:-56.302,z:-311.048,tx:.99896,tz:.04565,nx:-.04565,nz:.99896,s:926.028,k:-347e-6,rl:.01},{x:-53.768,z:-310.933,tx:.999,tz:.04466,nx:-.04466,nz:.999,s:928.565,k:-467e-6,rl:.004},{x:-51.233,z:-310.821,tx:.99906,tz:.04337,nx:-.04337,nz:.99906,s:931.102,k:-587e-6,rl:-.002},{x:-48.698,z:-310.713,tx:.99913,tz:.04178,nx:-.04178,nz:.99913,s:933.639,k:-708e-6,rl:-.008},{x:-46.163,z:-310.609,tx:.9992,tz:.03988,nx:-.03988,nz:.9992,s:936.176,k:-827e-6,rl:-.014},{x:-43.628,z:-310.51,tx:.99929,tz:.03766,nx:-.03766,nz:.99929,s:938.713,k:-944e-6,rl:-.019},{x:-41.093,z:-310.418,tx:.99938,tz:.03512,nx:-.03512,nz:.99938,s:941.25,k:-.001055,rl:-.023},{x:-38.557,z:-310.332,tx:.99948,tz:.03224,nx:-.03224,nz:.99948,s:943.787,k:-.001158,rl:-.027},{x:-36.021,z:-310.254,tx:.99958,tz:.02902,nx:-.02902,nz:.99958,s:946.324,k:-.00125,rl:-.031},{x:-33.485,z:-310.185,tx:.99968,tz:.02544,nx:-.02544,nz:.99968,s:948.861,k:-.001326,rl:-.034},{x:-30.949,z:-310.125,tx:.99977,tz:.0215,nx:-.0215,nz:.99977,s:951.398,k:-.001383,rl:-.036},{x:-28.412,z:-310.076,tx:.99985,tz:.01718,nx:-.01718,nz:.99985,s:953.935,k:-.001419,rl:-.038},{x:-25.876,z:-310.038,tx:.99992,tz:.01246,nx:-.01246,nz:.99992,s:956.472,k:-.001432,rl:-.039},{x:-23.339,z:-310.013,tx:.99997,tz:.00733,nx:-.00733,nz:.99997,s:959.009,k:-.001421,rl:-.04},{x:-20.801,z:-310.001,tx:1,tz:.00209,nx:-.00209,nz:1,s:961.546,k:-.001388,rl:-.041},{x:-18.265,z:-310.002,tx:1,tz:-.00216,nx:.00216,nz:1,s:964.084,k:-.001335,rl:-.041},{x:-15.728,z:-310.012,tx:.99999,tz:-.00533,nx:.00533,nz:.99999,s:966.621,k:-.001265,rl:-.04},{x:-13.19,z:-310.029,tx:.99997,tz:-.00821,nx:.00821,nz:.99997,s:969.158,k:-.001183,rl:-.039},{x:-10.654,z:-310.053,tx:.99994,tz:-.01087,nx:.01087,nz:.99994,s:971.695,k:-.001092,rl:-.038},{x:-8.117,z:-310.084,tx:.99991,tz:-.01331,nx:.01331,nz:.99991,s:974.232,k:-997e-6,rl:-.036},{x:-5.58,z:-310.121,tx:.99988,tz:-.01554,nx:.01554,nz:.99988,s:976.769,k:-9e-4,rl:-.034},{x:-3.043,z:-310.163,tx:.99985,tz:-.01756,nx:.01756,nz:.99985,s:979.306,k:-805e-6,rl:-.031},{x:-.507,z:-310.21,tx:.99981,tz:-.01937,nx:.01937,nz:.99981,s:981.843,k:-711e-6,rl:-.028},{x:2.03,z:-310.261,tx:.99978,tz:-.02098,nx:.02098,nz:.99978,s:984.38,k:-621e-6,rl:-.025},{x:4.566,z:-310.316,tx:.99975,tz:-.02239,nx:.02239,nz:.99975,s:986.917,k:-535e-6,rl:-.021},{x:7.103,z:-310.375,tx:.99972,tz:-.0236,nx:.0236,nz:.99972,s:989.454,k:-45e-5,rl:-.017},{x:9.639,z:-310.436,tx:.9997,tz:-.02462,nx:.02462,nz:.9997,s:991.991,k:-368e-6,rl:-.012},{x:12.175,z:-310.5,tx:.99968,tz:-.02543,nx:.02543,nz:.99968,s:994.528,k:-288e-6,rl:-.008},{x:14.712,z:-310.565,tx:.99966,tz:-.02606,nx:.02606,nz:.99966,s:997.065,k:-209e-6,rl:-.003},{x:17.248,z:-310.632,tx:.99965,tz:-.02649,nx:.02649,nz:.99965,s:999.602,k:-13e-5,rl:.003},{x:19.784,z:-310.7,tx:.99964,tz:-.02672,nx:.02672,nz:.99964,s:1002.139,k:-51e-6,rl:.008},{x:22.32,z:-310.768,tx:.99964,tz:-.02676,nx:.02676,nz:.99964,s:1004.677,k:28e-6,rl:.013},{x:24.856,z:-310.835,tx:.99965,tz:-.0266,nx:.0266,nz:.99965,s:1007.214,k:107e-6,rl:.019},{x:27.393,z:-310.903,tx:.99966,tz:-.02625,nx:.02625,nz:.99966,s:1009.751,k:187e-6,rl:.025},{x:29.929,z:-310.969,tx:.99967,tz:-.02569,nx:.02569,nz:.99967,s:1012.288,k:268e-6,rl:.031},{x:32.465,z:-311.033,tx:.99969,tz:-.02494,nx:.02494,nz:.99969,s:1014.825,k:35e-5,rl:.037},{x:35.001,z:-311.095,tx:.99971,tz:-.02398,nx:.02398,nz:.99971,s:1017.362,k:433e-6,rl:.043},{x:37.538,z:-311.155,tx:.99974,tz:-.02282,nx:.02282,nz:.99974,s:1019.899,k:517e-6,rl:.049},{x:40.074,z:-311.211,tx:.99977,tz:-.02144,nx:.02144,nz:.99977,s:1022.436,k:603e-6,rl:.055},{x:42.611,z:-311.263,tx:.9998,tz:-.01985,nx:.01985,nz:.9998,s:1024.973,k:691e-6,rl:.061},{x:45.147,z:-311.312,tx:.99984,tz:-.01804,nx:.01804,nz:.99984,s:1027.51,k:781e-6,rl:.067},{x:47.684,z:-311.355,tx:.99987,tz:-.016,nx:.016,nz:.99987,s:1030.047,k:873e-6,rl:.073},{x:50.221,z:-311.393,tx:.99991,tz:-.01374,nx:.01374,nz:.99991,s:1032.584,k:968e-6,rl:.08},{x:52.758,z:-311.425,tx:.99994,tz:-.01124,nx:.01124,nz:.99994,s:1035.121,k:.001065,rl:.086},{x:55.295,z:-311.45,tx:.99996,tz:-.00849,nx:.00849,nz:.99996,s:1037.658,k:.001166,rl:.092},{x:57.831,z:-311.468,tx:.99998,tz:-.0055,nx:.0055,nz:.99998,s:1040.195,k:.00127,rl:.098},{x:60.369,z:-311.478,tx:1,tz:-.00224,nx:.00224,nz:1,s:1042.732,k:.001377,rl:.104},{x:62.906,z:-311.479,tx:1,tz:.00129,nx:-.00129,nz:1,s:1045.27,k:.001488,rl:.111},{x:65.443,z:-311.471,tx:.99999,tz:.00509,nx:-.00509,nz:.99999,s:1047.807,k:.001601,rl:.117},{x:67.98,z:-311.453,tx:.99996,tz:.00919,nx:-.00919,nz:.99996,s:1050.344,k:.001716,rl:.123},{x:70.517,z:-311.425,tx:.99991,tz:.01359,nx:-.01359,nz:.99991,s:1052.881,k:.001829,rl:.13},{x:73.053,z:-311.384,tx:.99983,tz:.0183,nx:-.0183,nz:.99983,s:1055.418,k:.001938,rl:.136},{x:75.59,z:-311.332,tx:.99973,tz:.02334,nx:-.02334,nz:.99973,s:1057.955,k:.002035,rl:.143},{x:78.126,z:-311.266,tx:.99959,tz:.02874,nx:-.02874,nz:.99959,s:1060.492,k:.002115,rl:.15},{x:80.662,z:-311.186,tx:.99941,tz:.03449,nx:-.03449,nz:.99941,s:1063.029,k:.002169,rl:.157},{x:83.197,z:-311.091,tx:.99917,tz:.04062,nx:-.04062,nz:.99917,s:1065.566,k:.00219,rl:.165},{x:85.732,z:-310.98,tx:.99889,tz:.04716,nx:-.04716,nz:.99889,s:1068.103,k:.00217,rl:.173},{x:88.266,z:-310.852,tx:.99853,tz:.05411,nx:-.05411,nz:.99853,s:1070.64,k:.002105,rl:.181},{x:90.798,z:-310.705,tx:.99811,tz:.06152,nx:-.06152,nz:.99811,s:1073.177,k:.001995,rl:.189},{x:93.33,z:-310.539,tx:.99759,tz:.06939,nx:-.06939,nz:.99759,s:1075.714,k:.001845,rl:.198},{x:95.86,z:-310.353,tx:.99697,tz:.07777,nx:-.07777,nz:.99697,s:1078.251,k:.001664,rl:.208},{x:98.389,z:-310.145,tx:.99627,tz:.08624,nx:-.08624,nz:.99627,s:1080.788,k:.001466,rl:.217},{x:100.915,z:-309.916,tx:.99594,tz:.09005,nx:-.09005,nz:.99594,s:1083.325,k:.001268,rl:.228},{x:103.442,z:-309.688,tx:.99609,tz:.08837,nx:-.08837,nz:.99609,s:1085.863,k:.001089,rl:.238},{x:105.97,z:-309.467,tx:.99629,tz:.08605,nx:-.08605,nz:.99629,s:1088.4,k:947e-6,rl:.25},{x:108.497,z:-309.251,tx:.99643,tz:.08446,nx:-.08446,nz:.99643,s:1090.937,k:855e-6,rl:.262},{x:111.026,z:-309.039,tx:.9965,tz:.08359,nx:-.08359,nz:.9965,s:1093.474,k:825e-6,rl:.274},{x:113.554,z:-308.827,tx:.99651,tz:.08348,nx:-.08348,nz:.99651,s:1096.011,k:861e-6,rl:.287},{x:116.082,z:-308.615,tx:.99645,tz:.08413,nx:-.08413,nz:.99645,s:1098.548,k:964e-6,rl:.3},{x:118.61,z:-308.4,tx:.99633,tz:.08557,nx:-.08557,nz:.99633,s:1101.085,k:.001129,rl:.314},{x:121.138,z:-308.181,tx:.99614,tz:.08782,nx:-.08782,nz:.99614,s:1103.622,k:.00135,rl:.329},{x:123.664,z:-307.955,tx:.99586,tz:.09091,nx:-.09091,nz:.99586,s:1106.159,k:.001618,rl:.344},{x:126.191,z:-307.72,tx:.99549,tz:.09486,nx:-.09486,nz:.99549,s:1108.696,k:.001926,rl:.359},{x:128.716,z:-307.473,tx:.99502,tz:.0997,nx:-.0997,nz:.99502,s:1111.233,k:.002266,rl:.375},{x:131.239,z:-307.214,tx:.99442,tz:.10546,nx:-.10546,nz:.99442,s:1113.77,k:.002631,rl:.391},{x:133.761,z:-306.938,tx:.99369,tz:.11217,nx:-.11217,nz:.99369,s:1116.307,k:.003018,rl:.407},{x:136.282,z:-306.645,tx:.99279,tz:.11987,nx:-.11987,nz:.99279,s:1118.844,k:.003423,rl:.424},{x:138.799,z:-306.33,tx:.9917,tz:.12859,nx:-.12859,nz:.9917,s:1121.381,k:.003846,rl:.441},{x:141.313,z:-305.992,tx:.99038,tz:.13838,nx:-.13838,nz:.99038,s:1123.918,k:.004285,rl:.458},{x:143.824,z:-305.628,tx:.9888,tz:.14927,nx:-.14927,nz:.9888,s:1126.456,k:.004738,rl:.475},{x:146.331,z:-305.235,tx:.9869,tz:.16131,nx:-.16131,nz:.9869,s:1128.993,k:.005207,rl:.492},{x:148.832,z:-304.809,tx:.98465,tz:.17452,nx:-.17452,nz:.98465,s:1131.53,k:.005687,rl:.509},{x:151.327,z:-304.349,tx:.98199,tz:.18895,nx:-.18895,nz:.98199,s:1134.067,k:.006176,rl:.525},{x:153.814,z:-303.851,tx:.97884,tz:.20463,nx:-.20463,nz:.97884,s:1136.604,k:.006669,rl:.542},{x:156.293,z:-303.311,tx:.97514,tz:.2216,nx:-.2216,nz:.97514,s:1139.141,k:.007159,rl:.558},{x:158.762,z:-302.726,tx:.9708,tz:.23987,nx:-.23987,nz:.9708,s:1141.678,k:.007637,rl:.575},{x:161.219,z:-302.094,tx:.96575,tz:.25946,nx:-.25946,nz:.96575,s:1144.215,k:.008089,rl:.59},{x:163.662,z:-301.41,tx:.95989,tz:.28037,nx:-.28037,nz:.95989,s:1146.752,k:.008504,rl:.606},{x:166.089,z:-300.671,tx:.95312,tz:.3026,nx:-.3026,nz:.95312,s:1149.289,k:.008866,rl:.621},{x:168.498,z:-299.875,tx:.94534,tz:.3261,nx:-.3261,nz:.94534,s:1151.826,k:.009163,rl:.635},{x:170.885,z:-299.017,tx:.93644,tz:.35083,nx:-.35083,nz:.93644,s:1154.363,k:.009384,rl:.649},{x:173.249,z:-298.095,tx:.92633,tz:.37671,nx:-.37671,nz:.92633,s:1156.9,k:.00952,rl:.662},{x:175.585,z:-297.106,tx:.91492,tz:.40364,nx:-.40364,nz:.91492,s:1159.437,k:.009571,rl:.675},{x:177.89,z:-296.047,tx:.90212,tz:.43148,nx:-.43148,nz:.90212,s:1161.974,k:.00954,rl:.687},{x:180.162,z:-294.916,tx:.88919,tz:.45755,nx:-.45755,nz:.88919,s:1164.511,k:.009435,rl:.699},{x:182.402,z:-293.726,tx:.87764,tz:.47932,nx:-.47932,nz:.87764,s:1167.048,k:.009272,rl:.71},{x:184.615,z:-292.485,tx:.86688,tz:.49852,nx:-.49852,nz:.86688,s:1169.586,k:.009065,rl:.72},{x:186.8,z:-291.196,tx:.85603,tz:.51692,nx:-.51692,nz:.85603,s:1172.123,k:.008834,rl:.73},{x:188.958,z:-289.862,tx:.84511,tz:.53459,nx:-.53459,nz:.84511,s:1174.66,k:.008596,rl:.739},{x:191.088,z:-288.484,tx:.83411,tz:.5516,nx:-.5516,nz:.83411,s:1177.197,k:.008365,rl:.748},{x:193.19,z:-287.063,tx:.823,tz:.56804,nx:-.56804,nz:.823,s:1179.734,k:.008154,rl:.756},{x:195.264,z:-285.602,tx:.81179,tz:.58395,nx:-.58395,nz:.81179,s:1182.271,k:.00797,rl:.763},{x:197.309,z:-284.1,tx:.80044,tz:.59941,nx:-.59941,nz:.80044,s:1184.808,k:.007819,rl:.77},{x:199.325,z:-282.56,tx:.78895,tz:.61446,nx:-.61446,nz:.78895,s:1187.345,k:.0077,rl:.776},{x:201.312,z:-280.983,tx:.77728,tz:.62915,nx:-.62915,nz:.77728,s:1189.882,k:.007615,rl:.781},{x:203.269,z:-279.368,tx:.76542,tz:.64353,nx:-.64353,nz:.76542,s:1192.419,k:.007561,rl:.786},{x:205.195,z:-277.718,tx:.75334,tz:.65763,nx:-.65763,nz:.75334,s:1194.956,k:.007536,rl:.79},{x:207.091,z:-276.031,tx:.741,tz:.67151,nx:-.67151,nz:.741,s:1197.493,k:.007539,rl:.794},{x:208.955,z:-274.31,tx:.72837,tz:.68518,nx:-.68518,nz:.72837,s:1200.03,k:.007569,rl:.797},{x:210.787,z:-272.555,tx:.71542,tz:.69869,nx:-.69869,nz:.71542,s:1202.567,k:.007626,rl:.799},{x:212.585,z:-270.765,tx:.70211,tz:.71207,nx:-.71207,nz:.70211,s:1205.104,k:.007711,rl:.8},{x:214.349,z:-268.942,tx:.68839,tz:.72534,nx:-.72534,nz:.68839,s:1207.641,k:.007827,rl:.801},{x:216.078,z:-267.085,tx:.67422,tz:.73853,nx:-.73853,nz:.67422,s:1210.179,k:.007976,rl:.801},{x:217.77,z:-265.195,tx:.65954,tz:.75167,nx:-.75167,nz:.65954,s:1212.716,k:.008162,rl:.8},{x:219.424,z:-263.271,tx:.6443,tz:.76477,nx:-.76477,nz:.6443,s:1215.253,k:.00839,rl:.799},{x:221.039,z:-261.315,tx:.62842,tz:.77787,nx:-.77787,nz:.62842,s:1217.79,k:.008661,rl:.796},{x:222.613,z:-259.325,tx:.61185,tz:.79098,nx:-.79098,nz:.61185,s:1220.327,k:.008977,rl:.793},{x:224.143,z:-257.301,tx:.59449,tz:.8041,nx:-.8041,nz:.59449,s:1222.864,k:.009333,rl:.789},{x:225.629,z:-255.245,tx:.57626,tz:.81726,nx:-.81726,nz:.57626,s:1225.401,k:.009721,rl:.784},{x:227.067,z:-253.155,tx:.55707,tz:.83047,nx:-.83047,nz:.55707,s:1227.938,k:.010126,rl:.778},{x:228.455,z:-251.031,tx:.53679,tz:.84371,nx:-.84371,nz:.53679,s:1230.475,k:.010526,rl:.771},{x:229.791,z:-248.874,tx:.51532,tz:.857,nx:-.857,nz:.51532,s:1233.012,k:.010898,rl:.763},{x:231.07,z:-246.683,tx:.4923,tz:.87042,nx:-.87042,nz:.4923,s:1235.549,k:.011213,rl:.754},{x:232.288,z:-244.458,tx:.46338,tz:.88616,nx:-.88616,nz:.46338,s:1238.086,k:.011444,rl:.743},{x:233.421,z:-242.188,tx:.42802,tz:.90377,nx:-.90377,nz:.42802,s:1240.623,k:.011566,rl:.732},{x:234.46,z:-239.874,tx:.39215,tz:.9199,nx:-.9199,nz:.39215,s:1243.16,k:.011562,rl:.72},{x:235.41,z:-237.521,tx:.35816,tz:.93366,nx:-.93366,nz:.35816,s:1245.697,k:.011423,rl:.707},{x:236.277,z:-235.137,tx:.32619,tz:.9453,nx:-.9453,nz:.32619,s:1248.234,k:.011148,rl:.693},{x:237.065,z:-232.726,tx:.29637,tz:.95507,nx:-.95507,nz:.29637,s:1250.772,k:.010745,rl:.677},{x:237.78,z:-230.292,tx:.26872,tz:.96322,nx:-.96322,nz:.26872,s:1253.309,k:.010232,rl:.661},{x:238.428,z:-227.839,tx:.24326,tz:.96996,nx:-.96996,nz:.24326,s:1255.846,k:.009627,rl:.644},{x:239.014,z:-225.37,tx:.21995,tz:.97551,nx:-.97551,nz:.21995,s:1258.383,k:.008956,rl:.626},{x:239.544,z:-222.889,tx:.19875,tz:.98005,nx:-.98005,nz:.19875,s:1260.92,k:.00824,rl:.607},{x:240.023,z:-220.398,tx:.17958,tz:.98374,nx:-.98374,nz:.17958,s:1263.457,k:.007499,rl:.587},{x:240.455,z:-217.898,tx:.16237,tz:.98673,nx:-.98673,nz:.16237,s:1265.994,k:.00675,rl:.566},{x:240.847,z:-215.391,tx:.14706,tz:.98913,nx:-.98913,nz:.14706,s:1268.531,k:.006005,rl:.544},{x:241.201,z:-212.879,tx:.13357,tz:.99104,nx:-.99104,nz:.13357,s:1271.068,k:.005273,rl:.521},{x:241.524,z:-210.363,tx:.12183,tz:.99255,nx:-.99255,nz:.12183,s:1273.605,k:.004562,rl:.497},{x:241.82,z:-207.843,tx:.1118,tz:.99373,nx:-.99373,nz:.1118,s:1276.142,k:.003876,rl:.473},{x:242.092,z:-205.32,tx:.1034,tz:.99464,nx:-.99464,nz:.1034,s:1278.679,k:.003223,rl:.448},{x:242.344,z:-202.796,tx:.09661,tz:.99532,nx:-.99532,nz:.09661,s:1281.216,k:.002613,rl:.422},{x:242.582,z:-200.27,tx:.0914,tz:.99581,nx:-.99581,nz:.0914,s:1283.753,k:.00206,rl:.395},{x:242.808,z:-197.743,tx:.08774,tz:.99614,nx:-.99614,nz:.08774,s:1286.29,k:.001584,rl:.367},{x:243.027,z:-195.216,tx:.08563,tz:.99633,nx:-.99633,nz:.08563,s:1288.827,k:.001206,rl:.339},{x:243.243,z:-192.688,tx:.08506,tz:.99638,nx:-.99638,nz:.08506,s:1291.365,k:95e-5,rl:.309},{x:243.459,z:-190.16,tx:.08606,tz:.99629,nx:-.99629,nz:.08606,s:1293.902,k:836e-6,rl:.279},{x:243.679,z:-187.632,tx:.08865,tz:.99606,nx:-.99606,nz:.08865,s:1296.439,k:878e-6,rl:.249},{x:243.908,z:-185.106,tx:.09286,tz:.99568,nx:-.99568,nz:.09286,s:1298.976,k:.001076,rl:.217},{x:244.15,z:-182.58,tx:.09877,tz:.99511,nx:-.99511,nz:.09877,s:1301.513,k:.001418,rl:.184},{x:244.41,z:-180.056,tx:.10643,tz:.99432,nx:-.99432,nz:.10643,s:1304.05,k:.001874,rl:.151},{x:244.69,z:-177.535,tx:.11594,tz:.99326,nx:-.99326,nz:.11594,s:1306.587,k:.0024,rl:.117},{x:244.998,z:-175.016,tx:.11618,tz:.99323,nx:-.99323,nz:.11618,s:1309.124,k:.002941,rl:.082},{x:245.28,z:-172.495,tx:.09637,tz:.99535,nx:-.99535,nz:.09637,s:1311.661,k:.003438,rl:.046},{x:245.487,z:-169.967,tx:.06854,tz:.99765,nx:-.99765,nz:.06854,s:1314.198,k:.003834,rl:.009},{x:245.628,z:-167.434,tx:.04433,tz:.99902,nx:-.99902,nz:.04433,s:1316.735,k:.004082,rl:-.028},{x:245.712,z:-164.898,tx:.02353,tz:.99972,nx:-.99972,nz:.02353,s:1319.272,k:.004148,rl:-.066},{x:245.747,z:-162.361,tx:.00592,tz:.99998,nx:-.99998,nz:.00592,s:1321.809,k:.004015,rl:-.104},{x:245.742,z:-159.824,tx:-.00868,tz:.99996,nx:-.99996,nz:-.00868,s:1324.346,k:.003682,rl:-.144},{x:245.703,z:-157.288,tx:-.02042,tz:.99979,nx:-.99979,nz:-.02042,s:1326.883,k:.003164,rl:-.183},{x:245.638,z:-154.751,tx:-.02943,tz:.99957,nx:-.99957,nz:-.02943,s:1329.42,k:.002484,rl:-.224},{x:245.554,z:-152.216,tx:-.03581,tz:.99936,nx:-.99936,nz:-.03581,s:1331.958,k:.001668,rl:-.264},{x:245.456,z:-149.68,tx:-.03962,tz:.99921,nx:-.99921,nz:-.03962,s:1334.495,k:744e-6,rl:-.305},{x:245.353,z:-147.146,tx:-.04089,tz:.99916,nx:-.99916,nz:-.04089,s:1337.032,k:-266e-6,rl:-.346},{x:245.249,z:-144.611,tx:-.03962,tz:.99921,nx:-.99921,nz:-.03962,s:1339.569,k:-.001345,rl:-.387},{x:245.152,z:-142.075,tx:-.03575,tz:.99936,nx:-.99936,nz:-.03575,s:1342.106,k:-.002484,rl:-.428},{x:245.068,z:-139.54,tx:-.02922,tz:.99957,nx:-.99957,nz:-.02922,s:1344.643,k:-.003677,rl:-.468},{x:245.003,z:-137.003,tx:-.01991,tz:.9998,nx:-.9998,nz:-.01991,s:1347.18,k:-.004921,rl:-.508},{x:244.967,z:-134.467,tx:-.00765,tz:.99997,nx:-.99997,nz:-.00765,s:1349.717,k:-.006213,rl:-.548},{x:244.965,z:-131.93,tx:.00775,tz:.99997,nx:-.99997,nz:.00775,s:1352.254,k:-.007545,rl:-.586},{x:245.006,z:-129.393,tx:.02653,tz:.99965,nx:-.99965,nz:.02653,s:1354.791,k:-.008904,rl:-.624},{x:245.099,z:-126.858,tx:.04897,tz:.9988,nx:-.9988,nz:.04897,s:1357.328,k:-.010267,rl:-.661},{x:245.254,z:-124.325,tx:.07539,tz:.99715,nx:-.99715,nz:.07539,s:1359.865,k:-.011602,rl:-.697},{x:245.482,z:-121.799,tx:.10613,tz:.99435,nx:-.99435,nz:.10613,s:1362.402,k:-.012869,rl:-.731},{x:245.793,z:-119.281,tx:.14153,tz:.98993,nx:-.98993,nz:.14153,s:1364.939,k:-.014023,rl:-.764},{x:246.2,z:-116.777,tx:.18188,tz:.98332,nx:-.98332,nz:.18188,s:1367.476,k:-.015018,rl:-.795},{x:246.715,z:-114.293,tx:.22739,tz:.9738,nx:-.9738,nz:.22739,s:1370.013,k:-.015811,rl:-.825},{x:247.353,z:-111.838,tx:.27809,tz:.96055,nx:-.96055,nz:.27809,s:1372.551,k:-.01637,rl:-.853},{x:248.126,z:-109.421,tx:.33372,tz:.94267,nx:-.94267,nz:.33372,s:1375.088,k:-.016678,rl:-.879},{x:249.045,z:-107.057,tx:.39356,tz:.9193,nx:-.9193,nz:.39356,s:1377.625,k:-.016732,rl:-.904},{x:250.121,z:-104.76,tx:.44809,tz:.89399,nx:-.89399,nz:.44809,s:1380.162,k:-.016551,rl:-.926},{x:251.318,z:-102.523,tx:.48916,tz:.87219,nx:-.87219,nz:.48916,s:1382.699,k:-.016167,rl:-.947},{x:252.603,z:-100.336,tx:.52241,tz:.85269,nx:-.85269,nz:.52241,s:1385.236,k:-.015624,rl:-.965},{x:253.968,z:-98.198,tx:.55294,tz:.83322,nx:-.83322,nz:.55294,s:1387.773,k:-.014973,rl:-.981},{x:255.408,z:-96.109,tx:.58105,tz:.81387,nx:-.81387,nz:.58105,s:1390.31,k:-.014264,rl:-.996},{x:256.916,z:-94.069,tx:.60704,tz:.79467,nx:-.79467,nz:.60704,s:1392.847,k:-.013545,rl:-1.008},{x:258.487,z:-92.077,tx:.63116,tz:.77565,nx:-.77565,nz:.63116,s:1395.384,k:-.012853,rl:-1.019},{x:260.118,z:-90.134,tx:.65362,tz:.75682,nx:-.75682,nz:.65362,s:1397.921,k:-.012216,rl:-1.027},{x:261.804,z:-88.238,tx:.67463,tz:.73815,nx:-.73815,nz:.67463,s:1400.458,k:-.011649,rl:-1.033},{x:263.541,z:-86.389,tx:.69435,tz:.71963,nx:-.71963,nz:.69435,s:1402.995,k:-.011161,rl:-1.038},{x:265.326,z:-84.587,tx:.71294,tz:.70122,nx:-.70122,nz:.71294,s:1405.532,k:-.010752,rl:-1.041},{x:267.158,z:-82.831,tx:.73053,tz:.68288,nx:-.68288,nz:.73053,s:1408.069,k:-.010417,rl:-1.042},{x:269.033,z:-81.122,tx:.74724,tz:.66456,nx:-.66456,nz:.74724,s:1410.606,k:-.010153,rl:-1.041},{x:270.949,z:-79.459,tx:.76316,tz:.64621,nx:-.64621,nz:.76316,s:1413.144,k:-.009953,rl:-1.039},{x:272.905,z:-77.843,tx:.7784,tz:.62777,nx:-.62777,nz:.7784,s:1415.681,k:-.009815,rl:-1.034},{x:274.898,z:-76.274,tx:.79302,tz:.60919,nx:-.60919,nz:.79302,s:1418.218,k:-.009737,rl:-1.029},{x:276.928,z:-74.752,tx:.80711,tz:.5904,nx:-.5904,nz:.80711,s:1420.755,k:-.009719,rl:-1.021},{x:278.993,z:-73.279,tx:.82073,tz:.57131,nx:-.57131,nz:.82073,s:1423.292,k:-.009766,rl:-1.013},{x:281.092,z:-71.854,tx:.83393,tz:.55187,nx:-.55187,nz:.83393,s:1425.829,k:-.009879,rl:-1.003},{x:283.224,z:-70.479,tx:.84676,tz:.53198,nx:-.53198,nz:.84676,s:1428.366,k:-.010061,rl:-.991},{x:285.389,z:-69.155,tx:.85926,tz:.51154,nx:-.51154,nz:.85926,s:1430.903,k:-.010312,rl:-.978},{x:287.584,z:-67.883,tx:.87146,tz:.49046,nx:-.49046,nz:.87146,s:1433.44,k:-.010626,rl:-.964},{x:289.81,z:-66.666,tx:.8834,tz:.46862,nx:-.46862,nz:.8834,s:1435.977,k:-.010991,rl:-.948},{x:292.066,z:-65.506,tx:.89509,tz:.44588,nx:-.44588,nz:.89509,s:1438.514,k:-.011388,rl:-.932},{x:294.351,z:-64.404,tx:.90655,tz:.4221,nx:-.4221,nz:.90655,s:1441.051,k:-.011789,rl:-.914},{x:296.665,z:-63.364,tx:.91777,tz:.39712,nx:-.39712,nz:.91777,s:1443.588,k:-.012164,rl:-.894},{x:299.008,z:-62.389,tx:.92929,tz:.36934,nx:-.36934,nz:.92929,s:1446.125,k:-.012478,rl:-.874},{x:301.38,z:-61.49,tx:.94292,tz:.33301,nx:-.33301,nz:.94292,s:1448.662,k:-.012696,rl:-.853},{x:303.791,z:-60.7,tx:.95696,tz:.29022,nx:-.29022,nz:.95696,s:1451.199,k:-.012789,rl:-.83},{x:306.234,z:-60.018,tx:.96863,tz:.2485,nx:-.2485,nz:.96863,s:1453.736,k:-.012735,rl:-.807},{x:308.704,z:-59.44,tx:.9779,tz:.20907,nx:-.20907,nz:.9779,s:1456.274,k:-.012523,rl:-.783},{x:311.195,z:-58.958,tx:.98505,tz:.17226,nx:-.17226,nz:.98505,s:1458.811,k:-.012153,rl:-.758},{x:313.701,z:-58.566,tx:.9904,tz:.13826,nx:-.13826,nz:.9904,s:1461.348,k:-.011635,rl:-.732},{x:316.219,z:-58.256,tx:.99424,tz:.10718,nx:-.10718,nz:.99424,s:1463.885,k:-.01099,rl:-.705},{x:318.745,z:-58.022,tx:.99687,tz:.07901,nx:-.07901,nz:.99687,s:1466.422,k:-.010242,rl:-.678},{x:321.277,z:-57.855,tx:.99856,tz:.05372,nx:-.05372,nz:.99856,s:1468.959,k:-.009421,rl:-.65},{x:323.812,z:-57.749,tx:.99951,tz:.0312,nx:-.0312,nz:.99951,s:1471.496,k:-.008553,rl:-.622},{x:326.348,z:-57.697,tx:.99994,tz:.01135,nx:-.01135,nz:.99994,s:1474.033,k:-.007663,rl:-.593},{x:328.885,z:-57.692,tx:.99998,tz:-.00597,nx:.00597,nz:.99998,s:1476.57,k:-.006773,rl:-.565},{x:331.422,z:-57.727,tx:.99978,tz:-.02091,nx:.02091,nz:.99978,s:1479.107,k:-.005899,rl:-.536},{x:333.958,z:-57.798,tx:.99944,tz:-.0336,nx:.0336,nz:.99944,s:1481.644,k:-.005051,rl:-.507},{x:336.493,z:-57.898,tx:.99902,tz:-.04418,nx:.04418,nz:.99902,s:1484.181,k:-.004235,rl:-.478},{x:339.027,z:-58.022,tx:.99861,tz:-.05278,nx:.05278,nz:.99861,s:1486.718,k:-.003457,rl:-.45},{x:341.56,z:-58.166,tx:.99823,tz:-.05951,nx:.05951,nz:.99823,s:1489.255,k:-.002716,rl:-.421},{x:344.092,z:-58.324,tx:.99792,tz:-.06448,nx:.06448,nz:.99792,s:1491.792,k:-.002014,rl:-.394},{x:346.624,z:-58.493,tx:.9977,tz:-.06779,nx:.06779,nz:.9977,s:1494.329,k:-.001352,rl:-.366},{x:349.155,z:-58.668,tx:.99758,tz:-.06953,nx:.06953,nz:.99758,s:1496.867,k:-729e-6,rl:-.34},{x:351.685,z:-58.846,tx:.99756,tz:-.06977,nx:.06977,nz:.99756,s:1499.404,k:-151e-6,rl:-.314},{x:354.216,z:-59.022,tx:.99765,tz:-.06858,nx:.06858,nz:.99765,s:1501.941,k:38e-5,rl:-.289},{x:356.748,z:-59.194,tx:.99782,tz:-.06604,nx:.06604,nz:.99782,s:1504.478,k:853e-6,rl:-.265},{x:359.279,z:-59.357,tx:.99806,tz:-.06218,nx:.06218,nz:.99806,s:1507.015,k:.00126,rl:-.242},{x:361.812,z:-59.509,tx:.99837,tz:-.05707,nx:.05707,nz:.99837,s:1509.552,k:.001588,rl:-.22},{x:364.345,z:-59.647,tx:.99871,tz:-.05075,nx:.05075,nz:.99871,s:1512.089,k:.001827,rl:-.199},{x:366.88,z:-59.767,tx:.99906,tz:-.04327,nx:.04327,nz:.99906,s:1514.626,k:.001966,rl:-.179},{x:369.415,z:-59.866,tx:.9994,tz:-.03465,nx:.03465,nz:.9994,s:1517.163,k:.002002,rl:-.161},{x:371.951,z:-59.942,tx:.99969,tz:-.02494,nx:.02494,nz:.99969,s:1519.7,k:.001934,rl:-.143},{x:374.487,z:-59.993,tx:.9999,tz:-.01419,nx:.01419,nz:.9999,s:1522.237,k:.001772,rl:-.127},{x:377.024,z:-60.014,tx:1,tz:-.00241,nx:.00241,nz:1,s:1524.774,k:.00153,rl:-.111},{x:379.561,z:-60.005,tx:.99997,tz:.00715,nx:-.00715,nz:.99997,s:1527.311,k:.001231,rl:-.097},{x:382.098,z:-59.978,tx:.99997,tz:.00834,nx:-.00834,nz:.99997,s:1529.848,k:899e-6,rl:-.084},{x:384.635,z:-59.963,tx:.99999,tz:.004,nx:-.004,nz:.99999,s:1532.385,k:56e-5,rl:-.072},{x:387.172,z:-59.958,tx:1,tz:1e-5,nx:-1e-5,nz:1,s:1534.922,k:24e-5,rl:-.062},{x:389.709,z:-59.963,tx:.99999,tz:-.00357,nx:.00357,nz:.99999,s:1537.46,k:-42e-6,rl:-.052},{x:392.246,z:-59.976,tx:.99998,tz:-.00676,nx:.00676,nz:.99998,s:1539.997,k:-272e-6,rl:-.043},{x:394.783,z:-59.997,tx:.99995,tz:-.00961,nx:.00961,nz:.99995,s:1542.534,k:-443e-6,rl:-.034},{x:397.32,z:-60.025,tx:.99993,tz:-.01215,nx:.01215,nz:.99993,s:1545.071,k:-556e-6,rl:-.027},{x:399.857,z:-60.059,tx:.9999,tz:-.0144,nx:.0144,nz:.9999,s:1547.608,k:-615e-6,rl:-.02},{x:402.393,z:-60.098,tx:.99987,tz:-.0164,nx:.0164,nz:.99987,s:1550.145,k:-631e-6,rl:-.014},{x:404.93,z:-60.142,tx:.99983,tz:-.01817,nx:.01817,nz:.99983,s:1552.682,k:-612e-6,rl:-.009},{x:407.467,z:-60.19,tx:.99981,tz:-.01971,nx:.01971,nz:.99981,s:1555.219,k:-57e-5,rl:-.004},{x:410.003,z:-60.242,tx:.99978,tz:-.02104,nx:.02104,nz:.99978,s:1557.756,k:-513e-6,rl:.001},{x:412.54,z:-60.297,tx:.99975,tz:-.02218,nx:.02218,nz:.99975,s:1560.293,k:-447e-6,rl:.005},{x:415.076,z:-60.354,tx:.99973,tz:-.02314,nx:.02314,nz:.99973,s:1562.83,k:-379e-6,rl:.009},{x:417.613,z:-60.414,tx:.99971,tz:-.02393,nx:.02393,nz:.99971,s:1565.367,k:-31e-5,rl:.013},{x:420.149,z:-60.476,tx:.9997,tz:-.02456,nx:.02456,nz:.9997,s:1567.904,k:-243e-6,rl:.017},{x:422.685,z:-60.539,tx:.99969,tz:-.02502,nx:.02502,nz:.99969,s:1570.441,k:-178e-6,rl:.02},{x:425.221,z:-60.603,tx:.99968,tz:-.02534,nx:.02534,nz:.99968,s:1572.978,k:-116e-6,rl:.023},{x:427.758,z:-60.667,tx:.99967,tz:-.02551,nx:.02551,nz:.99967,s:1575.515,k:-55e-6,rl:.027},{x:430.294,z:-60.732,tx:.99967,tz:-.02553,nx:.02553,nz:.99967,s:1578.053,k:4e-6,rl:.03},{x:432.83,z:-60.797,tx:.99968,tz:-.02542,nx:.02542,nz:.99968,s:1580.59,k:61e-6,rl:.033},{x:435.367,z:-60.861,tx:.99968,tz:-.02517,nx:.02517,nz:.99968,s:1583.127,k:118e-6,rl:.036},{x:437.903,z:-60.925,tx:.99969,tz:-.02479,nx:.02479,nz:.99969,s:1585.664,k:173e-6,rl:.04},{x:440.439,z:-60.987,tx:.99971,tz:-.02427,nx:.02427,nz:.99971,s:1588.201,k:228e-6,rl:.043},{x:442.975,z:-61.048,tx:.99972,tz:-.02362,nx:.02362,nz:.99972,s:1590.738,k:283e-6,rl:.047},{x:445.512,z:-61.107,tx:.99974,tz:-.02284,nx:.02284,nz:.99974,s:1593.275,k:338e-6,rl:.05},{x:448.048,z:-61.164,tx:.99976,tz:-.02193,nx:.02193,nz:.99976,s:1595.812,k:394e-6,rl:.054},{x:450.585,z:-61.218,tx:.99978,tz:-.02088,nx:.02088,nz:.99978,s:1598.349,k:45e-5,rl:.058},{x:453.121,z:-61.27,tx:.99981,tz:-.01969,nx:.01969,nz:.99981,s:1600.886,k:507e-6,rl:.062},{x:455.658,z:-61.318,tx:.99983,tz:-.01837,nx:.01837,nz:.99983,s:1603.423,k:565e-6,rl:.066},{x:458.195,z:-61.363,tx:.99986,tz:-.0169,nx:.0169,nz:.99986,s:1605.96,k:625e-6,rl:.07},{x:460.731,z:-61.404,tx:.99988,tz:-.01528,nx:.01528,nz:.99988,s:1608.497,k:687e-6,rl:.074},{x:463.268,z:-61.44,tx:.99991,tz:-.01352,nx:.01352,nz:.99991,s:1611.034,k:751e-6,rl:.079},{x:465.805,z:-61.472,tx:.99993,tz:-.0116,nx:.0116,nz:.99993,s:1613.571,k:817e-6,rl:.083},{x:468.342,z:-61.499,tx:.99995,tz:-.00952,nx:.00952,nz:.99995,s:1616.108,k:886e-6,rl:.088},{x:470.879,z:-61.521,tx:.99997,tz:-.00727,nx:.00727,nz:.99997,s:1618.646,k:959e-6,rl:.092},{x:473.416,z:-61.536,tx:.99999,tz:-.00484,nx:.00484,nz:.99999,s:1621.183,k:.001036,rl:.097},{x:475.953,z:-61.545,tx:1,tz:-.00223,nx:.00223,nz:1,s:1623.72,k:.001116,rl:.102},{x:478.49,z:-61.547,tx:1,tz:58e-5,nx:-58e-5,nz:1,s:1626.257,k:.001202,rl:.107},{x:481.027,z:-61.542,tx:.99999,tz:.0036,nx:-.0036,nz:.99999,s:1628.794,k:.001293,rl:.112},{x:483.564,z:-61.529,tx:.99998,tz:.00684,nx:-.00684,nz:.99998,s:1631.331,k:.00139,rl:.117},{x:486.101,z:-61.508,tx:.99995,tz:.01031,nx:-.01031,nz:.99995,s:1633.868,k:.001492,rl:.122},{x:488.638,z:-61.477,tx:.9999,tz:.01404,nx:-.01404,nz:.9999,s:1636.405,k:.001597,rl:.128},{x:491.175,z:-61.436,tx:.99984,tz:.01803,nx:-.01803,nz:.99984,s:1638.942,k:.001705,rl:.133},{x:493.711,z:-61.385,tx:.99975,tz:.02232,nx:-.02232,nz:.99975,s:1641.479,k:.00181,rl:.139},{x:496.248,z:-61.323,tx:.99964,tz:.02693,nx:-.02693,nz:.99964,s:1644.016,k:.001908,rl:.145},{x:498.784,z:-61.249,tx:.99949,tz:.03187,nx:-.03187,nz:.99949,s:1646.553,k:.001991,rl:.151},{x:501.319,z:-61.161,tx:.99931,tz:.0372,nx:-.0372,nz:.99931,s:1649.09,k:.002051,rl:.158},{x:503.854,z:-61.06,tx:.99908,tz:.04294,nx:-.04294,nz:.99908,s:1651.627,k:.002081,rl:.164},{x:506.389,z:-60.943,tx:.99879,tz:.04913,nx:-.04913,nz:.99879,s:1654.164,k:.002073,rl:.171},{x:508.922,z:-60.811,tx:.99844,tz:.05582,nx:-.05582,nz:.99844,s:1656.701,k:.002022,rl:.179},{x:511.455,z:-60.66,tx:.99801,tz:.06308,nx:-.06308,nz:.99801,s:1659.239,k:.001929,rl:.186},{x:513.986,z:-60.491,tx:.99748,tz:.07096,nx:-.07096,nz:.99748,s:1661.776,k:.001798,rl:.194},{x:516.516,z:-60.3,tx:.99683,tz:.07954,nx:-.07954,nz:.99683,s:1664.313,k:.001637,rl:.203},{x:519.044,z:-60.087,tx:.99615,tz:.08766,nx:-.08766,nz:.99615,s:1666.85,k:.001462,rl:.211},{x:521.57,z:-59.855,tx:.9959,tz:.0905,nx:-.0905,nz:.9959,s:1669.387,k:.001287,rl:.221},{x:524.097,z:-59.628,tx:.99606,tz:.08873,nx:-.08873,nz:.99606,s:1671.924,k:.001131,rl:.23},{x:526.624,z:-59.405,tx:.9962,tz:.08708,nx:-.08708,nz:.9962,s:1674.461,k:.001011,rl:.24},{x:529.152,z:-59.186,tx:.99629,tz:.08606,nx:-.08606,nz:.99629,s:1676.998,k:941e-6,rl:.25},{x:531.68,z:-58.969,tx:.99632,tz:.08568,nx:-.08568,nz:.99632,s:1679.535,k:93e-5,rl:.261},{x:534.208,z:-58.751,tx:.9963,tz:.086,nx:-.086,nz:.9963,s:1682.072,k:983e-6,rl:.272},{x:536.735,z:-58.532,tx:.9962,tz:.08705,nx:-.08705,nz:.9962,s:1684.609,k:.0011,rl:.283},{x:539.262,z:-58.309,tx:.99604,tz:.08886,nx:-.08886,nz:.99604,s:1687.146,k:.001276,rl:.295},{x:541.789,z:-58.081,tx:.99581,tz:.09148,nx:-.09148,nz:.99581,s:1689.683,k:.001507,rl:.307},{x:544.315,z:-57.845,tx:.99548,tz:.09495,nx:-.09495,nz:.99548,s:1692.22,k:.001782,rl:.319},{x:546.84,z:-57.599,tx:.99506,tz:.09929,nx:-.09929,nz:.99506,s:1694.757,k:.002094,rl:.332},{x:549.364,z:-57.341,tx:.99452,tz:.10456,nx:-.10456,nz:.99452,s:1697.294,k:.002434,rl:.345},{x:551.887,z:-57.069,tx:.99385,tz:.11077,nx:-.11077,nz:.99385,s:1699.832,k:.002798,rl:.357},{x:554.407,z:-56.779,tx:.99302,tz:.11798,nx:-.11798,nz:.99302,s:1702.369,k:.003178,rl:.37},{x:556.925,z:-56.47,tx:.992,tz:.1262,nx:-.1262,nz:.992,s:1704.906,k:.00357,rl:.383},{x:559.441,z:-56.139,tx:.99078,tz:.13546,nx:-.13546,nz:.99078,s:1707.443,k:.003972,rl:.396},{x:561.953,z:-55.783,tx:.98932,tz:.14579,nx:-.14579,nz:.98932,s:1709.98,k:.00438,rl:.409},{x:564.46,z:-55.399,tx:.98757,tz:.1572,nx:-.1572,nz:.98757,s:1712.517,k:.004792,rl:.422},{x:566.963,z:-54.985,tx:.9855,tz:.1697,nx:-.1697,nz:.9855,s:1715.054,k:.005203,rl:.435},{x:569.461,z:-54.538,tx:.98306,tz:.18329,nx:-.18329,nz:.98306,s:1717.591,k:.005609,rl:.447},{x:571.951,z:-54.055,tx:.98021,tz:.19796,nx:-.19796,nz:.98021,s:1720.128,k:.006007,rl:.459},{x:574.434,z:-53.534,tx:.9769,tz:.21369,nx:-.21369,nz:.9769,s:1722.665,k:.006389,rl:.471},{x:576.908,z:-52.971,tx:.97309,tz:.23044,nx:-.23044,nz:.97309,s:1725.202,k:.006748,rl:.482},{x:579.372,z:-52.365,tx:.96872,tz:.24817,nx:-.24817,nz:.96872,s:1727.739,k:.007077,rl:.493},{x:581.823,z:-51.712,tx:.96375,tz:.26681,nx:-.26681,nz:.96375,s:1730.276,k:.007366,rl:.503},{x:584.261,z:-51.011,tx:.95814,tz:.2863,nx:-.2863,nz:.95814,s:1732.813,k:.007606,rl:.513},{x:586.685,z:-50.259,tx:.95186,tz:.30653,nx:-.30653,nz:.95186,s:1735.35,k:.007788,rl:.523},{x:589.091,z:-49.456,tx:.94488,tz:.32741,nx:-.32741,nz:.94488,s:1737.887,k:.007906,rl:.532},{x:591.479,z:-48.598,tx:.93719,tz:.34883,nx:-.34883,nz:.93719,s:1740.424,k:.007956,rl:.54},{x:593.846,z:-47.686,tx:.92877,tz:.37065,nx:-.37065,nz:.92877,s:1742.962,k:.007937,rl:.548},{x:596.191,z:-46.718,tx:.91964,tz:.39275,nx:-.39275,nz:.91964,s:1745.499,k:.007854,rl:.555},{x:598.512,z:-45.693,tx:.90991,tz:.4148,nx:-.4148,nz:.90991,s:1748.036,k:.007714,rl:.562},{x:600.807,z:-44.613,tx:.90077,tz:.4343,nx:-.4343,nz:.90077,s:1750.573,k:.007529,rl:.569},{x:603.082,z:-43.489,tx:.8928,tz:.45045,nx:-.45045,nz:.8928,s:1753.11,k:.007311,rl:.574},{x:605.337,z:-42.327,tx:.88514,tz:.46532,nx:-.46532,nz:.88514,s:1755.647,k:.007076,rl:.58},{x:607.573,z:-41.129,tx:.87748,tz:.47961,nx:-.47961,nz:.87748,s:1758.184,k:.006838,rl:.585},{x:609.79,z:-39.894,tx:.86981,tz:.49338,nx:-.49338,nz:.86981,s:1760.721,k:.006607,rl:.589},{x:611.987,z:-38.625,tx:.86213,tz:.50669,nx:-.50669,nz:.86213,s:1763.258,k:.006395,rl:.593},{x:614.164,z:-37.323,tx:.85441,tz:.5196,nx:-.5196,nz:.85441,s:1765.795,k:.006207,rl:.597},{x:616.322,z:-35.989,tx:.84665,tz:.53215,nx:-.53215,nz:.84665,s:1768.332,k:.006047,rl:.6},{x:618.46,z:-34.623,tx:.83884,tz:.54438,nx:-.54438,nz:.83884,s:1770.869,k:.005916,rl:.603},{x:620.578,z:-33.227,tx:.83096,tz:.55634,nx:-.55634,nz:.83096,s:1773.406,k:.005812,rl:.606},{x:622.676,z:-31.8,tx:.82299,tz:.56805,nx:-.56805,nz:.82299,s:1775.943,k:.005733,rl:.609},{x:624.754,z:-30.344,tx:.81493,tz:.57956,nx:-.57956,nz:.81493,s:1778.48,k:.005678,rl:.611},{x:626.811,z:-28.859,tx:.80675,tz:.59089,nx:-.59089,nz:.80675,s:1781.017,k:.005642,rl:.613},{x:628.847,z:-27.346,tx:.79845,tz:.60206,nx:-.60206,nz:.79845,s:1783.555,k:.005625,rl:.615},{x:630.862,z:-25.805,tx:.78999,tz:.61312,nx:-.61312,nz:.78999,s:1786.092,k:.005624,rl:.617},{x:632.856,z:-24.235,tx:.78137,tz:.62407,nx:-.62407,nz:.78137,s:1788.629,k:.005639,rl:.619},{x:634.827,z:-22.638,tx:.77255,tz:.63495,nx:-.63495,nz:.77255,s:1791.166,k:.005668,rl:.621},{x:636.776,z:-21.013,tx:.76353,tz:.64578,nx:-.64578,nz:.76353,s:1793.703,k:.005713,rl:.622},{x:638.701,z:-19.361,tx:.75427,tz:.65657,nx:-.65657,nz:.75427,s:1796.24,k:.005772,rl:.624},{x:640.603,z:-17.682,tx:.74475,tz:.66734,nx:-.66734,nz:.74475,s:1798.777,k:.005846,rl:.625},{x:642.48,z:-15.975,tx:.73495,tz:.67813,nx:-.67813,nz:.73495,s:1801.314,k:.005935,rl:.626},{x:644.332,z:-14.241,tx:.72482,tz:.68893,nx:-.68893,nz:.72482,s:1803.851,k:.006041,rl:.627},{x:646.158,z:-12.48,tx:.71436,tz:.69978,nx:-.69978,nz:.71436,s:1806.388,k:.006163,rl:.628},{x:647.956,z:-10.691,tx:.7035,tz:.71069,nx:-.71069,nz:.7035,s:1808.925,k:.006302,rl:.629},{x:649.727,z:-8.874,tx:.69223,tz:.72168,nx:-.72168,nz:.69223,s:1811.462,k:.006457,rl:.629},{x:651.469,z:-7.029,tx:.6805,tz:.73275,nx:-.73275,nz:.6805,s:1813.999,k:.00663,rl:.63},{x:653.18,z:-5.156,tx:.66825,tz:.74394,nx:-.74394,nz:.66825,s:1816.536,k:.006817,rl:.63},{x:654.859,z:-3.254,tx:.65545,tz:.75524,nx:-.75524,nz:.65545,s:1819.073,k:.007016,rl:.629},{x:656.506,z:-1.324,tx:.64203,tz:.76668,nx:-.76668,nz:.64203,s:1821.61,k:.007223,rl:.629},{x:658.117,z:.636,tx:.62794,tz:.77826,nx:-.77826,nz:.62794,s:1824.148,k:.007433,rl:.627},{x:659.692,z:2.625,tx:.61311,tz:.79,nx:-.79,nz:.61311,s:1826.685,k:.007638,rl:.626},{x:661.228,z:4.644,tx:.59746,tz:.8019,nx:-.8019,nz:.59746,s:1829.222,k:.00783,rl:.624},{x:662.723,z:6.694,tx:.5809,tz:.81397,nx:-.81397,nz:.5809,s:1831.759,k:.007999,rl:.622},{x:664.175,z:8.774,tx:.5633,tz:.82626,nx:-.82626,nz:.5633,s:1834.296,k:.008138,rl:.619},{x:665.581,z:10.886,tx:.54417,tz:.83897,nx:-.83897,nz:.54417,s:1836.833,k:.008238,rl:.615},{x:666.936,z:13.031,tx:.52398,tz:.85173,nx:-.85173,nz:.52398,s:1839.37,k:.008293,rl:.611},{x:668.24,z:15.207,tx:.50375,tz:.86385,nx:-.86385,nz:.50375,s:1841.907,k:.0083,rl:.607},{x:669.492,z:17.413,tx:.48372,tz:.87522,nx:-.87522,nz:.48372,s:1844.444,k:.008256,rl:.602},{x:670.694,z:19.648,tx:.46398,tz:.88585,nx:-.88585,nz:.46398,s:1846.981,k:.008163,rl:.596},{x:671.846,z:21.908,tx:.44459,tz:.89573,nx:-.89573,nz:.44459,s:1849.518,k:.008025,rl:.59},{x:672.95,z:24.192,tx:.42563,tz:.9049,nx:-.9049,nz:.42563,s:1852.055,k:.007846,rl:.584},{x:674.006,z:26.499,tx:.40715,tz:.91336,nx:-.91336,nz:.40715,s:1854.592,k:.007633,rl:.577},{x:675.015,z:28.827,tx:.3892,tz:.92115,nx:-.92115,nz:.3892,s:1857.129,k:.007393,rl:.569},{x:675.98,z:31.173,tx:.37184,tz:.9283,nx:-.9283,nz:.37184,s:1859.666,k:.00713,rl:.561},{x:676.902,z:33.537,tx:.35509,tz:.93483,nx:-.93483,nz:.35509,s:1862.203,k:.006853,rl:.552},{x:677.782,z:35.916,tx:.33898,tz:.94079,nx:-.94079,nz:.33898,s:1864.741,k:.006564,rl:.544},{x:678.622,z:38.31,tx:.32354,tz:.94621,nx:-.94621,nz:.32354,s:1867.278,k:.006269,rl:.534},{x:679.424,z:40.717,tx:.30879,tz:.95113,nx:-.95113,nz:.30879,s:1869.815,k:.005971,rl:.525},{x:680.189,z:43.136,tx:.29473,tz:.95558,nx:-.95558,nz:.29473,s:1872.352,k:.005673,rl:.515},{x:680.919,z:45.566,tx:.28137,tz:.9596,nx:-.9596,nz:.28137,s:1874.889,k:.005375,rl:.505},{x:681.616,z:48.005,tx:.26871,tz:.96322,nx:-.96322,nz:.26871,s:1877.426,k:.00508,rl:.495},{x:682.282,z:50.453,tx:.25674,tz:.96648,nx:-.96648,nz:.25674,s:1879.963,k:.004789,rl:.484},{x:682.919,z:52.909,tx:.24547,tz:.9694,nx:-.9694,nz:.24547,s:1882.5,k:.004503,rl:.474},{x:683.528,z:55.372,tx:.23489,tz:.97202,nx:-.97202,nz:.23489,s:1885.037,k:.004224,rl:.463},{x:684.111,z:57.841,tx:.22497,tz:.97436,nx:-.97436,nz:.22497,s:1887.574,k:.003953,rl:.452},{x:684.669,z:60.316,tx:.21572,tz:.97646,nx:-.97646,nz:.21572,s:1890.111,k:.003695,rl:.442},{x:685.205,z:62.796,tx:.20711,tz:.97832,nx:-.97832,nz:.20711,s:1892.648,k:.003451,rl:.431},{x:685.72,z:65.28,tx:.19914,tz:.97997,nx:-.97997,nz:.19914,s:1895.185,k:.003228,rl:.421},{x:686.216,z:67.768,tx:.19178,tz:.98144,nx:-.98144,nz:.19178,s:1897.722,k:.003031,rl:.41},{x:686.694,z:70.26,tx:.18503,tz:.98273,nx:-.98273,nz:.18503,s:1900.259,k:.002869,rl:.4},{x:687.155,z:72.755,tx:.17886,tz:.98388,nx:-.98388,nz:.17886,s:1902.796,k:.002748,rl:.39},{x:687.601,z:75.252,tx:.17325,tz:.98488,nx:-.98488,nz:.17325,s:1905.334,k:.002675,rl:.38},{x:688.034,z:77.752,tx:.1682,tz:.98575,nx:-.98575,nz:.1682,s:1907.871,k:.002654,rl:.37},{x:688.455,z:80.254,tx:.16369,tz:.98651,nx:-.98651,nz:.16369,s:1910.408,k:.002684,rl:.36},{x:688.864,z:82.758,tx:.15969,tz:.98717,nx:-.98717,nz:.15969,s:1912.945,k:.002764,rl:.351},{x:689.265,z:85.263,tx:.15621,tz:.98772,nx:-.98772,nz:.15621,s:1915.482,k:.002883,rl:.341},{x:689.657,z:87.769,tx:.15318,tz:.9882,nx:-.9882,nz:.15318,s:1918.019,k:.00303,rl:.332},{x:690.041,z:90.269,tx:.14698,tz:.98914,nx:-.98914,nz:.14698,s:1920.556,k:.00319,rl:.323},{x:690.403,z:92.788,tx:.13543,tz:.99079,nx:-.99079,nz:.13543,s:1923.093,k:.003345,rl:.314},{x:690.729,z:95.304,tx:.12222,tz:.9925,nx:-.9925,nz:.12222,s:1925.63,k:.00348,rl:.306},{x:691.023,z:97.824,tx:.1098,tz:.99395,nx:-.99395,nz:.1098,s:1928.167,k:.003581,rl:.297},{x:691.286,z:100.348,tx:.09811,tz:.99518,nx:-.99518,nz:.09811,s:1930.704,k:.00364,rl:.288},{x:691.521,z:102.874,tx:.08711,tz:.9962,nx:-.9962,nz:.08711,s:1933.241,k:.003652,rl:.28},{x:691.728,z:105.402,tx:.07676,tz:.99705,nx:-.99705,nz:.07676,s:1935.778,k:.003617,rl:.271},{x:691.91,z:107.933,tx:.06702,tz:.99775,nx:-.99775,nz:.06702,s:1938.315,k:.00354,rl:.263},{x:692.068,z:110.465,tx:.05787,tz:.99832,nx:-.99832,nz:.05787,s:1940.852,k:.003427,rl:.254},{x:692.204,z:112.998,tx:.04926,tz:.99879,nx:-.99879,nz:.04926,s:1943.389,k:.003288,rl:.246},{x:692.318,z:115.533,tx:.04118,tz:.99915,nx:-.99915,nz:.04118,s:1945.927,k:.003131,rl:.237},{x:692.413,z:118.068,tx:.0336,tz:.99944,nx:-.99944,nz:.0336,s:1948.464,k:.002964,rl:.229},{x:692.489,z:120.604,tx:.02649,tz:.99965,nx:-.99965,nz:.02649,s:1951.001,k:.002792,rl:.22},{x:692.547,z:123.14,tx:.01982,tz:.9998,nx:-.9998,nz:.01982,s:1953.538,k:.002622,rl:.212},{x:692.589,z:125.677,tx:.01358,tz:.99991,nx:-.99991,nz:.01358,s:1956.075,k:.002455,rl:.203},{x:692.616,z:128.214,tx:.00775,tz:.99997,nx:-.99997,nz:.00775,s:1958.612,k:.002293,rl:.194},{x:692.629,z:130.751,tx:.00231,tz:1,nx:-1,nz:.00231,s:1961.149,k:.002137,rl:.186},{x:692.628,z:133.288,tx:-.00275,tz:1,nx:-1,nz:-.00275,s:1963.686,k:.001988,rl:.177},{x:692.615,z:135.825,tx:-.00746,tz:.99997,nx:-.99997,nz:-.00746,s:1966.223,k:.001844,rl:.168},{x:692.59,z:138.362,tx:-.01183,tz:.99993,nx:-.99993,nz:-.01183,s:1968.76,k:.001707,rl:.159},{x:692.555,z:140.899,tx:-.01586,tz:.99987,nx:-.99987,nz:-.01586,s:1971.297,k:.001574,rl:.15},{x:692.509,z:143.436,tx:-.01958,tz:.99981,nx:-.99981,nz:-.01958,s:1973.834,k:.001446,rl:.141},{x:692.455,z:145.972,tx:-.02298,tz:.99974,nx:-.99974,nz:-.02298,s:1976.371,k:.001322,rl:.132},{x:692.393,z:148.508,tx:-.02609,tz:.99966,nx:-.99966,nz:-.02609,s:1978.908,k:.001202,rl:.123},{x:692.323,z:151.045,tx:-.0289,tz:.99958,nx:-.99958,nz:-.0289,s:1981.445,k:.001086,rl:.114},{x:692.246,z:153.58,tx:-.03143,tz:.99951,nx:-.99951,nz:-.03143,s:1983.982,k:973e-6,rl:.105},{x:692.163,z:156.116,tx:-.03369,tz:.99943,nx:-.99943,nz:-.03369,s:1986.52,k:862e-6,rl:.096},{x:692.075,z:158.652,tx:-.03568,tz:.99936,nx:-.99936,nz:-.03568,s:1989.057,k:754e-6,rl:.087},{x:691.982,z:161.187,tx:-.03741,tz:.9993,nx:-.9993,nz:-.03741,s:1991.594,k:649e-6,rl:.079},{x:691.885,z:163.722,tx:-.03887,tz:.99924,nx:-.99924,nz:-.03887,s:1994.131,k:545e-6,rl:.07},{x:691.785,z:166.257,tx:-.04008,tz:.9992,nx:-.9992,nz:-.04008,s:1996.668,k:443e-6,rl:.062},{x:691.682,z:168.792,tx:-.04105,tz:.99916,nx:-.99916,nz:-.04105,s:1999.205,k:342e-6,rl:.053},{x:691.577,z:171.327,tx:-.04176,tz:.99913,nx:-.99913,nz:-.04176,s:2001.742,k:242e-6,rl:.045},{x:691.47,z:173.862,tx:-.04223,tz:.99911,nx:-.99911,nz:-.04223,s:2004.279,k:143e-6,rl:.037},{x:691.363,z:176.397,tx:-.04246,tz:.9991,nx:-.9991,nz:-.04246,s:2006.816,k:45e-6,rl:.03},{x:691.255,z:178.932,tx:-.04244,tz:.9991,nx:-.9991,nz:-.04244,s:2009.353,k:-53e-6,rl:.022},{x:691.147,z:181.466,tx:-.04218,tz:.99911,nx:-.99911,nz:-.04218,s:2011.89,k:-15e-5,rl:.015},{x:691.041,z:184.001,tx:-.04168,tz:.99913,nx:-.99913,nz:-.04168,s:2014.427,k:-248e-6,rl:.008},{x:690.936,z:186.536,tx:-.04094,tz:.99916,nx:-.99916,nz:-.04094,s:2016.964,k:-346e-6,rl:.002},{x:690.833,z:189.071,tx:-.03996,tz:.9992,nx:-.9992,nz:-.03996,s:2019.501,k:-445e-6,rl:-.004},{x:690.733,z:191.606,tx:-.03873,tz:.99925,nx:-.99925,nz:-.03873,s:2022.038,k:-544e-6,rl:-.01},{x:690.636,z:194.141,tx:-.03725,tz:.99931,nx:-.99931,nz:-.03725,s:2024.575,k:-643e-6,rl:-.015},{x:690.544,z:196.677,tx:-.03552,tz:.99937,nx:-.99937,nz:-.03552,s:2027.112,k:-743e-6,rl:-.02},{x:690.456,z:199.212,tx:-.03354,tz:.99944,nx:-.99944,nz:-.03354,s:2029.65,k:-842e-6,rl:-.025},{x:690.374,z:201.748,tx:-.0313,tz:.99951,nx:-.99951,nz:-.0313,s:2032.187,k:-939e-6,rl:-.029},{x:690.297,z:204.284,tx:-.0288,tz:.99959,nx:-.99959,nz:-.0288,s:2034.724,k:-.001033,rl:-.032},{x:690.228,z:206.82,tx:-.02604,tz:.99966,nx:-.99966,nz:-.02604,s:2037.261,k:-.001122,rl:-.035},{x:690.165,z:209.356,tx:-.02299,tz:.99974,nx:-.99974,nz:-.02299,s:2039.798,k:-.001204,rl:-.038},{x:690.111,z:211.893,tx:-.01967,tz:.99981,nx:-.99981,nz:-.01967,s:2042.335,k:-.001275,rl:-.04},{x:690.065,z:214.43,tx:-.01606,tz:.99987,nx:-.99987,nz:-.01606,s:2044.872,k:-.001332,rl:-.042},{x:690.029,z:216.966,tx:-.01216,tz:.99993,nx:-.99993,nz:-.01216,s:2047.409,k:-.001374,rl:-.043},{x:690.004,z:219.503,tx:-.00787,tz:.99997,nx:-.99997,nz:-.00787,s:2049.946,k:-.001398,rl:-.044},{x:689.99,z:222.04,tx:-.00322,tz:.99999,nx:-.99999,nz:-.00322,s:2052.483,k:-.001403,rl:-.044},{x:689.987,z:224.577,tx:.00136,tz:1,nx:-1,nz:.00136,s:2055.02,k:-.001389,rl:-.044},{x:689.996,z:227.114,tx:.00557,tz:.99998,nx:-.99998,nz:.00557,s:2057.557,k:-.001355,rl:-.043},{x:690.016,z:229.651,tx:.00942,tz:.99996,nx:-.99996,nz:.00942,s:2060.094,k:-.001304,rl:-.042},{x:690.044,z:232.188,tx:.01293,tz:.99992,nx:-.99992,nz:.01293,s:2062.631,k:-.001238,rl:-.04},{x:690.081,z:234.725,tx:.01612,tz:.99987,nx:-.99987,nz:.01612,s:2065.168,k:-.001159,rl:-.038},{x:690.126,z:237.262,tx:.019,tz:.99982,nx:-.99982,nz:.019,s:2067.705,k:-.001072,rl:-.035},{x:690.178,z:239.798,tx:.02159,tz:.99977,nx:-.99977,nz:.02159,s:2070.243,k:-977e-6,rl:-.032},{x:690.236,z:242.335,tx:.0239,tz:.99971,nx:-.99971,nz:.0239,s:2072.78,k:-879e-6,rl:-.028},{x:690.299,z:244.871,tx:.02594,tz:.99966,nx:-.99966,nz:.02594,s:2075.317,k:-779e-6,rl:-.024},{x:690.367,z:247.407,tx:.02772,tz:.99962,nx:-.99962,nz:.02772,s:2077.854,k:-678e-6,rl:-.019},{x:690.44,z:249.943,tx:.02924,tz:.99957,nx:-.99957,nz:.02924,s:2080.391,k:-578e-6,rl:-.014},{x:690.516,z:252.479,tx:.03052,tz:.99953,nx:-.99953,nz:.03052,s:2082.928,k:-48e-5,rl:-.009},{x:690.595,z:255.015,tx:.03156,tz:.9995,nx:-.9995,nz:.03156,s:2085.465,k:-383e-6,rl:-.003},{x:690.676,z:257.551,tx:.03237,tz:.99948,nx:-.99948,nz:.03237,s:2088.002,k:-288e-6,rl:.004},{x:690.759,z:260.086,tx:.03294,tz:.99946,nx:-.99946,nz:.03294,s:2090.539,k:-195e-6,rl:.01},{x:690.843,z:262.622,tx:.03329,tz:.99945,nx:-.99945,nz:.03329,s:2093.076,k:-102e-6,rl:.017},{x:690.928,z:265.158,tx:.03342,tz:.99944,nx:-.99944,nz:.03342,s:2095.613,k:-11e-6,rl:.025},{x:691.012,z:267.693,tx:.03332,tz:.99944,nx:-.99944,nz:.03332,s:2098.15,k:8e-5,rl:.032},{x:691.097,z:270.229,tx:.033,tz:.99946,nx:-.99946,nz:.033,s:2100.687,k:171e-6,rl:.041},{x:691.18,z:272.765,tx:.03245,tz:.99947,nx:-.99947,nz:.03245,s:2103.224,k:261e-6,rl:.049},{x:691.261,z:275.3,tx:.03169,tz:.9995,nx:-.9995,nz:.03169,s:2105.761,k:353e-6,rl:.058},{x:691.341,z:277.836,tx:.0307,tz:.99953,nx:-.99953,nz:.0307,s:2108.298,k:444e-6,rl:.066},{x:691.417,z:280.372,tx:.02949,tz:.99957,nx:-.99957,nz:.02949,s:2110.836,k:537e-6,rl:.076},{x:691.49,z:282.908,tx:.02805,tz:.99961,nx:-.99961,nz:.02805,s:2113.373,k:631e-6,rl:.085},{x:691.56,z:285.444,tx:.02637,tz:.99965,nx:-.99965,nz:.02637,s:2115.91,k:727e-6,rl:.095},{x:691.624,z:287.981,tx:.02446,tz:.9997,nx:-.9997,nz:.02446,s:2118.447,k:825e-6,rl:.105},{x:691.684,z:290.517,tx:.02231,tz:.99975,nx:-.99975,nz:.02231,s:2120.984,k:926e-6,rl:.115},{x:691.737,z:293.053,tx:.01991,tz:.9998,nx:-.9998,nz:.01991,s:2123.521,k:.001029,rl:.125},{x:691.785,z:295.59,tx:.01726,tz:.99985,nx:-.99985,nz:.01726,s:2126.058,k:.001136,rl:.135},{x:691.825,z:298.127,tx:.01434,tz:.9999,nx:-.9999,nz:.01434,s:2128.595,k:.001246,rl:.146},{x:691.857,z:300.664,tx:.01115,tz:.99994,nx:-.99994,nz:.01115,s:2131.132,k:.001361,rl:.156},{x:691.881,z:303.201,tx:.00767,tz:.99997,nx:-.99997,nz:.00767,s:2133.669,k:.001481,rl:.167},{x:691.896,z:305.738,tx:.0039,tz:.99999,nx:-.99999,nz:.0039,s:2136.206,k:.001606,rl:.178},{x:691.901,z:308.275,tx:-18e-5,tz:1,nx:-1,nz:-18e-5,s:2138.743,k:.001737,rl:.189},{x:691.895,z:310.812,tx:-.00458,tz:.99999,nx:-.99999,nz:-.00458,s:2141.28,k:.001876,rl:.2},{x:691.878,z:313.349,tx:-.00932,tz:.99996,nx:-.99996,nz:-.00932,s:2143.817,k:.002021,rl:.211},{x:691.848,z:315.886,tx:-.01441,tz:.9999,nx:-.9999,nz:-.01441,s:2146.354,k:.002175,rl:.222},{x:691.805,z:318.422,tx:-.01989,tz:.9998,nx:-.9998,nz:-.01989,s:2148.891,k:.002339,rl:.233},{x:691.747,z:320.959,tx:-.02576,tz:.99967,nx:-.99967,nz:-.02576,s:2151.429,k:.002513,rl:.244},{x:691.674,z:323.495,tx:-.03206,tz:.99949,nx:-.99949,nz:-.03206,s:2153.966,k:.002697,rl:.255},{x:691.585,z:326.03,tx:-.03881,tz:.99925,nx:-.99925,nz:-.03881,s:2156.503,k:.002893,rl:.266},{x:691.477,z:328.565,tx:-.04604,tz:.99894,nx:-.99894,nz:-.04604,s:2159.04,k:.003099,rl:.278},{x:691.351,z:331.099,tx:-.05379,tz:.99855,nx:-.99855,nz:-.05379,s:2161.577,k:.003314,rl:.289},{x:691.204,z:333.632,tx:-.06209,tz:.99807,nx:-.99807,nz:-.06209,s:2164.114,k:.003533,rl:.3},{x:691.036,z:336.163,tx:-.07099,tz:.99748,nx:-.99748,nz:-.07099,s:2166.651,k:.003752,rl:.311},{x:690.844,z:338.693,tx:-.08053,tz:.99675,nx:-.99675,nz:-.08053,s:2169.188,k:.003963,rl:.323},{x:690.627,z:341.221,tx:-.09076,tz:.99587,nx:-.99587,nz:-.09076,s:2171.725,k:.004156,rl:.334},{x:690.384,z:343.746,tx:-.10175,tz:.99481,nx:-.99481,nz:-.10175,s:2174.262,k:.004323,rl:.345},{x:690.111,z:346.269,tx:-.11355,tz:.99353,nx:-.99353,nz:-.11355,s:2176.799,k:.004454,rl:.356},{x:689.807,z:348.787,tx:-.12624,tz:.992,nx:-.992,nz:-.12624,s:2179.336,k:.00454,rl:.368},{x:689.47,z:351.302,tx:-.13991,tz:.99016,nx:-.99016,nz:-.13991,s:2181.873,k:.004579,rl:.379},{x:689.098,z:353.812,tx:-.15463,tz:.98797,nx:-.98797,nz:-.15463,s:2184.41,k:.004571,rl:.39},{x:688.686,z:356.315,tx:-.17052,tz:.98535,nx:-.98535,nz:-.17052,s:2186.947,k:.004521,rl:.402},{x:688.232,z:358.811,tx:-.18681,tz:.9824,nx:-.9824,nz:-.18681,s:2189.484,k:.004439,rl:.413},{x:687.738,z:361.299,tx:-.19857,tz:.98009,nx:-.98009,nz:-.19857,s:2192.022,k:.00434,rl:.425},{x:687.225,z:363.784,tx:-.20556,tz:.97864,nx:-.97864,nz:-.20556,s:2194.559,k:.004239,rl:.436},{x:686.695,z:366.265,tx:-.21233,tz:.9772,nx:-.9772,nz:-.21233,s:2197.096,k:.004153,rl:.448},{x:686.147,z:368.742,tx:-.21961,tz:.97559,nx:-.97559,nz:-.21961,s:2199.633,k:.004096,rl:.459},{x:685.581,z:371.215,tx:-.22741,tz:.9738,nx:-.9738,nz:-.22741,s:2202.17,k:.00408,rl:.471},{x:684.993,z:373.683,tx:-.23576,tz:.97181,nx:-.97181,nz:-.23576,s:2204.707,k:.00411,rl:.482},{x:684.384,z:376.146,tx:-.24468,tz:.9696,nx:-.9696,nz:-.24468,s:2207.244,k:.00419,rl:.494},{x:683.752,z:378.603,tx:-.25418,tz:.96716,nx:-.96716,nz:-.25418,s:2209.781,k:.004317,rl:.505},{x:683.095,z:381.054,tx:-.26428,tz:.96445,nx:-.96445,nz:-.26428,s:2212.318,k:.004486,rl:.517},{x:682.411,z:383.497,tx:-.27501,tz:.96144,nx:-.96144,nz:-.27501,s:2214.855,k:.004691,rl:.528},{x:681.699,z:385.932,tx:-.28636,tz:.95812,nx:-.95812,nz:-.28636,s:2217.392,k:.004926,rl:.539},{x:680.958,z:388.358,tx:-.29837,tz:.95445,nx:-.95445,nz:-.29837,s:2219.929,k:.005182,rl:.551},{x:680.185,z:390.775,tx:-.31103,tz:.9504,nx:-.9504,nz:-.31103,s:2222.466,k:.005454,rl:.562},{x:679.38,z:393.181,tx:-.32436,tz:.94593,nx:-.94593,nz:-.32436,s:2225.003,k:.005737,rl:.573},{x:678.54,z:395.574,tx:-.33836,tz:.94102,nx:-.94102,nz:-.33836,s:2227.54,k:.006027,rl:.583},{x:677.663,z:397.955,tx:-.35303,tz:.93561,nx:-.93561,nz:-.35303,s:2230.077,k:.006321,rl:.594},{x:676.748,z:400.322,tx:-.36835,tz:.92969,nx:-.92969,nz:-.36835,s:2232.615,k:.006617,rl:.604},{x:675.794,z:402.672,tx:-.38432,tz:.9232,nx:-.9232,nz:-.38432,s:2235.152,k:.00691,rl:.614},{x:674.798,z:405.006,tx:-.40093,tz:.91611,nx:-.91611,nz:-.40093,s:2237.689,k:.0072,rl:.624},{x:673.76,z:407.321,tx:-.41813,tz:.90839,nx:-.90839,nz:-.41813,s:2240.226,k:.007482,rl:.633},{x:672.677,z:409.615,tx:-.4359,tz:.89999,nx:-.89999,nz:-.4359,s:2242.763,k:.007752,rl:.642},{x:671.548,z:411.887,tx:-.4542,tz:.8909,nx:-.8909,nz:-.4542,s:2245.3,k:.008007,rl:.651},{x:670.372,z:414.135,tx:-.47297,tz:.88108,nx:-.88108,nz:-.47297,s:2247.837,k:.008243,rl:.659},{x:669.148,z:416.357,tx:-.49216,tz:.8705,nx:-.8705,nz:-.49216,s:2250.374,k:.008453,rl:.666},{x:667.875,z:418.552,tx:-.51169,tz:.85917,nx:-.85917,nz:-.51169,s:2252.911,k:.008633,rl:.674},{x:666.552,z:420.716,tx:-.53149,tz:.84706,nx:-.84706,nz:-.53149,s:2255.448,k:.008778,rl:.68},{x:665.179,z:422.849,tx:-.55148,tz:.83419,nx:-.83419,nz:-.55148,s:2257.985,k:.008885,rl:.687},{x:663.754,z:424.949,tx:-.57157,tz:.82055,nx:-.82055,nz:-.57157,s:2260.522,k:.008951,rl:.692},{x:662.279,z:427.013,tx:-.59166,tz:.80618,nx:-.80618,nz:-.59166,s:2263.059,k:.008975,rl:.697},{x:660.752,z:429.039,tx:-.6116,tz:.79116,nx:-.79116,nz:-.6116,s:2265.596,k:.008959,rl:.702},{x:659.176,z:431.027,tx:-.63078,tz:.77596,nx:-.77596,nz:-.63078,s:2268.133,k:.008904,rl:.706},{x:657.552,z:432.976,tx:-.64885,tz:.76092,nx:-.76092,nz:-.64885,s:2270.67,k:.008816,rl:.71},{x:655.884,z:434.887,tx:-.66602,tz:.74593,nx:-.74593,nz:-.66602,s:2273.208,k:.008701,rl:.713},{x:654.173,z:436.761,tx:-.68239,tz:.73099,nx:-.73099,nz:-.68239,s:2275.745,k:.008564,rl:.715},{x:652.421,z:438.596,tx:-.69801,tz:.71609,nx:-.71609,nz:-.69801,s:2278.282,k:.008413,rl:.717},{x:650.631,z:440.394,tx:-.71293,tz:.70123,nx:-.70123,nz:-.71293,s:2280.819,k:.008255,rl:.719},{x:648.804,z:442.154,tx:-.7272,tz:.68643,nx:-.68643,nz:-.7272,s:2283.356,k:.008095,rl:.72},{x:646.942,z:443.877,tx:-.74085,tz:.67167,nx:-.67167,nz:-.74085,s:2285.893,k:.007937,rl:.72},{x:645.045,z:445.562,tx:-.75392,tz:.65696,nx:-.65696,nz:-.75392,s:2288.43,k:.007787,rl:.72},{x:643.116,z:447.21,tx:-.76646,tz:.64229,nx:-.64229,nz:-.76646,s:2290.967,k:.007645,rl:.72},{x:641.156,z:448.821,tx:-.7785,tz:.62765,nx:-.62765,nz:-.7785,s:2293.504,k:.007514,rl:.719},{x:639.166,z:450.394,tx:-.79006,tz:.61303,nx:-.61303,nz:-.79006,s:2296.041,k:.007395,rl:.718},{x:637.148,z:451.931,tx:-.80118,tz:.59843,nx:-.59843,nz:-.80118,s:2298.578,k:.007288,rl:.716},{x:635.101,z:453.431,tx:-.81188,tz:.58382,nx:-.58382,nz:-.81188,s:2301.115,k:.007194,rl:.713},{x:633.028,z:454.893,tx:-.82219,tz:.56921,nx:-.56921,nz:-.82219,s:2303.652,k:.007112,rl:.711},{x:630.93,z:456.319,tx:-.83214,tz:.55457,nx:-.55457,nz:-.83214,s:2306.189,k:.007043,rl:.707},{x:628.806,z:457.707,tx:-.84174,tz:.53989,nx:-.53989,nz:-.84174,s:2308.726,k:.006988,rl:.704},{x:626.659,z:459.058,tx:-.851,tz:.52516,nx:-.52516,nz:-.851,s:2311.263,k:.006949,rl:.699},{x:624.488,z:460.372,tx:-.85996,tz:.51036,nx:-.51036,nz:-.85996,s:2313.8,k:.006928,rl:.695},{x:622.296,z:461.648,tx:-.86863,tz:.49547,nx:-.49547,nz:-.86863,s:2316.338,k:.006928,rl:.689},{x:620.081,z:462.886,tx:-.87701,tz:.48048,nx:-.48048,nz:-.87701,s:2318.875,k:.006954,rl:.684},{x:617.846,z:464.086,tx:-.88512,tz:.46536,nx:-.46536,nz:-.88512,s:2321.412,k:.007008,rl:.677},{x:615.59,z:465.247,tx:-.89298,tz:.4501,nx:-.4501,nz:-.89298,s:2323.949,k:.007093,rl:.67},{x:613.315,z:466.369,tx:-.90058,tz:.43468,nx:-.43468,nz:-.90058,s:2326.486,k:.007212,rl:.663},{x:611.021,z:467.452,tx:-.90795,tz:.41908,nx:-.41908,nz:-.90795,s:2329.023,k:.007362,rl:.655},{x:608.708,z:468.496,tx:-.91508,tz:.40327,nx:-.40327,nz:-.91508,s:2331.56,k:.007537,rl:.646},{x:606.378,z:469.499,tx:-.92198,tz:.38723,nx:-.38723,nz:-.92198,s:2334.097,k:.007729,rl:.637},{x:604.03,z:470.46,tx:-.92866,tz:.37093,nx:-.37093,nz:-.92866,s:2336.634,k:.007924,rl:.627},{x:601.666,z:471.381,tx:-.93519,tz:.35415,nx:-.35415,nz:-.93519,s:2339.171,k:.008105,rl:.617},{x:599.285,z:472.257,tx:-.94273,tz:.33357,nx:-.33357,nz:-.94273,s:2341.708,k:.008256,rl:.606},{x:596.883,z:473.073,tx:-.95119,tz:.3086,nx:-.3086,nz:-.95119,s:2344.245,k:.008359,rl:.594},{x:594.459,z:473.823,tx:-.9591,tz:.28307,nx:-.28307,nz:-.9591,s:2346.782,k:.008399,rl:.582},{x:592.017,z:474.509,tx:-.96605,tz:.25834,nx:-.25834,nz:-.96605,s:2349.319,k:.008367,rl:.569},{x:589.558,z:475.134,tx:-.9721,tz:.23456,nx:-.23456,nz:-.9721,s:2351.856,k:.008256,rl:.555},{x:587.085,z:475.699,tx:-.9773,tz:.21184,nx:-.21184,nz:-.9773,s:2354.393,k:.008067,rl:.541},{x:584.599,z:476.209,tx:-.98173,tz:.19028,nx:-.19028,nz:-.98173,s:2356.931,k:.007804,rl:.526},{x:582.104,z:476.665,tx:-.98545,tz:.16994,nx:-.16994,nz:-.98545,s:2359.468,k:.007477,rl:.511},{x:579.599,z:477.071,tx:-.98855,tz:.15088,nx:-.15088,nz:-.98855,s:2362.005,k:.007097,rl:.495},{x:577.088,z:477.43,tx:-.9911,tz:.13313,nx:-.13313,nz:-.9911,s:2364.542,k:.006677,rl:.479},{x:574.571,z:477.746,tx:-.99317,tz:.1167,nx:-.1167,nz:-.99317,s:2367.079,k:.006228,rl:.462},{x:572.049,z:478.022,tx:-.99483,tz:.10159,nx:-.10159,nz:-.99483,s:2369.616,k:.005763,rl:.445},{x:569.523,z:478.262,tx:-.99614,tz:.08778,nx:-.08778,nz:-.99614,s:2372.153,k:.00529,rl:.428},{x:566.994,z:478.468,tx:-.99716,tz:.07526,nx:-.07526,nz:-.99716,s:2374.69,k:.004818,rl:.411},{x:564.463,z:478.644,tx:-.99795,tz:.06399,nx:-.06399,nz:-.99795,s:2377.227,k:.004351,rl:.393},{x:561.931,z:478.792,tx:-.99854,tz:.05394,nx:-.05394,nz:-.99854,s:2379.764,k:.003894,rl:.376},{x:559.397,z:478.917,tx:-.99898,tz:.04506,nx:-.04506,nz:-.99898,s:2382.301,k:.003448,rl:.358},{x:556.862,z:479.021,tx:-.9993,tz:.03732,nx:-.03732,nz:-.9993,s:2384.838,k:.003018,rl:.341},{x:554.326,z:479.107,tx:-.99953,tz:.03066,nx:-.03066,nz:-.99953,s:2387.375,k:.002602,rl:.323},{x:551.79,z:479.177,tx:-.99969,tz:.02503,nx:-.02503,nz:-.99969,s:2389.912,k:.002202,rl:.306},{x:549.254,z:479.234,tx:-.99979,tz:.0204,nx:-.0204,nz:-.99979,s:2392.449,k:.00182,rl:.289},{x:546.717,z:479.28,tx:-.99986,tz:.01672,nx:-.01672,nz:-.99986,s:2394.986,k:.001454,rl:.273},{x:544.18,z:479.319,tx:-.9999,tz:.01394,nx:-.01394,nz:-.9999,s:2397.524,k:.001107,rl:.257},{x:541.643,z:479.351,tx:-.99993,tz:.01201,nx:-.01201,nz:-.99993,s:2400.061,k:78e-5,rl:.241},{x:539.106,z:479.379,tx:-.99994,tz:.0109,nx:-.0109,nz:-.99994,s:2402.598,k:475e-6,rl:.226},{x:536.569,z:479.406,tx:-.99994,tz:.01057,nx:-.01057,nz:-.99994,s:2405.135,k:196e-6,rl:.212},{x:534.033,z:479.433,tx:-.99994,tz:.01096,nx:-.01096,nz:-.99994,s:2407.672,k:-52e-6,rl:.198},{x:531.496,z:479.462,tx:-.99993,tz:.01205,nx:-.01205,nz:-.99993,s:2410.209,k:-263e-6,rl:.185},{x:528.959,z:479.494,tx:-.9999,tz:.0138,nx:-.0138,nz:-.9999,s:2412.746,k:-43e-5,rl:.172},{x:526.422,z:479.532,tx:-.99987,tz:.01617,nx:-.01617,nz:-.99987,s:2415.283,k:-545e-6,rl:.161},{x:523.885,z:479.576,tx:-.99982,tz:.01913,nx:-.01913,nz:-.99982,s:2417.82,k:-604e-6,rl:.149},{x:521.349,z:479.629,tx:-.99974,tz:.02265,nx:-.02265,nz:-.99974,s:2420.357,k:-603e-6,rl:.139},{x:518.813,z:479.691,tx:-.99964,tz:.02669,nx:-.02669,nz:-.99964,s:2422.894,k:-542e-6,rl:.129},{x:516.276,z:479.764,tx:-.99951,tz:.03122,nx:-.03122,nz:-.99951,s:2425.431,k:-427e-6,rl:.12},{x:513.741,z:479.85,tx:-.99934,tz:.03622,nx:-.03622,nz:-.99934,s:2427.968,k:-266e-6,rl:.112},{x:511.206,z:479.948,tx:-.99916,tz:.04086,nx:-.04086,nz:-.99916,s:2430.505,k:-72e-6,rl:.104},{x:508.671,z:480.057,tx:-.99916,tz:.04086,nx:-.04086,nz:-.99916,s:2433.042,k:139e-6,rl:.097},{x:506.137,z:480.155,tx:-.99934,tz:.03636,nx:-.03636,nz:-.99934,s:2435.579,k:351e-6,rl:.091},{x:503.601,z:480.241,tx:-.9995,tz:.03165,nx:-.03165,nz:-.9995,s:2438.117,k:549e-6,rl:.085},{x:501.065,z:480.316,tx:-.99963,tz:.02733,nx:-.02733,nz:-.99963,s:2440.654,k:721e-6,rl:.079},{x:498.529,z:480.38,tx:-.99973,tz:.02336,nx:-.02336,nz:-.99973,s:2443.191,k:857e-6,rl:.074},{x:495.992,z:480.435,tx:-.99981,tz:.0197,nx:-.0197,nz:-.99981,s:2445.728,k:955e-6,rl:.07},{x:493.455,z:480.48,tx:-.99987,tz:.01633,nx:-.01633,nz:-.99987,s:2448.265,k:.001013,rl:.066},{x:490.919,z:480.517,tx:-.99991,tz:.01321,nx:-.01321,nz:-.99991,s:2450.802,k:.001037,rl:.062},{x:488.381,z:480.547,tx:-.99995,tz:.01032,nx:-.01032,nz:-.99995,s:2453.339,k:.001031,rl:.059},{x:485.845,z:480.57,tx:-.99997,tz:.00765,nx:-.00765,nz:-.99997,s:2455.876,k:.001002,rl:.056},{x:483.308,z:480.586,tx:-.99999,tz:.00517,nx:-.00517,nz:-.99999,s:2458.413,k:958e-6,rl:.053},{x:480.77,z:480.596,tx:-1,tz:.00287,nx:-.00287,nz:-1,s:2460.95,k:905e-6,rl:.051},{x:478.233,z:480.601,tx:-1,tz:74e-5,nx:-74e-5,nz:-1,s:2463.487,k:848e-6,rl:.048},{x:475.697,z:480.6,tx:-1,tz:-.00124,nx:.00124,nz:-1,s:2466.024,k:789e-6,rl:.046},{x:473.159,z:480.594,tx:-1,tz:-.00307,nx:.00307,nz:-1,s:2468.561,k:732e-6,rl:.044},{x:470.622,z:480.584,tx:-.99999,tz:-.00476,nx:.00476,nz:-.99999,s:2471.098,k:677e-6,rl:.042},{x:468.085,z:480.57,tx:-.99998,tz:-.00633,nx:.00633,nz:-.99998,s:2473.635,k:625e-6,rl:.04},{x:465.548,z:480.552,tx:-.99997,tz:-.00778,nx:.00778,nz:-.99997,s:2476.172,k:576e-6,rl:.038},{x:463.011,z:480.531,tx:-.99996,tz:-.00911,nx:.00911,nz:-.99996,s:2478.71,k:529e-6,rl:.036},{x:460.474,z:480.506,tx:-.99995,tz:-.01034,nx:.01034,nz:-.99995,s:2481.247,k:485e-6,rl:.034},{x:457.937,z:480.478,tx:-.99993,tz:-.01146,nx:.01146,nz:-.99993,s:2483.784,k:444e-6,rl:.032},{x:455.4,z:480.448,tx:-.99992,tz:-.01249,nx:.01249,nz:-.99992,s:2486.321,k:404e-6,rl:.03},{x:452.863,z:480.415,tx:-.99991,tz:-.01343,nx:.01343,nz:-.99991,s:2488.858,k:366e-6,rl:.028},{x:450.327,z:480.38,tx:-.9999,tz:-.01427,nx:.01427,nz:-.9999,s:2491.395,k:33e-5,rl:.026},{x:447.79,z:480.342,tx:-.99989,tz:-.01503,nx:.01503,nz:-.99989,s:2493.932,k:295e-6,rl:.024},{x:445.253,z:480.303,tx:-.99988,tz:-.01571,nx:.01571,nz:-.99988,s:2496.469,k:261e-6,rl:.022},{x:442.716,z:480.263,tx:-.99987,tz:-.0163,nx:.0163,nz:-.99987,s:2499.006,k:228e-6,rl:.019},{x:440.18,z:480.221,tx:-.99986,tz:-.01682,nx:.01682,nz:-.99986,s:2501.543,k:197e-6,rl:.017},{x:437.643,z:480.177,tx:-.99985,tz:-.01726,nx:.01726,nz:-.99985,s:2504.08,k:166e-6,rl:.014},{x:435.106,z:480.133,tx:-.99984,tz:-.01763,nx:.01763,nz:-.99984,s:2506.617,k:135e-6,rl:.012},{x:432.57,z:480.088,tx:-.99984,tz:-.01792,nx:.01792,nz:-.99984,s:2509.154,k:106e-6,rl:.009},{x:430.033,z:480.042,tx:-.99984,tz:-.01814,nx:.01814,nz:-.99984,s:2511.691,k:77e-6,rl:.007},{x:427.496,z:479.996,tx:-.99983,tz:-.01829,nx:.01829,nz:-.99983,s:2514.228,k:48e-6,rl:.004},{x:424.96,z:479.949,tx:-.99983,tz:-.01837,nx:.01837,nz:-.99983,s:2516.765,k:19e-6,rl:.001},{x:422.423,z:479.903,tx:-.99983,tz:-.01838,nx:.01838,nz:-.99983,s:2519.303,k:-9e-6,rl:-.001},{x:419.886,z:479.856,tx:-.99983,tz:-.01832,nx:.01832,nz:-.99983,s:2521.84,k:-38e-6,rl:-.004},{x:417.35,z:479.81,tx:-.99983,tz:-.01819,nx:.01819,nz:-.99983,s:2524.377,k:-66e-6,rl:-.007},{x:414.813,z:479.764,tx:-.99984,tz:-.01799,nx:.01799,nz:-.99984,s:2526.914,k:-94e-6,rl:-.009},{x:412.276,z:479.718,tx:-.99984,tz:-.01772,nx:.01772,nz:-.99984,s:2529.451,k:-123e-6,rl:-.012},{x:409.74,z:479.674,tx:-.99985,tz:-.01738,nx:.01738,nz:-.99985,s:2531.988,k:-152e-6,rl:-.015},{x:407.203,z:479.63,tx:-.99986,tz:-.01697,nx:.01697,nz:-.99986,s:2534.525,k:-181e-6,rl:-.017},{x:404.666,z:479.588,tx:-.99986,tz:-.01648,nx:.01648,nz:-.99986,s:2537.062,k:-211e-6,rl:-.02},{x:402.129,z:479.547,tx:-.99987,tz:-.01593,nx:.01593,nz:-.99987,s:2539.599,k:-241e-6,rl:-.023},{x:399.593,z:479.507,tx:-.99988,tz:-.0153,nx:.0153,nz:-.99988,s:2542.136,k:-272e-6,rl:-.025},{x:397.056,z:479.469,tx:-.99989,tz:-.01459,nx:.01459,nz:-.99989,s:2544.673,k:-304e-6,rl:-.028},{x:394.519,z:479.433,tx:-.9999,tz:-.0138,nx:.0138,nz:-.9999,s:2547.21,k:-336e-6,rl:-.03},{x:391.982,z:479.399,tx:-.99992,tz:-.01293,nx:.01293,nz:-.99992,s:2549.747,k:-37e-5,rl:-.032},{x:389.446,z:479.367,tx:-.99993,tz:-.01198,nx:.01198,nz:-.99993,s:2552.284,k:-405e-6,rl:-.035},{x:386.909,z:479.338,tx:-.99994,tz:-.01095,nx:.01095,nz:-.99994,s:2554.821,k:-442e-6,rl:-.037},{x:384.372,z:479.312,tx:-.99995,tz:-.00982,nx:.00982,nz:-.99995,s:2557.358,k:-479e-6,rl:-.039},{x:381.835,z:479.288,tx:-.99996,tz:-.0086,nx:.0086,nz:-.99996,s:2559.896,k:-519e-6,rl:-.041},{x:379.297,z:479.268,tx:-.99997,tz:-.00728,nx:.00728,nz:-.99997,s:2562.433,k:-561e-6,rl:-.043},{x:376.76,z:479.251,tx:-.99998,tz:-.00586,nx:.00586,nz:-.99998,s:2564.97,k:-604e-6,rl:-.045},{x:374.223,z:479.238,tx:-.99999,tz:-.00433,nx:.00433,nz:-.99999,s:2567.507,k:-65e-5,rl:-.047},{x:371.687,z:479.229,tx:-1,tz:-.00269,nx:.00269,nz:-1,s:2570.044,k:-699e-6,rl:-.048},{x:369.15,z:479.225,tx:-1,tz:-93e-5,nx:93e-5,nz:-1,s:2572.581,k:-75e-5,rl:-.05},{x:366.612,z:479.225,tx:-1,tz:95e-5,nx:-95e-5,nz:-1,s:2575.118,k:-804e-6,rl:-.052},{x:364.075,z:479.23,tx:-1,tz:.00297,nx:-.00297,nz:-1,s:2577.655,k:-861e-6,rl:-.054},{x:361.538,z:479.24,tx:-.99999,tz:.00513,nx:-.00513,nz:-.99999,s:2580.192,k:-919e-6,rl:-.055},{x:359.001,z:479.256,tx:-.99997,tz:.00745,nx:-.00745,nz:-.99997,s:2582.729,k:-976e-6,rl:-.057},{x:356.464,z:479.278,tx:-.99995,tz:.00993,nx:-.00993,nz:-.99995,s:2585.266,k:-.00103,rl:-.059},{x:353.927,z:479.306,tx:-.99992,tz:.01258,nx:-.01258,nz:-.99992,s:2587.803,k:-.001077,rl:-.061},{x:351.39,z:479.341,tx:-.99988,tz:.01543,nx:-.01543,nz:-.99988,s:2590.34,k:-.001111,rl:-.063},{x:348.854,z:479.384,tx:-.99983,tz:.01848,nx:-.01848,nz:-.99983,s:2592.877,k:-.001127,rl:-.065},{x:346.317,z:479.435,tx:-.99976,tz:.02175,nx:-.02175,nz:-.99976,s:2595.414,k:-.001119,rl:-.067},{x:343.781,z:479.495,tx:-.99968,tz:.02527,nx:-.02527,nz:-.99968,s:2597.951,k:-.001081,rl:-.07},{x:341.244,z:479.563,tx:-.99958,tz:.02906,nx:-.02906,nz:-.99958,s:2600.488,k:-.001012,rl:-.072},{x:338.709,z:479.642,tx:-.99945,tz:.03314,nx:-.03314,nz:-.99945,s:2603.026,k:-91e-5,rl:-.075},{x:336.173,z:479.732,tx:-.99929,tz:.03755,nx:-.03755,nz:-.99929,s:2605.563,k:-778e-6,rl:-.079},{x:333.638,z:479.833,tx:-.9991,tz:.04232,nx:-.04232,nz:-.9991,s:2608.1,k:-623e-6,rl:-.082},{x:331.103,z:479.946,tx:-.99891,tz:.04677,nx:-.04677,nz:-.99891,s:2610.637,k:-455e-6,rl:-.086},{x:328.57,z:480.07,tx:-.99887,tz:.04745,nx:-.04745,nz:-.99887,s:2613.174,k:-285e-6,rl:-.091},{x:326.036,z:480.187,tx:-.999,tz:.04463,nx:-.04463,nz:-.999,s:2615.711,k:-126e-6,rl:-.095},{x:323.501,z:480.296,tx:-.99913,tz:.0417,nx:-.0417,nz:-.99913,s:2618.248,k:11e-6,rl:-.101},{x:320.966,z:480.399,tx:-.99923,tz:.03911,nx:-.03911,nz:-.99923,s:2620.785,k:116e-6,rl:-.107},{x:318.431,z:480.495,tx:-.99932,tz:.03687,nx:-.03687,nz:-.99932,s:2623.322,k:182e-6,rl:-.113},{x:315.895,z:480.586,tx:-.99939,tz:.03498,nx:-.03498,nz:-.99939,s:2625.859,k:206e-6,rl:-.12},{x:313.36,z:480.672,tx:-.99944,tz:.03347,nx:-.03347,nz:-.99944,s:2628.396,k:189e-6,rl:-.127},{x:310.824,z:480.756,tx:-.99948,tz:.03233,nx:-.03233,nz:-.99948,s:2630.933,k:132e-6,rl:-.135},{x:308.288,z:480.836,tx:-.9995,tz:.03159,nx:-.03159,nz:-.9995,s:2633.47,k:4e-5,rl:-.144},{x:305.752,z:480.916,tx:-.99951,tz:.03126,nx:-.03126,nz:-.99951,s:2636.007,k:-81e-6,rl:-.153},{x:303.217,z:480.995,tx:-.99951,tz:.03135,nx:-.03135,nz:-.99951,s:2638.544,k:-225e-6,rl:-.163},{x:300.681,z:481.075,tx:-.99949,tz:.03188,nx:-.03188,nz:-.99949,s:2641.081,k:-387e-6,rl:-.173},{x:298.145,z:481.157,tx:-.99946,tz:.03287,nx:-.03287,nz:-.99946,s:2643.619,k:-565e-6,rl:-.184},{x:295.609,z:481.242,tx:-.99941,tz:.03432,nx:-.03432,nz:-.99941,s:2646.156,k:-754e-6,rl:-.196},{x:293.074,z:481.331,tx:-.99934,tz:.03627,nx:-.03627,nz:-.99934,s:2648.693,k:-955e-6,rl:-.208},{x:290.539,z:481.426,tx:-.99925,tz:.03872,nx:-.03872,nz:-.99925,s:2651.23,k:-.001165,rl:-.221},{x:288.004,z:481.527,tx:-.99913,tz:.04171,nx:-.04171,nz:-.99913,s:2653.767,k:-.001384,rl:-.234},{x:285.469,z:481.637,tx:-.99898,tz:.04525,nx:-.04525,nz:-.99898,s:2656.304,k:-.001614,rl:-.248},{x:282.935,z:481.757,tx:-.99878,tz:.04937,nx:-.04937,nz:-.99878,s:2658.841,k:-.001853,rl:-.262},{x:280.401,z:481.888,tx:-.99854,tz:.05409,nx:-.05409,nz:-.99854,s:2661.378,k:-.002103,rl:-.277},{x:277.868,z:482.031,tx:-.99823,tz:.05944,nx:-.05944,nz:-.99823,s:2663.915,k:-.002364,rl:-.292},{x:275.336,z:482.189,tx:-.99786,tz:.06544,nx:-.06544,nz:-.99786,s:2666.452,k:-.002637,rl:-.307},{x:272.805,z:482.364,tx:-.99739,tz:.07214,nx:-.07214,nz:-.99739,s:2668.989,k:-.002923,rl:-.323},{x:270.275,z:482.555,tx:-.99683,tz:.07955,nx:-.07955,nz:-.99683,s:2671.526,k:-.003221,rl:-.339},{x:267.747,z:482.767,tx:-.99615,tz:.08772,nx:-.08772,nz:-.99615,s:2674.063,k:-.003532,rl:-.355},{x:265.22,z:483.001,tx:-.99532,tz:.09667,nx:-.09667,nz:-.99532,s:2676.6,k:-.003855,rl:-.372},{x:262.697,z:483.258,tx:-.99432,tz:.10645,nx:-.10645,nz:-.99432,s:2679.137,k:-.004191,rl:-.389},{x:260.175,z:483.541,tx:-.99312,tz:.11708,nx:-.11708,nz:-.99312,s:2681.674,k:-.004536,rl:-.406},{x:257.658,z:483.852,tx:-.9917,tz:.1286,nx:-.1286,nz:-.9917,s:2684.212,k:-.004887,rl:-.423},{x:255.143,z:484.193,tx:-.99,tz:.14106,nx:-.14106,nz:-.99,s:2686.749,k:-.005239,rl:-.44},{x:252.634,z:484.567,tx:-.988,tz:.15448,nx:-.15448,nz:-.988,s:2689.286,k:-.005585,rl:-.457},{x:250.13,z:484.977,tx:-.98563,tz:.16891,nx:-.16891,nz:-.98563,s:2691.823,k:-.005915,rl:-.474},{x:247.633,z:485.424,tx:-.98286,tz:.18436,nx:-.18436,nz:-.98286,s:2694.36,k:-.006218,rl:-.492},{x:245.143,z:485.912,tx:-.97962,tz:.20087,nx:-.20087,nz:-.97962,s:2696.897,k:-.006484,rl:-.509},{x:242.663,z:486.444,tx:-.97584,tz:.21847,nx:-.21847,nz:-.97584,s:2699.434,k:-.006703,rl:-.526},{x:240.192,z:487.021,tx:-.97147,tz:.23716,nx:-.23716,nz:-.97147,s:2701.971,k:-.006867,rl:-.543},{x:237.734,z:487.647,tx:-.96642,tz:.25696,nx:-.25696,nz:-.96642,s:2704.508,k:-.006971,rl:-.56},{x:235.289,z:488.325,tx:-.96062,tz:.27785,nx:-.27785,nz:-.96062,s:2707.045,k:-.007018,rl:-.577},{x:232.86,z:489.057,tx:-.95399,tz:.29983,nx:-.29983,nz:-.95399,s:2709.582,k:-.007013,rl:-.593},{x:230.449,z:489.846,tx:-.94707,tz:.32102,nx:-.32102,nz:-.94707,s:2712.119,k:-.006967,rl:-.61},{x:228.055,z:490.685,tx:-.9413,tz:.33758,nx:-.33758,nz:-.9413,s:2714.656,k:-.006895,rl:-.626},{x:225.673,z:491.559,tx:-.93644,tz:.35083,nx:-.35083,nz:-.93644,s:2717.193,k:-.006814,rl:-.642},{x:223.303,z:492.466,tx:-.93132,tz:.36421,nx:-.36421,nz:-.93132,s:2719.73,k:-.006739,rl:-.658},{x:220.947,z:493.407,tx:-.92588,tz:.37782,nx:-.37782,nz:-.92588,s:2722.267,k:-.006686,rl:-.674},{x:218.605,z:494.383,tx:-.9201,tz:.39168,nx:-.39168,nz:-.9201,s:2724.805,k:-.006667,rl:-.689},{x:216.279,z:495.394,tx:-.91395,tz:.40582,nx:-.40582,nz:-.91395,s:2727.342,k:-.006689,rl:-.704},{x:213.968,z:496.442,tx:-.9074,tz:.42026,nx:-.42026,nz:-.9074,s:2729.879,k:-.006756,rl:-.718},{x:211.674,z:497.526,tx:-.90042,tz:.43503,nx:-.43503,nz:-.90042,s:2732.416,k:-.006868,rl:-.732},{x:209.399,z:498.649,tx:-.89296,tz:.45014,nx:-.45014,nz:-.89296,s:2734.953,k:-.007024,rl:-.746},{x:207.144,z:499.81,tx:-.88499,tz:.46562,nx:-.46562,nz:-.88499,s:2737.49,k:-.00722,rl:-.759},{x:204.909,z:501.011,tx:-.87645,tz:.48149,nx:-.48149,nz:-.87645,s:2740.027,k:-.00745,rl:-.771},{x:202.697,z:502.253,tx:-.8673,tz:.49778,nx:-.49778,nz:-.8673,s:2742.564,k:-.007713,rl:-.783},{x:200.508,z:503.537,tx:-.85749,tz:.5145,nx:-.5145,nz:-.85749,s:2745.101,k:-.008004,rl:-.794},{x:198.346,z:504.864,tx:-.84694,tz:.53169,nx:-.53169,nz:-.84694,s:2747.638,k:-.008322,rl:-.804},{x:196.211,z:506.235,tx:-.83559,tz:.54935,nx:-.54935,nz:-.83559,s:2750.175,k:-.008665,rl:-.814},{x:194.106,z:507.651,tx:-.82337,tz:.5675,nx:-.5675,nz:-.82337,s:2752.712,k:-.009031,rl:-.822},{x:192.034,z:509.114,tx:-.81019,tz:.58616,nx:-.58616,nz:-.81019,s:2755.249,k:-.00942,rl:-.83},{x:189.996,z:510.625,tx:-.79597,tz:.60533,nx:-.60533,nz:-.79597,s:2757.786,k:-.009827,rl:-.837},{x:187.995,z:512.185,tx:-.78061,tz:.62502,nx:-.62502,nz:-.78061,s:2760.323,k:-.010249,rl:-.843},{x:186.035,z:513.796,tx:-.76399,tz:.64522,nx:-.64522,nz:-.76399,s:2762.86,k:-.010679,rl:-.847},{x:184.119,z:515.459,tx:-.74602,tz:.66592,nx:-.66592,nz:-.74602,s:2765.398,k:-.011106,rl:-.851},{x:182.25,z:517.175,tx:-.72658,tz:.68708,nx:-.68708,nz:-.72658,s:2767.935,k:-.011519,rl:-.853},{x:180.433,z:518.945,tx:-.70554,tz:.70867,nx:-.70867,nz:-.70554,s:2770.472,k:-.011903,rl:-.854},{x:178.671,z:520.77,tx:-.68277,tz:.73063,nx:-.73063,nz:-.68277,s:2773.009,k:-.012241,rl:-.854},{x:176.969,z:522.651,tx:-.65816,tz:.75288,nx:-.75288,nz:-.65816,s:2775.546,k:-.012517,rl:-.853},{x:175.332,z:524.59,tx:-.63124,tz:.77559,nx:-.77559,nz:-.63124,s:2778.083,k:-.012715,rl:-.85},{x:173.767,z:526.586,tx:-.60163,tz:.79878,nx:-.79878,nz:-.60163,s:2780.62,k:-.012821,rl:-.847},{x:172.28,z:528.642,tx:-.57052,tz:.82128,nx:-.82128,nz:-.57052,s:2783.157,k:-.012827,rl:-.842},{x:170.873,z:530.752,tx:-.53935,tz:.84208,nx:-.84208,nz:-.53935,s:2785.694,k:-.012726,rl:-.835},{x:169.544,z:532.913,tx:-.50847,tz:.86108,nx:-.86108,nz:-.50847,s:2788.231,k:-.01252,rl:-.828},{x:168.293,z:535.121,tx:-.47819,tz:.87826,nx:-.87826,nz:-.47819,s:2790.768,k:-.012212,rl:-.819},{x:167.118,z:537.369,tx:-.4488,tz:.89363,nx:-.89363,nz:-.4488,s:2793.305,k:-.011813,rl:-.809},{x:166.016,z:539.654,tx:-.42053,tz:.90728,nx:-.90728,nz:-.42053,s:2795.842,k:-.011335,rl:-.798},{x:164.985,z:541.972,tx:-.39357,tz:.91929,nx:-.91929,nz:-.39357,s:2798.379,k:-.010792,rl:-.787},{x:164.019,z:544.318,tx:-.36808,tz:.92979,nx:-.92979,nz:-.36808,s:2800.916,k:-.010199,rl:-.774},{x:163.117,z:546.689,tx:-.34416,tz:.93891,nx:-.93891,nz:-.34416,s:2803.453,k:-.009573,rl:-.76},{x:162.273,z:549.082,tx:-.32187,tz:.94678,nx:-.94678,nz:-.32187,s:2805.991,k:-.008928,rl:-.745},{x:161.484,z:551.493,tx:-.30125,tz:.95355,nx:-.95355,nz:-.30125,s:2808.528,k:-.008278,rl:-.73},{x:160.745,z:553.92,tx:-.2823,tz:.95933,nx:-.95933,nz:-.2823,s:2811.065,k:-.007639,rl:-.715},{x:160.052,z:556.36,tx:-.26501,tz:.96424,nx:-.96424,nz:-.26501,s:2813.602,k:-.007024,rl:-.698},{x:159.4,z:558.812,tx:-.24935,tz:.96841,nx:-.96841,nz:-.24935,s:2816.139,k:-.006444,rl:-.681},{x:158.787,z:561.274,tx:-.23525,tz:.97193,nx:-.97193,nz:-.23525,s:2818.676,k:-.005913,rl:-.664},{x:158.207,z:563.744,tx:-.22269,tz:.97489,nx:-.97489,nz:-.22269,s:2821.213,k:-.005442,rl:-.647},{x:157.657,z:566.221,tx:-.21158,tz:.97736,nx:-.97736,nz:-.21158,s:2823.75,k:-.00504,rl:-.63},{x:157.133,z:568.703,tx:-.20187,tz:.97941,nx:-.97941,nz:-.20187,s:2826.287,k:-.004711,rl:-.613},{x:156.632,z:571.19,tx:-.19349,tz:.9811,nx:-.9811,nz:-.19349,s:2828.824,k:-.004457,rl:-.595},{x:156.151,z:573.681,tx:-.18639,tz:.98248,nx:-.98248,nz:-.18639,s:2831.361,k:-.004274,rl:-.578},{x:155.687,z:576.175,tx:-.1805,tz:.98358,nx:-.98358,nz:-.1805,s:2833.898,k:-.004153,rl:-.562},{x:155.235,z:578.672,tx:-.17507,tz:.98456,nx:-.98456,nz:-.17507,s:2836.435,k:-.004082,rl:-.545},{x:154.798,z:581.171,tx:-.16546,tz:.98622,nx:-.98622,nz:-.16546,s:2838.972,k:-.004044,rl:-.529},{x:154.396,z:583.676,tx:-.1516,tz:.98844,nx:-.98844,nz:-.1516,s:2841.509,k:-.004025,rl:-.514},{x:154.029,z:586.186,tx:-.13814,tz:.99041,nx:-.99041,nz:-.13814,s:2844.046,k:-.004007,rl:-.499},{x:153.695,z:588.701,tx:-.12577,tz:.99206,nx:-.99206,nz:-.12577,s:2846.584,k:-.00398,rl:-.485},{x:153.391,z:591.22,tx:-.11433,tz:.99344,nx:-.99344,nz:-.11433,s:2849.121,k:-.003934,rl:-.471},{x:153.115,z:593.742,tx:-.10367,tz:.99461,nx:-.99461,nz:-.10367,s:2851.658,k:-.003865,rl:-.458},{x:152.865,z:596.267,tx:-.0937,tz:.9956,nx:-.9956,nz:-.0937,s:2854.195,k:-.003774,rl:-.446},{x:152.639,z:598.794,tx:-.0843,tz:.99644,nx:-.99644,nz:-.0843,s:2856.732,k:-.003664,rl:-.435},{x:152.437,z:601.323,tx:-.07542,tz:.99715,nx:-.99715,nz:-.07542,s:2859.269,k:-.003541,rl:-.425},{x:152.257,z:603.853,tx:-.06697,tz:.99775,nx:-.99775,nz:-.06697,s:2861.806,k:-.003411,rl:-.415},{x:152.097,z:606.385,tx:-.05891,tz:.99826,nx:-.99826,nz:-.05891,s:2864.343,k:-.00328,rl:-.407},{x:151.958,z:608.919,tx:-.05119,tz:.99869,nx:-.99869,nz:-.05119,s:2866.88,k:-.003155,rl:-.399},{x:151.838,z:611.453,tx:-.04375,tz:.99904,nx:-.99904,nz:-.04375,s:2869.417,k:-.003039,rl:-.392},{x:151.736,z:613.988,tx:-.03657,tz:.99933,nx:-.99933,nz:-.03657,s:2871.954,k:-.002933,rl:-.385},{x:151.652,z:616.524,tx:-.02961,tz:.99956,nx:-.99956,nz:-.02961,s:2874.491,k:-.002841,rl:-.38},{x:151.586,z:619.06,tx:-.02283,tz:.99974,nx:-.99974,nz:-.02283,s:2877.028,k:-.002761,rl:-.375},{x:151.536,z:621.596,tx:-.01621,tz:.99987,nx:-.99987,nz:-.01621,s:2879.565,k:-.002693,rl:-.37},{x:151.503,z:624.133,tx:-.00973,tz:.99995,nx:-.99995,nz:-.00973,s:2882.102,k:-.002637,rl:-.366},{x:151.487,z:626.67,tx:-.00336,tz:.99999,nx:-.99999,nz:-.00336,s:2884.639,k:-.002592,rl:-.362},{x:151.486,z:629.207,tx:.00292,tz:1,nx:-1,nz:.00292,s:2887.176,k:-.002558,rl:-.359},{x:151.502,z:631.744,tx:.00914,tz:.99996,nx:-.99996,nz:.00914,s:2889.714,k:-.002534,rl:-.356},{x:151.533,z:634.281,tx:.01532,tz:.99988,nx:-.99988,nz:.01532,s:2892.251,k:-.002519,rl:-.352},{x:151.579,z:636.818,tx:.02146,tz:.99977,nx:-.99977,nz:.02146,s:2894.788,k:-.002515,rl:-.349},{x:151.642,z:639.354,tx:.02761,tz:.99962,nx:-.99962,nz:.02761,s:2897.325,k:-.00252,rl:-.345},{x:151.719,z:641.89,tx:.03377,tz:.99943,nx:-.99943,nz:.03377,s:2899.862,k:-.002537,rl:-.341},{x:151.813,z:644.425,tx:.03997,tz:.9992,nx:-.9992,nz:.03997,s:2902.399,k:-.002568,rl:-.336},{x:151.922,z:646.96,tx:.04623,tz:.99893,nx:-.99893,nz:.04623,s:2904.936,k:-.002616,rl:-.33},{x:152.048,z:649.494,tx:.05258,tz:.99862,nx:-.99862,nz:.05258,s:2907.473,k:-.002688,rl:-.324},{x:152.189,z:652.027,tx:.05903,tz:.99826,nx:-.99826,nz:.05903,s:2910.01,k:-.002794,rl:-.316},{x:152.347,z:654.559,tx:.06562,tz:.99784,nx:-.99784,nz:.06562,s:2912.547,k:-.002945,rl:-.306},{x:152.522,z:657.09,tx:.07237,tz:.99738,nx:-.99738,nz:.07237,s:2915.084,k:-.003156,rl:-.295},{x:152.714,z:659.62,tx:.07932,tz:.99685,nx:-.99685,nz:.07932,s:2917.621,k:-.003443,rl:-.283},{x:152.924,z:662.149,tx:.0865,tz:.99625,nx:-.99625,nz:.0865,s:2920.158,k:-.003819,rl:-.268},{x:153.153,z:664.675,tx:.09396,tz:.99558,nx:-.99558,nz:.09396,s:2922.695,k:-.004293,rl:-.251},{x:153.401,z:667.2,tx:.10175,tz:.99481,nx:-.99481,nz:.10175,s:2925.232,k:-.004865,rl:-.232},{x:153.669,z:669.723,tx:.10991,tz:.99394,nx:-.99394,nz:.10991,s:2927.769,k:-.005524,rl:-.211},{x:153.959,z:672.244,tx:.11852,tz:.99295,nx:-.99295,nz:.11852,s:2930.307,k:-.006243,rl:-.187},{x:154.271,z:674.761,tx:.12766,tz:.99182,nx:-.99182,nz:.12766,s:2932.844,k:-.006985,rl:-.161},{x:154.607,z:677.276,tx:.13742,tz:.99051,nx:-.99051,nz:.13742,s:2935.381,k:-.0077,rl:-.132},{x:154.968,z:679.787,tx:.15563,tz:.98781,nx:-.98781,nz:.15563,s:2937.918,k:-.008333,rl:-.1},{x:155.396,z:682.287,tx:.19128,tz:.98154,nx:-.98154,nz:.19128,s:2940.455,k:-.008828,rl:-.066},{x:155.938,z:684.766,tx:.23383,tz:.97228,nx:-.97228,nz:.23383,s:2942.992,k:-.009137,rl:-.029},{x:156.582,z:687.219,tx:.27167,tz:.96239,nx:-.96239,nz:.27167,s:2945.529,k:-.009222,rl:.011},{x:157.316,z:689.648,tx:.30491,tz:.95238,nx:-.95238,nz:.30491,s:2948.066,k:-.009062,rl:.053},{x:158.129,z:692.051,tx:.33381,tz:.94264,nx:-.94264,nz:.33381,s:2950.603,k:-.008651,rl:.098},{x:159.01,z:694.43,tx:.35862,tz:.93348,nx:-.93348,nz:.35862,s:2953.14,k:-.008,rl:.144},{x:159.949,z:696.787,tx:.3796,tz:.92515,nx:-.92515,nz:.3796,s:2955.677,k:-.007129,rl:.193},{x:160.936,z:699.124,tx:.39699,tz:.91782,nx:-.91782,nz:.39699,s:2958.214,k:-.006065,rl:.244},{x:161.963,z:701.444,tx:.41097,tz:.91165,nx:-.91165,nz:.41097,s:2960.751,k:-.004835,rl:.296},{x:163.021,z:703.75,tx:.42167,tz:.90675,nx:-.90675,nz:.42167,s:2963.288,k:-.003461,rl:.35},{x:164.103,z:706.045,tx:.42919,tz:.90322,nx:-.90322,nz:.42919,s:2965.825,k:-.001959,rl:.405},{x:165.199,z:708.333,tx:.43352,tz:.90115,nx:-.90115,nz:.43352,s:2968.362,k:-333e-6,rl:.46},{x:166.302,z:710.618,tx:.43461,tz:.90062,nx:-.90062,nz:.43461,s:2970.9,k:.001418,rl:.516},{x:167.404,z:712.903,tx:.43231,tz:.90173,nx:-.90173,nz:.43231,s:2973.437,k:.003301,rl:.572},{x:168.496,z:715.193,tx:.42637,tz:.90455,nx:-.90455,nz:.42637,s:2975.974,k:.005323,rl:.628},{x:169.568,z:717.493,tx:.41643,tz:.90917,nx:-.90917,nz:.41643,s:2978.511,k:.007484,rl:.683},{x:170.609,z:719.806,tx:.40197,tz:.91565,nx:-.91565,nz:.40197,s:2981.048,k:.009774,rl:.737},{x:171.607,z:722.139,tx:.38229,tz:.92404,nx:-.92404,nz:.38229,s:2983.585,k:.012166,rl:.789},{x:172.548,z:724.494,tx:.35645,tz:.93431,nx:-.93431,nz:.35645,s:2986.122,k:.014613,rl:.84},{x:173.416,z:726.879,tx:.32326,tz:.94631,nx:-.94631,nz:.32326,s:2988.659,k:.017049,rl:.889},{x:174.188,z:729.295,tx:.28124,tz:.95964,nx:-.95964,nz:.28124,s:2991.196,k:.019391,rl:.936},{x:174.842,z:731.746,tx:.22859,tz:.97352,nx:-.97352,nz:.22859,s:2993.733,k:.021542,rl:.98},{x:175.348,z:734.232,tx:.1634,tz:.98656,nx:-.98656,nz:.1634,s:2996.27,k:.023408,rl:1.021},{x:175.67,z:736.747,tx:.08404,tz:.99646,nx:-.99646,nz:.08404,s:2998.807,k:.024899,rl:1.059},{x:175.773,z:739.281,tx:-.01013,tz:.99995,nx:-.99995,nz:-.01013,s:3001.344,k:.025946,rl:1.094},{x:175.619,z:741.813,tx:-.11759,tz:.99306,nx:-.99306,nz:-.11759,s:3003.881,k:.026507,rl:1.125},{x:175.178,z:744.31,tx:-.22896,tz:.97344,nx:-.97344,nz:-.22896,s:3006.418,k:.026574,rl:1.153},{x:174.46,z:746.742,tx:-.32278,tz:.94647,nx:-.94647,nz:-.32278,s:3008.955,k:.026169,rl:1.177},{x:173.542,z:749.106,tx:-.39537,tz:.91852,nx:-.91852,nz:-.39537,s:3011.493,k:.025348,rl:1.197},{x:172.455,z:751.398,tx:-.45726,tz:.88933,nx:-.88933,nz:-.45726,s:3014.03,k:.024187,rl:1.214},{x:171.224,z:753.616,tx:-.51033,tz:.85998,nx:-.85998,nz:-.51033,s:3016.567,k:.022779,rl:1.227},{x:169.867,z:755.76,tx:-.55588,tz:.83126,nx:-.83126,nz:-.55588,s:3019.104,k:.021219,rl:1.237},{x:168.404,z:757.832,tx:-.59513,tz:.80363,nx:-.80363,nz:-.59513,s:3021.641,k:.019597,rl:1.243},{x:166.849,z:759.836,tx:-.62913,tz:.7773,nx:-.7773,nz:-.62913,s:3024.178,k:.01799,rl:1.245},{x:165.213,z:761.775,tx:-.65879,tz:.75233,nx:-.75233,nz:-.65879,s:3026.715,k:.016458,rl:1.245},{x:163.507,z:763.653,tx:-.68483,tz:.72871,nx:-.72871,nz:-.68483,s:3029.252,k:.01504,rl:1.241},{x:161.738,z:765.472,tx:-.70786,tz:.70635,nx:-.70635,nz:-.70786,s:3031.789,k:.01376,rl:1.234},{x:159.915,z:767.236,tx:-.72837,tz:.68518,nx:-.68518,nz:-.72837,s:3034.326,k:.012628,rl:1.225},{x:158.043,z:768.948,tx:-.74677,tz:.66508,nx:-.66508,nz:-.74677,s:3036.863,k:.01164,rl:1.213},{x:156.127,z:770.61,tx:-.7634,tz:.64593,nx:-.64593,nz:-.7634,s:3039.4,k:.010789,rl:1.198},{x:154.17,z:772.225,tx:-.77851,tz:.62763,nx:-.62763,nz:-.77851,s:3041.937,k:.010065,rl:1.182},{x:152.177,z:773.795,tx:-.79235,tz:.61007,nx:-.61007,nz:-.79235,s:3044.474,k:.009457,rl:1.163},{x:150.15,z:775.321,tx:-.80509,tz:.59315,nx:-.59315,nz:-.80509,s:3047.011,k:.008957,rl:1.143},{x:148.092,z:776.804,tx:-.81691,tz:.57676,nx:-.57676,nz:-.81691,s:3049.548,k:.008559,rl:1.122},{x:146.005,z:778.247,tx:-.82794,tz:.56082,nx:-.56082,nz:-.82794,s:3052.086,k:.008258,rl:1.099},{x:143.891,z:779.65,tx:-.83829,tz:.54523,nx:-.54523,nz:-.83829,s:3054.623,k:.008056,rl:1.075},{x:141.752,z:781.014,tx:-.84806,tz:.52989,nx:-.52989,nz:-.84806,s:3057.16,k:.007951,rl:1.05},{x:139.588,z:782.339,tx:-.85736,tz:.51472,nx:-.51472,nz:-.85736,s:3059.697,k:.007944,rl:1.025},{x:137.401,z:783.625,tx:-.86625,tz:.4996,nx:-.4996,nz:-.86625,s:3062.234,k:.008029,rl:.998},{x:135.193,z:784.873,tx:-.87482,tz:.48445,nx:-.48445,nz:-.87482,s:3064.771,k:.008199,rl:.972},{x:132.963,z:786.083,tx:-.88313,tz:.46913,nx:-.46913,nz:-.88313,s:3067.308,k:.00844,rl:.945},{x:130.712,z:787.254,tx:-.89125,tz:.45351,nx:-.45351,nz:-.89125,s:3069.845,k:.008729,rl:.917},{x:128.441,z:788.384,tx:-.89924,tz:.43746,nx:-.43746,nz:-.89924,s:3072.382,k:.00904,rl:.89},{x:126.149,z:789.473,tx:-.90764,tz:.41975,nx:-.41975,nz:-.90764,s:3074.919,k:.009341,rl:.862},{x:123.836,z:790.514,tx:-.91891,tz:.39447,nx:-.39447,nz:-.91891,s:3077.456,k:.0096,rl:.835},{x:121.488,z:791.475,tx:-.93199,tz:.36248,nx:-.36248,nz:-.93199,s:3079.993,k:.009788,rl:.807},{x:119.107,z:792.353,tx:-.94372,tz:.33075,nx:-.33075,nz:-.94372,s:3082.53,k:.009881,rl:.78},{x:116.7,z:793.152,tx:-.95378,tz:.30052,nx:-.30052,nz:-.95378,s:3085.067,k:.009862,rl:.752},{x:114.269,z:793.877,tx:-.96232,tz:.27193,nx:-.27193,nz:-.96232,s:3087.604,k:.009725,rl:.725},{x:111.818,z:794.532,tx:-.96951,tz:.24507,nx:-.24507,nz:-.96951,s:3090.141,k:.009474,rl:.698},{x:109.35,z:795.121,tx:-.9755,tz:.21999,nx:-.21999,nz:-.9755,s:3092.679,k:.009118,rl:.671},{x:106.868,z:795.648,tx:-.98047,tz:.19669,nx:-.19669,nz:-.98047,s:3095.216,k:.008675,rl:.645},{x:104.375,z:796.119,tx:-.98454,tz:.17517,nx:-.17517,nz:-.98454,s:3097.753,k:.008166,rl:.618},{x:101.873,z:796.537,tx:-.98785,tz:.15539,nx:-.15539,nz:-.98785,s:3100.29,k:.007612,rl:.592},{x:99.363,z:796.907,tx:-.99053,tz:.1373,nx:-.1373,nz:-.99053,s:3102.827,k:.007031,rl:.567},{x:96.847,z:797.234,tx:-.99267,tz:.12085,nx:-.12085,nz:-.99267,s:3105.364,k:.00644,rl:.541},{x:94.326,z:797.52,tx:-.99437,tz:.10597,nx:-.10597,nz:-.99437,s:3107.901,k:.005853,rl:.516},{x:91.802,z:797.771,tx:-.9957,tz:.09259,nx:-.09259,nz:-.9957,s:3110.438,k:.005277,rl:.491},{x:89.274,z:797.99,tx:-.99674,tz:.08064,nx:-.08064,nz:-.99674,s:3112.975,k:.00472,rl:.467},{x:86.744,z:798.181,tx:-.99754,tz:.07006,nx:-.07006,nz:-.99754,s:3115.512,k:.004183,rl:.443},{x:84.213,z:798.346,tx:-.99815,tz:.06078,nx:-.06078,nz:-.99815,s:3118.049,k:.003669,rl:.42},{x:81.68,z:798.489,tx:-.99861,tz:.05274,nx:-.05274,nz:-.99861,s:3120.586,k:.003177,rl:.397},{x:79.146,z:798.613,tx:-.99895,tz:.04587,nx:-.04587,nz:-.99895,s:3123.123,k:.002707,rl:.374},{x:76.611,z:798.722,tx:-.99919,tz:.04013,nx:-.04013,nz:-.99919,s:3125.66,k:.002259,rl:.353},{x:74.076,z:798.817,tx:-.99937,tz:.03546,nx:-.03546,nz:-.99937,s:3128.197,k:.001832,rl:.332},{x:71.54,z:798.902,tx:-.99949,tz:.03182,nx:-.03182,nz:-.99949,s:3130.734,k:.001428,rl:.311},{x:69.004,z:798.978,tx:-.99957,tz:.02915,nx:-.02915,nz:-.99957,s:3133.272,k:.001046,rl:.292},{x:66.468,z:799.05,tx:-.99962,tz:.02744,nx:-.02744,nz:-.99962,s:3135.809,k:69e-5,rl:.273},{x:63.932,z:799.118,tx:-.99965,tz:.02663,nx:-.02663,nz:-.99965,s:3138.346,k:365e-6,rl:.255},{x:61.396,z:799.185,tx:-.99964,tz:.02669,nx:-.02669,nz:-.99964,s:3140.883,k:76e-6,rl:.238},{x:58.859,z:799.253,tx:-.99962,tz:.0276,nx:-.0276,nz:-.99962,s:3143.42,k:-17e-5,rl:.221},{x:56.323,z:799.325,tx:-.99957,tz:.02933,nx:-.02933,nz:-.99957,s:3145.957,k:-366e-6,rl:.206},{x:53.788,z:799.402,tx:-.99949,tz:.03186,nx:-.03186,nz:-.99949,s:3148.494,k:-505e-6,rl:.191},{x:51.252,z:799.486,tx:-.99938,tz:.03515,nx:-.03515,nz:-.99938,s:3151.031,k:-583e-6,rl:.177},{x:48.717,z:799.58,tx:-.99923,tz:.0392,nx:-.0392,nz:-.99923,s:3153.568,k:-599e-6,rl:.165},{x:46.182,z:799.685,tx:-.99903,tz:.04399,nx:-.04399,nz:-.99903,s:3156.105,k:-554e-6,rl:.153},{x:43.647,z:799.803,tx:-.99877,tz:.04949,nx:-.04949,nz:-.99877,s:3158.642,k:-457e-6,rl:.142},{x:41.114,z:799.936,tx:-.99849,tz:.05487,nx:-.05487,nz:-.99849,s:3161.179,k:-317e-6,rl:.132},{x:38.581,z:800.082,tx:-.99842,tz:.05613,nx:-.05613,nz:-.99842,s:3163.716,k:-148e-6,rl:.122},{x:36.048,z:800.221,tx:-.99858,tz:.05333,nx:-.05333,nz:-.99858,s:3166.253,k:35e-6,rl:.114},{x:33.514,z:800.352,tx:-.99874,tz:.05023,nx:-.05023,nz:-.99874,s:3168.79,k:217e-6,rl:.106},{x:30.98,z:800.476,tx:-.99888,tz:.04729,nx:-.04729,nz:-.99888,s:3171.327,k:386e-6,rl:.1},{x:28.446,z:800.592,tx:-.99901,tz:.04449,nx:-.04449,nz:-.99901,s:3173.864,k:532e-6,rl:.094},{x:25.911,z:800.702,tx:-.99913,tz:.04182,nx:-.04182,nz:-.99913,s:3176.402,k:649e-6,rl:.088},{x:23.376,z:800.805,tx:-.99923,tz:.03927,nx:-.03927,nz:-.99923,s:3178.939,k:737e-6,rl:.083},{x:20.841,z:800.901,tx:-.99932,tz:.03683,nx:-.03683,nz:-.99932,s:3181.476,k:795e-6,rl:.079},{x:18.305,z:800.991,tx:-.99941,tz:.03448,nx:-.03448,nz:-.99941,s:3184.013,k:829e-6,rl:.076},{x:15.77,z:801.076,tx:-.99948,tz:.03221,nx:-.03221,nz:-.99948,s:3186.55,k:842e-6,rl:.073},{x:13.234,z:801.155,tx:-.99955,tz:.03002,nx:-.03002,nz:-.99955,s:3189.087,k:842e-6,rl:.07},{x:10.698,z:801.228,tx:-.99961,tz:.0279,nx:-.0279,nz:-.99961,s:3191.624,k:831e-6,rl:.068},{x:8.162,z:801.296,tx:-.99967,tz:.02585,nx:-.02585,nz:-.99967,s:3194.161,k:815e-6,rl:.066},{x:5.626,z:801.359,tx:-.99972,tz:.02385,nx:-.02385,nz:-.99972,s:3196.698,k:797e-6,rl:.065},{x:3.089,z:801.417,tx:-.99976,tz:.0219,nx:-.0219,nz:-.99976,s:3199.235,k:778e-6,rl:.063},{x:.552,z:801.471,tx:-.9998,tz:.02,nx:-.02,nz:-.9998,s:3201.772,k:76e-5,rl:.063},{x:-1.984,z:801.519,tx:-.99984,tz:.01814,nx:-.01814,nz:-.99984,s:3204.309,k:743e-6,rl:.062},{x:-4.521,z:801.563,tx:-.99987,tz:.01632,nx:-.01632,nz:-.99987,s:3206.846,k:727e-6,rl:.061},{x:-7.058,z:801.602,tx:-.99989,tz:.01453,nx:-.01453,nz:-.99989,s:3209.383,k:714e-6,rl:.061},{x:-9.594,z:801.636,tx:-.99992,tz:.01278,nx:-.01278,nz:-.99992,s:3211.92,k:702e-6,rl:.061},{x:-12.131,z:801.667,tx:-.99994,tz:.01105,nx:-.01105,nz:-.99994,s:3214.457,k:691e-6,rl:.061},{x:-14.668,z:801.692,tx:-.99996,tz:.00934,nx:-.00934,nz:-.99996,s:3216.995,k:682e-6,rl:.061},{x:-17.205,z:801.714,tx:-.99997,tz:.00765,nx:-.00765,nz:-.99997,s:3219.532,k:673e-6,rl:.06},{x:-19.742,z:801.731,tx:-.99998,tz:.00598,nx:-.00598,nz:-.99998,s:3222.069,k:667e-6,rl:.06},{x:-22.279,z:801.744,tx:-.99999,tz:.00433,nx:-.00433,nz:-.99999,s:3224.606,k:661e-6,rl:.06},{x:-24.816,z:801.753,tx:-1,tz:.00269,nx:-.00269,nz:-1,s:3227.143,k:656e-6,rl:.06},{x:-27.353,z:801.758,tx:-1,tz:.00106,nx:-.00106,nz:-1,s:3229.68,k:653e-6,rl:.06},{x:-29.89,z:801.759,tx:-1,tz:-57e-5,nx:57e-5,nz:-1,s:3232.217,k:651e-6,rl:.06},{x:-32.428,z:801.755,tx:-1,tz:-.00219,nx:.00219,nz:-1,s:3234.754,k:65e-5,rl:.06},{x:-34.965,z:801.747,tx:-.99999,tz:-.00381,nx:.00381,nz:-.99999,s:3237.291,k:649e-6,rl:.06},{x:-37.502,z:801.736,tx:-.99999,tz:-.00543,nx:.00543,nz:-.99999,s:3239.828,k:65e-5,rl:.06},{x:-40.039,z:801.72,tx:-.99998,tz:-.00706,nx:.00706,nz:-.99998,s:3242.365,k:652e-6,rl:.06},{x:-42.576,z:801.7,tx:-.99996,tz:-.00869,nx:.00869,nz:-.99996,s:3244.902,k:656e-6,rl:.06},{x:-45.113,z:801.676,tx:-.99995,tz:-.01033,nx:.01033,nz:-.99995,s:3247.439,k:66e-5,rl:.06},{x:-47.65,z:801.648,tx:-.99993,tz:-.01198,nx:.01198,nz:-.99993,s:3249.976,k:665e-6,rl:.06},{x:-50.186,z:801.615,tx:-.99991,tz:-.01364,nx:.01364,nz:-.99991,s:3252.513,k:672e-6,rl:.06},{x:-52.723,z:801.578,tx:-.99988,tz:-.01532,nx:.01532,nz:-.99988,s:3255.05,k:68e-5,rl:.06},{x:-55.26,z:801.537,tx:-.99986,tz:-.01703,nx:.01703,nz:-.99986,s:3257.588,k:689e-6,rl:.06},{x:-57.797,z:801.492,tx:-.99982,tz:-.01875,nx:.01875,nz:-.99982,s:3260.125,k:7e-4,rl:.06},{x:-60.333,z:801.442,tx:-.99979,tz:-.0205,nx:.0205,nz:-.99979,s:3262.662,k:712e-6,rl:.06},{x:-62.87,z:801.388,tx:-.99975,tz:-.02228,nx:.02228,nz:-.99975,s:3265.199,k:725e-6,rl:.061},{x:-65.406,z:801.329,tx:-.99971,tz:-.0241,nx:.0241,nz:-.99971,s:3267.736,k:739e-6,rl:.061},{x:-67.942,z:801.266,tx:-.99966,tz:-.02595,nx:.02595,nz:-.99966,s:3270.273,k:753e-6,rl:.062},{x:-70.479,z:801.197,tx:-.99961,tz:-.02785,nx:.02785,nz:-.99961,s:3272.81,k:766e-6,rl:.063},{x:-73.015,z:801.124,tx:-.99956,tz:-.02979,nx:.02979,nz:-.99956,s:3275.347,k:774e-6,rl:.064},{x:-75.551,z:801.046,tx:-.99949,tz:-.03179,nx:.03179,nz:-.99949,s:3277.884,k:775e-6,rl:.066},{x:-78.086,z:800.963,tx:-.99943,tz:-.03385,nx:.03385,nz:-.99943,s:3280.421,k:766e-6,rl:.068},{x:-80.622,z:800.874,tx:-.99935,tz:-.03597,nx:.03597,nz:-.99935,s:3282.958,k:742e-6,rl:.07},{x:-83.157,z:800.78,tx:-.99927,tz:-.03816,nx:.03816,nz:-.99927,s:3285.495,k:699e-6,rl:.072},{x:-85.692,z:800.681,tx:-.99918,tz:-.04044,nx:.04044,nz:-.99918,s:3288.032,k:634e-6,rl:.075},{x:-88.227,z:800.575,tx:-.99908,tz:-.0428,nx:.0428,nz:-.99908,s:3290.569,k:546e-6,rl:.079},{x:-90.762,z:800.464,tx:-.99897,tz:-.04527,nx:.04527,nz:-.99897,s:3293.106,k:435e-6,rl:.082},{x:-93.296,z:800.346,tx:-.99885,tz:-.04785,nx:.04785,nz:-.99885,s:3295.643,k:306e-6,rl:.087},{x:-95.83,z:800.221,tx:-.99872,tz:-.05056,nx:.05056,nz:-.99872,s:3298.181,k:165e-6,rl:.091},{x:-98.364,z:800.089,tx:-.99859,tz:-.05316,nx:.05316,nz:-.99859,s:3300.718,k:23e-6,rl:.097},{x:-100.897,z:799.951,tx:-.9986,tz:-.05287,nx:.05287,nz:-.9986,s:3303.255,k:-109e-6,rl:.102},{x:-103.43,z:799.821,tx:-.99879,tz:-.04927,nx:.04927,nz:-.99879,s:3305.792,k:-221e-6,rl:.109},{x:-105.965,z:799.701,tx:-.99897,tz:-.04532,nx:.04532,nz:-.99897,s:3308.329,k:-3e-4,rl:.116},{x:-108.499,z:799.591,tx:-.99912,tz:-.04189,nx:.04189,nz:-.99912,s:3310.866,k:-34e-5,rl:.123},{x:-111.034,z:799.489,tx:-.99924,tz:-.03899,nx:.03899,nz:-.99924,s:3313.403,k:-333e-6,rl:.131},{x:-113.57,z:799.393,tx:-.99933,tz:-.03665,nx:.03665,nz:-.99933,s:3315.94,k:-278e-6,rl:.139},{x:-116.105,z:799.303,tx:-.99939,tz:-.0349,nx:.0349,nz:-.99939,s:3318.477,k:-175e-6,rl:.148},{x:-118.641,z:799.216,tx:-.99943,tz:-.03377,nx:.03377,nz:-.99943,s:3321.014,k:-27e-6,rl:.158},{x:-121.176,z:799.131,tx:-.99945,tz:-.03327,nx:.03327,nz:-.99945,s:3323.551,k:159e-6,rl:.168},{x:-123.712,z:799.047,tx:-.99944,tz:-.03345,nx:.03345,nz:-.99944,s:3326.088,k:379e-6,rl:.178},{x:-126.248,z:798.962,tx:-.99941,tz:-.03432,nx:.03432,nz:-.99941,s:3328.625,k:626e-6,rl:.189},{x:-128.783,z:798.873,tx:-.99935,tz:-.03592,nx:.03592,nz:-.99935,s:3331.162,k:895e-6,rl:.2},{x:-131.318,z:798.779,tx:-.99927,tz:-.03826,nx:.03826,nz:-.99927,s:3333.699,k:.00118,rl:.211},{x:-133.853,z:798.679,tx:-.99914,tz:-.04137,nx:.04137,nz:-.99914,s:3336.236,k:.00148,rl:.223},{x:-136.388,z:798.569,tx:-.99897,tz:-.04528,nx:.04528,nz:-.99897,s:3338.774,k:.001789,rl:.235},{x:-138.922,z:798.449,tx:-.99875,tz:-.05001,nx:.05001,nz:-.99875,s:3341.311,k:.002108,rl:.247},{x:-141.456,z:798.316,tx:-.99845,tz:-.05558,nx:.05558,nz:-.99845,s:3343.848,k:.002434,rl:.259},{x:-143.989,z:798.167,tx:-.99808,tz:-.06201,nx:.06201,nz:-.99808,s:3346.385,k:.002766,rl:.271},{x:-146.52,z:798.001,tx:-.9976,tz:-.06931,nx:.06931,nz:-.9976,s:3348.922,k:.003102,rl:.283},{x:-149.05,z:797.815,tx:-.99699,tz:-.07749,nx:.07749,nz:-.99699,s:3351.459,k:.003441,rl:.295},{x:-151.579,z:797.608,tx:-.99624,tz:-.08658,nx:.08658,nz:-.99624,s:3353.996,k:.003782,rl:.307},{x:-154.105,z:797.376,tx:-.99533,tz:-.09657,nx:.09657,nz:-.99533,s:3356.533,k:.004123,rl:.319},{x:-156.629,z:797.118,tx:-.99421,tz:-.10746,nx:.10746,nz:-.99421,s:3359.07,k:.00446,rl:.33},{x:-159.15,z:796.831,tx:-.99286,tz:-.11925,nx:.11925,nz:-.99286,s:3361.607,k:.004791,rl:.342},{x:-161.667,z:796.513,tx:-.99126,tz:-.13192,nx:.13192,nz:-.99126,s:3364.144,k:.00511,rl:.353},{x:-164.18,z:796.161,tx:-.98936,tz:-.14547,nx:.14547,nz:-.98936,s:3366.681,k:.005412,rl:.364},{x:-166.687,z:795.775,tx:-.98714,tz:-.15985,nx:.15985,nz:-.98714,s:3369.218,k:.00569,rl:.374},{x:-169.188,z:795.35,tx:-.98456,tz:-.17505,nx:.17505,nz:-.98456,s:3371.755,k:.005934,rl:.384},{x:-171.683,z:794.886,tx:-.98159,tz:-.19101,nx:.19101,nz:-.98159,s:3374.292,k:.006136,rl:.394},{x:-174.169,z:794.381,tx:-.97819,tz:-.20769,nx:.20769,nz:-.97819,s:3376.829,k:.006285,rl:.403},{x:-176.646,z:793.833,tx:-.97435,tz:-.22503,nx:.22503,nz:-.97435,s:3379.367,k:.006374,rl:.412},{x:-179.112,z:793.239,tx:-.97004,tz:-.24296,nx:.24296,nz:-.97004,s:3381.904,k:.006397,rl:.42},{x:-181.568,z:792.6,tx:-.96523,tz:-.26141,nx:.26141,nz:-.96523,s:3384.441,k:.006353,rl:.428},{x:-184.01,z:791.913,tx:-.95991,tz:-.2803,nx:.2803,nz:-.95991,s:3386.978,k:.006243,rl:.436},{x:-186.438,z:791.178,tx:-.95408,tz:-.29954,nx:.29954,nz:-.95408,s:3389.515,k:.006075,rl:.444},{x:-188.851,z:790.393,tx:-.94796,tz:-.31839,nx:.31839,nz:-.94796,s:3392.052,k:.005863,rl:.451},{x:-191.248,z:789.562,tx:-.94292,tz:-.33301,nx:.33301,nz:-.94292,s:3394.589,k:.00562,rl:.458},{x:-193.635,z:788.704,tx:-.93921,tz:-.34336,nx:.34336,nz:-.93921,s:3397.126,k:.005363,rl:.465},{x:-196.013,z:787.82,tx:-.93563,tz:-.35299,nx:.35299,nz:-.93563,s:3399.663,k:.005111,rl:.471},{x:-198.382,z:786.912,tx:-.93198,tz:-.3625,nx:.3625,nz:-.93198,s:3402.2,k:.004877,rl:.477},{x:-200.742,z:785.981,tx:-.92827,tz:-.37192,nx:.37192,nz:-.92827,s:3404.737,k:.004673,rl:.484},{x:-203.092,z:785.025,tx:-.92446,tz:-.38127,nx:.38127,nz:-.92446,s:3407.274,k:.004507,rl:.49},{x:-205.433,z:784.046,tx:-.92056,tz:-.39059,nx:.39059,nz:-.92056,s:3409.811,k:.004382,rl:.496},{x:-207.763,z:783.043,tx:-.91656,tz:-.3999,nx:.3999,nz:-.91656,s:3412.348,k:.004298,rl:.503},{x:-210.084,z:782.017,tx:-.91244,tz:-.40921,nx:.40921,nz:-.91244,s:3414.885,k:.004252,rl:.509},{x:-212.393,z:780.967,tx:-.90819,tz:-.41856,nx:.41856,nz:-.90819,s:3417.422,k:.00424,rl:.515},{x:-214.692,z:779.893,tx:-.9038,tz:-.42796,nx:.42796,nz:-.9038,s:3419.96,k:.004255,rl:.522},{x:-216.979,z:778.796,tx:-.89925,tz:-.43743,nx:.43743,nz:-.89925,s:3422.497,k:.004293,rl:.529},{x:-219.255,z:777.674,tx:-.89454,tz:-.44699,nx:.44699,nz:-.89454,s:3425.034,k:.00435,rl:.536},{x:-221.518,z:776.528,tx:-.88964,tz:-.45667,nx:.45667,nz:-.88964,s:3427.571,k:.004423,rl:.543},{x:-223.769,z:775.357,tx:-.88454,tz:-.46647,nx:.46647,nz:-.88454,s:3430.108,k:.00451,rl:.55},{x:-226.006,z:774.161,tx:-.87922,tz:-.47642,nx:.47642,nz:-.87922,s:3432.645,k:.00461,rl:.557},{x:-228.23,z:772.939,tx:-.87366,tz:-.48653,nx:.48653,nz:-.87366,s:3435.182,k:.004723,rl:.565},{x:-230.439,z:771.692,tx:-.86784,tz:-.49684,nx:.49684,nz:-.86784,s:3437.719,k:.004848,rl:.573},{x:-232.633,z:770.418,tx:-.86174,tz:-.50734,nx:.50734,nz:-.86174,s:3440.256,k:.004986,rl:.58},{x:-234.812,z:769.118,tx:-.85534,tz:-.51807,nx:.51807,nz:-.85534,s:3442.793,k:.005138,rl:.588},{x:-236.973,z:767.79,tx:-.84859,tz:-.52905,nx:.52905,nz:-.84859,s:3445.33,k:.005305,rl:.596},{x:-239.117,z:766.433,tx:-.84148,tz:-.54029,nx:.54029,nz:-.84148,s:3447.867,k:.005487,rl:.604},{x:-241.243,z:765.048,tx:-.83397,tz:-.55181,nx:.55181,nz:-.83397,s:3450.404,k:.005686,rl:.612},{x:-243.349,z:763.633,tx:-.82602,tz:-.56364,nx:.56364,nz:-.82602,s:3452.941,k:.005903,rl:.62},{x:-245.434,z:762.188,tx:-.81759,tz:-.5758,nx:.5758,nz:-.81759,s:3455.478,k:.006139,rl:.627},{x:-247.497,z:760.712,tx:-.80864,tz:-.58831,nx:.58831,nz:-.80864,s:3458.015,k:.006397,rl:.634},{x:-249.537,z:759.203,tx:-.79911,tz:-.60119,nx:.60119,nz:-.79911,s:3460.552,k:.006676,rl:.641},{x:-251.552,z:757.661,tx:-.78895,tz:-.61446,nx:.61446,nz:-.78895,s:3463.09,k:.006978,rl:.647},{x:-253.54,z:756.085,tx:-.77809,tz:-.62815,nx:.62815,nz:-.77809,s:3465.627,k:.007303,rl:.653},{x:-255.5,z:754.474,tx:-.76647,tz:-.64228,nx:.64228,nz:-.76647,s:3468.164,k:.00765,rl:.658},{x:-257.429,z:752.827,tx:-.75401,tz:-.65686,nx:.65686,nz:-.75401,s:3470.701,k:.008016,rl:.662},{x:-259.326,z:751.141,tx:-.74062,tz:-.67192,nx:.67192,nz:-.74062,s:3473.238,k:.008396,rl:.666},{x:-261.187,z:749.418,tx:-.72622,tz:-.68747,nx:.68747,nz:-.72622,s:3475.775,k:.008781,rl:.668},{x:-263.01,z:747.654,tx:-.71068,tz:-.70351,nx:.70351,nz:-.71068,s:3478.312,k:.009159,rl:.67},{x:-264.793,z:745.848,tx:-.6939,tz:-.72007,nx:.72007,nz:-.6939,s:3480.849,k:.009518,rl:.671},{x:-266.531,z:744,tx:-.67575,tz:-.73713,nx:.73713,nz:-.67575,s:3483.386,k:.009841,rl:.671},{x:-268.221,z:742.108,tx:-.65609,tz:-.75468,nx:.75468,nz:-.65609,s:3485.923,k:.010112,rl:.669},{x:-269.86,z:740.171,tx:-.63414,tz:-.77322,nx:.77322,nz:-.63414,s:3488.46,k:.010317,rl:.667},{x:-271.438,z:738.186,tx:-.60945,tz:-.79282,nx:.79282,nz:-.60945,s:3490.997,k:.010444,rl:.663},{x:-272.951,z:736.149,tx:-.58368,tz:-.81198,nx:.81198,nz:-.58368,s:3493.534,k:.010482,rl:.659},{x:-274.4,z:734.066,tx:-.55828,tz:-.82965,nx:.82965,nz:-.55828,s:3496.071,k:.01043,rl:.653},{x:-275.784,z:731.94,tx:-.53342,tz:-.84585,nx:.84585,nz:-.53342,s:3498.608,k:.010287,rl:.646},{x:-277.106,z:729.775,tx:-.50926,tz:-.86062,nx:.86062,nz:-.50926,s:3501.145,k:.010059,rl:.638},{x:-278.367,z:727.574,tx:-.4859,tz:-.87401,nx:.87401,nz:-.4859,s:3503.683,k:.009755,rl:.629},{x:-279.571,z:725.34,tx:-.46347,tz:-.88611,nx:.88611,nz:-.46347,s:3506.22,k:.009388,rl:.618},{x:-280.719,z:723.078,tx:-.44202,tz:-.897,nx:.897,nz:-.44202,s:3508.757,k:.008971,rl:.607},{x:-281.814,z:720.789,tx:-.42163,tz:-.90677,nx:.90677,nz:-.42163,s:3511.294,k:.008517,rl:.595},{x:-282.858,z:718.477,tx:-.40233,tz:-.91549,nx:.91549,nz:-.40233,s:3513.831,k:.008038,rl:.581},{x:-283.855,z:716.144,tx:-.38416,tz:-.92327,nx:.92327,nz:-.38416,s:3516.368,k:.007545,rl:.568},{x:-284.807,z:713.793,tx:-.36712,tz:-.93017,nx:.93017,nz:-.36712,s:3518.905,k:.007045,rl:.553},{x:-285.718,z:711.425,tx:-.35122,tz:-.93629,nx:.93629,nz:-.35122,s:3521.442,k:.006546,rl:.538},{x:-286.589,z:709.042,tx:-.33647,tz:-.9417,nx:.9417,nz:-.33647,s:3523.979,k:.006052,rl:.522},{x:-287.425,z:706.647,tx:-.32284,tz:-.94646,nx:.94646,nz:-.32284,s:3526.516,k:.005565,rl:.505},{x:-288.227,z:704.24,tx:-.31032,tz:-.95063,nx:.95063,nz:-.31032,s:3529.053,k:.005087,rl:.489},{x:-289,z:701.823,tx:-.29889,tz:-.95429,nx:.95429,nz:-.29889,s:3531.59,k:.00462,rl:.472},{x:-289.744,z:699.398,tx:-.28854,tz:-.95747,nx:.95747,nz:-.28854,s:3534.127,k:.004164,rl:.455},{x:-290.464,z:696.965,tx:-.27925,tz:-.96022,nx:.96022,nz:-.27925,s:3536.664,k:.003719,rl:.438},{x:-291.161,z:694.526,tx:-.27099,tz:-.96258,nx:.96258,nz:-.27099,s:3539.201,k:.003286,rl:.421},{x:-291.839,z:692.081,tx:-.26374,tz:-.96459,nx:.96459,nz:-.26374,s:3541.738,k:.002865,rl:.404},{x:-292.499,z:689.631,tx:-.25748,tz:-.96628,nx:.96628,nz:-.25748,s:3544.276,k:.002459,rl:.387},{x:-293.145,z:687.178,tx:-.25221,tz:-.96767,nx:.96767,nz:-.25221,s:3546.813,k:.002072,rl:.371},{x:-293.779,z:684.721,tx:-.24789,tz:-.96879,nx:.96879,nz:-.24789,s:3549.35,k:.001708,rl:.355},{x:-294.403,z:682.262,tx:-.24452,tz:-.96964,nx:.96964,nz:-.24452,s:3551.887,k:.001374,rl:.339},{x:-295.02,z:679.801,tx:-.24208,tz:-.97026,nx:.97026,nz:-.24208,s:3554.424,k:.00108,rl:.324},{x:-295.631,z:677.339,tx:-.24058,tz:-.97063,nx:.97063,nz:-.24058,s:3556.961,k:836e-6,rl:.31},{x:-296.24,z:674.876,tx:-.23999,tz:-.97078,nx:.97078,nz:-.23999,s:3559.498,k:651e-6,rl:.296},{x:-296.849,z:672.413,tx:-.24032,tz:-.97069,nx:.97069,nz:-.24032,s:3562.035,k:534e-6,rl:.283},{x:-297.46,z:669.95,tx:-.24156,tz:-.97039,nx:.97039,nz:-.24156,s:3564.572,k:489e-6,rl:.27},{x:-298.075,z:667.489,tx:-.24372,tz:-.96985,nx:.96985,nz:-.24372,s:3567.109,k:516e-6,rl:.259},{x:-298.696,z:665.029,tx:-.2468,tz:-.96907,nx:.96907,nz:-.2468,s:3569.646,k:612e-6,rl:.247},{x:-299.327,z:662.572,tx:-.2508,tz:-.96804,nx:.96804,nz:-.2508,s:3572.183,k:764e-6,rl:.237},{x:-299.968,z:660.12,tx:-.25267,tz:-.96755,nx:.96755,nz:-.25267,s:3574.72,k:958e-6,rl:.227},{x:-300.609,z:657.662,tx:-.24853,tz:-.96863,nx:.96863,nz:-.24853,s:3577.257,k:.001176,rl:.218},{x:-301.23,z:655.203,tx:-.24111,tz:-.9705,nx:.9705,nz:-.24111,s:3579.794,k:.001398,rl:.21},{x:-301.832,z:652.738,tx:-.234,tz:-.97224,nx:.97224,nz:-.234,s:3582.331,k:.001608,rl:.202},{x:-302.417,z:650.269,tx:-.22718,tz:-.97385,nx:.97385,nz:-.22718,s:3584.869,k:.00179,rl:.195},{x:-302.985,z:647.797,tx:-.22064,tz:-.97535,nx:.97535,nz:-.22064,s:3587.406,k:.001935,rl:.188},{x:-303.537,z:645.32,tx:-.21437,tz:-.97675,nx:.97675,nz:-.21437,s:3589.943,k:.002037,rl:.182},{x:-304.073,z:642.841,tx:-.20834,tz:-.97806,nx:.97806,nz:-.20834,s:3592.48,k:.002097,rl:.177},{x:-304.594,z:640.358,tx:-.20255,tz:-.97927,nx:.97927,nz:-.20255,s:3595.017,k:.002119,rl:.172},{x:-305.101,z:637.872,tx:-.19698,tz:-.98041,nx:.98041,nz:-.19698,s:3597.554,k:.00211,rl:.167},{x:-305.593,z:635.383,tx:-.19163,tz:-.98147,nx:.98147,nz:-.19163,s:3600.091,k:.002076,rl:.163},{x:-306.073,z:632.892,tx:-.18649,tz:-.98246,nx:.98246,nz:-.18649,s:3602.628,k:.002024,rl:.159},{x:-306.54,z:630.398,tx:-.18154,tz:-.98338,nx:.98338,nz:-.18154,s:3605.165,k:.001963,rl:.156},{x:-306.994,z:627.902,tx:-.17678,tz:-.98425,nx:.98425,nz:-.17678,s:3607.702,k:.001895,rl:.153},{x:-307.437,z:625.404,tx:-.1722,tz:-.98506,nx:.98506,nz:-.1722,s:3610.239,k:.001826,rl:.15},{x:-307.868,z:622.903,tx:-.16779,tz:-.98582,nx:.98582,nz:-.16779,s:3612.776,k:.001756,rl:.147},{x:-308.288,z:620.401,tx:-.16355,tz:-.98653,nx:.98653,nz:-.16355,s:3615.313,k:.001689,rl:.144},{x:-308.698,z:617.898,tx:-.15947,tz:-.9872,nx:.9872,nz:-.15947,s:3617.85,k:.001623,rl:.142},{x:-309.097,z:615.392,tx:-.15554,tz:-.98783,nx:.98783,nz:-.15554,s:3620.387,k:.00156,rl:.14},{x:-309.487,z:612.885,tx:-.15177,tz:-.98842,nx:.98842,nz:-.15177,s:3622.924,k:.001498,rl:.138},{x:-309.867,z:610.377,tx:-.14813,tz:-.98897,nx:.98897,nz:-.14813,s:3625.462,k:.001439,rl:.136},{x:-310.239,z:607.867,tx:-.14464,tz:-.98948,nx:.98948,nz:-.14464,s:3627.999,k:.001382,rl:.134},{x:-310.601,z:605.356,tx:-.14128,tz:-.98997,nx:.98997,nz:-.14128,s:3630.536,k:.001326,rl:.133},{x:-310.956,z:602.844,tx:-.13806,tz:-.99042,nx:.99042,nz:-.13806,s:3633.073,k:.001272,rl:.131},{x:-311.302,z:600.331,tx:-.13496,tz:-.99085,nx:.99085,nz:-.13496,s:3635.61,k:.00122,rl:.13},{x:-311.64,z:597.816,tx:-.13199,tz:-.99125,nx:.99125,nz:-.13199,s:3638.147,k:.001169,rl:.128},{x:-311.972,z:595.301,tx:-.12914,tz:-.99163,nx:.99163,nz:-.12914,s:3640.684,k:.001119,rl:.127},{x:-312.296,z:592.785,tx:-.12641,tz:-.99198,nx:.99198,nz:-.12641,s:3643.221,k:.001072,rl:.125},{x:-312.613,z:590.267,tx:-.1238,tz:-.99231,nx:.99231,nz:-.1238,s:3645.758,k:.001026,rl:.124},{x:-312.924,z:587.749,tx:-.12131,tz:-.99261,nx:.99261,nz:-.12131,s:3648.295,k:984e-6,rl:.123},{x:-313.229,z:585.231,tx:-.11893,tz:-.9929,nx:.9929,nz:-.11893,s:3650.832,k:947e-6,rl:.121},{x:-313.527,z:582.711,tx:-.11667,tz:-.99317,nx:.99317,nz:-.11667,s:3653.369,k:916e-6,rl:.12},{x:-313.821,z:580.191,tx:-.11452,tz:-.99342,nx:.99342,nz:-.11452,s:3655.906,k:895e-6,rl:.119},{x:-314.108,z:577.671,tx:-.11248,tz:-.99365,nx:.99365,nz:-.11248,s:3658.443,k:884e-6,rl:.118},{x:-314.391,z:575.149,tx:-.11055,tz:-.99387,nx:.99387,nz:-.11055,s:3660.98,k:887e-6,rl:.116},{x:-314.669,z:572.628,tx:-.10874,tz:-.99407,nx:.99407,nz:-.10874,s:3663.517,k:905e-6,rl:.115},{x:-314.943,z:570.105,tx:-.10704,tz:-.99426,nx:.99426,nz:-.10704,s:3666.055,k:939e-6,rl:.114},{x:-315.212,z:567.583,tx:-.10545,tz:-.99442,nx:.99442,nz:-.10545,s:3668.592,k:988e-6,rl:.113},{x:-315.478,z:565.06,tx:-.10398,tz:-.99458,nx:.99458,nz:-.10398,s:3671.129,k:.00105,rl:.112},{x:-315.74,z:562.536,tx:-.10262,tz:-.99472,nx:.99472,nz:-.10262,s:3673.666,k:.001121,rl:.111},{x:-315.999,z:560.007,tx:-.10047,tz:-.99494,nx:.99494,nz:-.10047,s:3676.203,k:.001197,rl:.109},{x:-316.25,z:557.488,tx:-.09657,tz:-.99533,nx:.99533,nz:-.09657,s:3678.74,k:.001272,rl:.108},{x:-316.489,z:554.962,tx:-.09185,tz:-.99577,nx:.99577,nz:-.09185,s:3681.277,k:.001341,rl:.107},{x:-316.716,z:552.435,tx:-.08725,tz:-.99619,nx:.99619,nz:-.08725,s:3683.814,k:.001399,rl:.106},{x:-316.931,z:549.907,tx:-.08276,tz:-.99657,nx:.99657,nz:-.08276,s:3686.351,k:.001444,rl:.104},{x:-317.136,z:547.378,tx:-.0784,tz:-.99692,nx:.99692,nz:-.0784,s:3688.888,k:.001472,rl:.103},{x:-317.329,z:544.849,tx:-.07418,tz:-.99725,nx:.99725,nz:-.07418,s:3691.425,k:.001483,rl:.101},{x:-317.512,z:542.318,tx:-.07008,tz:-.99754,nx:.99754,nz:-.07008,s:3693.962,k:.001477,rl:.1},{x:-317.685,z:539.787,tx:-.06613,tz:-.99781,nx:.99781,nz:-.06613,s:3696.499,k:.001457,rl:.098},{x:-317.848,z:537.255,tx:-.06231,tz:-.99806,nx:.99806,nz:-.06231,s:3699.036,k:.001425,rl:.097},{x:-318.001,z:534.723,tx:-.05865,tz:-.99828,nx:.99828,nz:-.05865,s:3701.573,k:.001383,rl:.095},{x:-318.145,z:532.19,tx:-.05513,tz:-.99848,nx:.99848,nz:-.05513,s:3704.11,k:.001333,rl:.093},{x:-318.281,z:529.656,tx:-.05177,tz:-.99866,nx:.99866,nz:-.05177,s:3706.648,k:.001278,rl:.092},{x:-318.408,z:527.122,tx:-.04856,tz:-.99882,nx:.99882,nz:-.04856,s:3709.185,k:.001219,rl:.09},{x:-318.527,z:524.588,tx:-.04552,tz:-.99896,nx:.99896,nz:-.04552,s:3711.722,k:.001157,rl:.088},{x:-318.639,z:522.054,tx:-.04264,tz:-.99909,nx:.99909,nz:-.04264,s:3714.259,k:.001094,rl:.086},{x:-318.744,z:519.519,tx:-.03992,tz:-.9992,nx:.9992,nz:-.03992,s:3716.796,k:.001029,rl:.084},{x:-318.842,z:516.983,tx:-.03737,tz:-.9993,nx:.9993,nz:-.03737,s:3719.333,k:963e-6,rl:.082},{x:-318.933,z:514.448,tx:-.035,tz:-.99939,nx:.99939,nz:-.035,s:3721.87,k:896e-6,rl:.08},{x:-319.019,z:511.912,tx:-.03279,tz:-.99946,nx:.99946,nz:-.03279,s:3724.407,k:828e-6,rl:.078},{x:-319.1,z:509.377,tx:-.03076,tz:-.99953,nx:.99953,nz:-.03076,s:3726.944,k:76e-5,rl:.076},{x:-319.175,z:506.841,tx:-.02891,tz:-.99958,nx:.99958,nz:-.02891,s:3729.481,k:691e-6,rl:.074},{x:-319.246,z:504.305,tx:-.02723,tz:-.99963,nx:.99963,nz:-.02723,s:3732.018,k:623e-6,rl:.072},{x:-319.313,z:501.769,tx:-.02574,tz:-.99967,nx:.99967,nz:-.02574,s:3734.555,k:555e-6,rl:.07},{x:-319.377,z:499.232,tx:-.02442,tz:-.9997,nx:.9997,nz:-.02442,s:3737.092,k:488e-6,rl:.068},{x:-319.437,z:496.696,tx:-.02328,tz:-.99973,nx:.99973,nz:-.02328,s:3739.629,k:425e-6,rl:.066},{x:-319.495,z:494.16,tx:-.02232,tz:-.99975,nx:.99975,nz:-.02232,s:3742.166,k:366e-6,rl:.064},{x:-319.551,z:491.623,tx:-.02155,tz:-.99977,nx:.99977,nz:-.02155,s:3744.703,k:313e-6,rl:.062},{x:-319.604,z:489.087,tx:-.02095,tz:-.99978,nx:.99978,nz:-.02095,s:3747.24,k:269e-6,rl:.06},{x:-319.657,z:486.55,tx:-.02054,tz:-.99979,nx:.99979,nz:-.02054,s:3749.778,k:237e-6,rl:.058},{x:-319.709,z:484.014,tx:-.02031,tz:-.99979,nx:.99979,nz:-.02031,s:3752.315,k:219e-6,rl:.056},{x:-319.76,z:481.477,tx:-.02025,tz:-.99979,nx:.99979,nz:-.02025,s:3754.852,k:216e-6,rl:.055},{x:-319.811,z:478.94,tx:-.02038,tz:-.99979,nx:.99979,nz:-.02038,s:3757.389,k:229e-6,rl:.053},{x:-319.863,z:476.404,tx:-.02068,tz:-.99979,nx:.99979,nz:-.02068,s:3759.926,k:257e-6,rl:.051},{x:-319.916,z:473.867,tx:-.02116,tz:-.99978,nx:.99978,nz:-.02116,s:3762.463,k:299e-6,rl:.049},{x:-319.971,z:471.331,tx:-.02164,tz:-.99977,nx:.99977,nz:-.02164,s:3765,k:35e-5,rl:.048},{x:-320.026,z:468.794,tx:-.02091,tz:-.99978,nx:.99978,nz:-.02091,s:3767.537,k:407e-6,rl:.046},{x:-320.077,z:466.258,tx:-.01886,tz:-.99982,nx:.99982,nz:-.01886,s:3770.074,k:465e-6,rl:.044},{x:-320.122,z:463.721,tx:-.01664,tz:-.99986,nx:.99986,nz:-.01664,s:3772.611,k:52e-5,rl:.043},{x:-320.161,z:461.184,tx:-.01446,tz:-.9999,nx:.9999,nz:-.01446,s:3775.148,k:567e-6,rl:.041},{x:-320.195,z:458.648,tx:-.01233,tz:-.99992,nx:.99992,nz:-.01233,s:3777.685,k:603e-6,rl:.04},{x:-320.224,z:456.111,tx:-.01028,tz:-.99995,nx:.99995,nz:-.01028,s:3780.222,k:626e-6,rl:.038},{x:-320.247,z:453.574,tx:-.00829,tz:-.99997,nx:.99997,nz:-.00829,s:3782.759,k:636e-6,rl:.037},{x:-320.266,z:451.037,tx:-.0064,tz:-.99998,nx:.99998,nz:-.0064,s:3785.296,k:633e-6,rl:.035},{x:-320.28,z:448.5,tx:-.0046,tz:-.99999,nx:.99999,nz:-.0046,s:3787.833,k:618e-6,rl:.033},{x:-320.289,z:445.963,tx:-.00291,tz:-1,nx:1,nz:-.00291,s:3790.371,k:594e-6,rl:.032},{x:-320.295,z:443.426,tx:-.00134,tz:-1,nx:1,nz:-.00134,s:3792.908,k:561e-6,rl:.03},{x:-320.296,z:440.889,tx:12e-5,tz:-1,nx:1,nz:12e-5,s:3795.445,k:523e-6,rl:.029},{x:-320.294,z:438.352,tx:.00145,tz:-1,nx:1,nz:.00145,s:3797.982,k:48e-5,rl:.027},{x:-320.289,z:435.815,tx:.00265,tz:-1,nx:1,nz:.00265,s:3800.519,k:434e-6,rl:.026},{x:-320.281,z:433.277,tx:.00372,tz:-.99999,nx:.99999,nz:.00372,s:3803.056,k:386e-6,rl:.024}]},ty=new class{constructor(e=ey){this.name=e.name,this.length=e.length,this.spacing=e.spacing,this.count=e.count,this.halfWidth=e.halfWidth,this.shoulder=e.shoulder,this.sidewalk=e.sidewalk,this.barrierOffset=e.barrierOffset,this.barrierInner=e.barrierOffset-.23,this.lateralLimit=this.barrierInner-1.02,this.raw=e,this.samples=e.samples,this.curvature=this.samples.map(e=>e.k),this.racingLine=this.samples.map(e=>e.rl);let t=this.count;this.xs=new Float64Array(t),this.zs=new Float64Array(t),this.txs=new Float64Array(t),this.tzs=new Float64Array(t),this.nxs=new Float64Array(t),this.nzs=new Float64Array(t);for(let e=0;e<t;e++){let t=this.samples[e];this.xs[e]=t.x,this.zs[e]=t.z,this.txs[e]=t.tx,this.tzs[e]=t.tz,this.nxs[e]=t.nx,this.nzs[e]=t.nz}}wrapS(e){return(e%=this.length)<0?e+this.length:e}sampleAt(e){e=this.wrapS(e);let t=e/this.length*this.count,n=Math.floor(t)%this.count,r=t-Math.floor(t),i=(n+1)%this.count,a=this.txs[n],o=this.tzs[n],s=this.txs[i],c=this.tzs[i],l=a+(s-a)*r,u=o+(c-o)*r,d=Math.hypot(l,u)||1;l/=d,u/=d;let f=-u,p=l;return{x:this.xs[n]+(this.xs[i]-this.xs[n])*r,z:this.zs[n]+(this.zs[i]-this.zs[n])*r,tx:l,tz:u,nx:f,nz:p,yaw:Math.atan2(l,u),k:this.curvature[n]+(this.curvature[i]-this.curvature[n])*r,rl:this.racingLine[n]+(this.racingLine[i]-this.racingLine[n])*r}}pointAt(e,t=0,n=0){let r=this.sampleAt(e);return{x:r.x+r.nx*t,y:n,z:r.z+r.nz*t,tx:r.tx,tz:r.tz,nx:r.nx,nz:r.nz,yaw:r.yaw,k:r.k}}nearestIndexGlobal(e,t){let n=0,r=1/0,i=this.xs,a=this.zs;for(let o=0;o<this.count;o++){let s=e-i[o],c=t-a[o],l=s*s+c*c;l<r&&(r=l,n=o)}return n}progress(e,t,n=null,r=36){let i=this.count,a=-1,o=1/0;if(n==null)a=this.nearestIndexGlobal(e,t);else{for(let s=-r;s<=r;s++){let r=((n+s)%i+i)%i,c=e-this.xs[r],l=t-this.zs[r],u=c*c+l*l;u<o&&(o=u,a=r)}o>1600&&(a=this.nearestIndexGlobal(e,t))}let s=a*this.spacing,c=1/0,l=a;for(let n=-2;n<=1;n++){let r=((a+n)%i+i)%i,o=(r+1)%i,u=this.xs[r],d=this.zs[r],f=this.xs[o],p=this.zs[o],m=f-u,h=p-d,g=m*m+h*h||1,_=((e-u)*m+(t-d)*h)/g;_=Math.max(0,Math.min(1,_));let v=u+m*_,y=d+h*_,b=(e-v)*(e-v)+(t-y)*(t-y);b<c&&(c=b,l=r,s=(r+_)/i*this.length)}let u=this.wrapS(s),d=this.sampleAt(u),f=(e-d.x)*d.nx+(t-d.z)*d.nz;return{i:l,s:u,lateral:f,dist:Math.sqrt(c),tx:d.tx,tz:d.tz,nx:d.nx,nz:d.nz,yaw:d.yaw,k:d.k,rl:d.rl,x:d.x,z:d.z}}deltaS(e,t){let n=t-e,r=this.length;return n>r/2&&(n-=r),n<-r/2&&(n+=r),n}yawAt(e){return this.sampleAt(e).yaw}get roadHalf(){return this.halfWidth+this.shoulder}};new Int32Array(new Float64Array(1).buffer);function ny(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function ry(e){let t=new Map,n=new Map,r=e.clone();return iy(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function iy(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)iy(e.children[r],t.children[r],n)}var ay=class extends yf{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new dy(e)}),this.register(function(e){return new fy(e)}),this.register(function(e){return new py(e)}),this.register(function(e){return new Sy(e)}),this.register(function(e){return new Cy(e)}),this.register(function(e){return new wy(e)}),this.register(function(e){return new hy(e)}),this.register(function(e){return new gy(e)}),this.register(function(e){return new _y(e)}),this.register(function(e){return new vy(e)}),this.register(function(e){return new uy(e)}),this.register(function(e){return new yy(e)}),this.register(function(e){return new my(e)}),this.register(function(e){return new xy(e)}),this.register(function(e){return new by(e)}),this.register(function(e){return new cy(e)}),this.register(function(e){return new Ty(e,$.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ty(e,$.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Ey(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=bp.extractUrlBase(e);a=bp.resolveURL(t,this.path)}else a=bp.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Sf(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===e2){try{a[$.KHR_BINARY_GLTF]=new r2(e)}catch(e){r&&r(e);return}i=JSON.parse(a[$.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new e4(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case $.KHR_MATERIALS_UNLIT:a[t]=new ly;break;case $.KHR_DRACO_MESH_COMPRESSION:a[t]=new i2(i,this.dracoLoader);break;case $.KHR_TEXTURE_TRANSFORM:a[t]=new a2;break;case $.KHR_MESH_QUANTIZATION:a[t]=new o2;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function oy(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function sy(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var $={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},cy=class{constructor(e){this.parser=e,this.name=$.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Y(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],wt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new yp(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new gp(s),o.distance=c;break;case`spot`:o=new mp(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),x2(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ly=class{constructor(){this.name=$.KHR_MATERIALS_UNLIT}getMaterialType(){return ac}extendParams(e,t,n){let r=[];e.color=new Y(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],wt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Ct))}return Promise.all(r)}},uy=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},dy=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return sy(this.parser,e,this.name)===null?null:hd}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(r)}},fy=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return sy(this.parser,e,this.name)===null?null:hd}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},py=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DISPERSION}getMaterialType(e){return sy(this.parser,e,this.name)===null?null:hd}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},my=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return sy(this.parser,e,this.name)===null?null:hd}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},hy=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SHEEN}getMaterialType(e){return sy(this.parser,e,this.name)===null?null:hd}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Y(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],wt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},gy=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return sy(this.parser,e,this.name)===null?null:hd}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},_y=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_VOLUME}getMaterialType(e){return sy(this.parser,e,this.name)===null?null:hd}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Y().setRGB(i[0],i[1],i[2],wt),Promise.all(r)}},vy=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IOR}getMaterialType(e){return sy(this.parser,e,this.name)===null?null:hd}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},yy=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SPECULAR}getMaterialType(e){return sy(this.parser,e,this.name)===null?null:hd}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Y().setRGB(i[0],i[1],i[2],wt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Ct)),Promise.all(r)}},by=class{constructor(e){this.parser=e,this.name=$.EXT_MATERIALS_BUMP}getMaterialType(e){return sy(this.parser,e,this.name)===null?null:hd}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},xy=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return sy(this.parser,e,this.name)===null?null:hd}extendMaterialParams(e,t){let n=sy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Sy=class{constructor(e){this.parser=e,this.name=$.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Cy=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},wy=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Ty=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Ey=class{constructor(e){this.name=$.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==u2.TRIANGLES&&e.mode!==u2.TRIANGLE_STRIP&&e.mode!==u2.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new J,n=new G,a=new wn,s=new G(1,1,1),c=new xl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new pl(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new es,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new pl(t.array,t.itemSize,t.normalized))}yi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},e2=`glTF`,t2=12,n2={JSON:0x4e4f534a,BIN:5130562},r2=class{constructor(e){this.name=$.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,t2),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==e2)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-t2,i=new DataView(e,t2),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===n2.JSON){let r=new Uint8Array(e,t2+a,t);this.content=n.decode(r)}else if(r===n2.BIN){let n=t2+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},i2=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=$.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=h2[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=h2[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=d2[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,wt,n)})})}},a2=class{constructor(){this.name=$.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},o2=class{constructor(){this.name=$.KHR_MESH_QUANTIZATION}},s2=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},c2=new wn,l2=class extends s2{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return c2.fromArray(i).normalize().toArray(i),i}},u2={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},d2={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},f2={9728:_,9729:b,9984:v,9985:x,9986:y,9987:S},p2={33071:h,33648:g,10497:m},m2={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},h2={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},g2={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},_2={CUBICSPLINE:void 0,LINEAR:ht,STEP:mt},v2={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function y2(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new md({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function b2(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function x2(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function S2(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function C2(e){let t,n=e.extensions&&e.extensions[$.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+w2(n.attributes):e.indices+`:`+w2(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+w2(e.targets[n]);return t}function w2(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function T2(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var E2=new J,e4=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new oy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new Tf(this.options.manager):new Sp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return b2(i,a,r),x2(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(bp.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=m2[r.type],t=d2[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new lo(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=m2[r.type],o=d2[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ts(f,u/s),t.cache.add(n,c)),p=new is(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new lo(f,a,d);if(r.sparse!==void 0){let t=m2.SCALAR,n=d2[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new lo(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=f2[n.magFilter]||1006,t.minFilter=f2[n.minFilter]||1008,t.wrapS=p2[n.wrapS]||1e3,t.wrapT=p2[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new fr(e);t.needsUpdate=!0,n(t)}),t.load(bp.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),x2(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[$.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[$.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[$.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new hu,us.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new tu,us.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return md}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[$.KHR_MATERIALS_UNLIT]){let e=r[$.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Y(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],wt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Ct)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||v2.OPAQUE;if(l===v2.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===v2.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ac&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ac&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ac){let e=i.emissiveFactor;o.emissive=new Y().setRGB(e[0],e[1],e[2],wt)}return i.emissiveTexture!==void 0&&a!==ac&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Ct)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),x2(n,i),t.associations.set(n,{materials:e}),i.extensions&&b2(r,n,i),n})}createUniqueName(e){let t=dm.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[$.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return t4(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=C2(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[$.KHR_DRACO_MESH_COMPRESSION]?i(o):t4(new es,o,t),o.mode===u2.TRIANGLE_STRIP?e=e.then(e=>ny(e,1)):o.mode===u2.TRIANGLE_FAN&&(e=e.then(e=>ny(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?y2(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===u2.TRIANGLES||u.mode===u2.TRIANGLE_STRIP||u.mode===u2.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new sl(l,f):new Cc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===u2.LINES)d=new pu(l,f);else if(u.mode===u2.LINE_STRIP)d=new lu(l,f);else if(u.mode===u2.LINE_LOOP)d=new mu(l,f);else if(u.mode===u2.POINTS)d=new bu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&S2(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),x2(d,i),u.extensions&&b2(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&b2(r,c[0],i),c[0];let l=new bi;i.extensions&&b2(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new fp(Cn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new _p(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),x2(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new J;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new fl(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new mf(i,void 0,l);return x2(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,E2)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new cl:t.length>1?new bi:t.length===1?t[0]:new yi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),x2(o,i),i.extensions&&b2(n,o,i),i.matrix!==void 0){let e=new J;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new bi;n.name&&(i.name=r.createUniqueName(n.name)),x2(i,n),n.extensions&&b2(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ry(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof us||e instanceof fr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(g2[i.path]===g2.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),g2[i.path]){case g2.weights:c=lf;break;case g2.rotation:c=df;break;case g2.translation:case g2.scale:c=pf;break;default:c=n.itemSize===1?lf:pf}let u=r.interpolation===void 0?ht:_2[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+g2[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=T2(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof df?l2:s2)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function t4(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=h2[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return q.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${q.workingColorSpace}" not supported.`),x2(e,t),function(e,t,n){let r=t.attributes,i=new _a;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=T2(d2[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=T2(d2[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new _o;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var n4=[{key:`car`,url:`assets/models/vanta_r9.glb`,tvUrl:`assets/models/vanta_r9_tv.glb`,weight:2.1,tvWeight:1},{key:`track`,url:`assets/models/track.glb`,weight:10.2},{key:`gantry`,url:`assets/models/start_gantry.glb`,weight:.2},{key:`city`,url:`assets/models/city_0.glb`,tvUrl:`assets/models/city_0_tv.glb`,weight:22.6,tvWeight:9.7},{key:`trafficSedan`,url:`assets/models/traffic_sedan.glb`,tvUrl:`assets/models/traffic_sedan_tv.glb`,weight:.35,tvWeight:.15},{key:`trafficTaxi`,url:`assets/models/traffic_taxi.glb`,tvUrl:`assets/models/traffic_taxi_tv.glb`,weight:.38,tvWeight:.16}];async function r4(e,t){let n=await fetch(e);if(!n.ok)throw Error(`Failed to load ${e}: HTTP ${n.status}`);let r=Number(n.headers.get(`content-length`))||0;if(!n.body){let e=await n.arrayBuffer();return t(e.byteLength,e.byteLength),e}let i=n.body.getReader(),a=[],o=0;for(;;){let{done:e,value:n}=await i.read();if(e)break;a.push(n),o+=n.length,t(o,r||o)}let s=new Uint8Array(o),c=0;for(let e of a)s.set(e,c),c+=e.length;return s.buffer}async function i4(e,t={}){let n=new ay,r=!!t.tv,i=n4.map(e=>({key:e.key,url:r&&e.tvUrl?e.tvUrl:e.url,weight:r&&e.tvWeight?e.tvWeight:e.weight})),a=new Map(i.map(e=>[e.key,0])),o=new Map(i.map(e=>[e.key,e.weight*1024*1024])),s=0,c=()=>{let t=0,n=0;for(let e of i){let r=o.get(e.key);t+=Math.min(a.get(e.key)||0,r)*(s===0?.85:1),n+=r,s===1&&(t+=r*.15)}e==null||e(Math.min(.97,t/n),s===0?r?`STREAMING TV-OPTIMIZED HALCYON CITY ASSETS`:`STREAMING HALCYON CITY ASSETS`:`COMPILING SHADERS & LIGHTING`)},l=i.map(async e=>{let t=await r4(e.url,(t,n)=>{n&&n>0&&o.set(e.key,Math.max(n,1024)),a.set(e.key,t),c()});a.set(e.key,o.get(e.key)),c();let r=await n.parseAsync(t,``);return[e.key,r]});c();let u=await Promise.all(l);s=1,c();let d={};for(let[e,t]of u)d[e]=t;return d}async function a4(e){let t=await fetch(e);if(!t.ok)throw Error(`Failed to load ${e}`);return t.json()}var o4=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,s4=`
  precision highp float;
  varying vec3 vDir;
  uniform float uTime;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 top = vec3(0.004, 0.008, 0.028);
    vec3 mid = vec3(0.012, 0.024, 0.070);
    vec3 horizon = vec3(0.060, 0.075, 0.150);
    vec3 col = mix(horizon, mid, smoothstep(0.0, 0.22, h));
    col = mix(col, top, smoothstep(0.18, 0.75, h));
    // below horizon fades into city darkness
    col = mix(vec3(0.010, 0.012, 0.022), col, smoothstep(-0.18, 0.02, h));
    // city light domes on the horizon
    float ang = atan(d.x, d.z);
    float domeWarm = exp(-pow((ang - 0.9) * 2.2, 2.0));
    float domeCyan = exp(-pow((ang + 1.5) * 2.4, 2.0));
    float domePink = exp(-pow((ang + 0.3) * 3.2, 2.0));
    float band = exp(-abs(h) * 14.0);
    col += vec3(0.95, 0.34, 0.12) * domeWarm * band * 0.30;
    col += vec3(0.10, 0.55, 0.95) * domeCyan * band * 0.28;
    col += vec3(0.75, 0.14, 0.48) * domePink * band * 0.18;
    // clouds: soft horizontal bands of dim blue
    float cloud = sin(d.x * 5.0 + ang * 2.0 + uTime * 0.012) * 0.5 + 0.5;
    cloud *= smoothstep(0.03, 0.2, h) * (1.0 - smoothstep(0.25, 0.6, h));
    col += vec3(0.022, 0.032, 0.065) * cloud * 0.8;
    // stars
    if (h > 0.08) {
      vec2 sp = vec2(atan(d.x, d.z) * 58.0, asin(clamp(d.y, -1.0, 1.0)) * 92.0);
      vec2 cell = floor(sp);
      vec2 f = fract(sp) - 0.5;
      float rnd = hash(cell);
      if (rnd > 0.988) {
        float twinkle = 0.65 + 0.35 * sin(uTime * (1.5 + rnd * 3.0) + rnd * 40.0);
        float s = smoothstep(0.24, 0.0, length(f + (vec2(hash(cell + 1.3), hash(cell + 4.7)) - 0.5) * 0.5));
        col += vec3(0.72, 0.82, 1.0) * s * twinkle * smoothstep(0.08, 0.32, h) * 1.1;
      }
    }
    gl_FragColor = vec4(col, 1.0);
  }
`,c4=class{constructor(e,t,n,r){this.renderer=e,this.scene=t,this.track=r,this.models=n,this.gantryLights=[],this.gantryStrips=[],this.lightsOn=0,t.background=new Y(263693),t.fog=new ta(527646,.00135),this._buildSky(),this._buildEnvMap(),this._buildLights(),this._insertModels(n)}_buildSky(){this.skyRoot=new bi,this.skyRoot.name=`SkyRoot`,this.scene.add(this.skyRoot);let e=new fd({vertexShader:o4,fragmentShader:s4,side:1,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0}}});this.skyMat=e;let t=new Cc(new id(3e3,40,24),e);t.frustumCulled=!1,t.renderOrder=-10,this.skyRoot.add(t);let n=new Ts(new ds({map:fv(256,(e,t)=>{e.clearRect(0,0,t,t);let n=e.createRadialGradient(t*.5,t*.5,t*.12,t*.5,t*.5,t*.5);n.addColorStop(0,`rgba(190,215,255,0.55)`),n.addColorStop(.35,`rgba(120,160,255,0.16)`),n.addColorStop(1,`rgba(80,120,255,0)`),e.fillStyle=n,e.fillRect(0,0,t,t);let r=e.createRadialGradient(t*.44,t*.44,t*.02,t*.5,t*.5,t*.17);r.addColorStop(0,`rgba(245,248,255,1)`),r.addColorStop(.7,`rgba(206,220,248,0.95)`),r.addColorStop(1,`rgba(170,190,240,0.0)`),e.fillStyle=r,e.beginPath(),e.arc(t*.5,t*.5,t*.17,0,Math.PI*2),e.fill()}),transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,blending:2,opacity:.9}));n.scale.set(420,420,1),this.moonDir=new G(-.42,.36,-.83).normalize(),n.position.copy(this.moonDir).multiplyScalar(1800),n.renderOrder=-9,this.skyRoot.add(n),this.moon=n}_buildEnvMap(){var e;let t=new hh(this.renderer);(e=t.compileCubemapShader)==null||e.call(t);let n=function(){let e=new na,t=new id(60,24,16),n=new fd({side:1,vertexShader:o4,fragmentShader:`
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(vec3(0.07, 0.085, 0.16), vec3(0.012, 0.024, 0.06), smoothstep(-0.1, 0.5, h));
        col = mix(col, vec3(0.004, 0.006, 0.018), smoothstep(0.35, 0.9, h));
        gl_FragColor = vec4(col, 1.0);
      }`});e.add(new Cc(t,n));let r=(t,n,r,i,a,o,s,c,l=0,u=0,d=0)=>{let f=new Cc(new rd(i,a),new ac({color:new Y().setRGB(o,s,c),side:2}));return f.position.set(t,n,r),f.rotation.set(l,u,d),e.add(f),f};r(0,16,2,18,2.2,6.5,7.4,8.6,Math.PI/2,0,0),r(-3,12,-8,14,.9,5,6,7.2,Math.PI/2,0,.1),r(-18,4,-6,1.6,9,.12,2.8,4.2,0,Math.PI/2,0),r(-18,4,6,1,7,.1,1.6,3.4,0,Math.PI/2,0),r(18,4.5,-5,1.8,9,5.2,1.8,.3,0,-Math.PI/2,0),r(18,5,7,1.2,6,4.4,.55,1.8,0,-Math.PI/2,0),r(-5,5,-20,7,1.2,4.5,.35,1.5,0,0,0),r(5,7,-20,5,.9,5.2,3.2,.5,0,0,0),r(2,3.5,20,6,1.4,.1,1.2,3.4,0,Math.PI,0);for(let e=0;e<56;e++){let t=e/56*Math.PI*2+.13,n=34+e%5*1.8,i=1.5+e*37%11*.55,a=[[5.5,3,.8],[.5,2.4,4.4],[4.4,.6,2.2],[5.2,5.4,5.8]],o=a[e%a.length];r(Math.cos(t)*n,i,Math.sin(t)*n,.6+e%3*.3,.35,o[0]*.45,o[1]*.45,o[2]*.45,0,-t+Math.PI/2,0)}return e}(),r=t.fromScene(n,.035,.1,120);this.envRT=r,this.scene.environment=r.texture,this.scene.environmentIntensity=.85,t.dispose()}_buildLights(){let e=new ep(4943022,2299665,1.05);this.scene.add(e);let t=new yp(0xa8c2ff,1.25);t.position.set(-280,320,160),this.scene.add(t);let n=new yp(0xff8a52,.38);n.position.set(260,90,-220),this.scene.add(n);let r=new yp(3787263,.3);r.position.set(180,60,260),this.scene.add(r)}_insertModels(e){let{scene:t,track:n}=this,r=e.city.scene;r.name=`HalcyonCity`,r.traverse(e=>{if(!e.isMesh)return;e.frustumCulled=!0;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e&&(e.name.startsWith(`Bld_`)?(e.envMapIntensity=.5,e.emissiveIntensity!==void 0&&(e.emissiveIntensity*=.62)):e.name.startsWith(`Emit_`)?(e.emissiveIntensity=(e.emissiveIntensity||1)*(e.name===`Emit_Warm`?.3:.68),e.envMapIntensity=.35,e.toneMapped=!0):e.name.startsWith(`Billboard_`)?(e.emissiveIntensity=1.05,e.envMapIntensity=.2):e.envMapIntensity=.35,e.needsUpdate=!0)}),t.add(r);let i=e.track.scene;i.name=`HalcyonLoop`,i.traverse(e=>{if(!e.isMesh)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e&&(e.envMapIntensity=.85,e.name===`Track_Road`?(e.roughness=1,e.metalness=.06,e.envMapIntensity=1.2,e.normalScale&&e.normalScale.set(1,1)):e.name===`Track_Sidewalk`?e.envMapIntensity=.65:(e.name.startsWith(`Track_Emit`)||e.name===`Track_Lamp`)&&(e.emissiveIntensity=(e.emissiveIntensity||1)*.72),e.needsUpdate=!0)}),t.add(i);let a=e.gantry.scene;a.name=`StartGantry`,a.traverse(e=>{if(!e.isMesh)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e&&(e.envMapIntensity=.7,e.name.startsWith(`Start_Light_`)?(e.emissiveIntensity=.04,e.userData.baseColor=e.emissive.clone(),this.gantryLights.push(e)):e.name===`Track_Emit_Cyan`||e.name===`Track_Emit_Amber`?e.emissiveIntensity=2.4:(e.name===`Track_GantryWhite`||e.name===`Track_GantryPink`)&&(e.emissiveIntensity=2.2),e.needsUpdate=!0)}),t.add(a),this.gantry=a}setStartLights(e,t=0){for(let n=0;n<this.gantryLights.length;n++){let r=this.gantryLights[n];t>0?(r.emissive.setRGB(.05,1,.35),r.emissiveIntensity=Math.floor(t*8)%2==0?9:.04):(r.emissive.copy(r.userData.baseColor||r.emissive),r.emissive.setRGB(1,.04,.08),r.emissiveIntensity=n<e?9.5:.04)}this.lightsOn=e}update(e,t,n){this.skyMat&&(this.skyMat.uniforms.uTime.value=n),this.skyRoot&&t&&this.skyRoot.position.set(t.position.x,0,t.position.z)}},l4=null,u4=null,d4=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,f4=`
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uPower;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  void main() {
    float along = clamp(vUv.y, 0.0, 1.0);
    float pulse = 0.78 + 0.22 * sin(along * 26.0 - uTime * 52.0);
    float core = pow(1.0 - along, 1.6) * pulse;
    float streaks = 0.72 + 0.28 * sin(vUv.x * 31.4 + uTime * 37.0 + along * 9.0);
    float alpha = smoothstep(0.0, 0.08, along) * (1.0 - smoothstep(0.55, 1.0, along));
    vec3 col = mix(uColorA, uColorB, pow(1.0 - along, 2.2));
    gl_FragColor = vec4(col * core * streaks * uPower * 2.2, alpha * uPower);
  }
`,p4=class{constructor(e,t={}){this.kind=t.kind||`hyper`,this.isPlayer=!!t.player,this.paint=t.paint||null,this.root=new bi,this.root.name=t.name||`CarVisual`,this.body=new bi,this.root.add(this.body),this.wheels={},this._spinF=0,this._spinR=0,this._roll=0,this._pitch=0,this._time=Math.random()*10;let n=(l4||(l4=fv(128,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,t*.08,t/2,t/2,t/2);n.addColorStop(0,`rgba(0,0,0,0.82)`),n.addColorStop(.55,`rgba(0,0,0,0.48)`),n.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)}),u4=fv(256,(e,t)=>{let n=e.createRadialGradient(t/2,t*.42,2,t/2,t*.46,t*.52);n.addColorStop(0,`rgba(210,228,255,0.95)`),n.addColorStop(.25,`rgba(170,205,255,0.55)`),n.addColorStop(.62,`rgba(90,130,220,0.18)`),n.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=n,e.fillRect(0,0,t,t);for(let n of[t*.38,t*.62]){let r=e.createRadialGradient(n,t*.26,1,n,t*.26,t*.16);r.addColorStop(0,`rgba(255,255,255,0.75)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,t)}})),{blob:l4,pool:u4}),r=e.clone(!0);r.updateMatrixWorld(!0);let i=null;r.traverse(e=>{!i&&e.children&&e.children.some(e=>/^Wheel_(FL|FR|RL|RR)$/.test(e.name))&&(i=e)});let a=[];r.traverse(e=>{let t=/^Wheel_(FL|FR|RL|RR)$/.exec(e.name);t&&a.push([t[1],e])});for(let[e,t]of a){let n=new G,r=new wn,i=new G;t.matrixWorld.decompose(n,r,i),t.removeFromParent(),t.position.copy(n),t.quaternion.copy(r),t.scale.copy(i),t.rotation.order=`YXZ`,this.root.add(t),this.wheels[e]=t}let o=i||r;for(let e of[...o.children])this.body.add(e);this.mats={};let s=new Map;this.root.traverse(e=>{if(!e.isMesh)return;e.frustumCulled=!0;let t=e=>{if(!e)return e;if(!s.has(e.uuid)){let t=e.clone();t.envMapIntensity=t.name===`Glass_Tinted`?2:t.name.startsWith(`Paint`)||t.name===`Traffic_Paint`?1.35:1.05,s.set(e.uuid,t),this.mats[t.name]||(this.mats[t.name]=t)}return s.get(e.uuid)};e.material=Array.isArray(e.material)?e.material.map(t):t(e.material)});let c={Light_Head:4.2,Light_DRL:3.2,Light_Tail:3.4,Light_Tail_Soft:1.2,Traffic_LightHead:2.8,Traffic_LightTail:1.8,Traffic_TaxiSign:2.2,Exhaust_Glow:.8};for(let e in c)this.mats[e]&&(this.mats[e].emissiveIntensity=c[e]);this.paintMat=this.mats.Paint_Primary||this.mats.Traffic_Paint||null,this.tailMats=[];for(let e of[`Light_Tail`,`Light_Tail_Soft`,`Traffic_LightTail`])if(this.mats[e]){let t=this.mats[e];this.tailMats.push({mat:t,idle:t.emissiveIntensity||1})}this.headMats=[`Light_Head`,`Light_DRL`,`Traffic_LightHead`].map(e=>this.mats[e]).filter(Boolean),this.paintMat&&this.paint&&this.setPaint(this.paint);let l=this.kind===`hyper`,u=new Cc(new rd(1,1),new ac({map:n.blob,color:0,transparent:!0,opacity:l?.72:.62,depthWrite:!1,toneMapped:!1}));u.rotation.x=-Math.PI/2,u.position.y=.03,u.scale.set(l?3.5:2.9,l?6.4:5.4,1),u.renderOrder=1,this.root.add(u);let d=new Cc(new rd(1,1),new ac({map:n.pool,color:0xa8c6ff,transparent:!0,opacity:.2,blending:2,depthWrite:!1,toneMapped:!1}));if(d.rotation.x=Math.PI/2,d.position.set(0,.045,l?7.9:7.2),d.scale.set(l?6:5.2,l?16:13.5,1),d.renderOrder=2,d.visible=!this.isPlayer,this.pool=d,this.root.add(d),this.flames=[],l){let e=new nd(.095,1.25,10,1,!0);e.rotateX(-Math.PI/2),e.translate(0,0,-.605);for(let t of[-.125,.125]){let n=new Cc(e,new fd({vertexShader:d4,fragmentShader:f4,uniforms:{uTime:{value:0},uPower:{value:1},uColorA:{value:new Y(.16,.45,1)},uColorB:{value:new Y(.85,.95,1)}},transparent:!0,depthWrite:!1,blending:2,side:2}));n.position.set(t,.555,-2.42),n.visible=!1,n.frustumCulled=!1,this.body.add(n),this.flames.push(n)}}if(this.spots=[],this.isPlayer)for(let e of[-.55,.55]){let t=new mp(0xd9e8ff,460,95,.56,.72,1.35);t.position.set(e,.62,2.05),t.target.position.set(e*.45,-.35,26),this.root.add(t),this.root.add(t.target),this.spots.push(t)}}setHeadlights(e){this._headlightsOn=!!e;for(let t of this.spots)t.visible=!!e}setPaint(e){this.paint=e;let t=this.paintMat;t&&(t.color.set(e.color),t.metalness=e.metallic??.62,t.roughness=e.roughness??.24,t.clearcoat!==void 0&&(t.clearcoat=1,t.clearcoatRoughness=.035),t.envMapIntensity=1.35,t.needsUpdate=!0)}_setBrake(e){if(this._brakeOn!==e){this._brakeOn=e;for(let t of this.tailMats)t.mat.emissiveIntensity=e?t.idle*2.25+1.5:t.idle}}update(e,t){this._time+=e,this.root.position.set(t.x,0,t.z),this.root.rotation.y=t.yaw;let n=t.speed||0,r=t.latAccel||0,i=t.longAccel||0,a=Q(r*.0065,-.075,.075),o=Q(-i*.0045,-.03,.042);this._roll=uv(this._roll,a,7,e),this._pitch=uv(this._pitch,o,8,e),this.body.rotation.z=this._roll,this.body.rotation.x=this._pitch,this.body.position.y=.014+Q(n*6e-5,0,.008)*Math.sin(this._time*14+.6);let s=this.kind===`hyper`,c=s?.355:.34,l=s?.375:.34;t.spinF===void 0?this._spinF+=n/c*e:this._spinF=t.spinF,t.spinR===void 0?this._spinR+=n/l*e*(1+(t.wheelspin||0)*1.6+(t.handbrake?.4:0)):this._spinR=t.spinR;let u=t.steer||0;for(let e of[`FL`,`FR`,`RL`,`RR`]){let t=this.wheels[e];t&&(e[0]===`F`&&(t.rotation.y=u),t.rotation.x=e[1]===`F`?this._spinF:this._spinR)}if(this._setBrake(!!t.braking),this.flames.length){let n=!!t.nitro,r=+!!n;this._flamePower=uv(this._flamePower??0,r,n?14:10,e);for(let e of this.flames)if(e.visible=this._flamePower>.02,e.visible){let t=.88+.12*Math.sin(this._time*61+e.position.x*30);e.scale.set(.85+this._flamePower*.25,.9+this._flamePower*.55*t,1),e.material.uniforms.uTime.value=this._time,e.material.uniforms.uPower.value=this._flamePower}this.mats.Exhaust_Glow&&(this.mats.Exhaust_Glow.emissiveIntensity=.8+(this._flamePower||0)*5.5)}this.pool&&this.pool.visible&&(this.pool.material.opacity=.2+Math.sin(this._time*2.1)*.012)}rearContact(e,t){let n=this.wheels.RL,r=this.wheels.RR;n&&r&&(n.getWorldPosition(e),r.getWorldPosition(t),e.y=.06,t.y=.06)}},m4=`
  attribute float aSize;
  attribute float aAlpha;
  attribute float aSeed;
  varying float vAlpha;
  varying float vSeed;
  uniform float uScale;
  void main() {
    vAlpha = aAlpha; vSeed = aSeed;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uScale / max(-mv.z, 0.5);
    gl_Position = projectionMatrix * mv;
  }
`,h4=`
  precision highp float;
  varying float vAlpha;
  varying float vSeed;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float r = length(uv);
    if (r > 0.5) discard;
    float n = noise(uv * 5.0 + vSeed * 17.0) * 0.6 + noise(uv * 11.0 - vSeed * 9.0) * 0.4;
    float soft = smoothstep(0.5, 0.08, r + (n - 0.5) * 0.22);
    vec3 col = mix(vec3(0.62, 0.68, 0.80), vec3(0.95, 0.97, 1.0), n);
    float a = soft * vAlpha * (0.5 + 0.5 * n);
    gl_FragColor = vec4(col, a);
  }
`,g4=`
  attribute float aSize;
  attribute float aAlpha;
  varying float vAlpha;
  uniform float uScale;
  void main() {
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = max(1.2, aSize * uScale / max(-mv.z, 0.5));
    gl_Position = projectionMatrix * mv;
  }
`,_4=`
  precision highp float;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    vec3 col = mix(vec3(1.0, 0.32, 0.04), vec3(1.0, 0.92, 0.65), pow(core, 2.0));
    gl_FragColor = vec4(col * (1.6 + core * 2.6), pow(core, 1.4) * vAlpha);
  }
`,v4=class{constructor(e,t,n,r,i,a){this.max=t,this.pos=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.seed=new Float32Array(t);let o=new es;o.setAttribute(`position`,new lo(this.pos,3).setUsage(nn)),o.setAttribute(`aSize`,new lo(this.size,1).setUsage(nn)),o.setAttribute(`aAlpha`,new lo(this.alpha,1).setUsage(nn)),r.includes(`vSeed`)&&o.setAttribute(`aSeed`,new lo(this.seed,1).setUsage(nn)),o.boundingSphere=new _o(new G,1e6),this.mat=new fd({vertexShader:n,fragmentShader:r,uniforms:{uScale:{value:800},...a||{}},transparent:!0,depthWrite:!1,depthTest:!0,blending:i}),this.points=new bu(o,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=6,e.add(this.points),this.items=[],this.cursor=0;for(let e=0;e<t;e++)this.items.push({alive:!1})}scaleUniform(e,t){this.mat.uniforms.uScale.value=e/(2*Math.tan(t*Math.PI/180/2))}},y4=class{constructor(e,t){this.scene=e,this.camera=t,this.time=0,this.smoke=new v4(e,320,m4,h4,1),this.sparks=new v4(e,220,g4,_4,2),this._initSkids(),this._initRain(),this._tmpA=new G,this._tmpB=new G}spawnSmoke(e,t,n,r,i,a,o={}){let s=this.smoke,c=s.items[s.cursor];s.cursor=(s.cursor+1)%s.max,c.alive=!0,c.x=e+(Math.random()-.5)*.5,c.y=t+Math.random()*.1,c.z=n+(Math.random()-.5)*.5,c.vx=r+(Math.random()-.5)*1.2,c.vy=i+.35+Math.random()*.5,c.vz=a+(Math.random()-.5)*1.2,c.life=0,c.maxLife=.8+Math.random()*.9+(o.lifeBonus||0),c.size0=o.size0||.55,c.size1=o.size1||3.6,c.alpha=o.alpha||.34,c.seed=Math.random()*10}spawnSparks(e,t,n,r,i,a,o=18){let s=this.sparks,c=Math.min(o,36);for(let o=0;o<c;o++){let o=s.items[s.cursor];s.cursor=(s.cursor+1)%s.max,o.alive=!0,o.x=e+(Math.random()-.5)*.6,o.y=t+Math.random()*.25,o.z=n+(Math.random()-.5)*.6;let c=Q(a,2,45),l=-i,u=Math.random()<.5?-1:1;o.vx=r*(.6+Math.random()*2.4)+l*u*(1+Math.random()*c*.28)+(Math.random()-.5)*2.5,o.vz=i*(.6+Math.random()*2.4)+r*u*(1+Math.random()*c*.28)+(Math.random()-.5)*2.5,o.vy=1.2+Math.random()*.75*c*.24,o.life=0,o.maxLife=.35+Math.random()*.6,o.size=.045+Math.random()*.075,o.alpha=1}}_initSkids(){this.skidMax=640,this.skidPos=new Float32Array(7680),this.skidCol=new Float32Array(10240);let e=new Uint16Array(3840);for(let t=0;t<640;t++){let n=t*4,r=t*6;e[r]=n,e[r+1]=n+1,e[r+2]=n+2,e[r+3]=n+1,e[r+4]=n+3,e[r+5]=n+2}let t=new es;t.setAttribute(`position`,new lo(this.skidPos,3).setUsage(nn)),t.setAttribute(`color`,new lo(this.skidCol,4).setUsage(nn)),t.setIndex(new lo(e,1)),t.setDrawRange(0,0),t.boundingSphere=new _o(new G,1e6);let n=new ac({vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.skidMesh=new Cc(t,n),this.skidMesh.frustumCulled=!1,this.skidMesh.renderOrder=1,this.scene.add(this.skidMesh),this.skidCursor=0,this.skidUsed=0,this.skidPrevL=null,this.skidPrevR=null,this.skidAccum=0}updateSkid(e,t,n,r=1){if(!n){this.skidPrevL=null,this.skidPrevR=null,this.skidAccum=0;return}let i=.026,a=e.x,o=e.z,s=t.x,c=t.z;if(!this.skidPrevL){this.skidPrevL=[a,o],this.skidPrevR=[s,c],this.skidAccum=0;return}let l=(a+s)*.5,u=(o+c)*.5,d=(this.skidPrevL[0]+this.skidPrevR[0])*.5,f=(this.skidPrevL[1]+this.skidPrevR[1])*.5,p=Math.hypot(l-d,u-f);if(p<.55)return;if(p>12){this.skidPrevL=[a,o],this.skidPrevR=[s,c];return}let m=this.skidCursor;this.skidCursor=(this.skidCursor+1)%this.skidMax,this.skidUsed=Math.min(this.skidMax,this.skidUsed+1);let h=this.skidPos,g=this.skidCol,_=m*4;h[_*3+0]=this.skidPrevL[0],h[_*3+1]=i,h[_*3+2]=this.skidPrevL[1],h[(_+1)*3+0]=this.skidPrevR[0],h[(_+1)*3+1]=i,h[(_+1)*3+2]=this.skidPrevR[1],h[(_+2)*3+0]=a,h[(_+2)*3+1]=i,h[(_+2)*3+2]=o,h[(_+3)*3+0]=s,h[(_+3)*3+1]=i,h[(_+3)*3+2]=c;let v=Q(.5*r+.18,.15,.72);for(let e=0;e<4;e++){let t=(_+e)*4;g[t]=.015,g[t+1]=.016,g[t+2]=.02,g[t+3]=v}let y=this.skidMesh.geometry;y.setDrawRange(0,this.skidUsed*6),y.attributes.position.needsUpdate=!0,y.attributes.color.needsUpdate=!0,this.skidPrevL=[a,o],this.skidPrevR=[s,c]}clearSkids(){this.skidCursor=0,this.skidUsed=0,this.skidPrevL=null,this.skidPrevR=null,this.skidMesh.geometry.setDrawRange(0,0)}_initRain(){this.rainMax=760,this.rainCount=620,this.rainPos=new Float32Array(4560),this.rainDrops=[];let e=pv(1337);for(let t=0;t<760;t++)this.rainDrops.push({x:(e()-.5)*46,y:e()*26,z:(e()-.5)*46,speed:26+e()*16,len:.5+e()*.8});let t=new es;t.setAttribute(`position`,new lo(this.rainPos,3).setUsage(nn)),t.boundingSphere=new _o(new G,1e6);let n=new tu({color:0x9cb8ff,transparent:!0,opacity:.24,depthWrite:!1,blending:2,toneMapped:!1});this.rain=new pu(t,n),this.rain.frustumCulled=!1,this.rain.renderOrder=7,this.scene.add(this.rain)}setRainEnabled(e,t=`high`){this.rain.visible=!!e,this.rainCount=e?t===`low`?260:t===`medium`?460:640:0}_updateRain(e){if(!this.rain.visible)return;let t=this.camera.position,n=this.rainPos,r=this.rainCount;for(let i=0;i<r;i++){let r=this.rainDrops[i];r.y-=r.speed*e,r.x+=-2.2*e,r.z+=1.4*e,r.y<0&&(r.y+=26,r.x=(Math.random()-.5)*46,r.z=(Math.random()-.5)*46),r.x<-23&&(r.x+=46),r.x>23&&(r.x-=46),r.z<-23&&(r.z+=46),r.z>23&&(r.z-=46);let a=t.x+r.x,o=r.y,s=t.z+r.z,c=r.len/r.speed;n[i*6+0]=a,n[i*6+1]=o,n[i*6+2]=s,n[i*6+3]=a- -2.2*c*2.2,n[i*6+4]=o+r.len,n[i*6+5]=s-1.4*c*2.2}this.rain.geometry.setDrawRange(0,r*2),this.rain.geometry.attributes.position.needsUpdate=!0}update(e,t,n){this.time+=e,this.smoke.scaleUniform(t,n),this.sparks.scaleUniform(t,n);{let t=this.smoke,n=t.pos,r=t.size,i=t.alpha,a=t.seed;for(let o=0;o<t.max;o++){let s=t.items[o];if(!s.alive){i[o]=0,r[o]=0;continue}s.life+=e;let c=s.life/s.maxLife;c>=1?(s.alive=!1,i[o]=0,r[o]=0):(s.vx*=Math.exp(-1.1*e),s.vz*=Math.exp(-1.1*e),s.vy*=Math.exp(-.5*e),s.x+=s.vx*e,s.y+=s.vy*e,s.z+=s.vz*e,n[o*3]=s.x,n[o*3+1]=s.y,n[o*3+2]=s.z,r[o]=s.size0+(s.size1-s.size0)*c**.65,i[o]=s.alpha*(c<.12?c/.12:1)*(1-c)**1.35,a[o]=s.seed)}let o=t.points.geometry;o.attributes.position.needsUpdate=!0,o.attributes.aSize.needsUpdate=!0,o.attributes.aAlpha.needsUpdate=!0,o.attributes.aSeed.needsUpdate=!0}{let t=this.sparks,n=t.pos,r=t.size,i=t.alpha;for(let a=0;a<t.max;a++){let o=t.items[a];if(!o.alive){i[a]=0,r[a]=0;continue}o.life+=e;let s=o.life/o.maxLife;if(s>=1){o.alive=!1,i[a]=0,r[a]=0;continue}o.vy-=15*e;let c=Math.exp(-.9*e);o.vx*=c,o.vz*=c,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.y<.03&&(o.y=.03,o.vy*=-.38,o.vx*=.7,o.vz*=.7),n[a*3]=o.x,n[a*3+1]=o.y,n[a*3+2]=o.z,r[a]=o.size*(1-.3*s),i[a]=(1-s)*(1-s)*o.alpha}let a=t.points.geometry;a.attributes.position.needsUpdate=!0,a.attributes.aSize.needsUpdate=!0,a.attributes.aAlpha.needsUpdate=!0}this._updateRain(e)}},b4={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},x4=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},S4=new _p(-1,1,1,-1,0,1),C4=new class extends es{constructor(){super(),this.setAttribute(`position`,new po([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new po([0,2,0,0,2,0],2))}},w4=class{constructor(e){this._mesh=new Cc(C4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,S4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},T4=class extends x4{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof fd?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ld.clone(e.uniforms),this.material=new fd({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new w4(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},E4=class extends x4{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},e3=class extends x4{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},t3=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new W);this._width=n.width,this._height=n.height,t=new hr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:A}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new T4(b4),this.copyPass.material.blending=0,this.timer=new em}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}E4!==void 0&&(r instanceof E4?n=!0:r instanceof e3&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},n3=class extends x4{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Y}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},r3={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Y(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},i3=class e extends x4{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new W(256,256):new W(e.x,e.y),this.clearColor=new Y(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hr(i,a,{type:A,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new hr(i,a,{type:A,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new hr(i,a,{type:A,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=r3;this.highPassUniforms=ld.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new fd({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ld.clone(b4.uniforms),this.blendMaterial=new fd({uniforms:this.copyUniforms,vertexShader:b4.vertexShader,fragmentShader:b4.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Y,this._oldClearAlpha=1,this._basic=new ac,this._fsQuad=new w4(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new W(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new fd({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new fd({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};i3.BlurDirectionX=new W(1,0),i3.BlurDirectionY=new W(0,1);var a3={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},o3=class extends x4{constructor(){super(),this.isOutputPass=!0,this.uniforms=ld.clone(a3.uniforms),this.material=new pd({name:a3.name,uniforms:this.uniforms,vertexShader:a3.vertexShader,fragmentShader:a3.fragmentShader}),this._fsQuad=new w4(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},q.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},s3={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeed:{value:0},uNitro:{value:0},uDrift:{value:0},uShake:{value:0},uVignette:{value:.55},uGrain:{value:.5},uCA:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform float uTime, uSpeed, uNitro, uDrift, uShake, uVignette, uGrain, uCA;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
    void main() {
      vec2 uv = vUv;
      vec2 centered = uv - 0.5;
      float radius = length(centered * vec2(1.08, 0.94));
      // radial zoom blur grows with speed and nitrous
      float blurAmt = (uSpeed * 0.013 + uNitro * 0.032) * smoothstep(0.08, 0.72, radius);
      vec3 col = vec3(0.0);
      float wsum = 0.0;
      const int SAMPLES = 7;
      for (int i = 0; i < SAMPLES; i++) {
        float t = float(i) / float(SAMPLES - 1);
        float w = 1.0 - 0.62 * t;
        vec2 p = uv - centered * blurAmt * t;
        col += texture2D(tDiffuse, p).rgb * w;
        wsum += w;
      }
      col /= wsum;
      // chromatic aberration at the edges
      float ca = uCA * (0.0011 + uSpeed * 0.0012 + uNitro * 0.0026 + abs(uShake) * 0.005);
      vec2 dir = centered / max(length(centered), 1e-4);
      vec2 off = dir * radius * ca;
      if (length(centered) > 0.05) {
        col.r = mix(col.r, texture2D(tDiffuse, uv + off).r, 0.72);
        col.b = mix(col.b, texture2D(tDiffuse, uv - off).b, 0.72);
      }
      // teal / orange night grade
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(luma), col, 1.055 + uNitro * 0.12 + uDrift * 0.04);
      col += vec3(-0.003, 0.002, 0.014) * (1.0 - smoothstep(0.0, 0.22, luma));
      col *= mix(vec3(1.0), vec3(1.045, 1.0, 0.94), smoothstep(0.35, 1.7, luma));
      // vignette (deepens with speed / nitro)
      float vig = smoothstep(0.92, 0.28, radius);
      col *= mix(1.0, vig, clamp(uVignette + uSpeed * 0.14 + uNitro * 0.22, 0.0, 1.0));
      // subtle horizontal anamorphic streak for nitrous
      if (uNitro > 0.01) {
        vec3 streak = vec3(0.0);
        for (int i = 1; i <= 4; i++) {
          float o = float(i) * 0.018;
          streak += texture2D(tDiffuse, uv + vec2(o, 0.0)).rgb + texture2D(tDiffuse, uv - vec2(o, 0.0)).rgb;
        }
        float sl = max(streak.r - 1.8, 0.0) + max(streak.b - 1.8, 0.0) * 0.55;
        col += vec3(0.35, 0.62, 1.0) * sl * 0.038 * uNitro * smoothstep(0.78, 0.1, length(centered));
      }
      // film grain
      float n = hash(uv * vec2(1920.0, 1080.0) + fract(uTime * 13.37) * vec2(41.0, 17.0));
      col += (n - 0.5) * (0.018 + uGrain * 0.022);
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `},c3=class{constructor(e,t,n,r={}){this.renderer=e,this.scene=t,this.camera=n;let i=e.getSize(new W);this.composer=new t3(e),this.renderPass=new n3(t,n),this.composer.addPass(this.renderPass),this.bloomPass=new i3(new W(i.x,i.y),.62,.72,.82),this.composer.addPass(this.bloomPass),this.finishPass=new T4(s3),this.composer.addPass(this.finishPass),this.outputPass=new o3,this.composer.addPass(this.outputPass),this.enabled=!0,this.quality=`high`}setQuality(e){this.quality=e,e===`low`?(this.bloomPass.enabled=!1,this.finishPass.uniforms.uGrain.value=.2):e===`medium`?(this.bloomPass.enabled=!0,this.bloomPass.strength=.15,this.bloomPass.radius=.3,this.bloomPass.threshold=1.3,this.finishPass.uniforms.uGrain.value=.35):(this.bloomPass.enabled=!0,this.bloomPass.strength=.2,this.bloomPass.radius=.34,this.bloomPass.threshold=1.25,this.finishPass.uniforms.uGrain.value=.5)}setTvQuality(e){this.quality=e,this.tvQuality=e,e===`low`?this.enabled=!1:(this.enabled=!0,e===`medium`?(this.bloomPass.enabled=!1,this.finishPass.uniforms.uGrain.value=.3):(this.bloomPass.enabled=!0,this.bloomPass.strength=.17,this.bloomPass.radius=.3,this.bloomPass.threshold=1.3,this.finishPass.uniforms.uGrain.value=.38))}setSize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.bloomPass.resolution.set(e*n*.5,t*n*.5)}update(e,t={}){let n=this.finishPass.uniforms;n.uTime.value+=e,n.uSpeed.value=t.speed??0,n.uNitro.value=t.nitro??0,n.uDrift.value=t.drift??0,n.uShake.value=t.shake??0,n.uVignette.value=t.vignette??.55,n.uCA.value=t.ca??1}render(e){this.enabled?this.composer.render(e):this.renderer.render(this.scene,this.camera)}},l3=class{constructor(e){this.settings=e,this.ctx=null,this.ready=!1,this.musicBuffer=null,this.musicSource=null,this.musicStarted=!1,this.musicMode=`menu`,this.paused=!1,this.silent=!1,this._lastShift=0,this._noiseBuffer=null}unlock(){this.ctx||this._init(),this.ctx&&this.ctx.state===`suspended`&&this.ctx.resume(),this.ready&&this._startMusic()}_init(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e}catch{return}let t=this.ctx;this.master=t.createGain(),this.compressor=t.createDynamicsCompressor(),this.compressor.threshold.value=-16,this.compressor.knee.value=18,this.compressor.ratio.value=5,this.compressor.attack.value=.006,this.compressor.release.value=.22,this.master.connect(this.compressor).connect(t.destination),this.musicGain=t.createGain(),this.musicGain.connect(this.master),this.engineBus=t.createGain(),this.engineBus.connect(this.master),this.sfxBus=t.createGain(),this.sfxBus.connect(this.master),this.uiBus=t.createGain(),this.uiBus.connect(this.master);let n=t.sampleRate,r=t.createBuffer(1,n*2,n),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;this._noiseBuffer=r,this._buildEngine(),this._buildAmbience(),this.ready=!0,this.setVolumes(this.settings),this._loadMusic()}_noiseSource(){let e=this.ctx.createBufferSource();return e.buffer=this._noiseBuffer,e.loop=!0,e.start(),e}_gain(e=0){let t=this.ctx.createGain();return t.gain.value=e,t}_biquad(e,t,n=.8){let r=this.ctx.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r}_buildEngine(){let e=this.ctx;this.enginePre=this._gain(.6),this.engineShaper=e.createWaveShaper();let t=new Float32Array(1024);for(let e=0;e<1024;e++){let n=e/1023*2-1;t[e]=Math.tanh(n*2.6)*.82}this.engineShaper.curve=t,this.engineShaper.oversample=`2x`,this.engineFilter=this._biquad(`lowpass`,900,1.1),this.engineOut=this._gain(0),this.enginePre.connect(this.engineShaper).connect(this.engineFilter).connect(this.engineOut).connect(this.engineBus);let n=(t,n,r,i=0)=>{let a=e.createOscillator();a.type=t,a.frequency.value=60,a.detune.value=i;let o=this._gain(r);return a.connect(o).connect(this.enginePre),a.start(),{osc:a,mult:n}};this.engOsc=[n(`sawtooth`,1,.42),n(`sawtooth`,2.01,.2,6),n(`square`,.5,.3),n(`sawtooth`,3.02,.07,-5),n(`triangle`,.25,.24)],this.intakeFilter=this._biquad(`bandpass`,1100,.8),this.intakeGain=this._gain(0),this._noiseSource().connect(this.intakeFilter).connect(this.intakeGain).connect(this.engineBus),this.turboOsc=e.createOscillator(),this.turboOsc.type=`sine`,this.turboOsc.frequency.value=2200,this.turboGain=this._gain(0),this.turboOsc.connect(this.turboGain).connect(this.engineBus),this.turboOsc.start()}_buildAmbience(){this.tireFilter=this._biquad(`bandpass`,1500,3.6),this.tireGain=this._gain(0),this._noiseSource().connect(this.tireFilter).connect(this.tireGain).connect(this.sfxBus),this.windFilter=this._biquad(`lowpass`,620,.6),this.windGain=this._gain(0),this._noiseSource().connect(this.windFilter).connect(this.windGain).connect(this.sfxBus),this.nitroFilter=this._biquad(`bandpass`,680,.9),this.nitroGain=this._gain(0),this._noiseSource().connect(this.nitroFilter).connect(this.nitroGain).connect(this.sfxBus)}async _loadMusic(){try{let e=await fetch(`audio/race_theme.mp3`);if(!e.ok)throw Error(`no soundtrack`);let t=await e.arrayBuffer(),n=await this.ctx.decodeAudioData(t);this.musicBuffer=n,this.ready&&this._startMusic()}catch(e){console.warn(`[audio] soundtrack unavailable, engine synth only:`,e.message)}}_startMusic(){if(!this.ready||!this.musicBuffer||this.musicStarted)return;let e=this.ctx.createBufferSource();e.buffer=this.musicBuffer,e.loop=!0;let t=this._biquad(`lowpass`,18e3,.5);e.connect(t).connect(this.musicGain),e.start(),this.musicSource=e,this.musicStarted=!0,this._applyMusicMode()}_applyMusicMode(){if(!this.ready)return;let e=this.settings,t=e.master*e.music*.58,n=this.musicMode===`menu`?.72:this.musicMode===`pause`?.35:this.musicMode===`results`?.8:1;this.musicGain.gain.setTargetAtTime(t*n,this.ctx.currentTime,.25)}setMusicMode(e){this.musicMode=e,this._applyMusicMode()}setVolumes(e){if(this.settings=e,!this.ready)return;let t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.silent?0:e.master,t,.05),this.engineBus.gain.setTargetAtTime(e.engine*.95,t,.05),this.sfxBus.gain.setTargetAtTime(e.sfx*.95,t,.05),this.uiBus.gain.setTargetAtTime(e.master*.8,t,.05),this._applyMusicMode()}setPaused(e){this.paused=e,e&&this._rampEngine(0,0,0)}_rampEngine(e,t,n){if(!this.ready)return;let r=this.ctx.currentTime,i=+!this.paused;this.engineOut.gain.setTargetAtTime(e*i,r,.05),this.tireGain.gain.setTargetAtTime(t*i,r,.04),this.nitroGain.gain.setTargetAtTime(n*i,r,.08)}updateEngine(e){if(!this.ready)return;let t=this.ctx.currentTime,n=e.active&&!this.paused,r=Q(e.rpm||900,900,8800),i=Q(e.throttle||0,0,1),a=e.speedKph||0,o=Q(e.drift||0,0,1),s=Q(e.wheelspin||0,0,1),c=e.nitro&&n?1:0,l=22+r/60*1.95;for(let e of this.engOsc)e.osc.frequency.setTargetAtTime(l*e.mult,t,.025);this.engineFilter.frequency.setTargetAtTime(380+i*2300+r*.45+c*1300,t,.04),this.enginePre.gain.setTargetAtTime(.45+i*.75+r/8800*.35,t,.05);let u=.72+.28*Math.sin(Q((r-900)/7900,0,1)*Math.PI),d=n?(.075+i*.085+r/9e3*.035)*u:0;this.intakeGain.gain.setTargetAtTime(n?i*(.035+r/9e3*.05):0,t,.05),this.intakeFilter.frequency.setTargetAtTime(800+r*.18+i*500,t,.05),this.turboOsc.frequency.setTargetAtTime(1300+r*.42+i*800,t,.06),this.turboGain.gain.setTargetAtTime(n?i*(.004+r/9e3*.009):0,t,.06);let f=Q(o*.55+s*.35+(e.handbrake&&a>25?.3:0),0,.75),p=n?f*Q(a/45,0,1)*.12:0;this.tireFilter.frequency.setTargetAtTime(1350+o*500+a*.9,t,.05),this.tireGain.gain.setTargetAtTime(p,t,.04);let m=n?Q(a/340,0,1)**1.35*.13:0;this.windGain.gain.setTargetAtTime(m,t,.12),this.windFilter.frequency.setTargetAtTime(420+a*2.4,t,.12),this.nitroGain.gain.setTargetAtTime(n&&c?.105:0,t,c?.04:.14),this.nitroFilter.frequency.setTargetAtTime(480+a*2.2,t,.1),this.engineOut.gain.setTargetAtTime(d,t,.045)}playTone(e,t=.12,n=`sine`,r=.14,i=null,a=null){if(!this.ready)return;let o=this.ctx,s=o.currentTime,c=o.createOscillator(),l=o.createGain();c.type=n,c.frequency.setValueAtTime(e,s),i&&c.frequency.exponentialRampToValueAtTime(Math.max(30,i),s+t),l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(r,s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+t),c.connect(l).connect(a||this.uiBus),c.start(s),c.stop(s+t+.03)}playNoise(e=.3,t=900,n=.9,r=.2,i=null,a=`bandpass`,o=null){if(!this.ready)return;let s=this.ctx,c=s.currentTime,l=s.createBufferSource();l.buffer=this._noiseBuffer;let u=this._biquad(a,t,n),d=s.createGain();i&&u.frequency.exponentialRampToValueAtTime(Math.max(40,i),c+e),d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(r,c+.015),d.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(u).connect(d).connect(o||this.sfxBus),l.start(c,Math.random()),l.stop(c+e+.05)}click(){this.playTone(760,.06,`triangle`,.08,520)}hover(){this.playTone(1180,.035,`sine`,.03)}countdown(e=!1){e?(this.playTone(940,.55,`square`,.12,1240),this.playTone(470,.55,`sine`,.1)):this.playTone(440,.18,`square`,.11)}shift(){this.ready&&this.playNoise(.09,1800,1.2,.06,600)}impact(e=1){if(!this.ready)return;let t=Q(e,.2,1.6);this.playNoise(.28+t*.15,210,.7,.38*t,65,`lowpass`),this.playTone(72,.28,`sine`,.32*t,38,this.sfxBus),this.playNoise(.12,2600,1.5,.14*t,900)}nearMiss(){this.ready&&this.playNoise(.36,400,1.4,.16,2400,`bandpass`,this.sfxBus)}lap(){this.playTone(660,.14,`triangle`,.11),setTimeout(()=>this.playTone(990,.24,`triangle`,.11),120)}finish(){[523,659,784,1047].forEach((e,t)=>setTimeout(()=>this.playTone(e,.45,`triangle`,.11),t*130))}driftScore(e=0){this.playTone(880+Math.min(e,600)*.4,.08,`triangle`,.045)}},u3=class{constructor(){this.keys=new Set,this.tvKeys=new Set,this.tvMode=document.documentElement.classList.contains(`tv-mode`),this.touch={throttle:!1,brake:!1,left:!1,right:!1,handbrake:!1,nitro:!1},this.handlers=[],this.enabled=!0,this._gpPrev={},this._onKeyDown=e=>{let t=e.target&&e.target.tagName||``;if(t===`INPUT`||t===`TEXTAREA`||t===`SELECT`){let t=e.keyCode||e.which;this.tvMode&&(t===8||t===27||t===461)&&this._emit(`tvback`)}else this.tvMode?this._onTvKeyDown(e):([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),e.repeat||(this.keys.add(e.code),this._discrete(e.code)))},this._onKeyUp=e=>{if(this.tvMode){let t=e.keyCode||e.which||0;this.tvKeys.delete(t),this.keys.delete(e.code)}else this.keys.delete(e.code)},this._onBlur=()=>{this.keys.clear(),this.tvKeys.clear()},window.addEventListener(`keydown`,this._onKeyDown,{passive:!1}),window.addEventListener(`keyup`,this._onKeyUp),window.addEventListener(`blur`,this._onBlur)}onAction(e){this.handlers.push(e)}_emit(e,t){for(let n of this.handlers)n(e,t)}_discrete(e){e===`KeyC`?this._emit(`camera`):e===`KeyR`?this._emit(`reset`):e===`Escape`||e===`KeyP`?this._emit(`pause`):e===`Enter`||e===`NumpadEnter`?this._emit(`confirm`):e===`KeyM`&&this._emit(`mute`)}_onTvKeyDown(e){let t=e.keyCode||e.which||0;[37,38,39,40,13,403,404,405,406,415,19,179,8,27,461,49,50,51,52].indexOf(t)!==-1&&e.preventDefault(),t&&this.tvKeys.add(t),e.repeat||(t===8||t===27||t===461?this._emit(`tvback`):t===13?this._emit(`confirm`,{remote:!0}):t===415||t===19||t===179?this._emit(`tvmedia`):t===404||t===50?this._emit(`camera`):t===405||t===51?this._emit(`reset`):t===77&&this._emit(`mute`))}setTouch(e,t){e in this.touch&&(this.touch[e]=!!t)}_pollGamepad(){if(!navigator.getGamepads)return null;let e=navigator.getGamepads(),t=e&&[...e].find(e=>e&&e.connected);if(!t)return null;let n=Math.abs(t.axes[0]||0)>.1?t.axes[0]:0,r=e=>t.buttons[e]?t.buttons[e].value||+!!t.buttons[e].pressed:0,i=e=>!!(t.buttons[e]&&t.buttons[e].pressed);for(let[e,t]of[[`camera`,3],[`reset`,2],[`pause`,9],[`confirm`,0]]){let n=i(t);n&&!this._gpPrev[t]&&this._emit(e,{gamepad:!0}),this._gpPrev[t]=n}return{steer:n,throttle:r(7),brake:r(6),handbrake:i(0),nitro:i(1)||i(5)}}getState(){if(!this.enabled)return{throttle:0,brake:0,steer:0,handbrake:!1,nitro:!1};let e=this.keys,t=this.touch,n=this.tvKeys;if(this.tvMode){let r=n.has(37)||e.has(`KeyA`)||e.has(`ArrowLeft`)||t.left,i=n.has(39)||e.has(`KeyD`)||e.has(`ArrowRight`)||t.right;return{throttle:n.has(38)||e.has(`KeyW`)||e.has(`ArrowUp`)||t.throttle?1:0,brake:n.has(40)||e.has(`KeyS`)||e.has(`ArrowDown`)||t.brake?1:0,steer:!!i-+!!r,handbrake:n.has(403)||n.has(49)||e.has(`Space`)||t.handbrake,nitro:n.has(13)||n.has(406)||n.has(52)||e.has(`ShiftLeft`)||e.has(`ShiftRight`)||t.nitro}}let r=e.has(`KeyW`)||e.has(`ArrowUp`)||t.throttle?1:0,i=e.has(`KeyS`)||e.has(`ArrowDown`)||t.brake?1:0,a=(e.has(`KeyD`)||e.has(`ArrowRight`)||t.right?1:0)-(e.has(`KeyA`)||e.has(`ArrowLeft`)||t.left?1:0),o=e.has(`Space`)||t.handbrake,s=e.has(`ShiftLeft`)||e.has(`ShiftRight`)||t.nitro,c=this._pollGamepad();return c&&(Math.abs(c.steer)>Math.abs(a)&&(a=c.steer),r=Math.max(r,c.throttle),i=Math.max(i,c.brake),o||=c.handbrake,s||=c.nitro),{throttle:r,brake:i,steer:Math.max(-1,Math.min(1,a)),handbrake:o,nitro:s}}},d3=[{name:`CHASE`,dist:5.95,distSpeed:.55,height:1.95,lookAhead:4.6,lookHeight:.92,yawLambda:5.4,fovBase:55,fovMax:75,roll:.032},{name:`FAR CHASE`,dist:7.9,distSpeed:.9,height:2.55,lookAhead:5.4,lookHeight:.98,yawLambda:4.6,fovBase:52,fovMax:72,roll:.026},{name:`BUMPER`,bumper:!0,fovBase:68,fovMax:86}],f3=class{constructor(e,t){this.camera=e,this.track=t,this.mode=0,this.camYaw=0,this.pos=new G(0,3,10),this.look=new G,this.fov=58,this.roll=0,this.shake=0,this.shakeScale=1,this.initialized=!1,this.blend=null,this._v=new G,this._q=new wn,this._m=new J,this._e=new ei,this._time=0}get modeName(){return d3[this.mode].name}cycleMode(){return this.mode=(this.mode+1)%d3.length,this._startBlend(d3[this.mode].bumper?.25:.45),this.modeName}setMode(e){this.mode=(e%d3.length+d3.length)%d3.length,this._startBlend(.2)}addShake(e){this.shake=Math.min(1.8,this.shake+e)}_startBlend(e){this.blend={t:0,dur:e,pos:this.camera.position.clone(),quat:this.camera.quaternion.clone(),fov:this.camera.fov}}snapChase(e){this.initialized=!1,this.camYaw=e.yaw,this.pos.set(e.x-Math.sin(e.yaw)*6.1,2,e.z-Math.cos(e.yaw)*6.1),this.look.set(e.x+Math.sin(e.yaw)*4.8,.95,e.z+Math.cos(e.yaw)*4.8),this.fov=d3[this.mode].fovBase,this.roll=0,this.blend=null,this.updateChase(.016,{x:e.x,z:e.z,yaw:e.yaw,speed:0,slipAngle:0,yawRate:0,vx:0,vz:0,nitroActive:!1,drifting:!1,driftIntensity:0},.016)}beginChaseBlend(e,t=1.05){let n=this.camera,r=n.position.clone(),i=n.quaternion.clone(),a=n.fov;this.snapChase(e),n.position.copy(r),n.quaternion.copy(i),n.fov=a,n.updateProjectionMatrix(),this.blend={t:0,dur:t,pos:r,quat:i,fov:a}}updateShowroom(e,t,n){this._time=t;let r=this.camera,i=n.yaw,a=2.58+Math.sin(t*.13)*.38+t*.02,o=7.55+Math.sin(t*.21)*.22,s=1.42+Math.sin(t*.17)*.12,c=Math.sin(i+a),l=Math.cos(i+a),u=n.x+c*o,d=n.z+l*o;r.position.set(u,s,d);let f=this._v.set(n.x,.22,n.z),p=f.clone().sub(r.position).normalize(),m=new G().crossVectors(p,new G(0,1,0)).normalize(),h=1.22+Math.sin(t*.11)*.12;f.addScaledVector(m,-h),r.lookAt(f),r.fov=39+Math.sin(t*.09)*1,r.updateProjectionMatrix(),this.fov=r.fov,r.position.y+=Math.sin(t*.9)*.015,this.pos.copy(r.position),this.look.copy(f)}updateCountdown(e,t,n,r=0){this._time=t;let i=this.camera,a=n.yaw,o=Math.sin(a),s=Math.cos(a),c=Math.cos(a),l=-Math.sin(a),u=7-r*1.1,d=6.1-r*.8,f=2.45-r*.35+Math.sin(t*.5)*.03;i.position.set(n.x-o*u+c*d,f,n.z-s*u+l*d);let p=this._v.set(n.x+o*(12.5-r*2.5)-c*1.4,3.15-r*.45,n.z+s*(12.5-r*2.5)-l*1.4);i.lookAt(p),i.fov=47+r*3.5,i.updateProjectionMatrix(),this.fov=i.fov,this.pos.copy(i.position),this.look.copy(p)}_desiredChase(e,t){let n=d3[this.mode],r=Q(t.speed/92,0,1),i=Math.sin(t.yaw),a=Math.cos(t.yaw),o=Math.cos(t.yaw),s=-Math.sin(t.yaw);if(n.bumper){let e=new G(t.x+i*2.45,.88,t.z+a*2.45),o=new G(t.x+i*30+t.vx*.12,.7,t.z+a*30+t.vz*.12),s=n.fovBase+(n.fovMax-n.fovBase)*r**1.2+(t.nitroActive?5:0),c=new J().lookAt(e,o,new G(0,1,0));return{pos:e,quat:new wn().setFromRotationMatrix(c),fov:s,roll:0,look:o}}let c=Q(t.slipAngle||0,-.55,.55),l=t.yaw+c*(t.drifting?.62:.36);this.initialized||(this.camYaw=l),this.camYaw=function(e,t,n,r){let i=t-e;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return e+i*(1-Math.exp(-n*r))}(this.camYaw,l,n.yawLambda,e);let u=n.dist+r*n.distSpeed+(t.nitroActive?.45:0),d=n.height+r*.12+(t.nitroActive?-.08:0);return{pos:new G(t.x-Math.sin(this.camYaw)*u-o*c*.9,d,t.z-Math.cos(this.camYaw)*u-s*c*.9),look:new G(t.x+i*n.lookAhead+t.vx*.055,n.lookHeight+(t.speed>60?.12:0),t.z+a*n.lookAhead+t.vz*.055),speedN:r,mode:n}}updateChase(e,t,n){this._time=n;let r=this.camera,i=d3[this.mode],a=this._desiredChase(e,t),o=Q(t.speed/92,0,1);if(!this.initialized)this.initialized=!0,this.pos.copy(a.pos),this.look.copy(a.look),this.fov=a.fov===void 0?i.fovBase:a.fov,this.roll=0;else if(i.bumper)this.pos.copy(a.pos),this.look.copy(a.look),this.fov=uv(this.fov,a.fov,6,e);else{this.pos.x=uv(this.pos.x,a.pos.x+(t.vx||0)*.065,15,e),this.pos.z=uv(this.pos.z,a.pos.z+(t.vz||0)*.065,15,e),this.pos.y=uv(this.pos.y,a.pos.y,7,e),this.look.x=uv(this.look.x,a.look.x,12,e),this.look.y=uv(this.look.y,a.look.y,8,e),this.look.z=uv(this.look.z,a.look.z,12,e);let n=t.drifting?Q(t.driftIntensity,0,1)*2.2:0,r=i.fovBase+(i.fovMax-i.fovBase)*o**1.25+(t.nitroActive?5.5:0)+n;this.fov=uv(this.fov,r,4,e);let s=Q((t.yawRate||0)*.034,-.055,.055)*(.35+o*.65);this.roll=uv(this.roll,s,5,e)}this.shake=Math.max(0,this.shake-e*(1.4+this.shake*2.2));let s=this.shakeScale,c=(.004+o*.018+(t.nitroActive?.028:0))*s*(i.bumper?1.5:1)+this.shake*.22*s,l=(Math.sin(n*53.1)+Math.sin(n*97.7+1.3))*.5*c,u=(Math.sin(n*61.7+.8)+Math.sin(n*113.3))*.5*c,d=(Math.sin(n*47.3+2.1)+Math.sin(n*89.1+.4))*.5*c*.6,f=this._v.copy(this.pos);if(f.x+=l,f.y+=u,f.z+=d,r.position.copy(f),r.up.set(0,1,0),r.lookAt(this.look.x+l*.35,this.look.y+u*.35,this.look.z+d*.35),i.bumper||r.rotateZ(this.roll+d*.06),r.fov=this.fov,r.updateProjectionMatrix(),this.blend){let t=this.blend;t.t+=e;let n=lv(0,1,Q(t.t/t.dur,0,1));r.position.lerpVectors(t.pos,f,n),r.quaternion.slerpQuaternions(t.quat,r.quaternion,n),r.fov=t.fov+(this.fov-t.fov)*n,r.updateProjectionMatrix(),t.t>=t.dur&&(this.blend=null)}}},p3={rookie:{label:`ROOKIE`,latAccel:8.1,brake:9.8,vTop:71,accelBase:6.6,rb:.09,launchMin:.38,launchMax:.72,gridOrder:`slowFront`},pro:{label:`PRO`,latAccel:9.9,brake:11.4,vTop:80,accelBase:8,rb:.065,launchMin:.16,launchMax:.34,gridOrder:`mixed`},legend:{label:`LEGEND`,latAccel:11.25,brake:12.4,vTop:86,accelBase:8.7,rb:.045,launchMin:.08,launchMax:.2,gridOrder:`fastFront`}},m3=new Map;function h3(e,t){let n=`${t.latAccel}|${t.brake}|${t.vTop}|${e.count}`;if(m3.has(n))return m3.get(n);let r=e.count,i=e.spacing,a=new Float32Array(r);for(let n=0;n<r;n++){let r=Math.abs(e.curvature[n]),i=Math.sqrt(t.latAccel*.96/Math.max(r,.0012));a[n]=Math.min(t.vTop,i)}for(let e=0;e<3;e++)for(let e=r-1;e>=0;e--){let n=(e+1)%r,o=Math.sqrt(a[n]*a[n]+2*t.brake*.92*i);a[e]>o&&(a[e]=o)}for(let e=0;e<r;e++)a[e]=Math.max(a[e],12);return m3.set(n,a),a}var g3=class{constructor(e){let{track:t,difficultyName:n,gridIndex:r,name:i,tag:a,paint:o,paintId:s,skill:c=1}=e;this.track=t,this.name=i,this.tag=a,this.paintId=s,this.paint=o,this.diffName=n,this.D=p3[n]||p3.pro,this.profile=h3(t,this.D),this.skill=c,this.gridIndex=r,this.gridS=e.gridS,this.gridLat=e.gridLat,this.totalDist=e.gridS,this.s=t.wrapS(e.gridS),this.lateral=e.gridLat,this.lateralTarget=e.gridLat,this.lateralVel=0,this.speed=0,this.prevSpeed=0,this.longAccel=0,this.latAccel=0,this.steer=0,this.driftYaw=0,this.yaw=t.sampleAt(e.gridS).yaw,this.x=0,this.z=0,this.laneBias=0,this.avoidShift=0,this.avoidTimer=0,this.avoidSide=0,this.startDelay=0,this.launchTime=0,this.finished=!1,this.finishTime=null,this.lapsDone=0,this.lapTimes=[],this._lapStartTime=0,this._lapMark=0,this.rubber=1,this.boosting=!1,this.braking=!0,this.wheelspin=0,this.car=e.car,this.isAI=!0,this._seedPhase=r*1.73%6.28,this._tmp=t.pointAt(e.gridS,e.gridLat),this.x=this._tmp.x,this.z=this._tmp.z,this.yaw=this._tmp.yaw,this.halfLen=2.42,this.halfWid=1.02,this.updateVisual(.016,{autoSpin:!0})}resetForRace(e){let t=this.track;this.totalDist=e.gridS,this.s=t.wrapS(e.gridS),this.lateral=e.gridLat,this.lateralTarget=e.gridLat,this.lateralVel=0,this.speed=0,this.prevSpeed=0,this.longAccel=0,this.latAccel=0,this.laneBias=e.laneBias??0,this.avoidShift=0,this.avoidTimer=0,this.avoidSide=0,this.startDelay=e.startDelay??.2,this.launchTime=0,this.finished=!1,this.finishTime=null,this.lapsDone=0,this.lapTimes=[],this._lapStartTime=0,this._lapMark=0,this.rubber=1,this.boosting=!1,this.braking=!0,this.x=e.x,this.z=e.z,this.yaw=e.yaw,this.updateVisual(.016,{autoSpin:!0,resetSpin:!0})}_chooseAvoid(e,t){let n=this.track.length,r=e.s-this.s;r>n/2&&(r-=n),r<-n/2&&(r+=n);let i=this.track.sampleAt(this.totalDist).rl*.72+this.laneBias,a=e.lateral-this.lateral;if(r>-5.2&&r<=.3){if(Math.abs(a)>2.15||this.launchTime<2.2)return null;let e=a>=0?-1:1,t=this.lateral+e*2.7;return Math.abs(t)>6.1?null:{ds:r,relSpeed:0,side:e,trigger:0,alongside:!0,rl:i}}if(r>.3){let t=Math.max(0,this.speed-(e.speed||0)),n=12+t*1.55+this.speed*.16;if(r>n||Math.abs(a)>2.45)return null;let o=i-2.95,s=i+2.95,c;return c=Math.abs(o)>6.1&&Math.abs(s)>6.1?a>0?-1:1:Math.abs(s)>6.1?-1:Math.abs(o)>6.1||Math.abs(e.lateral-s)>Math.abs(e.lateral-o)?1:-1,{ds:r,relSpeed:t,side:c,trigger:n,alongside:!1,rl:i}}return null}update(e,t){let n=this.track;if(t.state!==`race`&&t.state!==`finished`){this.braking=!0,this.speed=0,this.updateVisual(e,{autoSpin:!0});return}let r=t.raceTime;if(r<this.startDelay){this.braking=!0,this.speed=0,this.updateVisual(e,{autoSpin:!0});return}this.launchTime+=e;let i=.955+(this.skill-1)*1.4,a=1;if(!this.finished&&t.state===`race`){let e=this.totalDist-t.playerTotalDist;e>38?a=1-Q((e-38)/430,0,1)*this.D.rb:e<-25&&(a=1+Q((-e-25)/240,0,1)*this.D.rb*1.15)}this.rubber=a;let o=this.s,s=Math.floor((o+3+this.speed*.12)%n.length/n.spacing)%n.count,c=this.profile[s]*i*a;this.finished&&(c*=.55);let l=!1,u=!1;this.avoidTimer>0&&(this.avoidTimer-=e);let d=t.obstacles;for(let e=0;e<d.length;e++){let n=d[e];if(n===this)continue;let r=this._chooseAvoid(n,t);if(r){let e=this.avoidSide===0?r.side:this.avoidSide;this.avoidSide=e,this.avoidTimer=Math.max(this.avoidTimer,r.alongside?.32:.65),!r.alongside&&r.relSpeed>2.5&&r.ds<8.5+this.speed*.16&&(u=!0)}}this.avoidTimer<=0&&(this.avoidSide=0);let f=n.sampleAt(this.totalDist).rl*.72+this.laneBias;if(this.avoidSide!==0){let t=f+this.avoidShift+this.avoidSide*2.9;this.avoidShift=uv(this.avoidShift,Q(t,-6,6)-f,4.2,e)}else this.avoidShift=uv(this.avoidShift,0,2.2,e);let p=Q((this.launchTime-.55)/2.4,0,1),m=1-p*p*(3-2*p),h=f+this.avoidShift;h=h*(1-m)+this.gridLat*m,h=Q(h,-6,6),u&&(c=Math.min(c,Math.max(8,(this._blockSpeed||c)*.93))),this._blockSpeed=c,this.prevSpeed=this.speed;let g=0;if(this.speed<c){let t=this.D.accelBase*(1-this.speed/(this.D.vTop*1.14))+1.25;g=Math.max(.8,t)*(this.launchTime<.4?1.08:1),this.speed=Math.min(c,this.speed+g*e)}else{let t=Math.min((this.speed-c)*3.4,this.D.brake);t>.2&&(l=!0),this.speed=Math.max(c,this.speed-t*e)}this.boosting=a>1.004&&this.speed>18&&!this.finished,this.braking=l,this.wheelspin=this.launchTime<.7&&this.speed>.5&&this.speed<9?Q(1-this.speed/10,0,1)*.6:0;let _=this.lateral;this.lateral=uv(this.lateral,h,2.1,e),this.lateralVel=(this.lateral-_)/Math.max(e,1e-4),this.totalDist+=this.speed*e,this.s=n.wrapS(this.totalDist),this.longAccel=uv(this.longAccel,(this.speed-this.prevSpeed)/Math.max(e,1e-4),6,e);let v=n.length,y=Math.max(0,Math.floor(this.totalDist/v));if(y>this.lapsDone&&(this.lapTimes.push(r-this._lapStartTime),this._lapStartTime=r,this.lapsDone=y),!this.finished&&this.totalDist>=t.laps*v){this.finished=!0;let e=this.totalDist-t.laps*v;this.finishTime=r-e/Math.max(this.speed,5)}this.updateVisual(e,{autoSpin:!0})}updateVisual(e,t={}){let n=this.track.sampleAt(this.totalDist);this.x=n.x+n.nx*this.lateral,this.z=n.z+n.nz*this.lateral;let r=Math.max(this.speed,8),i=Q(-(this.lateralVel/r)*.55-n.k*Math.min(this.speed,55)*.032,-.3,.3);this.driftYaw=t.resetSpin?i:uv(this.driftYaw,i,5,e),this.yaw=n.yaw+this.driftYaw,this.latAccel=n.k*this.speed*this.speed;let a=Q(n.k*9.5+this.lateralVel*.028,-.32,.32);this.steer=t.resetSpin?a:uv(this.steer,a,7,e),t.resetSpin&&(this.car._spinF=0,this.car._spinR=0),this.car.update(e,{x:this.x,z:this.z,yaw:this.yaw,speed:this.speed,steer:this.speed>.5?this.steer:0,longAccel:this.launchTime<.1?0:this.longAccel,latAccel:this.latAccel,braking:this.braking&&this.speed>.3,nitro:this.boosting,wheelspin:this.wheelspin,handbrake:!1})}},_3=class{constructor(e){this.track=e.track,this.name=e.name||`CIVILIAN`,this.speed=e.speed,this.laneLat=e.laneLat,this.phase=e.phase||0,this.totalDist=e.startS,this.s=this.track.wrapS(this.totalDist),this.lateral=this.laneLat,this.x=0,this.z=0,this.yaw=0,this.halfLen=2.35,this.halfWid=.95,this.isTraffic=!0,this.car=e.car,this._drift=0,this._x=null,this.braking=!1,this._place(.016,!0)}reset(e){this.totalDist=e,this.s=this.track.wrapS(e),this._drift=0,this._place(.016,!0)}_place(e,t=!1){let n=this.track.sampleAt(this.totalDist),r=this.laneLat+Math.sin(this.totalDist*.006+this.phase)*.32,i=this.lateral;this.lateral=t?r:uv(this.lateral,r,.8,e),this.latVel=t?0:(this.lateral-i)/Math.max(e,1e-4),this.x=n.x+n.nx*this.lateral,this.z=n.z+n.nz*this.lateral;let a=Q(-(this.latVel/Math.max(this.speed,6))*.4-n.k*18*.012,-.08,.08);this._drift=t?a:uv(this._drift,a,3,e),this.yaw=n.yaw+this._drift,this.car.update(e,{x:this.x,z:this.z,yaw:this.yaw,speed:this.speed,steer:Q(n.k*5.5,-.22,.22),longAccel:0,latAccel:n.k*this.speed*this.speed*.55,braking:!1,nitro:!1,wheelspin:0,handbrake:!1})}update(e,t){t.state===`countdown`||(this.totalDist+=this.speed*e,this.s=this.track.wrapS(this.totalDist)),this._place(e)}},v3={mass:1420,a:1.34,b:1.42,cgHeight:.42,weightFront:.45,wheelRadiusF:.355,wheelRadiusR:.375,maxSteer:.5,steerLockBase:1.3,steerRate:4.6,steerReturn:7.5,gripLat:1.3,gripLatHandbrake:2.45,latGrip:14.5,latGripHandbrake:.58,latGripPowerSlide:.1,slideHoldTime:1.25,yawResponse:6.4,yawResponseHandbrake:9.5,handbrakeWheelspin:.55,engineForce:14200,enginePower:6e5,vMax:88.5,nitroVMax:102,nitroPower:1.44,brakeForce:23500,reverseForce:6500,reverseVMax:13,dragArea:.86,airDensity:1.2,rolling:220,rollingV:6,wheelspinSlip:.55},y3=(e,t,n)=>Math.max(t,Math.min(n,e)),b3=(e,t,n)=>e+(t-e)*n,x3=(e,t,n)=>e+y3(t-e,-n,n),S3=class{constructor(e={}){this.t={...v3,...e},this.events=[],this.reset(0,0,0)}reset(e,t,n){this.x=e,this.z=t,this.yaw=n,this.vx=0,this.vz=0,this.u=0,this.w=0,this.yawRate=0,this.steer=0,this.throttle=0,this.brake=0,this.handbrake=0,this.steerInput=0,this.nitro=1,this.nitroActive=!1,this.nitroLock=0,this.gear=1,this.rpm=900,this.shiftTimer=0,this.slipF=0,this.slipR=0,this.slipAngle=0,this.wheelspin=0,this.wheelSpinF=0,this.wheelSpinR=0,this.longAccel=0,this.latAccel=0,this.lastLongAccel=0,this.drifting=!1,this.slideDir=0,this.driftIntensity=0,this.slideHold=0,this.speed=0,this.speedKph=0,this.events.length=0}get forwardX(){return Math.sin(this.yaw)}get forwardZ(){return Math.cos(this.yaw)}get rightX(){return Math.cos(this.yaw)}get rightZ(){return-Math.sin(this.yaw)}setPose(e,t,n,r=0){this.x=e,this.z=t,this.yaw=n,this.u=r,this.w=0,this.vx=Math.sin(n)*r,this.vz=Math.cos(n)*r,this.yawRate=0}step(e,t){let n=this.t;e=Math.min(e,1/30);let r=y3(t.throttle||0,0,1),i=y3(t.brake||0,0,1),a=y3(t.steer||0,-1,1),o=+!!t.handbrake,s=!!t.nitro;this.nitroLock>0&&(this.nitroLock-=e),s&&this.nitro>.01&&this.u>4&&r>.1&&this.nitroLock<=0?(this.nitroActive=!0,this.nitro=Math.max(0,this.nitro-.16*e),this.nitro<=.001&&(this.nitroActive=!1,this.nitroLock=.8)):(this.nitroActive=!1,s||(this.nitro=Math.min(1,this.nitro+.014*e)));let c=Math.abs(this.u),l=n.gripLat,u;u=c<2.5?n.maxSteer:y3(n.steerLockBase*l*9.81*(n.a+n.b)/(c*c+2),.022,n.maxSteer);let d=Math.sign(a)*Math.abs(a)**1.25,f=d*u,p=Math.abs(f)<Math.abs(this.steer)||a===0,m=p?n.steerReturn:n.steerRate;this.steerInput=x3(this.steerInput,d,m*e*(p?1.5:1)),this.steer=x3(this.steer,y3(this.steerInput,-1,1)*u,Math.max(u,.05)*14*e),this.throttle=x3(this.throttle,r,7*e),this.brake=x3(this.brake,i,9*e),this.handbrake=o;let h=this.u,g=Math.max(0,1-Math.abs(h)*.004),_=0,v=0,y=!1;this.brake>.01&&h>.6?v=this.brake*n.brakeForce:this.brake>.01&&h<=.6&&r<.05&&(y=!0,h>-n.reverseVMax&&(_=-n.reverseForce*this.brake));let b=this.nitroActive?n.nitroVMax:n.vMax;if(this.throttle>.001&&v<.1){let e=n.enginePower*(this.nitroActive?n.nitroPower:1),t=Math.min(n.engineForce*(this.nitroActive?1.22:1),e/Math.max(Math.abs(h),8)),r=y3((b-Math.abs(h))/2.4,0,1);_+=this.throttle*t*r+(this.nitroActive?1500*this.throttle*r:0)}h<-.5&&r>.05&&(v=Math.max(v,r*n.brakeForce*.6));let x=n.a+n.b,S=n.mass*9.81,C=y3(n.mass*this.lastLongAccel*n.cgHeight/x,-.26*S,.26*S),w=S*n.weightFront-C,T=S*(1-n.weightFront)+C;w=Math.max(w,.25*S),T=Math.max(T,.25*S);let E=n.gripLat*1.08*T;o&&(E*=n.handbrakeWheelspin);let D=_,O=0;D>0&&D>E&&(O=y3((D-E)/Math.max(D,1),0,1),D=E*(1-.05*O)),y&&(D=Math.max(D,-E*.5)),this.wheelspin=b3(this.wheelspin,O,y3(9*e,0,1));let k=1.12*(n.gripLat*w+n.gripLat*T),A=Math.min(v,k),j=o*(6200*g+1400)*Math.sign(h||1)*(Math.abs(h)>.15),M=h>=-.4?1:-1,ee=Math.abs(Math.atan2(this.w,Math.max(Math.abs(h),2))),N=(o?n.gripLatHandbrake:n.gripLat)*(1-.1*this.wheelspin),P=M*Math.abs(h)*Math.tan(this.steer)/x;o?P*=1.85:this.slideHold>.05&&ee>.06&&(P*=1.2);let te=N*9.81/Math.max(Math.abs(h),4),F=y3(P,-te,te),ne=y3((o?n.yawResponseHandbrake:n.yawResponse)*e,0,1);this.yawRate+=(F-this.yawRate)*ne,o&&c>8&&(this.slideHold=Math.max(this.slideHold,1)),o||(this.slideHold=this.throttle>.35&&ee>.07&&c>8?Math.max(0,this.slideHold-e/(n.slideHoldTime*2)):Math.max(0,this.slideHold-e*3.5));let re=o?0:y3(this.slideHold,0,1),ie=(()=>{let e=y3((re-.2)/.7,0,1);return e*e*(3-2*e)})(),ae=n.latGrip*(1-.3*this.wheelspin);o?ae=n.latGripHandbrake+(n.latGrip-n.latGripHandbrake)*(1-g):ie>0&&(ae*=b3(1,n.latGripPowerSlide,ie)),c<2&&(ae=Math.max(ae,18));let oe=-ae*this.w;this.w+=(oe-this.yawRate*h)*e;let se=-Math.sign(h)*.5*n.airDensity*n.dragArea*h*h,ce=-Math.sign(h)*(n.rolling+n.rollingV*Math.abs(h))*+(Math.abs(h)>.05),le=-Math.sign(h)*Math.abs(this.w)*26*(Math.abs(h)>1),ue=D-A*Math.sign(h||1)-j+se+ce+le,I=h+(ue/n.mass+this.yawRate*this.w)*e,de=this.w+0;I>-.3&&I<.3&&Math.abs(D)<50&&(I=Math.abs(I)<.07?0:I*(1-1.2*e)),Math.abs(I)<.35&&(this.yawRate*=Math.exp(-8*e)),this.yawRate=y3(this.yawRate,-3.2,3.2),this.u=I,this.w=de,this.yaw-=this.yawRate*e;let fe=Math.sin(this.yaw),pe=Math.cos(this.yaw),me=Math.cos(this.yaw),he=-Math.sin(this.yaw);this.vx=fe*this.u+me*this.w,this.vz=pe*this.u+he*this.w,this.x+=this.vx*e,this.z+=this.vz*e,this.speed=Math.hypot(this.vx,this.vz),this.speedKph=this.speed*3.6,this.longAccel=ue/n.mass,this.latAccel=this.yawRate*this.u,this.lastLongAccel=b3(this.lastLongAccel,this.longAccel,y3(5*e,0,1)),this.slipAngle=Math.atan2(this.w,Math.max(Math.abs(this.u),2)),this.slipF=Math.atan2(this.w-this.yawRate*n.a,Math.max(Math.abs(this.u),2))-this.steer,this.slipR=Math.atan2(this.w+this.yawRate*n.b,Math.max(Math.abs(this.u),2));let ge=Math.abs(this.slipAngle);this.driftIntensity=y3((ge-.07)/.32,0,1)*y3(this.speed/14,0,1),this.drifting=ge>.1&&this.speed>10,this.slideDir=Math.sign(this.slipAngle),this.wheelSpinF+=this.u/n.wheelRadiusF*e,this.wheelSpinR+=this.u/n.wheelRadiusR*e*(1+this.wheelspin*1.5+o*.4),this.wheelSpinF>1e6&&(this.wheelSpinF-=1e6),this.wheelSpinR>1e6&&(this.wheelSpinR-=1e6);let _e=Math.abs(this.speedKph),ve=[62,98,138,186,242,this.nitroActive?365:325],ye=1;for(let e=0;e<ve.length;e++)if(_e<=ve[e]||e===ve.length-1){ye=e+1;break}ye!==this.gear&&(this.events.push(ye>this.gear?`upshift`:`downshift`),this.gear=ye);let be=ye===1?0:ve[ye-2]*.72,xe=1100+y3((_e-be)/Math.max(ve[ye-1]-be,1),0,1)*6900+(this.wheelspin>.25?this.wheelspin*1800*r:0)+(o&&r>.5?900*r:0);this.rpm=b3(this.rpm,y3(xe,900,8800),y3(10*e,0,1))}bounce(e,t,n=.22,r=.14){let i=this.vx*e+this.vz*t;if(i<=0)return 0;this.vx-=(1+n)*i*e,this.vz-=(1+n)*i*t;let a=-t,o=this.vx*a+this.vz*e;this.vx-=a*o*r,this.vz-=e*o*r;let s=Math.sin(this.yaw),c=Math.cos(this.yaw),l=Math.cos(this.yaw),u=-Math.sin(this.yaw);this.u=this.vx*s+this.vz*c,this.w=this.vx*l+this.vz*u;let d=Math.sign(e*l+t*u)||1;return this.yawRate-=d*Math.min(i*.05,.85)*.55,i}addNitro(e){this.nitro=y3(this.nitro+e,0,1)}impulse(e,t,n=0){this.vx+=e,this.vz+=t;let r=Math.sin(this.yaw),i=Math.cos(this.yaw),a=Math.cos(this.yaw),o=-Math.sin(this.yaw);this.u=this.vx*r+this.vz*i,this.w=this.vx*a+this.vz*o,this.yawRate+=n}},C3=1/120,w3=5,T3=class{constructor(e,t,n){this.canvas=e,this.ui=t,this.settings=n,this.tvMode=document.documentElement.classList.contains(`tv-mode`),this._tvScaleIdx=0,this._tvAdapt={total:0,frames:0,good:0,cool:0,avgMs:0,adjustments:0},this.track=ty,this.state=`loading`,this.paused=!1,this.elapsed=0,this.raceTime=0,this.countdownTime=0,this.raceLaps=Number(n.laps)||3,this.raceDifficultyName=n.difficulty||`pro`,this.D=p3[this.raceDifficultyName]||p3.pro,this._stateTime=0,this._last=0,this._acc=0,this._ready=!1,this._sparkAcc=0,this._smokeAcc=0,this._lastNearAnnounce=-10,this._lastSlipFeed=-10,this._resultsShown=!1,this._countShown=null,this._lightsOn=0,this._goDone=!1;let r=new cv({canvas:e,antialias:!0,powerPreference:`high-performance`,stencil:!1,alpha:!1});r.outputColorSpace=Ct,r.toneMapping=4,r.toneMappingExposure=1,r.shadowMap.enabled=!1,this.renderer=r,this.scene=new na,this.camera=new fp(58,window.innerWidth/window.innerHeight,.12,6e3),this.camera.position.set(0,2,8),this.input=new u3,this.audio=new l3(n),this.audio.setVolumes(n),this._bindUI(),this.input.onAction((e,t)=>this._onAction(e,t)),this._onResize=()=>this._resize(),window.addEventListener(`resize`,this._onResize),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.state===`race`&&!this.paused&&this._togglePause(!0)});let i=()=>{this.audio.unlock(),this.audio.setMusicMode(this._musicMode())};window.addEventListener(`pointerdown`,i),window.addEventListener(`keydown`,i),this._applyQuality()}_bindUI(){let e=this.ui;e.cb={onStartRace:()=>this.startRace(),onResume:()=>this._togglePause(!1),onRestart:()=>{this.paused=!1,this.audio.setPaused(!1),this.startRace()},onQuit:e=>this.quitToMenu(e),onSettingsChange:(e,t)=>this._onSettingsChange(e,t),onPaintChange:e=>this._onPaintChange(e),onModalClose:e=>this._onModalClose(e),onClickSound:()=>{this.audio.unlock(),this.audio.click()}},e.onTouch=(e,t)=>this.input.setTouch(e,t)}_musicMode(){return this.state===`menu`?`menu`:this.state===`finished`?`results`:this.paused?`pause`:`race`}async init(){try{this.ui.setProgress(.02,`ESTABLISHING UPLINK TO HALCYON CITY`);let e=await i4((e,t)=>this.ui.setProgress(.03+e*.85,t),{tv:this.tvMode}),t=null;try{t=await a4(`assets/track_manifest.json`)}catch{t=null}this.ui.setProgress(.92,`WARMING NEON, ASPHALT & NITROUS`),this.trackManifest=t,this.models=e,this._buildGrid(),this.env=new c4(this.renderer,this.scene,e,this.track),this.effects=new y4(this.scene,this.camera),this.gameCamera=new f3(this.camera,this.track),this.postfx=new c3(this.renderer,this.scene,this.camera),this._applyQuality();let n=a[this.settings.paint]||i[0];this.player={name:`YOU`,isPlayer:!0,gridIndex:w3,totalDist:0,completedLaps:0,bestLap:null,finishTime:null,finished:!1,colorHex:n.color,tag:`YOU`},this.player.car=new p4(e.car.scene,{kind:`hyper`,player:!0,paint:n,name:`PlayerCar`}),this.player.car.setHeadlights(!1),this.scene.add(this.player.car.root),this.physics=new S3,this.player.totalDist=0,pv(20881229);let r=this.gridSlots.map((e,t)=>t).filter(e=>e!==w3);this.aiRacers=o.map((t,n)=>{let o=a[t.paint]||i[1],s=new p4(e.car.scene,{kind:`hyper`,paint:o,name:`Rival_`+t.tag});s.root.visible=!1,this.scene.add(s.root);let c=r[n],l=this.gridSlots[c],u=this.track.sampleAt(l[0]);return new g3({track:this.track,difficultyName:this.raceDifficultyName,gridIndex:c,name:t.name,tag:t.tag,paint:o,paintId:t.paint,skill:t.skill,gridS:l[0],gridLat:l[1],x:u.x+u.nx*l[1],z:u.z+u.nz*l[1],yaw:u.yaw,car:s})}),this.trafficCars=[];let c=pv(99117),l=[6.25,-6.25,6.25,-6.25,6.25,-6.25],u=[130,610,1090,1600,2210,2790,3400];for(let t=0;t<6;t++){let n=t%3==2,r=new p4(n?e.trafficTaxi.scene:e.trafficSedan.scene,{kind:`traffic`,paint:n?{color:`#f0b01c`,metallic:.5,roughness:.3}:s[t%s.length],name:`Traffic_`+t});r.root.visible=!1,this.scene.add(r.root);let i=new _3({track:this.track,car:r,laneLat:l[t],speed:16.5+c()*5.5,startS:u[t]+c()*50,phase:c()*6.28,name:n?`CAB`:`CIVILIAN`});i.carRoot=r.root,this.trafficCars.push(i)}let d=this.track.sampleAt(27);this.showroom={x:d.x+d.nx*.6,z:d.z+d.nz*.6,yaw:d.yaw},this.player.x=this.showroom.x,this.player.z=this.showroom.z,this.player.yaw=this.showroom.yaw,this._syncPlayerCarShowroom(.016),this.ui.setProgress(.97,`FINALIZING LIGHTING`),this.gameCamera.updateShowroom(.016,0,{x:this.showroom.x,z:this.showroom.z,yaw:this.showroom.yaw}),this.env.update(.016,this.camera,0),this.scene.updateMatrixWorld(!0),await this.renderer.compileAsync(this.scene,this.camera),this.postfx.render(.016),this.ui.setProgress(1,`WELCOME TO HALCYON CITY`),this._ready=!0,this.state=`menu`,this.ui.syncPaint(this.settings.paint),this.ui.setSoundIcon(this.settings.master<=.001),this.ui.setTouch(!1),this.audio.setMusicMode(`menu`),this.ui.showMenu(),this.ui.finishLoading(),this._last=performance.now(),this._loop=this._loop.bind(this),requestAnimationFrame(this._loop),window.__KRACE__={game:this,get state(){return window.__KRACE__.game.state},start:()=>this.startRace(),physics:this.physics,track:this.track}}catch(e){console.error(`[KRACE] init failed`,e);let t=document.querySelector(`#loading-status`);t&&(t.textContent=`INITIALIZATION ERROR — `+(e&&e.message?e.message:e));let n=document.querySelector(`#loading-tip`);throw n&&(n.textContent=`Check the browser console for details. WebGL2 is required.`),e}}_buildGrid(){let e=this.trackManifest&&this.trackManifest.grid_slots;if(Array.isArray(e)&&e.length>=8)this.gridSlots=e.slice(0,8).map(e=>[Number(e[0]),Number(e[1])]);else{this.gridSlots=[];for(let e=0;e<4;e++)for(let t=0;t<2;t++){let n=t===0?-2.45:2.45;e%2==1&&(n=-n),this.gridSlots.push([-(11+e*8.2),n])}}}_syncPlayerCarShowroom(e){this.player.car.update(e,{x:this.showroom.x,z:this.showroom.z,yaw:this.showroom.yaw,speed:0,steer:0,spinF:0,spinR:0,longAccel:0,latAccel:0,braking:!1,nitro:!1,wheelspin:0})}_applyQuality(){let e=this.settings.quality||`high`,t=window.devicePixelRatio||1,n=window.innerWidth,r=window.innerHeight;if(this.tvMode){let i=e===`low`?540:e===`medium`?720:1080,a=[1,.85,.72,.6,.5],o=Math.min(t,i/Math.max(r,1)),s=Math.max(.42,o*a[this._tvScaleIdx]);this._pixelRatio=s,this._tvTargetH=i,this.renderer.setPixelRatio(s),this.renderer.setSize(n,r,!1),this.postfx&&(this.postfx.setTvQuality?this.postfx.setTvQuality(e):this.postfx.setQuality(e),this.postfx.setSize(n,r,s)),this.effects&&this.effects.setRainEnabled(!!this.settings.rain&&e!==`low`,`medium`),this.gameCamera&&(this.gameCamera.shakeScale=this.settings.cameraShake?.85:.08);return}let i=e===`low`?Math.min(t,.72):e===`medium`?Math.min(t,1):Math.min(t,1.5);this._pixelRatio=i,this.renderer.setPixelRatio(i),this.renderer.setSize(n,r,!1),this.postfx&&(this.postfx.setQuality(e),this.postfx.setSize(n,r,i)),this.effects&&this.effects.setRainEnabled(this.settings.rain,e),this.gameCamera&&(this.gameCamera.shakeScale=this.settings.cameraShake?1:.12)}_trackTvPerformance(e){if(!this.tvMode)return;let t=this._tvAdapt;if(e<=0||e>.25||(t.total+=e,t.frames+=1,t.cool>0&&(t.cool-=e),t.frames<30||t.total<1.6))return;let n=t.total/t.frames;t.avgMs=n*1e3,n>.034&&this._tvScaleIdx<4&&t.cool<=0?(this._tvScaleIdx+=1,t.adjustments+=1,t.cool=3,t.good=0,this._applyQuality(),console.info(`[KRACE TV] slow frames (${(n*1e3).toFixed(1)} ms) → adaptive render scale ${this._tvScaleIdx}`)):n<.0185&&this._tvScaleIdx>0&&t.cool<=0?(t.good+=1,t.good>=2&&(--this._tvScaleIdx,t.adjustments+=1,t.cool=5,t.good=0,this._applyQuality(),console.info(`[KRACE TV] headroom detected → restoring render scale ${this._tvScaleIdx}`))):t.good=0,t.total=0,t.frames=0}_onSettingsChange(e,t){this.settings=e,mv(e),this.audio.setVolumes(e),this.ui.setSoundIcon(e.master<=.001),(t===`quality`||t===`rain`)&&this._applyQuality(),t===`cameraShake`&&this.gameCamera&&(this.gameCamera.shakeScale=e.cameraShake?1:.12),(t===`master`||t===`music`)&&this.audio.setMusicMode(this._musicMode())}_onPaintChange(e){var t;this.player.car.setPaint(e),(t=this.hud)==null||t.setPaintDot(e.swatch)}_onModalClose(e){}_resize(){let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.tvMode?this._applyQuality():(this.renderer.setSize(e,t,!1),this.postfx&&this.postfx.setSize(e,t,this._pixelRatio||1))}quitToMenu(e){this.paused=!1,this.audio.setPaused(!1),this.audio.setMusicMode(`menu`),this.state=`menu`,this._resultsShown=!1,this.ui.hidePause(),this.ui.hideResults(),this.ui.hideMenu(),this.ui.showMenu(),this.hud.hide(),this.ui.setTouch(!1),this.player.car.root.visible=!0;for(let e of this.aiRacers)e.car.root.visible=!1;for(let e of this.trafficCars)e.carRoot.visible=!1;this.env.setStartLights(0),this.player.car.setHeadlights(!1),this._syncPlayerCarShowroom(.016),this.ui.syncPaint(this.settings.paint),e===`garage`&&setTimeout(()=>this.ui.openModal(`garage`),60)}startRace(){if(this._ready&&this.state!==`loading`){try{document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}catch{}this.audio.unlock(),this.paused=!1,this.audio.setPaused(!1),this.ui.hideMenu(),this.ui.hideResults(),this.ui.hidePause(),this.ui.closeModal(!0),this.raceLaps=Q(Number(this.settings.laps)||3,1,12),this.raceDifficultyName=p3[this.settings.difficulty]?this.settings.difficulty:`pro`,this.D=p3[this.raceDifficultyName],this._resetRaceState(),this.state=`countdown`,this._stateTime=0,this.countdownTime=3.55,this._countShown=null,this._lightsOn=0,this._goDone=!1,this.env.setStartLights(0),this.hud.reset(),this.hud.show(),this.hud.countdown(`READY`),this.hud.setPaintDot((a[this.settings.paint]||i[0]).swatch),this.ui.setTouch(!0),this.audio.setMusicMode(`race`),this.musicPulse=!0}}_resetRaceState(){let e=this.track;this.raceTime=0,this.completedLaps=0,this._stateTime=0,this._acc=0,this._resultsShown=!1,this._sparkAcc=0,this._smokeAcc=0,this._lastNearAnnounce=-10,this._lastSlipFeed=-10,this.effects.clearSkids();let t=pv(1e3+Math.floor(Math.random()*1e5)),n=a[this.settings.paint]||i[0],r=this.gridSlots[w3],o=e.sampleAt(r[0]),s=o.x+o.nx*r[1],c=o.z+o.nz*r[1];this.physics.reset(s,c,o.yaw);let l=this.player;l.totalDist=r[0],l.completedLaps=0,l.bestLap=null,l.lastLap=null,l.finishTime=null,l.finished=!1,l.colorHex=n.color,l.x=s,l.z=c,l.yaw=o.yaw,this.segHint=e.progress(s,c).i,this.prevS=e.wrapS(r[0]),this.lapStartTime=0,this.bestLap=null,this.lastLap=null,this.topSpeed=0,this.driftBank=0,this.driftPending=0,this.driftGrace=0,this.nearMisses=0,this.wrongWayTimer=0,this.wrongWay=!1,this.slipstream=!1,this.finishDelay=0,this.finishAnnounced=!1,this.player.car.root.visible=!0,this.player.car.setPaint(n),this.player.car.setHeadlights(!1);let u=this.gridSlots.map((e,t)=>t).filter(e=>e!==w3);for(let n=0;n<this.aiRacers.length;n++){let r=this.aiRacers[n];r.diffName=this.raceDifficultyName,r.D=p3[this.raceDifficultyName],r.profile=h3(e,r.D);let i=u[n],a=this.gridSlots[i],o=e.sampleAt(a[0]),s=o.x+o.nx*a[1],c=o.z+o.nz*a[1];r.gridIndex=i,r.gridS=a[0],r.gridLat=a[1];let l=Math.sign(a[1]||1)*(.95+t()*.95)+(t()-.5)*.5,d=this.D.launchMin+t()*(this.D.launchMax-this.D.launchMin)+i*.01;this.raceDifficultyName===`rookie`&&(d+=.12),r.resetForRace({gridS:a[0],gridLat:a[1],laneBias:l,startDelay:d,x:s,z:c,yaw:o.yaw}),r._hitCd=0,r._nearCd=0,r._bumpTimer=0,r.car.root.visible=!0}for(let e of this.trafficCars)e.reset(e.totalDist>50?e.totalDist:200),e._hitCd=0,e._nearCd=0,e.carRoot.visible=!0;this.env.setStartLights(0)}_togglePause(e=null){if(this.state!==`race`)return;if(this.ui.modalOpen){this.ui.closeModal();return}let t=e===null?!this.paused:e;if(t!==this.paused){if(this.paused=t,this.audio.setPaused(this.paused),this.audio.setMusicMode(this._musicMode()),this.paused){let e=this.getStandings(),t=e.find(e=>e.isPlayer).position;this.ui.showPause({position:t,total:e.length,lap:Q(this.completedLaps+1,1,this.raceLaps),laps:this.raceLaps,raceTime:this.raceTime})}else this.ui.hidePause()}}_onAction(e,t){if(e===`tvback`){if(this.ui.modalOpen){this.ui.closeModal();return}this.state===`race`&&!this.paused&&this._togglePause(!0)}else if(e===`tvmedia`)this.state===`race`&&this._togglePause();else if(e===`mute`)(this.state===`menu`||this.state===`race`||this.state===`finished`)&&this.ui.toggleMute();else if(e===`pause`){if(this.ui.modalOpen){this.ui.closeModal();return}this.state===`race`&&this._togglePause()}else if(e===`confirm`){if(t&&t.gamepad&&this.state!==`menu`){this.state===`race`&&this.paused&&this._togglePause(!1);return}if(this.ui.modalOpen)return;this.state===`menu`?this.startRace():this.state===`race`&&this.paused?this._togglePause(!1):this.state===`finished`&&this.ui.resultsVisible&&this.startRace()}else if(!(this.state!==`race`||this.paused)){if(e===`camera`){let e=this.gameCamera.cycleMode();this.hud.feed(`CAMERA`,e,`cyan`)}else e===`reset`&&this._resetPlayerToTrack()}}_resetPlayerToTrack(){let e=this.physics,t=this.track.progress(e.x,e.z,this.segHint),n=Q(t.lateral,-3,3),r=this.track.sampleAt(t.s),i=r.x+r.nx*n,a=r.z+r.nz*n;e.setPose(i,a,r.yaw,Math.min(e.u,12)),this.segHint=t.i,this.prevS=this.track.wrapS(t.s),this.gameCamera.snapChase({x:i,z:a,yaw:r.yaw}),this.hud.feed(`CAR RESET`,`BACK ON TRACK`,`cyan`),this.driftPending=0}_loop(e){requestAnimationFrame(this._loop);let t=(e-this._last)/1e3,n=Q(t,0,.05);this._last=e,this.elapsed+=n,this._ready&&(this.tvMode&&!this.paused&&this.state!==`loading`&&this._trackTvPerformance(t),this.state===`menu`?this._updateMenu(n):this.paused?this._renderPaused(n):this.state===`countdown`?this._updateCountdown(n):this._updateRace(n))}_updateMenu(e){this._syncPlayerCarShowroom(e),this.gameCamera.updateShowroom(e,this.elapsed,this.showroom),this.env.update(e,this.camera,this.elapsed),this.effects.update(e,this.renderer.domElement.height,this.camera.fov),this.audio.updateEngine({active:!1}),this.postfx.update(e,{speed:0,nitro:0,drift:0,shake:0,vignette:.42,grain:.45}),this.postfx.render(e)}_renderPaused(e){this.postfx.update(e,{speed:0,nitro:0,drift:0,shake:0,vignette:.62,grain:.45}),this.postfx.render(e)}_updateCountdown(e){this.track,this._stateTime+=e,this.countdownTime-=e;let t=this.countdownTime,n=[3.42,2.94,2.46,1.98,1.5],r=0;for(let e of n)t<=e&&r++;r!==this._lightsOn&&(this._lightsOn=r,this.env.setStartLights(r),this.audio.playTone(280+r*22,.12,`square`,.055));let i=null;if(t<=1?i=`1`:t<=2?i=`2`:t<=3&&(i=`3`),i&&i!==this._countShown&&(this._countShown=i,this.hud.countdown(i),this.audio.countdown(!1)),t<=0){this._go();return}let a=this.input.getState(),o=1150+a.throttle*6400+Math.sin(this.elapsed*32)*55,s=this.player;s.car.update(e,{x:s.x,z:s.z,yaw:s.yaw,speed:0,steer:0,spinF:0,spinR:0,longAccel:0,latAccel:0,braking:a.handbrake||a.brake>.2,nitro:a.throttle>.9&&a.nitro,wheelspin:0,handbrake:a.handbrake});for(let t of this.aiRacers)t.update(e,{state:`countdown`});for(let t of this.trafficCars)t.update(e,{state:`countdown`});this.gameCamera.updateCountdown(e,this.elapsed,s,Q(1-t/3.55,0,1)),this.audio.updateEngine({active:!0,rpm:o,throttle:a.throttle,speedKph:0,drift:0,wheelspin:a.throttle>.75?.25:0,handbrake:a.handbrake,nitro:!1}),this.effects.update(e,this.renderer.domElement.height,this.camera.fov),this.env.update(e,this.camera,this.elapsed),this.hud.update(this._hudState()),this.postfx.update(e,{speed:0,nitro:0,drift:0,shake:0,vignette:.52+Math.sin(this.elapsed*1.4)*.03,grain:.5}),this.postfx.render(e)}_go(){if(this._goDone)return;this._goDone=!0,this.state=`race`,this.raceTime=0,this.lapStartTime=0,this._acc=0,this.env.setStartLights(0),this.hud.countdown(`GO!`,!0),this.audio.countdown(!0),this.player.car.setHeadlights(!0);let e=this.player;this.gameCamera.beginChaseBlend({x:e.x,z:e.z,yaw:e.yaw},1.05),this.hud.feed(`GREEN FLAG`,`SEND IT`,`cyan`)}_updateRace(e){let t=this.track,n=this.physics,r=this.player,i=this.state===`race`,a;for(this._stateTime+=e,i&&(this.raceTime+=e),a=i?this.input.getState():{throttle:0,brake:.35,steer:0,handbrake:!1,nitro:!1},this._acc=Math.min(this._acc+e,.1);this._acc>=C3;)n.step(C3,a),this._acc-=C3;for(let e of n.events)(e===`upshift`||e===`downshift`)&&this.audio.shift();n.events.length=0;let o=t.progress(n.x,n.z,this.segHint),s=t.lateralLimit,c=0,l=0,u=null;if(Math.abs(o.lateral)>s){let e=Q(o.lateral,-s,s);n.x=o.x+o.nx*e,n.z=o.z+o.nz*e,l=Math.sign(o.lateral),u={x:o.nx*l,z:o.nz*l},c=n.bounce(u.x,u.z,.2,.15),o=t.progress(n.x,n.z,o.i)}this.segHint=o.i;let d=t.deltaS(this.prevS,o.s);Math.abs(d)<25&&(r.totalDist+=d),this.prevS=o.s;let f=n.x+(u?u.x*.85:0),p=n.z+(u?u.z*.85:0);c>1.1?(this.effects.spawnSparks(f,.42,p,u.x,u.z,c,Q(Math.round(c*2.4),8,34)),this.gameCamera.addShake(Q(c*.028,.06,.75)),this.audio.impact(Q(c/18,.25,1.25)),this.driftPending*=.35,i&&c>5&&this.hud.feed(`BARRIER CONTACT`,`${Math.round(c*3.6)} KM/H IMPACT`,`red`)):u&&Math.abs(n.u)>7&&(this._sparkAcc+=e,this._sparkAcc>.028&&(this._sparkAcc=0,this.effects.spawnSparks(f,.36,p,u.x,u.z,Math.min(18,Math.abs(n.u)*.35),2),this.gameCamera.addShake(.025)),n.u*=Math.exp(-.55*e)),r.x=n.x,r.z=n.z,r.yaw=n.yaw;let m=this.completedLaps||0;if(i&&(m=Math.max(0,Math.floor(Math.max(0,r.totalDist)/t.length)))>this.completedLaps){let e=this.raceTime-this.lapStartTime;this.lastLap=e;let t=this.bestLap==null||e<this.bestLap;if(t&&(this.bestLap=e),this.lapStartTime=this.raceTime,this.completedLaps=m,m>=this.raceLaps)this._finishRace();else{let n=this.raceLaps-m;this.audio.lap(),n===1?this.hud.announce(`FINAL LAP`,dv(e),`orange`,2100):this.hud.announce(`LAP ${m+1} / ${this.raceLaps}`,`${t?`NEW BEST · `:``}${dv(e)}`,t?`cyan`:`orange`,1700),this.hud.feed(`LAP ${m} COMPLETE`,dv(e)+(t?` · PERSONAL BEST`:``),t?`cyan`:`orange`),this.driftBank+=this.driftPending,this.driftPending=0}}this.topSpeed=Math.max(this.topSpeed,n.speedKph);let h=!1;if(i){let t=Math.sin(n.yaw),r=Math.cos(n.yaw),i=Math.cos(n.yaw),a=-Math.sin(n.yaw),s=[...this.aiRacers,...this.trafficCars];for(let e of s){let o=e.x-n.x,s=e.z-n.z,c=o*t+s*r,l=o*i+s*a;c>5&&c<27&&Math.abs(l)<2.2&&n.speed>28&&e.speed>15&&(h=!0)}if(h&&(n.addNitro(.022*e),this.raceTime-this._lastSlipFeed>9&&(this._lastSlipFeed=this.raceTime,this.hud.feed(`SLIPSTREAM`,`NITRO REGENERATING`,`cyan`))),n.drifting&&n.speed>10)this.driftPending+=n.driftIntensity*(n.speed*3.6)*e*.72,n.addNitro(.1*n.driftIntensity*e),this.driftGrace=.6;else if(this.driftGrace>0){if(this.driftGrace-=e,this.driftGrace<=0&&this.driftPending>12){let e=Math.round(this.driftPending);this.driftBank+=this.driftPending,this.driftPending=0,this.hud.feed(`DRIFT BANKED`,`+${e} PTS`,`orange`),this.audio.driftScore(e)}else this.driftGrace<=0&&(this.driftPending=0)}t*o.tx+r*o.tz<-.25&&n.speed>4?this.wrongWayTimer+=e:this.wrongWayTimer=Math.max(0,this.wrongWayTimer-e*2.5),this.wrongWay=this.wrongWayTimer>.9,this._handleCarContacts(e,o,t,r,i,a)}this.slipstream=h;let g={s:o.s,totalDist:r.totalDist,lateral:o.lateral,speed:n.speed},_=[...this.aiRacers,...this.trafficCars,g],v={state:this.state,raceTime:this.raceTime,playerTotalDist:r.totalDist,laps:this.raceLaps,obstacles:_};for(let t of this.aiRacers)t.update(e,v);for(let t of this.trafficCars)t.update(e,v);r.car.update(e,{x:n.x,z:n.z,yaw:n.yaw,speed:n.speed,steer:n.steer,spinF:n.wheelSpinF,spinR:n.wheelSpinR,longAccel:n.longAccel,latAccel:n.latAccel,braking:i?this.physics.brake>.08||a.handbrake&&this.physics.u>3:n.speed>1.5,nitro:n.nitroActive,drift:n.drifting,wheelspin:n.wheelspin,handbrake:a.handbrake}),this.gameCamera.updateChase(e,{x:n.x,z:n.z,yaw:n.yaw,speed:n.speed,slipAngle:n.slipAngle,yawRate:n.yawRate,vx:n.vx,vz:n.vz,nitroActive:n.nitroActive,drifting:n.drifting,driftIntensity:n.driftIntensity},this.elapsed);let y=n.speed,b=Q(n.driftIntensity+n.wheelspin*.7+(a.handbrake&&y>7?.45:0),0,1.25),x=y>4&&(n.drifting||n.wheelspin>.32||a.handbrake&&y>6)&&i;if(x||!i?(r.car.rearContact(this._tmpL||=new G,this._tmpR||=new G),this.effects.updateSkid(this._tmpL,this._tmpR,x,Q(b,.3,1.15))):this.effects.updateSkid(null,null,!1,0),i&&y>4&&b>.1){let t=(30*n.driftIntensity+44*n.wheelspin+(a.handbrake&&y>6?34:0))*(this.settings.quality===`low`?.45:1);this._smokeAcc+=e*t;let i=0;for(;this._smokeAcc>=1&&i++<8;){--this._smokeAcc,r.car.rearContact(this._tmpL||=new G,this._tmpR||=new G);let e=Math.random()<.5?this._tmpL:this._tmpR,t=n.vx*.24+(Math.random()-.5)*2.2,i=n.vz*.24+(Math.random()-.5)*2.2;this.effects.spawnSmoke(e.x,.2,e.z,t,.45,i,{size0:.65+Math.random()*.35,size1:4.2+Math.random()*2.8,alpha:.32+.2*Q(b,0,1),lifeBonus:.35+n.driftIntensity*.6})}}this.effects.update(e,this.renderer.domElement.height,this.camera.fov),this.env.update(e,this.camera,this.elapsed);let S=i||this.state===`finished`;this.audio.updateEngine({active:S,rpm:n.rpm,throttle:i?this.physics.throttle:0,speedKph:n.speedKph,drift:Math.max(n.driftIntensity,n.wheelspin*.55,a.handbrake&&y>5?.3:0),wheelspin:n.wheelspin,handbrake:a.handbrake,nitro:n.nitroActive}),this.hud.update(this._hudState()),this.state===`finished`&&!this._resultsShown&&this._stateTime>1.05&&(this._resultsShown=!0,this.hud.hide(),this.ui.setTouch(!1),this.ui.showResults(this._buildResults()),this.audio.setMusicMode(`results`));let C=Q(n.speedKph/320,0,1);this.postfx.update(e,{speed:C,nitro:+!!n.nitroActive,drift:n.driftIntensity*.6,shake:this.gameCamera.shake*.7,vignette:.52,ca:1}),this.postfx.render(e)}_handleCarContacts(e,t,n,r,i,a){let o=this.physics,s=[...this.aiRacers,...this.trafficCars];for(let e of s){let t=o.x-e.x,s=o.z-e.z,c=t*t+s*s;if(c>64)continue;let l=-t*n-s*r,u=-t*i-s*a,d=Math.sin(e.yaw)*e.speed,f=Math.cos(e.yaw)*e.speed;if(Math.abs(l)<4.22&&Math.abs(u)<1.74){let t=4.22-Math.abs(l),s=1.74-Math.abs(u),c,p,m=0;if(t<s){let i=l>=0?-1:1;o.x+=n*i*(t+.03),o.z+=r*i*(t+.03),c=n*i,p=r*i;let a=(o.vx-d)*c+(o.vz-f)*p;if(a<0){m=-a;let e=1.22*m*.66;o.impulse(c*e,p*e,Math.sign(u||.001)*-.28*Q(m/10,.2,1))}this._repelOther(e,-c,-p,m)}else{let t=u>=0?-1:1;o.x+=i*t*(s+.03),o.z+=a*t*(s+.03),c=i*t,p=a*t;let n=(o.vx-d)*c+(o.vz-f)*p;if(n<0){m=-n;let e=1.18*m*.62;o.impulse(c*e,p*e,t*.42*Q(m/12,.25,1))}this._repelOther(e,-c,-p,m)}if((e._hitCd||0)<=this.raceTime){e._hitCd=this.raceTime+.6;let t=(o.x+e.x)*.5,i=(o.z+e.z)*.5,a=c||n,s=p||r,l=Math.max(m,3.5);this.effects.spawnSparks(t,.5,i,a,s,l,Q(Math.round(l*1.6),6,22)),this.gameCamera.addShake(Q(l*.035,.12,.7)),this.audio.impact(Q(l/16,.25,1.1)),this.driftPending*=.5,m>3&&this.hud.feed(`CONTACT`,e.isTraffic?`TRAFFIC — WATCH THE OUTER LANES`:`${e.tag||e.name} — TRADE PAINT`,`red`),e.isTraffic&&(e.speed=Math.max(12,e.speed-1.5))}}else if((e._nearCd||0)<=this.raceTime&&this.state===`race`){let t=Math.sqrt(c),i=(o.vx-d)*n+(o.vz-f)*r;t>2.1&&t<4.7&&i>6&&Math.abs(l)<5.2&&(e._nearCd=this.raceTime+5,this.nearMisses++,o.addNitro(.13),this.driftPending+=120,this.audio.nearMiss(),this.hud.feed(`NEAR MISS`,`NITRO +13% · +120`,`cyan`),this.raceTime-this._lastNearAnnounce>2.6&&(this._lastNearAnnounce=this.raceTime,this.hud.announce(`NEAR MISS`,`NITRO RECHARGED`,`cyan`,950)),this.gameCamera.addShake(.06))}}}_repelOther(e,t,n,r){e.isTraffic||(e.avoidShift=Q((e.avoidShift||0)-(t*e.track.sampleAt(e.totalDist).nx+n*e.track.sampleAt(e.totalDist).nz)*.9,-3.5,3.5),e.avoidTimer=Math.max(e.avoidTimer||0,.6),e.avoidSide=Math.sign(e.avoidShift)||e.avoidSide,r>4&&(e.speed*=.975))}_finishRace(){let e=this.player;e.finished=!0,e.finishTime=this.raceTime,this.playerFinished=!0,this.driftBank+=this.driftPending,this.driftPending=0,this.state=`finished`,this._stateTime=0,this._resultsShown=!1,this.ui.setTouch(!1),this.env.setStartLights(0),this.audio.finish(),this.hud.announce(`FINISH`,`CHECKERED FLAG`,`orange`,1200),this.input.setTouch(`throttle`,!1)}getStandings(){this.track.length;let e=[];e.push({name:`YOU`,tag:`YOU`,isPlayer:!0,colorHex:this.player.colorHex||`#ff6a22`,finished:!!this.player.finished,finishTime:this.player.finishTime,totalDist:this.player.totalDist,speed:this.physics.speed,bestLap:this.bestLap,grid:w3});for(let t of this.aiRacers)e.push({name:t.name,tag:t.tag,isPlayer:!1,colorHex:(a[t.paintId]||{}).color||`#cfd8e8`,finished:t.finished,finishTime:t.finishTime,totalDist:t.totalDist,speed:t.speed,bestLap:t.lapTimes.length?Math.min(...t.lapTimes):null,grid:t.gridIndex});return e.sort((e,t)=>e.finished&&t.finished?e.finishTime-t.finishTime:e.finished?-1:t.finished?1:Math.abs(t.totalDist-e.totalDist)>.001?t.totalDist-e.totalDist:(e.grid??99)-(t.grid??99)),e.forEach((e,t)=>{e.position=t+1}),e}_buildResults(){let e=this.track.length,t=this.getStandings(),n=this.raceLaps*e,r=t.map(e=>{let t=e.finishTime;if(t==null){let r=Math.max(0,n-e.totalDist);t=this.raceTime+r/Math.max(e.speed||18,18)}return{...e,estTime:t}});r.sort((e,t)=>e.estTime-t.estTime),r.forEach((e,t)=>{e.position=t+1});let i=r[0].estTime,a=r.find(e=>e.isPlayer),o=r.map(e=>({position:e.position,name:e.name,color:e.colorHex,isPlayer:e.isPlayer,time:e.estTime,gap:e.isPlayer?null:Math.max(0,e.estTime-i)}));return{position:a.position,totalRacers:r.length,laps:this.raceLaps,difficulty:this.raceDifficultyName,finishTime:a.finishTime??a.estTime,bestLap:this.bestLap,topSpeed:this.topSpeed,driftBank:this.driftBank,nearMisses:this.nearMisses,standings:o}}_hudState(){let e=this.physics,t=this.getStandings(),n=t.find(e=>e.isPlayer),r=this.state===`finished`?this.raceLaps:Q((this.completedLaps||0)+1,1,this.raceLaps);return{position:n.position,totalRacers:t.length,lap:r,laps:this.raceLaps,raceTime:this.raceTime,bestLap:this.bestLap,speedKph:e.speedKph,rpm:e.rpm,gear:e.gear,nitro:e.nitro,nitroActive:e.nitroActive,driftIntensity:e.driftIntensity,driftPending:this.driftPending,driftBank:this.driftBank,slipAngle:e.slipAngle,drifting:e.drifting||this.driftGrace>0&&this.driftPending>0,wrongWay:this.wrongWay,player:{x:e.x,z:e.z,yaw:e.yaw},ai:this.aiRacers.map(e=>({x:e.x,z:e.z,color:(a[e.paintId]||{}).color||`#fff`,finished:e.finished})),traffic:this.trafficCars.map(e=>({x:e.x,z:e.z}))}}},E3=[8,27,461],e6=class{constructor(e,t){this.game=e,this.ui=t,this._lastScopeKey=``,this._onKeyDown=e=>this._handleKeyDown(e),window.addEventListener(`keydown`,this._onKeyDown,!0),this._focusTimer=setInterval(()=>this.ensureFocus(),220),this.ensureFocus(),this._watchTimer=setInterval(()=>{if(this._gameplayActive()){let e=document.activeElement;e&&e!==document.body&&typeof e.blur==`function`&&e.blur()}},160)}destroy(){window.removeEventListener(`keydown`,this._onKeyDown,!0),clearInterval(this._focusTimer),clearInterval(this._watchTimer)}_gameplayActive(){let e=this.game;return this.ui.modalOpen||e.paused?!1:e.state===`race`||e.state===`countdown`||e.state===`finished`&&!this.ui.resultsVisible}_scope(){let e=e=>document.querySelector(e);if(this.ui.modalOpen)return e(`#modal-panel`);let t=e(`#pause`);if(t&&!t.classList.contains(`hidden`))return e(`.pause-panel`);let n=e(`#results`);return n&&!n.classList.contains(`hidden`)?e(`.results-panel`):this.game.state===`menu`?e(`#menu`):null}_items(e){return e?Array.prototype.slice.call(e.querySelectorAll(`button:not([disabled]), input[type="range"]:not([disabled])`)).filter(e=>{let t=e.getBoundingClientRect();if(t.width<2||t.height<2)return!1;let n=getComputedStyle(e);return n.visibility!==`hidden`&&n.display!==`none`&&n.pointerEvents!==`none`}):[]}_preferred(e,t){let n=t=>e.querySelector(t),r=null;return e.id===`menu`?r=n(`[data-action="start"]`):e.classList.contains(`pause-panel`)?r=n(`[data-action="resume"]`):e.classList.contains(`results-panel`)?r=n(`[data-action="again"]`):e.id===`modal-panel`&&(r=this.ui.modalType===`garage`?n(`.swatch.big.active`)||n(`.swatch.big`):this.ui.modalType===`controls`?n(`.modal-foot .btn`)||n(`button`):n(`input[type="range"]`)||n(`.seg-btn.active`)||n(`button`)),r&&t.indexOf(r)!==-1?r:t[0]||null}ensureFocus(){if(this._gameplayActive())return;let e=this._scope();if(!e)return;let t=this._items(e);if(!t.length)return;let n=document.activeElement;if(n&&e.contains(n)&&t.indexOf(n)!==-1)return;let r=this._preferred(e,t);r&&r.focus({preventScroll:!0})}_handleKeyDown(e){if(this._gameplayActive())return;let t=e.keyCode||e.which||0,n=t===37||t===38||t===39||t===40,r=t===13,i=E3.indexOf(t)!==-1;if(!n&&!r&&!i)return;let a=this._scope();if(!a)return;if(e.preventDefault(),e.stopPropagation(),i){this._back();return}let o=this._items(a);if(!o.length)return;let s=document.activeElement;if(!s||!a.contains(s)||o.indexOf(s)===-1)(s=this._preferred(a,o))&&s.focus({preventScroll:!0});else if(n){if(s.matches(`input[type="range"]`)&&(t===37||t===39)){this._adjustRange(s,t===39?5:-5);return}let e=this._pick(s,o,t);e&&e.focus({preventScroll:!0})}else if(r){if(s.matches(`input[type="range"]`)){this._adjustRange(s,10);return}s.click(),setTimeout(()=>this.ensureFocus(),40)}}_adjustRange(e,t){let n=Number(e.min||0),r=Number(e.max||100),i=Math.max(n,Math.min(r,Number(e.value)+t));e.value=String(i),e.dispatchEvent(new Event(`input`,{bubbles:!0})),e.dispatchEvent(new Event(`change`,{bubbles:!0}))}_back(){let e=this.game;if(this.ui.modalOpen){this.ui.closeModal(),setTimeout(()=>this.ensureFocus(),30);return}let t=document.querySelector(`#pause`);if(t&&!t.classList.contains(`hidden`)){e._togglePause(!1),setTimeout(()=>this.ensureFocus(),30);return}let n=document.querySelector(`#results`);if(n&&!n.classList.contains(`hidden`))e.quitToMenu(),setTimeout(()=>this.ensureFocus(),30);else if(e.state===`menu`)try{window.Hisense_exitApp?window.Hisense_exitApp():window.Hisense_App&&typeof window.Hisense_App.exit==`function`&&window.Hisense_App.exit()}catch{}}_pick(e,t,n){let r=e.getBoundingClientRect(),i=r.left+r.width/2,a=r.top+r.height/2,o=null,s=1/0;for(let c=0;c<t.length;c++){let l=t[c];if(l===e)continue;let u=l.getBoundingClientRect();if(u.width<2||u.height<2)continue;let d=u.left+u.width/2,f=u.top+u.height/2,p=d-i,m=f-a,h,g;if(n===39?(h=p,g=m):n===37?(h=-p,g=m):(h=n===40?m:-m,g=p),h<=4)continue;let _=Math.abs(g),v=n===37||n===39?!(u.top>r.bottom+6||u.bottom<r.top-6):!(u.left>r.right+6||u.right<r.left-6),y=h+_*2.35;v?y-=34:_>h*2.2&&(y+=260),_>520&&(y+=180),y<s&&(s=y,o=l)}return o}};function t6(e,t){let n=document.getElementById(`loading`);if(n){n.style.display=`flex`,n.classList.remove(`done`);let r=document.getElementById(`loading-status`),i=document.getElementById(`loading-tip`),a=document.getElementById(`loading-pct`);r&&(r.textContent=e),a&&(a.textContent=`!`),i&&(i.style.opacity=1,i.textContent=t||`WebGL2 is required. Try a recent Chrome, Edge, Firefox or Safari with hardware acceleration enabled.`)}else document.body.innerHTML=`<div style="padding:40px;color:#fff;font-family:sans-serif"><h1>${e}</h1><p>${t||``}</p></div>`}function n6(){let e=function(){let e=null;try{e=new URLSearchParams(location.search).get(`tv`)}catch{}if(e===`1`||e===`true`)return!0;if(e===`0`||e===`false`)return!1;let t=navigator.userAgent||``;if(/VIDAA|Hisense|WebExplorer|HbbTV|SmartTV/i.test(t))return!0;try{if(window.localStorage&&localStorage.getItem(`krace.tv`)===`1`)return!0}catch{}return!1}();e&&function(){let e=document.documentElement;e.classList.contains(`tv-mode`)||e.classList.add(`tv-mode`);let t=()=>{document.body&&document.body.classList.add(`tv-mode`)};document.body?t():document.addEventListener(`DOMContentLoaded`,t,{once:!0})}();let t=function(){let e={master:.85,music:.6,engine:.7,sfx:.8,difficulty:`pro`,quality:`high`,laps:3,cameraShake:!0,rain:!0,paint:`solar`,cameraMode:0};try{let t=localStorage.getItem(`krace.settings.v1`);if(t)return{...e,...JSON.parse(t)}}catch{}return e}(),n=e?function(e){let t=null;try{t=localStorage.getItem(`krace.settings.v1`)}catch{}return t||(e.quality=`medium`,e.rain=!1,e.cameraShake=!0),e}(t):t,r=document.getElementById(`ui-root`),i=document.getElementById(`hud-root`),a=document.getElementById(`game-canvas`),o,s;try{o=new _v(r,n,{}),s=new T3(a,o,n),s.hud=new Ev(i,ty)}catch(e){console.error(`[KRACE] boot failed`,e),t6(`WEBGL2 INITIALIZATION FAILED`,e&&e.message);return}window.__KRACE_UI__=o,window.__KRACE_TV_INFO__=e?function(){let e=navigator.userAgent||``,t=/Model\/([^\s;]+)/.exec(e),n=/VIDAA\/([^\s;)]+)/.exec(e);return{userAgent:e,model:t?t[1]:null,vidaa:n?n[1]:null,viewport:[window.innerWidth,window.innerHeight],pixelRatio:window.devicePixelRatio||1,webgl2:(()=>{try{return!!document.createElement(`canvas`).getContext(`webgl2`)}catch{return!1}})()}}():null,e&&(window.__KRACE_TV_INFO__.mode=`tv`,window.__KRACE_TV_INFO__.quality=n.quality),s.init().then(()=>{e&&(s.tvNav=new e6(s,o),window.__KRACE_TV__={game:s,ui:o,nav:s.tvNav,info:window.__KRACE_TV_INFO__,mode:!0})}).catch(e=>{t6(`FAILED TO LOAD HALCYON CITY`,e&&e.message)})}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,n6):n6();