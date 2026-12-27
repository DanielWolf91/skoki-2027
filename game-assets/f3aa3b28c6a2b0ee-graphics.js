var PodmuchGraphics=(()=>{var _c=Object.defineProperty;var tm=Object.getOwnPropertyDescriptor;var nm=Object.getOwnPropertyNames;var im=Object.prototype.hasOwnProperty;var sm=(i,e)=>{for(var t in e)_c(i,t,{get:e[t],enumerable:!0})},rm=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of nm(e))!im.call(i,s)&&s!==t&&_c(i,s,{get:()=>e[s],enumerable:!(n=tm(e,s))||n.enumerable});return i};var om=i=>rm(_c({},"__esModule",{value:!0}),i);var Xy={};sm(Xy,{compressedVenue:()=>Ky,create:()=>rA});var Ba=[["coach",1.23,1.9],["tv",-1.54,1.83],["staff",2.45,2.1],["press",-5.22,1.63],["reporter",1.65,5.75],["tv",1.28,4.52],["press",5.49,4.04],["staff",-5.88,6.78],["coach",-2.4,6.94],["staff",4.93,2.15],["press",-3.63,1.62],["tv",5.74,2.81],["staff",-6.5,4.57],["staff",-5.02,6.97],["reporter",-1.32,7.35],["press",4.39,3.54],["staff",3.65,1.89],["coach",-6.38,2.1],["staff",-3.5,6.75],["press",5.45,5.72],["staff",-2.27,5.42],["reporter",-6.52,5.87],["staff",-1.16,4.72],["press",-1.15,5.96],["coach",5.67,1.36],["tv",-6.38,3.27],["staff",-1.23,8.7],["staff",-1.24,9.79],["staff",-3.55,5.69],["reporter",4.48,4.88],["coach",-4.48,5.97],["press",6,6.34],["staff",-5.25,2.58],["staff",-5.97,7.83],["staff",-4.08,7.65],["staff",-2.2,7.89],["staff",-1.22,3.2],["press",1.1,3.18],["staff",-5.68,5.83],["coach",4.52,1.19],["staff",-6.54,1.15],["staff",-3.15,7.69],["staff",3.31,2.82],["press",5.87,4.93],["staff",-4.99,7.84],["staff",-1.97,9.72],["staff",6.62,7.65],["staff",6.54,8.64],["coach",6.62,9.74],["staff",5.41,9.99],["staff",-6.47,6.83],["staff",3.24,10.05],["tv",4.25,9.97],["coach",-6.53,7.78],["staff",2.17,10.05],["staff",1.16,10.05]],am=[4,10,17,29,39,46],Xu=i=>Math.max(0,Math.min(1,i)),Xn=i=>Xu(i)**2*(3-2*Xu(i)),lm=(i,e)=>Math.atan2(e.z-i.z,e.x-i.x),cs=(i,e=1.48)=>[i.x,i.y+e,i.z];function cm(i,e){return e.ceremony?"victory":i.landing==="Upadek"?"fall":i.crowdRecord||e.record?"record":i.landing==="Podparcie"?"poor":e.won?"victory":e.takesLead?"lead":i.distance>=e.k?"good":"poor"}function qu(i,e,t){let{x:n,y:s,z:r,prop:o}=i,{time:a,still:l,level:c,quality:h,ceremony:u,interview:f,rows:p,rivals:d}=t,g=f?e:t.pressSpot,A=(q,oe,W=0)=>({x:n+o*q,y:s-.09+W,z:r+o*oe}),m=[],v=[],E=e.exitAge??e.tick-e.outStart,_=cm(e,t),M=!["poor","fall"].includes(_),S=M&&_!=="good",x=e.exitAge!==void 0&&t.takesLead,y=!f&&(u||e.state==="outrun"||e.exitAge!==void 0),B=y&&(u||E<6),b=Math.max(g?6+Math.min(d.length,4):u?7:3,Math.round(am[c]*[.5,.9,1][h])),R=e.hidden?A(0,0):e,F=u?A(3.2,7.1):R,O=A(0,1.72),I=Math.hypot(e.x-O.x,e.z-O.z),V=y&&!l&&!u&&M&&e.gaitAmount>0?1-Xn((I-.085)/.45):0,G;if(!u&&!f&&d.length){let q=x?l?6:E:0,oe=Xn((q-.75)/1.44),W=Xn((q-2.19)/2.3),ne=.45-.24*Xn((q-1.06)/.36)-.21*Xn((q-1.66)/.4);G={...A(-4.7+2.42*W,4.33-1.49*oe+1.42*W,ne*o-.04*(1-oe)),appearance:d[0],uprightSkis:!0,yaw:-Math.PI/2+2.04*Xn((q-1.91)/.66)-2.04*Xn((q-4.09)/.64),walkDistance:o*(1.49*oe+2.8*W),walkWeight:Xn((q-.75)/.27)*(1-Xn((q-4.12)/.37)),action:q>.75&&q<4.49?"walk":x?"greet":"nervous"},v.push(G)}if(!f&&!u&&(d[1]&&h>=1&&v.push({...A(-3.55,6.24),appearance:d[1],action:"watch",yaw:1.28}),d[2]&&h>=1&&!g&&v.push({...A(4.46,5.65),appearance:d[2],action:"gear",yaw:-1.84}),d[3]&&h===2)){let q=l?0:a%10/10,oe=.5-.5*Math.cos(Math.PI*2*q);v.push({...A(-1.37,4.2+3.16*oe),appearance:d[3],action:"walk",yaw:Math.PI*(.5-Xn((q-.44)/.12)+Xn((q-.94)/.06)),walkDistance:3.16*o*(q>.5?2-oe:oe),walkWeight:Math.abs(Math.sin(Math.PI*2*q))})}let U=t.coach,J=t.country,k=U?.name,Y=f?cs(e,1.6):cs(F,u?1.98:1.32);for(let q=0;q<Ba.length&&m.length+v.length<b;q++){let[oe,W,ne]=Ba[q],le=A(W,ne);if(q||(le.x=n+1.21),g){if(q===4)le={x:g.x-.94,y:g.y,z:g.z-.18};else if(q===5)le=A(1.02,4.78);else if(W>1&&W<5.4&&ne>2.9)continue}if(v.length>=4&&W<-.6&&W>-2.25&&ne>2.65||!g&&!u&&q>2&&W>0&&W<4.05&&ne>2&&ne<6.25&&Math.abs(W-.88*(ne-2.35))<1.06||G&&ne>2.15&&ne<3.65&&W<-2&&W>-5.8||m.some(Qe=>Math.hypot(Qe.x-le.x,Qe.z-le.z)<.67)||v.some(Qe=>Math.hypot(Qe.x-le.x,Qe.z-le.z)<.83)||!e.hidden&&Math.hypot(e.x-le.x,e.z-le.z)<.74)continue;let Se=q<4||q%5===2,ie=Se?J:p.length&&p[q%p.length].country||["AUT","NOR","SLO","GER","JPN"][q%5],we=q===0?U?.name:q===2?t.staff?.name:oe==="reporter"?t.reporter:"",de,be=Y;if(oe==="press")de=B&&S&&!l?"flash":"photo";else if(oe==="tv")de="film";else if(oe==="reporter")de=(f||e.atPress)&&q===4?"interview":"talk";else if(!q&&V>0)de="highfive",be=[e.x+.645,e.y+1.58,e.z+.175];else if(y&&_==="fall")de="concern";else if(y&&!M&&q===0)de="console";else if(B&&M&&(E>.13*(q%5)||u))de=S&&Se?"cheer":"clap";else if(!q&&I<2.8)de=M?"clap":"console";else if(de=["idle","talk","radio","talk","idle"][(q+Math.floor(a/5+q*.38))%5],de==="talk"){let Qe=Ba[q%2?q-1:q+1]||Ba[0];be=cs(A(Qe[1],Qe[2]))}let Je=lm(le,{x:be[0],z:be[2]});m.push({...le,role:oe,greeting:V,country:ie,name:we,action:de,target:be,yaw:Je,seed:q+1})}let Q=hm(i,e,t,m,G,I);return{staff:m,skiers:v,venue:i,level:c,rows:p,greeting:V,time:a,shot:Q,label:k,reaction:_}}function hm(i,e,t,n,s,r){let{ceremony:o,interview:a,directed:l,aspect:c,cpu:h}=t;if(!a&&(e.atPress?t.manualView:!l))return null;let{x:u,y:f,z:p,prop:d}=i;function g(m,v,E,_,M=1){return{name:m,plannedEye:v,plannedAim:E,focal:Math.min(_,c*M)}}if(a||e.atPress)return g("press",[e.x-.69+(a?.13*t.time:.19),e.y+1.56,e.z-2.12],[e.x-.44,e.y+(a?1.33:1.45),e.z],a?1.27:1.03,1.12);if(o)return e.tick>6.04&&e.tick<7.22?g("photographers",[u+3.65*d,f+1.69,p+6.01*d],[u+5.25*d,f+1.31,p+3.7*d],.96*d,1.04*d):null;let A=e.exitAge;if(h&&e.state==="outrun"&&e.tick-e.outStart>1.31&&s)return g("leader",[s.x+.75,s.y+1.6,s.z-2.61],cs(s,1.48),1.22,1.29);if(!h&&e.state==="outrun"&&!e.nightCelebration&&e.landing!=="Upadek"&&e.v<9&&e.tick-e.outStart>2.32)return g("waiting",[e.x+1.72,e.y+1.52,e.z-2.68],cs(e,1.27),1.32,1.46);if(A===void 0||e.hidden)return null;if(A<2.08&&n.length){let m=n[0];return g("coach",[u-.52*d,f+1.72,p+.03*d],cs(m,1.57),.92*d,1.15*d)}if(s&&!t.takesLead&&A>=2.08&&A<3.93)return g("leader",[s.x+.75,s.y+1.6,s.z-2.61],cs(s,1.48),1.22,1.29);if(e.z>p-5*d&&e.z<p+2.45*d){let m=1-Xn((r-1.42)/3);return g("gate",[u-.27*d,f+2.06,e.z-3.63],[u+.48*m,f+1.25,e.z+.51],1.06,1.48)}return null}function Yu(i,e,t,n){if(!i||n.hidden)return;let s=i.shot?t:cs(n,1.28),r=s[0]-e[0],o=s[2]-e[2],a=r*r+o*o;if(a<.01)return;function l(c){if(c.action==="interview"||c.action==="highfive")return!0;let h=((c.x-e[0])*r+(c.z-e[2])*o)/a;return h<0||h>=.94||e[1]+(s[1]-e[1])*h>c.y+2.14?!0:Math.hypot(c.x-e[0]-r*h,c.z-e[2]-o*h)>.51}i.staff=i.staff.filter(l),i.skiers=i.skiers.filter(l)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kf=0,sh=1,Gf=2;var Ys=1,Qf=2,jr=3,yi=0,mn=1,wt=2,ji=0,$r=1,gn=2,rh=3,oh=4,zf=5;var Js=100,Vf=101,Hf=102,Wf=103,Kf=104,Xf=200,qf=201,Yf=202,Jf=203,ah=204,lh=205,Zf=206,jf=207,$f=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,al=0,ll=1,cl=2,Fr=3,hl=4,ul=5,fl=6,dl=7,ch=0,od=1,ad=2,Si=0,sa=1,ra=2,oa=3,Zs=4,aa=5,la=6,ca=7,Kc="attached",ld="detached",hh=300,Ms=301,eo=302,Bl=303,Rl=304,zn=1e3,Gn=1001,Nr=1002,Nt=1003,to=1004;var js=1005;var yt=1006,no=1007;var un=1008;var Xe=1009,uh=1010,fh=1011,$i=1012,Dl=1013,Hn=1014,nn=1015,Ct=1016,Ll=1017,Pl=1018,$s=1020,io=35902,so=35899,dh=1021,er=1022,qt=1023,zi=1026,es=1027,Mi=1028,Fl=1029,Pn=1030,Nl=1031;var Ul=1033,Es=33776,ts=33777,ha=33778,ns=33779,ro=35840,Ol=35841,Cs=35842,tr=35843,oo=36196,nr=37492,ir=37496,ao=37488,lo=37489,sr=37490,co=37491,is=37808,kl=37809,Gl=37810,Ql=37811,ws=37812,zl=37813,Vl=37814,Hl=37815,Wl=37816,Kl=37817,Xl=37818,ql=37819,Yl=37820,Jl=37821,bs=36492,Zl=36494,ho=36495,uo=36283,fo=36284,rr=36285,po=36286;var Os=2300,ks=2301,rl=2302,Xc=2303,qc=2400,Yc=2401,Jc=2402,cd=2500;var ph=0,ua=1,Ao=2,hd=3200;var jl=0,ud=1,$n="",vt="srgb",dn="srgb-linear",Ur="linear",Mt="srgb";var ol=7680;var fd=519,dd=512,pd=513,Ad=514,Ah=515,md=516,gd=517,mh=518,gh=519,xh=35044,ss=35048;var vh="300 es",Yn=2e3,Or=2001;function um(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){let i=kr("canvas");return i.style.display="block",i}var Ju={},Gr=null;function Go(...i){let e="THREE."+i.shift();Gr?Gr("log",e,...i):console.log(e,...i)}function vd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=vd(i);let e="THREE."+i.shift();if(Gr)Gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=vd(i);let e="THREE."+i.shift();if(Gr)Gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Us(...i){let e=i.join(" ");e in Ju||(Ju[e]=!0,Ue(...i))}function _d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yd={[al]:al,[cl]:fl,[hl]:hl,[Fr]:ul,[ll]:ll,[fl]:cl,[dl]:dl,[ul]:Fr},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=1234567,Oo=Math.PI/180,Gs=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function _h(i,e){return(i%e+e)%e}function dm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pm(i,e,t){return i!==e?(t-i)/(e-i):0}function ko(i,e,t){return(1-t)*i+t*e}function Am(i,e,t,n){return ko(i,e,1-Math.exp(-t*n))}function mm(i,e=1){return e-Math.abs(_h(i,e*2)-e)}function gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _m(i,e){return i+Math.random()*(e-i)}function ym(i){return i*(.5-Math.random())}function Sm(i){i!==void 0&&(Zu=i);let e=Zu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mm(i){return i*Oo}function Em(i){return i*Gs}function Cm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),d=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*p,a*h,a*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sh(i,e){if(e.constructor===Float32Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mh(i,e){if(e.constructor===Float32Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ec={DEG2RAD:Oo,RAD2DEG:Gs,generateUUID:Ei,clamp:pt,euclideanModulo:_h,mapLinear:dm,inverseLerp:pm,lerp:ko,damp:Am,pingpong:mm,smoothstep:gm,smootherstep:xm,randInt:vm,randFloat:_m,randFloatSpread:ym,seededRandom:Sm,degToRad:Mm,radToDeg:Em,isPowerOfTwo:Cm,ceilPowerOfTwo:wm,floorPowerOfTwo:yh,setQuaternionFromProperEuler:bm,normalize:Mh,denormalize:Sh},Ih=class Ih{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ih.prototype.isVector2=!0;var ye=Ih,pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],g=r[o+3];if(u!==g||l!==f||c!==p||h!==d){let A=l*f+c*p+h*d+u*g;A<0&&(f=-f,p=-p,d=-d,g=-g,A=-A);let m=1-a;if(A<.9995){let v=Math.acos(A),E=Math.sin(v);m=Math.sin(m*v)/E,a=Math.sin(a*v)/E,l=l*m+f*a,c=c*m+p*a,h=h*m+d*a,u=u*m+g*a}else{l=l*m+f*a,c=c*m+p*a,h=h*m+d*a,u=u*m+g*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return e[t]=a*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-a*p,e[t+2]=c*d+h*p+a*f-l*u,e[t+3]=h*d-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class Th{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yc.copy(this).projectOnVector(e),this.sub(yc)}reflect(e){return this.sub(yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;var D=Th,yc=new D,ju=new pn,Bh=class Bh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],g=s[0],A=s[3],m=s[6],v=s[1],E=s[4],_=s[7],M=s[2],S=s[5],x=s[8];return r[0]=o*g+a*v+l*M,r[3]=o*A+a*E+l*S,r[6]=o*m+a*_+l*x,r[1]=c*g+h*v+u*M,r[4]=c*A+h*E+u*S,r[7]=c*m+h*_+u*x,r[2]=f*g+p*v+d*M,r[5]=f*A+p*E+d*S,r[8]=f*m+p*_+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,d=t*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=f*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return Us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return Us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bh.prototype.isMatrix3=!0;var Ye=Bh,Sc=new Ye,$u=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Im(){let i={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dn]:{primaries:e,whitePoint:n,transfer:Ur,toXYZ:$u,fromXYZ:ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:$u,fromXYZ:ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}var it=Im();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=kr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tm=0,Qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mc(s[o].image)):r.push(Mc(s[o]))}else r=Mc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Bm=0,Ec=new D,Ht=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=yt,o=un,a=qt,l=Xe,c=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ei(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zn:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zn:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=hh;Ht.DEFAULT_ANISOTROPY=1;var Rh=class Rh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],g=l[2],A=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(d-A)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(d+A)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(p+1)/2,M=(m+1)/2,S=(h+f)/4,x=(u+g)/4,y=(d+A)/4;return E>_&&E>M?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=x/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=y/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((A-d)*(A-d)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(A-d)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rh.prototype.isVector4=!0;var at=Rh,Al=class extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends Al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ms=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zr=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tl=class Tl{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,d,g,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,d,g,A)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,d,g,A){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=d,m[11]=g,m[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Tl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,d=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=d+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,g=c*u;t[0]=f+g*a,t[4]=d*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-d,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,g=c*u;t[0]=f-g*a,t[4]=-o*u,t[8]=d+p*a,t[1]=p+d*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,d=a*h,g=a*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=p*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,d=a*l,g=a*c;t[0]=l*h,t[4]=g-f*u,t[8]=d*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*l,p=o*c,d=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=o*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Dm)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),hs.crossVectors(n,On),hs.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),hs.crossVectors(n,On)),hs.normalize(),Ra.crossVectors(On,hs),s[0]=hs.x,s[4]=Ra.x,s[8]=On.x,s[1]=hs.y,s[5]=Ra.y,s[9]=On.y,s[2]=hs.z,s[6]=Ra.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],g=n[6],A=n[10],m=n[14],v=n[3],E=n[7],_=n[11],M=n[15],S=s[0],x=s[4],y=s[8],B=s[12],b=s[1],R=s[5],F=s[9],O=s[13],I=s[2],V=s[6],G=s[10],U=s[14],J=s[3],k=s[7],Y=s[11],Q=s[15];return r[0]=o*S+a*b+l*I+c*J,r[4]=o*x+a*R+l*V+c*k,r[8]=o*y+a*F+l*G+c*Y,r[12]=o*B+a*O+l*U+c*Q,r[1]=h*S+u*b+f*I+p*J,r[5]=h*x+u*R+f*V+p*k,r[9]=h*y+u*F+f*G+p*Y,r[13]=h*B+u*O+f*U+p*Q,r[2]=d*S+g*b+A*I+m*J,r[6]=d*x+g*R+A*V+m*k,r[10]=d*y+g*F+A*G+m*Y,r[14]=d*B+g*O+A*U+m*Q,r[3]=v*S+E*b+_*I+M*J,r[7]=v*x+E*R+_*V+M*k,r[11]=v*y+E*F+_*G+M*Y,r[15]=v*B+E*O+_*U+M*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],g=e[7],A=e[11],m=e[15],v=l*p-c*f,E=a*p-c*u,_=a*f-l*u,M=o*p-c*h,S=o*f-l*h,x=o*u-a*h;return t*(g*v-A*E+m*_)-n*(d*v-A*M+m*S)+s*(d*E-g*M+m*x)-r*(d*_-g*S+A*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],g=e[13],A=e[14],m=e[15],v=t*a-n*o,E=t*l-s*o,_=t*c-r*o,M=n*l-s*a,S=n*c-r*a,x=s*c-r*l,y=h*g-u*d,B=h*A-f*d,b=h*m-p*d,R=u*A-f*g,F=u*m-p*g,O=f*m-p*A,I=v*O-E*F+_*R+M*b-S*B+x*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return e[0]=(a*O-l*F+c*R)*V,e[1]=(s*F-n*O-r*R)*V,e[2]=(g*x-A*S+m*M)*V,e[3]=(f*S-u*x-p*M)*V,e[4]=(l*b-o*O-c*B)*V,e[5]=(t*O-s*b+r*B)*V,e[6]=(A*_-d*x-m*E)*V,e[7]=(h*x-f*_+p*E)*V,e[8]=(o*F-a*b+c*y)*V,e[9]=(n*b-t*F-r*y)*V,e[10]=(d*S-g*_+m*v)*V,e[11]=(u*_-h*S-p*v)*V,e[12]=(a*B-o*R-l*y)*V,e[13]=(t*R-n*B+s*y)*V,e[14]=(g*E-d*M-A*v)*V,e[15]=(h*M-u*E+f*v)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,d=r*u,g=o*h,A=o*u,m=a*u,v=l*c,E=l*h,_=l*u,M=n.x,S=n.y,x=n.z;return s[0]=(1-(g+m))*M,s[1]=(p+_)*M,s[2]=(d-E)*M,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(f+m))*S,s[6]=(A+v)*S,s[7]=0,s[8]=(d+E)*x,s[9]=(A-v)*x,s[10]=(1-(f+g))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,h=1/a,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),d,g;if(l)d=r/(o-r),g=o*r/(o-r);else if(a===Yn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Or)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),d,g;if(l)d=1/(o-r),g=o/(o-r);else if(a===Yn)d=-2/(o-r),g=-(o+r)/(o-r);else if(a===Or)d=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Tl.prototype.isMatrix4=!0;var Te=Tl,gr=new D,ii=new Te,Rm=new D(0,0,0),Dm=new D(1,1,1),hs=new D,Ra=new D,On=new D,tf=new Te,nf=new pn,Vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lm=0,sf=new D,xr=new pn,Pi=new Te,Da=new D,wo=new D,Pm=new D,Fm=new pn,rf=new D(1,0,0),of=new D(0,1,0),af=new D(0,0,1),lf={type:"added"},Nm={type:"removed"},vr={type:"childadded",child:null},Cc={type:"childremoved",child:null},Et=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Vi,n=new pn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new Ye}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(rf,e)}rotateY(e){return this.rotateOnAxis(of,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rf,e)}translateY(e){return this.translateOnAxis(of,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(wo,Da,this.up):Pi.lookAt(Da,wo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Pi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),vr.child=e,this.dispatchEvent(vr),vr.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nm),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,Pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new D(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let A=t.getJointPose(g,n),m=this._getHandJoint(c,g);A!==null&&(m.matrix.fromArray(A.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=A.radius),m.visible=A!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},La={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=_h(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wc(o,r,e+1/3),this.g=wc(o,r,e),this.b=wc(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return it.workingToColorSpace(vn.copy(this),e),Math.round(pt(vn.r*255,0,255))*65536+Math.round(pt(vn.g*255,0,255))*256+Math.round(pt(vn.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=vt){it.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(La);let n=ko(us.h,La.h,t),s=ko(us.s,La.s,t),r=ko(us.l,La.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new ge;ge.NAMES=Sd;var zo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hr=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new D,Fi=new D,bc=new D,Ni=new D,_r=new D,yr=new D,cf=new D,Ic=new D,Tc=new D,Bc=new D,Rc=new at,Dc=new at,Lc=new at,Gi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Fi.subVectors(n,t),bc.subVectors(e,t);let o=si.dot(si),a=si.dot(Fi),l=si.dot(bc),c=Fi.dot(Fi),h=Fi.dot(bc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Rc.setScalar(0),Dc.setScalar(0),Lc.setScalar(0),Rc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,n),Lc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rc,r.x),o.addScaledVector(Dc,r.y),o.addScaledVector(Lc,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Fi.subVectors(e,t),si.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),si.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),yr.subVectors(r,n),Ic.subVectors(e,n);let l=_r.dot(Ic),c=yr.dot(Ic);if(l<=0&&c<=0)return t.copy(n);Tc.subVectors(e,s);let h=_r.dot(Tc),u=yr.dot(Tc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(_r,o);Bc.subVectors(e,r);let p=_r.dot(Bc),d=yr.dot(Bc);if(d>=0&&p<=d)return t.copy(r);let g=p*c-l*d;if(g<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(yr,a);let A=h*d-p*u;if(A<=0&&u-h>=0&&p-d>=0)return cf.subVectors(r,s),a=(u-h)/(u-h+(p-d)),t.copy(s).addScaledVector(cf,a);let m=1/(A+g+f);return o=g*m,a=f*m,t.copy(n).addScaledVector(_r,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bo),Fa.subVectors(this.max,bo),Sr.subVectors(e.a,bo),Mr.subVectors(e.b,bo),Er.subVectors(e.c,bo),fs.subVectors(Mr,Sr),ds.subVectors(Er,Mr),Ls.subVectors(Sr,Er);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Ls.z,Ls.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Ls.z,0,-Ls.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Ls.y,Ls.x,0];return!Pc(t,Sr,Mr,Er,Fa)||(t=[1,0,0,0,1,0,0,0,1],!Pc(t,Sr,Mr,Er,Fa))?!1:(Na.crossVectors(fs,ds),t=[Na.x,Na.y,Na.z],Pc(t,Sr,Mr,Er,Fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new D,new D,new D,new D,new D,new D,new D,new D],ri=new D,Pa=new Cn,Sr=new D,Mr=new D,Er=new D,fs=new D,ds=new D,Ls=new D,bo=new D,Fa=new D,Na=new D,Ps=new D;function Pc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $t=new D,Ua=new ye,Om=0,tt=class extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Om++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xh,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e!==void 0?$l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mh(e,this.array)}};var Vo=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ho=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},km=new Cn,Io=new D,Fc=new D,_n=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):km.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Io,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(Fc)),this.expandByPoint(Io.copy(e.center).sub(Fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gm=0,qn=new Te,Nc=new Et,Cr=new D,kn=new Cn,To=new Cn,cn=new D,st=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(um(e)?Ho:Vo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(kn.min,To.min),kn.expandByPoint(cn),cn.addVectors(kn.max,To.max),kn.expandByPoint(cn)):(kn.expandByPoint(To.min),kn.expandByPoint(To.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),cn.add(Cr)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new D,l[B]=new D;let h=new D,u=new D,f=new D,p=new ye,d=new ye,g=new ye,A=new D,m=new D;function v(B,b,R){c[B]=c[b]=c[R]=1,h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,R),p.fromBufferAttribute(r,B),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,R),u.sub(h),f.sub(h),d.sub(p),g.sub(p);let F=1/(d.x*g.y-g.x*d.y);isFinite(F)&&(A.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(F),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(F),a[B].add(A),a[b].add(A),a[R].add(A),l[B].add(m),l[b].add(m),l[R].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let B=0,b=E.length;B<b;++B){let R=E[B],F=R.start,O=R.count;for(let I=F,V=F+O;I<V;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new D,M=new D,S=new D,x=new D;function y(B){S.fromBufferAttribute(s,B),x.copy(S);let b=a[B];_.copy(b),_.sub(S.multiplyScalar(S.dot(b))).normalize(),M.crossVectors(x,b);let F=M.dot(l[B])<0?-1:1;o.setXYZW(B,_.x,_.y,_.z,F)}for(let B=0,b=n.count;B<b;++B)c[B]&&y(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),g=e.getX(f+1),A=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,A),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let g=0,A=l.length;g<A;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let m=0;m<h;m++)f[d++]=c[p++]}return new tt(f,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xh,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var En=new D,gs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$l(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mh(e,this.data.array)}},Uc=new D,Qm=new D,zm=new Ye,oi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Uc.subVectors(n,t).cross(Qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zm.getNormalMatrix(e),s=this.coplanarPoint(Uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vm=0,wn=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=$r,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=lh,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ai=class extends wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wr,Bo=new D,br=new D,Ir=new D,Tr=new ye,Ro=new ye,Md=new Te,Oa=new D,Do=new D,ka=new D,uf=new ye,Oc=new ye,ff=new ye,xi=class extends Et{constructor(e=new ai){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qs(t,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new gs(n,3,0,!1)),wr.setAttribute("uv",new gs(n,2,3,!1))}this.geometry=wr,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),Md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ga(Oa.set(-.5,-.5,0),Ir,o,br,s,r),Ga(Do.set(.5,-.5,0),Ir,o,br,s,r),Ga(ka.set(.5,.5,0),Ir,o,br,s,r),uf.set(0,0),Oc.set(1,0),ff.set(1,1);let a=e.ray.intersectTriangle(Oa,Do,ka,!1,Bo);if(a===null&&(Ga(Do.set(-.5,.5,0),Ir,o,br,s,r),Oc.set(0,1),a=e.ray.intersectTriangle(Oa,ka,Do,!1,Bo),a===null))return;let l=e.ray.origin.distanceTo(Bo);l<e.near||l>e.far||t.push({distance:l,point:Bo.clone(),uv:Gi.getInterpolation(Bo,Oa,Do,ka,uf,Oc,ff,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ga(i,e,t,n,s,r){Tr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ro.x=r*Tr.x-s*Tr.y,Ro.y=s*Tr.x+r*Tr.y):Ro.copy(Tr),i.copy(e),i.x+=Ro.x,i.y+=Ro.y,i.applyMatrix4(Md)}var Oi=new D,kc=new D,Qa=new D,za=new D,zs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kc.copy(e).add(t).multiplyScalar(.5),Qa.copy(t).sub(e).normalize(),za.copy(this.origin).sub(kc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qa),a=za.dot(this.direction),l=-za.dot(Qa),c=za.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*l-a,f=o*a-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let g=1/h;u*=g,f*=g,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector(Qa,f),p}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,p=e.z-o.z,d=t.x-o.x,g=t.y-o.y,A=t.z-o.z,m=n.x-o.x,v=n.y-o.y,E=n.z-o.z,_=Math.abs(l),M=Math.abs(c),S=Math.abs(h),x,y,B,b,R,F,O,I,V,G,U,J;if(_>=M&&_>=S?(B=l,F=u,V=d,J=m,l>=0?(x=c,y=h,b=f,R=p,O=g,I=A,G=v,U=E):(x=h,y=c,b=p,R=f,O=A,I=g,G=E,U=v)):M>=S?(B=c,F=f,V=g,J=v,c>=0?(x=h,y=l,b=p,R=u,O=A,I=d,G=E,U=m):(x=l,y=h,b=u,R=p,O=d,I=A,G=m,U=E)):(B=h,F=p,V=A,J=E,h>=0?(x=l,y=c,b=u,R=f,O=d,I=g,G=m,U=v):(x=c,y=l,b=f,R=u,O=g,I=d,G=v,U=m)),B===0)return null;let k=x/B,Y=y/B,Q=1/B,q=b-k*F,oe=R-Y*F,W=O-k*V,ne=I-Y*V,le=G-k*J,Se=U-Y*J,ie=le*ne-Se*W,we=q*Se-oe*le,de=W*oe-ne*q;if(s){if(ie<0||we<0||de<0)return null}else if((ie<0||we<0||de<0)&&(ie>0||we>0||de>0))return null;let be=ie+we+de;if(be===0)return null;let Je=Q*(ie*F+we*V+de*J);return(be>0?Je<0:Je>0)?null:this.at(Je/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},df=new Te,Fs=new zs,Va=new _n,pf=new D,Ha=new D,Wa=new D,Ka=new D,Gc=new D,Xa=new D,Af=new D,qa=new D,At=class extends Et{constructor(e=new st,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Gc.fromBufferAttribute(u,e),o?Xa.addScaledVector(Gc,h):Xa.addScaledVector(Gc.sub(t),h))}t.add(Xa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(Va.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Va,pf)===null||Fs.origin.distanceToSquared(pf)>(e.far-e.near)**2))&&(df.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(df),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let A=f[d],m=o[A.materialIndex],v=Math.max(A.start,p.start),E=Math.min(a.count,Math.min(A.start+A.count,p.start+p.count));for(let _=v,M=E;_<M;_+=3){let S=a.getX(_),x=a.getX(_+1),y=a.getX(_+2);s=Ya(this,m,e,n,c,h,u,S,x,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let A=d,m=g;A<m;A+=3){let v=a.getX(A),E=a.getX(A+1),_=a.getX(A+2);s=Ya(this,o,e,n,c,h,u,v,E,_),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let A=f[d],m=o[A.materialIndex],v=Math.max(A.start,p.start),E=Math.min(l.count,Math.min(A.start+A.count,p.start+p.count));for(let _=v,M=E;_<M;_+=3){let S=_,x=_+1,y=_+2;s=Ya(this,m,e,n,c,h,u,S,x,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let d=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let A=d,m=g;A<m;A+=3){let v=A,E=A+1,_=A+2;s=Ya(this,o,e,n,c,h,u,v,E,_),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}}};function Hm(i,e,t,n,s,r,o,a){let l;if(e.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===yi,a),l===null)return null;qa.copy(a),qa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:i}}function Ya(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ha),i.getVertexPosition(l,Wa),i.getVertexPosition(c,Ka);let h=Hm(i,e,t,n,Ha,Wa,Ka,Af);if(h){let u=new D;Gi.getBarycoord(Af,Ha,Wa,Ka,u),s&&(h.uv=Gi.getInterpolatedAttribute(s,a,l,c,u,new ye)),r&&(h.uv1=Gi.getInterpolatedAttribute(r,a,l,c,u,new ye)),o&&(h.normal=Gi.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Gi.getNormal(Ha,Wa,Ka,f.normal),h.face=f,h.barycoord=u}return h}var Lo=new at,mf=new at,gf=new at,Wm=new at,xf=new Te,Ja=new D,Qc=new _n,vf=new Te,zc=new zs,Vs=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kc,this.bindMatrix=new Te,this.bindMatrixInverse=new Te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingBox.expandByPoint(Ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ja),this.boundingSphere.expandByPoint(Ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qc.copy(this.boundingSphere),Qc.applyMatrix4(s),e.ray.intersectsSphere(Qc)!==!1&&(vf.copy(s).invert(),zc.copy(e.ray).applyMatrix4(vf),!(this.boundingBox!==null&&zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;mf.fromBufferAttribute(s.attributes.skinIndex,e),gf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Lo.copy(t),t.set(0,0,0,0)):(Lo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Lo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=gf.getComponent(r);if(o!==0){let a=mf.getComponent(r);xf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Wm.copy(Lo).applyMatrix4(xf),o)}}return t.isVector4&&(t.w=Lo.w),t.applyMatrix4(this.bindMatrixInverse)}},Wr=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Jn=class extends Ht{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Nt,h=Nt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_f=new Te,Km=new Te,Wo=class i{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Te)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Te;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Km;_f.multiplyMatrices(a,t[r]),_f.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Jn(t,e,e,qt,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ue("Skeleton: No bone found with UUID:",r),o=new Wr),this.bones.push(o),this.boneInverses.push(new Te().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Hi=class extends tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Br=new Te,yf=new Te,Za=[],Sf=new Cn,Xm=new Te,Po=new At,Fo=new _n,hn=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Sf.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(Sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Fo.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),e.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),yf.multiplyMatrices(n,Br),Po.matrixWorld=yf,Po.raycast(e,Za);for(let o=0,a=Za.length;o<a;o++){let l=Za[o];l.instanceId=r,l.object=this,t.push(l)}Za.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jn(new Float32Array(s*this.count),s,this.count,Mi,nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ns=new _n,qm=new ye(.5,.5),ja=new D,Zn=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],g=r[9],A=r[10],m=r[11],v=r[12],E=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,p-h,m-d,M-v).normalize(),s[1].setComponents(c+o,p+h,m+d,M+v).normalize(),s[2].setComponents(c+a,p+u,m+g,M+E).normalize(),s[3].setComponents(c-a,p-u,m-g,M-E).normalize(),n)s[4].setComponents(l,f,A,_).normalize(),s[5].setComponents(c-l,p-f,m-A,M-_).normalize();else if(s[4].setComponents(c-l,p-f,m-A,M-_).normalize(),t===Yn)s[5].setComponents(c+l,p+f,m+A,M+_).normalize();else if(t===Or)s[5].setComponents(l,f,A,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=qm.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mf=new Te,ml=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zn),n[s].setFromProjectionMatrix(Mf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Kr=class extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new D,xl=new D,Ef=new Te,No=new zs,$a=new _n,Vc=new D,Cf=new D,Hs=class extends Et{constructor(e=new st,t=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gl.fromBufferAttribute(t,s-1),xl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gl.distanceTo(xl);e.setAttribute("lineDistance",new nt(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,e.ray.intersectsSphere($a)===!1)return;Ef.copy(s).invert(),No.copy(e.ray).applyMatrix4(Ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=p,A=d-1;g<A;g+=c){let m=h.getX(g),v=h.getX(g+1),E=el(this,e,No,l,m,v,g);E&&t.push(E)}if(this.isLineLoop){let g=h.getX(d-1),A=h.getX(p),m=el(this,e,No,l,g,A,d-1);m&&t.push(m)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=p,A=d-1;g<A;g+=c){let m=el(this,e,No,l,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=el(this,e,No,l,d-1,p,d-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function el(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(gl.fromBufferAttribute(a,s),xl.fromBufferAttribute(a,r),t.distanceSqToSegment(gl,xl,Vc,Cf)>n)return;Vc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vc);if(!(c<e.near||c>e.far))return{distance:c,point:Cf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var wf=new D,bf=new D,xs=class extends Hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)wf.fromBufferAttribute(t,s),bf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+wf.distanceTo(bf);e.setAttribute("lineDistance",new nt(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ko=class extends Hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xr=class extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},If=new Te,Zc=new zs,tl=new _n,nl=new D,bn=class extends Et{constructor(e=new st,t=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;If.copy(s).invert(),Zc.copy(e.ray).applyMatrix4(If);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,g=p;d<g;d++){let A=c.getX(d);nl.fromBufferAttribute(u,A),Tf(nl,A,l,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,g=p;d<g;d++)nl.fromBufferAttribute(u,d),Tf(nl,d,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tf(i,e,t,n,s,r,o){let a=Zc.distanceSqToPoint(i);if(a<t){let l=new D;Zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var vs=class extends Ht{constructor(e=[],t,n,s,r,o,a,l,c,h,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Xo=class extends vs{constructor(e,t,n,s,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Gn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},qr=class extends vs{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Ms),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},qo=class extends Ht{constructor(e=[],t=Ms,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tn=class extends Ht{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends Ht{constructor(e,t,n=Hn,s,r,o,a=Nt,l=Nt,c,h=zi,u=1){if(h!==zi&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yo=class extends li{constructor(e,t=Hn,n=Ms,s,r,o=Nt,a=Nt,l,c=zi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jo=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_s=class i extends st{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function d(g,A,m,v,E,_,M,S,x,y,B){let b=_/x,R=M/y,F=_/2,O=M/2,I=S/2,V=x+1,G=y+1,U=0,J=0,k=new D;for(let Y=0;Y<G;Y++){let Q=Y*R-O;for(let q=0;q<V;q++){let oe=q*b-F;k[g]=oe*v,k[A]=Q*E,k[m]=I,c.push(k.x,k.y,k.z),k[g]=0,k[A]=0,k[m]=S>0?1:-1,h.push(k.x,k.y,k.z),u.push(q/x),u.push(1-Y/y),U+=1}}for(let Y=0;Y<y;Y++)for(let Q=0;Q<x;Q++){let q=f+Q+V*Y,oe=f+Q+V*(Y+1),W=f+(Q+1)+V*(Y+1),ne=f+(Q+1)+V*Y;l.push(q,oe,ne),l.push(oe,W,ne),J+=6}a.addGroup(p,J,B),p+=J,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wi=class i extends st{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,g=[],A=n/2,m=0;v(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(p,2));function v(){let _=new D,M=new D,S=0,x=(t-e)/n;for(let y=0;y<=r;y++){let B=[],b=y/r,R=b*(t-e)+e;for(let F=0;F<=s;F++){let O=F/s,I=O*l+a,V=Math.sin(I),G=Math.cos(I);M.x=R*V,M.y=-b*n+A,M.z=R*G,u.push(M.x,M.y,M.z),_.set(V,x,G).normalize(),f.push(_.x,_.y,_.z),p.push(O,1-b),B.push(d++)}g.push(B)}for(let y=0;y<s;y++)for(let B=0;B<r;B++){let b=g[B][y],R=g[B+1][y],F=g[B+1][y+1],O=g[B][y+1];(e>0||B!==0)&&(h.push(b,R,O),S+=3),(t>0||B!==r-1)&&(h.push(R,F,O),S+=3)}c.addGroup(m,S,0),m+=S}function E(_){let M=d,S=new ye,x=new D,y=0,B=_===!0?e:t,b=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,A*b,0),f.push(0,b,0),p.push(.5,.5),d++;let R=d;for(let F=0;F<=s;F++){let I=F/s*l+a,V=Math.cos(I),G=Math.sin(I);x.x=B*G,x.y=A*b,x.z=B*V,u.push(x.x,x.y,x.z),f.push(0,b,0),S.x=V*.5+.5,S.y=G*.5*b+.5,p.push(S.x,S.y),d++}for(let F=0;F<s;F++){let O=M+F,I=R+F;_===!0?h.push(I,I+1,O):h.push(I+1,I,O),y+=3}c.addGroup(m,y,_===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zo=class i extends Wi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Vn=class i extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],d=[],g=[],A=[];for(let m=0;m<h;m++){let v=m*f-o;for(let E=0;E<c;E++){let _=E*u-r;d.push(_,-v,0),g.push(0,0,1),A.push(E/a),A.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let E=v+c*m,_=v+c*(m+1),M=v+1+c*(m+1),S=v+1+c*m;p.push(E,_,S),p.push(_,M,S)}this.setIndex(p),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(g,3)),this.setAttribute("uv",new nt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ws=class i extends st{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,p=[],d=[],g=[],A=[];for(let m=0;m<=n;m++){let v=[],E=m/n,_=o+E*a,M=e*Math.cos(_),S=Math.sqrt(e*e-M*M),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let B=y/t,b=s+B*r;u.x=-S*Math.cos(b),u.y=M,u.z=S*Math.sin(b),d.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),A.push(B+x,1-E),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let E=h[m][v+1],_=h[m][v],M=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&p.push(E,_,S),(m!==n-1||l<Math.PI)&&p.push(_,M,S)}this.setIndex(p),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(g,3)),this.setAttribute("uv",new nt(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Bf(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function Bf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ym(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Wn={clone:or,merge:yn},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new at().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yr=class extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bt=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Us('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Us('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vl=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_l=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function As(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function jm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Rf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function $m(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yc:r=e,a=2*t-n;break;case Jc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yc:o=e,l=2*n-t;break;case Jc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),g=d*d,A=g*d,m=-f*A+2*f*g-f*d,v=(1+f)*A+(-1.5-2*f)*g+(-.5+f)*d+1,E=(-1-p)*A+(1.5+p)*g+.5*d,_=p*A-p*g;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+v*o[c+M]+E*o[l+M]+_*o[u+M];return r}},Sl=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ml=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},El=class extends vi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(s-t),g=1-d;for(let A=0;A!==a;++A)r[A]=o[c+A]*g+o[l+A]*d;return r}let f=a*2,p=e-1;for(let d=0;d!==a;++d){let g=o[c+d],A=o[l+d],m=p*f+d*2,v=u[m],E=u[m+1],_=e*f+d*2,M=h[_],S=h[_+1],x=t0(n,t,v,M,s);r[d]=Ed(x,g,E,S,A)}return r}};function Ed(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function e0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function t0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ed(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=e0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Uo(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new El(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case ks:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break;case Xc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return ks;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Uo(this.settings)&&(Df(this.settings.inTangents,e),Df(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Uo(this.settings)&&(Lf(this.settings.inTangents,e),Lf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&fm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let g=t[u+d];if(g!==t[f+d]||g!==t[p+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Df(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ks;var Ki=class extends Ln{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Os;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="color";var Xi=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Xi.prototype.ValueTypeName="number";var Cl=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},qi=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Os;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};ys.prototype.ValueTypeName="vector";var $o=class{constructor(e="",t=-1,n=[],s=cd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(i0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ln.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=jm(l);l=Rf(l,1,h),c=Rf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Xi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function n0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xi;case"vector":case"vector2":case"vector3":case"vector4":return ys;case"color":return jo;case"quaternion":return qi;case"bool":case"boolean":return Ki;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function i0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=n0(i.type);if(i.times===void 0){let n=[],s=[];$m(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Uo(i.settings)&&(t.settings={inTangents:As(i.settings.inTangents,Float32Array),outTangents:As(i.settings.outTangents,Float32Array)}),t}var mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Pf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Pf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var wl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cd=new wl,jn=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},jc=class extends Error{constructor(e,t){super(e),this.response=t}},_i=class extends jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:n,onError:s});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ki[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,d=p!==0,g=0,A=new ReadableStream({start(m){v();function v(){u.read().then(({done:E,value:_})=>{if(E)m.close();else{g+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:g,total:p});for(let S=0,x=h.length;S<x;S++){let y=h[S];y.onProgress&&y.onProgress(M)}m.enqueue(_),v()}},E=>{m.error(E)})}}});return new Response(A)}else throw new jc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(d=>p.decode(d))}}}).then(c=>{mi.add(`file:${e}`,c);let h=ki[e];delete ki[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=ki[e];if(h===void 0)throw this.manager.itemError(e),c;delete ki[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=new WeakMap,bl=class extends jn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Rr.get(o);u===void 0&&(u=[],Rr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=kr("img");function l(){h(),t&&t(this);let u=Rr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Rr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),mi.remove(`image:${e}`);let f=Rr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}Rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ci=class extends jn{constructor(e){super(e)}load(e,t,n,s){let r=new Ht,o=new bl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ks=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ea=class extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Hc=new Te,Ff=new D,Nf=new D,Jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Xe,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zn,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ff),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Or||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},il=new D,sl=new pn,Ai=new D,ta=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(il,sl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(il,sl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new D,Uf=new ye,Of=new ye,Zt=class extends ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Uf,Of),t.subVectors(Of,Uf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$c=class extends Jr{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xs=class extends Ks{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new $c}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},eh=class extends Jr{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},qs=class extends Ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ji=class extends ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends Jr{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Wc=new WeakMap,na=class extends jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Wc.has(o)===!0?(s&&s(Wc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return mi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Wc.set(l,c),mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=-90,Lr=1,Zr=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Dr,Lr,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Dr,Lr,e,t);r.layers=this.layers,this.add(r);let o=new Zt(Dr,Lr,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Dr,Lr,e,t);a.layers=this.layers,this.add(a);let l=new Zt(Dr,Lr,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Dr,Lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Il=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ia=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=s0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function s0(){this._document.hidden===!1&&this.reset()}var Ch="\\[\\]\\.:\\/",r0=new RegExp("["+Ch+"]","g"),wh="[^"+Ch+"]",o0="[^"+Ch.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",wh),l0=/(WCOD+)?/.source.replace("WCOD",o0),c0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),u0=new RegExp("^"+a0+l0+c0+h0+"$"),f0=["material","materials","bones","map"],nh=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(e){let t=u0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=nh;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);var Dh=class Dh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Dh.prototype.isMatrix2=!0;var ih=Dh;function bh(i,e,t,n){let s=d0(n);switch(t){case dh:return i*e;case Mi:return i*e/s.components*s.byteLength;case Fl:return i*e/s.components*s.byteLength;case Pn:return i*e*2/s.components*s.byteLength;case Nl:return i*e*2/s.components*s.byteLength;case er:return i*e*3/s.components*s.byteLength;case qt:return i*e*4/s.components*s.byteLength;case Ul:return i*e*4/s.components*s.byteLength;case Es:case ts:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case tr:return Math.max(i,16)*Math.max(e,8)/4;case ro:case Cs:return Math.max(i,8)*Math.max(e,8)/2;case oo:case nr:case ao:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ir:case sr:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case is:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ws:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bs:case Zl:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uo:case fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rr:case po:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d0(i){switch(i){case Xe:case uh:return{byteLength:1,components:1};case $i:case fh:case Ct:return{byteLength:2,components:1};case Ll:case Pl:return{byteLength:2,components:4};case Hn:case Dl:case nn:return{byteLength:4,components:1};case io:case so:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function A0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,d)=>p.start-d.start);let f=0;for(let p=1;p<u.length;p++){let d=u[f],g=u[p];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,d=u.length;p<d;p++){let g=u[p];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ng=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,ag=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,dg=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pg=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e1=`float getShadowMask() {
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
}`,t1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m1=`uniform sampler2D t2D;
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`#include <common>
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
}`,S1=`#if DEPTH_PACKING == 3200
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
}`,M1=`#define DISTANCE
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
}`,E1=`#define DISTANCE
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
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`uniform float scale;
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
}`,I1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,B1=`uniform vec3 diffuse;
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
}`,R1=`#define LAMBERT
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
}`,D1=`#define LAMBERT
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
}`,L1=`#define MATCAP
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
}`,P1=`#define MATCAP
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
}`,F1=`#define NORMAL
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
}`,N1=`#define NORMAL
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
}`,U1=`#define PHONG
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
}`,O1=`#define PHONG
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
}`,k1=`#define STANDARD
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
}`,G1=`#define STANDARD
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
}`,Q1=`#define TOON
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
}`,z1=`#define TOON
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
}`,V1=`uniform float size;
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
}`,H1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,K1=`uniform vec3 color;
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
}`,X1=`uniform float rotation;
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
}`,q1=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:v0,alphatest_fragment:_0,alphatest_pars_fragment:y0,aomap_fragment:S0,aomap_pars_fragment:M0,batching_pars_vertex:E0,batching_vertex:C0,begin_vertex:w0,beginnormal_vertex:b0,bsdfs:I0,iridescence_fragment:T0,bumpmap_pars_fragment:B0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:P0,color_fragment:F0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:O0,common:k0,defaultnormal_vertex:G0,displacementmap_pars_vertex:Q0,displacementmap_vertex:z0,emissivemap_fragment:V0,emissivemap_pars_fragment:H0,colorspace_fragment:W0,colorspace_pars_fragment:K0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:ag,envmap_vertex:Z0,fog_vertex:j0,fog_pars_vertex:$0,fog_fragment:eg,fog_pars_fragment:tg,gradientmap_pars_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:og,lights_toon_fragment:lg,lights_toon_pars_fragment:cg,lights_phong_fragment:hg,lights_phong_pars_fragment:ug,lights_physical_fragment:fg,lights_physical_pars_fragment:dg,lights_fragment_begin:pg,lights_fragment_maps:Ag,lights_fragment_end:mg,lightprobes_pars_fragment:gg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:yg,map_fragment:Sg,map_pars_fragment:Mg,map_particle_fragment:Eg,map_particle_pars_fragment:Cg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:bg,morphinstance_vertex:Ig,morphcolor_vertex:Tg,morphnormal_vertex:Bg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Dg,normal_fragment_begin:Lg,normal_fragment_maps:Pg,normal_pars_fragment:Fg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:zg,opaque_fragment:Vg,packing:Hg,premultiplied_alpha_fragment:Wg,project_vertex:Kg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:jg,shadowmap_vertex:$g,shadowmask_pars_fragment:e1,skinbase_vertex:t1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:s1,specularmap_fragment:r1,specularmap_pars_fragment:o1,tonemapping_fragment:a1,tonemapping_pars_fragment:l1,transmission_fragment:c1,transmission_pars_fragment:h1,uv_pars_fragment:u1,uv_pars_vertex:f1,uv_vertex:d1,worldpos_vertex:p1,background_vert:A1,background_frag:m1,backgroundCube_vert:g1,backgroundCube_frag:x1,cube_vert:v1,cube_frag:_1,depth_vert:y1,depth_frag:S1,distance_vert:M1,distance_frag:E1,equirect_vert:C1,equirect_frag:w1,linedashed_vert:b1,linedashed_frag:I1,meshbasic_vert:T1,meshbasic_frag:B1,meshlambert_vert:R1,meshlambert_frag:D1,meshmatcap_vert:L1,meshmatcap_frag:P1,meshnormal_vert:F1,meshnormal_frag:N1,meshphong_vert:U1,meshphong_frag:O1,meshphysical_vert:k1,meshphysical_frag:G1,meshtoon_vert:Q1,meshtoon_frag:z1,points_vert:V1,points_frag:H1,shadow_vert:W1,shadow_frag:K1,sprite_vert:X1,sprite_frag:q1},Ce={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},wi={basic:{uniforms:yn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:yn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:yn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:yn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:yn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new ge(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:yn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:yn([Ce.points,Ce.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:yn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:yn([Ce.common,Ce.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:yn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:yn([Ce.sprite,Ce.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:yn([Ce.common,Ce.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:yn([Ce.lights,Ce.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};wi.physical={uniforms:yn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var tc={r:0,b:0,g:0},Y1=new Te,qd=new Ye;qd.set(-1,0,0,0,1,0,0,0,1);function J1(i,e,t,n,s,r){let o=new ge(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function p(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){let _=v.backgroundBlurriness>0;E=e.get(E,_)}return E}function d(v){let E=!1,_=p(v);_===null?A(o,a):_&&_.isColor&&(A(_,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,E){let _=p(E);_&&_.isCubeTexture?(c===void 0&&(c=new At(new _s(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:or(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qd),c.material.toneMapped=it.getTransfer(_.colorSpace)!==Mt,(h!==_||u!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new At(new Vn(2,2),new mt({name:"BackgroundMaterial",uniforms:or(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=it.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function A(v,E){v.getRGB(tc,Eh(i)),t.buffers.color.setClear(tc.r,tc.g,tc.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,E=1){o.set(v),a=E,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,A(o,a)},render:d,addToRenderList:g,dispose:m}}function Z1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(R,F,O,I,V){let G=!1,U=u(R,I,O,F);r!==U&&(r=U,c(r.object)),G=p(R,I,O,V),G&&d(R,I,O,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(R,F,O,I),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,F,O,I){let V=I.wireframe===!0,G=n[F.id];G===void 0&&(G={},n[F.id]=G);let U=R.isInstancedMesh===!0?R.id:0,J=G[U];J===void 0&&(J={},G[U]=J);let k=J[O.id];k===void 0&&(k={},J[O.id]=k);let Y=k[V];return Y===void 0&&(Y=f(l()),k[V]=Y),Y}function f(R){let F=[],O=[],I=[];for(let V=0;V<t;V++)F[V]=0,O[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:I,object:R,attributes:{},index:null}}function p(R,F,O,I){let V=r.attributes,G=F.attributes,U=0,J=O.getAttributes();for(let k in J)if(J[k].location>=0){let Q=V[k],q=G[k];if(q===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),Q===void 0||Q.attribute!==q||q&&Q.data!==q.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function d(R,F,O,I){let V={},G=F.attributes,U=0,J=O.getAttributes();for(let k in J)if(J[k].location>=0){let Q=G[k];Q===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor));let q={};q.attribute=Q,Q&&Q.data&&(q.data=Q.data),V[k]=q,U++}r.attributes=V,r.attributesNum=U,r.index=I}function g(){let R=r.newAttributes;for(let F=0,O=R.length;F<O;F++)R[F]=0}function A(R){m(R,0)}function m(R,F){let O=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;O[R]=1,I[R]===0&&(i.enableVertexAttribArray(R),I[R]=1),V[R]!==F&&(i.vertexAttribDivisor(R,F),V[R]=F)}function v(){let R=r.newAttributes,F=r.enabledAttributes;for(let O=0,I=F.length;O<I;O++)F[O]!==R[O]&&(i.disableVertexAttribArray(O),F[O]=0)}function E(R,F,O,I,V,G,U){U===!0?i.vertexAttribIPointer(R,F,O,V,G):i.vertexAttribPointer(R,F,O,I,V,G)}function _(R,F,O,I){g();let V=I.attributes,G=O.getAttributes(),U=F.defaultAttributeValues;for(let J in G){let k=G[J];if(k.location>=0){let Y=V[J];if(Y===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){let Q=Y.normalized,q=Y.itemSize,oe=e.get(Y);if(oe===void 0)continue;let W=oe.buffer,ne=oe.type,le=oe.bytesPerElement,Se=ne===i.INT||ne===i.UNSIGNED_INT||Y.gpuType===Dl;if(Y.isInterleavedBufferAttribute){let ie=Y.data,we=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,de=Y.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let be=0;be<k.locationSize;be++)m(k.location+be,ie.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let be=0;be<k.locationSize;be++)A(k.location+be);i.bindBuffer(i.ARRAY_BUFFER,W);for(let be=0;be<k.locationSize;be++)E(k.location+be,q/k.locationSize,ne,Q,we*le,(de+q/k.locationSize*be)*le,Se)}else{if(Y.isInstancedBufferAttribute){for(let ie=0;ie<k.locationSize;ie++)m(k.location+ie,Y.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ie=0;ie<k.locationSize;ie++)A(k.location+ie);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ie=0;ie<k.locationSize;ie++)E(k.location+ie,q/k.locationSize,ne,Q,q*le,q/k.locationSize*ie*le,Se)}}else if(U!==void 0){let Q=U[J];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(k.location,Q);break;case 3:i.vertexAttrib3fv(k.location,Q);break;case 4:i.vertexAttrib4fv(k.location,Q);break;default:i.vertexAttrib1fv(k.location,Q)}}}}v()}function M(){B();for(let R in n){let F=n[R];for(let O in F){let I=F[O];for(let V in I){let G=I[V];for(let U in G)h(G[U].object),delete G[U];delete I[V]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let F=n[R.id];for(let O in F){let I=F[O];for(let V in I){let G=I[V];for(let U in G)h(G[U].object),delete G[U];delete I[V]}}delete n[R.id]}function x(R){for(let F in n){let O=n[F];for(let I in O){let V=O[I];if(V[R.id]===void 0)continue;let G=V[R.id];for(let U in G)h(G[U].object),delete G[U];delete V[R.id]}}}function y(R){for(let F in n){let O=n[F],I=R.isInstancedMesh===!0?R.id:0,V=O[I];if(V!==void 0){for(let G in V){let U=V[G];for(let J in U)h(U[J].object),delete U[J];delete V[G]}delete O[I],Object.keys(O).length===0&&delete n[F]}}}function B(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:A,disableUnusedAttributes:v}}function j1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==qt&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===Ct&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Xe&&x!==nn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:A,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:_,maxSamples:M,samples:S}}function ex(i){let e=this,t=null,n=0,s=!1,r=!1,o=new oi,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,g=u.clipIntersection,A=u.clipShadows,m=i.get(u);if(!s||d===null||d.length===0||r&&!A)r?h(null):c();else{let v=r?0:n,E=v*4,_=m.clippingState||null;l.value=_,_=h(d,f,E,p);for(let M=0;M!==E;++M)_[M]=t[M];m.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,d){let g=u!==null?u.length:0,A=null;if(g!==0){if(A=l.value,d!==!0||A===null){let m=p+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(A===null||A.length<m)&&(A=new Float32Array(m));for(let E=0,_=p;E!==g;++E,_+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(A,_),A[_+3]=o.constant}l.value=A,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,A}}var pa=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new mt({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ji});r.uniforms.tEquirect.value=t;let o=new At(s,r),a=t.minFilter;return t.minFilter===un&&(t.minFilter=yt),new Zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wd=256,tx=3,nx=20,Yd=256,Jd=16,ix=3,sx=new D,rx=new ge,go=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new At(new _s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=sx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(rx));let A=new Zr(n,s,h);return A.position.copy(a),A.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wd,yh(e))}_fromTexture(e,t){e.mapping===Ms||e.mapping===eo?this._setSize(e.image.length===0?wd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bd(e,!1,!1),n=Math.log2(e)-tx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ms||e.mapping===eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Id()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ox(),this._integrationMaterial=ax());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ix)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Yd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function bd(i,e,t){return new pa(i,{minFilter:un,generateMipmaps:e,type:Ct,colorSpace:dn,depthBuffer:t})}function Aa(i,e,t){return new mt({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:mn,blending:ji,depthTest:!1,depthWrite:!1})}function ox(){return Aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yd}u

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
	`)}function ax(){return Aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jd}},`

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
	`)}function lx(){return Aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nx}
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
	`)}function Id(){return Aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Td(){return Aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Bl||p===Rl)if(e.has(f)){let d=e.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let g=new pa(d.height);return g.fromEquirectangularTexture(i,f),e.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Bl||p===Rl,g=p===Ms||p===eo;if(d||g){let A=t.get(f),m=A!==void 0?A.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new go(i)),A=d?n.fromEquirectangular(f,A):n.fromCubemap(f,A),A.texture.pmremVersion=f.pmremVersion,t.set(f,A),A.texture;if(A!==void 0)return A.texture;{let v=f.image;return d&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new go(i)),A=d?n.fromEquirectangular(f):n.fromCubemap(f),A.texture.pmremVersion=f.pmremVersion,t.set(f,A),f.addEventListener("dispose",h),A.texture):null}}}return f}function a(f,p){return p===Bl?f.mapping=Ms:p===Rl&&(f.mapping=eo),f}function l(f){let p=0,d=6;for(let g=0;g<d;g++)f[g]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function hx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Us("WebGLRenderer: "+n+" extension not supported."),s}}}function ux(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let A in d.attributes)e.remove(d.attributes[A]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let g=r.get(d);g&&(e.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function h(d){let g=d.attributes;for(let A in g)e.update(g[A],i.ARRAY_BUFFER)}function u(d){let g=d.index,A=d.attributes.position,m=0;if(A===void 0)return;let v=g!==null?g.array.length:A.array.length/3-1,E=A.count>=65535?Ho:Vo,_=new E(Math.ceil(v/3)*6,1),M=_.array;if(g!==null){let x=g.array;m=g.version;for(let y=0,B=0;y<v;y+=3){let b=x[y+0],R=x[y+1],F=x[y+2];M[B++]=b,M[B++]=R,M[B++]=R,M[B++]=F,M[B++]=F,M[B++]=b}}else{m=A.version;for(let x=0,y=0;x<v;x+=3){let B=x+0,b=x+1,R=x+2;M[y++]=B,M[y++]=b,M[y++]=b,M[y++]=R,M[y++]=R,M[y++]=B}}_.version=m;let S=r.get(d);S&&e.remove(S),r.set(d,_)}function f(d){let g=r.get(d);if(g){let A=d.index;A!==null&&g.version<A.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let g=s[d].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function fx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),t.update(f,n,p))}function h(u,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let g=0;for(let A=0;A<p;A++)g+=f[A];t.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function px(i,e,t){let n=new WeakMap,s=new at;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let B=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;p===!0&&(E=1),d===!0&&(E=2),g===!0&&(E=3);let _=a.attributes.position.count*E,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*M*4*u),x=new ms(S,_,M,u);x.type=nn,x.needsUpdate=!0;let y=E*4;for(let b=0;b<u;b++){let R=A[b],F=m[b],O=v[b],I=_*M*4*b;for(let V=0;V<R.count;V++){let G=V*y;p===!0&&(s.fromBufferAttribute(R,V),S[I+G+0]=s.x,S[I+G+1]=s.y,S[I+G+2]=s.z,S[I+G+3]=0),d===!0&&(s.fromBufferAttribute(F,V),S[I+G+4]=s.x,S[I+G+5]=s.y,S[I+G+6]=s.z,S[I+G+7]=0),g===!0&&(s.fromBufferAttribute(O,V),S[I+G+8]=s.x,S[I+G+9]=s.y,S[I+G+10]=s.z,S[I+G+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ye(_,M)},n.set(a,f),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ax(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var mx={[sa]:"LINEAR_TONE_MAPPING",[ra]:"REINHARD_TONE_MAPPING",[oa]:"CINEON_TONE_MAPPING",[Zs]:"ACES_FILMIC_TONE_MAPPING",[la]:"AGX_TONE_MAPPING",[ca]:"NEUTRAL_TONE_MAPPING",[aa]:"CUSTOM_TONE_MAPPING"};function gx(i,e,t,n,s,r){let o=new Lt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new st;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));let u=new Yr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new At(h,u),p=new Ji(-1,1,1,-1,0,1),d=null,g=null,A=!1,m,v=null,E=[],_=!1;this.setSize=function(M,S){o.setSize(M,S),a!==null&&a.setSize(M,S),l!==null&&l.setSize(M,S);for(let x=0;x<E.length;x++){let y=E[x];y.setSize&&y.setSize(M,S)}},this.setEffects=function(M){E=M,_=E.length>0&&E[0].isRenderPass===!0;let S=o.width,x=o.height;E.length>0&&a===null&&(a=new Lt(S,x,{type:Ct,depthBuffer:!1,stencilBuffer:!1}),l=new Lt(S,x,{type:Ct,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&E.some(B=>B.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new li(S,x),r===!0&&(c.format=es,c.type=$s)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let B=0;B<E.length;B++){let b=E[B];b.setSize&&b.setSize(S,x),y&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(M,S){if(A||M.toneMapping===Si&&E.length===0)return!1;if(v=S,S!==null){let x=S.width,y=S.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return _===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Si,!0},this.hasRenderPass=function(){return _},this.end=function(M,S){M.toneMapping=m,A=!0;let x=o,y=a;for(let B=0;B<E.length;B++){let b=E[B];b.enabled!==!1&&(b.render(M,y,x,S),b.needsSwap!==!1&&(x=y,y=y===a?l:a))}if(d!==M.outputColorSpace||g!==M.toneMapping){d=M.outputColorSpace,g=M.toneMapping,u.defines={},it.getTransfer(d)===Mt&&(u.defines.SRGB_TRANSFER="");let B=mx[g];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(v),M.render(f,p),v=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Zd=new Ht,jd=new li(1,1),$d=new Yo(1),ep=new ms,tp=new zr,np=new qo,Bd=[],Rd=[],Dd=new Float32Array(16),Ld=new Float32Array(9),Pd=new Float32Array(4);function xo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bd[s];if(r===void 0&&(r=new Float32Array(s),Bd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sc(i,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function Sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),rn(t,n)}}function Mx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Ld.set(n),i.uniformMatrix3fv(this.addr,!1,Ld),rn(t,n)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Dd.set(n),i.uniformMatrix4fv(this.addr,!1,Dd),rn(t,n)}}function Cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function Tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function rc(i){return i.version===0&&(i.compareFunction=gh,i.needsUpdate=!0),i}function Lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rc(jd):r=Zd,t.setTexture2D(e||r,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||tp,s)}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rc($d):r=np,t.setTextureCube(e||r,s)}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ep,s)}function Ux(i){switch(i){case 5126:return xx;case 35664:return vx;case 35665:return _x;case 35666:return yx;case 35674:return Sx;case 35675:return Mx;case 35676:return Ex;case 5124:case 35670:return Cx;case 35667:case 35671:return wx;case 35668:case 35672:return bx;case 35669:case 35673:return Ix;case 5125:return Tx;case 36294:return Bx;case 36295:return Rx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Nx}}function Ox(i,e){i.uniform1fv(this.addr,e)}function kx(i,e){let t=xo(e,this.size,2);i.uniform2fv(this.addr,t)}function Gx(i,e){let t=xo(e,this.size,3);i.uniform3fv(this.addr,t)}function Qx(i,e){let t=xo(e,this.size,4);i.uniform4fv(this.addr,t)}function zx(i,e){let t=xo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vx(i,e){let t=xo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hx(i,e){let t=xo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wx(i,e){i.uniform1iv(this.addr,e)}function Kx(i,e){i.uniform2iv(this.addr,e)}function Xx(i,e){i.uniform3iv(this.addr,e)}function qx(i,e){i.uniform4iv(this.addr,e)}function Yx(i,e){i.uniform1uiv(this.addr,e)}function Jx(i,e){i.uniform2uiv(this.addr,e)}function Zx(i,e){i.uniform3uiv(this.addr,e)}function jx(i,e){i.uniform4uiv(this.addr,e)}function $x(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=rc(jd):o=Zd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ev(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||tp,r[o])}function tv(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=rc($d):o=np;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function nv(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ep,r[o])}function iv(i){switch(i){case 5126:return Ox;case 35664:return kx;case 35665:return Gx;case 35666:return Qx;case 35674:return zx;case 35675:return Vx;case 35676:return Hx;case 5124:case 35670:return Wx;case 35667:case 35671:return Kx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Jx;case 36295:return Zx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}var Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ux(t.type)}},Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iv(t.type)}},Uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Fd(i,e){i.seq.push(e),i.map[e.id]=e}function sv(i,e,t){let n=i.name,s=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),o=Lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fd(t,c===void 0?new Fh(a,i,e):new Nh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Uh(a),Fd(t,u)),t=u}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);sv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Nd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rv=37297,ov=0;function av(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ud=new Ye;function lv(i){it._getMatrix(Ud,it.workingColorSpace,i);let e=`mat3( ${Ud.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Ur:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Od(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+av(i.getShaderSource(e),a)}else return r}function cv(i,e){let t=lv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[sa]:"Linear",[ra]:"Reinhard",[oa]:"Cineon",[Zs]:"ACESFilmic",[la]:"AgX",[ca]:"Neutral",[aa]:"Custom"};function uv(i,e){let t=hv[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nc=new D;function fv(){it.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),e=nc.y.toFixed(4),t=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Av(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function da(i){return i!==""}function kd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(mv,gv)}function gv(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oh(t)}var xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(i){return i.replace(xv,vv)}function vv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var _v={[Ys]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function yv(i){return _v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[eo]:"ENVMAP_MODE_REFRACTION"};function Mv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ev={[ch]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function Cv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ev[i.combine]||"ENVMAP_BLENDING_NONE"}function wv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=yv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Mv(t),u=Cv(t),f=dv(t),p=pv(r),d=s.createProgram(),g,A,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(da).join(`
`),g.length>0&&(g+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(da).join(`
`),A.length>0&&(A+=`
`)):(g=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),A=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?ct.tonemapping_pars_fragment:"",t.toneMapping!==Si?uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,cv("linearToOutputTexel",t.outputColorSpace),fv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),o=Oh(o),o=kd(o,t),o=Gd(o,t),a=Oh(a),a=kd(a,t),a=Gd(a,t),o=Qd(o),a=Qd(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,A=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let v=m+g+o,E=m+A+a,_=Nd(s,s.VERTEX_SHADER,v),M=Nd(s,s.FRAGMENT_SHADER,E);s.attachShader(d,_),s.attachShader(d,M),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function S(b){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(d)||"",F=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(M)||"",I=R.trim(),V=F.trim(),G=O.trim(),U=!0,J=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,_,M);else{let k=Od(s,_,"vertex"),Y=Od(s,M,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+k+`
`+Y)}else I!==""?Ue("WebGLProgram: Program Info Log:",I):(V===""||G==="")&&(J=!1);J&&(b.diagnostics={runnable:U,programLog:I,vertexShader:{log:V,prefix:g},fragmentShader:{log:G,prefix:A}})}s.deleteShader(_),s.deleteShader(M),x=new mo(s,d),y=Av(s,d)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(d,rv)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ov++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=M,this}var bv=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gh(e),t.set(e,n)),n}},Gh=class{constructor(e){this.id=bv++,this.code=e,this.usedTimes=0}};function Iv(i){return i===Pn||i===sr||i===rr}function Tv(i,e,t,n,s,r){let o=new Qo,a=new kh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,y,B,b,R,F){let O=b.fog,I=R.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||V,G),J=f[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&Ue("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=Y!==void 0?Y.length:0,q=0;I.morphAttributes.position!==void 0&&(q=1),I.morphAttributes.normal!==void 0&&(q=2),I.morphAttributes.color!==void 0&&(q=3);let oe,W,ne,le;if(J){let me=wi[J];oe=me.vertexShader,W=me.fragmentShader}else{oe=x.vertexShader,W=x.fragmentShader;let me=a.getVertexShaderStage(x),ft=a.getFragmentShaderStage(x);a.update(x,me,ft),ne=me.id,le=ft.id}let Se=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),we=R.isInstancedMesh===!0,de=R.isBatchedMesh===!0,be=!!x.map,Je=!!x.matcap,Qe=!!U,Ve=Qe&&U.isPMREMTexture===!0,kt=!!x.aoMap,Qt=!!x.lightMap,Be=!!x.bumpMap&&x.wireframe===!1,qe=!!x.normalMap,gt=!!x.displacementMap,rt=!!x.emissiveMap,Yt=!!x.metalnessMap,zt=!!x.roughnessMap,jt=x.anisotropy>0,N=x.clearcoat>0,on=x.diffuseRoughness>0,He=x.dispersion>0,ze=x.retroreflectivity>0,xe=x.iridescence>0,lt=x.sheen>0,Ie=x.transmission>0,Oe=jt&&!!x.anisotropyMap,T=N&&!!x.clearcoatMap,w=N&&!!x.clearcoatNormalMap,H=N&&!!x.clearcoatRoughnessMap,ae=on&&!!x.diffuseRoughnessMap,Z=xe&&!!x.iridescenceMap,fe=xe&&!!x.iridescenceThicknessMap,ve=lt&&!!x.sheenColorMap,ee=lt&&!!x.sheenRoughnessMap,j=!!x.specularMap,Ae=!!x.specularColorMap,L=!!x.specularIntensityMap,te=Ie&&!!x.transmissionMap,$=Ie&&!!x.thicknessMap,ce=!!x.gradientMap,ue=!!x.alphaMap,pe=x.alphaTest>0,Fe=!!x.alphaHash,Ze=!!x.extensions,se=Si;x.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(se=i.toneMapping);let De=Ve?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ke={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:oe,fragmentShader:W,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:de,batchingColor:de&&R._colorsTexture!==null,instancing:we,instancingColor:we&&R.instanceColor!==null,instancingMorph:we&&R.morphTexture!==null,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:be,matcap:Je,envMap:Qe,envMapMode:Qe&&U.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?De.length-1:null,envMapSize:Ve?De[0].width:null,aoMap:kt,lightMap:Qt,bumpMap:Be,normalMap:qe,displacementMap:gt,emissiveMap:rt,normalMapObjectSpace:qe&&x.normalMapType===ud,normalMapTangentSpace:qe&&x.normalMapType===jl,packedNormalMap:qe&&x.normalMapType===jl&&Iv(x.normalMap.format),metalnessMap:Yt,roughnessMap:zt,anisotropy:jt,anisotropyMap:Oe,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:on,diffuseRoughnessMap:ae,dispersion:He,retroreflection:ze,iridescence:xe,iridescenceMap:Z,iridescenceThicknessMap:fe,sheen:lt,sheenColorMap:ve,sheenRoughnessMap:ee,specularMap:j,specularColorMap:Ae,specularIntensityMap:L,transmission:Ie,transmissionMap:te,thicknessMap:$,gradientMap:ce,opaque:x.transparent===!1&&x.blending===$r&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:pe,alphaHash:Fe,combine:x.combine,mapUv:be&&p(x.map.channel),aoMapUv:kt&&p(x.aoMap.channel),lightMapUv:Qt&&p(x.lightMap.channel),bumpMapUv:Be&&p(x.bumpMap.channel),normalMapUv:qe&&p(x.normalMap.channel),displacementMapUv:gt&&p(x.displacementMap.channel),emissiveMapUv:rt&&p(x.emissiveMap.channel),metalnessMapUv:Yt&&p(x.metalnessMap.channel),roughnessMapUv:zt&&p(x.roughnessMap.channel),anisotropyMapUv:Oe&&p(x.anisotropyMap.channel),clearcoatMapUv:T&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(x.sheenRoughnessMap.channel),specularMapUv:j&&p(x.specularMap.channel),specularColorMapUv:Ae&&p(x.specularColorMap.channel),specularIntensityMapUv:L&&p(x.specularIntensityMap.channel),transmissionMapUv:te&&p(x.transmissionMap.channel),thicknessMapUv:$&&p(x.thicknessMap.channel),alphaMapUv:ue&&p(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(qe||jt),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(be||ue),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&qe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:q,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:F.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:be&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:rt&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wt,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function g(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)y.push(B),y.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(A(y,x),m(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function A(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let y=f[x.type],B;if(y){let b=wi[y];B=Wn.clone(b.uniforms)}else B=x.uniforms;return B}function E(x,y){let B=h.get(y);return B!==void 0?++B.usedTimes:(B=new wv(i,y,x,s),c.push(B),h.set(y,B)),B}function _(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:v,acquireProgram:E,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:S}}function Bv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Rv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Vd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,d,g,A,m){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:A,group:m},i[e]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=d,v.materialVariant=o(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=A,v.group=m),e++,v}function l(f,p,d,g,A,m,v){v.reversedDepth===!0&&(A=-A);let E=a(f,p,d,g,A,m);d.transmission>0?n.push(E):d.transparent===!0?s.push(E):t.push(E)}function c(f,p,d,g,A,m){let v=a(f,p,d,g,A,m);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,p){t.length>1&&t.sort(f||Rv),n.length>1&&n.sort(p||Vd),s.length>1&&s.sort(p||Vd)}function u(){for(let f=e,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Dv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Hd,i.set(n,[o])):s>=r.length?(o=new Hd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new ge};break;case"SpotLight":t={position:new D,direction:new D,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Pv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fv=0;function Nv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Uv(i){let e=new Lv,t=Pv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Te,o=new Te;function a(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,d=0,g=0,A=0,m=0,v=0,E=0,_=0,M=0,S=0,x=0,y=0,B=0,b=0;c.sort(Nv);for(let F=0,O=c.length;F<O;F++){let I=c[F],V=I.color,G=I.intensity,U=I.distance,J=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Pn?J=I.shadow.map.texture:J=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*G,u+=V.g*G,f+=V.b*G;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],G);b++}else if(I.isSunLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,Q=t.get(I);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[d]=Q,n.sunShadowMap[d]=J;let q=Y.getViewportCount();for(let oe=0;oe<q;oe++)n.sunShadowMatrix[g+oe]=Y.getMatrix(oe),n.sunShadowCascade[g+oe]=Y._cascadeData[oe];g+=q,d++}n.sun[p]=k,p++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,Q=t.get(I);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[A]=Q,n.directionalShadowMap[A]=J,n.directionalShadowMatrix[A]=I.shadow.matrix,M++}n.directional[A]=k,A++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(V).multiplyScalar(G),k.distance=U,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[v]=k;let Y=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,Y.updateMatrices(I),I.castShadow&&B++),n.spotLightMatrix[v]=Y.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=J,x++}v++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(V).multiplyScalar(G),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=k,E++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let Y=I.shadow,Q=t.get(I);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=I.shadow.matrix,S++}n.point[m]=k,m++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(G),k.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[_]=k,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==p||R.directionalLength!==A||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==E||R.hemiLength!==_||R.numSunShadows!==d||R.numDirectionalShadows!==M||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==y||R.numLightProbes!==b)&&(n.sun.length=p,n.directional.length=A,n.spot.length=v,n.rectArea.length=E,n.point.length=m,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-B,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=b,R.sunLength=p,R.directionalLength=A,R.pointLength=m,R.spotLength=v,R.rectAreaLength=E,R.hemiLength=_,R.numSunShadows=d,R.numDirectionalShadows=M,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=y,R.numLightProbes=b,n.version=Fv++)}function l(c,h){let u=0,f=0,p=0,d=0,g=0,A=0,m=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let _=c[v];if(_.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(_.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let M=n.hemi[A];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),A++}}}return{setup:a,setupView:l,state:n}}function Wd(i){let e=new Uv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ov(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wd(i),e.set(s,[a])):r>=o.length?(a=new Wd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],zv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Kd=new Te,fa=new D,Ph=new D;function Vv(i,e,t){let n=new Zn,s=new ye,r=new ye,o=new at,a=new vl,l=new _l,c={},h=t.maxTextureSize,u={[yi]:mn,[mn]:yi,[wt]:wt},f=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:kv,fragmentShader:Gv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new st;d.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new At(d,f),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let m=this.type;this.render=function(S,x,y){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||S.length===0)return;this.type===Qf&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let B=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ji),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=m!==this.type;O&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=S.length;I<V;I++){let G=S[I],U=G.shadow;if(U===void 0){Ue("WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let J=U.getFrameExtents();s.multiply(J),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,U.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=k,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===jr){if(G.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Lt(s.x,s.y,{format:Pn,type:Ct,minFilter:yt,magFilter:yt,generateMipmaps:!1}),U.map.texture.name=G.name+".shadowMap",U.map.depthTexture=new li(s.x,s.y,nn),U.map.depthTexture.name=G.name+".shadowMapDepth",U.map.depthTexture.format=zi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Nt,U.map.depthTexture.magFilter=Nt}else G.isPointLight?(U.map=new pa(s.x),U.map.depthTexture=new Yo(s.x,Hn)):(U.map=new Lt(s.x,s.y),U.map.depthTexture=new li(s.x,s.y,Hn)),U.map.depthTexture.name=G.name+".shadowMap",U.map.depthTexture.format=zi,this.type===Ys?(U.map.depthTexture.compareFunction=k?mh:Ah,U.map.depthTexture.minFilter=yt,U.map.depthTexture.magFilter=yt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Nt,U.map.depthTexture.magFilter=Nt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Y=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();G.isPointLight!==!0&&U.updateMatrices(G,y);let Q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let q=0;q<Y;q++){let oe=U.getCamera(q);if(G.isPointLight){let W=U.camera,ne=U.matrix,le=G.distance||W.far;le!==W.far&&(W.far=le,W.updateProjectionMatrix()),fa.setFromMatrixPosition(G.matrixWorld),W.position.copy(fa),Ph.copy(W.position),Ph.add(Qv[q]),W.up.copy(zv[q]),W.lookAt(Ph),W.updateMatrixWorld(),ne.makeTranslation(-fa.x,-fa.y,-fa.z),Kd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Kd,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,q),i.clear();else{q===0&&(i.setRenderTarget(U.map),i.clear());let W=U.getViewport(q);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(o)}n=U.getFrustum(q),_(x,y,oe,G,Q,this.type)}U.isPointLightShadow!==!0&&this.type===jr&&v(U,y),U.needsUpdate=!1}m=this.type,A.needsUpdate=!1,i.setRenderTarget(B,b,R)};function v(S,x){let y=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Lt(s.x,s.y,{format:Pn,type:Ct}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,y,f,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,y,p,g,null)}function E(S,x,y,B){let b=null,R=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)b=R;else if(b=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=b.uuid,O=x.uuid,I=c[F];I===void 0&&(I={},c[F]=I);let V=I[O];V===void 0&&(V=b.clone(),I[O]=V,x.addEventListener("dispose",M)),b=V}if(b.visible=x.visible,b.wireframe=x.wireframe,B===jr?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=i.properties.get(b);F.light=y}return b}function _(S,x,y,B,b,R){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===jr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let I=e.update(S),V=S.material;if(Array.isArray(V)){let G=I.groups;for(let U=0,J=G.length;U<J;U++){let k=G[U],Y=V[k.materialIndex];if(Y&&Y.visible){let Q=E(S,Y,B,R);S.onBeforeShadow(i,S,x,y,I,Q,k),i.renderBufferDirect(y,null,I,Q,S,k),S.onAfterShadow(i,S,x,y,I,Q,k)}}}else if(V.visible){let G=E(S,V,B,R);S.onBeforeShadow(i,S,x,y,I,G,null),i.renderBufferDirect(y,null,I,G,S,null),S.onAfterShadow(i,S,x,y,I,G,null)}}let O=S.children;for(let I=0,V=O.length;I<V;I++)_(O[I],x,y,B,b,R)}function M(S){S.target.removeEventListener("dispose",M);for(let y in c){let B=c[y],b=S.target.uuid;b in B&&(B[b].dispose(),delete B[b])}}}function Hv(i,e){function t(){let L=!1,te=new at,$=null,ce=new at(0,0,0,0);return{setMask:function(ue){$!==ue&&!L&&(i.colorMask(ue,ue,ue,ue),$=ue)},setLocked:function(ue){L=ue},setClear:function(ue,pe,Fe,Ze,se){se===!0&&(ue*=Ze,pe*=Ze,Fe*=Ze),te.set(ue,pe,Fe,Ze),ce.equals(te)===!1&&(i.clearColor(ue,pe,Fe,Ze),ce.copy(te))},reset:function(){L=!1,$=null,ce.set(-1,0,0,0)}}}function n(){let L=!1,te=!1,$=null,ce=null,ue=null;return{setReversed:function(pe){if(te!==pe){let Fe=e.get("EXT_clip_control");pe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),te=pe;let Ze=ue;ue=null,this.setClear(Ze)}},getReversed:function(){return te},setTest:function(pe){pe?ie(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(pe){$!==pe&&!L&&(i.depthMask(pe),$=pe)},setFunc:function(pe){if(te&&(pe=yd[pe]),ce!==pe){switch(pe){case al:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=pe}},setLocked:function(pe){L=pe},setClear:function(pe){ue!==pe&&(ue=pe,te&&(pe=1-pe),i.clearDepth(pe))},reset:function(){L=!1,$=null,ce=null,ue=null,te=!1}}}function s(){let L=!1,te=null,$=null,ce=null,ue=null,pe=null,Fe=null,Ze=null,se=null;return{setTest:function(De){L||(De?ie(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(De){te!==De&&!L&&(i.stencilMask(De),te=De)},setFunc:function(De,ke,me){($!==De||ce!==ke||ue!==me)&&(i.stencilFunc(De,ke,me),$=De,ce=ke,ue=me)},setOp:function(De,ke,me){(pe!==De||Fe!==ke||Ze!==me)&&(i.stencilOp(De,ke,me),pe=De,Fe=ke,Ze=me)},setLocked:function(De){L=De},setClear:function(De){se!==De&&(i.clearStencil(De),se=De)},reset:function(){L=!1,te=null,$=null,ce=null,ue=null,pe=null,Fe=null,Ze=null,se=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],g=null,A=!1,m=null,v=null,E=null,_=null,M=null,S=null,x=null,y=new ge(0,0,0),B=0,b=!1,R=null,F=null,O=null,I=null,V=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,J=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=J>=2);let Y=null,Q={},q=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),W=new at().fromArray(q),ne=new at().fromArray(oe);function le(L,te,$,ce){let ue=new Uint8Array(4),pe=i.createTexture();i.bindTexture(L,pe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<$;Fe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(te+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return pe}let Se={};Se[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(Fr),Be(!1),qe(sh),ie(i.CULL_FACE),kt(ji);function ie(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function we(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function de(L,te){return f[L]!==te?(i.bindFramebuffer(L,te),f[L]=te,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=te),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=te),!0):!1}function be(L,te){let $=d,ce=!1;if(L){$=p.get(te),$===void 0&&($=[],p.set(te,$));let ue=L.textures;if($.length!==ue.length||$[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Fe=ue.length;pe<Fe;pe++)$[pe]=i.COLOR_ATTACHMENT0+pe;$.length=ue.length,ce=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ce=!0);ce&&i.drawBuffers($)}function Je(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Qe={[Js]:i.FUNC_ADD,[Vf]:i.FUNC_SUBTRACT,[Hf]:i.FUNC_REVERSE_SUBTRACT};Qe[Wf]=i.MIN,Qe[Kf]=i.MAX;let Ve={[Xf]:i.ZERO,[qf]:i.ONE,[Yf]:i.SRC_COLOR,[ah]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[$f]:i.DST_COLOR,[Zf]:i.DST_ALPHA,[Jf]:i.ONE_MINUS_SRC_COLOR,[lh]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[jf]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(L,te,$,ce,ue,pe,Fe,Ze,se,De){if(L===ji){A===!0&&(we(i.BLEND),A=!1);return}if(A===!1&&(ie(i.BLEND),A=!0),L!==zf){if(L!==m||De!==b){if((v!==Js||M!==Js)&&(i.blendEquation(i.FUNC_ADD),v=Js,M=Js),De)switch(L){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",L);break}else switch(L){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",L);break}E=null,_=null,S=null,x=null,y.set(0,0,0),B=0,m=L,b=De}return}ue=ue||te,pe=pe||$,Fe=Fe||ce,(te!==v||ue!==M)&&(i.blendEquationSeparate(Qe[te],Qe[ue]),v=te,M=ue),($!==E||ce!==_||pe!==S||Fe!==x)&&(i.blendFuncSeparate(Ve[$],Ve[ce],Ve[pe],Ve[Fe]),E=$,_=ce,S=pe,x=Fe),(Ze.equals(y)===!1||se!==B)&&(i.blendColor(Ze.r,Ze.g,Ze.b,se),y.copy(Ze),B=se),m=L,b=!1}function Qt(L,te){L.side===wt?we(i.CULL_FACE):ie(i.CULL_FACE);let $=L.side===mn;te&&($=!$),Be($),L.blending===$r&&L.transparent===!1?kt(ji):kt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ce=L.stencilWrite;a.setTest(ce),ce&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),rt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(L){R!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),R=L)}function qe(L){L!==kf?(ie(i.CULL_FACE),L!==F&&(L===sh?i.cullFace(i.BACK):L===Gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),F=L}function gt(L){L!==O&&(U&&i.lineWidth(L),O=L)}function rt(L,te,$){L?(ie(i.POLYGON_OFFSET_FILL),(I!==te||V!==$)&&(I=te,V=$,o.getReversed()&&(te=-te,$=-$),i.polygonOffset(te,$))):we(i.POLYGON_OFFSET_FILL)}function Yt(L){L?ie(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function zt(L){L===void 0&&(L=i.TEXTURE0+G-1),Y!==L&&(i.activeTexture(L),Y=L)}function jt(L,te,$){$===void 0&&(Y===null?$=i.TEXTURE0+G-1:$=Y);let ce=Q[$];ce===void 0&&(ce={type:void 0,texture:void 0},Q[$]=ce),(ce.type!==L||ce.texture!==te)&&(Y!==$&&(i.activeTexture($),Y=$),i.bindTexture(L,te||Se[L]),ce.type=L,ce.texture=te)}function N(){let L=Q[Y];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function on(){try{i.compressedTexImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function He(){try{i.compressedTexImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function ze(){try{i.texSubImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function xe(){try{i.texSubImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function Oe(){try{i.texStorage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function T(){try{i.texStorage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function w(){try{i.texImage2D(...arguments)}catch(L){Ke("WebGLState:",L)}}function H(){try{i.texImage3D(...arguments)}catch(L){Ke("WebGLState:",L)}}function ae(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function Z(L,te){u[L]!==te&&(i.pixelStorei(L,te),u[L]=te)}function fe(L){W.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),W.copy(L))}function ve(L){ne.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ne.copy(L))}function ee(L,te){let $=c.get(te);$===void 0&&($=new WeakMap,c.set(te,$));let ce=$.get(L);ce===void 0&&(ce=i.getUniformBlockIndex(te,L.name),i.uniformBlockBinding(te,ce,ce),$.set(L,ce))}function j(L,te,$){let ue=c.get(te).get(L);l[ue]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,$),l[ue]=$)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Q={},f={},l={},p=new WeakMap,d=[],g=null,A=!1,m=null,v=null,E=null,_=null,M=null,S=null,x=null,y=new ge(0,0,0),B=0,b=!1,R=null,F=null,O=null,I=null,V=null,W.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:we,bindFramebuffer:de,drawBuffers:be,useProgram:Je,setBlending:kt,setMaterial:Qt,setFlipSided:Be,setCullFace:qe,setLineWidth:gt,setPolygonOffset:rt,setScissorTest:Yt,activeTexture:zt,bindTexture:jt,unbindTexture:N,compressedTexImage2D:on,compressedTexImage3D:He,texImage2D:w,texImage3D:H,pixelStorei:Z,getParameter:ae,updateUBOMapping:ee,uniformBlockBinding:j,texStorage2D:Oe,texStorage3D:T,texSubImage2D:ze,texSubImage3D:xe,compressedTexSubImage2D:lt,compressedTexSubImage3D:Ie,scissor:fe,viewport:ve,reset:Ae}}function Wv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,g=new FinalizationRegistry(T=>d.delete(T)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,w){return A?new OffscreenCanvas(T,w):kr("canvas")}function v(T,w,H){let ae=1,Z=Oe(T);if((Z.width>H||Z.height>H)&&(ae=H/Math.max(Z.width,Z.height)),ae<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let fe=Math.floor(ae*Z.width),ve=Math.floor(ae*Z.height);f===void 0&&(f=m(fe,ve));let ee=w?m(fe,ve):f;return ee.width=fe,ee.height=ve,ee.getContext("2d").drawImage(T,0,0,fe,ve),Ue("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+fe+"x"+ve+")."),ee}else return"data"in T&&Ue("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function E(T){return T.generateMipmaps}function _(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,w,H,ae,Z,fe=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ve;ae&&(ve=e.get("EXT_texture_norm16"),ve||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===i.RED&&(H===i.FLOAT&&(ee=i.R32F),H===i.HALF_FLOAT&&(ee=i.R16F),H===i.UNSIGNED_BYTE&&(ee=i.R8),H===i.UNSIGNED_SHORT&&ve&&(ee=ve.R16_EXT),H===i.SHORT&&ve&&(ee=ve.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.R8UI),H===i.UNSIGNED_SHORT&&(ee=i.R16UI),H===i.UNSIGNED_INT&&(ee=i.R32UI),H===i.BYTE&&(ee=i.R8I),H===i.SHORT&&(ee=i.R16I),H===i.INT&&(ee=i.R32I)),w===i.RG&&(H===i.FLOAT&&(ee=i.RG32F),H===i.HALF_FLOAT&&(ee=i.RG16F),H===i.UNSIGNED_BYTE&&(ee=i.RG8),H===i.UNSIGNED_SHORT&&ve&&(ee=ve.RG16_EXT),H===i.SHORT&&ve&&(ee=ve.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RG8UI),H===i.UNSIGNED_SHORT&&(ee=i.RG16UI),H===i.UNSIGNED_INT&&(ee=i.RG32UI),H===i.BYTE&&(ee=i.RG8I),H===i.SHORT&&(ee=i.RG16I),H===i.INT&&(ee=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),H===i.UNSIGNED_INT&&(ee=i.RGB32UI),H===i.BYTE&&(ee=i.RGB8I),H===i.SHORT&&(ee=i.RGB16I),H===i.INT&&(ee=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),H===i.UNSIGNED_INT&&(ee=i.RGBA32UI),H===i.BYTE&&(ee=i.RGBA8I),H===i.SHORT&&(ee=i.RGBA16I),H===i.INT&&(ee=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&ve&&(ee=ve.RGB16_EXT),H===i.SHORT&&ve&&(ee=ve.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),w===i.RGBA){let j=fe?Ur:it.getTransfer(Z);H===i.FLOAT&&(ee=i.RGBA32F),H===i.HALF_FLOAT&&(ee=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ee=j===Mt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ve&&(ee=ve.RGBA16_EXT),H===i.SHORT&&ve&&(ee=ve.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(T,w){let H;return T?w===null||w===Hn||w===$s?H=i.DEPTH24_STENCIL8:w===nn?H=i.DEPTH32F_STENCIL8:w===$i&&(H=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hn||w===$s?H=i.DEPTH_COMPONENT24:w===nn?H=i.DEPTH_COMPONENT32F:w===$i&&(H=i.DEPTH_COMPONENT16),H}function y(T,w){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==Nt&&T.minFilter!==yt?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function B(T){let w=new WeakRef(T);n.get(T).__ref=w,d.add(w),g.register(T,w,w)}function b(T){let w=n.get(T).__ref;w!==void 0&&(d.delete(w),g.unregister(w))}function R(T){O(T.target)}function F(T){I(T.target)}function O(T){T.removeEventListener("dispose",R),b(T),G(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function I(T){T.removeEventListener("dispose",F),b(T),J(T)}function V(){for(let T of d){let w=T.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):O(w))}d.clear(),u.clear()}function G(T){let w=n.get(T);if(w.__webglInit===void 0)return;let H=T.source,ae=p.get(H);if(ae){let Z=ae[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&U(T),Object.keys(ae).length===0&&p.delete(H)}n.remove(T)}function U(T){let w=n.get(T);i.deleteTexture(w.__webglTexture);let H=T.source,ae=p.get(H);delete ae[w.__cacheKey],o.memory.textures--}function J(T){let w=n.get(T);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=T.depthTexture;if(H&&H.renderTarget===T&&O(H),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let fe=0;fe<w.__webglFramebuffer[Z].length;fe++)i.deleteFramebuffer(w.__webglFramebuffer[Z][fe]);else i.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Z]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ae=T.textures;for(let Z=0,fe=ae.length;Z<fe;Z++){let ve=n.get(ae[Z]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(ae[Z])}n.remove(T)}let k=0;function Y(){k=0}function Q(){return k}function q(T){k=T}function oe(){let T=k;return T>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,T}function W(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.mipmapsAutoUpdate),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function ne(T,w){let H=n.get(T);if(T.isVideoTexture&&lt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&H.__version!==T.version){let ae=T.image;if(ae===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(H,T,w);return}}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function le(T,w){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Qt(H,T,w);return}else T.isExternalTexture&&(H.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function Se(T,w){let H=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){Qt(H,T,w);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function ie(T,w){let H=n.get(T);if(T.version>0&&H.__version!==T.version){Be(H,T,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let we={[zn]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Nr]:i.MIRRORED_REPEAT},de={[Nt]:i.NEAREST,[to]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[yt]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[un]:i.LINEAR_MIPMAP_LINEAR},be={[dd]:i.NEVER,[gh]:i.ALWAYS,[pd]:i.LESS,[Ah]:i.LEQUAL,[Ad]:i.EQUAL,[mh]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function Je(T,w){if(w.type===nn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===yt||w.magFilter===no||w.magFilter===js||w.magFilter===un||w.minFilter===yt||w.minFilter===no||w.minFilter===js||w.minFilter===un)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,we[w.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,we[w.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,we[w.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,de[w.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,de[w.minFilter]),w.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Nt||w.minFilter!==js&&w.minFilter!==un||w.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Qe(T,w){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",R),B(w));let ae=w.source,Z=p.get(ae);Z===void 0&&(Z={},p.set(ae,Z));let fe=W(w);if(fe!==T.__cacheKey){Z[fe]===void 0&&(Z[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Z[fe].usedTimes++;let ve=Z[T.__cacheKey];ve!==void 0&&(Z[T.__cacheKey].usedTimes--,ve.usedTimes===0&&U(w)),T.__cacheKey=fe,T.__webglTexture=Z[fe].texture}return H}function Ve(T,w,H){return Math.floor(Math.floor(T/H)/w)}function kt(T,w,H,ae){let fe=T.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,ae,w.data);else{fe.sort((L,te)=>L.start-te.start);let ve=0;for(let L=1;L<fe.length;L++){let te=fe[ve],$=fe[L],ce=te.start+te.count,ue=Ve($.start,w.width,4),pe=Ve(te.start,w.width,4);$.start<=ce+1&&ue===pe&&Ve($.start+$.count-1,w.width,4)===ue?te.count=Math.max(te.count,$.start+$.count-te.start):(++ve,fe[ve]=$)}fe.length=ve+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let L=0,te=fe.length;L<te;L++){let $=fe[L],ce=Math.floor($.start/4),ue=Math.ceil($.count/4),pe=ce%w.width,Fe=Math.floor(ce/w.width),Ze=ue,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,pe,Fe,Ze,se,H,ae,w.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Qt(T,w,H){let ae=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=i.TEXTURE_3D);let Z=Qe(T,w),fe=w.source;t.bindTexture(ae,T.__webglTexture,i.TEXTURE0+H);let ve=n.get(fe);if(fe.version!==ve.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let se=it.getPrimaries(it.workingColorSpace),De=w.colorSpace===$n?null:it.getPrimaries(w.colorSpace),ke=w.colorSpace===$n||se===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=v(w.image,!1,s.maxTextureSize);j=Ie(w,j);let Ae=r.convert(w.format,w.colorSpace),L=r.convert(w.type),te=S(w.internalFormat,Ae,L,w.normalized,w.colorSpace,w.isVideoTexture);Je(ae,w);let $,ce=w.mipmaps,ue=w.isVideoTexture!==!0,pe=ve.__version===void 0||Z===!0,Fe=fe.dataReady,Ze=y(w,j);if(w.isDepthTexture)te=x(w.format===es,w.type),pe&&(ue?t.texStorage2D(i.TEXTURE_2D,1,te,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,Ae,L,null));else if(w.isDataTexture)if(ce.length>0){ue&&pe&&t.texStorage2D(i.TEXTURE_2D,Ze,te,ce[0].width,ce[0].height);for(let se=0,De=ce.length;se<De;se++)$=ce[se],ue?Fe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,$.width,$.height,Ae,L,$.data):t.texImage2D(i.TEXTURE_2D,se,te,$.width,$.height,0,Ae,L,$.data);w.generateMipmaps=!1}else ue?(pe&&t.texStorage2D(i.TEXTURE_2D,Ze,te,j.width,j.height),Fe&&kt(w,j,Ae,L)):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,Ae,L,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,te,ce[0].width,ce[0].height,j.depth);for(let se=0,De=ce.length;se<De;se++)if($=ce[se],w.format!==qt)if(Ae!==null)if(ue){if(Fe)if(w.layerUpdates.size>0){let ke=bh($.width,$.height,w.format,w.type);for(let me of w.layerUpdates){let ft=$.data.subarray(me*ke/$.data.BYTES_PER_ELEMENT,(me+1)*ke/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,me,$.width,$.height,1,Ae,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,j.depth,Ae,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,te,$.width,$.height,j.depth,0,$.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,j.depth,Ae,L,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,te,$.width,$.height,j.depth,0,Ae,L,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ue&&pe&&t.texStorage2D(i.TEXTURE_2D,Ze,te,ce[0].width,ce[0].height);for(let se=0,De=ce.length;se<De;se++)$=ce[se],w.format!==qt?Ae!==null?ue?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,$.width,$.height,Ae,$.data):t.compressedTexImage2D(i.TEXTURE_2D,se,te,$.width,$.height,0,$.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Fe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,$.width,$.height,Ae,L,$.data):t.texImage2D(i.TEXTURE_2D,se,te,$.width,$.height,0,Ae,L,$.data)}else if(w.isDataArrayTexture)if(ue){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,te,j.width,j.height,j.depth),Fe)if(w.layerUpdates.size>0){let se=bh(j.width,j.height,w.format,w.type);for(let De of w.layerUpdates){let ke=j.data.subarray(De*se/j.data.BYTES_PER_ELEMENT,(De+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,j.width,j.height,1,Ae,L,ke)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,Ae,L,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,j.width,j.height,j.depth,0,Ae,L,j.data);else if(w.isData3DTexture)ue?(pe&&t.texStorage3D(i.TEXTURE_3D,Ze,te,j.width,j.height,j.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,Ae,L,j.data)):t.texImage3D(i.TEXTURE_3D,0,te,j.width,j.height,j.depth,0,Ae,L,j.data);else if(w.isFramebufferTexture){if(pe)if(ue)t.texStorage2D(i.TEXTURE_2D,Ze,te,j.width,j.height);else{let se=j.width,De=j.height;for(let ke=0;ke<Ze;ke++)t.texImage2D(i.TEXTURE_2D,ke,te,se,De,0,Ae,L,null),se>>=1,De>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),j.parentNode!==se){se.appendChild(j),u.add(w),se.onpaint=De=>{let ke=De.changedElements;for(let me of u)ke.includes(me.image)&&(me.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{let ke=i.RGBA,me=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ke,me,ft,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ue&&pe){let se=Oe(ce[0]);t.texStorage2D(i.TEXTURE_2D,Ze,te,se.width,se.height)}for(let se=0,De=ce.length;se<De;se++)$=ce[se],ue?Fe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Ae,L,$):t.texImage2D(i.TEXTURE_2D,se,te,Ae,L,$);w.generateMipmaps=!1}else if(ue){if(pe){let se=Oe(j);t.texStorage2D(i.TEXTURE_2D,Ze,te,se.width,se.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,L,j)}else t.texImage2D(i.TEXTURE_2D,0,te,Ae,L,j);E(w)&&w.mipmapsAutoUpdate===!0&&_(ae),ve.__version=fe.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Be(T,w,H){if(w.image.length!==6)return;let ae=Qe(T,w),Z=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);let fe=n.get(Z);if(Z.version!==fe.__version||ae===!0){t.activeTexture(i.TEXTURE0+H);let ve=it.getPrimaries(it.workingColorSpace),ee=w.colorSpace===$n?null:it.getPrimaries(w.colorSpace),j=w.colorSpace===$n||ve===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let Ae=w.isCompressedTexture||w.image[0].isCompressedTexture,L=w.image[0]&&w.image[0].isDataTexture,te=[];for(let me=0;me<6;me++)!Ae&&!L?te[me]=v(w.image[me],!0,s.maxCubemapSize):te[me]=L?w.image[me].image:w.image[me],te[me]=Ie(w,te[me]);let $=te[0],ce=r.convert(w.format,w.colorSpace),ue=r.convert(w.type),pe=S(w.internalFormat,ce,ue,w.normalized,w.colorSpace),Fe=w.isVideoTexture!==!0,Ze=fe.__version===void 0||ae===!0,se=Z.dataReady,De=y(w,$);Je(i.TEXTURE_CUBE_MAP,w);let ke;if(w.isDepthTexture){if(pe=x(w.format===es,w.type),Ze)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,$.width,$.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,pe,$.width,$.height,0,ce,ue,null)}else if(Ae){Fe&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,pe,$.width,$.height);for(let me=0;me<6;me++){ke=te[me].mipmaps;for(let ft=0;ft<ke.length;ft++){let ot=ke[ft];w.format!==qt?ce!==null?Fe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ft,0,0,ot.width,ot.height,ce,ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ft,pe,ot.width,ot.height,0,ot.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ft,0,0,ot.width,ot.height,ce,ue,ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ft,pe,ot.width,ot.height,0,ce,ue,ot.data)}}}else{if(ke=w.mipmaps,Fe&&Ze){ke.length>0&&De++;let me=Oe(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,pe,me.width,me.height)}for(let me=0;me<6;me++)if(L){Fe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,te[me].width,te[me].height,ce,ue,te[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,pe,te[me].width,te[me].height,0,ce,ue,te[me].data);for(let ft=0;ft<ke.length;ft++){let Rn=ke[ft].image[me].image;Fe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ft+1,0,0,Rn.width,Rn.height,ce,ue,Rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ft+1,pe,Rn.width,Rn.height,0,ce,ue,Rn.data)}}else{Fe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ce,ue,te[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,pe,ce,ue,te[me]);for(let ft=0;ft<ke.length;ft++){let ot=ke[ft];Fe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ft+1,0,0,ce,ue,ot.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ft+1,pe,ce,ue,ot.image[me])}}}E(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),fe.__version=Z.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function qe(T,w,H,ae,Z,fe){let ve=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),j=S(H.internalFormat,ve,ee,H.normalized,H.colorSpace),Ae=n.get(w),L=n.get(H);if(L.__renderTarget=w,!Ae.__hasExternalTextures){let te=Math.max(1,w.width>>fe),$=Math.max(1,w.height>>fe);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,fe,j,te,$,w.depth,0,ve,ee,null):t.texImage2D(Z,fe,j,te,$,0,ve,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Z,L.__webglTexture,0,ze(w)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,Z,L.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(T,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),w.depthBuffer){let ae=w.depthTexture,Z=ae&&ae.isDepthTexture?ae.type:null,fe=x(w.stencilBuffer,Z),ve=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(w),fe,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(w),fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,fe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,T)}else{let ae=w.textures;for(let Z=0;Z<ae.length;Z++){let fe=ae[Z],ve=r.convert(fe.format,fe.colorSpace),ee=r.convert(fe.type),j=S(fe.internalFormat,ve,ee,fe.normalized,fe.colorSpace);xe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(w),j,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(T,w,H){let ae=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(w.depthTexture);Z.__renderTarget=w;let fe=ae?w.depthTexture.image[0]:w.depthTexture.image;(!Z.__webglTexture||fe.width!==w.width||fe.height!==w.height)&&(fe.width=w.width,fe.height=w.height,w.depthTexture.needsUpdate=!0),ae?ie(w.depthTexture,0):ne(w.depthTexture,0);let ve=Z.__webglTexture,ee=ze(w),j=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,Ae=w.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===zi)xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,j,ve,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,j,ve,0);else if(w.depthTexture.format===es)xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,j,ve,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,j,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(T){let w=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let ae=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",Z)};ae.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=ae}if(T.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)rt(w.__webglFramebuffer[ae],T,ae);else T.texture.mipmaps.length>0?rt(w.__webglFramebuffer[0],T,0):rt(w.__webglFramebuffer,T,0);else if(H){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=i.createRenderbuffer(),gt(w.__webglDepthbuffer[ae],T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,fe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),gt(w.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(T,w,H){let ae=n.get(T);w!==void 0&&qe(ae.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Yt(T)}function jt(T){let w=T.texture,H=n.get(T),ae=n.get(w);T.addEventListener("dispose",F),B(T);let Z=T.textures,fe=T.isWebGLCubeRenderTarget===!0,ve=Z.length>1;if(ve||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=w.version,o.memory.textures++),fe){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let j=0;j<w.mipmaps.length;j++)H.__webglFramebuffer[ee][j]=i.createFramebuffer()}else H.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)H.__webglFramebuffer[ee]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ee=0,j=Z.length;ee<j;ee++){let Ae=n.get(Z[ee]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&xe(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<Z.length;ee++){let j=Z[ee];H.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);let Ae=r.convert(j.format,j.colorSpace),L=r.convert(j.type),te=S(j.internalFormat,Ae,L,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),$=ze(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,te,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Je(i.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)qe(H.__webglFramebuffer[ee][j],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,j);else qe(H.__webglFramebuffer[ee],T,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);E(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ee=0,j=Z.length;ee<j;ee++){let Ae=Z[ee],L=n.get(Ae),te=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(te=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,L.__webglTexture),Je(te,Ae),qe(H.__webglFramebuffer,T,Ae,i.COLOR_ATTACHMENT0+ee,te,0),E(Ae)&&_(te)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ee=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,ae.__webglTexture),Je(ee,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)qe(H.__webglFramebuffer[j],T,w,i.COLOR_ATTACHMENT0,ee,j);else qe(H.__webglFramebuffer,T,w,i.COLOR_ATTACHMENT0,ee,0);E(w)?_(ee):w.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Yt(T)}function N(T){let w=T.textures;for(let H=0,ae=w.length;H<ae;H++){let Z=w[H];if(E(Z)&&Z.mipmapsAutoUpdate===!0){let fe=M(T),ve=n.get(Z).__webglTexture;t.bindTexture(fe,ve),_(fe),t.unbindTexture()}}}let on=[];function He(T){if(T.samples>0){if(xe(T)===!1){let w=T.textures,H=T.width,ae=T.height,Z=i.COLOR_BUFFER_BIT,fe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(T),ee=w.length>1;if(ee)for(let Ae=0;Ae<w.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ae=0;Ae<w.length;Ae++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ae]);let L=n.get(w[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,H,ae,0,0,H,ae,Z,i.NEAREST),l===!0&&(on.length=0,on.push(i.COLOR_ATTACHMENT0+Ae),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&on.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,on))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let Ae=0;Ae<w.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ae]);let L=n.get(w[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let w=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ze(T){return Math.min(s.maxSamples,T.samples)}function xe(T){let w=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(T){let w=o.render.frame;h.get(T)!==w&&(h.set(T,w),T.update())}function Ie(T,w){let H=T.colorSpace,ae=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==dn&&H!==$n&&(it.getTransfer(H)===Mt?(ae!==qt||Z!==Xe)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",H)),w}function Oe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=q,this.setTexture2D=ne,this.setTexture2DArray=le,this.setTexture3D=Se,this.setTextureCube=ie,this.rebindTextures=zt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=xe,this.dispose=V}function Kv(i,e){function t(n,s=$n){let r,o=it.getTransfer(s);if(n===Xe)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===io)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===so)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uh)return i.BYTE;if(n===fh)return i.SHORT;if(n===$i)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Ct)return i.HALF_FLOAT;if(n===dh)return i.ALPHA;if(n===er)return i.RGB;if(n===qt)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===Mi)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===Pn)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Es||n===ts||n===ha||n===ns)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Es)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Es)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ts)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===Ol||n===Cs||n===tr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cs)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===nr||n===ir||n===ao||n===lo||n===sr||n===co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===nr)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ir)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ao)return r.COMPRESSED_R11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sr)return r.COMPRESSED_RG11_EAC;if(n===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===is||n===kl||n===Gl||n===Ql||n===ws||n===zl||n===Vl||n===Hl||n===Wl||n===Kl||n===Xl||n===ql||n===Yl||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===is)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ws)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bs||n===Zl||n===ho)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bs)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uo||n===fo||n===rr||n===po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mt({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends gi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,g=typeof XRWebGLBinding<"u",A=new Qh,m={},v=t.getContextAttributes(),E=null,_=null,M=[],S=[],x=new ye,y=null,B=null,b=new Zt;b.viewport=new at;let R=new Zt;R.viewport=new at;let F=[b,R],O=new Il,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ne=M[W];return ne===void 0&&(ne=new Vr,M[W]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(W){let ne=M[W];return ne===void 0&&(ne=new Vr,M[W]=ne),ne.getGripSpace()},this.getHand=function(W){let ne=M[W];return ne===void 0&&(ne=new Vr,M[W]=ne),ne.getHandSpace()};function G(W){let ne=S.indexOf(W.inputSource);if(ne===-1)return;let le=M[ne];le!==void 0&&(le.update(W.inputSource,W.frame,c||o),le.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",J);for(let W=0;W<M.length;W++){let ne=S[W];ne!==null&&(S[W]=null,M[W].disconnect(ne))}I=null,V=null,A.reset();for(let W in m)delete m[W];if(e.setRenderTarget(E),p=null,f=null,u=null,s=null,_=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),B!==null){let W=B.camera;W.fov=B.fov,W.zoom=B.zoom,W.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",U),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Se=null,ie=null;v.depth&&(ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?es:zi,Se=v.stencil?$s:Hn);let we={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Lt(f.textureWidth,f.textureHeight,{format:qt,type:Xe,depthTexture:new li(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Lt(p.framebufferWidth,p.framebufferHeight,{format:qt,type:Xe,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function J(W){for(let ne=0;ne<W.removed.length;ne++){let le=W.removed[ne],Se=S.indexOf(le);Se>=0&&(S[Se]=null,M[Se].disconnect(le))}for(let ne=0;ne<W.added.length;ne++){let le=W.added[ne],Se=S.indexOf(le);if(Se===-1){for(let we=0;we<M.length;we++)if(we>=S.length){S.push(le),Se=we;break}else if(S[we]===null){S[we]=le,Se=we;break}if(Se===-1)break}let ie=M[Se];ie&&ie.connect(le)}}function k(W,ne){ne===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ne.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ne=W.near,le=W.far;A.texture!==null&&(A.depthNear>0&&(ne=A.depthNear),A.depthFar>0&&(le=A.depthFar)),O.near=R.near=b.near=ne,O.far=R.far=b.far=le,(I!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,V=O.far),O.layers.mask=W.layers.mask|6,b.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;let Se=W.parent,ie=O.cameras;k(O,Se);for(let we=0;we<ie.length;we++)k(ie[we],Se);O.projectionMatrix.copy(b.projectionMatrix),O.projectionMatrixInverse.copy(b.projectionMatrixInverse),B===null&&W.isPerspectiveCamera&&(B={camera:W,fov:W.fov,zoom:W.zoom}),Y(W,O,Se)};function Y(W,ne,le){le===null?W.matrix.copy(ne.matrixWorld):(W.matrix.copy(le.matrixWorld),W.matrix.invert(),W.matrix.multiply(ne.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ne.projectionMatrix),W.projectionMatrixInverse.copy(ne.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Gs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(O)},this.getCameraTexture=function(W){return m[W]};let Q=null;function q(W,ne){if(h=ne.getViewerPose(c||o),d=ne,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Se=!1;le.length!==O.cameras.length&&(O.cameras.length=0,Se=!0);for(let be=0;be<le.length;be++){let Je=le[be],Qe=null;if(p!==null)Qe=p.getViewport(Je);else{let kt=u.getViewSubImage(f,Je);Qe=kt.viewport,be===0&&(e.setRenderTargetTextures(_,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(_))}let Ve=F[be];Ve===void 0&&(Ve=new Zt,Ve.layers.enable(be),Ve.viewport=new at,F[be]=Ve),Ve.matrix.fromArray(Je.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Je.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),be===0&&(O.matrix.copy(Ve.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Se===!0&&O.cameras.push(Ve)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let be=u.getDepthInformation(le[0]);be&&be.isValid&&be.texture&&A.init(be,s.renderState)}if(ie&&ie.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let be=0;be<le.length;be++){let Je=le[be].camera;if(Je){let Qe=m[Je];Qe||(Qe=new Jo,m[Je]=Qe);let Ve=u.getCameraImage(Je);Qe.sourceTexture=Ve}}}}for(let le=0;le<M.length;le++){let Se=S[le],ie=M[le];Se!==null&&ie!==void 0&&ie.update(Se,ne,c||o)}Q&&Q(W,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),d=null}let oe=new Xd;oe.setAnimationLoop(q),this.setAnimationLoop=function(W){Q=W},this.dispose=function(){}}},Yv=new Te,ip=new Ye;ip.set(-1,0,0,0,1,0,0,0,1);function Jv(i,e){function t(A,m){A.matrixAutoUpdate===!0&&A.updateMatrix(),m.value.copy(A.matrix)}function n(A,m){m.color.getRGB(A.fogColor.value,Eh(i)),m.isFog?(A.fogNear.value=m.near,A.fogFar.value=m.far):m.isFogExp2&&(A.fogDensity.value=m.density)}function s(A,m,v,E,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(A,m):m.isMeshLambertMaterial?(r(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(A,m),u(A,m)):m.isMeshPhongMaterial?(r(A,m),h(A,m),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(A,m),f(A,m),m.isMeshPhysicalMaterial&&p(A,m,_)):m.isMeshMatcapMaterial?(r(A,m),d(A,m)):m.isMeshDepthMaterial?r(A,m):m.isMeshDistanceMaterial?(r(A,m),g(A,m)):m.isMeshNormalMaterial?r(A,m):m.isLineBasicMaterial?(o(A,m),m.isLineDashedMaterial&&a(A,m)):m.isPointsMaterial?l(A,m,v,E):m.isSpriteMaterial?c(A,m):m.isShadowMaterial?(A.color.value.copy(m.color),A.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(A,m){A.opacity.value=m.opacity,m.color&&A.diffuse.value.copy(m.color),m.emissive&&A.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(A.map.value=m.map,t(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,t(m.alphaMap,A.alphaMapTransform)),m.bumpMap&&(A.bumpMap.value=m.bumpMap,t(m.bumpMap,A.bumpMapTransform),A.bumpScale.value=m.bumpScale,m.side===mn&&(A.bumpScale.value*=-1)),m.normalMap&&(A.normalMap.value=m.normalMap,t(m.normalMap,A.normalMapTransform),A.normalScale.value.copy(m.normalScale),m.side===mn&&A.normalScale.value.negate()),m.displacementMap&&(A.displacementMap.value=m.displacementMap,t(m.displacementMap,A.displacementMapTransform),A.displacementScale.value=m.displacementScale,A.displacementBias.value=m.displacementBias),m.emissiveMap&&(A.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,A.emissiveMapTransform)),m.specularMap&&(A.specularMap.value=m.specularMap,t(m.specularMap,A.specularMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,_=v.envMapRotation;E&&(A.envMap.value=E,A.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(ip),A.reflectivity.value=m.reflectivity,A.ior.value=m.ior,A.refractionRatio.value=m.refractionRatio),m.lightMap&&(A.lightMap.value=m.lightMap,A.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,A.lightMapTransform)),m.aoMap&&(A.aoMap.value=m.aoMap,A.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,A.aoMapTransform))}function o(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,m.map&&(A.map.value=m.map,t(m.map,A.mapTransform))}function a(A,m){A.dashSize.value=m.dashSize,A.totalSize.value=m.dashSize+m.gapSize,A.scale.value=m.scale}function l(A,m,v,E){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.size.value=m.size*v,A.scale.value=E*.5,m.map&&(A.map.value=m.map,t(m.map,A.uvTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,t(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function c(A,m){A.diffuse.value.copy(m.color),A.opacity.value=m.opacity,A.rotation.value=m.rotation,m.map&&(A.map.value=m.map,t(m.map,A.mapTransform)),m.alphaMap&&(A.alphaMap.value=m.alphaMap,t(m.alphaMap,A.alphaMapTransform)),m.alphaTest>0&&(A.alphaTest.value=m.alphaTest)}function h(A,m){A.specular.value.copy(m.specular),A.shininess.value=Math.max(m.shininess,1e-4)}function u(A,m){m.gradientMap&&(A.gradientMap.value=m.gradientMap)}function f(A,m){A.metalness.value=m.metalness,m.metalnessMap&&(A.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,A.metalnessMapTransform)),A.roughness.value=m.roughness,m.roughnessMap&&(A.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,A.roughnessMapTransform)),m.envMap&&(A.envMapIntensity.value=m.envMapIntensity)}function p(A,m,v){A.ior.value=m.ior,m.diffuseRoughness>0&&(A.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),m.sheen>0&&(A.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),A.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(A.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,A.sheenColorMapTransform)),m.sheenRoughnessMap&&(A.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,A.sheenRoughnessMapTransform))),m.clearcoat>0&&(A.clearcoat.value=m.clearcoat,A.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(A.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,A.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(A.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&A.clearcoatNormalScale.value.negate())),m.dispersion>0&&(A.dispersion.value=m.dispersion),m.retroreflectivity>0&&(A.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(A.iridescence.value=m.iridescence,A.iridescenceIOR.value=m.iridescenceIOR,A.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(A.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,A.iridescenceMapTransform)),m.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),m.transmission>0&&(A.transmission.value=m.transmission,A.transmissionSamplerMap.value=v.texture,A.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(A.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,A.transmissionMapTransform)),A.thickness.value=m.thickness,m.thicknessMap&&(A.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=m.attenuationDistance,A.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(A.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(A.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=m.specularIntensity,A.specularColor.value.copy(m.specularColor),m.specularColorMap&&(A.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,A.specularColorMapTransform)),m.specularIntensityMap&&(A.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,A.specularIntensityMapTransform))}function d(A,m){m.matcap&&(A.matcap.value=m.matcap)}function g(A,m){let v=e.get(m).light;A.referencePosition.value.setFromMatrixPosition(v.matrixWorld),A.nearDistance.value=v.shadow.camera.near,A.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zv(i,e,t,n){let s={},r={};function o(v,E){let _=E.program;n.uniformBlockBinding(v,_,s[v.id])}function a(v,E){let _=s[v.id];_===void 0&&(d(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",A));let M=E.program;n.updateUBOMapping(v,M);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let E=i.createBuffer(),_=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(v){let E=s[v.id],_=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,x=_.length;S<x;S++){let y=_[S];if(Array.isArray(y))for(let B=0,b=y.length;B<b;B++)h(y[B],S,B,M);else h(y,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,E,_,M){if(f(v,E,_,M)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let B=0;B<x.length;B++){let b=x[B],R=g(b,!0);u(b,v.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,E,_){typeof v=="number"||typeof v=="boolean"?E[_]=v:v.isMatrix3?(E[_]=v.elements[0],E[_+1]=v.elements[1],E[_+2]=v.elements[2],E[_+3]=0,E[_+4]=v.elements[3],E[_+5]=v.elements[4],E[_+6]=v.elements[5],E[_+7]=0,E[_+8]=v.elements[6],E[_+9]=v.elements[7],E[_+10]=v.elements[8],E[_+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-_),_):v.toArray(E,_)}function f(v,E,_,M){let S=v.value,x=E+"_"+_;if(Array.isArray(S)){M[x]===void 0&&(M[x]=[]);let y=M[x],B=!1;for(let b=0;b<S.length;b++)p(S[b],y,b)===!0&&(B=!0);return B}return p(S,M,x)}function p(v,E,_){if(E[_]===void 0)return typeof v=="number"||typeof v=="boolean"?E[_]=v:ArrayBuffer.isView(v)?E[_]=v.slice():E[_]=v.clone(),!0;{let M=E[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return E[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function d(v){let E=v.uniforms,_=0,M=16;for(let x=0,y=E.length;x<y;x++){let B=Array.isArray(E[x])?E[x]:[E[x]];for(let b=0,R=B.length;b<R;b++){let F=B[b],O=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(E[x])||Array.isArray(F.value),V=_;for(let U=0,J=O.length;U<J;U++){let k=O[U],Y=g(k,I),Q=_%M,q=Q%Y.boundary,oe=Q+q;_+=q,oe!==0&&M-oe<Y.storage&&(_+=M-oe),U===0&&(V=_),_+=Y.storage}let G=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new G((_-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let S=_%M;return S>0&&(_+=M-S),v.__size=_,v.__cache={},this}function g(v,E){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function A(v){let E=v.target;E.removeEventListener("dispose",A),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function $v(){return Ci===null&&(Ci=new Jn(jv,16,16,Pn,Ct),Ci.name="DFG_LUT",Ci.minFilter=yt,Ci.magFilter=yt,Ci.wrapS=Gn,Ci.wrapT=Gn,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var ic=class{constructor(e={}){let{canvas:t=xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Xe}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=p,A=new Set([Ul,Nl,Fl]),m=new Set([Xe,Hn,$i,$s,Ll,Pl]),v=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,S=null,x=[],y=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,F=null,O=null,I=null,V=null;this._outputColorSpace=vt;let G=0,U=0,J=null,k=-1,Y=null,Q=new at,q=new at,oe=null,W=new ge(0),ne=0,le=t.width,Se=t.height,ie=1,we=null,de=null,be=new at(0,0,le,Se),Je=new at(0,0,le,Se),Qe=!1,Ve=new Zn,kt=new ml,Qt=!1,Be=!1,qe=new Te,gt=new D,rt=new at,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function jt(){return J===null?ie:1}let N=n;function on(C,P){return t.getContext(C,P)}let He,ze,xe,lt,Ie,Oe,T,w,H,ae,Z,fe,ve,ee,j,Ae,L,te,$,ce,ue,pe,Fe;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",me,!1),N===null){let P="webgl2";if(N=on(P,C),N===null)throw on(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(C){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ke("WebGLRenderer: "+C.message),C}function Ze(){He=new hx(N),He.init(),ue=new Kv(N,He),ze=new $1(N,He,e,ue),xe=new Hv(N,He),ze.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),O=N.createFramebuffer(),I=N.createFramebuffer(),V=N.createFramebuffer(),lt=new dx(N),Ie=new Bv,Oe=new Wv(N,He,xe,Ie,ze,ue,lt),T=new cx(b),w=new A0(N),pe=new Z1(N,w),H=new ux(N,w,lt,pe),ae=new Ax(N,H,w,pe,lt),te=new px(N,ze,Oe),j=new ex(Ie),Z=new Tv(b,T,He,ze,pe,j),fe=new Jv(b,Ie),ve=new Dv,ee=new Ov(He),L=new J1(b,T,xe,ae,d,l),Ae=new Vv(b,ae,ze),Fe=new Zv(N,lt,ze,xe),$=new j1(N,He,lt),ce=new fx(N,He,lt),lt.programs=Z.programs,b.capabilities=ze,b.extensions=He,b.properties=Ie,b.renderLists=ve,b.shadowMap=Ae,b.state=xe,b.info=lt}g!==Xe&&(B=new gx(g,t.width,t.height,a,s,r));let se=new zh(b,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=He.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=He.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(C){C!==void 0&&(ie=C,this.setSize(le,Se,!1))},this.getSize=function(C){return C.set(le,Se)},this.setSize=function(C,P,X=!0){if(se.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}le=C,Se=P,t.width=Math.floor(C*ie),t.height=Math.floor(P*ie),X===!0&&(t.style.width=C+"px",t.style.height=P+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,C,P)},this.getDrawingBufferSize=function(C){return C.set(le*ie,Se*ie).floor()},this.setDrawingBufferSize=function(C,P,X){le=C,Se=P,ie=X,t.width=Math.floor(C*X),t.height=Math.floor(P*X),this.setViewport(0,0,C,P)},this.setEffects=function(C){if(g===Xe){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let P=0;P<C.length;P++)if(C[P].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Q)},this.getViewport=function(C){return C.copy(be)},this.setViewport=function(C,P,X,z){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,P,X,z),xe.viewport(Q.copy(be).multiplyScalar(jt()).round())},this.getScissor=function(C){return C.copy(Je)},this.setScissor=function(C,P,X,z){C.isVector4?Je.set(C.x,C.y,C.z,C.w):Je.set(C,P,X,z),xe.scissor(q.copy(Je).multiplyScalar(jt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(C){xe.setScissorTest(Qe=C)},this.setOpaqueSort=function(C){we=C},this.setTransparentSort=function(C){de=C},this.getClearColor=function(C){return C.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(C=!0,P=!0,X=!0){let z=0;if(C){let K=!1;if(J!==null){let re=J.texture.format;K=A.has(re)}if(K){let re=J.texture.type,Me=m.has(re),he=L.getClearColor(),_e=L.getClearAlpha(),Le=he.r,We=he.g,$e=he.b;Me?(v[0]=Le,v[1]=We,v[2]=$e,v[3]=_e,N.clearBufferuiv(N.COLOR,0,v)):(E[0]=Le,E[1]=We,E[2]=$e,E[3]=_e,N.clearBufferiv(N.COLOR,0,E))}else z|=N.COLOR_BUFFER_BIT}P&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),F=C},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",me,!1),L.dispose(),ve.dispose(),ee.dispose(),Oe.dispose(),Ie.dispose(),T.dispose(),ae.dispose(),H.dispose(),pe.dispose(),Fe.dispose(),Z.dispose(),se.dispose(),se.removeEventListener("sessionstart",dr),se.removeEventListener("sessionend",pi),Mn.stop()};function De(C){C.preventDefault(),Go("WebGLRenderer: Context Lost."),R=!0}function ke(){Go("WebGLRenderer: Context Restored."),R=!1;let C=lt.autoReset,P=Ae.enabled,X=Ae.autoUpdate,z=Ae.needsUpdate,K=Ae.type;Ze(),lt.autoReset=C,Ae.enabled=P,Ae.autoUpdate=X,Ae.needsUpdate=z,Ae.type=K}function me(C){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ft(C){let P=C.target;P.removeEventListener("dispose",ft),ot(P)}function ot(C){Rn(C),Ie.remove(C)}function Rn(C){let P=Ie.get(C).programs;P!==void 0&&(P.forEach(function(X){Z.releaseProgram(X)}),C.isShaderMaterial&&Z.releaseShaderCache(C))}this.renderBufferDirect=function(C,P,X,z,K,re){P===null&&(P=Yt);let Me=K.isMesh&&K.matrixWorld.determinantAffine()<0,he=Kt(C,P,X,z,K);xe.setMaterial(z,Me);let _e=X.index,Le=1;if(z.wireframe===!0){if(_e=H.getWireframeAttribute(X),_e===void 0)return;Le=2}let We=X.drawRange,$e=X.attributes.position,Ee=We.start*Le,et=(We.start+We.count)*Le;re!==null&&(Ee=Math.max(Ee,re.start*Le),et=Math.min(et,(re.start+re.count)*Le)),_e!==null?(Ee=Math.max(Ee,0),et=Math.min(et,_e.count)):$e!=null&&(Ee=Math.max(Ee,0),et=Math.min(et,$e.count));let Bt=et-Ee;if(Bt<0||Bt===1/0)return;pe.setup(K,z,he,X,_e);let Rt,Dt=$;if(_e!==null&&(Rt=w.get(_e),Dt=ce,Dt.setIndex(Rt)),K.isMesh)z.wireframe===!0?(xe.setLineWidth(z.wireframeLinewidth*jt()),Dt.setMode(N.LINES)):Dt.setMode(N.TRIANGLES);else if(K.isLine){let Jt=z.linewidth;Jt===void 0&&(Jt=1),xe.setLineWidth(Jt*jt()),K.isLineSegments?Dt.setMode(N.LINES):K.isLineLoop?Dt.setMode(N.LINE_LOOP):Dt.setMode(N.LINE_STRIP)}else K.isPoints?Dt.setMode(N.POINTS):K.isSprite&&Dt.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(He.get("WEBGL_multi_draw"))Dt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Jt=K._multiDrawStarts,Re=K._multiDrawCounts,Vt=K._multiDrawCount,St=_e?w.get(_e).bytesPerElement:1,Di=Ie.get(z).currentProgram.getUniforms();for(let an=0;an<Vt;an++)Di.setValue(N,"_gl_DrawID",an),Dt.render(Jt[an]/St,Re[an])}else if(K.isInstancedMesh)Dt.renderInstances(Ee,Bt,K.count);else if(X.isInstancedBufferGeometry){let Jt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Re=Math.min(X.instanceCount,Jt);Dt.renderInstances(Ee,Bt,Re)}else Dt.render(Ee,Bt)};function ba(C,P,X,z){F!==null&&C.isNodeMaterial&&F.setObject(z,C),Qt===!0&&j.setState(C,X,!1),C.transparent===!0&&C.side===wt&&C.forceSinglePass===!1?(C.side=mn,C.needsUpdate=!0,Ds(C,P,z),C.side=yi,C.needsUpdate=!0,Ds(C,P,z),C.side=wt):Ds(C,P,z)}this.compile=function(C,P,X=null){X===null&&(X=C),F!==null&&F.renderStart(C,P,X),S=ee.get(X),S.init(P),y.push(S),X.traverseVisible(function(K){K.isLight&&K.layers.test(P.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),C!==X&&C.traverseVisible(function(K){K.isLight&&K.layers.test(P.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Be=this.localClippingEnabled,Qt=j.init(this.clippingPlanes,Be),Qt===!0&&j.setGlobalState(this.clippingPlanes,P),F!==null&&Ae.render(S.state.shadowsArray,X,P);let z=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let re=K.material;if(re)if(Array.isArray(re))for(let Me=0;Me<re.length;Me++){let he=re[Me];ba(he,X,P,K),z.add(he)}else ba(re,X,P,K),z.add(re)}),S=y.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(C,P,X=null){let z=this.compile(C,P,X);return new Promise(K=>{function re(){if(z.forEach(function(Me){let _e=Ie.get(Me).currentProgram;(_e===void 0||_e.isReady())&&z.delete(Me)}),z.size===0){K(C);return}setTimeout(re,10)}He.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let ht=null;function fr(C){ht&&ht(C)}function dr(){Mn.stop()}function pi(){Mn.start()}let Mn=new Xd;Mn.setAnimationLoop(fr),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(C){ht=C,se.setAnimationLoop(C),C===null?Mn.stop():Mn.start()},se.addEventListener("sessionstart",dr),se.addEventListener("sessionend",pi),this.render=function(C,P){if(P!==void 0&&P.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;F!==null&&F.renderStart(C,P);let X=se.enabled===!0&&se.isPresenting===!0,z=B!==null&&(J===null||X)&&B.begin(b,J);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(P),P=se.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,P,J),S=ee.get(C,y.length),S.init(P),S.state.textureUnits=Oe.getTextureUnits(),y.push(S),qe.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?kt.setFromArrayCamera(P):Ve.setFromProjectionMatrix(qe,Yn,P.reversedDepth),Be=this.localClippingEnabled,Qt=j.init(this.clippingPlanes,Be),M=ve.get(C,x.length),M.init(),x.push(M),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Me=b.xr.getDepthSensingMesh();Me!==null&&pr(Me,P,-1/0,b.sortObjects)}pr(C,P,0,b.sortObjects),M.finish(),F!==null&&F.updateLights(S.state.lightsArray),b.sortObjects===!0&&M.sort(we,de),zt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,zt&&L.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&j.beginShadows();let K=S.state.shadowsArray;if(Ae.render(K,C,P),Qt===!0&&j.endShadows(),(z&&B.hasRenderPass())===!1){let Me=M.opaque,he=M.transmissive;if(S.setupLights(),P.isArrayCamera){let _e=P.cameras;if(he.length>0)for(let Le=0,We=_e.length;Le<We;Le++){let $e=_e[Le];Ia(Me,he,C,$e)}zt&&L.render(C);for(let Le=0,We=_e.length;Le<We;Le++){let $e=_e[Le];Eo(M,C,$e,$e.viewport)}}else he.length>0&&Ia(Me,he,C,P),zt&&L.render(C),Eo(M,C,P)}J!==null&&U===0&&(Oe.updateMultisampleRenderTarget(J),Oe.updateRenderTargetMipmap(J)),z&&B.end(b),C.isScene===!0&&C.onAfterRender(b,C,P),pe.resetDefaultState(),k=-1,Y=null,y.pop(),y.length>0?(S=y[y.length-1],Oe.setTextureUnits(S.state.textureUnits),Qt===!0&&j.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,F!==null&&F.renderEnd()};function pr(C,P,X,z){if(C.visible===!1)return;if(C.layers.test(P.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(P);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Me=P.isArrayCamera?kt:Ve;if(!C.frustumCulled||C.intersectsFrustum(Me)){z&&rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(qe);let he=ae.update(C),_e=C.material;_e.visible&&M.push(C,he,_e,X,rt.z,null,P)}}else if(C.isMesh||C.isLine||C.isPoints){let Me=P.isArrayCamera?kt:Ve;if(!C.frustumCulled||C.intersectsFrustum(Me)){let he=ae.update(C),_e=C.material;if(z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),rt.copy(C.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),rt.copy(he.boundingSphere.center)),rt.applyMatrix4(C.matrixWorld).applyMatrix4(qe)),Array.isArray(_e)){let Le=he.groups;for(let We=0,$e=Le.length;We<$e;We++){let Ee=Le[We],et=_e[Ee.materialIndex];et&&et.visible&&M.push(C,he,et,X,rt.z,Ee,P)}}else _e.visible&&M.push(C,he,_e,X,rt.z,null,P)}}}let re=C.children;for(let Me=0,he=re.length;Me<he;Me++)pr(re[Me],P,X,z)}function Eo(C,P,X,z){let{opaque:K,transmissive:re,transparent:Me}=C;S.setupLightsView(X),Qt===!0&&j.setGlobalState(b.clippingPlanes,X),z&&xe.viewport(Q.copy(z)),K.length>0&&Ar(K,P,X),re.length>0&&Ar(re,P,X),Me.length>0&&Ar(Me,P,X),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Ia(C,P,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Ee=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new Lt(1,1,{generateMipmaps:!0,type:Ee?Ct:Xe,minFilter:un,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let re=S.state.transmissionRenderTarget[z.id],Me=z.viewport||Q;re.setSize(Me.z*b.transmissionResolutionScale,Me.w*b.transmissionResolutionScale);let he=b.getRenderTarget(),_e=b.getActiveCubeFace(),Le=b.getActiveMipmapLevel();b.setRenderTarget(re),b.getClearColor(W),ne=b.getClearAlpha(),ne<1&&b.setClearColor(16777215,.5),b.clear(),zt&&L.render(X);let We=b.toneMapping;b.toneMapping=Si;let $e=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),Qt===!0&&j.setGlobalState(b.clippingPlanes,z),Ar(C,X,z),Oe.updateMultisampleRenderTarget(re),Oe.updateRenderTargetMipmap(re),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let et=0,Bt=P.length;et<Bt;et++){let Rt=P[et],{object:Dt,geometry:Jt,material:Re,group:Vt}=Rt;if(Re.side===wt&&Dt.layers.test(z.layers)){let St=Re.side;Re.side=mn,Re.needsUpdate=!0,Co(Dt,X,z,Jt,Re,Vt),Re.side=St,Re.needsUpdate=!0,Ee=!0}}Ee===!0&&(Oe.updateMultisampleRenderTarget(re),Oe.updateRenderTargetMipmap(re))}b.setRenderTarget(he,_e,Le),b.setClearColor(W,ne),$e!==void 0&&(z.viewport=$e),b.toneMapping=We}function Ar(C,P,X){let z=P.isScene===!0?P.overrideMaterial:null;for(let K=0,re=C.length;K<re;K++){let Me=C[K],{object:he,geometry:_e,group:Le}=Me,We=Me.material;We.allowOverride===!0&&z!==null&&(We=z),he.layers.test(X.layers)&&Co(he,P,X,_e,We,Le)}}function Co(C,P,X,z,K,re){F!==null&&K.isNodeMaterial&&F.setObject(C,K),C.onBeforeRender(b,P,X,z,K,re),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(b,P,X,z,C,re),K.transparent===!0&&K.side===wt&&K.forceSinglePass===!1?(K.side=mn,K.needsUpdate=!0,b.renderBufferDirect(X,P,z,K,C,re),K.side=yi,K.needsUpdate=!0,b.renderBufferDirect(X,P,z,K,C,re),K.side=wt):b.renderBufferDirect(X,P,z,K,C,re),C.onAfterRender(b,P,X,z,K,re)}function Ta(C){let P=0;for(let X of C)X.texture!==null&&P++;return P}function Ds(C,P,X){P.isScene!==!0&&(P=Yt);let z=Ie.get(C),K=S.state.lights,re=S.state.shadowsArray,Me=K.state.version,he=Z.getParameters(C,K.state,re,P,X,S.state.lightProbeGridArray),_e=Z.getProgramCacheKey(he),Le=z.programs;z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let We=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;z.envMap=T.get(C.envMap||z.environment,We),z.envMapRotation=z.environment!==null&&C.envMap===null?P.environmentRotation:C.envMapRotation,Le===void 0&&(C.addEventListener("dispose",ft),Le=new Map,z.programs=Le,z.programVariants=new Map);let $e=Le.get(_e);if($e!==void 0){if(z.currentProgram===$e&&z.lightsStateVersion===Me)return Pe(C,he),$e}else he.uniforms=Z.getUniforms(C),F!==null&&C.isNodeMaterial&&F.build(C,X,he),C.onBeforeCompile(he,b),$e=Z.acquireProgram(he,_e),Le.set(_e,$e),z.uniforms=he.uniforms;let Ee=z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ee.clippingPlanes=j.uniform),Pe(C,he),z.needsLights=Tt(C),z.lightsStateVersion=Me,z.needsLights&&(Ee.ambientLightColor.value=K.state.ambient,Ee.lightProbe.value=K.state.probe,Ee.sunLights.value=K.state.sun,Ee.sunLightShadows.value=K.state.sunShadow,Ee.directionalLights.value=K.state.directional,Ee.directionalLightShadows.value=K.state.directionalShadow,Ee.spotLights.value=K.state.spot,Ee.spotLightShadows.value=K.state.spotShadow,Ee.rectAreaLights.value=K.state.rectArea,Ee.ltc_1.value=K.state.rectAreaLTC1,Ee.ltc_2.value=K.state.rectAreaLTC2,Ee.pointLights.value=K.state.point,Ee.pointLightShadows.value=K.state.pointShadow,Ee.hemisphereLights.value=K.state.hemi,Ee.sunShadowMatrix.value=K.state.sunShadowMatrix,Ee.sunShadowCascade.value=K.state.sunShadowCascade,Ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ee.spotLightMatrix.value=K.state.spotLightMatrix,Ee.spotLightMap.value=K.state.spotLightMap,Ee.pointShadowMatrix.value=K.state.pointShadowMatrix),z.numLightProbeGrids=Ta(S.state.lightProbeGridArray),z.currentProgram=$e,z.uniformsList=null,$e}function Ne(C,P,X,z,K){let re=Ie.get(C),Me=re.currentProgram.id+","+z+","+K,he=re.programVariants.get(Me);return he===void 0?(he=Ds(C,P,X),re.programVariants.set(Me,he)):(re.currentProgram=he,re.uniformsList=null,re.outputColorSpace=z,re.toneMapping=K),he}function _t(C){if(C.uniformsList===null){let P=C.currentProgram.getUniforms();C.uniformsList=mo.seqWithValue(P.seq,C.uniforms)}return C.uniformsList}function Pe(C,P){let X=Ie.get(C);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function Kt(C,P,X,z,K){P.isScene!==!0&&(P=Yt),Oe.resetTextureUnits();let re=P.fog,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,he=J===null?b.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:it.workingColorSpace,_e=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Le=T.get(z.envMap||Me,_e),We=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,$e=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ee=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,Bt=!!X.morphAttributes.color,Rt=Si;z.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Rt=b.toneMapping);let Dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Jt=Dt!==void 0?Dt.length:0,Re=Ie.get(z),Vt=S.state.lights;if(Qt===!0&&(Be===!0||C!==Y)){let Ot=C===Y&&z.id===k;j.setState(z,C,Ot)}let St=!1,Di=!1;z.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Vt.state.version||K.isBatchedMesh&&Re.batching===!1||!K.isBatchedMesh&&Re.batching===!0||K.isBatchedMesh&&Re.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Re.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Re.instancing===!1||!K.isInstancedMesh&&Re.instancing===!0||K.isSkinnedMesh&&Re.skinning===!1||!K.isSkinnedMesh&&Re.skinning===!0||K.isInstancedMesh&&Re.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Re.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Re.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Re.instancingMorph===!1&&K.morphTexture!==null||Re.envMap!==Le||z.fog===!0&&Re.fog!==re||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==j.numPlanes||Re.numIntersection!==j.numIntersection)||Re.vertexAlphas!==We||Re.vertexTangents!==$e||Re.morphTargets!==Ee||Re.morphNormals!==et||Re.morphColors!==Bt||Re.morphTargetsCount!==Jt||Re.numLightProbeGrids!==Ta(S.state.lightProbeGridArray)?St=!0:(Re.outputColorSpace!==he||Re.toneMapping!==Rt)&&(Di=!0):(St=!0,Re.__version=z.version);let an=Re.currentProgram;(St===!0||Di===!0)&&(an=Di===!0?Ne(z,P,K,he,Rt):Ds(z,P,K),F&&z.isNodeMaterial&&F.onUpdateProgram(z,an,Re));let Ge=!1,dt=!1,Xt=!1,je=an.getUniforms(),Gt=Re.uniforms;if(xe.useProgram(an.program)&&(Ge=!0,dt=!0,Xt=!0),z.id!==k&&(k=z.id,dt=!0),Ge||Y!==C){xe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),je.setValue(N,"projectionMatrix",C.projectionMatrix),je.setValue(N,"viewMatrix",C.matrixWorldInverse);let ln=je.map.cameraPosition;ln!==void 0&&ln.setValue(N,gt.setFromMatrixPosition(C.matrixWorld)),ze.logarithmicDepthBuffer&&je.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&je.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),Y!==C&&(Y=C,dt=!0,Xt=!0)}if(Re.needsLights&&(Vt.state.sunShadowMap.length>0&&je.setValue(N,"sunShadowMap",Vt.state.sunShadowMap,Oe),Vt.state.directionalShadowMap.length>0&&je.setValue(N,"directionalShadowMap",Vt.state.directionalShadowMap,Oe),Vt.state.spotShadowMap.length>0&&je.setValue(N,"spotShadowMap",Vt.state.spotShadowMap,Oe),Vt.state.pointShadowMap.length>0&&je.setValue(N,"pointShadowMap",Vt.state.pointShadowMap,Oe)),K.isSkinnedMesh){je.setOptional(N,K,"bindMatrix"),je.setOptional(N,K,"bindMatrixInverse");let Ot=K.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),je.setValue(N,"boneTexture",Ot.boneTexture,Oe))}K.isBatchedMesh&&(je.setOptional(N,K,"batchingTexture"),je.setValue(N,"batchingTexture",K._matricesTexture,Oe),je.setOptional(N,K,"batchingIdTexture"),je.setValue(N,"batchingIdTexture",K._indirectTexture,Oe),je.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&je.setValue(N,"batchingColorTexture",K._colorsTexture,Oe));let Dn=X.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&te.update(K,X,an),(dt||Re.receiveShadow!==K.receiveShadow)&&(Re.receiveShadow=K.receiveShadow,je.setValue(N,"receiveShadow",K.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(Gt.envMapIntensity.value=P.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=$v()),dt){if(je.setValue(N,"toneMappingExposure",b.toneMappingExposure),Re.needsLights&&xt(Gt,Xt),re&&z.fog===!0&&fe.refreshFogUniforms(Gt,re),fe.refreshMaterialUniforms(Gt,z,ie,Se,S.state.transmissionRenderTarget[C.id]),Re.needsLights&&Re.numLightProbeGrids>0){let Ot=_,ln=0;for(let Li of S.state.lightProbeGridArray)Li.texture!==null&&(Ot.textures[ln]=Li.texture,Ot.min[ln]=Li.boundingBox.min,Ot.max[ln]=Li.boundingBox.max,Ot.resolution[ln]=Li.resolution,ln++);for(let Li in Ot)Ot[Li].length=ln;Gt.probesSH.value=Ot.textures,Gt.probesMin.value=Ot.min,Gt.probesMax.value=Ot.max,Gt.probesResolution.value=Ot.resolution}mo.upload(N,_t(Re),Gt,Oe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(mo.upload(N,_t(Re),Gt,Oe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&je.setValue(N,"center",K.center),je.setValue(N,"modelViewMatrix",K.modelViewMatrix),je.setValue(N,"normalMatrix",K.normalMatrix),je.setValue(N,"modelMatrix",K.matrixWorld),z.uniformsGroups!==void 0){let Ot=z.uniformsGroups;for(let ln=0,Li=Ot.length;ln<Li;ln++){let Ku=Ot[ln];Fe.update(Ku,an),Fe.bind(Ku,an)}}return an}function xt(C,P){C.ambientLightColor.needsUpdate=P,C.lightProbe.needsUpdate=P,C.sunLights.needsUpdate=P,C.sunLightShadows.needsUpdate=P,C.directionalLights.needsUpdate=P,C.directionalLightShadows.needsUpdate=P,C.pointLights.needsUpdate=P,C.pointLightShadows.needsUpdate=P,C.spotLights.needsUpdate=P,C.spotLightShadows.needsUpdate=P,C.rectAreaLights.needsUpdate=P,C.hemisphereLights.needsUpdate=P}function Tt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(C,P,X){let z=Ie.get(C);z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ie.get(C.texture).__webglTexture=P,Ie.get(C.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,P){let X=Ie.get(C);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(C,P=0,X=0){J=C,G=P,U=X;let z=null,K=!1,re=!1;if(C){let he=Ie.get(C);if(he.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(N.FRAMEBUFFER,he.__webglFramebuffer),Q.copy(C.viewport),q.copy(C.scissor),oe=C.scissorTest,xe.viewport(Q),xe.scissor(q),xe.setScissorTest(oe),k=-1;return}else if(he.__webglFramebuffer===void 0)Oe.setupRenderTarget(C);else if(he.__hasExternalTextures)Oe.rebindTextures(C,Ie.get(C.texture).__webglTexture,Ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let We=C.depthTexture;if(he.__boundDepthTexture!==We){if(We!==null&&Ie.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(C)}}let _e=C.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(re=!0);let Le=Ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Le[P])?z=Le[P][X]:z=Le[P],K=!0):C.samples>0&&Oe.useMultisampledRTT(C)===!1?z=Ie.get(C).__webglMultisampledFramebuffer:Array.isArray(Le)?z=Le[X]:z=Le,Q.copy(C.viewport),q.copy(C.scissor),oe=C.scissorTest}else Q.copy(be).multiplyScalar(ie).floor(),q.copy(Je).multiplyScalar(ie).floor(),oe=Qe;if(X!==0&&(z=O),xe.bindFramebuffer(N.FRAMEBUFFER,z)&&xe.drawBuffers(C,z),xe.viewport(Q),xe.scissor(q),xe.setScissorTest(oe),K){let he=Ie.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,he.__webglTexture,X)}else if(re){let he=P;for(let _e=0;_e<C.textures.length;_e++){let Le=Ie.get(C.textures[_e]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+_e,Le.__webglTexture,X,he)}}else if(C!==null&&X!==0){let he=Ie.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,he.__webglTexture,X)}k=-1};function fn(C){let P=Ie.get(C);return(P.__readFormat!==C.format||P.__readType!==C.type)&&(P.__readFormat=C.format,P.__readType=C.type,P.__formatReadable=ze.textureFormatReadable(C.format),P.__typeReadable=ze.textureTypeReadable(C.type)),P}this.readRenderTargetPixels=function(C,P,X,z,K,re,Me,he=0){if(!(C&&C.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e){xe.bindFramebuffer(N.FRAMEBUFFER,_e);try{let Le=C.textures[he],We=Le.format,$e=Le.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he);let Ee=fn(Le);if(Ee.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=C.width-z&&X>=0&&X<=C.height-K&&N.readPixels(P,X,z,K,ue.convert(We),ue.convert($e),re)}finally{let Le=J!==null?Ie.get(J).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(C,P,X,z,K,re,Me,he=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e)if(P>=0&&P<=C.width-z&&X>=0&&X<=C.height-K){xe.bindFramebuffer(N.FRAMEBUFFER,_e);let Le=C.textures[he],We=Le.format,$e=Le.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he);let Ee=fn(Le);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.bufferData(N.PIXEL_PACK_BUFFER,re.byteLength,N.STREAM_READ),N.readPixels(P,X,z,K,ue.convert(We),ue.convert($e),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Bt=J!==null?Ie.get(J).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,Bt);let Rt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _d(N,Rt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,re),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(et),N.deleteSync(Rt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,P=null,X=0){let z=Math.pow(2,-X),K=Math.floor(C.image.width*z),re=Math.floor(C.image.height*z),Me=P!==null?P.x:0,he=P!==null?P.y:0;Oe.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Me,he,K,re),xe.unbindTexture()},this.copyTextureToTexture=function(C,P,X=null,z=null,K=0,re=0){let Me,he,_e,Le,We,$e,Ee,et,Bt,Rt=C.isCompressedTexture?C.mipmaps[re]:C.image;if(X!==null)Me=X.max.x-X.min.x,he=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,Le=X.min.x,We=X.min.y,$e=X.isBox3?X.min.z:0;else{let je=Math.pow(2,-K);Me=Math.floor(Rt.width*je),he=Math.floor(Rt.height*je),C.isDataArrayTexture?_e=Rt.depth:C.isData3DTexture?_e=Math.floor(Rt.depth*je):_e=1,Le=0,We=0,$e=0}z!==null?(Ee=z.x,et=z.y,Bt=z.z):(Ee=0,et=0,Bt=0);let Dt=ue.convert(P.format),Jt=ue.convert(P.type),Re;P.isData3DTexture?(Oe.setTexture3D(P,0),Re=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Oe.setTexture2DArray(P,0),Re=N.TEXTURE_2D_ARRAY):(Oe.setTexture2D(P,0),Re=N.TEXTURE_2D),xe.activeTexture(N.TEXTURE0),xe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),xe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),xe.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let Vt=xe.getParameter(N.UNPACK_ROW_LENGTH),St=xe.getParameter(N.UNPACK_IMAGE_HEIGHT),Di=xe.getParameter(N.UNPACK_SKIP_PIXELS),an=xe.getParameter(N.UNPACK_SKIP_ROWS),Ge=xe.getParameter(N.UNPACK_SKIP_IMAGES);xe.pixelStorei(N.UNPACK_ROW_LENGTH,Rt.width),xe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt.height),xe.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),xe.pixelStorei(N.UNPACK_SKIP_ROWS,We),xe.pixelStorei(N.UNPACK_SKIP_IMAGES,$e);let dt=C.isDataArrayTexture||C.isData3DTexture,Xt=P.isDataArrayTexture||P.isData3DTexture;if(C.isDepthTexture){let je=Ie.get(C),Gt=Ie.get(P),Dn=Ie.get(je.__renderTarget),Ot=Ie.get(Gt.__renderTarget);xe.bindFramebuffer(N.READ_FRAMEBUFFER,Dn.__webglFramebuffer),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let ln=0;ln<_e;ln++)dt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(C).__webglTexture,K,$e+ln),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ie.get(P).__webglTexture,re,Bt+ln)),N.blitFramebuffer(Le,We,Le+Me,We+he,Ee,et,Ee+Me,et+he,N.DEPTH_BUFFER_BIT,N.NEAREST);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||Ie.has(C)){let je=Ie.get(C),Gt=Ie.get(P);xe.bindFramebuffer(N.READ_FRAMEBUFFER,I),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let Dn=0;Dn<_e;Dn++)dt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,je.__webglTexture,K,$e+Dn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,je.__webglTexture,K),Xt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,re,Bt+Dn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gt.__webglTexture,re),K!==0?N.blitFramebuffer(Le,We,Le+Me,We+he,Ee,et,Ee+Me,et+he,N.COLOR_BUFFER_BIT,N.NEAREST):Xt?N.copyTexSubImage3D(Re,re,Ee,et,Bt+Dn,Le,We,Me,he):N.copyTexSubImage2D(Re,re,Ee,et,Le,We,Me,he);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Xt?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Re,re,Ee,et,Bt,Me,he,_e,Dt,Jt,Rt.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(Re,re,Ee,et,Bt,Me,he,_e,Dt,Rt.data):N.texSubImage3D(Re,re,Ee,et,Bt,Me,he,_e,Dt,Jt,Rt):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,re,Ee,et,Me,he,Dt,Jt,Rt.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,re,Ee,et,Rt.width,Rt.height,Dt,Rt.data):N.texSubImage2D(N.TEXTURE_2D,re,Ee,et,Me,he,Dt,Jt,Rt);xe.pixelStorei(N.UNPACK_ROW_LENGTH,Vt),xe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St),xe.pixelStorei(N.UNPACK_SKIP_PIXELS,Di),xe.pixelStorei(N.UNPACK_SKIP_ROWS,an),xe.pixelStorei(N.UNPACK_SKIP_IMAGES,Ge),re===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(Re),xe.unbindTexture()},this.initRenderTarget=function(C){Ie.get(C).__webglFramebuffer===void 0&&Oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Oe.setTextureCube(C,0):C.isData3DTexture?Oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Oe.setTexture2DArray(C,0):Oe.setTexture2D(C,0),xe.unbindTexture()},this.resetState=function(){G=0,U=0,J=null,xe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Fn=9742777,Kn=1582644,Nn=857377,e_=15661052,t_=1208955;function Hh(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=new tn(t);return n.colorSpace=vt,n.anisotropy=4,n}function sp(){let i=[],e=[],t=[],n=[],s=new ge;function r(h,u,f,p,d,g){let A=i.length/3;i.push(...h,...u,...f,...p),n.push(A,A+1,A+2,A,A+2,A+3),s.set(d);for(let m=0;m<4;m++)e.push(s.r,s.g,s.b);if(g===void 0)for(let m=0;m<4;m++)t.push(.75,.041);else{let[m,v,E,_]=g;t.push(m,v,m+E,v,m+E,v+_,m,v+_)}}function o(h,u,f,p,d,g,A){let m=h-p/2,v=h+p/2,E=u-d/2,_=u+d/2,M=f-g/2,S=f+g/2,x=[m,E,M],y=[v,E,M],B=[v,_,M],b=[m,_,M],R=[m,E,S],F=[v,E,S],O=[v,_,S],I=[m,_,S];r(y,x,b,B,A),r(R,F,O,I,A),r(x,R,I,b,A),r(F,y,B,O,A),r(b,I,O,B,A),r(R,x,y,F,A)}function a(h,u,f,p,d=f,g=6){let A=new D().subVectors(new D(...u),new D(...h)).normalize(),m=new D(0,1,0);Math.abs(A.y)>.96&&m.set(1,0,0),m.cross(A).normalize();let v=new D().crossVectors(A,m),E,_,M=(S,x,y,B)=>[S[0]+x*(y*m.x+B*v.x),S[1]+x*(y*m.y+B*v.y),S[2]+x*(y*m.z+B*v.z)];for(let S=0;S<=g;S++){let x=Math.PI*2*S/g,y=Math.cos(x),B=Math.sin(x),b=M(h,f,y,B),R=M(u,d,y,B);S&&r(E,b,R,_,p),E=b,_=R}}function l(h,u,f,p,d,g,A){let m=Math.cos(g)*p/2,v=Math.sin(g)*p/2,E=u+d/2,_=u-d/2;r([h+m,_,f-v],[h-m,_,f+v],[h-m,E,f+v],[h+m,E,f-v],16777215,A)}function c(){let h=new st;return h.setAttribute("position",new nt(i,3)),h.setAttribute("color",new nt(e,3)),h.setAttribute("uv",new nt(t,2)),h.setIndex(n),h.computeVertexNormals(),h}return{quad:r,box:o,bar:a,panel:l,finish:c}}function n_(){let i=Hh(1024,512),e=i.image.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,1024,512);let t=["SKI TEAM","RACE SERVICE","STREFA MEDIÓW","ZAWODNICY","SLATNAR","WORLD RACE","FLIGHT ELITE"],n=["#0f4264","#0b6066","#143444","#0b6066","#ffcc1a","#db3b33","#1668ae"];for(let[s,r]of t.entries())e.save(),e.translate(s%2*512,(s>>1)*128),e.fillStyle=n[s],e.fillRect(0,0,512,128),e.fillStyle=s===4?"#152744":"#f6fcff",e.font="italic 900 66px Arial, sans-serif",e.textAlign="center",e.fillText(r,255,86,430),e.restore();return e.fillStyle="#15394b",e.fillRect(512,384,512,80),e.fillStyle="white",e.textAlign="center",e.font="italic 900 46px Arial, sans-serif",e.fillText("TV    /    FOTO",637,441,208),e.fillText("SERWIS",895,441,209),i.needsUpdate=!0,i}var Vh=i=>[i%2*.5+.01,.75-(i>>1)*.25+.015,.48,.22];function i_(){let{quad:i,box:e,bar:t,panel:n,finish:s}=sp(),r=sp();function o(d,g,A,m){let v=d-1.54,E=d+1.54,_=8.23,M=10.55,S=2.39;for(let O of[v+.08,E-.08])for(let I of[_+.1,M-.1])t([O,0,I],[O,S,I],.031,Fn),e(O,.057,I,.15,.114,.15,Kn),t([O,1.94,I],[O+Math.sign(d-O)*.55,S,I],.021,Fn);let x=[v,S,_],y=[E,S,_],B=[E,S,M],b=[v,S,M],R=[d-.42,3.06,9.39],F=[d+.42,3.06,9.39];i(x,R,F,y,g),i(y,F,[d+.42,3.06,9.4],B,g),i(B,F,R,b,g),i(b,R,[d-.42,3.06,9.38],x,g);for(let[O,I]of[[x,R],[b,R],[y,F],[B,F],[R,F]])t(O,I,.017,A);e(d,S-.137,_,3.08,.274,.028,g),e(d,S-.27,_,3.08,.036,.035,A),n(d,S-.129,_-.016,1.48,.232,0,Vh(m));for(let O of[v,E])e(O,S-.133,9.39,.017,.266,2.32,g);e(d,1.17,10.48,2.91,2.34,.04,g),e(d,1.29,10.454,2.92,.1,.02,A),e(d,.025,9.42,3.03,.05,2.18,Kn)}o(-6.42,1000036,15282506,0),o(-3.29,745574,7794126,1);for(let d of[-7.64,-6.22])e(d,.62,8.85,.052,1.16,.06,Fn),e(d,.104,8.85,.07,.07,.58,Fn);for(let d of[.22,1.12])e(-6.93,d,8.81,1.55,.085,.064,Kn);for(let d=0;d<6;d++){let g=-7.48+d*.215,A=8.9,m=[16763930,14367539,1468590][d>>1],v=2.04+.045*(d>>1);e(g,v/2+.065,A,.116,v-.03,.025,m),e(g,.61,A-.019,.081,.19,.031,Nn),e(g,.69,A-.044,.088,.07,.063,Fn),e(g,1.28,A-.017,.116,.05,.009,e_),i([g+.058,v+.05,A],[g-.058,v+.05,A],[g-.044,v+.176,A-.065],[g+.044,v+.176,A-.065],m);let[E,_,M,S]=Vh(4+(d>>1)),x=A-.015;i([g-.056,1.42,x],[g-.056,v,x],[g+.056,v,x],[g+.056,1.42,x],16777215,[E,_,M,S])}for(let d of[-5.98,-5.24])e(d,.23,8.95,.043,.4,.32,Kn);for(let d=0;d<3;d++)e(-5.61,.44,8.78+d*.145,1.03,.04,.135,11961177);for(let[d,g,A,m]of[[-5.64,.46,8.94,2377832],[-4.32,.05,8.69,12004680]]){t([d-.295,g+.16,A],[d+.295,g+.16,A],.16,m,.16,10);for(let v of[-1,1]){let E=d+v*.17;t([E-.024,g+.16,A],[E+.024,g+.16,A],.164,Nn,.164,10),e(d+v*.302,g+.16,A,.037,.254,.266,Nn),t([E,g+.3,A],[d+v*.08,g+.42,A],.015,Nn)}t([d-.08,g+.42,A],[d+.08,g+.42,A],.019,Nn)}for(let d of[-4.25,-2.14])for(let g of[9.18,9.72])t([d,.05,g],[d,.88,g],.028,Fn);e(-3.21,.88,9.45,2.5,.09,.63,Nn);for(let d of[-4.16,-2.5])e(d,1.02,9.32,.14,.19,.22,14565957);e(-3.33,1.14,9.32,2.65,.035,.114,16763682);for(let d of[-1,1]){let g=d<0?-7.53:6.93;for(let A=0;A<3;A++){let m=2.44+A*1.72;t([g,0,m],[g,1.04,m],.035,Fn),e(g,.037,m,.46,.074,.086,Kn),A<2&&(t([g,1.04,m],[g,1.04,m+1.72],.038,Fn),e(g,.59,m+.86,.026,.79,1.69,d<0?t_:Kn),n(g-d*.018,.62,m+.86,1.44,.32,d*Math.PI/2,A===0?Vh(d<0?3:2):[d<0?.77:.52,.103,.21,.122]),e(g,.235,m+.86,.034,.054,1.69,7660234))}for(let A=0;A<2;A++){let m;for(let v=0;v<=12;v++){let E=[g+d*(.29+.048*Math.sin(v+A*2)),.019,2.24+v*.384];m&&t(m,E,.016,A?Nn:3754071),m=E}}}let a=-7.55,l=6.62;for(let d=0;d<3;d++){let g=Math.cos(2.094*d)*.4,A=Math.sin(2.094*d)*.4;t([a+g,.01,l+A],[a,1.36,l],.017,Fn,.033),t([a,.39,l],[a+.68*g,.44,l+.68*A],.012,Nn)}t([a,.34,l],[a,1.42,l],.027,Nn),e(a,1.45,l,.18,.12,.19,Kn),e(a,1.6,l,.23,.21,.24,Nn),e(a,1.729,l,.057,.048,.045,16721475);let c=(d,g=1.6)=>[a+d*.8,g,l-d*.6];t(c(.06),c(.34),.081,Kn,.097,12),t(c(.21),c(.228),.097,14042166,.097,12),t(c(.32),c(.42),.096,Nn,.111,12),t(c(.386),c(.389),.09,3433616,.001,12),t(c(-.09,1.53),c(-.38,1.32),.02,Kn);for(let d=0;d<2;d++){let g=A=>[-7.44+.19*Math.cos(A*Math.PI/8),.023+d*.031,1.96+.23*Math.sin(A*Math.PI/8)];for(let A=0;A<16;A++)t(g(A),g(A+1),.017,Nn)}function h(d,g,A){let m=A?1.31:1.75,v=m/2;e(d,.06,g,A?.42:.84,.12,A?.84:.42,Kn),t([d,0,g],[d,1.56,g],.056,Fn),e(d,1.52,g,A?.112:m+.08,v+.083,A?m+.08:.112,Nn),r.panel(d-(A?.058:0),1.52,g-(A?0:.058),m,v,A?Math.PI/2:0,[0,0,1,1])}h(-2.85,8.44,!1),h(6.98,5.38,!0);let u=6.86,f=6.58,p=(d,g,A,m,v=A)=>t([u,d,f],[u,g,f],A,m,v,14);p(0,.1,.28,Nn),p(.1,.67,.233,Fn,.194),p(.67,.75,.19,Kn,.061),p(.74,1.63,.045,Fn),p(1.63,1.68,.176,Kn),p(1.68,1.96,.122,16744496);for(let d=0;d<12;d++){let g=u+.15*Math.cos(d*.524),A=f+.15*Math.sin(d*.524);t([g,1.68,A],[g,1.96,A],.008,Fn)}return p(1.96,2.08,.366,Fn,.078),p(2.08,2.11,.082,Kn,.001),{kit:s(),screens:r.finish()}}function s_(){let i=Hh(512,256),e=i.image.getContext("2d"),t,n=[];function s(r,o){let a=Math.min(r?.length??0,3),l=o===t&&n.length===a;for(let h=0;h<a;h++){let u=r[h],f=n[h]??(n[h]={});(f.place!==u.place||f.name!==u.name||f.points!==u.points||f.country!==u.country)&&(l=!1,f.place=u.place,f.name=u.name,f.points=u.points,f.country=u.country)}if(l)return;t=o,n.length=a;let c=n.map(({name:h,country:u,points:f,place:p},d)=>[String(p??d+1),String(h??""),String(u??""),Number.isFinite(f)?f.toFixed(1).replace(".",","):"–"]);e.fillStyle="#061627",e.fillRect(0,0,512,256),e.fillStyle="#0d565e",e.fillRect(0,0,512,60),e.fillStyle="#78f5d6",e.fillRect(0,57,512,3),e.font="900 31px Arial, sans-serif",e.textAlign="left",e.fillStyle="#fff",e.fillText(o?"KLASYFIKACJA":"TRENING",15,42),e.fillStyle="#78f5d6",e.fillText("SKOKI 2027",305,42),c.length||(e.font="italic 900 48px Arial, sans-serif",e.fillStyle="#fff",e.textAlign="center",e.fillText("SKI JUMPING",256,160),e.fillStyle="#78f5d6",e.font="700 25px Arial, sans-serif",e.fillText("STREFA WYNIKÓW",256,207));for(let[h,[u,f,p,d]]of c.entries()){let g=65+h*63;e.fillStyle=h?"#11283b":"#165057",e.fillRect(0,g,512,58),e.font="bold 30px Arial, sans-serif",e.textAlign="left",e.fillStyle="#7bfce0",e.fillText(u,15,g+39,37),e.fillText(p,60,g+39,70),e.fillStyle="#fff",e.fillText(f,147,g+39,236),e.textAlign="right",e.fillText(d,495,g+39,97)}i.needsUpdate=!0}return{map:i,refresh:s}}function r_(){let i=Hh(64,64),e=i.image.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);t.addColorStop(0,"#eef7ff"),t.addColorStop(.52,"#d7eaff70"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new hn(new Vn(1,1),new en({map:i,transparent:!0,opacity:.125,depthWrite:!1,side:wt}),9);n.material.forceSinglePass=!0;let s=new Et;function r(o){for(let a=0;a<n.count;a++){let l=(o*.52+a/n.count)%1;s.position.set(6.86-.24*l+.046*Math.sin(a+o*3),2.13+.84*l,6.58+.03*Math.cos(o*2+a)),s.rotation.set(0,a*1.95,o+a),s.scale.setScalar(.78*Math.sqrt(l)*(1-l**4)),s.updateMatrix(),n.setMatrixAt(a,s.matrix)}n.instanceMatrix.needsUpdate=!0}return r(0),n.computeBoundingSphere(),n.boundingSphere.radius+=1,{steam:n,rise:r}}function rp(i){let e=new Qn,{kit:t,screens:n}=i_(),s=s_(),{steam:r,rise:o}=r_(),a=new At(t,new bt({vertexColors:!0,map:n_(),side:wt,roughness:.71,metalness:.1}));a.castShadow=a.receiveShadow=!0;let l=new At(n,new en({map:s.map,toneMapped:!1}));return e.add(a,l,r),e.visible=!1,i.add(e),{update(c,h,u,f,p){if(e.visible=!!c,!c)return;let{x:d,y:g,z:A,prop:m}=c;e.position.set(d,g-.09,A),e.scale.setScalar(m),s.refresh(h,p),r.visible=!f,f||o(u)},dispose(){i.remove(e);for(let c of e.children)c.geometry.dispose(),c.material.map.dispose(),c.material.dispose();r.dispose()}}}var bi=1516345,Ut=923429,Ii=2503492,Is=3425105,Ts=16120046,Wh=12176340,_o=593172,ma=15216436,cp=1204385,o_={POL:13441341,AUT:15543623,GER:3161424,NOR:12067909,FIN:2385577,SLO:6860090,JPN:15790581,SUI:14096424,ITA:1794236,FRA:2312334,KAZ:38589,USA:2505832,EST:2390476,CZE:1984918,CAN:12328774,UKR:1339062},a_={tv:1531809,press:13451790,reporter:2323333},l_={tv:"TV",press:"FOTO",reporter:"MEDIA"},c_=[15051662,13733223,15775641,11367764,14851454],vo=50,Ti=[-1,1],op=new D(0,1,0),ap=(i,e)=>Math.max(-e,Math.min(e,i));function h_(i){let e=[],t=[],n=[],s=new ge;function r(u,f,p){e.push(u,f,p),t.push(s.r,s.g,s.b)}function o(u,f,p,d,g,A=12){s.setHex(u);for(let m=0;m<g.length;m++){let[v,E,_=E,M=0,S=0]=g[m],x=e.length/3;for(let y=0;y<A;y++){let B=y*2*Math.PI/A;if(r(f+S+Math.sin(B)*E,p+v,d+Math.cos(B)*_+M),m){let b=x+y,R=x+(y+1)%A;n.push(b-A,R-A,b,R-A,R,b)}}}}function a(u,f,p,d,g,A,m,v=9){o(u,f,p,d,[[-A,0],[-.76*A,.67*g,.67*m],[0,g,m],[.76*A,.67*g,.67*m],[A,0]],v)}function l(u,f,p,d,g,A,m,v=0){s.setHex(u);let E=[];for(let _=0;_<8;_++){let M=_&1?g/2:-g/2,S=_&2?A/2:-A/2;E.push([f+M*Math.cos(v)-S*Math.sin(v),p+M*Math.sin(v)+S*Math.cos(v),d+(_&4?m:-m)/2])}for(let _ of[[4,5,7,6],[1,0,2,3],[0,4,6,2],[5,1,3,7],[6,7,3,2],[0,1,5,4]]){let M=e.length/3;for(let S of _)r(...E[S]);n.push(M,M+1,M+2,M,M+2,M+3)}}function c(u,f,p,d,g,A){let m=e.length/3;o(u,0,0,0,[[-A/2,0],[-A/2,g],[A/2,g],[A/2,0]],14);for(let v=m*3;v<e.length;v+=3){let E=e[v+1];e[v]+=f,e[v+1]=p-e[v+2],e[v+2]=d+E}}i({shell:o,oval:a,box:l,lens:c});let h=new st;return h.setAttribute("position",new nt(e,3)),h.setAttribute("color",new nt(t,3)),h.setIndex(n),h.computeVertexNormals(),h}function u_({shell:i,box:e}){for(let t of Ti){let n=t*.166,s=t*.094;i(Ii,n,0,s,[[0,0],[.008,.084,.162,.047],[.048,.084,.162,.047],[.081,.08,.157,.046],[.116,.076,.124,.026],[.16,.077,.089],[.19,.079,.084]],10),i(Ut,n,0,s,[[.012,.086,.165,.047],[.035,.086,.165,.047]],10),e(Wh,n,.114,s+.12,.097,.012,.018),e(bi,n,.139,s+.101,.11,.016,.018),i(bi,n,0,s,[[.122,.086,.095],[.163,.098,.104],[.205,.09,.092],[.24,.097,.105],[.38,.086,.096,.023],[.46,.079,.1,.047],[.49,.088,.103,.059],[.515,.084,.102,.056],[.59,.094,.12,.031,-t*.024],[.742,.107,.123,-s*.72,-t*.047],[.825,.091,.119,-s,-t*.062],[.899,.068,.116,-s,-t*.061]],10),e(Ii,n+t*.096,.669,s*.6,.036,.152,.147),e(Is,n+t*.109,.728,s*.6,.022,.023,.155)}i(bi,0,0,0,[[.74,0],[.815,.228,.159],[.89,.215,.154]])}function f_({shell:i}){i(16777215,0,0,0,[[.764,0],[.776,.237,.179],[.848,.246,.18],[.866,.229,.169],[.89,.24,.18],[.957,.238,.174],[.973,.226,.166],[1,.23,.17],[1.09,.219,.164],[1.102,.213,.16],[1.158,.23,.167],[1.218,.239,.175],[1.227,.231,.166],[1.286,.249,.177],[1.365,.254,.166],[1.402,.229,.156],[1.443,.157,.117],[1.453,0]],16),i(14869740,0,0,-.074,[[1.31,0],[1.378,.206,.16],[1.45,.194,.154],[1.49,.157,.118],[1.498,0]])}function d_({box:i,shell:e}){e(Ii,0,0,0,[[1.393,.087,.098],[1.551,.063,.071],[1.56,0]]),e(Ut,0,0,0,[[1.362,.158,.147],[1.465,.143,.152],[1.486,.138,.145],[1.49,0]]),i(bi,0,1.103,.173,.018,.653,.012),i(Wh,0,1.078,.181,.004,.604,.003),i(Ts,0,1.346,.184,.011,.036,.006);for(let t of Ti)i(Ut,.132*t,.939,.15,.019,.196,.03,-.39*t),i(Ts,.108*t,1.317,.16,.108,.028,.021),i(bi,.061*t,1.261,.182,.014,.338,.008,-t*.322),i(Wh,.066*t,1.261,.188,.003,.328,.003,-t*.322);i(bi,0,1.079,.193,.109,.137,.011),i(Ts,0,1.083,.201,.096,.119,.006),i(cp,0,1.127,.207,.094,.028,.006),i(Is,-.019,1.073,.207,.038,.045,.006);for(let t=0;t<3;t++)i(Ii,.021,1.085-t*.011,.209,.034,.005,.004);i(ma,0,1.035,.207,.094,.017,.006)}function p_({shell:i,oval:e}){i(16775924,0,0,0,[[-.128,0,0,.057],[-.112,.061,.071,.043],[-.065,.086,.088,.031],[-.011,.095,.104,.015],[.041,.091,.11,.005],[.095,.079,.095],[.131,0]],14),e(16572883,0,-.025,.118,.016,.032,.023);for(let t of Ti)e(16374475,t*.091,-.019,0,.015,.029,.017,7)}function A_({oval:i,box:e,shell:t}){for(let n of Ti)i(2891548,n*.037,.013,.11,.017,.005,.004,7),i(15922423,n*.037,.009,.111,.015,.007,.004,8),i(3824244,n*.037,.009,.113,.008,.0065,.004,7),i(1316894,n*.037,.009,.114,.0045,.0045,.003,6),i(16777215,n*.037+n*.003,.011,.1155,.0022,.0022,.0018,6),e(4074020,n*.037,.025,.109,.039,.0055,.007,-.1*n);i(12152418,0,-.065,.118,.024,.005,.004,7),i(12876654,0,-.071,.118,.022,.0055,.004,7),i(7091502,0,-.068,.12,.021,.0018,.003,7),t(bi,0,0,-.009,[[.042,.109,.128],[.094,.109,.123],[.14,.095,.108],[.168,.065,.073,-.015],[.185,0,0,-.023]]),t(Ut,0,0,-.009,[[.032,.11,.128],[.039,.113,.132],[.088,.111,.13],[.091,.108,.126]]),i(3746859,0,-.013,-.051,.095,.082,.062,10);for(let n of Ti)i(3746859,n*.089,.013,.024,.012,.042,.037,8);t(4675180,0,0,-.009,[[.089,.112,.129],[.098,.111,.126]]),e(Ts,0,.062,.124,.052,.026,.004),e(Ut,0,.062,.127,.031,.011,.002)}function m_({oval:i,box:e}){for(let t of Ti)i(Ut,t*.116,0,0,.034,.073,.06),i(Is,t*.14,0,0,.015,.047,.045),e(Ii,t*.115,.059,0,.016,.13,.021),e(Ii,t*.084,.151,0,.015,.106,.022,t*.69);e(Ii,0,.19,0,.116,.017,.022),e(Ut,-.122,-.04,.08,.007,.008,.17),e(Ut,-.091,-.04,.16,.068,.007,.008),i(_o,-.054,-.04,.16,.021,.015,.016)}function lp(i){return({box:e,lens:t,oval:n})=>{let s=i?.242:.144;if(i){e(Ut,0,0,-.04,.174,.165,.465),e(Ii,0,.007,-.24,.19,.153,.106),e(Ut,0,.132,-.003,.036,.022,.23);for(let r of Ti)e(Ut,0,.109,r*.101,.036,.051,.03);e(Ut,.098,.069,.023,.142,.058,.147),e(Ut,-.094,-.008,-.035,.026,.105,.174),e(4225425,-.111,-.008,-.035,.012,.095,.163),e(ma,-.061,.099,.149,.044,.023,.025),t(Is,-.061,.138,.178,.033,.184),n(5264996,-.061,.138,.263,.041,.039,.078),e(Is,0,0,.209,.154,.115,.06),e(_o,.11,0,.153,.055,.104,.089)}else e(Ut,0,0,.063,.193,.134,.109),e(Ut,0,.081,.066,.102,.045,.071),e(Ut,0,.137,.066,.037,.106,.053),e(Ii,0,.186,.067,.095,.051,.109),e(Ts,0,.184,.123,.084,.039,.012),t(Ut,0,0,.129,.072,.054);t(i?Is:Ts,0,0,s+.125,.064,.26);for(let r of[.022,.093,.198])t(Ut,0,0,s+r,.067,.036);t(ma,0,0,s+.241,.076,.016),t(_o,0,0,s+.301,.086,.112),t(3495040,0,0,s+.359,.077,.007),t(1253945,0,0,s+.364,.055,.006),t(8767182,-.024,.028,s+.369,.014,.004)}}function g_(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.14,"#dcfaff"),t.addColorStop(.32,"#b9dfff77"),t.addColorStop(1,"#73bcff00"),e.fillStyle=t,e.fillRect(0,0,64,64),new tn(i)}function x_(i){let e=document.createElement("canvas");e.width=1024,e.height=1024;let t=e.getContext("2d"),n=new tn(e);n.colorSpace=vt;let s=new nt(new Float32Array(vo*12),3).setUsage(ss),r=[],o=[],a=[];for(let u=0;u<vo;u++){let f=u%4/4,p=1-(u>>2)/16,d=u*4;r.push(f,p-1/16,f+1/4,p-1/16,f+1/4,p,f,p),o.push(d,d+1,d+2,d,d+2,d+3)}let l=new st().setAttribute("position",s).setAttribute("uv",new nt(r,2));l.setIndex(o);let c=new At(l,new bt({map:n,roughness:.88}));c.frustumCulled=c.visible=!1,i.add(c);let h=new D;return{add(u,f,p){let d=l_[f.role]||f.name||f.country||"TEAM";if(a[u]!==d){a[u]=d;let g=u%4*256,A=(u>>2)*64;t.fillStyle="#102236",t.fillRect(g,A,256,64),t.fillStyle="#f9ffff",t.textAlign="center",t.font="bold 48px sans-serif",t.fillText(String(d).toUpperCase(),g+128,A+49,229),n.needsUpdate=!0}for(let g=0;g<4;g++)h.set(g===0||g===3?-.104:.104,g<2?1.18:1.232,.196).applyMatrix4(p),s.setXYZ(4*u+g,h.x,h.y,h.z)},finish(u){c.visible=u>0,l.setDrawRange(0,u*6),u&&oc(s,u*4)},dispose(){c.removeFromParent(),l.dispose(),c.material.dispose(),n.dispose()}}}function hp(i){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,"#1b314f77"),n.addColorStop(.5,"#23375333"),n.addColorStop(1,"#23375300"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new hn(new Vn(1.05,.72).rotateX(-Math.PI/2),new en({map:new tn(e),transparent:!0,depthWrite:!1}),vo+5);s.visible=s.frustumCulled=!1,s.instanceMatrix.setUsage(ss),i.add(s);let r=new Te;function o(Be){r.makeRotationY(-Be.yaw).setPosition(Be.x,Be.y+.014,Be.z),s.setMatrixAt(s.count++,r)}let a=new bt({vertexColors:!0,roughness:.89}),l=new bt({vertexColors:!0,roughness:.32,metalness:.24}),c=[],h=new ge,u=x_(i);function f(Be,qe=1,gt=a){let rt=new hn(h_(Be),gt,vo*qe);return rt.castShadow=rt.receiveShadow=!0,rt.frustumCulled=rt.visible=!1,rt.instanceMatrix.setUsage(ss),i.add(rt),c.push(rt),(Yt,zt)=>{zt!==void 0&&rt.setColorAt(rt.count,h.setHex(zt)),rt.setMatrixAt(rt.count++,Yt)}}let p=f(u_),d=f(f_),g=f(d_),A=f(({shell:Be})=>{Be(16777215,0,0,0,[[.764,0],[.782,.237,.179],[1.098,.214,.16],[1.36,.259,.173],[1.443,.157,.117],[1.453,0]],8)}),m=f(({shell:Be,box:qe})=>{for(let gt of Ti)Be(bi,.153*gt,0,.086*gt,[[.012,.086,.165,.047],[.116,.081,.109],[.49,.088,.103,.059],[.82,.096,.123,-.086*gt,-gt*.05]],6);Be(Ut,0,0,0,[[1.389,.145,.134],[1.49,.137,.139],[1.49,0]],7),Be(13144430,0,0,.026,[[1.476,.063,.071,.044],[1.59,.099,.108],[1.65,.095,.104]],7),Be(bi,0,0,.016,[[1.629,.109,.13],[1.701,.109,.118],[1.781,.035,.038],[1.782,0]],7),qe(Ts,0,1.311,.16,.286,.031,.023),qe(bi,0,1.109,.174,.102,.127,.013)}),v=f(({box:Be})=>{Be(Ut,0,0,.07,.186,.155,.299),Be(_o,0,0,.353,.128,.134,.305),Be(4284035,0,0,.511,.117,.121,.023)}),E=f(({shell:Be})=>Be(16777215,0,0,0,[[-.196,0],[0,.089],[.93,.078],[1.159,.032],[1.16,0]],6),4),_=f(({oval:Be})=>Be(Ut,0,0,0,.052,.098,.042,6),2),M=f(p_),S=f(A_),x=f(m_),y=f(({box:Be,lens:qe})=>{for(let gt of Ti)Be(Ut,.091*gt,.008,.057,.009,.013,.126),qe(Ut,gt*.044,.008,.115,.039,.013),qe(3499396,gt*.044,.008,.125,.032,.006),Be(7840955,gt*.044,.021,.129,.054,.005,.002);Be(Ut,0,.013,.118,.023,.009,.011)},1,l),B=f(lp(!0),1,l),b=f(lp(!1),1,l),R=f(({shell:Be})=>Be(16777215,0,0,0,[[-.18,0],[-.12,.079],[.12,.092],[.21,.087],[.24,.081],[.46,.092],[.51,.086],[.72,.085],[.79,.079],[.93,.079],[1.09,.065],[1.17,0]],10),4),F=f(({oval:Be,box:qe})=>{Be(Ut,0,0,0,.052,.098,.042),Be(Ii,.041,-.014,.016,.024,.044,.024),qe(Is,0,-.045,.027,.077,.022,.016)},2),O=f(({oval:Be,box:qe,shell:gt})=>{gt(_o,0,0,0,[[-.127,.016],[.132,.016]],8),qe(ma,0,.123,0,.084,.071,.085),qe(Ts,0,.125,.043,.061,.024,.006),Be(Ut,0,.203,0,.054,.072,.054)}),I=f(({box:Be})=>{Be(_o,0,.028,0,.078,.147,.05),Be(Ut,.023,.153,0,.01,.124,.01),Be(8829887,0,.061,.027,.058,.033,.005),Be(ma,0,.088,.027,.019,.008,.005)}),V=new ai({map:g_(),blending:gn,depthWrite:!1,toneMapped:!1}),G=[],U=new Et,J=new Et,k=new Te,Y=new Te,Q=new Te,q=new D,oe=new D,W=new Te,ne=new D,le=new D,Se=new D,ie=new D,we=new D,de=new D,be=new D,Je=Array.from({length:vo},()=>({left:new D,right:new D}));function Qe(Be,qe,gt,rt){ie.subVectors(qe,Be),J.position.copy(Be),J.scale.set(1,ie.length(),1),J.quaternion.setFromUnitVectors(op,ie.normalize()),J.updateMatrix(),(rt?E:R)(k.multiplyMatrices(U.matrix,J.matrix),gt)}function Ve(Be,qe,gt,rt,Yt=0,zt=0,jt=0){return J.position.set(qe,gt,rt),J.rotation.set(zt,Yt,jt,"YXZ"),J.scale.setScalar(1),J.updateMatrix(),Be.multiplyMatrices(U.matrix,J.matrix)}function kt(Be,qe,gt,rt,Yt=[]){s.count=0;for(let He of Yt)o(He);for(let He of c)He.count=0;for(let He of G)He.visible=!1;let zt=0,jt=0,N=11*(rt?.projectionMatrix?.elements[5]||2),on=Math.min(Be.length,vo);for(let He=0;He<on;He++){let ze=Be[He],xe=Number.isFinite(ze.seed)?ze.seed:He,lt=xe*2.39,Ie=gt?0:qe;o(ze);let Oe=ze.role==="tv",T=ze.role==="press",w=Oe||T,H=ze.role==="coach",ae=ze.role==="reporter",Z=ze.action,fe=a_[ze.role]||o_[ze.country]||(H?cp:Is),ve=1+.044*Math.sin(lt),ee=Math.sin(Ie*2.6+lt),j=Math.sin(Ie*8+lt),Ae=Z==="cheer"?.015*j:.006*ee,L=Je[He],te=Ie-L.t,$=L.seed===xe&&L.role===ze.role&&te>0&&te<.2&&!gt&&Z!=="highfive"?1-Math.exp(-te*20):1;L.t=Ie,L.seed=xe,L.role=ze.role,U.position.set(ze.x,ze.y,ze.z),U.rotation.y=Math.PI/2-ze.yaw,U.scale.set(1+.066*Math.cos(lt),ve,1);let ce=!!rt&&U.position.distanceToSquared(rt.position)>(N+(L.far?-1:1))**2;L.far=ce,U.updateMatrix(),ce?m(U.matrix):p(U.matrix),U.position.y+=Ae,U.updateMatrix(),ce?A(U.matrix,fe):(d(U.matrix,fe),g(U.matrix),u.add(jt++,ze,U.matrix)),W.copy(U.matrix).invert(),ze.target?oe.fromArray(ze.target).applyMatrix4(W):oe.set(0,1.56,3),q.copy(oe),q.y-=1.597,q.z-=.026;let ue=ap(Math.atan2(q.x,q.z),w?.81:.91)+.034*Math.sin(lt+Ie*1.52),pe=ap(-Math.atan2(q.y,Math.hypot(q.z,q.x)),.39)+(Z==="concern"?.175:Z==="cheer"?-.12:Z==="talk"?.076*j:.021*ee),Fe=Z==="concern"?.116:.02*Math.sin(Ie*1.37+lt);if(Ve(Y,0,1.597,.026,ue,pe,Fe),ce||(M(Y,c_[Math.abs(Math.floor(xe))%5]),S(Y),!w&&!ae&&Math.cos(lt)>.26&&y(Y),(Oe||H||ze.role==="staff")&&x(Y)),w&&(Q.makeTranslation(Oe?-.181:0,Oe?-.047:0,Oe?.05:.151).premultiply(Y),(ce?v:Oe?B:b)(Q),T&&!gt&&Z==="flash")){let se=((Ie+lt*.517)%1.91+1.91)%1.91;if(se>=0&&se<.127){if(!G[zt]){let ke=new xi(V);i.add(ke),G.push(ke)}let De=G[zt++];De.visible=!0,De.position.set(0,.186,.155).applyMatrix4(Q),De.scale.setScalar(.095+.81*Math.sin(se*Math.PI/.127)**2)}}let Ze=oe.x>.04?1:-1;for(let se of Ti){let De=Z==="highfive"&&se===Ze,ke=ae&&se===-1,me=(H||ze.role==="staff")&&Z==="radio"&&se===-1;if(ne.set(se*.225,1.352,0),w)be.set(se*(Oe?.074:.079),se<0?-.042:-.079,se<0?Oe?.179:.053:.269),de.copy(be).applyMatrix4(Q).applyMatrix4(W);else if(ke){let Rn=Z==="interview";de.set(-.159,Rn?1.29:1.227,Rn?.525:.285)}else me?de.set(-.143,1.397,.192):De?de.set(se*.16,1.32,.439).lerp(oe,ze.greeting??1):Z==="clap"?de.set(se*(.055+.112*(1+Math.cos(Ie*17+lt))),1.32+se*.019+.022*j,.439):Z==="cheer"?de.set(se*(.493+.064*ee),1.843+.085*j,.155):Z==="concern"?de.set(se*.065,1.367,.312):Z==="talk"&&se===1?de.set(.265+.086*ee,1.199+.082*j,.425):Z==="console"&&se===Ze?de.set(se*.143,1.35+.026*j,.561):de.set(se*(.267+.015*ee),.802+se*.014,.117+se*.019*ee);ie.subVectors(de,ne).clampLength(.11,.681),de.addVectors(ne,ie);let ft=se===1?L.right:L.left;de.copy(ft.lerp(de,$)),ie.subVectors(de,ne);let ot=ie.length();ie.normalize(),we.set(se*.45,-1,-.41),we.addScaledVector(ie,-we.dot(ie)).normalize(),le.copy(ne).addScaledVector(ie,ot*.463).addScaledVector(we,Math.sqrt(Math.max(5e-4,.323**2-(ot*.463)**2))),Se.copy(de).lerp(le,.18),Qe(ne,le,fe,ce),Qe(le,Se,fe,ce),De||me||ke||w||Z==="clap"||Z==="concern"?Ve(k,de.x,de.y,de.z,De?0:se*1.38,De?-.06:.2):(J.position.copy(de),J.scale.setScalar(1),J.quaternion.setFromUnitVectors(op,ie.subVectors(de,le).normalize()),J.updateMatrix(),k.multiplyMatrices(U.matrix,J.matrix)),(ce?_:F)(k),ke&&O(Ve(k,de.x,de.y,de.z,0,Z==="interview"?.79:.192)),me&&I(Ve(k,de.x,de.y,de.z,0,.198))}!ce&&(H||ze.role==="staff")&&Z!=="radio"&&I(Ve(k,-.241,.924,.073,0,.081))}s.visible=s.count>0,s.visible&&oc(s.instanceMatrix,s.count),u.finish(jt);for(let He of c)He.visible=He.count>0,He.visible&&(oc(He.instanceMatrix,He.count),He.instanceColor&&oc(He.instanceColor,He.count))}function Qt(){s.removeFromParent(),s.geometry.dispose(),s.material.map.dispose(),s.material.dispose(),s.dispose();for(let Be of c)Be.removeFromParent(),Be.geometry.dispose(),Be.dispose();for(let Be of G)Be.removeFromParent();u.dispose(),V.map.dispose(),V.dispose(),a.dispose(),l.dispose()}return{update:kt,dispose:Qt}}function oc(i,e){i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0}function up(i){let e=i.getExtension("EXT_disjoint_timer_query_webgl2"),t=[],n=null,s=0,r=0,o=0,a=0,l=0,c=0;function h(){for(let d of t)i.deleteQuery(d);t.length=0,s=r=a=l=o=c=0}function u(d){d>0&&d<5e3&&(r++,s+=(r===1?1:.22)*(d-s),a=s>15?a+1:0,l=s<10?l+1:0,(a>=3||l>=14)&&(o=Math.max(0,Math.min(2,o+(a?1:-1))),a=l=0))}function f(d){if(!d||!e||n||c++%5)return;let g=!1;for(;t.length&&i.getQueryParameter(t[0],i.QUERY_RESULT_AVAILABLE);){if(!g){if(i.getParameter(e.GPU_DISJOINT_EXT)){h();return}g=!0}let A=t.shift();u(i.getQueryParameter(A,i.QUERY_RESULT)/1e6),i.deleteQuery(A)}t.length>=3||(n=i.createQuery(),n&&i.beginQuery(e.TIME_ELAPSED_EXT,n))}function p(){n&&(i.endQuery(e.TIME_ELAPSED_EXT),t.push(n),n=null)}return{begin:f,end:p,reset:h,get level(){return o},report:()=>({gpuSceneMs:r?Math.round(s*100)/100:null,gpuSamples:r,gpuPressure:o})}}var v_=`
@group(0) @binding(0) var source: texture_2d<f32>;
@group(0) @binding(1) var linearSampler: sampler;
struct Output {
  @builtin(position) pos:vec4f,
  @location(0) uv:vec2f
}
@vertex fn vertex(@builtin(vertex_index) i:u32) -> Output {
  let q=vec2f(f32((i<<1u)&2u),f32(i&2u));
  return Output(vec4f(q*2.-1.,0.,1.),vec2f(q.x,1.-q.y));
}
fn pixel(uv:vec2f)->vec3f {
  return textureSampleLevel(source,linearSampler,uv,0.).rgb;
}
fn luma(c:vec3f)->f32 {return dot(c,vec3f(.2126,.7152,.0722));}
@fragment fn resolve(in:Output)->@location(0) vec4f {
  let texel=vec2f(1.)/vec2f(textureDimensions(source));
  let p=in.uv;
  let c=pixel(p);
  let n=pixel(p-vec2f(0.,texel.y));
  let s=pixel(p+vec2f(0.,texel.y));
  let w=pixel(p-vec2f(texel.x,0.));
  let e=pixel(p+vec2f(texel.x,0.));
  let gradient=vec2f(luma(e-w),luma(s-n));
  let contrast=length(gradient);
  let tangent=vec2f(-gradient.y,gradient.x)/max(.001,contrast)*texel*.52;
  let edge=(pixel(p+tangent)+pixel(p-tangent))*.5;
  let base=mix(c,edge,.36*smoothstep(.08,.38,contrast));
  let boost=(base-(n+s+w+e)*.25)*mix(.44,.16,smoothstep(.1,.42,contrast));
  let lo=min(c,min(min(n,s),min(w,e)));
  let hi=max(c,max(max(n,s),max(w,e)));
  return vec4f(clamp(base+boost,lo,hi),1.);
}`;async function __(i,e){let t=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!t)throw Error("Brak adaptera WebGPU");let n=await t.requestDevice(),s=document.createElement("canvas");s.style.pointerEvents="none",s.setAttribute("aria-hidden","true");let r=s.getContext("webgpu"),o,a,l=!1;function c(){l=!0,o?.destroy(),r?.unconfigure(),s.remove(),n.destroy()}try{if(!r)throw Error("Brak kontekstu WebGPU");let h=navigator.gpu.getPreferredCanvasFormat(),u=n.createShaderModule({code:v_}),f=await n.createRenderPipelineAsync({layout:"auto",vertex:{module:u,entryPoint:"vertex"},fragment:{module:u,entryPoint:"resolve",targets:[{format:h}]}}),p=n.createSampler({magFilter:"linear",minFilter:"linear"});return r.configure({device:n,format:h,alphaMode:"opaque"}),n.lost.then(d=>{l||e(d.message)}),n.onuncapturederror=d=>{l||e(d.error)},{dispose:c,draw(d,g){(s.width!==d||s.height!==g)&&(s.width=d,s.height=g),(o?.width!==i.width||o?.height!==i.height)&&(o?.destroy(),o=n.createTexture({size:[i.width,i.height],format:"rgba8unorm",usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),a=n.createBindGroup({layout:f.getBindGroupLayout(0),entries:[{binding:0,resource:o.createView()},{binding:1,resource:p}]})),n.queue.copyExternalImageToTexture({source:i},{texture:o},[i.width,i.height]);let A=n.createCommandEncoder(),m=A.beginRenderPass({colorAttachments:[{view:r.getCurrentTexture().createView(),clearValue:[0,0,0,1],loadOp:"clear",storeOp:"store"}]});m.setPipeline(f),m.setBindGroup(0,a),m.draw(3),m.end(),n.queue.submit([A.finish()]),s.isConnected||i.after(s)}}}catch(h){throw c(),h}}function fp(i,e){let t=!1,n=0,s="WebGL 2",r=null;function o(a){if(t===a)return;t=a;let l=++n;if(r?.dispose(),r=null,s="WebGL 2",!a)return;s="Uruchamianie WebGPU…";function c(h){l===n&&(n++,console.warn("WebGPU",h),r?.dispose(),r=null,s="WebGPU niedostępne · WebGL 2",e?.())}__(i,c).then(h=>{if(l!==n){h.dispose();return}r=h,s="WebGL 2 + WebGPU",e?.()},c)}return{setEnabled:o,get status(){return s},dispose:()=>o(!1),draw(a,l){if(!r)return;let c=Math.min(window.devicePixelRatio||1,2,Math.sqrt(4608e3/(a*l)));try{r.draw(Math.round(a*c),Math.round(l*c))}catch(h){console.warn("WebGPU",h),r.dispose(),r=null,s="WebGPU niedostępne · WebGL 2"}}}}var Sn=1024,ar=256,hi=.625,ga=-200,xa=-80,y_=[1,-1,Sn,-Sn,Sn+1,Sn-1,1-Sn,-1-Sn];function S_(i,e,t,n){let s=(e[0]-ga)/hi,r=(e[2]-xa)/hi,o=(t[0]-ga)/hi,a=(t[2]-xa)/hi,l=(n[0]-ga)/hi,c=(n[2]-xa)/hi,h=(o-s)*(c-r)-(a-r)*(l-s);if(Math.abs(h)<.12)return;let u=Math.max(0,Math.ceil(Math.min(s,o,l))),f=Math.min(Sn-1,Math.floor(Math.max(s,o,l))),p=Math.max(0,Math.ceil(Math.min(r,a,c))),d=Math.min(ar-1,Math.floor(Math.max(r,a,c)));for(let g=p;g<=d;g++)for(let A=u;A<=f;A++){let m=((A-s)*(c-r)-(g-r)*(l-s))/h,v=((g-r)*(o-s)-(A-s)*(a-r))/h;if(m<-1e-5||v<-1e-5||m+v>1.00001)continue;let E=A+g*Sn;i[E]=Math.max(i[E],e[1]+m*(t[1]-e[1])+v*(n[1]-e[1]))}}function M_(i,e){let t=new Float32Array(Sn*ar).fill(-1/0);for(let s of i){if(s.motion||s.fallbackFan||s.detail||s.legacyTree||s.material===3||s.material===8)continue;let r=s.list;for(let o=2;o<r.length;o++)S_(t,r[0],r[o-1],r[o])}let n=new Uint8Array(Sn*ar*4);for(let s=12;s<ar-12;s++)for(let r=12;r<Sn-12;r++){let o=r+s*Sn,a=t[o];if(!Number.isFinite(a))continue;let l=0;for(let h of y_){let u=Math.max((t[o+2*h]-a)/2,(t[o+5*h]-a)/5,(t[o+12*h]-a)/12);l+=Math.min(1,Math.max(0,(u-.52)*.85))}n[o*4]=Math.round(255*l/8);let c=Math.min(65535,Math.max(0,Math.round((a+192)*128)));n[o*4+2]=c>>8,n[o*4+3]=c&255}for(let{target:[s,r,o]}of e){let a=(s-ga)/hi,l=(o-xa)/hi;for(let c=Math.max(0,Math.floor(l-52));c<Math.min(ar,l+53);c++)for(let h=Math.max(0,Math.floor(a-52));h<Math.min(Sn,a+53);h++){let u=h+c*Sn,f=((h-a)**2+(c-l)**2)*hi*hi+(t[u]-r)**2,p=Math.max(0,1-f/1024);n[u*4+1]=Math.min(255,n[u*4+1]+Math.round(176*p*p))}}return n}function dp(i,e){let t=new Jn(null,Sn,ar);t.magFilter=t.minFilter=yt;let n=new WeakMap;for(let s of[0,1,2,5,6,7]){let r=i[s],o=r.onBeforeCompile,a=r.customProgramCacheKey();r.customProgramCacheKey=()=>a+"-baked",r.onBeforeCompile=(l,c)=>{o.call(r,l,c),l.uniforms.venueIrradiance={value:t},l.uniforms.venueCycle=e,l.vertexShader=`varying vec3 lightPoint;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lightPoint=position;`),l.fragmentShader=`varying vec3 lightPoint; uniform sampler2D venueIrradiance; uniform vec2 venueCycle;
`+l.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        vec2 atlasUV=((lightPoint.xz-vec2(${ga}.0,${xa}.0))/${hi}+.5)/vec2(${Sn}.0,${ar}.0);
        vec4 baked=texture2D(venueIrradiance,atlasUV);
        float roof=dot(baked.ba,vec2(510.,1.9921875))-192.;
        float cover=smoothstep(.55,4.,roof-lightPoint.y);
        float shelter=min(.58,.68*baked.r+.28*cover);
        reflectedLight.indirectDiffuse*=(1.-shelter)*mix(vec3(1.),vec3(.86,.93,1.06),shelter*.55);
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.13,.15,.185)*baked.g*venueCycle.y*(1.-cover);
        reflectedLight.directDiffuse*=1.-.18*shelter;`)}}return{setWorld(s,r){n.has(s)||n.set(s,M_(s,r)),t.image.data=n.get(s),t.needsUpdate=!0},dispose:()=>t.dispose()}}function Ap(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new st;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=pp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let g=0;g<o[h].length;++g)p.push(o[h][g][f]);let d=pp(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function pp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new tt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<t;d++){let g=h.getComponent(f,d);a.setComponent(f+u,d,g)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Kh(i,e){if(e===ph)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ao||e===ua){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ao)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function mp(){let i=[];function e(t,n,s,r,o){let a=new ge(o),l=t.attributes.position.count,c=new Float32Array(3*l);for(let h=0;h<l;h++)a.toArray(c,3*h);t.setAttribute("color",new nt(c,3)),t.translate(n,s,r),i.push(t)}return{box:(t,n,s,r,o,a,l)=>e(new _s(r,o,a),t,n,s,l),oval:(t,n,s,r,o,a,l)=>e(new Ws(1,12,8).scale(r,o,a),t,n,s,l),lens:(t,n,s,r)=>e(new Wi(n,n,s,20).rotateX(Math.PI/2),0,0,t,r),tube(t,n,s,r,o=1){let a=new D(...n).sub(new D(...t)),l=new Wi(s*o,s,a.length(),10);l.applyQuaternion(new pn().setFromUnitVectors(new D(0,1,0),a.normalize())),e(l,...t.map((c,h)=>(c+n[h])*.5),r)},finish(){let t=Ap(i);for(let n of i)n.dispose();return t}}}function E_(i){let e=mp(),t=mp(),n=i==="wax",s=i==="tv",r=i==="press",o=s||r,a=2108475,l=1120545,c=10267317,h=16118503,u=s?3377571:r?13843530:16751897,f=r?3159884:1916502;for(let g of[-1,1]){let A=g*.17,m=g*.13;e.oval(A,.095,m+.064,.096,.098,.177,l),e.tube([A,.1,m],[g*.14,.49,m+.073],.087,a,1.14),e.oval(g*.14,.49,m+.07,.103,.105,.112,a),e.tube([g*.14,.49,m+.07],[g*.102,.9,0],.1,a,1.28);let v=[g*.3,1.13,.14],E=n?[g*.125,1.015,.465]:o?[g*.103,1.46,.32]:[g*.16,1.01,.22];e.oval(g*.215,1.36,0,.108,.115,.126,f),e.tube([g*.215,1.36,0],v,.099,f,.8),e.oval(...v,.08,.08,.08,f);let _=n?t:e;_.tube(v,E,.083,f,.69),_.oval(...E,.066,.081,.077,l)}e.oval(0,.92,0,.237,.19,.168,a),e.tube([0,.88,0],[0,1.39,0],.244,u,1.05),e.tube([0,1.03,0],[0,1.09,0],.253,h),e.box(0,1.255,.258,.167,.1,.02,h),e.box(0,1.267,.272,.124,.038,.012,f),e.oval(0,1.415,0,.221,.1,.197,f),e.oval(0,1.569,.041,.117,.154,.128,13933952),e.oval(0,1.679,.021,.146,.114,.147,a),e.oval(0,1.632,.02,.152,.051,.157,u);for(let g of[-1,1])e.oval(g*.114,1.565,.022,.018,.032,.02,13210229),e.box(g*.042,1.622,.15,.042,.007,.01,3811876),e.oval(g*.042,1.6,.156,.016,.008,.006,15791352),e.oval(g*.042,1.6,.159,.008,.007,.005,3231851),e.oval(g*.042,1.6,.161,.0045,.0045,.003,1316894);if(e.box(0,1.599,.159,.192,.042,.02,l),e.box(0,1.599,.169,.17,.028,.005,2049382),e.box(-.025,1.608,.172,.082,.007,.003,8373226),e.oval(0,1.565,.163,.022,.033,.036,14063491),e.oval(0,1.515,.156,.032,.007,.006,10376780),n)return t.box(0,.965,.46,.36,.069,.13,15028277),{body:e.finish(),head:t.finish()};if(!o)return e.box(0,1.12,.288,.308,.21,.03,3491412),e.box(0,1.12,.305,.27,.169,.01,14543338),e.box(.135,1.356,.221,.065,.119,.047,l),e.tube([.13,1.401,.22],[.13,1.53,.22],.008,l),{body:e.finish()};if(s){for(let g=0;g<3;g++){let A=g*Math.PI*2/3;e.tube([0,1.32,.56],[Math.sin(A)*.5,.015,.56+.52*Math.cos(A)],.027,a),e.tube([0,.54,.56],[Math.sin(A)*.33,.46,.56+.35*Math.cos(A)],.011,c)}e.box(0,1.36,.56,.165,.12,.166,a),e.tube([0,1.647,-.09],[0,1.76,-.07],.009,l);for(let g of[-1,1])e.oval(.132*g,1.572,.019,.045,.086,.079,l);t.box(0,0,0,.276,.25,.49,a),t.box(0,.151,-.106,.198,.111,.139,l),t.box(0,.146,.17,.091,.044,.026,16721202),t.box(-.126,0,0,.035,.14,.36,c),t.box(.089,.145,.05,.058,.053,.26,l)}else t.box(0,0,0,.181,.146,.13,l);let p=s?.24:.066,d=s?.117:.081;return t.lens(p+.147,d,.315,r?h:a),t.lens(p+.12,d*1.04,.065,l),t.lens(p+.254,d*1.05,.021,r?15349793:c),t.lens(p+.37,d*1.14,.136,l),t.lens(p+.44,d*.96,.014,2311527),t.lens(p+.45,d*.69,.012,726827),{body:e.finish(),head:t.finish()}}function gp(i){let e=new Map(["tv","press","staff","wax"].map(f=>[f,E_(f)])),t=new bt({vertexColors:!0,roughness:.82}),n=new bt({vertexColors:!0,roughness:.32,metalness:.4}),s=[],r=document.createElement("canvas");r.width=r.height=64;let o=r.getContext("2d"),a=o.createRadialGradient(32,32,0,32,32,32);for(let[f,p]of[[0,"#ffffff"],[.11,"#ebffff"],[.22,"#acddff83"],[1,"#73bcff00"]])a.addColorStop(f,p);o.fillStyle=a,o.fillRect(0,0,64,64);let l=new ai({map:new tn(r),transparent:!0,blending:gn,depthWrite:!1,toneMapped:!1}),c=new Map;function h(f,p,d,g){let A=new hn(f,p,d);return A.castShadow=A.receiveShadow=g,g||A.instanceMatrix.setUsage(ss),A.count=0,i.add(A),A}function u(){for(let{body:f}of s)f.removeFromParent();s.length=0;for(let{base:f,top:p}of c.values())for(let d of[f,p])d&&(d.removeFromParent(),d.dispose());c.clear()}return{place(f){u();let p=new Map;for(let{crew:d}of f)if(d){let g=d.wax?"wax":d.role;p.set(g,(p.get(g)||0)+1)}for(let[d,g]of p){let{body:A,head:m}=e.get(d);c.set(d,{base:h(A,t,g,!0),top:m?h(m,n,g,!1):null})}for(let{crew:d}of f){if(!d)continue;let{origin:g,yaw:A,role:m}=d,v=c.get(d.wax?"wax":m),E=new Et;E.position.fromArray(g),E.rotation.y=A,E.updateMatrix();let _=v.top?new Et:null;_&&(d.wax||_.position.set(0,1.554,m==="tv"?.56:.288),E.add(_));let M=null;m==="press"&&(M=new xi(l),M.position.set(0,.135,.16),M.visible=!1,_.add(M),i.add(E)),s.push({body:E,head:_,group:v,yaw:A,bulb:M,wax:d.wax,delay:s.length*.236})}},update(f,p,d,g){let A=[45,84,150][d]**2;for(let m of c.values())m.count=0;for(let m of s){let{body:v,head:E,group:_,yaw:M,bulb:S,wax:x,delay:y}=m;if(v.visible=p.position.distanceToSquared(v.position)<A,!v.visible){m.slot=-1;continue}let B=_.count++;if(m.slot!==B&&(_.base.setMatrixAt(B,v.matrix),m.slot=B,_.changed=!0),!!E){if(x)E.rotation.y=g?0:.26*Math.sin(f.tick*5.2);else{let b=f.x-v.position.x,R=f.z-v.position.z,F=Math.atan2(b,R)-M;E.rotation.y=Math.max(-.94,Math.min(.94,Math.atan2(Math.sin(F),Math.cos(F)))),E.rotation.x=Math.max(-.68,Math.min(.48,Math.atan2(v.position.y+.72-f.y,Math.hypot(b,R)))),E.rotation.order="YXZ"}if(E.updateMatrix(),E.matrixWorld.multiplyMatrices(v.matrix,E.matrix),_.top.setMatrixAt(B,E.matrixWorld),S){let R=(f.ceremony?f.tick-5.06:f.tick-f.outStart)-y;S.visible=!g&&d>0&&R>0&&R<.17&&(f.ceremony||f.state==="outrun"&&f.landing!=="Upadek"),S.visible&&S.scale.setScalar(.12+1.04*Math.sin(R/.17*Math.PI)**2)}}}for(let m of c.values()){let{base:v,top:E,count:_}=m;(m.changed||v.count!==_)&&(v.visible=_>0,v.count=_,v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere(),m.changed=!1),E&&(E.visible=_>0,E.count=_,_&&(E.instanceMatrix.needsUpdate=!0,E.computeBoundingSphere()))}},dispose(){u();for(let{body:f,head:p}of e.values())f.dispose(),p?.dispose();l.map.dispose(),l.dispose(),t.dispose(),n.dispose()}}}function vp(i){let e=[],t=[],n=[],s=[],r=[[.8,-.21,.31,16759648],[1.24,.23,.36,6873087],[1.94,.02,.43,16729186],[2.67,-.43,.3,16251903],[3.07,.44,.33,16749113],[3.83,-.39,.4,5956095],[4.15,.4,.34,16730466],[4.92,-.22,.42,16768389]];for(let[h,u,f,p]of r)for(let d=0;d<124;d++){let g=1-2*(d+.5)/124,A=Math.sqrt(1-g*g),m=d*2.39996+h,v=(d%5===0?10:21)+3*Math.sin(d*37),E=new ge(d%9===0?16775389:p);for(let _=0;_<13;_++)e.push(u,f,h),t.push(A*Math.cos(m)*v,g*v,A*Math.sin(m)*v),n.push(E.r,E.g,E.b),s.push(_/12,1.18+.36*Math.sin(d*11.7))}let o=new st;o.setAttribute("position",new nt(e,3)),o.setAttribute("velocity",new nt(t,3)),o.setAttribute("tint",new nt(n,3)),o.setAttribute("trail",new nt(s,2));let a={age:{value:0},pixelScale:{value:1},spread:{value:1}},l=new mt({uniforms:a,transparent:!0,blending:gn,depthWrite:!1,vertexShader:`
      attribute vec3 velocity,tint;
      attribute vec2 trail;
      uniform float age,pixelScale,spread;
      varying vec3 glow;
      void main(){
        float t=age-position.z-trail.x*.20;
        float life=1.0-smoothstep(.45,trail.y,t);
        vec3 p=vec3(position.x*spread,position.y,-1.0)*105.0;
        p+=velocity*(1.0-exp(-1.26*max(0.0,t)))*.84;
        p.y-=4.9*t*t;
        float energy=(1.0-trail.x)*life;
        glow=tint*energy*(trail.x==0.0?3.7:1.04);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
        gl_PointSize=clamp(pixelScale*(1.25+energy*3.0)*105.0/max(1.0,gl_Position.w),1.0,13.0);
        if(t<0.0||life<=0.0) gl_Position=vec4(2.0,2.0,2.0,1.0);
      }`,fragmentShader:`
      varying vec3 glow;
      void main(){
        vec2 d=gl_PointCoord*2.0-1.0;
        gl_FragColor=vec4(glow,exp(-dot(d,d)*3.9));
      }`}),c=new bn(o,l);return c.visible=!1,c.frustumCulled=!1,i.add(c),{update(h,u,f){c.visible=h>=0&&h<6.7,c.visible&&(a.age.value=h,a.pixelScale.value=Math.max(.78,f/670),a.spread.value=Math.min(1,u.aspect*1.1),c.position.copy(u.position),c.rotation.y=Math.atan2(u.matrixWorld.elements[8],u.matrixWorld.elements[10]))},dispose(){o.dispose(),l.dispose()}}}function _p(i,e){let t=new Zt(35,1.7777777777777777,.16,1600),n=new Lt(640,360,{minFilter:yt}),s=document.createElement("canvas");s.width=1024,s.height=120;let r=s.getContext("2d"),o=new tn(s);o.colorSpace=vt;let a=new At(new Vn(1,1),new en({map:n.texture})),l=new At(new Vn(1,1),new en({map:o,toneMapped:!1}));a.rotation.y=l.rotation.y=-Math.PI/2,i.add(a,l);let c="",h=-1/0,u=null,f=0,p=1/0,d="",g=!1,A=-1/0,m=new D,v=new Te,E=new Zn,_=new Cn;return{prepare(M){let S=e.getRenderTarget();try{return e.setRenderTarget(n),M(t)}finally{e.setRenderTarget(S)}},update(M,S,x,y,B,b){let{x:R,y:F,width:O,name:I,result:V,clip:G}=x.screen,U=O*9/16;a.position.set(R,F,0),l.position.set(R-.04,F-U*.4,0),a.scale.set(O,U,1),l.scale.set(O,U*.212,1),m.copy(a.position).applyMatrix4(M.matrixWorldInverse);let J=-m.z;if(a.visible=l.visible=!1,M.position.x>=R||J>O*16||(_.min.set(R-.1,F-U*.52-.06,-O/2-.06),_.max.set(R+.06,F+U/2+.06,O/2+.06),v.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),E.setFromProjectionMatrix(v,M.coordinateSystem,M.reversedDepth),!E.intersectsBox(_)))return;(u!==G?.source||G?.age<f)&&(u=G?.source,f=G?.age??0,h=-1/0);let k=G?G.age-f:y,Y=O*M.projectionMatrix.elements[5]*(e.domElement?.height??720)/(2*Math.max(J,.01)),Q=(G?[12,18,24]:[6,10,15])[B],q=!G&&Y<56?2/Q:1/Q,oe=k>=p;if(k<h||oe||k-h>=q-1e-5){let ne=G?.sample(k,t.aspect),le=ne?.subject??S;if(!ne?.contactHold||!g||oe||k<h||h===-1/0){let Se=Y>(n.width===640?420:500)?640:Y>(n.width===320?310:250)?512:320;if(Se!==n.width&&(y<A||y-A>=.75)&&(n.setSize(Se,Se*9/16),A=y),ne){let{plannedEye:de,plannedAim:be,focal:Je}=ne.view;t.position.fromArray(de),t.lookAt(...be),t.fov=360/Math.PI*Math.atan(.5/Je),t.setViewOffset(1600,900,0,90,1600,900)}else t.position.set(S.x+3.45,S.y+1.85,S.z-4.9),t.lookAt(S.x+.2,S.y+(S.state==="flight"?.34:.78),S.z),t.fov=35,t.clearViewOffset();let ie=e.getRenderTarget(),we=e.shadowMap.needsUpdate;try{e.shadowMap.needsUpdate=!1,e.setRenderTarget(n),b(t,G?le:null)}finally{e.setRenderTarget(ie),e.shadowMap.needsUpdate=we}}p=ne?.nextCut??1/0,g=!!ne?.contactHold,d=ne?.shot??"",h=k}let W=(G?"R":"L")+d+"|"+I+"|"+V;W!==c&&(r.fillStyle="#063c48",r.fillRect(0,0,1024,120),r.fillStyle="#19d5b1",r.fillRect(0,0,12,120),r.textAlign="left",G&&(r.fillStyle="#be2440",r.fillRect(22,10,206,100),r.font="bold 32px sans-serif",r.fillStyle="#fff",r.fillText("POWTÓRKA",32,50,187),r.font="bold 39px sans-serif",r.fillText(d,32,93,187)),r.font="bold 56px sans-serif",r.fillStyle="#fff",r.fillText(I,G?248:34,81,G?306:510),r.textAlign="right",r.fillStyle="#92f8db",r.fillText(V,997,81,416),o.needsUpdate=!0),c=W,a.visible=l.visible=!0},dispose(){n.dispose(),o.dispose(),a.geometry.dispose(),l.geometry.dispose(),a.material.dispose(),l.material.dispose()}}}function C_(){let i=document.createElement("canvas");i.width=512,i.height=256;let e=i.getContext("2d"),t=365,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function s(o,a,l,c,h,u){e.strokeStyle=u,e.lineWidth=h,e.lineCap="round",e.beginPath(),e.moveTo(o,a),e.lineTo(l,c),e.stroke()}s(1,128,508,128,10,"#36433d");for(let o of[-1,1])for(let a=0;a<32;a++){let l=12+a*14,c=(.7+n()*.3)*(1-l/560),h=105*c,u=o*111*c;s(l,128,l+h,128+u,6,"#293f3c");for(let p=0;p<28;p++){let d=p/28,g=l+h*d,A=128+u*d;s(g,A,g+(11+n()*26)*c,A+o*(n()*37-9)*c,3+n()*5,["#174139","#396451","#54796a"][p%3])}let f=.34+n()*.54;s(l,128,l+h*f,128+u*f,6+10*c,"#adc4d2"),s(l,126,l+h*f,126+u*f,4+7*c,"#eef5fc")}let r=new tn(i);return r.colorSpace=vt,r}function xp(i,e){let t=[],n=[],s=[];for(let o=0;o<i;o++)for(let a=0;a<e;a++){let l=o/i,c=2*Math.PI*a/e+o*2.33,h=Math.cos(c),u=Math.sin(c),f=.25*(1-l)*(.93+.14*Math.sin(o*15+a*36)),p=t.length/3;for(let d of[0,.56,1])for(let g of[-1,1]){let A=d*f,m=g*f*.34;t.push(A*h-m*u,.35+.65*l-f*(.84*d+.11*Math.sin(3.14*d)+.08*Math.sin(a*3)),A*u+m*h),n.push(d,g>0?1:0)}for(let d of[p,p+2])s.push(d,d+1,d+2,d+2,d+1,d+3)}let r=new st;return r.setAttribute("position",new nt(t,3)),r.setAttribute("uv",new nt(n,2)),r.setIndex(s),r.computeVertexNormals(),r}function yp(i){let e=C_(),t=new bt({map:e,side:wt,alphaTest:.39,roughness:.92}),n=[xp(16,10),xp(9,7)],s=[];function r(){for(let o of s)i.remove(o),o.dispose();s.length=0}return{groups:s,shapes:n,plant(o){r();let a=new Map;for(let{spruce:h,list:u}of o){if(!h)continue;let[f,p,d]=u[0],g=(u[2][1]-p)/.48,A=Math.floor(f/48)+":"+Math.floor(d/42);a.has(A)||a.set(A,[]),a.get(A).push({x:f,y:p,z:d,height:g})}let l=new Te,c=new D;for(let h of a.values()){let u=new hn(n[1],t,h.length);h.forEach(({x:f,y:p,z:d,height:g},A)=>{let m=g*(1+.15*Math.sin(f*11));l.makeRotationY(f+d).scale(c.set(m,g,m)).setPosition(f+.06,p,d+.07),u.setMatrixAt(A,l)}),u.computeBoundingSphere(),u.boundingSphere.radius+=2,u.receiveShadow=!0,i.add(u),s.push(u)}},update(o,a){for(let l of s){let c=l.boundingSphere;l.geometry=n[+(o.position.distanceTo(c.center)>c.radius+[0,35,75][a])]}},dispose(){r(),e.dispose(),t.dispose();for(let o of n)o.dispose()}}}function Sp(){let i=document.createElement("canvas");i.width=2048,i.height=512;let e=i.getContext("2d"),t=new tn(i);t.anisotropy=4;let n,s,r,o;return{texture:t,update(a,l){let{snowRuns:c,excludeRun:h,scale:u}=a,f=Math.round(l*8)/8;if(n===c.at(-1)&&s===h&&r===f&&o===u)return;n=c.at(-1),s=h,r=f,o=u,e.fillStyle="black",e.fillRect(0,0,2048,512);let p=2048/(240*u);for(let d=0;d<c.length;d++){if(c[d]===h)continue;let g=.71*Math.pow(.898-.27*f,c.length-1-d);for(let A of c[d])if(!(A.length<2)){e.beginPath();for(let[m,v,E]of A)e.lineTo(m*p,256-(v-E*.5)*32);for(let m=A.length-1;m>=0;m--){let[v,E,_]=A[m];e.lineTo(v*p,256-(E+_*.5)*32)}e.closePath(),e.fillStyle="rgba(255,255,255,"+g+")",e.fill()}}t.needsUpdate=!0},dispose(){t.dispose()}}}async function Mp(i,e){let t=new Map,n=new ci;await Promise.all(Object.entries(e??{}).map(async([r,o])=>{let a=await n.loadAsync(o).catch(()=>null);a&&(a.colorSpace=vt,t.set(r,a))}));let s=Array.from({length:3},()=>{let r=new At(new Wi(.018,.021,1,10),new bt({color:12238535,roughness:.36,metalness:.65})),o=new At(new Vn(1,.75,18,4),new bt({roughness:.9,side:wt}));return r.visible=o.visible=!1,i.add(r,o),{pole:r,cloth:o}});return{update(r){s.forEach(({pole:o,cloth:a},l)=>{let c=r?.codes[l];if(o.visible=a.visible=!!(t.has(c)&&r.time>4.35),!o.visible)return;a.material.map!==t.get(c)&&(a.material.map=t.get(c),a.material.needsUpdate=!0);let{x:h,y:u,z:f,prop:p,time:d}=r,g=Math.min(1,Math.max(0,(d-4.35-l*.11)/2.25)),A=g*g*(3-2*g),m=h+(3.2+[0,1.42,-1.42][l])*p,E=3.12+([4.74,4.39,4.18][l]-3.12)*A,_=E+.74-2.94;o.position.set(m+.57*p,u+(2.94+_/2)*p,f+8.29*p),o.scale.y=_*p,a.position.set(m,u+(E+.23)*p,f+8.29*p),a.scale.set(-1.14*p,1.14*p,p);let{uv:M,position:S}=a.geometry.attributes;for(let x=0;x<S.count;x++){let y=M.getX(x),B=M.getY(x),b=Math.sin(9*y+B-d*4.8);S.setXYZ(x,y-.5,(B-.5)*.75+y*(.038*b-.062),y*.12*b)}S.needsUpdate=!0,a.geometry.computeVertexNormals()})},dispose(){for(let{pole:r,cloth:o}of s)for(let a of[r,o])i.remove(a),a.material.dispose(),a.geometry.dispose();for(let r of t.values())r.dispose()}}}var Ep=[{vertices:[63,947,121,0,0,116,943,92,0,0,118,1054,87,0,0,592,802,203,1,1,615,782,154,1,1,-592,802,203,1,1,-537,894,101,1,1,-622,780,193,1,1,-594,783,190,1,1,122,77,29,0,1,89,80,40,0,1,87,98,-45,0,1,-54,78,29,0,1,-89,80,40,0,1,-120,80,-39,0,1,-87,98,-45,0,1,-9,1190,-14,0,3,7,1210,-38,0,3,-27,1210,-38,0,3,18,1184,13,0,3,44,1210,39,0,3,25,1210,39,0,3,0,1210,39,0,3,-24,1210,36,0,3,-12,1210,38,0,3,-5,1210,-39,0,3,10,1189,-10,0,3,11,1183,1,0,3,-8,1178,17,0,3,-13,1174,-15,0,3,44,1142,-49,0,0,47,1143,24,0,0,-21,1143,45,0,0,-50,1142,-39,0,0,-24,1142,-57,0,0,38,357,60,0,2,50,355,21,0,2,86,353,7,0,2,88,357,109,0,2,51,353,98,0,2,-88,354,108,0,2,-51,353,98,0,2,-136,356,55,0,2,-125,351,92,0,2,161,641,-2,0,0,142,628,-94,0,0,34,615,79,0,2,78,601,98,0,2,-25,610,8,0,2,124,356,20,0,2,136,356,55,0,2,-38,357,60,0,2,-86,353,7,0,2,-50,355,21,0,2,-120,611,73,0,2,-79,598,97,0,2,120,611,73,0,2,3,632,10,0,0,23,600,7,0,2,-87,633,-125,0,0,-142,628,-94,0,0,86,638,-127,0,0,-101,1122,64,0,0,-118,1054,87,0,0,-51,1124,92,0,0,-81,642,133,0,0,-105,1104,15,1,0,-128,1025,-30,0,0,131,1069,34,0,0,105,1104,15,1,0,-103,1105,-79,1,0,-334,967,22,1,0,-320,940,9,1,0,315,931,-31,1,0,320,940,9,1,0,353,1001,-31,1,0,348,993,8,1,0,-315,931,-31,1,0,348,993,-70,1,0,333,967,-84,1,0,-353,1001,-31,1,0,-348,993,8,1,0,-333,967,-84,1,0,-320,940,-71,1,0,334,967,22,1,0,-108,1035,15,1,0,-490,853,89,1,1,-489,886,143,1,1,-464,874,104,1,0,-468,897,104,1,0,490,853,89,1,1,464,874,104,1,0,468,897,104,1,0,-501,880,43,1,0,540,859,50,1,1,501,880,43,1,0,-487,913,98,1,0,537,894,101,1,1,487,913,98,1,0,489,886,143,1,1,506,902,130,1,1,-540,859,50,1,1,-542,883,61,1,1,510,901,52,1,0,-510,901,52,1,0,-118,1121,-31,0,0,93,1125,-105,0,0,53,1123,92,0,0,101,1122,64,0,0,-49,1126,-118,0,0,-97,1124,-103,0,0,125,352,92,0,2,-44,83,-3,0,1,-70,37,161,0,1,106,38,177,0,1,138,37,161,0,1,129,1070,-105,0,0,119,1059,-120,0,0,-129,1069,-106,0,0,-106,1051,-126,0,0,-120,878,-84,0,0,65,841,-112,0,0,-68,838,-111,0,0,81,642,133,0,0,0,647,135,0,0,-37,1210,36,0,3,18,1210,-39,0,3,-37,1210,39,0,3,-43,1210,37,0,3,-6,1200,-39,0,3,33,1210,36,0,3,25,1193,39,0,3,12,1210,37,0,3,-31,1210,39,0,3,43,1210,36,0,3,14,1176,38,0,3,-34,1210,-38,0,3,-18,1210,-39,0,3,40,1210,39,0,3,8,1169,108,0,3,-9,1171,38,0,3,19,1210,-39,0,3,34,1210,-39,0,3,-32,1210,-39,0,3,43,1210,36,0,3,-20,1182,39,0,3,27,1210,-39,0,3,-29,1202,36,0,3,-19,1210,-39,0,3,40,1210,39,0,3,27,1210,-39,0,3,-42,1210,39,0,3,33,1210,36,0,3,-33,1210,-38,0,3,3,1188,-15,0,3,8,1201,-38,0,3,33,1210,-38,0,3,33,1210,-38,0,3,-27,1210,-39,0,3,-130,5,5,0,1,-108,0,-68,0,1,-139,1,157,0,1,-69,1,158,0,1,93,2,-81,0,1,108,0,-68,0,1,130,5,5,0,1,139,1,157,0,1,72,1,-64,0,1,-93,2,-81,0,1,-47,1,54,0,1,107,2,176,0,1,44,83,-3,0,1,44,50,44,0,1,54,78,29,0,1,-131,59,-7,0,1,-122,77,29,0,1,131,59,-7,0,1,-44,50,44,0,1,47,1,54,0,1,-106,38,177,0,1,-138,37,161,0,1,-65,962,119,0,0,594,783,190,1,1,605,815,137,1,1,-605,815,137,1,1,120,80,-39,0,1,-20,1184,11,0,3,-47,1143,24,0,0,-124,356,20,0,2,-34,615,79,0,2,39,618,-88,0,2,108,1035,15,1,0,-130,1036,-89,0,0,-348,993,-70,1,0,46,1104,-129,0,0,70,37,161,0,1,-78,658,-126,0,0,-44,1210,39,0,3,542,883,61,1,1,-506,902,130,1,1,-55,80,-37,0,1,-496,857,54,1,1,-39,618,-88,0,2,-116,943,92,0,0,320,940,-71,1,0,120,878,-84,0,0,622,780,193,1,1,-615,782,154,1,1,8,1179,18,0,3,24,1143,44,0,0,-161,641,-2,0,0,0,639,-110,0,0,118,1121,-31,0,0,103,1105,-79,1,0,128,1025,-30,0,0,107,1036,-79,1,0,-131,1069,34,0,0,-72,1,-64,0,1,-107,2,176,0,1,55,80,-37,0,1,69,1,158,0,1,496,857,54,1,1,128,1115,0,0,5,54,1200,0,0,3,104,1115,68,0,5,44,1200,24,0,3,40,1115,110,0,5,17,1200,40,0,3,-40,1115,110,0,5,-17,1200,40,0,3,-104,1115,68,0,5,-44,1200,24,0,3,-128,1115,0,0,5,-54,1200,0,0,3,-104,1115,-68,0,5,-44,1200,-24,0,3,-40,1115,-110,0,5,-17,1200,-40,0,3,40,1115,-110,0,5,17,1200,-40,0,3,104,1115,-68,0,5,44,1200,-24,0,3,44,1160,33,0,3,36,1160,65,0,3,14,1160,85,0,3,-14,1160,85,0,3,-36,1160,65,0,3,-44,1160,33,0,3,-36,1160,1,0,3,-14,1160,-19,0,3,14,1160,-19,0,3,36,1160,1,0,3,74,1200,32,0,3,60,1200,78,0,3,23,1200,106,0,3,-23,1200,106,0,3,-60,1200,78,0,3,-74,1200,32,0,3,-60,1200,-14,0,3,-23,1200,-42,0,3,23,1200,-42,0,3,60,1200,-14,0,3,89,1260,23,0,3,72,1260,79,0,3,28,1260,113,0,3,-28,1260,113,0,3,-72,1260,79,0,3,-89,1260,23,0,3,-72,1260,-33,0,3,-28,1260,-67,0,3,28,1260,-67,0,3,72,1260,-33,0,3,86,1335,15,0,3,70,1335,70,0,3,27,1335,104,0,3,-27,1335,104,0,3,-70,1335,70,0,3,-86,1335,15,0,3,-70,1335,-40,0,3,-27,1335,-74,0,3,27,1335,-74,0,3,70,1335,-40,0,3,97,1302,12,0,4,78,1302,77,0,4,30,1302,118,0,4,-30,1302,118,0,4,-78,1302,77,0,4,-97,1302,12,0,4,-78,1302,-53,0,4,-30,1302,-94,0,4,30,1302,-94,0,4,78,1302,-53,0,4,98,1350,10,0,4,79,1350,73,0,4,30,1350,112,0,4,-30,1350,112,0,4,-79,1350,73,0,4,-98,1350,10,0,4,-79,1350,-53,0,4,-30,1350,-92,0,4,30,1350,-92,0,4,79,1350,-53,0,4,65,1404,7,0,4,53,1404,51,0,4,20,1404,78,0,4,-20,1404,78,0,4,-53,1404,51,0,4,-65,1404,7,0,4,-53,1404,-37,0,4,-20,1404,-64,0,4,20,1404,-64,0,4,53,1404,-37,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,15,1230,116,0,3,5,1230,127,0,3,-12,1230,123,0,3,-12,1230,109,0,3,5,1230,105,0,3,19,1242,121,0,3,6,1242,137,0,3,-15,1242,131,0,3,-15,1242,111,0,3,6,1242,105,0,3,6,1277,113,0,3,2,1277,119,0,3,-5,1277,117,0,3,-5,1277,109,0,3,2,1277,107,0,3,-22,1261,114,0,1,-30,1261,120,0,1,-44,1261,118,0,1,-44,1261,110,0,1,-30,1261,108,0,1,-22,1270,114,0,1,-30,1270,120,0,1,-44,1270,118,0,1,-44,1270,110,0,1,-30,1270,108,0,1,-34,1273,114,0,1,-34,1273,114,0,1,-34,1273,114,0,1,-34,1273,114,0,1,-34,1273,114,0,1,46,1261,114,0,1,38,1261,120,0,1,24,1261,118,0,1,24,1261,110,0,1,38,1261,108,0,1,46,1270,114,0,1,38,1270,120,0,1,24,1270,118,0,1,24,1270,110,0,1,38,1270,108,0,1,34,1273,114,0,1,34,1273,114,0,1,34,1273,114,0,1,34,1273,114,0,1,34,1273,114,0,1,17,1208,112,0,1,5,1208,116,0,1,-14,1208,114,0,1,-14,1208,110,0,1,5,1208,108,0,1,18,1214,112,0,1,6,1214,116,0,1,-15,1214,114,0,1,-15,1214,110,0,1,6,1214,108,0,1],indices:[0,1,107,2,107,1,7,5,6,28,208,140,19,131,135,137,133,23,157,150,138,23,24,137,26,27,30,31,30,27,33,29,34,54,43,55,40,55,43,123,47,56,57,58,46,62,63,64,87,88,89,94,221,95,98,99,100,78,75,103,106,109,30,34,30,109,109,110,34,171,173,35,36,11,219,12,13,113,179,113,13,131,149,138,116,215,117,70,110,118,119,118,110,192,120,67,0,123,1,65,124,181,0,181,124,154,155,26,150,25,126,155,154,129,218,161,162,195,220,114,170,114,220,173,171,172,169,160,217,0,107,181,64,181,107,7,6,184,7,8,5,21,126,132,152,150,126,133,137,18,22,25,24,16,186,148,27,19,31,186,187,28,32,28,187,111,50,56,59,202,52,53,52,202,58,57,190,69,68,76,84,76,68,70,118,193,82,193,118,87,89,96,94,95,198,103,198,95,102,6,104,97,103,75,81,96,71,89,71,96,6,80,104,193,104,80,109,106,194,50,176,49,185,49,176,38,10,111,9,111,10,35,36,171,219,171,36,49,185,11,117,213,116,45,205,44,203,210,54,122,121,61,60,120,196,122,196,120,56,1,123,129,148,143,166,115,170,114,170,115,167,178,171,172,171,178,99,91,3,182,3,91,198,183,94,4,94,183,102,184,6,88,8,86,7,207,8,143,151,18,126,21,152,18,125,133,138,150,152,144,157,138,151,143,197,145,148,186,154,29,16,44,56,50,48,189,51,41,51,189,59,52,60,188,60,52,189,55,41,211,190,57,211,196,61,105,80,66,81,66,80,192,67,83,77,83,67,68,191,84,74,84,191,118,192,82,83,82,192,79,78,95,103,95,78,75,98,97,72,71,88,89,88,71,96,81,6,80,6,81,111,9,50,176,50,9,38,173,10,11,37,49,173,195,10,114,10,195,145,139,131,141,143,142,142,143,150,213,117,106,108,69,212,63,85,67,1,56,44,60,210,120,45,61,205,121,205,61,196,122,61,54,65,203,138,20,144,126,25,17,18,137,143,127,147,145,150,157,142,138,149,20,155,141,26,135,139,19,143,141,129,171,219,167,174,14,159,160,159,14,108,107,2,100,99,3,94,4,221,199,6,5,201,86,207,8,207,86,184,207,7,142,134,156,137,24,25,136,197,143,125,18,151,50,49,44,45,44,49,51,53,48,202,48,53,40,41,55,124,46,123,47,123,46,124,57,46,211,61,190,211,202,59,181,64,203,63,203,64,105,70,80,193,80,70,85,72,67,77,67,72,96,199,87,79,95,204,221,204,95,98,75,76,173,38,39,39,35,173,11,36,37,13,175,179,180,179,175,115,9,114,10,114,9,145,151,127,131,151,145,138,151,131,205,117,215,213,106,212,118,119,192,120,192,119,203,63,67,123,0,124,181,203,65,133,125,151,133,24,23,134,20,149,146,142,156,131,130,149,164,165,166,178,167,164,106,117,194,206,183,97,183,206,4,136,153,128,142,157,144,126,17,132,186,28,145,208,19,139,130,141,146,153,158,128,26,141,19,20,134,142,22,132,25,17,25,132,34,29,30,154,30,29,19,208,31,209,31,208,56,38,111,211,57,202,48,202,57,119,109,194,199,96,6,73,90,91,76,84,98,92,98,84,88,77,72,82,83,93,201,93,83,40,13,12,43,42,175,174,175,42,15,188,52,22,133,151,138,22,151,158,143,148,2,214,191,2,68,69,216,85,63,62,105,66,21,138,152,158,136,143,127,197,128,145,140,139,21,132,22,129,16,148,16,129,154,160,161,159,174,159,180,161,180,159,176,115,165,166,165,115,161,160,162,166,220,164,177,113,169,162,169,113,172,178,195,220,195,178,206,97,3,206,182,4,156,149,146,147,158,148,19,27,26,20,142,144,154,26,30,208,28,209,32,209,28,29,33,186,187,186,33,35,58,36,190,36,58,42,210,188,60,188,210,110,109,119,90,73,221,83,77,201,82,93,193,104,193,93,62,187,105,31,212,30,106,30,212,108,31,107,209,107,31,33,34,110,51,112,53,200,53,112,40,43,13,175,13,43,42,188,174,14,174,188,188,15,14,68,2,191,63,66,216,44,205,214,67,210,203,141,155,129,131,139,135,133,22,24,136,158,153,151,197,127,176,165,185,164,185,165,163,167,11,219,11,167,112,217,200,168,160,15,14,15,160,175,174,180,178,164,220,173,172,195,100,3,97,221,4,90,182,90,4,206,3,182,101,201,207,199,5,87,16,29,186,39,46,35,58,35,46,210,42,54,61,45,37,49,37,45,46,39,47,38,47,39,65,54,55,120,119,122,196,59,60,212,75,213,78,213,75,191,214,74,73,74,214,116,79,215,204,215,79,216,71,85,72,85,71,99,98,92,101,102,93,104,93,102,198,103,97,204,221,73,86,201,77,187,33,105,110,105,33,108,212,31,107,209,64,32,64,209,62,64,187,32,187,64,112,51,12,53,200,15,141,142,146,215,214,205,66,63,62,214,1,44,210,67,120,140,145,28,25,143,137,139,140,208,143,25,150,161,218,180,179,180,218,163,164,167,185,164,11,163,11,164,217,112,169,177,169,112,200,217,15,168,15,217,205,121,117,194,117,121,198,97,183,91,90,182,102,101,184,207,184,101,87,5,88,8,88,5,134,149,156,145,147,148,149,130,146,158,147,127,141,130,131,127,128,158,131,19,141,197,136,128,43,54,42,61,37,190,36,190,37,38,56,47,124,65,189,55,189,65,124,189,57,48,57,189,122,119,121,194,121,119,211,59,196,212,69,75,76,75,69,215,204,214,73,214,204,213,78,116,79,116,78,66,81,216,71,216,81,99,92,91,101,93,201,100,97,98,91,74,73,74,91,84,92,84,91,77,88,86,41,12,51,12,41,40,15,52,53,22,138,21,1,214,2,69,108,2,70,105,110,113,179,162,218,162,179,168,217,160,170,220,166,12,177,112,9,115,176,169,162,160,12,113,177,222,223,224,224,223,225,224,225,226,226,225,227,226,227,228,228,227,229,228,229,230,230,229,231,230,231,232,232,231,233,232,233,234,234,233,235,234,235,236,236,235,237,236,237,238,238,237,239,238,239,240,240,239,241,240,241,222,222,241,223,242,252,243,243,252,253,243,253,244,244,253,254,244,254,245,245,254,255,245,255,246,246,255,256,246,256,247,247,256,257,247,257,248,248,257,258,248,258,249,249,258,259,249,259,250,250,259,260,250,260,251,251,260,261,251,261,242,242,261,252,252,262,253,253,262,263,253,263,254,254,263,264,254,264,255,255,264,265,255,265,256,256,265,266,256,266,257,257,266,267,257,267,258,258,267,268,258,268,259,259,268,269,259,269,260,260,269,270,260,270,261,261,270,271,261,271,252,252,271,262,262,272,263,263,272,273,263,273,264,264,273,274,264,274,265,265,274,275,265,275,266,266,275,276,266,276,267,267,276,277,267,277,268,268,277,278,268,278,269,269,278,279,269,279,270,270,279,280,270,280,271,271,280,281,271,281,262,262,281,272,282,292,283,283,292,293,283,293,284,284,293,294,284,294,285,285,294,295,285,295,286,286,295,296,286,296,287,287,296,297,287,297,288,288,297,298,288,298,289,289,298,299,289,299,290,290,299,300,290,300,291,291,300,301,291,301,282,282,301,292,292,302,293,293,302,303,293,303,294,294,303,304,294,304,295,295,304,305,295,305,296,296,305,306,296,306,297,297,306,307,297,307,298,298,307,308,298,308,299,299,308,309,299,309,300,300,309,310,300,310,301,301,310,311,301,311,292,292,311,302,302,312,303,303,312,313,303,313,304,304,313,314,304,314,305,305,314,315,305,315,306,306,315,316,306,316,307,307,316,317,307,317,308,308,317,318,308,318,309,309,318,319,309,319,310,310,319,320,310,320,311,311,320,321,311,321,302,302,321,312,322,327,323,323,327,328,323,328,324,324,328,329,324,329,325,325,329,330,325,330,326,326,330,331,326,331,322,322,331,327,327,332,328,328,332,333,328,333,329,329,333,334,329,334,330,330,334,335,330,335,331,331,335,336,331,336,327,327,336,332,337,342,338,338,342,343,338,343,339,339,343,344,339,344,340,340,344,345,340,345,341,341,345,346,341,346,337,337,346,342,342,347,343,343,347,348,343,348,344,344,348,349,344,349,345,345,349,350,345,350,346,346,350,351,346,351,342,342,351,347,352,357,353,353,357,358,353,358,354,354,358,359,354,359,355,355,359,360,355,360,356,356,360,361,356,361,352,352,361,357,357,362,358,358,362,363,358,363,359,359,363,364,359,364,360,360,364,365,360,365,361,361,365,366,361,366,357,357,366,362,367,372,368,368,372,373,368,373,369,369,373,374,369,374,370,370,374,375,370,375,371,371,375,376,371,376,367,367,376,372]},{vertices:[634,765,205,1,1,-634,765,205,1,1,127,78,32,0,1,-45,74,20,0,1,-30,1210,-39,0,3,16,1181,15,0,3,45,1210,39,0,3,21,1210,39,0,3,-12,1210,-39,0,3,-18,1182,16,0,3,3,1183,-16,0,3,0,1145,-65,0,0,62,352,10,0,2,49,341,102,0,2,-48,333,100,0,2,-141,311,54,0,2,135,588,55,0,2,131,687,-98,0,0,79,648,134,0,0,-28,611,-70,0,2,141,311,54,0,2,-62,352,10,0,2,-135,588,55,0,2,-61,614,101,0,2,21,625,82,0,0,-120,625,-117,0,0,-43,1139,55,0,0,129,1056,49,0,0,123,1118,1,0,0,-110,1111,-111,0,0,-344,983,20,1,0,-401,899,33,1,0,486,928,43,1,0,338,963,-87,1,0,-325,949,-81,1,0,324,935,15,1,0,-133,1048,32,0,0,-486,905,116,1,1,461,870,94,1,0,512,859,51,1,1,486,905,116,1,1,-512,859,51,1,1,-535,895,72,1,1,-123,1118,1,0,0,45,1140,51,0,0,-82,39,174,0,1,82,39,174,0,1,-121,1029,-96,0,0,13,1210,-39,0,3,-42,1210,39,0,3,-19,1210,-39,0,3,32,1201,39,0,3,-20,1210,39,0,3,-16,1171,39,0,3,34,1210,-39,0,3,21,1210,-39,0,3,30,1210,-39,0,3,-34,1210,-38,0,3,-112,0,-71,0,1,112,0,-71,0,1,68,2,-62,0,1,-52,1,132,0,1,140,7,173,0,1,45,74,20,0,1,-127,78,32,0,1,52,1,132,0,1,-140,7,173,0,1,-108,1042,100,0,0,61,638,-126,0,0,-353,1e3,-59,1,0,-43,1210,39,0,3,-68,2,-62,0,1,110,1107,-114,0,0,105,1026,-68,1,0,128,1115,0,0,5,54,1200,0,0,3,104,1115,68,0,5,44,1200,24,0,3,40,1115,110,0,5,17,1200,40,0,3,-40,1115,110,0,5,-17,1200,40,0,3,-104,1115,68,0,5,-44,1200,24,0,3,-128,1115,0,0,5,-54,1200,0,0,3,-104,1115,-68,0,5,-44,1200,-24,0,3,-40,1115,-110,0,5,-17,1200,-40,0,3,40,1115,-110,0,5,17,1200,-40,0,3,104,1115,-68,0,5,44,1200,-24,0,3,44,1160,33,0,3,36,1160,65,0,3,14,1160,85,0,3,-14,1160,85,0,3,-36,1160,65,0,3,-44,1160,33,0,3,-36,1160,1,0,3,-14,1160,-19,0,3,14,1160,-19,0,3,36,1160,1,0,3,74,1200,32,0,3,60,1200,78,0,3,23,1200,106,0,3,-23,1200,106,0,3,-60,1200,78,0,3,-74,1200,32,0,3,-60,1200,-14,0,3,-23,1200,-42,0,3,23,1200,-42,0,3,60,1200,-14,0,3,89,1260,23,0,3,72,1260,79,0,3,28,1260,113,0,3,-28,1260,113,0,3,-72,1260,79,0,3,-89,1260,23,0,3,-72,1260,-33,0,3,-28,1260,-67,0,3,28,1260,-67,0,3,72,1260,-33,0,3,86,1335,15,0,3,70,1335,70,0,3,27,1335,104,0,3,-27,1335,104,0,3,-70,1335,70,0,3,-86,1335,15,0,3,-70,1335,-40,0,3,-27,1335,-74,0,3,27,1335,-74,0,3,70,1335,-40,0,3,97,1302,12,0,4,78,1302,77,0,4,30,1302,118,0,4,-30,1302,118,0,4,-78,1302,77,0,4,-97,1302,12,0,4,-78,1302,-53,0,4,-30,1302,-94,0,4,30,1302,-94,0,4,78,1302,-53,0,4,98,1350,10,0,4,79,1350,73,0,4,30,1350,112,0,4,-30,1350,112,0,4,-79,1350,73,0,4,-98,1350,10,0,4,-79,1350,-53,0,4,-30,1350,-92,0,4,30,1350,-92,0,4,79,1350,-53,0,4,65,1404,7,0,4,53,1404,51,0,4,20,1404,78,0,4,-20,1404,78,0,4,-53,1404,51,0,4,-65,1404,7,0,4,-53,1404,-37,0,4,-20,1404,-64,0,4,20,1404,-64,0,4,53,1404,-37,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4],indices:[18,27,44,9,5,53,44,11,10,22,15,23,14,23,15,72,29,11,12,59,60,3,64,45,23,18,67,56,8,48,55,10,50,62,46,65,61,58,71,18,44,67,26,67,44,7,56,48,52,8,4,7,8,52,10,9,50,10,5,44,25,19,21,28,27,32,35,32,27,34,69,29,59,20,2,13,2,20,13,12,63,60,63,12,47,17,68,16,27,18,60,65,63,40,38,0,32,0,39,4,70,52,6,56,7,53,50,9,19,23,14,15,25,21,30,43,69,31,34,47,29,47,34,32,39,33,37,31,30,37,30,42,69,42,30,13,63,2,59,12,20,63,46,2,55,4,54,54,4,56,67,36,47,25,22,47,25,47,68,22,23,67,51,53,5,4,55,50,37,42,1,41,31,1,57,70,4,17,16,20,14,21,19,68,19,25,43,29,69,36,31,47,66,45,64,62,2,46,53,70,49,51,70,53,6,70,51,17,72,73,65,60,59,54,56,6,57,50,49,10,55,5,48,8,7,16,13,20,68,24,19,32,35,40,14,64,3,58,15,21,7,52,70,6,7,70,50,57,4,64,58,66,2,62,59,66,58,61,62,65,59,3,45,61,63,65,46,54,51,55,5,9,44,26,44,9,10,11,9,26,9,11,13,24,12,68,12,24,25,15,22,38,35,39,34,31,41,34,41,69,42,69,41,44,28,11,72,11,28,14,3,21,71,21,3,14,15,64,58,64,15,67,43,36,16,17,73,47,22,67,40,0,32,39,0,38,68,17,12,20,12,17,24,13,18,28,32,72,33,72,32,27,73,35,72,33,73,31,36,30,33,39,35,26,11,43,29,43,11,21,71,58,43,67,26,73,27,16,4,8,56,71,3,61,42,41,1,37,1,31,6,51,54,50,53,49,51,5,55,70,57,49,13,16,18,18,23,24,19,24,23,47,29,17,72,17,29,35,73,33,43,30,36,40,35,38,28,44,27,66,61,45,74,75,76,76,75,77,76,77,78,78,77,79,78,79,80,80,79,81,80,81,82,82,81,83,82,83,84,84,83,85,84,85,86,86,85,87,86,87,88,88,87,89,88,89,90,90,89,91,90,91,92,92,91,93,92,93,74,74,93,75,94,104,95,95,104,105,95,105,96,96,105,106,96,106,97,97,106,107,97,107,98,98,107,108,98,108,99,99,108,109,99,109,100,100,109,110,100,110,101,101,110,111,101,111,102,102,111,112,102,112,103,103,112,113,103,113,94,94,113,104,104,114,105,105,114,115,105,115,106,106,115,116,106,116,107,107,116,117,107,117,108,108,117,118,108,118,109,109,118,119,109,119,110,110,119,120,110,120,111,111,120,121,111,121,112,112,121,122,112,122,113,113,122,123,113,123,104,104,123,114,114,124,115,115,124,125,115,125,116,116,125,126,116,126,117,117,126,127,117,127,118,118,127,128,118,128,119,119,128,129,119,129,120,120,129,130,120,130,121,121,130,131,121,131,122,122,131,132,122,132,123,123,132,133,123,133,114,114,133,124,134,144,135,135,144,145,135,145,136,136,145,146,136,146,137,137,146,147,137,147,138,138,147,148,138,148,139,139,148,149,139,149,140,140,149,150,140,150,141,141,150,151,141,151,142,142,151,152,142,152,143,143,152,153,143,153,134,134,153,144,144,154,145,145,154,155,145,155,146,146,155,156,146,156,147,147,156,157,147,157,148,148,157,158,148,158,149,149,158,159,149,159,150,150,159,160,150,160,151,151,160,161,151,161,152,152,161,162,152,162,153,153,162,163,153,163,144,144,163,154,154,164,155,155,164,165,155,165,156,156,165,166,156,166,157,157,166,167,157,167,158,158,167,168,158,168,159,159,168,169,159,169,160,160,169,170,160,170,161,161,170,171,161,171,162,162,171,172,162,172,163,163,172,173,163,173,154,154,173,164]}];function b_({vertices:i,indices:e},t){let n=new st,s=[],r=[];for(let l=0;l<i.length;l+=5)s.push(i[l]/1e3,i[l+1]/1e3,i[l+2]/1e3),r.push(i[l+3],i[l+4]);let o=e.slice();function a(l,c,h,u,f,p,d){let g=s.length/3,A=8;for(let m=0;m<=4;m++){let v=m*Math.PI/4;for(let E=0;E<A;E++){let _=E*Math.PI/4;if(s.push(l+u*Math.sin(v)*Math.cos(_),c+f*Math.cos(v),h+p*Math.sin(v)*Math.sin(_)),r.push(0,d),m===4)continue;let M=g+m*A+E,S=g+m*A+(E+1)%A;m>0&&o.push(M,S,M+A),m<3&&o.push(S,S+A,M+A)}}}if(t===0){a(0,1.317,.018,.112,.032,.119,5),a(0,1.426,.009,.038,.041,.039,6),a(0,1.146,.008,.142,.058,.134,5),a(0,1.233,.131,.021,.024,.021,3);for(let l of[-1,1])a(.04*l,1.265,.112,.037,.019,.016,7)}return n.setAttribute("position",new nt(s,3)),n.setAttribute("fanPart",new nt(r,2)),n.setIndex(o),n.computeVertexNormals(),n}function Cp(i,e,t){let n=Ep.map(b_),s=new bt({roughness:.84,side:wt});s.onBeforeCompile=h=>{h.uniforms.fanClock={value:t},h.vertexShader=`attribute vec2 fanPart; uniform vec4 fanClock;
`+h.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        float seed=fract(dot(instanceMatrix[3].xz,vec2(.371,.793)));
        float phase=seed*31.4;
        float beat=fanClock.x*(3.4+seed*1.6)+phase;
        float response=smoothstep(.04,.85,fanClock.y*(.86+.5*seed));
        vec3 accent=mix(vec3(.64,.025,.045),vec3(.85,.89,.92),step(.46,seed));
        float h2=fract(seed*13.7);
        float h3=fract(seed*23.1);
        vec3 beanieTint=h2<.22?vec3(.64,.04,.06):h2<.44?vec3(.07,.24,.48):h2<.62?vec3(.08,.36,.34):h2<.80?vec3(.76,.56,.12):vec3(.86,.89,.93);
        vec3 scarfTint=h3<.25?vec3(.72,.08,.10):h3<.50?vec3(.04,.16,.28):h3<.75?vec3(.14,.40,.38):vec3(.84,.87,.90);
        vec3 goggleTint=h2<.33?vec3(.018,.034,.052):h2<.66?vec3(.09,.28,.46):vec3(.68,.30,.05);
        if(fanPart.y==1.0) vColor.xyz=vec3(.018,.024,.032);
        if(fanPart.y==2.0) vColor.xyz=mix(vec3(.026,.043,.074),vec3(.082,.10,.12),seed);
        if(fanPart.y==3.0){
          vec3 skin=mix(vec3(.44,.22,.12),vec3(.95,.66,.49),fract(seed*7.0));
          float blush=smoothstep(.04,.09,position.z)*(1.0-smoothstep(1.62,1.68,position.y))*smoothstep(1.53,1.59,position.y);
          vColor.xyz=mix(skin,vec3(.88,.44,.42),blush*.18);
        }
        if(fanPart.y==4.0) vColor.xyz=beanieTint;
        if(fanPart.y==5.0) vColor.xyz=scarfTint;
        if(fanPart.y==6.0) vColor.xyz=mix(vec3(.94),beanieTint,.35);
        if(fanPart.y==7.0) vColor.xyz=goggleTint;
        if(fanPart.y==0.0){
          float torso=1.0-step(.155,abs(position.x));
          float quilt=sin(position.y*52.0+seed*3.0);
          vColor.xyz*=1.0+.12*quilt;
          if(abs(position.x)<.009&&position.z>.03) vColor.xyz=vec3(.035);
          if(seed>.63&&position.y>1.26&&position.y<1.33)vColor.xyz=mix(vColor.xyz,accent,torso*.78);
        }
        float side=sign(position.x);
        float enthusiasm=smoothstep(.12,.58,seed);
        float reach=side>0.0?1.0:enthusiasm;
        float delay=.55+.45*sin(beat*.41);
        float lift=mix(-.83,1.88,response*reach*(.82+.18*sin(beat+side)));
        if(seed>.3&&seed<.52) lift+=.55*delay+.32*sin(beat*1.78)*response;
        if(seed>.84) lift=-.70+.14*sin(beat);
        if(seed<.25&&side>0.0) lift=1.38+.24*sin(beat);
        float angle=side*lift*fanPart.x;
        mat2 wave=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
      `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        objectNormal.xy=wave*objectNormal.xy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec2 shoulder=vec2(side*.142,1.395);
        transformed.xy=shoulder+wave*(position.xy-shoulder);
        transformed.x+=.026*sin(beat*.52)*position.y*.8;
        transformed.y+=response*max(0.0,sin(beat*1.55))*.11;
        transformed.z+=.019*cos(beat*.42)*position.y*.8;
        float turn=.30*sin(phase+fanClock.x*.87)*smoothstep(1.46,1.54,position.y);
        transformed.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*transformed.xz;
      `)};let r=new Map;for(let{supporter:h}of i){if(!h)continue;let[u,,f]=h.origin,p=Math.floor(u/20)+":"+Math.floor(f/16);r.has(p)||r.set(p,[]),r.get(p).push(h)}let o=[],a=new Te,l=new D,c=new ge;for(let h of r.values()){let u=new hn(n[1],s,h.length);h.forEach(({origin:f,direction:p,height:d,coat:g},A)=>{a.makeRotationY(Math.atan2(p[0],p[1]));let m=d/1.74,v=m*(.94+.1*Math.sin(f[0]*12.7));a.scale(l.set(v,m,v)),a.setPosition(...f),u.setMatrixAt(A,a),u.setColorAt(A,c.set(g))}),u.receiveShadow=!0,u.computeBoundingSphere(),u.boundingSphere.radius+=2,e.add(u),o.push(u)}return{stands:o,shapes:n,update(h,u,f=1){let p=[12,30,48][u]*f;for(let d of o){let g=d.boundingSphere,A=p+g.radius+(d.geometry===n[0]?4:0);d.geometry=n[+(h.position.distanceToSquared(g.center)>A*A)]}},dispose(){for(let h of o)e.remove(h),h.dispose();for(let h of n)h.dispose();s.dispose()}}}function ac(i){let e=new Map,t=new Map,n=i.clone();return wp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function wp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)wp(i.children[n],e.children[n],t)}var lc=class extends jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $h(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new cc(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new cc(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new du(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Zi.extractUrlBase(e);o=Zi.resolveURL(c,this.path)}else o=Zi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _i(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Rp){try{o[ut.KHR_BINARY_GLTF]=new pu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:o[u]=new Zh;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[u]=new Au(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[u]=new mu;break;case ut.KHR_MESH_QUANTIZATION:o[u]=new gu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function I_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Wt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Jh=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ss(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new qs(h),c.distance=u;break;case"spot":c=new Xs(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Zh=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return en}extendParams(e,t,n){let s=[];e.color=new ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},$h=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(r,r)}return Promise.all(s)}},eu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},tu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},nu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},iu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,vt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},su=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},ru=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(r[0],r[1],r[2],dn),Promise.all(s)}},ou=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},au=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(r[0],r[1],r[2],dn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,vt)),Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},cu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},hu=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},uu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},fu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},cc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,s.mode,s.filter),p})})}else return null}},du=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ei.TRIANGLES&&c.mode!==ei.TRIANGLE_STRIP&&c.mode!==ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let d of u){let g=new Te,A=new D,m=new pn,v=new D(1,1,1),E=new hn(d.geometry,d.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&A.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),E.setMatrixAt(M,g.compose(A,m,v));let _=null;for(let M in l)if(M==="_COLOR_0"){let S=l[M];E.instanceColor=new Hi(S.array,S.itemSize,S.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let x=E.geometry;_=new st,_.name=x.name;for(let y in x.attributes)_.setAttribute(y,x.attributes[y]);for(let y in x.morphAttributes)_.morphAttributes[y]=x.morphAttributes[y];x.index!==null&&_.setIndex(x.index),_.morphTargetsRelative=x.morphTargetsRelative;for(let y of x.groups)_.addGroup(y.start,y.count,y.materialIndex);x.boundingBox!==null&&(_.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(_.boundingSphere=x.boundingSphere.clone()),_.drawRange.start=x.drawRange.start,_.drawRange.count=x.drawRange.count,_.userData=Object.assign({},x.userData),E.geometry=_}let S=l[M];_.setAttribute(M,new Hi(S.array,S.itemSize,S.normalized))}Et.prototype.copy.call(E,d),this.parser.assignFinalMaterial(E),p.push(E)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Rp="glTF",va=12,bp={JSON:1313821514,BIN:5130562},pu=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-va,r=new DataView(e,va),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===bp.JSON){let c=new Uint8Array(e,va+o,a);this.content=n.decode(c)}else if(l===bp.BIN){let c=va+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Au=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=vu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=vu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],p=yo[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(p){for(let d in p.attributes){let g=p.attributes[d],A=l[d];A!==void 0&&(g.normalized=A)}u(p)},a,c,dn,f)})})}},mu=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},gu=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},hc=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,p=f*u,d=e*c,g=d-c,A=-2*p+3*f,m=p-f,v=1-A,E=m-f+u;for(let _=0;_!==a;_++){let M=o[g+_+a],S=o[g+_+l]*h,x=o[d+_+a],y=o[d+_]*h;r[_]=v*M+E*S+A*x+m*y}return r}},T_=new pn,xu=class extends hc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return T_.fromArray(r).normalize().toArray(r),r}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ip={9728:Nt,9729:yt,9984:to,9985:no,9986:js,9987:un},Tp={33071:Gn,33648:Nr,10497:zn},Xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},B_={CUBICSPLINE:void 0,LINEAR:ks,STEP:Os},qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function R_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),i.DefaultMaterial}function lr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function D_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function L_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function P_(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yh(t.attributes):e=i.indices+":"+Yh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Yh(i.targets[n]);return e}function Yh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _u(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function F_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var N_=new Te,yu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new I_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ci(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new na(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _i(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return lr(r,a,s),Bi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Zi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Xh[s.type],a=yo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new tt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Xh[s.type],c=yo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,d=s.normalized===!0,g,A;if(p&&p!==u){let m=Math.floor(f/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,E=t.cache.get(v);E||(g=new c(a,m*p,s.count*p/h),E=new Qs(g,p/h),t.cache.add(v,E)),A=new gs(E,l,f%p/h,d)}else a===null?g=new c(s.count*l):g=new c(a,f,s.count*l),A=new tt(g,l,d);if(s.sparse!==void 0){let m=Xh.SCALAR,v=yo[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,M=new v(o[1],E,s.sparse.count*m),S=new c(o[2],_,s.sparse.count*l);a!==null&&(A=new tt(A.array.slice(),A.itemSize,A.normalized)),A.normalized=!1;for(let x=0,y=M.length;x<y;x++){let B=M[x];if(A.setX(B,S[x*l]),l>=2&&A.setY(B,S[x*l+1]),l>=3&&A.setZ(B,S[x*l+2]),l>=4&&A.setW(B,S[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}A.normalized=d}return A})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ip[f.magFilter]||yt,h.minFilter=Ip[f.minFilter]||un,h.wrapS=Tp[f.wrapS]||zn,h.wrapT=Tp[f.wrapT]||zn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==yt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(p,d){t.parse(f,p,d)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(p,d){let g=p;t.isImageBitmapLoader===!0&&(g=function(A){let m=new Ht(A);m.needsUpdate=!0,p(m)}),t.load(Zi.resolveURL(f,r.path),g,void 0,d)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Bi(f,o),f.userData.mimeType=o.mimeType||F_(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Xr,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Kr,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let u=s[ut.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ge(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],dn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wt);let h=r.alphaMode||qh.OPAQUE;if(h===qh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===qh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==en&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ye(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==en&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==en){let u=r.emissiveFactor;a.emissive=new ge().setRGB(u[0],u[1],u[2],dn)}return r.emissiveTexture!==void 0&&o!==en&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Bi(u,r),t.associations.set(u,{materials:e}),r.extensions&&lr(s,u,r),u})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Bp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=P_(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Bp(new st,c,t),c.mode===ei.TRIANGLE_STRIP?f=f.then(p=>Kh(p,ua)):c.mode===ei.TRIANGLE_FAN&&(f=f.then(p=>Kh(p,Ao))),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?R_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,d=h.length;p<d;p++){let g=h[p],A=o[p],m,v=c[p];if(A.mode===ei.TRIANGLES||A.mode===ei.TRIANGLE_STRIP||A.mode===ei.TRIANGLE_FAN||A.mode===void 0){let E=r.isSkinnedMesh===!0,_=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");E&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=E&&_?new Vs(g,v):new At(g,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(A.mode===ei.LINES)m=new xs(g,v);else if(A.mode===ei.LINE_STRIP)m=new Hs(g,v);else if(A.mode===ei.LINE_LOOP)m=new Ko(g,v);else if(A.mode===ei.POINTS)m=new bn(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+A.mode);Object.keys(m.geometry.morphAttributes).length>0&&L_(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Bi(m,r),A.extensions&&lr(s,m,A),t.assignFinalMaterial(m),u.push(m)}for(let p=0,d=u.length;p<d;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&lr(s,u[0],r),u[0];let f=new Qn;r.extensions&&lr(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,d=u.length;p<d;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Zt(ec.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ji(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Te;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Wo(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let p=s.channels[u],d=s.samplers[p.sampler],g=p.target,A=g.node,m=s.parameters!==void 0?s.parameters[d.input]:d.input,v=s.parameters!==void 0?s.parameters[d.output]:d.output;g.node!==void 0&&(o.push(this.getDependency("node",A)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(d),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],d=u[2],g=u[3],A=u[4],m=[];for(let E=0,_=f.length;E<_;E++){let M=f[E],S=p[E],x=d[E],y=g[E],B=A[E];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let b=n._createAnimationTracks(M,S,x,y,B);if(b)for(let R=0;R<b.length;R++)m.push(b[R])}let v=new $o(r,void 0,m);return Bi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,N_)});for(let p=0,d=u.length;p<d;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,d=u[0];h.pivot=new D().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],d.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Wr:c.length>1?h=new Qn:c.length===1?h=c[0]:h=new Et,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Bi(h,r),r.extensions&&lr(n,h,r),r.matrix!==void 0){let u=new Te;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Qn;n.name&&(r.name=s.createUniqueName(n.name)),Bi(r,n),n.extensions&&lr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(ac(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,p]of s.associations)(f instanceof wn||f instanceof Ht)&&u.set(f,p);return h.traverse(f=>{let p=s.associations.get(f);p!=null&&u.set(f,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Bs[r.path]===Bs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Bs[r.path]){case Bs.weights:h=Xi;break;case Bs.rotation:h=qi;break;case Bs.translation:case Bs.scale:h=ys;break;default:n.itemSize===1?h=Xi:h=ys;break}let u=s.interpolation!==void 0?B_[s.interpolation]:ks,f=this._getArrayFromAccessor(n);for(let p=0,d=l.length;p<d;p++){let g=new h(l[p]+"."+Bs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_u(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof qi?xu:hc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function U_(i,e,t){let n=e.attributes,s=new Cn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=_u(yo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,d=f.max;if(p!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(d[2]))),f.normalized){let g=_u(yo[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new _n;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Bp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=vu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return it.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Bi(i,e),U_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?D_(i,e.targets,t):i})}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.3
*/var ti=Uint8Array,So=Uint16Array,O_=Int32Array,Dp=new ti([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Lp=new ti([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),k_=new ti([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Pp=function(i,e){for(var t=new So(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new O_(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Fp=Pp(Dp,2),Np=Fp.b,G_=Fp.r;Np[28]=258,G_[258]=28;var Up=Pp(Lp,0),Q_=Up.b,xE=Up.r,Eu=new So(32768);for(It=0;It<32768;++It)rs=(It&43690)>>1|(It&21845)<<1,rs=(rs&52428)>>2|(rs&13107)<<2,rs=(rs&61680)>>4|(rs&3855)<<4,Eu[It]=((rs&65280)>>8|(rs&255)<<8)>>1;var rs,It,_a=(function(i,e,t){for(var n=i.length,s=0,r=new So(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new So(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new So(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],u=o[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Eu[u]>>l]=c}else for(a=new So(n),s=0;s<n;++s)i[s]&&(a[s]=Eu[o[i[s]-1]++]>>15-i[s]);return a}),ya=new ti(288);for(It=0;It<144;++It)ya[It]=8;var It;for(It=144;It<256;++It)ya[It]=9;var It;for(It=256;It<280;++It)ya[It]=7;var It;for(It=280;It<288;++It)ya[It]=8;var It,Op=new ti(32);for(It=0;It<32;++It)Op[It]=5;var It;var z_=_a(ya,9,1);var V_=_a(Op,5,1),Su=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ui=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Mu=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},H_=function(i){return(i+7)/8|0},W_=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new ti(i.subarray(e,t))};var K_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],fi=function(i,e,t){var n=new Error(e||K_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,fi),!t)throw n;return n},X_=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new ti(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new ti(s*3));var c=function(be){var Je=t.length;if(be>Je){var Qe=new ti(Math.max(Je*2,be));Qe.set(t),t=Qe}},h=e.f||0,u=e.p||0,f=e.b||0,p=e.l,d=e.d,g=e.m,A=e.n,m=s*8;do{if(!p){h=ui(i,u,1);var v=ui(i,u+1,3);if(u+=3,v)if(v==1)p=z_,d=V_,g=9,A=5;else if(v==2){var S=ui(i,u,31)+257,x=ui(i,u+10,15)+4,y=S+ui(i,u+5,31)+1;u+=14;for(var B=new ti(y),b=new ti(19),R=0;R<x;++R)b[k_[R]]=ui(i,u+R*3,7);u+=x*3;for(var F=Su(b),O=(1<<F)-1,I=_a(b,F,1),R=0;R<y;){var V=I[ui(i,u,O)];u+=V&15;var E=V>>4;if(E<16)B[R++]=E;else{var G=0,U=0;for(E==16?(U=3+ui(i,u,3),u+=2,G=B[R-1]):E==17?(U=3+ui(i,u,7),u+=3):E==18&&(U=11+ui(i,u,127),u+=7);U--;)B[R++]=G}}var J=B.subarray(0,S),k=B.subarray(S);g=Su(J),A=Su(k),p=_a(J,g,1),d=_a(k,A,1)}else fi(1);else{var E=H_(u)+4,_=i[E-4]|i[E-3]<<8,M=E+_;if(M>s){l&&fi(0);break}a&&c(f+_),t.set(i.subarray(E,M),f),e.b=f+=_,e.p=u=M*8,e.f=h;continue}if(u>m){l&&fi(0);break}}a&&c(f+131072);for(var Y=(1<<g)-1,Q=(1<<A)-1,q=u;;q=u){var G=p[Mu(i,u)&Y],oe=G>>4;if(u+=G&15,u>m){l&&fi(0);break}if(G||fi(2),oe<256)t[f++]=oe;else if(oe==256){q=u,p=null;break}else{var W=oe-254;if(oe>264){var R=oe-257,ne=Dp[R];W=ui(i,u,(1<<ne)-1)+Np[R],u+=ne}var le=d[Mu(i,u)&Q],Se=le>>4;le||fi(3),u+=le&15;var k=Q_[Se];if(Se>3){var ne=Lp[Se];k+=Mu(i,u)&(1<<ne)-1,u+=ne}if(u>m){l&&fi(0);break}a&&c(f+131072);var ie=f+W;if(f<k){var we=r-k,de=Math.min(k,ie);for(we+f<0&&fi(3);f<de;++f)t[f]=n[we+f]}for(;f<ie;++f)t[f]=t[f-k]}}e.l=p,e.p=q,e.b=f,e.f=h,p&&(h=1,e.m=g,e.d=d,e.n=A)}while(!h);return f!=t.length&&o?W_(t,0,f):t.subarray(0,f)};var q_=new ti(0);var Y_=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&fi(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&fi(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function kp(i,e){return X_(i.subarray(Y_(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var J_=typeof TextDecoder<"u"&&new TextDecoder,Z_=0;try{J_.decode(q_,{stream:!0}),Z_=1}catch{}var In=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},j_=new Ji(-1,1,1,-1,0,1),Cu=class extends st{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}},$_=new Cu,Ri=class{constructor(e){this._mesh=new At($_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,j_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ni=class extends In{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wn.clone(e.uniforms),this.material=new mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ri(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Rs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ey=`
  varying vec2 coords;
  void main(){coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,ty={name:"SkiTemporalResolve",uniforms:{tDiffuse:{value:null},previous:{value:null},pixel:{value:new ye},jitterUV:{value:new ye},inverseProjection:{value:new Te},previousClipFromView:{value:new Te},athlete:{value:new D},useHistory:{value:!1}},vertexShader:ey,fragmentShader:`
    varying vec2 coords;
    uniform sampler2D tDiffuse,previous;
    uniform vec2 pixel,jitterUV;
    uniform mat4 inverseProjection,previousClipFromView;
    uniform vec3 athlete;
    uniform bool useHistory;

    // Prevent an invalid HDR highlight from spreading through the history
    // or the neighbourhood variance estimate across successive frames.
    vec3 finiteColor(vec3 color,vec3 fallback) {
      return all(lessThanEqual(abs(color),vec3(65000.)))?color:fallback;
    }
    vec3 localColor(vec3 rgb) {
      return vec3(dot(rgb,vec3(.25,.5,.25)),.5*(rgb.r-rgb.b),.5*rgb.g-.25*(rgb.r+rgb.b));
    }
    vec3 rgbColor(vec3 c) {
      return vec3(c.x+c.y-c.z,c.x+c.z,c.x-c.y-c.z);
    }
    void main() {
      vec4 sampleNow=texture2D(tDiffuse,coords);
      sampleNow.rgb=finiteColor(sampleNow.rgb,finiteColor(texture2D(tDiffuse,coords+vec2(pixel.x,0.)).rgb,vec3(0.)));
      gl_FragColor=sampleNow;
      if(!useHistory)return;

      vec3 ray=(inverseProjection*vec4(coords*2.-1.,1.,1.)).xyz;
      vec3 positionVS=ray*(-sampleNow.a/ray.z);
      // Sample at the unjittered centre on the moving model. Without a
      // skeletal velocity buffer this avoids stair-stepping and ghost trails.
      float background=smoothstep(2.05,2.7,distance(positionVS,athlete));
      if(background<1.) {
        vec3 stable=texture2D(tDiffuse,coords-jitterUV).rgb;
        gl_FragColor.rgb=mix(finiteColor(stable,sampleNow.rgb),sampleNow.rgb,background);
        if(background==0.)return;
      }
      vec4 lastClip=previousClipFromView*vec4(positionVS,1.);
      if(lastClip.w<=0.)return;
      vec2 uv=lastClip.xy/lastClip.w*.5+.5;
      if(any(greaterThan(abs(uv-.5),vec2(.5)-.5*pixel)))return;

      vec4 history=texture2D(previous,uv);
      float depthChange=abs(history.a-lastClip.w)/max(1.,lastClip.w);
      if(!(depthChange<=.024))return;

      // Bound the old illumination to the current neighbourhood in YCoCg,
      // including variance clipping for disocclusions and moving snow.
      vec3 current=localColor(gl_FragColor.rgb);
      vec3 lo=current,hi=current,sum=current,moment=current*current;
      for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
        if(x==0&&y==0)continue;
        vec3 neighbour=texture2D(tDiffuse,coords+vec2(float(x),float(y))*pixel).rgb;
        vec3 c=localColor(finiteColor(neighbour,sampleNow.rgb));
        lo=min(lo,c);hi=max(hi,c);
        sum+=c;moment+=c*c;
      }
      vec3 mean=sum/9.;
      vec3 sigma=sqrt(max(moment/9.-mean*mean,vec3(0.)));
      vec3 prior=localColor(finiteColor(history.rgb,sampleNow.rgb));
      vec3 clipped=clamp(prior,max(lo,mean-1.35*sigma),min(hi,mean+1.35*sigma));
      float changed=abs(current.x-prior.x)/(.09+max(current.x,prior.x));
      float motion=length((coords-uv)/pixel);
      float retention=.85*background*(1.-smoothstep(.004,.024,depthChange));
      retention*=1.-.77*smoothstep(.22,.85,changed);
      retention*=1.-.62*smoothstep(3.,32.,motion);
      gl_FragColor.rgb=max(vec3(0.),rgbColor(mix(current,clipped,retention)));
    }`},Gp=[[0,-.17],[-.25,.17],[.25,-.39],[-.375,-.056],[.125,.28],[-.125,-.28],[.375,.056],[0,.39]],uc=class extends ni{constructor(){super(ty),this.material.depthTest=!1,this.material.depthWrite=!1,this.copy=new ni(Rs),this.copy.material.depthTest=!1,this.copy.material.depthWrite=!1,this.history=new Lt(1,1,{depthBuffer:!1,type:Ct}),this.projection=new Te,this.previousClip=new Te,this.eye=new D,this.orientation=new pn,this.frame=0,this.lastTime=-1/0}setSize(e,t){this.uniforms.pixel.value.set(1/e,1/t),this.history.setSize(e,t),this.lastTime=-1/0}begin(e,{actor:t,still:n,viewId:s,day:r,weather:o}){let a=performance.now(),l=t&&t.tick>this.lastTick&&t.tick-this.lastTick<.16,c=a-this.lastTime<175&&s===this.viewId&&r===this.day&&o===this.weather&&e.position.distanceToSquared(this.eye)<25&&Math.abs(e.quaternion.dot(this.orientation))>.997&&Math.abs(e.fov-this.fov)<3;if(this.lastTick=t?.tick,this.lastTime=a,this.viewId=s,this.day=r,this.weather=o,this.eye.copy(e.position),this.orientation.copy(e.quaternion),this.fov=e.fov,this.enabled=!!(l&&c&&!n),!this.enabled){this.frame=0;return}this.projection.copy(e.projectionMatrix);let h=this.uniforms;if(h.useHistory.value=this.frame>0,h.jitterUV.value.set(0,0),this.frame>0){let u=Gp[(this.frame-1)%Gp.length],f=h.jitterUV.value.fromArray(u).multiply(h.pixel.value);e.projectionMatrix.elements[8]+=2*f.x,e.projectionMatrix.elements[9]+=2*f.y,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}h.inverseProjection.value.copy(e.projectionMatrixInverse),h.previousClipFromView.value.multiplyMatrices(this.previousClip,e.matrixWorld),h.athlete.value.set(t.x,t.y+.73,t.z??0).applyMatrix4(e.matrixWorldInverse),this.previousClip.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frame++}restore(e){this.enabled&&(e.projectionMatrix.copy(this.projection),e.projectionMatrixInverse.copy(this.projection).invert())}render(e,t,n){this.uniforms.previous.value=this.frame>1?this.history.texture:n.texture,super.render(e,t,n),this.copy.render(e,this.history,t)}dispose(){this.history.dispose(),this.copy.dispose(),super.dispose()}};var Sa=class extends In{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},fc=class extends In{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ye);this._width=n.width,this._height=n.height,t=new Lt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ct}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ni(Rs),this.copyPass.material.blending=ji,this.timer=new ia}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sa!==void 0&&(o instanceof Sa?n=!0:o instanceof fc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ma={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var pc=class extends In{constructor(){super(),this.isOutputPass=!0,this.uniforms=Wn.clone(Ma.uniforms),this.material=new Yr({name:Ma.name,uniforms:this.uniforms,vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader}),this._fsQuad=new Ri(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===la?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===aa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ac=class extends In{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ge}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Ea={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new ye(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Ca={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new ye(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},mc={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new ye(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var gc=class extends In{constructor(){super(),this._edgesRT=new Lt(1,1,{depthBuffer:!1,type:Ct}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Lt(1,1,{depthBuffer:!1,type:Ct}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new Ht,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=yt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new Ht,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Nt,this._searchTexture.minFilter=Nt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Wn.clone(Ea.uniforms),this._materialEdges=new mt({defines:Object.assign({},Ea.defines),uniforms:this._uniformsEdges,vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader}),this._uniformsWeights=Wn.clone(Ca.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new mt({defines:Object.assign({},Ca.defines),uniforms:this._uniformsWeights,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this._uniformsBlend=Wn.clone(mc.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new mt({uniforms:this._uniformsBlend,vertexShader:mc.vertexShader,fragmentShader:mc.fragmentShader}),this._fsQuad=new Ri(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var Qp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Mo=class i extends In{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Lt(r,o,{type:Ct,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Lt(r,o,{type:Ct,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Lt(r,o,{type:Ct,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Qp;this.highPassUniforms=Wn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ye(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wn.clone(Rs.uniforms),this.blendMaterial=new mt({uniforms:this.copyUniforms,vertexShader:Rs.vertexShader,fragmentShader:Rs.fragmentShader,premultipliedAlpha:!0,blending:gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ge,this._oldClearAlpha=1,this._basic=new en,this._fsQuad=new Ri(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ye(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new mt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Mo.BlurDirectionX=new ye(1,0);Mo.BlurDirectionY=new ye(0,1);var ny={name:"SkiGTAO",uniforms:{tDiffuse:{value:null},tDepth:{value:null},inverseProjection:{value:new Te},sunScreen:{value:new D},size:{value:new ye},focalPixels:{value:0},packDepth:{value:!1}},vertexShader:`
    varying vec2 coords;
    void main() {
      coords=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }`,fragmentShader:`
    varying vec2 coords;
    uniform sampler2D tDiffuse,tDepth;
    uniform mat4 inverseProjection;
    uniform vec2 size;
    uniform float focalPixels;
    uniform vec3 sunScreen;
    uniform bool packDepth;
    const float halfPi=1.570796327;

    vec3 surface(vec2 uv) {
      float z=texture2D(tDepth,uv).r;
      vec4 p=inverseProjection*vec4(uv*2.-1.,z*2.-1.,1.);
      return p.xyz/p.w;
    }

    // Use the nearest depth difference at silhouettes, where a quad
    // derivative can cross from the athlete onto the slope behind.
    vec3 slopeAt(vec3 p,vec2 offset) {
      vec3 a=p-surface(coords-offset);
      vec3 b=surface(coords+offset)-p;
      return abs(a.z)<abs(b.z)?a:b;
    }

    float horizon(vec3 p,vec3 eyeDir,vec2 direction,float radius,float baseline) {
      float peak=baseline;
      for(int k=1;k<=3;k++){
        float fraction=float(k)/3.;
        vec2 shift=round(direction*mix(1.,radius,fraction*fraction));
        vec2 uv=coords+shift/size;
        if(any(greaterThan(abs(uv-.5),vec2(.5))))continue;
        vec3 delta=surface(uv)-p;
        float len=max(.001,length(delta));
        float cosAngle=(dot(delta,eyeDir)-.008)/len;
        float weight=1.-smoothstep(.2,1.25,len);
        peak=max(peak,mix(baseline,cosAngle,weight));
      }
      return acos(clamp(peak,-1.,1.));
    }
    float visibilityIntegral(float angle,float n) {
      return .25*(cos(n)-cos(2.*angle-n)+2.*angle*sin(n));
    }
    float occlusion(vec3 p,vec3 normal){
      vec3 eyeDir=normalize(-p);
      float radius=clamp(focalPixels*.82/max(-p.z,1.),3.,31.);
      // Interleave slice orientations so individual taps do not leave rings.
      float rotation=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
      float visible=0.,open=0.;
      for(int i=0;i<3;i++){
        float angle=(float(i)+rotation)*1.04719755;
        vec2 dir=vec2(cos(angle),sin(angle));
        vec3 axis=normalize(cross(eyeDir,vec3(dir,0.)));
        vec3 tangent=cross(axis,eyeDir);
        vec2 projected=vec2(dot(normal,tangent),max(.001,dot(normal,eyeDir)));
        float weight=length(projected);
        float n=atan(projected.x,projected.y);
        float right=horizon(p,eyeDir,dir,radius,cos(halfPi+n));
        float left=horizon(p,eyeDir,-dir,radius,cos(halfPi-n));
        visible+=weight*(visibilityIntegral(right,n)+visibilityIntegral(-left,n));
        open+=weight*(visibilityIntegral(halfPi+n,n)+visibilityIntegral(n-halfPi,n));
      }
      return clamp(1.-visible/max(.001,open),0.,.68)*(1.-smoothstep(42.,94.,-p.z));
    }
    void main() {
      vec3 p=surface(coords);
      vec3 color=texture2D(tDiffuse,coords).rgb;
      if(-p.z<94.) {
        vec3 dx=slopeAt(p,vec2(1./size.x,0.));
        vec3 dy=slopeAt(p,vec2(0.,1./size.y));
        vec3 area=cross(dx,dy);
        if(dot(area,area)>1e-15){
          float brightness=max(color.r,max(color.g,color.b));
          float diffuse=1.-smoothstep(.65,2.4,brightness);
          color*=1.-.44*diffuse*occlusion(p,normalize(area));
        }
      }
      // Reuse scene depth to stop shafts at the skyline and keep near objects clear.
      if(sunScreen.z>0.&&-p.z>10.) {
        vec2 offset=(coords-sunScreen.xy)*size/focalPixels;
        float distanceFromSun=length(offset);
        if(distanceFromSun<.64) {
          float openSky=0.;
          for(int i=0;i<6;i++) {
            vec2 uv=mix(coords,sunScreen.xy,(float(i)+.5)/6.);
            openSky+=step(.9999999,texture2D(tDepth,uv).r);
          }
          float source=step(.9999999,texture2D(tDepth,sunScreen.xy).r);
          float angle=atan(offset.x,max(.001,-offset.y));
          float fan=.6+.23*cos(angle*17.)+.17*sin(angle*29.);
          float haze=openSky/6.*fan*smoothstep(10.,85.,-p.z)*smoothstep(.0,.08,-offset.y);
          float flare=.105*exp(-distanceFromSun*6.2)+.032*exp(-distanceFromSun*2.4);
          color+=vec3(1.,.63,.27)*source*sunScreen.z*(haze*.24+flare)
            *(1.-smoothstep(.16,.68,distanceFromSun));
        }
      }
      gl_FragColor=vec4(color,packDepth?-p.z:1.);
    }`},wu=class extends ni{constructor(){super(ny),this.material.depthTest=!1,this.material.depthWrite=!1}setSize(e,t){this.uniforms.size.value.set(e,t)}render(e,t,n){this.uniforms.tDepth.value=n.depthTexture,super.render(e,t,n)}},bu=`
  varying vec2 coords;
  void main() {coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`,Iu=class extends ni{constructor(e,t){super({uniforms:{tDiffuse:{value:null},tGlow:{value:null}},vertexShader:bu,fragmentShader:`
      varying vec2 coords;
      uniform sampler2D tDiffuse,tGlow;
      void main() {
        vec4 scene=texture2D(tDiffuse,coords);
        gl_FragColor=vec4(scene.rgb+.46*texture2D(tGlow,coords).rgb,scene.a);
      }
    `}),this.material.depthTest=!1,this.material.depthWrite=!1,this.camera=e,this.sources=t,this.point=new D,this.projected=Array.from({length:t.length+1},()=>new at),this.mask=new Lt(32,32,{type:Ct,depthBuffer:!1}),this.glow=new Mo(new ye(32,32),.58,.35,.33),this.emission=new ni({uniforms:{tDepth:{value:null},tScene:{value:null},size:{value:new ye},clipPlanes:{value:new ye(e.near,e.far)},points:{value:this.projected},tints:{value:t.map(n=>n.color)}},vertexShader:bu,fragmentShader:`
      varying vec2 coords;
      uniform sampler2D tDepth,tScene;
      uniform vec2 size,clipPlanes;
      uniform vec4 points[${t.length+1}];
      uniform vec3 tints[${t.length}];
      float depthAt(vec2 uv) {
        float n=clipPlanes.x,f=clipPlanes.y;
        return n*f/(f+(n-f)*texture2D(tDepth,uv).r);
      }
      float core(vec4 source) {
        vec2 d=(coords-source.xy)*size/max(.1,source.w);
        return 1.0-smoothstep(.06,1.0,dot(d,d));
      }
      float streak(vec4 source) {
        vec2 d=(coords-source.xy)*size/max(.1,source.w);
        return exp(-abs(d.x)*.26)*exp(-abs(d.y)*2.8);
      }
      void main() {
        vec3 light=vec3(0.0);
        float surface=depthAt(coords);
        for(int i=0;i<${t.length};i++) {
          vec4 source=points[i];
          if(source.w>0.0&&source.z<=surface+.46) {
            float c=core(source);
            float anam=streak(source)*.16;
            light+=tints[i]*(3.5*c+anam*vec3(.78,.90,1.08));
          }
        }
        vec4 lens=points[${t.length}];
        float glint=lens.w>0.0&&lens.z<=surface+.12?core(lens):0.0;
        if(glint>0.0) {
          vec3 reflection=texture2D(tScene,coords).rgb;
          float luminance=dot(reflection,vec3(.2126,.7152,.0722));
          light+=reflection*glint*smoothstep(.51,1.4,luminance)*.75;
        }
        gl_FragColor=vec4(light,1.0);
      }
    `}),this.emission.material.depthTest=!1,this.emission.material.depthWrite=!1,this.emission.uniforms.points.value=this.projected}setSize(e,t){let n=this.resolutionScale??.52,s=Math.max(32,Math.round(e*n)),r=Math.max(32,Math.round(t*n));this.mask.setSize(s,r),this.glow.setSize(s,r),this.emission.uniforms.size.value.set(s,r)}project(e,t,n){let{camera:s,point:r,mask:o}=this,a=-r.copy(e).applyMatrix4(s.matrixWorldInverse).z;if(a<=s.near){n.set(0,0,0,0);return}r.applyMatrix4(s.projectionMatrix);let l=o.height*.5*s.projectionMatrix.elements[5];n.set(r.x*.5+.5,r.y*.5+.5,a,Math.max(.85,l*t/a))}hasVisibleSource(){this.sources.forEach(({position:t,radius:n},s)=>this.project(t,n,this.projected[s]));let e=this.projected.at(-1);return this.visor?this.project(this.visor,.095,e):e.set(0,0,0,0),this.projected.some(({x:t,y:n,w:s})=>{if(!s)return!1;let r=s/this.mask.width,o=s/this.mask.height;return t>=-r&&t<=1+r&&n>=-o&&n<=1+o})}render(e,t,n){let{emission:s,glow:r,mask:o}=this;s.uniforms.tDepth.value=this.sceneTarget.depthTexture,s.uniforms.tScene.value=this.sceneTarget.texture,s.render(e,o,null),r.render(e,null,o,0,!1),this.uniforms.tGlow.value=o.texture,super.render(e,t,n)}dispose(){this.mask.dispose(),this.glow.dispose(),this.emission.dispose(),super.dispose()}};function Tu(i,e,t,n){let s=new Lt(1,1,{type:Ct,depthTexture:new li(1,1,Hn)}),r=new dc(i,s),o=new wu,a=new Iu(t,n),l=new gc;l._materialEdges.defines.SMAA_THRESHOLD="0.075";let c=new ni({uniforms:{tDiffuse:{value:null},shadowTint:{value:new D(.95,.98,1.04)},highTint:{value:new D(1.03,1,.96)},grain:{value:.014},seed:{value:0}},vertexShader:bu,fragmentShader:`
      varying vec2 coords;
      uniform sampler2D tDiffuse;
      uniform vec3 shadowTint,highTint;
      uniform float grain,seed;
      void main() {
        vec4 tex=texture2D(tDiffuse,coords);
        vec3 col=max(vec3(0.0),tex.rgb);
        float luma=dot(col,vec3(.2126,.7152,.0722));
        col*=mix(shadowTint,highTint,smoothstep(.18,.86,luma));
        col=col/(1.0+col*.09);
        float g=fract(sin(dot(gl_FragCoord.xy+seed,vec2(12.9898,78.233)))*43758.5453)-.5;
        col+=g*grain*(1.0-smoothstep(.25,.92,luma)*.65);
        gl_FragColor=vec4(max(vec3(0.0),col),tex.a);
      }`}),h=new pc,u=new Ac(e,t),f=new uc,p=[u,o,a,f,l,c,h];r.setPixelRatio(1),r.setSize(32,32);for(let A of p)r.addPass(A);let d=0,g=0;return{prepareNight(){let A=p.map(E=>E.enabled),m=r.renderToScreen,v=i.getRenderTarget();try{r.renderToScreen=!1;for(let E of p)E.enabled=E===a;a.sceneTarget=r.readBuffer,r.render(0)}finally{p.forEach((E,_)=>{E.enabled=A[_]}),r.renderToScreen=m,i.setRenderTarget(v)}},render(A,m,v,E,_,M,S={}){let x=Math.max(32,i.domElement.width),y=Math.max(32,i.domElement.height),B=M?.22:v===2?.46:.3;if(x!==d||y!==g?(a.resolutionScale=B,d=x,g=y,r.setSize(x,y)):a.resolutionScale!==B&&(a.resolutionScale=B,a.setSize(x,y)),o.enabled=v===2&&!M,o.enabled&&x*y<=42e5&&S.actor&&!S.still?f.begin(t,S):(f.enabled=!1,f.lastTime=-1/0),o.enabled){let b=o.uniforms.sunScreen.value;if(b.set(0,0,0),S.sun&&S.weather!=="fog"&&(S.day==="dawn"||S.day==="sunset")){let R=S.weather==="clear"?1:S.weather==="overcast"?.5:.38;if(b.copy(S.sun).transformDirection(t.matrixWorldInverse),b.z<-.1){b.applyMatrix4(t.projectionMatrix);let F=Math.max(Math.abs(b.x),Math.abs(b.y));b.set(.5+.5*b.x,.5+.5*b.y,Math.min(1,Math.max(0,(1-F)*8))*R)}else b.z=0}o.uniforms.packDepth.value=f.enabled,o.uniforms.inverseProjection.value.copy(t.projectionMatrixInverse),o.uniforms.focalPixels.value=A.focal*y/m}if(c.enabled=!M,c.enabled){let b=S.day==="dawn"||S.day==="sunset";E?(c.uniforms.shadowTint.value.set(.92,.96,1.06),c.uniforms.highTint.value.set(1.01,1.01,1.03),c.uniforms.grain.value=.022):b?(c.uniforms.shadowTint.value.set(.94,.95,1.05),c.uniforms.highTint.value.set(1.06,1,.93),c.uniforms.grain.value=.014):(c.uniforms.shadowTint.value.set(.96,.99,1.04),c.uniforms.highTint.value.set(1.03,1.01,.97),c.uniforms.grain.value=.01),c.uniforms.seed.value=S.still?0:(S.actor?.tick??0)*17.3%100}a.visor=_,a.enabled=!!E&&a.hasVisibleSource(),a.sceneTarget=r.readBuffer,a.glow.strength=v===2?.49:.38;try{r.render()}finally{f.restore(t)}},dispose(){for(let A of p)A.dispose();r.dispose()}}}var Tn=(i,e,t)=>Math.max(e,Math.min(t,i)),iy=(i,e,t)=>i+(e-i)*t,sy=(i,e,t)=>{let n=Tn((t-i)/(e-i),0,1);return n*n*(3-2*n)},Bu={dawn:{sun:[1,.086,-.25],horizon:[.86,.42,.24],zenith:[.042,.15,.36],low:[.19,.24,.4],cloud:[1,.54,.36],glare:[1,.43,.17],fog:12759736,ambient:11453424,ground:7240860,direct:16759934,key:2.62,hemi:1.18,fill:.4,exposure:1.09,disc:3.6,night:0},day:{sun:[-.48,.8,-.33],horizon:[.35,.58,.85],zenith:[.028,.175,.48],low:[.21,.33,.47],cloud:[.97,1.02,1.08],glare:[.72,.5,.31],fog:10864350,ambient:12639999,ground:7637667,direct:16773596,key:3.22,hemi:1.48,fill:.33,exposure:1.03,disc:5.2,night:0},sunset:{sun:[1,.078,.28],horizon:[.94,.33,.18],zenith:[.055,.1,.31],low:[.22,.19,.3],cloud:[1,.5,.34],glare:[1,.33,.14],fog:13084592,ambient:10400482,ground:7499402,direct:16753508,key:2.9,hemi:1.08,fill:.42,exposure:1.14,disc:4.3,night:0},night:{sun:[1,.076,-.19],horizon:[.018,.042,.096],zenith:[.002,.008,.034],low:[.009,.018,.041],cloud:[.022,.042,.085],glare:[.048,.082,.16],fog:1847117,ambient:10402022,ground:4479093,direct:11848703,key:.58,hemi:.56,fill:.26,exposure:1.16,disc:1.42,night:1}},Ru={clear:{cover:.16,fog:.00113,haze:0,key:1,diffuse:0},overcast:{cover:.84,fog:.00182,haze:.24,key:.42,diffuse:.3},snow:{cover:.92,fog:.0052,haze:.61,key:.32,diffuse:.33},fog:{cover:.72,fog:.0145,haze:.81,key:.35,diffuse:.24}};function ry(){let e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let s=0;s<64;s++){let r=Math.hypot(s-31.5,n-31.5)/32,o=(.5*Math.exp(-r*r*36)+.32*Math.exp(-r*r*9)+.18*Math.exp(-r*r*2.6))*(1-sy(.52,1,r)),a=(n*64+s)*4;e.set([255,255,255,Math.round(o*255)],a)}let t=new Jn(e,64,64,qt);return t.minFilter=t.magFilter=yt,t.needsUpdate=!0,t}function zp(i,e,t,n,s,r){let o=new D,a=new D,l=new ge,c=new ge,h="",u=Bu.day,f=Ru.clear,p=ry(),d=new Zo(1,1,28,1,!1),g=new D(0,1,0),A=new D,m=e.map(({source:_,target:M},S)=>{let x=new Xs(S%2?16769729:13821695,0,S<4?85:113,S===0?.52:.6,.73,1.44);x.position.fromArray(_),x.target.position.fromArray(M),x.visible=!1,i.add(x,x.target);let y=new xi(new ai({map:p,color:x.color,transparent:!0,depthWrite:!1,blending:gn,fog:!1}));y.position.fromArray(_),y.scale.set(2.3,2.3,1),y.visible=!1,i.add(y);let B=new xi(new ai({map:p,color:16774633,transparent:!0,depthWrite:!1,blending:gn,toneMapped:!1,fog:!1}));B.position.fromArray(_),B.scale.set(.88,.52,1),B.visible=!1,i.add(B);let b=new At(d,new mt({transparent:!0,depthWrite:!1,side:wt,forceSinglePass:!0,blending:gn,uniforms:{strength:{value:0},tint:{value:x.color},mist:{value:0},clock:{value:0}},vertexShader:`
        varying vec3 localPos,localEye;
        void main(){
          localPos=position;
          localEye=(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec3 localPos,localEye;
        uniform float strength,mist,clock;
        uniform vec3 tint;
        void main(){
          // Integrate light scattering along the view ray inside a tapered light volume.
          bool inside=abs(localEye.y)<.5&&length(localEye.xz)<.5-localEye.y;
          if(inside==gl_FrontFacing)discard;
          vec3 ray=localPos-localEye;
          vec3 dir=normalize(ray);
          vec3 start=inside?localEye:localPos;
          float span=inside?length(ray):min(2.,(dir.y>0.?.5-start.y:-.5-start.y)/((abs(dir.y)<.0001)?.0001:dir.y));
          float ds=max(0.,span)*.125;
          float jitter=fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)));
          float forward=pow(max(0.,dot(-dir,normalize(vec3(0.,1.,0.)-localPos))),2.2);
          float mie=.78+.48*forward;
          float density=0.;
          for(int i=0;i<8;i++){
            vec3 p=start+dir*((float(i)+.33+.34*jitter)*ds);
            float h=.5-p.y,r=length(p.xz)/max(.001,h);
            if(r>1.||h>1.)break;
            float drift=sin(17.*p.x+8.*p.z+clock*.45)*sin(21.*p.y-6.*p.z+clock*.31);
            float light=(1.-smoothstep(.08,.99,r))*(1.-smoothstep(.58,1.,h));
            float lowMist=1.0+.28*smoothstep(.35,.95,h)*mist;
            density+=light*lowMist*(1.+.32*mist*drift)*ds/(.17+h*h*2.6);
          }
          gl_FragColor=vec4(tint*mie,1.-exp(-density*strength*1.12));
          #include <colorspace_fragment>
        }`}));b.visible=!1,i.add(b);let R={position:new D,color:x.color,radius:.45};return{lamp:x,halo:y,bulb:B,beam:b,glow:R}});function v({lamp:_,beam:M,glow:S}){A.subVectors(_.position,_.target.position);let x=Math.min(88,A.length());A.normalize(),S.position.copy(_.position).addScaledVector(A,-.3),M.scale.set(x*.32,x,x*.32),M.quaternion.setFromUnitVectors(g,A),M.position.copy(_.position).addScaledVector(A,-x/2)}m.forEach(v),i.fog=new zo(10995419,.00113);function E(_,M,S,x,y,B,b,R,F,O=!1){for(let{beam:Q}of m)Q.material.uniforms.clock.value=y;let I=_.day+"-"+_.weather+"-"+F+"-"+(O?"m":"g");if(I===h&&!u.night)return;let V=I!==h;if(h=I,u=Bu[_.day]||Bu.day,f=Ru[_.weather]||Ru.clear,u.night){let Q=Math.max(0,-b.forward[1]),q=B.quality>0&&(!B.adaptive||B.renderScale>=.72);t.toneMappingExposure=u.exposure*(1-.12*Q+.045*+!!R.ceremony);for(let{beam:oe,halo:W,bulb:ne,lamp:le}of m){let Se=le.position.distanceToSquared(o.fromArray(b.eye)),ie=4.2+f.haze*6.4;W.scale.setScalar(ie*(.62+.38*Math.min(1,Math.sqrt(Se)/65))),W.material.opacity=(.28+f.haze*.29)*Math.min(1,Se/105),ne.material.opacity=.98,oe.visible=q||Se<55**2}}if(!V)return;let G=0;for(let Q of String(F))G=Math.imul(G,31)+Q.charCodeAt(0)>>>0;let U=(G%997/996-.5)*.24;a.fromArray(u.sun).normalize().applyAxisAngle(g,U),t.shadowMap.needsUpdate=!0;let{cover:J,haze:k,diffuse:Y}=f;for(let Q of[n,s]){let q=Q.material.uniforms;q.sun.value.copy(a);for(let oe of["horizon","zenith","low","cloud","glare"])q[oe].value.fromArray(u[oe]);q.cover.value=J,q.night.value=u.night,q.disc.value=u.disc*(1-J*.81)}u.night||(t.toneMappingExposure=u.exposure),M.color.set(u.direct),M.intensity=u.key*f.key,M.shadow.intensity=iy(.77,.33,J),M.shadow.normalBias=u.night?.062:.04,M.shadow.radius=1.55+J*3.5,S.color.set(u.ambient),S.groundColor.set(u.ground).lerp(S.color,u.night?.13:.24),S.intensity=u.hemi+Y,x.intensity=u.fill+Y*.19,c.set(u.fog),l.set(u.night?3491681:12767451),i.fog.color.copy(c).lerp(l,O?Math.min(k,.35):k),i.fog.density=O?Math.min(f.fog,.00145):f.fog;for(let Q=0;Q<m.length;Q++){let{lamp:q,halo:oe,bulb:W,beam:ne}=m[Q];q.visible=oe.visible=W.visible=u.night===1,u.night||(ne.visible=!1),q.intensity=Q===0?475:Q<4?600:Q<6?970:1310,ne.material.uniforms.mist.value=k,ne.material.uniforms.strength.value=.056+k*.28}r(_.day,J)}return{apply:E,sun:a,bloomSources:m.map(_=>_.glow),withFloodlights(_,M){let S=m.map(({lamp:x})=>x.visible);try{for(let{lamp:x}of m)x.visible=_;return M()}finally{m.forEach(({lamp:x},y)=>{x.visible=S[y]})}},setLamps(_){for(let[M,{source:S,target:x}]of _.entries()){let{lamp:y,halo:B,bulb:b}=m[M];y.position.fromArray(S),y.target.position.fromArray(x),B.position.fromArray(S),b.position.fromArray(S),v(m[M])}},get darkness(){return u.night}}}function Pt(i){let e=Math.sin((i+71.2)*78.233)*43758.5453;return e-Math.floor(e)}function oy(i){return`
  varying float visibleAmount;
  varying vec2 grainAxis;
  varying float resolved;
  uniform vec3 tint;
  ${i?"varying float illuminated,stretch;":"varying float glint;"}
  void main() {
    vec2 p=(gl_PointCoord-.5)*2.0;
    float rad=dot(p,p);
    vec2 q=vec2(dot(p,grainAxis),dot(p,vec2(-grainAxis.y,grainAxis.x)));
    ${i?`
    // Fine flakes stretch into thin, subtle motion streaks aligned with relative airflow.
    float tStretch=clamp((stretch-1.0)/3.0,0.0,1.0);
    q.x*=mix(1.0,0.72,tStretch);
    q.y*=mix(1.24,4.4,tStretch);
    float edge=max(abs(q.x),dot(abs(q),vec2(.5,.866)));
    float coverage=1.0-smoothstep(.42,.88,edge);`:`
    // A compact crystalline grain wrapped in a soft fringe of powder.
    float clump=length(q*vec2(.90,1.16))+.12*sin(q.x*7.5+q.y*3.2)*sin(q.y*5.4);
    float core=1.0-smoothstep(.10,.46,clump);
    float coverage=.64*(1.0-smoothstep(.24,.94,clump))+.36*core;`}
    float a=mix(1.0-smoothstep(.03,1.0,rad),coverage,resolved)*visibleAmount;
    if(a<.018) discard;
    ${i?"vec3 col=mix(tint,vec3(1.16,1.15,1.13),illuminated*.65);":"vec3 col=mix(tint*.90,tint*1.24,core*(.45+.55*glint));"}
    gl_FragColor=vec4(col,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`}function ay(i){let t=new Float32Array(6600),n=new Float32Array(1100*2);for(let d=0;d<1100;d++){let g=Pt(d*3),A=Pt(d*3+1),m=Pt(d*3+2),v=d*6;t[v]=g,t[v+1]=A,t[v+2]=m,t[v+3]=g,t[v+4]=A,t[v+5]=m,n[d*2]=0,n[d*2+1]=1}let s=new st;s.setAttribute("position",new tt(t,3)),s.setAttribute("end",new tt(n,1));let r=i.map(()=>new D),o=i.map(()=>new D),a={clock:{value:new at},origin:{value:new D},relFlow:{value:new D},tint:{value:new ge(15398655)},lights:{value:r},directions:{value:o},dark:{value:0}};function l(d){d.forEach(({source:g,target:A},m)=>{r[m].fromArray(g),o[m].fromArray(A).sub(r[m]).normalize()})}l(i);let c=new mt({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`
      attribute float end;
      uniform vec4 clock;
      uniform vec3 origin,relFlow;
      uniform vec3 lights[${i.length}],directions[${i.length}];
      uniform float dark;
      varying float alpha,illuminated,shimmer;
      void main() {
        vec3 volume=vec3(54.0,26.0,44.0);
        float fallSpeed=1.15+position.z*1.15;
        vec3 stepWind=vec3(-clock.y*(.55+fallSpeed*.34),-clock.x*fallSpeed,clock.w*(.55+fallSpeed*.34)+clock.x*(position.x-.5)*.32);
        vec3 p=mod(position*volume+stepWind-origin+volume*.5,volume)-volume*.5;
        float speed=length(relFlow);
        float swayFade=1.0-smoothstep(4.0,18.0,speed);
        p.x+=sin(clock.x*1.65+position.y*105.0)*.34*swayFade;
        p.z+=cos(clock.x*1.15+position.z*94.0)*.38*swayFade;
        // Relative flake velocity in world space: wind-driven snow minus observer/camera velocity.
        vec3 flakeVel=relFlow+vec3(0.0,-fallSpeed,0.0);
        float streakSec=mix(.038,.026,clamp((speed-6.0)/24.0,0.0,1.0));
        vec3 streak=flakeVel*streakSec;
        // Keep calm flakes as tiny delicate flecks (~5-11 cm) and cap long high-speed streaks cleanly.
        float maxLen=mix(.11,.78,clamp(speed/28.0,0.0,1.0));
        float lenS=length(streak);
        if(lenS>maxLen) streak*=maxLen/lenS;
        vec3 worldPos=origin+p-streak*(1.0-end);
        vec4 mv=viewMatrix*vec4(worldPos,1.0);
        float depth=-mv.z;
        float edge=max(max(abs(p.x)/27.0,abs(p.y)/13.0),abs(p.z)/22.0);
        float fade=(1.0-smoothstep(.76,1.0,edge))*smoothstep(3.0,5.5,depth)
          *(1.0-smoothstep(18.0,30.0,depth));
        vec4 clip=projectionMatrix*mv;
        vec2 ndc=clip.xy/max(clip.w,.001);
        float centerClear=.45+.55*smoothstep(.15,.60,length(ndc));
        fade*=mix(centerClear,1.0,smoothstep(8.0,14.0,depth));
        illuminated=0.0;
        if(dark>.5) {
          for(int i=0;i<${i.length};i++){
            vec3 fromLight=worldPos-lights[i];
            float l=max(length(fromLight),.1);
            float cone=smoothstep(.82,.96,dot(fromLight/l,directions[i]));
            illuminated=max(illuminated,cone*(1.0-smoothstep(24.0,86.0,l)));
          }
          fade*=.22+illuminated*.95;
        }
        shimmer=pow(max(0.0,sin(clock.x*4.2+position.x*193.0+position.z*137.0)),8.0)*(.35+.65*illuminated);
        // Soft tail fade -> crisp head tip, low overall intensity so the jump stays clear.
        alpha=fade*mix(.02,.32,end)*(.58+.42*position.y)*(1.0+.35*shimmer);
        gl_Position=clip;
      }`,fragmentShader:`
      uniform vec3 tint;
      varying float alpha,illuminated,shimmer;
      void main() {
        if(alpha<.012) discard;
        vec3 col=mix(tint,vec3(1.22,1.20,1.16),clamp(illuminated*.55+shimmer*.35,0.0,1.0));
        gl_FragColor=vec4(col,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),h=new xs(s,c);h.frustumCulled=!1,h.visible=!1;let u=null,f=null,p=new D;return a.clock.value.set(0,0,0,0),{object:h,setLamps:l,update(d,g,A,m,v,E){if(h.visible=A.weather==="snow",!h.visible)return;let _=A.quality===2?1100:A.quality===1?620:280,M=u===null||A.still?0:Tn(m-u,-.12,.12);if(u=m,f&&M>.001){let b=d.eye[0]-f[0],R=d.eye[1]-f[1],F=d.eye[2]-f[2];if(Math.hypot(b,R,F)<8){let O=Tn(b/M,-45,45),I=Tn(R/M,-35,35),V=Tn(F/M,-35,35);p.lerp(new D(O,I,V),Math.min(1,M*10))}else p.set(0,0,0)}else f||(f=[...d.eye]);f[0]=d.eye[0],f[1]=d.eye[1],f[2]=d.eye[2];let S=a.clock.value;S.x+=M,S.y+=(g.wind??0)*M,S.z=d.focal*v,S.w+=(g.windSide??0)*M;let x=-(g.wind??0)-p.x,y=-p.y,B=(g.windSide??0)-p.z;a.relFlow.value.set(x,y,B),s.setDrawRange(0,Math.round(_*(A.renderScale??1)*(A.snowfall??1))*2),a.origin.value.fromArray(d.eye),a.tint.value.set(E?13033463:15923199),a.dark.value=E}}}function ly(i){let t=new Float32Array(1152),n=new Float32Array(384*3);for(let h=0;h<384;h++)for(let u=0;u<3;u++)t[h*3+u]=Pt(h*7+u),n[h*3+u]=Pt(h*7+u+3);let s=new st;s.setAttribute("position",new tt(t,3)),s.setAttribute("shape",new tt(n,3));let r=[new at,new at],o=new Float32Array(25),a={focal:{value:800},tint:{value:new ge(15463423)},blade:{value:r},eventTime:{value:0},mode:{value:0},strength:{value:0},speed:{value:0},lateral:{value:0},fan:{value:0},softSnow:{value:0},freshSnow:{value:0},telemark:{value:!1},wind:{value:new D},floorStart:{value:0},floorStep:{value:1},heights:{value:o}},l=new mt({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 shape;
      uniform float focal,eventTime,strength,speed,lateral,fan,floorStart,floorStep,softSnow,freshSnow;
      uniform float heights[25];
      uniform int mode;
      uniform bool telemark;
      uniform vec4 blade[2];
      uniform vec3 wind;
      varying float visibleAmount,resolved,glint;
      varying vec2 grainAxis;
      float surface(float x) {
        float u=clamp((x-floorStart)/floorStep,0.0,23.999);
        int i=int(u);
        return mix(heights[i],heights[i+1],fract(u));
      }
      void main() {
        int foot=gl_VertexID%2;
        float side=foot==0?-1.0:1.0;
        bool launch=mode==0,landing=mode==1,braking=mode==2,fall=mode==3;
        float load=landing&&telemark?(foot==0?.64:1.12):1.0;
        float delay=landing?.012+position.x*.078+(telemark&&foot==0?.030:0.0):
          position.x*(fall?.25:.072);
        float life=landing?.19+.22*shape.z:(fall?.64:.26)+.36*shape.y;
        if(!launch)life*=1.0+.34*freshSnow;
        float t=braking?mod(eventTime*.81+position.x*1.7,life):eventTime-delay;
        if(t<=0.0||t>=life){
          gl_Position=vec4(2.0,2.0,2.0,1.0);
          gl_PointSize=1.0;
          return;
        }
        vec4 ski=blade[foot];
        vec2 axis=ski.zw;
        vec2 across=vec2(-axis.y,axis.x);
        float tail=landing?-.16-.62*position.y:-.43-.34*position.x;
        vec2 xz=ski.xy+axis*tail+across*(side*.047);
        float vx=2.6+position.y*5.6;
        float vz=(position.z-.5)*6.5;
        float lift=.88+3.3*shape.x;
        float diameter=.028+shape.y*.108;
        float intensity=1.0;
        if(landing){
          float eject=side*mix(.20,1.58,position.z)*(.68+.32*strength)*load;
          xz+=vec2(speed*(delay+t*mix(.61,.86,position.y)),lateral*(delay+t*.7))+across*t*eject;
          lift=mix(.72,2.45,shape.x)*sqrt(strength)*load*(telemark?.84:1.08);
          diameter=mix(.038,.108,shape.y)*(1.0+t*2.2);
          intensity=(.24+.28*strength)*load;
        }else if(braking){
          xz+=t*vec2(-speed*.47-vx,vz*(1.0+strength*.60)+(fan==0.0?side:fan)*strength*5.6);
          lift*=.76+strength*1.05;
          diameter*=1.0+strength*1.25;
          intensity=.84*strength;
        }else if(fall){
          xz+=vec2(delay*speed+t*(speed*.33-vx),delay*lateral+t*vz*2.5);
          lift*=strength;
          diameter*=sqrt(strength);
          intensity=.50*strength;
        }else{
          xz+=t*vec2(-vx-3.7,vz*.47);
          lift*=.74+.42*strength;
          intensity=.18+.28*strength;
        }
        if(!launch){
          lift*=.76+.24*softSnow+.37*freshSnow;
          diameter*=.78+.22*softSnow+.28*freshSnow;
          intensity*=.62+.38*softSnow+.37*freshSnow;
        }
        xz+=wind.xz*t*t*(.52+.65*shape.z);
        float height=max(0.0,t*lift-4.9*t*t);
        if(!landing){
          height*=braking?.82:fall?.66:.52;
          diameter*=1.0+t*2.8;
        }
        float y=launch?.075-xz.x*.183:surface(xz.x)+.034;
        vec4 mv=modelViewMatrix*vec4(xz.x,y+height,xz.y,1.0);
        gl_PointSize=clamp(diameter*focal/max(.35,-mv.z),1.0,34.0);
        float decay=smoothstep(0.0,.024,t)*(1.0-smoothstep(life*.24,life,t));
        visibleAmount=decay*intensity*smoothstep(.35,1.2,-mv.z);
        resolved=smoothstep(2.5,6.0,gl_PointSize);
        glint=pow(max(0.0,sin(t*18.0+shape.z*47.0+position.y*23.0)),6.0);
        float angle=shape.y*27.0+t*shape.x*12.0;
        grainAxis=vec2(cos(angle),sin(angle));
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:oy(!1)}),c=new bn(s,l);return c.frustumCulled=!1,c.visible=!1,{object:c,update(h,u,f,p,d,{age:g,impact:A,skid:m,fall:v,landingPaths:E,release:_},M){let S=m>.035,x=u.tick-u.flightStart,y=u.state==="flight"&&x>=0&&x<.42;if(c.visible=S||A>0||y,!c.visible)return;let B=!S&&!y&&!v,b=f.quality===2?384:f.quality===1?210:90,{soft:R,fresh:F}=f.snow,O=.62+.17*R+.21*F,I=y?.25:B?.58*O:O;a.softSnow.value=R,a.freshSnow.value=F,s.setDrawRange(0,Math.ceil(b*I*(f.renderScale??1)*.5)*2),a.eventTime.value=y?x:S?u.tick:g,a.mode.value=y?0:S?2:v?3:1,a.strength.value=y?_??0:S?m:A,a.speed.value=S?u.v:u.touchdownSpeed??u.v,a.lateral.value=u.touchdownVZ??0,a.fan.value=u.runout?.plow?0:-Math.sign(u.yaw||0),a.telemark.value=u.landing==="Telemark",a.wind.value.set(-(u.wind??0),0,u.windSide??0);let V=S?u.x:u.touchdownX??u.x,G=S?u.z:u.touchdownZ??u.z,U=S?u.yaw||0:u.touchdownYaw||0;for(let k=0;k<2;k++){let Y=k*2-1,Q=S?M?.[k]:E?.[k];y?r[k].set(0,Y*.27,1,0):Q?r[k].set(Q.x,Q.z,Q.dx??Math.cos(Q.angle),Q.dz??Math.sin(Q.angle)):r[k].set(V-Y*.29*Math.sin(U),G+Y*.29*Math.cos(U),Math.cos(U),Math.sin(U))}if(!y){let k=Math.floor(V)-(S?20:5),Y=S?1:1.5;for(let Q=0;Q<o.length;Q++)o[Q]=i(k+Q*Y);a.floorStep.value=Y,a.floorStart.value=k}a.focal.value=h.focal*p;let J=f.time==="sunset"||f.time==="dawn";a.tint.value.set(d?12178679:J?16770255:16055039)}}}function cy(){let e=new Float32Array(84);for(let o=0;o<28;o++)e[o*3]=Pt(4109+o*3),e[o*3+1]=Pt(4109+o*3+1),e[o*3+2]=Pt(4109+o*3+2);let t=new st;t.setAttribute("position",new tt(new Float32Array(84),3)),t.setAttribute("seed",new tt(e,3));let n={origin:{value:new D},wind:{value:new D},clock:{value:0},focal:{value:1},opacity:{value:0},tint:{value:new ge(15791871)}},s=new mt({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
      attribute vec3 seed;
      uniform vec3 origin,wind;
      uniform float clock,focal,opacity;
      varying float alpha;
      void main(){
        float cycle=2.85;
        float burst=smoothstep(-.25,.55,sin(clock*2.2));
        float t=fract((clock+seed.x*cycle)/cycle);
        float puff=smoothstep(0.,.12,t)*(1.-smoothstep(.35,1.,t));
        vec3 curl=vec3(sin(clock*1.9+seed.y*12.)*.04*t,t*.28+seed.z*.05,(seed.z-.5)*.09+cos(clock*1.5+seed.x*9.)*.04*t);
        vec3 p=origin+vec3(.12+t*.32+seed.y*.06,.02,0.)+curl;
        p+=wind*t*.22;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.,-mv.z);
        gl_PointSize=clamp((.08+.31*t)*focal/dist,1.5,56.);
        alpha=puff*opacity*(.65+.55*burst)*(1.-t*.38);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        float soft=pow(1.-d,2.1);
        gl_FragColor=vec4(tint,soft*alpha);
      }`}),r=new bn(t,s);return r.frustumCulled=!1,r.visible=!1,{object:r,update(o,a,l,c,h,u){let f=(a.state==="waiting"||a.state==="ready")&&!a.ceremony&&!a.stageDeck&&!a.hidden,p=(u?.75:.32)+.35*Tn(l.snowfall??0,0,1);if(r.visible=f&&p>.15&&l.quality>=0,!r.visible)return;let d=l.quality===2?28:l.quality===1?20:10;t.setDrawRange(0,d),n.origin.value.set(a.x+.16,a.y+1.46,a.z||0),n.wind.value.set(-(a.wind??0)*.35,0,(a.windSide??0)*.35),n.clock.value=c,n.focal.value=o.focal*h,n.opacity.value=Tn(.24*p,0,.35);let g=l.time==="sunset"||l.time==="dawn";n.tint.value.set(u?13163767:g?16771800:15923199)}}}function hy(){let e=new Float32Array(168);for(let o=0;o<56;o++)e[o*3]=Pt(8821+o*3),e[o*3+1]=Pt(8821+o*3+1),e[o*3+2]=Pt(8821+o*3+2);let t=new st;t.setAttribute("position",new tt(new Float32Array(168),3)),t.setAttribute("seed",new tt(e,3));let n={wind:{value:new D},clock:{value:0},focal:{value:1},opacity:{value:0},tint:{value:new ge(16054783)}},s=new mt({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
      attribute vec3 seed;
      uniform vec3 wind;
      uniform float clock,focal,opacity;
      varying float alpha,isGrain;
      void main(){
        isGrain=step(.72,seed.z);
        float life=mix(1.3+seed.x*1.1,.85+seed.x*.65,isGrain);
        float t=fract((clock+seed.y*life)/life);
        float gust=.80+.35*sin(clock*1.4+seed.x*7.0);
        vec3 base=vec3(-1.45+seed.x*1.6,.06+seed.y*.26,(seed.z-.5)*4.9);
        vec3 p=base+wind*t*1.25*gust+vec3(t*mix(.85,1.45,isGrain),t*.38-t*t*.42,sin(clock*1.8+seed.x*9.)*.20*t);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.5,-mv.z);
        float sz=mix(.36+t*.92,.06+t*.09,isGrain);
        gl_PointSize=clamp(sz*focal/dist,1.5,76.);
        alpha=smoothstep(0.,.16,t)*(1.-smoothstep(.42,1.,t))*opacity*mix(1.0,1.55,isGrain);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform vec3 tint;
      varying float alpha,isGrain;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        float soft=mix(pow(1.-d,2.2),1.-smoothstep(.15,.9,d),isGrain);
        vec3 col=mix(tint,tint*1.22,isGrain);
        gl_FragColor=vec4(col,soft*alpha);
      }`}),r=new bn(t,s);return r.frustumCulled=!1,r.visible=!1,{object:r,update(o,a,l,c,h,u){let f=Math.hypot(a.wind??0,a.windSide??0),p=Tn(l.snowfall??0,0,1),d=Tn((f-.55)/4.2+p*.55,0,1);if(r.visible=d>.05&&!a.hidden,!r.visible)return;let g=l.quality===2?56:l.quality===1?36:16;t.setDrawRange(0,g),n.wind.value.set(-(a.wind??0),0,a.windSide??0),n.clock.value=c,n.focal.value=o.focal*h,n.opacity.value=.18*d;let A=l.time==="sunset"||l.time==="dawn";n.tint.value.set(u?12112370:A?16770512:16054783)}}}function uy(){let s=new Float32Array(306),r=new Float32Array(306),o=0,a=new st,l=new tt(s,3),c=new tt(r,3);a.setAttribute("position",l),a.setAttribute("meta",c);let h={clock:{value:0},focal:{value:1},intensity:{value:0},wind:{value:new D}},u=new mt({transparent:!0,depthWrite:!1,blending:gn,uniforms:h,vertexShader:`
      attribute vec3 meta;
      uniform float clock,focal,intensity;
      uniform vec3 wind;
      varying float kind;
      varying float alpha;
      varying float lifeT;
      void main(){
        kind=meta.x<.01?0.:meta.x<1.5?1.:2.;
        vec3 p=position;
        float t=0.;
        if(kind<.5){
          float flicker=.82+.18*sin(clock*14.7+meta.y*19.)*cos(clock*7.9+meta.y*11.);
          alpha=intensity*flicker;
          lifeT=0.;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          float dist=max(2.,-mv.z);
          gl_PointSize=clamp(5.6*focal/dist,10.,98.);
          gl_Position=projectionMatrix*mv;
        } else if(kind<1.5) {
          float cycle=2.8+meta.z*1.1;
          t=fract((clock+meta.x*cycle)/cycle);
          lifeT=t;
          p+=vec3(sin(clock*1.4+meta.y*15.)*.48*t,t*5.6+meta.z*.6,cos(clock*1.1+meta.y*13.)*.38*t);
          p+=wind*t*1.3;
          alpha=intensity*smoothstep(0.,.18,t)*(1.-smoothstep(.35,1.,t))*.30;
          vec4 mv=modelViewMatrix*vec4(p,1.);
          float dist=max(2.,-mv.z);
          gl_PointSize=clamp((2.2+t*6.8)*focal/dist,6.,120.);
          gl_Position=projectionMatrix*mv;
        } else {
          float cycle=.95+meta.z*.65;
          t=fract((clock+(meta.x-2.)*cycle)/cycle);
          lifeT=t;
          float ang=meta.y*6.28318+clock*2.4;
          p+=vec3(cos(ang)*(.15+t*1.35),t*(2.8+meta.z*2.6)-t*t*1.4,sin(ang)*(.15+t*1.35));
          p+=wind*t*1.4;
          alpha=intensity*smoothstep(0.,.08,t)*(1.-smoothstep(.55,1.,t))*(.75+.25*sin(clock*26.+meta.y*41.));
          vec4 mv=modelViewMatrix*vec4(p,1.);
          float dist=max(2.,-mv.z);
          gl_PointSize=clamp((.55+.35*(1.-t))*focal/dist,2.,12.);
          gl_Position=projectionMatrix*mv;
        }
      }`,fragmentShader:`
      varying float kind;
      varying float alpha;
      varying float lifeT;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        if(kind<.5){
          float core=exp(-d*d*18.);
          float halo=pow(1.-d,2.4)*.46;
          vec3 col=mix(vec3(1.,.24,.04),vec3(1.,.95,.74),clamp(core*1.6,0.,1.));
          gl_FragColor=vec4(col*(core+halo)*alpha,1.);
        } else if(kind<1.5) {
          float soft=pow(1.-d,2.0);
          vec3 col=mix(vec3(1.,.38,.12),vec3(.62,.30,.24),lifeT);
          gl_FragColor=vec4(col*soft*alpha,1.);
        } else {
          float spark=exp(-d*d*9.);
          vec3 col=mix(vec3(1.,.90,.48),vec3(1.,.32,.06),lifeT);
          gl_FragColor=vec4(col*spark*alpha*1.35,1.);
        }
      }`}),f=new bn(a,u);f.frustumCulled=!1,f.visible=!1;function p(d=[]){let g=d.slice(0,6);o=g.length;let A=0;for(let m=0;m<o;m++){let[v,E,_]=g[m],M=Pt(731+m*7);s[A*3]=v,s[A*3+1]=E+1.45,s[A*3+2]=_,r[A*3]=0,r[A*3+1]=M,r[A*3+2]=0,A++;for(let S=0;S<10;S++)s[A*3]=v,s[A*3+1]=E+1.5,s[A*3+2]=_,r[A*3]=(S+1)/10,r[A*3+1]=Pt(911+m*31+S*3),r[A*3+2]=Pt(1201+m*29+S*3),A++;for(let S=0;S<6;S++)s[A*3]=v,s[A*3+1]=E+1.52,s[A*3+2]=_,r[A*3]=2+S/6,r[A*3+1]=Pt(1511+m*37+S*5),r[A*3+2]=Pt(1801+m*41+S*5),A++}l.needsUpdate=!0,c.needsUpdate=!0,a.setDrawRange(0,A)}return{object:f,setFlares:p,update(d,g,A,m,v,E){let _=Tn(E??0,0,1),M=A.time==="sunset"||A.time==="dawn"?.38:0,S=Math.max(_,M);f.visible=o>0&&S>.05&&A.quality>=0,f.visible&&(h.clock.value=m,h.focal.value=d.focal*v,h.intensity.value=S,h.wind.value.set(-(g.wind??0)*.45,0,(g.windSide??0)*.45))}}}function fy(){let e=new Float32Array(144),t=new Float32Array(144),n=0,s=new st,r=new tt(e,3),o=new tt(t,3);s.setAttribute("position",r),s.setAttribute("meta",o);let a={clock:{value:0},focal:{value:1},intensity:{value:0},cheer:{value:0}},l=new mt({transparent:!0,depthWrite:!1,blending:gn,uniforms:a,vertexShader:`
      attribute vec3 meta;
      uniform float clock,focal,intensity,cheer;
      varying float alpha,warmth;
      void main(){
        float rate=mix(1.4,4.2,cheer);
        float cycle=fract(clock*rate*meta.y+meta.x*11.3);
        float burst=smoothstep(.960,1.0,cycle);
        alpha=intensity*burst*(.68+.58*cheer);
        warmth=meta.z;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        float dist=max(2.,-mv.z);
        gl_PointSize=clamp((2.8+3.0*cheer)*focal/dist,3.,36.);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying float alpha,warmth;
      void main(){
        if(alpha<.02)discard;
        vec2 q=(gl_PointCoord-.5)*2.;
        float d=dot(q,q);
        if(d>1.)discard;
        float core=exp(-d*12.);
        float star=exp(-abs(q.x)*11.)*exp(-abs(q.y)*3.2)+exp(-abs(q.y)*11.)*exp(-abs(q.x)*3.2);
        vec3 tint=mix(vec3(.88,.95,1.),vec3(1.,.93,.80),smoothstep(.62,.95,warmth));
        vec3 col=tint*(core+star*.42)*alpha;
        gl_FragColor=vec4(col,1.);
      }`}),c=new bn(s,l);c.frustumCulled=!1,c.visible=!1;function h(u=[]){let f=u.slice(0,48);n=f.length;for(let p=0;p<n;p++){let[d,g,A]=f[p];e[p*3]=d,e[p*3+1]=g+1.35,e[p*3+2]=A,t[p*3]=Pt(2113+p*5),t[p*3+1]=.45+.9*Pt(3109+p*7),t[p*3+2]=Pt(4211+p*3)}r.needsUpdate=!0,o.needsUpdate=!0,s.setDrawRange(0,n)}return{object:c,setFlashes:h,update(u,f,p,d,g,A=0){let m=Tn(g??0,0,1);if(c.visible=n>0&&m>.1&&f.quality>=0,!c.visible)return;let v=f.quality===2?n:f.quality===1?Math.min(n,32):Math.min(n,18);s.setDrawRange(0,v),a.clock.value=p,a.focal.value=u.focal*d,a.intensity.value=m,a.cheer.value=Tn(A,0,1)}}}function dy(){let e=new Float32Array(120);for(let o=0;o<40;o++)e[o*3]=Pt(6619+o*3),e[o*3+1]=Pt(6619+o*3+1),e[o*3+2]=Pt(6619+o*3+2);let t=new st;t.setAttribute("position",new tt(new Float32Array(120),3)),t.setAttribute("seed",new tt(e,3));let n={origin:{value:new D},back:{value:new D(-1,0,0)},wind:{value:new D},clock:{value:0},focal:{value:1},opacity:{value:0},tint:{value:new ge(16054783)}},s=new mt({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
      attribute vec3 seed;
      uniform vec3 origin,back,wind;
      uniform float clock,focal,opacity;
      varying float alpha;
      void main(){
        float life=.28+.24*seed.x;
        float t=fract((clock+seed.y*life)/life);
        float side=seed.z<.5?-0.27:0.27;
        vec3 spread=vec3(0.,t*(.18+.22*seed.x),(seed.z-.5)*t*.55);
        vec3 p=origin+vec3(0.,.06,side)+back*(.65+t*3.8)+spread+wind*t*.45;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.2,-mv.z);
        gl_PointSize=clamp((.10+.36*t)*focal/dist,2.,58.);
        alpha=smoothstep(0.,.14,t)*(1.-smoothstep(.35,1.,t))*opacity;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        float soft=pow(1.-d,2.1);
        gl_FragColor=vec4(tint,soft*alpha);
      }`}),r=new bn(t,s);return r.frustumCulled=!1,r.visible=!1,{object:r,update(o,a,l,c,h,u){let f=a.v??0,p=a.state==="inrun"&&!a.hidden&&f>4;if(r.visible=p&&l.quality>=0,!r.visible)return;let d=l.quality===2?40:l.quality===1?26:12;t.setDrawRange(0,d);let g=Tn((f-4)/21,0,1),{soft:A=0,fresh:m=0}=l.snow??{},v=a.vx??f,E=a.vy??0,_=Math.max(1,Math.hypot(v,E));n.origin.value.set(a.x,a.y,a.z||0),n.back.value.set(-v/_,-E/_,0),n.wind.value.set(-(a.wind??0)*.35,0,(a.windSide??0)*.35),n.clock.value=c,n.focal.value=o.focal*h,n.opacity.value=g*g*(.14+.1*m+.05*A);let M=l.time==="sunset"||l.time==="dawn";n.tint.value.set(u?12769525:M?16771286:16054783)}}}function py(i){let t=new Float32Array(84);for(let a=0;a<28;a++)t[a*3]=Pt(5209+a*3),t[a*3+1]=Pt(5209+a*3+1),t[a*3+2]=Pt(5209+a*3+2);let n=new st;n.setAttribute("position",new tt(new Float32Array(84),3)),n.setAttribute("seed",new tt(t,3));let s={origin:{value:new D},wind:{value:new D},age:{value:0},strength:{value:0},speed:{value:0},focal:{value:1},tint:{value:new ge(16054783)}},r=new mt({transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`
      attribute vec3 seed;
      uniform vec3 origin,wind;
      uniform float age,strength,speed,focal;
      varying float alpha;
      void main(){
        float life=.85+.55*seed.x;
        float t=clamp(age/life,0.,1.);
        float ang=seed.y*6.28318;
        float spread=(.55+t*mix(2.6,4.8,seed.z))*sqrt(max(.25,strength));
        vec3 p=origin+vec3(cos(ang)*spread*.9+t*speed*.22,(.12+t*.85*seed.z)*(1.-t*.35),sin(ang)*spread*1.15);
        p+=wind*t*.85;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.5,-mv.z);
        gl_PointSize=clamp((.55+t*1.95)*focal/dist,4.,110.);
        alpha=smoothstep(0.,.10,t)*(1.-smoothstep(.30,1.,t))*strength*.24*(1.-.45*seed.z);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        float soft=pow(1.-d,2.1);
        gl_FragColor=vec4(tint,soft*alpha);
      }`}),o=new bn(n,r);return o.frustumCulled=!1,o.visible=!1,{object:o,update(a,l,c,h,u,f){let{age:p=99,impact:d=0,fall:g=!1}=f??{},A=d>.08&&p>=0&&p<1.45&&!l.hidden;if(o.visible=A&&c.quality>=0,!o.visible)return;let m=c.quality===2?28:c.quality===1?18:10;n.setDrawRange(0,m);let{soft:v=0,fresh:E=0}=c.snow??{},_=l.touchdownX??l.x,M=l.touchdownZ??l.z;s.origin.value.set(_,i(_)+.12,M),s.wind.value.set(-(l.wind??0),0,l.windSide??0),s.age.value=p,s.strength.value=Tn(d*(g?1.35:1)*(.82+.28*E+.18*v),0,1.45),s.speed.value=l.touchdownSpeed??l.v??0,s.focal.value=a.focal*h;let S=c.time==="sunset"||c.time==="dawn";s.tint.value.set(u?12637940:S?16771026:16054783)}}}function Ay(){let e=new Float32Array(84),t=new Float32Array(168),n=new Float32Array(56);for(let l=0;l<28;l++){e[l*3]=Pt(9413+l*3),e[l*3+1]=Pt(9413+l*3+1),e[l*3+2]=Pt(9413+l*3+2);let c=l*6;t[c]=e[l*3],t[c+1]=e[l*3+1],t[c+2]=e[l*3+2],t[c+3]=e[l*3],t[c+4]=e[l*3+1],t[c+5]=e[l*3+2],n[l*2]=0,n[l*2+1]=1}let s=new st;s.setAttribute("position",new tt(t,3)),s.setAttribute("end",new tt(n,1));let r={clock:{value:0},wind:{value:new D},opacity:{value:0},tint:{value:new ge(16054783)}},o=new mt({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`
      attribute float end;
      uniform float clock,opacity;
      uniform vec3 wind;
      varying float alpha;
      void main(){
        float speed=length(wind);
        vec3 dir=speed>.05?wind/speed:vec3(-1.,0.,0.);
        float cycle=1.6+position.z*1.1;
        float t=fract((clock*(.8+speed*.18)+position.x*cycle)/cycle);
        vec3 base=vec3(-1.5+position.x*22.,0.25+position.y*4.8-position.x*3.6,(position.z-.5)*11.);
        vec3 p=base+dir*(t*5.5-end*clamp(.65+speed*.32,.7,2.4));
        p.y+=sin(clock*2.2+position.y*12.)*.14;
        alpha=smoothstep(0.,.18,t)*(1.-smoothstep(.65,1.,t))*opacity*mix(.15,1.,end);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        if(alpha<.012)discard;
        gl_FragColor=vec4(tint,alpha);
      }`}),a=new xs(s,o);return a.frustumCulled=!1,a.visible=!1,{object:a,update(l,c,h,u){let f=Math.hypot(l.wind??0,l.windSide??0),p=f>.65&&!l.hidden&&c.quality>=0;if(a.visible=p,!p)return;let d=c.quality===2?28:c.quality===1?18:10;s.setDrawRange(0,d*2),r.clock.value=h,r.wind.value.set(-(l.wind??0),0,l.windSide??0),r.opacity.value=Tn((f-.65)/3.8,0,1)*.18;let g=c.time==="sunset"||c.time==="dawn";r.tint.value.set(u?12113144:g?16771286:16054783)}}}function Vp(i,e,t){let n=ay(t),s=ly(e),r=py(e),o=Ay(),a=cy(),l=hy(),c=dy(),h=uy(),u=fy();return i.add(n.object,s.object,r.object,o.object,a.object,l.object,c.object,h.object,u.object),{dispose(){for(let{object:f}of[n,s,r,o,a,l,c,h,u])i.remove(f),f.geometry.dispose(),f.material.dispose()},setLamps:n.setLamps,setFlares:h.setFlares,setFlashes:u.setFlashes,update(f,p,d,g,A,m,v,E,_=0){n.update(f,p,d,g,A,m),s.update(f,p,d,A,m,v,E),r.update(f,p,d,A,m,v),o.update(p,d,g,m),a.update(f,p,d,g,A,m),l.update(f,p,d,g,A,m),c.update(f,p,d,g,A,m),h.update(f,p,d,g,A,m),u.update(f,d,g,A,m,_)}}}var Un={powder:0,packed:1,ice:2,concrete:3,wood:4,steel:5,fabric:6,bark:7,rock:8,wornSnow:9,oak:10};function Hp(i,e,t=0){return Kp(i,e,t,256,Object.keys(Un).length)}function Wp(i,e,t){return Kp(i,e,t,1024,4)}function Kp(i,e,t,n,s){let r=n*n;if(i.length!==r*s*4)throw new Error("Nieprawidłowy rozmiar tekstur powierzchni.");let o=new Uint8Array(i.length);for(let c=0;c<s;c++){let h=c*r*4;for(let u=0;u<r;u++)for(let f=0;f<4;f++)o[h+u*4+f]=i[h+f*r+u]*8}let a={value:null};function l(c){let h=n/[4,2,1][c];if(a.value?.image.width===h)return;let u=n/h,f=o;if(u>1){f=new Uint8Array(h*h*s*4);let d=0;for(let g=0;g<s;g++)for(let A=0;A<n;A+=u)for(let m=0;m<n;m+=u){let v=((g*n+A)*n+m)*4;for(let E=0;E<4;E++){let _=0;for(let M=0;M<u;M++)for(let S=0;S<u;S++)_+=o[v+(M*n+S)*4+E];f[d++]=Math.round(_/(u*u))}}}let p=new ms(f,h,h,s);p.wrapS=p.wrapT=zn,p.generateMipmaps=!0,p.magFilter=yt,p.minFilter=un,p.anisotropy=Math.min(e,[1,4,8][c]),p.needsUpdate=!0,a.value?.dispose(),a.value=p}return l(t),{sample:a,setProfile:l,dispose:()=>a.value.dispose()}}var Du=`uniform highp sampler2DArray surfaceTiles;
`,Lu=`
  vec3 tileNormal(vec3 p,vec3 n,vec2 dx,vec2 dy,vec2 slopes) {
    vec3 u=cross(dFdy(p),n),v=cross(n,dFdx(p));
    vec3 t=u*dx.x+v*dy.x,b=u*dx.y+v*dy.y;
    float scale=inversesqrt(max(1e-16,max(dot(t,t),dot(b,b))));
    return normalize(n+(t*slopes.x+b*slopes.y)*scale);
  }
  vec2 tileSlope(vec4 tile) {return (tile.rg-vec2(128.0/255.0))*2.0;}
`,my={powder:{layer:"powder",relief:.59,base:.84,variation:.42,rough:.36,gloss:.2,tracks:0,scale:[.44,.47]},groomed:{layer:"packed",relief:.42,base:.84,variation:.36,rough:.29,gloss:.27,tracks:.82,scale:[.48,.72]},packed:{layer:"packed",relief:.43,base:.66,variation:.35,rough:.3,gloss:.43,tracks:.26,scale:[.36,.51]},ice:{layer:"ice",relief:.16,base:.27,variation:.19,rough:.24,gloss:1.32,tracks:0,scale:[.48,4.4]}};function Xp(i){let t=i.weather==="snow"?Math.max(0,Math.min(1,i.snowfall??1)):0;return{soft:i.weather==="clear"?0:1,fresh:t}}var wa=`
  vec3 heightNormal(vec3 p,vec3 n,float height) {
    vec3 dx=dFdx(p),dy=dFdy(p);
    vec3 r1=cross(dy,n),r2=cross(n,dx);
    float determinant=dot(dx,r1);
    vec2 gradient=vec2(dFdx(height),dFdy(height));
    return normalize(max(abs(determinant),1e-9)*n-sign(determinant)*(gradient.x*r1+gradient.y*r2));
  }
`;function qp(i,e,t){let{layer:n,relief:s,base:r,variation:o,rough:a,gloss:l,tracks:c,scale:h}=my[i],u=p=>p.toFixed(3),f=new bt({vertexColors:!0,side:wt,roughness:r,envMapIntensity:l});return f.customProgramCacheKey=()=>`podmuch-snow-${i}`,f.onBeforeCompile=p=>{p.uniforms.surfaceTiles=e,p.uniforms.runHistory=t.tracks,p.uniforms.trackSnow=t.trackSnow,p.uniforms.snowScene=t.scene,p.uniforms.snowSurface=t.surface,p.uniforms.snowSun=t.sun,p.uniforms.snowCloud=t.cloud??{value:new Vector2(0,0)},p.uniforms.snowContact={value:t.contact},p.uniforms.snowSkis={value:t.skis},p.uniforms.snowLanding={value:t.landing},p.vertexShader=`varying float windowSpill; varying vec3 snowPoint;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
snowPoint=position;windowSpill=uv.x;`),p.fragmentShader=Du+Lu+wa+`
      varying vec3 snowPoint;
      varying float windowSpill;
      uniform sampler2D runHistory;
      uniform vec2 snowScene,snowSurface,snowCloud;
      uniform vec3 snowSun;
      uniform float trackSnow;
      uniform vec4 snowContact,snowSkis[2],snowLanding;
      float skiShade(vec4 path,vec3 p) {
        vec2 d=p.xz-path.xz;
        vec2 direction=vec2(cos(path.w),sin(path.w));
        vec2 axis=vec2(dot(d,direction),dot(d,vec2(-direction.y,direction.x)));
        float depth=abs(p.y-path.y-axis.x*snowContact.y);
        return .34*exp(-dot(axis,axis*vec2(1.36,64.0)))*(1.0-smoothstep(.025,.20,depth));
      }
    `+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 ground=snowPoint.xz;
      vec2 snowUv=ground*vec2(${u(h[0])},${u(h[1])});
      float drift=sin(dot(ground,vec2(.39,.54))+.70*sin(ground.x*.19));
      float wind=sin(dot(ground,vec2(.13,-.21)))*cos(dot(ground,vec2(.32,.19)));
      vec4 grain=texture(surfaceTiles,vec3(snowUv+vec2(drift,wind)*${i==="ice"?".009":".058"},${Un[n]}.0));
      ${i==="groomed"||i==="powder"?`
      // A second grain scale breaks up the repeating tile. Mipmaps average it at distance.
      vec4 crystals=texture(surfaceTiles,vec3(snowUv.yx*3.71+vec2(.27,.63),${Un.powder}.0));
      float loose=smoothstep(-.70,.82,wind+.25*drift)*${i==="groomed"?".25":".58"};
      ${i==="groomed"?`
      // Add rounded drifts at a larger scale and blend in the grain of fresh snow.
      vec4 powder=texture(surfaceTiles,vec3(snowUv*.61+vec2(.09*wind,.07*drift),${Un.powder}.0));
      float freshCover=snowSurface.y*(.83+.17*wind);
      loose+=snowSurface.x*.21+freshCover*.24;
      grain=mix(grain,powder,snowSurface.x*.28+freshCover*.48);
      `:""}
      grain.rg=mix(grain.rg,crystals.gr,loose);
      grain.ba=mix(grain.ba,crystals.ba,loose);
      `:""}
      ${i==="groomed"?`
      // The end of the landing slope moves with the hill's longitudinal scale.
      float runout=smoothstep(144.0,192.0,ground.x/snowScene.x);
      float wear=runout*(.36+.19*wind+.12*drift);
      vec2 scuffUv=ground*vec2(.34,.48)+vec2(.09*wind,.05*drift);
      vec4 scuff=texture(surfaceTiles,vec3(scuffUv,${Un.wornSnow}.0));
      // Crushed, irregular plough ridges outside the polished ski paths.
      float ruts=ground.y*8.6+ground.x*.43+wind*1.6+drift*2.1;
      float plough=runout*(1.-smoothstep(.42,2.1,fwidth(ruts)))*smoothstep(.42,.91,scuff.a);
      grain=mix(grain,scuff,clamp(wear+.35*plough,0.,.86)*(1.-.86*freshCover));
      grain.g+=.09*plough*cos(ruts);
      diffuseColor.rgb*=1.+plough*(.066*sin(ruts)-.035);
      `:""}
      float ridges=ground.y*${i==="groomed"?"66.0":"38.5"}+.56*sin(ground.x*.92)+.36*sin(ground.x*.43+ground.y*3.2);
      float remaining=1.0-smoothstep(.38,2.1,fwidth(ridges));
      float compact=(1.0-smoothstep(1.8,7.2,abs(ground.y+.61*drift)))*.46;
      float groom=${u(c)}*remaining*mix(.36,.93,smoothstep(-.83,.78,wind+.19*drift))*(1.0-compact);
      ${i==="groomed"?"groom*=(1.0-.85*runout)*(1.-.66*snowSurface.x)*(1.-freshCover);":""}
      float track=0.0,bank=0.0;
      ${i==="groomed"||i==="packed"?`
        vec2 stamp=vec2(ground.x/(240.0*snowScene.x),.5+ground.y/16.0);
        track=texture2D(runHistory,stamp).r;
        vec2 side=vec2(0.,1./512.);
        bank=texture2D(runHistory,stamp+side).r-texture2D(runHistory,stamp-side).r;
        groom*=1.-track;
        // Polished track centers and displaced snow along each edge.
        float lip=max(0.,abs(bank)-.28*track);
        diffuseColor.rgb*=1.-vec3(.17,.135,.10)*track+(.035+.064*snowSurface.y)*lip;
      `:""}
      float grooves=sin(ridges)*groom;
      ${i==="ice"?`
      float polish=1.0-smoothstep(.018,.049,abs(abs(ground.y+.005)-.27));
      diffuseColor.rgb*=mix(vec3(.79,.88,.94),vec3(.94,1.01,1.04),polish);
      // More fresh snow sticks to the lips of the groove than the ski contact patch.
      float dust=trackSnow*(1.-.73*polish)*(.6+.4*smoothstep(.15,.83,grain.a+.24*wind));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.925,.975),dust);
      `:""}
      diffuseColor.rgb*=1.0+${u(o)}*(grain.a-.50)+.033*drift+.023*wind-.033*grooves;
      ${i==="groomed"?`
      diffuseColor.rgb*=1.+freshCover*(.035+.13*(powder.a-.5));
      `:""}
      if(snowLanding.w>0.0) {
        vec2 footprint=(ground-snowLanding.xy)/(vec2(1.75,.69)*snowLanding.z);
        float shade=exp(-1.6*dot(footprint,footprint))*snowLanding.w;
        diffuseColor.rgb*=1.0-vec3(1.28,1.18,1.05)*shade;
      }
      // Drifting procedural cloud shadows during daytime (zero extra draw calls).
      if(snowScene.y<.5&&snowCloud.y>.05) {
        vec2 cp=ground*.012+vec2(snowCloud.x*.032,snowCloud.x*.014);
        float c1=sin(cp.x+sin(cp.y*1.3)*.7)*cos(cp.y-sin(cp.x*.9)*.6);
        float c2=sin(cp.x*2.1-cp.y*1.4+.8)*.5;
        float shadowBand=smoothstep(.15,.85,(c1+c2)*.5+.5)*snowCloud.y;
        diffuseColor.rgb*=mix(vec3(1.0),vec3(.86,.90,.97),shadowBand*.26);
      }
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+(grain.b-.50)*${u(a)}-.043*wind-.031*grooves-.19*track-${u(c)}*compact*.12,.16,.97);
      ${i==="groomed"?"roughnessFactor=clamp(roughnessFactor-.11*(1.-snowSurface.x)+.08*freshCover,.28,.99);":""}
      ${i==="ice"?"roughnessFactor=mix(mix(.44,roughnessFactor*.60,polish),.81,dust);":""}
    `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec2 slopes=tileSlope(grain)*${u(s)};
      slopes.y+=cos(ridges)*groom*.135;
      ${i==="groomed"||i==="packed"?`
      // The height gradient follows both axes, including sideways braking marks.
      float compression=(.003+.005*snowSurface.x+.008*snowSurface.y);
      float trackHeight=compression*(lip*.6-track);
      normal=heightNormal(-vViewPosition,normal,trackHeight);
      `:""}
      normal=tileNormal(-vViewPosition,normal,dFdx(snowUv),dFdy(snowUv),slopes);
    `).replace("#include <aomap_fragment>",`#include <aomap_fragment>
      ${i==="powder"?"totalEmissiveRadiance+=vec3(.84,.38,.115)*windowSpill*snowScene.y;":""}
      ${i==="groomed"||i==="powder"?`
      // Two-tier crystal glints (tight specular diamond flecks + soft icy sheen), faded at subpixel scale.
      vec3 viewDir=normalize(vViewPosition);
      vec3 sunView=normalize(mat3(viewMatrix)*snowSun);
      float resolved=1.-smoothstep(.018,.091,max(fwidth(snowUv.x),fwidth(snowUv.y)));
      float fleck=smoothstep(.55,.84,crystals.a)*smoothstep(.45,.78,crystals.b);
      vec3 halfRay=normalize(viewDir+sunView);
      float nDotH=max(0.,dot(halfRay,normal));
      float glint=pow(nDotH,76.)*.68+pow(nDotH,196.)*1.15;
      float sheen=pow(nDotH,18.)*.16;
      float freshBoost=1.0+.42*snowSurface.y;
      vec3 glintTint=mix(vec3(1.0,.96,.88),vec3(.74,.86,1.05),snowScene.y);
      totalEmissiveRadiance+=glintTint*(glint*fleck*resolved*freshBoost+sheen*(1.-.55*snowSurface.x))*(1.-track)*(.46+.54*(1.-snowScene.y))*(1.-.55*snowSurface.x);
      // Subtle subsurface ice-blue shadow bounce and grazing warm forward translucency.
      float fresnel=pow(1.-max(0.,dot(normal,viewDir)),3.0);
      float backScatter=pow(max(0.,dot(-viewDir,sunView)),3.5)*fresnel*(1.-snowScene.y);
      reflectedLight.indirectDiffuse*=mix(vec3(1.),vec3(.88,.94,1.05),clamp(1.-max(0.,dot(normal,sunView)),0.,1.)*.32);
      reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.0,.92,.78)*backScatter*.26;
      `:""}
      // Subtle valley height fog enhances vertical scale below the takeoff tower (daytime only).
      float valleyFog=(1.-smoothstep(-78.,-8.,snowPoint.y))*smoothstep(18.,140.,length(vViewPosition))*(1.-snowScene.y);
      reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,vec3(.68,.79,.92),valleyFog*.22);
      float contactShade=1.0;
      if(snowContact.w>0.0) {
        vec2 body=snowPoint.xz-snowContact.xz;
        float under=.057*exp(-dot(body,body)*1.35);
        contactShade-=(max(skiShade(snowSkis[0],snowPoint),skiShade(snowSkis[1],snowPoint))+under)*snowContact.w;
      }
      reflectedLight.indirectDiffuse*=contactShade;
      reflectedLight.directDiffuse*=mix(1.0,contactShade,.58);
    `)},f}function Yp(i,e,t){let n=document.createElement("canvas");n.width=1024,n.height=1024;let s=n.getContext("2d");s.fillStyle="white";function r(a,l,c){s.save(),s.translate(512,l*256+128);let h=Math.min(750/a.width,188/a.height);s.scale(h,h),s.translate(-a.width/2,-a.height/2),c(),s.restore()}r(i,0,()=>{s.beginPath();for(let a of i.triangles){let[l,c,h]=a.map(u=>i.points[u]);s.moveTo(...l),s.lineTo(...c),s.lineTo(...h),s.closePath()}s.fill("evenodd")}),r(e,1,()=>{for(let[a,l,c,h]of e.rectangles)s.fillRect(a,l,c-a,h-l)}),s.font="italic 900 138px sans-serif",s.textAlign="center",s.fillText("SKOKI 2027",512,690,816);for(let a=0;a<4;a++){let l=260+a*138;s.beginPath(),s.moveTo(l,808),s.lineTo(l+82,808),s.lineTo(l+162,896),s.lineTo(l+82,984),s.lineTo(l,984),s.lineTo(l+80,896),s.fill()}let o=new tn(n);return o.flipY=!1,o.anisotropy=Math.min(t,8),o}function Jp(i,e,t){let n=new bt({vertexColors:!0,side:wt,envMapIntensity:.74});n.customProgramCacheKey=()=>"venue-panels";let s=`varying vec3 venuePosition,venueFace; varying vec2 panelUV; varying float finishId;
`;return n.onBeforeCompile=r=>{r.uniforms.venueTiles=i,r.uniforms.boardPrints={value:e},r.uniforms.venueWeather=t,r.vertexShader=`attribute float surfaceKind;
`+s+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      venuePosition=position;
      venueFace=abs(normal);
      panelUV=uv;
      finishId=surfaceKind-10.0;`),r.fragmentShader=s+Lu+wa+`
      uniform highp sampler2DArray venueTiles;
      uniform sampler2D boardPrints;
      uniform vec2 venueWeather;
    `+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 p=venuePosition;
      bool metal=finishId<.5;
      bool rubber=finishId>.5&&finishId<1.5;
      bool padded=finishId>2.5;
      vec2 coords=venueFace.y>max(venueFace.z,venueFace.x)?p.xz:venueFace.x>venueFace.z?p.zy:p.xy;
      vec2 uvDetail=coords*(padded?1.8:metal?.48:rubber?.62:.41);
      vec4 scan=texture(venueTiles,vec3(uvDetail,min(3.0,finishId)));
      float finishRough=metal?.36:rubber?.83:padded?.49:.91;
      float finishMetal=metal?.47:0.0;
      float wrinkle=0.0;
      float damp=venueWeather.x;
      float detailFade=1.-smoothstep(15.,58.,length(vViewPosition));
      if(finishId>1.5&&finishId<2.5&&venueFace.y<.5) {
        vec2 wall=panelUV;
        vec2 spacing=vec2(2.2,1.14);
        vec2 local=fract(wall/spacing)*spacing;
        vec2 border=min(local,spacing-local);
        vec2 pixel=max(fwidth(wall),vec2(.0001));
        vec2 joint=1.-smoothstep(vec2(.003),vec2(.009)+pixel,border);
        float seam=max(joint.x,joint.y)*(1.-smoothstep(.015,.095,max(pixel.x,pixel.y)));
        // Small front panels already have individual physical anchors and gaps.
        float anchor=0.;
        if(venueFace.x<.5||abs(p.x)>.1) {
          float hole=length(border-vec2(.17,.28));
          anchor=(1.-smoothstep(.019,.032+max(pixel.x,pixel.y),hole))
            *(1.-smoothstep(.018,.075,max(pixel.x,pixel.y)));
        }
        float pour=sin(dot(floor(wall/spacing),vec2(4.17,7.23)));
        float run=texture(venueTiles,vec3(coords*vec2(1.38,.064),2.)).a;
        float drip=sin(coords.x*37.+sin(coords.x*12.))+sin(coords.x*63.);
        float streak=smoothstep(.43,.64,run+.055*drip)*exp(-local.y*2.6);
        float runoff=exp(-abs(local.y-.54)*5.)*smoothstep(.42,.68,run+.04*drip);
        float stain=(.17+.16*damp)*streak+.14*runoff+.065*exp(-wall.y*3.);
        diffuseColor.rgb*=1.+detailFade*(.045*pour-stain-.26*seam-.62*anchor)-.10*damp;
        wrinkle-=detailFade*(.005*seam+.013*anchor);
        finishRough=.86-.21*damp-.09*streak;
      }
      if(finishId>3.5) {
        vec2 st=panelUV;
        float row=finishId-4.0;
        vec2 mark=vec2(st.x,(row+.06+.88*st.y)*.25);
        float ink=texture(boardPrints,mark).a;
        vec3 printColor=row<.5?vec3(.001,.158,.48):row<1.5?vec3(.012,.115,.236):vec3(.97);
        float stripe=abs(st.x-.5+.033*(st.y-.5));
        float aa=max(fwidth(stripe),.0005);
        float slash=smoothstep(.435-aa,.435+aa,stripe)*(1.0-smoothstep(.458-aa,.458+aa,stripe));
        diffuseColor.rgb=mix(diffuseColor.rgb,printColor,max(ink,slash*.8));
        // Soft vinyl rolls towards the welded perimeter. Leave the logo area taut.
        vec2 edge=min(st,1.-st)*vec2(3.55,1.);
        float rim=min(edge.x,edge.y);
        float roll=1.-smoothstep(0.,.115,rim);
        float along=edge.x<edge.y?st.y:st.x*3.55;
        float pixel=max(.0001,fwidth(along));
        float resolved=1.-smoothstep(.006,.026,pixel);
        float seam=1.-smoothstep(.002,.006+pixel,abs(rim-.04));
        float thread=smoothstep(-.42,.08,cos(along*265.))*resolved;
        float phase=st.x*74.+sin(p.x*3.7+p.z*2.3)+st.y*6.;
        float folds=sin(phase)*.62+sin(phase*1.73+.8)*.38;
        float gather=exp(-edge.y*5.5)*(1.-smoothstep(.02,.09,pixel));
        float dirt=smoothstep(.77,1.,st.y)*(.32+.68*scan.a);
        float frost=venueWeather.y*(1.-smoothstep(.0,.038+.06*scan.a,st.y));
        wrinkle=detailFade*(-.032*roll-.003*seam*resolved+.009*folds*gather);
        diffuseColor.rgb*=1.-detailFade*(.29*roll+.28*seam*resolved-.19*thread*seam
          +.13*dirt-.16*folds*gather-.08*exp(-abs(rim-.08)*34.));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.79,.88,.97),frost);
        finishRough=mix(.47-.064*ink-.095*damp+.08*dirt,.91,frost);
      }
      diffuseColor.rgb*=1.0+(scan.a-.5)*(rubber?.42:padded?.18:metal?.31:.64);
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=clamp(finishRough+(scan.b-.5)*.37,.19,.97);
    `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
      metalnessFactor=finishMetal;
    `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      normal=heightNormal(-vViewPosition,normal,wrinkle);
      normal=tileNormal(-vViewPosition,normal,dFdx(uvDetail),dFdy(uvDetail),tileSlope(scan)*(padded?.32:.60));
    `)},n}function Pu(i){let e=new bt({vertexColors:!0,side:wt,roughness:.78,envMapIntensity:.43});return e.customProgramCacheKey=()=>"podmuch-arena-surfaces",e.onBeforeCompile=t=>{t.uniforms.surfaceTiles=i,t.vertexShader=`attribute float surfaceKind;
      varying vec3 arenaPoint,arenaNormal;
      varying float arenaKind;
    `+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
arenaPoint=position;arenaNormal=normal;arenaKind=surfaceKind;`),t.fragmentShader=Du+Lu+`varying vec3 arenaPoint,arenaNormal;
      varying float arenaKind;
      ${wa}
      vec2 wallCoords(vec3 p,vec3 facing) {
        return facing.y>max(facing.x,facing.z)?p.xz:facing.x>facing.z?p.zy:p.xy;
      }
    `+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 p=arenaPoint,dx=dFdx(p),dy=dFdy(p),facing=abs(arenaNormal);
      vec2 wall=wallCoords(p,facing),arenaDx=wallCoords(dx,facing),arenaDy=wallCoords(dy,facing);
      float layer=-1.0,tone=0.0,relief=0.0;
      vec2 tiling=vec2(1.0);
      float arenaRoughness=roughness;
      float arenaMetal=metalness;
      float arenaHeight=0.0;
      vec2 arenaSlopes=vec2(0.0);
      float fineDetail=1.0-smoothstep(24.0,86.0,length(vViewPosition));
      float needlesPhase=dot(p,vec3(138.0,100.0,119.0));
      float needlesFade=1.0-smoothstep(.8,5.0,fwidth(needlesPhase));
      float quilting=(p.y+.031*sin(dot(p.xz,vec2(3.0,2.4))))*51.0;
      float quiltingFade=1.0-smoothstep(.50,2.8,fwidth(quilting));
      if(arenaKind>.5 && arenaKind<1.5) {
        layer=${Un.concrete}.0;tiling=vec2(.73);tone=.62;relief=.56;
        float stain=sin(dot(p,vec3(.56,.40,.44)))*cos(dot(p,vec3(.82,.24,-.78)));
        diffuseColor.rgb*=1.0+.14*stain;
        arenaRoughness=.87;
      } else if(arenaKind>1.5 && arenaKind<2.5) {
        layer=${Un.wood}.0;tiling=vec2(.66,1.08);tone=.86;relief=.45;
        arenaRoughness=.75;
      } else if(arenaKind>2.5 && arenaKind<3.5) {
        layer=${Un.steel}.0;tiling=vec2(1.13,.91);tone=.32;relief=.25;
        arenaMetal=.30;
        arenaRoughness=.49;
      } else if(arenaKind>3.5 && arenaKind<4.5) {
        arenaMetal=.20;
        arenaRoughness=.19;
        diffuseColor.rgb*=1.0+.12*sin(p.y*4.5+p.x*.42+p.z*.86);
      } else if(arenaKind>4.5 && arenaKind<5.5) {
        float needles=sin(needlesPhase)*sin(dot(p,vec3(127.0,-110.0,150.0)))*needlesFade;
        diffuseColor.rgb*=1.0+.19*needles+.09*sin(p.y*6.2+p.x*.86);
        arenaRoughness=.87;
        arenaHeight=.004*needles;
      } else if(arenaKind>5.5 && arenaKind<6.5) {
        layer=${Un.bark}.0;tiling=vec2(1.6,.72);tone=1.05;relief=.72;
        arenaRoughness=.90;
      } else if(arenaKind>8.5) {
        layer=${Un.oak}.0;tiling=vec2(.32,.68);tone=.94;relief=.62;
        arenaRoughness=.76;
        fineDetail=1.0-smoothstep(56.0,155.0,length(vViewPosition));
      } else if(arenaKind>6.5) {
        layer=${Un.fabric}.0;tiling=vec2(5.5,6.6);tone=.60;relief=.44;
        vec3 u=vec3(.71,0.0,.71);
        wall=vec2(dot(p,u),p.y);
        arenaDx=vec2(dot(dx,u),dx.y);arenaDy=vec2(dot(dy,u),dy.y);
        arenaRoughness=.83;
        if(arenaKind>7.5) {
          float stitch=smoothstep(.73,.98,cos(quilting))*quiltingFade;
          diffuseColor.rgb*=1.0-.27*stitch;
          arenaHeight=-.009*stitch;
          arenaRoughness-=.10*stitch;
        }
      }
      if(layer>=0.0 && fineDetail>0.0) {
        arenaDx*=tiling;arenaDy*=tiling;
        vec4 tile=textureGrad(surfaceTiles,vec3(wall*tiling,layer),arenaDx,arenaDy);
        tile=mix(vec4(128.0/255.0,128.0/255.0,.50,.50),tile,fineDetail);
        diffuseColor.rgb*=1.0+(tile.a-.50)*tone;
        arenaSlopes=tileSlope(tile)*relief;
        arenaRoughness=clamp(arenaRoughness+(tile.b-.50)*.43,.22,1.0);
        if(arenaKind>2.5 && arenaKind<3.5) {
          float wear=smoothstep(.58,.73,tile.a)*smoothstep(.48,.65,tile.b);
          diffuseColor.rgb*=1.0-wear*.16;
          arenaMetal=mix(arenaMetal,.69,wear);
        }
      }
    `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=arenaRoughness;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=arenaMetal;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal=heightNormal(-vViewPosition,normal,arenaHeight);
        normal=tileNormal(-vViewPosition,normal,arenaDx,arenaDy,arenaSlopes);`)},e}function Zp(i,e,t){let n=new bt({map:e,vertexColors:!0,side:wt,roughness:1,envMapIntensity:.15});return n.customProgramCacheKey=()=>"podmuch-distant-mountains",n.onBeforeCompile=s=>{s.uniforms.surfaceTiles=i,s.uniforms.mtnCloud=t?.cloud??{value:new Vector2(0,0)},s.uniforms.mtnScene=t?.scene??{value:new Vector2(1,0)},s.vertexShader=`varying vec3 mountainPoint;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
mountainPoint=position;`),s.fragmentShader=Du+`varying vec3 mountainPoint;
uniform vec2 mtnCloud,mtnScene;
`+s.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        vec3 p=mountainPoint;
        float modelCoverage=0.0;
        #ifdef USE_MAP
          vec2 uvEdge=min(vMapUv,1.0-vMapUv);
          modelCoverage=smoothstep(.018,.11,min(uvEdge.x,uvEdge.y))*smoothstep(-52.0,45.0,p.y);
        #endif
        vec3 up=mat3(viewMatrix)*vec3(0.0,1.0,0.0);
        float grade=1.0-abs(dot(normal,up));
        float ridge=sin(p.x*.028+p.z*.029+.75*sin(p.y*.059));
        float strata=sin(p.y*.37+.75*sin(p.x*.056)+p.z*.044);
        vec2 rockUV=vec2(p.x*.006+p.z*.005,p.y*.007+p.z*.006);
        vec4 rock=texture(surfaceTiles,vec3(rockUV,${Un.rock}.0));
        float exposedFace=grade+ridge*.095+(rock.a-.50)*.52;
        float snowline=.13*smoothstep(-48.0,152.0,p.y);
        float stone=smoothstep(.008,.22,exposedFace-snowline);
        float dust=.055*sin(p.x*.147+p.z*.101)*cos(p.z*.16-p.y*.052);
        vec3 exposed=diffuseColor.rgb*vec3(.34,.41,.50)*(1.0+.18*strata+(rock.a-.50)*1.55);
        diffuseColor.rgb=mix(diffuseColor.rgb*(1.0+.18*ridge+dust),exposed,stone*(.94-.42*modelCoverage));
        roughnessFactor=mix(roughnessFactor,clamp(.74+(rock.b-.50)*.52,.58,.96),stone);
        #ifdef USE_MAP
          vec3 reliefColor=texture2D(map,vMapUv).rgb;
          diffuseColor.rgb*=mix(vec3(1.0),mix(vec3(.38,.44,.54),vec3(1.12),reliefColor),modelCoverage*.94);
        #endif
        float alpinePeak=smoothstep(42.0,158.0,p.y)*(1.0-stone*.48);
        diffuseColor.rgb*=1.0+alpinePeak*.16;
        if(mtnScene.y<.5&&mtnCloud.y>.05) {
          vec2 mcp=p.xz*.007+vec2(mtnCloud.x*.022,mtnCloud.x*.010);
          float mc=smoothstep(.15,.85,(sin(mcp.x+sin(mcp.y*1.2)*.6)*cos(mcp.y))*.5+.5)*mtnCloud.y;
          diffuseColor.rgb*=mix(vec3(1.0),vec3(.80,.86,.95),mc*.30);
        }
        float mtnHaze=(1.-smoothstep(-60.,48.,p.y))*(1.-mtnScene.y);
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.88,.94,1.06),mtnHaze*.24);
      `).replace("#include <map_fragment>","")},n}function Fu(i,e,t,n,s){let r=i==="venue",o=r?4:11,a=window.SkokiAssets,l=r?1024:256;function c(m,v){let E=l/[4,2,1][v];if(m.byteLength!==E*E*o*4)throw new Error("Niekompletna tekstura "+i);let _=new ms(new Uint8Array(m),E,E,o);return _.generateMipmaps=!0,_}function h(m,v){return m.wrapS=m.wrapT=zn,m.magFilter=yt,m.minFilter=un,m.anisotropy=Math.min(n,[1,4,8][v]),m.needsUpdate=!0,m}let u=h(c(e,0),0),f={value:u},p=0,d=!1;async function g(m){if(r&&m===2)try{let v=await window.PodmuchGraphics.compressedVenue(t,a);if(v)return v}catch(v){console.warn("KTX2: używam tekstur RGBA",v)}return c(await window.SkokiBoot.unpack(a[i][m]),m)}async function A(m){let v=++p;try{let E=m?h(await g(m),m):u;if(d||v!==p){E!==u&&E.dispose();return}let _=f.value;f.value=E,_!==u&&_.dispose(),_!==E&&s()}catch(E){console.warn("Pozostaje bieżąca jakość tekstur",E)}}return{sample:f,setProfile:A,dispose(){d=!0,f.value!==u&&f.value.dispose(),u.dispose()}}}var di=(i,e,t)=>Math.max(e,Math.min(t,i)),gy=new D(-.48,.82,-.33).normalize();function jp(i,e,t,n,s,r,o=0){return n.subVectors(e,i).normalize(),s.set(-Math.sin(o),0,Math.cos(o)),s.addScaledVector(n,-s.dot(n)).normalize(),t.crossVectors(n,s).normalize(),r.makeBasis(t,n,s)}var xy=`varying vec3 podmuchRest;
  uniform vec3 podmuchSuit,podmuchLegs,podmuchHelmet,podmuchFlex,podmuchBoots,podmuchLens,podmuchGloves;
  uniform vec2 podmuchBib,podmuchFlow,podmuchTraits,podmuchDust;
  uniform float podmuchTeamLivery,podmuchBootTint,podmuchV27;
  uniform sampler2D podmuchPrint;
  float bibInk(vec2 uv,vec2 cell,vec2 size) {
    vec2 inset=clamp(uv,.012,.988);
    float mask=step(.0,min(min(uv.x,uv.y),min(1.0-uv.x,1.0-uv.y)));
    return mask*texture2D(podmuchPrint,(cell+inset*size)*.25).r;
  }
  float bibDigit(vec2 uv,float digit) {
    return bibInk(uv,vec2(mod(digit,4.0),floor(digit/4.0)),vec2(1.0));
  }
  float seam(float x,float w) {
    float aa=clamp(fwidth(x)*.66,.0004,w*3.0);
    return 1.0-smoothstep(w-aa,w+aa,abs(x));
  }`;function vy(){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.fillStyle="#fff";function t(s,r,o,a,l,c){e.save(),e.font="900 260px Arial, sans-serif";let h=e.measureText(s),u=h.actualBoundingBoxAscent+h.actualBoundingBoxDescent;e.translate(r,o+l),e.transform(1,0,-c,1,0,0),e.scale((a-l*c)/(h.actualBoundingBoxLeft+h.actualBoundingBoxRight),l/u),e.fillText(s,h.actualBoundingBoxLeft,-h.actualBoundingBoxDescent),e.restore()}for(let s=0;s<10;s++)t(String(s),s%4*256+(s===1?52:15),Math.floor(s/4)*256+16,s===1?155:226,224,.104);t("SKOKI",24,794,564,204,.14),t("2027",628,794,369,204,.14);let n=new tn(i);return n.flipY=!1,n.anisotropy=4,n}var _y={bib:`
    vec3 p=podmuchRest;
    float w=abs(p.z);
    vec2 panel=vec2(p.x>.012?-p.z:p.z,p.y);
    float face=smoothstep(.044,.075,abs(p.x-.012));
    float size=clamp(floor(podmuchBib.x+.5),0.0,999.0);
    float count=size<10.0?1.0:size<100.0?2.0:3.0;
    vec2 digit=vec2(count>2.0?.078:.101,.155);
    vec2 uv=vec2(panel.x,1.214-p.y)/digit+.5;
    float number=bibDigit(uv-vec2((count-1.0)*.475,0),mod(size,10.0));
    if(count>1.0)number=max(number,bibDigit(uv+vec2((3.0-count)*.475,0),mod(floor(size*.1),10.0)));
    if(count>2.0)number=max(number,bibDigit(uv+vec2(.95,0),floor(size*.01)));
    float word=bibInk(vec2(panel.x/.231,(1.347-p.y)/.045)+.5,vec2(0,3),vec2(4,1));
    float hem=p.y-.012*sin(14.0*p.z);
    float crown=p.y+.021*smoothstep(.02,.155,w);
    vec3 ink=vec3(.008,.018,.036);
    vec3 base=mix(vec3(.86,.91,.94),vec3(.99,.625,.018),podmuchBib.y);
    vec3 sun=vec3(1.,.352,.011);
    vec3 dye=mix(base,sun,smoothstep(1.304,1.307,crown));
    dye=mix(dye,ink,1.-smoothstep(1.105,1.109,hem));
    dye=mix(dye,ink,max(face*max(word,number),seam(crown-1.31,.002)));
    if(podmuchV27>.5) {
      dye=mix(base,ink,max(face*number,1.-smoothstep(1.088,1.091,hem)));
      dye=mix(dye,podmuchSuit,max(seam(hem-1.096,.006),smoothstep(.885,.9,w/.205)));
      dye=mix(dye,mix(podmuchSuit,ink,smoothstep(.35,.8,dot(podmuchSuit,vec3(.21,.72,.07)))),face*word);
    }
    for(int i=0;i<3;i++) {
      float bar=seam(panel.x-(p.y-1.087)*.54+.022-float(i)*.022,.0075);
      dye=mix(dye,i==2?sun:vec3(.83,.9,.95),face*bar*seam(hem-1.087,.009));
    }
    float hemEdge=seam(hem-1.071,.0015)+seam(hem-1.078,.001);
    float ripple=sin(p.y*102.+p.z*37.+podmuchFlow.y*sin(podmuchFlow.x*18.+p.z*29.))*(1.-smoothstep(1.09,1.17,p.y));
    float knit=sin(760.*p.z)*cos(832.*p.y)*(1.-smoothstep(.7,2.4,fwidth(p.y)*832.));
    diffuseColor.rgb=dye*(1.+.09*knit+.056*ripple+.32*hemEdge);
    podmuchRelief=hemEdge*.00038+ripple*.00051+knit*.00014;
    podmuchRoughness=.63-.085*number;`,cloth:`
    vec3 p=podmuchRest;
    float width=abs(p.z);
    float arm=smoothstep(.229,.263,width+.025*smoothstep(1.18,1.33,p.y))*smoothstep(.86,.94,p.y);
    float leg=1.0-smoothstep(.96,1.045,p.y);
    float outside=smoothstep(.149,.192,width);
    float line=p.x+.014+.04*sin(8.*p.y);
    float legJoin=line-.056*smoothstep(.48,.91,p.y);
    float armJoin=p.x+.024+.16*(p.y-1.28);
    float panel=mix(legJoin,armJoin,arm);
    float edge=max(leg*outside,arm);
    float lamination=smoothstep(.0,.004,-panel)*edge;
    vec3 dye=mix(podmuchLegs,podmuchSuit,smoothstep(.996,1.12,p.y));
    vec3 gold=vec3(.98,.342,.009);
    float shoulder=p.y+.26*p.x+.32*(width-.22);
    float yoke=smoothstep(1.384,1.393,shoulder)*smoothstep(.142,.194,width);
    dye=mix(dye,dye*.52+vec3(.004,.006,.009),lamination);
    dye=mix(dye,gold,yoke);
    float cuff=arm*seam(p.y-.963-.21*p.x,.013);
    float trim=edge*seam(panel-.009,.0023)*smoothstep(.26,.32,p.y);
    float flash=seam(shoulder-1.37,.0045)*arm;
    dye=mix(dye,gold,max(cuff,max(trim*.78,flash)));
    float stripe=arm*seam(p.y-1.27+.38*p.x,.03);
    dye=mix(dye,vec3(.017,.031,.048),stripe);
    for(int i=0;i<3;i++){
      float mark=seam(p.x+.026-float(i)*.021-.46*(p.y-1.27),.0064)*seam(p.y-1.27+.38*p.x,.014);
      dye=mix(dye,i==2?gold:vec3(.79,.84,.9),stripe*mark);
    }
    float threadPhase=p.y*1130.;
    float stitches=mix(.76,.6+.4*sin(threadPhase),1.-smoothstep(.75,2.,fwidth(threadPhase)));
    float seamEdge=edge*seam(panel,.0023);
    float stitched=edge*seam(abs(panel)-.005,.0013)*stitches;
    float zipper=seam(width,.0035)*step(.05,p.x)*smoothstep(.93,.95,p.y);
    dye*=1.-.41*seamEdge-.62*zipper;
    // Flatlock seams around the sleeve panels and contrasting knee reinforcement.
    float gusset=leg*outside*(1.-smoothstep(.082,.087,abs(p.y-.544+.32*p.x)));
    dye*=1.-.19*gusset;
    float piping=seam(abs(p.y-.544+.32*p.x)-.086,.002)*leg*outside;
    piping+=arm*seam(p.y-1.11+.28*p.x,.004);
    diffuseColor.rgb=mix(dye,gold,.78*piping)+stitched*.032;
    float weaveA=dot(p,vec3(532.0,109.0,-235.0));
    float weaveB=dot(p,vec3(-248.0,466.0,153.0));
    float threadFade=1.0-smoothstep(.58,2.4,max(fwidth(weaveA),fwidth(weaveB)));
    float thread=sin(weaveA)*sin(weaveB)*threadFade;
    diffuseColor.rgb*=1.0+thread*.13;
    float knee=(1.0-smoothstep(.016,.085,abs(p.y-.535)))*
      (1.0-smoothstep(-.041,.032,p.x))*mix(podmuchFlex.x,podmuchFlex.y,step(0.0,p.z));
    float hip=(1.0-smoothstep(.014,.104,abs(p.y-.96-.18*width)))*
      smoothstep(.01,.105,p.x)*podmuchFlex.z;
    float kneeFold=cos(p.y*147.0+p.x*36.0+p.z*14.0);
    float hipFold=cos(p.y*111.0-p.x*46.0-width*28.0);
    float clothPhase=dot(p,vec3(19.,80.,-24.));
    float flap=podmuchFlow.y*(1.-smoothstep(.65,2.1,fwidth(clothPhase)))*edge*
      sin(clothPhase+podmuchFlow.x*19.)*sin(p.y*13.+p.z*7.-podmuchFlow.x*6.);
    diffuseColor.rgb*=1.+.037*flap;
    diffuseColor.rgb*=1.0+(kneeFold*knee*.105+hipFold*hip*.086);
    float snowPatch=clamp(sin(p.x*27.+p.y*19.)*cos(p.z*23.-p.y*13.)*.5+.5,0.,1.);
    float suitSnow=podmuchDust.x*smoothstep(.26,.74,snowPatch)*(.38+.62*smoothstep(.5,.95,p.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.95,.99),suitSnow*.68);
    podmuchRelief=(thread*.00018+stitched*.00031+seamEdge*.00042+zipper*.00072+
      kneeFold*knee*.00125+hipFold*hip*.0011+flap*.00083);
    podmuchRoughness=mix(.81+thread*.08-.055*(hip+knee)-.09*lamination,.94,suitSnow*.55);`,glove:`
    vec3 p=podmuchRest;
    diffuseColor.rgb=podmuchGloves*(.8+min(1.,diffuseColor.g*12.)*.4);
    float edge=seam(p.y-.91,.0036)+seam(p.y-.922,.0018);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.342,.009),min(edge,1.));
    podmuchRoughness=.63;
    podmuchRelief=.00035*edge;`,shell:`
    vec3 p=podmuchRest;
    float panel=1.-smoothstep(1.655,1.682,p.y);
    float sweep=1.727+.013*cos(27.*(p.x+.008))-.095*p.x;
    float stripe=seam(p.y-sweep,.00135)*smoothstep(-.048,.025,p.x)
      *(1.-smoothstep(.110,.139,p.x));
    float fibre=sin(2140.*(p.x+p.y))*sin(2140.*(p.x-p.y))
      *(1.-smoothstep(.00024,.0013,fwidth(p.y)));
    vec3 paint=podmuchHelmet*(1.+.054*fibre);
    paint=mix(paint,paint*.58+vec3(.012,.014,.017),panel);
    diffuseColor.rgb=mix(paint,vec3(.94,.46,.045),stripe);
    float rail=abs(p.z)-.047-.018*cos(23.*p.x);
    float vent=seam(rail,.006)*smoothstep(1.733,1.754,p.y)*(1.-smoothstep(.052,.073,abs(p.x)));
    float rim=seam(abs(rail)-.007,.0018)*smoothstep(1.74,1.755,p.y);
    float helmPatch=clamp(sin(p.x*39.+p.z*29.)*.5+.5,0.,1.);
    float helmSnow=podmuchDust.x*smoothstep(.22,.78,helmPatch)*smoothstep(1.64,1.74,p.y);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.007,.012,.018),vent*.84)+rim*.13;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,.99),helmSnow*.62);
    podmuchRelief=.00072*rim-.0028*vent;
    podmuchRoughness=mix(.425+.08*panel-.16*stripe+.036*fibre,.93,helmSnow*.65);`,lens:`
    vec3 p=podmuchRest;
    float top=smoothstep(1.645,1.708,p.y);
    float mirror=.55+.23*top;
    float rimDist=max(smoothstep(.052,.088,abs(p.z)),1.-smoothstep(1.646,1.678,p.y));
    float frostGrain=clamp(sin(p.z*210.+p.y*160.)*.5+.5,0.,1.);
    float frost=podmuchDust.y*rimDist*(.45+.55*frostGrain);
    diffuseColor.rgb=mix(podmuchLens*mirror,vec3(.88,.94,.99),frost*.58);
    podmuchRoughness=mix(.083,.48,frost);`,skin:`
    vec3 p=podmuchRest;
    float side=abs(p.z);
    float cheek=smoothstep(.011,.043,side);
    float front=smoothstep(.023,.090,p.x);
    float flush=front*cheek*exp(-pow(abs((p.y-1.634)*53.),2.));
    float shadow=mix(.69,1.,smoothstep(1.574,1.614,p.y));
    shadow*=1.-.32*smoothstep(1.637,1.660,p.y);
    shadow*=1.-.26*cheek*(1.-smoothstep(.063,.093,p.x));
    vec3 skin=diffuseColor.rgb*vec3(.79,.644,.535)*shadow;
    skin*=vec3(1.+.12*flush,1.-.057*flush,1.-.047*flush);
    float lips=1.-smoothstep(.75,1.25,length(vec2(p.z/.029,(p.y-1.608)/.010)));
    float edge=1.598+.035*smoothstep(.012,.066,side);
    float jaw=1.-smoothstep(edge-.006,edge+.005,p.y);
    float moustache=(1.-smoothstep(.021,.036,side))
      *(1.-smoothstep(.004,.012,abs(p.y-1.619+.13*side)));
    float beard=max(jaw,moustache)*(1.-lips)*front*smoothstep(1.55,1.58,p.y)*podmuchTraits.y;
    skin*=mix(vec3(1.08,1.055,1.02),vec3(.49,.36,.31),podmuchTraits.x);
    vec2 cell=vec2(p.z+sign(p.z)*(.14-p.x)*.78,p.y+.32*p.x)*1120.;
    cell+=vec2(.24*sin(cell.y*1.83),.23*cos(cell.x*1.57));
    vec3 hash=fract(floor(cell).xyx*vec3(.1031,.1030,.0973));
    hash+=dot(hash,hash.yzx+33.33);
    float density=fract((hash.x+hash.y)*hash.z);
    float hair=1.-smoothstep(.14,.37,length(fract(cell)-.5));
    float detail=1.-smoothstep(.34,1.25,max(fwidth(cell.x),fwidth(cell.y)));
    float grain=mix(.24,step(.38,density)*hair,detail);
    diffuseColor.rgb=mix(skin,vec3(.016,.011,.009),beard*(.29+.62*grain));
    podmuchRoughness=.63+.12*beard-.19*lips;`,boots:`
    float luminance=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
    float skin=mix(.14,.92,sqrt(clamp(luminance,0.0,1.0)));
    diffuseColor.rgb=mix(diffuseColor.rgb,podmuchBoots*skin,podmuchBootTint*.78);`},yy=`
  vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float heading=atan(ray.z,ray.x);
  float ridge=.11+.06*sin(heading*5.)+.035*cos(heading*13.)+.018*sin(heading*37.);
  float tree=heading*51.;
  float peak=1.-abs(fract(tree)*2.-1.);
  float line=.024*sin(heading*7.)+.013*cos(heading*15.);
  float width=max(.003,fwidth(ray.y));
  float branches=peak*fract(sin(floor(tree)*.37)*238.7)*(1.-smoothstep(.2,1.,fwidth(tree)));
  float wood=smoothstep(line-.06-width,line-.06+width,ray.y)
    *(1.-smoothstep(line+branches*.093-width,line+branches*.093+width,ray.y));
  float mountain=smoothstep(line-width,line+width,ray.y)*(1.-smoothstep(ridge-width,ridge+width,ray.y));
  outgoingLight*=1.-.39*mountain-.42*wood;
  outgoingLight+=podmuchLens*.12*exp(-abs(ray.y-line+.12)*15.);
`;function Sy(i,e){let t=i.name,n=i.userData.channel;if(["suit","legs","gloves","boots","helmet","trim"].includes(n)){n==="helmet"&&(i.envMapIntensity=1.12),i.color=e[n==="trim"?"suit":n];return}let s=n==="bib"||n==="lens"?n:t==="Rękawice"?"glove":t==="Plastron"?"bib":t.startsWith("Kombinezon")?"cloth":t.startsWith("Kask")?"shell":t==="Carbon Pro · szyba"?"lens":t.startsWith("Twarz")?"skin":t==="TAHTO · Skan buta Ahonena"?"boots":null;s&&(s==="shell"?(i.envMapIntensity=.94,i.clearcoat=.24,i.clearcoatRoughness=.32):s==="lens"&&(i.envMapIntensity=1.39,i.roughness=.12,i.clearcoat=.54,i.clearcoatRoughness=.085,i.iridescence=.082,i.iridescenceThicknessMinimum=220,i.iridescenceThicknessMaximum=310),i.customProgramCacheKey=()=>`podmuch-finish-${s}`,i.onBeforeCompile=r=>{s==="bib"&&(r.uniforms.podmuchPrint={value:e.print},r.uniforms.podmuchV27={value:+(n==="bib")}),r.uniforms.podmuchSuit={value:e.suit},r.uniforms.podmuchLegs={value:e.legs},r.uniforms.podmuchHelmet={value:e.helmet},r.uniforms.podmuchBoots={value:e.boots},r.uniforms.podmuchGloves={value:e.gloves},r.uniforms.podmuchLens={value:e.goggles},r.uniforms.podmuchBootTint=e.bootTint,r.uniforms.podmuchFlex={value:e.flex},r.uniforms.podmuchTraits={value:e.traits},r.uniforms.podmuchFlow={value:e.flow},r.uniforms.podmuchDust={value:e.dust},r.uniforms.podmuchBib={value:e.bib},r.uniforms.podmuchTeamLivery=e.team,r.vertexShader=`varying vec3 podmuchRest;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
podmuchRest=position;`),r.fragmentShader=xy+wa+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float podmuchRelief=0.0,podmuchRoughness=roughness;
        {${_y[s]}}
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=heightNormal(-vViewPosition,normal,podmuchRelief);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=podmuchRoughness;`),s==="lens"&&(r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",yy+`
#include <opaque_fragment>`))})}function My(i,e){let t=e.getObjectByProperty("isMesh",!0),n=i.getObjectByProperty("isSkinnedMesh",!0),{skeleton:s,bindMatrix:r}=n,{geometry:o,material:a}=t,l=o.getAttribute("position"),c=new Uint16Array(l.count*4),h=new Float32Array(c.length),[u,f,p]=["torso","neck","head"].map(M=>s.bones.findIndex(S=>S.name===M)),d=(M,S,x)=>{let y=di((x-M)/(S-M),0,1);return y*y*(3-2*y)};for(let M=0;M<l.count;M++){let S=l.getX(M),x=l.getY(M),y=l.getZ(M),B=d(.054,.102,S)*(1-d(1.595,1.644,x)),b=(1-d(1.535,1.581,x))*d(1.448,1.502,x);l.setXYZ(M,S+.004*B+.003*b,x,y*(1+.21*B+b*(.065+.055*(1-d(1.485,1.537,x)))));let R=1-d(1.476,1.515,x),F=d(.064,.112,S)*d(1.548,1.589,x),O=Math.max(d(1.555,1.624,x),F),I=M*4;c[I]=u,c[I+1]=f,c[I+2]=p,h[I]=R,h[I+1]=(1-R)*(1-O),h[I+2]=(1-R)*O}let[g,A,m,v,E]=Array.from({length:5},()=>new Float32Array(l.count*3));for(let M=0;M<l.count;M++){let S=l.getX(M),x=l.getY(M),y=l.getZ(M),B=Math.exp(-(((Math.abs(y)-.024)/.014)**2+((x-1.608)/.015)**2))*d(.092,.123,S),b=d(1.545,1.582,x)*(1-d(1.62,1.659,x))*d(.015,.083,S),R=Math.exp(-(((x-1.636)/.013)**2+(y/.019)**2))*d(.116,.139,S);A[3*M+2]=.17*y*b,m[3*M]=.009*b*d(.104,.126,S),m[3*M+1]=-.009*b*(1-d(1.577,1.612,x)),v[3*M]=.008*R,v[3*M+2]=.17*y*R,E[3*M+1]=-.0037*b*(1-d(1.6,1.611,x))*d(.082,.12,S),g[3*M]=-.0018*B,g[3*M+1]=.0046*B,g[3*M+2]=.0032*Math.sign(y)*B}o.morphTargetsRelative=!0,o.morphAttributes.position=[g,A,m,v,E].map(M=>new tt(M,3)),o.setAttribute("skinIndex",new tt(c,4)),o.setAttribute("skinWeight",new tt(h,4));let _=new Vs(o,a);_.name="FaceScan",_.bind(s,r),i.add(_)}function Ey(i,e,t,n){let s=i.getObjectByProperty("isSkinnedMesh",!0);i.traverse(r=>{r.isMesh&&r.name!=="FaceScan"&&r.material.name!=="Pasek kasku"&&(r.userData.variant="classic")});for(let[r,o]of e)for(let[a,l]of[[i,"V27Body"],[t,"V27Shell"],[n,"V27Visor"]]){let c=o.getObjectByName(l);c.traverse(h=>{h.isSkinnedMesh&&h.bind(s.skeleton,s.bindMatrix),h.isMesh&&(h.userData.variant=r)}),a.add(c)}}async function Cy(i,e,t,n,s,r,o){let a=new lc,[l,c,h,u,f,p,d]=await Promise.all([a.parseAsync(i,""),e?a.parseAsync(e,""):null,t?a.parseAsync(t,""):null,n?a.parseAsync(n,""):null,s?a.parseAsync(s,""):null,r?a.parseAsync(r,""):null,o?a.parseAsync(o,""):null]),g=l.scene;function A(m,v){let E=g.getObjectByName(v);m.position.sub(E.position),E.add(m)}if(c){let m=c.scene.clone();m.scale.z=-1,A(m,"bootL"),A(c.scene,"bootR")}return u&&My(g,u.scene),f&&A(f.scene,"head"),h&&A(h.scene,"head"),(p||d)&&Ey(g,[["v27",p?.scene],["v28",d?.scene]].filter(([,m])=>m),f.scene,h.scene),tA(g)}function tA(i,e=!1,t=vy()){let n=new Map,s=new D,r=new D,o=new D,a=new D,l=new D,c=new Te,h=new Te,u=new Set,f=[],p=new Set(["classic"]),d={print:t,suit:new ge("#365b69"),legs:new ge("#1e2e39"),helmet:new ge("#dde8e0"),boots:new ge("#353e48"),gloves:new ge("#192333"),goggles:new ge(.49,.69,.93),bootTint:{value:0},traits:new ye,flex:new D,flow:new ye,dust:new ye,bib:new ye(1,0),team:{value:0}},g=i.getObjectByName("FaceScan"),A=i.getObjectByName("helmet")?.parent,m=i.getObjectByName("goggles")?.parent,v;function E(x){if(!A||!m||A===m)return;let y=x.visorLift||0,B=x.shellCarry||0;if(!y&&!B&&!_.moved)return;_.moved=!!(y||B);let b=n.get("head").object;if(A.position.copy(b.position).negate(),B){let[R,F]=x.joints.handL;s.fromArray(R).lerp(r.fromArray(F),.5),s.x-=.056,s.y-=.036,s.z+=.112,s.applyMatrix4(c.copy(b.matrix).invert()),s.add(b.position).sub(r.set(.031,1.688,0)),A.position.addScaledVector(s,Math.min(1,B*5))}m.position.copy(A.position),m.position.y+=.067*y,m.position.x-=.011*y,v&&(v.visible=B<.01)}let _={moved:e};i.traverse(x=>{if(x.isMesh&&(x.userData.variant&&(f.push(x),p.add(x.userData.variant),x.visible=x.userData.variant==="classic"),e&&(x.material=x.material.clone()),x.material.name==="Pasek kasku"&&(v=x),x.castShadow=!0,x.receiveShadow=!0,x.frustumCulled=!1,u.has(x.material)||(x.material.envMapIntensity=.62,Sy(x.material,d),u.add(x.material))),!x.isBone||!x.userData.restEnd)return;let y=new D().fromArray(x.userData.restEnd),B=jp(x.position,y,o,a,l,new Te).transpose();n.set(x.name,{object:x,basis:B,length:x.position.distanceTo(y)}),x.matrixAutoUpdate=!1});function M(x,y,B){return s.fromArray(y).sub(o.fromArray(x)).normalize(),r.fromArray(B).sub(o.fromArray(y)).normalize(),di((1-s.dot(r))*.85,0,1)}function S(x,y,B=null,b=null){let{origin:R,roll:F,angle:O,joints:I,yaw:V=0}=x,G=p.has(y?.model)?y.model:"classic";if(_.model!==G){for(let ie of f)ie.visible=ie.userData.variant===G;_.model=G}if(g){let ie=y?.faceId??0,we=g.morphTargetInfluences;we[0]=x.smile??0,we[1]=ie?(ie%4-1.5)*.64:0,we[2]=ie?(Math.floor(ie/4)-1.5)*.6:0,we[3]=ie?Math.sin(2.42*ie):0,we[4]=x.breath??0,d.traits.set(ie?ie*7%16/16:.13,y?.beard??(ie?[.03,.52,1,1.38][ie%4]:1))}i.position.fromArray(R),i.rotation.set(F,-V,O,"YZX");for(let[ie,we]of[["suit","#365b69"],["legs","#1e2e39"],["helmet","#dde8e0"],["boots","#353e48"],["goggles","#bad9f7"],["gloves","#192333"]]){let de=y?.[ie]??we;de!==_[ie]&&(ie==="goggles"&&de===we?d.goggles.setRGB(.49,.69,.93):d[ie].set(de),_[ie]=de)}d.bootTint.value=+(_.boots!=="#353e48"),d.team.value=y?.livery==="team27"?1:0,d.flow.set(x.fabricPhase??0,x.fabricLoad??0);let U=di(b?.snowfall??0,0,1),J=B?.landing==="Upadek"&&(B.state==="outrun"||B.state==="result")&&B.outStart!==void 0,k=J?Math.max(0,(B.tick??0)-B.outStart):0,Y=J?di(k/.45,0,1)*.85:0,Q=B&&!B.ceremony&&!B.outfitPreview?U*.22:0,q=B&&!B.ceremony?(b?.time==="night"?.58:b?.time==="dawn"||b?.time==="sunset"?.38:.2)+U*.38:0;d.dust.set(Math.max(Y,Q),di(q,0,.85)),d.bib.set(y?.bibNumber??(d.team.value||G!=="classic"?27:1),y?.yellowBib?1:0);let[oe,W]=I.thighL,[ne,le]=I.thighR,[,Se]=I.torso;d.flex.set(M(oe,W,I.shinL[1]),M(ne,le,I.shinR[1]),.5*(M(W,oe,Se)+M(le,ne,Se)));for(let[ie,{object:we,basis:de,length:be}]of n){let[Je,Qe]=I[ie];s.fromArray(Je),r.fromArray(Qe);let Ve=di(s.distanceTo(r)/be,.52,1.65),kt=ie==="head"?x.headTurn:ie==="torso"?x.torsoTurn:0;jp(s,r,o,a,l,c,kt).multiply(h.makeScale(1,Ve,1)).multiply(de).setPosition(s),we.matrix.copy(c),we.matrixWorldNeedsUpdate=!0}E(x)}return{model:i,bindings:n,update:S,print:t,copy:()=>tA(ac(i),!0,t)}}var nA=new Ws(1600,40,22);function $p(i=!1){let e=new mt({side:mn,depthWrite:!1,fog:!1,uniforms:{panorama:{value:null},skyBlend:{value:0},skyHeading:{value:0},sun:{value:new D},horizon:{value:new D},zenith:{value:new D},low:{value:new D},cloud:{value:new D},glare:{value:new D},cover:{value:0},night:{value:0},disc:{value:0},stadium:{value:i?1:0}},vertexShader:`
      varying vec3 ray;
      void main() { ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`
      varying vec3 ray;
      uniform vec3 sun,horizon,zenith,low,cloud,glare;
      uniform float cover,night,disc,stadium,skyBlend,skyHeading;
      uniform sampler2D panorama;
      float hash(vec2 p) { vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      float noise(vec2 p) {
        vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
      }
      float lunarSurface(vec2 uv) {
        float z=sqrt(max(0.,1.-dot(uv,uv)));
        float maria=smoothstep(.35,.68,noise(uv*3.1+4.)+.24*noise(uv*8.));
        vec2 cell=fract(uv*5.)-.5;
        float radius=.09+.22*hash(floor(uv*5.));
        float r=length(cell);
        float crater=smoothstep(radius-.085,radius,r)-smoothstep(radius,radius+.065,r);
        return (.56+.44*z)*(1.06-.60*maria+.27*crater+.13*noise(uv*17.));
      }
      void main() {
        vec3 d=normalize(ray);
        float mid=pow(max(d.y,0.0),.52);
        vec3 sky=mix(horizon,zenith,min(1.0,mid*1.24));
        sky=mix(sky,low,smoothstep(0.0,.57,-d.y));
        vec2 p=d.xz/max(.11,d.y+.27)*3.2;
        float coverNoise=noise(p)*.52+noise(p*2.08)*.25+noise(p*4.29)*.14+noise(p*8.52)*.06+noise(p*15.7)*.03;
        float coverage=smoothstep(.52-cover*.24,.77-cover*.15,coverNoise)*smoothstep(.005,.24,d.y);
        float cloudEdge=coverage*(1.0-smoothstep(.66,.92,coverNoise));
        float cloudThick=smoothstep(.62,.90,coverNoise)*coverage;
        vec3 muted=mix(vec3(.56,.66,.76),vec3(.036,.056,.088),night);
        vec3 horizonBand=vec3(.92,.96,1.0)*mix(.14,.28,max(0.,1.-sun.y))*(1.-night);
        sky+=horizonBand*exp(-max(d.y,0.)*12.)*(1.-cover*.55);
        sky=mix(sky,muted,cover*cover*.62);
        vec3 cloudBase=mix(cloud,muted,cover*.42);
        cloudBase=mix(cloudBase,cloudBase*mix(vec3(.68,.75,.86),vec3(.5,.58,.72),night),cloudThick*.58);
        float sunForward=pow(max(dot(d,sun),0.0),5.0);
        vec3 rimGlow=mix(vec3(1.0,.94,.82),vec3(.52,.66,.92),night)*(cloudEdge*(.18+.82*sunForward));
        sky=mix(sky,cloudBase+rimGlow*(1.-night*.65)*(1.-cover*.45),coverage*.94);
        float longitude=atan(d.z,d.x)*.15915494+skyHeading;
        float latitude=asin(clamp(d.y,0.0,1.0))*.63661977;
        vec3 hdr=(exp2(texture2D(panorama,vec2(longitude,latitude)).rgb*10.0)-1.0)/16.0;
        sky=mix(sky,min(hdr,vec3(3.0)),skyBlend*smoothstep(-.04,.17,d.y));
        float light=max(dot(d,sun),0.0);
        float separation=length(d-sun);
        float visibility=(1.-coverage*.88)*(1.-smoothstep(.26,1.,cover));
        float lowSun=(1.-night)*(1.-smoothstep(.17,.55,sun.y));
        float radius=mix(.013+.004*lowSun,.021,night);
        float edge=max(.0006,fwidth(separation)*.64);
        float disk=1.-smoothstep(radius-edge,radius+edge,separation);
        vec3 tint=mix(vec3(1.,.88,.65),vec3(.78,.88,1.),night);
        float halo=exp(-separation*18.)+.31*exp(-separation*6.);
        sky+=glare*halo*visibility*(.68+lowSun*.58+night*1.35);
        if(night>.5&&disk>0.) {
          vec3 east=normalize(cross(sun,vec3(0.,1.,0.)));
          vec2 uv=vec2(dot(d,east),dot(d,cross(east,sun)))/radius;
          tint*=lunarSurface(uv)*1.10;
        }
        sky+=tint*disc*disk*visibility;
        // Cloud gaps spread the low sun into fans, anchored in world space.
        if(lowSun>0.&&separation<.65&&d.y<sun.y&&stadium<.5) {
          float across=dot(d,normalize(cross(sun,vec3(0.,1.,0.))));
          float angle=atan(across,max(.001,sun.y-d.y));
          float rays=smoothstep(.28,.8,noise(vec2(angle*8.,4.7)));
          float fade=smoothstep(.012,.065,separation)*(1.-smoothstep(.1,.62,separation));
          sky+=glare*.32*rays*visibility*fade*smoothstep(0.,.04,sun.y-d.y);
        }
        // Two-layer starry night sky with subtle Milky Way dust band.
        float clearNight=night*smoothstep(.08,.48,d.y)*(1.0-cover)*(1.0-coverage*.92);
        vec2 stars1=vec2(atan(d.z,d.x)*95.0,d.y*181.0);
        float q1=hash(floor(stars1));
        vec2 d1=fract(stars1)-vec2(.24+q1*.45,.39+q1*.28);
        float spark1=(1.0-smoothstep(.048,.145,length(d1)))*smoothstep(.970,.997,q1);
        vec3 starHue=mix(vec3(.68,.80,1.0),vec3(1.0,.90,.74),hash(floor(stars1)+17.3));
        vec2 stars2=vec2(atan(d.z,d.x)*210.0+13.7,d.y*340.0+7.1);
        float q2=hash(floor(stars2));
        vec2 d2=fract(stars2)-vec2(.3+.4*q2,.3+.4*hash(floor(stars2)+5.9));
        float spark2=(1.0-smoothstep(.06,.18,length(d2)))*smoothstep(.978,.998,q2);
        float mwAxis=exp(-pow((d.y-.52+d.x*.32)*3.8,2.0));
        float mwDust=noise(vec2(atan(d.z,d.x)*4.5,d.y*7.0))*noise(vec2(atan(d.z,d.x)*11.0+3.1,d.y*14.0));
        sky+=(starHue*spark1*1.15+vec3(.64,.76,.98)*spark2*.52+vec3(.10,.14,.24)*mwAxis*mwDust*.42)*clearNight;
        // Subtle procedural aurora curtain across clear northern night skies (zero extra draw calls).
        if(clearNight>.01&&stadium<.5) {
          float az=atan(d.z,d.x);
          float band=exp(-pow((d.y-.33-.085*sin(az*2.1+.6)-.038*sin(az*5.0-1.1))*7.2,2.0));
          float curtain=noise(vec2(az*4.6+.5,d.y*3.2))*noise(vec2(az*11.5-1.3,d.y*2.0));
          float ray=smoothstep(.22,.82,curtain)*(.55+.45*sin(az*14.0+sin(az*3.0)*2.5));
          vec3 auroraCol=mix(vec3(.08,.78,.56),vec3(.34,.22,.78),smoothstep(.28,.56,d.y));
          sky+=auroraCol*band*ray*clearNight*.28;
        }
        // Snow below the skyline and the dark tree line are visible in glossy equipment.
        if(stadium>.5) {
          float ridge=.025+.046*noise(d.xz*15.0)+.025*noise(d.xz*48.0);
          vec3 snow=mix(vec3(.75,.85,.96),vec3(.12,.17,.27),night);
          vec3 forest=mix(vec3(.053,.10,.13),vec3(.009,.015,.032),night);
          vec3 terrain=mix(forest,snow,smoothstep(.02,.13,-d.y));
          sky=mix(sky,terrain,1.0-smoothstep(ridge-.012,ridge+.012,d.y));
        }
        if(stadium*night>.5) {
          float bearing=atan(d.z,d.x);
          float mainRow=exp(-pow((d.y-.28)*18.0,2.0));
          float upperRow=.65*exp(-pow((d.y-.47)*23.0,2.0));
          float cool=pow(.5+.5*cos(bearing*4.0+.8),21.0);
          float warm=pow(.5+.5*cos(bearing*4.0-1.42),24.0);
          float lenses=.46+.54*pow(.5+.5*cos(bearing*47.0),2.0);
          sky+=(vec3(.46,.70,1.0)*cool+vec3(1.0,.62,.35)*warm)*(mainRow+upperRow)*lenses*5.1;
        }
        gl_FragColor=vec4(sky,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new At(nA,e);return t.renderOrder=-10,t.frustumCulled=!1,t}function wy(i,e,t){let n=s=>qp(s,i,e);return[Pu(i),n("powder"),n("groomed"),Zp(i,t,e),new bt({vertexColors:!0,side:wt,emissive:16757602,emissiveIntensity:.04,roughness:.54}),n("packed"),n("ice")]}var Nu=new Map;function iA(i){return Nu.has(i)||Nu.set(i,new ge(i)),Nu.get(i)}function by(i,e,t,n){let s=e[0]-i[0],r=e[1]-i[1],o=e[2]-i[2],a=t[0]-i[0],l=t[1]-i[1],c=t[2]-i[2],h=r*c-o*l,u=o*a-s*c,f=s*l-r*a,p=Math.hypot(h,u,f)||1;return n[0]=h/p,n[1]=u/p,n[2]=f/p,n}function Iy(i){if(i.list.length!==4||i.normals||i.detail)return null;let[e,t,n,s]=i.list,r=new D(...e),o=new D(...t).sub(r),a=new D(...s).sub(r),l=new D().crossVectors(o,a);return l.lengthSq()<1e-14||Math.abs(o.dot(a))>1e-8||new D(...n).sub(r).sub(o).sub(a).lengthSq()>1e-16?null:new Te().makeBasis(o,a,l.normalize()).setPosition(r)}function Ty(i,e){let t=cr(6);t.write([{list:[[0,0,0],[1,0,0],[1,1,0],[0,1,0]],color:16777215}]);let n=new hn(t.geometry,e,i.length);return i.forEach(({matrix:s,color:r},o)=>{n.setMatrixAt(o,s),n.setColorAt(o,iA(r))}),n.computeBoundingSphere(),n}function eA(i,e,t){let n=new _n,s=new Te,r=[];for(let u of e)u.boundingSphere||u.computeBoundingSphere(),n.union(u.boundingSphere);n.radius+=t;let o=i.instanceMatrix,a=i.instanceColor,l=o.array.slice(),c=a?.array.slice(),h=new Int32Array(i.count);for(let u=0;u<i.count;u++)h[u]=u,i.getMatrixAt(u,s),r.push(n.clone().applyMatrix4(s));return u=>{let f=i.boundingSphere;if(!u.intersectsSphere(f))return;let p=u.planes.every(A=>A.distanceToPoint(f.center)>=f.radius),d=0,g=1/0;for(let A=0;A<r.length;A++)if(!(!p&&!u.intersectsSphere(r[A]))){if(h[d]!==A){g=Math.min(g,d),h[d]=A;for(let m=0;m<16;m++)o.array[d*16+m]=l[A*16+m];if(a)for(let m=0;m<3;m++)a.array[d*3+m]=c[A*3+m]}d++}i.count=d,g<d&&(o.addUpdateRange(g*16,(d-g)*16),o.needsUpdate=!0,a&&(a.addUpdateRange(g*3,(d-g)*3),a.needsUpdate=!0))}}var sA=7;function By(i,e){let t=[];for(let n of i.values()){let a=function(h){let u=Math.fround(h[0]),f=Math.fround(h[1]),p=Math.fround(h[2]),d=u+":"+f+":"+p,g=o.get(d);return g===void 0&&(g=s.length/3,o.set(d,g),s.push(u,f,p)),g},s=[],r=[],o=new Map;for(let{list:h}of n){if(h.length<3)continue;let u=a(h[0]),f=a(h[1]);for(let p=2;p<h.length;p++){let d=a(h[p]);r.push(u,f,d),f=d}}if(!r.length)continue;let l=new st;l.setAttribute("position",new tt(new Float32Array(s),3)),l.setIndex(r),l.computeBoundingBox(),l.boundingBox.expandByScalar(.03);let c=new At(l,e);c.castShadow=!0,c.layers.set(sA),c.matrixAutoUpdate=!1,c.intersectsFrustum=h=>h.intersectsBox(l.boundingBox),t.push(c)}return t}function Ry(i){let e=new Zn,t=new Te,n=[],s=[],r=[];function o(){for(let a of n)a.visible=!0;n.length=0}return i.onBeforeRender=(a,l,c)=>{n.length&&o(),t.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),e.setFromProjectionMatrix(t,c.coordinateSystem,c.reversedDepth);for(let h of r)h(e);for(let{chunk:h,bounds:u}of s)!h.visible||e.intersectsBox(u)||(h.visible=!1,n.push(h))},i.onAfterRender=o,(a,l,c)=>{o(),s=a,r=l.groups.map(h=>eA(h,l.shapes,.02));for(let h of c.stands)r.push(eA(h,c.shapes,.95))}}function Dy(i){let e=new Map;for(let t of i){if(t.motion||t.fallbackFan||t.legacyTree)continue;let n=t.material===8?8:t.finish>=10?7:di(t.material,0,6),s=t.list[0][0],r=t.list[0][2],o=s>-265&&s<566&&Math.abs(r)<200&&n!==3;if(n===4){let u=Iy(t);if(u){let f="lamps:"+o;e.has(f)||e.set(f,{type:n,nearby:o,detail:0,panels:[]}),e.get(f).panels.push({matrix:u,color:t.color});continue}}let a=t.detail||0,l=Math.floor(s/52)+":"+Math.floor(r/62),c=o||a?`${n}:${l}:${a}`:`${n}:distance:${Math.floor(s/230)}:${Math.floor(r/230)}`;e.has(c)||e.set(c,{type:n,nearby:o,detail:a,sector:l,list:[],count:0});let h=e.get(c);h.list.push(t),h.count+=3*(t.list.length-2)}return e.values()}function cr(i,e=!1,t=!1,n=!1){let s=new st,r=new Float32Array(i*3),o=new Float32Array(i*3),a=new Float32Array(i*3),l=e||n?new Float32Array(i*2):null,c=e||t?new Uint8Array(i):null,h=[["position",r,3],["normal",o,3],["color",a,3]];l&&h.push(["uv",l,2]),c&&h.push(["surfaceKind",c,1]);let u=h.map(([d,g,A])=>{let m=new tt(g,A);return e&&m.setUsage(ss),s.setAttribute(d,m),m}),f=[0,0,0];function p(d){let g=0;for(let A of d){let{list:m,normals:v,texcoords:E}=A,_=iA(A.color);for(let M=1;M<m.length-1;M++){let S=v?.[0]&&v[M]&&v[M+1]?null:by(m[0],m[M],m[M+1],f);for(let x=0;x<3;x++){let y=x===0?0:M+x-1;if(g>=i)throw new Error("Przekroczono bufor geometrii sprzętu.");let B=m[y],b=v?.[y]||S,R=g*3;r[R]=B[0],r[R+1]=B[1],r[R+2]=B[2],o[R]=b[0],o[R+1]=b[1],o[R+2]=b[2],a[g*3]=_.r,a[g*3+1]=_.g,a[g*3+2]=_.b,l&&(l[g*2]=E?.[y][0]??0,l[g*2+1]=E?.[y][1]??0),c&&(c[g]=e&&!t?Math.max(0,A.material-5):A.finish??0),g++}}}if(s.setDrawRange(0,g),e&&g>0)for(let A of u)A.clearUpdateRanges(),A.addUpdateRange(0,g*A.itemSize),A.needsUpdate=!0}return{geometry:s,write:p}}function Ly(i,e){let t=new An({vertexColors:!0,side:wt,roughness:.54,metalness:.1,envMapIntensity:1.05,clearcoat:.92,clearcoatRoughness:.11});return t.onBeforeCompile=n=>{n.uniforms.traceSnow=e,i&&(n.uniforms.skiPrint={value:i}),n.vertexShader=`attribute float surfaceKind;
varying float kitKind;
varying vec2 skiUV;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
kitKind=surfaceKind;skiUV=surfaceKind>4.5?position.xz*vec2(.65,1.3):uv;`),n.fragmentShader=`uniform highp sampler2DArray traceSnow;
`+(i?`uniform sampler2D skiPrint;
`:"")+`varying float kitKind;
varying vec2 skiUV;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        bool trace=kitKind>4.5;
        bool careerPaint=kitKind>3.5&&!trace;
        vec2 skiDx=dFdx(skiUV),skiDy=dFdy(skiUV);
        if(trace) {
          vec4 grain=textureGrad(traceSnow,vec3(skiUV,${Un.wornSnow}.0),skiDx,skiDy);
          float lines=sin(skiUV.y*68.0+grain.a*2.0);
          float fade=1.0-smoothstep(.01,.05,abs(skiDx.y)+abs(skiDy.y));
          diffuseColor.rgb*=1.0+.54*(grain.a-.5)+.055*lines*fade;
        }
        float lacquer=careerPaint?1.0:1.0-smoothstep(.2,.6,abs(kitKind-2.0));
        float metalEdge=1.0-smoothstep(.2,.6,abs(kitKind-3.0));
        float bindingMask=1.0-smoothstep(.2,.6,abs(kitKind-1.0));
        ${i?`
          if(lacquer>.5) {
            vec3 ink=textureGrad(skiPrint,skiUV,skiDx,skiDy).rgb;
            float pigment=smoothstep(.12,.32,ink.g-ink.b);
            if(careerPaint) {
              float shade=max(ink.r,max(ink.g,ink.b));
              diffuseColor.rgb*=mix(.45,1.04,smoothstep(.04,.65,shade));
            } else diffuseColor.rgb=mix(ink,diffuseColor.rgb*(ink.g/.745),pigment);
          }
        `:""}
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.34,lacquer);
        roughnessFactor=mix(roughnessFactor,.38,bindingMask);
        roughnessFactor=mix(roughnessFactor,.205,metalEdge);
      `).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor=mix(metalnessFactor,.16,lacquer);
        metalnessFactor=mix(metalnessFactor,.36,bindingMask);
        metalnessFactor=mix(metalnessFactor,.83,metalEdge);
      `).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        material.clearcoat*=lacquer;
        material.clearcoatRoughness=clamp(.15+.19*fwidth(skiUV.x),.15,.42);
      `)},t}function os(i){if(i instanceof ArrayBuffer)return i;let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return kp(t).buffer}function Py(i,e,t){let n=new Map;for(let c of i){if(!c.motion)continue;let[h,,u]=c.list[0],f=Math.floor(h/36)*2+ +(u>0);n.has(f)||n.set(f,[]),n.get(f).push(c)}let s=new at,r=Cp(i,e,s),o=Pu(t);o.roughness=.83,o.envMapIntensity=.34;let a=o.onBeforeCompile;o.customProgramCacheKey=()=>"podmuch-flag-and-fans",o.onBeforeCompile=c=>{a(c),c.uniforms.crowdClock={value:s},c.vertexShader=`
      attribute vec4 motionData;
      attribute vec2 motionDirection;
      uniform vec4 crowdClock;
    `+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float motionDetail=1.0-smoothstep(42.0,126.0,distance(cameraPosition,position));
      float period=crowdClock.x;
      float cheer=crowdClock.y;
      float phase=motionData.x;
      float sway=sin(period*3.7+phase)*(.039+cheer*.11);
      float bounce=(.5+.5*sin(period*5.4+phase*.53))*(.033+cheer*.17);
      vec2 side=vec2(motionDirection.y,-motionDirection.x);
      // Negative weights mark the flag marshal's arm. Anchor the motion at the shoulder.
      float marshal=max(-motionData.y,0.);
      float fans=max(motionData.y,0.);
      float sector=sin(phase*.37+position.x*.032+period*2.15);
      transformed.y+=(fans*bounce*(1.+.29*cheer*sector)-marshal*(.18-.13*crowdClock.w))*motionDetail;
      transformed.xz+=side*(sway*fans+marshal*crowdClock.w*.52)*motionDetail;
      float u=motionData.z;
      float gust=abs(crowdClock.z);
      float flag=pow(u,1.28)*motionData.w;
      float wave=sin(u*7.7-period*(4.6+gust*.88)+phase)+.34*sin(u*13.0-period*7.3+phase*.9);
      transformed.xz+=motionDirection*wave*flag*(.095+gust*.028);
      transformed.y+=cos(u*5.4-period*5.1+phase)*flag*.042;
    `)};let l=[];for(let c of n.values()){let h=c.reduce((A,m)=>A+3*(m.list.length-2),0),u=cr(h,!1,!0);u.write(c);let f=new Float32Array(h*4),p=new Float32Array(h*2),d=0;for(let{list:A,motion:m}of c){let{phase:v,direction:E,fan:_,flag:M}=m;for(let S=1;S<A.length-1;S++)for(let x of[0,S,S+1]){let[y,B,b]=A[x],R=M?di(((y-M.pole[0])*M.span[0]+(b-M.pole[2])*M.span[1])/M.width,0,1):0,F=_?di((B-_.y)*1.61,0,1)*_.strength*(_.signal?-1:1):0;f.set([v,F,R,M?1:0],d*4),p.set(E,d*2),d++}}u.geometry.setAttribute("motionData",new tt(f,4)),u.geometry.setAttribute("motionDirection",new tt(p,2)),u.geometry.computeBoundingSphere(),u.geometry.boundingSphere.radius+=2;let g=new At(u.geometry,o);g.matrixAutoUpdate=!1,g.receiveShadow=!0,e.add(g),l.push(g)}return{supporters:r,update(c,h,u,f,p,d){r.update(f,p,d);let g=c.tick-c.outStart,A=c.state==="inrun"?Math.sin(c.tick*5.2)*Math.min(1,c.tick*4)*di((1.65-c.tick)*3,0,1):c.state==="outrun"&&g>0?Math.sin(g*7.1)*u:0;s.set(h,u,c.wind,A)},dispose(){r.dispose();for(let c of l)e.remove(c),c.geometry.dispose();o.dispose()}}}async function rA({faces:i,asset:e,v27Asset:t,v28Asset:n,bootAsset:s,gogglesAsset:r,faceAsset:o,helmetAsset:a,surfaceAsset:l,skyMaps:c,venueAsset:h,insertArt:u,sponsorArt:f,skiMap:p,mountainDiffuse:d,reference:g,lamps:A,terrain:m,quality:v,refresh:E}){let _=new ic({alpha:!1,antialias:!0,powerPreference:"high-performance"}),M=_.domElement,S=up(_.getContext()),x=fp(M,E);M.setAttribute("aria-hidden","true"),_.outputColorSpace=vt,_.toneMapping=Zs,_.toneMappingExposure=1.02,_.shadowMap.type=Ys;let y=new Hr,B=$p();y.add(B);let b=new Zt(55,1,.22,2300),R,F=typeof Image<"u"&&_.extensions.has("EXT_color_buffer_float"),O=new ea(13099519,8097700,1.54);y.add(O);let I=new Ss(16773081,2.96);I.position.copy(gy).multiplyScalar(124),I.castShadow=!0,I.shadow.camera.layers.enable(sA),I.shadow.normalBias=.048,I.shadow.bias=-14e-5,I.shadow.radius=2,I.shadow.intensity=.72,y.add(I,I.target);let V=new Ss(10403301,.35);V.position.set(3,3,5),y.add(V);let G=new qs(16773863,9,4.8),U=Math.max(1,_.capabilities.getMaxAnisotropy()),J=window.SkokiBoot?Fu("surface",l,_,U,E):Hp(new Uint8Array(os(l)),U,v),k=window.SkokiBoot?Fu("venue",h,_,U,E):Wp(new Uint8Array(os(h)),U,v),Y=Yp(u,f,U),[Q,q,oe,...W]=await Promise.all([Cy(os(e),os(s),os(r),os(o),os(a),t&&os(t),n&&os(n)),p?new ci().loadAsync(p).catch(()=>null):null,d?new ci().loadAsync(d).catch(()=>null):null,...c.map(Ne=>new ci().loadAsync(Ne).catch(()=>null))]);for(let Ne of W)Ne&&(Ne.wrapS=zn);q&&(q.colorSpace=vt,q.anisotropy=Math.min(8,_.capabilities.getMaxAnisotropy())),oe&&(oe.colorSpace=vt,oe.anisotropy=Math.min(4,_.capabilities.getMaxAnisotropy())),y.add(Q.model);let ne=[],le=new Hr,Se=$p(!0);le.add(Se);let ie=new go(_),we,de=zp(y,A,_,B,Se,(Ne,_t)=>{let Pe=Ne==="sunset"||Ne==="dawn";for(let xt of[B,Se]){let Tt=xt.material.uniforms;Tt.panorama.value=W[Number(Pe)],Tt.skyBlend.value=!Tt.panorama.value||Ne==="night"?0:(1-_t*.91)*(Ne==="dawn"?.59:.88);let fn=Tt.sun.value;Tt.skyHeading.value=(Pe?.6:.62)-Math.atan2(fn.z,fn.x)/(Math.PI*2)}let Kt=ie.fromScene(le,.016,.1,1900,{size:256});y.environment=Kt.texture,we?.dispose(),we=Kt}),be=Vp(y,m,A),Je,Qe=[],Ve=[],kt=[],Qt=new bt({side:wt}),Be=Ry(y),qe=yp(y),gt=gp(y),rt=hp(y),Yt=rp(y),zt=await Mp(y,window.PodmuchFlags);window.SkokiBoot?.progress("Przygotowanie stadionu",89);let jt=vp(y),N=_p(y,_),on=new D,He=new D,ze=new D(0,1,0),xe=Sp(),lt={trackSnow:{value:0},tracks:{value:xe.texture},surface:{value:new ye},sun:{value:new D(0,1,0)},cloud:{value:new ye},scene:{value:new ye(1,0)},contact:new at,skis:[new at,new at],landing:new at},Ie=wy(J.sample,lt,oe),Oe={value:new ye};Ie.push(Jp(k.sample,Y,Oe)),Ie.push(new bt({color:11984879,metalness:.24,roughness:.13,side:wt,transparent:!0,opacity:.32,depthWrite:!1,envMapIntensity:1.55}));let T=dp(Ie,lt.scene),w=new D,H=new D(.128,-.007,0);function*ae(Ne,_t){T.setWorld(Ne,_t),S.reset(),_.shadowMap.needsUpdate=!0;for(let{chunk:re}of Qe)y.remove(re),re.isInstancedMesh&&re.dispose(),re.geometry.dispose();Qe=[],Ve=[];for(let re of kt)re.removeFromParent(),re.geometry.dispose();let Pe=new Map;Je?.dispose(),yield;for(let{type:re,nearby:Me,detail:he,sector:_e,list:Le,count:We,panels:$e}of Dy(Ne)){yield;let Ee;if($e)Ee=Ty($e,Ie[re]);else{let Bt=cr(We,!1,re===0||re===7,re===1||re===3||re===7);Bt.write(Le),Ee=new At(Bt.geometry,Ie[re])}if(Ee.matrixAutoUpdate=!1,Me&&(re===0||re===7)&&!he){Pe.has(_e)||Pe.set(_e,[]);let Bt=Pe.get(_e);for(let Rt of Le)Bt.push(Rt)}Ee.receiveShadow=Me,Ee.geometry.computeBoundingSphere(),y.add(Ee);let et=Ee.isInstancedMesh?Ee:Ee.geometry;et.computeBoundingBox(),Qe.push({chunk:Ee,detail:he,bounds:et.boundingBox.clone().expandByScalar(.03)})}yield,kt=By(Pe,Qt),y.add(...kt),yield,qe.plant(Ne),yield,gt.place(Ne),yield,Je=Py(Ne,y,J.sample),Be(Qe,qe,Je.supporters),de.setLamps(_t),Ve=Qe.filter(re=>re.detail),be.setLamps(_t);let Kt=[],xt=new Te,Tt=new D,fn=Je?.supporters?.stands??[],C=[],P=[];for(let re of fn){let Me=re.count??0,he=Math.max(1,Math.floor(Me/60));for(let _e=0;_e<Me;_e+=he)re.getMatrixAt(_e,xt),Tt.setFromMatrixPosition(xt),!(Tt.x<38)&&(Tt.z<0?C:P).push([Tt.x,Tt.y,Tt.z])}for(let re of[C,P])if(re.sort((Me,he)=>Me[0]-he[0]),!!re.length)for(let Me of[.18,.52,.82]){let he=re[Math.min(re.length-1,Math.floor(re.length*Me))];he&&Kt.push(he)}be.setFlares?.(Kt);let X=[...C,...P],z=[],K=Math.max(1,Math.floor(X.length/48));for(let re=0;re<X.length&&z.length<48;re+=K)z.push(X[re]);be.setFlashes?.(z)}function Z(Ne,_t){for(let Pe of ae(Ne,_t));}function fe(Ne,_t,Pe=()=>!0,Kt=7){return new Promise((xt,Tt)=>{let fn=ae(Ne,_t),C=()=>{if(!Pe()){xt(!1);return}let P=performance.now()+Kt;try{for(;;){if(fn.next().done){xt(!0);return}if(performance.now()>=P)break}}catch(X){Tt(X);return}setTimeout(C,0)};C()})}Z(i,A);let ve=cr(24576,!0),ee=cr(8192,!0),j=new At(ve.geometry,Ly(q,J.sample));j.castShadow=!0,j.receiveShadow=!0,j.frustumCulled=!1,y.add(j);let Ae=cr(16384,!0),L=new At(Ae.geometry,j.material);L.castShadow=!0,L.receiveShadow=!0,L.frustumCulled=!1,y.add(L);let te=[0,7].map(Ne=>{let _t=cr(8192,!0,!0,!0),Pe=new At(_t.geometry,Ie[Ne]);return Pe.castShadow=!0,Pe.receiveShadow=!0,Pe.frustumCulled=!1,Pe.visible=!1,y.add(Pe),{type:Ne,buffer:_t,object:Pe}}),$=[],ce=new URLSearchParams(window.location.search).get("perf")==="1",ue=Promise.resolve(),pe=[],Fe=-1/0,Ze,se,De,ke=0,me=0,ft=1,ot=-1,Rn=!1;function ba(Ne,_t,Pe){Ne===ke&&_t===me&&Pe===ft||(ke=Ne,me=_t,ft=Pe,_.setDrawingBufferSize(Ne,_t,Pe))}let ht=_.getContext(),fr=new Uint8Array(4),dr=new Uint8Array(8),pi=null,Mn=null,pr=!1;function Eo(){Mn&&ht.deleteSync(Mn),Mn=null}function Ia(){if(Mn)return;let Ne=ht.drawingBufferWidth,_t=ht.drawingBufferHeight;if(!(!Ne||!_t)&&(pi??(pi=ht.createBuffer()),!!pi)){ht.bindBuffer(ht.PIXEL_PACK_BUFFER,pi);try{ht.bufferData(ht.PIXEL_PACK_BUFFER,dr.byteLength,ht.STREAM_READ),ht.readPixels(Math.floor(Ne*.5),Math.floor(_t*.27),1,1,ht.RGBA,ht.UNSIGNED_BYTE,0),ht.readPixels(Math.floor(Ne*.5),Math.floor(_t*.72),1,1,ht.RGBA,ht.UNSIGNED_BYTE,4),Mn=ht.fenceSync(ht.SYNC_GPU_COMMANDS_COMPLETE,0)}finally{ht.bindBuffer(ht.PIXEL_PACK_BUFFER,null)}}}function Ar(){if(!Mn)return!1;let Ne=ht.clientWaitSync(Mn,0,0);if(Ne===ht.TIMEOUT_EXPIRED||(Eo(),Ne===ht.WAIT_FAILED))return!1;ht.bindBuffer(ht.PIXEL_PACK_BUFFER,pi);try{ht.getBufferSubData(ht.PIXEL_PACK_BUFFER,0,dr)}finally{ht.bindBuffer(ht.PIXEL_PACK_BUFFER,null)}return!dr.some((_t,Pe)=>Pe%4!==3&&_t!==0)}function Co(){let Ne=ht.drawingBufferWidth,_t=ht.drawingBufferHeight;if(!Ne||!_t||ht.isContextLost())return!1;for(let Pe of[.27,.72])if(ht.readPixels(Math.floor(Ne*.5),Math.floor(_t*Pe),1,1,ht.RGBA,ht.UNSIGNED_BYTE,fr),fr[0]||fr[1]||fr[2])return!0;return!1}function Ta(Ne,_t,Pe,Kt,xt,Tt,fn,C){if(!ke||!me)return;let P=xt.adaptive||ce;(ot!==xt.quality||P!==Rn)&&S.reset(),Rn=P,x.setEnabled(!!xt.webgpu);let X=Ar();S.begin(P);try{Ds(Ne,_t,Pe,Kt,xt,Tt,fn,C)}finally{S.end()}let z=C.checkScene&&!pr;if(z&&(pr=!0),(z||X)&&!Co()){if(_.setRenderTarget(null),_.autoClear=!0,_.render(y,b),!Co())throw Error("Pusta klatka WebGL");F=!1,R?.dispose(),R=null}C.checkScene&&!z&&Ia(),x.draw(ke,me)}function Ds(Ne,_t,Pe,Kt,xt,Tt,fn,C){let P=xt.adaptive?S.level:0;P&&(xt={...xt,renderScale:Math.min(xt.renderScale,P===1?.83:.69)}),de.apply(Tt,I,O,V,fn,xt,Ne,Pe,C.hillId,C.view===2),Pe.outfitPreview?(G.position.set(Pe.x+1.48,Pe.y+2.18,Pe.z-.73),G.parent||y.add(G)):G.parent&&y.remove(G);let X=Xp(Tt),z=Tt.weather==="fog"?.8:X.fresh*.62;Oe.value.set(z,X.fresh),xe.update(C,X.fresh),lt.surface.value.set(X.soft,X.fresh),lt.sun.value.copy(de.sun),lt.cloud.value.set(xt.still?0:fn,B.material.uniforms.cover.value),lt.scene.value.set(C.scale,de.darkness),Ie[4].emissiveIntensity=de.darkness?.78:.025;let{eye:K,aim:re,up:Me,focal:he,centerX:_e,centerY:Le}=Ne;b.position.fromArray(K),b.up.fromArray(Me);let We=Math.min(1,ft,xt.renderScale??1)*(xt.quality===2?1:xt.quality===1?.74:.46);for(let{chunk:Ge,detail:dt}of Ve){let Xt=Ge.geometry.boundingSphere,je=dt*We+Xt.radius,Gt=Ge.visible?je+6:je;Ge.visible=b.position.distanceToSquared(Xt.center)<Gt*Gt}if(b.lookAt(re[0],re[1],re[2]),b.fov=2*Math.atan(me/(2*he))*180/Math.PI,b.aspect=ke/me,b.updateProjectionMatrix(),b.projectionMatrix.elements[8]=1-2*_e/ke,b.projectionMatrix.elements[9]=2*Le/me-1,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),b.updateMatrixWorld(),B.position.copy(b.position),xt.quality!==ot){ot=xt.quality,_.shadowMap.enabled=ot>0,_.shadowMap.autoUpdate=!1,_.shadowMap.needsUpdate=!0;let Ge=ot===2?2048:1024;I.shadow.map?.dispose(),I.shadow.map=null,I.shadow.mapSize.set(Ge,Ge),J.setProfile(ot),k.setProfile(ot);for(let dt of Ie)dt.needsUpdate=!0}let $e=C.view===2,Ee=C.view===0||C.view===3||C.view===4,et=$e?164*C.scale:Ee?ot===2?44:54:70;if(C.view===6?I.target.position.fromArray(re):I.target.position.set($e?36*C.scale:Pe.x+10,$e?-29*C.height:Pe.y-5,$e?0:Pe.z),_.shadowMap.enabled){let Ge=performance.now(),dt=Pe.state==="flight"||Pe.state==="inrun"||Pe.state==="outrun"||Pe.ceremony,Xt=xt.adaptive&&xt.renderScale<.91,je=dt?ot===2?15:Xt||$e?48:32:Pe.outfitPreview?66:140;(Ge-Fe>=je||Ze!==Tt.day||se!==C.view)&&(_.shadowMap.needsUpdate=!0),_.shadowMap.needsUpdate&&(Fe=Ge,Ze=Tt.day,se=C.view),on.crossVectors(ze,de.sun).normalize(),He.crossVectors(de.sun,on);let Gt=2*et/I.shadow.mapSize.x;for(let Dn of[on,He]){let Ot=I.target.position.dot(Dn);I.target.position.addScaledVector(Dn,Math.round(Ot/Gt)*Gt-Ot)}Object.assign(I.shadow.camera,{left:-et,right:et,top:et,bottom:-et,near:.5,far:330}),I.shadow.camera.updateProjectionMatrix()}I.position.copy(I.target.position).addScaledVector(de.sun,124),Q.model.visible=!Pe.hidden,Kt?.joints&&Q.update(Kt,C.athlete,Pe,Tt);let Bt=C.podium||[];for(let Ge=0;Ge<Bt.length;Ge++){ne[Ge]||(ne[Ge]=Q.copy(),y.add(ne[Ge].model));let dt=ne[Ge];dt.model.visible=!0,dt.update(Bt[Ge].rig,Bt[Ge].appearance)}for(let Ge=Bt.length;Ge<ne.length;Ge++)ne[Ge].model.visible=!1;lt.trackSnow.value=Tt.trackSnow??0;let Rt=Pe.state==="flight"?di(1-(Pe.tick-Pe.flightStart)*8,0,1):1,Dt=Pe.hidden||!Kt?.skiContacts?.length||Pe.ceremony||Pe.stageDeck||Pe.exitAge!==void 0?0:Rt;if(lt.contact.set(Pe.x,Math.tan(Kt?.angle??0),Pe.z,Dt),Dt)for(let Ge=0;Ge<2;Ge++){let dt=Kt.skiContacts[Ge];lt.skis[Ge].set(dt.x,dt.y,dt.z,dt.angle)}let Jt=C.shadow;lt.landing.set(Jt?.x??0,Jt?.z??0,Jt?.spread??1,Jt?.opacity??0),ve.write(_t);let Re=C.startParts??[];if(Re.length!==$.length||Re.some((Ge,dt)=>Ge!==$[dt])){let Ge=Re.flat();for(let{type:dt,buffer:Xt,object:je}of te)Xt.write(Ge.filter(Gt=>Gt.finish>=10==(dt===7))),je.visible=Xt.geometry.drawRange.count>0;$=Re,_.shadowMap.needsUpdate=!0}C.overlays.some((Ge,dt)=>Ge[0]!==pe[dt]?.first||Ge.length!==pe[dt]?.length)&&(Ae.write(C.overlays.flat()),pe=C.overlays.map(Ge=>({first:Ge[0],length:Ge.length})),L.visible=Ae.geometry.drawRange.count>0),be.update(Ne,Pe,{...xt,weather:Tt.weather,snowfall:Tt.snowfall,snow:X},fn,ft,de.darkness,C.contact,Kt?.skiContacts,C.cheer??0),Je.update(Pe,fn,C.cheer??0,b,ot,xt.renderScale),qe.update(b,ot),gt.update(Pe,b,ot,xt.still);let Vt=C.finishZone;rt.update(Vt?.staff??[],Vt?.time??0,xt.still,b,Vt?.skiers),Yt.update(Vt?.venue,Vt?.rows,Vt?.time??0,xt.still,Vt?.level),zt.update(C.awardFlags),jt.update(C.fireworks,b,me);let St=ot*2+ +(de.darkness>0);if(De!==St&&(Pe.state==="waiting"||Pe.state==="ready")){let Ge=De;De=St;try{let dt=!!de.darkness,Xt=je=>_.compile(y,je);(Ge===void 0||Math.floor(Ge/2)!==ot)&&de.withFloodlights(!dt,()=>N.prepare(Xt)),N.prepare(Xt),F&&ot>0&&!R&&(R=Tu(_,y,b,de.bloomSources),dt||R.prepareNight()),_.extensions.has("KHR_parallel_shader_compile")?ue=_.compileAsync(y,b).catch(je=>console.warn("Przygotowanie shaderów:",je)):Xt(b)}catch(dt){console.warn("Przygotowanie shaderów:",dt)}}N.update(b,Pe,C,fn,ot,(Ge,dt)=>{if(!dt)return _.render(y,Ge);let Xt=C.screen.build(dt,C.athlete),je=Q.model.visible;try{ee.write(Xt.faces),j.geometry=ee.geometry,Q.model.visible=!0,Q.update(Xt.rig,C.athlete),_.render(y,Ge)}finally{j.geometry=ve.geometry,Q.model.visible=je,Kt?.joints&&Q.update(Kt,C.athlete)}});let Di=F&&ot>0&&(ot===2||de.darkness),an=xt.adaptive&&(ft<.8||xt.renderScale<.8);if(Di)try{R??(R=Tu(_,y,b,de.bloomSources));let Ge=de.darkness&&!Pe.hidden&&Kt?.joints?.head?Q.model.localToWorld(w.fromArray(Kt.joints.head[1]).add(H)):null;R.render(Ne,me,ot,de.darkness,Ge,an,{actor:Pe,still:xt.still,viewId:C.view,day:Tt.day,weather:Tt.weather,sun:de.sun});return}catch(Ge){console.warn("Efekty transmisji zostały wyłączone:",Ge),F=!1,R?.dispose(),R=null,_.setRenderTarget(null),_.autoClear=!0}_.render(y,b)}return g.after(M),{layer:M,resize:ba,frame:Ta,planFinish:qu,clearView:Yu,setWorld:Z,setWorldAsync:fe,prepared:()=>ue,usesRig:!0,isContextLost:()=>_.getContext().isContextLost(),get backend(){return x.status},metrics:()=>({...S.report(),backend:x.status}),dispose(){for(let{chunk:Ne}of Qe)Ne.isInstancedMesh&&Ne.dispose();T.dispose(),be.dispose(),S.reset(),Eo(),pi&&ht.deleteBuffer(pi),x.dispose(),R?.dispose(),y.traverse(Ne=>{Ne.isMesh&&Ne.geometry!==nA&&Ne.geometry.dispose()});for(let Ne of ne)Ne.model.traverse(_t=>{_t.isMesh&&_t.material.dispose()});xe.dispose(),qe.dispose(),rt.dispose(),Yt.dispose(),gt.dispose(),zt.dispose(),N.dispose(),jt.dispose();for(let Ne of W)Ne?.dispose();J.dispose(),k.dispose(),Y.dispose(),Q.print?.dispose(),q?.dispose(),oe?.dispose();for(let Ne of Ie)Ne.dispose();Qt.dispose(),ee.geometry.dispose(),j.material.dispose(),we?.dispose(),ie.dispose(),Se.material.dispose(),_.dispose()}}}var xc=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[e]=s,this.workers[e].postMessage(r,o)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var hr=class{constructor(e,t,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=s,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==t&&s<e;)s++,this._offset++;return s<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},FC=new Uint8Array([0]),Bn=[171,75,84,88,32,50,48,187,13,10,26,10];function oA(i){return new TextDecoder().decode(i)}function aA(i){let e=new Uint8Array(i.buffer,i.byteOffset,Bn.length);if(e[0]!==Bn[0]||e[1]!==Bn[1]||e[2]!==Bn[2]||e[3]!==Bn[3]||e[4]!==Bn[4]||e[5]!==Bn[5]||e[6]!==Bn[6]||e[7]!==Bn[7]||e[8]!==Bn[8]||e[9]!==Bn[9]||e[10]!==Bn[10]||e[11]!==Bn[11])throw new Error("Missing KTX 2.0 identifier.");let t={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new hr(i,Bn.length,n,!0);t.vkFormat=s._nextUint32(),t.typeSize=s._nextUint32(),t.pixelWidth=s._nextUint32(),t.pixelHeight=s._nextUint32(),t.pixelDepth=s._nextUint32(),t.layerCount=s._nextUint32(),t.faceCount=s._nextUint32(),t.levelCount=s._nextUint32(),t.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),o=s._nextUint32(),a=s._nextUint32(),l=s._nextUint32(),c=s._nextUint64(),h=s._nextUint64(),u=3*Math.max(t.levelCount,1)*8,f=new hr(i,Bn.length+n,u,!0);for(let Q=0,q=Math.max(t.levelCount,1);Q<q;Q++)t.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new hr(i,r,o,!0);p._skip(4);let d=p._nextUint16(),g=p._nextUint16(),A=p._nextUint16(),m=p._nextUint16(),v={vendorId:d,descriptorType:g,versionNumber:A,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},E=(m/4-6)/4;for(let Q=0;Q<E;Q++){let q={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&q.channelType?(q.sampleLower=p._nextInt32(),q.sampleUpper=p._nextInt32()):(q.sampleLower=p._nextUint32(),q.sampleUpper=p._nextUint32()),v.samples[Q]=q}t.dataFormatDescriptor.length=0,t.dataFormatDescriptor.push(v);let _=new hr(i,a,l,!0);for(;_._offset<l;){let Q=_._nextUint32(),q=_._scan(Q),oe=oA(q);if(t.keyValue[oe]=_._nextUint8Array(Q-q.byteLength-1),oe.match(/^ktx/i)){let W=oA(t.keyValue[oe]);t.keyValue[oe]=W.substring(0,W.lastIndexOf("\0"))}_._skip(Q%4?4-Q%4:0)}if(h<=0)return t;let M=new hr(i,c,h,!0),S=M._nextUint16(),x=M._nextUint16(),y=M._nextUint32(),B=M._nextUint32(),b=M._nextUint32(),R=M._nextUint32(),F=[];for(let Q=0,q=Math.max(t.levelCount,1);Q<q;Q++)F.push({imageFlags:M._nextUint32(),rgbSliceByteOffset:M._nextUint32(),rgbSliceByteLength:M._nextUint32(),alphaSliceByteOffset:M._nextUint32(),alphaSliceByteLength:M._nextUint32()});let O=c+M._offset,I=O+y,V=I+B,G=V+b,U=new Uint8Array(i.buffer,i.byteOffset+O,y),J=new Uint8Array(i.buffer,i.byteOffset+I,B),k=new Uint8Array(i.buffer,i.byteOffset+V,b),Y=new Uint8Array(i.buffer,i.byteOffset+G,R);return t.globalData={endpointCount:S,selectorCount:x,imageDescs:F,endpointsData:U,selectorsData:J,tablesData:k,extendedData:Y},t}var Uu,as,ku,Ou={env:{emscripten_notify_memory_growth:function(i){ku=new Uint8Array(as.exports.memory.buffer)}}},vc=class{init(){return Uu||(Uu=typeof fetch<"u"?fetch("data:application/wasm;base64,"+lA).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Ou)).then(this._init):WebAssembly.instantiate(Buffer.from(lA,"base64"),Ou).then(this._init),Uu)}_init(e){as=e.instance,Ou.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!as)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,s=as.exports.malloc(n);ku.set(e,s),t=t||Number(as.exports.ZSTD_findDecompressedSize(s,n));let r=as.exports.malloc(t),o=as.exports.ZSTD_decompress(r,t,s,n),a=ku.slice(r,r+o);return as.exports.free(s),as.exports.free(r),a}},lA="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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";var cA="display-p3",hA="display-p3-linear";var kC={...it.spaces[vt],outputColorSpaceConfig:{drawingBufferColorSpace:vt,toneMappingMode:"extended"}};var Qy=new URL("../libs/basis/basis_transcoder.wasm",document.baseURI).toString(),zy=new URL("../libs/basis/basis_transcoder.js",document.baseURI).toString(),Gu=new WeakMap,Qu=0,zu,ls=class i extends jn{constructor(e){super(e),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new xc,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc1"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-s3tc"),bptcSupported:e.hasFeature("texture-compression-bc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let e=new _i(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials);let t=new _i(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials),t.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=e.loadAsync(zy),s=t.loadAsync(Qy)):(e.setPath(this.transcoderPath),n=e.loadAsync("basis_transcoder.js"),t.setPath(this.transcoderPath),s=t.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,o])=>{let a=i.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let c=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return c.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),c})}),Qu>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Qu++}return this.transcoderPending}load(e,t,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new _i(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(e,o=>{this.parse(o,t,s)},n,s)}parse(e,t,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Gu.has(e))return Gu.get(e).promise.then(t).catch(n);this._createTexture(e).then(s=>t?t(s):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:s,data:{faces:r,width:o,height:a,format:l,type:c,dfdFlags:h}}=e;if(n==="error")return Promise.reject(s);let u;if(t.faceCount===6)u=new qr(r,l,c);else{let f=r[0].mipmaps;u=t.layerCount>1?new Xo(f,o,a,t.layerCount,l,c):new vs(f,o,a,l,c)}return u.minFilter=r[0].mipmaps.length===1?yt:un,u.magFilter=yt,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=em(t),u.premultiplyAlpha=!!(h&1),u}async _createTexture(e,t={}){let n=aA(new Uint8Array(e)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return Wy(n);let o=t,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:o},[e])).then(l=>this._createTextureFrom(l.data,n));return Gu.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Qu--}};ls.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};ls.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};ls.EngineFormat={RGBAFormat:qt,RGBA_ASTC_4x4_Format:is,RGB_BPTC_UNSIGNED_Format:ho,RGBA_BPTC_Format:bs,RGBA_ETC2_EAC_Format:ir,RGBA_PVRTC_4BPPV1_Format:Cs,RGBA_S3TC_DXT5_Format:ns,RGB_ETC1_Format:oo,RGB_ETC2_Format:nr,RGB_PVRTC_4BPPV1_Format:ro,RGBA_S3TC_DXT1_Format:ts};ls.EngineType={UnsignedByteType:Xe,HalfFloatType:Ct,FloatType:nn};ls.BasisWorker=function(){let i,e,t,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(d){let g=d.data;switch(g.type){case"init":i=g.config,a(g.transcoderBinary);break;case"transcode":e.then(()=>{try{let{faces:A,buffers:m,width:v,height:E,hasAlpha:_,format:M,type:S,dfdFlags:x}=l(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:A,width:v,height:E,hasAlpha:_,format:M,type:S,dfdFlags:x}},m)}catch(A){console.error(A),self.postMessage({type:"error",id:g.id,error:A.message})}});break}});function a(d){e=new Promise(g=>{t={wasmBinary:d,onRuntimeInitialized:g},BASIS(t)}).then(()=>{t.initializeBasis(),t.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let g=new t.KTX2File(new Uint8Array(d));function A(){g.close(),g.delete()}if(!g.isValid())throw A(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let m;if(g.isUASTC())m=o.UASTC;else if(g.isETC1S())m=o.ETC1S;else if(g.isHDR())m=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let v=g.getWidth(),E=g.getHeight(),_=g.getLayers()||1,M=g.getLevels(),S=g.getFaces(),x=g.getHasAlpha(),y=g.getDFDFlags(),{transcoderFormat:B,engineFormat:b,engineType:R}=u(m,v,E,x);if(!v||!E||!M)throw A(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw A(),new Error("THREE.KTX2Loader: .startTranscoding failed");let F=[],O=[];for(let I=0;I<S;I++){let V=[];for(let G=0;G<M;G++){let U=[],J,k;for(let Q=0;Q<_;Q++){let q=g.getImageLevelInfo(G,Q,I);I===0&&G===0&&Q===0&&(q.origWidth%4!==0||q.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),M>1?(J=q.origWidth,k=q.origHeight):(J=q.width,k=q.height);let oe=new Uint8Array(g.getImageTranscodedSizeInBytes(G,Q,0,B)),W=g.transcodeImage(oe,G,Q,I,B,0,-1,-1);if(R===s.HalfFloatType&&(oe=new Uint16Array(oe.buffer,oe.byteOffset,oe.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!W)throw A(),new Error("THREE.KTX2Loader: .transcodeImage failed.");U.push(oe)}let Y=p(U);V.push({data:Y,width:J,height:k}),O.push(Y.buffer)}F.push({mipmaps:V,width:v,height:E,format:b,type:R})}return A(),{faces:F,buffers:O,width:v,height:E,hasAlpha:x,dfdFlags:y,format:b,type:R}}let c=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[o.ETC1S]:c.filter(d=>d.basisFormat.includes(o.ETC1S)).sort((d,g)=>d.priorityETC1S-g.priorityETC1S),[o.UASTC]:c.filter(d=>d.basisFormat.includes(o.UASTC)).sort((d,g)=>d.priorityUASTC-g.priorityUASTC),[o.UASTC_HDR]:c.filter(d=>d.basisFormat.includes(o.UASTC_HDR)).sort((d,g)=>d.priorityHDR-g.priorityHDR)};function u(d,g,A,m){let v=h[d];for(let E=0;E<v.length;E++){let _=v[E];if(_.if&&!i[_.if]||!_.basisFormat.includes(d)||m&&_.transcoderFormat.length<2||_.needsPowerOfTwo&&!(f(g)&&f(A)))continue;let M=_.transcoderFormat[m?1:0],S=_.engineFormat[m?1:0],x=_.engineType[0];return{transcoderFormat:M,engineFormat:S,engineType:x}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(d){return d<=2?!0:(d&d-1)===0&&d!==0}function p(d){if(d.length===1)return d[0];let g=0;for(let v=0;v<d.length;v++){let E=d[v];g+=E.byteLength}let A=new Uint8Array(g),m=0;for(let v=0;v<d.length;v++){let E=d[v];A.set(E,m),m+=E.byteLength}return A}};var Vy=new Set([qt,er,Pn,Mi]),Hy=new Set([91]),Vu={109:qt,103:Pn,100:Mi,97:qt,83:Pn,76:Mi,91:qt,43:qt,37:qt,22:Pn,16:Pn,15:Mi,9:Mi,123:er,122:er,152:ir,148:nr,153:ao,154:lo,155:sr,156:co,1000066e3:is,158:is,157:is,1000066004:ws,166:ws,165:ws,134:ts,133:ts,132:Es,131:Es,138:ns,137:ns,140:fo,139:uo,142:po,141:rr,146:bs,145:bs,1000054005:Cs,1000054001:Cs,1000054004:tr,1000054e3:tr},ur={109:nn,103:nn,100:nn,97:Ct,83:Ct,76:Ct,91:$i,43:Xe,37:Xe,22:Xe,16:Xe,15:Xe,9:Xe,123:io,122:so,152:Xe,148:Xe,153:Xe,154:Xe,155:Xe,156:Xe,1000066e3:Ct,158:Xe,157:Xe,1000066004:Ct,166:Xe,165:Xe,134:Xe,133:Xe,132:Xe,131:Xe,138:Xe,137:Xe,140:Xe,139:Xe,142:Xe,141:Xe,146:Xe,145:Xe,1000054005:Xe,1000054001:Xe,1000054004:Xe,1000054e3:Xe};async function Wy(i){let{vkFormat:e}=i;if(Vu[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+e);ur[e]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+e);let t;i.supercompressionScheme===2&&(zu||(zu=new Promise(async o=>{let a=new vc;await a.init(),o(a)})),t=await zu);let n=[];for(let o=0;o<i.levels.length;o++){let a=Math.max(1,i.pixelWidth>>o),l=Math.max(1,i.pixelHeight>>o),c=i.pixelDepth?Math.max(1,i.pixelDepth>>o):0,h=i.levels[o],u;if(i.supercompressionScheme===0)u=h.levelData;else if(i.supercompressionScheme===2)u=t.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;ur[e]===nn?f=new Float32Array(u.buffer,u.byteOffset,u.byteLength/Float32Array.BYTES_PER_ELEMENT):ur[e]===Ct||ur[e]===$i?f=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT):ur[e]===io||ur[e]===so?f=new Uint32Array(u.buffer,u.byteOffset,u.byteLength/Uint32Array.BYTES_PER_ELEMENT):f=u,n.push({data:f,width:a,height:l,depth:c})}let s=i.levelCount===0||n.length>1,r;if(Vy.has(Vu[e]))r=i.pixelDepth===0?new Jn(n[0].data,i.pixelWidth,i.pixelHeight):new zr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?to:Nt,r.magFilter=Nt,r.generateMipmaps=i.levelCount===0,r.normalized=Hy.has(e);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let o=[];for(let a=0;a<6;a++){let l=[];for(let c of n){let h=c.data.length/6;l.push({data:c.data.subarray(a*h,(a+1)*h),width:c.width,height:c.height})}o.push({mipmaps:l,width:i.pixelWidth,height:i.pixelHeight})}r=new qr(o)}else r=new vs(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?un:yt,r.magFilter=yt}return r.type=ur[e],r.format=Vu[e],r.colorSpace=em(i),r.needsUpdate=!0,r}function em(i){let e=i.dataFormatDescriptor[0];return e.colorPrimaries===1?e.transferFunction===2?vt:dn:e.colorPrimaries===10?e.transferFunction===2?cA:hA:e.colorPrimaries===0?$n:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),$n)}async function Ky(i,e){let t=new ls().setTranscoderPath(e.basis).setWorkerLimit(1).detectSupport(i);try{let n=t.workerConfig;if(!n.astcSupported&&!n.bptcSupported&&!n.etc2Supported&&!n.dxtSupported)return null;let s=await t.loadAsync(e.ktx);return s.isCompressedArrayTexture&&s.image.depth===4&&s.mipmaps.length>1?s:(s.dispose(),null)}finally{t.dispose()}}return om(Xy);})();
