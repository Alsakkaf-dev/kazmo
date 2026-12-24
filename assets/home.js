(()=>{var kf=0,yu=1,Vf=2;var uo=1,Gf=2,Hs=3,Ws=0,Hn=1,xi=2,pr=0,ra=1,Mu=2,Su=3,bu=4,Hf=5;var mr=100,Wf=101,Xf=102,qf=103,Yf=104,Zf=200,$f=201,Jf=202,Kf=203,Tu=204,wu=205,Qf=206,jf=207,tp=208,ep=209,np=210,ip=211,sp=212,rp=213,ap=214,vl=0,xl=1,yl=2,Yr=3,Ml=4,Sl=5,bl=6,Tl=7,Au=0,op=1,lp=2,yi=0,Eu=1,Ru=2,Cu=3,Pu=4,Iu=5,Lu=6,Du=7;var Nu=300,Ms=301,Xs=302,fo=303,po=304,wl=1e3,Xi=1001,Al=1002,pn=1003,sc=1004;var Uu=1005;var Gn=1006,cp=1007;var gr=1008;var ti=1009,Fu=1010,Ou=1011,aa=1012,rc=1013,Oi=1014,Mi=1015,Bi=1016,ac=1017,oc=1018,_r=1020,Bu=35902,zu=35899,ku=1021,Vu=1022,zi=1023,Yi=1026,Ki=1027,Gu=1028,lc=1029,qs=1030,cc=1031;var hc=1033,mo=33776,go=33777,_o=33778,vo=33779,uc=35840,dc=35841,fc=35842,pc=35843,mc=36196,gc=37492,_c=37496,vc=37488,xc=37489,xo=37490,yc=37491,Mc=37808,Sc=37809,bc=37810,Tc=37811,wc=37812,Ac=37813,Ec=37814,Rc=37815,Cc=37816,Pc=37817,Ic=37818,Lc=37819,Dc=37820,Nc=37821,Uc=36492,Fc=36494,Oc=36495,Bc=36283,zc=36284,yo=36285,kc=36286;var za=2300,El=2301,gl=2302,cu=2303,hu=2400,uu=2401,du=2402;var hp=3200;var Vc=0,up=1,Ss="",li="srgb",ka="srgb-linear",Va="linear",Ze="srgb";var _l=7680;var dp=519,fp=512,pp=513,mp=514,Hu=515,gp=516,_p=517,Wu=518,Xu=519,vp=35044;var qu="300 es",_i=2e3,Zr=2001;function Hg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Wg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wg.Float16Array=Float16Array);function Xg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ga(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xp(){let n=Ga("canvas");return n.style.display="block",n}var lf={},$r=null;function Yu(...n){let t="THREE."+n.shift();$r?$r("log",t,...n):console.log(t,...n)}function yp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _e(...n){n=yp(n);let t="THREE."+n.shift();if($r)$r("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function me(...n){n=yp(n);let t="THREE."+n.shift();if($r)$r("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function vi(...n){let t=n.join(" ");t in lf||(lf[t]=!0,_e(...n))}function Mp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Sp={[vl]:vl,[yl]:bl,[Ml]:Ml,[Yr]:Sl,[xl]:xl,[bl]:yl,[Tl]:Tl,[Sl]:Yr},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fh=Math.PI/180,Rl=180/Math.PI;function oa(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[e&63|128]+Fn[e>>8&255]+"-"+Fn[e>>16&255]+Fn[e>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function Fe(n,t,e){return Math.max(t,Math.min(e,n))}function qg(n,t){return(n%t+t)%t}function Oh(n,t,e){return(1-e)*n+e*t}function Gc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Zu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Zg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Zu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$i=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let h=i[s+0],u=i[s+1],f=i[s+2],g=i[s+3],m=r[a+0],x=r[a+1],b=r[a+2],R=r[a+3];if(g!==R||h!==m||u!==x||f!==b){let y=h*m+u*x+f*b+g*R;y<0&&(m=-m,x=-x,b=-b,R=-R,y=-y);let S=1-l;if(y<.9995){let N=Math.acos(y),U=Math.sin(N);S=Math.sin(S*N)/U,l=Math.sin(l*N)/U,h=h*S+m*l,u=u*S+x*l,f=f*S+b*l,g=g*S+R*l}else{h=h*S+m*l,u=u*S+x*l,f=f*S+b*l,g=g*S+R*l;let N=1/Math.sqrt(h*h+u*u+f*f+g*g);h*=N,u*=N,f*=N,g*=N}}t[e]=h,t[e+1]=u,t[e+2]=f,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],h=i[s+1],u=i[s+2],f=i[s+3],g=r[a],m=r[a+1],x=r[a+2],b=r[a+3];return t[e]=l*b+f*g+h*x-u*m,t[e+1]=h*b+f*m+u*g-l*x,t[e+2]=u*b+f*x+l*m-h*g,t[e+3]=f*b-l*g-h*m-u*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(i/2),f=l(s/2),g=l(r/2),m=h(i/2),x=h(s/2),b=h(r/2);switch(a){case"XYZ":this._x=m*f*g+u*x*b,this._y=u*x*g-m*f*b,this._z=u*f*b+m*x*g,this._w=u*f*g-m*x*b;break;case"YXZ":this._x=m*f*g+u*x*b,this._y=u*x*g-m*f*b,this._z=u*f*b-m*x*g,this._w=u*f*g+m*x*b;break;case"ZXY":this._x=m*f*g-u*x*b,this._y=u*x*g+m*f*b,this._z=u*f*b+m*x*g,this._w=u*f*g-m*x*b;break;case"ZYX":this._x=m*f*g-u*x*b,this._y=u*x*g+m*f*b,this._z=u*f*b-m*x*g,this._w=u*f*g+m*x*b;break;case"YZX":this._x=m*f*g+u*x*b,this._y=u*x*g+m*f*b,this._z=u*f*b-m*x*g,this._w=u*f*g-m*x*b;break;case"XZY":this._x=m*f*g-u*x*b,this._y=u*x*g-m*f*b,this._z=u*f*b+m*x*g,this._w=u*f*g+m*x*b;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],h=e[9],u=e[2],f=e[6],g=e[10],m=i+l+g;if(m>0){let x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(f-h)*x,this._y=(r-u)*x,this._z=(a-s)*x}else if(i>l&&i>g){let x=2*Math.sqrt(1+i-l-g);this._w=(f-h)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+u)/x}else if(l>g){let x=2*Math.sqrt(1+l-i-g);this._w=(r-u)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(h+f)/x}else{let x=2*Math.sqrt(1+g-i-l);this._w=(a-s)/x,this._x=(r+u)/x,this._y=(h+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,h=e._y,u=e._z,f=e._w;return this._x=i*f+a*l+s*u-r*h,this._y=s*f+a*h+r*l-i*u,this._z=r*f+a*u+i*h-s*l,this._w=a*f-i*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let h=1-e;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);h=Math.sin(h*u)/f,e=Math.sin(e*u)/f,this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*i),f=2*(l*e-r*s),g=2*(r*i-a*e);return this.x=e+h*u+a*g-l*f,this.y=i+h*f+l*u-r*g,this.z=s+h*g+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,h=e.z;return this.x=s*h-r*l,this.y=r*a-i*h,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bh.copy(this).projectOnVector(t),this.sub(Bh)}reflect(t){return this.sub(Bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bh=new $,cf=new $i,be=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,h,u)}set(t,e,i,s,r,a,l,h,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=h,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],h=i[6],u=i[1],f=i[4],g=i[7],m=i[2],x=i[5],b=i[8],R=s[0],y=s[3],S=s[6],N=s[1],U=s[4],P=s[7],O=s[2],D=s[5],M=s[8];return r[0]=a*R+l*N+h*O,r[3]=a*y+l*U+h*D,r[6]=a*S+l*P+h*M,r[1]=u*R+f*N+g*O,r[4]=u*y+f*U+g*D,r[7]=u*S+f*P+g*M,r[2]=m*R+x*N+b*O,r[5]=m*y+x*U+b*D,r[8]=m*S+x*P+b*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8];return e*a*f-e*l*u-i*r*f+i*l*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],g=f*a-l*u,m=l*h-f*r,x=u*r-a*h,b=e*g+i*m+s*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/b;return t[0]=g*R,t[1]=(s*u-f*i)*R,t[2]=(l*i-s*a)*R,t[3]=m*R,t[4]=(f*e-s*h)*R,t[5]=(s*r-l*e)*R,t[6]=x*R,t[7]=(i*h-u*e)*R,t[8]=(a*e-i*r)*R,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(i*h,i*u,-i*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zh.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zh.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zh=new be,hf=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $g(){let n={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ze&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ze&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ka]:{primaries:t,whitePoint:i,transfer:Va,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:i,transfer:Ze,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),n}var ze=$g();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Dr,Cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Dr===void 0&&(Dr=Ga("canvas")),Dr.width=t.width,Dr.height=t.height;let s=Dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Dr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ga("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gs(e[i]/255)*255):e[i]=gs(e[i]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jg=0,Jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=oa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(kh(s[a].image)):r.push(kh(s[a]))}else r=kh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function kh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var Kg=0,Vh=new $,Qn=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Xi,s=Xi,r=Gn,a=gr,l=zi,h=ti,u=n.DEFAULT_ANISOTROPY,f=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=oa(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wl:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wl:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=Nu;Qn.DEFAULT_ANISOTROPY=1;var tn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Fe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,u=h[0],f=h[4],g=h[8],m=h[1],x=h[5],b=h[9],R=h[2],y=h[6],S=h[10];if(Math.abs(f-m)<.01&&Math.abs(g-R)<.01&&Math.abs(b-y)<.01){if(Math.abs(f+m)<.1&&Math.abs(g+R)<.1&&Math.abs(b+y)<.1&&Math.abs(u+x+S-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let U=(u+1)/2,P=(x+1)/2,O=(S+1)/2,D=(f+m)/4,M=(g+R)/4,I=(b+y)/4;return U>P&&U>O?U<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(U),s=D/i,r=M/i):P>O?P<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),i=D/s,r=I/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=M/r,s=I/r),this.set(i,s,r,e),this}let N=Math.sqrt((y-b)*(y-b)+(g-R)*(g-R)+(m-f)*(m-f));return Math.abs(N)<.001&&(N=1),this.x=(y-b)/N,this.y=(g-R)/N,this.z=(m-f)/N,this.w=Math.acos((u+x+S-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this.w=Fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this.w=Fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pl=class extends Zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],h=l.images?l.images[0]:l.image;h.width=t,h.height=e,h.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Pl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ha=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var on=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,l,h,u,f,g,m,x,b,R,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,h,u,f,g,m,x,b,R,y)}set(t,e,i,s,r,a,l,h,u,f,g,m,x,b,R,y){let S=this.elements;return S[0]=t,S[4]=e,S[8]=i,S[12]=s,S[1]=r,S[5]=a,S[9]=l,S[13]=h,S[2]=u,S[6]=f,S[10]=g,S[14]=m,S[3]=x,S[7]=b,S[11]=R,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),a=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let m=a*f,x=a*g,b=l*f,R=l*g;e[0]=h*f,e[4]=-h*g,e[8]=u,e[1]=x+b*u,e[5]=m-R*u,e[9]=-l*h,e[2]=R-m*u,e[6]=b+x*u,e[10]=a*h}else if(t.order==="YXZ"){let m=h*f,x=h*g,b=u*f,R=u*g;e[0]=m+R*l,e[4]=b*l-x,e[8]=a*u,e[1]=a*g,e[5]=a*f,e[9]=-l,e[2]=x*l-b,e[6]=R+m*l,e[10]=a*h}else if(t.order==="ZXY"){let m=h*f,x=h*g,b=u*f,R=u*g;e[0]=m-R*l,e[4]=-a*g,e[8]=b+x*l,e[1]=x+b*l,e[5]=a*f,e[9]=R-m*l,e[2]=-a*u,e[6]=l,e[10]=a*h}else if(t.order==="ZYX"){let m=a*f,x=a*g,b=l*f,R=l*g;e[0]=h*f,e[4]=b*u-x,e[8]=m*u+R,e[1]=h*g,e[5]=R*u+m,e[9]=x*u-b,e[2]=-u,e[6]=l*h,e[10]=a*h}else if(t.order==="YZX"){let m=a*h,x=a*u,b=l*h,R=l*u;e[0]=h*f,e[4]=R-m*g,e[8]=b*g+x,e[1]=g,e[5]=a*f,e[9]=-l*f,e[2]=-u*f,e[6]=x*g+b,e[10]=m-R*g}else if(t.order==="XZY"){let m=a*h,x=a*u,b=l*h,R=l*u;e[0]=h*f,e[4]=-g,e[8]=u*f,e[1]=m*g+R,e[5]=a*f,e[9]=x*g-b,e[2]=b*g-x,e[6]=l*f,e[10]=R*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qg,t,jg)}lookAt(t,e,i){let s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Ds.crossVectors(i,ai),Ds.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Ds.crossVectors(i,ai)),Ds.normalize(),Ho.crossVectors(ai,Ds),s[0]=Ds.x,s[4]=Ho.x,s[8]=ai.x,s[1]=Ds.y,s[5]=Ho.y,s[9]=ai.y,s[2]=Ds.z,s[6]=Ho.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],h=i[8],u=i[12],f=i[1],g=i[5],m=i[9],x=i[13],b=i[2],R=i[6],y=i[10],S=i[14],N=i[3],U=i[7],P=i[11],O=i[15],D=s[0],M=s[4],I=s[8],Z=s[12],z=s[1],q=s[5],nt=s[9],W=s[13],tt=s[2],k=s[6],K=s[10],H=s[14],st=s[3],Y=s[7],at=s[11],gt=s[15];return r[0]=a*D+l*z+h*tt+u*st,r[4]=a*M+l*q+h*k+u*Y,r[8]=a*I+l*nt+h*K+u*at,r[12]=a*Z+l*W+h*H+u*gt,r[1]=f*D+g*z+m*tt+x*st,r[5]=f*M+g*q+m*k+x*Y,r[9]=f*I+g*nt+m*K+x*at,r[13]=f*Z+g*W+m*H+x*gt,r[2]=b*D+R*z+y*tt+S*st,r[6]=b*M+R*q+y*k+S*Y,r[10]=b*I+R*nt+y*K+S*at,r[14]=b*Z+R*W+y*H+S*gt,r[3]=N*D+U*z+P*tt+O*st,r[7]=N*M+U*q+P*k+O*Y,r[11]=N*I+U*nt+P*K+O*at,r[15]=N*Z+U*W+P*H+O*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],f=t[2],g=t[6],m=t[10],x=t[14],b=t[3],R=t[7],y=t[11],S=t[15],N=h*x-u*m,U=l*x-u*g,P=l*m-h*g,O=a*x-u*f,D=a*m-h*f,M=a*g-l*f;return e*(R*N-y*U+S*P)-i*(b*N-y*O+S*D)+s*(b*U-R*O+S*M)-r*(b*P-R*D+y*M)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],f=t[10];return e*(a*f-l*u)-i*(r*f-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],f=t[8],g=t[9],m=t[10],x=t[11],b=t[12],R=t[13],y=t[14],S=t[15],N=e*l-i*a,U=e*h-s*a,P=e*u-r*a,O=i*h-s*l,D=i*u-r*l,M=s*u-r*h,I=f*R-g*b,Z=f*y-m*b,z=f*S-x*b,q=g*y-m*R,nt=g*S-x*R,W=m*S-x*y,tt=N*W-U*nt+P*q+O*z-D*Z+M*I;if(tt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/tt;return t[0]=(l*W-h*nt+u*q)*k,t[1]=(s*nt-i*W-r*q)*k,t[2]=(R*M-y*D+S*O)*k,t[3]=(m*D-g*M-x*O)*k,t[4]=(h*z-a*W-u*Z)*k,t[5]=(e*W-s*z+r*Z)*k,t[6]=(y*P-b*M-S*U)*k,t[7]=(f*M-m*P+x*U)*k,t[8]=(a*nt-l*z+u*I)*k,t[9]=(i*z-e*nt-r*I)*k,t[10]=(b*D-R*P+S*N)*k,t[11]=(g*P-f*D-x*N)*k,t[12]=(l*Z-a*q-h*I)*k,t[13]=(e*q-i*Z+s*I)*k,t[14]=(R*U-b*O-y*N)*k,t[15]=(f*O-g*U+m*N)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,h=t.z,u=r*a,f=r*l;return this.set(u*a+i,u*l-s*h,u*h+s*l,0,u*l+s*h,f*l+i,f*h-s*a,0,u*h-s*l,f*h+s*a,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,h=e._w,u=r+r,f=a+a,g=l+l,m=r*u,x=r*f,b=r*g,R=a*f,y=a*g,S=l*g,N=h*u,U=h*f,P=h*g,O=i.x,D=i.y,M=i.z;return s[0]=(1-(R+S))*O,s[1]=(x+P)*O,s[2]=(b-U)*O,s[3]=0,s[4]=(x-P)*D,s[5]=(1-(m+S))*D,s[6]=(y+N)*D,s[7]=0,s[8]=(b+U)*M,s[9]=(y-N)*M,s[10]=(1-(m+R))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Nr.set(s[0],s[1],s[2]).length(),l=Nr.set(s[4],s[5],s[6]).length(),h=Nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Li.copy(this);let u=1/a,f=1/l,g=1/h;return Li.elements[0]*=u,Li.elements[1]*=u,Li.elements[2]*=u,Li.elements[4]*=f,Li.elements[5]*=f,Li.elements[6]*=f,Li.elements[8]*=g,Li.elements[9]*=g,Li.elements[10]*=g,e.setFromRotationMatrix(Li),i.x=a,i.y=l,i.z=h,this}makePerspective(t,e,i,s,r,a,l=_i,h=!1){let u=this.elements,f=2*r/(e-t),g=2*r/(i-s),m=(e+t)/(e-t),x=(i+s)/(i-s),b,R;if(h)b=r/(a-r),R=a*r/(a-r);else if(l===_i)b=-(a+r)/(a-r),R=-2*a*r/(a-r);else if(l===Zr)b=-a/(a-r),R=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=g,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=b,u[14]=R,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=_i,h=!1){let u=this.elements,f=2/(e-t),g=2/(i-s),m=-(e+t)/(e-t),x=-(i+s)/(i-s),b,R;if(h)b=1/(a-r),R=a/(a-r);else if(l===_i)b=-2/(a-r),R=-(a+r)/(a-r);else if(l===Zr)b=-1/(a-r),R=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=g,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=b,u[14]=R,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Nr=new $,Li=new on,Qg=new $(0,0,0),jg=new $(1,1,1),Ds=new $,Ho=new $,ai=new $,df=new on,ff=new $i,_s=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],f=s[9],g=s[2],m=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Fe(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,x),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(df,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t0=0,pf=new $,Ur=new $i,hs=new on,Wo=new $,La=new $,e0=new $,n0=new $i,mf=new $(1,0,0),gf=new $(0,1,0),_f=new $(0,0,1),vf={type:"added"},i0={type:"removed"},Fr={type:"childadded",child:null},Gh={type:"childremoved",child:null},Hh=!0,Wh=!0,hi=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new _s,i=new $i,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new on},normalMatrix:{value:new be}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=Hh,this.matrixWorldAutoUpdate=Wh,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(mf,t)}rotateY(t){return this.rotateOnAxis(gf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mf,t)}translateY(t){return this.translateOnAxis(gf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Wo.copy(t):Wo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(La,Wo,this.up):hs.lookAt(Wo,La,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(hs),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vf),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(i0),Gh.child=t,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vf),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,n0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let g=h[u];r(t.shapes,g)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(e){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),f=a(t.images),g=a(t.shapes),m=a(t.skeletons),x=a(t.animations),b=a(t.nodes);l.length>0&&(i.geometries=l),h.length>0&&(i.materials=h),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),g.length>0&&(i.shapes=g),m.length>0&&(i.skeletons=m),x.length>0&&(i.animations=x),b.length>0&&(i.nodes=b)}return i.object=s,i;function a(l){let h=[];for(let u in l){let f=l[u];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wh=t}};hi.DEFAULT_UP=new $(0,1,0);var ms=class extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let R of t.hand.values()){let y=e.getJointPose(R,i),S=this._getHandJoint(u,R);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}let f=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],m=f.position.distanceTo(g.position),x=.02,b=.005;u.inputState.pinching&&m>x+b?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=x-b&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ms;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Xh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=i,ze.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ze.workingColorSpace){if(t=qg(t,1),e=Fe(e,0,1),i=Fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xh(a,r,t+1/3),this.g=Xh(a,r,t),this.b=Xh(a,r,t-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(t,e=li){function i(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){let i=bp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return ze.workingToColorSpace(On.copy(this),t),Math.round(Fe(On.r*255,0,255))*65536+Math.round(Fe(On.g*255,0,255))*256+Math.round(Fe(On.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(On.copy(this),e);let i=On.r,s=On.g,r=On.b,a=Math.max(i,s,r),l=Math.min(i,s,r),h,u,f=(l+a)/2;if(l===a)h=0,u=0;else{let g=a-l;switch(u=f<=.5?g/(a+l):g/(2-a-l),a){case i:h=(s-r)/g+(s<r?6:0);break;case s:h=(r-i)/g+2;break;case r:h=(i-s)/g+4;break}h/=6}return t.h=h,t.s=u,t.l=f,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=li){ze.workingToColorSpace(On.copy(this),t);let e=On.r,i=On.g,s=On.b;return t!==li?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(rr),Di.s===0&&(Di.h=rr.h),rr.s===0&&(rr.h=Di.h);let i=Oh(Di.h,rr.h,e),s=Oh(Di.s,rr.s,e),r=Oh(Di.l,rr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Ae;Ae.NAMES=bp;var Qr=class extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new $,us=new $,qh=new $,ds=new $,Or=new $,Br=new $,xf=new $,Yh=new $,Zh=new $,$h=new $,Jh=new tn,Kh=new tn,Qh=new tn,Xa=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ni.subVectors(s,e),us.subVectors(i,e),qh.subVectors(t,e);let a=Ni.dot(Ni),l=Ni.dot(us),h=Ni.dot(qh),u=us.dot(us),f=us.dot(qh),g=a*u-l*l;if(g===0)return r.set(0,0,0),null;let m=1/g,x=(u*h-l*f)*m,b=(a*f-l*h)*m;return r.set(1-x-b,b,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(t,e,i,s,r,a,l,h){return this.getBarycoord(t,e,i,s,ds)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,ds.x),h.addScaledVector(a,ds.y),h.addScaledVector(l,ds.z),h)}static getInterpolatedAttribute(t,e,i,s,r,a){return Jh.setScalar(0),Kh.setScalar(0),Qh.setScalar(0),Jh.fromBufferAttribute(t,e),Kh.fromBufferAttribute(t,i),Qh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jh,r.x),a.addScaledVector(Kh,r.y),a.addScaledVector(Qh,r.z),a}static isFrontFacing(t,e,i,s){return Ni.subVectors(i,e),us.subVectors(t,e),Ni.cross(us).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ni.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;Or.subVectors(s,i),Br.subVectors(r,i),Yh.subVectors(t,i);let h=Or.dot(Yh),u=Br.dot(Yh);if(h<=0&&u<=0)return e.copy(i);Zh.subVectors(t,s);let f=Or.dot(Zh),g=Br.dot(Zh);if(f>=0&&g<=f)return e.copy(s);let m=h*g-f*u;if(m<=0&&h>=0&&f<=0&&h-f>0)return a=h/(h-f),e.copy(i).addScaledVector(Or,a);$h.subVectors(t,r);let x=Or.dot($h),b=Br.dot($h);if(b>=0&&x<=b)return e.copy(r);let R=x*u-h*b;if(R<=0&&u>=0&&b<=0)return l=u/(u-b),e.copy(i).addScaledVector(Br,l);let y=f*b-x*g;if(y<=0&&g-f>=0&&x-b>=0)return xf.subVectors(r,s),l=(g-f)/(g-f+(x-b)),e.copy(s).addScaledVector(xf,l);let S=1/(y+R+m);return a=R*S,l=m*S,e.copy(i).addScaledVector(Or,a).addScaledVector(Br,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Os=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xo.copy(i.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Da),qo.subVectors(this.max,Da),zr.subVectors(t.a,Da),kr.subVectors(t.b,Da),Vr.subVectors(t.c,Da),!jh(r0,zr,kr,Vr,qo)))return!1;Ns.subVectors(kr,zr),Us.subVectors(Vr,kr),ar.subVectors(zr,Vr);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-ar.z,ar.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,ar.z,0,-ar.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-ar.y,ar.x,0];return jh(e,zr,kr,Vr,qo)?(Yo.crossVectors(Ns,Us),e=[Yo.x,Yo.y,Yo.z],jh(e,zr,kr,Vr,qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new $,new $,new $,new $,new $,new $,new $,new $],Ui=new $,Xo=new Os,zr=new $,kr=new $,Vr=new $,Ns=new $,Us=new $,ar=new $,Da=new $,qo=new $,Yo=new $,or=new $,r0=[1,0,0,0,1,0,0,0,1];function jh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){or.fromArray(n,r);let l=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),h=t.dot(or),u=e.dot(or),f=i.dot(or);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>l)return!1}return!0}var yn=new $,Zo=new Xt,a0=0,qi=class extends Zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vp,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?Zu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zg(t,this.array)}};var qa=class extends qi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ya=class extends qi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kn=class extends qi{constructor(t,e,i){super(new Float32Array(t),e,i)}},o0=new Os,Na=new $,tu=new $,jr=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):o0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Na.subVectors(t,this.center);let e=Na.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Na,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Na.copy(t.center).add(tu)),this.expandByPoint(Na.copy(t.center).sub(tu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},l0=0,gi=new on,eu=new hi,Gr=new $,oi=new Os,Ua=new Os,Hi=new $,$o=new $,Jo=new $,vs=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hg(t)?Ya:qa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new be().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,i){return gi.makeTranslation(t,e,i),this.applyMatrix4(gi),this}scale(t,e,i){return gi.makeScale(t,e,i),this.applyMatrix4(gi),this}lookAt(t){return eu.lookAt(t),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?($o.addVectors(this.boundingBox.min,oi.min),Jo.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint($o),this.boundingBox.expandByPoint(Jo)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ua.setFromBufferAttribute(l),this.morphTargetsRelative?($o.addVectors(oi.min,Ua.min),Jo.addVectors(oi.max,Ua.max),oi.expandByPoint($o),oi.expandByPoint(Jo)):(oi.expandByPoint(Ua.min),oi.expandByPoint(Ua.max))}oi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Hi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Hi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],h=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)Hi.fromBufferAttribute(l,u),h&&(Gr.fromBufferAttribute(t,u),Hi.add(Gr)),s=Math.max(s,i.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new qi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(i.count);for(let Z=0;Z<i.count;Z++)l[Z]=new $,h[Z]=new $;let f=new $,g=new $,m=new $,x=new Xt,b=new Xt,R=new Xt,y=new $,S=new $;function N(Z,z,q){u[Z]=u[z]=u[q]=1,f.fromBufferAttribute(i,Z),g.fromBufferAttribute(i,z),m.fromBufferAttribute(i,q),x.fromBufferAttribute(r,Z),b.fromBufferAttribute(r,z),R.fromBufferAttribute(r,q),g.sub(f),m.sub(f),b.sub(x),R.sub(x);let nt=1/(b.x*R.y-R.x*b.y);isFinite(nt)&&(y.copy(g).multiplyScalar(R.y).addScaledVector(m,-b.y).multiplyScalar(nt),S.copy(m).multiplyScalar(b.x).addScaledVector(g,-R.x).multiplyScalar(nt),l[Z].add(y),l[z].add(y),l[q].add(y),h[Z].add(S),h[z].add(S),h[q].add(S))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let Z=0,z=U.length;Z<z;++Z){let q=U[Z],nt=q.start,W=q.count;for(let tt=nt,k=Math.min(t.count,nt+W);tt<k;tt+=3)N(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}let P=new $,O=new $,D=new $,M=new $;function I(Z){D.fromBufferAttribute(s,Z),M.copy(D);let z=l[Z];P.copy(z),P.sub(D.multiplyScalar(D.dot(z))).normalize(),P.lengthSq()===0&&(Math.abs(M.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(M,P).normalize()),O.crossVectors(M,z);let nt=O.dot(h[Z])<0?-1:1;a.setXYZW(Z,P.x,P.y,P.z,nt)}for(let Z=0,z=i.count;Z<z;++Z)u[Z]&&I(Z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new qi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,x=i.count;m<x;m++)i.setXYZ(m,0,0,0);let s=new $,r=new $,a=new $,l=new $,h=new $,u=new $,f=new $,g=new $;if(t)for(let m=0,x=t.count;m<x;m+=3){let b=t.getX(m+0),R=t.getX(m+1),y=t.getX(m+2);s.fromBufferAttribute(e,b),r.fromBufferAttribute(e,R),a.fromBufferAttribute(e,y),f.subVectors(a,r),g.subVectors(s,r),f.cross(g),l.fromBufferAttribute(i,b),h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,y),l.add(f),h.add(f),u.add(f),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(R,h.x,h.y,h.z),i.setXYZ(y,u.x,u.y,u.z)}else for(let m=0,x=e.count;m<x;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),f.subVectors(a,r),g.subVectors(s,r),f.cross(g),i.setXYZ(m+0,f.x,f.y,f.z),i.setXYZ(m+1,f.x,f.y,f.z),i.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Hi.fromBufferAttribute(t,e),Hi.normalize(),t.setXYZ(e,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(l,h){let u=l.array,f=l.itemSize,g=l.normalized,m=new u.constructor(h.length*f),x=0,b=0;for(let R=0,y=h.length;R<y;R++){l.isInterleavedBufferAttribute?x=h[R]*l.data.stride+l.offset:x=h[R]*f;for(let S=0;S<f;S++)m[b++]=u[x++]}return new qi(m,f,g)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,i);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,g=u.length;f<g;f++){let m=u[f],x=t(m,i);h.push(x)}e.morphAttributes[l]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let u=i[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let g=0,m=u.length;g<m;g++){let x=u[g];f.push(x.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],g=r[u];for(let m=0,x=g.length;m<x;m++)f.push(g[m].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let g=a[u];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nu=new $,c0=new $,h0=new be,Fi=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nu.subVectors(i,e).cross(c0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||h0.getNormalMatrix(t),s=this.coplanarPoint(nu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},u0=0,xs=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=oa(),this.name="",this.type="Material",this.blending=ra,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tu,this.blendDst=wu,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ps=new $,iu=new $,Ko=new $,Qo=new $,Ll=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){iu.copy(t).add(e).multiplyScalar(.5),Ko.copy(e).sub(t).normalize(),Qo.copy(this.origin).sub(iu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ko),l=Qo.dot(this.direction),h=-Qo.dot(Ko),u=Qo.lengthSq(),f=Math.abs(1-a*a),g,m,x,b;if(f>0)if(g=a*h-l,m=a*l-h,b=r*f,g>=0)if(m>=-b)if(m<=b){let R=1/f;g*=R,m*=R,x=g*(g+a*m+2*l)+m*(a*g+m+2*h)+u}else m=r,g=Math.max(0,-(a*m+l)),x=-g*g+m*(m+2*h)+u;else m=-r,g=Math.max(0,-(a*m+l)),x=-g*g+m*(m+2*h)+u;else m<=-b?(g=Math.max(0,-(-a*r+l)),m=g>0?-r:Math.min(Math.max(-r,-h),r),x=-g*g+m*(m+2*h)+u):m<=b?(g=0,m=Math.min(Math.max(-r,-h),r),x=m*(m+2*h)+u):(g=Math.max(0,-(a*r+l)),m=g>0?r:Math.min(Math.max(-r,-h),r),x=-g*g+m*(m+2*h)+u);else m=a>0?-r:r,g=Math.max(0,-(a*m+l)),x=-g*g+m*(m+2*h)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(iu).addScaledVector(Ko,m),x}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);let i=ps.dot(this.direction),s=ps.dot(ps)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,h=i+a;return h<0?null:l<0?this.at(h,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,h,u=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,m=this.origin;return u>=0?(i=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u):(i=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u),f>=0?(r=(t.min.y-m.y)*f,a=(t.max.y-m.y)*f):(r=(t.max.y-m.y)*f,a=(t.min.y-m.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),g>=0?(l=(t.min.z-m.z)*g,h=(t.max.z-m.z)*g):(l=(t.max.z-m.z)*g,h=(t.min.z-m.z)*g),i>h||l>s)||((l>i||i!==i)&&(i=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,f=l.z,g=t.x-a.x,m=t.y-a.y,x=t.z-a.z,b=e.x-a.x,R=e.y-a.y,y=e.z-a.z,S=i.x-a.x,N=i.y-a.y,U=i.z-a.z,P=Math.abs(h),O=Math.abs(u),D=Math.abs(f),M,I,Z,z,q,nt,W,tt,k,K,H,st;if(P>=O&&P>=D?(Z=h,nt=g,k=b,st=S,h>=0?(M=u,I=f,z=m,q=x,W=R,tt=y,K=N,H=U):(M=f,I=u,z=x,q=m,W=y,tt=R,K=U,H=N)):O>=D?(Z=u,nt=m,k=R,st=N,u>=0?(M=f,I=h,z=x,q=g,W=y,tt=b,K=U,H=S):(M=h,I=f,z=g,q=x,W=b,tt=y,K=S,H=U)):(Z=f,nt=x,k=y,st=U,f>=0?(M=h,I=u,z=g,q=m,W=b,tt=R,K=S,H=N):(M=u,I=h,z=m,q=g,W=R,tt=b,K=N,H=S)),Z===0)return null;let Y=M/Z,at=I/Z,gt=1/Z,bt=z-Y*nt,Jt=q-at*nt,ut=W-Y*k,zt=tt-at*k,qt=K-Y*st,le=H-at*st,Ht=qt*zt-le*ut,se=bt*le-Jt*qt,$e=ut*Jt-zt*bt;if(s){if(Ht<0||se<0||$e<0)return null}else if((Ht<0||se<0||$e<0)&&(Ht>0||se>0||$e>0))return null;let oe=Ht+se+$e;if(oe===0)return null;let ve=gt*(Ht*nt+se*k+$e*st);return(oe>0?ve<0:ve>0)?null:this.at(ve/oe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ta=class extends xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=Au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yf=new on,lr=new Ll,jo=new jr,Mf=new $,tl=new $,el=new $,nl=new $,Sf=new $,bf=new $,Tf=new $,il=new Xt,sl=new Xt,rl=new Xt,su=new tn,al=new tn,wf=new $,ol=new $,jn=class extends hi{constructor(t=new vs,e=new ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let h=this.morphTargetInfluences;if(a&&h){al.setScalar(0);for(let u=0,f=a.length;u<f;u++){let g=h[u];g!==0&&(su.fromBufferAttribute(a[u],e),l?al.addScaledVector(su,g):al.addScaledVector(su.sub(i),g))}i.add(al)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(jo.containsPoint(lr.origin)===!1&&(lr.intersectSphere(jo,Mf)===null||lr.origin.distanceToSquared(Mf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),lr.copy(t.ray).applyMatrix4(yf),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,g=r.attributes.normal,m=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(a))for(let b=0,R=m.length;b<R;b++){let y=m[b],S=a[y.materialIndex],N=Math.max(y.start,x.start),U=Math.min(l.count,Math.min(y.start+y.count,x.start+x.count));for(let P=N,O=U;P<O;P+=3){let D=l.getX(P),M=l.getX(P+1),I=l.getX(P+2);s=ll(this,S,t,i,u,f,g,D,M,I),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let b=Math.max(0,x.start),R=Math.min(l.count,x.start+x.count);for(let y=b,S=R;y<S;y+=3){let N=l.getX(y),U=l.getX(y+1),P=l.getX(y+2);s=ll(this,a,t,i,u,f,g,N,U,P),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let b=0,R=m.length;b<R;b++){let y=m[b],S=a[y.materialIndex],N=Math.max(y.start,x.start),U=Math.min(h.count,Math.min(y.start+y.count,x.start+x.count));for(let P=N,O=U;P<O;P+=3){let D=P,M=P+1,I=P+2;s=ll(this,S,t,i,u,f,g,D,M,I),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let b=Math.max(0,x.start),R=Math.min(h.count,x.start+x.count);for(let y=b,S=R;y<S;y+=3){let N=y,U=y+1,P=y+2;s=ll(this,a,t,i,u,f,g,N,U,P),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function d0(n,t,e,i,s,r,a,l){let h;if(t.side===Hn?h=i.intersectTriangle(a,r,s,!0,l):h=i.intersectTriangle(s,r,a,t.side===Ws,l),h===null)return null;ol.copy(l),ol.applyMatrix4(n.matrixWorld);let u=e.ray.origin.distanceTo(ol);return u<e.near||u>e.far?null:{distance:u,point:ol.clone(),object:n}}function ll(n,t,e,i,s,r,a,l,h,u){n.getVertexAttribute("position",l,tl),n.getVertexAttribute("position",h,el),n.getVertexAttribute("position",u,nl);let f=d0(n,t,e,i,tl,el,nl,wf);if(f){let g=new $;Xa.getBarycoord(wf,tl,el,nl,g),s&&(n.getVertexAttribute("uv",l,il),n.getVertexAttribute("uv",h,sl),n.getVertexAttribute("uv",u,rl),f.uv=new Xt().addScaledVector(il,g.x).addScaledVector(sl,g.y).addScaledVector(rl,g.z)),r&&(n.getVertexAttribute("uv1",l,il),n.getVertexAttribute("uv1",h,sl),n.getVertexAttribute("uv1",u,rl),f.uv1=new Xt().addScaledVector(il,g.x).addScaledVector(sl,g.y).addScaledVector(rl,g.z)),a&&(n.getVertexAttribute("normal",l,Sf),n.getVertexAttribute("normal",h,bf),n.getVertexAttribute("normal",u,Tf),f.normal=new $().addScaledVector(Sf,g.x).addScaledVector(bf,g.y).addScaledVector(Tf,g.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let m={a:l,b:h,c:u,normal:new $,materialIndex:0};Xa.getNormal(tl,el,nl,m.normal),f.face=m,f.barycoord=g}return f}var Dl=class extends Qn{constructor(t=null,e=1,i=1,s,r,a,l,h,u=pn,f=pn,g,m){super(null,a,l,h,u,f,s,r,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=new jr,f0=new Xt(.5,.5),cl=new $,Bs=class{constructor(t=new Fi,e=new Fi,i=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],f=r[4],g=r[5],m=r[6],x=r[7],b=r[8],R=r[9],y=r[10],S=r[11],N=r[12],U=r[13],P=r[14],O=r[15];if(s[0].setComponents(u-a,x-f,S-b,O-N).normalize(),s[1].setComponents(u+a,x+f,S+b,O+N).normalize(),s[2].setComponents(u+l,x+g,S+R,O+U).normalize(),s[3].setComponents(u-l,x-g,S-R,O-U).normalize(),i)s[4].setComponents(h,m,y,P).normalize(),s[5].setComponents(u-h,x-m,S-y,O-P).normalize();else if(s[4].setComponents(u-h,x-m,S-y,O-P).normalize(),e===_i)s[5].setComponents(u+h,x+m,S+y,O+P).normalize();else if(e===Zr)s[5].setComponents(h,m,y,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=f0.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Af=new on,Nl=class n{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Bs),i[s].setFromProjectionMatrix(Af,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Za=class extends Qn{constructor(t=[],e=Ms,i,s,r,a,l,h,u,f){super(t,e,i,s,r,a,l,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ys=class extends Qn{constructor(t,e,i=Oi,s,r,a,l=pn,h=pn,u,f=Yi,g=1){if(f!==Yi&&f!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,s,r,a,l,h,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$a=class extends ys{constructor(t,e=Oi,i=Ms,s,r,a=pn,l=pn,h,u=Yi){let f={width:t,height:t,depth:1},g=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,l,h,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ja=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ea=class n extends vs{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],g=[],m=0,x=0;b("z","y","x",-1,-1,i,e,t,a,r,0),b("z","y","x",1,-1,i,e,-t,a,r,1),b("x","z","y",1,1,t,i,e,s,a,2),b("x","z","y",1,-1,t,i,-e,s,a,3),b("x","y","z",1,-1,t,e,i,s,r,4),b("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new Kn(u,3)),this.setAttribute("normal",new Kn(f,3)),this.setAttribute("uv",new Kn(g,2));function b(R,y,S,N,U,P,O,D,M,I,Z){let z=P/M,q=O/I,nt=P/2,W=O/2,tt=D/2,k=M+1,K=I+1,H=0,st=0,Y=new $;for(let at=0;at<K;at++){let gt=at*q-W;for(let bt=0;bt<k;bt++){let Jt=bt*z-nt;Y[R]=Jt*N,Y[y]=gt*U,Y[S]=tt,u.push(Y.x,Y.y,Y.z),Y[R]=0,Y[y]=0,Y[S]=D>0?1:-1,f.push(Y.x,Y.y,Y.z),g.push(bt/M),g.push(1-at/I),H+=1}}for(let at=0;at<I;at++)for(let gt=0;gt<M;gt++){let bt=m+gt+k*at,Jt=m+gt+k*(at+1),ut=m+(gt+1)+k*(at+1),zt=m+(gt+1)+k*at;h.push(bt,Jt,zt),h.push(Jt,ut,zt),st+=6}l.addGroup(x,st,Z),x+=st,m+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=i[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,i[s]===a)return s/(r-1);let f=i[s],m=i[s+1]-f,x=(a-f)/m;return(s+x)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=e||(a.isVector2?new Xt:new $);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,s=[],r=[],a=[],l=new $,h=new on;for(let x=0;x<=t;x++){let b=x/t;s[x]=this.getTangentAt(b,new $)}r[0]=new $,a[0]=new $;let u=Number.MAX_VALUE,f=Math.abs(s[0].x),g=Math.abs(s[0].y),m=Math.abs(s[0].z);f<=u&&(u=f,i.set(1,0,0)),g<=u&&(u=g,i.set(0,1,0)),m<=u&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let x=1;x<=t;x++){if(r[x]=r[x-1].clone(),a[x]=a[x-1].clone(),l.crossVectors(s[x-1],s[x]),l.length()>Number.EPSILON){l.normalize();let b=Math.acos(Fe(s[x-1].dot(s[x]),-1,1));r[x].applyMatrix4(h.makeRotationAxis(l,b))}a[x].crossVectors(s[x],r[x])}if(e===!0){let x=Math.acos(Fe(r[0].dot(r[t]),-1,1));x/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(x=-x);for(let b=1;b<=t;b++)r[b].applyMatrix4(h.makeRotationAxis(s[b],x*b)),a[b].crossVectors(s[b],r[b])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},na=class extends ui{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,e=new Xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let f=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=h-this.aX,x=u-this.aY;h=m*f-x*g+this.aX,u=m*g+x*f+this.aY}return i.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ul=class extends na{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $u(){let n=0,t=0,e=0,i=0;function s(r,a,l,h){n=r,t=l,e=-3*r+3*a-2*l-h,i=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,f,g){let m=(a-r)/u-(l-r)/(u+f)+(l-a)/f,x=(l-a)/f-(h-a)/(f+g)+(h-l)/g;m*=f,x*=f,s(a,l,m,x)},calc:function(r){let a=r*r,l=a*r;return n+t*r+e*a+i*l}}}var Ef=new $,Rf=new $,ru=new $u,au=new $u,ou=new $u,Fl=class extends ui{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,f;this.closed||l>0?u=s[(l-1)%r]:(Rf.subVectors(s[0],s[1]).add(s[0]),u=Rf);let g=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?f=s[(l+2)%r]:(Ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Ef),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,b=Math.pow(u.distanceToSquared(g),x),R=Math.pow(g.distanceToSquared(m),x),y=Math.pow(m.distanceToSquared(f),x);R<1e-4&&(R=1),b<1e-4&&(b=R),y<1e-4&&(y=R),ru.initNonuniformCatmullRom(u.x,g.x,m.x,f.x,b,R,y),au.initNonuniformCatmullRom(u.y,g.y,m.y,f.y,b,R,y),ou.initNonuniformCatmullRom(u.z,g.z,m.z,f.z,b,R,y)}else this.curveType==="catmullrom"&&(ru.initCatmullRom(u.x,g.x,m.x,f.x,this.tension),au.initCatmullRom(u.y,g.y,m.y,f.y,this.tension),ou.initCatmullRom(u.z,g.z,m.z,f.z,this.tension));return i.set(ru.calc(h),au.calc(h),ou.calc(h)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,l=n*n,h=n*l;return(2*e-2*i+r+a)*h+(-3*e+3*i-2*r-a)*l+r*n+e}function p0(n,t){let e=1-n;return e*e*t}function m0(n,t){return 2*(1-n)*n*t}function g0(n,t){return n*n*t}function Oa(n,t,e,i){return p0(n,t)+m0(n,e)+g0(n,i)}function _0(n,t){let e=1-n;return e*e*e*t}function v0(n,t){let e=1-n;return 3*e*e*n*t}function x0(n,t){return 3*(1-n)*n*n*t}function y0(n,t){return n*n*n*t}function Ba(n,t,e,i,s){return _0(n,t)+v0(n,e)+x0(n,i)+y0(n,s)}var Ka=class extends ui{constructor(t=new Xt,e=new Xt,i=new Xt,s=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Xt){let i=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Ba(t,s.x,r.x,a.x,l.x),Ba(t,s.y,r.y,a.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends ui{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Ba(t,s.x,r.x,a.x,l.x),Ba(t,s.y,r.y,a.y,l.y),Ba(t,s.z,r.z,a.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends ui{constructor(t=new Xt,e=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends ui{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends ui{constructor(t=new Xt,e=new Xt,i=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Xt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Oa(t,s.x,r.x,a.x),Oa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends ui{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Oa(t,s.x,r.x,a.x),Oa(t,s.y,r.y,a.y),Oa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],f=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return i.set(Cf(l,h.x,u.x,f.x,g.x),Cf(l,h.y,u.y,f.y,g.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Xt().fromArray(s))}return this}},fu=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Fl,CubicBezierCurve:Ka,CubicBezierCurve3:Ol,EllipseCurve:na,LineCurve:Qa,LineCurve3:Bl,QuadraticBezierCurve:ja,QuadraticBezierCurve3:zl,SplineCurve:to}),kl=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,l=this.curves[r],h=l.getLength(),u=h===0?0:1-a/h;return l.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(l);for(let u=0;u<h.length;u++){let f=h[u];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new fu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},eo=class extends kl{constructor(t){super(),this.type="Path",this.currentPoint=new Xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Qa(this.currentPoint.clone(),new Xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ja(this.currentPoint.clone(),new Xt(t,e),new Xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let l=new Ka(this.currentPoint.clone(),new Xt(t,e),new Xt(i,s),new Xt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new to(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+l,e+h,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,l,h){let u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+u,e+f,i,s,r,a,l,h),this}absellipse(t,e,i,s,r,a,l,h){let u=new na(t,e,i,s,r,a,l,h);if(this.curves.length>0){let g=u.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(u);let f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ur=class extends eo{constructor(t){super(t),this.uuid=oa(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new eo().fromJSON(s))}return this}};function M0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Tp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,h,u;if(i&&(r=A0(n,t,r,e)),n.length>80*e){l=n[0],h=n[1];let f=l,g=h;for(let m=e;m<s;m+=e){let x=n[m],b=n[m+1];x<l&&(l=x),b<h&&(h=b),x>f&&(f=x),b>g&&(g=b)}u=Math.max(f-l,g-h),u=u!==0?32767/u:0}return no(r,a,e,l,h,u,0),a}function Tp(n,t,e,i,s){let r;if(s===O0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Pf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Pf(a/i|0,n[a],n[a+1],r);return r&&ia(r,r.next)&&(so(r),r=r.next),r}function dr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ia(e,e.next)||fn(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function no(n,t,e,i,s,r,a){if(!n)return;!a&&r&&I0(n,i,s,r);let l=n;for(;n.prev!==n.next;){let h=n.prev,u=n.next;if(r?b0(n,i,s,r):S0(n)){t.push(h.i,n.i,u.i),so(n),n=u.next,l=u.next;continue}if(n=u,n===l){a?a===1?(n=T0(dr(n),t),no(n,t,e,i,s,r,2)):a===2&&w0(n,t,e,i,s,r):no(dr(n),t,e,i,s,r,1);break}}}function S0(n){let t=n.prev,e=n,i=n.next;if(fn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,l=t.y,h=e.y,u=i.y,f=Math.min(s,r,a),g=Math.min(l,h,u),m=Math.max(s,r,a),x=Math.max(l,h,u),b=i.next;for(;b!==t;){if(b.x>=f&&b.x<=m&&b.y>=g&&b.y<=x&&Fa(s,l,r,h,a,u,b.x,b.y)&&fn(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function b0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(fn(s,r,a)>=0)return!1;let l=s.x,h=r.x,u=a.x,f=s.y,g=r.y,m=a.y,x=Math.min(l,h,u),b=Math.min(f,g,m),R=Math.max(l,h,u),y=Math.max(f,g,m),S=pu(x,b,t,e,i),N=pu(R,y,t,e,i),U=n.prevZ,P=n.nextZ;for(;U&&U.z>=S&&P&&P.z<=N;){if(U.x>=x&&U.x<=R&&U.y>=b&&U.y<=y&&U!==s&&U!==a&&Fa(l,f,h,g,u,m,U.x,U.y)&&fn(U.prev,U,U.next)>=0||(U=U.prevZ,P.x>=x&&P.x<=R&&P.y>=b&&P.y<=y&&P!==s&&P!==a&&Fa(l,f,h,g,u,m,P.x,P.y)&&fn(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;U&&U.z>=S;){if(U.x>=x&&U.x<=R&&U.y>=b&&U.y<=y&&U!==s&&U!==a&&Fa(l,f,h,g,u,m,U.x,U.y)&&fn(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;P&&P.z<=N;){if(P.x>=x&&P.x<=R&&P.y>=b&&P.y<=y&&P!==s&&P!==a&&Fa(l,f,h,g,u,m,P.x,P.y)&&fn(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function T0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ia(i,s)&&Ap(i,e,e.next,s)&&io(i,s)&&io(s,i)&&(t.push(i.i,e.i,s.i),so(e),so(e.next),e=n=s),e=e.next}while(e!==n);return dr(e)}function w0(n,t,e,i,s,r){let a=n;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&N0(a,l)){let h=Ep(a,l);a=dr(a,a.next),h=dr(h,h.next),no(a,t,e,i,s,r,0),no(h,t,e,i,s,r,0);return}l=l.next}a=a.next}while(a!==n)}function A0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*i,h=r<a-1?t[r+1]*i:n.length,u=Tp(n,l,h,i,!1);u===u.next&&(u.steiner=!0),s.push(D0(u))}s.sort(E0);for(let r=0;r<s.length;r++)e=R0(s[r],e);return e}function E0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function R0(n,t){let e=C0(n,t);if(!e)return t;let i=Ep(e,n);return dr(i,i.next),dr(e,e.next)}function C0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ia(n,e))return e;do{if(ia(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>r&&(r=g,a=e.x<e.next.x?e:e.next,g===i))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,h=a.x,u=a.y,f=1/0;e=a;do{if(i>=e.x&&e.x>=h&&i!==e.x&&wp(s<u?i:r,s,h,u,s<u?r:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);io(e,n)&&(g<f||g===f&&(e.x>a.x||e.x===a.x&&P0(a,e)))&&(a=e,f=g)}e=e.next}while(e!==l);return a}function P0(n,t){return fn(n.prev,n,t.prev)<0&&fn(t.next,n,n.next)<0}function I0(n,t,e,i){let s=n;do s.z===0&&(s.z=pu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,l=0;for(let u=0;u<e&&(l++,a=a.nextZ,!!a);u++);let h=e;for(;l>0||h>0&&a;)l!==0&&(h===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,l--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function pu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function D0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function wp(n,t,e,i,s,r,a,l){return(s-a)*(t-l)>=(n-a)*(r-l)&&(n-a)*(i-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(i-l)}function Fa(n,t,e,i,s,r,a,l){return!(n===a&&t===l)&&wp(n,t,e,i,s,r,a,l)}function N0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!U0(n,t)&&(io(n,t)&&io(t,n)&&F0(n,t)&&(fn(n.prev,n,t.prev)||fn(n,t.prev,t))||ia(n,t)&&fn(n.prev,n,n.next)>0&&fn(t.prev,t,t.next)>0)}function fn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ia(n,t){return n.x===t.x&&n.y===t.y}function Ap(n,t,e,i){let s=ul(fn(n,t,e)),r=ul(fn(n,t,i)),a=ul(fn(e,i,n)),l=ul(fn(e,i,t));return!!(s!==r&&a!==l||s===0&&hl(n,e,t)||r===0&&hl(n,i,t)||a===0&&hl(e,n,i)||l===0&&hl(e,t,i))}function hl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ul(n){return n>0?1:n<0?-1:0}function U0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ap(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function io(n,t){return fn(n.prev,n,n.next)<0?fn(n,t,n.next)>=0&&fn(n,n.prev,t)>=0:fn(n,t,n.prev)<0||fn(n,n.next,t)<0}function F0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ep(n,t){let e=mu(n.i,n.x,n.y),i=mu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Pf(n,t,e,i){let s=mu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function so(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var gu=class{static triangulate(t,e,i=2){return M0(t,e,i)}},hr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];If(t),Lf(i,t);let a=t.length;e.forEach(If);for(let h=0;h<e.length;h++)s.push(a),a+=e[h].length,Lf(i,e[h]);let l=gu.triangulate(i,s);for(let h=0;h<l.length;h+=3)r.push(l.slice(h,h+3));return r}};function If(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Lf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ro=class n extends vs{constructor(t=new ur([new Xt(.5,.5),new Xt(-.5,.5),new Xt(-.5,-.5),new Xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];a(u)}this.setAttribute("position",new Kn(s,3)),this.setAttribute("uv",new Kn(r,2)),this.computeVertexNormals();function a(l){let h=[],u=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,x=e.bevelThickness!==void 0?e.bevelThickness:.2,b=e.bevelSize!==void 0?e.bevelSize:x-.1,R=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,S=e.extrudePath,N=e.UVGenerator!==void 0?e.UVGenerator:B0,U,P=!1,O,D,M,I;if(S){U=S.getSpacedPoints(f),P=!0,m=!1;let mt=S.isCatmullRomCurve3?S.closed:!1;O=S.computeFrenetFrames(f,mt),D=new $,M=new $,I=new $}m||(y=0,x=0,b=0,R=0);let Z=l.extractPoints(u),z=Z.shape,q=Z.holes;!hr.isClockWise(z)&&(z=z.reverse());for(let mt=0,Ft=q.length;mt<Ft;mt++){let Lt=q[mt];hr.isClockWise(Lt)&&(q[mt]=Lt.reverse())}function W(mt){let Lt=10000000000000001e-36,Qt=mt[0];for(let kt=1;kt<=mt.length;kt++){let xe=kt%mt.length,re=mt[xe],Ie=re.x-Qt.x,Ee=re.y-Qt.y,ke=Ie*Ie+Ee*Ee,V=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(Qt.x),Math.abs(Qt.y)),hn=Lt*V*V;if(ke<=hn){mt.splice(xe,1),kt--;continue}Qt=re}}W(z),q.forEach(W);let tt=q.length,k=z;for(let mt=0;mt<tt;mt++){let Ft=q[mt];z=z.concat(Ft)}function K(mt,Ft,Lt){return Ft||me("ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(Ft,Lt)}let H=z.length;function st(mt,Ft,Lt){let Qt,kt,xe,re=mt.x-Ft.x,Ie=mt.y-Ft.y,Ee=Lt.x-mt.x,ke=Lt.y-mt.y,V=re*re+Ie*Ie,hn=re*ke-Ie*Ee;if(Math.abs(hn)>Number.EPSILON){let Re=Math.sqrt(V),We=Math.sqrt(Ee*Ee+ke*ke),Ot=Ft.x-Ie/Re,sn=Ft.y+re/Re,ce=Lt.x-ke/We,ge=Lt.y+Ee/We,L=((ce-Ot)*ke-(ge-sn)*Ee)/(re*ke-Ie*Ee);Qt=Ot+re*L-mt.x,kt=sn+Ie*L-mt.y;let w=Qt*Qt+kt*kt;if(w<=2)return new Xt(Qt,kt);xe=Math.sqrt(w/2)}else{let Re=!1;re>Number.EPSILON?Ee>Number.EPSILON&&(Re=!0):re<-Number.EPSILON?Ee<-Number.EPSILON&&(Re=!0):Math.sign(Ie)===Math.sign(ke)&&(Re=!0),Re?(Qt=-Ie,kt=re,xe=Math.sqrt(V)):(Qt=re,kt=Ie,xe=Math.sqrt(V/2))}return new Xt(Qt/xe,kt/xe)}let Y=[];for(let mt=0,Ft=k.length,Lt=Ft-1,Qt=mt+1;mt<Ft;mt++,Lt++,Qt++)Lt===Ft&&(Lt=0),Qt===Ft&&(Qt=0),Y[mt]=st(k[mt],k[Lt],k[Qt]);let at=[],gt,bt=Y.concat();for(let mt=0,Ft=tt;mt<Ft;mt++){let Lt=q[mt];gt=[];for(let Qt=0,kt=Lt.length,xe=kt-1,re=Qt+1;Qt<kt;Qt++,xe++,re++)xe===kt&&(xe=0),re===kt&&(re=0),gt[Qt]=st(Lt[Qt],Lt[xe],Lt[re]);at.push(gt),bt=bt.concat(gt)}let Jt;if(y===0)Jt=hr.triangulateShape(k,q);else{let mt=[],Ft=[];for(let Lt=0;Lt<y;Lt++){let Qt=Lt/y,kt=x*Math.cos(Qt*Math.PI/2),xe=b*Math.sin(Qt*Math.PI/2)+R;for(let re=0,Ie=k.length;re<Ie;re++){let Ee=K(k[re],Y[re],xe);se(Ee.x,Ee.y,-kt),Qt===0&&mt.push(Ee)}for(let re=0,Ie=tt;re<Ie;re++){let Ee=q[re];gt=at[re];let ke=[];for(let V=0,hn=Ee.length;V<hn;V++){let Re=K(Ee[V],gt[V],xe);se(Re.x,Re.y,-kt),Qt===0&&ke.push(Re)}Qt===0&&Ft.push(ke)}}Jt=hr.triangulateShape(mt,Ft)}let ut=Jt.length,zt=b+R;for(let mt=0;mt<H;mt++){let Ft=m?K(z[mt],bt[mt],zt):z[mt];P?(M.copy(O.normals[0]).multiplyScalar(Ft.x),D.copy(O.binormals[0]).multiplyScalar(Ft.y),I.copy(U[0]).add(M).add(D),se(I.x,I.y,I.z)):se(Ft.x,Ft.y,0)}for(let mt=1;mt<=f;mt++)for(let Ft=0;Ft<H;Ft++){let Lt=m?K(z[Ft],bt[Ft],zt):z[Ft];P?(M.copy(O.normals[mt]).multiplyScalar(Lt.x),D.copy(O.binormals[mt]).multiplyScalar(Lt.y),I.copy(U[mt]).add(M).add(D),se(I.x,I.y,I.z)):se(Lt.x,Lt.y,g/f*mt)}for(let mt=y-1;mt>=0;mt--){let Ft=mt/y,Lt=x*Math.cos(Ft*Math.PI/2),Qt=b*Math.sin(Ft*Math.PI/2)+R;for(let kt=0,xe=k.length;kt<xe;kt++){let re=K(k[kt],Y[kt],Qt);se(re.x,re.y,g+Lt)}for(let kt=0,xe=q.length;kt<xe;kt++){let re=q[kt];gt=at[kt];for(let Ie=0,Ee=re.length;Ie<Ee;Ie++){let ke=K(re[Ie],gt[Ie],Qt);P?se(ke.x,ke.y+U[f-1].y,U[f-1].x+Lt):se(ke.x,ke.y,g+Lt)}}}qt(),le();function qt(){let mt=s.length/3;if(m){let Ft=0,Lt=H*Ft;for(let Qt=0;Qt<ut;Qt++){let kt=Jt[Qt];$e(kt[2]+Lt,kt[1]+Lt,kt[0]+Lt)}Ft=f+y*2,Lt=H*Ft;for(let Qt=0;Qt<ut;Qt++){let kt=Jt[Qt];$e(kt[0]+Lt,kt[1]+Lt,kt[2]+Lt)}}else{for(let Ft=0;Ft<ut;Ft++){let Lt=Jt[Ft];$e(Lt[2],Lt[1],Lt[0])}for(let Ft=0;Ft<ut;Ft++){let Lt=Jt[Ft];$e(Lt[0]+H*f,Lt[1]+H*f,Lt[2]+H*f)}}i.addGroup(mt,s.length/3-mt,0)}function le(){let mt=s.length/3,Ft=0;Ht(k,Ft),Ft+=k.length;for(let Lt=0,Qt=q.length;Lt<Qt;Lt++){let kt=q[Lt];Ht(kt,Ft),Ft+=kt.length}i.addGroup(mt,s.length/3-mt,1)}function Ht(mt,Ft){let Lt=mt.length;for(;--Lt>=0;){let Qt=Lt,kt=Lt-1;kt<0&&(kt=mt.length-1);for(let xe=0,re=f+y*2;xe<re;xe++){let Ie=H*xe,Ee=H*(xe+1),ke=Ft+Qt+Ie,V=Ft+kt+Ie,hn=Ft+kt+Ee,Re=Ft+Qt+Ee;oe(ke,V,hn,Re)}}}function se(mt,Ft,Lt){h.push(mt),h.push(Ft),h.push(Lt)}function $e(mt,Ft,Lt){ve(mt),ve(Ft),ve(Lt);let Qt=s.length/3,kt=N.generateTopUV(i,s,Qt-3,Qt-2,Qt-1);de(kt[0]),de(kt[1]),de(kt[2])}function oe(mt,Ft,Lt,Qt){ve(mt),ve(Ft),ve(Qt),ve(Ft),ve(Lt),ve(Qt);let kt=s.length/3,xe=N.generateSideWallUV(i,s,kt-6,kt-3,kt-2,kt-1);de(xe[0]),de(xe[1]),de(xe[3]),de(xe[1]),de(xe[2]),de(xe[3])}function ve(mt){s.push(h[mt*3+0]),s.push(h[mt*3+1]),s.push(h[mt*3+2])}function de(mt){r.push(mt.x),r.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return z0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];i.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fu[s.type]().fromJSON(s)),new n(i,t.options)}},B0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],l=t[i*3],h=t[i*3+1],u=t[s*3],f=t[s*3+1];return[new Xt(r,a),new Xt(l,h),new Xt(u,f)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],l=t[e*3+1],h=t[e*3+2],u=t[i*3],f=t[i*3+1],g=t[i*3+2],m=t[s*3],x=t[s*3+1],b=t[s*3+2],R=t[r*3],y=t[r*3+1],S=t[r*3+2];return Math.abs(l-f)<Math.abs(a-u)?[new Xt(a,1-h),new Xt(u,1-g),new Xt(m,1-b),new Xt(R,1-S)]:[new Xt(l,1-h),new Xt(f,1-g),new Xt(x,1-b),new Xt(y,1-S)]}};function z0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zs=class n extends vs{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),h=Math.floor(s),u=l+1,f=h+1,g=t/l,m=e/h,x=[],b=[],R=[],y=[];for(let S=0;S<f;S++){let N=S*m-a;for(let U=0;U<u;U++){let P=U*g-r;b.push(P,-N,0),R.push(0,0,1),y.push(U/l),y.push(1-S/h)}}for(let S=0;S<h;S++)for(let N=0;N<l;N++){let U=N+u*S,P=N+u*(S+1),O=N+1+u*(S+1),D=N+1+u*S;x.push(U,P,D),x.push(P,O,D)}this.setIndex(x),this.setAttribute("position",new Kn(b,3)),this.setAttribute("normal",new Kn(R,3)),this.setAttribute("uv",new Kn(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ao=class extends xs{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ae(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Df(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Df(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Bn(n){let t={};for(let e=0;e<n.length;e++){let i=vr(n[e]);for(let s in i)t[s]=i[s]}return t}function Df(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function k0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ju(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var Rp={clone:vr,merge:Bn},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ji=class extends xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=k0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new be().fromArray(s.value);break;case"m4":this.uniforms[i].value=new on().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vl=class extends Ji{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gl=class extends xs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fr=class extends Gl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Hl=class extends xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wl=class extends xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function dl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xl=class extends ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case uu:r=t,l=2*e-i;break;case du:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(h===void 0)switch(this.getSettings_().endingEnd){case uu:a=t,h=2*i-e;break;case du:a=1,h=i+s[1]-s[0];break;default:a=t-1,h=e}let u=(i-e)*.5,f=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(h-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,x=this._weightNext,b=(i-e)/(s-e),R=b*b,y=R*b,S=-m*y+2*m*R-m*b,N=(1+m)*y+(-1.5-2*m)*R+(-.5+m)*b+1,U=(-1-x)*y+(1.5+x)*R+.5*b,P=x*y-x*R;for(let O=0;O!==l;++O)r[O]=S*a[f+O]+N*a[u+O]+U*a[h+O]+P*a[g+O];return r}},ql=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=(i-e)/(s-e),g=1-f;for(let m=0;m!==l;++m)r[m]=a[u+m]*g+a[h+m]*f;return r}},Yl=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zl=class extends ks{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,f=this.inTangents,g=this.outTangents;if(!f||!g){let b=(i-e)/(s-e),R=1-b;for(let y=0;y!==l;++y)r[y]=a[u+y]*R+a[h+y]*b;return r}let m=l*2,x=t-1;for(let b=0;b!==l;++b){let R=a[u+b],y=a[h+b],S=x*m+b*2,N=g[S],U=g[S+1],P=t*m+b*2,O=f[P],D=f[P+1],M=W0(i,e,N,O,s);r[b]=Cp(M,R,U,D,y)}return r}};function Cp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function H0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function W0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let l=Cp(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let h=H0(r,t,e,i,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),dl(t.settings)&&(i.settings={inTangents:Hr(t.settings.inTangents,Array),outTangents:Hr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break;case cu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return _e("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return cu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;dl(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;dl(this.settings)&&(Uf(this.settings.inTangents,t),Uf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(me("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=i[l];if(typeof h=="number"&&isNaN(h)){me("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){me("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&Xg(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){me("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],f=t[l+1];if(u!==f&&(l!==1||u!==t[0]))if(s)h=!0;else{let g=l*i,m=g-i,x=g+i;for(let b=0;b!==i;++b){let R=e[g+b];if(R!==e[m+b]||R!==e[x+b]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let g=l*i,m=a*i;for(let x=0;x!==i;++x)e[m+x]=e[g+x]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,h=a*i,u=0;u!==i;++u)e[h+u]=e[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Uf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=El;var Vs=class extends di{constructor(t,e,i){super(t,e,i)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=za;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};$l.prototype.ValueTypeName="color";var Jl=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};Jl.prototype.ValueTypeName="number";var Kl=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(i-e)/(s-e),u=t*l;for(let f=u+l;u!==f;u+=4)$i.slerpFlat(r,0,a,u-l,a,u,h);return r}},oo=class extends di{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends di{constructor(t,e,i){super(t,e,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=za;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends di{constructor(t,e,i,s){super(t,e,i,s)}};Ql.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,g){return u.push(f,g),this},this.removeHandler=function(f){let g=u.indexOf(f);return g!==-1&&u.splice(g,2),this},this.getHandler=function(f){for(let g=0,m=u.length;g<m;g+=2){let x=u[g],b=u[g+1];if(x.global&&(x.lastIndex=0),x.test(f))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pp=new jl,tc=class{constructor(t){this.manager=t!==void 0?t:Pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ec=class extends hi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var lu=new on,Ff=new $,Of=new $,nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ff),Of.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Of),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){lu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(lu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fl=new $,pl=new $i,Wi=new $,lo=class extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fl,pl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(fl,pl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,pl,Wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fs=new $,Bf=new Xt,zf=new Xt,Vn=class extends lo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(Fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,Bf,zf),e.subVectors(zf,Bf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*i/u,s*=a.width/h,i*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var co=class extends lo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_u=class extends nc{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends ec{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hi.DEFAULT_UP),this.updateMatrix(),this.target=new hi,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wr=-90,Xr=1,sa=class extends hi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(Wr,Xr,t,e);s.layers=this.layers,this.add(s);let r=new Vn(Wr,Xr,t,e);r.layers=this.layers,this.add(r);let a=new Vn(Wr,Xr,t,e);a.layers=this.layers,this.add(a);let l=new Vn(Wr,Xr,t,e);l.layers=this.layers,this.add(l);let h=new Vn(Wr,Xr,t,e);h.layers=this.layers,this.add(h);let u=new Vn(Wr,Xr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,h]=e;for(let u of e)this.remove(u);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,f]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let R=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),i.texture.mipmapsAutoUpdate=R,t.setRenderTarget(i,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(g,m,x),t.xr.enabled=b,i.texture.needsPMREMUpdate=!0}},ic=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ku="\\[\\]\\.:\\/",X0=new RegExp("["+Ku+"]","g"),Qu="[^"+Ku+"]",q0="[^"+Ku.replace("\\.","")+"]",Y0=/((?:WC+[\/:])*)/.source.replace("WC",Qu),Z0=/(WCOD+)?/.source.replace("WCOD",q0),$0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),K0=new RegExp("^"+Y0+Z0+$0+J0+"$"),Q0=["material","materials","bones","map"],ml=["__proto__","constructor","prototype"],vu=class{constructor(t,e,i){let s=i||an.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},an=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(t){let e=K0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Q0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let h=i(l.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(ml.includes(i)||ml.includes(e.objectIndex)||ml.includes(s)||ml.includes(r)){me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=e.objectIndex;switch(i){case"materials":if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;me("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=vu;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dS=new Float32Array(1);var xu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function ju(n,t,e,i){let s=j0(i);switch(e){case ku:return n*t;case Gu:return n*t/s.components*s.byteLength;case lc:return n*t/s.components*s.byteLength;case qs:return n*t*2/s.components*s.byteLength;case cc:return n*t*2/s.components*s.byteLength;case Vu:return n*t*3/s.components*s.byteLength;case zi:return n*t*4/s.components*s.byteLength;case hc:return n*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _o:case vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:case pc:return Math.max(n,16)*Math.max(t,8)/4;case uc:case fc:return Math.max(n,8)*Math.max(t,8)/2;case mc:case gc:case vc:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _c:case xo:case yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Uc:case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case yo:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j0(n){switch(n){case ti:case Fu:return{byteLength:1,components:1};case aa:case Ou:case Bi:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case Oi:case rc:case Mi:return{byteLength:4,components:1};case Bu:case zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function e_(n){let t=new WeakMap;function e(h,u){let f=h.array,g=h.usage,m=f.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,f,g),h.onUploadCallback();let b;if(f instanceof Float32Array)b=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)b=n.HALF_FLOAT;else if(f instanceof Uint16Array)b=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)b=n.SHORT;else if(f instanceof Uint32Array)b=n.UNSIGNED_INT;else if(f instanceof Int32Array)b=n.INT;else if(f instanceof Int8Array)b=n.BYTE;else if(f instanceof Uint8Array)b=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)b=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:b,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:m}}function i(h,u,f){let g=u.array,m=u.updateRanges;if(n.bindBuffer(f,h),m.length===0)n.bufferSubData(f,0,g);else{m.sort(s);let x=0;for(let b=1;b<m.length;b++){let R=m[x],y=m[b];y.start<=R.start+R.count+1?R.count=Math.max(R.count,y.start+y.count-R.start):(++x,m[x]=y)}m.length=x+1;for(let b=0,R=m.length;b<R;b++){let y=m[b];n.bufferSubData(f,y.start*g.BYTES_PER_ELEMENT,g,y.start,y.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(h,u){return h.start-u.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=t.get(h);u&&(n.deleteBuffer(u.buffer),t.delete(h))}function l(h,u){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let f=t.get(h);if(f===void 0)t.set(h,e(h,u));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,h,u),f.version=h.version}}return{get:r,remove:a,update:l}}var n_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i_=`#ifdef USE_ALPHAHASH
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
#endif`,s_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l_=`#ifdef USE_AOMAP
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
#endif`,c_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h_=`#ifdef USE_BATCHING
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
#endif`,u_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m_=`#ifdef USE_IRIDESCENCE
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
#endif`,g_=`#ifdef USE_BUMPMAP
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
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w_=`#define PI 3.141592653589793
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
} // validated`,A_=`vec3 transformedNormal = objectNormal;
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
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I_="gl_FragColor = linearToOutputTexel( gl_FragColor );",L_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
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
}`,H_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Y_=`#ifdef USE_ANISOTROPY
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
#endif`,Z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q_=`PhysicalMaterial material;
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
#endif`,j_=`uniform sampler2D dfgLUT;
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
}`,tv=`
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uv=`#if defined( USE_POINTS_UV )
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
#endif`,dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mv=`#if defined( USE_MORPHCOLORS )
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
#endif`,gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`#ifdef USE_MORPHTARGETS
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
#endif`,vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tv=`#ifdef USE_NORMALMAP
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
#endif`,wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Av=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kv=`float getShadowMask() {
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
}`,Vv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gv=`#ifdef USE_SKINNING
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
#endif`,Hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,Xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$v=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#ifdef USE_TRANSMISSION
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform float backgroundBlurriness;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,yx=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,bx=`#define PHONG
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
}`,Tx=`#define PHONG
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
}`,wx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Ix=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:n_,alphahash_pars_fragment:i_,alphamap_fragment:s_,alphamap_pars_fragment:r_,alphatest_fragment:a_,alphatest_pars_fragment:o_,aomap_fragment:l_,aomap_pars_fragment:c_,batching_pars_vertex:h_,batching_vertex:u_,begin_vertex:d_,beginnormal_vertex:f_,bsdfs:p_,iridescence_fragment:m_,bumpmap_pars_fragment:g_,clipping_planes_fragment:__,clipping_planes_pars_fragment:v_,clipping_planes_pars_vertex:x_,clipping_planes_vertex:y_,color_fragment:M_,color_pars_fragment:S_,color_pars_vertex:b_,color_vertex:T_,common:w_,defaultnormal_vertex:A_,displacementmap_pars_vertex:E_,displacementmap_vertex:R_,emissivemap_fragment:C_,emissivemap_pars_fragment:P_,colorspace_fragment:I_,colorspace_pars_fragment:L_,envmap_fragment:D_,envmap_common_pars_fragment:N_,envmap_pars_fragment:U_,envmap_pars_vertex:F_,envmap_physical_pars_fragment:Y_,envmap_vertex:O_,fog_vertex:B_,fog_pars_vertex:z_,fog_fragment:k_,fog_pars_fragment:V_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:H_,lights_lambert_fragment:W_,lights_lambert_pars_fragment:X_,lights_pars_begin:q_,lights_toon_fragment:Z_,lights_toon_pars_fragment:$_,lights_phong_fragment:J_,lights_phong_pars_fragment:K_,lights_physical_fragment:Q_,lights_physical_pars_fragment:j_,lights_fragment_begin:tv,lights_fragment_maps:ev,lights_fragment_end:nv,lightprobes_pars_fragment:iv,logdepthbuf_fragment:sv,logdepthbuf_pars_fragment:rv,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:ov,map_fragment:lv,map_pars_fragment:cv,map_particle_fragment:hv,map_particle_pars_fragment:uv,metalnessmap_fragment:dv,metalnessmap_pars_fragment:fv,morphinstance_vertex:pv,morphcolor_vertex:mv,morphnormal_vertex:gv,morphtarget_pars_vertex:_v,morphtarget_vertex:vv,normal_fragment_begin:xv,normal_fragment_maps:yv,normal_pars_fragment:Mv,normal_pars_vertex:Sv,normal_vertex:bv,normalmap_pars_fragment:Tv,clearcoat_normal_fragment_begin:wv,clearcoat_normal_fragment_maps:Av,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:Rv,opaque_fragment:Cv,packing:Pv,premultiplied_alpha_fragment:Iv,project_vertex:Lv,dithering_fragment:Dv,dithering_pars_fragment:Nv,roughnessmap_fragment:Uv,roughnessmap_pars_fragment:Fv,shadowmap_pars_fragment:Ov,shadowmap_pars_vertex:Bv,shadowmap_vertex:zv,shadowmask_pars_fragment:kv,skinbase_vertex:Vv,skinning_pars_vertex:Gv,skinning_vertex:Hv,skinnormal_vertex:Wv,specularmap_fragment:Xv,specularmap_pars_fragment:qv,tonemapping_fragment:Yv,tonemapping_pars_fragment:Zv,transmission_fragment:$v,transmission_pars_fragment:Jv,uv_pars_fragment:Kv,uv_pars_vertex:Qv,uv_vertex:jv,worldpos_vertex:tx,background_vert:ex,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:rx,cube_frag:ax,depth_vert:ox,depth_frag:lx,distance_vert:cx,distance_frag:hx,equirect_vert:ux,equirect_frag:dx,linedashed_vert:fx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:_x,meshlambert_frag:vx,meshmatcap_vert:xx,meshmatcap_frag:yx,meshnormal_vert:Mx,meshnormal_frag:Sx,meshphong_vert:bx,meshphong_frag:Tx,meshphysical_vert:wx,meshphysical_frag:Ax,meshtoon_vert:Ex,meshtoon_frag:Rx,points_vert:Cx,points_frag:Px,shadow_vert:Ix,shadow_frag:Lx,sprite_vert:Dx,sprite_frag:Nx},bo=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ea(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:pr});r.uniforms.tEquirect.value=e;let a=new jn(s,r),l=e.minFilter;return e.minFilter===gr&&(e.minFilter=Gn),new sa(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new sa(1,10,null),this._boxMesh=new jn(new ea(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ms||t.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ip(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qc(n,t,e){return new bo(n,{minFilter:gr,generateMipmaps:t,type:Bi,colorSpace:ka,depthBuffer:e})}function ha(n,t,e){return new Ji({name:n,uniforms:t,vertexShader:Ne.cube_vert,fragmentShader:e,side:Hn,blending:pr,depthTest:!1,depthWrite:!1})}function Ip(n){return ha(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lp(n){return ha(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ux=256,Dp=256,Fx=512,nd=class{constructor(t){this._cubeMapGenerator=new Xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Gc(6/r),16),Ux),l=Math.min(2*a,Dp),h=2/l,u=2/a,f=Math.max(Math.sqrt(Math.max(r*r-u*u/3-h*h/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=qc(a,!1,!1),i.texture.minFilter=Gn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ox());let m=this._blurMaterial.uniforms;return m.envMap.value=g.texture,m.falloff.value=-.5/(f*f),m.level.value=Math.log2(g.width/l),m.sourceSize.value=l,m.radius.value=a>16?Math.ceil(4*f/h):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ms||t.mapping===Xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Gc(s),Dp),Fx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ox(){return ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $t={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},ji={basic:{uniforms:Bn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:Bn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:Bn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:Bn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:Bn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:Bn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:Bn([$t.points,$t.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:Bn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:Bn([$t.common,$t.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:Bn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:Bn([$t.sprite,$t.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:Bn([$t.common,$t.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:Bn([$t.lights,$t.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};ji.physical={uniforms:Bn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var Hc={r:0,b:0,g:0},Bx=new on,jp=new be;jp.set(-1,0,0,0,1,0,0,0,1);function zx(n,t,e,i,s,r){let a=new Ae(0),l=s===!0?0:1,h,u,f=null,g=0,m=null,x=new WeakMap,b=null;function R(O){let D=O.isScene===!0?O.background:null;if(D&&D.isTexture){let M=D.mapping;(M===Ms||M===Xs||M===fo||M===po)&&O.backgroundBlurriness>0&&D.isPMREMTexture===!1?D=y(O):D=t.get(D)}return D}function y(O){let D=O.background,M=x.get(O);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},x.set(O,M));let I=O.backgroundBlurriness;if(M.texture!==D||M.version!==D.pmremVersion||M.blurriness!==I){let Z=D.image;if(!(Z&&(D.isCubeTexture===!0?Z.length===6&&Z.includes(void 0)===!1:Z.height>0)))return null;b===null&&(b=new nd(n)),M.renderTarget=b.fromTexture(D,I,M.renderTarget),M.texture!==D&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),D.addEventListener("dispose",M.onTextureDispose),M.texture=D),M.version=D.pmremVersion,M.blurriness=I}return M.renderTarget.texture}function S(O){let D=!1,M=R(O);M===null?U(a,l):M&&M.isColor&&(U(M,1),D=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||D)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function N(O,D){let M=R(D);M&&M.isCubeTexture?(u===void 0&&(u=new jn(new ea(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:vr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,Z,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(D.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(jp),u.material.toneMapped=ze.getTransfer(M.colorSpace)!==Ze,(f!==M||g!==M.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=M,g=M.version,m=n.toneMapping),u.layers.enableAll(),O.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new jn(new zs(2,2),new Ji({name:"BackgroundMaterial",uniforms:vr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.toneMapped=ze.getTransfer(M.colorSpace)!==Ze,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||g!==M.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,g=M.version,m=n.toneMapping),h.layers.enableAll(),O.unshift(h,h.geometry,h.material,0,0,null))}function U(O,D){O.getRGB(Hc,Ju(n)),e.buffers.color.setClear(Hc.r,Hc.g,Hc.b,D,r)}function P(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),x=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return a},setClearColor:function(O,D=1){a.set(O),l=D,U(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(O){l=O,U(a,l)},render:S,addToRenderList:N,dispose:P}}function kx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,a=!1;function l(q,nt,W,tt,k){let K=!1,H=g(q,tt,W,nt);r!==H&&(r=H,u(r.object)),K=x(q,tt,W,k),K&&b(q,tt,W,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,P(q,nt,W,tt),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function h(){return n.createVertexArray()}function u(q){return n.bindVertexArray(q)}function f(q){return n.deleteVertexArray(q)}function g(q,nt,W,tt){let k=tt.wireframe===!0,K=i[nt.id];K===void 0&&(K={},i[nt.id]=K);let H=q.isInstancedMesh===!0?q.id:0,st=K[H];st===void 0&&(st={},K[H]=st);let Y=st[W.id];Y===void 0&&(Y={},st[W.id]=Y);let at=Y[k];return at===void 0&&(at=m(h()),Y[k]=at),at}function m(q){let nt=[],W=[],tt=[];for(let k=0;k<e;k++)nt[k]=0,W[k]=0,tt[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:W,attributeDivisors:tt,object:q,attributes:{},index:null}}function x(q,nt,W,tt){let k=r.attributes,K=nt.attributes,H=0,st=W.getAttributes();for(let Y in st)if(st[Y].location>=0){let gt=k[Y],bt=K[Y];if(bt===void 0&&(Y==="instanceMatrix"&&q.instanceMatrix&&(bt=q.instanceMatrix),Y==="instanceColor"&&q.instanceColor&&(bt=q.instanceColor)),gt===void 0||gt.attribute!==bt||bt&&gt.data!==bt.data)return!0;H++}return r.attributesNum!==H||r.index!==tt}function b(q,nt,W,tt){let k={},K=nt.attributes,H=0,st=W.getAttributes();for(let Y in st)if(st[Y].location>=0){let gt=K[Y];gt===void 0&&(Y==="instanceMatrix"&&q.instanceMatrix&&(gt=q.instanceMatrix),Y==="instanceColor"&&q.instanceColor&&(gt=q.instanceColor));let bt={};bt.attribute=gt,gt&&gt.data&&(bt.data=gt.data),k[Y]=bt,H++}r.attributes=k,r.attributesNum=H,r.index=tt}function R(){let q=r.newAttributes;for(let nt=0,W=q.length;nt<W;nt++)q[nt]=0}function y(q){S(q,0)}function S(q,nt){let W=r.newAttributes,tt=r.enabledAttributes,k=r.attributeDivisors;W[q]=1,tt[q]===0&&(n.enableVertexAttribArray(q),tt[q]=1),k[q]!==nt&&(n.vertexAttribDivisor(q,nt),k[q]=nt)}function N(){let q=r.newAttributes,nt=r.enabledAttributes;for(let W=0,tt=nt.length;W<tt;W++)nt[W]!==q[W]&&(n.disableVertexAttribArray(W),nt[W]=0)}function U(q,nt,W,tt,k,K,H){H===!0?n.vertexAttribIPointer(q,nt,W,k,K):n.vertexAttribPointer(q,nt,W,tt,k,K)}function P(q,nt,W,tt){R();let k=tt.attributes,K=W.getAttributes(),H=nt.defaultAttributeValues;for(let st in K){let Y=K[st];if(Y.location>=0){let at=k[st];if(at===void 0&&(st==="instanceMatrix"&&q.instanceMatrix&&(at=q.instanceMatrix),st==="instanceColor"&&q.instanceColor&&(at=q.instanceColor)),at!==void 0){let gt=at.normalized,bt=at.itemSize,Jt=t.get(at);if(Jt===void 0)continue;let ut=Jt.buffer,zt=Jt.type,qt=Jt.bytesPerElement,le=zt===n.INT||zt===n.UNSIGNED_INT||at.gpuType===rc;if(at.isInterleavedBufferAttribute){let Ht=at.data,se=Ht.isInterleavedBuffer===!0?Ht.stride:Ht.itemSize,$e=at.offset;if(Ht.isInstancedInterleavedBuffer||Ht.isInstancedBufferAttribute){for(let oe=0;oe<Y.locationSize;oe++)S(Y.location+oe,Ht.meshPerAttribute);q.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let oe=0;oe<Y.locationSize;oe++)y(Y.location+oe);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let oe=0;oe<Y.locationSize;oe++)U(Y.location+oe,bt/Y.locationSize,zt,gt,se*qt,($e+bt/Y.locationSize*oe)*qt,le)}else{if(at.isInstancedBufferAttribute){for(let Ht=0;Ht<Y.locationSize;Ht++)S(Y.location+Ht,at.meshPerAttribute);q.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ht=0;Ht<Y.locationSize;Ht++)y(Y.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let Ht=0;Ht<Y.locationSize;Ht++)U(Y.location+Ht,bt/Y.locationSize,zt,gt,bt*qt,bt/Y.locationSize*Ht*qt,le)}}else if(H!==void 0){let gt=H[st];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(Y.location,gt);break;case 3:n.vertexAttrib3fv(Y.location,gt);break;case 4:n.vertexAttrib4fv(Y.location,gt);break;default:n.vertexAttrib1fv(Y.location,gt)}}}}N()}function O(){Z();for(let q in i){let nt=i[q];for(let W in nt){let tt=nt[W];for(let k in tt){let K=tt[k];for(let H in K)f(K[H].object),delete K[H];delete tt[k]}}delete i[q]}}function D(q){if(i[q.id]===void 0)return;let nt=i[q.id];for(let W in nt){let tt=nt[W];for(let k in tt){let K=tt[k];for(let H in K)f(K[H].object),delete K[H];delete tt[k]}}delete i[q.id]}function M(q){for(let nt in i){let W=i[nt];for(let tt in W){let k=W[tt];if(k[q.id]===void 0)continue;let K=k[q.id];for(let H in K)f(K[H].object),delete K[H];delete k[q.id]}}}function I(q){for(let nt in i){let W=i[nt],tt=q.isInstancedMesh===!0?q.id:0,k=W[tt];if(k!==void 0){for(let K in k){let H=k[K];for(let st in H)f(H[st].object),delete H[st];delete k[K]}delete W[tt],Object.keys(W).length===0&&delete i[nt]}}}function Z(){z(),a=!0,r!==s&&(r=s,u(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Z,resetDefaultState:z,dispose:O,releaseStatesOfGeometry:D,releaseStatesOfObject:I,releaseStatesOfProgram:M,initAttributes:R,enableAttribute:y,disableUnusedAttributes:N}}function Vx(n,t,e){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),e.update(u,i,1)}function a(h,u,f){f!==0&&(n.drawArraysInstanced(i,h,u,f),e.update(u,i,f))}function l(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];e.update(m,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Gx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==zi&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){let I=M===Bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==ti&&M!==Mi&&!I&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=h(u);f!==u&&(_e("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),S=n.getParameter(n.MAX_VERTEX_ATTRIBS),N=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),U=n.getParameter(n.MAX_VARYING_VECTORS),P=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=n.getParameter(n.MAX_SAMPLES),D=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:N,maxVaryings:U,maxFragmentUniforms:P,maxSamples:O,samples:D}}function Hx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Fi,l=new be,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let x=g.length!==0||m||i!==0||s;return s=m,i=g.length,x},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,m){e=f(g,m,0)},this.setState=function(g,m,x){let b=g.clippingPlanes,R=g.clipIntersection,y=g.clipShadows,S=n.get(g);if(!s||b===null||b.length===0||r&&!y)r?f(null):u();else{let N=r?0:i,U=N*4,P=S.clippingState||null;h.value=P,P=f(b,m,U,x);for(let O=0;O!==U;++O)P[O]=e[O];S.clippingState=P,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=N}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(g,m,x,b){let R=g!==null?g.length:0,y=null;if(R!==0){if(y=h.value,b!==!0||y===null){let S=x+R*4,N=m.matrixWorldInverse;l.getNormalMatrix(N),(y===null||y.length<S)&&(y=new Float32Array(S));for(let U=0,P=x;U!==R;++U,P+=4)a.copy(g[U]).applyMatrix4(N,l),a.normal.toArray(y,P),y[P+3]=a.constant}h.value=y,h.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,y}}var Np=256,Wx=3,Xx=20,tm=256,em=16,qx=3,Yx=new $,Zx=new Ae,ca=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:l=Yx}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let g=h.autoClear,m=h.autoClearColor,x=h.autoClearDepth,b=h.autoClearStencil,R=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,R===null&&(t.background=h.getClearColor(Zx));let y=new sa(i,s,f);return y.position.copy(l),y.update(h,t),h.autoClear=g,h.autoClearColor=m,h.autoClearDepth=x,h.autoClearStencil=b,t.background=R,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Np,Gc(t))}_fromTexture(t,e){t.mapping===Ms||t.mapping===Xs?this._setSize(t.image.length===0?Np:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qc(t,!1,!1),i=Math.log2(t)-Wx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$x(),this._integrationMaterial=Jx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/em);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-qx)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(e)+.5*Math.log2(6/(tm*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function $x(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tm}u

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
	`)}function Jx(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:em}},`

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
	`)}function Kx(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xx}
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
	`)}function Qx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(m,x=!1){return m==null?null:x?a(m):r(m)}function r(m){if(m&&m.isTexture){let x=m.mapping;if(x===fo||x===po)if(t.has(m)){let b=t.get(m).texture;return l(b,m.mapping)}else{let b=m.image;if(b&&b.height>0){let R=new bo(b.height);return R.fromEquirectangularTexture(n,m),t.set(m,R),m.addEventListener("dispose",u),l(R.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let x=m.mapping,b=x===fo||x===po,R=x===Ms||x===Xs;if(b||R){let y=e.get(m),S=y!==void 0?y.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==S)return i===null&&(i=new ca(n)),y=b?i.fromEquirectangular(m,y):i.fromCubemap(m,y),y.texture.pmremVersion=m.pmremVersion,e.set(m,y),y.texture;if(y!==void 0)return y.texture;{let N=m.image;return b&&N&&N.height>0||R&&N&&h(N)?(i===null&&(i=new ca(n)),y=b?i.fromEquirectangular(m):i.fromCubemap(m),y.texture.pmremVersion=m.pmremVersion,e.set(m,y),m.addEventListener("dispose",f),y.texture):null}}}return m}function l(m,x){return x===fo?m.mapping=Ms:x===po&&(m.mapping=Xs),m}function h(m){let x=0,b=6;for(let R=0;R<b;R++)m[R]!==void 0&&x++;return x===b}function u(m){let x=m.target;x.removeEventListener("dispose",u);let b=t.get(x);b!==void 0&&(t.delete(x),b.dispose())}function f(m){let x=m.target;x.removeEventListener("dispose",f);let b=e.get(x);b!==void 0&&(e.delete(x),b.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function jx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&vi("WebGLRenderer: "+i+" extension not supported."),s}}}function ty(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(b=>delete s[b]);function l(b){h(b.target)}function h(b){b.index!==null&&t.remove(b.index);for(let y in b.attributes)t.remove(b.attributes[y]);b.removeEventListener("dispose",l),delete s[b.id],a.unregister(b);let R=r.get(b);R&&(t.remove(R),r.delete(b)),i.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,e.memory.geometries--}function u(b,R){return s[R.id]!==void 0||(R.addEventListener("dispose",l),s[R.id]=new WeakRef(R),a.register(R,R.id,R),e.memory.geometries++),R}function f(b){let R=b.attributes;for(let y in R)t.update(R[y],n.ARRAY_BUFFER)}function g(b){let R=b.index,y=b.attributes.position,S=0;if(y===void 0)return;let N=R!==null?R.count:y.count-1,U=y.count>=65535?Ya:qa,P=new U(Math.ceil(N/3)*6,1),O=P.array;if(R!==null){let M=R.array;S=R.version;for(let I=0,Z=0;I<N;I+=3){let z=M[I+0],q=M[I+1],nt=M[I+2];O[Z++]=z,O[Z++]=q,O[Z++]=q,O[Z++]=nt,O[Z++]=nt,O[Z++]=z}}else{S=y.version;for(let M=0,I=0;M<N;M+=3){let Z=M+0,z=M+1,q=M+2;O[I++]=Z,O[I++]=z,O[I++]=z,O[I++]=q,O[I++]=q,O[I++]=Z}}P.version=S;let D=r.get(b);D&&t.remove(D),r.set(b,P)}function m(b){let R=r.get(b);if(R){let y=b.index;y!==null&&R.version<y.version&&g(b)}else g(b);return r.get(b)}function x(){for(let b in s){let R=s[b].deref();R!==void 0&&h(R)}}return{get:u,update:f,getWireframeAttribute:m,dispose:x}}function ey(n,t,e){let i;function s(g){i=g}let r,a;function l(g){r=g.type,a=g.bytesPerElement}function h(g,m){n.drawElements(i,m,r,g*a),e.update(m,i,1)}function u(g,m,x){x!==0&&(n.drawElementsInstanced(i,m,r,g*a,x),e.update(m,i,x))}function f(g,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,g,0,x);let R=0;for(let y=0;y<x;y++)R+=m[y];e.update(R,i,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function ny(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function iy(n,t,e){let i=new WeakMap,s=new tn;function r(a,l,h){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=f!==void 0?f.length:0,m=i.get(l);if(m===void 0||m.count!==g){let Z=function(){M.dispose(),i.delete(l),l.removeEventListener("dispose",Z)};m!==void 0&&m.texture.dispose();let x=l.morphAttributes.position!==void 0,b=l.morphAttributes.normal!==void 0,R=l.morphAttributes.color!==void 0,y=l.morphAttributes.position||[],S=l.morphAttributes.normal||[],N=l.morphAttributes.color||[],U=0;x===!0&&(U=1),b===!0&&(U=2),R===!0&&(U=3);let P=l.attributes.position.count*U,O=1;P>t.maxTextureSize&&(O=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let D=new Float32Array(P*O*4*g),M=new Ha(D,P,O,g);M.type=Mi,M.needsUpdate=!0;let I=U*4;for(let z=0;z<g;z++){let q=y[z],nt=S[z],W=N[z],tt=P*O*4*z;for(let k=0;k<q.count;k++){let K=k*I;x===!0&&(s.fromBufferAttribute(q,k),D[tt+K+0]=s.x,D[tt+K+1]=s.y,D[tt+K+2]=s.z,D[tt+K+3]=0),b===!0&&(s.fromBufferAttribute(nt,k),D[tt+K+4]=s.x,D[tt+K+5]=s.y,D[tt+K+6]=s.z,D[tt+K+7]=0),R===!0&&(s.fromBufferAttribute(W,k),D[tt+K+8]=s.x,D[tt+K+9]=s.y,D[tt+K+10]=s.z,D[tt+K+11]=W.itemSize===4?s.w:1)}}m={count:g,texture:M,size:new Xt(P,O)},i.set(l,m),l.addEventListener("dispose",Z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let x=0;for(let R=0;R<u.length;R++)x+=u[R];let b=l.morphTargetsRelative?1:1-x;h.getUniforms().setValue(n,"morphTargetBaseInfluence",b),h.getUniforms().setValue(n,"morphTargetInfluences",u)}h.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function sy(n,t,e,i,s){let r=new WeakMap;function a(u){let f=s.render.frame,g=u.geometry,m=t.get(u,g);if(r.get(m)!==f&&(t.update(m),r.set(m,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==f&&(e.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,n.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==f&&(x.update(),r.set(x,f))}return m}function l(){r=new WeakMap}function h(u){let f=u.target;f.removeEventListener("dispose",h),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var ry={[Eu]:"LINEAR_TONE_MAPPING",[Ru]:"REINHARD_TONE_MAPPING",[Cu]:"CINEON_TONE_MAPPING",[Pu]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Du]:"NEUTRAL_TONE_MAPPING",[Iu]:"CUSTOM_TONE_MAPPING"};function ay(n,t,e,i,s,r){let a=new ci(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,f=new vs;f.setAttribute("position",new Kn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Kn([0,2,0,0,2,0],2));let g=new Vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new jn(f,g),x=new co(-1,1,1,-1,0,1),b=null,R=null,y=!1,S,N=null,U=[],P=!1,O=performance.now();this.setSize=function(D,M){a.setSize(D,M),l!==null&&l.setSize(D,M),h!==null&&h.setSize(D,M);for(let I=0;I<U.length;I++){let Z=U[I];Z.setSize&&Z.setSize(D,M)}},this.setEffects=function(D){U=D,P=U.length>0&&U[0].isRenderPass===!0;let M=a.width,I=a.height;U.length>0&&l===null&&(l=new ci(M,I,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),h=new ci(M,I,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));let Z=s===!0&&U.some(z=>z.needsDepthTexture===!0);Z!==(a.depthTexture!==null)&&(Z===!0&&u===null&&(u=new ys(M,I),r===!0&&(u.format=Ki,u.type=_r)),a.dispose(),a.depthTexture=Z?u:null,a.resolveDepthBuffer=Z,a.storeMultisampledDepthBuffer=Z);for(let z=0;z<U.length;z++){let q=U[z];q.setSize&&q.setSize(M,I),Z&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(u)}},this.begin=function(D,M){if(y||D.toneMapping===yi&&U.length===0)return!1;if(N=M,M!==null){let I=M.width,Z=M.height;(a.width!==I||a.height!==Z)&&this.setSize(I,Z)}return P===!1&&D.setRenderTarget(a),S=D.toneMapping,D.toneMapping=yi,!0},this.hasRenderPass=function(){return P},this.end=function(D){D.toneMapping=S,y=!0;let M=performance.now(),I=(M-O)/1e3;O=M;let Z=a,z=l;for(let q=0;q<U.length;q++){let nt=U[q];nt.enabled!==!1&&(nt.render(D,z,Z,I),nt.needsSwap!==!1&&(Z=z,z=z===l?h:l))}if(b!==D.outputColorSpace||R!==D.toneMapping){b=D.outputColorSpace,R=D.toneMapping,g.defines={},ze.getTransfer(b)===Ze&&(g.defines.SRGB_TRANSFER="");let q=ry[R];q&&(g.defines[q]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=Z.texture,D.setRenderTarget(N),D.render(m,x),N=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),f.dispose(),g.dispose()}}var nm=new Qn,im=new ys(1,1),sm=new $a(1),rm=new Ha,am=new Il,om=new Za,Up=[],Fp=[],Op=new Float32Array(16),Bp=new Float32Array(9),zp=new Float32Array(4);function ua(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function wn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function An(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zc(n,t){let e=Fp[t];e===void 0&&(e=new Int32Array(t),Fp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function oy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2fv(this.addr,t),An(e,t)}}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;n.uniform3fv(this.addr,t),An(e,t)}}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4fv(this.addr,t),An(e,t)}}function uy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(wn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(wn(e,i))return;zp.set(i),n.uniformMatrix2fv(this.addr,!1,zp),An(e,i)}}function dy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(wn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(wn(e,i))return;Bp.set(i),n.uniformMatrix3fv(this.addr,!1,Bp),An(e,i)}}function fy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(wn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(wn(e,i))return;Op.set(i),n.uniformMatrix4fv(this.addr,!1,Op),An(e,i)}}function py(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2iv(this.addr,t),An(e,t)}}function gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;n.uniform3iv(this.addr,t),An(e,t)}}function _y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4iv(this.addr,t),An(e,t)}}function vy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;n.uniform2uiv(this.addr,t),An(e,t)}}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;n.uniform3uiv(this.addr,t),An(e,t)}}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;n.uniform4uiv(this.addr,t),An(e,t)}}function $c(n){return n.version===0&&(n.compareFunction=Xu,n.needsUpdate=!0),n}function Sy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=$c(im):r=nm,e.setTexture2D(t||r,s)}function by(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||am,s)}function Ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=$c(sm):r=om,e.setTextureCube(t||r,s)}function wy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||rm,s)}function Ay(n){switch(n){case 5126:return oy;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return dy;case 35676:return fy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return _y;case 5125:return vy;case 36294:return xy;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return wy}}function Ey(n,t){n.uniform1fv(this.addr,t)}function Ry(n,t){let e=ua(t,this.size,2);n.uniform2fv(this.addr,e)}function Cy(n,t){let e=ua(t,this.size,3);n.uniform3fv(this.addr,e)}function Py(n,t){let e=ua(t,this.size,4);n.uniform4fv(this.addr,e)}function Iy(n,t){let e=ua(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ly(n,t){let e=ua(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Dy(n,t){let e=ua(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ny(n,t){n.uniform1iv(this.addr,t)}function Uy(n,t){n.uniform2iv(this.addr,t)}function Fy(n,t){n.uniform3iv(this.addr,t)}function Oy(n,t){n.uniform4iv(this.addr,t)}function By(n,t){n.uniform1uiv(this.addr,t)}function zy(n,t){n.uniform2uiv(this.addr,t)}function ky(n,t){n.uniform3uiv(this.addr,t)}function Vy(n,t){n.uniform4uiv(this.addr,t)}function Gy(n,t,e){let i=this.cache,s=t.length,r=Zc(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=$c(im):a=nm;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Hy(n,t,e){let i=this.cache,s=t.length,r=Zc(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||am,r[a])}function Wy(n,t,e){let i=this.cache,s=t.length,r=Zc(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=$c(sm):a=om;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function Xy(n,t,e){let i=this.cache,s=t.length,r=Zc(e,s);wn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rm,r[a])}function qy(n){switch(n){case 5126:return Ey;case 35664:return Ry;case 35665:return Cy;case 35666:return Py;case 35674:return Iy;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Uy;case 35668:case 35672:return Fy;case 35669:case 35673:return Oy;case 5125:return By;case 36294:return zy;case 36295:return ky;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}var id=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ay(e.type)}},sd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qy(e.type)}},rd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},td=/(\w+)(\])?(\[|\.)?/g;function kp(n,t){n.seq.push(t),n.map[t.id]=t}function Yy(n,t,e){let i=n.name,s=i.length;for(td.lastIndex=0;;){let r=td.exec(i),a=td.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){kp(e,u===void 0?new id(l,n,t):new sd(l,n,t));break}else{let g=e.map[l];g===void 0&&(g=new rd(l),kp(e,g)),e=g}}}var la=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),h=t.getUniformLocation(e,l.name);Yy(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],h=i[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Vp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Zy=37297,$y=0;function Jy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var Gp=new be;function Ky(n){ze._getMatrix(Gp,ze.workingColorSpace,n);let t=`mat3( ${Gp.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(n)){case Va:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Hp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Jy(n.getShaderSource(t),l)}else return r}function Qy(n,t){let e=Ky(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jy={[Eu]:"Linear",[Ru]:"Reinhard",[Cu]:"Cineon",[Pu]:"ACESFilmic",[Lu]:"AgX",[Du]:"Neutral",[Iu]:"Custom"};function tM(n,t){let e=jy[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new $;function eM(){ze.getLuminanceCoefficients(Wc);let n=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function iM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function So(n){return n!==""}function Wp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(n){return n.replace(rM,aM)}function aM(n,t){let e=Ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ad(e)}var oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qp(n){return n.replace(oM,lM)}function lM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var cM={[uo]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function hM(n){return cM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uM={[Xs]:"ENVMAP_MODE_REFRACTION"};function dM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":uM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fM={[Au]:"ENVMAP_BLENDING_MULTIPLY",[op]:"ENVMAP_BLENDING_MIX",[lp]:"ENVMAP_BLENDING_ADD"};function pM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":fM[n.combine]||"ENVMAP_BLENDING_NONE"}function mM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,h=hM(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=dM(e),g=pM(e),m=nM(e),x=iM(r),b=s.createProgram(),R,y,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(R=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(So).join(`
`),R.length>0&&(R+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(So).join(`
`),y.length>0&&(y+=`
`)):(R=[Yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),y=[Yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Ne.tonemapping_pars_fragment:"",e.toneMapping!==yi?tM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Qy("linearToOutputTexel",e.outputColorSpace),eM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),a=ad(a),a=Wp(a,e),a=Xp(a,e),l=ad(l),l=Wp(l,e),l=Xp(l,e),a=qp(a),l=qp(l),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,R=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,y=["#define varying in",e.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let N=S+R+a,U=S+y+l,P=Vp(s,s.VERTEX_SHADER,N),O=Vp(s,s.FRAGMENT_SHADER,U);s.attachShader(b,P),s.attachShader(b,O),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function D(z){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(b)||"",nt=s.getShaderInfoLog(P)||"",W=s.getShaderInfoLog(O)||"",tt=q.trim(),k=nt.trim(),K=W.trim(),H=!0,st=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,P,O);else{let Y=Hp(s,P,"vertex"),at=Hp(s,O,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+tt+`
`+Y+`
`+at)}else tt!==""?_e("WebGLProgram: Program Info Log:",tt):(k===""||K==="")&&(st=!1);st&&(z.diagnostics={runnable:H,programLog:tt,vertexShader:{log:k,prefix:R},fragmentShader:{log:K,prefix:y}})}s.deleteShader(P),s.deleteShader(O),M=new la(s,b),I=sM(s,b)}let M;this.getUniforms=function(){return M===void 0&&D(this),M};let I;this.getAttributes=function(){return I===void 0&&D(this),I};let Z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=s.getProgramParameter(b,Zy)),Z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$y++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=P,this.fragmentShader=O,this}var gM=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ld(t),e.set(t,i)),i}},ld=class{constructor(t){this.id=gM++,this.code=t,this.usedTimes=0}};function _M(n){return n===qs||n===xo||n===yo}function vM(n,t,e,i,s,r){let a=new Wa,l=new od,h=new Set,u=[],f=new Map,g=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return h.add(M),M===0?"uv":`uv${M}`}function b(M,I,Z,z,q,nt){let W=z.fog,tt=q.geometry,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,K=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,H=t.get(M.envMap||k,K),st=m[M.type],Y=i.precision;M.precision!==null&&(Y=i.getMaxPrecision(M.precision),Y!==M.precision&&_e("WebGLProgram.getParameters:",M.precision,"not supported, using",Y,"instead."));let at=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,gt=at!==void 0?at.length:0,bt=0;tt.morphAttributes.position!==void 0&&(bt=1),tt.morphAttributes.normal!==void 0&&(bt=2),tt.morphAttributes.color!==void 0&&(bt=3);let Jt,ut,zt,qt;if(st){let Wt=ji[st];Jt=Wt.vertexShader,ut=Wt.fragmentShader}else{Jt=M.vertexShader,ut=M.fragmentShader;let Wt=l.getVertexShaderStage(M),ye=l.getFragmentShaderStage(M);l.update(M,Wt,ye),zt=Wt.id,qt=ye.id}let le=n.getRenderTarget(),Ht=n.state.buffers.depth.getReversed(),se=q.isInstancedMesh===!0,$e=q.isBatchedMesh===!0,oe=!!M.map,ve=!!M.matcap,de=!!H,mt=de&&H.isPMREMTexture===!0,Ft=!!M.aoMap,Lt=!!M.lightMap,Qt=!!M.bumpMap&&M.wireframe===!1,kt=!!M.normalMap,xe=!!M.displacementMap,re=!!M.emissiveMap,Ie=!!M.metalnessMap,Ee=!!M.roughnessMap,ke=M.anisotropy>0,V=M.clearcoat>0,hn=M.diffuseRoughness>0,Re=M.dispersion>0,We=M.retroreflectivity>0,Ot=M.iridescence>0,sn=M.sheen>0,ce=M.transmission>0,ge=ke&&!!M.anisotropyMap,L=V&&!!M.clearcoatMap,w=V&&!!M.clearcoatNormalMap,j=V&&!!M.clearcoatRoughnessMap,_t=hn&&!!M.diffuseRoughnessMap,ft=Ot&&!!M.iridescenceMap,Ut=Ot&&!!M.iridescenceThicknessMap,wt=sn&&!!M.sheenColorMap,ot=sn&&!!M.sheenRoughnessMap,lt=!!M.specularMap,Rt=!!M.specularColorMap,ee=!!M.specularIntensityMap,B=ce&&!!M.transmissionMap,dt=ce&&!!M.thicknessMap,xt=!!M.gradientMap,Pt=!!M.alphaMap,Bt=M.alphaTest>0,Gt=!!M.alphaHash,he=!!M.extensions,vt=yi;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(vt=n.toneMapping);let Te=mt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,jt={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:Jt,fragmentShader:ut,defines:M.defines,customVertexShaderID:zt,customFragmentShaderID:qt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:Y,batching:$e,batchingColor:$e&&q._colorsTexture!==null,instancing:se,instancingColor:se&&q.instanceColor!==null,instancingMorph:se&&q.morphTexture!==null,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:oe,matcap:ve,envMap:de,envMapMode:de&&H.mapping,envMapPMREM:mt,envMapMaxLod:mt?Te.length-1:null,envMapSize:mt?Te[0].width:null,aoMap:Ft,lightMap:Lt,bumpMap:Qt,normalMap:kt,displacementMap:xe,emissiveMap:re,normalMapObjectSpace:kt&&M.normalMapType===up,normalMapTangentSpace:kt&&M.normalMapType===Vc,packedNormalMap:kt&&M.normalMapType===Vc&&_M(M.normalMap.format),metalnessMap:Ie,roughnessMap:Ee,anisotropy:ke,anisotropyMap:ge,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:hn,diffuseRoughnessMap:_t,dispersion:Re,retroreflection:We,iridescence:Ot,iridescenceMap:ft,iridescenceThicknessMap:Ut,sheen:sn,sheenColorMap:wt,sheenRoughnessMap:ot,specularMap:lt,specularColorMap:Rt,specularIntensityMap:ee,transmission:ce,transmissionMap:B,thicknessMap:dt,gradientMap:xt,opaque:M.transparent===!1&&M.blending===ra&&M.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Bt,alphaHash:Gt,combine:M.combine,mapUv:oe&&x(M.map.channel),aoMapUv:Ft&&x(M.aoMap.channel),lightMapUv:Lt&&x(M.lightMap.channel),bumpMapUv:Qt&&x(M.bumpMap.channel),normalMapUv:kt&&x(M.normalMap.channel),displacementMapUv:xe&&x(M.displacementMap.channel),emissiveMapUv:re&&x(M.emissiveMap.channel),metalnessMapUv:Ie&&x(M.metalnessMap.channel),roughnessMapUv:Ee&&x(M.roughnessMap.channel),anisotropyMapUv:ge&&x(M.anisotropyMap.channel),clearcoatMapUv:L&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:w&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&x(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&x(M.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:ot&&x(M.sheenRoughnessMap.channel),specularMapUv:lt&&x(M.specularMap.channel),specularColorMapUv:Rt&&x(M.specularColorMap.channel),specularIntensityMapUv:ee&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:dt&&x(M.thicknessMap.channel),alphaMapUv:Pt&&x(M.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(kt||ke),vertexNormals:!!tt.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!tt.attributes.uv&&(oe||Pt),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||tt.attributes.normal===void 0&&kt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Ht,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:tt.attributes.position!==void 0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:bt,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbeGrids:nt.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&Z.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:oe&&M.map.isVideoTexture===!0&&ze.getTransfer(M.map.colorSpace)===Ze,decodeVideoTextureEmissive:re&&M.emissiveMap.isVideoTexture===!0&&ze.getTransfer(M.emissiveMap.colorSpace)===Ze,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xi,flipSided:M.side===Hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:he&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&M.extensions.multiDraw===!0||$e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return jt.vertexUv1s=h.has(1),jt.vertexUv2s=h.has(2),jt.vertexUv3s=h.has(3),h.clear(),jt}function R(M){let I=[];if(M.shaderID?I.push(M.shaderID):(I.push(M.customVertexShaderID),I.push(M.customFragmentShaderID)),M.defines!==void 0)for(let Z in M.defines)I.push(Z),I.push(M.defines[Z]);return M.isRawShaderMaterial===!1&&(y(I,M),S(I,M)),I.push(M.customProgramCacheKey),I.join()}function y(M,I){M.push(I.precision),M.push(I.outputColorSpace),M.push(I.envMapMode),M.push(I.envMapPMREM),M.push(I.envMapMaxLod),M.push(I.envMapSize),M.push(I.mapUv),M.push(I.alphaMapUv),M.push(I.lightMapUv),M.push(I.aoMapUv),M.push(I.bumpMapUv),M.push(I.normalMapUv),M.push(I.displacementMapUv),M.push(I.emissiveMapUv),M.push(I.metalnessMapUv),M.push(I.roughnessMapUv),M.push(I.anisotropyMapUv),M.push(I.clearcoatMapUv),M.push(I.clearcoatNormalMapUv),M.push(I.clearcoatRoughnessMapUv),M.push(I.diffuseRoughnessMapUv),M.push(I.iridescenceMapUv),M.push(I.iridescenceThicknessMapUv),M.push(I.sheenColorMapUv),M.push(I.sheenRoughnessMapUv),M.push(I.specularMapUv),M.push(I.specularColorMapUv),M.push(I.specularIntensityMapUv),M.push(I.transmissionMapUv),M.push(I.thicknessMapUv),M.push(I.combine),M.push(I.fogExp2),M.push(I.sizeAttenuation),M.push(I.morphTargetsCount),M.push(I.numSunLights),M.push(I.numDirLights),M.push(I.numPointLights),M.push(I.numSpotLights),M.push(I.numSpotLightMaps),M.push(I.numHemiLights),M.push(I.numRectAreaLights),M.push(I.numSunLightShadows),M.push(I.numDirLightShadows),M.push(I.numPointLightShadows),M.push(I.numSpotLightShadows),M.push(I.numSpotLightShadowsWithMaps),M.push(I.numLightProbeGrids),M.push(I.shadowMapType),M.push(I.toneMapping),M.push(I.numClippingPlanes),M.push(I.numClipIntersection),M.push(I.depthPacking)}function S(M,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.diffuseRoughness&&a.enable(25),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function N(M){let I=m[M.type],Z;if(I){let z=ji[I];Z=Rp.clone(z.uniforms)}else Z=M.uniforms;return Z}function U(M,I){let Z=f.get(I);return Z!==void 0?++Z.usedTimes:(Z=new mM(n,I,M,s),u.push(Z),f.set(I,Z)),Z}function P(M){if(--M.usedTimes===0){let I=u.indexOf(M);u[I]=u[u.length-1],u.pop(),f.delete(M.cacheKey),M.destroy()}}function O(M){l.remove(M)}function D(){l.dispose()}return{getParameters:b,getProgramCacheKey:R,getUniforms:N,acquireProgram:U,releaseProgram:P,releaseShaderCache:O,programs:u,dispose:D}}function xM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,h){n.get(a)[l]=h}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function yM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Zp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function $p(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(m){let x=0;return m.isInstancedMesh&&(x+=2),m.isSkinnedMesh&&(x+=1),x}function l(m,x,b,R,y,S){let N=n[t];return N===void 0?(N={id:m.id,object:m,geometry:x,material:b,materialVariant:a(m),groupOrder:R,renderOrder:m.renderOrder,z:y,group:S},n[t]=N):(N.id=m.id,N.object=m,N.geometry=x,N.material=b,N.materialVariant=a(m),N.groupOrder=R,N.renderOrder=m.renderOrder,N.z=y,N.group=S),t++,N}function h(m,x,b,R,y,S,N){N.reversedDepth===!0&&(y=-y);let U=l(m,x,b,R,y,S);b.transmission>0?i.push(U):b.transparent===!0?s.push(U):e.push(U)}function u(m,x,b,R,y,S){let N=l(m,x,b,R,y,S);b.transmission>0?i.unshift(N):b.transparent===!0?s.unshift(N):e.unshift(N)}function f(m,x){e.length>1&&e.sort(m||yM),i.length>1&&i.sort(x||Zp),s.length>1&&s.sort(x||Zp)}function g(){for(let m=t,x=n.length;m<x;m++){let b=n[m];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:h,unshift:u,finish:g,sort:f}}function MM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new $p,n.set(i,[a])):s>=r.length?(a=new $p,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function SM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Ae};break;case"SpotLight":e={position:new $,direction:new $,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":e={color:new Ae,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function bM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var TM=0;function wM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function AM(n){let t=new SM,e=bM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new on,a=new on;function l(u){let f=0,g=0,m=0,x=0,b=0,R=0,y=0,S=0,N=0,U=0,P=0,O=0,D=0,M=0,I=0,Z=0;u.sort(wM);for(let q=0,nt=u.length;q<nt;q++){let W=u[q],tt=W.color,k=W.intensity,K=W.distance,H=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===qs?H=W.shadow.map.texture:H=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)f+=tt.r*k,g+=tt.g*k,m+=tt.b*k;else if(W.isSunLight){let st=t.get(W);if(st.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let Y=W.shadow,at=e.get(W);at.shadowIntensity=Y.intensity,at.shadowBias=Y.bias,at.shadowNormalBias=Y.normalBias,at.shadowRadius=Y.radius,at.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[b]=at,i.sunShadowMap[b]=H;let gt=Y.getViewportCount();for(let bt=0;bt<gt;bt++)i.sunShadowMatrix[R+bt]=Y.getMatrix(bt),i.sunShadowCascade[R+bt]=Y._cascadeData[bt];R+=gt,b++}i.sun[x]=st,x++}else if(W.isDirectionalLight){let st=t.get(W);if(st.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let Y=W.shadow,at=e.get(W);at.shadowIntensity=Y.intensity,at.shadowBias=Y.bias,at.shadowNormalBias=Y.normalBias,at.shadowRadius=Y.radius,at.shadowMapSize=Y.mapSize,i.directionalShadow[y]=at,i.directionalShadowMap[y]=H,i.directionalShadowMatrix[y]=W.shadow.matrix,O++}i.directional[y]=st,y++}else if(W.isSpotLight){let st=t.get(W);st.position.setFromMatrixPosition(W.matrixWorld),st.color.copy(tt).multiplyScalar(k),st.distance=K,st.coneCos=Math.cos(W.angle),st.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),st.decay=W.decay,i.spot[N]=st;let Y=W.shadow;if(W.map&&(i.spotLightMap[I]=W.map,I++,Y.updateMatrices(W),W.castShadow&&Z++),i.spotLightMatrix[N]=Y.matrix,W.castShadow){let at=e.get(W);at.shadowIntensity=Y.intensity,at.shadowBias=Y.bias,at.shadowNormalBias=Y.normalBias,at.shadowRadius=Y.radius,at.shadowMapSize=Y.mapSize,i.spotShadow[N]=at,i.spotShadowMap[N]=H,M++}N++}else if(W.isRectAreaLight){let st=t.get(W);st.color.copy(tt).multiplyScalar(k),st.halfWidth.set(W.width*.5,0,0),st.halfHeight.set(0,W.height*.5,0),i.rectArea[U]=st,U++}else if(W.isPointLight){let st=t.get(W);if(st.color.copy(W.color).multiplyScalar(W.intensity),st.distance=W.distance,st.decay=W.decay,W.castShadow){let Y=W.shadow,at=e.get(W);at.shadowIntensity=Y.intensity,at.shadowBias=Y.bias,at.shadowNormalBias=Y.normalBias,at.shadowRadius=Y.radius,at.shadowMapSize=Y.mapSize,at.shadowCameraNear=Y.camera.near,at.shadowCameraFar=Y.camera.far,i.pointShadow[S]=at,i.pointShadowMap[S]=H,i.pointShadowMatrix[S]=W.shadow.matrix,D++}i.point[S]=st,S++}else if(W.isHemisphereLight){let st=t.get(W);st.skyColor.copy(W.color).multiplyScalar(k),st.groundColor.copy(W.groundColor).multiplyScalar(k),i.hemi[P]=st,P++}}U>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=$t.LTC_FLOAT_1,i.rectAreaLTC2=$t.LTC_FLOAT_2):(i.rectAreaLTC1=$t.LTC_HALF_1,i.rectAreaLTC2=$t.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=g,i.ambient[2]=m;let z=i.hash;(z.sunLength!==x||z.directionalLength!==y||z.pointLength!==S||z.spotLength!==N||z.rectAreaLength!==U||z.hemiLength!==P||z.numSunShadows!==b||z.numDirectionalShadows!==O||z.numPointShadows!==D||z.numSpotShadows!==M||z.numSpotMaps!==I)&&(i.sun.length=x,i.directional.length=y,i.spot.length=N,i.rectArea.length=U,i.point.length=S,i.hemi.length=P,i.sunShadow.length=b,i.sunShadowMap.length=b,i.sunShadowMatrix.length=R,i.sunShadowCascade.length=R,i.directionalShadow.length=O,i.directionalShadowMap.length=O,i.directionalShadowMatrix.length=O,i.pointShadow.length=D,i.pointShadowMap.length=D,i.pointShadowMatrix.length=D,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+I-Z,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=Z,z.sunLength=x,z.directionalLength=y,z.pointLength=S,z.spotLength=N,z.rectAreaLength=U,z.hemiLength=P,z.numSunShadows=b,z.numDirectionalShadows=O,z.numPointShadows=D,z.numSpotShadows=M,z.numSpotMaps=I,i.version=TM++)}function h(u,f){let g=0,m=0,x=0,b=0,R=0,y=0,S=f.matrixWorldInverse;for(let N=0,U=u.length;N<U;N++){let P=u[N];if(P.isSunLight){let O=i.sun[g];O.direction.setFromMatrixPosition(P.matrixWorld),O.direction.transformDirection(S),g++}else if(P.isDirectionalLight){let O=i.directional[m];O.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(S),m++}else if(P.isSpotLight){let O=i.spot[b];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(S),O.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(S),b++}else if(P.isRectAreaLight){let O=i.rectArea[R];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(S),a.identity(),r.copy(P.matrixWorld),r.premultiply(S),a.extractRotation(r),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),O.halfWidth.applyMatrix4(a),O.halfHeight.applyMatrix4(a),R++}else if(P.isPointLight){let O=i.point[x];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(S),x++}else if(P.isHemisphereLight){let O=i.hemi[y];O.direction.setFromMatrixPosition(P.matrixWorld),O.direction.transformDirection(S),y++}}}return{setup:l,setupView:h,state:i}}function Jp(n){let t=new AM(n),e=[],i=[],s=[];function r(g){f.camera=g,e.length=0,i.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function l(g){i.push(g)}function h(){t.setup(e),s.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function u(g){t.setupView(e,g)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function EM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Jp(n),t.set(s,[l])):r>=a.length?(l=new Jp(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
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
}`,PM=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],IM=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Kp=new on,Mo=new $,ed=new $;function LM(n,t,e){let i=new Bs,s=new Xt,r=new Xt,a=new tn,l=new Hl,h=new Wl,u={},f=e.maxTextureSize,g={[Ws]:Hn,[Hn]:Ws,[xi]:xi},m=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let b=new vs;b.setAttribute("position",new qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new jn(b,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let S=this.type;this.render=function(D,M,I){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||D.length===0)return;this.type===Gf&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uo);let Z=n.getRenderTarget(),z=n.getActiveCubeFace(),q=n.getActiveMipmapLevel(),nt=n.state;nt.setBlending(pr),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let W=S!==this.type;W&&M.traverse(function(tt){tt.material&&(Array.isArray(tt.material)?tt.material.forEach(k=>k.needsUpdate=!0):tt.material.needsUpdate=!0)});for(let tt=0,k=D.length;tt<k;tt++){let K=D[tt],H=K.shadow;if(H===void 0){_e("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let st=H.getFrameExtents();s.multiply(st),r.copy(H.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/st.x),s.x=r.x*st.x,H.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/st.y),s.y=r.y*st.y,H.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||W===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Hs){if(K.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ci(s.x,s.y,{format:qs,type:Bi,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new ys(s.x,s.y,Mi),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=Yi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn}else K.isPointLight?(H.map=new bo(s.x),H.map.depthTexture=new $a(s.x,Oi)):(H.map=new ci(s.x,s.y),H.map.depthTexture=new ys(s.x,s.y,Oi)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=Yi,this.type===uo?(H.map.depthTexture.compareFunction=Y?Wu:Hu,H.map.depthTexture.minFilter=Gn,H.map.depthTexture.magFilter=Gn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=pn,H.map.depthTexture.magFilter=pn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let at=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,I);let gt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:I.layers;for(let bt=0;bt<at;bt++){let Jt=H.getCamera(bt);if(K.isPointLight){let ut=H.camera,zt=H.matrix,qt=K.distance||ut.far;qt!==ut.far&&(ut.far=qt,ut.updateProjectionMatrix()),Mo.setFromMatrixPosition(K.matrixWorld),ut.position.copy(Mo),ed.copy(ut.position),ed.add(PM[bt]),ut.up.copy(IM[bt]),ut.lookAt(ed),ut.updateMatrixWorld(),zt.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Kp.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Kp,ut.coordinateSystem,ut.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(H.map),n.clear());let ut=H.getViewport(bt);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),nt.viewport(a)}i=H.getFrustum(bt),P(M,I,Jt,K,gt,this.type)}H.isPointLightShadow!==!0&&this.type===Hs&&N(H,I),H.needsUpdate=!1}S=this.type,y.needsUpdate=!1,n.setRenderTarget(Z,z,q)};function N(D,M){let I=t.update(R);m.defines.VSM_SAMPLES!==D.blurSamples&&(m.defines.VSM_SAMPLES=D.blurSamples,x.defines.VSM_SAMPLES=D.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),D.mapPass===null?D.mapPass=new ci(s.x,s.y,{format:qs,type:Bi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),m.uniforms.shadow_pass.value=D.map.depthTexture,m.uniforms.resolution.value.set(D.map.width,D.map.height),m.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(M,null,I,m,R,null),x.uniforms.shadow_pass.value=D.mapPass.texture,x.uniforms.resolution.value.set(D.map.width,D.map.height),x.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(M,null,I,x,R,null)}function U(D,M,I,Z){let z=null,q=I.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(q!==void 0)z=q;else if(z=I.isPointLight===!0?h:l,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let nt=z.uuid,W=M.uuid,tt=u[nt];tt===void 0&&(tt={},u[nt]=tt);let k=tt[W];k===void 0&&(k=z.clone(),tt[W]=k,M.addEventListener("dispose",O)),z=k}if(z.visible=M.visible,z.wireframe=M.wireframe,Z===Hs?z.side=M.shadowSide!==null?M.shadowSide:M.side:z.side=M.shadowSide!==null?M.shadowSide:g[M.side],z.alphaMap=M.alphaMap,z.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,z.map=M.map,z.clipShadows=M.clipShadows,z.clippingPlanes=M.clippingPlanes,z.clipIntersection=M.clipIntersection,z.displacementMap=M.displacementMap,z.displacementScale=M.displacementScale,z.displacementBias=M.displacementBias,z.wireframeLinewidth=M.wireframeLinewidth,z.linewidth=M.linewidth,I.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let nt=n.properties.get(z);nt.light=I}return z}function P(D,M,I,Z,z,q){if(D.visible===!1)return;if(D.layers.test(z)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&q===Hs)&&(!D.frustumCulled||D.intersectsFrustum(i))){D.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,D.matrixWorld);let tt=t.update(D),k=D.material;if(Array.isArray(k)){let K=tt.groups;for(let H=0,st=K.length;H<st;H++){let Y=K[H],at=k[Y.materialIndex];if(at&&at.visible){let gt=U(D,at,Z,q);D.onBeforeShadow(n,D,M,I,tt,gt,Y),n.renderBufferDirect(I,null,tt,gt,D,Y),D.onAfterShadow(n,D,M,I,tt,gt,Y)}}}else if(k.visible){let K=U(D,k,Z,q);D.onBeforeShadow(n,D,M,I,tt,K,null),n.renderBufferDirect(I,null,tt,K,D,null),D.onAfterShadow(n,D,M,I,tt,K,null)}}let W=D.children;for(let tt=0,k=W.length;tt<k;tt++)P(W[tt],M,I,Z,z,q)}function O(D){D.target.removeEventListener("dispose",O);for(let I in u){let Z=u[I],z=D.target.uuid;z in Z&&(Z[z].dispose(),delete Z[z])}}}function DM(n,t){function e(){let B=!1,dt=new tn,xt=null,Pt=new tn(0,0,0,0);return{setMask:function(Bt){xt!==Bt&&!B&&(n.colorMask(Bt,Bt,Bt,Bt),xt=Bt)},setLocked:function(Bt){B=Bt},setClear:function(Bt,Gt,he,vt,Te){Te===!0&&(Bt*=vt,Gt*=vt,he*=vt),dt.set(Bt,Gt,he,vt),Pt.equals(dt)===!1&&(n.clearColor(Bt,Gt,he,vt),Pt.copy(dt))},reset:function(){B=!1,xt=null,Pt.set(-1,0,0,0)}}}function i(){let B=!1,dt=!1,xt=null,Pt=null,Bt=null;return{setReversed:function(Gt){if(dt!==Gt){let he=t.get("EXT_clip_control");Gt?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),dt=Gt;let vt=Bt;Bt=null,this.setClear(vt)}},getReversed:function(){return dt},setTest:function(Gt){Gt?Ht(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(Gt){xt!==Gt&&!B&&(n.depthMask(Gt),xt=Gt)},setFunc:function(Gt){if(dt&&(Gt=Sp[Gt]),Pt!==Gt){switch(Gt){case vl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case Ml:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case Tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pt=Gt}},setLocked:function(Gt){B=Gt},setClear:function(Gt){Bt!==Gt&&(Bt=Gt,dt&&(Gt=1-Gt),n.clearDepth(Gt))},reset:function(){B=!1,xt=null,Pt=null,Bt=null,dt=!1}}}function s(){let B=!1,dt=null,xt=null,Pt=null,Bt=null,Gt=null,he=null,vt=null,Te=null;return{setTest:function(jt){B||(jt?Ht(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(jt){dt!==jt&&!B&&(n.stencilMask(jt),dt=jt)},setFunc:function(jt,Wt,ye){(xt!==jt||Pt!==Wt||Bt!==ye)&&(n.stencilFunc(jt,Wt,ye),xt=jt,Pt=Wt,Bt=ye)},setOp:function(jt,Wt,ye){(Gt!==jt||he!==Wt||vt!==ye)&&(n.stencilOp(jt,Wt,ye),Gt=jt,he=Wt,vt=ye)},setLocked:function(jt){B=jt},setClear:function(jt){Te!==jt&&(n.clearStencil(jt),Te=jt)},reset:function(){B=!1,dt=null,xt=null,Pt=null,Bt=null,Gt=null,he=null,vt=null,Te=null}}}let r=new e,a=new i,l=new s,h={},u=new WeakMap,f={},g={},m={},x=new WeakMap,b=[],R=null,y=!1,S=null,N=null,U=null,P=null,O=null,D=null,M=null,I=new Ae(0,0,0),Z=0,z=!1,q=null,nt=null,W=null,tt=null,k=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,st=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=st>=1):Y.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=st>=2);let at=null,gt={},bt=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),ut=new tn().fromArray(bt),zt=new tn().fromArray(Jt);function qt(B,dt,xt,Pt){let Bt=new Uint8Array(4),Gt=n.createTexture();n.bindTexture(B,Gt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let he=0;he<xt;he++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,Bt):n.texImage2D(dt+he,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Bt);return Gt}let le={};le[n.TEXTURE_2D]=qt(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Ht(n.DEPTH_TEST),a.setFunc(Yr),kt(!1),xe(yu),Ht(n.CULL_FACE),Lt(pr);function Ht(B){f[B]!==!0&&(n.enable(B),f[B]=!0)}function se(B){f[B]!==!1&&(n.disable(B),f[B]=!1)}function $e(B,dt){return B===n.FRAMEBUFFER?m[n.DRAW_FRAMEBUFFER]===dt&&m[n.READ_FRAMEBUFFER]===dt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,dt),m[n.DRAW_FRAMEBUFFER]=dt,m[n.READ_FRAMEBUFFER]=dt,!0):m[B]===dt?!1:(n.bindFramebuffer(B,dt),m[B]=dt,!0)}function oe(B){return B===n.FRAMEBUFFER&&(B=n.DRAW_FRAMEBUFFER),m[B]||null}function ve(B,dt){let xt=b,Pt=!1;if(B){xt=x.get(dt),xt===void 0&&(xt=[],x.set(dt,xt));let Bt=B.textures;if(xt.length!==Bt.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let Gt=0,he=Bt.length;Gt<he;Gt++)xt[Gt]=n.COLOR_ATTACHMENT0+Gt;xt.length=Bt.length,Pt=!0}}else xt[0]!==n.BACK&&(xt[0]=n.BACK,Pt=!0);Pt&&n.drawBuffers(xt)}function de(B){return R!==B?(n.useProgram(B),R=B,!0):!1}let mt={[mr]:n.FUNC_ADD,[Wf]:n.FUNC_SUBTRACT,[Xf]:n.FUNC_REVERSE_SUBTRACT};mt[qf]=n.MIN,mt[Yf]=n.MAX;let Ft={[Zf]:n.ZERO,[$f]:n.ONE,[Jf]:n.SRC_COLOR,[Tu]:n.SRC_ALPHA,[np]:n.SRC_ALPHA_SATURATE,[tp]:n.DST_COLOR,[Qf]:n.DST_ALPHA,[Kf]:n.ONE_MINUS_SRC_COLOR,[wu]:n.ONE_MINUS_SRC_ALPHA,[ep]:n.ONE_MINUS_DST_COLOR,[jf]:n.ONE_MINUS_DST_ALPHA,[ip]:n.CONSTANT_COLOR,[sp]:n.ONE_MINUS_CONSTANT_COLOR,[rp]:n.CONSTANT_ALPHA,[ap]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(B,dt,xt,Pt,Bt,Gt,he,vt,Te,jt){if(B===pr){y===!0&&(se(n.BLEND),y=!1);return}if(y===!1&&(Ht(n.BLEND),y=!0),B!==Hf){if(B!==S||jt!==z){if((N!==mr||O!==mr)&&(n.blendEquation(n.FUNC_ADD),N=mr,O=mr),jt)switch(B){case ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mu:n.blendFunc(n.ONE,n.ONE);break;case Su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:me("WebGLState: Invalid blending: ",B);break}else switch(B){case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Su:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",B);break}U=null,P=null,D=null,M=null,I.set(0,0,0),Z=0,S=B,z=jt}return}Bt=Bt||dt,Gt=Gt||xt,he=he||Pt,(dt!==N||Bt!==O)&&(n.blendEquationSeparate(mt[dt],mt[Bt]),N=dt,O=Bt),(xt!==U||Pt!==P||Gt!==D||he!==M)&&(n.blendFuncSeparate(Ft[xt],Ft[Pt],Ft[Gt],Ft[he]),U=xt,P=Pt,D=Gt,M=he),(vt.equals(I)===!1||Te!==Z)&&(n.blendColor(vt.r,vt.g,vt.b,Te),I.copy(vt),Z=Te),S=B,z=!1}function Qt(B,dt){B.side===xi?se(n.CULL_FACE):Ht(n.CULL_FACE);let xt=B.side===Hn;dt&&(xt=!xt),kt(xt),B.blending===ra&&B.transparent===!1?Lt(pr):Lt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Pt=B.stencilWrite;l.setTest(Pt),Pt&&(l.setMask(B.stencilWriteMask),l.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),l.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ie(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Ht(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(B){q!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),q=B)}function xe(B){B!==kf?(Ht(n.CULL_FACE),B!==nt&&(B===yu?n.cullFace(n.BACK):B===Vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),nt=B}function re(B){B!==W&&(H&&n.lineWidth(B),W=B)}function Ie(B,dt,xt){B?(Ht(n.POLYGON_OFFSET_FILL),(tt!==dt||k!==xt)&&(tt=dt,k=xt,a.getReversed()&&(dt=-dt,xt=-xt),n.polygonOffset(dt,xt))):se(n.POLYGON_OFFSET_FILL)}function Ee(B){B?Ht(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function ke(B){B===void 0&&(B=n.TEXTURE0+K-1),at!==B&&(n.activeTexture(B),at=B)}function V(B,dt,xt){xt===void 0&&(at===null?xt=n.TEXTURE0+K-1:xt=at);let Pt=gt[xt];Pt===void 0&&(Pt={type:void 0,texture:void 0},gt[xt]=Pt),(Pt.type!==B||Pt.texture!==dt)&&(at!==xt&&(n.activeTexture(xt),at=xt),n.bindTexture(B,dt||le[B]),Pt.type=B,Pt.texture=dt)}function hn(){let B=gt[at];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Re(){try{n.compressedTexImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function We(){try{n.compressedTexImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function Ot(){try{n.texSubImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function sn(){try{n.texSubImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function ge(){try{n.compressedTexSubImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function L(){try{n.texStorage2D(...arguments)}catch(B){me("WebGLState:",B)}}function w(){try{n.texStorage3D(...arguments)}catch(B){me("WebGLState:",B)}}function j(){try{n.texImage2D(...arguments)}catch(B){me("WebGLState:",B)}}function _t(){try{n.texImage3D(...arguments)}catch(B){me("WebGLState:",B)}}function ft(B){return g[B]!==void 0?g[B]:n.getParameter(B)}function Ut(B,dt){g[B]!==dt&&(n.pixelStorei(B,dt),g[B]=dt)}function wt(B){ut.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ut.copy(B))}function ot(B){zt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),zt.copy(B))}function lt(B,dt){let xt=u.get(dt);xt===void 0&&(xt=new WeakMap,u.set(dt,xt));let Pt=xt.get(B);Pt===void 0&&(Pt=n.getUniformBlockIndex(dt,B.name),n.uniformBlockBinding(dt,Pt,Pt),xt.set(B,Pt))}function Rt(B,dt,xt){let Bt=u.get(dt).get(B);h[Bt]!==xt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Bt,xt),h[Bt]=xt)}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},g={},at=null,gt={},m={},h={},x=new WeakMap,b=[],R=null,y=!1,S=null,N=null,U=null,P=null,O=null,D=null,M=null,I=new Ae(0,0,0),Z=0,z=!1,q=null,nt=null,W=null,tt=null,k=null,ut.set(0,0,n.canvas.width,n.canvas.height),zt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Ht,disable:se,bindFramebuffer:$e,getBoundFramebuffer:oe,drawBuffers:ve,useProgram:de,setBlending:Lt,setMaterial:Qt,setFlipSided:kt,setCullFace:xe,setLineWidth:re,setPolygonOffset:Ie,setScissorTest:Ee,activeTexture:ke,bindTexture:V,unbindTexture:hn,compressedTexImage2D:Re,compressedTexImage3D:We,texImage2D:j,texImage3D:_t,pixelStorei:Ut,getParameter:ft,updateUBOMapping:lt,uniformBlockBinding:Rt,texStorage2D:L,texStorage3D:w,texSubImage2D:Ot,texSubImage3D:sn,compressedTexSubImage2D:ce,compressedTexSubImage3D:ge,scissor:wt,viewport:ot,reset:ee}}function NM(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Xt,f=new WeakMap,g=new Set,m,x=new WeakMap,b=new Set,R=new FinalizationRegistry(L=>b.delete(L)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(L,w){return y?new OffscreenCanvas(L,w):Ga("canvas")}function N(L,w,j){let _t=1,ft=ge(L);if((ft.width>j||ft.height>j)&&(_t=j/Math.max(ft.width,ft.height)),_t<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ut=Math.floor(_t*ft.width),wt=Math.floor(_t*ft.height);m===void 0&&(m=S(Ut,wt));let ot=w?S(Ut,wt):m;return ot.width=Ut,ot.height=wt,ot.getContext("2d").drawImage(L,0,0,Ut,wt),_e("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Ut+"x"+wt+")."),ot}else return"data"in L&&_e("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),L;return L}function U(L){return L.type===Mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function P(L){n.generateMipmap(L)}function O(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function D(L,w,j,_t,ft,Ut=!1){if(L!==null){if(n[L]!==void 0)return n[L];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let wt;_t&&(wt=t.get("EXT_texture_norm16"),wt||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=w;if(w===n.RED&&(j===n.FLOAT&&(ot=n.R32F),j===n.HALF_FLOAT&&(ot=n.R16F),j===n.UNSIGNED_BYTE&&(ot=n.R8),j===n.UNSIGNED_SHORT&&wt&&(ot=wt.R16_EXT),j===n.SHORT&&wt&&(ot=wt.R16_SNORM_EXT)),w===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.R8UI),j===n.UNSIGNED_SHORT&&(ot=n.R16UI),j===n.UNSIGNED_INT&&(ot=n.R32UI),j===n.BYTE&&(ot=n.R8I),j===n.SHORT&&(ot=n.R16I),j===n.INT&&(ot=n.R32I)),w===n.RG&&(j===n.FLOAT&&(ot=n.RG32F),j===n.HALF_FLOAT&&(ot=n.RG16F),j===n.UNSIGNED_BYTE&&(ot=n.RG8),j===n.UNSIGNED_SHORT&&wt&&(ot=wt.RG16_EXT),j===n.SHORT&&wt&&(ot=wt.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.RG8UI),j===n.UNSIGNED_SHORT&&(ot=n.RG16UI),j===n.UNSIGNED_INT&&(ot=n.RG32UI),j===n.BYTE&&(ot=n.RG8I),j===n.SHORT&&(ot=n.RG16I),j===n.INT&&(ot=n.RG32I)),w===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.RGB8UI),j===n.UNSIGNED_SHORT&&(ot=n.RGB16UI),j===n.UNSIGNED_INT&&(ot=n.RGB32UI),j===n.BYTE&&(ot=n.RGB8I),j===n.SHORT&&(ot=n.RGB16I),j===n.INT&&(ot=n.RGB32I)),w===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(ot=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(ot=n.RGBA16UI),j===n.UNSIGNED_INT&&(ot=n.RGBA32UI),j===n.BYTE&&(ot=n.RGBA8I),j===n.SHORT&&(ot=n.RGBA16I),j===n.INT&&(ot=n.RGBA32I)),w===n.RGB&&(j===n.UNSIGNED_SHORT&&wt&&(ot=wt.RGB16_EXT),j===n.SHORT&&wt&&(ot=wt.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(ot=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(ot=n.R11F_G11F_B10F)),w===n.RGBA){let lt=Ut?Va:ze.getTransfer(ft);j===n.FLOAT&&(ot=n.RGBA32F),j===n.HALF_FLOAT&&(ot=n.RGBA16F),j===n.UNSIGNED_BYTE&&(ot=lt===Ze?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&wt&&(ot=wt.RGBA16_EXT),j===n.SHORT&&wt&&(ot=wt.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function M(L,w){let j;return L?w===null||w===Oi||w===_r?j=n.DEPTH24_STENCIL8:w===Mi?j=n.DEPTH32F_STENCIL8:w===aa&&(j=n.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Oi||w===_r?j=n.DEPTH_COMPONENT24:w===Mi?j=n.DEPTH_COMPONENT32F:w===aa&&(j=n.DEPTH_COMPONENT16),j}function I(L,w){return U(L)===!0||L.isFramebufferTexture&&L.minFilter!==pn&&L.minFilter!==Gn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function Z(L){let w=new WeakRef(L);i.get(L).__ref=w,b.add(w),R.register(L,w,w)}function z(L){let w=i.get(L).__ref;w!==void 0&&(b.delete(w),R.unregister(w))}function q(L){W(L.target)}function nt(L){tt(L.target)}function W(L){L.removeEventListener("dispose",q),z(L),K(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&g.delete(L)}function tt(L){L.removeEventListener("dispose",nt),z(L),st(L)}function k(){for(let L of b){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?tt(w):W(w))}b.clear(),g.clear()}function K(L){let w=i.get(L);if(w.__webglInit===void 0)return;let j=L.source,_t=x.get(j);if(_t){let ft=_t[w.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&H(L),Object.keys(_t).length===0&&x.delete(j)}i.remove(L)}function H(L){let w=i.get(L);n.deleteTexture(w.__webglTexture);let j=L.source,_t=x.get(j);delete _t[w.__cacheKey],a.memory.textures--}function st(L){let w=i.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&W(j),L.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(w.__webglFramebuffer[ft]))for(let Ut=0;Ut<w.__webglFramebuffer[ft].length;Ut++)n.deleteFramebuffer(w.__webglFramebuffer[ft][Ut]);else n.deleteFramebuffer(w.__webglFramebuffer[ft]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ft])}else{if(Array.isArray(w.__webglFramebuffer))for(let ft=0;ft<w.__webglFramebuffer.length;ft++)n.deleteFramebuffer(w.__webglFramebuffer[ft]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ft=0;ft<w.__webglColorRenderbuffer.length;ft++)w.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ft]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let _t=L.textures;for(let ft=0,Ut=_t.length;ft<Ut;ft++){let wt=i.get(_t[ft]);wt.__webglTexture&&(n.deleteTexture(wt.__webglTexture),a.memory.textures--),i.remove(_t[ft])}i.remove(L)}let Y=0;function at(){Y=0}function gt(){return Y}function bt(L){Y=L}function Jt(){let L=Y;return L>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,L}function ut(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function zt(L,w){let j=i.get(L);if(L.isVideoTexture&&sn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let _t=L.image;if(_t===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(j,L,w);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+w)}function qt(L,w){let j=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){Lt(j,L,w);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+w)}function le(L,w){let j=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){Lt(j,L,w);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+w)}function Ht(L,w){let j=i.get(L);if(L.version>0&&j.__version!==L.version){Qt(j,L,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+w)}let se={[wl]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[Al]:n.MIRRORED_REPEAT},$e={[pn]:n.NEAREST,[sc]:n.NEAREST_MIPMAP_NEAREST,[Uu]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[cp]:n.LINEAR_MIPMAP_NEAREST,[gr]:n.LINEAR_MIPMAP_LINEAR},oe={[fp]:n.NEVER,[Xu]:n.ALWAYS,[pp]:n.LESS,[Hu]:n.LEQUAL,[mp]:n.EQUAL,[Wu]:n.GEQUAL,[gp]:n.GREATER,[_p]:n.NOTEQUAL};function ve(L,w){let j=w.magFilter,_t=w.minFilter;if(w.type===Mi&&w.format!==Yi&&w.format!==Ki&&t.has("OES_texture_float_linear")===!1&&((j!==pn||_t!==pn&&_t!==sc)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=pn,_t=_t!==pn&&_t!==Gn&&w.mipmaps.length>0?sc:pn),n.texParameteri(L,n.TEXTURE_WRAP_S,se[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,se[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,se[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,$e[j]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,$e[_t]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,oe[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==Uu&&w.minFilter!==gr||w.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function de(L,w){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",q),Z(w));let _t=w.source,ft=x.get(_t);ft===void 0&&(ft={},x.set(_t,ft));let Ut=ut(w);if(Ut!==L.__cacheKey){ft[Ut]===void 0&&(ft[Ut]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ft[Ut].usedTimes++;let wt=ft[L.__cacheKey];wt!==void 0&&(ft[L.__cacheKey].usedTimes--,wt.usedTimes===0&&H(w)),L.__cacheKey=Ut,L.__webglTexture=ft[Ut].texture}return j}function mt(L,w,j){return Math.floor(Math.floor(L/j)/w)}function Ft(L,w,j,_t){let Ut=L.updateRanges;if(Ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,j,_t,w.data);else{Ut.sort((ee,B)=>ee.start-B.start);let wt=0;for(let ee=1;ee<Ut.length;ee++){let B=Ut[wt],dt=Ut[ee],xt=B.start+B.count,Pt=mt(dt.start,w.width,4),Bt=mt(B.start,w.width,4);dt.start<=xt+1&&Pt===Bt&&mt(dt.start+dt.count-1,w.width,4)===Pt?B.count=Math.max(B.count,dt.start+dt.count-B.start):(++wt,Ut[wt]=dt)}Ut.length=wt+1;let ot=e.getParameter(n.UNPACK_ROW_LENGTH),lt=e.getParameter(n.UNPACK_SKIP_PIXELS),Rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let ee=0,B=Ut.length;ee<B;ee++){let dt=Ut[ee],xt=Math.floor(dt.start/4),Pt=Math.ceil(dt.count/4),Bt=xt%w.width,Gt=Math.floor(xt/w.width),he=Pt,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(n.TEXTURE_2D,0,Bt,Gt,he,vt,j,_t,w.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ot),e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function Lt(L,w,j){let _t=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_t=n.TEXTURE_3D);let ft=de(L,w),Ut=w.source;e.bindTexture(_t,L.__webglTexture,n.TEXTURE0+j);let wt=i.get(Ut);if(Ut.version!==wt.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let vt=ze.getPrimaries(ze.workingColorSpace),Te=w.colorSpace===Ss?null:ze.getPrimaries(w.colorSpace),jt=w.colorSpace===Ss||vt===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let lt=N(w.image,!1,s.maxTextureSize);lt=ce(w,lt);let Rt=r.convert(w.format,w.colorSpace),ee=r.convert(w.type),B=D(w.internalFormat,Rt,ee,w.normalized,w.colorSpace,w.isVideoTexture);ve(_t,w);let dt,xt=w.mipmaps,Pt=w.isVideoTexture!==!0,Bt=wt.__version===void 0||ft===!0,Gt=Ut.dataReady,he=I(w,lt);if(w.isDepthTexture)B=M(w.format===Ki,w.type),Bt&&(Pt?e.texStorage2D(n.TEXTURE_2D,1,B,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,B,lt.width,lt.height,0,Rt,ee,null));else if(w.isDataTexture)if(xt.length>0){Pt&&Bt&&e.texStorage2D(n.TEXTURE_2D,he,B,xt[0].width,xt[0].height);for(let vt=0,Te=xt.length;vt<Te;vt++)dt=xt[vt],Pt?Gt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,dt.width,dt.height,Rt,ee,dt.data):e.texImage2D(n.TEXTURE_2D,vt,B,dt.width,dt.height,0,Rt,ee,dt.data);w.generateMipmaps=!1}else Pt?(Bt&&e.texStorage2D(n.TEXTURE_2D,he,B,lt.width,lt.height),Gt&&Ft(w,lt,Rt,ee)):e.texImage2D(n.TEXTURE_2D,0,B,lt.width,lt.height,0,Rt,ee,lt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Pt&&Bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,he,B,xt[0].width,xt[0].height,lt.depth);for(let vt=0,Te=xt.length;vt<Te;vt++)if(dt=xt[vt],w.format!==zi)if(Rt!==null)if(Pt){if(Gt)if(w.layerUpdates.size>0){let jt=ju(dt.width,dt.height,w.format,w.type);for(let Wt of w.layerUpdates){let ye=dt.data.subarray(Wt*jt/dt.data.BYTES_PER_ELEMENT,(Wt+1)*jt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Wt,dt.width,dt.height,1,Rt,ye)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,dt.width,dt.height,lt.depth,Rt,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,B,dt.width,dt.height,lt.depth,0,dt.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?Gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,dt.width,dt.height,lt.depth,Rt,ee,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,B,dt.width,dt.height,lt.depth,0,Rt,ee,dt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Pt&&Bt&&e.texStorage2D(n.TEXTURE_2D,he,B,xt[0].width,xt[0].height);for(let vt=0,Te=xt.length;vt<Te;vt++)dt=xt[vt],w.format!==zi?Rt!==null?Pt?Gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,dt.width,dt.height,Rt,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,B,dt.width,dt.height,0,dt.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?Gt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,dt.width,dt.height,Rt,ee,dt.data):e.texImage2D(n.TEXTURE_2D,vt,B,dt.width,dt.height,0,Rt,ee,dt.data)}else if(w.isDataArrayTexture)if(Pt){if(Bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,he,B,lt.width,lt.height,lt.depth),Gt)if(w.layerUpdates.size>0){let vt=ju(lt.width,lt.height,w.format,w.type);for(let Te of w.layerUpdates){let jt=lt.data.subarray(Te*vt/lt.data.BYTES_PER_ELEMENT,(Te+1)*vt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Te,lt.width,lt.height,1,Rt,ee,jt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Rt,ee,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,B,lt.width,lt.height,lt.depth,0,Rt,ee,lt.data);else if(w.isData3DTexture)Pt?(Bt&&e.texStorage3D(n.TEXTURE_3D,he,B,lt.width,lt.height,lt.depth),Gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Rt,ee,lt.data)):e.texImage3D(n.TEXTURE_3D,0,B,lt.width,lt.height,lt.depth,0,Rt,ee,lt.data);else if(w.isFramebufferTexture){if(Bt)if(Pt)e.texStorage2D(n.TEXTURE_2D,he,B,lt.width,lt.height);else{let vt=lt.width,Te=lt.height;for(let jt=0;jt<he;jt++)e.texImage2D(n.TEXTURE_2D,jt,B,vt,Te,0,Rt,ee,null),vt>>=1,Te>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let vt=n.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==vt){vt.appendChild(lt),g.add(w),vt.onpaint=ye=>{let cn=ye.changedElements;for(let Dn of g)cn.includes(Dn.image)&&(Dn.needsUpdate=!0)},vt.requestPaint();return}let Te;try{Te=vt.getElementImageDefaultSize(lt)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;vt.requestPaint();return}let jt=Math.ceil(Te.width),Wt=Math.ceil(Te.height);if(jt===0||Wt===0)return;(Bt||L.__width!==jt||L.__height!==Wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,jt,Wt,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=jt,L.__height=Wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,lt,{width:jt,height:Wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xt.length>0){if(Pt&&Bt){let vt=ge(xt[0]);e.texStorage2D(n.TEXTURE_2D,he,B,vt.width,vt.height)}for(let vt=0,Te=xt.length;vt<Te;vt++)dt=xt[vt],Pt?Gt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,Rt,ee,dt):e.texImage2D(n.TEXTURE_2D,vt,B,Rt,ee,dt);w.generateMipmaps=!1}else if(Pt){if(Bt){let vt=ge(lt);e.texStorage2D(n.TEXTURE_2D,he,B,vt.width,vt.height)}Gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,ee,lt)}else e.texImage2D(n.TEXTURE_2D,0,B,Rt,ee,lt);U(w)&&w.mipmapsAutoUpdate===!0&&P(_t),wt.__version=Ut.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Qt(L,w,j){if(w.image.length!==6)return;let _t=de(L,w),ft=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+j);let Ut=i.get(ft);if(ft.version!==Ut.__version||_t===!0){e.activeTexture(n.TEXTURE0+j);let wt=ze.getPrimaries(ze.workingColorSpace),ot=w.colorSpace===Ss?null:ze.getPrimaries(w.colorSpace),lt=w.colorSpace===Ss||wt===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Rt=w.isCompressedTexture||w.image[0].isCompressedTexture,ee=w.image[0]&&w.image[0].isDataTexture,B=[];for(let Wt=0;Wt<6;Wt++)!Rt&&!ee?B[Wt]=N(w.image[Wt],!0,s.maxCubemapSize):B[Wt]=ee?w.image[Wt].image:w.image[Wt],B[Wt]=ce(w,B[Wt]);let dt=B[0],xt=r.convert(w.format,w.colorSpace),Pt=r.convert(w.type),Bt=D(w.internalFormat,xt,Pt,w.normalized,w.colorSpace),Gt=w.isVideoTexture!==!0,he=Ut.__version===void 0||_t===!0,vt=ft.dataReady,Te=I(w,dt);ve(n.TEXTURE_CUBE_MAP,w);let jt;if(w.isDepthTexture){if(Bt=M(w.format===Ki,w.type),he)if(Gt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Bt,dt.width,dt.height);else for(let Wt=0;Wt<6;Wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Bt,dt.width,dt.height,0,xt,Pt,null)}else if(Rt){Gt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Bt,dt.width,dt.height);for(let Wt=0;Wt<6;Wt++){jt=B[Wt].mipmaps;for(let ye=0;ye<jt.length;ye++){let cn=jt[ye];w.format!==zi?xt!==null?Gt?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ye,0,0,cn.width,cn.height,xt,cn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ye,Bt,cn.width,cn.height,0,cn.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ye,0,0,cn.width,cn.height,xt,Pt,cn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ye,Bt,cn.width,cn.height,0,xt,Pt,cn.data)}}}else{if(jt=w.mipmaps,Gt&&he){jt.length>0&&Te++;let Wt=ge(B[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Bt,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(ee){Gt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,B[Wt].width,B[Wt].height,xt,Pt,B[Wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Bt,B[Wt].width,B[Wt].height,0,xt,Pt,B[Wt].data);for(let ye=0;ye<jt.length;ye++){let Dn=jt[ye].image[Wt].image;Gt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ye+1,0,0,Dn.width,Dn.height,xt,Pt,Dn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ye+1,Bt,Dn.width,Dn.height,0,xt,Pt,Dn.data)}}else{Gt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,xt,Pt,B[Wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Bt,xt,Pt,B[Wt]);for(let ye=0;ye<jt.length;ye++){let cn=jt[ye];Gt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ye+1,0,0,xt,Pt,cn.image[Wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,ye+1,Bt,xt,Pt,cn.image[Wt])}}}U(w)&&w.mipmapsAutoUpdate===!0&&P(n.TEXTURE_CUBE_MAP),Ut.__version=ft.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function kt(L,w,j,_t,ft,Ut){let wt=r.convert(j.format,j.colorSpace),ot=r.convert(j.type),lt=D(j.internalFormat,wt,ot,j.normalized,j.colorSpace),Rt=i.get(w),ee=i.get(j);if(ee.__renderTarget=w,!Rt.__hasExternalTextures){let B=Math.max(1,w.width>>Ut),dt=Math.max(1,w.height>>Ut);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,Ut,lt,B,dt,w.depth,0,wt,ot,null):e.texImage2D(ft,Ut,lt,B,dt,0,wt,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Ot(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,ft,ee.__webglTexture,0,We(w)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,ft,ee.__webglTexture,Ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(L,w,j){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){let _t=w.depthTexture,ft=_t&&_t.isDepthTexture?_t.type:null,Ut=M(w.stencilBuffer,ft),wt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ot(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We(w),Ut,w.width,w.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,We(w),Ut,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,L)}else{let _t=w.textures;for(let ft=0;ft<_t.length;ft++){let Ut=_t[ft],wt=r.convert(Ut.format,Ut.colorSpace),ot=r.convert(Ut.type),lt=D(Ut.internalFormat,wt,ot,Ut.normalized,Ut.colorSpace);Ot(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We(w),lt,w.width,w.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,We(w),lt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,lt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function re(L,w,j){let _t=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(w.depthTexture);ft.__renderTarget=w;let Ut=_t?w.depthTexture.image[0]:w.depthTexture.image;(!ft.__webglTexture||Ut.width!==w.width||Ut.height!==w.height)&&(Ut.width=w.width,Ut.height=w.height,w.depthTexture.needsUpdate=!0),_t?Ht(w.depthTexture,0):zt(w.depthTexture,0);let wt=ft.__webglTexture,ot=We(w),lt=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,Rt=w.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Yi)Ot(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,lt,wt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,lt,wt,0);else if(w.depthTexture.format===Ki)Ot(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,lt,wt,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,lt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(L){let w=i.get(L),j=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let _t=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),_t){let ft=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,_t.removeEventListener("dispose",ft)};_t.addEventListener("dispose",ft),w.__depthDisposeCallback=ft}w.__boundDepthTexture=_t}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let _t=0;_t<6;_t++)re(w.__webglFramebuffer[_t],L,_t);else L.texture.mipmaps.length>0?re(w.__webglFramebuffer[0],L,0):re(w.__webglFramebuffer,L,0);else if(j){w.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[_t]),w.__webglDepthbuffer[_t]===void 0)w.__webglDepthbuffer[_t]=n.createRenderbuffer(),xe(w.__webglDepthbuffer[_t],L,!1);else{let ft=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=w.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,Ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Ut)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),xe(w.__webglDepthbuffer,L,!1);else{let ft=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(L,w,j){let _t=i.get(L);w!==void 0&&kt(_t.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Ie(L)}function ke(L){let w=L.texture,j=i.get(L),_t=i.get(w);L.addEventListener("dispose",nt),Z(L);let ft=L.textures,Ut=L.isWebGLCubeRenderTarget===!0,wt=ft.length>1;if(wt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=w.version,a.memory.textures++),Ut){j.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(w.mipmaps.length>0){j.__webglFramebuffer[ot]=[];for(let lt=0;lt<w.mipmaps.length;lt++)j.__webglFramebuffer[ot][lt]=n.createFramebuffer()}else j.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let ot=0;ot<w.mipmaps.length;ot++)j.__webglFramebuffer[ot]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(wt)for(let ot=0,lt=ft.length;ot<lt;ot++){let Rt=i.get(ft[ot]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Ot(L)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ot=0;ot<ft.length;ot++){let lt=ft[ot];j.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[ot]);let Rt=r.convert(lt.format,lt.colorSpace),ee=r.convert(lt.type),B=D(lt.internalFormat,Rt,ee,lt.normalized,lt.colorSpace,L.isXRRenderTarget===!0),dt=We(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,B,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,j.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),xe(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ut){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),ve(n.TEXTURE_CUBE_MAP,w);for(let ot=0;ot<6;ot++)if(w.mipmaps.length>0)for(let lt=0;lt<w.mipmaps.length;lt++)kt(j.__webglFramebuffer[ot][lt],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,lt);else kt(j.__webglFramebuffer[ot],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);U(w)?P(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let ot=0,lt=ft.length;ot<lt;ot++){let Rt=ft[ot],ee=i.get(Rt),B=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(B,ee.__webglTexture),ve(B,Rt),kt(j.__webglFramebuffer,L,Rt,n.COLOR_ATTACHMENT0+ot,B,0),U(Rt)&&P(B)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ot=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,_t.__webglTexture),ve(ot,w),w.mipmaps.length>0)for(let lt=0;lt<w.mipmaps.length;lt++)kt(j.__webglFramebuffer[lt],L,w,n.COLOR_ATTACHMENT0,ot,lt);else kt(j.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,ot,0);U(w)?P(ot):w.mipmaps.length>0&&n.texParameteri(ot,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ie(L)}function V(L){let w=L.textures;for(let j=0,_t=w.length;j<_t;j++){let ft=w[j];if(U(ft)&&ft.mipmapsAutoUpdate===!0){let Ut=O(L),wt=i.get(ft).__webglTexture;e.bindTexture(Ut,wt),P(Ut),e.unbindTexture()}}}let hn=[];function Re(L){if(L.samples>0){if(Ot(L)===!1){let w=L.textures,j=L.width,_t=L.height,ft=n.COLOR_BUFFER_BIT,Ut=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(L),ot=w.length>1;if(ot)for(let Rt=0;Rt<w.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Rt=0;Rt<w.length;Rt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);let ee=i.get(w[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,j,_t,0,0,j,_t,ft,n.NEAREST),h===!0&&(hn.length=0,hn.push(n.COLOR_ATTACHMENT0+Rt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&hn.push(Ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,hn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let Rt=0;Rt<w.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);let ee=i.get(w[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&h){let w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function We(L){return Math.min(s.maxSamples,L.samples)}function Ot(L){let w=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function sn(L){let w=a.render.frame;f.get(L)!==w&&(f.set(L,w),L.update())}function ce(L,w){let j=L.colorSpace,_t=L.format,ft=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==ka&&j!==Ss&&(ze.getTransfer(j)===Ze?(_t!==zi||ft!==ti)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",j)),w}function ge(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Jt,this.resetTextureUnits=at,this.getTextureUnits=gt,this.setTextureUnits=bt,this.setTexture2D=zt,this.setTexture2DArray=qt,this.setTexture3D=le,this.setTextureCube=Ht,this.rebindTextures=Ee,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=Ot,this.dispose=k}function UM(n,t){function e(i,s=Ss){let r,a=ze.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fu)return n.BYTE;if(i===Ou)return n.SHORT;if(i===aa)return n.UNSIGNED_SHORT;if(i===rc)return n.INT;if(i===Oi)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===Bi)return n.HALF_FLOAT;if(i===ku)return n.ALPHA;if(i===Vu)return n.RGB;if(i===zi)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===Gu)return n.RED;if(i===lc)return n.RED_INTEGER;if(i===qs)return n.RG;if(i===cc)return n.RG_INTEGER;if(i===hc)return n.RGBA_INTEGER;if(i===mo||i===go||i===_o||i===vo)if(a===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uc||i===dc||i===fc||i===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mc||i===gc||i===_c||i===vc||i===xc||i===xo||i===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mc||i===gc)return a===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_c)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===vc)return r.COMPRESSED_R11_EAC;if(i===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xo)return r.COMPRESSED_RG11_EAC;if(i===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mc||i===Sc||i===bc||i===Tc||i===wc||i===Ac||i===Ec||i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ac)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ec)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ic)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nc)return a===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uc||i===Fc||i===Oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Uc)return a===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bc||i===zc||i===yo||i===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var FM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OM=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ji({vertexShader:FM,fragmentShader:OM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jn(new zs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hd=class extends Zi{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,f=null,g=null,m=null,x=null,b=null,R=typeof XRWebGLBinding<"u",y=new cd,S={},N=e.getContextAttributes(),U=null,P=null,O=[],D=[],M=new Xt,I=null,Z=null,z=new Vn;z.viewport=new tn;let q=new Vn;q.viewport=new tn;let nt=[z,q],W=new ic,tt=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let zt=O[ut];return zt===void 0&&(zt=new Kr,O[ut]=zt),zt.getTargetRaySpace()},this.getControllerGrip=function(ut){let zt=O[ut];return zt===void 0&&(zt=new Kr,O[ut]=zt),zt.getGripSpace()},this.getHand=function(ut){let zt=O[ut];return zt===void 0&&(zt=new Kr,O[ut]=zt),zt.getHandSpace()};function K(ut){let zt=D.indexOf(ut.inputSource);if(zt===-1)return;let qt=O[zt];qt!==void 0&&(qt.update(ut.inputSource,ut.frame,u||a),qt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function H(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",st);for(let ut=0;ut<O.length;ut++){let zt=D[ut];zt!==null&&(D[ut]=null,O[ut].disconnect(zt))}tt=null,k=null,y.reset();for(let ut in S)delete S[ut];if(t.setRenderTarget(U),x=null,m=null,g=null,s=null,P=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(M.width,M.height,!1),Z!==null){let ut=Z.camera;ut.fov=Z.fov,ut.zoom=Z.zoom,ut.updateProjectionMatrix(),Z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,i.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){l=ut,i.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ut){u=ut},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return g===null&&R&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(U=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",H),s.addEventListener("inputsourceschange",st),N.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(M),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let qt=null,le=null,Ht=null;N.depth&&(Ht=N.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,qt=N.stencil?Ki:Yi,le=N.stencil?_r:Oi);let se={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};g=this.getBinding(),m=g.createProjectionLayer(se),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),P=new ci(m.textureWidth,m.textureHeight,{format:zi,type:ti,depthTexture:new ys(m.textureWidth,m.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,qt),stencilBuffer:N.stencil,colorSpace:t.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let qt={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,qt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),P=new ci(x.framebufferWidth,x.framebufferHeight,{format:zi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),Jt.setContext(s),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function st(ut){for(let zt=0;zt<ut.removed.length;zt++){let qt=ut.removed[zt],le=D.indexOf(qt);le>=0&&(D[le]=null,O[le].disconnect(qt))}for(let zt=0;zt<ut.added.length;zt++){let qt=ut.added[zt],le=D.indexOf(qt);if(le===-1){for(let se=0;se<O.length;se++)if(se>=D.length){D.push(qt),le=se;break}else if(D[se]===null){D[se]=qt,le=se;break}if(le===-1)break}let Ht=O[le];Ht&&Ht.connect(qt)}}function Y(ut,zt){zt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(zt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let zt=ut.near,qt=ut.far;y.texture!==null&&(y.depthNear>0&&(zt=y.depthNear),y.depthFar>0&&(qt=y.depthFar)),W.near=q.near=z.near=zt,W.far=q.far=z.far=qt,(tt!==W.near||k!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),tt=W.near,k=W.far),W.layers.mask=ut.layers.mask|6,z.layers.mask=W.layers.mask&-5,q.layers.mask=W.layers.mask&-3;let le=ut.parent,Ht=W.cameras;Y(W,le);for(let se=0;se<Ht.length;se++)Y(Ht[se],le);W.projectionMatrix.copy(z.projectionMatrix),W.projectionMatrixInverse.copy(z.projectionMatrixInverse),Z===null&&ut.isPerspectiveCamera&&(Z={camera:ut,fov:ut.fov,zoom:ut.zoom}),at(ut,W,le)};function at(ut,zt,qt){qt===null?ut.matrix.copy(zt.matrixWorld):(ut.matrix.copy(qt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(zt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(zt.projectionMatrix),ut.projectionMatrixInverse.copy(zt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Rl*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(m===null&&x===null))return h},this.setFoveation=function(ut){h=ut,m!==null&&(m.fixedFoveation=ut),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ut)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(W)},this.getCameraTexture=function(ut){return S[ut]};let gt=null;function bt(ut,zt){if(f=zt.getViewerPose(u||a),b=zt,f!==null){let qt=f.views;x!==null&&(t.setRenderTargetFramebuffer(P,x.framebuffer),t.setRenderTarget(P));let le=!1;qt.length!==W.cameras.length&&(W.cameras.length=0,le=!0);for(let oe=0;oe<qt.length;oe++){let ve=qt[oe],de=null;if(x!==null)de=x.getViewport(ve);else{let Ft=g.getViewSubImage(m,ve);de=Ft.viewport,oe===0&&(t.setRenderTargetTextures(P,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(P))}let mt=nt[oe];mt===void 0&&(mt=new Vn,mt.layers.enable(oe),mt.viewport=new tn,nt[oe]=mt),mt.matrix.fromArray(ve.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(ve.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(de.x,de.y,de.width,de.height),oe===0&&(W.matrix.copy(mt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),le===!0&&W.cameras.push(mt)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){g=i.getBinding();let oe=g.getDepthInformation(qt[0]);oe&&oe.isValid&&oe.texture&&y.init(oe,s.renderState)}if(Ht&&Ht.includes("camera-access")&&R){t.state.unbindTexture(),g=i.getBinding();for(let oe=0;oe<qt.length;oe++){let ve=qt[oe].camera;if(ve){let de=S[ve];de||(de=new Ja,S[ve]=de);let mt=g.getCameraImage(ve);de.sourceTexture=mt}}}}for(let qt=0;qt<O.length;qt++){let le=D[qt],Ht=O[qt];le!==null&&Ht!==void 0&&Ht.update(le,zt,u||a)}gt&&gt(ut,zt),zt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:zt}),b=null}let Jt=new Qp;Jt.setAnimationLoop(bt),this.setAnimationLoop=function(ut){gt=ut},this.dispose=function(){}}},BM=new on,lm=new be;lm.set(-1,0,0,0,1,0,0,0,1);function zM(n,t){function e(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function i(y,S){S.color.getRGB(y.fogColor.value,Ju(n)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function s(y,S,N,U,P){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?r(y,S):S.isMeshLambertMaterial?(r(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(r(y,S),g(y,S)):S.isMeshPhongMaterial?(r(y,S),f(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(r(y,S),m(y,S),S.isMeshPhysicalMaterial&&x(y,S,P)):S.isMeshMatcapMaterial?(r(y,S),b(y,S)):S.isMeshDepthMaterial?r(y,S):S.isMeshDistanceMaterial?(r(y,S),R(y,S)):S.isMeshNormalMaterial?r(y,S):S.isLineBasicMaterial?(a(y,S),S.isLineDashedMaterial&&l(y,S)):S.isPointsMaterial?h(y,S,N,U):S.isSpriteMaterial?u(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function r(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,e(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,e(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,e(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Hn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,e(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Hn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,e(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,e(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,e(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);let N=t.get(S),U=N.envMap,P=N.envMapRotation;U&&(y.envMap.value=U,y.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(P)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(lm),y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,e(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,e(S.aoMap,y.aoMapTransform))}function a(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,e(S.map,y.mapTransform))}function l(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function h(y,S,N,U){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*N,y.scale.value=U*.5,S.map&&(y.map.value=S.map,e(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,e(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function u(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,e(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,e(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function f(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function g(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function m(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,e(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,e(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function x(y,S,N){y.ior.value=S.ior,S.diffuseRoughness>0&&(y.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=S.diffuseRoughnessMap,e(S.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,e(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,e(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,e(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,e(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,e(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Hn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.retroreflectivity>0&&(y.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,e(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,e(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=N.texture,y.transmissionSamplerSize.value.set(N.width,N.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,e(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,e(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,e(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,e(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,e(S.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,S){S.matcap&&(y.matcap.value=S.matcap)}function R(y,S){let N=t.get(S).light;y.referencePosition.value.setFromMatrixPosition(N.matrixWorld),y.nearDistance.value=N.shadow.camera.near,y.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function kM(n,t,e,i){let s={},r={};function a(N,U){let P=U.program;i.uniformBlockBinding(N,P,s[N.id])}function l(N,U){let P=s[N.id];P===void 0&&(b(N),P=h(N),s[N.id]=P,N.addEventListener("dispose",y));let O=U.program;i.updateUBOMapping(N,O);let D=t.render.frame;r[N.id]!==D&&(u(N),r[N.id]=D)}function h(N){let U=n.createBuffer(),P=N.__size,O=N.usage;return n.bindBuffer(n.UNIFORM_BUFFER,U),n.bufferData(n.UNIFORM_BUFFER,P,O),n.bindBuffer(n.UNIFORM_BUFFER,null),U}function u(N){let U=s[N.id],P=N.uniforms,O=N.__cache;n.bindBuffer(n.UNIFORM_BUFFER,U);for(let D=0,M=P.length;D<M;D++){let I=P[D];if(Array.isArray(I))for(let Z=0,z=I.length;Z<z;Z++)f(I[Z],D,Z,O);else f(I,D,0,O)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(N,U,P,O){if(m(N,U,P,O)===!0){let D=N.__offset,M=N.value;if(Array.isArray(M)){let I=0;for(let Z=0;Z<M.length;Z++){let z=M[Z],q=R(z,!0);g(z,N.__data,I),I+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else g(M,N.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,D,N.__data)}}function g(N,U,P){typeof N=="number"||typeof N=="boolean"?U[P]=N:N.isMatrix3?(U[P]=N.elements[0],U[P+1]=N.elements[1],U[P+2]=N.elements[2],U[P+3]=0,U[P+4]=N.elements[3],U[P+5]=N.elements[4],U[P+6]=N.elements[5],U[P+7]=0,U[P+8]=N.elements[6],U[P+9]=N.elements[7],U[P+10]=N.elements[8],U[P+11]=0):ArrayBuffer.isView(N)?U.set(N.subarray(0,U.length-P),P):N.toArray(U,P)}function m(N,U,P,O){let D=N.value,M=U+"_"+P;if(Array.isArray(D)){O[M]===void 0&&(O[M]=[]);let I=O[M],Z=!1;for(let z=0;z<D.length;z++)x(D[z],I,z)===!0&&(Z=!0);return Z}return x(D,O,M)}function x(N,U,P){if(U[P]===void 0)return typeof N=="number"||typeof N=="boolean"?U[P]=N:ArrayBuffer.isView(N)?U[P]=N.slice():U[P]=N.clone(),!0;{let O=U[P];if(typeof N=="number"||typeof N=="boolean"){if(O!==N)return U[P]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(O.equals(N)===!1)return O.copy(N),!0}}return!1}function b(N){let U=N.uniforms,P=0,O=16;for(let M=0,I=U.length;M<I;M++){let Z=Array.isArray(U[M])?U[M]:[U[M]];for(let z=0,q=Z.length;z<q;z++){let nt=Z[z],W=Array.isArray(nt.value)?nt.value:[nt.value],tt=Array.isArray(U[M])||Array.isArray(nt.value),k=P;for(let H=0,st=W.length;H<st;H++){let Y=W[H],at=R(Y,tt),gt=P%O,bt=gt%at.boundary,Jt=gt+bt;P+=bt,Jt!==0&&O-Jt<at.storage&&(P+=O-Jt),H===0&&(k=P),P+=at.storage}let K=nt.type==="int"?Int32Array:nt.type==="uint"?Uint32Array:Float32Array;nt.__data=new K((P-k)/Float32Array.BYTES_PER_ELEMENT),nt.__offset=k}}let D=P%O;return D>0&&(P+=O-D),N.__size=P,N.__cache={},this}function R(N,U){let P={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(P.boundary=4,P.storage=4):N.isVector2?(P.boundary=8,P.storage=8):N.isVector3||N.isColor?(P.boundary=16,P.storage=12):N.isVector4?(P.boundary=16,P.storage=16):N.isMatrix3?(P.boundary=16,P.storage=48):N.isMatrix4?(P.boundary=16,P.storage=64):N.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(P.boundary=16,P.storage=N.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",N),U===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function y(N){let U=N.target;U.removeEventListener("dispose",y),n.deleteBuffer(s[U.id]),delete s[U.id],delete r[U.id]}function S(){for(let N in s)n.deleteBuffer(s[N]);s={},r={}}return{bind:a,update:l,dispose:S}}var VM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function GM(){return Qi===null&&(Qi=new Dl(VM,16,16,qs,Bi),Qi.name="DFG_LUT",Qi.minFilter=Gn,Qi.magFilter=Gn,Qi.wrapS=Xi,Qi.wrapT=Xi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var Yc=class{constructor(t={}){let{canvas:e=xp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:x=ti}=t;this.isWebGLRenderer=!0;let b;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=i.getContextAttributes().alpha}else b=a;let R=x,y=new Set([hc,cc,lc]),S=new Set([ti,Oi,aa,_r,ac,oc]),N=new Uint32Array(4),U=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,D=null,M=[],I=[],Z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,q=!1,nt=null,W=null,tt=null,k=null;this._outputColorSpace=li;let K=0,H=0,st=null,Y=-1,at=null,gt=new tn,bt=new tn,Jt=null,ut=new Ae(0),zt=0,qt=e.width,le=e.height,Ht=1,se=null,$e=null,oe=new tn(0,0,qt,le),ve=new tn(0,0,qt,le),de=!1,mt=new Bs,Ft=new Nl,Lt=!1,Qt=!1,kt=new on,xe=new $,re=new tn,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function ke(){return st===null?Ht:1}let V=i;function hn(E,G){return e.getContext(E,G)}let Re,We,Ot,sn,ce,ge,L,w,j,_t,ft,Ut,wt,ot,lt,Rt,ee,B,dt,xt,Pt,Bt,Gt;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Te,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),V===null){let G="webgl2";if(V=hn(G,E),V===null)throw hn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(E){throw e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),me("WebGLRenderer: "+E.message),E}function he(){Re=new jx(V),Re.init(),Pt=new UM(V,Re),We=new Gx(V,Re,t,Pt),Ot=new DM(V,Re),We.reversedDepthBuffer&&m&&Ot.buffers.depth.setReversed(!0),W=V.createFramebuffer(),tt=V.createFramebuffer(),k=V.createFramebuffer(),sn=new ny(V),ce=new xM,ge=new NM(V,Re,Ot,ce,We,Pt,sn),L=new Qx(z),w=new e_(V),Bt=new kx(V,w),j=new ty(V,w,sn,Bt),_t=new sy(V,j,w,Bt,sn),B=new iy(V,We,ge),lt=new Hx(ce),ft=new vM(z,L,Re,We,Bt,lt),Ut=new zM(z,ce),wt=new MM,ot=new EM(Re),ee=new zx(z,L,Ot,_t,b,h),Rt=new LM(z,_t,We),Gt=new kM(V,sn,We,Ot),dt=new Vx(V,Re,sn),xt=new ey(V,Re,sn),sn.programs=ft.programs,z.capabilities=We,z.extensions=Re,z.properties=ce,z.renderLists=wt,z.shadowMap=Rt,z.state=Ot,z.info=sn}R!==ti&&(Z=new ay(R,e.width,e.height,l,s,r));let vt=new hd(z,V);this.xr=vt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let E=Re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ht},this.setPixelRatio=function(E){E===void 0||E===Ht||(Ht=E,this.setSize(qt,le,!1))},this.getSize=function(E){return E.set(qt,le)},this.setSize=function(E,G,rt=!0){if(vt.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}qt=E,le=G,e.width=Math.floor(E*Ht),e.height=Math.floor(G*Ht),rt===!0&&(e.style.width=E+"px",e.style.height=G+"px"),Z!==null&&Z.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(qt*Ht,le*Ht).floor()},this.setDrawingBufferSize=function(E,G,rt){qt=E,le=G,Ht=rt,e.width=Math.floor(E*rt),e.height=Math.floor(G*rt),Z!==null&&Z.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(R===ti){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Z.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(gt)},this.getViewport=function(E){return E.copy(oe)},this.setViewport=function(E,G,rt,Q){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,G,rt,Q),Ot.viewport(gt.copy(oe).multiplyScalar(ke()).round())},this.getScissor=function(E){return E.copy(ve)},this.setScissor=function(E,G,rt,Q){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,G,rt,Q),Ot.scissor(bt.copy(ve).multiplyScalar(ke()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(E){Ot.setScissorTest(de=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){$e=E},this.getClearColor=function(E){return E.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,rt=!0){let Q=0;if(E){let et=!1;if(st!==null){let Vt=st.texture.format;et=y.has(Vt)}if(et){let Vt=st.texture.type,ie=S.has(Vt),Et=ee.getClearColor(),Zt=ee.getClearAlpha(),ae=Et.r,pe=Et.g,Le=Et.b;ie?(N[0]=ae,N[1]=pe,N[2]=Le,N[3]=Zt,V.clearBufferuiv(V.COLOR,0,N)):(U[0]=ae,U[1]=pe,U[2]=Le,U[3]=Zt,V.clearBufferiv(V.COLOR,0,U))}else Q|=V.COLOR_BUFFER_BIT}G&&(Q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),nt=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),Z!==null&&Z.dispose(),ee.dispose(),wt.dispose(),ot.dispose(),ge.dispose(),ce.dispose(),L.dispose(),_t.dispose(),j.dispose(),Bt.dispose(),Gt.dispose(),ft.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Rs),vt.removeEventListener("sessionend",Cs),Xn.stop()};function Te(E){E.preventDefault(),Yu("WebGLRenderer: Context Lost."),q=!0}function jt(){Yu("WebGLRenderer: Context Restored."),q=!1;let E=sn.autoReset,G=Rt.enabled,rt=Rt.autoUpdate,Q=Rt.needsUpdate,et=Rt.type;he(),sn.autoReset=E,Rt.enabled=G,Rt.autoUpdate=rt,Rt.needsUpdate=Q,Rt.type=et}function Wt(E){me("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ye(E){let G=E.target;G.removeEventListener("dispose",ye),cn(G)}function cn(E){Dn(E),ce.remove(E)}function Dn(E){let G=ce.get(E).programs;G!==void 0&&(G.forEach(function(rt){ft.releaseProgram(rt)}),(E.isShaderMaterial||E.isNodeMaterial)&&ft.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,rt,Q,et,Vt){G===null&&(G=Ie);let ie=et.isMesh&&et.matrixWorld.determinantAffine()<0,Et=ch(E,G,rt,Q,et);Ot.setMaterial(Q,ie);let Zt=rt.index,ae=1;if(Q.wireframe===!0){if(Zt=j.getWireframeAttribute(rt),Zt===void 0)return;ae=2}let pe=rt.drawRange,Le=rt.attributes.position,te=pe.start*ae,Ce=(pe.start+pe.count)*ae;Vt!==null&&(te=Math.max(te,Vt.start*ae),Ce=Math.min(Ce,(Vt.start+Vt.count)*ae)),Zt!==null?(te=Math.max(te,0),Ce=Math.min(Ce,Zt.count)):Le!=null&&(te=Math.max(te,0),Ce=Math.min(Ce,Le.count));let Be=Ce-te;if(Be<0||Be===1/0)return;Bt.setup(et,Q,Et,rt,Zt);let Xe,qe=dt;if(Zt!==null&&(Xe=w.get(Zt),qe=xt,qe.setIndex(Xe)),et.isMesh)Q.wireframe===!0?(Ot.setLineWidth(Q.wireframeLinewidth*ke()),qe.setMode(V.LINES)):qe.setMode(V.TRIANGLES);else if(et.isLine){let mn=Q.linewidth;mn===void 0&&(mn=1),Ot.setLineWidth(mn*ke()),et.isLineSegments?qe.setMode(V.LINES):et.isLineLoop?qe.setMode(V.LINE_LOOP):qe.setMode(V.LINE_STRIP)}else et.isPoints?qe.setMode(V.POINTS):et.isSprite&&qe.setMode(V.TRIANGLES);if(et.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))qe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let mn=et._multiDrawStarts,ne=et._multiDrawCounts,un=et._multiDrawCount,Oe=Zt?w.get(Zt).bytesPerElement:1,Ri=ce.get(Q).currentProgram.getUniforms();for(let Pn=0;Pn<un;Pn++)Ri.setValue(V,"_gl_DrawID",Pn),qe.render(mn[Pn]/Oe,ne[Pn])}else if(et.isInstancedMesh)qe.renderInstances(te,Be,et.count);else if(rt.isInstancedBufferGeometry){let mn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,ne=Math.min(rt.instanceCount,mn);qe.renderInstances(te,Be,ne)}else qe.render(te,Be)};function Ar(E,G,rt,Q){nt!==null&&E.isNodeMaterial&&nt.setObject(Q,E),Lt===!0&&lt.setState(E,rt,!1),E.transparent===!0&&E.side===xi&&E.forceSinglePass===!1?(E.side=Hn,E.needsUpdate=!0,as(E,G,Q),E.side=Ws,E.needsUpdate=!0,as(E,G,Q),E.side=xi):as(E,G,Q)}this.compile=function(E,G,rt=null){rt===null&&(rt=E),nt!==null&&nt.renderStart(E,G,rt),D=ot.get(rt),D.init(G),I.push(D),rt.traverseVisible(function(et){et.isLight&&et.layers.test(G.layers)&&(D.pushLight(et),et.castShadow&&D.pushShadow(et))}),E!==rt&&E.traverseVisible(function(et){et.isLight&&et.layers.test(G.layers)&&(D.pushLight(et),et.castShadow&&D.pushShadow(et))}),D.setupLights(),nt!==null&&nt.updateLights(D.state.lightsArray),Qt=this.localClippingEnabled,Lt=lt.init(this.clippingPlanes,Qt),Lt===!0&&lt.setGlobalState(this.clippingPlanes,G),nt!==null&&Rt.render(D.state.shadowsArray,rt,G);let Q=new Set;return E.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Vt=et.material;if(Vt)if(Array.isArray(Vt))for(let ie=0;ie<Vt.length;ie++){let Et=Vt[ie];Ar(Et,rt,G,et),Q.add(Et)}else Ar(Vt,rt,G,et),Q.add(Vt)}),D=I.pop(),nt!==null&&nt.renderEnd(),Q},this.compileAsync=function(E,G,rt=null){let Q=this.compile(E,G,rt);return new Promise(et=>{function Vt(){if(Q.forEach(function(ie){let Zt=ce.get(ie).currentProgram;(Zt===void 0||Zt.isReady())&&Q.delete(ie)}),Q.size===0){et(E);return}setTimeout(Vt,10)}Re.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let Es=null;function Sa(E){Es&&Es(E)}function Rs(){Xn.stop()}function Cs(){Xn.start()}let Xn=new Qp;Xn.setAnimationLoop(Sa),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(E){Es=E,vt.setAnimationLoop(E),E===null?Xn.stop():Xn.start()},vt.addEventListener("sessionstart",Rs),vt.addEventListener("sessionend",Cs),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;nt!==null&&nt.renderStart(E,G);let rt=vt.enabled===!0&&vt.isPresenting===!0,Q=Z!==null&&(st===null||rt)&&Z.begin(z,st);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(Z===null||Z.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(G),G=vt.getCamera()),E.isScene===!0&&E.onBeforeRender(z,E,G,st),D=ot.get(E,I.length),D.init(G),D.state.textureUnits=ge.getTextureUnits(),I.push(D),kt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Ft.setFromArrayCamera(G):mt.setFromProjectionMatrix(kt,_i,G.reversedDepth),Qt=this.localClippingEnabled,Lt=lt.init(this.clippingPlanes,Qt),O=wt.get(E,M.length),O.init(),M.push(O),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let ie=z.xr.getDepthSensingMesh();ie!==null&&rs(ie,G,-1/0,z.sortObjects)}rs(E,G,0,z.sortObjects),O.finish(),nt!==null&&nt.updateLights(D.state.lightsArray),z.sortObjects===!0&&O.sort(se,$e),Ee=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Ee&&ee.addToRenderList(O,E),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&lt.beginShadows();let et=D.state.shadowsArray;if(Rt.render(et,E,G),Lt===!0&&lt.endShadows(),(Q&&Z.hasRenderPass())===!1){let ie=O.opaque,Et=O.transmissive;if(D.setupLights(),G.isArrayCamera){let Zt=G.cameras;if(Et.length>0)for(let ae=0,pe=Zt.length;ae<pe;ae++){let Le=Zt[ae];Nn(ie,Et,E,Le)}Ee&&ee.render(E);for(let ae=0,pe=Zt.length;ae<pe;ae++){let Le=Zt[ae];ba(O,E,Le,Le.viewport)}}else Et.length>0&&Nn(ie,Et,E,G),Ee&&ee.render(E),ba(O,E,G)}st!==null&&H===0&&(ge.updateMultisampleRenderTarget(st),ge.updateRenderTargetMipmap(st)),Q&&Z.end(z),E.isScene===!0&&E.onAfterRender(z,E,G),Bt.resetDefaultState(),Y=-1,at=null,I.pop(),I.length>0?(D=I[I.length-1],ge.setTextureUnits(D.state.textureUnits),Lt===!0&&lt.setGlobalState(z.clippingPlanes,D.state.camera)):D=null,M.pop(),M.length>0?O=M[M.length-1]:O=null,nt!==null&&nt.renderEnd()};function rs(E,G,rt,Q){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)rt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)D.pushLight(E),E.castShadow&&D.pushShadow(E);else if(E.isSprite){let ie=G.isArrayCamera?Ft:mt;if(!E.frustumCulled||E.intersectsFrustum(ie)){Q&&re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(kt);let Et=_t.update(E),Zt=E.material;Zt.visible&&O.push(E,Et,Zt,rt,re.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let ie=G.isArrayCamera?Ft:mt;if(!E.frustumCulled||E.intersectsFrustum(ie)){let Et=_t.update(E),Zt=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),re.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),re.copy(Et.boundingSphere.center)),re.applyMatrix4(E.matrixWorld).applyMatrix4(kt)),Array.isArray(Zt)){let ae=Et.groups;for(let pe=0,Le=ae.length;pe<Le;pe++){let te=ae[pe],Ce=Zt[te.materialIndex];Ce&&Ce.visible&&O.push(E,Et,Ce,rt,re.z,te,G)}}else Zt.visible&&O.push(E,Et,Zt,rt,re.z,null,G)}}}let Vt=E.children;for(let ie=0,Et=Vt.length;ie<Et;ie++)rs(Vt[ie],G,rt,Q)}function ba(E,G,rt,Q){let{opaque:et,transmissive:Vt,transparent:ie}=E;D.setupLightsView(rt),Lt===!0&&lt.setGlobalState(z.clippingPlanes,rt),Q&&Ot.viewport(gt.copy(Q)),et.length>0&&Ei(et,G,rt),Vt.length>0&&Ei(Vt,G,rt),ie.length>0&&Ei(ie,G,rt),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Nn(E,G,rt,Q){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[Q.id]===void 0){let te=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[Q.id]=new ci(1,1,{generateMipmaps:!0,type:te?Bi:ti,minFilter:gr,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let Vt=D.state.transmissionRenderTarget[Q.id],ie=Q.viewport||gt;Vt.setSize(ie.z*z.transmissionResolutionScale,ie.w*z.transmissionResolutionScale);let Et=z.getRenderTarget(),Zt=z.getActiveCubeFace(),ae=z.getActiveMipmapLevel();z.setRenderTarget(Vt),z.getClearColor(ut),zt=z.getClearAlpha(),zt<1&&z.setClearColor(16777215,.5),z.clear(),Ee&&ee.render(rt);let pe=z.toneMapping;z.toneMapping=yi;let Le=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),D.setupLightsView(Q),Lt===!0&&lt.setGlobalState(z.clippingPlanes,Q),Ei(E,rt,Q),ge.updateMultisampleRenderTarget(Vt),ge.updateRenderTargetMipmap(Vt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ce=0,Be=G.length;Ce<Be;Ce++){let Xe=G[Ce],{object:qe,geometry:mn,material:ne,group:un}=Xe;if(ne.side===xi&&qe.layers.test(Q.layers)){let Oe=ne.side;ne.side=Hn,ne.needsUpdate=!0,kn(qe,rt,Q,mn,ne,un),ne.side=Oe,ne.needsUpdate=!0,te=!0}}te===!0&&(ge.updateMultisampleRenderTarget(Vt),ge.updateRenderTargetMipmap(Vt))}z.setRenderTarget(Et,Zt,ae),z.setClearColor(ut,zt),Le!==void 0&&(Q.viewport=Le),z.toneMapping=pe}function Ei(E,G,rt){let Q=G.isScene===!0?G.overrideMaterial:null;for(let et=0,Vt=E.length;et<Vt;et++){let ie=E[et],{object:Et,geometry:Zt,group:ae}=ie,pe=ie.material;pe.allowOverride===!0&&Q!==null&&(pe=Q),Et.layers.test(rt.layers)&&kn(Et,G,rt,Zt,pe,ae)}}function kn(E,G,rt,Q,et,Vt){nt!==null&&et.isNodeMaterial&&nt.setObject(E,et),E.onBeforeRender(z,G,rt,Q,et,Vt),E.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),et.onBeforeRender(z,G,rt,Q,E,Vt),et.transparent===!0&&et.side===xi&&et.forceSinglePass===!1?(et.side=Hn,et.needsUpdate=!0,z.renderBufferDirect(rt,G,Q,et,E,Vt),et.side=Ws,et.needsUpdate=!0,z.renderBufferDirect(rt,G,Q,et,E,Vt),et.side=xi):z.renderBufferDirect(rt,G,Q,et,E,Vt),E.onAfterRender(z,G,rt,Q,et,Vt)}function Je(E){let G=0;for(let rt of E)rt.texture!==null&&G++;return G}function as(E,G,rt){G.isScene!==!0&&(G=Ie);let Q=ce.get(E),et=D.state.lights,Vt=D.state.shadowsArray,ie=et.state.version,Et=ft.getParameters(E,et.state,Vt,G,rt,D.state.lightProbeGridArray),Zt=ft.getProgramCacheKey(Et),ae=Q.programs;Q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,Q.fog=G.fog;let pe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Q.envMap=L.get(E.envMap||Q.environment,pe),Q.envMapRotation=Q.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,ae===void 0&&(E.addEventListener("dispose",ye),ae=new Map,Q.programs=ae,Q.programVariants=new Map);let Le=ae.get(Zt);if(Le!==void 0){if(Q.currentProgram===Le&&Q.lightsStateVersion===ie)return Ta(E,Et),Le}else Et.uniforms=ft.getUniforms(E),nt!==null&&E.isNodeMaterial&&nt.build(E,rt,Et),E.onBeforeCompile(Et,z),Le=ft.acquireProgram(Et,Zt),ae.set(Zt,Le),Q.uniforms=Et.uniforms;let te=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(te.clippingPlanes=lt.uniform),Ta(E,Et),Q.needsLights=Fo(E),Q.lightsStateVersion=ie,Q.needsLights&&(te.ambientLightColor.value=et.state.ambient,te.sunLights.value=et.state.sun,te.sunLightShadows.value=et.state.sunShadow,te.directionalLights.value=et.state.directional,te.directionalLightShadows.value=et.state.directionalShadow,te.spotLights.value=et.state.spot,te.spotLightShadows.value=et.state.spotShadow,te.rectAreaLights.value=et.state.rectArea,te.ltc_1.value=et.state.rectAreaLTC1,te.ltc_2.value=et.state.rectAreaLTC2,te.pointLights.value=et.state.point,te.pointLightShadows.value=et.state.pointShadow,te.hemisphereLights.value=et.state.hemi,te.sunShadowMatrix.value=et.state.sunShadowMatrix,te.sunShadowCascade.value=et.state.sunShadowCascade,te.directionalShadowMatrix.value=et.state.directionalShadowMatrix,te.spotLightMatrix.value=et.state.spotLightMatrix,te.spotLightMap.value=et.state.spotLightMap,te.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=Je(D.state.lightProbeGridArray),Q.currentProgram=Le,Q.uniformsList=null,Le}function lh(E,G,rt,Q,et){let Vt=ce.get(E),ie=Vt.currentProgram.id+","+Q+","+et,Et=Vt.programVariants.get(ie);return Et===void 0?(Et=as(E,G,rt),Vt.programVariants.set(ie,Et)):(Vt.currentProgram=Et,Vt.uniformsList=null,Vt.outputColorSpace=Q,Vt.toneMapping=et),Et}function Uo(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=la.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Ta(E,G){let rt=ce.get(E);rt.outputColorSpace=G.outputColorSpace,rt.batching=G.batching,rt.batchingColor=G.batchingColor,rt.instancing=G.instancing,rt.instancingColor=G.instancingColor,rt.instancingMorph=G.instancingMorph,rt.skinning=G.skinning,rt.morphTargets=G.morphTargets,rt.morphNormals=G.morphNormals,rt.morphColors=G.morphColors,rt.morphTargetsCount=G.morphTargetsCount,rt.numClippingPlanes=G.numClippingPlanes,rt.numIntersection=G.numClipIntersection,rt.vertexAlphas=G.vertexAlphas,rt.vertexTangents=G.vertexTangents,rt.toneMapping=G.toneMapping}function ch(E,G,rt,Q,et){G.isScene!==!0&&(G=Ie),ge.resetTextureUnits();let Vt=G.fog,ie=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?G.environment:null,Et=st===null?z.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ze.workingColorSpace,Zt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ae=L.get(Q.envMap||ie,Zt),pe=Q.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Le=!!rt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),te=!!rt.morphAttributes.position,Ce=!!rt.morphAttributes.normal,Be=!!rt.morphAttributes.color,Xe=yi;Q.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Xe=z.toneMapping);let qe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,mn=qe!==void 0?qe.length:0,ne=ce.get(Q),un=D.state.lights;if(Lt===!0&&(Qt===!0||E!==at)){let Ke=E===at&&Q.id===Y;lt.setState(Q,E,Ke)}let Oe=!1,Ri=!1;Q.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==un.state.version||et.isBatchedMesh&&ne.batching===!1||!et.isBatchedMesh&&ne.batching===!0||et.isBatchedMesh&&ne.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&ne.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&ne.instancing===!1||!et.isInstancedMesh&&ne.instancing===!0||et.isSkinnedMesh&&ne.skinning===!1||!et.isSkinnedMesh&&ne.skinning===!0||et.isInstancedMesh&&ne.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&ne.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&ne.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&ne.instancingMorph===!1&&et.morphTexture!==null||ne.envMap!==ae||Q.fog===!0&&ne.fog!==Vt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==lt.numPlanes||ne.numIntersection!==lt.numIntersection)||ne.vertexAlphas!==pe||ne.vertexTangents!==Le||ne.morphTargets!==te||ne.morphNormals!==Ce||ne.morphColors!==Be||ne.morphTargetsCount!==mn||ne.numLightProbeGrids!==Je(D.state.lightProbeGridArray)?Oe=!0:(ne.outputColorSpace!==Et||ne.toneMapping!==Xe)&&(Ri=!0):(Oe=!0,ne.__version=Q.version);let Pn=ne.currentProgram;(Oe===!0||Ri===!0)&&(Pn=Ri===!0?lh(Q,G,et,Et,Xe):as(Q,G,et),nt&&Q.isNodeMaterial&&nt.onUpdateProgram(Q,Pn,ne));let In=!1,qn=!1,Ci=!1,Se=Pn.getUniforms(),gn=ne.uniforms;if(Ot.useProgram(Pn.program)&&(In=!0,qn=!0,Ci=!0),Q.id!==Y&&(Y=Q.id,qn=!0),In||at!==E){Ot.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Se.setValue(V,"projectionMatrix",E.projectionMatrix),Se.setValue(V,"viewMatrix",E.matrixWorldInverse);let Me=Se.map.cameraPosition;Me!==void 0&&Me.setValue(V,xe.setFromMatrixPosition(E.matrixWorld)),We.logarithmicDepthBuffer&&Se.setValue(V,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Se.setValue(V,"isOrthographic",E.isOrthographicCamera===!0),at!==E&&(at=E,qn=!0,Ci=!0)}if(ne.needsLights&&(un.state.sunShadowMap.length>0&&Se.setValue(V,"sunShadowMap",un.state.sunShadowMap,ge),un.state.directionalShadowMap.length>0&&Se.setValue(V,"directionalShadowMap",un.state.directionalShadowMap,ge),un.state.spotShadowMap.length>0&&Se.setValue(V,"spotShadowMap",un.state.spotShadowMap,ge),un.state.pointShadowMap.length>0&&Se.setValue(V,"pointShadowMap",un.state.pointShadowMap,ge)),et.isSkinnedMesh){Se.setOptional(V,et,"bindMatrix"),Se.setOptional(V,et,"bindMatrixInverse");let Ke=et.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Se.setValue(V,"boneTexture",Ke.boneTexture,ge))}et.isBatchedMesh&&(Se.setOptional(V,et,"batchingTexture"),Se.setValue(V,"batchingTexture",et._matricesTexture,ge),Se.setOptional(V,et,"batchingIdTexture"),Se.setValue(V,"batchingIdTexture",et._indirectTexture,ge),Se.setOptional(V,et,"batchingColorTexture"),et._colorsTexture!==null&&Se.setValue(V,"batchingColorTexture",et._colorsTexture,ge));let rn=rt.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&B.update(et,rt,Pn),(qn||ne.receiveShadow!==et.receiveShadow)&&(ne.receiveShadow=et.receiveShadow,Se.setValue(V,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&G.environment!==null&&(gn.envMapIntensity.value=G.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=GM()),qn){if(Se.setValue(V,"toneMappingExposure",z.toneMappingExposure),ne.needsLights&&hh(gn,Ci),Vt&&Q.fog===!0&&Ut.refreshFogUniforms(gn,Vt),Ut.refreshMaterialUniforms(gn,Q,Ht,le,D.state.transmissionRenderTarget[E.id]),ne.needsLights&&ne.numLightProbeGrids>0){let Ke=P,Me=0;for(let Un of D.state.lightProbeGridArray)Un.texture!==null&&(Ke.textures[Me]=Un.texture,Ke.min[Me]=Un.boundingBox.min,Ke.max[Me]=Un.boundingBox.max,Ke.resolution[Me]=Un.resolution,Ke.intensity[Me]=Un.intensity,Me++);for(let Un in Ke)Ke[Un].length=Me;gn.probesSH.value=Ke.textures,gn.probesMin.value=Ke.min,gn.probesMax.value=Ke.max,gn.probesResolution.value=Ke.resolution,gn.probesIntensity.value=Ke.intensity}la.upload(V,Uo(ne),gn,ge)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(la.upload(V,Uo(ne),gn,ge),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Se.setValue(V,"center",et.center),Se.setValue(V,"modelViewMatrix",et.modelViewMatrix),Se.setValue(V,"normalMatrix",et.normalMatrix),Se.setValue(V,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let Ke=Q.uniformsGroups;for(let Me=0,Un=Ke.length;Me<Un;Me++){let Pi=Ke[Me];Gt.update(Pi,Pn),Gt.bind(Pi,Pn)}}return Pn}function hh(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Fo(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(E,G,rt){let Q=ce.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ce.get(E.texture).__webglTexture=G,ce.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:rt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let rt=ce.get(E);rt.__webglFramebuffer=G,rt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,rt=0){st=E,K=G,H=rt;let Q=null,et=!1,Vt=!1;if(E){let Et=ce.get(E);if(Et.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(V.FRAMEBUFFER,Et.__webglFramebuffer),gt.copy(E.viewport),bt.copy(E.scissor),Jt=E.scissorTest,Ot.viewport(gt),Ot.scissor(bt),Ot.setScissorTest(Jt),Y=-1;return}else if(Et.__webglFramebuffer===void 0)ge.setupRenderTarget(E);else if(Et.__hasExternalTextures)ge.rebindTextures(E,ce.get(E.texture).__webglTexture,ce.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let pe=E.depthTexture;if(Et.__boundDepthTexture!==pe){if(pe!==null&&ce.has(pe)&&(E.width!==pe.image.width||E.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(E)}}let Zt=E.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Vt=!0);let ae=ce.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ae[G])?Q=ae[G][rt]:Q=ae[G],et=!0):E.samples>0&&ge.useMultisampledRTT(E)===!1?Q=ce.get(E).__webglMultisampledFramebuffer:Array.isArray(ae)?Q=ae[rt]:Q=ae,gt.copy(E.viewport),bt.copy(E.scissor),Jt=E.scissorTest}else gt.copy(oe).multiplyScalar(Ht).round(),bt.copy(ve).multiplyScalar(Ht).round(),Jt=de;if(rt!==0&&(Q=W),Ot.bindFramebuffer(V.FRAMEBUFFER,Q)&&Ot.drawBuffers(E,Q),Ot.viewport(gt),Ot.scissor(bt),Ot.setScissorTest(Jt),et){let Et=ce.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Et.__webglTexture,rt)}else if(Vt){let Et=G;for(let Zt=0;Zt<E.textures.length;Zt++){let ae=ce.get(E.textures[Zt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Zt,ae.__webglTexture,rt,Et)}}else if(E!==null&&rt!==0){let Et=ce.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Et.__webglTexture,rt)}Y=-1};function bn(E){let G=ce.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=We.textureFormatReadable(E.format),G.__typeReadable=We.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,rt,Q,et,Vt,ie,Et=0){if(!(E&&E.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ie!==void 0&&(Zt=Zt[ie]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt){let ae=Ot.getBoundFramebuffer(V.READ_FRAMEBUFFER);Ot.bindFramebuffer(V.READ_FRAMEBUFFER,Zt);try{let pe=E.textures[Et],Le=pe.format,te=pe.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);let Ce=bn(pe);if(Ce.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Q&&rt>=0&&rt<=E.height-et&&V.readPixels(G,rt,Q,et,Pt.convert(Le),Pt.convert(te),Vt)}finally{Ot.bindFramebuffer(V.READ_FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(E,G,rt,Q,et,Vt,ie,Et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=ce.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ie!==void 0&&(Zt=Zt[ie]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt)if(G>=0&&G<=E.width-Q&&rt>=0&&rt<=E.height-et){let ae=Ot.getBoundFramebuffer(V.READ_FRAMEBUFFER);Ot.bindFramebuffer(V.READ_FRAMEBUFFER,Zt);let pe=E.textures[Et],Le=pe.format,te=pe.type;E.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Et);let Ce=bn(pe);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Be),V.bufferData(V.PIXEL_PACK_BUFFER,Vt.byteLength,V.STREAM_READ),V.readPixels(G,rt,Q,et,Pt.convert(Le),Pt.convert(te),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Ot.bindFramebuffer(V.READ_FRAMEBUFFER,ae);let Xe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Mp(V,Xe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Be),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Vt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Be),V.deleteSync(Xe),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,rt=0){let Q=Math.pow(2,-rt),et=Math.floor(E.image.width*Q),Vt=Math.floor(E.image.height*Q),ie=G!==null?G.x:0,Et=G!==null?G.y:0;ge.setTexture2D(E,0),Ot.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,rt,0,0,ie,Et,et,Vt),Ot.unbindTexture()},this.copyTextureToTexture=function(E,G,rt=null,Q=null,et=0,Vt=0){let ie,Et,Zt,ae,pe,Le,te,Ce,Be,Xe=E.isCompressedTexture?E.mipmaps[Vt]:E.image;if(rt!==null)ie=rt.max.x-rt.min.x,Et=rt.max.y-rt.min.y,Zt=rt.isBox3?rt.max.z-rt.min.z:1,ae=rt.min.x,pe=rt.min.y,Le=rt.isBox3?rt.min.z:0;else{let Se=Math.pow(2,-et);ie=Math.floor(E.width*Se),Et=Math.floor(E.height*Se),E.isDataArrayTexture?Zt=Xe.depth:E.isData3DTexture?Zt=Math.floor(Xe.depth*Se):Zt=1,ae=0,pe=0,Le=0}Q!==null?(te=Q.x,Ce=Q.y,Be=Q.z):(te=0,Ce=0,Be=0);let qe=Pt.convert(G.format),mn=Pt.convert(G.type),ne;G.isData3DTexture?(ge.setTexture3D(G,0),ne=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ge.setTexture2DArray(G,0),ne=V.TEXTURE_2D_ARRAY):(ge.setTexture2D(G,0),ne=V.TEXTURE_2D),Ot.activeTexture(V.TEXTURE0),Ot.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),Ot.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ot.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let un=Ot.getParameter(V.UNPACK_ROW_LENGTH),Oe=Ot.getParameter(V.UNPACK_IMAGE_HEIGHT),Ri=Ot.getParameter(V.UNPACK_SKIP_PIXELS),Pn=Ot.getParameter(V.UNPACK_SKIP_ROWS),In=Ot.getParameter(V.UNPACK_SKIP_IMAGES);Ot.pixelStorei(V.UNPACK_ROW_LENGTH,Xe.width),Ot.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Xe.height),Ot.pixelStorei(V.UNPACK_SKIP_PIXELS,ae),Ot.pixelStorei(V.UNPACK_SKIP_ROWS,pe),Ot.pixelStorei(V.UNPACK_SKIP_IMAGES,Le);let qn=E.isDataArrayTexture||E.isData3DTexture,Ci=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Se=ce.get(E),gn=ce.get(G),rn=ce.get(Se.__renderTarget),Ke=ce.get(gn.__renderTarget);Ot.bindFramebuffer(V.READ_FRAMEBUFFER,rn.__webglFramebuffer),Ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let Me=0;Me<Zt;Me++)qn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ce.get(E).__webglTexture,et,Le+Me),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ce.get(G).__webglTexture,Vt,Be+Me)),V.blitFramebuffer(ae,pe,ae+ie,pe+Et,te,Ce,te+ie,Ce+Et,V.DEPTH_BUFFER_BIT,V.NEAREST);Ot.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(et!==0||E.isRenderTargetTexture||ce.has(E)){let Se=ce.get(E),gn=ce.get(G);Ot.bindFramebuffer(V.READ_FRAMEBUFFER,tt),Ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,k);for(let rn=0;rn<Zt;rn++)qn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Se.__webglTexture,et,Le+rn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Se.__webglTexture,et),Ci?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,gn.__webglTexture,Vt,Be+rn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,gn.__webglTexture,Vt),et!==0?V.blitFramebuffer(ae,pe,ae+ie,pe+Et,te,Ce,te+ie,Ce+Et,V.COLOR_BUFFER_BIT,V.NEAREST):Ci?V.copyTexSubImage3D(ne,Vt,te,Ce,Be+rn,ae,pe,ie,Et):V.copyTexSubImage2D(ne,Vt,te,Ce,ae,pe,ie,Et);Ot.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ci?E.isDataTexture||E.isData3DTexture?V.texSubImage3D(ne,Vt,te,Ce,Be,ie,Et,Zt,qe,mn,Xe.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(ne,Vt,te,Ce,Be,Xe.width,Xe.height,Zt,qe,Xe.data):V.texSubImage3D(ne,Vt,te,Ce,Be,ie,Et,Zt,qe,mn,Xe):E.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Vt,te,Ce,ie,Et,qe,mn,Xe.data):E.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Vt,te,Ce,Xe.width,Xe.height,qe,Xe.data):V.texSubImage2D(V.TEXTURE_2D,Vt,te,Ce,ie,Et,qe,mn,Xe);Ot.pixelStorei(V.UNPACK_ROW_LENGTH,un),Ot.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Oe),Ot.pixelStorei(V.UNPACK_SKIP_PIXELS,Ri),Ot.pixelStorei(V.UNPACK_SKIP_ROWS,Pn),Ot.pixelStorei(V.UNPACK_SKIP_IMAGES,In),Vt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(ne),Ot.unbindTexture()},this.initRenderTarget=function(E){ce.get(E).__webglFramebuffer===void 0&&ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ge.setTextureCube(E,0):E.isData3DTexture?ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ge.setTexture2DArray(E,0):ge.setTexture2D(E,0),Ot.unbindTexture()},this.resetState=function(){K=0,H=0,st=null,Ot.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}};(function(n,t){typeof exports=="object"&&typeof module<"u"?t(exports):typeof define=="function"&&define.amd?define(["exports"],t):t((n=n||self).window=n.window||{})})(void 0,function(n){"use strict";function t(c,o){c.prototype=Object.create(o.prototype),(c.prototype.constructor=c).__proto__=o}function e(c){if(c===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return c}function i(c){return typeof c=="string"}function s(c){return typeof c=="function"}function r(c){return typeof c=="number"}function a(c){return c===void 0}function l(c){return typeof c=="object"}function h(c){return c!==!1}function u(){return typeof window<"u"}function f(c){return s(c)||i(c)}function g(c){return(dt=un(c,Et))&&Zn}function m(c,o){return console.warn("Invalid property",c,"set to",o,"Missing plugin? gsap.registerPlugin()")}function x(c,o){return!o&&console.warn(c)}function b(c,o){return c&&(Et[c]=o)&&dt&&(dt[c]=o)||Et}function R(){return 0}function y(c){var o,d,p=c[0];if(l(p)||s(p)||(c=[c]),!(o=(p._gsap||{}).harness)){for(d=mn.length;d--&&!mn[d].targetTest(p););o=mn[d]}for(d=c.length;d--;)c[d]&&(c[d]._gsap||(c[d]._gsap=new Rd(c[d],o)))||c.splice(d,1);return c}function S(c){return c._gsap||y(Se(c))[0]._gsap}function N(c,o,d){return(d=c[o])&&s(d)?c[o]():a(d)&&c.getAttribute&&c.getAttribute(o)||d}function U(c,o){return(c=c.split(",")).forEach(o)||c}function P(c){return Math.round(1e5*c)/1e5||0}function O(c){return Math.round(1e7*c)/1e7||0}function D(c,o){var d=o.charAt(0),p=parseFloat(o.substr(2));return c=parseFloat(c),d==="+"?c+p:d==="-"?c-p:d==="*"?c*p:c/p}function M(c,o){for(var d=o.length,p=0;c.indexOf(o[p])<0&&++p<d;);return p<d}function I(){var c,o,d=te.length,p=te.slice(0);for(Ce={},c=te.length=0;c<d;c++)(o=p[c])&&o._lazy&&(o.render(o._lazy[0],o._lazy[1],!0)._lazy=0)}function Z(c,o,d,p){te.length&&!wt&&I(),c.render(o,d,p||wt&&o<0&&(c._initted||c._startAt)),te.length&&!wt&&I()}function z(c){var o=parseFloat(c);return(o||o===0)&&(c+"").match(Vt).length<2?o:i(c)?c.trim():c}function q(c){return c}function nt(c,o){for(var d in o)d in c||(c[d]=o[d]);return c}function W(c,o){for(var d in o)d!=="__proto__"&&d!=="constructor"&&d!=="prototype"&&(c[d]=l(o[d])?W(c[d]||(c[d]={}),o[d]):o[d]);return c}function tt(c,o){var d,p={};for(d in c)d in o||(p[d]=c[d]);return p}function k(c){var o=c.parent||lt,d=c.keyframes?(function(_){return function(v,T){for(var A in T)A in v||A==="duration"&&_||A==="ease"||(v[A]=T[A])}})(bn(c.keyframes)):nt;if(h(c.inherit))for(;o;)d(c,o.vars.defaults),o=o.parent||o._dp;return c}function K(c,o,d,p,_){d===void 0&&(d="_first"),p===void 0&&(p="_last");var v,T=c[p];if(_)for(v=o[_];T&&T[_]>v;)T=T._prev;return T?(o._next=T._next,T._next=o):(o._next=c[d],c[d]=o),o._next?o._next._prev=o:c[p]=o,o._prev=T,o.parent=o._dp=c,o}function H(c,o,d,p){d===void 0&&(d="_first"),p===void 0&&(p="_last");var _=o._prev,v=o._next;_?_._next=v:c[d]===o&&(c[d]=v),v?v._prev=_:c[p]===o&&(c[p]=_),o._next=o._prev=o.parent=null}function st(c,o){c.parent&&(!o||c.parent.autoRemoveChildren)&&c.parent.remove&&c.parent.remove(c),c._act=0}function Y(c,o){if(c&&(!o||o._end>c._dur||o._start<0))for(var d=c;d;)d._dirty=1,d=d.parent;return c}function at(c,o,d,p){return c._startAt&&(wt?c._startAt.revert(ae):c.vars.immediateRender&&!c.vars.autoRevert||c._startAt.render(o,!0,p))}function gt(c){return c._repeat?Oe(c._tTime,c=c.duration()+c._rDelay)*c:0}function bt(c,o){return(c-o._start)*o._ts+(0<=o._ts?0:o._dirty?o.totalDuration():o._tDur)}function Jt(c){return c._end=O(c._start+(c._tDur/Math.abs(c._ts||c._rts||Je)||0))}function ut(c,o){var d=c._dp;return d&&d.smoothChildTiming&&c._ts&&(c._start=O(d._time-(0<c._ts?o/c._ts:((c._dirty?c.totalDuration():c._tDur)-o)/-c._ts)),Jt(c),d._dirty||Y(d,c)),c}function zt(c,o){var d;if((o._time||!o._dur&&o._initted||o._start<c._time&&(o._dur||!o.add))&&(d=bt(c.rawTime(),o),(!o._dur||qn(0,o.totalDuration(),d)-o._tTime>Je)&&o.render(d,!0)),Y(c,o)._dp&&c._initted&&c._time>=c._dur&&c._ts){if(c._dur<c.duration())for(d=c;d._dp;)0<=d.rawTime()&&d.totalTime(d._tTime),d=d._dp;c._zTime=-Je}}function qt(c,o,d,p){return o.parent&&st(o),o._start=O((r(d)?d:d||c!==lt?In(c,d,o):c._time)+o._delay),o._end=O(o._start+(o.totalDuration()/Math.abs(o.timeScale())||0)),K(c,o,"_first","_last",c._sort?"_start":0),Ri(o)||(c._recent=o),p||zt(c,o),c._ts<0&&ut(c,c._tTime),c}function le(c,o){return(Et.ScrollTrigger||m("scrollTrigger",o))&&Et.ScrollTrigger.create(o,c)}function Ht(c,o,d,p,_){return ph(c,o,_),c._initted?!d&&c._pt&&!wt&&(c._dur&&c.vars.lazy!==!1||!c._dur&&c.vars.lazy)&&Pt!==si.frame?(te.push(c),c._lazy=[_,p],1):void 0:1}function se(c,o,d,p){var _=c._repeat,v=O(o)||0,T=c._tTime/c._tDur;return T&&!p&&(c._time*=v/c._dur),c._dur=v,c._tDur=_?_<0?1e10:O(v*(_+1)+c._rDelay*_):v,0<T&&!p&&ut(c,c._tTime=c._tDur*T),c.parent&&Jt(c),d||Y(c.parent,c),c}function $e(c){return c instanceof Ln?Y(c):se(c,c._dur)}function oe(c,o,d){var p,_,v=r(o[1]),T=(v?2:1)+(c<2?0:1),A=o[T];if(v&&(A.duration=o[1]),A.parent=d,c){for(p=A,_=d;_&&!("immediateRender"in p);)p=_.vars.defaults||{},_=h(_.vars.inherit)&&_.parent;A.immediateRender=h(p.immediateRender),c<2?A.runBackwards=1:A.startAt=o[T-1]}return new _n(o[0],A,o[1+T])}function ve(c,o){return c||c===0?o(c):o}function de(c,o){return i(c)&&(o=ie.exec(c))?o[1]:""}function mt(c,o){return c&&l(c)&&"length"in c&&(!o&&!c.length||c.length-1 in c&&l(c[0]))&&!c.nodeType&&c!==Rt}function Ft(c){return c=Se(c)[0]||x("Invalid scope")||{},function(o){var d=c.current||c.nativeElement||c;return Se(o,d.querySelectorAll?d:d===c?x("Invalid scope")||B.createElement("div"):c)}}function Lt(c){return c.sort(function(){return .5-Math.random()})}function Qt(c){if(s(c))return c;var o=l(c)?c:{each:c},d=Qs(o.ease),p=o.from||0,_=parseFloat(o.base)||0,v={},T=0<p&&p<1,A=isNaN(p)||T,C=o.axis,F=p,J=p;return i(p)?F=J={center:.5,edges:.5,end:1}[p]||0:!T&&A&&(F=p[0],J=p[1]),function(it,X,ht){var yt,Ct,Kt,At,St,Mt,pt,Dt,ct,Tt=(ht||o).length,Yt=v[Tt];if(!Yt){if(!(ct=o.grid==="auto"?0:(o.grid||[1,kn])[1])){for(pt=-kn;pt<(pt=ht[ct++].getBoundingClientRect().left)&&ct<Tt;);ct<Tt&&ct--}for(Yt=v[Tt]=[],yt=A?Math.min(ct,Tt)*F-.5:p%ct,Ct=ct===kn?0:A?Tt*J/ct-.5:p/ct|0,Dt=kn,Mt=pt=0;Mt<Tt;Mt++)Kt=Mt%ct-yt,At=Ct-(Mt/ct|0),Yt[Mt]=St=C?Math.abs(C==="y"?At:Kt):Ta(Kt*Kt+At*At),pt<St&&(pt=St),St<Dt&&(Dt=St);p==="random"&&Lt(Yt),Yt.max=pt-Dt,Yt.min=Dt,Yt.v=Tt=(parseFloat(o.amount)||parseFloat(o.each)*(Tt<ct?Tt-1:C?C==="y"?Tt/ct:ct:Math.max(ct,Tt/ct))||0)*(p==="edges"?-1:1),Yt.b=Tt<0?_-Tt:_,Yt.u=de(o.amount||o.each)||0,d=d&&Tt<0?Ad(d):d}return Tt=(Yt[it]-Yt.min)/Yt.max||0,O(Yt.b+(d?d(Tt):Tt)*Yt.v)+Yt.u}}function kt(c){var o=Math.pow(10,((c+"").split(".")[1]||"").length);return function(d){var p=O(Math.round(parseFloat(d)/c)*c*o);return(p-p%1)/o+(r(d)?0:de(d))}}function xe(c,o){var d,p,_=bn(c);return!_&&l(c)&&(d=_=c.radius||kn,c.values?(c=Se(c.values),(p=!r(c[0]))&&(d*=d)):c=kt(c.increment)),ve(o,_?s(c)?function(v){return p=c(v),Math.abs(p-v)<=d?p:v}:function(v){for(var T,A,C=parseFloat(p?v.x:v),F=parseFloat(p?v.y:0),J=kn,it=0,X=c.length;X--;)(T=p?(T=c[X].x-C)*T+(A=c[X].y-F)*A:Math.abs(c[X]-C))<J&&(J=T,it=X);return it=!d||J<=d?c[it]:v,p||it===v||r(v)?it:it+de(v)}:kt(c))}function re(c,o,d,p){return ve(bn(c)?!o:d===!0?!!(d=0):!p,function(){return bn(c)?c[~~(Math.random()*c.length)]:(d=d||1e-5)&&(p=d<1?Math.pow(10,(d+"").length-2):1)&&Math.floor(Math.round((c-d/2+Math.random()*(o-c+.99*d))/d)*d*p)/p})}function Ie(c,o,d){return ve(d,function(p){return c[~~o(p)]})}function Ee(c){for(var o,d,p,_,v=0,T="";~(o=c.indexOf("random(",v));)p=c.indexOf(")",o),_=c.charAt(o+7)==="[",d=c.substr(o+7,p-o-7).match(_?Vt:E),T+=c.substr(v,o-v)+re(_?d:+d[0],_?0:+d[1],+d[2]||1e-5),v=p+1;return T+c.substr(v,c.length-v)}function ke(c,o,d){var p,_,v,T=c.labels,A=kn;for(p in T)(_=T[p]-o)<0==!!d&&_&&A>(_=Math.abs(_))&&(v=p,A=_);return v}function V(c){return st(c),c.scrollTrigger&&c.scrollTrigger.kill(!!wt),c.progress()<1&&rn(c,"onInterrupt"),c}function hn(c){if(c)if(c=!c.name&&c.default||c,u()||c.headless){var o=c.name,d=s(c),p=o&&!d&&c.init?function(){this._props=[]}:c,_={init:R,render:_h,add:fh,kill:Qm,modifier:Km,rawVars:0},v={targetTest:0,get:0,getSetter:gh,aliases:{},register:0};if(Er(),c!==p){if(Be[o])return;nt(p,nt(tt(c,_),v)),un(p.prototype,un(_,tt(c,v))),Be[p.prop=o]=p,c.targetTest&&(mn.push(p),Le[o]=1),o=(o==="css"?"CSS":o.charAt(0).toUpperCase()+o.substr(1))+"Plugin"}b(o,p),c.register&&c.register(Zn,p,Yn)}else Ke.push(c)}function Re(c,o,d){return(6*(c+=c<0?1:1<c?-1:0)<1?o+(d-o)*c*6:c<.5?d:3*c<2?o+(d-o)*(2/3-c)*6:o)*Me+.5|0}function We(c,o,d){var p,_,v,T,A,C,F,J,it,X,ht=c?r(c)?[c>>16,c>>8&Me,c&Me]:0:Un.black;if(!ht){if(c.substr(-1)===","&&(c=c.substr(0,c.length-1)),Un[c])ht=Un[c];else if(c.charAt(0)==="#"){if(c.length<6&&(c="#"+(p=c.charAt(1))+p+(_=c.charAt(2))+_+(v=c.charAt(3))+v+(c.length===5?c.charAt(4)+c.charAt(4):"")),c.length===9)return[(ht=parseInt(c.substr(1,6),16))>>16,ht>>8&Me,ht&Me,parseInt(c.substr(7),16)/255];ht=[(c=parseInt(c.substr(1),16))>>16,c>>8&Me,c&Me]}else if(c.substr(0,3)==="hsl")if(ht=X=c.match(E),o){if(~c.indexOf("="))return ht=c.match(G),d&&ht.length<4&&(ht[3]=1),ht}else T=+ht[0]%360/360,A=ht[1]/100,p=2*(C=ht[2]/100)-(_=C<=.5?C*(A+1):C+A-C*A),3<ht.length&&(ht[3]*=1),ht[0]=Re(T+1/3,p,_),ht[1]=Re(T,p,_),ht[2]=Re(T-1/3,p,_);else ht=c.match(E)||Un.transparent;ht=ht.map(Number)}return o&&!X&&(p=ht[0]/Me,_=ht[1]/Me,v=ht[2]/Me,C=((F=Math.max(p,_,v))+(J=Math.min(p,_,v)))/2,F===J?T=A=0:(it=F-J,A=.5<C?it/(2-F-J):it/(F+J),T=F===p?(_-v)/it+(_<v?6:0):F===_?(v-p)/it+2:(p-_)/it+4,T*=60),ht[0]=~~(T+.5),ht[1]=~~(100*A+.5),ht[2]=~~(100*C+.5)),d&&ht.length<4&&(ht[3]=1),ht}function Ot(c){var o=[],d=[],p=-1;return c.split(Pi).forEach(function(_){var v=_.match(rt)||[];o.push.apply(o,v),d.push(p+=v.length+1)}),o.c=d,o}function sn(c,o,d){var p,_,v,T,A="",C=(c+A).match(Pi),F=o?"hsla(":"rgba(",J=0;if(!C)return c;if(C=C.map(function(it){return(it=We(it,o,1))&&F+(o?it[0]+","+it[1]+"%,"+it[2]+"%,"+it[3]:it.join(","))+")"}),d&&(v=Ot(c),(p=d.c).join(A)!==v.c.join(A)))for(T=(_=c.replace(Pi,"1").split(rt)).length-1;J<T;J++)A+=_[J]+(~p.indexOf(J)?C.shift()||F+"0,0,0,0)":(v.length?v:C.length?C:d).shift());if(!_)for(T=(_=c.split(Pi)).length-1;J<T;J++)A+=_[J]+C[J];return A+_[T]}function ce(c){var o,d=c.join(" ");if(Pi.lastIndex=0,Pi.test(d))return o=Hm.test(d),c[1]=sn(c[1],o),c[0]=sn(c[0],o,Ot(c[1])),!0}function ge(c){var o=(c+"").split("("),d=Ve[o[0]];return d&&1<o.length&&d.config?d.config.apply(null,~c.indexOf("{")?[(function(_){for(var v,T,A,C={},F=_.substr(1,_.length-3).split(":"),J=F[0],it=1,X=F.length;it<X;it++)T=F[it],v=it!==X-1?T.lastIndexOf(","):T.length,A=T.substr(0,v),C[J]=isNaN(A)?A.replace(Xm,"").trim():+A,J=T.substr(v+1).trim();return C})(o[1])]:(function(_){var v=_.indexOf("(")+1,T=_.indexOf(")"),A=_.indexOf("(",v);return _.substring(v,~A&&A<T?_.indexOf(")",T+1):T)})(c).split(",").map(z)):Ve._CE&&Wm.test(c)?Ve._CE("",c):d}function L(c,o){for(var d,p=c._first;p;)p instanceof Ln?L(p,o):!p.vars.yoyoEase||p._yoyo&&p._repeat||p._yoyo===o||(p.timeline?L(p.timeline,o):(d=p._ease,p._ease=p._yEase,p._yEase=d,p._yoyo=o)),p=p._next}function w(c,o,d,p){d===void 0&&(d=function(A){return 1-o(1-A)}),p===void 0&&(p=function(A){return A<.5?o(2*A)/2:1-o(2*(1-A))/2});var _,v={easeIn:o,easeOut:d,easeInOut:p};return U(c,function(T){for(var A in Ve[T]=Et[T]=v,Ve[_=T.toLowerCase()]=d,v)Ve[_+(A==="easeIn"?".in":A==="easeOut"?".out":".inOut")]=Ve[T+"."+A]=v[A]}),v}function j(c){return function(o){return o<.5?(1-c(1-2*o))/2:.5+c(2*(o-.5))/2}}function _t(c,o,d){function p(C){return C===1?1:_*Math.pow(2,-10*C)*hh((C-T)*v)+1}var _=1<=o?o:1,v=(d||(c?.3:.45))/(o<1?o:1),T=v/as*(Math.asin(1/_)||0),A=c==="out"?p:c==="in"?function(C){return 1-p(1-C)}:j(p);return v=as/v,A.config=function(C,F){return _t(c,C,F)},A}function ft(c,o){function d(_){return _?--_*_*((o+1)*_+o)+1:0}o===void 0&&(o=1.70158);var p=c==="out"?d:c==="in"?function(_){return 1-d(1-_)}:j(d);return p.config=function(_){return ft(c,_)},p}var Ut,wt,ot,lt,Rt,ee,B,dt,xt,Pt,Bt,Gt,he,vt,Te,jt,Wt,ye,cn,Dn,Ar,Es,Sa,Rs,Cs,Xn,rs,ba,Nn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ei={duration:.5,overwrite:!1,delay:0},kn=1e8,Je=1/kn,as=2*Math.PI,lh=as/4,Uo=0,Ta=Math.sqrt,ch=Math.cos,hh=Math.sin,Fo=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},bn=Array.isArray,E=/(?:-?\.?\d|\.)+/gi,G=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,rt=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Q=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,et=/[+-]=-?[.\d]+/,Vt=/[^,'"\[\]\s]+/gi,ie=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Et={},Zt={suppressEvents:!0,isStart:!0,kill:!1},ae={suppressEvents:!0,kill:!1},pe={suppressEvents:!0},Le={},te=[],Ce={},Be={},Xe={},qe=30,mn=[],ne="",un=function(o,d){for(var p in d)o[p]=d[p];return o},Oe=function(o,d){var p=Math.floor(o/=d);return o&&p===o?p-1:p},Ri=function(o){var d=o.data;return d==="isFromStart"||d==="isStart"},Pn={_start:0,endTime:R,totalDuration:R},In=function c(o,d,p){var _,v,T,A=o.labels,C=o._recent||Pn,F=o.duration()>=kn?C.endTime(!1):o._dur;return i(d)&&(isNaN(d)||d in A)?(v=d.charAt(0),T=d.substr(-1)==="%",_=d.indexOf("="),v==="<"||v===">"?(0<=_&&(d=d.replace(/=/,"")),(v==="<"?C._start:C.endTime(0<=C._repeat))+(parseFloat(d.substr(1))||0)*(T?(_<0?C:p).totalDuration()/100:1)):_<0?(d in A||(A[d]=F),A[d]):(v=parseFloat(d.charAt(_-1)+d.substr(_+1)),T&&p&&(v=v/100*(bn(p)?p[0]:p).totalDuration()),1<_?c(o,d.substr(0,_-1),p)+v:F+v)):d==null?F:+d},qn=function(o,d,p){return p<o?o:d<p?d:p},Ci=[].slice,Se=function(o,d,p){return ot&&!d&&ot.selector?ot.selector(o):!i(o)||p||!ee&&Er()?bn(o)?(function(v,T,A){return A===void 0&&(A=[]),v.forEach(function(C){return i(C)&&!T||mt(C,1)?A.push.apply(A,Se(C)):A.push(C)})||A})(o,p):mt(o)?Ci.call(o,0):o?[o]:[]:Ci.call((d||B).querySelectorAll(o),0)},gn=function(o,d,p,_,v){var T=d-o,A=_-p;return ve(v,function(C){return p+((C-o)/T*A||0)})},rn=function(o,d,p){var _,v,T,A=o.vars,C=A[d],F=ot,J=o._ctx;if(C)return _=A[d+"Params"],v=A.callbackScope||o,p&&te.length&&I(),J&&(ot=J),T=_?C.apply(v,_):C.call(v),ot=F,T},Ke=[],Me=255,Un={aqua:[0,Me,Me],lime:[0,Me,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Me],navy:[0,0,128],white:[Me,Me,Me],olive:[128,128,0],yellow:[Me,Me,0],orange:[Me,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Me,0,0],pink:[Me,192,203],cyan:[0,Me,Me],transparent:[Me,Me,Me,0]},Pi=(function(){var c,o="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";for(c in Un)o+="|"+c+"\\b";return new RegExp(o+")","gi")})(),Hm=/hsl[a]?\(/,si=(cn=Date.now,Dn=500,Ar=33,Es=cn(),Sa=Es,Cs=Rs=1e3/240,jt={time:0,frame:0,tick:function(){uh(!0)},deltaRatio:function(o){return Wt/(1e3/(o||60))},wake:function(){xt&&(!ee&&u()&&(Rt=ee=window,B=Rt.document||{},Et.gsap=Zn,(Rt.gsapVersions||(Rt.gsapVersions=[])).push(Zn.version),g(dt||Rt.GreenSockGlobals||!Rt.gsap&&Rt||{}),Ke.forEach(hn)),Te=typeof requestAnimationFrame<"u"&&requestAnimationFrame,he&&jt.sleep(),vt=Te||function(o){return setTimeout(o,Cs-1e3*jt.time+1|0)},Gt=1,uh(2))},sleep:function(){(Te?cancelAnimationFrame:clearTimeout)(he),Gt=0,vt=R},lagSmoothing:function(o,d){Dn=o||1/0,Ar=Math.min(d||33,Dn)},fps:function(o){Rs=1e3/(o||240),Cs=1e3*jt.time+Rs},add:function(o,d,p){var _=d?function(v,T,A,C){o(v,T,A,C),jt.remove(_)}:o;return jt.remove(o),Xn[p?"unshift":"push"](_),Er(),_},remove:function(o,d){~(d=Xn.indexOf(o))&&Xn.splice(d,1)&&d<=ye&&ye--},_listeners:Xn=[]}),Er=function(){return!Gt&&si.wake()},Ve={},Wm=/^[\d.\-M][\d.\-,\s]/,Xm=/["']/g,Ad=function(o){return function(d){return 1-o(1-d)}},Qs=function(o,d){return o&&(s(o)?o:Ve[o]||ge(o))||d};function uh(c){var o,d,p,_,v=cn()-Sa,T=c===!0;if((Dn<v||v<0)&&(Es+=v-Ar),(0<(o=(p=(Sa+=v)-Es)-Cs)||T)&&(_=++jt.frame,Wt=p-1e3*jt.time,jt.time=p/=1e3,Cs+=o+(Rs<=o?4:Rs-o),d=1),T||(he=vt(uh)),d)for(ye=0;ye<Xn.length;ye++)Xn[ye](p,Wt,_,c)}function Ed(c){return c<ba?rs*c*c:c<.7272727272727273?rs*Math.pow(c-1.5/2.75,2)+.75:c<.9090909090909092?rs*(c-=2.25/2.75)*c+.9375:rs*Math.pow(c-2.625/2.75,2)+.984375}U("Linear,Quad,Cubic,Quart,Quint,Strong",function(c,o){var d=o<5?o+1:o;w(c+",Power"+(d-1),o?function(p){return Math.pow(p,d)}:function(p){return p},function(p){return 1-Math.pow(1-p,d)},function(p){return p<.5?Math.pow(2*p,d)/2:1-Math.pow(2*(1-p),d)/2})}),Ve.Linear.easeNone=Ve.none=Ve.Linear.easeIn,w("Elastic",_t("in"),_t("out"),_t()),rs=7.5625,ba=1/2.75,w("Bounce",function(c){return 1-Ed(1-c)},Ed),w("Expo",function(c){return c?Math.pow(2,10*(c-1)):0}),w("Circ",function(c){return-(Ta(1-c*c)-1)}),w("Sine",function(c){return c===1?1:1-ch(c*lh)}),w("Back",ft("in"),ft("out"),ft()),Ve.SteppedEase=Ve.steps=Et.SteppedEase={config:function(o,d){o===void 0&&(o=1);var p=1/o,_=o+(d?0:1),v=d?1:0;return function(T){return((_*qn(0,.99999999,T)|0)+v)*p}}},Ei.ease=Ve["quad.out"],U("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(c){return ne+=c+","+c+"Params,"});var Ye,Rd=function(o,d){this.id=Uo++,(o._gsap=this).target=o,this.harness=d,this.get=d?d.get:N,this.set=d?d.getSetter:gh},wa=((Ye=Cd.prototype).delay=function(o){return o||o===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+o-this._delay),this._delay=o,this):this._delay},Ye.duration=function(o){return arguments.length?this.totalDuration(0<this._repeat?o+(o+this._rDelay)*this._repeat:o):this.totalDuration()&&this._dur},Ye.totalDuration=function(o){return arguments.length?(this._dirty=0,se(this,this._repeat<0?o:(o-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},Ye.totalTime=function(o,d){if(Er(),!arguments.length)return this._tTime;var p=this._dp;if(p&&p.smoothChildTiming&&this._ts){for(ut(this,o),!p._dp||p.parent||zt(p,this);p&&p.parent;)p.parent._time!==p._start+(0<=p._ts?p._tTime/p._ts:(p.totalDuration()-p._tTime)/-p._ts)&&p.totalTime(p._tTime,!0),p=p.parent;!this.parent&&this._dp.autoRemoveChildren&&(0<this._ts&&o<this._tDur||this._ts<0&&0<o||!this._tDur&&!o)&&qt(this._dp,this,this._start-this._delay)}return(this._tTime!==o||!this._dur&&!d||this._initted&&Math.abs(this._zTime)===Je||!o&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=o),Z(this,o,d)),this},Ye.time=function(o,d){return arguments.length?this.totalTime(Math.min(this.totalDuration(),o+gt(this))%(this._dur+this._rDelay)||(o?this._dur:0),d):this._time},Ye.totalProgress=function(o,d){return arguments.length?this.totalTime(this.totalDuration()*o,d):this.totalDuration()?Math.min(1,this._tTime/this._tDur):0<this.rawTime()?1:0},Ye.progress=function(o,d){return arguments.length?this.totalTime(this.duration()*(!this._yoyo||1&this.iteration()?o:1-o)+gt(this),d):this.duration()?Math.min(1,this._time/this._dur):0<this.rawTime()?1:0},Ye.iteration=function(o,d){var p=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(o-1)*p,d):this._repeat?Oe(this._tTime,p)+1:1},Ye.timeScale=function(o,d){if(!arguments.length)return this._rts===-Je?0:this._rts;if(this._rts===o)return this;var p=this.parent&&this._ts?bt(this.parent._time,this):this._tTime;return this._rts=+o||0,this._ts=this._ps||o===-Je?0:this._rts,this.totalTime(qn(-Math.abs(this._delay),this._tDur,p),d!==!1),Jt(this),(function(v){for(var T=v.parent;T&&T.parent;)T._dirty=1,T.totalDuration(),T=T.parent;return v})(this)},Ye.paused=function(o){return arguments.length?(this._ps!==o&&((this._ps=o)?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Er(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Je&&(this._tTime-=Je)))),this):this._ps},Ye.startTime=function(o){if(arguments.length){this._start=o;var d=this.parent||this._dp;return!d||!d._sort&&this.parent||qt(d,this,o-this._delay),this}return this._start},Ye.endTime=function(o){return this._start+(h(o)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},Ye.rawTime=function(o){var d=this.parent||this._dp;return d?o&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?bt(d.rawTime(o),this):this._tTime:this._tTime},Ye.revert=function(o){o===void 0&&(o=pe);var d=wt;return wt=o,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(o),this.totalTime(-.01,o.suppressEvents)),this.data!=="nested"&&o.kill!==!1&&this.kill(),wt=d,this},Ye.globalTime=function(o){for(var d=this,p=arguments.length?o:d.rawTime();d;)p=d._start+p/(Math.abs(d._ts)||1),d=d._dp;return!this.parent&&this._sat?this._sat.globalTime(o):p},Ye.repeat=function(o){return arguments.length?(this._repeat=o===1/0?-2:o,$e(this)):this._repeat===-2?1/0:this._repeat},Ye.repeatDelay=function(o){if(arguments.length){var d=this._time;return this._rDelay=o,$e(this),d?this.time(d):this}return this._rDelay},Ye.yoyo=function(o){return arguments.length?(this._yoyo=o,this):this._yoyo},Ye.seek=function(o,d){return this.totalTime(In(this,o),h(d))},Ye.restart=function(o,d){return this.play().totalTime(o?-this._delay:0,h(d))},Ye.play=function(o,d){return o!=null&&this.seek(o,d),this.reversed(!1).paused(!1)},Ye.reverse=function(o,d){return o!=null&&this.seek(o||this.totalDuration(),d),this.reversed(!0).paused(!1)},Ye.pause=function(o,d){return o!=null&&this.seek(o,d),this.paused(!0)},Ye.resume=function(){return this.paused(!1)},Ye.reversed=function(o){return arguments.length?(!!o!==this.reversed()&&this.timeScale(-this._rts||(o?-Je:0)),this):this._rts<0},Ye.invalidate=function(){return this._initted=this._act=0,this._zTime=-Je,this},Ye.isActive=function(){var o,d=this.parent||this._dp,p=this._start;return!(d&&!(this._ts&&this._initted&&d.isActive()&&(o=d.rawTime(!0))>=p&&o<this.endTime(!0)-Je))},Ye.eventCallback=function(o,d,p){var _=this.vars;return 1<arguments.length?(d?(_[o]=d,p&&(_[o+"Params"]=p),o==="onUpdate"&&(this._onUpdate=d)):delete _[o],this):_[o]},Ye.then=function(o){var d=this;return new Promise(function(p){function _(){var T=d.then;d.then=null,s(v)&&(v=v(d))&&(v.then||v===d)&&(d.then=T),p(v),d.then=T}var v=s(o)?o:q;d._initted&&d.totalProgress()===1&&0<=d._ts||!d._tTime&&d._ts<0?_():d._prom=_})},Ye.kill=function(){V(this)},Cd);function Cd(c){this.vars=c,this._delay=+c.delay||0,(this._repeat=c.repeat===1/0?-2:c.repeat||0)&&(this._rDelay=c.repeatDelay||0,this._yoyo=!!c.yoyo||!!c.yoyoEase),this._ts=1,se(this,+c.duration,1,1),this.data=c.data,ot&&(this._ctx=ot).data.push(this),Gt||si.wake()}nt(wa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Je,_prom:0,_ps:!1,_rts:1});var Ln=(function(c){function o(p,_){var v;return p===void 0&&(p={}),(v=c.call(this,p)||this).labels={},v.smoothChildTiming=!!p.smoothChildTiming,v.autoRemoveChildren=!!p.autoRemoveChildren,v._sort=h(p.sortChildren),lt&&qt(p.parent||lt,e(v),_),p.reversed&&v.reverse(),p.paused&&v.paused(!0),p.scrollTrigger&&le(e(v),p.scrollTrigger),v}t(o,c);var d=o.prototype;return d.to=function(_,v,T){return oe(0,arguments,this),this},d.from=function(_,v,T){return oe(1,arguments,this),this},d.fromTo=function(_,v,T,A){return oe(2,arguments,this),this},d.set=function(_,v,T){return v.duration=0,v.parent=this,k(v).repeatDelay||(v.repeat=0),v.immediateRender=!!v.immediateRender,new _n(_,v,In(this,T),1),this},d.call=function(_,v,T){return qt(this,_n.delayedCall(0,_,v),T)},d.staggerTo=function(_,v,T,A,C,F,J){return T.duration=v,T.stagger=T.stagger||A,T.onComplete=F,T.onCompleteParams=J,T.parent=this,new _n(_,T,In(this,C)),this},d.staggerFrom=function(_,v,T,A,C,F,J){return T.runBackwards=1,k(T).immediateRender=h(T.immediateRender),this.staggerTo(_,v,T,A,C,F,J)},d.staggerFromTo=function(_,v,T,A,C,F,J,it){return A.startAt=T,k(A).immediateRender=h(A.immediateRender),this.staggerTo(_,v,A,C,F,J,it)},d.render=function(_,v,T){var A,C,F,J,it,X,ht,yt,Ct,Kt,At,St,Mt=this._time,pt=this._dirty?this.totalDuration():this._tDur,Dt=this._dur,ct=_<=0?0:O(_),Tt=this._zTime<0!=_<0&&(this._initted||!Dt);if(this!==lt&&pt<ct&&0<=_&&(ct=pt),ct!==this._tTime||T||Tt){if(Mt!==this._time&&Dt&&(ct+=this._time-Mt,_+=this._time-Mt),A=ct,Ct=this._start,X=!(yt=this._ts),Tt&&(Dt||(Mt=this._zTime),!_&&v||(this._zTime=_)),this._repeat){if(At=this._yoyo,it=Dt+this._rDelay,this._repeat<-1&&_<0)return this.totalTime(100*it+_,v,T);if(A=O(ct%it),ct===pt?(J=this._repeat,A=Dt):((J=~~(ct/it))&&J===ct/it&&(A=Dt,J--),Dt<A&&(A=Dt)),Kt=Oe(this._tTime,it),!Mt&&this._tTime&&Kt!==J&&this._tTime-Kt*it-this._dur<=0&&(Kt=J),At&&1&J&&(A=Dt-A,St=1),J!==Kt&&!this._lock){var Yt=At&&1&Kt,De=Yt===(At&&1&J);if(J<Kt&&(Yt=!Yt),Mt=Yt?0:ct%Dt?Dt:ct,this._lock=1,this.render(Mt||(St?0:O(J*it)),v,!Dt)._lock=0,this._tTime=ct,!v&&this.parent&&rn(this,"onRepeat"),this.vars.repeatRefresh&&!St&&(this.invalidate()._lock=1),Mt&&Mt!==this._time||X!=!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(Dt=this._dur,pt=this._tDur,De&&(this._lock=2,Mt=Yt?Dt:-1e-4,this.render(Mt,!0),this.vars.repeatRefresh&&!St&&this.invalidate()),this._lock=0,!this._ts&&!X)return this;L(this,St)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(ht=(function(Ge,Qe,He){var we;if(Qe<He)for(we=Ge._first;we&&we._start<=He;){if(we.data==="isPause"&&we._start>Qe)return we;we=we._next}else for(we=Ge._last;we&&we._start>=He;){if(we.data==="isPause"&&we._start<Qe)return we;we=we._prev}})(this,O(Mt),O(A)))&&(ct-=A-(A=ht._start)),this._tTime=ct,this._time=A,this._act=!yt,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=_,Mt=0),!Mt&&A&&!v&&!J&&(rn(this,"onStart"),this._tTime!==ct))return this;if(Mt<=A&&0<=_)for(C=this._first;C;){if(F=C._next,(C._act||A>=C._start)&&C._ts&&ht!==C){if(C.parent!==this)return this.render(_,v,T);if(C.render(0<C._ts?(A-C._start)*C._ts:(C._dirty?C.totalDuration():C._tDur)+(A-C._start)*C._ts,v,T),A!==this._time||!this._ts&&!X){ht=0,F&&(ct+=this._zTime=-Je);break}}C=F}else{C=this._last;for(var Pe=_<0?_:A;C;){if(F=C._prev,(C._act||Pe<=C._end)&&C._ts&&ht!==C){if(C.parent!==this)return this.render(_,v,T);if(C.render(0<C._ts?(Pe-C._start)*C._ts:(C._dirty?C.totalDuration():C._tDur)+(Pe-C._start)*C._ts,v,T||wt&&(C._initted||C._startAt)),A!==this._time||!this._ts&&!X){ht=0,F&&(ct+=this._zTime=Pe?-Je:Je);break}}C=F}}if(ht&&!v&&(this.pause(),ht.render(Mt<=A?0:-Je)._zTime=Mt<=A?1:-1,this._ts))return this._start=Ct,Jt(this),this.render(_,v,T);this._onUpdate&&!v&&rn(this,"onUpdate",!0),(ct===pt&&this._tTime>=this.totalDuration()||!ct&&Mt)&&(Ct!==this._start&&Math.abs(yt)===Math.abs(this._ts)||this._lock||(!_&&Dt||!(ct===pt&&0<this._ts||!ct&&this._ts<0)||st(this,1),v||_<0&&!Mt||!ct&&!Mt&&pt||(rn(this,ct===pt&&0<=_?"onComplete":"onReverseComplete",!0),!this._prom||ct<pt&&0<this.timeScale()||this._prom())))}return this},d.add=function(_,v){var T=this;if(r(v)||(v=In(this,v,_)),!(_ instanceof wa)){if(bn(_))return _.forEach(function(A){return T.add(A,v)}),this;if(i(_))return this.addLabel(_,v);if(!s(_))return this;_=_n.delayedCall(0,_)}return this!==_?qt(this,_,v):this},d.getChildren=function(_,v,T,A){_===void 0&&(_=!0),v===void 0&&(v=!0),T===void 0&&(T=!0),A===void 0&&(A=-kn);for(var C=[],F=this._first;F;)F._start>=A&&(F instanceof _n?v&&C.push(F):(T&&C.push(F),_&&C.push.apply(C,F.getChildren(!0,v,T)))),F=F._next;return C},d.getById=function(_){for(var v=this.getChildren(1,1,1),T=v.length;T--;)if(v[T].vars.id===_)return v[T]},d.remove=function(_){return i(_)?this.removeLabel(_):s(_)?this.killTweensOf(_):(H(this,_),_===this._recent&&(this._recent=this._last),Y(this))},d.totalTime=function(_,v){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=O(si.time-(0<this._ts?_/this._ts:(this.totalDuration()-_)/-this._ts))),c.prototype.totalTime.call(this,_,v),this._forcing=0,this):this._tTime},d.addLabel=function(_,v){return this.labels[_]=In(this,v),this},d.removeLabel=function(_){return delete this.labels[_],this},d.addPause=function(_,v,T){var A=_n.delayedCall(0,v||R,T);return A.data="isPause",this._hasPause=1,qt(this,A,In(this,_))},d.removePause=function(_){var v=this._first;for(_=In(this,_);v;)v._start===_&&v.data==="isPause"&&st(v),v=v._next},d.killTweensOf=function(_,v,T){for(var A=this.getTweensOf(_,T),C=A.length;C--;)Ps!==A[C]&&A[C].kill(_,v);return this},d.getTweensOf=function(_,v){for(var T,A=[],C=Se(_),F=this._first,J=r(v);F;)F instanceof _n?M(F._targets,C)&&(J?(!Ps||F._initted&&F._ts)&&F.globalTime(0)<=v&&F.globalTime(F.totalDuration())>v:!v||F.isActive())&&A.push(F):(T=F.getTweensOf(C,v)).length&&A.push.apply(A,T),F=F._next;return A},d.tweenTo=function(_,v){v=v||{};var T,A=this,C=In(A,_),F=v.startAt,J=v.onStart,it=v.onStartParams,X=v.immediateRender,ht=_n.to(A,nt({ease:v.ease||"none",lazy:!1,immediateRender:!1,time:C,overwrite:"auto",duration:v.duration||Math.abs((C-(F&&"time"in F?F.time:A._time))/A.timeScale())||Je,onStart:function(){if(A.pause(),!T){var Ct=v.duration||Math.abs((C-(F&&"time"in F?F.time:A._time))/A.timeScale());ht._dur!==Ct&&se(ht,Ct,0,1).render(ht._time,!0,!0),T=1}J&&J.apply(ht,it||[])}},v));return X?ht.render(0):ht},d.tweenFromTo=function(_,v,T){return this.tweenTo(v,nt({startAt:{time:In(this,_)}},T))},d.recent=function(){return this._recent},d.nextLabel=function(_){return _===void 0&&(_=this._time),ke(this,In(this,_))},d.previousLabel=function(_){return _===void 0&&(_=this._time),ke(this,In(this,_),1)},d.currentLabel=function(_){return arguments.length?this.seek(_,!0):this.previousLabel(this._time+Je)},d.shiftChildren=function(_,v,T){T===void 0&&(T=0);for(var A,C=this._first,F=this.labels;C;)C._start>=T&&(C._start+=_,C._end+=_),C=C._next;if(v)for(A in F)F[A]>=T&&(F[A]+=_);return Y(this)},d.invalidate=function(_){var v=this._first;for(this._lock=0;v;)v.invalidate(_),v=v._next;return c.prototype.invalidate.call(this,_)},d.clear=function(_){_===void 0&&(_=!0);for(var v,T=this._first;T;)v=T._next,this.remove(T),T=v;return this._dp&&(this._time=this._tTime=this._pTime=0),_&&(this.labels={}),Y(this)},d.totalDuration=function(_){var v,T,A,C=0,F=this,J=F._last,it=kn;if(arguments.length)return F.timeScale((F._repeat<0?F.duration():F.totalDuration())/(F.reversed()?-_:_));if(F._dirty){for(A=F.parent;J;)v=J._prev,J._dirty&&J.totalDuration(),it<(T=J._start)&&F._sort&&J._ts&&!F._lock?(F._lock=1,qt(F,J,T-J._delay,1)._lock=0):it=T,T<0&&J._ts&&(C-=T,(!A&&!F._dp||A&&A.smoothChildTiming)&&(F._start+=T/F._ts,F._time-=T,F._tTime-=T),F.shiftChildren(-T,!1,-1/0),it=0),J._end>C&&J._ts&&(C=J._end),J=v;se(F,F===lt&&F._time>C?F._time:C,1,1),F._dirty=0}return F._tDur},o.updateRoot=function(_){if(lt._ts&&(Z(lt,bt(_,lt)),Pt=si.frame),si.frame>=qe){qe+=Nn.autoSleep||120;var v=lt._first;if((!v||!v._ts)&&Nn.autoSleep&&si._listeners.length<2){for(;v&&!v._ts;)v=v._next;v||si.sleep()}}},o})(wa);nt(Ln.prototype,{_lock:0,_hasPause:0,_forcing:0});function Pd(c,o,d,p,_,v){var T,A,C,F;if(Be[c]&&(T=new Be[c]).init(_,T.rawVars?o[c]:(function(it,X,ht,yt,Ct){if(s(it)&&(it=Aa(it,Ct,X,ht,yt)),!l(it)||it.style&&it.nodeType||bn(it)||Fo(it))return i(it)?Aa(it,Ct,X,ht,yt):it;var Kt,At={};for(Kt in it)At[Kt]=Aa(it[Kt],Ct,X,ht,yt);return At})(o[c],p,_,v,d),d,p,v)!==!1&&(d._pt=A=new Yn(d._pt,_,c,0,1,T.render,T,0,T.priority),d!==Bt))for(C=d._ptLookup[d._targets.indexOf(_)],F=T._props.length;F--;)C[T._props[F]]=A;return T}function qm(c,o,d,p){var _,v,T=o.ease||p||"power1.inOut";if(bn(o))v=d[c]||(d[c]=[]),o.forEach(function(A,C){return v.push({t:C/(o.length-1)*100,v:A,e:T})});else for(_ in o)v=d[_]||(d[_]=[]),_==="ease"||v.push({t:parseFloat(c),v:o[_],e:T})}var Ps,dh,fh=function(o,d,p,_,v,T,A,C,F,J){s(_)&&(_=_(v||0,o,T));var it,X=o[d],ht=p!=="get"?p:s(X)?F?o[d.indexOf("set")||!s(o["get"+d.substr(3)])?d:"get"+d.substr(3)](F):o[d]():X,yt=s(X)?F?$m:Dd:mh;if(i(_)&&(~_.indexOf("random(")&&(_=Ee(_)),_.charAt(1)==="="&&(!(it=D(ht,_)+(de(ht)||0))&&it!==0||(_=it))),!J||ht!==_||dh)return isNaN(ht*_)||_===""?(X||d in o||m(d,_),function(Kt,At,St,Mt,pt,Dt,ct){var Tt,Yt,De,Pe,Ue,Ge,Qe,He,we=new Yn(this._pt,Kt,At,0,1,Ud,null,pt),je=0,Tn=0;for(we.b=St,we.e=Mt,St+="",(Qe=~(Mt+="").indexOf("random("))&&(Mt=Ee(Mt)),Dt&&(Dt(He=[St,Mt],Kt,At),St=He[0],Mt=He[1]),Yt=St.match(Q)||[];Tt=Q.exec(Mt);)Pe=Tt[0],Ue=Mt.substring(je,Tt.index),De?De=(De+1)%5:Ue.substr(-5)==="rgba("&&(De=1),Pe!==Yt[Tn++]&&(Ge=parseFloat(Yt[Tn-1])||0,we._pt={_next:we._pt,p:Ue||Tn===1?Ue:",",s:Ge,c:Pe.charAt(1)==="="?D(Ge,Pe)-Ge:parseFloat(Pe)-Ge,m:De&&De<4?Math.round:0},je=Q.lastIndex);return we.c=je<Mt.length?Mt.substring(je,Mt.length):"",we.fp=ct,(et.test(Mt)||Qe)&&(we.e=0),this._pt=we}.call(this,o,d,ht,_,yt,C||Nn.stringFilter,F)):(it=new Yn(this._pt,o,d,+ht||0,_-(ht||0),typeof X=="boolean"?Jm:Nd,0,yt),F&&(it.fp=F),A&&it.modifier(A,this,o),this._pt=it)},ph=function c(o,d,p){var _,v,T,A,C,F,J,it,X,ht,yt,Ct,Kt,At=o.vars,St=At.ease,Mt=At.startAt,pt=At.immediateRender,Dt=At.lazy,ct=At.onUpdate,Tt=At.runBackwards,Yt=At.yoyoEase,De=At.keyframes,Pe=At.autoRevert,Ue=o._dur,Ge=o._startAt,Qe=o._targets,He=o.parent,we=He&&He.data==="nested"?He.vars.targets:Qe,je=o._overwrite==="auto"&&!Ut,Tn=o.timeline;if(!Tn||De&&St||(St="none"),o._ease=Qs(St,Ei.ease),o._yEase=Yt?Ad(Qs(Yt===!0?St:Yt,Ei.ease)):0,Yt&&o._yoyo&&!o._repeat&&(Yt=o._yEase,o._yEase=o._ease,o._ease=Yt),o._from=!Tn&&!!At.runBackwards,!Tn||De&&!At.stagger){if(Ct=(it=Qe[0]?S(Qe[0]).harness:0)&&At[it.prop],_=tt(At,Le),Ge&&(Ge._zTime<0&&Ge.progress(1),d<0&&Tt&&pt&&!Pe?Ge.render(-1,!0):Ge.revert(Tt&&Ue?ae:Zt),Ge._lazy=0),Mt){if(st(o._startAt=_n.set(Qe,nt({data:"isStart",overwrite:!1,parent:He,immediateRender:!0,lazy:!Ge&&h(Dt),startAt:null,delay:0,onUpdate:ct&&function(){return rn(o,"onUpdate")},stagger:0},Mt))),o._startAt._dp=0,o._startAt._sat=o,d<0&&(wt||!pt&&!Pe)&&o._startAt.revert(ae),pt&&Ue&&d<=0&&p<=0)return void(d&&(o._zTime=d))}else if(Tt&&Ue&&!Ge)if(d&&(pt=!1),T=nt({overwrite:!1,data:"isFromStart",lazy:pt&&!Ge&&h(Dt),immediateRender:pt,stagger:0,parent:He},_),Ct&&(T[it.prop]=Ct),st(o._startAt=_n.set(Qe,T)),o._startAt._dp=0,o._startAt._sat=o,d<0&&(wt?o._startAt.revert(ae):o._startAt.render(-1,!0)),o._zTime=d,pt){if(!d)return}else c(o._startAt,Je,Je);for(o._pt=o._ptCache=0,Dt=Ue&&h(Dt)||Dt&&!Ue,v=0;v<Qe.length;v++){if(J=(C=Qe[v])._gsap||y(Qe)[v]._gsap,o._ptLookup[v]=ht={},Ce[J.id]&&te.length&&I(),yt=we===Qe?v:we.indexOf(C),it&&(X=new it).init(C,Ct||_,o,yt,we)!==!1&&(o._pt=A=new Yn(o._pt,C,X.name,0,1,X.render,X,0,X.priority),X._props.forEach(function(ri){ht[ri]=A}),X.priority&&(F=1)),!it||Ct)for(T in _)Be[T]&&(X=Pd(T,_,o,yt,C,we))?X.priority&&(F=1):ht[T]=A=fh.call(o,C,T,"get",_[T],yt,we,0,At.stringFilter);o._op&&o._op[v]&&o.kill(C,o._op[v]),je&&o._pt&&(Ps=o,lt.killTweensOf(C,ht,o.globalTime(d)),Kt=!o.parent,Ps=0),o._pt&&Dt&&(Ce[J.id]=1)}F&&Fd(o),o._onInit&&o._onInit(o)}o._onUpdate=ct,o._initted=(!o._op||o._pt)&&!Kt,De&&d<=0&&Tn.render(kn,!0,!0)},Aa=function(o,d,p,_,v){return s(o)?o.call(d,p,_,v):i(o)&&~o.indexOf("random(")?Ee(o):o},Id=ne+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Ld={};U(Id+",id,stagger,delay,duration,paused,scrollTrigger",function(c){return Ld[c]=1});var _n=(function(c){function o(p,_,v,T){var A;typeof _=="number"&&(v.duration=_,_=v,v=null);var C,F,J,it,X,ht,yt,Ct,Kt=(A=c.call(this,T?_:k(_))||this).vars,At=Kt.duration,St=Kt.delay,Mt=Kt.immediateRender,pt=Kt.stagger,Dt=Kt.overwrite,ct=Kt.keyframes,Tt=Kt.defaults,Yt=Kt.scrollTrigger,De=Kt.yoyoEase,Pe=_.parent||lt,Ue=(bn(p)||Fo(p)?r(p[0]):"length"in _)?[p]:Se(p);if(A._targets=Ue.length?y(Ue):x("GSAP target "+p+" not found. https://gsap.com",!Nn.nullTargetWarn)||[],A._ptLookup=[],A._overwrite=Dt,ct||pt||f(At)||f(St)){if(_=A.vars,(C=A.timeline=new Ln({data:"nested",defaults:Tt||{},targets:Pe&&Pe.data==="nested"?Pe.vars.targets:Ue})).kill(),C.parent=C._dp=e(A),C._start=0,pt||f(At)||f(St)){if(it=Ue.length,yt=pt&&Qt(pt),l(pt))for(X in pt)~Id.indexOf(X)&&((Ct=Ct||{})[X]=pt[X]);for(F=0;F<it;F++)(J=tt(_,Ld)).stagger=0,De&&(J.yoyoEase=De),Ct&&un(J,Ct),ht=Ue[F],J.duration=+Aa(At,e(A),F,ht,Ue),J.delay=(+Aa(St,e(A),F,ht,Ue)||0)-A._delay,!pt&&it===1&&J.delay&&(A._delay=St=J.delay,A._start+=St,J.delay=0),C.to(ht,J,yt?yt(F,ht,Ue):0),C._ease=Ve.none;C.duration()?At=St=0:A.timeline=0}else if(ct){k(nt(C.vars.defaults,{ease:"none"})),C._ease=Qs(ct.ease||_.ease||"none");var Ge,Qe,He,we=0;if(bn(ct))ct.forEach(function(je){return C.to(Ue,je,">")}),C.duration();else{for(X in J={},ct)X==="ease"||X==="easeEach"||qm(X,ct[X],J,ct.easeEach);for(X in J)for(Ge=J[X].sort(function(je,Tn){return je.t-Tn.t}),F=we=0;F<Ge.length;F++)(He={ease:(Qe=Ge[F]).e,duration:(Qe.t-(F?Ge[F-1].t:0))/100*At})[X]=Qe.v,C.to(Ue,He,we),we+=He.duration;C.duration()<At&&C.to({},{duration:At-C.duration()})}}At||A.duration(At=C.duration())}else A.timeline=0;return Dt!==!0||Ut||(Ps=e(A),lt.killTweensOf(Ue),Ps=0),qt(Pe,e(A),v),_.reversed&&A.reverse(),_.paused&&A.paused(!0),(Mt||!At&&!ct&&A._start===O(Pe._time)&&h(Mt)&&(function je(Tn){return!Tn||Tn._ts&&je(Tn.parent)})(e(A))&&Pe.data!=="nested")&&(A._tTime=-Je,A.render(Math.max(0,-St)||0)),Yt&&le(e(A),Yt),A}t(o,c);var d=o.prototype;return d.render=function(_,v,T){var A,C,F,J,it,X,ht,yt,Ct,Kt=this._time,At=this._tDur,St=this._dur,Mt=_<0,pt=At-Je<_&&!Mt?At:_<Je?0:_;if(St){if(pt!==this._tTime||!_||T||!this._initted&&this._tTime||this._startAt&&this._zTime<0!=Mt){if(A=pt,yt=this.timeline,this._repeat){if(J=St+this._rDelay,this._repeat<-1&&Mt)return this.totalTime(100*J+_,v,T);if(A=O(pt%J),pt===At?(F=this._repeat,A=St):((F=~~(pt/J))&&F===O(pt/J)&&(A=St,F--),St<A&&(A=St)),(X=this._yoyo&&1&F)&&(Ct=this._yEase,A=St-A),it=Oe(this._tTime,J),A===Kt&&!T&&this._initted&&F===it)return this._tTime=pt,this;F!==it&&(yt&&this._yEase&&L(yt,X),this.vars.repeatRefresh&&!X&&!this._lock&&this._time!==J&&this._initted&&(this._lock=T=1,this.render(O(J*F),!0).invalidate()._lock=0))}if(!this._initted){if(Ht(this,Mt?_:A,T,v,pt))return this._tTime=0,this;if(!(Kt===this._time||T&&this.vars.repeatRefresh&&F!==it))return this;if(St!==this._dur)return this.render(_,v,T)}if(this._tTime=pt,this._time=A,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=ht=(Ct||this._ease)(A/St),this._from&&(this.ratio=ht=1-ht),A&&!Kt&&!v&&!F&&(rn(this,"onStart"),this._tTime!==pt))return this;for(C=this._pt;C;)C.r(ht,C.d),C=C._next;yt&&yt.render(_<0?_:yt._dur*yt._ease(A/this._dur),v,T)||this._startAt&&(this._zTime=_),this._onUpdate&&!v&&(Mt&&at(this,_,0,T),rn(this,"onUpdate")),this._repeat&&F!==it&&this.vars.onRepeat&&!v&&this.parent&&rn(this,"onRepeat"),pt!==this._tDur&&pt||this._tTime!==pt||(Mt&&!this._onUpdate&&at(this,_,0,!0),!_&&St||!(pt===this._tDur&&0<this._ts||!pt&&this._ts<0)||st(this,1),v||Mt&&!Kt||!(pt||Kt||X)||(rn(this,pt===At?"onComplete":"onReverseComplete",!0),!this._prom||pt<At&&0<this.timeScale()||this._prom()))}}else(function(ct,Tt,Yt,De){var Pe,Ue,Ge,Qe=ct.ratio,He=Tt<0||!Tt&&(!ct._start&&(function Tn(ri){var Jn=ri.parent;return Jn&&Jn._ts&&Jn._initted&&!Jn._lock&&(Jn.rawTime()<0||Tn(Jn))})(ct)&&(ct._initted||!Ri(ct))||(ct._ts<0||ct._dp._ts<0)&&!Ri(ct))?0:1,we=ct._rDelay,je=0;if(we&&ct._repeat&&(je=qn(0,ct._tDur,Tt),Ue=Oe(je,we),ct._yoyo&&1&Ue&&(He=1-He),Ue!==Oe(ct._tTime,we)&&(Qe=1-He,ct.vars.repeatRefresh&&ct._initted&&ct.invalidate())),He!==Qe||wt||De||ct._zTime===Je||!Tt&&ct._zTime){if(!ct._initted&&Ht(ct,Tt,De,Yt,je))return;for(Ge=ct._zTime,ct._zTime=Tt||(Yt?Je:0),Yt=Yt||Tt&&!Ge,ct.ratio=He,ct._from&&(He=1-He),ct._time=0,ct._tTime=je,Pe=ct._pt;Pe;)Pe.r(He,Pe.d),Pe=Pe._next;Tt<0&&at(ct,Tt,0,!0),ct._onUpdate&&!Yt&&rn(ct,"onUpdate"),je&&ct._repeat&&!Yt&&ct.parent&&rn(ct,"onRepeat"),(Tt>=ct._tDur||Tt<0)&&ct.ratio===He&&(He&&st(ct,1),Yt||wt||(rn(ct,He?"onComplete":"onReverseComplete",!0),ct._prom&&ct._prom()))}else ct._zTime||(ct._zTime=Tt)})(this,_,v,T);return this},d.targets=function(){return this._targets},d.invalidate=function(_){return _&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(_),c.prototype.invalidate.call(this,_)},d.resetTo=function(_,v,T,A,C){Gt||si.wake(),this._ts||this.play();var F,J=Math.min(this._dur,(this._dp._time-this._start)*this._ts);return this._initted||ph(this,J),F=this._ease(J/this._dur),(function(X,ht,yt,Ct,Kt,At,St,Mt){var pt,Dt,ct,Tt,Yt=(X._pt&&X._ptCache||(X._ptCache={}))[ht];if(!Yt)for(Yt=X._ptCache[ht]=[],ct=X._ptLookup,Tt=X._targets.length;Tt--;){if((pt=ct[Tt][ht])&&pt.d&&pt.d._pt)for(pt=pt.d._pt;pt&&pt.p!==ht&&pt.fp!==ht;)pt=pt._next;if(!pt)return dh=1,X.vars[ht]="+=0",ph(X,St),dh=0,Mt?x(ht+" not eligible for reset"):1;Yt.push(pt)}for(Tt=Yt.length;Tt--;)(pt=(Dt=Yt[Tt])._pt||Dt).s=!Ct&&Ct!==0||Kt?pt.s+(Ct||0)+At*pt.c:Ct,pt.c=yt-pt.s,Dt.e&&(Dt.e=P(yt)+de(Dt.e)),Dt.b&&(Dt.b=pt.s+de(Dt.b))})(this,_,v,T,A,F,J,C)?this.resetTo(_,v,T,A,1):(ut(this,0),this.parent||K(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},d.kill=function(_,v){if(v===void 0&&(v="all"),!(_||v&&v!=="all"))return this._lazy=this._pt=0,this.parent?V(this):this;if(this.timeline){var T=this.timeline.totalDuration();return this.timeline.killTweensOf(_,v,Ps&&Ps.vars.overwrite!==!0)._first||V(this),this.parent&&T!==this.timeline.totalDuration()&&se(this,this._dur*this.timeline._tDur/T,0,1),this}var A,C,F,J,it,X,ht,yt=this._targets,Ct=_?Se(_):yt,Kt=this._ptLookup,At=this._pt;if((!v||v==="all")&&(function(Mt,pt){for(var Dt=Mt.length,ct=Dt===pt.length;ct&&Dt--&&Mt[Dt]===pt[Dt];);return Dt<0})(yt,Ct))return v==="all"&&(this._pt=0),V(this);for(A=this._op=this._op||[],v!=="all"&&(i(v)&&(it={},U(v,function(St){return it[St]=1}),v=it),v=(function(Mt,pt){var Dt,ct,Tt,Yt,De=Mt[0]?S(Mt[0]).harness:0,Pe=De&&De.aliases;if(!Pe)return pt;for(ct in Dt=un({},pt),Pe)if(ct in Dt)for(Tt=(Yt=Pe[ct].split(",")).length;Tt--;)Dt[Yt[Tt]]=Dt[ct];return Dt})(yt,v)),ht=yt.length;ht--;)if(~Ct.indexOf(yt[ht]))for(it in C=Kt[ht],v==="all"?(A[ht]=v,J=C,F={}):(F=A[ht]=A[ht]||{},J=v),J)(X=C&&C[it])&&("kill"in X.d&&X.d.kill(it)!==!0||H(this,X,"_pt"),delete C[it]),F!=="all"&&(F[it]=1);return this._initted&&!this._pt&&At&&V(this),this},o.to=function(_,v,T){return new o(_,v,T)},o.from=function(_,v){return oe(1,arguments)},o.delayedCall=function(_,v,T,A){return new o(v,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:_,onComplete:v,onReverseComplete:v,onCompleteParams:T,onReverseCompleteParams:T,callbackScope:A})},o.fromTo=function(_,v,T){return oe(2,arguments)},o.set=function(_,v){return v.duration=0,v.repeatDelay||(v.repeat=0),new o(_,v)},o.killTweensOf=function(_,v,T){return lt.killTweensOf(_,v,T)},o})(wa);nt(_n.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),U("staggerTo,staggerFrom,staggerFromTo",function(c){_n[c]=function(){var o=new Ln,d=Ci.call(arguments,0);return d.splice(c==="staggerFromTo"?5:4,0,0),o[c].apply(o,d)}});function Ym(c,o,d){return c.setAttribute(o,d)}function Zm(c,o,d,p){p.mSet(c,o,p.m.call(p.tween,d,p.mt),p)}var mh=function(o,d,p){return o[d]=p},Dd=function(o,d,p){return o[d](p)},$m=function(o,d,p,_){return o[d](_.fp,p)},gh=function(o,d){return s(o[d])?Dd:a(o[d])&&o.setAttribute?Ym:mh},Nd=function(o,d){return d.set(d.t,d.p,Math.round(1e6*(d.s+d.c*o))/1e6,d)},Jm=function(o,d){return d.set(d.t,d.p,!!(d.s+d.c*o),d)},Ud=function(o,d){var p=d._pt,_="";if(!o&&d.b)_=d.b;else if(o===1&&d.e)_=d.e;else{for(;p;)_=p.p+(p.m?p.m(p.s+p.c*o):Math.round(1e4*(p.s+p.c*o))/1e4)+_,p=p._next;_+=d.c}d.set(d.t,d.p,_,d)},_h=function(o,d){for(var p=d._pt;p;)p.r(o,p.d),p=p._next},Km=function(o,d,p,_){for(var v,T=this._pt;T;)v=T._next,T.p===_&&T.modifier(o,d,p),T=v},Qm=function(o){for(var d,p,_=this._pt;_;)p=_._next,_.p===o&&!_.op||_.op===o?H(this,_,"_pt"):_.dep||(d=1),_=p;return!d},Fd=function(o){for(var d,p,_,v,T=o._pt;T;){for(d=T._next,p=_;p&&p.pr>T.pr;)p=p._next;(T._prev=p?p._prev:v)?T._prev._next=T:_=T,(T._next=p)?p._prev=T:v=T,T=d}o._pt=_},Yn=(Od.prototype.modifier=function(o,d,p){this.mSet=this.mSet||this.set,this.set=Zm,this.m=o,this.mt=p,this.tween=d},Od);function Od(c,o,d,p,_,v,T,A,C){this.t=o,this.s=p,this.c=_,this.p=d,this.r=v||Nd,this.d=T||this,this.set=A||mh,this.pr=C||0,(this._next=c)&&(c._prev=this)}U(ne+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(c){return Le[c]=1}),Et.TweenMax=Et.TweenLite=_n,Et.TimelineLite=Et.TimelineMax=Ln,lt=new Ln({sortChildren:!1,defaults:Ei,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),Nn.stringFilter=ce;function vh(c){return(Oo[c]||jm).map(function(o){return o()})}function xh(){var c=Date.now(),o=[];2<c-Bd&&(vh("matchMediaInit"),js.forEach(function(d){var p,_,v,T,A=d.queries,C=d.conditions;for(_ in A)(p=Rt.matchMedia(A[_]).matches)&&(v=1),p!==C[_]&&(C[_]=p,T=1);T&&(d.revert(),v&&o.push(d))}),vh("matchMediaRevert"),o.forEach(function(d){return d.onMatch(d,function(p){return d.add(null,p)})}),Bd=c,vh("matchMedia"))}var Rr,js=[],Oo={},jm=[],Bd=0,tg=0,zd=((Rr=yh.prototype).add=function(o,d,p){function _(){var T,A=ot,C=v.selector;return A&&A!==v&&A.data.push(v),p&&(v.selector=Ft(p)),ot=v,T=d.apply(v,arguments),s(T)&&v._r.push(T),ot=A,v.selector=C,v.isReverted=!1,T}s(o)&&(p=d,d=o,o=s);var v=this;return v.last=_,o===s?_(v,function(T){return v.add(null,T)}):o?v[o]=_:_},Rr.ignore=function(o){var d=ot;ot=null,o(this),ot=d},Rr.getTweens=function(){var o=[];return this.data.forEach(function(d){return d instanceof yh?o.push.apply(o,d.getTweens()):d instanceof _n&&!(d.parent&&d.parent.data==="nested")&&o.push(d)}),o},Rr.clear=function(){this._r.length=this.data.length=0},Rr.kill=function(o,d){var p=this;if(o?(function(){for(var v,T=p.getTweens(),A=p.data.length;A--;)(v=p.data[A]).data==="isFlip"&&(v.revert(),v.getChildren(!0,!0,!1).forEach(function(C){return T.splice(T.indexOf(C),1)}));for(T.map(function(C){return{g:C._dur||C._delay||C._sat&&!C._sat.vars.immediateRender?C.globalTime(0):-1/0,t:C}}).sort(function(C,F){return F.g-C.g||-1/0}).forEach(function(C){return C.t.revert(o)}),A=p.data.length;A--;)(v=p.data[A])instanceof Ln?v.data!=="nested"&&(v.scrollTrigger&&v.scrollTrigger.revert(),v.kill()):v instanceof _n||!v.revert||v.revert(o);p._r.forEach(function(C){return C(o,p)}),p.isReverted=!0})():this.data.forEach(function(v){return v.kill&&v.kill()}),this.clear(),d)for(var _=js.length;_--;)js[_].id===this.id&&js.splice(_,1)},Rr.revert=function(o){this.kill(o||{})},yh);function yh(c,o){this.selector=o&&Ft(o),this.data=[],this._r=[],this.isReverted=!1,this.id=tg++,c&&this.add(c)}var Mh,eg=((Mh=kd.prototype).add=function(o,d,p){l(o)||(o={matches:o});var _,v,T,A=new zd(0,p||this.scope),C=A.conditions={};for(v in ot&&!A.selector&&(A.selector=ot.selector),this.contexts.push(A),d=A.add("onMatch",d),A.queries=o)v==="all"?T=1:(_=Rt.matchMedia(o[v]))&&(js.indexOf(A)<0&&js.push(A),(C[v]=_.matches)&&(T=1),_.addListener?_.addListener(xh):_.addEventListener("change",xh));return T&&d(A,function(F){return A.add(null,F)}),this},Mh.revert=function(o){this.kill(o||{})},Mh.kill=function(o){this.contexts.forEach(function(d){return d.kill(o,!0)})},kd);function kd(c){this.contexts=[],this.scope=c,ot&&ot.data.push(this)}var Bo={registerPlugin:function(){for(var o=arguments.length,d=new Array(o),p=0;p<o;p++)d[p]=arguments[p];d.forEach(function(_){return hn(_)})},timeline:function(o){return new Ln(o)},getTweensOf:function(o,d){return lt.getTweensOf(o,d)},getProperty:function(o,d,p,_){i(o)&&(o=Se(o)[0]);var v=S(o||{}).get,T=p?q:z;return p==="native"&&(p=""),o&&(d?T((Be[d]&&Be[d].get||v)(o,d,p,_)):function(A,C,F){return T((Be[A]&&Be[A].get||v)(o,A,C,F))})},quickSetter:function(o,d,p){if(1<(o=Se(o)).length){var _=o.map(function(J){return Zn.quickSetter(J,d,p)}),v=_.length;return function(J){for(var it=v;it--;)_[it](J)}}o=o[0]||{};var T=Be[d],A=S(o),C=A.harness&&(A.harness.aliases||{})[d]||d,F=T?function(J){var it=new T;Bt._pt=0,it.init(o,p?J+p:J,Bt,0,[o]),it.render(1,it),Bt._pt&&_h(1,Bt)}:A.set(o,C);return T?F:function(J){return F(o,C,p?J+p:J,A,1)}},quickTo:function(o,d,p){function _(A,C,F){return T.resetTo(d,A,C,F)}var v,T=Zn.to(o,un(((v={})[d]="+=0.1",v.paused=!0,v),p||{}));return _.tween=T,_},isTweening:function(o){return 0<lt.getTweensOf(o,!0).length},defaults:function(o){return o&&o.ease&&(o.ease=Qs(o.ease,Ei.ease)),W(Ei,o||{})},config:function(o){return W(Nn,o||{})},registerEffect:function(o){var d=o.name,p=o.effect,_=o.plugins,v=o.defaults,T=o.extendTimeline;(_||"").split(",").forEach(function(A){return A&&!Be[A]&&!Et[A]&&x(d+" effect requires "+A+" plugin.")}),Xe[d]=function(A,C,F){return p(Se(A),nt(C||{},v),F)},T&&(Ln.prototype[d]=function(A,C,F){return this.add(Xe[d](A,l(C)?C:(F=C)&&{},this),F)})},registerEase:function(o,d){Ve[o]=Qs(d)},parseEase:function(o,d){return arguments.length?Qs(o,d):Ve},getById:function(o){return lt.getById(o)},exportRoot:function(o,d){o===void 0&&(o={});var p,_,v=new Ln(o);for(v.smoothChildTiming=h(o.smoothChildTiming),lt.remove(v),v._dp=0,v._time=v._tTime=lt._time,p=lt._first;p;)_=p._next,!d&&!p._dur&&p instanceof _n&&p.vars.onComplete===p._targets[0]||qt(v,p,p._start-p._delay),p=_;return qt(lt,v,0),v},context:function(o,d){return o?new zd(o,d):ot},matchMedia:function(o){return new eg(o)},matchMediaRefresh:function(){return js.forEach(function(o){var d,p,_=o.conditions;for(p in _)_[p]&&(_[p]=!1,d=1);d&&o.revert()})||xh()},addEventListener:function(o,d){var p=Oo[o]||(Oo[o]=[]);~p.indexOf(d)||p.push(d)},removeEventListener:function(o,d){var p=Oo[o],_=p&&p.indexOf(d);0<=_&&p.splice(_,1)},utils:{wrap:function c(o,d,p){var _=d-o;return bn(o)?Ie(o,c(0,o.length),d):ve(p,function(v){return(_+(v-o)%_)%_+o})},wrapYoyo:function c(o,d,p){var _=d-o,v=2*_;return bn(o)?Ie(o,c(0,o.length-1),d):ve(p,function(T){return o+(_<(T=(v+(T-o)%v)%v||0)?v-T:T)})},distribute:Qt,random:re,snap:xe,normalize:function(o,d,p){return gn(o,d,0,1,p)},getUnit:de,clamp:function(o,d,p){return ve(p,function(_){return qn(o,d,_)})},splitColor:We,toArray:Se,selector:Ft,mapRange:gn,pipe:function(){for(var o=arguments.length,d=new Array(o),p=0;p<o;p++)d[p]=arguments[p];return function(_){return d.reduce(function(v,T){return T(v)},_)}},unitize:function(o,d){return function(p){return o(parseFloat(p))+(d||de(p))}},interpolate:function c(o,d,p,_){var v=isNaN(o+d)?0:function(ht){return(1-ht)*o+ht*d};if(!v){var T,A,C,F,J,it=i(o),X={};if(p===!0&&(_=1)&&(p=null),it)o={p:o},d={p:d};else if(bn(o)&&!bn(d)){for(C=[],F=o.length,J=F-2,A=1;A<F;A++)C.push(c(o[A-1],o[A]));F--,v=function(yt){yt*=F;var Ct=Math.min(J,~~yt);return C[Ct](yt-Ct)},p=d}else _||(o=un(bn(o)?[]:{},o));if(!C){for(T in d)fh.call(X,o,T,"get",d[T]);v=function(yt){return _h(yt,X)||(it?o.p:o)}}}return ve(p,v)},shuffle:Lt},install:g,effects:Xe,ticker:si,updateRoot:Ln.updateRoot,plugins:Be,globalTimeline:lt,core:{PropTween:Yn,globals:b,Tween:_n,Timeline:Ln,Animation:wa,getCache:S,_removeLinkedListItem:H,reverting:function(){return wt},context:function(o){return o&&ot&&(ot.data.push(o),o._ctx=ot),ot},suppressOverwrites:function(o){return Ut=o}}};U("to,from,fromTo,delayedCall,set,killTweensOf",function(c){return Bo[c]=_n[c]}),si.add(Ln.updateRoot),Bt=Bo.to({},{duration:0});function ng(c,o){for(var d=c._pt;d&&d.p!==o&&d.op!==o&&d.fp!==o;)d=d._next;return d}function Sh(c,o){return{name:c,rawVars:1,init:function(p,_,v){v._onInit=function(T){var A,C;if(i(_)&&(A={},U(_,function(F){return A[F]=1}),_=A),o){for(C in A={},_)A[C]=o(_[C]);_=A}(function(J,it){var X,ht,yt,Ct=J._targets;for(X in it)for(ht=Ct.length;ht--;)(yt=(yt=J._ptLookup[ht][X])&&yt.d)&&(yt._pt&&(yt=ng(yt,X)),yt&&yt.modifier&&yt.modifier(it[X],J,Ct[ht],X))})(T,_)}}}}var Zn=Bo.registerPlugin({name:"attr",init:function(o,d,p,_,v){var T,A,C;for(T in this.tween=p,d)C=o.getAttribute(T)||"",(A=this.add(o,"setAttribute",(C||0)+"",d[T],_,v,0,0,T)).op=T,A.b=C,this._props.push(T)},render:function(o,d){for(var p=d._pt;p;)wt?p.set(p.t,p.p,p.b,p):p.r(o,p.d),p=p._next}},{name:"endArray",init:function(o,d){for(var p=d.length;p--;)this.add(o,p,o[p]||0,d[p],0,0,0,0,0,1)}},Sh("roundProps",kt),Sh("modifiers"),Sh("snap",xe))||Bo;_n.version=Ln.version=Zn.version="3.12.5",xt=1,u()&&Er();function bh(c,o){return o.set(o.t,o.p,Math.round(1e4*(o.s+o.c*c))/1e4+o.u,o)}function ig(c,o){return o.set(o.t,o.p,c===1?o.e:Math.round(1e4*(o.s+o.c*c))/1e4+o.u,o)}function sg(c,o){return o.set(o.t,o.p,c?Math.round(1e4*(o.s+o.c*c))/1e4+o.u:o.b,o)}function rg(c,o){var d=o.s+o.c*c;o.set(o.t,o.p,~~(d+(d<0?-.5:.5))+o.u,o)}function Vd(c,o){return o.set(o.t,o.p,c?o.e:o.b,o)}function Gd(c,o){return o.set(o.t,o.p,c!==1?o.b:o.e,o)}function ag(c,o,d){return c.style[o]=d}function og(c,o,d){return c.style.setProperty(o,d)}function lg(c,o,d){return c._gsap[o]=d}function cg(c,o,d){return c._gsap.scaleX=c._gsap.scaleY=d}function hg(c,o,d,p,_){var v=c._gsap;v.scaleX=v.scaleY=d,v.renderTransform(_,v)}function ug(c,o,d,p,_){var v=c._gsap;v[o]=d,v.renderTransform(_,v)}function Hd(c,o){var d=this,p=this.target,_=p.style,v=p._gsap;if(c in ls&&_){if(this.tfm=this.tfm||{},c==="transform")return Gi.transform.split(",").forEach(function(T){return Hd.call(d,T,o)});if(~(c=Gi[c]||c).indexOf(",")?c.split(",").forEach(function(T){return d.tfm[T]=cs(p,T)}):this.tfm[c]=v.x?v[c]:cs(p,c),c===$n&&(this.tfm.zOrigin=v.zOrigin),0<=this.props.indexOf(dn))return;v.svg&&(this.svgo=p.getAttribute("data-svg-origin"),this.props.push($n,o,"")),c=dn}(_||o)&&this.props.push(c,o,_[c])}function Wd(c){c.translate&&(c.removeProperty("translate"),c.removeProperty("scale"),c.removeProperty("rotate"))}function dg(){var c,o,d=this.props,p=this.target,_=p.style,v=p._gsap;for(c=0;c<d.length;c+=3)d[c+1]?p[d[c]]=d[c+2]:d[c+2]?_[d[c]]=d[c+2]:_.removeProperty(d[c].substr(0,2)==="--"?d[c]:d[c].replace(Ih,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)v[o]=this.tfm[o];v.svg&&(v.renderTransform(),p.setAttribute("data-svg-origin",this.svgo||"")),(c=Ph())&&c.isStart||_[dn]||(Wd(_),v.zOrigin&&_[$n]&&(_[$n]+=" "+v.zOrigin+"px",v.zOrigin=0,v.renderTransform()),v.uncache=1)}}function Xd(c,o){var d={target:c,props:[],revert:dg,save:Hd};return c._gsap||Zn.core.getCache(c),o&&o.split(",").forEach(function(p){return d.save(p)}),d}function Th(c,o){var d=Ls.createElementNS?Ls.createElementNS((o||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),c):Ls.createElement(c);return d&&d.style?d:Ls.createElement(c)}function Ii(c,o,d){var p=getComputedStyle(c);return p[o]||p.getPropertyValue(o.replace(Ih,"-$1").toLowerCase())||p.getPropertyValue(o)||!d&&Ii(c,Lr(o)||o,1)||""}function wh(){(function(){return typeof window<"u"})()&&window.document&&(Qd=window,Ls=Qd.document,Cr=Ls.documentElement,er=Th("div")||{style:{}},Th("div"),dn=Lr(dn),$n=dn+"Origin",er.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",tf=!!Lr("perspective"),Ph=Zn.core.reverting,Ch=1)}function zo(c){var o,d=Th("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),p=this.parentNode,_=this.nextSibling,v=this.style.cssText;if(Cr.appendChild(d),d.appendChild(this),this.style.display="block",c)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=zo}catch{}else this._gsapBBox&&(o=this._gsapBBox());return p&&(_?p.insertBefore(this,_):p.appendChild(this)),Cr.removeChild(d),this.style.cssText=v,o}function qd(c,o){for(var d=o.length;d--;)if(c.hasAttribute(o[d]))return c.getAttribute(o[d])}function Yd(c){var o;try{o=c.getBBox()}catch{o=zo.call(c,!0)}return o&&(o.width||o.height)||c.getBBox===zo||(o=zo.call(c,!0)),!o||o.width||o.x||o.y?o:{x:+qd(c,["x","cx","x1"])||0,y:+qd(c,["y","cy","y1"])||0,width:0,height:0}}function Zd(c){return!(!c.getCTM||c.parentNode&&!c.ownerSVGElement||!Yd(c))}function tr(c,o){if(o){var d,p=c.style;o in ls&&o!==$n&&(o=dn),p.removeProperty?((d=o.substr(0,2))!=="ms"&&o.substr(0,6)!=="webkit"||(o="-"+o),p.removeProperty(d==="--"?o:o.replace(Ih,"-$1").toLowerCase())):p.removeAttribute(o)}}function Is(c,o,d,p,_,v){var T=new Yn(c._pt,o,d,0,1,v?Gd:Vd);return(c._pt=T).b=p,T.e=_,c._props.push(d),T}function os(c,o,d,p){var _,v,T,A,C=parseFloat(d)||0,F=(d+"").trim().substr((C+"").length)||"px",J=er.style,it=Fg.test(o),X=c.tagName.toLowerCase()==="svg",ht=(X?"client":"offset")+(it?"Width":"Height"),yt=p==="px",Ct=p==="%";if(p===F||!C||nf[p]||nf[F])return C;if(F==="px"||yt||(C=os(c,o,d,"px")),A=c.getCTM&&Zd(c),(Ct||F==="%")&&(ls[o]||~o.indexOf("adius")))return _=A?c.getBBox()[it?"width":"height"]:c[ht],P(Ct?C/_*100:C/100*_);if(J[it?"width":"height"]=100+(yt?F:p),v=~o.indexOf("adius")||p==="em"&&c.appendChild&&!X?c:c.parentNode,A&&(v=(c.ownerSVGElement||{}).parentNode),v&&v!==Ls&&v.appendChild||(v=Ls.body),(T=v._gsap)&&Ct&&T.width&&it&&T.time===si.time&&!T.uncache)return P(C/T.width*100);if(!Ct||o!=="height"&&o!=="width")!Ct&&F!=="%"||Bg[Ii(v,"display")]||(J.position=Ii(c,"position")),v===c&&(J.position="static"),v.appendChild(er),_=er[ht],v.removeChild(er),J.position="absolute";else{var Kt=c.style[o];c.style[o]=100+p,_=c[ht],Kt?c.style[o]=Kt:tr(c,o)}return it&&Ct&&((T=S(v)).time=si.time,T.width=v[ht]),P(yt?_*C/100:_&&C?100/_*C:0)}function fg(c,o,d,p){if(!d||d==="none"){var _=Lr(o,c,1),v=_&&Ii(c,_,1);v&&v!==d?(o=_,d=v):o==="borderColor"&&(d=Ii(c,"borderTopColor"))}var T,A,C,F,J,it,X,ht,yt,Ct,Kt,At=new Yn(this._pt,c.style,o,0,1,Ud),St=0,Mt=0;if(At.b=d,At.e=p,d+="",(p+="")=="auto"&&(it=c.style[o],c.style[o]=p,p=Ii(c,o)||p,it?c.style[o]=it:tr(c,o)),ce(T=[d,p]),p=T[1],C=(d=T[0]).match(rt)||[],(p.match(rt)||[]).length){for(;A=rt.exec(p);)X=A[0],yt=p.substring(St,A.index),J?J=(J+1)%5:yt.substr(-5)!=="rgba("&&yt.substr(-5)!=="hsla("||(J=1),X!==(it=C[Mt++]||"")&&(F=parseFloat(it)||0,Kt=it.substr((F+"").length),X.charAt(1)==="="&&(X=D(F,X)+Kt),ht=parseFloat(X),Ct=X.substr((ht+"").length),St=rt.lastIndex-Ct.length,Ct||(Ct=Ct||Nn.units[o]||Kt,St===p.length&&(p+=Ct,At.e+=Ct)),Kt!==Ct&&(F=os(c,o,it,Ct)||0),At._pt={_next:At._pt,p:yt||Mt===1?yt:",",s:F,c:ht-F,m:J&&J<4||o==="zIndex"?Math.round:0});At.c=St<p.length?p.substring(St,p.length):""}else At.r=o==="display"&&p==="none"?Gd:Vd;return et.test(p)&&(At.e=0),this._pt=At}function pg(c){var o=c.split(" "),d=o[0],p=o[1]||"50%";return d!=="top"&&d!=="bottom"&&p!=="left"&&p!=="right"||(c=d,d=p,p=c),o[0]=sf[d]||d,o[1]=sf[p]||p,o.join(" ")}function mg(c,o){if(o.tween&&o.tween._time===o.tween._dur){var d,p,_,v=o.t,T=v.style,A=o.u,C=v._gsap;if(A==="all"||A===!0)T.cssText="",p=1;else for(_=(A=A.split(",")).length;-1<--_;)d=A[_],ls[d]&&(p=1,d=d==="transformOrigin"?$n:dn),tr(v,d);p&&(tr(v,dn),C&&(C.svg&&v.removeAttribute("transform"),Ra(v,1),C.uncache=1,Wd(T)))}}function $d(c){return c==="matrix(1, 0, 0, 1, 0, 0)"||c==="none"||!c}function Jd(c){var o=Ii(c,dn);return $d(o)?Ea:o.substr(7).match(G).map(P)}function Ah(c,o){var d,p,_,v,T=c._gsap||S(c),A=c.style,C=Jd(c);return T.svg&&c.getAttribute("transform")?(C=[(_=c.transform.baseVal.consolidate().matrix).a,_.b,_.c,_.d,_.e,_.f]).join(",")==="1,0,0,1,0,0"?Ea:C:(C!==Ea||c.offsetParent||c===Cr||T.svg||(_=A.display,A.display="block",(d=c.parentNode)&&c.offsetParent||(v=1,p=c.nextElementSibling,Cr.appendChild(c)),C=Jd(c),_?A.display=_:tr(c,"display"),v&&(p?d.insertBefore(c,p):d?d.appendChild(c):Cr.removeChild(c))),o&&6<C.length?[C[0],C[1],C[4],C[5],C[12],C[13]]:C)}function Eh(c,o,d,p,_,v){var T,A,C,F=c._gsap,J=_||Ah(c,!0),it=F.xOrigin||0,X=F.yOrigin||0,ht=F.xOffset||0,yt=F.yOffset||0,Ct=J[0],Kt=J[1],At=J[2],St=J[3],Mt=J[4],pt=J[5],Dt=o.split(" "),ct=parseFloat(Dt[0])||0,Tt=parseFloat(Dt[1])||0;d?J!==Ea&&(A=Ct*St-Kt*At)&&(C=ct*(-Kt/A)+Tt*(Ct/A)-(Ct*pt-Kt*Mt)/A,ct=ct*(St/A)+Tt*(-At/A)+(At*pt-St*Mt)/A,Tt=C):(ct=(T=Yd(c)).x+(~Dt[0].indexOf("%")?ct/100*T.width:ct),Tt=T.y+(~(Dt[1]||Dt[0]).indexOf("%")?Tt/100*T.height:Tt)),p||p!==!1&&F.smooth?(Mt=ct-it,pt=Tt-X,F.xOffset=ht+(Mt*Ct+pt*At)-Mt,F.yOffset=yt+(Mt*Kt+pt*St)-pt):F.xOffset=F.yOffset=0,F.xOrigin=ct,F.yOrigin=Tt,F.smooth=!!p,F.origin=o,F.originIsAbsolute=!!d,c.style[$n]="0px 0px",v&&(Is(v,F,"xOrigin",it,ct),Is(v,F,"yOrigin",X,Tt),Is(v,F,"xOffset",ht,F.xOffset),Is(v,F,"yOffset",yt,F.yOffset)),c.setAttribute("data-svg-origin",ct+" "+Tt)}function Rh(c,o,d){var p=de(o);return P(parseFloat(o)+parseFloat(os(c,"x",d+"px",p)))+p}function gg(c,o,d,p,_){var v,T,A=360,C=i(_),F=parseFloat(_)*(C&&~_.indexOf("rad")?nr:1)-p,J=p+F+"deg";return C&&((v=_.split("_")[1])==="short"&&(F%=A)!==F%180&&(F+=F<0?A:-A),v==="cw"&&F<0?F=(F+36e9)%A-~~(F/A)*A:v==="ccw"&&0<F&&(F=(F-36e9)%A-~~(F/A)*A)),c._pt=T=new Yn(c._pt,o,d,p,F,ig),T.e=J,T.u="deg",c._props.push(d),T}function Kd(c,o){for(var d in o)c[d]=o[d];return c}function _g(c,o,d){var p,_,v,T,A,C,F,J=Kd({},d._gsap),it=d.style;for(_ in J.svg?(v=d.getAttribute("transform"),d.setAttribute("transform",""),it[dn]=o,p=Ra(d,1),tr(d,dn),d.setAttribute("transform",v)):(v=getComputedStyle(d)[dn],it[dn]=o,p=Ra(d,1),it[dn]=v),ls)(v=J[_])!==(T=p[_])&&"perspective,force3D,transformOrigin,svgOrigin".indexOf(_)<0&&(A=de(v)!==(F=de(T))?os(d,_,v,F):parseFloat(v),C=parseFloat(T),c._pt=new Yn(c._pt,p,_,A,C-A,bh),c._pt.u=F||0,c._props.push(_));Kd(p,J)}var Qd,Ls,Cr,Ch,er,jd,Ph,tf,vg=Ve.Power0,xg=Ve.Power1,yg=Ve.Power2,Mg=Ve.Power3,Sg=Ve.Power4,bg=Ve.Linear,Tg=Ve.Quad,wg=Ve.Cubic,Ag=Ve.Quart,Eg=Ve.Quint,Rg=Ve.Strong,Cg=Ve.Elastic,Pg=Ve.Back,Ig=Ve.SteppedEase,Lg=Ve.Bounce,Dg=Ve.Sine,Ng=Ve.Expo,Ug=Ve.Circ,ls={},nr=180/Math.PI,Pr=Math.PI/180,Ir=Math.atan2,Ih=/([A-Z])/g,Fg=/(left|right|width|margin|padding|x)/i,Og=/[\s,\(]\S/,Gi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},dn="transform",$n=dn+"Origin",ef="O,Moz,ms,Ms,Webkit".split(","),Lr=function(o,d,p){var _=(d||er).style,v=5;if(o in _&&!p)return o;for(o=o.charAt(0).toUpperCase()+o.substr(1);v--&&!(ef[v]+o in _););return v<0?null:(v===3?"ms":0<=v?ef[v]:"")+o},nf={deg:1,rad:1,turn:1},Bg={grid:1,flex:1},cs=function(o,d,p,_){var v;return Ch||wh(),d in Gi&&d!=="transform"&&~(d=Gi[d]).indexOf(",")&&(d=d.split(",")[0]),ls[d]&&d!=="transform"?(v=Ra(o,_),v=d!=="transformOrigin"?v[d]:v.svg?v.origin:Vo(Ii(o,$n))+" "+v.zOrigin+"px"):(v=o.style[d])&&v!=="auto"&&!_&&!~(v+"").indexOf("calc(")||(v=ko[d]&&ko[d](o,d,p)||Ii(o,d)||N(o,d)||(d==="opacity"?1:0)),p&&!~(v+"").trim().indexOf(" ")?os(o,d,v,p)+p:v},sf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},ko={clearProps:function(o,d,p,_,v){if(v.data!=="isFromStart"){var T=o._pt=new Yn(o._pt,d,p,0,0,mg);return T.u=_,T.pr=-10,T.tween=v,o._props.push(p),1}}},Ea=[1,0,0,1,0,0],rf={},Ra=function(o,d){var p=o._gsap||new Rd(o);if("x"in p&&!d&&!p.uncache)return p;var _,v,T,A,C,F,J,it,X,ht,yt,Ct,Kt,At,St,Mt,pt,Dt,ct,Tt,Yt,De,Pe,Ue,Ge,Qe,He,we,je,Tn,ri,Jn,Pa=o.style,Gg=p.scaleX<0,Ia="deg",mi=getComputedStyle(o),Go=Ii(o,$n)||"0";return _=v=T=F=J=it=X=ht=yt=0,A=C=1,p.svg=!(!o.getCTM||!Zd(o)),mi.translate&&(mi.translate==="none"&&mi.scale==="none"&&mi.rotate==="none"||(Pa[dn]=(mi.translate!=="none"?"translate3d("+(mi.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(mi.rotate!=="none"?"rotate("+mi.rotate+") ":"")+(mi.scale!=="none"?"scale("+mi.scale.split(" ").join(",")+") ":"")+(mi[dn]!=="none"?mi[dn]:"")),Pa.scale=Pa.rotate=Pa.translate="none"),At=Ah(o,p.svg),p.svg&&(Ue=p.uncache?(Ge=o.getBBox(),Go=p.xOrigin-Ge.x+"px "+(p.yOrigin-Ge.y)+"px",""):!d&&o.getAttribute("data-svg-origin"),Eh(o,Ue||Go,!!Ue||p.originIsAbsolute,p.smooth!==!1,At)),Ct=p.xOrigin||0,Kt=p.yOrigin||0,At!==Ea&&(Dt=At[0],ct=At[1],Tt=At[2],Yt=At[3],_=De=At[4],v=Pe=At[5],At.length===6?(A=Math.sqrt(Dt*Dt+ct*ct),C=Math.sqrt(Yt*Yt+Tt*Tt),F=Dt||ct?Ir(ct,Dt)*nr:0,(X=Tt||Yt?Ir(Tt,Yt)*nr+F:0)&&(C*=Math.abs(Math.cos(X*Pr))),p.svg&&(_-=Ct-(Ct*Dt+Kt*Tt),v-=Kt-(Ct*ct+Kt*Yt))):(Jn=At[6],Tn=At[7],He=At[8],we=At[9],je=At[10],ri=At[11],_=At[12],v=At[13],T=At[14],J=(St=Ir(Jn,je))*nr,St&&(Ue=De*(Mt=Math.cos(-St))+He*(pt=Math.sin(-St)),Ge=Pe*Mt+we*pt,Qe=Jn*Mt+je*pt,He=De*-pt+He*Mt,we=Pe*-pt+we*Mt,je=Jn*-pt+je*Mt,ri=Tn*-pt+ri*Mt,De=Ue,Pe=Ge,Jn=Qe),it=(St=Ir(-Tt,je))*nr,St&&(Mt=Math.cos(-St),ri=Yt*(pt=Math.sin(-St))+ri*Mt,Dt=Ue=Dt*Mt-He*pt,ct=Ge=ct*Mt-we*pt,Tt=Qe=Tt*Mt-je*pt),F=(St=Ir(ct,Dt))*nr,St&&(Ue=Dt*(Mt=Math.cos(St))+ct*(pt=Math.sin(St)),Ge=De*Mt+Pe*pt,ct=ct*Mt-Dt*pt,Pe=Pe*Mt-De*pt,Dt=Ue,De=Ge),J&&359.9<Math.abs(J)+Math.abs(F)&&(J=F=0,it=180-it),A=P(Math.sqrt(Dt*Dt+ct*ct+Tt*Tt)),C=P(Math.sqrt(Pe*Pe+Jn*Jn)),St=Ir(De,Pe),X=2e-4<Math.abs(St)?St*nr:0,yt=ri?1/(ri<0?-ri:ri):0),p.svg&&(Ue=o.getAttribute("transform"),p.forceCSS=o.setAttribute("transform","")||!$d(Ii(o,dn)),Ue&&o.setAttribute("transform",Ue))),90<Math.abs(X)&&Math.abs(X)<270&&(Gg?(A*=-1,X+=F<=0?180:-180,F+=F<=0?180:-180):(C*=-1,X+=X<=0?180:-180)),d=d||p.uncache,p.x=_-((p.xPercent=_&&(!d&&p.xPercent||(Math.round(o.offsetWidth/2)===Math.round(-_)?-50:0)))?o.offsetWidth*p.xPercent/100:0)+"px",p.y=v-((p.yPercent=v&&(!d&&p.yPercent||(Math.round(o.offsetHeight/2)===Math.round(-v)?-50:0)))?o.offsetHeight*p.yPercent/100:0)+"px",p.z=T+"px",p.scaleX=P(A),p.scaleY=P(C),p.rotation=P(F)+Ia,p.rotationX=P(J)+Ia,p.rotationY=P(it)+Ia,p.skewX=X+Ia,p.skewY=ht+Ia,p.transformPerspective=yt+"px",(p.zOrigin=parseFloat(Go.split(" ")[2])||!d&&p.zOrigin||0)&&(Pa[$n]=Vo(Go)),p.xOffset=p.yOffset=0,p.force3D=Nn.force3D,p.renderTransform=p.svg?kg:tf?af:zg,p.uncache=0,p},Vo=function(o){return(o=o.split(" "))[0]+" "+o[1]},zg=function(o,d){d.z="0px",d.rotationY=d.rotationX="0deg",d.force3D=0,af(o,d)},ir="0deg",Ca="0px",sr=") ",af=function(o,d){var p=d||this,_=p.xPercent,v=p.yPercent,T=p.x,A=p.y,C=p.z,F=p.rotation,J=p.rotationY,it=p.rotationX,X=p.skewX,ht=p.skewY,yt=p.scaleX,Ct=p.scaleY,Kt=p.transformPerspective,At=p.force3D,St=p.target,Mt=p.zOrigin,pt="",Dt=At==="auto"&&o&&o!==1||At===!0;if(Mt&&(it!==ir||J!==ir)){var ct,Tt=parseFloat(J)*Pr,Yt=Math.sin(Tt),De=Math.cos(Tt);Tt=parseFloat(it)*Pr,ct=Math.cos(Tt),T=Rh(St,T,Yt*ct*-Mt),A=Rh(St,A,-Math.sin(Tt)*-Mt),C=Rh(St,C,De*ct*-Mt+Mt)}Kt!==Ca&&(pt+="perspective("+Kt+sr),(_||v)&&(pt+="translate("+_+"%, "+v+"%) "),!Dt&&T===Ca&&A===Ca&&C===Ca||(pt+=C!==Ca||Dt?"translate3d("+T+", "+A+", "+C+") ":"translate("+T+", "+A+sr),F!==ir&&(pt+="rotate("+F+sr),J!==ir&&(pt+="rotateY("+J+sr),it!==ir&&(pt+="rotateX("+it+sr),X===ir&&ht===ir||(pt+="skew("+X+", "+ht+sr),yt===1&&Ct===1||(pt+="scale("+yt+", "+Ct+sr),St.style[dn]=pt||"translate(0, 0)"},kg=function(o,d){var p,_,v,T,A,C=d||this,F=C.xPercent,J=C.yPercent,it=C.x,X=C.y,ht=C.rotation,yt=C.skewX,Ct=C.skewY,Kt=C.scaleX,At=C.scaleY,St=C.target,Mt=C.xOrigin,pt=C.yOrigin,Dt=C.xOffset,ct=C.yOffset,Tt=C.forceCSS,Yt=parseFloat(it),De=parseFloat(X);ht=parseFloat(ht),yt=parseFloat(yt),(Ct=parseFloat(Ct))&&(yt+=Ct=parseFloat(Ct),ht+=Ct),ht||yt?(ht*=Pr,yt*=Pr,p=Math.cos(ht)*Kt,_=Math.sin(ht)*Kt,v=Math.sin(ht-yt)*-At,T=Math.cos(ht-yt)*At,yt&&(Ct*=Pr,A=Math.tan(yt-Ct),v*=A=Math.sqrt(1+A*A),T*=A,Ct&&(A=Math.tan(Ct),p*=A=Math.sqrt(1+A*A),_*=A)),p=P(p),_=P(_),v=P(v),T=P(T)):(p=Kt,T=At,_=v=0),(Yt&&!~(it+"").indexOf("px")||De&&!~(X+"").indexOf("px"))&&(Yt=os(St,"x",it,"px"),De=os(St,"y",X,"px")),(Mt||pt||Dt||ct)&&(Yt=P(Yt+Mt-(Mt*p+pt*v)+Dt),De=P(De+pt-(Mt*_+pt*T)+ct)),(F||J)&&(A=St.getBBox(),Yt=P(Yt+F/100*A.width),De=P(De+J/100*A.height)),A="matrix("+p+","+_+","+v+","+T+","+Yt+","+De+")",St.setAttribute("transform",A),Tt&&(St.style[dn]=A)};U("padding,margin,Width,Radius",function(c,o){var d="Right",p="Bottom",_="Left",v=(o<3?["Top",d,p,_]:["Top"+_,"Top"+d,p+d,p+_]).map(function(T){return o<2?c+T:"border"+T+c});ko[1<o?"border"+c:c]=function(T,A,C,F,J){var it,X;if(arguments.length<4)return it=v.map(function(ht){return cs(T,ht,C)}),(X=it.join(" ")).split(it[0]).length===5?it[0]:X;it=(F+"").split(" "),X={},v.forEach(function(ht,yt){return X[ht]=it[yt]=it[yt]||it[(yt-1)/2|0]}),T.init(A,X,J)}});var of,Lh,Dh,Nh={name:"css",register:wh,targetTest:function(o){return o.style&&o.nodeType},init:function(o,d,p,_,v){var T,A,C,F,J,it,X,ht,yt,Ct,Kt,At,St,Mt,pt,Dt,ct=this._props,Tt=o.style,Yt=p.vars.startAt;for(X in Ch||wh(),this.styles=this.styles||Xd(o),Dt=this.styles.props,this.tween=p,d)if(X!=="autoRound"&&(A=d[X],!Be[X]||!Pd(X,d,p,_,o,v))){if(J=typeof A,it=ko[X],J==="function"&&(J=typeof(A=A.call(p,_,o,v))),J==="string"&&~A.indexOf("random(")&&(A=Ee(A)),it)it(this,o,X,A,p)&&(pt=1);else if(X.substr(0,2)==="--")T=(getComputedStyle(o).getPropertyValue(X)+"").trim(),A+="",Pi.lastIndex=0,Pi.test(T)||(ht=de(T),yt=de(A)),yt?ht!==yt&&(T=os(o,X,T,yt)+yt):ht&&(A+=ht),this.add(Tt,"setProperty",T,A,_,v,0,0,X),ct.push(X),Dt.push(X,0,Tt[X]);else if(J!=="undefined"){if(Yt&&X in Yt?(T=typeof Yt[X]=="function"?Yt[X].call(p,_,o,v):Yt[X],i(T)&&~T.indexOf("random(")&&(T=Ee(T)),de(T+"")||T==="auto"||(T+=Nn.units[X]||de(cs(o,X))||""),(T+"").charAt(1)==="="&&(T=cs(o,X))):T=cs(o,X),F=parseFloat(T),(Ct=J==="string"&&A.charAt(1)==="="&&A.substr(0,2))&&(A=A.substr(2)),C=parseFloat(A),X in Gi&&(X==="autoAlpha"&&(F===1&&cs(o,"visibility")==="hidden"&&C&&(F=0),Dt.push("visibility",0,Tt.visibility),Is(this,Tt,"visibility",F?"inherit":"hidden",C?"inherit":"hidden",!C)),X!=="scale"&&X!=="transform"&&~(X=Gi[X]).indexOf(",")&&(X=X.split(",")[0])),Kt=X in ls)if(this.styles.save(X),At||((St=o._gsap).renderTransform&&!d.parseTransform||Ra(o,d.parseTransform),Mt=d.smoothOrigin!==!1&&St.smooth,(At=this._pt=new Yn(this._pt,Tt,dn,0,1,St.renderTransform,St,0,-1)).dep=1),X==="scale")this._pt=new Yn(this._pt,St,"scaleY",St.scaleY,(Ct?D(St.scaleY,Ct+C):C)-St.scaleY||0,bh),this._pt.u=0,ct.push("scaleY",X),X+="X";else{if(X==="transformOrigin"){Dt.push($n,0,Tt[$n]),A=pg(A),St.svg?Eh(o,A,0,Mt,0,this):((yt=parseFloat(A.split(" ")[2])||0)!==St.zOrigin&&Is(this,St,"zOrigin",St.zOrigin,yt),Is(this,Tt,X,Vo(T),Vo(A)));continue}if(X==="svgOrigin"){Eh(o,A,1,Mt,0,this);continue}if(X in rf){gg(this,St,X,F,Ct?D(F,Ct+A):A);continue}if(X==="smoothOrigin"){Is(this,St,"smooth",St.smooth,A);continue}if(X==="force3D"){St[X]=A;continue}if(X==="transform"){_g(this,A,o);continue}}else X in Tt||(X=Lr(X)||X);if(Kt||(C||C===0)&&(F||F===0)&&!Og.test(A)&&X in Tt)C=C||0,(ht=(T+"").substr((F+"").length))!==(yt=de(A)||(X in Nn.units?Nn.units[X]:ht))&&(F=os(o,X,T,yt)),this._pt=new Yn(this._pt,Kt?St:Tt,X,F,(Ct?D(F,Ct+C):C)-F,Kt||yt!=="px"&&X!=="zIndex"||d.autoRound===!1?bh:rg),this._pt.u=yt||0,ht!==yt&&yt!=="%"&&(this._pt.b=T,this._pt.r=sg);else if(X in Tt)fg.call(this,o,X,T,Ct?Ct+A:A);else if(X in o)this.add(o,X,T||o[X],Ct?Ct+A:A,_,v);else if(X!=="parseTransform"){m(X,A);continue}Kt||(X in Tt?Dt.push(X,0,Tt[X]):Dt.push(X,1,T||o[X])),ct.push(X)}}pt&&Fd(this)},render:function(o,d){if(d.tween._time||!Ph())for(var p=d._pt;p;)p.r(o,p.d),p=p._next;else d.styles.revert()},get:cs,aliases:Gi,getSetter:function(o,d,p){var _=Gi[d];return _&&_.indexOf(",")<0&&(d=_),d in ls&&d!==$n&&(o._gsap.x||cs(o,"x"))?p&&jd===p?d==="scale"?cg:lg:(jd=p||{})&&(d==="scale"?hg:ug):o.style&&!a(o.style[d])?ag:~d.indexOf("-")?og:gh(o,d)},core:{_removeProperty:tr,_getMatrix:Ah}};Zn.utils.checkPrefix=Lr,Zn.core.getStyleSaver=Xd,Dh=U((of="x,y,z,scale,scaleX,scaleY,xPercent,yPercent")+","+(Lh="rotation,rotationX,rotationY,skewX,skewY")+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(c){ls[c]=1}),U(Lh,function(c){Nn.units[c]="deg",rf[c]=1}),Gi[Dh[13]]=of+","+Lh,U("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(c){var o=c.split(":");Gi[o[1]]=Dh[o[0]]}),U("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(c){Nn.units[c]="px"}),Zn.registerPlugin(Nh);var Uh=Zn.registerPlugin(Nh)||Zn,Vg=Uh.core.Tween;n.Back=Pg,n.Bounce=Lg,n.CSSPlugin=Nh,n.Circ=Ug,n.Cubic=wg,n.Elastic=Cg,n.Expo=Ng,n.Linear=bg,n.Power0=vg,n.Power1=xg,n.Power2=yg,n.Power3=Mg,n.Power4=Sg,n.Quad=Tg,n.Quart=Ag,n.Quint=Eg,n.Sine=Dg,n.SteppedEase=Ig,n.Strong=Rg,n.TimelineLite=Ln,n.TimelineMax=Ln,n.TweenLite=_n,n.TweenMax=Vg,n.default=Uh,n.gsap=Uh,typeof window>"u"||window!==n?Object.defineProperty(n,"__esModule",{value:!0}):delete n.default});var Rn="#ff5a1a",bs="#ffe3d2",ln=[39,90],en=Math.PI*2,WM="M10 10H33V90H10Z",XM="M39 35L61 10H91L61.96 43.34A52 52 0 0 1 91 90H68A29 29 0 0 0 39 61Z",pm=typeof Path2D>"u"?class{}:Path2D,Zs=new pm(WM),fi=new pm(XM),Si=Rn,fa=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),ue=(n,t,e)=>n+(t-n)*e,Nt=(n,t,e)=>fa((n-t)/(e-t)),En=n=>1-(1-n)**4,wo=n=>n*n*n,vn=n=>n<.5?8*n**4:1-(-2*n+2)**4/2,Ys=n=>n<=0?0:1+2.4*(n-1)**3+1.4*(n-1)**2,bi=(n,t=26,e=7)=>n<0?0:Math.sin(n*t)*Math.exp(-n*e),pa=(()=>{let l=(f,g)=>`M${f-g} 59A${g} ${g} 0 1 1 ${f+g} 59A${g} ${g} 0 1 1 ${f-g} 59Z`,h={a:[67,f=>`M${f+67} 28V90H${f+31}A31 31 0 0 1 ${f+31} 28ZM${f+47} 44H${f+34}A15 15 0 0 0 ${f+34} 74H${f+47}Z`],z:[57,f=>`M${f} 28H${f+57}V44L${f+57-26.4} 74H${f+57}V90H${f}V74L${f+26.4} 44H${f}Z`],m:[94,f=>`M${f} 90V28H${f+66}A28 28 0 0 1 ${f+94} 56V90H${f+74}V52.5A8.5 8.5 0 0 0 ${f+57} 52.5V90H${f+37}V52.5A8.5 8.5 0 0 0 ${f+20} 52.5V90Z`],o:[62,f=>l(f+31,31)+l(f+31,14)]},u=99;return[..."azmo"].map(f=>{let[g,m]=h[f],x={k:f,x:u,w:g,mid:u+g/2,d:m(u)};return u+=g+8,x})})(),dd=pa.at(-1).x+pa.at(-1).w-10,es=(n,t,e)=>[ue(n[0],t[0],e),ue(n[1],t[1],e)],Ti=(n,t)=>[ln[0]+n*Math.cos(t),ln[1]+n*Math.sin(t)];function Jc(n,t){for(let e of n){if(t<=e.l)return e.at(t/e.l);t-=e.l}return n.at(-1).at(1)}var ei=(n,t)=>({l:Math.hypot(n[0]-t[0],n[1]-t[1]),at:e=>es(n,t,e)}),mm=(n,t,e)=>({l:n*Math.abs(e-t),at:i=>Ti(n,ue(t,e,i))}),fd=Math.atan2(43.34-90,61.96-39),Ao=n=>n.reduce((t,e)=>t+e.l,0),$s=[mm(52,0,fd),ei([61.96,43.34],[91,10]),ei([91,10],[76,10])],Eo=[ei([91,90],[68,90]),mm(29,0,-Math.PI/2),ei([39,61],[39,35]),ei([39,35],[61,10]),ei([61,10],[76,10])],pd=Ao($s),md=Ao(Eo),yr=(n,t,e)=>{n.beginPath();let i=Math.max(2,Math.ceil(e/1.5));for(let s=0;s<=i;s++)n.lineTo(...Jc(t,e*s/i));n.stroke()},To=[61.96,43.34],qM=Math.atan2(-.661,-.751),YM=Math.atan2(90-43.34,39-61.96)-en,ZM=n=>{let t=n*127;if(t<44){let i=es([91,10],To,t/44);return[[i[0]+1.5,i[1]+1.3],[i[0]-26,i[1]-22.9]]}if(t<80){let i=ue(qM,YM,(t-44)/36);return[[To[0]-Math.cos(i)*2,To[1]-Math.sin(i)*2],[To[0]+Math.cos(i)*36,To[1]+Math.sin(i)*36]]}let e=ue(fd,.02,(t-80)/47);return[Ti(54,e),Ti(26,e)]},xr=(n,t,e,i=Si)=>{if(e-t<=.001)return;let s=[],r=[];for(let a=0;a<=40;a++){let l=ZM(ue(t,e,a/40));r.push(l[0]),s.push(l[1])}n.save(),n.clip(fi),n.fillStyle=i,n.beginPath(),r.concat(s.reverse()).forEach(a=>n.lineTo(...a)),n.closePath(),n.fill(),n.restore()},cm=(n,t,e)=>{n.fillStyle=e,n.beginPath(),t.forEach(i=>n.lineTo(...i)),n.closePath(),n.fill()},da=16,hm=[[39,35],[61,10],[91,10],[61.96,43.34],[91,90],[68,90],[39,61]],$M=hm.flatMap((n,t)=>{let e=hm[(t+1)%7];return Array.from({length:da},(i,s)=>t===3?Ti(52,ue(fd,0,s/da)):t===5?Ti(29,ue(0,-Math.PI/2,s/da)):es(n,e,s/da))}),gm=(n,t,e)=>{let i=Math.hypot(t[0]-n[0],t[1]-n[1]),s=[(t[1]-n[1])/i*e,-(t[0]-n[0])/i*e];return[[n[0]-s[0],n[1]-s[1]],[n[0]+s[0],n[1]+s[1]],[t[0]+s[0],t[1]+s[1]],[t[0]-s[0],t[1]-s[1]]]},ts=gm([87,20],[40,74],10.5),um=[es(ts[0],ts[3],.55),ts[0],ts[1],es(ts[1],ts[2],.6),ts[2],ts[3],es(ts[3],ts[0],.2)],JM=um.flatMap((n,t)=>Array.from({length:da},(e,i)=>es(n,um[(t+1)%7],i/da))),KM=[[10,10],[33,10],[33,90],[10,90]],QM=gm([10,46],[33,69],10.5),dm=(n,t,e)=>n.map((i,s)=>es(i,t[s],e)),fm=[ei([33,90],[33,10]),ei([33,10],[10,10]),ei([10,10],[10,90]),ei([10,90],[33,90])],ud={draw:[1.5,(n,t,e)=>{let i=vn(Nt(t,0,.62)),s=Nt(t,.46,1.12),r=ue(20,104,s**1.1),a=bi(t-1.1,22,8);if(n.save(),n.translate(50,90),n.scale(1+a*.05,1-a*.05),n.translate(-50,-90),s<1&&(n.lineCap=n.lineJoin="round",n.lineWidth=2.6,n.strokeStyle=Si,yr(n,$s,i*pd),yr(n,Eo,i*md),n.strokeStyle=e,yr(n,fm,i*Ao(fm))),s>0)for(let[l,h]of[[Zs,e],[fi,Si]])n.save(),n.clip(l),n.beginPath(),n.arc(...ln,r,0,en),n.fillStyle=h,n.fill(),s<1&&(n.strokeStyle="#ffc7a6",n.lineWidth=9,n.beginPath(),n.arc(...ln,r-4,0,en),n.stroke()),n.restore();n.restore()}],think:[3,(n,t,e)=>{let i=Nt(t,.72,1.72),s=Math.sin(Math.PI*Nt(t,.98,1.4))*2.6,r=bi(t-1.74,24,7);n.globalAlpha=.13,n.fillStyle=Si,n.fill(fi),n.globalAlpha=1,xr(n,Nt(t,.06,.8)**1.7,t<.8?1:0),xr(n,0,1-(1-Nt(t,1.68,2.3))**2);let a=u=>{let f=ue(1,en-1.06,u);return[52+50*Math.cos(f),50+50*Math.sin(f),1+.32*Math.sin(f)]},l=i>.3&&i<.62,h=()=>{if(!(i<=0||i>=1)){for(let u=16;u>=0;u--){let f=i-u*.013;if(f<0)continue;let g=a(f);n.globalAlpha=(1-u/17)**1.4,n.fillStyle=Si,n.beginPath(),n.arc(g[0],g[1],7.4*g[2]*(1-u/24),0,en),n.fill()}n.globalAlpha=1}};l&&h(),n.save(),n.translate(21.5,90),n.rotate(s*.02),n.scale(1+r*.06,1-r*.06),n.translate(-21.5,-90),n.fillStyle=e,n.fill(Zs),n.restore(),l||h()}],tool:[3.2,(n,t,e)=>{let i=En(Nt(t,.1,.42))-wo(Nt(t,2.06,2.26)),s=[0,1,2,3].map(u=>.46+u*.37),r=s.reduce((u,f)=>u+Ys(Nt(t,f,f+.26)),0)*Math.PI/2,a=bi(t-2.26,22,6),l=s.reduce((u,f)=>u+bi(t-f-.1,40,13),0);n.save(),n.translate(-a*9-l*1.6,0),n.fillStyle=e,n.fill(Zs),n.restore(),n.save(),n.translate(65+i*9+a*3,50),n.rotate(r),n.scale(1-i*.2,1-i*.2),n.translate(-65,-50),n.fillStyle=Si,n.fill(fi),n.restore();let h=Nt(t,2.26,2.62);if(h>0&&h<1){n.strokeStyle=Si,n.lineCap="round",n.lineWidth=5*(1-h);for(let[u,f]of[[-6,-1],[106,1]])for(let g of[-1,0,1])n.beginPath(),n.moveTo(36+g*8*(1+h),u+f*h*2+Math.abs(g)*-f*2),n.lineTo(36+g*13*(1+h),u+f*(7*En(h))+Math.abs(g)*-f*3),n.stroke()}}],write:[4.4,(n,t,e)=>{let i=[[.5,1.02,92,13],[1.18,1.68,78,41],[1.84,2.2,62,69]],s=x=>Math.ceil(Nt(t,x[0],x[1])*6)/6,r=vn(Nt(t,2.85,3.2)),a=vn(Nt(t,.05,.4))-Ys(Nt(t,3,3.36)),l=ue(80,22,fa(a,-.06,1)),h=ue(23,9,fa(a,-.06,1));xr(n,vn(Nt(t,0,.36)),t<.36?1:0),n.globalAlpha=.16*Nt(t,.1,.4)*(1-Nt(t,2.85,3.1)),n.fillStyle=Si,i.forEach(x=>n.fillRect(10,x[3]+2,x[2]-10,16)),n.globalAlpha=1;let u=10,f=10;i.forEach((x,b)=>{let R=ue(10,x[2],s(x)),y=ue(R,10,r);if(t>x[0]&&(n.fillStyle=Si,n.beginPath(),n.roundRect(10,x[3]+2,Math.max(0,y-10),16,0),n.fill(),u=R+4,f=x[3]-1),b&&t>i[b-1][1]&&t<x[0]){let S=vn(Nt(t,x[0]-.15,x[0]));u=ue(i[b-1][2]+4,10,S),f=ue(i[b-1][3]-1,x[3]-1,S)}});let g=vn(Nt(t,2.85,3.1));u=ue(u,10,g),f=ue(f,10,g),t>2.25&&t<2.85&&Math.floor((t-2.25)/.15)%2===1||(n.fillStyle=e,n.fillRect(t<.5?10:u,t<.5?10:f,h,l)),xr(n,0,1-(1-Nt(t,3.26,3.86))**2)}],done:[3.4,(n,t,e)=>{let i=Math.sin(Math.PI*Nt(t,0,.26)),s=Ys(Nt(t,.2,.56))-Ys(Nt(t,2.05,2.45)),r=t>.56&&t<2.05?1:s,a=bi(t-.5,20,7),l=Nt(t,.44,.98);if(n.save(),n.translate(50,50),n.scale(1-i*.1+a*.06,1+i*.05+a*.06),n.translate(-50,-50),cm(n,dm(KM,QM,r),e),cm(n,dm($M,JM,r),Si),n.restore(),l>0&&l<1){n.strokeStyle=Si,n.lineCap="round",n.lineWidth=5.5*(1-l);for(let h=0;h<10;h++){let u=h*en/10-.3,f=40+20*En(l),g=ue(36,f,l);n.beginPath(),n.moveTo(50+Math.cos(u)*g,50+Math.sin(u)*g),n.lineTo(50+Math.cos(u)*f,50+Math.sin(u)*f),n.stroke()}}}]};function gd(n,t,e,i,s=Rn){Si=s,ud[t]?ud[t][1](n,e,i):(n.fillStyle=i,n.fill(Zs),n.fillStyle=s,n.fill(fi))}var It={load:5.02,shots:[5.5,5.84,6.18],fly:[.4,.44,.48],swell:6.4,pull:7.12,go:7.66,far:7.96,home:8.42,end:9.7},Ro=pa.map(n=>new Path2D(n.d)),ma=pa.slice(0,3),Qc=pa[3],pi=59,ym=31,Mr=[77,8],jc=[.661,-.751],ga=n=>It.shots[n]+It.fly[n],wi=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Mm=(n,t,e,i,s=0)=>{n.moveTo(t+i*Math.cos(s),e+i*Math.sin(s));for(let r=1;r<6;r++)n.lineTo(t+i*Math.cos(s+r*en/6),e+i*Math.sin(s+r*en/6));n.closePath()},Co=-27,th=Qc.mid+46,Sm=1.7;function _a(n){if(n<It.pull)return ue(21.5,1.5,En(Nt(n,It.swell,It.pull)));if(n<It.go){let t=Nt(n,It.pull,It.go-.12);return ue(1.5,Co,1-(1-t)**2.6)-(n>It.go-.16?Math.sin(n*95)*.7:0)}return n<It.far?ue(Co,th,1-(1-Nt(n,It.go,It.far))**Sm):ue(th,Qc.mid,vn(Nt(n,It.far,It.home)))}var va=n=>It.go+(It.far-It.go)*(1-(1-fa((n-Co)/(th-Co)))**(1/Sm)),bm=n=>{let t=Nt(n,It.swell,It.pull),e=[0,1,2].reduce((i,s)=>i+En(Nt(n,It.swell+s*.24,It.swell+s*.24+.2))/3,0);return ym*ue(t,e,.75)};function Tm(n){if(n<It.swell){let t=[70,30];return ma.forEach((e,i)=>{let s=Nt(n,It.shots[i],ga(i));s>0&&(t=[ue(Mr[0],e.mid,s),50])}),t}return[ue(130,_a(n),vn(Nt(n,It.swell,It.pull))),pi]}function wm(n,t,e,i,s,r){if(t=Math.round(t/1.6)*1.6,e=Math.round(e/1.6)*1.6,n.fillStyle=r,n.beginPath(),Mm(n,t,e,i,Math.PI/6),n.fill(),s)for(let[l,h]of[[1,.34],[3,.16]]){n.fillStyle=`rgba(16,17,20,${h})`,n.beginPath(),n.moveTo(t,e);for(let u=0;u<3;u++){let f=Math.PI/6+(l+u-1)*en/6;n.lineTo(t+i*Math.cos(f),e+i*Math.sin(f))}n.closePath(),n.fill()}}function Kc(n,t,e,i,s,r,a,l,h,u,f){let g=t-e;if(!(g<=0||g>.75)){for(let m=0;m<r;m++){let x=.3+wi(m,u)*.42,b=g/x;if(b>=1)continue;let R=l+(wi(m,u+1)-.5)*h,y=a*(.3+wi(m,u+2)*.8)*En(b);n.globalAlpha=1-b*b,wm(n,i+Math.cos(R)*y,s+Math.sin(R)*y+26*b*g,(1+wi(m,u+3)*2.1)*(1-b*.7),m%3===0,m%4===0?f:m%3?Rn:bs)}n.globalAlpha=1}}function Am(n,t,e,i,s,r,a){let h=6.8999999999999995,u=4.6*Math.sqrt(3),f=0;for(let g=e-1,m=0;g<i+4.6;g+=h,m++)for(let x=8+m%2*u/2;x<96;x+=u){f++;let b=s-va(g)+.012,R=Math.exp(-(((x-pi)/27)**2)),y=b<=0?0:Math.min(1,b/.035)*Math.exp(-b*5.2)*(1+.25*Math.sin(b*22))*R,S=wi(f,1),N=wi(f,2),U=x<pi?-1:1,P=g+y*(12+26*S),O=x+y*U*(8+24*N),D=1-.42*y;n.save(),n.translate(P,O),n.rotate(y*(S-.5)*3),n.scale(D,D),n.beginPath(),Mm(n,0,0,y>.01?4.6*1.02:4.6*1.09),n.clip(),n.translate(-g,-x),n.fillStyle=r,n.fill(t,a),y>.05&&(n.globalAlpha=Math.min(1,y*2.4),n.fillStyle=y>.55?"#fff":r===Rn?bs:Rn,n.fill(t,a)),n.restore()}}var jM=(n,t,e)=>n>va(t-6)&&n<va(e)+.95;function _m(n,t,e){let i=bm(t),s=_a(t),r=Nt(t,It.pull,It.go-.12),a=t>=It.go,l=a?Math.sin((t-It.go)*46)*Math.exp(-(t-It.go)*5.5)*15:0,h=a?-l:Math.max(0,21.5-10-(s+11))*r**.4,u=a?7*Math.exp(-(t-It.go)*7):7*r;if(a&&Math.abs(l)<.25&&u<.1){n.fillStyle=e,n.fill(Zs);return}let f=[],g=[],m=ue(50,pi,Nt(t,It.swell,It.pull)),x=i/ym*17*(1-Nt(t,It.swell+.3,It.pull)),b=i>1?1-vn(Nt(t,It.pull+.02,It.pull+.3)):0,R=y=>{let S=i*.86,N=10-s+(y<S?Math.sqrt(i*i-y*y):Math.sqrt(i*i-S*S)-(y-S)*1.7),U=13,P=Math.max(0,U-Math.abs(N))/U;return b*(Math.max(N,0)+P*P*U*.25*Math.min(1,i/14))};for(let y=10;y<=90.01;y+=1){let S=Math.abs(y-m)/(y<m?m-10:90-m),N=1-S,U=h*N**1.25,P=x*(.5+.5*Math.cos(Math.PI*Math.min(1,S*1.15))),O=u*N*.5;f.push([10-Math.max(U+P,a?0:R(Math.abs(y-m)))+O,y]),g.push([33-U+P*.16-O,y])}n.fillStyle=e,n.beginPath(),f.concat(g.reverse()).forEach(y=>n.lineTo(...y)),n.closePath(),n.fill()}function vm(n,t,e){let i=bm(t),s=_a(t),r=(_a(t+.004)-_a(t-.004))/.008,a=fa(Math.abs(r)/1500),l=vn(Nt(t,It.pull+.12,It.go-.1))*(1-Nt(t,It.far-.12,It.far)),h=ue(50,pi,Nt(t,It.swell,It.pull)),u=Nt(t,It.pull,It.go)*(1-Nt(t,It.far,It.home+.1));if(i<11)return;let f=bi(t-It.home,24,8)*.12,g=(1+a*.3)*(1-f)*(1-.04*l),m=(1-a*.2)*(1+f),x=14*Ys(Nt(t,It.home-.1,It.home+.2)),b=1+l*.95;if(n.save(),n.translate(s,h),n.scale(g,m),n.beginPath(),l>.02){let R=Math.acos(1/b);n.arc(0,0,i,R,en-R),n.lineTo(i*b,0),n.closePath()}else n.arc(0,0,i,0,en);if(x>.1&&(n.moveTo(x,0),n.arc(0,0,x,0,en)),n.fillStyle=e,n.fill("evenodd"),u>0){let R=n.createLinearGradient(-i,0,i*b,0);R.addColorStop(0,`rgba(255,90,26,${u})`),R.addColorStop(.55,`rgba(255,150,90,${u*.55})`),R.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=R,n.fill("evenodd")}n.restore()}function tS(n,t,e){if(t<It.go||t>It.far+1.1)return;let i=_a(Math.min(t,It.far)),s=1-Nt(t,It.far-.1,It.far+.2);if(s>0)for(let r=0;r<9;r++){let a=pi+(r-4)*6.6,l=(60+wi(r,5)*130)*Nt(t,It.go,It.go+.12),h=n.createLinearGradient(i-l,0,i,0);h.addColorStop(0,"rgba(255,90,26,0)"),h.addColorStop(1,r%3?"rgba(255,110,50,.75)":"rgba(255,236,224,.95)"),n.globalAlpha=s,n.fillStyle=h;let u=.5+wi(r,6)*1.7;n.fillRect(i-l,a-u/2,l,u)}for(let r=0;r<130;r++){let a=ue(Co,th+6,r/130),l=t-va(a),h=.3+wi(r,7)*.75;if(l<=0||l>h)continue;let u=l/h,f=wi(r,8)-.5,g=pi+f*52+f*74*En(u)+10*u*u;n.globalAlpha=(1-u)**.7,wm(n,a+26*En(u)*wi(r,9)-8,g,(1.1+wi(r,10)**2*4.4)*(1-u*.75),r%2,r%5===0?e:r%3===0?bs:Rn)}n.globalAlpha=1}function xm(n,t,e,i){let s=ma[e],r=(t-It.shots[e])/It.fly[e];if(r<=0)return;let a=m=>{let x=34+e*12;return[ue(Mr[0],s.mid,m),ue(Mr[1],pi,m)-4*x*m*(1-m)]};if(r<1){for(let m=9;m>=0;m--){let x=r-m*.035;if(x<0)continue;let[b,R]=a(x),[y,S]=a(x+.01),N=Math.atan2(S-R,y-b),U=ue(.26,1,x**.8),P=(N+.85)*.55*(1-x**3),O=1+.3*Math.sin(Math.PI*x);n.save(),n.globalAlpha=m?.3*(1-m/10)**2:1,n.translate(b,R),n.rotate(N*.5),n.scale(O,1/O),n.rotate(-N*.5+P-(1-x)*.4),n.scale(U,U),n.translate(-s.mid,-pi),n.fillStyle=m?Rn:r<.3?"#fff":Rn,n.fill(Ro[e],"evenodd"),!m&&r>=.3&&(n.globalAlpha=1-Nt(r,.3,.75),n.fillStyle="#fff",n.fill(Ro[e],"evenodd")),n.restore()}return}let l=t-ga(e),h=1-bi(l,25,8)*.2,u=ma.slice(e+1).reduce((m,x,b)=>m+Math.max(0,bi(t-ga(e+1+b),24,9))*4/(b+1),0),f=Math.sin(Math.PI*Nt(t,It.home+.1+(2-e)*.07,It.home+.42+(2-e)*.07))*5;if(jM(t,s.x,s.x+s.w))return Am(n,Ro[e],s.x,s.x+s.w,t,i,"evenodd");n.save(),n.translate(s.mid,90-u-f),n.scale(1/Math.sqrt(h),h),n.translate(-s.mid,-90),n.fillStyle=i,n.fill(Ro[e],"evenodd");let g=1-Nt(l,.02,.4);g>0&&(n.globalAlpha=g,n.fillStyle=Rn,n.fill(Ro[e],"evenodd")),n.restore()}function eS(n,t){let e=0,i=0,s=It.shots.map((h,u)=>[u?It.shots[u-1]+.06:It.load,h]);s.forEach(([h,u],f)=>{e+=vn(Nt(t,h,u-.03))*(t<u?1:0)*(f?4:6),i+=t>u?Math.exp(-(t-u)*9)*Math.cos((t-u)*21)*8:0});let r=t<It.shots[2]||i?e+i:0;if(t>va(39)&&t<va(91)+.95)return Am(n,fi,39,91,t,Rn,"nonzero");n.save(),n.translate(-jc[0]*r,-jc[1]*r),n.fillStyle=Rn,n.fill(fi),s.forEach(([h,u],f)=>{if(t<h||t>u+.16)return;let g=Nt(t,h,u),m=1-Nt(t,u,u+.16);f||(n.save(),n.globalAlpha=.55*(1-Nt(g,.3,.6)),xr(n,0,En(Nt(g,0,.42)),"#ffb48a"),n.restore());let x=1-wo(Nt(g,f?0:.3,.92));n.save();for(let R=0;R<5;R++)n.globalAlpha=m*(.22+R*.14),xr(n,Math.max(0,x-.02),Math.min(1,x+.42-R*.08),R>2?"#fff":R>1?bs:"#ff9a66");n.globalAlpha=m*g*.9,n.clip(fi);let b=n.createRadialGradient(...Mr,0,...Mr,34);b.addColorStop(0,"#fff"),b.addColorStop(.5,"rgba(255,210,180,.6)"),b.addColorStop(1,"rgba(255,120,60,0)"),n.fillStyle=b,n.fillRect(30,0,70,60),n.restore()});let l=Nt(t,It.home+.45,It.home+1.1);if(l>0&&l<1){n.save(),n.clip(fi);let h=ue(20,112,vn(l)),u=n.createRadialGradient(39,90,h-16,39,90,h);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(.6,"rgba(255,255,255,.6)"),u.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=u,n.fillRect(0,0,100,100),n.restore()}n.restore()}function _d(n,t,e,i,s,r){let a=Nt(t,e,e+.2);if(a<=0||a>=1)return;n.save(),n.globalCompositeOperation="lighter";let l=r*(.5+En(a)),h=n.createRadialGradient(i,s,0,i,s,l);h.addColorStop(0,`rgba(255,255,255,${1-a})`),h.addColorStop(.25,`rgba(255,190,140,${.8*(1-a)})`),h.addColorStop(1,"rgba(255,90,26,0)"),n.fillStyle=h,n.beginPath(),n.arc(i,s,l,0,en),n.fill(),n.restore()}function Em(n,t,e){let i=[...It.shots.map(s=>[s,1.4]),[It.go,3.4]].reduce((s,[r,a])=>s+bi(t-r,70,12)*a,0);n.save(),n.translate(-i,i*.5),ma.forEach((s,r)=>{t<ga(r)&&xm(n,t,r,e)}),tS(n,t,e),t>It.go-.02&&vm(n,t,e),(t<It.pull+.02||t>=It.go)&&_m(n,t,e),ma.forEach((s,r)=>{t>=ga(r)&&xm(n,t,r,e)}),eS(n,t),t>=It.pull+.02&&t<It.go&&_m(n,t,e),t>It.swell&&t<=It.go-.02&&vm(n,t,e),It.shots.forEach((s,r)=>{_d(n,t,s,...Mr,34),Kc(n,t,s,...Mr,14,44,Math.atan2(jc[1],jc[0]),1.3,20+r*5,e),Kc(n,t,ga(r),ma[r].mid,88,18,40,-Math.PI/2,3,40+r*5,e)}),_d(n,t,It.go,12,pi,60),Kc(n,t,It.go,20,pi,22,52,Math.PI,3.4,60,e),_d(n,t,It.home,Qc.mid,pi,46),Kc(n,t,It.home,Qc.mid,pi,26,58,0,en,70,e),n.restore()}var WT=It.end,xd=4.42;function vd(n,t,e,i,s=1,r="#fff"){if(s<=0||i<=0)return;n.save(),n.globalCompositeOperation="lighter",n.globalAlpha*=s;let a=n.createRadialGradient(t,e,0,t,e,i*5);a.addColorStop(0,"rgba(255,140,70,.75)"),a.addColorStop(.3,"rgba(255,90,26,.24)"),a.addColorStop(1,"rgba(255,90,26,0)"),n.fillStyle=a,n.beginPath(),n.arc(t,e,i*5,0,en),n.fill(),n.globalCompositeOperation="source-over",n.fillStyle=r,n.beginPath(),n.arc(t,e,i,0,en),n.fill(),n.restore()}var fe={orbit:.7,foot:2.95,hit:3.24,meet:3.62,fill:3.6,tip:4.42,word:It.load},Rm=n=>n<fe.hit?Nt(n,fe.foot,fe.hit)*$s[0].l:$s[0].l+En(Nt(n,fe.hit,fe.meet))**.8*(pd-$s[0].l),Cm=n=>vn(Nt(n,fe.foot,fe.meet))*md;function eh(n,t,e,i,s="#fff",{height:r,solo:a}={}){let l=r?r/80:Math.min(e*.0066,t*.0066),h=Math.min(t*.7/dd,e*.27/80),u=h*112,f=(t-dd*h)/2,g=e/2+40*h,m=k=>f+(k-10)*h,x=k=>{let K=vn(Nt(k,fe.tip-.06,fe.word+.16)),H=vn(Nt(k,2.2,3.2)),st=bi(k-fe.hit,60,13)*1.3,Y=l*ue(.8-.06*Nt(k,0,2.6),1,H),at=ue(Y,h,K)*(1-.05*Math.sin(Math.PI*Nt(k,fe.tip-.05,fe.tip+.16)));return{s:at,ox:ue(t/2-ue(ln[0],50.5,H)*at,f-10*at,K)+st*at,oy:ue(e/2-ue(ln[1]-2,50,H)*at,g-90*at,K)-st*.7*at}},b=k=>1.44*(1-vn(Nt(k,1.15,2.85))),R=k=>-.3*(1-vn(Nt(k,1,2.9))),y=([k,K],H)=>{let st=x(H),Y=b(H),at=R(H),gt=k-ln[0],bt=K-ln[1],Jt=-bt*Math.sin(Y);bt*=Math.cos(Y);let ut=210/(210+Jt);gt*=ut,bt*=ut;let zt=12*Math.sin(Y);return[st.ox+(ln[0]+gt*Math.cos(at)-bt*Math.sin(at))*st.s,st.oy+(ln[1]+zt+gt*Math.sin(at)+bt*Math.cos(at))*st.s,ut*st.s]},S=k=>en*1.7*(1-Nt(k,fe.orbit,fe.foot)),N=k=>{if(k<fe.foot)return y(Ti(52*En(Nt(k,fe.orbit,1.9)),S(k)),i);if(k<fe.tip)return y(Jc($s,Rm(k)),i);let K=y([91,10],fe.tip),H=Nt(k,fe.tip,It.load);return[ue(K[0],m(77),H),ue(K[1],g-80*h,H**1.2)-1.7*u*H*(1-H),l*.75]},U=x(i),P=U,O=k=>{n.save(),n.translate(U.ox,U.oy),n.scale(U.s,U.s),k(),n.restore()},D=1-Nt(i,fe.meet-.1,fe.meet+.3);n.lineCap="round",n.lineJoin="round";let M=wo(Nt(i,fe.hit+.02,fe.meet+.2)),I=i>.12?i<fe.orbit?y(ln,i):i<It.load?N(i):(k=>[m(k[0]),g-(90-k[1])*h])(Tm(i)):null;if(I){let k=(a?1-Nt(i,3.9,4.35):1)*.16*Nt(i,.12,.7)*(1-Nt(i,It.home+.1,It.home+1)),K=n.createRadialGradient(I[0],I[1],0,I[0],I[1],e*.62);K.addColorStop(0,`rgba(255,96,30,${k})`),K.addColorStop(1,"rgba(255,96,30,0)"),n.fillStyle=K,n.fillRect(0,0,t,e)}if(i>.55&&M<1)for(let k=0;k<150;k++){let K=k*2.39996,H=26+k*61%150*1.05,st=K-i*9/Math.sqrt(H)*.5-M*2.4,Y=k%3?Ti(29+k*17%23,-(k*29%100)/64):[10+k*7%23,12+k*31%76],at=Ti(H*En(Nt(i,.55,1.7)),st),gt=y(es(at,Y,M),i),bt=(k*43%60-30)*Math.sin(b(i))*(1-M)*P.s*.8;n.globalAlpha=(.12+k*13%10*.045)*Nt(i,.6,1.3)*(1-Nt(M,.86,1))*(1+M),n.fillStyle=k%4?s:Rn;let Jt=Math.max(.5,gt[2]*(.16+k*7%6*.05));n.fillRect(gt[0]-Jt,gt[1]-Jt+bt,Jt*2,Jt*2)}n.globalAlpha=1;let Z=[10,19,29,40.5,52,66,81,97,118,142,170],z=(k,K,H)=>{let st=ue(k,29+2.3*K,M),Y=k===29||k===52,at=En(Nt(i,.62+K*.07,1.5+K*.09));if(at<=0||H<=0)return;n.lineWidth=Math.max(.7,U.s*(Y?.42:.22)),n.strokeStyle=Y||M>.4?Rn:s,n.globalAlpha=H*(Y?ue(.45,.95,Nt(i,2.3,2.9)):.3-K*.017),n.beginPath();let gt=en*at;for(let bt=0;bt<=90;bt++){let Jt=y(Ti(st*ue(.6,1,at),-1+K+gt*bt/90),i);bt?n.lineTo(Jt[0],Jt[1]):n.moveTo(Jt[0],Jt[1])}if(n.stroke(),!Y)for(let bt=0;bt<1+K%3;bt++){let Jt=y(Ti(st,K*2.1+bt*2.4-i*26/Math.sqrt(st)*.42),i);n.globalAlpha=H*.85*at,n.fillStyle=bt%2?Rn:s,n.beginPath(),n.arc(Jt[0],Jt[1],Jt[2]*(.55+K*7%5*.16),0,en),n.fill()}};D>0&&Z.forEach((k,K)=>z(k,K,D)),n.globalAlpha=1;let q=En(Nt(i,.42,1.15));if(q>0&&i<fe.meet+.1){let k=vn(Nt(i,1.9,2.95)),K=ue(y(ln,i)[0],U.ox+33*U.s,k),H=ue(y(ln,i)[1],U.oy+90*U.s,k),st=ue(-20,U.oy+10*U.s,k),Y=n.createLinearGradient(0,H,0,st);Y.addColorStop(0,s),Y.addColorStop(1,k>.98?s:"rgba(255,255,255,.0)"),n.strokeStyle=k>.98?s:Y,n.lineWidth=U.s*.5,n.globalAlpha=.9,n.beginPath(),n.moveTo(K,H),n.lineTo(K,ue(H,st,q)),n.stroke(),n.globalAlpha=1}i>fe.foot&&i<=It.load&&O(()=>{let k=Nt(i,fe.fill,fe.tip),K=ue(22,101,k**1.15),H=1-Nt(i,fe.fill+.3,fe.tip+.05);n.save(),n.clip(fi),n.globalAlpha=Nt(i,fe.hit,fe.meet)*H,n.strokeStyle=Rn,n.lineWidth=.5;for(let st=24;st<98;st+=4.6)n.beginPath(),n.arc(...ln,st+i*9%4.6,0,en),n.stroke();if(n.restore(),H>0){n.globalAlpha=H,n.lineWidth=.8,n.strokeStyle=bs,yr(n,$s,Rm(i)),yr(n,Eo,Cm(i));let st=vn(Nt(i,fe.hit,fe.meet+.05));n.strokeStyle=s;for(let Y of[-1,1]){let at=[ei([33,50],[33,50+Y*40]),ei([33,50+Y*40],[10,50+Y*40]),ei([10,50+Y*40],[10,50])];st>0&&yr(n,at,st*Ao(at))}}if(n.globalAlpha=1,!(k<=0))for(let[st,Y]of[[Zs,s],[fi,Rn]]){if(n.save(),n.clip(st),n.beginPath(),n.arc(...ln,K,0,en),n.fillStyle=Y,n.fill(),k<1){let at=n.createRadialGradient(...ln,Math.max(0,K-17),...ln,K);at.addColorStop(0,"rgba(255,244,236,0)"),at.addColorStop(.75,"rgba(255,244,236,.95)"),at.addColorStop(1,"#fff"),n.fillStyle=at,n.beginPath(),n.arc(...ln,K,0,en),n.fill()}n.restore()}}),i>It.load&&O(()=>Em(n,i,s));let nt=(k,K,H,st=9)=>{let Y=Nt(i,K,K+.55);if(Y<=0||Y>=1)return;let at=En(Y);n.lineCap="round",n.strokeStyle=bs;for(let gt=0;gt<st;gt++){let bt=gt*en/st+Math.sin(gt*7.3)*.5+.2,Jt=H*(.55+.75*(gt*37%10/10)),ut=Jt*at,zt=Jt*ue(.12,1,Y**.8*at);n.globalAlpha=1-Y**3,n.lineWidth=H*.055*(1-Y),n.beginPath(),n.moveTo(k[0]+Math.cos(bt)*zt,k[1]+Math.sin(bt)*zt),n.lineTo(k[0]+Math.cos(bt)*ut,k[1]+Math.sin(bt)*ut),n.stroke()}vd(n,k[0],k[1],H*.12*(1-Y),1-Y)};nt(y(ln,i),.5,l*12,0);for(let k of[0,.1]){let K=Nt(i,.55+k,1.5+k);if(K>0&&K<1){n.strokeStyle=bs,n.globalAlpha=(1-K)**2*.9,n.lineWidth=l*.9*(1-K),n.beginPath();for(let H=0;H<=80;H++)n.lineTo(...y(Ti(130*En(K),H/80*en),i).slice(0,2));n.stroke(),n.globalAlpha=1}}nt(y([61.96,43.34],i),fe.hit,l*26,13),nt(y([76,10],i),fe.meet,l*16);{let k=y([91,10],fe.tip);nt(k,fe.tip,l*18)}let W=i<fe.meet||i>fe.tip-.02,tt=1-Nt(i,It.load-.02,It.load+.03);if(W&&tt>0&&i>.12){let k=U.s*(i<fe.foot?1.5:1.25),K=Ys(Nt(i,.12,.5));if(i>fe.orbit){let Y=i>fe.tip?fe.tip:fe.orbit,at=N(i);for(let gt=1;gt<44;gt++){let bt=i-gt*.0085;if(bt<Y)break;let Jt=N(bt),ut=1-gt/44;n.strokeStyle=gt<9?"#fff":gt<20?"#ffb48a":Rn,n.globalAlpha=ut*ut*tt,n.lineWidth=Math.max(.6,(i>fe.tip?l*1.5:Jt[2]*1.7)*ut),n.beginPath(),n.moveTo(at[0],at[1]),n.lineTo(Jt[0],Jt[1]),n.stroke(),at=Jt}n.globalAlpha=1}let H=i<fe.orbit?y(ln,i):N(i),st=i>fe.tip?l*1.05:1.45*H[2];vd(n,H[0],H[1],st*K*(i<fe.orbit?1+.25*Math.sin(i*18):1)*ue(.2,1,tt),tt)}i>fe.foot&&i<fe.meet&&O(()=>{let k=Jc(Eo,Cm(i));vd(n,k[0],k[1],1.2)})}var wr=window.gsap,Cn=n=>document.querySelector(n),sh=new URLSearchParams(location.search),Tr=matchMedia("(prefers-reduced-motion: reduce)").matches;var yd="#101114",is=localStorage.getItem("sk-site-lang")==="en";function Nm(){document.documentElement.lang=is?"en":"ar",document.documentElement.dir=is?"ltr":"rtl",Cn("#lang").textContent=is?"\u0627\u0644\u0639\u0631\u0628\u064A\u0629":"English",document.querySelectorAll("[data-ar]").forEach(n=>{n.textContent=is?n.dataset.en:n.dataset.ar}),document.querySelectorAll("img[data-img]").forEach(n=>{n.src=`assets/ui-${n.dataset.img}-${is?"en":"ar"}.webp?v=18`,n.dataset.altAr&&(n.alt=is?n.dataset.altEn:n.dataset.altAr)})}Nm();Cn("#lang").onclick=()=>{is=!is,localStorage.setItem("sk-site-lang",is?"en":"ar"),Nm(),Wn!=="fly"&&oh()};var Js=(n,t)=>[(n-50.5)/80,(50-t)/80];function nS(){let n=new ur,t=new ur,[e,i]=Js(...ln),s=Math.atan2(ln[1]-43.34,61.96-ln[0]);return[[10,10],[33,10],[33,90],[10,90]].forEach((r,a)=>a?n.lineTo(...Js(...r)):n.moveTo(...Js(...r))),n.closePath(),t.moveTo(...Js(39,35)),t.lineTo(...Js(61,10)),t.lineTo(...Js(91,10)),t.lineTo(...Js(61.96,43.34)),t.absarc(e,i,52/80,s,0,!0),t.lineTo(...Js(68,90)),t.absarc(e,i,29/80,0,Math.PI/2,!1),t.closePath(),[t,n]}var Wn="fly",zn={turn:0,open:0,x:0,y:0,s:1},Vi,Ts,br,ya,Um=[],ki,xn=400,Sn=0,Mn=0;function iS(){let n=new Qr;n.background=new Ae(9146262);let t=(e,i,s,r,a,l)=>{let h=new jn(new zs(e,i),new ta({color:new Ae(l,l,l),side:xi}));h.position.set(s,r,a),h.lookAt(0,0,0),n.add(h)};return t(9,5,0,8,3,4),t(3,9,-8,1,4,2.6),t(2,8,9,0,1,3.4),t(12,6,0,-8,2,.25),n}function sS(){Vi=new Yc({canvas:Cn("#gl"),alpha:!0,antialias:!0,preserveDrawingBuffer:sh.has("still")||sh.has("seek")}),Vi.toneMapping=yi,Vi.shadowMap.enabled=!0,Vi.shadowMap.type=Hs,Ts=new Qr,br=new Vn(24,1,10,9e3);let n=new ca(Vi);Ts.environment=n.fromScene(iS(),.03).texture,Ts.environmentIntensity=.8,ki=new ho(16777215,1.9),ki.castShadow=!0,ki.shadow.mapSize.set(1024,1024),ki.shadow.radius=18,ki.shadow.blurSamples=25,ki.shadow.bias=-6e-4,Ts.add(ki,ki.target);let t=new jn(new zs(1,1),new ao({opacity:.17,color:1316895}));t.name="wall",t.receiveShadow=!0,Ts.add(t),ya=new ms,Ts.add(ya);let e=new fr({color:16734735,emissive:16730632,emissiveIntensity:.34,roughness:.5,clearcoat:.35,clearcoatRoughness:.22,specularIntensity:.5}),i=new fr({color:13580800,emissive:12595200,emissiveIntensity:.12,roughness:.42,clearcoat:.6,clearcoatRoughness:.2,specularIntensity:.6}),s=new fr({color:15854566,emissive:16771548,emissiveIntensity:.08,roughness:.3,clearcoat:1,clearcoatRoughness:.1});for(let[r,a]of nS().entries()){let l=new ro(a,{depth:.16,bevelEnabled:!0,bevelThickness:.026,bevelSize:.026,bevelOffset:-.026,bevelSegments:10,curveSegments:48});l.computeBoundingBox();let h=l.boundingBox.getCenter(new $);l.translate(-h.x,-h.y,-h.z),h.z=0;let u=new jn(l,r?s:[e,i]);u.castShadow=u.receiveShadow=!0,u.userData={c:h,k:r},Um.push(u),ya.add(u)}}var nh=()=>Sn>860;function wd(){let n=Cn("#perch").getBoundingClientRect();return{x:n.left+n.width/2,y:n.top+scrollY+n.height/2,h:n.height}}var ah=()=>Wn==="fly"?[Sn/2,Mn/2]:Wn==="hero"?(n=>[n.x,n.y])(wd()):nh()?[Sn*(is?.75:.25),Mn*.5]:[Sn*.5,Mn*.33];function oh(){let n=Wn==="end"?Cn("#end"):document.documentElement;if(Sn=n.clientWidth,Mn=Wn==="end"?n.clientHeight:innerHeight,xn=Wn==="hero"?wd().h:Wn==="end"?nh()?Math.min(Mn*.66,Sn*.34):Math.min(Sn*.62,Mn*.38):Math.min(Mn*.49,Sn*(nh()?.37:.62)),!Vi)return;Vi.setPixelRatio(Math.min(devicePixelRatio||1,nh()?2:1.75)),Vi.setSize(Sn,Mn,!1),br.aspect=Sn/Mn,br.position.z=Mn/2/Math.tan(Math.PI*12/180),br.far=br.position.z*3,br.updateProjectionMatrix();let[t,e]=ah(),i=Ts.getObjectByName("wall");i.visible=Wn==="fly",i.position.set(xn*.3,-xn*.45,-xn*.42),i.scale.set(xn*2.9,xn*2.9,1),ki.target.position.set(t-Sn/2,Mn/2-e,0),ki.position.set(t-Sn/2-xn*.75,Mn/2-e+xn*1.25,xn*1.9);let s=ki.shadow.camera;s.left=s.bottom=-xn*2.1,s.right=s.top=xn*2.1,s.near=xn*.2,s.far=xn*6,s.updateProjectionMatrix()}var Ai={x:0,y:0,tx:0,ty:0,near:0};function xa(n){Ai.x+=(Ai.tx-Ai.x)*.06,Ai.y+=(Ai.ty-Ai.y)*.06;let t=zn.turn,e=Tr?0:t,[i,s]=ah();ya.scale.setScalar(xn*zn.s),ya.position.set(i-Sn/2+zn.x,Mn/2-s-zn.y+Math.sin(n*.9)*xn*.012*e,0),ya.rotation.set((.24+Ai.y*.22)*t,(-.56+Ai.x*.4+Math.sin(n*.5)*.05*e)*t,.02*t);let r=zn.open+Ai.near*.16;for(let a of Um){let{c:l,k:h}=a.userData;a.position.set(l.x+r*(h?-.12:.16),l.y+r*(h?-.03:.05),r*(h?-.04:.3)),a.rotation.set(r*(h?0:-.12),r*(h?.1:-.34),r*(h?.05:-.3))}Vi.render(Ts,br)}Cn("#intro").style.animation="none";var ns={film:0,wave:0},nn,Sd=[],ii=60,Pm;function Fm(n){return()=>(n=n*16807%2147483647,(n-1)/2147483646)}function Om(){let n=Cn("#intro"),t=Math.min(devicePixelRatio||1,2),e=Sn,i=Mn;n.width=e*t,n.height=i*t,nn=n.getContext("2d"),nn.scale(t,t),Pm=Fm(77);let[s,r]=ah();ii=Math.max(34,Math.round(Math.min(e,i)/15)),Sd=[];let a=Math.ceil(e/ii/2)+1,l=Math.ceil(i/ii/2)+1,h=Math.hypot(e,i)/2;for(let u=-l;u<=l;u++)for(let f=-a;f<=a;f++)Sd.push({x:s+(f-.5)*ii,y:r+(u-.5)*ii,d:Math.hypot(f,u)*ii/h*.72+Pm()*.17})}var Bm=n=>1-Math.pow(1-n,4),ss=n=>Math.max(0,Math.min(1,n));function Po(){let n=Sn,t=Mn;nn.globalAlpha=1,nn.clearRect(0,0,n,t);let e=As&&ns.wave>0;e&&(nn.fillStyle=yd,nn.fillRect(0,0,n,t),ns.wave<.8&&eh(nn,n,t,ns.film,"#fff",{height:xn}),nn.globalAlpha=1);for(let s of Sd){let r=ns.wave*1.42-s.d;if(r<=0){if(e)continue;nn.globalAlpha=1,nn.fillStyle=yd,nn.fillRect(s.x,s.y,ii+1,ii+1);continue}let a=Bm(ss(r/.1)),l=ss((r-.12)/.14),h=ss((r-.24)/.13);if(e&&a>=1&&nn.clearRect(s.x,s.y,ii+1,ii+1),h>=1)continue;a<1&&!e&&(nn.globalAlpha=1,nn.fillStyle=yd,nn.fillRect(s.x,s.y,ii+1,ii+1)),nn.globalAlpha=1-h,nn.fillStyle=`rgb(255,${Math.round(90+145*l)},${Math.round(26+200*l)})`;let u=(ii+(a<1?0:1))*a*(1-h*.25),f=(ii-u)/2;nn.fillRect(s.x+f,s.y+f,u,u)}let i=1-ss((ns.wave-.2)/.07);if(nn.globalAlpha=1,ns.wave<=0)return eh(nn,n,t,ns.film,"#fff",{height:xn,solo:!As});if(i>0&&!As){let s=xn/80;nn.save(),nn.globalAlpha=i,nn.translate(n/2-50.5*s,t/2-50*s),nn.scale(s,s),gd(nn,"idle",0,"#fff"),nn.restore()}}var Md=Cn("#blocks"),ws=Cn("#scene"),Ma={x:-999,y:-999},Lo,Io=0,ih=0,bd=[],Im=0;function zm(){let n=Math.min(devicePixelRatio||1,2),t=ws.clientWidth>860?58:38;Io=ws.clientWidth,ih=ws.clientHeight,Md.width=Io*n,Md.height=ih*n,Lo=Md.getContext("2d"),Lo.scale(n,n);let e=Fm(41);bd=[];for(let i=0;i*t<ih;i++)for(let s=0;s*t<Io;s++){let r=e(),a=Math.abs(s*t/Io-.5)*2;bd.push({x:s*t,y:i*t,u:t,a:r<.16+a*.3?.05+e()*.2:0,f:e()*6.28})}}function Td(n){Lo.clearRect(0,0,Io,ih);for(let t of bd){let e=Math.max(0,1-Math.hypot(t.x+t.u/2-Ma.x,t.y+t.u/2-Ma.y)/210),i=t.a*(.55+.45*Math.sin(n*.8+t.f))+e*e*.5;i>.01&&(Lo.fillStyle=`rgba(255,226,208,${i})`,Lo.fillRect(t.x,t.y,t.u,t.u))}}ws.addEventListener("pointermove",n=>{let t=ws.getBoundingClientRect();Ma.x=n.clientX-t.left,Ma.y=n.clientY-t.top},{passive:!0});ws.addEventListener("pointerleave",()=>{Ma.x=Ma.y=-999});var rS=(n,t,e)=>ss((n-t)/(e-t)),aS=[...document.querySelectorAll(".chap")].map(n=>({el:n,pin:n.querySelector(".pin"),win:n.querySelector(".win"),f:[...n.querySelectorAll("img")].slice(1),p:0,fade:n.classList.contains("c3")})),oS=[...ws.querySelectorAll(".win")],Sr={hero:0,end:0},lS=[...document.querySelectorAll("[data-d]")];function km(n){if(Wn===n)return;Wn=n;let t=Cn("#gl");t.className=n,n==="end"?Cn("#end").prepend(t):document.body.prepend(t),oh()}function rh(n){let t=innerHeight,e=n||Tr?1:.16,i=ss(1-(ws.getBoundingClientRect().top-80)/(t*.42));if(Sr.hero+=(i-Sr.hero)*e,!Tr)for(let a of oS)a.style.transform=`rotateX(${(9*(1-Sr.hero)).toFixed(2)}deg) scale(${(.95+.05*Sr.hero).toFixed(4)})`;for(let a of aS){let l=a.el.getBoundingClientRect();if(l.bottom<-t||l.top>t*2)continue;let h=ss((72-l.top)/(l.height-a.pin.offsetHeight));a.p+=(h-a.p)*e;let u=a.f.length;if(a.f.forEach((f,g)=>{let m=u>1?.1+g*.4:.3,x=rS(a.p,m,m+(a.fade?.14:.26));a.fade?f.style.opacity=x:f.style.clipPath=`inset(0 0 ${((1-x)*100).toFixed(2)}% 0)`}),!Tr){let f=ss((l.top-72)/t);a.win.style.transform=`translateY(${(f*90).toFixed(1)}px)`}}let s=Cn("#end").getBoundingClientRect(),r=ss((t-s.top)/(Math.min(s.height,t)*.92));if(Sr.end+=(r-Sr.end)*e,Wn==="fly")return!0;Ks&&km(s.top<t*1.4?"end":"hero"),zn.turn=1,zn.open=Wn==="end"?(1-Bm(Sr.end))*1.7:ss(scrollY/t)*1.1;for(let a of lS){let l=a.parentElement.getBoundingClientRect();l.top<t&&l.bottom>0&&!Tr&&(a.style.transform=`translateY(${((l.top+l.height/2-t/2)*a.dataset.d).toFixed(1)}px)`)}return Wn==="end"?s.top<t&&s.bottom>0:scrollY<t}var Ks=!0;try{sS()}catch{Ks=!1,Vi=null,Cn("#gl").remove()}history.scrollRestoration="manual";var Vm=sh.has("still")||Tr||location.hash.length>1;oh();zm();var Do=!1;addEventListener("resize",()=>{oh(),zm(),Td(wr.ticker.time),rh(!0),Ks&&xa(wr.ticker.time),Do||(Om(),Po())});addEventListener("pointermove",n=>{if(n.pointerType==="touch"||Wn==="fly")return;let t=Wn==="end"?Cn("#end").getBoundingClientRect():{left:0,top:-scrollY},[e,i]=ah(),s=n.clientX-t.left-e,r=n.clientY-t.top-i;Ai.tx=s/Sn*1.6,Ai.ty=r/Mn*1.6,wr.to(Ai,{near:Math.hypot(s,r)<xn*.45?1:0,duration:1.1,ease:"elastic.out(1,.6)",overwrite:"auto"})},{passive:!0});function Lm(){Do=!0;let n=Cn("#intro");if(Vm)return n.remove();n.style.display="none",setTimeout(()=>n.remove(),1500)}function Dm(){Ks&&(Object.assign(zn,{x:0,y:0,s:1,turn:1}),km("hero"),rh(!0),xa(wr.ticker.time))}var As=!localStorage.getItem("kz-seen"),Gm=9,No=As?6.7:3.3,ni=No+.1-1.4;function cS(n){let t=wd(),e=Ks&&Ts.getObjectByName("wall").material;n.to(ns,{film:xd-.04,duration:As?2.4:No,ease:"none"},.1).to(ns,As?{film:Gm,duration:No-2.4,ease:"none"}:{duration:.01},2.5).to(ns,{wave:1,duration:1.75,ease:"power1.in"},1.4+ni).to(zn,{turn:1,duration:1.2,ease:"power3.inOut"},1.8+ni).to(zn,{open:.55,duration:.7,ease:"power2.out"},1.95+ni).to(zn,{open:0,duration:.85,ease:"back.inOut(1.5)"},2.6+ni).to(zn,{x:t.x-Sn/2,y:t.y-Mn/2,s:t.h/xn,duration:1.15,ease:"power3.inOut"},3+ni).from("h1 .ln > span",{yPercent:110,duration:1.1,stagger:.12,ease:"power4.out"},2.75+ni).from(".logo, .top nav a, .top .lang, .top .btn",{y:-18,opacity:0,duration:.6,stagger:.05,ease:"power3.out"},3+ni).from(".pitch > *",{y:26,opacity:0,duration:.8,stagger:.09,ease:"power3.out"},3.05+ni).from("#scene",{y:innerHeight*.5,duration:1.3,ease:"power4.out"},2.7+ni),e&&n.to(e,{opacity:0,duration:.5},2.8+ni)}var hS=Cn(innerWidth>860?".wide img":".tall img"),uS=Promise.race([Promise.all([document.fonts.load("700 80px Alexandria","\u0645\u0633\u0627\u0639\u062F\u0643"),document.fonts.load("700 20px Alexandria","Kazmo"),hS.decode().catch(()=>{})]),new Promise(n=>setTimeout(n,1800))]);uS.then(()=>{let n=parseFloat(sh.get("seek"));if(Td(0),rh(!0),Vm)Lm(),Dm(),location.hash.length>1&&Cn(location.hash)?.scrollIntoView();else{Om();let t=wr.timeline({paused:!0,onUpdate:Po});if(cS(t),!isNaN(n)){let l=h=>{t.seek(h,!1),Cn("#intro").style.display=h>3.2+ni?"none":"",h<=3.2+ni&&Po(),Ks&&xa(0)};window.skSeek=l,l(n);return}Po(),t.call(Lm,null,3.2+ni),t.eventCallback("onUpdate",()=>{Do||Po()}),t.eventCallback("onComplete",Dm),Ks&&(zn.turn=1,zn.open=.5,xa(0),zn.turn=zn.open=0,xa(0),Vi.getContext().finish());let e=()=>{wr.ticker.lagSmoothing(120,16),As||t.seek(2.25),localStorage.setItem("kz-seen","1"),t.play(),setTimeout(()=>{Do||t.seek(3.2+ni,!1)},As?14e3:8e3)},i=document.createElement("canvas"),s=i.getContext("2d");i.width=Sn,i.height=Mn,i.style.cssText="position:fixed;inset:0;z-index:999;opacity:.004;pointer-events:none",document.body.append(i);let r=.3;(function l(){if(r>(As?Gm:xd))return i.remove(),e();s.clearRect(0,0,Sn,Mn),eh(s,Sn,Mn,r,"#fff",{height:xn,solo:!0}),r+=.3,requestAnimationFrame(l)})();let a=()=>{t.time()<No+.1&&t.seek(No+.1)};Cn("#intro").onclick=a,addEventListener("keydown",a,{once:!0}),addEventListener("wheel",a,{once:!0,passive:!0})}wr.ticker.add(t=>{if(document.hidden)return;let e=rh();Ks&&e&&xa(t),!Tr&&t-Im>.05&&ws.getBoundingClientRect().bottom>0&&Do&&(Im=t,Td(t))})});})();
/*!
 * GSAP 3.12.5
 * https://gsap.com
 * 
 * @license Copyright 2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
