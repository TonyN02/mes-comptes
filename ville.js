/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Co=1,Ad=2,di=3,ki=0,Yt=1,Vu=2;var Ro=2;var cr=100;var Ll=204,Il=205;var Po=0,Cd=1,Rd=2,Bi=0,Pd=1,Ld=2,Id=3,Ud=4,Pc=5,Nd=6;var Wu=300,ns=301,is=302,Ul=303,Nl=304,Lo=306,Vs=1e3,kn=1001,Dl=1002,nn=1003,mh=1004;var Zo=1005;var rn=1006,Dd=1007;var vr=1008;var pr=1009;var Lc=1012,Xu=1013,zi=1014,Fi=1015,_r=1016,ju=1017,qu=1018,fr=1020;var yn=1023;var mr=1026,rs=1027,Yu=1028,Zu=1029;var Ju=1031,Ku=1033,Jo=33776,Ko=33777,$o=33778,Qo=33779,gh=35840,vh=35841,_h=35842,xh=35843,$u=36196,yh=37492,Mh=37496,bh=37808,Sh=37809,Th=37810,wh=37811,Eh=37812,Ah=37813,Ch=37814,Rh=37815,Ph=37816,Lh=37817,Ih=37818,Uh=37819,Nh=37820,Dh=37821,el=36492,Oh=36494,zh=36495;var Fh=36284,Bh=36285,Gh=36286;var Ka=2300,$a=2301,tl=2302,kh=2400,Hh=2401,Vh=2402;var Qu=3e3,gr=3001;var $n="",Pt="srgb",mi="srgb-linear",Ic="display-p3",Io="display-p3-linear",Qa="linear",pt="srgb",eo="rec709",to="p3";var Or=7680;var Wh=35044;var Xh="300 es",Ol=1035,ss=2e3,no=2001,Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ja=Math.PI/180,zl=180/Math.PI;function fs(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(jt[255&r]+jt[r>>8&255]+jt[r>>16&255]+jt[r>>24&255]+"-"+jt[255&e]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[63&t|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[255&n]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Dt(r,e,t){return Math.max(e,Math.min(t,r))}function Od(r,e){return(r%e+e)%e}function nl(r,e,t){return(1-t)*r+t*e}function jh(r){return(r&r-1)==0&&r!==0}function Fl(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ps(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function un(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var be=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],x=i[0],f=i[3],y=i[6],_=i[1],m=i[4],T=i[7],L=i[2],P=i[5],N=i[8];return s[0]=a*x+o*_+l*L,s[3]=a*f+o*m+l*P,s[6]=a*y+o*T+l*N,s[1]=c*x+h*_+d*L,s[4]=c*f+h*m+d*P,s[7]=c*y+h*T+d*N,s[2]=u*x+p*_+g*L,s[5]=u*f+p*m+g*P,s[8]=u*y+p*T+g*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,g=t*d+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(il.makeScale(e,t)),this}rotate(e){return this.premultiply(il.makeRotation(-e)),this}translate(e,t){return this.premultiply(il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},il=new it;function ed(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function io(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function zd(){let r=io("canvas");return r.style.display="block",r}var qh={};function Fs(r){r in qh||(qh[r]=!0,console.warn(r))}var Yh=new it().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Zh=new it().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_a={[mi]:{transfer:Qa,primaries:eo,toReference:r=>r,fromReference:r=>r},[Pt]:{transfer:pt,primaries:eo,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Io]:{transfer:Qa,primaries:to,toReference:r=>r.applyMatrix3(Zh),fromReference:r=>r.applyMatrix3(Yh)},[Ic]:{transfer:pt,primaries:to,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Zh),fromReference:r=>r.applyMatrix3(Yh).convertLinearToSRGB()}},Fd=new Set([mi,Io]),ot={enabled:!0,_workingColorSpace:mi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Fd.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=_a[e].toReference;return(0,_a[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return _a[r].primaries},getTransfer:function(r){return r===$n?Qa:_a[r].transfer}};function es(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function rl(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var zr,ro=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zr===void 0&&(zr=io("canvas")),zr.width=e.width,zr.height=e.height;let n=zr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*es(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*es(t[n]/255)):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bd=0,so=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=fs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(sl(i[a].image)):s.push(sl(i[a]))}else s=sl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function sl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ro.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gd=0,Mn=class r extends Hi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=fs(),this.name="",this.source=new so(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Fs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===gr?Pt:$n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vs:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Vs:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Fs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Pt?gr:Qu}set encoding(e){Fs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===gr?Pt:$n}};Mn.DEFAULT_IMAGE=null,Mn.DEFAULT_MAPPING=Wu,Mn.DEFAULT_ANISOTROPY=1;var _t=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],x=l[2],f=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(c+1)/2,T=(p+1)/2,L=(y+1)/2,P=(h+u)/4,N=(d+x)/4,H=(g+f)/4;return m>T&&m>L?m<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(m),i=P/n,s=N/n):T>L?T<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(T),n=P/i,s=H/i):L<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(L),n=N/s,i=H/s),this.set(n,i,s,t),this}let _=Math.sqrt((f-g)*(f-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-g)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Fs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===gr?Pt:$n),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new so(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gl=class extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=g,void(e[t+3]=x);if(d!==x||l!==u||c!==p||h!==g){let f=1-o,y=l*u+c*p+h*g+d*x,_=y>=0?1:-1,m=1-y*y;if(m>Number.EPSILON){let L=Math.sqrt(m),P=Math.atan2(L,y*_);f=Math.sin(f*P)/L,o=Math.sin(o*P)/L}let T=o*_;if(l=l*f+u*T,c=c*f+p*T,h=h*f+g*T,d=d*f+x*T,f===1-o){let L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),p=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new U,Jh=new bn,Sn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(s,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),ya.subVectors(this.max,Ls),Fr.subVectors(e.a,Ls),Br.subVectors(e.b,Ls),Gr.subVectors(e.c,Ls),Ii.subVectors(Br,Fr),Ui.subVectors(Gr,Br),rr.subVectors(Fr,Gr);let t=[0,-Ii.z,Ii.y,0,-Ui.z,Ui.y,0,-rr.z,rr.y,Ii.z,0,-Ii.x,Ui.z,0,-Ui.x,rr.z,0,-rr.x,-Ii.y,Ii.x,0,-Ui.y,Ui.x,0,-rr.y,rr.x,0];return!!ol(t,Fr,Br,Gr,ya)&&(t=[1,0,0,0,1,0,0,0,1],!!ol(t,Fr,Br,Gr,ya)&&(Ma.crossVectors(Ii,Ui),t=[Ma.x,Ma.y,Ma.z],ol(t,Fr,Br,Gr,ya)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Fn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},oi=[new U,new U,new U,new U,new U,new U,new U,new U],Fn=new U,xa=new Sn,Fr=new U,Br=new U,Gr=new U,Ii=new U,Ui=new U,rr=new U,Ls=new U,ya=new U,Ma=new U,sr=new U;function ol(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){sr.fromArray(r,s);let o=i.x*Math.abs(sr.x)+i.y*Math.abs(sr.y)+i.z*Math.abs(sr.z),l=e.dot(sr),c=t.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var kd=new Sn,Is=new U,ll=new U,Tn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Is.subVectors(e,this.center);let t=Is.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Is,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Is.copy(e.center).add(ll)),this.expandByPoint(Is.copy(e.center).sub(ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new U,cl=new U,ba=new U,Ni=new U,hl=new U,Sa=new U,ul=new U,xr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){cl.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(cl);let s=.5*e.distanceTo(t),a=-this.direction.dot(ba),o=Ni.dot(this.direction),l=-Ni.dot(ba),c=Ni.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(cl).addScaledVector(ba,u),p}intersectSphere(e,t){li.subVectors(e.center,this.origin);let n=li.dot(this.direction),i=li.dot(li)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,i,s){hl.subVectors(t,e),Sa.subVectors(n,e),ul.crossVectors(hl,Sa);let a,o=this.direction.dot(ul);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ni.subVectors(this.origin,e);let l=a*this.direction.dot(Sa.crossVectors(Ni,Sa));if(l<0)return null;let c=a*this.direction.dot(hl.cross(Ni));if(c<0||l+c>o)return null;let h=-a*Ni.dot(ul);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class r{constructor(e,t,n,i,s,a,o,l,c,h,d,u,p,g,x,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,d,u,p,g,x,f)}set(e,t,n,i,s,a,o,l,c,h,d,u,p,g,x,f){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=i,y[1]=s,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=d,y[14]=u,y[3]=p,y[7]=g,y[11]=x,y[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/kr.setFromMatrixColumn(e,0).length(),s=1/kr.setFromMatrixColumn(e,1).length(),a=1/kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,x=c*d;t[0]=u+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hd,e,Vd)}lookAt(e,t,n){let i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Di.crossVectors(n,_n),Di.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Di.crossVectors(n,_n)),Di.normalize(),Ta.crossVectors(_n,Di),i[0]=Di.x,i[4]=Ta.x,i[8]=_n.x,i[1]=Di.y,i[5]=Ta.y,i[9]=_n.y,i[2]=Di.z,i[6]=Ta.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],x=n[6],f=n[10],y=n[14],_=n[3],m=n[7],T=n[11],L=n[15],P=i[0],N=i[4],H=i[8],F=i[12],X=i[1],he=i[5],O=i[9],ne=i[13],J=i[2],me=i[6],Le=i[10],fe=i[14],$=i[3],ie=i[7],K=i[11],oe=i[15];return s[0]=a*P+o*X+l*J+c*$,s[4]=a*N+o*he+l*me+c*ie,s[8]=a*H+o*O+l*Le+c*K,s[12]=a*F+o*ne+l*fe+c*oe,s[1]=h*P+d*X+u*J+p*$,s[5]=h*N+d*he+u*me+p*ie,s[9]=h*H+d*O+u*Le+p*K,s[13]=h*F+d*ne+u*fe+p*oe,s[2]=g*P+x*X+f*J+y*$,s[6]=g*N+x*he+f*me+y*ie,s[10]=g*H+x*O+f*Le+y*K,s[14]=g*F+x*ne+f*fe+y*oe,s[3]=_*P+m*X+T*J+L*$,s[7]=_*N+m*he+T*me+L*ie,s[11]=_*H+m*O+T*Le+L*K,s[15]=_*F+m*ne+T*fe+L*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*d+t*o*u+i*a*d-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],x=e[13],f=e[14],y=e[15],_=d*f*c-x*u*c+x*l*p-o*f*p-d*l*y+o*u*y,m=g*u*c-h*f*c-g*l*p+a*f*p+h*l*y-a*u*y,T=h*x*c-g*d*c+g*o*p-a*x*p-h*o*y+a*d*y,L=g*d*l-h*x*l-g*o*u+a*x*u+h*o*f-a*d*f,P=t*_+n*m+i*T+s*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return e[0]=_*N,e[1]=(x*u*s-d*f*s-x*i*p+n*f*p+d*i*y-n*u*y)*N,e[2]=(o*f*s-x*l*s+x*i*c-n*f*c-o*i*y+n*l*y)*N,e[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*p-n*l*p)*N,e[4]=m*N,e[5]=(h*f*s-g*u*s+g*i*p-t*f*p-h*i*y+t*u*y)*N,e[6]=(g*l*s-a*f*s-g*i*c+t*f*c+a*i*y-t*l*y)*N,e[7]=(a*u*s-h*l*s+h*i*c-t*u*c-a*i*p+t*l*p)*N,e[8]=T*N,e[9]=(g*d*s-h*x*s-g*n*p+t*x*p+h*n*y-t*d*y)*N,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*y+t*o*y)*N,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*p-t*o*p)*N,e[12]=L*N,e[13]=(h*x*i-g*d*i+g*n*u-t*x*u-h*n*f+t*d*f)*N,e[14]=(g*o*i-a*x*i-g*n*l+t*x*l+a*n*f-t*o*f)*N,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*u+t*o*u)*N,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,g=s*d,x=a*h,f=a*d,y=o*d,_=l*c,m=l*h,T=l*d,L=n.x,P=n.y,N=n.z;return i[0]=(1-(x+y))*L,i[1]=(p+T)*L,i[2]=(g-m)*L,i[3]=0,i[4]=(p-T)*P,i[5]=(1-(u+y))*P,i[6]=(f+_)*P,i[7]=0,i[8]=(g+m)*N,i[9]=(f-_)*N,i[10]=(1-(u+x))*N,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=kr.set(i[0],i[1],i[2]).length(),a=kr.set(i[4],i[5],i[6]).length(),o=kr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Bn.copy(this);let l=1/s,c=1/a,h=1/o;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=c,Bn.elements[5]*=c,Bn.elements[6]*=c,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,t.setFromRotationMatrix(Bn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,g;if(o===ss)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==no)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),g=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-s),u=(t+e)*c,p=(n+i)*h,g,x;if(o===ss)g=(a+s)*d,x=-2*d;else{if(o!==no)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=s*d,x=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},kr=new U,Bn=new qe,Hd=new U(0,0,0),Vd=new U(1,1,1),Di=new U,Ta=new U,_n=new U,Kh=new qe,$h=new bn,as=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Wd=0,Qh=new U,Hr=new bn,ci=new qe,wa=new U,Us=new U,Xd=new U,jd=new bn,eu=new U(1,0,0),tu=new U(0,1,0),nu=new U(0,0,1),qd={type:"added"},Yd={type:"removed"},Zt=class r extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new U,t=new as,n=new bn,i=new U(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new it}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(eu,e)}rotateY(e){return this.rotateOnAxis(tu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eu,e)}translateY(e){return this.translateOnAxis(tu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Us,wa,this.up):ci.lookAt(wa,Us,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),Hr.setFromRotationMatrix(ci),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(qd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Zt.DEFAULT_UP=new U(0,1,0),Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new U,hi=new U,dl=new U,ui=new U,Vr=new U,Wr=new U,iu=new U,pl=new U,fl=new U,ml=new U,Ea=!1,dr=class r{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Gn.subVectors(e,t),i.cross(Gn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Gn.subVectors(i,t),hi.subVectors(n,t),dl.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(hi),l=Gn.dot(dl),c=hi.dot(hi),h=hi.dot(dl),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ui)!==null&&ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getUV(e,t,n,i,s,a,o,l){return Ea===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ea=!0),this.getInterpolation(e,t,n,i,s,a,o,l)}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static isFrontFacing(e,t,n,i){return Gn.subVectors(n,t),hi.subVectors(e,t),Gn.cross(hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),.5*Gn.cross(hi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Ea===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ea=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Vr.subVectors(i,n),Wr.subVectors(s,n),pl.subVectors(e,n);let l=Vr.dot(pl),c=Wr.dot(pl);if(l<=0&&c<=0)return t.copy(n);fl.subVectors(e,i);let h=Vr.dot(fl),d=Wr.dot(fl);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Vr,a);ml.subVectors(e,s);let p=Vr.dot(ml),g=Wr.dot(ml);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Wr,o);let f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return iu.subVectors(s,i),o=(d-h)/(d-h+(p-g)),t.copy(i).addScaledVector(iu,o);let y=1/(f+x+u);return a=x*y,o=u*y,t.copy(n).addScaledVector(Vr,a).addScaledVector(Wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Aa={h:0,s:0,l:0};function gl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Od(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=gl(a,s,e+1/3),this.g=gl(a,s,e),this.b=gl(a,s,e-1/3)}return ot.toWorkingColorSpace(this,i),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=rl(e.r),this.g=rl(e.g),this.b=rl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return ot.fromWorkingColorSpace(qt.copy(this),e),65536*Math.round(Dt(255*qt.r,0,255))+256*Math.round(Dt(255*qt.g,0,255))+Math.round(Dt(255*qt.b,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(qt.copy(this),t);let n=qt.r,i=qt.g,s=qt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Pt){ot.fromWorkingColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,i=qt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Aa);let n=nl(Oi.h,Aa.h,t),i=nl(Oi.s,Aa.s,t),s=nl(Oi.l,Aa.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ne;Ne.NAMES=td;var Zd=0,vi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=1,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Il,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ll&&(n.blendSrc=this.blendSrc),this.blendDst!==Il&&(n.blendDst=this.blendDst),this.blendEquation!==cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pn=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fi=Jd();function Jd(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Kd(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Dt(r,-65504,65504),fi.floatView[0]=r;let e=fi.uint32View[0],t=e>>23&511;return fi.baseTable[t]+((8388607&e)>>fi.shiftTable[t])}function $d(r){let e=r>>10;return fi.uint32View[0]=fi.mantissaTable[fi.offsetTable[e]+(1023&r)]+fi.exponentTable[e],fi.floatView[0]}var nd={toHalfFloat:Kd,fromHalfFloat:$d},Et=new U,Ca=new be,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=un(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ps(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ps(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ps(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ps(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),i=un(i,this.array),s=un(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wh&&(e.usage=this.usage),e}};var oo=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lo=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Qd=0,Cn=new qe,vl=new Zt,Xr=new U,xn=new Sn,Ns=new Sn,Nt=new U,lt=class r extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?lo:oo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new it().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ve(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new U,1/0);if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(xn.min,Ns.min),xn.expandByPoint(Nt),Nt.addVectors(xn.max,Ns.max),xn.expandByPoint(Nt)):(xn.expandByPoint(Ns.min),xn.expandByPoint(Ns.max))}xn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Nt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Nt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(e,c),Nt.add(Xr)),i=Math.max(i,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let X=0;X<o;X++)c[X]=new U,h[X]=new U;let d=new U,u=new U,p=new U,g=new be,x=new be,f=new be,y=new U,_=new U;function m(X,he,O){d.fromArray(i,3*X),u.fromArray(i,3*he),p.fromArray(i,3*O),g.fromArray(a,2*X),x.fromArray(a,2*he),f.fromArray(a,2*O),u.sub(d),p.sub(d),x.sub(g),f.sub(g);let ne=1/(x.x*f.y-f.x*x.y);isFinite(ne)&&(y.copy(u).multiplyScalar(f.y).addScaledVector(p,-x.y).multiplyScalar(ne),_.copy(p).multiplyScalar(x.x).addScaledVector(u,-f.x).multiplyScalar(ne),c[X].add(y),c[he].add(y),c[O].add(y),h[X].add(_),h[he].add(_),h[O].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let X=0,he=T.length;X<he;++X){let O=T[X],ne=O.start;for(let J=ne,me=ne+O.count;J<me;J+=3)m(n[J+0],n[J+1],n[J+2])}let L=new U,P=new U,N=new U,H=new U;function F(X){N.fromArray(s,3*X),H.copy(N);let he=c[X];L.copy(he),L.sub(N.multiplyScalar(N.dot(he))).normalize(),P.crossVectors(H,he);let O=P.dot(h[X])<0?-1:1;l[4*X]=L.x,l[4*X+1]=L.y,l[4*X+2]=L.z,l[4*X+3]=O}for(let X=0,he=T.length;X<he;++X){let O=T[X],ne=O.start;for(let J=ne,me=ne+O.count;J<me;J+=3)F(n[J+0]),F(n[J+1]),F(n[J+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),f=e.getX(u+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let x=0,f=l.length;x<f;x++){p=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let y=0;y<h;y++)u[g++]=c[p++]}return new At(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ru=new qe,ar=new xr,Ra=new Tn,su=new U,jr=new U,qr=new U,Yr=new U,_l=new U,Pa=new U,La=new be,Ia=new be,Ua=new be,au=new U,ou=new U,lu=new U,Na=new U,Da=new U,xt=class extends Zt{constructor(e=new lt,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Pa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(_l.fromBufferAttribute(d,e),a?Pa.addScaledVector(_l,h):Pa.addScaledVector(_l.sub(t),h))}t.add(Pa)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),ar.copy(e.ray).recast(e.near),Ra.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Ra,su)===null||ar.origin.distanceToSquared(su)>(e.far-e.near)**2))return;ru.copy(s).invert(),ar.copy(e.ray).applyMatrix4(ru),n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ar)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let f=u[g],y=a[f.materialIndex];for(let _=Math.max(f.start,p.start),m=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));_<m;_+=3)i=Oa(this,y,e,n,c,h,d,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);g<x;g+=3)i=Oa(this,a,e,n,c,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let f=u[g],y=a[f.materialIndex];for(let _=Math.max(f.start,p.start),m=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));_<m;_+=3)i=Oa(this,y,e,n,c,h,d,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);g<x;g+=3)i=Oa(this,a,e,n,c,h,d,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}};function Oa(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,jr),r.getVertexPosition(l,qr),r.getVertexPosition(c,Yr);let h=(function(d,u,p,g,x,f,y,_){let m;if(m=u.side===Yt?g.intersectTriangle(y,f,x,!0,_):g.intersectTriangle(x,f,y,u.side===ki,_),m===null)return null;Da.copy(_),Da.applyMatrix4(d.matrixWorld);let T=p.ray.origin.distanceTo(Da);return T<p.near||T>p.far?null:{distance:T,point:Da.clone(),object:d}})(r,e,t,n,jr,qr,Yr,Na);if(h){i&&(La.fromBufferAttribute(i,o),Ia.fromBufferAttribute(i,l),Ua.fromBufferAttribute(i,c),h.uv=dr.getInterpolation(Na,jr,qr,Yr,La,Ia,Ua,new be)),s&&(La.fromBufferAttribute(s,o),Ia.fromBufferAttribute(s,l),Ua.fromBufferAttribute(s,c),h.uv1=dr.getInterpolation(Na,jr,qr,Yr,La,Ia,Ua,new be),h.uv2=h.uv1),a&&(au.fromBufferAttribute(a,o),ou.fromBufferAttribute(a,l),lu.fromBufferAttribute(a,c),h.normal=dr.getInterpolation(Na,jr,qr,Yr,au,ou,lu,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};dr.getNormal(jr,qr,Yr,d.normal),h.face=d}return h}var Qn=class r extends lt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function g(x,f,y,_,m,T,L,P,N,H,F){let X=T/N,he=L/H,O=T/2,ne=L/2,J=P/2,me=N+1,Le=H+1,fe=0,$=0,ie=new U;for(let K=0;K<Le;K++){let oe=K*he-ne;for(let we=0;we<me;we++){let E=we*X-O;ie[x]=E*_,ie[f]=oe*m,ie[y]=J,c.push(ie.x,ie.y,ie.z),ie[x]=0,ie[f]=0,ie[y]=P>0?1:-1,h.push(ie.x,ie.y,ie.z),d.push(we/N),d.push(1-K/H),fe+=1}}for(let K=0;K<H;K++)for(let oe=0;oe<N;oe++){let we=u+oe+me*K,E=u+oe+me*(K+1),S=u+(oe+1)+me*(K+1),W=u+(oe+1)+me*K;l.push(we,E,W),l.push(E,S,W),$+=6}o.addGroup(p,$,F),p+=$,u+=fe}g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function tn(r){let e={};for(let t=0;t<r.length;t++){let n=os(r[t]);for(let i in n)e[i]=n[i]}return e}function id(r){return r.getRenderTarget()===null?r.outputColorSpace:ot.workingColorSpace}var ep={clone:os,merge:tn},an=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xs=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ss}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sn=class extends Xs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*zl*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ja*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*zl*Math.atan(Math.tan(.5*Ja*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ja*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zr=-90,kl=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(Zr,1,e,t);i.layers=this.layers,this.add(i);let s=new sn(Zr,1,e,t);s.layers=this.layers,this.add(s);let a=new sn(Zr,1,e,t);a.layers=this.layers,this.add(a);let o=new sn(Zr,1,e,t);o.layers=this.layers,this.add(o);let l=new sn(Zr,1,e,t);l.layers=this.layers,this.add(l);let c=new sn(Zr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ss)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==no)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},co=class extends Mn{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ns,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hl=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Fs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===gr?Pt:$n),this.texture=new co(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qn(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:0});s.uniforms.tEquirect.value=t;let a=new xt(i,s),o=t.minFilter;return t.minFilter===vr&&(t.minFilter=rn),new kl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},xl=new U,tp=new U,np=new it,pi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=xl.subVectors(n,t).cross(tp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||np.getNormalMatrix(e),i=this.coplanarPoint(xl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new Tn,za=new U,Vi=class{constructor(e=new pi,t=new pi,n=new pi,i=new pi,s=new pi,a=new pi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],g=i[9],x=i[10],f=i[11],y=i[12],_=i[13],m=i[14],T=i[15];if(n[0].setComponents(l-s,u-c,f-p,T-y).normalize(),n[1].setComponents(l+s,u+c,f+p,T+y).normalize(),n[2].setComponents(l+a,u+h,f+g,T+_).normalize(),n[3].setComponents(l-a,u-h,f-g,T-_).normalize(),n[4].setComponents(l-o,u-d,f-x,T-m).normalize(),t===ss)n[5].setComponents(l+o,u+d,f+x,T+m).normalize();else{if(t!==no)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,x,m).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){return or.center.set(0,0,0),or.radius=.7071067811865476,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(za.x=i.normal.x>0?e.max.x:e.min.x,za.y=i.normal.y>0?e.max.y:e.min.y,za.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function rd(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function ip(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer(),p;if(r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=r.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,d=l._updateRange,u=l.updateRanges;if(r.bindBuffer(c,o),d.count===-1&&u.length===0&&r.bufferSubData(c,0,h),u.length!==0){for(let p=0,g=u.length;p<g;p++){let x=u[p];t?r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count):r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h.subarray(x.start,x.start+x.count))}l.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var Wi=class r extends lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],x=[],f=[];for(let y=0;y<h;y++){let _=y*u-a;for(let m=0;m<c;m++){let T=m*d-s;g.push(T,-_,0),x.push(0,0,1),f.push(m/o),f.push(1-y/l)}}for(let y=0;y<l;y++)for(let _=0;_<o;_++){let m=_+c*y,T=_+c*(y+1),L=_+1+c*(y+1),P=_+1+c*y;p.push(m,T,P),p.push(T,L,P)}this.setIndex(p),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Xe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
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
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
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
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},Ae={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Kn={basic:{uniforms:tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:tn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:tn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:tn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:tn([Ae.points,Ae.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:tn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:tn([Ae.common,Ae.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:tn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:tn([Ae.sprite,Ae.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:tn([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:tn([Ae.lights,Ae.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Kn.physical={uniforms:tn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Fa={r:0,b:0,g:0};function rp(r,e,t,n,i,s,a){let o=new Ne(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function g(x,f){x.getRGB(Fa,id(r)),n.buffers.color.setClear(Fa.r,Fa.g,Fa.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(x,f=1){o.set(x),h=f,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(x){h=x,g(o,h)},render:function(x,f){let y=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?t:e).get(_)),_===null?g(o,h):_&&_.isColor&&(g(_,1),y=!0);let m=r.xr.getEnvironmentBlendMode();m==="additive"?n.buffers.color.setClear(0,0,0,1,a):m==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Lo)?(c===void 0&&(c=new xt(new Qn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:os(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=ot.getTransfer(_.colorSpace)!==pt,d===_&&u===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=_,u=_.version,p=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new xt(new Wi(2,2),new an({name:"BackgroundMaterial",uniforms:os(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=ot.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),d===_&&u===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=_,u=_.version,p=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}}}function sp(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},l=p(null),c=l,h=!1;function d(L){return n.isWebGL2?r.bindVertexArray(L):s.bindVertexArrayOES(L)}function u(L){return n.isWebGL2?r.deleteVertexArray(L):s.deleteVertexArrayOES(L)}function p(L){let P=[],N=[],H=[];for(let F=0;F<i;F++)P[F]=0,N[F]=0,H[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:H,object:L,attributes:{},index:null}}function g(){let L=c.newAttributes;for(let P=0,N=L.length;P<N;P++)L[P]=0}function x(L){f(L,0)}function f(L,P){let N=c.newAttributes,H=c.enabledAttributes,F=c.attributeDivisors;N[L]=1,H[L]===0&&(r.enableVertexAttribArray(L),H[L]=1),F[L]!==P&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,P),F[L]=P)}function y(){let L=c.newAttributes,P=c.enabledAttributes;for(let N=0,H=P.length;N<H;N++)P[N]!==L[N]&&(r.disableVertexAttribArray(N),P[N]=0)}function _(L,P,N,H,F,X,he){he===!0?r.vertexAttribIPointer(L,P,N,F,X):r.vertexAttribPointer(L,P,N,H,F,X)}function m(){T(),h=!0,c!==l&&(c=l,d(c.object))}function T(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(L,P,N,H,F){let X=!1;if(a){let he=(function(O,ne,J){let me=J.wireframe===!0,Le=o[O.id];Le===void 0&&(Le={},o[O.id]=Le);let fe=Le[ne.id];fe===void 0&&(fe={},Le[ne.id]=fe);let $=fe[me];return $===void 0&&($=p(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),fe[me]=$),$})(H,N,P);c!==he&&(c=he,d(c.object)),X=(function(O,ne,J,me){let Le=c.attributes,fe=ne.attributes,$=0,ie=J.getAttributes();for(let K in ie)if(ie[K].location>=0){let oe=Le[K],we=fe[K];if(we===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(we=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(we=O.instanceColor)),oe===void 0||oe.attribute!==we||we&&oe.data!==we.data)return!0;$++}return c.attributesNum!==$||c.index!==me})(L,H,N,F),X&&(function(O,ne,J,me){let Le={},fe=ne.attributes,$=0,ie=J.getAttributes();for(let K in ie)if(ie[K].location>=0){let oe=fe[K];oe===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor));let we={};we.attribute=oe,oe&&oe.data&&(we.data=oe.data),Le[K]=we,$++}c.attributes=Le,c.attributesNum=$,c.index=me})(L,H,N,F)}else{let he=P.wireframe===!0;c.geometry===H.id&&c.program===N.id&&c.wireframe===he||(c.geometry=H.id,c.program=N.id,c.wireframe=he,X=!0)}F!==null&&t.update(F,r.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,(function(he,O,ne,J){if(n.isWebGL2===!1&&(he.isInstancedMesh||J.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();let me=J.attributes,Le=ne.getAttributes(),fe=O.defaultAttributeValues;for(let $ in Le){let ie=Le[$];if(ie.location>=0){let K=me[$];if(K===void 0&&($==="instanceMatrix"&&he.instanceMatrix&&(K=he.instanceMatrix),$==="instanceColor"&&he.instanceColor&&(K=he.instanceColor)),K!==void 0){let oe=K.normalized,we=K.itemSize,E=t.get(K);if(E===void 0)continue;let S=E.buffer,W=E.type,le=E.bytesPerElement,z=n.isWebGL2===!0&&(W===r.INT||W===r.UNSIGNED_INT||K.gpuType===Xu);if(K.isInterleavedBufferAttribute){let te=K.data,B=te.stride,k=K.offset;if(te.isInstancedInterleavedBuffer){for(let Z=0;Z<ie.locationSize;Z++)f(ie.location+Z,te.meshPerAttribute);he.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Z=0;Z<ie.locationSize;Z++)x(ie.location+Z);r.bindBuffer(r.ARRAY_BUFFER,S);for(let Z=0;Z<ie.locationSize;Z++)_(ie.location+Z,we/ie.locationSize,W,oe,B*le,(k+we/ie.locationSize*Z)*le,z)}else{if(K.isInstancedBufferAttribute){for(let te=0;te<ie.locationSize;te++)f(ie.location+te,K.meshPerAttribute);he.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let te=0;te<ie.locationSize;te++)x(ie.location+te);r.bindBuffer(r.ARRAY_BUFFER,S);for(let te=0;te<ie.locationSize;te++)_(ie.location+te,we/ie.locationSize,W,oe,we*le,we/ie.locationSize*te*le,z)}}else if(fe!==void 0){let oe=fe[$];if(oe!==void 0)switch(oe.length){case 2:r.vertexAttrib2fv(ie.location,oe);break;case 3:r.vertexAttrib3fv(ie.location,oe);break;case 4:r.vertexAttrib4fv(ie.location,oe);break;default:r.vertexAttrib1fv(ie.location,oe)}}}}y()})(L,P,N,H),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))},reset:m,resetDefaultState:T,dispose:function(){m();for(let L in o){let P=o[L];for(let N in P){let H=P[N];for(let F in H)u(H[F].object),delete H[F];delete P[N]}delete o[L]}},releaseStatesOfGeometry:function(L){if(o[L.id]===void 0)return;let P=o[L.id];for(let N in P){let H=P[N];for(let F in H)u(H[F].object),delete H[F];delete P[N]}delete o[L.id]},releaseStatesOfProgram:function(L){for(let P in o){let N=o[P];if(N[L.id]===void 0)continue;let H=N[L.id];for(let F in H)u(H[F].object),delete H[F];delete N[L.id]}},initAttributes:g,enableAttribute:x,disableUnusedAttributes:y}}function ap(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(i)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let d=0;d<l;d++)h+=o[d];t.update(h,s,1)}}}function op(r,e,t){let n;function i(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),f=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,m=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:m,floatVertexTextures:_&&m,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function lp(r){let e=this,t=null,n=0,i=!1,s=!1,a=new pi,o=new it,l={value:null,needsUpdate:!1};function c(h,d,u,p){let g=h!==null?h.length:0,x=null;if(g!==0){if(x=l.value,p!==!0||x===null){let f=u+4*g,y=d.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<f)&&(x=new Float32Array(f));for(let _=0,m=u;_!==g;++_,m+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(x,m),x[m+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||i;return i=d,n=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,g=h.clipIntersection,x=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!x)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let y=s?0:n,_=4*y,m=f.clippingState||null;l.value=m,m=c(p,d,_,u);for(let T=0;T!==_;++T)m[T]=t[T];f.clippingState=m,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}}}function cp(r){let e=new WeakMap;function t(i,s){return s===Ul?i.mapping=ns:s===Nl&&(i.mapping=is),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Ul||s===Nl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Hl(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var ho=class extends Xs{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cu=[.125,.215,.35,.446,.526,.582],Ds=20,yl=new ho,hu=new Ne,Ml=null,bl=0,Sl=0,lr=(1+Math.sqrt(5))/2,Jr=1/lr,uu=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,lr,Jr),new U(0,lr,-Jr),new U(Jr,0,lr),new U(-Jr,0,lr),new U(lr,Jr,0),new U(-lr,Jr,0)],uo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ml,bl,Sl),e.scissorTest=!1,Ba(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ml=this._renderer.getRenderTarget(),bl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:_r,format:yn,colorSpace:mi,depthBuffer:!1},i=du(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=du(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+cu.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let g=1/p;u>a-4?g=cu[u-a+4-1]:u===0&&(g=0),c.push(g);let x=1/(p-2),f=-x,y=1+x,_=[f,f,y,f,y,y,f,f,y,y,f,y],m=6,T=6,L=3,P=2,N=1,H=new Float32Array(L*T*m),F=new Float32Array(P*T*m),X=new Float32Array(N*T*m);for(let O=0;O<m;O++){let ne=O%3*2/3-1,J=O>2?0:-1,me=[ne,J,0,ne+2/3,J,0,ne+2/3,J+1,0,ne,J,0,ne+2/3,J+1,0,ne,J+1,0];H.set(me,L*T*O),F.set(_,P*T*O);let Le=[O,O,O,O,O,O];X.set(Le,N*T*O)}let he=new lt;he.setAttribute("position",new At(H,L)),he.setAttribute("uv",new At(F,P)),he.setAttribute("faceIndex",new At(X,N)),o.push(he),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ds),h=new U(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,i){let s=new sn(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(hu),l.toneMapping=Bi,l.autoClear=!1;let d=new Pn({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),u=new xt(new Qn,d),p=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,p=!0):(d.color.copy(hu),p=!0);for(let x=0;x<6;x++){let f=x%3;f===0?(s.up.set(0,a[x],0),s.lookAt(o[x],0,0)):f===1?(s.up.set(0,0,a[x]),s.lookAt(0,o[x],0)):(s.up.set(0,a[x],0),s.lookAt(0,0,o[x]));let y=this._cubeSize;Ba(i,f*y,x>2?y:0,y,y),l.setRenderTarget(i),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ns||e.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pu());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new xt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ba(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=uu[(i-1)%uu.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new xt(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,g=s/p,x=isFinite(s)?1+Math.floor(3*g):Ds;x>Ds&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let f=[],y=0;for(let T=0;T<Ds;++T){let L=T/g,P=Math.exp(-L*L/2);f.push(P),T===0?y+=P:T<x&&(y+=2*P)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let m=this._sizeLods[i];Ba(t,3*m*(i>_-4?i-_+4:0),4*(this._cubeSize-m),3*m,2*m),l.setRenderTarget(t),l.render(h,yl)}};function du(r,e,t){let n=new gi(r,e,t);return n.texture.mapping=Lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ba(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function pu(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function fu(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function hp(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Ul||s===Nl,o=s===ns||s===is;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let l=e.get(i);return t===null&&(t=new uo(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),e.set(i,l),l.texture}if(e.has(i))return e.get(i).texture;{let l=i.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,d=6;for(let u=0;u<d;u++)c[u]!==void 0&&h++;return h===d})(l)){t===null&&(t=new uo(r));let c=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,c),i.addEventListener("dispose",n),c.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function up(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function dp(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,g=u.length;p<g;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let x=h.array;u=h.version;for(let f=0,y=x.length;f<y;f+=3){let _=x[f+0],m=x[f+1],T=x[f+2];c.push(_,m,m,T,T,_)}}else{if(d===void 0)return;{let x=d.array;u=d.version;for(let f=0,y=x.length/3-1;f<y;f+=3){let _=f+0,m=f+1,T=f+2;c.push(_,m,m,T,T,_)}}}let p=new(ed(c)?lo:oo)(c,1);p.version=u;let g=s.get(l);g&&e.remove(g),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,g=u.length;p<g;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function pp(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let d,u;if(i)d=r,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<h;u++)this.render(l[u]/o,c[u]);else{d.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,s,1)}}}function fp(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function mp(r,e){return r[0]-e[0]}function gp(r,e){return Math.abs(e[1])-Math.abs(r[1])}function vp(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new _t,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=u!==void 0?u.length:0,g=s.get(c);if(g===void 0||g.count!==p){let ne=function(){he.dispose(),s.delete(c),c.removeEventListener("dispose",ne)};g!==void 0&&g.texture.dispose();let y=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,m=c.morphAttributes.color!==void 0,T=c.morphAttributes.position||[],L=c.morphAttributes.normal||[],P=c.morphAttributes.color||[],N=0;y===!0&&(N=1),_===!0&&(N=2),m===!0&&(N=3);let H=c.attributes.position.count*N,F=1;H>e.maxTextureSize&&(F=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);let X=new Float32Array(H*F*4*p),he=new ao(X,H,F,p);he.type=Fi,he.needsUpdate=!0;let O=4*N;for(let J=0;J<p;J++){let me=T[J],Le=L[J],fe=P[J],$=H*F*4*J;for(let ie=0;ie<me.count;ie++){let K=ie*O;y===!0&&(a.fromBufferAttribute(me,ie),X[$+K+0]=a.x,X[$+K+1]=a.y,X[$+K+2]=a.z,X[$+K+3]=0),_===!0&&(a.fromBufferAttribute(Le,ie),X[$+K+4]=a.x,X[$+K+5]=a.y,X[$+K+6]=a.z,X[$+K+7]=0),m===!0&&(a.fromBufferAttribute(fe,ie),X[$+K+8]=a.x,X[$+K+9]=a.y,X[$+K+10]=a.z,X[$+K+11]=fe.itemSize===4?a.w:1)}}g={count:p,texture:he,size:new be(H,F)},s.set(c,g),c.addEventListener("dispose",ne)}let x=0;for(let y=0;y<d.length;y++)x+=d[y];let f=c.morphTargetsRelative?1:1-x;h.getUniforms().setValue(r,"morphTargetBaseInfluence",f),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",g.size)}else{let u=d===void 0?0:d.length,p=n[c.id];if(p===void 0||p.length!==u){p=[];for(let _=0;_<u;_++)p[_]=[_,0];n[c.id]=p}for(let _=0;_<u;_++){let m=p[_];m[0]=_,m[1]=d[_]}p.sort(gp);for(let _=0;_<8;_++)_<u&&p[_][1]?(o[_][0]=p[_][0],o[_][1]=p[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(mp);let g=c.morphAttributes.position,x=c.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let m=o[_],T=m[0],L=m[1];T!==Number.MAX_SAFE_INTEGER&&L?(g&&c.getAttribute("morphTarget"+_)!==g[T]&&c.setAttribute("morphTarget"+_,g[T]),x&&c.getAttribute("morphNormal"+_)!==x[T]&&c.setAttribute("morphNormal"+_,x[T]),i[_]=L,f+=L):(g&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),x&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),i[_]=0)}let y=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(r,"morphTargetBaseInfluence",y),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function _p(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var po=class extends Mn{constructor(e,t,n,i,s,a,o,l,c,h){if((h=h!==void 0?h:mr)!==mr&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===mr&&(n=zi),n===void 0&&h===rs&&(n=fr),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sd=new Mn,ad=new po(1,1);ad.compareFunction=515;var od=new ao,ld=new Gl,cd=new co,mu=[],gu=[],vu=new Float32Array(16),_u=new Float32Array(9),xu=new Float32Array(4);function ms(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=mu[i];if(s===void 0&&(s=new Float32Array(i),mu[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Lt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function It(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Uo(r,e){let t=gu[e];t===void 0&&(t=new Int32Array(e),gu[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function xp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function yp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2fv(this.addr,e),It(t,e)}}function Mp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;r.uniform3fv(this.addr,e),It(t,e)}}function bp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4fv(this.addr,e),It(t,e)}}function Sp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;xu.set(n),r.uniformMatrix2fv(this.addr,!1,xu),It(t,n)}}function Tp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;_u.set(n),r.uniformMatrix3fv(this.addr,!1,_u),It(t,n)}}function wp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;vu.set(n),r.uniformMatrix4fv(this.addr,!1,vu),It(t,n)}}function Ep(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Ap(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2iv(this.addr,e),It(t,e)}}function Cp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3iv(this.addr,e),It(t,e)}}function Rp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4iv(this.addr,e),It(t,e)}}function Pp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Lp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2uiv(this.addr,e),It(t,e)}}function Ip(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3uiv(this.addr,e),It(t,e)}}function Up(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4uiv(this.addr,e),It(t,e)}}function Np(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?ad:sd;t.setTexture2D(e||s,i)}function Dp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ld,i)}function Op(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||cd,i)}function zp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||od,i)}function Fp(r,e){r.uniform1fv(this.addr,e)}function Bp(r,e){let t=ms(e,this.size,2);r.uniform2fv(this.addr,t)}function Gp(r,e){let t=ms(e,this.size,3);r.uniform3fv(this.addr,t)}function kp(r,e){let t=ms(e,this.size,4);r.uniform4fv(this.addr,t)}function Hp(r,e){let t=ms(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Vp(r,e){let t=ms(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Wp(r,e){let t=ms(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Xp(r,e){r.uniform1iv(this.addr,e)}function jp(r,e){r.uniform2iv(this.addr,e)}function qp(r,e){r.uniform3iv(this.addr,e)}function Yp(r,e){r.uniform4iv(this.addr,e)}function Zp(r,e){r.uniform1uiv(this.addr,e)}function Jp(r,e){r.uniform2uiv(this.addr,e)}function Kp(r,e){r.uniform3uiv(this.addr,e)}function $p(r,e){r.uniform4uiv(this.addr,e)}function Qp(r,e,t){let n=this.cache,i=e.length,s=Uo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||sd,s[a])}function ef(r,e,t){let n=this.cache,i=e.length,s=Uo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ld,s[a])}function tf(r,e,t){let n=this.cache,i=e.length,s=Uo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||cd,s[a])}function nf(r,e,t){let n=this.cache,i=e.length,s=Uo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||od,s[a])}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return xp;case 35664:return yp;case 35665:return Mp;case 35666:return bp;case 35674:return Sp;case 35675:return Tp;case 35676:return wp;case 5124:case 35670:return Ep;case 35667:case 35671:return Ap;case 35668:case 35672:return Cp;case 35669:case 35673:return Rp;case 5125:return Pp;case 36294:return Lp;case 36295:return Ip;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return zp}})(t.type)}},Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Fp;case 35664:return Bp;case 35665:return Gp;case 35666:return kp;case 35674:return Hp;case 35675:return Vp;case 35676:return Wp;case 5124:case 35670:return Xp;case 35667:case 35671:return jp;case 35668:case 35672:return qp;case 35669:case 35673:return Yp;case 5125:return Zp;case 36294:return Jp;case 36295:return Kp;case 36296:return $p;case 35678:case 36198:case 36298:case 36306:case 35682:return Qp;case 35679:case 36299:case 36307:return ef;case 35680:case 36300:case 36308:case 36293:return tf;case 36289:case 36303:case 36311:case 36292:return nf}})(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function yu(r,e){r.seq.push(e),r.map[e.id]=e}function rf(r,e,t){let n=r.name,i=n.length;for(Tl.lastIndex=0;;){let s=Tl.exec(n),a=Tl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){yu(t,c===void 0?new Vl(o,r,e):new Wl(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Xl(o),yu(t,h)),t=h}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);rf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Mu(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var sf=37297,af=0;function bu(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let g=p+1;h.push(`${g===l?">":" "} ${g}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function of(r,e){let t=(function(n){let i=ot.getPrimaries(ot.workingColorSpace),s=ot.getPrimaries(n),a;switch(i===s?a="":i===to&&s===eo?a="LinearDisplayP3ToLinearSRGB":i===eo&&s===to&&(a="LinearSRGBToLinearDisplayP3"),n){case mi:case Io:return[a,"LinearTransferOETF"];case Pt:case Ic:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function lf(r,e){let t;switch(e){case Pd:t="Linear";break;case Ld:t="Reinhard";break;case Id:t="OptimizedCineon";break;case Ud:t="ACESFilmic";break;case Nd:t="AgX";break;case Pc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Kr(r){return r!==""}function Su(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tu(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cf=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(r){return r.replace(cf,uf)}var hf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function uf(r,e){let t=Xe[e];if(t===void 0){let n=hf.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return jl(t)}var df=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(r){return r.replace(df,pf)}function pf(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Eu(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ff(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(O){let ne="SHADOWMAP_TYPE_BASIC";return O.shadowMapType===Co?ne="SHADOWMAP_TYPE_PCF":O.shadowMapType===Ad?ne="SHADOWMAP_TYPE_PCF_SOFT":O.shadowMapType===di&&(ne="SHADOWMAP_TYPE_VSM"),ne})(t),c=(function(O){let ne="ENVMAP_TYPE_CUBE";if(O.envMap)switch(O.envMapMode){case ns:case is:ne="ENVMAP_TYPE_CUBE";break;case Lo:ne="ENVMAP_TYPE_CUBE_UV"}return ne})(t),h=(function(O){let ne="ENVMAP_MODE_REFLECTION";return O.envMap&&O.envMapMode===is&&(ne="ENVMAP_MODE_REFRACTION"),ne})(t),d=(function(O){let ne="ENVMAP_BLENDING_NONE";if(O.envMap)switch(O.combine){case Po:ne="ENVMAP_BLENDING_MULTIPLY";break;case Cd:ne="ENVMAP_BLENDING_MIX";break;case Rd:ne="ENVMAP_BLENDING_ADD"}return ne})(t),u=(function(O){let ne=O.envMapCubeUVHeight;if(ne===null)return null;let J=Math.log2(ne)-2,me=1/ne;return{texelWidth:1/(3*Math.max(Math.pow(2,J),112)),texelHeight:me,maxMip:J}})(t),p=t.isWebGL2?"":(function(O){return[O.extensionDerivatives||O.envMapCubeUVHeight||O.bumpMap||O.normalMapTangentSpace||O.clearcoatNormalMap||O.flatShading||O.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(O.extensionFragDepth||O.logarithmicDepthBuffer)&&O.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",O.extensionDrawBuffers&&O.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(O.extensionShaderTextureLOD||O.envMap||O.transmission)&&O.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Kr).join(`
`)})(t),g=(function(O){return[O.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Kr).join(`
`)})(t),x=(function(O){let ne=[];for(let J in O){let me=O[J];me!==!1&&ne.push("#define "+J+" "+me)}return ne.join(`
`)})(s),f=i.createProgram(),y,_,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Kr).join(`
`),y.length>0&&(y+=`
`),_=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Kr).join(`
`),_.length>0&&(_+=`
`)):(y=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),_=[p,Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Bi?lf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,of("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),a=jl(a),a=Su(a,t),a=Tu(a,t),o=jl(o),o=Su(o,t),o=Tu(o,t),a=wu(a),o=wu(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let T=m+y+a,L=m+_+o,P=Mu(i,i.VERTEX_SHADER,T),N=Mu(i,i.FRAGMENT_SHADER,L);function H(O){if(r.debug.checkShaderErrors){let ne=i.getProgramInfoLog(f).trim(),J=i.getShaderInfoLog(P).trim(),me=i.getShaderInfoLog(N).trim(),Le=!0,fe=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(Le=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,f,P,N);else{let $=bu(i,P,"vertex"),ie=bu(i,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Program Info Log: `+ne+`
`+$+`
`+ie)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):J!==""&&me!==""||(fe=!1);fe&&(O.diagnostics={runnable:Le,programLog:ne,vertexShader:{log:J,prefix:y},fragmentShader:{log:me,prefix:_}})}i.deleteShader(P),i.deleteShader(N),F=new ts(i,f),X=(function(ne,J){let me={},Le=ne.getProgramParameter(J,ne.ACTIVE_ATTRIBUTES);for(let fe=0;fe<Le;fe++){let $=ne.getActiveAttrib(J,fe),ie=$.name,K=1;$.type===ne.FLOAT_MAT2&&(K=2),$.type===ne.FLOAT_MAT3&&(K=3),$.type===ne.FLOAT_MAT4&&(K=4),me[ie]={type:$.type,location:ne.getAttribLocation(J,ie),locationSize:K}}return me})(i,f)}let F,X;i.attachShader(f,P),i.attachShader(f,N),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),this.getUniforms=function(){return F===void 0&&H(this),F},this.getAttributes=function(){return X===void 0&&H(this),X};let he=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return he===!1&&(he=i.getProgramParameter(f,sf)),he},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=af++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=P,this.fragmentShader=N,this}var mf=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yl(e),t.set(e,n)),n}},Yl=class{constructor(e){this.id=mf++,this.code=e,this.usedTimes=0}};function gf(r,e,t,n,i,s,a){let o=new Ws,l=new ql,c=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,y,_,m,T){let L=m.fog,P=T.geometry,N=f.isMeshStandardMaterial?m.environment:null,H=(f.isMeshStandardMaterial?t:e).get(f.envMap||N),F=H&&H.mapping===Lo?H.image.height:null,X=g[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let he=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,O=he!==void 0?he.length:0,ne,J,me,Le,fe=0;if(P.morphAttributes.position!==void 0&&(fe=1),P.morphAttributes.normal!==void 0&&(fe=2),P.morphAttributes.color!==void 0&&(fe=3),X){let Ue=Kn[X];ne=Ue.vertexShader,J=Ue.fragmentShader}else ne=f.vertexShader,J=f.fragmentShader,l.update(f),me=l.getVertexShaderID(f),Le=l.getFragmentShaderID(f);let $=r.getRenderTarget(),ie=T.isInstancedMesh===!0,K=T.isBatchedMesh===!0,oe=!!f.map,we=!!f.matcap,E=!!H,S=!!f.aoMap,W=!!f.lightMap,le=!!f.bumpMap,z=!!f.normalMap,te=!!f.displacementMap,B=!!f.emissiveMap,k=!!f.metalnessMap,Z=!!f.roughnessMap,pe=f.anisotropy>0,V=f.clearcoat>0,w=f.iridescence>0,ge=f.sheen>0,j=f.transmission>0,Y=pe&&!!f.anisotropyMap,xe=V&&!!f.clearcoatMap,Ce=V&&!!f.clearcoatNormalMap,Re=V&&!!f.clearcoatRoughnessMap,ze=w&&!!f.iridescenceMap,He=w&&!!f.iridescenceThicknessMap,De=ge&&!!f.sheenColorMap,Ie=ge&&!!f.sheenRoughnessMap,Ye=!!f.specularMap,ft=!!f.specularColorMap,ke=!!f.specularIntensityMap,Qe=j&&!!f.transmissionMap,Ke=j&&!!f.thicknessMap,xi=!!f.gradientMap,Vn=!!f.alphaMap,qi=f.alphaTest>0,Ut=!!f.alphaHash,yt=!!f.extensions,ni=!!P.attributes.uv1,re=!!P.attributes.uv2,wr=!!P.attributes.uv3,Wn=Bi;return f.toneMapped&&($!==null&&$.isXRRenderTarget!==!0||(Wn=r.toneMapping)),{isWebGL2:h,shaderID:X,shaderType:f.type,shaderName:f.name,vertexShader:ne,fragmentShader:J,defines:f.defines,customVertexShaderID:me,customFragmentShaderID:Le,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:K,instancing:ie,instancingColor:ie&&T.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:$===null?r.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:mi,map:oe,matcap:we,envMap:E,envMapMode:E&&H.mapping,envMapCubeUVHeight:F,aoMap:S,lightMap:W,bumpMap:le,normalMap:z,displacementMap:u&&te,emissiveMap:B,normalMapObjectSpace:z&&f.normalMapType===1,normalMapTangentSpace:z&&f.normalMapType===0,metalnessMap:k,roughnessMap:Z,anisotropy:pe,anisotropyMap:Y,clearcoat:V,clearcoatMap:xe,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Re,iridescence:w,iridescenceMap:ze,iridescenceThicknessMap:He,sheen:ge,sheenColorMap:De,sheenRoughnessMap:Ie,specularMap:Ye,specularColorMap:ft,specularIntensityMap:ke,transmission:j,transmissionMap:Qe,thicknessMap:Ke,gradientMap:xi,opaque:f.transparent===!1&&f.blending===1,alphaMap:Vn,alphaTest:qi,alphaHash:Ut,combine:f.combine,mapUv:oe&&x(f.map.channel),aoMapUv:S&&x(f.aoMap.channel),lightMapUv:W&&x(f.lightMap.channel),bumpMapUv:le&&x(f.bumpMap.channel),normalMapUv:z&&x(f.normalMap.channel),displacementMapUv:te&&x(f.displacementMap.channel),emissiveMapUv:B&&x(f.emissiveMap.channel),metalnessMapUv:k&&x(f.metalnessMap.channel),roughnessMapUv:Z&&x(f.roughnessMap.channel),anisotropyMapUv:Y&&x(f.anisotropyMap.channel),clearcoatMapUv:xe&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:He&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:De&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(f.sheenRoughnessMap.channel),specularMapUv:Ye&&x(f.specularMap.channel),specularColorMapUv:ft&&x(f.specularColorMap.channel),specularIntensityMapUv:ke&&x(f.specularIntensityMap.channel),transmissionMapUv:Qe&&x(f.transmissionMap.channel),thicknessMapUv:Ke&&x(f.thicknessMap.channel),alphaMapUv:Vn&&x(f.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(z||pe),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:ni,vertexUv2s:re,vertexUv3s:wr,pointsUvs:T.isPoints===!0&&!!P.attributes.uv&&(oe||Vn),fog:!!L,useFog:f.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:T.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:fe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:Wn,useLegacyLights:r._useLegacyLights,decodeVideoTexture:oe&&f.map.isVideoTexture===!0&&ot.getTransfer(f.map.colorSpace)===pt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===Yt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:yt&&f.extensions.derivatives===!0,extensionFragDepth:yt&&f.extensions.fragDepth===!0,extensionDrawBuffers:yt&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:yt&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:yt&&f.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let _ in f.defines)y.push(_),y.push(f.defines[_]);return f.isRawShaderMaterial===!1&&((function(_,m){_.push(m.precision),_.push(m.outputColorSpace),_.push(m.envMapMode),_.push(m.envMapCubeUVHeight),_.push(m.mapUv),_.push(m.alphaMapUv),_.push(m.lightMapUv),_.push(m.aoMapUv),_.push(m.bumpMapUv),_.push(m.normalMapUv),_.push(m.displacementMapUv),_.push(m.emissiveMapUv),_.push(m.metalnessMapUv),_.push(m.roughnessMapUv),_.push(m.anisotropyMapUv),_.push(m.clearcoatMapUv),_.push(m.clearcoatNormalMapUv),_.push(m.clearcoatRoughnessMapUv),_.push(m.iridescenceMapUv),_.push(m.iridescenceThicknessMapUv),_.push(m.sheenColorMapUv),_.push(m.sheenRoughnessMapUv),_.push(m.specularMapUv),_.push(m.specularColorMapUv),_.push(m.specularIntensityMapUv),_.push(m.transmissionMapUv),_.push(m.thicknessMapUv),_.push(m.combine),_.push(m.fogExp2),_.push(m.sizeAttenuation),_.push(m.morphTargetsCount),_.push(m.morphAttributeCount),_.push(m.numDirLights),_.push(m.numPointLights),_.push(m.numSpotLights),_.push(m.numSpotLightMaps),_.push(m.numHemiLights),_.push(m.numRectAreaLights),_.push(m.numDirLightShadows),_.push(m.numPointLightShadows),_.push(m.numSpotLightShadows),_.push(m.numSpotLightShadowsWithMaps),_.push(m.numLightProbes),_.push(m.shadowMapType),_.push(m.toneMapping),_.push(m.numClippingPlanes),_.push(m.numClipIntersection),_.push(m.depthPacking)})(y,f),(function(_,m){o.disableAll(),m.isWebGL2&&o.enable(0),m.supportsVertexTextures&&o.enable(1),m.instancing&&o.enable(2),m.instancingColor&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),_.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.skinning&&o.enable(4),m.morphTargets&&o.enable(5),m.morphNormals&&o.enable(6),m.morphColors&&o.enable(7),m.premultipliedAlpha&&o.enable(8),m.shadowMapEnabled&&o.enable(9),m.useLegacyLights&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),_.push(o.mask)})(y,f),y.push(r.outputColorSpace)),y.push(f.customProgramCacheKey),y.join()},getUniforms:function(f){let y=g[f.type],_;if(y){let m=Kn[y];_=ep.clone(m.uniforms)}else _=f.uniforms;return _},acquireProgram:function(f,y){let _;for(let m=0,T=c.length;m<T;m++){let L=c[m];if(L.cacheKey===y){_=L,++_.usedTimes;break}}return _===void 0&&(_=new ff(r,y,f,s),c.push(_)),_},releaseProgram:function(f){if(--f.usedTimes==0){let y=c.indexOf(f);c[y]=c[c.length-1],c.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function vf(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function _f(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Au(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Cu(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.push(u):l.transparent===!0?i.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.unshift(u):l.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||_f),n.length>1&&n.sort(o||Au),i.length>1&&i.sort(o||Au)}}}function xf(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Cu,r.set(e,[i])):t>=n.length?(i=new Cu,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function yf(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ne};break;case"SpotLight":t={position:new U,direction:new U,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new U,halfWidth:new U,halfHeight:new U}}return r[e.id]=t,t}}}var Mf=0;function bf(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Sf(r,e){let t=new yf,n=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,a=new qe,o=new qe;return{setup:function(l,c){let h=0,d=0,u=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let p=0,g=0,x=0,f=0,y=0,_=0,m=0,T=0,L=0,P=0,N=0;l.sort(bf);let H=c===!0?Math.PI:1;for(let X=0,he=l.length;X<he;X++){let O=l[X],ne=O.color,J=O.intensity,me=O.distance,Le=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=ne.r*J*H,d+=ne.g*J*H,u+=ne.b*J*H;else if(O.isLightProbe){for(let fe=0;fe<9;fe++)i.probe[fe].addScaledVector(O.sh.coefficients[fe],J);N++}else if(O.isDirectionalLight){let fe=t.get(O);if(fe.color.copy(O.color).multiplyScalar(O.intensity*H),O.castShadow){let $=O.shadow,ie=n.get(O);ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=Le,i.directionalShadowMatrix[p]=O.shadow.matrix,_++}i.directional[p]=fe,p++}else if(O.isSpotLight){let fe=t.get(O);fe.position.setFromMatrixPosition(O.matrixWorld),fe.color.copy(ne).multiplyScalar(J*H),fe.distance=me,fe.coneCos=Math.cos(O.angle),fe.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),fe.decay=O.decay,i.spot[x]=fe;let $=O.shadow;if(O.map&&(i.spotLightMap[L]=O.map,L++,$.updateMatrices(O),O.castShadow&&P++),i.spotLightMatrix[x]=$.matrix,O.castShadow){let ie=n.get(O);ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,i.spotShadow[x]=ie,i.spotShadowMap[x]=Le,T++}x++}else if(O.isRectAreaLight){let fe=t.get(O);fe.color.copy(ne).multiplyScalar(J),fe.halfWidth.set(.5*O.width,0,0),fe.halfHeight.set(0,.5*O.height,0),i.rectArea[f]=fe,f++}else if(O.isPointLight){let fe=t.get(O);if(fe.color.copy(O.color).multiplyScalar(O.intensity*H),fe.distance=O.distance,fe.decay=O.decay,O.castShadow){let $=O.shadow,ie=n.get(O);ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=Le,i.pointShadowMatrix[g]=O.shadow.matrix,m++}i.point[g]=fe,g++}else if(O.isHemisphereLight){let fe=t.get(O);fe.skyColor.copy(O.color).multiplyScalar(J*H),fe.groundColor.copy(O.groundColor).multiplyScalar(J*H),i.hemi[y]=fe,y++}}f>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let F=i.hash;F.directionalLength===p&&F.pointLength===g&&F.spotLength===x&&F.rectAreaLength===f&&F.hemiLength===y&&F.numDirectionalShadows===_&&F.numPointShadows===m&&F.numSpotShadows===T&&F.numSpotMaps===L&&F.numLightProbes===N||(i.directional.length=p,i.spot.length=x,i.rectArea.length=f,i.point.length=g,i.hemi.length=y,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=T+L-P,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=N,F.directionalLength=p,F.pointLength=g,F.spotLength=x,F.rectAreaLength=f,F.hemiLength=y,F.numDirectionalShadows=_,F.numPointShadows=m,F.numSpotShadows=T,F.numSpotMaps=L,F.numLightProbes=N,i.version=Mf++)},setupView:function(l,c){let h=0,d=0,u=0,p=0,g=0,x=c.matrixWorldInverse;for(let f=0,y=l.length;f<y;f++){let _=l[f];if(_.isDirectionalLight){let m=i.directional[h];m.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(x),h++}else if(_.isSpotLight){let m=i.spot[u];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(x),m.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(x),u++}else if(_.isRectAreaLight){let m=i.rectArea[p];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(x),o.identity(),a.copy(_.matrixWorld),a.premultiply(x),o.extractRotation(a),m.halfWidth.set(.5*_.width,0,0),m.halfHeight.set(0,.5*_.height,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let m=i.point[d];m.position.setFromMatrixPosition(_.matrixWorld),m.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let m=i.hemi[g];m.direction.setFromMatrixPosition(_.matrixWorld),m.direction.transformDirection(x),g++}}},state:i}}function Ru(r,e){let t=new Sf(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function Tf(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new Ru(r,e),t.set(n,[a])):i>=s.length?(a=new Ru(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var Zl=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jl=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wf(r,e,t){let n=new Vi,i=new be,s=new be,a=new _t,o=new Zl({depthPacking:3201}),l=new Jl,c={},h=t.maxTextureSize,d={[ki]:Yt,[Yt]:ki,2:2},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new lt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xt(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Co;let y=this.type;function _(P,N){let H=e.update(x);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new gi(i.x,i.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,r.setRenderTarget(P.mapPass),r.clear(),r.renderBufferDirect(N,null,H,u,x,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,r.setRenderTarget(P.map),r.clear(),r.renderBufferDirect(N,null,H,p,x,null)}function m(P,N,H,F){let X=null,he=H.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(he!==void 0)X=he;else if(X=H.isPointLight===!0?l:o,r.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let O=X.uuid,ne=N.uuid,J=c[O];J===void 0&&(J={},c[O]=J);let me=J[ne];me===void 0&&(me=X.clone(),J[ne]=me,N.addEventListener("dispose",L)),X=me}return X.visible=N.visible,X.wireframe=N.wireframe,X.side=F===di?N.shadowSide!==null?N.shadowSide:N.side:N.shadowSide!==null?N.shadowSide:d[N.side],X.alphaMap=N.alphaMap,X.alphaTest=N.alphaTest,X.map=N.map,X.clipShadows=N.clipShadows,X.clippingPlanes=N.clippingPlanes,X.clipIntersection=N.clipIntersection,X.displacementMap=N.displacementMap,X.displacementScale=N.displacementScale,X.displacementBias=N.displacementBias,X.wireframeLinewidth=N.wireframeLinewidth,X.linewidth=N.linewidth,H.isPointLight===!0&&X.isMeshDistanceMaterial===!0&&(r.properties.get(X).light=H),X}function T(P,N,H,F,X){if(P.visible===!1)return;if(P.layers.test(N.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&X===di)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,P.matrixWorld);let O=e.update(P),ne=P.material;if(Array.isArray(ne)){let J=O.groups;for(let me=0,Le=J.length;me<Le;me++){let fe=J[me],$=ne[fe.materialIndex];if($&&$.visible){let ie=m(P,$,F,X);P.onBeforeShadow(r,P,N,H,O,ie,fe),r.renderBufferDirect(H,null,O,ie,P,fe),P.onAfterShadow(r,P,N,H,O,ie,fe)}}}else if(ne.visible){let J=m(P,ne,F,X);P.onBeforeShadow(r,P,N,H,O,J,null),r.renderBufferDirect(H,null,O,J,P,null),P.onAfterShadow(r,P,N,H,O,J,null)}}let he=P.children;for(let O=0,ne=he.length;O<ne;O++)T(he[O],N,H,F,X)}function L(P){P.target.removeEventListener("dispose",L);for(let N in c){let H=c[N],F=P.target.uuid;F in H&&(H[F].dispose(),delete H[F])}}this.render=function(P,N,H){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||P.length===0)return;let F=r.getRenderTarget(),X=r.getActiveCubeFace(),he=r.getActiveMipmapLevel(),O=r.state;O.setBlending(0),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let ne=y!==di&&this.type===di,J=y===di&&this.type!==di;for(let me=0,Le=P.length;me<Le;me++){let fe=P[me],$=fe.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let ie=$.getFrameExtents();if(i.multiply(ie),s.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ie.x),i.x=s.x*ie.x,$.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ie.y),i.y=s.y*ie.y,$.mapSize.y=s.y)),$.map===null||ne===!0||J===!0){let oe=this.type!==di?{minFilter:nn,magFilter:nn}:{};$.map!==null&&$.map.dispose(),$.map=new gi(i.x,i.y,oe),$.map.texture.name=fe.name+".shadowMap",$.camera.updateProjectionMatrix()}r.setRenderTarget($.map),r.clear();let K=$.getViewportCount();for(let oe=0;oe<K;oe++){let we=$.getViewport(oe);a.set(s.x*we.x,s.y*we.y,s.x*we.z,s.y*we.w),O.viewport(a),$.updateMatrices(fe,oe),n=$.getFrustum(),T(N,H,$.camera,fe,this.type)}$.isPointLightShadow!==!0&&this.type===di&&_($,H),$.needsUpdate=!1}y=this.type,f.needsUpdate=!1,r.setRenderTarget(F,X,he)}}function Ef(r,e,t){let n=t.isWebGL2,i=new function(){let w=!1,ge=new _t,j=null,Y=new _t(0,0,0,0);return{setMask:function(xe){j===xe||w||(r.colorMask(xe,xe,xe,xe),j=xe)},setLocked:function(xe){w=xe},setClear:function(xe,Ce,Re,ze,He){He===!0&&(xe*=ze,Ce*=ze,Re*=ze),ge.set(xe,Ce,Re,ze),Y.equals(ge)===!1&&(r.clearColor(xe,Ce,Re,ze),Y.copy(ge))},reset:function(){w=!1,j=null,Y.set(-1,0,0,0)}}},s=new function(){let w=!1,ge=null,j=null,Y=null;return{setTest:function(xe){xe?le(r.DEPTH_TEST):z(r.DEPTH_TEST)},setMask:function(xe){ge===xe||w||(r.depthMask(xe),ge=xe)},setFunc:function(xe){if(j!==xe){switch(xe){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}j=xe}},setLocked:function(xe){w=xe},setClear:function(xe){Y!==xe&&(r.clearDepth(xe),Y=xe)},reset:function(){w=!1,ge=null,j=null,Y=null}}},a=new function(){let w=!1,ge=null,j=null,Y=null,xe=null,Ce=null,Re=null,ze=null,He=null;return{setTest:function(De){w||(De?le(r.STENCIL_TEST):z(r.STENCIL_TEST))},setMask:function(De){ge===De||w||(r.stencilMask(De),ge=De)},setFunc:function(De,Ie,Ye){j===De&&Y===Ie&&xe===Ye||(r.stencilFunc(De,Ie,Ye),j=De,Y=Ie,xe=Ye)},setOp:function(De,Ie,Ye){Ce===De&&Re===Ie&&ze===Ye||(r.stencilOp(De,Ie,Ye),Ce=De,Re=Ie,ze=Ye)},setLocked:function(De){w=De},setClear:function(De){He!==De&&(r.clearStencil(De),He=De)},reset:function(){w=!1,ge=null,j=null,Y=null,xe=null,Ce=null,Re=null,ze=null,He=null}}},o=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,u=[],p=null,g=!1,x=null,f=null,y=null,_=null,m=null,T=null,L=null,P=new Ne(0,0,0),N=0,H=!1,F=null,X=null,he=null,O=null,ne=null,J=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),me=!1,Le=0,fe=r.getParameter(r.VERSION);fe.indexOf("WebGL")!==-1?(Le=parseFloat(/^WebGL (\d)/.exec(fe)[1]),me=Le>=1):fe.indexOf("OpenGL ES")!==-1&&(Le=parseFloat(/^OpenGL ES (\d)/.exec(fe)[1]),me=Le>=2);let $=null,ie={},K=r.getParameter(r.SCISSOR_BOX),oe=r.getParameter(r.VIEWPORT),we=new _t().fromArray(K),E=new _t().fromArray(oe);function S(w,ge,j,Y){let xe=new Uint8Array(4),Ce=r.createTexture();r.bindTexture(w,Ce),r.texParameteri(w,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(w,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Re=0;Re<j;Re++)!n||w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY?r.texImage2D(ge+Re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xe):r.texImage3D(ge,0,r.RGBA,1,1,Y,0,r.RGBA,r.UNSIGNED_BYTE,xe);return Ce}let W={};function le(w){c[w]!==!0&&(r.enable(w),c[w]=!0)}function z(w){c[w]!==!1&&(r.disable(w),c[w]=!1)}W[r.TEXTURE_2D]=S(r.TEXTURE_2D,r.TEXTURE_2D,1),W[r.TEXTURE_CUBE_MAP]=S(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(W[r.TEXTURE_2D_ARRAY]=S(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),W[r.TEXTURE_3D]=S(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),le(r.DEPTH_TEST),s.setFunc(3),Z(!1),pe(1),le(r.CULL_FACE),k(0);let te={[cr]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)te[103]=r.MIN,te[104]=r.MAX;else{let w=e.get("EXT_blend_minmax");w!==null&&(te[103]=w.MIN_EXT,te[104]=w.MAX_EXT)}let B={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Ll]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Il]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function k(w,ge,j,Y,xe,Ce,Re,ze,He,De){if(w!==0){if(g===!1&&(le(r.BLEND),g=!0),w===5)xe=xe||ge,Ce=Ce||j,Re=Re||Y,ge===f&&xe===m||(r.blendEquationSeparate(te[ge],te[xe]),f=ge,m=xe),j===y&&Y===_&&Ce===T&&Re===L||(r.blendFuncSeparate(B[j],B[Y],B[Ce],B[Re]),y=j,_=Y,T=Ce,L=Re),ze.equals(P)!==!1&&He===N||(r.blendColor(ze.r,ze.g,ze.b,He),P.copy(ze),N=He),x=w,H=!1;else if(w!==x||De!==H){if(f===cr&&m===cr||(r.blendEquation(r.FUNC_ADD),f=cr,m=cr),De)switch(w){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}y=null,_=null,T=null,L=null,P.set(0,0,0),N=0,x=w,H=De}}else g===!0&&(z(r.BLEND),g=!1)}function Z(w){F!==w&&(w?r.frontFace(r.CW):r.frontFace(r.CCW),F=w)}function pe(w){w!==0?(le(r.CULL_FACE),w!==X&&(w===1?r.cullFace(r.BACK):w===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):z(r.CULL_FACE),X=w}function V(w,ge,j){w?(le(r.POLYGON_OFFSET_FILL),O===ge&&ne===j||(r.polygonOffset(ge,j),O=ge,ne=j)):z(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:le,disable:z,bindFramebuffer:function(w,ge){return h[w]!==ge&&(r.bindFramebuffer(w,ge),h[w]=ge,n&&(w===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ge),w===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ge)),!0)},drawBuffers:function(w,ge){let j=u,Y=!1;if(w)if(j=d.get(ge),j===void 0&&(j=[],d.set(ge,j)),w.isWebGLMultipleRenderTargets){let xe=w.texture;if(j.length!==xe.length||j[0]!==r.COLOR_ATTACHMENT0){for(let Ce=0,Re=xe.length;Ce<Re;Ce++)j[Ce]=r.COLOR_ATTACHMENT0+Ce;j.length=xe.length,Y=!0}}else j[0]!==r.COLOR_ATTACHMENT0&&(j[0]=r.COLOR_ATTACHMENT0,Y=!0);else j[0]!==r.BACK&&(j[0]=r.BACK,Y=!0);Y&&(t.isWebGL2?r.drawBuffers(j):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(j))},useProgram:function(w){return p!==w&&(r.useProgram(w),p=w,!0)},setBlending:k,setMaterial:function(w,ge){w.side===2?z(r.CULL_FACE):le(r.CULL_FACE);let j=w.side===Yt;ge&&(j=!j),Z(j),w.blending===1&&w.transparent===!1?k(0):k(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),s.setFunc(w.depthFunc),s.setTest(w.depthTest),s.setMask(w.depthWrite),i.setMask(w.colorWrite);let Y=w.stencilWrite;a.setTest(Y),Y&&(a.setMask(w.stencilWriteMask),a.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),a.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),V(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):z(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Z,setCullFace:pe,setLineWidth:function(w){w!==he&&(me&&r.lineWidth(w),he=w)},setPolygonOffset:V,setScissorTest:function(w){w?le(r.SCISSOR_TEST):z(r.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=r.TEXTURE0+J-1),$!==w&&(r.activeTexture(w),$=w)},bindTexture:function(w,ge,j){j===void 0&&(j=$===null?r.TEXTURE0+J-1:$);let Y=ie[j];Y===void 0&&(Y={type:void 0,texture:void 0},ie[j]=Y),Y.type===w&&Y.texture===ge||($!==j&&(r.activeTexture(j),$=j),r.bindTexture(w,ge||W[w]),Y.type=w,Y.texture=ge)},unbindTexture:function(){let w=ie[$];w!==void 0&&w.type!==void 0&&(r.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,ge){let j=l.get(ge);j===void 0&&(j=new WeakMap,l.set(ge,j));let Y=j.get(w);Y===void 0&&(Y=r.getUniformBlockIndex(ge,w.name),j.set(w,Y))},uniformBlockBinding:function(w,ge){let j=l.get(ge).get(w);o.get(ge)!==j&&(r.uniformBlockBinding(ge,j,w.__bindingPointIndex),o.set(ge,j))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){we.equals(w)===!1&&(r.scissor(w.x,w.y,w.z,w.w),we.copy(w))},viewport:function(w){E.equals(w)===!1&&(r.viewport(w.x,w.y,w.z,w.w),E.copy(w))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},$=null,ie={},h={},d=new WeakMap,u=[],p=null,g=!1,x=null,f=null,y=null,_=null,m=null,T=null,L=null,P=new Ne(0,0,0),N=0,H=!1,F=null,X=null,he=null,O=null,ne=null,we.set(0,0,r.canvas.width,r.canvas.height),E.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function Af(r,e,t,n,i,s,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,S){return p?new OffscreenCanvas(E,S):io("canvas")}function x(E,S,W,le){let z=1;if((E.width>le||E.height>le)&&(z=le/Math.max(E.width,E.height)),z<1||S===!0){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let te=S?Fl:Math.floor,B=te(z*E.width),k=te(z*E.height);d===void 0&&(d=g(B,k));let Z=W?g(B,k):d;return Z.width=B,Z.height=k,Z.getContext("2d").drawImage(E,0,0,B,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+B+"x"+k+")."),Z}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E}return E}function f(E){return jh(E.width)&&jh(E.height)}function y(E,S){return E.generateMipmaps&&S&&E.minFilter!==nn&&E.minFilter!==rn}function _(E){r.generateMipmap(E)}function m(E,S,W,le,z=!1){if(o===!1)return S;if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let te=S;if(S===r.RED&&(W===r.FLOAT&&(te=r.R32F),W===r.HALF_FLOAT&&(te=r.R16F),W===r.UNSIGNED_BYTE&&(te=r.R8)),S===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(te=r.R8UI),W===r.UNSIGNED_SHORT&&(te=r.R16UI),W===r.UNSIGNED_INT&&(te=r.R32UI),W===r.BYTE&&(te=r.R8I),W===r.SHORT&&(te=r.R16I),W===r.INT&&(te=r.R32I)),S===r.RG&&(W===r.FLOAT&&(te=r.RG32F),W===r.HALF_FLOAT&&(te=r.RG16F),W===r.UNSIGNED_BYTE&&(te=r.RG8)),S===r.RGBA){let B=z?Qa:ot.getTransfer(le);W===r.FLOAT&&(te=r.RGBA32F),W===r.HALF_FLOAT&&(te=r.RGBA16F),W===r.UNSIGNED_BYTE&&(te=B===pt?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(te=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(te=r.RGB5_A1)}return te!==r.R16F&&te!==r.R32F&&te!==r.RG16F&&te!==r.RG32F&&te!==r.RGBA16F&&te!==r.RGBA32F||e.get("EXT_color_buffer_float"),te}function T(E,S,W){return y(E,W)===!0||E.isFramebufferTexture&&E.minFilter!==nn&&E.minFilter!==rn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function L(E){return E===nn||E===mh||E===Zo?r.NEAREST:r.LINEAR}function P(E){let S=E.target;S.removeEventListener("dispose",P),(function(W){let le=n.get(W);if(le.__webglInit===void 0)return;let z=W.source,te=u.get(z);if(te){let B=te[le.__cacheKey];B.usedTimes--,B.usedTimes===0&&H(W),Object.keys(te).length===0&&u.delete(z)}n.remove(W)})(S),S.isVideoTexture&&h.delete(S)}function N(E){let S=E.target;S.removeEventListener("dispose",N),(function(W){let le=W.texture,z=n.get(W),te=n.get(le);if(te.__webglTexture!==void 0&&(r.deleteTexture(te.__webglTexture),a.memory.textures--),W.depthTexture&&W.depthTexture.dispose(),W.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(z.__webglFramebuffer[B]))for(let k=0;k<z.__webglFramebuffer[B].length;k++)r.deleteFramebuffer(z.__webglFramebuffer[B][k]);else r.deleteFramebuffer(z.__webglFramebuffer[B]);z.__webglDepthbuffer&&r.deleteRenderbuffer(z.__webglDepthbuffer[B])}else{if(Array.isArray(z.__webglFramebuffer))for(let B=0;B<z.__webglFramebuffer.length;B++)r.deleteFramebuffer(z.__webglFramebuffer[B]);else r.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&r.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&r.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let B=0;B<z.__webglColorRenderbuffer.length;B++)z.__webglColorRenderbuffer[B]&&r.deleteRenderbuffer(z.__webglColorRenderbuffer[B]);z.__webglDepthRenderbuffer&&r.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(W.isWebGLMultipleRenderTargets)for(let B=0,k=le.length;B<k;B++){let Z=n.get(le[B]);Z.__webglTexture&&(r.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(le[B])}n.remove(le),n.remove(W)})(S)}function H(E){let S=n.get(E);r.deleteTexture(S.__webglTexture);let W=E.source;delete u.get(W)[S.__cacheKey],a.memory.textures--}let F=0;function X(E,S){let W=n.get(E);if(E.isVideoTexture&&(function(le){let z=a.render.frame;h.get(le)!==z&&(h.set(le,z),le.update())})(E),E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){let le=E.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(le.complete!==!1)return void Le(W,E,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+S)}let he={[Vs]:r.REPEAT,[kn]:r.CLAMP_TO_EDGE,[Dl]:r.MIRRORED_REPEAT},O={[nn]:r.NEAREST,[mh]:r.NEAREST_MIPMAP_NEAREST,[Zo]:r.NEAREST_MIPMAP_LINEAR,[rn]:r.LINEAR,[Dd]:r.LINEAR_MIPMAP_NEAREST,[vr]:r.LINEAR_MIPMAP_LINEAR},ne={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function J(E,S,W){if(W?(r.texParameteri(E,r.TEXTURE_WRAP_S,he[S.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,he[S.wrapT]),E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY||r.texParameteri(E,r.TEXTURE_WRAP_R,he[S.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,O[S.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,O[S.minFilter])):(r.texParameteri(E,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(E,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY||r.texParameteri(E,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),S.wrapS===kn&&S.wrapT===kn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(E,r.TEXTURE_MAG_FILTER,L(S.magFilter)),r.texParameteri(E,r.TEXTURE_MIN_FILTER,L(S.minFilter)),S.minFilter!==nn&&S.minFilter!==rn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,ne[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let le=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===nn||S.minFilter!==Zo&&S.minFilter!==vr||S.type===Fi&&e.has("OES_texture_float_linear")===!1||o===!1&&S.type===_r&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(r.texParameterf(E,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function me(E,S){let W=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",P));let le=S.source,z=u.get(le);z===void 0&&(z={},u.set(le,z));let te=(function(B){let k=[];return k.push(B.wrapS),k.push(B.wrapT),k.push(B.wrapR||0),k.push(B.magFilter),k.push(B.minFilter),k.push(B.anisotropy),k.push(B.internalFormat),k.push(B.format),k.push(B.type),k.push(B.generateMipmaps),k.push(B.premultiplyAlpha),k.push(B.flipY),k.push(B.unpackAlignment),k.push(B.colorSpace),k.join()})(S);if(te!==E.__cacheKey){z[te]===void 0&&(z[te]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,W=!0),z[te].usedTimes++;let B=z[E.__cacheKey];B!==void 0&&(z[E.__cacheKey].usedTimes--,B.usedTimes===0&&H(S)),E.__cacheKey=te,E.__webglTexture=z[te].texture}return W}function Le(E,S,W){let le=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(le=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(le=r.TEXTURE_3D);let z=me(E,S),te=S.source;t.bindTexture(le,E.__webglTexture,r.TEXTURE0+W);let B=n.get(te);if(te.version!==B.__version||z===!0){t.activeTexture(r.TEXTURE0+W);let k=ot.getPrimaries(ot.workingColorSpace),Z=S.colorSpace===$n?null:ot.getPrimaries(S.colorSpace),pe=S.colorSpace===$n||k===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let V=(function(Ie){return!o&&(Ie.wrapS!==kn||Ie.wrapT!==kn||Ie.minFilter!==nn&&Ie.minFilter!==rn)})(S)&&f(S.image)===!1,w=x(S.image,V,!1,i.maxTextureSize);w=we(S,w);let ge=f(w)||o,j=s.convert(S.format,S.colorSpace),Y,xe=s.convert(S.type),Ce=m(S.internalFormat,j,xe,S.colorSpace,S.isVideoTexture);J(le,S,ge);let Re=S.mipmaps,ze=o&&S.isVideoTexture!==!0&&Ce!==$u,He=B.__version===void 0||z===!0,De=T(S,w,ge);if(S.isDepthTexture)Ce=r.DEPTH_COMPONENT,o?Ce=S.type===Fi?r.DEPTH_COMPONENT32F:S.type===zi?r.DEPTH_COMPONENT24:S.type===fr?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:S.type===Fi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===mr&&Ce===r.DEPTH_COMPONENT&&S.type!==Lc&&S.type!==zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=zi,xe=s.convert(S.type)),S.format===rs&&Ce===r.DEPTH_COMPONENT&&(Ce=r.DEPTH_STENCIL,S.type!==fr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=fr,xe=s.convert(S.type))),He&&(ze?t.texStorage2D(r.TEXTURE_2D,1,Ce,w.width,w.height):t.texImage2D(r.TEXTURE_2D,0,Ce,w.width,w.height,0,j,xe,null));else if(S.isDataTexture)if(Re.length>0&&ge){ze&&He&&t.texStorage2D(r.TEXTURE_2D,De,Ce,Re[0].width,Re[0].height);for(let Ie=0,Ye=Re.length;Ie<Ye;Ie++)Y=Re[Ie],ze?t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,Y.width,Y.height,j,xe,Y.data):t.texImage2D(r.TEXTURE_2D,Ie,Ce,Y.width,Y.height,0,j,xe,Y.data);S.generateMipmaps=!1}else ze?(He&&t.texStorage2D(r.TEXTURE_2D,De,Ce,w.width,w.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,j,xe,w.data)):t.texImage2D(r.TEXTURE_2D,0,Ce,w.width,w.height,0,j,xe,w.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ze&&He&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,Ce,Re[0].width,Re[0].height,w.depth);for(let Ie=0,Ye=Re.length;Ie<Ye;Ie++)Y=Re[Ie],S.format!==yn?j!==null?ze?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ie,0,0,0,Y.width,Y.height,w.depth,j,Y.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ie,Ce,Y.width,Y.height,w.depth,0,Y.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ie,0,0,0,Y.width,Y.height,w.depth,j,xe,Y.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ie,Ce,Y.width,Y.height,w.depth,0,j,xe,Y.data)}else{ze&&He&&t.texStorage2D(r.TEXTURE_2D,De,Ce,Re[0].width,Re[0].height);for(let Ie=0,Ye=Re.length;Ie<Ye;Ie++)Y=Re[Ie],S.format!==yn?j!==null?ze?t.compressedTexSubImage2D(r.TEXTURE_2D,Ie,0,0,Y.width,Y.height,j,Y.data):t.compressedTexImage2D(r.TEXTURE_2D,Ie,Ce,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,Y.width,Y.height,j,xe,Y.data):t.texImage2D(r.TEXTURE_2D,Ie,Ce,Y.width,Y.height,0,j,xe,Y.data)}else if(S.isDataArrayTexture)ze?(He&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,Ce,w.width,w.height,w.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,j,xe,w.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ce,w.width,w.height,w.depth,0,j,xe,w.data);else if(S.isData3DTexture)ze?(He&&t.texStorage3D(r.TEXTURE_3D,De,Ce,w.width,w.height,w.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,j,xe,w.data)):t.texImage3D(r.TEXTURE_3D,0,Ce,w.width,w.height,w.depth,0,j,xe,w.data);else if(S.isFramebufferTexture){if(He)if(ze)t.texStorage2D(r.TEXTURE_2D,De,Ce,w.width,w.height);else{let Ie=w.width,Ye=w.height;for(let ft=0;ft<De;ft++)t.texImage2D(r.TEXTURE_2D,ft,Ce,Ie,Ye,0,j,xe,null),Ie>>=1,Ye>>=1}}else if(Re.length>0&&ge){ze&&He&&t.texStorage2D(r.TEXTURE_2D,De,Ce,Re[0].width,Re[0].height);for(let Ie=0,Ye=Re.length;Ie<Ye;Ie++)Y=Re[Ie],ze?t.texSubImage2D(r.TEXTURE_2D,Ie,0,0,j,xe,Y):t.texImage2D(r.TEXTURE_2D,Ie,Ce,j,xe,Y);S.generateMipmaps=!1}else ze?(He&&t.texStorage2D(r.TEXTURE_2D,De,Ce,w.width,w.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,j,xe,w)):t.texImage2D(r.TEXTURE_2D,0,Ce,j,xe,w);y(S,ge)&&_(le),B.__version=te.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function fe(E,S,W,le,z,te){let B=s.convert(W.format,W.colorSpace),k=s.convert(W.type),Z=m(W.internalFormat,B,k,W.colorSpace);if(!n.get(S).__hasExternalTextures){let pe=Math.max(1,S.width>>te),V=Math.max(1,S.height>>te);z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?t.texImage3D(z,te,Z,pe,V,S.depth,0,B,k,null):t.texImage2D(z,te,Z,pe,V,0,B,k,null)}t.bindFramebuffer(r.FRAMEBUFFER,E),oe(S)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,le,z,n.get(W).__webglTexture,0,K(S)):(z===r.TEXTURE_2D||z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,le,z,n.get(W).__webglTexture,te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function $(E,S,W){if(r.bindRenderbuffer(r.RENDERBUFFER,E),S.depthBuffer&&!S.stencilBuffer){let le=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(W||oe(S)){let z=S.depthTexture;z&&z.isDepthTexture&&(z.type===Fi?le=r.DEPTH_COMPONENT32F:z.type===zi&&(le=r.DEPTH_COMPONENT24));let te=K(S);oe(S)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,le,S.width,S.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,te,le,S.width,S.height)}else r.renderbufferStorage(r.RENDERBUFFER,le,S.width,S.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,E)}else if(S.depthBuffer&&S.stencilBuffer){let le=K(S);W&&oe(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,le,r.DEPTH24_STENCIL8,S.width,S.height):oe(S)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,le,r.DEPTH24_STENCIL8,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,E)}else{let le=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let z=0;z<le.length;z++){let te=le[z],B=s.convert(te.format,te.colorSpace),k=s.convert(te.type),Z=m(te.internalFormat,B,k,te.colorSpace),pe=K(S);W&&oe(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,pe,Z,S.width,S.height):oe(S)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pe,Z,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,Z,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ie(E){let S=n.get(E),W=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");(function(le,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,le),!z.depthTexture||!z.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(z.depthTexture).__webglTexture&&z.depthTexture.image.width===z.width&&z.depthTexture.image.height===z.height||(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),X(z.depthTexture,0);let te=n.get(z.depthTexture).__webglTexture,B=K(z);if(z.depthTexture.format===mr)oe(z)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,te,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,te,0);else{if(z.depthTexture.format!==rs)throw new Error("Unknown depthTexture format");oe(z)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,te,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,te,0)}})(S.__webglFramebuffer,E)}else if(W){S.__webglDepthbuffer=[];for(let le=0;le<6;le++)t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[le]),S.__webglDepthbuffer[le]=r.createRenderbuffer(),$(S.__webglDepthbuffer[le],E,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=r.createRenderbuffer(),$(S.__webglDepthbuffer,E,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function K(E){return Math.min(i.maxSamples,E.samples)}function oe(E){let S=n.get(E);return o&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function we(E,S){let W=E.colorSpace,le=E.format,z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===Ol||W!==mi&&W!==$n&&(ot.getTransfer(W)===pt?o===!1?e.has("EXT_sRGB")===!0&&le===yn?(E.format=Ol,E.minFilter=rn,E.generateMipmaps=!1):S=ro.sRGBToLinear(S):le===yn&&z===pr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}this.allocateTextureUnit=function(){let E=F;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),F+=1,E},this.resetTextureUnits=function(){F=0},this.setTexture2D=X,this.setTexture2DArray=function(E,S){let W=n.get(E);E.version>0&&W.__version!==E.version?Le(W,E,S):t.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+S)},this.setTexture3D=function(E,S){let W=n.get(E);E.version>0&&W.__version!==E.version?Le(W,E,S):t.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(E,S){let W=n.get(E);E.version>0&&W.__version!==E.version?(function(le,z,te){if(z.image.length!==6)return;let B=me(le,z),k=z.source;t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture,r.TEXTURE0+te);let Z=n.get(k);if(k.version!==Z.__version||B===!0){t.activeTexture(r.TEXTURE0+te);let pe=ot.getPrimaries(ot.workingColorSpace),V=z.colorSpace===$n?null:ot.getPrimaries(z.colorSpace),w=z.colorSpace===$n||pe===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,z.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,z.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,w);let ge=z.isCompressedTexture||z.image[0].isCompressedTexture,j=z.image[0]&&z.image[0].isDataTexture,Y=[];for(let ke=0;ke<6;ke++)Y[ke]=ge||j?j?z.image[ke].image:z.image[ke]:x(z.image[ke],!1,!0,i.maxCubemapSize),Y[ke]=we(z,Y[ke]);let xe=Y[0],Ce=f(xe)||o,Re=s.convert(z.format,z.colorSpace),ze=s.convert(z.type),He=m(z.internalFormat,Re,ze,z.colorSpace),De=o&&z.isVideoTexture!==!0,Ie=Z.__version===void 0||B===!0,Ye,ft=T(z,xe,Ce);if(J(r.TEXTURE_CUBE_MAP,z,Ce),ge){De&&Ie&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ft,He,xe.width,xe.height);for(let ke=0;ke<6;ke++){Ye=Y[ke].mipmaps;for(let Qe=0;Qe<Ye.length;Qe++){let Ke=Ye[Qe];z.format!==yn?Re!==null?De?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Qe,0,0,Ke.width,Ke.height,Re,Ke.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Qe,He,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Qe,0,0,Ke.width,Ke.height,Re,ze,Ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Qe,He,Ke.width,Ke.height,0,Re,ze,Ke.data)}}}else{Ye=z.mipmaps,De&&Ie&&(Ye.length>0&&ft++,t.texStorage2D(r.TEXTURE_CUBE_MAP,ft,He,Y[0].width,Y[0].height));for(let ke=0;ke<6;ke++)if(j){De?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Y[ke].width,Y[ke].height,Re,ze,Y[ke].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,He,Y[ke].width,Y[ke].height,0,Re,ze,Y[ke].data);for(let Qe=0;Qe<Ye.length;Qe++){let Ke=Ye[Qe].image[ke].image;De?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Qe+1,0,0,Ke.width,Ke.height,Re,ze,Ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Qe+1,He,Ke.width,Ke.height,0,Re,ze,Ke.data)}}else{De?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Re,ze,Y[ke]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,He,Re,ze,Y[ke]);for(let Qe=0;Qe<Ye.length;Qe++){let Ke=Ye[Qe];De?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Qe+1,0,0,Re,ze,Ke.image[ke]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Qe+1,He,Re,ze,Ke.image[ke])}}}y(z,Ce)&&_(r.TEXTURE_CUBE_MAP),Z.__version=k.version,z.onUpdate&&z.onUpdate(z)}le.__version=z.version})(W,E,S):t.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(E,S,W){let le=n.get(E);S!==void 0&&fe(le.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&ie(E)},this.setupRenderTarget=function(E){let S=E.texture,W=n.get(E),le=n.get(S);E.addEventListener("dispose",N),E.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=r.createTexture()),le.__version=S.version,a.memory.textures++);let z=E.isWebGLCubeRenderTarget===!0,te=E.isWebGLMultipleRenderTargets===!0,B=f(E)||o;if(z){W.__webglFramebuffer=[];for(let k=0;k<6;k++)if(o&&S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[k]=[];for(let Z=0;Z<S.mipmaps.length;Z++)W.__webglFramebuffer[k][Z]=r.createFramebuffer()}else W.__webglFramebuffer[k]=r.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let k=0;k<S.mipmaps.length;k++)W.__webglFramebuffer[k]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(te)if(i.drawBuffers){let k=E.texture;for(let Z=0,pe=k.length;Z<pe;Z++){let V=n.get(k[Z]);V.__webglTexture===void 0&&(V.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&oe(E)===!1){let k=te?S:[S];W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<k.length;Z++){let pe=k[Z];W.__webglColorRenderbuffer[Z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);let V=s.convert(pe.format,pe.colorSpace),w=s.convert(pe.type),ge=m(pe.internalFormat,V,w,pe.colorSpace,E.isXRRenderTarget===!0),j=K(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,j,ge,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),$(W.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(z){t.bindTexture(r.TEXTURE_CUBE_MAP,le.__webglTexture),J(r.TEXTURE_CUBE_MAP,S,B);for(let k=0;k<6;k++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)fe(W.__webglFramebuffer[k][Z],E,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,Z);else fe(W.__webglFramebuffer[k],E,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);y(S,B)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){let k=E.texture;for(let Z=0,pe=k.length;Z<pe;Z++){let V=k[Z],w=n.get(V);t.bindTexture(r.TEXTURE_2D,w.__webglTexture),J(r.TEXTURE_2D,V,B),fe(W.__webglFramebuffer,E,V,r.COLOR_ATTACHMENT0+Z,r.TEXTURE_2D,0),y(V,B)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let k=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?k=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(k,le.__webglTexture),J(k,S,B),o&&S.mipmaps&&S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)fe(W.__webglFramebuffer[Z],E,S,r.COLOR_ATTACHMENT0,k,Z);else fe(W.__webglFramebuffer,E,S,r.COLOR_ATTACHMENT0,k,0);y(S,B)&&_(k),t.unbindTexture()}E.depthBuffer&&ie(E)},this.updateRenderTargetMipmap=function(E){let S=f(E)||o,W=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let le=0,z=W.length;le<z;le++){let te=W[le];if(y(te,S)){let B=E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,k=n.get(te).__webglTexture;t.bindTexture(B,k),_(B),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(o&&E.samples>0&&oe(E)===!1){let S=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],W=E.width,le=E.height,z=r.COLOR_BUFFER_BIT,te=[],B=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,k=n.get(E),Z=E.isWebGLMultipleRenderTargets===!0;if(Z)for(let pe=0;pe<S.length;pe++)t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let pe=0;pe<S.length;pe++){te.push(r.COLOR_ATTACHMENT0+pe),E.depthBuffer&&te.push(B);let V=k.__ignoreDepthValues!==void 0&&k.__ignoreDepthValues;if(V===!1&&(E.depthBuffer&&(z|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&(z|=r.STENCIL_BUFFER_BIT)),Z&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,k.__webglColorRenderbuffer[pe]),V===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[B]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[B])),Z){let w=n.get(S[pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,w,0)}r.blitFramebuffer(0,0,W,le,0,0,W,le,z,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,te)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Z)for(let pe=0;pe<S.length;pe++){t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,k.__webglColorRenderbuffer[pe]);let V=n.get(S[pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,V,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=oe}function Cf(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=ot.getTransfer(s);if(i===pr)return r.UNSIGNED_BYTE;if(i===ju)return r.UNSIGNED_SHORT_4_4_4_4;if(i===qu)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===Lc)return r.UNSIGNED_SHORT;if(i===Xu)return r.INT;if(i===zi)return r.UNSIGNED_INT;if(i===Fi)return r.FLOAT;if(i===_r)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===yn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===mr)return r.DEPTH_COMPONENT;if(i===rs)return r.DEPTH_STENCIL;if(i===Ol)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===Zu)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Ju)return r.RG_INTEGER;if(i===Ku)return r.RGBA_INTEGER;if(i===Jo||i===Ko||i===$o||i===Qo)if(o===pt){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===Jo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ko)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===Jo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ko)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===gh||i===vh||i===_h||i===xh){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===gh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_h)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===$u)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===yh||i===Mh){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===yh)return o===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Mh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===bh||i===Sh||i===Th||i===wh||i===Eh||i===Ah||i===Ch||i===Rh||i===Ph||i===Lh||i===Ih||i===Uh||i===Nh||i===Dh){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===bh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Th)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ah)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ch)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ph)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ih)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===el||i===Oh||i===zh){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===el)return o===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Fh||i===Bh||i===Gh){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===el)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Fh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===fr?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var Kl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Rn=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rf={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,n),y=this._getHandJoint(c,x);f!==null&&(y.matrix.fromArray(f.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=f.radius),y.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$l=class extends Hi{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,x=t.getContextAttributes(),f=null,y=null,_=[],m=[],T=new be,L=null,P=new sn;P.layers.enable(1),P.viewport=new _t;let N=new sn;N.layers.enable(2),N.viewport=new _t;let H=[P,N],F=new Kl;F.layers.enable(1),F.layers.enable(2);let X=null,he=null;function O(K){let oe=m.indexOf(K.inputSource);if(oe===-1)return;let we=_[oe];we!==void 0&&(we.update(K.inputSource,K.frame,c||a),we.dispatchEvent({type:K.type,data:K.inputSource}))}function ne(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",J);for(let K=0;K<_.length;K++){let oe=m[K];oe!==null&&(m[K]=null,_[K].disconnect(oe))}X=null,he=null,e.setRenderTarget(f),p=null,u=null,d=null,i=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}function J(K){for(let oe=0;oe<K.removed.length;oe++){let we=K.removed[oe],E=m.indexOf(we);E>=0&&(m[E]=null,_[E].disconnect(we))}for(let oe=0;oe<K.added.length;oe++){let we=K.added[oe],E=m.indexOf(we);if(E===-1){for(let W=0;W<_.length;W++){if(W>=m.length){m.push(we),E=W;break}if(m[W]===null){m[W]=we,E=W;break}}if(E===-1)break}let S=_[E];S&&S.connect(we)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=_[K];return oe===void 0&&(oe=new Bs,_[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=_[K];return oe===void 0&&(oe=new Bs,_[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=_[K];return oe===void 0&&(oe=new Bs,_[K]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let oe={antialias:i.renderState.layers!==void 0||x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new gi(p.framebufferWidth,p.framebufferHeight,{format:yn,type:pr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let oe=null,we=null,E=null;x.depth&&(E=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=x.stencil?rs:mr,we=x.stencil?fr:zi);let S={colorFormat:t.RGBA8,depthFormat:E,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(S),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new gi(u.textureWidth,u.textureHeight,{format:yn,type:pr,depthTexture:new po(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let me=new U,Le=new U;function fe(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;F.near=N.near=P.near=K.near,F.far=N.far=P.far=K.far,X===F.near&&he===F.far||(i.updateRenderState({depthNear:F.near,depthFar:F.far}),X=F.near,he=F.far);let oe=K.parent,we=F.cameras;fe(F,oe);for(let E=0;E<we.length;E++)fe(we[E],oe);we.length===2?(function(E,S,W){me.setFromMatrixPosition(S.matrixWorld),Le.setFromMatrixPosition(W.matrixWorld);let le=me.distanceTo(Le),z=S.projectionMatrix.elements,te=W.projectionMatrix.elements,B=z[14]/(z[10]-1),k=z[14]/(z[10]+1),Z=(z[9]+1)/z[5],pe=(z[9]-1)/z[5],V=(z[8]-1)/z[0],w=(te[8]+1)/te[0],ge=B*V,j=B*w,Y=le/(-V+w),xe=Y*-V;S.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(xe),E.translateZ(Y),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert();let Ce=B+Y,Re=k+Y,ze=ge-xe,He=j+(le-xe),De=Z*k/Re*Ce,Ie=pe*k/Re*Ce;E.projectionMatrix.makePerspective(ze,He,De,Ie,Ce,Re),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()})(F,P,N):F.projectionMatrix.copy(P.projectionMatrix),(function(E,S,W){W===null?E.matrix.copy(S.matrixWorld):(E.matrix.copy(W.matrixWorld),E.matrix.invert(),E.matrix.multiply(S.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(S.projectionMatrix),E.projectionMatrixInverse.copy(S.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*zl*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(K,F,oe)},this.getCamera=function(){return F},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)};let $=null,ie=new rd;ie.setAnimationLoop((function(K,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){let we=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let E=!1;we.length!==F.cameras.length&&(F.cameras.length=0,E=!0);for(let S=0;S<we.length;S++){let W=we[S],le=null;if(p!==null)le=p.getViewport(W);else{let te=d.getViewSubImage(u,W);le=te.viewport,S===0&&(e.setRenderTargetTextures(y,te.colorTexture,u.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(y))}let z=H[S];z===void 0&&(z=new sn,z.layers.enable(S),z.viewport=new _t,H[S]=z),z.matrix.fromArray(W.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(W.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(le.x,le.y,le.width,le.height),S===0&&(F.matrix.copy(z.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),E===!0&&F.cameras.push(z)}}for(let we=0;we<_.length;we++){let E=m[we],S=_[we];E!==null&&S!==void 0&&S.update(E,oe,c||a)}$&&$(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null})),this.setAnimationLoop=function(K){$=K},this.dispose=function(){}}};function Pf(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Yt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Yt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,id(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Yt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Lf(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(d,u,p,g){let x=d.value,f=u+"_"+p;if(g[f]===void 0)return g[f]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let y=g[f];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return g[f]=x,!0}else if(y.equals(x)===!1)return y.copy(x),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[u.id]),delete i[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=i[d.id];p===void 0&&((function(f){let y=f.uniforms,_=0,m=16;for(let L=0,P=y.length;L<P;L++){let N=Array.isArray(y[L])?y[L]:[y[L]];for(let H=0,F=N.length;H<F;H++){let X=N[H],he=Array.isArray(X.value)?X.value:[X.value];for(let O=0,ne=he.length;O<ne;O++){let J=c(he[O]),me=_%m;me!==0&&m-me<J.boundary&&(_+=m-me),X.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=_,_+=J.storage}}}let T=_%m;T>0&&(_+=m-T),f.__size=_,f.__cache={}})(d),p=(function(f){let y=(function(){for(let L=0;L<o;L++)if(a.indexOf(L)===-1)return a.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=y;let _=r.createBuffer(),m=f.__size,T=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,m,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,_),_})(d),i[d.id]=p,d.addEventListener("dispose",h));let g=u.program;n.updateUBOMapping(d,g);let x=e.render.frame;s[d.id]!==x&&((function(f){let y=i[f.id],_=f.uniforms,m=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,L=_.length;T<L;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let N=0,H=P.length;N<H;N++){let F=P[N];if(l(F,T,N,m)===!0){let X=F.__offset,he=Array.isArray(F.value)?F.value:[F.value],O=0;for(let ne=0;ne<he.length;ne++){let J=he[ne],me=c(J);typeof J=="number"||typeof J=="boolean"?(F.__data[0]=J,r.bufferSubData(r.UNIFORM_BUFFER,X+O,F.__data)):J.isMatrix3?(F.__data[0]=J.elements[0],F.__data[1]=J.elements[1],F.__data[2]=J.elements[2],F.__data[3]=0,F.__data[4]=J.elements[3],F.__data[5]=J.elements[4],F.__data[6]=J.elements[5],F.__data[7]=0,F.__data[8]=J.elements[6],F.__data[9]=J.elements[7],F.__data[10]=J.elements[8],F.__data[11]=0):(J.toArray(F.__data,O),O+=me.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,X,F.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=x)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var js=class{constructor(e={}){let{canvas:t=zd(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,f=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this._useLegacyLights=!1,this.toneMapping=Bi,this.toneMappingExposure=1;let m=this,T=!1,L=0,P=0,N=null,H=-1,F=null,X=new _t,he=new _t,O=null,ne=new Ne(0),J=0,me=t.width,Le=t.height,fe=1,$=null,ie=null,K=new _t(0,0,me,Le),oe=new _t(0,0,me,Le),we=!1,E=new Vi,S=!1,W=!1,le=null,z=new qe,te=new be,B=new U,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Z(){return N===null?fe:1}let pe,V,w,ge,j,Y,xe,Ce,Re,ze,He,De,Ie,Ye,ft,ke,Qe,Ke,xi,Vn,qi,Ut,yt,ni,re=n;function wr(I,ee){for(let ce=0;ce<I.length;ce++){let _e=I[ce],ue=t.getContext(_e,ee);if(ue!==null)return ue}return null}try{let I={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Yi,!1),t.addEventListener("webglcontextrestored",ia,!1),t.addEventListener("webglcontextcreationerror",ra,!1),re===null){let ee=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&ee.shift(),re=wr(ee,I),re===null)throw wr(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&re instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),re.getShaderPrecisionFormat===void 0&&(re.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}function Wn(){pe=new up(re),V=new op(re,pe,e),pe.init(V),Ut=new Cf(re,pe,V),w=new Ef(re,pe,V),ge=new fp(re),j=new vf,Y=new Af(re,pe,w,j,V,Ut,ge),xe=new cp(m),Ce=new hp(m),Re=new ip(re,V),yt=new sp(re,pe,Re,V),ze=new dp(re,Re,ge,yt),He=new _p(re,ze,Re,ge),xi=new vp(re,V,Y),ke=new lp(j),De=new gf(m,xe,Ce,pe,V,yt,ke),Ie=new Pf(m,j),Ye=new xf,ft=new Tf(pe,V),Ke=new rp(m,xe,Ce,w,He,u,l),Qe=new wf(m,He,V),ni=new Lf(re,ge,V,w),Vn=new ap(re,pe,ge,V),qi=new pp(re,pe,ge,V),ge.programs=De.programs,m.capabilities=V,m.extensions=pe,m.properties=j,m.renderLists=Ye,m.shadowMap=Qe,m.state=w,m.info=ge}Wn();let Ue=new $l(m,re);function Yi(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ia(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=ge.autoReset,ee=Qe.enabled,ce=Qe.autoUpdate,_e=Qe.needsUpdate,ue=Qe.type;Wn(),ge.autoReset=I,Qe.enabled=ee,Qe.autoUpdate=ce,Qe.needsUpdate=_e,Qe.type=ue}function ra(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function zt(I){let ee=I.target;ee.removeEventListener("dispose",zt),(function(ce){(function(_e){let ue=j.get(_e).programs;ue!==void 0&&(ue.forEach((function(Ee){De.releaseProgram(Ee)})),_e.isShaderMaterial&&De.releaseShaderCache(_e))})(ce),j.remove(ce)})(ee)}function ii(I,ee,ce){I.transparent===!0&&I.side===2&&I.forceSinglePass===!1?(I.side=Yt,I.needsUpdate=!0,Nn(I,ee,ce),I.side=ki,I.needsUpdate=!0,Nn(I,ee,ce),I.side=2):Nn(I,ee,ce)}this.xr=Ue,this.getContext=function(){return re},this.getContextAttributes=function(){return re.getContextAttributes()},this.forceContextLoss=function(){let I=pe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=pe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(I){I!==void 0&&(fe=I,this.setSize(me,Le,!1))},this.getSize=function(I){return I.set(me,Le)},this.setSize=function(I,ee,ce=!0){Ue.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(me=I,Le=ee,t.width=Math.floor(I*fe),t.height=Math.floor(ee*fe),ce===!0&&(t.style.width=I+"px",t.style.height=ee+"px"),this.setViewport(0,0,I,ee))},this.getDrawingBufferSize=function(I){return I.set(me*fe,Le*fe).floor()},this.setDrawingBufferSize=function(I,ee,ce){me=I,Le=ee,fe=ce,t.width=Math.floor(I*ce),t.height=Math.floor(ee*ce),this.setViewport(0,0,I,ee)},this.getCurrentViewport=function(I){return I.copy(X)},this.getViewport=function(I){return I.copy(K)},this.setViewport=function(I,ee,ce,_e){I.isVector4?K.set(I.x,I.y,I.z,I.w):K.set(I,ee,ce,_e),w.viewport(X.copy(K).multiplyScalar(fe).floor())},this.getScissor=function(I){return I.copy(oe)},this.setScissor=function(I,ee,ce,_e){I.isVector4?oe.set(I.x,I.y,I.z,I.w):oe.set(I,ee,ce,_e),w.scissor(he.copy(oe).multiplyScalar(fe).floor())},this.getScissorTest=function(){return we},this.setScissorTest=function(I){w.setScissorTest(we=I)},this.setOpaqueSort=function(I){$=I},this.setTransparentSort=function(I){ie=I},this.getClearColor=function(I){return I.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(I=!0,ee=!0,ce=!0){let _e=0;if(I){let ue=!1;if(N!==null){let Ee=N.texture.format;ue=Ee===Ku||Ee===Ju||Ee===Zu}if(ue){let Ee=N.texture.type,Fe=Ee===pr||Ee===zi||Ee===Lc||Ee===fr||Ee===ju||Ee===qu,de=Ke.getClearColor(),Pe=Ke.getClearAlpha(),Ze=de.r,et=de.g,tt=de.b;Fe?(p[0]=Ze,p[1]=et,p[2]=tt,p[3]=Pe,re.clearBufferuiv(re.COLOR,0,p)):(g[0]=Ze,g[1]=et,g[2]=tt,g[3]=Pe,re.clearBufferiv(re.COLOR,0,g))}else _e|=re.COLOR_BUFFER_BIT}ee&&(_e|=re.DEPTH_BUFFER_BIT),ce&&(_e|=re.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Yi,!1),t.removeEventListener("webglcontextrestored",ia,!1),t.removeEventListener("webglcontextcreationerror",ra,!1),Ye.dispose(),ft.dispose(),j.dispose(),xe.dispose(),Ce.dispose(),He.dispose(),yt.dispose(),ni.dispose(),De.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",gs),Ue.removeEventListener("sessionend",vs),le&&(le.dispose(),le=null),wn.stop()},this.renderBufferDirect=function(I,ee,ce,_e,ue,Ee){ee===null&&(ee=k);let Fe=ue.isMesh&&ue.matrixWorld.determinant()<0,de=(function(bt,Rt,Ft,nt,Je){Rt.isScene!==!0&&(Rt=k),Y.resetTextureUnits();let qn=Rt.fog,Yn=nt.isMeshStandardMaterial?Rt.environment:null,zo=N===null?m.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:mi,Ht=(nt.isMeshStandardMaterial?Ce:xe).get(nt.envMap||Yn),xs=nt.vertexColors===!0&&!!Ft.attributes.color&&Ft.attributes.color.itemSize===4,ys=!!Ft.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),yi=!!Ft.morphAttributes.position,Mi=!!Ft.morphAttributes.normal,Oc=!!Ft.morphAttributes.color,bi=Bi;nt.toneMapped&&(N!==null&&N.isXRRenderTarget!==!0||(bi=m.toneMapping));let Ji=Ft.morphAttributes.position||Ft.morphAttributes.normal||Ft.morphAttributes.color,Ms=Ji!==void 0?Ji.length:0,je=j.get(nt),bs=f.state.lights;if(S===!0&&(W===!0||bt!==F)){let Bt=bt===F&&nt.id===H;ke.setState(nt,bt,Bt)}let Kt=!1;nt.version===je.__version?je.needsLights&&je.lightsStateVersion!==bs.state.version||je.outputColorSpace!==zo||Je.isBatchedMesh&&je.batching===!1?Kt=!0:Je.isBatchedMesh||je.batching!==!0?Je.isInstancedMesh&&je.instancing===!1?Kt=!0:Je.isInstancedMesh||je.instancing!==!0?Je.isSkinnedMesh&&je.skinning===!1?Kt=!0:Je.isSkinnedMesh||je.skinning!==!0?Je.isInstancedMesh&&je.instancingColor===!0&&Je.instanceColor===null||Je.isInstancedMesh&&je.instancingColor===!1&&Je.instanceColor!==null||je.envMap!==Ht||nt.fog===!0&&je.fog!==qn?Kt=!0:je.numClippingPlanes===void 0||je.numClippingPlanes===ke.numPlanes&&je.numIntersection===ke.numIntersection?(je.vertexAlphas!==xs||je.vertexTangents!==ys||je.morphTargets!==yi||je.morphNormals!==Mi||je.morphColors!==Oc||je.toneMapping!==bi||V.isWebGL2===!0&&je.morphTargetsCount!==Ms)&&(Kt=!0):Kt=!0:Kt=!0:Kt=!0:Kt=!0:(Kt=!0,je.__version=nt.version);let ri=je.currentProgram;Kt===!0&&(ri=Nn(nt,Rt,Je));let sa=!1,fn=!1,$t=!1,Mt=ri.getUniforms(),mn=je.uniforms;if(w.useProgram(ri.program)&&(sa=!0,fn=!0,$t=!0),nt.id!==H&&(H=nt.id,fn=!0),sa||F!==bt){Mt.setValue(re,"projectionMatrix",bt.projectionMatrix),Mt.setValue(re,"viewMatrix",bt.matrixWorldInverse);let Bt=Mt.map.cameraPosition;Bt!==void 0&&Bt.setValue(re,B.setFromMatrixPosition(bt.matrixWorld)),V.logarithmicDepthBuffer&&Mt.setValue(re,"logDepthBufFC",2/(Math.log(bt.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Mt.setValue(re,"isOrthographic",bt.isOrthographicCamera===!0),F!==bt&&(F=bt,fn=!0,$t=!0)}if(Je.isSkinnedMesh){Mt.setOptional(re,Je,"bindMatrix"),Mt.setOptional(re,Je,"bindMatrixInverse");let Bt=Je.skeleton;Bt&&(V.floatVertexTextures?(Bt.boneTexture===null&&Bt.computeBoneTexture(),Mt.setValue(re,"boneTexture",Bt.boneTexture,Y)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Je.isBatchedMesh&&(Mt.setOptional(re,Je,"batchingTexture"),Mt.setValue(re,"batchingTexture",Je._matricesTexture,Y));let si=Ft.morphAttributes;(si.position!==void 0||si.normal!==void 0||si.color!==void 0&&V.isWebGL2===!0)&&xi.update(Je,Ft,ri),(fn||je.receiveShadow!==Je.receiveShadow)&&(je.receiveShadow=Je.receiveShadow,Mt.setValue(re,"receiveShadow",Je.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(mn.envMap.value=Ht,mn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),fn&&(Mt.setValue(re,"toneMappingExposure",m.toneMappingExposure),je.needsLights&&(Vt=$t,(Qt=mn).ambientLightColor.needsUpdate=Vt,Qt.lightProbe.needsUpdate=Vt,Qt.directionalLights.needsUpdate=Vt,Qt.directionalLightShadows.needsUpdate=Vt,Qt.pointLights.needsUpdate=Vt,Qt.pointLightShadows.needsUpdate=Vt,Qt.spotLights.needsUpdate=Vt,Qt.spotLightShadows.needsUpdate=Vt,Qt.rectAreaLights.needsUpdate=Vt,Qt.hemisphereLights.needsUpdate=Vt),qn&&nt.fog===!0&&Ie.refreshFogUniforms(mn,qn),Ie.refreshMaterialUniforms(mn,nt,fe,Le,le),ts.upload(re,Cr(je),mn,Y));var Qt,Vt;if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(ts.upload(re,Cr(je),mn,Y),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Mt.setValue(re,"center",Je.center),Mt.setValue(re,"modelViewMatrix",Je.modelViewMatrix),Mt.setValue(re,"normalMatrix",Je.normalMatrix),Mt.setValue(re,"modelMatrix",Je.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Bt=nt.uniformsGroups;for(let En=0,Fo=Bt.length;En<Fo;En++)if(V.isWebGL2){let Ki=Bt[En];ni.update(Ki,ri),ni.bind(Ki,ri)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ri})(I,ee,ce,_e,ue);w.setMaterial(_e,Fe);let Pe=ce.index,Ze=1;if(_e.wireframe===!0){if(Pe=ze.getWireframeAttribute(ce),Pe===void 0)return;Ze=2}let et=ce.drawRange,tt=ce.attributes.position,dt=et.start*Ze,pn=(et.start+et.count)*Ze;Ee!==null&&(dt=Math.max(dt,Ee.start*Ze),pn=Math.min(pn,(Ee.start+Ee.count)*Ze)),Pe!==null?(dt=Math.max(dt,0),pn=Math.min(pn,Pe.count)):tt!=null&&(dt=Math.max(dt,0),pn=Math.min(pn,tt.count));let Jt=pn-dt;if(Jt<0||Jt===1/0)return;let jn;yt.setup(ue,_e,de,ce,Pe);let at=Vn;if(Pe!==null&&(jn=Re.get(Pe),at=qi,at.setIndex(jn)),ue.isMesh)_e.wireframe===!0?(w.setLineWidth(_e.wireframeLinewidth*Z()),at.setMode(re.LINES)):at.setMode(re.TRIANGLES);else if(ue.isLine){let bt=_e.linewidth;bt===void 0&&(bt=1),w.setLineWidth(bt*Z()),ue.isLineSegments?at.setMode(re.LINES):ue.isLineLoop?at.setMode(re.LINE_LOOP):at.setMode(re.LINE_STRIP)}else ue.isPoints?at.setMode(re.POINTS):ue.isSprite&&at.setMode(re.TRIANGLES);if(ue.isBatchedMesh)at.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else if(ue.isInstancedMesh)at.renderInstances(dt,Jt,ue.count);else if(ce.isInstancedBufferGeometry){let bt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Rt=Math.min(ce.instanceCount,bt);at.renderInstances(dt,Jt,Rt)}else at.render(dt,Jt)},this.compile=function(I,ee,ce=null){ce===null&&(ce=I),f=ft.get(ce),f.init(),_.push(f),ce.traverseVisible((function(ue){ue.isLight&&ue.layers.test(ee.layers)&&(f.pushLight(ue),ue.castShadow&&f.pushShadow(ue))})),I!==ce&&I.traverseVisible((function(ue){ue.isLight&&ue.layers.test(ee.layers)&&(f.pushLight(ue),ue.castShadow&&f.pushShadow(ue))})),f.setupLights(m._useLegacyLights);let _e=new Set;return I.traverse((function(ue){let Ee=ue.material;if(Ee)if(Array.isArray(Ee))for(let Fe=0;Fe<Ee.length;Fe++){let de=Ee[Fe];ii(de,ce,ue),_e.add(de)}else ii(Ee,ce,ue),_e.add(Ee)})),_.pop(),f=null,_e},this.compileAsync=function(I,ee,ce=null){let _e=this.compile(I,ee,ce);return new Promise((ue=>{function Ee(){_e.forEach((function(Fe){j.get(Fe).currentProgram.isReady()&&_e.delete(Fe)})),_e.size!==0?setTimeout(Ee,10):ue(I)}pe.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)}))};let Er=null;function gs(){wn.stop()}function vs(){wn.start()}let wn=new rd;function _s(I,ee,ce,_e){if(I.visible===!1)return;if(I.layers.test(ee.layers)){if(I.isGroup)ce=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ee);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||E.intersectsSprite(I)){_e&&B.setFromMatrixPosition(I.matrixWorld).applyMatrix4(z);let Ee=He.update(I),Fe=I.material;Fe.visible&&x.push(I,Ee,Fe,ce,B.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||E.intersectsObject(I))){let Ee=He.update(I),Fe=I.material;if(_e&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),B.copy(I.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),B.copy(Ee.boundingSphere.center)),B.applyMatrix4(I.matrixWorld).applyMatrix4(z)),Array.isArray(Fe)){let de=Ee.groups;for(let Pe=0,Ze=de.length;Pe<Ze;Pe++){let et=de[Pe],tt=Fe[et.materialIndex];tt&&tt.visible&&x.push(I,Ee,tt,ce,B.z,et)}}else Fe.visible&&x.push(I,Ee,Fe,ce,B.z,null)}}let ue=I.children;for(let Ee=0,Fe=ue.length;Ee<Fe;Ee++)_s(ue[Ee],ee,ce,_e)}function Ar(I,ee,ce,_e){let ue=I.opaque,Ee=I.transmissive,Fe=I.transparent;f.setupLightsView(ce),S===!0&&ke.setGlobalState(m.clippingPlanes,ce),Ee.length>0&&(function(de,Pe,Ze,et){if((Ze.isScene===!0?Ze.overrideMaterial:null)!==null)return;let dt=V.isWebGL2;le===null&&(le=new gi(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")?_r:pr,minFilter:vr,samples:dt?4:0})),m.getDrawingBufferSize(te),dt?le.setSize(te.x,te.y):le.setSize(Fl(te.x),Fl(te.y));let pn=m.getRenderTarget();m.setRenderTarget(le),m.getClearColor(ne),J=m.getClearAlpha(),J<1&&m.setClearColor(16777215,.5),m.clear();let Jt=m.toneMapping;m.toneMapping=Bi,Xn(de,Ze,et),Y.updateMultisampleRenderTarget(le),Y.updateRenderTargetMipmap(le);let jn=!1;for(let at=0,bt=Pe.length;at<bt;at++){let Rt=Pe[at],Ft=Rt.object,nt=Rt.geometry,Je=Rt.material,qn=Rt.group;if(Je.side===2&&Ft.layers.test(et.layers)){let Yn=Je.side;Je.side=Yt,Je.needsUpdate=!0,Zi(Ft,Ze,et,nt,Je,qn),Je.side=Yn,Je.needsUpdate=!0,jn=!0}}jn===!0&&(Y.updateMultisampleRenderTarget(le),Y.updateRenderTargetMipmap(le)),m.setRenderTarget(pn),m.setClearColor(ne,J),m.toneMapping=Jt})(ue,Ee,ee,ce),_e&&w.viewport(X.copy(_e)),ue.length>0&&Xn(ue,ee,ce),Ee.length>0&&Xn(Ee,ee,ce),Fe.length>0&&Xn(Fe,ee,ce),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Xn(I,ee,ce){let _e=ee.isScene===!0?ee.overrideMaterial:null;for(let ue=0,Ee=I.length;ue<Ee;ue++){let Fe=I[ue],de=Fe.object,Pe=Fe.geometry,Ze=_e===null?Fe.material:_e,et=Fe.group;de.layers.test(ce.layers)&&Zi(de,ee,ce,Pe,Ze,et)}}function Zi(I,ee,ce,_e,ue,Ee){I.onBeforeRender(m,ee,ce,_e,ue,Ee),I.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ue.onBeforeRender(m,ee,ce,_e,I,Ee),ue.transparent===!0&&ue.side===2&&ue.forceSinglePass===!1?(ue.side=Yt,ue.needsUpdate=!0,m.renderBufferDirect(ce,ee,_e,ue,I,Ee),ue.side=ki,ue.needsUpdate=!0,m.renderBufferDirect(ce,ee,_e,ue,I,Ee),ue.side=2):m.renderBufferDirect(ce,ee,_e,ue,I,Ee),I.onAfterRender(m,ee,ce,_e,ue,Ee)}function Nn(I,ee,ce){ee.isScene!==!0&&(ee=k);let _e=j.get(I),ue=f.state.lights,Ee=f.state.shadowsArray,Fe=ue.state.version,de=De.getParameters(I,ue.state,Ee,ee,ce),Pe=De.getProgramCacheKey(de),Ze=_e.programs;_e.environment=I.isMeshStandardMaterial?ee.environment:null,_e.fog=ee.fog,_e.envMap=(I.isMeshStandardMaterial?Ce:xe).get(I.envMap||_e.environment),Ze===void 0&&(I.addEventListener("dispose",zt),Ze=new Map,_e.programs=Ze);let et=Ze.get(Pe);if(et!==void 0){if(_e.currentProgram===et&&_e.lightsStateVersion===Fe)return Oo(I,de),et}else de.uniforms=De.getUniforms(I),I.onBuild(ce,de,m),I.onBeforeCompile(de,m),et=De.acquireProgram(de,Pe),Ze.set(Pe,et),_e.uniforms=de.uniforms;let tt=_e.uniforms;return(I.isShaderMaterial||I.isRawShaderMaterial)&&I.clipping!==!0||(tt.clippingPlanes=ke.uniform),Oo(I,de),_e.needsLights=(function(dt){return dt.isMeshLambertMaterial||dt.isMeshToonMaterial||dt.isMeshPhongMaterial||dt.isMeshStandardMaterial||dt.isShadowMaterial||dt.isShaderMaterial&&dt.lights===!0})(I),_e.lightsStateVersion=Fe,_e.needsLights&&(tt.ambientLightColor.value=ue.state.ambient,tt.lightProbe.value=ue.state.probe,tt.directionalLights.value=ue.state.directional,tt.directionalLightShadows.value=ue.state.directionalShadow,tt.spotLights.value=ue.state.spot,tt.spotLightShadows.value=ue.state.spotShadow,tt.rectAreaLights.value=ue.state.rectArea,tt.ltc_1.value=ue.state.rectAreaLTC1,tt.ltc_2.value=ue.state.rectAreaLTC2,tt.pointLights.value=ue.state.point,tt.pointLightShadows.value=ue.state.pointShadow,tt.hemisphereLights.value=ue.state.hemi,tt.directionalShadowMap.value=ue.state.directionalShadowMap,tt.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,tt.spotShadowMap.value=ue.state.spotShadowMap,tt.spotLightMatrix.value=ue.state.spotLightMatrix,tt.spotLightMap.value=ue.state.spotLightMap,tt.pointShadowMap.value=ue.state.pointShadowMap,tt.pointShadowMatrix.value=ue.state.pointShadowMatrix),_e.currentProgram=et,_e.uniformsList=null,et}function Cr(I){if(I.uniformsList===null){let ee=I.currentProgram.getUniforms();I.uniformsList=ts.seqWithValue(ee.seq,I.uniforms)}return I.uniformsList}function Oo(I,ee){let ce=j.get(I);ce.outputColorSpace=ee.outputColorSpace,ce.batching=ee.batching,ce.instancing=ee.instancing,ce.instancingColor=ee.instancingColor,ce.skinning=ee.skinning,ce.morphTargets=ee.morphTargets,ce.morphNormals=ee.morphNormals,ce.morphColors=ee.morphColors,ce.morphTargetsCount=ee.morphTargetsCount,ce.numClippingPlanes=ee.numClippingPlanes,ce.numIntersection=ee.numClipIntersection,ce.vertexAlphas=ee.vertexAlphas,ce.vertexTangents=ee.vertexTangents,ce.toneMapping=ee.toneMapping}wn.setAnimationLoop((function(I){Er&&Er(I)})),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(I){Er=I,Ue.setAnimationLoop(I),I===null?wn.stop():wn.start()},Ue.addEventListener("sessionstart",gs),Ue.addEventListener("sessionend",vs),this.render=function(I,ee){if(ee!==void 0&&ee.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(ee),ee=Ue.getCamera()),I.isScene===!0&&I.onBeforeRender(m,I,ee,N),f=ft.get(I,_.length),f.init(),_.push(f),z.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),E.setFromProjectionMatrix(z),W=this.localClippingEnabled,S=ke.init(this.clippingPlanes,W),x=Ye.get(I,y.length),x.init(),y.push(x),_s(I,ee,0,m.sortObjects),x.finish(),m.sortObjects===!0&&x.sort($,ie),this.info.render.frame++,S===!0&&ke.beginShadows();let ce=f.state.shadowsArray;if(Qe.render(ce,I,ee),S===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ke.render(x,I),f.setupLights(m._useLegacyLights),ee.isArrayCamera){let _e=ee.cameras;for(let ue=0,Ee=_e.length;ue<Ee;ue++){let Fe=_e[ue];Ar(x,I,Fe,Fe.viewport)}}else Ar(x,I,ee);N!==null&&(Y.updateMultisampleRenderTarget(N),Y.updateRenderTargetMipmap(N)),I.isScene===!0&&I.onAfterRender(m,I,ee),yt.resetDefaultState(),H=-1,F=null,_.pop(),f=_.length>0?_[_.length-1]:null,y.pop(),x=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(I,ee,ce){j.get(I.texture).__webglTexture=ee,j.get(I.depthTexture).__webglTexture=ce;let _e=j.get(I);_e.__hasExternalTextures=!0,_e.__hasExternalTextures&&(_e.__autoAllocateDepthBuffer=ce===void 0,_e.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),_e.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,ee){let ce=j.get(I);ce.__webglFramebuffer=ee,ce.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(I,ee=0,ce=0){N=I,L=ee,P=ce;let _e=!0,ue=null,Ee=!1,Fe=!1;if(I){let de=j.get(I);de.__useDefaultFramebuffer!==void 0?(w.bindFramebuffer(re.FRAMEBUFFER,null),_e=!1):de.__webglFramebuffer===void 0?Y.setupRenderTarget(I):de.__hasExternalTextures&&Y.rebindTextures(I,j.get(I.texture).__webglTexture,j.get(I.depthTexture).__webglTexture);let Pe=I.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Fe=!0);let Ze=j.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(ue=Array.isArray(Ze[ee])?Ze[ee][ce]:Ze[ee],Ee=!0):ue=V.isWebGL2&&I.samples>0&&Y.useMultisampledRTT(I)===!1?j.get(I).__webglMultisampledFramebuffer:Array.isArray(Ze)?Ze[ce]:Ze,X.copy(I.viewport),he.copy(I.scissor),O=I.scissorTest}else X.copy(K).multiplyScalar(fe).floor(),he.copy(oe).multiplyScalar(fe).floor(),O=we;if(w.bindFramebuffer(re.FRAMEBUFFER,ue)&&V.drawBuffers&&_e&&w.drawBuffers(I,ue),w.viewport(X),w.scissor(he),w.setScissorTest(O),Ee){let de=j.get(I.texture);re.framebufferTexture2D(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_CUBE_MAP_POSITIVE_X+ee,de.__webglTexture,ce)}else if(Fe){let de=j.get(I.texture),Pe=ee||0;re.framebufferTextureLayer(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,de.__webglTexture,ce||0,Pe)}H=-1},this.readRenderTargetPixels=function(I,ee,ce,_e,ue,Ee,Fe){if(!I||!I.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=j.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(de=de[Fe]),de){w.bindFramebuffer(re.FRAMEBUFFER,de);try{let Pe=I.texture,Ze=Pe.format,et=Pe.type;if(Ze!==yn&&Ut.convert(Ze)!==re.getParameter(re.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let tt=et===_r&&(pe.has("EXT_color_buffer_half_float")||V.isWebGL2&&pe.has("EXT_color_buffer_float"));if(!(et===pr||Ut.convert(et)===re.getParameter(re.IMPLEMENTATION_COLOR_READ_TYPE)||et===Fi&&(V.isWebGL2||pe.has("OES_texture_float")||pe.has("WEBGL_color_buffer_float"))||tt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ee>=0&&ee<=I.width-_e&&ce>=0&&ce<=I.height-ue&&re.readPixels(ee,ce,_e,ue,Ut.convert(Ze),Ut.convert(et),Ee)}finally{let Pe=N!==null?j.get(N).__webglFramebuffer:null;w.bindFramebuffer(re.FRAMEBUFFER,Pe)}}},this.copyFramebufferToTexture=function(I,ee,ce=0){let _e=Math.pow(2,-ce),ue=Math.floor(ee.image.width*_e),Ee=Math.floor(ee.image.height*_e);Y.setTexture2D(ee,0),re.copyTexSubImage2D(re.TEXTURE_2D,ce,0,0,I.x,I.y,ue,Ee),w.unbindTexture()},this.copyTextureToTexture=function(I,ee,ce,_e=0){let ue=ee.image.width,Ee=ee.image.height,Fe=Ut.convert(ce.format),de=Ut.convert(ce.type);Y.setTexture2D(ce,0),re.pixelStorei(re.UNPACK_FLIP_Y_WEBGL,ce.flipY),re.pixelStorei(re.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),re.pixelStorei(re.UNPACK_ALIGNMENT,ce.unpackAlignment),ee.isDataTexture?re.texSubImage2D(re.TEXTURE_2D,_e,I.x,I.y,ue,Ee,Fe,de,ee.image.data):ee.isCompressedTexture?re.compressedTexSubImage2D(re.TEXTURE_2D,_e,I.x,I.y,ee.mipmaps[0].width,ee.mipmaps[0].height,Fe,ee.mipmaps[0].data):re.texSubImage2D(re.TEXTURE_2D,_e,I.x,I.y,Fe,de,ee.image),_e===0&&ce.generateMipmaps&&re.generateMipmap(re.TEXTURE_2D),w.unbindTexture()},this.copyTextureToTexture3D=function(I,ee,ce,_e,ue=0){if(m.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Ee=I.max.x-I.min.x+1,Fe=I.max.y-I.min.y+1,de=I.max.z-I.min.z+1,Pe=Ut.convert(_e.format),Ze=Ut.convert(_e.type),et;if(_e.isData3DTexture)Y.setTexture3D(_e,0),et=re.TEXTURE_3D;else{if(!_e.isDataArrayTexture&&!_e.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");Y.setTexture2DArray(_e,0),et=re.TEXTURE_2D_ARRAY}re.pixelStorei(re.UNPACK_FLIP_Y_WEBGL,_e.flipY),re.pixelStorei(re.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_e.premultiplyAlpha),re.pixelStorei(re.UNPACK_ALIGNMENT,_e.unpackAlignment);let tt=re.getParameter(re.UNPACK_ROW_LENGTH),dt=re.getParameter(re.UNPACK_IMAGE_HEIGHT),pn=re.getParameter(re.UNPACK_SKIP_PIXELS),Jt=re.getParameter(re.UNPACK_SKIP_ROWS),jn=re.getParameter(re.UNPACK_SKIP_IMAGES),at=ce.isCompressedTexture?ce.mipmaps[ue]:ce.image;re.pixelStorei(re.UNPACK_ROW_LENGTH,at.width),re.pixelStorei(re.UNPACK_IMAGE_HEIGHT,at.height),re.pixelStorei(re.UNPACK_SKIP_PIXELS,I.min.x),re.pixelStorei(re.UNPACK_SKIP_ROWS,I.min.y),re.pixelStorei(re.UNPACK_SKIP_IMAGES,I.min.z),ce.isDataTexture||ce.isData3DTexture?re.texSubImage3D(et,ue,ee.x,ee.y,ee.z,Ee,Fe,de,Pe,Ze,at.data):ce.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),re.compressedTexSubImage3D(et,ue,ee.x,ee.y,ee.z,Ee,Fe,de,Pe,at.data)):re.texSubImage3D(et,ue,ee.x,ee.y,ee.z,Ee,Fe,de,Pe,Ze,at),re.pixelStorei(re.UNPACK_ROW_LENGTH,tt),re.pixelStorei(re.UNPACK_IMAGE_HEIGHT,dt),re.pixelStorei(re.UNPACK_SKIP_PIXELS,pn),re.pixelStorei(re.UNPACK_SKIP_ROWS,Jt),re.pixelStorei(re.UNPACK_SKIP_IMAGES,jn),ue===0&&_e.generateMipmaps&&re.generateMipmap(et),w.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?Y.setTextureCube(I,0):I.isData3DTexture?Y.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Y.setTexture2DArray(I,0):Y.setTexture2D(I,0),w.unbindTexture()},this.resetState=function(){L=0,P=0,N=null,w.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ic?"display-p3":"srgb",t.unpackColorSpace=ot.workingColorSpace===Io?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Pt?gr:Qu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===gr?Pt:mi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ql=class extends js{};Ql.prototype.isWebGL1Renderer=!0;var fo=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var $f=new U;var Qf=new U,em=new U,tm=new U,nm=new be,im=new be,rm=new qe,sm=new U,am=new U,om=new U,lm=new be,cm=new be,hm=new be;var um=new U,dm=new U;var pm=new U,fm=new _t,mm=new _t,gm=new U,vm=new qe,_m=new U,xm=new Tn,ym=new qe,Mm=new xr;var ls=class extends Mn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bm=new qe,Sm=new qe;var _i=class extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new qe,Pu=new qe,Ga=[],Lu=new Sn,If=new qe,Os=new xt,zs=new Tn,mo=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,If)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Lu.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(Lu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),zs.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Os.geometry=this.geometry,Os.material=this.material,Os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,$r),Pu.multiplyMatrices(n,$r),Os.matrixWorld=Pu,Os.raycast(e,Ga);for(let a=0,o=Ga.length;a<o;a++){let l=Ga[a];l.instanceId=s,l.object=this,t.push(l)}Ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ec=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var Tm=new qe,wm=new qe,Em=new qe,Am=new qe,Cm=new Vi,Rm=new Sn,Pm=new Tn,Lm=new U,Im=new ec,Um=new xt;var Nm=new U,Dm=new U,Om=new qe,zm=new xr,Fm=new Tn;var Bm=new U,Gm=new U;var qs=class extends vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Iu=new qe,tc=new xr,ka=new Tn,Ha=new U,Ys=class extends Zt{constructor(e=new lt,t=new qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(i),ka.radius+=s,e.ray.intersectsSphere(ka)===!1)return;Iu.copy(i).invert(),tc.copy(e.ray).applyMatrix4(Iu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);d<u;d++){let p=c.getX(d);Ha.fromBufferAttribute(h,p),Uu(Ha,p,l,i,e,t,this)}else for(let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);d<u;d++)Ha.fromBufferAttribute(h,d),Uu(Ha,d,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Uu(r,e,t,n,i,s,a){let o=tc.distanceSqToPoint(r);if(o<t){let l=new U;tc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Zs=class extends Mn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new be:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,i=[],s=[],a=[],o=new U,l=new qe;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Dt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Dt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Js=class extends Ln{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new be,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nc=class extends Js{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,i(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Va=new U,wl=new Nc,El=new Nc,Al=new Nc,ic=class extends Ln{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Va.subVectors(i[0],i[1]).add(i[0]),o=Va);let d=i[c%s],u=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Va.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(l),p);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),wl.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,g,x,f),El.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,g,x,f),Al.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,g,x,f)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),El.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),Al.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return n.set(wl.calc(h),El.calc(h),Al.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nu(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Gs(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function ks(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var go=class extends Ln{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,i.x,s.x,a.x,o.x),ks(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends Ln{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ks(e,i.x,s.x,a.x,o.x),ks(e,i.y,s.y,a.y,o.y),ks(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vo=class extends Ln{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Ln{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Ln{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Gs(e,i.x,s.x,a.x),Gs(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends Ln{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Gs(e,i.x,s.x,a.x),Gs(e,i.y,s.y,a.y),Gs(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Nu(o,l.x,c.x,h.x,d.x),Nu(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},Mo=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:ic,CubicBezierCurve:go,CubicBezierCurve3:rc,EllipseCurve:Js,LineCurve:vo,LineCurve3:sc,QuadraticBezierCurve:_o,QuadraticBezierCurve3:xo,SplineCurve:yo}),ac=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Mo[i.type]().fromJSON(i))}return this}},yr=class extends ac{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vo(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new _o(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new go(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Js(e,t,n,i,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cs=class r extends lt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Dt(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new U,u=new be,p=new U,g=new U,x=new U,f=0,y=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,p.x=1*y,p.y=-f,p.z=0*y,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:f=e[_+1].x-e[_].x,y=e[_+1].y-e[_].y,p.x=1*y,p.y=-f,p.z=0*y,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let _=0;_<=t;_++){let m=n+_*h*i,T=Math.sin(m),L=Math.cos(m);for(let P=0;P<=e.length-1;P++){d.x=e[P].x*T,d.y=e[P].y,d.z=e[P].x*L,a.push(d.x,d.y,d.z),u.x=_/t,u.y=P/(e.length-1),o.push(u.x,u.y);let N=l[3*P+0]*T,H=l[3*P+1],F=l[3*P+0]*L;c.push(N,H,F)}}for(let _=0;_<t;_++)for(let m=0;m<e.length-1;m++){let T=m+_*e.length,L=T,P=T+e.length,N=T+e.length+1,H=T+1;s.push(L,P,H),s.push(N,H,P)}this.setIndex(s),this.setAttribute("position",new Ve(a,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},oc=class r extends cs{constructor(e=1,t=1,n=4,i=8){let s=new yr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},lc=class r extends lt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new U,h=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hs=class r extends lt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],p=[],g=0,x=[],f=n/2,y=0;function _(m){let T=g,L=new be,P=new U,N=0,H=m===!0?e:t,F=m===!0?1:-1;for(let he=1;he<=i;he++)d.push(0,f*F,0),u.push(0,F,0),p.push(.5,.5),g++;let X=g;for(let he=0;he<=i;he++){let O=he/i*l+o,ne=Math.cos(O),J=Math.sin(O);P.x=H*J,P.y=f*F,P.z=H*ne,d.push(P.x,P.y,P.z),u.push(0,F,0),L.x=.5*ne+.5,L.y=.5*J*F+.5,p.push(L.x,L.y),g++}for(let he=0;he<i;he++){let O=T+he,ne=X+he;m===!0?h.push(ne,ne+1,O):h.push(ne+1,ne,O),N+=3}c.addGroup(y,N,m===!0?1:2),y+=N}(function(){let m=new U,T=new U,L=0,P=(t-e)/n;for(let N=0;N<=s;N++){let H=[],F=N/s,X=F*(t-e)+e;for(let he=0;he<=i;he++){let O=he/i,ne=O*l+o,J=Math.sin(ne),me=Math.cos(ne);T.x=X*J,T.y=-F*n+f,T.z=X*me,d.push(T.x,T.y,T.z),m.set(J,P,me).normalize(),u.push(m.x,m.y,m.z),p.push(O,1-F),H.push(g++)}x.push(H)}for(let N=0;N<i;N++)for(let H=0;H<s;H++){let F=x[H][N],X=x[H+1][N],he=x[H+1][N+1],O=x[H][N+1];h.push(F,X,O),h.push(X,he,O),L+=6}c.addGroup(y,L,0),y+=L})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dn=class r extends hs{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mr=class r extends lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(u,p,g,x){let f=x+1,y=[];for(let _=0;_<=f;_++){y[_]=[];let m=u.clone().lerp(g,_/f),T=p.clone().lerp(g,_/f),L=f-_;for(let P=0;P<=L;P++)y[_][P]=P===0&&_===f?m:m.clone().lerp(T,P/L)}for(let _=0;_<f;_++)for(let m=0;m<2*(f-_)-1;m++){let T=Math.floor(m/2);m%2==0?(l(y[_][T+1]),l(y[_+1][T]),l(y[_][T])):(l(y[_][T+1]),l(y[_+1][T+1]),l(y[_+1][T]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let g=3*u;p.x=e[g+0],p.y=e[g+1],p.z=e[g+2]}function h(u,p,g,x){x<0&&u.x===1&&(a[p]=u.x-1),g.x===0&&g.z===0&&(a[p]=x/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new U,g=new U,x=new U;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],g),c(t[f+2],x),o(p,g,x,u)})(i),(function(u){let p=new U;for(let g=0;g<s.length;g+=3)p.x=s[g+0],p.y=s[g+1],p.z=s[g+2],p.normalize().multiplyScalar(u),s[g+0]=p.x,s[g+1]=p.y,s[g+2]=p.z})(n),(function(){let u=new U;for(let g=0;g<s.length;g+=3){u.x=s[g+0],u.y=s[g+1],u.z=s[g+2];let x=d(u)/2/Math.PI+.5,f=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(x,1-f)}var p;(function(){let g=new U,x=new U,f=new U,y=new U,_=new be,m=new be,T=new be;for(let L=0,P=0;L<s.length;L+=9,P+=6){g.set(s[L+0],s[L+1],s[L+2]),x.set(s[L+3],s[L+4],s[L+5]),f.set(s[L+6],s[L+7],s[L+8]),_.set(a[P+0],a[P+1]),m.set(a[P+2],a[P+3]),T.set(a[P+4],a[P+5]),y.copy(g).add(x).add(f).divideScalar(3);let N=d(y);h(_,P+0,g,N),h(m,P+2,x,N),h(T,P+4,f,N)}})(),(function(){for(let g=0;g<a.length;g+=6){let x=a[g+0],f=a[g+2],y=a[g+4],_=Math.max(x,f,y),m=Math.min(x,f,y);_>.9&&m<.1&&(x<.2&&(a[g+0]+=1),f<.2&&(a[g+2]+=1),y<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(s.slice(),3)),this.setAttribute("uv",new Ve(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},cc=class r extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Wa=new U,Xa=new U,Cl=new U,ja=new dr,hc=class extends lt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Ja*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:f,c:y}=ja;if(x.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),ja.getNormal(Cl),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,d[2]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let _=0;_<3;_++){let m=(_+1)%3,T=d[_],L=d[m],P=ja[h[_]],N=ja[h[m]],H=`${T}_${L}`,F=`${L}_${T}`;F in u&&u[F]?(Cl.dot(u[F].normal)<=s&&(p.push(P.x,P.y,P.z),p.push(N.x,N.y,N.z)),u[F]=null):H in u||(u[H]={index0:c[_],index1:c[m],normal:Cl.clone()})}}for(let g in u)if(u[g]){let{index0:x,index1:f}=u[g];Wa.fromBufferAttribute(o,x),Xa.fromBufferAttribute(o,f),p.push(Wa.x,Wa.y,Wa.z),p.push(Xa.x,Xa.y,Xa.z)}this.setAttribute("position",new Ve(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ei=class extends yr{constructor(e){super(e),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new yr().fromJSON(i))}return this}},Uf=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Du(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(n&&(s=(function(g,x,f,y){let _=[],m,T,L,P,N;for(m=0,T=x.length;m<T;m++)L=x[m]*y,P=m<T-1?x[m+1]*y:g.length,N=Du(g,L,P,y,!1),N===N.next&&(N.steiner=!0),_.push(kf(N));for(_.sort(Ff),m=0;m<_.length;m++)f=Bf(_[m],f);return f})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let g=t;g<i;g+=t)d=r[g],u=r[g+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ks(s,a,t,o,l,p,0),a};function Du(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=Ou(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=Ou(s,r[s],r[s+1],a);return a&&No(a,a.next)&&(Qs(a),a=a.next),a}function br(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!No(n,n.next)&&vt(n.prev,n,n.next)!==0)n=n.next;else{if(Qs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Ks(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let g=h;do g.z===0&&(g.z=uc(g.x,g.y,d,u,p)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,(function(x){let f,y,_,m,T,L,P,N,H=1;do{for(y=x,x=null,T=null,L=0;y;){for(L++,_=y,P=0,f=0;f<H&&(P++,_=_.nextZ,_);f++);for(N=H;P>0||N>0&&_;)P!==0&&(N===0||!_||y.z<=_.z)?(m=y,y=y.nextZ,P--):(m=_,_=_.nextZ,N--),T?T.nextZ=m:x=m,m.prevZ=T,T=m;y=_}T.nextZ=null,H*=2}while(L>1)})(g)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Df(r,n,i,s):Nf(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Qs(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Ks(r=Of(br(r),e,t),e,t,n,i,s,2):a===2&&zf(r,e,t,n,i,s):Ks(br(r),e,t,n,i,s,1);break}}function Nf(r){let e=r.prev,t=r,n=r.next;if(vt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=i>s?i>a?i:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Qr(i,o,s,l,a,c,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Df(r,e,t,n){let i=r.prev,s=r,a=r.next;if(vt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,x=o>l?o>c?o:c:l>c?l:c,f=h>d?h>u?h:u:d>u?d:u,y=uc(p,g,e,t,n),_=uc(x,f,e,t,n),m=r.prevZ,T=r.nextZ;for(;m&&m.z>=y&&T&&T.z<=_;){if(m.x>=p&&m.x<=x&&m.y>=g&&m.y<=f&&m!==i&&m!==a&&Qr(o,h,l,d,c,u,m.x,m.y)&&vt(m.prev,m,m.next)>=0||(m=m.prevZ,T.x>=p&&T.x<=x&&T.y>=g&&T.y<=f&&T!==i&&T!==a&&Qr(o,h,l,d,c,u,T.x,T.y)&&vt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;m&&m.z>=y;){if(m.x>=p&&m.x<=x&&m.y>=g&&m.y<=f&&m!==i&&m!==a&&Qr(o,h,l,d,c,u,m.x,m.y)&&vt(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;T&&T.z<=_;){if(T.x>=p&&T.x<=x&&T.y>=g&&T.y<=f&&T!==i&&T!==a&&Qr(o,h,l,d,c,u,T.x,T.y)&&vt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Of(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!No(i,s)&&hd(i,n,n.next,s)&&$s(i,s)&&$s(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Qs(n),Qs(n.next),n=r=s),n=n.next}while(n!==r);return br(n)}function zf(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hf(a,o)){let l=ud(a,o);return a=br(a,a.next),l=br(l,l.next),Ks(a,e,t,n,i,s,0),void Ks(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Ff(r,e){return r.x-e.x}function Bf(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,a=o.x<o.next.x?o:o.next,f===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,g,x=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&Qr(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(c-o.x),$s(o,i)&&(g<x||g===x&&(o.x>a.x||o.x===a.x&&Gf(a,o)))&&(a=o,x=g)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=ud(t,r);return br(n,n.next),br(t,t.next)}function Gf(r,e){return vt(r.prev,r,e.prev)<0&&vt(e.next,r,r.next)<0}function uc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function kf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Qr(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Hf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&hd(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&($s(r,e)&&$s(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(vt(r.prev,r,e.prev)||vt(r,e.prev,e))||No(r,e)&&vt(r.prev,r,r.next)>0&&vt(e.prev,e,e.next)>0)}function vt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function No(r,e){return r.x===e.x&&r.y===e.y}function hd(r,e,t,n){let i=Ya(vt(r,e,t)),s=Ya(vt(r,e,n)),a=Ya(vt(t,n,r)),o=Ya(vt(t,n,e));return i!==s&&a!==o||!(i!==0||!qa(r,t,e))||!(s!==0||!qa(r,n,e))||!(a!==0||!qa(t,r,n))||!(o!==0||!qa(t,e,n))}function qa(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ya(r){return r>0?1:r<0?-1:0}function $s(r,e){return vt(r.prev,r,r.next)<0?vt(r,e,r.next)>=0&&vt(r,r.prev,e)>=0:vt(r,e,r.prev)<0||vt(r,r.next,e)<0}function ud(r,e){let t=new dc(r.i,r.x,r.y),n=new dc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ou(r,e,t,n){let i=new dc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function dc(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Gi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];zu(e),Fu(n,e);let a=e.length;t.forEach(zu);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Fu(n,t[l]);let o=Uf(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function zu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Fu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Xi=class r extends lt{constructor(e=new ei([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Vf,m,T,L,P,N,H=!1;y&&(m=y.getSpacedPoints(h),H=!0,u=!1,T=y.computeFrenetFrames(h,!1),L=new U,P=new U,N=new U),u||(f=0,p=0,g=0,x=0);let F=o.extractPoints(c),X=F.shape,he=F.holes;if(!Gi.isClockWise(X)){X=X.reverse();for(let B=0,k=he.length;B<k;B++){let Z=he[B];Gi.isClockWise(Z)&&(he[B]=Z.reverse())}}let O=Gi.triangulateShape(X,he),ne=X;for(let B=0,k=he.length;B<k;B++){let Z=he[B];X=X.concat(Z)}function J(B,k,Z){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(k,Z)}let me=X.length,Le=O.length;function fe(B,k,Z){let pe,V,w,ge=B.x-k.x,j=B.y-k.y,Y=Z.x-B.x,xe=Z.y-B.y,Ce=ge*ge+j*j,Re=ge*xe-j*Y;if(Math.abs(Re)>Number.EPSILON){let ze=Math.sqrt(Ce),He=Math.sqrt(Y*Y+xe*xe),De=k.x-j/ze,Ie=k.y+ge/ze,Ye=((Z.x-xe/He-De)*xe-(Z.y+Y/He-Ie)*Y)/(ge*xe-j*Y);pe=De+ge*Ye-B.x,V=Ie+j*Ye-B.y;let ft=pe*pe+V*V;if(ft<=2)return new be(pe,V);w=Math.sqrt(ft/2)}else{let ze=!1;ge>Number.EPSILON?Y>Number.EPSILON&&(ze=!0):ge<-Number.EPSILON?Y<-Number.EPSILON&&(ze=!0):Math.sign(j)===Math.sign(xe)&&(ze=!0),ze?(pe=-j,V=ge,w=Math.sqrt(Ce)):(pe=ge,V=j,w=Math.sqrt(Ce/2))}return new be(pe/w,V/w)}let $=[];for(let B=0,k=ne.length,Z=k-1,pe=B+1;B<k;B++,Z++,pe++)Z===k&&(Z=0),pe===k&&(pe=0),$[B]=fe(ne[B],ne[Z],ne[pe]);let ie=[],K,oe=$.concat();for(let B=0,k=he.length;B<k;B++){let Z=he[B];K=[];for(let pe=0,V=Z.length,w=V-1,ge=pe+1;pe<V;pe++,w++,ge++)w===V&&(w=0),ge===V&&(ge=0),K[pe]=fe(Z[pe],Z[w],Z[ge]);ie.push(K),oe=oe.concat(K)}for(let B=0;B<f;B++){let k=B/f,Z=p*Math.cos(k*Math.PI/2),pe=g*Math.sin(k*Math.PI/2)+x;for(let V=0,w=ne.length;V<w;V++){let ge=J(ne[V],$[V],pe);S(ge.x,ge.y,-Z)}for(let V=0,w=he.length;V<w;V++){let ge=he[V];K=ie[V];for(let j=0,Y=ge.length;j<Y;j++){let xe=J(ge[j],K[j],pe);S(xe.x,xe.y,-Z)}}}let we=g+x;for(let B=0;B<me;B++){let k=u?J(X[B],oe[B],we):X[B];H?(P.copy(T.normals[0]).multiplyScalar(k.x),L.copy(T.binormals[0]).multiplyScalar(k.y),N.copy(m[0]).add(P).add(L),S(N.x,N.y,N.z)):S(k.x,k.y,0)}for(let B=1;B<=h;B++)for(let k=0;k<me;k++){let Z=u?J(X[k],oe[k],we):X[k];H?(P.copy(T.normals[B]).multiplyScalar(Z.x),L.copy(T.binormals[B]).multiplyScalar(Z.y),N.copy(m[B]).add(P).add(L),S(N.x,N.y,N.z)):S(Z.x,Z.y,d/h*B)}for(let B=f-1;B>=0;B--){let k=B/f,Z=p*Math.cos(k*Math.PI/2),pe=g*Math.sin(k*Math.PI/2)+x;for(let V=0,w=ne.length;V<w;V++){let ge=J(ne[V],$[V],pe);S(ge.x,ge.y,d+Z)}for(let V=0,w=he.length;V<w;V++){let ge=he[V];K=ie[V];for(let j=0,Y=ge.length;j<Y;j++){let xe=J(ge[j],K[j],pe);H?S(xe.x,xe.y+m[h-1].y,m[h-1].x+Z):S(xe.x,xe.y,d+Z)}}}function E(B,k){let Z=B.length;for(;--Z>=0;){let pe=Z,V=Z-1;V<0&&(V=B.length-1);for(let w=0,ge=h+2*f;w<ge;w++){let j=me*w,Y=me*(w+1);le(k+pe+j,k+V+j,k+V+Y,k+pe+Y)}}}function S(B,k,Z){l.push(B),l.push(k),l.push(Z)}function W(B,k,Z){z(B),z(k),z(Z);let pe=i.length/3,V=_.generateTopUV(n,i,pe-3,pe-2,pe-1);te(V[0]),te(V[1]),te(V[2])}function le(B,k,Z,pe){z(B),z(k),z(pe),z(k),z(Z),z(pe);let V=i.length/3,w=_.generateSideWallUV(n,i,V-6,V-3,V-2,V-1);te(w[0]),te(w[1]),te(w[3]),te(w[1]),te(w[2]),te(w[3])}function z(B){i.push(l[3*B+0]),i.push(l[3*B+1]),i.push(l[3*B+2])}function te(B){s.push(B.x),s.push(B.y)}(function(){let B=i.length/3;if(u){let k=0,Z=me*k;for(let pe=0;pe<Le;pe++){let V=O[pe];W(V[2]+Z,V[1]+Z,V[0]+Z)}k=h+2*f,Z=me*k;for(let pe=0;pe<Le;pe++){let V=O[pe];W(V[0]+Z,V[1]+Z,V[2]+Z)}}else{for(let k=0;k<Le;k++){let Z=O[k];W(Z[2],Z[1],Z[0])}for(let k=0;k<Le;k++){let Z=O[k];W(Z[0]+me*h,Z[1]+me*h,Z[2]+me*h)}}n.addGroup(B,i.length/3-B,0)})(),(function(){let B=i.length/3,k=0;E(ne,k),k+=ne.length;for(let Z=0,pe=he.length;Z<pe;Z++){let V=he[Z];E(V,k),k+=V.length}n.addGroup(B,i.length/3-B,1)})()}this.setAttribute("position",new Ve(i,3)),this.setAttribute("uv",new Ve(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Mo[i.type]().fromJSON(i)),new r(n,e.options)}},Vf={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new be(s,a),new be(o,l),new be(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*i],p=e[3*i+1],g=e[3*i+2],x=e[3*s],f=e[3*s+1],y=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-d),new be(u,1-g),new be(x,1-y)]:[new be(o,1-l),new be(h,1-d),new be(p,1-g),new be(f,1-y)]}},pc=class r extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},us=class r extends Mr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ea=class r extends lt{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(i=Math.max(1,i)),p=new U,g=new be;for(let x=0;x<=i;x++){for(let f=0;f<=n;f++){let y=s+f/n*a;p.x=d*Math.cos(y),p.y=d*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<i;x++){let f=x*(n+1);for(let y=0;y<n;y++){let _=y+f,m=_,T=_+n+1,L=_+n+2,P=_+1;o.push(m,T,P),o.push(T,L,P)}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ta=class r extends lt{constructor(e=new ei([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=i.length/3,u=h.extractPoints(t),p=u.shape,g=u.holes;Gi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,y=g.length;f<y;f++){let _=g[f];Gi.isClockWise(_)===!0&&(g[f]=_.reverse())}let x=Gi.triangulateShape(p,g);for(let f=0,y=g.length;f<y;f++){let _=g[f];p=p.concat(_)}for(let f=0,y=p.length;f<y;f++){let _=p[f];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let f=0,y=x.length;f<y;f++){let _=x[f],m=_[0]+d,T=_[1]+d,L=_[2]+d;n.push(m,T,L),l+=3}}this.setIndex(n),this.setAttribute("position",new Ve(i,3)),this.setAttribute("normal",new Ve(s,3)),this.setAttribute("uv",new Ve(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Sr=class r extends lt{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,u=new U,p=[],g=[],x=[],f=[];for(let y=0;y<=n;y++){let _=[],m=y/n,T=0;y===0&&a===0?T=.5/t:y===n&&l===Math.PI&&(T=-.5/t);for(let L=0;L<=t;L++){let P=L/t;d.x=-e*Math.cos(i+P*s)*Math.sin(a+m*o),d.y=e*Math.cos(a+m*o),d.z=e*Math.sin(i+P*s)*Math.sin(a+m*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),f.push(P+T,1-m),_.push(c++)}h.push(_)}for(let y=0;y<n;y++)for(let _=0;_<t;_++){let m=h[y][_+1],T=h[y][_],L=h[y+1][_],P=h[y+1][_+1];(y!==0||a>0)&&p.push(m,T,P),(y!==n-1||l<Math.PI)&&p.push(T,L,P)}this.setIndex(p),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},fc=class r extends Mr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ti=class r extends lt{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new U,d=new U,u=new U;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let x=g/i*s,f=p/n*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(x),d.y=(e+t*Math.cos(f))*Math.sin(x),d.z=t*Math.sin(f),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let x=(i+1)*p+g-1,f=(i+1)*(p-1)+g-1,y=(i+1)*(p-1)+g,_=(i+1)*p+g;a.push(x,f,_),a.push(f,y,_)}this.setIndex(a),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},mc=class r extends lt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new U,u=new U,p=new U,g=new U,x=new U,f=new U,y=new U;for(let m=0;m<=n;++m){let T=m/n*s*Math.PI*2;_(T,s,a,e,p),_(T+.01,s,a,e,g),f.subVectors(g,p),y.addVectors(g,p),x.crossVectors(f,y),y.crossVectors(x,f),x.normalize(),y.normalize();for(let L=0;L<=i;++L){let P=L/i*Math.PI*2,N=-t*Math.cos(P),H=t*Math.sin(P);d.x=p.x+(N*y.x+H*x.x),d.y=p.y+(N*y.y+H*x.y),d.z=p.z+(N*y.z+H*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(m/n),h.push(L/i)}}for(let m=1;m<=n;m++)for(let T=1;T<=i;T++){let L=(i+1)*(m-1)+(T-1),P=(i+1)*m+(T-1),N=(i+1)*m+T,H=(i+1)*(m-1)+T;o.push(L,P,H),o.push(P,N,H)}function _(m,T,L,P,N){let H=Math.cos(m),F=Math.sin(m),X=L/T*m,he=Math.cos(X);N.x=P*(2+he)*.5*H,N.y=P*(2+he)*F*.5,N.z=P*Math.sin(X)*.5}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},gc=class r extends lt{constructor(e=new xo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new be,h=new U,d=[],u=[],p=[],g=[];function x(f){h=e.getPointAt(f/t,h);let y=a.normals[f],_=a.binormals[f];for(let m=0;m<=i;m++){let T=m/i*Math.PI*2,L=Math.sin(T),P=-Math.cos(T);l.x=P*y.x+L*_.x,l.y=P*y.y+L*_.y,l.z=P*y.z+L*_.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)x(f);x(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let y=0;y<=i;y++)c.x=f/t,c.y=y/i,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let y=1;y<=i;y++){let _=(i+1)*(f-1)+(y-1),m=(i+1)*f+(y-1),T=(i+1)*f+y,L=(i+1)*(f-1)+y;g.push(_,m,L),g.push(m,T,L)}})()})(),this.setIndex(g),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Mo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},vc=class extends lt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new U,s=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,g=u+d.count;p<g;p+=3)for(let x=0;x<3;x++){let f=o.getX(p+x),y=o.getX(p+(x+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,y),Bu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Bu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Bu(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var km=Object.freeze({__proto__:null,BoxGeometry:Qn,CapsuleGeometry:oc,CircleGeometry:lc,ConeGeometry:dn,CylinderGeometry:hs,DodecahedronGeometry:cc,EdgesGeometry:hc,ExtrudeGeometry:Xi,IcosahedronGeometry:pc,LatheGeometry:cs,OctahedronGeometry:us,PlaneGeometry:Wi,PolyhedronGeometry:Mr,RingGeometry:ea,ShapeGeometry:ta,SphereGeometry:Sr,TetrahedronGeometry:fc,TorusGeometry:ti,TorusKnotGeometry:mc,TubeGeometry:gc,WireframeGeometry:vc});var ds=class extends vi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ne(16777215),this.specular=new Ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var bo=class extends vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Za(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Wf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var ps=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_c=class extends ps{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hh:s=e,o=2*t-n;break;case Vh:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hh:a=e,l=2*n-t;break;case Vh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),x=g*g,f=x*g,y=-u*f+2*u*x-u*g,_=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*g+1,m=(-1-p)*f+(1.5+p)*x+.5*g,T=p*f-p*x;for(let L=0;L!==o;++L)s[L]=y*a[h+L]+_*a[c+L]+m*a[l+L]+T*a[d+L];return s}},xc=class extends ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},yc=class extends ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Za(t,this.TimeBufferType),this.values=Za(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Za(e.times,Array),values:Za(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ka:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Wf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===tl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let g=t[h+p];if(g!==t[d+p]||g!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Hn.prototype.TimeBufferType=Float32Array,Hn.prototype.ValueBufferType=Float32Array,Hn.prototype.DefaultInterpolation=$a;var hr=class extends Hn{};hr.prototype.ValueTypeName="bool",hr.prototype.ValueBufferType=Array,hr.prototype.DefaultInterpolation=Ka,hr.prototype.InterpolantFactoryMethodLinear=void 0,hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Hn{};Mc.prototype.ValueTypeName="color";var bc=class extends Hn{};bc.prototype.ValueTypeName="number";var Sc=class extends ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Hs=class extends Hn{InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}};Hs.prototype.ValueTypeName="quaternion",Hs.prototype.DefaultInterpolation=$a,Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends Hn{};ur.prototype.ValueTypeName="string",ur.prototype.ValueBufferType=Array,ur.prototype.DefaultInterpolation=Ka,ur.prototype.InterpolantFactoryMethodLinear=void 0,ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends Hn{};Tc.prototype.ValueTypeName="vector";var wc=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Xf=new wc,Ec=class{constructor(e){this.manager=e!==void 0?e:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},To=class extends So{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rl=new qe,Gu=new U,ku=new U,Ac=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),Rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Hm=new qe,Vm=new U,Wm=new U;var Cc=class extends Ac{constructor(){super(new ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends So{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Cc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Eo=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xm=new qe,jm=new qe,qm=new qe;var Ym=new U,Zm=new bn,Jm=new U,Km=new U;var $m=new U,Qm=new bn,eg=new U,tg=new U;var Dc="\\[\\]\\.:\\/",jf=new RegExp("["+Dc+"]","g"),Pl="[^"+Dc+"]",qf="[^"+Dc.replace("\\.","")+"]",Yf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Pl)+/(WCOD+)?/.source.replace("WCOD",qf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl)+"$"),Zf=["material","materials","bones","map"],mt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jf,"")}static parseTrackName(e){let t=Yf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Zf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=class{constructor(r,e,t){let n=t||mt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ng=new Float32Array(1);var Ao=class{constructor(e,t,n=0,i=1/0){this.ray=new xr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Rc(e,this,n,t),n.sort(Hu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Rc(e[i],this,n,t);return n.sort(Hu),n}};function Hu(r,e){return r.distance-e.distance}function Rc(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,a=i.length;s<a;s++)Rc(i[s],e,t,!0)}}var ig=new be;var rg=new U,sg=new U;var ag=new U;var og=new U,lg=new qe,cg=new qe;var hg=new U,ug=new Ne,dg=new Ne;var pg=new U,fg=new U,mg=new U;var gg=new U,vg=new Xs;var _g=new Sn;var xg=new U;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var na=new U;function In(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let c=.5*a/(a+o),h=1-na.angleTo(r)/l;return Math.sign(na[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Tr=class extends Qn{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,g=new U,x=.5/i;for(let f=0,y=0;f<h.length;f+=3,y+=2)switch(o.fromArray(h,f),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[f+0]=c.x*Math.sign(o.x)+l.x*s,h[f+1]=c.y*Math.sign(o.y)+l.y*s,h[f+2]=c.z*Math.sign(o.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/p)){case 0:g.set(1,0,0),u[y+0]=In(g,l,"z","y",s,n),u[y+1]=1-In(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),u[y+0]=1-In(g,l,"z","y",s,n),u[y+1]=1-In(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),u[y+0]=1-In(g,l,"x","z",s,e),u[y+1]=In(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),u[y+0]=1-In(g,l,"x","z",s,e),u[y+1]=1-In(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),u[y+0]=1-In(g,l,"x","y",s,e),u[y+1]=1-In(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),u[y+0]=In(g,l,"x","y",s,e),u[y+1]=1-In(g,l,"y","x",s,t);break}}};function Do(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new lt,c=0;for(let h=0;h<r.length;++h){let d=r[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<r.length;++u){let p=r[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+h);h+=r[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=dd(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let g=dd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function dd(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.array.length}let a=new e(s),o=0;for(let c=0;c<r.length;++c)a.set(r[c].array,o),o+=r[c].array.length;let l=new At(a,t,n);return i!==void 0&&(l.gpuType=i),l}var Ot=matchMedia("(prefers-reduced-motion:reduce)"),rt=(r,e)=>r+Math.random()*(e-r),ht=(r,e,t)=>new U(r,e,t),ji=Math.PI*2,ut=(r,e,t)=>Math.max(e,Math.min(t,r)),Un=document.querySelector("#ville"),Ct;try{Ct=new js({canvas:Un,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"})}catch{document.body.classList.add("plat")}var kt=window.Ville={ok:!!Ct};if(Ct){let J=function(v,M=1){return Do(v.map(([C,A,b=0,D=0,R=0,G=0,q=0,Q=0])=>{C=C.index?C.toNonIndexed():C.clone();for(let Be in C.attributes)Be!=="position"&&Be!=="normal"&&C.deleteAttribute(Be);C.clearGroups&&C.clearGroups(),C.applyMatrix4(N.compose(he.set(b,D,R),F.setFromEuler(X.set(G,q,Q)),ne));let se=C.attributes.position.count,Te=A==="*",Se=A[0]==="=",Me=A[0]==="%",ae=Me?new Ne(A.slice(1)):Te?new Ne("#35547d"):Se?y("#ffffff",+A.slice(1)||0):new Ne(A),ye=new Float32Array(se*3),ve=new Float32Array(se*2),Oe=C.attributes.position,Ge=C.attributes.normal;for(let Be=0;Be<se;Be++){let $e=M&&!Te&&Math.abs(Ge.getY(Be))<.6?.7+.3*ut(Oe.getY(Be)/.55,0,1):1;ye[Be*3]=ae.r*$e,ye[Be*3+1]=ae.g*$e,ye[Be*3+2]=ae.b*$e,ve[Be*2]=Me?2:Se?1:0,ve[Be*2+1]=Te?1:0}return C.setAttribute("color",new At(ye,3)),C.setAttribute("sp",new At(ve,2)),C}))},xe=function(v,M){let C=_(M,-.28),A=_(M,.75),b=[],D=null,R=0,G=null,q=!1;if(v==="courses"){for(let Q=0;Q<6;Q++)b.push([m(.36,.05,.55,.01,1),Q%2?"#fff":M,-.9+Q*.36,.86,.82,.45]);b.push([m(2.2,1,1.3),"#fff7e8",0,.5],[m(2.3,.16,1.4),M,0,1.05],[T(.5,.6,.06),C,.6,.3,.66],[T(1.15,.45,.04),"*",-.3,.4,.66]),D=[[Y(.48),"#ff4545",-.12,0],[Y(.46),"#ff4545",.14,0],[L(.04,.05,.3,7),"#7a4a2a",0,.52,0,0,0,-.2],[Y(.17,10,7),"#54d06a",.17,.6]],R=1.68}else if(v==="restos")b=[[m(2.1,.9,1.3),"#fff1dd",0,.45],[m(2.25,.16,1.45),M,0,.94],[T(.42,.6,.06),C,0,.3,.66],E(-.65,.48,.66,.5,.4),E(.65,.48,.66,.5,.4)],D=[[L(.6,.52,.2,24),"#f0a24a",0,-.3],[L(.66,.66,.13,24),"#7a3b1e",0,-.14],[m(1.06,.05,1.06,.02,1),"#ffd23c",0,-.05,0,0,.6],[L(.68,.68,.08,16),"#5fce5a",0,.02],[new Sr(.62,24,10,0,ji,0,Math.PI/2),"#f3a94f",0,.06],...[0,1,2,3,4,5,6].map(Q=>[Y(.035,5,4),"#fff3d0",Math.cos(Q*2.4)*.13*Math.sqrt(Q+1),.64-.035*Q,Math.sin(Q*2.4)*.13*Math.sqrt(Q+1)])],R=1.5;else if(v==="transport")b=[[m(2.3,.85,.95),"#f4fbff",0,.43,-.25],[P(1.3,.45,2.4),M,0,.84,-.25,0,Math.PI/2],[m(.55,1.75,.55),"#f4fbff",0,.87,-.2],[new dn(.5,.5,4),C,0,2,-.2,0,Math.PI/4],[L(.21,.21,.05,20),"#fff",0,1.4,.09,Math.PI/2],[T(.03,.15,.02),"#10183a",0,1.46,.13],[T(.12,.03,.02),"#10183a",.05,1.4,.13],[m(2.5,.06,.5,.02,1),"#5b647d",0,.03,.72],E(-.75,.45,.24,.42,.36),E(.75,.45,.24,.42,.36)],G=me([[m(.95,.4,.36,.1),"#ff4d5e",0,.33],[m(.9,.08,.37,.02,1),"#fff",0,.24],[T(.78,.13,.38),"*",0,.4]],!1),G.position.z=.72;else if(v==="voiture")b=[[m(2.1,.12,1.4,.05),"#dfe6f5",0,.06],[m(.9,.9,.8),"#fff",-.6,.5,-.2],[m(1,.12,.9),M,-.6,.98,-.2],[L(.06,.06,1.5,8),"#fff",.2,.8,-.35],[L(.06,.06,1.5,8),"#fff",.95,.8,-.35],[m(1.35,.2,1.2,.06),M,.55,1.6,0],[m(.36,.7,.3,.05),C,.55,.45,-.15],[T(.22,.18,.02),"*",.55,.6,.01],E(-.6,.5,.21,.5,.35)],D=[[L(.02,.42,.5,20),M,0,.3],[Y(.42,20,14),M,0,-.06],[Y(.1,8,6),"#fff",-.16,.02,.32]],R=2.25;else if(v==="sorties"){b=[[m(1.9,.16,1.1),C,0,.08]];for(let Q of[1,-1])for(let se of[.3,-.3])b.push([L(.045,.07,1.6,7),"#fff",-Q*.35,.85,se,0,0,-Q*.38]);D=[[new ti(1,.045,6,36),M,0,0,.18],[new ti(1,.045,6,36),M,0,0,-.18],[L(.1,.1,.66,10),"#fff",0,0,0,Math.PI/2]];for(let Q=0;Q<4;Q++)for(let se of[.18,-.18])D.push([T(2,.04,.04),"#fff",0,0,se,0,0,Q*Math.PI/4]);for(let Q=0;Q<8;Q++){let se=Q*Math.PI/4;D.push([Y(.15,10,8),["#ff4d5e","#35b6ff","#7a5cff","#33c46b"][Q%4],Math.cos(se),Math.sin(se)])}R=1.6,q=!0}else v==="shopping"?(b=[[m(2.2,.95,1.3),"#fff",0,.48],[m(2.3,.14,1.4),M,0,.98],[T(.7,.7,.05),A,0,.35,.66],E(-.72,.45,.66,.55,.5),E(.72,.45,.66,.55,.5)],D=[[m(.95,1.02,.5,.05),M,0,0],[m(.97,.16,.52,.03),C,0,-.35],[new ti(.22,.035,6,16,Math.PI),"#fff",0,.48,.2],[new ti(.22,.035,6,16,Math.PI),"#fff",0,.48,-.2]],R=1.65):v==="animaux"?(b=[[m(1.7,.9,1.2),"#fff7e8",0,.45],[P(2,.75,1.4),M,0,.88],[L(.3,.3,.05,20),C,0,.42,.61,Math.PI/2],[T(.6,.42,.05),C,0,.21,.61]],D=[[L(.13,.13,.8,12),"#fff",0,0,0,0,0,Math.PI/2],...[[.42,.14],[.42,-.14],[-.42,.14],[-.42,-.14]].map(([Q,se])=>[Y(.18,12,9),"#fff",Q,se])],R=2.1):v==="maison"?b=[[m(2,1,1.3),"#fff7e8",0,.5],[P(2.35,.95,1.55),M,0,.97],[m(.26,.7,.26,.03),C,.6,1.65,-.2],[T(.42,.66,.06),C,0,.33,.66],E(-.62,.55,.66,.42,.42),E(.62,.55,.66,.42,.42),E(0,1.35,.8,.3,.3)]:v==="sante"?(b=[[m(2.1,1.25,1.2),"#fff",0,.63],[m(2.2,.12,1.3),M,0,1.28],[T(.5,.6,.06),C,0,.3,.62],...[-.7,.7].flatMap(Q=>[E(Q,.4,.61,.42,.26),E(Q,.88,.61,.42,.26)])],D=[[m(.95,.32,.26,.05),"#20c77a"],[m(.32,.95,.26,.05),"#20c77a"]],R=1.98):(b=[[m(2,1.15,1.2),"#fff",0,.58],[m(2.1,.14,1.3),M,0,1.18],[T(.5,.62,.06),C,0,.31,.62],...[-.66,.66].flatMap(Q=>[E(Q,.38,.61,.42,.26),E(Q,.82,.61,.42,.26)])],D=[[new us(.55),M],[new us(.3),A,0,.02]],R=2);return{P:b,Q:D,y:R,tram:G,roue:q}},ze=function(){Re&&fe(Re);let v=i.ambiance||"#f0283f",M=[[Ce(2*z+1.2,2*te+1.2,1.3,1.5),v,0,-1.66],[Ce(2*z+.7,2*te+.7,.1,1.3),"#ffc83a",0,-.34],[Ce(2*z-6.3,2*te-6.3,.1,.7),"%#46c07c",0,-.22]];{let A=new ei,b=(G,q,Q,se)=>{G.moveTo(q-se,Q),G.lineTo(-q+se,Q),G.quadraticCurveTo(-q,Q,-q,Q-se),G.lineTo(-q,-Q+se),G.quadraticCurveTo(-q,-Q,-q+se,-Q),G.lineTo(q-se,-Q),G.quadraticCurveTo(q,-Q,q,-Q+se),G.lineTo(q,Q-se),G.quadraticCurveTo(q,Q,q-se,Q)};b(A,B+Z,k+Z,.9);let D=new yr;b(D,B-Z,k-Z,.6),A.holes.push(D);let R=new ta(A,10);if(R.rotateX(-Math.PI/2),M.push([R,"#3a4263",0,.035]),!S)for(let G=-5;G<=5;G++)for(let q of[-6.4,6.4])M.push([T(.42,.012,.06),"#fff",G,.045,q],[T(.06,.012,.42),"#fff",q,.045,G])}let C=[[-1,0],[1,0],[0,-1],[0,1]];for(let[A,b]of C){let D=(b?te:z)+.7,R=b?23.2:22.4,G=9;for(let q=0;q<G;q++){let Q=(q+.5)/G,se=D+(R-D)*Q,Te=-.62+Math.sin(Q*Math.PI)*.75,Se=Math.cos(Q*Math.PI)*.17,Me=(R-D)/G+.05,ae=b?Math.PI/2:0,ye=(ve,Oe,Ge,Be)=>{let $e=b?Ge:A*se,gt=b?b*se:Ge;M.push([ve,Oe,$e,Te+Be,gt,0,ae,b?-b*Se:A*Se])};ye(m(Me,.18,1.7,.04,1),q%2?"#ffffff":"#ffe9c9",0,0);for(let ve of[.78,-.78])ye(m(Me-.03,.1,.1,.03,1),v,ve,.42),ye(T(.09,.42,.09),"#fff",ve,.22);q%3===1&&ye(T(.4,1.6,1.3),"#d8dff0",0,-.85)}}Re=Le(me(M)),Re.updateMatrixWorld(),t.add(Re),a()},He=function(v,M,C,A=[]){let[b,D]=V[v],R=[[Ce(M,C,1,1.8),"#ffd98a",b,-1.65,D],[Ce(M-.8,C-.8,.06,1.5),"%#46c07c",b,-.62,D],...A.map(q=>[q[0],q[1],b+(q[2]||0),(q[3]||0)-.42,D+(q[4]||0),q[5]||0,q[6]||0,q[7]||0])],G=Le(me(R));t.add(G)},ee=function(){let v=I;zt.forEach((M,C)=>{let A=i.j,b=C===0?y(i.ambiance):C===A&&i.ici?new Ne("#ffcb3d"):C<=A?y("#6fe0a4").lerp(y("#b4d2ff"),v):y("#ffffff").lerp(y("#f1f4ff"),v);ii[M.k].setColorAt(M.i,b)}),ii.forEach(M=>M.instanceColor.needsUpdate=!0)},ce=function(){let v=de<700,M=JSON.stringify([i.nb,i.j,i.jours,i.achats,i.fixes,i.revenu,v]);if(M===Cr)return;Cr=M,Ue.clearRect(0,0,2048,1024),Nn=[];let C={};for(let A of i.achats)(C[A.j]=C[A.j]||[]).push(A);for(let A=0;A<32;A++){let b=zt[A],D=b.w/3*256,R=b.d/3*256;if(Ue.save(),Ue.translate(A%8*256,(A>>3)*256),Ue.textAlign="center",Ue.textBaseline="middle",A<=i.nb&&(Ue.lineWidth=5,Ue.strokeStyle="#10183a38",Ue.beginPath(),Ue.roundRect?Ue.roundRect(13,13,D-26,R-26,13):Ue.rect(13,13,D-26,R-26),Ue.stroke()),A===0){if(Ue.fillStyle="#fff",Ue.font="800 62px Outfit",Ue.fillText("Départ",D/2,R*.4),!v&&i.revenu)Ue.font="600 44px Outfit",Ue.fillText("+"+i.revenu,D/2,R*.66);else{Ue.lineWidth=16,Ue.lineCap="round",Ue.strokeStyle="#ffc83a";let ve=Oe=>S?D*(1-Oe):D*Oe;Ue.beginPath(),Ue.moveTo(ve(.76),R*.7),Ue.lineTo(ve(.26),R*.7),Ue.moveTo(ve(.42),R*.58),Ue.lineTo(ve(.26),R*.7),Ue.lineTo(ve(.42),R*.82),Ue.stroke()}Ue.restore();continue}if(A>i.nb){Ue.restore();continue}let G=C[A]||[],q=i.fixes.filter(ve=>ve.j===A),Q=G.reduce((ve,Oe)=>ve+Oe.m,0),se=b.w>b.d,Te=b.w===b.d,Se=se?D*.3:D/2,Me=se?R/2:R*(Te?.7:.72),ae=Q&&!v;if(Ue.fillStyle="#141c40",Ue.font=`800 ${v?104:82}px Outfit`,Ue.fillText(i.jours[A-1],Se,Me-(ae&&se?22:ae?16:0)),ae&&(Ue.font="600 46px Outfit",Ue.fillStyle="#4a5480",Ue.fillText(Math.round(Q)+" €",Se,Me+(se?38:44))),q.length&&!G.length&&A!==i.j){let ve=v?3.6:3.1;Ue.save(),Ue.translate(se?D*.72-12*ve:D/2-12*ve,se?R/2-12*ve:R*.28-12*ve),Ue.scale(ve,ve),Ue.fillStyle="#e01f38",Ue.strokeStyle="#e01f38",Ue.lineWidth=2.4,Ue.lineCap=Ue.lineJoin="round";let Oe=q[0].trace;(Oe.match(/<path[^>]*d="([^"]+)"/g)||[]).forEach(Ge=>Ue.stroke(new Path2D(Ge.match(/d="([^"]+)"/)[1])));for(let Ge of Oe.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g))Ue.beginPath(),Ue.arc(+Ge[1],+Ge[2],+Ge[3],0,ji),Ue.stroke();for(let Ge of Oe.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g))Ue.strokeRect(+Ge[1],+Ge[2],+Ge[3],+Ge[4]);Ue.restore()}let ye=0;for(let ve of G){let Oe=ut(Math.round(ve.m/9),1,9);for(let Ge=0;Ge<Oe&&ye<13&&Nn.length<Ar;Ge++,ye++)Nn.push([b.x+(se?.68:0)+rt(-.03,.03),.26+ye*.12,b.z+(se?0:-.62)+rt(-.03,.03),ve.c,A])}Ue.restore()}Yi.needsUpdate=!0,ue()},ue=function(v=-1,M=1){Nn.forEach((C,A)=>{let b=C[1],D=_e;v>=0&&A>=v&&(b+=(1-M)*(6+(A-v)*1.2)),b+=zt[C[4]].h,ie(Xn,A,C[0],b,C[2],D),ie(Zi,A,C[0],b+.06,C[2],D),oe(Xn,A,C[3])}),Xn.count=Zi.count=Nn.length,we(Xn),we(Zi),a()},tt=function(){let v=JSON.stringify([S,i.quartiers.map(R=>[R.id,R.c,R.type])]);if(v===et)return!1;et=v;let M=Object.fromEntries(Fe.map(R=>[R.id,R.hs.map(G=>G.la)]));Fe.forEach(R=>{fe(R.g)}),Fe=[],ge=[],w.forEach(R=>R.count=0);let C=i.quartiers.length,A=S?2:3,b=0,D=0;return i.quartiers.forEach((R,G)=>{let q=S?3.96:3.52,Q=S?5.26:5.35,se=Math.ceil(C/A),Te=(G/A|0)===se-1?C-(se-1)*A:A,Se=(G%A-(Te-1)/2)*(q+.2),Me=((G/A|0)-(se-1)/2)*(Q+.2),ae=R.c,ye=new Rn;ye.position.set(Se,.04,Me);let ve=0,Oe=S?-1.6:-1.55,Ge=S?1.14:1.12,Be=xe(R.type,ae),$e=S?[[-1.24,.02],[0,.02],[1.24,.02],[-.68,1.12],[.68,1.12]]:[[-1.08,-.02],[0,-.02],[1.08,-.02],[-.6,1.12],[.6,1.12]],gt=me([[new Tr(q,.3,Q,3,.14),ae],[new Tr(q-.34,.12,Q-.34,2,.06),_(ae,.58),0,.13],...$e.map(([Xt,zn])=>[m(.9,.05,.86,.02,1),_(ae,.3),Xt,.2,zn])]);ye.add(gt);let en=me(Be.P);en.position.set(ve,.19,Oe),en.scale.setScalar(Ge),ye.add(en);let wt=null;Be.Q&&(wt=me(Be.Q,!Be.roue),wt.position.set(ve,.19+Be.y*Ge,Oe),wt.scale.setScalar(Ge),ye.add(wt)),Be.tram&&(Be.tram.position.z=Be.tram.position.z*Ge+Oe,Be.tram.position.y=.19,Be.tram.position.x=ve,Be.tram.scale.setScalar(Ge),ye.add(Be.tram)),ie(Ut,D++,Se+ve,.245,Me+Oe+.1,3.6,1,2.6),ie(yt,24+G,Se+ve,.28,Me+Oe+1.1,3.6,1,3);let Wt=$e.map(([Xt,zn],ir)=>{let Li=(ir+G)%5,va={t:Li,i:w[Li].count++,x:Se+Xt,y:.24,z:Me+zn,sx:1e-4,sy:1e-4,rz:0,la:!1,cx:0};return oe(w[Li],va.i,ae),j(va),ge.push(va),va});M[R.id]&&Wt.forEach((Xt,zn)=>{Xt.la=M[R.id][zn],Xt.sx=Xt.sy=Xt.la?1:1e-4,j(Xt)}),t.add(ye),Fe.push({id:R.id,c:ae,g:ye,to:wt,roue:Be.roue,ty:wt?wt.position.y:0,tram:Be.tram,tx:ve,hs:Wt,cx:Se,cz:Me,w:q,d:Q,ancre:ht(Se,.35,Me+Q/2-(S?.35:.12))})}),Ut.count=D,yt.count=24+C,w.forEach(we),we(Ut),we(yt),dt(),a(),!0},Jt=function(v,M=0){for(let C of Fe){let A=pn(C);C.hs.forEach((b,D)=>{let R=D<A;if(R===b.la)return;b.la=R;let G=.24;if(!v||Ot.matches){b.sx=b.sy=R?1:1e-4,b.y=G,b.rz=0,j(b);return}if(R)gn(.62,M+D*.06+rt(0,.12),q=>{let Q=Math.min(1,q*1.7);b.y=G+(1-Q*Q)*5;let se=q<.59?0:Math.sin((q-.59)/.41*Math.PI*2.5)*(1-q)*.55;b.sx=1+se,b.sy=Math.max(.01,Math.min(1,q*4)*(1-se)),j(b)},()=>{b.sx=b.sy=1,b.y=G,j(b)}),An(M+D*.06+.36,()=>{Son.maison(D),er(b.x,.4,b.z,5,"#fff")});else{let q=rt(-.5,.5);gn(.75,M+(A-D+5)*.05,Q=>{b.y=G-Q*Q*1.6,b.rz=Math.sin(Q*22)*.09*(1-Q)+q*Q*.5,b.sx=b.sy=Math.max(.001,1-Q*Q*.7),j(b)},()=>{b.sx=b.sy=1e-4,b.rz=0,b.y=G,j(b)}),An(M,()=>{er(b.x,.4,b.z,14,C.c),Son.maison(1)})}})}},zo=function(v,M,C){let b=B-6.4+M,D=k-6.4+M,R=Math.PI/2*.9,G=[2*(b-.9),2*(D-.9)],q=2*(G[0]+G[1]+2*R);v=(v%q+q)%q;let Q=0;for(;v>=G[Q%2]+R&&Q<3;)v-=G[Q%2]+R,Q++;let se=Q%2?D:b,Te=Q%2?b:D,Se=G[Q%2],Me,ae,ye;if(v<Se)Me=-(se-.9)+v,ae=-Te,ye=0;else{let Be=(v-Se)/.9;Me=se-.9+Math.sin(Be)*.9,ae=-(Te-.9)-Math.cos(Be)*.9,ye=-Be}let ve=Q*Math.PI/2,Oe=Math.cos(ve),Ge=Math.sin(ve);return[Me*Oe-ae*Ge,Me*Ge+ae*Oe,ye-ve+(C<0?Math.PI:0)]},sa=function(){let v=JSON.stringify(i.port);if(v===bs)return;let M=new Set(je.map(A=>A.id)),C=!!bs;bs=v,je=[],Kt=[],i.port.forEach((A,b)=>{let D=0;A.ops.slice(0,10).forEach(R=>{let[G,q,Q]=ri(b,D);je.push({id:R.i,x:G,y:q,z:Q,c:R.c,k:ut(.62+R.m/90,.62,1),dy:0,q:R.q,neuf:C&&!M.has(R.i)}),D++}),Kt.push({nom:A.nom,t:A.t,h:Math.min(5,D)*.62,ici:A.ici,x:V.achats[0]+(b-3)*2.02})}),je=je.slice(0,130),fn()},fn=function(){je.forEach((v,M)=>{ie(bi,M,v.x+(v.dx||0),v.y+v.dy,v.z+(v.dz||0),v.k,1,1),oe(bi,M,v.c)}),bi.count=je.length,we(bi),a()},Fo=function(v){let M=Object.fromEntries(En.map(D=>[D.id,D.k])),C=Math.min(6,i.projets.length),A=Math.min(4.6,13/Math.max(1,C)),b=Math.min(1,A/3.4);En=i.projets.slice(0,6).map((D,R)=>({id:D.id,c:D.c,x:V.epargne[0]+(R-(C-1)/2)*A,z:V.epargne[1],e:b,k:M[D.id]??D.k,but:D.k})),Ki();for(let D of En)if(v&&D.k!==D.but&&!Ot.matches){let R=D.k,G=D.but;gn(1.1,.35,q=>{D.k=R+(G-R)*q,Ki()},()=>{D.k=G,Ki();let q=-.1+G*10*$t*D.e;G>=1?Hc(ht(D.x,q,D.z)):er(D.x,q,D.z,22,D.c)})}else D.k=D.but;Ki()},Ki=function(){let v=0,M=0,C=0,A=0;En.forEach((b,D)=>{let R=b.e,G=-.55;ie(si,D,b.x,G,b.z,R),oe(si,D,b.c);let q=Math.min(1,b.k)*10;for(let Q=0;Q<10;Q++){let se=ut(q-Q,0,1),Te=R*(1-Q*.027),Se=G+(.16+Q*$t)*R;se>.02&&(ie(Mt,v,b.x,Se,b.z,Te,R*se,Te),oe(Mt,v++,_(b.c,Q%2?.18:0))),se<.98&&ie(mn,M++,b.x,Se+(se*$t+(1-se)*$t/2)*R,b.z,Te,(1-se)*R,Te)}b.k>=1?ie(Qt,C++,b.x,G+(.16+10*$t)*R,b.z,R):(b.g=A,ie(Vt,A,b.x+1.45*R,G,b.z-1.45*R,R),A++)}),si.count=En.length,Mt.count=v,mn.count=M,Qt.count=C,Vt.count=Bt.count=A,[si,Mt,mn,Qt,Vt].forEach(we),a()},md=function(){let v=JSON.stringify(i.factures);if(v===Fc)return;Fc=v,on.children.slice().forEach(fe);let M=i.factures,C=M.length,A=Math.min(2,12.6/Math.max(1,C)),b=C*A+2.2,D=-b/2,R=Math.max(1,...M.map(Te=>Te.m)),G=A*.9,q=Te=>[-Te*.3,Te*.3].flatMap(Se=>[.42,-.42].map(Me=>[L(.17,.17,.08,12),"#10183a",Se,.2,Me,Math.PI/2])),Q=[[m(1.9,.16,.8,.03,1),"#10183a",0,.34],[L(.38,.38,1.15,18),"#8a6bff",-.3,.82,0,0,0,Math.PI/2],[L(.4,.4,.1,18),"#ffd02e",-.62,.82,0,0,0,Math.PI/2],[m(.75,1.15,.86,.05,1),"#8a6bff",.6,.98],[m(.95,.12,1.02,.04,1),"#ffd02e",.6,1.6],[T(.4,.36,.9),"*",.6,1.15],[L(.17,.12,.5,12),"#10183a",-.6,1.35],[L(.11,.11,.08,12),"*",-.92,.85,0,0,0,Math.PI/2],[m(.25,.24,.8,.03,1),"#f0283f",-1,.28],...q(1.8)],se=me(Q);se.position.x=D+1.05,on.add(se),on.fumee=D+.45,$i=M.map((Te,Se)=>{let Me=.55+1.35*Math.sqrt(Te.m/R),ae=Te.e==="ok",ye=ae?"#c3cbe0":Te.c,ve=D+2.2+A*(Se+.5),Oe=[[m(G,.14,.8,.02,1),"#10183a",0,.33],[T(A-G+.1,.07,.1),"#10183a",-A/2,.33],[m(G*.94,Me,.84,.05,1),ye,0,.4+Me/2],[m(G*1,.12,.94,.04,1),ae?"#20c77a":Te.e==="miss"?"#f0283f":"#ffffff",0,.44+Me],...q(G)];Me>.8&&Oe.push([T(G*.6,.24,.87),"*",0,.4+Me*.66]);let Ge=me(Oe);return Ge.position.x=ve,on.add(Ge),{...Te,h:.5+Me,X:V.factures[0]+ve,w:G}}),a()},vd=function(){let v=JSON.stringify(i.mois);if(v===Bo)return;let M=!!Bo;Bo=v,Rr.children.slice().forEach(fe);let C=i.mois,A=C.length,b=C[A-1].lim>0,D=Math.max(...C.map(se=>Math.max(se.dep,b?se.lim:0)),1),R=Math.min(3,13.4/A),G=R/2.35,q=se=>(se-(A-1)/2)*R,Q=se=>se/D*pd;if(Si=C.map((se,Te)=>{let Se=se.vide?.08:Math.max(.15,Q(se.dep)),Me=b&&se.dep>se.lim?Q(se.lim):Se,ae=se.vide?[[m(1.55*G,.08,1.55,.02,1),"#b9c3dd",0,.04]]:[[m(1.55*G,Me,1.55,.08),"#58b0ff",0,Me/2],[m(1.68*G,.12,1.68,.05),"#fff",0,Se]];if(Se>Me&&ae.push([m(1.56*G,Se-Me,1.56,.04),"#f0283f",0,(Se+Me)/2]),!se.vide)for(let ve=.45;ve<Se-.25;ve+=.52)ae.push([T(1.58*G,.2,1.1),"*",0,ve],[T(1.1*G,.2,1.58),"*",0,ve]);let ye=me(ae);return ye.position.set(q(Te),.06,0),Rr.add(ye),{g:ye,h:Se,...se,X:V.bilan[0]+q(Te),e:G}}),Ss.v=0,b){let se=[],Te=[],Se=Math.max(5,A*R+.5),Me=[],ae=0;C.forEach((Be,$e)=>{let gt=$e?q($e)-R/2:-Se/2,en=$e<A-1?q($e)+R/2:Se/2,wt=Math.max(1,Math.round((en-gt)/.5)),Wt=Q(Be.lim);for(let Xt=0;Xt<wt;Xt++)Te.push([T((en-gt)/wt,.24,.14),ae++%2?"#ffffff":"#e8132f",gt+(Xt+.5)*(en-gt)/wt,Wt,1.08]);Me.push(Wt)});for(let[Be,$e]of[[-Se/2,Me[0]],[Se/2,Me[A-1]]])se.push([L(.09,.11,$e+.3,10),"#10183a",Be,($e+.3)/2,1.08],[Y(.17,12,8),"#ffd02e",Be,$e+.38,1.08],[L(.26,.3,.12,14),"#10183a",Be,.06,1.08]);Rr.add(me(se),new xt(J(Te,0),fd));let ye=de<900?de/16.6:de*.6/16.6,ve=Math.min(A,Math.max(1,Math.ceil((de<900?128:150)/ye/R))),Oe=window.placeLimite(C,ve),Ge=(de<900?19:23)/ye;Ss.v=1,Ss.p.set(V.bilan[0]+(Oe<0?0:(q(Oe)+q(Oe+ve-1))/2),Oe<0?-.55+Me[A>>1]:-.43+Math.max(...Me.slice(Oe,Oe+ve))+Ge,1.2)}M&&ct==="bilan"&&zc(0),a()},xd=function(){if(Ts===i.pion)return;Ts=i.pion,Ti.children.slice().forEach(fe);let v=(M,C=0,A=0,b=0,D=0)=>{let R=new xt(M,Bc);R.position.set(C,A,b),R.rotation.y=D,R.castShadow=!0,Ti.add(R)};if(Ts==="chapeau")v(aa([[0,.02],[.9,.1],[.97,.18],[.93,.22],[.6,.16],[.56,.2],[.57,.42],[.54,.44],[.56,1.2],[.6,1.33],[.55,1.38],[0,1.38]]));else if(Ts==="coupe"){v(aa([[0,0],[.5,0],[.5,.12],[.36,.16],[.32,.3],[.1,.4],[.09,.7],[.2,.78],[.5,1.05],[.62,1.5],[.64,1.85],[.6,1.86],[.55,1.5],[.4,1.15],[0,1]]));for(let M of[1,-1])v(new ti(.24,.055,8,24),M*.68,1.42)}else if(Ts==="fusee"){v(aa([[0,.3],[.3,.3],[.36,.45],[.42,.9],[.36,1.4],[.2,1.8],[0,2.05]]));for(let M=0;M<3;M++){let C=new ei([[.3,.9],[.85,.35],[.85,0],[.3,.35]].map(b=>new be(...b))),A=new Xi(C,{depth:.08,bevelSize:.02,bevelThickness:.02});A.translate(0,0,-.04),v(A,0,0,0,M*ji/3+.5)}}else v(aa([[0,0],[.62,0],[.66,.08],[.62,.2],[.46,.28],[.42,.36],[.27,.55],[.21,.95],[.22,1.12],[.36,1.18],[.36,1.24],[.2,1.28],..._d(.37,1.6,.6)]));Ti.scale.setScalar(1.12),a()},Gc=function(v,M,C=.12){return new Promise(A=>{if(Ot.matches||M<=v)return Lr(M),A();Pr=!0;let b=v;(function D(){if(b>=M)return Pr=!1,Lr(M),er(Gt.position.x,.3,Gt.position.z,16,"#ffd34d"),A();let R=Go(b),G=Go(b+1),q=Math.atan2(G.x-R.x,G.z-R.z);gn(C,0,Q=>{Gt.position.lerpVectors(R,G,Q),Gt.position.y=.2+Math.sin(Q*Math.PI)*1.15,Ti.rotation.x=Math.sin(Q*Math.PI)*.22,Gt.rotation.y=q,Ti.scale.set(1.12,1.12*(1+Math.sin(Q*Math.PI)*.12),1.12),Qi.position.set(Gt.position.x,.23,Gt.position.z),a()},()=>{Son.pas(b),zt[(b+1)%32].h=-.16,b++,D()})})()})},er=function(v,M,C,A,b){if(!Ot.matches)for(let D=0;D<A;D++){let R=rt(0,ji),G=rt(1,3.2);ko(v,M,C,Math.cos(R)*G,rt(1.5,4.5),Math.sin(R)*G,D%3?b:"#fff",rt(.5,.95),rt(.5,1.1))}},Hc=function(v){if(!Ot.matches)for(let M=0;M<4;M++)An(M*.28,()=>{let C=v.x+rt(-2.4,2.4),A=v.y+rt(1,2.6),b=v.z+rt(-1,1),D=["#ffc83a","#ff4d5e","#35b6ff","#3ddc84","#c77dff"];for(let R=0;R<60;R++){let G=rt(0,ji),q=Math.acos(rt(-1,1)),Q=rt(3,6);ko(C,A,b,Math.sin(q)*Math.cos(G)*Q,Math.cos(q)*Q+1.5,Math.sin(q)*Math.sin(G)*Q,D[(R+M)%5],rt(.9,1.7),rt(.6,1.2))}})},gn=function(v,M,C,A){wi.push({d:v,t:tr+M,f:C,fin:A})},An=function(v,M){wi.push({d:0,t:tr+v,f:()=>{},fin:M})},yd=function(){let v=de>=900;return ct==="accueil"?v?{x:Math.max(340,de*.2),y:104,w:de-Math.max(340,de*.2)-14,h:Pe-104-(Pe>820?86:78)}:Ee()?{x:de*.3,y:0,w:de*.7,h:Pe-60}:(M=>({x:0,y:M[0],w:de,h:Pe-M[0]-M[1]}))(window.PlaceVille?PlaceVille():[150,170]):v?{x:0,y:86,w:de-Math.min(540,de*.42),h:Pe-110}:Ee()?{x:0,y:0,w:de*.42,h:Pe-64}:{x:0,y:58,w:de,h:Pe*.4-58}},ws=function(v=ct){ct=v;let M=yd(),C=2*Math.tan(n.fov*Math.PI/360),A,b,D,R=0,G=.93;if(v==="accueil"||v==="mois"?(A=S?19.6:de<900?21.9:23.4,b=de>=900&&v==="accueil"?22.6:20.8,D=[0,0,S?.1:de>=900&&v==="accueil"?1.1:.35],G=S?.8:de<900&&!Ee()?1.2:.98,S&&(b=18),de>=900&&v==="accueil"&&(R=-.07),v==="mois"&&!S&&(G=.75,R=.12)):v==="epargne"?(A=14.8,b=9.6,D=[0,2.7,V.epargne[1]],G=.17,R=-.1):v==="bilan"?(A=16.6,b=8.6,D=[V.bilan[0],2.1,0],G=.17,R=.12):v==="factures"?(A=16.4,b=8,D=[V.factures[0],1.35,V.factures[1]],G=.3,R=-.1):(A=16,b=8,D=[V.achats[0],.9,-.6],G=.4,R=-.14),de>=900&&v!=="accueil"&&v!=="mois"&&(G+=.03),st.x=D[0],st.y=D[1],st.z=D[2],st.r=Math.max(b/(C*M.h/Pe),A/(C*M.w/de*de/Pe)),st.a=R,st.b=G,st.ox=de/2-(M.x+M.w/2),st.oy=Pe/2-(M.y+M.h/2),S&&v==="accueil"){let q=Pe/C,Q=(Te,Se)=>[12.8*Math.sin(Se)*q/(Te-12.8*Math.cos(Se)),12.8*Math.sin(Se)*q/(Te+12.8*Math.cos(Se)),17.6*q/(Te-12.8*Math.cos(Se))],se=0;for(let Te=1.2;Te>=.8;Te-=.04){let Se=16,Me=400;for(let Ge=0;Ge<30;Ge++){let Be=(Se+Me)/2,[$e,gt,en]=Q(Be,Te);$e+gt>M.h||en>de-4?Se=Be:Me=Be}let[ae,ye,ve]=Q(Me,Te),Oe=ve*(ae+ye);Oe>se*1.02&&(se=Oe,st.r=Me,st.b=Te,st.x=st.y=st.z=0,st.oy=Pe/2-(M.y+M.h/2)+(ae-ye)/2)}}ln.a=ln.b=0,ln.z=1,Dn()},Vo=function(){Ct.setPixelRatio(Ho()),Ct.setSize(de,Pe,!1),Ht.material.uniforms.e.value=Pe*Ho();let v=Ei==="belle"?2560:cn>=4||Ei==="legere"?1024:de<900?1536:2048;l.shadow.mapSize.x!==v&&(l.shadow.mapSize.set(v,v),l.shadow.map&&(l.shadow.map.dispose(),l.shadow.map=null)),a(),Wc=tr+.6,oa=As=0},la=function(){de=innerWidth,Pe=innerHeight;let v=de<900&&(Pe>de||Ze&&de===qc);qc=de,v!==S&&!Yc&&(Yc=!0,setTimeout(()=>window.VilleRefaire&&VilleRefaire(),200)),n.aspect=de/Pe,Vo(),(v!==Ze||!Fe.length)&&(Ze=v,tt()&&Jt(!1),Ur(I)),ce(),ws(),ca()},ca=function(){nr.style.visibility=ct==="mois"&&de<360?"hidden":"",nr.classList.toggle("etiq-mini",de<900&&(Ee()||ct==="mois"||(de<360||Pe<740)&&ct==="epargne"));let v=[],M=(A,b,D)=>v.push({h:A,p:b,pr:D});if(ct==="accueil"||ct==="mois"){if(Fe.forEach(A=>{let b=i.quartiers.find(D=>D.id===A.id);b&&M(`<button class="etq" data-a="cat" data-x="${hn(b.id)}" style="--c:${b.c}"><b>${hn(b.nom)}</b><strong class="${b.max>0&&b.reste<0?"moins":""}">${hn(b.txt)}</strong>${b.max>0?"":"<small>dépensés</small>"}</button>`,A.ancre)}),de>=900&&ct==="accueil")for(let[A,b,D,R]of[["achats",-12.6,2.1,"g"],["epargne",3.5,-12.4,"h"],["bilan",12.7,2.1,"d"],["factures",3.5,12.6,"b"]]){let G=i.panneaux[A];M(`<button class="pan ${R}" data-a="onglet" data-x="${G.x}"><b>${hn(G.nom)}</b><small>${hn(G.t)}</small></button>`,ht(b,.2,D))}}else if(ct==="epargne")En.forEach(A=>{let b=i.projets.find(D=>D.id===A.id);M(`<button class="etq haut" data-a="env" data-x="${hn(b.id)}" style="--c:${b.c}"><b>${hn(b.nom)}</b><strong>${Math.floor(b.k*100)} %</strong></button>`,ht(A.x,-.55,A.z+2.5))});else if(ct==="bilan"){let A=Si.length,b=(de<900?de:de*.6)/16.6*(A>1?Si[1].X-Si[0].X:3),D=b>=50,R=b<68?"":" €";Si.forEach(G=>M(`<div class="etq nue mo mob${R?"":" ser"}${G.vide?" vide":G.dep>G.lim&&G.lim?" trop":""}"><b>${hn(b<34?G.nom[0]:G.nom)}</b>${D&&!G.vide?`<strong>${Math.round(G.dep).toLocaleString("fr-FR")}${R}</strong>`:""}</div>`,ht(G.X,-.75,2.3))),Ss.v&&M(`<div class="etq lpan">${hn(i.motLimite)}</div>`,Ss.p)}else if(ct==="factures"){let A=(de<900?Ee()?de*.42:de:de*.6)/16.4*($i.length>1?$i[1].X-$i[0].X:2),b=A>=56,D=$i.find(R=>R.e!=="ok"&&R.ix>=0);$i.forEach(R=>M(`<div class="etq nue mo wag ${R.e}">${R.ic}<b>${R.j}</b>${b?`<strong>${hn(R.court)}</strong>`:""}</div>`,ht(R.X,-.75,V.factures[1]+2.5))),D&&M(`<button class="etq haut" data-a="fixe" data-x="${D.ix}" style="--c:${D.c}"><b>${hn(D.nom)}</b><strong>${hn(D.t)}</strong></button>`,ht(D.X,D.h+(de<900?1.5:.75),V.factures[1]+.6))}else ct==="achats"&&(Kt.forEach(A=>{M(`<div class="etq nue mo${A.ici?" sel":""}"><b>${hn(A.nom)}</b></div>`,ht(A.x,-.6,2.75)),A.t&&M(`<div class="etq nue"><strong>${hn(A.t)}</strong></div>`,ht(A.x,-.1+A.h+.35,.95))}),i.aClasser&&M(`<button class="pan q" data-a="classer"><b>${i.aClasser} à classer</b><small>Range-${i.aClasser>1?"les":"le"}</small></button>`,ht(V.achats[0]-5.4,3.4,-2.4)));let C=v.map(A=>A.h).join("");C!==Jc&&(nr.innerHTML=C,Jc=C),Zc=v.map((A,b)=>({e:nr.children[b],p:A.p,t:"",l:ct==="epargne"||/etq haut/.test(A.h)||/class="pan/.test(A.h)?nr.children[b].offsetWidth/2+(de<900&&/class="pan/.test(A.h)?32:8):0})),Cs=!0},Md=function(){for(let v of Zc){Wo.copy(v.p).project(n);let M=(Wo.x+1)/2*de,C=v.l?ut(M,v.l,de-v.l):M,A=(1-Wo.y)/2*Pe,b=`translate(${C.toFixed(1)}px,${A.toFixed(1)}px) translate(-50%,-50%)`;b!==v.t&&(v.t=b,v.e.style.transform=b)}},Xo=function(v){let M=Ht.material.uniforms;Ht.visible=!!v&&!Ot.matches,v&&(M.k.value=v[0],M.v.value=v[2],M.x.value=v[3],M.c1.value.set(v[4]),M.c2.value.set(v[5]),Ht.geometry.setDrawRange(0,Ei==="legere"?v[1]>>1:v[1]))},jo=function(v,M){if(v===ha)return;let C=vn,A=Kc[v],b=Ht.material.uniforms;if(ha=v,!C||M||Ot.matches||Rs)return vn={...A},b.op.value=1,Xo(A.p),Ur(I);let D=!1;gn(1.5,0,R=>{if(ha!==v)return;let G=R*R*(3-2*R);vn={v:C.v.clone().lerp(A.v,G),a:C.a.clone().lerp(A.a,G),b:C.b.clone().lerp(A.b,G)};for(let q of["s","g","c","nu","ar"])vn[q]=C[q]+(A[q]-C[q])*G;R<.4?b.op.value=1-R/.4:(D||(D=!0,Xo(A.p)),b.op.value=(R-.4)/.6),Ur(I)}),Dn()},Ur=function(v){I=v;let M=(A,b)=>y(A).lerp(y(b),v);p.value=v,g.value.copy(M("#ffffff","#7f97ff")).multiplyScalar(.07+.07*v),Ct.toneMappingExposure=1.05,o.color.copy(M("#dceaff","#a7b4f5")),o.groundColor.copy(M("#c79a86","#4a4590")),o.intensity=1.2-0*v,l.color.copy(M("#ffe6bd","#c3d0ff")),l.intensity=2.55-1.05*v,jn.opacity=v*.95,Ft.opacity=v*.3,qi.opacity=v*.62,Vn.opacity=.42+.14*v;let C=Qe.uniforms;C.a.value.copy(M("#14aecb","#132a73")),C.b.value.copy(M("#0a7cb8","#080f35")),C.c.value.copy(M("#6de6d8","#2c56b8")),C.h.value.copy(M("#a6e3f2","#1c2b6b")),Ie.material.uniforms.h.value.copy(M("#a6e3f2","#1c2b6b")),Ie.material.uniforms.z.value.copy(M("#3a9fe8","#060b2a"));{let A=Rt.material.uniforms;A.a.value.copy(M("#ffffff","#7683bd")),A.b.value.copy(M("#a4c0e4","#38447f")),A.l.value.copy(M("#ffe2b0","#8fa4ea")).multiplyScalar(1-.45*v),C.z.value.copy(M("#3a9fe8","#0a1038")),C.s.value.copy(M("#fff0c8","#a9beff")).multiplyScalar(1-.35*v)}if(vn){let{g:A,c:b}=vn,D=(G,q)=>G.lerp(ua.copy(bd).lerp(Sd,v),A*q);c.value.copy(vn.v),h.value.copy(vn.a),d.value.copy(vn.b),u.value=vn.s,l.intensity*=1-.5*A,l.color.lerp(ua.set("#ffb765"),b*.6*(1-v)),o.intensity*=1+.12*A,D(o.color,.4);for(let[G,q]of[["a",.78],["b",.7],["c",.6],["h",.8],["z",.8]])D(C[G].value,q);C.gris.value=A,C.s.value.multiplyScalar(1-.85*A);for(let G of["h","z"])D(Ie.material.uniforms[G].value,.85);Ie.material.uniforms.h.value.lerp(ua.set("#ffd9a0"),b*.4*(1-v)),C.h.value.lerp(ua,b*.4*(1-v)),Ie.material.uniforms.ar.value=vn.ar*(1-v);let R=Rt.material.uniforms;D(R.a.value,.55),D(R.b.value,.6),R.l.value.multiplyScalar(1-.7*A),Rt.geometry.instanceCount=Math.round(vn.nu)}ee(),a()},fa=function(v){if(Ai||(Ri=requestAnimationFrame(fa)),v-eh<10)return;eh=v,pa++;let M=wi.length||Zn.length||Jn||Pr||On.size,C=document.documentElement.classList.contains("feu")||document.getElementById("ob").classList.contains("on")||kt.cachee;if(C&&!wi.length&&pa%30)return;let A=de<900,b=v-$c,D=!M&&b>(A?2500:5e3);if(D&&(A&&b>45e3&&!s&&!Cs||pa%(A?b>15e3?4:2:b>25e3?3:2)))return;let R=v/1e3,G=R-da;da=R;let q=Math.min(.05,G||.016);tr+=Math.min(.12,G||.016);let Q=Ot.matches?0:q;St+=Q,De.value=St;for(let ae=wi.length-1;ae>=0;ae--){let ye=wi[ae];if(tr<ye.t)continue;let ve=ye.d?Math.min(1,(tr-ye.t)/ye.d):1;ye.f(ve),ve>=1&&(wi.splice(ae,1),ye.fin&&ye.fin())}let se=Ot.matches?1:1-Math.exp(-q*ai);for(let ae in We){let ye=ae==="a"?st.a+ln.a:ae==="b"?ut(st.b+ln.b,.1,1.35):ae==="r"?st.r*ln.z:st[ae];We[ae]+=(ye-We[ae])*se,Math.abs(ye-We[ae])<1e-4&&(We[ae]=ye)}let Te=[We.x,We.y,We.z,We.r,We.a,We.b,We.ox,We.oy,de,Pe],Se=Te.some((ae,ye)=>ae!==Qc[ye]);if(Se){Qc=Te;let ae=Math.cos(We.b);n.position.set(We.x+Math.sin(We.a)*ae*We.r,We.y+Math.sin(We.b)*We.r,We.z+Math.cos(We.a)*ae*We.r),n.lookAt(We.x,We.y,We.z),n.setViewOffset(de,Pe,We.ox,We.oy,de,Pe),n.near=Math.max(.5,We.r-48),n.far=We.r+190,n.updateProjectionMatrix(),n.updateMatrixWorld(),Ie.position.set(n.position.x,-1.3,n.position.z),Rt.material.uniforms.C.value.copy(n.position),Ht.material.uniforms.o.value.set(We.x,0,We.z);let ye=Math.round(We.x/3)*3,ve=Math.round(We.z/3)*3;(l.target.position.x!==ye||l.target.position.z!==ve)&&(l.position.set(ye-11,23,ve+12),l.target.position.set(ye,0,ve),a())}let Me=ae=>Math.abs(We.x-V[ae][0])>21||Math.abs(We.z-V[ae][1])>24;if(!Me("accueil")){for(let ve of Fe)ve.to&&(ve.roue?ve.to.rotation.z=St*.35:(ve.to.rotation.y=Math.sin(St*.5+ve.cx)*.7,ve.to.position.y=ve.ty+Math.sin(St*1.6+ve.cx)*.07)),ve.tram&&(ve.tram.position.x=ve.tx+Math.sin(St*.6)*.72);nt.forEach((ve,Oe)=>{ve.s+=ve.v*ve.sens*Q;let[Ge,Be,$e]=zo(ve.s,ve.k,ve.sens);ie(Je,Oe,Ge,.03,Be,1,1,1,$e),ie(qn,Oe,Ge,.03,Be,1,1,1,$e),ie(Yn,Oe,Ge,.05,Be,1.3,1,.95,$e)}),ie(Yn,5,Gt.position.x,.22+0*St,Gt.position.z,2.1,1,2.1),Je.instanceMatrix.needsUpdate=qn.instanceMatrix.needsUpdate=Yn.instanceMatrix.needsUpdate=!0,Pr||(Ti.position.y=Math.abs(Math.sin(St*2.1))*.13,Ti.rotation.x*=.9,Gt.rotation.y+=(Math.sin(St*.6)*.5-Gt.rotation.y)*.05);let ae=1+St*.7%1*.8;Qi.scale.set(ae,1,ae),Qi.material.opacity=Ot.matches?.6:.9*(1-St*.7%1);let ye=!1;zt.forEach((ve,Oe)=>{let Ge=(Oe===Nr?.3:0)-ve.h;Math.abs(Ge)>.002&&(ve.h+=Ge*(1-Math.exp(-q*11)),Math.abs((Oe===Nr?.3:0)-ve.h)<.002&&(ve.h=Oe===Nr?.3:0),_s(ve,Oe),ye=!0)}),ye&&ue(Ci.n,Ci.k)}if(!Me("epargne")){for(let ae of En)ae.k<1&&ae.g!==void 0&&ie(Bt,ae.g,ae.x+1.45*ae.e,-.55+8.1*ae.e,ae.z-1.45*ae.e,ae.e,ae.e,ae.e,Math.sin(St*.35+ae.x)*.8+.6);Bt.instanceMatrix.needsUpdate=!0}if(!Me("achats")){let ae=V.achats[0]+Math.sin(St*.16)*6;Ji.position.x=ae,Ms.position.set(ae,2.9+Math.sin(St*.55)*.7,-.9+Math.sin(St*.31)*1.4)}ct==="factures"&&!Ot.matches&&St-(on.pf||0)>.55&&(on.pf=St,ko(on.position.x+on.fumee,1.35,V.factures[1]+.6,.5,4.2,0,"#ffffff",.9,1.1)),Rt.visible=We.b<.62,Rt.visible&&at(),Ie.visible=We.b<.72,ys.position.set((St*.5+20)%120-60,-1.2+Math.sin(St*1.2)*.05,-42),ys.rotation.z=Math.sin(St)*.05,yi.visible&&(yi.rotation.z=Math.sin(St*1.1)*.012);for(let ae=Zn.length-1;ae>=0;ae--){let ye=Zn[ae];if(ye.t+=q,ye.t>ye.vie){Zn.splice(ae,1);continue}ye.vy-=9*q,ye.x+=ye.vx*q,ye.y+=ye.vy*q,ye.z+=ye.vz*q,ye.r+=ye.w*q}if((Zn.length||Ir.count)&&(Zn.forEach((ae,ye)=>{let ve=ae.s*Math.min(1,(ae.vie-ae.t)*4);Ir.setMatrixAt(ye,N.compose(he.set(ae.x,ae.y,ae.z),F.setFromEuler(X.set(ae.r,ae.r*.7,ae.r*.4)),O.set(ve,ve,ve))),oe(Ir,ye,ae.c)}),Ir.count=Zn.length,we(Ir)),(Se||Cs)&&(Md(),Ed(),Cs=!1),ma){ma=null;let ae=oh(th,nh),ye=ae&&ae.t==="jour"?ae.id:-1;ye!==Nr&&(Nr=ye,Dn()),Un.style.cursor=ae?"pointer":"grab"}if(s>0&&(s>1||pa%2===0||!wi.length)&&(Ct.shadowMap.needsUpdate=!0,s--),Td(),Ct.render(t,n),Ei==="auto"&&tr>Wc&&!D&&!C&&G<.5&&location.hash!=="#net"&&(oa++,As+=G,As>.9)){let ae=As/oa;if(oa=As=0,ae>.0215&&cn<Es.length-1){Xc=Math.max(Xc,cn+1),cn+=ae>.04?2:1,cn=Math.min(cn,Es.length-1),Vo();try{localStorage.setItem(Vc,JSON.stringify({c:cn,w:de,t:Date.now()}))}catch{}}}},oh=function(v,M){rh.set(v/de*2-1,1-M/Pe*2),ih.setFromCamera(rh,n);let C=ih.ray,A=1e9,b=null,D=(R,G,q,Q,se,Te,Se)=>{if(qo.min.set(R,G,q),qo.max.set(Q,se,Te),C.intersectBox(qo,ah)){let Me=ah.distanceToSquared(C.origin);Me<A&&(A=Me,b=Se)}};if(ct==="epargne")En.forEach(R=>D(R.x-1.5*R.e,-.6,R.z-1.5*R.e,R.x+1.5*R.e,6.4*R.e,R.z+1.5*R.e,{t:"projet",id:R.id}));else if(ct==="bilan")Si.forEach(R=>R.vide||D(R.X-1*R.e,-.6,-1,R.X+1*R.e,Math.max(.8,R.h),1,{t:"mois",id:R.m}));else if(ct==="factures")$i.forEach(R=>D(R.X-R.w/2,-.5,V.factures[1]+.1,R.X+R.w/2,R.h,V.factures[1]+1.1,{t:"facture",id:R.ix}));else if(ct==="achats")je.forEach(R=>D(R.x-.8,R.y,R.z-.5,R.x+.8,R.y+.62,R.z+.5,{t:"achat",id:R.id}));else if(zt.forEach((R,G)=>{G<=i.nb&&D(R.x-R.w/2,-.2,R.z-R.d/2,R.x+R.w/2,.2,R.z+R.d/2,{t:"jour",id:G})}),Fe.forEach(R=>{D(R.cx-R.w/2,-.1,R.cz-R.d/2,R.cx+R.w/2,.3,R.cz+R.d/2,{t:"cat",id:R.id}),D(R.cx-R.w/2+.2,.3,R.cz-R.d/2+.2,R.cx+R.w/2-.2,1.3,R.cz+R.d/2-.8,{t:"cat",id:R.id})}),ct==="accueil")for(let[R,G,q]of[["ops",-1,0],["evol",1,0],["epargne",0,-1],["factures",0,1]])D(G?Math.min(G*(z+.7),G*23):-1,-1,q?Math.min(q*(te+.7),q*23):-1,G?Math.max(G*(z+.7),G*23):1,.6,q?Math.max(q*(te+.7),q*23):1,{t:"page",id:R});return b},Td=function(){if(ct==="accueil"||Jn){Pi.visible=!1,Ct.setScissorTest(!1);return}if(de<900){if(Pi.visible=!1,Ee())Ct.setScissor(0,0,de*.42+4,Pe);else{let b=Math.ceil(Pe*.4)+20;Ct.setScissor(0,Pe-b,de,b)}Ct.setScissorTest(!0);return}Ct.setScissorTest(!1);let v,M,C=de,A=Pe;if(de>=900){let b=Math.min(520,de*.42-30);C=de-20,v=de-18-b+4,M=100,A=Pe-32}else Ee()?(v=de*.42+4,M=0):(v=0,M=Math.ceil(Pe*.4)+18);Pi.visible=!0,Pi.material.uniforms.r.value.set(v/de*2-1,1-A/Pe*2,C/de*2-1,1-M/Pe*2)},Ed=function(){dh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),uh.setFromProjectionMatrix(dh);for(let[v,M,C]of wd){Yo.center.copy(M),Yo.radius=C;let A=uh.intersectsSphere(Yo);for(let b of v)b.visible=A;if(v[0]===w[0])for(let b of Fe)b.g.visible=A}},r=new AbortController,e={signal:r.signal};Ct.shadowMap.enabled=!0,Ct.shadowMap.type=Co,Ct.shadowMap.autoUpdate=!1,Xe.tonemapping_pars_fragment=Xe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping(vec3 k){k=max(k*toneMappingExposure,0.);float g=dot(k,vec3(.25,.65,.1));k=max(mix(vec3(g),k,1.14),0.);float p=max(max(k.r,k.g),max(k.b,1e-4)),q=p<.72?p:.72+.28*(1.-exp((.72-p)/.28));k*=q/p;return mix(k,vec3(q),.35*smoothstep(1.05,2.4,p));}"),Ct.toneMapping=Pc,Ct.info.autoReset=!0;{let v="shadowmap_pars_fragment",M=Xe[v],C=M.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),A=M.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )");C>0&&A>C&&(Xe[v]=M.slice(0,C)+`#if defined( SHADOWMAP_TYPE_PCF )
vec2 e=1./shadowMapSize,q=shadowCoord.xy*shadowMapSize-.5,f=fract(q),b=(floor(q)+.5)*e;float z=shadowCoord.z;
#define O(x,y) texture2DCompare(shadowMap,b+vec2(x,y)*e,z)
f=f*f*(3.-2.*f);vec3 l0=vec3(O(-1.,-1.),O(0.,-1.),O(1.,-1.)),l1=vec3(O(-1.,0.),O(0.,0.),O(1.,0.)),l2=vec3(O(-1.,1.),O(0.,1.),O(1.,1.));vec3 w=vec3(1.-f.x,1.,f.x)*.5;shadow=(dot(l0,w)*(1.-f.y)+dot(l1,w)+dot(l2,w)*f.y)*.5;
#undef O
`+M.slice(A))}let t=new fo,n=new sn(26,1,1,260);t.matrixWorldAutoUpdate=!0;let i=window.Monde(),s=3,a=()=>{s=Math.max(s,2)},o=new To("#fff","#7a8",1),l=new wo("#fff",3);l.castShadow=!0,l.shadow.mapSize.set(1536,1536),l.shadow.bias=-5e-4,l.shadow.normalBias=.035,l.shadow.radius=2.5,Object.assign(l.shadow.camera,{left:-15.5,right:15.5,top:15.5,bottom:-15.5,near:1,far:70}),t.add(o,l,l.target);let c={value:new Ne("#46c07c")},h={value:new Ne("#3fbf72")},d={value:new Ne("#3fbf72")},u={value:0},p={value:0},g={value:new Ne("#fff")},x=new ds({color:"#fff",vertexColors:!0,shininess:46,specular:"#36363e"});x.onBeforeCompile=v=>{Object.assign(v.uniforms,{uN:p,uR:g,uV:c,uA:h,uB:d,uS:u}),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 sp;varying float vG,vH;varying vec2 vV;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vV=vec2(step(1.5,sp.x),0.);
#ifdef USE_INSTANCING
 vH=normalize(mat3(instanceMatrix)*objectNormal).y;vV.x*=2.;vV.y=fract(instanceMatrix[3].x*3.7+instanceMatrix[3].z*1.9);
#else
 vH=objectNormal.y;
#endif`).replace("#include <color_vertex>",`vColor=color;vG=sp.y;
#ifdef USE_INSTANCING_COLOR
 vColor=mix(color,color*instanceColor,min(sp.x,1.));
#endif`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying float vG,vH;varying vec2 vV;uniform float uN,uS;uniform vec3 uR,uV,uA,uB;`).replace("#include <color_fragment>",`#include <color_fragment>
float he=min(vV.x,1.);diffuseColor.rgb=mix(diffuseColor.rgb,(vV.x>1.5?mix(uA,uB,vV.y):uV)*diffuseColor.g*1.9,he);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,1.),uS*mix(.05*smoothstep(.8,.97,vH),.66*smoothstep(.1,.6,vH),he)*(1.-vG));`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vG*uN*vec3(1.05,.6,.19);float li=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);totalEmissiveRadiance+=li*uR*(1.-vG);")};let f=(v,M={})=>new ds({color:v,shininess:30,specular:"#26262b",...M}),y=(v,M=0)=>new Ne(v).lerp(new Ne(M<0?"#0b1030":"#ffffff"),Math.abs(M)),_=(v,M)=>"#"+y(v,M).getHexString(),m=(v,M,C,A=.05,b=2)=>new Tr(v,M,C,b,Math.min(A,v/2.1,M/2.1,C/2.1)),T=(v,M,C)=>new Qn(v,M,C),L=(v,M,C,A=16)=>new hs(v,M,C,A),P=(v,M,C)=>{let A=new ei;A.moveTo(-v/2,0),A.lineTo(v/2,0),A.lineTo(0,M),A.closePath();let b=new Xi(A,{depth:C,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});return b.translate(0,0,-C/2),b},N=new qe,H=new bn,F=new bn,X=new as,he=ht(0,0,0),O=ht(0,0,0),ne=ht(1,1,1),me=(v,M=!0)=>{let C=new xt(J(v),x);return C.castShadow=M,C.receiveShadow=!0,C},Le=v=>(v.updateMatrix(),v.matrixAutoUpdate=!1,v),fe=v=>{v.traverse(M=>{M.geometry&&M.geometry.dispose()}),v.removeFromParent()},$=(v,M,C=x,A=!0)=>{let b=new mo(v,C,M);return b.castShadow=A,b.receiveShadow=!0,b.frustumCulled=!1,b.count=0,b.instanceColor=new _i(new Float32Array(M*3).fill(1),3),t.add(b),b},ie=(v,M,C,A,b,D=1,R=D,G=D,q=0,Q=0)=>v.setMatrixAt(M,N.compose(he.set(C,A,b),F.setFromEuler(X.set(0,q,Q)),O.set(D,R,G))),K=new Ne,oe=(v,M,C)=>v.setColorAt(M,K.set(C)),we=v=>{v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0)},E=(v,M,C,A=.15,b=.2,D=0)=>[T(A,b,.03),"*",v,M,C,0,D,0],S=innerWidth<900&&innerHeight>innerWidth,W=S?6:8,le=S?10:8,z=S?8:10,te=S?12:10,B=S?4.6:6.4,k=S?8.6:6.4,Z=S?.35:.55,pe=S?1.13:1,V={accueil:[0,0],achats:[-30.5,0],epargne:[0,-28],bilan:[30.5,0],factures:[0,28]},w=[0,1,2,3,4].map(v=>{let M=[],C=["#fff4e2","#ffffff","#f3f6ff"][v%3];if(v===1||v===4){let A=v===1?1.5:1.2;M.push([m(.82,A,.78,.05,1),C,0,A/2],[m(.92,.12,.88,.05,1),"=",0,A+.05],[m(.3,.2,.3,.04,1),"=-.25",.15,A+.2,-.1],[T(.2,.3,.06),"=-.3",0,.15,.38]);for(let b=.55;b<A-.1;b+=.36)for(let D of[-.24,0,.24])M.push(E(D,b,.4),E(.42,b,D,.15,.2,Math.PI/2),E(-.42,b,D,.15,.2,Math.PI/2))}else M.push([m(.84,.66,.8,.05,1),C,0,.33],[P(1.04,.5,.9),"=",0,.64],[m(.15,.4,.15,.02,1),"=-.3",.26,1,-.18],[T(.2,.34,.05),"=-.3",0,.17,.4]),M.push(E(-.27,.38,.41),E(.27,.38,.41),E(.43,.36,.18,.15,.2,Math.PI/2),E(.43,.36,-.18,.15,.2,Math.PI/2),E(-.43,.36,.18,.15,.2,Math.PI/2),E(0,.82,.47,.14,.14));return $(J(M),16)}),ge=[],j=v=>{ie(w[v.t],v.i,v.x,v.y,v.z,v.sx*pe,v.sy*pe,v.sx*pe,0,v.rz),w[v.t].instanceMatrix.needsUpdate=!0,a()},Y=(v,M=20,C=14)=>new Sr(v,M,C),Ce=(v,M,C,A)=>{let b=new ei,D=v/2-A,R=M/2-A;b.absarc(D,R,A,0,Math.PI/2),b.absarc(-D,R,A,Math.PI/2,Math.PI),b.absarc(-D,-R,A,Math.PI,Math.PI*1.5),b.absarc(D,-R,A,Math.PI*1.5,ji);let G=new Xi(b,{depth:C,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:12});return G.rotateX(-Math.PI/2),G},Re=null;He("epargne",15.4,9.6,[[m(13.4,.08,1.2,.03,1),"#e9edf8",0,.02,3.2]]);{let v=[[m(15.4,.1,1.7,.03,1),"#9aa3bf",0,0,.6],[m(12.6,.26,1.1,.05,1),"#e9edf8",0,.06,-.95],[T(12.6,.03,.12),"#ffc83a",0,.2,-.48]];for(let M of[-1,1]){v.push([m(13.4,.22,1.9,.04,1),"#dfe5f5",M*14.3,-.06,.6],[m(13.4,.16,.12,.02,1),"#f0283f",M*14.3,.12,1.5],[m(13.4,.16,.12,.02,1),"#f0283f",M*14.3,.12,-.3]);for(let C=0;C<4;C++)v.push([T(.55,1.7,1.5),"#c3cce2",M*(9.7+C*3.2),-1,.6])}for(let M of[.22,.98])v.push([T(41,.07,.08),"#5b647d",0,.12,M]);for(let M=0;M<52;M++)v.push([T(.16,.05,1.15),"#7a5236",-20+M*.785,.075,.6]);v.push([m(4.6,1.5,1.5,.05,1),"#fff7e8",4.3,.8,-2.7],[P(1.8,.75,4.9),"#8a6bff",4.3,1.5,-2.7,0,Math.PI/2],[m(1.1,2.9,1.1,.05,1),"#fff7e8",1.6,1.45,-2.7],[new dn(.95,.9,4),"#8a6bff",1.6,3.3,-2.7,0,Math.PI/4],[L(.38,.38,.08,20),"#fff",1.6,2.35,-2.12,Math.PI/2],[T(.05,.26,.03),"#10183a",1.6,2.46,-2.06],[T(.2,.05,.03),"#10183a",1.69,2.35,-2.06],[T(.6,.95,.06),"#8a6bff",3.4,.5,-1.93],E(4.5,.95,-1.93,.55,.5),E(5.6,.95,-1.93,.55,.5),[m(4.4,.1,1.1,.03,1),"#8a6bff",4.3,1.5,-1.5]);for(let[M,C]of[[-.32,-.32],[.32,-.32],[-.32,.32],[.32,.32]])v.push([L(.05,.05,1.5,6),"#5b647d",-5.4+M,.75,-2.6+C]);v.push([L(.7,.62,1,14),"#ff9d52",-5.4,1.95,-2.6],[new dn(.82,.5,14),"#f0283f",-5.4,2.7,-2.6]),He("factures",16.6,9.6,v)}He("bilan",16.6,9.6,[[m(14.6,.08,3.4,.03,1),"#e9edf8",0,0,0]]);{let v=[[m(15.2,.12,6.4,.05,1),"#cdd5ea",0,0,.2],[m(15.2,.3,1.3,.05,1),"#aab4d2",0,-.1,-4.1]];for(let M of[2.1,-2.5])v.push([T(15,.05,.09),"#6b7597",0,.09,M]);for(let M=0;M<8;M++)v.push([L(.13,.16,.34,10),"#ffc83a",-6.6+M*1.9,.2,-4.35]);v.push([m(3,1.5,1.7,.05,1),"#ffffff",-5.6,.78,-2.6],[P(1.95,.75,3.2),"#3a63ff",-5.6,1.5,-2.6,0,Math.PI/2],[T(1.1,1,.05),"#ffc83a",-6.2,.55,-1.73],[T(.6,.4,.05),"*",-4.75,.9,-1.73],...[[-2.6,0,"#ff8a2b"],[-2.6,1,"#3cb8ff"],[-.8,0,"#ff4fa3"],[3.4,0,"#1fbf6b"],[3.4,1,"#ffc61a"],[5.1,0,"#8a4dff"]].map(([M,C,A])=>[m(1.55,.58,.95,.03,1),A,M,.36+C*.6,-2.75]),[L(.5,.75,2.6,16),"#fff",7,1.3,-3.2],[L(.62,.66,.5,16),"#f0283f",7,1.4,-3.2],[L(.42,.42,.5,12),"*",7,2.85,-3.2],[new dn(.6,.5,16),"#f0283f",7,3.35,-3.2],[L(.7,.7,.08,16),"#f0283f",7,2.6,-3.2]),He("achats",16.6,9.8,v)}let De={value:0},Ie=new xt(new Sr(180,24,12),new an({side:Yt,depthWrite:!1,uniforms:{n:p,ar:{value:0},h:{value:new Ne},z:{value:new Ne}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float n,ar;uniform vec3 h,z;float r(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(h,z,smoothstep(0.,.32,y));k+=vec3(.2,.1,.02)*exp(-y*16.)*(1.-n*.85);vec2 g=vec2(atan(v.x,v.z)*90.,v.y*110.);vec2 c=floor(g);float s=r(c);vec2 f=fract(g)-.5;if(ar>.0){float an=acos(dot(v,normalize(vec3(.1,-.12,-1.)))),b=(an-.235)/.05;k+=ar*.55*clamp(vec3(1.-abs(b-.85)*2.6,1.-abs(b-.5)*2.6,1.-abs(b-.18)*2.6),0.,1.)*smoothstep(.0,.05,v.y);}k+=n*step(.965,s)*smoothstep(.22,.0,length(f))*(.5+.5*s);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));Ie.frustumCulled=!1,t.add(Ie);let Ye=(()=>{let C=new Uint8Array(262144),A=new Float32Array(256*256),b=[],D=[];for(let se=0;se<26;se++){let Te=2+(se*se*.034|0)+(Math.random()*3|0),Se=rt(-1.05,1.05)+(se%5===4?1.5:0);D.push([Math.round(Math.cos(Se)*Te),Math.round(Math.sin(Se)*Te),rt(0,ji),1/Math.pow(Te,1.12)])}let R=D.map(se=>Float32Array.from({length:256},(Te,Se)=>(1-Math.abs(Math.sin(Se/256*Math.PI+se[2])))*se[3]));for(let se=0;se<256;se++)for(let Te=0;Te<256;Te++){let Se=0;for(let Me=0;Me<26;Me++)Se+=R[Me][D[Me][0]*Te+D[Me][1]*se&255];A[se*256+Te]=Se}let G=1e9,q=-1e9;for(let se of A)se<G&&(G=se),se>q&&(q=se);for(let se=0;se<64;se++)b.push([(se%8+rt(.08,.92))/8,((se/8|0)+rt(.08,.92))/8]);for(let se=0;se<256;se++)for(let Te=0;Te<256;Te++){let Se=se*256+Te,Me=(wt,Wt)=>A[(Wt+256)%256*256+(wt+256)%256],ae=(Me(Te+1,se)-Me(Te-1,se))/(q-G)*13,ye=(Me(Te,se+1)-Me(Te,se-1))/(q-G)*13,ve=Te/256,Oe=se/256,Ge=ve*8|0,Be=Oe*8|0,$e=9,gt=9;for(let wt=-1;wt<=1;wt++)for(let Wt=-1;Wt<=1;Wt++){let Xt=b[(Be+wt+8)%8*8+(Ge+Wt+8)%8],zn=Math.abs(Xt[0]-ve),ir=Math.abs(Xt[1]-Oe);zn>.5&&(zn=1-zn),ir>.5&&(ir=1-ir);let Li=Math.sqrt(zn*zn+ir*ir)*8;Li<$e?(gt=$e,$e=Li):Li<gt&&(gt=Li)}let en=1-Math.min(1,(gt-$e)/.3);C[Se*4]=ut(128+ae*127,0,255),C[Se*4+1]=ut(128+ye*127,0,255),C[Se*4+2]=en*en*en*255,C[Se*4+3]=(A[Se]-G)/(q-G)*255}let Q=new ls(C,256,256,yn);return Q.wrapS=Q.wrapT=Vs,Q.magFilter=rn,Q.minFilter=vr,Q.generateMipmaps=!0,Q.anisotropy=4,Q.needsUpdate=!0,Q})(),ft=[-44,-44,88,88],ke=(()=>{let C=new Uint16Array(123904),A=[[0,0,z+.8,te+.8],[...V.achats,8.6,5.2],[...V.bilan,8.6,5.1],[...V.epargne,8,5.1],[...V.factures,8.6,5.1]];for(let D=0;D<352;D++)for(let R=0;R<352;R++){let G=ft[0]+(R+.5)/352*ft[2],q=ft[1]+(D+.5)/352*ft[3],Q=99;for(let[se,Te,Se,Me]of A){let ae=Math.abs(G-se)-Se+1.4,ye=Math.abs(q-Te)-Me+1.4;Q=Math.min(Q,Math.hypot(Math.max(ae,0),Math.max(ye,0))+Math.min(Math.max(ae,ye),0)-1.4)}C[D*352+R]=nd.toHalfFloat(Q)}let b=new ls(C,352,352,Yu,_r);return b.magFilter=b.minFilter=rn,b.needsUpdate=!0,b})(),Qe=new an({uniforms:{t:De,a:{value:new Ne},b:{value:new Ne},c:{value:new Ne},h:{value:new Ne},z:{value:new Ne},s:{value:new Ne},so:{value:ht(.3,.5,-.8).normalize()},n:p,gris:{value:0},w:{value:Ye},r:{value:ke},R:{value:new _t(...ft)}},vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p;uniform float t,n,gris;uniform vec3 a,b,c,h,z,s,so;uniform vec4 R;uniform sampler2D w,r;
void main(){vec2 q=p.xz;float d=texture2D(r,(q-R.xy)/R.zw).r;vec3 e=cameraPosition-p;float dv=length(e);e/=dv;
vec4 A=texture2D(w,q*.043+vec2(t*.0085,t*.0052)),B=texture2D(w,q.yx*.0290+vec2(-t*.0060,t*.0074));
vec2 g=(A.xy+B.xy-1.)*2.;float loin=1./(1.+dv*.011);vec3 N=normalize(vec3(g.x*.46*loin,1.,g.y*.46*loin));
float fond=smoothstep(-.4,4.2,d+(A.a-.5)*1.6),large=smoothstep(4.,30.,d);
vec3 k=mix(c,a,fond);k=mix(k,b,large);k*=.86+(A.a+B.a)*.17;
k+=(1.-gris*.85)*A.b*B.b*4.*(1.-fond)*mix(vec3(.45,.5,.4),vec3(.06,.12,.2),n)+A.b*(1.-large*.75)*mix(.07,.008,n);
float F=.03+.97*pow(1.-max(dot(N,e),0.),5.);vec3 v=reflect(-e,N);k=mix(k,mix(h,z,smoothstep(0.,.5,v.y)),min(F,.72)*.9);
vec3 m=normalize(so+e);float l=max(dot(N,m),0.);k+=s*(pow(l,300.)*1.4+pow(l,40.)*.1)*mix(1.,.38,smoothstep(.35,.8,e.y));
float om=smoothstep(.52,.72,texture2D(w,q*.0062+vec2(t*.0016,.3)).a)*smoothstep(1.,8.,d)*(1.-n)*.17;k*=1.-om;
float o=(A.a-.5)*.75+(B.a-.5)*.5,x=d+o*.55-.12*sin(t*.8+q.x*.25);float f=smoothstep(.42,.24,x);float y=fract(d*.34-t*.075+o*.25),u=smoothstep(.12,.0,abs(y-.5))*smoothstep(3.4,.5,d)*smoothstep(.25,.6,A.a+A.b*.4);
k=mix(k,mix(vec3(1.),vec3(.6,.72,.98),n),max(f*.95,u*.55));
k=mix(k,h+vec3(.2,.1,.02)*(1.-n*.85),smoothstep(55.,175.,dv));k=mix(k,dot(k,vec3(.25,.6,.15))*mix(vec3(.8,.98,1.14),vec3(.62,.85,1.5),n),gris*.95);k*=1.-gris*.14;gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`});Qe.uniforms.r.value.wrapS=Qe.uniforms.r.value.wrapT=kn;{let v=new xt(new Wi(420,420),Qe);v.rotation.x=-Math.PI/2,v.position.y=-1.25,v.renderOrder=.5,t.add(Le(v))}Ie.renderOrder=.6;let Ke=(()=>{let v=document.createElement("canvas");v.width=v.height=64;let M=v.getContext("2d"),C=M.createRadialGradient(32,32,0,32,32,32);return C.addColorStop(0,"rgba(255,255,255,1)"),C.addColorStop(.25,"rgba(255,255,255,.45)"),C.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=C,M.fillRect(0,0,64,64),new Zs(v)})(),xi=new Wi(1,1).rotateX(-Math.PI/2),Vn=new Pn({map:Ke,color:"#0b1a3a",transparent:!0,opacity:.5,depthWrite:!1}),qi=new Pn({map:Ke,color:"#ffb255",transparent:!0,opacity:0,depthWrite:!1,blending:Ro}),Ut=$(xi,60,Vn,!1),yt=$(xi,64,qi,!1);Ut.receiveShadow=yt.receiveShadow=!1,Ut.renderOrder=1,yt.renderOrder=2;let ni=S?v=>v<6?[0,v]:v<16?[v-6,6]:v<22?[10,22-v]:[32-v,0]:v=>v<8?[8,8-v]:v<16?[16-v,0]:v<24?[0,v-16]:[v-24,8],re=(v,M)=>v===0?-M:v===M?M:v*2-M,wr=v=>{let[M,C]=ni((v%32+32)%32);return[re(C,W)*(C%W?1:(z-1.5)/W),re(M,le)*(M%le?1:(te-1.5)/le)]},Wn=document.createElement("canvas");Wn.width=2048,Wn.height=1024;let Ue=Wn.getContext("2d"),Yi=new Zs(Wn);Yi.colorSpace=Pt,Yi.anisotropy=4;let ia=new bo({map:Yi,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),ra=f("#fff"),zt=[],ii=[[3,3],[2,3],[3,2]].map(([v,M])=>$(new Tr(v-.12,.42,M-.12,3,.14),20,ra)),Er=[0,0,0],gs=[];for(let v=0;v<32;v++){let[M,C]=ni(v),A=C%W?2:3,b=M%le?2:3,D=A===b?0:A<b?1:2,[R,G]=wr(v),q=new Wi(A-.16,b-.16),Q=q.attributes.uv,se=v%8*256,Te=(v>>3)*256;for(let Se=0;Se<4;Se++)Q.setXY(Se,(se+Q.getX(Se)*A/3*256)/2048,1-(Te+(1-Q.getY(Se))*b/3*256)/1024);q.rotateX(-Math.PI/2),q.translate(R,.2,G),gs.push(q),zt.push({w:A,d:b,x:R,z:G,h:0,k:D,i:Er[D]++,c:"#fff"})}ii.forEach((v,M)=>v.count=Er[M]);let vs=Do(gs),wn=new xt(vs,ia);wn.receiveShadow=!0,wn.renderOrder=3,t.add(Le(wn));let _s=(v,M)=>{ie(ii[v.k],v.i,v.x,v.h-.02,v.z),ii[v.k].instanceMatrix.needsUpdate=!0;let C=vs.attributes.position;for(let A=0;A<4;A++)C.setY(M*4+A,.2+v.h);C.needsUpdate=!0};zt.forEach(_s);let Ar=460,Xn=$(Do([L(.31,.31,.115,18)]),Ar,f("#fff",{shininess:60})),Zi=$(new ti(.2,.022,4,16).rotateX(Math.PI/2),Ar,f("#fff"),!1),Nn=[],Cr="",Oo={"#":1},I=0,_e=1,Ee=()=>de>520&&Pe<=520,Fe=[],de=innerWidth,Pe=innerHeight,Ze=!1,et="",dt=()=>{},pn=v=>{let M=i.quartiers.find(C=>C.id===v.id);return M?M.max<=0?ut(Math.ceil(M.sp/Math.max(1,...i.quartiers.map(C=>C.sp))*5-1e-9),M.sp>0?1:0,5):ut(Math.ceil(M.reste/M.max*5-1e-9),0,5):0};{let v=["%#4ccb7e","%#37ad68","%#46c277","%#2f9e5c"],M=J([[L(.06,.09,.3,6),"#8a5a3a",0,.15],[new dn(.4,.62,8),v[3],0,.55],[new dn(.32,.55,8),v[1],0,.86],[new dn(.2,.4,8),v[0],0,1.16]]),C=[];if(!S)for(let b of[[-1,-1],[1,-1],[-1,1],[1,1]])C.push([b[0]*5.45,b[1]*5.45,.55,0]);for(let[b,D]of[["epargne",6.9],["bilan",7.4],["factures",7.5]]){let[R,G]=V[b];for(let q=0;q<34;q++){let Q=q/34*ji,se=Math.sin(Q);se>.35&&Math.abs(Math.cos(Q))<.9||C.push([R+Math.cos(Q)*rt(D-.3,D+.3),G+se*4.2,rt(.8,1.25),-.5])}}for(let b of S?[-3.98,0,3.98].flatMap(D=>[-2.73,2.73,-8.02,8.02].map(R=>[D,R])):[-3.72,3.72,0].flatMap(()=>[]))C.push([b[0],b[1],.62,.02]);let A=$(M,C.length);C.forEach(([b,D,R,G],q)=>ie(A,q,b,G,D,R,R*rt(.9,1.2),R,rt(0,6))),A.count=C.length,we(A)}let jn=new qs({map:Ke,size:2.4,color:"#ffbe62",transparent:!0,opacity:0,depthWrite:!1,blending:Ro});{let v=[],M=$(J([[L(.03,.045,1.05,6),"#29325a",0,.55],[Y(.11,10,8),"*",0,1.12]]),24),C=0,A=S?[-7.4,-3.7,0,3.7,7.4].flatMap(D=>[[-5.02,D],[5.02,D]]).concat([[-2,-9.02],[2,9.02]]):[-5.72,5.72].flatMap(D=>[-3.72,0,3.72].flatMap(R=>[[R+1.86,D],[D,R+1.86]]));for(let[D,R]of A)ie(M,C,D,0,R),ie(yt,C,D*1.05,.06,R*1.05,3,1,3),C++,v.push(D,1.12,R);for(let D=0;D<6;D++){let R=V.epargne[0]-6+D*2.4,G=V.epargne[1]+3.9;ie(M,C,R,-.55,G),ie(yt,C,R,-.44,G,2.6),C++,v.push(R,.57,G)}for(let D=0;D<6;D++){let R=V.achats[0]-7+D*2.8,G=3.9;ie(M,C,R,-.55,G),ie(yt,C,R,-.42,G,2.6),C++,v.push(R,.57,G)}M.count=C,we(M);let b=new lt;b.setAttribute("position",new Ve([...v,V.achats[0]+7,2.3,-3.2],3)),t.add(new Ys(b,jn))}let at=()=>{},bt=(()=>{let C=new Uint8Array(819200),A=()=>{let D=7,R=(q,Q)=>q+(D=D*16807%2147483647)/2147483647*(Q-q),G=(()=>{let Q=Array.from({length:4096},()=>R(0,1)),se=(Te,Se)=>Q[(Se%64+64)%64*64+(Te%64+64)%64];return(Te,Se)=>{let Me=0,ae=.5;for(let ye=0;ye<4;ye++){let ve=Math.floor(Te),Oe=Math.floor(Se),Ge=Te-ve,Be=Se-Oe,$e=Ge*Ge*(3-2*Ge),gt=Be*Be*(3-2*Be);Me+=ae*((se(ve,Oe)*(1-$e)+se(ve+1,Oe)*$e)*(1-gt)+(se(ve,Oe+1)*(1-$e)+se(ve+1,Oe+1)*$e)*gt),ae*=.5,Te*=2.03,Se*=2.03}return Me}})();for(let q=0;q<4;q++){let Q=[],se=9+q*2;for(let Me=0;Me<se;Me++){let ae=(Me+.5)/se*2-1,ye=(1-ae*ae)*(.55+.45*R(0,1));Q.push([320/2+ae*320*.36,160*.7-ye*160*.27,160*(.13+.17*ye)])}for(let Me=0;Me<se;Me++){let ae=R(-1,1);Q.push([320/2+ae*320*.33,160*.7-(1-ae*ae)*160*R(.02,.44),160*R(.07,.16)])}let Te=new Float32Array(320*160);for(let Me=0;Me<160;Me++)for(let ae=0;ae<320;ae++){let ye=(G(ae*.045+q*9,Me*.045)-.47)*13,ve=(G(ae*.045+40,Me*.045+q*7)-.47)*13,Oe=0;for(let[Ge,Be,$e]of Q){let gt=1-((ae+ye-Ge)**2+(Me+ve-Be)**2)/($e*$e);gt>0&&(Oe=Math.max(Oe,Math.sqrt(gt)*$e))}Te[Me*320+ae]=Oe*(1+(G(ae*.075,Me*.075+q*5)-.47)*.55)}let Se=new Float32Array(320*160);for(let Me=1;Me<159;Me++)for(let ae=1;ae<319;ae++){let ye=0,ve=0;for(let Oe=-2;Oe<3;Oe++)for(let Ge=-2;Ge<3;Ge++){let Be=Te[ut(Me+Oe,0,159)*320+ut(ae+Ge,0,319)];ye+=Be,ve++}Se[Me*320+ae]=ye/ve}for(let Me=1;Me<159;Me++)for(let ae=1;ae<319;ae++){let ye=Me*320+ae,ve=Se[ye+1]-Se[ye-1],Oe=Se[ye+320]-Se[ye-320],Ge=1/Math.hypot(ve*.5,Oe*.5,1),Be=ut((-.42*-ve*.5+.8*Oe*.5+.42)*Ge,0,1),$e=ut((160*.86-Me)/(160*.62),0,1),gt=ut(.3+.55*Be+.35*$e*$e+0,0,1),en=ut((160*.83-Me)/(160*.16),0,1),wt=ut(Se[ye]/9,0,1)*(.25+.75*en),Wt=(((q>>1)*160+(159-Me))*320*2+(q&1)*320+ae)*4;C[Wt]=gt*255,C[Wt+1]=ut(1-Se[ye]/30,0,1)*255,C[Wt+2]=0,C[Wt+3]=wt*wt*(3-2*wt)*255}}},b=new ls(C,320*2,320,yn);return b.magFilter=rn,b.minFilter=vr,b.generateMipmaps=!0,at=()=>{at=()=>{},A(),b.needsUpdate=!0},b.needsUpdate=!0,b})(),Rt=(()=>{let v=[];for(let A=0;A<20;A++){let b=rt(70,105);v.push([-100+A*10.5+rt(-5,5),b*rt(.03,.2)-6+rt(0,3),-b,rt(.35,.8),A%4,b*rt(.17,.28)])}v.sort((A,b)=>A[2]-b[2]);let M=new Eo;M.setAttribute("position",new Ve([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),M.setIndex([0,1,2,0,2,3]),M.setAttribute("o",new _i(new Float32Array(v.flatMap(A=>A.slice(0,3))),3)),M.setAttribute("i",new _i(new Float32Array(v.flatMap(A=>A.slice(3))),3)),M.instanceCount=v.length;let C=new xt(M,new an({transparent:!0,depthWrite:!1,uniforms:{t:De,n:p,w:{value:bt},C:{value:ht(0,0,0)},a:{value:new Ne},b:{value:new Ne},l:{value:new Ne},h:{value:new Ne}},vertexShader:"attribute vec3 o,i;uniform float t;uniform vec3 C;varying vec2 u;varying float f;void main(){vec3 p=o;p.x=mod(o.x+t*i.x+110.,220.)-110.;f=smoothstep(110.,88.,abs(p.x));p.xz+=C.xz;u=(position.xy+.5+vec2(mod(i.y,2.),floor(i.y/2.)))*.5;vec4 m=viewMatrix*vec4(p,1.);m.xy+=position.xy*vec2(i.z,i.z*.5);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform sampler2D w;uniform vec3 a,b,l,h;uniform float n;varying vec2 u;varying float f;void main(){vec4 c=texture2D(w,u);if(c.a<.01)discard;vec3 k=mix(b,a,smoothstep(.25,.92,c.r))+l*c.g*c.g*(.25+c.r*.5);gl_FragColor=vec4(k,c.a*f*mix(.97,.8,n));
#include <colorspace_fragment>
}`}));return C.frustumCulled=!1,C.renderOrder=.7,C.matrixAutoUpdate=!1,t.add(C),C})(),Ft=new Pn({color:"#ffedb0",transparent:!0,opacity:0,depthWrite:!1,blending:Ro}),nt=["#ffcf33","#36b3ff","#ff5a6b","#ffffff","#7c5cff"].map((v,M)=>({c:v,s:M*10.2,v:S?1.9:rt(1.5,2.3),k:S?6.4:M%2?6.63:6.17,sens:S||M%2?1:-1})),Je=$(J([[m(.82,.2,.42,.08),"=",0,.2],[m(.46,.18,.36,.07),"=.35",-.04,.37],...[[-.25,.2],[.25,.2],[-.25,-.2],[.25,-.2]].map(([v,M])=>[L(.095,.095,.06,10),"#1a2142",v,.11,M,Math.PI/2]),[T(.47,.1,.3),"*",-.04,.38],[T(.3,.1,.375),"*",-.04,.38]]),5,x,!1),qn=$(new dn(.36,1.5,12,1,!0).rotateZ(Math.PI/2).translate(1.15,.17,0),5,Ft,!1),Yn=$(xi,8,Vn,!1);nt.forEach((v,M)=>oe(Je,M,v.c)),Je.count=qn.count=5,Yn.count=6,Yn.renderOrder=1,we(Je);let Ht=new Ys(new lt,new an({transparent:!0,depthWrite:!1,uniforms:{t:De,n:p,o:{value:ht(0,0,0)},e:{value:600},k:{value:0},v:{value:1},x:{value:0},op:{value:1},c1:{value:new Ne("#fff")},c2:{value:new Ne("#fff")}},vertexShader:"uniform float t,e,k,v,x;uniform vec3 o;attribute float s;varying float q,r;void main(){vec3 p=position;p.y=mod(p.y-t*v*(.75+s*.6),16.)-1.;p.x=mod(p.x+t*x*(.8+s*.4)+24.,48.)-24.;if(k!=1.)p.x+=sin(t*(k>1.5?1.3:.7)+s*40.)*(k>1.5?.9:.5);q=s;r=t*(s-.5)*5.+s*40.;vec4 m=viewMatrix*vec4(p+o,1.);gl_Position=projectionMatrix*m;gl_PointSize=e*(k<.5?.3:k<1.5?1.25:.8)*(.6+s*.8)/-m.z;}",fragmentShader:`uniform float k,v,x,op,n;uniform vec3 c1,c2;varying float q,r;void main(){vec2 u=gl_PointCoord-.5;float a;if(k<.5)a=smoothstep(.5,.1,length(u))*.85;else if(k<1.5)a=smoothstep(.055,.0,abs(u.x-u.y*x/v))*smoothstep(.5,.15,abs(u.y))*.85;else{float c=cos(r),s=sin(r);u=mat2(c,-s,s,c)*u;u.x/=.3+.7*abs(sin(r*1.7));a=smoothstep(.46,.4,length(u*vec2(1.15,1.9)))*(1.-.35*smoothstep(.03,.0,abs(u.y)));}if(a*op<.01)discard;gl_FragColor=vec4(mix(c1,c2,q)*mix(1.,.62,n),a*op);
#include <colorspace_fragment>
}`}));{let M=new Float32Array(1560),C=new Float32Array(520);for(let A=0;A<520;A++)M[A*3]=rt(-24,24),M[A*3+1]=rt(0,16),M[A*3+2]=rt(-20,20),C[A]=Math.random();Ht.geometry.setAttribute("position",new At(M,3)),Ht.geometry.setAttribute("s",new At(C,1)),Ht.visible=!1,Ht.frustumCulled=!1,t.add(Ht)}let xs=(v,M,C,A)=>{let b=new ei;b.moveTo(-v/2,-M/2),b.lineTo(v*.3,-M/2),b.quadraticCurveTo(v*.46,-M*.4,v/2,0),b.quadraticCurveTo(v*.46,M*.4,v*.3,M/2),b.lineTo(-v/2,M/2),b.closePath();let D=new Xi(b,{depth:C,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});return D.rotateX(-Math.PI/2),[D,A]},ys=me([[...xs(1.6,.6,.3,0).slice(0,1),"#fff",0,0],[L(.03,.03,2,6),"#8a5a3a",0,1.2],[new dn(.75,1.7,3,1).scale(1,1,.06),"#ff5a6b",.3,1.35]],!1);t.add(ys);let yi=me([[xs(7.4,2,.85,0)[0],"#2d3d8f",0,0],[xs(7.5,2.1,.12,0)[0],"#fff",0,.85],[m(1.1,1.5,1.5),"#fff",-2.9,1.7],[m(1.3,.2,1.7),"#f0283f",-2.9,2.5],[T(1.12,.28,1.2),"*",-2.88,2.1],[L(.2,.24,.9,12),"#f0283f",-3.2,2.9],...[0,1,2,3].flatMap(v=>[0,1].map(M=>[m(1.02,.52,1.5,.03,1),["#ff8a2b","#1fbf6b","#3cb8ff","#ff4fa3","#ffc61a"][(v+M*2)%5],-1.6+v*1.08,1.25+M*.54]))],!1);t.add(yi);let Mi=[V.achats[0]-.6,-1.35,-6.9],Oc={x:Mi[0]-1,la:0};yi.position.set(...Mi);let bi=$(J([[m(1.62,.6,.98,.03,1),"=",0,.3],...[-.6,-.3,0,.3,.6].map(v=>[T(.05,.5,1),"=-.16",v,.3]),[T(.04,.5,.86),"=.3",.81,.3]]),130),Ji=me([...[[-1.15,2.1],[1.15,2.1],[-1.15,-2.5],[1.15,-2.5]].map(([v,M])=>[m(.2,5.2,.2,.03,1),"#ffb81f",v,2.6,M]),[m(2.5,.25,.3,.03,1),"#ffb81f",0,5.2,2.1],[m(2.5,.25,.3,.03,1),"#ffb81f",0,5.2,-2.5],[m(.4,.3,9.4,.03,1),"#ff9d00",0,5.4,-1.8],[m(.8,.5,.8,.05,1),"#fff",0,4.95,1]]),Ms=me([[L(.015,.015,2,5),"#29325a",-.4,1],[L(.015,.015,2,5),"#29325a",.4,1],[m(1.2,.12,.6,.03,1),"#f0283f"]],!1);Ji.position.set(V.achats[0],-.55,0),t.add(Ji,Ms);let je=[],bs="",Kt=[],ri=(v,M)=>[V.achats[0]+(v-3)*2.02,-.35+M%5*.62,M<5?.95:-.35];kt.livraison=v=>Ot.matches?Promise.resolve():new Promise(M=>{let C=je.filter(D=>D.neuf).slice(0,40);C.forEach(D=>{D.dy=-40}),fn(),yi.visible=!0,Son.corne();let A=Mi[0]-34;gn(3,0,D=>{yi.position.x=A+(Mi[0]-A)*(1-(1-D)**2.4)},()=>{if(Son.maison(0),!C.length)return An(1,()=>b()),M();C.forEach((D,R)=>{let G=R*Math.min(.16,2.6/C.length),q=Mi[0]-1.6+R%4*1.08-D.x,Q=Mi[2]-D.z;gn(.62,G,se=>{let Te=1-(1-se)**2;D.dx=q*(1-Te),D.dz=Q*(1-Te),D.dy=1.2*(1-Te)+Math.sin(se*Math.PI)*3.4,fn()},()=>{D.dx=D.dz=D.dy=0,fn(),Son.maison(R%5),er(D.x,D.y+.1,D.z,6,D.c),R===C.length-1&&(b(),M())})})});let b=()=>An(.4,()=>Son.corne(1))});let $t=.62,Mt=$(J([[m(2,$t-.05,2,.07,1),"=",0,$t/2],[m(2.12,.07,2.12,.03,1),"#fff",0,$t-.02],[T(2.03,.24,1.5),"*",0,$t/2],[T(1.5,.24,2.03),"*",0,$t/2]]),60),mn=$(T(1.96,$t-.05,1.96),60,new Pn({color:"#dfe8ff",transparent:!0,opacity:.13,depthWrite:!1}),!1),si=$(J([[m(3,.2,3,.08,1),"=.35",0,.05],[m(3.2,.12,3.2,.06,1),"#fff",0,-.03]]),8),Qt=$(J([[new dn(1.15,.95,4),"#ffbe2e",0,.47,0,0,Math.PI/4],[L(.03,.03,.8,6),"#fff",0,1.2],[T(.55,.3,.03),"#f0283f",.29,1.42]]),8),Vt=$(J([[T(.17,8.6,.17),"#ffb81f",0,4.3]]),8),Bt=$(J([[m(3.7,.14,.14,.02,1),"#ffb81f",-.95,0],[m(.5,.34,.34,.03,1),"#5b647d",.75,-.15],[m(.36,.4,.36,.04,1),"*",0,-.35],[L(.012,.012,1.2,4),"#29325a",-1.9,-.65],[m(.42,.3,.42,.03,1),"#ff5a6b",-1.9,-1.35]]),8,x,!1);mn.receiveShadow=!1;let En=[],Si=[],Bo="",Rr=new Rn;Rr.position.set(V.bilan[0],-.55,V.bilan[1]),t.add(Rr);let Ss={v:0,p:ht(0,0,0)},pd=5,zc=(v=.35)=>{Ot.matches||Si.forEach((M,C)=>{M.g.scale.y=.01,gn(.6,v+C*Math.min(.07,.5/Si.length),A=>{let b=A-1;M.g.scale.y=Math.max(.01,1+2.6*b*b*b+1.6*b*b),a()},()=>{M.g.scale.y=1,a()})})},fd=new Pn({vertexColors:!0}),$i=[],Fc="",on=new Rn;on.position.set(V.factures[0],-.36,V.factures[1]+.6),t.add(on);let gd=()=>{if(Ot.matches){on.position.x=0;return}Son.corne(1),gn(1.7,.15,v=>{let M=1-(1-v)**3;on.position.x=24*(1-M),a()},()=>{on.position.x=0,a(),Cs=!0})},Bc=new ds({color:"#c9d2e6",shininess:140,specular:"#ffffff"});Bc.onBeforeCompile=v=>{v.uniforms.uR=g,v.uniforms.uN=p,v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN;`).replace("#include <emissivemap_fragment>","vec3 rf=reflect(-normalize(vViewPosition),normal);float hz=rf.y;totalEmissiveRadiance+=mix(vec3(.05,.08,.2),mix(vec3(.75,.85,1.),vec3(.2,.3,.62),uN),smoothstep(-.1,.35,hz))*.42+smoothstep(.82,.95,hz)*.5;diffuseColor.rgb*=.62;")};let aa=v=>new cs(v.map(M=>new be(...M)),36),_d=(v,M,C,A=12)=>Array.from({length:A+1},(b,D)=>{let R=C+(Math.PI-C)*D/A;return[Math.max(0,v*Math.sin(R)),M-v*Math.cos(R)]}),Gt=new Rn,Ti=new Rn;Gt.add(Ti),t.add(Gt);let Ts="",Qi=new xt(new ea(.9,1.05,40).rotateX(-Math.PI/2),new Pn({color:"#ffd34d",transparent:!0,depthWrite:!1}));Qi.renderOrder=4,t.add(Qi);let Pr=!1,Go=v=>{let M=zt[(v%32+32)%32],C=M.w>M.d;return ht(M.x+(C?.55:0),.2,M.z+(C?0:-.42))},Lr=v=>{let M=Go(Math.min(31,v));Gt.position.copy(M),Qi.position.set(M.x,.23,M.z),a()},kc=420,Ir=$(T(.16,.16,.05),kc,new Pn({color:"#fff"}),!1),Zn=[];Ir.receiveShadow=!1;let ko=(v,M,C,A,b,D,R,G,q)=>{Zn.length>=kc&&Zn.shift(),Zn.push({x:v,y:M,z:C,vx:A,vy:b,vz:D,c:R,vie:G,t:0,s:q,r:rt(0,6),w:rt(-9,9)})},wi=[],tr=0,We={x:0,y:0,z:0,r:60,a:0,b:.95,ox:0,oy:0},st={...We},ln={a:0,b:0,z:1},ct="accueil",Jn=!1,ai=3.2,Kf=null,Es=[1.75,1.5,1.25,1,.85,.7,.55],Vc="portefeuille-ville-cran",cn=(()=>{try{let v=JSON.parse(localStorage.getItem(Vc));if(v&&Date.now()-v.t<6048e5&&v.w===innerWidth)return ut(v.c|0,0,6)}catch{}return 0})(),Ei="auto",oa=0,As=0,Wc=0,Xc=0,jc=()=>Math.min(devicePixelRatio||1,de<700?2:1.75),Ho=()=>Math.min(jc(),de<700&&Ei!=="legere"?Es[cn]*1.25:Es[cn]);kt.qualite=v=>{Ei=v||"auto",vn&&Xo(Kc[ha].p),cn=Ei==="belle"?0:Ei==="legere"?4:Math.max(cn,Es.findIndex(M=>M<=Math.min(de<700&&(navigator.hardwareConcurrency||8)<6?1.25:1.5,jc()))),cn<0&&(cn=0),Vo()};let qc=0,Yc=!1,nr=document.querySelector("#etiq"),Zc=[],Cs=!0,Jc="",hn=v=>String(v).replace(/[&<>"']/g,M=>"&#"+M.charCodeAt(0)+";"),Wo=ht(0,0,0),Kc=[["#4fae7c","#3f9e74","#2f8f6c",1,.42,0,17,0,[0,520,1.1,.5,"#fff","#fff"]],["#5fb27a","#4aa878","#3a9a6c",.45,.34,0,15,0,[0,170,.9,.3,"#fff","#fff"]],["#62bf66","#58b56a","#8cc65a",0,.4,0,16,0,[1,240,15,3.5,"#e8f4ff","#cfe4ff"]],["#50c968","#5fcf6a","#a2dc62",0,.12,.1,9,1,[1,120,13,1.2,"#eef8ff","#d5eaff"]],["#4fcf6c","#ff9cc4","#ffc4da",0,0,.12,7,0,[2,260,1.1,1.3,"#ffb0d0","#ffe3ee"]],["#46c97a","#38c070","#58d06c",0,0,.22,5,0,null],["#62cb62","#3cba62","#6fcf58",0,0,.6,2,0,null],["#b4c456","#6db552","#a6bf4c",0,0,1,3,0,null],["#8fc45c","#9bc04a","#e0bf3e",0,.05,.45,9,0,[2,110,1.2,1.4,"#e8b93a","#c98a2a"]],["#a9b152","#f08a2c","#d8482c",0,.12,.5,11,0,[2,340,1.5,2.4,"#f5a02e","#d2452a"]],["#8c9c62","#a8703c","#8a5a3c",0,.8,0,20,0,[1,460,17,2.5,"#dfeaf5","#bcd0e4"]],["#4fae7c","#3a9f6c","#2f9a66",1,.18,0,13,0,[0,340,.9,.25,"#fff","#fff"]]].map(([v,M,C,A,b,D,R,G,q])=>({v:y(v),a:y(M),b:y(C),s:A,g:b,c:D,nu:R,ar:G,p:q})),Rs=!1,vn=null,ha=-1,ua=new Ne,bd=y("#7f97aa"),Sd=y("#232c4c");kt.ciel=v=>{let M=window.VeutNuit()?1:0;if(v||Ot.matches)return Ur(M),Dn();if(M===I)return;let C=I;Dn(),gn(1.4,0,A=>Ur(C+(M-C)*A),()=>Ur(M))};let da=0,Ai=!1,St=0,$c=0,pa=0,Dn=()=>{$c=performance.now()},Ci={n:-1,k:1},Qc=[],Ri=0;kt.pause=v=>{if(v!==Rs){if(Rs=v,v){Ai=!0,cancelAnimationFrame(Ri);return}Ai=document.hidden,!Ai&&(da=performance.now()/1e3,la(),Object.assign(We,st),a(),Dn(),cancelAnimationFrame(Ri),Ri=requestAnimationFrame(fa))}};let eh=0;document.addEventListener("visibilitychange",()=>{document.hidden?Ai=!0:Ai&&!Rs&&(Ai=!1,da=performance.now()/1e3,Dn(),cancelAnimationFrame(Ri),Ri=requestAnimationFrame(fa))},e);let Nr=-1,ma=null,th=0,nh=0,ih=new Ao,rh=new be,On=new Map,Tt=null,sh=0,qo=new Sn,ah=ht(0,0,0),lh=v=>{if(Dn(),On.set(v.pointerId,v),v.currentTarget===Un)try{Un.setPointerCapture(v.pointerId)}catch{}if(Tt={x:v.clientX,y:v.clientY,a:ln.a,b:ln.b,ok:!0,t:v.timeStamp,ox0:st.ox,oy0:st.oy},On.size===2){let[M,C]=[...On.values()];sh=Math.hypot(M.clientX-C.clientX,M.clientY-C.clientY)*ln.z,Tt.ok=!1}};Un.addEventListener("pointerdown",lh);let ch=v=>{if(Dn(),!On.has(v.pointerId)){v.pointerType==="mouse"&&(th=v.clientX,nh=v.clientY,ma=1);return}if(On.set(v.pointerId,v),!Tt)return;if(On.size===2){let[A,b]=[...On.values()];ln.z=ut(sh/Math.max(30,Math.hypot(A.clientX-b.clientX,A.clientY-b.clientY)),.45,1.35);return}let M=v.clientX-Tt.x,C=v.clientY-Tt.y;if(Math.hypot(M,C)>8&&(Tt.ok=!1),!Tt.ok&&v.pointerType!=="mouse"&&de<900){let A=innerWidth*.45;ct!=="mois"&&!Jn&&(Tt.g=1,st.ox=Tt.ox0-ut(M*.35,-A,A),st.oy=Tt.oy0-ut(C*.35,-A,A),ai=16);return}Tt.ok||(ln.a=ut(Tt.a-M*.0045,-.9,.9),ln.b=ut(Tt.b+C*.004,-.6,.5),ai=9,Un.style.cursor="grabbing")};Un.addEventListener("pointermove",ch);let hh=-1e3,ga=v=>{if(On.delete(v.pointerId),ai=3.2,Tt&&Tt.g&&!On.size){let M=v.clientX-Tt.x,C=v.clientY-Tt.y,A=Math.abs(M)>Math.abs(C),b=A?M:C;Tt.g=0,hh=v.timeStamp,ws(),v.type==="pointerup"&&(Math.abs(b)>56||Math.abs(b)/Math.max(1,v.timeStamp-Tt.t)>.35&&Math.abs(b)>24)&&window.Glisse&&Glisse(A?b<0?"droite":"gauche":b<0?"bas":"haut");return}if(v.currentTarget===Un&&v.type==="pointerup"&&Tt&&Tt.ok&&!On.size){if(Jn)return Dr&&Dr();let M=oh(v.clientX,v.clientY);if(!M)return;if(M.t==="jour"){if(M.id===0)return kt.depart();zt[M.id].h=-.25}window.Touche(M.t,M.id)}};Un.addEventListener("pointerup",ga),Un.addEventListener("pointercancel",ga);for(let[v,M]of[["pointerdown",lh],["pointermove",ch],["pointerup",ga],["pointercancel",ga]])nr.addEventListener(v,C=>{C.pointerType!=="mouse"&&de<900&&M(C)},e);nr.addEventListener("click",v=>{v.timeStamp-hh<350&&(v.stopPropagation(),v.preventDefault())},{capture:!0,signal:r.signal}),Un.addEventListener("pointerleave",()=>{Nr=-1,ma=null}),Un.addEventListener("wheel",v=>{v.preventDefault(),Dn(),ln.z=ut(ln.z*Math.exp(v.deltaY*.001),.45,1.35)},{passive:!1});let Pi=new xt(new lt().setAttribute("position",new Ve([0,0,0,1,0,0,1,1,0,0,0,0,1,1,0,0,1,0],3)),new an({colorWrite:!1,uniforms:{r:{value:new _t}},side:Vu,vertexShader:"uniform vec4 r;void main(){gl_Position=vec4(mix(r.xy,r.zw,position.xy),-1.,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}"}));Pi.frustumCulled=!1,Pi.renderOrder=-10,Pi.visible=!1,t.add(Pi);let uh=new Vi,dh=new qe,Yo=new Tn,wd=[[[bi,Ji,Ms],ht(V.achats[0],1.5,0),10.5],[[Mt,mn,si,Qt,Vt,Bt],ht(V.epargne[0],2.5,V.epargne[1]),10.5],[[Rr],ht(V.bilan[0],1.5,0),10.5],[[on],ht(4,1.5,V.factures[1]),22],[[...w,...ii,wn,Xn,Zi,Je,qn,Yn,Gt,Qi],ht(0,0,0),15.5]],ph="";kt.maj=(v,M={})=>{i=window.Monde(),jo(i.mo),ph!==i.ambiance&&(ph=i.ambiance,ze());let C=tt();ce(),ee(),xd(),!Pr&&!Jn&&Lr(Math.min(31,i.j)),Jt(v&&!C,M.delai||0),C&&Jt(!1),Fo(v),vd(),sa(),md(),ca(),Dn()},kt.page=v=>{Jn&&Dr&&Dr();let M=v===ct;ws(v),ai=2.6,An(1.2,()=>{ai=3.2}),ca(),!M&&v==="bilan"&&zc(),!M&&v==="factures"&&gd(),!M&&v==="achats"&&!Ot.matches&&(je.forEach((C,A)=>{C.dy=7,gn(.4,.35+A%7*.05+(A/7|0)*.035,b=>{C.dy=7*(1-b)*(1-b),(A===je.length-1||b>=1||A%6===0)&&fn()},()=>{C.dy=0,fn()})}),fn())},kt.paye=(v,M)=>{if(Ot.matches)return;let C=Fe.find(b=>b.id===v),A=zt[M];if(A&&M){let b=Nn.map((D,R)=>D[4]===M?R:-1).filter(D=>D>=0);if(b.length){let D=i.achats.filter(R=>R.j===M).slice(-1)[0]||{m:9};Ci.n=b[Math.max(0,b.length-ut(Math.round(D.m/9),1,9))],Ci.k=0,gn(.7,.35,R=>{Ci.k=1-(1-R)**3,ue(Ci.n,Ci.k)},()=>{Ci.n=-1,ue()})}An(.9,()=>{A.h=-.22,er(A.x,.5,A.z,12,"#ffd34d"),Son.maison(3)})}if(C&&ct==="accueil"){let b={...st};st.x=b.x+(C.cx-b.x)*.18,st.z=b.z+(C.cz-b.z)*.18,st.r=b.r*.9,An(1.6,()=>ct==="accueil"&&ws())}},kt.fete=()=>Hc(ht(We.x,3,We.z)),kt.depart=async()=>{if(Pr||Jn)return;let v=Math.min(31,i.j);Lr(0),er(zt[0].x,.6,zt[0].z,30,"#ffd34d"),await Gc(0,v,.1)};let Dr=null;kt.intro=()=>{let v=Math.min(31,i.j);if(Ot.matches){Jt(!1),Lr(v),Object.assign(We,st),document.body.classList.remove("film");return}Jn=!0,Fe.forEach(b=>b.hs.forEach(D=>{D.la=!1,D.sx=D.sy=1e-4,j(D)})),_e=0,ue(),Lr(0);let M=zt[0];Object.assign(We,{x:M.x,y:.8,z:M.z,r:st.r*.36,a:.75,b:.42,ox:0,oy:0}),Object.assign(st,{x:M.x-1,y:.6,z:M.z,r:st.r*.4,a:.35,b:.55,ox:0,oy:0}),ai=2.2;let C=!1,A=()=>{C||(C=!0,Jn=!1,Dr=null,ai=2.3,ws(),document.body.classList.remove("film"),Jt(!0,.25),gn(.6,.5,b=>{_e=b,ue()},()=>{_e=1,ue()}),An(1.3,()=>{ai=3.2}),ca(),window.hudMonte&&hudMonte())};Dr=A,An(.9,()=>{let b=()=>{C||(st.x=Gt.position.x*.86,st.z=Gt.position.z*.86,An(.05,b))};b(),Gc(0,v,Math.min(.17,2.7/v)).then(()=>An(.25,A))})},I=window.VeutNuit()?1:0,jo(i.mo,!0),kt.qualite(i.qualite),la(),kt.maj(!1),Object.assign(We,st);let fh=0;addEventListener("resize",()=>{if(clearTimeout(fh),innerWidth!==de)return la();fh=setTimeout(()=>document.body.classList.contains("clavier")||innerHeight===Pe||la(),90)},e),kt.fin=()=>{r.abort(),Ai=!0,Rs=!0,cancelAnimationFrame(Ri),Jn=!1,Ct.dispose()},kt.go=()=>{setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>at()),2500),Cr="",ce(),Ri=requestAnimationFrame(fa)},kt.debug={meteo:jo,C:We,B:st,R:Ct,S:t,K:n,get cran(){return cn},get net(){return Ho()}}}document.fonts.load("800 40px Outfit").then(()=>document.fonts.load("600 40px Outfit")).then(()=>window.Demarre());
