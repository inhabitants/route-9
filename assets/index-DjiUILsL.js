(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ph="188",Up=0,Eu=1,Fp=2,Tr=1,Op=2,vr=3,Vs=0,Bi=1,mn=2,Fa=0,Ar=1,Ec=2,Tu=3,Au=4,Gp=5,Ia=100,Bp=101,Hp=102,Kp=103,Wp=104,Vp=200,Xp=201,jp=202,Yp=203,Of=204,Gf=205,Zp=206,qp=207,$p=208,Qp=209,Jp=210,tm=211,em=212,im=213,nm=214,Tc=0,Ac=1,Lc=2,Rr=3,Cc=4,Rc=5,Dc=6,Nc=7,kh=0,sm=1,am=2,Kn=0,Bf=1,Hf=2,Kf=3,Wf=4,Vf=5,Xf=6,jf=7,Yf=300,Rs=301,Xs=302,Do=303,No=304,Dr=1e3,os=1001,Ic=1002,Xe=1003,El=1004,Lu=1005,pi=1006,rm=1007,js=1008,$i=1009,Zf=1010,qf=1011,Nr=1012,zh=1013,Wn=1014,Qi=1015,Rn=1016,Uh=1017,Fh=1018,Ha=1020,$f=35902,Qf=35899,Jf=1021,t0=1022,Tn=1023,us=1026,rs=1027,Oh=1028,Gh=1029,Ys=1030,Bh=1031,Hh=1033,Io=33776,Po=33777,ko=33778,zo=33779,Pc=35840,kc=35841,zc=35842,Uc=35843,Fc=36196,Oc=37492,Gc=37496,Bc=37488,Hc=37489,jo=37490,Kc=37491,Wc=37808,Vc=37809,Xc=37810,jc=37811,Yc=37812,Zc=37813,qc=37814,$c=37815,Qc=37816,Jc=37817,th=37818,eh=37819,ih=37820,nh=37821,sh=36492,ah=36494,rh=36495,oh=36283,lh=36284,Yo=36285,ch=36286,om=3200,Zo=0,lm=1,Ss="",Ci="srgb",qo="srgb-linear",$o="linear",Se="srgb",Tl=7680,cm=519,hm=512,um=513,dm=514,e0=515,fm=516,pm=517,i0=518,n0=519,s0=35044,mm=35048,Cu="300 es",An=2e3,Ir=2001;function gm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Qo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xm(){const s=Qo("canvas");return s.style.display="block",s}const Ru={};function Jo(...s){const t="THREE."+s.shift();console.log(t,...s)}function a0(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Zt(...s){s=a0(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ge(...s){s=a0(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ls(...s){const t=s.join(" ");t in Ru||(Ru[t]=!0,Zt(...s))}function Mm(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const vm={[Tc]:Tc,[Lc]:Dc,[Cc]:Cc,[Rr]:Rc,[Ac]:Ac,[Dc]:Lc,[Nc]:Nc,[Rc]:Rr};class $s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const Mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Al=Math.PI/180,hh=180/Math.PI;function Qs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mi[s&255]+Mi[s>>8&255]+Mi[s>>16&255]+Mi[s>>24&255]+"-"+Mi[t&255]+Mi[t>>8&255]+"-"+Mi[t>>16&15|64]+Mi[t>>24&255]+"-"+Mi[e&63|128]+Mi[e>>8&255]+"-"+Mi[e>>16&255]+Mi[e>>24&255]+Mi[i&255]+Mi[i>>8&255]+Mi[i>>16&255]+Mi[i>>24&255]).toLowerCase()}function ce(s,t,e){return Math.max(t,Math.min(e,s))}function wm(s,t){return(s%t+t)%t}function Ll(s,t,e){return(1-e)*s+e*t}function uh(s){return Math.pow(2,Math.floor(Math.log2(s)))}function fl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function r0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function o0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}class qt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=a[r+0],d=a[r+1],x=a[r+2],v=a[r+3];if(f!==v||l!==u||c!==d||h!==x){let g=l*u+c*d+h*x+f*v;g<0&&(u=-u,d=-d,x=-x,v=-v,g=-g);let p=1-o;if(g<.9995){const w=Math.acos(g),m=Math.sin(w);p=Math.sin(p*w)/m,o=Math.sin(o*w)/m,l=l*p+u*o,c=c*p+d*o,h=h*p+x*o,f=f*p+v*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+x*o,f=f*p+v*o;const w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=a[r],u=a[r+1],d=a[r+2],x=a[r+3];return t[e]=o*x+h*f+l*d-c*u,t[e+1]=l*x+h*u+c*f-o*d,t[e+2]=c*x+h*d+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(a/2),u=l(i/2),d=l(n/2),x=l(a/2);switch(r){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(r-n)*d}else if(i>o&&i>f){const d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(a+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-i-f);this._w=(a-c)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-o);this._w=(r-n)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+n*c-a*l,this._y=n*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-n*o,this._w=r*h-i*o-n*l-a*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*n-o*i),h=2*(o*e-a*n),f=2*(a*i-r*e);return this.x=e+l*c+r*f-o*h,this.y=i+l*h+o*c-a*f,this.z=n+l*f+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cl=new k,Du=new Ye;class $t{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c)}set(t,e,i,n,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],x=i[8],v=n[0],g=n[3],p=n[6],w=n[1],m=n[4],b=n[7],A=n[2],y=n[5],M=n[8];return a[0]=r*v+o*w+l*A,a[3]=r*g+o*m+l*y,a[6]=r*p+o*b+l*M,a[1]=c*v+h*w+f*A,a[4]=c*g+h*m+f*y,a[7]=c*p+h*b+f*M,a[2]=u*v+d*w+x*A,a[5]=u*g+d*m+x*y,a[8]=u*p+d*b+x*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*a*h+i*o*l+n*a*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*r-o*c,u=o*l-h*a,d=c*a-r*l,x=e*f+i*u+n*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return t[0]=f*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*r)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*a-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-n*c,n*l,-n*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rl=new $t,Nu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bm(){const s={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Se&&(n.r=cs(n.r),n.g=cs(n.g),n.b=cs(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Se&&(n.r=Oa(n.r),n.g=Oa(n.g),n.b=Oa(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ss?$o:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[qo]:{primaries:t,whitePoint:i,transfer:$o,toXYZ:Nu,fromXYZ:Iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:Nu,fromXYZ:Iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),s}const he=bm();function cs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Oa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let fa;class ym{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fa===void 0&&(fa=Qo("canvas")),fa.width=t.width,fa.height=t.height;const n=fa.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=fa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=cs(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cs(e[i]/255)*255):e[i]=cs(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Sm=0;class Kh{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(Dl(n[r].image)):a.push(Dl(n[r]))}else a=Dl(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function Dl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ym.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let _m=0;const Nl=new k;class mi extends $s{constructor(t=mi.DEFAULT_IMAGE,e=mi.DEFAULT_MAPPING,i=os,n=os,a=pi,r=js,o=Tn,l=$i,c=mi.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Qs(),this.name="",this.source=new Kh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dr:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dr:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=Yf;mi.DEFAULT_ANISOTROPY=1;class De{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ce(t.w,-1,1);this.w=2*Math.acos(e);const i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const m=(c+1)/2,b=(d+1)/2,A=(p+1)/2,y=(h+u)/4,M=(f+v)/4,_=(x+g)/4;return m>b&&m>A?m<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(m),n=y/i,a=M/i):b>A?b<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(b),i=y/n,a=_/n):A<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(A),i=M/a,n=_/a),this.set(i,n,a,e),this}let w=Math.sqrt((g-x)*(g-x)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(g-x)/w,this.y=(f-v)/w,this.z=(u-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Em extends $s{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];const n=i.count;for(let a=0;a<n;a++)this.textures[a]=new mi({width:t,height:e,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Kh(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Em{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class l0 extends mi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tm extends mi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class jt{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,a,r,o,l,c,h,f,u,d,x,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c,h,f,u,d,x,v,g)}set(t,e,i,n,a,r,o,l,c,h,f,u,d,x,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=x,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/pa.setFromMatrixColumn(t,0).length(),a=1/pa.setFromMatrixColumn(t,1).length(),r=1/pa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const u=r*h,d=r*f,x=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+x*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=x+d*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,x=c*h,v=c*f;e[0]=u+v*o,e[4]=x*o-d,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-o,e[2]=d*o-x,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,x=c*h,v=c*f;e[0]=u-v*o,e[4]=-r*f,e[8]=x+d*o,e[1]=d+x*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,d=r*f,x=o*h,v=o*f;e[0]=l*h,e[4]=x*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,d=r*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=x*f+d,e[1]=f,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+x,e[10]=u-v*f}else if(t.order==="XZY"){const u=r*l,d=r*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=r*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Am,t,Lm)}lookAt(t,e,i){const n=this.elements;return Xi.subVectors(t,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),ps.crossVectors(i,Xi),ps.lengthSq()===0&&(Math.abs(i.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),ps.crossVectors(i,Xi)),ps.normalize(),Kr.crossVectors(Xi,ps),n[0]=ps.x,n[4]=Kr.x,n[8]=Xi.x,n[1]=ps.y,n[5]=Kr.y,n[9]=Xi.y,n[2]=ps.z,n[6]=Kr.z,n[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],x=i[2],v=i[6],g=i[10],p=i[14],w=i[3],m=i[7],b=i[11],A=i[15],y=n[0],M=n[4],_=n[8],R=n[12],L=n[1],N=n[5],U=n[9],P=n[13],B=n[2],W=n[6],J=n[10],X=n[14],Q=n[3],Z=n[7],at=n[11],_t=n[15];return a[0]=r*y+o*L+l*B+c*Q,a[4]=r*M+o*N+l*W+c*Z,a[8]=r*_+o*U+l*J+c*at,a[12]=r*R+o*P+l*X+c*_t,a[1]=h*y+f*L+u*B+d*Q,a[5]=h*M+f*N+u*W+d*Z,a[9]=h*_+f*U+u*J+d*at,a[13]=h*R+f*P+u*X+d*_t,a[2]=x*y+v*L+g*B+p*Q,a[6]=x*M+v*N+g*W+p*Z,a[10]=x*_+v*U+g*J+p*at,a[14]=x*R+v*P+g*X+p*_t,a[3]=w*y+m*L+b*B+A*Q,a[7]=w*M+m*N+b*W+A*Z,a[11]=w*_+m*U+b*J+A*at,a[15]=w*R+m*P+b*X+A*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],x=t[3],v=t[7],g=t[11],p=t[15],w=l*d-c*u,m=o*d-c*f,b=o*u-l*f,A=r*d-c*h,y=r*u-l*h,M=r*f-o*h;return e*(v*w-g*m+p*b)-i*(x*w-g*A+p*y)+n*(x*m-v*A+p*M)-a*(x*b-v*y+g*M)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-i*(a*h-o*l)+n*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],x=t[12],v=t[13],g=t[14],p=t[15],w=e*o-i*r,m=e*l-n*r,b=e*c-a*r,A=i*l-n*o,y=i*c-a*o,M=n*c-a*l,_=h*v-f*x,R=h*g-u*x,L=h*p-d*x,N=f*g-u*v,U=f*p-d*v,P=u*p-d*g,B=w*P-m*U+b*N+A*L-y*R+M*_;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/B;return t[0]=(o*P-l*U+c*N)*W,t[1]=(n*U-i*P-a*N)*W,t[2]=(v*M-g*y+p*A)*W,t[3]=(u*y-f*M-d*A)*W,t[4]=(l*L-r*P-c*R)*W,t[5]=(e*P-n*L+a*R)*W,t[6]=(g*b-x*M-p*m)*W,t[7]=(h*M-u*b+d*m)*W,t[8]=(r*U-o*L+c*_)*W,t[9]=(i*L-e*U-a*_)*W,t[10]=(x*y-v*b+p*w)*W,t[11]=(f*b-h*y-d*w)*W,t[12]=(o*R-r*N-l*_)*W,t[13]=(e*N-i*R+n*_)*W,t[14]=(v*m-x*A-g*w)*W,t[15]=(h*A-f*m+u*w)*W,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*r,0,c*l-n*o,h*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,f=o+o,u=a*c,d=a*h,x=a*f,v=r*h,g=r*f,p=o*f,w=l*c,m=l*h,b=l*f,A=i.x,y=i.y,M=i.z;return n[0]=(1-(v+p))*A,n[1]=(d+b)*A,n[2]=(x-m)*A,n[3]=0,n[4]=(d-b)*y,n[5]=(1-(u+p))*y,n[6]=(g+w)*y,n[7]=0,n[8]=(x+m)*M,n[9]=(g-w)*M,n[10]=(1-(u+v))*M,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let r=pa.set(n[0],n[1],n[2]).length();const o=pa.set(n[4],n[5],n[6]).length(),l=pa.set(n[8],n[9],n[10]).length();a<0&&(r=-r),vn.copy(this);const c=1/r,h=1/o,f=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,e.setFromRotationMatrix(vn),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,n,a,r,o=An,l=!1){const c=this.elements,h=2*a/(e-t),f=2*a/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let x,v;if(l)x=a/(r-a),v=r*a/(r-a);else if(o===An)x=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===Ir)x=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=An,l=!1){const c=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n);let x,v;if(l)x=1/(r-a),v=r/(r-a);else if(o===An)x=-2/(r-a),v=-(r+a)/(r-a);else if(o===Ir)x=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const pa=new k,vn=new jt,Am=new k(0,0,0),Lm=new k(1,1,1),ps=new k,Kr=new k,Xi=new k,Pu=new jt,ku=new Ye;class ci{constructor(t=0,e=0,i=0,n=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ku.setFromEuler(this),this.setFromQuaternion(ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class Wh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cm=0;const zu=new k,ma=new Ye,qn=new jt,Wr=new k,rr=new k,Rm=new k,Dm=new Ye,Uu=new k(1,0,0),Fu=new k(0,1,0),Ou=new k(0,0,1),Gu={type:"added"},Nm={type:"removed"},ga={type:"childadded",child:null},Il={type:"childremoved",child:null};let Pl=!0,kl=!0;class Di extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Di.DEFAULT_UP.clone();const t=new k,e=new ci,i=new Ye,n=new k(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new $t}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Pl,this.matrixWorldAutoUpdate=kl,this.matrixWorldNeedsUpdate=!1,this.layers=new Wh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ma.setFromAxisAngle(t,e),this.quaternion.multiply(ma),this}rotateOnWorldAxis(t,e){return ma.setFromAxisAngle(t,e),this.quaternion.premultiply(ma),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Fu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Fu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wr.copy(t):Wr.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(rr,Wr,this.up):qn.lookAt(Wr,rr,this.up),this.quaternion.setFromRotationMatrix(qn),n&&(qn.extractRotation(n.matrixWorld),ma.setFromRotationMatrix(qn),this.quaternion.premultiply(ma.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),ga.child=t,this.dispatchEvent(ga),ga.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nm),Il.child=t,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),ga.child=t,this.dispatchEvent(ga),ga.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*n,a[13]+=i-a[1]*e-a[5]*i-a[9]*n,a[14]+=n-a[2]*e-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),u=r(t.skeletons),d=r(t.animations),x=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=n,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl=t}}Di.DEFAULT_UP=new k(0,1,0);class gn extends Di{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Im={type:"move"};class zl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const c0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Ul(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=wm(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=Ul(r,a,t+1/3),this.g=Ul(r,a,t),this.b=Ul(r,a,t-1/3)}return he.colorSpaceToWorking(this,n),this}setStyle(t,e=Ci){function i(a){a!==void 0&&parseFloat(a)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ci){const i=c0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Oa(t.r),this.g=Oa(t.g),this.b=Oa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ci){return he.workingToColorSpace(vi.copy(this),t),Math.round(ce(vi.r*255,0,255))*65536+Math.round(ce(vi.g*255,0,255))*256+Math.round(ce(vi.b*255,0,255))}getHexString(t=Ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(vi.copy(this),e);const i=vi.r,n=vi.g,a=vi.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case i:l=(n-a)/f+(n<a?6:0);break;case n:l=(a-i)/f+2;break;case a:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(vi.copy(this),e),t.r=vi.r,t.g=vi.g,t.b=vi.b,t}getStyle(t=Ci){he.workingToColorSpace(vi.copy(this),t);const e=vi.r,i=vi.g,n=vi.b;return t!==Ci?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(ks),wn.s===0&&(wn.h=ks.h),ks.s===0&&(ks.h=wn.h);const i=Ll(wn.h,ks.h,e),n=Ll(wn.s,ks.s,e),a=Ll(wn.l,ks.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vi=new Wt;Wt.NAMES=c0;class h0 extends Di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const bn=new k,$n=new k,Fl=new k,Qn=new k,xa=new k,Ma=new k,Bu=new k,Ol=new k,Gl=new k,Bl=new k,Hl=new De,Kl=new De,Wl=new De;class _s{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),bn.subVectors(t,e),n.cross(bn);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){bn.subVectors(n,e),$n.subVectors(i,e),Fl.subVectors(t,e);const r=bn.dot(bn),o=bn.dot($n),l=bn.dot(Fl),c=$n.dot($n),h=$n.dot(Fl),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,x=(r*h-o*l)*u;return a.set(1-d-x,x,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,i,n,a,r,o,l){return this.getBarycoord(t,e,i,n,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Qn.x),l.addScaledVector(r,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(t,e,i,n,a,r){return Hl.setScalar(0),Kl.setScalar(0),Wl.setScalar(0),Hl.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,i),Wl.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Hl,a.x),r.addScaledVector(Kl,a.y),r.addScaledVector(Wl,a.z),r}static isFrontFacing(t,e,i,n){return bn.subVectors(i,e),$n.subVectors(t,e),bn.cross($n).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),bn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return _s.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return _s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;xa.subVectors(n,i),Ma.subVectors(a,i),Ol.subVectors(t,i);const l=xa.dot(Ol),c=Ma.dot(Ol);if(l<=0&&c<=0)return e.copy(i);Gl.subVectors(t,n);const h=xa.dot(Gl),f=Ma.dot(Gl);if(h>=0&&f<=h)return e.copy(n);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(xa,r);Bl.subVectors(t,a);const d=xa.dot(Bl),x=Ma.dot(Bl);if(x>=0&&d<=x)return e.copy(a);const v=d*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Ma,o);const g=h*x-d*f;if(g<=0&&f-h>=0&&d-x>=0)return Bu.subVectors(a,n),o=(f-h)/(f-h+(d-x)),e.copy(n).addScaledVector(Bu,o);const p=1/(g+v+u);return r=v*p,o=u*p,e.copy(i).addScaledVector(xa,r).addScaledVector(Ma,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Js{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,yn):yn.fromBufferAttribute(a,r),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vr.copy(i.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(or),Xr.subVectors(this.max,or),va.subVectors(t.a,or),wa.subVectors(t.b,or),ba.subVectors(t.c,or),!Vl(Pm,va,wa,ba,Xr)))return!1;ms.subVectors(wa,va),gs.subVectors(ba,wa),zs.subVectors(va,ba);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-zs.z,zs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,zs.z,0,-zs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-zs.y,zs.x,0];return Vl(e,va,wa,ba,Xr)?(jr.crossVectors(ms,gs),e=[jr.x,jr.y,jr.z],Vl(e,va,wa,ba,Xr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Jn=[new k,new k,new k,new k,new k,new k,new k,new k],yn=new k,Vr=new Js,va=new k,wa=new k,ba=new k,ms=new k,gs=new k,zs=new k,or=new k,Xr=new k,jr=new k,Us=new k,Pm=[1,0,0,0,1,0,0,0,1];function Vl(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){Us.fromArray(s,a);const o=n.x*Math.abs(Us.x)+n.y*Math.abs(Us.y)+n.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const $e=new k,Yr=new qt;let km=0;class ei extends $s{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=s0,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=t!==void 0?fl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):r0(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):o0(t,this.array)}}class pl extends ei{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Vh extends ei{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ue extends ei{constructor(t,e,i){super(new Float32Array(t),e,i)}}const zm=new Js,lr=new k,Xl=new k;class ta{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):zm.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);const e=lr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(lr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Xl)),this.expandByPoint(lr.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Um=0;const an=new jt,jl=new Di,ya=new k,ji=new Js,cr=new Js,Pn=new k,Zr=new k,qr=new k;class Ge extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gm(t)?Vh:pl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new $t().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,i){return an.makeTranslation(t,e,i),this.applyMatrix4(an),this}scale(t,e,i){return an.makeScale(t,e,i),this.applyMatrix4(an),this}lookAt(t){return jl.lookAt(t),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ya).negate(),this.translate(ya.x,ya.y,ya.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ue(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];ji.setFromBufferAttribute(a),this.morphTargetsRelative?(Zr.addVectors(this.boundingBox.min,ji.min),qr.addVectors(this.boundingBox.max,ji.max),this.boundingBox.expandByPoint(Zr),this.boundingBox.expandByPoint(qr)):(this.boundingBox.expandByPoint(ji.min),this.boundingBox.expandByPoint(ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ta);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if(ji.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Zr.addVectors(ji.min,cr.min),qr.addVectors(ji.max,cr.max),ji.expandByPoint(Zr),ji.expandByPoint(qr)):(ji.expandByPoint(cr.min),ji.expandByPoint(cr.max))}ji.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)Pn.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(Pn));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pn.fromBufferAttribute(o,c),l&&(ya.fromBufferAttribute(t,c),Pn.add(ya)),n=Math.max(n,i.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new k,l[R]=new k;const h=new k,f=new k,u=new k,d=new qt,x=new qt,v=new qt,g=new k,p=new k;function w(R,L,N){c[R]=c[L]=c[N]=1,h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,L),u.fromBufferAttribute(i,N),d.fromBufferAttribute(a,R),x.fromBufferAttribute(a,L),v.fromBufferAttribute(a,N),f.sub(h),u.sub(h),x.sub(d),v.sub(d);const U=1/(x.x*v.y-v.x*x.y);isFinite(U)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(U),p.copy(u).multiplyScalar(x.x).addScaledVector(f,-v.x).multiplyScalar(U),o[R].add(g),o[L].add(g),o[N].add(g),l[R].add(p),l[L].add(p),l[N].add(p))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let R=0,L=m.length;R<L;++R){const N=m[R],U=N.start,P=N.count;for(let B=U,W=Math.min(t.count,U+P);B<W;B+=3)w(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const b=new k,A=new k,y=new k,M=new k;function _(R){y.fromBufferAttribute(n,R),M.copy(y);const L=o[R];b.copy(L),b.sub(y.multiplyScalar(y.dot(L))).normalize(),b.lengthSq()===0&&(Math.abs(M.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(M,b).normalize()),A.crossVectors(M,L);const U=A.dot(l[R])<0?-1:1;r.setXYZW(R,b.x,b.y,b.z,U)}for(let R=0,L=i.count;R<L;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ei(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const n=new k,a=new k,r=new k,o=new k,l=new k,c=new k,h=new k,f=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){const x=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,x),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,a),f.subVectors(n,a),h.cross(f),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),f.subVectors(n,a),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,x=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[x++]=c[d++]}return new ei(u,h,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],f=a[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=s0,this.updateRanges=[],this.version=0,this.uuid=Qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,a=this.stride;n<a;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Hu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Hu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Hu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Qs()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Ti=new k;class Xh{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?fl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix4(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ti.fromBufferAttribute(this,e),Ti.applyNormalMatrix(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ti.fromBufferAttribute(this,e),Ti.transformDirection(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){Jo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return new ei(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xh(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Jo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):r0(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):o0(t,this.data.array)}}const Yl=new k,Om=new k,Gm=new $t;class as{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Yl.subVectors(i,e).cross(Om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(Yl),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Gm.getNormalMatrix(t),n=this.coplanarPoint(Yl).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Bm=0;class ea extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Ar,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Of,this.blendDst=Gf,this.blendEquation=Ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new as().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ts=new k,Zl=new k,$r=new k,Qr=new k;class jh{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Zl.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),Qr.copy(this.origin).sub(Zl);const a=t.distanceTo(e)*.5,r=-this.direction.dot($r),o=Qr.dot(this.direction),l=-Qr.dot($r),c=Qr.lengthSq(),h=Math.abs(1-r*r);let f,u,d,x;if(h>0)if(f=r*l-o,u=r*o-l,x=a*h,f>=0)if(u>=-x)if(u<=x){const v=1/h;f*=v,u*=v,d=f*(f+r*u+2*o)+u*(r*f+u+2*l)+c}else u=a,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;else u=-a,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-r*a+o)),u=f>0?-a:Math.min(Math.max(-a,-l),a),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(f=Math.max(0,-(r*a+o)),u=f>0?a:Math.min(Math.max(-a,-l),a),d=-f*f+u*(u+2*l)+c);else u=r>0?-a:a,f=Math.max(0,-(r*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Zl).addScaledVector($r,u),d}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);const i=ts.dot(this.direction),n=ts.dot(ts)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,i,n,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-r.x,u=t.y-r.y,d=t.z-r.z,x=e.x-r.x,v=e.y-r.y,g=e.z-r.z,p=i.x-r.x,w=i.y-r.y,m=i.z-r.z,b=Math.abs(l),A=Math.abs(c),y=Math.abs(h);let M,_,R,L,N,U,P,B,W,J,X,Q;if(b>=A&&b>=y?(R=l,U=f,W=x,Q=p,l>=0?(M=c,_=h,L=u,N=d,P=v,B=g,J=w,X=m):(M=h,_=c,L=d,N=u,P=g,B=v,J=m,X=w)):A>=y?(R=c,U=u,W=v,Q=w,c>=0?(M=h,_=l,L=d,N=f,P=g,B=x,J=m,X=p):(M=l,_=h,L=f,N=d,P=x,B=g,J=p,X=m)):(R=h,U=d,W=g,Q=m,h>=0?(M=l,_=c,L=f,N=u,P=x,B=v,J=p,X=w):(M=c,_=l,L=u,N=f,P=v,B=x,J=w,X=p)),R===0)return null;const Z=M/R,at=_/R,_t=1/R,At=L-Z*U,ee=N-at*U,it=P-Z*W,mt=B-at*W,wt=J-Z*Q,kt=X-at*Q,ct=wt*mt-kt*it,Vt=At*kt-ee*wt,ke=it*ee-mt*At;if(n){if(ct<0||Vt<0||ke<0)return null}else if((ct<0||Vt<0||ke<0)&&(ct>0||Vt>0||ke>0))return null;const zt=ct+Vt+ke;if(zt===0)return null;const de=_t*(ct*U+Vt*W+ke*Q);return(zt>0?de<0:de>0)?null:this.at(de/zt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hs extends ea{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ku=new jt,Fs=new jh,Jr=new ta,Wu=new k,to=new k,eo=new k,io=new k,Vu=new k,Xu=new k,ju=new k,no=new qt,so=new qt,ao=new qt,ql=new De,ro=new De,Yu=new k,oo=new k;class pe extends Di{constructor(t=new Ge,e=new hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){const n=this.geometry,a=n.attributes[t],r=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(r&&l){ro.setScalar(0);for(let c=0,h=r.length;c<h;c++){const f=l[c];f!==0&&(ql.fromBufferAttribute(r[c],e),o?ro.addScaledVector(ql,f):ro.addScaledVector(ql.sub(i),f))}i.add(ro)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(a),Fs.copy(t.ray).recast(t.near),!(Jr.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Jr,Wu)===null||Fs.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Ku.copy(a).invert(),Fs.copy(t.ray).applyMatrix4(Ku),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,v=u.length;x<v;x++){const g=u[x],p=r[g.materialIndex],w=Math.max(g.start,d.start),m=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=w,A=m;b<A;b+=3){const y=o.getX(b),M=o.getX(b+1),_=o.getX(b+2);n=lo(this,p,t,i,c,h,f,y,M,_),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const x=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=x,p=v;g<p;g+=3){const w=o.getX(g),m=o.getX(g+1),b=o.getX(g+2);n=lo(this,r,t,i,c,h,f,w,m,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,v=u.length;x<v;x++){const g=u[x],p=r[g.materialIndex],w=Math.max(g.start,d.start),m=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=w,A=m;b<A;b+=3){const y=b,M=b+1,_=b+2;n=lo(this,p,t,i,c,h,f,y,M,_),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const x=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=x,p=v;g<p;g+=3){const w=g,m=g+1,b=g+2;n=lo(this,r,t,i,c,h,f,w,m,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Hm(s,t,e,i,n,a,r,o){let l;if(t.side===Bi?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,t.side===Vs,o),l===null)return null;oo.copy(o),oo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:s}}function lo(s,t,e,i,n,a,r,o,l,c){s.getVertexAttribute("position",o,to),s.getVertexAttribute("position",l,eo),s.getVertexAttribute("position",c,io);const h=Hm(s,t,e,i,to,eo,io,Yu);if(h){const f=new k;_s.getBarycoord(Yu,to,eo,io,f),n&&(s.getVertexAttribute("uv",o,no),s.getVertexAttribute("uv",l,so),s.getVertexAttribute("uv",c,ao),h.uv=new qt().addScaledVector(no,f.x).addScaledVector(so,f.y).addScaledVector(ao,f.z)),a&&(s.getVertexAttribute("uv1",o,no),s.getVertexAttribute("uv1",l,so),s.getVertexAttribute("uv1",c,ao),h.uv1=new qt().addScaledVector(no,f.x).addScaledVector(so,f.y).addScaledVector(ao,f.z)),r&&(s.getVertexAttribute("normal",o,Vu),s.getVertexAttribute("normal",l,Xu),s.getVertexAttribute("normal",c,ju),h.normal=new k().addScaledVector(Vu,f.x).addScaledVector(Xu,f.y).addScaledVector(ju,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new k,materialIndex:0};_s.getNormal(to,eo,io,u.normal),h.face=u,h.barycoord=f}return h}class Km extends Di{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ml extends mi{constructor(t=null,e=1,i=1,n,a,r,o,l,c=Xe,h=Xe,f,u){super(null,r,o,l,c,h,n,a,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pr extends ei{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Sa=new jt,Zu=new jt,co=[],qu=new Js,Wm=new jt,hr=new pe,ur=new ta;class Oi extends pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Wm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Js),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sa),qu.copy(t.boundingBox).applyMatrix4(Sa),this.boundingBox.union(qu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ta),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sa),ur.copy(t.boundingSphere).applyMatrix4(Sa),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(i),t.ray.intersectsSphere(ur)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Sa),Zu.multiplyMatrices(i,Sa),hr.matrixWorld=Zu,hr.raycast(t,co);for(let r=0,o=co.length;r<o;r++){const l=co[r];l.instanceId=a,l.object=this,e.push(l)}co.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ml(new Float32Array(n*this.count),n,this.count,Oh,Qi));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Os=new ta,Vm=new qt(.5,.5),ho=new k;class Ka{constructor(t=new as,e=new as,i=new as,n=new as,a=new as,r=new as){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=An,i=!1){const n=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],f=a[5],u=a[6],d=a[7],x=a[8],v=a[9],g=a[10],p=a[11],w=a[12],m=a[13],b=a[14],A=a[15];if(n[0].setComponents(c-r,d-h,p-x,A-w).normalize(),n[1].setComponents(c+r,d+h,p+x,A+w).normalize(),n[2].setComponents(c+o,d+f,p+v,A+m).normalize(),n[3].setComponents(c-o,d-f,p-v,A-m).normalize(),i)n[4].setComponents(l,u,g,b).normalize(),n[5].setComponents(c-l,d-u,p-g,A-b).normalize();else if(n[4].setComponents(c-l,d-u,p-g,A-b).normalize(),e===An)n[5].setComponents(c+l,d+u,p+g,A+b).normalize();else if(e===Ir)n[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);const e=Vm.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ho.x=n.normal.x>0?t.max.x:t.min.x,ho.y=n.normal.y>0?t.max.y:t.min.y,ho.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $u=new jt;class Yh{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const a=e[n];$u.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ka),i[n].setFromProjectionMatrix($u,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ka),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new Yh().copy(this)}}class Xm extends ea{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Qu=new jt,dh=new jh,uo=new ta,fo=new k;class u0 extends Di{constructor(t=new Ge,e=new Xm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(n),uo.radius+=a,t.ray.intersectsSphere(uo)===!1)return;Qu.copy(n).invert(),dh.copy(t.ray).applyMatrix4(Qu);const o=a/n.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let x=u,v=d;x<v;x++){const g=c.getX(x);fo.fromBufferAttribute(f,g),Ju(fo,g,l,n,t,e,this)}}else{const u=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let x=u,v=d;x<v;x++)fo.fromBufferAttribute(f,x),Ju(fo,x,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ju(s,t,e,i,n,a,r){const o=dh.distanceSqToPoint(s);if(o<e){const l=new k;dh.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class d0 extends mi{constructor(t=[],e=Rs,i,n,a,r,o,l,c,h){super(t,e,i,n,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class f0 extends mi{constructor(t,e,i,n,a,r,o,l,c){super(t,e,i,n,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wa extends mi{constructor(t,e,i=Wn,n,a,r,o=Xe,l=Xe,c,h=us,f=1){if(h!==us&&h!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,n,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class p0 extends Wa{constructor(t,e=Wn,i=Rs,n,a,r=Xe,o=Xe,l,c=us){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,a,r,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class m0 extends mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Vn extends Ge{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],f=[];let u=0,d=0;x("z","y","x",-1,-1,i,e,t,r,a,0),x("z","y","x",1,-1,i,e,-t,r,a,1),x("x","z","y",1,1,t,i,e,n,r,2),x("x","z","y",1,-1,t,i,-e,n,r,3),x("x","y","z",1,-1,t,e,i,n,a,4),x("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(f,2));function x(v,g,p,w,m,b,A,y,M,_,R){const L=b/M,N=A/_,U=b/2,P=A/2,B=y/2,W=M+1,J=_+1;let X=0,Q=0;const Z=new k;for(let at=0;at<J;at++){const _t=at*N-P;for(let At=0;At<W;At++){const ee=At*L-U;Z[v]=ee*w,Z[g]=_t*m,Z[p]=B,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[p]=y>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(At/M),f.push(1-at/_),X+=1}}for(let at=0;at<_;at++)for(let _t=0;_t<M;_t++){const At=u+_t+W*at,ee=u+_t+W*(at+1),it=u+(_t+1)+W*(at+1),mt=u+(_t+1)+W*at;l.push(At,ee,mt),l.push(ee,it,mt),Q+=6}o.addGroup(d,Q,R),d+=Q,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Zh extends Ge{constructor(t=1,e=1,i=4,n=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:a},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),a=Math.max(1,Math.floor(a));const r=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,x=i*2+a,v=n+1,g=new k,p=new k;for(let w=0;w<=x;w++){let m=0,b=0,A=0,y=0;if(w<=i){const R=w/i,L=R*Math.PI/2;b=-h-t*Math.cos(L),A=t*Math.sin(L),y=-t*Math.cos(L),m=R*f}else if(w<=i+a){const R=(w-i)/a;b=-h+R*e,A=t,y=0,m=f+R*u}else{const R=(w-i-a)/i,L=R*Math.PI/2;b=h+t*Math.sin(L),A=t*Math.cos(L),y=t*Math.sin(L),m=f+u+R*f}const M=Math.max(0,Math.min(1,m/d));let _=0;w===0?_=-.5/n:w===x&&(_=.5/n);for(let R=0;R<=n;R++){const L=R/n,N=L*Math.PI*2,U=Math.sin(N),P=Math.cos(N);p.x=-A*P,p.y=b,p.z=A*U,o.push(p.x,p.y,p.z),g.set(-A*P,y,A*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(L+_,M)}if(w>0){const R=(w-1)*v;for(let L=0;L<n;L++){const N=R+L,U=R+L+1,P=w*v+L,B=w*v+L+1;r.push(N,U,P),r.push(U,B,P)}}}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zh(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class gl extends Ge{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),a=Math.floor(a);const h=[],f=[],u=[],d=[];let x=0;const v=[],g=i/2;let p=0;w(),r===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(h),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(d,2));function w(){const b=new k,A=new k;let y=0;const M=(e-t)/i;for(let _=0;_<=a;_++){const R=[],L=_/a,N=L*(e-t)+t;for(let U=0;U<=n;U++){const P=U/n,B=P*l+o,W=Math.sin(B),J=Math.cos(B);A.x=N*W,A.y=-L*i+g,A.z=N*J,f.push(A.x,A.y,A.z),b.set(W,M,J).normalize(),u.push(b.x,b.y,b.z),d.push(P,1-L),R.push(x++)}v.push(R)}for(let _=0;_<n;_++)for(let R=0;R<a;R++){const L=v[R][_],N=v[R+1][_],U=v[R+1][_+1],P=v[R][_+1];(t>0||R!==0)&&(h.push(L,N,P),y+=3),(e>0||R!==a-1)&&(h.push(N,U,P),y+=3)}c.addGroup(p,y,0),p+=y}function m(b){const A=x,y=new qt,M=new k;let _=0;const R=b===!0?t:e,L=b===!0?1:-1;for(let U=1;U<=n;U++)f.push(0,g*L,0),u.push(0,L,0),d.push(.5,.5),x++;const N=x;for(let U=0;U<=n;U++){const B=U/n*l+o,W=Math.cos(B),J=Math.sin(B);M.x=R*J,M.y=g*L,M.z=R*W,f.push(M.x,M.y,M.z),u.push(0,L,0),y.x=W*.5+.5,y.y=J*.5*L+.5,d.push(y.x,y.y),x++}for(let U=0;U<n;U++){const P=A+U,B=N+U;b===!0?h.push(B,B+1,P):h.push(B+1,B,P),_+=3}c.addGroup(p,_,b===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qh extends Ge{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const a=[],r=[];o(n),c(i),h(),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(a.slice(),3)),this.setAttribute("uv",new ue(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(w){const m=new k,b=new k,A=new k;for(let y=0;y<e.length;y+=3)d(e[y+0],m),d(e[y+1],b),d(e[y+2],A),l(m,b,A,w)}function l(w,m,b,A){const y=A+1,M=[];for(let _=0;_<=y;_++){M[_]=[];const R=w.clone().lerp(b,_/y),L=m.clone().lerp(b,_/y),N=y-_;for(let U=0;U<=N;U++)U===0&&_===y?M[_][U]=R:M[_][U]=R.clone().lerp(L,U/N)}for(let _=0;_<y;_++)for(let R=0;R<2*(y-_)-1;R++){const L=Math.floor(R/2);R%2===0?(u(M[_][L+1]),u(M[_+1][L]),u(M[_][L])):(u(M[_][L+1]),u(M[_+1][L+1]),u(M[_+1][L]))}}function c(w){const m=new k;for(let b=0;b<a.length;b+=3)m.x=a[b+0],m.y=a[b+1],m.z=a[b+2],m.normalize().multiplyScalar(w),a[b+0]=m.x,a[b+1]=m.y,a[b+2]=m.z}function h(){const w=new k;for(let m=0;m<a.length;m+=3){w.x=a[m+0],w.y=a[m+1],w.z=a[m+2];const b=g(w)/2/Math.PI+.5,A=p(w)/Math.PI+.5;r.push(b,1-A)}x(),f()}function f(){for(let w=0;w<r.length;w+=6){const m=r[w+0],b=r[w+2],A=r[w+4],y=Math.max(m,b,A),M=Math.min(m,b,A);y>.9&&M<.1&&(m<.2&&(r[w+0]+=1),b<.2&&(r[w+2]+=1),A<.2&&(r[w+4]+=1))}}function u(w){a.push(w.x,w.y,w.z)}function d(w,m){const b=w*3;m.x=t[b+0],m.y=t[b+1],m.z=t[b+2]}function x(){const w=new k,m=new k,b=new k,A=new k,y=new qt,M=new qt,_=new qt;for(let R=0,L=0;R<a.length;R+=9,L+=6){w.set(a[R+0],a[R+1],a[R+2]),m.set(a[R+3],a[R+4],a[R+5]),b.set(a[R+6],a[R+7],a[R+8]),y.set(r[L+0],r[L+1]),M.set(r[L+2],r[L+3]),_.set(r[L+4],r[L+5]),A.copy(w).add(m).add(b).divideScalar(3);const N=g(A);v(y,L+0,w,N),v(M,L+2,m,N),v(_,L+4,b,N)}}function v(w,m,b,A){A<0&&w.x===1&&(r[m]=w.x-1),b.x===0&&b.z===0&&(r[m]=A/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qh(t.vertices,t.indices,t.radius,t.detail)}}class Or extends qh{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Or(t.radius,t.detail)}}class tn extends Ge{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,u=e/l,d=[],x=[],v=[],g=[];for(let p=0;p<h;p++){const w=p*u-r;for(let m=0;m<c;m++){const b=m*f-a;x.push(b,-w,0),v.push(0,0,1),g.push(m/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){const m=w+c*p,b=w+c*(p+1),A=w+1+c*(p+1),y=w+1+c*p;d.push(m,b,y),d.push(b,A,y)}this.setIndex(d),this.setAttribute("position",new ue(x,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Va extends Ge{constructor(t=.5,e=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let f=t;const u=(e-t)/n,d=new k,x=new qt;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){const p=a+g/i*r;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}f+=u}for(let v=0;v<n;v++){const g=v*(i+1);for(let p=0;p<i;p++){const w=p+g,m=w,b=w+i+1,A=w+i+2,y=w+1;o.push(m,b,y),o.push(b,A,y)}}this.setIndex(o),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}function Xa(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(td(n))n.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(td(n[0])){const a=[];for(let r=0,o=n.length;r<o;r++)a[r]=n[r].clone();t[e][i]=a}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ai(s){const t={};for(let e=0;e<s.length;e++){const i=Xa(s[e]);for(const n in i)t[n]=i[n]}return t}function td(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function jm(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function g0(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Ym={clone:Xa,merge:Ai};var Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends ea{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xa(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(n.value);break;case"v2":this.uniforms[i].value=new qt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new k().fromArray(n.value);break;case"v4":this.uniforms[i].value=new De().fromArray(n.value);break;case"m3":this.uniforms[i].value=new $t().fromArray(n.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class $m extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ds extends ea{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $a extends ea{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=kh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $h extends ea{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=om,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qm extends ea{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Qh extends Di{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Jm extends Qh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const $l=new jt,ed=new k,id=new k;class x0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){$l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($l,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=n?n.z/a.x:1,o=n?n.w/a.y:1,l=n?n.x/a.x:0,c=n?n.y/a.y:0;t.coordinateSystem===Ir||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply($l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const po=new k,mo=new Ye,kn=new k;class M0 extends Di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(po,mo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){const n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(po,mo,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,kn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}}const xs=new k,nd=new qt,sd=new qt;class pn extends M0{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hh*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,nd,sd),e.subVectors(sd,nd)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Al*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class t1 extends x0{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}}class fh extends Qh{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new t1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Jh extends M0{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class e1 extends x0{constructor(){super(new Jh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ad extends Qh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Di.DEFAULT_UP),this.updateMatrix(),this.target=new Di,this.shadow=new e1}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class v0 extends Ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const _a=-90,Ea=1;class tu extends Di{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new pn(_a,Ea,t,e);n.layers=this.layers,this.add(n);const a=new pn(_a,Ea,t,e);a.layers=this.layers,this.add(a);const r=new pn(_a,Ea,t,e);r.layers=this.layers,this.add(r);const o=new pn(_a,Ea,t,e);o.layers=this.layers,this.add(o);const l=new pn(_a,Ea,t,e);l.layers=this.layers,this.add(l);const c=new pn(_a,Ea,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===An)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class i1 extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const rd=new jt;class n1{constructor(t,e,i=0,n=1/0){this.ray=new jh(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Wh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(t,e=!0,i=[]){return ph(t,this,i,e),i.sort(od),i}intersectObjects(t,e=!0,i=[]){for(let n=0,a=t.length;n<a;n++)ph(t[n],this,i,e);return i.sort(od),i}}function od(s,t){return s.distance-t.distance}function ph(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)ph(a[r],t,e,!0)}}function ld(s,t,e,i){const n=s1(i);switch(e){case Jf:return s*t;case Oh:return s*t/n.components*n.byteLength;case Gh:return s*t/n.components*n.byteLength;case Ys:return s*t*2/n.components*n.byteLength;case Bh:return s*t*2/n.components*n.byteLength;case t0:return s*t*3/n.components*n.byteLength;case Tn:return s*t*4/n.components*n.byteLength;case Hh:return s*t*4/n.components*n.byteLength;case Io:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kc:case Uc:return Math.max(s,16)*Math.max(t,8)/4;case Pc:case zc:return Math.max(s,8)*Math.max(t,8)/2;case Fc:case Oc:case Bc:case Hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Gc:case jo:case Kc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case qc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case th:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case eh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case sh:case ah:case rh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case oh:case lh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Yo:case ch:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s1(s){switch(s){case $i:case Zf:return{byteLength:1,components:1};case Nr:case qf:case Rn:return{byteLength:2,components:1};case Uh:case Fh:return{byteLength:2,components:4};case Wn:case zh:case Qi:return{byteLength:4,components:1};case $f:case Qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ph}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ph);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function w0(){let s=null,t=!1,e=null,i=null;function n(a,r){i=s.requestAnimationFrame(n),e(a,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function a1(s){const t=new WeakMap;function e(l,c){const h=l.array,f=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=s.HALF_FLOAT;else if(h instanceof Uint16Array)x=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=s.SHORT;else if(h instanceof Uint32Array)x=s.UNSIGNED_INT;else if(h instanceof Int32Array)x=s.INT;else if(h instanceof Int8Array)x=s.BYTE;else if(h instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){const f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(n);let d=0;for(let x=1;x<u.length;x++){const v=u[d],g=u[x];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let x=0,v=u.length;x<v;x++){const g=u[x];s.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var r1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o1=`#ifdef USE_ALPHAHASH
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
#endif`,l1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d1=`#ifdef USE_AOMAP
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
#endif`,f1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p1=`#ifdef USE_BATCHING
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
#endif`,m1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v1=`#ifdef USE_IRIDESCENCE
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
#endif`,w1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C1=`#define PI 3.141592653589793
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
} // validated`,R1=`vec3 transformedNormal = objectNormal;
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
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k1="gl_FragColor = linearToOutputTexel( gl_FragColor );",z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,G1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X1=`#ifdef USE_GRADIENTMAP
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
}`,j1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$1=`#ifdef USE_ANISOTROPY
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
#endif`,Q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,ng=`uniform sampler2D dfgLUT;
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
}`,sg=`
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rx=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,wx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Nx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,zx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:r1,alphahash_pars_fragment:o1,alphamap_fragment:l1,alphamap_pars_fragment:c1,alphatest_fragment:h1,alphatest_pars_fragment:u1,aomap_fragment:d1,aomap_pars_fragment:f1,batching_pars_vertex:p1,batching_vertex:m1,begin_vertex:g1,beginnormal_vertex:x1,bsdfs:M1,iridescence_fragment:v1,bumpmap_pars_fragment:w1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:y1,clipping_planes_pars_vertex:S1,clipping_planes_vertex:_1,color_fragment:E1,color_pars_fragment:T1,color_pars_vertex:A1,color_vertex:L1,common:C1,defaultnormal_vertex:R1,displacementmap_pars_vertex:D1,displacementmap_vertex:N1,emissivemap_fragment:I1,emissivemap_pars_fragment:P1,colorspace_fragment:k1,colorspace_pars_fragment:z1,envmap_fragment:U1,envmap_common_pars_fragment:F1,envmap_pars_fragment:O1,envmap_pars_vertex:G1,envmap_physical_pars_fragment:$1,envmap_vertex:B1,fog_vertex:H1,fog_pars_vertex:K1,fog_fragment:W1,fog_pars_fragment:V1,gradientmap_pars_fragment:X1,lightmap_pars_fragment:j1,lights_lambert_fragment:Y1,lights_lambert_pars_fragment:Z1,lights_pars_begin:q1,lights_toon_fragment:Q1,lights_toon_pars_fragment:J1,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ig,lights_physical_pars_fragment:ng,lights_fragment_begin:sg,lights_fragment_maps:ag,lights_fragment_end:rg,lightprobes_pars_fragment:og,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:dg,map_pars_fragment:fg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:Mg,morphcolor_vertex:vg,morphnormal_vertex:wg,morphtarget_pars_vertex:bg,morphtarget_vertex:yg,normal_fragment_begin:Sg,normal_fragment_maps:_g,normal_pars_fragment:Eg,normal_pars_vertex:Tg,normal_vertex:Ag,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ng,opaque_fragment:Ig,packing:Pg,premultiplied_alpha_fragment:kg,project_vertex:zg,dithering_fragment:Ug,dithering_pars_fragment:Fg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:Hg,shadowmap_vertex:Kg,shadowmask_pars_fragment:Wg,skinbase_vertex:Vg,skinning_pars_vertex:Xg,skinning_vertex:jg,skinnormal_vertex:Yg,specularmap_fragment:Zg,specularmap_pars_fragment:qg,tonemapping_fragment:$g,tonemapping_pars_fragment:Qg,transmission_fragment:Jg,transmission_pars_fragment:tx,uv_pars_fragment:ex,uv_pars_vertex:ix,uv_vertex:nx,worldpos_vertex:sx,background_vert:ax,background_frag:rx,backgroundCube_vert:ox,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:dx,distance_vert:fx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:Mx,meshbasic_vert:vx,meshbasic_frag:wx,meshlambert_vert:bx,meshlambert_frag:yx,meshmatcap_vert:Sx,meshmatcap_frag:_x,meshnormal_vert:Ex,meshnormal_frag:Tx,meshphong_vert:Ax,meshphong_frag:Lx,meshphysical_vert:Cx,meshphysical_frag:Rx,meshtoon_vert:Dx,meshtoon_frag:Nx,points_vert:Ix,points_frag:Px,shadow_vert:kx,shadow_frag:zx,sprite_vert:Ux,sprite_frag:Fx};class eu extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new d0(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Vn(5,5,5),a=new Mn({name:"CubemapFromEquirect",uniforms:Xa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bi,blending:Fa});a.uniforms.tEquirect.value=e;const r=new pe(n,a),o=e.minFilter;return e.minFilter===js&&(e.minFilter=pi),new tu(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}class b0{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new tu(1,10,null),this._boxMesh=new pe(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Rs||t.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){const n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function tl(s,t,e){return new eu(s,{minFilter:js,generateMipmaps:t,type:Rn,colorSpace:qo,depthBuffer:e})}function Qa(s,t,e){return new Mn({name:s,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Bi,blending:Fa,depthTest:!1,depthWrite:!1})}function cd(s){return Qa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hd(s){return Qa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Ox=256,ud=256,Gx=512;class Bx{constructor(t){this._cubeMapGenerator=new b0(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){const n=e*9-1,a=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,r=Math.min(Math.max(uh(6/a),16),Ox),o=Math.min(2*r,ud),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=tl(r,!1,!1),i.texture.minFilter=pi);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Hx());const u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,n=t.mapping===Rs||t.mapping===Xs?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(uh(n),ud),Gx);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Hx(){return Qa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Tt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Bn={basic:{uniforms:Ai([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Ai([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Ai([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Ai([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Ai([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Ai([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Ai([Tt.points,Tt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Ai([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Ai([Tt.common,Tt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Ai([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Ai([Tt.sprite,Tt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Ai([Tt.common,Tt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Ai([Tt.lights,Tt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Bn.physical={uniforms:Ai([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const go={r:0,b:0,g:0},Kx=new jt,y0=new $t;y0.set(-1,0,0,0,1,0,0,0,1);function Wx(s,t,e,i,n,a){const r=new Wt(0);let o=n===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,x=null;function v(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const M=y.mapping;(M===Rs||M===Xs||M===Do||M===No)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(A):y=t.get(y)}return y}function g(A){const y=A.background;let M=d.get(A);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},d.set(A,M));const _=A.backgroundBlurriness;if(M.texture!==y||M.version!==y.pmremVersion||M.blurriness!==_){const R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new Bx(s)),M.renderTarget=x.fromTexture(y,_,M.renderTarget),M.texture!==y&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),y.addEventListener("dispose",M.onTextureDispose),M.texture=y),M.version=y.pmremVersion,M.blurriness=_}return M.renderTarget.texture}function p(A){let y=!1;const M=v(A);M===null?m(r,o):M&&M.isColor&&(m(M,1),y=!0);const _=s.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function w(A,y){const M=v(y);M&&M.isCubeTexture?(c===void 0&&(c=new pe(new Vn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Xa(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(y0),c.material.toneMapped=he.getTransfer(M.colorSpace)!==Se,(h!==M||f!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new pe(new tn(2,2),new Mn({name:"BackgroundMaterial",uniforms:Xa(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=he.getTransfer(M.colorSpace)!==Se,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function m(A,y){A.getRGB(go,g0(s)),e.buffers.color.setClear(go.r,go.g,go.b,y,a)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return r},setClearColor:function(A,y=1){r.set(A),o=y,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,m(r,o)},render:p,addToRenderList:w,dispose:b}}function Vx(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let a=n,r=!1;function o(N,U,P,B,W){let J=!1;const X=f(N,B,P,U);a!==X&&(a=X,c(a.object)),J=d(N,B,P,W),J&&x(N,B,P,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,b(N,U,P,B),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function f(N,U,P,B){const W=B.wireframe===!0;let J=i[U.id];J===void 0&&(J={},i[U.id]=J);const X=N.isInstancedMesh===!0?N.id:0;let Q=J[X];Q===void 0&&(Q={},J[X]=Q);let Z=Q[P.id];Z===void 0&&(Z={},Q[P.id]=Z);let at=Z[W];return at===void 0&&(at=u(l()),Z[W]=at),at}function u(N){const U=[],P=[],B=[];for(let W=0;W<e;W++)U[W]=0,P[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:B,object:N,attributes:{},index:null}}function d(N,U,P,B){const W=a.attributes,J=U.attributes;let X=0;const Q=P.getAttributes();for(const Z in Q)if(Q[Z].location>=0){const _t=W[Z];let At=J[Z];if(At===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(At=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(At=N.instanceColor)),_t===void 0||_t.attribute!==At||At&&_t.data!==At.data)return!0;X++}return a.attributesNum!==X||a.index!==B}function x(N,U,P,B){const W={},J=U.attributes;let X=0;const Q=P.getAttributes();for(const Z in Q)if(Q[Z].location>=0){let _t=J[Z];_t===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor));const At={};At.attribute=_t,_t&&_t.data&&(At.data=_t.data),W[Z]=At,X++}a.attributes=W,a.attributesNum=X,a.index=B}function v(){const N=a.newAttributes;for(let U=0,P=N.length;U<P;U++)N[U]=0}function g(N){p(N,0)}function p(N,U){const P=a.newAttributes,B=a.enabledAttributes,W=a.attributeDivisors;P[N]=1,B[N]===0&&(s.enableVertexAttribArray(N),B[N]=1),W[N]!==U&&(s.vertexAttribDivisor(N,U),W[N]=U)}function w(){const N=a.newAttributes,U=a.enabledAttributes;for(let P=0,B=U.length;P<B;P++)U[P]!==N[P]&&(s.disableVertexAttribArray(P),U[P]=0)}function m(N,U,P,B,W,J,X){X===!0?s.vertexAttribIPointer(N,U,P,W,J):s.vertexAttribPointer(N,U,P,B,W,J)}function b(N,U,P,B){v();const W=B.attributes,J=P.getAttributes(),X=U.defaultAttributeValues;for(const Q in J){const Z=J[Q];if(Z.location>=0){let at=W[Q];if(at===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(at=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(at=N.instanceColor)),at!==void 0){const _t=at.normalized,At=at.itemSize,ee=t.get(at);if(ee===void 0)continue;const it=ee.buffer,mt=ee.type,wt=ee.bytesPerElement,kt=mt===s.INT||mt===s.UNSIGNED_INT||at.gpuType===zh;if(at.isInterleavedBufferAttribute){const ct=at.data,Vt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,ke=at.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let zt=0;zt<Z.locationSize;zt++)p(Z.location+zt,ct.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let zt=0;zt<Z.locationSize;zt++)g(Z.location+zt);s.bindBuffer(s.ARRAY_BUFFER,it);for(let zt=0;zt<Z.locationSize;zt++)m(Z.location+zt,At/Z.locationSize,mt,_t,Vt*wt,(ke+At/Z.locationSize*zt)*wt,kt)}else{if(at.isInstancedBufferAttribute){for(let ct=0;ct<Z.locationSize;ct++)p(Z.location+ct,at.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ct=0;ct<Z.locationSize;ct++)g(Z.location+ct);s.bindBuffer(s.ARRAY_BUFFER,it);for(let ct=0;ct<Z.locationSize;ct++)m(Z.location+ct,At/Z.locationSize,mt,_t,At*wt,At/Z.locationSize*ct*wt,kt)}}else if(X!==void 0){const _t=X[Q];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(Z.location,_t);break;case 3:s.vertexAttrib3fv(Z.location,_t);break;case 4:s.vertexAttrib4fv(Z.location,_t);break;default:s.vertexAttrib1fv(Z.location,_t)}}}}w()}function A(){R();for(const N in i){const U=i[N];for(const P in U){const B=U[P];for(const W in B){const J=B[W];for(const X in J)h(J[X].object),delete J[X];delete B[W]}}delete i[N]}}function y(N){if(i[N.id]===void 0)return;const U=i[N.id];for(const P in U){const B=U[P];for(const W in B){const J=B[W];for(const X in J)h(J[X].object),delete J[X];delete B[W]}}delete i[N.id]}function M(N){for(const U in i){const P=i[U];for(const B in P){const W=P[B];if(W[N.id]===void 0)continue;const J=W[N.id];for(const X in J)h(J[X].object),delete J[X];delete W[N.id]}}}function _(N){for(const U in i){const P=i[U],B=N.isInstancedMesh===!0?N.id:0,W=P[B];if(W!==void 0){for(const J in W){const X=W[J];for(const Q in X)h(X[Q].object),delete X[Q];delete W[J]}delete P[B],Object.keys(P).length===0&&delete i[U]}}}function R(){L(),r=!0,a!==n&&(a=n,c(a.object))}function L(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function Xx(s,t,e){let i;function n(l){i=l}function a(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function jx(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(M){return!(M!==Tn&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const _=M===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==$i&&M!==Qi&&!_&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:m,maxFragmentUniforms:b,maxSamples:A,samples:y}}function Yx(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new as,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const x=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=s.get(f);if(!n||x===null||x.length===0||a&&!g)a?h(null):c();else{const w=a?0:i,m=w*4;let b=p.clippingState||null;l.value=b,b=h(x,u,m,d);for(let A=0;A!==m;++A)b[A]=e[A];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,x){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,x!==!0||g===null){const p=d+v*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let m=0,b=d;m!==v;++m,b+=4)r.copy(f[m]).applyMatrix4(w,o),r.normal.toArray(g,b),g[b+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}const dd=256,Zx=3,qx=20,S0=256,_0=16,$x=3,Qx=new k,Jx=new Wt;class el{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new b0(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,a={}){const{size:r=256,position:o=Qx}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Jx));const g=new tu(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=x,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dd,uh(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===Xs?this._setSize(t.image.length===0?dd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=tl(t,!1,!1),i=Math.log2(t)-Zx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tM(),this._integrationMaterial=eM());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/_0);for(let r=0;r<=i;r++){const o=el.lodToRoughness(r,i);if(r>i-$x)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(S0*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iM());const i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,i)}}function tM(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S0}u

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
	`)}function eM(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_0}},`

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
	`)}function iM(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qx}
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
	`)}function nM(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?r(u):a(u)}function a(u){if(u&&u.isTexture){const d=u.mapping;if(d===Do||d===No)if(t.has(u)){const x=t.get(u).texture;return o(x,u.mapping)}else{const x=u.image;if(x&&x.height>0){const v=new eu(x.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,x=d===Do||d===No,v=d===Rs||d===Xs;if(x||v){let g=e.get(u);const p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new el(s)),g=x?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const w=u.image;return x&&w&&w.height>0||v&&w&&l(w)?(i===null&&(i=new el(s)),g=x?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Do?u.mapping=Rs:d===No&&(u.mapping=Xs),u}function l(u){let d=0;const x=6;for(let v=0;v<x;v++)u[v]!==void 0&&d++;return d===x}function c(u){const d=u.target;d.removeEventListener("dispose",c);const x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function sM(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&ls("WebGLRenderer: "+i+" extension not supported."),n}}}function aM(s,t,e,i){const n={},a=new WeakMap,r=new FinalizationRegistry(x=>delete n[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(const g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete n[x.id],r.unregister(x);const v=a.get(x);v&&(t.remove(v),a.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function h(x){const v=x.attributes;for(const g in v)t.update(v[g],s.ARRAY_BUFFER)}function f(x){const v=x.index,g=x.attributes.position;let p=0;if(g===void 0)return;const w=v!==null?v.count:g.count-1,m=g.count>=65535?Vh:pl,b=new m(Math.ceil(w/3)*6,1),A=b.array;if(v!==null){const M=v.array;p=v.version;for(let _=0,R=0;_<w;_+=3){const L=M[_+0],N=M[_+1],U=M[_+2];A[R++]=L,A[R++]=N,A[R++]=N,A[R++]=U,A[R++]=U,A[R++]=L}}else{p=g.version;for(let M=0,_=0;M<w;M+=3){const R=M+0,L=M+1,N=M+2;A[_++]=R,A[_++]=L,A[_++]=L,A[_++]=N,A[_++]=N,A[_++]=R}}b.version=p;const y=a.get(x);y&&t.remove(y),a.set(x,b)}function u(x){const v=a.get(x);if(v){const g=x.index;g!==null&&v.version<g.version&&f(x)}else f(x);return a.get(x)}function d(){for(const x in n){const v=n[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function rM(s,t,e){let i;function n(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,u){s.drawElements(i,u,a,f*r),e.update(u,i,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(i,u,a,f*r,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,f,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function oM(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:ge("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function lM(s,t,e){const i=new WeakMap,n=new De;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==f){let R=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let m=0;d===!0&&(m=1),x===!0&&(m=2),v===!0&&(m=3);let b=o.attributes.position.count*m,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const y=new Float32Array(b*A*4*f),M=new l0(y,b,A,f);M.type=Qi,M.needsUpdate=!0;const _=m*4;for(let L=0;L<f;L++){const N=g[L],U=p[L],P=w[L],B=b*A*4*L;for(let W=0;W<N.count;W++){const J=W*_;d===!0&&(n.fromBufferAttribute(N,W),y[B+J+0]=n.x,y[B+J+1]=n.y,y[B+J+2]=n.z,y[B+J+3]=0),x===!0&&(n.fromBufferAttribute(U,W),y[B+J+4]=n.x,y[B+J+5]=n.y,y[B+J+6]=n.z,y[B+J+7]=0),v===!0&&(n.fromBufferAttribute(P,W),y[B+J+8]=n.x,y[B+J+9]=n.y,y[B+J+10]=n.z,y[B+J+11]=P.itemSize===4?n.w:1)}}u={count:f,texture:M,size:new qt(b,A)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function cM(s,t,e,i,n){let a=new WeakMap;function r(c){const h=n.render.frame,f=c.geometry,u=t.get(c,f);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const hM={[Bf]:"LINEAR_TONE_MAPPING",[Hf]:"REINHARD_TONE_MAPPING",[Kf]:"CINEON_TONE_MAPPING",[Wf]:"ACES_FILMIC_TONE_MAPPING",[Xf]:"AGX_TONE_MAPPING",[jf]:"NEUTRAL_TONE_MAPPING",[Vf]:"CUSTOM_TONE_MAPPING"};function uM(s,t,e,i,n,a){const r=new Ln(t,e,{type:s,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ge;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));const f=new $m({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pe(h,f),d=new Jh(-1,1,1,-1,0,1);let x=null,v=null,g=!1,p,w=null,m=[],b=!1,A=performance.now();this.setSize=function(y,M){r.setSize(y,M),o!==null&&o.setSize(y,M),l!==null&&l.setSize(y,M);for(let _=0;_<m.length;_++){const R=m[_];R.setSize&&R.setSize(y,M)}},this.setEffects=function(y){m=y,b=m.length>0&&m[0].isRenderPass===!0;const M=r.width,_=r.height;m.length>0&&o===null&&(o=new Ln(M,_,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(M,_,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));const R=n===!0&&m.some(L=>L.needsDepthTexture===!0);R!==(r.depthTexture!==null)&&(R===!0&&c===null&&(c=new Wa(M,_),a===!0&&(c.format=rs,c.type=Ha)),r.dispose(),r.depthTexture=R?c:null,r.resolveDepthBuffer=R,r.storeMultisampledDepthBuffer=R);for(let L=0;L<m.length;L++){const N=m[L];N.setSize&&N.setSize(M,_),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,M){if(g||y.toneMapping===Kn&&m.length===0)return!1;if(w=M,M!==null){const _=M.width,R=M.height;(r.width!==_||r.height!==R)&&this.setSize(_,R)}return b===!1&&y.setRenderTarget(r),p=y.toneMapping,y.toneMapping=Kn,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=p,g=!0;const M=performance.now(),_=(M-A)/1e3;A=M;let R=r,L=o;for(let N=0;N<m.length;N++){const U=m[N];U.enabled!==!1&&(U.render(y,L,R,_),U.needsSwap!==!1&&(R=L,L=L===o?l:o))}if(x!==y.outputColorSpace||v!==y.toneMapping){x=y.outputColorSpace,v=y.toneMapping,f.defines={},he.getTransfer(x)===Se&&(f.defines.SRGB_TRANSFER="");const N=hM[v];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(w),y.render(u,d),w=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}const E0=new mi,T0=new Wa(1,1),A0=new p0(1),L0=new l0,C0=new Tm,R0=new d0,fd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function Ja(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=fd[n];if(a===void 0&&(a=new Float32Array(n),fd[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function oi(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function li(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function xl(s,t){let e=pd[t];e===void 0&&(e=new Int32Array(t),pd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function dM(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(oi(e,t))return;s.uniform2fv(this.addr,t),li(e,t)}}function pM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(oi(e,t))return;s.uniform3fv(this.addr,t),li(e,t)}}function mM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(oi(e,t))return;s.uniform4fv(this.addr,t),li(e,t)}}function gM(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(oi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),li(e,t)}else{if(oi(e,i))return;xd.set(i),s.uniformMatrix2fv(this.addr,!1,xd),li(e,i)}}function xM(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(oi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),li(e,t)}else{if(oi(e,i))return;gd.set(i),s.uniformMatrix3fv(this.addr,!1,gd),li(e,i)}}function MM(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(oi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),li(e,t)}else{if(oi(e,i))return;md.set(i),s.uniformMatrix4fv(this.addr,!1,md),li(e,i)}}function vM(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function wM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(oi(e,t))return;s.uniform2iv(this.addr,t),li(e,t)}}function bM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(oi(e,t))return;s.uniform3iv(this.addr,t),li(e,t)}}function yM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(oi(e,t))return;s.uniform4iv(this.addr,t),li(e,t)}}function SM(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function _M(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(oi(e,t))return;s.uniform2uiv(this.addr,t),li(e,t)}}function EM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(oi(e,t))return;s.uniform3uiv(this.addr,t),li(e,t)}}function TM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(oi(e,t))return;s.uniform4uiv(this.addr,t),li(e,t)}}function Ml(s){return s.version===0&&(s.compareFunction=n0,s.needsUpdate=!0),s}function AM(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?a=Ml(T0):a=E0,e.setTexture2D(t||a,n)}function LM(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||C0,n)}function CM(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ml(A0):a=R0,e.setTextureCube(t||a,n)}function RM(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||L0,n)}function DM(s){switch(s){case 5126:return dM;case 35664:return fM;case 35665:return pM;case 35666:return mM;case 35674:return gM;case 35675:return xM;case 35676:return MM;case 5124:case 35670:return vM;case 35667:case 35671:return wM;case 35668:case 35672:return bM;case 35669:case 35673:return yM;case 5125:return SM;case 36294:return _M;case 36295:return EM;case 36296:return TM;case 35678:case 36198:case 36298:case 36306:case 35682:return AM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return RM}}function NM(s,t){s.uniform1fv(this.addr,t)}function IM(s,t){const e=Ja(t,this.size,2);s.uniform2fv(this.addr,e)}function PM(s,t){const e=Ja(t,this.size,3);s.uniform3fv(this.addr,e)}function kM(s,t){const e=Ja(t,this.size,4);s.uniform4fv(this.addr,e)}function zM(s,t){const e=Ja(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function UM(s,t){const e=Ja(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function FM(s,t){const e=Ja(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function OM(s,t){s.uniform1iv(this.addr,t)}function GM(s,t){s.uniform2iv(this.addr,t)}function BM(s,t){s.uniform3iv(this.addr,t)}function HM(s,t){s.uniform4iv(this.addr,t)}function KM(s,t){s.uniform1uiv(this.addr,t)}function WM(s,t){s.uniform2uiv(this.addr,t)}function VM(s,t){s.uniform3uiv(this.addr,t)}function XM(s,t){s.uniform4uiv(this.addr,t)}function jM(s,t,e){const i=this.cache,n=t.length,a=xl(e,n);oi(i,a)||(s.uniform1iv(this.addr,a),li(i,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Ml(T0):r=E0;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,a[o])}function YM(s,t,e){const i=this.cache,n=t.length,a=xl(e,n);oi(i,a)||(s.uniform1iv(this.addr,a),li(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||C0,a[r])}function ZM(s,t,e){const i=this.cache,n=t.length,a=xl(e,n);oi(i,a)||(s.uniform1iv(this.addr,a),li(i,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ml(A0):r=R0;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||r,a[o])}function qM(s,t,e){const i=this.cache,n=t.length,a=xl(e,n);oi(i,a)||(s.uniform1iv(this.addr,a),li(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||L0,a[r])}function $M(s){switch(s){case 5126:return NM;case 35664:return IM;case 35665:return PM;case 35666:return kM;case 35674:return zM;case 35675:return UM;case 35676:return FM;case 5124:case 35670:return OM;case 35667:case 35671:return GM;case 35668:case 35672:return BM;case 35669:case 35673:return HM;case 5125:return KM;case 36294:return WM;case 36295:return VM;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return jM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return ZM;case 36289:case 36303:case 36311:case 36292:return qM}}class QM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=DM(e.type)}}class JM{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$M(e.type)}}class tv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const Ql=/(\w+)(\])?(\[|\.)?/g;function Md(s,t){s.seq.push(t),s.map[t.id]=t}function ev(s,t,e){const i=s.name,n=i.length;for(Ql.lastIndex=0;;){const a=Ql.exec(i),r=Ql.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){Md(e,c===void 0?new QM(o,s,t):new JM(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new tv(o),Md(e,f)),e=f}}}class Uo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);ev(o,l,this)}const n=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):a.push(r);n.length>0&&(this.seq=n.concat(a))}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function vd(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const iv=37297;let nv=0;function sv(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const wd=new $t;function av(s){he._getMatrix(wd,he.workingColorSpace,s);const t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case $o:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function bd(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+sv(s.getShaderSource(t),o)}else return a}function rv(s,t){const e=av(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ov={[Bf]:"Linear",[Hf]:"Reinhard",[Kf]:"Cineon",[Wf]:"ACESFilmic",[Xf]:"AgX",[jf]:"Neutral",[Vf]:"Custom"};function lv(s,t){const e=ov[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xo=new k;function cv(){he.getLuminanceCoefficients(xo);const s=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function uv(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dv(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function wr(s){return s!==""}function yd(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(s){return s.replace(fv,pv)}function pv(s,t){const e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mh(e)}const mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(s){return s.replace(mv,gv)}function gv(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Ed(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const xv={[Tr]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function Mv(s){return xv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vv={[Xs]:"ENVMAP_MODE_REFRACTION"};function wv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":vv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bv={[kh]:"ENVMAP_BLENDING_MULTIPLY",[sm]:"ENVMAP_BLENDING_MIX",[am]:"ENVMAP_BLENDING_ADD"};function yv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":bv[s.combine]||"ENVMAP_BLENDING_NONE"}function Sv(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Mv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wv(e),f=yv(e),u=hv(e),d=uv(a),x=n.createProgram();let v,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wr).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wr).join(`
`),g.length>0&&(g+=`
`)):(v=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),g=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Kn?lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wr).join(`
`)),r=mh(r),r=yd(r,e),r=Sd(r,e),o=mh(o),o=yd(o,e),o=Sd(o,e),r=_d(r),o=_d(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const w=p+v+r,m=p+g+o,b=vd(n,n.VERTEX_SHADER,w),A=vd(n,n.FRAGMENT_SHADER,m);n.attachShader(x,b),n.attachShader(x,A),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function y(L){if(s.debug.checkShaderErrors){const N=n.getProgramInfoLog(x)||"",U=n.getShaderInfoLog(b)||"",P=n.getShaderInfoLog(A)||"",B=N.trim(),W=U.trim(),J=P.trim();let X=!0,Q=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,b,A);else{const Z=bd(n,b,"vertex"),at=bd(n,A,"fragment");ge("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+Z+`
`+at)}else B!==""?Zt("WebGLProgram: Program Info Log:",B):(W===""||J==="")&&(Q=!1);Q&&(L.diagnostics={runnable:X,programLog:B,vertexShader:{log:W,prefix:v},fragmentShader:{log:J,prefix:g}})}n.deleteShader(b),n.deleteShader(A),M=new Uo(n,x),_=dv(n,x)}let M;this.getUniforms=function(){return M===void 0&&y(this),M};let _;this.getAttributes=function(){return _===void 0&&y(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(x,iv)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=A,this}let _v=0;class Ev{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Tv(t),e.set(t,i)),i}}class Tv{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}}function Av(s){return s===Ys||s===jo||s===Yo}function Lv(s,t,e,i,n,a){const r=new Wh,o=new Ev,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,_,R,L,N,U){const P=L.fog,B=N.geometry,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,J=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,X=t.get(M.envMap||W,J),Q=u[M.type];let Z=i.precision;M.precision!==null&&(Z=i.getMaxPrecision(M.precision),Z!==M.precision&&Zt("WebGLProgram.getParameters:",M.precision,"not supported, using",Z,"instead."));const at=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_t=at!==void 0?at.length:0;let At=0;B.morphAttributes.position!==void 0&&(At=1),B.morphAttributes.normal!==void 0&&(At=2),B.morphAttributes.color!==void 0&&(At=3);let ee,it,mt,wt;if(Q){const dt=Bn[Q];ee=dt.vertexShader,it=dt.fragmentShader}else{ee=M.vertexShader,it=M.fragmentShader;const dt=o.getVertexShaderStage(M),Ft=o.getFragmentShaderStage(M);o.update(M,dt,Ft),mt=dt.id,wt=Ft.id}const kt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),Vt=N.isInstancedMesh===!0,ke=N.isBatchedMesh===!0,zt=!!M.map,de=!!M.matcap,xe=!!X,ie=xe&&X.isPMREMTexture===!0,Be=!!M.aoMap,ve=!!M.lightMap,yi=!!M.bumpMap&&M.wireframe===!1,Te=!!M.normalMap,Ni=!!M.displacementMap,He=!!M.emissiveMap,Ce=!!M.metalnessMap,gi=!!M.roughnessMap,Si=M.anisotropy>0,G=M.clearcoat>0,_i=M.diffuseRoughness>0,Ae=M.dispersion>0,_e=M.retroreflectivity>0,xt=M.iridescence>0,ze=M.sheen>0,Ot=M.transmission>0,Ht=Si&&!!M.anisotropyMap,C=G&&!!M.clearcoatMap,E=G&&!!M.clearcoatNormalMap,K=G&&!!M.clearcoatRoughnessMap,ot=_i&&!!M.diffuseRoughnessMap,st=xt&&!!M.iridescenceMap,ft=xt&&!!M.iridescenceThicknessMap,Mt=ze&&!!M.sheenColorMap,q=ze&&!!M.sheenRoughnessMap,et=!!M.specularMap,ut=!!M.specularColorMap,Lt=!!M.specularIntensityMap,D=Ot&&!!M.transmissionMap,$=Ot&&!!M.thicknessMap,lt=!!M.gradientMap,ht=!!M.alphaMap,bt=M.alphaTest>0,rt=!!M.alphaHash,Gt=!!M.extensions;let nt=Kn;M.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(nt=s.toneMapping);const Qt=ie?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Dt={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:ee,fragmentShader:it,defines:M.defines,customVertexShaderID:mt,customFragmentShaderID:wt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Z,batching:ke,batchingColor:ke&&N._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&N.instanceColor!==null,instancingMorph:Vt&&N.morphTexture!==null,outputColorSpace:kt===null?s.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:zt,matcap:de,envMap:xe,envMapMode:xe&&X.mapping,envMapPMREM:ie,envMapMaxLod:ie?Qt.length-1:null,envMapSize:ie?Qt[0].width:null,aoMap:Be,lightMap:ve,bumpMap:yi,normalMap:Te,displacementMap:Ni,emissiveMap:He,normalMapObjectSpace:Te&&M.normalMapType===lm,normalMapTangentSpace:Te&&M.normalMapType===Zo,packedNormalMap:Te&&M.normalMapType===Zo&&Av(M.normalMap.format),metalnessMap:Ce,roughnessMap:gi,anisotropy:Si,anisotropyMap:Ht,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:K,diffuseRoughness:_i,diffuseRoughnessMap:ot,dispersion:Ae,retroreflection:_e,iridescence:xt,iridescenceMap:st,iridescenceThicknessMap:ft,sheen:ze,sheenColorMap:Mt,sheenRoughnessMap:q,specularMap:et,specularColorMap:ut,specularIntensityMap:Lt,transmission:Ot,transmissionMap:D,thicknessMap:$,gradientMap:lt,opaque:M.transparent===!1&&M.blending===Ar&&M.alphaToCoverage===!1,alphaMap:ht,alphaTest:bt,alphaHash:rt,combine:M.combine,mapUv:zt&&d(M.map.channel),aoMapUv:Be&&d(M.aoMap.channel),lightMapUv:ve&&d(M.lightMap.channel),bumpMapUv:yi&&d(M.bumpMap.channel),normalMapUv:Te&&d(M.normalMap.channel),displacementMapUv:Ni&&d(M.displacementMap.channel),emissiveMapUv:He&&d(M.emissiveMap.channel),metalnessMapUv:Ce&&d(M.metalnessMap.channel),roughnessMapUv:gi&&d(M.roughnessMap.channel),anisotropyMapUv:Ht&&d(M.anisotropyMap.channel),clearcoatMapUv:C&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(M.sheenRoughnessMap.channel),specularMapUv:et&&d(M.specularMap.channel),specularColorMapUv:ut&&d(M.specularColorMap.channel),specularIntensityMapUv:Lt&&d(M.specularIntensityMap.channel),transmissionMapUv:D&&d(M.transmissionMap.channel),thicknessMapUv:$&&d(M.thicknessMap.channel),alphaMapUv:ht&&d(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Te||Si),vertexNormals:!!B.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(zt||ht),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||B.attributes.normal===void 0&&Te===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:At,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(dt=>dt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:zt&&M.map.isVideoTexture===!0&&he.getTransfer(M.map.colorSpace)===Se,decodeVideoTextureEmissive:He&&M.emissiveMap.isVideoTexture===!0&&he.getTransfer(M.emissiveMap.colorSpace)===Se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===mn,flipSided:M.side===Bi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Gt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&M.extensions.multiDraw===!0||ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function v(M){const _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)_.push(R),_.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(g(_,M),p(_,M)),_.push(M.customProgramCacheKey),_.join()}function g(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapPMREM),M.push(_.envMapMaxLod),M.push(_.envMapSize),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.diffuseRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.numSunLights),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numSunLightShadows),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbeGrids),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function p(M,_){r.disableAll(),_.instancing&&r.enable(0),_.instancingColor&&r.enable(1),_.instancingMorph&&r.enable(2),_.matcap&&r.enable(3),_.envMap&&r.enable(4),_.normalMapObjectSpace&&r.enable(5),_.normalMapTangentSpace&&r.enable(6),_.clearcoat&&r.enable(7),_.iridescence&&r.enable(8),_.alphaTest&&r.enable(9),_.vertexColors&&r.enable(10),_.vertexAlphas&&r.enable(11),_.vertexUv1s&&r.enable(12),_.vertexUv2s&&r.enable(13),_.vertexUv3s&&r.enable(14),_.vertexTangents&&r.enable(15),_.anisotropy&&r.enable(16),_.alphaHash&&r.enable(17),_.batching&&r.enable(18),_.dispersion&&r.enable(19),_.retroreflection&&r.enable(24),_.diffuseRoughness&&r.enable(25),_.batchingColor&&r.enable(20),_.gradientMap&&r.enable(21),_.packedNormalMap&&r.enable(22),_.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reversedDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),_.numLightProbeGrids>0&&r.enable(22),_.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function w(M){const _=u[M.type];let R;if(_){const L=Bn[_];R=Ym.clone(L.uniforms)}else R=M.uniforms;return R}function m(M,_){let R=h.get(_);return R!==void 0?++R.usedTimes:(R=new Sv(s,_,M,n),c.push(R),h.set(_,R)),R}function b(M){if(--M.usedTimes===0){const _=c.indexOf(M);c[_]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function A(M){o.remove(M)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:w,acquireProgram:m,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:y}}function Cv(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function Rv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Td(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ad(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,x,v,g,p){let w=s[t];return w===void 0?(w={id:u.id,object:u,geometry:d,material:x,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},s[t]=w):(w.id=u.id,w.object=u,w.geometry=d,w.material=x,w.materialVariant=r(u),w.groupOrder=v,w.renderOrder=u.renderOrder,w.z=g,w.group=p),t++,w}function l(u,d,x,v,g,p,w){w.reversedDepth===!0&&(g=-g);const m=o(u,d,x,v,g,p);x.transmission>0?i.push(m):x.transparent===!0?n.push(m):e.push(m)}function c(u,d,x,v,g,p){const w=o(u,d,x,v,g,p);x.transmission>0?i.unshift(w):x.transparent===!0?n.unshift(w):e.unshift(w)}function h(u,d){e.length>1&&e.sort(u||Rv),i.length>1&&i.sort(d||Td),n.length>1&&n.sort(d||Td)}function f(){for(let u=t,d=s.length;u<d;u++){const x=s[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:l,unshift:c,finish:f,sort:h}}function Dv(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new Ad,s.set(i,[r])):n>=a.length?(r=new Ad,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Nv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Wt};break;case"SpotLight":e={position:new k,direction:new k,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function Iv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Pv=0;function kv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function zv(s){const t=new Nv,e=Iv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new k,a=new jt,r=new jt;function o(c){let h=0,f=0,u=0,d=0,x=0,v=0,g=0,p=0,w=0,m=0,b=0,A=0,y=0,M=0,_=0,R=0;c.sort(kv);for(let N=0,U=c.length;N<U;N++){const P=c[N],B=P.color,W=P.intensity,J=P.distance;let X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ys?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*W,f+=B.g*W,u+=B.b*W;else if(P.isSunLight){const Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,at=e.get(P);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[x]=at,i.sunShadowMap[x]=X;const _t=Z.getViewportCount();for(let At=0;At<_t;At++)i.sunShadowMatrix[v+At]=Z.getMatrix(At),i.sunShadowCascade[v+At]=Z._cascadeData[At];v+=_t,x++}i.sun[d]=Q,d++}else if(P.isDirectionalLight){const Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,at=e.get(P);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,i.directionalShadow[g]=at,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=P.shadow.matrix,A++}i.directional[g]=Q,g++}else if(P.isSpotLight){const Q=t.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(B).multiplyScalar(W),Q.distance=J,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,i.spot[w]=Q;const Z=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,Z.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[w]=Z.matrix,P.castShadow){const at=e.get(P);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,i.spotShadow[w]=at,i.spotShadowMap[w]=X,M++}w++}else if(P.isRectAreaLight){const Q=t.get(P);Q.color.copy(B).multiplyScalar(W),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=Q,m++}else if(P.isPointLight){const Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){const Z=P.shadow,at=e.get(P);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,at.shadowCameraNear=Z.camera.near,at.shadowCameraFar=Z.camera.far,i.pointShadow[p]=at,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=P.shadow.matrix,y++}i.point[p]=Q,p++}else if(P.isHemisphereLight){const Q=t.get(P);Q.skyColor.copy(P.color).multiplyScalar(W),Q.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[b]=Q,b++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const L=i.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==w||L.rectAreaLength!==m||L.hemiLength!==b||L.numSunShadows!==x||L.numDirectionalShadows!==A||L.numPointShadows!==y||L.numSpotShadows!==M||L.numSpotMaps!==_)&&(i.sun.length=d,i.directional.length=g,i.spot.length=w,i.rectArea.length=m,i.point.length=p,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,L.sunLength=d,L.directionalLength=g,L.pointLength=p,L.spotLength=w,L.rectAreaLength=m,L.hemiLength=b,L.numSunShadows=x,L.numDirectionalShadows=A,L.numPointShadows=y,L.numSpotShadows=M,L.numSpotMaps=_,i.version=Pv++)}function l(c,h){let f=0,u=0,d=0,x=0,v=0,g=0;const p=h.matrixWorldInverse;for(let w=0,m=c.length;w<m;w++){const b=c[w];if(b.isSunLight){const A=i.sun[f];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),f++}else if(b.isDirectionalLight){const A=i.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(p),u++}else if(b.isSpotLight){const A=i.spot[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(p),x++}else if(b.isRectAreaLight){const A=i.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),r.identity(),a.copy(b.matrixWorld),a.premultiply(p),r.extractRotation(a),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),v++}else if(b.isPointLight){const A=i.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){const A=i.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Ld(s){const t=new zv(s),e=[],i=[],n=[];function a(f){h.camera=f,e.length=0,i.length=0,n.length=0}function r(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Uv(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new Ld(s),t.set(n,[o])):a>=r.length?(o=new Ld(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`,Gv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Bv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Cd=new jt,dr=new k,Jl=new k;function Hv(s,t,e){let i=new Ka;const n=new qt,a=new qt,r=new De,o=new $h,l=new Qm,c={},h=e.maxTextureSize,f={[Vs]:Bi,[Bi]:Vs,[mn]:mn},u=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Fv,fragmentShader:Ov}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const x=new Ge;x.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pe(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let p=this.type;this.render=function(y,M,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Op&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);const R=s.getRenderTarget(),L=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Fa),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const P=p!==this.type;P&&M.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=y.length;B<W;B++){const J=y[B],X=J.shadow;if(X===void 0){Zt("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;n.copy(X.mapSize);const Q=X.getFrameExtents();n.multiply(Q),a.copy(X.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/Q.x),n.x=a.x*Q.x,X.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/Q.y),n.y=a.y*Q.y,X.mapSize.y=a.y));const Z=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Z,X.map===null||P===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===vr){if(J.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ln(n.x,n.y,{format:Ys,type:Rn,minFilter:pi,magFilter:pi,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new Wa(n.x,n.y,Qi),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=us,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Xe,X.map.depthTexture.magFilter=Xe}else J.isPointLight?(X.map=new eu(n.x),X.map.depthTexture=new p0(n.x,Wn)):(X.map=new Ln(n.x,n.y),X.map.depthTexture=new Wa(n.x,n.y,Wn)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=us,this.type===Tr?(X.map.depthTexture.compareFunction=Z?i0:e0,X.map.depthTexture.minFilter=pi,X.map.depthTexture.magFilter=pi):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Xe,X.map.depthTexture.magFilter=Xe);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==n.x||X.map.height!==n.y)&&X.map.setSize(n.x,n.y);const at=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,_);const _t=X.camera.layers.mask&4294967294?X.camera.layers:_.layers;for(let At=0;At<at;At++){const ee=X.getCamera(At);if(J.isPointLight){const it=X.camera,mt=X.matrix,wt=J.distance||it.far;wt!==it.far&&(it.far=wt,it.updateProjectionMatrix()),dr.setFromMatrixPosition(J.matrixWorld),it.position.copy(dr),Jl.copy(it.position),Jl.add(Gv[At]),it.up.copy(Bv[At]),it.lookAt(Jl),it.updateMatrixWorld(),mt.makeTranslation(-dr.x,-dr.y,-dr.z),Cd.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Cd,it.coordinateSystem,it.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,At),s.clear();else{At===0&&(s.setRenderTarget(X.map),s.clear());const it=X.getViewport(At);r.set(a.x*it.x,a.y*it.y,a.x*it.z,a.y*it.w),U.viewport(r)}i=X.getFrustum(At),b(M,_,ee,J,_t,this.type)}X.isPointLightShadow!==!0&&this.type===vr&&w(X,_),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(R,L,N)};function w(y,M){const _=t.update(v);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ln(n.x,n.y,{format:Ys,type:Rn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(M,null,_,u,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(M,null,_,d,v,null)}function m(y,M,_,R){let L=null;const N=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)L=N;else if(L=_.isPointLight===!0?l:o,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const U=L.uuid,P=M.uuid;let B=c[U];B===void 0&&(B={},c[U]=B);let W=B[P];W===void 0&&(W=L.clone(),B[P]=W,M.addEventListener("dispose",A)),L=W}if(L.visible=M.visible,L.wireframe=M.wireframe,R===vr?L.side=M.shadowSide!==null?M.shadowSide:M.side:L.side=M.shadowSide!==null?M.shadowSide:f[M.side],L.alphaMap=M.alphaMap,L.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,L.map=M.map,L.clipShadows=M.clipShadows,L.clippingPlanes=M.clippingPlanes,L.clipIntersection=M.clipIntersection,L.displacementMap=M.displacementMap,L.displacementScale=M.displacementScale,L.displacementBias=M.displacementBias,L.wireframeLinewidth=M.wireframeLinewidth,L.linewidth=M.linewidth,_.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const U=s.properties.get(L);U.light=_}return L}function b(y,M,_,R,L,N){if(y.visible===!1)return;if(y.layers.test(L)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===vr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);const B=t.update(y),W=y.material;if(Array.isArray(W)){const J=B.groups;for(let X=0,Q=J.length;X<Q;X++){const Z=J[X],at=W[Z.materialIndex];if(at&&at.visible){const _t=m(y,at,R,N);y.onBeforeShadow(s,y,M,_,B,_t,Z),s.renderBufferDirect(_,null,B,_t,y,Z),y.onAfterShadow(s,y,M,_,B,_t,Z)}}}else if(W.visible){const J=m(y,W,R,N);y.onBeforeShadow(s,y,M,_,B,J,null),s.renderBufferDirect(_,null,B,J,y,null),y.onAfterShadow(s,y,M,_,B,J,null)}}const P=y.children;for(let B=0,W=P.length;B<W;B++)b(P[B],M,_,R,L,N)}function A(y){y.target.removeEventListener("dispose",A);for(const _ in c){const R=c[_],L=y.target.uuid;L in R&&(R[L].dispose(),delete R[L])}}}function Kv(s,t){function e(){let D=!1;const $=new De;let lt=null;const ht=new De(0,0,0,0);return{setMask:function(bt){lt!==bt&&!D&&(s.colorMask(bt,bt,bt,bt),lt=bt)},setLocked:function(bt){D=bt},setClear:function(bt,rt,Gt,nt,Qt){Qt===!0&&(bt*=nt,rt*=nt,Gt*=nt),$.set(bt,rt,Gt,nt),ht.equals($)===!1&&(s.clearColor(bt,rt,Gt,nt),ht.copy($))},reset:function(){D=!1,lt=null,ht.set(-1,0,0,0)}}}function i(){let D=!1,$=!1,lt=null,ht=null,bt=null;return{setReversed:function(rt){if($!==rt){const Gt=t.get("EXT_clip_control");rt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),$=rt;const nt=bt;bt=null,this.setClear(nt)}},getReversed:function(){return $},setTest:function(rt){rt?ct(s.DEPTH_TEST):Vt(s.DEPTH_TEST)},setMask:function(rt){lt!==rt&&!D&&(s.depthMask(rt),lt=rt)},setFunc:function(rt){if($&&(rt=vm[rt]),ht!==rt){switch(rt){case Tc:s.depthFunc(s.NEVER);break;case Ac:s.depthFunc(s.ALWAYS);break;case Lc:s.depthFunc(s.LESS);break;case Rr:s.depthFunc(s.LEQUAL);break;case Cc:s.depthFunc(s.EQUAL);break;case Rc:s.depthFunc(s.GEQUAL);break;case Dc:s.depthFunc(s.GREATER);break;case Nc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=rt}},setLocked:function(rt){D=rt},setClear:function(rt){bt!==rt&&(bt=rt,$&&(rt=1-rt),s.clearDepth(rt))},reset:function(){D=!1,lt=null,ht=null,bt=null,$=!1}}}function n(){let D=!1,$=null,lt=null,ht=null,bt=null,rt=null,Gt=null,nt=null,Qt=null;return{setTest:function(Dt){D||(Dt?ct(s.STENCIL_TEST):Vt(s.STENCIL_TEST))},setMask:function(Dt){$!==Dt&&!D&&(s.stencilMask(Dt),$=Dt)},setFunc:function(Dt,dt,Ft){(lt!==Dt||ht!==dt||bt!==Ft)&&(s.stencilFunc(Dt,dt,Ft),lt=Dt,ht=dt,bt=Ft)},setOp:function(Dt,dt,Ft){(rt!==Dt||Gt!==dt||nt!==Ft)&&(s.stencilOp(Dt,dt,Ft),rt=Dt,Gt=dt,nt=Ft)},setLocked:function(Dt){D=Dt},setClear:function(Dt){Qt!==Dt&&(s.clearStencil(Dt),Qt=Dt)},reset:function(){D=!1,$=null,lt=null,ht=null,bt=null,rt=null,Gt=null,nt=null,Qt=null}}}const a=new e,r=new i,o=new n;let l={};const c=new WeakMap;let h={},f={},u={},d=new WeakMap,x=[],v=null,g=!1,p=null,w=null,m=null,b=null,A=null,y=null,M=null,_=new Wt(0,0,0),R=0,L=!1,N=null,U=null,P=null,B=null,W=null;const J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=Q>=2);let at=null,_t={};const At=s.getParameter(s.SCISSOR_BOX),ee=s.getParameter(s.VIEWPORT),it=new De().fromArray(At),mt=new De().fromArray(ee);function wt(D,$,lt,ht){const bt=new Uint8Array(4),rt=s.createTexture();s.bindTexture(D,rt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<lt;Gt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D($+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return rt}const kt={};kt[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),kt[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),kt[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),r.setFunc(Rr),Te(!1),Ni(Eu),ct(s.CULL_FACE),ve(Fa);function ct(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Vt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function ke(D,$){return D===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===$&&u[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),u[s.DRAW_FRAMEBUFFER]=$,u[s.READ_FRAMEBUFFER]=$,!0):u[D]===$?!1:(s.bindFramebuffer(D,$),u[D]=$,!0)}function zt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),u[D]||null}function de(D,$){let lt=x,ht=!1;if(D){lt=d.get($),lt===void 0&&(lt=[],d.set($,lt));const bt=D.textures;if(lt.length!==bt.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let rt=0,Gt=bt.length;rt<Gt;rt++)lt[rt]=s.COLOR_ATTACHMENT0+rt;lt.length=bt.length,ht=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,ht=!0);ht&&s.drawBuffers(lt)}function xe(D){return v!==D?(s.useProgram(D),v=D,!0):!1}const ie={[Ia]:s.FUNC_ADD,[Bp]:s.FUNC_SUBTRACT,[Hp]:s.FUNC_REVERSE_SUBTRACT};ie[Kp]=s.MIN,ie[Wp]=s.MAX;const Be={[Vp]:s.ZERO,[Xp]:s.ONE,[jp]:s.SRC_COLOR,[Of]:s.SRC_ALPHA,[Jp]:s.SRC_ALPHA_SATURATE,[$p]:s.DST_COLOR,[Zp]:s.DST_ALPHA,[Yp]:s.ONE_MINUS_SRC_COLOR,[Gf]:s.ONE_MINUS_SRC_ALPHA,[Qp]:s.ONE_MINUS_DST_COLOR,[qp]:s.ONE_MINUS_DST_ALPHA,[tm]:s.CONSTANT_COLOR,[em]:s.ONE_MINUS_CONSTANT_COLOR,[im]:s.CONSTANT_ALPHA,[nm]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(D,$,lt,ht,bt,rt,Gt,nt,Qt,Dt){if(D===Fa){g===!0&&(Vt(s.BLEND),g=!1);return}if(g===!1&&(ct(s.BLEND),g=!0),D!==Gp){if(D!==p||Dt!==L){if((w!==Ia||A!==Ia)&&(s.blendEquation(s.FUNC_ADD),w=Ia,A=Ia),Dt)switch(D){case Ar:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ec:s.blendFunc(s.ONE,s.ONE);break;case Tu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Au:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ge("WebGLState: Invalid blending: ",D);break}else switch(D){case Ar:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ec:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Tu:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",D);break}m=null,b=null,y=null,M=null,_.set(0,0,0),R=0,p=D,L=Dt}return}bt=bt||$,rt=rt||lt,Gt=Gt||ht,($!==w||bt!==A)&&(s.blendEquationSeparate(ie[$],ie[bt]),w=$,A=bt),(lt!==m||ht!==b||rt!==y||Gt!==M)&&(s.blendFuncSeparate(Be[lt],Be[ht],Be[rt],Be[Gt]),m=lt,b=ht,y=rt,M=Gt),(nt.equals(_)===!1||Qt!==R)&&(s.blendColor(nt.r,nt.g,nt.b,Qt),_.copy(nt),R=Qt),p=D,L=!1}function yi(D,$){D.side===mn?Vt(s.CULL_FACE):ct(s.CULL_FACE);let lt=D.side===Bi;$&&(lt=!lt),Te(lt),D.blending===Ar&&D.transparent===!1?ve(Fa):ve(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);const ht=D.stencilWrite;o.setTest(ht),ht&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ce(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):Vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Te(D){N!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),N=D)}function Ni(D){D!==Up?(ct(s.CULL_FACE),D!==U&&(D===Eu?s.cullFace(s.BACK):D===Fp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Vt(s.CULL_FACE),U=D}function He(D){D!==P&&(X&&s.lineWidth(D),P=D)}function Ce(D,$,lt){D?(ct(s.POLYGON_OFFSET_FILL),(B!==$||W!==lt)&&(B=$,W=lt,r.getReversed()&&($=-$,lt=-lt),s.polygonOffset($,lt))):Vt(s.POLYGON_OFFSET_FILL)}function gi(D){D?ct(s.SCISSOR_TEST):Vt(s.SCISSOR_TEST)}function Si(D){D===void 0&&(D=s.TEXTURE0+J-1),at!==D&&(s.activeTexture(D),at=D)}function G(D,$,lt){lt===void 0&&(at===null?lt=s.TEXTURE0+J-1:lt=at);let ht=_t[lt];ht===void 0&&(ht={type:void 0,texture:void 0},_t[lt]=ht),(ht.type!==D||ht.texture!==$)&&(at!==lt&&(s.activeTexture(lt),at=lt),s.bindTexture(D,$||kt[D]),ht.type=D,ht.texture=$)}function _i(){const D=_t[at];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ae(){try{s.compressedTexImage2D(...arguments)}catch(D){ge("WebGLState:",D)}}function _e(){try{s.compressedTexImage3D(...arguments)}catch(D){ge("WebGLState:",D)}}function xt(){try{s.texSubImage2D(...arguments)}catch(D){ge("WebGLState:",D)}}function ze(){try{s.texSubImage3D(...arguments)}catch(D){ge("WebGLState:",D)}}function Ot(){try{s.compressedTexSubImage2D(...arguments)}catch(D){ge("WebGLState:",D)}}function Ht(){try{s.compressedTexSubImage3D(...arguments)}catch(D){ge("WebGLState:",D)}}function C(){try{s.texStorage2D(...arguments)}catch(D){ge("WebGLState:",D)}}function E(){try{s.texStorage3D(...arguments)}catch(D){ge("WebGLState:",D)}}function K(){try{s.texImage2D(...arguments)}catch(D){ge("WebGLState:",D)}}function ot(){try{s.texImage3D(...arguments)}catch(D){ge("WebGLState:",D)}}function st(D){return f[D]!==void 0?f[D]:s.getParameter(D)}function ft(D,$){f[D]!==$&&(s.pixelStorei(D,$),f[D]=$)}function Mt(D){it.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),it.copy(D))}function q(D){mt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),mt.copy(D))}function et(D,$){let lt=c.get($);lt===void 0&&(lt=new WeakMap,c.set($,lt));let ht=lt.get(D);ht===void 0&&(ht=s.getUniformBlockIndex($,D.name),s.uniformBlockBinding($,ht,ht),lt.set(D,ht))}function ut(D,$,lt){const bt=c.get($).get(D);l[bt]!==lt&&(s.bindBufferBase(s.UNIFORM_BUFFER,bt,lt),l[bt]=lt)}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},at=null,_t={},u={},l={},d=new WeakMap,x=[],v=null,g=!1,p=null,w=null,m=null,b=null,A=null,y=null,M=null,_=new Wt(0,0,0),R=0,L=!1,N=null,U=null,P=null,B=null,W=null,it.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ct,disable:Vt,bindFramebuffer:ke,getBoundFramebuffer:zt,drawBuffers:de,useProgram:xe,setBlending:ve,setMaterial:yi,setFlipSided:Te,setCullFace:Ni,setLineWidth:He,setPolygonOffset:Ce,setScissorTest:gi,activeTexture:Si,bindTexture:G,unbindTexture:_i,compressedTexImage2D:Ae,compressedTexImage3D:_e,texImage2D:K,texImage3D:ot,pixelStorei:ft,getParameter:st,updateUBOMapping:et,uniformBlockBinding:ut,texStorage2D:C,texStorage3D:E,texSubImage2D:xt,texSubImage3D:ze,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ht,scissor:Mt,viewport:q,reset:Lt}}function Wv(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,f=new Set;let u;const d=new WeakMap,x=new Set,v=new FinalizationRegistry(C=>x.delete(C));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,E){return g?new OffscreenCanvas(C,E):Qo("canvas")}function w(C,E,K){let ot=1;const st=Ht(C);if((st.width>K||st.height>K)&&(ot=K/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ft=Math.floor(ot*st.width),Mt=Math.floor(ot*st.height);u===void 0&&(u=p(ft,Mt));const q=E?p(ft,Mt):u;return q.width=ft,q.height=Mt,q.getContext("2d").drawImage(C,0,0,ft,Mt),Zt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ft+"x"+Mt+")."),q}else return"data"in C&&Zt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function m(C){return C.type===Qi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){s.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,E,K,ot,st,ft=!1){if(C!==null){if(s[C]!==void 0)return s[C];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Mt;ot&&(Mt=t.get("EXT_texture_norm16"),Mt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=E;if(E===s.RED&&(K===s.FLOAT&&(q=s.R32F),K===s.HALF_FLOAT&&(q=s.R16F),K===s.UNSIGNED_BYTE&&(q=s.R8),K===s.UNSIGNED_SHORT&&Mt&&(q=Mt.R16_EXT),K===s.SHORT&&Mt&&(q=Mt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(q=s.R8UI),K===s.UNSIGNED_SHORT&&(q=s.R16UI),K===s.UNSIGNED_INT&&(q=s.R32UI),K===s.BYTE&&(q=s.R8I),K===s.SHORT&&(q=s.R16I),K===s.INT&&(q=s.R32I)),E===s.RG&&(K===s.FLOAT&&(q=s.RG32F),K===s.HALF_FLOAT&&(q=s.RG16F),K===s.UNSIGNED_BYTE&&(q=s.RG8),K===s.UNSIGNED_SHORT&&Mt&&(q=Mt.RG16_EXT),K===s.SHORT&&Mt&&(q=Mt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(q=s.RG8UI),K===s.UNSIGNED_SHORT&&(q=s.RG16UI),K===s.UNSIGNED_INT&&(q=s.RG32UI),K===s.BYTE&&(q=s.RG8I),K===s.SHORT&&(q=s.RG16I),K===s.INT&&(q=s.RG32I)),E===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(q=s.RGB8UI),K===s.UNSIGNED_SHORT&&(q=s.RGB16UI),K===s.UNSIGNED_INT&&(q=s.RGB32UI),K===s.BYTE&&(q=s.RGB8I),K===s.SHORT&&(q=s.RGB16I),K===s.INT&&(q=s.RGB32I)),E===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),K===s.UNSIGNED_INT&&(q=s.RGBA32UI),K===s.BYTE&&(q=s.RGBA8I),K===s.SHORT&&(q=s.RGBA16I),K===s.INT&&(q=s.RGBA32I)),E===s.RGB&&(K===s.UNSIGNED_SHORT&&Mt&&(q=Mt.RGB16_EXT),K===s.SHORT&&Mt&&(q=Mt.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),E===s.RGBA){const et=ft?$o:he.getTransfer(st);K===s.FLOAT&&(q=s.RGBA32F),K===s.HALF_FLOAT&&(q=s.RGBA16F),K===s.UNSIGNED_BYTE&&(q=et===Se?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&Mt&&(q=Mt.RGBA16_EXT),K===s.SHORT&&Mt&&(q=Mt.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(C,E){let K;return C?E===null||E===Wn||E===Ha?K=s.DEPTH24_STENCIL8:E===Qi?K=s.DEPTH32F_STENCIL8:E===Nr&&(K=s.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wn||E===Ha?K=s.DEPTH_COMPONENT24:E===Qi?K=s.DEPTH_COMPONENT32F:E===Nr&&(K=s.DEPTH_COMPONENT16),K}function _(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xe&&C.minFilter!==pi?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){const E=new WeakRef(C);i.get(C).__ref=E,x.add(E),v.register(C,E,E)}function L(C){const E=i.get(C).__ref;E!==void 0&&(x.delete(E),v.unregister(E))}function N(C){P(C.target)}function U(C){B(C.target)}function P(C){C.removeEventListener("dispose",N),L(C),J(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",U),L(C),Q(C)}function W(){for(const C of x){const E=C.deref();E!==void 0&&(E.isRenderTarget===!0?B(E):P(E))}x.clear(),f.clear()}function J(C){const E=i.get(C);if(E.__webglInit===void 0)return;const K=C.source,ot=d.get(K);if(ot){const st=ot[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&X(C),Object.keys(ot).length===0&&d.delete(K)}i.remove(C)}function X(C){const E=i.get(C);s.deleteTexture(E.__webglTexture);const K=C.source,ot=d.get(K);delete ot[E.__cacheKey],r.memory.textures--}function Q(C){const E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();const K=C.depthTexture;if(K&&K.renderTarget===C&&P(K),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let ft=0;ft<E.__webglFramebuffer[st].length;ft++)s.deleteFramebuffer(E.__webglFramebuffer[st][ft]);else s.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)s.deleteFramebuffer(E.__webglFramebuffer[st]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ot=C.textures;for(let st=0,ft=ot.length;st<ft;st++){const Mt=i.get(ot[st]);Mt.__webglTexture&&(s.deleteTexture(Mt.__webglTexture),r.memory.textures--),i.remove(ot[st])}i.remove(C)}let Z=0;function at(){Z=0}function _t(){return Z}function At(C){Z=C}function ee(){const C=Z;return C>=n.maxTextures&&Zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),Z+=1,C}function it(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function mt(C,E){const K=i.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&K.__version!==C.version){const ot=C.image;if(ot===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(K,C,E);return}}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+E)}function wt(C,E){const K=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){ve(K,C,E);return}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+E)}function kt(C,E){const K=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){ve(K,C,E);return}e.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+E)}function ct(C,E){const K=i.get(C);if(C.version>0&&K.__version!==C.version){yi(K,C,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+E)}const Vt={[Dr]:s.REPEAT,[os]:s.CLAMP_TO_EDGE,[Ic]:s.MIRRORED_REPEAT},ke={[Xe]:s.NEAREST,[El]:s.NEAREST_MIPMAP_NEAREST,[Lu]:s.NEAREST_MIPMAP_LINEAR,[pi]:s.LINEAR,[rm]:s.LINEAR_MIPMAP_NEAREST,[js]:s.LINEAR_MIPMAP_LINEAR},zt={[hm]:s.NEVER,[n0]:s.ALWAYS,[um]:s.LESS,[e0]:s.LEQUAL,[dm]:s.EQUAL,[i0]:s.GEQUAL,[fm]:s.GREATER,[pm]:s.NOTEQUAL};function de(C,E){let K=E.magFilter,ot=E.minFilter;if(E.type===Qi&&E.format!==us&&E.format!==rs&&t.has("OES_texture_float_linear")===!1&&((K!==Xe||ot!==Xe&&ot!==El)&&ls("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Xe,ot=ot!==Xe&&ot!==pi&&E.mipmaps.length>0?El:Xe),s.texParameteri(C,s.TEXTURE_WRAP_S,Vt[E.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Vt[E.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Vt[E.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ke[K]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ke[ot]),E.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,zt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xe||E.minFilter!==Lu&&E.minFilter!==js||E.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const st=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function xe(C,E){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",N),R(E));const ot=E.source;let st=d.get(ot);st===void 0&&(st={},d.set(ot,st));const ft=it(E);if(ft!==C.__cacheKey){st[ft]===void 0&&(st[ft]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,K=!0),st[ft].usedTimes++;const Mt=st[C.__cacheKey];Mt!==void 0&&(st[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&X(E)),C.__cacheKey=ft,C.__webglTexture=st[ft].texture}return K}function ie(C,E,K){return Math.floor(Math.floor(C/K)/E)}function Be(C,E,K,ot){const ft=C.updateRanges;if(ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,K,ot,E.data);else{ft.sort((Lt,D)=>Lt.start-D.start);let Mt=0;for(let Lt=1;Lt<ft.length;Lt++){const D=ft[Mt],$=ft[Lt],lt=D.start+D.count,ht=ie($.start,E.width,4),bt=ie(D.start,E.width,4);$.start<=lt+1&&ht===bt&&ie($.start+$.count-1,E.width,4)===ht?D.count=Math.max(D.count,$.start+$.count-D.start):(++Mt,ft[Mt]=$)}ft.length=Mt+1;const q=e.getParameter(s.UNPACK_ROW_LENGTH),et=e.getParameter(s.UNPACK_SKIP_PIXELS),ut=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Lt=0,D=ft.length;Lt<D;Lt++){const $=ft[Lt],lt=Math.floor($.start/4),ht=Math.ceil($.count/4),bt=lt%E.width,rt=Math.floor(lt/E.width),Gt=ht,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(s.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(s.TEXTURE_2D,0,bt,rt,Gt,nt,K,ot,E.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,et),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut)}}function ve(C,E,K){let ot=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=s.TEXTURE_3D);const st=xe(C,E),ft=E.source;e.bindTexture(ot,C.__webglTexture,s.TEXTURE0+K);const Mt=i.get(ft);if(ft.version!==Mt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const nt=he.getPrimaries(he.workingColorSpace),Qt=E.colorSpace===Ss?null:he.getPrimaries(E.colorSpace),Dt=E.colorSpace===Ss||nt===Qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let et=w(E.image,!1,n.maxTextureSize);et=Ot(E,et);const ut=a.convert(E.format,E.colorSpace),Lt=a.convert(E.type);let D=y(E.internalFormat,ut,Lt,E.normalized,E.colorSpace,E.isVideoTexture);de(ot,E);let $;const lt=E.mipmaps,ht=E.isVideoTexture!==!0,bt=Mt.__version===void 0||st===!0,rt=ft.dataReady,Gt=_(E,et);if(E.isDepthTexture)D=M(E.format===rs,E.type),bt&&(ht?e.texStorage2D(s.TEXTURE_2D,1,D,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,D,et.width,et.height,0,ut,Lt,null));else if(E.isDataTexture)if(lt.length>0){ht&&bt&&e.texStorage2D(s.TEXTURE_2D,Gt,D,lt[0].width,lt[0].height);for(let nt=0,Qt=lt.length;nt<Qt;nt++)$=lt[nt],ht?rt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,$.width,$.height,ut,Lt,$.data):e.texImage2D(s.TEXTURE_2D,nt,D,$.width,$.height,0,ut,Lt,$.data);E.generateMipmaps=!1}else ht?(bt&&e.texStorage2D(s.TEXTURE_2D,Gt,D,et.width,et.height),rt&&Be(E,et,ut,Lt)):e.texImage2D(s.TEXTURE_2D,0,D,et.width,et.height,0,ut,Lt,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ht&&bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,D,lt[0].width,lt[0].height,et.depth);for(let nt=0,Qt=lt.length;nt<Qt;nt++)if($=lt[nt],E.format!==Tn)if(ut!==null)if(ht){if(rt)if(E.layerUpdates.size>0){const Dt=ld($.width,$.height,E.format,E.type);for(const dt of E.layerUpdates){const Ft=$.data.subarray(dt*Dt/$.data.BYTES_PER_ELEMENT,(dt+1)*Dt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,dt,$.width,$.height,1,ut,Ft)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,et.depth,ut,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,D,$.width,$.height,et.depth,0,$.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?rt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,et.depth,ut,Lt,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,D,$.width,$.height,et.depth,0,ut,Lt,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ht&&bt&&e.texStorage2D(s.TEXTURE_2D,Gt,D,lt[0].width,lt[0].height);for(let nt=0,Qt=lt.length;nt<Qt;nt++)$=lt[nt],E.format!==Tn?ut!==null?ht?rt&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,$.width,$.height,ut,$.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,D,$.width,$.height,0,$.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?rt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,$.width,$.height,ut,Lt,$.data):e.texImage2D(s.TEXTURE_2D,nt,D,$.width,$.height,0,ut,Lt,$.data)}else if(E.isDataArrayTexture)if(ht){if(bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,D,et.width,et.height,et.depth),rt)if(E.layerUpdates.size>0){const nt=ld(et.width,et.height,E.format,E.type);for(const Qt of E.layerUpdates){const Dt=et.data.subarray(Qt*nt/et.data.BYTES_PER_ELEMENT,(Qt+1)*nt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qt,et.width,et.height,1,ut,Lt,Dt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ut,Lt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,et.width,et.height,et.depth,0,ut,Lt,et.data);else if(E.isData3DTexture)ht?(bt&&e.texStorage3D(s.TEXTURE_3D,Gt,D,et.width,et.height,et.depth),rt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ut,Lt,et.data)):e.texImage3D(s.TEXTURE_3D,0,D,et.width,et.height,et.depth,0,ut,Lt,et.data);else if(E.isFramebufferTexture){if(bt)if(ht)e.texStorage2D(s.TEXTURE_2D,Gt,D,et.width,et.height);else{let nt=et.width,Qt=et.height;for(let Dt=0;Dt<Gt;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,D,nt,Qt,0,ut,Lt,null),nt>>=1,Qt>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const nt=s.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==nt){nt.appendChild(et),f.add(E),nt.onpaint=Ft=>{const Ke=Ft.changedElements;for(const Ii of f)Ke.includes(Ii.image)&&(Ii.needsUpdate=!0)},nt.requestPaint();return}let Qt;try{Qt=nt.getElementImageDefaultSize(et)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;nt.requestPaint();return}const Dt=Math.ceil(Qt.width),dt=Math.ceil(Qt.height);if(Dt===0||dt===0)return;(bt||C.__width!==Dt||C.__height!==dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Dt,dt,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Dt,C.__height=dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,et,{width:Dt,height:dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ht&&bt){const nt=Ht(lt[0]);e.texStorage2D(s.TEXTURE_2D,Gt,D,nt.width,nt.height)}for(let nt=0,Qt=lt.length;nt<Qt;nt++)$=lt[nt],ht?rt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,ut,Lt,$):e.texImage2D(s.TEXTURE_2D,nt,D,ut,Lt,$);E.generateMipmaps=!1}else if(ht){if(bt){const nt=Ht(et);e.texStorage2D(s.TEXTURE_2D,Gt,D,nt.width,nt.height)}rt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,Lt,et)}else e.texImage2D(s.TEXTURE_2D,0,D,ut,Lt,et);m(E)&&E.mipmapsAutoUpdate===!0&&b(ot),Mt.__version=ft.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function yi(C,E,K){if(E.image.length!==6)return;const ot=xe(C,E),st=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+K);const ft=i.get(st);if(st.version!==ft.__version||ot===!0){e.activeTexture(s.TEXTURE0+K);const Mt=he.getPrimaries(he.workingColorSpace),q=E.colorSpace===Ss?null:he.getPrimaries(E.colorSpace),et=E.colorSpace===Ss||Mt===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const ut=E.isCompressedTexture||E.image[0].isCompressedTexture,Lt=E.image[0]&&E.image[0].isDataTexture,D=[];for(let dt=0;dt<6;dt++)!ut&&!Lt?D[dt]=w(E.image[dt],!0,n.maxCubemapSize):D[dt]=Lt?E.image[dt].image:E.image[dt],D[dt]=Ot(E,D[dt]);const $=D[0],lt=a.convert(E.format,E.colorSpace),ht=a.convert(E.type);let bt=y(E.internalFormat,lt,ht,E.normalized,E.colorSpace);const rt=E.isVideoTexture!==!0,Gt=ft.__version===void 0||ot===!0,nt=st.dataReady;let Qt=_(E,$);de(s.TEXTURE_CUBE_MAP,E);let Dt;if(E.isDepthTexture){if(bt=M(E.format===rs,E.type),Gt)if(rt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,bt,$.width,$.height);else for(let dt=0;dt<6;dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,bt,$.width,$.height,0,lt,ht,null)}else if(ut){rt&&Gt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,bt,$.width,$.height);for(let dt=0;dt<6;dt++){Dt=D[dt].mipmaps;for(let Ft=0;Ft<Dt.length;Ft++){const Ke=Dt[Ft];E.format!==Tn?lt!==null?rt?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft,0,0,Ke.width,Ke.height,lt,Ke.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft,bt,Ke.width,Ke.height,0,Ke.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft,0,0,Ke.width,Ke.height,lt,ht,Ke.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft,bt,Ke.width,Ke.height,0,lt,ht,Ke.data)}}}else{if(Dt=E.mipmaps,rt&&Gt){Dt.length>0&&Qt++;const dt=Ht(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,bt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(Lt){rt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,D[dt].width,D[dt].height,lt,ht,D[dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,bt,D[dt].width,D[dt].height,0,lt,ht,D[dt].data);for(let Ft=0;Ft<Dt.length;Ft++){const Ii=Dt[Ft].image[dt].image;rt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft+1,0,0,Ii.width,Ii.height,lt,ht,Ii.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft+1,bt,Ii.width,Ii.height,0,lt,ht,Ii.data)}}else{rt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,lt,ht,D[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,bt,lt,ht,D[dt]);for(let Ft=0;Ft<Dt.length;Ft++){const Ke=Dt[Ft];rt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft+1,0,0,lt,ht,Ke.image[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft+1,bt,lt,ht,Ke.image[dt])}}}m(E)&&E.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ft.__version=st.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Te(C,E,K,ot,st,ft){const Mt=a.convert(K.format,K.colorSpace),q=a.convert(K.type),et=y(K.internalFormat,Mt,q,K.normalized,K.colorSpace),ut=i.get(E),Lt=i.get(K);if(Lt.__renderTarget=E,!ut.__hasExternalTextures){const D=Math.max(1,E.width>>ft),$=Math.max(1,E.height>>ft);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,ft,et,D,$,E.depth,0,Mt,q,null):e.texImage2D(st,ft,et,D,$,0,Mt,q,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,st,Lt.__webglTexture,0,_e(E)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,st,Lt.__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ni(C,E,K){if(s.bindRenderbuffer(s.RENDERBUFFER,C),E.depthBuffer){const ot=E.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,ft=M(E.stencilBuffer,st),Mt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(E),ft,E.width,E.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(E),ft,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ft,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,C)}else{const ot=E.textures;for(let st=0;st<ot.length;st++){const ft=ot[st],Mt=a.convert(ft.format,ft.colorSpace),q=a.convert(ft.type),et=y(ft.internalFormat,Mt,q,ft.normalized,ft.colorSpace);xt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(E),et,E.width,E.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(E),et,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,et,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function He(C,E,K){const ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const st=i.get(E.depthTexture);st.__renderTarget=E;const ft=ot?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||ft.width!==E.width||ft.height!==E.height)&&(ft.width=E.width,ft.height=E.height,E.depthTexture.needsUpdate=!0),ot?ct(E.depthTexture,0):mt(E.depthTexture,0);const Mt=st.__webglTexture,q=_e(E),et=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,ut=E.depthTexture.format===rs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===us)xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,et,Mt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,ut,et,Mt,0);else if(E.depthTexture.format===rs)xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,et,Mt,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,ut,et,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(C){const E=i.get(C),K=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const ot=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){const st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=ot}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let ot=0;ot<6;ot++)He(E.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?He(E.__webglFramebuffer[0],C,0):He(E.__webglFramebuffer,C,0);else if(K){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=s.createRenderbuffer(),Ni(E.__webglDepthbuffer[ot],C,!1);else{const st=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ft)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ni(E.__webglDepthbuffer,C,!1);else{const st=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function gi(C,E,K){const ot=i.get(C);E!==void 0&&Te(ot.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&Ce(C)}function Si(C){const E=C.texture,K=i.get(C),ot=i.get(E);C.addEventListener("dispose",U),R(C);const st=C.textures,ft=C.isWebGLCubeRenderTarget===!0,Mt=st.length>1;if(Mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=E.version,r.memory.textures++),ft){K.__webglFramebuffer=[];for(let q=0;q<6;q++)if(E.mipmaps.length>0){K.__webglFramebuffer[q]=[];for(let et=0;et<E.mipmaps.length;et++)K.__webglFramebuffer[q][et]=s.createFramebuffer()}else K.__webglFramebuffer[q]=s.createFramebuffer()}else{if(E.mipmaps.length>0){K.__webglFramebuffer=[];for(let q=0;q<E.mipmaps.length;q++)K.__webglFramebuffer[q]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let q=0,et=st.length;q<et;q++){const ut=i.get(st[q]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),r.memory.textures++)}if(C.samples>0&&xt(C)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let q=0;q<st.length;q++){const et=st[q];K.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[q]);const ut=a.convert(et.format,et.colorSpace),Lt=a.convert(et.type),D=y(et.internalFormat,ut,Lt,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),$=_e(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,D,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,K.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),Ni(K.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ft){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),de(s.TEXTURE_CUBE_MAP,E);for(let q=0;q<6;q++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)Te(K.__webglFramebuffer[q][et],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,et);else Te(K.__webglFramebuffer[q],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);m(E)?b(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let q=0,et=st.length;q<et;q++){const ut=st[q],Lt=i.get(ut);let D=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Lt.__webglTexture),de(D,ut),Te(K.__webglFramebuffer,C,ut,s.COLOR_ATTACHMENT0+q,D,0),m(ut)&&b(D)}e.unbindTexture()}else{let q=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(q=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(q,ot.__webglTexture),de(q,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)Te(K.__webglFramebuffer[et],C,E,s.COLOR_ATTACHMENT0,q,et);else Te(K.__webglFramebuffer,C,E,s.COLOR_ATTACHMENT0,q,0);m(E)?b(q):E.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ce(C)}function G(C){const E=C.textures;for(let K=0,ot=E.length;K<ot;K++){const st=E[K];if(m(st)&&st.mipmapsAutoUpdate===!0){const ft=A(C),Mt=i.get(st).__webglTexture;e.bindTexture(ft,Mt),b(ft),e.unbindTexture()}}}const _i=[];function Ae(C){if(C.samples>0){if(xt(C)===!1){const E=C.textures,K=C.width,ot=C.height;let st=s.COLOR_BUFFER_BIT;const ft=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=i.get(C),q=E.length>1;if(q)for(let ut=0;ut<E.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ut=0;ut<E.length;ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[ut]);const Lt=i.get(E[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,K,ot,0,0,K,ot,st,s.NEAREST),l===!0&&(_i.length=0,_i.push(s.COLOR_ATTACHMENT0+ut),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&_i.push(ft),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_i))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let ut=0;ut<E.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[ut]);const Lt=i.get(E[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const E=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function _e(C){return Math.min(n.maxSamples,C.samples)}function xt(C){const E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ze(C){const E=r.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Ot(C,E){const K=C.colorSpace,ot=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==qo&&K!==Ss&&(he.getTransfer(K)===Se?(ot!==Tn||st!==$i)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",K)),E}function Ht(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=at,this.getTextureUnits=_t,this.setTextureUnits=At,this.setTexture2D=mt,this.setTexture2DArray=wt,this.setTexture3D=kt,this.setTextureCube=ct,this.rebindTextures=gi,this.setupRenderTarget=Si,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=xt,this.dispose=W}function Vv(s,t){function e(i,n=Ss){let a;const r=he.getTransfer(n);if(i===$i)return s.UNSIGNED_BYTE;if(i===Uh)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Fh)return s.UNSIGNED_SHORT_5_5_5_1;if(i===$f)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Qf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zf)return s.BYTE;if(i===qf)return s.SHORT;if(i===Nr)return s.UNSIGNED_SHORT;if(i===zh)return s.INT;if(i===Wn)return s.UNSIGNED_INT;if(i===Qi)return s.FLOAT;if(i===Rn)return s.HALF_FLOAT;if(i===Jf)return s.ALPHA;if(i===t0)return s.RGB;if(i===Tn)return s.RGBA;if(i===us)return s.DEPTH_COMPONENT;if(i===rs)return s.DEPTH_STENCIL;if(i===Oh)return s.RED;if(i===Gh)return s.RED_INTEGER;if(i===Ys)return s.RG;if(i===Bh)return s.RG_INTEGER;if(i===Hh)return s.RGBA_INTEGER;if(i===Io||i===Po||i===ko||i===zo)if(r===Se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Io)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ko)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Io)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ko)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pc||i===kc||i===zc||i===Uc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Pc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fc||i===Oc||i===Gc||i===Bc||i===Hc||i===jo||i===Kc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Fc||i===Oc)return r===Se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Gc)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bc)return a.COMPRESSED_R11_EAC;if(i===Hc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===jo)return a.COMPRESSED_RG11_EAC;if(i===Kc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wc||i===Vc||i===Xc||i===jc||i===Yc||i===Zc||i===qc||i===$c||i===Qc||i===Jc||i===th||i===eh||i===ih||i===nh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Wc)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jc)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qc)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qc)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jc)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ih)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sh||i===ah||i===rh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===sh)return r===Se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ah)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oh||i===lh||i===Yo||i===ch)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===oh)return a.COMPRESSED_RED_RGTC1_EXT;if(i===lh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ha?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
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

}`;class Yv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new m0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Mn({vertexShader:Xv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zv extends $s{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null;const v=typeof XRWebGLBinding<"u",g=new Yv,p={},w=e.getContextAttributes();let m=null,b=null;const A=[],y=[],M=new qt;let _=null,R=null;const L=new pn;L.viewport=new De;const N=new pn;N.viewport=new De;const U=[L,N],P=new i1;let B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let mt=A[it];return mt===void 0&&(mt=new zl,A[it]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(it){let mt=A[it];return mt===void 0&&(mt=new zl,A[it]=mt),mt.getGripSpace()},this.getHand=function(it){let mt=A[it];return mt===void 0&&(mt=new zl,A[it]=mt),mt.getHandSpace()};function J(it){const mt=y.indexOf(it.inputSource);if(mt===-1)return;const wt=A[mt];wt!==void 0&&(wt.update(it.inputSource,it.frame,c||r),wt.dispatchEvent({type:it.type,data:it.inputSource}))}function X(){n.removeEventListener("select",J),n.removeEventListener("selectstart",J),n.removeEventListener("selectend",J),n.removeEventListener("squeeze",J),n.removeEventListener("squeezestart",J),n.removeEventListener("squeezeend",J),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",Q);for(let it=0;it<A.length;it++){const mt=y[it];mt!==null&&(y[it]=null,A[it].disconnect(mt))}B=null,W=null,g.reset();for(const it in p)delete p[it];if(t.setRenderTarget(m),d=null,u=null,f=null,n=null,b=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(M.width,M.height,!1),R!==null){const it=R.camera;it.fov=R.fov,it.zoom=R.zoom,it.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){a=it,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(it){if(n=it,n!==null){if(m=t.getRenderTarget(),n.addEventListener("select",J),n.addEventListener("selectstart",J),n.addEventListener("selectend",J),n.addEventListener("squeeze",J),n.addEventListener("squeezestart",J),n.addEventListener("squeezeend",J),n.addEventListener("end",X),n.addEventListener("inputsourceschange",Q),w.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,kt=null,ct=null;w.depth&&(ct=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=w.stencil?rs:us,kt=w.stencil?Ha:Wn);const Vt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};f=this.getBinding(),u=f.createProjectionLayer(Vt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ln(u.textureWidth,u.textureHeight,{format:Tn,type:$i,depthTexture:new Wa(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const wt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ln(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),ee.setContext(n),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(it){for(let mt=0;mt<it.removed.length;mt++){const wt=it.removed[mt],kt=y.indexOf(wt);kt>=0&&(y[kt]=null,A[kt].disconnect(wt))}for(let mt=0;mt<it.added.length;mt++){const wt=it.added[mt];let kt=y.indexOf(wt);if(kt===-1){for(let Vt=0;Vt<A.length;Vt++)if(Vt>=y.length){y.push(wt),kt=Vt;break}else if(y[Vt]===null){y[Vt]=wt,kt=Vt;break}if(kt===-1)break}const ct=A[kt];ct&&ct.connect(wt)}}function Z(it,mt){mt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(mt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(n===null)return;let mt=it.near,wt=it.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),P.near=N.near=L.near=mt,P.far=N.far=L.far=wt,(B!==P.near||W!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,W=P.far),P.layers.mask=it.layers.mask|6,L.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;const kt=it.parent,ct=P.cameras;Z(P,kt);for(let Vt=0;Vt<ct.length;Vt++)Z(ct[Vt],kt);P.projectionMatrix.copy(L.projectionMatrix),P.projectionMatrixInverse.copy(L.projectionMatrixInverse),R===null&&it.isPerspectiveCamera&&(R={camera:it,fov:it.fov,zoom:it.zoom}),at(it,P,kt)};function at(it,mt,wt){wt===null?it.matrix.copy(mt.matrixWorld):(it.matrix.copy(wt.matrixWorld),it.matrix.invert(),it.matrix.multiply(mt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(mt.projectionMatrix),it.projectionMatrixInverse.copy(mt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=hh*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(it){l=it,u!==null&&(u.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(it){return p[it]};let _t=null;function At(it,mt){if(h=mt.getViewerPose(c||r),x=mt,h!==null){const wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let kt=!1;wt.length!==P.cameras.length&&(P.cameras.length=0,kt=!0);for(let zt=0;zt<wt.length;zt++){const de=wt[zt];let xe=null;if(d!==null)xe=d.getViewport(de);else{const Be=f.getViewSubImage(u,de);xe=Be.viewport,zt===0&&(t.setRenderTargetTextures(b,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(b))}let ie=U[zt];ie===void 0&&(ie=new pn,ie.layers.enable(zt),ie.viewport=new De,U[zt]=ie),ie.matrix.fromArray(de.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(de.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(xe.x,xe.y,xe.width,xe.height),zt===0&&(P.matrix.copy(ie.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),kt===!0&&P.cameras.push(ie)}const ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const zt=f.getDepthInformation(wt[0]);zt&&zt.isValid&&zt.texture&&g.init(zt,n.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let zt=0;zt<wt.length;zt++){const de=wt[zt].camera;if(de){let xe=p[de];xe||(xe=new m0,p[de]=xe);const ie=f.getCameraImage(de);xe.sourceTexture=ie}}}}for(let wt=0;wt<A.length;wt++){const kt=y[wt],ct=A[wt];kt!==null&&ct!==void 0&&ct.update(kt,mt,c||r)}_t&&_t(it,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),x=null}const ee=new w0;ee.setAnimationLoop(At),this.setAnimationLoop=function(it){_t=it},this.dispose=function(){}}}const qv=new jt,D0=new $t;D0.set(-1,0,0,0,1,0,0,0,1);function $v(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,g0(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,w,m,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(g,p):p.isMeshLambertMaterial?(a(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(g,p),f(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(a(g,p),x(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),v(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,w,m):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=t.get(p),m=w.envMap,b=w.envMapRotation;m&&(g.envMap.value=m,g.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(b)).transpose(),m.isCubeTexture&&m.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(D0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,m){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=m*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Qv(s,t,e,i){let n={},a={};function r(w,m){const b=m.program;i.uniformBlockBinding(w,b,n[w.id])}function o(w,m){let b=n[w.id];b===void 0&&(x(w),b=l(w),n[w.id]=b,w.addEventListener("dispose",g));const A=m.program;i.updateUBOMapping(w,A);const y=t.render.frame;a[w.id]!==y&&(c(w),a[w.id]=y)}function l(w){const m=s.createBuffer(),b=w.__size,A=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,m),s.bufferData(s.UNIFORM_BUFFER,b,A),s.bindBuffer(s.UNIFORM_BUFFER,null),m}function c(w){const m=n[w.id],b=w.uniforms,A=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,m);for(let y=0,M=b.length;y<M;y++){const _=b[y];if(Array.isArray(_))for(let R=0,L=_.length;R<L;R++)h(_[R],y,R,A);else h(_,y,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(w,m,b,A){if(u(w,m,b,A)===!0){const y=w.__offset,M=w.value;if(Array.isArray(M)){let _=0;for(let R=0;R<M.length;R++){const L=M[R],N=v(L,!0);f(L,w.__data,_),_+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,w.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,w.__data)}}function f(w,m,b){typeof w=="number"||typeof w=="boolean"?m[b]=w:w.isMatrix3?(m[b]=w.elements[0],m[b+1]=w.elements[1],m[b+2]=w.elements[2],m[b+3]=0,m[b+4]=w.elements[3],m[b+5]=w.elements[4],m[b+6]=w.elements[5],m[b+7]=0,m[b+8]=w.elements[6],m[b+9]=w.elements[7],m[b+10]=w.elements[8],m[b+11]=0):ArrayBuffer.isView(w)?m.set(w.subarray(0,m.length-b),b):w.toArray(m,b)}function u(w,m,b,A){const y=w.value,M=m+"_"+b;if(Array.isArray(y)){A[M]===void 0&&(A[M]=[]);const _=A[M];let R=!1;for(let L=0;L<y.length;L++)d(y[L],_,L)===!0&&(R=!0);return R}return d(y,A,M)}function d(w,m,b){if(m[b]===void 0)return typeof w=="number"||typeof w=="boolean"?m[b]=w:ArrayBuffer.isView(w)?m[b]=w.slice():m[b]=w.clone(),!0;{const A=m[b];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return m[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(A.equals(w)===!1)return A.copy(w),!0}}return!1}function x(w){const m=w.uniforms;let b=0;const A=16;for(let M=0,_=m.length;M<_;M++){const R=Array.isArray(m[M])?m[M]:[m[M]];for(let L=0,N=R.length;L<N;L++){const U=R[L],P=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(m[M])||Array.isArray(U.value);let W=b;for(let X=0,Q=P.length;X<Q;X++){const Z=P[X],at=v(Z,B),_t=b%A,At=_t%at.boundary,ee=_t+At;b+=At,ee!==0&&A-ee<at.storage&&(b+=A-ee),X===0&&(W=b),b+=at.storage}const J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((b-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}const y=b%A;return y>0&&(b+=A-y),w.__size=b,w.__cache={},this}function v(w,m){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",w),m===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(w){const m=w.target;m.removeEventListener("dispose",g),s.deleteBuffer(n[m.id]),delete n[m.id],delete a[m.id]}function p(){for(const w in n)s.deleteBuffer(n[w]);n={},a={}}return{bind:r,update:o,dispose:p}}const Jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zn=null;function t2(){return zn===null&&(zn=new ml(Jv,16,16,Ys,Rn),zn.name="DFG_LUT",zn.minFilter=pi,zn.magFilter=pi,zn.wrapS=os,zn.wrapT=os,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class e2{constructor(t={}){const{canvas:e=xm(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=$i}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=r;const v=d,g=new Set([Hh,Bh,Gh]),p=new Set([$i,Wn,Nr,Ha,Uh,Fh]),w=new Uint32Array(4),m=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,y=null;const M=[],_=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let N=!1,U=null,P=null,B=null,W=null;this._outputColorSpace=Ci;let J=0,X=0,Q=null,Z=-1,at=null;const _t=new De,At=new De;let ee=null;const it=new Wt(0);let mt=0,wt=e.width,kt=e.height,ct=1,Vt=null,ke=null;const zt=new De(0,0,wt,kt),de=new De(0,0,wt,kt);let xe=!1;const ie=new Ka,Be=new Yh;let ve=!1,yi=!1;const Te=new jt,Ni=new k,He=new De,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gi=!1;function Si(){return Q===null?ct:1}let G=i;function _i(T,z){return e.getContext(T,z)}let Ae,_e,xt,ze,Ot,Ht,C,E,K,ot,st,ft,Mt,q,et,ut,Lt,D,$,lt,ht,bt,rt;try{const T={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ph}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),G===null){const z="webgl2";if(G=_i(z,T),G===null)throw _i(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),ge("WebGLRenderer: "+T.message),T}function Gt(){Ae=new sM(G),Ae.init(),ht=new Vv(G,Ae),_e=new jx(G,Ae,t,ht),xt=new Kv(G,Ae),_e.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),P=G.createFramebuffer(),B=G.createFramebuffer(),W=G.createFramebuffer(),ze=new oM(G),Ot=new Cv,Ht=new Wv(G,Ae,xt,Ot,_e,ht,ze),C=new nM(L),E=new a1(G),bt=new Vx(G,E),K=new aM(G,E,ze,bt),ot=new cM(G,K,E,bt,ze),D=new lM(G,_e,Ht),et=new Yx(Ot),st=new Lv(L,C,Ae,_e,bt,et),ft=new $v(L,Ot),Mt=new Dv,q=new Uv(Ae),Lt=new Wx(L,C,xt,ot,x,l),ut=new Hv(L,ot,_e),rt=new Qv(G,ze,_e,xt),$=new Xx(G,Ae,ze),lt=new rM(G,Ae,ze),ze.programs=st.programs,L.capabilities=_e,L.extensions=Ae,L.properties=Ot,L.renderLists=Mt,L.shadowMap=ut,L.state=xt,L.info=ze}v!==$i&&(R=new uM(v,e.width,e.height,o,n,a));const nt=new Zv(L,G);this.xr=nt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const T=Ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(T){T===void 0||T===ct||(ct=T,this.setSize(wt,kt,!1))},this.getSize=function(T){return T.set(wt,kt)},this.setSize=function(T,z,j=!0){if(nt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,kt=z,e.width=Math.floor(T*ct),e.height=Math.floor(z*ct),j===!0&&(e.style.width=T+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(wt*ct,kt*ct).floor()},this.setDrawingBufferSize=function(T,z,j){wt=T,kt=z,ct=j,e.width=Math.floor(T*j),e.height=Math.floor(z*j),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(v===$i){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(_t)},this.getViewport=function(T){return T.copy(zt)},this.setViewport=function(T,z,j,H){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,z,j,H),xt.viewport(_t.copy(zt).multiplyScalar(Si()).round())},this.getScissor=function(T){return T.copy(de)},this.setScissor=function(T,z,j,H){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,z,j,H),xt.scissor(At.copy(de).multiplyScalar(Si()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(T){xt.setScissorTest(xe=T)},this.setOpaqueSort=function(T){Vt=T},this.setTransparentSort=function(T){ke=T},this.getClearColor=function(T){return T.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,j=!0){let H=0;if(T){let V=!1;if(Q!==null){const gt=Q.texture.format;V=g.has(gt)}if(V){const gt=Q.texture.type,St=p.has(gt),vt=Lt.getClearColor(),Et=Lt.getClearAlpha(),It=vt.r,Ct=vt.g,ae=vt.b;St?(w[0]=It,w[1]=Ct,w[2]=ae,w[3]=Et,G.clearBufferuiv(G.COLOR,0,w)):(m[0]=It,m[1]=Ct,m[2]=ae,m[3]=Et,G.clearBufferiv(G.COLOR,0,m))}else H|=G.COLOR_BUFFER_BIT}z&&(H|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(H|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&G.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),R!==null&&R.dispose(),Lt.dispose(),Mt.dispose(),q.dispose(),Ht.dispose(),Ot.dispose(),C.dispose(),ot.dispose(),K.dispose(),bt.dispose(),rt.dispose(),st.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",nn),nt.removeEventListener("sessionend",Ki),qe.stop()};function Qt(T){T.preventDefault(),Jo("WebGLRenderer: Context Lost."),N=!0}function Dt(){Jo("WebGLRenderer: Context Restored."),N=!1;const T=ze.autoReset,z=ut.enabled,j=ut.autoUpdate,H=ut.needsUpdate,V=ut.type;Gt(),ze.autoReset=T,ut.enabled=z,ut.autoUpdate=j,ut.needsUpdate=H,ut.type=V}function dt(T){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ft(T){const z=T.target;z.removeEventListener("dispose",Ft),Ke(z)}function Ke(T){Ii(T),Ot.remove(T)}function Ii(T){const z=Ot.get(T).programs;z!==void 0&&(z.forEach(function(j){st.releaseProgram(j)}),(T.isShaderMaterial||T.isNodeMaterial)&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,j,H,V,gt){z===null&&(z=Ce);const St=V.isMesh&&V.matrixWorld.determinantAffine()<0,vt=Yn(T,z,j,H,V);xt.setMaterial(H,St);let Et=j.index,It=1;if(H.wireframe===!0){if(Et=K.getWireframeAttribute(j),Et===void 0)return;It=2}const Ct=j.drawRange,ae=j.attributes.position;let Nt=Ct.start*It,Xt=(Ct.start+Ct.count)*It;gt!==null&&(Nt=Math.max(Nt,gt.start*It),Xt=Math.min(Xt,(gt.start+gt.count)*It)),Et!==null?(Nt=Math.max(Nt,0),Xt=Math.min(Xt,Et.count)):ae!=null&&(Nt=Math.max(Nt,0),Xt=Math.min(Xt,ae.count));const Ue=Xt-Nt;if(Ue<0||Ue===1/0)return;bt.setup(V,H,vt,j,Et);let fe,we=$;if(Et!==null&&(fe=E.get(Et),we=lt,we.setIndex(fe)),V.isMesh)H.wireframe===!0?(xt.setLineWidth(H.wireframeLinewidth*Si()),we.setMode(G.LINES)):we.setMode(G.TRIANGLES);else if(V.isLine){let Ze=H.linewidth;Ze===void 0&&(Ze=1),xt.setLineWidth(Ze*Si()),V.isLineSegments?we.setMode(G.LINES):V.isLineLoop?we.setMode(G.LINE_LOOP):we.setMode(G.LINE_STRIP)}else V.isPoints?we.setMode(G.POINTS):V.isSprite&&we.setMode(G.TRIANGLES);if(V.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))we.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ze=V._multiDrawStarts,Rt=V._multiDrawCounts,ni=V._multiDrawCount,oe=Et?E.get(Et).bytesPerElement:1,Nn=Ot.get(H).currentProgram.getUniforms();for(let si=0;si<ni;si++)Nn.setValue(G,"_gl_DrawID",si),we.render(Ze[si]/oe,Rt[si])}else if(V.isInstancedMesh)we.renderInstances(Nt,Ue,V.count);else if(j.isInstancedBufferGeometry){const Ze=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Rt=Math.min(j.instanceCount,Ze);we.renderInstances(Nt,Ue,Rt)}else we.render(Nt,Ue)};function tr(T,z,j,H){U!==null&&T.isNodeMaterial&&U.setObject(H,T),ve===!0&&et.setState(T,j,!1),T.transparent===!0&&T.side===mn&&T.forceSinglePass===!1?(T.side=Bi,T.needsUpdate=!0,Ps(T,z,H),T.side=Vs,T.needsUpdate=!0,Ps(T,z,H),T.side=mn):Ps(T,z,H)}this.compile=function(T,z,j=null){j===null&&(j=T),U!==null&&U.renderStart(T,z,j),y=q.get(j),y.init(z),_.push(y),j.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),T!==j&&T.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),yi=this.localClippingEnabled,ve=et.init(this.clippingPlanes,yi),ve===!0&&et.setGlobalState(this.clippingPlanes,z),U!==null&&ut.render(y.state.shadowsArray,j,z);const H=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const gt=V.material;if(gt)if(Array.isArray(gt))for(let St=0;St<gt.length;St++){const vt=gt[St];tr(vt,j,z,V),H.add(vt)}else tr(gt,j,z,V),H.add(gt)}),y=_.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(T,z,j=null){const H=this.compile(T,z,j);return new Promise(V=>{function gt(){if(H.forEach(function(St){const Et=Ot.get(St).currentProgram;(Et===void 0||Et.isReady())&&H.delete(St)}),H.size===0){V(T);return}setTimeout(gt,10)}Ae.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Ns=null;function bl(T){Ns&&Ns(T)}function nn(){qe.stop()}function Ki(){qe.start()}const qe=new w0;qe.setAnimationLoop(bl),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(T){Ns=T,nt.setAnimationLoop(T),T===null?qe.stop():qe.start()},nt.addEventListener("sessionstart",nn),nt.addEventListener("sessionend",Ki),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(T,z);const j=nt.enabled===!0&&nt.isPresenting===!0,H=R!==null&&(Q===null||j)&&R.begin(L,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(z),z=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(L,T,z,Q),y=q.get(T,_.length),y.init(z),y.state.textureUnits=Ht.getTextureUnits(),_.push(y),Te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Be.setFromArrayCamera(z):ie.setFromProjectionMatrix(Te,An,z.reversedDepth),yi=this.localClippingEnabled,ve=et.init(this.clippingPlanes,yi),A=Mt.get(T,M.length),A.init(),M.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){const St=L.xr.getDepthSensingMesh();St!==null&&Is(St,z,-1/0,L.sortObjects)}Is(T,z,0,L.sortObjects),A.finish(),U!==null&&U.updateLights(y.state.lightsArray),L.sortObjects===!0&&A.sort(Vt,ke),gi=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,gi&&Lt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ve===!0&&et.beginShadows();const V=y.state.shadowsArray;if(ut.render(V,T,z),ve===!0&&et.endShadows(),(H&&R.hasRenderPass())===!1){const St=A.opaque,vt=A.transmissive;if(y.setupLights(),z.isArrayCamera){const Et=z.cameras;if(vt.length>0)for(let It=0,Ct=Et.length;It<Ct;It++){const ae=Et[It];aa(St,vt,T,ae)}gi&&Lt.render(T);for(let It=0,Ct=Et.length;It<Ct;It++){const ae=Et[It];er(A,T,ae,ae.viewport)}}else vt.length>0&&aa(St,vt,T,z),gi&&Lt.render(T),er(A,T,z)}Q!==null&&X===0&&(Ht.updateMultisampleRenderTarget(Q),Ht.updateRenderTargetMipmap(Q)),H&&R.end(L),T.isScene===!0&&T.onAfterRender(L,T,z),bt.resetDefaultState(),Z=-1,at=null,_.pop(),_.length>0?(y=_[_.length-1],Ht.setTextureUnits(y.state.textureUnits),ve===!0&&et.setGlobalState(L.clippingPlanes,y.state.camera)):y=null,M.pop(),M.length>0?A=M[M.length-1]:A=null,U!==null&&U.renderEnd()};function Is(T,z,j,H){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){const St=z.isArrayCamera?Be:ie;if(!T.frustumCulled||T.intersectsFrustum(St)){H&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);const vt=ot.update(T),Et=T.material;Et.visible&&A.push(T,vt,Et,j,He.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){const St=z.isArrayCamera?Be:ie;if(!T.frustumCulled||T.intersectsFrustum(St)){const vt=ot.update(T),Et=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),He.copy(vt.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(Et)){const It=vt.groups;for(let Ct=0,ae=It.length;Ct<ae;Ct++){const Nt=It[Ct],Xt=Et[Nt.materialIndex];Xt&&Xt.visible&&A.push(T,vt,Xt,j,He.z,Nt,z)}}else Et.visible&&A.push(T,vt,Et,j,He.z,null,z)}}}const gt=T.children;for(let St=0,vt=gt.length;St<vt;St++)Is(gt[St],z,j,H)}function er(T,z,j,H){const{opaque:V,transmissive:gt,transparent:St}=T;y.setupLightsView(j),ve===!0&&et.setGlobalState(L.clippingPlanes,j),H&&xt.viewport(_t.copy(H)),V.length>0&&ra(V,z,j),gt.length>0&&ra(gt,z,j),St.length>0&&ra(St,z,j),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function aa(T,z,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[H.id]===void 0){const Nt=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[H.id]=new Ln(1,1,{generateMipmaps:!0,type:Nt?Rn:$i,minFilter:js,samples:Math.max(4,_e.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}const gt=y.state.transmissionRenderTarget[H.id],St=H.viewport||_t;gt.setSize(St.z*L.transmissionResolutionScale,St.w*L.transmissionResolutionScale);const vt=L.getRenderTarget(),Et=L.getActiveCubeFace(),It=L.getActiveMipmapLevel();L.setRenderTarget(gt),L.getClearColor(it),mt=L.getClearAlpha(),mt<1&&L.setClearColor(16777215,.5),L.clear(),gi&&Lt.render(j);const Ct=L.toneMapping;L.toneMapping=Kn;const ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),y.setupLightsView(H),ve===!0&&et.setGlobalState(L.clippingPlanes,H),ra(T,j,H),Ht.updateMultisampleRenderTarget(gt),Ht.updateRenderTargetMipmap(gt),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Xt=0,Ue=z.length;Xt<Ue;Xt++){const fe=z[Xt],{object:we,geometry:Ze,material:Rt,group:ni}=fe;if(Rt.side===mn&&we.layers.test(H.layers)){const oe=Rt.side;Rt.side=Bi,Rt.needsUpdate=!0,oa(we,j,H,Ze,Rt,ni),Rt.side=oe,Rt.needsUpdate=!0,Nt=!0}}Nt===!0&&(Ht.updateMultisampleRenderTarget(gt),Ht.updateRenderTargetMipmap(gt))}L.setRenderTarget(vt,Et,It),L.setClearColor(it,mt),ae!==void 0&&(H.viewport=ae),L.toneMapping=Ct}function ra(T,z,j){const H=z.isScene===!0?z.overrideMaterial:null;for(let V=0,gt=T.length;V<gt;V++){const St=T[V],{object:vt,geometry:Et,group:It}=St;let Ct=St.material;Ct.allowOverride===!0&&H!==null&&(Ct=H),vt.layers.test(j.layers)&&oa(vt,z,j,Et,Ct,It)}}function oa(T,z,j,H,V,gt){U!==null&&V.isNodeMaterial&&U.setObject(T,V),T.onBeforeRender(L,z,j,H,V,gt),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(L,z,j,H,T,gt),V.transparent===!0&&V.side===mn&&V.forceSinglePass===!1?(V.side=Bi,V.needsUpdate=!0,L.renderBufferDirect(j,z,H,V,T,gt),V.side=Vs,V.needsUpdate=!0,L.renderBufferDirect(j,z,H,V,T,gt),V.side=mn):L.renderBufferDirect(j,z,H,V,T,gt),T.onAfterRender(L,z,j,H,V,gt)}function ds(T){let z=0;for(const j of T)j.texture!==null&&z++;return z}function Ps(T,z,j){z.isScene!==!0&&(z=Ce);const H=Ot.get(T),V=y.state.lights,gt=y.state.shadowsArray,St=V.state.version,vt=st.getParameters(T,V.state,gt,z,j,y.state.lightProbeGridArray),Et=st.getProgramCacheKey(vt);let It=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,H.fog=z.fog;const Ct=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=C.get(T.envMap||H.environment,Ct),H.envMapRotation=H.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",Ft),It=new Map,H.programs=It,H.programVariants=new Map);let ae=It.get(Et);if(ae!==void 0){if(H.currentProgram===ae&&H.lightsStateVersion===St)return nr(T,vt),ae}else vt.uniforms=st.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,j,vt),T.onBeforeCompile(vt,L),ae=st.acquireProgram(vt,Et),It.set(Et,ae),H.uniforms=vt.uniforms;const Nt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=et.uniform),nr(T,vt),H.needsLights=Hr(T),H.lightsStateVersion=St,H.needsLights&&(Nt.ambientLightColor.value=V.state.ambient,Nt.sunLights.value=V.state.sun,Nt.sunLightShadows.value=V.state.sunShadow,Nt.directionalLights.value=V.state.directional,Nt.directionalLightShadows.value=V.state.directionalShadow,Nt.spotLights.value=V.state.spot,Nt.spotLightShadows.value=V.state.spotShadow,Nt.rectAreaLights.value=V.state.rectArea,Nt.ltc_1.value=V.state.rectAreaLTC1,Nt.ltc_2.value=V.state.rectAreaLTC2,Nt.pointLights.value=V.state.point,Nt.pointLightShadows.value=V.state.pointShadow,Nt.hemisphereLights.value=V.state.hemi,Nt.sunShadowMatrix.value=V.state.sunShadowMatrix,Nt.sunShadowCascade.value=V.state.sunShadowCascade,Nt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Nt.spotLightMatrix.value=V.state.spotLightMatrix,Nt.spotLightMap.value=V.state.spotLightMap,Nt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=ds(y.state.lightProbeGridArray),H.currentProgram=ae,H.uniformsList=null,ae}function yl(T,z,j,H,V){const gt=Ot.get(T),St=gt.currentProgram.id+","+H+","+V;let vt=gt.programVariants.get(St);return vt===void 0?(vt=Ps(T,z,j),gt.programVariants.set(St,vt)):(gt.currentProgram=vt,gt.uniformsList=null,gt.outputColorSpace=H,gt.toneMapping=V),vt}function ir(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=Uo.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function nr(T,z){const j=Ot.get(T);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function Yn(T,z,j,H,V){z.isScene!==!0&&(z=Ce),Ht.resetTextureUnits();const gt=z.fog,St=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?z.environment:null,vt=Q===null?L.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:he.workingColorSpace,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,It=C.get(H.envMap||St,Et),Ct=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ae=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Nt=!!j.morphAttributes.position,Xt=!!j.morphAttributes.normal,Ue=!!j.morphAttributes.color;let fe=Kn;H.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(fe=L.toneMapping);const we=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ze=we!==void 0?we.length:0,Rt=Ot.get(H),ni=y.state.lights;if(ve===!0&&(yi===!0||T!==at)){const be=T===at&&H.id===Z;et.setState(H,T,be)}let oe=!1,Nn=!1;H.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==ni.state.version||V.isBatchedMesh&&Rt.batching===!1||!V.isBatchedMesh&&Rt.batching===!0||V.isBatchedMesh&&Rt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Rt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Rt.instancing===!1||!V.isInstancedMesh&&Rt.instancing===!0||V.isSkinnedMesh&&Rt.skinning===!1||!V.isSkinnedMesh&&Rt.skinning===!0||V.isInstancedMesh&&Rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Rt.instancingMorph===!1&&V.morphTexture!==null||Rt.envMap!==It||H.fog===!0&&Rt.fog!==gt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==et.numPlanes||Rt.numIntersection!==et.numIntersection)||Rt.vertexAlphas!==Ct||Rt.vertexTangents!==ae||Rt.morphTargets!==Nt||Rt.morphNormals!==Xt||Rt.morphColors!==Ue||Rt.morphTargetsCount!==Ze||Rt.numLightProbeGrids!==ds(y.state.lightProbeGridArray)?oe=!0:(Rt.outputColorSpace!==vt||Rt.toneMapping!==fe)&&(Nn=!0):(oe=!0,Rt.__version=H.version);let si=Rt.currentProgram;(oe===!0||Nn===!0)&&(si=Nn===!0?yl(H,z,V,vt,fe):Ps(H,z,V),U&&H.isNodeMaterial&&U.onUpdateProgram(H,si,Rt));let ha=!1,Pi=!1,Zn=!1;const re=si.getUniforms(),We=Rt.uniforms;if(xt.useProgram(si.program)&&(ha=!0,Pi=!0,Zn=!0),H.id!==Z&&(Z=H.id,Pi=!0),ha||at!==T){xt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),re.setValue(G,"projectionMatrix",T.projectionMatrix),re.setValue(G,"viewMatrix",T.matrixWorldInverse);const Ve=re.map.cameraPosition;Ve!==void 0&&Ve.setValue(G,Ni.setFromMatrixPosition(T.matrixWorld)),_e.logarithmicDepthBuffer&&re.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&re.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),at!==T&&(at=T,Pi=!0,Zn=!0)}if(Rt.needsLights&&(ni.state.sunShadowMap.length>0&&re.setValue(G,"sunShadowMap",ni.state.sunShadowMap,Ht),ni.state.directionalShadowMap.length>0&&re.setValue(G,"directionalShadowMap",ni.state.directionalShadowMap,Ht),ni.state.spotShadowMap.length>0&&re.setValue(G,"spotShadowMap",ni.state.spotShadowMap,Ht),ni.state.pointShadowMap.length>0&&re.setValue(G,"pointShadowMap",ni.state.pointShadowMap,Ht)),V.isSkinnedMesh){re.setOptional(G,V,"bindMatrix"),re.setOptional(G,V,"bindMatrixInverse");const be=V.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),re.setValue(G,"boneTexture",be.boneTexture,Ht))}V.isBatchedMesh&&(re.setOptional(G,V,"batchingTexture"),re.setValue(G,"batchingTexture",V._matricesTexture,Ht),re.setOptional(G,V,"batchingIdTexture"),re.setValue(G,"batchingIdTexture",V._indirectTexture,Ht),re.setOptional(G,V,"batchingColorTexture"),V._colorsTexture!==null&&re.setValue(G,"batchingColorTexture",V._colorsTexture,Ht));const Wi=j.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&D.update(V,j,si),(Pi||Rt.receiveShadow!==V.receiveShadow)&&(Rt.receiveShadow=V.receiveShadow,re.setValue(G,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&z.environment!==null&&(We.envMapIntensity.value=z.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=t2()),Pi){if(re.setValue(G,"toneMappingExposure",L.toneMappingExposure),Rt.needsLights&&la(We,Zn),gt&&H.fog===!0&&ft.refreshFogUniforms(We,gt),ft.refreshMaterialUniforms(We,H,ct,kt,y.state.transmissionRenderTarget[T.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){const be=b;let Ve=0;for(const Vi of y.state.lightProbeGridArray)Vi.texture!==null&&(be.textures[Ve]=Vi.texture,be.min[Ve]=Vi.boundingBox.min,be.max[Ve]=Vi.boundingBox.max,be.resolution[Ve]=Vi.resolution,be.intensity[Ve]=Vi.intensity,Ve++);for(const Vi in be)be[Vi].length=Ve;We.probesSH.value=be.textures,We.probesMin.value=be.min,We.probesMax.value=be.max,We.probesResolution.value=be.resolution,We.probesIntensity.value=be.intensity}Uo.upload(G,ir(Rt),We,Ht)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Uo.upload(G,ir(Rt),We,Ht),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&re.setValue(G,"center",V.center),re.setValue(G,"modelViewMatrix",V.modelViewMatrix),re.setValue(G,"normalMatrix",V.normalMatrix),re.setValue(G,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const be=H.uniformsGroups;for(let Ve=0,Vi=be.length;Ve<Vi;Ve++){const ua=be[Ve];rt.update(ua,si),rt.bind(ua,si)}}return si}function la(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Hr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,z,j){const H=Ot.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ot.get(T.texture).__webglTexture=z,Ot.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){const j=Ot.get(T);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,j=0){Q=T,J=z,X=j;let H=null,V=!1,gt=!1;if(T){const vt=Ot.get(T);if(vt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(G.FRAMEBUFFER,vt.__webglFramebuffer),_t.copy(T.viewport),At.copy(T.scissor),ee=T.scissorTest,xt.viewport(_t),xt.scissor(At),xt.setScissorTest(ee),Z=-1;return}else if(vt.__webglFramebuffer===void 0)Ht.setupRenderTarget(T);else if(vt.__hasExternalTextures)Ht.rebindTextures(T,Ot.get(T.texture).__webglTexture,Ot.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ct=T.depthTexture;if(vt.__boundDepthTexture!==Ct){if(Ct!==null&&Ot.has(Ct)&&(T.width!==Ct.image.width||T.height!==Ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(T)}}const Et=T.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(gt=!0);const It=Ot.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(It[z])?H=It[z][j]:H=It[z],V=!0):T.samples>0&&Ht.useMultisampledRTT(T)===!1?H=Ot.get(T).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[j]:H=It,_t.copy(T.viewport),At.copy(T.scissor),ee=T.scissorTest}else _t.copy(zt).multiplyScalar(ct).round(),At.copy(de).multiplyScalar(ct).round(),ee=xe;if(j!==0&&(H=P),xt.bindFramebuffer(G.FRAMEBUFFER,H)&&xt.drawBuffers(T,H),xt.viewport(_t),xt.scissor(At),xt.setScissorTest(ee),V){const vt=Ot.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,j)}else if(gt){const vt=z;for(let Et=0;Et<T.textures.length;Et++){const It=Ot.get(T.textures[Et]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Et,It.__webglTexture,j,vt)}}else if(T!==null&&j!==0){const vt=Ot.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,vt.__webglTexture,j)}Z=-1};function ca(T){const z=Ot.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=_e.textureFormatReadable(T.format),z.__typeReadable=_e.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,j,H,V,gt,St,vt=0){if(!(T&&T.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Et=Et[St]),Array.isArray(Et)&&(Et=Et[0]),Et){const It=xt.getBoundFramebuffer(G.READ_FRAMEBUFFER);xt.bindFramebuffer(G.READ_FRAMEBUFFER,Et);try{const Ct=T.textures[vt],ae=Ct.format,Nt=Ct.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+vt);const Xt=ca(Ct);if(Xt.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-H&&j>=0&&j<=T.height-V&&G.readPixels(z,j,H,V,ht.convert(ae),ht.convert(Nt),gt)}finally{xt.bindFramebuffer(G.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,z,j,H,V,gt,St,vt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ot.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(Et=Et[St]),Array.isArray(Et)&&(Et=Et[0]),Et)if(z>=0&&z<=T.width-H&&j>=0&&j<=T.height-V){const It=xt.getBoundFramebuffer(G.READ_FRAMEBUFFER);xt.bindFramebuffer(G.READ_FRAMEBUFFER,Et);const Ct=T.textures[vt],ae=Ct.format,Nt=Ct.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+vt);const Xt=ca(Ct);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ue),G.bufferData(G.PIXEL_PACK_BUFFER,gt.byteLength,G.STREAM_READ),G.readPixels(z,j,H,V,ht.convert(ae),ht.convert(Nt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(G.READ_FRAMEBUFFER,It);const fe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Mm(G,fe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ue),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,gt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ue),G.deleteSync(fe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,j=0){const H=Math.pow(2,-j),V=Math.floor(T.image.width*H),gt=Math.floor(T.image.height*H),St=z!==null?z.x:0,vt=z!==null?z.y:0;Ht.setTexture2D(T,0),xt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,St,vt,V,gt),xt.unbindTexture()},this.copyTextureToTexture=function(T,z,j=null,H=null,V=0,gt=0){let St,vt,Et,It,Ct,ae,Nt,Xt,Ue;const fe=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(j!==null)St=j.max.x-j.min.x,vt=j.max.y-j.min.y,Et=j.isBox3?j.max.z-j.min.z:1,It=j.min.x,Ct=j.min.y,ae=j.isBox3?j.min.z:0;else{const re=Math.pow(2,-V);St=Math.floor(T.width*re),vt=Math.floor(T.height*re),T.isDataArrayTexture?Et=fe.depth:T.isData3DTexture?Et=Math.floor(fe.depth*re):Et=1,It=0,Ct=0,ae=0}H!==null?(Nt=H.x,Xt=H.y,Ue=H.z):(Nt=0,Xt=0,Ue=0);const we=ht.convert(z.format),Ze=ht.convert(z.type);let Rt;z.isData3DTexture?(Ht.setTexture3D(z,0),Rt=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ht.setTexture2DArray(z,0),Rt=G.TEXTURE_2D_ARRAY):(Ht.setTexture2D(z,0),Rt=G.TEXTURE_2D),xt.activeTexture(G.TEXTURE0),xt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),xt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),xt.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);const ni=xt.getParameter(G.UNPACK_ROW_LENGTH),oe=xt.getParameter(G.UNPACK_IMAGE_HEIGHT),Nn=xt.getParameter(G.UNPACK_SKIP_PIXELS),si=xt.getParameter(G.UNPACK_SKIP_ROWS),ha=xt.getParameter(G.UNPACK_SKIP_IMAGES);xt.pixelStorei(G.UNPACK_ROW_LENGTH,fe.width),xt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,fe.height),xt.pixelStorei(G.UNPACK_SKIP_PIXELS,It),xt.pixelStorei(G.UNPACK_SKIP_ROWS,Ct),xt.pixelStorei(G.UNPACK_SKIP_IMAGES,ae);const Pi=T.isDataArrayTexture||T.isData3DTexture,Zn=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){const re=Ot.get(T),We=Ot.get(z),Wi=Ot.get(re.__renderTarget),be=Ot.get(We.__renderTarget);xt.bindFramebuffer(G.READ_FRAMEBUFFER,Wi.__webglFramebuffer),xt.bindFramebuffer(G.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ve=0;Ve<Et;Ve++)Pi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.get(T).__webglTexture,V,ae+Ve),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.get(z).__webglTexture,gt,Ue+Ve)),G.blitFramebuffer(It,Ct,It+St,Ct+vt,Nt,Xt,Nt+St,Xt+vt,G.DEPTH_BUFFER_BIT,G.NEAREST);xt.bindFramebuffer(G.READ_FRAMEBUFFER,null),xt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Ot.has(T)){const re=Ot.get(T),We=Ot.get(z);xt.bindFramebuffer(G.READ_FRAMEBUFFER,B),xt.bindFramebuffer(G.DRAW_FRAMEBUFFER,W);for(let Wi=0;Wi<Et;Wi++)Pi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,re.__webglTexture,V,ae+Wi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,re.__webglTexture,V),Zn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.__webglTexture,gt,Ue+Wi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,We.__webglTexture,gt),V!==0?G.blitFramebuffer(It,Ct,It+St,Ct+vt,Nt,Xt,Nt+St,Xt+vt,G.COLOR_BUFFER_BIT,G.NEAREST):Zn?G.copyTexSubImage3D(Rt,gt,Nt,Xt,Ue+Wi,It,Ct,St,vt):G.copyTexSubImage2D(Rt,gt,Nt,Xt,It,Ct,St,vt);xt.bindFramebuffer(G.READ_FRAMEBUFFER,null),xt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Zn?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Rt,gt,Nt,Xt,Ue,St,vt,Et,we,Ze,fe.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Rt,gt,Nt,Xt,Ue,fe.width,fe.height,Et,we,fe.data):G.texSubImage3D(Rt,gt,Nt,Xt,Ue,St,vt,Et,we,Ze,fe):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,gt,Nt,Xt,St,vt,we,Ze,fe.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,gt,Nt,Xt,fe.width,fe.height,we,fe.data):G.texSubImage2D(G.TEXTURE_2D,gt,Nt,Xt,St,vt,we,Ze,fe);xt.pixelStorei(G.UNPACK_ROW_LENGTH,ni),xt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,oe),xt.pixelStorei(G.UNPACK_SKIP_PIXELS,Nn),xt.pixelStorei(G.UNPACK_SKIP_ROWS,si),xt.pixelStorei(G.UNPACK_SKIP_IMAGES,ha),gt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Rt),xt.unbindTexture()},this.initRenderTarget=function(T){Ot.get(T).__webglFramebuffer===void 0&&Ht.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ht.setTextureCube(T,0):T.isData3DTexture?Ht.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ht.setTexture2DArray(T,0):Ht.setTexture2D(T,0),xt.unbindTexture()},this.resetState=function(){J=0,X=0,Q=null,xt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}const ri=(s,t)=>{try{return JSON.parse((localStorage.getItem(s)??"").replace(/"plate":/g,'"name":'))??t}catch{return t}},ti=(s,t)=>{try{localStorage.setItem(s,JSON.stringify(t))}catch{}},me={pistol:{name:"Dot",gun:"Pistol",body:"dot",gait:{bob:.11,step:.9,stride:2.9,lean:.14,roll:.05,nod:.1,splay:.1},hold:{gun:"pistol",up:[[-.12,-.02,.5],0,0],low:[[-.27,-.4,.2],.7,.1],muzzle:[0,.09,.32],twist:.25},joins:["Took you long enough."],loses:["Not one of us. Not again."]},shotgun:{name:"Bull",gun:"Shotgun",body:"bull",gait:{bob:.05,step:.6,stride:2.2,lean:.02,roll:.14,nod:.03,splay:.3},hold:{gun:"shotgun",up:[[-.16,-.2,.38],0,0],low:[[-.3,-.42,.42],.3,.75],fore:[.03,-.05,.26],lone:!0,muzzle:[0,.1,.85],twist:-.3},joins:["Stand behind me, kids.","Somebody owes me a truck."],loses:["They will pay for that one."]},smg:{name:"Spike",gun:"SMG",body:"spike",gait:{bob:.07,step:.9,stride:2.4,lean:.26,roll:.08,nod:.18,splay:.12},hold:{gun:"smg",up:[[-.18,-.16,.46],0,0],low:[[-.3,-.42,.24],.5,.15],muzzle:[0,.1,.46],twist:.2},joins:["I had it under control.","Finally, an audience."],loses:["Hey. Hey, get up."]},rifle:{name:"Vesper",gun:"Rifle",body:"vesper",gait:{bob:.015,step:.5,stride:2.5,lean:.03,roll:.015,nod:.01,splay:.06},hold:{gun:"rifle",up:[[-.13,-.08,.28],0,0],low:[[-.2,-.34,.24],.35,.8],fore:[0,.03,.42],muzzle:[0,.1,1.15],twist:-.35},joins:["I saw you coming an hour ago."],loses:["I should have seen it."]},medic:{name:"Doc",gun:"Medic",body:"doc",gait:{bob:.06,step:.8,stride:3.6,lean:.18,roll:.07,nod:.05,splay:.3},hold:{gun:"pistol",up:[[-.26,-.1,.58],0,0],low:[[-.36,-.36,.26],.6,.1],hand:[-.01,-.02,.03],muzzle:[0,.09,.32],twist:.2},joins:["Who is bleeding? Everyone. Good."],loses:["I only had two hands."]},launcher:{name:"Nana",gun:"Grenades",body:"nana",gait:{bob:.05,step:.75,stride:4.2,lean:.06,roll:.16,nod:.04,splay:.42},hold:{gun:"launcher",up:[[-.1,-.2,.34],-.22,0],low:[[-.22,-.4,.42],.3,.6],fore:[.03,-.03,.16],lone:!0,muzzle:[0,.17,.66],twist:-.25},joins:["Cover your ears, dear.","I brought biscuits. And these."],loses:["Such a nice kid."]},flamer:{name:"Ash",gun:"Flames",body:"ash",gait:{bob:.06,step:.72,stride:2.8,lean:.12,roll:.09,nod:.05,splay:.36},hold:{gun:"flamer",up:[[-.22,-.26,.4],0,0],low:[[-.28,-.44,.36],.35,.6],fore:[0,.13,.4],muzzle:[0,.24,.87],twist:-.3},joins:["Ten years putting them out.","Got a light? I do."],loses:["I should have got there first."]},crossbow:{name:"Rook",gun:"Crossbow",body:"rook",gait:{bob:.03,step:.85,stride:2.7,lean:.2,roll:.03,nod:.02,splay:.08},hold:{gun:"crossbow",up:[[-.13,-.1,.34],0,0],low:[[-.2,-.36,.3],.45,.6],fore:[0,.03,.32],muzzle:[0,.15,.73],twist:-.35},joins:["Quiet. They hear you breathing."],loses:["Rest. I will find the one who did it."]},coil:{name:"Volt",gun:"Coil",body:"volt",gait:{bob:.12,step:1,stride:3,lean:.1,roll:.06,nod:.12,splay:.16},hold:{gun:"coil",up:[[-.18,-.16,.42],0,0],low:[[-.28,-.4,.34],.4,.4],fore:[0,.14,.24],muzzle:[0,.245,.58],twist:-.25},joins:["Do not touch the blue bit.","It only exploded twice!"],loses:["No, no, no. Come back."]},fists:{name:"Azul",gun:"Fists",body:"azul",gait:{bob:.08,step:.85,stride:2.5,lean:.2,roll:.1,nod:.04,splay:.22},hold:{gun:null,up:[[-.17,.13,.36],0,0],low:[[-.33,-.36,.2],0,0],muzzle:[0,0,0],twist:0},joins:["Now it is a show.","Guns are for people without friends."],loses:["They fought well. Clap."]},needles:{name:"Aria",gun:"Needles",body:"aria",gait:{bob:.05,step:.8,stride:2.8,lean:.08,roll:.06,nod:.03,splay:.16},hold:{gun:null,up:[[-.22,.04,.32],0,0],low:[[-.3,-.42,.2],0,0],muzzle:[0,0,0],twist:0},joins:["I was only waiting for the bus.","Nobody bleeds on the shirt."],loses:["I still owed them a jacket."]}},Ji=["meadow","shore","snow"],Es=Ji.length,kr={meadow:{name:"The Meadow",line:"Tall grass, and something in it",crowd:[{kind:"stilt",from:52,share:.1,cap:s=>1+Math.floor(s/90)},{kind:"bloat",from:36,share:.22,cap:()=>2},{kind:"runner",from:24,share:.42},{kind:"crawler",from:12,share:.6}],base:["walker"],boss:"heap"},shore:{name:"The Shore",line:"The sea slows you down",crowd:[{kind:"diver",from:34,share:.14,cap:()=>2},{kind:"bloat",from:56,share:.21,cap:()=>1},{kind:"runner",from:24,share:.38},{kind:"crawler",from:12,share:.54}],base:["surfer","surfer","walker"],boss:"hull"},snow:{name:"The Pass",line:"Mind the ice",crowd:[{kind:"climber",from:42,share:.12,cap:()=>2},{kind:"stilt",from:74,share:.17,cap:()=>1},{kind:"skier",from:18,share:.4,cap:s=>2+Math.floor(s/45)},{kind:"crawler",from:12,share:.56}],base:["walker"],boss:"snowball"}},tc=s=>Ji[(Ji.indexOf(s)+1)%Ji.length];function i2(s,t,e){if(s==="meadow")return-9;const i=Math.sin(t*.11)*1.1+Math.sin(t*.31+2)*.5,n=Math.min(-e-(10.6+i),e+34+i);return s==="shore"?n:Math.min(n,5.5*Math.sin(t*.085+.9)+3)}const Lr={en:"English",pt:"Português"},il="route9.lang",n2={"You move. They shoot.":"Você anda. O time atira.","or drag anywhere":"ou arraste em qualquer lugar","Drag anywhere":"Arraste em qualquer lugar","Two players":"Dois jogadores","Today's road":"A estrada de hoje","You are {name}, {gun}":"Você é {name}, {gun}","Today's road, {place}":"A estrada de hoje, {at}","The same for everyone, until midnight":"Igual pra todo mundo, até meia-noite","They shoot on their own":"O time atira por conta própria","{names} takes the empty place":"{names} ocupa o lugar vago","{names} take the empty places":"{names} ocupam os lugares vagos","{a} and {b}":"{a} e {b}","On the way to {the}":"A caminho {of}","Steer the bus":"O volante é seu","{name} fell here":"{name} caiu aqui","was {name}":"era {name}","It charges. Step aside":"Ele vem com tudo. Saia da frente","Supplies coming down":"Suprimentos descendo","Not today":"Hoje não","{place} is quieter now":"Mais silêncio {at}","A truck with no driver":"Um caminhão desgovernado","The sea is coming in":"O mar está subindo","The mountain is coming down":"A montanha está descendo","Get off the red":"Saia do vermelho","{name} is still out here":"{name} ainda anda por aqui","{name} can rest now":"Agora {name} descansa",Someone:"Alguém","Too late for {name}":"Tarde demais pra {name}","{name} is down":"{name} caiu","The bitten get back up":"Quem leva mordida levanta de novo","Blue smoke: someone is alive":"Fumaça azul: tem gente viva","You are full. See you on the bus":"O time está cheio. Até o ônibus","Everyone patched up":"Todo mundo remendado","Stand still and they fire faster":"Fique no lugar e o time atira mais rápido","Somebody beside you? They can drive too":"Tem alguém do seu lado? Dá pra jogar junto","Another bus is coming":"Vem vindo outro ônibus","The bus is coming":"O ônibus está chegando","Get to the bus":"Corra pro ônibus","That was the last one":"Esse era o último","You missed the bus":"O ônibus foi embora","Another is coming. Points are cut in half again":"Vem outro. Os pontos caem pela metade de novo","Another is coming. Points are worth half now":"Vem outro. Agora os pontos valem metade","On the bus":"No ônibus","Bus leaves in":"Ônibus sai em","Last bus":"Último ônibus","Next bus in":"Próximo em","Team bus in":"Ônibus em",gone:"já foi",Bus:"Ônibus","{n} more on the bus":"Mais {n} no ônibus","{n} of you left":"Restam {n}","The last one left":"Só resta você","You are {name} now":"Agora você é {name}","Pass it on, or keep driving":"Passe a vez ou continue",one:"1",two:"2","Player two joins with the next rescue":"Jogador 2 entra no próximo resgate","Player {n} is back with the next rescue":"Jogador {n} volta no próximo resgate","Player {n} is {name}":"Jogador {n} é {name}","You both steer the bus":"Vocês dois no volante","Pick one":"Escolha uma","Supplies. Pick one more":"Suprimentos. Escolha mais uma",Everyone:"Todo mundo","Streak lost":"Sequência perdida","{n} in a row":"{n} seguidos","{n} in a row, ×{mult}":"{n} seguidos, ×{mult}","On this board":"Neste placar","Nobody has scored more":"Ninguém fez mais pontos","Nobody made the bus":"Ninguém pegou o ônibus","You made the bus":"Você pegou o ônibus","Two made the bus":"Dois pegaram o ônibus","Three made the bus":"Três pegaram o ônibus","Four made the bus":"Quatro pegaram o ônibus","All five made the bus":"Os cinco pegaram o ônibus","All eleven made the bus":"Os onze pegaram o ônibus","End of the line":"Ponto final",Inside:"Lá dentro","Safe on the bus":"A salvo no ônibus","Number {n} on the board":"Número {n} do placar","Not on the board":"Fora do placar","Best ever at {the}":"Melhor marca até hoje {at}","{n} got on the bus":"{n} no ônibus","nobody missing":"time completo","{n} put down":"{n} derrubados","{n} put down, {best} in a row":"{n} derrubados, {best} seguidos","{name} at rest":"{name} em paz","{n} found":"{n} resgates","cans, crates and time":"latas, caixas e tempo","{name} gets back up. The next player at {the} meets them, wearing your name.":"{name} vai levantar com o seu nome no peito, à espera da próxima partida {at}.","Move to ride on":"Mova-se pra seguir viagem","Move to try it again":"Mova-se pra tentar de novo","Move to play: {place}, as {name}":"Mova-se pra jogar: {place}, com {name}","Hello, I am":"Olá, eu sou",Next:"Próxima","Last stop":"Última","Last stop: {the}":"Última parada: {the}","Route 9 board":"Placar do Route 9","The road is empty. Be the first.":"A estrada está vazia. O placar começa com você.","Best at each stop":"O melhor de cada parada",Open:"Livre","{n} on the bus today":"{n} no ônibus hoje","Waiting for the next driver":"À espera de quem vem agora",Menu:"Menu",Paused:"Pausa",Continue:"Continuar",Back:"Voltar",Scoreboard:"Placar","The film":"O filme",Language:"Idioma",Picture:"Imagem",Auto:"Auto",Low:"Baixa",Medium:"Média",High:"Alta",Volume:"Volume",Music:"Música",Effects:"Efeitos",Exit:"Sair","Best trips":"Melhores viagens","On this browser":"Neste navegador","How far everybody got":"Até onde cada um foi","Play again":"Jogar de novo","Sign in to keep your badges":"Entrar e guardar as conquistas","Kept in your account":"Guardado na sua conta","Kept in your account, {name}":"Guardado na sua conta, {name}","Another game by {who}":"Outro jogo da {who}","One in 250 million":"Um em 250 milhões","Address copied":"Endereço copiado","What do you want in the game?":"O que você quer no jogo?","More stops":"Mais paradas","New enemies":"Novos inimigos","New cards":"Novas cartas","A line of my own":"Uma fala minha","Write it here, if you like":"Se quiser, escreva aqui","Write the line, and who says it":"Escreva a fala e quem diz",Send:"Enviar",Sending:"Enviando","Got it. Thank you!":"Recebido, valeu!","It did not go through. Try again":"Não foi. Tente de novo",Badges:"Conquistas","New badge":"Nova conquista","First stop":"Primeira parada","Catch the bus":"Pegue o ônibus","The whole road":"A estrada inteira","Ride through all three stops":"Passe pelas três paradas","Nobody left behind":"Ninguém fica pra trás","Five of you on the same bus":"Os cinco no mesmo ônibus","The next bus":"O próximo ônibus","Miss one and catch another":"Perca um e pegue outro","On a roll":"No embalo","40 in a row":"40 seguidos","Side by side":"Lado a lado","Finish a trip with two players":"Termine uma viagem em dois","At rest":"Em paz","Lay five of the fallen to rest":"Dê descanso a cinco que caíram","Every day":"Todo dia","Catch the bus on today's road, on three days":"Pegue o ônibus na estrada de hoje, em três dias","Full house":"Casa cheia","100 people on the bus":"100 pessoas no ônibus","All aboard":"Todos a bordo","All eleven on the same trip":"Os onze na mesma viagem","Everybody drives":"Todo mundo dirige","Start a trip with each of the eleven":"Comece uma viagem com cada um dos onze","Route driver":"Motorista da linha","Finish ten trips":"Termine dez viagens","Two players, one screen":"Dois jogadores, uma tela","One of you":"Um de vocês","The other":"A outra pessoa","A gamepad each works too. So does a finger each, on the same glass.":"Também vale um controle pra cada um, ou um dedo de cada um na mesma tela.","A finger each, on the same glass. Two gamepads work too.":"Um dedo de cada um, na mesma tela. Também vale um controle pra cada um.","Start with two":"Começar com dois","A finger each":"Um dedo de cada","Start together, or step in later: the other pair of hands moves, and the squad splits in two.":"Comecem juntos, ou entre depois: a outra pessoa se mexe, e o time se divide em dois.","With one person in the squad, move at the same time and somebody walks in, once a trip.":"Com uma pessoa só no time, mexam-se juntos e chega mais alguém, uma vez por viagem.","The two of you stay within eleven metres.":"A distância máxima entre vocês é de onze metros.","Fall, and you go on as somebody else, or come back at the next rescue.":"Quem cai continua com outra pessoa do time, ou volta no próximo resgate.","Hands off for six seconds, and one person drives them all again.":"Seis segundos com as mãos paradas e o time volta pra uma pessoa só."},N0={meadow:{place:"O Campo",the:"o Campo",at:"no Campo",of:"pro Campo",line:"Capim alto, e tem coisa dentro"},shore:{place:"A Praia",the:"a Praia",at:"na Praia",of:"pra Praia",line:"O mar segura os seus pés"},snow:{place:"A Serra",the:"a Serra",at:"na Serra",of:"pra Serra",line:"Cuidado com o gelo"}},iu={pistol:{gun:"Pistola",joins:["Demorou, hein."],loses:["Um dos nossos. De novo, não."]},shotgun:{gun:"Escopeta",joins:["Fiquem atrás de mim, crianças.","Alguém me deve um caminhão."],loses:["Essa eles vão pagar."]},smg:{gun:"Metralhadora",joins:["Estava tudo sob controle.","Até que enfim, plateia."],loses:["Ei. Ei, levanta."]},rifle:{gun:"Rifle",joins:["Vi vocês chegando faz uma hora."],loses:["Eu devia ter visto."]},medic:{gun:"Curativos",joins:["Quem está sangrando? Todo mundo. Ótimo."],loses:["Eu só tinha duas mãos."]},launcher:{gun:"Granadas",joins:["Tapa os ouvidos, meu bem.","Trouxe biscoito. E isto aqui."],loses:["Era tão boa gente."]},flamer:{gun:"Lança-chamas",joins:["Dez anos apagando incêndio.","Tem fogo? Eu tenho."],loses:["Eu devia ter chegado antes."]},crossbow:{gun:"Balestra",joins:["Silêncio. Eles ouvem até respiração."],loses:["Descansa. Eu acho quem fez isso."]},coil:{gun:"Bobina",joins:["Não encosta na parte azul.","Só explodiu duas vezes!"],loses:["Não, não, não. Volta."]},fists:{gun:"Punhos",joins:["Agora virou espetáculo.","Arma é pra quem não tem amigos."],loses:["Lutou bem. Palmas."]},needles:{gun:"Agulhas",joins:["Eu só estava esperando o ônibus.","Ninguém sangra na camiseta."],loses:["Eu ainda devia uma jaqueta pra essa pessoa."]}},s2={hollow:["Ponta oca","A pistola bate 60% mais forte"],both:["Uma em cada mão","A pistola atira duas de cada vez"],shells:["Cartucho cheio","A escopeta solta mais 3 chumbos"],slam:["Coice","A escopeta bate 30% mais forte e empurra o dobro"],belt:["Fita comprida","A metralhadora atira 40% mais rápido"],through:["Lado a lado","O rifle atravessa mais 2, 25% mais forte"],hands:["Mãos ligeiras","Doc cura o dobro de vezes"],bang:["Estrondo maior","As granadas alcançam 30% mais e batem mais forte"],tube:["Segundo cano","O lançador manda duas de cada vez"],jet:["Jato longo","As chamas alcançam 30% mais longe"],tar:["Combustível grudento","O fogo dura o dobro neles"],bolts:["Duas na corda","A balestra dispara mais uma flecha"],barbs:["Flecha farpada","40% mais forte, e eles ficam mais tempo pregados no chão"],jump:["Faísca comprida","A faísca pula pra mais 2"],volts:["Alta tensão","A faísca bate 40% mais forte"],iron:["Mãos de ferro","Os socos batem 50% mais forte"],cape:["Braço aberto","Os socos vão mais longe, em toda a volta"],cushion:["Alfineteiro cheio","Mais duas agulhas em cada arremesso"],hem:["Ponto duplo","As agulhas prendem o dobro do tempo, 25% mais fortes"],firebolt:["Flechas de fogo","Ash acende cada flecha que Rook solta"],livewire:["Fio desencapado","Volt eletrifica as luvas de Azul: cada soco pula pra mais 2"],oven:["Saindo do forno","As granadas de Nana põem fogo em quem está em volta"],cover:["Me dá cobertura","Com os dois de pé, Bull e Spike atiram 40% mais rápido"],spot:["Aquele ali","Em quem Dot acerta, Vesper bate o dobro"],asnew:["Médico de ringue","Cada cura joga pra trás quem estiver perto"],shock:["Granada de choque","Quem a explosão deixa de pé fica sem se mexer"],cross:["Fogo cruzado","Dot e Spike atravessam mais um corpo"],seam:["Quietinho, meu bem","Em quem Aria pregou, a granada de Nana bate o dobro"],wetfeet:["Pé molhado","No mar, a faísca acha todo mundo que está na água"],drygrass:["Capim seco","No Campo, o fogo passa de um pro outro"],thinair:["Ar rarefeito","Na Serra, o rifle alcança 40% mais longe e atravessa mais um"],life:["Casca grossa","Mais uma vida pra cada um, e todo mundo curado"],rate:["Dedo nervoso","Todas as armas atiram 20% mais rápido"],range:["Vista longa","Todas as armas alcançam 20% mais longe"],hard:["Bala quente","Todas as armas batem 20% mais forte"],legs:["Pés leves","O time anda 12% mais rápido"],steady:["Mãos firmes","Atirar andando rende mais"],magnet:["Ímã","As latas vêm do dobro da distância"],streak:["Embalo","As sequências duram 40% mais"],second:["Hoje não","Uma vez por parada, quem cai levanta"],patch:["Remendo","Todo mundo de volta à vida cheia"]};function a2(){const s=new URLSearchParams(location.search).get("lang")??ri(il,"");return s in Lr?s:/^pt/i.test(navigator.language)?"pt":"en"}let Dn=a2();const zr=()=>Dn;function I0(s,t=!0){Dn=s,t&&ti(il,s),k0()}const r2=(s,t)=>s.replace(/\{(\w+)\}/g,(e,i)=>`${t[i]??e}`),tt=(s,t={})=>r2(Dn==="pt"?n2[s]:s,t),o2={en:new Intl.NumberFormat("en-US"),pt:new Intl.NumberFormat("pt-BR")},ai=s=>o2[Dn].format(s);function Li(s){if(Dn==="pt")return N0[s];const t=kr[s].name,e=t.replace("The","the");return{place:t,the:e,at:`at ${e}`,of:`to ${e}`}}const l2=s=>Dn==="pt"?N0[s].line:kr[s].line,gh=s=>Dn==="pt"?iu[s].gun:me[s].gun,Rd=s=>Dn==="pt"?iu[s].joins:me[s].joins,c2=s=>Dn==="pt"?iu[s].loses:me[s].loses,P0=s=>{if(Dn!=="pt")return s;const[t,e]=s2[s.id];return{name:t,text:e}};function k0(s=document){document.documentElement.lang=Dn==="pt"?"pt-BR":"en";for(const t of s.querySelectorAll("[data-w]"))t.textContent=tt(t.dataset.w)}k0();const h2=["trips","stops","ends","bus","kills","rest","late","full","all","duo"],ia=()=>({trips:0,stops:0,ends:0,bus:0,kills:0,rest:0,late:0,full:0,all:0,duo:0,streak:0,best:0,days:[],leads:[],got:{}}),ec=s=>`<text x="50" y="${s.length>2?75:83}" text-anchor="middle"${s.length>2?' class="long"':""}>${s}</text>`,Zs=[{id:"stop",name:"First stop",how:"Catch the bus",goal:1,have:s=>s.stops,art:'<path fill-rule="evenodd" d="M22 16h56c7 0 11 4 11 11v45h-9v11H67V72H33v11H20V72h-9V27c0-7 4-11 11-11Zm-1 11v21h58V27Zm4 29v8h12v-8Zm38 0v8h12v-8Z"/>'},{id:"end",name:"The whole road",how:"Ride through all three stops",goal:1,have:s=>s.ends,art:'<path d="M22 10h9v5h50L67 35l14 20H31v35h-9Z"/>'},{id:"full",name:"Nobody left behind",how:"Five of you on the same bus",goal:1,have:s=>s.full,art:'<circle cx="50" cy="26" r="12"/><circle cx="22" cy="44" r="12"/><circle cx="78" cy="44" r="12"/><circle cx="33" cy="74" r="12"/><circle cx="67" cy="74" r="12"/>'},{id:"late",name:"The next bus",how:"Miss one and catch another",goal:1,have:s=>s.late,art:'<path fill-rule="evenodd" d="M50 10a40 40 0 1 1 0 80 40 40 0 0 1 0-80Zm-5 15v29l22 14 5-8-17-11V25Z"/>'},{id:"streak",name:"On a roll",how:"40 in a row",goal:40,have:s=>s.streak,art:'<path d="M10 78 34 46 50 60 78 22l-14-2 6-12 30 6-6 30-12-5-30 42-16-14-16 22Z"/>'},{id:"duo",name:"Side by side",how:"Finish a trip with two players",goal:1,have:s=>s.duo,art:'<path fill-rule="evenodd" d="M35 24a26 26 0 0 1 15 5 26 26 0 1 1 0 42 26 26 0 1 1-15-47Zm0 12a14 14 0 1 0 0 28 14 14 0 0 0 0-28Zm30 0a14 14 0 1 0 0 28 14 14 0 0 0 0-28Z"/>'},{id:"rest",name:"At rest",how:"Lay five of the fallen to rest",goal:5,have:s=>s.rest,art:'<path fill-rule="evenodd" d="M24 82V42a26 26 0 0 1 52 0v40h10v8H14v-8Zm21-46v9h-9v9h9v16h10V54h9v-9h-9v-9Z"/>'},{id:"days",name:"Every day",how:"Catch the bus on today's road, on three days",goal:3,have:s=>s.days.length,art:'<circle cx="50" cy="50" r="19"/><path d="M45 6h10v17H45ZM45 77h10v17H45ZM6 45h17v10H6ZM77 45h17v10H77ZM16 23l7-7 12 12-7 7ZM65 72l7-7 12 12-7 7ZM77 16l7 7-12 12-7-7ZM28 65l7 7-12 12-7-7Z"/>'},{id:"hundred",name:"Full house",how:"100 people on the bus",goal:100,have:s=>s.bus,art:ec("100")},{id:"all",name:"All aboard",how:"All eleven on the same trip",goal:1,have:s=>s.all,art:ec("11")},{id:"leads",name:"Everybody drives",how:"Start a trip with each of the eleven",goal:11,have:s=>s.leads.length,art:'<path fill-rule="evenodd" d="M50 8a42 42 0 1 1 0 84 42 42 0 0 1 0-84Zm0 11a31 31 0 0 0-30 24c18-6 42-6 60 0a31 31 0 0 0-30-24ZM19 54a31 31 0 0 0 25 26c0-14-8-24-25-26Zm62 0c-17 2-25 12-25 26a31 31 0 0 0 25-26Z"/>'},{id:"ten",name:"Route driver",how:"Finish ten trips",goal:10,have:s=>s.ends,art:ec("10")}];function Ur(s,t){const e={...ia(),...s,got:{...s.got}};for(const i of h2)e[i]=(s[i]??0)+(t[i]??0);e.streak=Math.max(s.streak??0,t.streak??0),e.best=Math.max(s.best??0,t.best??0),(s.name??t.name)&&(e.name=s.name??t.name),e.days=[...new Set([...s.days??[],...t.days??[]])].slice(-60),e.leads=[...new Set([...s.leads??[],...t.leads??[]])];for(const[i,n]of Object.entries(t.got??{}))e.got[i]=Math.min(n,e.got[i]??n);for(const i of Zs)!e.got[i.id]&&i.have(e)>=i.goal&&(e.got[i.id]=Date.now());return e}const nu="route9.book",su="route9.book.sent",z0="route9.book.kept",au=()=>({...ia(),...ri(nu,{})}),U0=()=>ri(su,null);let nl=null;const Dd=()=>{const s=ri(z0,null);return s&&s.id===nl?s.book:ia()},ja=()=>{const s=U0();return Ur(s?Ur(Dd(),s):Dd(),au())};function F0(s){const t=ja().got;ti(nu,{...Ur(au(),{...ia(),...s}),...s.name?{name:s.name}:{}});const e=ja().got;return Zs.filter(i=>e[i.id]&&!t[i.id]).map(i=>i.id)}function O0(s){nl=s}function G0(){const s=U0();if(s)return s;const t=au();return!t.trips&&!t.stops&&!t.kills?null:(t.last=`${Date.now()}-${Math.random().toString(36).slice(2,8)}`,ti(su,t),ti(nu,ia()),t)}function B0(s){ti(su,null),nl&&ti(z0,{id:nl,book:s})}const H0=(s,t)=>`<svg class="plate${t?"":" off"}" viewBox="0 0 100 100" aria-hidden="true"><circle class="disc" cx="50" cy="50" r="${t?50:47}"/><g transform="translate(22 22) scale(.56)">${s.art}</g></svg>`,K0=()=>{const s=ja();return`<ul class="badges">${Zs.map(t=>{const e=!!s.got[t.id],i=Math.min(t.goal,t.have(s));return`<li class="${e?"on":""}">${H0(t,e)}<p><b>${tt(t.name)}</b><span>${tt(t.how)}</span></p>${e||t.goal<2?"":`<em>${ai(i)}/${ai(t.goal)}</em>`}</li>`}).join("")}</ul>`},xh=()=>`${Zs.filter(s=>ja().got[s.id]).length}/${Zs.length}`,ru=s=>s.length?`<div class="earned">${Zs.filter(t=>s.includes(t.id)).map(t=>`<p>${H0(t,!0)}<span>${tt("New badge")}<b>${tt(t.name)}</b></span></p>`).join("")}</div>`:"",u2=Object.freeze(Object.defineProperty({__proto__:null,BADGES:Zs,add:F0,badgesHtml:K0,belongs:O0,blank:ia,book:ja,count:xh,join:Ur,landed:B0,newHtml:ru,pack:G0},Symbol.toStringTag,{value:"Module"})),W0="Lucky Sunny Rusty Dusty Happy Brave Quick Jolly Golden Silver Mighty Swift Clever Cosmic Spicy Salty Fuzzy Breezy Mellow Rowdy Velvet Amber Cobalt Neon Turbo Disco Royal Crispy Merry Bouncy".split(" "),V0="Coyote Crow Fox Otter Falcon Moose Badger Heron Pepper Cactus Comet Biscuit Waffle Mango Rocket Anchor Lantern Pelican Lynx Gecko Tiger Panda Yeti Walrus Parrot Beetle Pickle Noodle Donkey Turnip".split(" "),Mh={meadow:"m",shore:"s",snow:"w"},sl=100;function X0(s){const[t,e,i]=`${s}`.split(" ");return!i&&W0.includes(t)&&V0.includes(e)?`${t} ${e}`:""}function d2(s){let t=3735928559,e=1103547991;for(const i of s){const n=i.codePointAt(0);t=Math.imul(t^n,2654435761),e=Math.imul(e^n,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),`g${(4294967296*(2097151&e)+(t>>>0)).toString(36)}`}const es=()=>window.patch??null,fr="route9.back",Ta="route9.key",vh=["stops","dead","cards","line"],f2=s=>s.map(t=>t.out?Mh[t.place].toUpperCase():Mh[t.place]).join(""),p2=Object.fromEntries(Object.entries(Mh).map(([s,t])=>[t,s])),Nd=s=>({id:s.k,name:X0(s.name),score:s.score,lead:s.lead,road:[...s.road].map(t=>({place:p2[t.toLowerCase()]??"meadow",out:t!==t.toLowerCase()})),...s.duo?{duo:!0}:{}});class m2{constructor(t){this.changed=t}player=null;world=null;returned=!1;busy=Promise.resolve();seat=null;get open(){return!!es()}get name(){return this.player?X0(ja().name):""}get known(){return!!this.player}get me(){const t=ri(Ta,"");return this.player?`p${this.player.id}`:t?d2(t):""}async start(){const t=es();t&&(t.addEventListener?.("playerchange",()=>{this.who()}),this.look(),await this.who())}async who(){try{this.player=await es().getPlayer()}catch{this.player=null}O0(this.player?.id??null),this.player&&Date.now()-ri(fr,0)<15*6e4&&(this.returned=!0),this.player&&ti(fr,0),this.changed(),await this.sync()}async join(t){ti(fr,Date.now());try{await es().signIn({reason:t})||ti(fr,0)}catch{ti(fr,0)}}sync(){return this.busy=this.busy.then(()=>this.carry())}async carry(){const t=es();if(!(!t||!this.player))try{const e=G0(),n=e&&await t.saves.update("book",a=>a?.last===e.last?void 0:{...Ur(a??ia(),e),last:e.last})||await t.saves.get("book");n&&B0(n),this.changed()}catch{}}async look(){if(this.open)try{this.world=(await es().shared.get("board")??[]).map(Nd),this.changed()}catch{}}rank(t,e){const i=t.filter(n=>n.id!==this.me&&n.score>=e).length+1;return i<=sl?i:0}async leave(t){const e=es();if(!e)return null;let i=null;try{const n=i=await e.rooms.create({max:1,keep:0,mode:"desk"});return await new Promise(a=>{const r=setTimeout(()=>a(null),9e3);n.on("message",o=>{const l=o;clearTimeout(r),a(l?.type==="kept"?l:null)}),n.send(t)})}catch{return null}finally{i?.leave()}}told(t){!this.player&&!ri(Ta,"")&&ti(Ta,crypto.randomUUID());const e=ri(Ta,"");return{name:this.name||t.name,score:t.score,road:f2(t.road),lead:t.lead,duo:!!t.duo,...e?{key:e}:{}}}async going(t){const e=es();if(!e)return;const i=this.seat??=e.rooms.create({max:1,keep:3,mode:"trip"}).then(n=>{const a=()=>{this.seat===i&&(this.seat=null)};return n.on("status",()=>{}),n.on("close",a),n}).catch(()=>(this.seat=null,null));try{(await i)?.send({type:"going",...this.told(t)})}catch{}}async post(t){if(!this.open)return;const e=this.seat;this.seat=null,this.player&&await this.sync();const i=this.told(t),n=i.key,a=await this.leave({type:"trip",...i}),r=await e;try{a&&r?.send({type:"over"}),r?.leave()}catch{}a&&(this.player&&n&&ti(Ta,""),Array.isArray(a.board)&&(this.world=a.board.map(Nd)),this.changed())}async wish(t,e,i){const n=!!await this.leave({type:"wish",picks:t,text:e,...i});return n&&this.track("wish_sent",{...Object.fromEntries(vh.map(a=>[a,t.includes(a)])),wrote:!!e}),n}get claims(){return this.known&&!!ri(Ta,"")}track(t,e){es()?.track?.(t,e)}}const g2=""+new URL("coil-small-F21tfvCY.webp",import.meta.url).href,x2=""+new URL("coil-dI9PBvey.webp",import.meta.url).href,M2=""+new URL("crossbow-small-BG5heQqp.webp",import.meta.url).href,v2=""+new URL("crossbow-PWo89HIU.webp",import.meta.url).href,w2=""+new URL("fists-small-DhkSfnd2.webp",import.meta.url).href,b2=""+new URL("fists-C6ONQn0C.webp",import.meta.url).href,y2=""+new URL("flamer-small-DWgZCZpb.webp",import.meta.url).href,S2=""+new URL("flamer-BQ9xM7Yl.webp",import.meta.url).href,_2=""+new URL("launcher-small-CdKRUhk4.webp",import.meta.url).href,E2=""+new URL("launcher-DUEE5Ht1.webp",import.meta.url).href,T2=""+new URL("medic-small-1Mc_crWj.webp",import.meta.url).href,A2=""+new URL("medic-Wgn6weLC.webp",import.meta.url).href,L2=""+new URL("needles-small-CoJaS5Op.webp",import.meta.url).href,C2=""+new URL("needles-BCpXuW6A.webp",import.meta.url).href,R2=""+new URL("pistol-small-DrCtuOeX.webp",import.meta.url).href,D2=""+new URL("pistol-Boj1SdNb.webp",import.meta.url).href,N2=""+new URL("rifle-small-DJPz0d5P.webp",import.meta.url).href,I2=""+new URL("rifle-D9vWAzAW.webp",import.meta.url).href,P2=""+new URL("shotgun-small-O-kF5WkZ.webp",import.meta.url).href,k2=""+new URL("shotgun-aSZPMysa.webp",import.meta.url).href,z2=""+new URL("smg-small-hOpmlxqr.webp",import.meta.url).href,U2=""+new URL("smg-DweUGA7w.webp",import.meta.url).href,j0=Object.assign({"./pack/faces/coil-small.webp":g2,"./pack/faces/coil.webp":x2,"./pack/faces/crossbow-small.webp":M2,"./pack/faces/crossbow.webp":v2,"./pack/faces/fists-small.webp":w2,"./pack/faces/fists.webp":b2,"./pack/faces/flamer-small.webp":y2,"./pack/faces/flamer.webp":S2,"./pack/faces/launcher-small.webp":_2,"./pack/faces/launcher.webp":E2,"./pack/faces/medic-small.webp":T2,"./pack/faces/medic.webp":A2,"./pack/faces/needles-small.webp":L2,"./pack/faces/needles.webp":C2,"./pack/faces/pistol-small.webp":R2,"./pack/faces/pistol.webp":D2,"./pack/faces/rifle-small.webp":N2,"./pack/faces/rifle.webp":I2,"./pack/faces/shotgun-small.webp":P2,"./pack/faces/shotgun.webp":k2,"./pack/faces/smg-small.webp":z2,"./pack/faces/smg.webp":U2}),ou=s=>j0[`./pack/faces/${s}.webp`]??"",br=s=>j0[`./pack/faces/${s}-small.webp`]??"",F2=s=>{for(const t of s)new Image().src=ou(t)},Ls=16,Cs=5;function Xn(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const O2=(s,t,e)=>(Math.imul(s+4099,73856093)^Math.imul(t+7919,19349663)^Math.imul(e+13,83492791))>>>0,al=s=>Math.round(s/(Ls*Cs))*Ls*Cs,G2=s=>(s%Cs+Cs)%Cs===0;let Ya="meadow";const Yi=()=>Ya;function B2(s){s!==Ya&&(Ya=s,yr.clear(),Sr.clear())}const xn=(s,t)=>Math.max(0,i2(Ya,s,t-al(t)));function H2(s){const t=Math.cos(s.rot),e=Math.sin(s.rot),i=(n,a,r,o=!1)=>({x:s.x+n*t+a*e,z:s.z-n*e+a*t,r,tall:o});switch(s.kind){case"wreck":return[i(-1.35,0,.95),i(0,0,1),i(1.35,0,.95)];case"van":return[i(-1.8,0,1.15,!0),i(-.6,0,1.15,!0),i(.6,0,1.15,!0),i(1.8,0,1.1,!0)];case"barrel":return[i(0,0,.42)];case"sign":return[i(0,0,.2)];case"pole":return[i(0,0,.25)];case"tree":return[i(0,0,.38)];case"rock":return[i(0,0,.95)];case"crate":return[i(0,0,.62)];case"tires":return[i(0,0,.6)];case"billboard":return[i(-1.9,0,.25),i(1.9,0,.25)];case"pumps":return[i(-1,0,.75),i(1,0,.75)];case"fence":return[-1.6,-.8,0,.8,1.6].map(n=>i(n,0,.32));case"palm":return[i(0,0,.32)];case"pine":return[i(0,0,.42)];case"boat":return[i(-1.5,0,.8),i(0,0,.95),i(1.4,0,.85)];case"tower":return[i(0,0,1.15,!0),i(0,1.3,.75),i(0,2.2,.65),i(0,3,.55)];case"parasol":return[i(0,-.3,.5),i(0,.4,.5)];case"driftwood":return[i(-.9,0,.36),i(0,0,.4),i(.9,0,.36)];case"boards":return[i(-.9,0,.35),i(0,0,.35),i(.9,0,.35)];case"snowrock":return[i(0,0,1)];case"plow":return[i(-2,0,1.2,!0),i(-.7,0,1.2,!0),i(.7,0,1.2,!0),i(2,0,1.25,!0)];case"sled":return[i(-.7,0,.5),i(.6,0,.5)];case"snowman":return[i(0,0,.55)];case"logs":return[i(-1,0,.62),i(0,0,.66),i(1,0,.62)];case"shack":case"cabin":case"ruin":{const n=[];for(let a=0;a<=7;a++)n.push(i(-2.8+a*.8,-2.2,.48,!0));for(let a=1;a<=4;a++)n.push(i(-2.8,-2.2+a*.8,.48,!0));return n}default:return[]}}const yr=new Map,Sr=new Map,Ts=(s,t)=>(s%t+t)%t;function K2({r:s,put:t,around:e,cx:i,start:n,row:a}){if(a===0)!n&&s()<.62&&t(s()<.24?"van":"wreck",e()*.7,2.1+s()*1.4,(s()-.5)*1.5),s()<.5&&t("cone",e(),1.2+s()*2.6),s()<.45&&t("tires",e(),6+s()*1.4),t("pole",-5.5,-6.6,0),Ts(i,3)===1&&t("sign",4.5,5.9,0),Ts(i,7)===3&&t("billboard",0,-7.1,0),s()<.5&&t("scrub",e(),6.6),s()<.4&&t("barrel",e(),5.6+s());else{const r=s();if(r<.2)t("ruin",(s()-.5)*5,(s()-.5)*5,Math.floor(s()*4)*Math.PI/2),t("crate",5.5,e()*.8),s()<.6&&t("barrel",6.2,e()*.6);else if(r<.4)t("wreck",e()*.6,e()*.6),t("tires",e(),e()),t("barrel",e(),e()),t("crate",e(),e());else if(r<.52)t("pumps",0,0,0),t("sign",5.8,4.6,0),t("wreck",-4.6,4.4,s()*.6);else if(r<.78){for(let o=0;o<3;o++)t("tree",e(),e());t("rock",e(),e()),t("scrub",e(),e())}else t("fence",e()*.7,e()*.7,s()<.5?0:Math.PI/2),t("bones",e(),e()),t("rock",e(),e());for(let o=0;o<3;o++)s()<.6&&t("scrub",e(),e())}}function W2({r:s,put:t,around:e,cx:i,start:n,row:a}){if(a===0)!n&&s()<.5&&t(s()<.4?"van":"wreck",e()*.7,2.1+s()*1.4,(s()-.5)*1.5),s()<.4&&t("cone",e(),1.2+s()*2.6),Ts(i,2)===1?t("palm",-5.2,-6.9):t("parasol",4+s()*2.5,-7.2),s()<.45&&t("palm",e(),6.7),Ts(i,3)===1&&t("sign",4.5,5.9,0),Ts(i,6)===3&&t("billboard",1,7.4,Math.PI),s()<.45&&t("boards",e(),6.4+s(),(s()-.5)*.6),s()<.4&&t("barrel",e(),5.6+s());else if(a===4)s()<.55&&t("boat",e()*.6,1.5+s()*3.4,(s()-.5)*1.2),Ts(i,3)===0&&t("tower",e()*.5,5.4,0),s()<.7&&t("parasol",e(),6+s()*1.2),s()<.6&&t("driftwood",e(),4.6+s()*2.4),s()<.3&&t("rock",e(),-5+s()*4);else if(a===3)s()<.25&&t("rock",e(),1+s()*4),s()<.5&&t("palm",e(),-7),s()<.4&&t("driftwood",e(),-5.6);else{const r=s();if(r<.3)t("shack",(s()-.5)*5,(s()-.5)*5,Math.floor(s()*4)*Math.PI/2),t("crate",5.5,e()*.8),s()<.6&&t("boards",6,e()*.6,1.3+s()*.5);else if(r<.5)t("boat",e()*.6,e()*.6),t("barrel",e(),e()),t("driftwood",e(),e()),t("tires",e(),e());else if(r<.8){for(let o=0;o<3;o++)t("palm",e(),e());t("rock",e(),e()),t("scrub",e(),e())}else t("fence",e()*.7,e()*.7,s()<.5?0:Math.PI/2),t("parasol",e(),e()),t("parasol",e(),e()),t("bones",e(),e());for(let o=0;o<3;o++)s()<.6&&t("scrub",e(),e())}}function V2({r:s,put:t,around:e,cx:i,start:n,row:a}){if(a===0)!n&&s()<.5&&(s()<.3?t("plow",e()*.6,2.7,(s()-.5)*.5):t("wreck",e()*.7,2.1+s()*1.4,(s()-.5)*1.5)),s()<.45&&t("cone",e(),1.2+s()*2.6),t("pole",-5.5,-6.6,0),Ts(i,3)===1&&t("sign",4.5,5.9,0),Ts(i,7)===3&&t("billboard",0,7.2,Math.PI),s()<.5&&t("pine",e(),7),s()<.35&&t("logs",e(),6.6,(s()-.5)*.5),s()<.3&&t("snowman",e(),6);else if(a===4||a===3)s()<.75&&t("pine",e(),a===4?6.6+s():-6.6-s()),s()<.5&&t("sled",e(),a===4?5.6:-5.6),s()<.45&&t("snowrock",e(),e()),s()<.4&&t("snowman",e()*.8,a===4?6.2:-4);else{const r=s();if(r<.3)t("cabin",(s()-.5)*5,(s()-.5)*5,Math.floor(s()*4)*Math.PI/2),t("logs",5.6,e()*.7,1.57),s()<.5&&t("sled",5.8,e()*.4);else if(r<.45)t("wreck",e()*.6,e()*.6),t("barrel",e(),e()),t("crate",e(),e()),t("pine",e(),e());else if(r<.85){for(let o=0;o<4;o++)t("pine",e(),e());t("snowrock",e(),e()),s()<.5&&t("logs",e(),e())}else t("fence",e()*.7,e()*.7,s()<.5?0:Math.PI/2),t("snowman",e(),e()),t("sled",e(),e()),t("pine",e(),e())}}function Y0(s,t){const e=s+","+t,i=yr.get(e);if(i)return i;const n=Xn(O2(s,t,9)),a=s*Ls,r=t*Ls,o=[],l=(d,x,v,g=n()*Math.PI*2)=>o.push({kind:d,x:a+x,z:r+v,rot:g,seed:Math.floor(n()*1e9)}),c=()=>(n()-.5)*(Ls-3),h=Math.abs(s)<=0&&t===0,f={r:n,put:l,around:c,cx:s,start:h,row:(t%Cs+Cs)%Cs};Ya==="shore"?W2(f):Ya==="snow"?V2(f):K2(f);const u={cx:s,cz:t,props:o,solids:o.flatMap(H2)};return yr.size>900&&yr.clear(),yr.set(e,u),u}const rl=s=>Math.round(s/Ls);function Gr(s,t){const e=rl(s),i=rl(t),n=(e+5e3)*10007+(i+5e3);let a=Sr.get(n);if(!a){a=[];for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++)a.push(...Y0(e+r,i+o).solids);Sr.size>900&&Sr.clear(),Sr.set(n,a)}return a}function lu(s,t,e){for(const i of Gr(s,t))e(i)}function Id(s,t,e){let i=!0;return lu(s,t,n=>{Math.hypot(n.x-s,n.z-t)<n.r+e&&(i=!1)}),i}function Pd(s,t,e,i){const n=e-s,a=i-t,r=n*n+a*a||1;for(const o of Gr((s+e)/2,(t+i)/2)){if(!o.tall)continue;const l=Math.max(0,Math.min(1,((o.x-s)*n+(o.z-t)*a)/r));if(Math.hypot(s+n*l-o.x,t+a*l-o.z)<o.r*.85)return!0}return!1}const X2={meadow:{kind:"truck",warn:3,speed:17,half:2,lanes:[0],from:30,to:3,drag:0,blast:4.9},shore:{kind:"wave",warn:3,speed:9.5,half:7.6,lanes:[0],from:24,to:17,drag:.7,blast:0},snow:{kind:"slide",warn:3.3,speed:14,half:2.5,lanes:[-8.8,0,8.8],from:27,to:22,drag:.45,blast:0}};function j2(s,t,e){const i=X2[s],n=(e()-.5)*.5,a=e()<.5?-1:1;let r=0;if(i.kind==="wave"){const o=t.z-al(t.z);r=(Math.abs(o+22)<Math.abs(58-o)?0:Math.PI)+n}else if(i.kind==="slide")r=(a>0?0:Math.PI)+n;else{let o=1e9;for(let l=0;l<9;l++){const c=a*Math.PI/2+(l-4)*.13+n*.2,h=Math.sin(c),f=Math.cos(c);let u=Math.abs(l-4)*.3;for(let d=-i.from+6;d<=i.to;d+=3)for(const x of Gr(t.x+h*d,t.z+f*d))Math.hypot(x.x-t.x-h*d,x.z-t.z-f*d)<2.4&&(u+=1);u<o&&(o=u,r=c)}}return{...i,x:t.x,z:t.z,dx:Math.sin(r),dz:Math.cos(r),t:0,hit:new Set,done:!1}}const cu=s=>Math.min(s.to,-s.from+Math.max(0,s.t-s.warn)*s.speed),Hs=(s,t,e)=>[(t-s.x)*s.dx+(e-s.z)*s.dz,(t-s.x)*s.dz-(e-s.z)*s.dx];function wh(s,t,e,i=0){const[n,a]=Hs(s,t,e);return n>-s.from&&n<s.to+1+i&&s.lanes.some(r=>Math.abs(a-r)<s.half+i)}function bh(s,t,e,i=.7){if(s.done)return null;const[n,a]=Hs(s,t,e);if(s.blast){const l=t-s.x-s.dx*s.to,c=e-s.z-s.dz*s.to,h=Math.hypot(l,c);if(h<s.blast+i){const f=a<0?-1:1,u=l/(h||1)*.6+s.dz*f,d=c/(h||1)*.6-s.dx*f,x=Math.hypot(u,d)||1;return{x:u/x,z:d/x}}}if(n<cu(s)-(s.blast?7:3.6)||!wh(s,t,e,i))return null;const r=s.lanes.reduce((l,c)=>Math.abs(a-c)<Math.abs(a-l)?c:l),o=a<r?-1:1;return{x:s.dz*o,z:-s.dx*o}}const Z0=[{id:"hollow",cls:"pistol",name:"Hollow points",text:"Pistol hits 60% harder",max:3},{id:"both",cls:"pistol",name:"One in each hand",text:"Pistol fires two at a time",max:1},{id:"shells",cls:"shotgun",name:"Fuller shells",text:"Shotgun throws 3 more pellets",max:2},{id:"slam",cls:"shotgun",name:"Slammer",text:"Shotgun hits 30% harder and shoves twice as far",max:2},{id:"belt",cls:"smg",name:"Longer belt",text:"SMG fires 40% faster",max:3},{id:"through",cls:"rifle",name:"Right through",text:"Rifle goes through 2 more, 25% harder",max:2},{id:"hands",cls:"medic",name:"Quick hands",text:"Medic heals twice as often",max:2},{id:"bang",cls:"launcher",name:"Bigger bang",text:"Grenades reach 30% wider and hit harder",max:2},{id:"tube",cls:"launcher",name:"Second tube",text:"Launcher sends two at a time",max:1},{id:"jet",cls:"flamer",name:"Long jet",text:"Flames reach 30% further",max:2},{id:"tar",cls:"flamer",name:"Sticky fuel",text:"They burn twice as long",max:2},{id:"bolts",cls:"crossbow",name:"Two on the string",text:"Crossbow fires one more bolt",max:2},{id:"barbs",cls:"crossbow",name:"Barbed bolts",text:"40% harder, and they stay nailed down longer",max:2},{id:"jump",cls:"coil",name:"Longer spark",text:"The spark jumps to 2 more",max:2},{id:"volts",cls:"coil",name:"High voltage",text:"The spark hits 40% harder",max:2},{id:"iron",cls:"fists",name:"Iron hands",text:"Punches land 50% harder",max:3},{id:"cape",cls:"fists",name:"Wide swing",text:"Punches reach further, all around",max:2},{id:"cushion",cls:"needles",name:"Full pincushion",text:"Two more needles in every throw",max:2},{id:"hem",cls:"needles",name:"Double stitch",text:"Needles hold them twice as long, 25% harder",max:2},{id:"firebolt",cls:"crossbow",mate:"flamer",name:"Fire arrows",text:"Ash lights every bolt Rook lets go",max:1},{id:"livewire",cls:"fists",mate:"coil",name:"Live wire",text:"Volt wires his gloves: every punch jumps to 2 more",max:1},{id:"oven",cls:"launcher",mate:"flamer",name:"Hot from the oven",text:"Nana's grenades set everyone around on fire",max:1},{id:"cover",cls:"shotgun",mate:"smg",name:"Cover me",text:"Bull and Spike fire 40% faster while both stand",max:1},{id:"spot",cls:"pistol",mate:"rifle",name:"That one",text:"Whoever Dot hits, Vesper hits twice as hard",max:1},{id:"asnew",cls:"medic",mate:"fists",name:"Ringside doctor",text:"Every heal throws back whoever is close",max:1},{id:"shock",cls:"launcher",mate:"coil",name:"Shock grenades",text:"Whoever the blast leaves standing cannot move",max:1},{id:"cross",cls:"pistol",mate:"smg",name:"Crossfire",text:"Dot and Spike shoot through one more body",max:1},{id:"seam",cls:"needles",mate:"launcher",name:"Hold still, dear",text:"Whoever Aria pins down, Nana's grenades hit twice as hard",max:1},{id:"wetfeet",cls:"coil",place:"shore",name:"Wet feet",text:"In the sea, the spark finds everyone standing in it",max:1},{id:"drygrass",cls:"flamer",place:"meadow",name:"Dry grass",text:"In the meadow, fire spreads from one to the next",max:1},{id:"thinair",cls:"rifle",place:"snow",name:"Thin air",text:"Up in the pass, the rifle reaches 40% further, through one more",max:1},{id:"life",name:"Thick skin",text:"One more life for everyone, and all healed",max:2},{id:"rate",name:"Trigger happy",text:"Every gun fires 20% faster",max:3},{id:"range",name:"Long sight",text:"Every gun reaches 20% further",max:3},{id:"hard",name:"Hot rounds",text:"Every gun hits 20% harder",max:3},{id:"legs",name:"Light feet",text:"The squad moves 12% faster",max:2},{id:"steady",name:"Steady hands",text:"Lose less fire while moving",max:2},{id:"magnet",name:"Magnet",text:"Canisters fly in from twice as far",max:2},{id:"streak",name:"Hot streak",text:"Streaks last 40% longer",max:2},{id:"second",name:"Not today",text:"Once a stop, whoever falls gets back up",max:1}],q0={id:"patch",name:"Patch up",text:"Everyone back to full life",max:99},Y2=Object.fromEntries([...Z0,q0].map(s=>[s.id,s]));function kd(s,t,e,i){const n=Z0.filter(f=>(e[f.id]??0)<f.max&&(!f.cls||t.includes(f.cls))&&(!f.mate||t.includes(f.mate))&&(!f.place||f.place===i)),a=n.filter(f=>!f.mate&&!f.place),r=n.filter(f=>f.mate||f.place),o=f=>f.map(u=>[s(),u]).sort((u,d)=>u[0]-d[0]).map(u=>u[1]),l=o(a.filter(f=>f.cls)),c=o(a.filter(f=>!f.cls)),h=r.length&&s()<.55?[o(r)[0]]:[];for(h.push(...l.slice(0,!h.length&&s()<.5&&t.length>1?2:1)),h.push(...c.slice(0,3-h.length)),h.length<3&&h.push(...l.filter(f=>!h.includes(f)).slice(0,3-h.length));h.length<3;)h.push(q0);return o(h)}const Z2={pistol:{dmg:1.1,rate:2.3,range:7.5,pellets:1,acc:.9,pierce:1,kick:1.6},shotgun:{dmg:.62,rate:.8,range:4.8,pellets:6,acc:.72,pierce:1,kick:3.4},rifle:{dmg:2.6,rate:.7,range:9.5,pellets:1,acc:.95,pierce:2,kick:2.6},smg:{dmg:.4,rate:6,range:6.2,pellets:1,acc:.72,pierce:1,kick:.7},medic:{dmg:.9,rate:1.4,range:6.5,pellets:1,acc:.88,pierce:1,kick:1.2},launcher:{dmg:2.7,rate:.55,range:8.5,pellets:1,acc:1,pierce:1,kick:4,way:"lob",blast:1.8},flamer:{dmg:.3,rate:6,range:3.7,pellets:1,acc:1,pierce:9,kick:.25,way:"flame",burn:1.6,wide:.4},crossbow:{dmg:2.5,rate:.95,range:8.6,pellets:1,acc:.97,pierce:1,kick:1,pin:.9},coil:{dmg:1.05,rate:1.25,range:5.6,pellets:1,acc:1,pierce:3,kick:.6,way:"arc",pin:.25},fists:{dmg:2.5,rate:2.1,range:1.15,pellets:1,acc:1,pierce:9,kick:5.5,way:"fist",wide:.95},needles:{dmg:.85,rate:1.15,range:7.4,pellets:3,acc:.92,pierce:1,kick:.5,pin:1.4}},Me={walker:{hp:3.4,speed:1.9,r:.38,bite:1,reach:.5,windup:.42,rest:.9,score:10,cells:1},crawler:{hp:2,speed:2.9,r:.36,bite:1,reach:.4,windup:.35,rest:.9,score:12,cells:1},runner:{hp:2.6,speed:5.1,r:.34,bite:1,reach:.5,windup:.32,rest:1,score:20,cells:1},bloat:{hp:11,speed:1.7,r:.78,bite:1,reach:.5,windup:.6,rest:1.2,score:40,cells:3},stilt:{hp:20,speed:3.3,r:.5,bite:1,reach:2.3,windup:.75,rest:1.5,score:80,cells:5},heap:{hp:120,speed:2.1,r:1.5,bite:2,reach:.9,windup:.8,rest:1.4,score:300,cells:14},turned:{hp:5,speed:2.6,r:.38,bite:1,reach:.5,windup:.4,rest:.9,score:25,cells:1},surfer:{hp:3,speed:2.15,r:.38,bite:1,reach:.5,windup:.4,rest:.9,score:10,cells:1},diver:{hp:15,speed:1.6,r:.66,bite:1,reach:.6,windup:.6,rest:1.2,score:60,cells:4},hull:{hp:115,speed:1.9,r:1.5,bite:1,reach:.8,windup:.8,rest:1.3,score:300,cells:14},skier:{hp:2.6,speed:6.6,r:.36,bite:1,reach:.45,windup:.16,rest:1.1,score:25,cells:1},climber:{hp:21,speed:2.1,r:.6,bite:1,reach:1.1,windup:.7,rest:1.3,score:80,cells:5},snowball:{hp:115,speed:4.6,r:1.5,bite:1,reach:.4,windup:.8,rest:1.4,score:300,cells:14}},Ie=s=>s==="heap"||s==="hull"||s==="snowball",Fo={heap:.05,hull:.05,snowball:.09,bloat:.3,stilt:.3,diver:.25,climber:.25},le={teamMax:5,hp:3,speed:4.5,leash:11,runFire:.5,busAt:95,busStop:101,busLeaves:145,again:12,waits:[19,16,13,11],buses:2,busFar:34,door:1.9,chain:2.6,supplyAt:40,seat:250,full:500,late:.5,perilAt:60,rest:250},Un={len:150,speed:15.5,half:1.45,nose:4.9,side:2.9},q2=[[2.9,0],[1.55,.25],[.1,-.1],[-1.25,.25],[-2.7,-.1]],$0=s=>1+Math.min(3,Math.floor(s/5)*.5),Gi=["pistol","needles","crossbow","fists","smg","flamer","rifle","coil","shotgun","launcher","medic"],_r=(s="meadow",t="pistol",e=null,i=null)=>({stop:0,place:s,squad:[t],inside:[],seen:[t],taken:{},level:0,points:0,camp:e,seed:i}),zd=s=>{const t=s.squad[0],e=[t,Gi[(Gi.indexOf(t)+1)%Gi.length]];return{...s,squad:e,seen:[...e],two:!0,guest:!0}},Ud=9,ic=[6,15,28,45,66,92,124];class Fd{t=0;team=[];drivers=[null,null];groups=[[],[]];duo=!1;pendingSecond=!1;guest=!1;secondPresent=!1;swapped=!1;seatClock=0;lastMove=[0,0];headingTwo=0;lost=[];fallen=[];zeds=[];items=[];bus=null;events=[];over="no";kills=0;rescued=0;cells=0;level=0;offer=null;taken={};points=0;chain={n:0,pot:0,t:0};best=0;supply=null;shells=[];heading=0;camp=null;rested=null;peril=null;ahead=[];going=[];inside;climb=null;tally={dead:0,rest:0,bus:0,full:0,found:0,road:0};ride=null;place;stop;before;seen;r;who;deck;crowd;sky;daily;next=1;spawnT=1.1;lostT=3.2;joined=0;missed=0;bell={at:le.busAt,stop:le.busStop,leaves:le.busLeaves};booth;bosses=0;bossAt;perilAt=le.perilAt;supplyAt=le.supplyAt;spared=!1;queue;from;rode;constructor(t,e=_r()){this.r=Xn(t),[this.who,this.deck,this.crowd,this.sky]=[11,23,37,53].map(a=>Xn(t^a*2654435761)),this.daily=e.seed,this.booth=!!e.booth,this.bossAt=82-Math.min(20,e.stop*6),this.place=e.place,this.stop=e.stop,this.points=this.before=e.points,this.from=e.level,this.taken={...e.taken},this.seen=[...e.seen],this.inside=[...e.inside],this.rode=e.stop?e.squad.length:0,B2(e.place),e.squad.forEach((a,r)=>this.team.push(this.person(a,e.two?r*4.4-2.2:r?r%2?1.1:-1.1:0,e.stop?1.4+r*.4:-1.5+r*.4,"team"))),this.drivers[0]=this.team[0]??null,this.groups[0]=[...this.team],this.guest=!!e.guest,e.two&&(this.startDuo(),this.lastMove=[Ud,Ud]);const i=Gi.map(a=>[this.who()+(this.seen.includes(a)?10:0)+(a==="medic"&&!e.stop?.5:0),a]).sort((a,r)=>a[0]-r[0]).map(a=>a[1]);if(this.queue=i,e.stop){const a=this.who()<.5?-1:1;this.bus={x:-a*Un.len,z:-2.3,dir:a,stopX:0,state:"riding"},this.ride={t:0,v:Un.speed,bump:0,spawn:.5},this.load(),this.seat()}const n=e.camp;if(n){const a=this.who()<.5?-1:1,r=this.free(15*a,7.5,1.4);this.camp=r;for(let l=0;l<Math.min(2,n.n-1);l++)this.addZed("turned",r.x+(l*2-1)*1.5,r.z+1.2);const o=this.addZed("turned",r.x,r.z+1.9);o.named="waits",o.cls=n.lead,o.hp=o.max=15*1.7**this.stop,this.rested=!1;for(let l=0;l<6;l++)this.drop("cell",r.x+(this.r()-.5)*2.4,r.z+(this.r()-.5)*2.4);this.drop("med",r.x,r.z)}}get leader(){return this.drivers[0]??this.drivers[1]??this.team[0]??this.fallen[this.fallen.length-1]}get seats(){return[this.drivers[0],this.drivers[1]]}driver(t=0){if(t===0)return this.drivers[0]??this.drivers[1]??this.team[0]??null;if(this.drivers[1])return this.drivers[1];const e=this.drivers[0]??this.team[0];return e?this.team.filter(i=>i!==e).sort((i,n)=>Math.hypot(n.x-e.x,n.z-e.z)-Math.hypot(i.x-e.x,i.z-e.z))[0]??null:null}get middle(){const t=this.drivers[0]??this.drivers[1]??this.team[0]??this.fallen[this.fallen.length-1],e=this.duo&&this.drivers[0]&&this.drivers[1]?this.drivers[1]:null;return t?{x:e?(t.x+e.x)*.5:t.x,z:e?(t.z+e.z)*.5:t.z}:{x:0,z:0}}get score(){return this.points+this.chain.pot+Math.floor(this.t)}get fresh(){return this.team.filter(t=>t.id>this.rode).length+this.ahead.length}onward(t,e=null){const i=[...this.team.map(n=>n.cls),...this.inside,...this.ahead];return{booth:this.booth,guest:this.guest,stop:this.stop+1,place:t,squad:i.slice(0,le.teamMax),inside:i.slice(le.teamMax),seen:this.seen,taken:{...this.taken},level:this.from+this.level,points:this.score,camp:e,seed:this.daily===null?null:Math.imul(this.daily,48271)+9>>>0}}worth(t){return Math.ceil(t*le.late**this.missed)}pay(t,e){return this.tally[t]+=e,this.points+=e,e}has(t){return this.taken[t]??0}on(t){const e=Y2[t],i=n=>!n||this.team.some(a=>a.cls===n);return this.has(t)>0&&i(e.cls)&&i(e.mate)&&(!e.place||e.place===this.place)}get life(){return le.hp+this.has("life")}get speed(){return le.speed*(1+this.has("legs")*.12)}pick(t){const e=this.offer?.[t];if(!e)return null;if(this.taken[e.id]=this.has(e.id)+1,this.offer=null,e.id==="life"||e.id==="patch")for(const i of this.team)i.hp=this.life;for(const i of this.team)i.safe=Math.max(i.safe,.8);return this.events.push({type:"perk",id:e.id,cls:e.cls??null}),e}gun(t){const e={...Z2[t]},i=n=>this.has(n);return e.rate*=(1+i("rate")*.2)*(t==="smg"?1+i("belt")*.4:1),e.range*=1+i("range")*.2,e.dmg*=(1+(this.from+this.level)*.06)*(1+i("hard")*.2),(t==="pistol"||t==="smg")&&this.on("cross")&&e.pierce++,(t==="shotgun"||t==="smg")&&this.on("cover")&&(e.rate*=1.4),t==="pistol"&&(e.dmg*=1+i("hollow")*.6,e.pellets+=i("both")),t==="shotgun"&&(e.pellets+=i("shells")*3,e.dmg*=1+i("slam")*.3,e.kick*=1+i("slam")),t==="rifle"&&(e.pierce+=i("through")*2,e.dmg*=1+i("through")*.25,this.on("thinair")&&(e.range*=1.4,e.pierce++)),t==="launcher"&&(e.blast*=1+i("bang")*.3,e.dmg*=1+i("bang")*.15,e.pellets+=i("tube")),t==="flamer"&&(e.range*=1+i("jet")*.3,e.burn*=1+i("tar")),t==="crossbow"&&(e.pellets+=i("bolts"),e.dmg*=1+i("barbs")*.4,e.pin*=1+i("barbs")*.5,this.on("firebolt")&&(e.burn=2.4*(1+i("tar")))),t==="needles"&&(e.pellets+=i("cushion")*2,e.pin*=1+i("hem"),e.dmg*=1+i("hem")*.25),t==="coil"&&(e.pierce+=i("jump")*2,e.dmg*=1+i("volts")*.4),t==="fists"&&(e.dmg*=1+i("iron")*.5,e.range*=1+i("cape")*.35,e.kick*=1+i("cape")*.5,e.wide+=i("cape")*.6),e}person(t,e,i,n){return{id:this.next++,cls:t,x:e,z:i,vx:0,vz:0,face:0,hp:this.life,cool:.4,safe:0,state:n,t:0,aim:0,healT:5}}free(t,e,i){for(let n=0;n<24;n++){const a=this.r()*Math.PI*2,r=n*.35,o=t+Math.cos(a)*r,l=e+Math.sin(a)*r;if(Id(o,l,i))return{x:o,z:l}}return{x:t,z:e}}addZed(t,e,i,n=0){const a=Me[t],r=t==="turned"?1:(1+Math.max(0,this.t-25)*.022)*1.7**this.stop*1.15**this.missed,o={id:this.next++,kind:t,x:e,z:i,vx:0,vz:0,face:this.r()*6.28,hp:a.hp*r,max:a.hp*r,wind:0,rest:0,dodge:0,side:this.r()<.5?-1:1,hurt:0,spill:0,from:n,burn:0,pin:0,sewn:0,dash:0,again:3,dx:0,dz:0,named:null,cls:null,spot:0,lit:!1};return this.zeds.push(o),this.events.push({type:"spawn",id:o.id,kind:t}),o}drop(t,e,i){this.items.push({id:this.next++,kind:t,x:e,z:i,t:0,pull:0})}startDuo(){const t=this.drivers[0]??this.team[0];if(!t)return;const e=this.team.filter(i=>i!==t&&i.state==="team").sort((i,n)=>Math.hypot(n.x-t.x,n.z-t.z)-Math.hypot(i.x-t.x,i.z-t.z))[0];if(e){this.drivers=[t,e],this.groups=[[t],[e]];for(const i of this.team)i===t||i===e||this.groups[this.groups[0].length<=this.groups[1].length?0:1].push(i);this.duo=!0,this.pendingSecond=!1,this.lastMove=[this.seatClock,this.seatClock]}}requestSecond(){this.duo||this.pendingSecond||(this.pendingSecond=!0,this.startDuo())}walkIn(){const t=this.team[0],e=this.queue.findIndex(r=>![...this.team,...this.lost].some(o=>o.cls===r)&&!this.inside.includes(r)&&!this.ahead.includes(r));if(e<0)return;const i=this.queue.splice(e,1)[0],n=this.free(t.x+1.4,t.z+1,.4),a=this.person(i,n.x,n.z,"team");this.queue.push(i),this.seen.includes(i)||this.seen.push(i),a.safe=1.5,this.team.push(a),this.groups[0].push(a),this.guest=!0}freeSeat(t){const e=t===0?this.drivers[1]:this.drivers[0];t===0&&e&&(this.drivers[0]=e,this.lastMove=[this.lastMove[1],this.lastMove[0]],this.swapped=!this.swapped),this.drivers[1]=null,this.duo=!1,this.pendingSecond=!1,this.secondPresent=!1;const i=this.drivers[0]??this.team.find(n=>n.state==="team")??null;this.drivers[0]=i,this.team=i?[i,...this.team.filter(n=>n!==i)]:this.team,this.groups=[i?[...this.team]:[],[]],this.lastMove=[this.seatClock,this.seatClock]}updateSeats(t,e,i){this.seatClock+=t;const n=i!=null,a=Math.hypot(e.x,e.z)>.2,r=n&&Math.hypot(i.x,i.z)>.2;a&&(this.lastMove[0]=Math.max(this.lastMove[0],this.seatClock)),r&&(this.lastMove[1]=Math.max(this.lastMove[1],this.seatClock)),n&&r&&!this.secondPresent?(this.secondPresent=!0,this.lastMove[1]=this.seatClock,this.requestSecond()):n||(this.secondPresent=!1),!this.duo&&a&&r&&this.team.length===1&&!this.guest&&!this.ride&&!this.climb&&(this.walkIn(),this.startDuo()),this.duo&&(this.drivers[1]&&this.seatClock-this.lastMove[1]>=6&&this.lastMove[0]>this.lastMove[1]?this.freeSeat(1):this.drivers[0]&&this.seatClock-this.lastMove[0]>=6&&this.lastMove[1]>this.lastMove[0]&&this.freeSeat(0))}groupOf(t){return this.groups[1].includes(t)?1:0}step(t,e,i){if(this.over!=="no"||this.offer)return;let n=e,a=i;this.swapped&&(n=i??{x:0,z:0},a=Math.hypot(e.x,e.z)>.2?e:null),(i!==void 0||this.duo||this.pendingSecond||this.secondPresent||this.swapped)&&this.updateSeats(t,n,a),this.swapped&&(n=i??{x:0,z:0},a=Math.hypot(e.x,e.z)>.2?e:null),!this.duo&&a&&Math.hypot(n.x,n.z)<.2&&(n=a);const r=this.duo&&this.drivers[0]&&this.drivers[1]?{a:{p:this.drivers[0],x:this.drivers[0].x,z:this.drivers[0].z},b:{p:this.drivers[1],x:this.drivers[1].x,z:this.drivers[1].z}}:void 0;if(this.ride){this.drive(t,n,a);return}if(this.climb){this.getOn(t),this.enforceLeash(t,r);return}if(this.team.length&&this.cells>=this.need(this.level)){this.level++,this.offer=kd(this.deck,this.team.map(o=>o.cls),this.taken,this.place),this.events.push({type:"level",level:this.level});return}this.t+=t,this.duo?this.moveDuo(t,n,a??{x:0,z:0}):this.moveTeam(t,n),this.shoot(t),this.fly(t),this.moveZeds(t),this.moveFallen(t),this.collect(t),this.air(t),this.storm(t),this.chain.n&&(this.chain.t-=t)<=0&&this.bank(!1),this.strays(t),this.spawn(t),this.driveBus(t),this.enforceLeash(t,r),this.team.length||this.finish(!1)}moveTeam(t,e){const i=this.team[0];if(!i)return;const n=Math.hypot(e.x,e.z),a=n>1?1/n:1,r=this.wade(i),o=this.slip(i),l=1-Math.exp(-t*14*o);if(i.vx+=(e.x*a*this.speed*r-i.vx)*l,i.vz+=(e.z*a*this.speed*r-i.vz)*l,n>.2){const u=Math.atan2(e.x,e.z);this.heading+=un(u-this.heading)*(1-Math.exp(-t*5))}const c=n<.2,h=this.team.length-1;this.team.forEach((u,d)=>{if(u.t+=t,u.safe=Math.max(0,u.safe-t),d>0){const x=c?this.heading+Math.PI+((d-.5)/h-.5)*Math.PI*1.7:this.heading+Math.PI+(d%2?1:-1)*(.35+.28*Math.floor((d-1)/2)),v=c?1.45:1.35+.75*Math.floor((d-1)/2)+d%2*.3;let g=i.x+Math.sin(x)*v-u.x,p=i.z+Math.cos(x)*v-u.z;const w=Math.hypot(g,p),m=Math.min(this.speed*1.18,w*4.2);w>.01&&(g=g/w*m,p=p/w*m);const b=u.cls==="fists"?this.near(u,5,_=>Math.hypot(_.x-i.x,_.z-i.z)<5.5):null;if(b){const _=b.x-u.x,R=b.z-u.z,L=Math.hypot(_,R)||1,N=Math.max(-1,Math.min(1,(L-Me[b.kind].r-.85)*3))*this.speed*1.15;g=_/L*N,p=R/L*N}else for(const _ of this.zeds){const R=u.x-_.x,L=u.z-_.z,N=Math.hypot(R,L)||1,U=Me[_.kind].r+1.25;N<U&&(g+=R/N*(U-N)*1.6,p+=L/N*(U-N)*1.6)}const A=this.peril&&(this.peril.blast||!wh(this.peril,i.x,i.z,.2))?bh(this.peril,u.x,u.z,.6):null;if(A){const[,_]=Hs(this.peril,u.x,u.z),[,R]=Hs(this.peril,i.x,i.z),L=this.peril.blast?1:Math.sign(R-_)*Math.sign(A.x*this.peril.dz-A.z*this.peril.dx)||1;g=A.x*L*this.speed*1.25,p=A.z*L*this.speed*1.25}const y=this.wade(u);g*=y,p*=y;const M=1-Math.exp(-t*10*this.slip(u));u.vx+=(g-u.vx)*M,u.vz+=(p-u.vz)*M}u.x+=u.vx*t,u.z+=u.vz*t});for(let u=0;u<this.team.length;u++)for(let d=u+1;d<this.team.length;d++){const x=this.team[u],v=this.team[d],g=v.x-x.x,p=v.z-x.z,w=Math.hypot(g,p)||.01;if(w<.85){const m=(.85-w)*.5,b=u===0?0:1;x.x-=g/w*m*b,x.z-=p/w*m*b,v.x+=g/w*m*(2-b),v.z+=p/w*m*(2-b)}}for(const u of this.team)this.slide(u,.34);const f=this.bus;if(f)for(const u of this.team)this.slideBus(u,.4,f)}moveDuo(t,e,i){const n=[e,i];for(const r of this.team)r.t+=t,r.safe=Math.max(0,r.safe-t);for(const r of[0,1]){const o=this.drivers[r];if(!o)continue;const l=n[r],c=Math.hypot(l.x,l.z),h=c>1?1/c:1,f=1-Math.exp(-t*14*this.slip(o));if(o.vx+=(l.x*h*this.speed*this.wade(o)-o.vx)*f,o.vz+=(l.z*h*this.speed*this.wade(o)-o.vz)*f,c>.2){const u=Math.atan2(l.x,l.z);r===0?this.heading+=un(u-this.heading)*(1-Math.exp(-t*5)):this.headingTwo+=un(u-this.headingTwo)*(1-Math.exp(-t*5))}o.x+=o.vx*t,o.z+=o.vz*t}for(const r of[0,1]){const o=this.drivers[r];if(!o)continue;const l=n[r],c=Math.hypot(l.x,l.z)<.2,h=r===0?this.heading:this.headingTwo,f=this.groups[r].filter(d=>d!==o&&this.team.includes(d)&&d.state==="team"),u=f.length;f.forEach((d,x)=>{const v=x+1,g=c?h+Math.PI+((v-.5)/u-.5)*Math.PI*1.7:h+Math.PI+(v%2?1:-1)*(.35+.28*Math.floor((v-1)/2)),p=c?1.45:1.35+.75*Math.floor((v-1)/2)+v%2*.3;let w=o.x+Math.sin(g)*p-d.x,m=o.z+Math.cos(g)*p-d.z;const b=Math.hypot(w,m),A=Math.min(this.speed*1.18,b*4.2);b>.01&&(w=w/b*A,m=m/b*A);const y=d.cls==="fists"?this.near(d,5,R=>Math.hypot(R.x-o.x,R.z-o.z)<5.5):null;if(y){const R=y.x-d.x,L=y.z-d.z,N=Math.hypot(R,L)||1,U=Math.max(-1,Math.min(1,(N-Me[y.kind].r-.85)*3))*this.speed*1.15;w=R/N*U,m=L/N*U}else for(const R of this.zeds){const L=d.x-R.x,N=d.z-R.z,U=Math.hypot(L,N)||1,P=Me[R.kind].r+1.25;U<P&&(w+=L/U*(P-U)*1.6,m+=N/U*(P-U)*1.6)}const M=this.peril&&(this.peril.blast||!wh(this.peril,o.x,o.z,.2))?bh(this.peril,d.x,d.z,.6):null;if(M){const[,R]=Hs(this.peril,d.x,d.z),[,L]=Hs(this.peril,o.x,o.z),N=this.peril.blast?1:Math.sign(L-R)*Math.sign(M.x*this.peril.dz-M.z*this.peril.dx)||1;w=M.x*N*this.speed*1.25,m=M.z*N*this.speed*1.25}w*=this.wade(d),m*=this.wade(d);const _=1-Math.exp(-t*10*this.slip(d));d.vx+=(w-d.vx)*_,d.vz+=(m-d.vz)*_,d.x+=d.vx*t,d.z+=d.vz*t})}for(let r=0;r<this.team.length;r++)for(let o=r+1;o<this.team.length;o++){const l=this.team[r],c=this.team[o],h=c.x-l.x,f=c.z-l.z,u=Math.hypot(h,f)||.01;if(u<.85){const d=(.85-u)*.5;l.x-=h/u*d,l.z-=f/u*d,c.x+=h/u*d,c.z+=f/u*d}}for(const r of this.team)this.slide(r,.34);const a=this.bus;if(a)for(const r of this.team)this.slideBus(r,.4,a)}enforceLeash(t,e){const i=this.drivers[0],n=this.drivers[1];if(!this.duo||!i||!n)return;const a=n.x-i.x,r=n.z-i.z,o=Math.hypot(a,r);if(o<=le.leash)return;const l=a/(o||1),c=r/(o||1),h=o-le.leash,f=e?.a.p===i?Math.max(0,-((i.x-e.a.x)*l+(i.z-e.a.z)*c)):0,u=e?.b.p===n?Math.max(0,(n.x-e.b.x)*l+(n.z-e.b.z)*c):0,d=f+u,x=Math.min(h,d),v=d?x*f/d:0,g=x-v;if(i.x+=l*v,i.z+=c*v,n.x-=l*g,n.z-=c*g,t>0){const m=Math.min(v/t,Math.max(0,-(i.vx*l+i.vz*c))),b=Math.min(g/t,Math.max(0,n.vx*l+n.vz*c));i.vx+=l*m,i.vz+=c*m,n.vx-=l*b,n.vz-=c*b}const p=Math.min(h-x,this.speed*1.2*t),w=e&&e.a.p!==i&&e.b.p===n?1:e&&e.b.p!==n&&e.a.p===i?0:.5;i.x+=l*p*w,i.z+=c*p*w,n.x-=l*p*(1-w),n.z-=c*p*(1-w)}wade(t){return this.place==="shore"?1-.36*Math.min(1,xn(t.x,t.z)/1.4):1}slip(t){return this.place==="snow"&&xn(t.x,t.z)>0?.17:1}near(t,e,i){let n=null,a=e;for(const r of this.zeds){const o=Math.hypot(r.x-t.x,r.z-t.z)-Me[r.kind].r;o<a&&r.hp>0&&i(r)&&(a=o,n=r)}return n}slide(t,e){let i=!1;return lu(t.x,t.z,n=>{const a=t.x-n.x,r=t.z-n.z,o=Math.hypot(a,r)||.01,l=n.r+e;o<l&&(t.x+=a/o*(l-o),t.z+=r/o*(l-o),i=!0)}),i}slideBus(t,e,i){const n=4.9+e,a=1.45+e,r=t.x-i.x,o=t.z-i.z;Math.abs(r)<n&&Math.abs(o)<a&&(n-Math.abs(r)<a-Math.abs(o)?t.x=i.x+Math.sign(r||1)*n:t.z=i.z+Math.sign(o||1)*a)}shoot(t){const e=this.team[0],i=e&&Math.hypot(e.vx,e.vz)>1.5?[le.runFire,.7,.88][this.has("steady")]:1;for(const n of this.team){if(n.state==="aboard")continue;const a=this.gun(n.cls),r=this.drivers[this.groupOf(n)],o=this.duo&&r&&Math.hypot(r.vx,r.vz)>1.5?[le.runFire,.7,.88][this.has("steady")]:1;n.cool-=t*(a.way==="fist"?1:this.duo?o:i),n.aim=Math.max(0,n.aim-t);const l=this.near(n,a.range,c=>c.named!=="waits"&&(!!this.ride||!Pd(n.x,n.z,c.x,c.z)));if(l?(n.face=Math.atan2(l.x-n.x,l.z-n.z),n.aim=.5,n.cool<=0&&(n.cool=1/a.rate*(.92+this.r()*.16),this.fire(n,l,a))):Math.hypot(n.vx,n.vz)>.5&&(n.face+=un(Math.atan2(n.vx,n.vz)-n.face)*(1-Math.exp(-t*12))),n.cls==="medic"&&(n.healT-=t,n.healT<=0)){const c=this.team.filter(h=>h.hp<this.life).sort((h,f)=>h.hp-f.hp)[0];c?(c.hp=Math.min(this.life,c.hp+1),this.events.push({type:"heal",id:c.id}),n.healT=9/2**this.has("hands"),this.on("asnew")&&this.shove(c,3.4)):n.healT=1}}}fire(t,e,i){const n=Math.atan2(e.x-t.x,e.z-t.z);if(i.way==="lob"){for(let r=0;r<i.pellets;r++){const o=.34+Math.hypot(e.x-t.x,e.z-t.z)*.045+r*.16,l=r*1.3,c=this.r()*6.28,h=e.x+e.vx*o*.8+Math.cos(c)*l,f=e.z+e.vz*o*.8+Math.sin(c)*l;this.shells.push({x:h,z:f,t:o,dmg:i.dmg,blast:i.blast,kick:i.kick,burn:this.on("oven")?2.2*(1+this.has("tar")):0,pin:this.on("shock")?1.4:0}),this.events.push({type:"lob",id:t.id,tx:h,tz:f,dur:o})}return}if(i.way==="arc"){const r=[[t.x,t.z]],o=[],l=this.on("wetfeet");let c=e;for(;c&&o.length<i.pierce+(l?4:0);){const h=l&&xn(c.x,c.z)>0;if(o.length>=i.pierce&&!h)break;r.push([c.x,c.z]),o.push(c),c=this.near(c,h?7:3.1,f=>!o.includes(f)&&(o.length<i.pierce||xn(f.x,f.z)>0))}this.events.push({type:"arc",id:t.id,pts:r}),o.forEach((h,f)=>{const[u,d]=r[f],x=Math.hypot(h.x-u,h.z-d)||1;Ie(h.kind)||(h.pin=Math.max(h.pin,i.pin),h.wind=0),this.hurt(h,i.dmg*.88**f,(h.x-u)/x,(h.z-d)/x,i.kick)});return}if(i.way==="flame"||i.way==="fist"){let r=0;for(const o of[...this.zeds]){const l=o.x-t.x,c=o.z-t.z,h=Math.hypot(l,c)||.01,f=h-Me[o.kind].r;if(!(f>i.range||f>.4&&Math.abs(un(Math.atan2(l,c)-n))>i.wide+Me[o.kind].r/h)&&(i.burn&&(o.burn=Math.max(o.burn,i.burn)),r++,this.hurt(o,i.dmg,l/h,c/h,i.kick),r===1&&i.way==="fist"&&this.on("livewire"))){const u=[[o.x,o.z]],d=[o];for(let x=this.near(o,4,v=>!d.includes(v));x&&d.length<3;x=this.near(x,4,v=>!d.includes(v)))u.push([x.x,x.z]),d.push(x),Ie(x.kind)||(x.pin=Math.max(x.pin,.3)),this.hurt(x,i.dmg*.5,0,0,0);u.length>1&&this.events.push({type:"arc",id:t.id,pts:u})}}this.events.push(i.way==="flame"?{type:"flame",id:t.id,face:n,range:i.range}:{type:"punch",id:t.id,hits:r});return}const a=t.cls==="needles"?this.loose(t,n,i):[];for(let r=0;r<i.pellets;r++){const o=a[r],l=o?un(Math.atan2(o.x-t.x,o.z-t.z)-n):i.pellets>1?((r+.5)/i.pellets-.5)*(t.cls==="shotgun"?.62:t.cls==="needles"?.42:.22):0,c=n+l+(this.r()<i.acc?0:(this.r()-.5)*.5),h=Math.sin(c),f=Math.cos(c),u=this.zeds.map(x=>{const v=x.x-t.x,g=x.z-t.z,p=v*h+g*f;return{z:x,along:p,off:Math.abs(v*f-g*h)}}).filter(x=>x.along>0&&x.along<i.range+1&&x.off<Me[x.z.kind].r+.16).sort((x,v)=>x.along-v.along).slice(0,i.pierce),d=u.length===i.pierce||u.length&&i.pierce===1?u[u.length-1].along:i.range+1;this.events.push({type:"shot",id:t.id,cls:t.cls,x:t.x,z:t.z,tx:t.x+h*d,tz:t.z+f*d,hit:u.length>0});for(const x of u){i.pin&&!Ie(x.z.kind)&&(x.z.pin=Math.max(x.z.pin,i.pin*(Fo[x.z.kind]?.4:1))),t.cls==="needles"&&this.sew(x.z),i.burn&&(x.z.burn=Math.max(x.z.burn,i.burn));const v=t.cls==="rifle"&&x.z.spot>0;t.cls==="pistol"&&this.on("spot")&&(x.z.spot=3),this.hurt(x.z,i.dmg*(v?2:1),h,f,i.kick)}}}fly(t){for(const e of this.shells)if(e.t-=t,!(e.t>0)){this.events.push({type:"blast",x:e.x,z:e.z,r:e.blast});for(const i of[...this.zeds]){const n=i.x-e.x,a=i.z-e.z,r=Math.hypot(n,a)||.01,o=r-Me[i.kind].r;if(o>=e.blast)continue;const l=i.pin>0&&this.on("seam")?2:1;e.burn&&(i.burn=Math.max(i.burn,e.burn)),e.pin&&!Ie(i.kind)&&(i.pin=Math.max(i.pin,e.pin)),this.hurt(i,e.dmg*l*(o<e.blast*.5?1:.6),n/r,a/r,e.kick)}}this.shells=this.shells.filter(e=>e.t>0)}bank(t){const{n:e,pot:i}=this.chain,n=t?1:$0(e),a=Math.round(i*n);this.pay("dead",a),this.chain={n:0,pot:0,t:0},e>=5&&this.events.push({type:"bank",n:e,mult:n,gain:a,broken:t})}air(t){const e=this.duo?this.middle:this.team[0];if(!e)return;if(this.t>this.supplyAt){this.supplyAt=1/0;const n=this.sky()*Math.PI*2,a=this.free(e.x+Math.cos(n)*13,e.z+Math.sin(n)*13,1);this.supply={...a,t:0},this.events.push({type:"supply",...a})}const i=this.supply;i&&(i.t+=t,i.t>1&&!this.offer&&this.team.some(n=>Math.hypot(n.x-i.x,n.z-i.z)<1.35)?(this.supply=null,this.pay("road",this.worth(40)),this.offer=kd(this.deck,this.team.map(n=>n.cls),this.taken,this.place),this.events.push({type:"opened"})):i.t>45&&(this.supply=null))}storm(t){const e=this.duo?this.middle:this.team[0];if(!e)return;this.t>=this.perilAt&&(this.perilAt=1/0,this.peril=j2(this.place,e,this.sky),this.events.push({type:"peril",peril:this.peril}));const i=this.peril;if(!i||i.done&&i.t>i.warn+14||(i.t+=t,i.done||i.t<i.warn))return;const n=cu(i),a=i.kind==="truck"?5.5:3,r=(c,h)=>{const[f,u]=Hs(i,c.x,c.z);return f<n+h&&f>n-a&&i.lanes.some(d=>Math.abs(u-d)<i.half+h*.6)};for(const c of[...this.zeds])!i.hit.has(c.id)&&c.named!=="waits"&&r(c,Me[c.kind].r)&&(i.hit.add(c.id),this.events.push({type:"swept",id:c.id,x:c.x,z:c.z}),this.hurt(c,45,i.dx,i.dz,14));for(const c of[...this.team])r(c,.3)&&(i.hit.has(c.id)||(i.hit.add(c.id),this.events.push({type:"swept",id:c.id,x:c.x,z:c.z}),this.bite(c,1)),i.drag&&(c.x+=i.dx*i.speed*i.drag*t,c.z+=i.dz*i.speed*i.drag*t));if(n<i.to||(i.done=!0,!i.blast))return;const o=i.x+i.dx*i.to,l=i.z+i.dz*i.to;this.events.push({type:"crash",x:o,z:l,r:i.blast});for(const c of[...this.zeds]){const h=c.x-o,f=c.z-l,u=Math.hypot(h,f)||.01;c.named!=="waits"&&u<i.blast+3+Me[c.kind].r&&(c.burn=Math.max(c.burn,3),u<i.blast+1.4+Me[c.kind].r&&this.hurt(c,45,h/u,f/u,12))}for(const c of[...this.team])Math.hypot(c.x-o,c.z-l)<i.blast&&this.bite(c,1)}shove(t,e){this.events.push({type:"shove",id:t.id,r:e});for(const i of this.zeds){const n=i.x-t.x,a=i.z-t.z,r=Math.hypot(n,a)||.01;if(r<e+Me[i.kind].r){const o=11*(Fo[i.kind]??1);i.vx+=n/r*o,i.vz+=a/r*o,Ie(i.kind)||(i.wind=0)}}}hurt(t,e,i,n,a){if(t.hp<=0)return;const r=Me[t.kind];t.hp-=e,t.hurt=.12,t.named==="waits"&&(t.named="up");const o=Fo[t.kind]??1;if(t.vx+=i*a*o,t.vz+=n*a*o,o===1&&a>1.5&&(t.wind=0),this.events.push({type:"hit",id:t.id,x:t.x,z:t.z,dx:i,dz:n,power:e}),Ie(t.kind)&&!this.ride&&(t.spill+=e,t.spill>17&&this.zeds.length<17)){t.spill=0;for(let l=0;l<2;l++)this.addZed("crawler",t.x+(this.r()-.5)*3,t.z+(this.r()-.5)*3)}if(!(t.hp>0)){if(this.kills++,this.chain.n++,this.chain.pot+=this.worth(r.score),this.chain.t=le.chain*(1+this.has("streak")*.4),this.best=Math.max(this.best,this.chain.n),this.events.push({type:"kill",id:t.id,kind:t.kind,x:t.x,z:t.z,dx:i,dz:n}),this.ride){this.cells+=r.cells,this.pay("road",r.cells*2);return}t.named&&(this.rested=!0,this.events.push({type:"rest",x:t.x,z:t.z,gain:this.pay("rest",this.worth(le.rest))}));for(let l=0;l<r.cells+(t.named?5:0);l++)this.drop("cell",t.x+(this.r()-.5)*(.4+r.r*1.6),t.z+(this.r()-.5)*(.4+r.r*1.6));(Ie(t.kind)||t.kind!=="crawler"&&this.r()<.05)&&this.drop("med",t.x,t.z),(t.kind==="bloat"||t.kind==="diver")&&this.boom(t.x,t.z)}}boom(t,e){this.events.push({type:"boom",x:t,z:e});for(const i of[...this.zeds]){const n=Math.hypot(i.x-t,i.z-e);i.hp>0&&n<3+Me[i.kind].r&&this.hurt(i,4,(i.x-t)/(n||1),(i.z-e)/(n||1),6)}for(const i of[...this.team])Math.hypot(i.x-t,i.z-e)<2.1&&this.bite(i,1)}bite(t,e){if(t.safe>0||t.state==="down"||t.state==="aboard")return;const i=t.state==="lost";t.hp-=e,t.safe=1.1;const n=this.drivers.indexOf(t),a=!this.duo&&t===this.leader;if(this.events.push({type:"bite",id:t.id,x:t.x,z:t.z,leader:this.duo?n!==-1:a}),!i&&this.chain.n&&this.bank(!0),!(t.hp>0)){if(!i&&this.has("second")&&!this.spared){this.spared=!0,t.hp=1,t.safe=2.2,this.events.push({type:"saved",id:t.id});return}if(t.state="down",t.t=0,this.team=this.team.filter(r=>r!==t),this.lost=this.lost.filter(r=>r!==t),this.fallen.push(t),this.groups=[this.groups[0].filter(r=>r!==t),this.groups[1].filter(r=>r!==t)],(n===0||n===1)&&(this.duo?this.replaceDriver(n):this.drivers[0]=this.team[0]??null),(a||this.duo&&(n===0||n===1))&&this.team[0]){const r=this.duo&&(n===0||n===1)?this.groups[n]:this.team;for(const o of r)o.safe=Math.max(o.safe,1.4)}this.events.push({type:"down",id:t.id,x:t.x,z:t.z,left:this.team.length,leader:a,alone:i})}}replaceDriver(t){const e=this.groups[t],i=this.groups[t===0?1:0],n=this.drivers[t],a=this.drivers[t===0?1:0],r=u=>u.filter(d=>d.state==="team"&&!this.drivers.includes(d)),o=(u,d)=>u.sort((x,v)=>Math.hypot(x.x-d.x,x.z-d.z)-Math.hypot(v.x-d.x,v.z-d.z))[0],l=r(e),c=r(i),h=u=>u.filter(d=>!a||Math.hypot(d.x-a.x,d.z-a.z)<=le.leash);let f=o(h(l),n)??o(h(c),n);if(f??=o(l,a??n)??o(c,a??n),!f){this.drivers[t]=null;return}i.includes(f)&&(this.groups[t===0?1:0]=i.filter(u=>u!==f),e.push(f)),this.drivers[t]=f??null,this.lastMove[t]=this.seatClock}moveZeds(t){const e=[...this.team,...this.lost],i=this.peril,n=i&&i.blast&&!i.done?{x:i.x+i.dx*i.to,z:i.z+i.dz*i.to}:null;for(const a of this.zeds){const r=Me[a.kind];if(a.hurt=Math.max(0,a.hurt-t),a.rest=Math.max(0,a.rest-t),a.dodge=Math.max(0,a.dodge-t),this.hold(a,t),a.spot=Math.max(0,a.spot-t),this.scorch(a,t))continue;if(a.named==="waits"){(this.t>34||e.some(d=>d.state==="team"&&Math.hypot(d.x-a.x,d.z-a.z)<7))&&(a.named="up",this.events.push({type:"wake",id:a.id}));continue}if(a.dash>0){this.charge(a,t,e);continue}let o=null,l=1e9;for(const d of e){if(d.state==="down"||d.state==="aboard")continue;const x=Math.hypot(d.x-a.x,d.z-a.z)+(d.state==="lost"?4:0);x<l&&(l=x,o=d)}let c=0,h=0;if(o){const d=o.x-a.x,x=o.z-a.z,v=Math.hypot(d,x)||.01,g=r.r+.34+r.reach;if(a.face+=un(Math.atan2(d,x)-a.face)*(1-Math.exp(-t*(a.wind>0?2:7))),a.wind>0){if(a.wind-=t,a.wind<=0&&a.dash<0)a.dash=.95,a.dx=Math.sin(a.face),a.dz=Math.cos(a.face);else if(a.wind<=0){if(a.rest=r.rest,a.kind==="bloat"){this.hurt(a,a.hp+1,0,0,0);continue}for(const p of[...e]){const w=p.x-a.x,m=p.z-a.z,b=Math.hypot(w,m),A=Math.abs(un(Math.atan2(w,m)-a.face))<.9;if(b<g+.25&&(A||b<r.r+.5)&&(this.bite(p,r.bite),!Ie(a.kind)&&a.kind!=="stilt"))break}}}else if(a.kind==="hull"&&(a.again-=t)<=0&&v>4&&v<11&&a.rest<=0)a.again=6.5,a.wind=.85,a.dash=-1,this.events.push({type:"charge",id:a.id,kind:a.kind});else if(a.kind==="snowball"){if(c=d/v*r.speed,h=x/v*r.speed,Math.hypot(a.vx,a.vz)>1.2)for(const p of[...e])Math.hypot(p.x-a.x,p.z-a.z)<r.r+.5&&this.bite(p,r.bite)}else if(v<g&&a.rest<=0)a.wind=r.windup,this.events.push({type:"swing",id:a.id,kind:a.kind});else if(n&&!Ie(a.kind)&&!a.named&&v>g+.6&&Math.hypot(n.x-a.x,n.z-a.z)<20){const p=n.x-a.x,w=n.z-a.z,m=Math.hypot(p,w)||1,b=m>1.4?Math.max(3.4,r.speed*this.haste*1.5):0;c=p/m*b,h=w/m*b,a.face+=un(Math.atan2(p,w)-a.face)*(1-Math.exp(-t*9))}else if(v>g*.8){const p=r.speed*this.haste*(a.rest>0?.35:1);if(c=d/v*p,h=x/v*p,a.dodge>0){const w=c;c=c*.25+h*a.side,h=h*.25-w*a.side}}}for(const d of this.zeds){if(d===a)continue;const x=a.x-d.x,v=a.z-d.z,g=Math.hypot(x,v)||.01,p=r.r+Me[d.kind].r+.35;g<p&&(c+=x/g*(p-g)*5,h+=v/g*(p-g)*5)}a.pin>0&&(c=h=0);const f=this.wade(a);c*=f,h*=f;const u=1-Math.exp(-t*(a.pin>0?16:a.kind==="skier"?1.7:a.kind==="snowball"?.95:7*Math.max(.3,this.slip(a))));a.vx+=(c-a.vx)*u,a.vz+=(h-a.vz)*u,a.x+=a.vx*t,a.z+=a.vz*t,!Ie(a.kind)&&this.slide(a,r.r)&&a.dodge<=0&&(a.dodge=.7),this.bus&&this.slideBus(a,r.r,this.bus)}this.zeds=this.zeds.filter(a=>a.hp>0)}hold(t,e){t.pin=Math.max(0,t.pin-e),t.sewn&&(t.sewn=t.pin>0?t.sewn+e:0)}loose(t,e,i){const n=a=>Math.hypot(a.x-t.x,a.z-t.z);return this.zeds.filter(a=>a.hp>0&&a.named!=="waits"&&a.pin<.25&&n(a)-Me[a.kind].r<i.range&&Math.abs(un(Math.atan2(a.x-t.x,a.z-t.z)-e))<1.1&&(!!this.ride||!Pd(t.x,t.z,a.x,a.z))).sort((a,r)=>n(a)-n(r)).slice(0,i.pellets)}sew(t){Ie(t.kind)||t.sewn||(t.sewn=.001,this.events.push({type:"sewn",id:t.id,x:t.x,z:t.z}))}scorch(t,e){if(t.burn<=0)return!1;const i=Math.ceil(t.burn*3);if(t.burn=Math.max(0,t.burn-e),Math.ceil(t.burn*3)<i){if(this.on("drygrass"))for(const n of this.zeds)!n.lit&&n.burn<=0&&Math.hypot(n.x-t.x,n.z-t.z)<1.7+Me[n.kind].r&&(n.lit=!0,n.burn=1.6);this.hurt(t,.24*(1+this.has("hard")*.2)*(1+(this.from+this.level)*.06),0,0,0)}return t.hp<=0}get haste(){return 1+Math.min(.35,this.stop*.07)}charge(t,e,i){t.dash=Math.max(0,t.dash-e),t.vx=t.dx*9.5,t.vz=t.dz*9.5,t.x+=t.vx*e,t.z+=t.vz*e;for(const n of[...i])n.state!=="down"&&Math.hypot(n.x-t.x,n.z-t.z)<Me[t.kind].r+.45&&this.bite(n,1);t.dash<=0&&(t.rest=1.1)}moveFallen(t){for(const e of this.fallen)if(e.t+=t,e.t>3.4&&e.state==="down"&&this.team.length){e.state="lost";const i=this.addZed("turned",e.x,e.z,e.id);this.events.push({type:"turn",person:e.id,id:i.id})}this.fallen=this.fallen.filter(e=>e.state==="down")}collect(t){for(const e of this.items){e.t+=t;let i=1e9,n=null;for(const a of this.team){const r=Math.hypot(a.x-e.x,a.z-e.z);r<i&&(i=r,n=a)}if(n){if(e.kind==="med"&&!this.team.some(a=>a.hp<this.life)){e.pull=0;continue}if(i<2.3*2**this.has("magnet")||e.pull>0){e.pull=Math.min(1,e.pull+t*3);const a=4+e.pull*12,r=Math.max(i,.01);e.x+=(n.x-e.x)/r*a*t,e.z+=(n.z-e.z)/r*a*t}if(i<.45)if(e.t=-1,this.events.push({type:"item",kind:e.kind,x:e.x,z:e.z}),e.kind==="med")for(const a of this.team)a.hp=this.life;else this.cells++,this.pay("road",2)}}this.items=this.items.filter(e=>e.t>=0&&e.t<40)}need(t){const e=ic.length-1;return Math.round((t<=e?ic[t]:ic[e]+(t-e)*38)*(1+this.stop*.3))}get levelProgress(){const t=this.level?this.need(this.level-1):0;return(this.cells-t)/(this.need(this.level)-t)}strays(t){const e=this.duo?this.middle:this.team[0];if(!e)return;this.lostT-=t;const i=this.queue.findIndex(a=>!this.team.some(r=>r.cls===a)&&!this.inside.includes(a)&&!this.ahead.includes(a));if(this.lostT<=0&&!this.lost.length&&i>=0&&this.t<this.bell.leaves-12){const a=this.joined===0?this.who()<.5?.35:Math.PI-.35:this.who()*Math.PI*2,r=this.joined===0?10:14+this.who()*5,o=this.free(e.x+Math.cos(a)*r,e.z+Math.sin(a)*r,.8),l=this.queue.splice(i,1)[0];this.queue.push(l),this.seen.includes(l)||this.seen.push(l);const c=this.person(l,o.x,o.z,"lost");this.lost.push(c),this.events.push({type:"lost",id:c.id,x:c.x,z:c.z});for(let h=0;h<Math.min(4,this.joined+(this.t>60?1:0),15-this.zeds.length);h++){const f=this.r()*6.28,u=this.free(o.x+Math.sin(f)*5,o.z+Math.cos(f)*5,.5);this.addZed(this.r()<.6?this.common():"crawler",u.x,u.z)}}for(const a of[...this.lost]){a.t+=t,a.safe=Math.max(0,a.safe-t);const r=this.duo?this.drivers.filter(o=>!!o).sort((o,l)=>Math.hypot(o.x-a.x,o.z-a.z)-Math.hypot(l.x-a.x,l.z-a.z))[0]??null:this.drivers[0];if(r&&Math.hypot(a.x-r.x,a.z-r.z)<1.5){this.lost=this.lost.filter(l=>l!==a);const o=this.team.length>=le.teamMax;if(a.state="team",a.hp=this.life,a.safe=1,a.t=0,o)this.ahead.push(a.cls),this.going.push(a);else if(this.team.push(a),this.pendingSecond)this.drivers[0]??=this.team[0]??null,this.groups[0]=[...this.team],this.startDuo();else if(this.duo){const l=this.drivers[0]?this.drivers[1]?-1:1:0;l===0?(this.drivers[0]=a,this.groups[0].push(a),this.lastMove[0]=this.seatClock):l===1?(this.drivers[1]=a,this.groups[1].push(a),this.lastMove[1]=this.seatClock):this.groups[Math.hypot(a.x-this.drivers[0].x,a.z-this.drivers[0].z)<=Math.hypot(a.x-this.drivers[1].x,a.z-this.drivers[1].z)?0:1].push(a)}else this.drivers[0]??=a,this.groups[0].push(a);this.joined++,this.rescued++,this.lostT=o?24:9+this.joined*2,this.events.push({type:"rescue",id:a.id,cls:a.cls,n:this.team.length,ahead:o,gain:this.pay("found",this.worth(50))})}else Math.hypot(a.x-e.x,a.z-e.z)>34&&(this.lost=this.lost.filter(o=>o!==a),this.lostT=2)}!this.lost.length&&this.lostT<-1&&(this.lostT=6);const n=this.bus?.state==="waiting"?this.bus:null;for(const a of this.going){a.t+=t;const r=n?n.x-a.x:Math.sign(a.x-e.x||1)*9,o=(n?n.z:al(a.z))-a.z,l=Math.hypot(r,o)||1,c=1-Math.exp(-t*8);a.vx+=(r/l*6-a.vx)*c,a.vz+=(o/l*6-a.vz)*c,a.x+=a.vx*t,a.z+=a.vz*t,a.face=Math.atan2(a.vx,a.vz),this.slide(a,.34)}this.going=this.going.filter(a=>a.t<9&&Math.hypot(a.x-e.x,a.z-e.z)<20&&!(n&&Math.abs(a.x-n.x)<5.2&&Math.abs(a.z-n.z)<2.2))}common(){const t=kr[this.place].base;return t[Math.floor(this.crowd()*t.length)]}spawn(t){const e=this.duo?this.middle:this.team[0];if(!e)return;this.spawnT-=t;const i=this.t,n=kr[this.place],a=i+this.stop*12,r=this.missed,o=this.last&&i>this.bell.leaves?i-this.bell.leaves:0,l=Math.min(14+this.stop*1.5,1+a*.125+(this.team.length-1)*1.2)+r*3+o*1.6;if(i>this.bossAt&&(this.bosses++,this.bossAt=this.bosses<2?128-Math.min(20,this.stop*6):1/0,this.put(n.boss,e,15)),this.spawnT>0||this.zeds.length>=l)return;this.spawnT=o?.15:Math.max(.3,2.3-a*.02)/(1+r*.3);const c=this.crowd(),h=n.crowd.find(f=>a>f.from&&c<f.share&&this.zeds.filter(u=>u.kind===f.kind).length<(f.cap?.(a)??99));this.put(h?.kind??this.common(),e,i<3?8:13+this.crowd()*2.5)}put(t,e,i){const n=this.heading+(this.crowd()+this.crowd()-1)*Math.PI*1.15,a=this.free(e.x+Math.sin(n)*i,e.z+Math.cos(n)*i,Me[t].r+.1);this.addZed(t,a.x,a.z)}load(){for(let t=0,e=-116;e<-34;t++,e+=17+this.who()*6){const i=t%2?-2.2:1.7;for(let n=0;n<4;n++)Id(-e*-this.bus.dir+0,i,.4)&&this.drop("cell",e*this.bus.dir+n*1.5*this.bus.dir,i)}}seat(){const t=this.bus;this.team.forEach((e,i)=>{const[n,a]=q2[i];e.x=t.x+n*t.dir,e.z=t.z+a,e.vx=e.vz=0})}drive(t,e,i){const n=this.bus,a=this.ride,r=Math.abs(n.x);a.t+=t,a.bump=Math.max(0,a.bump-t);const o=Math.min(Un.speed,1.4+r*1.05)*(a.bump>0?.55:1);a.v+=(o-a.v)*(1-Math.exp(-t*(o<a.v?7:1.7))),n.x+=n.dir*a.v*t;const l=this.duo?(e.z+(i?.z??0))*.5:e.z,c=r<24?(-2.3-n.z)*3:l*6.2;n.z=Math.max(-2.9,Math.min(Un.side,n.z+c*t));for(const f of[Un.nose,2.5,0,-2.5])for(const u of Gr(n.x+n.dir*f,n.z)){const d=u.r+Un.half-Math.abs(u.z-n.z);Math.abs(u.x-n.x-n.dir*f)>u.r+.7||d<=0||Math.abs(u.z)>4.4||(n.z-=Math.sign(u.z-n.z||1)*Math.min(d,11*t),a.bump<=0&&(a.bump=.9,this.events.push({type:"bump",x:u.x,z:u.z}),this.chain.n&&this.bank(!0)))}this.seat();for(const f of this.team)f.t+=t;if(this.shoot(t),this.fly(t),a.spawn-=t,a.spawn<=0&&r>46&&this.zeds.length<18){a.spawn=.34+this.crowd()*.3;const f=this.crowd()<.3?3:1,u=(this.crowd()-.5)*6.4,d=n.x+n.dir*(27+this.crowd()*5);for(let x=0;x<f;x++){const v=this.free(d+x*1.1*n.dir,Math.max(-3.8,Math.min(3.8,u+(x%2?1:-.4)*x*.7)),.4);this.addZed(this.crowd()<.3?"crawler":this.common(),v.x,v.z)}}for(const f of[...this.zeds]){if(f.hurt=Math.max(0,f.hurt-t),this.hold(f,t),f.spot=Math.max(0,f.spot-t),f.named||this.scorch(f,t))continue;const u=n.x+n.dir*3-f.x,d=n.z-f.z,x=Math.hypot(u,d)||1,v=f.pin>0?0:Me[f.kind].speed*.9,g=1-Math.exp(-t*6);f.face+=un(Math.atan2(u,d)-f.face)*(1-Math.exp(-t*7)),f.vx+=(u/x*v-f.vx)*g,f.vz+=(d/x*v-f.vz)*g,f.x+=f.vx*t,f.z+=f.vz*t;const p=Me[f.kind].r;Math.abs(f.x-n.x)<Un.nose+p&&Math.abs(f.z-n.z)<Un.half+p&&this.hurt(f,99*1.7**this.stop,n.dir*.8,Math.sign(f.z-n.z||1)*.6,9)}this.zeds=this.zeds.filter(f=>f.hp>0&&(!!f.named||(f.x-n.x)*n.dir>-19));const h=Un.half+.7+this.has("magnet")*.8;this.items=this.items.filter(f=>(f.t=0,f.kind!=="cell"||Math.abs(f.x-n.x)>Un.nose||Math.abs(f.z-n.z)>h?!0:(this.cells++,this.pay("road",2),this.events.push({type:"item",kind:"cell",x:f.x,z:f.z}),!1))),this.chain.n&&(this.chain.t-=t)<=0&&this.bank(!1),!(r>.35&&n.x*n.dir<0)&&(this.ride=null,n.state="leaving",this.team.forEach((f,u)=>{f.x=n.x+(u?(u%2?1.3:-1.3)*Math.ceil(u/2):0),f.z=n.z+3.4+u%3*.4,f.safe=1.6}),this.heading=0,this.items=this.items.filter(f=>Math.abs(f.x)<24),this.events.push({type:"arrive"}))}driveBus(t){const e=this.duo?this.middle:this.team[0];if(!e)return;if(!this.bus&&this.t>this.bell.at&&this.t<this.bell.leaves){const a=this.sky()<.5?-1:1,r=e.x+a*le.busFar*.75,o=al(e.z)-2.3;this.bus={x:r+a*60,z:o,dir:-a,stopX:r,state:"coming"},this.events.push({type:"bus",state:"coming"})}const i=this.bus;if(!i)return;const n=i.state==="leaving";if(n&&this.t<le.busAt){i.x+=i.dir*Math.min(15,1+this.t*6)*t,Math.abs(i.x)>75&&(this.bus=null);return}if(i.state==="coming"){const a=Math.abs(i.stopX-i.x);i.x+=i.dir*Math.min(17,1.2+a*1.6)*t,a<.4&&(i.state="waiting",this.events.push({type:"bus",state:"waiting"}))}else n?(i.x+=i.dir*15*t,Math.abs(i.x-e.x)>75&&!this.last&&(this.bus=null)):this.t>this.bell.leaves&&(i.state="leaving",this.miss(),this.events.push({type:"bus",state:"leaving"}));if(i.state!=="waiting")for(const a of[...this.zeds])Math.abs(a.x-i.x)<5.6&&Math.abs(a.z-i.z)<1.9+Me[a.kind].r&&this.hurt(a,40,i.dir,0,9);else{const a=r=>Math.hypot(Math.max(0,Math.abs(r.x-i.x)-4.9),Math.max(0,Math.abs(r.z-i.z)-1.45))<le.door;(this.duo?this.drivers.some(r=>!!r&&a(r)):a(e))&&(this.climb={t:0,wait:.12,n:0})}}getOn(t){const e=this.climb,i=this.bus;e.t+=t,e.wait-=t;for(const n of this.team){if(n.safe=1,n.state==="aboard")continue;const a=Math.sign(n.z-i.z)||1,r=Math.max(i.x-3.6,Math.min(i.x+3.6,n.x))-n.x,o=i.z+a*1.9-n.z,l=Math.hypot(r,o),c=Math.min(6.5,l*9);if(n.vx=l>.3?r/l*c:0,n.vz=l>.3?o/l*c:0,n.x+=n.vx*t,n.z+=n.vz*t,l>.3&&e.t<1.6||e.wait>0)continue;n.state="aboard";const h=this.drivers.indexOf(n);h>=0&&(this.drivers[h]=null),e.wait=.2,e.n++,this.events.push({type:"aboard",id:n.id,n:e.n,gain:this.pay("bus",this.worth(le.seat))})}this.shoot(t),this.fly(t),this.moveZeds(t),!(e.n<this.team.length||e.wait>0)&&(this.ahead.length&&this.events.push({type:"aboard",id:0,n:e.n+this.ahead.length,gain:this.pay("bus",this.worth(this.ahead.length*le.seat))}),this.team.length===le.teamMax&&this.pay("full",this.worth(le.full)),this.finish(!0))}get last(){return this.booth&&this.missed>=le.buses}miss(){const t=this.t;if(this.missed++,this.last)return;const e=t+le.again,i=e+le.busStop-le.busAt;this.bell={at:e,stop:i,leaves:i+le.waits[Math.min(this.booth?3:this.missed,le.waits.length)-1]},this.supplyAt=t+3,this.perilAt=t+9,this.bossAt=i+2}finish(t){this.over==="no"&&(this.over=t?"out":"dead",this.chain.n&&this.bank(!1),this.events.push({type:"end",out:t}))}}function un(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}function Od(s,t,e,i=0){const n=s.driver(i);if(!n)return{x:0,z:0};if(s.ride){const h=s.bus,f=(x,v)=>{const g=(x.x-h.x)*h.dir;return g>3&&g<v},u=[...s.zeds,...s.items].filter(x=>f(x,22)&&Math.abs(x.z)<4);let d=u.length?u.reduce((x,v)=>x+v.z,0)/u.length:h.z;for(const x of[6,11,16])for(const v of Gr(h.x+h.dir*x,2.5))Math.abs(v.z)<4.4&&f(v,8+t*14)&&(d=Math.min(d,v.z-v.r-1.9));return{x:0,z:Math.max(-1,Math.min(1,(d-h.z)*.9+Math.sin(e*1.3)*(1-t)*.7))}}let a=0,r=0,o=null;if(s.bus&&s.bus.state==="waiting")o={x:s.bus.x,z:s.bus.z};else if(s.lost[0])o=s.lost[0];else if(s.supply&&t>.3)o=s.supply;else{let h=9;for(const f of s.items){const u=Math.hypot(f.x-n.x,f.z-n.z);u<h&&(h=u,o=f)}}if(o){const h=Math.hypot(o.x-n.x,o.z-n.z)||1;a+=(o.x-n.x)/h*.9,r+=(o.z-n.z)/h*.9}for(const h of s.zeds){const f=n.x-h.x,u=n.z-h.z,d=Math.max(.3,Math.hypot(f,u)-Me[h.kind].r-Me[h.kind].reach*.6),x=(1.2+t*2.6)*(Ie(h.kind)?1.6:n.cls==="fists"&&!Fo[h.kind]?.45:1);if(d<x+1.5){const v=Math.pow(x/d,1.6)*(.35+t*.65);a+=f/(d+.3)*v+u/(d+.3)*v*.45,r+=u/(d+.3)*v-f/(d+.3)*v*.45}}const l=s.peril&&s.peril.t>(1-t)*1.3?bh(s.peril,n.x,n.z,.9):null;l&&(a=a*.3+l.x*(1.2+t*2.4),r=r*.3+l.z*(1.2+t*2.4)),lu(n.x,n.z,h=>{const f=n.x-h.x,u=n.z-h.z,d=Math.hypot(f,u)||1;d<h.r+1.1&&(a+=f/d*.8+u/d*.5,r+=u/d*.8-f/d*.5)}),a+=Math.sin(e*1.3)*(1-t)*.9,r+=Math.cos(e*.9)*(1-t)*.9;const c=Math.hypot(a,r);return c<.18?{x:0,z:0}:{x:a/c,z:r/c}}const hu="route9.trips",Q0="route9.best",ol="route9.camps",J0="route9.day",uu="route9.turn",$2=8,du=typeof BroadcastChannel>"u"?null:new BroadcastChannel("route9");function Gd(s=[]){const t=new Set([...s,...Za(),...Object.values(ri(ol,{}))].map(i=>i?.name)),e=i=>i[Math.floor(Math.random()*i.length)];for(;;){const i=`${e(W0)} ${e(V0)}`;if(!t.has(i))return i}}const Q2=s=>s.road.length>Es?{...s,road:s.road.slice(0,Es),score:s.road.slice(0,Es).reduce((t,e)=>t+e.score,0)}:s,Za=()=>ri(hu,[]).map(Q2).sort((s,t)=>t.score-s.score||s.at-t.at),tp=()=>ri(Q0,{}),ep=s=>[...Za().filter(t=>t.id!==s.id),s].sort((t,e)=>e.score-t.score||t.at-e.at),Bd=s=>ti(hu,ep(s).slice(0,sl));function J2(s,t){const e=ep(s),i=e.indexOf(s)+1;ti(hu,e.slice(0,sl));const n=s.road[s.road.length-1],a=tp(),r=a[n.place],o=n.score>(r?.score??0);o&&(a[n.place]={name:s.name,score:n.score,lead:s.lead,at:s.at,...s.duo?{duo:!0}:{}},ti(Q0,a));const l=np();return ti(J0,{...l,saved:l.saved+s.saved,kills:l.kills+t,trips:l.trips+(s.road.length===1?1:0)}),du?.postMessage({type:"run",id:s.id}),{rank:i<=sl?i:0,record:o&&!!r}}const ip=()=>{const s=new Date;return`${s.getFullYear()}-${s.getMonth()+1}-${s.getDate()}`};function np(){const s=ip(),t=ri(J0,null);return t?.day===s?t:{day:s,saved:0,kills:0,trips:0}}function Oo(){const s=ip(),t=Math.floor(Date.UTC(...s.split("-").map((e,i)=>Number(e)-(i===1?1:0)))/864e5);return{day:s,seed:Math.imul(t,2654435761)>>>0,place:Ji[t%Ji.length],lead:Gi[(t*7+3)%Gi.length]}}const tw=s=>ri(ol,{})[s]??null,ew=(s,t)=>ti(ol,{...ri(ol,{}),[s]:t}),sp=()=>ri(uu,0),iw=()=>ti(uu,sp()+1),nw=(s,t,e,i)=>du?.postMessage({type:"live",score:s,squad:t,name:e,place:i}),sw={meadow:'<path d="M50 12c17 0 28 11 28 25 10 4 14 11 14 19 0 13-10 21-24 21H56v13H44V77H32C18 77 8 69 8 56c0-8 4-15 14-19 0-14 11-25 28-25Z"/>',shore:'<path d="M4 40c12 0 12-10 23-10s12 10 23 10 12-10 23-10 11 10 23 10v13c-12 0-12-10-23-10S61 53 50 53 38 43 27 43 16 53 4 53ZM4 66c12 0 12-10 23-10s12 10 23 10 12-10 23-10 11 10 23 10v13c-12 0-12-10-23-10S61 79 50 79 38 69 27 69 16 79 4 79Z"/>',snow:'<path d="M37 14 70 84H4ZM69 38l27 46H79L60 52Z"/>'},Ws=s=>`<svg viewBox="0 0 100 100" aria-label="${Li(s).place}">${sw[s]}</svg>`,fu=s=>`${s.name}${s.duo?"<sup>2</sup>":""}`,Ga=(s,t="")=>`<span class="badge"><i>${tt("Hello, I am")}</i><b>${fu(s)}</b><small>${t||ai(s.score??0)}</small></span>`;function ap(s,t=[]){return`<ol class="way">${s.map((e,i)=>`<li class="${e.out?"out":"fell"}${i===s.length-1?" last":""}">${Ws(e.place)}<b>${ai(e.score)}</b><small>${Li(e.place).place}</small></li>`).join("")}${t.map((e,i)=>`<li class="next${i?" later":""}">${Ws(e)}<b>${tt(s.length+i===Es-1?"Last stop":"Next")}</b><small>${Li(e).place}</small></li>`).join("")}</ol>`}function rp(s,t,e,i=""){if(!s.length)return`<p>${tt("The road is empty. Be the first.")}</p>`;const n=s.findIndex(r=>r.id===i),a=s.slice(0,e).map((r,o)=>({r,i:o}));return n>=e&&a.splice(-1,1,{r:s[n],i:n}),`<ol>${a.map(({r,i:o})=>`<li class="${r.id===i?"mine":""}"><span>${o+1}</span><img alt="" src="${t(r.lead)}"><b>${fu(r)}</b><i class="far">${r.road.map(l=>`<i class="${l.out?"":"fell"}">${Ws(l.place)}</i>`).join("")}</i><em>${ai(r.score)}</em></li>`).join("")}</ol>`}function aw(s){let t="";const e=n=>`<img alt="" src="${br(n)}">`,i=()=>{const n=Za().slice(0,$2),a=tp(),r=np();s.innerHTML=`<h1>Route 9</h1>
      <ol class="rows">${n.map((o,l)=>`<li class="${o.id===t?"new":""}"><span>${l+1}</span>${e(o.lead)}${Ga(o)}<em>${o.road.slice(-6).map(c=>`<i class="${c.out?"":"fell"}">${Ws(c.place)}</i>`).join("")}</em><b>${ai(o.score)}</b></li>`).join("")||`<li class="empty">${tt("The road is empty. Be the first.")}</li>`}</ol>
      <aside><h2>${tt("Best at each stop")}</h2>${Ji.map(o=>{const l=a[o];return`<div class="stop">${Ws(o)}<p>${Li(o).place}<b>${l?ai(l.score):tt("Open")}</b></p>${l?e(l.lead)+`<small>${fu(l)}</small>`:""}</div>`}).join("")}
        <p class="day">${tt("{n} on the bus today",{n:`<b>${ai(r.saved)}</b>`})}<br>${tt("{n} put down",{n:`<b>${ai(r.kills)}</b>`})}</p></aside>
      <p class="live"><span id="now">${tt("Waiting for the next driver")}</span><span><b>Sint</b>.fyi</span></p>`};s.hidden=!1,document.getElementById("sign").hidden=!0,document.getElementById("pause").hidden=!0,document.title=tt("Route 9 board"),i(),addEventListener("storage",n=>{if(n.key===il){const a=ri(il,"");a in Lr&&I0(a,!1)}n.key!==uu&&i()}),du?.addEventListener("message",n=>{n.data.type==="run"&&(t=n.data.id,i()),n.data.type==="live"&&(document.getElementById("now").innerHTML=`${Ws(n.data.place)}${Ga(n.data,Li(n.data.place).place)}${n.data.squad.map(e).join("")}<b>${ai(n.data.score)}</b>`)})}const nc=new jt,rw=new Ye,ow=new ci,lw=new k,Hd=new k(1,1,1);function Kd(s,t,e,i,n,a){const r=Math.max(s,t,e,i,n)<.2?1+Math.ceil(a):3,o=new Vn(2,2,2,r,r,r),l=o.getAttribute("position"),c=1+.13*a;for(let h=0;h<l.count;h++){const f=l.getX(h),u=l.getY(h),d=l.getZ(h),x=f*f,v=u*u,g=d*d,p=f+(f*Math.sqrt(1-v/2-g/2+v*g/3)-f)*a,w=u+(u*Math.sqrt(1-g/2-x/2+g*x/3)-u)*a,m=d+(d*Math.sqrt(1-x/2-v/2+x*v/3)-d)*a,b=(w+1)/2;l.setXYZ(h,p*(s+(e-s)*b)/2*c,w*n/2*(1+.06*a),m*(t+(i-t)*b)/2*c)}return o}class na{constructor(t=1,e=0){this.soft=e,this.r=Xn(t)}pos=[];nor=[];col=[];glo=[];bon=[];base=null;r;rnd(t=0,e=1){return t+this.r()*(e-t)}add(t,e,i,n,a,r={},o=!1){const l=t.index?t.toNonIndexed():t,c=l.getAttribute("position");if(r.jit){const d=new Map;for(let x=0;x<c.count;x++){const v=`${c.getX(x).toFixed(3)},${c.getY(x).toFixed(3)},${c.getZ(x).toFixed(3)}`;let g=d.get(v);g||(g=[this.rnd(-r.jit,r.jit),this.rnd(-r.jit,r.jit),this.rnd(-r.jit,r.jit)],d.set(v,g)),c.setXYZ(x,c.getX(x)+g[0],c.getY(x)+g[1],c.getZ(x)+g[2])}}nc.compose(lw.set(i,n,a),rw.setFromEuler(ow.set(r.rx??0,r.ry??0,r.rz??0)),Hd.set(r.sx??1,r.sy??1,r.sz??1)),this.base&&nc.premultiply(this.base),l.applyMatrix4(nc),l.computeVertexNormals();const h=l.getAttribute("normal"),f=new Wt(e);if(o){const d=new Map,x=Float32Array.from(h.array);for(let v=0;v<c.count;v++){const g=`${Math.round(c.getX(v)*2e3)},${Math.round(c.getY(v)*2e3)},${Math.round(c.getZ(v)*2e3)}`,p=d.get(g);p?p.push(v):d.set(g,[v])}for(const v of d.values())for(const g of v){let p=0,w=0,m=0;const b=x[g*3],A=x[g*3+1],y=x[g*3+2];for(const _ of v){const R=x[_*3],L=x[_*3+1],N=x[_*3+2];R*b+L*A+N*y>.3&&(p+=R,w+=L,m+=N)}const M=Math.hypot(p,w,m)||1;h.setXYZ(g,p/M,w/M,m/M)}}const u=this.rnd(.9,1.08);for(let d=0;d<c.count;d++)this.pos.push(c.getX(d),c.getY(d),c.getZ(d)),this.nor.push(h.getX(d),h.getY(d),h.getZ(d)),this.col.push(f.r*u,f.g*u,f.b*u),this.glo.push(r.glow??0),this.bon.push(r.bone??0);return Hd.set(1,1,1),this}box(t,e,i,n,a,r,o,l){return this.soft?this.add(Kd(t,i,t,i,e,this.soft),n,a,r,o,l,!0):this.add(new Vn(t,e,i),n,a,r,o,l)}wedge(t,e,i,n,a,r,o,l,c,h){if(this.soft)return this.add(Kd(t,e,i,n,a,this.soft),r,o,l,c,h,!0);const f=new Vn(1,a,1),u=f.getAttribute("position");for(let d=0;d<u.count;d++){const x=u.getY(d)>0;u.setX(d,u.getX(d)*(x?i:t)),u.setZ(d,u.getZ(d)*(x?n:e))}return this.add(f,r,o,l,c,h)}cyl(t,e,i,n,a,r,o,l,c=6){return this.add(new gl(t,e,i,c>5?c+4:c),n,a,r,o,l,!0)}ball(t,e,i,n,a,r,o=0){return this.add(new Or(t,t>.24?o+2:o+1),e,i,n,a,r,!0)}nine(t,e,i,n,a,r={}){const o=t/4.6,l=this.base,c=new jt().compose(new k(i,n,a),new Ye().setFromEuler(new ci(r.rx??0,r.ry??0,r.rz??0)),new k(1,1,1));this.base=l?l.clone().multiply(c):c;const h={glow:r.glow??0};return this.box(o*3,o,.04,e,0,o*2,0,h).box(o,o,.04,e,-o,o,0,h).box(o*3,o,.04,e,0,0,0,h),this.box(o,o*4,.04,e,o,-o*.5,.005,h).box(o*2,o,.04,e,-o*.5,-o*2,0,h),this.base=l,this}geometry(t=!1){const e=new Ge;if(e.setAttribute("position",new ue(this.pos,3)),e.setAttribute("normal",new ue(this.nor,3)),e.setAttribute("color",new ue(this.col,3)),e.setAttribute("glow",new ue(this.glo,1)),t){const i=new Uint16Array(this.bon.length*4),n=new Float32Array(this.bon.length*4);this.bon.forEach((a,r)=>{i[r*4]=a,n[r*4]=1}),e.setAttribute("skinIndex",new pl(i,4)),e.setAttribute("skinWeight",new ue(n,4))}return e}}const{sin:Sn,cos:rn,min:On,max:ns,hypot:is,atan2:Aa,acos:Wd,sqrt:sc,exp:Ms,abs:Vd,PI:Ks}=Math,ss=(s,t=0,e=1)=>ns(t,On(e,s)),on=s=>{const t=ss(s);return t*t*(3-2*t)},_n=(s,t,e)=>s+(t-s)*e,La=s=>s-Math.round(s/(2*Ks))*2*Ks,pr=s=>s-Math.floor(s),cw=.21,hw=.4,Xd={walk:.02,run:.07},jd=.5,uw=new k,dw=new k,ac=new k,Mo=new Ye,yh=new Ye,Sh=new k(0,1,0),fw=new k(1,0,0),Cr=new ci(0,0,0,"ZYX"),ln={a:0,b:0,k:0};class pw{constructor(t,e){this.pair=t,this.walk=e}s=0;turn=0;way={x:0,z:0};pull={x:0,z:0};landed=[];feet=[this.foot(),this.foot()];phase=Math.random();duty=.62;vx=0;vz=0;x=0;z=0;yaw=0;size=1;long=1;fore=1;back=!1;walking=!1;lost=!0;low=0;hipsAt=new k;hipsBy=new Ye;aims=[new k,new k];foot(){return{down:!0,x:0,z:0,yaw:0,high:0,tip:0,u:0,from:0,gone:0,high0:0,tip0:0,shin:0}}forget(){this.lost=!0,this.landed.length=0}home(t,e=0){const i=this.pair.legs[t],n=(i.hip.x+i.thigh.x+i.shin.x+i.mid.x)*(1-e),a=this.pair.hips.z+i.hip.z+i.thigh.z+i.shin.z+i.mid.z,r=this.yaw+this.turn,o=this.size;return[this.x+(n*rn(r)+a*Sn(r))*o,this.z+(a*rn(r)-n*Sn(r))*o]}step(t,e,i){const n=e.position.x-this.x,a=e.position.z-this.z,r=is(n,a),o=this.pair.tall;if(this.x=e.position.x,this.z=e.position.z,this.yaw=e.rotation.y,this.size=e.scale.x,this.landed.length=0,this.lost||r>1.5){this.lost=this.walking=this.back=!1,this.vx=this.vz=this.turn=this.low=this.way.x=this.way.z=this.pull.x=this.pull.z=this.s=0;for(const R of[0,1]){const[L,N]=this.home(R);Object.assign(this.feet[R],this.foot(),{x:L,z:N,yaw:this.yaw})}return}if(i)for(const R of this.feet)R.x+=n,R.z+=a;if(t<=0)return;const l=1-Ms(-t*18),c=this.vx,h=this.vz,f=i?0:r/this.size;this.vx+=((i?0:n/t)-this.vx)*l,this.vz+=((i?0:a/t)-this.vz)*l;const u=is(this.vx,this.vz)/this.size,d=u>.05?La(Aa(this.vx,this.vz)-this.yaw):0,x=on((u-.15)/.8),v=1-Ms(-t*10);this.way.x+=(Sn(d)*x-this.way.x)*v,this.way.z+=(rn(d)*x-this.way.z)*v;const g=rn(this.yaw),p=Sn(this.yaw),w=(this.vx-c)/t,m=(this.vz-h)/t;this.pull.x+=(w*g-m*p-this.pull.x)*v,this.pull.z+=(m*g+w*p-this.pull.z)*v,u>.3&&(this.back=Vd(d)>(this.back?1.7:2));const b=u>.3?ss(La(this.back?d-Ks:d),-.95,.95)*x:0;this.turn+=(b-this.turn)*(1-Ms(-t*11)),this.fore+=(ss(rn(d-this.turn)*1.6,-1,1)-this.fore)*v;const A=this.walk,y=this.long=A.stride?On(A.stride,o*3)*(.42+.58*u/A.pace):o*(.95+1.37*u/sc(9.8*o));this.duty+=(ss(o*.94/y,.22,.62)-this.duty)*(1-Ms(-t*9));const M=this.duty,_=this.walking;if(this.walking=u>(_?.2:.35),this.walking&&!_){const[R,L]=this.feet,N=B=>(B.x-this.x)*this.vx+(B.z-this.z)*this.vz,U=R.down?L.down&&N(R)<N(L)?0:1:0,P=this.feet[U];this.duty=ns(M,.6),this.phase=pr((P.down?this.duty:_n(this.duty,1,P.u))-U*.5),P.down||(P.from=this.duty)}this.walking&&(this.phase=pr(this.phase+f/y)),this.s=rn(2*Ks*(this.phase+.25-this.duty/2))*this.fore*x;for(const R of[0,1]){const L=this.feet[R],N=pr(this.phase+R*.5);if(this.walking)L.down?N>=this.duty&&this.leave(R,N):L.u=ns(L.u,N<L.from-.02?1:(N-L.from)/(1-L.from));else if(!L.down)L.u+=t/.2;else if(this.feet[1-R].down){const U=this.off(R);U>1&&U>=this.off(R?0:1)&&this.leave(R,this.duty)}L.down?this.rest(L,N,x,t):this.swing(R,L,x,u,t)}}off(t){const e=this.feet[t],[i,n]=this.home(t);return ns(is(e.x-i,e.z-n)/this.size/this.pair.tall/.15,Vd(La(this.yaw+this.turn-e.yaw))/.6)}leave(t,e){const i=this.feet[t];i.down=!1,i.u=i.gone=0,i.from=On(e,.97),i.high0=i.high,i.tip0=i.tip}touch(t){return _n(-.22,_n(.3,.14,this.air()),(this.fore+1)/2)*t}air(){return on((.56-this.duty)/.14)}rest(t,e,i,n){const a=this.walking?e/this.duty:.4,r=_n(.12,-.6,(this.fore+1)/2)*i,o=this.touch(i)*(1-on(a/.22))+r*on((a-.5)/.5);t.tip+=(On(o,jd-t.shin)-t.tip)*(1-Ms(-n*28)),t.high=0}swing(t,e,i,n,a){const r=e.u=On(1,e.u),o=on(r)-hw*i*(1-e.from)*(r*r-r*r*r),l=o>=.999?1:(o-e.gone)/(1-e.gone),c=this.walk;e.gone=o;const[h,f]=this.goal(t,r),u=(h-e.x)*l,d=(f-e.z)*l,x=On(1,(2.8*n+2.5)*this.size*a/ns(1e-6,is(u,d)));e.x+=u*x,e.z+=d*x,e.yaw+=La(this.yaw+this.turn-e.yaw)*On(1,l*1.5),e.high=e.high0*(1-on(r*1.4))+(this.walking?c.lift*(.35+.65*i):.07*this.pair.tall)*Sn(Ks*r**_n(.85,.76,i));const v=_n(e.tip0,this.touch(i),on(r*1.25))-.3*i*Sn(Ks*On(1,r*1.5)),g=ss(v,-.85-e.shin,jd-e.shin);e.tip+=(_n(g,this.touch(i),on((r-.75)/.25))-e.tip)*(1-Ms(-a*30)),r>=1&&(e.down=!0,e.high=0,this.landed.push({x:e.x,z:e.z,face:e.yaw}))}goal(t,e){const i=is(this.vx,this.vz),n=on(i/this.size/3),[a,r]=this.home(t,this.walking?n*.3:0);if(!this.walking||i<.05)return[a,r];const o=(1-e)*(1-this.feet[t].from)*this.long*this.size+this.duty*this.long*this.size*(.5-cw*n);return[a+this.vx/i*o,r+this.vz/i*o]}lies(t,e){return e.setFromAxisAngle(Sh,t.yaw-this.yaw).multiply(yh.setFromAxisAngle(fw,-t.tip))}ankle(t,e){const i=this.feet[t],n=this.pair.legs[t],a=i.tip>0?n.heel:n.toe,r=rn(this.yaw),o=Sn(this.yaw),l=(i.x-this.x)/this.size,c=(i.z-this.z)/this.size;return e.copy(a).sub(n.mid).applyQuaternion(Mo.setFromAxisAngle(Sh,i.yaw-this.yaw)),e.x+=l*r-c*o,e.y=i.high,e.z+=c*r+l*o,e.sub(uw.copy(a).applyQuaternion(this.lies(i,Mo)))}solve(t,e,i){const n=this.pair.legs[t],a=n.thigh,r=n.shin,o=dw.copy(e).sub(this.hipsAt).applyQuaternion(Mo.copy(this.hipsBy).invert()).sub(n.hip),l=a.length()+r.length(),c=o.length(),h=l*.9,f=l*.085;i&&c>h&&o.multiplyScalar(_n(1,(h+f*(1-Ms((h-c)/f)))/c,i));const u=a.y*r.y+a.z*r.z,d=a.z*r.y-a.y*r.z,x=(o.lengthSq()-a.lengthSq()-r.lengthSq())/2-a.x*r.x,v=ss(Aa(d,u)+Wd(ss(x/is(u,d),-1,1)),0,2.6),g=a.y+r.y*rn(v)-r.z*Sn(v),p=a.z+r.y*Sn(v)+r.z*rn(v),w=a.x+r.x;o.multiplyScalar(is(w,g,p)/ns(1e-4,o.length()));const m=Aa(g,p)+Wd(ss(o.z/is(g,p),-1,1)),b=g*rn(m)-p*Sn(m);ln.a=La(m),ln.b=La(Aa(o.y,o.x)-Aa(b,w)),ln.k=v}stand(t,e,i){const{pair:n,walk:a}=this,r=is(this.vx,this.vz)/this.size,o=on((r-.15)/.8),l=this.duty,c=rn(4*Ks*(this.phase-l/2)),h=a.bounce*o*_n(c*.35,.2-c*.5,this.air());this.hipsBy.copy(e.quaternion),this.hipsAt.set(e.position.x,n.hips.y+h-o*_n(Xd.walk,Xd.run,this.air())*n.tall,e.position.z);let f=0;const u=d=>d.thigh.length()+d.shin.length();for(const d of[0,1]){const x=this.feet[d],v=n.legs[d],g=this.ankle(d,this.aims[d]),p=ac.copy(v.hip).applyQuaternion(this.hipsBy).add(this.hipsAt),w=u(v)*_n(.9995,.98,o);for(let b=0;b<4&&x.down&&this.walking&&pr(this.phase+d*.5)>this.duty*.35&&x.tip>-.95;b++){const A=p.distanceTo(g)-w,y=x.tip;if(A<=.001)break;if(x.tip-=ss(A/.15,.02,.12),p.distanceTo(this.ankle(d,g))>A+w){x.tip=y,this.ankle(d,g);break}}x.down||(g.y=On(g.y,p.y-sc(ns(0,(.58*u(v))**2-(p.x-g.x)**2-(p.z-g.z)**2))));const m=g.y+sc(ns(0,w*w-(p.x-g.x)**2-(p.z-g.z)**2));f=ns(f,(p.y-m)*(x.down?1:on((x.u-.5)/.5)))}this.low+=(On(n.tall*.2,f)-this.low)*(1-Ms(-t*(f>this.low?32:12))),this.hipsAt.y-=this.low;for(const d of[0,1]){const x=this.feet[d],v=n.legs[d],g=this.aims[d],p=ac.copy(v.hip).applyQuaternion(this.hipsBy).add(this.hipsAt).distanceTo(g)-u(v);this.solve(d,g,x.down?0:o*(1-on((x.u-.8)/.2)));const w=d?9:7;i[w].quaternion.setFromEuler(Cr.set(ln.a,0,ln.b)),i[w+1].rotation.set(ln.k,0,0);const m=ac.set(0,-1,0).applyEuler(Cr.set(ln.a+ln.k,0,ln.b)).applyQuaternion(this.hipsBy),b=x.yaw-this.yaw;x.shin=Aa(-(m.x*Sn(b)+m.z*rn(b)),-m.y),i[d?12:11].quaternion.setFromEuler(Cr.set(ln.a+ln.k,0,ln.b)).premultiply(this.hipsBy).invert().multiply(this.lies(x,Mo));const A=pr(this.phase+d*.5);x.down&&this.walking&&p>n.tall*(A<this.duty/2?.14:.04)&&this.leave(d,A)}e.position.y=this.hipsAt.y}}function mw(s,t,e,i,n){return s.setFromEuler(Cr.set(t,0,-e)).multiply(yh.setFromAxisAngle(Sh,i)).multiply(yh.setFromEuler(Cr.set(0,0,n)))}const gw=""+new URL("core-full-Rv5G8dlu.bin",import.meta.url).href,xw=""+new URL("core-light-SV9n1T8w.bin",import.meta.url).href,Mw=""+new URL("meadow-full-CoU6zsNb.bin",import.meta.url).href,vw=""+new URL("meadow-light-6Uz7lU2V.bin",import.meta.url).href,ww=""+new URL("shore-full-C5uapu00.bin",import.meta.url).href,bw=""+new URL("shore-light-BFwePas9.bin",import.meta.url).href,yw=""+new URL("snow-full-CiElBYeL.bin",import.meta.url).href,Sw=""+new URL("snow-light-Cp1U6sT3.bin",import.meta.url).href,_w={dot:{lo:[-.8536,1e-4,-.277],hi:[.8523,1.92,.277],j:[[0,.8448,0],[0,1.0176,0],[0,1.488,.0384],[.24,1.3536,0],[.48,1.344,0],[.6874,1.344,0],[-.24,1.3536,0],[-.48,1.344,0],[-.6874,1.344,0],[.1632,.8448,0],[.192,.4896,0],[.2112,.144,0],[-.1632,.8448,0],[-.192,.4896,0],[-.2112,.144,0]]},bull:{lo:[-1.0386,0,-.3414],hi:[1.0379,2.1119,.3414],j:[[0,.748,0],[0,.946,0],[0,1.65,.044],[.385,1.485,-.121],[.682,1.32,-.132],[.8844,1.0714,-.0264],[-.385,1.485,-.121],[-.682,1.32,-.132],[-.8844,1.0714,-.0264],[.22,.726,-.022],[.231,.396,-.022],[.253,.132,0],[-.22,.726,-.022],[-.231,.396,-.022],[-.253,.132,0]]},spike:{lo:[-.9576,0,-.2301],hi:[.9576,2.25,.2301],j:[[0,1.1475,0],[0,1.3275,0],[0,1.8113,.0225],[.2137,1.6852,-.045],[.477,1.6807,-.0338],[.738,1.6807,-.0225],[-.2137,1.6852,-.045],[-.477,1.6807,-.0338],[-.738,1.6807,-.0225],[.1012,1.125,0],[.1462,.6188,0],[.2025,.1575,0],[-.1012,1.125,0],[-.1462,.6188,0],[-.2025,.1575,0]]},vesper:{lo:[-.9118,0,-.3498],hi:[.9118,2.0797,.3498],j:[[0,1.1232,0],[0,1.2688,0],[0,1.7472,.0416],[.2184,1.5912,0],[.468,1.585,0],[.7176,1.585,0],[-.2184,1.5912,0],[-.468,1.585,0],[-.7176,1.585,0],[.1352,1.1024,0],[.1768,.6032,0],[.208,.1664,0],[-.1352,1.1024,0],[-.1768,.6032,0],[-.208,.1664,0]]},doc:{lo:[-.8188,-5e-4,-.5006],hi:[.8178,2,.5006],j:[[0,.68,.16],[0,.84,.14],[0,1.4,.18],[.33,1.31,.12],[.57,1.184,.09],[.704,1.07,.12],[-.33,1.31,.12],[-.57,1.184,.09],[-.704,1.07,.12],[.19,.66,.18],[.2,.38,.18],[.23,.14,.18],[-.19,.66,.18],[-.2,.38,.18],[-.23,.14,.18]]},nana:{lo:[-.8131,0,-.2925],hi:[.8153,1.6331,.2926],j:[[0,.6192,0],[0,.774,0],[0,1.1266,.0516],[.2322,1.063,0],[.43,1.0526,-.0086],[.6502,1.0182,-.0172],[-.2322,1.063,0],[-.43,1.0526,-.0086],[-.6502,1.0182,-.0172],[.1462,.4644,0],[.1496,.258,0],[.1548,.1032,0],[-.1462,.4644,0],[-.1496,.258,0],[-.1548,.1032,0]]},ash:{lo:[-.8618,0,-.3299],hi:[.8606,1.95,.3299],j:[[0,.897,0],[0,1.0725,0],[0,1.56,.039],[.234,1.4235,-.0683],[.5207,1.2051,-.0253],[.702,1.092,.0585],[-.234,1.4235,-.0683],[-.5207,1.2051,-.0253],[-.702,1.092,.0585],[.1658,.819,0],[.1852,.4582,0],[.2145,.117,0],[-.1658,.819,0],[-.1852,.4582,0],[-.2145,.117,0]]},rook:{lo:[-.8799,0,-.2178],hi:[.8847,1.98,.2178],j:[[0,1.089,0],[0,1.2474,0],[0,1.6731,0],[.1881,1.5602,-.0198],[.4673,1.5543,-.0257],[.7326,1.5503,-.0198],[-.1881,1.5602,-.0198],[-.4673,1.5543,-.0257],[-.7326,1.5503,-.0198],[.103,1.0098,0],[.1287,.5227,0],[.1485,.1188,0],[-.103,1.0098,0],[-.1287,.5227,0],[-.1485,.1188,0]]},volt:{lo:[-.8834,0,-.2817],hi:[.8813,1.95,.2817],j:[[0,.897,.0195],[0,1.092,.0195],[0,1.5405,.0585],[.195,1.3942,.0292],[.4602,1.3884,.0351],[.7117,1.3747,.0351],[-.195,1.3942,.0292],[-.4602,1.3884,.0351],[-.7117,1.3747,.0351],[.1268,.858,.039],[.1462,.5655,.039],[.2047,.1268,.0195],[-.1268,.858,.039],[-.1462,.5655,.039],[-.2047,.1268,.0195]]},azul:{lo:[-.9914,0,-.2744],hi:[.9832,1.9717,.2744],j:[[0,.9776,0],[0,1.1856,0],[0,1.6848,.0416],[.2704,1.5558,-.0208],[.52,1.535,-.027],[.7384,1.481,0],[-.2704,1.5558,-.0208],[-.52,1.535,-.027],[-.7384,1.481,0],[.1456,.936,0],[.1872,.5408,0],[.2288,.1248,0],[-.1456,.936,0],[-.1872,.5408,0],[-.2288,.1248,0]]},walker1:{lo:[-.9664,-3e-4,-.1976],hi:[.9627,1.9185,.1979],j:[[0,.897,-.0097],[0,1.0725,-.0195],[0,1.56,.0195],[.2243,1.4469,-.0488],[.5168,1.4469,-.0585],[.8092,1.4001,-.0292],[-.2243,1.4469,-.0488],[-.5168,1.4469,-.0585],[-.8092,1.4001,-.0292],[.117,.8775,-.0195],[.1852,.4875,-.0195],[.2437,.1365,-.039],[-.117,.8775,-.0195],[-.1852,.4875,-.0195],[-.2437,.1365,-.039]]},walker2:{lo:[-.8634,-2e-4,-.1647],hi:[.8666,1.9,.1686],j:[[0,.912,0],[0,1.083,0],[0,1.52,.019],[.171,1.425,-.038],[.4275,1.4212,-.038],[.684,1.4155,-.038],[-.171,1.425,-.038],[-.4275,1.4212,-.038],[-.684,1.4155,-.038],[.1045,.893,0],[.1805,.5035,-.019],[.1995,.133,-.076],[-.1045,.893,0],[-.1805,.5035,-.019],[-.1995,.133,-.076]]},walker3:{lo:[-1.0036,5e-4,-.2826],hi:[1.0051,1.8165,.2817],j:[[0,.74,-.04],[0,.92,-.04],[0,1.51,0],[.3,1.38,-.09],[.57,1.386,-.1],[.83,1.336,-.08],[-.3,1.38,-.09],[-.57,1.386,-.1],[-.83,1.336,-.08],[.16,.7,-.06],[.22,.4,-.06],[.22,.12,-.1],[-.16,.7,-.06],[-.22,.4,-.06],[-.22,.12,-.1]]},runner:{lo:[-.9666,7e-4,-.1438],hi:[.9673,1.8831,.1441],j:[[0,.9945,-.0195],[0,1.17,-.0292],[0,1.6477,0],[.156,1.5542,-.0877],[.4778,1.5542,-.0975],[.7956,1.5308,-.0683],[-.156,1.5542,-.0877],[-.4778,1.5542,-.0975],[-.7956,1.5308,-.0683],[.0975,.975,-.0195],[.1072,.5363,-.039],[.117,.117,-.0877],[-.0975,.975,-.0195],[-.1072,.5363,-.039],[-.117,.117,-.0877]]},bloat:{lo:[-1.2591,-9e-4,-.5093],hi:[1.2593,2.0418,.5093],j:[[0,.7395,-.0765],[0,.9435,-.102],[0,1.6957,.0765],[.4717,1.6703,-.1785],[.7267,1.6192,-.2295],[1.0328,1.5147,-.1147],[-.4717,1.6703,-.1785],[-.7267,1.6192,-.2295],[-1.0328,1.5147,-.1147],[.2677,.6885,-.102],[.306,.3952,-.1147],[.3187,.1785,-.1275],[-.2677,.6885,-.102],[-.306,.3952,-.1147],[-.3187,.1785,-.1275]]},stilt:{lo:[-2.5091,0,-.2768],hi:[2.513,3.4261,.2768],j:[[0,1.898,-.0182],[0,2.19,-.0365],[0,2.993,.0365],[.292,2.8105,-.1095],[1.168,2.8287,-.146],[2.0166,2.7923,-.073],[-.292,2.8105,-.1095],[-1.168,2.8287,-.146],[-2.0166,2.7923,-.073],[.1825,1.8615,-.0182],[.219,1.0038,-.0365],[.2372,.219,-.1095],[-.1825,1.8615,-.0182],[-.219,1.0038,-.0365],[-.2372,.219,-.1095]]},surfer:{lo:[-1.0267,2e-4,-.1945],hi:[1.0273,1.8696,.195],j:[[0,.9225,-.0102],[0,1.107,-.0205],[0,1.5375,0],[.1947,1.4452,-.041],[.4838,1.435,-.0533],[.7626,1.4083,-.041],[-.1947,1.4452,-.041],[-.4838,1.435,-.0533],[-.7626,1.4083,-.041],[.1066,.861,-.0205],[.1353,.5043,-.041],[.205,.123,-.082],[-.1066,.861,-.0205],[-.1353,.5043,-.041],[-.205,.123,-.082]]},diver:{lo:[-1.1246,0,-.3314],hi:[1.1245,2.2688,.3314],j:[[0,.966,0],[0,1.196,0],[0,1.748,.046],[.3105,1.587,-.046],[.6509,1.4168,-.0299],[.9154,1.2673,.046],[-.3105,1.587,-.046],[-.6509,1.4168,-.0299],[-.9154,1.2673,.046],[.184,.851,0],[.23,.5405,0],[.2875,.207,-.023],[-.184,.851,0],[-.23,.5405,0],[-.2875,.207,-.023]]},skier:{lo:[-.8827,.0012,-.1892],hi:[.8844,1.9488,.1886],j:[[0,1.014,-.0195],[0,1.209,-.0292],[0,1.56,0],[.1794,1.5112,-.0507],[.4602,1.4703,-.0507],[.6903,1.4508,-.039],[-.1794,1.5112,-.0507],[-.4602,1.4703,-.0507],[-.6903,1.4508,-.039],[.0916,.9165,0],[.1423,.5148,-.0097],[.195,.1365,-.0585],[-.0916,.9165,0],[-.1423,.5148,-.0097],[-.195,.1365,-.0585]]},climber:{lo:[-1.3084,-5e-4,-.4716],hi:[1.3119,2.4524,.4723],j:[[0,1.113,0],[0,1.325,0],[0,2.067,.0795],[.3842,1.953,-.1192],[.795,1.643,-.0344],[1.06,1.4045,.106],[-.3842,1.953,-.1192],[-.795,1.643,-.0344],[-1.06,1.4045,.106],[.2385,.954,0],[.265,.53,0],[.318,.1855,0],[-.2385,.954,0],[-.265,.53,0],[-.318,.1855,0]]},heap:{lo:[-2.05,0,-1.7897],hi:[2.05,3.3966,1.7897]},snowball:{lo:[-1.9996,-1.8875,-1.8667],hi:[2.05,2.0531,1.8679]},hull:{lo:[-2.0972,0,-1.6769],hi:[2.1,3.7945,1.6683]},sedan:{lo:[-2.2977,-.0062,-.9608],hi:[2.2937,1.3836,.965]},pickup:{lo:[-2.3487,0,-1.1279],hi:[2.3476,1.9269,1.1269]},rv:{lo:[-2.938,-.0042,-1.3065],hi:[2.9416,2.7989,1.3051]},bus:{lo:[-4.7,-1e-4,-1.6857],hi:[4.7,3.6167,1.6857]},tanker:{lo:[-1.4127,.0042,-2.9438],hi:[1.4113,3.6179,2.933]},pumps:{lo:[-2.2996,2e-4,-.7026],hi:[2.2986,2.5301,.7031]},oak:{lo:[-2.2861,.001,-1.5841],hi:[2.2505,4.0233,1.5832]},cypress:{lo:[-.9532,3e-4,-.9684],hi:[.9584,5.1991,.9603]},rocks:{lo:[-1.0072,.0043,-1.0999],hi:[1.0088,1.3316,1.0963]},ruin:{lo:[-2.9937,0,-1.868],hi:[2.9501,2.5156,1.8013]},fence:{lo:[-1.901,.003,-.1247],hi:[1.9014,1.339,.1236]},barrel:{lo:[-.3563,-4e-4,-.3631],hi:[.3612,1.0507,.3601]},tires:{lo:[-.7268,.0056,-.4579],hi:[.7204,1.1774,.4527]},crate:{lo:[-.614,.0043,-.53],hi:[.6088,1.2966,.5282]},billboard:{lo:[-2.6971,-.0031,-.6415],hi:[2.7049,5.2314,.6222]},bones:{lo:[-1.0943,-3e-4,-.7093],hi:[1.1012,.762,.7069]},bush:{lo:[-.6126,7e-4,-.6207],hi:[.621,.7818,.6163]},cone:{lo:[-.2563,6e-4,-.2563],hi:[.2565,.7208,.2553]},tent:{lo:[-1.3483,-.0035,-1.6573],hi:[1.3459,1.8537,1.6394]},medkit:{lo:[-.3096,-.2474,-.2002],hi:[.3092,.3076,.1995]},palm:{lo:[-1.4352,-7e-4,-1.6204],hi:[2.2157,5.4957,1.6143]},boat:{lo:[-2.5958,-.0027,-1.1002],hi:[2.5927,4.3067,1.0953]},shack:{lo:[-2.9842,0,-2],hi:[2.9784,2.9009,1.9948]},boards:{lo:[-1.351,6e-4,-.4668],hi:[1.3504,2.4483,.4657]},driftwood:{lo:[-1.4976,9e-4,-.4293],hi:[1.4955,.8194,.4301]},tower:{lo:[-1.2698,.0028,-1.173],hi:[1.2763,3.4548,3.525]},parasol:{lo:[-1.3508,.004,-1.2277],hi:[1.3497,2.6628,1.225]},snowrock:{lo:[-1.1977,-.0011,-.9244],hi:[1.1987,1.6723,.923]},sled:{lo:[-1.2965,.0078,-.5304],hi:[1.3042,1.3159,.5304]},pine:{lo:[-1.5522,-1e-4,-1.5146],hi:[1.3888,5.3118,1.4269]},cabin:{lo:[-3.0345,-4e-4,-2.1],hi:[3.0345,2.6809,2.1]},plow:{lo:[-2.8,0,-1.2457],hi:[2.7888,2.1848,1.2471]},logs:{lo:[-1.4417,-.0032,-.8553],hi:[1.4373,1.6536,1.5464]},snowman:{lo:[-.763,-2e-4,-.5788],hi:[.763,1.898,.5835]},pistol:{lo:[-.0435,-.1315,-.0828],hi:[.0431,.175,.3563]},smg:{lo:[-.0618,-.1709,-.1251],hi:[.0617,.269,.5338]},rifle:{lo:[-.0954,-.224,-.4491],hi:[.094,.2806,1.0502]},shotgun:{lo:[-.0665,-.1519,-.3053],hi:[.0648,.2111,.7918]},launcher:{lo:[-.097,-.1323,-.1539],hi:[.0963,.2601,.6649]},flamer:{lo:[-.0907,-.1257,-.1793],hi:[.0915,.4424,.8597]},crossbow:{lo:[-.4114,-.0829,-.3149],hi:[.4117,.1827,.7352]},coil:{lo:[-.1047,-.1871,-.2719],hi:[.1039,.3492,.5792]},aria:{lo:[-.8513,2e-4,-.2077],hi:[.8492,1.9087,.185],j:[[0,.9901,.0145],[0,1.1494,.0065],[0,1.5751,-.029],[.1701,1.4762,-.0369],[.4279,1.4479,-.041],[.6768,1.4459,-.0273],[-.1701,1.4762,-.0369],[-.4279,1.4479,-.041],[-.6768,1.4459,-.0273],[.1023,.9115,-.0024],[.0929,.576,-.0098],[.1063,.1304,-.0292],[-.1023,.9115,-.0024],[-.0929,.576,-.0098],[-.1063,.1304,-.0292]]}},Ew={core:{zip:[4,832703],mesh:{dot:[1576,4590,0],bull:[1378,4620,42276],spike:[1411,4620,80454],vesper:[1609,4530,119325],doc:[1567,4698,162174],nana:[1424,4548,204477],ash:[1507,4704,243477],rook:[1676,4614,284532],volt:[1642,4686,328956],azul:[1377,4620,372810],aria:[1892,5790,410967],pistol:[783,1212,462279],smg:[928,1512,474882],rifle:[516,924,489970],shotgun:[572,984,498526],launcher:[787,1368,507930],flamer:[1071,1794,520897],crossbow:[662,1146,538408],coil:[1079,1812,549306],walker1:[907,2772,566957],walker2:[1083,2700,591548],walker3:[858,2772,619691],runner:[839,2772,643253],bloat:[1091,3696,666416],stilt:[1082,3696,696719],sedan:[5799,8622,726833],pickup:[5168,7908,819464],rv:[5023,7896,902464],bus:[6251,10644,983555],tanker:[8950,15033,1086106],rocks:[673,1566,1232522],fence:[1405,2304,1244403],barrel:[1295,2148,1267276],tires:[1215,2262,1288407],crate:[2561,3570,1308726],billboard:[2112,3390,1349159],bush:[1462,3924,1383395],cone:[578,1122,1410249],tent:[4239,6348,1420007],medkit:[1154,1860,1487810]},tex:{"ground-asphalt":[832707,10252],dot:[842959,9202],bull:[852161,7712],spike:[859873,8780],vesper:[868653,7296],doc:[875949,9496],nana:[885445,8332],ash:[893777,9402],rook:[903179,9504],volt:[912683,8772],azul:[921455,8318],aria:[929773,31836],pistol:[961609,3126],smg:[964735,2410],rifle:[967145,3646],shotgun:[970791,3096],launcher:[973887,2182],flamer:[976069,3604],crossbow:[979673,2308],coil:[981981,4528],walker1:[986509,2984],walker2:[989493,3052],walker3:[992545,2898],runner:[995443,1896],bloat:[997339,6114],stilt:[1003453,5194],sedan:[1008647,9556],pickup:[1018203,7542],rv:[1025745,11290],bus:[1037035,12638],tanker:[1049673,10432],rocks:[1060105,1148],fence:[1061253,1794],barrel:[1063047,2390],tires:[1065437,1696],crate:[1067133,2802],billboard:[1069935,5794],bush:[1075729,2330],cone:[1078059,2420],tent:[1080479,4902],medkit:[1085381,1964]}},meadow:{zip:[4,178540],mesh:{heap:[2151,5640,0],pumps:[3469,5694,39243],oak:[1582,4764,95728],cypress:[634,1596,125822],ruin:[6242,8844,137256],bones:[5137,7272,236090]},tex:{"ground-soil":[178544,9070],"ground-meadow":[187614,19970],heap:[207584,5752],pumps:[213336,6354],oak:[219690,3514],cypress:[223204,1350],ruin:[224554,7388],bones:[231942,2860]}},shore:{zip:[4,314316],mesh:{surfer:[997,2736,0],diver:[1367,3642,26409],hull:[2034,6159,62400],palm:[1501,3498,101160],boat:[6932,9666,127669],shack:[7111,9717,237117],boards:[1597,2802,348994],driftwood:[2407,3558,375359],tower:[5550,8196,413766],parasol:[3812,5952,502308]},tex:{"ground-shore":[314320,5204],"ground-turf":[319524,13558],surfer:[333082,3114],diver:[336196,7510],hull:[343706,6404],palm:[350110,4868],boat:[354978,10176],shack:[365154,10928],boards:[376082,5120],driftwood:[381202,2980],tower:[384182,9202],parasol:[393384,5454]}},snow:{zip:[4,232038],mesh:{skier:[891,2766,0],climber:[1392,3738,24243],snowball:[1851,4992,60951],snowrock:[558,1446,94998],sled:[4298,5976,105144],pine:[3322,6234,172970],cabin:[2969,5433,228624],plow:[4702,7452,278087],logs:[1942,3756,354117],snowman:[729,1842,386875]},tex:{"ground-snow":[232042,1576],skier:[233618,3826],climber:[237444,9076],snowball:[246520,8580],snowrock:[255100,1432],sled:[256532,7328],pine:[263860,9792],cabin:[273652,6682],plow:[280334,8372],logs:[288706,6868],snowman:[295574,2384]}}},Tw={core:[{name:"ground-asphalt",tex:[4,74132]},{name:"dot",tex:[74136,53708],mesh:[5484,21e3],zip:[127844,78329]},{name:"bull",tex:[206173,49290],mesh:[4863,21e3],zip:[255463,73827]},{name:"spike",tex:[329290,64690],mesh:[4872,21e3],zip:[393980,69143]},{name:"vesper",tex:[463123,67106],mesh:[5613,21e3],zip:[530229,81882]},{name:"doc",tex:[612111,59492],mesh:[5508,21597],zip:[671603,78642]},{name:"nana",tex:[750245,84992],mesh:[5127,21e3],zip:[835237,79359]},{name:"ash",tex:[914596,77892],mesh:[5381,21600],zip:[992488,80125]},{name:"rook",tex:[1072613,84352],mesh:[5648,21e3],zip:[1156965,83162]},{name:"volt",tex:[1240127,69126],mesh:[5851,21600],zip:[1309253,83403]},{name:"azul",tex:[1392656,53546],mesh:[4912,21e3],zip:[1446202,72132]},{name:"aria",tex:[1518334,197766],mesh:[8808,26997],zip:[1716100,120586]},{name:"pistol",tex:[1836686,10280],mesh:[1632,2994],zip:[1846966,20415]},{name:"smg",tex:[1867381,7858],mesh:[2161,3600],zip:[1875239,26705]},{name:"rifle",tex:[1901944,27012],mesh:[2424,4200],zip:[1928956,29995]},{name:"shotgun",tex:[1958951,26204],mesh:[2261,4200],zip:[1985155,28369]},{name:"launcher",tex:[2013524,18534],mesh:[2154,4500],zip:[2032058,27360]},{name:"flamer",tex:[2059418,24160],mesh:[2978,4800],zip:[2083578,35839]},{name:"crossbow",tex:[2119417,24280],mesh:[2438,4500],zip:[2143697,29971]},{name:"coil",tex:[2173668,23762],mesh:[2766,4500],zip:[2197430,33733]},{name:"walker1",tex:[2231163,23660],mesh:[3211,12600],zip:[2254823,50420]},{name:"walker2",tex:[2305243,26822],mesh:[4198,12600],zip:[2332065,64264]},{name:"walker3",tex:[2396329,30250],mesh:[3046,12600],zip:[2426579,48732]},{name:"runner",tex:[2475311,17144],mesh:[3002,12600],zip:[2492455,46702]},{name:"bloat",tex:[2539157,41212],mesh:[3881,16800],zip:[2580369,62598]},{name:"stilt",tex:[2642967,34570],mesh:[3879,16800],zip:[2677537,56749]},{name:"sedan",tex:[2734286,65460],mesh:[6328,10200],zip:[2799746,71737]},{name:"pickup",tex:[2871483,58002],mesh:[5907,10200],zip:[2929485,67730]},{name:"rv",tex:[2997215,75138],mesh:[5789,10200],zip:[3072353,66621]},{name:"bus",tex:[3138974,68082],mesh:[8087,16800],zip:[3207056,90417]},{name:"tanker",tex:[3297473,65294],mesh:[10781,20997],zip:[3362767,121619]},{name:"rocks",tex:[3484386,9402],mesh:[1013,2994],zip:[3493788,13947]},{name:"fence",tex:[3507735,16636],mesh:[1635,3e3],zip:[3524371,20478]},{name:"barrel",tex:[3544849,21574],mesh:[1460,2700],zip:[3566423,17660]},{name:"tires",tex:[3584083,18226],mesh:[1497,3300],zip:[3602309,19509]},{name:"crate",tex:[3621818,31728],mesh:[2676,3900],zip:[3653546,32057]},{name:"billboard",tex:[3685603,47054],mesh:[2467,4500],zip:[3732657,30187]},{name:"bush",tex:[3762844,23972],mesh:[1582,4500],zip:[3786816,21394]},{name:"cone",tex:[3808210,6300],mesh:[695,1494],zip:[3814510,9378]},{name:"tent",tex:[3823888,41708],mesh:[4663,7800],zip:[3865596,54161]},{name:"medkit",tex:[3919757,5254],mesh:[1320,2400],zip:[3925011,16265]}],meadow:[{name:"ground-soil",tex:[4,51976]},{name:"ground-meadow",tex:[51980,103438]},{name:"heap",tex:[155418,45200],mesh:[5560,21e3],zip:[200618,68225]},{name:"pumps",tex:[268843,49112],mesh:[4268,8400],zip:[317955,50932]},{name:"oak",tex:[368887,59402],mesh:[2755,10200],zip:[428289,37509]},{name:"cypress",tex:[465798,10170],mesh:[1515,5400],zip:[475968,20805]},{name:"ruin",tex:[496773,56960],mesh:[6786,10200],zip:[553733,73579]},{name:"bones",tex:[627312,21492],mesh:[5336,7800],zip:[648804,61823]}],shore:[{name:"ground-shore",tex:[4,19988]},{name:"ground-turf",tex:[19992,76856]},{name:"surfer",tex:[96848,25024],mesh:[3678,12600],zip:[121872,57966]},{name:"diver",tex:[179838,77356],mesh:[4960,16800],zip:[257194,76459]},{name:"hull",tex:[333653,70322],mesh:[5167,20997],zip:[403975,65665]},{name:"palm",tex:[469640,35452],mesh:[2830,9e3],zip:[505092,37716]},{name:"boat",tex:[542808,135762],mesh:[7342,10800],zip:[678570,81545]},{name:"shack",tex:[760115,113810],mesh:[7338,10197],zip:[873925,78246]},{name:"boards",tex:[952171,32004],mesh:[2108,4500],zip:[984175,26695]},{name:"driftwood",tex:[1010870,33536],mesh:[2611,4200],zip:[1044406,32068]},{name:"tower",tex:[1076474,92006],mesh:[6060,9600],zip:[1168480,68152]},{name:"parasol",tex:[1236632,38562],mesh:[4027,6600],zip:[1275194,47705]}],snow:[{name:"ground-snow",tex:[4,7508]},{name:"skier",tex:[7512,31846],mesh:[3114,12600],zip:[39358,47521]},{name:"climber",tex:[86879,75632],mesh:[4971,16800],zip:[162511,78145]},{name:"snowball",tex:[240656,66030],mesh:[5272,21e3],zip:[306686,66080]},{name:"snowrock",tex:[372766,17314],mesh:[923,2994],zip:[390080,12976]},{name:"sled",tex:[403056,59610],mesh:[4683,7200],zip:[462666,53569]},{name:"pine",tex:[516235,59528],mesh:[4147,9e3],zip:[575763,52913]},{name:"cabin",tex:[628676,38520],mesh:[4429,10197],zip:[667196,53281]},{name:"plow",tex:[720477,53106],mesh:[5550,10200],zip:[773583,64805]},{name:"logs",tex:[838388,49660],mesh:[2470,5700],zip:[888048,32096]},{name:"snowman",tex:[920144,16452],mesh:[1556,5400],zip:[936596,21227]}]},pu={is:_w,light:Ew,full:Tw},Aw=Object.assign({"./pack/core-full.bin":gw,"./pack/core-light.bin":xw,"./pack/meadow-full.bin":Mw,"./pack/meadow-light.bin":vw,"./pack/shore-full.bin":ww,"./pack/shore-light.bin":bw,"./pack/snow-full.bin":yw,"./pack/snow-light.bin":Sw}),op=pu.is,Lw=pu.light,rc=pu.full,lp={light:{p:12,u:11},full:{p:16,u:16}},mu=new Map,ll=new Map,en=s=>mu.get(s),oc=s=>ll.get(s),_h=new Map,Eh=new Map;function Th(s,t){for(const e of["position","normal","uv","skinIndex","skinWeight"]){const i=t.getAttribute(e);i&&s.setAttribute(e,i)}s.setIndex(t.index)}function vl(s,t,e=new Ge){const i=en(s);return Th(e,i.geo),e.boundingSphere=i.geo.boundingSphere,t?.(e,e.getAttribute("position").count),_h.set(s,[..._h.get(s)??[],{geo:e,...t?{own:t}:{}}]),e}const Cw=(s,t)=>{Eh.set(s,[...Eh.get(s)??[],t])};function cp(s,t,e,i,n,a){const r=new Ge,o=(u,d,x)=>{for(let v=0;v<d;v++)for(let g=0,p=0,w=n+v*e,m=w+d*e;g<e;g++){const b=s[w+g]|s[m+g]<<8;p=p+(b>>1^-(b&1))&65535,u[g*d+v]=x(p,v)}return n+=e*d*2,u},l=(u,d,x)=>{for(let v=0;v<x;v++)for(let g=0,p=0,w=n+v*e;g<e;g++)p=p+s[w+g]&255,u[g*d+v]=p;return n+=e*x,u},c=(1<<a.p)-1,h=(1<<a.u)-1;r.setAttribute("position",new ei(o(new Float32Array(e*3),3,(u,d)=>t.lo[d]+u/c*(t.hi[d]-t.lo[d])),3)),r.setAttribute("normal",new Xh(new Fm(l(new Int8Array(e*4),4,3),4),3,0,!0)),r.setAttribute("uv",new ei(o(new Uint16Array(e*2),2,u=>Math.round(u/h*65535)),2,!0)),t.j&&(r.setAttribute("skinIndex",new ei(l(new Uint8Array(e*4),4,4),4)),r.setAttribute("skinWeight",new ei(l(new Uint8Array(e*4),4,4),4,!0)),Rw(r,t.j));const f=new Uint16Array(i);for(let u=0,d=0;u<i;u++){const x=s[n+u]|s[n+i+u]<<8;f[u]=d-x,x||d++}return r.setIndex(new ei(f,1)),r.boundingSphere=new ta(new k,1e3),r}function Rw(s,t){const e=s.getAttribute("position"),i=s.getAttribute("skinIndex").array,n=s.getAttribute("skinWeight").array;for(let a=0;a<e.count;a++)for(let r=a*4;r<a*4+4;r++){const o=i[r]===10;if(!n[r]||!(o||i[r]===8))continue;const l=Math.min(1,Math.max(0,(t[o?14:11][1]+.04-e.getY(a))/.06)),c=Math.round(n[r]*l*l*(3-2*l));if(!c)continue;const h=[0,1,2,3].map(u=>a*4+u).find(u=>!n[u]),f=o?12:11;c===n[r]||h===void 0?c*2>=n[r]&&(i[r]=f):(i[h]=f,n[h]=c,n[r]-=c);break}}const hp=async s=>new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());async function up(s,t=1/0){const e=await createImageBitmap(new Blob([s],{type:"image/webp"}),{colorSpaceConversion:"none"});if(e.width<=t)return e;const i=await createImageBitmap(e,{resizeWidth:t,resizeHeight:Math.round(e.height*t/e.width),resizeQuality:"high",colorSpaceConversion:"none"});return e.close(),i}const dp=(s,t)=>Aw[`./pack/${s}-${t}.bin`],lc=new Map,fp=new Set,Dw=s=>fp.has(s);function Nw(s){let t=lc.get(s);return t||(t=Iw(s),lc.set(s,t),t.catch(()=>lc.delete(s))),t}async function Iw(s){const t=Lw[s],e=await fetch(dp(s,"light"));if(!e.ok)throw new Error(`${s}: ${e.status}`);const i=new Uint8Array(await e.arrayBuffer()),n=([r,o])=>i.subarray(r,r+o),[a]=await Promise.all([hp(n(t.zip)),...Object.entries(t.tex).map(async([r,o])=>{const l=new mi(await up(n(o)));l.flipY=!1,l.colorSpace=Ci,l.anisotropy=4,l.wrapS=l.wrapT=Dr,l.needsUpdate=!0,ll.set(r,l)})]);for(const[r,[o,l,c]]of Object.entries(t.mesh)){const h=op[r];mu.set(r,{geo:cp(a,h,o,l,c,lp.light),map:ll.get(r),lo:h.lo,hi:h.hi,joints:h.j??[]})}fp.add(s)}async function Pw(s,t,e){const i=await fetch(dp(s,"full"),{priority:"low"});if(!i.ok||!i.body)throw new Error(`${s}: ${i.status}`);const n=rc[s][rc[s].length-1],a=n.zip??n.tex,r=new Uint8Array(a[0]+a[1]),o=i.body.getReader();let l=0;const c=async h=>{for(;l<h;){const{value:f,done:u}=await o.read();if(u)throw new Error(`${s}: cut short`);r.set(f.subarray(0,r.length-l),l),l+=f.length}};for(const h of rc[s]){const f=([v,g])=>r.slice(v,v+g),u=h.zip??h.tex;await c(u[0]+u[1]);const[d,x]=await Promise.all([up(f(h.tex),e),h.zip&&h.mesh?hp(f(h.zip)).then(v=>cp(v,op[h.name],...h.mesh,0,lp.full)):null]);await t({name:h.name,put:v=>{const g=ll.get(h.name);if(g.dispose(),g.image=d,g.needsUpdate=!0,v(g),!x)return;const p=mu.get(h.name),w=_h.get(h.name)??[];for(const m of[p.geo,...w.map(b=>b.geo)])m.dispose();Th(p.geo,x);for(const m of w)Th(m.geo,x),m.own?.(m.geo,x.getAttribute("position").count);for(const m of Eh.get(h.name)??[])m()}})}}function kw(){const t=new Uint8Array(262144),e=Xn(77),i=c=>{const h=Float32Array.from({length:c*c},()=>e());return(f,u)=>{const d=f/256*c,x=u/256*c,v=Math.floor(d),g=Math.floor(x),p=d-v,w=x-g,m=p*p*(3-2*p),b=w*w*(3-2*w),A=(y,M)=>h[M%c*c+y%c];return(A(v,g)*(1-m)+A(v+1,g)*m)*(1-b)+(A(v,g+1)*(1-m)+A(v+1,g+1)*m)*b}},n=(c,h)=>{const f=Array.from({length:h},(u,d)=>i(c<<d));return(u,d)=>f.reduce((x,v,g)=>x+v(u,d)*.5**(g+1),0)/(1-.5**h)},a=n(8,5),r=n(5,4),o=n(64,3);for(let c=0;c<256;c++)for(let h=0;h<256;h++){const f=(c*256+h)*4;t[f]=a(h,c)*255,t[f+1]=r(h,c)*255,t[f+2]=o(h,c)*255,t[f+3]=e()*255}const l=new ml(t,256,256);return l.wrapS=l.wrapT=Dr,l.minFilter=js,l.magFilter=pi,l.generateMipmaps=!0,l.needsUpdate=!0,l}const cl=6,hl=14,di={tNoise:{value:kw()},uTime:{value:0},uHaze:{value:new Wt},uSunView:{value:new k},uSunTint:{value:new Wt},uLate:{value:0},uPlace:{value:0},uFar:{value:32},uSee:{value:Array.from({length:cl},()=>new De(0,0,0,0))},uWho:{value:Array.from({length:hl},()=>new De(0,0,0,0))}},cn=(s,t,e,i,n,a,r,o)=>({at:s,sun:new Wt(t),power:e,high:i,sky:new Wt(n),land:new Wt(a),fill:r,haze:new Wt(o)}),zw={meadow:[cn(0,16773850,3.9,.84,13623551,15787204,2.6,15984848),cn(50,16770230,4.8,.62,13819135,16310972,2.8,16769720),cn(100,16764820,6,.47,14472447,16768180,3.2,16765860),cn(400,16764820,6,.47,14472447,16768180,3.2,16765860)],shore:[cn(0,16774368,4,.86,13034751,16049864,2.5,14478574),cn(50,16769200,4.8,.62,13623551,16442560,2.7,16508104),cn(100,16761994,6,.46,14733567,16768184,3.1,16763816),cn(400,16761994,6,.46,14733567,16768184,3.1,16763816)],snow:[cn(0,16773338,3.7,.74,13951739,15265014,1.9,15265528),cn(50,16768180,4.4,.56,13620987,15787762,2,16311522),cn(100,16758928,5.2,.42,13156095,16045798,2.4,16763582),cn(400,16758928,5.2,.42,13156095,16045798,2.4,16763582)]},Uw=`
uniform sampler2D tNoise; uniform float uTime, uLate, uFar, uPlace; uniform vec3 uHaze, uSunView, uSunTint; varying vec3 vAt;
float ns(vec2 p){ return texture2D(tNoise,p/256.).r; }
/** Shade of a cloud passing over, and the warm air between here and there. */
vec3 air(vec3 c, float far){
  float k=smoothstep(.50,.66,texture2D(tNoise,(vAt.xz+uTime*vec2(1.5,.6))/120.).g);
  c*=mix(vec3(1.),vec3(.70,.74,.86),k*.75);
  return mix(c,uHaze*1.05,smoothstep(4.,46.,far-uFar)*.6);
}
`,Fw=`#include <project_vertex>
  vec4 atW=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    atW=instanceMatrix*atW;
  #endif
  vAt=(modelMatrix*atW).xyz;`;function jn(s,t){return s.onBeforeCompile=e=>{Object.assign(e.uniforms,di,t.uniforms),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;
${t.vertHead??""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vert??""}`).replace("#include <project_vertex>",Fw),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${Uw}${t.head??""}`).replace("#include <color_fragment>",`#include <color_fragment>
${t.color??""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${t.emit??""}`).replace("#include <opaque_fragment>",`${t.light??""}
outgoingLight=air(outgoingLight,length(vViewPosition));
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>t.key,s}const gu=`
vec3 turn(vec3 c, float a){ // spin the colour, keep the light
  float Y=dot(c,vec3(.299,.587,.114)), I=dot(c,vec3(.596,-.274,-.322)), Q=dot(c,vec3(.211,-.523,.312)), s=sin(a), k=cos(a);
  float i=I*k-Q*s, q=I*s+Q*k; return max(vec3(Y+.956*i+.621*q,Y-.272*i-.647*q,Y-1.106*i+1.703*q),0.); }
`,Ow=()=>({flash:{value:0},dead:{value:0},rot:{value:0},glow:{value:0},tint:{value:new k(0,1,1)},sway:{value:new De}}),pp={body:"",cape:`
      { float k=smoothstep(-.143,-.172,position.z)*max(0.,1.64-position.y); transformed.z-=k*(uSway.x*.62+sin(uSway.y*2.3+position.y*3.2)*.05*(1.+uSway.x*2.));
      transformed.y+=k*k*uSway.x*.24; transformed.x+=k*sin(uSway.y*1.9+position.y*2.6)*.05; }`,heap:`
      vec3 h=position-vec3(0.,1.35,0.); float out1=smoothstep(.9,2.1,length(h)), a=atan(h.x,h.z);
      float up1=smoothstep(.4,1.2,position.y), q=floor((a+3.1416)*1.6)+floor(position.y*1.3)*3.;
      transformed+=(vec3(sin(uSway.x*2.6+q*1.9),sin(uSway.x*2.1+q*2.7)*1.3,cos(uSway.x*1.9+q*1.3))*.17*out1+normalize(h)*uSway.z*.5*out1)*up1;
      transformed*=1.+sin(uSway.x*2.2)*.012;
      transformed.y+=(1.-smoothstep(.0,.8,position.y))*max(0.,sin(uSway.y*1.7+floor((a+3.1416)*1.3)*2.1))*.22; // so many feet
      transformed.y*=1.-uSway.w*.62; transformed.xz*=1.+uSway.w*.25;`,hull:`
      float low1=1.-smoothstep(.35,1.35,position.y), sd=sign(position.x), beat=uSway.y*1.5;
      transformed.y+=low1*max(0.,sin(beat+sd*1.57+position.z*1.7))*.38;
      float arm1=smoothstep(1.05,1.55,abs(position.x))*(1.-smoothstep(2.0,2.5,position.y));
      transformed.z+=arm1*(sin(beat+sd*1.57)*.38+uSway.z*1.1); transformed.y+=arm1*uSway.z*1.1;
      transformed*=1.+sin(uSway.x*1.9)*.008; transformed.y*=1.-uSway.w*.62; transformed.xz*=1.+uSway.w*.25;`,snowball:""},mp={color:`
      vec3 raw=diffuseColor.rgb;
      diffuseColor.rgb=turn(diffuseColor.rgb,uTint.x); { float L=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=mix(vec3(L),diffuseColor.rgb,uTint.y)*uTint.z;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.74,.42)*(L*1.15+.02)+diffuseColor.rgb*.22,uRot*.8*(1.-.7*smoothstep(.38,.18,max(raw.g,raw.b)/max(raw.r,.04))*smoothstep(.05,.14,raw.r))); // red hair stays red
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(L*.6)+vec3(.13,.10,.12),uDead*.62); }`,emit:`
      totalEmissiveRadiance+=vec3(1.,.72,.45)*uFlash*.9;
      totalEmissiveRadiance+=vec3(1.,.42,.06)*smoothstep(.30,.62,raw.r-raw.b*1.4)*smoothstep(.02,.2,raw.g)*uGlow*(1.-uDead);`,light:`
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6)*smoothstep(-.25,.75,dot(normal,uSunView));
      outgoingLight+=uSunTint*edge*.60*(1.-uDead)*(.35+diffuseColor.rgb);`};function Gw(s,t,e){return jn(new Ds({map:s,roughness:.82,metalness:0}),{key:e,uniforms:{uFlash:t.flash,uDead:t.dead,uRot:t.rot,uGlow:t.glow,uTint:t.tint,uSway:t.sway},vertHead:"uniform vec4 uSway;",vert:pp[e],head:`uniform float uFlash,uDead,uRot,uGlow; uniform vec3 uTint;${gu}`,...mp})}const gp=`
attribute vec4 skinIndex, skinWeight; attribute float who; uniform highp sampler2D tFolk;
vec4 folk(int i){ return texelFetch(tFolk,ivec2(i,int(who)),0); }
mat4 lines(int i){ return transpose(mat4(folk(i),folk(i+1),folk(i+2),vec4(0.,0.,0.,1.))); }
`,xp=(s,t="")=>s.replace("#include <skinbase_vertex>",`mat4 stand=lines(39), skin=lines(int(skinIndex.x)*3)*skinWeight.x+lines(int(skinIndex.y)*3)*skinWeight.y+lines(int(skinIndex.z)*3)*skinWeight.z+lines(int(skinIndex.w)*3)*skinWeight.w;
${t}`).replace("#include <skinnormal_vertex>","objectNormal=mat3(stand)*(mat3(skin)*objectNormal);").replace("#include <skinning_vertex>","transformed=(stand*vec4((skin*vec4(transformed,1.)).xyz,1.)).xyz;");function Bw(s,t){const e=s==="azul"?"cape":"body",i="flat varying vec4 vLook; flat varying vec3 vShirt;",n=jn(new Ds({map:en(s).map,roughness:.82,metalness:0}),{key:`${e} in ranks`,uniforms:t,vertHead:`${gp}${i} vec4 uSway;`,vert:pp[e],head:`${i}
#define uFlash vLook.x
#define uDead vLook.y
#define uRot vLook.z
#define uGlow vLook.w
#define uTint vShirt
${gu}`,...mp}),a=n.onBeforeCompile;return n.onBeforeCompile=(r,o)=>{a(r,o),r.vertexShader=xp(r.vertexShader,"vLook=folk(42); vShirt=folk(43).xyz; uSway=folk(44);")},n}function Hw(s){const t=new $h;return t.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=xp(e.vertexShader.replace("#include <common>",`#include <common>
${gp}`))},t.customProgramCacheKey=()=>"ranks",t}const Mp=`
uniform vec4 uSee[${cl}];
/** Nobody of ours is ever lost behind a tree: what stands in the way turns to a screen of dots. */
void window1(float far){
  float open=0.; for(int i=0;i<${cl};i++){ vec4 s=uSee[i]; if(s.w<=0.||far>s.z-.9) continue; open=max(open,1.-smoothstep(s.w*.72,s.w*1.08,distance(gl_FragCoord.xy,s.xy))); }
  if(open>0.){ float n=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); if(n<open*.94) discard; }
}
`;function xu(s,t={}){const e=t.leaf??0;return jn(new Ds({map:s,roughness:t.rough??.85,metalness:t.metal??0}),{key:`thing${e}${t.solid?"s":""}`,vertHead:`attribute vec3 tint; varying vec3 vTint; ${e?"uniform float uTime;":""}`,vert:`vTint=tint;${e?`transformed+=vec3(sin(uTime*1.3+position.y*1.7+position.x),0.,cos(uTime*1.1+position.x*1.9))*.035*smoothstep(${e.toFixed(1)},${(e+2).toFixed(1)},position.y);`:""}`,head:`varying vec3 vTint;${gu}${Mp}`,color:`${t.solid?"":"window1(length(vViewPosition));"}
      diffuseColor.rgb=turn(diffuseColor.rgb,vTint.x); { float L=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=mix(vec3(L),diffuseColor.rgb,vTint.y)*vTint.z; }`,light:e?"outgoingLight+=diffuseColor.rgb*uSunTint*.30*smoothstep(-.4,.9,dot(normal,uSunView));":""})}const vp=s=>(t,e)=>{t.setAttribute("tint",new ei(new Float32Array(e*3).map((i,n)=>n%3?s:0),3))};function sa(){return jn(new Ds({vertexColors:!0,roughness:.6}),{key:"paint",vertHead:"attribute float glow; varying float vGlow;",vert:"vGlow=glow;",head:`varying float vGlow;${Mp}`,color:"window1(length(vViewPosition));",emit:"totalEmissiveRadiance+=diffuseColor.rgb*vGlow;"})}const wp=`
float fb(vec2 p){ return texture2D(tNoise,p/256.).r; }
float lane(vec2 p, out float rz){ rz=p.y-floor(p.y/80.+.5)*80.; return 1.-smoothstep(4.25,4.85,abs(rz)+(fb(p*9.)-.5)*1.5+(fb(p*31.)-.5)*.5); }
/** Metres past the edge of the water or the ice. The same line as wet() in places.ts. */
float wet(vec2 p){ if(uPlace<.5) return -9.; float rz=p.y-floor(p.y/80.+.5)*80., w=sin(p.x*.11)*1.1+sin(p.x*.31+2.)*.5, s=min(-rz-(10.6+w),rz+34.+w); return uPlace>1.5?min(s,5.5*sin(p.x*.085+.9)+3.):s; }
float green(vec2 p){ if(uPlace>1.5) return 0.; float rz=p.y-floor(p.y/80.+.5)*80.; float n=fb(p*1.7+20.)*.75+fb(p*7.)*.25;
  float g=smoothstep(.40,.50,n+(fb(p*26.)-.5)*.10)*smoothstep(5.0,7.4,abs(rz)+(fb(p*8.+60.)-.5)*3.5);
  return uPlace>.5 ? smoothstep(.52,.62,n+(fb(p*26.)-.5)*.10)*smoothstep(5.6,8.,abs(rz))*smoothstep(-1.6,-3.4,wet(p)+(fb(p*9.)-.5)*2.) : g; }
/** Dry gold to fresh green, in big soft patches. By the sea it is all straw. */
vec3 field(vec2 p){ float d=smoothstep(.34,.64,fb(p*2.6+90.)); return uPlace>.5 ? mix(vec3(1.30,1.12,1.10),vec3(1.62,1.30,1.45),d) : mix(vec3(.84,1.02,.72),vec3(1.22,1.12,.80),d); }
`,Go={tSoil:{value:null},tMeadow:{value:null},tRoad:{value:null}};function Kw(){return jn(new $a,{key:"ground",uniforms:Go,head:`uniform sampler2D tSoil,tMeadow,tRoad;${wp}
      // Two turns of the same picture, swapped by noise: the eye finds no grid.
      vec3 cover(sampler2D t, vec2 p, float s){ vec2 q=mat2(.8,.6,-.6,.8)*p; return mix(texture2D(t,p/s).rgb,texture2D(t,q/(s*1.23)+.37).rgb,smoothstep(.42,.58,fb(p*5.+11.))); }`,color:`
      vec2 p=vAt.xz; float rz, r=lane(p,rz), g=green(p), w=wet(p), shine=0., soak=0.;
      vec3 s=cover(tSoil,p,uPlace>1.5?6.5:5.5);
      vec3 a=cover(tRoad,p,7.); a*=mix(vec3(.62,.60,.66),vec3(.86,.82,.82),fb(p*4.+7.)); a=mix(a,a*vec3(.72,.70,.74),smoothstep(1.1,.2,abs(abs(rz)-2.1))*.35); // two darker tracks
      float worn=smoothstep(.34,.52,fb(p*14.+3.)), mid=(1.-smoothstep(.07,.11,abs(rz)))*step(fract(p.x/5.),.55), side=1.-smoothstep(.05,.085,abs(abs(rz)-3.95));
      a=mix(a,vec3(.93,.60,.14),mid*worn*.9); a=mix(a,vec3(.88,.86,.80),side*worn*.85);
      if(uPlace<.5){ // the meadow
        s=mix(vec3(dot(s,vec3(.3,.59,.11))),s,.64)*mix(vec3(.88,.84,.84),vec3(1.06,1.03,1.),fb(p*3.1+40.));
      } else if(uPlace<1.5){ // the shore: pale sand, ribbed by the wind, dark where the sea has just been
        s*=vec3(.83,.66,.48)*mix(vec3(.84,.82,.84),vec3(1.10,1.06,1.),fb(p*3.1+40.));
        s*=1.-.10*smoothstep(.35,.65,sin(p.y*5.2+p.x*1.3+fb(p*6.)*9.)*.5+.5)*smoothstep(.45,.6,fb(p*2.3+200.));
      } else { // the pass: snow in soft drifts, blue in the hollows
        float drift=fb(p*3.1+40.)*.7+fb(p*9.+15.)*.3; s*=mix(vec3(.80,.84,.92),vec3(1.10,1.05,.99),smoothstep(.34,.62,drift));
      }
      vec3 m=cover(tMeadow,p,4.6)*field(p)*(uPlace>.5?.82:1.22);
      if(uPlace>1.5){ float heap=fb(p*11.+70.); a*=.82; // ploughed once, snowed on since
        a=mix(a,s*.93,max(smoothstep(.40,.60,heap)*smoothstep(1.4,3.7,abs(rz)),smoothstep(.52,.66,heap)*.8*smoothstep(1.3,.5,abs(rz)))); }
      else a=mix(a,s,smoothstep(.55,.72,fb(p*11.+70.))*smoothstep(2.4,4.4,abs(rz))*.85); // sand blown over the edge
      vec3 c=mix(s,m,g); c=mix(c,a,r);
      if(uPlace>.5&&uPlace<1.5&&w>-4.){
        // The sea breathes: the edge slides up the sand and back, and leaves it dark and shiny.
        float swell=sin(uTime*.62+p.x*.21)*.42+sin(uTime*.37-p.x*.09)*.3+(fb(p*7.+uTime*.6)-.5)*1.1, d=w+swell;
        soak=smoothstep(-1.5,-.1,w+.55)*(1.-smoothstep(0.,.2,d)); c*=mix(vec3(1.),vec3(.60,.62,.68),soak);
        if(d>0.){
          vec2 q=p+vec2(fb(p*6.+uTime*1.1)-.5,fb(p*6.+40.-uTime*.9)-.5)*2.2;
          vec3 sea=mix(vec3(.24,.60,.56),vec3(.035,.27,.37),smoothstep(.4,9.,d+(fb(p*3.)-.5)*3.));
          sea*=.90+.22*smoothstep(.40,.62,fb(q*11.));
          float net=min(abs(fb(q*15.+uTime*.5)-.5),abs(fb(q*13.-uTime*.4+70.)-.5)); sea+=vec3(.16,.30,.27)*(1.-smoothstep(.004,.030,net))*smoothstep(.2,1.4,d)*(.70-smoothstep(1.5,10.,d)*.55); // light on the bottom, drawn by the waves
          c=mix(c*vec3(.72,.92,.90),sea,smoothstep(0.,1.9,d)*.92);
          float lip=(1.-smoothstep(.10,.42,d))*smoothstep(.30,.46,fb(p*19.+uTime*1.5)+.10), run=fract(d*.17+uTime*.075+(fb(p*2.)-.5)*.5);
          float roll=smoothstep(.70,.725,run)*(1.-smoothstep(.725,1.,run)); // sharp in front, lace behind
          float crest=roll*smoothstep(.62-.24*roll,.70-.20*roll,fb(q*vec2(46.,70.)+uTime*.5))*smoothstep(.44,.60,fb(q*9.+uTime*.6))*(1.-smoothstep(3.,13.,d));
          c=mix(c,vec3(.93,.95,.92),clamp(lip*.95+crest*.8,0.,1.)); shine=smoothstep(.1,1.6,d)*smoothstep(.62,.70,fb(q*vec2(74.,150.)+uTime*vec2(2.3,-1.6)))*smoothstep(.46,.60,fb(q*5.+uTime*.3))*.7;
        }
      }
      if(uPlace>1.5&&w>-.8){
        // A pond under ice: clean blue where the wind has swept it, cracks that run far.
        float d=w+(fb(p*8.)-.5)*.7, on=smoothstep(-.05,.18,d);
        float ka=abs(fb(p*4.+fb(p*17.)*1.2)-.5), kb=abs(fb(p*7.3+50.)-.5), crack=(1.-smoothstep(.0015,.007,ka))*.8+(1.-smoothstep(.001,.004,kb))*.5;
        vec3 ice=mix(vec3(.42,.68,.80),vec3(.16,.42,.60),smoothstep(0.,5.,d+(fb(p*5.+9.)-.5)*4.));
        ice=mix(ice,vec3(.86,.94,.98),crack*.65); ice=mix(ice,s,smoothstep(.54,.66,fb(p*6.+33.))*.85);
        c=mix(c,ice,on); c*=1.-.22*smoothstep(-.7,-.05,d)*(1.-on); shine=on*smoothstep(.50,.66,fb(p*3.+uTime*.05)+(fb(p*31.)-.5)*.14)*.38;
      }
      if(uPlace>1.5) shine+=(1.-r)*step(.93,texture2D(tNoise,p*.37).a)*step(.55,fract(texture2D(tNoise,p*.11).a*7.+uTime*.23))*.55; // a few grains catch the sun
      diffuseColor.rgb=c;`,light:"outgoingLight+=uSunTint*(shine*.62+soak*.035)*(.35+.65*smoothstep(.02,.3,dot(outgoingLight,vec3(.33))));"})}const vs=44,bp={value:1};function Ww(s){const t=jn(new $a({side:mn,transparent:!0,forceSinglePass:!0}),{key:s?"flower":"grass",uniforms:{uEye:{value:new qt},uSpan:{value:vs},uBroad:bp},vertHead:`uniform sampler2D tNoise; uniform vec2 uEye; uniform float uSpan,uBroad,uTime,uPlace; uniform vec4 uWho[${hl}]; attribute vec4 spot; varying vec3 vInk; varying float vTip;
      ${wp}`,vert:`
      vec2 at=uEye+mod(spot.xy-uEye+uSpan*.5,uSpan)-uSpan*.5;
      float grow=green(at), thick=fb(at*13.+30.); ${s?"grow*=smoothstep(.56,.68,fb(at*6.+130.))*(uPlace>.5?0.:1.);":"grow=smoothstep(.25,.95,grow+(spot.w-.5)*.5)*(.55+.75*thick);"}
      vec2 off=abs(at-uEye); grow*=1.-smoothstep(uSpan*.42,uSpan*.5,max(off.x,off.y));
      float tall=position.y*(.7+.6*spot.w)*grow, a=spot.z*6.283, k=clamp(position.y/${s?".42":".36"},0.,1.);
      vec2 b=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xz*(.5+.5*grow)*uBroad;
      float gust=fb(at*3.+uTime*vec2(9.,4.)*3.)-.42, wave=sin(uTime*2.2+at.x*.9+at.y*.7+spot.w*3.);
      vec2 lean=vec2(.8,.35)*(gust*1.1+wave*.10)*k*k*.42;
      for(int i=0;i<${hl};i++){ vec4 w=uWho[i]; if(w.z<=0.) continue; vec2 d=at-w.xy; float q=length(d); float push=1.-smoothstep(w.z*.35,w.z,q); lean+=d/max(q,.05)*push*k*.42; tall*=1.-push*.55*k; }
      transformed=vec3(at.x+b.x+lean.x,tall-dot(lean,lean)*.5,at.y+b.y+lean.y);
      if(grow<.04) transformed=vec3(0.,-9.,0.);
      vTip=k; vInk=field(at);${s?"float f=fract(spot.w*7.3); vInk=f<.40?vec3(1.,.97,.88):f<.72?vec3(1.,.74,.10):vec3(1.,.42,.46);":""}`,head:"varying vec3 vInk; varying float vTip;",color:s?"diffuseColor.rgb=mix(vec3(.20,.30,.07),vInk*.95,smoothstep(.70,.74,vTip));":"diffuseColor.rgb=mix(vec3(.150,.200,.040),vec3(.36,.42,.095),vTip*vTip)*vInk;",light:s?"outgoingLight*=1.12;":"outgoingLight+=diffuseColor.rgb*uSunTint*.34*vTip*vTip;"}),e=t.onBeforeCompile;return t.onBeforeCompile=(i,n)=>{e(i,n),i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);"),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=gl_FrontFacing?1.:-1.; vec3 normal=normalize(vNormal)*faceDirection; vec3 nonPerturbedNormal=normal;"),t.userData.u=i.uniforms},t}const Mu=new $h;function Vw(){return jn(new $a({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{key:"stain",vertHead:"varying vec2 vS,vO;",vert:"vS=position.xz; vO=instanceMatrix[3].xz;",head:"varying vec2 vS,vO;",color:`float d=length(vS); vec2 way=vS/max(d,.001), o=vO*.031; float arm=texture2D(tNoise,way*.045+o).r-.5, drop=texture2D(tNoise,vS*.14+o.yx).r;
      d+=-arm*1.15*smoothstep(.05,.55,d)+(texture2D(tNoise,vS*.05+o).r-.5)*.35; float k=1.-smoothstep(.44,.50,d);
      k=max(k,smoothstep(.735,.765,drop)*(1.-smoothstep(.7,.95,length(vS)))); if(k<.02) discard; // the pool, and the drops around it
      diffuseColor.a=k*.84; diffuseColor.rgb*=.72+.6*smoothstep(.0,.46,d);`})}const Xw=13,yp=Xw*3,Sp=yp+3,Bo=Sp+3,vo=96;function Yd(s,t,e){const i=s.elements;for(let n=0;n<3;n++)for(let a=0;a<4;a++)t[e+n*4+a]=i[a*4+n]}class jw{constructor(t,e,i){this.name=t,this.root=e,this.look=i,Ah.add(this)}row=new Float32Array(Bo*4);bone(t,e){Yd(e,this.row,t*12)}stand(){const t=this.look,e=this.row,i=Sp*4;Yd(this.root.matrixWorld,e,yp*4),e[i]=t.flash.value,e[i+1]=t.dead.value,e[i+2]=t.rot.value,e[i+3]=t.glow.value,t.tint.value.toArray(e,i+4),t.sway.value.toArray(e,i+8)}leave(){Ah.delete(this)}}const Ah=new Set;class Yw{constructor(t){this.scene=t,t.onBeforeRender=()=>this.gather()}ranks=new Map;data=new Float32Array(Bo*vo*4);picture=new ml(this.data,Bo,vo,Tn,Qi);uniforms={tFolk:{value:this.picture}};shadow=Hw(this.uniforms);rank(t){let e=this.ranks.get(t);if(e)return e;const i=vl(t,void 0,new v0),n=new Pr(new Float32Array(vo),1);i.setAttribute("who",n);const a=new pe(i,Bw(t,this.uniforms));return a.castShadow=a.receiveShadow=!0,a.customDepthMaterial=this.shadow,a.frustumCulled=a.matrixAutoUpdate=!1,this.scene.add(a),this.ranks.set(t,e={mesh:a,geo:i,who:n,here:[]}),e}gather(){for(const e of Ah)if(e.root.parent===this.scene){const i=this.rank(e.name);e.root.visible&&i.here.push(e)}let t=0;for(const e of this.ranks.values()){let i=0;for(const n of e.here){if(t===vo)break;n.stand(),this.data.set(n.row,t*Bo*4),e.who.array[i]!==t&&(e.who.array[i]=t,e.who.needsUpdate=!0),i++,t++}e.here.length=0,e.geo.instanceCount=i,e.mesh.visible=i>0}t&&(this.picture.needsUpdate=!0)}dispose(){this.picture.dispose(),this.shadow.dispose();for(const t of this.ranks.values())t.mesh.material.dispose(),t.mesh.removeFromParent()}}const ul=[-1,0,1,1,3,1,5,0,7,0,9,8,10],Zd=.12,Zw=.085,Hn=()=>new k,Lh=new k(0,-1,0),qw=new k(0,1,0),$w=new k(1,1,1),cc=new jt,hc=new jt,uc=new Ye,Qw=new Ye,qd=new Ye,Jw=new ci,tb=Hn(),eb=Hn(),ib=Hn(),nb=Hn(),sb=Hn(),$d=new Map;function ab(s,t){const e=s.getAttribute("position"),i=s.getAttribute("skinIndex"),n=s.getAttribute("skinWeight"),a=[];let r=1/0;for(let u=0;u<e.count;u++){let d=0;for(let x=1;x<4;x++)n.getComponent(u,x)>n.getComponent(u,d)&&(d=x);i.getComponent(u,d)===t&&(a.push(u),r=Math.min(r,e.getY(u)))}const o=a.filter(u=>e.getY(u)<r+.035),l=o.map(u=>e.getZ(u)).sort((u,d)=>u-d),c=o.reduce((u,d)=>u+e.getX(d),0)/o.length,h=l[Math.floor(l.length*.04)],f=l[Math.floor(l.length*.96)];return[h,f,(h+f)/2].map(u=>new k(c,r,u))}function rb(s){const t=$d.get(s);if(t)return t;const e=en(s).joints.map(d=>new k(...d)),i=[0,1,2,3,4,6,7,9,10,12,13,11,14].map(d=>e[d]),n=e[3].distanceTo(e[4]),a=e[4].distanceTo(e[5]),r=i.map((d,x)=>x===4||x===6?new k(0,-n,0):ul[x]<0?d.clone():d.clone().sub(i[ul[x]])),o=(d,x)=>new Ye().setFromUnitVectors(Lh,e[x].clone().sub(e[d]).normalize()),l={3:o(3,4),4:o(4,5),5:o(6,7),6:o(7,8)},c=i.map((d,x)=>new jt().compose(d,l[x]??new Ye,$w).invert()),h=(d,x)=>{const[v,g,p]=ab(en(s).geo,x).map(w=>w.sub(i[x]));return{hip:r[d],thigh:r[d+1],shin:r[x],heel:v,toe:g,mid:p}},f={legs:[h(7,11),h(9,12)],hips:r[0],tall:i[7].y},u={rest:r,inverse:c,arm:[n,a+Zw],mid:(e[3].y+e[6].y)/2,pair:f};return $d.set(s,u),u}const Qd=new Map;function Jd(s){let t=Qd.get(s);t||(t={geo:vl(s,vp(1.12)),mat:xu(en(s).map,{rough:.5,metal:.25,solid:!0})},Qd.set(s,t));const e=new pe(t.geo,t.mat);return e.castShadow=!0,e.frustumCulled=!1,e}let dc=null;function tf(s){dc??={geo:new na(6).box(.13,.035,1.75,15906353,0,.03,.08).box(.13,.03,.34,15906353,0,.1,1.08,{rx:-.45}).box(.14,.05,.3,2832970,0,.05,0).geometry(),mat:sa()};const t=new pe(dc.geo,dc.mat);return t.position.set(s*.2,0,0),t.castShadow=!0,t}let wo=null;function ob(s){if(!wo){const e=new na(9);for(const i of[-1,0,1])e.cyl(.012,.002,.3,14673646,Math.sin(i*.26)*.15,-Math.cos(i*.26)*.15,0,{rz:i*.26});wo={geo:e.geometry(),mat:sa()}}const t=new pe(wo.geo,wo.mat);return t.position.set(0,-s,0),t.castShadow=!0,t.frustumCulled=!1,t}const lb={heap:"heap",hull:"hull",snowball:"snowball"},fc=1.88,cb=(s,t,e)=>s==="person"||s==="turned"?me[t].body:s==="crawler"?["walker1","walker2","walker3"][e%3]:s==="walker"?["walker1","walker2","walker3"][e%3]:s;class pc{constructor(t,e,i){this.kind=t,this.cls=e;const n=cb(t,e,i),a=en(n),r=this.look,o=lb[t];if(this.tall=a.hi[1]*1.12+(t==="snowball"?fc:.4),this.wide=Math.max(a.hi[0],a.hi[2],-a.lo[0],-a.lo[2])+.7,o){const c=new pe(a.geo,this.mat=Gw(a.map,r,o));c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,t==="snowball"&&(c.position.y=fc),t==="hull"&&(r.glow.value=.8),this.root.add(c);return}const l=this.rig=rb(n);if(l.rest.forEach(c=>{const h=new Km;h.position.copy(c),this.bones.push(h)}),this.soul=new jw(n,this.root,r),t!=="crawler"&&t!=="skier"){const c=me[e].gait,h=l.pair.tall;this.legs=new pw(l.pair,t==="person"?{lift:h*.2*c.step,bounce:c.bob*.6,stride:2*Math.PI/c.stride,pace:4.5}:{lift:h*(t==="runner"?.28:t==="climber"||t==="stilt"?.14:.09),bounce:t==="runner"?.06:.03})}if(t==="walker"||t==="crawler"||t==="runner"||t==="surfer"||t==="skier"){const c=h=>(i*h+7)%17/16;r.tint.value.set((c(5)-.5)*(t==="runner"?.2:t==="surfer"?.9:t==="skier"?1.1:.55),.75+c(11)*.35,.98+c(3)*.3),this.root.scale.setScalar(.93+c(7)*.16)}if(t==="bloat"&&(r.glow.value=.9),t==="diver"&&(r.glow.value=.7),t==="skier"&&(this.skis=[tf(1),tf(-1)],this.root.add(...this.skis)),t==="turned"&&(r.rot.value=1),t==="crawler")for(const c of[7,9])this.bones[c].scale.setScalar(.02);if(t==="person"){r.tint.value.set(0,1.08,1.22);const c=me[e].hold.gun;c&&(this.held=Jd(c),this.root.add(this.held)),e==="needles"&&(this.pins=[6,4].map(h=>{const f=ob(l.arm[1]-.02);return this.hang(f,h),f}))}this.bend()}root=new gn;tall;wide;bones=[];look=Ow();flash=this.look.flash;dead=this.look.dead;twin=!1;phase=Math.random()*6.28;rig=null;mat=null;held=null;other=null;shift=0;soul=null;lie=ul.map(()=>new jt);hung=[];skis=[];pins=[];roll=0;left=!1;lastKick=0;legs=null;get landed(){return this.legs&&this.root.visible?this.legs.landed:null}hang(t,e){t.updateMatrix(),t.matrixAutoUpdate=!1,this.hung.push({it:t,bone:e,at:t.matrix.clone()}),this.root.add(t)}wear(t){if(!this.rig)return;const e=document.createElement("canvas"),i=e.getContext("2d"),n=(h,f)=>{i.font=`${h} ${f}px 'Barlow Condensed',sans-serif`};e.width=256,e.height=200,i.fillStyle="#1763b8",i.fillRect(0,0,256,200),i.fillStyle="#fffdf6",i.fillRect(8,48,240,144),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fffdf6",n(700,34),i.fillText(tt("Hello, I am").toUpperCase(),128,26),i.fillStyle="#1c2a3a",n(800,74),t.split(" ").forEach((h,f)=>i.fillText(h,128,86+f*68,226));const a=new f0(e);a.colorSpace=Ci,a.anisotropy=4;const r=en(me[this.cls].body).geo.getAttribute("position"),o=this.rig.rest[0].clone().add(this.rig.rest[1]),l=o.y+.16;let c=.1;for(let h=0;h<r.count;h++)Math.abs(r.getX(h))<.16&&Math.abs(r.getY(h)-l)<.12&&(c=Math.max(c,r.getZ(h)));this.badge=new pe(new Vn(.46,.36,.015),new Ds({map:a,roughness:.5,emissive:16777215,emissiveMap:a,emissiveIntensity:.25})),this.badge.position.set(0,l-o.y,c+.05-o.z),this.badge.rotation.x=-.12,this.badge.castShadow=!0,this.hang(this.badge,1),this.bend()}badge=null;turn(t,e,i=0,n=0){this.bones[t].rotation.set(e,i,n)}reach(t,e,i,n,a){const[r,o]=this.rig.arm,l=tb.copy(this.rig.rest[t]).applyMatrix4(n),c=eb.copy(e).sub(l),h=Math.min(c.length(),(r+o)*.995);c.normalize();const f=(r*r-o*o+h*h)/(2*h),u=Math.sqrt(Math.max(0,r*r-f*f)),d=ib.copy(i).addScaledVector(c,-i.dot(c)).normalize(),x=sb.copy(l).addScaledVector(c,f).addScaledVector(d,u),v=nb.copy(l).addScaledVector(c,h);qd.setFromRotationMatrix(n).invert();const g=uc.setFromUnitVectors(Lh,l.subVectors(x,l).normalize()),p=Qw.setFromUnitVectors(Lh,v.sub(x).normalize());this.bones[t+1].quaternion.slerp(g.clone().invert().multiply(p),a),this.bones[t].quaternion.slerp(qd.multiply(g),a)}muzzle(t,e=!1){const i=e&&this.other?this.other:this.held;return this.root.updateMatrixWorld(),i?i.localToWorld(t.set(...me[this.cls].hold.muzzle)):this.root.localToWorld(t.set(0,1.35,.95))}pose(t,e){const i=this.kind,n=performance.now()/1e3+this.phase;if(this.phase+=t*e.speed*(i==="stilt"?1.7:i==="person"?me[this.cls].gait.stride:2.5),!this.root.visible&&!e.fall&&i!=="person"&&i!=="snowball"){this.legs?.forget();return}this.move(t,n,e),this.soul&&this.bend()}bend(){this.bones.forEach((t,e)=>{const i=this.lie[e],n=ul[e];t.updateMatrix(),n<0?i.copy(t.matrix):i.multiplyMatrices(this.lie[n],t.matrix),this.soul.bone(e,cc.multiplyMatrices(i,this.rig.inverse[e]))});for(const t of this.hung)t.it.matrix.multiplyMatrices(this.lie[t.bone],t.at)}move(t,e,i){const n=this.kind,a=this.phase,r=Math.min(1,i.speed/2.2),o=i.fall??0,l=i.swing??0,c=me[this.cls].gait;if(n==="snowball"){this.roll+=i.speed*t/fc;const p=this.root.children[0];p.rotation.set(this.roll,0,0),p.scale.setScalar(1-o*.4);return}if(n==="hull"){this.look.sway.value.set(e,a,l,o),this.root.children[0].rotation.set(l*.16,Math.sin(a*.3)*.08,Math.sin(a*.75)*.06);return}if(me[this.cls].body==="azul"&&this.look.sway.value.set(o||i.cower?0:r,e,0,0),n==="heap"){this.look.sway.value.set(e,a,l,o),this.root.children[0].rotation.set(l*.24,Math.sin(a*.35)*.3,Math.sin(a*.9)*.07);return}const h=this.bones,f=this.rig,u=f.rest[0].y,d=this.turn.bind(this),x=this.legs&&!o&&!i.stuck&&!i.cower?this.legs:null;x?x.step(t,this.root,i.speed===0):this.legs?.forget();const v=x?x.s:Math.sin(a),g=x?Math.sqrt(Math.max(0,1-v*v)):Math.cos(a);if(h[0].position.y=u,n==="crawler"){h[0].position.y=.2,d(0,1.32),d(1,-.12+l*-.5,0,v*.16),d(2,-.95),d(3,-2.5+v*.7-l*.4,0,.3),d(4,-.5-g*.4),d(5,-2.5-v*.7-l*.4,0,-.3),d(6,-.5+g*.4),o&&(h[0].position.y=.2-o*.05);return}if(n==="skier"){const p=Math.sin(a*.9),w=l*1.1;h[0].position.y=u-.2+Math.abs(p)*.03,d(0,.5,0,p*.1),d(1,.25-w*.5,p*.1),d(2,-.62-w*.2,0,Math.sin(e*2.3)*.14),d(7,-1.05,0,.05),d(8,1.05),d(9,-1.05,0,-.05),d(10,1.05),d(3,-.9+p*.7-w*1.2,0,.3),d(4,-.5),d(5,-.9+p*.7-w*1.2,0,-.3),d(6,-.5);for(const m of this.skis)m.position.y=.02+o*.3,m.rotation.x=-o*.9}if(n!=="skier"&&!x)for(let p=7;p<13;p++)h[p].quaternion.slerp(uc.identity(),1-Math.exp(-t*14));if(n!=="skier")if(n==="person")this.person(i,r,v,g,e,x,t);else if(n==="stilt"){const p=l>0?Math.sin(Math.min(1,l)*Math.PI*.5):0;this.hips(x,t,.12,0,0),d(1,.3-p*.6,0,v*.07),this.square(x,v,r),d(2,-.35+Math.sin(e*3.1)*.1,Math.sin(e*1.3)*.4,Math.sin(e*7)*.05),d(3,-.45+v*.35-p*2.1,0,.16),d(4,-.35-p*.3),d(5,-.45-v*.35-p*2.1,0,-.16),d(6,-.35-p*.3)}else{const p=n==="runner",w=n==="bloat"?.55:n==="diver"||n==="climber"?.32:n==="turned"?.1+c.splay:.1,m=p?-.6:n==="bloat"?-.7:n==="climber"?-.35+v*.3*r:n==="diver"?-.8:-1.15,b=l*(n==="climber"?2.1:.75);this.hips(x,t,p?.35:.08,v,.09),d(1,(p?.35:.2)-b*.5,Math.sin(e*.9)*.15,v*.1),this.square(x,v,r),d(2,-.12-b*.2,0,.16+Math.sin(e*1.7)*.12),d(3,m+Math.sin(e*1.4)*.16+(p?v*1.1:0)-b,0,w),d(4,-.35),d(5,m*.85+Math.sin(e*1.1+2)*.16-(p?v*1.1:0)-b,0,-w),d(6,-.45)}if(i.stuck&&!o){const p=i.stuck,w=Math.abs(Math.sin(e*7.5)),m=Math.sin(e*5.1),b=l*.75;h[0].position.y=u-.09*p,d(0,(.16+.2*w)*p,m*.22*p,m*.1*p),d(1,(.3+.42*w)*p-b*.5,m*.4*p,0),d(2,(-.5-.25*w)*p,-m*.3*p,m*.35*p),d(3,(-1.35-.55*w)*p-b,0,.3+m*.25*p),d(4,-.5+.4*w),d(5,(-1.75+.55*w)*p-b,0,-.3+m*.25*p),d(6,-.1-.4*w),d(7,(-.55-.2*w)*p,0,.16),d(8,.32*p),d(9,(.2-.2*w)*p,0,-.16),d(10,.22*p)}if(o){const p=1-(1-o)**3,w=i.side??1;h[0].position.y=u*(1-p)+(n==="bloat"?.4:.2)*p,h[0].rotation.set(-1.5*p,0,w*.35*p),d(3,-.6*p,0,1.5*p),d(4,-.5*p),d(5,-.3*p,0,-1.1*p),d(6,-.4*p),d(7,-.5*p,0,.25*p),d(8,.9*p),d(9,.1*p,0,-.2*p),d(2,-.3*p,.6*p,0)}}hips(t,e,i,n,a,r=0){const o=this.bones;if(!t){this.turn(0,i,0,n*a);return}const l=(c,h)=>Math.max(-h,Math.min(h,c));mw(o[0].quaternion,i+l(t.pull.z*.008,.13),r+l(t.pull.x*.009,.15),t.turn-n*Zd,n*a),t.stand(e,o[0],o)}square(t,e,i){t&&this.bones[1].quaternion.premultiply(uc.setFromAxisAngle(qw,-t.turn+e*Zd*(1+i*.5)))}person(t,e,i,n,a,r,o){const l=this.bones,c=this.rig,{gait:h,hold:f}=me[this.cls],u=t.kick??0,d=t.cower??0,x=1-e,v=this.turn.bind(this);this.shift+=((t.aim??0)-this.shift)*.25;const g=this.shift,p=r?.way??{x:0,z:1},w=h.lean*e*(p.z>0?.4+.6*p.z:.4+.3*p.z),m=h.lean*e*p.x*.7;if(this.hips(r,o,w+d*.25,i,h.roll*e,m),v(1,.04-u*.1+d*.45+Math.sin(a*1.9)*.02*x,f.twist*g*(this.twin?0:1)+i*.12*e*(1-g),-i*h.roll*.5*e),this.square(r,i,e*(1-g)),v(2,-.06-w*.9+d*.35+Math.abs(n)*h.nod*e,-f.twist*g*(this.twin?0:.9)+Math.sin(a*.7)*.25*x*(1-g),Math.sin(a*1.1)*h.nod*.4*x),v(3,i*.85*e-.05-d*2.2,0,h.splay+.05*x),v(4,-.3-.75*e-d),v(5,-.3-d*2.2,0,-h.splay),v(6,-.5-d),d&&(l[0].position.y=c.rest[0].y*(1-d*.42),v(7,-1.35*d),v(8,1.9*d),v(9,-.9*d),v(10,1.9*d)),!f.gun){this.guard(g,u,e,i,d||(t.fall??0),w,m);return}const b=this.held;if(this.twin&&!this.other&&(this.other=Jd(f.gun),this.root.add(this.other)),b.visible=!d&&!t.fall,this.other&&(this.other.visible=b.visible),!b.visible)return;l[0].updateMatrix(),l[1].updateMatrix();const A=cc.multiplyMatrices(l[0].matrix,l[1].matrix),y=c.mid+l[0].position.y-c.rest[0].y-Math.sin(w)*.08,M=Math.sin(w)*c.mid*.45,_=(L,N)=>{const[U,P,B]=f.up,[W,J,X]=f.low,Q=(Z,at)=>at+(Z-at)*g;L.position.set(Q(U[0],W[0])*N+Math.sin(m)*c.mid*.45,y+Q(U[1],W[1])+i*.02*e,Q(U[2],W[2])+M-u*.09),L.quaternion.setFromEuler(Jw.set(Q(P,J)-u*.22,Q(B,X)*N,0,"YXZ")),L.updateMatrix(),hc.copy(L.matrix)};_(b,1);const R=Hn().set(-.55,-1,-.25);this.reach(5,f.hand?Hn().set(...f.hand).applyMatrix4(hc):b.position.clone(),R,A.clone(),1),f.fore?this.reach(3,Hn().set(...f.fore).applyMatrix4(hc),R.set(.5,-1,-.1),A.clone(),f.lone?Math.min(1,g*1.25):1):this.twin&&(_(this.other,-1),this.reach(3,this.other.position.clone(),R.set(.55,-1,-.25),A.clone(),1))}guard(t,e,i,n,a,r,o){const l=this.bones,c=this.rig,h=me[this.cls].hold;if(e>this.lastKick+.3&&(this.left=!this.left),this.lastKick=e,this.pins.forEach((g,p)=>{g.visible=!a&&!(e>.35&&p===1===this.left)}),a)return;const f=Math.sin(Math.min(1,e)*Math.PI*.5),u=(this.left?-1:1)*f*.7;l[1].rotation.y+=u*t,l[0].updateMatrix(),l[1].updateMatrix();const d=cc.multiplyMatrices(l[0].matrix,l[1].matrix).clone(),x=c.mid+l[0].position.y-c.rest[0].y-Math.sin(r)*.08,v=Math.sin(r)*c.mid*.45;for(const g of[1,-1]){const p=g===1!==this.left?f:0,[w]=h.up,[m]=h.low,b=(y,M)=>M+(y-M)*t,A=Hn().set(b(w[0],m[0])*g*(1-p*.75)+Math.sin(o)*c.mid*.45,x+b(w[1],m[1])+n*g*.05*i+p*.12,b(w[2],m[2]+n*g*.22*i)+v+p*.52);this.reach(g===1?5:3,A,Hn().set(-.8*g,-.8,-.2),d,1)}}dispose(){this.mat?.dispose(),this.badge&&(this.badge.material.map?.dispose(),this.badge.material.dispose(),this.badge.geometry.dispose()),this.soul?.leave(),this.root.removeFromParent()}}const ef=10,hb=.35,ub={life:'<path d="M50 86C20 64 10 48 10 33c0-13 9-21 20-21 9 0 16 5 20 13 4-8 11-13 20-13 11 0 20 8 20 21 0 15-10 31-40 53Z"/>',patch:'<path d="M38 10h24v28h28v24H62v28H38V62H10V38h28Z"/>',rate:'<path d="M12 86V38c0-10 4-18 10-24 6 6 10 14 10 24v48ZM40 86V38c0-10 4-18 10-24 6 6 10 14 10 24v48ZM68 86V38c0-10 4-18 10-24 6 6 10 14 10 24v48Z"/>',range:'<path fill-rule="evenodd" d="M4 50c12-20 28-30 46-30s34 10 46 30C84 70 68 80 50 80S16 70 4 50Zm46 18a18 18 0 1 0 0-36 18 18 0 0 0 0 36Zm0-9a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z"/>',hard:'<path d="M52 6c4 18 28 28 28 54 0 20-13 34-30 34S20 80 20 61c0-13 7-20 12-29 3 7 6 10 10 12 1-14 2-26 10-38Z"/>',legs:'<path d="M30 8h26l2 40 30 14c5 3 6 8 6 16H22c0-20 8-40 8-70ZM22 84h72v8H22ZM4 30h16v7H4ZM0 46h18v7H0ZM4 62h12v7H4Z"/>',steady:'<path d="M46 4h8v18a29 29 0 0 1 24 24h18v8H78a29 29 0 0 1-24 24v18h-8V78a29 29 0 0 1-24-24H4v-8h18a29 29 0 0 1 24-24Zm4 27a19 19 0 1 0 0 38 19 19 0 0 0 0-38Z" fill-rule="evenodd"/>',streak:'<path d="M10 78 34 46 50 60 78 22l-14-2 6-12 30 6-6 30-12-5-30 42-16-14-16 22Z"/>',second:'<path d="M50 90a40 40 0 1 1 34-61l10-8v32H62l11-11a27 27 0 1 0 4 22h13a40 40 0 0 1-40 26Z"/>',magnet:'<path d="M10 10h24v40a16 16 0 0 0 32 0V10h24v40a40 40 0 0 1-80 0ZM10 10h24v14H10Z"/>'};class db{constructor(t,e){this.el=t,this.done=e,addEventListener("keydown",i=>{if(!(this.el.hidden||i.repeat)){if(i.code==="ArrowLeft"||i.code==="KeyA")this.mark(this.choice-1);else if(i.code==="ArrowRight"||i.code==="KeyD")this.mark(this.choice+1);else if(i.code==="Enter"||i.code==="Space"||i.code==="NumpadEnter")this.take(this.choice);else if(/^(Digit|Numpad)[123]$/.test(i.code))this.take(Number(i.code.slice(-1))-1);else return;i.preventDefault()}})}choice=1;since=0;show(t,e,i=!1){this.since=performance.now()/1e3,this.el.hidden=!1,this.write=()=>this.draw(t,e,i),this.write(),this.mark(1)}again(){this.el.hidden||(this.write?.(),this.mark(this.choice))}wait(t){this.since+=t}write=null;draw(t,e,i){this.el.innerHTML=`<h2>${tt(i?"Supplies. Pick one more":"Pick one")}</h2><div class="hand"></div>`,t.forEach((n,a)=>{const r=document.createElement("button"),o=e[n.id]??0,l=n.cls?me[n.cls]:null,c=n.mate?me[n.mate]:null,{name:h,text:f}=P0(n);(c||n.place)&&(r.className="rare"),r.innerHTML=`<span class="art${c?" two":""}">${n.cls?[n.cls,n.mate].map(u=>u?`<img alt="" src="${ou(u)}">`:"").join(""):`<svg viewBox="0 0 100 100" aria-hidden="true">${ub[n.id]??""}</svg>`}</span>
        <small>${l&&c?tt("{a} and {b}",{a:l.name,b:c.name}):l&&n.place?`${l.name}, ${Li(n.place).at}`:l?`${l.name}, ${gh(n.cls)}`:tt("Everyone")}</small><strong>${h}</strong><em>${f}</em>
        <span class="had">${n.max<9?Array.from({length:n.max},(u,d)=>`<i class="${d<o?"in":d===o?"next":""}"></i>`).join(""):""}</span><span class="wait"></span>`,r.addEventListener("click",()=>this.take(a)),r.addEventListener("pointerenter",u=>{u.pointerType==="mouse"&&this.mark(a)}),this.el.lastElementChild.append(r)})}hide(){this.el.hidden=!0}mark(t){this.choice=Math.max(0,Math.min(2,t)),this.el.querySelectorAll("button").forEach((e,i)=>e.classList.toggle("on",i===this.choice))}get open(){return performance.now()/1e3-this.since}take(t){this.el.hidden||this.open<hb||(this.hide(),this.done(t))}step(){if(this.el.hidden)return;const t=ef-this.open,e=this.el.querySelector(".on .wait");this.el.querySelectorAll(".wait").forEach(i=>{i.style.transform=`scaleX(${i===e?Math.max(0,t/ef):0})`}),t<=0&&this.take(this.choice)}}function fb(s){return!1}const bo={name:"Eco",url:"https://patch.gg/games/borderless/eco",art:'<svg viewBox="0 0 120 100" aria-hidden="true"><rect width="120" height="100" fill="#03060f"/><circle cx="58" cy="58" r="26" fill="#123a5c" opacity=".55"/><g fill="none" stroke-linecap="round"><path d="M22 104C30 82 14 70 24 52S30 22 52 14s36 4 42 22-6 26 2 40 4 20 2 28" stroke="#7fe3f5" stroke-width="2.4"/><path d="M41 80c4-10 8-6 14-17" stroke="#eef8fb" stroke-width="2"/><circle cx="60" cy="56" r="17" stroke="#7fe3f5" stroke-width="1.2" opacity=".6"/><circle cx="60" cy="56" r="26" stroke="#7fe3f5" stroke-width="1" opacity=".3"/></g><ellipse cx="60" cy="56" rx="7" ry="5" transform="rotate(-38 60 56)" fill="#eef8fb"/></svg>'},pb=.7,mb={stops:"More stops",dead:"New enemies",cards:"New cards",line:"A line of my own"};class gb{constructor(t,e){this.el=t,this.host=e,addEventListener("keydown",i=>{if(!this.open||i.ctrlKey||i.metaKey||i.altKey||i.target instanceof HTMLTextAreaElement)return;const n=i.code==="ArrowUp"||i.code==="KeyW"||i.code==="ArrowLeft"||i.code==="KeyA",a=i.code==="ArrowDown"||i.code==="KeyS"||i.code==="ArrowRight"||i.code==="KeyD";if(n||a)this.move(a?1:-1);else if((i.code==="Enter"||i.code==="NumpadEnter"||i.code==="Space")&&!i.repeat)this.take(this.on);else return;i.preventDefault()}),t.addEventListener("keydown",i=>{i.target instanceof HTMLTextAreaElement&&(i.stopPropagation(),(i.key==="Escape"||i.key==="Tab")&&(i.preventDefault(),i.target.blur(),this.move(i.key==="Tab"&&i.shiftKey?-1:1)))}),t.addEventListener("input",i=>{i.target instanceof HTMLTextAreaElement&&(this.text=i.target.value,this.ready())}),t.addEventListener("pointerover",i=>{const n=i.target.closest("[data-do]");n&&i.pointerType==="mouse"&&this.open&&this.mark(n.dataset.do)}),t.addEventListener("focusin",i=>{const n=i.target.closest("[data-do]");n&&this.open&&this.mark(n.dataset.do)}),t.addEventListener("click",i=>{const n=i.target.closest("button[data-do]");n&&this.open&&this.take(n.dataset.do)})}end=null;view="end";on="again";since=0;picks=new Set;text="";wish="no";copied=!1;get open(){return!!this.end}show(t){this.end=t,this.view="end",this.on="again",this.wish="no",this.copied=!1,this.text="",this.picks.clear(),this.since=performance.now(),this.el.className="final",this.el.hidden=!1,this.draw(),this.el.scrollTop=0}close(){this.end=null,this.el.className="",this.el.hidden=!0}again(){this.open&&this.draw()}step(){if(!this.open)return;const t=this.host.nudge();t==="take"?this.take(this.on):t&&this.move(t)}get doors(){return[...this.el.querySelectorAll("[data-do]")]}mark(t){this.on=t;for(const e of this.doors)e.classList.toggle("pick",e.dataset.do===t)}move(t){const e=this.doors,i=e.findIndex(a=>a.dataset.do===this.on),n=e[(i+t+e.length)%e.length];this.mark(n.dataset.do),n.focus({preventScroll:!0}),n.scrollIntoView({block:"nearest"}),this.host.tick()}take(t){if(performance.now()-this.since<pb*1e3)return;const{account:e}=this.host;if(t==="again")this.host.again();else if(t==="join")e.join("trip_end");else if(t==="wish")this.wish!=="sent"&&this.turn("wish","stops");else if(t==="end")this.turn("end","wish");else if(t==="text")this.el.querySelector("textarea")?.focus();else if(t==="send")this.send();else if(t==="eco")e.track("other_game",{game:"eco"}),fb()||navigator.clipboard?.writeText(bo.url).then(()=>{this.copied=!0,this.draw()},()=>{});else if(vh.includes(t)){const i=t;this.picks.delete(i)||this.picks.add(i),this.draw()}}turn(t,e){this.view=t,this.on=e,this.draw(),this.el.scrollTop=0}get said(){return this.picks.size>0||!!this.text.trim()}ready(){this.el.querySelector("[data-do=send]").disabled=!this.said||this.wish==="going"}async send(){if(!this.said||this.wish==="going")return;const t=this.end;this.wish="going",this.draw();const e=await this.host.account.wish([...this.picks],this.text.trim(),{lang:zr(),score:t.run.score});this.end===t&&(this.wish=e?"sent":"failed",e?this.turn("end","again"):this.draw())}draw(){const t=this.el.querySelector("textarea"),e=document.activeElement===t,i=t?.selectionStart??0;this.el.innerHTML=this.view==="end"?this.last():this.ask(),this.mark(this.doors.some(a=>a.dataset.do===this.on)?this.on:"again"),this.view==="wish"&&this.ready();const n=this.el.querySelector("textarea");n&&e&&(n.focus(),n.setSelectionRange(i,i))}last(){const{run:t,crew:e,rows:i,earned:n}=this.end,{account:a,face:r}=this.host,o=i(),l=a.open&&!!a.world,c=e.map(h=>`<img alt="" src="${r(h)}">`).join("");return`<div class="trip">
        <h2>${tt("End of the line")}</h2>
        <div class="big">${ai(t.score)}</div>
        ${Ga(t,o.rank?tt("Number {n} on the board",{n:ai(o.rank)}):tt("Not on the board"))}
        ${ap(t.road)}
        <div class="crew all">${c}</div>
        ${ru(n)}
      </div>
      <div class="next">
        <div class="records"><h3>${tt("How far everybody got")}${l?"":`<small>${tt("On this browser")}</small>`}</h3>${rp(o.rows,r,5,o.me)}</div>
        <button data-do="again" class="main">${tt("Play again")}</button>
        ${a.open&&!a.known?`<button data-do="join">${tt("Sign in to keep your badges")}</button>`:""}
        ${a.open?`<button data-do="wish">${tt(this.wish==="sent"?"Got it. Thank you!":"What do you want in the game?")}</button>`:""}
        ${a.open?`<button data-do="eco" class="eco">${bo.art}<span><small>${tt("Another game by {who}",{who:"Sint.fyi"})}</small><b>${bo.name}</b>${tt("One in 250 million")}${`<em>${this.copied?tt("Address copied"):bo.url.replace("https://","")}</em>`}</span></button>`:""}
        ${a.known?`<p class="kept">${a.name?tt("Kept in your account, {name}",{name:a.name}):tt("Kept in your account")}</p>`:""}
      </div>`}ask(){return`<div class="wish"><h2>${tt("What do you want in the game?")}</h2>
      <div class="picks">${vh.map(t=>`<button data-do="${t}" aria-pressed="${this.picks.has(t)}">${tt(mb[t])}</button>`).join("")}</div>
      <textarea data-do="text" rows="3" maxlength="400" placeholder="${tt(this.picks.has("line")?"Write the line, and who says it":"Write it here, if you like")}">${this.text.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea>
      ${this.wish==="failed"?`<p class="bad">${tt("It did not go through. Try again")}</p>`:""}
      <button data-do="send" class="main">${tt(this.wish==="going"?"Sending":"Send")}</button>
      <button data-do="end">${tt("Back")}</button></div>`}}class xb extends Ge{constructor(t=new pe,e=new k,i=new ci,n=new k(1,1,1)){super();const a=[],r=[],o=[],l=new k,c=new $t().getNormalMatrix(t.matrixWorld),h=new jt;h.makeRotationFromEuler(i),h.setPosition(e);const f=new jt;f.copy(h).invert(),u(),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(o,2)),r.length>0&&this.setAttribute("normal",new ue(r,3));function u(){let g=[];const p=new k,w=new k,m=t.geometry,b=m.attributes.position,A=m.attributes.normal;if(m.index!==null){const y=m.index;for(let M=0;M<y.count;M++)p.fromBufferAttribute(b,y.getX(M)),A?(w.fromBufferAttribute(A,y.getX(M)),d(g,p,w)):d(g,p)}else{if(b===void 0)return;for(let y=0;y<b.count;y++)p.fromBufferAttribute(b,y),A?(w.fromBufferAttribute(A,y),d(g,p,w)):d(g,p)}g=x(g,l.set(1,0,0)),g=x(g,l.set(-1,0,0)),g=x(g,l.set(0,1,0)),g=x(g,l.set(0,-1,0)),g=x(g,l.set(0,0,1)),g=x(g,l.set(0,0,-1));for(let y=0;y<g.length;y++){const M=g[y];o.push(.5+M.position.x/n.x,.5+M.position.y/n.y),M.position.applyMatrix4(h),a.push(M.position.x,M.position.y,M.position.z),M.normal!==null&&r.push(M.normal.x,M.normal.y,M.normal.z)}}function d(g,p,w=null){p.applyMatrix4(t.matrixWorld),p.applyMatrix4(f),w?(w.applyNormalMatrix(c),g.push(new mc(p.clone(),w.clone()))):g.push(new mc(p.clone()))}function x(g,p){const w=[],m=.5*Math.abs(n.dot(p));for(let b=0;b<g.length;b+=3){let A=0,y,M,_,R;const L=g[b+0].position.dot(p)-m,N=g[b+1].position.dot(p)-m,U=g[b+2].position.dot(p)-m,P=L>0,B=N>0,W=U>0;switch(A=(P?1:0)+(B?1:0)+(W?1:0),A){case 0:{w.push(g[b]),w.push(g[b+1]),w.push(g[b+2]);break}case 1:{if(P&&(y=g[b+1],M=g[b+2],_=v(g[b],y,p,m),R=v(g[b],M,p,m)),B){y=g[b],M=g[b+2],_=v(g[b+1],y,p,m),R=v(g[b+1],M,p,m),w.push(_),w.push(M.clone()),w.push(y.clone()),w.push(M.clone()),w.push(_.clone()),w.push(R);break}W&&(y=g[b],M=g[b+1],_=v(g[b+2],y,p,m),R=v(g[b+2],M,p,m)),w.push(y.clone()),w.push(M.clone()),w.push(_),w.push(R),w.push(_.clone()),w.push(M.clone());break}case 2:{P||(y=g[b].clone(),M=v(y,g[b+1],p,m),_=v(y,g[b+2],p,m),w.push(y),w.push(M),w.push(_)),B||(y=g[b+1].clone(),M=v(y,g[b+2],p,m),_=v(y,g[b],p,m),w.push(y),w.push(M),w.push(_)),W||(y=g[b+2].clone(),M=v(y,g[b],p,m),_=v(y,g[b+1],p,m),w.push(y),w.push(M),w.push(_));break}}}return w}function v(g,p,w,m){const b=g.position.dot(w)-m,A=p.position.dot(w)-m,y=b/(b-A),M=new k(g.position.x+y*(p.position.x-g.position.x),g.position.y+y*(p.position.y-g.position.y),g.position.z+y*(p.position.z-g.position.z));let _=null;return g.normal!==null&&p.normal!==null&&(_=new k(g.normal.x+y*(p.normal.x-g.normal.x),g.normal.y+y*(p.normal.y-g.normal.y),g.normal.z+y*(p.normal.z-g.normal.z))),new mc(M,_)}}}class mc{constructor(t,e=null){this.position=t,this.normal=e}clone(){const t=this.position.clone(),e=this.normal!==null?this.normal.clone():null;return new this.constructor(t,e)}}const nf=["M62 30C50 8 8 10 12 36C16 60 66 52 62 84C58 112 10 108 8 84 M90 50L88 104 M92 24L92 25 M114 50L112 104 M113 68C126 44 152 46 150 70L148 104 M182 22L178 92C178 106 190 106 198 98 M164 50L202 48","M222 102L222 103 M272 30C262 12 246 20 246 40L242 106 M230 58L266 56 M284 54L300 92 M322 52L296 122C292 132 282 134 276 128 M344 52L342 104 M346 28L346 29"];function Mb(s){const t=document.createElement("canvas"),e=t.getContext("2d");t.width=512,t.height=192;const i=(r,o,l,c,h=.62,f=.75)=>{e.save(),e.translate(20+o,4+l),e.scale(1.3,1.3),e.lineCap=e.lineJoin="round",e.strokeStyle=r,e.lineWidth=c,e.stroke(new Path2D(nf[0])),e.globalAlpha=f,e.lineWidth=c*h,e.stroke(new Path2D(nf[1])),e.restore()},n=(r,o,l=.62,c=100)=>{e.fillStyle=r,e.textBaseline="middle",e.font=`800 ${o}px 'Barlow Condensed',sans-serif`;const h=e.measureText("Sint").width;e.font=`600 ${o}px 'Barlow Condensed',sans-serif`;const f=(512-h-e.measureText(".fyi").width)/2;e.globalAlpha=l,e.fillText(".fyi",f+h,c),e.globalAlpha=1,e.font=`800 ${o}px 'Barlow Condensed',sans-serif`,e.fillText("Sint",f,c)};if(s==="sand"?(i("#fff3da",2,4,15),i("#7c5734",0,0,13)):s==="snow"?(i("#ffffff",2,4,17),i("#7f9cc9",0,0,14)):s==="spray"?(e.shadowColor="#2f86ea",e.shadowBlur=10,i("#1f74dc",0,0,14,.62,.8)):s==="plate"?(e.fillStyle="#f3efe0",e.beginPath(),e.roundRect(6,6,500,180,26),e.fill(),e.strokeStyle="#1c2a3a",e.lineWidth=9,e.stroke(),n("#1c2a3a",172,.6,104)):n(s==="navy"?"#1c3f6e":"#f4f1e6",190),s==="paint"||s==="white"){e.globalCompositeOperation="destination-out";let r=7;const o=()=>(r=r*16807%2147483647)/2147483647;for(let l=0;l<(s==="paint"?900:260);l++)e.globalAlpha=.25+o()*.6,e.beginPath(),e.ellipse(o()*512,o()*192,1+o()*7,1+o()*3,o()*3,0,7),e.fill()}const a=new f0(t);return a.colorSpace=Ci,a.anisotropy=8,a}const sf=new Map;function _p(s){let t=sf.get(s);return t||(t=jn(new $a({map:Mb(s),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,opacity:s==="paint"?.7:s==="sand"||s==="snow"?.8:.92}),{key:"mark"}),sf.set(s,t)),t}const Ep={sedan:[{ink:"plate",from:"x",at:[0,.62],wide:.62},{ink:"plate",from:"-x",at:[0,.62],wide:.62}],pickup:[{ink:"plate",from:"x",at:[0,.66],wide:.62},{ink:"plate",from:"-x",at:[0,.66],wide:.62}],boat:[{ink:"white",from:"z",at:[1.1,.75],wide:1.3},{ink:"white",from:"-z",at:[1.1,.75],wide:1.3}],boards:[{ink:"navy",from:"z",at:[0,1.2],wide:.5,tilt:1.4}],ruin:[{ink:"spray",from:"z",at:[.35,1.05],wide:2.3,tilt:.05}],cabin:[{ink:"white",from:"z",at:[.8,.8],wide:1,tilt:-.04}],tanker:[{ink:"navy",from:"x",at:[0,1.9],wide:2.4},{ink:"navy",from:"-x",at:[0,1.9],wide:2.4}],crate:[{ink:"white",from:"z",at:[0,.5],wide:.8},{ink:"white",from:"x",at:[0,.5],wide:.8}]},af=new Map;function Tp(s){const t=af.get(s);if(t)return t;const e=rf(s);return af.set(s,e),Cw(s,()=>rf(s).forEach((i,n)=>{const a=e[n]?.geo;a&&(a.dispose(),a.copy(i.geo))})),e}function rf(s){const t=en(s),e=new pe(t.geo,new hs({side:mn})),i=[];e.updateMatrixWorld();for(const n of Ep[s]??[]){const a=n.from==="z"?0:n.from==="-z"?Math.PI:n.from==="x"?Math.PI/2:-Math.PI/2,r=new k(Math.sin(a),0,Math.cos(a)),l=new k(Math.cos(a),0,-Math.sin(a)).clone().multiplyScalar(n.at[0]).setY(n.at[1]).addScaledVector(r,9),c=new n1(l,r.clone().negate(),0,18).intersectObject(e)[0];if(!c){i.push({ink:n.ink,geo:new Ge().setAttribute("position",new ue([],3))});continue}const h=n.wide*192/512;i.push({ink:n.ink,geo:new xb(e,c.point,new ci(0,a,n.tilt??0,"YXZ"),new k(n.wide,h,.5))})}return i}function Ap(s,t){for(const e of Tp(s)){const i=new pe(e.geo,_p(e.ink));i.receiveShadow=!0,i.renderOrder=2,i.frustumCulled=!1,t.add(i)}}const of=8;class vb{group=new gn;sets=new Map;flat=new tn(1,192/512).rotateX(-Math.PI/2);put(t,e,i,n){let a=this.sets.get(t);a||(a=new Oi(e,_p(i),of),a.count=0,a.frustumCulled=!1,a.receiveShadow=!0,a.renderOrder=2,this.sets.set(t,a),this.group.add(a)),a.count<of&&a.setMatrixAt(a.count++,n)}begin(){for(const t of this.sets.values())t.count=0}thing(t,e){Tp(t).forEach((i,n)=>this.put(t+n,i.geo,i.ink,e))}ground(t,e){if(!G2(t.cz)||(t.cx%4+4)%4!==1)return;const i=e==="meadow"?"paint":e==="shore"?"sand":"snow",n=e==="meadow"?3.4:3;this.put(i,this.flat,i,new jt().makeRotationY(e==="meadow"?0:.22).scale(new k(n,1,n)).setPosition(t.cx*16+.6,.035,t.cz*16-(e==="meadow"?2.3:8.3)))}end(){for(const t of this.sets.values())t.visible=t.count>0,t.instanceMatrix.needsUpdate=!0}}const wb=new Set(Object.keys(Ep)),bb={sedan:{max:24,rough:.6,metal:.15},pickup:{max:24,rough:.6,metal:.15},rv:{max:12,rough:.6},pumps:{max:8},oak:{max:60,leaf:2},cypress:{max:60,leaf:1},rocks:{max:60},ruin:{max:14},fence:{max:20},barrel:{max:60,rough:.6,metal:.2},tires:{max:40},crate:{max:40},billboard:{max:6},bones:{max:20},bush:{max:160,leaf:.1},cone:{max:20},palm:{max:60,leaf:3},boat:{max:14,rough:.7},shack:{max:12},tower:{max:8},parasol:{max:36},driftwood:{max:24},boards:{max:16,rough:.5},pine:{max:90,leaf:1.6},snowrock:{max:40},cabin:{max:12},plow:{max:8,rough:.55,metal:.15},sled:{max:16,rough:.5,metal:.1},snowman:{max:20},logs:{max:20}},gc=["bus","sedan","pickup","rv","barrel","crate","tires","cone","fence","billboard","rocks","bush","tent","medkit"],lf={meadow:[...gc,"oak","cypress","ruin","pumps","bones","tanker"],shore:[...gc,"palm","boat","shack","tower","parasol","driftwood","boards"],snow:[...gc,"pine","snowrock","cabin","plow","sled","snowman","logs"]},cf=new Set(["oak","cypress","palm","pine"]),hf=new k(0,1,0);class yb{group=new gn;sets=new Map;shade;marks=new vb;n=new Map;constructor(){this.shade=new Oi(new tn(2,2).rotateX(-Math.PI/2),vu(),420),this.shade.frustumCulled=!1,this.shade.renderOrder=1,this.group.add(this.shade,this.marks.group)}stock(t){for(const e of t){const i=bb[e];if(!i||this.sets.has(e))continue;const n=en(e),a=vl(e),r=new Pr(new Float32Array(i.max*3),3);a.setAttribute("tint",r);const o=new Oi(a,xu(n.map,i),i.max),l={mesh:o,tint:r,max:i.max,at:new Float32Array(i.max*16),hue:new Float32Array(i.max*3),high:n.hi[1],wide:Math.hypot(Math.max(n.hi[0],-n.lo[0]),Math.max(n.hi[2],-n.lo[2]))};o.castShadow=o.receiveShadow=!0,o.customDepthMaterial=Mu,o.frustumCulled=!1,o.count=0;let c=0;o.onBeforeShadow=()=>{c=o.count,o.count=o.userData.cast},o.onAfterShadow=()=>{o.count=c},this.sets.set(e,l),this.group.add(o)}}sift(t){for(const[e,i]of this.sets){const n=this.n.get(e)??0,a=i.mesh.instanceMatrix.array,r=i.tint.array;let o=0,l=0;const c=Array.from({length:n},(h,f)=>{const u=f*16,d=Math.max(Math.hypot(i.at[u],i.at[u+1],i.at[u+2]),Math.hypot(i.at[u+4],i.at[u+5],i.at[u+6]));return t(i.at[u+12],i.at[u+14],i.high*d,i.wide*d)});for(const h of[2,1]){for(let f=0;f<n;f++)c[f]===h&&(a.set(i.at.subarray(f*16,f*16+16),o*16),r.set(i.hue.subarray(f*3,f*3+3),o*3),o++);h===2&&(l=o)}i.mesh.count=l,i.mesh.userData.cast=o,i.mesh.visible=o>0,o&&(i.mesh.instanceMatrix.needsUpdate=i.tint.needsUpdate=!0)}}put(t,e,i,n,a,r,o=0,l=1,c=1,h=0,f=0){const u=this.sets.get(t),d=this.n.get(t)??0;if(!u||d>=u.max)return;const x=Math.cos(e.rot),v=Math.sin(e.rot),g=e.x+i*x+n*v,p=e.z-i*v+n*x,w=typeof r=="number"?[r,r,r]:r,m=new jt().compose(new k(g,-h,p),new Ye().setFromAxisAngle(hf,e.rot+a).multiply(new Ye().setFromEuler(new ci(f,0,f*.7))),new k(...w));m.toArray(u.at,d*16),u.hue.set([o,l,c],d*3),this.n.set(t,d+1),wb.has(t)&&e.seed%3===0&&this.marks.thing(t,m);const b=en(t),A=this.n.get("heap")??0;if(A>=420)return;const y=cf.has(t)?.8:(b.hi[0]-b.lo[0])*.58*w[0],M=cf.has(t)?.8:(b.hi[2]-b.lo[2])*.62*w[2];this.shade.setMatrixAt(A,new jt().compose(new k(g,.02+A%30*6e-4,p),new Ye().setFromAxisAngle(hf,e.rot+a),new k(y+.25,1,M+.25))),this.n.set("heap",A+1)}prop(t){const e=Xn(t.seed),i=e(),n=e(),a=e(),r=i<.5?0:Math.PI,o=(a-.5)*.05;switch(t.kind){case"wreck":this.put(n<.55?"sedan":"pickup",t,0,0,r,1,(a-.5)*2.4,.8+i*.4,.92+n*.2,.04,o);break;case"van":this.put("rv",t,0,0,r,1,0,1,1,.05,o);break;case"barrel":this.put("barrel",t,0,0,i*6,.95,n<.55?0:-.55,1),a<.35&&this.put("barrel",t,.86,.3,i*9,.88,n<.3?-.55:0,.8);break;case"tree":{const l=.84+n*.42;i<.62?this.put("oak",t,0,0,a*6,l,(a-.5)*.28,1,.95+n*.15):this.put("cypress",t,0,0,a*6,[l*.95,l*1.05,l*.95],0,1,1.15),a<.6&&this.put("bush",t,.8,.5,n*6,.55+i*.3,(n-.5)*.4);break}case"rock":this.put("rocks",t,0,0,i*6,.95+n*.18,0,1,1),n<.6&&this.put("bush",t,1.05,.4,a*6,.6,(i-.5)*.4);break;case"crate":this.put("crate",t,0,0,i*6,1);break;case"tires":this.put("tires",t,0,0,i*6,1);break;case"cone":this.put("cone",t,0,0,i*6,1,0,1,1,0,n<.3?1.35:0);break;case"scrub":this.put("bush",t,0,0,i*6,.62+n*.55,(a-.5)*.5-(Yi()==="shore"?.3:0),Yi()==="shore"?.8:1,.95+i*.2),a<.5&&this.put("bush",t,.7,.4,n*6,.45+i*.3,(n-.5)*.5);break;case"bones":this.put("bones",t,0,0,0,1);break;case"fence":this.put("fence",t,0,0,r,1);break;case"pumps":this.put("pumps",t,0,0,0,1);break;case"billboard":this.put("billboard",t,0,0,0,1);break;case"palm":this.put("palm",t,0,0,a*6,.86+n*.34,(a-.5)*.2,1,1.05+i*.15),n<.4&&this.put("bush",t,.6,.4,i*6,.45+i*.2,-.2,.85);break;case"boat":{const l=Math.min(.55,xn(t.x,t.z)*.3);this.put("boat",t,0,0,r,.95+n*.12,(a-.5)*(n<.5?.2:2.2),1,1.05,l,(a<.5?-1:1)*(.05+i*.08));break}case"shack":this.put("shack",t,0,-.4,0,1,i<.45?0:i<.75?2.6:3.6,1,1.05);break;case"tower":this.put("tower",t,0,0,0,1,0,1,1.05);break;case"parasol":this.put("parasol",t,0,0,i*6,1,n<.4?0:n<.7?2.7:-.9,1,1.06,0,(a-.5)*.12);break;case"driftwood":this.put("driftwood",t,0,0,r,.9+n*.25,0,.8,1.2);break;case"boards":this.put("boards",t,0,0,0,1,0,1,1.05);break;case"pine":{const l=.78+n*.5;this.put("pine",t,0,0,a*6,[l*1.02,l*(.94+i*.16),l*1.02],(i-.5)*.12,1,1.05);break}case"snowrock":this.put("snowrock",t,0,0,i*6,.95+n*.2,0,1,1.05);break;case"cabin":this.put("cabin",t,0,-.4,0,1,0,1,1.1);break;case"plow":this.put("plow",t,0,0,r,1,0,1,1,.04,o);break;case"sled":this.put("sled",t,0,0,r,1,n<.5?0:2.4+a,1,1.05,.03,o);break;case"snowman":this.put("snowman",t,0,0,(i-.5)*1.6+.5,.85+n*.25,0,1,1.05,.03,(a-.5)*.16);break;case"logs":this.put("logs",t,0,0,r,1,0,1,1.05);break;case"ruin":this.put("ruin",t,0,-.45,0,1);break}}show(t){this.n.clear(),this.marks.begin();for(const e of t){for(const i of e.props)this.prop(i);this.marks.ground(e,Yi())}this.marks.end(),this.shade.count=this.n.get("heap")??0,this.shade.instanceMatrix.needsUpdate=!0}}function vu(s=.5,t=!1){return new Mn({transparent:!0,depthWrite:!1,uniforms:{uTone:{value:new Wt(5922700)}},polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:"varying vec2 vP; void main(){ vP=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:t?`uniform vec3 uTone; varying vec2 vP; void main(){ float d=1.-smoothstep(.45,1.,length(vP*vec2(1.+.7*exp(-pow(vP.y*3.6+.5,2.)),1.))); gl_FragColor=vec4(uTone,d*${s.toFixed(2)}); }`:`varying vec2 vP; void main(){ vec2 q=vP*vP; float d=1.-smoothstep(.15,1.,sqrt(q.x*q.x+q.y*q.y)); gl_FragColor=vec4(.10,.06,.09,d*${s.toFixed(2)}); }`})}function Sb(s){const t=new na(s.cx*71+s.cz*131+5);let e=!1;for(const i of s.props){if(i.kind!=="sign"&&i.kind!=="pole")continue;e=!0;const n=Xn(i.seed);if(t.base=new jt().makeRotationY(i.rot).setPosition(i.x,0,i.z),i.kind==="sign")t.cyl(.05,.05,2.5,9276034,0,1.25,0),t.box(1.05,.7,.06,15790834,0,2.45,.04).wedge(.4,.06,1.05,.06,.45,15790834,0,1.9,.04),t.box(.93,.62,.07,1532856,0,2.43,.05).wedge(.34,.07,.93,.07,.4,1532856,0,1.93,.05),t.box(1,.13,.08,12730671,0,2.7,.06).nine(.62,15922679,0,2.23,.1,{glow:.1});else{t.cyl(.09,.14,6.4,9071182,0,3.2,0,{rz:(n()-.5)*.06}).box(.12,.12,1.9,9071182,0,5.9,0).box(.1,.1,1.3,9071182,0,5.4,0);for(const a of[-.8,.8])t.cyl(.05,.05,.16,10470592,0,6.03,a).box(Ls,.018,.018,5918792,Ls/2,6.08,a)}}return e?t.geometry():null}function Br(s,t,e=!0){const i=new pe(vl(s,vp(1)),xu(en(s).map,{...t,solid:e}));return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i}function _b(){const s=new gn,t=Br("bus",{rough:.45,metal:.1},!1),e=en("bus").hi[1],i=new pe(new na(9).nine(1.9,16054522,0,e+.05,0,{rx:-Math.PI/2,glow:.35}).geometry(),sa());return s.add(t,i),{root:s,body:t,top:e}}function Eb(){const s=Br("tanker",{rough:.5,metal:.1});return Ap("tanker",s),s}function Tb(){const s=new gn,t=Br("crate",{});t.scale.setScalar(1.12),Ap("crate",t);const e=new pe(new na(8).cyl(.025,.025,1.9,9276034,.45,1.4,0).box(.72,.42,.03,16747039,.83,2.1,0,{glow:.55}).geometry(),sa());return e.castShadow=!0,s.add(t,e),s}function Ab(){const s=new gn,t=new na(4);t.cyl(.03,.03,3,9276034,2.1,1.5,-.3).box(1.05,.6,.03,1998822,2.65,2.65,-.3,{glow:.3}).nine(.42,15922679,2.65,2.65,-.26,{glow:.4});for(let i=0;i<7;i++)t.ball(.13,9076076,1.4+Math.sin(i*.9)*.42,.08,1.7+Math.cos(i*.9)*.42,{jit:.02});t.ball(.2,16742950,1.4,.1,1.7,{glow:1.6,jit:.05});const e=new pe(t.geometry(),sa());return e.castShadow=e.receiveShadow=!0,s.add(Br("tent",{}),e),s}function Lb(){return new na(3).cyl(.075,.075,.24,4176127,0,0,0,{glow:1.7}).cyl(.085,.085,.05,2897730,0,.13,0).cyl(.085,.085,.05,2897730,0,-.13,0).geometry()}function Cb(s){const t=Br("medkit",{}),e=new Oi(t.geometry,t.material,s);return e.customDepthMaterial=Mu,e.castShadow=!0,e.frustumCulled=!1,e}const ys=new jt,Pa=new Ye,Er=new k,ws=new k,Ch=new ci,Zi=new Wt,ka=new jt().makeScale(0,0,0),xc=150,yo=240,Mc=520,uf=new k(0,0,1),Rb=new k(0,1,0),Db=new Zh(.085,.13,4,10),Nb=new Ds({color:4151860,roughness:.5,metalness:.2});class df{constructor(t,e,i){this.n=e,this.ink=new Float32Array(e*3),this.mesh=new Oi(new Or(.6,i?1:2),i?new $a:new hs,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.list=Array(e).fill(null);for(let n=0;n<e;n++)this.mesh.setMatrixAt(n,ka),this.mesh.setColorAt(n,Zi.set(16777215));t.add(this.mesh)}mesh;list;ink;at=0;add(t,e,i=1){const n=this.at;this.at=(this.at+1)%this.n;const a=e.life??.6;this.list[n]={vx:0,vy:0,vz:0,s:.06,g:9,spin:Math.random()*9,grow:0,...e,life:a,max:a},Zi.set(t).multiplyScalar(i).toArray(this.ink,n*3)}step(t){let e=0;for(let i=0;i<this.n;i++){const n=this.list[i];if(!n)continue;if(n.life-=t,n.life<=0){this.list[i]=null;continue}n.vy-=n.g*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.y<n.s*.5&&n.g>0&&(n.y=n.s*.5,n.vy*=-.3,n.vx*=.5,n.vz*=.5,n.spin*=.4),n.s+=n.grow*t;const a=Math.min(1,n.life/n.max*2.4)*n.s;ys.compose(Er.set(n.x,n.y,n.z),Pa.setFromEuler(Ch.set(n.spin*n.life,n.spin,0)),ws.set(a,a,a)),this.mesh.setMatrixAt(e,ys),this.mesh.setColorAt(e++,Zi.fromArray(this.ink,i*3))}this.mesh.count=e,this.mesh.visible=e>0,e&&(this.mesh.instanceMatrix.needsUpdate=this.mesh.instanceColor.needsUpdate=!0)}clear(){this.list.fill(null),this.mesh.count=0,this.mesh.visible=!1}}class Ib{constructor(t,e){this.n=e,this.list=Array(e).fill(null);const i=new Ge;this.spot=new ei(new Float32Array(e*4),4),this.tint=new ei(new Float32Array(e*4),4),i.setAttribute("position",new ei(new Float32Array(e*3),3)),i.setAttribute("spot",this.spot),i.setAttribute("tint",this.tint);const n=new u0(i,new Mn({transparent:!0,depthWrite:!1,uniforms:{uH:{value:1}},vertexShader:"uniform float uH; attribute vec4 spot,tint; varying vec4 vT; void main(){ vT=tint; vec4 v=modelViewMatrix*vec4(spot.xyz,1.); gl_Position=tint.a>0.?projectionMatrix*v:vec4(0.,0.,9.,1.); gl_PointSize=spot.w*projectionMatrix[1][1]*uH/-v.z; }",fragmentShader:"varying vec4 vT; void main(){ vec2 p=gl_PointCoord*2.-1.; float d=dot(p,p); if(d>1.) discard; float k=(1.-d); gl_FragColor=vec4(vT.rgb*(1.05+.35*(-p.y)*k),vT.a*k*k); }"}));n.frustumCulled=!1,n.renderOrder=9;const a=new qt;n.onBeforeRender=r=>{n.material.uniforms.uH.value=r.getRenderTarget()?.height??r.getDrawingBufferSize(a).y},t.add(n)}list;at=0;spot;tint;add(t,e,i){const n=this.at;this.at=(n+1)%this.n,this.list[n]={...i,max:i.life,a:e},Zi.set(t),this.tint.setXYZW(n,Zi.r,Zi.g,Zi.b,e)}step(t){this.list.forEach((e,i)=>{if(!e)return;if(e.life-=t,e.life<=0){this.list[i]=null,this.tint.setW(i,0);return}e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.s+=e.grow*t;const n=e.life/e.max;this.spot.setXYZW(i,e.x,e.y,e.z,e.s),this.tint.setW(i,e.a*Math.min(1,(1-n)*8)*Math.min(1,n*1.6))}),this.spot.needsUpdate=this.tint.needsUpdate=!0}clear(){this.list.forEach((t,e)=>{this.list[e]=null,this.tint.setW(e,0)})}}class Pb{constructor(t,e){this.scene=t,this.lights=e,this.hard=new df(t,420,!0),this.hot=new df(t,260,!1),this.soft=new Ib(t,420),this.stains=new Oi(new tn(2,2).rotateX(-Math.PI/2),Vw(),420),this.stains.frustumCulled=!1,this.stains.receiveShadow=!0,this.stains.renderOrder=1,this.rays=new Oi(new Vn(.035,.035,1),new hs,xc),this.rays.frustumCulled=!1;for(let i=0;i<xc;i++)this.rays.setMatrixAt(i,ka),this.rays.setColorAt(i,Zi.set(16777215)),this.ray.push({t:0,m:new jt});this.prints=new Oi(new tn(2,2).rotateX(-Math.PI/2),vu(.42,!0),Mc),this.prints.frustumCulled=!1,this.prints.renderOrder=1,this.threads=new Oi(this.rays.geometry,this.rays.material,yo),this.threads.frustumCulled=!1,this.threads.count=0;for(let i=0;i<yo;i++)this.threads.setMatrixAt(i,ka),this.threads.setColorAt(i,Zi.set(16777215));this.needles=new Oi(new gl(.05,.012,1,6),new $a({color:9414340,emissive:2898514}),yo),this.needles.frustumCulled=!1,this.needles.castShadow=!0,this.needles.customDepthMaterial=Mu,this.rays.visible=this.threads.visible=this.needles.visible=!1,this.needles.count=0,t.add(this.stains,this.rays,this.prints,this.threads,this.needles),this.clear()}hard;hot;soft;stains;stainAt=0;rays;ray=[];rayAt=0;threads;needles;flash=[{t:0,max:1,power:0},{t:0,max:1,power:0},{t:0,max:1,power:0}];flashAt=0;rings=[];lobs=[];prints;printAt=0;fuel=0;clear(){for(let t=0;t<420;t++)this.stains.setMatrixAt(t,ka),this.stains.setColorAt(t,Zi.set(8200992));this.stains.instanceMatrix.needsUpdate=!0;for(let t=0;t<Mc;t++)this.prints.setMatrixAt(t,ka);this.prints.instanceMatrix.needsUpdate=!0,this.prints.visible=Yi()!=="meadow",this.prints.material.uniforms.uTone.value.set(Yi()==="shore"?8014380:5922700);for(const t of this.lobs)t.mesh.removeFromParent();this.lobs=[],this.hard.clear(),this.soft.clear(),this.hot.clear()}print(t,e,i,n,a){if(!this.prints.visible||xn(t,e)>0)return;const r=this.printAt;this.printAt=(r+1)%Mc;const o=t+Math.cos(i)*n*.13,l=e-Math.sin(i)*n*.13;this.prints.setMatrixAt(r,ys.compose(Er.set(o,.008+r%20*3e-4,l),Pa.setFromEuler(Ch.set(0,i,0)),ws.set(.1*a,1,.19*a))),this.prints.instanceMatrix.needsUpdate=!0}splash(t,e,i=1){for(let n=0;n<3*i;n++)this.hard.add(15267058,{x:t+(Math.random()-.5)*.6,y:.1,z:e+(Math.random()-.5)*.6,vx:(Math.random()-.5)*2.2,vy:1.2+Math.random()*1.8*i,vz:(Math.random()-.5)*2.2,s:.05+Math.random()*.05,life:.5});this.ring(t,e,12574940,.9*i)}ray1(t,e,i,n,a,r,o,l,c,h,f){const u=n-t,d=a-e,x=r-i,v=Math.hypot(u,d,x)||.01,g=this.rayAt;this.rayAt=(g+1)%xc,ys.compose(Er.set((t+n)/2,(e+a)/2,(i+r)/2),Pa.setFromUnitVectors(uf,ws.set(u/v,d/v,x/v)),ws.set(o,o,v)),this.ray[g]={t:l,m:ys.clone()},this.rays.setColorAt(g,Zi.setRGB(c,h,f)),this.rays.instanceColor.needsUpdate=!0,this.rays.visible=!0}bolt(t,e,i,n=1){const a=e-t.x,r=i-t.z,o=Math.hypot(a,r)||1,l=a/o,c=r/o;this.ray1(t.x,t.y,t.z,e,1,i,.55*n,.1,.75,.95,1.2),this.ray1(e-l*.75,1.05,i-c*.75,e+l*.1,.98,i+c*.1,1.3*n,.24,n<1?1.3:.5,n<1?1.4:.3,n<1?1.5:.16),this.soft.add(15919832,.2,{x:t.x,y:t.y,z:t.z,vx:l*.6,vy:.2,vz:c*.6,s:.12,grow:.5,life:.25})}sew(t){let e=0,i=0;const n=(a,r,o,l,c,h,f,u,d)=>{const x=l-a,v=c-r,g=h-o,p=Math.hypot(x,v,g)||.01;return Pa.setFromUnitVectors(f,ws.set(x/p,v/p,g/p)),ys.compose(Er.set((a+l)/2,(r+c)/2,(o+h)/2),Pa,d?ws.set(u,u,p):ws.set(u,p,u))};for(const a of t){const r=Math.max(0,1-a.age/.1)*1.6,o=a.left<.22?.07:.018;for(let l=0;l<3;l++){const c=a.face+.5+l*2.094,h=Math.sin(c),f=Math.cos(c),u=Math.sin(a.age*95+l*2)*o,d=a.x+h*a.r,x=a.z+f*a.r,v=d+h*.3+u,g=a.y+.78+r,p=x+f*.3;if(i>=yo)break;this.needles.setMatrixAt(i++,n(d,a.y+r-.08,x,v,g,p,Rb,1,!1)),!r&&(this.threads.setMatrixAt(e,n(v,g-.04,p,a.x+h*.1+u,a.y+a.h+u,a.z+f*.1,uf,1.7,!0)),this.threads.setColorAt(e++,Zi.setRGB(1.5,.09,.42)))}}this.threads.count=e,this.needles.count=i,this.threads.visible=e>0,this.needles.visible=i>0,!(!e&&!i)&&(this.needles.instanceMatrix.needsUpdate=!0,this.threads.instanceMatrix.needsUpdate=!0,this.threads.instanceColor.needsUpdate=!0)}nail(t,e,i){for(let n=0;n<9;n++){const a=n*.7+Math.random();this.hard.add(Yi()==="snow"?15660283:Yi()==="shore"?14204042:9071176,{x:t+Math.sin(a)*i,y:.1,z:e+Math.cos(a)*i,vx:Math.sin(a)*1.6,vy:1.6+Math.random()*1.6,vz:Math.cos(a)*1.6,s:.05+Math.random()*.06,life:.4})}this.ring(t,e,16735384,i*1.9)}snap(t,e,i){for(let n=0;n<3;n++){const a=n*2.094+Math.random();this.hot.add(15923199,{x:t+Math.sin(a)*i,y:.5,z:e+Math.cos(a)*i,vx:Math.sin(a)*2.6,vy:3+Math.random()*1.5,vz:Math.cos(a)*2.6,s:.06,life:.36},1.5)}for(let n=0;n<6;n++){const a=Math.random()*6.28;this.hot.add(16731535,{x:t,y:.8,z:e,vx:Math.sin(a)*2,vy:.8+Math.random()*1.6,vz:Math.cos(a)*2,s:.045,life:.3},1.4)}}arc(t,e){let i=t.x,n=t.y,a=t.z;e.slice(1).forEach(([r,o],l)=>{const c=Math.max(3,Math.round(Math.hypot(r-i,o-a)/.6)),h=i,f=n,u=a;for(let d=1;d<=c;d++){const x=d/c,v=d===c?0:.26,g=h+(r-h)*x+(Math.random()-.5)*v*2,p=f+(1.15-f)*x+(Math.random()-.5)*v*2,w=u+(o-u)*x+(Math.random()-.5)*v*2;this.ray1(i,n,a,g,p,w,2.1-l*.16,.1+Math.random()*.06,.22,.95,4.2),i=g,n=p,a=w}for(let d=0;d<5;d++){const x=Math.random()*6.28;this.hot.add(11066623,{x:r,y:1.1,z:o,vx:Math.sin(x)*3,vy:1+Math.random()*2.4,vz:Math.cos(x)*3,s:.055,life:.22},2.4)}}),this.light(t.x,t.y,t.z,9425151,14,.1)}flame(t,e,i,n){const a=Math.max(0,t.y-2)*3;for(this.fuel+=n*95;this.fuel>0;this.fuel--){const r=e+(Math.random()-.5)*.42,o=Math.random(),l=i*(2+o),c=Math.random()*n*l,h=Math.sin(r),f=Math.cos(r);this.soft.add(o<.42?16762426:o<.8?16742932:14695440,.86,{x:t.x+h*c,y:t.y-.04,z:t.z+f*c,vx:h*l,vy:.1+Math.random()*.8-a,vz:f*l,s:.13,grow:2.3+Math.random()*1.3,life:.3+Math.random()*.16}),o<.34&&this.hot.add(o<.12?16773296:16752688,{x:t.x+h*c,y:t.y,z:t.z+f*c,vx:h*l*1.05,vy:Math.random()*1.2-a,vz:f*l*1.05,s:.1,life:.16+Math.random()*.14,g:0,grow:.7},2)}this.light(t.x+Math.sin(e)*1.4,1,t.z+Math.cos(e)*1.4,16751168,9,.12)}burn(t,e,i){this.soft.add(Math.random()<.6?16752688:15226140,.6,{x:t+(Math.random()-.5)*.5,y:.5+Math.random()*i,z:e+(Math.random()-.5)*.5,vx:.3,vy:1.5+Math.random(),vz:0,s:.3,grow:-.2,life:.35})}lob(t,e,i,n){const a=new pe(Db,Nb);a.castShadow=!0,this.scene.add(a),this.lobs.push({mesh:a,from:t.clone(),tx:e,tz:i,t:0,dur:n});for(let r=0;r<5;r++)this.soft.add(15262422,.45,{x:t.x,y:t.y,z:t.z,vx:(e-t.x)*.25+(Math.random()-.5),vy:.6+Math.random()*.6,vz:(i-t.z)*.25+(Math.random()-.5),s:.22,grow:1.1,life:.5});this.light(t.x,t.y,t.z,16767392,8,.07)}blast(t,e,i){const n=Yi()==="shore"&&xn(t,e)>.3;for(let a=0;a<18;a++){const r=Math.random()*6.28,o=2+Math.random()*5;this.hard.add(n?15267058:Yi()==="snow"?15660283:a%2?9071176:6048314,{x:t,y:.3,z:e,vx:Math.sin(r)*o,vy:3+Math.random()*5,vz:Math.cos(r)*o,s:.06+Math.random()*.12,life:.7+Math.random()*.5})}for(let a=0;a<16;a++){const r=Math.random()*6.28,o=i*(.8+Math.random()*1.6);this.hot.add(a%2?16751146:16765040,{x:t,y:.5,z:e,vx:Math.sin(r)*o,vy:1+Math.random()*3,vz:Math.cos(r)*o,s:.14+Math.random()*.2,life:.18+Math.random()*.2,g:1},2.2)}for(let a=0;a<9;a++){const r=Math.random()*6.28,o=i*.5;this.soft.add(a%2?14206120:10127480,.5,{x:t,y:.5,z:e,vx:Math.sin(r)*o,vy:.8+Math.random(),vz:Math.cos(r)*o,s:.6,grow:1.2,life:.6+Math.random()*.4})}n||this.stain(t,e,i*.42,4866104),this.light(t,1.3,e,16752714,32,.22),this.ring(t,e,16756816,i)}cloud(t,e,i,n,a,r,o,l,c=.5,h=0,f=0){this.soft.add(n,a,{x:t,y:e,z:i,vx:h+(Math.random()-.5)*1.2,vy:c*(.6+Math.random()*.8),vz:f+(Math.random()-.5)*1.2,s:r*(.7+Math.random()*.6),grow:o,life:l*(.7+Math.random()*.6)})}spray(t,e,i,n,a){this.hard.add(15923960,{x:t,y:e,z:i,vx:n*(.6+Math.random()*.9),vy:1.5+Math.random()*3.5,vz:a*(.6+Math.random()*.9),s:.06+Math.random()*.12,life:.7+Math.random()*.4}),Math.random()<.6&&this.cloud(t,e,i,15661302,.4,.6,1.4,.6,.8,n*.6,a*.6)}crash(t,e,i){this.blast(t,e,i);for(let n=0;n<60;n++){const a=Math.random()*6.28,r=i*(.5+Math.random()*1.5);this.hot.add(n%3?16745504:16766568,{x:t,y:.9,z:e,vx:Math.sin(a)*r,vy:2+Math.random()*7,vz:Math.cos(a)*r,s:.3+Math.random()*.6,life:.35+Math.random()*.5,g:5},2.2)}for(let n=0;n<40;n++){const a=Math.random()*6.28,r=1+Math.random()*i*.9;this.soft.add(n%3?16753208:14963226,.8,{x:t,y:.8,z:e,vx:Math.sin(a)*r,vy:1.4+Math.random()*3,vz:Math.cos(a)*r,s:1.2,grow:2.2,life:.4+Math.random()*.5})}for(let n=0;n<22;n++){const a=Math.random()*6.28,r=.6+Math.random()*3;this.soft.add(5589322,.6,{x:t,y:1.4+Math.random(),z:e,vx:Math.sin(a)*r,vy:1.8+Math.random()*2,vz:Math.cos(a)*r,s:1.4,grow:1.7,life:1.4+Math.random()*1.2})}for(let n=0;n<26;n++){const a=Math.random()*6.28,r=3+Math.random()*8;this.hard.add(n%3?12075052:14272156,{x:t,y:1,z:e,vx:Math.sin(a)*r,vy:4+Math.random()*7,vz:Math.cos(a)*r,s:.12+Math.random()*.3,life:1.3+Math.random()})}for(let n=0;n<5;n++)this.stain(t+(Math.random()-.5)*3,e+(Math.random()-.5)*3,1.4+Math.random(),3813936);this.light(t,2.4,e,16747066,110,.6),this.ring(t,e,16752704,i)}crumb(t,e){for(let i=0;i<6;i++)this.cloud(t,.6,e,16054527,.6,.6,1.5,.7)}crumble(t,e){for(let i=0;i<90;i++){const n=Math.random()*6.28,a=1+Math.random()*7;this.hard.add(i%5?15922940:12110820,{x:t+Math.sin(n),y:.6+Math.random()*2.6,z:e+Math.cos(n),vx:Math.sin(n)*a,vy:1+Math.random()*6,vz:Math.cos(n)*a,s:.12+Math.random()*.34,life:1.1+Math.random()})}for(let i=0;i<26;i++){const n=Math.random()*6.28,a=1+Math.random()*3;this.soft.add(16054527,.6,{x:t,y:.8+Math.random()*1.8,z:e,vx:Math.sin(n)*a,vy:.5+Math.random(),vz:Math.cos(n)*a,s:1,grow:1.3,life:1+Math.random()*.8})}this.ring(t,e,15266559,4)}punch(t,e,i,n){const a=t+Math.sin(i)*1.1,r=e+Math.cos(i)*1.1;if(n){for(let o=0;o<8;o++){const l=i+(Math.random()-.5)*2;this.hot.add(16773320,{x:a,y:1.25,z:r,vx:Math.sin(l)*5,vy:1+Math.random()*2,vz:Math.cos(l)*5,s:.07,life:.16,g:0},2.4)}this.hot.add(16777215,{x:a,y:1.25,z:r,s:.34,life:.06,g:0},2.6)}this.soft.add(16183266,.4,{x:a,y:1.2,z:r,vx:Math.sin(i)*2.4,vy:.2,vz:Math.cos(i)*2.4,s:.3,grow:1.6,life:.24})}stain(t,e,i,n=8200992){if(Yi()==="shore"&&xn(t,e)>.2)return;const a=this.stainAt;this.stainAt=(a+1)%420,ys.compose(Er.set(t,.012+a%40*4e-4,e),Pa.setFromEuler(Ch.set(0,Math.random()*6.28,0)),ws.set(i*(1.3+Math.random()*.8),1,i*1.7)),this.stains.setMatrixAt(a,ys),this.stains.setColorAt(a,Zi.set(n)),this.stains.instanceMatrix.needsUpdate=!0,this.stains.instanceColor&&(this.stains.instanceColor.needsUpdate=!0)}light(t,e,i,n,a,r){const o=this.flashAt;this.flashAt=(o+1)%3,this.flash[o]={t:r,max:r,power:a},this.lights[o].position.set(t,e+.7,i),this.lights[o].color.set(n)}shot(t,e,i,n){const a=t.x,r=t.z,o=t.y,l=e-a,c=i-r,h=Math.hypot(l,c)||1,f=l/h,u=c/h,d=Math.max(.3,h-.2);this.ray1(a,o,r,a+f*d,o>2.4?1.1:o,r+u*d,n,.055,3.4,2.3,1);for(let x=0;x<3;x++)this.hot.add(16761434,{x:a,y:o,z:r,vx:f*(3+Math.random()*5)+(Math.random()-.5)*3,vy:(Math.random()-.3)*2,vz:u*(3+Math.random()*5)+(Math.random()-.5)*3,s:.13*n,life:.07,g:0},2.6);this.hot.add(16769696,{x:a,y:o,z:r,s:.3*n,life:.05,g:0},3),this.hard.add(12159546,{x:a-f*.35,y:o,z:r-u*.35,vx:-u*1.8+(Math.random()-.5),vy:2.4+Math.random(),vz:f*1.8+(Math.random()-.5),s:.055,life:1.6}),this.soft.add(15919832,.3,{x:a,y:o,z:r,vx:f*1.2,vy:.5,vz:u*1.2,s:.16*n,grow:.9,life:.4}),this.light(a,o,r,16767392,7*n,.07)}blood(t,e,i,n,a,r=1.1){for(let o=0;o<a;o++)this.hard.add(o%4?11020346:14174026,{x:t,y:r+Math.random()*.4,z:e,vx:i*(1.5+Math.random()*4)+(Math.random()-.5)*2.4,vy:1+Math.random()*2.6,vz:n*(1.5+Math.random()*4)+(Math.random()-.5)*2.4,s:.05+Math.random()*.08,life:.7+Math.random()*.5});this.stain(t+i*(.5+Math.random()),e+n*(.5+Math.random()),.14+Math.random()*.2)}boom(t,e){for(let i=0;i<46;i++){const n=Math.random()*6.28,a=2+Math.random()*7;this.hard.add(i%3?7023122:10123834,{x:t,y:.8,z:e,vx:Math.sin(n)*a,vy:2+Math.random()*6,vz:Math.cos(n)*a,s:.08+Math.random()*.2,life:1+Math.random()})}for(let i=0;i<26;i++){const n=Math.random()*6.28,a=1+Math.random()*5;this.hot.add(i%2?16747050:16762976,{x:t,y:.7,z:e,vx:Math.sin(n)*a,vy:1+Math.random()*3,vz:Math.cos(n)*a,s:.16+Math.random()*.24,life:.25+Math.random()*.3,g:1},2)}for(let i=0;i<6;i++)this.stain(t+(Math.random()-.5)*3,e+(Math.random()-.5)*3,.6+Math.random()*.9,i%2?5917216:7151902);for(let i=0;i<16;i++){const n=Math.random()*6.28,a=.6+Math.random()*2;this.soft.add(i%2?9067060:6048320,.5,{x:t,y:.7+Math.random()*.6,z:e,vx:Math.sin(n)*a,vy:.7+Math.random(),vz:Math.cos(n)*a,s:.7,grow:1.1,life:.9+Math.random()*.7})}this.light(t,1.6,e,16747066,45,.35),this.ring(t,e,16752704,3)}ring(t,e,i,n){const a=new pe(new Va(.86,1,28).rotateX(-Math.PI/2),new hs({color:new Wt(i).multiplyScalar(1.6),transparent:!0,depthWrite:!1}));a.position.set(t,.05,e),a.userData.size=n,this.scene.add(a),this.rings.push({mesh:a,t:0})}dust(t,e){this.soft.add(Yi()==="snow"?16185855:Yi()==="shore"?15127212:14271130,Yi()==="snow"?.42:.28,{x:t,y:.12,z:e,vx:(Math.random()-.5)*.7+.4,vy:.35,vz:(Math.random()-.5)*.7,s:.25,grow:.7,life:.7})}flare(t,e,i=3120127,n=9425151){this.soft.add(Math.random()<.5?i:n,.34,{x:t+.45,y:.2,z:e+.3,vx:.35+Math.random()*.35,vy:1.1+Math.random()*.7,vz:(Math.random()-.5)*.35,s:.24,grow:.42,life:1.9}),Math.random()<.6&&this.hot.add(i===3120127?12576511:16767392,{x:t+.45,y:.12,z:e+.3,vx:(Math.random()-.5)*2,vy:1+Math.random()*2,vz:(Math.random()-.5)*2,s:.06,life:.25},2.4)}spark(t,e,i,n,a){for(let r=0;r<a;r++){const o=Math.random()*6.28;this.hot.add(n,{x:t,y:e,z:i,vx:Math.sin(o)*1.8,vy:1+Math.random()*2.4,vz:Math.cos(o)*1.8,s:.06,life:.4},1.7)}}step(t){if(this.lobs=this.lobs.filter(e=>{e.t+=t;const i=Math.min(1,e.t/e.dur),n=e.from.y*(1-i)+.15*i+Math.sin(i*Math.PI)*(.9+e.dur*1.9);return e.mesh.position.set(e.from.x+(e.tx-e.from.x)*i,n,e.from.z+(e.tz-e.from.z)*i),e.mesh.rotation.set(e.t*14,0,e.t*9),Math.random()<t*60&&this.soft.add(15262422,.32,{x:e.mesh.position.x,y:n,z:e.mesh.position.z,vx:0,vy:.2,vz:0,s:.13,grow:.5,life:.35}),i<1?!0:(e.mesh.removeFromParent(),!1)}),this.hard.step(t),this.soft.step(t),this.hot.step(t),this.rays.visible){let e=!1;this.ray.forEach((i,n)=>{i.t>0&&(i.t-=t,this.rays.setMatrixAt(n,i.t>0?i.m:ka),e||=i.t>0)}),this.rays.instanceMatrix.needsUpdate=!0,this.rays.visible=e}this.flash.forEach((e,i)=>{e.t=Math.max(0,e.t-t),this.lights[i].intensity=e.power*e.t/e.max}),this.rings=this.rings.filter(e=>{e.t+=t*2.6;const i=1-(1-Math.min(1,e.t))**3;return e.mesh.scale.setScalar(i*e.mesh.userData.size+.01),e.mesh.material.opacity=1-e.t,e.t<1?!0:(e.mesh.removeFromParent(),e.mesh.geometry.dispose(),e.mesh.material.dispose(),!1)})}}const ff={KeyW:["wasd",0,1],KeyS:["wasd",0,-1],KeyA:["wasd",-1,0],KeyD:["wasd",1,0],ArrowUp:["arrows",0,1],ArrowDown:["arrows",0,-1],ArrowLeft:["arrows",-1,0],ArrowRight:["arrows",1,0]},mr=["finger0","finger1"],vc={x:0,y:0},pf=.16,So=56;class kb{constructor(t,e,i){this.press=i;for(const n of[...mr,"mouse"]){const a=e.cloneNode(!0);e.after(a),this.sticks.set(n,a)}e.remove(),addEventListener("keydown",n=>{const a=ff[n.code];a&&(n.preventDefault(),!n.repeat&&(this.held.add(n.code),this.moved.set(a[0],this.t),i()))}),addEventListener("keyup",n=>this.held.delete(n.code)),addEventListener("blur",()=>{this.held.clear(),this.drop()}),t.addEventListener("pointerdown",n=>{if(this.find(n.pointerId))return;const a={id:n.pointerId,ox:n.clientX,oy:n.clientY,dx:0,dy:0,meant:!1,mouse:n.pointerType==="mouse"};try{t.setPointerCapture(a.id)}catch{}const r=this.whose(a);r?this.take(r,a):this.resting.push(a),i()}),t.addEventListener("pointermove",n=>{const a=this.find(n.pointerId);if(!a)return;const r=n.clientX-a.ox,o=n.clientY-a.oy,l=Math.hypot(r,o),c=l>So?So/l:1;if(a.dx=r*c/So,a.dy=-o*c/So,Math.hypot(a.dx,a.dy)>=pf&&(a.meant=!0),a.meant&&this.resting.includes(a)){const h=mr.find(d=>this.drags.get(d)?.meant===!1),f=mr.find(d=>!this.drags.has(d)),u=this.kept[0]?f??h:h??f;u&&this.take(u,a)}for(const[h,f]of this.drags)f===a&&this.knob(h)});for(const n of["pointerup","pointercancel"])t.addEventListener(n,a=>{this.resting=this.resting.filter(r=>r.id!==a.pointerId);for(const[r,o]of this.drags)o.id===a.pointerId&&(this.drags.delete(r),this.sticks.get(r).hidden=!0)});addEventListener("contextmenu",n=>n.preventDefault())}seats=[null,null];kept=[null,null];held=new Set;drags=new Map;resting=[];home=new Map;sticks=new Map;pads=new Map;now=new Map;moved=new Map;t=0;find(t){return[...this.drags.values(),...this.resting].find(e=>e.id===t)}whose(t){if(t.mouse)return"mouse";const e=n=>{const a=this.home.get(n);return Math.hypot(a.x-t.ox,a.y-t.oy)};return mr.filter(n=>this.home.has(n)&&!this.drags.has(n)).sort((n,a)=>e(n)-e(a))[0]??(mr.some(n=>this.drags.has(n))?null:"finger0")}take(t,e){this.resting=this.resting.filter(n=>n!==e),this.drags.set(t,e),e.mouse||this.home.set(t,{x:e.ox,y:e.oy});const i=this.sticks.get(t);i.style.left=`${e.ox}px`,i.style.top=`${e.oy}px`,i.hidden=!1,this.knob(t)}knob(t){const e=this.drags.get(t);this.sticks.get(t).firstElementChild.style.transform=`translate(${e.dx*44}px,${-e.dy*44}px)`}drop(){this.drags.clear(),this.resting=[];for(const t of this.sticks.values())t.hidden=!0}read(t){this.t+=t,this.now.clear();const e=(n,a,r)=>{const o=this.now.get(n)??vc;this.now.set(n,{x:o.x+a,y:o.y+r})};for(const[n,a]of this.drags)Math.hypot(a.dx,a.dy)>=pf&&e(n,a.dx,a.dy);for(const n of this.held)e(...ff[n]);let i=!1;for(const n of navigator.getGamepads?.()??[])if(n){const a=n.axes[0]??0,r=n.axes[1]??0,o=Math.hypot(a,r)>.28,l=this.pads.get(n.index);o&&e(`pad${n.index}`,a,-r),o&&!l?.live&&(i=!0),this.pads.set(n.index,{x:o?a:0,button:!!n.buttons[0]?.pressed,live:o,held:l?.held??!0})}for(const[n,a]of this.now){const r=Math.hypot(a.x,a.y);if(!r){this.now.delete(n);continue}r>1&&this.now.set(n,{x:a.x/r,y:a.y/r}),this.moved.set(n,this.t)}i&&this.press();for(const n of this.now.keys()){if(this.seats.includes(n))continue;const a=this.kept.indexOf(n),r=a>=0&&!this.seats[a]?a:this.seats.indexOf(null);r>=0&&(this.seats[r]=n)}}get one(){return this.now.get(this.seats[0])??vc}get two(){return this.seats[1]&&(this.now.get(this.seats[1])??vc)}get busy(){return this.now.size>0}clear(){this.seats=[null,null],this.kept=[null,null],this.home.clear()}pair(){this.clear(),this.kept=["wasd","arrows"]}sits(t){return!!this.seats[t]}get padded(){return this.pads.size>1}free(t){const e=this.seats[t];e&&this.home.delete(e),this.seats[t]=null}settle(t){const[e,i]=this.seats,n=a=>this.moved.get(a)??0;if(e&&i&&n(e)!==n(i)){const a=n(e)<n(i)?0:1;this.t-n(a?i:e)>=t&&this.free(a)}this.seats[0]||(this.seats=[this.seats[1],null])}turn(){this.seats.reverse()}rest(){this.drop();for(const t of this.pads.values())t.held=!0}nudge(){let t=0;for(const e of this.pads.values()){const i=Math.abs(e.x)>.5||e.button;i&&!e.held&&(t=e.button?"take":e.x<0?-1:1),e.held=i}return t}dress(t){for(const[e,i]of this.sticks){const n=`stick ${t?.[this.seats.indexOf(e)]??""}`;i.className!==n&&(i.className=n)}}}const zb={en:"EJiH42Xj76A",pt:"Jb_LHhqLOrg"},wu=()=>zb[zr()],Ub=()=>!!wu()&&navigator.onLine,Fb=()=>location.protocol!=="file:"?!1:(open(`https://www.youtube.com/watch?v=${wu()}`,"_blank","noopener"),!0),Ob=s=>`<iframe title="${s}" src="https://www.youtube.com/embed/${wu()}?playsinline=1&rel=0&hl=${zr()}" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`,Rh=[{lines:360,samples:0,shadow:1024,every:0,grass:0,motes:!1,fallen:5,full:!1},{lines:480,samples:0,shadow:1024,every:3,grass:.15,motes:!1,fallen:8,full:!1},{lines:600,samples:2,shadow:1024,every:2,grass:.35,motes:!1,fallen:12,full:!1},{lines:810,samples:4,shadow:1536,every:1,grass:.65,motes:!0,fallen:22,full:!0},{lines:1080,samples:4,shadow:2048,every:1,grass:1,motes:!0,fallen:22,full:!0}],Gn=["auto","low","medium","high"],En={low:2,medium:3,high:4},wc=En.low,mf="route9.picture",gf=.7,xf=.85,Gb=.95,_o=1e3/60,Bb=1e3/29,Hb=60,Kb=1.25,Mf=45,vf=25e3,Lp=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<600;function Wb(s){let t=String(s.getParameter(s.RENDERER));if(/^webkit/i.test(t)){const i=s.getExtension("WEBGL_debug_renderer_info");i&&(t=String(s.getParameter(i.UNMASKED_RENDERER_WEBGL)))}const e=navigator;return/swiftshader|llvmpipe|softpipe|software|basic render/i.test(t)||(e.deviceMemory??8)<=2||e.connection?.saveData?En.low:Lp?En.medium:En.high}class Vb{constructor(t,e,i,n){this.easel=t,this.asked=i,this.changed=n,this.kept=ri(mf,{want:"auto",rung:wc}),this.want=Gn.find(a=>a===i)??Gn.find(a=>a===this.kept.want)??"auto",this.reach=Wb(e),this.top=this.want==="auto"?this.reach:En[this.want]}want;rung=wc;top;reach;next=null;on=!1;rest=0;left=0;why="stay";best=0;beat=_o;sum=0;n=0;slow=0;calm=0;refused=0;askAt=1/0;kept;get level(){return this.rung>=En.high?"high":this.rung===En.medium?"medium":"low"}get full(){return Rh[this.next??this.rung].full}begin(){this.on=!0,this.want==="auto"?this.go(Math.max(0,Math.min(this.top,Number(this.kept.rung)||wc))):this.go(En[this.want]),this.time("stay",Mf)}choose(t){this.want=t,this.top=t==="auto"?this.reach:En[t],this.refused=0,this.askAt=1/0,this.go(t==="auto"?Math.min(this.rung,this.top):En[t]),this.time("stay"),this.keep(),this.changed()}before(){this.next!==null&&(this.rung=this.next,this.next=null,this.easel.dress(Rh[this.rung]),this.rest=Math.max(this.rest,3),this.changed())}skip(){this.rest=Math.max(this.rest,2),this.sum=this.n=0}after(t,e){if(!this.on)return;if(this.rest>0){this.rest--,t<250&&(this.sum+=t,this.n++);return}if(this.left>0){if(this.easel.wait(),this.best=Math.min(this.best,performance.now()-e),--this.left>3||this.left&&this.best<60)return;this.left=0,this.answer();return}if(this.want==="auto"&&performance.now()>this.askAt){this.askAt=1/0,this.top=this.reach,this.time("stay");return}if(t>250||(this.sum+=t,++this.n<Hb))return;const i=this.sum/this.n>Kb*this.beat;if(this.sum=this.n=0,this.calm>0){this.calm--;return}this.slow=i?this.slow+1:0,this.slow>=2&&this.lowest<this.rung&&this.time("slow")}get lowest(){return this.want==="auto"||this.want==="low"?0:this.rung}go(t){t!==(this.next??this.rung)&&(this.next=t)}time(t,e=3){this.why=t,this.left=6,this.best=1/0,this.sum=this.n=this.slow=0,this.rest=e}answer(){const t=this.n>9?this.sum/this.n:_o;this.why==="stay"&&(this.beat=this.best<gf*t?Math.max(_o,Math.min(Bb,t)):_o),this.sum=this.n=0;const e=this.best/this.beat;if(this.why==="slow"){if(e<xf){this.calm=10;return}this.top=this.rung-1,this.go(this.top),this.askAt=1/0,this.keep(this.top)}else if(this.why==="up"&&e>xf)this.top=this.rung-1,this.go(this.top),this.refused++||(this.askAt=performance.now()+vf),this.keep(this.top);else if(this.why==="stay"&&e>Gb&&this.lowest<this.rung)this.top=this.rung-1,this.go(this.top),this.time("stay",12),this.keep(this.top);else{if(this.keep(),this.want!=="auto"||this.rung>=this.top)return;if(e>gf){this.refused++||(this.askAt=performance.now()+vf);return}this.go(this.rung+1),this.time("up",Mf)}}keep(t=this.next??this.rung){this.asked||ti(mf,{want:this.want,rung:t})}}const Xb={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Enter:"take",NumpadEnter:"take",Space:"take",Escape:"back",KeyP:"menu"},jb={auto:"Auto",low:"Low",medium:"Medium",high:"High"},Yb=[["all","Volume"],["song","Music"],["fx","Effects"]],Zb=45,As=s=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path transform="rotate(${s} 10 10)" d="M10 2 17 10H12.5V18H7.5V10H3Z"/></svg>`,wf=(s,t)=>`<span class="keys"><span class="caps"><kbd>${s}</kbd>${t.map(e=>`<kbd>${e}</kbd>`).join("")}</span></span><span class="touch"><span class="ring"><i></i></span></span>`,Dh=[wf("W",["A","S","D"]),wf(As(0),[As(-90),As(180),As(90)])];class qb{constructor(t,e){this.el=t,this.host=e,addEventListener("keydown",i=>{if(i.target instanceof HTMLTextAreaElement)return;const n=Xb[i.code];if(!this.open){(n==="back"||n==="menu")&&!i.repeat&&!i.ctrlKey&&!i.metaKey&&this.show();return}this.touched=performance.now(),!(i.code==="KeyM"||i.code==="Tab"||i.ctrlKey||i.metaKey||i.altKey||/^F\d/.test(i.code))&&(i.stopImmediatePropagation(),n&&(i.preventDefault(),(!i.repeat||n==="left"||n==="right"||this.view==="best"&&(n==="up"||n==="down"))&&this.go(n)))},!0),t.addEventListener("pointerdown",()=>{this.touched=performance.now()}),t.addEventListener("pointerover",i=>{const n=i.target.closest("[data-do]");n&&i.pointerType==="mouse"&&!i.buttons&&this.mark(n)}),t.addEventListener("focusin",i=>{const n=i.target.closest("[data-do]");n&&n!==this.on&&this.mark(n)}),t.addEventListener("click",i=>{const n=i.target.closest("button[data-do]");n&&this.take(n.dataset.do)}),t.addEventListener("input",i=>{const n=i.target;this.level(n.dataset.do,Number(n.value))})}view="list";on=null;at=0;touched=0;pads=new Map;get open(){return!this.el.hidden}get film(){return this.open&&this.view==="film"}show(t="list"){this.open||!this.host.ready()||(this.at=this.touched=performance.now(),this.el.hidden=!1,this.host.opened(),this.turn(t))}close(){this.open&&(this.el.hidden=!0,this.el.replaceChildren(),document.activeElement?.blur(),this.host.closed((performance.now()-this.at)/1e3))}fresh(){if(this.open&&(this.view==="best"||this.view==="badges")){const t=()=>[this.el.firstElementChild,this.scores].map(n=>n?.scrollTop??0),[e,i]=t();this.turn(this.view,this.on?.dataset.do),this.el.firstElementChild.scrollTop=e,this.scores&&(this.scores.scrollTop=i)}}step(){for(const t of navigator.getGamepads?.()??[])if(t){const e=o=>!!t.buttons[o]?.pressed,i=t.axes[0]??0,n=t.axes[1]??0,a={menu:e(9),take:e(0),back:e(1),up:e(12)||n<-.55,down:e(13)||n>.55,left:e(14)||i<-.55,right:e(15)||i>.55},r=this.pads.get(t.index);if(this.pads.set(t.index,a),!r)continue;for(const o of Object.keys(a))a[o]&&!r[o]&&(this.open?(this.touched=performance.now(),this.go(o)):o==="menu"&&this.show())}this.open&&this.host.event&&performance.now()-this.touched>Zb*1e3&&(this.host.playing()?this.host.leave():this.close())}mark(t){this.el.querySelector(".pick")?.classList.remove("pick"),this.on=t,(t.closest("label")??t).classList.add("pick"),t.focus()}get scores(){return this.el.querySelector(".everybody ol")}get rows(){return[...this.el.querySelectorAll("[data-do]")]}go(t){const e=this.rows,i=e.indexOf(this.on),n=e[i];if(t==="menu")this.close();else if(t==="back")this.back();else if(this.view==="best"&&(t==="up"||t==="down"))this.scores?.scrollBy({top:t==="up"?-120:120});else if(t==="up"||t==="down")this.mark(e[(i+(t==="up"?e.length-1:1))%e.length]),this.host.sound.tick();else if(n instanceof HTMLInputElement)t!=="take"&&this.level(n.dataset.do,Number(n.value)+(t==="left"?-1:1));else if(n.dataset.do==="look"&&t!=="take"){const{picture:a}=this.host;a.choose(Gn[(Gn.indexOf(a.want)+(t==="left"?Gn.length-1:1))%Gn.length])}else(t==="take"||n.dataset.do==="lang")&&this.take(n.dataset.do)}take(t){const{host:e}=this;if(e.sound.wake(),t==="close")this.close();else if(t==="back")this.back();else if(t==="two"||t==="best"||t==="badges")this.turn(t),t==="best"&&this.host.account.look();else if(t==="join")e.account.join("badges");else if(t==="film")Fb()||this.turn("film");else if(t==="leave")e.leave();else if(t==="pair")e.pair();else if(t==="look"){const{picture:i}=e;i.choose(Gn[(Gn.indexOf(i.want)+1)%Gn.length])}else if(t==="lang"){const i=Object.keys(Lr);I0(i[(i.indexOf(zr())+1)%i.length]),e.spoke(),this.turn("list","lang")}}back(){this.view==="list"?this.close():this.turn("list",this.view)}level(t,e){const{sound:i}=this.host;i.wake(),i.set(t,Math.max(0,Math.min(10,e))),t==="fx"&&i.sample(),this.levels()}levels(){for(const t of this.el.querySelectorAll("input")){const e=this.host.sound.levels[t.dataset.do]*(this.host.sound.muted&&t.dataset.do==="all"?0:1);t.value=`${e}`,t.style.setProperty("--v",`${e*10}%`)}}picture(){const t=this.el.querySelector("[data-do=look] span");t&&(t.innerHTML=this.looks())}looks(){const{want:t,level:e}=this.host.picture;return Gn.map(i=>`<b class="${i===t?"now":t==="auto"&&i===e?"is":""}">${tt(jb[i])}</b>`).join("")}turn(t,e){this.view=t,this.el.innerHTML=`<div class="sign ${t}">${t==="list"?this.list():`${t==="two"?this.two():t==="best"?this.best():t==="badges"?this.badges():`<h2>${tt("The film")}</h2>${Ob(tt("The film"))}`}<button data-do="back">${tt("Back")}</button>`}</div>`,this.levels(),this.mark(this.rows.find(i=>i.dataset.do===e)??this.rows[0]),this.scores?.querySelector(".mine")?.scrollIntoView({block:"center"})}list(){const t=this.host.playing();return`<h2>${tt(t?"Paused":"Menu")}</h2>
      <div><button data-do="close">${tt(t?"Continue":"Back")}${As(0)}</button>
      <button data-do="two">${tt("Two players")}<span class="pairs"><i></i><i></i></span></button>
      <button data-do="best">${tt("Scoreboard")}${As(90)}</button>
      ${this.host.event?"":`<button data-do="badges">${tt("Badges")}<span class="count">${xh()}</span></button>`}
      ${Ub()&&!this.host.event?`<button data-do="film">${tt("The film")}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2 18 10 5 18Z"/></svg></button>`:""}
      <button data-do="lang">${tt("Language")}<span>${Object.keys(Lr).map(e=>`<b class="${e===zr()?"now":""}">${Lr[e]}</b>`).join("")}</span></button></div>
      <div><button data-do="look">${tt("Picture")}<span class="looks">${this.looks()}</span></button>
      ${Yb.map(([e,i])=>`<label>${tt(i)}<input type="range" min="0" max="10" step="1" data-do="${e}"></label>`).join("")}
      ${t?`<button data-do="leave" class="exit">${tt("Exit")}${As(45)}</button>`:""}</div>`}two(){const t=["Start together, or step in later: the other pair of hands moves, and the squad splits in two.","With one person in the squad, move at the same time and somebody walks in, once a trip.","The two of you stay within eleven metres.","Fall, and you go on as somebody else, or come back at the next rescue.","Hands off for six seconds, and one person drives them all again."];return`<h2>${tt("Two players, one screen")}</h2>
      <div class="hands"><p class="one">${tt("One of you")}${Dh[0]}</p><p class="two">${tt("The other")}${Dh[1]}</p></div>
      <p class="also"><span class="keys">${tt("A gamepad each works too. So does a finger each, on the same glass.")}</span><span class="touch">${tt("A finger each, on the same glass. Two gamepads work too.")}</span></p>
      <ul>${t.map(e=>`<li>${tt(e)}</li>`).join("")}</ul>${this.host.playing()?"":`<button data-do="pair">${tt("Start with two")}${As(90)}</button>`}`}best(){const{account:t,event:e,face:i}=this.host,n=e?null:t.world;return`<h2>${tt("Scoreboard")}</h2>
      <div class="everybody"><h3>${tt(n?"How far everybody got":"Best trips")}</h3>${rp(n??Za(),i,1/0,t.me)}</div>`}badges(){const{account:t}=this.host;return`<h2>${tt("Badges")} <small>${xh()}</small></h2>${K0()}
      ${t.known?`<p class="also">${t.name?tt("Kept in your account, {name}",{name:t.name}):tt("Kept in your account")}</p>`:t.open?`<button data-do="join" class="exit">${tt("Sign in to keep your badges")}</button>`:`<p class="also">${tt("On this browser")}</p>`}`}}const ii=44100,qs=(s,t)=>typeof s=="number"?s:s(t),hi=s=>new Float32Array(Math.max(1,Math.round(s*ii))),bs=s=>440*2**((s-69)/12),Je=(s,t=0,e=1)=>Math.max(t,Math.min(e,s));function Hi(s){let t=s*2654435761>>>0||1;return(e=0,i=1)=>{t=t+1831565813>>>0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,e+((n^n>>>14)>>>0)/4294967296*(i-e)}}const je=(...s)=>t=>{if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++){const[i,n]=s[e];if(t<i){const[a,r]=s[e-1];return r+(n-r)*(t-a)/(i-a)}}return s[s.length-1][1]},fi=(s,t,e)=>i=>t+(s-t)*Math.exp(-i/e);function Bt(s,t){const e=hi(s),i=Hi(t);for(let n=0;n<e.length;n++)e[n]=i(-1,1);return e}function Pe(s,t){for(let e=0;e<s.length;e++)s[e]=s[e]*qs(t,e/ii);return s}const se=(s,t,e=8e-4)=>Pe(s,i=>Math.min(1,i/e)*Math.exp(-i/t));function Kt(s,t,e=0,i=1){const n=Math.round(e*ii);for(let a=Math.max(0,-n);a<t.length&&a+n<s.length;a++)s[a+n]=s[a+n]+t[a]*i;return s}const Qe=(s,...t)=>{const e=hi(s);for(const[i,n=1,a=0]of t)Kt(e,i,a,n);return e};function bi(s,t){const e=Math.tanh(t);for(let i=0;i<s.length;i++)s[i]=Math.tanh(s[i]*t)/e;return s}function Ut(s,t=1,e=.012){let i=0,n=1e-9;for(const r of s)i+=r;i/=s.length;const a=Math.min(s.length,Math.round(e*ii));for(let r=0;r<a;r++)s[s.length-1-r]=s[s.length-1-r]*r/a;for(let r=0;r<s.length;r++){const o=s[r]-i*(r<200||r>s.length-200?0:1);s[r]=o,n=Math.max(n,Math.abs(o))}for(let r=0;r<s.length;r++)s[r]=s[r]*t/n;return s}function pt(s,t,e,i=.707){let n=0,a=0,r=0,o=0,l=0,c=0;const h=typeof e=="function"||typeof i=="function";for(let f=0;f<s.length;f++){if(f===0||h&&f%24===0){const g=f/ii,p=Math.tan(Math.PI*Je(qs(e,g),12,ii*.46)/ii);c=1/qs(i,g),r=1/(1+p*(p+c)),o=p*r,l=p*o}const u=s[f],d=u-a,x=r*n+o*d,v=a+o*n+l*d;n=2*x-n,a=2*v-a,s[f]=t==="lp"?v:t==="bp"?c*x:u-c*x-v}return s}function Nh(s,t){const e=1-Math.exp(-2*Math.PI*t/ii);let i=0;for(let n=0;n<s.length;n++)i+=(s[n]-i)*e,s[n]=i;return s}const Ri=(s,t,e,i)=>Kt(s,pt(s.slice(),"bp",t,e),0,i);function za(s,t,e=0,i=0){const n=hi(s);let a=i;const r=(o,l)=>o<l?2*o/l-(o/l)**2-1:o>1-l?((o-1)/l)**2+2*(o-1)/l+1:0;for(let o=0;o<n.length;o++){const l=qs(t,o/ii)/ii;a=(a+l)%1;let c=2*a-1-r(a,l);if(e){const h=(a+e)%1;c=(c-(2*h-1-r(h,l)))*.7}n[o]=c}return n}function qi(s,t,e=0){const i=hi(s);let n=e;for(let a=0;a<i.length;a++)n+=qs(t,a/ii)/ii,i[a]=Math.sin(n*2*Math.PI);return i}function Cn(s,t,e=0){const i=hi(s),n=Hi(e+5);for(const[a,r,o]of t){if(a>ii*.45)continue;const l=2*Math.PI*a/ii,c=10**(-3/(r*ii)),h=Math.cos(l)*c,f=Math.sin(l)*c,u=e?n(0,6.283):0;let d=Math.cos(u)*o,x=Math.sin(u)*o;for(let v=0,g=Math.min(i.length,Math.round(r*1.2*ii));v<g;v++){const p=d*h-x*f;x=d*f+x*h,d=p,i[v]=i[v]+x}}return i}function Ba(s,t,e){const i=hi(s),n=ii/t,a=8192,r=new Float32Array(a),o=Math.ceil(n),l=new Float32Array(o*2+2),c=Hi(e.seed??Math.round(t)),h=10**(-3/(t*e.ring));let f=0,u=0,d=0;const x=e.pull??0;for(let y=0;y<o;y++)f+=(c(-1,1)-f)*e.bright,d+=((y<3?o*.22:0)-d)*e.bright,l[y]=f*(1-x)+d*x,u+=l[y]/o;const v=Math.round(n*e.pick);for(let y=0;y<o;y++)l[y]=l[y]-u;for(let y=l.length-1;y>=v;y--)l[y]=l[y]-l[y-v];let g=0;const p=e.stiff?n>120?3:n>80?2:1:0,w=-(e.stiff??0),m=new Float32Array(4),b=new Float32Array(4),A=p*(1-w)/(1+w);for(let y=0;y<i.length;y++){const M=n/(e.bend?2**(e.bend(y/ii)/1200):1)-e.damp-A,_=y-M,R=Math.floor(_),L=_-R,N=Q=>r[R+Q+a&a-1],U=N(-1),P=N(0),B=N(1),W=N(2),J=y<M?0:P+.5*L*(B-U+L*(2*U-5*P+4*B-W+L*(3*(P-B)+W-U)));let X=((1-e.damp)*J+e.damp*g)*h;g=J;for(let Q=0;Q<p;Q++){const Z=w*X+m[Q]-w*b[Q];m[Q]=X,b[Q]=Z,X=Z}X+=y<l.length?l[y]:0,r[y&a-1]=X,i[y]=X}if(e.hear){const y=Math.round(n*e.hear);for(let M=i.length-1;M>=y;M--)i[M]=i[M]-i[M-y]*.85}return i}const $b={uh:[440,1020,2240,3300],ah:[730,1090,2440,3400],oh:[450,800,2620,3300],oo:[310,870,2250,3200],er:[490,1350,1690,3200],ee:[300,2250,3e3,3600],ae:[660,1720,2410,3500],mm:[250,900,2100,3e3]};function dl(s){const t=hi(s.len),e=Hi(s.seed),i=Bt(s.len,s.seed+9);let n=0,a=1,r=1,o=0,l=0;for(let f=0;f<t.length;f++){const u=f/ii;n+=qs(s.pitch,u)*a/ii,n>=1&&(n-=1,l^=1,o+=(e(-1,1)-o)*.35,a=1+e(-1,1)*s.rough*.09+o*s.rough*.16,r=(l?1:1-s.rough*.62)*e(1-s.rough*.45,1));const d=n<.6?Math.sin(Math.PI*n/.44)*Math.exp(2.4*n-1.4):-1.02*Math.exp(-(n-.6)/.028);t[f]=(d*r+i[f]*s.breath*(.35+.65*(n<.6?1:.2)))*qs(s.loud,u)}const c=hi(s.len),h=[1,.62,.3,.16];for(let f=0;f<4;f++){const u=je(...s.mouth.map(([d,x])=>[d,$b[x][f]/s.size]));Kt(c,pt(t.slice(),"bp",d=>u(d)*(1+.03*Math.sin(d*31+f)),5+f*2),0,h[f])}return pt(c,"hp",105/s.size),bi(Ut(c),s.push??1.6)}function wl(s,t,e){return se(qi(e*6,i=>s*(1+t*i/e)),e,.0015)}function Fi(s,t,e,i,n,a,r=1){const o=hi(s),l=Hi(n);for(let c=0;c<t;c++){const h=l()**r;Kt(o,a(l,c),e+(i-e)*h,l(.35,1)*(1-h*.55))}return o}const wi={damp:.07,side:.35,drive:2.4,lean:.25,scrape:.32,pull:.6,hear:.23,pick:.13,open:.62,cab:5e3,mid:.2,peak:.6,weigh:.75,stiff:.5,vib:4},bf=(s,t,e)=>{const i=bs(s),n=hi(t),a=e?.5:Math.min(.42,wi.damp+i/4200),r=e?void 0:o=>10*Math.exp(-o/.03)+wi.vib*Math.sin(o*34)*Math.min(1,Math.max(0,o-.2)*4);for(const[o,l,c]of[[0,1,1],[-1.6,.7,wi.side]])Kt(n,Ba(t,i*2**(o/1200),{bright:e?.34:wi.open,damp:a,ring:(e?.4:Math.max(2.6,8-i/130))*c,pick:wi.pick,hear:wi.hear,seed:s,pull:wi.pull,stiff:wi.stiff,bend:r}),0,l);Ut(Nh(n,i*wi.weigh)),Kt(n,pt(se(Bt(.03,s+300),.0028),"bp",3100,.8),0,e?.3:wi.scrape),pt(n,"hp",120),Ri(n,620,.9,-.2),Ri(n,1700,.9,wi.mid),Ut(n);for(let o=0;o<n.length;o++){const l=n[o]*(e?1.6:wi.drive);n[o]=Math.tanh(l+wi.lean*l*l*Math.exp(-l*l))}return Ri(n,2600,1.2,wi.peak),Ri(n,115,1.4,.4),Ut(pt(pt(pt(n,"hp",85),"lp",wi.cab,.9),"lp",wi.cab*1.25,.6),.9,.1)},Cp={gtr:{from:40,to:82,step:3,cook:s=>bf(s,2.2,!1)},chug:{from:40,to:70,step:3,cook:s=>bf(s,.45,!0)},bass:{from:28,to:52,step:3,low:!0,cook:s=>{const t=bs(s),e=Ba(1.1,t,{bright:.42,damp:.36,ring:1.9,pick:.17,hear:.3,seed:s,pull:.6,stiff:.6});return Ut(Nh(e,t*1.5)),Kt(e,se(qi(1.1,t),.42,.006),0,.12),Ri(e,750,1,.9),bi(e,2.2),Ut(pt(pt(e,"hp",48),"lp",3200),.95,.06)}},upright:{from:28,to:52,step:3,low:!0,cook:s=>{const t=bs(s),e=Ba(1.2,t,{bright:.14,damp:.5,ring:1.5,pick:.3,seed:s+1,pull:.5,stiff:.6,bend:i=>26*Math.exp(-i/.04)});return Ut(Nh(e,t*1.5)),Kt(e,se(qi(1.2,t),.5,.01),0,.2),Ri(e,480,1,.8),bi(e,1.6),Kt(e,pt(se(Bt(.05,s),.012),"bp",900,1.5),0,.4),Ut(pt(pt(e,"hp",48),"lp",2200),.95,.06)}},organ:{from:48,to:84,step:4,low:!0,cook:s=>{const t=i=>bs(s)*2**(11*Math.sin(i*41)/1200),e=za(1.5,t,.5);return Kt(e,za(1.5,i=>t(i)*2,.25),0,.5),Kt(e,qi(1.5,i=>t(i)*4),0,.25),pt(pt(e,"hp",260),"lp",3800),Ri(e,1400,1.5,.8),Ut(Pe(e,je([0,0],[.008,1],[1.38,.92],[1.5,0])),.6)}},whistle:{from:74,to:94,step:4,cook:s=>{const t=bs(s),e=Hi(s),i=Array.from({length:12},()=>e(-7,7)),n=je(...i.map((l,c)=>[c*.2,l])),a=l=>t*2**((-140*Math.exp(-l/.035)+n(l)+24*Math.sin(l*35)*Math.min(1,Math.max(0,l-.18)*3))/1200),r=je([0,0],[.05,.85],[.25,1],[1.7,.8],[2.1,0]),o=qi(2.1,a);return Kt(o,qi(2.1,l=>a(l)*2),0,.055),Kt(o,qi(2.1,l=>a(l)*3),0,.012),Kt(o,pt(Bt(2.1,s),"bp",a,9),0,.3),Kt(o,pt(Bt(2.1,s+1),"bp",5200,.8),0,.018),Ut(Pe(o,r),.8)}},brass:{from:57,to:81,step:4,cook:s=>{const t=bs(s),e=hi(1.5);return[[1,-6,0],[.85,7,.013],[.6,1,.024]].forEach(([i,n,a],r)=>{const o=Hi(s*3+r),l=je(...Array.from({length:10},(f,u)=>[u*.17,o(-6,6)])),c=o(31,36),h=za(1.45,f=>t*2**((n+l(f)-75*Math.exp(-f/.022)+15*Math.sin(f*c)*Math.min(1,Math.max(0,f-.3)*3))/1200),0,r/3);pt(h,"lp",f=>t*1.2+je([0,200],[.045,3300],[.16,2e3],[1.05,1700],[1.4,300])(f)*(1+.13*Math.sin(f*c+1)),.75),Kt(h,pt(Bt(1.45,s+r),"bp",2100,.8),0,.035),Kt(e,Pe(h,je([0,0],[.034,1],[.13,.76],[1.02,.7],[1.42,0])),a,i)}),pt(e,"hp",210),Ri(e,1180,1.8,.8),Ri(e,2400,2,.4),Ut(e,.8)}},glock:{from:72,to:96,step:4,cook:s=>{const t=bs(s);return Ut(Qe(1.7,[Cn(1.7,[[t,1.9,1],[t*2.756,.75,.42],[t*5.404,.3,.2],[t*8.93,.12,.1]])],[pt(se(Bt(.01,s),.0015),"hp",3e3),.3]),.8,.2)}},pad:{from:48,to:76,step:4,low:!0,cook:s=>{const t=hi(4.2),e=Hi(s);for(let i=0;i<5;i++){const n=(i-2)*6,a=e(3.8,5.6),r=e(0,6);Kt(t,za(4.2,o=>bs(s)*2**((n+6*Math.sin(o*a+r))/1200),0,e()),0,.3)}return pt(pt(t,"lp",je([0,500],[1.6,1700],[4.2,700])),"hp",180),Ri(t,900,1.2,.5),Ut(Pe(t,je([0,0],[.5,.8],[1.6,1],[3.1,.9],[4.2,0])),.7)}}},gr=(s,t,e,i,n,a,r,o=1)=>{const l=se(qi(s,fi(t,e,i)),n,.0012);return Kt(l,se(qi(s,fi(t*1.62,e*1.59,i)),n*.6),0,.6*o),Kt(l,pt(se(Bt(s,r),.02),"lp",3800),0,a),Ut(bi(l,1.6),.95,.04)},Eo=(s,t,e,i,n)=>{const a=Hi(e*31),r=Array.from({length:s>1?110:60},()=>{const l=i*(15500/i)**a()**.8;return[l,t*7*(i/l)**.55*a(.6,1.3),a(.3,1)*Math.min(1,(l/(i*1.8))**1.2)]}),o=Cn(s,r,e);return Ut(o),Kt(o,se(pt(pt(Bt(s,e),"hp",i*1.4),"lp",13500),t*.55),0,n*.32),Pe(o,l=>Math.min(1,l/.0012))},bc=(s,t,e)=>Ut(Qe(t,[Cn(t,[[s,t*.9,1],[s*2.42,t*.4,.5],[s*4.1,t*.2,.25]])],[pt(se(Bt(.01,e),.002),"bp",s*2,1),.6]),.9),yf=(s,t,e,i,n,a=5200,r=10500)=>Ut(pt(Fi(s,t,0,e,n,o=>se(Cn(i*5,[[o(a,r),i*6,1],[o(a,r)*1.31,i*4,.6]],Math.floor(o(1,999))),i),1.4),"hp",3500),.9),Qb={kick:()=>{const s=se(qi(.32,fi(210,58,.022)),.085,.001);return Kt(s,pt(se(Bt(.03,1),.006),"bp",2900,.7),0,1.1),Kt(s,se(qi(.32,fi(420,160,.01)),.03),0,.5),Ut(pt(bi(s,2.4),"hp",45),1,.05)},snare:()=>{const s=Cn(.4,[[186,.22,1],[278,.16,.5],[331,.17,.75],[418,.12,.4],[502,.1,.4],[637,.08,.3],[840,.06,.25]],2),t=pt(pt(Bt(.4,2),"hp",1300,.8),"lp",fi(9500,4200,.07));return Ri(t,2100,1.4,.7),Ri(t,4700,1.6,.6),Pe(t,e=>e<.0025?.25:Math.exp(-(e-.0025)/.042)+.28*Math.exp(-e/.11)),Ut(bi(Qe(.4,[Ut(s),.62],[Ut(t),.62],[pt(se(Bt(.02,3),.0018),"bp",2900,.6),.9]),1.35),.95,.06)},brush:()=>Ut(Pe(pt(pt(Bt(.17,4),"hp",1900),"lp",7400),je([0,0],[.012,1],[.05,.45],[.17,0])),.8),sweep:()=>Ut(Pe(pt(pt(Bt(.62,5),"bp",je([0,2300],[.3,4300],[.62,2600]),.7),"hp",1300),je([0,0],[.24,1],[.62,0])),.7),rim:()=>bc(1720,.07,6),hat:()=>Ut(Eo(.12,.022,7,3400,.9),.7),open:()=>Ut(Eo(.6,.12,8,3e3,.9),.7,.08),ride:()=>{const s=Eo(1.6,.36,9,900,.18);return Kt(s,Cn(1.6,[[2470,1.3,.4],[3390,1,.3],[4610,.8,.25]],3),0,.3),Kt(s,pt(se(Bt(.02,10),.0015),"bp",5200,.7),0,.9),Ut(pt(s,"hp",700),.7,.3)},crash:()=>Ut(Pe(pt(Eo(2.2,.55,11,480,1.5),"hp",420),s=>.55+.45*Math.min(1,s/.03)),.8,.5),tomhi:()=>gr(.4,260,178,.03,.11,.3,12),tommid:()=>gr(.5,190,124,.035,.15,.28,13),tomlow:()=>gr(.65,140,84,.04,.2,.26,14),timp:()=>{const s=se(Cn(1.6,[[73.4,1.7,1],[110,1.3,.6],[146,1,.4],[183,.7,.25]]),.5,.004);return Kt(s,pt(se(Bt(.08,15),.02),"lp",900),0,.8),Ut(bi(s,1.4),.95,.1)},bongohi:()=>gr(.2,520,412,.012,.045,.35,16,.7),bongolow:()=>gr(.28,370,292,.014,.07,.3,17,.7),hoofa:()=>bc(920,.11,18),hoofb:()=>bc(690,.13,19),tamb:()=>yf(.22,16,.05,.022,20),shaker:()=>Ut(Pe(pt(pt(Bt(.09,21),"bp",6800,1.1),"hp",3600),je([0,0],[.03,1],[.09,0])),.6),sleigh:()=>yf(.42,26,.09,.045,22,3900,7800),clap:()=>{const s=hi(.24);return[0,.011,.021].forEach((t,e)=>Kt(s,se(Bt(.2,23+e),e===2?.05:.006),t,e===2?.9:.7)),Ut(pt(pt(s,"bp",1450,1),"hp",700),.9)}},Jb={gtr:.16,chug:.05,bass:.05,upright:.09,organ:.035,whistle:.07,brass:.08,glock:.5,pad:.4},ty=.34,Sf={gtr:[.66,-.14,.42],chug:[.5,-.4,.2],bass:[.26,0,0],upright:[.27,0,.03],organ:[.15,.42,.16],whistle:[.12,.12,.55],brass:[.25,.3,.3],glock:[.34,.22,.4],pad:[.2,-.1,.3],kick:[.4,0,0],snare:[.52,.05,.1],brush:[.27,.08,.05],sweep:[.09,.1,.05],rim:[.26,.1,.2],hat:[.17,.3,0],open:[.18,.3,.05],ride:[.29,.35,.05],crash:[.33,-.3,.1],tomhi:[.27,-.25,.12],tommid:[.28,.05,.12],tomlow:[.28,.3,.12],timp:[.32,0,.2],bongohi:[.2,.35,.12],bongolow:[.24,.45,.12],hoofa:[.17,-.35,.16],hoofb:[.19,-.28,.16],tamb:[.17,.4,.05],shaker:[.14,-.35,0],sleigh:[.15,-.3,.1],clap:[.2,0,.15]};[...Object.entries(Qb).map(([s,t])=>({name:s,low:!1,cook:t})),...Object.entries(Cp).flatMap(([s,t])=>{const e=[];for(let i=t.from;i<t.to+t.step;i+=t.step)e.push({name:`${s}${i}`,low:!!t.low,cook:()=>t.cook(i)});return e})];function ey(s,t=0){const e=Cp[s];if(!e)return{name:s,rate:2**(t/12)};const i=e.from+Math.ceil((e.to-e.from)/e.step)*e.step,n=Math.max(e.from,Math.min(i,e.from+Math.round((t-e.from)/e.step)*e.step));return{name:`${s}${n}`,rate:2**((t-n)/12)}}const Rp={C:0,D:2,E:4,F:5,G:7,A:9,B:11},iy=s=>{const t=/^([A-G])([#b]?)(\d)$/.exec(s);return Rp[t[1]]+(t[2]==="#"?1:t[2]==="b"?-1:0)+12*(Number(t[3])+1)},ny=s=>{const t=/^([A-G])([#b]?)(.*)$/.exec(s),e=(Rp[t[1]]+(t[2]==="#"?1:t[2]==="b"?11:0))%12,i=t[3];return{root:e,tones:i==="m"?[0,3,7]:i==="7"?[0,4,7,10]:i==="m7b5"?[0,3,6,10]:[0,4,7]}},Ca=s=>s.split("|").map(t=>{let e=0;return t.trim().split(/\s+/).flatMap(i=>{const[n,a]=i.split(":"),r=Number(a)*2,o={at:e,m:n==="r"?0:iy(n),len:r};return e+=r,n==="r"?[]:[o]})}),Ra=s=>s.split(" ").map(ny),Fr={meadow:{bpm:118,key:40,ca:Ra("Em D C D Em G C B7"),cb:Ra("Am Em Am Em C G Am B7"),a:Ca("B4:3 D5:1 E5:4 | D5:2 B4:2 A4:4 | G4:3 A4:1 B4:4 | A4:2 G4:2 D4:4 | B4:3 D5:1 E5:4 | G5:3 F#5:1 D5:4 | E5:3 D5:1 C5:2 B4:2 | B4:6 r:2"),b:Ca("C5:2 B4:1 A4:1 E5:4 | B4:6 G4:2 | C5:2 D5:1 C5:1 A4:4 | G4:2 F#4:2 E4:4 | E5:3 E5:1 D5:2 C5:2 | D5:3 B4:1 G4:4 | A4:2 B4:2 C5:2 E5:2 | D#5:6 r:2")},shore:{bpm:148,key:45,ca:Ra("Am G F E Am G F E"),cb:Ra("Dm Am Dm Am F C Dm E"),a:Ca("E4:3 F4:1 E4:2 C4:2 | D4:3 E4:1 D4:2 B3:2 | C4:3 D4:1 C4:2 A3:2 | B3:2 C4:1 B3:1 G#3:4 | A4:3 B4:1 C5:2 A4:2 | B4:3 A4:1 G4:2 D4:2 | A4:2 G4:1 F4:1 E4:2 F4:2 | E4:6 r:2"),b:Ca("D4:2 F4:2 A4:4 | G4:2 F4:1 E4:1 C4:4 | D4:2 F4:2 A4:2 B4:2 | C5:4 A4:4 | A4:3 G4:1 F4:4 | G4:3 F4:1 E4:4 | F4:2 E4:2 D4:2 C4:2 | B3:4 E4:2 G#4:2")},snow:{bpm:114,key:38,ca:Ra("Dm Bb Gm A Dm F Gm A7"),cb:Ra("Bb F Gm Dm Bb F Em7b5 A7"),a:Ca("D5:2 A4:2 F5:3 E5:1 | D5:4 Bb4:4 | G4:2 Bb4:2 D5:3 C5:1 | C#5:6 A4:2 | D5:2 A4:2 F5:3 G5:1 | A5:4 F5:2 C5:2 | Bb4:2 D5:2 G5:3 F5:1 | E5:4 C#5:4"),b:Ca("D5:3 C5:1 Bb4:4 | C5:3 A4:1 F4:4 | Bb4:2 A4:2 G4:2 D5:2 | A4:6 r:2 | D5:3 E5:1 F5:4 | C5:3 D5:1 A4:4 | G4:2 Bb4:2 E5:2 D5:2 | C#5:4 E5:4")}},hn=(s,t)=>s.tones.slice(0,3).map(e=>{let i=s.root+e;for(;i<t;)i+=12;for(;i>=t+12;)i-=12;return i}).sort((e,i)=>e-i),xr=(s,t)=>{for(let e=t-3;e>t-12;e--)if(s.tones.some(i=>(s.root+i-e)%12===0))return e;return t-12},_f=s=>{let t=s.root;for(;t<28;)t+=12;return t};function sy(s,t){const e=Fr[t.place],i=[],n=Hi(s*7+3),a=t.heat,r=Math.floor(s/8)%4,o=s%8,l={snare:.07,brush:.04,whistle:.12,brass:.05,glock:.05,clap:.06},c=(w,m,b,A,y,M)=>{b>0&&i.push({at:Math.max(0,m+(l[w]??0)+n(-.045,.06)),i:w,v:b*n(.8,1.08),...A===void 0?{}:{m:A+n(-.03,.03)},...y===void 0?{}:{len:y},...M?{slide:M}:{}})},h=(w,m,b=1)=>{for(let A=0;A<16;A++){const y=m[A%m.length];y!=="-"&&c(w,A,Number(y)/9*b)}},f=r===2,u=(f?e.cb:e.ca)[o],d=(f?e.cb:e.ca)[(o+1)%8],x=(f?e.b:e.a)[o],v=_f(u),g=_f(d);if(t.danger){const w=e.key+(e.key<40?12:0),m=o%4===3?[0,0,1,0,6,5,3,1]:[0,0,1,0,3,1,0,-2],b=w-12<28?w:w-12;if(m.forEach((A,y)=>{const M=w+A;c(y%2?"chug":"gtr",y*2,y%2?.9:.8,M<40?M+12:M,2),c("chug",y*2+1,.4,w,1),c("bass",y*2,.85,b+A,1.8)}),h("kick","9---9---9---9---"),h("snare",o%2?"----9-----4-9-56":"----9-------9---",.95),h("tomlow","9--6--7---6--7--",.75),h("tommid","--5-----6-5---6-",.6),h(t.place==="snow"?"sleigh":"tamb","--7---7---7---7-",.9),o%4===0&&(c("crash",0,.8),c("timp",0,.9)),o%2===0)for(const A of[12,13+(o%4?5:0),19])c("brass",0,.75,w+12+A-(w>45?12:0),7);if(o%2===1)for(const A of[12,18])c("organ",0,.7,w+12+A-12,15);return i}const p=(w,m,b,A=1)=>{for(const y of x)c(w,y.at,b*(y.at%8?.8:1)*(.86+.14*Math.sin((o*16+y.at)/128*Math.PI))*(y.len>5?1:.9),y.m+m,y.len*A,w==="gtr"&&y.len>5?n()>.4?-1:-2:w==="brass"&&y.len>6?-.6:0)};if(t.place==="meadow"){if(t.soft)return p(r%2?"whistle":"gtr",r%2?12:-12,.7),h("hoofa","7--5----7--5----",.7),h("hoofb","----7--5----7--5",.7),hn(u,52).forEach((m,b)=>c("gtr",4+b*.3,.28,m,5)),i;if(r===0)p("gtr",-12,.95);else if(r===1)p("whistle",12,.95),o%2&&hn(u,50).forEach((m,b)=>c("gtr",10+b*2,.42,m,5));else if(r===2){if(p("gtr",0,.8),a>.4)for(const m of x)m.len>3&&c("brass",m.at,.6,xr(u,m.m),m.len)}else if(p("gtr",-12,.95),p("whistle",12,.7),a>.4)for(const m of x)c("brass",m.at,.55,xr(u,m.m),m.len*.9);const w=v+7>45?v-5:v+7;if(a<.55)c("bass",0,.95,v,5),c("bass",8,.85,w,5),o%4===3&&(c("bass",12,.7,v+(g>v?2:-1),2),c("bass",14,.75,g-(g>v?1:-2),2));else for(let m=0;m<8;m++)c("bass",m*2,m%4?.72:.95,m%4===2?w:v,1.7);if(a<.16?(h("hoofa","8--66---8--66---",.95),h("hoofb","----7--66---7--6",.95),h("kick","7-------7-------",.8)):(h("brush","3373337333733373",1.1),h("kick",a>.6?"9---8---9---8---":"9-------9--5----",.95),a<.5&&h("hoofa","--5---5---5---5-",.7)),a>.1)for(const m of[4,12])hn(u,52).forEach((b,A)=>c("chug",m+A*.12,.62,b,2));if(a>.34&&(h("snare","----8-------8---",.8),h("shaker","5-7-5-7-5-7-5-7-")),a>.5&&(h("tamb","--6---8---6---8-"),o%2===0&&hn(u,60).forEach(m=>c("organ",0,.6,m,14))),a>.68)for(let m=0;m<16;m++)m%4!==1&&c("chug",m,m%4?.42:.66,v+12,1)}else if(t.place==="shore"){const w=(b,A)=>{for(const y of x)for(let M=0;M<y.len;M++)c("gtr",y.at+M,A*(M?M%2?.5:.7:1)*(.88+.12*Math.sin((y.at+M)/5)),y.m+b,M===y.len-1?1.8:1.3,M===0&&y.len>7?-1:0)};if(t.soft)return p("gtr",0,.6),h("bongohi","7--5--6-7--5--6-",.7),h("bongolow","--6---7---6-7---",.7),h("shaker","4-6-4-6-4-6-4-6-",.7),i;if(r===0)w(0,.92);else if(r===1){p("organ",12,1.15,.9);for(const b of[2,6,10,14])hn(u,57).forEach((A,y)=>c("gtr",b+y*.15,.3,A,1.6))}else if(r===2){if(p("gtr",0,.95),a>.4)for(const b of x)b.len>3&&c("brass",b.at,.55,xr(u,b.m)+12,b.len)}else w(0,.9),p("organ",12,.7,.85),a>.4&&o%2===0&&hn(u,64).forEach(b=>c("brass",0,.55,b,6));o===0&&r!==2&&[0,1,2,3,4,5,6,7,8,9,10,11].forEach(b=>c("chug",b*.5,.5-b*.02,64-b*2,.7));const m=v+7>47?v-5:v+7;if([v,v,v,v,m,m,v+12,m].forEach((b,A)=>c("bass",A*2,A%4?.74:.95,b>52?b-12:b,1.8)),h("bongohi",a<.3?"8--6--7-8--6-67-":"--6---6---6---6-",a<.3?1:.7),a<.3&&h("bongolow","--7-7---7-7-7---"),h("kick",a>.55?"9-----7-9-9-----":"9-------9-------",.95),a<.12?h("rim","----8-------8---"):h("snare","----9-8-----9---",.88),h(a>.45?"ride":"hat","8-5-7-5-8-5-7-5-",1),a>.3)for(const b of[4,12])hn(u,57).forEach((A,y)=>c("chug",b+y*.12,.6,A,1.5));if(a>.5&&(h("tamb","--6---8---6---8-"),r%2===0))for(const b of[2,6,10,14])hn(u,60).forEach(A=>c("organ",b,.6,A,1.4));a>.72&&h("tomlow","9--9--9---9--9--",.55)}else{if(o%2===0?hn(u,55).forEach(b=>c("pad",0,t.soft?.9:.8,b)):hn(u,55).forEach(b=>c("pad",0,.6,b)),t.soft)return p("glock",12,.7),h("sleigh","6---4---6---4---",.7),i;if(r===0)p("glock",12,1);else if(r===1){p("whistle",12,.85);for(const b of x)b.len>2&&c("glock",b.at+2,.4,b.m+12)}else if(r===2){if(p("gtr",-12,1),a>.45)for(const b of x)b.len>3&&c("brass",b.at,.5,xr(u,b.m),b.len)}else if(p("glock",12,.95),p("gtr",0,.7),a>.4)for(const b of x)c("brass",b.at,.5,xr(u,b.m),b.len*.9);const w=hn(u,50),m=v+7>45?v-5:v+7;if([0,1,2,1,0,2,1,2].forEach((b,A)=>{(a>.08||A%2===0)&&c("gtr",A*2+(A%2?.22:0),A%4?.3:.4,w[b],3)}),a<.4?(c("upright",0,.95,v,6),c("upright",8,.8,m,6)):[v,m,v+(u.tones[1]??3),g>v?g-1:g+1].forEach((b,A)=>c("upright",A*4,A?.8:.95,b,3.6)),h("sleigh",a>.3?"8-4-6-4-8-4-6-4-":"8---5---8---5---"),h("kick",a>.6?"9---7---9---7---":"9-------8-------",.8),a>.1&&(h("brush","----8--4----8--4",1.2),a<.6&&(c("sweep",0,.8),c("sweep",8,.7))),a>.45&&h("snare","----7-------7---",.7),a>.6&&(h("tomlow","9-----6-8-----6-",.6),h("timp","9---------------",.7),o%2===0&&hn(u,62).forEach(b=>c("organ",0,.45,b,14))),a>.75)for(let b=0;b<16;b+=2)c("chug",b,b%4?.45:.7,v+12<40?v+24:v+12,1.4)}return o===7&&a>.12&&["tomhi","tomhi","tommid","tommid","tommid","tomlow","tomlow","tomlow"].forEach((m,b)=>c(m,8+b,.55+b*.05)),o===0&&s&&a>.2&&c("crash",0,.7),i}const Dp=[0,3,5,7,10],yc=s=>Dp[(s%5+5)%5]+12*Math.floor(s/5);function ay(s,t,e=0){const i=Fr[t].key+(Fr[t].key<40?12:0),n=[],a=(o,l,c,h,f)=>{n.push({at:l,i:o,v:c,...h===void 0?{}:{m:h},...f===void 0?{}:{len:f}})},r=(o,l,c,h=14)=>c.forEach((f,u)=>a("gtr",o+u*.22,l*(1-u*.05),i+f,h));switch(s){case"win":[[0,8,[8,12,15]],[5,10,[10,14,17]],[10,12,[12,16,19]]].forEach(([o,l,c])=>{for(const h of c)a("brass",o,.95,i+h+12-(i>45?12:0),o===10?13:4),a("organ",o,.7,i+h,o===10?14:4);a("bass",o,1,i-12+l-12<28?i-12+l:i-24+l,6),a("kick",o,1),a("timp",o,.8)}),r(10,.8,[0,7,12,16,19,24],24),a("crash",10,1);for(let o=0;o<9;o++)a("snare",1+o,.25+o*.05);[24,28,31,36,40].forEach((o,l)=>a("glock",11+l*1.5,.8,i+o));break;case"lose":[[0,0],[5,0],[8.6,0],[10,0],[15,3],[18.6,2],[20,2],[23.6,0],[25,0],[28.6,-1],[30,0]].forEach(([o,l])=>{const c=o%5===0;a("gtr",o,c?1:.75,i+l,o===30?18:c?4:1.3),a("gtr",o,.6,i+l+(l===3?4:l===2?5:l===-1?8:7),o===30?18:c?4:1.3),a("timp",o,c?1:.5)}),a("bass",0,.9,i-12<28?i:i-12,14),a("bass",30,1,i-12<28?i:i-12,18),a("sweep",29.5,.7);break;case"down":[7,6,3].forEach((o,l)=>a("gtr",l*1.7,.95,i+o,9)),a("timp",0,1),a("timp",3.4,.7);break;case"rescue":{const o=yc(e)+12;a("brass",0,.9,i+o+7,1.4),a("brass",1.5,.95,i+o+12,6),a("brass",1.5,.7,i+o+7,6),a("gtr",0,.8,i+7,6),a("gtr",1.5,.95,i+12,9),a("tamb",1.5,1),a("clap",1.5,.9),a("clap",3,.7);break}case"pass":a("gtr",0,.8,i+7,4),a("gtr",2,.95,i+12,12),a("rim",0,.8);break;case"rest":[12,19,24,28,31,36].forEach((o,l)=>a("glock",l*1.6,.85,i+o+12));for(const o of[12,16,19])a("pad",0,1,i+o);break;case"cards":r(0,.7,[0,7,12,15,19]),[24,27,31,34,36].forEach((o,l)=>a("glock",.6+l*.7,.7,i+o)),a("tamb",0,1),a("sweep",0,.8);break;case"pick":r(0,.75,[12,19,24],8),a("clap",0,.9),a("glock",.8,.8,i+36),a("glock",1.8,.8,i+43);break;case"arrive":a("gtr",0,.9,i,3),a("gtr",2,.8,i+7,3),r(4,.85,[0,7,12,19],16),a("timp",4,.8),a("crash",4,.55);break;case"boss":for(let o=0;o<8;o++)a("timp",o,.3+o*.09);for(const o of[0,1,7])a("brass",8,1,i+12+o,11);a("gtr",8,1,i,14),a("gtr",8,.8,i+1,14),a("crash",8,.9);break;case"heal":a("glock",0,.7,i+31),a("glock",.8,.8,i+36);break;case"bank":{const o=Math.min(10,Math.floor(e/3));[0,2,3,5].forEach((l,c)=>a("glock",c*.6,.75,i+24+yc(o+l))),e>11&&(a("brass",1.8,.7,i+24+yc(o)-12,4),a("clap",1.8,.8));break}case"broken":[6,3,1].forEach((o,l)=>a("chug",l*1.1,.9-l*.1,i+o+12,2));break}return n}const dn=(s,t,e=.012)=>Qe(e*9,[Cn(e*9,[[s,e*7,1],[s*1.47,e*5,.7],[s*2.19,e*4,.6],[s*3.31,e*2.5,.4]],t),.6],[pt(se(Bt(.02,t),.002),"hp",2200),.8]),fn=(s,t,e,i,n)=>se(qi(s,fi(t,e,i)),n,.0012);function To(s){const t=hi(s.len),e=s.seed,[i,n,a,r]=s.body,[o,l,c,h]=s.low,f=Math.round(.0011*44100),u=hi(.02);for(let v=0;v<f;v++)u[v]=1-2*v/f;Kt(t,u,0,s.crack),Kt(t,pt(se(Bt(.05,e),.0045),"hp",1700),0,s.crack*.8);const d=pt(pt(Bt(s.len,e+1),"lp",fi(n*1.5,a*1.6,r*.9),.8),"hp",180);s.barrel&&Ri(d,s.barrel[0],2.4,s.barrel[1]),Kt(t,Pe(d,v=>Math.min(1,v/6e-4)*(Math.exp(-v/(r*.8))+.22*Math.exp(-v/(r*3.2)))),0,i*3.4),Kt(t,fn(s.len,l,c,h*.4,h),0,o*.34),bi(t,s.push);const x=pt(t.slice(0,Math.round(.12*44100)),"lp",1500);for(const[v,g,p]of[[.068,.26,1500],[.121,.2,1150],[.19,.16,900],[.302,.12,700],[.45,.07,520]])Kt(t,pt(x.slice(),"lp",p),v,g*s.tail);Kt(t,Pe(pt(Bt(s.len,e+2),"lp",fi(3200,420,.16)),v=>Je((v-.01)/.03)*Math.exp(-v/.2)),0,.42*s.tail);for(const[v,g,p]of s.steel??[])Kt(t,dn(g,e+Math.round(v*100)),v,p);return Ri(t,2300,.8,.35),Ut(pt(t,"hp",75),1,.05)}function Ho(s,t,e){const i=Hi(t);return Ut(bi(Qe(s,[fn(s,190/e,62/e,.02,.045*e),.5],[se(pt(Bt(s,t),"bp",fi(1900/e,420/e,.03),1.1),.04*e),1.3],[pt(se(Bt(.02,t+1),.002),"hp",1500),.35],[Fi(s,Math.round(7*e),.012,.13*e,t+2,n=>wl(n(320,1150)/e,n(.5,2.2),n(.006,.02)*e)),.55],[Fi(s,Math.round(12*e),.03,.26*e,t+3,n=>pt(se(Bt(.02,Math.floor(n(1,9999))),.003),"bp",n(900,3200),2)),i(.25,.4)]),1.7),1,.05)}function Ef(s,t,e){const i=hi(s);Kt(i,Ho(.5*e,t,e),0,.55);const n=pt(Bt(s,t+4),"bp",je([0,700/e],[.05,1500/e],[.12,500/e],[.2,900/e],[.4,300/e]),2.6);return Kt(i,Pe(n,a=>Je(a/.012)*Math.exp(-a/(.12*e))*Math.max(0,.45+.75*Math.sin(a*215/e+5*Math.sin(a*61)))),.004,3.2),Kt(i,Fi(s,Math.round(26*e),.015,.4*e,t+5,a=>wl(a(240,1250)/e,a(.5,2.6),a(.008,.026)*e)),0,1.3),Kt(i,Qe(.3,[fn(.3,105/e,46,.03,.06),1],[pt(se(Bt(.2,t+6),.03),"lp",620),1.1]),.27*e,.2),Ut(bi(i,1.5),1,.08)}function Tf(s,t,e){const i=hi(s);return Kt(i,pt(se(Bt(.1,t),.006),"hp",900),0,1.2),Kt(i,Pe(pt(Bt(s,t+1),"lp",fi(7200,190,.15*e),.8),n=>Math.min(1,n/.004)*(Math.exp(-n/(.13*e))+.32*Math.exp(-n/(.42*e)))),0,2.4),Kt(i,fn(s,124,38,.09,.2*e),0,.7),bi(i,2.8),Ri(i,700,.7,.5),Kt(i,Pe(pt(Bt(s,t+2),"lp",fi(1500,170,.5)),n=>Je((n-.06)/.1)*Math.exp(-n/(.5*e))*(.7+.3*Math.sin(n*23+2*Math.sin(n*9)))),0,.8),Kt(i,Fi(s,Math.round(34*e),.18,s*.8,t+3,n=>n()>.6?dn(n(900,3800),Math.floor(n(1,9999)),n(.004,.012)):pt(se(Bt(.05,Math.floor(n(1,9999))),n(.004,.02)),"bp",n(350,1900),1.2),1.7),0,.5),Ut(pt(i,"hp",48),1,.3)}const Ko={walker:{len:1.15,low:78,up:1.2,rough:.8,breath:.3,size:1.08,m:[["mm","uh","oh","mm"],["uh","ah","uh"],["oh","uh","er"],["er","ah","oh"]]},turned:{len:1.5,low:96,up:1.35,rough:.55,breath:.4,size:1.02,m:[["oh","ah","oh","mm"],["uh","oh","oo"]]},crawler:{len:.9,low:128,up:1.1,rough:1,breath:1.1,size:.96,m:[["er","ee","er"],["uh","er","ae"],["ee","er"]]},runner:{len:.75,low:205,up:1.75,rough:.95,breath:.6,size:.95,push:2.6,m:[["er","ae","ah"],["ae","ah","er"],["ah","ae"]]},bloat:{len:1.25,low:52,up:1.1,rough:.9,breath:.5,size:1.3,m:[["oh","oo","uh"],["mm","oh","oo"]]},stilt:{len:1.9,low:290,up:1.7,rough:.35,breath:.55,size:1.1,m:[["oo","ee","oo"],["oo","er","ee","oo"]]},heap:{len:2.4,low:41,up:1.3,rough:1,breath:.6,size:1.5,push:3,m:[["oh","ah","oh","uh"],["uh","ah","er","oh"]]},surfer:{len:.95,low:92,up:1.5,rough:.6,breath:.35,size:1,m:[["uh","ae","oh"],["ah","oh","oo"],["er","uh","ah"]]},diver:{len:1.4,low:56,up:1.15,rough:.7,breath:1,size:1.45,m:[["oo","oh","oo"],["mm","oo","oh"]]},hull:{len:2.6,low:37,up:1.2,rough:.9,breath:.4,size:1.6,push:3,m:[["oh","er","oh","oo"],["uh","oh","er"]]},skier:{len:.9,low:168,up:1.6,rough:.8,breath:.9,size:.98,push:2.2,m:[["ae","ee","er"],["er","ae","uh"],["ah","er"]]},climber:{len:1.3,low:63,up:1.3,rough:.95,breath:.5,size:1.22,push:2.2,m:[["uh","ah","er"],["oh","ae","uh"]]},snowball:{len:2.5,low:44,up:1.4,rough:1,breath:.8,size:1.5,push:3,m:[["uh","ah","oh"],["oh","ae","uh","mm"]]}};function ry(s,t){const e=Ko[s],i=Hi(t*131+e.low),n=e.len*i(.82,1.18),a=e.low*i(.88,1.14),r=a*(1+(e.up-1)*i(.6,1.3)),o=i(.22,.5),l=e.m[t%e.m.length],c=dl({len:n,seed:t*17+Math.round(e.low),rough:e.rough,breath:e.breath,size:e.size*i(.95,1.06),push:e.push??1.8,pitch:je([0,a*.92],[n*o,r],[n*.75,a],[n,a*.66]),loud:h=>Je(h/(n*.16))*Je((n-h)/(n*.4))**1.3*(.8+.2*Math.sin(h*i(26,27)+2*Math.sin(h*7))),mouth:l.map((h,f)=>[f/(l.length-1)*n,h])});return s==="diver"&&(pt(c,"bp",620,.8),Kt(c,Fi(n,22,.1,n,t+3,h=>wl(h(240,900),h(.5,2),h(.008,.022))))),s==="hull"&&Kt(c,pt(za(n,h=>62+9*Math.sin(h*3.1)+4*Math.sin(h*11)),"bp",je([0,500],[n/2,900],[n,420]),6),0,.5),(s==="heap"||s==="hull"||s==="snowball")&&Kt(c,dl({len:n,seed:t+77,rough:1,breath:.4,size:1.7,pitch:h=>a*.5*(1+.2*Math.sin(h*2)),loud:h=>Je(h/.3)*Je((n-h)/.8),mouth:[[0,"oh"],[n,"uh"]],push:3}),0,.7),Ut(c,1,.08)}const Ee=(s,t)=>Array.from({length:t},(e,i)=>()=>s(Hi(i*91+7),i));Ee((s,t)=>To({len:1,seed:100+t*9,crack:1.4,body:[1.1,8600*s(.92,1.08),520,.052],low:[.7,235*s(.95,1.05),84,.045],push:2.7,tail:1.4,barrel:[980,.9],steel:[[.062,2900,.1],[.094,3700,.07]]}),4),Ee((s,t)=>To({len:.55,seed:200+t*9,crack:1.3,body:[1.05,8200*s(.9,1.1),700,.036],low:[.55,215*s(.95,1.06),98,.03],push:2.6,tail:.85,barrel:[1350,1.1],steel:[[.034,3300*s(.95,1.05),.14]]}),5),Ee((s,t)=>To({len:1.35,seed:300+t*9,crack:1.4,body:[1.15,9e3*s(.94,1.06),420,.066],low:[1.05,200,52,.075],push:2.8,tail:1.5,barrel:[760,.8],steel:[[.38,2100,.13],[.43,2700,.1],[.55,1900,.14]]}),3),Ee((s,t)=>To({len:1.05,seed:400+t*9,crack:1.1,body:[1.5,5200*s(.93,1.07),240,.095],low:[1.35,168,41,.11],push:3.2,tail:1.15,barrel:[520,.9],steel:[[.33,1500,.2],[.352,2300,.12],[.455,1250,.24],[.475,1900,.14]]}),3),Ee((s,t)=>Ut(Qe(.8,[fn(.8,240*s(.95,1.05),82,.035,.08),.6],[se(pt(Bt(.8,500+t),"bp",fi(1300,300,.05),1.2),.07),2.8],[Cn(.8,[[152,.32,.5],[303,.2,.3],[458,.14,.2]]),.6],[dn(1300,7+t,.02),.22,.27],[dn(1900,9+t,.014),.16,.33])),2),Ee((s,t)=>Ut(Qe(.5,[Ba(.5,118*s(.96,1.05),{bright:.7,damp:.5,ring:.24,pick:.3,seed:600+t}),.9],[dn(640,5+t,.02),.7],[dn(1180,8+t,.012),.5,.004],[Pe(pt(Bt(.3,601+t),"bp",fi(5200,1700,.09),1.6),e=>Je(e/.012)*Math.exp(-e/.055)),.9,.012],[fn(.3,160,80,.02,.035),.6])),3),Ee((s,t)=>Ut(Qe(.3,...[0,.026,.055].map((e,i)=>[Pe(pt(Bt(.16,650+t*5+i),"bp",fi(7600*s(.93,1.07),2900,.05),2.2),n=>Je(n/.006)*Math.exp(-n/.028)),1-i*.15,e]),[dn(3100*s(.96,1.04),660+t,.03),.35,.09]),1,.05),4),Ee((s,t)=>Ut(Qe(.42,...[0,.03,.058].flatMap((e,i)=>[[fn(.14,260*s(.9,1.1),96,.012,.022),.8-i*.15,e],[dn(2500*s(.92,1.08)+i*420,670+t*5+i,.014),.55-i*.1,e]]),[Ba(.36,392*s(.97,1.04),{bright:.85,damp:.6,ring:.13,pick:.2,seed:680+t}),.85,.07]),1,.06),4),Ee((s,t)=>Ut(Qe(.2,[dn(3600*s(.93,1.07),690+t,.006),.7],[Ba(.18,740*s(.95,1.06),{bright:.9,damp:.8,ring:.05,pick:.15,seed:695+t}),.7]),1,.05),3),Ee((s,t)=>{const e=pt(Bt(.62,700+t),"lp",je([0,700],[.12,1900],[.62,420]),.8);return Kt(e,pt(Bt(.62,710+t),"bp",210,1),0,1.5),Ut(bi(Pe(e,i=>Je(i/.07)*Je((.62-i)/.36)*(.72+.28*Math.sin(i*131+4*Math.sin(i*37+t)))),2),1,.05)},4),Ee((s,t)=>{const e=za(.5,i=>100+14*Math.sin(i*190),.2);return bi(e,5),pt(e,"hp",700),Pe(e,i=>Math.exp(-i/.13)*(Math.sin(i*1700+9*Math.sin(i*610))>-.2?1:.15)),Kt(e,Fi(.5,46,0,.26,800+t,i=>pt(se(Bt(.01,Math.floor(i(1,9999))),9e-4),"hp",i(2e3,6e3)),1.5),0,1.7),Kt(e,se(qi(.5,fi(3400*s(.9,1.1),180,.035)),.05),0,.5),Ut(pt(e,"hp",160))},3),Ee((s,t)=>Ut(Pe(pt(Bt(.2,900+t),"bp",je([0,380],[.075,1500*s(.85,1.15)],[.2,420]),1.3),e=>Math.sin(Math.PI*Je(e/.17))**2)),3),Ee((s,t)=>Ut(bi(Qe(.34,[fn(.34,230*s(.9,1.1),74,.018,.045),.6],[pt(se(Bt(.05,920+t),.006),"bp",1500,.8),2],[Fi(.2,5,.004,.05,930+t,e=>dn(e(500,1300),Math.floor(e(1,999)),.005)),.5],[Ho(.3,940+t,1),.5]),2.2)),4),Ee((s,t)=>Ho(.32,1e3+t*13,.85),5),Ee((s,t)=>Ef(.75,1100+t*13,1),5),Ee((s,t)=>Ef(1.5,1200+t*13,1.9),3),Ee((s,t)=>Tf(1.4,1300+t*13,.75),3),Ee((s,t)=>Tf(2.6,1400+t*13,1.5),2),Ee((s,t)=>Ut(bi(Qe(.42,[Fi(.3,9,0,.12,1500+t,e=>pt(se(Bt(.03,Math.floor(e(1,9999))),.004),"bp",e(700,2600),2.4),.8),1.5],[Ho(.4,1510+t,.9),.6],[dl({len:.4,seed:1520+t,rough:1,breath:.5,size:1.05,pitch:je([0,150],[.12,105],[.4,80]),loud:e=>Je(e/.02)*Math.exp(-e/.12),mouth:[[0,"ae"],[.4,"er"]],push:2.4}),.55]),1.8)),3),Ee((s,t)=>Ut(Qe(.22,[Pe(pt(Bt(.2,30+t),"bp",je([0,1600],[.06,4200*s(.9,1.1)],[.2,2200]),1),e=>Je(e/.02)*Math.exp(-e/.045)),1],[dn(1500,31+t,.006),.4,.055])),3),Ee((s,t)=>Ut(Qe(.6,[Fi(.5,10,0,.16,50+t,e=>Cn(.09,[[e(300,1200),.07,1],[e(1300,3e3),.04,.6]],Math.floor(e(1,99))),1.4),1],[pt(se(Bt(.2,51+t),.02),"bp",1900,.7),.9],[fn(.4,170,70,.02,.05),.7])),2),Ee((s,t)=>Ut(Qe(.4,[Pe(pt(Bt(.4,60+t),"bp",fi(3200*s(.8,1.2),900,.08),.9),e=>Je(e/.012)*Math.exp(-e/.07)),1],[Fi(.4,12,.02,.24,61+t,e=>wl(e(420,1700),e(.4,2),e(.005,.014))),.9])),4),Ee((s,t)=>Ut(Qe(.18,[Fi(.16,16,0,.07,70+t,e=>pt(se(Bt(.02,Math.floor(e(1,9999))),.0022),"bp",e(900,4200),1.4)),1],[fn(.15,120*s(.9,1.1),70,.02,.02),.7])),4),Ee((s,t)=>Ut(Qe(.14,[pt(se(Bt(.05,80+t),.006),"bp",1500*s(.85,1.15),1),1],[fn(.12,165,90,.01,.014),.8],[pt(se(Bt(.06,81+t),.02),"hp",3e3),.14])),4),Ee((s,t)=>Ut(Pe(pt(pt(Bt(.2,90+t),"bp",je([0,1700],[.2,900*s(.8,1.2)]),.7),"lp",3600),e=>Je(e/.03)*Math.exp(-e/.05)*(.7+.3*Math.sin(e*400)))),4),Ee((s,t)=>Ut(Qe(.26,[Fi(.24,40,0,.13,95+t,e=>pt(se(Bt(.012,Math.floor(e(1,9999))),.0016),"bp",e(1400,3600)*s(.9,1.1),3),.9),1],[Pe(pt(Bt(.2,96+t),"bp",700,1),e=>Math.sin(Math.PI*Je(e/.14))),.35])),4),Ee((s,t)=>Ut(bi(Qe(1.5,[fn(.6,130,38,.04,.13),1.5],[se(pt(Bt(.7,26+t),"lp",fi(5200,260,.09)),.11),1.6],[Cn(1.5,Array.from({length:22},(e,i)=>{const n=Hi(i+t*40+1);return[n(210,3400),n(.2,.9),n(.2,1)]}),6+t),.16],[Fi(1.2,26,.06,.8,27+t,e=>dn(e(2600,7200),Math.floor(e(1,999)),e(.004,.014)),1.6),.5]),1.8),1,.2),2),Ee((s,t)=>{const e=hi(2.3);let i=0;for(let n=0;n<4+t;n++){const a=n?s(.24,.32):.55,r=(n?1180:960)*s(.95,1.05);Kt(e,dl({len:a,seed:60+n+t*9,rough:.35,breath:.25,size:.5,pitch:je([0,r*.8],[a*.35,r*1.35],[a,r*.85]),loud:o=>Je(o/.03)*Je((a-o)/(a*.5)),mouth:[[0,"ee"],[a*.4,"ae"],[a,"ah"]],push:2}),i,n?.8:1),i+=a+s(.05,.1)}return Ut(e)},2);for(const s of Object.keys(Ko))Array.from({length:Ko[s].len>1.8?2:s==="walker"?6:3},(t,e)=>()=>ry(s,e+1)),Ko[s].low<70;const oy={pistol:[.34,.35,.05],smg:[.2,.18,.045],rifle:[.42,.6,.06],shotgun:[.5,.5,.06],launcher:[.5,.3,.05],crossbow:[.42,.18,.05],needles:[.24,.1,.05],sewn:[.36,.1,.06],snap:[.14,.05,.08],flamer:[.17,.08,.09],coil:[.24,.25,.06],fists:[.2,0,.05],thud:[.42,.12,.04],hit:[.15,.03,.035],kill:[.27,.1,.04],killbig:[.5,.25,.08],blast:[.55,.45,.06],boom:[.85,.7,.1],bite:[.42,.1,.08],heart:[.7,0,.4],item:[.13,.06,.03],cash:[.26,.1,.1],card:[.3,.05,.03],crate:[.5,.35,.2],wood:[.45,.2,.1],splash:[.11,.03,.07],stepdirt:[.07,0,.12],steproad:[.055,.02,.12],stepsand:[.075,0,.12],stepsnow:[.09,0,.12],horn:[.34,.7,.5],brake:[.22,.15,.5],door:[.34,.1,.5],bump:[.6,.45,.2],airhorn:[.34,.9,.5],icecrack:[.5,.8,.5],call:[.17,.7,.4],birdmeadow:[.05,.9,2],birdshore:[.06,.7,2],birdsnow:[.055,1,2],"groan-walker":[.17,.2,.12],"groan-turned":[.26,.45,.12],"groan-crawler":[.15,.12,.12],"groan-runner":[.2,.25,.12],"groan-bloat":[.24,.2,.12],"groan-stilt":[.17,.7,.12],"groan-surfer":[.17,.2,.12],"groan-diver":[.28,.25,.12],"groan-skier":[.18,.3,.12],"groan-climber":[.27,.35,.12],"groan-heap":[.55,.7,.4],"groan-hull":[.55,.7,.4],"groan-snowball":[.55,.7,.4]},Af={pistol:"pistol",crossbow:"crossbow",fists:"fists",smg:"smg",flamer:"flamer",rifle:"rifle",coil:"coil",shotgun:"shotgun",launcher:"launcher",medic:"pistol",needles:"needles"},Np="KGZ1bmN0aW9uKCl7InVzZSBzdHJpY3QiO2NvbnN0IEM9KHQsZSk9PnR5cGVvZiB0PT0ibnVtYmVyIj90OnQoZSksZD10PT5uZXcgRmxvYXQzMkFycmF5KE1hdGgubWF4KDEsTWF0aC5yb3VuZCh0KjQ0MTAwKSkpLEI9dD0+NDQwKjIqKigodC02OSkvMTIpLGc9KHQsZT0wLG89MSk9Pk1hdGgubWF4KGUsTWF0aC5taW4obyx0KSk7ZnVuY3Rpb24gRSh0KXtsZXQgZT10KjI2NTQ0MzU3NjE+Pj4wfHwxO3JldHVybihvPTAscj0xKT0+e2U9ZSsxODMxNTY1ODEzPj4+MDtsZXQgbj1NYXRoLmltdWwoZV5lPj4+MTUsMXxlKTtyZXR1cm4gbj1uK01hdGguaW11bChuXm4+Pj43LDYxfG4pXm4sbysoKG5ebj4+PjE0KT4+PjApLzQyOTQ5NjcyOTYqKHItbyl9fWNvbnN0IHo9KC4uLnQpPT5lPT57aWYoZTw9dFswXVswXSlyZXR1cm4gdFswXVsxXTtmb3IobGV0IG89MTtvPHQubGVuZ3RoO28rKyl7Y29uc3RbcixuXT10W29dO2lmKGU8cil7Y29uc3RbaCxzXT10W28tMV07cmV0dXJuIHMrKG4tcykqKGUtaCkvKHItaCl9fXJldHVybiB0W3QubGVuZ3RoLTFdWzFdfSxBPSh0LGUsbyk9PnI9PmUrKHQtZSkqTWF0aC5leHAoLXIvbyk7ZnVuY3Rpb24gdSh0LGUpe2NvbnN0IG89ZCh0KSxyPUUoZSk7Zm9yKGxldCBuPTA7bjxvLmxlbmd0aDtuKyspb1tuXT1yKC0xLDEpO3JldHVybiBvfWZ1bmN0aW9uIGsodCxlKXtmb3IobGV0IG89MDtvPHQubGVuZ3RoO28rKyl0W29dPXRbb10qQyhlLG8vNDQxMDApO3JldHVybiB0fWNvbnN0IGI9KHQsZSxvPThlLTQpPT5rKHQscj0+TWF0aC5taW4oMSxyL28pKk1hdGguZXhwKC1yL2UpKTtmdW5jdGlvbiBwKHQsZSxvPTAscj0xKXtjb25zdCBuPU1hdGgucm91bmQobyo0NDEwMCk7Zm9yKGxldCBoPU1hdGgubWF4KDAsLW4pO2g8ZS5sZW5ndGgmJmgrbjx0Lmxlbmd0aDtoKyspdFtoK25dPXRbaCtuXStlW2hdKnI7cmV0dXJuIHR9Y29uc3QgUj0odCwuLi5lKT0+e2NvbnN0IG89ZCh0KTtmb3IoY29uc3RbcixuPTEsaD0wXW9mIGUpcChvLHIsaCxuKTtyZXR1cm4gb307ZnVuY3Rpb24gRih0LGUpe2NvbnN0IG89TWF0aC50YW5oKGUpO2ZvcihsZXQgcj0wO3I8dC5sZW5ndGg7cisrKXRbcl09TWF0aC50YW5oKHRbcl0qZSkvbztyZXR1cm4gdH1mdW5jdGlvbiBpKHQsZT0xLG89LjAxMil7bGV0IHI9MCxuPTFlLTk7Zm9yKGNvbnN0IHMgb2YgdClyKz1zO3IvPXQubGVuZ3RoO2NvbnN0IGg9TWF0aC5taW4odC5sZW5ndGgsTWF0aC5yb3VuZChvKjQ0MTAwKSk7Zm9yKGxldCBzPTA7czxoO3MrKyl0W3QubGVuZ3RoLTEtc109dFt0Lmxlbmd0aC0xLXNdKnMvaDtmb3IobGV0IHM9MDtzPHQubGVuZ3RoO3MrKyl7Y29uc3QgbD10W3NdLXIqKHM8MjAwfHxzPnQubGVuZ3RoLTIwMD8wOjEpO3Rbc109bCxuPU1hdGgubWF4KG4sTWF0aC5hYnMobCkpfWZvcihsZXQgcz0wO3M8dC5sZW5ndGg7cysrKXRbc109dFtzXSplL247cmV0dXJuIHR9ZnVuY3Rpb24gazAodCxlKXtjb25zdCBvPU1hdGgucm91bmQoZSo0NDEwMCkscj10LnNsaWNlKDAsdC5sZW5ndGgtbyk7Zm9yKGxldCBuPTA7bjxvO24rKyl7Y29uc3QgaD1uL287cltuXT10W25dKk1hdGguc3FydChoKSt0W3IubGVuZ3RoK25dKk1hdGguc3FydCgxLWgpfXJldHVybiByfWZ1bmN0aW9uIGEodCxlLG8scj0uNzA3KXtsZXQgbj0wLGg9MCxzPTAsbD0wLGM9MCxmPTA7Y29uc3QgbT10eXBlb2Ygbz09ImZ1bmN0aW9uInx8dHlwZW9mIHI9PSJmdW5jdGlvbiI7Zm9yKGxldCBNPTA7TTx0Lmxlbmd0aDtNKyspe2lmKE09PT0wfHxtJiZNJTI0PT09MCl7Y29uc3QgVT1NLzQ0MTAwLEg9TWF0aC50YW4oTWF0aC5QSSpnKEMobyxVKSwxMiw0NDEwMCouNDYpLzQ0MTAwKTtmPTEvQyhyLFUpLHM9MS8oMStIKihIK2YpKSxsPUgqcyxjPUgqbH1jb25zdCBTPXRbTV0seD1TLWgsXz1zKm4rbCp4LHc9aCtsKm4rYyp4O249MipfLW4saD0yKnctaCx0W01dPWU9PT0ibHAiP3c6ZT09PSJicCI/ZipfOlMtZipfLXd9cmV0dXJuIHR9ZnVuY3Rpb24gczAodCxlKXtjb25zdCBvPTEtTWF0aC5leHAoLTIqTWF0aC5QSSplLzQ0MTAwKTtsZXQgcj0wO2ZvcihsZXQgbj0wO248dC5sZW5ndGg7bisrKXIrPSh0W25dLXIpKm8sdFtuXT1yO3JldHVybiB0fWNvbnN0IEk9KHQsZSxvLHIpPT5wKHQsYSh0LnNsaWNlKCksImJwIixlLG8pLDAscik7ZnVuY3Rpb24gTCh0LGUsbz0wLHI9MCl7Y29uc3Qgbj1kKHQpO2xldCBoPXI7Y29uc3Qgcz0obCxjKT0+bDxjPzIqbC9jLShsL2MpKioyLTE6bD4xLWM/KChsLTEpL2MpKioyKzIqKGwtMSkvYysxOjA7Zm9yKGxldCBsPTA7bDxuLmxlbmd0aDtsKyspe2NvbnN0IGM9QyhlLGwvNDQxMDApLzQ0MTAwO2g9KGgrYyklMTtsZXQgZj0yKmgtMS1zKGgsYyk7aWYobyl7Y29uc3QgbT0oaCtvKSUxO2Y9KGYtKDIqbS0xLXMobSxjKSkpKi43fW5bbF09Zn1yZXR1cm4gbn1mdW5jdGlvbiBQKHQsZSxvPTApe2NvbnN0IHI9ZCh0KTtsZXQgbj1vO2ZvcihsZXQgaD0wO2g8ci5sZW5ndGg7aCsrKW4rPUMoZSxoLzQ0MTAwKS80NDEwMCxyW2hdPU1hdGguc2luKG4qMipNYXRoLlBJKTtyZXR1cm4gcn1mdW5jdGlvbiBqKHQsZSxvPTApe2NvbnN0IHI9ZCh0KSxuPUUobys1KTtmb3IoY29uc3RbaCxzLGxdb2YgZSl7aWYoaD40NDEwMCouNDUpY29udGludWU7Y29uc3QgYz0yKk1hdGguUEkqaC80NDEwMCxmPTEwKiooLTMvKHMqNDQxMDApKSxtPU1hdGguY29zKGMpKmYsTT1NYXRoLnNpbihjKSpmLFM9bz9uKDAsNi4yODMpOjA7bGV0IHg9TWF0aC5jb3MoUykqbCxfPU1hdGguc2luKFMpKmw7Zm9yKGxldCB3PTAsVT1NYXRoLm1pbihyLmxlbmd0aCxNYXRoLnJvdW5kKHMqMS4yKjQ0MTAwKSk7dzxVO3crKyl7Y29uc3QgSD14Km0tXypNO189eCpNK18qbSx4PUgsclt3XT1yW3ddK199fXJldHVybiByfWZ1bmN0aW9uIEoodCxlLG8pe2NvbnN0IHI9ZCh0KSxuPTQ0MTAwL2UsaD04MTkyLHM9bmV3IEZsb2F0MzJBcnJheShoKSxsPU1hdGguY2VpbChuKSxjPW5ldyBGbG9hdDMyQXJyYXkobCoyKzIpLGY9RShvLnNlZWQ/P01hdGgucm91bmQoZSkpLG09MTAqKigtMy8oZSpvLnJpbmcpKTtsZXQgTT0wLFM9MCx4PTA7Y29uc3QgXz1vLnB1bGw/PzA7Zm9yKGxldCB5PTA7eTxsO3krKylNKz0oZigtMSwxKS1NKSpvLmJyaWdodCx4Kz0oKHk8Mz9sKi4yMjowKS14KSpvLmJyaWdodCxjW3ldPU0qKDEtXykreCpfLFMrPWNbeV0vbDtjb25zdCB3PU1hdGgucm91bmQobipvLnBpY2spO2ZvcihsZXQgeT0wO3k8bDt5KyspY1t5XT1jW3ldLVM7Zm9yKGxldCB5PWMubGVuZ3RoLTE7eT49dzt5LS0pY1t5XT1jW3ldLWNbeS13XTtsZXQgVT0wO2NvbnN0IEg9by5zdGlmZj9uPjEyMD8zOm4+ODA/MjoxOjAsVD0tKG8uc3RpZmY/PzApLEc9bmV3IEZsb2F0MzJBcnJheSg0KSxXPW5ldyBGbG9hdDMyQXJyYXkoNCksaDA9SCooMS1UKS8oMStUKTtmb3IobGV0IHk9MDt5PHIubGVuZ3RoO3krKyl7Y29uc3QgWD1uLyhvLmJlbmQ/MioqKG8uYmVuZCh5LzQ0MTAwKS8xMjAwKToxKS1vLmRhbXAtaDAseTA9eS1YLFIwPU1hdGguZmxvb3IoeTApLGYwPXkwLVIwLGEwPVk9PnNbUjArWStoJmgtMV0sTTA9YTAoLTEpLGIwPWEwKDApLG0wPWEwKDEpLHYwPWEwKDIpLHowPXk8WD8wOmIwKy41KmYwKihtMC1NMCtmMCooMipNMC01KmIwKzQqbTAtdjArZjAqKDMqKGIwLW0wKSt2MC1NMCkpKTtsZXQgUT0oKDEtby5kYW1wKSp6MCtvLmRhbXAqVSkqbTtVPXowO2ZvcihsZXQgWT0wO1k8SDtZKyspe2NvbnN0IEEwPVQqUStHW1ldLVQqV1tZXTtHW1ldPVEsV1tZXT1BMCxRPUEwfVErPXk8Yy5sZW5ndGg/Y1t5XTowLHNbeSZoLTFdPVEsclt5XT1RfWlmKG8uaGVhcil7Y29uc3QgeT1NYXRoLnJvdW5kKG4qby5oZWFyKTtmb3IobGV0IFg9ci5sZW5ndGgtMTtYPj15O1gtLSlyW1hdPXJbWF0tcltYLXldKi44NX1yZXR1cm4gcn1jb25zdCBfMD17dWg6WzQ0MCwxMDIwLDIyNDAsMzMwMF0sYWg6WzczMCwxMDkwLDI0NDAsMzQwMF0sb2g6WzQ1MCw4MDAsMjYyMCwzMzAwXSxvbzpbMzEwLDg3MCwyMjUwLDMyMDBdLGVyOls0OTAsMTM1MCwxNjkwLDMyMDBdLGVlOlszMDAsMjI1MCwzZTMsMzYwMF0sYWU6WzY2MCwxNzIwLDI0MTAsMzUwMF0sbW06WzI1MCw5MDAsMjEwMCwzZTNdfTtmdW5jdGlvbiBLKHQpe2NvbnN0IGU9ZCh0Lmxlbiksbz1FKHQuc2VlZCkscj11KHQubGVuLHQuc2VlZCs5KTtsZXQgbj0wLGg9MSxzPTEsbD0wLGM9MDtmb3IobGV0IE09MDtNPGUubGVuZ3RoO00rKyl7Y29uc3QgUz1NLzQ0MTAwO24rPUModC5waXRjaCxTKSpoLzQ0MTAwLG4+PTEmJihuLT0xLGNePTEsbCs9KG8oLTEsMSktbCkqLjM1LGg9MStvKC0xLDEpKnQucm91Z2gqLjA5K2wqdC5yb3VnaCouMTYscz0oYz8xOjEtdC5yb3VnaCouNjIpKm8oMS10LnJvdWdoKi40NSwxKSk7Y29uc3QgeD1uPC42P01hdGguc2luKE1hdGguUEkqbi8uNDQpKk1hdGguZXhwKDIuNCpuLTEuNCk6LTEuMDIqTWF0aC5leHAoLShuLS42KS8uMDI4KTtlW01dPSh4KnMrcltNXSp0LmJyZWF0aCooLjM1Ky42NSoobjwuNj8xOi4yKSkpKkModC5sb3VkLFMpfWNvbnN0IGY9ZCh0LmxlbiksbT1bMSwuNjIsLjMsLjE2XTtmb3IobGV0IE09MDtNPDQ7TSsrKXtjb25zdCBTPXooLi4udC5tb3V0aC5tYXAoKFt4LF9dKT0+W3gsXzBbX11bTV0vdC5zaXplXSkpO3AoZixhKGUuc2xpY2UoKSwiYnAiLHg9PlMoeCkqKDErLjAzKk1hdGguc2luKHgqMzErTSkpLDUrTSoyKSwwLG1bTV0pfXJldHVybiBhKGYsImhwIiwxMDUvdC5zaXplKSxGKGkoZiksdC5wdXNoPz8xLjYpfWZ1bmN0aW9uIFYodCxlLG8pe3JldHVybiBiKFAobyo2LHI9PnQqKDErZSpyL28pKSxvLC4wMDE1KX1mdW5jdGlvbiAkKHQsZSxvLHIsbixoLHM9MSl7Y29uc3QgbD1kKHQpLGM9RShuKTtmb3IobGV0IGY9MDtmPGU7ZisrKXtjb25zdCBtPWMoKSoqcztwKGwsaChjLGYpLG8rKHItbykqbSxjKC4zNSwxKSooMS1tKi41NSkpfXJldHVybiBsfWZ1bmN0aW9uIEYwKHQpe2NvbnN0IGU9KHMsbCk9Pntjb25zdCBjPU1hdGgucm91bmQodCo0NDEwMCksZj1NYXRoLnJvdW5kKHMqNDQxMDApLG09bmV3IEZsb2F0MzJBcnJheShjKSxNPW5ldyBGbG9hdDMyQXJyYXkoZiksUz05MCx4PW5ldyBGbG9hdDMyQXJyYXkoUyksXz1uZXcgRmxvYXQzMkFycmF5KFMpLHc9LjYyO2xldCBVPTA7Zm9yKGxldCBUPTA7VDxjO1QrKyl7bGV0IEc9KFQ9PT0wPzE6MCktTVtUJWZdKi43O2ZvcihsZXQgVz0wO1c8UztXKyspe2NvbnN0IGgwPS13KkcreFtXXSt3Kl9bV107eFtXXT1HLF9bV109aDAsRz1oMH1VKz0oRy1VKSouNSxNW1QlZl09VSxtW1RdPVV9Y29uc3QgSD1hKHUodCxsKSwiYnAiLDE1MDAsLjYpO3JldHVybiBrKEgsVD0+TWF0aC5taW4oMSxULy4wNSkqTWF0aC5leHAoLVQvLjM0KSksaShtKSxhKGEocChtLEgsMCwuMSksImhwIiwyMjApLCJscCIsNDYwMCl9LG89ZSguMDM3MSwzKSxyPWUoLjA0MzMsNCksbj1kKHQpLGg9ZCh0KTtyZXR1cm4gcChwKG4sbyksciwwLC4zNSkscChwKGgsciksbywwLC4zNSksW3EobikscShoKV19ZnVuY3Rpb24gUDAodCl7cmV0dXJuWzEsMl0ubWFwKGU9Pntjb25zdCBvPUUoNzArZSozKSxyPWQodCk7Zm9yKGxldCBoPTA7aDw3MDtoKyspe2NvbnN0IHM9LjAwMzUrbygpKioxLjUqLjA4NTtwKHIsYShiKHUoLjAwNCw0MDAraCozK2UpLDZlLTQpLCJscCIsbygyNjAwLDhlMykpLHMsKG8oKT4uNT8xOi0xKSpNYXRoLmV4cCgtcy8uMDM1KSl9Y29uc3Qgbj1hKGEodSh0LDE1MCtlKSwibHAiLEEoNjUwMCwxNTAwLC4xMikpLCJocCIsMTYwKTtyZXR1cm4gcShwKHIsayhuLGg9Pk1hdGgubWluKDEsaC8uMDIpKk1hdGguZXhwKC1oLy4wNzUpKSwwLC4zNSkpfSl9ZnVuY3Rpb24gRTAodCl7cmV0dXJuWzEsMl0ubWFwKGU9Pntjb25zdCBvPUUoNDArZSkscj1kKHQpO2ZvcihsZXQgaD0wO2g8OTtoKyspe2NvbnN0IHM9LjAyMStoKi4wNDMrbygwLC4wMjgpO3AocixhKGIodSguMDIsNjAraCo3K2UpLC4wMDI1KSwibHAiLDUyMDAqTWF0aC5leHAoLXMqNCkrNTAwKSxzLDIuMipNYXRoLmV4cCgtcy8uMikpfWNvbnN0IG49YSh1KHQsOTArZSksImxwIixBKDM2MDAsNDIwLC40KSk7cmV0dXJuIHEocChyLGsobixoPT5NYXRoLm1pbigxLGgvLjA5KSpNYXRoLmV4cCgtaC8uMzYpKSwwLC41NSkpfSl9ZnVuY3Rpb24gcSh0KXtsZXQgZT0wO2Zvcihjb25zdCByIG9mIHQpZSs9cipyO2NvbnN0IG89MS9NYXRoLnNxcnQoZSk7Zm9yKGxldCByPTA7cjx0Lmxlbmd0aDtyKyspdFtyXT10W3JdKm87cmV0dXJuIEkwKHQpfWZ1bmN0aW9uIEkwKHQpe2ZvcihsZXQgbz0wO288NjAwO28rKyl0W3QubGVuZ3RoLTEtb109dFt0Lmxlbmd0aC0xLW9dKm8vNjAwO3JldHVybiB0fWZ1bmN0aW9uIE8wKHQpe2EoYSh0LCJscCIsOWUzLC42KSwibHAiLDllMywuOSk7Y29uc3QgZT1uZXcgRmxvYXQzMkFycmF5KHQubGVuZ3RoPj4xKTtmb3IobGV0IG89MDtvPGUubGVuZ3RoO28rKyllW29dPXRbbyoyXTtyZXR1cm4gZX1jb25zdCBEPXtkYW1wOi4wNyxzaWRlOi4zNSxkcml2ZToyLjQsbGVhbjouMjUsc2NyYXBlOi4zMixwdWxsOi42LGhlYXI6LjIzLHBpY2s6LjEzLG9wZW46LjYyLGNhYjo1ZTMsbWlkOi4yLHBlYWs6LjYsd2VpZ2g6Ljc1LHN0aWZmOi41LHZpYjo0fSxnMD0odCxlLG8pPT57Y29uc3Qgcj1CKHQpLG49ZChlKSxoPW8/LjU6TWF0aC5taW4oLjQyLEQuZGFtcCtyLzQyMDApLHM9bz92b2lkIDA6bD0+MTAqTWF0aC5leHAoLWwvLjAzKStELnZpYipNYXRoLnNpbihsKjM0KSpNYXRoLm1pbigxLE1hdGgubWF4KDAsbC0uMikqNCk7Zm9yKGNvbnN0W2wsYyxmXW9mW1swLDEsMV0sWy0xLjYsLjcsRC5zaWRlXV0pcChuLEooZSxyKjIqKihsLzEyMDApLHticmlnaHQ6bz8uMzQ6RC5vcGVuLGRhbXA6aCxyaW5nOihvPy40Ok1hdGgubWF4KDIuNiw4LXIvMTMwKSkqZixwaWNrOkQucGljayxoZWFyOkQuaGVhcixzZWVkOnQscHVsbDpELnB1bGwsc3RpZmY6RC5zdGlmZixiZW5kOnN9KSwwLGMpO2koczAobixyKkQud2VpZ2gpKSxwKG4sYShiKHUoLjAzLHQrMzAwKSwuMDAyOCksImJwIiwzMTAwLC44KSwwLG8/LjM6RC5zY3JhcGUpLGEobiwiaHAiLDEyMCksSShuLDYyMCwuOSwtLjIpLEkobiwxNzAwLC45LEQubWlkKSxpKG4pO2ZvcihsZXQgbD0wO2w8bi5sZW5ndGg7bCsrKXtjb25zdCBjPW5bbF0qKG8/MS42OkQuZHJpdmUpO25bbF09TWF0aC50YW5oKGMrRC5sZWFuKmMqYypNYXRoLmV4cCgtYypjKSl9cmV0dXJuIEkobiwyNjAwLDEuMixELnBlYWspLEkobiwxMTUsMS40LC40KSxpKGEoYShhKG4sImhwIiw4NSksImxwIixELmNhYiwuOSksImxwIixELmNhYioxLjI1LC42KSwuOSwuMSl9LGowPXtndHI6e2Zyb206NDAsdG86ODIsc3RlcDozLGNvb2s6dD0+ZzAodCwyLjIsITEpfSxjaHVnOntmcm9tOjQwLHRvOjcwLHN0ZXA6Myxjb29rOnQ9PmcwKHQsLjQ1LCEwKX0sYmFzczp7ZnJvbToyOCx0bzo1MixzdGVwOjMsbG93OiEwLGNvb2s6dD0+e2NvbnN0IGU9Qih0KSxvPUooMS4xLGUse2JyaWdodDouNDIsZGFtcDouMzYscmluZzoxLjkscGljazouMTcsaGVhcjouMyxzZWVkOnQscHVsbDouNixzdGlmZjouNn0pO3JldHVybiBpKHMwKG8sZSoxLjUpKSxwKG8sYihQKDEuMSxlKSwuNDIsLjAwNiksMCwuMTIpLEkobyw3NTAsMSwuOSksRihvLDIuMiksaShhKGEobywiaHAiLDQ4KSwibHAiLDMyMDApLC45NSwuMDYpfX0sdXByaWdodDp7ZnJvbToyOCx0bzo1MixzdGVwOjMsbG93OiEwLGNvb2s6dD0+e2NvbnN0IGU9Qih0KSxvPUooMS4yLGUse2JyaWdodDouMTQsZGFtcDouNSxyaW5nOjEuNSxwaWNrOi4zLHNlZWQ6dCsxLHB1bGw6LjUsc3RpZmY6LjYsYmVuZDpyPT4yNipNYXRoLmV4cCgtci8uMDQpfSk7cmV0dXJuIGkoczAobyxlKjEuNSkpLHAobyxiKFAoMS4yLGUpLC41LC4wMSksMCwuMiksSShvLDQ4MCwxLC44KSxGKG8sMS42KSxwKG8sYShiKHUoLjA1LHQpLC4wMTIpLCJicCIsOTAwLDEuNSksMCwuNCksaShhKGEobywiaHAiLDQ4KSwibHAiLDIyMDApLC45NSwuMDYpfX0sb3JnYW46e2Zyb206NDgsdG86ODQsc3RlcDo0LGxvdzohMCxjb29rOnQ9Pntjb25zdCBlPXI9PkIodCkqMioqKDExKk1hdGguc2luKHIqNDEpLzEyMDApLG89TCgxLjUsZSwuNSk7cmV0dXJuIHAobyxMKDEuNSxyPT5lKHIpKjIsLjI1KSwwLC41KSxwKG8sUCgxLjUscj0+ZShyKSo0KSwwLC4yNSksYShhKG8sImhwIiwyNjApLCJscCIsMzgwMCksSShvLDE0MDAsMS41LC44KSxpKGsobyx6KFswLDBdLFsuMDA4LDFdLFsxLjM4LC45Ml0sWzEuNSwwXSkpLC42KX19LHdoaXN0bGU6e2Zyb206NzQsdG86OTQsc3RlcDo0LGNvb2s6dD0+e2NvbnN0IGU9Qih0KSxvPUUodCkscj1BcnJheS5mcm9tKHtsZW5ndGg6MTJ9LCgpPT5vKC03LDcpKSxuPXooLi4uci5tYXAoKGMsZik9PltmKi4yLGNdKSksaD1jPT5lKjIqKigoLTE0MCpNYXRoLmV4cCgtYy8uMDM1KStuKGMpKzI0Kk1hdGguc2luKGMqMzUpKk1hdGgubWluKDEsTWF0aC5tYXgoMCxjLS4xOCkqMykpLzEyMDApLHM9eihbMCwwXSxbLjA1LC44NV0sWy4yNSwxXSxbMS43LC44XSxbMi4xLDBdKSxsPVAoMi4xLGgpO3JldHVybiBwKGwsUCgyLjEsYz0+aChjKSoyKSwwLC4wNTUpLHAobCxQKDIuMSxjPT5oKGMpKjMpLDAsLjAxMikscChsLGEodSgyLjEsdCksImJwIixoLDkpLDAsLjMpLHAobCxhKHUoMi4xLHQrMSksImJwIiw1MjAwLC44KSwwLC4wMTgpLGkoayhsLHMpLC44KX19LGJyYXNzOntmcm9tOjU3LHRvOjgxLHN0ZXA6NCxjb29rOnQ9Pntjb25zdCBlPUIodCksbz1kKDEuNSk7cmV0dXJuW1sxLC02LDBdLFsuODUsNywuMDEzXSxbLjYsMSwuMDI0XV0uZm9yRWFjaCgoW3IsbixoXSxzKT0+e2NvbnN0IGw9RSh0KjMrcyksYz16KC4uLkFycmF5LmZyb20oe2xlbmd0aDoxMH0sKE0sUyk9PltTKi4xNyxsKC02LDYpXSkpLGY9bCgzMSwzNiksbT1MKDEuNDUsTT0+ZSoyKiooKG4rYyhNKS03NSpNYXRoLmV4cCgtTS8uMDIyKSsxNSpNYXRoLnNpbihNKmYpKk1hdGgubWluKDEsTWF0aC5tYXgoMCxNLS4zKSozKSkvMTIwMCksMCxzLzMpO2EobSwibHAiLE09PmUqMS4yK3ooWzAsMjAwXSxbLjA0NSwzMzAwXSxbLjE2LDJlM10sWzEuMDUsMTcwMF0sWzEuNCwzMDBdKShNKSooMSsuMTMqTWF0aC5zaW4oTSpmKzEpKSwuNzUpLHAobSxhKHUoMS40NSx0K3MpLCJicCIsMjEwMCwuOCksMCwuMDM1KSxwKG8sayhtLHooWzAsMF0sWy4wMzQsMV0sWy4xMywuNzZdLFsxLjAyLC43XSxbMS40MiwwXSkpLGgscil9KSxhKG8sImhwIiwyMTApLEkobywxMTgwLDEuOCwuOCksSShvLDI0MDAsMiwuNCksaShvLC44KX19LGdsb2NrOntmcm9tOjcyLHRvOjk2LHN0ZXA6NCxjb29rOnQ9Pntjb25zdCBlPUIodCk7cmV0dXJuIGkoUigxLjcsW2ooMS43LFtbZSwxLjksMV0sW2UqMi43NTYsLjc1LC40Ml0sW2UqNS40MDQsLjMsLjJdLFtlKjguOTMsLjEyLC4xXV0pXSxbYShiKHUoLjAxLHQpLC4wMDE1KSwiaHAiLDNlMyksLjNdKSwuOCwuMil9fSxwYWQ6e2Zyb206NDgsdG86NzYsc3RlcDo0LGxvdzohMCxjb29rOnQ9Pntjb25zdCBlPWQoNC4yKSxvPUUodCk7Zm9yKGxldCByPTA7cjw1O3IrKyl7Y29uc3Qgbj0oci0yKSo2LGg9bygzLjgsNS42KSxzPW8oMCw2KTtwKGUsTCg0LjIsbD0+Qih0KSoyKiooKG4rNipNYXRoLnNpbihsKmgrcykpLzEyMDApLDAsbygpKSwwLC4zKX1yZXR1cm4gYShhKGUsImxwIix6KFswLDUwMF0sWzEuNiwxNzAwXSxbNC4yLDcwMF0pKSwiaHAiLDE4MCksSShlLDkwMCwxLjIsLjUpLGkoayhlLHooWzAsMF0sWy41LC44XSxbMS42LDFdLFszLjEsLjldLFs0LjIsMF0pKSwuNyl9fX0sWj0odCxlLG8scixuLGgscyxsPTEpPT57Y29uc3QgYz1iKFAodCxBKGUsbyxyKSksbiwuMDAxMik7cmV0dXJuIHAoYyxiKFAodCxBKGUqMS42MixvKjEuNTkscikpLG4qLjYpLDAsLjYqbCkscChjLGEoYih1KHQscyksLjAyKSwibHAiLDM4MDApLDAsaCksaShGKGMsMS42KSwuOTUsLjA0KX0sdDA9KHQsZSxvLHIsbik9Pntjb25zdCBoPUUobyozMSkscz1BcnJheS5mcm9tKHtsZW5ndGg6dD4xPzExMDo2MH0sKCk9Pntjb25zdCBjPXIqKDE1NTAwL3IpKipoKCkqKi44O3JldHVybltjLGUqNyooci9jKSoqLjU1KmgoLjYsMS4zKSxoKC4zLDEpKk1hdGgubWluKDEsKGMvKHIqMS44KSkqKjEuMildfSksbD1qKHQscyxvKTtyZXR1cm4gaShsKSxwKGwsYihhKGEodSh0LG8pLCJocCIscioxLjQpLCJscCIsMTM1MDApLGUqLjU1KSwwLG4qLjMyKSxrKGwsYz0+TWF0aC5taW4oMSxjLy4wMDEyKSl9LGwwPSh0LGUsbyk9PmkoUihlLFtqKGUsW1t0LGUqLjksMV0sW3QqMi40MixlKi40LC41XSxbdCo0LjEsZSouMiwuMjVdXSldLFthKGIodSguMDEsbyksLjAwMiksImJwIix0KjIsMSksLjZdKSwuOSksZDA9KHQsZSxvLHIsbixoPTUyMDAscz0xMDUwMCk9PmkoYSgkKHQsZSwwLG8sbixsPT5iKGoocio1LFtbbChoLHMpLHIqNiwxXSxbbChoLHMpKjEuMzEscio0LC42XV0sTWF0aC5mbG9vcihsKDEsOTk5KSkpLHIpLDEuNCksImhwIiwzNTAwKSwuOSksJDA9Wy4uLk9iamVjdC5lbnRyaWVzKHtraWNrOigpPT57Y29uc3QgdD1iKFAoLjMyLEEoMjEwLDU4LC4wMjIpKSwuMDg1LC4wMDEpO3JldHVybiBwKHQsYShiKHUoLjAzLDEpLC4wMDYpLCJicCIsMjkwMCwuNyksMCwxLjEpLHAodCxiKFAoLjMyLEEoNDIwLDE2MCwuMDEpKSwuMDMpLDAsLjUpLGkoYShGKHQsMi40KSwiaHAiLDQ1KSwxLC4wNSl9LHNuYXJlOigpPT57Y29uc3QgdD1qKC40LFtbMTg2LC4yMiwxXSxbMjc4LC4xNiwuNV0sWzMzMSwuMTcsLjc1XSxbNDE4LC4xMiwuNF0sWzUwMiwuMSwuNF0sWzYzNywuMDgsLjNdLFs4NDAsLjA2LC4yNV1dLDIpLGU9YShhKHUoLjQsMiksImhwIiwxMzAwLC44KSwibHAiLEEoOTUwMCw0MjAwLC4wNykpO3JldHVybiBJKGUsMjEwMCwxLjQsLjcpLEkoZSw0NzAwLDEuNiwuNiksayhlLG89Pm88LjAwMjU/LjI1Ok1hdGguZXhwKC0oby0uMDAyNSkvLjA0MikrLjI4Kk1hdGguZXhwKC1vLy4xMSkpLGkoRihSKC40LFtpKHQpLC42Ml0sW2koZSksLjYyXSxbYShiKHUoLjAyLDMpLC4wMDE4KSwiYnAiLDI5MDAsLjYpLC45XSksMS4zNSksLjk1LC4wNil9LGJydXNoOigpPT5pKGsoYShhKHUoLjE3LDQpLCJocCIsMTkwMCksImxwIiw3NDAwKSx6KFswLDBdLFsuMDEyLDFdLFsuMDUsLjQ1XSxbLjE3LDBdKSksLjgpLHN3ZWVwOigpPT5pKGsoYShhKHUoLjYyLDUpLCJicCIseihbMCwyMzAwXSxbLjMsNDMwMF0sWy42MiwyNjAwXSksLjcpLCJocCIsMTMwMCkseihbMCwwXSxbLjI0LDFdLFsuNjIsMF0pKSwuNykscmltOigpPT5sMCgxNzIwLC4wNyw2KSxoYXQ6KCk9PmkodDAoLjEyLC4wMjIsNywzNDAwLC45KSwuNyksb3BlbjooKT0+aSh0MCguNiwuMTIsOCwzZTMsLjkpLC43LC4wOCkscmlkZTooKT0+e2NvbnN0IHQ9dDAoMS42LC4zNiw5LDkwMCwuMTgpO3JldHVybiBwKHQsaigxLjYsW1syNDcwLDEuMywuNF0sWzMzOTAsMSwuM10sWzQ2MTAsLjgsLjI1XV0sMyksMCwuMykscCh0LGEoYih1KC4wMiwxMCksLjAwMTUpLCJicCIsNTIwMCwuNyksMCwuOSksaShhKHQsImhwIiw3MDApLC43LC4zKX0sY3Jhc2g6KCk9PmkoayhhKHQwKDIuMiwuNTUsMTEsNDgwLDEuNSksImhwIiw0MjApLHQ9Pi41NSsuNDUqTWF0aC5taW4oMSx0Ly4wMykpLC44LC41KSx0b21oaTooKT0+WiguNCwyNjAsMTc4LC4wMywuMTEsLjMsMTIpLHRvbW1pZDooKT0+WiguNSwxOTAsMTI0LC4wMzUsLjE1LC4yOCwxMyksdG9tbG93OigpPT5aKC42NSwxNDAsODQsLjA0LC4yLC4yNiwxNCksdGltcDooKT0+e2NvbnN0IHQ9YihqKDEuNixbWzczLjQsMS43LDFdLFsxMTAsMS4zLC42XSxbMTQ2LDEsLjRdLFsxODMsLjcsLjI1XV0pLC41LC4wMDQpO3JldHVybiBwKHQsYShiKHUoLjA4LDE1KSwuMDIpLCJscCIsOTAwKSwwLC44KSxpKEYodCwxLjQpLC45NSwuMSl9LGJvbmdvaGk6KCk9PlooLjIsNTIwLDQxMiwuMDEyLC4wNDUsLjM1LDE2LC43KSxib25nb2xvdzooKT0+WiguMjgsMzcwLDI5MiwuMDE0LC4wNywuMywxNywuNyksaG9vZmE6KCk9PmwwKDkyMCwuMTEsMTgpLGhvb2ZiOigpPT5sMCg2OTAsLjEzLDE5KSx0YW1iOigpPT5kMCguMjIsMTYsLjA1LC4wMjIsMjApLHNoYWtlcjooKT0+aShrKGEoYSh1KC4wOSwyMSksImJwIiw2ODAwLDEuMSksImhwIiwzNjAwKSx6KFswLDBdLFsuMDMsMV0sWy4wOSwwXSkpLC42KSxzbGVpZ2g6KCk9PmQwKC40MiwyNiwuMDksLjA0NSwyMiwzOTAwLDc4MDApLGNsYXA6KCk9Pntjb25zdCB0PWQoLjI0KTtyZXR1cm5bMCwuMDExLC4wMjFdLmZvckVhY2goKGUsbyk9PnAodCxiKHUoLjIsMjMrbyksbz09PTI/LjA1Oi4wMDYpLGUsbz09PTI/Ljk6LjcpKSxpKGEoYSh0LCJicCIsMTQ1MCwxKSwiaHAiLDcwMCksLjkpfX0pLm1hcCgoW3QsZV0pPT4oe25hbWU6dCxsb3c6ITEsY29vazplfSkpLC4uLk9iamVjdC5lbnRyaWVzKGowKS5mbGF0TWFwKChbdCxlXSk9Pntjb25zdCBvPVtdO2ZvcihsZXQgcj1lLmZyb207cjxlLnRvK2Uuc3RlcDtyKz1lLnN0ZXApby5wdXNoKHtuYW1lOmAke3R9JHtyfWAsbG93OiEhZS5sb3csY29vazooKT0+ZS5jb29rKHIpfSk7cmV0dXJuIG99KV0sTz0odCxlLG89LjAxMik9PlIobyo5LFtqKG8qOSxbW3Qsbyo3LDFdLFt0KjEuNDcsbyo1LC43XSxbdCoyLjE5LG8qNCwuNl0sW3QqMy4zMSxvKjIuNSwuNF1dLGUpLC42XSxbYShiKHUoLjAyLGUpLC4wMDIpLCJocCIsMjIwMCksLjhdKSxOPSh0LGUsbyxyLG4pPT5iKFAodCxBKGUsbyxyKSksbiwuMDAxMik7ZnVuY3Rpb24gbzAodCl7Y29uc3QgZT1kKHQubGVuKSxvPXQuc2VlZCxbcixuLGgsc109dC5ib2R5LFtsLGMsZixtXT10LmxvdyxNPU1hdGgucm91bmQoLjAwMTEqNDQxMDApLFM9ZCguMDIpO2ZvcihsZXQgdz0wO3c8TTt3KyspU1t3XT0xLTIqdy9NO3AoZSxTLDAsdC5jcmFjaykscChlLGEoYih1KC4wNSxvKSwuMDA0NSksImhwIiwxNzAwKSwwLHQuY3JhY2sqLjgpO2NvbnN0IHg9YShhKHUodC5sZW4sbysxKSwibHAiLEEobioxLjUsaCoxLjYscyouOSksLjgpLCJocCIsMTgwKTt0LmJhcnJlbCYmSSh4LHQuYmFycmVsWzBdLDIuNCx0LmJhcnJlbFsxXSkscChlLGsoeCx3PT5NYXRoLm1pbigxLHcvNmUtNCkqKE1hdGguZXhwKC13LyhzKi44KSkrLjIyKk1hdGguZXhwKC13LyhzKjMuMikpKSksMCxyKjMuNCkscChlLE4odC5sZW4sYyxmLG0qLjQsbSksMCxsKi4zNCksRihlLHQucHVzaCk7Y29uc3QgXz1hKGUuc2xpY2UoMCxNYXRoLnJvdW5kKC4xMio0NDEwMCkpLCJscCIsMTUwMCk7Zm9yKGNvbnN0W3csVSxIXW9mW1suMDY4LC4yNiwxNTAwXSxbLjEyMSwuMiwxMTUwXSxbLjE5LC4xNiw5MDBdLFsuMzAyLC4xMiw3MDBdLFsuNDUsLjA3LDUyMF1dKXAoZSxhKF8uc2xpY2UoKSwibHAiLEgpLHcsVSp0LnRhaWwpO3AoZSxrKGEodSh0LmxlbixvKzIpLCJscCIsQSgzMjAwLDQyMCwuMTYpKSx3PT5nKCh3LS4wMSkvLjAzKSpNYXRoLmV4cCgtdy8uMikpLDAsLjQyKnQudGFpbCk7Zm9yKGNvbnN0W3csVSxIXW9mIHQuc3RlZWw/P1tdKXAoZSxPKFUsbytNYXRoLnJvdW5kKHcqMTAwKSksdyxIKTtyZXR1cm4gSShlLDIzMDAsLjgsLjM1KSxpKGEoZSwiaHAiLDc1KSwxLC4wNSl9ZnVuY3Rpb24gZTAodCxlLG8pe2NvbnN0IHI9RShlKTtyZXR1cm4gaShGKFIodCxbTih0LDE5MC9vLDYyL28sLjAyLC4wNDUqbyksLjVdLFtiKGEodSh0LGUpLCJicCIsQSgxOTAwL28sNDIwL28sLjAzKSwxLjEpLC4wNCpvKSwxLjNdLFthKGIodSguMDIsZSsxKSwuMDAyKSwiaHAiLDE1MDApLC4zNV0sWyQodCxNYXRoLnJvdW5kKDcqbyksLjAxMiwuMTMqbyxlKzIsbj0+VihuKDMyMCwxMTUwKS9vLG4oLjUsMi4yKSxuKC4wMDYsLjAyKSpvKSksLjU1XSxbJCh0LE1hdGgucm91bmQoMTIqbyksLjAzLC4yNipvLGUrMyxuPT5hKGIodSguMDIsTWF0aC5mbG9vcihuKDEsOTk5OSkpKSwuMDAzKSwiYnAiLG4oOTAwLDMyMDApLDIpKSxyKC4yNSwuNCldKSwxLjcpLDEsLjA1KX1mdW5jdGlvbiB3MCh0LGUsbyl7Y29uc3Qgcj1kKHQpO3AocixlMCguNSpvLGUsbyksMCwuNTUpO2NvbnN0IG49YSh1KHQsZSs0KSwiYnAiLHooWzAsNzAwL29dLFsuMDUsMTUwMC9vXSxbLjEyLDUwMC9vXSxbLjIsOTAwL29dLFsuNCwzMDAvb10pLDIuNik7cmV0dXJuIHAocixrKG4saD0+ZyhoLy4wMTIpKk1hdGguZXhwKC1oLyguMTIqbykpKk1hdGgubWF4KDAsLjQ1Ky43NSpNYXRoLnNpbihoKjIxNS9vKzUqTWF0aC5zaW4oaCo2MSkpKSksLjAwNCwzLjIpLHAociwkKHQsTWF0aC5yb3VuZCgyNipvKSwuMDE1LC40Km8sZSs1LGg9PlYoaCgyNDAsMTI1MCkvbyxoKC41LDIuNiksaCguMDA4LC4wMjYpKm8pKSwwLDEuMykscChyLFIoLjMsW04oLjMsMTA1L28sNDYsLjAzLC4wNiksMV0sW2EoYih1KC4yLGUrNiksLjAzKSwibHAiLDYyMCksMS4xXSksLjI3Km8sLjIpLGkoRihyLDEuNSksMSwuMDgpfWZ1bmN0aW9uIGMwKHQsZSxvKXtjb25zdCByPWQodCk7cmV0dXJuIHAocixhKGIodSguMSxlKSwuMDA2KSwiaHAiLDkwMCksMCwxLjIpLHAocixrKGEodSh0LGUrMSksImxwIixBKDcyMDAsMTkwLC4xNSpvKSwuOCksbj0+TWF0aC5taW4oMSxuLy4wMDQpKihNYXRoLmV4cCgtbi8oLjEzKm8pKSsuMzIqTWF0aC5leHAoLW4vKC40MipvKSkpKSwwLDIuNCkscChyLE4odCwxMjQsMzgsLjA5LC4yKm8pLDAsLjcpLEYociwyLjgpLEkociw3MDAsLjcsLjUpLHAocixrKGEodSh0LGUrMiksImxwIixBKDE1MDAsMTcwLC41KSksbj0+Zygobi0uMDYpLy4xKSpNYXRoLmV4cCgtbi8oLjUqbykpKiguNysuMypNYXRoLnNpbihuKjIzKzIqTWF0aC5zaW4obio5KSkpKSwwLC44KSxwKHIsJCh0LE1hdGgucm91bmQoMzQqbyksLjE4LHQqLjgsZSszLG49Pm4oKT4uNj9PKG4oOTAwLDM4MDApLE1hdGguZmxvb3IobigxLDk5OTkpKSxuKC4wMDQsLjAxMikpOmEoYih1KC4wNSxNYXRoLmZsb29yKG4oMSw5OTk5KSkpLG4oLjAwNCwuMDIpKSwiYnAiLG4oMzUwLDE5MDApLDEuMiksMS43KSwwLC41KSxpKGEociwiaHAiLDQ4KSwxLC4zKX1jb25zdCByMD17d2Fsa2VyOntsZW46MS4xNSxsb3c6NzgsdXA6MS4yLHJvdWdoOi44LGJyZWF0aDouMyxzaXplOjEuMDgsbTpbWyJtbSIsInVoIiwib2giLCJtbSJdLFsidWgiLCJhaCIsInVoIl0sWyJvaCIsInVoIiwiZXIiXSxbImVyIiwiYWgiLCJvaCJdXX0sdHVybmVkOntsZW46MS41LGxvdzo5Nix1cDoxLjM1LHJvdWdoOi41NSxicmVhdGg6LjQsc2l6ZToxLjAyLG06W1sib2giLCJhaCIsIm9oIiwibW0iXSxbInVoIiwib2giLCJvbyJdXX0sY3Jhd2xlcjp7bGVuOi45LGxvdzoxMjgsdXA6MS4xLHJvdWdoOjEsYnJlYXRoOjEuMSxzaXplOi45NixtOltbImVyIiwiZWUiLCJlciJdLFsidWgiLCJlciIsImFlIl0sWyJlZSIsImVyIl1dfSxydW5uZXI6e2xlbjouNzUsbG93OjIwNSx1cDoxLjc1LHJvdWdoOi45NSxicmVhdGg6LjYsc2l6ZTouOTUscHVzaDoyLjYsbTpbWyJlciIsImFlIiwiYWgiXSxbImFlIiwiYWgiLCJlciJdLFsiYWgiLCJhZSJdXX0sYmxvYXQ6e2xlbjoxLjI1LGxvdzo1Mix1cDoxLjEscm91Z2g6LjksYnJlYXRoOi41LHNpemU6MS4zLG06W1sib2giLCJvbyIsInVoIl0sWyJtbSIsIm9oIiwib28iXV19LHN0aWx0OntsZW46MS45LGxvdzoyOTAsdXA6MS43LHJvdWdoOi4zNSxicmVhdGg6LjU1LHNpemU6MS4xLG06W1sib28iLCJlZSIsIm9vIl0sWyJvbyIsImVyIiwiZWUiLCJvbyJdXX0saGVhcDp7bGVuOjIuNCxsb3c6NDEsdXA6MS4zLHJvdWdoOjEsYnJlYXRoOi42LHNpemU6MS41LHB1c2g6MyxtOltbIm9oIiwiYWgiLCJvaCIsInVoIl0sWyJ1aCIsImFoIiwiZXIiLCJvaCJdXX0sc3VyZmVyOntsZW46Ljk1LGxvdzo5Mix1cDoxLjUscm91Z2g6LjYsYnJlYXRoOi4zNSxzaXplOjEsbTpbWyJ1aCIsImFlIiwib2giXSxbImFoIiwib2giLCJvbyJdLFsiZXIiLCJ1aCIsImFoIl1dfSxkaXZlcjp7bGVuOjEuNCxsb3c6NTYsdXA6MS4xNSxyb3VnaDouNyxicmVhdGg6MSxzaXplOjEuNDUsbTpbWyJvbyIsIm9oIiwib28iXSxbIm1tIiwib28iLCJvaCJdXX0saHVsbDp7bGVuOjIuNixsb3c6MzcsdXA6MS4yLHJvdWdoOi45LGJyZWF0aDouNCxzaXplOjEuNixwdXNoOjMsbTpbWyJvaCIsImVyIiwib2giLCJvbyJdLFsidWgiLCJvaCIsImVyIl1dfSxza2llcjp7bGVuOi45LGxvdzoxNjgsdXA6MS42LHJvdWdoOi44LGJyZWF0aDouOSxzaXplOi45OCxwdXNoOjIuMixtOltbImFlIiwiZWUiLCJlciJdLFsiZXIiLCJhZSIsInVoIl0sWyJhaCIsImVyIl1dfSxjbGltYmVyOntsZW46MS4zLGxvdzo2Myx1cDoxLjMscm91Z2g6Ljk1LGJyZWF0aDouNSxzaXplOjEuMjIscHVzaDoyLjIsbTpbWyJ1aCIsImFoIiwiZXIiXSxbIm9oIiwiYWUiLCJ1aCJdXX0sc25vd2JhbGw6e2xlbjoyLjUsbG93OjQ0LHVwOjEuNCxyb3VnaDoxLGJyZWF0aDouOCxzaXplOjEuNSxwdXNoOjMsbTpbWyJ1aCIsImFoIiwib2giXSxbIm9oIiwiYWUiLCJ1aCIsIm1tIl1dfX07ZnVuY3Rpb24gRDAodCxlKXtjb25zdCBvPXIwW3RdLHI9RShlKjEzMStvLmxvdyksbj1vLmxlbipyKC44MiwxLjE4KSxoPW8ubG93KnIoLjg4LDEuMTQpLHM9aCooMSsoby51cC0xKSpyKC42LDEuMykpLGw9ciguMjIsLjUpLGM9by5tW2Ulby5tLmxlbmd0aF0sZj1LKHtsZW46bixzZWVkOmUqMTcrTWF0aC5yb3VuZChvLmxvdykscm91Z2g6by5yb3VnaCxicmVhdGg6by5icmVhdGgsc2l6ZTpvLnNpemUqciguOTUsMS4wNikscHVzaDpvLnB1c2g/PzEuOCxwaXRjaDp6KFswLGgqLjkyXSxbbipsLHNdLFtuKi43NSxoXSxbbixoKi42Nl0pLGxvdWQ6bT0+ZyhtLyhuKi4xNikpKmcoKG4tbSkvKG4qLjQpKSoqMS4zKiguOCsuMipNYXRoLnNpbihtKnIoMjYsMjcpKzIqTWF0aC5zaW4obSo3KSkpLG1vdXRoOmMubWFwKChtLE0pPT5bTS8oYy5sZW5ndGgtMSkqbixtXSl9KTtyZXR1cm4gdD09PSJkaXZlciImJihhKGYsImJwIiw2MjAsLjgpLHAoZiwkKG4sMjIsLjEsbixlKzMsbT0+VihtKDI0MCw5MDApLG0oLjUsMiksbSguMDA4LC4wMjIpKSkpKSx0PT09Imh1bGwiJiZwKGYsYShMKG4sbT0+NjIrOSpNYXRoLnNpbihtKjMuMSkrNCpNYXRoLnNpbihtKjExKSksImJwIix6KFswLDUwMF0sW24vMiw5MDBdLFtuLDQyMF0pLDYpLDAsLjUpLCh0PT09ImhlYXAifHx0PT09Imh1bGwifHx0PT09InNub3diYWxsIikmJnAoZixLKHtsZW46bixzZWVkOmUrNzcscm91Z2g6MSxicmVhdGg6LjQsc2l6ZToxLjcscGl0Y2g6bT0+aCouNSooMSsuMipNYXRoLnNpbihtKjIpKSxsb3VkOm09PmcobS8uMykqZygobi1tKS8uOCksbW91dGg6W1swLCJvaCJdLFtuLCJ1aCJdXSxwdXNoOjN9KSwwLC43KSxpKGYsMSwuMDgpfWZ1bmN0aW9uIHgwKHQsZSxvKXtjb25zdCBuPWQoMS42KSxoPUUoZSkscz1NYXRoLnJvdW5kKHQqMS42KSxsPVsxLC43MiwuOSwuNjYsLjk2LC43OF07Zm9yKGxldCBmPTA7ZjxzO2YrKyl7Y29uc3QgbT1sW2YlNl0qaCguOSwxLjEpLE09UiguMyxbYihqKC4zLFtbNTgsLjI0LDFdLFs5NywuMTYsLjhdLFsxNzEsLjEsLjU1XSxbMzE2LC4wNiwuNF0sWzY0MCwuMDMsLjJdXSxmKzIpLC4wNyksMV0sW2EoYih1KC4wNSxmK2UpLC4wMDYpLCJicCIsMTMwMCwuOCksLjMqb10sW08oMjMwMCs1MDAqbFsoZisyKSU2XSxmJTYrMywuMDA0KSwuMSpvXSksUz1NYXRoLnJvdW5kKGYvcypuLmxlbmd0aCk7Zm9yKGxldCB4PTA7eDxNLmxlbmd0aDt4Kyspe2NvbnN0IF89KFMreCklbi5sZW5ndGg7bltfXT1uW19dK01beF0qbX19bGV0IGM9MDtmb3IoY29uc3QgZiBvZiBuKWM9TWF0aC5tYXgoYyxNYXRoLmFicyhmKSk7Zm9yKGxldCBmPTA7ZjxuLmxlbmd0aDtmKyspbltmXT1NYXRoLnRhbmgobltmXS9jKjEuOCk7cmV0dXJuIG59Y29uc3QgcDA9KHQsZSk9Pntjb25zdCBvPWQodCk7cmV0dXJuIGUuZm9yRWFjaCgocixuKT0+e2Zvcihjb25zdCBoIG9mWzEsMS4wMDRdKXAobyxMKHQscz0+cipoKigxLS4wNSpNYXRoLmV4cCgtcy8uMDMpKSooMS0uMDIqZygocy10Ky4xNCkvLjE0KSksLjM4LG4qLjMpLDAsLjUpfSksYShvLCJscCIscj0+NzAwKzI3MDAqZyhyLy4wNSkpLEkobywxMTUwLDEuNiwxLjEpLEkobywyMzAwLDIsLjYpLGEobywiaHAiLDE3MCkscChvLGEodSh0LDUpLCJicCIsMjYwMCwuNyksMCwuMTIpLGkoRihrKGkobykseihbMCwwXSxbLjAzLDFdLFt0LS4wOSwuOTVdLFt0LDBdKSksMiksMSwuMDMpfSxuMD0odCxlLG8pPT57Y29uc3Qgcj1kKHQrMS4yKTtyZXR1cm4gby5mb3JFYWNoKChbbixoLHMsbCxjXSxmKT0+e2NvbnN0IG09RShlK2YpLE09eiguLi5BcnJheS5mcm9tKHtsZW5ndGg6TWF0aC5jZWlsKCh0KzEuNSkvYykrMX0sKFMseCk9Plt4KmMsbSgpXSkpO3AocixrKGEodSh0KzEuMixlK2YqNSksImJwIixTPT5uKyhoLW4pKk0oUykscyksUz0+LjI1Ky43NSpNKFMrLjIpKSwwLGwpfSksazAoaShyLDEsLjAwMSksMS4yKX0sdj0odCxlKT0+QXJyYXkuZnJvbSh7bGVuZ3RoOmV9LChvLHIpPT4oKT0+dChFKHIqOTErNykscikpLHUwPXtwaXN0b2w6e2Nvb2s6digodCxlKT0+bzAoe2xlbjoxLHNlZWQ6MTAwK2UqOSxjcmFjazoxLjQsYm9keTpbMS4xLDg2MDAqdCguOTIsMS4wOCksNTIwLC4wNTJdLGxvdzpbLjcsMjM1KnQoLjk1LDEuMDUpLDg0LC4wNDVdLHB1c2g6Mi43LHRhaWw6MS40LGJhcnJlbDpbOTgwLC45XSxzdGVlbDpbWy4wNjIsMjkwMCwuMV0sWy4wOTQsMzcwMCwuMDddXX0pLDQpfSxzbWc6e2Nvb2s6digodCxlKT0+bzAoe2xlbjouNTUsc2VlZDoyMDArZSo5LGNyYWNrOjEuMyxib2R5OlsxLjA1LDgyMDAqdCguOSwxLjEpLDcwMCwuMDM2XSxsb3c6Wy41NSwyMTUqdCguOTUsMS4wNiksOTgsLjAzXSxwdXNoOjIuNix0YWlsOi44NSxiYXJyZWw6WzEzNTAsMS4xXSxzdGVlbDpbWy4wMzQsMzMwMCp0KC45NSwxLjA1KSwuMTRdXX0pLDUpfSxyaWZsZTp7Y29vazp2KCh0LGUpPT5vMCh7bGVuOjEuMzUsc2VlZDozMDArZSo5LGNyYWNrOjEuNCxib2R5OlsxLjE1LDllMyp0KC45NCwxLjA2KSw0MjAsLjA2Nl0sbG93OlsxLjA1LDIwMCw1MiwuMDc1XSxwdXNoOjIuOCx0YWlsOjEuNSxiYXJyZWw6Wzc2MCwuOF0sc3RlZWw6W1suMzgsMjEwMCwuMTNdLFsuNDMsMjcwMCwuMV0sWy41NSwxOTAwLC4xNF1dfSksMyl9LHNob3RndW46e2Nvb2s6digodCxlKT0+bzAoe2xlbjoxLjA1LHNlZWQ6NDAwK2UqOSxjcmFjazoxLjEsYm9keTpbMS41LDUyMDAqdCguOTMsMS4wNyksMjQwLC4wOTVdLGxvdzpbMS4zNSwxNjgsNDEsLjExXSxwdXNoOjMuMix0YWlsOjEuMTUsYmFycmVsOls1MjAsLjldLHN0ZWVsOltbLjMzLDE1MDAsLjJdLFsuMzUyLDIzMDAsLjEyXSxbLjQ1NSwxMjUwLC4yNF0sWy40NzUsMTkwMCwuMTRdXX0pLDMpfSxsYXVuY2hlcjp7Y29vazp2KCh0LGUpPT5pKFIoLjgsW04oLjgsMjQwKnQoLjk1LDEuMDUpLDgyLC4wMzUsLjA4KSwuNl0sW2IoYSh1KC44LDUwMCtlKSwiYnAiLEEoMTMwMCwzMDAsLjA1KSwxLjIpLC4wNyksMi44XSxbaiguOCxbWzE1MiwuMzIsLjVdLFszMDMsLjIsLjNdLFs0NTgsLjE0LC4yXV0pLC42XSxbTygxMzAwLDcrZSwuMDIpLC4yMiwuMjddLFtPKDE5MDAsOStlLC4wMTQpLC4xNiwuMzNdKSksMil9LGNyb3NzYm93Ontjb29rOnYoKHQsZSk9PmkoUiguNSxbSiguNSwxMTgqdCguOTYsMS4wNSkse2JyaWdodDouNyxkYW1wOi41LHJpbmc6LjI0LHBpY2s6LjMsc2VlZDo2MDArZX0pLC45XSxbTyg2NDAsNStlLC4wMiksLjddLFtPKDExODAsOCtlLC4wMTIpLC41LC4wMDRdLFtrKGEodSguMyw2MDErZSksImJwIixBKDUyMDAsMTcwMCwuMDkpLDEuNiksbz0+ZyhvLy4wMTIpKk1hdGguZXhwKC1vLy4wNTUpKSwuOSwuMDEyXSxbTiguMywxNjAsODAsLjAyLC4wMzUpLC42XSkpLDMpfSxuZWVkbGVzOntjb29rOnYoKHQsZSk9PmkoUiguMywuLi5bMCwuMDI2LC4wNTVdLm1hcCgobyxyKT0+W2soYSh1KC4xNiw2NTArZSo1K3IpLCJicCIsQSg3NjAwKnQoLjkzLDEuMDcpLDI5MDAsLjA1KSwyLjIpLG49Pmcobi8uMDA2KSpNYXRoLmV4cCgtbi8uMDI4KSksMS1yKi4xNSxvXSksW08oMzEwMCp0KC45NiwxLjA0KSw2NjArZSwuMDMpLC4zNSwuMDldKSwxLC4wNSksNCl9LHNld246e2Nvb2s6digodCxlKT0+aShSKC40MiwuLi5bMCwuMDMsLjA1OF0uZmxhdE1hcCgobyxyKT0+W1tOKC4xNCwyNjAqdCguOSwxLjEpLDk2LC4wMTIsLjAyMiksLjgtciouMTUsb10sW08oMjUwMCp0KC45MiwxLjA4KStyKjQyMCw2NzArZSo1K3IsLjAxNCksLjU1LXIqLjEsb11dKSxbSiguMzYsMzkyKnQoLjk3LDEuMDQpLHticmlnaHQ6Ljg1LGRhbXA6LjYscmluZzouMTMscGljazouMixzZWVkOjY4MCtlfSksLjg1LC4wN10pLDEsLjA2KSw0KX0sc25hcDp7Y29vazp2KCh0LGUpPT5pKFIoLjIsW08oMzYwMCp0KC45MywxLjA3KSw2OTArZSwuMDA2KSwuN10sW0ooLjE4LDc0MCp0KC45NSwxLjA2KSx7YnJpZ2h0Oi45LGRhbXA6LjgscmluZzouMDUscGljazouMTUsc2VlZDo2OTUrZX0pLC43XSksMSwuMDUpLDMpfSxmbGFtZXI6e2Nvb2s6digodCxlKT0+e2NvbnN0IG89YSh1KC42Miw3MDArZSksImxwIix6KFswLDcwMF0sWy4xMiwxOTAwXSxbLjYyLDQyMF0pLC44KTtyZXR1cm4gcChvLGEodSguNjIsNzEwK2UpLCJicCIsMjEwLDEpLDAsMS41KSxpKEYoayhvLHI9Pmcoci8uMDcpKmcoKC42Mi1yKS8uMzYpKiguNzIrLjI4Kk1hdGguc2luKHIqMTMxKzQqTWF0aC5zaW4ociozNytlKSkpKSwyKSwxLC4wNSl9LDQpfSxjb2lsOntjb29rOnYoKHQsZSk9Pntjb25zdCBvPUwoLjUscj0+MTAwKzE0Kk1hdGguc2luKHIqMTkwKSwuMik7cmV0dXJuIEYobyw1KSxhKG8sImhwIiw3MDApLGsobyxyPT5NYXRoLmV4cCgtci8uMTMpKihNYXRoLnNpbihyKjE3MDArOSpNYXRoLnNpbihyKjYxMCkpPi0uMj8xOi4xNSkpLHAobywkKC41LDQ2LDAsLjI2LDgwMCtlLHI9PmEoYih1KC4wMSxNYXRoLmZsb29yKHIoMSw5OTk5KSkpLDllLTQpLCJocCIscigyZTMsNmUzKSksMS41KSwwLDEuNykscChvLGIoUCguNSxBKDM0MDAqdCguOSwxLjEpLDE4MCwuMDM1KSksLjA1KSwwLC41KSxpKGEobywiaHAiLDE2MCkpfSwzKX0sZmlzdHM6e2Nvb2s6digodCxlKT0+aShrKGEodSguMiw5MDArZSksImJwIix6KFswLDM4MF0sWy4wNzUsMTUwMCp0KC44NSwxLjE1KV0sWy4yLDQyMF0pLDEuMyksbz0+TWF0aC5zaW4oTWF0aC5QSSpnKG8vLjE3KSkqKjIpKSwzKX0sdGh1ZDp7Y29vazp2KCh0LGUpPT5pKEYoUiguMzQsW04oLjM0LDIzMCp0KC45LDEuMSksNzQsLjAxOCwuMDQ1KSwuNl0sW2EoYih1KC4wNSw5MjArZSksLjAwNiksImJwIiwxNTAwLC44KSwyXSxbJCguMiw1LC4wMDQsLjA1LDkzMCtlLG89Pk8obyg1MDAsMTMwMCksTWF0aC5mbG9vcihvKDEsOTk5KSksLjAwNSkpLC41XSxbZTAoLjMsOTQwK2UsMSksLjVdKSwyLjIpKSw0KX0saGl0Ontjb29rOnYoKHQsZSk9PmUwKC4zMiwxZTMrZSoxMywuODUpLDUpfSxraWxsOntjb29rOnYoKHQsZSk9PncwKC43NSwxMTAwK2UqMTMsMSksNSl9LGtpbGxiaWc6e2Nvb2s6digodCxlKT0+dzAoMS41LDEyMDArZSoxMywxLjkpLDMpfSxibGFzdDp7Y29vazp2KCh0LGUpPT5jMCgxLjQsMTMwMCtlKjEzLC43NSksMyl9LGJvb206e2Nvb2s6digodCxlKT0+YzAoMi42LDE0MDArZSoxMywxLjUpLDIpfSxiaXRlOntjb29rOnYoKHQsZSk9PmkoRihSKC40MixbJCguMyw5LDAsLjEyLDE1MDArZSxvPT5hKGIodSguMDMsTWF0aC5mbG9vcihvKDEsOTk5OSkpKSwuMDA0KSwiYnAiLG8oNzAwLDI2MDApLDIuNCksLjgpLDEuNV0sW2UwKC40LDE1MTArZSwuOSksLjZdLFtLKHtsZW46LjQsc2VlZDoxNTIwK2Uscm91Z2g6MSxicmVhdGg6LjUsc2l6ZToxLjA1LHBpdGNoOnooWzAsMTUwXSxbLjEyLDEwNV0sWy40LDgwXSksbG91ZDpvPT5nKG8vLjAyKSpNYXRoLmV4cCgtby8uMTIpLG1vdXRoOltbMCwiYWUiXSxbLjQsImVyIl1dLHB1c2g6Mi40fSksLjU1XSksMS44KSksMyl9LGhlYXJ0Ontjb29rOlsoKT0+aShSKC43LFtOKC40LDkyLDQwLC4wMywuMDcpLDFdLFtOKC40LDc4LDM4LC4wMywuMDgpLC43NSwuMl0sW2EoYih1KC4xLDMpLC4wMiksImxwIiwzMDApLC42XSkpXX0saXRlbTp7Y29vazpbKCk9PmkoUiguNSxbaiguNSxbWzEwNDYuNSwuNDIsMV0sWzIwOTMqMS4wMDMsLjI2LC40XSxbMzQ5MCwuMTIsLjI1XSxbNTIzMCwuMDYsLjEyXV0pLDFdLFtWKDc4MCwxLjMsLjAxMiksLjVdLFthKGIodSguMDEsNCksLjAwMTIpLCJocCIsM2UzKSwuMl0pLDEsLjA1KV19LGNhc2g6e2Nvb2s6WygpPT5pKFIoMS4xLFtPKDI2MDAsMywuMDE0KSwuN10sW08oMTcwMCw1LC4wMTgpLC42LC4wN10sW2ooMS4xLFtbMjA5MywxLDFdLFsyNjM3LC45LC43XSxbNDE4NiwuNSwuNF0sWzU1ODgsLjM1LC4zXV0sNCksLjUsLjExXSxbJCguNiw5LC4xMiwuNDIsNix0PT5PKHQoMzgwMCw2ODAwKSxNYXRoLmZsb29yKHQoMSw5OTkpKSwuMDA5KSksLjVdKSwxLC4yKV19LGNhcmQ6e2Nvb2s6digodCxlKT0+aShSKC4yMixbayhhKHUoLjIsMzArZSksImJwIix6KFswLDE2MDBdLFsuMDYsNDIwMCp0KC45LDEuMSldLFsuMiwyMjAwXSksMSksbz0+ZyhvLy4wMikqTWF0aC5leHAoLW8vLjA0NSkpLDFdLFtPKDE1MDAsMzErZSwuMDA2KSwuNCwuMDU1XSkpLDMpfSxjcmF0ZTp7Y29vazpbKCk9Pntjb25zdCB0PWQoMS45KTtyZXR1cm4gcCh0LGsoUCgxLGU9PjE3NTAtMTE1MCplKioxLjMpLGU9PmcoZS8uMjUpKi41KigxKy4xNSpNYXRoLnNpbihlKjYwKSkpLDAsLjIyKSxwKHQsayhhKHUoMSw0MCksImJwIixlPT4yNjAwLTE3MDAqZSwyKSxlPT5nKGUvLjUpKioyKSwwLC4zNSkscCh0LFIoLjksW04oLjksMTUwLDYwLC4wNCwuMDkpLC44XSxbYShiKHUoLjQsNDEpLC4wNSksImxwIiwyMjAwKSwxLjhdLFtqKC41LFtbMjEyLC4yLDFdLFszNDcsLjE2LC44XSxbNTkwLC4xLC42XSxbOTA1LC4wNywuNV1dLDUpLC42XSxbJCguNywxNCwuMDMsLjUsNDIsZT0+aiguMDgsW1tlKDM4MCwxNDAwKSwuMDUsMV0sW2UoMTUwMCwyNjAwKSwuMDMsLjVdXSxNYXRoLmZsb29yKGUoMSw5OSkpKSksLjQ1XSksLjk4LDEpLGkoRih0LDEuNSksMSwuMSl9XX0sd29vZDp7Y29vazp2KCh0LGUpPT5pKFIoLjYsWyQoLjUsMTAsMCwuMTYsNTArZSxvPT5qKC4wOSxbW28oMzAwLDEyMDApLC4wNywxXSxbbygxMzAwLDNlMyksLjA0LC42XV0sTWF0aC5mbG9vcihvKDEsOTkpKSksMS40KSwxXSxbYShiKHUoLjIsNTErZSksLjAyKSwiYnAiLDE5MDAsLjcpLC45XSxbTiguNCwxNzAsNzAsLjAyLC4wNSksLjddKSksMil9LHNwbGFzaDp7Y29vazp2KCh0LGUpPT5pKFIoLjQsW2soYSh1KC40LDYwK2UpLCJicCIsQSgzMjAwKnQoLjgsMS4yKSw5MDAsLjA4KSwuOSksbz0+ZyhvLy4wMTIpKk1hdGguZXhwKC1vLy4wNykpLDFdLFskKC40LDEyLC4wMiwuMjQsNjErZSxvPT5WKG8oNDIwLDE3MDApLG8oLjQsMiksbyguMDA1LC4wMTQpKSksLjldKSksNCl9LHN0ZXBkaXJ0Ontjb29rOnYoKHQsZSk9PmkoUiguMTgsWyQoLjE2LDE2LDAsLjA3LDcwK2Usbz0+YShiKHUoLjAyLE1hdGguZmxvb3IobygxLDk5OTkpKSksLjAwMjIpLCJicCIsbyg5MDAsNDIwMCksMS40KSksMV0sW04oLjE1LDEyMCp0KC45LDEuMSksNzAsLjAyLC4wMiksLjddKSksNCl9LHN0ZXByb2FkOntjb29rOnYoKHQsZSk9PmkoUiguMTQsW2EoYih1KC4wNSw4MCtlKSwuMDA2KSwiYnAiLDE1MDAqdCguODUsMS4xNSksMSksMV0sW04oLjEyLDE2NSw5MCwuMDEsLjAxNCksLjhdLFthKGIodSguMDYsODErZSksLjAyKSwiaHAiLDNlMyksLjE0XSkpLDQpfSxzdGVwc2FuZDp7Y29vazp2KCh0LGUpPT5pKGsoYShhKHUoLjIsOTArZSksImJwIix6KFswLDE3MDBdLFsuMiw5MDAqdCguOCwxLjIpXSksLjcpLCJscCIsMzYwMCksbz0+ZyhvLy4wMykqTWF0aC5leHAoLW8vLjA1KSooLjcrLjMqTWF0aC5zaW4obyo0MDApKSkpLDQpfSxzdGVwc25vdzp7Y29vazp2KCh0LGUpPT5pKFIoLjI2LFskKC4yNCw0MCwwLC4xMyw5NStlLG89PmEoYih1KC4wMTIsTWF0aC5mbG9vcihvKDEsOTk5OSkpKSwuMDAxNiksImJwIixvKDE0MDAsMzYwMCkqdCguOSwxLjEpLDMpLC45KSwxXSxbayhhKHUoLjIsOTYrZSksImJwIiw3MDAsMSksbz0+TWF0aC5zaW4oTWF0aC5QSSpnKG8vLjE0KSkpLC4zNV0pKSw0KX0saG9ybjp7Y29vazpbKCk9Pntjb25zdCB0PWQoMS43NSk7cmV0dXJuIHAodCxwMCguMjQsWzIzMywyOTQsMzQ5XSkpLHAodCxwMCgxLjE1LFsyMzMsMjk0LDM0OV0pLC4zOCksdH1dfSxlbmdpbmU6e2xvdzohMCxjb29rOlsoKT0+eDAoMTUsMjEsMSldfSxicmFrZTp7Y29vazpbKCk9PmkoUigxLjUsW2soYShhKHUoMS41LDIyKSwiaHAiLEEoMjYwMCwxMTAwLC4zKSksImxwIiw1MjAwKSx0PT5nKHQvLjAyKSpNYXRoLmV4cCgtdC8uMjIpKSwxXSxbayhhKHUoMS41LDIzKSwiYnAiLDI2MDAsLjcpLHQ9PnQ8Ljc1PzA6TWF0aC5leHAoLSh0LS43NSkvLjEpKSwuNV0sW2soUCguNyx0PT4yMzUwLTI2MCp0KzEyKk1hdGguc2luKHQqOTApKSx0PT5nKHQvLjEpKmcoKC43LXQpLy4zKSksLjFdKSwxLC4xKV19LGRvb3I6e2Nvb2s6WygpPT5pKFIoLjksW2soYSh1KC41LDI0KSwiYnAiLDIzMDAsLjgpLHQ9PmcodC8uMDIpKk1hdGguZXhwKC10Ly4xNCkpLDFdLFtPKDQyMCwyNSwuMDMpLC43LC4zNl0sW04oLjMsMTQwLDYwLC4wMiwuMDUpLC45LC4zNl0pLDEsLjEpXX0sYnVtcDp7Y29vazp2KCh0LGUpPT5pKEYoUigxLjUsW04oLjYsMTMwLDM4LC4wNCwuMTMpLDEuNV0sW2IoYSh1KC43LDI2K2UpLCJscCIsQSg1MjAwLDI2MCwuMDkpKSwuMTEpLDEuNl0sW2ooMS41LEFycmF5LmZyb20oe2xlbmd0aDoyMn0sKG8scik9Pntjb25zdCBuPUUocitlKjQwKzEpO3JldHVybltuKDIxMCwzNDAwKSxuKC4yLC45KSxuKC4yLDEpXX0pLDYrZSksLjE2XSxbJCgxLjIsMjYsLjA2LC44LDI3K2Usbz0+TyhvKDI2MDAsNzIwMCksTWF0aC5mbG9vcihvKDEsOTk5KSksbyguMDA0LC4wMTQpKSwxLjYpLC41XSksMS44KSwxLC4yKSwyKX0sdHJ1Y2s6e2xvdzohMCxjb29rOlsoKT0+eDAoMjcuNSwzMywxLjYpXX0sYWlyaG9ybjp7Y29vazpbKCk9PnAwKDEuNSxbMjc3LDMzMCw0MTVdKV19LHdhdGVyOntsb3c6ITAsY29vazpbKCk9Pm4wKDUsMzQsW1s5MCwxOTAsLjgsMS42LC41XSxbMzgwLDkwMCwuNywxLjEsLjM1XSxbMTUwMCwzNDAwLC42LC41NSwuMjVdXSldfSxzbGlkZTp7bG93OiEwLGNvb2s6WygpPT57Y29uc3QgdD1uMCg1LDM1LFtbNDUsOTUsMSwyLjQsLjRdLFsxNDAsNDIwLC44LDEuMiwuMjJdLFs5MDAsMjQwMCwuNywuMywuMl1dKTtyZXR1cm4gRih0LDEuNil9XX0saWNlY3JhY2s6e2Nvb2s6WygpPT5pKFIoMS42LFthKGIodSguMDUsMzYpLC4wMDMpLCJocCIsOTAwKSwxXSxbayhQKC42LEEoMjYwMCwyNDAsLjA0NSkpLHQ9Pk1hdGguZXhwKC10Ly4wOSkpLC45XSxbayhQKC42LEEoMzMwMCwzMTAsLjA2KSksdD0+TWF0aC5leHAoLXQvLjA3KSksLjUsLjEzXSxbYzAoMS40LDM3LC41KSwuNF0pLDEsLjIpXX0sYWlybWVhZG93Ontsb3c6ITAsY29vazpbKCk9Pntjb25zdCB0PW4wKDksNTEsW1sxODAsNDIwLC45LDEsMS43XSxbNzAwLDE1MDAsLjgsLjIyLDEuMV1dKSxlPWQoOSksbz1FKDgpO2ZvcihsZXQgcj0uMjtyPDguNDtyKz1vKC41NSwxLjEpKXAoZSxrKFAoLjQsNDE1MCpvKC45OTUsMS4wMDUpKSxuPT5NYXRoLm1heCgwLE1hdGguc2luKG4qMipNYXRoLlBJKjI3KSkqKjIqTWF0aC5zaW4oTWF0aC5QSSpnKG4vLjQpKSkscixvKC4wMywuMDcpKTtyZXR1cm4gaShwKHQsZSksMSwuMDAxKX1dfSxhaXJzaG9yZTp7bG93OiEwLGNvb2s6WygpPT57Y29uc3QgZT1kKDEyLjUpLG89KGgscyk9Pmw9Pntjb25zdCBjPSgobC1oKSVzK3MpJXM7cmV0dXJuIGM8cyouNDI/KGMvKHMqLjQyKSkqKjIuMjpNYXRoLmV4cCgtKGMtcyouNDIpLyhzKi4xNikpfSxyPW8oMCw1LjUpLG49bygyLjEsMTEpO3JldHVybiBwKGUsayhhKHUoMTErMS41LDUyKSwibHAiLGg9PjI2MCsyMTAwKnIoaCkpLGg9Pi4xNisuODQqcihoKSkpLHAoZSxrKGEodSgxMSsxLjUsNTMpLCJscCIsaD0+MjIwKzE1MDAqbihoKSksaD0+LjErLjgqbihoKSkpLHAoZSxrKGEodSgxMSsxLjUsNTQpLCJocCIsM2UzKSxoPT5yKGgrLjM1KSoqMS41KSwwLC4xNiksaShrMChlLDEuNSksMSwuMDAxKX1dfSxhaXJzbm93Ontsb3c6ITAsY29vazpbKCk9Pm4wKDEwLDU1LFtbMzMwLDk4MCw5LC44LDEuMV0sWzYyMCwxNTAwLDEyLC40LC44XSxbMTYwLDQyMCwuNywuOSwxLjRdLFsxODAwLDMyMDAsLjgsLjA1LC43XV0pXX0sYmlyZG1lYWRvdzp7Y29vazpbKCk9PmkoayhhKHAoTCgxLjUsZT0+KDMxNTAtOTUwKmUvMS41KzYwKk1hdGguc2luKGUqMTYwKSkqKDEtLjM1Kk1hdGguZXhwKC1lLy4wNSkpLC41KSx1KDEuNSw1NiksMCwuNSksImJwIixlPT4zZTMtODAwKmUsMiksZT0+ZyhlLy4wNCkqZygoMS41LWUpLzEuMSkqKjEuNCkpLCgpPT57Y29uc3QgdD1kKDEuMyk7cmV0dXJuWzAsLjM2LC43Ml0uZm9yRWFjaCgoZSxvKT0+cCh0LEsoe2xlbjouMjYsc2VlZDo1NytvLHJvdWdoOjEsYnJlYXRoOi40LHNpemU6LjYyLHBpdGNoOnooWzAsNDcwXSxbLjEsNTYwXSxbLjI2LDQzMF0pLGxvdWQ6cj0+ZyhyLy4wMikqZygoLjI2LXIpLy4xKSxtb3V0aDpbWzAsImFlIl0sWy4yNiwiYWgiXV0scHVzaDoyLjZ9KSxlLDEtbyouMTIpKSxpKHQpfV19LGJpcmRzaG9yZTp7Y29vazp2KCh0LGUpPT57Y29uc3Qgbz1kKDIuMyk7bGV0IHI9MDtmb3IobGV0IG49MDtuPDQrZTtuKyspe2NvbnN0IGg9bj90KC4yNCwuMzIpOi41NSxzPShuPzExODA6OTYwKSp0KC45NSwxLjA1KTtwKG8sSyh7bGVuOmgsc2VlZDo2MCtuK2UqOSxyb3VnaDouMzUsYnJlYXRoOi4yNSxzaXplOi41LHBpdGNoOnooWzAscyouOF0sW2gqLjM1LHMqMS4zNV0sW2gscyouODVdKSxsb3VkOmw9PmcobC8uMDMpKmcoKGgtbCkvKGgqLjUpKSxtb3V0aDpbWzAsImVlIl0sW2gqLjQsImFlIl0sW2gsImFoIl1dLHB1c2g6Mn0pLHIsbj8uODoxKSxyKz1oK3QoLjA1LC4xKX1yZXR1cm4gaShvKX0sMil9LGJpcmRzbm93Ontjb29rOlsoKT0+e2NvbnN0IHQ9ZCgxLjQpO3JldHVyblswLC40NV0uZm9yRWFjaCgoZSxvKT0+cCh0LEsoe2xlbjouMzYsc2VlZDo1OCtvLHJvdWdoOi45LGJyZWF0aDouMyxzaXplOi43NSxwaXRjaDp6KFswLDI2MF0sWy4xLDMzMF0sWy4zNiwyNDBdKSxsb3VkOnI9Pmcoci8uMDMpKmcoKC4zNi1yKS8uMTUpLG1vdXRoOltbMCwib2giXSxbLjM2LCJhaCJdXSxwdXNoOjIuNH0pLGUpKSxpKHQpfV19LGNhbGw6e2Nvb2s6WygpPT57Y29uc3QgdD16KFswLDE1MDBdLFsuMDksMjE1MF0sWy4yNCwyMTUwXSxbLjI3LDE1MDBdLFsuMzQsMTY1MF0sWy41LDI3NTBdLFsuNjIsMjUwMF0pLGU9UCguNyx0KTtyZXR1cm4gcChlLGEodSguNyw1OSksImJwIix0LDcpLDAsLjUpLGkoayhlLG89Pmcoby8uMDMpKihvPi4yNCYmbzwuMzE/LjEyOjEpKmcoKC42Ni1vKS8uMDgpKSl9XX19O2Zvcihjb25zdCB0IG9mIE9iamVjdC5rZXlzKHIwKSl1MFtgZ3JvYW4tJHt0fWBdPXtjb29rOkFycmF5LmZyb20oe2xlbmd0aDpyMFt0XS5sZW4+MS44PzI6dD09PSJ3YWxrZXIiPzY6M30sKGUsbyk9PigpPT5EMCh0LG8rMSkpLGxvdzpyMFt0XS5sb3c8NzB9O2NvbnN0IE4wPXttZWFkb3c6WyJndHIiLCJiYXNzIiwiY2h1ZyIsIndoaXN0bGUiLCJicmFzcyIsIm9yZ2FuIl0sc2hvcmU6WyJndHIiLCJiYXNzIiwiY2h1ZyIsIm9yZ2FuIiwiYnJhc3MiXSxzbm93OlsiZ3RyIiwidXByaWdodCIsImdsb2NrIiwicGFkIiwiY2h1ZyIsIndoaXN0bGUiLCJicmFzcyJdfSxpMD10PT5wb3N0TWVzc2FnZSh0LHQucj9bdC5sLmJ1ZmZlcix0LnIuYnVmZmVyXTpbdC5sLmJ1ZmZlcl0pLFMwPSh0LGUsbyxyKT0+aTAoe25hbWU6dCx0YWtlOmUscmF0ZTpyPzQ0MTAwLzI6NDQxMDAsbDpyP08wKG8pOm99KTtvbm1lc3NhZ2U9KHtkYXRhOnR9KT0+e2lmKHQud2hhdD09PSJiYW5kIil7Zm9yKGNvbnN0W3IsbixoXW9mW1sicm9vbSIsUDAsLjVdLFsic3ByaW5ncyIsRjAsMS42XV0pe2NvbnN0W3MsbF09bihoKTtpMCh7bmFtZTpyLHRha2U6MCxyYXRlOjQ0MTAwLGw6cyxyOmx9KX1jb25zdCBlPU4wW3QucGxhY2VdLG89cj0+e2NvbnN0IG49ZS5pbmRleE9mKHIucmVwbGFjZSgvXGQrJC8sIiIpKTtyZXR1cm4vXGQkLy50ZXN0KHIpP248MD81MDpuKzE6MH07Zm9yKGNvbnN0IHIgb2ZbLi4uJDBdLnNvcnQoKG4saCk9Pm8obi5uYW1lKS1vKGgubmFtZSkpKVMwKHIubmFtZSwwLHIuY29vaygpLHIubG93KX1lbHNle2NvbnN0W2Usb109RTAoMS41KTtpMCh7bmFtZToidmFsbGV5Iix0YWtlOjAscmF0ZTo0NDEwMCxsOmUscjpvfSk7Y29uc3Qgcj1oPT5oLnN0YXJ0c1dpdGgoImFpciIpfHxoLnN0YXJ0c1dpdGgoImJpcmQiKT8haC5lbmRzV2l0aCh0LnBsYWNlKTohMSxuPU9iamVjdC5rZXlzKHUwKS5zb3J0KChoLHMpPT5OdW1iZXIocihoKSktTnVtYmVyKHIocykpKTtmb3IobGV0IGg9MDtoPDY7aCsrKWZvcihjb25zdCBzIG9mIG4pe2NvbnN0IGw9dTBbc107bC5jb29rW2hdJiZTMChzLGgsbC5jb29rW2hdKCksISFsLmxvdyl9fWNsb3NlKCl9fSkoKTsK",ly=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0)),Lf=typeof self<"u"&&self.Blob&&new Blob([ly(Np)],{type:"text/javascript;charset=utf-8"});function cy(s){let t;try{if(t=Lf&&(self.URL||self.webkitURL).createObjectURL(Lf),!t)throw"";const e=new Worker(t,{name:s?.name});return e.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),e}catch{return new Worker("data:text/javascript;base64,"+Np,{name:s?.name})}finally{t&&(self.URL||self.webkitURL).revokeObjectURL(t)}}const hy=.9,Ao={meadow:.38,shore:.33,snow:.43},Cf="route9.sound",Gs=s=>(s/10)**2;class uy{ac=null;out;lid;fx;cue;world;band;song;veil;hills;wood;drip;pots=new Map;raw=[];seats=new Map;playing=[];lastAt=new Map;lastTake=new Map;busy=0;where="meadow";ear=null;muted=!1;levels={all:10,song:10,fx:10,...ri(Cf,{})};frozen=!1;constructor(){for(const t of["effects","band"]){let e;try{e=new cy}catch{return}e.onmessage=({data:i})=>{this.ac?this.shelve(i):this.raw.push(i)},setTimeout(()=>e.postMessage({what:t,place:this.where}),0)}}shelve(t){const e=this.ac.sampleRate,i=t.rate/e;if(t.r&&i!==1){const a=r=>Float32Array.from({length:Math.floor(r.length/i)},(o,l)=>{const c=l*i,h=Math.floor(c);return(r[h]+((r[h+1]??0)-r[h])*(c-h))*i});t={...t,l:a(t.l),r:a(t.r),rate:e}}const n=this.ac.createBuffer(t.r?2:1,t.l.length,t.rate);if(n.copyToChannel(t.l,0),t.r&&n.copyToChannel(t.r,1),t.name==="valley")this.hills.buffer=n;else if(t.name==="room")this.wood.buffer=n;else if(t.name==="springs")this.drip.buffer=n;else{const a=this.pots.get(t.name);if(a)a[t.take]=n;else{const r=[];r[t.take]=n,this.pots.set(t.name,r)}}}wake(){if(this.ac){this.ac.resume();return}const t=new AudioContext({latencyHint:"interactive"});this.ac=t;const e=(r,o)=>{const l=t.createGain();return l.gain.value=r,l.connect(o),l},i=t.createDynamicsCompressor();i.threshold.value=-13,i.ratio.value=4,i.attack.value=.004,i.release.value=.16,i.knee.value=10,this.lid=t.createWaveShaper(),this.lid.curve=Float32Array.from({length:2049},(r,o)=>{const l=(o/1024-1)*2,c=Math.abs(l);return Math.sign(l)*(c<.6?c:.6+.36*Math.tanh((c-.6)/.36))});const n=e(.5,this.lid);i.connect(n),this.lid.connect(t.destination),this.out=e(this.loud,i),this.fx=e(1.28*Gs(this.levels.fx),this.out),this.cue=e(1.28,this.out),this.world=e(this.frozen?0:1,this.fx),this.band=e(Gs(this.levels.song),this.out),this.veil=t.createBiquadFilter(),this.veil.type="lowpass",this.veil.frequency.value=16e3,this.veil.Q.value=.5,this.veil.connect(this.band),this.song=e(Ao[this.where],this.veil);const a=r=>{const o=t.createConvolver();return o.normalize=!1,o.connect(r),o};this.hills=a(this.fx),this.world.connect(e(.2,this.hills)),this.wood=a(this.veil),this.drip=a(this.veil);for(const r of this.raw.splice(0))this.shelve(r);this.next=t.currentTime+.08,this.birdAt=t.currentTime+6}meter(){if(!this.ac)return{state:"asleep",peak:0,rms:0,pots:this.raw.length,voices:0};this.ear||(this.ear=this.ac.createAnalyser(),this.ear.fftSize=32768,this.lid.connect(this.ear));const t=new Float32Array(this.ear.fftSize);return this.ear.getFloatTimeDomainData(t),{state:this.ac.state,peak:t.reduce((e,i)=>Math.max(e,Math.abs(i)),0),rms:Math.sqrt(t.reduce((e,i)=>e+i*i,0)/t.length),pots:[...this.pots.values()].reduce((e,i)=>e+i.filter(Boolean).length,0),voices:this.playing.length}}get loud(){return this.muted?0:hy*Gs(this.levels.all)}toggle(){return this.muted=!this.muted,this.mix(),this.muted}set(t,e){this.levels[t]=e,t==="all"&&(this.muted=!1),ti(Cf,this.levels),this.mix()}mix(){const t=this.ac?.currentTime;if(t===void 0)return;const e=(i,n)=>i.gain.setTargetAtTime(n,t,.02);e(this.out,this.loud),e(this.fx,1.28*Gs(this.levels.fx)),e(this.band,Gs(this.levels.song));for(const[i,n]of this.seats)i.startsWith("sting")&&e(n,Sf[i.slice(5)][0]*Gs(this.levels.fx))}freeze(t){this.frozen=t,this.ac&&this.world.gain.setTargetAtTime(t?0:1,this.ac.currentTime,.06)}tick(){this.play("card",0,.6,{here:!0})}sample(){this.play(Af.pistol,0,1,{here:!0})}play(t,e=0,i=1,n={}){const a=this.ac,r=this.pots.get(t),o=oy[t];if(!a||!r||!o||this.muted||this.frozen&&!n.here)return;const l=a.currentTime+(n.at??0),[c,h,f]=o,u=c*i;if(l-(this.lastAt.get(t)??-9)<f||(this.playing=this.playing.filter(A=>A.end>a.currentTime),this.playing.length>34&&u<.2))return;this.lastAt.set(t,l);const d=r.map((A,y)=>A?y:-1).filter(A=>A>=0),x=this.lastTake.get(t),v=d.length>1?d.filter(A=>A!==x):d,g=v[Math.floor(Math.random()*v.length)];this.lastTake.set(t,g);const p=a.createBufferSource(),w=a.createGain(),m=a.createStereoPanner(),b=n.wide??.05;if(p.buffer=r[g],p.playbackRate.value=(n.rate??1)*(1+(Math.random()*2-1)*b),w.gain.value=u*(.88+Math.random()*.2),m.pan.value=Math.max(-1,Math.min(1,e)),p.connect(w).connect(m).connect(this.fx),h){const A=a.createGain();A.gain.value=h,m.connect(A).connect(this.hills)}p.start(l),this.playing.push({src:p,g:w,end:l+p.buffer.duration/p.playbackRate.value})}duck(t,e){const i=this.ac;if(!i)return;const n=this.song.gain;n.cancelScheduledValues(i.currentTime),n.setTargetAtTime(Ao[this.where]*t,i.currentTime,.015),n.setTargetAtTime(Ao[this.where],i.currentTime+.12,e)}shot(t,e){!this.ac||this.ac.currentTime<this.busy||(this.busy=this.ac.currentTime+.016,this.play(Af[t],e,t==="medic"?.7:1,t==="medic"?{rate:1.2}:{}))}thud(t){this.play("thud",t)}crate(t){this.play("crate",t)}opened(){this.play("wood",0)}splash(t){this.play("splash",t)}blast(t){this.play("blast",t),this.duck(.6,.25)}charge(t,e){t==="hull"&&this.play("horn",e,1.1,{rate:.52,wide:0}),this.play(`groan-${t}`,e,1.2,{rate:1.12})}boom(t){this.play("boom",t),this.duck(.35,.5)}bump(){this.play("bump"),this.duck(.6,.3)}hit(t){this.play("hit",t)}sewn(t){this.play("sewn",t)}snap(t){this.play("snap",t)}groan(t,e,i=1){this.play(`groan-${t}`,e,i,{wide:.08})}kill(t,e){const i=Ie(t)||t==="stilt"||t==="bloat"||t==="diver"||t==="climber";this.play(i?"killbig":"kill",e,Ie(t)?1.4:1,{wide:.1}),Ie(t)&&(this.play(`groan-${t}`,e,1.3,{rate:.8}),this.play("boom",e,.6,{at:.25}))}bite(t){this.play("bite",0,t?1:.6),t&&(this.play("heart"),this.duck(.5,.6))}climb=0;climbAt=0;item(){if(!this.ac)return;const t=this.ac.currentTime;this.climb=t-this.climbAt<.9?Math.min(14,this.climb+1):0,this.climbAt=t,this.play("item",0,1,{rate:2**((Fr[this.where].key%12+72+Dp[this.climb%5]+12*Math.floor(this.climb/5)-84)/12),wide:0})}heal(){this.sting("heal")}level(){this.sting("cards");for(let t=0;t<3;t++)this.play("card",(t-1)*.4,1,{at:.06+t*.09})}pick(){this.play("card",0,1.2),this.sting("pick")}rescue(t){this.sting("rescue",t)}bank(t,e){e?this.sting("broken"):(this.play("cash",0,Math.min(1.2,.6+t/40)),this.sting("bank",t))}rest(){this.sting("rest")}pass(){this.sting("pass")}arrive(){this.sting("arrive"),this.play("door")}boss(){this.sting("boss")}horn(){this.play("horn",0,1,{wide:0})}stopped(){this.play("brake"),this.play("door",0,1,{at:.9})}call(t,e){this.play("call",t,Math.max(.15,1.1-e/34),{wide:.02})}step(t,e,i=1){this.play(`step${t}`,e,i,{wide:.1})}down(t){t?(this.stopTape(),this.sting("lose",0,.75)):(this.sting("down"),this.duck(.5,.7))}win(){this.hushSong(.25),this.sting("win")}loops=new Map;hold(t){const e=this.loops.get(t),i=this.ac,n=this.pots.get(t)?.[0];if(e||!i||!n)return e??null;const a=i.createBufferSource(),r=i.createGain(),o=i.createBiquadFilter(),l=i.createStereoPanner();a.buffer=n,a.loop=!0,r.gain.value=0,o.type="lowpass",o.frequency.value=12e3,a.connect(o).connect(r).connect(l).connect(this.world),a.start(0,Math.random()*n.duration);const c={src:a,g:r,f:o,p:l};return this.loops.set(t,c),c}bus(t,e=0,i=0){const n=this.hold("engine"),a=this.ac?.currentTime;if(!n||a===void 0)return;const r=t===null?0:Math.max(0,1-t/62)**2;n.g.gain.setTargetAtTime(r*(.2+Math.min(1,i/14)*.16),a,.12),n.src.playbackRate.setTargetAtTime(.78+Math.min(16,i)*.055,a,.25),n.f.frequency.setTargetAtTime(700+5200*r,a,.15),n.p.pan.setTargetAtTime(e,a,.1)}peril(t,e){const i=this.hold(t==="truck"?"truck":t==="wave"?"water":"slide"),n=this.ac;if(!i||!n)return;const a=n.currentTime,r=t==="truck"?.5:t==="wave"?.62:.75,o=a+e*.72;for(const l of[i.g.gain,i.f.frequency,i.src.playbackRate])l.cancelScheduledValues(a);if(i.g.gain.setValueAtTime(1e-4,a),i.g.gain.exponentialRampToValueAtTime(.06,a+.4),i.g.gain.exponentialRampToValueAtTime(r,o),i.g.gain.setValueAtTime(r,o+.1),i.g.gain.setTargetAtTime(0,o+.35,t==="truck"?.35:.8),i.f.frequency.setValueAtTime(220,a),i.f.frequency.exponentialRampToValueAtTime(9e3,o),i.f.frequency.setTargetAtTime(400,o+.3,.5),t==="truck"){i.src.playbackRate.setValueAtTime(1.12,a),i.src.playbackRate.setTargetAtTime(.84,o,.18),this.play("airhorn",0,.55,{at:.25,rate:1.06,wide:0});const l=Math.max(.9,e*.5);setTimeout(()=>this.play("airhorn",0,1.1,{rate:1.05,wide:0}),l*1e3)}t!=="truck"&&t!=="wave"&&this.play("icecrack",0,1.2),this.duck(.7,1)}birdAt=0;place(t){this.where=t,this.air(),this.ac&&this.song.gain.setTargetAtTime(Ao[t],this.ac.currentTime,.1)}air(){const t=this.ac?.currentTime;if(t!==void 0){for(const[e,i]of[["meadow",.055],["shore",.13],["snow",.085]])(e===this.where||this.loops.has(`air${e}`)?this.hold(`air${e}`):null)?.g.gain.setTargetAtTime(e===this.where?i:0,t,.8);t>this.birdAt&&(this.birdAt=t+7+Math.random()*11,this.play(`bird${this.where}`,Math.random()*1.6-.8,.6+Math.random()*.6))}}next=0;count=0;queue=[];notes=[];seat(t,e){const i=e+t,n=this.seats.get(i);if(n)return n;const a=this.ac,[r,o,l]=Sf[t],c=a.createGain(),h=a.createStereoPanner(),f=e==="song"?this.song:this.cue;c.gain.value=e==="song"?r:r*Gs(this.levels.fx),h.pan.value=o,c.connect(h).connect(f);for(const[u,d]of[[ty,this.wood],[l,this.drip]])if(u){const x=a.createGain();x.gain.value=u*(e==="song"?.44:.9),c.connect(x).connect(d)}return this.seats.set(i,c),c}note(t,e,i,n,a=1){const r=this.ac,o=ey(t.i,t.m),l=this.pots.get(o.name)?.[0];if(!l)return;const c=r.createBufferSource(),h=r.createGain(),f=Math.max(r.currentTime,e),u=t.len===void 0?1/0:f+t.len*i;c.buffer=l,c.playbackRate.value=o.rate,t.slide&&(c.playbackRate.setValueAtTime(o.rate*2**(t.slide/12),f),c.playbackRate.exponentialRampToValueAtTime(o.rate,f+.075)),h.gain.setValueAtTime(t.v*a,f),c.connect(h).connect(this.seat(t.i,n)),c.start(f);const d=f+l.duration/o.rate;if(u<d){const x=(Jb[t.i]??.05)/2;h.gain.setTargetAtTime(0,u,x),c.stop(Math.min(d,u+x*7))}n==="song"&&this.notes.push({src:c,g:h,end:Math.min(d,u+.5)})}sting(t,e=0,i=0){if(!this.ac||this.muted)return;const n=this.ac.currentTime+.01+i;for(const a of ay(t,this.where,e))this.note(a,n+a.at*.1,.1,"sting",.95)}hushSong(t){const e=this.ac?.currentTime;if(e!==void 0){this.queue=[];for(const i of this.notes)i.end>e&&(i.g.gain.cancelScheduledValues(e),i.g.gain.setTargetAtTime(0,e,t))}}stopTape(){const t=this.ac?.currentTime;if(t!==void 0){for(const e of this.notes)if(e.end>t){const i=e.src.playbackRate;i.cancelScheduledValues(t),i.setTargetAtTime(i.value*.3,t,.32)}this.hushSong(.3)}}music(t){const e=this.ac;if(!e)return;const i=e.currentTime;if(this.air(),this.veil.frequency.setTargetAtTime(t.hush?620:16e3,i,t.hush?.12:.25),!t.on){this.next=i+1.2,this.count=0,this.queue=[];return}this.next<i-.25&&(this.next=i+.05);const n=Fr[this.where];for(;this.next<i+.4;){const r={place:this.where,heat:t.heat,danger:t.danger,soft:t.soft},o=60/(n.bpm*(1+t.heat*.06+Math.min(4,t.missed)*.035))/4;for(const l of sy(this.count,r))this.queue.push({n:l,t:this.next+l.at*o,step:o});this.next+=o*16,this.count++}this.notes=this.notes.filter(r=>r.end>i);const a=[];for(const r of this.queue)r.t<i+.16?r.t>i-.06&&this.note(r.n,r.t,r.step,"song"):a.push(r);this.queue=a}fresh(){this.count=0,this.queue=[],this.ac&&(this.hushSong(.12),this.next=this.ac.currentTime+.12)}}const dy="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",bu=`varying vec2 vUv; uniform sampler2D tSrc,tGlow,tWide; uniform vec2 uStep; uniform float uHurt,uFlat,uTime,uLate,uCut;
`,fy=bu+`
void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.)*uStep; vec3 s=min(texture2D(tSrc,vUv+o).rgb,vec3(12.)); c+=s/(1.+max(s.r,max(s.g,s.b))*.25); }
  c*=.25; float m=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(uCut,uCut+.9,m),1.); }`,py=bu+`
void main(){ vec3 c=texture2D(tSrc,vUv).rgb*.1964; float w[4]; w[0]=.1748; w[1]=.1210; w[2]=.0655; w[3]=.0405; for(int i=0;i<4;i++){ vec2 o=uStep*(float(i)+1.)*1.35; c+=(texture2D(tSrc,vUv+o).rgb+texture2D(tSrc,vUv-o).rgb)*w[i]; } gl_FragColor=vec4(c,1.); }`,my=bu+`
vec3 film(vec3 c){ // colours keep their hue up to the shoulder, then roll off to white
  float x=min(c.r,min(c.g,c.b)), o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)), s=.72; if(p<s) return c;
  float d=1.-s, n=1.-d*d/(p+d-s); c*=n/p; float g=1.-1./(.12*(p-n)+1.); return mix(c,vec3(n),g); }
void main(){
  vec3 c=texture2D(tSrc,vUv).rgb+texture2D(tGlow,vUv).rgb*.30+texture2D(tWide,vUv).rgb*.42;
  vec2 q=vUv-.5; float edge=dot(q,q);
  // The sun comes in from one corner, as if it hit the lens.
  c+=vec3(1.,.62,.30)*(.020+.050*uLate)*pow(clamp(1.-distance(vUv,vec2(.02,1.06))*.85,0.,1.),2.);
  c*=1.-edge*.34;
  c=film(c*1.0);
  float L=dot(c,vec3(.3,.59,.11));
  c=mix(vec3(L),c,1.04); c=mix(c,c*c*(3.-2.*c),.22); // a little more of everything
  c+=(vec3(.030,.012,.050))*(1.-smoothstep(0.,.35,L)); // shadows lean to violet, never to black
  c=mix(c,vec3(.86,.12,.10)*(L*.8+.25),uHurt*smoothstep(.06,.42,edge)*.85);
  c=mix(c,vec3(L)*vec3(1.04,.97,.92),uFlat*.8);
  c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
  c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
  gl_FragColor=vec4(c,1.);
}`;class gy{scene=new h0;cam=new Jh(-1,1,1,-1,0,1);quad=new pe(new tn(2,2));u={tSrc:{value:null},tGlow:{value:null},tWide:{value:null},uStep:{value:new qt},uHurt:{value:0},uFlat:{value:0},uTime:{value:0},uLate:{value:0},uCut:{value:0}};mats;scenery;a;b;constructor(){const t=e=>new Mn({vertexShader:dy,fragmentShader:e,uniforms:this.u,depthTest:!1,depthWrite:!1});this.mats={down:t(fy),blur:t(py),last:t(my)},this.quad.frustumCulled=!1,this.scene.add(this.quad)}dispose(){for(const t of[this.scenery,...this.a??[],...this.b??[]])t?.dispose()}resize(t,e,i=4){this.dispose();const n=(a,r={})=>new Ln(Math.max(1,Math.round(t/a)),Math.max(1,Math.round(e/a)),{type:Rn,depthBuffer:!1,minFilter:pi,magFilter:pi,...r});this.scenery=n(1,{depthBuffer:!0,samples:i}),this.a=[n(4),n(4)],this.b=[n(14),n(14)]}pass(t,e,i,n,a=0,r=0){this.u.tSrc.value=i,this.u.uStep.value.set(a,r),this.quad.material=e,e.uniformsNeedUpdate=!0,t.setRenderTarget(n),t.render(this.scene,this.cam)}finish(t,e=null){const i=this.scenery,n=([a,r],o,l)=>{this.u.uCut.value=l,this.pass(t,this.mats.down,o.texture,a,1/o.width,1/o.height),this.pass(t,this.mats.blur,a.texture,r,1/a.width,0),this.pass(t,this.mats.blur,r.texture,a,0,1/a.height)};n(this.a,i,.75),n(this.b,this.a[0],-1),this.u.tGlow.value=this.a[0].texture,this.u.tWide.value=this.b[0].texture,this.pass(t,this.mats.last,i.texture,e)}}function xy(){const s=[],t=[],e=Xn(5);for(let i=0;i<6;i++){const n=i/6*6.283+e(),a=.05+e()*.12,r=.2+e()*.16,o=Math.sin(n)*a,l=Math.cos(n)*a,c=.019+e()*.012,h=n+1.2+e(),f=Math.cos(h)*c,u=Math.sin(h)*c,d=.05+e()*.09,x=(v,g)=>[o+Math.sin(n)*d*v*v+f*g*(1-v*.9),r*v,l+Math.cos(n)*d*v*v+u*g*(1-v*.9)];s.push(...x(0,-1),...x(0,1),...x(.55,1),...x(.55,-1),...x(1,0)),t.push(...[0,1,2,0,2,3,3,2,4].map(v=>v+i*5))}return new Ge().setAttribute("position",new ue(s,3)).setIndex(t)}function My(){const s=[];for(const[t,e,i]of[[0,0,.4],[.16,.07,.33],[-.1,.13,.36]]){s.push(t-.012,0,e,t+.012,0,e,t,i,e);for(let n=0;n<5;n++){const a=n/5*6.283,r=a+.95,o=a+.475,l=.062;s.push(t,i,e,t+Math.sin(a)*l,i+.012+Math.cos(a)*.012,e+Math.cos(a)*l,t+Math.sin(o)*l*1.45,i+.02,e+Math.cos(o)*l*1.45,t,i,e,t+Math.sin(o)*l*1.45,i+.02,e+Math.cos(o)*l*1.45,t+Math.sin(r)*l,i+.012,e+Math.cos(r)*l)}}return new Ge().setAttribute("position",new ue(s,3))}class vy{group=new gn;sets=[];share=1;constructor(t=15e3,e=1500){for(const[i,n,a]of[[xy(),t,!1],[My(),e,!0]]){const r=new v0,o=Xn(a?8:3),l=new Float32Array(n*4),c=Math.ceil(Math.sqrt(n));r.setAttribute("position",i.getAttribute("position")),r.setAttribute("normal",new ei(new Float32Array(i.getAttribute("position").count*3).map((d,x)=>x%3===1?1:0),3)),r.setIndex(i.getIndex()),Array.from({length:n},(d,x)=>x).sort((d,x)=>Math.imul(d,2654435761)%1009-Math.imul(x,2654435761)%1009).forEach((d,x)=>l.set([(d%c+o())/c*vs,(Math.floor(d/c)+o())/c*vs,o(),o()],x*4));const f=new Pr(new Float32Array(n*4),4).setUsage(mm);r.setAttribute("spot",f),r.instanceCount=0;const u=new pe(r,Ww(a));u.frustumCulled=!1,u.receiveShadow=!0,u.renderOrder=6,this.sets.push({mesh:u,geo:r,all:l,spot:f}),this.group.add(u)}}thin(t){this.share=t,bp.value=Math.min(1.7,1/Math.sqrt(Math.max(.1,t)))}sift(t,e,i){for(const n of this.sets){const a=n.spot.array,r=Math.floor(n.all.length/4*this.share)*4,o=vs/2;let l=0;for(let c=0;c<r;c+=4){const h=n.all[c]-t+o,f=n.all[c+1]-e+o;i(t-o+h-Math.floor(h/vs)*vs,e-o+f-Math.floor(f/vs)*vs)&&(a[l]=n.all[c],a[l+1]=n.all[c+1],a[l+2]=n.all[c+2],a[l+3]=n.all[c+3],l+=4)}n.geo.instanceCount=l/4,n.mesh.visible=l>0,l&&(n.spot.clearUpdateRanges(),n.spot.addUpdateRange(0,l),n.spot.needsUpdate=!0)}}follow(t,e){for(const i of this.sets){const n=i.mesh.material.userData.u;n&&n.uEye.value.set(t,e)}}}const Bs=.52,Lo=.7,Mr=24,Rf=Bs+2.05,Wo={height:12.8,minWidth:11},wy=new Ka,by=new jt,Sc=(s,t,e)=>s+(t-s)*e,yy=s=>Math.max(0,Math.min(1,s)),Df=s=>{const t=yy(s);return t*t*(3-2*t)};function Sy(s,t,e,i){const n=zw[i];let a=0;for(;a<n.length-2&&s>n[a+1].at;)a++;const r=n[a],o=n[a+1],l=Df((s-r.at)/(o.at-r.at));return t.color.lerpColors(r.sun,o.sun,l),t.intensity=Sc(r.power,o.power,l),e.color.lerpColors(r.sky,o.sky,l),e.groundColor.lerpColors(r.land,o.land,l),e.intensity=Sc(r.fill,o.fill,l),di.uHaze.value.lerpColors(r.haze,o.haze,l),di.uSunTint.value.copy(t.color).multiplyScalar(t.intensity*.5),di.uLate.value=Df((s-40)/60),Sc(r.high,o.high,l)}class _y{constructor(t,e){this.canvas=t,this.renderer=new e2({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.info.autoReset=!1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Tr,this.renderer.shadowMap.autoUpdate=!1,this.renderer.toneMapping=Kn;const i=this.sun;i.castShadow=!0,Object.assign(i.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:140}),i.shadow.bias=-5e-4,i.shadow.normalBias=.035,this.fill.position.copy(this.back).setY(.45),this.scene.add(i,i.target,this.hemi,this.fill);for(let n=0;n<3;n++){const a=new fh(16777215,0,9,1.4);this.flashes.push(a),this.scene.add(a)}this.ground=new pe(new tn(190,190).rotateX(-Math.PI/2),Kw()),this.ground.receiveShadow=!0,this.ground.frustumCulled=!1,this.motes=Ey(),this.scene.add(this.ground,this.grass.group,this.scenery.group,this.motes),this.go(e),this.dress(this.look)}scene=new h0;ranks=new Yw(this.scene);renderer;camera=new pn(Mr,1,4,220);eye=new k;wide=1;right=new k(Math.cos(Bs),0,-Math.sin(Bs));ahead=new k(-Math.sin(Bs),0,-Math.cos(Bs));back=new k(Math.sin(Bs)*Math.cos(Lo),Math.sin(Lo),Math.cos(Bs)*Math.cos(Lo));sun=new ad(16777215,3);hemi=new Jm(16777215,4473924,1);fill=new ad(16772312,1.5);flashes=[];ground;grass=new vy;scenery=new yb;chunks=new Map;chunkMat=sa();motes;glass=new gy;look=Rh[2];shake=0;hurt=0;flat=0;w=1;h=1;far=32;place;frames=0;sides=Array.from({length:4},()=>new as);sifted={x:NaN,z:NaN,wide:0};rays=new k(0,1,0);go(t){this.place=t,di.uPlace.value=Ji.indexOf(t),Go.tSoil.value=oc(t==="shore"?"ground-shore":t==="snow"?"ground-snow":"ground-soil"),Go.tMeadow.value=oc(t==="shore"?"ground-turf":"ground-meadow"),Go.tRoad.value=oc("ground-asphalt"),this.grass.group.visible=t!=="snow",Ip.uSnow.value=t==="snow"?1:0;for(const e of this.chunks.values())e.mesh&&(e.mesh.removeFromParent(),e.mesh.geometry.dispose());this.chunks.clear(),this.sifted.x=NaN}ready(t){for(const e of t)this.renderer.initTexture(en(e).map)}async study(){this.ranks.gather(),this.renderer.setRenderTarget(this.glass.scenery);const t=this.renderer.compileAsync(this.scene,this.camera);this.renderer.setRenderTarget(null),await t}dress(t){this.look=t;const e=this.sun.shadow;e.mapSize.x!==t.shadow&&(e.mapSize.set(t.shadow,t.shadow),e.map?.dispose(),e.map=null),e.radius=2.5*t.shadow/2048,e.intensity=t.every?1:0,this.renderer.shadowMap.needsUpdate=!0,this.grass.thin(t.grass),this.motes.visible=t.motes,this.sifted.x=NaN,this.resize()}wait(){const t=this.renderer.getContext();this.renderer.setRenderTarget(null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4))}sees(t,e,i,n,a=0,r=.8){const o=i/2,l=Math.hypot(o,n)+r,c=(i+a)/Math.max(.2,this.rays.y),h=t-this.rays.x*c,f=e-this.rays.z*c,u=n+r;let d=!0;for(const{normal:x,constant:v}of this.sides)if(!(x.x*t+x.y*(a+o)+x.z*e+v+l>=0)&&(d=!1,x.x*h+x.z*f+v+u<0))return 0;return d?2:1}eyes=(t,e,i,n)=>this.sees(t,e,i,n,0,2);resize(){const t=Math.min(window.devicePixelRatio||1,3),e=Math.max(1,innerWidth*t),i=Math.max(1,innerHeight*t),n=e/i,a=Math.max(Wo.height,Wo.minWidth/n),r=Math.min(1,this.look.lines*a/Wo.height/i);this.w=Math.round(e*r),this.h=Math.round(i*r),this.renderer.setPixelRatio(1),this.renderer.setSize(this.w,this.h,!1),this.canvas.style.width=`${innerWidth}px`,this.canvas.style.height=`${innerHeight}px`,this.glass.resize(this.w,this.h,this.look.samples),this.far=a/2/Math.tan(Mr/2*Math.PI/180),this.camera.aspect=n,this.camera.far=this.far+150,this.camera.updateProjectionMatrix(),di.uFar.value=this.far,this.sifted.x=NaN}toGround(t,e){return{x:this.right.x*t+this.ahead.x*e,z:this.right.z*t+this.ahead.z*e}}get across(){return Math.tan(Mr/2*Math.PI/180)*this.far*this.camera.aspect/this.right.x}fit(t){const e=Math.tan(Mr/2*Math.PI/180)*this.far,i=e*this.camera.aspect;return Math.min(1.45,t.reduce((n,a)=>{const r=a.x-this.eye.x,o=a.z-this.eye.z;return Math.max(n,(Math.abs(r*this.right.x+o*this.right.z)+1.1)/i,(Math.abs(r*this.ahead.x+o*this.ahead.z)*Math.sin(Lo)+1.6)/(e*.75))},1))}toScreen(t,e,i){const n=new k(t,e,i).project(this.camera);return{x:(n.x+1)/2*innerWidth,y:(1-n.y)/2*innerHeight}}crowd(t,e,i=0,n=1){const a=new k,r=this.h/(2*Math.tan(Mr/2*Math.PI/180));di.uSee.value.forEach((l,c)=>{const h=t[c];if(!h||c>=cl){l.set(0,0,0,0);return}a.set(h.x,1+i,h.z);const f=a.distanceTo(this.camera.position);a.project(this.camera),l.set((a.x+1)/2*this.w,(a.y+1)/2*this.h,f,(c<n?2:1.25)*r/f)});const o=[...t.map(l=>({x:l.x,z:l.z,r:.75})),...e.map(l=>({...l,d:Math.hypot(l.x-this.eye.x,l.z-this.eye.z)})).sort((l,c)=>l.d-c.d)];di.uWho.value.forEach((l,c)=>{const h=o[c];h&&c<hl?l.set(h.x,h.z,h.r,0):l.set(0,0,0,0)})}light(t){const e=Sy(t,this.sun,this.hemi,this.place),i=Math.sin(Rf)*Math.cos(e),n=Math.sin(e),a=Math.cos(Rf)*Math.cos(e),r=48/this.look.shadow*4,o=Math.round(this.eye.x/r)*r,l=Math.round(this.eye.z/r)*r;this.sun.target.position.set(o,0,l),this.sun.position.set(o+i*70,n*70,l+a*70),di.uSunView.value.copy(this.rays.set(i,n,a))}world(){const t=rl(this.eye.x),e=rl(this.eye.z),i=2,n=[];let a=!1;const r=new Set;for(let o=-i;o<=i;o++)for(let l=-i;l<=i;l++){const c=`${t+o},${e+l}`;r.add(c),!this.chunks.has(c)&&(n.push([t+o,e+l]),Math.abs(o)<i&&Math.abs(l)<i&&(a=!0))}if(n.length){for(const[o,l]of a?n:n.slice(0,1)){const c=Y0(o,l),h=Sb(c),f=h?new pe(h,this.chunkMat):null;f&&(f.castShadow=f.receiveShadow=!0,this.scene.add(f)),this.chunks.set(`${o},${l}`,{c,mesh:f})}if(!(!a&&n.length>1)){for(const[o,l]of this.chunks)r.has(o)||(l.mesh&&(l.mesh.removeFromParent(),l.mesh.geometry.dispose()),this.chunks.delete(o));this.scenery.show([...this.chunks.values()].map(o=>o.c)),this.sifted.x=NaN}}}aim(){di.uFar.value=this.far*this.wide,this.camera.position.copy(this.eye).addScaledVector(this.back,this.far*this.wide),this.camera.up.set(0,1,0),this.camera.lookAt(this.eye),this.camera.updateMatrixWorld();const t=wy.setFromProjectionMatrix(by.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));for(let e=0;e<4;e++)this.sides[e].copy(t.planes[e])}sift(){const{x:t,z:e}=this.eye,i=this.sifted;Math.hypot(t-i.x,e-i.z)<1&&Math.abs(this.wide-i.wide)<.03||(this.sifted={x:t,z:e,wide:this.wide},this.scenery.sift(this.eyes),this.grass.group.visible&&this.grass.sift(t,e,(n,a)=>{for(const{normal:r,constant:o}of this.sides)if(r.x*n+r.z*a+o<-2.4)return!1;return!0}))}render(t,e){this.light(t),this.world(),this.aim(),this.sift(),this.look.every&&this.frames++%this.look.every===0&&(this.renderer.shadowMap.needsUpdate=!0),this.shake=Math.max(0,this.shake-e*2.6),this.hurt=Math.max(0,this.hurt-e*1.6);const i=performance.now()/1e3,n=this.shake*this.shake*.5,a=new k().crossVectors(this.back,this.right),r=this.eye.clone().addScaledVector(this.right,Math.sin(i*61)*n).addScaledVector(a,Math.cos(i*47)*n);this.camera.position.copy(r).addScaledVector(this.back,this.far*this.wide),this.camera.lookAt(r),this.camera.updateMatrixWorld(),di.uSunView.value.transformDirection(this.camera.matrixWorldInverse),di.uTime.value=i%3600,this.ground.position.set(this.eye.x,0,this.eye.z),this.grass.follow(this.eye.x,this.eye.z),this.motes.position.set(this.eye.x,0,this.eye.z),this.renderer.info.reset(),this.renderer.setRenderTarget(this.glass.scenery),this.renderer.setClearColor(di.uHaze.value,1),this.renderer.render(this.scene,this.camera);const o=this.glass.u;o.uHurt.value=this.hurt,o.uFlat.value=this.flat,o.uLate.value=di.uLate.value,this.glass.finish(this.renderer)}}const Ip={uSnow:{value:0}};function Ey(){const t=new Float32Array(1260);for(let n=0;n<420;n++)t.set([Math.random()*30,Math.random()*8,Math.random()*30],n*3);const e=new Mn({transparent:!0,depthWrite:!1,blending:Ec,uniforms:{uTime:di.uTime,uTint:di.uSunTint,...Ip},vertexShader:`uniform float uTime,uSnow; varying float vA; void main(){
      vec3 q=position; vec2 c=modelMatrix[3].xz; q.xz=mod(q.xz+uTime*mix(vec2(.5,.2),vec2(1.9,.7),uSnow)+sin(uTime*.4+position.yx*3.)*.5-c,30.)-15.; q.y=mod(q.y+uTime*mix(.12,-1.15,uSnow),mix(5.,8.,uSnow))+.2;
      vA=(uSnow>.5?1.7:step(fract(position.z*37.),.31)*(.4+.6*sin(uTime*1.3+position.x*9.)))*smoothstep(15.,11.,max(abs(q.x),abs(q.z)))*(uSnow>.5?1.:smoothstep(5.2,4.,q.y)); vec4 v=modelViewMatrix*vec4(q,1.); gl_Position=projectionMatrix*v; gl_PointSize=${1.7.toFixed(1)}*(1.+fract(position.x*7.)*(1.-uSnow*.55)+uSnow*.35)*projectionMatrix[1][1]*22./-v.z; }`,fragmentShader:"uniform vec3 uTint; varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(mix(uTint*.30,vec3(.62,.60,.62),clamp(vA-.7,0.,1.))*max(vA,0.)*(1.-smoothstep(.2,1.,d)),1.); }"}),i=new u0(new Ge().setAttribute("position",new ei(t,3)),e);return i.frustumCulled=!1,i.renderOrder=8,i}const Pp=new Float64Array(1),Nf=new Int32Array(Pp.buffer);function Ty(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e=s.getIndex(),i=Object.values(s.attributes);let n=0;for(const y of i)n+=y.itemSize;const a=i.length>0?i[0].count:0,r=e?e.count:a,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(a*n);let f=0;for(const y of i){const M=y.itemSize;for(let _=0;_<a;_++)for(let R=0;R<M;R++){const L=Math.trunc(y.getComponent(_,R)*l+c)+0;h[_*n+f+R]=L===L?L:.5}f+=M}let u=1;for(;u<a*2;)u<<=1;const d=u-1,x=new Uint32Array(u).fill(4294967295),v=new Uint32Array(a).fill(4294967295),g=new Uint32Array(a),p=new Uint32Array(r);let w=0;for(let y=0;y<r;y++){const M=e?e.getX(y):y;let _=v[M];if(_===4294967295){const R=M*n;let L=-2128831035;for(let U=0;U<n;U++)Pp[0]=h[R+U],L^=Nf[0]^Nf[1],L=Math.imul(L,2654435761),L^=L>>>16;L=Math.imul(L,2246822507),L^=L>>>13,L=Math.imul(L,3266489909),L^=L>>>16;let N=L&d;for(;;){const U=x[N];if(U===4294967295){g[w]=M,_=w++,x[N]=M;break}const P=U*n;let B=!0;for(let W=0;W<n;W++)if(h[P+W]!==h[R+W]){B=!1;break}if(B){_=v[U];break}N=N+1&d}v[M]=_}p[y]=_}const m=g.subarray(0,w),b=new Map,A=s.clone();for(const y in s.attributes)A.setAttribute(y,If(s.attributes[y],m,b));for(const y in s.morphAttributes)A.morphAttributes[y]=s.morphAttributes[y].map(M=>If(M,m,b));return A.setIndex(w>65535?new Vh(p.buffer,1):new pl(p,1)),A}function If(s,t,e=new Map){const i=s.isInterleavedBufferAttribute,n=i?s.data:s,a=i?n.stride:s.itemSize;let r=i?e.get(n):void 0;if(r===void 0){const l=new n.array.constructor(t.length*a);for(let c=0;c<t.length;c++)for(let h=0;h<a;h++)l[c*a+h]=n.array[t[c]*a+h];r=i?new n.constructor(l,a,n.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),r.setUsage(n.usage),i&&e.set(n,r)}const o=i?new s.constructor(r,s.itemSize,s.offset,s.normalized):r;return o.name=s.name,i||(o.gpuType=s.gpuType),o}function Ay(s,t){const e=new pe(new tn(1,1,1,1).rotateX(-Math.PI/2),new Mn({transparent:!0,depthWrite:!1,uniforms:{uTime:di.uTime,uSize:{value:new qt(s,t)},uFront:{value:0},uOn:{value:0}},vertexShader:"varying vec2 vP; uniform vec2 uSize; void main(){ vP=vec2(position.x*2.*uSize.x,(position.z+.5)*uSize.y); gl_Position=projectionMatrix*modelViewMatrix*vec4(vP.x,0.,vP.y,1.); }",fragmentShader:`varying vec2 vP; uniform vec2 uSize; uniform float uTime,uFront,uOn; void main(){
      float w=min(1.,uSize.x*.34), s=abs(abs(vP.x)-uSize.x+w*1.5), v=vP.y*.62-s*0.-abs(mod(vP.x+uSize.x,3.8)-1.9)*.62-uTime*2.4;
      float ch=smoothstep(.0,.07,fract(v))*(1.-smoothstep(.40,.47,fract(v)));
      float edge=smoothstep(uSize.x-.22,uSize.x-.14,abs(vP.x));
      float a=max(edge*.95,ch*.62+.16)*smoothstep(0.,3.,vP.y)*smoothstep(uSize.y,uSize.y-1.6,vP.y)*smoothstep(uFront-1.,uFront+1.5,vP.y);
      gl_FragColor=vec4(vec3(1.,.13,.035)*1.15,a*uOn*(.80+.20*sin(uTime*9.))); }`}));return e.frustumCulled=!1,e.renderOrder=2,e}function Ly(s){const e=[[-13,.06],[-10,.13],[-7.4,.3],[-5.2,.72],[-3.6,1.3],[-2.4,1.92],[-1.5,2.38],[-.7,2.6],[.05,2.52],[.62,2.16],[.78,1.74],[.42,1.5],[-.05,1.18],[-.2,.7],[.1,.3],[.7,.02]],i=[],n=[],a=[];for(let l=0;l<=56;l++)for(let c=0;c<e.length;c++)i.push(l/56-.5,e[c][1],e[c][0]),n.push(l/56,c/(e.length-1));for(let l=0;l<56;l++)for(let c=0;c<e.length-1;c++){const h=l*e.length+c,f=h+e.length;a.push(h,h+1,f,f,h+1,f+1)}const r=new Ge().setAttribute("position",new ue(i,3)).setAttribute("uv",new ue(n,2)).setIndex(a);r.computeVertexNormals();const o=new pe(r,jn(new Ds({roughness:.28,side:mn,transparent:!0}),{key:"wave",uniforms:{uRise:s},vertHead:"uniform float uRise,uTime; varying vec2 vW;",vert:`vW=uv; float e=smoothstep(0.,.2,uv.x)*smoothstep(1.,.8,uv.x);
      transformed.y*=max(.02,uRise*(.22+.78*e)*(1.+.13*sin(uv.x*17.+uTime*2.6)+.07*sin(uv.x*41.-uTime*3.7)));
      transformed.z+=(sin(uv.x*9.+uTime*1.3)*.4+sin(uv.x*23.-uTime*2.)*.16)*smoothstep(.1,.6,uv.y)-(1.-e)*2.6;`,head:"varying vec2 vW; uniform float uRise;",color:`float n=ns(vec2(vW.x*210.,vW.y*46.-uTime*13.)), q=ns(vec2(vW.x*60.+uTime*3.,vW.y*22.-uTime*7.));
      float foam=smoothstep(.50,.72,vW.y*.62+(n-.5)*.75+(q-.5)*.4+.12)+smoothstep(.62,.70,q)*.45*smoothstep(.0,.25,vW.y); foam=clamp(foam,0.,1.);
      float ends=smoothstep(0.,.07,vW.x+(q-.5)*.08)*smoothstep(1.,.93,vW.x+(q-.5)*.08);
      diffuseColor=vec4(mix(mix(vec3(.10,.46,.47),vec3(.02,.24,.33),smoothstep(.2,.55,vW.y)),vec3(.95,.98,.96),foam),ends*smoothstep(0.,.22,vW.y+(n-.5)*.25)*smoothstep(0.,.35,uRise));`,emit:"totalEmissiveRadiance+=vec3(.05,.30,.28)*smoothstep(.45,.7,vW.y)*(1.-smoothstep(.7,.95,vW.y));"}));return o.castShadow=!0,o.frustumCulled=!1,o.renderOrder=3,o}const Pf=54;function Cy(s){const t=new Or(1,5);for(const o of["normal","uv"])t.deleteAttribute(o);const e=Ty(t,.001),i=e.getAttribute("position");for(let o=0;o<i.count;o++){const l=i.getX(o),c=i.getY(o),h=i.getZ(o),f=1+.1*Math.sin(l*3.1+h*2.2)+.08*Math.sin(c*4.3-l*2.7)+.035*Math.sin(h*9+c*6)+.025*Math.sin(l*13-c*11);i.setXYZ(o,l*f,c*f,h*f)}e.computeVertexNormals();const n=new Oi(e,jn(new Ds({color:16185855,roughness:.95}),{key:"lump",color:"float n=ns(vAt.xz*31.+vAt.y*23.); diffuseColor.rgb*=.88+.20*n; diffuseColor.rgb=mix(vec3(.62,.72,.92),diffuseColor.rgb,smoothstep(.0,1.25,vAt.y+n*.5));"}),Pf*s),a=Xn(31);n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1;const r=Array.from({length:Pf*s},(o,l)=>{const c=a()**1.3*8;return{lane:l%s,back:c,side:(a()*2-1)*.8,size:.26+a()*a()*.8+(c>1.6&&c<5?.34:0),spin:2+a()*5,hop:a()*6.28}});return{mesh:n,list:r}}class Ry{constructor(t,e){this.scene=t,this.fx=e,t.add(this.root)}root=new gn;now=null;marks=[];ring=null;truck=null;sea=null;snow=null;rise={value:0};feed=0;shake=0;warm(){this.truck??=Eb(),this.sea??=Ly(this.rise),this.snow??=Cy(3);for(const t of[this.truck,this.sea,this.snow.mesh])t.visible=!1,this.scene.add(t)}peek(t){for(const e of[this.truck,this.sea,this.snow?.mesh])e&&(e.visible=t,e.position.y=t?-30:0)}clear(){this.now=null,this.shake=0;for(const t of this.marks)t.removeFromParent(),t.geometry.dispose(),t.material.dispose();this.marks=[],this.ring&&(this.ring.removeFromParent(),this.ring.geometry.dispose(),this.ring.material.dispose(),this.ring=null);for(const t of[this.truck,this.sea,this.snow?.mesh])t&&(t.visible=!1)}step(t,e){if(!t){this.now&&this.clear();return}t!==this.now&&this.begin(t);const i=cu(t),n=t.from+t.to,a=t.t-t.warn-n/t.speed,r=Math.atan2(t.dx,t.dz),o=Math.min(1,t.t*4)*Math.max(0,Math.min(1,1-a*3));for(const c of this.marks)c.material.uniforms.uFront.value=i+t.from-(t.t<t.warn?9:0),c.material.uniforms.uOn.value=o,c.visible=o>0;this.ring&&(this.ring.visible=o>0,this.ring.material.opacity=o*(.4+.25*Math.sin(t.t*9))),this.shake=t.t<t.warn?.1+.22*t.t/t.warn:a<0?.42:0;const l=(c,h)=>[t.x+t.dx*c+t.dz*h,t.z+t.dz*c-t.dx*h];if(this.feed+=e,t.kind==="truck"&&this.truck){const c=-t.from+(t.t-t.warn)*t.speed-2.9,[h,f]=l(c,Math.sin(t.t*3.1)*.12);for(this.truck.visible=!t.done,this.truck.position.set(h,Math.abs(Math.sin(t.t*17))*.07,f),this.truck.rotation.set(Math.sin(t.t*11)*.015,r+Math.sin(t.t*3.1+1.2)*.03,Math.sin(t.t*7)*.02);this.feed>.03;)if(this.feed-=.03,t.done){if(a<7){const[u,d]=l(t.to,0),x=Math.random()*6.28,v=Math.random()*1.7;this.fx.burn(u+Math.sin(x)*v,d+Math.cos(x)*v,1.4),Math.random()<.3&&this.fx.cloud(u,1.6,d,4866628,.42,.9,1.4,2,1.7)}}else{const[u,d]=l(c-2.6,(Math.random()-.5)*1.6);this.fx.cloud(u,.3,d,14271130,.42,.7,1.6,.9)}}if(t.kind==="wave"&&this.sea){this.sea.visible=t.t>t.warn-.4&&a<1.8,this.rise.value=a>0?Math.max(0,1-a/1.5):Math.max(0,Math.min(1,(t.t-t.warn+.4)/.9));const c=a>0?t.to+2.4*(1-Math.exp(-a*2)):i,[h,f]=l(c,0);for(this.sea.position.set(h,.01,f),this.sea.rotation.y=r,this.sea.scale.set(t.half*2+2.4,1,1);this.feed>.022;)if(this.feed-=.022,this.rise.value>.3&&a<.7){const u=(Math.random()*2-1)*t.half,[d,x]=l(c+.6,u);this.fx.spray(d,.4+Math.random()*2*this.rise.value,x,t.dx*5,t.dz*5)}}if(t.kind==="slide"&&this.snow){const{mesh:c,list:h}=this.snow,f=new jt,u=new Ye,d=new ci,x=new k,v=new k;c.visible=t.t>t.warn-.3&&a<2.6;const g=Math.max(0,a-.5)*.9;for(h.forEach((p,w)=>{const m=Math.min(i,t.to)-p.back,b=m/Math.max(.5,p.size)*.8,[A,y]=l(m,t.lanes[p.lane]+p.side*t.half*(.72+.28*Math.min(1,p.back))),M=Math.max(0,1-Math.abs(p.back-2.6)/5)*(1-Math.abs(p.side)*.8)*.95,_=a>0?0:1;f.compose(x.set(A,p.size*.45+M+Math.abs(Math.sin(t.t*p.spin+p.hop))*.45*_-g,y),u.setFromEuler(d.set(b,r+p.hop,p.hop*2,"YXZ")),v.setScalar(p.size)),c.setMatrixAt(w,f)}),c.instanceMatrix.needsUpdate=!0;this.feed>.008;)if(this.feed-=.008,c.visible&&a<.5){const p=t.lanes[Math.floor(Math.random()*t.lanes.length)],[w,m]=l(i+1-Math.random()**1.6*8,p+(Math.random()*2-1)*t.half);this.fx.cloud(w,.2+Math.random()*1.6,m,Math.random()<.3?14082806:16317439,.75,1.3,2.2,.8,.9,t.dx*3,t.dz*3)}}}begin(t){this.clear(),this.warm(),this.now=t;const e=t.from+t.to,i=Math.atan2(t.dx,t.dz);for(const n of t.lanes){const a=Ay(t.half,e);a.position.set(t.x-t.dx*t.from+t.dz*n,.035,t.z-t.dz*t.from-t.dx*n),a.rotation.y=i,this.root.add(a),this.marks.push(a)}t.blast&&(this.ring=new pe(new Va(t.blast-.16,t.blast,64).rotateX(-Math.PI/2),new hs({color:new Wt(1.1,.14,.04),transparent:!0,depthWrite:!1})),this.ring.position.set(t.x+t.dx*t.to,.04,t.z+t.dz*t.to),this.ring.renderOrder=2,this.root.add(this.ring))}}const Yt=s=>document.getElementById(s),Da=(s,t)=>{s.textContent!==t&&(s.textContent=t)},kf=(s,t)=>{s.className!==t&&(s.className=t)},Ui=(s,t)=>{s.hidden!==t&&(s.hidden=t)},Dy=["Nobody made the bus","You made the bus","Two made the bus","Three made the bus","Four made the bus","All five made the bus"],Fn=1/60,zf=16,Uf={keep:1.1,wait:8},Co=5223167,_c=16743110,Ro=["one","two"],Ff=30,qa=new URLSearchParams(location.search),Vo=qa.has("booth"),Ua=qa.has("today"),Na=Vo||Ua;qa.has("board")?aw(Yt("board")):Ny();function Xo(s){if(s)return Oo();const t=sp(),e=qa.get("stop"),i=qa.get("lead");return{place:Ji.includes(e)?e:Ji[t%Ji.length],lead:Gi.includes(i)?i:Gi[t%Gi.length]}}const kp=s=>new Promise(t=>setTimeout(t,s));async function Ih(s){for(let t=1;;t++)try{return await Nw(s)}catch{await kp(Math.min(8,t)*1e3)}}async function Ny(){const s=Xo(Ua).place;await Promise.all([Ih("core"),Ih(s)]),await Iy(s)}async function Iy(s){const t=new _y(Yt("view"),s),e=new Pb(t.scene,t.flashes),i=new Ry(t.scene,e),n=new uy,a=sa(),r=[Co,_c].map(S=>new pe(new Va(.55,.62,40).rotateX(-Math.PI/2),new hs({color:S,transparent:!0,opacity:.85,depthWrite:!1}))),o=new Oi(new Va(.4,.45,32).rotateX(-Math.PI/2),new hs({transparent:!0,opacity:.5,depthWrite:!1}),le.teamMax);o.frustumCulled=!1;const l=[new Wt(Co),new Wt(_c)];for(let S=0;S<le.teamMax;S++)o.setColorAt(S,l[0]);const c=_b(),h=c.root,f=[-1,1].map(S=>{const O=new pe(new tn(9.6,1.5).rotateX(-Math.PI/2),new hs({color:3843839,transparent:!0,opacity:.3,depthWrite:!1}));return O.userData.s=S,O}),u=Ab(),d=Tb(),x=new Oi(Lb(),a,160),v=Cb(16);x.frustumCulled=!1;const g=new Oi(new tn(2,2).rotateX(-Math.PI/2),vu(.42),90);g.frustumCulled=!1,g.renderOrder=1;for(const S of[...r,o])S.renderOrder=2;const p=new fh(3843839,0,8,1.2),w=new fh(16773328,0,12,1.2);t.scene.add(...r,o,h,...f,u,d,x,v,g,p,w);let m=new Fd(9),b=!0,A="",y=null,M=0,_=0,R=0,L=0,N=0,U=0,P=0;const B=new Map,W=new Map,J=new Map,X=new Map,Q=new Map,Z=new Map,at=new Map,_t=new Map;let At=[];const ee=new Map,it=new Set;let mt=!1,wt=null,kt=0,ct=null,Vt=0,ke=!1,zt=0,de={duo:!1,asked:!1,who:[]};const xe=()=>{const S=m.seats.filter(O=>O!==null);return S.length?S:[m.leader]};function ie(){const S=xe(),O=I=>S.reduce((Y,yt)=>Y+yt[I],0)/S.length;return S.length>1?{x:O("x"),z:O("z"),vx:O("vx"),vz:O("vz")}:S[0]}let Be=!1;const ve=()=>Xo(mt),yi=new Map,Te={meadow:["heap"],shore:["hull"],snow:["snowball","skier"]},Ni=(S,O)=>{const I=new pc(S,S==="person"?"fists":"pistol",O);return I.root.position.set(O*3,0,3),t.scene.add(I.root),I};function He(S){let O=yi.get(S);return O||(O=Ih(S).then(()=>{if(t.scenery.stock(lf[S]),ut){for(const I of Te[S])Ni(I,0).root.visible=!1;t.study()}}),yi.set(S,O)),O}const Ce=new Vb({dress:S=>t.dress(S),wait:()=>t.wait()},t.renderer.getContext(),qa.get("quality"),()=>{dt.picture(),ut&&Ce.full&&G()}),gi=[];let Si=!1;async function G(){if(Si)return;Si=!0;const S=m.place;for(const O of["core",S,...Ji.filter(I=>I!==S)]){O!=="core"&&await He(O);for(let I=1;I<6;I++)try{await Pw(O,Y=>new Promise(yt=>gi.push(()=>{Y.put(Jt=>t.renderer.initTexture(Jt)),yt()})),Lp&&Ce.want!=="high"?512:void 0);break}catch{await kp(I*4e3)}}}const _i=3.6,Ae=()=>5.8+(m.ride?.v??0)/9,_e=()=>m.ride?Math.max(1,Math.min(1.45,(Ae()+_i)/t.across)):1,xt=()=>Math.min(Ae(),t.across*_e()-_i);function ze(S,O){for(const Y of[...B.values(),...W.values(),...At.map(yt=>yt.body)])Y.dispose();for(const Y of[B,W,J,X,Q,Z,at,_t,it,ee])Y.clear();At=[],b=O;const I=kr[S.place];wt=O||S.seed!==null?null:tw(S.place),m=new Fd(S.seed??Math.floor(Math.random()*1e9),{...S,camp:wt?{n:wt.n,lead:wt.lead??S.squad[0]}:null}),t.go(S.place),t.ready([...new Set([...lf[S.place],...I.crowd.map(Y=>Y.kind),...I.base,I.boss].filter(Y=>Y!=="walker"&&Y!=="crawler"&&Y!=="turned"))]),n.place(S.place),O||n.fresh(),e.clear(),i.clear(),ct=null,fe=null,Be=!1,Yt("pass").hidden=!0,M=0,R=0,L=0,N=0,nn=0,Xt=0,zt=0,de={duo:m.duo,asked:!1,who:m.seats.map(Y=>Y?.id??null)},t.flat=0,t.hurt=0,t.shake=0,t.wide=_e(),t.eye.set(m.ride?m.bus.x+m.bus.dir*xt():m.leader.x,.9,m.leader.z);for(const Y of aa)Y.classList.remove("on");Yt("intro").hidden=!O,Dt.close(),Ft.hide(),Yt("hud").hidden=O,Yt("note").className="",Yt("chain").className="",z.hidden=!0,Ot(),nr()}function Ot(){wt&&(z.textContent=tt("{name} fell here",{name:wt.name}),j.innerHTML=Ga({name:wt.name},wt.lead?tt("was {name}",{name:me[wt.lead].name}):""))}function Ht(){Mt(),mt=Ua,rt.clear();const{place:S,lead:O}=ve();ze(_r(S,O),!0),C()}function C(){const{place:S,lead:O}=ve(),I=Oo();Yt("daily").hidden=Ua||Vo,Yt("daily").innerHTML=`${Ws(I.place)}<span><b>${tt("Today's road")}</b>${tt("The same for everyone, until midnight")}</span><kbd>T</kbd>`,Yt("who").innerHTML=`<img alt="" src="${br(O)}"><span>${Li(S).place}<b>${tt("You are {name}, {gun}",{name:me[O].name,gun:gh(O).toLowerCase()})}</b></span>`,Yt("top3").innerHTML=E().slice(0,3).map(Y=>`<li>${Ga(Y)}</li>`).join("")}const E=()=>(Na?null:nt.world)??Za();function K(){return b||!y?null:M||m.over!=="no"||m.score<=y.score?y.road.length?y:null:{...y,score:m.score,at:Date.now(),road:[...y.road,{place:m.place,score:m.score-m.before,out:!1}],...Vt>=Ff||m.guest?{duo:!0}:{}}}let ot="";function st(){const S=K(),O=S&&`${S.id} ${S.score}`;!S||ft===S.id||ot===O||(ot=O,Bd(S),Na||nt.going(S))}setInterval(st,5e3),document.addEventListener("visibilitychange",()=>{document.hidden&&st()}),addEventListener("pagehide",st);let ft="";function Mt(){const S=K();!S||ft===S.id||(ft=S.id,S!==y&&Bd(S),!Na&&(nt.track("trip_ended",{stops:y.road.length,finished:S.road[S.road.length-1].out&&S.road.length===Es,score:S.score,lead:S.lead,two:!!S.duo,today:!!S.day}),nt.post(S),nt.sync()))}function q(S=!1){Mt();const{place:O,lead:I}=ve();mt||iw(),A=nt.name||Gd(nt.world??[]),kt=E()[0]?.score??0,y={id:`${Date.now()}`,name:A,score:0,saved:0,t:0,at:Date.now(),road:[],lead:I,streak:0,...mt?{day:Oo().day}:{}};const Y=_r(O,I,null,mt?Oo().seed:null);S?rt.pair():rt.clear(),Vt=0,ke=S,ze({...S?zd(Y):Y,booth:Vo},!1),Be=S,S&&V.forEach((yt,Jt)=>{yt.innerHTML=`<b>${me[m.team[Jt].cls].name}</b>${Dh[Jt]}`}),qe(mt?tt("Today's road, {place}",Li(O)):Li(O).place,tt(mt?"The same for everyone, until midnight":S&&matchMedia("(hover:none)").matches?"A finger each":"They shoot on their own"),2.4)}function et(){const S=tc(m.place),O=m.onward(S),I=O.squad.filter(Y=>!m.team.some(yt=>yt.cls===Y)).map(Y=>me[Y].name);m.swapped&&rt.turn(),rt.settle(6),ze(O,!1),qe(I.length?tt(I.length>1?"{names} take the empty places":"{names} takes the empty place",{names:er(I)}):tt(m.stop===Es-1?"Last stop: {the}":"On the way to {the}",Li(S)),tt("Steer the bus"),2.6),n.horn()}let ut=!1,Lt=0;function D(S,O=ve().place){Lt||(Yt("veil").className="on",Lt=window.setTimeout(async()=>{await He(O),S(),Lt=0,requestAnimationFrame(()=>requestAnimationFrame(()=>{Yt("veil").className=""}))},230))}const $=()=>m.over==="out"&&m.stop>=Es-1,lt=()=>m.over==="out"&&!Vo&&!$(),ht=()=>!b&&$()&&!Na,bt=()=>q(!!y?.duo),rt=new kb(t.canvas,document.querySelector(".stick"),()=>{if(ut)if(n.wake(),ct)!ct.held&&performance.now()/1e3-ct.at>.35&&Ns();else if(b){if(Lt)return;Dw(ve().place)?q():D(q)}else M&&!ht()&&_-M>1.3&&(lt()?D(et,tc(m.place)):D(bt))}),Gt=()=>{!ut||!b||Yt("daily").hidden||Lt||(n.wake(),mt=!0,D(q))};Yt("daily").addEventListener("click",Gt),addEventListener("keydown",S=>{S.code==="KeyM"&&(n.toggle(),dt.levels()),S.code==="KeyT"&&Gt()});const nt=new m2(()=>{b?ut&&C():M&&fe?.(),dt.fresh(),Qt()});function Qt(){if(!nt.returned||!ut||!b||dt.open)return;nt.returned=!1;const S=Za()[0];nt.claims&&S&&nt.post(S),dt.show("badges")}const Dt=new gb(Yt("end"),{account:nt,face:br,tick:()=>n.tick(),nudge:()=>rt.nudge(),again:()=>{n.wake(),D(bt)}});Yt("end").addEventListener("click",S=>{!Dt.open&&S.target.closest("[data-do=join]")&&nt.join("new_badge")});const dt=new qb(Yt("menu"),{sound:n,account:nt,event:Na,ready:()=>ut&&!Lt,playing:()=>!b,face:br,picture:{get want(){return Ce.want},get level(){return Ce.level},choose:S=>Ce.choose(S)},opened(){rt.rest(),n.freeze(!0),document.body.classList.add("paused")},closed(S){rt.rest(),n.freeze(!1),document.body.classList.remove("paused"),Ft.wait(S),ct&&(ct.at+=S,ct.from+=S);const O=m.peril,I=O&&!O.done?O.warn+(O.from+O.to)/O.speed-O.t:0;O&&!b&&I>1&&n.peril(O.kind,I)},leave(){D(()=>{Ht(),dt.close()},Xo(Ua).place)},pair(){D(()=>{q(!0),dt.close()})},spoke(){if(b&&C(),Ot(),Ft.again(),ct){const S=Yt("pass").lastElementChild;tr(),Yt("pass").lastElementChild.replaceWith(S)}fe?.(),nn=Pi=0,Yt("note").className="",We(0)}});Yt("pause").addEventListener("click",()=>dt.show()),Yt("pair").addEventListener("click",()=>{!ut||!b||Lt||(n.wake(),D(()=>q(!0)))}),addEventListener("resize",()=>t.resize());const Ft=new db(Yt("cards"),S=>{const O=m.pick(S);O&&Ki(P0(O).name,1.2)});function Ke(){Ft.step();const S=rt.nudge();S==="take"?Ft.take(Ft.choice):S&&Ft.mark(Ft.choice+S)}function Ii(){rt.read(0);const S=performance.now()/1e3;ct={at:S,from:S,held:rt.busy},tr(),Yt("pass").hidden=!1,Yt("note").className="",nn=0,n.pass()}function tr(){const{cls:S}=m.leader;Yt("pass").innerHTML=`<img alt="" src="${ou(S)}"><p><small>${m.team.length>1?tt("{n} of you left",{n:m.team.length}):tt("The last one left")}</small><b>${tt("You are {name} now",{name:me[S].name})}</b><span>${tt("Pass it on, or keep driving")}</span></p><i></i>`}function Ns(){ct=null,Yt("pass").hidden=!0,e.ring(m.leader.x,m.leader.z,Co,3)}function bl(){const S=performance.now()/1e3-ct.from,O=rt.busy;if(ct.held&&!O)ct.held=!1,ct.at=performance.now()/1e3;else if(!ct.held&&O&&performance.now()/1e3-ct.at>.35){Ns();return}const I=ct.held?Uf.keep:Uf.wait;Yt("pass").lastElementChild.style.transform=`scaleX(${Math.max(0,1-S/I)})`,S>I&&Ns()}let nn=0;function Ki(S,O=1.7,I=!1){if(b)return;const Y=Yt("note");Y.textContent=S,Y.className=I?"on bad":"on",nn=O}function qe(S,O,I=2,Y=!1){if(Ki(O,I,Y),b)return;const yt=document.createElement("small");yt.textContent=S,Yt("note").prepend(yt)}function Is(S,O,I="",Y=2.4){if(b)return;I?qe(I,"",Y):Ki("",Y);const yt=document.createElement("b");yt.className=Ro[S],yt.textContent=O,Yt("note").append(yt)}const er=S=>S.length>1?tt("{a} and {b}",{a:S.slice(0,-1).join(", "),b:S[S.length-1]}):S[0]??"",aa=Array.from({length:8},()=>{const S=document.createElement("div");return S.className="pop",Yt("marks").append(S),S});let ra=0;function oa(S,O,I,Y){if(b)return;const yt=aa[ra++%aa.length],Jt=t.toScreen(O,I,Y);yt.textContent=`+${ai(S)}`,yt.style.left=`${Jt.x}px`,yt.style.top=`${Jt.y}px`,yt.classList.remove("on"),yt.offsetWidth,yt.classList.add("on")}const ds=(S,O,I=2.2)=>{it.has(S)||(it.add(S),Ki(tt(O),I))},Ps=Yt("squad"),yl=Array.from({length:le.teamMax},()=>{const S=document.createElement("div");return S.innerHTML="<span></span>"+"<i></i>".repeat(5),Ps.append(S),S}),ir=[];function nr(){const S=m.inside.length+m.ahead.length;Da(Yt("inside"),S?tt("{n} more on the bus",{n:S}):""),yl.forEach((O,I)=>{const Y=m.team[I],yt=Y?m.duo?m.seats.indexOf(Y):I?-1:0:-1,Jt=Y?`slot${[""," lead"," two"][yt+1]}${Y.state==="aboard"?" aboard":""}${!m.climb&&Y.safe>.85&&Y.hp<m.life?" hit":""}`:"slot none",te=`${Jt} ${Y?.cls} ${Y?.hp} ${m.life}`;ir[I]!==te&&(ir[I]=te,O.style.setProperty("--n",`${m.life}`),O.className=Jt,O.querySelector("span").textContent=Y?me[Y.cls].name:" ",O.querySelectorAll("i").forEach((ye,Le)=>{ye.className=Y&&Le<Y.hp?"":"off",ye.hidden=Le>=m.life}))})}const Yn=(S,O="")=>{const I=document.createElement("div");return I.className="mark "+O,I.innerHTML=S,I.hidden=!0,Yt("marks").append(I),I},la='<svg viewBox="0 0 30 30"><path d="M29 15 2 25l6-10L2 5Z" fill="#4fb2ff" stroke="#f2f5f7" stroke-width="2"/></svg><span></span>',Hr=Yn(la),ca=Yn(la),T=Yn(la.replace("#4fb2ff","#ff8a1f"),"crate"),z=Yn("","camp"),j=Yn("","tag"),H=Yn(la.replace("#4fb2ff","#e2452f"),"who"),V=Ro.map(S=>Yn("",`hint ${S}`));function gt(S,O,I,Y){const yt=t.toScreen(O,1,I),Jt=innerWidth,te=innerHeight,ye=54,Le=te-120,xi=yt.x<ye||yt.x>Jt-ye||yt.y<80||yt.y>Le;if(Ui(S,!xi||b||!!M),S.hidden)return;const Ei=Jt/2,sn=te/2,In=yt.x-Ei,ki=yt.y-sn,fs=Math.min((Jt/2-ye)/Math.max(1,Math.abs(In)),(ki<0?sn-80:Le-sn)/Math.max(1,Math.abs(ki))),zi=Ei+In*fs,Fe=sn+ki*fs;S.querySelector("svg").style.transform=`rotate(${Math.atan2(ki,In)}rad)`,Da(S.querySelector("span"),Y),S.style.flexDirection=zi>Ei?"row-reverse":"row",S.style.transform=`translate(${zi}px,${Fe}px) translate(${zi>Ei?"-100%":"0"},-50%)`}const St=new k;let vt=!1,Et=null;function It(S){const O=B.get(S.id),I=m.team.find(Y=>Y.id===S.id)??m.leader;vt=!vt,O?O.muzzle(St,vt):St.set(I.x,1.3,I.z)}const Ct=(S,O)=>Math.max(-.8,Math.min(.8,((S-t.eye.x)*t.right.x+(O-t.eye.z)*t.right.z)/11));function ae(S){const O=b;switch(S.type){case"spawn":{const I=m.zeds.find(te=>te.id===S.id),Y=Gi.filter(te=>te!==wt?.lead),yt=I?.cls??J.get(I?.from??0)??Y[S.id%Y.length],Jt=new pc(S.kind,yt,S.id);I&&Jt.root.position.set(I.x,0,I.z),W.set(S.id,Jt),t.scene.add(Jt.root),S.kind==="turned"&&X.set(S.id,1),I?.named&&wt&&Jt.wear(wt.name),!O&&(S.kind==="stilt"||S.kind==="climber"||Ie(S.kind))&&I&&(n.groan(S.kind,Ct(I.x,I.z),1.3),Ie(S.kind)&&(n.boss(),t.shake=Math.max(t.shake,.5)));break}case"shot":It(S),S.cls==="crossbow"?e.bolt(St,S.tx,S.tz):S.cls==="needles"?e.bolt(St,S.tx,S.tz,.5):e.shot(St,S.tx,S.tz,S.cls==="shotgun"||S.cls==="rifle"?1.35:S.cls==="smg"?.75:1),Q.set(S.id,1),O||n.shot(S.cls,Ct(S.x,S.z)),S.cls==="shotgun"&&(t.shake=Math.max(t.shake,.2));break;case"lob":It(S),e.lob(St,S.tx,S.tz,S.dur),Q.set(S.id,1),O||n.shot("launcher",Ct(St.x,St.z));break;case"blast":e.blast(S.x,S.z,S.r),t.shake=Math.max(t.shake,.45),O||n.blast(Ct(S.x,S.z));break;case"flame":It(S),_t.set(S.id,{range:S.range,t:.24}),Q.set(S.id,.25),O||n.shot("flamer",Ct(St.x,St.z));break;case"arc":It(S),e.arc(St,S.pts),Q.set(S.id,.8),O||n.shot("coil",Ct(St.x,St.z));break;case"punch":{const I=m.team.find(Y=>Y.id===S.id);Q.set(S.id,1),I&&(e.punch(I.x,I.z,I.face,S.hits>0),O||(S.hits?n.thud(Ct(I.x,I.z)):n.shot("fists",Ct(I.x,I.z)))),S.hits&&(L=Math.max(L,.018));break}case"sewn":{const I=m.zeds.find(Y=>Y.id===S.id);I&&e.nail(I.x,I.z,Me[I.kind].r+.3),L=Math.max(L,.016),O||n.sewn(Ct(S.x,S.z));break}case"charge":{const I=m.zeds.find(Y=>Y.id===S.id);I&&!O&&(n.charge(I.kind,Ct(I.x,I.z)),ds("charge","It charges. Step aside",1.6)),t.shake=Math.max(t.shake,.35);break}case"bank":O||(n.bank(S.n,S.broken),Zn(S.n,S.mult,S.gain,S.broken));break;case"supply":O||n.crate(Ct(S.x,S.z)),ds("supply","Supplies coming down",2);break;case"opened":{for(const I of xe())e.ring(I.x,I.z,16753215,3.2),e.spark(I.x,.9,I.z,16761466,16);O?m.pick(1):(n.opened(),n.level(),rt.rest(),Ft.show(m.offer,m.taken,!0));break}case"saved":{const I=m.team.find(Y=>Y.id===S.id);I&&(e.ring(I.x,I.z,16777215,2.6),qe(me[I.cls].name,tt("Not today"),1.6)),N=Math.max(N,.4),O||n.heal();break}case"hit":{const I=W.get(S.id);if(I&&(I.flash.value=S.power<.35?.2:.55),S.power<.35)break;e.blood(S.x,S.z,S.dx,S.dz,2+Math.floor(S.power)),O||n.hit(Ct(S.x,S.z));break}case"kill":{const I=W.get(S.id),Y=Ie(S.kind),yt=Y||S.kind==="stilt"||S.kind==="climber";I&&(W.delete(S.id),S.kind==="bloat"?I.dispose():S.kind==="snowball"?(I.dispose(),e.crumble(S.x,S.z)):At.push({body:I,t:0,side:Math.random()<.5?-1:1,vx:S.dx*2.6,vz:S.dz*2.6})),e.blood(S.x,S.z,S.dx,S.dz,yt?26:9),e.stain(S.x+S.dx*.6,S.z+S.dz*.6,yt?1.5:.55),Y&&!O&&Ki(tt("{place} is quieter now",Li(m.place)),1.8),yt?(L=Y?.14:.09,t.shake=Math.max(t.shake,.8)):L=Math.max(L,.022),O||n.kill(S.kind,Ct(S.x,S.z));break}case"boom":e.boom(S.x,S.z),t.shake=1,L=.06,O||n.boom(Ct(S.x,S.z));break;case"peril":{const I=S.peril;if(O)break;n.peril(I.kind,I.warn+(I.from+I.to)/I.speed),qe(tt(I.kind==="truck"?"A truck with no driver":I.kind==="wave"?"The sea is coming in":"The mountain is coming down"),tt("Get off the red"),I.warn+.6,!0);break}case"crash":e.crash(S.x,S.z,S.r),t.shake=1.25,L=.09,O||n.boom(Ct(S.x,S.z));break;case"swept":m.place==="shore"?e.splash(S.x,S.z,3):m.place==="snow"&&e.crumb(S.x,S.z);break;case"shove":{const I=m.team.find(Y=>Y.id===S.id);I&&(e.ring(I.x,I.z,16777215,S.r),t.shake=Math.max(t.shake,.2));break}case"wake":{const I=m.zeds.find(Y=>Y.id===S.id);I&&wt&&!O&&(qe(wt.name,tt("{name} is still out here",{name:me[I.cls??"pistol"].name}),2.2,!0),n.groan("turned",Ct(I.x,I.z),1.6));break}case"rest":oa(S.gain,S.x,2.2,S.z),e.ring(S.x,S.z,10476799,4),e.spark(S.x,1,S.z,12576511,26),N=Math.max(N,.5),O||(qe(`+${ai(S.gain)}`,tt("{name} can rest now",{name:wt?.name??tt("Someone")}),2.6),n.rest());break;case"bump":e.spark(S.x,.8,S.z,16765040,22);for(let I=0;I<6;I++)e.dust(S.x,S.z);t.shake=Math.max(t.shake,.7),O||n.bump();break;case"arrive":for(const I of m.team)for(let Y=0;Y<3;Y++)e.dust(I.x,I.z);O||(qe(Li(m.place).place,l2(m.place),2.6),n.arrive());break;case"swing":Z.set(S.id,1e-4);break;case"bite":e.blood(S.x,S.z,Math.random()-.5,Math.random()-.5,6),B.get(S.id).flash.value=.8,S.leader&&(t.hurt=1,t.shake=Math.max(t.shake,.7),L=.07),O||n.bite(S.leader);break;case"down":if(e.stain(S.x,S.z,.9),N=Math.max(N,S.leader?.9:.35),S.leader&&S.left&&!O&&(Xt=_+.55),O||n.down(!S.left),S.left){const I=me[J.get(S.id)??"pistol"].name,Y=c2(m.leader.cls);S.alone?Ki(tt("Too late for {name}",{name:I}),1.8,!0):qe(tt("{name} is down",{name:I}),Y[0],2.2,!0)}break;case"turn":{const I=B.get(S.person);I&&(I.dispose(),B.delete(S.person)),ds("turn","The bitten get back up",2);break}case"lost":ds("lost","Blue smoke: someone is alive",2.4);break;case"rescue":{const I=[...m.team,...m.going].find(Y=>Y.id===S.id);I&&(e.ring(I.x,I.z,5223167,2.2),e.spark(I.x,1,I.z,9425151,14),oa(S.gain,I.x,2.2,I.z)),!O&&!ke&&!S.ahead&&(ke=!0,zt=_+2.5),qe(`${me[S.cls].name}, ${gh(S.cls).toLowerCase()}`,S.ahead?tt("You are full. See you on the bus"):Rd(S.cls)[S.id%Rd(S.cls).length],2.4),O||n.rescue(S.n);break}case"aboard":{const I=m.team.find(yt=>yt.id===S.id),Y=m.bus;if(I){e.ring(I.x,I.z,5223167,1.4);for(let yt=0;yt<3;yt++)e.dust(I.x,I.z)}oa(S.gain,I?.x??Y.x,I?2.4:3.6,I?.z??Y.z),O||(n.rescue(S.n),n.item());break}case"item":{const I=xe().sort((Y,yt)=>Math.hypot(Y.x-S.x,Y.z-S.z)-Math.hypot(yt.x-S.x,yt.z-S.z))[0];e.spark(I.x,.8,I.z,S.kind==="med"?16777215:5227519,S.kind==="med"?12:3),O||(S.kind==="med"?n.heal():n.item()),S.kind==="med"&&Ki(tt("Everyone patched up"),1.2);break}case"level":{for(const I of xe())e.ring(I.x,I.z,10476799,3.2);O?m.pick(S.level%3):(n.level(),rt.rest(),Ft.show(m.offer,m.taken));break}case"perk":for(const I of m.team)e.ring(I.x,I.z,10476799,1.6),e.spark(I.x,1,I.z,10476799,6);O||n.pick();break;case"heal":{const I=m.team.find(Y=>Y.id===S.id);I&&e.spark(I.x,1.4,I.z,16777215,6),O||n.heal();break}case"bus":O||(S.state==="waiting"?n.stopped():n.horn()),S.state!=="leaving"?Ki(tt(S.state==="coming"?m.missed?"Another bus is coming":"The bus is coming":"Get to the bus"),2.4):m.last?Ki(tt("That was the last one"),2.4,!0):qe(tt("You missed the bus"),tt(m.missed>1?"Another is coming. Points are cut in half again":"Another is coming. Points are worth half now"),3,!0);break;case"end":we(S.out);break}}function Nt(){const S=m.seats.map(I=>I?.id??null),O=de;de={duo:m.duo,asked:m.pendingSecond,who:S},O.duo&&!m.duo&&rt.free(m.swapped?0:1),!(b||m.climb||m.over!=="no")&&(m.pendingSecond&&!O.asked&&Is(1,tt("Player two joins with the next rescue")),m.duo&&(zt=0,m.seats.forEach((I,Y)=>{if(O.duo?O.who[Y]===S[Y]:Y===0)return;const yt=O.duo&&O.who[Y]?J.get(O.who[Y]):void 0,Jt=yt?tt("{name} is down",{name:me[yt].name}):"",te=tt(Ro[Y]);if(!I){Is(Y,tt("Player {n} is back with the next rescue",{n:te}),Jt,3);return}Is(Y,tt("Player {n} is {name}",{n:te,name:me[I.cls].name}),Jt||(m.ride?tt("You both steer the bus"):"")),!m.ride&&(e.ring(I.x,I.z,Y?_c:Co,3),Jt?n.pass():n.pick())})))}let Xt=0;const Ue=()=>{const S=[];for(let O=m.place,I=m.stop+1;I<Es;I++)S.push(O=tc(O));return S};let fe=null;function we(S){if(M=_,Xt=0,b||!y)return;const O=S?m.team.length:0,I=m.score-m.before,Y=S?[...m.inside,...m.ahead]:m.inside,yt=m.tally;y.road.push({place:m.place,score:I,out:S}),y.score=m.score,y.t+=Math.floor(m.t),y.at=Date.now(),y.streak=Math.max(y.streak,m.best),y.saved=S?m.fresh:0;const Jt=$();(Vt>=Ff||m.guest)&&(y.duo=!0);const{rank:te,record:ye}=J2(y,m.kills);mt||ew(m.place,S?m.rested===!1?wt:null:{name:A,n:Math.max(1,m.rescued),lead:m.leader.cls}),S&&n.win();const Le=O+Y.length===Gi.length,xi=Na?[]:F0({trips:y.road.length===1?1:0,stops:S?1:0,ends:Jt?1:0,bus:y.saved,kills:m.kills,rest:m.rested?1:0,late:S&&m.missed?1:0,full:O===le.teamMax?1:0,all:S&&Le?1:0,duo:Jt&&y.duo?1:0,streak:m.best,best:y.score,days:S&&y.day?[y.day]:[],leads:y.road.length===1?[y.lead]:[],name:y.name});(Jt||!S)&&Mt();const Ei=()=>{const Fe=E(),ui=Fe.some(Ne=>Ne.id===y.id);return{rows:Fe,me:ui?y.id:nt.me,rank:ui?Fe.findIndex(Ne=>Ne.id===y.id)+1:nt.world?nt.rank(Fe,y.score):te}};if(ht()){const Fe=[...m.team.map(Ne=>Ne.cls),...Y],ui={run:y,crew:Fe,rows:Ei,earned:xi};fe=()=>Dt.again(),setTimeout(()=>{M&&!b&&(rt.rest(),Dt.show(ui),Yt("hud").hidden=!0)},1100);return}const sn=Yt("end"),In=lt(),ki=ve(),fs=Fe=>`<img alt="${me[Fe].name}" src="${br(Fe)}">`,zi=(Fe,ui)=>Fe?`<li><b>${ai(Fe)}</b><span>${ui}</span></li>`:"";fe=()=>{sn.innerHTML=`<h2>${tt(Jt?"End of the line":Le?"All eleven made the bus":Dy[O])}</h2>${O+Y.length?`<div class="crew">${m.team.map(Fe=>fs(Fe.cls)).join("")}${Y.length?`<div><span>${tt(S?"Inside":"Safe on the bus")}</span>${Y.map(fs).join("")}</div>`:""}</div>`:""}
      <div class="big">${ai(y.score)}</div>${(Fe=>Ga(y,Fe?tt("Number {n} on the board",{n:ai(Fe)}):tt("Not on the board")))(Ei().rank)}
      ${ap(y.road,In?Ue():[])}
      ${ru(xi)}${xi.length&&nt.open&&!nt.known?`<button data-do="join">${tt("Sign in to keep your badges")}</button>`:""}
      ${ye?`<p class="record">${tt("Best ever at {the}",Li(m.place))}</p>`:""}
      <ul class="sum">${zi(yt.bus,tt("{n} got on the bus",{n:O+m.ahead.length}))}${zi(yt.full,tt("nobody missing"))}${zi(yt.dead,tt(m.best>=5?"{n} put down, {best} in a row":"{n} put down",{n:m.kills,best:m.best}))}${zi(yt.rest,tt("{name} at rest",{name:wt?.name??tt("Someone")}))}${zi(yt.found,tt("{n} found",{n:m.rescued}))}${zi(yt.road+Math.floor(m.t),tt("cans, crates and time"))}</ul>
      ${S||mt?"":`<p class="camp">${tt("{name} gets back up. The next player at {the} meets them, wearing your name.",{name:me[m.leader.cls].name,...Li(m.place)})}</p>`}
      <p class="again">${In?tt("Move to ride on"):mt?tt("Move to try it again"):tt("Move to play: {place}, as {name}",{...Li(ki.place),name:er((y.duo?zd(_r(ki.place,ki.lead)).squad:[ki.lead]).map(Fe=>me[Fe].name))})}<i style="animation-duration:${zf}s;animation-delay:${M-_}s"></i></p>`},fe(),setTimeout(()=>{M&&!b&&(sn.hidden=!1,Yt("hud").hidden=!0)},S?700:1100)}const Ze=(S,O)=>m.place==="shore"?-Math.max(0,Math.min(.55,xn(S,O)*.3)):0;function Rt(S,O,I,Y,yt,Jt,te,ye=!1){if(S.landed){for(const xi of S.landed)ni(xi.x,xi.z,xi.face,0,te);return}let Le=at.get(O);Le||(Le={x:I,z:Y,side:1},at.set(O,Le)),!(m.place==="meadow"||Math.hypot(I-Le.x,Y-Le.z)<Jt)&&(Le.x=I,Le.z=Y,Le.side=-Le.side,ni(I,Y,yt,ye?1.5:Le.side,te),ye&&ni(I,Y,yt,-1.5,te))}function ni(S,O,I,Y,yt){if(m.place!=="meadow"){if(m.place==="shore"&&xn(S,O)>.15){e.splash(S,O,yt>1.5?3:1),!b&&Math.random()<.3&&n.splash(Ct(S,O));return}Math.abs(O-Math.round(O/80)*80)<(m.place==="snow"?3.4:4.6)||e.print(S,O,I,Y,yt)}}let oe=0,Nn=0;function si(S){t.aim();const O=new jt,I=new Ye,Y=new k(1.5,1.5,1.5),yt=new k(1,1,1),Jt=new k,te=new k(0,1,0);for(const F of[...m.team,...m.going,...m.lost,...m.fallen]){let Pt=B.get(F.id);const Re=m.ride&&F.state==="team"?c.top+h.position.y:0;Pt||(Pt=new pc("person",F.cls,0),B.set(F.id,Pt),J.set(F.id,F.cls),t.scene.add(Pt.root),Pt.root.rotation.y=F.face),Pt.root.position.set(F.x,Re||Ze(F.x,F.z),F.z),Pt.root.visible=F.state!=="aboard"&&!!t.sees(F.x,F.z,Pt.tall,Pt.wide,Math.max(0,Re)),Pt.root.rotation.y+=un(F.face-Pt.root.rotation.y)*(1-Math.exp(-S*20));const da=Math.max(0,(Q.get(F.id)??0)-S*9);Q.set(F.id,da),Pt.flash.value=Math.max(0,Pt.flash.value-S*6),Pt.twin=F.cls==="pistol"&&!!m.taken.both,Pt.pose(S,{speed:F.state==="team"&&!m.ride?Math.hypot(F.vx,F.vz):0,aim:F.state==="team"?Math.min(1,F.aim*5):0,kick:da,cower:F.state==="lost"?1:0,fall:F.state==="down"?Math.min(1,F.t*2.4):0});const ar=_t.get(F.id);ar&&(ar.t-=S)>0&&F.state==="team"&&(Pt.muzzle(St),e.flame(St,Pt.root.rotation.y,ar.range,S)),!Re&&(F.state==="team"&&Rt(Pt,F.id,F.x,F.z,F.face,.62,1),F.state==="team"&&Math.hypot(F.vx,F.vz)>2&&xn(F.x,F.z)<0&&Math.random()<S*5&&e.dust(F.x,F.z))}const ye=new Set([...m.team,...m.going,...m.lost,...m.fallen].map(F=>F.id));for(const[F,Pt]of B)ye.has(F)||(Pt.dispose(),B.delete(F));for(const F of m.zeds){const Pt=W.get(F.id);if(!Pt)continue;Pt.root.position.set(F.x,Ze(F.x,F.z)*(Ie(F.kind)?.6:1),F.z),Pt.root.visible=!!t.sees(F.x,F.z,Pt.tall,Pt.wide),F.burn>0&&Math.random()<S*16&&e.burn(F.x,F.z,F.kind==="crawler"?.4:Ie(F.kind)?2.4:1.2),F.dash>0&&Math.random()<S*40&&e.dust(F.x,F.z),Pt.root.rotation.y=F.kind==="snowball"&&Math.hypot(F.vx,F.vz)>.4?Math.atan2(F.vx,F.vz):F.face,Pt.flash.value=Math.max(0,Pt.flash.value-S*7);const Re=F.named==="waits"?1:Math.max(0,(X.get(F.id)??0)-S*1.3);X.set(F.id,Re),Pt.pose(S,{speed:Math.hypot(F.vx,F.vz),swing:ha(F,S),fall:Re,stuck:F.sewn?Math.min(1,F.sewn*12):0}),F.kind==="skier"?Rt(Pt,F.id,F.x,F.z,F.face,.3,.8,!0):Rt(Pt,F.id,F.x,F.z,F.face,Ie(F.kind)?.7:.62,Ie(F.kind)?4:F.kind==="climber"||F.kind==="diver"?1.5:1)}const Le=m.zeds.filter(F=>F.sewn>0);e.sew(Le.map(F=>({x:F.x,y:Ze(F.x,F.z),z:F.z,r:Me[F.kind].r+.3,h:F.kind==="crawler"?.3:F.kind==="stilt"?1.7:1.05,face:F.face,age:F.sewn,left:F.pin})));for(const[F,Pt]of ee)Le.some(Re=>Re.id===F)||(ee.delete(F),e.snap(Pt.x,Pt.z,.6),b||n.snap(Ct(Pt.x,Pt.z)));for(const F of Le)ee.set(F.id,{x:F.x,z:F.z});for(const F of At){F.t+=S;const Pt=Math.exp(-F.t*5);F.body.root.position.x+=F.vx*S*Pt,F.body.root.position.z+=F.vz*S*Pt,F.body.root.visible=!!t.sees(F.body.root.position.x,F.body.root.position.z,F.body.tall,F.body.tall),F.body.flash.value=Math.max(0,F.body.flash.value-S*7),F.body.dead.value=Math.min(1,F.t*1.6),F.t<.8&&F.body.pose(S,{speed:0,fall:Math.min(1,F.t*2.2),side:F.side}),F.t>14&&(F.body.root.position.y=-(F.t-14)*.35)}for(;At.length>t.look.fallen||At[0]&&At[0].t>16;)At.shift().body.dispose();let xi=0,Ei=0;for(const F of m.items){const Pt=_*2.4+F.id;O.compose(Jt.set(F.x,.42+Math.sin(Pt)*.08,F.z),I.setFromAxisAngle(te,Pt),F.kind==="cell"?Y:yt),F.kind==="cell"?xi<160&&x.setMatrixAt(xi++,O):Ei<16&&v.setMatrixAt(Ei++,O)}x.count=xi,v.count=Ei,x.visible=xi>0,v.visible=Ei>0,x.instanceMatrix.needsUpdate=v.instanceMatrix.needsUpdate=!0;const sn=ie(),In=xe(),ki=m.team.filter(F=>!In.includes(F)),fs=m.team.length>0&&!m.ride&&!m.climb;r.forEach((F,Pt)=>{const Re=m.duo?m.seats[Pt]:Pt?null:m.leader;F.visible=fs&&!!Re,Re&&F.position.set(Re.x,.04,Re.z)}),o.visible=fs&&ki.length>0,o.count=ki.length,ki.forEach((F,Pt)=>{o.setMatrixAt(Pt,O.makeTranslation(F.x,.035,F.z)),o.setColorAt(Pt,l[m.duo?m.groupOf(F):0])}),o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0;let zi=0;const Fe=(F,Pt,Re)=>{zi<90&&g.setMatrixAt(zi++,O.compose(Jt.set(F,.025,Pt),I.identity(),new k(Re,1,Re)))};for(const F of m.ride?[]:[...m.team,...m.going,...m.lost])F.state!=="aboard"&&Fe(F.x,F.z,F.cls==="shotgun"||F.cls==="fists"?.75:.55);for(const F of m.zeds)Fe(F.x,F.z,Ie(F.kind)?2:F.kind==="bloat"||F.kind==="diver"||F.kind==="climber"?.95:F.kind==="stilt"?.8:.55);g.count=zi,g.instanceMatrix.needsUpdate=!0,t.crowd([...In,...ki].filter(F=>m.team.includes(F)&&!(m.climb&&F.state==="aboard")),m.zeds.map(F=>({x:F.x,z:F.z,r:Ie(F.kind)?2.2:.75})),m.ride?c.top:0,In.length);const ui=m.lost[0];p.intensity=ui?4.5+Math.sin(_*23)*1.2:0,ui?(p.position.set(ui.x+.4,.7,ui.z+.3),Math.random()<S*26&&e.flare(ui.x,ui.z),gt(Hr,ui.x,ui.z,`${Math.round(Math.hypot(ui.x-sn.x,ui.z-sn.z))} m`)):Ui(Hr,!0);const Ne=m.supply;if(d.visible=!!Ne,Ne){const F=Math.min(1,Ne.t),Pt=(1-F*F)*14;if(d.position.set(Ne.x,Pt+Ze(Ne.x,Ne.z),Ne.z),d.rotation.set(0,.5+(1-F)*3,(1-F)*.2),F>=1&&Et!==Ne){Et=Ne,e.ring(Ne.x,Ne.z,16753215,3);for(let Re=0;Re<10;Re++)e.dust(Ne.x+Math.random()-.5,Ne.z+Math.random()-.5);t.shake=Math.max(t.shake,.35)}F>=1&&Math.random()<S*24&&e.flare(Ne.x,Ne.z,16747039,16761466),gt(T,Ne.x,Ne.z,`${Math.round(Math.hypot(Ne.x-sn.x,Ne.z-sn.z))} m`)}else Ui(T,!0);const Oe=m.bus;if(h.visible=!!Oe,w.intensity=Oe?7:0,f.forEach(F=>{F.visible=Oe?.state==="waiting",Oe&&F.position.set(Oe.x,.03,Oe.z+F.userData.s*2.2),F.material.opacity=.22+Math.sin(_*6)*.12}),Oe){c.body.rotation.y=Oe.dir>0?0:Math.PI,h.position.set(Oe.x,Oe.state==="waiting"?Math.sin(_*30)*.006:Math.abs(Math.sin(_*11))*.05,Oe.z);const F=S>0?Math.max(-7,Math.min(7,(Oe.z-Nn)/S)):0;Nn=Oe.z,oe+=((m.ride?F:0)-oe)*(1-Math.exp(-S*7)),h.rotation.set(oe*.006,-oe*Oe.dir*.016,0),m.ride&&Math.random()<S*40&&e.dust(Oe.x-Oe.dir*4.6,Oe.z+(Math.random()-.5)*2),w.position.set(Oe.x-Oe.dir*-5.6,1.4,Oe.z),Oe.state==="coming"||Oe.state==="waiting"?gt(ca,Oe.x,Oe.z,tt("Bus")):Ui(ca,!0)}else Ui(ca,!0);if(u.visible=!!m.camp,m.camp){u.position.set(m.camp.x,0,m.camp.z);const F=t.toScreen(m.camp.x,3.4,m.camp.z);Ui(z,!!M||m.rested===!0||F.x<0||F.x>innerWidth||F.y<60),z.style.transform=`translate(${F.x}px,${F.y}px) translate(-50%,-100%)`}else Ui(z,!0);const sr=m.zeds.find(F=>F.named==="up");if(!sr||M||b)Ui(j,!0),Ui(H,!0);else{const F=t.toScreen(sr.x,2.35,sr.z),Pt=F.x>30&&F.x<innerWidth-30&&F.y>60&&F.y<innerHeight-110;Ui(j,!Pt),j.style.transform=`translate(${F.x}px,${F.y}px) translate(-50%,-100%)`,Pt?Ui(H,!0):gt(H,sr.x,sr.z,wt?.name??""),Ui(z,!0)}(!m.duo||rt.sits(0)&&rt.sits(1))&&(Be=!1),V.forEach((F,Pt)=>{const Re=m.seats[Pt];if(Ui(F,!Be||!Re||rt.sits(Pt)),!Re||F.hidden)return;const da=t.toScreen(Re.x,0,Re.z),ar=(da.y-t.toScreen(Re.x,1,Re.z).y)*.75;F.classList.toggle("pads",rt.padded),F.style.transform=`translate(${da.x}px,${da.y+ar}px) translate(-50%,0)`}),i.step(m.peril,S),t.shake=Math.max(t.shake,i.shake)}function ha(S,O){let I=Z.get(S.id)??0;return I>0&&(I+=O/(S.wind>0?Me[S.kind].windup:.25),S.wind<=0&&I>1.6&&(I=0),Z.set(S.id,I)),I>1?Math.max(0,1.6-I)/.6:I}let Pi=0;function Zn(S,O,I,Y){const yt=Yt("chain");yt.className=Y?"on broken":"on paid",yt.innerHTML=Y?`<b>${tt("Streak lost")}</b>`:`<b>+${ai(I)}</b><span>${tt("{n} in a row, ×{mult}",{n:S,mult:O})}</span>`,Pi=1.6}let re=-1;function We(S){if(b)return;Da(Yt("score"),ai(m.score)),kt&&m.score>kt&&!M&&(kt=0,qe(tt("On this board"),tt("Nobody has scored more"),2.4),n.pick()),Pi-=S;const O=m.chain,I=Yt("chain");if(O.n>=3){const te=$0(O.n);Pi=0,I.classList.contains("live")||(I.className="on live",I.innerHTML="<b></b><span></span><i></i>");const[ye,Le,xi]=[...I.children],Ei=te>1?`×${te}`:"";ye.textContent!==Ei&&(ye.textContent=Ei,ye.classList.add("up"),ye.style.animation="none",ye.offsetWidth,ye.style.animation=""),Da(Le,tt("{n} in a row",{n:O.n})),xi.style.transform=`scaleX(${Math.max(0,Math.min(1,O.t/(le.chain*(1+(m.taken.streak??0)*.4))))})`}else Pi<=0&&kf(I,"");re!==m.levelProgress&&(re=m.levelProgress,Yt("power").firstElementChild.style.width=`${re*100}%`);const Y=m.bus?.state==="leaving"?null:m.bus,yt=Y?.state==="waiting"?m.bell.leaves-m.t:m.bell.stop-m.t,Jt=Yt("bus");Jt.classList.toggle("now",Y?.state==="waiting"),m.climb&&(nn=0),Ui(Jt,!!m.ride),Da(Jt.firstElementChild,tt(m.climb?"On the bus":Y?.state==="waiting"?"Bus leaves in":m.last?"Last bus":m.missed?"Next bus in":"Team bus in")),Da(Jt.lastElementChild,m.climb?`${m.climb.n+m.inside.length+m.ahead.length}`:m.last&&Y?.state!=="waiting"?tt("gone"):`${Math.floor(Math.max(0,yt)/60)}:${String(Math.floor(Math.max(0,yt)%60)).padStart(2,"0")}`),nr(),nn-=S,nn<=0&&kf(Yt("note"),""),zt&&_>zt&&nn<=0&&(zt=0,Ki(tt("Somebody beside you? They can drive too"),3)),m.t>7&&!m.stop&&m.zeds.length>1&&nn<=0&&ds("stop","Stand still and they fire faster",2.6)}function Wi(){const S=!m.duo&&!m.swapped&&!m.pendingSecond;S&&rt.settle(m.team.length>1?6:1);const O=t.toGround(rt.one.x,rt.one.y),I=rt.two&&t.toGround(rt.two.x,rt.two.y);if(!I)return[O];const Y=!O.x&&!O.z;return!S||m.team.length>1||!Y&&(I.x||I.z)?[O,I]:[Y?I:O]}let be=!1;function Ve(S){if(be||(dt.step(),dt.open))return;ht()&&Dt.step(),_+=S,L=Math.max(0,L-S),N=Math.max(0,N-S);const O=L>0?.04:N>0?.35:1;if(R+=Math.min(S,.1)*O,rt.read(m.offer||ct?0:S),rt.dress(m.duo&&!b?m.swapped?["two","one"]:Ro:null),m.offer){R=0,Xt=Xt&&_+.2,Ke();return}if(Xt&&_>Xt&&!M&&(Xt=0,m.duo||Ii()),ct){R=0,bl();return}for(;R>=Fn&&!m.offer;){R-=Fn;const[te,ye]=b?[Od(m,.75,_)]:Wi();m.step(Fn,te,ye);for(const Le of m.events)ae(Le);m.events.length=0,Nt(),m.duo&&!b&&(Vt+=Fn)}const I=m.duo&&!m.ride?t.fit(m.team.filter(te=>te.state==="team")):_e();t.wide+=(I-t.wide)*(1-Math.exp(-S*2.5));const Y=m.ride?{x:m.bus.x+m.bus.dir*xt(),z:m.bus.z*.5,vx:0,vz:0}:ie(),yt=b?0:.28,Jt=1-Math.exp(-S*(m.ride?9:5));if(t.eye.x+=(Y.x+Y.vx*yt-t.eye.x)*Jt,t.eye.z+=(Y.z+Y.vz*yt-t.eye.z)*Jt,si(S*(L>0?.1:O)),e.step(S*(L>0?.25:O)),M){const te=m.over==="dead"?.75:0;t.flat+=(te-t.flat)*(1-Math.exp(-S*2)),m.over==="out"&&m.bus&&_-M>.3&&(m.bus.x+=m.bus.dir*Math.min(14,(_-M-.2)*7)*S),_-M>(b?2.5:zf)&&!Lt&&!ht()&&D(Ht,Xo(Ua).place)}if(!b){if(_>U&&m.zeds.length&&!m.ride){const te=m.zeds[Math.floor(Math.random()*m.zeds.length)];n.groan(te.kind,Ct(te.x,te.z),Math.max(.25,1-Math.hypot(te.x-Y.x,te.z-Y.z)/16)),U=_+.5+Math.random()*1.6}_>P&&!M&&(P=_+.5,nw(m.score,m.team.map(te=>te.cls),A,m.place))}We(S)}let Vi=0,ua=0,Sl={x:0,z:0},yu=0;function Su(S){const O=ie(),I=m.bus,Y=!b&&!M,yt=Y&&!m.ride&&(!!m.peril&&!m.peril.done||m.zeds.some(ye=>Ie(ye.kind)));n.music({heat:Y?Math.min(1,m.t/100+m.missed*.12):0,danger:yt,hush:!!m.offer||!!ct||dt.open,soft:!Y,on:!dt.film&&(b||!M||_-M>(m.over==="dead"?8:5)),missed:Y?m.missed:0});const Jt=I&&S>0?Math.min(16,Math.abs(I.x-Vi)/S):0;if(Vi=I?.x??0,n.bus(b||!I?null:m.ride?6:Math.hypot(I.x-O.x,I.z-O.z),I?Ct(I.x,I.z):0,m.ride?m.ride.v:Jt),!Y||m.ride||be||dt.open)return;if(ua+=Math.min(1,Math.hypot(O.x-Sl.x,O.z-Sl.z)),Sl={x:O.x,z:O.z},ua>1.15){ua=0;const ye=Math.abs(O.z-Math.round(O.z/80)*80)<4.6;m.place==="shore"&&xn(O.x,O.z)>.15?n.splash(0):n.step(ye?"road":m.place==="shore"?"sand":m.place==="snow"?"snow":"dirt",0)}const te=m.lost[0];if(te&&_>yu&&!m.offer){yu=_+3.4;const ye=Math.hypot(te.x-O.x,te.z-O.z);ye>4&&n.call(Ct(te.x,te.z),ye)}}let _l=0;function _u(S){requestAnimationFrame(_u);const O=_l?S-_l:16;_l=S,Ce.before();const I=Math.min(.1,O/1e3),Y=performance.now(),yt=Ce.full&&gi.shift();yt&&(yt(),Ce.skip()),Ve(I),t.render(m.t,I),Ce.after(O,Y),Su(I)}await He(s),t.ready(["walker1","walker2","walker3",...Gi.map(S=>me[S].body),...Gi.map(S=>me[S].hold.gun).filter(S=>S!==null)]),Ht();const zp=[...Te[s],"bloat","person"].map((S,O)=>Ni(S,O));h.visible=u.visible=d.visible=!0,i.warm(),i.peek(!0),await t.study(),t.render(0,0),i.peek(!1),i.clear();for(const S of zp)S.root.visible=!1;ut=!0,nt.start(),Ce.begin(),requestAnimationFrame(_u),(async()=>{for(const S of Ji)await He(S);F2(Gi),Ce.full&&G()})(),Object.assign(window,{r9:{stage:t,tuner:Ce,wardrobe:gi,fx:e,storm:i,sound:n,people:B,zeds:W,VIEW:Wo,hands:rt,handOver:Ii,menu:dt,account:nt,finale:Dt,book:u2,get run(){return y},get sim(){return m},start:q,ride:et,attract:Ht,cards:Ft,freeze(S=!0){be=S},tick(S){Ve(S),t.render(m.t,S),Su(S)},get overAt(){return M},at(S,O="pistol",I={}){A||=Gd(),y??={id:"check",name:A,score:0,saved:0,t:0,at:0,road:[],lead:O,streak:0},ze({..._r(S,O),...I},!1)},skip(S,O=!0){const I=b;for(let Y=0;Y<S*60&&m.over==="no";Y++){_+=Fn,m.offer&&(m.pick(Y%3),Ft.hide()),m.step(Fn,O?Od(m,.75,_):{x:0,z:0});for(const yt of m.events)ae(yt);m.events.length=0,Xt=0,t.eye.set(m.ride?m.bus.x+m.bus.dir*xt():m.leader.x,.9,m.leader.z),si(Fn),e.step(Fn)}return b=I,We(Fn),t.render(m.t,Fn),{t:m.t,team:m.team.length,zeds:m.zeds.map(Y=>Y.kind),over:m.over,draws:t.renderer.info.render.calls}}}})}
