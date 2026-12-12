/*! Three.js
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var Af=Object.defineProperty;var Cf=(n,e,t)=>e in n?Af(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Pr=(n,e,t)=>Cf(n,typeof e!="symbol"?e+"":e,t);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Mu=0,Fc=1,bu=2;var go=1,Su=2,ri=3,On=0,tn=1,zt=2,wi=0,hs=1,hn=2,Oc=3,Bc=4,wu=5,Vi=100,Tu=101,Eu=102,Au=103,Cu=104,Ru=200,Iu=201,Pu=202,Lu=203,_a=204,va=205,Du=206,Uu=207,Nu=208,Fu=209,Ou=210,Bu=211,ku=212,zu=213,Vu=214,qa=0,Ya=1,Za=2,us=3,$a=4,Ja=5,Ka=6,ja=7,kc=0,Hu=1,Gu=2,Ti=0,Wu=1,Xu=2,qu=3,Yu=4,Zu=5,$u=6,Ju=7;var zc=300,gs=301,xs=302,Qa=303,el=304,xo=306,ya=1e3,zi=1001,Ma=1002,cn=1003,Ku=1004;var _o=1005;var Bn=1006,tl=1007;var Xi=1008;var Hn=1009,Vc=1010,Hc=1011,ur=1012,nl=1013,qi=1014,Gn=1015,dr=1016,il=1017,sl=1018,fr=1020,Gc=35902,Wc=35899,Xc=1021,qc=1022,Tn=1023,tr=1026,pr=1027,rl=1028,ol=1029,Yc=1030,al=1031;var ll=1033,vo=33776,yo=33777,Mo=33778,bo=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37808,xl=37809,_l=37810,vl=37811,yl=37812,Ml=37813,bl=37814,Sl=37815,wl=37816,Tl=37817,El=37818,Al=37819,Cl=37820,Rl=37821,Il=36492,Pl=36494,Ll=36495,Dl=36283,Ul=36284,Nl=36285,Fl=36286;var Gr=2300,ba=2301,xa=2302,Cc=2400,Rc=2401,Ic=2402;var ju=3200,Qu=3201;var Zc=0,ed=1,Ei="",Qt="srgb",ds="srgb-linear",Wr="linear",mt="srgb";var cs=7680;var Pc=519,td=512,nd=513,id=514,$c=515,sd=516,rd=517,od=518,ad=519,Sa=35044;var Jc="300 es",Fn=2e3,Xr=2001;var bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Qs=Math.PI/180,nr=180/Math.PI;function yi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Kc(n,e){return(n%e+e)%e}function Rf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function If(n,e,t){return n!==e?(t-n)/(e-n):0}function Hr(n,e,t){return(1-t)*n+t*e}function Pf(n,e,t,i){return Hr(n,e,1-Math.exp(-t*i))}function Lf(n,e=1){return e-Math.abs(Kc(n,e*2)-e)}function Df(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Uf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Nf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ff(n,e){return n+Math.random()*(e-n)}function Of(n){return n*(.5-Math.random())}function Bf(n){n!==void 0&&(Xh=n);let e=Xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kf(n){return n*Qs}function zf(n){return n*nr}function Vf(n){return(n&n-1)===0&&n!==0}function Hf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wf(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),m=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*m,a*c);break;case"YXY":n.set(l*m,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _s={DEG2RAD:Qs,RAD2DEG:nr,generateUUID:yi,clamp:tt,euclideanModulo:Kc,mapLinear:Rf,inverseLerp:If,lerp:Hr,damp:Pf,pingpong:Lf,smoothstep:Df,smootherstep:Uf,randInt:Nf,randFloat:Ff,randFloatSpread:Of,seededRandom:Bf,degToRad:kf,radToDeg:zf,isPowerOfTwo:Vf,ceilPowerOfTwo:Hf,floorPowerOfTwo:Gf,setQuaternionFromProperEuler:Wf,normalize:pt,denormalize:Nn},Ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==m||u!==g){let p=1-a,f=l*d+c*m+u*g+h*x,_=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let I=Math.sqrt(M),w=Math.atan2(I,f*_);p=Math.sin(p*w)/I,a=Math.sin(a*w)/I}let v=a*_;if(l=l*p+d*v,c=c*p+m*v,u=u*p+g*v,h=h*p+x*v,p===1-a){let I=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=I,c*=I,u*=I,h*=I}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*m-c*d,e[t+1]=l*g+u*d+c*h-a*m,e[t+2]=c*g+u*m+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h+d*m*g;break;case"YZX":this._x=d*u*h+c*m*g,this._y=c*m*h+d*u*g,this._z=c*u*g-d*m*h,this._w=c*u*h-d*m*g;break;case"XZY":this._x=d*u*h-c*m*g,this._y=c*m*h-d*u*g,this._z=c*u*g+d*m*h,this._w=c*u*h+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new B,qh=new xn,je=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],m=i[5],g=i[8],x=s[0],p=s[3],f=s[6],_=s[1],M=s[4],v=s[7],I=s[2],w=s[5],C=s[8];return r[0]=o*x+a*_+l*I,r[3]=o*p+a*M+l*w,r[6]=o*f+a*v+l*C,r[1]=c*x+u*_+h*I,r[4]=c*p+u*M+h*w,r[7]=c*f+u*v+h*C,r[2]=d*x+m*_+g*I,r[5]=d*p+m*M+g*w,r[8]=d*f+m*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,m=c*r-o*l,g=t*h+i*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sc.makeScale(e,t)),this}rotate(e){return this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sc=new je;function jc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ld(){let n=qr("canvas");return n.style.display="block",n}var Yh={};function ir(n){n in Yh||(Yh[n]=!0,console.warn(n))}function cd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Zh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xf(){let n={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ds]:{primaries:e,whitePoint:i,transfer:Wr,toXYZ:Zh,fromXYZ:$h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:Zh,fromXYZ:$h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var ot=Xf();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,wa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=qr("canvas")),Fs.width=e.width,Fs.height=e.height;let s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qf=0,sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rc(s[o].image)):r.push(rc(s[o]))}else r=rc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function rc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yf=0,oc=new B,en=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zi,s=zi,r=Bn,o=Xi,a=Tn,l=Hn,c=n.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=yi(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ya:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ya:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=zc;en.DEFAULT_ANISOTROPY=1;var yt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],g=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(m+1)/2,I=(f+1)/2,w=(u+d)/4,C=(h+x)/4,D=(g+p)/4;return M>v&&M>I?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=C/i):v>I?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=D/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=C/r,s=D/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new en(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Ta{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yr=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ho.copy(i.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),Go.subVectors(this.max,Lr),Os.subVectors(e.a,Lr),Bs.subVectors(e.b,Lr),ks.subVectors(e.c,Lr),Ui.subVectors(Bs,Os),Ni.subVectors(ks,Bs),rs.subVectors(Os,ks);let t=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-rs.z,rs.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,rs.z,0,-rs.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-rs.y,rs.x,0];return!ac(t,Os,Bs,ks,Go)||(t=[1,0,0,0,1,0,0,0,1],!ac(t,Os,Bs,ks,Go))?!1:(Wo.crossVectors(Ui,Ni),t=[Wo.x,Wo.y,Wo.z],ac(t,Os,Bs,ks,Go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new B,new B,new B,new B,new B,new B,new B,new B],Ln=new B,Ho=new Qn,Os=new B,Bs=new B,ks=new B,Ui=new B,Ni=new B,rs=new B,Lr=new B,Go=new B,Wo=new B,os=new B;function ac(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){os.fromArray(n,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),u=i.dot(os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Zf=new Qn,Dr=new B,lc=new B,ei=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Zf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Dr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(lc)),this.expandByPoint(Dr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gi=new B,cc=new B,Xo=new B,Fi=new B,hc=new B,qo=new B,uc=new B,rr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cc.copy(e).add(t).multiplyScalar(.5),Xo.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(cc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Xo),a=Fi.dot(this.direction),l=-Fi.dot(Xo),c=Fi.lengthSq(),u=Math.abs(1-o*o),h,d,m,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(cc).addScaledVector(Xo,d),m}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let i=gi.dot(this.direction),s=gi.dot(gi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,i,s,r){hc.subVectors(t,e),qo.subVectors(i,e),uc.crossVectors(hc,qo);let o=this.direction.dot(uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,e);let l=a*this.direction.dot(qo.crossVectors(Fi,qo));if(l<0)return null;let c=a*this.direction.dot(hc.cross(Fi));if(c<0||l+c>o)return null;let u=-a*Fi.dot(uc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,d,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,d,m,g,x,p)}set(e,t,i,s,r,o,a,l,c,u,h,d,m,g,x,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),o=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,m=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,m=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,m=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,m=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-m,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($f,e,Jf)}lookAt(e,t,i){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Oi.crossVectors(i,mn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Oi.crossVectors(i,mn)),Oi.normalize(),Yo.crossVectors(mn,Oi),s[0]=Oi.x,s[4]=Yo.x,s[8]=mn.x,s[1]=Oi.y,s[5]=Yo.y,s[9]=mn.y,s[2]=Oi.z,s[6]=Yo.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],m=i[13],g=i[2],x=i[6],p=i[10],f=i[14],_=i[3],M=i[7],v=i[11],I=i[15],w=s[0],C=s[4],D=s[8],b=s[12],S=s[1],L=s[5],F=s[9],H=s[13],$=s[2],j=s[6],X=s[10],le=s[14],Z=s[3],me=s[7],xe=s[11],Te=s[15];return r[0]=o*w+a*S+l*$+c*Z,r[4]=o*C+a*L+l*j+c*me,r[8]=o*D+a*F+l*X+c*xe,r[12]=o*b+a*H+l*le+c*Te,r[1]=u*w+h*S+d*$+m*Z,r[5]=u*C+h*L+d*j+m*me,r[9]=u*D+h*F+d*X+m*xe,r[13]=u*b+h*H+d*le+m*Te,r[2]=g*w+x*S+p*$+f*Z,r[6]=g*C+x*L+p*j+f*me,r[10]=g*D+x*F+p*X+f*xe,r[14]=g*b+x*H+p*le+f*Te,r[3]=_*w+M*S+v*$+I*Z,r[7]=_*C+M*L+v*j+I*me,r[11]=_*D+M*F+v*X+I*xe,r[15]=_*b+M*H+v*le+I*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],m=e[14],g=e[3],x=e[7],p=e[11],f=e[15];return g*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*m-i*l*m)+x*(+t*l*m-t*c*d+r*o*d-s*o*m+s*c*u-r*l*u)+p*(+t*c*h-t*a*m-r*o*h+i*o*m+r*a*u-i*c*u)+f*(-s*a*u-t*l*h+t*a*d+s*o*h-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],m=e[11],g=e[12],x=e[13],p=e[14],f=e[15],_=h*p*c-x*d*c+x*l*m-a*p*m-h*l*f+a*d*f,M=g*d*c-u*p*c-g*l*m+o*p*m+u*l*f-o*d*f,v=u*x*c-g*h*c+g*a*m-o*x*m-u*a*f+o*h*f,I=g*h*l-u*x*l-g*a*d+o*x*d+u*a*p-o*h*p,w=t*_+i*M+s*v+r*I;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=_*C,e[1]=(x*d*r-h*p*r-x*s*m+i*p*m+h*s*f-i*d*f)*C,e[2]=(a*p*r-x*l*r+x*s*c-i*p*c-a*s*f+i*l*f)*C,e[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*m-i*l*m)*C,e[4]=M*C,e[5]=(u*p*r-g*d*r+g*s*m-t*p*m-u*s*f+t*d*f)*C,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*f-t*l*f)*C,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*m+t*l*m)*C,e[8]=v*C,e[9]=(g*h*r-u*x*r-g*i*m+t*x*m+u*i*f-t*h*f)*C,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*f+t*a*f)*C,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*m-t*a*m)*C,e[12]=I*C,e[13]=(u*x*s-g*h*s+g*i*d-t*x*d-u*i*p+t*h*p)*C,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*p-t*a*p)*C,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*d+t*a*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,m=r*u,g=r*h,x=o*u,p=o*h,f=a*h,_=l*c,M=l*u,v=l*h,I=i.x,w=i.y,C=i.z;return s[0]=(1-(x+f))*I,s[1]=(m+v)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(m-v)*w,s[5]=(1-(d+f))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(g+M)*C,s[9]=(p-_)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Dn.copy(this);let c=1/r,u=1/o,h=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Fn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Fn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Xr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Fn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),m=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Fn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Xr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},zs=new B,Dn=new ut,$f=new B(0,0,0),Jf=new B(1,1,1),Oi=new B,Yo=new B,mn=new B,Jh=new ut,Kh=new xn,Yt=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kf=0,jh=new B,Vs=new xn,xi=new ut,Zo=new B,Ur=new B,jf=new B,Qf=new xn,Qh=new B(1,0,0),eu=new B(0,1,0),tu=new B(0,0,1),nu={type:"added"},ep={type:"removed"},Hs={type:"childadded",child:null},dc={type:"childremoved",child:null},xt=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Yt,i=new xn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new je}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Qh,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(tu,e)}translateOnAxis(e,t){return jh.copy(e).applyQuaternion(this.quaternion),this.position.add(jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qh,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zo.copy(e):Zo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ur,Zo,this.up):xi.lookAt(Zo,Ur,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(xi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};xt.DEFAULT_UP=new B(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new B,_i=new B,fc=new B,vi=new B,Gs=new B,Ws=new B,iu=new B,pc=new B,mc=new B,gc=new B,xc=new yt,_c=new yt,vc=new yt,Kn=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Un.subVectors(s,t),_i.subVectors(i,t),fc.subVectors(e,t);let o=Un.dot(Un),a=Un.dot(_i),l=Un.dot(fc),c=_i.dot(_i),u=_i.dot(fc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return xc.setScalar(0),_c.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,i),vc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(_c,r.y),o.addScaledVector(vc,r.z),o}static isFrontFacing(e,t,i,s){return Un.subVectors(i,t),_i.subVectors(e,t),Un.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Un.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,i),Ws.subVectors(r,i),pc.subVectors(e,i);let l=Gs.dot(pc),c=Ws.dot(pc);if(l<=0&&c<=0)return t.copy(i);mc.subVectors(e,s);let u=Gs.dot(mc),h=Ws.dot(mc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Gs,o);gc.subVectors(e,r);let m=Gs.dot(gc),g=Ws.dot(gc);if(g>=0&&m<=g)return t.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ws,a);let p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return iu.subVectors(r,s),a=(h-u)/(h-u+(m-g)),t.copy(s).addScaledVector(iu,a);let f=1/(p+x+d);return o=x*f,a=d*f,t.copy(i).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},$o={h:0,s:0,l:0};function yc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=Kc(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=yc(o,r,e+1/3),this.g=yc(o,r,e),this.b=yc(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=hd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return ot.workingToColorSpace(Xt.copy(this),e),Math.round(tt(Xt.r*255,0,255))*65536+Math.round(tt(Xt.g*255,0,255))*256+Math.round(tt(Xt.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Xt.copy(this),t);let i=Xt.r,s=Xt.g,r=Xt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Qt){ot.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,i=Xt.g,s=Xt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL($o);let i=Hr(Bi.h,$o.h,t),s=Hr(Bi.s,$o.s,t),r=Hr(Bi.l,$o.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Xe;Xe.NAMES=hd;var tp=0,kn=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=hs,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=va,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==On&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_a&&(i.blendSrc=this.blendSrc),this.blendDst!==va&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new B,Jo=new Ye,np=0,Et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sa,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Nn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Nn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Nn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Nn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sa&&(e.usage=this.usage),e}};var $r=class extends Et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Jr=class extends Et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var it=class extends Et{constructor(e,t,i){super(new Float32Array(e),t,i)}},ip=0,wn=new ut,Mc=new xt,Xs=new B,gn=new Qn,Nr=new Qn,Ft=new B,Mt=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jc(e)?Jr:$r)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(gn.min,Nr.min),gn.expandByPoint(Ft),Ft.addVectors(gn.max,Nr.max),gn.expandByPoint(Ft)):(gn.expandByPoint(Nr.min),gn.expandByPoint(Nr.max))}gn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ft.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(e,c),Ft.add(Xs)),s=Math.max(s,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new B,l[D]=new B;let c=new B,u=new B,h=new B,d=new Ye,m=new Ye,g=new Ye,x=new B,p=new B;function f(D,b,S){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),m.sub(d),g.sub(d);let L=1/(m.x*g.y-g.x*m.y);isFinite(L)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(L),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(L),a[D].add(x),a[b].add(x),a[S].add(x),l[D].add(p),l[b].add(p),l[S].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,b=_.length;D<b;++D){let S=_[D],L=S.start,F=S.count;for(let H=L,$=L+F;H<$;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new B,v=new B,I=new B,w=new B;function C(D){I.fromBufferAttribute(s,D),w.copy(I);let b=a[D];M.copy(b),M.sub(I.multiplyScalar(I.dot(b))).normalize(),v.crossVectors(w,b);let L=v.dot(l[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,L)}for(let D=0,b=_.length;D<b;++D){let S=_[D],L=S.start,F=S.count;for(let H=L,$=L+F;H<$;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let f=0;f<u;f++)d[g++]=c[m++]}return new Et(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],m=e(d,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},su=new ut,as=new rr,Ko=new ei,ru=new B,jo=new B,Qo=new B,ea=new B,bc=new B,ta=new B,ou=new B,na=new B,et=class extends xt{constructor(e=new Mt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(bc.fromBufferAttribute(h,e),o?ta.addScaledVector(bc,u):ta.addScaledVector(bc.sub(t),u))}t.add(ta)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(Ko.containsPoint(as.origin)===!1&&(as.intersectSphere(Ko,ru)===null||as.origin.distanceToSquared(ru)>(e.far-e.near)**2))&&(su.copy(r).invert(),as.copy(e.ray).applyMatrix4(su),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],_=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let v=_,I=M;v<I;v+=3){let w=a.getX(v),C=a.getX(v+1),D=a.getX(v+2);s=ia(this,f,e,i,c,u,h,w,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let _=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=ia(this,o,e,i,c,u,h,_,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],_=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=_,I=M;v<I;v+=3){let w=v,C=v+1,D=v+2;s=ia(this,f,e,i,c,u,h,w,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let _=p,M=p+1,v=p+2;s=ia(this,o,e,i,c,u,h,_,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function sp(n,e,t,i,s,r,o,a){let l;if(e.side===tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===On,a),l===null)return null;na.copy(a),na.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(na);return c<t.near||c>t.far?null:{distance:c,point:na.clone(),object:n}}function ia(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,jo),n.getVertexPosition(l,Qo),n.getVertexPosition(c,ea);let u=sp(n,e,t,i,jo,Qo,ea,ou);if(u){let h=new B;Kn.getBarycoord(ou,jo,Qo,ea,h),s&&(u.uv=Kn.getInterpolatedAttribute(s,a,l,c,h,new Ye)),r&&(u.uv1=Kn.getInterpolatedAttribute(r,a,l,c,h,new Ye)),o&&(u.normal=Kn.getInterpolatedAttribute(o,a,l,c,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};Kn.getNormal(jo,Qo,ea,d.normal),u.face=d,u.barycoord=h}return u}var ti=class n extends Mt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function g(x,p,f,_,M,v,I,w,C,D,b){let S=v/C,L=I/D,F=v/2,H=I/2,$=w/2,j=C+1,X=D+1,le=0,Z=0,me=new B;for(let xe=0;xe<X;xe++){let Te=xe*L-H;for(let ue=0;ue<j;ue++){let Ee=ue*S-F;me[x]=Ee*_,me[p]=Te*M,me[f]=$,c.push(me.x,me.y,me.z),me[x]=0,me[p]=0,me[f]=w>0?1:-1,u.push(me.x,me.y,me.z),h.push(ue/C),h.push(1-xe/D),le+=1}}for(let xe=0;xe<D;xe++)for(let Te=0;Te<C;Te++){let ue=d+Te+j*xe,Ee=d+Te+j*(xe+1),G=d+(Te+1)+j*(xe+1),se=d+(Te+1)+j*xe;l.push(ue,Ee,se),l.push(Ee,G,se),Z+=6}a.addGroup(m,Z,b),m+=Z,d+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function $t(n){let e={};for(let t=0;t<n.length;t++){let i=vs(n[t]);for(let s in i)e[s]=i[s]}return e}function rp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var ud={clone:vs,merge:$t},op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=op,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Kr=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new B,au=new Ye,lu=new Ye,qt=class extends Kr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,au,lu),t.subVectors(lu,au)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,Ys=1,Aa=class extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(qs,Ys,e,t);s.layers=this.layers,this.add(s);let r=new qt(qs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new qt(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new qt(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new qt(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new qt(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},jr=class extends en{constructor(e=[],t=gs,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ca=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new jr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:wi});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Bn),new Aa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},at=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qr=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var eo=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ra=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sa,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},jt=new B,to=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Nn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Nn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Nn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Nn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),i=pt(i,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zn=class extends kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zs,Fr=new B,$s=new B,Js=new B,Ks=new Ye,Or=new Ye,dd=new ut,sa=new B,Br=new B,ra=new B,cu=new Ye,Sc=new Ye,hu=new Ye,ni=class extends xt{constructor(e=new zn){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ra(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new to(i,3,0,!1)),Zs.setAttribute("uv",new to(i,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new Ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),dd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;oa(sa.set(-.5,-.5,0),Js,o,$s,s,r),oa(Br.set(.5,-.5,0),Js,o,$s,s,r),oa(ra.set(.5,.5,0),Js,o,$s,s,r),cu.set(0,0),Sc.set(1,0),hu.set(1,1);let a=e.ray.intersectTriangle(sa,Br,ra,!1,Fr);if(a===null&&(oa(Br.set(-.5,.5,0),Js,o,$s,s,r),Sc.set(0,1),a=e.ray.intersectTriangle(sa,ra,Br,!1,Fr),a===null))return;let l=e.ray.origin.distanceTo(Fr);l<e.near||l>e.far||t.push({distance:l,point:Fr.clone(),uv:Kn.getInterpolation(Fr,sa,Br,ra,cu,Sc,hu,new Ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function oa(n,e,t,i,s,r){Ks.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Or.x=r*Ks.x-s*Ks.y,Or.y=s*Ks.x+r*Ks.y):Or.copy(Ks),n.copy(e),n.x+=Or.x,n.y+=Or.y,n.applyMatrix4(dd)}var Ia=class extends en{constructor(e=null,t=1,i=1,s,r,o,a,l,c=cn,u=cn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var no=class extends Et{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new ut,uu=new ut,aa=[],du=new Qn,cp=new ut,kr=new et,zr=new ei,Vn=class extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new no(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),du.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),zr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(i),e.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),uu.multiplyMatrices(i,js),kr.matrixWorld=uu,kr.raycast(e,aa);for(let o=0,a=aa.length;o<a;o++){let l=aa[o];l.instanceId=r,l.object=this,t.push(l)}aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new no(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ia(new Float32Array(s*this.count),s,this.count,rl,Gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wc=new B,hp=new B,up=new je,Jn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wc.subVectors(i,t).cross(hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||up.getNormalMatrix(e),s=this.coplanarPoint(wc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new ei,dp=new Ye(.5,.5),la=new B,ar=class{constructor(e=new Jn,t=new Jn,i=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],m=r[7],g=r[8],x=r[9],p=r[10],f=r[11],_=r[12],M=r[13],v=r[14],I=r[15];if(s[0].setComponents(c-o,m-u,f-g,I-_).normalize(),s[1].setComponents(c+o,m+u,f+g,I+_).normalize(),s[2].setComponents(c+a,m+h,f+x,I+M).normalize(),s[3].setComponents(c-a,m-h,f-x,I-M).normalize(),i)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,m-d,f-p,I-v).normalize();else if(s[4].setComponents(c-l,m-d,f-p,I-v).normalize(),t===Fn)s[5].setComponents(c+l,m+d,f+p,I+v).normalize();else if(t===Xr)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=dp.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lr=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pa=new B,La=new B,fu=new ut,Vr=new rr,ca=new ei,Tc=new B,pu=new B,Da=class extends xt{constructor(e=new Mt,t=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Pa.fromBufferAttribute(t,s-1),La.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Pa.distanceTo(La);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;fu.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(fu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=c){let f=u.getX(x),_=u.getX(x+1),M=ha(this,e,Vr,l,f,_,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(m),f=ha(this,e,Vr,l,x,p,g-1);f&&t.push(f)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=m,p=g-1;x<p;x+=c){let f=ha(this,e,Vr,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=ha(this,e,Vr,l,g-1,m,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ha(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Pa.fromBufferAttribute(a,s),La.fromBufferAttribute(a,r),t.distanceSqToSegment(Pa,La,Tc,pu)>i)return;Tc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Tc);if(!(c<e.near||c>e.far))return{distance:c,point:pu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var mu=new B,gu=new B,io=class extends Da{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)mu.fromBufferAttribute(t,s),gu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+mu.distanceTo(gu);e.setAttribute("lineDistance",new it(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fs=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xu=new ut,Lc=new rr,ua=new ei,da=new B,cr=class extends xt{constructor(e=new Mt,t=new fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;xu.copy(s).invert(),Lc.copy(e.ray).applyMatrix4(xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,x=m;g<x;g++){let p=c.getX(g);da.fromBufferAttribute(h,p),_u(da,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,x=m;g<x;g++)da.fromBufferAttribute(h,g),_u(da,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _u(n,e,t,i,s,r,o){let a=Lc.distanceSqToPoint(n);if(a<t){let l=new B;Lc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var so=class extends en{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ro=class extends en{constructor(e,t,i=qi,s,r,o,a=cn,l=cn,c,u=tr,h=1){if(u!==tr&&u!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},oo=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ao=class n extends Mt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new B,u=new Ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let m=i+h/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Si=class n extends Mt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],m=[],g=0,x=[],p=i/2,f=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(m,2));function _(){let v=new B,I=new B,w=0,C=(t-e)/i;for(let D=0;D<=r;D++){let b=[],S=D/r,L=S*(t-e)+e;for(let F=0;F<=s;F++){let H=F/s,$=H*l+a,j=Math.sin($),X=Math.cos($);I.x=L*j,I.y=-S*i+p,I.z=L*X,h.push(I.x,I.y,I.z),v.set(j,C,X).normalize(),d.push(v.x,v.y,v.z),m.push(H,1-S),b.push(g++)}x.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let S=x[b][D],L=x[b+1][D],F=x[b+1][D+1],H=x[b][D+1];(e>0||b!==0)&&(u.push(S,L,H),w+=3),(t>0||b!==r-1)&&(u.push(L,F,H),w+=3)}c.addGroup(f,w,0),f+=w}function M(v){let I=g,w=new Ye,C=new B,D=0,b=v===!0?e:t,S=v===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*S,0),d.push(0,S,0),m.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let $=F/s*l+a,j=Math.cos($),X=Math.sin($);C.x=b*X,C.y=p*S,C.z=b*j,h.push(C.x,C.y,C.z),d.push(0,S,0),w.x=j*.5+.5,w.y=X*.5*S+.5,m.push(w.x,w.y),g++}for(let F=0;F<s;F++){let H=I+F,$=L+F;v===!0?u.push($,$+1,H):u.push($+1,$,H),D+=3}c.addGroup(f,D,v===!0?1:2),f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ps=class n extends Si{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},lo=class n extends Mt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new B,v=new B,I=new B;for(let w=0;w<t.length;w+=3)m(t[w+0],M),m(t[w+1],v),m(t[w+2],I),l(M,v,I,_)}function l(_,M,v,I){let w=I+1,C=[];for(let D=0;D<=w;D++){C[D]=[];let b=_.clone().lerp(v,D/w),S=M.clone().lerp(v,D/w),L=w-D;for(let F=0;F<=L;F++)F===0&&D===w?C[D][F]=b:C[D][F]=b.clone().lerp(S,F/L)}for(let D=0;D<w;D++)for(let b=0;b<2*(w-D)-1;b++){let S=Math.floor(b/2);b%2===0?(d(C[D][S+1]),d(C[D+1][S]),d(C[D][S])):(d(C[D][S+1]),d(C[D+1][S+1]),d(C[D+1][S]))}}function c(_){let M=new B;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){let _=new B;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=p(_)/2/Math.PI+.5,I=f(_)/Math.PI+.5;o.push(v,1-I)}g(),h()}function h(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],I=o[_+4],w=Math.max(M,v,I),C=Math.min(M,v,I);w>.9&&C<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),I<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function m(_,M){let v=_*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let _=new B,M=new B,v=new B,I=new B,w=new Ye,C=new Ye,D=new Ye;for(let b=0,S=0;b<r.length;b+=9,S+=6){_.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),w.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),I.copy(_).add(M).add(v).divideScalar(3);let L=p(I);x(w,S+0,_,L),x(C,S+2,M,L),x(D,S+4,v,L)}}function x(_,M,v,I){I<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=I/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},ii=class n extends lo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fa=new B,pa=new B,Ec=new B,ma=new Kn,co=class extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Qs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},m=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:p,c:f}=ma;if(x.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),ma.getNormal(Ec),h[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,h[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let M=(_+1)%3,v=h[_],I=h[M],w=ma[u[_]],C=ma[u[M]],D=`${v}_${I}`,b=`${I}_${v}`;b in d&&d[b]?(Ec.dot(d[b].normal)<=r&&(m.push(w.x,w.y,w.z),m.push(C.x,C.y,C.z)),d[b]=null):D in d||(d[D]={index0:c[_],index1:c[M],normal:Ec.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:p}=d[g];fa.fromBufferAttribute(a,x),pa.fromBufferAttribute(a,p),m.push(fa.x,fa.y,fa.z),m.push(pa.x,pa.y,pa.z)}this.setAttribute("position",new it(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Hi=class n extends lo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_n=class n extends Mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,m=[],g=[],x=[],p=[];for(let f=0;f<u;f++){let _=f*d-o;for(let M=0;M<c;M++){let v=M*h-r;g.push(v,-_,0),x.push(0,0,1),p.push(M/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){let M=_+c*f,v=_+c*(f+1),I=_+1+c*(f+1),w=_+1+c*f;m.push(M,v,w),m.push(v,I,w)}this.setIndex(m),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},si=class n extends Mt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,m=new B,g=new Ye;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let f=r+p/i*o;m.x=h*Math.cos(f),m.y=h*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){let p=x*(i+1);for(let f=0;f<i;f++){let _=f+p,M=_,v=_+i+1,I=_+i+2,w=_+1;a.push(M,v,w),a.push(v,I,w)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ho=class n extends Mt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new B,d=new B,m=[],g=[],x=[],p=[];for(let f=0;f<=i;f++){let _=[],M=f/i,v=0;f===0&&o===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let I=0;I<=t;I++){let w=I/t;h.x=-e*Math.cos(s+w*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+w*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(w+v,1-M),_.push(c++)}u.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let M=u[f][_+1],v=u[f][_],I=u[f+1][_],w=u[f+1][_+1];(f!==0||o>0)&&m.push(M,v,w),(f!==i-1||l<Math.PI)&&m.push(v,I,w)}this.setIndex(m),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zt=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ua=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Na=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ga(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ms=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fa=class extends ms{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rc:r=e,a=2*t-i;break;case Ic:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:o=e,l=2*i-t;break;case Ic:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-t)/(s-t),x=g*g,p=x*g,f=-d*p+2*d*x-d*g,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-m)*p+(1.5+m)*x+.5*g,v=m*p-m*x;for(let I=0;I!==a;++I)r[I]=f*o[u+I]+_*o[c+I]+M*o[l+I]+v*o[h+I];return r}},Oa=class extends ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ba=class extends ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ga(t,this.TimeBufferType),this.values=ga(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ga(e.times,Array),values:ga(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&fp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,m=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=ba;var Gi=class extends vn{constructor(e,t,i){super(e,t,i)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Gr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends vn{constructor(e,t,i,s){super(e,t,i,s)}};ka.prototype.ValueTypeName="color";var za=class extends vn{constructor(e,t,i,s){super(e,t,i,s)}};za.prototype.ValueTypeName="number";var Va=class extends ms{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},uo=class extends vn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends vn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Gr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends vn{constructor(e,t,i,s){super(e,t,i,s)}};Ha.prototype.ValueTypeName="vector";var Ga=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let m=c[h],g=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fd=new Ga,Wa=class{constructor(e){this.manager=e!==void 0?e:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},po=class extends fo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ac=new ut,vu=new B,yu=new B,Dc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(vu),yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yu),t.updateMatrixWorld(),Ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ac,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var mo=class extends Kr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uc=class extends Dc{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Uc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xa=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var eh="\\[\\]\\.:\\/",pp=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",mp="[^"+eh.replace("\\.","")+"]",gp=/((?:WC+[\/:])*)/.source.replace("WC",th),xp=/(WCOD+)?/.source.replace("WCOD",mp),_p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),yp=new RegExp("^"+gp+xp+_p+vp+"$"),Mp=["material","materials","bones","map"],Nc=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pp,"")}static parseTrackName(e){let t=yp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Nc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);function nh(n,e,t,i){let s=bp(i);switch(t){case Xc:return n*e;case rl:return n*e/s.components*s.byteLength;case ol:return n*e/s.components*s.byteLength;case Yc:return n*e*2/s.components*s.byteLength;case al:return n*e*2/s.components*s.byteLength;case qc:return n*e*3/s.components*s.byteLength;case Tn:return n*e*4/s.components*s.byteLength;case ll:return n*e*4/s.components*s.byteLength;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mo:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:case dl:return Math.max(n,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(n,8)*Math.max(e,8)/2;case fl:case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Il:case Pl:case Ll:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dl:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nl:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bp(n){switch(n){case Hn:case Vc:return{byteLength:1,components:1};case ur:case Hc:case dr:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case qi:case nl:case Gn:return{byteLength:4,components:1};case Gc:case Wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Od(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function wp(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<h.length;m++){let g=h[d],x=h[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let m=0,g=h.length;m<g;m++){let x=h[m];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dp=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zp=`#define PI 3.141592653589793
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
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Sm=`struct PhysicalMaterial {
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
}`,wm=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,D0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,W0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,q0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,K0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,tg=`uniform vec3 color;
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
}`,ng=`uniform float rotation;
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
}`,ig=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Tp,alphahash_pars_fragment:Ep,alphamap_fragment:Ap,alphamap_pars_fragment:Cp,alphatest_fragment:Rp,alphatest_pars_fragment:Ip,aomap_fragment:Pp,aomap_pars_fragment:Lp,batching_pars_vertex:Dp,batching_vertex:Up,begin_vertex:Np,beginnormal_vertex:Fp,bsdfs:Op,iridescence_fragment:Bp,bumpmap_pars_fragment:kp,clipping_planes_fragment:zp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Gp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:Zp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Kp,displacementmap_vertex:jp,emissivemap_fragment:Qp,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:om,envmap_physical_pars_fragment:xm,envmap_vertex:am,fog_vertex:lm,fog_pars_vertex:cm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:dm,lightmap_pars_fragment:fm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:_m,lights_toon_pars_fragment:vm,lights_phong_fragment:ym,lights_phong_pars_fragment:Mm,lights_physical_fragment:bm,lights_physical_pars_fragment:Sm,lights_fragment_begin:wm,lights_fragment_maps:Tm,lights_fragment_end:Em,logdepthbuf_fragment:Am,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Im,map_fragment:Pm,map_pars_fragment:Lm,map_particle_fragment:Dm,map_particle_pars_fragment:Um,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Om,morphcolor_vertex:Bm,morphnormal_vertex:km,morphtarget_pars_vertex:zm,morphtarget_vertex:Vm,normal_fragment_begin:Hm,normal_fragment_maps:Gm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Km,opaque_fragment:jm,packing:Qm,premultiplied_alpha_fragment:e0,project_vertex:t0,dithering_fragment:n0,dithering_pars_fragment:i0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:a0,shadowmap_vertex:l0,shadowmask_pars_fragment:c0,skinbase_vertex:h0,skinning_pars_vertex:u0,skinning_vertex:d0,skinnormal_vertex:f0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:x0,transmission_fragment:_0,transmission_pars_fragment:v0,uv_pars_fragment:y0,uv_pars_vertex:M0,uv_vertex:b0,worldpos_vertex:S0,background_vert:w0,background_frag:T0,backgroundCube_vert:E0,backgroundCube_frag:A0,cube_vert:C0,cube_frag:R0,depth_vert:I0,depth_frag:P0,distanceRGBA_vert:L0,distanceRGBA_frag:D0,equirect_vert:U0,equirect_frag:N0,linedashed_vert:F0,linedashed_frag:O0,meshbasic_vert:B0,meshbasic_frag:k0,meshlambert_vert:z0,meshlambert_frag:V0,meshmatcap_vert:H0,meshmatcap_frag:G0,meshnormal_vert:W0,meshnormal_frag:X0,meshphong_vert:q0,meshphong_frag:Y0,meshphysical_vert:Z0,meshphysical_frag:$0,meshtoon_vert:J0,meshtoon_frag:K0,points_vert:j0,points_frag:Q0,shadow_vert:eg,shadow_frag:tg,sprite_vert:ng,sprite_frag:ig},Le={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},oi={basic:{uniforms:$t([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:$t([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:$t([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:$t([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:$t([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:$t([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:$t([Le.points,Le.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:$t([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:$t([Le.common,Le.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:$t([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:$t([Le.sprite,Le.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:$t([Le.common,Le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:$t([Le.lights,Le.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};oi.physical={uniforms:$t([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Ol={r:0,b:0,g:0},ys=new Yt,sg=new ut;function rg(n,e,t,i,s,r,o){let a=new Xe(0),l=r===!0?0:1,c,u,h=null,d=0,m=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,I=g(M);I===null?f(a,l):I&&I.isColor&&(f(I,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,v){let I=g(v);I&&(I.isCubeTexture||I.mapping===xo)?(u===void 0&&(u=new et(new ti(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:vs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ys.copy(v.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(ys)),u.material.toneMapped=ot.getTransfer(I.colorSpace)!==mt,(h!==I||d!==I.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=I,d=I.version,m=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new et(new _n(2,2),new Lt({name:"BackgroundMaterial",uniforms:vs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ot.getTransfer(I.colorSpace)!==mt,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||d!==I.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=I,d=I.version,m=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,v){M.getRGB(Ol,Qc(n)),i.buffers.color.setClear(Ol.r,Ol.g,Ol.b,v,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(a,l)},render:x,addToRenderList:p,dispose:_}}function og(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(S,L,F,H,$){let j=!1,X=h(H,F,L);r!==X&&(r=X,c(r.object)),j=m(S,H,F,$),j&&g(S,H,F,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(S,L,F,H),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,L,F){let H=F.wireframe===!0,$=i[S.id];$===void 0&&($={},i[S.id]=$);let j=$[L.id];j===void 0&&(j={},$[L.id]=j);let X=j[H];return X===void 0&&(X=d(l()),j[H]=X),X}function d(S){let L=[],F=[],H=[];for(let $=0;$<t;$++)L[$]=0,F[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:H,object:S,attributes:{},index:null}}function m(S,L,F,H){let $=r.attributes,j=L.attributes,X=0,le=F.getAttributes();for(let Z in le)if(le[Z].location>=0){let xe=$[Z],Te=j[Z];if(Te===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(Te=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(Te=S.instanceColor)),xe===void 0||xe.attribute!==Te||Te&&xe.data!==Te.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(S,L,F,H){let $={},j=L.attributes,X=0,le=F.getAttributes();for(let Z in le)if(le[Z].location>=0){let xe=j[Z];xe===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor));let Te={};Te.attribute=xe,xe&&xe.data&&(Te.data=xe.data),$[Z]=Te,X++}r.attributes=$,r.attributesNum=X,r.index=H}function x(){let S=r.newAttributes;for(let L=0,F=S.length;L<F;L++)S[L]=0}function p(S){f(S,0)}function f(S,L){let F=r.newAttributes,H=r.enabledAttributes,$=r.attributeDivisors;F[S]=1,H[S]===0&&(n.enableVertexAttribArray(S),H[S]=1),$[S]!==L&&(n.vertexAttribDivisor(S,L),$[S]=L)}function _(){let S=r.newAttributes,L=r.enabledAttributes;for(let F=0,H=L.length;F<H;F++)L[F]!==S[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function M(S,L,F,H,$,j,X){X===!0?n.vertexAttribIPointer(S,L,F,$,j):n.vertexAttribPointer(S,L,F,H,$,j)}function v(S,L,F,H){x();let $=H.attributes,j=F.getAttributes(),X=L.defaultAttributeValues;for(let le in j){let Z=j[le];if(Z.location>=0){let me=$[le];if(me===void 0&&(le==="instanceMatrix"&&S.instanceMatrix&&(me=S.instanceMatrix),le==="instanceColor"&&S.instanceColor&&(me=S.instanceColor)),me!==void 0){let xe=me.normalized,Te=me.itemSize,ue=e.get(me);if(ue===void 0)continue;let Ee=ue.buffer,G=ue.type,se=ue.bytesPerElement,O=G===n.INT||G===n.UNSIGNED_INT||me.gpuType===nl;if(me.isInterleavedBufferAttribute){let z=me.data,re=z.stride,_e=me.offset;if(z.isInstancedInterleavedBuffer){for(let he=0;he<Z.locationSize;he++)f(Z.location+he,z.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let he=0;he<Z.locationSize;he++)p(Z.location+he);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let he=0;he<Z.locationSize;he++)M(Z.location+he,Te/Z.locationSize,G,xe,re*se,(_e+Te/Z.locationSize*he)*se,O)}else{if(me.isInstancedBufferAttribute){for(let z=0;z<Z.locationSize;z++)f(Z.location+z,me.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let z=0;z<Z.locationSize;z++)p(Z.location+z);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let z=0;z<Z.locationSize;z++)M(Z.location+z,Te/Z.locationSize,G,xe,Te*se,Te/Z.locationSize*z*se,O)}}else if(X!==void 0){let xe=X[le];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(Z.location,xe);break;case 3:n.vertexAttrib3fv(Z.location,xe);break;case 4:n.vertexAttrib4fv(Z.location,xe);break;default:n.vertexAttrib1fv(Z.location,xe)}}}}_()}function I(){D();for(let S in i){let L=i[S];for(let F in L){let H=L[F];for(let $ in H)u(H[$].object),delete H[$];delete L[F]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let F in L){let H=L[F];for(let $ in H)u(H[$].object),delete H[$];delete L[F]}delete i[S.id]}function C(S){for(let L in i){let F=i[L];if(F[S.id]===void 0)continue;let H=F[S.id];for(let $ in H)u(H[$].object),delete H[$];delete F[S.id]}}function D(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function ag(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,i,1)}function l(c,u,h,d){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Tn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Hn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Gn&&!D)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:I,maxSamples:w}}function cg(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Jn,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||s;return s=d,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let _=r?0:i,M=_*4,v=f.clippingState||null;l.value=v,v=u(g,d,M,m);for(let I=0;I!==M;++I)v[I]=t[I];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,m,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let f=m+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,v=m;M!==x;++M,v+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function hg(n){let e=new WeakMap;function t(o,a){return a===Qa?o.mapping=gs:a===el&&(o.mapping=xs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qa||a===el)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ca(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var gr=4,pd=[.125,.215,.35,.446,.526,.582],Ss=20,ih=new mo,md=new Xe,sh=null,rh=0,oh=0,ah=!1,bs=(1+Math.sqrt(5))/2,mr=1/bs,gd=[new B(-bs,mr,0),new B(bs,mr,0),new B(-mr,0,bs),new B(mr,0,bs),new B(0,bs,-mr),new B(0,bs,mr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],ug=new B,zl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=ug}=r;sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sh,rh,oh),this._renderer.xr.enabled=ah,e.scissorTest=!1,Bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:dr,format:Tn,colorSpace:ds,depthBuffer:!1},s=xd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dg(r)),this._blurMaterial=fg(r,e,t)}return s}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,ih)}_sceneToCubeUV(e,t,i,s,r){let l=new qt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(md),h.toneMapping=Ti,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new At({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),p=new et(new ti,x),f=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,f=!0):(x.color.copy(md),f=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let I=this._cubeSize;Bl(s,v*I,M>2?I:0,I,I),h.setRenderTarget(s),f&&h.render(p,l),h.render(e,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=m,h.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===gs||e.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Bl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ih)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gd[(s-r-1)%gd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new et(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ss-1),x=r/g,p=isFinite(r)?1+Math.floor(u*x):Ss;p>Ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ss}`);let f=[],_=0;for(let C=0;C<Ss;++C){let D=C/x,b=Math.exp(-D*D/2);f.push(b),C===0?_+=b:C<p&&(_+=2*b)}for(let C=0;C<f.length;C++)f[C]=f[C]/_;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;let v=this._sizeLods[s],I=3*v*(s>M-gr?s-M+gr:0),w=4*(this._cubeSize-v);Bl(t,I,w,3*v,2*v),l.setRenderTarget(t),l.render(h,ih)}};function dg(n){let e=[],t=[],i=[],s=n,r=n-gr+1+pd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-gr?l=pd[o-n+gr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,x=3,p=2,f=1,_=new Float32Array(x*g*m),M=new Float32Array(p*g*m),v=new Float32Array(f*g*m);for(let w=0;w<m;w++){let C=w%3*2/3-1,D=w>2?0:-1,b=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];_.set(b,x*g*w),M.set(d,p*g*w);let S=[w,w,w,w,w,w];v.set(S,f*g*w)}let I=new Mt;I.setAttribute("position",new Et(_,x)),I.setAttribute("uv",new Et(M,p)),I.setAttribute("faceIndex",new Et(v,f)),e.push(I),s>gr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function xd(n,e,t){let i=new jn(n,e,t);return i.texture.mapping=xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function fg(n,e,t){let i=new Float32Array(Ss),s=new B(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xh(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function _d(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function vd(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function xh(){return`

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
	`}function pg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Qa||l===el,u=l===gs||l===xs;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new zl(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new zl(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function mg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ir("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gg(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function c(h){let d=[],m=h.index,g=h.attributes.position,x=0;if(m!==null){let _=m.array;x=m.version;for(let M=0,v=_.length;M<v;M+=3){let I=_[M+0],w=_[M+1],C=_[M+2];d.push(I,w,w,C,C,I)}}else if(g!==void 0){let _=g.array;x=g.version;for(let M=0,v=_.length/3-1;M<v;M+=3){let I=M+0,w=M+1,C=M+2;d.push(I,w,w,C,C,I)}}else return;let p=new(jc(d)?Jr:$r)(d,1);p.version=x;let f=r.get(h);f&&e.remove(f),r.set(h,p)}function u(h){let d=r.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function xg(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){n.drawElements(i,m,r,d*o),t.update(m,i,1)}function c(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,d*o,g),t.update(m,i,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];t.update(p,i,1)}function h(d,m,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/o,m[f],x[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,x,0,g);let f=0;for(let _=0;_<g;_++)f+=m[_]*x[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function _g(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function vg(n,e,t){let i=new WeakMap,s=new yt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let b=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*I*4*h),C=new Yr(w,v,I,h);C.type=Gn,C.needsUpdate=!0;let D=M*4;for(let S=0;S<h;S++){let L=p[S],F=f[S],H=_[S],$=v*I*4*S;for(let j=0;j<L.count;j++){let X=j*D;m===!0&&(s.fromBufferAttribute(L,j),w[$+X+0]=s.x,w[$+X+1]=s.y,w[$+X+2]=s.z,w[$+X+3]=0),g===!0&&(s.fromBufferAttribute(F,j),w[$+X+4]=s.x,w[$+X+5]=s.y,w[$+X+6]=s.z,w[$+X+7]=0),x===!0&&(s.fromBufferAttribute(H,j),w[$+X+8]=s.x,w[$+X+9]=s.y,w[$+X+10]=s.z,w[$+X+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:C,size:new Ye(v,I)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function yg(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Bd=new en,yd=new ro(1,1),kd=new Yr,zd=new Ea,Vd=new jr,Md=[],bd=[],Sd=new Float32Array(16),wd=new Float32Array(9),Td=new Float32Array(4);function _r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Md[s];if(r===void 0&&(r=new Float32Array(s),Md[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hl(n,e){let t=bd[e];t===void 0&&(t=new Int32Array(e),bd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function bg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function Sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function wg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function Tg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;Td.set(i),n.uniformMatrix2fv(this.addr,!1,Td),Nt(t,i)}}function Eg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;wd.set(i),n.uniformMatrix3fv(this.addr,!1,wd),Nt(t,i)}}function Ag(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;Sd.set(i),n.uniformMatrix4fv(this.addr,!1,Sd),Nt(t,i)}}function Cg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function Ig(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function Pg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function Lg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function Ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function Ng(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function Fg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yd.compareFunction=$c,r=yd):r=Bd,t.setTexture2D(e||r,s)}function Og(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zd,s)}function Bg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Vd,s)}function kg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kd,s)}function zg(n){switch(n){case 5126:return Mg;case 35664:return bg;case 35665:return Sg;case 35666:return wg;case 35674:return Tg;case 35675:return Eg;case 35676:return Ag;case 5124:case 35670:return Cg;case 35667:case 35671:return Rg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Dg;case 36295:return Ug;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return kg}}function Vg(n,e){n.uniform1fv(this.addr,e)}function Hg(n,e){let t=_r(e,this.size,2);n.uniform2fv(this.addr,t)}function Gg(n,e){let t=_r(e,this.size,3);n.uniform3fv(this.addr,t)}function Wg(n,e){let t=_r(e,this.size,4);n.uniform4fv(this.addr,t)}function Xg(n,e){let t=_r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qg(n,e){let t=_r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yg(n,e){let t=_r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Zg(n,e){n.uniform1iv(this.addr,e)}function $g(n,e){n.uniform2iv(this.addr,e)}function Jg(n,e){n.uniform3iv(this.addr,e)}function Kg(n,e){n.uniform4iv(this.addr,e)}function jg(n,e){n.uniform1uiv(this.addr,e)}function Qg(n,e){n.uniform2uiv(this.addr,e)}function e1(n,e){n.uniform3uiv(this.addr,e)}function t1(n,e){n.uniform4uiv(this.addr,e)}function n1(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Bd,r[o])}function i1(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zd,r[o])}function s1(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Vd,r[o])}function r1(n,e,t){let i=this.cache,s=e.length,r=Hl(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Nt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kd,r[o])}function o1(n){switch(n){case 5126:return Vg;case 35664:return Hg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return $g;case 35668:case 35672:return Jg;case 35669:case 35673:return Kg;case 5125:return jg;case 36294:return Qg;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}var ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zg(t.type)}},hh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o1(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Ed(n,e){n.seq.push(e),n.map[e.id]=e}function a1(n,e,t){let i=n.name,s=i.length;for(lh.lastIndex=0;;){let r=lh.exec(i),o=lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ed(t,c===void 0?new ch(a,n,e):new hh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new uh(a),Ed(t,h)),t=h}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);a1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ad(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var l1=37297,c1=0;function h1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Cd=new je;function u1(n){ot._getMatrix(Cd,ot.workingColorSpace,n);let e=`mat3( ${Cd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Wr:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+h1(n.getShaderSource(e),a)}else return r}function d1(n,e){let t=u1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function f1(n,e){let t;switch(e){case Wu:t="Linear";break;case Xu:t="Reinhard";break;case qu:t="Cineon";break;case Yu:t="ACESFilmic";break;case $u:t="AgX";break;case Ju:t="Neutral";break;case Zu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new B;function p1(){ot.getLuminanceCoefficients(kl);let n=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function g1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function x1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function So(n){return n!==""}function Id(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _1=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(_1,y1)}var v1=new Map;function y1(n,e){let t=Qe[e];if(t===void 0){let i=v1.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return dh(t)}var M1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(n){return n.replace(M1,b1)}function b1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function S1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===go?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Su?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function w1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gs:case xs:e="ENVMAP_TYPE_CUBE";break;case xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===xs&&(e="ENVMAP_MODE_REFRACTION"),e}function E1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kc:e="ENVMAP_BLENDING_MULTIPLY";break;case Hu:e="ENVMAP_BLENDING_MIX";break;case Gu:e="ENVMAP_BLENDING_ADD";break}return e}function A1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function C1(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=S1(t),c=w1(t),u=T1(t),h=E1(t),d=A1(t),m=m1(t),g=g1(r),x=s.createProgram(),p,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(So).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(So).join(`
`),f.length>0&&(f+=`
`)):(p=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),f=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ti?f1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,d1("linearToOutputTexel",t.outputColorSpace),p1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(So).join(`
`)),o=dh(o),o=Id(o,t),o=Pd(o,t),a=dh(a),a=Id(a,t),a=Pd(a,t),o=Ld(o),a=Ld(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=_+p+o,v=_+f+a,I=Ad(s,s.VERTEX_SHADER,M),w=Ad(s,s.FRAGMENT_SHADER,v);s.attachShader(x,I),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(I)||"",$=s.getShaderInfoLog(w)||"",j=F.trim(),X=H.trim(),le=$.trim(),Z=!0,me=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,w);else{let xe=Rd(s,I,"vertex"),Te=Rd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+j+`
`+xe+`
`+Te)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(X===""||le==="")&&(me=!1);me&&(L.diagnostics={runnable:Z,programLog:j,vertexShader:{log:X,prefix:p},fragmentShader:{log:le,prefix:f}})}s.deleteShader(I),s.deleteShader(w),D=new xr(s,x),b=x1(s,x)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,l1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=w,this}var R1=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ph(e),t.set(e,i)),i}},ph=class{constructor(e){this.id=R1++,this.code=e,this.usedTimes=0}};function I1(n,e,t,i,s,r,o){let a=new Zr,l=new fh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,L,F,H){let $=F.fog,j=H.geometry,X=b.isMeshStandardMaterial?F.environment:null,le=(b.isMeshStandardMaterial?t:e).get(b.envMap||X),Z=le&&le.mapping===xo?le.image.height:null,me=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let xe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Te=xe!==void 0?xe.length:0,ue=0;j.morphAttributes.position!==void 0&&(ue=1),j.morphAttributes.normal!==void 0&&(ue=2),j.morphAttributes.color!==void 0&&(ue=3);let Ee,G,se,O;if(me){let lt=oi[me];Ee=lt.vertexShader,G=lt.fragmentShader}else Ee=b.vertexShader,G=b.fragmentShader,l.update(b),se=l.getVertexShaderID(b),O=l.getFragmentShaderID(b);let z=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),_e=H.isInstancedMesh===!0,he=H.isBatchedMesh===!0,pe=!!b.map,De=!!b.matcap,R=!!le,Ne=!!b.aoMap,Ce=!!b.lightMap,Pe=!!b.bumpMap,Q=!!b.normalMap,oe=!!b.displacementMap,U=!!b.emissiveMap,ge=!!b.metalnessMap,fe=!!b.roughnessMap,Re=b.anisotropy>0,A=b.clearcoat>0,y=b.dispersion>0,V=b.iridescence>0,E=b.sheen>0,N=b.transmission>0,P=Re&&!!b.anisotropyMap,ee=A&&!!b.clearcoatMap,q=A&&!!b.clearcoatNormalMap,J=A&&!!b.clearcoatRoughnessMap,ae=V&&!!b.iridescenceMap,K=V&&!!b.iridescenceThicknessMap,ce=E&&!!b.sheenColorMap,Be=E&&!!b.sheenRoughnessMap,Fe=!!b.specularMap,ye=!!b.specularColorMap,He=!!b.specularIntensityMap,k=N&&!!b.transmissionMap,Se=N&&!!b.thicknessMap,we=!!b.gradientMap,Ue=!!b.alphaMap,be=b.alphaTest>0,de=!!b.alphaHash,Ie=!!b.extensions,Ge=Ti;b.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let ft={shaderID:me,shaderType:b.type,shaderName:b.name,vertexShader:Ee,fragmentShader:G,defines:b.defines,customVertexShaderID:se,customFragmentShaderID:O,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:he,batchingColor:he&&H._colorsTexture!==null,instancing:_e,instancingColor:_e&&H.instanceColor!==null,instancingMorph:_e&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ds,alphaToCoverage:!!b.alphaToCoverage,map:pe,matcap:De,envMap:R,envMapMode:R&&le.mapping,envMapCubeUVHeight:Z,aoMap:Ne,lightMap:Ce,bumpMap:Pe,normalMap:Q,displacementMap:d&&oe,emissiveMap:U,normalMapObjectSpace:Q&&b.normalMapType===ed,normalMapTangentSpace:Q&&b.normalMapType===Zc,metalnessMap:ge,roughnessMap:fe,anisotropy:Re,anisotropyMap:P,clearcoat:A,clearcoatMap:ee,clearcoatNormalMap:q,clearcoatRoughnessMap:J,dispersion:y,iridescence:V,iridescenceMap:ae,iridescenceThicknessMap:K,sheen:E,sheenColorMap:ce,sheenRoughnessMap:Be,specularMap:Fe,specularColorMap:ye,specularIntensityMap:He,transmission:N,transmissionMap:k,thicknessMap:Se,gradientMap:we,opaque:b.transparent===!1&&b.blending===hs&&b.alphaToCoverage===!1,alphaMap:Ue,alphaTest:be,alphaHash:de,combine:b.combine,mapUv:pe&&x(b.map.channel),aoMapUv:Ne&&x(b.aoMap.channel),lightMapUv:Ce&&x(b.lightMap.channel),bumpMapUv:Pe&&x(b.bumpMap.channel),normalMapUv:Q&&x(b.normalMap.channel),displacementMapUv:oe&&x(b.displacementMap.channel),emissiveMapUv:U&&x(b.emissiveMap.channel),metalnessMapUv:ge&&x(b.metalnessMap.channel),roughnessMapUv:fe&&x(b.roughnessMap.channel),anisotropyMapUv:P&&x(b.anisotropyMap.channel),clearcoatMapUv:ee&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:q&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:K&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(b.sheenRoughnessMap.channel),specularMapUv:Fe&&x(b.specularMap.channel),specularColorMapUv:ye&&x(b.specularColorMap.channel),specularIntensityMapUv:He&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:Se&&x(b.thicknessMap.channel),alphaMapUv:Ue&&x(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Q||Re),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!j.attributes.uv&&(pe||Ue),fog:!!$,useFog:b.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:re,skinning:H.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:ue,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:pe&&b.map.isVideoTexture===!0&&ot.getTransfer(b.map.colorSpace)===mt,decodeVideoTextureEmissive:U&&b.emissiveMap.isVideoTexture===!0&&ot.getTransfer(b.emissiveMap.colorSpace)===mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zt,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ie&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&b.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function f(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(_(S,b),M(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let S=g[b.type],L;if(S){let F=oi[S];L=ud.clone(F.uniforms)}else L=b.uniforms;return L}function I(b,S){let L;for(let F=0,H=u.length;F<H;F++){let $=u[F];if($.cacheKey===S){L=$,++L.usedTimes;break}}return L===void 0&&(L=new C1(n,S,b,r),u.push(L)),L}function w(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function C(b){l.remove(b)}function D(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:v,acquireProgram:I,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:D}}function P1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function L1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ud(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,m,g,x,p){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:m,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=x,f.group=p),e++,f}function a(h,d,m,g,x,p){let f=o(h,d,m,g,x,p);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):t.push(f)}function l(h,d,m,g,x,p){let f=o(h,d,m,g,x,p);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||L1),i.length>1&&i.sort(d||Ud),s.length>1&&s.sort(d||Ud)}function u(){for(let h=e,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function D1(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Nd,n.set(i,[o])):s>=r.length?(o=new Nd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function U1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Xe};break;case"SpotLight":t={position:new B,direction:new B,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function N1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var F1=0;function O1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function B1(n){let e=new U1,t=N1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new ut,o=new ut;function a(c){let u=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,x=0,p=0,f=0,_=0,M=0,v=0,I=0,w=0,C=0;c.sort(O1);for(let b=0,S=c.length;b<S;b++){let L=c[b],F=L.color,H=L.intensity,$=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*H,h+=F.g*H,d+=F.b*H;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],H);C++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let le=L.shadow,Z=t.get(L);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=j,i.directionalShadowMatrix[m]=L.shadow.matrix,_++}i.directional[m]=X,m++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(F).multiplyScalar(H),X.distance=$,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[x]=X;let le=L.shadow;if(L.map&&(i.spotLightMap[I]=L.map,I++,le.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[x]=le.matrix,L.castShadow){let Z=t.get(L);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=j,v++}x++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(F).multiplyScalar(H),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[p]=X,p++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let le=L.shadow,Z=t.get(L);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,Z.shadowCameraNear=le.camera.near,Z.shadowCameraFar=le.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=X,g++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(H),X.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[f]=X,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let D=i.hash;(D.directionalLength!==m||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==p||D.hemiLength!==f||D.numDirectionalShadows!==_||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==I||D.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+I-w,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,D.directionalLength=m,D.pointLength=g,D.spotLength=x,D.rectAreaLength=p,D.hemiLength=f,D.numDirectionalShadows=_,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=I,D.numLightProbes=C,i.version=F1++)}function l(c,u){let h=0,d=0,m=0,g=0,x=0,p=u.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let M=c[f];if(M.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),h++}else if(M.isSpotLight){let v=i.spot[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Fd(n){let e=new B1(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function k1(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Fd(n),e.set(s,[a])):r>=o.length?(a=new Fd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V1=`uniform sampler2D shadow_pass;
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
}`;function H1(n,e,t){let i=new ar,s=new Ye,r=new Ye,o=new yt,a=new Ua({depthPacking:Qu}),l=new Na,c={},u=t.maxTextureSize,h={[On]:tn,[tn]:On,[zt]:zt},d=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:z1,fragmentShader:V1}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let f=this.type;this.render=function(w,C,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(wi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=f!==ri&&this.type===ri,$=f===ri&&this.type!==ri;for(let j=0,X=w.length;j<X;j++){let le=w[j],Z=le.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let me=Z.getFrameExtents();if(s.multiply(me),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/me.x),s.x=r.x*me.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/me.y),s.y=r.y*me.y,Z.mapSize.y=r.y)),Z.map===null||H===!0||$===!0){let Te=this.type!==ri?{minFilter:cn,magFilter:cn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new jn(s.x,s.y,Te),Z.map.texture.name=le.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let xe=Z.getViewportCount();for(let Te=0;Te<xe;Te++){let ue=Z.getViewport(Te);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),F.viewport(o),Z.updateMatrices(le,Te),i=Z.getFrustum(),v(C,D,Z.camera,le,this.type)}Z.isPointLightShadow!==!0&&this.type===ri&&_(Z,D),Z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(b,S,L)};function _(w,C){let D=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new jn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,D,d,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,D,m,x,null)}function M(w,C,D,b){let S=null,L=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)S=L;else if(S=D.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let F=S.uuid,H=C.uuid,$=c[F];$===void 0&&($={},c[F]=$);let j=$[H];j===void 0&&(j=S.clone(),$[H]=j,C.addEventListener("dispose",I)),S=j}if(S.visible=C.visible,S.wireframe=C.wireframe,b===ri?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=n.properties.get(S);F.light=D}return S}function v(w,C,D,b,S){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ri)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let H=e.update(w),$=w.material;if(Array.isArray($)){let j=H.groups;for(let X=0,le=j.length;X<le;X++){let Z=j[X],me=$[Z.materialIndex];if(me&&me.visible){let xe=M(w,me,b,S);w.onBeforeShadow(n,w,C,D,H,xe,Z),n.renderBufferDirect(D,null,H,xe,w,Z),w.onAfterShadow(n,w,C,D,H,xe,Z)}}}else if($.visible){let j=M(w,$,b,S);w.onBeforeShadow(n,w,C,D,H,j,null),n.renderBufferDirect(D,null,H,j,w,null),w.onAfterShadow(n,w,C,D,H,j,null)}}let F=w.children;for(let H=0,$=F.length;H<$;H++)v(F[H],C,D,b,S)}function I(w){w.target.removeEventListener("dispose",I);for(let D in c){let b=c[D],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var G1={[qa]:Ya,[Za]:Ka,[$a]:ja,[us]:Ja,[Ya]:qa,[Ka]:Za,[ja]:$a,[Ja]:us};function W1(n,e){function t(){let k=!1,Se=new yt,we=null,Ue=new yt(0,0,0,0);return{setMask:function(be){we!==be&&!k&&(n.colorMask(be,be,be,be),we=be)},setLocked:function(be){k=be},setClear:function(be,de,Ie,Ge,ft){ft===!0&&(be*=Ge,de*=Ge,Ie*=Ge),Se.set(be,de,Ie,Ge),Ue.equals(Se)===!1&&(n.clearColor(be,de,Ie,Ge),Ue.copy(Se))},reset:function(){k=!1,we=null,Ue.set(-1,0,0,0)}}}function i(){let k=!1,Se=!1,we=null,Ue=null,be=null;return{setReversed:function(de){if(Se!==de){let Ie=e.get("EXT_clip_control");de?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),Se=de;let Ge=be;be=null,this.setClear(Ge)}},getReversed:function(){return Se},setTest:function(de){de?z(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(de){we!==de&&!k&&(n.depthMask(de),we=de)},setFunc:function(de){if(Se&&(de=G1[de]),Ue!==de){switch(de){case qa:n.depthFunc(n.NEVER);break;case Ya:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case us:n.depthFunc(n.LEQUAL);break;case $a:n.depthFunc(n.EQUAL);break;case Ja:n.depthFunc(n.GEQUAL);break;case Ka:n.depthFunc(n.GREATER);break;case ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=de}},setLocked:function(de){k=de},setClear:function(de){be!==de&&(Se&&(de=1-de),n.clearDepth(de),be=de)},reset:function(){k=!1,we=null,Ue=null,be=null,Se=!1}}}function s(){let k=!1,Se=null,we=null,Ue=null,be=null,de=null,Ie=null,Ge=null,ft=null;return{setTest:function(lt){k||(lt?z(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(lt){Se!==lt&&!k&&(n.stencilMask(lt),Se=lt)},setFunc:function(lt,Pn,dn){(we!==lt||Ue!==Pn||be!==dn)&&(n.stencilFunc(lt,Pn,dn),we=lt,Ue=Pn,be=dn)},setOp:function(lt,Pn,dn){(de!==lt||Ie!==Pn||Ge!==dn)&&(n.stencilOp(lt,Pn,dn),de=lt,Ie=Pn,Ge=dn)},setLocked:function(lt){k=lt},setClear:function(lt){ft!==lt&&(n.clearStencil(lt),ft=lt)},reset:function(){k=!1,Se=null,we=null,Ue=null,be=null,de=null,Ie=null,Ge=null,ft=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,_=null,M=null,v=null,I=null,w=null,C=new Xe(0,0,0),D=0,b=!1,S=null,L=null,F=null,H=null,$=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,le=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=le>=1):Z.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=le>=2);let me=null,xe={},Te=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),Ee=new yt().fromArray(Te),G=new yt().fromArray(ue);function se(k,Se,we,Ue){let be=new Uint8Array(4),de=n.createTexture();n.bindTexture(k,de),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<we;Ie++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(Se+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return de}let O={};O[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(us),Pe(!1),Q(Fc),z(n.CULL_FACE),Ne(wi);function z(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function re(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function _e(k,Se){return h[k]!==Se?(n.bindFramebuffer(k,Se),h[k]=Se,k===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Se),k===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function he(k,Se){let we=m,Ue=!1;if(k){we=d.get(Se),we===void 0&&(we=[],d.set(Se,we));let be=k.textures;if(we.length!==be.length||we[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ie=be.length;de<Ie;de++)we[de]=n.COLOR_ATTACHMENT0+de;we.length=be.length,Ue=!0}}else we[0]!==n.BACK&&(we[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(we)}function pe(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let De={[Vi]:n.FUNC_ADD,[Tu]:n.FUNC_SUBTRACT,[Eu]:n.FUNC_REVERSE_SUBTRACT};De[Au]=n.MIN,De[Cu]=n.MAX;let R={[Ru]:n.ZERO,[Iu]:n.ONE,[Pu]:n.SRC_COLOR,[_a]:n.SRC_ALPHA,[Ou]:n.SRC_ALPHA_SATURATE,[Nu]:n.DST_COLOR,[Du]:n.DST_ALPHA,[Lu]:n.ONE_MINUS_SRC_COLOR,[va]:n.ONE_MINUS_SRC_ALPHA,[Fu]:n.ONE_MINUS_DST_COLOR,[Uu]:n.ONE_MINUS_DST_ALPHA,[Bu]:n.CONSTANT_COLOR,[ku]:n.ONE_MINUS_CONSTANT_COLOR,[zu]:n.CONSTANT_ALPHA,[Vu]:n.ONE_MINUS_CONSTANT_ALPHA};function Ne(k,Se,we,Ue,be,de,Ie,Ge,ft,lt){if(k===wi){x===!0&&(re(n.BLEND),x=!1);return}if(x===!1&&(z(n.BLEND),x=!0),k!==wu){if(k!==p||lt!==b){if((f!==Vi||v!==Vi)&&(n.blendEquation(n.FUNC_ADD),f=Vi,v=Vi),lt)switch(k){case hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hn:n.blendFunc(n.ONE,n.ONE);break;case Oc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,M=null,I=null,w=null,C.set(0,0,0),D=0,p=k,b=lt}return}be=be||Se,de=de||we,Ie=Ie||Ue,(Se!==f||be!==v)&&(n.blendEquationSeparate(De[Se],De[be]),f=Se,v=be),(we!==_||Ue!==M||de!==I||Ie!==w)&&(n.blendFuncSeparate(R[we],R[Ue],R[de],R[Ie]),_=we,M=Ue,I=de,w=Ie),(Ge.equals(C)===!1||ft!==D)&&(n.blendColor(Ge.r,Ge.g,Ge.b,ft),C.copy(Ge),D=ft),p=k,b=!1}function Ce(k,Se){k.side===zt?re(n.CULL_FACE):z(n.CULL_FACE);let we=k.side===tn;Se&&(we=!we),Pe(we),k.blending===hs&&k.transparent===!1?Ne(wi):Ne(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ue=k.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),U(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(k){S!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),S=k)}function Q(k){k!==Mu?(z(n.CULL_FACE),k!==L&&(k===Fc?n.cullFace(n.BACK):k===bu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),L=k}function oe(k){k!==F&&(X&&n.lineWidth(k),F=k)}function U(k,Se,we){k?(z(n.POLYGON_OFFSET_FILL),(H!==Se||$!==we)&&(n.polygonOffset(Se,we),H=Se,$=we)):re(n.POLYGON_OFFSET_FILL)}function ge(k){k?z(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function fe(k){k===void 0&&(k=n.TEXTURE0+j-1),me!==k&&(n.activeTexture(k),me=k)}function Re(k,Se,we){we===void 0&&(me===null?we=n.TEXTURE0+j-1:we=me);let Ue=xe[we];Ue===void 0&&(Ue={type:void 0,texture:void 0},xe[we]=Ue),(Ue.type!==k||Ue.texture!==Se)&&(me!==we&&(n.activeTexture(we),me=we),n.bindTexture(k,Se||O[k]),Ue.type=k,Ue.texture=Se)}function A(){let k=xe[me];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function E(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function N(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function P(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(k){Ee.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Ee.copy(k))}function Be(k){G.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),G.copy(k))}function Fe(k,Se){let we=c.get(Se);we===void 0&&(we=new WeakMap,c.set(Se,we));let Ue=we.get(k);Ue===void 0&&(Ue=n.getUniformBlockIndex(Se,k.name),we.set(k,Ue))}function ye(k,Se){let Ue=c.get(Se).get(k);l.get(Se)!==Ue&&(n.uniformBlockBinding(Se,Ue,k.__bindingPointIndex),l.set(Se,Ue))}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},me=null,xe={},h={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,_=null,M=null,v=null,I=null,w=null,C=new Xe(0,0,0),D=0,b=!1,S=null,L=null,F=null,H=null,$=null,Ee.set(0,0,n.canvas.width,n.canvas.height),G.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:re,bindFramebuffer:_e,drawBuffers:he,useProgram:pe,setBlending:Ne,setMaterial:Ce,setFlipSided:Pe,setCullFace:Q,setLineWidth:oe,setPolygonOffset:U,setScissorTest:ge,activeTexture:fe,bindTexture:Re,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:ae,texImage3D:K,updateUBOMapping:Fe,uniformBlockBinding:ye,texStorage2D:q,texStorage3D:J,texSubImage2D:E,texSubImage3D:N,compressedTexSubImage2D:P,compressedTexSubImage3D:ee,scissor:ce,viewport:Be,reset:He}}function X1(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return m?new OffscreenCanvas(A,y):qr("canvas")}function x(A,y,V){let E=1,N=Re(A);if((N.width>V||N.height>V)&&(E=V/Math.max(N.width,N.height)),E<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let P=Math.floor(E*N.width),ee=Math.floor(E*N.height);h===void 0&&(h=g(P,ee));let q=y?g(P,ee):h;return q.width=P,q.height=ee,q.getContext("2d").drawImage(A,0,0,P,ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+P+"x"+ee+")."),q}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),A;return A}function p(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(A,y,V,E,N=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let P=y;if(y===n.RED&&(V===n.FLOAT&&(P=n.R32F),V===n.HALF_FLOAT&&(P=n.R16F),V===n.UNSIGNED_BYTE&&(P=n.R8)),y===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(P=n.R8UI),V===n.UNSIGNED_SHORT&&(P=n.R16UI),V===n.UNSIGNED_INT&&(P=n.R32UI),V===n.BYTE&&(P=n.R8I),V===n.SHORT&&(P=n.R16I),V===n.INT&&(P=n.R32I)),y===n.RG&&(V===n.FLOAT&&(P=n.RG32F),V===n.HALF_FLOAT&&(P=n.RG16F),V===n.UNSIGNED_BYTE&&(P=n.RG8)),y===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(P=n.RG8UI),V===n.UNSIGNED_SHORT&&(P=n.RG16UI),V===n.UNSIGNED_INT&&(P=n.RG32UI),V===n.BYTE&&(P=n.RG8I),V===n.SHORT&&(P=n.RG16I),V===n.INT&&(P=n.RG32I)),y===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(P=n.RGB8UI),V===n.UNSIGNED_SHORT&&(P=n.RGB16UI),V===n.UNSIGNED_INT&&(P=n.RGB32UI),V===n.BYTE&&(P=n.RGB8I),V===n.SHORT&&(P=n.RGB16I),V===n.INT&&(P=n.RGB32I)),y===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(P=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(P=n.RGBA16UI),V===n.UNSIGNED_INT&&(P=n.RGBA32UI),V===n.BYTE&&(P=n.RGBA8I),V===n.SHORT&&(P=n.RGBA16I),V===n.INT&&(P=n.RGBA32I)),y===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(P=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(P=n.R11F_G11F_B10F)),y===n.RGBA){let ee=N?Wr:ot.getTransfer(E);V===n.FLOAT&&(P=n.RGBA32F),V===n.HALF_FLOAT&&(P=n.RGBA16F),V===n.UNSIGNED_BYTE&&(P=ee===mt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(P=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(P=n.RGB5_A1)}return(P===n.R16F||P===n.R32F||P===n.RG16F||P===n.RG32F||P===n.RGBA16F||P===n.RGBA32F)&&e.get("EXT_color_buffer_float"),P}function v(A,y){let V;return A?y===null||y===qi||y===fr?V=n.DEPTH24_STENCIL8:y===Gn?V=n.DEPTH32F_STENCIL8:y===ur&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===qi||y===fr?V=n.DEPTH_COMPONENT24:y===Gn?V=n.DEPTH_COMPONENT32F:y===ur&&(V=n.DEPTH_COMPONENT16),V}function I(A,y){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==cn&&A.minFilter!==Bn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function w(A){let y=A.target;y.removeEventListener("dispose",w),D(y),y.isVideoTexture&&u.delete(y)}function C(A){let y=A.target;y.removeEventListener("dispose",C),S(y)}function D(A){let y=i.get(A);if(y.__webglInit===void 0)return;let V=A.source,E=d.get(V);if(E){let N=E[y.__cacheKey];N.usedTimes--,N.usedTimes===0&&b(A),Object.keys(E).length===0&&d.delete(V)}i.remove(A)}function b(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let V=A.source,E=d.get(V);delete E[y.__cacheKey],o.memory.textures--}function S(A){let y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(y.__webglFramebuffer[E]))for(let N=0;N<y.__webglFramebuffer[E].length;N++)n.deleteFramebuffer(y.__webglFramebuffer[E][N]);else n.deleteFramebuffer(y.__webglFramebuffer[E]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[E])}else{if(Array.isArray(y.__webglFramebuffer))for(let E=0;E<y.__webglFramebuffer.length;E++)n.deleteFramebuffer(y.__webglFramebuffer[E]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let E=0;E<y.__webglColorRenderbuffer.length;E++)y.__webglColorRenderbuffer[E]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[E]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let V=A.textures;for(let E=0,N=V.length;E<N;E++){let P=i.get(V[E]);P.__webglTexture&&(n.deleteTexture(P.__webglTexture),o.memory.textures--),i.remove(V[E])}i.remove(A)}let L=0;function F(){L=0}function H(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function $(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function j(A,y){let V=i.get(A);if(A.isVideoTexture&&ge(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let E=A.image;if(E===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(E.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(V,A,y);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+y)}function X(A,y){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){O(V,A,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+y)}function le(A,y){let V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){O(V,A,y);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+y)}function Z(A,y){let V=i.get(A);if(A.version>0&&V.__version!==A.version){z(V,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+y)}let me={[ya]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[Ma]:n.MIRRORED_REPEAT},xe={[cn]:n.NEAREST,[Ku]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[tl]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Te={[td]:n.NEVER,[ad]:n.ALWAYS,[nd]:n.LESS,[$c]:n.LEQUAL,[id]:n.EQUAL,[od]:n.GEQUAL,[sd]:n.GREATER,[rd]:n.NOTEQUAL};function ue(A,y){if(y.type===Gn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Bn||y.magFilter===tl||y.magFilter===_o||y.magFilter===Xi||y.minFilter===Bn||y.minFilter===tl||y.minFilter===_o||y.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,me[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,me[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,me[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,xe[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,xe[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Te[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===cn||y.minFilter!==_o&&y.minFilter!==Xi||y.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ee(A,y){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",w));let E=y.source,N=d.get(E);N===void 0&&(N={},d.set(E,N));let P=$(y);if(P!==A.__cacheKey){N[P]===void 0&&(N[P]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),N[P].usedTimes++;let ee=N[A.__cacheKey];ee!==void 0&&(N[A.__cacheKey].usedTimes--,ee.usedTimes===0&&b(y)),A.__cacheKey=P,A.__webglTexture=N[P].texture}return V}function G(A,y,V){return Math.floor(Math.floor(A/V)/y)}function se(A,y,V,E){let P=A.updateRanges;if(P.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,V,E,y.data);else{P.sort((K,ce)=>K.start-ce.start);let ee=0;for(let K=1;K<P.length;K++){let ce=P[ee],Be=P[K],Fe=ce.start+ce.count,ye=G(Be.start,y.width,4),He=G(ce.start,y.width,4);Be.start<=Fe+1&&ye===He&&G(Be.start+Be.count-1,y.width,4)===ye?ce.count=Math.max(ce.count,Be.start+Be.count-ce.start):(++ee,P[ee]=Be)}P.length=ee+1;let q=n.getParameter(n.UNPACK_ROW_LENGTH),J=n.getParameter(n.UNPACK_SKIP_PIXELS),ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let K=0,ce=P.length;K<ce;K++){let Be=P[K],Fe=Math.floor(Be.start/4),ye=Math.ceil(Be.count/4),He=Fe%y.width,k=Math.floor(Fe/y.width),Se=ye,we=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,He),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,He,k,Se,we,V,E,y.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,q),n.pixelStorei(n.UNPACK_SKIP_PIXELS,J),n.pixelStorei(n.UNPACK_SKIP_ROWS,ae)}}function O(A,y,V){let E=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(E=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(E=n.TEXTURE_3D);let N=Ee(A,y),P=y.source;t.bindTexture(E,A.__webglTexture,n.TEXTURE0+V);let ee=i.get(P);if(P.version!==ee.__version||N===!0){t.activeTexture(n.TEXTURE0+V);let q=ot.getPrimaries(ot.workingColorSpace),J=y.colorSpace===Ei?null:ot.getPrimaries(y.colorSpace),ae=y.colorSpace===Ei||q===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let K=x(y.image,!1,s.maxTextureSize);K=fe(y,K);let ce=r.convert(y.format,y.colorSpace),Be=r.convert(y.type),Fe=M(y.internalFormat,ce,Be,y.colorSpace,y.isVideoTexture);ue(E,y);let ye,He=y.mipmaps,k=y.isVideoTexture!==!0,Se=ee.__version===void 0||N===!0,we=P.dataReady,Ue=I(y,K);if(y.isDepthTexture)Fe=v(y.format===pr,y.type),Se&&(k?t.texStorage2D(n.TEXTURE_2D,1,Fe,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,Fe,K.width,K.height,0,ce,Be,null));else if(y.isDataTexture)if(He.length>0){k&&Se&&t.texStorage2D(n.TEXTURE_2D,Ue,Fe,He[0].width,He[0].height);for(let be=0,de=He.length;be<de;be++)ye=He[be],k?we&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,ye.width,ye.height,ce,Be,ye.data):t.texImage2D(n.TEXTURE_2D,be,Fe,ye.width,ye.height,0,ce,Be,ye.data);y.generateMipmaps=!1}else k?(Se&&t.texStorage2D(n.TEXTURE_2D,Ue,Fe,K.width,K.height),we&&se(y,K,ce,Be)):t.texImage2D(n.TEXTURE_2D,0,Fe,K.width,K.height,0,ce,Be,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){k&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Fe,He[0].width,He[0].height,K.depth);for(let be=0,de=He.length;be<de;be++)if(ye=He[be],y.format!==Tn)if(ce!==null)if(k){if(we)if(y.layerUpdates.size>0){let Ie=nh(ye.width,ye.height,y.format,y.type);for(let Ge of y.layerUpdates){let ft=ye.data.subarray(Ge*Ie/ye.data.BYTES_PER_ELEMENT,(Ge+1)*Ie/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,Ge,ye.width,ye.height,1,ce,ft)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,ye.width,ye.height,K.depth,ce,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,Fe,ye.width,ye.height,K.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,ye.width,ye.height,K.depth,ce,Be,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,Fe,ye.width,ye.height,K.depth,0,ce,Be,ye.data)}else{k&&Se&&t.texStorage2D(n.TEXTURE_2D,Ue,Fe,He[0].width,He[0].height);for(let be=0,de=He.length;be<de;be++)ye=He[be],y.format!==Tn?ce!==null?k?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,ye.width,ye.height,ce,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,be,Fe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?we&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,ye.width,ye.height,ce,Be,ye.data):t.texImage2D(n.TEXTURE_2D,be,Fe,ye.width,ye.height,0,ce,Be,ye.data)}else if(y.isDataArrayTexture)if(k){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Fe,K.width,K.height,K.depth),we)if(y.layerUpdates.size>0){let be=nh(K.width,K.height,y.format,y.type);for(let de of y.layerUpdates){let Ie=K.data.subarray(de*be/K.data.BYTES_PER_ELEMENT,(de+1)*be/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,K.width,K.height,1,ce,Be,Ie)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ce,Be,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,K.width,K.height,K.depth,0,ce,Be,K.data);else if(y.isData3DTexture)k?(Se&&t.texStorage3D(n.TEXTURE_3D,Ue,Fe,K.width,K.height,K.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ce,Be,K.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,K.width,K.height,K.depth,0,ce,Be,K.data);else if(y.isFramebufferTexture){if(Se)if(k)t.texStorage2D(n.TEXTURE_2D,Ue,Fe,K.width,K.height);else{let be=K.width,de=K.height;for(let Ie=0;Ie<Ue;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Fe,be,de,0,ce,Be,null),be>>=1,de>>=1}}else if(He.length>0){if(k&&Se){let be=Re(He[0]);t.texStorage2D(n.TEXTURE_2D,Ue,Fe,be.width,be.height)}for(let be=0,de=He.length;be<de;be++)ye=He[be],k?we&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,ce,Be,ye):t.texImage2D(n.TEXTURE_2D,be,Fe,ce,Be,ye);y.generateMipmaps=!1}else if(k){if(Se){let be=Re(K);t.texStorage2D(n.TEXTURE_2D,Ue,Fe,be.width,be.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,Be,K)}else t.texImage2D(n.TEXTURE_2D,0,Fe,ce,Be,K);p(y)&&f(E),ee.__version=P.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function z(A,y,V){if(y.image.length!==6)return;let E=Ee(A,y),N=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let P=i.get(N);if(N.version!==P.__version||E===!0){t.activeTexture(n.TEXTURE0+V);let ee=ot.getPrimaries(ot.workingColorSpace),q=y.colorSpace===Ei?null:ot.getPrimaries(y.colorSpace),J=y.colorSpace===Ei||ee===q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ae=y.isCompressedTexture||y.image[0].isCompressedTexture,K=y.image[0]&&y.image[0].isDataTexture,ce=[];for(let de=0;de<6;de++)!ae&&!K?ce[de]=x(y.image[de],!0,s.maxCubemapSize):ce[de]=K?y.image[de].image:y.image[de],ce[de]=fe(y,ce[de]);let Be=ce[0],Fe=r.convert(y.format,y.colorSpace),ye=r.convert(y.type),He=M(y.internalFormat,Fe,ye,y.colorSpace),k=y.isVideoTexture!==!0,Se=P.__version===void 0||E===!0,we=N.dataReady,Ue=I(y,Be);ue(n.TEXTURE_CUBE_MAP,y);let be;if(ae){k&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,He,Be.width,Be.height);for(let de=0;de<6;de++){be=ce[de].mipmaps;for(let Ie=0;Ie<be.length;Ie++){let Ge=be[Ie];y.format!==Tn?Fe!==null?k?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,0,0,Ge.width,Ge.height,Fe,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,He,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,0,0,Ge.width,Ge.height,Fe,ye,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,He,Ge.width,Ge.height,0,Fe,ye,Ge.data)}}}else{if(be=y.mipmaps,k&&Se){be.length>0&&Ue++;let de=Re(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,He,de.width,de.height)}for(let de=0;de<6;de++)if(K){k?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ce[de].width,ce[de].height,Fe,ye,ce[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,He,ce[de].width,ce[de].height,0,Fe,ye,ce[de].data);for(let Ie=0;Ie<be.length;Ie++){let ft=be[Ie].image[de].image;k?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,0,0,ft.width,ft.height,Fe,ye,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,He,ft.width,ft.height,0,Fe,ye,ft.data)}}else{k?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Fe,ye,ce[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,He,Fe,ye,ce[de]);for(let Ie=0;Ie<be.length;Ie++){let Ge=be[Ie];k?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,0,0,Fe,ye,Ge.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,He,Fe,ye,Ge.image[de])}}}p(y)&&f(n.TEXTURE_CUBE_MAP),P.__version=N.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function re(A,y,V,E,N,P){let ee=r.convert(V.format,V.colorSpace),q=r.convert(V.type),J=M(V.internalFormat,ee,q,V.colorSpace),ae=i.get(y),K=i.get(V);if(K.__renderTarget=y,!ae.__hasExternalTextures){let ce=Math.max(1,y.width>>P),Be=Math.max(1,y.height>>P);N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?t.texImage3D(N,P,J,ce,Be,y.depth,0,ee,q,null):t.texImage2D(N,P,J,ce,Be,0,ee,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),U(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,E,N,K.__webglTexture,0,oe(y)):(N===n.TEXTURE_2D||N>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&N<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,E,N,K.__webglTexture,P),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(A,y,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let E=y.depthTexture,N=E&&E.isDepthTexture?E.type:null,P=v(y.stencilBuffer,N),ee=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=oe(y);U(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,q,P,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,q,P,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,P,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,A)}else{let E=y.textures;for(let N=0;N<E.length;N++){let P=E[N],ee=r.convert(P.format,P.colorSpace),q=r.convert(P.type),J=M(P.internalFormat,ee,q,P.colorSpace),ae=oe(y);V&&U(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,J,y.width,y.height):U(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,J,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let E=i.get(y.depthTexture);E.__renderTarget=y,(!E.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),j(y.depthTexture,0);let N=E.__webglTexture,P=oe(y);if(y.depthTexture.format===tr)U(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,N,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,N,0);else if(y.depthTexture.format===pr)U(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,N,0,P):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,N,0);else throw new Error("Unknown depthTexture format")}function pe(A){let y=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let E=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),E){let N=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,E.removeEventListener("dispose",N)};E.addEventListener("dispose",N),y.__depthDisposeCallback=N}y.__boundDepthTexture=E}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let E=A.texture.mipmaps;E&&E.length>0?he(y.__webglFramebuffer[0],A):he(y.__webglFramebuffer,A)}else if(V){y.__webglDepthbuffer=[];for(let E=0;E<6;E++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[E]),y.__webglDepthbuffer[E]===void 0)y.__webglDepthbuffer[E]=n.createRenderbuffer(),_e(y.__webglDepthbuffer[E],A,!1);else{let N=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=y.__webglDepthbuffer[E];n.bindRenderbuffer(n.RENDERBUFFER,P),n.framebufferRenderbuffer(n.FRAMEBUFFER,N,n.RENDERBUFFER,P)}}else{let E=A.texture.mipmaps;if(E&&E.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),_e(y.__webglDepthbuffer,A,!1);else{let N=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,P=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,P),n.framebufferRenderbuffer(n.FRAMEBUFFER,N,n.RENDERBUFFER,P)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(A,y,V){let E=i.get(A);y!==void 0&&re(E.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&pe(A)}function R(A){let y=A.texture,V=i.get(A),E=i.get(y);A.addEventListener("dispose",C);let N=A.textures,P=A.isWebGLCubeRenderTarget===!0,ee=N.length>1;if(ee||(E.__webglTexture===void 0&&(E.__webglTexture=n.createTexture()),E.__version=y.version,o.memory.textures++),P){V.__webglFramebuffer=[];for(let q=0;q<6;q++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[q]=[];for(let J=0;J<y.mipmaps.length;J++)V.__webglFramebuffer[q][J]=n.createFramebuffer()}else V.__webglFramebuffer[q]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let q=0;q<y.mipmaps.length;q++)V.__webglFramebuffer[q]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ee)for(let q=0,J=N.length;q<J;q++){let ae=i.get(N[q]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&U(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let q=0;q<N.length;q++){let J=N[q];V.__webglColorRenderbuffer[q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[q]);let ae=r.convert(J.format,J.colorSpace),K=r.convert(J.type),ce=M(J.internalFormat,ae,K,J.colorSpace,A.isXRRenderTarget===!0),Be=oe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,ce,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+q,n.RENDERBUFFER,V.__webglColorRenderbuffer[q])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(P){t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture),ue(n.TEXTURE_CUBE_MAP,y);for(let q=0;q<6;q++)if(y.mipmaps&&y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)re(V.__webglFramebuffer[q][J],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else re(V.__webglFramebuffer[q],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);p(y)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){for(let q=0,J=N.length;q<J;q++){let ae=N[q],K=i.get(ae),ce=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,K.__webglTexture),ue(ce,ae),re(V.__webglFramebuffer,A,ae,n.COLOR_ATTACHMENT0+q,ce,0),p(ae)&&f(ce)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,E.__webglTexture),ue(q,y),y.mipmaps&&y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)re(V.__webglFramebuffer[J],A,y,n.COLOR_ATTACHMENT0,q,J);else re(V.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,q,0);p(y)&&f(q),t.unbindTexture()}A.depthBuffer&&pe(A)}function Ne(A){let y=A.textures;for(let V=0,E=y.length;V<E;V++){let N=y[V];if(p(N)){let P=_(A),ee=i.get(N).__webglTexture;t.bindTexture(P,ee),f(P),t.unbindTexture()}}}let Ce=[],Pe=[];function Q(A){if(A.samples>0){if(U(A)===!1){let y=A.textures,V=A.width,E=A.height,N=n.COLOR_BUFFER_BIT,P=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=i.get(A),q=y.length>1;if(q)for(let ae=0;ae<y.length;ae++)t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer);let J=A.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let ae=0;ae<y.length;ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(N|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(N|=n.STENCIL_BUFFER_BIT)),q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ee.__webglColorRenderbuffer[ae]);let K=i.get(y[ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0)}n.blitFramebuffer(0,0,V,E,0,0,V,E,N,n.NEAREST),l===!0&&(Ce.length=0,Pe.length=0,Ce.push(n.COLOR_ATTACHMENT0+ae),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ce.push(P),Pe.push(P),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),q)for(let ae=0;ae<y.length;ae++){t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,ee.__webglColorRenderbuffer[ae]);let K=i.get(y[ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,K,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function oe(A){return Math.min(s.maxSamples,A.samples)}function U(A){let y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ge(A){let y=o.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function fe(A,y){let V=A.colorSpace,E=A.format,N=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==ds&&V!==Ei&&(ot.getTransfer(V)===mt?(E!==Tn||N!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function Re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=le,this.setTextureCube=Z,this.rebindTextures=De,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=U}function q1(n,e){function t(i,s=Ei){let r,o=ot.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vc)return n.BYTE;if(i===Hc)return n.SHORT;if(i===ur)return n.UNSIGNED_SHORT;if(i===nl)return n.INT;if(i===qi)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===dr)return n.HALF_FLOAT;if(i===Xc)return n.ALPHA;if(i===qc)return n.RGB;if(i===Tn)return n.RGBA;if(i===tr)return n.DEPTH_COMPONENT;if(i===pr)return n.DEPTH_STENCIL;if(i===rl)return n.RED;if(i===ol)return n.RED_INTEGER;if(i===Yc)return n.RG;if(i===al)return n.RG_INTEGER;if(i===ll)return n.RGBA_INTEGER;if(i===vo||i===yo||i===Mo||i===bo)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cl||i===hl||i===ul||i===dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fl||i===pl||i===ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fl||i===pl)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ml)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gl||i===xl||i===_l||i===vl||i===yl||i===Ml||i===bl||i===Sl||i===wl||i===Tl||i===El||i===Al||i===Cl||i===Rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===El)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Il||i===Pl||i===Ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Il)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dl||i===Ul||i===Nl||i===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z1=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Lt({vertexShader:Y1,fragmentShader:Z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new _n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends bi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new mh,f={},_=t.getContextAttributes(),M=null,v=null,I=[],w=[],C=new Ye,D=null,b=new qt;b.viewport=new yt;let S=new qt;S.viewport=new yt;let L=[b,S],F=new Xa,H=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let z=I[O];return z===void 0&&(z=new or,I[O]=z),z.getTargetRaySpace()},this.getControllerGrip=function(O){let z=I[O];return z===void 0&&(z=new or,I[O]=z),z.getGripSpace()},this.getHand=function(O){let z=I[O];return z===void 0&&(z=new or,I[O]=z),z.getHandSpace()};function j(O){let z=w.indexOf(O.inputSource);if(z===-1)return;let re=I[z];re!==void 0&&(re.update(O.inputSource,O.frame,c||o),re.dispatchEvent({type:O.type,data:O.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",le);for(let O=0;O<I.length;O++){let z=w[O];z!==null&&(w[O]=null,I[O].disconnect(z))}H=null,$=null,p.reset();for(let O in f)delete f[O];e.setRenderTarget(M),m=null,d=null,h=null,s=null,v=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",le),_.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,_e=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=_.stencil?pr:tr,_e=_.stencil?fr:qi);let pe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new jn(d.textureWidth,d.textureHeight,{format:Tn,type:Hn,depthTexture:new ro(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new jn(m.framebufferWidth,m.framebufferHeight,{format:Tn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function le(O){for(let z=0;z<O.removed.length;z++){let re=O.removed[z],_e=w.indexOf(re);_e>=0&&(w[_e]=null,I[_e].disconnect(re))}for(let z=0;z<O.added.length;z++){let re=O.added[z],_e=w.indexOf(re);if(_e===-1){for(let pe=0;pe<I.length;pe++)if(pe>=w.length){w.push(re),_e=pe;break}else if(w[pe]===null){w[pe]=re,_e=pe;break}if(_e===-1)break}let he=I[_e];he&&he.connect(re)}}let Z=new B,me=new B;function xe(O,z,re){Z.setFromMatrixPosition(z.matrixWorld),me.setFromMatrixPosition(re.matrixWorld);let _e=Z.distanceTo(me),he=z.projectionMatrix.elements,pe=re.projectionMatrix.elements,De=he[14]/(he[10]-1),R=he[14]/(he[10]+1),Ne=(he[9]+1)/he[5],Ce=(he[9]-1)/he[5],Pe=(he[8]-1)/he[0],Q=(pe[8]+1)/pe[0],oe=De*Pe,U=De*Q,ge=_e/(-Pe+Q),fe=ge*-Pe;if(z.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(fe),O.translateZ(ge),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),he[10]===-1)O.projectionMatrix.copy(z.projectionMatrix),O.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Re=De+ge,A=R+ge,y=oe-fe,V=U+(_e-fe),E=Ne*R/A*Re,N=Ce*R/A*Re;O.projectionMatrix.makePerspective(y,V,E,N,Re,A),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function Te(O,z){z===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(z.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let z=O.near,re=O.far;p.texture!==null&&(p.depthNear>0&&(z=p.depthNear),p.depthFar>0&&(re=p.depthFar)),F.near=S.near=b.near=z,F.far=S.far=b.far=re,(H!==F.near||$!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,$=F.far),F.layers.mask=O.layers.mask|6,b.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;let _e=O.parent,he=F.cameras;Te(F,_e);for(let pe=0;pe<he.length;pe++)Te(he[pe],_e);he.length===2?xe(F,b,S):F.projectionMatrix.copy(b.projectionMatrix),ue(O,F,_e)};function ue(O,z,re){re===null?O.matrix.copy(z.matrixWorld):(O.matrix.copy(re.matrixWorld),O.matrix.invert(),O.matrix.multiply(z.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(z.projectionMatrix),O.projectionMatrixInverse.copy(z.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=nr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(O){return f[O]};let Ee=null;function G(O,z){if(u=z.getViewerPose(c||o),g=z,u!==null){let re=u.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let _e=!1;re.length!==F.cameras.length&&(F.cameras.length=0,_e=!0);for(let R=0;R<re.length;R++){let Ne=re[R],Ce=null;if(m!==null)Ce=m.getViewport(Ne);else{let Q=h.getViewSubImage(d,Ne);Ce=Q.viewport,R===0&&(e.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(v))}let Pe=L[R];Pe===void 0&&(Pe=new qt,Pe.layers.enable(R),Pe.viewport=new yt,L[R]=Pe),Pe.matrix.fromArray(Ne.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ne.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),R===0&&(F.matrix.copy(Pe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),_e===!0&&F.cameras.push(Pe)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let R=h.getDepthInformation(re[0]);R&&R.isValid&&R.texture&&p.init(R,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let R=0;R<re.length;R++){let Ne=re[R].camera;if(Ne){let Ce=f[Ne];Ce||(Ce=new oo,f[Ne]=Ce);let Pe=h.getCameraImage(Ne);Ce.sourceTexture=Pe}}}}for(let re=0;re<I.length;re++){let _e=w[re],he=I[re];_e!==null&&he!==void 0&&he.update(_e,z,c||o)}Ee&&Ee(O,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),g=null}let se=new Od;se.setAnimationLoop(G),this.setAnimationLoop=function(O){Ee=O},this.dispose=function(){}}},Ms=new Yt,$1=new ut;function J1(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Qc(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,_,M,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,v)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,_,M):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===tn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===tn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let _=e.get(f),M=_.envMap,v=_.envMapRotation;M&&(p.envMap.value=M,Ms.copy(v),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),p.envMapRotation.value.setFromMatrix4($1.makeRotationFromEuler(Ms)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,_,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=M*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,_){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let _=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function K1(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let v=M.program;i.uniformBlockBinding(_,v)}function c(_,M){let v=s[_.id];v===void 0&&(g(_),v=u(_),s[_.id]=v,_.addEventListener("dispose",p));let I=M.program;i.updateUBOMapping(_,I);let w=e.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function u(_){let M=h();_.__bindingPointIndex=M;let v=n.createBuffer(),I=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,I,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=s[_.id],v=_.uniforms,I=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,C=v.length;w<C;w++){let D=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,S=D.length;b<S;b++){let L=D[b];if(m(L,w,b,I)===!0){let F=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],$=0;for(let j=0;j<H.length;j++){let X=H[j],le=x(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,F+$,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,$),$+=le.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(_,M,v,I){let w=_.value,C=M+"_"+v;if(I[C]===void 0)return typeof w=="number"||typeof w=="boolean"?I[C]=w:I[C]=w.clone(),!0;{let D=I[C];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return I[C]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(_){let M=_.uniforms,v=0,I=16;for(let C=0,D=M.length;C<D;C++){let b=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,L=b.length;S<L;S++){let F=b[S],H=Array.isArray(F.value)?F.value:[F.value];for(let $=0,j=H.length;$<j;$++){let X=H[$],le=x(X),Z=v%I,me=Z%le.boundary,xe=Z+me;v+=me,xe!==0&&I-xe<le.storage&&(v+=I-xe),F.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=le.storage}}}let w=v%I;return w>0&&(v+=I-w),_.__size=v,_.__cache={},this}function x(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function p(_){let M=_.target;M.removeEventListener("dispose",p);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Vl=class{constructor(e={}){let{canvas:t=ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,f=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,I=!1;this._outputColorSpace=Qt;let w=0,C=0,D=null,b=-1,S=null,L=new yt,F=new yt,H=null,$=new Xe(0),j=0,X=t.width,le=t.height,Z=1,me=null,xe=null,Te=new yt(0,0,X,le),ue=new yt(0,0,X,le),Ee=!1,G=new ar,se=!1,O=!1,z=new ut,re=new B,_e=new yt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function De(){return D===null?Z:1}let R=i;function Ne(T,Y){return t.getContext(T,Y)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",be,!1),R===null){let Y="webgl2";if(R=Ne(Y,T),R===null)throw Ne(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ce,Pe,Q,oe,U,ge,fe,Re,A,y,V,E,N,P,ee,q,J,ae,K,ce,Be,Fe,ye,He;function k(){Ce=new mg(R),Ce.init(),Fe=new q1(R,Ce),Pe=new lg(R,Ce,e,Fe),Q=new W1(R,Ce),Pe.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),oe=new _g(R),U=new P1,ge=new X1(R,Ce,Q,U,Pe,Fe,oe),fe=new hg(v),Re=new pg(v),A=new wp(R),ye=new og(R,A),y=new gg(R,A,oe,ye),V=new yg(R,y,A,oe),K=new vg(R,Pe,ge),q=new cg(U),E=new I1(v,fe,Re,Ce,Pe,ye,q),N=new J1(v,U),P=new D1,ee=new k1(Ce),ae=new rg(v,fe,Re,Q,V,m,l),J=new H1(v,V,Pe),He=new K1(R,oe,Pe,Q),ce=new ag(R,Ce,oe),Be=new xg(R,Ce,oe),oe.programs=E.programs,v.capabilities=Pe,v.extensions=Ce,v.properties=U,v.renderLists=P,v.shadowMap=J,v.state=Q,v.info=oe}k();let Se=new gh(v,R);this.xr=Se,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=Ce.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ce.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(X,le,!1))},this.getSize=function(T){return T.set(X,le)},this.setSize=function(T,Y,ie=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,le=Y,t.width=Math.floor(T*Z),t.height=Math.floor(Y*Z),ie===!0&&(t.style.width=T+"px",t.style.height=Y+"px"),this.setViewport(0,0,T,Y)},this.getDrawingBufferSize=function(T){return T.set(X*Z,le*Z).floor()},this.setDrawingBufferSize=function(T,Y,ie){X=T,le=Y,Z=ie,t.width=Math.floor(T*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,T,Y)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(Te)},this.setViewport=function(T,Y,ie,te){T.isVector4?Te.set(T.x,T.y,T.z,T.w):Te.set(T,Y,ie,te),Q.viewport(L.copy(Te).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,Y,ie,te){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,Y,ie,te),Q.scissor(F.copy(ue).multiplyScalar(Z).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(T){Q.setScissorTest(Ee=T)},this.setOpaqueSort=function(T){me=T},this.setTransparentSort=function(T){xe=T},this.getClearColor=function(T){return T.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(T=!0,Y=!0,ie=!0){let te=0;if(T){let W=!1;if(D!==null){let ve=D.texture.format;W=ve===ll||ve===al||ve===ol}if(W){let ve=D.texture.type,Ae=ve===Hn||ve===qi||ve===ur||ve===fr||ve===il||ve===sl,ke=ae.getClearColor(),Oe=ae.getClearAlpha(),Ve=ke.r,We=ke.g,ze=ke.b;Ae?(g[0]=Ve,g[1]=We,g[2]=ze,g[3]=Oe,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Ve,x[1]=We,x[2]=ze,x[3]=Oe,R.clearBufferiv(R.COLOR,0,x))}else te|=R.COLOR_BUFFER_BIT}Y&&(te|=R.DEPTH_BUFFER_BIT),ie&&(te|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ae.dispose(),P.dispose(),ee.dispose(),U.dispose(),fe.dispose(),Re.dispose(),V.dispose(),ye.dispose(),He.dispose(),E.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",dn),Se.removeEventListener("sessionend",Cr),Zn.stop()};function we(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=oe.autoReset,Y=J.enabled,ie=J.autoUpdate,te=J.needsUpdate,W=J.type;k(),oe.autoReset=T,J.enabled=Y,J.autoUpdate=ie,J.needsUpdate=te,J.type=W}function be(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function de(T){let Y=T.target;Y.removeEventListener("dispose",de),Ie(Y)}function Ie(T){Ge(T),U.remove(T)}function Ge(T){let Y=U.get(T).programs;Y!==void 0&&(Y.forEach(function(ie){E.releaseProgram(ie)}),T.isShaderMaterial&&E.releaseShaderCache(T))}this.renderBufferDirect=function(T,Y,ie,te,W,ve){Y===null&&(Y=he);let Ae=W.isMesh&&W.matrixWorld.determinant()<0,ke=Wh(T,Y,ie,te,W);Q.setMaterial(te,Ae);let Oe=ie.index,Ve=1;if(te.wireframe===!0){if(Oe=y.getWireframeAttribute(ie),Oe===void 0)return;Ve=2}let We=ie.drawRange,ze=ie.attributes.position,Ke=We.start*Ve,nt=(We.start+We.count)*Ve;ve!==null&&(Ke=Math.max(Ke,ve.start*Ve),nt=Math.min(nt,(ve.start+ve.count)*Ve)),Oe!==null?(Ke=Math.max(Ke,0),nt=Math.min(nt,Oe.count)):ze!=null&&(Ke=Math.max(Ke,0),nt=Math.min(nt,ze.count));let Tt=nt-Ke;if(Tt<0||Tt===1/0)return;ye.setup(W,te,ke,ie,Oe);let _t,gt=ce;if(Oe!==null&&(_t=A.get(Oe),gt=Be,gt.setIndex(_t)),W.isMesh)te.wireframe===!0?(Q.setLineWidth(te.wireframeLinewidth*De()),gt.setMode(R.LINES)):gt.setMode(R.TRIANGLES);else if(W.isLine){let qe=te.linewidth;qe===void 0&&(qe=1),Q.setLineWidth(qe*De()),W.isLineSegments?gt.setMode(R.LINES):W.isLineLoop?gt.setMode(R.LINE_LOOP):gt.setMode(R.LINE_STRIP)}else W.isPoints?gt.setMode(R.POINTS):W.isSprite&&gt.setMode(R.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))gt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,St=W._multiDrawCounts,ct=W._multiDrawCount,fn=Oe?A.get(Oe).bytesPerElement:1,Ns=U.get(te).currentProgram.getUniforms();for(let pn=0;pn<ct;pn++)Ns.setValue(R,"_gl_DrawID",pn),gt.render(qe[pn]/fn,St[pn])}else if(W.isInstancedMesh)gt.renderInstances(Ke,Tt,W.count);else if(ie.isInstancedBufferGeometry){let qe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,St=Math.min(ie.instanceCount,qe);gt.renderInstances(Ke,Tt,St)}else gt.render(Ke,Tt)};function ft(T,Y,ie){T.transparent===!0&&T.side===zt&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,$n(T,Y,ie),T.side=On,T.needsUpdate=!0,$n(T,Y,ie),T.side=zt):$n(T,Y,ie)}this.compile=function(T,Y,ie=null){ie===null&&(ie=T),f=ee.get(ie),f.init(Y),M.push(f),ie.traverseVisible(function(W){W.isLight&&W.layers.test(Y.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),T!==ie&&T.traverseVisible(function(W){W.isLight&&W.layers.test(Y.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let te=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ve=W.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){let ke=ve[Ae];ft(ke,ie,W),te.add(ke)}else ft(ve,ie,W),te.add(ve)}),f=M.pop(),te},this.compileAsync=function(T,Y,ie=null){let te=this.compile(T,Y,ie);return new Promise(W=>{function ve(){if(te.forEach(function(Ae){U.get(Ae).currentProgram.isReady()&&te.delete(Ae)}),te.size===0){W(T);return}setTimeout(ve,10)}Ce.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let lt=null;function Pn(T){lt&&lt(T)}function dn(){Zn.stop()}function Cr(){Zn.start()}let Zn=new Od;Zn.setAnimationLoop(Pn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(T){lt=T,Se.setAnimationLoop(T),T===null?Zn.stop():Zn.start()},Se.addEventListener("sessionstart",dn),Se.addEventListener("sessionend",Cr),this.render=function(T,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Y),Y=Se.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,Y,D),f=ee.get(T,M.length),f.init(Y),M.push(f),z.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G.setFromProjectionMatrix(z,Fn,Y.reversedDepth),O=this.localClippingEnabled,se=q.init(this.clippingPlanes,O),p=P.get(T,_.length),p.init(),_.push(p),Se.enabled===!0&&Se.isPresenting===!0){let ve=v.xr.getDepthSensingMesh();ve!==null&&ns(ve,Y,-1/0,v.sortObjects)}ns(T,Y,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(me,xe),pe=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,pe&&ae.addToRenderList(p,T),this.info.render.frame++,se===!0&&q.beginShadows();let ie=f.state.shadowsArray;J.render(ie,T,Y),se===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=p.opaque,W=p.transmissive;if(f.setupLights(),Y.isArrayCamera){let ve=Y.cameras;if(W.length>0)for(let Ae=0,ke=ve.length;Ae<ke;Ae++){let Oe=ve[Ae];is(te,W,T,Oe)}pe&&ae.render(T);for(let Ae=0,ke=ve.length;Ae<ke;Ae++){let Oe=ve[Ae];Ds(p,T,Oe,Oe.viewport)}}else W.length>0&&is(te,W,T,Y),pe&&ae.render(T),Ds(p,T,Y);D!==null&&C===0&&(ge.updateMultisampleRenderTarget(D),ge.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(v,T,Y),ye.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(f=M[M.length-1],se===!0&&q.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function ns(T,Y,ie,te){if(T.visible===!1)return;if(T.layers.test(Y.layers)){if(T.isGroup)ie=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Y);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||G.intersectsSprite(T)){te&&_e.setFromMatrixPosition(T.matrixWorld).applyMatrix4(z);let Ae=V.update(T),ke=T.material;ke.visible&&p.push(T,Ae,ke,ie,_e.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||G.intersectsObject(T))){let Ae=V.update(T),ke=T.material;if(te&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_e.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),_e.copy(Ae.boundingSphere.center)),_e.applyMatrix4(T.matrixWorld).applyMatrix4(z)),Array.isArray(ke)){let Oe=Ae.groups;for(let Ve=0,We=Oe.length;Ve<We;Ve++){let ze=Oe[Ve],Ke=ke[ze.materialIndex];Ke&&Ke.visible&&p.push(T,Ae,Ke,ie,_e.z,ze)}}else ke.visible&&p.push(T,Ae,ke,ie,_e.z,null)}}let ve=T.children;for(let Ae=0,ke=ve.length;Ae<ke;Ae++)ns(ve[Ae],Y,ie,te)}function Ds(T,Y,ie,te){let W=T.opaque,ve=T.transmissive,Ae=T.transparent;f.setupLightsView(ie),se===!0&&q.setGlobalState(v.clippingPlanes,ie),te&&Q.viewport(L.copy(te)),W.length>0&&Us(W,Y,ie),ve.length>0&&Us(ve,Y,ie),Ae.length>0&&Us(Ae,Y,ie),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function is(T,Y,ie,te){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[te.id]===void 0&&(f.state.transmissionRenderTarget[te.id]=new jn(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?dr:Hn,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ve=f.state.transmissionRenderTarget[te.id],Ae=te.viewport||L;ve.setSize(Ae.z*v.transmissionResolutionScale,Ae.w*v.transmissionResolutionScale);let ke=v.getRenderTarget(),Oe=v.getActiveCubeFace(),Ve=v.getActiveMipmapLevel();v.setRenderTarget(ve),v.getClearColor($),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),pe&&ae.render(ie);let We=v.toneMapping;v.toneMapping=Ti;let ze=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),f.setupLightsView(te),se===!0&&q.setGlobalState(v.clippingPlanes,te),Us(T,ie,te),ge.updateMultisampleRenderTarget(ve),ge.updateRenderTargetMipmap(ve),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let nt=0,Tt=Y.length;nt<Tt;nt++){let _t=Y[nt],gt=_t.object,qe=_t.geometry,St=_t.material,ct=_t.group;if(St.side===zt&&gt.layers.test(te.layers)){let fn=St.side;St.side=tn,St.needsUpdate=!0,Gt(gt,ie,te,qe,St,ct),St.side=fn,St.needsUpdate=!0,Ke=!0}}Ke===!0&&(ge.updateMultisampleRenderTarget(ve),ge.updateRenderTargetMipmap(ve))}v.setRenderTarget(ke,Oe,Ve),v.setClearColor($,j),ze!==void 0&&(te.viewport=ze),v.toneMapping=We}function Us(T,Y,ie){let te=Y.isScene===!0?Y.overrideMaterial:null;for(let W=0,ve=T.length;W<ve;W++){let Ae=T[W],ke=Ae.object,Oe=Ae.geometry,Ve=Ae.group,We=Ae.material;We.allowOverride===!0&&te!==null&&(We=te),ke.layers.test(ie.layers)&&Gt(ke,Y,ie,Oe,We,Ve)}}function Gt(T,Y,ie,te,W,ve){T.onBeforeRender(v,Y,ie,te,W,ve),T.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(v,Y,ie,te,T,ve),W.transparent===!0&&W.side===zt&&W.forceSinglePass===!1?(W.side=tn,W.needsUpdate=!0,v.renderBufferDirect(ie,Y,te,W,T,ve),W.side=On,W.needsUpdate=!0,v.renderBufferDirect(ie,Y,te,W,T,ve),W.side=zt):v.renderBufferDirect(ie,Y,te,W,T,ve),T.onAfterRender(v,Y,ie,te,W,ve)}function $n(T,Y,ie){Y.isScene!==!0&&(Y=he);let te=U.get(T),W=f.state.lights,ve=f.state.shadowsArray,Ae=W.state.version,ke=E.getParameters(T,W.state,ve,Y,ie),Oe=E.getProgramCacheKey(ke),Ve=te.programs;te.environment=T.isMeshStandardMaterial?Y.environment:null,te.fog=Y.fog,te.envMap=(T.isMeshStandardMaterial?Re:fe).get(T.envMap||te.environment),te.envMapRotation=te.environment!==null&&T.envMap===null?Y.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",de),Ve=new Map,te.programs=Ve);let We=Ve.get(Oe);if(We!==void 0){if(te.currentProgram===We&&te.lightsStateVersion===Ae)return Rr(T,ke),We}else ke.uniforms=E.getUniforms(T),T.onBeforeCompile(ke,v),We=E.acquireProgram(ke,Oe),Ve.set(Oe,We),te.uniforms=ke.uniforms;let ze=te.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=q.uniform),Rr(T,ke),te.needsLights=Ql(T),te.lightsStateVersion=Ae,te.needsLights&&(ze.ambientLightColor.value=W.state.ambient,ze.lightProbe.value=W.state.probe,ze.directionalLights.value=W.state.directional,ze.directionalLightShadows.value=W.state.directionalShadow,ze.spotLights.value=W.state.spot,ze.spotLightShadows.value=W.state.spotShadow,ze.rectAreaLights.value=W.state.rectArea,ze.ltc_1.value=W.state.rectAreaLTC1,ze.ltc_2.value=W.state.rectAreaLTC2,ze.pointLights.value=W.state.point,ze.pointLightShadows.value=W.state.pointShadow,ze.hemisphereLights.value=W.state.hemi,ze.directionalShadowMap.value=W.state.directionalShadowMap,ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ze.spotShadowMap.value=W.state.spotShadowMap,ze.spotLightMatrix.value=W.state.spotLightMatrix,ze.spotLightMap.value=W.state.spotLightMap,ze.pointShadowMap.value=W.state.pointShadowMap,ze.pointShadowMatrix.value=W.state.pointShadowMatrix),te.currentProgram=We,te.uniformsList=null,We}function pi(T){if(T.uniformsList===null){let Y=T.currentProgram.getUniforms();T.uniformsList=xr.seqWithValue(Y.seq,T.uniforms)}return T.uniformsList}function Rr(T,Y){let ie=U.get(T);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function Wh(T,Y,ie,te,W){Y.isScene!==!0&&(Y=he),ge.resetTextureUnits();let ve=Y.fog,Ae=te.isMeshStandardMaterial?Y.environment:null,ke=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ds,Oe=(te.isMeshStandardMaterial?Re:fe).get(te.envMap||Ae),Ve=te.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,We=!!ie.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),ze=!!ie.morphAttributes.position,Ke=!!ie.morphAttributes.normal,nt=!!ie.morphAttributes.color,Tt=Ti;te.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Tt=v.toneMapping);let _t=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,gt=_t!==void 0?_t.length:0,qe=U.get(te),St=f.state.lights;if(se===!0&&(O===!0||T!==S)){let Kt=T===S&&te.id===b;q.setState(te,T,Kt)}let ct=!1;te.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==St.state.version||qe.outputColorSpace!==ke||W.isBatchedMesh&&qe.batching===!1||!W.isBatchedMesh&&qe.batching===!0||W.isBatchedMesh&&qe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&qe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&qe.instancing===!1||!W.isInstancedMesh&&qe.instancing===!0||W.isSkinnedMesh&&qe.skinning===!1||!W.isSkinnedMesh&&qe.skinning===!0||W.isInstancedMesh&&qe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&qe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&qe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&qe.instancingMorph===!1&&W.morphTexture!==null||qe.envMap!==Oe||te.fog===!0&&qe.fog!==ve||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==q.numPlanes||qe.numIntersection!==q.numIntersection)||qe.vertexAlphas!==Ve||qe.vertexTangents!==We||qe.morphTargets!==ze||qe.morphNormals!==Ke||qe.morphColors!==nt||qe.toneMapping!==Tt||qe.morphTargetsCount!==gt)&&(ct=!0):(ct=!0,qe.__version=te.version);let fn=qe.currentProgram;ct===!0&&(fn=$n(te,Y,W));let Ns=!1,pn=!1,Ir=!1,wt=fn.getUniforms(),bn=qe.uniforms;if(Q.useProgram(fn.program)&&(Ns=!0,pn=!0,Ir=!0),te.id!==b&&(b=te.id,pn=!0),Ns||S!==T){Q.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),wt.setValue(R,"projectionMatrix",T.projectionMatrix),wt.setValue(R,"viewMatrix",T.matrixWorldInverse);let ln=wt.map.cameraPosition;ln!==void 0&&ln.setValue(R,re.setFromMatrixPosition(T.matrixWorld)),Pe.logarithmicDepthBuffer&&wt.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&wt.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,pn=!0,Ir=!0)}if(W.isSkinnedMesh){wt.setOptional(R,W,"bindMatrix"),wt.setOptional(R,W,"bindMatrixInverse");let Kt=W.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),wt.setValue(R,"boneTexture",Kt.boneTexture,ge))}W.isBatchedMesh&&(wt.setOptional(R,W,"batchingTexture"),wt.setValue(R,"batchingTexture",W._matricesTexture,ge),wt.setOptional(R,W,"batchingIdTexture"),wt.setValue(R,"batchingIdTexture",W._indirectTexture,ge),wt.setOptional(R,W,"batchingColorTexture"),W._colorsTexture!==null&&wt.setValue(R,"batchingColorTexture",W._colorsTexture,ge));let Sn=ie.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&K.update(W,ie,fn),(pn||qe.receiveShadow!==W.receiveShadow)&&(qe.receiveShadow=W.receiveShadow,wt.setValue(R,"receiveShadow",W.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(bn.envMap.value=Oe,bn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Y.environment!==null&&(bn.envMapIntensity.value=Y.environmentIntensity),pn&&(wt.setValue(R,"toneMappingExposure",v.toneMappingExposure),qe.needsLights&&zo(bn,Ir),ve&&te.fog===!0&&N.refreshFogUniforms(bn,ve),N.refreshMaterialUniforms(bn,te,Z,le,f.state.transmissionRenderTarget[T.id]),xr.upload(R,pi(qe),bn,ge)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(xr.upload(R,pi(qe),bn,ge),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&wt.setValue(R,"center",W.center),wt.setValue(R,"modelViewMatrix",W.modelViewMatrix),wt.setValue(R,"normalMatrix",W.normalMatrix),wt.setValue(R,"modelMatrix",W.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Kt=te.uniformsGroups;for(let ln=0,nc=Kt.length;ln<nc;ln++){let ss=Kt[ln];He.update(ss,fn),He.bind(ss,fn)}}return fn}function zo(T,Y){T.ambientLightColor.needsUpdate=Y,T.lightProbe.needsUpdate=Y,T.directionalLights.needsUpdate=Y,T.directionalLightShadows.needsUpdate=Y,T.pointLights.needsUpdate=Y,T.pointLightShadows.needsUpdate=Y,T.spotLights.needsUpdate=Y,T.spotLightShadows.needsUpdate=Y,T.rectAreaLights.needsUpdate=Y,T.hemisphereLights.needsUpdate=Y}function Ql(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,Y,ie){let te=U.get(T);te.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),U.get(T.texture).__webglTexture=Y,U.get(T.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ie,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Y){let ie=U.get(T);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0};let Vo=R.createFramebuffer();this.setRenderTarget=function(T,Y=0,ie=0){D=T,w=Y,C=ie;let te=!0,W=null,ve=!1,Ae=!1;if(T){let Oe=U.get(T);if(Oe.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(R.FRAMEBUFFER,null),te=!1;else if(Oe.__webglFramebuffer===void 0)ge.setupRenderTarget(T);else if(Oe.__hasExternalTextures)ge.rebindTextures(T,U.get(T.texture).__webglTexture,U.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ze=T.depthTexture;if(Oe.__boundDepthTexture!==ze){if(ze!==null&&U.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(T)}}let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ae=!0);let We=U.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[Y])?W=We[Y][ie]:W=We[Y],ve=!0):T.samples>0&&ge.useMultisampledRTT(T)===!1?W=U.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?W=We[ie]:W=We,L.copy(T.viewport),F.copy(T.scissor),H=T.scissorTest}else L.copy(Te).multiplyScalar(Z).floor(),F.copy(ue).multiplyScalar(Z).floor(),H=Ee;if(ie!==0&&(W=Vo),Q.bindFramebuffer(R.FRAMEBUFFER,W)&&te&&Q.drawBuffers(T,W),Q.viewport(L),Q.scissor(F),Q.setScissorTest(H),ve){let Oe=U.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Oe.__webglTexture,ie)}else if(Ae){let Oe=Y;for(let Ve=0;Ve<T.textures.length;Ve++){let We=U.get(T.textures[Ve]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ve,We.__webglTexture,ie,Oe)}}else if(T!==null&&ie!==0){let Oe=U.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Oe.__webglTexture,ie)}b=-1},this.readRenderTargetPixels=function(T,Y,ie,te,W,ve,Ae,ke=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=U.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Oe=Oe[Ae]),Oe){Q.bindFramebuffer(R.FRAMEBUFFER,Oe);try{let Ve=T.textures[ke],We=Ve.format,ze=Ve.type;if(!Pe.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=T.width-te&&ie>=0&&ie<=T.height-W&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ke),R.readPixels(Y,ie,te,W,Fe.convert(We),Fe.convert(ze),ve))}finally{let Ve=D!==null?U.get(D).__webglFramebuffer:null;Q.bindFramebuffer(R.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(T,Y,ie,te,W,ve,Ae,ke=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=U.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Oe=Oe[Ae]),Oe)if(Y>=0&&Y<=T.width-te&&ie>=0&&ie<=T.height-W){Q.bindFramebuffer(R.FRAMEBUFFER,Oe);let Ve=T.textures[ke],We=Ve.format,ze=Ve.type;if(!Pe.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ke),R.bufferData(R.PIXEL_PACK_BUFFER,ve.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ke),R.readPixels(Y,ie,te,W,Fe.convert(We),Fe.convert(ze),0);let nt=D!==null?U.get(D).__webglFramebuffer:null;Q.bindFramebuffer(R.FRAMEBUFFER,nt);let Tt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await cd(R,Tt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ke),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ve),R.deleteBuffer(Ke),R.deleteSync(Tt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Y=null,ie=0){let te=Math.pow(2,-ie),W=Math.floor(T.image.width*te),ve=Math.floor(T.image.height*te),Ae=Y!==null?Y.x:0,ke=Y!==null?Y.y:0;ge.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,ie,0,0,Ae,ke,W,ve),Q.unbindTexture()};let ec=R.createFramebuffer(),tc=R.createFramebuffer();this.copyTextureToTexture=function(T,Y,ie=null,te=null,W=0,ve=null){ve===null&&(W!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=W,W=0):ve=0);let Ae,ke,Oe,Ve,We,ze,Ke,nt,Tt,_t=T.isCompressedTexture?T.mipmaps[ve]:T.image;if(ie!==null)Ae=ie.max.x-ie.min.x,ke=ie.max.y-ie.min.y,Oe=ie.isBox3?ie.max.z-ie.min.z:1,Ve=ie.min.x,We=ie.min.y,ze=ie.isBox3?ie.min.z:0;else{let Sn=Math.pow(2,-W);Ae=Math.floor(_t.width*Sn),ke=Math.floor(_t.height*Sn),T.isDataArrayTexture?Oe=_t.depth:T.isData3DTexture?Oe=Math.floor(_t.depth*Sn):Oe=1,Ve=0,We=0,ze=0}te!==null?(Ke=te.x,nt=te.y,Tt=te.z):(Ke=0,nt=0,Tt=0);let gt=Fe.convert(Y.format),qe=Fe.convert(Y.type),St;Y.isData3DTexture?(ge.setTexture3D(Y,0),St=R.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ge.setTexture2DArray(Y,0),St=R.TEXTURE_2D_ARRAY):(ge.setTexture2D(Y,0),St=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Y.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,Y.unpackAlignment);let ct=R.getParameter(R.UNPACK_ROW_LENGTH),fn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ns=R.getParameter(R.UNPACK_SKIP_PIXELS),pn=R.getParameter(R.UNPACK_SKIP_ROWS),Ir=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,_t.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,_t.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ve),R.pixelStorei(R.UNPACK_SKIP_ROWS,We),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ze);let wt=T.isDataArrayTexture||T.isData3DTexture,bn=Y.isDataArrayTexture||Y.isData3DTexture;if(T.isDepthTexture){let Sn=U.get(T),Kt=U.get(Y),ln=U.get(Sn.__renderTarget),nc=U.get(Kt.__renderTarget);Q.bindFramebuffer(R.READ_FRAMEBUFFER,ln.__webglFramebuffer),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,nc.__webglFramebuffer);for(let ss=0;ss<Oe;ss++)wt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,U.get(T).__webglTexture,W,ze+ss),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,U.get(Y).__webglTexture,ve,Tt+ss)),R.blitFramebuffer(Ve,We,Ae,ke,Ke,nt,Ae,ke,R.DEPTH_BUFFER_BIT,R.NEAREST);Q.bindFramebuffer(R.READ_FRAMEBUFFER,null),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||U.has(T)){let Sn=U.get(T),Kt=U.get(Y);Q.bindFramebuffer(R.READ_FRAMEBUFFER,ec),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,tc);for(let ln=0;ln<Oe;ln++)wt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Sn.__webglTexture,W,ze+ln):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Sn.__webglTexture,W),bn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Kt.__webglTexture,ve,Tt+ln):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Kt.__webglTexture,ve),W!==0?R.blitFramebuffer(Ve,We,Ae,ke,Ke,nt,Ae,ke,R.COLOR_BUFFER_BIT,R.NEAREST):bn?R.copyTexSubImage3D(St,ve,Ke,nt,Tt+ln,Ve,We,Ae,ke):R.copyTexSubImage2D(St,ve,Ke,nt,Ve,We,Ae,ke);Q.bindFramebuffer(R.READ_FRAMEBUFFER,null),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else bn?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(St,ve,Ke,nt,Tt,Ae,ke,Oe,gt,qe,_t.data):Y.isCompressedArrayTexture?R.compressedTexSubImage3D(St,ve,Ke,nt,Tt,Ae,ke,Oe,gt,_t.data):R.texSubImage3D(St,ve,Ke,nt,Tt,Ae,ke,Oe,gt,qe,_t):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ve,Ke,nt,Ae,ke,gt,qe,_t.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ve,Ke,nt,_t.width,_t.height,gt,_t.data):R.texSubImage2D(R.TEXTURE_2D,ve,Ke,nt,Ae,ke,gt,qe,_t);R.pixelStorei(R.UNPACK_ROW_LENGTH,ct),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,fn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ns),R.pixelStorei(R.UNPACK_SKIP_ROWS,pn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ir),ve===0&&Y.generateMipmaps&&R.generateMipmap(St),Q.unbindTexture()},this.initRenderTarget=function(T){U.get(T).__webglFramebuffer===void 0&&ge.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ge.setTextureCube(T,0):T.isData3DTexture?ge.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ge.setTexture2DArray(T,0):ge.setTexture2D(T,0),Q.unbindTexture()},this.resetState=function(){w=0,C=0,D=null,Q.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var yn=Math.PI*2,_h=n=>()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296;function Yi(n,e){let t=document.createElement("canvas");t.width=t.height=n,e(t.getContext("2d"),n);let i=new so(t);return i.colorSpace=Qt,i.anisotropy=4,i}function j1(n,e){let t=_h(947);n.translate(e/2,e/2),n.scale(e/2048,e/2048);function i(x,p,f,_=2,M=!0){n.beginPath();for(let[v,I]of x)n.lineTo(v,I);M&&n.closePath(),p&&(n.fillStyle=p,n.fill()),f&&(n.strokeStyle=f,n.lineWidth=_,n.stroke())}function s(x,p,f,_=0,M=yn){n.beginPath(),n.arc(0,0,x,_,M),n.lineWidth=p,n.strokeStyle=f,n.stroke()}function r(x,p,f=0){n.save(),n.rotate(f);for(let _=0;_<x;_++)p(_),n.rotate(yn/x);n.restore()}function o(x,p,f,_,M){let v=(j,X)=>[Math.cos(X)*j,Math.sin(X)*j],I=Math.ceil((_-f)*p/44),w=f+1.9/p,C=_-1.9/p,D=(j,X)=>Array.from({length:I+1},(le,Z)=>v(j+t()*X,w+(C-w)*Z/I)),b=D(p-3,2),S=D(x+2,1.5).reverse(),L=[...b,...S];n.save();let F=Math.round((t()-.5)*18),H=n.createLinearGradient(...S[0],...b[I]),$=M?[64,69,83]:[99,108,124];for(let j=0;j<2;j++)H.addColorStop(j,"rgb("+$.map(X=>X+F+9-j*16).join(",")+")");i(L,H,"#262838",2),n.clip();for(let j=0;j<8;j++){let X=v(x+(p-x)*t(),w+(C-w)*t()),le=[X,[X[0]-66+t()*110,X[1]+t()*95],[X[0]+40+t()*88,X[1]-t()*112]];i(le,j%2?"#d2d3d70d":"#0f11200d")}if(n.translate(0,3),i(L,null,"#dae5ff40",4),n.translate(0,-3),t()<.73){let j=v(p,w+(C-w)*t()),X=[j];for(let le=0;le<7;le++){let Z=X[X.length-1],me=w+(t()-.5)*1.7,xe=4+t()*20;X.push([Z[0]-xe*Math.cos(me),Z[1]-xe*Math.sin(me)])}n.translate(1,2),i(X,null,"#faf7da36",2,!1),n.translate(-1,-2),i(X,null,"#161b2a7d",1+t()*3,!1)}n.restore()}n.fillStyle="#292a35",n.fillRect(-1024,-1024,2048,2048);for(let[x,p,f,_]of[[0,140,6],[140,306,12],[306,375,24,1],[375,530,22],[530,703,28],[703,850,32],[850,884,48,1],[884,967,48,1],[967,1024,48,1]])for(let M=0;M<f;M++)o(x,p,(M+.5)*yn/f,(M+1.5)*yn/f,_);let a="#b39565",l="#e4c68a",c="#513e35",u="#ab916d",h="#2a2a39";function d(x,p=7,f=a){s(x,p+6,"#2a2330"),s(x,p,c),s(x+1,p*.65,f),s(x+p*.32,1.6,l)}d(139,6,u),d(307,7,u),d(374,7,u),d(850,9),d(880,6),d(967,8),d(1015,13),s(992,14,"#2a1722"),s(992,8,"#dd6028"),s(992,4,"#ffc569"),s(340,2,"#938063"),s(862,1.5,l),s(955,1.5,a),s(893,1.5,a),r(16,x=>{let p=x%2?238:299;i([[-35,-112],[0,-p],[35,-112],[0,-76]],h,u,4),i([[-23,-119],[0,-p+33],[0,-94]],u),i([[0,-94],[0,-p+33],[23,-119]],"#665849"),i([[-15,-87],[0,-162],[15,-87],[0,-75]],h,u,3)}),d(84),s(65,3,a),i([[0,-54],[40,0],[0,54],[-40,0]],"#46414a",l,6),r(64,x=>{i([[-7,-328],[0,-350],[7,-328]],null,u,3,!1),x%2===0&&i([[-4,-355],[0,-365],[4,-355]],l)}),r(8,x=>{let p=x%2?720:606;i([[-67,-850],[0,-p],[67,-850],[0,-929]],h,a,5),i([[-50,-847],[0,-p-42],[50,-847]],"#555263",u),i([[-27,-827],[0,-p-80],[27,-827],[0,-811]],"#927651"),i([[-42,-862],[0,-777],[42,-862],[0,-929]],c,l,5),i([[-26,-862],[0,-808],[26,-862],[0,-910]],h,a,4),i([[-15,-862],[0,-832],[15,-862],[0,-892]],"#f89942","#ffe293",3);for(let f of[-1,1])n.save(),n.scale(f,1),i([[24,-p-50],[84,-819],[150,-821],[77,-804]],null,u,4,!1),n.restore();i([[0,-p+15],[13,-p+43],[0,-p+72],[-13,-p+43]],"#484356",u,3)}),r(96,x=>{if(x%12===0)return;n.translate(0,-924);let f=[[[-13,14],[0,-18],[14,14],[0,4],[-13,14]],[[-12,12],[9,-10],[-6,-17],[0,17],[13,4]],[[-14,-10],[0,16],[14,-10],[0,-1],[0,-18]],[[0,-17],[12,0],[0,17],[-12,0],[0,-17]],[[-12,-15],[14,1],[-12,15],[-6,0],[-12,-15]],[[-13,11],[0,-18],[13,11],[0,4],[0,17]]][(x*17+Math.floor(x/3))%6];i(f,null,"#261d2c",8,!1),i(f,null,x%3?"#d8aa69":"#fbd597",3.5,!1),n.translate(0,924)}),r(48,()=>{i([[-17,-1018],[0,-976],[17,-1018]],"#745438",l,3),i([[-10,-1017],[0,-996],[10,-1017]],"#ffe3a2")},yn/96);let m=n.getImageData(0,0,e,e),g=m.data;for(let x=0;x<g.length;x+=4){let p=(t()+t()-1)*11;g[x]+=p,g[x+1]+=p,g[x+2]+=p}n.putImageData(m,0,0)}function Hd(n,e=0,t=0,i=yn,s=160){let r=e||n<12?new si(e,n,s,e?6:32,-Math.PI/2-i/2,i):new ao(12,160);if(r.rotateX(-Math.PI/2),e||n<12){let{position:o,uv:a}=r.attributes,l=Math.sin(t),c=Math.cos(t);for(let u=0;u<o.count;u++){let h=o.getX(u),d=o.getZ(u),m=Math.hypot(h,d),g=m<4.4?1:(4.4+(m-4.4)*7.6/(n-4.4))/m;a.setXY(u,.5+(h*c+d*l)*g/24,.5-(d*c-h*l)*g/24)}e&&r.translate(0,0,-(e+n)/2)}return r}function Q1(n,e,t){let i=[],s=[];function r(c,u,h){let d=n-u;return[d*Math.sin(c),h,d*Math.cos(c)-n+.75]}function o(c,u,h,d,m){let g=new Xe(m);for(let x of[c,u,h,h,d,c])i.push(...x),s.push(g.r,g.g,g.b)}let a=[[0,0],[0,-.24],[.04,-.35],[.04,-.49],[.25,-1.32]];for(let c=0;c<t;c++){let u=e*(c/t-.5),h=u+e/t;for(let d=0;d<a.length-1;d++){let[m,g]=a[d],[x,p]=a[d+1];o(r(u,m,g),r(u,x,p),r(h,x,p),r(h,m,g),[7557693,16757058,4600644,3681341][d])}o(r(h,1.5,0),r(h,1.36,-1.32),r(u,1.36,-1.32),r(u,1.5,0),4798276),o(r(u,.25,-1.32),r(u,1.36,-1.32),r(h,1.36,-1.32),r(h,.25,-1.32),2958388)}for(let c of[-1,1]){let u=c*e/2,h=[r(u,1.5,0),r(u,1.36,-1.32),r(u,.25,-1.32),r(u,0,0)];c===1&&h.reverse(),o(...h,5652819)}let l=new Mt;return l.setAttribute("position",new it(i,3)),l.setAttribute("color",new it(s,3)),l.computeVertexNormals(),l}function ex(n,e,t,i,s){let r=_h(173*e),o=16,a=yn/o,l=new at;l.visible=!1,n.add(l);let c=new Vn(Q1(e,a,10),new Zt({vertexColors:!0,roughness:.92}),o);c.frustumCulled=!1,l.add(c);let u=Array.from({length:o},(f,_)=>{let M=a*_,v=new et(Hd(e,e-1.5,M,a,10),t);return l.add(v),{mesh:v,angle:M,delay:r()*.15,lift:r()*2.3,out:2.6+r()*2.35,pitch:.48+r()*1.65,roll:(r()-.5)*1.9,spin:(r()-.5)*1.4}}),h=new Vn(i,new Zt({flatShading:!0}),84);h.frustumCulled=!1,l.add(h);let d=new xt,m=new Mt,g=new Et(new Float32Array(320*3),3);m.setAttribute("position",g);let x=new cr(m,new fs({color:16760656,map:s,blending:hn,transparent:!0,size:.39,depthWrite:!1,fog:!1}));x.frustumCulled=!1,l.add(x);let p=Array.from({length:h.count+g.count},(f,_)=>{let M=_<h.count,v=_>=h.count+190,I=r()*yn,w=e-(v?-2.7:0)-r()*1.25,C=Math.sin(I),D=Math.cos(I),b=r()*4.8+(M?1:0);return M&&h.setColorAt(_,new Xe([4601413,8413260,3681340,13334845][_%4])),{x:C*w,z:D*w,vx:C*b+r()*2-1,vz:D*b+r()*2-1,y:v?-9.3:-.19,vy:1.4+r()*(M?5:8),delay:(v?1.13:0)+r()*.26,size:.08+r()*.23}});return f=>{if(l.visible=f>=0&&f<2.45,!!l.visible){for(let _=0;_<o;_++){let M=u[_],v=Math.max(0,f-M.delay),I=e-.75+v*M.out;M.mesh.position.set(Math.sin(M.angle)*I,M.lift*v-8.4*v*v,Math.cos(M.angle)*I),M.mesh.rotation.set(v*M.pitch,M.angle+v*M.spin,v*M.roll,"YXZ"),M.mesh.updateMatrix(),c.setMatrixAt(_,M.mesh.matrix)}c.instanceMatrix.needsUpdate=!0;for(let _=0;_<p.length;_++){let M=p[_],v=f-M.delay,I=M.x+M.vx*v,w=v<0?-14:M.y+M.vy*v-10*v*v,C=M.z+M.vz*v;_<h.count?(d.position.set(I,w,C),d.rotation.set(_+v*6,v*4,_+v*2),d.scale.set(M.size,M.size*.61,M.size*1.35),d.updateMatrix(),h.setMatrixAt(_,d.matrix)):g.setXYZ(_-h.count,I,w,C)}h.instanceMatrix.needsUpdate=g.needsUpdate=!0,x.material.opacity=Math.min(1,(2.45-f)*2)}}}function Gd(n){let e=new URLSearchParams(location.search).get("lite")==="1",t=new Vl({canvas:n,antialias:!e,powerPreference:e?"default":"high-performance",alpha:!1});t.shadowMap.enabled=!e,t.shadowMap.type=go;let i=new eo,s=new qt(34,1,.3,140);i.background=new Xe(16294500),i.fog=new Qr(13529686,.013);let r=new po(16773869,9339063,1.62),o=new hr(16769467,2.15);o.position.set(-10,16,7),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-16,right:16,bottom:-16,top:16,near:.5,far:46}),o.shadow.normalBias=.025,o.shadow.bias=-4e-4;let a=new hr(10405887,2.1);a.position.set(4,6,-10),i.add(o,r,a);let l=_h(442),c=new Map,u=new Map,h={rock:new ii(1,0),pillar:new Si(.91,1,1,6,1,!1),slab:new ti(1,1,1),jewel:new Hi(1),spike:new ps(1,1,5)},d=new xt;function m(Q,oe,U,ge,fe,Re,A,y,V=0,E=0,N=0,P=!0){let ee=Q+(P?"s":"g");u.has(ee)||u.set(ee,{geo:h[Q],lit:P,items:[]}),d.position.set(U,ge,fe),d.scale.set(Re,A,y),d.rotation.set(V,E,N),d.updateMatrix(),u.get(ee).items.push([d.matrix.clone(),new Xe(oe)])}function g(Q=i){for(let{geo:oe,lit:U,items:ge}of u.values()){c.has(U)||c.set(U,U?new Zt({flatShading:!0,roughness:.84}):new At({fog:!1}));let fe=new Vn(oe,c.get(U),ge.length);ge.forEach(([Re,A],y)=>{fe.setMatrixAt(y,Re),fe.setColorAt(y,A)}),fe.receiveShadow=U,Q.add(fe)}u.clear()}let x=new Zt({map:Yi(e?1024:2048,j1),roughness:.96,fog:!1}),p=[12,10.5,9].map(Q=>Hd(Q)),f=new et(p[0],x);f.receiveShadow=!0;let _=new at,M=new at;i.add(f,_,M);function v(Q,oe,U,ge,fe,Re=!1){let A=new et(new Si(Q,oe,ge,96,1,!0),Re?new At({color:fe}):new Zt({color:fe,flatShading:!0}));return A.position.y=U,_.add(A),A}v(12,12.12,-.19,.36,4603207);let I=v(12.13,12.05,-.43,.14,16622395,!0);v(12.05,11.2,-1.08,1.2,3682110),v(11.3,11.6,-1.74,.16,10318664);let w=[2630710,3550011,3418421,4339270,3156281,4798022],C=()=>w[Math.floor(l()*w.length)];for(let Q=0;Q<56;Q++){let oe=yn*Q/56,U=Math.sin(oe),ge=Math.cos(oe);m("pillar",C(),U*10,-8.4,ge*10,1.3,14+l()*.6,1.4,0,oe),m("slab",5522775,U*11.7,-.92,ge*11.7,1.2,.78,.54,0,oe),Q%2===0&&m("jewel",12881227,U*12,-.85,ge*12,.23,.56,.21,0,oe)}g(_);let D=Yi(128,(Q,oe)=>{let U=Q.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"#ffffffff"),U.addColorStop(.21,"#ffffff8c"),U.addColorStop(.5,"#ffffff32"),U.addColorStop(1,"#ffffff00"),Q.fillStyle=U,Q.fillRect(0,0,oe,oe)}),b=[],S=[12,10.5].map(Q=>ex(i,Q,x,h.rock,D));function L(Q,oe,U,ge,fe,Re,A=i){let y=new ni(new zn({map:D,blending:hn,depthWrite:!1,color:fe,opacity:Re,fog:!1}));y.scale.setScalar(ge),y.position.set(Q,oe,U),A.add(y),b.push([y,ge])}function F(Q,oe,U){let ge=Math.sin(Q)*oe,fe=Math.cos(Q)*oe;m("pillar",3222075,ge,U-8,fe,1.08,13.4,1.1,0,Q);for(let[Re,A,y]of[[-1.64,1.04,11631423],[-1.43,1.14,4535875],[-1.21,.99,10449742],[-1.06,.8,2235953]])m("pillar",y,ge,U+Re,fe,A,.22,A,0,Q);for(let Re=0;Re<4;Re++){let A=Re*yn/4+Q;m("spike",10051641,ge+.69*Math.sin(A),U-.43,fe+.69*Math.cos(A),.25,1.42,.25,0,A)}m("jewel",16747044,ge,U+.16,fe,.5,1.05,.5,0,Q,0,!1),m("jewel",16771979,ge,U+.16,fe,.57,.71,.57,0,Q,0,!1),L(ge,U+.12,fe+.3,4.4,16737550,.85,M)}for(let Q of[-2.69,-2.02,-1.33,-.78,.78,1.33,2.02,2.69])F(Q,13.35,Math.cos(Q)<0?1.5:.1);g(M);for(let Q=0;Q<106;Q++){let oe=yn*(Q+.55*l())/106,U=18+l()*13,ge=Math.sin(oe)*U,fe=Math.cos(oe)*U,Re=-4.5+l()*9+Math.sin(oe*10)*3;if(fe>4&&Math.abs(ge)<15)continue;let A=.7+l()*2;for(let y=0;y<4;y++){let V=Re-y*1.6,E=ge+(l()-.5)*4,N=fe+(l()-.5)*4;m("pillar",C(),E,(V-16)/2,N,A,16+V,A,(l()-.5)*.16,oe,(l()-.5)*.15),m("rock",C(),E,V-.16,N,A*1.14,A*l(),A,0,oe),y===0&&Q%4===0&&(m("pillar",5192003,E,V+3,N,1.04,6,1.04,0,oe),m("pillar",10056260,E,V+5,N,1.12,.26,1.12,0,oe),m("spike",2695991,E,V+8,N,1.2,4.2,1.2,0,oe))}}for(let Q=0;Q<110;Q++){let oe=l()*130-65,U=-32-l()*30;m("spike",C(),oe,l()*9,U,l()*8+2,l()*28+9,6,l()*.35,l(),l()*.4)}for(let[Q,oe,U]of[[-14,-13,5],[14,-15,7],[5,-20,5],[-8,-20,8],[17,-4,4],[-17,-1,5],[15,8,4],[-15,8,3]]){let ge=Math.atan2(Q,oe);for(let fe=0;fe<18;fe++){let Re=(l()-.5)*2.8,A=U-l()*2;m("slab",[16601360,16747809,16760633,15086611][fe%4],Q+Re*Math.cos(ge),A*.5-7.5,oe-Re*Math.sin(ge),.08+l()*.33,A+15,.21,0,ge,0,!1)}L(Q,U-3,oe+1,11,16732689,.56),L(Q,-4,oe+1,12,16736273,.8)}for(let Q=0;Q<170;Q++){let oe=l()*yn,U=13+l()*10,ge=.1+l()**3*1.45;m("rock",C(),Math.sin(oe)*U,-10+l()*4,Math.cos(oe)*U,ge,ge*.85,ge,l(),l())}g();let H=new Lt({uniforms:{time:{value:0},tint:{value:new B(1,1,1)},violet:{value:0}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float time, violet;uniform vec3 tint;varying vec2 v;
    float rand(vec2 p){return fract(sin(dot(p,vec2(41.31,289.71)))*49612.762);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rand(i),rand(i+vec2(1,0)),f.x),mix(rand(i+vec2(0,1)),rand(i+1.),f.x),f.y);}
    void main(){
      vec2 p=v*.55;float t=.12*time;
      float n=noise(p+t)+.48*noise(p*2.2-t)+.24*noise(p*4.+t)+.12*noise(p*10.);
      float k=abs(n-.89);
      vec3 c=mix(vec3(1.,.85,.18),vec3(1.,.29,.035),smoothstep(0.,.105,k));
      c=mix(c,vec3(.74,.12,.04),smoothstep(.1,.31,k));
      c=mix(c,vec3(.22,.1,.16),smoothstep(.31,.43,k));
      c=mix(c,vec3(c.r*.97,c.g*.78,c.r*.36+c.b),violet);
      gl_FragColor=vec4(c*tint,1.);
    }`}),$=new et(new _n(150,150),H);$.rotation.x=-Math.PI/2,$.position.y=-9.3,i.add($);let j=new Mt,X=[],le=[];for(let Q=0;Q<620;Q++){let oe=l()*yn,U=11+l()*12;X.push(Math.sin(oe)*U,l()*19-8,Math.cos(oe)*U),le.push(l()*2.2+.6)}j.setAttribute("position",new it(X,3));let Z=new cr(j,new fs({color:16757845,size:.12,transparent:!0,opacity:.95,blending:hn,depthWrite:!1,map:D,fog:!1}));i.add(Z);let me=new B,xe=new B,Te=[[[.62,.168,.093],[.34,.57,1],[1,1,1],0,0],[[.79,.092,.037],[1,.31,.14],[1.1,.82,.84],0,.46],[[.32,.096,.29],[.61,.35,1],[1,.91,1],1,.68],[[.86,.064,.023],[1,.53,.17],[1.35,.72,.56],0,1]].map(([Q,oe,U,ge,fe])=>({fog:new Xe(...Q),light:new Xe(...oe),tint:new B(...U),violet:ge,heat:fe})),ue=new Xe(16622395),Ee=new Xe(16774064),G=0,se=1,O=0,z=-1,re,_e=-1/0,he=0,pe=0,De=12;function R(){let Q=Math.max(n.clientWidth,1),oe=Math.max(n.clientHeight,1);t.setPixelRatio(Math.min(e?1:1.8,window.devicePixelRatio,Math.sqrt((e?128e4:3456e3)/(Q*oe)))),t.setSize(Q,oe,!1),s.aspect=se=Q/oe,s.updateProjectionMatrix()}R();function Ne(Q,oe,U,ge,fe=0,Re=1,A=12,y=null){let V=re===void 0?0:Math.max(0,Q-re),E=Q<re,N=z<0||E||V>.9||oe>.9;re=Q,oe=Math.max(0,oe,V);let P=!U||A>11.25?0:A>9.75?1:2;A=12-P*1.5,P!==z&&(_e=!N&&P===z+1?Q:-1/0,z=P,f.geometry=p[z],_.scale.set(A/12,1,A/12)),(!U||E)&&(_e=-1/0);let ee=Q-_e;S[0](z===1?ee:-1),S[1](z===2?ee:-1);let q=Ie=>N?1:1-Math.exp(-Ie*oe);G+=((U?1:0)-G)*q(2.6),De+=(A-De)*q(2.05);let J=(De+1.35)/13.35;M.scale.set(J,1,J);let ae=Te[U?Re-1:0]||Te[0],K=y===null?0:_s.smoothstep(y,0,1),ce=Math.max(0,1-ee*2.5),Be=q(2.5);O+=(ae.heat-O)*Be,I.material.color.copy(ue).lerp(Ee,Math.max(K,ce)),a.color.lerp(ae.light,Be),a.intensity=2.1+K*.85+ce*1.6,i.fog.color.lerp(ae.fog,Be),Z.material.size=.12+O*.12+K*.06;let Fe=H.uniforms;Fe.tint.value.lerp(ae.tint,Be),Fe.violet.value+=(ae.violet-Fe.violet.value)*Be;let ye=Math.max(0,Math.min(1,(1.48-se)/.75)),He=(33+12*G+5*ye)*Math.PI/180,k=31*Math.max(1,Math.min(1.95,1.14/se)),Se=(39-1.85*(12-De))*Math.max(1,(1.28-.08*ye)/se),we=k+(Se-k)*G;i.fog.density=.013*Math.min(1,32/we);let Ue=q(!ge.hp||ge.knock?3.3:5.4),be=U&&ge.hp!==0;if(he+=((be?_s.clamp(ge.x,-A,A):0)-he)*Ue,pe+=((be?_s.clamp(ge.z,-A,A):0)-pe)*Ue,me.set(he*G*(.084-.054*ye),.3,.45+G*(1.32+.5*(1-ye)+pe*.075)),s.position.set(me.x+fe*(l()-.5),me.y+we*Math.sin(He)+fe*(l()-.5),me.z+we*Math.cos(He)),n.parentElement?.dataset.phase==="menu"){let Ie=Math.sin(Q*.21);if(se<.91){let Ge=Math.max(1.15,.69/se);s.position.set(-1.1+.6*Ie,7.5*Ge,23.5*Ge),me.set(-.15,-1.65*Ge,1)}else{let Ge=Math.max(1,1.67/se);s.position.set((-5.7+1.8*Ie)*Ge,5.15*Ge,18.6*Ge),me.set(-4.26*Math.max(1,se/1.75),2.5,0)}}s.lookAt(me),s.updateMatrixWorld(),H.uniforms.time.value=Q;let de=j.attributes.position;for(let Ie=0;Ie<le.length;Ie++)de.setY(Ie,(X[Ie*3+1]+8+le[Ie]*Q)%19-8),de.setX(Ie,X[Ie*3]+Math.sin(Q*1.5+Ie)*.5);de.needsUpdate=!0,b.forEach(([Ie,Ge],ft)=>Ie.scale.setScalar(Ge*(1+.27*O+.19*K+.29*ce+.06*Math.sin(4*Q+ft))))}function Ce(Q,oe,U){return xe.set(Q,oe,U).project(s),[(xe.x+1)*.5*n.clientWidth,(1-xe.y)*.5*n.clientHeight]}function Pe(Q,oe){let U=new B(2*Q/n.clientWidth-1,1-2*oe/n.clientHeight,.5).unproject(s).sub(s.position).normalize();return U.multiplyScalar(-s.position.y/U.y).add(s.position)}return{scene:i,camera:s,frame:Ne,project:Ce,ground:Pe,resize:R,render(){t.render(i,s)}}}var Cn={tank:{name:"守卫",color:"#62b7ff",bot:"铁岚",hp:1800,range:6,auto:36},healer:{name:"医师",color:"#5ae1a6",bot:"芙铃",hp:1100,range:20,auto:28},blade:{name:"剑士",color:"#ff8866",bot:"朔夜",hp:1300,range:6,auto:48},mage:{name:"星术师",color:"#bc91ff",bot:"星弦",hp:1050,range:20,auto:52}},wo={name:"翻滚",desc:"沿移动方向翻滚，短暂无敌。静止时侧滚",cd:5},Eo={tank:[{name:"破岩斩",desc:"近身斩击，造成 95 点伤害",cd:2,damage:95},{name:"震山盾击",desc:"近身重击，造成 240 点伤害",cd:7.5,damage:240},{name:"坚壁",desc:"全队 4 秒内减伤 65%，击退减半（震波除外）",cd:20,shield:4},{name:"曙光誓约",desc:"造成 720 点伤害，全队恢复 220 点生命",cd:48,damage:720,heal:220},wo],healer:[{name:"灵光",desc:"远程攻击，造成 94 点伤害",cd:2,damage:94},{name:"回春",desc:"为生命比例最低的队员恢复 410 点生命",cd:6.5,heal:410,single:!0},{name:"花雨",desc:"全队恢复 235 点生命",cd:16,heal:235},{name:"万象新生",desc:"造成 480 点伤害，全队恢复 660 点生命",cd:48,damage:480,heal:660},wo],blade:[{name:"流火斩",desc:"近身斩击，造成 138 点伤害",cd:2.1,damage:138},{name:"逐影连斩",desc:"近身连击，造成 360 点伤害",cd:7,damage:360},{name:"汲火",desc:"近身造成 160 点伤害，恢复自身 310 点生命",cd:15,damage:160,heal:310,self:!0},{name:"烬华终式",desc:"释放剑气，造成 1070 点伤害",cd:48,damage:1070},wo],mage:[{name:"星矢",desc:"远程攻击，造成 159 点伤害",cd:2.55,damage:159},{name:"落星",desc:"召唤陨石，造成 406 点伤害",cd:8.5,damage:406},{name:"星幕",desc:"全队 3 秒内减伤 65%，击退减半（震波除外）",cd:24,shield:3},{name:"天穹崩落",desc:"引爆星核，造成 1350 点伤害",cd:48,damage:1350},wo]},yh={1:"初燃",2:"断环",3:"熔心",4:"灰烬风暴"},br=210,ai={rim:{name:"天坠断环",desc:"在外圈坍塌后，接住向外推的第二道波。",stage:2,limit:9},rain:{name:"陨岩阵",desc:"观察岩弹先后顺序，同时躲过直线击退。",stage:2,limit:11},core:{name:"熔心与晶牢",desc:"解救队友，在 31 秒内打碎熔心。",stage:3,limit:35},twins:{name:"双岩侍",desc:"守卫把岩侍带到侧面，击杀后避开熔浆。",stage:4,limit:25},siege:{name:"破阵",desc:"集火有金色标记的岩弹，躲进炸开的缺口。",stage:4,limit:11}},Wd=[[-.4,1.65],[-3.7,4.45],[3.35,2.2],[1.25,5.8]],tx=5.75,To=2.45,An=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),un=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),Ot=n=>n.hp>0,It=(n,e)=>n<=e+1e-8?0:n-e;function Ao(){let n={x:0,z:-2.5,yaw:0,hp:51e3,maxHp:51e3,stage:1,cast:null,next:1.75,auto:1.25,sequence:0,airborne:0,immune:!1,core:null,chains:0,followup:"",salvos:0},e=Object.keys(Cn).map((t,i)=>{let[s,r]=Wd[i],{hp:o,bot:a}=Cn[t];return{id:i,role:t,name:a,human:!1,x:s,z:r,yaw:un({x:s,z:r},n),hp:o,maxHp:o,cd:[0,0,0,0,0],auto:.3+i*.17,shield:0,invuln:0,revive:0,dash:0,knock:0,knockDuration:0,fell:!1,trapped:!1,anchor:0,dx:0,dz:0,moving:!1,damage:0,healing:0,goal:null,think:.2+i*.13,slow:0,burn:0,focus:0,falls:0,launches:0}});return{phase:"lobby",time:0,countdown:0,radius:12,revives:2,prison:null,reason:"",boss:n,players:e,zones:[],events:[],serial:0,adds:[],pools:[],bombs:[],gap:null,drill:"",solved:!1}}function Xd(n){let e=Ao();e.serial=n.serial;for(let t of e.players){let{human:i,name:s}=n.players[t.id];Object.assign(t,{human:i,name:s})}Object.assign(n,e)}function qd(n,e=""){if(n.phase==="lobby"){if(Object.prototype.hasOwnProperty.call(ai,e)){n.drill=e;let t=ai[e].stage;n.radius=e==="rim"?12:t===4?9:10.5,Object.assign(n.boss,{stage:t,z:0,hp:Math.ceil(n.boss.maxHp*(t===2?.76:.46)),next:.5});for(let i of n.players)Object.assign(i,wh(n,i))}n.phase="countdown",n.countdown=3}}function Dt(n,e,t,i){n.events.push({id:++n.serial,t:n.time,type:e,x:t.x,z:t.z,...i})}function Ai(n,e,t=0){if(e.type==="line"){let s=n.x-e.x,r=n.z-e.z,o=Math.sin(e.yaw),a=Math.cos(e.yaw),l=s*o+r*a;return l>=-t&&l<=e.length+t&&Math.abs(s*a-r*o)<=e.width/2+t}let i=An(n,e);if(e.type==="cone"){let s=un(e,n)-e.yaw;return i<=e.r+t&&Math.abs(Math.atan2(Math.sin(s),Math.cos(s)))<=e.half+Math.atan2(t,i)}return i<=e.r+t&&(e.type!=="ring"||i>=e.inner-t)}var nx={1:["rush","pulse","stars","wave","ring","rush","stars","pulse"],2:["chain","vents","cross","bombs","rush","pulse","wave","ring"],3:["chain","bombs","cross","wave","rush","stars","pulse"],4:["cleave","cross","wave","siege","pulse","chain","rush","stars","bombs","cross","ring","wave"]},ix={rush:["熔脊奔流","侧移躲开直线击退",2.65,570],stars:["陨火烙印","离开火圈，防止击退",2.6,430],pulse:["震天连踏","连续全场伤害，开启护盾",2.1,130],wave:["撼岳震波","贴近巨像，震波会将全队推开",3,100],ring:["焰冠合拢","靠近巨像，进入内圈",2.9,630],leap:["天坠断环","站进青色环带，落地后还有击退",3.8,810],recoil:["断环余波","向内走！即将被推向边缘",1.55,85],bombs:["陨岩阵","先站晚爆区，炸完再换位",1.65,0],twins:["双岩苏醒","守卫带往侧面，优先击败岩侍",2.05,0],siege:["天炉封阵","击碎金标岩弹，躲进缺口",8.6,0],chain:["琥珀封印","靠拢队友，合力击碎晶牢",1.8,0],cross:["辐焰裂隙","躲入射线之间，避免被推出场外",2.85,540],vents:["地脉连爆","按顺序避开三轮喷发",2.35,345],burst:["熔心余烬","熔心已破，全队抵御余震",2.25,250],cleave:["炽冠横扫","远离正面，绕到巨像身侧",2.3,810],doom:["永夜降临","尽快击败巨像",5,9999]},yr={x:0,z:0},Wl=n=>Cn[n.role].range,Mh=n=>Math.ceil(n.maxHp*[0,.76,.46,.46,0][n.stage]),sx=n=>Wl(n)===6;function En(n,e,t,i={}){let{duration:s}=n.boss.cast,r={id:++n.serial,type:e,x:t.x,z:t.z,r:0,inner:0,width:0,length:0,yaw:0,push:0,duration:s,...i};r.remaining=r.duration,n.zones.push(r)}function vr(n,e){let t=n.boss,i=n.players.filter(Ot),s=i.filter(p=>p.id!==0);e==="chain"&&(n.prison||!s.length||i.length<2)&&(e="ring");let[r,o,a,l]=ix[e],c=t.stage===4,u=c&&["rush","stars","wave","cross","ring"].includes(e),h=e==="pulse"?[0,3,4,4,5][t.stage]:e==="vents"?3:1,d=e==="pulse"?.62:.96,m=e==="doom"?Math.max(.1,br-n.time):a+(h-1)*d-(u?.22:0),g=i.find(p=>!p.trapped)??n.players[0];e==="chain"&&(g=s[(2+t.chains++)%s.length]),e==="rush"&&t.sequence!==1&&i.length&&(g=i[(t.sequence+t.stage)%i.length]);let x=t.cast={key:e,name:r,hint:o,duration:m,remaining:m,damage:l,target:g.id,hits:h,resolved:0};if(t.yaw=un(t,g),n.zones=[],e==="rush")En(n,"line",t,{width:4.8,length:16,yaw:t.yaw,push:11.8});else if(e==="stars")for(let p of i)p.trapped||En(n,"circle",p,{r:c?2.8:2.55,push:5.7,ox:p.x,oz:p.z});else if(e==="cross"){let p=c?6:4;for(let f=0;f<p;f++)En(n,"line",t,{width:c?2.6:3.25,length:15,yaw:t.yaw+f*2*Math.PI/p,push:9.6})}else if(e==="ring")En(n,"ring",t,{r:15,inner:c?4.55:5.25});else if(e==="wave"||e==="recoil")En(n,"circle",t,{r:15,push:e==="recoil"?3:c?5.25:6.15,ox:t.x,oz:t.z,pierce:!0});else if(e==="pulse")En(n,"circle",yr,{r:n.radius,duration:a,wave:1});else if(e==="cleave")En(n,"cone",t,{r:7.75,yaw:t.yaw,half:1.04,push:5.25});else if(e==="leap")x.nextRadius=c?9:10.5,x.startZ=t.z,t.immune=!0,En(n,"ring",yr,{r:n.radius,inner:x.nextRadius}),En(n,"circle",yr,{r:x.nextRadius*.68});else if(e==="vents"){let p=c?4:3;for(let f=0;f<3;f++)for(let _=0;_<p;_++){let M=t.yaw+2*Math.PI*(_+f/3)/p,v=n.radius*[.47,.67,.36][f],I={x:v*Math.sin(M),z:v*Math.cos(M)};En(n,"circle",I,{r:c?2.15:2.45,duration:a+f*d,wave:f+1,ox:I.x,oz:I.z,push:4.75})}}else e==="bombs"||e==="siege"?rx(n,e==="siege"):e!=="chain"&&e!=="twins"&&En(n,"circle",yr,{r:n.radius})}function bh(n){return!n.bombs.length&&!n.adds.length?n.zones:[...n.zones,...n.bombs.filter(e=>e.delay<=0),...n.adds.flatMap(e=>e.cast?[e.cast]:[])]}function Yd(n,e){let t=null;for(let i of bh(n))i.push&&(!t||i.remaining<t.remaining)&&Ai(e,i)&&(t=i);return t?Co(n,e,t):null}function Co(n,e,t){let i=t.remaining||0,r=e.anchor>i||!t.pierce&&e.invuln>i?0:(t.push||0)*(!t.pierce&&e.shield>i?.5:1),o=e.x-(t.ox??t.x),a=e.z-(t.oz??t.z),l=t.type==="line"?t.yaw:o||a?Math.atan2(o,a):un(n.boss,e),c=Math.sin(l),u=Math.cos(l),h=e.x+c*r,d=e.z+u*r;return{x:h,z:d,dx:c,dz:u,distance:r,fall:Math.hypot(h,d)>n.radius}}function Ro(n,e,t){e.hp=e.shield=e.invuln=e.knock=e.dash=e.anchor=0,e.goal=null,e.fell=t,e.slow=e.burn=e.focus=0,t&&e.falls++,e.moving=e.trapped=!1,n.revives>0&&(n.revives--,e.revive=5),Dt(n,"down",e,{target:e.id,fall:t})}function Mr(n,e,t,i){if(!Ot(e)||e.trapped||e.invuln&&!i?.pierce)return;let s=Math.min(e.hp,Math.round(t*(e.role==="tank"?.8:1)*(e.shield?.35:1)));if(e.hp-=s,Dt(n,"hit",e,{target:e.id,amount:s}),!Ot(e))return Ro(n,e,!1);if(!i?.push)return;let r=Co(n,e,i);r.distance&&(e.knockDuration=e.knock=.24+r.distance*.022,e.launches++,e.dx=r.dx*r.distance/e.knock,e.dz=r.dz*r.distance/e.knock,e.dash=0,e.goal=null,Dt(n,"knock",e,{target:e.id,dx:r.dx,dz:r.dz,distance:r.distance,fall:r.fall}))}function rx(n,e){let t=n.boss,i=Math.PI/3;n.gap=null;let s=(o,a,l,c,u,h,d=!1)=>{let m=d?1930:0;n.bombs.push({id:++n.serial,type:"circle",x:o,z:a,r:c,ox:o,oz:a,push:e?7.6:4.4,wave:l,delay:h,flight:.59,remaining:u,duration:u,siege:e,weak:d,hp:m,maxHp:m,landed:!1})};if(e){let o=(t.salvos++%2?1:-1)*Math.PI/6;for(let a=0;a<6;a++){let l=o+a*i;s(6.85*Math.sin(l),6.85*Math.cos(l),1,5.05,t.cast.duration,.08*a,a===0)}s(0,0,1,5.05,t.cast.duration,.5);return}let r=t.salvos++%2;if(t.stage===2)[0,-1,1].forEach((o,a)=>{for(let l of[-1,0,1]){let c=l*5.3,u=o*5.65;s(r?u:c,r?c:u,a+1,3.9,3.85+a*1.65,a*.66)}});else{let o=Math.PI/4,a=r?o*.5:0;for(let l=0;l<4;l++){let c=a+l*o;for(let u of[-1,1]){let h=u*n.radius*.64;s(h*Math.sin(c),h*Math.cos(c),l+1,3.65,3.6+l*1.07,.44*l)}}s(0,0,5,4.5,7.88,1.76)}}function ox(n,e){if(!n.bombs.length)return;let t=[];for(let s of n.bombs)s.delay=It(s.delay,e),s.delay||(s.flight=It(s.flight,e)),!s.flight&&!s.landed&&(s.landed=!0,Dt(n,"land",s,{wave:s.wave})),s.remaining=It(s.remaining,e),s.remaining||t.push(s);if(!t.length)return;let i=t[0].siege;for(let s of t)Dt(n,"blast",s,{zone:s});for(let s of n.players){let r=t.find(o=>Ai(s,o));!r||!Ot(s)||s.trapped||(i?Ro(n,s,!1):Mr(n,s,480,r))}n.bombs=n.bombs.filter(s=>s.remaining>0),i&&(n.drill==="siege"&&(n.solved=!!n.gap),n.gap=null)}function ax(n){for(let e of[-1,1]){let t={id:++n.serial,x:e*6.45,z:-1.55,yaw:-e*1.15,sign:e,hp:2800,maxHp:2800,cast:null,next:e<0?1.85:3.35,age:0,moving:!1,speed:0,aim:0};n.adds.push(t),Dt(n,"summon",t,{add:t.id,sign:e})}}function lx(n,e){let t=n.players.find(i=>Ot(i)&&!i.trapped);for(let i of n.adds){if(i.age+=e,i.moving=!1,i.cast){let l=i.cast;if(l.remaining=It(l.remaining,e),!l.remaining){Dt(n,"smash",i,{add:i.id,zone:l});for(let c of n.players)Ai(c,l)&&Mr(n,c,268,l);i.cast=null,i.next=3.5}continue}if(!t||i.age<.66)continue;i.aim=t.id;let s=un(i,t),r=An(t,i);if(i.yaw=s,i.next=It(i.next,e),!i.next){i.cast={id:++n.serial,type:"line",x:i.x,z:i.z,yaw:s,width:2.56,length:9.25,push:3.55,remaining:1.75,duration:1.75};continue}if(r>2.35){let l=s,c=An(i,n.boss),u=un(i,n.boss)-s;c*Math.cos(u)>0&&c*Math.cos(u)<r&&Math.abs(c*Math.sin(u))<3.4&&(l=un(i,n.boss)-Math.sign(Math.sin(u)||i.sign)*Math.asin(Math.min(1,3.4/c)));let h=Math.min(r-2.35,e*2.85);i.x+=h*Math.sin(l),i.z+=h*Math.cos(l),i.moving=!0}for(let l of n.adds)if(l!==i&&An(l,i)<2.55){let c=un(l,i);i.x+=Math.sin(c)*e,i.z+=Math.cos(c)*e}let o=Math.hypot(i.x,i.z),a=Math.max(3.1,Math.min(o,n.radius-1));i.x*=a/(o||1),i.z*=a/(o||1)}for(let i of n.pools)i.remaining=It(i.remaining,e);n.pools.length&&(n.pools=n.pools.filter(i=>i.remaining>0));for(let i of n.players)i.burn=It(i.burn,e),i.slow=It(i.slow,e),!(!Ot(i)||i.trapped||!n.pools.some(s=>Ai(i,s)))&&(i.slow=.45,i.burn||(Mr(n,i,88),i.burn=.86))}function Sh(n,e){let t=n.boss;t.stage=e,t.sequence=0,t.next=.85,t.immune=!1,Dt(n,"stage",t,{stage:e}),e===3?(t.core={hp:8500,maxHp:8500,duration:31,remaining:31},Dt(n,"core",t,{broken:!1})):(t.core=null,vr(n,"leap"))}function cx(n,e){let t=n.players[e];Ot(t)&&(t.moving=!1,t.dash=t.knock=0,t.trapped=!0,t.goal=null,n.prison={target:e,x:t.x,z:t.z,hp:1380,maxHp:1380,duration:8.5,remaining:8.5},Dt(n,"chain",t,{target:e}))}function hx(n,e,t){let i=n.boss;for(let s of t)Dt(n,"impact",s,{zone:s,key:e.key});if(e.key==="chain")return cx(n,e.target);if(e.key==="twins")return ax(n);if(!(e.key==="bombs"||e.key==="siege")){if(e.key==="doom")return ws(n,"lost","巨像狂暴");e.key==="leap"&&(i.x=i.z=i.airborne=0,i.immune=!1,n.radius=e.nextRadius,i.followup="recoil"),e.key==="recoil"&&i.stage===4&&(i.followup="twins");for(let s of n.players){if(!Ot(s)||s.trapped)continue;if(e.key==="leap"){let o=Math.hypot(s.x,s.z);o>=n.radius?Ro(n,s,!0):Mr(n,s,e.damage*Math.max(.13,1-o/n.radius));continue}let r=t.find(o=>Ai(s,o));r&&Mr(n,s,e.damage,r)}}}function ux(n,e){let t=n.boss,i=t.cast;if(i.remaining=It(i.remaining,e),i.key==="leap"){let r=1-i.remaining/i.duration,o=Math.min(1,Math.max(0,(r-.14)/.86)),a=o<.45?1-(1-o/.45)**2:1-((o-.45)/.55)**3;t.airborne=Math.max(0,a),t.z=i.startZ*(1-o*o*(3-2*o))}for(let r of n.zones)r.remaining=It(r.remaining,e);let s=n.zones.filter(r=>!r.remaining);if((s.length||!i.remaining)&&(i.resolved++,hx(n,i,s),n.zones=n.zones.filter(r=>r.remaining),i.key==="pulse"&&i.resolved<i.hits)){let r=i.remaining-(i.hits-i.resolved-1)*.62;En(n,"circle",yr,{r:n.radius,duration:r,wave:i.resolved+1})}if(!(i.remaining||n.phase!=="fight")){t.cast=null,t.next=i.key==="bombs"?.31:t.stage===1?1.65:t.stage===4?.98:1.26;for(let r of n.players)r.goal=null;i.key==="burst"&&!n.drill&&Sh(n,4)}}function dx(n,e){let t=n.boss;if(ox(n,e),lx(n,e),n.prison&&(n.prison.remaining=It(n.prison.remaining,e),!n.prison.remaining)){let s=n.players[n.prison.target];n.prison=null,Ro(n,s,!1)}if(t.core?.hp&&(t.core.remaining=It(t.core.remaining,e),!t.core.remaining))return ws(n,"lost","熔心引爆");if(t.cast)return ux(n,e);if(n.time>=br-5)return vr(n,"doom");if(t.followup){let s=t.followup;return t.followup="",vr(n,s)}if(!n.drill&&!n.bombs.length&&!n.prison){if(t.stage<3&&t.hp<=Mh(t))return Sh(n,t.stage+1);if(t.stage===3&&!t.core.hp)return vr(n,"burst")}let i=n.players.find(s=>Ot(s)&&!s.trapped);if(i)if(t.yaw=un(t,i),t.next=It(t.next,e),t.auto=It(t.auto,e),t.next)t.auto||(Mr(n,i,t.stage===4?175:155),t.auto=1.65);else{if(n.drill&&n.drill!=="core"){let r={rim:["leap"],rain:["bombs","rush"],twins:["twins","stars"],siege:["siege"]}[n.drill][t.sequence];r&&(t.sequence++,vr(n,r));return}let s=nx[t.stage];vr(n,s[t.sequence++%s.length])}}function wh(n,e){let[t,i]=Wd[e.id],s={x:t,z:i+n.boss.z+2.5-(sx(e)?0:1)},r=Math.hypot(s.x,s.z);return r>=n.radius-1&&(s.x*=(n.radius-1)/r,s.z*=(n.radius-1)/r),s}function fx(n,e){let t=n.boss,i=t.cast;if(i?.key==="leap"){let d=un(yr,e),m=i.nextRadius-3.8;return{x:m*Math.sin(d),z:m*Math.cos(d)}}let{at:s,to:r}=Ci(n,e);if(n.gap||r==="bomb"){let d=n.gap||s,m=e.id*Math.PI*.5;return{x:d.x+.72*Math.sin(m),z:d.z+.72*Math.cos(m)}}let o=wh(n,e);n.adds.length&&e.id===0&&(o={x:-5.8,z:3});let a=i&&!["doom","burst","pulse","chain","bombs","twins"].includes(i.key),l=bh(n);if(!a&&!n.prison&&!n.adds.length&&!n.pools.length&&!n.bombs.length&&i?.key!=="chain")return o;let c=un(t,e),u=o,h=1/0;for(let d=0;d<40;d++){let m=c+d*Math.PI/20,g=Math.sin(m),x=Math.cos(m);for(let p=2.85;p<n.radius+2.5;p+=.5){let f={x:t.x+p*g,z:t.z+p*x};if(Math.hypot(f.x,f.z)>n.radius-.5)continue;let _=An(e,f)+.45*An(o,f),M=An(f,s)-Wl(e)+.3;M>0&&(_+=(s!==t?4:1.1)*M),n.adds.length&&e.id===0&&(_+=An(o,f)*1.35),i?.key==="chain"&&(_+=1.45*Math.abs(p-3.3)),Math.cos(m-c)<-.25&&(_+=3.1);for(let v of n.pools)Ai(f,v,.42)&&(_+=18);for(let v of l)if(v.pierce){let I=Co(n,f,v);Math.hypot(I.x,I.z)>n.radius-.48&&(_+=400),_+=.25*p}else v.wave&&v.flight!=null?Ai(f,v,.45)&&(_+=v.remaining>3.2?1.7:120/(v.remaining+.25)):(v.push||a)&&Ai(f,v,.41)&&(_+=125/(v.remaining+.2));if(!(_>=h)){for(let v of n.players)v!==e&&Ot(v)&&(_+=Math.max(0,1.55-An(f,v.goal||v)));_<h&&(u=f,h=_)}}}return u}function px(n,e,t){let i=n.boss,s=i.cast,r=s&&["pulse","burst","doom"].includes(s.key),o=[n.zones[0]?.id||s?.key,n.prison?.target,n.bombs[0]?.id,n.gap?.x,n.adds[0]?.cast?.id,n.adds[1]?.cast?.id,n.pools[0]?.id,n.adds.length||n.bombs.length?Math.floor(n.time*3):0].join("/"),a=s&&s.duration-s.remaining<.28+e.id*.045;(!e.goal||e.goal.plan!==o)&&!a&&(e.goal={...fx(n,e),plan:o});let l=(e.goal?.x??e.x)-e.x,c=(e.goal?.z??e.z)-e.z,u=Math.hypot(l,c);if(u>.13){l/=u,c/=u;let d=i.x-e.x,m=i.z-e.z,g=l*d+c*m,x=l*m-c*d;if(s?.key!=="leap"&&g>0&&g<u&&Math.abs(x)<To+.12){let p=Math.atan2(d,m)+Math.sign(x||1)*Math.asin(Math.min(1,(To+.14)/Math.hypot(d,m)));l=Math.sin(p),c=Math.cos(p)}}else l=c=0;let h=[];if(!r&&!["leap","wave","recoil","siege"].includes(s?.key)&&bh(n).some(d=>d.remaining<.21&&Ai(e,d))&&h.push(4),e.think=It(e.think,t),!e.think){e.think=.55,h.push(0);let d=n.players.filter(Ot);if(e.role==="healer"){let m=d.filter(g=>g.maxHp-g.hp>=180);d.some(g=>g.hp<=g.maxHp*.74)&&h.push(1),(m.length>=2||d.some(g=>g.hp<g.maxHp*.45))&&h.push(2),(m.length>=3||d.some(g=>g.hp<g.maxHp*.35))&&h.push(3)}else h.push(1,3),e.role==="blade"?e.hp<e.maxHp*.85&&h.push(2):r&&!s.resolved&&n.zones[0]?.remaining<(e.role==="tank"?1.2:.58)&&d.some(m=>m.shield<n.zones[0].remaining)&&h.push(2)}return{x:l,z:c,keys:h}}function vh(n,e,t,i,s){if(e.x+=t,e.z+=i,!s&&n.boss.cast?.key!=="leap"&&An(e,n.boss)<To){let o=un(n.boss,e);e.x=n.boss.x+To*Math.sin(o),e.z=n.boss.z+To*Math.cos(o)}let r=Math.hypot(e.x,e.z);s?r>n.radius&&Ro(n,e,!0):r>n.radius-.15&&(e.x*=(n.radius-.15)/r,e.z*=(n.radius-.15)/r)}function Ci(n,e){let t=n.boss;if(n.prison)return{to:"prison",at:n.prison};let i=n.bombs.find(s=>s.weak);if(i)return{to:"bomb",at:i,locked:!i.landed||i.duration-i.remaining<1.2};if(n.adds.length){let s=n.adds.find(r=>r.id===e.focus)||n.adds[0];return{to:"add",at:s,locked:s.age<.65}}return t.core?.hp?{to:"core",at:t}:{to:"boss",at:t,locked:t.immune||t.hp<=Mh(t)||!!n.drill}}function Zd(n,e,t){n.phase!=="fight"||!n.adds.some(i=>i.id===t)||(e.focus=t,e.goal=null)}function $d(n,e,t,i){let s=n.boss,{to:r,at:o,locked:a}=Ci(n,e);if(a)return;let l=r==="core"?s.core:o,c=r==="boss"?Mh(s):0,u=Math.min(l.hp-c,i);if(e.damage+=u,l.hp-=u,Dt(n,"attack",e,{player:e.id,skill:t,tx:o.x,tz:o.z,amount:u,to:r,mark:o.id}),!(l.hp>c))if(r==="add"){n.adds=n.adds.filter(h=>h!==o);for(let h of n.players)h.focus===o.id&&(h.focus=0),h.goal=null;n.pools.push({id:++n.serial,type:"circle",x:o.x,z:o.z,r:2.25,remaining:12,duration:12}),Dt(n,"shatter",o,{add:o.id,sign:o.sign}),n.drill==="twins"&&!n.adds.length&&(n.solved=!0)}else if(r==="bomb")n.bombs=n.bombs.filter(h=>h!==o),n.gap={x:o.x,z:o.z,r:1.78},s.cast&&(s.cast.hint="进入青色缺口，避开爆炸"),Dt(n,"disarm",o,{});else if(r==="prison"){let h=n.players[o.target];h.trapped=!1,h.invuln=Math.max(h.invuln,1.45);for(let d of n.players)Ot(d)&&(d.anchor=5);Dt(n,"break",o,{target:o.target}),n.prison=null}else r==="core"?(Dt(n,"core",s,{broken:!0}),s.immune=!0,n.drill==="core"&&(n.solved=!0)):s.stage<4&&(s.immune=!0)}function mx(n,e,t){let i=Eo[e.role][t];if(!e.cd[t]){if(i.damage){let s=Ci(n,e);if(s.locked||t!==3&&An(e,s.at)>Wl(e))return;$d(n,e,t,i.damage)}if(i.shield)for(let s of n.players.filter(Ot))s.shield=Math.max(s.shield,i.shield),Dt(n,"shield",s,{player:e.id,target:s.id,skill:t});if(i.heal){let s=n.players.filter(r=>Ot(r)&&r.hp<r.maxHp);if(i.self&&(s=[e]),i.single&&(s=s.sort((r,o)=>r.hp/r.maxHp-o.hp/o.maxHp).slice(0,1)),!s.length&&!i.damage)return;for(let r of s){let o=Math.min(r.maxHp-r.hp,i.heal);o&&(r.hp+=o,e.healing+=o,Dt(n,"heal",r,{player:e.id,target:r.id,skill:t,amount:o}))}}e.cd[t]=i.cd}}function gx(n,e,t,i){for(let u=0;u<5;u++)e.cd[u]=It(e.cd[u],i);for(let u of["auto","invuln","shield","anchor"])e[u]=It(e[u],i);if(!Ot(e)){if(!e.revive)return;e.revive=It(e.revive,i),e.revive||(e.hp=Math.round(e.maxHp*.65),Object.assign(e,wh(n,e)),e.fell=!1,e.anchor=e.invuln=3,Dt(n,"revive",e,{target:e.id}));return}if(e.trapped)return;if(e.knock){let u=Math.min(e.knock,i);vh(n,e,e.dx*u,e.dz*u,!0),e.knock=It(e.knock,i);return}e.human||(t=px(n,e,i));let s=t?.keys??[],r=t?.x||0,o=t?.z||0,a=Math.hypot(r,o);if(s.includes(4)&&!e.cd[4]){let u=a?Math.atan2(r,o):un(e,n.boss)+Math.PI/2;e.dx=Math.sin(u)*18,e.dz=Math.cos(u)*18,e.dash=.2,e.invuln=Math.max(.48,e.invuln),e.cd[4]=wo.cd,Dt(n,"dash",e,{player:e.id})}if(e.moving=!!(a||e.dash),e.dash){let u=Math.min(i,e.dash);vh(n,e,e.dx*u,e.dz*u,!1),e.dash=It(e.dash,i)}else{let u=tx*(e.slow?.54:1)*i/Math.max(1,a);vh(n,e,r*u,o*u,!1)}let{at:l,locked:c}=Ci(n,e);e.yaw=un(e,l),!e.auto&&!c&&An(e,l)<=Wl(e)&&($d(n,e,-1,Cn[e.role].auto),e.auto=1.6);for(let u=0;u<4;u++)s.includes(u)&&mx(n,e,u)}function ws(n,e,t){n.phase=e,n.reason=t,n.zones=[],n.boss.cast=null;for(let i of n.players)i.moving=!1}function Jd(n,e,t){if(n.phase==="countdown"){if(n.countdown=It(n.countdown,t),!n.countdown&&(n.phase="fight",n.drill)){if(n.revives=0,n.drill==="twins"||n.drill==="siege")for(let s of n.players)s.cd[3]=12;n.drill==="core"&&Sh(n,3)}return}if(n.phase!=="fight")return;for(n.time+=t;n.events.length&&n.time-n.events[0].t>.7;)n.events.shift();for(let s of n.players)gx(n,s,e?.[s.id],t);if(!Ot(n.boss))return ws(n,"won","巨像已倒下");if(dx(n,t),n.phase!=="fight")return;if(n.time>=br)return ws(n,"lost","巨像狂暴");let i=n.players.filter(s=>s.human);if(n.drill){let s=i.find(r=>!Ot(r));if(s)return ws(n,"lost",s.name+(s.fell?"坠落":"倒地"));if(n.solved||n.time>=ai[n.drill].limit){let r=n.solved||n.drill==="rain"||n.drill==="rim";return ws(n,r?"won":"lost",r?"演练通过":"演练超时")}}(i.length?i:n.players).some(s=>Ot(s)||s.revive)||ws(n,"lost","队伍已倒下")}var Sr=n=>new B(...n),ci=n=>16777216+n,{PI:Ri,sin:rt,cos:li}=Math,Rt=1052705,kt=2104624,Ht=3355206,Zi=4802653,Xn=9523242,Ze=15309373,rn=ci(16265994),Wn=ci(16742414),Xl=ci(16767846),Eh=ci(16775361),Kd=7835057,$i=16380383,xx=16760214,dt=[0,0,0],Io=2*Ri,{damp:Vt}=_s,nn=n=>Math.max(0,Math.min(1,n));function Bt(n,e,t){let i=nn((t-n)/(e-n));return i*i*(3-2*i)}function Ct(n,e,t,i,s){return Bt(e,t,n)*(1-Bt(i,s,n))}function Ah(){return[new Zt({vertexColors:!0,flatShading:!0,side:zt,roughness:.72,metalness:.1}),new At({vertexColors:!0,side:zt,toneMapped:!1})]}var Th=class{constructor(){this.batches=[{p:[],c:[]},{p:[],c:[]}],this.mat=new ut,this.color=new Xe}frame(e,t,i,s=[1,1,1]){let r=this.mat;this.mat=r.clone().multiply(new ut().compose(Sr(e),new xn().setFromEuler(new Yt(...t)),Sr(s))),i(this),this.mat=r}both(e){for(let t of[1,-1])this.frame(dt,dt,()=>e(t),[t,1,1])}tri(e,t,i,s,r=1){let o=this.batches[e>>>24];this.color.setHex(e&16777215).multiplyScalar(r);for(let a of[t,i,s]){let l=Sr(a).applyMatrix4(this.mat);o.p.push(l.x,l.y,l.z),o.c.push(this.color.r,this.color.g,this.color.b)}}loft(e,t,i=8,s=0){let r=t.map(([o,a,l=a,c=0,u=0],h)=>Array.from({length:i},(d,m)=>{let g=(m+.5)*Ri*2/i,x=1+s*rt(m*43.1+h*132.8);return[c+a*x*rt(g),o+s*a*li(m*11.8+h*2.9)*.45,u+l*x*li(g)]}));for(let o=0;o<i;++o){let a=(o+1)%i,l=e>=16777216?1:.95+.13*rt(o*13.2);for(let c=1;c<r.length;++c){let u=t[c-1][5]??e,h=r[c-1],d=r[c];this.tri(u,h[o],h[a],d[a],l),this.tri(u,d[a],d[o],h[o],l*(1-s))}for(let c of[0,r.length-1]){let[u,,,h=0,d=0]=t[c];this.tri(c===0?e:t[c][5]??e,[h,u,d],r[c][o],r[c][a],l)}}}rod(e,t,i,s,r=s,o=6){let a=Sr(i).sub(Sr(t)),l=a.length(),c=new xn().setFromUnitVectors(new B(0,1,0),a.normalize()),u=this.mat;this.mat=u.clone().multiply(new ut().compose(Sr(t),c,new B(1,1,1))),this.loft(e,[[0,s],[l,r]],o),this.mat=u}line(e,t,i,s=4){for(let r=1;r<i.length;r++)this.rod(e,i[r-1],i[r],t,t,s)}rock(e,[t,i,s],[r,o,a],l=.05,c=7){this.loft(e,[[i-o,r*.52,a*.55,t,s],[i-o*.48,r*.94,a*.91,t,s],[i+o*.43,r,a,t,s],[i+o,r*.57,a*.6,t,s]],c,l)}plate(e,t,i){for(let s=0;s<t.length;s++)this.tri(e,t[s],t[(s+1)%t.length],i,1-.06*(s%3))}diamond(e,[t,i,s],r,o,a){this.plate(e,[[t,i+o,s],[t-r,i,s],[t,i-o,s],[t+r,i,s]],[t,i,s+a])}finish(e,t){this.batches.forEach(({p:i,c:s},r)=>{if(!i.length)return;let o=new Mt;o.setAttribute("position",new it(i,3)),o.setAttribute("color",new it(s,3)),o.computeVertexNormals();let a=new et(o,t[r]);a.castShadow=a.receiveShadow=r===0,e.add(a)})}};function Ii(n,e){let t=new at;return t.position.set(...e),n.add(t),t}function bt(n,e,t,i){let s=Ii(n,e),r=new Th;return i(r),r.finish(s,t),s}function sn(n,[e,t,i],[s,r,o],a,l=!0){n.frame([e,t,i],dt,()=>{n.loft(kt,[[0,a*.85,a*.92,0,0,Rt],[r*.22,a,a*.82,s*.16,o*.14,Ht],[r*.64,a*.59,a*.46,s*.53,o*.58,kt],[r,a*.03,a*.03,s,o]],5,.055);let c=[s*.08,r*.12,a*.87+o*.07],u=[s*.27,r*.4,a*.64+o*.32],h=[s*.64,r*.73,a*.37+o*.67];n.tri(l?rn:Xn,[c[0]-a*.24,c[1],c[2]],u,[s*.35,r*.19,a*.77+o*.12]),n.tri(l?Wn:Ze,[u[0]-a*.13,u[1],u[2]],h,[c[0]+a*.16,c[1],c[2]])})}function _x(n){n.loft(Rt,[[.01,.69,.92,0,.25],[.28,.82,1,0,.24,Ht],[.56,.75,.78,0,.15,kt],[.74,.59,.55,0,0,rn],[.86,.56,.55]],7,.06);for(let e=-1;e<=1;e++)n.rock(Ht,[e*.4,.28,1.04-Math.abs(e)*.06],[.25,.25,.4],.08,5)}function vx(n){n.loft(Rt,[[.08,.65,.64,0,0,Zi],[.64,.72,.73,0,.09,Rt],[.74,.63,.62,0,.09,rn],[.83,.59,.58]],7,.06),n.rock(Ht,[0,.56,.53],[.66,.58,.47],.09),n.diamond(Xn,[0,.49,.93],.54,.57,.2),n.diamond(kt,[0,.51,.99],.42,.46,.22),n.diamond(Wn,[0,.55,1.2],.1,.19,.05),sn(n,[.39,.37,.22],[.39,.84,-.09],.33,!1)}function yx(n){n.loft(kt,[[-.54,.87,.7,0,0,Rt],[-.22,1.25,.86,0,0,Xn],[-.01,1.16,.89,0,0,Ze],[.07,1.13,.86,0,0,Rt],[.42,1.05,.76,0,0,rn],[.56,1.28,.87,0,0,kt],[1.13,1.72,1.05,0,0,Wn],[1.33,1.88,1.07,0,0,Ht],[1.98,1.93,.98,0,-.13,Rt],[2.27,1.24,.86,0,-.22]],10,.04),n.both(()=>{n.rock(Ht,[.9,-.1,.33],[.58,.48,.57],.1);for(let e=0;e<3;e++)n.frame([0,.12+e*.32,.84+e*.095],dt,()=>{let t=1.1+e*.19;n.plate(e===0?Ht:kt,[[.03,.19,.04],[t,.62,-.35],[t-.12,.16,-.38],[.21,-.13,.07]],[.52,.19,.14]),n.line(e===0?Ze:rn,.037,[[.12,.18,.09],[.55,.34,.1],[t,.63,-.34]])});n.plate(Zi,[[.29,1.78,1.05],[1.2,2.24,.55],[1.9,1.99,.49],[1.57,1.29,.68],[.56,.89,1.15]],[.99,1.61,1.18]),n.plate(kt,[[.48,1.45,1.24],[1.2,1.72,1.08],[1.71,1.87,.87],[1.43,1.35,1.02],[.66,.97,1.22]],[1.03,1.49,1.29]),n.line(Ze,.072,[[.59,.95,1.23],[1.41,1.37,1.04],[1.77,1.91,.86]]),n.line(rn,.055,[[.49,1.32,1.29],[1.03,1.53,1.31],[1.18,1.74,1.14],[1.61,1.88,.94]]),n.line(Wn,.025,[[.73,1.44,1.3],[1.03,1.53,1.33],[1.18,1.74,1.16]]),sn(n,[.79,1.81,-.46],[.66,1.36,-.48],.49),sn(n,[.39,1.68,-.82],[.24,1.13,-.66],.37,!1),n.line(Wn,.055,[[.12,.25,-.8],[.61,1.05,-1],[.42,1.34,-1.05],[.89,1.94,-.96]])}),n.diamond(Ze,[0,-.08,.84],.52,.4,.23),n.diamond(Rt,[0,-.08,.93],.41,.33,.25),n.diamond(Wn,[0,-.08,1.16],.11,.14,.06)}function Mx(n){n.diamond(Xn,dt,.77,.91,.3),n.diamond(Ze,[0,0,.1],.68,.81,.28),n.diamond(Rt,[0,0,.18],.56,.69,.24),n.diamond(rn,[0,0,.27],.47,.56,.25),n.diamond(Wn,[0,0,.38],.36,.44,.22),n.diamond(Xl,[0,0,.5],.22,.34,.18),n.diamond(Eh,[0,0,.62],.1,.22,.13)}function bx(n){n.rock(Rt,dt,[.88,.86,.75],.04,8),n.rock(kt,[0,.28,0],[.92,.68,.7],.09),n.both(()=>{n.plate(Ht,[[.08,-.26,.84],[.78,.09,.54],[.94,-.24,.45],[.53,-.78,.51],[.26,-.64,.76]],[.54,-.28,.83]),n.line(Ze,.05,[[.26,-.63,.79],[.53,-.46,.82],[.75,-.16,.69]]),n.plate(Rt,[[.03,.21,.82],[.85,.23,.61],[.62,-.13,.75],[.13,-.28,.86]],[.41,0,.83]),n.plate(rn,[[.055,-.02,.88],[.81,.19,.67],[.59,-.09,.8],[.18,-.26,.92]],[.33,-.06,.95]),n.tri(Eh,[.14,-.075,.98],[.72,.12,.79],[.23,-.185,.99]),n.plate(Xn,[[0,.06,.92],[.91,.36,.52],[1,.71,.23],[.19,.5,.7]],[.52,.43,.8]),n.plate(Zi,[[.01,.27,.92],[.74,.49,.76],[.87,.92,.25],[.15,.81,.6]],[.49,.73,.78]),n.line(Ze,.064,[[.04,.046,.94],[.7,.3,.76],[.96,.5,.48]]),sn(n,[.65,.34,.04],[.79,1.28,-.41],.4),sn(n,[.41,.62,-.22],[.28,1.1,-.31],.31,!1),sn(n,[.65,-.27,-.15],[.74,.86,-.62],.35,!1)}),n.diamond(Ze,[0,.46,.78],.28,.59,.25),n.diamond(Wn,[0,.49,.86],.2,.42,.25),n.diamond(Xl,[0,.49,1.02],.11,.24,.15),sn(n,[0,.67,.26],[0,1.17,-.25],.32),n.diamond(Rt,[0,-.46,.82],.45,.53,.32),n.diamond(Xn,[0,-.36,.9],.24,.43,.29),n.diamond(Ht,[0,-.35,.99],.17,.38,.27),n.both(()=>n.line(Wn,.029,[[.29,-.36,1],[.26,-.6,.99],[.14,-.8,.95]]))}function Sx(n,e){n.rod(kt,dt,[.41,-1.22,.28],.71,.44,8),n.rod(rn,[.3,-.86,.2],[.4,-1.19,.28],.57,.48,8),n.loft(Rt,[[-.68,.76,.71,0,0,Xn],[-.56,1,.85,0,0,Ze],[-.46,1.08,.89,0,0,kt],[-.16,1.15,.99,0,0,rn],[-.06,1.17,1,0,0,Zi],[.44,1.02,.91,0,-.05,Ht],[.71,.75,.64,-.1,-.08]],8,.05),n.plate(Ht,[[-.82,.21,.65],[.19,.53,.78],[.92,.21,.63],[.44,-.32,.97],[-.32,-.42,.94]],[.02,.17,1.12]),n.line(Ze,.047,[[-.53,-.24,.91],[-.1,-.5,.98],[.38,-.37,.98],[.92,.09,.65]]),n.line(rn,.046,[[-.61,.15,.86],[-.23,.24,1.056],[-.08,.123,1.11],[.32,.23,1.036],[.58,.391,.762]]),n.diamond(Xn,[.03,.12,1.07],.37,.41,.1),n.diamond(Wn,[.03,.12,1.1],.21,.26,.15),sn(n,[-.28,.35,-.18],[.13,1.16,-.55],.46),sn(n,[.19,.29,-.22],[.84,e===1?1.54:1.28,-.57],.59),sn(n,[.67,.04,-.18],[1.05,e===1?.97:1.16,-.19],.47,!1),sn(n,[.85,-.24,.22],[.85,.52,.07],.32),sn(n,[.39,.1,.45],[.39,.94,.05],.36)}function wx(n){n.frame(dt,[-.42,0,.14],()=>{n.loft(Rt,[[-1.45,.57,.56,0,0,rn],[-1.31,.68,.64,0,0,Ze],[-1.22,.78,.74,0,0,Xn],[-1.07,.83,.79,0,0,kt],[-.55,.91,.88,0,0,Ht],[-.33,.87,.81,0,0,Ze],[-.24,.81,.77,0,0,Rt],[.04,.55,.55]],8,.055),n.line(rn,.06,[[-.57,-.44,.57],[-.21,-.88,.79],[.19,-.63,.84],[.71,-1.08,.43]]),n.line(Wn,.043,[[-.22,-.85,.81],[.06,-1.22,.74]]),sn(n,[.53,-.78,0],[.76,.88,-.18],.36,!1),n.rock(kt,[0,-1.76,.06],[.85,.69,.75],.09),n.rock(rn,[0,-1.84,.41],[.73,.51,.38],.025);for(let e=0;e<4;e++){let t=(e-1.5)*.39,i=.74-t*t*.31,s=-1.98+t*.18;n.rock(e===1?Zi:Ht,[t,s,i],[.215,.48-Math.abs(t)*.16,.33],.13,5),e<3&&n.rod(rn,[t+.196,s-.192,i+.134],[t+.196,s+.25,i+.119],.018,.053,4),n.rock(kt,[t,s-.34,i-.21],[.25,.26,.37],.12,5)}n.rock(Zi,[-.66,-1.62,.38],[.38,.36,.48],.14,5),n.rock(Ht,[-.77,-1.92,.56],[.29,.36,.32],.12,5)})}function st(n,e,t=e){return[...n,...e,...t]}var Tx=st([0,0,0,0,0,0,0],[0,0,0,0,0]),jd={rush:[st([.18,-.13,.58,.1,.29,-.36,.16],[1.36,.28,.46,.83,-.12],[.37,.14,-.49,.44,-.22]),st([.49,.4,-.38,-.09,-.24,.43,-.13],[.29,-.05,-.39,.32,-.26],[-.3,.48,.37,.53,0])],stars:[st([-.14,-.21,.09,-.08,-.13,-.12,-.31],[1.65,.67,.42,.52,-.09],[1.48,.81,.32,.64,-.1]),st([.27,.21,-.07,.07,.09,.2,.16],[.74,.28,-.41,.23,-.41],[.58,.35,-.32,.37,-.25])],pulse:[st([-.08,-.12,.18,.17,-.34,-.16,.09],[.54,.48,.28,.72,-.33],[.14,.21,-.13,.56,-.2]),st([.43,.18,-.05,-.11,.23,.12,.15],[.17,.32,.08,.22,.05],[.29,.48,.48,.47,-.18])],ring:[st([.16,.1,-.17,.04,-.23,-.14,.1],[.88,.74,.94,.18,.16],[.78,.76,.96,.33,.19]),st([.25,.16,.07,-.02,.03,.26,-.03],[.68,.12,-.81,.68,-.49],[.56,.09,-.87,.76,-.61])],wave:[st([.42,.17,.04,-.03,.04,-.33,.21],[.36,.07,-.61,1.08,-.39]),st([-.1,-.13,-.04,.02,0,.29,-.22],[.92,.56,.74,.05,.24])],leap:[st([-.11,-.18,.17,.08,0,-.07,-.21],[1.45,.39,.31,.57,-.15],[1.36,.38,.23,.65,-.2]),st([.59,.29,0,0,0,.12,.14],[.21,.003,-.24,.41,-.26])],recoil:[st([.53,.31,-.07,.09,.05,-.06,.17],[-.14,.32,.24,.63,-.41],[-.02,.35,.19,.71,-.38]),st([-.19,-.16,0,-.06,0,.3,-.19],[1.13,.95,.67,.36,.14])],twins:[st([.29,.23,-.08,.04,-.1,.19,.28],[.38,.74,.71,.6,-.33]),st([-.17,-.28,-.06,.03,0,-.15,-.26],[1.55,.92,.55,.72,-.35])],bombs:[st([.19,.16,.39,.19,-.22,-.32,.24],[1.81,.12,.44,.19,-.4],[.06,.57,.48,.68,-.17]),st([.28,.14,-.38,-.14,.18,.32,-.11],[.65,.31,-.67,.82,.04],[1.66,.58,.2,.53,.14])],siege:[st([-.1,-.18,.01,.03,0,-.18,-.4],[1.73,.53,-.22,.87,-.34]),st([.53,.29,.1,0,-.08,.24,.12],[.13,.39,-.13,.36,-.2])],cross:[st([.23,.08,.63,-.08,.11,-.14,.11],[.61,.18,-.73,.87,-.7],[.36,.05,-.64,.54,-.5]),st([.06,-.09,-.49,.14,-.24,.1,-.17],[.73,.61,.89,.19,.21],[.8,.76,.93,.29,.18])],chain:[st([.23,.13,-.28,.07,-.19,-.28,.06],[.12,.23,-.34,1.12,-.56],[.76,.27,-.52,.47,-.42]),st([.06,.08,.26,-.12,.25,.29,-.07],[.81,.31,.08,.28,-.11],[1.18,.11,-.68,.1,-.11])],vents:[st([.22,.06,.21,-.04,.12,-.13,.18],[1.24,.37,-.14,.57,-.2],[.35,.16,.21,.66,-.24]),st([.35,.29,-.11,.06,-.14,.16,.14],[.21,.13,-.05,.29,-.15],[.75,.46,.27,.44,-.26])],cleave:[st([.44,.24,.76,.24,.42,-.37,.04],[-.13,.38,.66,.19,.17],[.56,.33,-.44,.49,-.15]),st([-.02,-.08,-.75,-.14,-.18,.52,-.1],[1.23,.13,-.45,.42,-.47],[-.29,.41,.5,.4,.21])],burst:[st([.47,.32,.12,.07,0,-.19,.44],[.52,.11,-.59,1.15,-.44]),st([-.13,-.27,-.15,-.09,0,.27,-.29],[1.38,.67,.93,.23,.14])],doom:[st([-.16,-.29,0,0,0,-.15,-.32],[1.81,.2,.16,.62,-.24]),st([.53,.38,0,0,0,.2,.31],[.28,.18,-.22,.41,-.27])],jab:[st([.08,-.04,.22,.03,.09,-.09,.09],[.15,.1,.13,.31,-.22],[.27,.22,-.25,.37,-.25]),st([.12,.19,-.32,-.05,-.08,.24,-.06],[1.13,.09,-.41,.16,-.09],[-.07,.21,.24,.41,.12])]},ef=new B(0,1,0);function Ex(n,e,t){let i=bt(n,dt,e,_x);i.scale.x=t;let s=bt(i,[0,.78,0],e,vx),r=bt(n,dt,e,l=>l.loft(kt,[[0,.562],[.6,.571],[1.19,.594]],7,.045)),o=new B;function a(l,c,u,h,d){i.position.set(t*(1.04+.14*h),u,(t>0?.14:-.21)+h*t*.38),i.rotation.set(-.206*u+.31*h,t*.24,t*.09*h,"YXZ"),s.rotation.x=.067+.48*c+.49*u+.57*d,s.rotation.z=-.11*c,r.position.set(0,.632,.059).applyQuaternion(s.quaternion).add(s.position),r.position.x*=t,r.position.applyQuaternion(i.quaternion).add(i.position),o.set(t*.68,.04,-.11).applyQuaternion(l.quaternion).add(l.position).sub(r.position),r.scale.y=Math.max(.42,o.length()),r.quaternion.setFromUnitVectors(ef,o.normalize())}return a}function tf(){let n=Ah(),e=new at,t=Ii(e,dt);t.scale.setScalar(.826);let i=bt(t,[0,2.27,0],n,yx),s=bt(i,[0,2.47,.78],n,bx),r=bt(i,[0,1.18,1.1],n,Mx);r.rotation.x=-.3;let o=[1,-1].map(p=>{let f=Ii(i,[p*2.1,1.86,0]);f.scale.x=p;let _=bt(f,dt,n,I=>Sx(I,p)),M=bt(_,[.39,-1.02,.25],n,wx),v=Ex(t,n,p);return{sign:p,shoulder:_,wrist:M,leg:v}}),a=new Float32Array(Tx.length),l=0,c=0,u=0,h=0,d=0,m=0,g=1;function x(p,f,_={}){let{casting:M,dead:v=!1,stage:I=1,exposed:w=!1}=_,C=nn(_.attack||0),D=nn(_.hit||0),b=nn(_.airborne||0),S=_.castKey||(M?"stars":""),L=S||(C?_.impactKey==="auto"?"jab":_.impactKey||"jab":""),F=nn(_.progress??(M?.66:0)),H=1-C;S&&(d=_.hitIndex??0),L==="jab"&&C>m+.18&&(g*=-1),m=C;let $=L==="jab",j=L==="leap",X=L==="pulse",le=L==="vents",[Z,me]=jd[L]||jd.jab;l=nn(l+f*(v?.895:-3.55)),c=Vt(c,w?1:0,5.1,f),u=Vt(u,(I-1)/3,2.81,f),h=Vt(h,D,D>h?32:12,f);let xe=1-Bt(0,.39,l),Te=Bt(.14,.91,l),ue=Ct(l,.03,.36,.44,.71),Ee=rt(p*27)*ue,G=((1-u)*rt(p*1.99)+u*rt(p*2.43))*xe,se=rt(p*1.35)*xe,O=S?_.hitIndex??0:d,z=le?F*4.27:0,re=z<2.35?0:z<3.31?1:2,_e=(X&&O%2||le&&re===1?-1:1)*($?g:1),he=0,pe=0,De=0,R=0,Ne=0;if(S){let E=le?2.35+.96*re:1,N=le?nn((z-(re?E-.96:0))/(re?.96:2.35)):F,P=Bt(j?.07:0,j?.32:L==="siege"?.175:X&&O?.56:.52,N),ee=Bt(j?.863:X?.704:le?.728:.819,1,N),q=.83+.17*Bt(.49,.82,N)+.013*rt(14*p)*P;he=P*(1-ee)*q,pe=ee,R=Ct(N,0,.13,.185,.39)*(j?.45:.134),j&&(R=.59*Ct(N,0,.095,.113,.173)),L==="siege"&&(he*=.96+.065*rt(12*N*Ri)),L==="twins"&&(R=.32*Ct(N,0,.2,.47,.73)),X&&(Ne=Ct(N,.075,.51,.743,1)),(X&&O||le&&re)&&(De=1-Bt(.018,.36,N))}else if(C)if($)he=Ct(H,0,.138,.149,.355),pe=Ct(H,.124,.374,.456,1);else{let E=j?.38:.19;pe=(1-Bt(E,1,H))*(1+.066*rt(Ri*H/E)*(H<E)),R=(j?.123:.064)*Ct(H,0,.15,.19,.62)-.064*Ct(H,.45,.71,.77,1)}let Ce=(he+pe+De)*xe;for(let E=0;E<a.length;E++){let N=E<7?E:E<12?E+5:E-5,P=_e===1?E:N,ee=_e===1?N:E,q=E>=2&&E<=4?_e:1,J=E>=2&&E<=4?-_e:1,ae=((Z[P]*he+me[P]*pe)*q+me[ee]*De*J)*xe,K=S&&(F>.78||X||le)?42:C?35:S?19:11;a[E]=Vt(a[E],ae,K,f)}let[Pe,Q,oe,U,ge,fe,Re]=a,A=Ce,y=L==="doom"||L==="burst"?he*.023*rt(33*p):0,V=Pe+R*xe+.38*ue+Te*1.02;i.position.set(ge+.054*se+.033*Ee,2.27+.081*G-V+.082*c+.045*b,fe+.03*G-.092*h-.15*c-.24*Te),i.rotation.set(.024+.024*G+Q-.055*h-.102*c+.625*Te+.18*ue,.057*se+oe+y+.043*Ee,.018*se+U+.06*Te,"YXZ"),s.rotation.set(-.422+.039*rt(p*2.19)*xe-.57*Q+Re+.053*h+.63*Te,-.072*se-.77*oe+.09*Ee,-.495*U+.092*Te),r.position.z=1.1+.057*A+.032*G-.13*c,r.scale.setScalar(1+.043*G+.103*A-.132*c-.16*Te);for(let{sign:E,shoulder:N,wrist:P,leg:ee}of o){let q=E===_e,J=E===1?7:12,ae=rt(p*1.93+E)*xe,K=(E===1?.712:.439)*b,ce=(q?Ne*.98:0)+K;ee(i,V,ce,b,Te),N.rotation.set(-.07+.069*ae-a[J]+.123*Te-.06*c,a[J+2]+.309*c+.017*se,.055+.035*G+a[J+1]+.173*c+.084*b+.169*Te,"YXZ"),P.rotation.set(-.045-.071*ae-a[J+3]-1.24*Te-.214*ue-.171*c,a[J+4]-.024*se,-.087+.037*rt(p*2.15+1.7)*xe-.036*A,"YXZ")}n[0].emissive.setHex(16728594).multiplyScalar((.136*h+.052*u+.062*A+.029*c+.041*b)*xe),n[1].color.setRGB(1,1-.183*u,1-.34*u).multiplyScalar((1+.129*G+.49*A+.412*u+.39*c)*(1-.985*Bt(.16,.91,l)))}return x(0,0),{root:e,update:x}}var Ax={tank:{cloth:1340139,trim:7264511,dark:1452374,armor:12969716,hair:1523374,gem:ci(7990527)},healer:{cloth:1358725,trim:8650686,dark:1331796,armor:16775903,hair:16768410,gem:ci(7602113)},blade:{cloth:16266788,trim:16741680,dark:5641780,armor:4601158,hair:4202293,gem:ci(16750665)},mage:{cloth:10176493,trim:15771391,dark:3480936,armor:5261710,hair:12821759,gem:ci(14657791)}};function Cx(n,e,t){(e==="mage"||e==="healer")&&n.loft(t.armor,[[.07,.43,.33,0,-.04,Ze],[.135,.422,.33,0,-.04,t.dark],[.18,.4,.32,0,-.04,t.armor],[.61,.221,.19]],9)}function Rx(n,e){n.loft(e.dark,[[.44,.32,.24,0,0,e.cloth],[.56,.3,.215],[.63,.295,.216,0,0,Ze],[.69,.297,.218,0,0,e.armor],[.97,.37,.247,0,0,e.armor],[1.12,.25,.21]]),n.rock(e.cloth,[0,1.104,0],[.346,.124,.296],.016,9),n.loft(Ze,[[.99,.348,.262],[1.034,.36,.277]]),n.diamond(Ze,[0,1.01,.26],.098,.126,.06),n.diamond(e.gem,[0,1.01,.3],.065,.079,.066),n.diamond(Ze,[0,.644,.228],.102,.088,.035)}function Ix(n,e,t){n.rock(t.dark,[-.01,-.032,0],[.184,.132,.211],.03,6),n.loft(Ze,[[-.072,.218,.233,.024],[-.023,.219,.232,.023,0,t.armor],[.101,.18,.189,.006,0,t.armor],[.141,.092,.131,-.012]],6),e==="tank"&&n.rod($i,[.074,.042,-.025],[.247,.225,-.059],.11,.018,5),e==="blade"&&n.rod(Ze,[.096,.014,-.064],[.288,.158,-.103],.094,.008,5)}function Px(n,e,t){if(e==="blade"){n.both(i=>{let s=i===1?[.65,-.404,-.93]:[.37,-.48,-.72];n.plate(t.cloth,[[0,.014,0],[.218,.032,.04],[.385,-.237,-.45],s,[.119,-.369,-.398]],[.245,-.24,-.354]),n.line(t.trim,.024,[[.113,-.093,-.129],[.132,-.351,-.411],s],4)});return}n.both(()=>{let i=[[.245,0,.084],[.387,-.4,-.151],[.474,-.831,-.293],[.124,-.936,-.372],[0,-.896,-.354]];n.plate(t.cloth,[[0,.023,-.046],...i],[.245,-.49,-.252]),n.line(e==="healer"?$i:Ze,.028,i),n.tri(t.dark,[0,.021,-.05],[.11,-.915,-.37],[0,-.896,-.36]),n.tri(t.dark,[.203,-.073,-.061],[.452,-.817,-.31],[.359,-.831,-.331])}),n.frame([0,-.45,-.269],[.312,0,0],()=>{n.diamond(Ze,dt,.172,.273,-.017),n.diamond(t.dark,[0,0,-.018],.114,.186,-.026),n.diamond(t.gem,[0,0,-.035],.064,.127,-.04),e==="tank"&&n.both(()=>n.tri($i,[.06,.057,-.035],[.284,.152,-.016],[.103,-.029,-.034]))})}function Lx(n,e){n.loft(Kd,[[-.305,.315,.297,0,0,e.dark],[-.227,.376,.348,0,0,Kd],[-.153,.381,.35,0,0,Rt],[.001,.392,.372,0,0,Ze],[.067,.4,.372,0,0,e.armor],[.249,.329,.319,0,0,e.armor],[.345,.158,.158]],10),n.both(()=>{n.plate(e.armor,[[.234,.011,.307],[.385,.006,.072],[.368,-.258,.058],[.146,-.289,.326]],[.289,-.134,.298]),n.tri(e.gem,[.041,-.055,.367],[.251,-.018,.323],[.111,-.103,.374]),n.rod(Ze,[.364,.055,.049],[.504,.268,-.139],.082,.014,5)}),n.line(Ze,.04,[[0,-.242,.345],[0,.088,.365],[0,.326,.178],[0,.347,-.156],[0,.05,-.366]]),n.rod(Ze,[0,.294,0],[0,.416,-.032],.098,.087),n.loft(e.cloth,[[.37,.08,.078,0,-.053],[.47,.12,.176,0,-.097],[.544,.103,.109,0,-.142]],6),n.plate(e.cloth,[[-.105,.485,-.123],[-.118,.361,-.388],[.031,.17,-.614],[.122,.406,-.351],[.086,.491,-.147]],[0,.546,-.31]),n.line(e.trim,.028,[[0,.475,.017],[0,.55,-.19],[0,.481,-.364],[.035,.184,-.611]])}function Dx(n,e,t){if(e==="tank")return Lx(n,t);if(n.rock(xx,[0,-.028,.058],[.32,.306,.301],.012,9),n.rock(t.hair,[0,.045,-.088],[.375,.341,.337],.05,9),n.both(()=>{n.rock(Rt,[.121,-.052,.328],[.041,.073,.028],0,6),n.rock(t.gem,[.121,-.056,.35],[.024,.035,.012],0,5),n.rod(t.hair,[.249,.1,.208],[.318,-.328,.156],.119,.017,5),n.tri(t.hair,[.021,.27,.205],[.382,.039,.218],[.104,.048,.374])}),e==="healer"&&(n.rock($i,[0,.206,0],[.388,.207,.375],.024,8),n.rod(t.hair,[0,-.024,-.268],[0,-.571,-.454],.236,.133,7),n.rod(Ze,[0,-.375,-.389],[0,-.431,-.409],.187,.177,7),n.both(()=>{n.rod($i,[.21,.128,-.21],[.299,-.601,-.344],.144,.016,6),n.line(Ze,.035,[[0,.152,.375],[.371,.168,.117],[.366,.146,-.118],[0,.093,-.411]]),n.rod(t.cloth,[.313,.135,-.122],[.528,.341,-.31],.095,.01,5),n.rod(t.trim,[.318,.175,-.018],[.459,.415,-.115],.085,.004,5)}),n.diamond(Ze,[0,.071,-.414],.118,.154,-.04),n.diamond(t.gem,[0,.071,-.449],.072,.097,-.049)),e==="blade"){for(let i=-2;i<=2;i++){let s=i*.107;n.rod(i%2===0?t.hair:t.dark,[s,.22-Math.abs(s)*.53,.017],[s*2.13+.117,.458-Math.abs(s)*1.51,-.359],.166,.008,5)}n.loft(t.cloth,[[.01,.391,.414,0,-.03],[.103,.404,.41,0,-.022]],10),n.rock(t.trim,[.164,.057,-.411],[.1,.091,.081]),n.rod(t.cloth,[.153,.047,-.421],[.474,-.053,-.882],.103,.01,5),n.rod(t.trim,[.16,.052,-.404],[.109,-.274,-.806],.073,.014,5),n.diamond(Ze,[0,.043,.377],.081,.09,.021)}e==="mage"&&(n.frame([0,.124,0],[.056,0,.104],()=>{n.loft(t.dark,[[-.054,.615,.543,0,0,Ze],[-.014,.634,.557,0,0,t.armor],[.066,.378,.364,0,0,t.cloth],[.188,.332,.318,0,0,t.dark],[.411,.213,.195,.064,-.04,t.dark],[.607,.107,.088,.208,-.07,t.dark],[.579,.008,.008,.428,-.092]],10),n.loft(Ze,[[.165,.359,.337],[.194,.349,.327]],10),n.diamond(Ze,[0,.15,-.353],.119,.131,-.044),n.diamond(t.gem,[0,.15,-.386],.064,.081,-.049),n.rod(Ze,[.424,.576,-.093],[.452,.389,-.095],.015),n.diamond(Xl,[.451,.342,-.096],.058,.077,-.032)}),n.both(()=>n.rod(t.hair,[.24,.027,-.242],[.244,-.535,-.326],.134,.047)))}function Ux(n,e){n.frame([.223,.18,.05],[.039,1.813,-.056],()=>{let t=[[0,.505,0],[-.385,.346,0],[-.333,-.128,0],[0,-.558,0],[.333,-.128,0],[.385,.346,0],[0,.505,0]];n.plate(e.dark,t.slice(0,-1),[0,.031,-.07]),n.plate(e.cloth,t.slice(0,-1),[0,.021,.156]),n.line(Ze,.048,t,5),n.diamond(Ze,[0,.028,.161],.182,.314,.049),n.diamond(e.gem,[0,.028,.204],.098,.169,.046),n.both(()=>n.tri($i,[.096,.108,.17],[.317,.25,.043],[.193,-.015,.121]))})}function Nx(n,e,t){n.frame(dt,[t?.38:.21,0,t?-.77:-.45],()=>{n.rod(Xn,[0,-.22,0],[0,.166,0],.049),n.rock(e.gem,[0,-.21,0],[.061,.074,.065]),n.rod(Ze,[-.221,.14,0],[.221,.14,0],.048),n.both(()=>n.rod(Ze,[.116,.147,0],[.26,.242,0],.056,.011,5)),n.diamond(e.gem,[0,.153,.054],.088,.092,.029),n.diamond(e.gem,[0,.153,-.054],.088,.092,-.029),n.loft($i,[[.165,.108,.054],[.286,.153,.065],[t?.628:.931,.104,.049,t?.055:0],[t?.927:1.239,.001,.001,t?.243:0]],4),n.line(e.gem,.033,[[0,.23,-.041],[t?.043:0,t?.64:.905,-.03],[t?.219:0,t?.889:1.137,0]])})}function Fx(n,e,t){n.frame(dt,[.073,0,-.166],()=>{n.rod(e.dark,[0,-.512,0],[0,.936,0],.04,.048,7),n.rod(Ze,[0,-.536,0],[0,-.376,0],.021,.058),n.rod(Ze,[0,.704,0],[0,.993,0],.044,.101),n.rock(e.gem,[0,.91,0],[.085,.088,.096],.01,6),t?(n.both(()=>{n.line(Ze,.033,[[0,.918,0],[.176,1.114,0],[.113,1.271,0]]),n.rod($i,[.05,.949,0],[.317,1.209,.028],.092,.002),n.rod(e.cloth,[.024,.843,0],[.261,1.04,-.023],.061,.005)}),n.loft(e.gem,[[.981,.002],[1.19,.121],[1.394,.004]],5)):(n.line(Ze,.051,[[.144,.973,0],[.21,1.122,0],[.147,1.291,0],[.033,1.371,0],[-.13,1.345,0]],5),n.line(Ze,.058,[[.166,.997,0],[0,.936,0],[-.126,.993,0],[-.177,1.107,0]],5),n.loft(e.gem,[[1.014,.003],[1.153,.103],[1.296,.002]],5),n.diamond(Xl,[-.171,1.338,0],.058,.077,.033))})}var Qd=new B(0,-1,0),Po=.588,Ts=.283,Lo=.274;function Ox(n,e,t,i){let s=bt(n,dt,e,u=>{u.rod(t.dark,dt,[0,-Ts,0],.141,.109,7),u.rock(t.armor,[0,-Ts,.017],[.114,.105,.125],.025,6)}),r=bt(n,dt,e,u=>{u.rod(Rt,dt,[0,-Lo,0],.136,.116),u.rod(Ze,[0,-.026,0],[0,-.079,0],.142,.14)}),o=bt(n,dt,e,u=>{u.rock(t.dark,dt,[.139,.118,.126],.016,6),u.rock(t.dark,[0,-.044,.094],[.149,.087,.159],.026,7)}),a=new B,l=new B;function c(u,h,d,m,g,x,p,f){s.position.set(u,h,d),o.position.set(m,g,x),o.rotation.set(f,p,0,"YXZ"),a.subVectors(o.position,s.position);let _=Math.min(Ts+Lo-1e-4,Math.max(.04,a.length()));a.normalize();let M=(Ts*Ts-Lo*Lo+_*_)/(2*_);l.set(rt(p*.7)+i*.18,0,1),l.addScaledVector(a,-l.dot(a)).normalize(),l.multiplyScalar(Math.sqrt(Math.max(0,Ts*Ts-M*M))).addScaledVector(a,M),r.position.copy(s.position).add(l),s.quaternion.setFromUnitVectors(Qd,l.normalize()),l.subVectors(o.position,r.position),r.scale.y=Math.max(1,l.length()/Lo),r.quaternion.setFromUnitVectors(Qd,l.normalize())}return c}function Bx(n,e,t,i,s){let r=Ii(n,[.359*s,1.012,0]);r.scale.x=s;let o=bt(r,dt,e,p=>Ix(p,t,i)),a=bt(r,dt,e,p=>{p.rod(i.dark,dt,[.072,-.241,.044],.141,.113,6),p.rock(i.dark,[.072,-.238,.037],[.107,.105,.102],.02,6)}),l=bt(a,[.072,-.241,.044],e,p=>{p.rod(i.armor,dt,[.057,-.112,.197],.14,.108,7),p.rod(Ze,[.049,-.086,.146],[.06,-.122,.201],.123,.111,7),p.rock(Rt,[.064,-.143,.25],[.119,.113,.118],.01,6)}),c=bt(l,[.064,-.143,.25],e,p=>{t==="healer"||t==="mage"?s===1&&Fx(p,i,t==="healer"):s===-1&&t==="tank"?Ux(p,i):Nx(p,i,t==="blade")}),u=new xn,h=new Yt(0,0,0,"YXZ");function d(p,f,_,M,v,I,w){a.rotation.set(-p,_,f,"YXZ"),l.rotation.x=-M,o.rotation.set(-p*.27,_*.24,f*.58,"YXZ"),u.multiplyQuaternions(a.quaternion,l.quaternion).invert(),c.quaternion.setFromEuler(h.set(v,I,w)).premultiply(u)}let m=t==="blade",g=m||t==="tank"&&s===1;d.grip=c;let x=g?new B(m?.237:0,m?.92:1.23,0).applyEuler(new Yt(m?.38:.21,0,m?-.77:-.45)):t==="tank"?new B(.43,.2,.05):new B(0,1.18,0).applyEuler(new Yt(.073,0,-.166));return d.tip=Ii(c,x.toArray()),d}function nf(n){let e=Ax[n],t=Ah(),i=new at,s=Ii(i,[0,.78,0]),r=Ii(s,[0,Po-.78,0]),o=Ii(r,dt),a=bt(o,[0,-Po,0],t,ue=>Rx(ue,e)),l=bt(a,[0,1.478,0],t,ue=>Dx(ue,n,e)),c=bt(a,[0,1.102,-.226],t,ue=>Px(ue,n,e)),u=n==="healer",h=u||n==="mage",d=n==="blade",m=n==="tank",g=h?bt(r,[0,-Po,0],t,ue=>Cx(ue,n,e)):null,x=[1,-1].map(ue=>({sign:ue,leg:Ox(s,t,e,ue),arm:Bx(a,t,n,e,ue)})),p=["tank","healer","blade","mage"].indexOf(n)*1.77,f=new B,_=[];s.traverse(ue=>{ue.isMesh&&_.push([ue,ue.geometry.attributes.position.array])});function M(){i.updateWorldMatrix(!0,!0);let ue=i.matrixWorld.elements[13],Ee=ue;for(let[G,se]of _){let O=G.matrixWorld.elements;for(let z=0;z<se.length;z+=3){let re=O[1]*se[z]+O[5]*se[z+1]+O[9]*se[z+2]+O[13];re<Ee&&(Ee=re)}}s.position.y+=ue-Ee}let v=0,I=0,w=0,C=1,D=0,b=0,S=0,L=0,F=0,H=0,$=-1,j=0,X=0,le=0,Z=0,me=0,xe=0;function Te(ue,Ee,G={}){let{moving:se=!1,dead:O=!1,trapped:z=!1,skill:re=-1,moveYaw:_e=0,knockYaw:he=0}=G,pe=nn(G.speed??(se?1:0)),De=nn(G.hit||0),R=nn(G.knock||0),Ne=nn(G.dodge||0),Ce=nn(G.attack||0);Ce>H+.14&&($*=-1),H=Ce,I=Vt(I,O||z||R||Ne?0:pe,17,Ee),pe>.02&&(w=Vt(w,rt(_e),21,Ee),C=Vt(C,li(_e),21,Ee)),v=Number.isFinite(G.stride)?G.stride:v+Ee*pe*5.75,D=nn(D+Ee*(O?1.72:-2.54)),b=Vt(b,z?1:0,13,Ee),S=Vt(S,De,De>S?42:13,Ee);let Pe=Bt(.22,.87,D),Q=Ct(D,0,.26,.35,.79),oe=1-Bt(0,.55,D),U=rt(Ri*Ne),ge=rt(R*Ri);!Ne&&X&&(j=1),!R&&le&&(j=1.42),j=Vt(j,0,10,Ee),X=Ne,le=R,Z=Vt(Z,G.brace&&!se&&!O&&!R&&!Ne?1:0,12,Ee),xe=Vt(xe,nn(Math.abs(G.turn||0))*Math.sign(G.turn||0)*pe,8,Ee),me=Vt(me,w*I,6.5,Ee);let fe=I*(1-U)*(1-ge)*oe,Re=(v/2.04+p*.1)%1,A=li(Io*(Re-.146))*fe,y=rt(Io*(Re-.146))*fe,V=rt(ue*(d?3.33:2.76)+p)*oe,E=rt(ue*1.64+p)*oe,N=1-Ce,P=re===3,ee=re<0,q=(ee?.69:P?1.08:1)*oe*(1-b)*(1-U)*(1-ge),J=Ct(N,0,.18,.205,.355)*q,ae=Ct(N,.16,.35,.43,.95)*q,K=Ct(N,.215,.435,.54,1)*q,ce=Ct(N,0,.24,.46,.98)*q,Be=m&&(re===1||re===2),Fe=u&&re===1,ye=re===2&&(m||h),He=h&&re>0||ye||P?Ct(N,.04,.33,.57,1)*q:0,k=P?Ct(N,.26,.51,.61,.91)*q:0,Se=d&&(re===1||P),we=Se?Ct(N,.39,.61,.69,.98)*q:0,Ue=d?ee?$:1:Be?-1:1,de=(h?.24:Be?.31:d?.84:.62)*Ue*(.78*J-ae+1.77*we)+(h?.39*k:0),Ie=(h?.04:Be?.085:.169)*ae-.085*J,Ge=d&&P&&oe>.01?Io*Bt(.235,.77,N):0,ft=d&&P?.22*Ct(N,.22,.405,.52,.769)*oe:h?.137*k:0,lt=(Be?.109:h?.046:.079)*ce+.045*J+.117*j+.07*S+.076*Z,Pn=.037*fe*li(2*Io*(Re-.146)),dn=.043*A+.011*E-.016*Ue*J-.05*Ue*ae,Cr=.049*C*fe+Ie-.026*S,Zn=Po+.012*V-Pn-lt-.08*b-.21*Q-.105*U,ns=rt(he)*ge,Ds=li(he)*ge;if(r.position.set(dn,Zn-.78,Cr),s.position.y=.78+.165*U+(.536+(d?0:.165))*U**4-.403*Pe+.197*Q+.043*Ct(D,.84,.925,.927,1)+ft,Ne){let is=G.dodgeYaw||0;f.set(li(is),0,-rt(is)),s.setRotationFromAxisAngle(f,Io*Bt(0,1,1-Ne))}else s.rotation.set(1.49*Pe+.26*Ds+.031*j,Ge,-.26*ns-.115*Pe);o.rotation.set(.027+.026*V+.188*C*fe+.096*fe+.203*ae-.154*J-.17*He-.204*S+.22*b+.292*Q+.26*U+.161*Ds+.224*Z+.14*j,.176*y*C+.245*w*fe+de+.026*E+.081*S+.088*xe,-.202*w*fe+.047*A+.102*Ue*(ae-J)-.19*ns+.055*b*rt(ue*13)-.17*xe,"YXZ"),l.rotation.set(-.085-.62*o.rotation.x+.023*V+.094*J+.14*b+.19*U+.124*Q,-.68*o.rotation.y-.062*E,-.69*o.rotation.z-.079*S),L=Vt(L,.44*fe+.21*ce+.29*ge+.081*j,7.8,Ee),F=Vt(F,de*.52-w*fe*.34,8.5,Ee),c.rotation.set(.034+.045*rt(ue*4+p)+L+.093*A-(d?1.57:.254)*U,-.56*de+F-.23*me+.34*xe,.051*E+F-.067*y),c.scale.y=d?1:1-.116*ce-.035*J,g&&(g.position.y=-Po+.081*ce+.045*b+.169*Q+.045*fe,g.rotation.set(.07*C*fe+.03*V,.063*y+.17*de,-.111*w*fe));for(let{leg:is,arm:Us,sign:Gt}of x){let $n=(Re+(Gt===1?0:.5))%1,pi=.323,Rr=nn(($n-pi)/(1-pi)),zo=2.04*($n<pi?.5*pi-$n:-.5*pi+pi*Bt(.01,.96,Rr))*fe,Ql=.23*rt(Ri*Rr)**2*fe,Vo=fe*(.48*Ct($n,.218,.452,.51,.683)-.124*Ct($n,.7,.833,.879,1)),ec=.069*Gt+.659*w*fe,tc=(m?.198:d?.182:.161)+.037*ce+.095*Z+.049*j,T=Gt*tc+zo*w*.78+.074*Gt*fe-.078*ns,Y=Gt*.047+zo*C+.081*ce*Gt*Ue+.22*U-.135*Ds;is(dn+Gt*.15,Zn-.78,Cr,T,.131-.78+Ql+.165*Math.abs(Vo)+.206*U+.11*ge,Y,ec,Vo+.35*ge+.65*U);let ie=Gt===Ue,te=.037*V-.49*Gt*y*C+.116*fe,W=.087+.035*V+.086*fe-.14*y*w,ve=0,Ae=.2*fe+.041*E,ke=-.126*Gt*y*C+.032*V,Oe=0,Ve=.034*A;if(h)Gt===1?(te+=.56*J+.88*ae+.69*He-.47*k,W+=.33*J+.39*He+.73*k,ve-=.43*K+.36*ye*ae,Ae+=.39*J-.61*K,ke+=-.43*J+1.03*K-.97*He,Ve+=.16*ae-.44*J-.84*k,Oe-=.355*ae,Fe?(te-=.63*ae,ke+=.34*K,Ve-=.54*ae):ye?(Ve+=(u?-.61:.92)*K,ke+=(u?-.18:.46)*ae):re===1&&(Ve+=.64*J-.92*K,W+=.41*ae)):(te+=.7*ae+.547*He-.475*k,W+=.61*He+.206*J+.67*k,ve-=.37*J+(Fe?.68*ae:0),Ae+=.5*J-.318*ae);else if(m&&Gt===-1){let We=Be||P;te+=We?.69*ce+.18*ae:.344*J,Ae+=We?.312*J-.677*ae:.167*ce,ve-=We?1.07*ae:.218*J,Oe-=We?1.614*ce:.35*J,ke-=Be&&re===1?.36*ae:.097*ce,Ve+=.123*ae}else{let We=ie?ae:we,ze=ie?K:we,Ke=ie?J:Se?ae:.46*ce,nt=d&&re===2;te+=.95*We+.406*Ke+.31*He+(nt?.86*ae:0),Ae+=.458*Ke-.541*ze,W+=.461*Ke+.201*We+(nt?.49*J:0),ve+=.446*Ke-.827*ze-(nt?.77*K:0),ke+=-.944*Ke+1.49*ze-.45*He+(nt?.919*K:0),Oe+=.841*Ke-.954*ze-(nt?.659*K:0),Ve+=-.42*Ke+.69*ze+(nt?.785*K:0),m&&ye&&(te+=.58*ae,ke+=.427*ae,Ve+=1.48*ae)}m&&Gt===-1?(te+=Z*.9,Ae+=Z*.32,ve-=Z*.93,Oe-=1.66*Z):(te+=Z*(h?.23:.37),W+=Z*.28-.07*j,Ae+=Z*.41),Us(te+.29*U-.677*Pe+.38*ge+.185*b,W+.53*ge+.206*S+.257*Q-.16*b,ve-.61*b,Ae+.39*U+.11*S+.35*b,ke-.119*Pe-.213*ge,Oe,Ve+(d?.81:.23)*U)}(U>0||D>0||j>.025||Z>.1||P&&Ce)&&M(),t[0].emissive.setHex(16739160).multiplyScalar(De*.46),t[1].color.setScalar((1+.079*V+.57*ae+.18*we)*(1-Pe*.88))}return Te(0,0),{root:i,update:Te,hands:x.map(ue=>({grip:ue.arm.grip,tip:ue.arm.tip}))}}function sf(n){let e=Ah(),t=new at,i=Ii(t,dt),s=n<0?ci(16740933):ci(14390783),r=n<0?9254952:5979014,o=bt(i,[0,1,0],e,g=>{g.rock(kt,[0,.04,-.12],[.67,.49,.84],.05),g.rock(r,[0,.21,.23],[.77,.38,.52]),g.rock(Zi,[0,.29,-.28],[.65,.34,.69]);for(let x=0;x<3;x++)sn(g,[0,.28-x*.065,.29-.45*x],[0,.81-x*.14,-.51],.29-x*.03),g.line(s,.036,[[-.44,.37,.16-x*.38],[0,.56,.09-x*.38],[.44,.37,.16-x*.38]]);g.both(()=>{g.rock(Ht,[.59,.19,.05],[.33,.42,.61]),g.rod(Xn,[.74,.23,.42],[.94,.33,.19],.18,.17),sn(g,[.67,.26,.14],[.51,.55,-.48],.27),g.diamond(s,[.68,.24,.6],.12,.22,.07),g.line(s,.041,[[.66,.25,-.23],[.7,.09,.14],[.56,.17,.49]])})}),a=bt(o,[0,.29,.55],e,g=>{g.rock(Rt,[0,.01,.13],[.54,.39,.47]),g.rock(r,[0,.1,.24],[.48,.29,.4]),g.rock(Ht,[0,-.13,.49],[.38,.2,.33]),g.rock(s,[0,-.26,.51],[.32,.052,.29]),g.rock(Rt,[0,-.34,.41],[.36,.09,.34]),g.both(()=>{g.rod(Ze,[.34,.19,.13],[.68,.37,.27],.23,.135),g.rod(16768929,[.68,.37,.27],[.8,.74,.54],.145,.007,5),g.rod(Ze,[.32,-.32,.67],[.39,-.08,.82],.079,.007,5),g.rod(kt,[.05,.06,.62],[.49,.28,.48],.116,.18,5),g.rod(Eh,[.085,.01,.642],[.386,.107,.597],.067,.025,5)}),g.diamond(Ze,[0,.32,.51],.21,.29,.19),g.diamond(s,[0,.32,.62],.135,.19,.15)}),l=bt(o,[0,.07,-.7],e,g=>{g.rod(Rt,dt,[0,.18,-.51],.22,.12),g.rod(r,[0,.18,-.51],[0,.48,-.85],.17,.09),g.rock(s,[0,.48,-.85],[.12,.18,.14])}),c=[];for(let g of[-1,1])for(let x of[-1,1]){let p=bt(i,dt,e,_=>{_.rock(Ht,[0,.235,0],[.255,.23,.28]),_.rock(r,[0,.45,-.04],[.236,.122,.26]),_.rock(s,[0,.374,0],[.26,.038,.24]);for(let M of[-1,0,1])_.rod(16765084,[.127*M,.19,.133],[.14*M,.065,.4],.093,.019,5)}),f=bt(i,dt,e,_=>{_.rod(kt,dt,[0,1,0],.16,.23),_.rock(Zi,[0,.73,0],[.27,.29,.31])});c.push({claw:p,link:f,side:g,front:x,axis:new B})}let u=0,h=0,d=0;function m(g,x,{age:p,moving:f,progress:_=0,impact:M=0,hit:v=0}){let I=Bt(0,.56,p),w=Ct(_,0,.51,.76,1),C=Math.max(Bt(.74,1,_),Bt(0,.73,M));d=Vt(d,f?1:0,15,x),h+=x*d*14;let D=rt(g*3.2+n);i.scale.setScalar(.83+.17*I),i.position.y=-1.6*(1-I)+.125*rt(Ri*I),o.position.set(.08*d*rt(h),1+.031*D-.2*w-.154*C+.064*d*li(2*h),-.27*w+.46*C-.13*v),o.rotation.set(-.27*w+.215*C-.11*v,.086*rt(h)*d,.054*d*li(h)),a.rotation.set(.064+.39*w-.32*C+.06*D,.084*rt(g*2.72),.13*w*n),l.rotation.set(.19*D-.42*w,.52*rt(g*2.1)+.22*d*rt(h-1),0);for(let{claw:b,link:S,side:L,front:F,axis:H}of c){let $=h+(L===F?Ri:0);b.position.set(L*(.549+.153*w),Math.max(0,rt($))*.237*d,F*.56+.24*d*li($)+.255*C),b.rotation.y=.115*L,S.position.copy(b.position),S.position.y+=.39,H.set(o.position.x+L*.541,o.position.y+.067,o.position.z+F*.46).sub(S.position),S.scale.y=H.length(),S.quaternion.setFromUnitVectors(ef,H.normalize())}u=Vt(u,v,28,x),e[0].emissive.setRGB(.5*u+.16*w,.21*u,.1*u),e[1].color.setRGB(1+.56*w,1+.74*w,1+.61*w)}return{root:t,update:m}}var IM=Math.PI*2,Do=n=>Math.max(0,Math.min(1,n)),kx=(n,e)=>Math.atan2(Math.sin(n-e),Math.cos(n-e));function zx(){let n=new ii(.89,0),e=n.attributes.position,t=new Float32Array(e.count*3);for(let i=0;i<e.count;i++){let s=1+.165*Math.sin(18*e.getX(i)+8*e.getZ(i))*Math.cos(e.getY(i)*6);e.setXYZ(i,e.getX(i)*s,e.getY(i)*s,e.getZ(i)*s),t[i*3+i%3]=1}return n.computeVertexNormals(),n.setAttribute("corner",new Et(t,3)),n}function Vx(){return new Lt({uniforms:{hot:{value:0},gold:{value:0},time:{value:0}},vertexShader:`attribute vec3 corner;varying vec3 v,n,pos;
      void main(){v=corner;n=normal;pos=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 v,n,pos;uniform float hot,gold,time;
      void main(){
        vec3 crag=v+.029*sin(pos.zxy*23.+sin(pos.yzx*37.));
        float line=min(crag.x,min(crag.y,crag.z));
        float side=max(dot(n,normalize(vec3(-.4,.85,.47))),0.);
        float pulse=sin(time+pos.x*3.+pos.y*2.+pos.z);
        float cut=(.013+.046*hot+.015*pulse)*(1.+.3*n.y);
        vec3 core=mix(vec3(1.,.28,.015),vec3(1.,.96,.39),.58*gold+.42*hot);
        vec3 rock=mix(vec3(.124,.083,.139),vec3(.45,.39,.46),side);
        rock+=vec3(.37,.17,.012)*gold+vec3(.48,.076,.007)*hot*hot;
        vec3 c=mix(rock,core,1.-smoothstep(cut,cut+.015,line));
        c+=core*(1.-smoothstep(.0,.14,line))*.3+.06*side*side;
        gl_FragColor=vec4(c,1.);
      }`})}function wr(n,e,t,i){let s=new et(new si(e-t,e,64),new At({color:i,transparent:!0,opacity:.95,depthWrite:!1,fog:!1}));return s.rotation.x=-Math.PI/2,s.position.y=.079,s.renderOrder=3,n.add(s),s}function Hx(n){return Yi(128,e=>{e.translate(64,64),e.rotate(Math.PI/4),e.fillStyle="#301520",e.beginPath(),e.roundRect(-40,-40,80,80,9),e.fill(),e.strokeStyle="#ffe4a8",e.lineWidth=6,e.stroke(),e.rotate(-Math.PI/4),e.fillStyle="#fff5d3",e.textAlign="center",e.font="bold 69px Georgia",e.fillText(String(n),0,23)})}function Gx(){let n=new Lt({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},fade:{value:1}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float time,fade;
      void main(){
        float d=length(p),a=atan(p.x,p.y);
        float st=sin(12.*a+.5*time)*.02+sin(7.*a+time)*.04;
        float lines=abs(sin(p.x*16.+time*.45)+cos(p.y*11.-time*.7)+sin(25.*d+time));
        vec3 rock=mix(vec3(.19,.04,.095),vec3(.85,.15,.023),smoothstep(.3,1.7,lines));
        vec3 c=mix(rock,vec3(1.,.62,.05),1.-smoothstep(.008,.092,lines));
        c+=vec3(.96,.31,.05)*smoothstep(.76,.98,d);
        float alpha=1.-smoothstep(.9+st,1.+st,d);
        gl_FragColor=vec4(c,fade*alpha*.9);
      }`}),e=new et(new _n(2.1,2.1),n);return e.rotation.x=-Math.PI/2,e.renderOrder=1,e}function rf(n,e){let t=zx(),i=[1,2,3,4,5].map(Hx),s=[],r=[],o=new at,a=wr(o,1.78,.12,10026993),l=wr(o,1.77,1.77,2549179),c=wr(o,1.74,.056,14876667);n.add(o);let u=Yi(64,p=>{let f=p.createRadialGradient(32,32,1,32,32,32);f.addColorStop(0,"#ffffffff"),f.addColorStop(.42,"#ffffff4b"),f.addColorStop(1,"#ffffff00"),p.fillStyle=f,p.fillRect(0,0,64,64)});function h(p,f){let _=new et(new _n(f,f),new At({transparent:!0,map:e,depthWrite:!1}));return _.rotation.x=-Math.PI/2,_.position.y=.027,p.add(_),_}function d(){let p=new at;n.add(p);let f=new et(t,Vx());f.castShadow=!0;let _=new ni(new zn({map:i[0],transparent:!0,depthWrite:!1,fog:!1})),M=new ni(new zn({map:u,blending:hn,depthWrite:!1,color:16737034})),v=wr(p,.99,.088,16756801),I=wr(p,1.15,.082,16775110),w=new et(new ps(.7,1,8),new At({color:16759609,transparent:!0,depthWrite:!1,opacity:.75,blending:hn}));return p.add(f,_,M,w),{root:p,body:f,label:_,rune:v,fuse:I,glow:M,trail:w,shade:h(p,2.3)}}let m=[-1,1].map(p=>{let f=sf(p),_=new at;n.add(f.root,_),h(_,3.9);let M=wr(_,1.28,.105,16737849);return{...f,sign:p,base:_,rim:M,impact:0,hit:0}});function g(p){if(p.type==="smash"||p.type==="attack"&&p.to==="add"){let f=m.find(_=>_.id===(p.add??p.mark));f&&(f[p.type==="smash"?"impact":"hit"]=1)}}function x(p,f,_,M){let v=Ci(p,f),I=0;for(let w of p.bombs){if(w.delay>0)continue;let C=s[I]??(s[I]=d());I++;let{root:D,body:b,rune:S,fuse:L,trail:F,glow:H,label:$,shade:j}=C;D.visible=!0,D.position.set(w.x,0,w.z);let X=1-Do(w.flight/.59),le=11*(1-X*X),Z=Do(1-w.remaining/2.65),me=Math.sin(_*(5+11*Z)+w.wave),xe=w.weak,Te=(xe?1.32:1)+Z*(.12+.05*me);b.scale.setScalar(Te),b.position.y=.72*Te+le,b.rotation.set(w.x+X*2,.67*w.z+X*2.75,Z*me*.064);let ue=b.material.uniforms;ue.hot.value=Z,ue.gold.value=Number(xe),ue.time.value=_*5,H.position.y=b.position.y+.33,H.scale.setScalar(Te*(3.4+Z)),H.material.color.setHex(xe?16768594:16733701),H.material.opacity=.12+Z*.58+(xe?.34:0),F.visible=!w.landed,F.scale.y=le*.75+.5,F.position.y=b.position.y+F.scale.y*.5,j.material.opacity=.42+.51*X,S.scale.setScalar(Te),S.material.color.setHex(xe?16767801:16732948),L.scale.setScalar(Te),L.geometry.setDrawRange(0,6*Math.ceil(64*w.remaining/w.duration)),$.visible=w.landed&&!w.siege,$.position.y=1.25*Te+.68,$.scale.setScalar(1.04+.19*Z),$.material.map=i[w.wave-1],$.material.color.setHex(Z>.45?16755302:16777215)}for(;I<s.length;)s[I++].root.visible=!1;o.visible=!!p.gap,p.gap&&(o.position.set(p.gap.x,.024,p.gap.z),a.material.opacity=.87+.13*Math.cos(_*10),l.material.opacity=.28+.07*Math.sin(_*7),c.scale.setScalar(1-_*.95%1*.7));for(let w of m){let C=p.adds.find(H=>H.sign===w.sign);if(w.base.visible=w.root.visible=!!C,!C){w.id=null;continue}let{root:D,base:b,rim:S}=w,L=w.id!==C.id;L&&(w.id=C.id,w.hit=w.impact=0);let F=L?1:1-Math.exp(-M*22);b.position.set(C.x,0,C.z),D.position.lerp(b.position,F),D.rotation.y+=kx(C.yaw,D.rotation.y)*F,S.material.color.setHex(v.at===C?16768353:16406077),S.material.opacity=v.at===C?1:.68,w.update(_,M,{...C,progress:C.cast?1-C.cast.remaining/C.cast.duration:0,impact:w.impact,hit:w.hit}),w.impact=Do(w.impact-M/.56),w.hit=Do(w.hit-M/.23)}p.pools.forEach((w,C)=>{let D=r[C];D||(D=r[C]=Gx(),n.add(D)),D.visible=!0,D.scale.setScalar(w.r),D.position.set(w.x,.031,w.z),D.material.uniforms.time.value=_,D.material.uniforms.fade.value=Do(w.remaining)});for(let w=p.pools.length;w<r.length;w++)r[w].visible=!1}return{event:g,frame:x}}var hi=Math.PI*2,Es=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),ql=Object.values(Cn),Yl=n=>1-Math.pow(1-n,3),Uo=n=>n?Es(1-n.remaining/n.duration):0,Ch=(n,e)=>Math.atan2(Math.sin(n-e),Math.cos(n-e)),Wx=`
varying vec2 p;
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  p=w.xz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Xx=`
varying vec2 p;
uniform vec2 center,dir;
uniform vec4 dims;
uniform float progress,hit,arena,angle,force,mode,t,delay;
void main(){
  vec2 v=p-center;
  float along=dot(v,dir);
  float side=abs(v.x*dir.y-v.y*dir.x);
  float dist=length(v);
  float edge=min(dims.x-dist,dims.y>0.?dist-dims.y:50.);
  bool line=dims.z>0.;
  if(line) edge=min(dims.z*.5-side,min(along,dims.w-along));
  if(angle>0.) edge=min(dims.x-dist,along*sin(angle)-side*cos(angle));
  edge=min(edge,arena-length(p));
  if(edge<0.) discard;
  float sig=line?along-side*.52:dist;
  float f=fract(sig*.82-t*1.38);
  float stroke=1.-smoothstep(.045,.097,edge);
  float light=1.-smoothstep(.0,.5,edge);
  float hot=smoothstep(.65,1.,progress);
  float stripes=smoothstep(.85,.95,f);
  vec3 amber=vec3(1.,.84,.43);
  vec3 c=mix(vec3(.99,.125,.046),vec3(1.,.54,.08),.23*stripes+.48*hot+.3*light);
  float alpha=.37+.15*hot+.16*stripes+.22*light+.5*stroke;
  if(mode==1.) {
    // Torn rim, to fall away when the boss lands.
    float hazard=step(.5,fract(atan(v.y,v.x)*16.+dist*.43));
    c=mix(vec3(.8,.015,.036),vec3(1.,.36,.085),hazard);
    alpha=.65+.19*hot+.1*hazard;
    float seam=abs(sin(8.*atan(v.y,v.x)+.16*sin(13.*dist)+.11*sin(6.*dist)));
    c+=vec3(.7,.53,.21)*(1.-smoothstep(.04,.12,seam))*progress;
  }else if(mode==2.) {
    float projected=length(p+force*v/max(.001,dist));
    float safe=arena-projected;
    float mark=1.-smoothstep(.048,.12,abs(safe));
    c=mix(vec3(1.,.23,.08),vec3(.1,.89,.88),step(0.,safe));
    alpha=.26+stripes*.23+.13*hot+mark*.6;
    c=mix(c,vec3(.98,1.,.81),mark);
  }else if(mode==3.) {
    // Indirect blasts retain a faint outline until their wave is next.
    c=mix(c,vec3(1.,.64,.21),delay);
    alpha=mix(alpha,.12+.16*stripes+.66*stroke,delay);
  }else if(mode==4.) {
    alpha=.15+.09*hot+.18*stripes+.3*stroke;
  }else if(mode==5.) {
    // Jump proximity and the follow-up shove share a timing cue. Keep the
    // low-damage band far enough inside the *new* rim to survive that shove.
    float near=1.-smoothstep(.0,dims.x,dist);
    float target=dims.x-3.15;
    float safe=1.-smoothstep(.76,.86,abs(dist-(target-.85)));
    alpha=.2+near*.29+.16*stripes+safe*.24;
    c=mix(vec3(1.,.22,.058),vec3(.05,.97,.87),safe);
    c+=vec3(.79,.91,.84)*(1.-smoothstep(.0,.074,abs(dist-target)));
  }else if(mode==6.) {
    float glow=1.-delay;
    c=mix(vec3(.97,.48,.12),vec3(1.,.09,.05),glow);
    alpha=.052+glow*glow*(.32+.17*stripes)+stroke*(.46+.51*glow)+.16*light;
  }else if(mode==7.) {
    c=mix(vec3(.86,.08,.41),vec3(1.,.74,.86),stroke);
    alpha=.38+.19*hot+.14*stripes+.31*stroke;
  }
  c=mix(c,amber,stroke);
  if(hit>0.){
    alpha=hit*(.64+.24*stripes);
    c=mix(vec3(1.,.32,.02),vec3(1.,.96,.67),hit*hit+stroke);
  }
  gl_FragColor=vec4(c,alpha);
}`;function qx(){let n={center:{value:new Ye},dir:{value:new Ye},dims:{value:new yt}};for(let i of["progress","hit","arena","angle","force","mode","t","delay"])n[i]={value:0};let e=new Lt({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:Wx,fragmentShader:Xx}),t=new et(new _n(24,24),e);return t.rotation.x=-Math.PI/2,t.position.y=.026,t.updateZone=(i,s,r,o,a,l=0)=>{let c=e.uniforms;c.center.value.set(i.x,i.z),c.dir.value.set(Math.sin(i.yaw||0),Math.cos(i.yaw||0));let u=s==="leap"&&i.type==="circle"?r.boss.cast?.nextRadius||r.radius:i.r;c.dims.value.set(u||0,i.inner||0,i.width||0,i.length||0),c.arena.value=r.radius,c.angle.value=i.half||0,c.progress.value=Uo(i),c.hit.value=l,c.t.value=a;let h=s==="wave"||s==="recoil";c.delay.value=Es(s==="bomb"?(i.remaining-.42)/2.15:(i.remaining-1.5)/1.8),c.mode.value=s==="bomb"?6:s==="smash"?7:s==="leap"?i.type==="ring"?1:5:h?2:s==="vents"?3:["pulse","burst","doom"].includes(s)?4:0,c.force.value=h&&!l?Co(r,o,i).distance:0;let d=s==="bomb"||s==="vents"||s==="stars";t.position.set(d?i.x:0,.045,d?i.z:0),t.scale.setScalar(d?(u+.01)/12:1),t.renderOrder=s==="bomb"?1:2},t}function qn(n,e,t,i,s=.045,r=0,o=hi){let a=new et(new si(e-s,e,96,1,r,o),new At({color:t,opacity:i,transparent:!0,depthWrite:!1,fog:!1,side:zt}));return a.rotation.x=-Math.PI/2,a.position.y=.045,a.renderOrder=2,n.add(a),a}function Yx(n,e){let t=new at;n.add(t);let i=new At({color:16768647,depthWrite:!1,depthTest:!1,transparent:!0,fog:!1}),s=new At({color:2887194,depthWrite:!1,depthTest:!1,transparent:!0,opacity:.86,fog:!1}),r=new ti(1,.01,1);function o(h,d,m,g,x,p=0){let f=new at;for(let _ of[s,i]){let M=new et(r,_),v=_===s?.095:0;M.scale.set(g+v,1,x+v),M.renderOrder=_===s?8:9,f.add(M)}return f.position.set(d,0,m),f.rotation.y=p,h.add(f),f}let a=o(t,0,0,.115,1),l=[];for(let h=0;h<4;h++){let d=new at;for(let m of[-1,1])o(d,.2*m,0,.13,.57,-m*.87);t.add(d),l.push(d)}let c=new at;for(let h of[-1,1])o(c,0,0,.18,1.08,h*.785);t.add(c);let u=qn(t,.48,11665396,1,.13);return u.renderOrder=9,u.material.depthTest=!1,(h,d,m)=>{if(t.visible=!1,!d.hp||d.knock||h.prison?.target===d.id||h.phase!=="fight")return;let g=Yd(h,d);if(!g||g.distance<.01||h.boss.cast?.key==="siege")return;let x=d.x*g.dx+d.z*g.dz,p=Math.sqrt(Math.max(0,x*x+h.radius*h.radius-d.x**2-d.z**2))-x,f=g.fall?Math.max(.42,p-.25):g.distance;if(g.fall&&g.dz>0){let[_,M]=e.project(d.x+g.dx*f,.1,d.z+g.dz*f),v=document.getElementById("hotbar").getBoundingClientRect(),I=document.getElementById("buff").getBoundingClientRect(),w=I.width&&_>=I.left-24&&_<=I.right+24?I:v,C=Es(innerHeight*.036,16,43);if(_>=w.left-C&&_<=w.right+C&&M>w.top-C){let D=e.ground(_,w.top-C);f=Math.max(.6,Math.min(f,(D.z-d.z)/g.dz))}}t.visible=!0,t.position.set(d.x,.1,d.z),t.rotation.y=Math.atan2(g.dx,g.dz),i.color.setHex(g.fall?16768896:10420207),a.visible=f>1.35,a.position.z=(f+.6)*.5,a.scale.z=Math.max(0,f-1.26),c.position.z=u.position.z=f,c.visible=g.fall,u.visible=!g.fall;for(let[_,M]of l.entries()){let v=1.35+_*2.4+m*2.9%2.4;M.visible=v<f-.5,M.position.z=v}return g}}function Zx(n){let e=new Hi(1),t=new at,i=new at,s=new at;n.add(t,i,s);let r=(m,g,x,p=1)=>{let f=new Zt({color:g,emissive:g,emissiveIntensity:.58,flatShading:!0,roughness:.3,metalness:.18,transparent:p!==1,opacity:p,depthWrite:p===1}),_=new et(e,f);return _.scale.set(...x),m.add(_),_},o=r(t,16755241,[.7,.95,.7]),a=r(t,16774050,[.56,.76,.56]);a.position.z=.34;let l=[];for(let m=0;m<6;m++){let g=hi*m/6,x=r(t,16765010,[.12,.33,.12]);x.position.set(Math.sin(g)*1.12,Math.cos(g)*1.12,0),x.rotation.z=-g,l.push(x)}let c=r(i,7950079,[1.5,2.42,1.5],.47);c.position.y=1.02;let u=new io(new co(e),new lr({color:13691135}));c.add(u);let h=[];for(let m=0;m<8;m++){let g=hi*m/8,x=r(i,m%2?5333961:11446015,[.27,1.6,.3],.89);x.position.set(Math.sin(g)*1.02,.47,Math.cos(g)*1.02),x.rotation.order="YXZ",x.rotation.y=g,x.rotation.x=-.24,h.push(x)}let d=qn(i,1.34,16767390,.9,.075);qn(i,1.5,10716927,.82,.065);for(let m=0;m<4;m++)qn(s,1.5,16765951,1,.14,m*hi/4,1.25);return(m,g,x)=>{let p=m.boss,f=p.cast;if(t.visible=!!p.core&&p.core.hp>0,t.visible){t.position.set(p.x+2*Math.sin(p.yaw),3.28+.11*Math.sin(4*x),p.z+2*Math.cos(p.yaw)),t.rotation.set(-.18,g.root.rotation.y,.45*x,"YXZ"),o.rotation.y=a.rotation.y=x*2;let _=1+.14*Math.sin(x*8);for(let M of l)M.scale.y=.29*_;o.material.emissiveIntensity=_*.88}if(s.visible=f?.key==="chain"&&Number.isInteger(f.target),s.visible){let _=m.players[f.target];s.position.set(_.x,.055,_.z),s.rotation.y=x*2.2,s.scale.setScalar(1.1-.38*Uo(f))}i.visible=!!m.prison,m.prison&&(i.position.set(m.prison.x,0,m.prison.z),c.rotation.y=x*.42,d.position.y=.28+1.88*(.5+.5*Math.sin(x*3)),h.forEach((_,M)=>{_.scale.y=1.5+.24*Math.sin(4*x+M)}))}}function $x(n){let e=[1,2,3].map(r=>Yi(128,o=>{o.beginPath(),o.arc(64,64,54,0,hi),o.fillStyle="#2a1220",o.fill(),o.strokeStyle="#ffe8a3",o.lineWidth=7,o.stroke(),o.font="bold 84px Georgia",o.textAlign="center",o.fillStyle="#fff0bc",o.fillText(String(r),64,92)})),t=[],i=new ii(.45,0);function s(){let r=new at,o=new Zt({color:4791080,flatShading:!0,emissive:16728320}),a=new et(i,o),l=new ni(new zn({depthWrite:!1,fog:!1}));return l.scale.setScalar(.88),r.add(a,l),n.add(r),{group:r,stone:a,mark:l}}return(r,o)=>{let a=0;if(r.boss.cast?.key==="vents")for(let l of r.zones){if(!l.wave)continue;let{group:c,stone:u,mark:h}=t[a]??(t[a]=s());a++,c.visible=!0,c.position.set(l.x,0,l.z);let d=1-Es(l.remaining/1.5);u.rotation.set(o*.93,o*.5,l.x),u.position.y=.32+.07*Math.sin(o*5+l.id)+d*.44,u.material.emissiveIntensity=.05+d*1.55,h.position.y=u.position.y+.84,h.material.map=e[l.wave-1],h.material.opacity=.8+.2*d}for(;a<t.length;)t[a++].group.visible=!1}}function Jx(n,e,t){let i=new Mt,s=28,r=new Et(new Float32Array(s*6),3),o=new Et(new Float32Array(s*2),1),a=[];for(let d=0;d<s-1;d++)a.push(d*2,d*2+1,d*2+2,d*2+1,d*2+3,d*2+2);i.setAttribute("position",r),i.setAttribute("intensity",o),i.setIndex(a);let l=new Lt({transparent:!0,depthWrite:!1,side:zt,blending:hn,uniforms:{tint:{value:new Xe(t)}},vertexShader:`attribute float intensity; varying float v;
      void main(){v=intensity;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 tint;varying float v;
      void main(){gl_FragColor=vec4(mix(tint,vec3(1.),v*v*.85),v*.86);}`}),c=new et(i,l);c.frustumCulled=!1,c.visible=!1,c.renderOrder=4,n.add(c);let u=Array.from({length:s},()=>({a:new B,b:new B,stamp:0})),h=0;return(d,m,g)=>{let x=g?.172:.109;for(;h&&d-u[h-1].stamp>x;)h--;if(m){let p=u.pop();e.grip.getWorldPosition(p.a),e.tip.getWorldPosition(p.b),p.a.lerp(p.b,.19),p.stamp=d,h&&p.a.distanceToSquared(u[0].a)>6.25&&(h=0),u.unshift(p),h=Math.min(s,h+1)}if(c.visible=h>1,!!c.visible){for(let p=0;p<h;p++){let{a:f,b:_,stamp:M}=u[p],v=1-(d-M)/x;r.setXYZ(p*2,f.x,f.y,f.z),r.setXYZ(p*2+1,_.x,_.y,_.z),o.setX(p*2,v*.15),o.setX(p*2+1,v)}r.needsUpdate=o.needsUpdate=!0,i.setDrawRange(0,6*(h-1))}}}function of(n,e){let t=n.scene,i=tf(),s=Object.keys(Cn).map(nf),r=[],o=[],a=[],l=[],c=[...s,i],u=Yx(t,n),h=Zx(t),d=$x(t),m=Yi(128,G=>{let se=G.createRadialGradient(64,64,3,64,64,64);se.addColorStop(0,"#000000c9"),se.addColorStop(.52,"#00000088"),se.addColorStop(1,"#00000000"),G.fillStyle=se,G.fillRect(0,0,128,128)}),g=new Hi(.085),x=rf(t,m),p=new ho(1.27,20,12);for(let[G,se]of c.entries()){t.add(se.root),Object.assign(se,{attack:0,hit:0,stride:0,speed:0,moveYaw:0,skill:-1,span:.48,fall:null,impactKey:"",ko:0,trail:0}),se.floor=new at,t.add(se.floor);let O=G===4?6.8:2.26,z=new et(new _n(O,O*.8),new At({map:m,transparent:!0,depthWrite:!1}));z.rotation.x=-Math.PI/2,z.position.y=.018,se.floor.add(z);let re=G===4?16740666:ql[G].color;se.ring=qn(se.floor,G===4?2.69:.81,re,.89,G===4?.05:.065),G<4&&(se.trails=se.hands.slice(0,G===2?2:1).map(_e=>Jx(t,_e,ql[G].color)),se.roll=0,se.wasKnocked=!1,se.lastFoot=0,se.aura=new et(p,new Lt({uniforms:{t:{value:0},anchor:{value:0}},transparent:!0,depthWrite:!1,side:On,vertexShader:"varying vec3 n,eye;void main(){vec4 v=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;eye=-v.xyz;gl_Position=projectionMatrix*v;}",fragmentShader:"varying vec3 n,eye;uniform float t,anchor;void main(){float f=pow(1.-max(0.,dot(normalize(n),normalize(eye))),2.); gl_FragColor=vec4(mix(vec3(.48,.91,1.),vec3(1.,.75,.32),anchor),.05+.83*f+.035*sin(t*7.));}"})),se.aura.position.y=1.02,se.floor.add(se.aura))}i.root.scale.setScalar(1.12);let f=new at;t.add(f);for(let G=0;G<4;G++){let se=qn(f,1.01,16770467,.94,.064,G*hi/4,1.17);se.renderOrder=6,se.material.depthTest=!1}let _=new at;t.add(_);let M=[];for(let G=0;G<6;G++){let se=qn(_,2.5,16772e3,.93,.105,G*hi/6,.77);se.renderOrder=4,M.push(se)}let v=qn(_,1.97,16749357,.61,1.97);v.renderOrder=3;let I=new at;qn(I,.46,16774337,.9),qn(I,.16,16774337,.9,.15),t.add(I);function w(G,se,O,z=!1){t.add(G),a.push({mesh:G,duration:se,life:0,update:O,shared:z})}function C(G,se,O,z,re=.45){let _e=qn(t,1,z,1,.032);_e.position.set(G,.1,se),w(_e,re,he=>{_e.scale.setScalar(.35+O*Yl(he)),_e.material.opacity=1-he})}function D(G,se,O,z){let re=z?54:30,_e=new Vn(b,new Zt({flatShading:!0,roughness:.86,emissive:16733708}),re);_e.frustumCulled=!1;let he=new xt,pe=Array.from({length:re},(De,R)=>{let Ne=(R+.38*Math.random())*hi/re;return _e.setColorAt(R,new Xe(R%3===1?5326424:4730930)),[Math.sin(Ne),Math.cos(Ne),.54+Math.random()*.71,Math.random()*.2]});w(_e,z?.85:.62,De=>{_e.material.emissiveIntensity=.68*(1-De),pe.forEach(([R,Ne,Ce,Pe],Q)=>{let oe=Es((De-Pe)/(1-Pe)),U=(O-1)*(1-(1-oe)**2)+1,ge=G+R*U,fe=se+Ne*U,Re=Math.sin(Math.PI*oe)*(z?1.46:.77)*Ce;he.position.set(ge,Re*.32,fe),he.scale.set(Re*.56,Re*1.22,Re*.62),Math.hypot(ge,fe)>ue&&he.scale.setScalar(0),he.rotation.set(R*oe*3,Q+oe,Ne*oe*3),he.updateMatrix(),_e.setMatrixAt(Q,he.matrix)}),_e.instanceMatrix.needsUpdate=!0},!0)}let b=new ii(.34);function S(G,se,O){let z=new Vn(b,new Zt({flatShading:!0,roughness:.88,emissive:16729103}),18),re=new xt;z.frustumCulled=!1;let _e=Array.from({length:18},(he,pe)=>{let De=hi*pe/18+Math.random()*.25,R=O*(.8+Math.random()*2.9);return z.setColorAt(pe,new Xe(pe%3===1?8544343:3481909)),[Math.sin(De)*R,Math.cos(De)*R,1.4+Math.random()*5.7,.36+Math.random()*.75]});w(z,.94,he=>{z.material.emissiveIntensity=Math.max(0,1.11-he*2.33),_e.forEach(([pe,De,R,Ne],Ce)=>{let Pe=.7+R*he-10.5*he*he;re.position.set(G+he*pe,Pe,se+he*De),re.rotation.set(Ce+7*he,3*he,Ce-6*he),re.scale.setScalar(Math.min(.88,Math.max(0,Pe*1.35))*Ne),re.updateMatrix(),z.setMatrixAt(Ce,re.matrix)}),z.instanceMatrix.needsUpdate=!0},!0)}function L(G,se,O,z,re=6,_e=1){let he=new Vn(g,new At({color:z,transparent:!0,depthWrite:!1}),re),pe=new xt,De=Array.from({length:re},()=>{let R=Math.random()*hi,Ne=(.5+1.2*Math.random())*_e;return[Math.sin(R)*Ne,Math.cos(R)*Ne,Math.random()*2.3+.52]});he.frustumCulled=!1,he.position.set(G,se,O),w(he,.32+.14*_e,R=>{De.forEach(([Ne,Ce,Pe],Q)=>{pe.position.set(Ne*R,(Pe*R-1.72*R*R)*_e,Ce*R),pe.scale.set(.73,2.1,.73).multiplyScalar(_e*(1-R)),pe.rotation.set(Q+R*5,Q*R,Q*.7),pe.updateMatrix(),he.setMatrixAt(Q,pe.matrix)}),he.instanceMatrix.needsUpdate=!0},!0)}function F(G,se,O,z){let re=se.clone(),_e=re.clone().sub(G),he=_e.length(),pe=new et(new Si(.025,.095*z,1,6),new At({color:O,transparent:!0,blending:hn,depthWrite:!1}));pe.quaternion.setFromUnitVectors(new B(0,1,0),_e.normalize()),w(pe,.21,De=>{let R=Math.min(1,De*1.6),Ne=Math.max(0,(De-.4)/.6);pe.position.copy(G).lerp(re,(R+Ne)*.5),pe.scale.y=Math.max(1e-4,(R-Ne)*he),pe.material.opacity=.97-De*.45})}function H(G,se,O,z,re){let _e=Math.atan2(se.x-G.x,se.z-G.z),he=new et(new si(1,1.16,36,1,-1.02,2.04),new At({color:O,transparent:!0,opacity:.95,side:zt,depthWrite:!1,blending:hn})),pe=new B(G.x,1.24,G.z);w(he,.265,De=>{let R=Yl(De);he.position.lerpVectors(pe,se,R*.89),he.rotation.set(-Math.PI*.5+.22,_e-Math.PI*.5,(De-.5)*re*.71,"YXZ"),he.rotateX(re*.48),he.scale.setScalar(z*(.5+.93*R)),he.material.opacity=.92*(1-De*De)})}function $(G,se){let{x:O,z,player:re,skill:_e}=G,he=ql[re],pe=["prison","add","bomb"].includes(G.to),De=G.to==="core",R=new B(G.tx,pe?1.36:De?3.2:2.16,G.tz);if(!pe){let Pe=Math.atan2(O-G.tx,z-G.tz);R.x+=1.5*Math.sin(Pe),R.z+=1.5*Math.cos(Pe)}let Ne=_e===3,Ce=Ne?1.6:_e>0?1.18:1;re===0||re===2?(H(G,R,he.color,Ce,re===0?1:-1),(_e===1||Ne)&&l.push({delay:re===2?.155:.055,run:()=>H(G,R,16772538,Ce*.85,re===0?-1:1)})):(F(s[re].hands[0].tip.getWorldPosition(new B),R,he.color,Ce),Ne&&F(R.clone().add(new B(.5,5.2,-.35)),R,16767617,2.4)),pe||(i.hit=.7),L(R.x,R.y,R.z,Ne?16769144:he.color,Ne?15:5,Ce),(re===se||Ne)&&e(R.x,R.y+(pe?2.16:1.1),R.z,G.amount,Ne?"#ffda66":"#fff4d5",Ne,re===se),Ne&&(C(G.tx,G.tz,4.4,16767853),le=Math.max(le,.13))}function j(G){t.remove(G.mesh),G.shared||G.mesh.geometry.dispose(),G.mesh.isInstancedMesh&&G.mesh.dispose(),G.mesh.material.dispose()}function X(){a.forEach(j),a.length=r.length=l.length=0;for(let G of c)Object.assign(G,{attack:0,hit:0,fall:null,ko:0,speed:0,impactKey:"",roll:0,wasKnocked:!1});le=Z=0}let le=0,Z=0;function me(G,se){let{x:O,z,target:re,player:_e,skill:he}=G;if(x.event(G),["attack","heal","shield"].includes(G.type)){let pe=s[_e];(pe.attack<(pe.skill===3?.18:.52)||he>=pe.skill)&&(pe.skill=he,pe.attack=1,pe.span=he===3?.87:he>0?.635:.48)}switch(G.type){case"attack":l.push({delay:he===3?.251:he>0?.173:.119,run:()=>$(G,se)});break;case"heal":C(O,z,1.6,8650680),L(O,.35,z,10223529),e(O,2.73,z,"+"+G.amount,"#7dffbf",!1,se===re||se===_e);break;case"shield":C(O,z,1.8,8514303);break;case"dash":s[_e].roll=1,s[_e].rollYaw=null,C(O,z,1.25,15005695,.26);break;case"hit":!i.attack&&!i.casting&&(i.attack=1,i.impactKey="jab",i.span=.48),s[re].hit=1,L(O,1.2,z,16742467),e(O,2.82,z,"−"+G.amount,"#ffa889",re===se,re===se),se===re&&(Z=1);break;case"knock":s[re].knockYaw=Math.atan2(G.dx,G.dz),s[re].trail=0,C(O,z,1.2,16768136,.28);break;case"land":C(O,z,1.54,16759642,.36),L(O,.22,z,16756818,8,1.22);break;case"summon":C(O,z,2.26,14252799,.56),L(O,.52,z,16746822,24,2.1),i.attack=1,i.span=.64,i.impactKey="twins";break;case"blast":le=Math.max(le,G.zone.siege?.4:.23),C(O,z,G.zone.r,16757073,.39),r.push({zone:G.zone,key:"bomb",life:.32}),S(O,z,1.08),L(O,.76,z,16759368,24,1.75);break;case"smash":le=Math.max(le,.18),r.push({zone:G.zone,key:"smash",life:.32});for(let pe=1;pe<=5;pe++){let De=O+Math.sin(G.zone.yaw)*pe*1.62,R=z+Math.cos(G.zone.yaw)*pe*1.62;Math.hypot(De,R)<ue&&l.push({delay:pe*.029,run:()=>L(De,.26,R,16750460,8,.85)})}break;case"shatter":case"disarm":S(O,z,1.21),L(O,.78,z,G.type==="disarm"?8519658:16745521,21,1.43),C(O,z,2.68,G.type==="disarm"?6553563:16011040,.53);break;case"impact":{let pe=G.key==="leap"||G.key==="burst";if(i.attack=1,i.impactKey=G.key,i.span=pe?.76:G.key==="pulse"?.36:.48,le=Math.max(le,pe?.63:G.key==="pulse"?.19:.28),r.push({zone:G.zone,key:G.key,life:.32}),G.zone.type==="line"){let De=G.zone.yaw;for(let R=1;R<=5;R++){let Ne=O+Math.sin(De)*R*2,Ce=z+Math.cos(De)*R*2;Math.hypot(Ne,Ce)<ue&&l.push({delay:R*.026,run:()=>L(Ne,.15,Ce,16756813,7,.77)})}}else G.zone.type!=="ring"&&((pe||G.key==="recoil"||G.key==="wave")&&D(O,z,G.key==="leap"?G.zone.r/.68:ue,pe),C(O,z,Math.min(ue,G.zone.r),16764505,pe?.64:.42),L(O,.1,z,16760153,pe?42:12,pe?2.6:1.45));break}case"stage":le=.19,C(O,z,ue,16750381,.9);break;case"chain":L(O,.32,z,12423679,20,1.5);break;case"break":C(O,z,3.2,9104383,.63),L(O,1.1,z,14675967,30,1.6);break;case"core":G.broken&&(L(O,3,z,16758604,45,2),C(O,z,5,16772231));break;case"revive":C(O,z,2.5,16775361),L(O,.25,z,16773039,17);break;case"down":G.fall&&(s[re].fall={time:0,x:O,z,yaw:Math.atan2(O,z)});break}}let xe=!1,Te=!0,ue=12;function Ee(G,se,O,z,re){let _e=O.phase==="lobby",he=O.players[z],pe=O.boss,De=pe.cast,R=De?.key==="leap"?Uo(De):null;if(ue=O.radius,_e&&!Te&&(X(),xe=!1),Te=_e,n.frame(G,se,!_e,he,le,pe.stage,O.radius,R),_.visible=R!==null&&R>.15,_.visible){_.rotation.y=G*1.69,_.scale.setScalar(1.72-.85*R),v.material.opacity=.1+.25*R+.06*Math.sin(32*G);for(let oe of M)oe.material.opacity=.46+.44*R}le=Math.max(0,le-se*1.54),Z=Math.max(0,Z-se*2.4);let Ne=xe?1-Math.exp(-se*25):1;for(let[oe,U]of c.entries()){let ge=oe===4,fe=ge?pe:O.players[oe],Re=U.root.position,A=U.root.rotation,y=!!fe.hp&&U.ko>0;fe.hp?(U.fall=null,U.ko=0):U.ko+=se,fe.fell&&!U.fall&&(U.fall={x:fe.x,z:fe.z,time:1,yaw:0});let V=fe.x-Re.x,E=fe.z-Re.z,N=y?1:Ne;Re.x+=V*N,Re.z+=E*N;let P=fe.knockDuration?fe.knock/fe.knockDuration:0,ee=P?Math.sin(P*Math.PI)*.83:0;if(U.fall){let K=U.fall;K.time+=se;let ce=Es(K.time/.82);Re.x=K.x+Math.sin(K.yaw)*Yl(ce)*2.1,Re.z=K.z+Math.cos(K.yaw)*Yl(ce)*2.1,Re.y=.52+1.65*ce-15*ce*ce}else ge?(Re.y+=((pe.airborne||0)*10-Re.y)*N,pe.airborne||(Re.y=0)):Re.y=ee;U.root.visible=!U.fall||U.fall.time<.8,U.floor.position.set(Re.x,0,Re.z),U.floor.visible=!U.fall&&(!ge||!pe.airborne);let q=Ch(fe.yaw,A.y);if(A.y+=q*Ne*.82,(!xe||y)&&(A.y=fe.yaw),U.ring.visible=!!fe.hp,U.attack=Math.max(0,U.attack-se/U.span),U.hit=Math.max(0,U.hit-se/.2),ge){U.casting=!!De;let K=De?.key==="pulse"?Uo(O.zones[0]):Uo(De);U.update(G,se,{attack:U.attack,hit:U.hit,casting:!!De,stage:pe.stage,dead:!pe.hp,castKey:De?.key||"",impactKey:U.attack?U.impactKey:"",progress:K,hitIndex:De?.resolved,airborne:pe.airborne,exposed:!!pe.core?.hp});continue}let J=Math.hypot(V,E)*N;U.wasKnocked&&!P&&fe.hp&&(C(Re.x,Re.z,.94,16764558,.235),L(Re.x,.17,Re.z,14795664,5,.54)),U.wasKnocked=!!P,(!fe.hp||fe.trapped||P)&&(U.roll=0),U.roll&&U.rollYaw==null&&(U.rollYaw=Math.atan2(fe.dx,fe.dz)),U.roll=Math.max(0,U.roll-se/.29);let ae=fe.moving&&!P&&!U.roll&&fe.hp&&!fe.trapped;if(ae&&J>.001){let K=Ch(Math.atan2(V,E),A.y);U.moveYaw+=Ch(K,U.moveYaw)*(U.speed<.12?1:1-Math.exp(-se*15)),U.stride+=Math.min(J,se*8),U.lastFoot!==Math.floor(U.stride/1.02)&&(U.lastFoot=Math.floor(U.stride/1.02),oe===z&&L(Re.x,.055,Re.z,16765335,2,.25))}U.speed+=((ae?1:0)-U.speed)*(1-Math.exp(-se*18)),(P||fe.dash)&&(U.trail-=se,U.trail<=0&&(L(Re.x,.3+Re.y,Re.z,P?16762246:ql[oe].color,4,.67),U.trail=.062)),U.update(G+oe*.32,se,{attack:U.attack,hit:U.hit,dead:!fe.hp,moving:!!ae,dodge:U.roll,dodgeYaw:(U.rollYaw||0)-A.y,turn:q*3,brace:!!De&&["wave","recoil","leap","burst","pulse"].includes(De.key)&&(O.zones[0]?.remaining||De.remaining)<.62,knock:P,knockYaw:(U.knockYaw??Math.atan2(fe.dx,fe.dz))-A.y,trapped:fe.trapped,skill:U.skill,stride:U.stride,speed:U.speed,moveYaw:U.moveYaw});for(let[K,ce]of U.trails.entries()){let Be=U.skill===3||U.skill===1,Fe=U.attack<.83&&U.attack>(Be?.16:.31),ye=oe===2?Be||K===0:oe===0?U.skill!==1&&U.skill!==2:U.skill>=0;ce(G,!!fe.hp&&!U.roll&&!P&&!fe.trapped&&ye&&Fe,U.skill===3)}U.aura.material.uniforms.t.value=G,U.aura.material.uniforms.anchor.value=fe.anchor>0?1:0,U.aura.visible=(fe.shield>0||fe.invuln>0||fe.anchor>0)&&fe.hp>0,oe===z&&(f.position.copy(U.floor.position),f.visible=!!fe.hp)}xe=!0,f.rotation.y=G*.85,I.visible=!!re,re&&(I.position.set(re.x,0,re.z),I.scale.setScalar(.98+.12*Math.sin(G*8)));for(let oe=l.length-1;oe>=0;oe--){let U=l[oe];U.delay-=se,U.delay<=0&&(U.run(),l.splice(oe,1))}for(let oe=a.length-1;oe>=0;oe--){let U=a[oe];U.life+=se,U.life>=U.duration?(j(U),a.splice(oe,1)):U.update(U.life/U.duration)}let Ce=0,Pe=(oe,U,ge)=>{o[Ce]||(o[Ce]=qx(),t.add(o[Ce])),o[Ce].visible=!0,o[Ce++].updateZone(oe,U,O,he,G,ge)};for(let oe of O.zones)Pe(oe,De?.key,0);for(let oe of O.bombs)oe.delay<=0&&Pe(oe,"bomb",0);for(let oe of O.adds)oe.cast&&Pe(oe.cast,"smash",0);for(let oe=r.length-1;oe>=0;oe--){let U=r[oe];U.life-=se,U.life>0?Pe(U.zone,U.key,U.life/.32):r.splice(oe,1)}for(;Ce<o.length;)o[Ce++].visible=!1;h(O,i,G),x.frame(O,he,G,se),d(O,G);let Q=u(O,he,G);return n.render(),{red:Z,projected:Q}}return{frame:Ee,event:me,heroes:s}}var Cs=!0,Kx=["逐风","云川","星野","青岚","鸣沙","流火","云雀","霁月","长明","朝露"],As=()=>({x:0,z:0,keys:[]}),af=n=>typeof n=="string"?[...n.replace(/[^\p{L}\p{M}\p{N} _·-]/gu,"").trim()].slice(0,8).join(""):"";function jx(n){let e=Number.isFinite(n.x)?n.x:0,t=Number.isFinite(n.z)?n.z:0,i=Math.max(1,Math.hypot(e,t)),s=Array.isArray(n.keys)?[...new Set(n.keys.filter(r=>Number.isInteger(r)&&r>=0&&r<=4))]:[];return{x:e/i,z:t/i,keys:s}}var Rh=class{constructor(){Pr(this,"game",Ao());Pr(this,"bots",this.game.players.map(e=>e.name));Pr(this,"peers",this.bots.map(()=>null));Pr(this,"host",-1)}join(e,t,i){let s=Number.isInteger(t)&&this.peers[t]===null?t:this.peers.indexOf(null);if(s<0)return!1;let r=l=>this.bots.includes(l)||this.game.players.some(c=>c.name===l),o=Kx.filter(l=>!r(l)),a=af(i);return i=a&&!r(a)?a:o[Math.floor(Math.random()*o.length)],this.assign(e,s,i),this.host===-1&&(this.host=s),!0}assign(e,t,i){this.peers[t]=e,e.slot=t,e.held=As(),e.pressed=new Set,Object.assign(this.game.players[t],{human:!0,name:i,focus:0})}leave(e){let{slot:t}=e;this.peers[t]===e&&(this.peers[t]=null,Object.assign(this.game.players[t],{human:!1,name:this.bots[t],focus:0,goal:null}),this.host===t&&(this.host=this.peers.findIndex(Boolean)))}action(e,t){let{slot:i}=e;if(this.peers[i]!==e||!t)return;let s=this.game.players[i];switch(t.type){case"focus":Zd(this.game,s,t.id);return;case"input":e.held=t.clear?As():jx(t),t.clear&&e.pressed.clear(),e.lastInput=performance.now(),e.held.keys.forEach(l=>e.pressed.add(l));return;case"role":if(this.game.phase!=="lobby")return"战斗开始后无法切换职业";if(!Number.isInteger(t.slot)||i===t.slot)return;if(this.peers[t.slot]!==null)return"该职业已被其他玩家选择";let r=this.host===i,o=s.name;this.leave(e),this.assign(e,t.slot,o),r&&(this.host=e.slot);return;case"rename":if(this.game.phase!=="lobby")return"请在准备阶段改名";let a=af(t.name);if(!a)return"请输入有效的角色名";if(this.bots.includes(a)||this.game.players.some(l=>l!==s&&l.name===a))return"队伍中已有同名角色";s.name=a;return;case"start":case"reset":if(this.host!==i)return"只有房主可以执行该操作";if(t.type==="start"&&t.drill&&(typeof t.drill!="string"||!Object.prototype.hasOwnProperty.call(ai,t.drill)))return"演练项目不存在";if(t.type==="start"&&["countdown","fight"].includes(this.game.phase))return;(t.type==="reset"||["won","lost"].includes(this.game.phase))&&Xd(this.game),t.type==="start"&&this.game.phase==="lobby"&&qd(this.game,t.drill);for(let l of this.peers)l&&(l.held=As(),l.pressed.clear());return}}tick(){let e=performance.now(),t=this.peers.map(i=>{if(!i)return As();if(e-i.lastInput>1e3&&(i.held=As()),!i.pressed.size)return i.held;let s=[...new Set([...i.held.keys,...i.pressed])];return i.pressed.clear(),{...i.held,keys:s}});Jd(this.game,t,1/30)}};function lf({onState:n,onMessage:e=()=>{},onFailure:t,mode:i="friends",room:s}){let r=(s??new URLSearchParams(location.search).get("room")??"").trim().toUpperCase(),o=i==="offline"?"":[...crypto.getRandomValues(new Uint8Array(16))].map(F=>F.toString(16).padStart(2,"0")).join(""),a,l,c,u,h,d,m,g=!1,x=0,p=!1,f=As(),_=0,M={},v=(F,H)=>{d=F,m=H,n(F,H)};function I(F){if(g||h)return;if(clearTimeout(l),clearTimeout(c),F&&t){L(),t(F);return}h=new Rh,h.join(M,0),a?.close();let H=()=>v(JSON.parse(JSON.stringify(h.game)),{slot:M.slot,host:h.host,room:"",invite:"",online:!1,connecting:!1});H(),!g&&(u=setInterval(()=>{h.action(M,{type:"input",...f}),h.tick(),H()},1e3/30),F&&e(F+"，已进入单人模式"))}function w(){if(g||h)return;let F=new URL("/ws",location.href);F.protocol=location.protocol==="https:"?"wss:":"ws:";try{a=new WebSocket(F)}catch{I("无法连接联机服务");return}l=setTimeout(()=>{m?a.close():I("连接超时，请检查联机服务")},5e3),a.onopen=()=>{!g&&!h&&a.send(JSON.stringify({type:"join",room:m?.room||r,match:i==="match",id:o,slot:m?.slot,name:d?.players[m.slot].name}))},a.onmessage=H=>{if(g||h)return;let $;try{$=JSON.parse(H.data)}catch{return}if($?.type==="rejected")return I($.message);if($?.type==="message")return e($.message);if($?.type==="state"){if(!$.game?.bombs)return I("联机版本过旧，请打开新版地址");if(i==="match"&&$.match!==!0)return I("此服务器不支持匹配，请使用新版联机包");p||(clearTimeout(l),p=!0,x=0,C({type:"input",...f})),v($.game,{slot:$.slot,host:$.host,room:$.room,invite:new URL("/?room="+$.room,$.lan||location.href).href,online:!0,connecting:!1,match:$.match===!0,matchRemaining:$.matchRemaining??null})}},a.onclose=()=>{if(clearTimeout(l),!(g||h)){if(!m)return I("无法连接联机服务");p&&(p=!1,v(d,{...m,online:!1,connecting:!0}),e("连接中断，正在重新连接…")),c=setTimeout(w,Math.min(5e3,400*2**x++))}}}function C(F){if(!(g||!p&&!h))if(h){let H=h.action(M,F);H&&e(H)}else p&&a.readyState===WebSocket.OPEN&&a.send(JSON.stringify(F))}function D(F){if(window.document?.hidden)return;let H=performance.now();f.keys.join()===F.keys.join()&&H-_<240&&f.x===F.x&&f.z===F.z||(f={...F,keys:[...F.keys]},_=H,C({type:"input",...f}))}let b=()=>{f=As(),C({type:"input",clear:!0})},S=()=>{window.document.hidden&&b()};window.addEventListener("blur",b),window.document?.addEventListener("visibilitychange",S);function L(){g||(g=!0,window.removeEventListener("blur",b),window.document?.removeEventListener("visibilitychange",S),a?.close(),clearInterval(u),clearTimeout(l),clearTimeout(c))}return queueMicrotask(()=>{i==="offline"?I():Cs||location.protocol==="file:"?I(t?"请从联机服务器打开游戏":void 0):w()}),{input:D,start:(F="")=>C({type:"start",drill:F}),focus:F=>C({type:"focus",id:F}),reset:()=>C({type:"reset"}),role:F=>C({type:"role",slot:F}),rename:F=>C({type:"rename",name:F}),close:L}}var Qx=["coals","summons","fault","heart","crown"];var cf=[[38,50,57,64],[34,53,57,62],[36,52,55,62],[33,52,55,60],[38,53,57,62],[41,53,60,67],[31,50,58,65],[33,52,57,62],[34,50,57,65],[36,52,55,62],[38,50,57,65],[38,53,57,64],[31,50,58,65],[34,53,60,65],[33,52,55,62],[33,52,57,61]],e_=[[0,0,1,0,0,2,0,1],[2,0,0,0,3,0,0,0],[0,0,0,1,0,0,2,0],[3,0,0,0,0,2,0,0],[0,0,2,3,0,0,1,0],[0,0,0,0,0,0,0,0]],t_=[[1,0,0,.48,0,0,.65,0],[.86,0,0,0,.52,0,0,0],[1,0,0,.45,0,.46,.62,0],[.95,0,0,0,0,0,.42,.48]],Rn=n=>440*2**((n-69)/12);function hf(){let n,e,t,i,s,r,o,a,l,c=.7,u=.85,h=-1,d,m=0,g=0,x=0,p=-1,f="",_="",M=new Map,v=!0,I=!1,w,C,D,b,S,L=0,F=0,H=!1,$=1024,j=new Map,X=()=>($=Math.imul(1664525,$)+1013904223>>>0)/4294967296,le=()=>n.currentTime+.008,Z=()=>v&&n&&n.state!=="closed";function me(E,N){let P=n.createGain();return P.gain.value=N,P.connect(E),P}function xe(){let E=globalThis.AudioContext||globalThis.webkitAudioContext;if(!E)return;try{n=new E({latencyHint:"interactive"})}catch{return}let N=n.createDynamicsCompressor();N.threshold.value=-14,N.knee.value=12,N.ratio.value=5,N.attack.value=.003,N.release.value=.24,N.connect(n.destination),e=me(N,0),r=me(e,u),a=me(e,c),l=me(a,1),o=n.createConvolver();let P=n.createBuffer(2,Math.floor(n.sampleRate*1.75),n.sampleRate);for(let J=0;J<2;J++){let ae=P.getChannelData(J),K=0;for(let ce=Math.ceil(n.sampleRate*.018);ce<ae.length;ce++)K=.64*K+.36*(X()*2-1),ae[ce]=K*(1-ce/ae.length)**3.6}o.buffer=P,o.connect(me(e,.24)),r.connect(o),i=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let ee=i.getChannelData(0);for(let J=0;J<ee.length;J++)ee[J]=X()*2-1;function q(...J){return n.createPeriodicWave(new Float32Array(J.length+1),new Float32Array([0,...J]))}t={bow:q(1,.39,.24,.15,.12,.082,.056,.05,.02,.019),horn:q(.82,.61,.3,.12,.075,.056,.027),bell:q(1,.09,.22,.008,.046,.006,.04),drum:q(1,.64,.2,.17,.08)},e.gain.setTargetAtTime(.88,n.currentTime,.055)}function Te(E,N,P,ee,q,J){let ae=me(E,0),K=ae.gain;K.setValueAtTime(0,N),K.linearRampToValueAtTime(P,N+q),J&&K.linearRampToValueAtTime(P*.85,N+q+J);let ce=ee-q-J;return K.exponentialRampToValueAtTime(P*.004,N+ee-ce*.08),K.linearRampToValueAtTime(0,N+ee),ae}function ue(E,N,P,ee,q,J="sine",ae={}){let{attack:K=.006,hold:ce=0,end:Be,pan:Fe=0}=ae,ye=n.createOscillator();if(t[J]?ye.setPeriodicWave(t[J]):ye.type=J,ye.frequency.setValueAtTime(P,N),Be&&ye.frequency.exponentialRampToValueAtTime(Be,N+q*(J==="drum"?.22:.54)),Fe&&n.createStereoPanner){let He=n.createStereoPanner();He.pan.value=Fe,He.connect(E),E=He}ye.connect(Te(E,N,ee,q,K,ce)),ye.start(N),ye.stop(N+q+.01)}function Ee(E,N,P,ee,q,J,ae=.005){let K=n.createBufferSource(),ce=n.createBiquadFilter();K.buffer=i,K.loop=!0,ce.type="bandpass",ce.Q.value=.85,ce.frequency.setValueAtTime(q,N),ce.frequency.exponentialRampToValueAtTime(J,N+ee*.8),K.connect(ce),ce.connect(Te(E,N,P,ee,ae,0)),K.start(N,X()*.45),K.stop(N+ee)}function G(E,N,P,ee=1){ue(E,N,100*ee,P,.62,"drum",{end:49*ee}),ue(E,N,172*ee,P*.5,.235,"sine",{end:103*ee}),Ee(E,N,P*.65,.24,800*ee,140)}function se(E,N,P,ee,q=1.65){ue(E,N,Rn(P),ee,q,"bell",{attack:.012}),ue(E,N+.006,Rn(P)*2.71,ee*.19,q*.45,"sine")}let O=E=>Math.max(-.84,Math.min(.84,E/10));function z(E,N,P,ee=0,q=.45){for(let J=0;J<P;J++){let ae=X(),K=E+ae*ae*q,ce=280+X()*1870;ue(r,K,ce,N*(.81-.52*ae),.05+.19*X(),"drum",{end:ce*(.6+X()*.32),pan:O(ee+(X()-.5)*12)}),J%3===0&&Ee(r,K,N*1.52,.17,ce*2.2,340)}}function re(E,N=1){oe(E,.49,.35),ue(r,E,156,.31*N,1.49,"drum",{end:35}),ue(r,E+.015,72,.22*N,.96,"sine",{end:41}),Ee(r,E,.42*N,1.7,331,68,.045),Ee(r,E+.012,.28*N,.58,2340,178),z(E+.041,.066*N,13,0,.92);for(let P of[-1,1])ue(r,E+.154+(P+1)*.045,141,.126*N,.67,"drum",{end:64,pan:P*.77})}function _e(E,N,P=0){ue(r,E,58,N,.65,"horn",{attack:.088,end:172,pan:P}),Ee(r,E,N*1.85,.72,241,2600,.24),Ee(r,E+.215,N,.81,1670,180,.083)}function he(E,N){if(E==="leap"){G(r,N,.145,.73),_e(N+.415,.12),Ee(r,N+.85,.125,2.51,197,82,.65);return}if(E==="bombs"||E==="siege"){Ee(r,N,.147,1.37,2900,236,.47);for(let[ee,q]of[59,45,38].entries())ue(r,N+.17*ee,Rn(q),.067,.625,"bell",{end:Rn(q-2)});return}if(E==="twins"||E==="chain"){for(let[ee,q]of(E==="twins"?[43,48,51]:[81,74,73]).entries())ue(r,N+ee*.135,Rn(q),.097,1.09,E==="twins"?"horn":"bell",{pan:(ee-1)*.55});return}if(E==="recoil"||E==="wave"){for(let ee of[-1,1])ue(r,N,73+ee*1.43,.084,1.2,"drum",{attack:.51,end:122,pan:ee*.6});return}if(E==="pulse")return;let P=["burst","doom"].includes(E);Ee(r,N,.105,1.2,P?84:147,P?540:737,.29),ue(r,N,P?69:119,.083,1.27,"horn",{attack:.14,end:P?42:76}),(E==="cross"||E==="rush")&&(ue(r,N+.04,578,.057,.83,"bell",{end:368}),ue(r,N+.11,1117,.037,.58,"sine",{end:720}))}function pe(){s||(s=me(l,.87),s.connect(o),L=le(),F=0)}function De(){s&&s.gain.setTargetAtTime(0,n.currentTime,.12),s=void 0}function R(E=.44){if(h=-1,m++,d){let{bus:N,src:P}=d,ee=n.currentTime;N.gain.cancelScheduledValues(ee),N.gain.setTargetAtTime(0,ee,E*.29),P.stop(ee+E*1.7),d=null}De()}async function Ne(E){let N;{let P=await fetch("./assets/score/"+Qx[E]+".mp3");if(!P.ok)throw new Error("Music unavailable");N=await P.arrayBuffer()}return n.decodeAudioData(N)}function Ce(E){return M.has(E)||M.set(E,Ne(E).catch(()=>(M.delete(E),null))),M.get(E)}function Pe(E){if(h===E)return;let N=!!d;R(.89),h=E;let P=m;for(let q of M.keys())q!==E&&q!==E+1&&M.delete(q);let ee;ee=setTimeout(()=>{m!==P||!Z()||(pe(),U(le()))},180),Ce(E).then(q=>{if(ee&&clearTimeout(ee),m!==P||!Z())return;if(!q)return pe();De();let J=n.createBufferSource(),ae=me(l,0),K=le();J.buffer=q,J.loop=!0,J.connect(ae),ae.gain.setTargetAtTime(E===0?.83:.94,K,N?.18:.037),J.start(K),d={src:J,bus:ae},J.onended=()=>{J.disconnect(),ae.disconnect()},E>0&&E<4&&Ce(E+1)})}function Q(E,N){c=Math.max(0,Math.min(1,E)),u=Math.max(0,Math.min(1,N)),n&&(a.gain.setTargetAtTime(c,n.currentTime,.024),r.gain.setTargetAtTime(u,n.currentTime,.024))}function oe(E,N=.62,P=.24){l.gain.cancelScheduledValues(E),l.gain.setTargetAtTime(N,E,.018),l.gain.setTargetAtTime(1,E+P,.19)}function U(E){if(!s)return;let N=C==="lobby",P=!N&&D>=3,ee=30/(N?55:[0,78,86,94,103][D]);for(L<E-.1&&(L=E);L<E+(N?1.45:.28);){let q=Math.floor(F/8),J=F%8,ae=cf[(q+(P?8:0))%cf.length];if(!J){for(let ce=1;ce<=3;ce++){let Be=Rn(ae[ce]),Fe=.038-.004*ce;for(let ye of[-1,1])ue(s,L+ce*.025,Be*(1+.0026*ye),Fe,ee*13,"bow",{attack:ee*2,hold:ee*5,pan:ye*.54})}ue(s,L,Rn(ae[0]),.105,ee*12,"horn",{attack:ee,hold:ee*6}),P&&q%3===0&&ue(s,L+ee*2,Rn(ae[1]),.09,ee*8,"horn",{attack:ee*1.5,hold:ee*3})}let K=e_[q%6][J];if(K&&(!N||J%2===0)){let ce=ae[K]+12;se(s,L+.013,ce,.026+X()*.015,ee*5)}if(!N){let ce=t_[q%4][J];ce&&G(s,L+X()*.009,.18*ce,J?1.46:1),P&&J%2&&(ue(s,L,Rn(ae[0]+12),.072,.34,"bow",{attack:.035}),Ee(s,L,.024,.16,2400,570,.01))}F++,L+=ee}}function ge(E,N){let P=N?[50,57,62,66,69,74]:[53,50,45,38];G(r,E,.19,N?1.1:.85),P.forEach((ee,q)=>{let J=E+q*(N?.115:.26);ue(r,J,Rn(ee),.085,3.5,"horn",{attack:.17,hold:.65}),N&&se(r,J,ee+12,.04)})}function fe(E,N=g){if(w=E,g=N,!Z())return;let P=le();if(C!==E.phase&&(C=E.phase,b=S=-1,p=-1,f=_="",x=P,j.clear(),C==="countdown"&&(R(),Ce(E.boss.stage)),(C==="won"||C==="lost")&&(R(),ge(P,C==="won"))),D=E.boss.stage,C==="lobby"&&Pe(0),C==="fight"&&Pe(D),C==="countdown"){let q=Math.ceil(E.countdown);q>0&&b!==q&&(b=q,se(r,P,62,.09,.87),G(r,P,.09,1.3))}if(C==="fight"){let q=w.players[N],J=E.bombs[0],ae=E.boss.core;if(q.moving&&q.hp&&!q.trapped&&!q.dash&&!q.knock&&x<=P){let K=q.role==="tank"?1.14:.77;ue(r,P,128+X()*28,.039*K,.113,"drum",{end:69,pan:O(q.x)}),Ee(r,P,.043*K,.148,1015+X()*340,370),x=P+(q.slow?.31:.18)}if(J){let K=J.id+"-"+Math.ceil(J.remaining*2);K!==_&&J.remaining<1.65&&(_=K,ue(r,P,1040+90*J.wave,.042,.143,"bell",{pan:O(J.x)}),Ee(r,P,.057,.14,4600,2300))}ae?.hp>0&&ae.remaining<7&&p!==Math.ceil(ae.remaining)&&(p=Math.ceil(ae.remaining),ue(r,P,230,.072,.31,"horn",{end:183}));for(let K of E.adds)K.cast&&K.cast.remaining<.74&&f!==K.cast.id&&(f=K.cast.id,ue(r,P,159,.102,.74,"drum",{end:381,attack:.23,pan:O(K.x)}))}if(C==="fight"&&E.boss.cast){let q=E.zones[0]?.id??E.boss.cast.key;S!==q&&(S=q,H=!1,he(E.boss.cast.key,P));let J=E.zones[0]?.remaining??E.boss.cast.remaining;!H&&J<.62&&(H=!0,Ee(r,P,.165,.73,260,1900,Math.max(.08,J-.05)),E.boss.cast.key==="leap"&&Ee(r,P,.23,.95,1760,67,J))}U(P)}function Re(E,N){if(!Z())return;let P=le();if(["heal","shield","impact","revive","down","land","blast","summon"].includes(E.type)){if(P-(j.get(E.type)??-1)<.12)return;j.set(E.type,P)}if(E.type==="attack"){let ee=E.player===N;if(!ee&&E.skill===-1)return;let q=(ee?1:.21)*(E.skill===-1?.42:E.skill===3?1.55:1);if(E.player===0||E.player===2){let J=E.player===0;Ee(r,P,.14*q,.27,J?1200:3e3,430,.052),ue(r,P+.047,J?260:390,.105*q,.24,"drum",{end:J?85:137}),ue(r,P+.065,J?816:1212,.026*q,.4,"sine",{end:J?751:1130})}else{let J=E.player===1?69:62;Ee(r,P,.07*q,.38,510,1830,.08),se(r,P+.036,J,.06*q,.76),ue(r,P,Rn(J-7),.053*q,.32,"sine",{end:Rn(J)})}if(E.skill===3&&(ee&&oe(P,.73,.27),G(r,P+.164,.148*q,1.1),ee)){let J=[[45,52,57],[62,69,74],[55,62,67],[57,65,76]][N];for(let[ae,K]of J.entries())se(r,P+ae*.071,K,.076,1.35)}}else if(E.type==="land")ue(r,P,194,.123,.27,"drum",{end:77,pan:O(E.x)}),z(P,.027,4,E.x,.18);else if(E.type==="blast")E.zone.siege?re(P,.87):(oe(P,.71,.165),ue(r,P,153,.242,.845,"drum",{end:42,pan:O(E.x)*.54}),Ee(r,P,.42,.75,1850,116),z(P+.03,.045,8,E.x,.54));else if(E.type==="summon"){for(let ee of[-1,1])ue(r,P,71+ee*6,.14,.94,"horn",{end:46,pan:.68*ee});z(P,.033,11,0,.72)}else if(E.type==="smash")ue(r,P,128,.195,.58,"drum",{end:55,pan:O(E.x)}),Ee(r,P,.23,.51,3260,173);else if(E.type==="shatter"||E.type==="disarm")z(P,.055,13,E.x,.53),G(r,P,.136,.93),E.type==="disarm"?(se(r,P+.04,81,.093),se(r,P+.15,86,.065)):Ee(r,P,.122,1.72,2180,512,.11);else if(E.type==="dash"&&E.player===N)Ee(r,P,.18,.31,2300,200,.072);else if(E.type==="impact")E.key==="leap"||E.key==="burst"||E.key==="doom"?re(P):E.key==="recoil"||E.key==="wave"?(G(r,P,.216,.7),_e(P,.165)):E.key==="pulse"?(G(r,P,.237,E.zone.wave%2?.9:1.04),z(P+.02,.03,4)):(G(r,P,.23,.91),Ee(r,P,.23,.88,1150,100),E.zone.type==="line"&&(Ee(r,P+.035,.29,.55,3600,191,.07),z(P+.04,.038,7)),E.key==="cleave"&&_e(P,.121,-.48));else if(E.type==="hit"&&E.target===N)ue(r,P,185,.18,.31,"drum",{end:65}),Ee(r,P,.24,.23,1450,160);else if(E.type==="heal"||E.type==="revive"){let ee=E.type==="revive",q=ee?.1:.052;se(r,P,69,q),se(r,P+.09,74,q*.84),ee&&se(r,P+.22,81,.05)}else if(E.type==="shield")ue(r,P,147,.09,.86,"bell",{attack:.045,end:220}),Ee(r,P,.085,.68,470,2500,.12);else if(E.type==="knock"&&E.target===N)Ee(r,P,.15,.62,2100,115,.06),ue(r,P,190,.075,.5,"sine",{end:55});else if(E.type==="chain")for(let[ee,q]of[68,65,61].entries())se(r,P+ee*.095,q,.085);else if(E.type==="break"||E.type==="core"&&E.broken){for(let[ee,q]of[67,74,79,86].entries())se(r,P+ee*.058,q,.083);Ee(r,P,.14,.64,3100,760,.04)}else if(E.type==="down")ue(r,P,195,.13,1.45,"horn",{attack:.055,end:65});else if(E.type==="stage"){for(let ee=0;ee<3;ee++)G(r,P+ee*.22,.19,1.42-ee*.23);Ee(r,P,.15,1.42,145,870,.72)}}function A(){I=!0,v&&(n||xe(),n&&((n.state==="suspended"||n.state==="interrupted")&&n.resume().catch(()=>{}),w&&!C&&fe(w)))}function y(E){v=!!E,I&&(!v&&n?(e.gain.setTargetAtTime(0,n.currentTime,.014),R(),C=null):v&&(A(),n&&e.gain.setTargetAtTime(.88,n.currentTime,.035)))}function V(){Z()&&ue(r,le(),620,.046,.13,"bell",{end:485})}return{unlock:A,setEnabled:y,event:Re,sync:fe,levels:Q,ui:V}}var n_={solo:'<circle cx="12" cy="7.3" r="4.1"/><path d="M4 21v-1.7c0-3.7 3.4-5.8 8-5.8s8 2.1 8 5.8V21Z"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M15 8.5q4 3.5 0 7M18 5q7 7 0 14"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',fullscreen:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',exit:'<path d="M9 4v5H4m16 0h-5V4M9 20v-5H4m16 0h-5v5"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.6 2.5Q12 12.4 12 14m0 2.6v.2"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 15V5q0-2 2-2h9"/>',users:'<circle cx="9" cy="8" r="3.4"/><path d="M2 19v-1q0-4 7-4t7 4v1H2Zm13-14q5 2 0 6m3 3q4 1 4 5h-3"/>',invite:'<circle cx="9" cy="7.7" r="3.6"/><path d="M2 19v-1q0-4.5 7-4.5t7 4.5v1Zm17-6V7m-3 3h6"/>',edit:'<path d="m4 16 12-12 4 4L8 20H4Zm10-10 4 4"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M5 10h14M12 2v8"/><path fill="currentColor" d="M6 10q0-7 6-7v7Z"/>',restart:'<path d="M4 4v6h6M4 10a8 8 0 1 1 1 7"/>',check:'<path d="m4 12 5 5L20 6"/>',swords:'<path fill="currentColor" stroke="none" d="m2 2 4.8 1.3L18 14.9l2-2 1.6 1.6-2.2 2.3 3 3-2.6 2.5-3-3-2.3 2.3-1.6-1.6 2-2L3.2 6.6Zm20 0-1.2 4.6-6.2 6.1-3-3 5.6-6.4ZM9 12.2l2.9 3-2.9 2.9 2 2-1.6 1.5-2.2-2.2-3 3-2.6-2.6 3.1-3-2.3-2.3L4 13l2 2Z"/>',feather:'<path d="M4 21 16 8M8 17Q5 3 21 3l-3 8-5 1 2 2-4 3Z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'},No=n=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" aria-hidden="true">${n_[n]}</svg>`,i_={tank:'<path d="M16 2 29 7V15Q27 25 16 30 5 25 3 15V7ZM16 5 6 9v6q1 7 10 12 9-5 10-12V9Z" fill-rule="evenodd"/><path d="M16 8 9 11l1 6 6 7Zm2 2v12l5-7v-4Z"/>',healer:'<path d="M16 1 19 8 16 13 13 8ZM2 6Q9 7 13 13l-1 3Q6 15 2 6Zm28 0Q23 7 19 13l1 3Q26 15 30 6ZM13 15h6v3h5v5h-5v6h-6v-6H8v-5h5Z"/>',blade:'<path d="m30 2-3 9L13 22l-3-3 12-14Zm-8 20-3 2-5-5 3-3ZM2 2l8 3 5 6-4 4-6-5Zm1 26 5-6-4-4 2-2 10 10-2 2-4-4-5 6Zm26 0-5-6 4-4-2-2-10 10 2 2 4-4 5 6Z"/>',mage:'<path d="M16 0 20 11 31 16 20 20 16 32 12 20 1 16 12 11Zm0 9-2 5-5 2 5 2 2 5 2-5 5-2-5-2Z" fill-rule="evenodd"/><path d="m5 4 7 4-4 4Zm22 0-7 4 4 4ZM5 28l7-4-4-4Zm22 0-7-4 4-4Z"/>'},Ih=n=>`<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">${i_[n]}</svg>`,s_={cut:["#0b205c","#168cff","#a4faff",`
  <path d="M9 53Q13 16 61 5 28 19 20 50L7 62l7-20Z" fill="currentColor"/>
  <path d="M8 55Q22 22 56 8 31 23 20 42L12 58Z" fill="white"/>
  <path d="M6 39Q17 13 47 7L22 16 9 52ZM24 50Q34 27 60 18L40 33Z" fill="currentColor"/>
  <path d="m49 15 1 8 9-2-8 5-4 13v-12l-9 3 9-7Z" fill="white"/>`],bash:["#4a140a","#ed5620","#ffd761",`
  <path d="m5 60 13-20-12 5 17-19 17 13-14 19 2-12-13 14 4-13Z" fill="currentColor"/>
  <path d="M21 16 46 7l11 12-8 23-25 6Z" fill="#95270f" stroke="white" stroke-width="3"/>
  <path d="m27 20 18-8-9 13 12-5-18 20 4-13-7 2Z" fill="#fffdd1"/>
  <path d="m12 20 3 15-10-5Zm31 27 16-6-11 13Z" fill="#fff2a8"/>`],shield:["#072052","#258ae8","#86faff",`
  <path d="M32 4 56 14 54 31Q50 46 32 59 14 46 10 31L8 14Z" fill="#0e3d8e" stroke="currentColor" stroke-width="3"/>
  <path d="M32 10 49 17 48 31Q45 41 32 51 19 41 16 31L15 17Z" fill="#288de5" stroke="white" stroke-width="2"/>
  <path d="m32 10 1 40q-20-14-17-33z" fill="currentColor"/>
  <path d="M32 11 36 24 48 27 36 31 32 48 28 31 15 27 28 24Z" fill="white"/>`],sun:["#67210e","#ff9a14","#ffe980",`
  <circle cx="32" cy="32" r="19" fill="none" stroke="#fff5af" stroke-width="2"/>
  <path d="M32 2 37 23 56 8 41 28 63 32 41 36 56 55 36 41 32 63 28 41 8 55 23 36 1 32 23 28 8 8 27 23Z" fill="currentColor"/>
  <path d="M32 8 36 26 50 32 36 36 32 55 28 36 14 32 28 26Z" fill="white"/>
  <path d="m32 23 5 9-5 9-5-9Z" fill="#ffaf38"/>`],dash:["#15224d","#5172cb","#a8eeff",`
  <path d="M2 52Q17 32 29 32L22 27 60 10Q47 35 37 38l8-14Q23 33 2 52" fill="#fff"/>
  <path d="M5 58Q31 33 41 33L37 40ZM4 34 28 16 22 25Zm19 27 33-27-12 17ZM3 43l20-13-6 8Z" fill="currentColor"/>
  <path d="m47 35 2 6 8 2-8 1-3 11-1-10-7-2 8-2Z" fill="white"/>`],heal:["#064331","#0bb379","#b6ff9b",`
  <path d="M25 10h14v15h14v14H39v15H25V39H10V25h15Z" fill="white" stroke="currentColor" stroke-width="3"/>
  <path d="m12 4 3 7 7 2-7 3-3 6-2-6-7-3 7-2Zm39 37 3 7 7 2-7 3-3 6-2-6-7-3 7-2Z" fill="currentColor"/>`],leaf:["#064536","#13ae8d","#a8ff7c",`
  <path d="M31 54Q1 51 3 26 20 27 31 54ZM33 54Q63 51 61 26 43 27 33 54Z" fill="currentColor"/>
  <path d="M32 4Q10 23 32 48 53 23 32 4" fill="white"/><path d="M32 19v23l5-15Z" fill="#1ba868"/>`],star:["#341865","#9637e4","#f2a7ff",`
  <path d="M31 2 38 23 60 31 38 38 31 61 23 38 3 31 23 23Z" fill="currentColor"/>
  <path d="m32 10 3 18 19 3-19 3-3 19-4-19-18-3 18-3Z" fill="white"/>
  <ellipse cx="32" cy="32" rx="30" ry="11" transform="rotate(-38 32 32)" fill="none" stroke="white" stroke-width="2"/>`]},r_={tank:["cut","bash","shield","sun"],healer:["star","heal","leaf","sun"],blade:["cut","bash","leaf","sun"],mage:["cut","star","shield","sun"]};function uf(n,e){let t=e===4?"dash":r_[n][e],[i,s,r,o]=s_[t];n==="blade"&&e===0&&([i,s,r]=["#430829","#ff3131","#ffbf72"]),n==="mage"&&e!==4&&([i,s,r]=["#220f52","#812be9","#ffbaff"]),n==="healer"&&e===0&&([i,s,r]=["#004942","#04b3a2","#a1ffcf"]);let a="skill-"+e;return`<svg viewBox="0 0 64 64" style="color:${r}" aria-hidden="true"><defs>
  <radialGradient id="${a}"><stop stop-color="${r}"/><stop offset=".42" stop-color="${s}"/><stop offset="1" stop-color="${i}"/></radialGradient></defs>
  <rect width="64" height="64" fill="url(#${a})"/>
  <path d="M0 22 28 29 4 0 32 24 52 0 36 29 64 24 40 35 63 55 39 41 51 64 29 42 0 61 20 37 0 39Z" fill="${r}" opacity=".45"/>
  <circle cx="32" cy="32" r="27" fill="none" stroke="${r}" opacity=".36"/>
  ${o}
  <path d="m8 13 1 3 4 1-4 1-1 4-1-4-4-1 4-1Zm47 28 1 3 4 1-4 2-1 4-1-4-4-2 4-1Z" fill="white"/>
  </svg>`}var ne=n=>document.querySelector(n),Fh=ne("#game"),Oh=ne("#arena"),Mn=ne("dialog"),o_=ne("#dialog-content"),di=ne("#tooltip"),Li=hf(),xf=Ao(),Zl=window.emberStartup,df=!0,_f=0,$l,Jl=!1;Cs&&(ne("#offline").className="mode primary",ne("#match").className="mode secondary",ne("#match small").textContent="需联机服务",ne("#choices").prepend(ne("#offline")));var Me,$e,Je,Jt,ji,Rs,on,Fo=0,Is="",Bh="",kh="",ui=!1,Yn=new Set,Ar=new Set,Ph=new Map,an={x:0,z:0,id:null},Ps=[],Tr=[],Lh=[],Ji=[],vf=["","Ⅰ","Ⅱ","Ⅲ","Ⅳ"],ff=n=>String(Math.floor(n)).padStart(2,"0"),Kl=n=>ff(n/60)+":"+ff(n%60),In=()=>$e.slot===$e.host,Ki=()=>Me.phase==="won"||Me.phase==="lost",zh=n=>'<span class="medal" style="--job:'+Cn[n].color+'">'+Ih(n)+"</span>",ht=(n,e)=>{n.textContent!==String(e)&&(n.textContent=e)};for(let n of document.querySelectorAll("[data-icon]"))n.innerHTML=No(n.dataset.icon);var pf;function Pi(n){let e=Mn.open?ne("#dialog-status"):ne("#toast");e&&(e.hidden=!1,ht(e,n),clearTimeout(pf),pf=setTimeout(()=>{e.hidden=!0},2750))}var Oo=matchMedia("(max-aspect-ratio:4/5), (max-height:550px)"),Er=new Map;function a_(n,e,t,i,s,r=!1,o=!0){if(Oo.matches&&!o)return;let[a,l]=ji.project(n,e,t),c=performance.now(),u=Oo.matches?21:27;for(let[d,m]of Er){if(c-m.time>750){Er.delete(d);continue}let g=m.y-u*(.3+(c-m.time)*.00165);Math.abs(a-m.x)<2.6*u&&Math.abs(l-g)<u&&(l=g-u*.92)}let h=document.createElement("div");h.className="float",ht(h,i),Er.set(h,{x:a,y:l,time:c}),h.style.cssText="left:"+a+"px;top:"+l+"px;--c:"+s+(r?";font-size:"+(Oo.matches?"1.3rem":"1.68rem"):""),ne("#labels").appendChild(h),h.onanimationend=()=>{Er.delete(h),h.remove()}}function Vh(){Li.setEnabled(!ui),ne("#audio").innerHTML=No(ui?"mute":"sound"),ne("#audio").title=ui?"开启声音":"静音",ne("#audio").setAttribute("aria-pressed",String(!ui))}try{ui=localStorage.getItem("ember-mute")==="1"}catch{}Vh();var Dh=[ne("#bgm-vol"),ne("#fx-vol")];function yf(n){let e=Dh.map(t=>Number(t.value));for(let t of Dh)ht(t.nextElementSibling,t.value);if(Li.levels(e[0]/100,e[1]/100),n)try{ui&&(ui=!1,Vh(),localStorage.setItem("ember-mute","0")),localStorage.setItem("ember-mix",JSON.stringify(e))}catch{}}var Mf=[70,85];try{let n=JSON.parse(localStorage.getItem("ember-mix"));Array.isArray(n)&&n.length===2&&n.every(Number.isFinite)&&(Mf=n)}catch{}Dh.forEach((n,e)=>{n.value=String(Mf[e]),n.oninput=()=>yf(!0),e===1&&(n.onchange=()=>Li.ui())});yf(!1);function Hh(n){ne("#mix").hidden=!n,ne("#mixer").setAttribute("aria-expanded",String(n))}ne("#mixer").onclick=()=>Hh(ne("#mix").hidden);document.addEventListener("pointerdown",n=>{n.target.closest("#mix,.audio-set")||Hh(!1)});document.addEventListener("pointerdown",()=>Li.unlock(),!0);document.addEventListener("click",n=>{n.target.closest("button")&&Li.ui()});ne("#audio").onclick=()=>{ui=!ui,Vh();try{localStorage.setItem("ember-mute",ui?"1":"0")}catch{}};ne("#full").hidden=!document.fullscreenEnabled;ne("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Pi("当前浏览器无法开启全屏")}};document.onfullscreenchange=()=>{ne("#full").innerHTML=No(document.fullscreenElement?"exit":"fullscreen"),ne("#full").title=document.fullscreenElement?"退出全屏":"全屏"};function ts(n,e,t){ko(),kh=t,di.hidden=!0,ne("#toast").hidden=!0,ht(ne(".dialog-head h2"),n),o_.innerHTML=e+'<p id="dialog-status" role="status" hidden></p>',Mn.open||Mn.showModal()}function fi(){Mn.close(),kh=""}ne("#close").onclick=fi;Mn.oncancel=()=>{kh=""};Mn.onclick=n=>{n.target===Mn&&fi()};function Ls(n=""){Mn.open&&fi(),clearTimeout($l),ko(),Jt?.close(),Jt=Me=$e=Je=on=void 0,Bh="",Fo=0,Fh.dataset.phase="menu";for(let e of Er.keys())e.remove();if(Er.clear(),di.hidden=ne("#toast").hidden=ne("#connecting").hidden=ne("#queue").hidden=!0,ne("#choices").hidden=!1,ht(ne("#mode-error"),n),ne("#mode-error").hidden=!n,Li.sync(xf,0),!Cs){let e=new URL(location.href);(e.searchParams.has("room")||e.searchParams.has("mode"))&&(e.searchParams.delete("room"),e.searchParams.delete("mode"),history.replaceState(null,"",e))}}function bf(n){ts(n==="match"?"在线匹配":"好友房间",`
    <p>联机需要所有玩家打开同一台主机提供的游戏地址。</p>
    <p>自己做主机时，请先<a href="https://github.com/itsumu/ember-crown/releases/latest/download/ember-crown-server.zip" target="_blank" rel="noopener noreferrer">下载联机包</a>，解压后运行「启动联机.command」或 <code>node server.mjs</code>。</p>
    <a class="dialog-btn download" href="http://localhost:4183/?mode=${n}">打开本机联机服务</a>
    <button class="dialog-btn" id="play-local">离线游玩</button>`,"service"),ne("#play-local").onclick=()=>Qi("offline")}function Qi(n,e=""){if(Cs&&n!=="offline")return bf(n);Ls(),ne("#choices").hidden=!0,ne("#connecting").hidden=!1,ht(ne("#connecting strong"),n==="offline"?"正在进入离线模式…":"正在连接联机服务…");try{Jt=lf({mode:n,room:e,onMessage:Pi,onFailure:Ls,onState(t,i){if(!Jl)try{f_(t,i)}catch(s){jl(s,"无法载入小队数据，请重新加载。")}}})}catch(t){console.error(t),Ls("无法进入游戏，请重试。")}}function Sf(){let n=Me.phase==="fight"||Me.phase==="countdown";return(n?"<p>"+($e.online||$e.connecting?"离开后将由 AI 接手你的角色。":"离开后本次战斗将结束。")+"</p>":"")+'<button class="dialog-btn" id="switch-mode">'+(n?"离开战斗并切换模式":"切换游玩方式")+"</button>"}function Gh(n=!1){let e=n&&/^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.|localhost|127\.)/.test(new URL($e.invite).hostname);if(ts("好友房间",`
    ${n?`<div class="row"><strong>当前房间</strong><span class="room-code">${$e.room}</span></div>
    <div class="field"><input id="url" aria-label="邀请链接" readonly><button class="dialog-btn" id="copy">${No("copy")}复制链接</button></div>
    <p>${e?"同一局域网的朋友可以打开链接加入。":"将链接发给朋友，打开即可加入。"}最多 4 人，空位由 AI 接手。战斗中也能加入。</p>`:'<button class="primary" id="create-room">创建房间</button>'}
    <hr><form id="join"><strong>${n?"加入其他房间":"加入房间"}</strong><div class="field"><input id="code" maxlength="6" required autocomplete="off" placeholder="输入六位房间码" aria-label="房间码"><button class="dialog-btn">加入</button></div></form>
    ${n?'<button class="dialog-btn" id="new-room">离开并创建新房间</button>'+Sf():""}`,"room"),n){ne("#switch-mode").onclick=()=>Ls(),ne("#new-room").onclick=()=>Qi("friends");let t=ne("#url");t.value=$e.invite,t.onclick=()=>t.select(),ne("#copy").onclick=async()=>{let i=!1;try{await navigator.clipboard.writeText(t.value),i=!0}catch{t.focus(),t.select();try{i=document.execCommand("copy")}catch{}}Pi(i?"邀请链接已复制":"已选中链接，请手动复制")}}else ne("#create-room").onclick=()=>Qi("friends");ne("#join").onsubmit=t=>{t.preventDefault();let i=ne("#code").value.trim().toUpperCase();if(!/^[A-Z0-9]{6}$/.test(i))return Pi("请输入六位房间码");if(i===$e?.room)return Pi("你已在这个房间");Qi("friends",i)}}function l_(){if($e.online&&!$e.match)return Gh(!0);let n=!$e.online&&!$e.connecting;ts(n?"离线游玩":$e.match?"在线匹配":"好友房间",`
    <p>${n?"三名 AI 队友与你并肩作战。":$e.connecting?"正在重新连接…":"当前小队来自同一联机服务。"}</p>
    <button class="primary" id="solo">继续游戏</button>${Sf()}`,"room"),ne("#solo").onclick=fi,ne("#switch-mode").onclick=()=>Ls()}ne("#room").onclick=ne("#invite").onclick=l_;ne("#match").onclick=()=>Qi("match");ne("#offline").onclick=()=>Qi("offline");ne("#friends").onclick=()=>Cs?bf("friends"):Gh();ne("#cancel-match").onclick=ne("#stop-connect").onclick=()=>Ls();function wf(n=$e.slot){if(Me.phase!=="lobby")return;if(Me.players[n].human&&n!==Je.id)return Pi("该职业已有玩家");ts("角色整备",`
    <form id="profile"><strong>角色名</strong><input id="nickname" maxlength="8" required autocomplete="off" aria-label="角色名">
    <strong>选择职业</strong><div class="roles">
    ${Me.players.map(i=>`<button type="button" data-slot="${i.id}" ${i.human&&i.id!==Je.id?"disabled":""}>${zh(i.role)}${Cn[i.role].name}<small>${["近战防护","远程治疗","近战输出","远程输出"][i.id]}</small></button>`).join("")}
    </div><p class="note" id="role-note"></p>
    <button class="primary">确认整备</button></form>`,"profile");let t=i=>{n=i;for(let s of document.querySelectorAll("[data-slot]"))s.classList.toggle("selected",Number(s.dataset.slot)===i);ht(ne("#role-note"),["吸引巨像的攻击。坚壁可保护全队，普通击退距离减半。","自动锁定负伤队员，适时使用群体治疗。","保持近身，穿插翻滚与连斩，汲火可恢复生命。","在远处施放星术。星幕可保护全队，普通击退距离减半。"][i])};t(n);for(let i of document.querySelectorAll("[data-slot]"))i.onclick=()=>t(Number(i.dataset.slot));ne("#nickname").value=Je.name,ne("#profile").onsubmit=i=>{i.preventDefault();let s=ne("#nickname").value.trim();if(!/^[\p{L}\p{M}\p{N} _·-]{1,8}$/u.test(s))return Pi("名称须为 1 到 8 个汉字、字母或数字");s!==Je.name&&Jt.rename(s),n!==$e.slot&&Jt.role(n),fi()}}ne("#change").onclick=ne("#edit").onclick=()=>wf();ne("#drills").onclick=()=>{if(!(!In()||Me.phase!=="lobby")){ts("机制演练",`<div class="drill-menu">${Object.entries(ai).map(([n,e],t)=>`<button data-drill="${n}"><b>0${t+1}</b><div><strong>${e.name}</strong><small>${e.limit} 秒</small><span>${e.desc}</span></div></button>`).join("")}</div>
    <p class="note">选择一项，全队直接开始演练。真人倒地即结束，可随时重来。</p>`,"drills");for(let n of document.querySelectorAll("[data-drill]"))n.onclick=()=>{Jt.start(n.dataset.drill),fi()}}};ne("#guide").onclick=()=>{ts("战斗指南",`
  <strong>在 ${Kl(br)} 内击败熔冠巨像</strong>
  <p class="line"><b>移动</b>WASD、方向键或点击地面。触屏可用左摇杆。</p>
  <p class="line"><b>攻击</b>进入射程会自动普攻。按住 1–4 或点击技能图标施放，4 为终极技能。</p>
  <p class="line"><b>翻滚</b>空格沿移动方向闪避，静止时侧滚。翻滚时短暂无敌。</p>
  <hr><p><strong>击退</strong>　地面箭头预演你的落点。青圈表示落在平台上，黄叉表示会坠落。护盾能让普通击退减半。撼岳震波会穿透护盾和翻滚，提前靠近巨像。</p>
  <p><strong>断环</strong>　站在青色环带。外环先塌陷，接着余波把人推开。不要贴边。</p>
  <p><strong>岩弹</strong>　按数字依次爆炸，先站在晚爆区，再移到爆炸过的位置。金标岩弹必须先打碎，全队躲进青色缺口。</p>
  <p><strong>岩侍</strong>　两只岩侍会追击守卫。躲开紫色冲击，击败它们后避开减速熔浆。按 Tab 或点击岩侍血条切换目标。</p>
  <p><strong>救人</strong>　有队员被封印时会自动转火晶牢。靠近并击碎晶牢，全队短暂免疫击退。</p>
  <p><strong>熔心</strong>　金色血条出现后，在倒计时结束前击碎熔心。即使在这期间也要先救人。</p>
  <p>被击落会倒地。全队共享两次自动复苏，所有真人倒地且无法复苏时挑战失败。</p>
  <button class="dialog-btn" id="understood">知道了</button>`,"guide"),ne("#understood").onclick=fi};ne("#abandon").onclick=()=>{ts("重新集结",'<p>结束本次战斗，全员返回备战场地。房间和已选职业会保留。</p><button class="dialog-btn" id="reset">返回备战</button>',"reset"),ne("#reset").onclick=()=>{Jt.reset(),fi()}};function Uh(){let n=Me.phase==="won",e=ai[Me.drill];ts(e?n?"演练通过":"演练结束":n?"讨伐成功":"讨伐失败",`
  <div class="row"><strong>${n?e?.name||"烬冠之巅":Me.reason||"队伍已倒下"}</strong><span>${Kl(Me.time)}　${e?"演练":"首领剩余 "+Math.ceil(100*Me.boss.hp/Me.boss.maxHp)+"%"}</span></div>
  ${e?`<p class="note">${e.desc}</p>`:""}
  <div class="scores"><strong>队员</strong><strong>伤害</strong><strong>治疗</strong>
  ${Me.players.map(t=>`<span>${zh(t.role)}${t.name}</span><b>${t.damage}</b><b>${t.healing}</b>`).join("")}</div>
  ${In()?'<button class="primary" id="again">再战一次</button><button class="dialog-btn" id="return">返回备战</button>':"<p>等待房主开始下一战。</p>"}`,"result"),In()&&(ne("#again").onclick=()=>Jt.start(Me.drill),ne("#return").onclick=()=>Jt.reset())}ne("#start").onclick=()=>{Ki()?Uh():In()&&Jt.start()};function c_(n){Bh=n,ne("#list").textContent="";for(let s of Ps)s.remove();Ps.length=Tr.length=0;for(let s of Me.players){let r=Cn[s.role],o=s.id===$e.slot,a=document.createElement("button");a.className="member"+(o?" self":""),a.style.setProperty("--job",r.color),a.innerHTML=zh(s.role)+'<span class="detail"><span><b></b><em>'+r.name+"</em><small>"+(o?"你":s.human?$e.host===s.id?"房主":"玩家":"AI")+"</small></span><i><u></u></i></span>",ht(a.querySelector("b"),s.name),Me.phase==="lobby"?(a.onclick=()=>wf(s.id),a.title=o?"修改名字与职业":"切换职业"):(a.style.pointerEvents="none",a.tabIndex=-1),ne("#list").append(a),Tr.push({row:a,bar:a.querySelector("u")});let l=document.createElement("div");l.className="name"+(o?" mine":""),l.style.setProperty("--job",r.color),l.innerHTML=Ih(s.role),l.append(document.createTextNode(o?"你":s.name)),ne("#labels").append(l),Ps.push(l)}let e=Me.players.filter(s=>s.human).length;ht(ne("#team-count"),e+" / 4"),ne("#room").classList.toggle("offline",!$e.online),ht(ne("#room span"),$e.online&&!$e.match?"房间":""),ht(ne("#room strong"),$e.connecting?"重连中":$e.match?"在线匹配":$e.online?$e.room:"离线游玩"),ne("#room b").hidden=!$e.online||!!$e.match,ne("#room").setAttribute("aria-label",ne("#room strong").textContent+"，切换游玩方式");let t=Me.phase==="lobby",i=t&&$e.match;ne("#queue").hidden=!i,ne("#actions").classList.toggle("waiting",!!i),ne("#drills").hidden=!t||!In()||i,ne("#training").hidden=!Me.drill,ne("#revives").hidden=!!Me.drill,ht(ne("#training"),Me.drill?"演练 · "+ai[Me.drill].name:""),ne("#edit").hidden=ne("#change").hidden=!t,ne("#invite").hidden=!$e.online||!t||i,ne("#actions").hidden=!t&&!Ki(),ne("#combat").hidden=t||Ki(),ne("#abandon").hidden=!In(),ne("#start").hidden=i&&(!In()||e>1),ne("#start").disabled=!Ki()&&(!In()||$e.connecting),ht(ne("#start span"),Ki()?"战斗结算":i?"AI 补齐开战":In()?"开始讨伐":"等待房主")}function Nh(n){let e=Eo[Is][n];di.innerHTML="<em>"+e.cd+" 秒</em><strong>"+e.name+"</strong><br>"+e.desc,di.hidden=!1}function h_(){Is=Je.role,Lh.length=0,ne("#skills").textContent="";for(let[n,e]of Eo[Is].entries()){let t=document.createElement("button");t.className="skill",t.innerHTML="<kbd>"+["1","2","3","4","Space"][n]+'</kbd><span class="tile">'+uf(Is,n)+"<i></i></span><span>"+e.name+"</span>",t.onpointerenter=i=>{i.pointerType==="mouse"&&Nh(n)},t.onpointerleave=()=>{di.hidden=!0},t.onpointerdown=i=>{if(i.preventDefault(),Me.phase==="lobby")return Nh(n);t.setPointerCapture(i.pointerId),Ph.set(i.pointerId,n),Tf(n)},t.onlostpointercapture=t.onpointerup=t.onpointercancel=i=>{Ph.delete(i.pointerId),Ar.delete(n),Di(),i.pointerType!=="mouse"&&Me.phase==="lobby"&&setTimeout(()=>{di.hidden=!0},2e3)},ne("#skills").append(t),Lh.push({b:t,cd:t.querySelector("i"),s:e})}}function u_(n){let e=[...Me.adds,...Me.bombs.filter(t=>t.weak)];for(;Ji.length>e.length;)Ji.pop().button.remove();for(let[t,i]of e.entries()){if(!Ji[t]){let o=document.createElement("button");o.className="foe",o.innerHTML="<span></span><i><u></u></i>",ne("#foes").append(o),Ji[t]={button:o,bar:o.querySelector("u"),title:o.querySelector("span")},o.onclick=()=>{Ji[t]?.target?.sign&&Jt.focus(Ji[t].target.id)}}let s=Ji[t];s.target=i,s.button.classList.toggle("aim",n.at===i),s.button.classList.toggle("fuse",!!i.weak),s.button.hidden=i.weak&&!i.landed;let r=i.weak?"击破岩弹":i.sign<0?"赤岩侍":"紫岩侍";ht(s.title,r+(i.cast?"　"+i.cast.remaining.toFixed(1)+"s":"")),s.bar.style.transform="scaleX("+i.hp/i.maxHp+")"}}function d_(){let n=JSON.stringify([$e.slot,$e.host,$e.room,$e.online,$e.connecting,$e.match,Me.phase,Me.players.map(d=>[d.human,d.name])]);if(Bh!==n&&c_(n),!ne("#queue").hidden){let d=Me.players.filter(m=>m.human).length;ht(ne("#queue-state"),($e.connecting?"重连中":$e.matchRemaining==null?"匹配中":"已匹配")+" · "+d+" / 4"),ht(ne("#queue-detail"),$e.connecting?"等待恢复连接":$e.matchRemaining==null?"等待其他玩家加入":$e.matchRemaining+" 秒后 AI 补齐开战")}Is!==Je.role&&h_();let{boss:e,prison:t}=Me,i=e.core?.hp>0?e.core:null,s=Me.phase==="fight",r=i?i.hp/i.maxHp:e.hp/e.maxHp;if(ne("#boss").classList.toggle("exposed",!!i),ne("#boss").classList.toggle("sealed",s&&!i&&!!e.immune),ht(ne("#boss-name"),i?"熔心":s?"赫铎":"熔冠巨像"),ht(ne("#stage"),i?"限时 "+i.remaining.toFixed(1)+"s":s?vf[e.stage]+" "+yh[e.stage]:"赫铎"),ne("#boss-hp").style.transform="scaleX("+r+")",ht(ne("#percent"),i?i.hp+" / "+i.maxHp:Math.ceil(r*100)+"%"),ne("#cast").hidden=!e.cast,e.cast){let d=e.cast,m=d.hits>1&&Me.zones[0]||d,g=d.hits>1?"　"+(d.resolved+1)+" / "+d.hits:"";ht(ne("#cast strong"),d.name+g),ht(ne("#cast span"),m.remaining.toFixed(1)+"s"),ht(ne("#cast p"),d.key==="chain"&&d.target===Je.id?"你被点名，靠近队友":d.hint),ne("#cast i").style.transform="scaleX("+(1-m.remaining/m.duration)+")"}ne("#rescue").hidden=!t,t&&(ht(ne("#rescue small"),(Je.trapped?"等待救援":"击碎晶牢")+"  "+t.remaining.toFixed(1)+"s"),ne("#rescue b").style.transform="scaleX("+t.hp/t.maxHp+")");for(let[d,m]of Me.players.entries())Tr[d].row.classList.toggle("down",!m.hp),Tr[d].row.classList.toggle("bound",m.trapped),Tr[d].bar.classList.toggle("protected",m.shield>0||m.anchor>0),Tr[d].bar.style.transform="scaleX("+m.hp/m.maxHp+")",Ps[d].hidden=!m.hp||m.trapped;let o=Ci(Me,Je),a=o.at;u_(o);let l=Me.bombs[0];ne("#salvo").hidden=!l||!!l.siege,l&&ht(ne("#salvo"),"岩弹 "+l.wave+" / "+Me.bombs[Me.bombs.length-1].wave+"　"+l.remaining.toFixed(1)+"s");let c=Math.hypot(Je.x-a.x,Je.z-a.z)>Cn[Is].range,u=!!o.locked;for(let[d,{b:m,s:g,cd:x}]of Lh.entries()){let p=Je.cd[d];m.classList.toggle("out",!!(g.damage&&(u||c&&d!==3))||!Je.hp||Je.trapped||Je.knock>0),m.classList.toggle("pressed",Ar.has(d)),ht(x,p?p<1?p.toFixed(1):Math.ceil(p):""),x.style.background=p?"conic-gradient(#050812bd "+Math.ceil(360*p/g.cd)+"deg,#08071542 0)":""}ne(".life i").style.transform="scaleX("+Je.hp/Je.maxHp+")",ht(ne(".vitals b"),Je.hp+" / "+Je.maxHp);let h="";Je.hp&&s&&(Je.trapped?h="封印中":Je.knock?h="击飞":Je.slow?h="熔浆 · 减速":Me.gap?h=Math.hypot(Je.x-Me.gap.x,Je.z-Me.gap.z)<Me.gap.r?"安全":"进入缺口":o.to==="bomb"?h=o.locked?"岩弹落地中":c?"靠近金标岩弹":"集火岩弹":o.to==="add"?h=o.locked?"岩侍苏醒中":c?"靠近岩侍":"集火岩侍":t?h=c?"靠近晶牢":"集火晶牢":u&&!Me.drill?h="巨像无敌":Je.anchor?h="免疫击退 "+Je.anchor.toFixed(1)+"s":c&&!u?h="超出射程":Je.shield&&(h="护盾 "+Je.shield.toFixed(1)+"s")),ht(ne("#buff"),h),ht(ne("#timer"),Kl(Math.max(0,Math.ceil((ai[Me.drill]?.limit||br)-Me.time)))),ht(ne("#charges"),"◆".repeat(Me.revives)+"◇".repeat(2-Me.revives)),ne("#count").hidden=Me.phase!=="countdown",ht(ne("#count"),Math.ceil(Me.countdown)),ne("#dead").hidden=Je.hp>0||Ki(),Je.hp||ht(ne("#dead"),(Je.fell?"坠落":"倒地")+" · "+(Je.revive?Math.ceil(Je.revive)+" 秒后复苏":"观战中"))}function f_(n,e){let t=Me?.phase,i=$e&&In();if(Me=n,$e=e,Je=Me.players[e.slot],Li.sync(Me,$e.slot),Me.phase!==t){if(Fh.dataset.phase=Me.phase,ne("#connecting").hidden=!0,Me.phase==="lobby"&&e.match&&(_f=performance.now()),clearTimeout($l),Me.phase!=="fight"&&ko(),Mn.open&&fi(),di.hidden=!0,Ki()){let s=Me.phase,r=Me.drill?600:s==="won"?1470:990;$l=setTimeout(()=>{Me?.phase===s&&!Mn.open&&Uh()},r)}}else Ki()&&i!==In()&&Uh();Fo>Me.serial&&(Fo=0);for(let s of Me.events)s.id<=Fo||(Li.event(s,e.slot),Rs.event(s,e.slot),s.type==="stage"&&Pi(vf[s.stage]+"　"+yh[s.stage]),["down","chain","knock"].includes(s.type)&&s.target===e.slot&&(on=null));on&&Math.hypot(on.x,on.z)>=Me.radius&&(on=null),Fo=Me.serial,d_()}var Bo=["Digit1","Digit2","Digit3","Digit4","Space"],mf=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight"];function Di(){if(!Jt||Me?.phase!=="fight")return;let n=an.x+Number(Yn.has("KeyD")||Yn.has("ArrowRight"))-Number(Yn.has("KeyA")||Yn.has("ArrowLeft")),e=an.z+Number(Yn.has("KeyS")||Yn.has("ArrowDown"))-Number(Yn.has("KeyW")||Yn.has("ArrowUp"));if((n||e)&&(on=null),on){n=on.x-Je.x,e=on.z-Je.z;let t=Math.hypot(n,e);if(t<.24)n=e=0,on=null;else{n/=t,e/=t;let i=Me.boss.x-Je.x,s=Me.boss.z-Je.z,r=Math.hypot(i,s),o=n*i+e*s,a=n*s-e*i;if(Me.boss.cast?.key!=="leap"&&o>0&&o<t&&Math.abs(a)<2.5){let l=Math.asin(Math.min(1,2.56/r))*(a<0?-1:1);n=(i*Math.cos(l)+s*Math.sin(l))/r,e=(s*Math.cos(l)-i*Math.sin(l))/r}}}Jt.input({x:n,z:e,keys:[...Ar]})}function Tf(n){if(Me.phase!=="fight")return;di.hidden=!0;let e=Eo[Is][n];!Je.cd[n]&&e.heal&&!e.damage&&Me.players.every(t=>!t.hp||t.hp===t.maxHp)&&Pi("队友生命值已满"),Ar.add(n),Di()}function ko(){Yn.clear(),Ar.clear(),Ph.clear(),on=null,an.x=an.z=0,an.id=null,ne("#joystick div").style.transform="",Di()}window.addEventListener("blur",ko);document.addEventListener("visibilitychange",()=>{document.hidden&&ko()});document.onkeydown=n=>{if(Li.unlock(),n.code==="Escape"){if(!ne("#mix").hidden){Hh(!1);return}if(!Mn.open&&(!ne("#connecting").hidden||!ne("#queue").hidden)){Ls();return}}if(!(!Me||Mn.open||n.altKey||n.ctrlKey||n.metaKey||!ne("#mix").hidden&&n.target.matches?.("input"))){if(n.code==="Tab"&&Me.phase==="fight"&&Me.adds.length>1){n.preventDefault(),n.repeat||Jt.focus(Me.adds.find(e=>e!==Ci(Me,Je).at).id);return}if(n.code==="Enter"&&Me.phase==="lobby"&&!$e.match&&In()&&document.activeElement.tagName!=="BUTTON"){n.preventDefault(),Jt.start();return}!mf.includes(n.code)&&!Bo.includes(n.code)||(n.preventDefault(),!n.repeat&&(mf.includes(n.code)?(Yn.add(n.code),Di()):Me.phase==="lobby"?Nh(Bo.indexOf(n.code)):Tf(Bo.indexOf(n.code))))}};document.onkeyup=n=>{Yn.delete(n.code),Bo.includes(n.code)&&(Ar.delete(Bo.indexOf(n.code)),di.hidden=!0),Di()};Oh.onpointerdown=n=>{if(di.hidden=!0,Me?.phase!=="fight"||!Je.hp||Je.trapped||n.button!==0)return;let e=ji.ground(n.clientX,n.clientY),t=Math.hypot(e.x,e.z);if(t>Me.radius+.8)return;if(t>Me.radius-.35&&e.multiplyScalar((Me.radius-.35)/t),Math.hypot(e.x-Me.boss.x,e.z-Me.boss.z)<2.6&&Me.boss.cast?.key!=="leap"){let s=Math.atan2(Je.x-Me.boss.x,Je.z-Me.boss.z);e.x=Me.boss.x+3.35*Math.sin(s),e.z=Me.boss.z+3.35*Math.cos(s)}on=e,Di()};var es=ne("#joystick");es.onpointerdown=n=>{es.setPointerCapture(n.pointerId),an.id=n.pointerId,es.onpointermove(n)};es.onpointermove=n=>{if(an.id!==n.pointerId)return;let e=es.getBoundingClientRect(),t=e.width*.32,i=n.clientX-e.left-e.width*.5,s=n.clientY-e.top-e.height*.5,r=Math.max(t,Math.hypot(i,s));an.x=i/r,an.z=s/r,ne("#joystick div").style.transform="translate("+an.x*t+"px,"+an.z*t+"px)",Di()};es.onpointerup=es.onpointercancel=es.onlostpointercapture=n=>{an.id===n.pointerId&&(an.id=null,an.x=an.z=0,ne("#joystick div").style.transform="",Di())};var gf=0;function Ef(n){if(!Jl){try{p_(n)}catch(e){jl(e,"战场渲染失败，请尝试低画质启动。");return}requestAnimationFrame(Ef)}}function p_(n){let e=Math.max(.001,Math.min(.085,(n-gf)/1e3));if(gf=n,Me){ne("#queue").hidden||ht(ne("#queue-clock"),Kl(Math.max(0,(n-_f)/1e3))),Je.hp||(on=null),Di();let{red:t,projected:i}=Rs.frame(n*.001,e,Me,$e.slot,on);if(ne("#hurt").style.opacity=t,ne("#cast p").classList.toggle("fall-risk",!!i?.fall),Me.prison){let[r,o]=ji.project(Me.prison.x,3.35,Me.prison.z);ne("#rescue").style.transform="translate("+Math.round(r)+"px,"+Math.round(o)+"px) translate(-50%,-100%)"}let s=[];for(let{target:r,button:o}of Ji){if(o.hidden)continue;let[a,l]=ji.project(r.x,r.weak?2.4:2.9,r.z);o.style.transform="translate("+Math.round(a)+"px,"+Math.round(l)+"px) translate(-50%,-100%)",s.push({x:a,y:l-12,w:Oo.matches?30:47})}for(let r=0;r<Rs.heroes.length;r++){let o=($e.slot+r)%Rs.heroes.length,a=Rs.heroes[o];if(Ps[o].hidden)continue;let l=a.root.position,[c,u]=ji.project(l.x,2.38,l.z),h=u,d=Oo.matches?19:25,m=s.some(x=>Math.abs(c-x.x)<d+x.w&&Math.abs(h-x.y)<28);Ps[o].classList.toggle("compact",m&&r>0);let g=m&&r>0;for(let x of s)Math.abs(x.x-c)<x.w+(g?6:12)&&Math.abs(x.y-h)<18&&(h=x.y-19);Ps[o].style.transform="translate("+Math.round(c)+"px,"+Math.round(h)+"px) translate(-50%,-100%)",s.push({x:c,y:h,w:g?6:d})}}else Rs.frame(n*.001,e,xf,0,null);if(df){if(df=!1,Zl.done(),Me)return;if(ne("#choices").hidden=!1,!Cs){let t=new URLSearchParams(location.search),i=t.get("room"),s=t.get("mode");i?Qi("friends",i):s==="match"?Qi("match"):s==="friends"&&Gh()}}}function jl(n,e){Jl||(Jl=!0,console.error(n),clearTimeout($l),Jt?.close(),Mn.open&&fi(),Fh.dataset.phase="menu",ne("#choices").hidden=ne("#connecting").hidden=ne("#mode-error").hidden=ne("#queue").hidden=!0,Zl.fail(e))}Oh.addEventListener("webglcontextlost",()=>jl(new Error("WebGL context lost"),"图形连接已中断，请重新加载或尝试低画质启动。"));try{Zl.watch("3D 战场"),ji=Gd(Oh),Rs=of(ji,a_),window.addEventListener("resize",ji.resize),Zl.watch("首帧画面"),requestAnimationFrame(Ef)}catch(n){jl(n,/WebGL/i.test(n.message)?"无法启动 WebGL 2，请开启浏览器硬件加速并重试。":"3D 战场初始化失败，请尝试低画质启动。")}})();
