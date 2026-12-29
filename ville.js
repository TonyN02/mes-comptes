/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var yo=1,ld=2,ci=3,Oi=0,Yt=1,Ru=2;var Mo=2;var sr=100;var wl=204,El=205;var bo=0,cd=1,hd=2,Ni=0,ud=1,dd=2,pd=3,Tc=4,fd=5,md=6;var Pu=300,es=301,ts=302,Al=303,Cl=304,So=306,zs=1e3,Fn=1001,Rl=1002,tn=1003,th=1004;var Vo=1005;var nn=1006,gd=1007;var pr=1008;var cr=1009;var wc=1012,Lu=1013,Ii=1014,Ui=1015,fr=1016,Iu=1017,Uu=1018,hr=1020;var yn=1023;var ur=1026,ns=1027,Nu=1028,Du=1029;var Ou=1031,zu=1033,Wo=33776,Xo=33777,jo=33778,qo=33779,nh=35840,ih=35841,rh=35842,sh=35843,Bu=36196,ah=37492,oh=37496,lh=37808,ch=37809,hh=37810,uh=37811,dh=37812,ph=37813,fh=37814,mh=37815,gh=37816,vh=37817,_h=37818,xh=37819,yh=37820,Mh=37821,Yo=36492,bh=36494,Sh=36495;var Th=36284,wh=36285,Eh=36286;var Va=2300,Wa=2301,Zo=2302,Ah=2400,Ch=2401,Rh=2402;var Fu=3e3,dr=3001;var qn="",Pt="srgb",di="srgb-linear",Ec="display-p3",To="display-p3-linear",Xa="linear",ft="srgb",ja="rec709",qa="p3";var Nr=7680;var Ph=35044;var Lh="300 es",Pl=1035,is=2e3,Ya=2001,zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ha=Math.PI/180,Ll=180/Math.PI;function ds(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(jt[255&r]+jt[r>>8&255]+jt[r>>16&255]+jt[r>>24&255]+"-"+jt[255&e]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[63&t|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[255&n]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Ft(r,e,t){return Math.max(e,Math.min(t,r))}function vd(r,e){return(r%e+e)%e}function Jo(r,e,t){return(1-t)*r+t*e}function Ih(r){return(r&r-1)==0&&r!==0}function Il(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ts(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function dn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ye=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],x=i[0],f=i[3],_=i[6],g=i[1],v=i[4],R=i[7],D=i[2],P=i[5],U=i[8];return s[0]=a*x+o*g+l*D,s[3]=a*f+o*v+l*P,s[6]=a*_+o*R+l*U,s[1]=c*x+h*g+d*D,s[4]=c*f+h*v+d*P,s[7]=c*_+h*R+d*U,s[2]=u*x+p*g+m*D,s[5]=u*f+p*v+m*P,s[8]=u*_+p*R+m*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,m=t*d+n*u+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ko.makeScale(e,t)),this}rotate(e){return this.premultiply(Ko.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ko=new nt;function Gu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Za(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function _d(){let r=Za("canvas");return r.style.display="block",r}var Uh={};function Is(r){r in Uh||(Uh[r]=!0,console.warn(r))}var Nh=new nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dh=new nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ha={[di]:{transfer:Xa,primaries:ja,toReference:r=>r,fromReference:r=>r},[Pt]:{transfer:ft,primaries:ja,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[To]:{transfer:Xa,primaries:qa,toReference:r=>r.applyMatrix3(Dh),fromReference:r=>r.applyMatrix3(Nh)},[Ec]:{transfer:ft,primaries:qa,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Dh),fromReference:r=>r.applyMatrix3(Nh).convertLinearToSRGB()}},xd=new Set([di,To]),lt={enabled:!0,_workingColorSpace:di,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!xd.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=ha[e].toReference;return(0,ha[t].fromReference)(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return ha[r].primaries},getTransfer:function(r){return r===qn?Xa:ha[r].transfer}};function $r(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function $o(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Dr,Ja=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Dr===void 0&&(Dr=Za("canvas")),Dr.width=e.width,Dr.height=e.height;let n=Dr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Dr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Za("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*$r(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*$r(t[n]/255)):t[n]=$r(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yd=0,Ka=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ds(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Qo(i[a].image)):s.push(Qo(i[a]))}else s=Qo(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Qo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ja.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Md=0,Mn=class r extends zi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=ds(),this.name="",this.source=new Ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Is("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===dr?Pt:qn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zs:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case zs:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Is("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Pt?dr:Fu}set encoding(e){Is("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===dr?Pt:qn}};Mn.DEFAULT_IMAGE=null,Mn.DEFAULT_MAPPING=Pu,Mn.DEFAULT_ANISOTROPY=1;var _t=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],x=l[2],f=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,R=(p+1)/2,D=(_+1)/2,P=(h+u)/4,U=(d+x)/4,H=(m+f)/4;return v>R&&v>D?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=P/n,s=U/n):R>D?R<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(R),n=P/i,s=H/i):D<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(D),n=U/s,i=H/s),this.set(n,i,s,t),this}let g=Math.sqrt((f-m)*(f-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(f-m)/g,this.y=(d-x)/g,this.z=(u-h)/g,this.w=Math.acos((c+p+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends zi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Is("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===dr?Pt:qn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ka(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$a=class extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nl=class extends Mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[a+0],p=s[a+1],m=s[a+2],x=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=m,void(e[t+3]=x);if(d!==x||l!==u||c!==p||h!==m){let f=1-o,_=l*u+c*p+h*m+d*x,g=_>=0?1:-1,v=1-_*_;if(v>Number.EPSILON){let D=Math.sqrt(v),P=Math.atan2(D,_*g);f=Math.sin(f*P)/D,o=Math.sin(o*P)/D}let R=o*g;if(l=l*f+u*R,c=c*f+p*R,h=h*f+m*R,d=d*f+x*R,f===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=D,c*=D,h*=D,d*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*d+l*p-c*u,e[t+1]=l*m+h*u+c*d-o*p,e[t+2]=c*m+h*p+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),p=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return el.copy(this).projectOnVector(e),this.sub(el)}reflect(e){return this.sub(el.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new I,Oh=new bn,Sn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(s,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),da.subVectors(this.max,ws),Or.subVectors(e.a,ws),zr.subVectors(e.b,ws),Br.subVectors(e.c,ws),Ai.subVectors(zr,Or),Ci.subVectors(Br,zr),er.subVectors(Or,Br);let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-er.z,er.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,er.z,0,-er.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-er.y,er.x,0];return!!tl(t,Or,zr,Br,da)&&(t=[1,0,0,0,1,0,0,0,1],!!tl(t,Or,zr,Br,da)&&(pa.crossVectors(Ai,Ci),t=[pa.x,pa.y,pa.z],tl(t,Or,zr,Br,da)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(On).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ri=[new I,new I,new I,new I,new I,new I,new I,new I],On=new I,ua=new Sn,Or=new I,zr=new I,Br=new I,Ai=new I,Ci=new I,er=new I,ws=new I,da=new I,pa=new I,tr=new I;function tl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){tr.fromArray(r,s);let o=i.x*Math.abs(tr.x)+i.y*Math.abs(tr.y)+i.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bd=new Sn,Es=new I,nl=new I,Tn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Es,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(nl)),this.expandByPoint(Es.copy(e.center).sub(nl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new I,il=new I,fa=new I,Ri=new I,rl=new I,ma=new I,sl=new I,mr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){il.copy(e).add(t).multiplyScalar(.5),fa.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(il);let s=.5*e.distanceTo(t),a=-this.direction.dot(fa),o=Ri.dot(this.direction),l=-Ri.dot(fa),c=Ri.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*l-o,u=a*o-l,m=s*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(il).addScaledVector(fa,u),p}intersectSphere(e,t){si.subVectors(e.center,this.origin);let n=si.dot(this.direction),i=si.dot(si)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,i,s){rl.subVectors(t,e),ma.subVectors(n,e),sl.crossVectors(rl,ma);let a,o=this.direction.dot(sl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ri.subVectors(this.origin,e);let l=a*this.direction.dot(ma.crossVectors(Ri,ma));if(l<0)return null;let c=a*this.direction.dot(rl.cross(Ri));if(c<0||l+c>o)return null;let h=-a*Ri.dot(sl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class r{constructor(e,t,n,i,s,a,o,l,c,h,d,u,p,m,x,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,d,u,p,m,x,f)}set(e,t,n,i,s,a,o,l,c,h,d,u,p,m,x,f){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=p,_[7]=m,_[11]=x,_[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Fr.setFromMatrixColumn(e,0).length(),s=1/Fr.setFromMatrixColumn(e,1).length(),a=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,m=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,m=c*h,x=c*d;t[0]=u+x*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,m=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=o*h,x=o*d;t[0]=l*h,t[4]=m*c-p,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sd,e,Td)}lookAt(e,t,n){let i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Pi.crossVectors(n,_n),Pi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Pi.crossVectors(n,_n)),Pi.normalize(),ga.crossVectors(_n,Pi),i[0]=Pi.x,i[4]=ga.x,i[8]=_n.x,i[1]=Pi.y,i[5]=ga.y,i[9]=_n.y,i[2]=Pi.z,i[6]=ga.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],x=n[6],f=n[10],_=n[14],g=n[3],v=n[7],R=n[11],D=n[15],P=i[0],U=i[4],H=i[8],G=i[12],X=i[1],le=i[5],O=i[9],Z=i[13],Q=i[2],_e=i[6],Se=i[10],ie=i[14],oe=i[3],ce=i[7],j=i[11],J=i[15];return s[0]=a*P+o*X+l*Q+c*oe,s[4]=a*U+o*le+l*_e+c*ce,s[8]=a*H+o*O+l*Se+c*j,s[12]=a*G+o*Z+l*ie+c*J,s[1]=h*P+d*X+u*Q+p*oe,s[5]=h*U+d*le+u*_e+p*ce,s[9]=h*H+d*O+u*Se+p*j,s[13]=h*G+d*Z+u*ie+p*J,s[2]=m*P+x*X+f*Q+_*oe,s[6]=m*U+x*le+f*_e+_*ce,s[10]=m*H+x*O+f*Se+_*j,s[14]=m*G+x*Z+f*ie+_*J,s[3]=g*P+v*X+R*Q+D*oe,s[7]=g*U+v*le+R*_e+D*ce,s[11]=g*H+v*O+R*Se+D*j,s[15]=g*G+v*Z+R*ie+D*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*d+t*o*u+i*a*d-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],x=e[13],f=e[14],_=e[15],g=d*f*c-x*u*c+x*l*p-o*f*p-d*l*_+o*u*_,v=m*u*c-h*f*c-m*l*p+a*f*p+h*l*_-a*u*_,R=h*x*c-m*d*c+m*o*p-a*x*p-h*o*_+a*d*_,D=m*d*l-h*x*l-m*o*u+a*x*u+h*o*f-a*d*f,P=t*g+n*v+i*R+s*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return e[0]=g*U,e[1]=(x*u*s-d*f*s-x*i*p+n*f*p+d*i*_-n*u*_)*U,e[2]=(o*f*s-x*l*s+x*i*c-n*f*c-o*i*_+n*l*_)*U,e[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*p-n*l*p)*U,e[4]=v*U,e[5]=(h*f*s-m*u*s+m*i*p-t*f*p-h*i*_+t*u*_)*U,e[6]=(m*l*s-a*f*s-m*i*c+t*f*c+a*i*_-t*l*_)*U,e[7]=(a*u*s-h*l*s+h*i*c-t*u*c-a*i*p+t*l*p)*U,e[8]=R*U,e[9]=(m*d*s-h*x*s-m*n*p+t*x*p+h*n*_-t*d*_)*U,e[10]=(a*x*s-m*o*s+m*n*c-t*x*c-a*n*_+t*o*_)*U,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*p-t*o*p)*U,e[12]=D*U,e[13]=(h*x*i-m*d*i+m*n*u-t*x*u-h*n*f+t*d*f)*U,e[14]=(m*o*i-a*x*i-m*n*l+t*x*l+a*n*f-t*o*f)*U,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*u+t*o*u)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,m=s*d,x=a*h,f=a*d,_=o*d,g=l*c,v=l*h,R=l*d,D=n.x,P=n.y,U=n.z;return i[0]=(1-(x+_))*D,i[1]=(p+R)*D,i[2]=(m-v)*D,i[3]=0,i[4]=(p-R)*P,i[5]=(1-(u+_))*P,i[6]=(f+g)*P,i[7]=0,i[8]=(m+v)*U,i[9]=(f-g)*U,i[10]=(1-(u+x))*U,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Fr.set(i[0],i[1],i[2]).length(),a=Fr.set(i[4],i[5],i[6]).length(),o=Fr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],zn.copy(this);let l=1/s,c=1/a,h=1/o;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=c,zn.elements[5]*=c,zn.elements[6]*=c,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,t.setFromRotationMatrix(zn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,m;if(o===is)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==Ya)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),m=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-s),u=(t+e)*c,p=(n+i)*h,m,x;if(o===is)m=(a+s)*d,x=-2*d;else{if(o!==Ya)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*d,x=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fr=new I,zn=new Ke,Sd=new I(0,0,0),Td=new I(1,1,1),Pi=new I,ga=new I,_n=new I,zh=new Ke,Bh=new bn,rs=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},wd=0,Fh=new I,Gr=new bn,ai=new Ke,va=new I,As=new I,Ed=new I,Ad=new bn,Gh=new I(1,0,0),kh=new I(0,1,0),Hh=new I(0,0,1),Cd={type:"added"},Rd={type:"removed"},Zt=class r extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new I,t=new rs,n=new bn,i=new I(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new nt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(Gh,e)}rotateY(e){return this.rotateOnAxis(kh,e)}rotateZ(e){return this.rotateOnAxis(Hh,e)}translateOnAxis(e,t){return Fh.copy(e).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gh,e)}translateY(e){return this.translateOnAxis(kh,e)}translateZ(e){return this.translateOnAxis(Hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?va.copy(e):va.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(As,va,this.up):ai.lookAt(va,As,this.up),this.quaternion.setFromRotationMatrix(ai),i&&(ai.extractRotation(i.matrixWorld),Gr.setFromRotationMatrix(ai),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Cd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,e,Ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Zt.DEFAULT_UP=new I(0,1,0),Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new I,oi=new I,al=new I,li=new I,kr=new I,Hr=new I,Vh=new I,ol=new I,ll=new I,cl=new I,_a=!1,lr=class r{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bn.subVectors(e,t),i.cross(Bn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Bn.subVectors(i,t),oi.subVectors(n,t),al.subVectors(e,t);let a=Bn.dot(Bn),o=Bn.dot(oi),l=Bn.dot(al),c=oi.dot(oi),h=oi.dot(al),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,li)!==null&&li.x>=0&&li.y>=0&&li.x+li.y<=1}static getUV(e,t,n,i,s,a,o,l){return _a===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_a=!0),this.getInterpolation(e,t,n,i,s,a,o,l)}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static isFrontFacing(e,t,n,i){return Bn.subVectors(n,t),oi.subVectors(e,t),Bn.cross(oi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),.5*Bn.cross(oi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return _a===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_a=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;kr.subVectors(i,n),Hr.subVectors(s,n),ol.subVectors(e,n);let l=kr.dot(ol),c=Hr.dot(ol);if(l<=0&&c<=0)return t.copy(n);ll.subVectors(e,i);let h=kr.dot(ll),d=Hr.dot(ll);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(kr,a);cl.subVectors(e,s);let p=kr.dot(cl),m=Hr.dot(cl);if(m>=0&&p<=m)return t.copy(s);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Hr,o);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return Vh.subVectors(s,i),o=(d-h)/(d-h+(p-m)),t.copy(i).addScaledVector(Vh,o);let _=1/(f+x+u);return a=x*_,o=u*_,t.copy(n).addScaledVector(kr,a).addScaledVector(Hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},xa={h:0,s:0,l:0};function hl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=vd(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=hl(a,s,e+1/3),this.g=hl(a,s,e),this.b=hl(a,s,e-1/3)}return lt.toWorkingColorSpace(this,i),this}setStyle(e,t=Pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}copyLinearToSRGB(e){return this.r=$o(e.r),this.g=$o(e.g),this.b=$o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return lt.fromWorkingColorSpace(qt.copy(this),e),65536*Math.round(Ft(255*qt.r,0,255))+256*Math.round(Ft(255*qt.g,0,255))+Math.round(Ft(255*qt.b,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(qt.copy(this),t);let n=qt.r,i=qt.g,s=qt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Pt){lt.fromWorkingColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,i=qt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(xa);let n=Jo(Li.h,xa.h,t),i=Jo(Li.s,xa.s,t),s=Jo(Li.l,xa.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ue;Ue.NAMES=ku;var Pd=0,fi=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=1,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=El,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wl&&(n.blendSrc=this.blendSrc),this.blendDst!==El&&(n.blendDst=this.blendDst),this.blendEquation!==sr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ln=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ui=Ld();function Ld(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Id(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Ft(r,-65504,65504),ui.floatView[0]=r;let e=ui.uint32View[0],t=e>>23&511;return ui.baseTable[t]+((8388607&e)>>ui.shiftTable[t])}function Ud(r){let e=r>>10;return ui.uint32View[0]=ui.mantissaTable[ui.offsetTable[e]+(1023&r)]+ui.exponentTable[e],ui.floatView[0]}var Hu={toHalfFloat:Id,fromHalfFloat:Ud},wt=new I,ya=new ye,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ph,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ts(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ph&&(e.usage=this.usage),e}};var Qa=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var eo=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Nd=0,Rn=new Ke,ul=new Zt,Vr=new I,xn=new Sn,Cs=new Sn,Bt=new I,ct=class r extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gu(e)?eo:Qa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ve(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new I,1/0);if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(xn.min,Cs.min),xn.expandByPoint(Bt),Bt.addVectors(xn.max,Cs.max),xn.expandByPoint(Bt)):(xn.expandByPoint(Cs.min),xn.expandByPoint(Cs.max))}xn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Bt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bt.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(e,c),Bt.add(Vr)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,i=t.position.array,s=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let X=0;X<o;X++)c[X]=new I,h[X]=new I;let d=new I,u=new I,p=new I,m=new ye,x=new ye,f=new ye,_=new I,g=new I;function v(X,le,O){d.fromArray(i,3*X),u.fromArray(i,3*le),p.fromArray(i,3*O),m.fromArray(a,2*X),x.fromArray(a,2*le),f.fromArray(a,2*O),u.sub(d),p.sub(d),x.sub(m),f.sub(m);let Z=1/(x.x*f.y-f.x*x.y);isFinite(Z)&&(_.copy(u).multiplyScalar(f.y).addScaledVector(p,-x.y).multiplyScalar(Z),g.copy(p).multiplyScalar(x.x).addScaledVector(u,-f.x).multiplyScalar(Z),c[X].add(_),c[le].add(_),c[O].add(_),h[X].add(g),h[le].add(g),h[O].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:n.length}]);for(let X=0,le=R.length;X<le;++X){let O=R[X],Z=O.start;for(let Q=Z,_e=Z+O.count;Q<_e;Q+=3)v(n[Q+0],n[Q+1],n[Q+2])}let D=new I,P=new I,U=new I,H=new I;function G(X){U.fromArray(s,3*X),H.copy(U);let le=c[X];D.copy(le),D.sub(U.multiplyScalar(U.dot(le))).normalize(),P.crossVectors(H,le);let O=P.dot(h[X])<0?-1:1;l[4*X]=D.x,l[4*X+1]=D.y,l[4*X+2]=D.z,l[4*X+3]=O}for(let X=0,le=R.length;X<le;++X){let O=R[X],Z=O.start;for(let Q=Z,_e=Z+O.count;Q<_e;Q+=3)G(n[Q+0]),G(n[Q+1]),G(n[Q+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),x=e.getX(u+1),f=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let x=0,f=l.length;x<f;x++){p=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let _=0;_<h;_++)u[m++]=c[p++]}return new Et(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wh=new Ke,nr=new mr,Ma=new Tn,Xh=new I,Wr=new I,Xr=new I,jr=new I,dl=new I,ba=new I,Sa=new ye,Ta=new ye,wa=new ye,jh=new I,qh=new I,Yh=new I,Ea=new I,Aa=new I,xt=class extends Zt{constructor(e=new ct,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ba.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(dl.fromBufferAttribute(d,e),a?ba.addScaledVector(dl,h):ba.addScaledVector(dl.sub(t),h))}t.add(ba)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),nr.copy(e.ray).recast(e.near),Ma.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Ma,Xh)===null||nr.origin.distanceToSquared(Xh)>(e.far-e.near)**2))return;Wh.copy(s).invert(),nr.copy(e.ray).applyMatrix4(Wh),n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,nr)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let f=u[m],_=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)i=Ca(this,_,e,n,c,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);m<x;m+=3)i=Ca(this,a,e,n,c,h,d,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let f=u[m],_=a[f.materialIndex];for(let g=Math.max(f.start,p.start),v=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));g<v;g+=3)i=Ca(this,_,e,n,c,h,d,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);m<x;m+=3)i=Ca(this,a,e,n,c,h,d,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function Ca(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Wr),r.getVertexPosition(l,Xr),r.getVertexPosition(c,jr);let h=(function(d,u,p,m,x,f,_,g){let v;if(v=u.side===Yt?m.intersectTriangle(_,f,x,!0,g):m.intersectTriangle(x,f,_,u.side===Oi,g),v===null)return null;Aa.copy(g),Aa.applyMatrix4(d.matrixWorld);let R=p.ray.origin.distanceTo(Aa);return R<p.near||R>p.far?null:{distance:R,point:Aa.clone(),object:d}})(r,e,t,n,Wr,Xr,jr,Ea);if(h){i&&(Sa.fromBufferAttribute(i,o),Ta.fromBufferAttribute(i,l),wa.fromBufferAttribute(i,c),h.uv=lr.getInterpolation(Ea,Wr,Xr,jr,Sa,Ta,wa,new ye)),s&&(Sa.fromBufferAttribute(s,o),Ta.fromBufferAttribute(s,l),wa.fromBufferAttribute(s,c),h.uv1=lr.getInterpolation(Ea,Wr,Xr,jr,Sa,Ta,wa,new ye),h.uv2=h.uv1),a&&(jh.fromBufferAttribute(a,o),qh.fromBufferAttribute(a,l),Yh.fromBufferAttribute(a,c),h.normal=lr.getInterpolation(Ea,Wr,Xr,jr,jh,qh,Yh,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};lr.getNormal(Wr,Xr,jr,d.normal),h.face=d}return h}var Yn=class r extends ct{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function m(x,f,_,g,v,R,D,P,U,H,G){let X=R/U,le=D/H,O=R/2,Z=D/2,Q=P/2,_e=U+1,Se=H+1,ie=0,oe=0,ce=new I;for(let j=0;j<Se;j++){let J=j*le-Z;for(let pe=0;pe<_e;pe++){let w=pe*X-O;ce[x]=w*g,ce[f]=J*v,ce[_]=Q,c.push(ce.x,ce.y,ce.z),ce[x]=0,ce[f]=0,ce[_]=P>0?1:-1,h.push(ce.x,ce.y,ce.z),d.push(pe/U),d.push(1-j/H),ie+=1}}for(let j=0;j<H;j++)for(let J=0;J<U;J++){let pe=u+J+_e*j,w=u+J+_e*(j+1),E=u+(J+1)+_e*(j+1),V=u+(J+1)+_e*j;l.push(pe,w,V),l.push(w,E,V),oe+=6}o.addGroup(p,oe,G),p+=oe,u+=ie}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ss(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(r){let e={};for(let t=0;t<r.length;t++){let n=ss(r[t]);for(let i in n)e[i]=n[i]}return e}function Vu(r){return r.getRenderTarget()===null?r.outputColorSpace:lt.workingColorSpace}var Dd={clone:ss,merge:en},sn=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fs=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=is}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rn=class extends Fs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ll*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ha*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ll*Math.atan(Math.tan(.5*Ha*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ha*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qr=-90,Dl=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(qr,1,e,t);i.layers=this.layers,this.add(i);let s=new rn(qr,1,e,t);s.layers=this.layers,this.add(s);let a=new rn(qr,1,e,t);a.layers=this.layers,this.add(a);let o=new rn(qr,1,e,t);o.layers=this.layers,this.add(o);let l=new rn(qr,1,e,t);l.layers=this.layers,this.add(l);let c=new rn(qr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===is)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ya)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},to=class extends Mn{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:es,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ol=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Is("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===dr?Pt:qn),this.texture=new to(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yn(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:0});s.uniforms.tEquirect.value=t;let a=new xt(i,s),o=t.minFilter;return t.minFilter===pr&&(t.minFilter=nn),new Dl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},pl=new I,Od=new I,zd=new nt,hi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=pl.subVectors(n,t).cross(Od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zd.getNormalMatrix(e),i=this.coplanarPoint(pl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new Tn,Ra=new I,Bi=class{constructor(e=new hi,t=new hi,n=new hi,i=new hi,s=new hi,a=new hi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],m=i[9],x=i[10],f=i[11],_=i[12],g=i[13],v=i[14],R=i[15];if(n[0].setComponents(l-s,u-c,f-p,R-_).normalize(),n[1].setComponents(l+s,u+c,f+p,R+_).normalize(),n[2].setComponents(l+a,u+h,f+m,R+g).normalize(),n[3].setComponents(l-a,u-h,f-m,R-g).normalize(),n[4].setComponents(l-o,u-d,f-x,R-v).normalize(),t===is)n[5].setComponents(l+o,u+d,f+x,R+v).normalize();else{if(t!==Ya)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,x,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){return ir.center.set(0,0,0),ir.radius=.7071067811865476,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ra.x=i.normal.x>0?e.max.x:e.min.x,Ra.y=i.normal.y>0?e.max.y:e.min.y,Ra.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wu(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Bd(r,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(i){return i.isInterleavedBufferAttribute&&(i=i.data),n.get(i)},remove:function(i){i.isInterleavedBufferAttribute&&(i=i.data);let s=n.get(i);s&&(r.deleteBuffer(s.buffer),n.delete(i))},update:function(i,s){if(i.isGLBufferAttribute){let o=n.get(i);return void((!o||o.version<i.version)&&n.set(i,{buffer:i.buffer,type:i.type,bytesPerElement:i.elementSize,version:i.version}))}i.isInterleavedBufferAttribute&&(i=i.data);let a=n.get(i);if(a===void 0)n.set(i,(function(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=r.createBuffer(),p;if(r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=r.UNSIGNED_BYTE}return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}})(i,s));else if(a.version<i.version){if(a.size!==i.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,d=l._updateRange,u=l.updateRanges;if(r.bindBuffer(c,o),d.count===-1&&u.length===0&&r.bufferSubData(c,0,h),u.length!==0){for(let p=0,m=u.length;p<m;p++){let x=u[p];t?r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count):r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h.subarray(x.start,x.start+x.count))}l.clearUpdateRanges()}d.count!==-1&&(t?r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):r.bufferSubData(c,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()})(a.buffer,i,s),a.version=i.version}}}}var Fi=class r extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,p=[],m=[],x=[],f=[];for(let _=0;_<h;_++){let g=_*u-a;for(let v=0;v<c;v++){let R=v*d-s;m.push(R,-g,0),x.push(0,0,1),f.push(v/o),f.push(1-_/l)}}for(let _=0;_<l;_++)for(let g=0;g<o;g++){let v=g+c*_,R=g+c*(_+1),D=g+1+c*(_+1),P=g+1+c*_;p.push(v,R,P),p.push(R,D,P)}this.setIndex(p),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ye={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},we={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},jn={basic:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:en([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:en([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:en([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:en([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:en([we.points,we.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:en([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:en([we.common,we.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:en([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:en([we.sprite,we.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:en([we.common,we.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:en([we.lights,we.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};jn.physical={uniforms:en([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Pa={r:0,b:0,g:0};function Fd(r,e,t,n,i,s,a){let o=new Ue(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function m(x,f){x.getRGB(Pa,Vu(r)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(x,f=1){o.set(x),h=f,m(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(x){h=x,m(o,h)},render:function(x,f){let _=!1,g=f.isScene===!0?f.background:null;g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g===null?m(o,h):g&&g.isColor&&(m(g,1),_=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),g&&(g.isCubeTexture||g.mapping===So)?(c===void 0&&(c=new xt(new Yn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:ss(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=lt.getTransfer(g.colorSpace)!==ft,d===g&&u===g.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=g,u=g.version,p=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new xt(new Fi(2,2),new sn({name:"BackgroundMaterial",uniforms:ss(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=lt.getTransfer(g.colorSpace)!==ft,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=g,u=g.version,p=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}}}function Gd(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},l=p(null),c=l,h=!1;function d(D){return n.isWebGL2?r.bindVertexArray(D):s.bindVertexArrayOES(D)}function u(D){return n.isWebGL2?r.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function p(D){let P=[],U=[],H=[];for(let G=0;G<i;G++)P[G]=0,U[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:H,object:D,attributes:{},index:null}}function m(){let D=c.newAttributes;for(let P=0,U=D.length;P<U;P++)D[P]=0}function x(D){f(D,0)}function f(D,P){let U=c.newAttributes,H=c.enabledAttributes,G=c.attributeDivisors;U[D]=1,H[D]===0&&(r.enableVertexAttribArray(D),H[D]=1),G[D]!==P&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,P),G[D]=P)}function _(){let D=c.newAttributes,P=c.enabledAttributes;for(let U=0,H=P.length;U<H;U++)P[U]!==D[U]&&(r.disableVertexAttribArray(U),P[U]=0)}function g(D,P,U,H,G,X,le){le===!0?r.vertexAttribIPointer(D,P,U,G,X):r.vertexAttribPointer(D,P,U,H,G,X)}function v(){R(),h=!0,c!==l&&(c=l,d(c.object))}function R(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(D,P,U,H,G){let X=!1;if(a){let le=(function(O,Z,Q){let _e=Q.wireframe===!0,Se=o[O.id];Se===void 0&&(Se={},o[O.id]=Se);let ie=Se[Z.id];ie===void 0&&(ie={},Se[Z.id]=ie);let oe=ie[_e];return oe===void 0&&(oe=p(n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),ie[_e]=oe),oe})(H,U,P);c!==le&&(c=le,d(c.object)),X=(function(O,Z,Q,_e){let Se=c.attributes,ie=Z.attributes,oe=0,ce=Q.getAttributes();for(let j in ce)if(ce[j].location>=0){let J=Se[j],pe=ie[j];if(pe===void 0&&(j==="instanceMatrix"&&O.instanceMatrix&&(pe=O.instanceMatrix),j==="instanceColor"&&O.instanceColor&&(pe=O.instanceColor)),J===void 0||J.attribute!==pe||pe&&J.data!==pe.data)return!0;oe++}return c.attributesNum!==oe||c.index!==_e})(D,H,U,G),X&&(function(O,Z,Q,_e){let Se={},ie=Z.attributes,oe=0,ce=Q.getAttributes();for(let j in ce)if(ce[j].location>=0){let J=ie[j];J===void 0&&(j==="instanceMatrix"&&O.instanceMatrix&&(J=O.instanceMatrix),j==="instanceColor"&&O.instanceColor&&(J=O.instanceColor));let pe={};pe.attribute=J,J&&J.data&&(pe.data=J.data),Se[j]=pe,oe++}c.attributes=Se,c.attributesNum=oe,c.index=_e})(D,H,U,G)}else{let le=P.wireframe===!0;c.geometry===H.id&&c.program===U.id&&c.wireframe===le||(c.geometry=H.id,c.program=U.id,c.wireframe=le,X=!0)}G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,(function(le,O,Z,Q){if(n.isWebGL2===!1&&(le.isInstancedMesh||Q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let _e=Q.attributes,Se=Z.getAttributes(),ie=O.defaultAttributeValues;for(let oe in Se){let ce=Se[oe];if(ce.location>=0){let j=_e[oe];if(j===void 0&&(oe==="instanceMatrix"&&le.instanceMatrix&&(j=le.instanceMatrix),oe==="instanceColor"&&le.instanceColor&&(j=le.instanceColor)),j!==void 0){let J=j.normalized,pe=j.itemSize,w=t.get(j);if(w===void 0)continue;let E=w.buffer,V=w.type,re=w.bytesPerElement,z=n.isWebGL2===!0&&(V===r.INT||V===r.UNSIGNED_INT||j.gpuType===Lu);if(j.isInterleavedBufferAttribute){let te=j.data,B=te.stride,k=j.offset;if(te.isInstancedInterleavedBuffer){for(let Y=0;Y<ce.locationSize;Y++)f(ce.location+Y,te.meshPerAttribute);le.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Y=0;Y<ce.locationSize;Y++)x(ce.location+Y);r.bindBuffer(r.ARRAY_BUFFER,E);for(let Y=0;Y<ce.locationSize;Y++)g(ce.location+Y,pe/ce.locationSize,V,J,B*re,(k+pe/ce.locationSize*Y)*re,z)}else{if(j.isInstancedBufferAttribute){for(let te=0;te<ce.locationSize;te++)f(ce.location+te,j.meshPerAttribute);le.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let te=0;te<ce.locationSize;te++)x(ce.location+te);r.bindBuffer(r.ARRAY_BUFFER,E);for(let te=0;te<ce.locationSize;te++)g(ce.location+te,pe/ce.locationSize,V,J,pe*re,pe/ce.locationSize*te*re,z)}}else if(ie!==void 0){let J=ie[oe];if(J!==void 0)switch(J.length){case 2:r.vertexAttrib2fv(ce.location,J);break;case 3:r.vertexAttrib3fv(ce.location,J);break;case 4:r.vertexAttrib4fv(ce.location,J);break;default:r.vertexAttrib1fv(ce.location,J)}}}}_()})(D,P,U,H),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))},reset:v,resetDefaultState:R,dispose:function(){v();for(let D in o){let P=o[D];for(let U in P){let H=P[U];for(let G in H)u(H[G].object),delete H[G];delete P[U]}delete o[D]}},releaseStatesOfGeometry:function(D){if(o[D.id]===void 0)return;let P=o[D.id];for(let U in P){let H=P[U];for(let G in H)u(H[G].object),delete H[G];delete P[U]}delete o[D.id]},releaseStatesOfProgram:function(D){for(let P in o){let U=o[P];if(U[D.id]===void 0)continue;let H=U[D.id];for(let G in H)u(H[G].object),delete H[G];delete U[D.id]}},initAttributes:m,enableAttribute:x,disableUnusedAttributes:_}}function kd(r,e,t,n){let i=n.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(i)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let d=0;d<l;d++)h+=o[d];t.update(h,s,1)}}}function Hd(r,e,t){let n;function i(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=i(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),f=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),g=d>0,v=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:i,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:u,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:f,maxFragmentUniforms:_,vertexTextures:g,floatFragmentTextures:v,floatVertexTextures:g&&v,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Vd(r){let e=this,t=null,n=0,i=!1,s=!1,a=new hi,o=new nt,l={value:null,needsUpdate:!1};function c(h,d,u,p){let m=h!==null?h.length:0,x=null;if(m!==0){if(x=l.value,p!==!0||x===null){let f=u+4*m,_=d.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<f)&&(x=new Float32Array(f));for(let g=0,v=u;g!==m;++g,v+=4)a.copy(h[g]).applyMatrix4(_,o),a.normal.toArray(x,v),x[v+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||i;return i=d,n=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,m=h.clipIntersection,x=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!x)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let _=s?0:n,g=4*_,v=f.clippingState||null;l.value=v,v=c(p,d,g,u);for(let R=0;R!==g;++R)v[R]=t[R];f.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}}}function Wd(r){let e=new WeakMap;function t(i,s){return s===Al?i.mapping=es:s===Cl&&(i.mapping=ts),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Al||s===Cl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new Ol(a.height/2);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var no=class extends Fs{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zh=[.125,.215,.35,.446,.526,.582],Rs=20,fl=new no,Jh=new Ue,ml=null,gl=0,vl=0,rr=(1+Math.sqrt(5))/2,Yr=1/rr,Kh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,rr,Yr),new I(0,rr,-Yr),new I(Yr,0,rr),new I(-Yr,0,rr),new I(rr,Yr,0),new I(-rr,Yr,0)],io=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ml,gl,vl),e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:fr,format:yn,colorSpace:di,depthBuffer:!1},i=$h(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+Zh.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let m=1/p;u>a-4?m=Zh[u-a+4-1]:u===0&&(m=0),c.push(m);let x=1/(p-2),f=-x,_=1+x,g=[f,f,_,f,_,_,f,f,_,_,f,_],v=6,R=6,D=3,P=2,U=1,H=new Float32Array(D*R*v),G=new Float32Array(P*R*v),X=new Float32Array(U*R*v);for(let O=0;O<v;O++){let Z=O%3*2/3-1,Q=O>2?0:-1,_e=[Z,Q,0,Z+2/3,Q,0,Z+2/3,Q+1,0,Z,Q,0,Z+2/3,Q+1,0,Z,Q+1,0];H.set(_e,D*R*O),G.set(g,P*R*O);let Se=[O,O,O,O,O,O];X.set(Se,U*R*O)}let le=new ct;le.setAttribute("position",new Et(H,D)),le.setAttribute("uv",new Et(G,P)),le.setAttribute("faceIndex",new Et(X,U)),o.push(le),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Rs),h=new I(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,fl)}_sceneToCubeUV(e,t,n,i){let s=new rn(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Jh),l.toneMapping=Ni,l.autoClear=!1;let d=new Ln({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),u=new xt(new Yn,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(Jh),p=!0);for(let x=0;x<6;x++){let f=x%3;f===0?(s.up.set(0,a[x],0),s.lookAt(o[x],0,0)):f===1?(s.up.set(0,0,a[x]),s.lookAt(0,o[x],0)):(s.up.set(0,a[x],0),s.lookAt(0,0,o[x]));let _=this._cubeSize;La(i,f*_,x>2?_:0,_,_),l.setRenderTarget(i),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===es||e.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new xt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;La(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,fl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Kh[(i-1)%Kh.length];this._blur(e,i-1,i,s,a)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new xt(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,m=s/p,x=isFinite(s)?1+Math.floor(3*m):Rs;x>Rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let f=[],_=0;for(let R=0;R<Rs;++R){let D=R/m,P=Math.exp(-D*D/2);f.push(P),R===0?_+=P:R<x&&(_+=2*P)}for(let R=0;R<f.length;R++)f[R]=f[R]/_;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=p,d.mipInt.value=g-n;let v=this._sizeLods[i];La(t,3*v*(i>g-4?i-g+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,fl)}};function $h(r,e,t){let n=new pi(r,e,t);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function La(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Qh(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function eu(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ac(){return`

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
	`}function Xd(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Al||s===Cl,o=s===es||s===ts;if(a||o){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let l=e.get(i);return t===null&&(t=new io(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),e.set(i,l),l.texture}if(e.has(i))return e.get(i).texture;{let l=i.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,d=6;for(let u=0;u<d;u++)c[u]!==void 0&&h++;return h===d})(l)){t===null&&(t=new io(r));let c=a?t.fromEquirectangular(i):t.fromCubemap(i);return e.set(i,c),i.addEventListener("dispose",n),c.texture}return null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function jd(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function qd(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,m=u.length;p<m;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let x=h.array;u=h.version;for(let f=0,_=x.length;f<_;f+=3){let g=x[f+0],v=x[f+1],R=x[f+2];c.push(g,v,v,R,R,g)}}else{if(d===void 0)return;{let x=d.array;u=d.version;for(let f=0,_=x.length/3-1;f<_;f+=3){let g=f+0,v=f+1,R=f+2;c.push(g,v,v,R,R,g)}}}let p=new(Gu(c)?eo:Qa)(c,1);p.version=u;let m=s.get(l);m&&e.remove(m),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,m=u.length;p<m;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Yd(r,e,t,n){let i=n.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let d,u;if(i)d=r,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");d[u](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<h;u++)this.render(l[u]/o,c[u]);else{d.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,s,1)}}}function Zd(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Jd(r,e){return r[0]-e[0]}function Kd(r,e){return Math.abs(e[1])-Math.abs(r[1])}function $d(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,a=new _t,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=u!==void 0?u.length:0,m=s.get(c);if(m===void 0||m.count!==p){let Z=function(){le.dispose(),s.delete(c),c.removeEventListener("dispose",Z)};m!==void 0&&m.texture.dispose();let _=c.morphAttributes.position!==void 0,g=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,R=c.morphAttributes.position||[],D=c.morphAttributes.normal||[],P=c.morphAttributes.color||[],U=0;_===!0&&(U=1),g===!0&&(U=2),v===!0&&(U=3);let H=c.attributes.position.count*U,G=1;H>e.maxTextureSize&&(G=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);let X=new Float32Array(H*G*4*p),le=new $a(X,H,G,p);le.type=Ui,le.needsUpdate=!0;let O=4*U;for(let Q=0;Q<p;Q++){let _e=R[Q],Se=D[Q],ie=P[Q],oe=H*G*4*Q;for(let ce=0;ce<_e.count;ce++){let j=ce*O;_===!0&&(a.fromBufferAttribute(_e,ce),X[oe+j+0]=a.x,X[oe+j+1]=a.y,X[oe+j+2]=a.z,X[oe+j+3]=0),g===!0&&(a.fromBufferAttribute(Se,ce),X[oe+j+4]=a.x,X[oe+j+5]=a.y,X[oe+j+6]=a.z,X[oe+j+7]=0),v===!0&&(a.fromBufferAttribute(ie,ce),X[oe+j+8]=a.x,X[oe+j+9]=a.y,X[oe+j+10]=a.z,X[oe+j+11]=ie.itemSize===4?a.w:1)}}m={count:p,texture:le,size:new ye(H,G)},s.set(c,m),c.addEventListener("dispose",Z)}let x=0;for(let _=0;_<d.length;_++)x+=d[_];let f=c.morphTargetsRelative?1:1-x;h.getUniforms().setValue(r,"morphTargetBaseInfluence",f),h.getUniforms().setValue(r,"morphTargetInfluences",d),h.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}else{let u=d===void 0?0:d.length,p=n[c.id];if(p===void 0||p.length!==u){p=[];for(let g=0;g<u;g++)p[g]=[g,0];n[c.id]=p}for(let g=0;g<u;g++){let v=p[g];v[0]=g,v[1]=d[g]}p.sort(Kd);for(let g=0;g<8;g++)g<u&&p[g][1]?(o[g][0]=p[g][0],o[g][1]=p[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(Jd);let m=c.morphAttributes.position,x=c.morphAttributes.normal,f=0;for(let g=0;g<8;g++){let v=o[g],R=v[0],D=v[1];R!==Number.MAX_SAFE_INTEGER&&D?(m&&c.getAttribute("morphTarget"+g)!==m[R]&&c.setAttribute("morphTarget"+g,m[R]),x&&c.getAttribute("morphNormal"+g)!==x[R]&&c.setAttribute("morphNormal"+g,x[R]),i[g]=D,f+=D):(m&&c.hasAttribute("morphTarget"+g)===!0&&c.deleteAttribute("morphTarget"+g),x&&c.hasAttribute("morphNormal"+g)===!0&&c.deleteAttribute("morphNormal"+g),i[g]=0)}let _=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(r,"morphTargetBaseInfluence",_),h.getUniforms().setValue(r,"morphTargetInfluences",i)}}}}function Qd(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var ro=class extends Mn{constructor(e,t,n,i,s,a,o,l,c,h){if((h=h!==void 0?h:ur)!==ur&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ur&&(n=Ii),n===void 0&&h===ns&&(n=hr),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xu=new Mn,ju=new ro(1,1);ju.compareFunction=515;var qu=new $a,Yu=new Nl,Zu=new to,tu=[],nu=[],iu=new Float32Array(16),ru=new Float32Array(9),su=new Float32Array(4);function ps(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=tu[i];if(s===void 0&&(s=new Float32Array(i),tu[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Lt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function It(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function wo(r,e){let t=nu[e];t===void 0&&(t=new Int32Array(e),nu[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function ep(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function tp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2fv(this.addr,e),It(t,e)}}function np(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;r.uniform3fv(this.addr,e),It(t,e)}}function ip(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4fv(this.addr,e),It(t,e)}}function rp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;su.set(n),r.uniformMatrix2fv(this.addr,!1,su),It(t,n)}}function sp(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;ru.set(n),r.uniformMatrix3fv(this.addr,!1,ru),It(t,n)}}function ap(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;iu.set(n),r.uniformMatrix4fv(this.addr,!1,iu),It(t,n)}}function op(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function lp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2iv(this.addr,e),It(t,e)}}function cp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3iv(this.addr,e),It(t,e)}}function hp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4iv(this.addr,e),It(t,e)}}function up(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function dp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2uiv(this.addr,e),It(t,e)}}function pp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3uiv(this.addr,e),It(t,e)}}function fp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4uiv(this.addr,e),It(t,e)}}function mp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?ju:Xu;t.setTexture2D(e||s,i)}function gp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Yu,i)}function vp(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Zu,i)}function _p(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||qu,i)}function xp(r,e){r.uniform1fv(this.addr,e)}function yp(r,e){let t=ps(e,this.size,2);r.uniform2fv(this.addr,t)}function Mp(r,e){let t=ps(e,this.size,3);r.uniform3fv(this.addr,t)}function bp(r,e){let t=ps(e,this.size,4);r.uniform4fv(this.addr,t)}function Sp(r,e){let t=ps(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Tp(r,e){let t=ps(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function wp(r,e){let t=ps(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Ep(r,e){r.uniform1iv(this.addr,e)}function Ap(r,e){r.uniform2iv(this.addr,e)}function Cp(r,e){r.uniform3iv(this.addr,e)}function Rp(r,e){r.uniform4iv(this.addr,e)}function Pp(r,e){r.uniform1uiv(this.addr,e)}function Lp(r,e){r.uniform2uiv(this.addr,e)}function Ip(r,e){r.uniform3uiv(this.addr,e)}function Up(r,e){r.uniform4uiv(this.addr,e)}function Np(r,e,t){let n=this.cache,i=e.length,s=wo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Xu,s[a])}function Dp(r,e,t){let n=this.cache,i=e.length,s=wo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Yu,s[a])}function Op(r,e,t){let n=this.cache,i=e.length,s=wo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Zu,s[a])}function zp(r,e,t){let n=this.cache,i=e.length,s=wo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||qu,s[a])}var zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return ep;case 35664:return tp;case 35665:return np;case 35666:return ip;case 35674:return rp;case 35675:return sp;case 35676:return ap;case 5124:case 35670:return op;case 35667:case 35671:return lp;case 35668:case 35672:return cp;case 35669:case 35673:return hp;case 5125:return up;case 36294:return dp;case 36295:return pp;case 36296:return fp;case 35678:case 36198:case 36298:case 36306:case 35682:return mp;case 35679:case 36299:case 36307:return gp;case 35680:case 36300:case 36308:case 36293:return vp;case 36289:case 36303:case 36311:case 36292:return _p}})(t.type)}},Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return xp;case 35664:return yp;case 35665:return Mp;case 35666:return bp;case 35674:return Sp;case 35675:return Tp;case 35676:return wp;case 5124:case 35670:return Ep;case 35667:case 35671:return Ap;case 35668:case 35672:return Cp;case 35669:case 35673:return Rp;case 5125:return Pp;case 36294:return Lp;case 36295:return Ip;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return zp}})(t.type)}},Fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},_l=/(\w+)(\])?(\[|\.)?/g;function au(r,e){r.seq.push(e),r.map[e.id]=e}function Bp(r,e,t){let n=r.name,i=n.length;for(_l.lastIndex=0;;){let s=_l.exec(n),a=_l.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){au(t,c===void 0?new zl(o,r,e):new Bl(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Fl(o),au(t,h)),t=h}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Bp(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function ou(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Fp=37297,Gp=0;function lu(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function kp(r,e){let t=(function(n){let i=lt.getPrimaries(lt.workingColorSpace),s=lt.getPrimaries(n),a;switch(i===s?a="":i===qa&&s===ja?a="LinearDisplayP3ToLinearSRGB":i===ja&&s===qa&&(a="LinearSRGBToLinearDisplayP3"),n){case di:case To:return[a,"LinearTransferOETF"];case Pt:case Ec:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Hp(r,e){let t;switch(e){case ud:t="Linear";break;case dd:t="Reinhard";break;case pd:t="OptimizedCineon";break;case Tc:t="ACESFilmic";break;case md:t="AgX";break;case fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Zr(r){return r!==""}function cu(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hu(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(r){return r.replace(Vp,Xp)}var Wp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Xp(r,e){let t=Ye[e];if(t===void 0){let n=Wp.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Gl(t)}var jp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(r){return r.replace(jp,qp)}function qp(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function du(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Yp(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(O){let Z="SHADOWMAP_TYPE_BASIC";return O.shadowMapType===yo?Z="SHADOWMAP_TYPE_PCF":O.shadowMapType===ld?Z="SHADOWMAP_TYPE_PCF_SOFT":O.shadowMapType===ci&&(Z="SHADOWMAP_TYPE_VSM"),Z})(t),c=(function(O){let Z="ENVMAP_TYPE_CUBE";if(O.envMap)switch(O.envMapMode){case es:case ts:Z="ENVMAP_TYPE_CUBE";break;case So:Z="ENVMAP_TYPE_CUBE_UV"}return Z})(t),h=(function(O){let Z="ENVMAP_MODE_REFLECTION";return O.envMap&&O.envMapMode===ts&&(Z="ENVMAP_MODE_REFRACTION"),Z})(t),d=(function(O){let Z="ENVMAP_BLENDING_NONE";if(O.envMap)switch(O.combine){case bo:Z="ENVMAP_BLENDING_MULTIPLY";break;case cd:Z="ENVMAP_BLENDING_MIX";break;case hd:Z="ENVMAP_BLENDING_ADD"}return Z})(t),u=(function(O){let Z=O.envMapCubeUVHeight;if(Z===null)return null;let Q=Math.log2(Z)-2,_e=1/Z;return{texelWidth:1/(3*Math.max(Math.pow(2,Q),112)),texelHeight:_e,maxMip:Q}})(t),p=t.isWebGL2?"":(function(O){return[O.extensionDerivatives||O.envMapCubeUVHeight||O.bumpMap||O.normalMapTangentSpace||O.clearcoatNormalMap||O.flatShading||O.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(O.extensionFragDepth||O.logarithmicDepthBuffer)&&O.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",O.extensionDrawBuffers&&O.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(O.extensionShaderTextureLOD||O.envMap||O.transmission)&&O.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zr).join(`
`)})(t),m=(function(O){return[O.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zr).join(`
`)})(t),x=(function(O){let Z=[];for(let Q in O){let _e=O[Q];_e!==!1&&Z.push("#define "+Q+" "+_e)}return Z.join(`
`)})(s),f=i.createProgram(),_,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Zr).join(`
`),_.length>0&&(_+=`
`),g=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Zr).join(`
`),g.length>0&&(g+=`
`)):(_=[du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),g=[p,du(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Hp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,kp("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),a=Gl(a),a=cu(a,t),a=hu(a,t),o=Gl(o),o=cu(o,t),o=hu(o,t),a=uu(a),o=uu(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let R=v+_+a,D=v+g+o,P=ou(i,i.VERTEX_SHADER,R),U=ou(i,i.FRAGMENT_SHADER,D);function H(O){if(r.debug.checkShaderErrors){let Z=i.getProgramInfoLog(f).trim(),Q=i.getShaderInfoLog(P).trim(),_e=i.getShaderInfoLog(U).trim(),Se=!0,ie=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(Se=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,f,P,U);else{let oe=lu(i,P,"vertex"),ce=lu(i,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Program Info Log: `+Z+`
`+oe+`
`+ce)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):Q!==""&&_e!==""||(ie=!1);ie&&(O.diagnostics={runnable:Se,programLog:Z,vertexShader:{log:Q,prefix:_},fragmentShader:{log:_e,prefix:g}})}i.deleteShader(P),i.deleteShader(U),G=new Qr(i,f),X=(function(Z,Q){let _e={},Se=Z.getProgramParameter(Q,Z.ACTIVE_ATTRIBUTES);for(let ie=0;ie<Se;ie++){let oe=Z.getActiveAttrib(Q,ie),ce=oe.name,j=1;oe.type===Z.FLOAT_MAT2&&(j=2),oe.type===Z.FLOAT_MAT3&&(j=3),oe.type===Z.FLOAT_MAT4&&(j=4),_e[ce]={type:oe.type,location:Z.getAttribLocation(Q,ce),locationSize:j}}return _e})(i,f)}let G,X;i.attachShader(f,P),i.attachShader(f,U),t.index0AttributeName!==void 0?i.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f),this.getUniforms=function(){return G===void 0&&H(this),G},this.getAttributes=function(){return X===void 0&&H(this),X};let le=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return le===!1&&(le=i.getProgramParameter(f,Fp)),le},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gp++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=P,this.fragmentShader=U,this}var Zp=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hl(e),t.set(e,n)),n}},Hl=class{constructor(e){this.id=Zp++,this.code=e,this.usedTimes=0}};function Jp(r,e,t,n,i,s,a){let o=new Bs,l=new kl,c=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,_,g,v,R){let D=v.fog,P=R.geometry,U=f.isMeshStandardMaterial?v.environment:null,H=(f.isMeshStandardMaterial?t:e).get(f.envMap||U),G=H&&H.mapping===So?H.image.height:null,X=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let le=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,O=le!==void 0?le.length:0,Z,Q,_e,Se,ie=0;if(P.morphAttributes.position!==void 0&&(ie=1),P.morphAttributes.normal!==void 0&&(ie=2),P.morphAttributes.color!==void 0&&(ie=3),X){let St=jn[X];Z=St.vertexShader,Q=St.fragmentShader}else Z=f.vertexShader,Q=f.fragmentShader,l.update(f),_e=l.getVertexShaderID(f),Se=l.getFragmentShaderID(f);let oe=r.getRenderTarget(),ce=R.isInstancedMesh===!0,j=R.isBatchedMesh===!0,J=!!f.map,pe=!!f.matcap,w=!!H,E=!!f.aoMap,V=!!f.lightMap,re=!!f.bumpMap,z=!!f.normalMap,te=!!f.displacementMap,B=!!f.emissiveMap,k=!!f.metalnessMap,Y=!!f.roughnessMap,he=f.anisotropy>0,ae=f.clearcoat>0,S=f.iridescence>0,fe=f.sheen>0,K=f.transmission>0,$=he&&!!f.anisotropyMap,me=ae&&!!f.clearcoatMap,Ce=ae&&!!f.clearcoatNormalMap,Le=ae&&!!f.clearcoatRoughnessMap,Ne=S&&!!f.iridescenceMap,Fe=S&&!!f.iridescenceThicknessMap,Ie=fe&&!!f.sheenColorMap,De=fe&&!!f.sheenRoughnessMap,Ze=!!f.specularMap,bt=!!f.specularColorMap,Oe=!!f.specularIntensityMap,Ee=K&&!!f.transmissionMap,$e=K&&!!f.thicknessMap,Mr=!!f.gradientMap,gi=!!f.alphaMap,At=f.alphaTest>0,Ct=!!f.alphaHash,Vt=!!f.extensions,$n=!!P.attributes.uv1,ne=!!P.attributes.uv2,Qn=!!P.attributes.uv3,vi=Ni;return f.toneMapped&&(oe!==null&&oe.isXRRenderTarget!==!0||(vi=r.toneMapping)),{isWebGL2:h,shaderID:X,shaderType:f.type,shaderName:f.name,vertexShader:Z,fragmentShader:Q,defines:f.defines,customVertexShaderID:_e,customFragmentShaderID:Se,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:j,instancing:ce,instancingColor:ce&&R.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:oe===null?r.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:di,map:J,matcap:pe,envMap:w,envMapMode:w&&H.mapping,envMapCubeUVHeight:G,aoMap:E,lightMap:V,bumpMap:re,normalMap:z,displacementMap:u&&te,emissiveMap:B,normalMapObjectSpace:z&&f.normalMapType===1,normalMapTangentSpace:z&&f.normalMapType===0,metalnessMap:k,roughnessMap:Y,anisotropy:he,anisotropyMap:$,clearcoat:ae,clearcoatMap:me,clearcoatNormalMap:Ce,clearcoatRoughnessMap:Le,iridescence:S,iridescenceMap:Ne,iridescenceThicknessMap:Fe,sheen:fe,sheenColorMap:Ie,sheenRoughnessMap:De,specularMap:Ze,specularColorMap:bt,specularIntensityMap:Oe,transmission:K,transmissionMap:Ee,thicknessMap:$e,gradientMap:Mr,opaque:f.transparent===!1&&f.blending===1,alphaMap:gi,alphaTest:At,alphaHash:Ct,combine:f.combine,mapUv:J&&x(f.map.channel),aoMapUv:E&&x(f.aoMap.channel),lightMapUv:V&&x(f.lightMap.channel),bumpMapUv:re&&x(f.bumpMap.channel),normalMapUv:z&&x(f.normalMap.channel),displacementMapUv:te&&x(f.displacementMap.channel),emissiveMapUv:B&&x(f.emissiveMap.channel),metalnessMapUv:k&&x(f.metalnessMap.channel),roughnessMapUv:Y&&x(f.roughnessMap.channel),anisotropyMapUv:$&&x(f.anisotropyMap.channel),clearcoatMapUv:me&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&x(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(f.sheenRoughnessMap.channel),specularMapUv:Ze&&x(f.specularMap.channel),specularColorMapUv:bt&&x(f.specularColorMap.channel),specularIntensityMapUv:Oe&&x(f.specularIntensityMap.channel),transmissionMapUv:Ee&&x(f.transmissionMap.channel),thicknessMapUv:$e&&x(f.thicknessMap.channel),alphaMapUv:gi&&x(f.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(z||he),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,vertexUv1s:$n,vertexUv2s:ne,vertexUv3s:Qn,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(J||gi),fog:!!D,useFog:f.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:R.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:ie,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&g.length>0,shadowMapType:r.shadowMap.type,toneMapping:vi,useLegacyLights:r._useLegacyLights,decodeVideoTexture:J&&f.map.isVideoTexture===!0&&lt.getTransfer(f.map.colorSpace)===ft,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===Yt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:Vt&&f.extensions.derivatives===!0,extensionFragDepth:Vt&&f.extensions.fragDepth===!0,extensionDrawBuffers:Vt&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:Vt&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Vt&&f.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let g in f.defines)_.push(g),_.push(f.defines[g]);return f.isRawShaderMaterial===!1&&((function(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapCubeUVHeight),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.morphAttributeCount),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbes),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)})(_,f),(function(g,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),g.push(o.mask)})(_,f),_.push(r.outputColorSpace)),_.push(f.customProgramCacheKey),_.join()},getUniforms:function(f){let _=m[f.type],g;if(_){let v=jn[_];g=Dd.clone(v.uniforms)}else g=f.uniforms;return g},acquireProgram:function(f,_){let g;for(let v=0,R=c.length;v<R;v++){let D=c[v];if(D.cacheKey===_){g=D,++g.usedTimes;break}}return g===void 0&&(g=new Yp(r,_,f,s),c.push(g)),g},releaseProgram:function(f){if(--f.usedTimes==0){let _=c.indexOf(f);c[_]=c[c.length-1],c.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function Kp(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function $p(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function pu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function fu(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.push(u):l.transparent===!0?i.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.unshift(u):l.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||$p),n.length>1&&n.sort(o||pu),i.length>1&&i.sort(o||pu)}}}function Qp(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new fu,r.set(e,[i])):t>=n.length?(i=new fu,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function ef(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ue};break;case"SpotLight":t={position:new I,direction:new I,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new I,halfWidth:new I,halfHeight:new I}}return r[e.id]=t,t}}}var tf=0;function nf(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function rf(r,e){let t=new ef,n=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,a=new Ke,o=new Ke;return{setup:function(l,c){let h=0,d=0,u=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let p=0,m=0,x=0,f=0,_=0,g=0,v=0,R=0,D=0,P=0,U=0;l.sort(nf);let H=c===!0?Math.PI:1;for(let X=0,le=l.length;X<le;X++){let O=l[X],Z=O.color,Q=O.intensity,_e=O.distance,Se=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=Z.r*Q*H,d+=Z.g*Q*H,u+=Z.b*Q*H;else if(O.isLightProbe){for(let ie=0;ie<9;ie++)i.probe[ie].addScaledVector(O.sh.coefficients[ie],Q);U++}else if(O.isDirectionalLight){let ie=t.get(O);if(ie.color.copy(O.color).multiplyScalar(O.intensity*H),O.castShadow){let oe=O.shadow,ce=n.get(O);ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,i.directionalShadow[p]=ce,i.directionalShadowMap[p]=Se,i.directionalShadowMatrix[p]=O.shadow.matrix,g++}i.directional[p]=ie,p++}else if(O.isSpotLight){let ie=t.get(O);ie.position.setFromMatrixPosition(O.matrixWorld),ie.color.copy(Z).multiplyScalar(Q*H),ie.distance=_e,ie.coneCos=Math.cos(O.angle),ie.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ie.decay=O.decay,i.spot[x]=ie;let oe=O.shadow;if(O.map&&(i.spotLightMap[D]=O.map,D++,oe.updateMatrices(O),O.castShadow&&P++),i.spotLightMatrix[x]=oe.matrix,O.castShadow){let ce=n.get(O);ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,i.spotShadow[x]=ce,i.spotShadowMap[x]=Se,R++}x++}else if(O.isRectAreaLight){let ie=t.get(O);ie.color.copy(Z).multiplyScalar(Q),ie.halfWidth.set(.5*O.width,0,0),ie.halfHeight.set(0,.5*O.height,0),i.rectArea[f]=ie,f++}else if(O.isPointLight){let ie=t.get(O);if(ie.color.copy(O.color).multiplyScalar(O.intensity*H),ie.distance=O.distance,ie.decay=O.decay,O.castShadow){let oe=O.shadow,ce=n.get(O);ce.shadowBias=oe.bias,ce.shadowNormalBias=oe.normalBias,ce.shadowRadius=oe.radius,ce.shadowMapSize=oe.mapSize,ce.shadowCameraNear=oe.camera.near,ce.shadowCameraFar=oe.camera.far,i.pointShadow[m]=ce,i.pointShadowMap[m]=Se,i.pointShadowMatrix[m]=O.shadow.matrix,v++}i.point[m]=ie,m++}else if(O.isHemisphereLight){let ie=t.get(O);ie.skyColor.copy(O.color).multiplyScalar(Q*H),ie.groundColor.copy(O.groundColor).multiplyScalar(Q*H),i.hemi[_]=ie,_++}}f>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let G=i.hash;G.directionalLength===p&&G.pointLength===m&&G.spotLength===x&&G.rectAreaLength===f&&G.hemiLength===_&&G.numDirectionalShadows===g&&G.numPointShadows===v&&G.numSpotShadows===R&&G.numSpotMaps===D&&G.numLightProbes===U||(i.directional.length=p,i.spot.length=x,i.rectArea.length=f,i.point.length=m,i.hemi.length=_,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=R+D-P,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=U,G.directionalLength=p,G.pointLength=m,G.spotLength=x,G.rectAreaLength=f,G.hemiLength=_,G.numDirectionalShadows=g,G.numPointShadows=v,G.numSpotShadows=R,G.numSpotMaps=D,G.numLightProbes=U,i.version=tf++)},setupView:function(l,c){let h=0,d=0,u=0,p=0,m=0,x=c.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let g=l[f];if(g.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),h++}else if(g.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),u++}else if(g.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(x),o.identity(),a.copy(g.matrixWorld),a.premultiply(x),o.extractRotation(a),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(g.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(x),d++}else if(g.isHemisphereLight){let v=i.hemi[m];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(x),m++}}},state:i}}function mu(r,e){let t=new rf(r,e),n=[],i=[];return{init:function(){n.length=0,i.length=0},state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:function(s){t.setup(n,s)},setupLightsView:function(s){t.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function sf(r,e){let t=new WeakMap;return{get:function(n,i=0){let s=t.get(n),a;return s===void 0?(a=new mu(r,e),t.set(n,[a])):i>=s.length?(a=new mu(r,e),s.push(a)):a=s[i],a},dispose:function(){t=new WeakMap}}}var Vl=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wl=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function af(r,e,t){let n=new Bi,i=new ye,s=new ye,a=new _t,o=new Vl({depthPacking:3201}),l=new Wl,c={},h=t.maxTextureSize,d={[Oi]:Yt,[Yt]:Oi,2:2},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xt(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let _=this.type;function g(P,U){let H=e.update(x);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new pi(i.x,i.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,r.setRenderTarget(P.mapPass),r.clear(),r.renderBufferDirect(U,null,H,u,x,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,r.setRenderTarget(P.map),r.clear(),r.renderBufferDirect(U,null,H,p,x,null)}function v(P,U,H,G){let X=null,le=H.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(le!==void 0)X=le;else if(X=H.isPointLight===!0?l:o,r.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let O=X.uuid,Z=U.uuid,Q=c[O];Q===void 0&&(Q={},c[O]=Q);let _e=Q[Z];_e===void 0&&(_e=X.clone(),Q[Z]=_e,U.addEventListener("dispose",D)),X=_e}return X.visible=U.visible,X.wireframe=U.wireframe,X.side=G===ci?U.shadowSide!==null?U.shadowSide:U.side:U.shadowSide!==null?U.shadowSide:d[U.side],X.alphaMap=U.alphaMap,X.alphaTest=U.alphaTest,X.map=U.map,X.clipShadows=U.clipShadows,X.clippingPlanes=U.clippingPlanes,X.clipIntersection=U.clipIntersection,X.displacementMap=U.displacementMap,X.displacementScale=U.displacementScale,X.displacementBias=U.displacementBias,X.wireframeLinewidth=U.wireframeLinewidth,X.linewidth=U.linewidth,H.isPointLight===!0&&X.isMeshDistanceMaterial===!0&&(r.properties.get(X).light=H),X}function R(P,U,H,G,X){if(P.visible===!1)return;if(P.layers.test(U.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&X===ci)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,P.matrixWorld);let O=e.update(P),Z=P.material;if(Array.isArray(Z)){let Q=O.groups;for(let _e=0,Se=Q.length;_e<Se;_e++){let ie=Q[_e],oe=Z[ie.materialIndex];if(oe&&oe.visible){let ce=v(P,oe,G,X);P.onBeforeShadow(r,P,U,H,O,ce,ie),r.renderBufferDirect(H,null,O,ce,P,ie),P.onAfterShadow(r,P,U,H,O,ce,ie)}}}else if(Z.visible){let Q=v(P,Z,G,X);P.onBeforeShadow(r,P,U,H,O,Q,null),r.renderBufferDirect(H,null,O,Q,P,null),P.onAfterShadow(r,P,U,H,O,Q,null)}}let le=P.children;for(let O=0,Z=le.length;O<Z;O++)R(le[O],U,H,G,X)}function D(P){P.target.removeEventListener("dispose",D);for(let U in c){let H=c[U],G=P.target.uuid;G in H&&(H[G].dispose(),delete H[G])}}this.render=function(P,U,H){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||P.length===0)return;let G=r.getRenderTarget(),X=r.getActiveCubeFace(),le=r.getActiveMipmapLevel(),O=r.state;O.setBlending(0),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Z=_!==ci&&this.type===ci,Q=_===ci&&this.type!==ci;for(let _e=0,Se=P.length;_e<Se;_e++){let ie=P[_e],oe=ie.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;i.copy(oe.mapSize);let ce=oe.getFrameExtents();if(i.multiply(ce),s.copy(oe.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ce.x),i.x=s.x*ce.x,oe.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ce.y),i.y=s.y*ce.y,oe.mapSize.y=s.y)),oe.map===null||Z===!0||Q===!0){let J=this.type!==ci?{minFilter:tn,magFilter:tn}:{};oe.map!==null&&oe.map.dispose(),oe.map=new pi(i.x,i.y,J),oe.map.texture.name=ie.name+".shadowMap",oe.camera.updateProjectionMatrix()}r.setRenderTarget(oe.map),r.clear();let j=oe.getViewportCount();for(let J=0;J<j;J++){let pe=oe.getViewport(J);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),O.viewport(a),oe.updateMatrices(ie,J),n=oe.getFrustum(),R(U,H,oe.camera,ie,this.type)}oe.isPointLightShadow!==!0&&this.type===ci&&g(oe,H),oe.needsUpdate=!1}_=this.type,f.needsUpdate=!1,r.setRenderTarget(G,X,le)}}function of(r,e,t){let n=t.isWebGL2,i=new function(){let S=!1,fe=new _t,K=null,$=new _t(0,0,0,0);return{setMask:function(me){K===me||S||(r.colorMask(me,me,me,me),K=me)},setLocked:function(me){S=me},setClear:function(me,Ce,Le,Ne,Fe){Fe===!0&&(me*=Ne,Ce*=Ne,Le*=Ne),fe.set(me,Ce,Le,Ne),$.equals(fe)===!1&&(r.clearColor(me,Ce,Le,Ne),$.copy(fe))},reset:function(){S=!1,K=null,$.set(-1,0,0,0)}}},s=new function(){let S=!1,fe=null,K=null,$=null;return{setTest:function(me){me?re(r.DEPTH_TEST):z(r.DEPTH_TEST)},setMask:function(me){fe===me||S||(r.depthMask(me),fe=me)},setFunc:function(me){if(K!==me){switch(me){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}K=me}},setLocked:function(me){S=me},setClear:function(me){$!==me&&(r.clearDepth(me),$=me)},reset:function(){S=!1,fe=null,K=null,$=null}}},a=new function(){let S=!1,fe=null,K=null,$=null,me=null,Ce=null,Le=null,Ne=null,Fe=null;return{setTest:function(Ie){S||(Ie?re(r.STENCIL_TEST):z(r.STENCIL_TEST))},setMask:function(Ie){fe===Ie||S||(r.stencilMask(Ie),fe=Ie)},setFunc:function(Ie,De,Ze){K===Ie&&$===De&&me===Ze||(r.stencilFunc(Ie,De,Ze),K=Ie,$=De,me=Ze)},setOp:function(Ie,De,Ze){Ce===Ie&&Le===De&&Ne===Ze||(r.stencilOp(Ie,De,Ze),Ce=Ie,Le=De,Ne=Ze)},setLocked:function(Ie){S=Ie},setClear:function(Ie){Fe!==Ie&&(r.clearStencil(Ie),Fe=Ie)},reset:function(){S=!1,fe=null,K=null,$=null,me=null,Ce=null,Le=null,Ne=null,Fe=null}}},o=new WeakMap,l=new WeakMap,c={},h={},d=new WeakMap,u=[],p=null,m=!1,x=null,f=null,_=null,g=null,v=null,R=null,D=null,P=new Ue(0,0,0),U=0,H=!1,G=null,X=null,le=null,O=null,Z=null,Q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_e=!1,Se=0,ie=r.getParameter(r.VERSION);ie.indexOf("WebGL")!==-1?(Se=parseFloat(/^WebGL (\d)/.exec(ie)[1]),_e=Se>=1):ie.indexOf("OpenGL ES")!==-1&&(Se=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),_e=Se>=2);let oe=null,ce={},j=r.getParameter(r.SCISSOR_BOX),J=r.getParameter(r.VIEWPORT),pe=new _t().fromArray(j),w=new _t().fromArray(J);function E(S,fe,K,$){let me=new Uint8Array(4),Ce=r.createTexture();r.bindTexture(S,Ce),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Le=0;Le<K;Le++)!n||S!==r.TEXTURE_3D&&S!==r.TEXTURE_2D_ARRAY?r.texImage2D(fe+Le,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,me):r.texImage3D(fe,0,r.RGBA,1,1,$,0,r.RGBA,r.UNSIGNED_BYTE,me);return Ce}let V={};function re(S){c[S]!==!0&&(r.enable(S),c[S]=!0)}function z(S){c[S]!==!1&&(r.disable(S),c[S]=!1)}V[r.TEXTURE_2D]=E(r.TEXTURE_2D,r.TEXTURE_2D,1),V[r.TEXTURE_CUBE_MAP]=E(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(V[r.TEXTURE_2D_ARRAY]=E(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),V[r.TEXTURE_3D]=E(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),s.setClear(1),a.setClear(0),re(r.DEPTH_TEST),s.setFunc(3),Y(!1),he(1),re(r.CULL_FACE),k(0);let te={[sr]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(n)te[103]=r.MIN,te[104]=r.MAX;else{let S=e.get("EXT_blend_minmax");S!==null&&(te[103]=S.MIN_EXT,te[104]=S.MAX_EXT)}let B={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[wl]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[El]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function k(S,fe,K,$,me,Ce,Le,Ne,Fe,Ie){if(S!==0){if(m===!1&&(re(r.BLEND),m=!0),S===5)me=me||fe,Ce=Ce||K,Le=Le||$,fe===f&&me===v||(r.blendEquationSeparate(te[fe],te[me]),f=fe,v=me),K===_&&$===g&&Ce===R&&Le===D||(r.blendFuncSeparate(B[K],B[$],B[Ce],B[Le]),_=K,g=$,R=Ce,D=Le),Ne.equals(P)!==!1&&Fe===U||(r.blendColor(Ne.r,Ne.g,Ne.b,Fe),P.copy(Ne),U=Fe),x=S,H=!1;else if(S!==x||Ie!==H){if(f===sr&&v===sr||(r.blendEquation(r.FUNC_ADD),f=sr,v=sr),Ie)switch(S){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}_=null,g=null,R=null,D=null,P.set(0,0,0),U=0,x=S,H=Ie}}else m===!0&&(z(r.BLEND),m=!1)}function Y(S){G!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),G=S)}function he(S){S!==0?(re(r.CULL_FACE),S!==X&&(S===1?r.cullFace(r.BACK):S===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):z(r.CULL_FACE),X=S}function ae(S,fe,K){S?(re(r.POLYGON_OFFSET_FILL),O===fe&&Z===K||(r.polygonOffset(fe,K),O=fe,Z=K)):z(r.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:s,stencil:a},enable:re,disable:z,bindFramebuffer:function(S,fe){return h[S]!==fe&&(r.bindFramebuffer(S,fe),h[S]=fe,n&&(S===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=fe),S===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=fe)),!0)},drawBuffers:function(S,fe){let K=u,$=!1;if(S)if(K=d.get(fe),K===void 0&&(K=[],d.set(fe,K)),S.isWebGLMultipleRenderTargets){let me=S.texture;if(K.length!==me.length||K[0]!==r.COLOR_ATTACHMENT0){for(let Ce=0,Le=me.length;Ce<Le;Ce++)K[Ce]=r.COLOR_ATTACHMENT0+Ce;K.length=me.length,$=!0}}else K[0]!==r.COLOR_ATTACHMENT0&&(K[0]=r.COLOR_ATTACHMENT0,$=!0);else K[0]!==r.BACK&&(K[0]=r.BACK,$=!0);$&&(t.isWebGL2?r.drawBuffers(K):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(K))},useProgram:function(S){return p!==S&&(r.useProgram(S),p=S,!0)},setBlending:k,setMaterial:function(S,fe){S.side===2?z(r.CULL_FACE):re(r.CULL_FACE);let K=S.side===Yt;fe&&(K=!K),Y(K),S.blending===1&&S.transparent===!1?k(0):k(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),s.setFunc(S.depthFunc),s.setTest(S.depthTest),s.setMask(S.depthWrite),i.setMask(S.colorWrite);let $=S.stencilWrite;a.setTest($),$&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),ae(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?re(r.SAMPLE_ALPHA_TO_COVERAGE):z(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Y,setCullFace:he,setLineWidth:function(S){S!==le&&(_e&&r.lineWidth(S),le=S)},setPolygonOffset:ae,setScissorTest:function(S){S?re(r.SCISSOR_TEST):z(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+Q-1),oe!==S&&(r.activeTexture(S),oe=S)},bindTexture:function(S,fe,K){K===void 0&&(K=oe===null?r.TEXTURE0+Q-1:oe);let $=ce[K];$===void 0&&($={type:void 0,texture:void 0},ce[K]=$),$.type===S&&$.texture===fe||(oe!==K&&(r.activeTexture(K),oe=K),r.bindTexture(S,fe||V[S]),$.type=S,$.texture=fe)},unbindTexture:function(){let S=ce[oe];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,fe){let K=l.get(fe);K===void 0&&(K=new WeakMap,l.set(fe,K));let $=K.get(S);$===void 0&&($=r.getUniformBlockIndex(fe,S.name),K.set(S,$))},uniformBlockBinding:function(S,fe){let K=l.get(fe).get(S);o.get(fe)!==K&&(r.uniformBlockBinding(fe,K,S.__bindingPointIndex),o.set(fe,K))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){pe.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),pe.copy(S))},viewport:function(S){w.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),w.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},oe=null,ce={},h={},d=new WeakMap,u=[],p=null,m=!1,x=null,f=null,_=null,g=null,v=null,R=null,D=null,P=new Ue(0,0,0),U=0,H=!1,G=null,X=null,le=null,O=null,Z=null,pe.set(0,0,r.canvas.width,r.canvas.height),w.set(0,0,r.canvas.width,r.canvas.height),i.reset(),s.reset(),a.reset()}}}function lf(r,e,t,n,i,s,a){let o=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,E){return p?new OffscreenCanvas(w,E):Za("canvas")}function x(w,E,V,re){let z=1;if((w.width>re||w.height>re)&&(z=re/Math.max(w.width,w.height)),z<1||E===!0){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){let te=E?Il:Math.floor,B=te(z*w.width),k=te(z*w.height);d===void 0&&(d=m(B,k));let Y=V?m(B,k):d;return Y.width=B,Y.height=k,Y.getContext("2d").drawImage(w,0,0,B,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+B+"x"+k+")."),Y}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w}return w}function f(w){return Ih(w.width)&&Ih(w.height)}function _(w,E){return w.generateMipmaps&&E&&w.minFilter!==tn&&w.minFilter!==nn}function g(w){r.generateMipmap(w)}function v(w,E,V,re,z=!1){if(o===!1)return E;if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let te=E;if(E===r.RED&&(V===r.FLOAT&&(te=r.R32F),V===r.HALF_FLOAT&&(te=r.R16F),V===r.UNSIGNED_BYTE&&(te=r.R8)),E===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(te=r.R8UI),V===r.UNSIGNED_SHORT&&(te=r.R16UI),V===r.UNSIGNED_INT&&(te=r.R32UI),V===r.BYTE&&(te=r.R8I),V===r.SHORT&&(te=r.R16I),V===r.INT&&(te=r.R32I)),E===r.RG&&(V===r.FLOAT&&(te=r.RG32F),V===r.HALF_FLOAT&&(te=r.RG16F),V===r.UNSIGNED_BYTE&&(te=r.RG8)),E===r.RGBA){let B=z?Xa:lt.getTransfer(re);V===r.FLOAT&&(te=r.RGBA32F),V===r.HALF_FLOAT&&(te=r.RGBA16F),V===r.UNSIGNED_BYTE&&(te=B===ft?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(te=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(te=r.RGB5_A1)}return te!==r.R16F&&te!==r.R32F&&te!==r.RG16F&&te!==r.RG32F&&te!==r.RGBA16F&&te!==r.RGBA32F||e.get("EXT_color_buffer_float"),te}function R(w,E,V){return _(w,V)===!0||w.isFramebufferTexture&&w.minFilter!==tn&&w.minFilter!==nn?Math.log2(Math.max(E.width,E.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?E.mipmaps.length:1}function D(w){return w===tn||w===th||w===Vo?r.NEAREST:r.LINEAR}function P(w){let E=w.target;E.removeEventListener("dispose",P),(function(V){let re=n.get(V);if(re.__webglInit===void 0)return;let z=V.source,te=u.get(z);if(te){let B=te[re.__cacheKey];B.usedTimes--,B.usedTimes===0&&H(V),Object.keys(te).length===0&&u.delete(z)}n.remove(V)})(E),E.isVideoTexture&&h.delete(E)}function U(w){let E=w.target;E.removeEventListener("dispose",U),(function(V){let re=V.texture,z=n.get(V),te=n.get(re);if(te.__webglTexture!==void 0&&(r.deleteTexture(te.__webglTexture),a.memory.textures--),V.depthTexture&&V.depthTexture.dispose(),V.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(z.__webglFramebuffer[B]))for(let k=0;k<z.__webglFramebuffer[B].length;k++)r.deleteFramebuffer(z.__webglFramebuffer[B][k]);else r.deleteFramebuffer(z.__webglFramebuffer[B]);z.__webglDepthbuffer&&r.deleteRenderbuffer(z.__webglDepthbuffer[B])}else{if(Array.isArray(z.__webglFramebuffer))for(let B=0;B<z.__webglFramebuffer.length;B++)r.deleteFramebuffer(z.__webglFramebuffer[B]);else r.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&r.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&r.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let B=0;B<z.__webglColorRenderbuffer.length;B++)z.__webglColorRenderbuffer[B]&&r.deleteRenderbuffer(z.__webglColorRenderbuffer[B]);z.__webglDepthRenderbuffer&&r.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(V.isWebGLMultipleRenderTargets)for(let B=0,k=re.length;B<k;B++){let Y=n.get(re[B]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(re[B])}n.remove(re),n.remove(V)})(E)}function H(w){let E=n.get(w);r.deleteTexture(E.__webglTexture);let V=w.source;delete u.get(V)[E.__cacheKey],a.memory.textures--}let G=0;function X(w,E){let V=n.get(w);if(w.isVideoTexture&&(function(re){let z=a.render.frame;h.get(re)!==z&&(h.set(re,z),re.update())})(w),w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){let re=w.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(re.complete!==!1)return void Se(V,w,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+E)}let le={[zs]:r.REPEAT,[Fn]:r.CLAMP_TO_EDGE,[Rl]:r.MIRRORED_REPEAT},O={[tn]:r.NEAREST,[th]:r.NEAREST_MIPMAP_NEAREST,[Vo]:r.NEAREST_MIPMAP_LINEAR,[nn]:r.LINEAR,[gd]:r.LINEAR_MIPMAP_NEAREST,[pr]:r.LINEAR_MIPMAP_LINEAR},Z={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function Q(w,E,V){if(V?(r.texParameteri(w,r.TEXTURE_WRAP_S,le[E.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,le[E.wrapT]),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,le[E.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,O[E.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,O[E.minFilter])):(r.texParameteri(w,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(w,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),E.wrapS===Fn&&E.wrapT===Fn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(w,r.TEXTURE_MAG_FILTER,D(E.magFilter)),r.texParameteri(w,r.TEXTURE_MIN_FILTER,D(E.minFilter)),E.minFilter!==tn&&E.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,Z[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let re=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===tn||E.minFilter!==Vo&&E.minFilter!==pr||E.type===Ui&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===fr&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(r.texParameterf(w,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function _e(w,E){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,E.addEventListener("dispose",P));let re=E.source,z=u.get(re);z===void 0&&(z={},u.set(re,z));let te=(function(B){let k=[];return k.push(B.wrapS),k.push(B.wrapT),k.push(B.wrapR||0),k.push(B.magFilter),k.push(B.minFilter),k.push(B.anisotropy),k.push(B.internalFormat),k.push(B.format),k.push(B.type),k.push(B.generateMipmaps),k.push(B.premultiplyAlpha),k.push(B.flipY),k.push(B.unpackAlignment),k.push(B.colorSpace),k.join()})(E);if(te!==w.__cacheKey){z[te]===void 0&&(z[te]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,V=!0),z[te].usedTimes++;let B=z[w.__cacheKey];B!==void 0&&(z[w.__cacheKey].usedTimes--,B.usedTimes===0&&H(E)),w.__cacheKey=te,w.__webglTexture=z[te].texture}return V}function Se(w,E,V){let re=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=r.TEXTURE_3D);let z=_e(w,E),te=E.source;t.bindTexture(re,w.__webglTexture,r.TEXTURE0+V);let B=n.get(te);if(te.version!==B.__version||z===!0){t.activeTexture(r.TEXTURE0+V);let k=lt.getPrimaries(lt.workingColorSpace),Y=E.colorSpace===qn?null:lt.getPrimaries(E.colorSpace),he=E.colorSpace===qn||k===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let ae=(function(De){return!o&&(De.wrapS!==Fn||De.wrapT!==Fn||De.minFilter!==tn&&De.minFilter!==nn)})(E)&&f(E.image)===!1,S=x(E.image,ae,!1,i.maxTextureSize);S=pe(E,S);let fe=f(S)||o,K=s.convert(E.format,E.colorSpace),$,me=s.convert(E.type),Ce=v(E.internalFormat,K,me,E.colorSpace,E.isVideoTexture);Q(re,E,fe);let Le=E.mipmaps,Ne=o&&E.isVideoTexture!==!0&&Ce!==Bu,Fe=B.__version===void 0||z===!0,Ie=R(E,S,fe);if(E.isDepthTexture)Ce=r.DEPTH_COMPONENT,o?Ce=E.type===Ui?r.DEPTH_COMPONENT32F:E.type===Ii?r.DEPTH_COMPONENT24:E.type===hr?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:E.type===Ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===ur&&Ce===r.DEPTH_COMPONENT&&E.type!==wc&&E.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Ii,me=s.convert(E.type)),E.format===ns&&Ce===r.DEPTH_COMPONENT&&(Ce=r.DEPTH_STENCIL,E.type!==hr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=hr,me=s.convert(E.type))),Fe&&(Ne?t.texStorage2D(r.TEXTURE_2D,1,Ce,S.width,S.height):t.texImage2D(r.TEXTURE_2D,0,Ce,S.width,S.height,0,K,me,null));else if(E.isDataTexture)if(Le.length>0&&fe){Ne&&Fe&&t.texStorage2D(r.TEXTURE_2D,Ie,Ce,Le[0].width,Le[0].height);for(let De=0,Ze=Le.length;De<Ze;De++)$=Le[De],Ne?t.texSubImage2D(r.TEXTURE_2D,De,0,0,$.width,$.height,K,me,$.data):t.texImage2D(r.TEXTURE_2D,De,Ce,$.width,$.height,0,K,me,$.data);E.generateMipmaps=!1}else Ne?(Fe&&t.texStorage2D(r.TEXTURE_2D,Ie,Ce,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,K,me,S.data)):t.texImage2D(r.TEXTURE_2D,0,Ce,S.width,S.height,0,K,me,S.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ne&&Fe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,Ce,Le[0].width,Le[0].height,S.depth);for(let De=0,Ze=Le.length;De<Ze;De++)$=Le[De],E.format!==yn?K!==null?Ne?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,De,0,0,0,$.width,$.height,S.depth,K,$.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,De,Ce,$.width,$.height,S.depth,0,$.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?t.texSubImage3D(r.TEXTURE_2D_ARRAY,De,0,0,0,$.width,$.height,S.depth,K,me,$.data):t.texImage3D(r.TEXTURE_2D_ARRAY,De,Ce,$.width,$.height,S.depth,0,K,me,$.data)}else{Ne&&Fe&&t.texStorage2D(r.TEXTURE_2D,Ie,Ce,Le[0].width,Le[0].height);for(let De=0,Ze=Le.length;De<Ze;De++)$=Le[De],E.format!==yn?K!==null?Ne?t.compressedTexSubImage2D(r.TEXTURE_2D,De,0,0,$.width,$.height,K,$.data):t.compressedTexImage2D(r.TEXTURE_2D,De,Ce,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?t.texSubImage2D(r.TEXTURE_2D,De,0,0,$.width,$.height,K,me,$.data):t.texImage2D(r.TEXTURE_2D,De,Ce,$.width,$.height,0,K,me,$.data)}else if(E.isDataArrayTexture)Ne?(Fe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ie,Ce,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,S.width,S.height,S.depth,K,me,S.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ce,S.width,S.height,S.depth,0,K,me,S.data);else if(E.isData3DTexture)Ne?(Fe&&t.texStorage3D(r.TEXTURE_3D,Ie,Ce,S.width,S.height,S.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,S.width,S.height,S.depth,K,me,S.data)):t.texImage3D(r.TEXTURE_3D,0,Ce,S.width,S.height,S.depth,0,K,me,S.data);else if(E.isFramebufferTexture){if(Fe)if(Ne)t.texStorage2D(r.TEXTURE_2D,Ie,Ce,S.width,S.height);else{let De=S.width,Ze=S.height;for(let bt=0;bt<Ie;bt++)t.texImage2D(r.TEXTURE_2D,bt,Ce,De,Ze,0,K,me,null),De>>=1,Ze>>=1}}else if(Le.length>0&&fe){Ne&&Fe&&t.texStorage2D(r.TEXTURE_2D,Ie,Ce,Le[0].width,Le[0].height);for(let De=0,Ze=Le.length;De<Ze;De++)$=Le[De],Ne?t.texSubImage2D(r.TEXTURE_2D,De,0,0,K,me,$):t.texImage2D(r.TEXTURE_2D,De,Ce,K,me,$);E.generateMipmaps=!1}else Ne?(Fe&&t.texStorage2D(r.TEXTURE_2D,Ie,Ce,S.width,S.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,K,me,S)):t.texImage2D(r.TEXTURE_2D,0,Ce,K,me,S);_(E,fe)&&g(re),B.__version=te.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function ie(w,E,V,re,z,te){let B=s.convert(V.format,V.colorSpace),k=s.convert(V.type),Y=v(V.internalFormat,B,k,V.colorSpace);if(!n.get(E).__hasExternalTextures){let he=Math.max(1,E.width>>te),ae=Math.max(1,E.height>>te);z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?t.texImage3D(z,te,Y,he,ae,E.depth,0,B,k,null):t.texImage2D(z,te,Y,he,ae,0,B,k,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),J(E)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,z,n.get(V).__webglTexture,0,j(E)):(z===r.TEXTURE_2D||z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,z,n.get(V).__webglTexture,te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function oe(w,E,V){if(r.bindRenderbuffer(r.RENDERBUFFER,w),E.depthBuffer&&!E.stencilBuffer){let re=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(V||J(E)){let z=E.depthTexture;z&&z.isDepthTexture&&(z.type===Ui?re=r.DEPTH_COMPONENT32F:z.type===Ii&&(re=r.DEPTH_COMPONENT24));let te=j(E);J(E)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,te,re,E.width,E.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,te,re,E.width,E.height)}else r.renderbufferStorage(r.RENDERBUFFER,re,E.width,E.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,w)}else if(E.depthBuffer&&E.stencilBuffer){let re=j(E);V&&J(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,r.DEPTH24_STENCIL8,E.width,E.height):J(E)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,r.DEPTH24_STENCIL8,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,w)}else{let re=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let z=0;z<re.length;z++){let te=re[z],B=s.convert(te.format,te.colorSpace),k=s.convert(te.type),Y=v(te.internalFormat,B,k,te.colorSpace),he=j(E);V&&J(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,he,Y,E.width,E.height):J(E)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,he,Y,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Y,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ce(w){let E=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");(function(re,z){if(z&&z.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,re),!z.depthTexture||!z.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(z.depthTexture).__webglTexture&&z.depthTexture.image.width===z.width&&z.depthTexture.image.height===z.height||(z.depthTexture.image.width=z.width,z.depthTexture.image.height=z.height,z.depthTexture.needsUpdate=!0),X(z.depthTexture,0);let te=n.get(z.depthTexture).__webglTexture,B=j(z);if(z.depthTexture.format===ur)J(z)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,te,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,te,0);else{if(z.depthTexture.format!==ns)throw new Error("Unknown depthTexture format");J(z)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,te,0,B):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,te,0)}})(E.__webglFramebuffer,w)}else if(V){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]=r.createRenderbuffer(),oe(E.__webglDepthbuffer[re],w,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=r.createRenderbuffer(),oe(E.__webglDepthbuffer,w,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function j(w){return Math.min(i.maxSamples,w.samples)}function J(w){let E=n.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pe(w,E){let V=w.colorSpace,re=w.format,z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Pl||V!==di&&V!==qn&&(lt.getTransfer(V)===ft?o===!1?e.has("EXT_sRGB")===!0&&re===yn?(w.format=Pl,w.minFilter=nn,w.generateMipmaps=!1):E=Ja.sRGBToLinear(E):re===yn&&z===cr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}this.allocateTextureUnit=function(){let w=G;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),G+=1,w},this.resetTextureUnits=function(){G=0},this.setTexture2D=X,this.setTexture2DArray=function(w,E){let V=n.get(w);w.version>0&&V.__version!==w.version?Se(V,w,E):t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+E)},this.setTexture3D=function(w,E){let V=n.get(w);w.version>0&&V.__version!==w.version?Se(V,w,E):t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+E)},this.setTextureCube=function(w,E){let V=n.get(w);w.version>0&&V.__version!==w.version?(function(re,z,te){if(z.image.length!==6)return;let B=_e(re,z),k=z.source;t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture,r.TEXTURE0+te);let Y=n.get(k);if(k.version!==Y.__version||B===!0){t.activeTexture(r.TEXTURE0+te);let he=lt.getPrimaries(lt.workingColorSpace),ae=z.colorSpace===qn?null:lt.getPrimaries(z.colorSpace),S=z.colorSpace===qn||he===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,z.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,z.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,S);let fe=z.isCompressedTexture||z.image[0].isCompressedTexture,K=z.image[0]&&z.image[0].isDataTexture,$=[];for(let Oe=0;Oe<6;Oe++)$[Oe]=fe||K?K?z.image[Oe].image:z.image[Oe]:x(z.image[Oe],!1,!0,i.maxCubemapSize),$[Oe]=pe(z,$[Oe]);let me=$[0],Ce=f(me)||o,Le=s.convert(z.format,z.colorSpace),Ne=s.convert(z.type),Fe=v(z.internalFormat,Le,Ne,z.colorSpace),Ie=o&&z.isVideoTexture!==!0,De=Y.__version===void 0||B===!0,Ze,bt=R(z,me,Ce);if(Q(r.TEXTURE_CUBE_MAP,z,Ce),fe){Ie&&De&&t.texStorage2D(r.TEXTURE_CUBE_MAP,bt,Fe,me.width,me.height);for(let Oe=0;Oe<6;Oe++){Ze=$[Oe].mipmaps;for(let Ee=0;Ee<Ze.length;Ee++){let $e=Ze[Ee];z.format!==yn?Le!==null?Ie?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ee,0,0,$e.width,$e.height,Le,$e.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ee,Fe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ee,0,0,$e.width,$e.height,Le,Ne,$e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ee,Fe,$e.width,$e.height,0,Le,Ne,$e.data)}}}else{Ze=z.mipmaps,Ie&&De&&(Ze.length>0&&bt++,t.texStorage2D(r.TEXTURE_CUBE_MAP,bt,Fe,$[0].width,$[0].height));for(let Oe=0;Oe<6;Oe++)if(K){Ie?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,$[Oe].width,$[Oe].height,Le,Ne,$[Oe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Fe,$[Oe].width,$[Oe].height,0,Le,Ne,$[Oe].data);for(let Ee=0;Ee<Ze.length;Ee++){let $e=Ze[Ee].image[Oe].image;Ie?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ee+1,0,0,$e.width,$e.height,Le,Ne,$e.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ee+1,Fe,$e.width,$e.height,0,Le,Ne,$e.data)}}else{Ie?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Le,Ne,$[Oe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Fe,Le,Ne,$[Oe]);for(let Ee=0;Ee<Ze.length;Ee++){let $e=Ze[Ee];Ie?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ee+1,0,0,Le,Ne,$e.image[Oe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ee+1,Fe,Le,Ne,$e.image[Oe])}}}_(z,Ce)&&g(r.TEXTURE_CUBE_MAP),Y.__version=k.version,z.onUpdate&&z.onUpdate(z)}re.__version=z.version})(V,w,E):t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+E)},this.rebindTextures=function(w,E,V){let re=n.get(w);E!==void 0&&ie(re.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&ce(w)},this.setupRenderTarget=function(w){let E=w.texture,V=n.get(w),re=n.get(E);w.addEventListener("dispose",U),w.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=E.version,a.memory.textures++);let z=w.isWebGLCubeRenderTarget===!0,te=w.isWebGLMultipleRenderTargets===!0,B=f(w)||o;if(z){V.__webglFramebuffer=[];for(let k=0;k<6;k++)if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[k]=[];for(let Y=0;Y<E.mipmaps.length;Y++)V.__webglFramebuffer[k][Y]=r.createFramebuffer()}else V.__webglFramebuffer[k]=r.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let k=0;k<E.mipmaps.length;k++)V.__webglFramebuffer[k]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(te)if(i.drawBuffers){let k=w.texture;for(let Y=0,he=k.length;Y<he;Y++){let ae=n.get(k[Y]);ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&J(w)===!1){let k=te?E:[E];V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Y=0;Y<k.length;Y++){let he=k[Y];V.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[Y]);let ae=s.convert(he.format,he.colorSpace),S=s.convert(he.type),fe=v(he.internalFormat,ae,S,he.colorSpace,w.isXRRenderTarget===!0),K=j(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,fe,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,V.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),oe(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(z){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),Q(r.TEXTURE_CUBE_MAP,E,B);for(let k=0;k<6;k++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)ie(V.__webglFramebuffer[k][Y],w,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,Y);else ie(V.__webglFramebuffer[k],w,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);_(E,B)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){let k=w.texture;for(let Y=0,he=k.length;Y<he;Y++){let ae=k[Y],S=n.get(ae);t.bindTexture(r.TEXTURE_2D,S.__webglTexture),Q(r.TEXTURE_2D,ae,B),ie(V.__webglFramebuffer,w,ae,r.COLOR_ATTACHMENT0+Y,r.TEXTURE_2D,0),_(ae,B)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let k=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?k=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(k,re.__webglTexture),Q(k,E,B),o&&E.mipmaps&&E.mipmaps.length>0)for(let Y=0;Y<E.mipmaps.length;Y++)ie(V.__webglFramebuffer[Y],w,E,r.COLOR_ATTACHMENT0,k,Y);else ie(V.__webglFramebuffer,w,E,r.COLOR_ATTACHMENT0,k,0);_(E,B)&&g(k),t.unbindTexture()}w.depthBuffer&&ce(w)},this.updateRenderTargetMipmap=function(w){let E=f(w)||o,V=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let re=0,z=V.length;re<z;re++){let te=V[re];if(_(te,E)){let B=w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,k=n.get(te).__webglTexture;t.bindTexture(B,k),g(B),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(o&&w.samples>0&&J(w)===!1){let E=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],V=w.width,re=w.height,z=r.COLOR_BUFFER_BIT,te=[],B=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,k=n.get(w),Y=w.isWebGLMultipleRenderTargets===!0;if(Y)for(let he=0;he<E.length;he++)t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let he=0;he<E.length;he++){te.push(r.COLOR_ATTACHMENT0+he),w.depthBuffer&&te.push(B);let ae=k.__ignoreDepthValues!==void 0&&k.__ignoreDepthValues;if(ae===!1&&(w.depthBuffer&&(z|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&(z|=r.STENCIL_BUFFER_BIT)),Y&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,k.__webglColorRenderbuffer[he]),ae===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[B]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[B])),Y){let S=n.get(E[he]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,S,0)}r.blitFramebuffer(0,0,V,re,0,0,V,re,z,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,te)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let he=0;he<E.length;he++){t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,k.__webglColorRenderbuffer[he]);let ae=n.get(E[he]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.TEXTURE_2D,ae,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=J}function cf(r,e,t){let n=t.isWebGL2;return{convert:function(i,s=""){let a,o=lt.getTransfer(s);if(i===cr)return r.UNSIGNED_BYTE;if(i===Iu)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Uu)return r.UNSIGNED_SHORT_5_5_5_1;if(i===1010)return r.BYTE;if(i===1011)return r.SHORT;if(i===wc)return r.UNSIGNED_SHORT;if(i===Lu)return r.INT;if(i===Ii)return r.UNSIGNED_INT;if(i===Ui)return r.FLOAT;if(i===fr)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(i===1021)return r.ALPHA;if(i===yn)return r.RGBA;if(i===1024)return r.LUMINANCE;if(i===1025)return r.LUMINANCE_ALPHA;if(i===ur)return r.DEPTH_COMPONENT;if(i===ns)return r.DEPTH_STENCIL;if(i===Pl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(i===1028)return r.RED;if(i===Du)return r.RED_INTEGER;if(i===1030)return r.RG;if(i===Ou)return r.RG_INTEGER;if(i===zu)return r.RGBA_INTEGER;if(i===Wo||i===Xo||i===jo||i===qo)if(o===ft){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(i===Wo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(i===Wo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(i===nh||i===ih||i===rh||i===sh){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(i===nh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ih)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(i===Bu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(i===ah||i===oh){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(i===ah)return o===ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===oh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(i===lh||i===ch||i===hh||i===uh||i===dh||i===ph||i===fh||i===mh||i===gh||i===vh||i===_h||i===xh||i===yh||i===Mh){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(i===lh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ch)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ph)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_h)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(i===Yo||i===bh||i===Sh){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(i===Yo)return o===ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(i===36283||i===Th||i===wh||i===Eh){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(i===Yo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Th)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return i===hr?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[i]!==void 0?r[i]:null}}}var Xl=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Pn=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hf={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,n),_=this._getHandJoint(c,x);f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=f.radius),_.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jl=class extends zi{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null,x=t.getContextAttributes(),f=null,_=null,g=[],v=[],R=new ye,D=null,P=new rn;P.layers.enable(1),P.viewport=new _t;let U=new rn;U.layers.enable(2),U.viewport=new _t;let H=[P,U],G=new Xl;G.layers.enable(1),G.layers.enable(2);let X=null,le=null;function O(j){let J=v.indexOf(j.inputSource);if(J===-1)return;let pe=g[J];pe!==void 0&&(pe.update(j.inputSource,j.frame,c||a),pe.dispatchEvent({type:j.type,data:j.inputSource}))}function Z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",Q);for(let j=0;j<g.length;j++){let J=v[j];J!==null&&(v[j]=null,g[j].disconnect(J))}X=null,le=null,e.setRenderTarget(f),p=null,u=null,d=null,i=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}function Q(j){for(let J=0;J<j.removed.length;J++){let pe=j.removed[J],w=v.indexOf(pe);w>=0&&(v[w]=null,g[w].disconnect(pe))}for(let J=0;J<j.added.length;J++){let pe=j.added[J],w=v.indexOf(pe);if(w===-1){for(let V=0;V<g.length;V++){if(V>=v.length){v.push(pe),w=V;break}if(v[V]===null){v[V]=pe,w=V;break}}if(w===-1)break}let E=g[w];E&&E.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=g[j];return J===void 0&&(J=new Us,g[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=g[j];return J===void 0&&(J=new Us,g[j]=J),J.getGripSpace()},this.getHand=function(j){let J=g[j];return J===void 0&&(J=new Us,g[j]=J),J.getHandSpace()},this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let J={antialias:i.renderState.layers!==void 0||x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new pi(p.framebufferWidth,p.framebufferHeight,{format:yn,type:cr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let J=null,pe=null,w=null;x.depth&&(w=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=x.stencil?ns:ur,pe=x.stencil?hr:Ii);let E={colorFormat:t.RGBA8,depthFormat:w,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(E),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new pi(u.textureWidth,u.textureHeight,{format:yn,type:cr,depthTexture:new ro(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0}),e.properties.get(_).__ignoreDepthValues=u.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};let _e=new I,Se=new I;function ie(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;G.near=U.near=P.near=j.near,G.far=U.far=P.far=j.far,X===G.near&&le===G.far||(i.updateRenderState({depthNear:G.near,depthFar:G.far}),X=G.near,le=G.far);let J=j.parent,pe=G.cameras;ie(G,J);for(let w=0;w<pe.length;w++)ie(pe[w],J);pe.length===2?(function(w,E,V){_e.setFromMatrixPosition(E.matrixWorld),Se.setFromMatrixPosition(V.matrixWorld);let re=_e.distanceTo(Se),z=E.projectionMatrix.elements,te=V.projectionMatrix.elements,B=z[14]/(z[10]-1),k=z[14]/(z[10]+1),Y=(z[9]+1)/z[5],he=(z[9]-1)/z[5],ae=(z[8]-1)/z[0],S=(te[8]+1)/te[0],fe=B*ae,K=B*S,$=re/(-ae+S),me=$*-ae;E.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(me),w.translateZ($),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert();let Ce=B+$,Le=k+$,Ne=fe-me,Fe=K+(re-me),Ie=Y*k/Le*Ce,De=he*k/Le*Ce;w.projectionMatrix.makePerspective(Ne,Fe,Ie,De,Ce,Le),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()})(G,P,U):G.projectionMatrix.copy(P.projectionMatrix),(function(w,E,V){V===null?w.matrix.copy(E.matrixWorld):(w.matrix.copy(V.matrixWorld),w.matrix.invert(),w.matrix.multiply(E.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(E.projectionMatrix),w.projectionMatrixInverse.copy(E.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Ll*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(j,G,J)},this.getCamera=function(){return G},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)};let oe=null,ce=new Wu;ce.setAnimationLoop((function(j,J){if(h=J.getViewerPose(c||a),m=J,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let w=!1;pe.length!==G.cameras.length&&(G.cameras.length=0,w=!0);for(let E=0;E<pe.length;E++){let V=pe[E],re=null;if(p!==null)re=p.getViewport(V);else{let te=d.getViewSubImage(u,V);re=te.viewport,E===0&&(e.setRenderTargetTextures(_,te.colorTexture,u.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(_))}let z=H[E];z===void 0&&(z=new rn,z.layers.enable(E),z.viewport=new _t,H[E]=z),z.matrix.fromArray(V.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(V.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(re.x,re.y,re.width,re.height),E===0&&(G.matrix.copy(z.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),w===!0&&G.cameras.push(z)}}for(let pe=0;pe<g.length;pe++){let w=v[pe],E=g[pe];w!==null&&E!==void 0&&E.update(w,J,c||a)}oe&&oe(j,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null})),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}};function uf(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Yt&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Yt&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(i.envMap.value=a,i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap){i.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;i.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,i.lightMapTransform)}s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Vu(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Yt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function df(r,e,t,n){let i={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(d,u,p,m){let x=d.value,f=u+"_"+p;if(m[f]===void 0)return m[f]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let _=m[f];if(typeof x=="number"||typeof x=="boolean"){if(_!==x)return m[f]=x,!0}else if(_.equals(x)===!1)return _.copy(x),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[u.id]),delete i[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=i[d.id];p===void 0&&((function(f){let _=f.uniforms,g=0,v=16;for(let D=0,P=_.length;D<P;D++){let U=Array.isArray(_[D])?_[D]:[_[D]];for(let H=0,G=U.length;H<G;H++){let X=U[H],le=Array.isArray(X.value)?X.value:[X.value];for(let O=0,Z=le.length;O<Z;O++){let Q=c(le[O]),_e=g%v;_e!==0&&v-_e<Q.boundary&&(g+=v-_e),X.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=g,g+=Q.storage}}}let R=g%v;R>0&&(g+=v-R),f.__size=g,f.__cache={}})(d),p=(function(f){let _=(function(){for(let D=0;D<o;D++)if(a.indexOf(D)===-1)return a.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=_;let g=r.createBuffer(),v=f.__size,R=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,g),r.bufferData(r.UNIFORM_BUFFER,v,R),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,g),g})(d),i[d.id]=p,d.addEventListener("dispose",h));let m=u.program;n.updateUBOMapping(d,m);let x=e.render.frame;s[d.id]!==x&&((function(f){let _=i[f.id],g=f.uniforms,v=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let R=0,D=g.length;R<D;R++){let P=Array.isArray(g[R])?g[R]:[g[R]];for(let U=0,H=P.length;U<H;U++){let G=P[U];if(l(G,R,U,v)===!0){let X=G.__offset,le=Array.isArray(G.value)?G.value:[G.value],O=0;for(let Z=0;Z<le.length;Z++){let Q=le[Z],_e=c(Q);typeof Q=="number"||typeof Q=="boolean"?(G.__data[0]=Q,r.bufferSubData(r.UNIFORM_BUFFER,X+O,G.__data)):Q.isMatrix3?(G.__data[0]=Q.elements[0],G.__data[1]=Q.elements[1],G.__data[2]=Q.elements[2],G.__data[3]=0,G.__data[4]=Q.elements[3],G.__data[5]=Q.elements[4],G.__data[6]=Q.elements[5],G.__data[7]=0,G.__data[8]=Q.elements[6],G.__data[9]=Q.elements[7],G.__data[10]=Q.elements[8],G.__data[11]=0):(Q.toArray(G.__data,O),O+=_e.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,X,G.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=x)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var Gs=class{constructor(e={}){let{canvas:t=_d(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e,u;this.isWebGLRenderer=!0,u=n!==null?n.getContextAttributes().alpha:a;let p=new Uint32Array(4),m=new Int32Array(4),x=null,f=null,_=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this._useLegacyLights=!1,this.toneMapping=Ni,this.toneMappingExposure=1;let v=this,R=!1,D=0,P=0,U=null,H=-1,G=null,X=new _t,le=new _t,O=null,Z=new Ue(0),Q=0,_e=t.width,Se=t.height,ie=1,oe=null,ce=null,j=new _t(0,0,_e,Se),J=new _t(0,0,_e,Se),pe=!1,w=new Bi,E=!1,V=!1,re=null,z=new Ke,te=new ye,B=new I,k={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Y(){return U===null?ie:1}let he,ae,S,fe,K,$,me,Ce,Le,Ne,Fe,Ie,De,Ze,bt,Oe,Ee,$e,Mr,gi,At,Ct,Vt,$n,ne=n;function Qn(L,ee){for(let se=0;se<L.length;se++){let ve=L[se],ue=t.getContext(ve,ee);if(ue!==null)return ue}return null}try{let L={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",_i,!1),t.addEventListener("webglcontextrestored",Hi,!1),t.addEventListener("webglcontextcreationerror",ei,!1),ne===null){let ee=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&ee.shift(),ne=Qn(ee,L),ne===null)throw Qn(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ne instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ne.getShaderPrecisionFormat===void 0&&(ne.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}function vi(){he=new jd(ne),ae=new Hd(ne,he,e),he.init(ae),Ct=new cf(ne,he,ae),S=new of(ne,he,ae),fe=new Zd(ne),K=new Kp,$=new lf(ne,he,S,K,ae,Ct,fe),me=new Wd(v),Ce=new Xd(v),Le=new Bd(ne,ae),Vt=new Gd(ne,he,Le,ae),Ne=new qd(ne,Le,fe,Vt),Fe=new Qd(ne,Ne,Le,fe),Mr=new $d(ne,ae,$),Oe=new Vd(K),Ie=new Jp(v,me,Ce,he,ae,Vt,Oe),De=new uf(v,K),Ze=new Qp,bt=new sf(he,ae),$e=new Fd(v,me,Ce,S,Fe,u,l),Ee=new af(v,Fe,ae),$n=new df(ne,fe,ae,S),gi=new kd(ne,he,fe,ae),At=new Yd(ne,he,fe,ae),fe.programs=Ie.programs,v.capabilities=ae,v.extensions=he,v.properties=K,v.renderLists=Ze,v.shadowMap=Ee,v.state=S,v.info=fe}vi();let St=new jl(v,ne);function _i(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Hi(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let L=fe.autoReset,ee=Ee.enabled,se=Ee.autoUpdate,ve=Ee.needsUpdate,ue=Ee.type;vi(),fe.autoReset=L,Ee.enabled=ee,Ee.autoUpdate=se,Ee.needsUpdate=ve,Ee.type=ue}function ei(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function br(L){let ee=L.target;ee.removeEventListener("dispose",br),(function(se){(function(ve){let ue=K.get(ve).programs;ue!==void 0&&(ue.forEach((function(Ae){Ie.releaseProgram(Ae)})),ve.isShaderMaterial&&Ie.releaseShaderCache(ve))})(se),K.remove(se)})(ee)}function Co(L,ee,se){L.transparent===!0&&L.side===2&&L.forceSinglePass===!1?(L.side=Yt,L.needsUpdate=!0,$t(L,ee,se),L.side=Oi,L.needsUpdate=!0,$t(L,ee,se),L.side=2):$t(L,ee,se)}this.xr=St,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){let L=he.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=he.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(L){L!==void 0&&(ie=L,this.setSize(_e,Se,!1))},this.getSize=function(L){return L.set(_e,Se)},this.setSize=function(L,ee,se=!0){St.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(_e=L,Se=ee,t.width=Math.floor(L*ie),t.height=Math.floor(ee*ie),se===!0&&(t.style.width=L+"px",t.style.height=ee+"px"),this.setViewport(0,0,L,ee))},this.getDrawingBufferSize=function(L){return L.set(_e*ie,Se*ie).floor()},this.setDrawingBufferSize=function(L,ee,se){_e=L,Se=ee,ie=se,t.width=Math.floor(L*se),t.height=Math.floor(ee*se),this.setViewport(0,0,L,ee)},this.getCurrentViewport=function(L){return L.copy(X)},this.getViewport=function(L){return L.copy(j)},this.setViewport=function(L,ee,se,ve){L.isVector4?j.set(L.x,L.y,L.z,L.w):j.set(L,ee,se,ve),S.viewport(X.copy(j).multiplyScalar(ie).floor())},this.getScissor=function(L){return L.copy(J)},this.setScissor=function(L,ee,se,ve){L.isVector4?J.set(L.x,L.y,L.z,L.w):J.set(L,ee,se,ve),S.scissor(le.copy(J).multiplyScalar(ie).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(L){S.setScissorTest(pe=L)},this.setOpaqueSort=function(L){oe=L},this.setTransparentSort=function(L){ce=L},this.getClearColor=function(L){return L.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(L=!0,ee=!0,se=!0){let ve=0;if(L){let ue=!1;if(U!==null){let Ae=U.texture.format;ue=Ae===zu||Ae===Ou||Ae===Du}if(ue){let Ae=U.texture.type,Be=Ae===cr||Ae===Ii||Ae===wc||Ae===hr||Ae===Iu||Ae===Uu,ke=$e.getClearColor(),je=$e.getClearAlpha(),Je=ke.r,qe=ke.g,it=ke.b;Be?(p[0]=Je,p[1]=qe,p[2]=it,p[3]=je,ne.clearBufferuiv(ne.COLOR,0,p)):(m[0]=Je,m[1]=qe,m[2]=it,m[3]=je,ne.clearBufferiv(ne.COLOR,0,m))}else ve|=ne.COLOR_BUFFER_BIT}ee&&(ve|=ne.DEPTH_BUFFER_BIT),se&&(ve|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_i,!1),t.removeEventListener("webglcontextrestored",Hi,!1),t.removeEventListener("webglcontextcreationerror",ei,!1),Ze.dispose(),bt.dispose(),K.dispose(),me.dispose(),Ce.dispose(),Fe.dispose(),Vt.dispose(),$n.dispose(),Ie.dispose(),St.dispose(),St.removeEventListener("sessionstart",fs),St.removeEventListener("sessionend",Sr),re&&(re.dispose(),re=null),En.stop()},this.renderBufferDirect=function(L,ee,se,ve,ue,Ae){ee===null&&(ee=k);let Be=ue.isMesh&&ue.matrixWorld.determinant()<0,ke=(function(Tt,Nt,Rt,tt,We){Nt.isScene!==!0&&(Nt=k),$.resetTextureUnits();let ti=Nt.fog,Vi=tt.isMeshStandardMaterial?Nt.environment:null,Ro=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:di,Tr=(tt.isMeshStandardMaterial?Ce:me).get(tt.envMap||Vi),ni=tt.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,mn=!!Rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Wi=!!Rt.morphAttributes.position,Xi=!!Rt.morphAttributes.normal,ji=!!Rt.morphAttributes.color,qi=Ni;tt.toneMapped&&(U!==null&&U.isXRRenderTarget!==!0||(qi=v.toneMapping));let Yi=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,wr=Yi!==void 0?Yi.length:0,Qe=K.get(tt),Po=f.state.lights;if(E===!0&&(V===!0||Tt!==G)){let ht=Tt===G&&tt.id===H;Oe.setState(tt,Tt,ht)}let Wt=!1;tt.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Po.state.version||Qe.outputColorSpace!==Ro||We.isBatchedMesh&&Qe.batching===!1?Wt=!0:We.isBatchedMesh||Qe.batching!==!0?We.isInstancedMesh&&Qe.instancing===!1?Wt=!0:We.isInstancedMesh||Qe.instancing!==!0?We.isSkinnedMesh&&Qe.skinning===!1?Wt=!0:We.isSkinnedMesh||Qe.skinning!==!0?We.isInstancedMesh&&Qe.instancingColor===!0&&We.instanceColor===null||We.isInstancedMesh&&Qe.instancingColor===!1&&We.instanceColor!==null||Qe.envMap!==Tr||tt.fog===!0&&Qe.fog!==ti?Wt=!0:Qe.numClippingPlanes===void 0||Qe.numClippingPlanes===Oe.numPlanes&&Qe.numIntersection===Oe.numIntersection?(Qe.vertexAlphas!==ni||Qe.vertexTangents!==mn||Qe.morphTargets!==Wi||Qe.morphNormals!==Xi||Qe.morphColors!==ji||Qe.toneMapping!==qi||ae.isWebGL2===!0&&Qe.morphTargetsCount!==wr)&&(Wt=!0):Wt=!0:Wt=!0:Wt=!0:Wt=!0:(Wt=!0,Qe.__version=tt.version);let Xt=Qe.currentProgram;Wt===!0&&(Xt=$t(tt,Nt,We));let Er=!1,An=!1,ii=!1,Dt=Xt.getUniforms(),Hn=Qe.uniforms;if(S.useProgram(Xt.program)&&(Er=!0,An=!0,ii=!0),tt.id!==H&&(H=tt.id,An=!0),Er||G!==Tt){Dt.setValue(ne,"projectionMatrix",Tt.projectionMatrix),Dt.setValue(ne,"viewMatrix",Tt.matrixWorldInverse);let ht=Dt.map.cameraPosition;ht!==void 0&&ht.setValue(ne,B.setFromMatrixPosition(Tt.matrixWorld)),ae.logarithmicDepthBuffer&&Dt.setValue(ne,"logDepthBufFC",2/(Math.log(Tt.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Dt.setValue(ne,"isOrthographic",Tt.isOrthographicCamera===!0),G!==Tt&&(G=Tt,An=!0,ii=!0)}if(We.isSkinnedMesh){Dt.setOptional(ne,We,"bindMatrix"),Dt.setOptional(ne,We,"bindMatrixInverse");let ht=We.skeleton;ht&&(ae.floatVertexTextures?(ht.boneTexture===null&&ht.computeBoneTexture(),Dt.setValue(ne,"boneTexture",ht.boneTexture,$)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}We.isBatchedMesh&&(Dt.setOptional(ne,We,"batchingTexture"),Dt.setValue(ne,"batchingTexture",We._matricesTexture,$));let vs=Rt.morphAttributes;(vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0&&ae.isWebGL2===!0)&&Mr.update(We,Rt,Xt),(An||Qe.receiveShadow!==We.receiveShadow)&&(Qe.receiveShadow=We.receiveShadow,Dt.setValue(ne,"receiveShadow",We.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Hn.envMap.value=Tr,Hn.flipEnvMap.value=Tr.isCubeTexture&&Tr.isRenderTargetTexture===!1?-1:1),An&&(Dt.setValue(ne,"toneMappingExposure",v.toneMappingExposure),Qe.needsLights&&(on=ii,(Ot=Hn).ambientLightColor.needsUpdate=on,Ot.lightProbe.needsUpdate=on,Ot.directionalLights.needsUpdate=on,Ot.directionalLightShadows.needsUpdate=on,Ot.pointLights.needsUpdate=on,Ot.pointLightShadows.needsUpdate=on,Ot.spotLights.needsUpdate=on,Ot.spotLightShadows.needsUpdate=on,Ot.rectAreaLights.needsUpdate=on,Ot.hemisphereLights.needsUpdate=on),ti&&tt.fog===!0&&De.refreshFogUniforms(Hn,ti),De.refreshMaterialUniforms(Hn,tt,ie,Se,re),Qr.upload(ne,ms(Qe),Hn,$));var Ot,on;if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Qr.upload(ne,ms(Qe),Hn,$),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Dt.setValue(ne,"center",We.center),Dt.setValue(ne,"modelViewMatrix",We.modelViewMatrix),Dt.setValue(ne,"normalMatrix",We.normalMatrix),Dt.setValue(ne,"modelMatrix",We.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let ht=tt.uniformsGroups;for(let _s=0,Lo=ht.length;_s<Lo;_s++)if(ae.isWebGL2){let Ks=ht[_s];$n.update(Ks,Xt),$n.bind(Ks,Xt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Xt})(L,ee,se,ve,ue);S.setMaterial(ve,Be);let je=se.index,Je=1;if(ve.wireframe===!0){if(je=Ne.getWireframeAttribute(se),je===void 0)return;Je=2}let qe=se.drawRange,it=se.attributes.position,st=qe.start*Je,Qt=(qe.start+qe.count)*Je;Ae!==null&&(st=Math.max(st,Ae.start*Je),Qt=Math.min(Qt,(Ae.start+Ae.count)*Je)),je!==null?(st=Math.max(st,0),Qt=Math.min(Qt,je.count)):it!=null&&(st=Math.max(st,0),Qt=Math.min(Qt,it.count));let fn=Qt-st;if(fn<0||fn===1/0)return;let an;Vt.setup(ue,ve,ke,se,je);let ot=gi;if(je!==null&&(an=Le.get(je),ot=At,ot.setIndex(an)),ue.isMesh)ve.wireframe===!0?(S.setLineWidth(ve.wireframeLinewidth*Y()),ot.setMode(ne.LINES)):ot.setMode(ne.TRIANGLES);else if(ue.isLine){let Tt=ve.linewidth;Tt===void 0&&(Tt=1),S.setLineWidth(Tt*Y()),ue.isLineSegments?ot.setMode(ne.LINES):ue.isLineLoop?ot.setMode(ne.LINE_LOOP):ot.setMode(ne.LINE_STRIP)}else ue.isPoints?ot.setMode(ne.POINTS):ue.isSprite&&ot.setMode(ne.TRIANGLES);if(ue.isBatchedMesh)ot.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else if(ue.isInstancedMesh)ot.renderInstances(st,fn,ue.count);else if(se.isInstancedBufferGeometry){let Tt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Nt=Math.min(se.instanceCount,Tt);ot.renderInstances(st,fn,Nt)}else ot.render(st,fn)},this.compile=function(L,ee,se=null){se===null&&(se=L),f=bt.get(se),f.init(),g.push(f),se.traverseVisible((function(ue){ue.isLight&&ue.layers.test(ee.layers)&&(f.pushLight(ue),ue.castShadow&&f.pushShadow(ue))})),L!==se&&L.traverseVisible((function(ue){ue.isLight&&ue.layers.test(ee.layers)&&(f.pushLight(ue),ue.castShadow&&f.pushShadow(ue))})),f.setupLights(v._useLegacyLights);let ve=new Set;return L.traverse((function(ue){let Ae=ue.material;if(Ae)if(Array.isArray(Ae))for(let Be=0;Be<Ae.length;Be++){let ke=Ae[Be];Co(ke,se,ue),ve.add(ke)}else Co(Ae,se,ue),ve.add(Ae)})),g.pop(),f=null,ve},this.compileAsync=function(L,ee,se=null){let ve=this.compile(L,ee,se);return new Promise((ue=>{function Ae(){ve.forEach((function(Be){K.get(Be).currentProgram.isReady()&&ve.delete(Be)})),ve.size!==0?setTimeout(Ae,10):ue(L)}he.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)}))};let wn=null;function fs(){En.stop()}function Sr(){En.start()}let En=new Wu;function kn(L,ee,se,ve){if(L.visible===!1)return;if(L.layers.test(ee.layers)){if(L.isGroup)se=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ee);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||w.intersectsSprite(L)){ve&&B.setFromMatrixPosition(L.matrixWorld).applyMatrix4(z);let Ae=Fe.update(L),Be=L.material;Be.visible&&x.push(L,Ae,Be,se,B.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||w.intersectsObject(L))){let Ae=Fe.update(L),Be=L.material;if(ve&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),B.copy(L.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),B.copy(Ae.boundingSphere.center)),B.applyMatrix4(L.matrixWorld).applyMatrix4(z)),Array.isArray(Be)){let ke=Ae.groups;for(let je=0,Je=ke.length;je<Je;je++){let qe=ke[je],it=Be[qe.materialIndex];it&&it.visible&&x.push(L,Ae,it,se,B.z,qe)}}else Be.visible&&x.push(L,Ae,Be,se,B.z,null)}}let ue=L.children;for(let Ae=0,Be=ue.length;Ae<Be;Ae++)kn(ue[Ae],ee,se,ve)}function Kt(L,ee,se,ve){let ue=L.opaque,Ae=L.transmissive,Be=L.transparent;f.setupLightsView(se),E===!0&&Oe.setGlobalState(v.clippingPlanes,se),Ae.length>0&&(function(ke,je,Je,qe){if((Je.isScene===!0?Je.overrideMaterial:null)!==null)return;let st=ae.isWebGL2;re===null&&(re=new pi(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")?fr:cr,minFilter:pr,samples:st?4:0})),v.getDrawingBufferSize(te),st?re.setSize(te.x,te.y):re.setSize(Il(te.x),Il(te.y));let Qt=v.getRenderTarget();v.setRenderTarget(re),v.getClearColor(Z),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear();let fn=v.toneMapping;v.toneMapping=Ni,Pe(ke,Je,qe),$.updateMultisampleRenderTarget(re),$.updateRenderTargetMipmap(re);let an=!1;for(let ot=0,Tt=je.length;ot<Tt;ot++){let Nt=je[ot],Rt=Nt.object,tt=Nt.geometry,We=Nt.material,ti=Nt.group;if(We.side===2&&Rt.layers.test(qe.layers)){let Vi=We.side;We.side=Yt,We.needsUpdate=!0,et(Rt,Je,qe,tt,We,ti),We.side=Vi,We.needsUpdate=!0,an=!0}}an===!0&&($.updateMultisampleRenderTarget(re),$.updateRenderTargetMipmap(re)),v.setRenderTarget(Qt),v.setClearColor(Z,Q),v.toneMapping=fn})(ue,Ae,ee,se),ve&&S.viewport(X.copy(ve)),ue.length>0&&Pe(ue,ee,se),Ae.length>0&&Pe(Ae,ee,se),Be.length>0&&Pe(Be,ee,se),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Pe(L,ee,se){let ve=ee.isScene===!0?ee.overrideMaterial:null;for(let ue=0,Ae=L.length;ue<Ae;ue++){let Be=L[ue],ke=Be.object,je=Be.geometry,Je=ve===null?Be.material:ve,qe=Be.group;ke.layers.test(se.layers)&&et(ke,ee,se,je,Je,qe)}}function et(L,ee,se,ve,ue,Ae){L.onBeforeRender(v,ee,se,ve,ue,Ae),L.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ue.onBeforeRender(v,ee,se,ve,L,Ae),ue.transparent===!0&&ue.side===2&&ue.forceSinglePass===!1?(ue.side=Yt,ue.needsUpdate=!0,v.renderBufferDirect(se,ee,ve,ue,L,Ae),ue.side=Oi,ue.needsUpdate=!0,v.renderBufferDirect(se,ee,ve,ue,L,Ae),ue.side=2):v.renderBufferDirect(se,ee,ve,ue,L,Ae),L.onAfterRender(v,ee,se,ve,ue,Ae)}function $t(L,ee,se){ee.isScene!==!0&&(ee=k);let ve=K.get(L),ue=f.state.lights,Ae=f.state.shadowsArray,Be=ue.state.version,ke=Ie.getParameters(L,ue.state,Ae,ee,se),je=Ie.getProgramCacheKey(ke),Je=ve.programs;ve.environment=L.isMeshStandardMaterial?ee.environment:null,ve.fog=ee.fog,ve.envMap=(L.isMeshStandardMaterial?Ce:me).get(L.envMap||ve.environment),Je===void 0&&(L.addEventListener("dispose",br),Je=new Map,ve.programs=Je);let qe=Je.get(je);if(qe!==void 0){if(ve.currentProgram===qe&&ve.lightsStateVersion===Be)return gs(L,ke),qe}else ke.uniforms=Ie.getUniforms(L),L.onBuild(se,ke,v),L.onBeforeCompile(ke,v),qe=Ie.acquireProgram(ke,je),Je.set(je,qe),ve.uniforms=ke.uniforms;let it=ve.uniforms;return(L.isShaderMaterial||L.isRawShaderMaterial)&&L.clipping!==!0||(it.clippingPlanes=Oe.uniform),gs(L,ke),ve.needsLights=(function(st){return st.isMeshLambertMaterial||st.isMeshToonMaterial||st.isMeshPhongMaterial||st.isMeshStandardMaterial||st.isShadowMaterial||st.isShaderMaterial&&st.lights===!0})(L),ve.lightsStateVersion=Be,ve.needsLights&&(it.ambientLightColor.value=ue.state.ambient,it.lightProbe.value=ue.state.probe,it.directionalLights.value=ue.state.directional,it.directionalLightShadows.value=ue.state.directionalShadow,it.spotLights.value=ue.state.spot,it.spotLightShadows.value=ue.state.spotShadow,it.rectAreaLights.value=ue.state.rectArea,it.ltc_1.value=ue.state.rectAreaLTC1,it.ltc_2.value=ue.state.rectAreaLTC2,it.pointLights.value=ue.state.point,it.pointLightShadows.value=ue.state.pointShadow,it.hemisphereLights.value=ue.state.hemi,it.directionalShadowMap.value=ue.state.directionalShadowMap,it.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,it.spotShadowMap.value=ue.state.spotShadowMap,it.spotLightMatrix.value=ue.state.spotLightMatrix,it.spotLightMap.value=ue.state.spotLightMap,it.pointShadowMap.value=ue.state.pointShadowMap,it.pointShadowMatrix.value=ue.state.pointShadowMatrix),ve.currentProgram=qe,ve.uniformsList=null,qe}function ms(L){if(L.uniformsList===null){let ee=L.currentProgram.getUniforms();L.uniformsList=Qr.seqWithValue(ee.seq,L.uniforms)}return L.uniformsList}function gs(L,ee){let se=K.get(L);se.outputColorSpace=ee.outputColorSpace,se.batching=ee.batching,se.instancing=ee.instancing,se.instancingColor=ee.instancingColor,se.skinning=ee.skinning,se.morphTargets=ee.morphTargets,se.morphNormals=ee.morphNormals,se.morphColors=ee.morphColors,se.morphTargetsCount=ee.morphTargetsCount,se.numClippingPlanes=ee.numClippingPlanes,se.numIntersection=ee.numClipIntersection,se.vertexAlphas=ee.vertexAlphas,se.vertexTangents=ee.vertexTangents,se.toneMapping=ee.toneMapping}En.setAnimationLoop((function(L){wn&&wn(L)})),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(L){wn=L,St.setAnimationLoop(L),L===null?En.stop():En.start()},St.addEventListener("sessionstart",fs),St.addEventListener("sessionend",Sr),this.render=function(L,ee){if(ee!==void 0&&ee.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(R===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(ee),ee=St.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,ee,U),f=bt.get(L,g.length),f.init(),g.push(f),z.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),w.setFromProjectionMatrix(z),V=this.localClippingEnabled,E=Oe.init(this.clippingPlanes,V),x=Ze.get(L,_.length),x.init(),_.push(x),kn(L,ee,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(oe,ce),this.info.render.frame++,E===!0&&Oe.beginShadows();let se=f.state.shadowsArray;if(Ee.render(se,L,ee),E===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),$e.render(x,L),f.setupLights(v._useLegacyLights),ee.isArrayCamera){let ve=ee.cameras;for(let ue=0,Ae=ve.length;ue<Ae;ue++){let Be=ve[ue];Kt(x,L,Be,Be.viewport)}}else Kt(x,L,ee);U!==null&&($.updateMultisampleRenderTarget(U),$.updateRenderTargetMipmap(U)),L.isScene===!0&&L.onAfterRender(v,L,ee),Vt.resetDefaultState(),H=-1,G=null,g.pop(),f=g.length>0?g[g.length-1]:null,_.pop(),x=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(L,ee,se){K.get(L.texture).__webglTexture=ee,K.get(L.depthTexture).__webglTexture=se;let ve=K.get(L);ve.__hasExternalTextures=!0,ve.__hasExternalTextures&&(ve.__autoAllocateDepthBuffer=se===void 0,ve.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ve.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,ee){let se=K.get(L);se.__webglFramebuffer=ee,se.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(L,ee=0,se=0){U=L,D=ee,P=se;let ve=!0,ue=null,Ae=!1,Be=!1;if(L){let ke=K.get(L);ke.__useDefaultFramebuffer!==void 0?(S.bindFramebuffer(ne.FRAMEBUFFER,null),ve=!1):ke.__webglFramebuffer===void 0?$.setupRenderTarget(L):ke.__hasExternalTextures&&$.rebindTextures(L,K.get(L.texture).__webglTexture,K.get(L.depthTexture).__webglTexture);let je=L.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Be=!0);let Je=K.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(ue=Array.isArray(Je[ee])?Je[ee][se]:Je[ee],Ae=!0):ue=ae.isWebGL2&&L.samples>0&&$.useMultisampledRTT(L)===!1?K.get(L).__webglMultisampledFramebuffer:Array.isArray(Je)?Je[se]:Je,X.copy(L.viewport),le.copy(L.scissor),O=L.scissorTest}else X.copy(j).multiplyScalar(ie).floor(),le.copy(J).multiplyScalar(ie).floor(),O=pe;if(S.bindFramebuffer(ne.FRAMEBUFFER,ue)&&ae.drawBuffers&&ve&&S.drawBuffers(L,ue),S.viewport(X),S.scissor(le),S.setScissorTest(O),Ae){let ke=K.get(L.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke.__webglTexture,se)}else if(Be){let ke=K.get(L.texture),je=ee||0;ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ke.__webglTexture,se||0,je)}H=-1},this.readRenderTargetPixels=function(L,ee,se,ve,ue,Ae,Be){if(!L||!L.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=K.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Be!==void 0&&(ke=ke[Be]),ke){S.bindFramebuffer(ne.FRAMEBUFFER,ke);try{let je=L.texture,Je=je.format,qe=je.type;if(Je!==yn&&Ct.convert(Je)!==ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let it=qe===fr&&(he.has("EXT_color_buffer_half_float")||ae.isWebGL2&&he.has("EXT_color_buffer_float"));if(!(qe===cr||Ct.convert(qe)===ne.getParameter(ne.IMPLEMENTATION_COLOR_READ_TYPE)||qe===Ui&&(ae.isWebGL2||he.has("OES_texture_float")||he.has("WEBGL_color_buffer_float"))||it))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ee>=0&&ee<=L.width-ve&&se>=0&&se<=L.height-ue&&ne.readPixels(ee,se,ve,ue,Ct.convert(Je),Ct.convert(qe),Ae)}finally{let je=U!==null?K.get(U).__webglFramebuffer:null;S.bindFramebuffer(ne.FRAMEBUFFER,je)}}},this.copyFramebufferToTexture=function(L,ee,se=0){let ve=Math.pow(2,-se),ue=Math.floor(ee.image.width*ve),Ae=Math.floor(ee.image.height*ve);$.setTexture2D(ee,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,se,0,0,L.x,L.y,ue,Ae),S.unbindTexture()},this.copyTextureToTexture=function(L,ee,se,ve=0){let ue=ee.image.width,Ae=ee.image.height,Be=Ct.convert(se.format),ke=Ct.convert(se.type);$.setTexture2D(se,0),ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,se.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,se.unpackAlignment),ee.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,ve,L.x,L.y,ue,Ae,Be,ke,ee.image.data):ee.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,ve,L.x,L.y,ee.mipmaps[0].width,ee.mipmaps[0].height,Be,ee.mipmaps[0].data):ne.texSubImage2D(ne.TEXTURE_2D,ve,L.x,L.y,Be,ke,ee.image),ve===0&&se.generateMipmaps&&ne.generateMipmap(ne.TEXTURE_2D),S.unbindTexture()},this.copyTextureToTexture3D=function(L,ee,se,ve,ue=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Ae=L.max.x-L.min.x+1,Be=L.max.y-L.min.y+1,ke=L.max.z-L.min.z+1,je=Ct.convert(ve.format),Je=Ct.convert(ve.type),qe;if(ve.isData3DTexture)$.setTexture3D(ve,0),qe=ne.TEXTURE_3D;else{if(!ve.isDataArrayTexture&&!ve.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");$.setTexture2DArray(ve,0),qe=ne.TEXTURE_2D_ARRAY}ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,ve.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ve.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,ve.unpackAlignment);let it=ne.getParameter(ne.UNPACK_ROW_LENGTH),st=ne.getParameter(ne.UNPACK_IMAGE_HEIGHT),Qt=ne.getParameter(ne.UNPACK_SKIP_PIXELS),fn=ne.getParameter(ne.UNPACK_SKIP_ROWS),an=ne.getParameter(ne.UNPACK_SKIP_IMAGES),ot=se.isCompressedTexture?se.mipmaps[ue]:se.image;ne.pixelStorei(ne.UNPACK_ROW_LENGTH,ot.width),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,ot.height),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,L.min.x),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,L.min.y),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,L.min.z),se.isDataTexture||se.isData3DTexture?ne.texSubImage3D(qe,ue,ee.x,ee.y,ee.z,Ae,Be,ke,je,Je,ot.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ne.compressedTexSubImage3D(qe,ue,ee.x,ee.y,ee.z,Ae,Be,ke,je,ot.data)):ne.texSubImage3D(qe,ue,ee.x,ee.y,ee.z,Ae,Be,ke,je,Je,ot),ne.pixelStorei(ne.UNPACK_ROW_LENGTH,it),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,st),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,Qt),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,fn),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,an),ue===0&&ve.generateMipmaps&&ne.generateMipmap(qe),S.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?$.setTextureCube(L,0):L.isData3DTexture?$.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?$.setTexture2DArray(L,0):$.setTexture2D(L,0),S.unbindTexture()},this.resetState=function(){D=0,P=0,U=null,S.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ec?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===To?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Pt?dr:Fu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===dr?Pt:di}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ql=class extends Gs{};ql.prototype.isWebGL1Renderer=!0;var so=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Uf=new I;var Nf=new I,Df=new I,Of=new I,zf=new ye,Bf=new ye,Ff=new Ke,Gf=new I,kf=new I,Hf=new I,Vf=new ye,Wf=new ye,Xf=new ye;var jf=new I,qf=new I;var Yf=new I,Zf=new _t,Jf=new _t,Kf=new I,$f=new Ke,Qf=new I,em=new Tn,tm=new Ke,nm=new mr;var as=class extends Mn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},im=new Ke,rm=new Ke;var mi=class extends Et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new Ke,gu=new Ke,Ia=[],vu=new Sn,pf=new Ke,Ps=new xt,Ls=new Tn,ao=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,pf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),vu.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),Ls.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(Ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),e.ray.intersectsSphere(Ls)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Jr),gu.multiplyMatrices(n,Jr),Ps.matrixWorld=gu,Ps.raycast(e,Ia);for(let a=0,o=Ia.length;a<o;a++){let l=Ia[a];l.instanceId=s,l.object=this,t.push(l)}Ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Yl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,i=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let s=n[this.index];i.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var sm=new Ke,am=new Ke,om=new Ke,lm=new Ke,cm=new Bi,hm=new Sn,um=new Tn,dm=new I,pm=new Yl,fm=new xt;var mm=new I,gm=new I,vm=new Ke,_m=new mr,xm=new Tn;var ym=new I,Mm=new I;var ks=class extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_u=new Ke,Zl=new mr,Ua=new Tn,Na=new I,Hs=class extends Zt{constructor(e=new ct,t=new ks){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(i),Ua.radius+=s,e.ray.intersectsSphere(Ua)===!1)return;_u.copy(i).invert(),Zl.copy(e.ray).applyMatrix4(_u);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);d<u;d++){let p=c.getX(d);Na.fromBufferAttribute(h,p),xu(Na,p,l,i,e,t,this)}else for(let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);d<u;d++)Na.fromBufferAttribute(h,d),xu(Na,d,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function xu(r,e,t,n,i,s,a){let o=Zl.distanceSqToPoint(r);if(o<t){let l=new I;Zl.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Vs=class extends Mn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new ye:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,i=[],s=[],a=[],o=new I,l=new Ke;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new I)}s[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ft(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Ft(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ws=class extends In{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new ye,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends Ws{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,i(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Da=new I,xl=new Cc,yl=new Cc,Ml=new Cc,Kl=class extends In{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Da.subVectors(i[0],i[1]).add(i[0]),o=Da);let d=i[c%s],u=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Da.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Da),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(l),p);x<1e-4&&(x=1),m<1e-4&&(m=x),f<1e-4&&(f=x),xl.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,m,x,f),yl.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,m,x,f),Ml.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,m,x,f)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),yl.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),Ml.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return n.set(xl.calc(h),yl.calc(h),Ml.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yu(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Ns(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function Ds(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var oo=class extends In{constructor(e=new ye,t=new ye,n=new ye,i=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ye){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ds(e,i.x,s.x,a.x,o.x),Ds(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$l=class extends In{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ds(e,i.x,s.x,a.x,o.x),Ds(e,i.y,s.y,a.y,o.y),Ds(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends In{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends In{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends In{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ns(e,i.x,s.x,a.x),Ns(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends In{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Ns(e,i.x,s.x,a.x),Ns(e,i.y,s.y,a.y),Ns(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(yu(o,l.x,c.x,h.x,d.x),yu(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ye().fromArray(i))}return this}},po=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:Kl,CubicBezierCurve:oo,CubicBezierCurve3:$l,EllipseCurve:Ws,LineCurve:lo,LineCurve3:Ql,QuadraticBezierCurve:co,QuadraticBezierCurve3:ho,SplineCurve:uo}),ec=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new po[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new po[i.type]().fromJSON(i))}return this}},gr=class extends ec{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lo(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new co(this.currentPoint.clone(),new ye(e,t),new ye(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new oo(this.currentPoint.clone(),new ye(e,t),new ye(n,i),new ye(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Ws(e,t,n,i,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},os=class r extends ct{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ft(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new I,u=new ye,p=new I,m=new I,x=new I,f=0,_=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:f=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,p.x=1*_,p.y=-f,p.z=0*_,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:f=e[g+1].x-e[g].x,_=e[g+1].y-e[g].y,p.x=1*_,p.y=-f,p.z=0*_,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let g=0;g<=t;g++){let v=n+g*h*i,R=Math.sin(v),D=Math.cos(v);for(let P=0;P<=e.length-1;P++){d.x=e[P].x*R,d.y=e[P].y,d.z=e[P].x*D,a.push(d.x,d.y,d.z),u.x=g/t,u.y=P/(e.length-1),o.push(u.x,u.y);let U=l[3*P+0]*R,H=l[3*P+1],G=l[3*P+0]*D;c.push(U,H,G)}}for(let g=0;g<t;g++)for(let v=0;v<e.length-1;v++){let R=v+g*e.length,D=R,P=R+e.length,U=R+e.length+1,H=R+1;s.push(D,P,H),s.push(U,H,P)}this.setIndex(s),this.setAttribute("position",new Ve(a,3)),this.setAttribute("uv",new Ve(o,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},tc=class r extends os{constructor(e=1,t=1,n=4,i=8){let s=new gr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},nc=class r extends ct{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new I,h=new ye;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ls=class r extends ct{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],p=[],m=0,x=[],f=n/2,_=0;function g(v){let R=m,D=new ye,P=new I,U=0,H=v===!0?e:t,G=v===!0?1:-1;for(let le=1;le<=i;le++)d.push(0,f*G,0),u.push(0,G,0),p.push(.5,.5),m++;let X=m;for(let le=0;le<=i;le++){let O=le/i*l+o,Z=Math.cos(O),Q=Math.sin(O);P.x=H*Q,P.y=f*G,P.z=H*Z,d.push(P.x,P.y,P.z),u.push(0,G,0),D.x=.5*Z+.5,D.y=.5*Q*G+.5,p.push(D.x,D.y),m++}for(let le=0;le<i;le++){let O=R+le,Z=X+le;v===!0?h.push(Z,Z+1,O):h.push(Z+1,Z,O),U+=3}c.addGroup(_,U,v===!0?1:2),_+=U}(function(){let v=new I,R=new I,D=0,P=(t-e)/n;for(let U=0;U<=s;U++){let H=[],G=U/s,X=G*(t-e)+e;for(let le=0;le<=i;le++){let O=le/i,Z=O*l+o,Q=Math.sin(Z),_e=Math.cos(Z);R.x=X*Q,R.y=-G*n+f,R.z=X*_e,d.push(R.x,R.y,R.z),v.set(Q,P,_e).normalize(),u.push(v.x,v.y,v.z),p.push(O,1-G),H.push(m++)}x.push(H)}for(let U=0;U<i;U++)for(let H=0;H<s;H++){let G=x[H][U],X=x[H+1][U],le=x[H+1][U+1],O=x[H][U+1];h.push(G,X,O),h.push(X,le,O),D+=6}c.addGroup(_,D,0),_+=D})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pn=class r extends ls{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vr=class r extends ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(u,p,m,x){let f=x+1,_=[];for(let g=0;g<=f;g++){_[g]=[];let v=u.clone().lerp(m,g/f),R=p.clone().lerp(m,g/f),D=f-g;for(let P=0;P<=D;P++)_[g][P]=P===0&&g===f?v:v.clone().lerp(R,P/D)}for(let g=0;g<f;g++)for(let v=0;v<2*(f-g)-1;v++){let R=Math.floor(v/2);v%2==0?(l(_[g][R+1]),l(_[g+1][R]),l(_[g][R])):(l(_[g][R+1]),l(_[g+1][R+1]),l(_[g+1][R]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let m=3*u;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(u,p,m,x){x<0&&u.x===1&&(a[p]=u.x-1),m.x===0&&m.z===0&&(a[p]=x/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new I,m=new I,x=new I;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],x),o(p,m,x,u)})(i),(function(u){let p=new I;for(let m=0;m<s.length;m+=3)p.x=s[m+0],p.y=s[m+1],p.z=s[m+2],p.normalize().multiplyScalar(u),s[m+0]=p.x,s[m+1]=p.y,s[m+2]=p.z})(n),(function(){let u=new I;for(let m=0;m<s.length;m+=3){u.x=s[m+0],u.y=s[m+1],u.z=s[m+2];let x=d(u)/2/Math.PI+.5,f=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(x,1-f)}var p;(function(){let m=new I,x=new I,f=new I,_=new I,g=new ye,v=new ye,R=new ye;for(let D=0,P=0;D<s.length;D+=9,P+=6){m.set(s[D+0],s[D+1],s[D+2]),x.set(s[D+3],s[D+4],s[D+5]),f.set(s[D+6],s[D+7],s[D+8]),g.set(a[P+0],a[P+1]),v.set(a[P+2],a[P+3]),R.set(a[P+4],a[P+5]),_.copy(m).add(x).add(f).divideScalar(3);let U=d(_);h(g,P+0,m,U),h(v,P+2,x,U),h(R,P+4,f,U)}})(),(function(){for(let m=0;m<a.length;m+=6){let x=a[m+0],f=a[m+2],_=a[m+4],g=Math.max(x,f,_),v=Math.min(x,f,_);g>.9&&v<.1&&(x<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),_<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(s.slice(),3)),this.setAttribute("uv",new Ve(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},ic=class r extends vr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Oa=new I,za=new I,bl=new I,Ba=new lr,rc=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Ha*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:f,c:_}=Ba;if(x.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),Ba.getNormal(bl),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,d[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let v=(g+1)%3,R=d[g],D=d[v],P=Ba[h[g]],U=Ba[h[v]],H=`${R}_${D}`,G=`${D}_${R}`;G in u&&u[G]?(bl.dot(u[G].normal)<=s&&(p.push(P.x,P.y,P.z),p.push(U.x,U.y,U.z)),u[G]=null):H in u||(u[H]={index0:c[g],index1:c[v],normal:bl.clone()})}}for(let m in u)if(u[m]){let{index0:x,index1:f}=u[m];Oa.fromBufferAttribute(o,x),za.fromBufferAttribute(o,f),p.push(Oa.x,Oa.y,Oa.z),p.push(za.x,za.y,za.z)}this.setAttribute("position",new Ve(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Zn=class extends gr{constructor(e){super(e),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new gr().fromJSON(i))}return this}},ff=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Mu(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(n&&(s=(function(m,x,f,_){let g=[],v,R,D,P,U;for(v=0,R=x.length;v<R;v++)D=x[v]*_,P=v<R-1?x[v+1]*_:m.length,U=Mu(m,D,P,_,!1),U===U.next&&(U.steiner=!0),g.push(bf(U));for(g.sort(xf),v=0;v<g.length;v++)f=yf(g[v],f);return f})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let m=t;m<i;m+=t)d=r[m],u=r[m+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Xs(s,a,t,o,l,p,0),a};function Mu(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=bu(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=bu(s,r[s],r[s+1],a);return a&&Eo(a,a.next)&&(qs(a),a=a.next),a}function _r(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Eo(n,n.next)&&vt(n.prev,n,n.next)!==0)n=n.next;else{if(qs(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Xs(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let m=h;do m.z===0&&(m.z=sc(m.x,m.y,d,u,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(x){let f,_,g,v,R,D,P,U,H=1;do{for(_=x,x=null,R=null,D=0;_;){for(D++,g=_,P=0,f=0;f<H&&(P++,g=g.nextZ,g);f++);for(U=H;P>0||U>0&&g;)P!==0&&(U===0||!g||_.z<=g.z)?(v=_,_=_.nextZ,P--):(v=g,g=g.nextZ,U--),R?R.nextZ=v:x=v,v.prevZ=R,R=v;_=g}R.nextZ=null,H*=2}while(D>1)})(m)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?gf(r,n,i,s):mf(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),qs(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Xs(r=vf(_r(r),e,t),e,t,n,i,s,2):a===2&&_f(r,e,t,n,i,s):Xs(_r(r),e,t,n,i,s,1);break}}function mf(r){let e=r.prev,t=r,n=r.next;if(vt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=i>s?i>a?i:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Kr(i,o,s,l,a,c,m.x,m.y)&&vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gf(r,e,t,n){let i=r.prev,s=r,a=r.next;if(vt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,x=o>l?o>c?o:c:l>c?l:c,f=h>d?h>u?h:u:d>u?d:u,_=sc(p,m,e,t,n),g=sc(x,f,e,t,n),v=r.prevZ,R=r.nextZ;for(;v&&v.z>=_&&R&&R.z<=g;){if(v.x>=p&&v.x<=x&&v.y>=m&&v.y<=f&&v!==i&&v!==a&&Kr(o,h,l,d,c,u,v.x,v.y)&&vt(v.prev,v,v.next)>=0||(v=v.prevZ,R.x>=p&&R.x<=x&&R.y>=m&&R.y<=f&&R!==i&&R!==a&&Kr(o,h,l,d,c,u,R.x,R.y)&&vt(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;v&&v.z>=_;){if(v.x>=p&&v.x<=x&&v.y>=m&&v.y<=f&&v!==i&&v!==a&&Kr(o,h,l,d,c,u,v.x,v.y)&&vt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;R&&R.z<=g;){if(R.x>=p&&R.x<=x&&R.y>=m&&R.y<=f&&R!==i&&R!==a&&Kr(o,h,l,d,c,u,R.x,R.y)&&vt(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function vf(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Eo(i,s)&&Ju(i,n,n.next,s)&&js(i,s)&&js(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),qs(n),qs(n.next),n=r=s),n=n.next}while(n!==r);return _r(n)}function _f(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sf(a,o)){let l=Ku(a,o);return a=_r(a,a.next),l=_r(l,l.next),Xs(a,e,t,n,i,s,0),void Xs(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function xf(r,e){return r.x-e.x}function yf(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,a=o.x<o.next.x?o:o.next,f===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,m,x=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&Kr(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),js(o,i)&&(m<x||m===x&&(o.x>a.x||o.x===a.x&&Mf(a,o)))&&(a=o,x=m)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=Ku(t,r);return _r(n,n.next),_r(t,t.next)}function Mf(r,e){return vt(r.prev,r,e.prev)<0&&vt(e.next,r,r.next)<0}function sc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function bf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Kr(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Sf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Ju(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(js(r,e)&&js(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(vt(r.prev,r,e.prev)||vt(r,e.prev,e))||Eo(r,e)&&vt(r.prev,r,r.next)>0&&vt(e.prev,e,e.next)>0)}function vt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Eo(r,e){return r.x===e.x&&r.y===e.y}function Ju(r,e,t,n){let i=Ga(vt(r,e,t)),s=Ga(vt(r,e,n)),a=Ga(vt(t,n,r)),o=Ga(vt(t,n,e));return i!==s&&a!==o||!(i!==0||!Fa(r,t,e))||!(s!==0||!Fa(r,n,e))||!(a!==0||!Fa(t,r,n))||!(o!==0||!Fa(t,e,n))}function Fa(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ga(r){return r>0?1:r<0?-1:0}function js(r,e){return vt(r.prev,r,r.next)<0?vt(r,e,r.next)>=0&&vt(r,r.prev,e)>=0:vt(r,e,r.prev)<0||vt(r,r.next,e)<0}function Ku(r,e){let t=new ac(r.i,r.x,r.y),n=new ac(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function bu(r,e,t,n){let i=new ac(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function qs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ac(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Di=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Su(e),Tu(n,e);let a=e.length;t.forEach(Su);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Tu(n,t[l]);let o=ff(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Su(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Tu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Gi=class r extends ct{constructor(e=new Zn([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Tf,v,R,D,P,U,H=!1;_&&(v=_.getSpacedPoints(h),H=!0,u=!1,R=_.computeFrenetFrames(h,!1),D=new I,P=new I,U=new I),u||(f=0,p=0,m=0,x=0);let G=o.extractPoints(c),X=G.shape,le=G.holes;if(!Di.isClockWise(X)){X=X.reverse();for(let B=0,k=le.length;B<k;B++){let Y=le[B];Di.isClockWise(Y)&&(le[B]=Y.reverse())}}let O=Di.triangulateShape(X,le),Z=X;for(let B=0,k=le.length;B<k;B++){let Y=le[B];X=X.concat(Y)}function Q(B,k,Y){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(k,Y)}let _e=X.length,Se=O.length;function ie(B,k,Y){let he,ae,S,fe=B.x-k.x,K=B.y-k.y,$=Y.x-B.x,me=Y.y-B.y,Ce=fe*fe+K*K,Le=fe*me-K*$;if(Math.abs(Le)>Number.EPSILON){let Ne=Math.sqrt(Ce),Fe=Math.sqrt($*$+me*me),Ie=k.x-K/Ne,De=k.y+fe/Ne,Ze=((Y.x-me/Fe-Ie)*me-(Y.y+$/Fe-De)*$)/(fe*me-K*$);he=Ie+fe*Ze-B.x,ae=De+K*Ze-B.y;let bt=he*he+ae*ae;if(bt<=2)return new ye(he,ae);S=Math.sqrt(bt/2)}else{let Ne=!1;fe>Number.EPSILON?$>Number.EPSILON&&(Ne=!0):fe<-Number.EPSILON?$<-Number.EPSILON&&(Ne=!0):Math.sign(K)===Math.sign(me)&&(Ne=!0),Ne?(he=-K,ae=fe,S=Math.sqrt(Ce)):(he=fe,ae=K,S=Math.sqrt(Ce/2))}return new ye(he/S,ae/S)}let oe=[];for(let B=0,k=Z.length,Y=k-1,he=B+1;B<k;B++,Y++,he++)Y===k&&(Y=0),he===k&&(he=0),oe[B]=ie(Z[B],Z[Y],Z[he]);let ce=[],j,J=oe.concat();for(let B=0,k=le.length;B<k;B++){let Y=le[B];j=[];for(let he=0,ae=Y.length,S=ae-1,fe=he+1;he<ae;he++,S++,fe++)S===ae&&(S=0),fe===ae&&(fe=0),j[he]=ie(Y[he],Y[S],Y[fe]);ce.push(j),J=J.concat(j)}for(let B=0;B<f;B++){let k=B/f,Y=p*Math.cos(k*Math.PI/2),he=m*Math.sin(k*Math.PI/2)+x;for(let ae=0,S=Z.length;ae<S;ae++){let fe=Q(Z[ae],oe[ae],he);E(fe.x,fe.y,-Y)}for(let ae=0,S=le.length;ae<S;ae++){let fe=le[ae];j=ce[ae];for(let K=0,$=fe.length;K<$;K++){let me=Q(fe[K],j[K],he);E(me.x,me.y,-Y)}}}let pe=m+x;for(let B=0;B<_e;B++){let k=u?Q(X[B],J[B],pe):X[B];H?(P.copy(R.normals[0]).multiplyScalar(k.x),D.copy(R.binormals[0]).multiplyScalar(k.y),U.copy(v[0]).add(P).add(D),E(U.x,U.y,U.z)):E(k.x,k.y,0)}for(let B=1;B<=h;B++)for(let k=0;k<_e;k++){let Y=u?Q(X[k],J[k],pe):X[k];H?(P.copy(R.normals[B]).multiplyScalar(Y.x),D.copy(R.binormals[B]).multiplyScalar(Y.y),U.copy(v[B]).add(P).add(D),E(U.x,U.y,U.z)):E(Y.x,Y.y,d/h*B)}for(let B=f-1;B>=0;B--){let k=B/f,Y=p*Math.cos(k*Math.PI/2),he=m*Math.sin(k*Math.PI/2)+x;for(let ae=0,S=Z.length;ae<S;ae++){let fe=Q(Z[ae],oe[ae],he);E(fe.x,fe.y,d+Y)}for(let ae=0,S=le.length;ae<S;ae++){let fe=le[ae];j=ce[ae];for(let K=0,$=fe.length;K<$;K++){let me=Q(fe[K],j[K],he);H?E(me.x,me.y+v[h-1].y,v[h-1].x+Y):E(me.x,me.y,d+Y)}}}function w(B,k){let Y=B.length;for(;--Y>=0;){let he=Y,ae=Y-1;ae<0&&(ae=B.length-1);for(let S=0,fe=h+2*f;S<fe;S++){let K=_e*S,$=_e*(S+1);re(k+he+K,k+ae+K,k+ae+$,k+he+$)}}}function E(B,k,Y){l.push(B),l.push(k),l.push(Y)}function V(B,k,Y){z(B),z(k),z(Y);let he=i.length/3,ae=g.generateTopUV(n,i,he-3,he-2,he-1);te(ae[0]),te(ae[1]),te(ae[2])}function re(B,k,Y,he){z(B),z(k),z(he),z(k),z(Y),z(he);let ae=i.length/3,S=g.generateSideWallUV(n,i,ae-6,ae-3,ae-2,ae-1);te(S[0]),te(S[1]),te(S[3]),te(S[1]),te(S[2]),te(S[3])}function z(B){i.push(l[3*B+0]),i.push(l[3*B+1]),i.push(l[3*B+2])}function te(B){s.push(B.x),s.push(B.y)}(function(){let B=i.length/3;if(u){let k=0,Y=_e*k;for(let he=0;he<Se;he++){let ae=O[he];V(ae[2]+Y,ae[1]+Y,ae[0]+Y)}k=h+2*f,Y=_e*k;for(let he=0;he<Se;he++){let ae=O[he];V(ae[0]+Y,ae[1]+Y,ae[2]+Y)}}else{for(let k=0;k<Se;k++){let Y=O[k];V(Y[2],Y[1],Y[0])}for(let k=0;k<Se;k++){let Y=O[k];V(Y[0]+_e*h,Y[1]+_e*h,Y[2]+_e*h)}}n.addGroup(B,i.length/3-B,0)})(),(function(){let B=i.length/3,k=0;w(Z,k),k+=Z.length;for(let Y=0,he=le.length;Y<he;Y++){let ae=le[Y];w(ae,k),k+=ae.length}n.addGroup(B,i.length/3-B,1)})()}this.setAttribute("position",new Ve(i,3)),this.setAttribute("uv",new Ve(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new po[i.type]().fromJSON(i)),new r(n,e.options)}},Tf={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new ye(s,a),new ye(o,l),new ye(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*i],p=e[3*i+1],m=e[3*i+2],x=e[3*s],f=e[3*s+1],_=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ye(a,1-l),new ye(c,1-d),new ye(u,1-m),new ye(x,1-_)]:[new ye(o,1-l),new ye(h,1-d),new ye(p,1-m),new ye(f,1-_)]}},oc=class r extends vr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},cs=class r extends vr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ys=class r extends ct{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(i=Math.max(1,i)),p=new I,m=new ye;for(let x=0;x<=i;x++){for(let f=0;f<=n;f++){let _=s+f/n*a;p.x=d*Math.cos(_),p.y=d*Math.sin(_),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<i;x++){let f=x*(n+1);for(let _=0;_<n;_++){let g=_+f,v=g,R=g+n+1,D=g+n+2,P=g+1;o.push(v,R,P),o.push(R,D,P)}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Zs=class r extends ct{constructor(e=new Zn([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=i.length/3,u=h.extractPoints(t),p=u.shape,m=u.holes;Di.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,_=m.length;f<_;f++){let g=m[f];Di.isClockWise(g)===!0&&(m[f]=g.reverse())}let x=Di.triangulateShape(p,m);for(let f=0,_=m.length;f<_;f++){let g=m[f];p=p.concat(g)}for(let f=0,_=p.length;f<_;f++){let g=p[f];i.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let f=0,_=x.length;f<_;f++){let g=x[f],v=g[0]+d,R=g[1]+d,D=g[2]+d;n.push(v,R,D),l+=3}}this.setIndex(n),this.setAttribute("position",new Ve(i,3)),this.setAttribute("normal",new Ve(s,3)),this.setAttribute("uv",new Ve(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},xr=class r extends ct{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,p=[],m=[],x=[],f=[];for(let _=0;_<=n;_++){let g=[],v=_/n,R=0;_===0&&a===0?R=.5/t:_===n&&l===Math.PI&&(R=-.5/t);for(let D=0;D<=t;D++){let P=D/t;d.x=-e*Math.cos(i+P*s)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(i+P*s)*Math.sin(a+v*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),f.push(P+R,1-v),g.push(c++)}h.push(g)}for(let _=0;_<n;_++)for(let g=0;g<t;g++){let v=h[_][g+1],R=h[_][g],D=h[_+1][g],P=h[_+1][g+1];(_!==0||a>0)&&p.push(v,R,P),(_!==n-1||l<Math.PI)&&p.push(R,D,P)}this.setIndex(p),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},lc=class r extends vr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Jn=class r extends ct{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new I,d=new I,u=new I;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let x=m/i*s,f=p/n*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(x),d.y=(e+t*Math.cos(f))*Math.sin(x),d.z=t*Math.sin(f),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let x=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,_=(i+1)*(p-1)+m,g=(i+1)*p+m;a.push(x,f,g),a.push(f,_,g)}this.setIndex(a),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},cc=class r extends ct{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new I,u=new I,p=new I,m=new I,x=new I,f=new I,_=new I;for(let v=0;v<=n;++v){let R=v/n*s*Math.PI*2;g(R,s,a,e,p),g(R+.01,s,a,e,m),f.subVectors(m,p),_.addVectors(m,p),x.crossVectors(f,_),_.crossVectors(x,f),x.normalize(),_.normalize();for(let D=0;D<=i;++D){let P=D/i*Math.PI*2,U=-t*Math.cos(P),H=t*Math.sin(P);d.x=p.x+(U*_.x+H*x.x),d.y=p.y+(U*_.y+H*x.y),d.z=p.z+(U*_.z+H*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(v/n),h.push(D/i)}}for(let v=1;v<=n;v++)for(let R=1;R<=i;R++){let D=(i+1)*(v-1)+(R-1),P=(i+1)*v+(R-1),U=(i+1)*v+R,H=(i+1)*(v-1)+R;o.push(D,P,H),o.push(P,U,H)}function g(v,R,D,P,U){let H=Math.cos(v),G=Math.sin(v),X=D/R*v,le=Math.cos(X);U.x=P*(2+le)*.5*H,U.y=P*(2+le)*G*.5,U.z=P*Math.sin(X)*.5}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},hc=class r extends ct{constructor(e=new ho(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ye,h=new I,d=[],u=[],p=[],m=[];function x(f){h=e.getPointAt(f/t,h);let _=a.normals[f],g=a.binormals[f];for(let v=0;v<=i;v++){let R=v/i*Math.PI*2,D=Math.sin(R),P=-Math.cos(R);l.x=P*_.x+D*g.x,l.y=P*_.y+D*g.y,l.z=P*_.z+D*g.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)x(f);x(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let _=0;_<=i;_++)c.x=f/t,c.y=_/i,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let _=1;_<=i;_++){let g=(i+1)*(f-1)+(_-1),v=(i+1)*f+(_-1),R=(i+1)*f+_,D=(i+1)*(f-1)+_;m.push(g,v,D),m.push(v,R,D)}})()})(),this.setIndex(m),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new po[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},uc=class extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new I,s=new I;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,m=u+d.count;p<m;p+=3)for(let x=0;x<3;x++){let f=o.getX(p+x),_=o.getX(p+(x+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,_),wu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),wu(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ve(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function wu(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var bm=Object.freeze({__proto__:null,BoxGeometry:Yn,CapsuleGeometry:tc,CircleGeometry:nc,ConeGeometry:pn,CylinderGeometry:ls,DodecahedronGeometry:ic,EdgesGeometry:rc,ExtrudeGeometry:Gi,IcosahedronGeometry:oc,LatheGeometry:os,OctahedronGeometry:cs,PlaneGeometry:Fi,PolyhedronGeometry:vr,RingGeometry:Ys,ShapeGeometry:Zs,SphereGeometry:xr,TetrahedronGeometry:lc,TorusGeometry:Jn,TorusKnotGeometry:cc,TubeGeometry:hc,WireframeGeometry:uc});var hs=class extends fi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ue(16777215),this.specular=new Ue(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var fo=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ka(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function wf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var us=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends us{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ch:s=e,o=2*t-n;break;case Rh:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ch:a=e,l=2*n-t;break;case Rh:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),x=m*m,f=x*m,_=-u*f+2*u*x-u*m,g=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*m+1,v=(-1-p)*f+(1.5+p)*x+.5*m,R=p*f-p*x;for(let D=0;D!==o;++D)s[D]=_*a[h+D]+g*a[c+D]+v*a[l+D]+R*a[d+D];return s}},pc=class extends us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},fc=class extends us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ka(t,this.TimeBufferType),this.values=ka(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ka(e.times,Array),values:ka(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Zo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&wf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Zo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Gn.prototype.TimeBufferType=Float32Array,Gn.prototype.ValueBufferType=Float32Array,Gn.prototype.DefaultInterpolation=Wa;var ar=class extends Gn{};ar.prototype.ValueTypeName="bool",ar.prototype.ValueBufferType=Array,ar.prototype.DefaultInterpolation=Va,ar.prototype.InterpolantFactoryMethodLinear=void 0,ar.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Gn{};mc.prototype.ValueTypeName="color";var gc=class extends Gn{};gc.prototype.ValueTypeName="number";var vc=class extends us{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Os=class extends Gn{InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};Os.prototype.ValueTypeName="quaternion",Os.prototype.DefaultInterpolation=Wa,Os.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Gn{};or.prototype.ValueTypeName="string",or.prototype.ValueBufferType=Array,or.prototype.DefaultInterpolation=Va,or.prototype.InterpolantFactoryMethodLinear=void 0,or.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Gn{};_c.prototype.ValueTypeName="vector";var xc=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Ef=new xc,yc=class{constructor(e){this.manager=e!==void 0?e:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},go=class extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sl=new Ke,Eu=new I,Au=new I,Mc=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Au.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Au),t.updateMatrixWorld(),Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Sm=new Ke,Tm=new I,wm=new I;var bc=class extends Mc{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new bc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _o=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Em=new Ke,Am=new Ke,Cm=new Ke;var Rm=new I,Pm=new bn,Lm=new I,Im=new I;var Um=new I,Nm=new bn,Dm=new I,Om=new I;var Rc="\\[\\]\\.:\\/",Af=new RegExp("["+Rc+"]","g"),Tl="[^"+Rc+"]",Cf="[^"+Rc.replace("\\.","")+"]",Rf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Tl)+/(WCOD+)?/.source.replace("WCOD",Cf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl)+"$"),Pf=["material","materials","bones","map"],mt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(e){let t=Rf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Pf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=class{constructor(r,e,t){let n=t||mt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zm=new Float32Array(1);var xo=class{constructor(e,t,n=0,i=1/0){this.ray=new mr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Sc(e,this,n,t),n.sort(Cu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Sc(e[i],this,n,t);return n.sort(Cu),n}};function Cu(r,e){return r.distance-e.distance}function Sc(r,e,t,n){if(r.layers.test(e.layers)&&r.raycast(e,t),n===!0){let i=r.children;for(let s=0,a=i.length;s<a;s++)Sc(i[s],e,t,!0)}}var Bm=new ye;var Fm=new I,Gm=new I;var km=new I;var Hm=new I,Vm=new Ke,Wm=new Ke;var Xm=new I,jm=new Ue,qm=new Ue;var Ym=new I,Zm=new I,Jm=new I;var Km=new I,$m=new Fs;var Qm=new Sn;var eg=new I;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Js=new I;function Un(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Js.copy(e),Js[n]=0,Js.normalize();let c=.5*a/(a+o),h=1-Js.angleTo(r)/l;return Math.sign(Js[t])===1?h*c:o/(a+o)+c+c*(1-h)}var yr=class extends Yn{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,m=new I,x=.5/i;for(let f=0,_=0;f<h.length;f+=3,_+=2)switch(o.fromArray(h,f),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[f+0]=c.x*Math.sign(o.x)+l.x*s,h[f+1]=c.y*Math.sign(o.y)+l.y*s,h[f+2]=c.z*Math.sign(o.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/p)){case 0:m.set(1,0,0),u[_+0]=Un(m,l,"z","y",s,n),u[_+1]=1-Un(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),u[_+0]=1-Un(m,l,"z","y",s,n),u[_+1]=1-Un(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),u[_+0]=1-Un(m,l,"x","z",s,e),u[_+1]=Un(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),u[_+0]=1-Un(m,l,"x","z",s,e),u[_+1]=1-Un(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),u[_+0]=1-Un(m,l,"x","y",s,e),u[_+1]=1-Un(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),u[_+0]=Un(m,l,"x","y",s,e),u[_+1]=1-Un(m,l,"y","x",s,t);break}}};function Ao(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new ct,c=0;for(let h=0;h<r.length;++h){let d=r[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<r.length;++u){let p=r[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=r[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=$u(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let m=$u(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function $u(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.array.length}let a=new e(s),o=0;for(let c=0;c<r.length;++c)a.set(r[c].array,o),o+=r[c].array.length;let l=new Et(a,t,n);return i!==void 0&&(l.gpuType=i),l}var Gt=matchMedia("(prefers-reduced-motion:reduce)"),rt=(r,e)=>r+Math.random()*(e-r),ut=(r,e,t)=>new I(r,e,t),ki=Math.PI*2,gt=(r,e,t)=>Math.max(e,Math.min(t,r)),Kn=document.querySelector("#ville"),Ut;try{Ut=new Gs({canvas:Kn,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"})}catch{document.body.classList.add("plat")}var Jt=window.Ville={ok:!!Ut};if(Ut){let O=function(y,M=1){return Ao(y.map(([C,T,b=0,N=0,A=0,F=0,W=0,q=0])=>{C=C.index?C.toNonIndexed():C.clone();for(let ze in C.attributes)ze!=="position"&&ze!=="normal"&&C.deleteAttribute(ze);C.clearGroups&&C.clearGroups(),C.applyMatrix4(D.compose(G.set(b,N,A),U.setFromEuler(H.set(F,W,q)),le));let ge=C.attributes.position.count,Re=T==="*",be=T[0]==="=",Te=T[0]==="%",de=Te?new Ue(T.slice(1)):Re?new Ue("#35547d"):be?x("#ffffff",+T.slice(1)||0):new Ue(T),Me=new Float32Array(ge*3),xe=new Float32Array(ge*2),Ge=C.attributes.position,He=C.attributes.normal;for(let ze=0;ze<ge;ze++){let at=M&&!Re&&Math.abs(He.getY(ze))<.6?.7+.3*gt(Ge.getY(ze)/.55,0,1):1;Me[ze*3]=de.r*at,Me[ze*3+1]=de.g*at,Me[ze*3+2]=de.b*at,xe[ze*2]=Te?2:be?1:0,xe[ze*2+1]=Re?1:0}return C.setAttribute("color",new Et(Me,3)),C.setAttribute("sp",new Et(xe,2)),C}))},z=function(y,M){let C=f(M,-.28),T=f(M,.75),b=[],N=null,A=0,F=null,W=!1;if(y==="courses"){for(let q=0;q<6;q++)b.push([_(.36,.05,.55,.01,1),q%2?"#fff":M,-.9+q*.36,.86,.82,.45]);b.push([_(2.2,1,1.3),"#fff7e8",0,.5],[_(2.3,.16,1.4),M,0,1.05],[g(.5,.6,.06),C,.6,.3,.66],[g(1.15,.45,.04),"*",-.3,.4,.66]),N=[[re(.48),"#ff4545",-.12,0],[re(.46),"#ff4545",.14,0],[v(.04,.05,.3,7),"#7a4a2a",0,.52,0,0,0,-.2],[re(.17,10,7),"#54d06a",.17,.6]],A=1.68}else if(y==="restos")b=[[_(2.1,.9,1.3),"#fff1dd",0,.45],[_(2.25,.16,1.45),M,0,.94],[g(.42,.6,.06),C,0,.3,.66],J(-.65,.48,.66,.5,.4),J(.65,.48,.66,.5,.4)],N=[[v(.6,.52,.2,24),"#f0a24a",0,-.3],[v(.66,.66,.13,24),"#7a3b1e",0,-.14],[_(1.06,.05,1.06,.02,1),"#ffd23c",0,-.05,0,0,.6],[v(.68,.68,.08,16),"#5fce5a",0,.02],[new xr(.62,24,10,0,ki,0,Math.PI/2),"#f3a94f",0,.06],...[0,1,2,3,4,5,6].map(q=>[re(.035,5,4),"#fff3d0",Math.cos(q*2.4)*.13*Math.sqrt(q+1),.64-.035*q,Math.sin(q*2.4)*.13*Math.sqrt(q+1)])],A=1.5;else if(y==="transport")b=[[_(2.3,.85,.95),"#f4fbff",0,.43,-.25],[R(1.3,.45,2.4),M,0,.84,-.25,0,Math.PI/2],[_(.55,1.75,.55),"#f4fbff",0,.87,-.2],[new pn(.5,.5,4),C,0,2,-.2,0,Math.PI/4],[v(.21,.21,.05,20),"#fff",0,1.4,.09,Math.PI/2],[g(.03,.15,.02),"#10183a",0,1.46,.13],[g(.12,.03,.02),"#10183a",.05,1.4,.13],[_(2.5,.06,.5,.02,1),"#5b647d",0,.03,.72],J(-.75,.45,.24,.42,.36),J(.75,.45,.24,.42,.36)],F=Z([[_(.95,.4,.36,.1),"#ff4d5e",0,.33],[_(.9,.08,.37,.02,1),"#fff",0,.24],[g(.78,.13,.38),"*",0,.4]],!1),F.position.z=.72;else if(y==="voiture")b=[[_(2.1,.12,1.4,.05),"#dfe6f5",0,.06],[_(.9,.9,.8),"#fff",-.6,.5,-.2],[_(1,.12,.9),M,-.6,.98,-.2],[v(.06,.06,1.5,8),"#fff",.2,.8,-.35],[v(.06,.06,1.5,8),"#fff",.95,.8,-.35],[_(1.35,.2,1.2,.06),M,.55,1.6,0],[_(.36,.7,.3,.05),C,.55,.45,-.15],[g(.22,.18,.02),"*",.55,.6,.01],J(-.6,.5,.21,.5,.35)],N=[[v(.02,.42,.5,20),M,0,.3],[re(.42,20,14),M,0,-.06],[re(.1,8,6),"#fff",-.16,.02,.32]],A=2.25;else if(y==="sorties"){b=[[_(1.9,.16,1.1),C,0,.08]];for(let q of[1,-1])for(let ge of[.3,-.3])b.push([v(.045,.07,1.6,7),"#fff",-q*.35,.85,ge,0,0,-q*.38]);N=[[new Jn(1,.045,6,36),M,0,0,.18],[new Jn(1,.045,6,36),M,0,0,-.18],[v(.1,.1,.66,10),"#fff",0,0,0,Math.PI/2]];for(let q=0;q<4;q++)for(let ge of[.18,-.18])N.push([g(2,.04,.04),"#fff",0,0,ge,0,0,q*Math.PI/4]);for(let q=0;q<8;q++){let ge=q*Math.PI/4;N.push([re(.15,10,8),["#ff4d5e","#35b6ff","#7a5cff","#33c46b"][q%4],Math.cos(ge),Math.sin(ge)])}A=1.6,W=!0}else y==="shopping"?(b=[[_(2.2,.95,1.3),"#fff",0,.48],[_(2.3,.14,1.4),M,0,.98],[g(.7,.7,.05),T,0,.35,.66],J(-.72,.45,.66,.55,.5),J(.72,.45,.66,.55,.5)],N=[[_(.95,1.02,.5,.05),M,0,0],[_(.97,.16,.52,.03),C,0,-.35],[new Jn(.22,.035,6,16,Math.PI),"#fff",0,.48,.2],[new Jn(.22,.035,6,16,Math.PI),"#fff",0,.48,-.2]],A=1.65):y==="animaux"?(b=[[_(1.7,.9,1.2),"#fff7e8",0,.45],[R(2,.75,1.4),M,0,.88],[v(.3,.3,.05,20),C,0,.42,.61,Math.PI/2],[g(.6,.42,.05),C,0,.21,.61]],N=[[v(.13,.13,.8,12),"#fff",0,0,0,0,0,Math.PI/2],...[[.42,.14],[.42,-.14],[-.42,.14],[-.42,-.14]].map(([q,ge])=>[re(.18,12,9),"#fff",q,ge])],A=2.1):y==="maison"?b=[[_(2,1,1.3),"#fff7e8",0,.5],[R(2.35,.95,1.55),M,0,.97],[_(.26,.7,.26,.03),C,.6,1.65,-.2],[g(.42,.66,.06),C,0,.33,.66],J(-.62,.55,.66,.42,.42),J(.62,.55,.66,.42,.42),J(0,1.35,.8,.3,.3)]:y==="sante"?(b=[[_(2.1,1.25,1.2),"#fff",0,.63],[_(2.2,.12,1.3),M,0,1.28],[g(.5,.6,.06),C,0,.3,.62],...[-.7,.7].flatMap(q=>[J(q,.4,.61,.42,.26),J(q,.88,.61,.42,.26)])],N=[[_(.95,.32,.26,.05),"#20c77a"],[_(.32,.95,.26,.05),"#20c77a"]],A=1.98):(b=[[_(2,1.15,1.2),"#fff",0,.58],[_(2.1,.14,1.3),M,0,1.18],[g(.5,.62,.06),C,0,.31,.62],...[-.66,.66].flatMap(q=>[J(q,.38,.61,.42,.26),J(q,.82,.61,.42,.26)])],N=[[new cs(.55),M],[new cs(.3),T,0,.02]],A=2);return{P:b,Q:N,y:A,tram:F,roue:W}},k=function(){B&&_e(B);let y=t.ambiance||"#f0283f",M=[[te(21.2,21.2,1.3,1.5),y,0,-1.66],[te(20.7,20.7,.1,1.3),"#ffc83a",0,-.34],[te(13.7,13.7,.1,.7),"%#46c07c",0,-.22]];{let T=new Zn,b=(F,W,q)=>{F.moveTo(W-q,W),F.lineTo(-W+q,W),F.quadraticCurveTo(-W,W,-W,W-q),F.lineTo(-W,-W+q),F.quadraticCurveTo(-W,-W,-W+q,-W),F.lineTo(W-q,-W),F.quadraticCurveTo(W,-W,W,-W+q),F.lineTo(W,W-q),F.quadraticCurveTo(W,W,W-q,W)};b(T,6.95,.9);let N=new gr;b(N,5.85,.6),T.holes.push(N);let A=new Zs(T,10);A.rotateX(-Math.PI/2),M.push([A,"#3a4263",0,.035]);for(let F=-5;F<=5;F++)for(let W of[-6.4,6.4])M.push([g(.42,.012,.06),"#fff",F,.045,W],[g(.06,.012,.42),"#fff",W,.045,F])}let C=[[-1,0],[1,0],[0,-1],[0,1]];for(let[T,b]of C){let A=b?23.2:22.4,F=9;for(let W=0;W<F;W++){let q=(W+.5)/F,ge=10.7+(A-10.7)*q,Re=-.62+Math.sin(q*Math.PI)*.75,be=Math.cos(q*Math.PI)*.17,Te=(A-10.7)/F+.05,de=b?Math.PI/2:0,Me=(xe,Ge,He,ze)=>{let at=b?He:T*ge,un=b?b*ge:He;M.push([xe,Ge,at,Re+ze,un,0,de,b?-b*be:T*be])};Me(_(Te,.18,1.7,.04,1),W%2?"#ffffff":"#ffe9c9",0,0);for(let xe of[.78,-.78])Me(_(Te-.03,.1,.1,.03,1),y,xe,.42),Me(g(.09,.42,.09),"#fff",xe,.22);W%3===1&&Me(g(.4,1.6,1.3),"#d8dff0",0,-.85)}}B=Q(Z(M)),B.updateMatrixWorld(),r.add(B),i()},Y=function(y,M,C,T=[]){let[b,N]=pe[y],A=[[te(M,C,1,1.8),"#ffd98a",b,-1.65,N],[te(M-.8,C-.8,.06,1.5),"%#46c07c",b,-.62,N],...T.map(W=>[W[0],W[1],b+(W[2]||0),(W[3]||0)-.42,N+(W[4]||0),W[5]||0,W[6]||0,W[7]||0])],F=Q(Z(A));r.add(F)},fs=function(){let y=wn;At.forEach((M,C)=>{let T=t.j,b=C===0?x(t.ambiance):C===T&&t.ici?new Ue("#ffcb3d"):C<=T?x("#6fe0a4").lerp(x("#7fa6e8"),y):x("#ffffff").lerp(x("#d5dbf8"),y);Ct[M.k].setColorAt(M.i,b)}),Ct.forEach(M=>M.instanceColor.needsUpdate=!0)},Sr=function(){let y=Pe<700,M=JSON.stringify([t.nb,t.j,t.jours,t.achats,t.fixes,t.revenu,y]);if(M===br)return;br=M,Ee.clearRect(0,0,2048,1024),ei=[];let C={};for(let T of t.achats)(C[T.j]=C[T.j]||[]).push(T);for(let T=0;T<32;T++){let b=At[T],N=b.w/3*256,A=b.d/3*256;if(Ee.save(),Ee.translate(T%8*256,(T>>3)*256),Ee.textAlign="center",Ee.textBaseline="middle",T===0){Ee.fillStyle="#fff",Ee.font="800 62px Outfit",Ee.fillText("Départ",N/2,A*.4),!y&&t.revenu?(Ee.font="600 44px Outfit",Ee.fillText("+"+t.revenu,N/2,A*.66)):(Ee.lineWidth=16,Ee.lineCap="round",Ee.strokeStyle="#ffc83a",Ee.beginPath(),Ee.moveTo(N*.76,A*.7),Ee.lineTo(N*.26,A*.7),Ee.moveTo(N*.42,A*.58),Ee.lineTo(N*.26,A*.7),Ee.lineTo(N*.42,A*.82),Ee.stroke()),Ee.restore();continue}if(T>t.nb){Ee.restore();continue}let F=C[T]||[],W=t.fixes.filter(xe=>xe.j===T),q=F.reduce((xe,Ge)=>xe+Ge.m,0),ge=b.w>b.d,Re=b.w===b.d,be=ge?N*.3:N/2,Te=ge?A/2:A*(Re?.7:.72),de=q&&!y;if(Ee.fillStyle="#141c40",Ee.font=`800 ${y?104:82}px Outfit`,Ee.fillText(t.jours[T-1],be,Te-(de&&ge?22:de?16:0)),de&&(Ee.font="600 46px Outfit",Ee.fillStyle="#4a5480",Ee.fillText(Math.round(q)+" €",be,Te+(ge?38:44))),W.length&&!F.length&&T!==t.j){let xe=y?3.6:3.1;Ee.save(),Ee.translate(ge?N*.72-12*xe:N/2-12*xe,ge?A/2-12*xe:A*.28-12*xe),Ee.scale(xe,xe),Ee.fillStyle="#e01f38",Ee.strokeStyle="#e01f38",Ee.lineWidth=2.4,Ee.lineCap=Ee.lineJoin="round";let Ge=W[0].trace;(Ge.match(/<path[^>]*d="([^"]+)"/g)||[]).forEach(He=>Ee.stroke(new Path2D(He.match(/d="([^"]+)"/)[1])));for(let He of Ge.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g))Ee.beginPath(),Ee.arc(+He[1],+He[2],+He[3],0,ki),Ee.stroke();for(let He of Ge.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g))Ee.strokeRect(+He[1],+He[2],+He[3],+He[4]);Ee.restore()}let Me=0;for(let xe of F){let Ge=gt(Math.round(xe.m/9),1,9);for(let He=0;He<Ge&&Me<13&&ei.length<St;He++,Me++)ei.push([b.x+(ge?.68:0)+rt(-.03,.03),.26+Me*.12,b.z+(ge?0:-.62)+rt(-.03,.03),xe.c,T])}Ee.restore()}$e.needsUpdate=!0,kn()},kn=function(y=-1,M=1){ei.forEach((C,T)=>{let b=C[1],N=En;y>=0&&T>=y&&(b+=(1-M)*(6+(T-y)*1.2)),b+=At[C[4]].h,ie(_i,T,C[0],b,C[2],N),ie(Hi,T,C[0],b+.06,C[2],N),ce(_i,T,C[3])}),_i.count=Hi.count=ei.length,j(_i),j(Hi),i()},gs=function(){let y=JSON.stringify([$t,t.quartiers.map(A=>[A.id,A.c,A.type])]);if(y===ms)return!1;ms=y;let M=Object.fromEntries(Kt.map(A=>[A.id,A.hs.map(F=>F.la)]));Kt.forEach(A=>{_e(A.g)}),Kt=[],E=[],w.forEach(A=>A.count=0);let C=t.quartiers.length,T=$t?2:3,b=0,N=0;return t.quartiers.forEach((A,F)=>{let W=$t?5.35:3.52,q=$t?3.52:5.35,ge=Math.ceil(C/T),Re=(F/T|0)===ge-1?C-(ge-1)*T:T,be=(F%T-(Re-1)/2)*(W+.2),Te=((F/T|0)-(ge-1)/2)*(q+.2),de=A.c,Me=new Pn;Me.position.set(be,.04,Te);let xe=$t?-1.45:0,Ge=$t?-.45:-1.55,He=$t?1.02:1.12,ze=z(A.type,de),at=$t?[[.35,-.95],[1.3,-.95],[2.2,-.95],[.8,.12],[1.8,.12]]:[[-1.08,-.02],[0,-.02],[1.08,-.02],[-.6,1.12],[.6,1.12]],un=Z([[new yr(W,.3,q,3,.14),de],[new yr(W-.34,.12,q-.34,2,.06),f(de,.58),0,.13],...at.map(([zt,Xn])=>[_(.9,.05,.86,.02,1),f(de,.3),zt,.2,Xn])]);Me.add(un);let Ht=Z(ze.P);Ht.position.set(xe,.19,Ge),Ht.scale.setScalar(He),Me.add(Ht);let yt=null;ze.Q&&(yt=Z(ze.Q,!ze.roue),yt.position.set(xe,.19+ze.y*He,Ge),yt.scale.setScalar(He),Me.add(yt)),ze.tram&&(ze.tram.position.z=ze.tram.position.z*He+Ge,ze.tram.position.y=.19,ze.tram.position.x=xe,ze.tram.scale.setScalar(He),Me.add(ze.tram)),ie(Fe,N++,be+xe,.245,Te+Ge+.1,3.6,1,2.6),ie(Ie,24+F,be+xe,.28,Te+Ge+1.1,3.6,1,3);let Ei=at.map(([zt,Xn],Ur)=>{let Ho=(Ur+F)%5,ca={t:Ho,i:w[Ho].count++,x:be+zt,y:.24,z:Te+Xn,sx:1e-4,sy:1e-4,rz:0,la:!1,cx:0};return ce(w[Ho],ca.i,de),V(ca),E.push(ca),ca});M[A.id]&&Ei.forEach((zt,Xn)=>{zt.la=M[A.id][Xn],zt.sx=zt.sy=zt.la?1:1e-4,V(zt)}),r.add(Me),Kt.push({id:A.id,c:de,g:Me,to:yt,roue:ze.roue,ty:yt?yt.position.y:0,tram:ze.tram,tx:xe,hs:Ei,cx:be,cz:Te,w:W,d:q,ancre:ut(be,.35,Te+q/2-.12)})}),Fe.count=N,Ie.count=24+C,w.forEach(j),j(Fe),j(Ie),L(),i(),!0},se=function(y,M=0){for(let C of Kt){let T=ee(C);C.hs.forEach((b,N)=>{let A=N<T;if(A===b.la)return;b.la=A;let F=.24;if(!y||Gt.matches){b.sx=b.sy=A?1:1e-4,b.y=F,b.rz=0,V(b);return}if(A)gn(.62,M+N*.06+rt(0,.12),W=>{let q=Math.min(1,W*1.7);b.y=F+(1-q*q)*5;let ge=W<.59?0:Math.sin((W-.59)/.41*Math.PI*2.5)*(1-W)*.55;b.sx=1+ge,b.sy=Math.max(.01,Math.min(1,W*4)*(1-ge)),V(b)},()=>{b.sx=b.sy=1,b.y=F,V(b)}),Cn(M+N*.06+.36,()=>{Son.maison(N),Ji(b.x,.4,b.z,5,"#fff")});else{let W=rt(-.5,.5);gn(.75,M+(T-N+5)*.05,q=>{b.y=F-q*q*1.6,b.rz=Math.sin(q*22)*.09*(1-q)+W*q*.5,b.sx=b.sy=Math.max(.001,1-q*q*.7),V(b)},()=>{b.sx=b.sy=1e-4,b.rz=0,b.y=F,V(b)}),Cn(M,()=>{Ji(b.x,.4,b.z,14,C.c),Son.maison(1)})}})}},it=function(y,M,C){let b=2*(M-.9),N=Math.PI/2*.9,A=b+N;y=(y%(4*A)+4*A)%(4*A);let F=y/A|0,W=y-F*A,q,ge,Re;if(W<b)q=-(M-.9)+W,ge=-M,Re=0;else{let Me=(W-b)/.9;q=M-.9+Math.sin(Me)*.9,ge=-(M-.9)-Math.cos(Me)*.9,Re=-Me}let be=F*Math.PI/2,Te=Math.cos(be),de=Math.sin(be);return[q*Te-ge*de,q*de+ge*Te,Re-be+(C<0?Math.PI:0)]},Tr=function(){let y=JSON.stringify(t.port);if(y===ti)return;let M=new Set(We.map(T=>T.id)),C=!!ti;ti=y,We=[],Vi=[],t.port.forEach((T,b)=>{let N=0;T.ops.slice(0,10).forEach(A=>{let[F,W,q]=Ro(b,N);We.push({id:A.i,x:F,y:W,z:q,c:A.c,k:gt(.62+A.m/90,.62,1),dy:0,q:A.q,neuf:C&&!M.has(A.i)}),N++}),Vi.push({nom:T.nom,t:T.t,h:Math.min(5,N)*.62,ici:T.ici,x:pe.achats[0]+(b-3)*2.02})}),We=We.slice(0,130),ni()},ni=function(){We.forEach((y,M)=>{ie(Nt,M,y.x+(y.dx||0),y.y+y.dy,y.z+(y.dz||0),y.k,1,1),ce(Nt,M,y.c)}),Nt.count=We.length,j(Nt),i()},Po=function(y){let M=Object.fromEntries(Qe.map(N=>[N.id,N.k])),C=Math.min(6,t.projets.length),T=Math.min(4.6,13/Math.max(1,C)),b=Math.min(1,T/3.4);Qe=t.projets.slice(0,6).map((N,A)=>({id:N.id,c:N.c,x:pe.epargne[0]+(A-(C-1)/2)*T,z:pe.epargne[1],e:b,k:M[N.id]??N.k,but:N.k})),Wt();for(let N of Qe)if(y&&N.k!==N.but&&!Gt.matches){let A=N.k,F=N.but;gn(1.1,.35,W=>{N.k=A+(F-A)*W,Wt()},()=>{N.k=F,Wt();let W=-.1+F*10*mn*N.e;F>=1?Uc(ut(N.x,W,N.z)):Ji(N.x,W,N.z,22,N.c)})}else N.k=N.but;Wt()},Wt=function(){let y=0,M=0,C=0,T=0;Qe.forEach((b,N)=>{let A=b.e,F=-.55;ie(ji,N,b.x,F,b.z,A),ce(ji,N,b.c);let W=Math.min(1,b.k)*10;for(let q=0;q<10;q++){let ge=gt(W-q,0,1),Re=A*(1-q*.027),be=F+(.16+q*mn)*A;ge>.02&&(ie(Wi,y,b.x,be,b.z,Re,A*ge,Re),ce(Wi,y++,f(b.c,q%2?.18:0))),ge<.98&&ie(Xi,M++,b.x,be+(ge*mn+(1-ge)*mn/2)*A,b.z,Re,(1-ge)*A,Re)}b.k>=1?ie(qi,C++,b.x,F+(.16+10*mn)*A,b.z,A):(b.g=T,ie(Yi,T,b.x+1.45*A,F,b.z-1.45*A,A),T++)}),ji.count=Qe.length,Wi.count=y,Xi.count=M,qi.count=C,Yi.count=wr.count=T,[ji,Wi,Xi,qi,Yi].forEach(j),i()},_s=function(){let y=JSON.stringify(t.factures);if(y===on)return;on=y,ht.children.slice().forEach(_e);let M=t.factures,C=M.length,T=Math.min(2,12.6/Math.max(1,C)),b=C*T+2.2,N=-b/2,A=Math.max(1,...M.map(Re=>Re.m)),F=T*.9,W=Re=>[-Re*.3,Re*.3].flatMap(be=>[.42,-.42].map(Te=>[v(.17,.17,.08,12),"#10183a",be,.2,Te,Math.PI/2])),q=[[_(1.9,.16,.8,.03,1),"#10183a",0,.34],[v(.38,.38,1.15,18),"#8a6bff",-.3,.82,0,0,0,Math.PI/2],[v(.4,.4,.1,18),"#ffd02e",-.62,.82,0,0,0,Math.PI/2],[_(.75,1.15,.86,.05,1),"#8a6bff",.6,.98],[_(.95,.12,1.02,.04,1),"#ffd02e",.6,1.6],[g(.4,.36,.9),"*",.6,1.15],[v(.17,.12,.5,12),"#10183a",-.6,1.35],[v(.11,.11,.08,12),"*",-.92,.85,0,0,0,Math.PI/2],[_(.25,.24,.8,.03,1),"#f0283f",-1,.28],...W(1.8)],ge=Z(q);ge.position.x=N+1.05,ht.add(ge),ht.fumee=N+.45,Ot=M.map((Re,be)=>{let Te=.55+1.35*Math.sqrt(Re.m/A),de=Re.e==="ok",Me=de?"#c3cbe0":Re.c,xe=N+2.2+T*(be+.5),Ge=[[_(F,.14,.8,.02,1),"#10183a",0,.33],[g(T-F+.1,.07,.1),"#10183a",-T/2,.33],[_(F*.94,Te,.84,.05,1),Me,0,.4+Te/2],[_(F*1,.12,.94,.04,1),de?"#20c77a":Re.e==="miss"?"#f0283f":"#ffffff",0,.44+Te],...W(F)];Te>.8&&Ge.push([g(F*.6,.24,.87),"*",0,.4+Te*.66]);let He=Z(Ge);return He.position.x=xe,ht.add(He),{...Re,h:.5+Te,X:pe.factures[0]+xe,w:F}}),i()},Ks=function(){let y=JSON.stringify(t.mois);if(y===Er)return;let M=!!Er;Er=y,An.children.slice().forEach(_e);let C=t.mois,T=C.length,b=C[T-1].lim>0,N=Math.max(...C.map(ge=>Math.max(ge.dep,b?ge.lim:0)),1),A=Math.min(3,13.4/T),F=A/2.35,W=ge=>(ge-(T-1)/2)*A,q=ge=>ge/N*Dt;if(Xt=C.map((ge,Re)=>{let be=ge.vide?.08:Math.max(.15,q(ge.dep)),Te=b&&ge.dep>ge.lim?q(ge.lim):be,de=ge.vide?[[_(1.55*F,.08,1.55,.02,1),"#b9c3dd",0,.04]]:[[_(1.55*F,Te,1.55,.08),"#58b0ff",0,Te/2],[_(1.68*F,.12,1.68,.05),"#fff",0,be]];if(be>Te&&de.push([_(1.56*F,be-Te,1.56,.04),"#f0283f",0,(be+Te)/2]),!ge.vide)for(let xe=.45;xe<be-.25;xe+=.52)de.push([g(1.58*F,.2,1.1),"*",0,xe],[g(1.1*F,.2,1.58),"*",0,xe]);let Me=Z(de);return Me.position.set(W(Re),.06,0),An.add(Me),{g:Me,h:be,...ge,X:pe.bilan[0]+W(Re),e:F}}),ii.v=0,b){let ge=[],Re=[],be=Math.max(5,T*A+.5),Te=[],de=0;C.forEach((ze,at)=>{let un=at?W(at)-A/2:-be/2,Ht=at<T-1?W(at)+A/2:be/2,yt=Math.max(1,Math.round((Ht-un)/.5)),Ei=q(ze.lim);for(let zt=0;zt<yt;zt++)Re.push([g((Ht-un)/yt,.24,.14),de++%2?"#ffffff":"#e8132f",un+(zt+.5)*(Ht-un)/yt,Ei,1.08]);Te.push(Ei)});for(let[ze,at]of[[-be/2,Te[0]],[be/2,Te[T-1]]])ge.push([v(.09,.11,at+.3,10),"#10183a",ze,(at+.3)/2,1.08],[re(.17,12,8),"#ffd02e",ze,at+.38,1.08],[v(.26,.3,.12,14),"#10183a",ze,.06,1.08]);An.add(Z(ge),new xt(O(Re,0),vs));let Me=Pe<900?Pe/16.6:Pe*.6/16.6,xe=Math.min(T,Math.max(1,Math.ceil((Pe<900?128:150)/Me/A))),Ge=window.placeLimite(C,xe),He=(Pe<900?19:23)/Me;ii.v=1,ii.p.set(pe.bilan[0]+(Ge<0?0:(W(Ge)+W(Ge+xe-1))/2),Ge<0?-.55+Te[T>>1]:-.43+Math.max(...Te.slice(Ge,Ge+xe))+He,1.2)}M&&pt==="bilan"&&Hn(0),i()},ed=function(){if(xs===t.pion)return;xs=t.pion,xi.children.slice().forEach(_e);let y=(M,C=0,T=0,b=0,N=0)=>{let A=new xt(M,Pc);A.position.set(C,T,b),A.rotation.y=N,A.castShadow=!0,xi.add(A)};if(xs==="chapeau")y($s([[0,.02],[.9,.1],[.97,.18],[.93,.22],[.6,.16],[.56,.2],[.57,.42],[.54,.44],[.56,1.2],[.6,1.33],[.55,1.38],[0,1.38]]));else if(xs==="coupe"){y($s([[0,0],[.5,0],[.5,.12],[.36,.16],[.32,.3],[.1,.4],[.09,.7],[.2,.78],[.5,1.05],[.62,1.5],[.64,1.85],[.6,1.86],[.55,1.5],[.4,1.15],[0,1]]));for(let M of[1,-1])y(new Jn(.24,.055,8,24),M*.68,1.42)}else if(xs==="fusee"){y($s([[0,.3],[.3,.3],[.36,.45],[.42,.9],[.36,1.4],[.2,1.8],[0,2.05]]));for(let M=0;M<3;M++){let C=new Zn([[.3,.9],[.85,.35],[.85,0],[.3,.35]].map(b=>new ye(...b))),T=new Gi(C,{depth:.08,bevelSize:.02,bevelThickness:.02});T.translate(0,0,-.04),y(T,0,0,0,M*ki/3+.5)}}else y($s([[0,0],[.62,0],[.66,.08],[.62,.2],[.46,.28],[.42,.36],[.27,.55],[.21,.95],[.22,1.12],[.36,1.18],[.36,1.24],[.2,1.28],...Qu(.37,1.6,.6)]));xi.scale.setScalar(1.12),i()},Lc=function(y,M,C=.12){return new Promise(T=>{if(Gt.matches||M<=y)return Cr(M),T();Ar=!0;let b=y;(function N(){if(b>=M)return Ar=!1,Cr(M),Ji(kt.position.x,.3,kt.position.z,16,"#ffd34d"),T();let A=Io(b),F=Io(b+1),W=Math.atan2(F.x-A.x,F.z-A.z);gn(C,0,q=>{kt.position.lerpVectors(A,F,q),kt.position.y=.2+Math.sin(q*Math.PI)*1.15,xi.rotation.x=Math.sin(q*Math.PI)*.22,kt.rotation.y=W,xi.scale.set(1.12,1.12*(1+Math.sin(q*Math.PI)*.12),1.12),Zi.position.set(kt.position.x,.23,kt.position.z),i()},()=>{Son.pas(b),At[(b+1)%32].h=-.16,b++,N()})})()})},Ji=function(y,M,C,T,b){if(!Gt.matches)for(let N=0;N<T;N++){let A=rt(0,ki),F=rt(1,3.2);Uo(y,M,C,Math.cos(A)*F,rt(1.5,4.5),Math.sin(A)*F,N%3?b:"#fff",rt(.5,.95),rt(.5,1.1))}},Uc=function(y){if(!Gt.matches)for(let M=0;M<4;M++)Cn(M*.28,()=>{let C=y.x+rt(-2.4,2.4),T=y.y+rt(1,2.6),b=y.z+rt(-1,1),N=["#ffc83a","#ff4d5e","#35b6ff","#3ddc84","#c77dff"];for(let A=0;A<60;A++){let F=rt(0,ki),W=Math.acos(rt(-1,1)),q=rt(3,6);Uo(C,T,b,Math.sin(W)*Math.cos(F)*q,Math.cos(W)*q+1.5,Math.sin(W)*Math.sin(F)*q,N[(A+M)%5],rt(.9,1.7),rt(.6,1.2))}})},gn=function(y,M,C,T){yi.push({d:y,t:Ki+M,f:C,fin:T})},Cn=function(y,M){yi.push({d:0,t:Ki+y,f:()=>{},fin:M})},td=function(){let y=Pe>=900;return pt==="accueil"?y?{x:Math.max(340,Pe*.2),y:104,w:Pe-Math.max(340,Pe*.2)-14,h:et-104-(et>820?86:78)}:et<520?{x:Pe*.3,y:0,w:Pe*.7,h:et-60}:{x:0,y:Pe<700&&et>720?250:292,w:Pe,h:et-(Pe<700&&et>720?250:292)-84}:y?{x:0,y:86,w:Pe-Math.min(540,Pe*.42),h:et-110}:et<520?{x:0,y:0,w:Pe*.42,h:et-64}:{x:0,y:58,w:Pe,h:et*.4-58}},Qs=function(y=pt){pt=y;let M=td(),C=2*Math.tan(e.fov*Math.PI/360),T,b,N,A=0,F=.93;y==="accueil"||y==="mois"?(T=Pe<900?21.9:23.4,b=Pe>=900&&y==="accueil"?22.6:20.8,N=[0,0,Pe>=900&&y==="accueil"?1.1:.35],F=Pe<900&&et>520?1.2:.98,Pe>=900&&y==="accueil"&&(A=-.07),y==="mois"&&(F=.75,A=.12)):y==="epargne"?(T=14.8,b=9.6,N=[0,2.7,pe.epargne[1]],F=.17,A=-.1):y==="bilan"?(T=16.6,b=8.6,N=[pe.bilan[0],2.1,0],F=.17,A=.12):y==="factures"?(T=16.4,b=8,N=[pe.factures[0],1.35,pe.factures[1]],F=.3,A=-.1):(T=16,b=8,N=[pe.achats[0],.9,-.6],F=.4,A=-.14),Pe>=900&&y!=="accueil"&&y!=="mois"&&(F+=.03),dt.x=N[0],dt.y=N[1],dt.z=N[2],dt.r=Math.max(b/(C*M.h/et),T/(C*M.w/Pe*Pe/et)),dt.a=A,dt.b=F,dt.ox=Pe/2-(M.x+M.w/2),dt.oy=et/2-(M.y+M.h/2),ln.a=ln.b=0,ln.z=1,Nn()},Do=function(){Ut.setPixelRatio(No()),Ut.setSize(Pe,et,!1),st.material.uniforms.e.value=et*No();let y=Si==="belle"?2048:cn>=4||Si==="legere"?896:Pe<900?1024:1280;a.shadow.mapSize.x!==y&&(a.shadow.mapSize.set(y,y),a.shadow.map&&(a.shadow.map.dispose(),a.shadow.map=null)),i(),Dc=Ki+.6,ea=Ms=0},Oo=function(){Pe=innerWidth,et=innerHeight;let y=Pe<900&&et>Pe;e.aspect=Pe/et,Do(),(y!==$t||!Kt.length)&&($t=y,gs()&&se(!1),Pr(wn)),Sr(),Qs(),ta()},ta=function(){bs.style.visibility=pt==="mois"&&Pe<360?"hidden":"",bs.classList.toggle("etiq-mini",Pe<900&&(et<=520||pt==="mois"||Pe<360&&pt==="epargne"));let y=[],M=(T,b,N)=>y.push({h:T,p:b,pr:N});if(pt==="accueil"||pt==="mois"){if(Kt.forEach(T=>{let b=t.quartiers.find(N=>N.id===T.id);b&&M(`<button class="etq" data-a="cat" data-x="${hn(b.id)}" style="--c:${b.c}"><b>${hn(b.nom)}</b><strong class="${b.max>0&&b.reste<0?"moins":""}">${hn(b.txt)}</strong>${b.max>0?"":"<small>dépensés</small>"}</button>`,T.ancre)}),Pe>=900&&pt==="accueil")for(let[T,b,N,A]of[["achats",-12.6,2.1,"g"],["epargne",3.5,-12.4,"h"],["bilan",12.7,2.1,"d"],["factures",3.5,12.6,"b"]]){let F=t.panneaux[T];M(`<button class="pan ${A}" data-a="onglet" data-x="${F.x}"><b>${hn(F.nom)}</b><small>${hn(F.t)}</small></button>`,ut(b,.2,N))}}else if(pt==="epargne")Qe.forEach(T=>{let b=t.projets.find(N=>N.id===T.id);M(`<button class="etq haut" data-a="env" data-x="${hn(b.id)}" style="--c:${b.c}"><b>${hn(b.nom)}</b><strong>${Math.floor(b.k*100)} %</strong></button>`,ut(T.x,-.55,T.z+2.5))});else if(pt==="bilan"){let T=Xt.length,b=(Pe<900?Pe:Pe*.6)/16.6*(T>1?Xt[1].X-Xt[0].X:3),N=b>=50,A=b<68?"":" €";Xt.forEach(F=>M(`<div class="etq nue mo mob${A?"":" ser"}${F.vide?" vide":F.dep>F.lim&&F.lim?" trop":""}"><b>${hn(b<34?F.nom[0]:F.nom)}</b>${N&&!F.vide?`<strong>${Math.round(F.dep).toLocaleString("fr-FR")}${A}</strong>`:""}</div>`,ut(F.X,-.75,2.3))),ii.v&&M(`<div class="etq lpan">${hn(t.motLimite)}</div>`,ii.p)}else if(pt==="factures"){let T=(Pe<900?et<520?Pe*.42:Pe:Pe*.6)/16.4*(Ot.length>1?Ot[1].X-Ot[0].X:2),b=T>=56,N=Ot.find(A=>A.e!=="ok"&&A.ix>=0);Ot.forEach(A=>M(`<div class="etq nue mo wag ${A.e}">${A.ic}<b>${A.j}</b>${b?`<strong>${hn(A.court)}</strong>`:""}</div>`,ut(A.X,-.75,pe.factures[1]+2.5))),N&&M(`<button class="etq haut" data-a="fixe" data-x="${N.ix}" style="--c:${N.c}"><b>${hn(N.nom)}</b><strong>${hn(N.t)}</strong></button>`,ut(N.X,N.h+(Pe<900?1.5:.75),pe.factures[1]+.6))}else pt==="achats"&&(Vi.forEach(T=>{M(`<div class="etq nue mo${T.ici?" sel":""}"><b>${hn(T.nom)}</b></div>`,ut(T.x,-.6,2.75)),T.t&&M(`<div class="etq nue"><strong>${hn(T.t)}</strong></div>`,ut(T.x,-.1+T.h+.35,.95))}),t.aClasser&&M(`<button class="pan q" data-a="classer"><b>${t.aClasser} à classer</b><small>Range-${t.aClasser>1?"les":"le"}</small></button>`,ut(pe.achats[0]-5.4,3.4,-2.4)));let C=y.map(T=>T.h).join("");C!==Fc&&(bs.innerHTML=C,Fc=C),Bc=y.map((T,b)=>({e:bs.children[b],p:T.p,t:"",l:pt==="epargne"||/etq haut/.test(T.h)||/class="pan/.test(T.h)?bs.children[b].offsetWidth/2+8:0})),Ss=!0},nd=function(){for(let y of Bc){zo.copy(y.p).project(e);let M=(zo.x+1)/2*Pe,C=y.l?gt(M,y.l,Pe-y.l):M,T=(1-zo.y)/2*et,b=`translate(${C.toFixed(1)}px,${T.toFixed(1)}px) translate(-50%,-50%)`;b!==y.t&&(y.t=b,y.e.style.transform=b)}},Bo=function(y){let M=st.material.uniforms;st.visible=!!y&&!Gt.matches,y&&(M.k.value=y[0],M.v.value=y[2],M.x.value=y[3],M.c1.value.set(y[4]),M.c2.value.set(y[5]),st.geometry.setDrawRange(0,Si==="legere"?y[1]>>1:y[1]))},Fo=function(y,M){if(y===ia)return;let C=vn,T=Gc[y],b=st.material.uniforms;if(ia=y,!C||M||Gt.matches||na)return vn={...T},b.op.value=1,Bo(T.p),Pr(wn);let N=!1;gn(1.5,0,A=>{if(ia!==y)return;let F=A*A*(3-2*A);vn={v:C.v.clone().lerp(T.v,F),a:C.a.clone().lerp(T.a,F),b:C.b.clone().lerp(T.b,F)};for(let W of["s","g","c","nu","ar"])vn[W]=C[W]+(T[W]-C[W])*F;A<.4?b.op.value=1-A/.4:(N||(N=!0,Bo(T.p)),b.op.value=(A-.4)/.6),Pr(wn)}),Nn()},Pr=function(y){wn=y;let M=(T,b)=>x(T).lerp(x(b),y);d.value=y,u.value.copy(M("#ffffff","#7f97ff")).multiplyScalar(.07+.07*y),Ut.toneMappingExposure=1.05,s.color.copy(M("#dceaff","#a7b4f5")),s.groundColor.copy(M("#c79a86","#4a4590")),s.intensity=1.25-.05*y,a.color.copy(M("#ffe6bd","#c3d0ff")),a.intensity=3.1-1.75*y,ve.opacity=y*.95,Be.opacity=y*.3,Ne.opacity=y*.62,Le.opacity=.42+.14*y;let C=$.uniforms;C.a.value.copy(M("#19b9d3","#132a73")),C.b.value.copy(M("#0a7cb8","#080f35")),C.c.value.copy(M("#86efdd","#2c56b8")),C.h.value.copy(M("#a6e3f2","#1c2b6b")),ae.material.uniforms.h.value.copy(M("#a6e3f2","#1c2b6b")),ae.material.uniforms.z.value.copy(M("#3a9fe8","#060b2a"));{let T=Ae.material.uniforms;T.a.value.copy(M("#ffffff","#7683bd")),T.b.value.copy(M("#a4c0e4","#38447f")),T.l.value.copy(M("#ffe2b0","#8fa4ea")).multiplyScalar(1-.45*y),C.z.value.copy(M("#3a9fe8","#0a1038")),C.s.value.copy(M("#fff0c8","#a9beff")).multiplyScalar(1-.35*y)}if(vn){let{g:T,c:b}=vn,N=(F,W)=>F.lerp(ra.copy(id).lerp(rd,y),T*W);o.value.copy(vn.v),l.value.copy(vn.a),c.value.copy(vn.b),h.value=vn.s,a.intensity*=1-.5*T,a.color.lerp(ra.set("#ffb765"),b*.6*(1-y)),s.intensity*=1+.12*T,N(s.color,.4);for(let[F,W]of[["a",.78],["b",.7],["c",.6],["h",.8],["z",.8]])N(C[F].value,W);C.gris.value=T,C.s.value.multiplyScalar(1-.85*T);for(let F of["h","z"])N(ae.material.uniforms[F].value,.85);ae.material.uniforms.h.value.lerp(ra.set("#ffd9a0"),b*.4*(1-y)),C.h.value.lerp(ra,b*.4*(1-y)),ae.material.uniforms.ar.value=vn.ar*(1-y);let A=Ae.material.uniforms;N(A.a.value,.55),N(A.b.value,.6),A.l.value.multiplyScalar(1-.7*T),Ae.geometry.instanceCount=Math.round(vn.nu)}fs(),i()},oa=function(y){if($i||(Qi=requestAnimationFrame(oa)),y-Vc<10)return;Vc=y,aa++;let M=yi.length||Vn.length||Mi||Ar||Wn.size,C=document.documentElement.classList.contains("feu")||document.getElementById("ob").classList.contains("on")||Jt.cachee;if(C&&!yi.length&&aa%30)return;let T=Pe<900,b=y-kc,N=!M&&b>(T?2500:5e3);if(N&&(T&&b>45e3&&!n&&!Ss||aa%(T?b>15e3?4:2:b>25e3?3:2)))return;let A=y/1e3,F=A-sa;sa=A;let W=Math.min(.05,F||.016);Ki+=Math.min(.12,F||.016);let q=Gt.matches?0:W;Mt+=q,he.value=Mt;for(let de=yi.length-1;de>=0;de--){let Me=yi[de];if(Ki<Me.t)continue;let xe=Me.d?Math.min(1,(Ki-Me.t)/Me.d):1;Me.f(xe),xe>=1&&(yi.splice(de,1),Me.fin&&Me.fin())}let ge=Gt.matches?1:1-Math.exp(-W*bi);for(let de in Xe){let Me=de==="a"?dt.a+ln.a:de==="b"?gt(dt.b+ln.b,.1,1.35):de==="r"?dt.r*ln.z:dt[de];Xe[de]+=(Me-Xe[de])*ge,Math.abs(Me-Xe[de])<1e-4&&(Xe[de]=Me)}let Re=[Xe.x,Xe.y,Xe.z,Xe.r,Xe.a,Xe.b,Xe.ox,Xe.oy,Pe,et],be=Re.some((de,Me)=>de!==Hc[Me]);if(be){Hc=Re;let de=Math.cos(Xe.b);e.position.set(Xe.x+Math.sin(Xe.a)*de*Xe.r,Xe.y+Math.sin(Xe.b)*Xe.r,Xe.z+Math.cos(Xe.a)*de*Xe.r),e.lookAt(Xe.x,Xe.y,Xe.z),e.setViewOffset(Pe,et,Xe.ox,Xe.oy,Pe,et),e.near=Math.max(.5,Xe.r-48),e.far=Xe.r+190,e.updateProjectionMatrix(),e.updateMatrixWorld(),ae.position.set(e.position.x,-1.3,e.position.z),Ae.material.uniforms.C.value.copy(e.position),st.material.uniforms.o.value.set(Xe.x,0,Xe.z);let Me=Math.round(Xe.x/3)*3,xe=Math.round(Xe.z/3)*3;(a.target.position.x!==Me||a.target.position.z!==xe)&&(a.position.set(Me-11,23,xe+12),a.target.position.set(Me,0,xe),i())}let Te=de=>Math.abs(Xe.x-pe[de][0])>21||Math.abs(Xe.z-pe[de][1])>24;if(!Te("accueil")){for(let xe of Kt)xe.to&&(xe.roue?xe.to.rotation.z=Mt*.35:(xe.to.rotation.y=Math.sin(Mt*.5+xe.cx)*.7,xe.to.position.y=xe.ty+Math.sin(Mt*1.6+xe.cx)*.07)),xe.tram&&(xe.tram.position.x=xe.tx+Math.sin(Mt*.6)*.72);ke.forEach((xe,Ge)=>{xe.s+=xe.v*xe.sens*q;let[He,ze,at]=it(xe.s,xe.k,xe.sens);ie(je,Ge,He,.03,ze,1,1,1,at),ie(Je,Ge,He,.03,ze,1,1,1,at),ie(qe,Ge,He,.05,ze,1.3,1,.95,at)}),ie(qe,5,kt.position.x,.22+0*Mt,kt.position.z,2.1,1,2.1),je.instanceMatrix.needsUpdate=Je.instanceMatrix.needsUpdate=qe.instanceMatrix.needsUpdate=!0,Ar||(xi.position.y=Math.abs(Math.sin(Mt*2.1))*.13,xi.rotation.x*=.9,kt.rotation.y+=(Math.sin(Mt*.6)*.5-kt.rotation.y)*.05);let de=1+Mt*.7%1*.8;Zi.scale.set(de,1,de),Zi.material.opacity=Gt.matches?.6:.9*(1-Mt*.7%1);let Me=!1;At.forEach((xe,Ge)=>{let He=(Ge===Lr?.3:0)-xe.h;Math.abs(He)>.002&&(xe.h+=He*(1-Math.exp(-W*11)),Math.abs((Ge===Lr?.3:0)-xe.h)<.002&&(xe.h=Ge===Lr?.3:0),vi(xe,Ge),Me=!0)}),Me&&kn(Ti.n,Ti.k)}if(!Te("epargne")){for(let de of Qe)de.k<1&&de.g!==void 0&&ie(wr,de.g,de.x+1.45*de.e,-.55+8.1*de.e,de.z-1.45*de.e,de.e,de.e,de.e,Math.sin(Mt*.35+de.x)*.8+.6);wr.instanceMatrix.needsUpdate=!0}if(!Te("achats")){let de=pe.achats[0]+Math.sin(Mt*.16)*6;Rt.position.x=de,tt.position.set(de,2.9+Math.sin(Mt*.55)*.7,-.9+Math.sin(Mt*.31)*1.4)}pt==="factures"&&!Gt.matches&&Mt-(ht.pf||0)>.55&&(ht.pf=Mt,Uo(ht.position.x+ht.fumee,1.35,pe.factures[1]+.6,.5,4.2,0,"#ffffff",.9,1.1)),Ae.visible=Xe.b<.62,ae.visible=Xe.b<.72,fn.position.set((Mt*.5+20)%120-60,-1.2+Math.sin(Mt*1.2)*.05,-42),fn.rotation.z=Math.sin(Mt)*.05,an.visible&&(an.rotation.z=Math.sin(Mt*1.1)*.012);for(let de=Vn.length-1;de>=0;de--){let Me=Vn[de];if(Me.t+=W,Me.t>Me.vie){Vn.splice(de,1);continue}Me.vy-=9*W,Me.x+=Me.vx*W,Me.y+=Me.vy*W,Me.z+=Me.vz*W,Me.r+=Me.w*W}if((Vn.length||Rr.count)&&(Vn.forEach((de,Me)=>{let xe=de.s*Math.min(1,(de.vie-de.t)*4);Rr.setMatrixAt(Me,D.compose(G.set(de.x,de.y,de.z),U.setFromEuler(H.set(de.r,de.r*.7,de.r*.4)),X.set(xe,xe,xe))),ce(Rr,Me,de.c)}),Rr.count=Vn.length,j(Rr)),(be||Ss)&&(nd(),od(),Ss=!1),la){la=null;let de=Jc(Wc,Xc),Me=de&&de.t==="jour"?de.id:-1;Me!==Lr&&(Lr=Me,Nn()),Kn.style.cursor=de?"pointer":"grab"}if(n>0&&(n>1||aa%2===0||!yi.length)&&(Ut.shadowMap.needsUpdate=!0,n--),sd(),Ut.render(r,e),Si==="auto"&&Ki>Dc&&!N&&!C&&F<.5&&location.hash!=="#net"&&(ea++,Ms+=F,Ms>.9)){let de=Ms/ea;if(ea=Ms=0,de>.0215&&cn<ys.length-1){Oc=Math.max(Oc,cn+1),cn+=de>.04?2:1,cn=Math.min(cn,ys.length-1),Do();try{localStorage.setItem(Nc,JSON.stringify({c:cn,w:Pe,t:Date.now()}))}catch{}}}},Jc=function(y,M){qc.set(y/Pe*2-1,1-M/et*2),jc.setFromCamera(qc,e);let C=jc.ray,T=1e9,b=null,N=(A,F,W,q,ge,Re,be)=>{if(Go.min.set(A,F,W),Go.max.set(q,ge,Re),C.intersectBox(Go,Zc)){let Te=Zc.distanceToSquared(C.origin);Te<T&&(T=Te,b=be)}};if(pt==="epargne")Qe.forEach(A=>N(A.x-1.5*A.e,-.6,A.z-1.5*A.e,A.x+1.5*A.e,6.4*A.e,A.z+1.5*A.e,{t:"projet",id:A.id}));else if(pt==="bilan")Xt.forEach(A=>A.vide||N(A.X-1*A.e,-.6,-1,A.X+1*A.e,Math.max(.8,A.h),1,{t:"mois",id:A.m}));else if(pt==="factures")Ot.forEach(A=>N(A.X-A.w/2,-.5,pe.factures[1]+.1,A.X+A.w/2,A.h,pe.factures[1]+1.1,{t:"facture",id:A.ix}));else if(pt==="achats")We.forEach(A=>N(A.x-.8,A.y,A.z-.5,A.x+.8,A.y+.62,A.z+.5,{t:"achat",id:A.id}));else if(At.forEach((A,F)=>{F<=t.nb&&N(A.x-A.w/2,-.2,A.z-A.d/2,A.x+A.w/2,.2,A.z+A.d/2,{t:"jour",id:F})}),Kt.forEach(A=>{N(A.cx-A.w/2,-.1,A.cz-A.d/2,A.cx+A.w/2,.3,A.cz+A.d/2,{t:"cat",id:A.id}),N(A.cx-A.w/2+.2,.3,A.cz-A.d/2+.2,A.cx+A.w/2-.2,1.3,A.cz+A.d/2-.8,{t:"cat",id:A.id})}),pt==="accueil")for(let[A,F,W]of[["ops",-1,0],["evol",1,0],["epargne",0,-1],["factures",0,1]])N(F?Math.min(F*10.7,F*23):-1,-1,W?Math.min(W*10.7,W*23):-1,F?Math.max(F*10.7,F*23):1,.6,W?Math.max(W*10.7,W*23):1,{t:"page",id:A});return b},sd=function(){if(pt==="accueil"||Mi){wi.visible=!1,Ut.setScissorTest(!1);return}if(Pe<900){if(wi.visible=!1,et<520)Ut.setScissor(0,0,Pe*.42+4,et);else{let b=Math.ceil(et*.4)+20;Ut.setScissor(0,et-b,Pe,b)}Ut.setScissorTest(!0);return}Ut.setScissorTest(!1);let y,M,C=Pe,T=et;if(Pe>=900){let b=Math.min(520,Pe*.42-30);C=Pe-20,y=Pe-18-b+4,M=100,T=et-32}else et<520?(y=Pe*.42+4,M=0):(y=0,M=Math.ceil(et*.4)+18);wi.visible=!0,wi.material.uniforms.r.value.set(y/Pe*2-1,1-T/et*2,C/Pe*2-1,1-M/et*2)},od=function(){Qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),$c.setFromProjectionMatrix(Qc);for(let[y,M,C]of ad){ko.center.copy(M),ko.radius=C;let T=$c.intersectsSphere(ko);for(let b of y)b.visible=T;if(y[0]===w[0])for(let b of Kt)b.g.visible=T}};Ut.shadowMap.enabled=!0,Ut.shadowMap.type=yo,Ut.shadowMap.autoUpdate=!1,Ut.toneMapping=Tc,Ut.info.autoReset=!0;{let y="shadowmap_pars_fragment",M=Ye[y],C=M.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),T=M.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )");C>0&&T>C&&(Ye[y]=M.slice(0,C)+`#if defined( SHADOWMAP_TYPE_PCF )
vec2 e=1./shadowMapSize,q=shadowCoord.xy*shadowMapSize-.5,f=fract(q),b=(floor(q)+.5)*e;float z=shadowCoord.z;
#define O(x,y) texture2DCompare(shadowMap,b+vec2(x,y)*e,z)
f=f*f*(3.-2.*f);vec3 l0=vec3(O(-1.,-1.),O(0.,-1.),O(1.,-1.)),l1=vec3(O(-1.,0.),O(0.,0.),O(1.,0.)),l2=vec3(O(-1.,1.),O(0.,1.),O(1.,1.));vec3 w=vec3(1.-f.x,1.,f.x)*.5;shadow=(dot(l0,w)*(1.-f.y)+dot(l1,w)+dot(l2,w)*f.y)*.5;
#undef O
`+M.slice(T))}let r=new so,e=new rn(26,1,1,260);r.matrixWorldAutoUpdate=!0;let t=window.Monde(),n=3,i=()=>{n=Math.max(n,2)},s=new go("#fff","#7a8",1),a=new vo("#fff",3);a.castShadow=!0,a.shadow.mapSize.set(1280,1280),a.shadow.bias=-5e-4,a.shadow.normalBias=.035,a.shadow.radius=2.5,Object.assign(a.shadow.camera,{left:-15.5,right:15.5,top:15.5,bottom:-15.5,near:1,far:70}),r.add(s,a,a.target);let o={value:new Ue("#46c07c")},l={value:new Ue("#3fbf72")},c={value:new Ue("#3fbf72")},h={value:0},d={value:0},u={value:new Ue("#fff")},p=new hs({color:"#fff",vertexColors:!0,shininess:38,specular:"#2b2b30"});p.onBeforeCompile=y=>{Object.assign(y.uniforms,{uN:d,uR:u,uV:o,uA:l,uB:c,uS:h}),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 sp;varying float vG,vH;varying vec2 vV;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vV=vec2(step(1.5,sp.x),0.);
#ifdef USE_INSTANCING
 vH=normalize(mat3(instanceMatrix)*objectNormal).y;vV.x*=2.;vV.y=fract(instanceMatrix[3].x*3.7+instanceMatrix[3].z*1.9);
#else
 vH=objectNormal.y;
#endif`).replace("#include <color_vertex>",`vColor=color;vG=sp.y;
#ifdef USE_INSTANCING_COLOR
 vColor=mix(color,color*instanceColor,min(sp.x,1.));
#endif`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying float vG,vH;varying vec2 vV;uniform float uN,uS;uniform vec3 uR,uV,uA,uB;`).replace("#include <color_fragment>",`#include <color_fragment>
float he=min(vV.x,1.);diffuseColor.rgb=mix(diffuseColor.rgb,(vV.x>1.5?mix(uA,uB,vV.y):uV)*diffuseColor.g*1.9,he);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,1.),uS*mix(.17*smoothstep(.8,.97,vH),.92*smoothstep(.1,.6,vH),he)*(1.-vG));`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vG*uN*vec3(1.05,.6,.19);float li=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);totalEmissiveRadiance+=li*uR*(1.-vG);")};let m=(y,M={})=>new hs({color:y,shininess:30,specular:"#26262b",...M}),x=(y,M=0)=>new Ue(y).lerp(new Ue(M<0?"#0b1030":"#ffffff"),Math.abs(M)),f=(y,M)=>"#"+x(y,M).getHexString(),_=(y,M,C,T=.05,b=2)=>new yr(y,M,C,b,Math.min(T,y/2.1,M/2.1,C/2.1)),g=(y,M,C)=>new Yn(y,M,C),v=(y,M,C,T=16)=>new ls(y,M,C,T),R=(y,M,C)=>{let T=new Zn;T.moveTo(-y/2,0),T.lineTo(y/2,0),T.lineTo(0,M),T.closePath();let b=new Gi(T,{depth:C,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});return b.translate(0,0,-C/2),b},D=new Ke,P=new bn,U=new bn,H=new rs,G=ut(0,0,0),X=ut(0,0,0),le=ut(1,1,1),Z=(y,M=!0)=>{let C=new xt(O(y),p);return C.castShadow=M,C.receiveShadow=!0,C},Q=y=>(y.updateMatrix(),y.matrixAutoUpdate=!1,y),_e=y=>{y.traverse(M=>{M.geometry&&M.geometry.dispose()}),y.removeFromParent()},Se=(y,M,C=p,T=!0)=>{let b=new ao(y,C,M);return b.castShadow=T,b.receiveShadow=!0,b.frustumCulled=!1,b.count=0,b.instanceColor=new mi(new Float32Array(M*3).fill(1),3),r.add(b),b},ie=(y,M,C,T,b,N=1,A=N,F=N,W=0,q=0)=>y.setMatrixAt(M,D.compose(G.set(C,T,b),U.setFromEuler(H.set(0,W,q)),X.set(N,A,F))),oe=new Ue,ce=(y,M,C)=>y.setColorAt(M,oe.set(C)),j=y=>{y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)},J=(y,M,C,T=.15,b=.2,N=0)=>[g(T,b,.03),"*",y,M,C,0,N,0],pe={accueil:[0,0],achats:[-30.5,0],epargne:[0,-28],bilan:[30.5,0],factures:[0,28]},w=[0,1,2,3,4].map(y=>{let M=[],C=["#fff4e2","#ffffff","#f3f6ff"][y%3];if(y===1||y===4){let T=y===1?1.5:1.2;M.push([_(.82,T,.78,.05,1),C,0,T/2],[_(.92,.12,.88,.05,1),"=",0,T+.05],[_(.3,.2,.3,.04,1),"=-.25",.15,T+.2,-.1],[g(.2,.3,.06),"=-.3",0,.15,.38]);for(let b=.55;b<T-.1;b+=.36)for(let N of[-.24,0,.24])M.push(J(N,b,.4),J(.42,b,N,.15,.2,Math.PI/2),J(-.42,b,N,.15,.2,Math.PI/2))}else M.push([_(.84,.66,.8,.05,1),C,0,.33],[R(1.04,.5,.9),"=",0,.64],[_(.15,.4,.15,.02,1),"=-.3",.26,1,-.18],[g(.2,.34,.05),"=-.3",0,.17,.4]),M.push(J(-.27,.38,.41),J(.27,.38,.41),J(.43,.36,.18,.15,.2,Math.PI/2),J(.43,.36,-.18,.15,.2,Math.PI/2),J(-.43,.36,.18,.15,.2,Math.PI/2),J(0,.82,.47,.14,.14));return Se(O(M),16)}),E=[],V=y=>{ie(w[y.t],y.i,y.x,y.y,y.z,y.sx,y.sy,y.sx,0,y.rz),w[y.t].instanceMatrix.needsUpdate=!0,i()},re=(y,M=20,C=14)=>new xr(y,M,C),te=(y,M,C,T)=>{let b=new Zn,N=y/2-T,A=M/2-T;b.absarc(N,A,T,0,Math.PI/2),b.absarc(-N,A,T,Math.PI/2,Math.PI),b.absarc(-N,-A,T,Math.PI,Math.PI*1.5),b.absarc(N,-A,T,Math.PI*1.5,ki);let F=new Gi(b,{depth:C,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:3,curveSegments:12});return F.rotateX(-Math.PI/2),F},B=null;Y("epargne",15.4,9.6,[[_(13.4,.08,1.2,.03,1),"#e9edf8",0,.02,3.2]]);{let y=[[_(15.4,.1,1.7,.03,1),"#9aa3bf",0,0,.6],[_(12.6,.26,1.1,.05,1),"#e9edf8",0,.06,-.95],[g(12.6,.03,.12),"#ffc83a",0,.2,-.48]];for(let M of[-1,1]){y.push([_(13.4,.22,1.9,.04,1),"#dfe5f5",M*14.3,-.06,.6],[_(13.4,.16,.12,.02,1),"#f0283f",M*14.3,.12,1.5],[_(13.4,.16,.12,.02,1),"#f0283f",M*14.3,.12,-.3]);for(let C=0;C<4;C++)y.push([g(.55,1.7,1.5),"#c3cce2",M*(9.7+C*3.2),-1,.6])}for(let M of[.22,.98])y.push([g(41,.07,.08),"#5b647d",0,.12,M]);for(let M=0;M<52;M++)y.push([g(.16,.05,1.15),"#7a5236",-20+M*.785,.075,.6]);y.push([_(4.6,1.5,1.5,.05,1),"#fff7e8",4.3,.8,-2.7],[R(1.8,.75,4.9),"#8a6bff",4.3,1.5,-2.7,0,Math.PI/2],[_(1.1,2.9,1.1,.05,1),"#fff7e8",1.6,1.45,-2.7],[new pn(.95,.9,4),"#8a6bff",1.6,3.3,-2.7,0,Math.PI/4],[v(.38,.38,.08,20),"#fff",1.6,2.35,-2.12,Math.PI/2],[g(.05,.26,.03),"#10183a",1.6,2.46,-2.06],[g(.2,.05,.03),"#10183a",1.69,2.35,-2.06],[g(.6,.95,.06),"#8a6bff",3.4,.5,-1.93],J(4.5,.95,-1.93,.55,.5),J(5.6,.95,-1.93,.55,.5),[_(4.4,.1,1.1,.03,1),"#8a6bff",4.3,1.5,-1.5]);for(let[M,C]of[[-.32,-.32],[.32,-.32],[-.32,.32],[.32,.32]])y.push([v(.05,.05,1.5,6),"#5b647d",-5.4+M,.75,-2.6+C]);y.push([v(.7,.62,1,14),"#ff9d52",-5.4,1.95,-2.6],[new pn(.82,.5,14),"#f0283f",-5.4,2.7,-2.6]),Y("factures",16.6,9.6,y)}Y("bilan",16.6,9.6,[[_(14.6,.08,3.4,.03,1),"#e9edf8",0,0,0]]);{let y=[[_(15.2,.12,6.4,.05,1),"#cdd5ea",0,0,.2],[_(15.2,.3,1.3,.05,1),"#aab4d2",0,-.1,-4.1]];for(let M of[2.1,-2.5])y.push([g(15,.05,.09),"#6b7597",0,.09,M]);for(let M=0;M<8;M++)y.push([v(.13,.16,.34,10),"#ffc83a",-6.6+M*1.9,.2,-4.35]);y.push([_(3,1.5,1.7,.05,1),"#ffffff",-5.6,.78,-2.6],[R(1.95,.75,3.2),"#3a63ff",-5.6,1.5,-2.6,0,Math.PI/2],[g(1.1,1,.05),"#ffc83a",-6.2,.55,-1.73],[g(.6,.4,.05),"*",-4.75,.9,-1.73],...[[-2.6,0,"#ff8a2b"],[-2.6,1,"#3cb8ff"],[-.8,0,"#ff4fa3"],[3.4,0,"#1fbf6b"],[3.4,1,"#ffc61a"],[5.1,0,"#8a4dff"]].map(([M,C,T])=>[_(1.55,.58,.95,.03,1),T,M,.36+C*.6,-2.75]),[v(.5,.75,2.6,16),"#fff",7,1.3,-3.2],[v(.62,.66,.5,16),"#f0283f",7,1.4,-3.2],[v(.42,.42,.5,12),"*",7,2.85,-3.2],[new pn(.6,.5,16),"#f0283f",7,3.35,-3.2],[v(.7,.7,.08,16),"#f0283f",7,2.6,-3.2]),Y("achats",16.6,9.8,y)}let he={value:0},ae=new xt(new xr(180,24,12),new sn({side:Yt,depthWrite:!1,uniforms:{n:d,ar:{value:0},h:{value:new Ue},z:{value:new Ue}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float n,ar;uniform vec3 h,z;float r(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 k=mix(h,z,smoothstep(0.,.32,y));k+=vec3(.2,.1,.02)*exp(-y*16.)*(1.-n*.85);vec2 g=vec2(atan(v.x,v.z)*90.,v.y*110.);vec2 c=floor(g);float s=r(c);vec2 f=fract(g)-.5;if(ar>.0){float an=acos(dot(v,normalize(vec3(.1,-.12,-1.)))),b=(an-.235)/.05;k+=ar*.55*clamp(vec3(1.-abs(b-.85)*2.6,1.-abs(b-.5)*2.6,1.-abs(b-.18)*2.6),0.,1.)*smoothstep(.0,.05,v.y);}k+=n*step(.965,s)*smoothstep(.22,.0,length(f))*(.5+.5*s);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`}));ae.frustumCulled=!1,r.add(ae);let S=(()=>{let C=new Uint8Array(262144),T=new Float32Array(256*256),b=[],N=[];for(let q=0;q<26;q++){let ge=2+(q*q*.034|0)+(Math.random()*3|0),Re=rt(-1.05,1.05)+(q%5===4?1.5:0);N.push([Math.round(Math.cos(Re)*ge),Math.round(Math.sin(Re)*ge),rt(0,ki),1/Math.pow(ge,1.12)])}for(let q=0;q<256;q++)for(let ge=0;ge<256;ge++){let Re=0;for(let be of N)Re+=(1-Math.abs(Math.sin((be[0]*ge+be[1]*q)/256*Math.PI+be[2])))*be[3];T[q*256+ge]=Re}let A=1e9,F=-1e9;for(let q of T)q<A&&(A=q),q>F&&(F=q);for(let q=0;q<64;q++)b.push([(q%8+rt(.08,.92))/8,((q/8|0)+rt(.08,.92))/8]);for(let q=0;q<256;q++)for(let ge=0;ge<256;ge++){let Re=q*256+ge,be=(Ht,yt)=>T[(yt+256)%256*256+(Ht+256)%256],Te=(be(ge+1,q)-be(ge-1,q))/(F-A)*13,de=(be(ge,q+1)-be(ge,q-1))/(F-A)*13,Me=ge/256,xe=q/256,Ge=Me*8|0,He=xe*8|0,ze=9,at=9;for(let Ht=-2;Ht<=2;Ht++)for(let yt=-2;yt<=2;yt++){let Ei=b[(He+Ht+8)%8*8+(Ge+yt+8)%8],zt=Math.abs(Ei[0]-Me),Xn=Math.abs(Ei[1]-xe);zt>.5&&(zt=1-zt),Xn>.5&&(Xn=1-Xn);let Ur=Math.hypot(zt,Xn)*8;Ur<ze?(at=ze,ze=Ur):Ur<at&&(at=Ur)}let un=1-Math.min(1,(at-ze)/.3);C[Re*4]=gt(128+Te*127,0,255),C[Re*4+1]=gt(128+de*127,0,255),C[Re*4+2]=un*un*un*255,C[Re*4+3]=(T[Re]-A)/(F-A)*255}let W=new as(C,256,256,yn);return W.wrapS=W.wrapT=zs,W.magFilter=nn,W.minFilter=pr,W.generateMipmaps=!0,W.anisotropy=4,W.needsUpdate=!0,W})(),fe=[-44,-44,88,88],K=(()=>{let C=new Uint16Array(123904),T=[[0,0,10.8,10.8],[...pe.achats,8.6,5.2],[...pe.bilan,8.6,5.1],[...pe.epargne,8,5.1],[...pe.factures,8.6,5.1]];for(let N=0;N<352;N++)for(let A=0;A<352;A++){let F=fe[0]+(A+.5)/352*fe[2],W=fe[1]+(N+.5)/352*fe[3],q=99;for(let[ge,Re,be,Te]of T){let de=Math.abs(F-ge)-be+1.4,Me=Math.abs(W-Re)-Te+1.4;q=Math.min(q,Math.hypot(Math.max(de,0),Math.max(Me,0))+Math.min(Math.max(de,Me),0)-1.4)}C[N*352+A]=Hu.toHalfFloat(q)}let b=new as(C,352,352,Nu,fr);return b.magFilter=b.minFilter=nn,b.needsUpdate=!0,b})(),$=new sn({uniforms:{t:he,a:{value:new Ue},b:{value:new Ue},c:{value:new Ue},h:{value:new Ue},z:{value:new Ue},s:{value:new Ue},so:{value:ut(.3,.5,-.8).normalize()},n:d,gris:{value:0},w:{value:S},r:{value:K},R:{value:new _t(...fe)}},vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p;uniform float t,n,gris;uniform vec3 a,b,c,h,z,s,so;uniform vec4 R;uniform sampler2D w,r;
void main(){vec2 q=p.xz;float d=texture2D(r,(q-R.xy)/R.zw).r;vec3 e=cameraPosition-p;float dv=length(e);e/=dv;
vec4 A=texture2D(w,q*.043+vec2(t*.0085,t*.0052)),B=texture2D(w,q.yx*.0290+vec2(-t*.0060,t*.0074));
vec2 g=(A.xy+B.xy-1.)*2.;float loin=1./(1.+dv*.011);vec3 N=normalize(vec3(g.x*.46*loin,1.,g.y*.46*loin));
float fond=smoothstep(0.,6.5,d+(A.a-.5)*1.6),large=smoothstep(4.,30.,d);
vec3 k=mix(c,a,fond);k=mix(k,b,large);k*=.86+(A.a+B.a)*.17;
k+=(1.-gris*.85)*A.b*B.b*4.*(1.-fond)*mix(vec3(.45,.5,.4),vec3(.06,.12,.2),n)+A.b*(1.-large*.75)*mix(.07,.008,n);
float F=.03+.97*pow(1.-max(dot(N,e),0.),5.);vec3 v=reflect(-e,N);k=mix(k,mix(h,z,smoothstep(0.,.5,v.y)),min(F,.72)*.9);
vec3 m=normalize(so+e);float l=max(dot(N,m),0.);k+=s*(pow(l,300.)*1.4+pow(l,40.)*.1)*mix(1.,.38,smoothstep(.35,.8,e.y));
float om=smoothstep(.52,.72,texture2D(w,q*.0062+vec2(t*.0016,.3)).a)*smoothstep(1.,8.,d)*(1.-n)*.17;k*=1.-om;
float o=(A.a-.5)*.75+(B.a-.5)*.5,x=d+o*.55-.12*sin(t*.8+q.x*.25);float f=smoothstep(.42,.24,x);float y=fract(d*.34-t*.075+o*.25),u=smoothstep(.12,.0,abs(y-.5))*smoothstep(3.4,.5,d)*smoothstep(.25,.6,A.a+A.b*.4);
k=mix(k,mix(vec3(1.),vec3(.6,.72,.98),n),max(f*.95,u*.55));
k=mix(k,h+vec3(.2,.1,.02)*(1.-n*.85),smoothstep(55.,175.,dv));k=mix(k,dot(k,vec3(.25,.6,.15))*mix(vec3(.8,.98,1.14),vec3(.62,.85,1.5),n),gris*.95);k*=1.-gris*.14;gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`});$.uniforms.r.value.wrapS=$.uniforms.r.value.wrapT=Fn;{let y=new xt(new Fi(420,420),$);y.rotation.x=-Math.PI/2,y.position.y=-1.25,y.renderOrder=.5,r.add(Q(y))}ae.renderOrder=.6;let me=(()=>{let y=document.createElement("canvas");y.width=y.height=64;let M=y.getContext("2d"),C=M.createRadialGradient(32,32,0,32,32,32);return C.addColorStop(0,"rgba(255,255,255,1)"),C.addColorStop(.25,"rgba(255,255,255,.45)"),C.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=C,M.fillRect(0,0,64,64),new Vs(y)})(),Ce=new Fi(1,1).rotateX(-Math.PI/2),Le=new Ln({map:me,color:"#0b1a3a",transparent:!0,opacity:.5,depthWrite:!1}),Ne=new Ln({map:me,color:"#ffb255",transparent:!0,opacity:0,depthWrite:!1,blending:Mo}),Fe=Se(Ce,60,Le,!1),Ie=Se(Ce,64,Ne,!1);Fe.receiveShadow=Ie.receiveShadow=!1,Fe.renderOrder=1,Ie.renderOrder=2;let De=y=>y<8?[8,8-y]:y<16?[16-y,0]:y<24?[0,y-16]:[y-24,8],Ze=y=>y===0?-8.5:y===8?8.5:-7+(y-1)*2+1,bt=y=>{let[M,C]=De((y%32+32)%32);return[Ze(C),Ze(M)]},Oe=document.createElement("canvas");Oe.width=2048,Oe.height=1024;let Ee=Oe.getContext("2d"),$e=new Vs(Oe);$e.colorSpace=Pt,$e.anisotropy=4;let Mr=new fo({map:$e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),gi=m("#fff"),At=[],Ct=[[3,3],[2,3],[3,2]].map(([y,M])=>Se(new yr(y-.12,.42,M-.12,3,.14),16,gi)),Vt=[0,0,0],$n=[];for(let y=0;y<32;y++){let[M,C]=De(y),T=C%8?2:3,b=M%8?2:3,N=T===b?0:T<b?1:2,[A,F]=bt(y),W=new Fi(T-.16,b-.16),q=W.attributes.uv,ge=y%8*256,Re=(y>>3)*256;for(let be=0;be<4;be++)q.setXY(be,(ge+q.getX(be)*T/3*256)/2048,1-(Re+(1-q.getY(be))*b/3*256)/1024);W.rotateX(-Math.PI/2),W.translate(A,.2,F),$n.push(W),At.push({w:T,d:b,x:A,z:F,h:0,k:N,i:Vt[N]++,c:"#fff"})}Ct.forEach((y,M)=>y.count=Vt[M]);let ne=Ao($n),Qn=new xt(ne,Mr);Qn.receiveShadow=!0,Qn.renderOrder=3,r.add(Q(Qn));let vi=(y,M)=>{ie(Ct[y.k],y.i,y.x,y.h-.02,y.z),Ct[y.k].instanceMatrix.needsUpdate=!0;let C=ne.attributes.position;for(let T=0;T<4;T++)C.setY(M*4+T,.2+y.h);C.needsUpdate=!0};At.forEach(vi);let St=460,_i=Se(Ao([v(.31,.31,.115,18)]),St,m("#fff",{shininess:60})),Hi=Se(new Jn(.2,.022,4,16).rotateX(Math.PI/2),St,m("#fff"),!1),ei=[],br="",Co={"#":1},wn=0,En=1,Kt=[],Pe=innerWidth,et=innerHeight,$t=!1,ms="",L=()=>{},ee=y=>{let M=t.quartiers.find(C=>C.id===y.id);return M?M.max<=0?gt(Math.ceil(M.sp/Math.max(1,...t.quartiers.map(C=>C.sp))*5-1e-9),M.sp>0?1:0,5):gt(Math.ceil(M.reste/M.max*5-1e-9),0,5):0};{let y=["%#4ccb7e","%#37ad68","%#46c277","%#2f9e5c"],M=O([[v(.06,.09,.3,6),"#8a5a3a",0,.15],[new pn(.4,.62,8),y[3],0,.55],[new pn(.32,.55,8),y[1],0,.86],[new pn(.2,.4,8),y[0],0,1.16]]),C=[];for(let b of[[-1,-1],[1,-1],[-1,1],[1,1]])C.push([b[0]*5.45,b[1]*5.45,.55,0]);for(let[b,N]of[["epargne",6.9],["bilan",7.4],["factures",7.5]]){let[A,F]=pe[b];for(let W=0;W<34;W++){let q=W/34*ki,ge=Math.sin(q);ge>.35&&Math.abs(Math.cos(q))<.9||C.push([A+Math.cos(q)*rt(N-.3,N+.3),F+ge*4.2,rt(.8,1.25),-.5])}}let T=Se(M,C.length);C.forEach(([b,N,A,F],W)=>ie(T,W,b,F,N,A,A*rt(.9,1.2),A,rt(0,6))),T.count=C.length,j(T)}let ve=new ks({map:me,size:2.4,color:"#ffbe62",transparent:!0,opacity:0,depthWrite:!1,blending:Mo});{let y=[],M=Se(O([[v(.03,.045,1.05,6),"#29325a",0,.55],[re(.11,10,8),"*",0,1.12]]),24),C=0;for(let b of[-5.72,5.72])for(let N of[-3.72,0,3.72])for(let[A,F]of[[N+1.86,b],[b,N+1.86]])ie(M,C,A,0,F),ie(Ie,C,A*1.05,.06,F*1.05,3,1,3),C++,y.push(A,1.12,F);for(let b=0;b<6;b++){let N=pe.epargne[0]-6+b*2.4,A=pe.epargne[1]+3.9;ie(M,C,N,-.55,A),ie(Ie,C,N,-.44,A,2.6),C++,y.push(N,.57,A)}for(let b=0;b<6;b++){let N=pe.achats[0]-7+b*2.8,A=3.9;ie(M,C,N,-.55,A),ie(Ie,C,N,-.42,A,2.6),C++,y.push(N,.57,A)}M.count=C,j(M);let T=new ct;T.setAttribute("position",new Ve([...y,pe.achats[0]+7,2.3,-3.2],3)),r.add(new Hs(T,ve))}let ue=(()=>{let C=new Uint8Array(819200),T=7,b=(F,W)=>F+(T=T*16807%2147483647)/2147483647*(W-F),N=(()=>{let W=Array.from({length:4096},()=>b(0,1)),q=(ge,Re)=>W[(Re%64+64)%64*64+(ge%64+64)%64];return(ge,Re)=>{let be=0,Te=.5;for(let de=0;de<4;de++){let Me=Math.floor(ge),xe=Math.floor(Re),Ge=ge-Me,He=Re-xe,ze=Ge*Ge*(3-2*Ge),at=He*He*(3-2*He);be+=Te*((q(Me,xe)*(1-ze)+q(Me+1,xe)*ze)*(1-at)+(q(Me,xe+1)*(1-ze)+q(Me+1,xe+1)*ze)*at),Te*=.5,ge*=2.03,Re*=2.03}return be}})();for(let F=0;F<4;F++){let W=[],q=9+F*2;for(let be=0;be<q;be++){let Te=(be+.5)/q*2-1,de=(1-Te*Te)*(.55+.45*b(0,1));W.push([320/2+Te*320*.36,160*.7-de*160*.27,160*(.13+.17*de)])}for(let be=0;be<q;be++){let Te=b(-1,1);W.push([320/2+Te*320*.33,160*.7-(1-Te*Te)*160*b(.02,.44),160*b(.07,.16)])}let ge=new Float32Array(320*160);for(let be=0;be<160;be++)for(let Te=0;Te<320;Te++){let de=(N(Te*.045+F*9,be*.045)-.47)*13,Me=(N(Te*.045+40,be*.045+F*7)-.47)*13,xe=0;for(let[Ge,He,ze]of W){let at=1-((Te+de-Ge)**2+(be+Me-He)**2)/(ze*ze);at>0&&(xe=Math.max(xe,Math.sqrt(at)*ze))}ge[be*320+Te]=xe*(1+(N(Te*.075,be*.075+F*5)-.47)*.55)}let Re=new Float32Array(320*160);for(let be=1;be<159;be++)for(let Te=1;Te<319;Te++){let de=0,Me=0;for(let xe=-2;xe<3;xe++)for(let Ge=-2;Ge<3;Ge++){let He=ge[gt(be+xe,0,159)*320+gt(Te+Ge,0,319)];de+=He,Me++}Re[be*320+Te]=de/Me}for(let be=1;be<159;be++)for(let Te=1;Te<319;Te++){let de=be*320+Te,Me=Re[de+1]-Re[de-1],xe=Re[de+320]-Re[de-320],Ge=1/Math.hypot(Me*.5,xe*.5,1),He=gt((-.42*-Me*.5+.8*xe*.5+.42)*Ge,0,1),ze=gt((160*.86-be)/(160*.62),0,1),at=gt(.3+.55*He+.35*ze*ze+0,0,1),un=gt((160*.83-be)/(160*.16),0,1),Ht=gt(Re[de]/9,0,1)*(.25+.75*un),yt=(((F>>1)*160+(159-be))*320*2+(F&1)*320+Te)*4;C[yt]=at*255,C[yt+1]=gt(1-Re[de]/30,0,1)*255,C[yt+2]=0,C[yt+3]=Ht*Ht*(3-2*Ht)*255}}let A=new as(C,320*2,320,yn);return A.magFilter=nn,A.minFilter=pr,A.generateMipmaps=!0,A.needsUpdate=!0,A})(),Ae=(()=>{let y=[];for(let T=0;T<20;T++){let b=rt(70,105);y.push([-100+T*10.5+rt(-5,5),b*rt(.03,.2)-6+rt(0,3),-b,rt(.35,.8),T%4,b*rt(.17,.28)])}y.sort((T,b)=>T[2]-b[2]);let M=new _o;M.setAttribute("position",new Ve([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),M.setIndex([0,1,2,0,2,3]),M.setAttribute("o",new mi(new Float32Array(y.flatMap(T=>T.slice(0,3))),3)),M.setAttribute("i",new mi(new Float32Array(y.flatMap(T=>T.slice(3))),3)),M.instanceCount=y.length;let C=new xt(M,new sn({transparent:!0,depthWrite:!1,uniforms:{t:he,n:d,w:{value:ue},C:{value:ut(0,0,0)},a:{value:new Ue},b:{value:new Ue},l:{value:new Ue},h:{value:new Ue}},vertexShader:"attribute vec3 o,i;uniform float t;uniform vec3 C;varying vec2 u;varying float f;void main(){vec3 p=o;p.x=mod(o.x+t*i.x+110.,220.)-110.;f=smoothstep(110.,88.,abs(p.x));p.xz+=C.xz;u=(position.xy+.5+vec2(mod(i.y,2.),floor(i.y/2.)))*.5;vec4 m=viewMatrix*vec4(p,1.);m.xy+=position.xy*vec2(i.z,i.z*.5);gl_Position=projectionMatrix*m;}",fragmentShader:`uniform sampler2D w;uniform vec3 a,b,l,h;uniform float n;varying vec2 u;varying float f;void main(){vec4 c=texture2D(w,u);if(c.a<.01)discard;vec3 k=mix(b,a,smoothstep(.25,.92,c.r))+l*c.g*c.g*(.25+c.r*.5);gl_FragColor=vec4(k,c.a*f*mix(.97,.8,n));
#include <colorspace_fragment>
}`}));return C.frustumCulled=!1,C.renderOrder=.7,C.matrixAutoUpdate=!1,r.add(C),C})(),Be=new Ln({color:"#ffedb0",transparent:!0,opacity:0,depthWrite:!1,blending:Mo}),ke=["#ffcf33","#36b3ff","#ff5a6b","#ffffff","#7c5cff"].map((y,M)=>({c:y,s:M*10.2,v:rt(1.5,2.3),k:M%2?6.63:6.17,sens:M%2?1:-1})),je=Se(O([[_(.82,.2,.42,.08),"=",0,.2],[_(.46,.18,.36,.07),"=.35",-.04,.37],...[[-.25,.2],[.25,.2],[-.25,-.2],[.25,-.2]].map(([y,M])=>[v(.095,.095,.06,10),"#1a2142",y,.11,M,Math.PI/2]),[g(.47,.1,.3),"*",-.04,.38],[g(.3,.1,.375),"*",-.04,.38]]),5,p,!1),Je=Se(new pn(.36,1.5,12,1,!0).rotateZ(Math.PI/2).translate(1.15,.17,0),5,Be,!1),qe=Se(Ce,8,Le,!1);ke.forEach((y,M)=>ce(je,M,y.c)),je.count=Je.count=5,qe.count=6,qe.renderOrder=1,j(je);let st=new Hs(new ct,new sn({transparent:!0,depthWrite:!1,uniforms:{t:he,n:d,o:{value:ut(0,0,0)},e:{value:600},k:{value:0},v:{value:1},x:{value:0},op:{value:1},c1:{value:new Ue("#fff")},c2:{value:new Ue("#fff")}},vertexShader:"uniform float t,e,k,v,x;uniform vec3 o;attribute float s;varying float q,r;void main(){vec3 p=position;p.y=mod(p.y-t*v*(.75+s*.6),16.)-1.;p.x=mod(p.x+t*x*(.8+s*.4)+24.,48.)-24.;if(k!=1.)p.x+=sin(t*(k>1.5?1.3:.7)+s*40.)*(k>1.5?.9:.5);q=s;r=t*(s-.5)*5.+s*40.;vec4 m=viewMatrix*vec4(p+o,1.);gl_Position=projectionMatrix*m;gl_PointSize=e*(k<.5?.3:k<1.5?1.25:.8)*(.6+s*.8)/-m.z;}",fragmentShader:`uniform float k,v,x,op,n;uniform vec3 c1,c2;varying float q,r;void main(){vec2 u=gl_PointCoord-.5;float a;if(k<.5)a=smoothstep(.5,.1,length(u))*.85;else if(k<1.5)a=smoothstep(.055,.0,abs(u.x-u.y*x/v))*smoothstep(.5,.15,abs(u.y))*.85;else{float c=cos(r),s=sin(r);u=mat2(c,-s,s,c)*u;u.x/=.3+.7*abs(sin(r*1.7));a=smoothstep(.46,.4,length(u*vec2(1.15,1.9)))*(1.-.35*smoothstep(.03,.0,abs(u.y)));}if(a*op<.01)discard;gl_FragColor=vec4(mix(c1,c2,q)*mix(1.,.62,n),a*op);
#include <colorspace_fragment>
}`}));{let M=new Float32Array(1560),C=new Float32Array(520);for(let T=0;T<520;T++)M[T*3]=rt(-24,24),M[T*3+1]=rt(0,16),M[T*3+2]=rt(-20,20),C[T]=Math.random();st.geometry.setAttribute("position",new Et(M,3)),st.geometry.setAttribute("s",new Et(C,1)),st.visible=!1,st.frustumCulled=!1,r.add(st)}let Qt=(y,M,C,T)=>{let b=new Zn;b.moveTo(-y/2,-M/2),b.lineTo(y*.3,-M/2),b.quadraticCurveTo(y*.46,-M*.4,y/2,0),b.quadraticCurveTo(y*.46,M*.4,y*.3,M/2),b.lineTo(-y/2,M/2),b.closePath();let N=new Gi(b,{depth:C,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});return N.rotateX(-Math.PI/2),[N,T]},fn=Z([[...Qt(1.6,.6,.3,0).slice(0,1),"#fff",0,0],[v(.03,.03,2,6),"#8a5a3a",0,1.2],[new pn(.75,1.7,3,1).scale(1,1,.06),"#ff5a6b",.3,1.35]],!1);r.add(fn);let an=Z([[Qt(7.4,2,.85,0)[0],"#2d3d8f",0,0],[Qt(7.5,2.1,.12,0)[0],"#fff",0,.85],[_(1.1,1.5,1.5),"#fff",-2.9,1.7],[_(1.3,.2,1.7),"#f0283f",-2.9,2.5],[g(1.12,.28,1.2),"*",-2.88,2.1],[v(.2,.24,.9,12),"#f0283f",-3.2,2.9],...[0,1,2,3].flatMap(y=>[0,1].map(M=>[_(1.02,.52,1.5,.03,1),["#ff8a2b","#1fbf6b","#3cb8ff","#ff4fa3","#ffc61a"][(y+M*2)%5],-1.6+y*1.08,1.25+M*.54]))],!1);r.add(an);let ot=[pe.achats[0]-.6,-1.35,-6.9],Tt={x:ot[0]-1,la:0};an.position.set(...ot);let Nt=Se(O([[_(1.62,.6,.98,.03,1),"=",0,.3],...[-.6,-.3,0,.3,.6].map(y=>[g(.05,.5,1),"=-.16",y,.3]),[g(.04,.5,.86),"=.3",.81,.3]]),130),Rt=Z([...[[-1.15,2.1],[1.15,2.1],[-1.15,-2.5],[1.15,-2.5]].map(([y,M])=>[_(.2,5.2,.2,.03,1),"#ffb81f",y,2.6,M]),[_(2.5,.25,.3,.03,1),"#ffb81f",0,5.2,2.1],[_(2.5,.25,.3,.03,1),"#ffb81f",0,5.2,-2.5],[_(.4,.3,9.4,.03,1),"#ff9d00",0,5.4,-1.8],[_(.8,.5,.8,.05,1),"#fff",0,4.95,1]]),tt=Z([[v(.015,.015,2,5),"#29325a",-.4,1],[v(.015,.015,2,5),"#29325a",.4,1],[_(1.2,.12,.6,.03,1),"#f0283f"]],!1);Rt.position.set(pe.achats[0],-.55,0),r.add(Rt,tt);let We=[],ti="",Vi=[],Ro=(y,M)=>[pe.achats[0]+(y-3)*2.02,-.35+M%5*.62,M<5?.95:-.35];Jt.livraison=y=>Gt.matches?Promise.resolve():new Promise(M=>{let C=We.filter(N=>N.neuf).slice(0,40);C.forEach(N=>{N.dy=-40}),ni(),an.visible=!0,Son.corne();let T=ot[0]-34;gn(3,0,N=>{an.position.x=T+(ot[0]-T)*(1-(1-N)**2.4)},()=>{if(Son.maison(0),!C.length)return Cn(1,()=>b()),M();C.forEach((N,A)=>{let F=A*Math.min(.16,2.6/C.length),W=ot[0]-1.6+A%4*1.08-N.x,q=ot[2]-N.z;gn(.62,F,ge=>{let Re=1-(1-ge)**2;N.dx=W*(1-Re),N.dz=q*(1-Re),N.dy=1.2*(1-Re)+Math.sin(ge*Math.PI)*3.4,ni()},()=>{N.dx=N.dz=N.dy=0,ni(),Son.maison(A%5),Ji(N.x,N.y+.1,N.z,6,N.c),A===C.length-1&&(b(),M())})})});let b=()=>Cn(.4,()=>Son.corne(1))});let mn=.62,Wi=Se(O([[_(2,mn-.05,2,.07,1),"=",0,mn/2],[_(2.12,.07,2.12,.03,1),"#fff",0,mn-.02],[g(2.03,.24,1.5),"*",0,mn/2],[g(1.5,.24,2.03),"*",0,mn/2]]),60),Xi=Se(g(1.96,mn-.05,1.96),60,new Ln({color:"#dfe8ff",transparent:!0,opacity:.13,depthWrite:!1}),!1),ji=Se(O([[_(3,.2,3,.08,1),"=.35",0,.05],[_(3.2,.12,3.2,.06,1),"#fff",0,-.03]]),8),qi=Se(O([[new pn(1.15,.95,4),"#ffbe2e",0,.47,0,0,Math.PI/4],[v(.03,.03,.8,6),"#fff",0,1.2],[g(.55,.3,.03),"#f0283f",.29,1.42]]),8),Yi=Se(O([[g(.17,8.6,.17),"#ffb81f",0,4.3]]),8),wr=Se(O([[_(3.7,.14,.14,.02,1),"#ffb81f",-.95,0],[_(.5,.34,.34,.03,1),"#5b647d",.75,-.15],[_(.36,.4,.36,.04,1),"*",0,-.35],[v(.012,.012,1.2,4),"#29325a",-1.9,-.65],[_(.42,.3,.42,.03,1),"#ff5a6b",-1.9,-1.35]]),8,p,!1);Xi.receiveShadow=!1;let Qe=[],Xt=[],Er="",An=new Pn;An.position.set(pe.bilan[0],-.55,pe.bilan[1]),r.add(An);let ii={v:0,p:ut(0,0,0)},Dt=5,Hn=(y=.35)=>{Gt.matches||Xt.forEach((M,C)=>{M.g.scale.y=.01,gn(.6,y+C*Math.min(.07,.5/Xt.length),T=>{let b=T-1;M.g.scale.y=Math.max(.01,1+2.6*b*b*b+1.6*b*b),i()},()=>{M.g.scale.y=1,i()})})},vs=new Ln({vertexColors:!0}),Ot=[],on="",ht=new Pn;ht.position.set(pe.factures[0],-.36,pe.factures[1]+.6),r.add(ht);let Lo=()=>{if(Gt.matches){ht.position.x=0;return}Son.corne(1),gn(1.7,.15,y=>{let M=1-(1-y)**3;ht.position.x=24*(1-M),i()},()=>{ht.position.x=0,i(),Ss=!0})},Pc=new hs({color:"#c9d2e6",shininess:140,specular:"#ffffff"});Pc.onBeforeCompile=y=>{y.uniforms.uR=u,y.uniforms.uN=d,y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN;`).replace("#include <emissivemap_fragment>","vec3 rf=reflect(-normalize(vViewPosition),normal);float hz=rf.y;totalEmissiveRadiance+=mix(vec3(.05,.08,.2),mix(vec3(.75,.85,1.),vec3(.2,.3,.62),uN),smoothstep(-.1,.35,hz))*.42+smoothstep(.82,.95,hz)*.5;diffuseColor.rgb*=.62;")};let $s=y=>new os(y.map(M=>new ye(...M)),36),Qu=(y,M,C,T=12)=>Array.from({length:T+1},(b,N)=>{let A=C+(Math.PI-C)*N/T;return[Math.max(0,y*Math.sin(A)),M-y*Math.cos(A)]}),kt=new Pn,xi=new Pn;kt.add(xi),r.add(kt);let xs="",Zi=new xt(new Ys(.9,1.05,40).rotateX(-Math.PI/2),new Ln({color:"#ffd34d",transparent:!0,depthWrite:!1}));Zi.renderOrder=4,r.add(Zi);let Ar=!1,Io=y=>{let M=At[(y%32+32)%32],C=M.w>M.d;return ut(M.x+(C?.55:0),.2,M.z+(C?0:-.42))},Cr=y=>{let M=Io(Math.min(31,y));kt.position.copy(M),Zi.position.set(M.x,.23,M.z),i()},Ic=420,Rr=Se(g(.16,.16,.05),Ic,new Ln({color:"#fff"}),!1),Vn=[];Rr.receiveShadow=!1;let Uo=(y,M,C,T,b,N,A,F,W)=>{Vn.length>=Ic&&Vn.shift(),Vn.push({x:y,y:M,z:C,vx:T,vy:b,vz:N,c:A,vie:F,t:0,s:W,r:rt(0,6),w:rt(-9,9)})},yi=[],Ki=0,Xe={x:0,y:0,z:0,r:60,a:0,b:.95,ox:0,oy:0},dt={...Xe},ln={a:0,b:0,z:1},pt="accueil",Mi=!1,bi=3.2,If=null,ys=[1.75,1.5,1.25,1,.85,.7,.55],Nc="portefeuille-ville-cran",cn=(()=>{try{let y=JSON.parse(localStorage.getItem(Nc));if(y&&Date.now()-y.t<6048e5&&y.w===innerWidth)return gt(y.c|0,0,6)}catch{}return 0})(),Si="auto",ea=0,Ms=0,Dc=0,Oc=0,zc=()=>Math.min(devicePixelRatio||1,Pe<700?2:1.75),No=()=>Math.min(zc(),Pe<700&&Si!=="legere"?ys[cn]*1.25:ys[cn]);Jt.qualite=y=>{Si=y||"auto",vn&&Bo(Gc[ia].p),cn=Si==="belle"?0:Si==="legere"?4:Math.max(cn,ys.findIndex(M=>M<=Math.min(Pe<700?1.25:1.5,zc()))),cn<0&&(cn=0),Do()};let bs=document.querySelector("#etiq"),Bc=[],Ss=!0,Fc="",hn=y=>String(y).replace(/[&<>"']/g,M=>"&#"+M.charCodeAt(0)+";"),zo=ut(0,0,0),Gc=[["#4fae7c","#3f9e74","#2f8f6c",1,.42,0,17,0,[0,520,1.1,.5,"#fff","#fff"]],["#5fb27a","#4aa878","#3a9a6c",.45,.34,0,15,0,[0,170,.9,.3,"#fff","#fff"]],["#62bf66","#58b56a","#8cc65a",0,.4,0,16,0,[1,240,15,3.5,"#e8f4ff","#cfe4ff"]],["#50c968","#5fcf6a","#a2dc62",0,.12,.1,9,1,[1,120,13,1.2,"#eef8ff","#d5eaff"]],["#4fcf6c","#ff9cc4","#ffc4da",0,0,.12,7,0,[2,260,1.1,1.3,"#ffb0d0","#ffe3ee"]],["#46c97a","#38c070","#58d06c",0,0,.22,5,0,null],["#62cb62","#3cba62","#6fcf58",0,0,.6,2,0,null],["#b4c456","#6db552","#a6bf4c",0,0,1,3,0,null],["#8fc45c","#9bc04a","#e0bf3e",0,.05,.45,9,0,[2,110,1.2,1.4,"#e8b93a","#c98a2a"]],["#a9b152","#f08a2c","#d8482c",0,.12,.5,11,0,[2,340,1.5,2.4,"#f5a02e","#d2452a"]],["#8c9c62","#a8703c","#8a5a3c",0,.8,0,20,0,[1,460,17,2.5,"#dfeaf5","#bcd0e4"]],["#4fae7c","#3a9f6c","#2f9a66",1,.18,0,13,0,[0,340,.9,.25,"#fff","#fff"]]].map(([y,M,C,T,b,N,A,F,W])=>({v:x(y),a:x(M),b:x(C),s:T,g:b,c:N,nu:A,ar:F,p:W})),na=!1,vn=null,ia=-1,ra=new Ue,id=x("#7f97aa"),rd=x("#232c4c");Jt.ciel=y=>{let M=window.VeutNuit()?1:0;if(y||Gt.matches)return Pr(M),Nn();if(M===wn)return;let C=wn;Nn(),gn(1.4,0,T=>Pr(C+(M-C)*T),()=>Pr(M))};let sa=0,$i=!1,Mt=0,kc=0,aa=0,Nn=()=>{kc=performance.now()},Ti={n:-1,k:1},Hc=[],Qi=0;Jt.pause=y=>{if(y!==na){if(na=y,y){$i=!0,cancelAnimationFrame(Qi);return}$i=document.hidden,!$i&&(sa=performance.now()/1e3,Oo(),Object.assign(Xe,dt),i(),Nn(),cancelAnimationFrame(Qi),Qi=requestAnimationFrame(oa))}};let Vc=0;document.addEventListener("visibilitychange",()=>{document.hidden?$i=!0:$i&&!na&&($i=!1,sa=performance.now()/1e3,Nn(),cancelAnimationFrame(Qi),Qi=requestAnimationFrame(oa))});let Lr=-1,la=null,Wc=0,Xc=0,jc=new xo,qc=new ye,Wn=new Map,Dn=null,Yc=0,Go=new Sn,Zc=ut(0,0,0);Kn.addEventListener("pointerdown",y=>{Nn(),Wn.set(y.pointerId,y);try{Kn.setPointerCapture(y.pointerId)}catch{}if(Dn={x:y.clientX,y:y.clientY,a:ln.a,b:ln.b,ok:!0},Wn.size===2){let[M,C]=[...Wn.values()];Yc=Math.hypot(M.clientX-C.clientX,M.clientY-C.clientY)*ln.z,Dn.ok=!1}}),Kn.addEventListener("pointermove",y=>{if(Nn(),!Wn.has(y.pointerId)){y.pointerType==="mouse"&&(Wc=y.clientX,Xc=y.clientY,la=1);return}if(Wn.set(y.pointerId,y),!Dn)return;if(Wn.size===2){let[T,b]=[...Wn.values()];ln.z=gt(Yc/Math.max(30,Math.hypot(T.clientX-b.clientX,T.clientY-b.clientY)),.45,1.35);return}let M=y.clientX-Dn.x,C=y.clientY-Dn.y;Math.hypot(M,C)>8&&(Dn.ok=!1),Dn.ok||(ln.a=gt(Dn.a-M*.0045,-.9,.9),ln.b=gt(Dn.b+C*.004,-.6,.5),bi=9,Kn.style.cursor="grabbing")});let Kc=y=>{if(Wn.delete(y.pointerId),bi=3.2,y.type==="pointerup"&&Dn&&Dn.ok&&!Wn.size){if(Mi)return Ir&&Ir();let M=Jc(y.clientX,y.clientY);if(!M)return;if(M.t==="jour"){if(M.id===0)return Jt.depart();At[M.id].h=-.25}window.Touche(M.t,M.id)}};Kn.addEventListener("pointerup",Kc),Kn.addEventListener("pointercancel",Kc),Kn.addEventListener("pointerleave",()=>{Lr=-1,la=null}),Kn.addEventListener("wheel",y=>{y.preventDefault(),Nn(),ln.z=gt(ln.z*Math.exp(y.deltaY*.001),.45,1.35)},{passive:!1});let wi=new xt(new ct().setAttribute("position",new Ve([0,0,0,1,0,0,1,1,0,0,0,0,1,1,0,0,1,0],3)),new sn({colorWrite:!1,uniforms:{r:{value:new _t}},side:Ru,vertexShader:"uniform vec4 r;void main(){gl_Position=vec4(mix(r.xy,r.zw,position.xy),-1.,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}"}));wi.frustumCulled=!1,wi.renderOrder=-10,wi.visible=!1,r.add(wi);let $c=new Bi,Qc=new Ke,ko=new Tn,ad=[[[Nt,Rt,tt],ut(pe.achats[0],1.5,0),10.5],[[Wi,Xi,ji,qi,Yi,wr],ut(pe.epargne[0],2.5,pe.epargne[1]),10.5],[[An],ut(pe.bilan[0],1.5,0),10.5],[[ht],ut(4,1.5,pe.factures[1]),22],[[...w,...Ct,Qn,_i,Hi,je,Je,qe,kt,Zi],ut(0,0,0),15.5]],eh="";Jt.maj=(y,M={})=>{t=window.Monde(),Fo(t.mo),eh!==t.ambiance&&(eh=t.ambiance,k());let C=gs();Sr(),fs(),ed(),!Ar&&!Mi&&Cr(Math.min(31,t.j)),se(y&&!C,M.delai||0),C&&se(!1),Po(y),Ks(),Tr(),_s(),ta(),Nn()},Jt.page=y=>{Mi&&Ir&&Ir();let M=y===pt;Qs(y),bi=2.6,Cn(1.2,()=>{bi=3.2}),ta(),!M&&y==="bilan"&&Hn(),!M&&y==="factures"&&Lo(),!M&&y==="achats"&&!Gt.matches&&(We.forEach((C,T)=>{C.dy=7,gn(.4,.35+T%7*.05+(T/7|0)*.035,b=>{C.dy=7*(1-b)*(1-b),(T===We.length-1||b>=1||T%6===0)&&ni()},()=>{C.dy=0,ni()})}),ni())},Jt.paye=(y,M)=>{if(Gt.matches)return;let C=Kt.find(b=>b.id===y),T=At[M];if(T&&M){let b=ei.map((N,A)=>N[4]===M?A:-1).filter(N=>N>=0);if(b.length){let N=t.achats.filter(A=>A.j===M).slice(-1)[0]||{m:9};Ti.n=b[Math.max(0,b.length-gt(Math.round(N.m/9),1,9))],Ti.k=0,gn(.7,.35,A=>{Ti.k=1-(1-A)**3,kn(Ti.n,Ti.k)},()=>{Ti.n=-1,kn()})}Cn(.9,()=>{T.h=-.22,Ji(T.x,.5,T.z,12,"#ffd34d"),Son.maison(3)})}if(C&&pt==="accueil"){let b={...dt};dt.x=b.x+(C.cx-b.x)*.18,dt.z=b.z+(C.cz-b.z)*.18,dt.r=b.r*.9,Cn(1.6,()=>pt==="accueil"&&Qs())}},Jt.fete=()=>Uc(ut(Xe.x,3,Xe.z)),Jt.depart=async()=>{if(Ar||Mi)return;let y=Math.min(31,t.j);Cr(0),Ji(At[0].x,.6,At[0].z,30,"#ffd34d"),await Lc(0,y,.1)};let Ir=null;Jt.intro=()=>{let y=Math.min(31,t.j);if(Gt.matches){se(!1),Cr(y),Object.assign(Xe,dt),document.body.classList.remove("film");return}Mi=!0,Kt.forEach(b=>b.hs.forEach(N=>{N.la=!1,N.sx=N.sy=1e-4,V(N)})),En=0,kn(),Cr(0);let M=At[0];Object.assign(Xe,{x:M.x,y:.8,z:M.z,r:dt.r*.36,a:.75,b:.42,ox:0,oy:0}),Object.assign(dt,{x:M.x-1,y:.6,z:M.z,r:dt.r*.4,a:.35,b:.55,ox:0,oy:0}),bi=2.2;let C=!1,T=()=>{C||(C=!0,Mi=!1,Ir=null,bi=2.3,Qs(),document.body.classList.remove("film"),se(!0,.25),gn(.6,.5,b=>{En=b,kn()},()=>{En=1,kn()}),Cn(1.3,()=>{bi=3.2}),ta(),window.hudMonte&&hudMonte())};Ir=T,Cn(.9,()=>{let b=()=>{C||(dt.x=kt.position.x*.86,dt.z=kt.position.z*.86,Cn(.05,b))};b(),Lc(0,y,Math.min(.17,2.7/y)).then(()=>Cn(.25,T))})},wn=window.VeutNuit()?1:0,Fo(t.mo,!0),Jt.qualite(t.qualite),Oo(),Jt.maj(!1),Object.assign(Xe,dt),addEventListener("resize",Oo),Jt.go=()=>{br="",Sr(),Qi=requestAnimationFrame(oa)},Jt.debug={meteo:Fo,C:Xe,B:dt,R:Ut,S:r,K:e,get cran(){return cn},get net(){return No()}}}document.fonts.load("800 40px Outfit").then(()=>document.fonts.load("600 40px Outfit")).then(()=>window.Demarre());
