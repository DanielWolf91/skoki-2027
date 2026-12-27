var PodmuchGraphics=(()=>{var yc=Object.defineProperty;var tm=Object.getOwnPropertyDescriptor;var nm=Object.getOwnPropertyNames;var im=Object.prototype.hasOwnProperty;var sm=(s,e)=>{for(var t in e)yc(s,t,{get:e[t],enumerable:!0})},rm=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of nm(e))!im.call(s,i)&&i!==t&&yc(s,i,{get:()=>e[i],enumerable:!(n=tm(e,i))||n.enumerable});return s};var om=s=>rm(yc({},"__esModule",{value:!0}),s);var Yy={};sm(Yy,{compressedVenue:()=>qy,create:()=>rA});var Ra=[["coach",1.23,1.9],["tv",-1.54,1.83],["staff",2.45,2.1],["press",-5.22,1.63],["reporter",1.65,5.75],["tv",1.28,4.52],["press",5.49,4.04],["staff",-5.88,6.78],["coach",-2.4,6.94],["staff",4.93,2.15],["press",-3.63,1.62],["tv",5.74,2.81],["staff",-6.5,4.57],["staff",-5.02,6.97],["reporter",-1.32,7.35],["press",4.39,3.54],["staff",3.65,1.89],["coach",-6.38,2.1],["staff",-3.5,6.75],["press",5.45,5.72],["staff",-2.27,5.42],["reporter",-6.52,5.87],["staff",-1.16,4.72],["press",-1.15,5.96],["coach",5.67,1.36],["tv",-6.38,3.27],["staff",-1.23,8.7],["staff",-1.24,9.79],["staff",-3.55,5.69],["reporter",4.48,4.88],["coach",-4.48,5.97],["press",6,6.34],["staff",-5.25,2.58],["staff",-5.97,7.83],["staff",-4.08,7.65],["staff",-2.2,7.89],["staff",-1.22,3.2],["press",1.1,3.18],["staff",-5.68,5.83],["coach",4.52,1.19],["staff",-6.54,1.15],["staff",-3.15,7.69],["staff",3.31,2.82],["press",5.87,4.93],["staff",-4.99,7.84],["staff",-1.97,9.72],["staff",6.62,7.65],["staff",6.54,8.64],["coach",6.62,9.74],["staff",5.41,9.99],["staff",-6.47,6.83],["staff",3.24,10.05],["tv",4.25,9.97],["coach",-6.53,7.78],["staff",2.17,10.05],["staff",1.16,10.05]],am=[4,10,17,29,39,46],Xu=s=>Math.max(0,Math.min(1,s)),Kn=s=>Xu(s)**2*(3-2*Xu(s)),lm=(s,e)=>Math.atan2(e.z-s.z,e.x-s.x),cs=(s,e=1.48)=>[s.x,s.y+e,s.z];function cm(s,e){return e.ceremony?"victory":s.landing==="Upadek"?"fall":s.crowdRecord||e.record?"record":s.landing==="Podparcie"?"poor":e.won?"victory":e.takesLead?"lead":s.distance>=e.k?"good":"poor"}function qu(s,e,t){let{x:n,y:i,z:r,prop:o}=s,{time:a,still:l,level:c,quality:h,ceremony:u,interview:f,rows:A,rivals:d}=t,g=f?e:t.pressSpot,p=(K,re,W=0)=>({x:n+o*K,y:i-.09+W,z:r+o*re}),m=[],v=[],S=e.exitAge??e.tick-e.outStart,_=cm(e,t),M=!["poor","fall"].includes(_),E=M&&_!=="good",x=e.exitAge!==void 0&&t.takesLead,y=!f&&(u||e.state==="outrun"||e.exitAge!==void 0),B=y&&(u||S<6),b=Math.max(g?6+Math.min(d.length,4):u?7:3,Math.round(am[c]*([.5,.9,1,1][h]??1))),R=e.hidden?p(0,0):e,F=u?p(3.2,7.1):R,O=p(0,1.72),I=Math.hypot(e.x-O.x,e.z-O.z),z=y&&!l&&!u&&M&&e.gaitAmount>0?1-Kn((I-.085)/.45):0,G;if(!u&&!f&&d.length){let K=x?l?6:S:0,re=Kn((K-.75)/1.44),W=Kn((K-2.19)/2.3),ie=.45-.24*Kn((K-1.06)/.36)-.21*Kn((K-1.66)/.4);G={...p(-4.7+2.42*W,4.33-1.49*re+1.42*W,ie*o-.04*(1-re)),appearance:d[0],uprightSkis:!0,yaw:-Math.PI/2+2.04*Kn((K-1.91)/.66)-2.04*Kn((K-4.09)/.64),walkDistance:o*(1.49*re+2.8*W),walkWeight:Kn((K-.75)/.27)*(1-Kn((K-4.12)/.37)),action:K>.75&&K<4.49?"walk":x?"greet":"nervous"},v.push(G)}if(!f&&!u&&(d[1]&&h>=1&&v.push({...p(-3.55,6.24),appearance:d[1],action:"watch",yaw:1.28}),d[2]&&h>=1&&!g&&v.push({...p(4.46,5.65),appearance:d[2],action:"gear",yaw:-1.84}),d[3]&&h>=2)){let K=l?0:a%10/10,re=.5-.5*Math.cos(Math.PI*2*K);v.push({...p(-1.37,4.2+3.16*re),appearance:d[3],action:"walk",yaw:Math.PI*(.5-Kn((K-.44)/.12)+Kn((K-.94)/.06)),walkDistance:3.16*o*(K>.5?2-re:re),walkWeight:Math.abs(Math.sin(Math.PI*2*K))})}let U=t.coach,Z=t.country,k=U?.name,Y=f?cs(e,1.6):cs(F,u?1.98:1.32);for(let K=0;K<Ra.length&&m.length+v.length<b;K++){let[re,W,ie]=Ra[K],he=p(W,ie);if(K||(he.x=n+1.21),g){if(K===4)he={x:g.x-.94,y:g.y,z:g.z-.18};else if(K===5)he=p(1.02,4.78);else if(W>1&&W<5.4&&ie>2.9)continue}if(v.length>=4&&W<-.6&&W>-2.25&&ie>2.65||!g&&!u&&K>2&&W>0&&W<4.05&&ie>2&&ie<6.25&&Math.abs(W-.88*(ie-2.35))<1.06||G&&ie>2.15&&ie<3.65&&W<-2&&W>-5.8||m.some(Qe=>Math.hypot(Qe.x-he.x,Qe.z-he.z)<.67)||v.some(Qe=>Math.hypot(Qe.x-he.x,Qe.z-he.z)<.83)||!e.hidden&&Math.hypot(e.x-he.x,e.z-he.z)<.74)continue;let we=K<4||K%5===2,te=we?Z:A.length&&A[K%A.length].country||["AUT","NOR","SLO","GER","JPN"][K%5],Ie=K===0?U?.name:K===2?t.staff?.name:re==="reporter"?t.reporter:"",Ae,Be=Y;if(re==="press")Ae=B&&E&&!l?"flash":"photo";else if(re==="tv")Ae="film";else if(re==="reporter")Ae=(f||e.atPress)&&K===4?"interview":"talk";else if(!K&&z>0)Ae="highfive",Be=[e.x+.645,e.y+1.58,e.z+.175];else if(y&&_==="fall")Ae="concern";else if(y&&!M&&K===0)Ae="console";else if(B&&M&&(S>.13*(K%5)||u))Ae=E&&we?"cheer":"clap";else if(!K&&I<2.8)Ae=M?"clap":"console";else if(Ae=["idle","talk","radio","talk","idle"][(K+Math.floor(a/5+K*.38))%5],Ae==="talk"){let Qe=Ra[K%2?K-1:K+1]||Ra[0];Be=cs(p(Qe[1],Qe[2]))}let je=lm(he,{x:Be[0],z:Be[2]});m.push({...he,role:re,greeting:z,country:te,name:Ie,action:Ae,target:Be,yaw:je,seed:K+1})}let H=hm(s,e,t,m,G,I);return{staff:m,skiers:v,venue:s,level:c,rows:A,greeting:z,time:a,shot:H,label:k,reaction:_}}function hm(s,e,t,n,i,r){let{ceremony:o,interview:a,directed:l,aspect:c,cpu:h}=t;if(!a&&(e.atPress?t.manualView:!l))return null;let{x:u,y:f,z:A,prop:d}=s;function g(m,v,S,_,M=1){return{name:m,plannedEye:v,plannedAim:S,focal:Math.min(_,c*M)}}if(a||e.atPress)return g("press",[e.x-.69+(a?.13*t.time:.19),e.y+1.56,e.z-2.12],[e.x-.44,e.y+(a?1.33:1.45),e.z],a?1.27:1.03,1.12);if(o)return e.tick>6.04&&e.tick<7.22?g("photographers",[u+3.65*d,f+1.69,A+6.01*d],[u+5.25*d,f+1.31,A+3.7*d],.96*d,1.04*d):null;let p=e.exitAge;if(h&&e.state==="outrun"&&e.tick-e.outStart>1.31&&i)return g("leader",[i.x+.75,i.y+1.6,i.z-2.61],cs(i,1.48),1.22,1.29);if(!h&&e.state==="outrun"&&!e.nightCelebration&&e.landing!=="Upadek"&&e.v<9&&e.tick-e.outStart>2.32)return g("waiting",[e.x+1.72,e.y+1.52,e.z-2.68],cs(e,1.27),1.32,1.46);if(p===void 0||e.hidden)return null;if(p<2.08&&n.length){let m=n[0];return g("coach",[u-.52*d,f+1.72,A+.03*d],cs(m,1.57),.92*d,1.15*d)}if(i&&!t.takesLead&&p>=2.08&&p<3.93)return g("leader",[i.x+.75,i.y+1.6,i.z-2.61],cs(i,1.48),1.22,1.29);if(e.z>A-5*d&&e.z<A+2.45*d){let m=1-Kn((r-1.42)/3);return g("gate",[u-.27*d,f+2.06,e.z-3.63],[u+.48*m,f+1.25,e.z+.51],1.06,1.48)}return null}function Yu(s,e,t,n){if(!s||n.hidden)return;let i=s.shot?t:cs(n,1.28),r=i[0]-e[0],o=i[2]-e[2],a=r*r+o*o;if(a<.01)return;function l(c){if(c.action==="interview"||c.action==="highfive")return!0;let h=((c.x-e[0])*r+(c.z-e[2])*o)/a;return h<0||h>=.94||e[1]+(i[1]-e[1])*h>c.y+2.14?!0:Math.hypot(c.x-e[0]-r*h,c.z-e[2]-o*h)>.51}s.staff=s.staff.filter(l),s.skiers=s.skiers.filter(l)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var kf=0,rh=1,Gf=2;var Js=1,Qf=2,$r=3,yi=0,mn=1,bt=2,ji=0,eo=1,cn=2,oh=3,ah=4,zf=5;var Zs=100,Vf=101,Hf=102,Wf=103,Kf=104,Xf=200,qf=201,Yf=202,Jf=203,lh=204,ch=205,Zf=206,jf=207,$f=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,ll=0,cl=1,hl=2,Nr=3,ul=4,fl=5,dl=6,pl=7,hh=0,od=1,ad=2,Si=0,oa=1,aa=2,la=3,js=4,ca=5,ha=6,ua=7,Xc="attached",ld="detached",uh=300,Ss=301,to=302,Rl=303,Dl=304,Gn=1e3,On=1001,Ur=1002,Ut=1003,no=1004;var $s=1005;var yt=1006,io=1007;var hn=1008;var Xe=1009,fh=1010,dh=1011,$i=1012,Pl=1013,zn=1014,en=1015,Ct=1016,Ll=1017,Fl=1018,er=1020,so=35902,ro=35899,ph=1021,tr=1022,Kt=1023,Qi=1026,es=1027,Mi=1028,Nl=1029,Pn=1030,Ul=1031;var Ol=1033,Ms=33776,ts=33777,fa=33778,ns=33779,oo=35840,kl=35841,Es=35842,nr=35843,ao=36196,ir=37492,sr=37496,lo=37488,co=37489,rr=37490,ho=37491,is=37808,Gl=37809,Ql=37810,zl=37811,Cs=37812,Vl=37813,Hl=37814,Wl=37815,Kl=37816,Xl=37817,ql=37818,Yl=37819,Jl=37820,Zl=37821,ws=36492,jl=36494,uo=36495,fo=36283,po=36284,or=36285,Ao=36286;var ks=2300,Gs=2301,ol=2302,qc=2303,Yc=2400,Jc=2401,Zc=2402,cd=2500;var Ah=0,da=1,mo=2,hd=3200;var $l=0,ud=1,jn="",xt="srgb",dn="srgb-linear",Or="linear",Mt="srgb";var al=7680;var fd=519,dd=512,pd=513,Ad=514,mh=515,md=516,gd=517,gh=518,xh=519,vh=35044,ss=35048;var _h="300 es",qn=2e3,kr=2001;function um(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function fm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xd(){let s=Gr("canvas");return s.style.display="block",s}var Ju={},Qr=null;function zo(...s){let e="THREE."+s.shift();Qr?Qr("log",e,...s):console.log(e,...s)}function vd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Oe(...s){s=vd(s);let e="THREE."+s.shift();if(Qr)Qr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function We(...s){s=vd(s);let e="THREE."+s.shift();if(Qr)Qr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Os(...s){let e=s.join(" ");e in Ju||(Ju[e]=!0,Oe(...s))}function _d(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yd={[ll]:ll,[hl]:dl,[ul]:ul,[Nr]:fl,[cl]:cl,[dl]:hl,[pl]:pl,[fl]:Nr},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=1234567,Go=Math.PI/180,Qs=180/Math.PI;function Ei(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ft(s,e,t){return Math.max(e,Math.min(t,s))}function yh(s,e){return(s%e+e)%e}function dm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function pm(s,e,t){return s!==e?(t-s)/(e-s):0}function Qo(s,e,t){return(1-t)*s+t*e}function Am(s,e,t,n){return Qo(s,e,1-Math.exp(-t*n))}function mm(s,e=1){return e-Math.abs(yh(s,e*2)-e)}function gm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function xm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function vm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function _m(s,e){return s+Math.random()*(e-s)}function ym(s){return s*(.5-Math.random())}function Sm(s){s!==void 0&&(Zu=s);let e=Zu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mm(s){return s*Go}function Em(s){return s*Qs}function Cm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function wm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Sh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),A=r((n-e)/2),d=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*d,l*A,a*c);break;case"YXY":s.set(l*A,a*h,l*d,a*c);break;case"ZYZ":s.set(l*d,l*A,a*h,a*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ec(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mh(s,e){if(e.constructor===Float32Array)return s;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Eh(s,e){if(e.constructor===Float32Array)return s;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var tc={DEG2RAD:Go,RAD2DEG:Qs,generateUUID:Ei,clamp:ft,euclideanModulo:yh,mapLinear:dm,inverseLerp:pm,lerp:Qo,damp:Am,pingpong:mm,smoothstep:gm,smootherstep:xm,randInt:vm,randFloat:_m,randFloatSpread:ym,seededRandom:Sm,degToRad:Mm,radToDeg:Em,isPowerOfTwo:Cm,ceilPowerOfTwo:wm,floorPowerOfTwo:Sh,setQuaternionFromProperEuler:bm,normalize:Eh,denormalize:Mh},Th=class Th{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Th.prototype.isVector2=!0;var ye=Th,pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],A=r[o+1],d=r[o+2],g=r[o+3];if(u!==g||l!==f||c!==A||h!==d){let p=l*f+c*A+h*d+u*g;p<0&&(f=-f,A=-A,d=-d,g=-g,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),S=Math.sin(v);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S,l=l*m+f*a,c=c*m+A*a,h=h*m+d*a,u=u*m+g*a}else{l=l*m+f*a,c=c*m+A*a,h=h*m+d*a,u=u*m+g*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],A=r[o+2],d=r[o+3];return e[t]=a*d+h*u+l*A-c*f,e[t+1]=l*d+h*f+c*u-a*A,e[t+2]=c*d+h*A+a*f-l*u,e[t+3]=h*d-a*u-l*f-c*A,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),A=l(i/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*A*d,this._y=c*A*u-f*h*d,this._z=c*h*d+f*A*u,this._w=c*h*u-f*A*d;break;case"YXZ":this._x=f*h*u+c*A*d,this._y=c*A*u-f*h*d,this._z=c*h*d-f*A*u,this._w=c*h*u+f*A*d;break;case"ZXY":this._x=f*h*u-c*A*d,this._y=c*A*u+f*h*d,this._z=c*h*d+f*A*u,this._w=c*h*u-f*A*d;break;case"ZYX":this._x=f*h*u-c*A*d,this._y=c*A*u+f*h*d,this._z=c*h*d-f*A*u,this._w=c*h*u+f*A*d;break;case"YZX":this._x=f*h*u+c*A*d,this._y=c*A*u+f*h*d,this._z=c*h*d-f*A*u,this._w=c*h*u-f*A*d;break;case"XZY":this._x=f*h*u-c*A*d,this._y=c*A*u-f*h*d,this._z=c*h*d+f*A*u,this._w=c*h*u+f*A*d;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let A=.5/Math.sqrt(f+1);this._w=.25/A,this._x=(h-l)*A,this._y=(r-c)*A,this._z=(o-i)*A}else if(n>a&&n>u){let A=2*Math.sqrt(1+n-a-u);this._w=(h-l)/A,this._x=.25*A,this._y=(i+o)/A,this._z=(r+c)/A}else if(a>u){let A=2*Math.sqrt(1+a-n-u);this._w=(r-c)/A,this._x=(i+o)/A,this._y=.25*A,this._z=(l+h)/A}else{let A=2*Math.sqrt(1+u-n-a);this._w=(o-i)/A,this._x=(r+c)/A,this._y=(l+h)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bh=class Bh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bh.prototype.isVector3=!0;var D=Bh,Sc=new D,ju=new pn,Rh=class Rh{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],A=n[5],d=n[8],g=i[0],p=i[3],m=i[6],v=i[1],S=i[4],_=i[7],M=i[2],E=i[5],x=i[8];return r[0]=o*g+a*v+l*M,r[3]=o*p+a*S+l*E,r[6]=o*m+a*_+l*x,r[1]=c*g+h*v+u*M,r[4]=c*p+h*S+u*E,r[7]=c*m+h*_+u*x,r[2]=f*g+A*v+d*M,r[5]=f*p+A*S+d*E,r[8]=f*m+A*_+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,A=c*r-o*l,d=t*u+n*f+i*A;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=A*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return Os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return Os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;var Ze=Rh,Mc=new Ze,$u=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Im(){let s={enabled:!0,workingColorSpace:dn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(i.r=Fr(i.r),i.g=Fr(i.g),i.b=Fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?Or:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[dn]:{primaries:e,whitePoint:n,transfer:Or,toXYZ:$u,fromXYZ:ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:$u,fromXYZ:ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),s}var st=Im();function Gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gr,Al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Gr("canvas")),gr.width=e.width,gr.height=e.height;let i=gr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tm=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ec(i[o].image)):r.push(Ec(i[o]))}else r=Ec(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ec(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Al.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Bm=0,Cc=new D,zt=class s extends gi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=On,i=On,r=yt,o=hn,a=Kt,l=Xe,c=s.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ei(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=uh;zt.DEFAULT_ANISOTROPY=1;var Dh=class Dh{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],A=l[5],d=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(d+p)<.1&&Math.abs(c+A+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(A+1)/2,M=(m+1)/2,E=(h+f)/4,x=(u+g)/4,y=(d+p)/4;return S>_&&S>M?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=E/n,r=x/n):_>M?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=E/i,r=y/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=x/r,i=y/r),this.set(n,i,r,t),this}let v=Math.sqrt((p-d)*(p-d)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-d)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+A+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dh.prototype.isVector4=!0;var ot=Dh,ml=class extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ms=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vr=class extends zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bl=class Bl{constructor(e,t,n,i,r,o,a,l,c,h,u,f,A,d,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,A,d,g,p)}set(e,t,n,i,r,o,a,l,c,h,u,f,A,d,g,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=A,m[7]=d,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,A=o*u,d=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=A+d*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=d+A*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,A=l*u,d=c*h,g=c*u;t[0]=f+g*a,t[4]=d*a-A,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=A*a-d,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,A=l*u,d=c*h,g=c*u;t[0]=f-g*a,t[4]=-o*u,t[8]=d+A*a,t[1]=A+d*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,A=o*u,d=a*h,g=a*u;t[0]=l*h,t[4]=d*c-A,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=A*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,A=o*c,d=a*l,g=a*c;t[0]=l*h,t[4]=g-f*u,t[8]=d*u+A,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=A*u+d,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*l,A=o*c,d=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=o*h,t[9]=A*u-d,t[2]=d*u-A,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Dm)}lookAt(e,t,n){let i=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),hs.crossVectors(n,Nn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),hs.crossVectors(n,Nn)),hs.normalize(),Da.crossVectors(Nn,hs),i[0]=hs.x,i[4]=Da.x,i[8]=Nn.x,i[1]=hs.y,i[5]=Da.y,i[9]=Nn.y,i[2]=hs.z,i[6]=Da.z,i[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],A=n[13],d=n[2],g=n[6],p=n[10],m=n[14],v=n[3],S=n[7],_=n[11],M=n[15],E=i[0],x=i[4],y=i[8],B=i[12],b=i[1],R=i[5],F=i[9],O=i[13],I=i[2],z=i[6],G=i[10],U=i[14],Z=i[3],k=i[7],Y=i[11],H=i[15];return r[0]=o*E+a*b+l*I+c*Z,r[4]=o*x+a*R+l*z+c*k,r[8]=o*y+a*F+l*G+c*Y,r[12]=o*B+a*O+l*U+c*H,r[1]=h*E+u*b+f*I+A*Z,r[5]=h*x+u*R+f*z+A*k,r[9]=h*y+u*F+f*G+A*Y,r[13]=h*B+u*O+f*U+A*H,r[2]=d*E+g*b+p*I+m*Z,r[6]=d*x+g*R+p*z+m*k,r[10]=d*y+g*F+p*G+m*Y,r[14]=d*B+g*O+p*U+m*H,r[3]=v*E+S*b+_*I+M*Z,r[7]=v*x+S*R+_*z+M*k,r[11]=v*y+S*F+_*G+M*Y,r[15]=v*B+S*O+_*U+M*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],A=e[14],d=e[3],g=e[7],p=e[11],m=e[15],v=l*A-c*f,S=a*A-c*u,_=a*f-l*u,M=o*A-c*h,E=o*f-l*h,x=o*u-a*h;return t*(g*v-p*S+m*_)-n*(d*v-p*M+m*E)+i*(d*S-g*M+m*x)-r*(d*_-g*E+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],A=e[11],d=e[12],g=e[13],p=e[14],m=e[15],v=t*a-n*o,S=t*l-i*o,_=t*c-r*o,M=n*l-i*a,E=n*c-r*a,x=i*c-r*l,y=h*g-u*d,B=h*p-f*d,b=h*m-A*d,R=u*p-f*g,F=u*m-A*g,O=f*m-A*p,I=v*O-S*F+_*R+M*b-E*B+x*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return e[0]=(a*O-l*F+c*R)*z,e[1]=(i*F-n*O-r*R)*z,e[2]=(g*x-p*E+m*M)*z,e[3]=(f*E-u*x-A*M)*z,e[4]=(l*b-o*O-c*B)*z,e[5]=(t*O-i*b+r*B)*z,e[6]=(p*_-d*x-m*S)*z,e[7]=(h*x-f*_+A*S)*z,e[8]=(o*F-a*b+c*y)*z,e[9]=(n*b-t*F-r*y)*z,e[10]=(d*E-g*_+m*v)*z,e[11]=(u*_-h*E-A*v)*z,e[12]=(a*B-o*R-l*y)*z,e[13]=(t*R-n*B+i*y)*z,e[14]=(g*S-d*M-p*v)*z,e[15]=(h*M-u*S+f*v)*z,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,A=r*h,d=r*u,g=o*h,p=o*u,m=a*u,v=l*c,S=l*h,_=l*u,M=n.x,E=n.y,x=n.z;return i[0]=(1-(g+m))*M,i[1]=(A+_)*M,i[2]=(d-S)*M,i[3]=0,i[4]=(A-_)*E,i[5]=(1-(f+m))*E,i[6]=(p+v)*E,i[7]=0,i[8]=(d+S)*x,i[9]=(p-v)*x,i[10]=(1-(f+g))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(i[0],i[1],i[2]).length(),a=xr.set(i[4],i[5],i[6]).length(),l=xr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ni.copy(this);let c=1/o,h=1/a,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=qn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),A=(n+i)/(n-i),d,g;if(l)d=r/(o-r),g=o*r/(o-r);else if(a===qn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===kr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=A,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=qn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),A=-(n+i)/(n-i),d,g;if(l)d=1/(o-r),g=o/(o-r);else if(a===qn)d=-2/(o-r),g=-(o+r)/(o-r);else if(a===kr)d=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=A,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bl.prototype.isMatrix4=!0;var De=Bl,xr=new D,ni=new De,Rm=new D(0,0,0),Dm=new D(1,1,1),hs=new D,Da=new D,Nn=new D,tf=new De,nf=new pn,zi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],A=i[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,A),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,A),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,A),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,A),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,A));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,A),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pm=0,sf=new D,vr=new pn,Pi=new De,Pa=new D,Io=new D,Lm=new D,Fm=new pn,rf=new D(1,0,0),of=new D(0,1,0),af=new D(0,0,1),lf={type:"added"},Nm={type:"removed"},_r={type:"childadded",child:null},wc={type:"childremoved",child:null},Et=class s extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new zi,n=new pn,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Ze}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(rf,e)}rotateY(e){return this.rotateOnAxis(of,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rf,e)}translateY(e){return this.translateOnAxis(of,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Io,Pa,this.up):Pi.lookAt(Pa,Io,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),vr.setFromRotationMatrix(Pi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),_r.child=e,this.dispatchEvent(_r),_r.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nm),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,Lm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),A=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),A.length>0&&(n.animations=A),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new D(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),A=.02,d=.005;c.inputState.pinching&&f>A+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=A-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},La={h:0,s:0,l:0};function bc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=yh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bc(o,r,e+1/3),this.g=bc(o,r,e),this.b=bc(o,r,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=Sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return st.workingToColorSpace(xn.copy(this),e),Math.round(ft(xn.r*255,0,255))*65536+Math.round(ft(xn.g*255,0,255))*256+Math.round(ft(xn.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(xn.copy(this),t);let n=xn.r,i=xn.g,r=xn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=xt){st.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,i=xn.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(La);let n=Qo(us.h,La.h,t),i=Qo(us.s,La.s,t),r=Qo(us.l,La.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new xe;xe.NAMES=Sd;var Ho=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wr=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new D,Li=new D,Ic=new D,Fi=new D,yr=new D,Sr=new D,cf=new D,Tc=new D,Bc=new D,Rc=new D,Dc=new ot,Pc=new ot,Lc=new ot,ki=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ii.subVectors(i,t),Li.subVectors(n,t),Ic.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Li),l=ii.dot(Ic),c=Li.dot(Li),h=Li.dot(Ic),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,A=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-A-d,d,A)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Dc.setScalar(0),Pc.setScalar(0),Lc.setScalar(0),Dc.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Lc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Dc,r.x),o.addScaledVector(Pc,r.y),o.addScaledVector(Lc,r.z),o}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),Li.subVectors(e,t),ii.cross(Li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ii.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;yr.subVectors(i,n),Sr.subVectors(r,n),Tc.subVectors(e,n);let l=yr.dot(Tc),c=Sr.dot(Tc);if(l<=0&&c<=0)return t.copy(n);Bc.subVectors(e,i);let h=yr.dot(Bc),u=Sr.dot(Bc);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(yr,o);Rc.subVectors(e,r);let A=yr.dot(Rc),d=Sr.dot(Rc);if(d>=0&&A<=d)return t.copy(r);let g=A*c-l*d;if(g<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Sr,a);let p=h*d-A*u;if(p<=0&&u-h>=0&&A-d>=0)return cf.subVectors(r,i),a=(u-h)/(u-h+(A-d)),t.copy(i).addScaledVector(cf,a);let m=1/(p+g+f);return o=g*m,a=f*m,t.copy(n).addScaledVector(yr,o).addScaledVector(Sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),Na.subVectors(this.max,To),Mr.subVectors(e.a,To),Er.subVectors(e.b,To),Cr.subVectors(e.c,To),fs.subVectors(Er,Mr),ds.subVectors(Cr,Er),Ls.subVectors(Mr,Cr);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Ls.z,Ls.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Ls.z,0,-Ls.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Ls.y,Ls.x,0];return!Fc(t,Mr,Er,Cr,Na)||(t=[1,0,0,0,1,0,0,0,1],!Fc(t,Mr,Er,Cr,Na))?!1:(Ua.crossVectors(fs,ds),t=[Ua.x,Ua.y,Ua.z],Fc(t,Mr,Er,Cr,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new D,new D,new D,new D,new D,new D,new D,new D],si=new D,Fa=new bn,Mr=new D,Er=new D,Cr=new D,fs=new D,ds=new D,Ls=new D,To=new D,Na=new D,Ua=new D,Fs=new D;function Fc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Fs.fromArray(s,r);let a=i.x*Math.abs(Fs.x)+i.y*Math.abs(Fs.y)+i.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Zt=new D,Oa=new ye,Om=0,Ke=class extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Om++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eh(e,this.array)}};var Wo=class extends Ke{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ko=class extends Ke{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Ke{constructor(e,t,n){super(new Float32Array(e),t,n)}},km=new bn,Bo=new D,Nc=new D,vn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):km.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Bo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(Nc)),this.expandByPoint(Bo.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gm=0,Xn=new De,Uc=new Et,wr=new D,Un=new bn,Ro=new bn,an=new D,nt=class s extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(um(e)?Ko:Wo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Uc.lookAt(e),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Un.min,Ro.min),Un.expandByPoint(an),an.addVectors(Un.max,Ro.max),Un.expandByPoint(an)):(Un.expandByPoint(Ro.min),Un.expandByPoint(Ro.max))}Un.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),an.add(wr)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new D,l[B]=new D;let h=new D,u=new D,f=new D,A=new ye,d=new ye,g=new ye,p=new D,m=new D;function v(B,b,R){c[B]=c[b]=c[R]=1,h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,R),A.fromBufferAttribute(r,B),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,R),u.sub(h),f.sub(h),d.sub(A),g.sub(A);let F=1/(d.x*g.y-g.x*d.y);isFinite(F)&&(p.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(F),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(F),a[B].add(p),a[b].add(p),a[R].add(p),l[B].add(m),l[b].add(m),l[R].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let B=0,b=S.length;B<b;++B){let R=S[B],F=R.start,O=R.count;for(let I=F,z=F+O;I<z;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new D,M=new D,E=new D,x=new D;function y(B){E.fromBufferAttribute(i,B),x.copy(E);let b=a[B];_.copy(b),_.sub(E.multiplyScalar(E.dot(b))).normalize(),M.crossVectors(x,b);let F=M.dot(l[B])<0?-1:1;o.setXYZW(B,_.x,_.y,_.z,F)}for(let B=0,b=n.count;B<b;++B)c[B]&&y(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ke(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,A=n.count;f<A;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,A=e.count;f<A;f+=3){let d=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,d),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,A=t.count;f<A;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),A=0,d=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?A=l[g]*a.data.stride+a.offset:A=l[g]*h;for(let m=0;m<h;m++)f[d++]=c[A++]}return new Ke(f,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],A=e(f,n);l.push(A)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let A=c[u];h.push(A.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,A=u.length;f<A;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vh,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ei()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var wn=new D,gs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ec(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ke(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Eh(e,this.data.array)}},Oc=new D,Qm=new D,zm=new Ze,ri=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Oc.subVectors(n,t).cross(Qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Oc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zm.getNormalMatrix(e),i=this.coplanarPoint(Oc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vm=0,In=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=eo,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},oi=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},br,Do=new D,Ir=new D,Tr=new D,Br=new ye,Po=new ye,Md=new De,ka=new D,Lo=new D,Ga=new D,uf=new ye,kc=new ye,ff=new ye,xi=class extends Et{constructor(e=new oi){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zs(t,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new gs(n,3,0,!1)),br.setAttribute("uv",new gs(n,2,3,!1))}this.geometry=br,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ir.setFromMatrixScale(this.matrixWorld),Md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Tr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Qa(ka.set(-.5,-.5,0),Tr,o,Ir,i,r),Qa(Lo.set(.5,-.5,0),Tr,o,Ir,i,r),Qa(Ga.set(.5,.5,0),Tr,o,Ir,i,r),uf.set(0,0),kc.set(1,0),ff.set(1,1);let a=e.ray.intersectTriangle(ka,Lo,Ga,!1,Do);if(a===null&&(Qa(Lo.set(-.5,.5,0),Tr,o,Ir,i,r),kc.set(0,1),a=e.ray.intersectTriangle(ka,Ga,Lo,!1,Do),a===null))return;let l=e.ray.origin.distanceTo(Do);l<e.near||l>e.far||t.push({distance:l,point:Do.clone(),uv:ki.getInterpolation(Do,ka,Lo,Ga,uf,kc,ff,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Qa(s,e,t,n,i,r){Br.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Po.x=r*Br.x-i*Br.y,Po.y=i*Br.x+r*Br.y):Po.copy(Br),s.copy(e),s.x+=Po.x,s.y+=Po.y,s.applyMatrix4(Md)}var Ui=new D,Gc=new D,za=new D,Va=new D,Vs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gc.copy(e).add(t).multiplyScalar(.5),za.copy(t).sub(e).normalize(),Va.copy(this.origin).sub(Gc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(za),a=Va.dot(this.direction),l=-Va.dot(za),c=Va.lengthSq(),h=Math.abs(1-o*o),u,f,A,d;if(h>0)if(u=o*l-a,f=o*a-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let g=1/h;u*=g,f*=g,A=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),A=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),A=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),A=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),A=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),A=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),A=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Gc).addScaledVector(za,f),A}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),i=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,A=e.z-o.z,d=t.x-o.x,g=t.y-o.y,p=t.z-o.z,m=n.x-o.x,v=n.y-o.y,S=n.z-o.z,_=Math.abs(l),M=Math.abs(c),E=Math.abs(h),x,y,B,b,R,F,O,I,z,G,U,Z;if(_>=M&&_>=E?(B=l,F=u,z=d,Z=m,l>=0?(x=c,y=h,b=f,R=A,O=g,I=p,G=v,U=S):(x=h,y=c,b=A,R=f,O=p,I=g,G=S,U=v)):M>=E?(B=c,F=f,z=g,Z=v,c>=0?(x=h,y=l,b=A,R=u,O=p,I=d,G=S,U=m):(x=l,y=h,b=u,R=A,O=d,I=p,G=m,U=S)):(B=h,F=A,z=p,Z=S,h>=0?(x=l,y=c,b=u,R=f,O=d,I=g,G=m,U=v):(x=c,y=l,b=f,R=u,O=g,I=d,G=v,U=m)),B===0)return null;let k=x/B,Y=y/B,H=1/B,K=b-k*F,re=R-Y*F,W=O-k*z,ie=I-Y*z,he=G-k*Z,we=U-Y*Z,te=he*ie-we*W,Ie=K*we-re*he,Ae=W*re-ie*K;if(i){if(te<0||Ie<0||Ae<0)return null}else if((te<0||Ie<0||Ae<0)&&(te>0||Ie>0||Ae>0))return null;let Be=te+Ie+Ae;if(Be===0)return null;let je=H*(te*F+Ie*z+Ae*Z);return(Be>0?je<0:je>0)?null:this.at(je/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},df=new De,Ns=new Vs,Ha=new vn,pf=new D,Wa=new D,Ka=new D,Xa=new D,Qc=new D,qa=new D,Af=new D,Ya=new D,dt=class extends Et{constructor(e=new nt,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){qa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Qc.fromBufferAttribute(u,e),o?qa.addScaledVector(Qc,h):qa.addScaledVector(Qc.sub(t),h))}t.add(qa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(Ha.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Ha,pf)===null||Ns.origin.distanceToSquared(pf)>(e.far-e.near)**2))&&(df.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(df),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,A=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let p=f[d],m=o[p.materialIndex],v=Math.max(p.start,A.start),S=Math.min(a.count,Math.min(p.start+p.count,A.start+A.count));for(let _=v,M=S;_<M;_+=3){let E=a.getX(_),x=a.getX(_+1),y=a.getX(_+2);i=Ja(this,m,e,n,c,h,u,E,x,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let d=Math.max(0,A.start),g=Math.min(a.count,A.start+A.count);for(let p=d,m=g;p<m;p+=3){let v=a.getX(p),S=a.getX(p+1),_=a.getX(p+2);i=Ja(this,o,e,n,c,h,u,v,S,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,g=f.length;d<g;d++){let p=f[d],m=o[p.materialIndex],v=Math.max(p.start,A.start),S=Math.min(l.count,Math.min(p.start+p.count,A.start+A.count));for(let _=v,M=S;_<M;_+=3){let E=_,x=_+1,y=_+2;i=Ja(this,m,e,n,c,h,u,E,x,y),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let d=Math.max(0,A.start),g=Math.min(l.count,A.start+A.count);for(let p=d,m=g;p<m;p+=3){let v=p,S=p+1,_=p+2;i=Ja(this,o,e,n,c,h,u,v,S,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Hm(s,e,t,n,i,r,o,a){let l;if(e.side===mn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===yi,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ya);return c<t.near||c>t.far?null:{distance:c,point:Ya.clone(),object:s}}function Ja(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Wa),s.getVertexPosition(l,Ka),s.getVertexPosition(c,Xa);let h=Hm(s,e,t,n,Wa,Ka,Xa,Af);if(h){let u=new D;ki.getBarycoord(Af,Wa,Ka,Xa,u),i&&(h.uv=ki.getInterpolatedAttribute(i,a,l,c,u,new ye)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,u,new ye)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};ki.getNormal(Wa,Ka,Xa,f.normal),h.face=f,h.barycoord=u}return h}var Fo=new ot,mf=new ot,gf=new ot,Wm=new ot,xf=new De,Za=new D,zc=new vn,vf=new De,Vc=new Vs,Hs=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xc,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(i),e.ray.intersectsSphere(zc)!==!1&&(vf.copy(i).invert(),Vc.copy(e.ray).applyMatrix4(vf),!(this.boundingBox!==null&&Vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;mf.fromBufferAttribute(i.attributes.skinIndex,e),gf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Fo.copy(t),t.set(0,0,0,0)):(Fo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Fo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=gf.getComponent(r);if(o!==0){let a=mf.getComponent(r);xf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Wm.copy(Fo).applyMatrix4(xf),o)}}return t.isVector4&&(t.w=Fo.w),t.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yn=class extends zt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ut,h=Ut,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_f=new De,Km=new De,Xo=class s{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Km;_f.multiplyMatrices(a,t[r]),_f.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Yn(t,e,e,Kt,en);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Oe("Skeleton: No bone found with UUID:",r),o=new Kr),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Vi=class extends Ke{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new De,yf=new De,ja=[],Sf=new bn,Xm=new De,No=new dt,Uo=new vn,ln=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Sf.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Uo.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),e.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Rr),yf.multiplyMatrices(n,Rr),No.matrixWorld=yf,No.raycast(e,ja);for(let o=0,a=ja.length;o<a;o++){let l=ja[o];l.instanceId=r,l.object=this,t.push(l)}ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yn(new Float32Array(i*this.count),i,this.count,Mi,en));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Us=new vn,qm=new ye(.5,.5),$a=new D,Jn=class{constructor(e=new ri,t=new ri,n=new ri,i=new ri,r=new ri,o=new ri){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],A=r[7],d=r[8],g=r[9],p=r[10],m=r[11],v=r[12],S=r[13],_=r[14],M=r[15];if(i[0].setComponents(c-o,A-h,m-d,M-v).normalize(),i[1].setComponents(c+o,A+h,m+d,M+v).normalize(),i[2].setComponents(c+a,A+u,m+g,M+S).normalize(),i[3].setComponents(c-a,A-u,m-g,M-S).normalize(),n)i[4].setComponents(l,f,p,_).normalize(),i[5].setComponents(c-l,A-f,m-p,M-_).normalize();else if(i[4].setComponents(c-l,A-f,m-p,M-_).normalize(),t===qn)i[5].setComponents(c+l,A+f,m+p,M+_).normalize();else if(t===kr)i[5].setComponents(l,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=qm.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if($a.x=i.normal.x>0?e.max.x:e.min.x,$a.y=i.normal.y>0?e.max.y:e.min.y,$a.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mf=new De,gl=class s{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Jn),n[i].setFromProjectionMatrix(Mf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Jn),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Xr=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xl=new D,vl=new D,Ef=new De,Oo=new Vs,el=new vn,Hc=new D,Cf=new D,Ws=class extends Et{constructor(e=new nt,t=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)xl.fromBufferAttribute(t,i-1),vl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=xl.distanceTo(vl);e.setAttribute("lineDistance",new tt(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(i),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;Ef.copy(i).invert(),Oo.copy(e.ray).applyMatrix4(Ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let A=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=A,p=d-1;g<p;g+=c){let m=h.getX(g),v=h.getX(g+1),S=tl(this,e,Oo,l,m,v,g);S&&t.push(S)}if(this.isLineLoop){let g=h.getX(d-1),p=h.getX(A),m=tl(this,e,Oo,l,g,p,d-1);m&&t.push(m)}}else{let A=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=A,p=d-1;g<p;g+=c){let m=tl(this,e,Oo,l,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=tl(this,e,Oo,l,d-1,A,d-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tl(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(xl.fromBufferAttribute(a,i),vl.fromBufferAttribute(a,r),t.distanceSqToSegment(xl,vl,Hc,Cf)>n)return;Hc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Hc);if(!(c<e.near||c>e.far))return{distance:c,point:Cf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var wf=new D,bf=new D,Hi=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)wf.fromBufferAttribute(t,i),bf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+wf.distanceTo(bf);e.setAttribute("lineDistance",new tt(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qo=class extends Ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qr=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},If=new De,jc=new Vs,nl=new vn,il=new D,_n=class extends Et{constructor(e=new nt,t=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(i),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;If.copy(i).invert(),jc.copy(e.ray).applyMatrix4(If);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),A=Math.min(c.count,o.start+o.count);for(let d=f,g=A;d<g;d++){let p=c.getX(d);il.fromBufferAttribute(u,p),Tf(il,p,l,i,e,t,this)}}else{let f=Math.max(0,o.start),A=Math.min(u.count,o.start+o.count);for(let d=f,g=A;d<g;d++)il.fromBufferAttribute(u,d),Tf(il,d,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tf(s,e,t,n,i,r,o){let a=jc.distanceSqToPoint(s);if(a<t){let l=new D;jc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xs=class extends zt{constructor(e=[],t,n,i,r,o,a,l,c,h,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Yo=class extends xs{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=On,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yr=class extends xs{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Ss),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Jo=class extends zt{constructor(e=[],t=Ss,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$t=class extends zt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends zt{constructor(e,t,n=zn,i,r,o,a=Ut,l=Ut,c,h=Qi,u=1){if(h!==Qi&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zo=class extends ai{constructor(e,t=zn,n=Ss,i,r,o=Ut,a=Ut,l,c=Qi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},jo=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vs=class s extends nt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,A=0;d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,i,o,2),d("x","z","y",1,-1,e,n,-t,i,o,3),d("x","y","z",1,-1,e,t,n,i,r,4),d("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function d(g,p,m,v,S,_,M,E,x,y,B){let b=_/x,R=M/y,F=_/2,O=M/2,I=E/2,z=x+1,G=y+1,U=0,Z=0,k=new D;for(let Y=0;Y<G;Y++){let H=Y*R-O;for(let K=0;K<z;K++){let re=K*b-F;k[g]=re*v,k[p]=H*S,k[m]=I,c.push(k.x,k.y,k.z),k[g]=0,k[p]=0,k[m]=E>0?1:-1,h.push(k.x,k.y,k.z),u.push(K/x),u.push(1-Y/y),U+=1}}for(let Y=0;Y<y;Y++)for(let H=0;H<x;H++){let K=f+H+z*Y,re=f+H+z*(Y+1),W=f+(H+1)+z*(Y+1),ie=f+(H+1)+z*Y;l.push(K,re,ie),l.push(re,W,ie),Z+=6}a.addGroup(A,Z,B),A+=Z,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wi=class s extends nt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],A=[],d=0,g=[],p=n/2,m=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(A,2));function v(){let _=new D,M=new D,E=0,x=(t-e)/n;for(let y=0;y<=r;y++){let B=[],b=y/r,R=b*(t-e)+e;for(let F=0;F<=i;F++){let O=F/i,I=O*l+a,z=Math.sin(I),G=Math.cos(I);M.x=R*z,M.y=-b*n+p,M.z=R*G,u.push(M.x,M.y,M.z),_.set(z,x,G).normalize(),f.push(_.x,_.y,_.z),A.push(O,1-b),B.push(d++)}g.push(B)}for(let y=0;y<i;y++)for(let B=0;B<r;B++){let b=g[B][y],R=g[B+1][y],F=g[B+1][y+1],O=g[B][y+1];(e>0||B!==0)&&(h.push(b,R,O),E+=3),(t>0||B!==r-1)&&(h.push(R,F,O),E+=3)}c.addGroup(m,E,0),m+=E}function S(_){let M=d,E=new ye,x=new D,y=0,B=_===!0?e:t,b=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,p*b,0),f.push(0,b,0),A.push(.5,.5),d++;let R=d;for(let F=0;F<=i;F++){let I=F/i*l+a,z=Math.cos(I),G=Math.sin(I);x.x=B*G,x.y=p*b,x.z=B*z,u.push(x.x,x.y,x.z),f.push(0,b,0),E.x=z*.5+.5,E.y=G*.5*b+.5,A.push(E.x,E.y),d++}for(let F=0;F<i;F++){let O=M+F,I=R+F;_===!0?h.push(I,I+1,O):h.push(I+1,I,O),y+=3}c.addGroup(m,y,_===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$o=class s extends Wi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qn=class s extends nt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,A=[],d=[],g=[],p=[];for(let m=0;m<h;m++){let v=m*f-o;for(let S=0;S<c;S++){let _=S*u-r;d.push(_,-v,0),g.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let S=v+c*m,_=v+c*(m+1),M=v+1+c*(m+1),E=v+1+c*m;A.push(S,_,E),A.push(_,M,E)}this.setIndex(A),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ks=class s extends nt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,A=[],d=[],g=[],p=[];for(let m=0;m<=n;m++){let v=[],S=m/n,_=o+S*a,M=e*Math.cos(_),E=Math.sqrt(e*e-M*M),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let B=y/t,b=i+B*r;u.x=-E*Math.cos(b),u.y=M,u.z=E*Math.sin(b),d.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),p.push(B+x,1-S),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let S=h[m][v+1],_=h[m][v],M=h[m+1][v],E=h[m+1][v+1];(m!==0||o>0)&&A.push(S,_,E),(m!==n-1||l<Math.PI)&&A.push(_,M,E)}this.setIndex(A),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ar(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Bf(i))i.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Bf(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function yn(s){let e={};for(let t=0;t<s.length;t++){let n=ar(s[t]);for(let i in n)e[i]=n[i]}return e}function Bf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ym(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ch(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Vn={clone:ar,merge:yn},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=Zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=Ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(i.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(i.value);break;case"m4":this.uniforms[n].value=new De().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jr=class extends ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},It=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _l=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function As(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ko(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function jm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Rf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function $m(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var vi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends vi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jc:r=e,a=2*t-n;break;case Zc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:o=e,l=2*n-t;break;case Zc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,A=this._weightNext,d=(n-t)/(i-t),g=d*d,p=g*d,m=-f*p+2*f*g-f*d,v=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*d+1,S=(-1-A)*p+(1.5+A)*g+.5*d,_=A*p-A*g;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+v*o[c+M]+S*o[l+M]+_*o[u+M];return r}},Ml=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},El=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Cl=class extends vi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(i-t),g=1-d;for(let p=0;p!==a;++p)r[p]=o[c+p]*g+o[l+p]*d;return r}let f=a*2,A=e-1;for(let d=0;d!==a;++d){let g=o[c+d],p=o[l+d],m=A*f+d*2,v=u[m],S=u[m+1],_=e*f+d*2,M=h[_],E=h[_+1],x=t0(n,t,v,M,i);r[d]=Ed(x,g,S,E,p)}return r}};function Ed(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function e0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function t0(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Ed(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=e0(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ko(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ks:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ko(this.settings)&&(Df(this.settings.inTangents,e),Df(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ko(this.settings)&&(Pf(this.settings.inTangents,e),Pf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&fm(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ol,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,A=u+n;for(let d=0;d!==n;++d){let g=t[u+d];if(g!==t[f+d]||g!==t[A+d]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let A=0;A!==n;++A)t[f+A]=t[u+A]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ko(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Df(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Pf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Gs;var Ki=class extends Dn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=ks;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};ea.prototype.ValueTypeName="color";var Xi=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};Xi.prototype.ValueTypeName="number";var wl=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},qi=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=ks;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};_s.prototype.ValueTypeName="vector";var ta=class{constructor(e="",t=-1,n=[],i=cd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(i0(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Dn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=jm(l);l=Rf(l,1,h),c=Rf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Xi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function n0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xi;case"vector":case"vector2":case"vector3":case"vector4":return _s;case"color":return ea;case"quaternion":return qi;case"bool":case"boolean":return Ki;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function i0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=n0(s.type);if(s.times===void 0){let n=[],i=[];$m(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ko(s.settings)&&(t.settings={inTangents:As(s.settings.inTangents,Float32Array),outTangents:As(s.settings.outTangents,Float32Array)}),t}var mi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Lf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Lf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Lf(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var bl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let A=c[u],d=c[u+1];if(A.global&&(A.lastIndex=0),A.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cd=new bl,Zn=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},$c=class extends Error{constructor(e,t){super(e),this.response=t}},_i=class extends Zn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=mi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:i});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Oi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),A=f?parseInt(f):0,d=A!==0,g=0,p=new ReadableStream({start(m){v();function v(){u.read().then(({done:S,value:_})=>{if(S)m.close();else{g+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:g,total:A});for(let E=0,x=h.length;E<x;E++){let y=h[E];y.onProgress&&y.onProgress(M)}m.enqueue(_),v()}},S=>{m.error(S)})}}});return new Response(p)}else throw new $c(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,A=new TextDecoder(f);return c.arrayBuffer().then(d=>A.decode(d))}}}).then(c=>{mi.add(`file:${e}`,c);let h=Oi[e];delete Oi[e];for(let u=0,f=h.length;u<f;u++){let A=h[u];A.onLoad&&A.onLoad(c)}}).catch(c=>{let h=Oi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Oi[e];for(let u=0,f=h.length;u<f;u++){let A=h[u];A.onError&&A.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Dr=new WeakMap,Il=class extends Zn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Dr.get(o);u===void 0&&(u=[],Dr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Gr("img");function l(){h(),t&&t(this);let u=Dr.get(this)||[];for(let f=0;f<u.length;f++){let A=u[f];A.onLoad&&A.onLoad(this)}Dr.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),mi.remove(`image:${e}`);let f=Dr.get(this)||[];for(let A=0;A<f.length;A++){let d=f[A];d.onError&&d.onError(u)}Dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),mi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var li=class extends Zn{constructor(e){super(e)}load(e,t,n,i){let r=new zt,o=new Il(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Xs=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},na=class extends Xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wc=new De,Ff=new D,Nf=new D,Zr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Xe,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ff),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===kr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sl=new D,rl=new pn,Ai=new D,ia=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sl,rl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sl,rl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new D,Uf=new ye,Of=new ye,qt=class extends ia{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Uf,Of),t.subVectors(Of,Uf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Go*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eh=class extends Zr{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Qs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},qs=class extends Xs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},th=class extends Zr{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},Ys=class extends Xs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ji=class extends ia{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nh=class extends Zr{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Kc=new WeakMap,sa=class extends Zn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=mi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Kc.has(o)===!0?(i&&i(Kc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return mi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Kc.set(l,c),mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});mi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=-90,Lr=1,jr=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qt(Pr,Lr,e,t);i.layers=this.layers,this.add(i);let r=new qt(Pr,Lr,e,t);r.layers=this.layers,this.add(r);let o=new qt(Pr,Lr,e,t);o.layers=this.layers,this.add(o);let a=new qt(Pr,Lr,e,t);a.layers=this.layers,this.add(a);let l=new qt(Pr,Lr,e,t);l.layers=this.layers,this.add(l);let c=new qt(Pr,Lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,A),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Tl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ra=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=s0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function s0(){this._document.hidden===!1&&this.reset()}var wh="\\[\\]\\.:\\/",r0=new RegExp("["+wh+"]","g"),bh="[^"+wh+"]",o0="[^"+wh.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",bh),l0=/(WCOD+)?/.source.replace("WCOD",o0),c0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),h0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),u0=new RegExp("^"+a0+l0+c0+h0+"$"),f0=["material","materials","bones","map"],ih=class{constructor(e,t,n){let i=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(e){let t=u0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);f0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=ih;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jy=new Float32Array(1);var Ph=class Ph{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Ph.prototype.isMatrix2=!0;var sh=Ph;function Ih(s,e,t,n){let i=d0(n);switch(t){case ph:return s*e;case Mi:return s*e/i.components*i.byteLength;case Nl:return s*e/i.components*i.byteLength;case Pn:return s*e*2/i.components*i.byteLength;case Ul:return s*e*2/i.components*i.byteLength;case tr:return s*e*3/i.components*i.byteLength;case Kt:return s*e*4/i.components*i.byteLength;case Ol:return s*e*4/i.components*i.byteLength;case Ms:case ts:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fa:case ns:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kl:case nr:return Math.max(s,16)*Math.max(e,8)/4;case oo:case Es:return Math.max(s,8)*Math.max(e,8)/2;case ao:case ir:case lo:case co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case sr:case rr:case ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case is:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Cs:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ws:case jl:case uo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case fo:case po:return Math.ceil(s/4)*Math.ceil(e/4)*8;case or:case Ao:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d0(s){switch(s){case Xe:case fh:return{byteLength:1,components:1};case $i:case dh:case Ct:return{byteLength:2,components:1};case Ll:case Fl:return{byteLength:2,components:4};case zn:case Pl:case en:return{byteLength:4,components:1};case so:case ro:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xd(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function A0(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let A;if(c instanceof Float32Array)A=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)A=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?A=s.HALF_FLOAT:A=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)A=s.SHORT;else if(c instanceof Uint32Array)A=s.UNSIGNED_INT;else if(c instanceof Int32Array)A=s.INT;else if(c instanceof Int8Array)A=s.BYTE;else if(c instanceof Uint8Array)A=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)A=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:A,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((A,d)=>A.start-d.start);let f=0;for(let A=1;A<u.length;A++){let d=u[f],g=u[A];g.start<=d.start+d.count+1?d.count=Math.max(d.count,g.start+g.count-d.start):(++f,u[f]=g)}u.length=f+1;for(let A=0,d=u.length;A<d;A++){let g=u[A];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var m0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
}`,P1=`#define MATCAP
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
}`,L1=`#define MATCAP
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
}`,at={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:x0,alphamap_pars_fragment:v0,alphatest_fragment:_0,alphatest_pars_fragment:y0,aomap_fragment:S0,aomap_pars_fragment:M0,batching_pars_vertex:E0,batching_vertex:C0,begin_vertex:w0,beginnormal_vertex:b0,bsdfs:I0,iridescence_fragment:T0,bumpmap_pars_fragment:B0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:D0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:F0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:O0,common:k0,defaultnormal_vertex:G0,displacementmap_pars_vertex:Q0,displacementmap_vertex:z0,emissivemap_fragment:V0,emissivemap_pars_fragment:H0,colorspace_fragment:W0,colorspace_pars_fragment:K0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:ag,envmap_vertex:Z0,fog_vertex:j0,fog_pars_vertex:$0,fog_fragment:eg,fog_pars_fragment:tg,gradientmap_pars_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:og,lights_toon_fragment:lg,lights_toon_pars_fragment:cg,lights_phong_fragment:hg,lights_phong_pars_fragment:ug,lights_physical_fragment:fg,lights_physical_pars_fragment:dg,lights_fragment_begin:pg,lights_fragment_maps:Ag,lights_fragment_end:mg,lightprobes_pars_fragment:gg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:yg,map_fragment:Sg,map_pars_fragment:Mg,map_particle_fragment:Eg,map_particle_pars_fragment:Cg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:bg,morphinstance_vertex:Ig,morphcolor_vertex:Tg,morphnormal_vertex:Bg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Dg,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Fg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:zg,opaque_fragment:Vg,packing:Hg,premultiplied_alpha_fragment:Wg,project_vertex:Kg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:jg,shadowmap_vertex:$g,shadowmask_pars_fragment:e1,skinbase_vertex:t1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:s1,specularmap_fragment:r1,specularmap_pars_fragment:o1,tonemapping_fragment:a1,tonemapping_pars_fragment:l1,transmission_fragment:c1,transmission_pars_fragment:h1,uv_pars_fragment:u1,uv_pars_vertex:f1,uv_vertex:d1,worldpos_vertex:p1,background_vert:A1,background_frag:m1,backgroundCube_vert:g1,backgroundCube_frag:x1,cube_vert:v1,cube_frag:_1,depth_vert:y1,depth_frag:S1,distance_vert:M1,distance_frag:E1,equirect_vert:C1,equirect_frag:w1,linedashed_vert:b1,linedashed_frag:I1,meshbasic_vert:T1,meshbasic_frag:B1,meshlambert_vert:R1,meshlambert_frag:D1,meshmatcap_vert:P1,meshmatcap_frag:L1,meshnormal_vert:F1,meshnormal_frag:N1,meshphong_vert:U1,meshphong_frag:O1,meshphysical_vert:k1,meshphysical_frag:G1,meshtoon_vert:Q1,meshtoon_frag:z1,points_vert:V1,points_frag:H1,shadow_vert:W1,shadow_frag:K1,sprite_vert:X1,sprite_frag:q1},be={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},wi={basic:{uniforms:yn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:yn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:yn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:yn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:yn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new xe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:yn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:yn([be.points,be.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:yn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:yn([be.common,be.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:yn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:yn([be.sprite,be.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:yn([be.common,be.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:yn([be.lights,be.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};wi.physical={uniforms:yn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var nc={r:0,b:0,g:0},Y1=new De,qd=new Ze;qd.set(-1,0,0,0,1,0,0,0,1);function J1(s,e,t,n,i,r){let o=new xe(0),a=i===!0?0:1,l,c,h=null,u=0,f=null;function A(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let _=v.backgroundBlurriness>0;S=e.get(S,_)}return S}function d(v){let S=!1,_=A(v);_===null?p(o,a):_&&_.isColor&&(p(_,1),S=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,S){let _=A(S);_&&_.isCubeTexture?(c===void 0&&(c=new dt(new vs(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:ar(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qd),c.material.toneMapped=st.getTransfer(_.colorSpace)!==Mt,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new dt(new Qn(2,2),new ht({name:"BackgroundMaterial",uniforms:ar(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=st.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,S){v.getRGB(nc,Ch(s)),t.buffers.color.setClear(nc.r,nc.g,nc.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:d,addToRenderList:g,dispose:m}}function Z1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(R,F,O,I,z){let G=!1,U=u(R,I,O,F);r!==U&&(r=U,c(r.object)),G=A(R,I,O,z),G&&d(R,I,O,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(R,F,O,I),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function u(R,F,O,I){let z=I.wireframe===!0,G=n[F.id];G===void 0&&(G={},n[F.id]=G);let U=R.isInstancedMesh===!0?R.id:0,Z=G[U];Z===void 0&&(Z={},G[U]=Z);let k=Z[O.id];k===void 0&&(k={},Z[O.id]=k);let Y=k[z];return Y===void 0&&(Y=f(l()),k[z]=Y),Y}function f(R){let F=[],O=[],I=[];for(let z=0;z<t;z++)F[z]=0,O[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:I,object:R,attributes:{},index:null}}function A(R,F,O,I){let z=r.attributes,G=F.attributes,U=0,Z=O.getAttributes();for(let k in Z)if(Z[k].location>=0){let H=z[k],K=G[k];if(K===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),H===void 0||H.attribute!==K||K&&H.data!==K.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function d(R,F,O,I){let z={},G=F.attributes,U=0,Z=O.getAttributes();for(let k in Z)if(Z[k].location>=0){let H=G[k];H===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(H=R.instanceColor));let K={};K.attribute=H,H&&H.data&&(K.data=H.data),z[k]=K,U++}r.attributes=z,r.attributesNum=U,r.index=I}function g(){let R=r.newAttributes;for(let F=0,O=R.length;F<O;F++)R[F]=0}function p(R){m(R,0)}function m(R,F){let O=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;O[R]=1,I[R]===0&&(s.enableVertexAttribArray(R),I[R]=1),z[R]!==F&&(s.vertexAttribDivisor(R,F),z[R]=F)}function v(){let R=r.newAttributes,F=r.enabledAttributes;for(let O=0,I=F.length;O<I;O++)F[O]!==R[O]&&(s.disableVertexAttribArray(O),F[O]=0)}function S(R,F,O,I,z,G,U){U===!0?s.vertexAttribIPointer(R,F,O,z,G):s.vertexAttribPointer(R,F,O,I,z,G)}function _(R,F,O,I){g();let z=I.attributes,G=O.getAttributes(),U=F.defaultAttributeValues;for(let Z in G){let k=G[Z];if(k.location>=0){let Y=z[Z];if(Y===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){let H=Y.normalized,K=Y.itemSize,re=e.get(Y);if(re===void 0)continue;let W=re.buffer,ie=re.type,he=re.bytesPerElement,we=ie===s.INT||ie===s.UNSIGNED_INT||Y.gpuType===Pl;if(Y.isInterleavedBufferAttribute){let te=Y.data,Ie=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Ae=Y.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let Be=0;Be<k.locationSize;Be++)m(k.location+Be,te.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Be=0;Be<k.locationSize;Be++)p(k.location+Be);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Be=0;Be<k.locationSize;Be++)S(k.location+Be,K/k.locationSize,ie,H,Ie*he,(Ae+K/k.locationSize*Be)*he,we)}else{if(Y.isInstancedBufferAttribute){for(let te=0;te<k.locationSize;te++)m(k.location+te,Y.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let te=0;te<k.locationSize;te++)p(k.location+te);s.bindBuffer(s.ARRAY_BUFFER,W);for(let te=0;te<k.locationSize;te++)S(k.location+te,K/k.locationSize,ie,H,K*he,K/k.locationSize*te*he,we)}}else if(U!==void 0){let H=U[Z];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(k.location,H);break;case 3:s.vertexAttrib3fv(k.location,H);break;case 4:s.vertexAttrib4fv(k.location,H);break;default:s.vertexAttrib1fv(k.location,H)}}}}v()}function M(){B();for(let R in n){let F=n[R];for(let O in F){let I=F[O];for(let z in I){let G=I[z];for(let U in G)h(G[U].object),delete G[U];delete I[z]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let F=n[R.id];for(let O in F){let I=F[O];for(let z in I){let G=I[z];for(let U in G)h(G[U].object),delete G[U];delete I[z]}}delete n[R.id]}function x(R){for(let F in n){let O=n[F];for(let I in O){let z=O[I];if(z[R.id]===void 0)continue;let G=z[R.id];for(let U in G)h(G[U].object),delete G[U];delete z[R.id]}}}function y(R){for(let F in n){let O=n[F],I=R.isInstancedMesh===!0?R.id:0,z=O[I];if(z!==void 0){for(let G in z){let U=z[G];for(let Z in U)h(U[Z].object),delete U[Z];delete z[G]}delete O[I],Object.keys(O).length===0&&delete n[F]}}}function B(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:B,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function j1(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let A=0;A<h;A++)f+=c[A];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Kt&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===Ct&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Xe&&x!==en&&!y&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let A=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:A,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:M,samples:E}}function ex(s){let e=this,t=null,n=0,i=!1,r=!1,o=new ri,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let A=u.length!==0||f||n!==0||i;return i=f,n=u.length,A},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,A){let d=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||d===null||d.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,S=v*4,_=m.clippingState||null;l.value=_,_=h(d,f,S,A);for(let M=0;M!==S;++M)_[M]=t[M];m.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,A,d){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,d!==!0||p===null){let m=A+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,_=A;S!==g;++S,_+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}var ma=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Jo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vs(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ji});r.uniforms.tEquirect.value=t;let o=new dt(i,r),a=t.minFilter;return t.minFilter===hn&&(t.minFilter=yt),new jr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},wd=256,tx=3,nx=20,Yd=256,Jd=16,ix=3,sx=new D,rx=new xe,xo=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jr(1,10,null),this._boxMesh=new dt(new vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=sx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,A=l.autoClearDepth,d=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(rx));let p=new jr(n,i,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=A,l.autoClearStencil=d,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wd,Sh(e))}_fromTexture(e,t){e.mapping===Ss||e.mapping===to?this._setSize(e.image.length===0?wd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bd(e,!1,!1),n=Math.log2(e)-tx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ss||e.mapping===to?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Id()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ox(),this._integrationMaterial=ax());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jd);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-ix)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Yd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function bd(s,e,t){return new ma(s,{minFilter:hn,generateMipmaps:e,type:Ct,colorSpace:dn,depthBuffer:t})}function ga(s,e,t){return new ht({name:s,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:mn,blending:ji,depthTest:!1,depthWrite:!1})}function ox(){return ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function ax(){return ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jd}},`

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
	`)}function lx(){return ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Id(){return ga("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Td(){return ga("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,A=!1){return f==null?null:A?o(f):r(f)}function r(f){if(f&&f.isTexture){let A=f.mapping;if(A===Rl||A===Dl)if(e.has(f)){let d=e.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let g=new ma(d.height);return g.fromEquirectangularTexture(s,f),e.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let A=f.mapping,d=A===Rl||A===Dl,g=A===Ss||A===to;if(d||g){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new xo(s)),p=d?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return d&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new xo(s)),p=d?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,A){return A===Rl?f.mapping=Ss:A===Dl&&(f.mapping=to),f}function l(f){let A=0,d=6;for(let g=0;g<d;g++)f[g]!==void 0&&A++;return A===d}function c(f){let A=f.target;A.removeEventListener("dispose",c);let d=e.get(A);d!==void 0&&(e.delete(A),d.dispose())}function h(f){let A=f.target;A.removeEventListener("dispose",h);let d=t.get(A);d!==void 0&&(t.delete(A),d.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function hx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Os("WebGLRenderer: "+n+" extension not supported."),i}}}function ux(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(d=>delete i[d]);function a(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete i[d.id],o.unregister(d);let g=r.get(d);g&&(e.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function h(d){let g=d.attributes;for(let p in g)e.update(g[p],s.ARRAY_BUFFER)}function u(d){let g=d.index,p=d.attributes.position,m=0;if(p===void 0)return;let v=g!==null?g.array.length:p.array.length/3-1,S=p.count>=65535?Ko:Wo,_=new S(Math.ceil(v/3)*6,1),M=_.array;if(g!==null){let x=g.array;m=g.version;for(let y=0,B=0;y<v;y+=3){let b=x[y+0],R=x[y+1],F=x[y+2];M[B++]=b,M[B++]=R,M[B++]=R,M[B++]=F,M[B++]=F,M[B++]=b}}else{m=p.version;for(let x=0,y=0;x<v;x+=3){let B=x+0,b=x+1,R=x+2;M[y++]=B,M[y++]=b,M[y++]=b,M[y++]=R,M[y++]=R,M[y++]=B}}_.version=m;let E=r.get(d);E&&e.remove(E),r.set(d,_)}function f(d){let g=r.get(d);if(g){let p=d.index;p!==null&&g.version<p.version&&u(d)}else u(d);return r.get(d)}function A(){for(let d in i){let g=i[d].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:A}}function fx(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,A){A!==0&&(s.drawElementsInstanced(n,f,r,u*o,A),t.update(f,n,A))}function h(u,f,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,A);let g=0;for(let p=0;p<A;p++)g+=f[p];t.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function px(s,e,t){let n=new WeakMap,i=new ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let B=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let A=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;A===!0&&(S=1),d===!0&&(S=2),g===!0&&(S=3);let _=a.attributes.position.count*S,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*M*4*u),x=new ms(E,_,M,u);x.type=en,x.needsUpdate=!0;let y=S*4;for(let b=0;b<u;b++){let R=p[b],F=m[b],O=v[b],I=_*M*4*b;for(let z=0;z<R.count;z++){let G=z*y;A===!0&&(i.fromBufferAttribute(R,z),E[I+G+0]=i.x,E[I+G+1]=i.y,E[I+G+2]=i.z,E[I+G+3]=0),d===!0&&(i.fromBufferAttribute(F,z),E[I+G+4]=i.x,E[I+G+5]=i.y,E[I+G+6]=i.z,E[I+G+7]=0),g===!0&&(i.fromBufferAttribute(O,z),E[I+G+8]=i.x,E[I+G+9]=i.y,E[I+G+10]=i.z,E[I+G+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:x,size:new ye(_,M)},n.set(a,f),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let A=0;for(let g=0;g<c.length;g++)A+=c[g];let d=a.morphTargetsRelative?1:1-A;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ax(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let A=c.skeleton;r.get(A)!==h&&(A.update(),r.set(A,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var mx={[oa]:"LINEAR_TONE_MAPPING",[aa]:"REINHARD_TONE_MAPPING",[la]:"CINEON_TONE_MAPPING",[js]:"ACES_FILMIC_TONE_MAPPING",[ha]:"AGX_TONE_MAPPING",[ua]:"NEUTRAL_TONE_MAPPING",[ca]:"CUSTOM_TONE_MAPPING"};function gx(s,e,t,n,i,r){let o=new Lt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new nt;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new Jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new dt(h,u),A=new Ji(-1,1,1,-1,0,1),d=null,g=null,p=!1,m,v=null,S=[],_=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),l!==null&&l.setSize(M,E);for(let x=0;x<S.length;x++){let y=S[x];y.setSize&&y.setSize(M,E)}},this.setEffects=function(M){S=M,_=S.length>0&&S[0].isRenderPass===!0;let E=o.width,x=o.height;S.length>0&&a===null&&(a=new Lt(E,x,{type:Ct,depthBuffer:!1,stencilBuffer:!1}),l=new Lt(E,x,{type:Ct,depthBuffer:!1,stencilBuffer:!1}));let y=i===!0&&S.some(B=>B.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new ai(E,x),r===!0&&(c.format=es,c.type=er)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let B=0;B<S.length;B++){let b=S[B];b.setSize&&b.setSize(E,x),y&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(M,E){if(p||M.toneMapping===Si&&S.length===0)return!1;if(v=E,E!==null){let x=E.width,y=E.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return _===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Si,!0},this.hasRenderPass=function(){return _},this.end=function(M,E){M.toneMapping=m,p=!0;let x=o,y=a;for(let B=0;B<S.length;B++){let b=S[B];b.enabled!==!1&&(b.render(M,y,x,E),b.needsSwap!==!1&&(x=y,y=y===a?l:a))}if(d!==M.outputColorSpace||g!==M.toneMapping){d=M.outputColorSpace,g=M.toneMapping,u.defines={},st.getTransfer(d)===Mt&&(u.defines.SRGB_TRANSFER="");let B=mx[g];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(v),M.render(f,A),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Zd=new zt,jd=new ai(1,1),$d=new Zo(1),ep=new ms,tp=new Vr,np=new Jo,Bd=[],Rd=[],Dd=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function vo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Bd[i];if(r===void 0&&(r=new Float32Array(i),Bd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function tn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function nn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function rc(s,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function xx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function vx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2fv(this.addr,e),nn(t,e)}}function _x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;s.uniform3fv(this.addr,e),nn(t,e)}}function yx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4fv(this.addr,e),nn(t,e)}}function Sx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Ld.set(n),s.uniformMatrix2fv(this.addr,!1,Ld),nn(t,n)}}function Mx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Pd.set(n),s.uniformMatrix3fv(this.addr,!1,Pd),nn(t,n)}}function Ex(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Dd.set(n),s.uniformMatrix4fv(this.addr,!1,Dd),nn(t,n)}}function Cx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function wx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2iv(this.addr,e),nn(t,e)}}function bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3iv(this.addr,e),nn(t,e)}}function Ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4iv(this.addr,e),nn(t,e)}}function Tx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2uiv(this.addr,e),nn(t,e)}}function Rx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3uiv(this.addr,e),nn(t,e)}}function Dx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4uiv(this.addr,e),nn(t,e)}}function oc(s){return s.version===0&&(s.compareFunction=xh,s.needsUpdate=!0),s}function Px(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=oc(jd):r=Zd,t.setTexture2D(e||r,i)}function Lx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tp,i)}function Fx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=oc($d):r=np,t.setTextureCube(e||r,i)}function Nx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ep,i)}function Ux(s){switch(s){case 5126:return xx;case 35664:return vx;case 35665:return _x;case 35666:return yx;case 35674:return Sx;case 35675:return Mx;case 35676:return Ex;case 5124:case 35670:return Cx;case 35667:case 35671:return wx;case 35668:case 35672:return bx;case 35669:case 35673:return Ix;case 5125:return Tx;case 36294:return Bx;case 36295:return Rx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Nx}}function Ox(s,e){s.uniform1fv(this.addr,e)}function kx(s,e){let t=vo(e,this.size,2);s.uniform2fv(this.addr,t)}function Gx(s,e){let t=vo(e,this.size,3);s.uniform3fv(this.addr,t)}function Qx(s,e){let t=vo(e,this.size,4);s.uniform4fv(this.addr,t)}function zx(s,e){let t=vo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Vx(s,e){let t=vo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Hx(s,e){let t=vo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Wx(s,e){s.uniform1iv(this.addr,e)}function Kx(s,e){s.uniform2iv(this.addr,e)}function Xx(s,e){s.uniform3iv(this.addr,e)}function qx(s,e){s.uniform4iv(this.addr,e)}function Yx(s,e){s.uniform1uiv(this.addr,e)}function Jx(s,e){s.uniform2uiv(this.addr,e)}function Zx(s,e){s.uniform3uiv(this.addr,e)}function jx(s,e){s.uniform4uiv(this.addr,e)}function $x(s,e,t){let n=this.cache,i=e.length,r=rc(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=oc(jd):o=Zd;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function ev(s,e,t){let n=this.cache,i=e.length,r=rc(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||tp,r[o])}function tv(s,e,t){let n=this.cache,i=e.length,r=rc(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=oc($d):o=np;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function nv(s,e,t){let n=this.cache,i=e.length,r=rc(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ep,r[o])}function iv(s){switch(s){case 5126:return Ox;case 35664:return kx;case 35665:return Gx;case 35666:return Qx;case 35674:return zx;case 35675:return Vx;case 35676:return Hx;case 5124:case 35670:return Wx;case 35667:case 35671:return Kx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Jx;case 36295:return Zx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}var Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ux(t.type)}},Uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iv(t.type)}},Oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Fd(s,e){s.seq.push(e),s.map[e.id]=e}function sv(s,e,t){let n=s.name,i=n.length;for(Lh.lastIndex=0;;){let r=Lh.exec(n),o=Lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Fd(t,c===void 0?new Nh(a,s,e):new Uh(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Oh(a),Fd(t,u)),t=u}}}var go=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);sv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Nd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var rv=37297,ov=0;function av(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ud=new Ze;function lv(s){st._getMatrix(Ud,st.workingColorSpace,s);let e=`mat3( ${Ud.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case Or:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Od(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+av(s.getShaderSource(e),a)}else return r}function cv(s,e){let t=lv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[oa]:"Linear",[aa]:"Reinhard",[la]:"Cineon",[js]:"ACESFilmic",[ha]:"AgX",[ua]:"Neutral",[ca]:"Custom"};function uv(s,e){let t=hv[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new D;function fv(){st.getLuminanceCoefficients(ic);let s=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function pv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Av(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Aa(s){return s!==""}function kd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(s){return s.replace(mv,gv)}function gv(s,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kh(t)}var xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(s){return s.replace(xv,vv)}function vv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zd(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var _v={[Js]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function yv(s){return _v[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[to]:"ENVMAP_MODE_REFRACTION"};function Mv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ev={[hh]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function Cv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ev[s.combine]||"ENVMAP_BLENDING_NONE"}function wv(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=yv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Mv(t),u=Cv(t),f=dv(t),A=pv(r),d=i.createProgram(),g,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Aa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(g=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,A,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?at.tonemapping_pars_fragment:"",t.toneMapping!==Si?uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,cv("linearToOutputTexel",t.outputColorSpace),fv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),o=kh(o),o=kd(o,t),o=Gd(o,t),a=kh(a),a=kd(a,t),a=Gd(a,t),o=Qd(o),a=Qd(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+g+o,S=m+p+a,_=Nd(i,i.VERTEX_SHADER,v),M=Nd(i,i.FRAGMENT_SHADER,S);i.attachShader(d,_),i.attachShader(d,M),t.index0AttributeName!==void 0?i.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function E(b){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(d)||"",F=i.getShaderInfoLog(_)||"",O=i.getShaderInfoLog(M)||"",I=R.trim(),z=F.trim(),G=O.trim(),U=!0,Z=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,_,M);else{let k=Od(i,_,"vertex"),Y=Od(i,M,"fragment");We("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+k+`
`+Y)}else I!==""?Oe("WebGLProgram: Program Info Log:",I):(z===""||G==="")&&(Z=!1);Z&&(b.diagnostics={runnable:U,programLog:I,vertexShader:{log:z,prefix:g},fragmentShader:{log:G,prefix:p}})}i.deleteShader(_),i.deleteShader(M),x=new go(i,d),y=Av(i,d)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=i.getProgramParameter(d,rv)),B},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ov++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=M,this}var bv=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qh(e),t.set(e,n)),n}},Qh=class{constructor(e){this.id=bv++,this.code=e,this.usedTimes=0}};function Iv(s){return s===Pn||s===rr||s===or}function Tv(s,e,t,n,i,r){let o=new Vo,a=new Gh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,y,B,b,R,F){let O=b.fog,I=R.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||z,G),Z=f[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&Oe("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,H=Y!==void 0?Y.length:0,K=0;I.morphAttributes.position!==void 0&&(K=1),I.morphAttributes.normal!==void 0&&(K=2),I.morphAttributes.color!==void 0&&(K=3);let re,W,ie,he;if(Z){let pe=wi[Z];re=pe.vertexShader,W=pe.fragmentShader}else{re=x.vertexShader,W=x.fragmentShader;let pe=a.getVertexShaderStage(x),lt=a.getFragmentShaderStage(x);a.update(x,pe,lt),ie=pe.id,he=lt.id}let we=s.getRenderTarget(),te=s.state.buffers.depth.getReversed(),Ie=R.isInstancedMesh===!0,Ae=R.isBatchedMesh===!0,Be=!!x.map,je=!!x.matcap,Qe=!!U,Ve=Qe&&U.isPMREMTexture===!0,Gt=!!x.aoMap,Qt=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,qe=!!x.normalMap,pt=!!x.displacementMap,rt=!!x.emissiveMap,Xt=!!x.metalnessMap,Ht=!!x.roughnessMap,Yt=x.anisotropy>0,N=x.clearcoat>0,sn=x.diffuseRoughness>0,Pt=x.dispersion>0,ze=x.retroreflectivity>0,oe=x.iridescence>0,vt=x.sheen>0,Re=x.transmission>0,ke=Yt&&!!x.anisotropyMap,T=N&&!!x.clearcoatMap,w=N&&!!x.clearcoatNormalMap,V=N&&!!x.clearcoatRoughnessMap,le=sn&&!!x.diffuseRoughnessMap,ne=oe&&!!x.iridescenceMap,ae=oe&&!!x.iridescenceThicknessMap,me=vt&&!!x.sheenColorMap,ee=vt&&!!x.sheenRoughnessMap,j=!!x.specularMap,fe=!!x.specularColorMap,P=!!x.specularIntensityMap,$=Re&&!!x.transmissionMap,J=Re&&!!x.thicknessMap,ve=!!x.gradientMap,ce=!!x.alphaMap,ge=x.alphaTest>0,Ne=!!x.alphaHash,et=!!x.extensions,ue=Si;x.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ue=s.toneMapping);let _e=Ve?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ge={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:W,defines:x.defines,customVertexShaderID:ie,customFragmentShaderID:he,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Ae,batchingColor:Ae&&R._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&R.instanceColor!==null,instancingMorph:Ie&&R.morphTexture!==null,outputColorSpace:we===null?s.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:je,envMap:Qe,envMapMode:Qe&&U.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?_e.length-1:null,envMapSize:Ve?_e[0].width:null,aoMap:Gt,lightMap:Qt,bumpMap:Pe,normalMap:qe,displacementMap:pt,emissiveMap:rt,normalMapObjectSpace:qe&&x.normalMapType===ud,normalMapTangentSpace:qe&&x.normalMapType===$l,packedNormalMap:qe&&x.normalMapType===$l&&Iv(x.normalMap.format),metalnessMap:Xt,roughnessMap:Ht,anisotropy:Yt,anisotropyMap:ke,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:sn,diffuseRoughnessMap:le,dispersion:Pt,retroreflection:ze,iridescence:oe,iridescenceMap:ne,iridescenceThicknessMap:ae,sheen:vt,sheenColorMap:me,sheenRoughnessMap:ee,specularMap:j,specularColorMap:fe,specularIntensityMap:P,transmission:Re,transmissionMap:$,thicknessMap:J,gradientMap:ve,opaque:x.transparent===!1&&x.blending===eo&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:ge,alphaHash:Ne,combine:x.combine,mapUv:Be&&A(x.map.channel),aoMapUv:Gt&&A(x.aoMap.channel),lightMapUv:Qt&&A(x.lightMap.channel),bumpMapUv:Pe&&A(x.bumpMap.channel),normalMapUv:qe&&A(x.normalMap.channel),displacementMapUv:pt&&A(x.displacementMap.channel),emissiveMapUv:rt&&A(x.emissiveMap.channel),metalnessMapUv:Xt&&A(x.metalnessMap.channel),roughnessMapUv:Ht&&A(x.roughnessMap.channel),anisotropyMapUv:ke&&A(x.anisotropyMap.channel),clearcoatMapUv:T&&A(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&A(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&A(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&A(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&A(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&A(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&A(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&A(x.sheenRoughnessMap.channel),specularMapUv:j&&A(x.specularMap.channel),specularColorMapUv:fe&&A(x.specularColorMap.channel),specularIntensityMapUv:P&&A(x.specularIntensityMap.channel),transmissionMapUv:$&&A(x.transmissionMap.channel),thicknessMapUv:J&&A(x.thicknessMap.channel),alphaMapUv:ce&&A(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(qe||Yt),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(Be||ce),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&qe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:K,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:F.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:rt&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bt,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:et&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&x.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function g(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)y.push(B),y.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(p(y,x),m(y,x),y.push(s.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let y=f[x.type],B;if(y){let b=wi[y];B=Vn.clone(b.uniforms)}else B=x.uniforms;return B}function S(x,y){let B=h.get(y);return B!==void 0?++B.usedTimes:(B=new wv(s,y,x,i),c.push(B),h.set(y,B)),B}function _(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function E(){a.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:E}}function Bv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Rv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Vd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Hd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let A=0;return f.isInstancedMesh&&(A+=2),f.isSkinnedMesh&&(A+=1),A}function a(f,A,d,g,p,m){let v=s[e];return v===void 0?(v={id:f.id,object:f,geometry:A,material:d,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:m},s[e]=v):(v.id=f.id,v.object=f,v.geometry=A,v.material=d,v.materialVariant=o(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=p,v.group=m),e++,v}function l(f,A,d,g,p,m,v){v.reversedDepth===!0&&(p=-p);let S=a(f,A,d,g,p,m);d.transmission>0?n.push(S):d.transparent===!0?i.push(S):t.push(S)}function c(f,A,d,g,p,m){let v=a(f,A,d,g,p,m);d.transmission>0?n.unshift(v):d.transparent===!0?i.unshift(v):t.unshift(v)}function h(f,A){t.length>1&&t.sort(f||Rv),n.length>1&&n.sort(A||Vd),i.length>1&&i.sort(A||Vd)}function u(){for(let f=e,A=s.length;f<A;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Dv(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Hd,s.set(n,[o])):i>=r.length?(o=new Hd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Pv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new xe};break;case"SpotLight":t={position:new D,direction:new D,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Lv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Fv=0;function Nv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Uv(s){let e=new Pv,t=Lv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,r=new De,o=new De;function a(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let A=0,d=0,g=0,p=0,m=0,v=0,S=0,_=0,M=0,E=0,x=0,y=0,B=0,b=0;c.sort(Nv);for(let F=0,O=c.length;F<O;F++){let I=c[F],z=I.color,G=I.intensity,U=I.distance,Z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Pn?Z=I.shadow.map.texture:Z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*G,u+=z.g*G,f+=z.b*G;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],G);b++}else if(I.isSunLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,H=t.get(I);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[d]=H,n.sunShadowMap[d]=Z;let K=Y.getViewportCount();for(let re=0;re<K;re++)n.sunShadowMatrix[g+re]=Y.getMatrix(re),n.sunShadowCascade[g+re]=Y._cascadeData[re];g+=K,d++}n.sun[A]=k,A++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,H=t.get(I);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=I.shadow.matrix,M++}n.directional[p]=k,p++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(z).multiplyScalar(G),k.distance=U,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[v]=k;let Y=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,Y.updateMatrices(I),I.castShadow&&B++),n.spotLightMatrix[v]=Y.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=Z,x++}v++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(z).multiplyScalar(G),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=k,S++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let Y=I.shadow,H=t.get(I);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=I.shadow.matrix,E++}n.point[m]=k,m++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(G),k.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[_]=k,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==A||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==_||R.numSunShadows!==d||R.numDirectionalShadows!==M||R.numPointShadows!==E||R.numSpotShadows!==x||R.numSpotMaps!==y||R.numLightProbes!==b)&&(n.sun.length=A,n.directional.length=p,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-B,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=b,R.sunLength=A,R.directionalLength=p,R.pointLength=m,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=_,R.numSunShadows=d,R.numDirectionalShadows=M,R.numPointShadows=E,R.numSpotShadows=x,R.numSpotMaps=y,R.numLightProbes=b,n.version=Fv++)}function l(c,h){let u=0,f=0,A=0,d=0,g=0,p=0,m=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let _=c[v];if(_.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(_.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let M=n.point[A];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),A++}else if(_.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Wd(s){let e=new Uv(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ov(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Wd(s),e.set(i,[a])):r>=o.length?(a=new Wd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var kv=`void main() {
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
}`,Qv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],zv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Kd=new De,pa=new D,Fh=new D;function Vv(s,e,t){let n=new Jn,i=new ye,r=new ye,o=new ot,a=new _l,l=new yl,c={},h=t.maxTextureSize,u={[yi]:mn,[mn]:yi,[bt]:bt},f=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:kv,fragmentShader:Gv}),A=f.clone();A.defines.HORIZONTAL_PASS=1;let d=new nt;d.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new dt(d,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let m=this.type;this.render=function(E,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Qf&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let B=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ji),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=m!==this.type;O&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=E.length;I<z;I++){let G=E[I],U=G.shadow;if(U===void 0){Oe("WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;i.copy(U.mapSize);let Z=U.getFrameExtents();i.multiply(Z),r.copy(U.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,U.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,U.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(U.camera._reversedDepth=k,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===$r){if(G.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Lt(i.x,i.y,{format:Pn,type:Ct,minFilter:yt,magFilter:yt,generateMipmaps:!1}),U.map.texture.name=G.name+".shadowMap",U.map.depthTexture=new ai(i.x,i.y,en),U.map.depthTexture.name=G.name+".shadowMapDepth",U.map.depthTexture.format=Qi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ut,U.map.depthTexture.magFilter=Ut}else G.isPointLight?(U.map=new ma(i.x),U.map.depthTexture=new Zo(i.x,zn)):(U.map=new Lt(i.x,i.y),U.map.depthTexture=new ai(i.x,i.y,zn)),U.map.depthTexture.name=G.name+".shadowMap",U.map.depthTexture.format=Qi,this.type===Js?(U.map.depthTexture.compareFunction=k?gh:mh,U.map.depthTexture.minFilter=yt,U.map.depthTexture.magFilter=yt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ut,U.map.depthTexture.magFilter=Ut);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==i.x||U.map.height!==i.y)&&U.map.setSize(i.x,i.y);let Y=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();G.isPointLight!==!0&&U.updateMatrices(G,y);let H=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let K=0;K<Y;K++){let re=U.getCamera(K);if(G.isPointLight){let W=U.camera,ie=U.matrix,he=G.distance||W.far;he!==W.far&&(W.far=he,W.updateProjectionMatrix()),pa.setFromMatrixPosition(G.matrixWorld),W.position.copy(pa),Fh.copy(W.position),Fh.add(Qv[K]),W.up.copy(zv[K]),W.lookAt(Fh),W.updateMatrixWorld(),ie.makeTranslation(-pa.x,-pa.y,-pa.z),Kd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Kd,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)s.setRenderTarget(U.map,K),s.clear();else{K===0&&(s.setRenderTarget(U.map),s.clear());let W=U.getViewport(K);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(o)}n=U.getFrustum(K),_(x,y,re,G,H,this.type)}U.isPointLightShadow!==!0&&this.type===$r&&v(U,y),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(B,b,R)};function v(E,x){let y=e.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,A.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,A.needsUpdate=!0),E.mapPass===null?E.mapPass=new Lt(i.x,i.y,{format:Pn,type:Ct}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,y,f,g,null),A.uniforms.shadow_pass.value=E.mapPass.texture,A.uniforms.resolution.value.set(E.map.width,E.map.height),A.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,y,A,g,null)}function S(E,x,y,B){let b=null,R=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=y.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=b.uuid,O=x.uuid,I=c[F];I===void 0&&(I={},c[F]=I);let z=I[O];z===void 0&&(z=b.clone(),I[O]=z,x.addEventListener("dispose",M)),b=z}if(b.visible=x.visible,b.wireframe=x.wireframe,B===$r?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=s.properties.get(b);F.light=y}return b}function _(E,x,y,B,b,R){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===$r)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let I=e.update(E),z=E.material;if(Array.isArray(z)){let G=I.groups;for(let U=0,Z=G.length;U<Z;U++){let k=G[U],Y=z[k.materialIndex];if(Y&&Y.visible){let H=S(E,Y,B,R);E.onBeforeShadow(s,E,x,y,I,H,k),s.renderBufferDirect(y,null,I,H,E,k),E.onAfterShadow(s,E,x,y,I,H,k)}}}else if(z.visible){let G=S(E,z,B,R);E.onBeforeShadow(s,E,x,y,I,G,null),s.renderBufferDirect(y,null,I,G,E,null),E.onAfterShadow(s,E,x,y,I,G,null)}}let O=E.children;for(let I=0,z=O.length;I<z;I++)_(O[I],x,y,B,b,R)}function M(E){E.target.removeEventListener("dispose",M);for(let y in c){let B=c[y],b=E.target.uuid;b in B&&(B[b].dispose(),delete B[b])}}}function Hv(s,e){function t(){let P=!1,$=new ot,J=null,ve=new ot(0,0,0,0);return{setMask:function(ce){J!==ce&&!P&&(s.colorMask(ce,ce,ce,ce),J=ce)},setLocked:function(ce){P=ce},setClear:function(ce,ge,Ne,et,ue){ue===!0&&(ce*=et,ge*=et,Ne*=et),$.set(ce,ge,Ne,et),ve.equals($)===!1&&(s.clearColor(ce,ge,Ne,et),ve.copy($))},reset:function(){P=!1,J=null,ve.set(-1,0,0,0)}}}function n(){let P=!1,$=!1,J=null,ve=null,ce=null;return{setReversed:function(ge){if($!==ge){let Ne=e.get("EXT_clip_control");ge?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),$=ge;let et=ce;ce=null,this.setClear(et)}},getReversed:function(){return $},setTest:function(ge){ge?te(s.DEPTH_TEST):Ie(s.DEPTH_TEST)},setMask:function(ge){J!==ge&&!P&&(s.depthMask(ge),J=ge)},setFunc:function(ge){if($&&(ge=yd[ge]),ve!==ge){switch(ge){case ll:s.depthFunc(s.NEVER);break;case cl:s.depthFunc(s.ALWAYS);break;case hl:s.depthFunc(s.LESS);break;case Nr:s.depthFunc(s.LEQUAL);break;case ul:s.depthFunc(s.EQUAL);break;case fl:s.depthFunc(s.GEQUAL);break;case dl:s.depthFunc(s.GREATER);break;case pl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=ge}},setLocked:function(ge){P=ge},setClear:function(ge){ce!==ge&&(ce=ge,$&&(ge=1-ge),s.clearDepth(ge))},reset:function(){P=!1,J=null,ve=null,ce=null,$=!1}}}function i(){let P=!1,$=null,J=null,ve=null,ce=null,ge=null,Ne=null,et=null,ue=null;return{setTest:function(_e){P||(_e?te(s.STENCIL_TEST):Ie(s.STENCIL_TEST))},setMask:function(_e){$!==_e&&!P&&(s.stencilMask(_e),$=_e)},setFunc:function(_e,Ge,pe){(J!==_e||ve!==Ge||ce!==pe)&&(s.stencilFunc(_e,Ge,pe),J=_e,ve=Ge,ce=pe)},setOp:function(_e,Ge,pe){(ge!==_e||Ne!==Ge||et!==pe)&&(s.stencilOp(_e,Ge,pe),ge=_e,Ne=Ge,et=pe)},setLocked:function(_e){P=_e},setClear:function(_e){ue!==_e&&(s.clearStencil(_e),ue=_e)},reset:function(){P=!1,$=null,J=null,ve=null,ce=null,ge=null,Ne=null,et=null,ue=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,h={},u={},f={},A=new WeakMap,d=[],g=null,p=!1,m=null,v=null,S=null,_=null,M=null,E=null,x=null,y=new xe(0,0,0),B=0,b=!1,R=null,F=null,O=null,I=null,z=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,Z=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=Z>=2);let Y=null,H={},K=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),W=new ot().fromArray(K),ie=new ot().fromArray(re);function he(P,$,J,ve){let ce=new Uint8Array(4),ge=s.createTexture();s.bindTexture(P,ge),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<J;Ne++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D($+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return ge}let we={};we[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),we[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),we[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(s.DEPTH_TEST),o.setFunc(Nr),Pe(!1),qe(rh),te(s.CULL_FACE),Gt(ji);function te(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Ie(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Ae(P,$){return f[P]!==$?(s.bindFramebuffer(P,$),f[P]=$,P===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=$),P===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=$),!0):!1}function Be(P,$){let J=d,ve=!1;if(P){J=A.get($),J===void 0&&(J=[],A.set($,J));let ce=P.textures;if(J.length!==ce.length||J[0]!==s.COLOR_ATTACHMENT0){for(let ge=0,Ne=ce.length;ge<Ne;ge++)J[ge]=s.COLOR_ATTACHMENT0+ge;J.length=ce.length,ve=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,ve=!0);ve&&s.drawBuffers(J)}function je(P){return g!==P?(s.useProgram(P),g=P,!0):!1}let Qe={[Zs]:s.FUNC_ADD,[Vf]:s.FUNC_SUBTRACT,[Hf]:s.FUNC_REVERSE_SUBTRACT};Qe[Wf]=s.MIN,Qe[Kf]=s.MAX;let Ve={[Xf]:s.ZERO,[qf]:s.ONE,[Yf]:s.SRC_COLOR,[lh]:s.SRC_ALPHA,[td]:s.SRC_ALPHA_SATURATE,[$f]:s.DST_COLOR,[Zf]:s.DST_ALPHA,[Jf]:s.ONE_MINUS_SRC_COLOR,[ch]:s.ONE_MINUS_SRC_ALPHA,[ed]:s.ONE_MINUS_DST_COLOR,[jf]:s.ONE_MINUS_DST_ALPHA,[nd]:s.CONSTANT_COLOR,[id]:s.ONE_MINUS_CONSTANT_COLOR,[sd]:s.CONSTANT_ALPHA,[rd]:s.ONE_MINUS_CONSTANT_ALPHA};function Gt(P,$,J,ve,ce,ge,Ne,et,ue,_e){if(P===ji){p===!0&&(Ie(s.BLEND),p=!1);return}if(p===!1&&(te(s.BLEND),p=!0),P!==zf){if(P!==m||_e!==b){if((v!==Zs||M!==Zs)&&(s.blendEquation(s.FUNC_ADD),v=Zs,M=Zs),_e)switch(P){case eo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cn:s.blendFunc(s.ONE,s.ONE);break;case oh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ah:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:We("WebGLState: Invalid blending: ",P);break}else switch(P){case eo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case cn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case oh:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",P);break}S=null,_=null,E=null,x=null,y.set(0,0,0),B=0,m=P,b=_e}return}ce=ce||$,ge=ge||J,Ne=Ne||ve,($!==v||ce!==M)&&(s.blendEquationSeparate(Qe[$],Qe[ce]),v=$,M=ce),(J!==S||ve!==_||ge!==E||Ne!==x)&&(s.blendFuncSeparate(Ve[J],Ve[ve],Ve[ge],Ve[Ne]),S=J,_=ve,E=ge,x=Ne),(et.equals(y)===!1||ue!==B)&&(s.blendColor(et.r,et.g,et.b,ue),y.copy(et),B=ue),m=P,b=!1}function Qt(P,$){P.side===bt?Ie(s.CULL_FACE):te(s.CULL_FACE);let J=P.side===mn;$&&(J=!J),Pe(J),P.blending===eo&&P.transparent===!1?Gt(ji):Gt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ve=P.stencilWrite;a.setTest(ve),ve&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),rt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):Ie(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(P){R!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),R=P)}function qe(P){P!==kf?(te(s.CULL_FACE),P!==F&&(P===rh?s.cullFace(s.BACK):P===Gf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ie(s.CULL_FACE),F=P}function pt(P){P!==O&&(U&&s.lineWidth(P),O=P)}function rt(P,$,J){P?(te(s.POLYGON_OFFSET_FILL),(I!==$||z!==J)&&(I=$,z=J,o.getReversed()&&($=-$,J=-J),s.polygonOffset($,J))):Ie(s.POLYGON_OFFSET_FILL)}function Xt(P){P?te(s.SCISSOR_TEST):Ie(s.SCISSOR_TEST)}function Ht(P){P===void 0&&(P=s.TEXTURE0+G-1),Y!==P&&(s.activeTexture(P),Y=P)}function Yt(P,$,J){J===void 0&&(Y===null?J=s.TEXTURE0+G-1:J=Y);let ve=H[J];ve===void 0&&(ve={type:void 0,texture:void 0},H[J]=ve),(ve.type!==P||ve.texture!==$)&&(Y!==J&&(s.activeTexture(J),Y=J),s.bindTexture(P,$||we[P]),ve.type=P,ve.texture=$)}function N(){let P=H[Y];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function sn(){try{s.compressedTexImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function Pt(){try{s.compressedTexImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function ze(){try{s.texSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function oe(){try{s.texSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function vt(){try{s.compressedTexSubImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function Re(){try{s.compressedTexSubImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function ke(){try{s.texStorage2D(...arguments)}catch(P){We("WebGLState:",P)}}function T(){try{s.texStorage3D(...arguments)}catch(P){We("WebGLState:",P)}}function w(){try{s.texImage2D(...arguments)}catch(P){We("WebGLState:",P)}}function V(){try{s.texImage3D(...arguments)}catch(P){We("WebGLState:",P)}}function le(P){return u[P]!==void 0?u[P]:s.getParameter(P)}function ne(P,$){u[P]!==$&&(s.pixelStorei(P,$),u[P]=$)}function ae(P){W.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),W.copy(P))}function me(P){ie.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),ie.copy(P))}function ee(P,$){let J=c.get($);J===void 0&&(J=new WeakMap,c.set($,J));let ve=J.get(P);ve===void 0&&(ve=s.getUniformBlockIndex($,P.name),s.uniformBlockBinding($,ve,ve),J.set(P,ve))}function j(P,$,J){let ce=c.get($).get(P);l[ce]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,ce,J),l[ce]=J)}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,H={},f={},l={},A=new WeakMap,d=[],g=null,p=!1,m=null,v=null,S=null,_=null,M=null,E=null,x=null,y=new xe(0,0,0),B=0,b=!1,R=null,F=null,O=null,I=null,z=null,W.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:Ie,bindFramebuffer:Ae,drawBuffers:Be,useProgram:je,setBlending:Gt,setMaterial:Qt,setFlipSided:Pe,setCullFace:qe,setLineWidth:pt,setPolygonOffset:rt,setScissorTest:Xt,activeTexture:Ht,bindTexture:Yt,unbindTexture:N,compressedTexImage2D:sn,compressedTexImage3D:Pt,texImage2D:w,texImage3D:V,pixelStorei:ne,getParameter:le,updateUBOMapping:ee,uniformBlockBinding:j,texStorage2D:ke,texStorage3D:T,texSubImage2D:ze,texSubImage3D:oe,compressedTexSubImage2D:vt,compressedTexSubImage3D:Re,scissor:ae,viewport:me,reset:fe}}function Wv(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u=new Set,f,A=new WeakMap,d=new Set,g=new FinalizationRegistry(T=>d.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,w){return p?new OffscreenCanvas(T,w):Gr("canvas")}function v(T,w,V){let le=1,ne=ke(T);if((ne.width>V||ne.height>V)&&(le=V/Math.max(ne.width,ne.height)),le<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ae=Math.floor(le*ne.width),me=Math.floor(le*ne.height);f===void 0&&(f=m(ae,me));let ee=w?m(ae,me):f;return ee.width=ae,ee.height=me,ee.getContext("2d").drawImage(T,0,0,ae,me),Oe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ae+"x"+me+")."),ee}else return"data"in T&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),T;return T}function S(T){return T.generateMipmaps}function _(T){s.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(T,w,V,le,ne,ae=!1){if(T!==null){if(s[T]!==void 0)return s[T];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let me;le&&(me=e.get("EXT_texture_norm16"),me||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===s.RED&&(V===s.FLOAT&&(ee=s.R32F),V===s.HALF_FLOAT&&(ee=s.R16F),V===s.UNSIGNED_BYTE&&(ee=s.R8),V===s.UNSIGNED_SHORT&&me&&(ee=me.R16_EXT),V===s.SHORT&&me&&(ee=me.R16_SNORM_EXT)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.R8UI),V===s.UNSIGNED_SHORT&&(ee=s.R16UI),V===s.UNSIGNED_INT&&(ee=s.R32UI),V===s.BYTE&&(ee=s.R8I),V===s.SHORT&&(ee=s.R16I),V===s.INT&&(ee=s.R32I)),w===s.RG&&(V===s.FLOAT&&(ee=s.RG32F),V===s.HALF_FLOAT&&(ee=s.RG16F),V===s.UNSIGNED_BYTE&&(ee=s.RG8),V===s.UNSIGNED_SHORT&&me&&(ee=me.RG16_EXT),V===s.SHORT&&me&&(ee=me.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RG8UI),V===s.UNSIGNED_SHORT&&(ee=s.RG16UI),V===s.UNSIGNED_INT&&(ee=s.RG32UI),V===s.BYTE&&(ee=s.RG8I),V===s.SHORT&&(ee=s.RG16I),V===s.INT&&(ee=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),V===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),V===s.UNSIGNED_INT&&(ee=s.RGB32UI),V===s.BYTE&&(ee=s.RGB8I),V===s.SHORT&&(ee=s.RGB16I),V===s.INT&&(ee=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),V===s.UNSIGNED_INT&&(ee=s.RGBA32UI),V===s.BYTE&&(ee=s.RGBA8I),V===s.SHORT&&(ee=s.RGBA16I),V===s.INT&&(ee=s.RGBA32I)),w===s.RGB&&(V===s.UNSIGNED_SHORT&&me&&(ee=me.RGB16_EXT),V===s.SHORT&&me&&(ee=me.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),w===s.RGBA){let j=ae?Or:st.getTransfer(ne);V===s.FLOAT&&(ee=s.RGBA32F),V===s.HALF_FLOAT&&(ee=s.RGBA16F),V===s.UNSIGNED_BYTE&&(ee=j===Mt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&me&&(ee=me.RGBA16_EXT),V===s.SHORT&&me&&(ee=me.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(T,w){let V;return T?w===null||w===zn||w===er?V=s.DEPTH24_STENCIL8:w===en?V=s.DEPTH32F_STENCIL8:w===$i&&(V=s.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zn||w===er?V=s.DEPTH_COMPONENT24:w===en?V=s.DEPTH_COMPONENT32F:w===$i&&(V=s.DEPTH_COMPONENT16),V}function y(T,w){return S(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ut&&T.minFilter!==yt?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function B(T){let w=new WeakRef(T);n.get(T).__ref=w,d.add(w),g.register(T,w,w)}function b(T){let w=n.get(T).__ref;w!==void 0&&(d.delete(w),g.unregister(w))}function R(T){O(T.target)}function F(T){I(T.target)}function O(T){T.removeEventListener("dispose",R),b(T),G(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function I(T){T.removeEventListener("dispose",F),b(T),Z(T)}function z(){for(let T of d){let w=T.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):O(w))}d.clear(),u.clear()}function G(T){let w=n.get(T);if(w.__webglInit===void 0)return;let V=T.source,le=A.get(V);if(le){let ne=le[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&U(T),Object.keys(le).length===0&&A.delete(V)}n.remove(T)}function U(T){let w=n.get(T);s.deleteTexture(w.__webglTexture);let V=T.source,le=A.get(V);delete le[w.__cacheKey],o.memory.textures--}function Z(T){let w=n.get(T);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=T.depthTexture;if(V&&V.renderTarget===T&&O(V),T.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let ae=0;ae<w.__webglFramebuffer[ne].length;ae++)s.deleteFramebuffer(w.__webglFramebuffer[ne][ae]);else s.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)s.deleteFramebuffer(w.__webglFramebuffer[ne]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let le=T.textures;for(let ne=0,ae=le.length;ne<ae;ne++){let me=n.get(le[ne]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(le[ne])}n.remove(T)}let k=0;function Y(){k=0}function H(){return k}function K(T){k=T}function re(){let T=k;return T>=i.maxTextures&&Oe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,T}function W(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.mipmapsAutoUpdate),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function ie(T,w){let V=n.get(T);if(T.isVideoTexture&&vt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let le=T.image;if(le===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(V,T,w);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function he(T,w){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Qt(V,T,w);return}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function we(T,w){let V=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){Qt(V,T,w);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function te(T,w){let V=n.get(T);if(T.version>0&&V.__version!==T.version){Pe(V,T,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}let Ie={[Gn]:s.REPEAT,[On]:s.CLAMP_TO_EDGE,[Ur]:s.MIRRORED_REPEAT},Ae={[Ut]:s.NEAREST,[no]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[yt]:s.LINEAR,[io]:s.LINEAR_MIPMAP_NEAREST,[hn]:s.LINEAR_MIPMAP_LINEAR},Be={[dd]:s.NEVER,[xh]:s.ALWAYS,[pd]:s.LESS,[mh]:s.LEQUAL,[Ad]:s.EQUAL,[gh]:s.GEQUAL,[md]:s.GREATER,[gd]:s.NOTEQUAL};function je(T,w){if(w.type===en&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===yt||w.magFilter===io||w.magFilter===$s||w.magFilter===hn||w.minFilter===yt||w.minFilter===io||w.minFilter===$s||w.minFilter===hn)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,Ie[w.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Ie[w.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Ie[w.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,Ae[w.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,Ae[w.minFilter]),w.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,Be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ut||w.minFilter!==$s&&w.minFilter!==hn||w.type===en&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Qe(T,w){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",R),B(w));let le=w.source,ne=A.get(le);ne===void 0&&(ne={},A.set(le,ne));let ae=W(w);if(ae!==T.__cacheKey){ne[ae]===void 0&&(ne[ae]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ne[ae].usedTimes++;let me=ne[T.__cacheKey];me!==void 0&&(ne[T.__cacheKey].usedTimes--,me.usedTimes===0&&U(w)),T.__cacheKey=ae,T.__webglTexture=ne[ae].texture}return V}function Ve(T,w,V){return Math.floor(Math.floor(T/V)/w)}function Gt(T,w,V,le){let ae=T.updateRanges;if(ae.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,V,le,w.data);else{ae.sort((P,$)=>P.start-$.start);let me=0;for(let P=1;P<ae.length;P++){let $=ae[me],J=ae[P],ve=$.start+$.count,ce=Ve(J.start,w.width,4),ge=Ve($.start,w.width,4);J.start<=ve+1&&ce===ge&&Ve(J.start+J.count-1,w.width,4)===ce?$.count=Math.max($.count,J.start+J.count-$.start):(++me,ae[me]=J)}ae.length=me+1;let ee=t.getParameter(s.UNPACK_ROW_LENGTH),j=t.getParameter(s.UNPACK_SKIP_PIXELS),fe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let P=0,$=ae.length;P<$;P++){let J=ae[P],ve=Math.floor(J.start/4),ce=Math.ceil(J.count/4),ge=ve%w.width,Ne=Math.floor(ve/w.width),et=ce,ue=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(s.TEXTURE_2D,0,ge,Ne,et,ue,V,le,w.data)}T.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ee),t.pixelStorei(s.UNPACK_SKIP_PIXELS,j),t.pixelStorei(s.UNPACK_SKIP_ROWS,fe)}}function Qt(T,w,V){let le=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(le=s.TEXTURE_3D);let ne=Qe(T,w),ae=w.source;t.bindTexture(le,T.__webglTexture,s.TEXTURE0+V);let me=n.get(ae);if(ae.version!==me.__version||ne===!0){if(t.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ue=st.getPrimaries(st.workingColorSpace),_e=w.colorSpace===jn?null:st.getPrimaries(w.colorSpace),Ge=w.colorSpace===jn||ue===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let j=v(w.image,!1,i.maxTextureSize);j=Re(w,j);let fe=r.convert(w.format,w.colorSpace),P=r.convert(w.type),$=E(w.internalFormat,fe,P,w.normalized,w.colorSpace,w.isVideoTexture);je(le,w);let J,ve=w.mipmaps,ce=w.isVideoTexture!==!0,ge=me.__version===void 0||ne===!0,Ne=ae.dataReady,et=y(w,j);if(w.isDepthTexture)$=x(w.format===es,w.type),ge&&(ce?t.texStorage2D(s.TEXTURE_2D,1,$,j.width,j.height):t.texImage2D(s.TEXTURE_2D,0,$,j.width,j.height,0,fe,P,null));else if(w.isDataTexture)if(ve.length>0){ce&&ge&&t.texStorage2D(s.TEXTURE_2D,et,$,ve[0].width,ve[0].height);for(let ue=0,_e=ve.length;ue<_e;ue++)J=ve[ue],ce?Ne&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,J.width,J.height,fe,P,J.data):t.texImage2D(s.TEXTURE_2D,ue,$,J.width,J.height,0,fe,P,J.data);w.generateMipmaps=!1}else ce?(ge&&t.texStorage2D(s.TEXTURE_2D,et,$,j.width,j.height),Ne&&Gt(w,j,fe,P)):t.texImage2D(s.TEXTURE_2D,0,$,j.width,j.height,0,fe,P,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ce&&ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,$,ve[0].width,ve[0].height,j.depth);for(let ue=0,_e=ve.length;ue<_e;ue++)if(J=ve[ue],w.format!==Kt)if(fe!==null)if(ce){if(Ne)if(w.layerUpdates.size>0){let Ge=Ih(J.width,J.height,w.format,w.type);for(let pe of w.layerUpdates){let lt=J.data.subarray(pe*Ge/J.data.BYTES_PER_ELEMENT,(pe+1)*Ge/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,pe,J.width,J.height,1,fe,lt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,j.depth,fe,J.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,$,J.width,J.height,j.depth,0,J.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ne&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,j.depth,fe,P,J.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,$,J.width,J.height,j.depth,0,fe,P,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ce&&ge&&t.texStorage2D(s.TEXTURE_2D,et,$,ve[0].width,ve[0].height);for(let ue=0,_e=ve.length;ue<_e;ue++)J=ve[ue],w.format!==Kt?fe!==null?ce?Ne&&t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,J.width,J.height,fe,J.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,$,J.width,J.height,0,J.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ne&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,J.width,J.height,fe,P,J.data):t.texImage2D(s.TEXTURE_2D,ue,$,J.width,J.height,0,fe,P,J.data)}else if(w.isDataArrayTexture)if(ce){if(ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,$,j.width,j.height,j.depth),Ne)if(w.layerUpdates.size>0){let ue=Ih(j.width,j.height,w.format,w.type);for(let _e of w.layerUpdates){let Ge=j.data.subarray(_e*ue/j.data.BYTES_PER_ELEMENT,(_e+1)*ue/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_e,j.width,j.height,1,fe,P,Ge)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,P,j.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,$,j.width,j.height,j.depth,0,fe,P,j.data);else if(w.isData3DTexture)ce?(ge&&t.texStorage3D(s.TEXTURE_3D,et,$,j.width,j.height,j.depth),Ne&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,P,j.data)):t.texImage3D(s.TEXTURE_3D,0,$,j.width,j.height,j.depth,0,fe,P,j.data);else if(w.isFramebufferTexture){if(ge)if(ce)t.texStorage2D(s.TEXTURE_2D,et,$,j.width,j.height);else{let ue=j.width,_e=j.height;for(let Ge=0;Ge<et;Ge++)t.texImage2D(s.TEXTURE_2D,Ge,$,ue,_e,0,fe,P,null),ue>>=1,_e>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let ue=s.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),j.parentNode!==ue){ue.appendChild(j),u.add(w),ue.onpaint=_e=>{let Ge=_e.changedElements;for(let pe of u)Ge.includes(pe.image)&&(pe.needsUpdate=!0)},ue.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,j);else{let Ge=s.RGBA,pe=s.RGBA,lt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ge,pe,lt,j)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(ce&&ge){let ue=ke(ve[0]);t.texStorage2D(s.TEXTURE_2D,et,$,ue.width,ue.height)}for(let ue=0,_e=ve.length;ue<_e;ue++)J=ve[ue],ce?Ne&&t.texSubImage2D(s.TEXTURE_2D,ue,0,0,fe,P,J):t.texImage2D(s.TEXTURE_2D,ue,$,fe,P,J);w.generateMipmaps=!1}else if(ce){if(ge){let ue=ke(j);t.texStorage2D(s.TEXTURE_2D,et,$,ue.width,ue.height)}Ne&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,fe,P,j)}else t.texImage2D(s.TEXTURE_2D,0,$,fe,P,j);S(w)&&w.mipmapsAutoUpdate===!0&&_(le),me.__version=ae.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Pe(T,w,V){if(w.image.length!==6)return;let le=Qe(T,w),ne=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+V);let ae=n.get(ne);if(ne.version!==ae.__version||le===!0){t.activeTexture(s.TEXTURE0+V);let me=st.getPrimaries(st.workingColorSpace),ee=w.colorSpace===jn?null:st.getPrimaries(w.colorSpace),j=w.colorSpace===jn||me===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let fe=w.isCompressedTexture||w.image[0].isCompressedTexture,P=w.image[0]&&w.image[0].isDataTexture,$=[];for(let pe=0;pe<6;pe++)!fe&&!P?$[pe]=v(w.image[pe],!0,i.maxCubemapSize):$[pe]=P?w.image[pe].image:w.image[pe],$[pe]=Re(w,$[pe]);let J=$[0],ve=r.convert(w.format,w.colorSpace),ce=r.convert(w.type),ge=E(w.internalFormat,ve,ce,w.normalized,w.colorSpace),Ne=w.isVideoTexture!==!0,et=ae.__version===void 0||le===!0,ue=ne.dataReady,_e=y(w,J);je(s.TEXTURE_CUBE_MAP,w);let Ge;if(w.isDepthTexture){if(ge=x(w.format===es,w.type),et)if(Ne)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,ge,J.width,J.height);else for(let pe=0;pe<6;pe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ge,J.width,J.height,0,ve,ce,null)}else if(fe){Ne&&et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,ge,J.width,J.height);for(let pe=0;pe<6;pe++){Ge=$[pe].mipmaps;for(let lt=0;lt<Ge.length;lt++){let $e=Ge[lt];w.format!==Kt?ve!==null?Ne?ue&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt,0,0,$e.width,$e.height,ve,$e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt,ge,$e.width,$e.height,0,$e.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt,0,0,$e.width,$e.height,ve,ce,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt,ge,$e.width,$e.height,0,ve,ce,$e.data)}}}else{if(Ge=w.mipmaps,Ne&&et){Ge.length>0&&_e++;let pe=ke($[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,_e,ge,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(P){Ne?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,$[pe].width,$[pe].height,ve,ce,$[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ge,$[pe].width,$[pe].height,0,ve,ce,$[pe].data);for(let lt=0;lt<Ge.length;lt++){let Rn=Ge[lt].image[pe].image;Ne?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt+1,0,0,Rn.width,Rn.height,ve,ce,Rn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt+1,ge,Rn.width,Rn.height,0,ve,ce,Rn.data)}}else{Ne?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ve,ce,$[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ge,ve,ce,$[pe]);for(let lt=0;lt<Ge.length;lt++){let $e=Ge[lt];Ne?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt+1,0,0,ve,ce,$e.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,lt+1,ge,ve,ce,$e.image[pe])}}}S(w)&&w.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ae.__version=ne.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function qe(T,w,V,le,ne,ae){let me=r.convert(V.format,V.colorSpace),ee=r.convert(V.type),j=E(V.internalFormat,me,ee,V.normalized,V.colorSpace),fe=n.get(w),P=n.get(V);if(P.__renderTarget=w,!fe.__hasExternalTextures){let $=Math.max(1,w.width>>ae),J=Math.max(1,w.height>>ae);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,ae,j,$,J,w.depth,0,me,ee,null):t.texImage2D(ne,ae,j,$,J,0,me,ee,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),oe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,ne,P.__webglTexture,0,ze(w)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,ne,P.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(T,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,T),w.depthBuffer){let le=w.depthTexture,ne=le&&le.isDepthTexture?le.type:null,ae=x(w.stencilBuffer,ne),me=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;oe(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze(w),ae,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze(w),ae,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ae,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,T)}else{let le=w.textures;for(let ne=0;ne<le.length;ne++){let ae=le[ne],me=r.convert(ae.format,ae.colorSpace),ee=r.convert(ae.type),j=E(ae.internalFormat,me,ee,ae.normalized,ae.colorSpace);oe(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze(w),j,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze(w),j,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,j,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function rt(T,w,V){let le=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(w.depthTexture);ne.__renderTarget=w;let ae=le?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||ae.width!==w.width||ae.height!==w.height)&&(ae.width=w.width,ae.height=w.height,w.depthTexture.needsUpdate=!0),le?te(w.depthTexture,0):ie(w.depthTexture,0);let me=ne.__webglTexture,ee=ze(w),j=le?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,fe=w.depthTexture.format===es?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Qi)oe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,j,me,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,fe,j,me,0);else if(w.depthTexture.format===es)oe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,j,me,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,fe,j,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(T){let w=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let le=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),le){let ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,le.removeEventListener("dispose",ne)};le.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=le}if(T.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let le=0;le<6;le++)rt(w.__webglFramebuffer[le],T,le);else T.texture.mipmaps.length>0?rt(w.__webglFramebuffer[0],T,0):rt(w.__webglFramebuffer,T,0);else if(V){w.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[le]),w.__webglDepthbuffer[le]===void 0)w.__webglDepthbuffer[le]=s.createRenderbuffer(),pt(w.__webglDepthbuffer[le],T,!1);else{let ne=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,ae)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),pt(w.__webglDepthbuffer,T,!1);else{let ne=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ht(T,w,V){let le=n.get(T);w!==void 0&&qe(le.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Xt(T)}function Yt(T){let w=T.texture,V=n.get(T),le=n.get(w);T.addEventListener("dispose",F),B(T);let ne=T.textures,ae=T.isWebGLCubeRenderTarget===!0,me=ne.length>1;if(me||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=w.version,o.memory.textures++),ae){V.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){V.__webglFramebuffer[ee]=[];for(let j=0;j<w.mipmaps.length;j++)V.__webglFramebuffer[ee][j]=s.createFramebuffer()}else V.__webglFramebuffer[ee]=s.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)V.__webglFramebuffer[ee]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(me)for(let ee=0,j=ne.length;ee<j;ee++){let fe=n.get(ne[ee]);fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&oe(T)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let j=ne[ee];V.__webglColorRenderbuffer[ee]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ee]);let fe=r.convert(j.format,j.colorSpace),P=r.convert(j.type),$=E(j.internalFormat,fe,P,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),J=ze(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,$,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,V.__webglColorRenderbuffer[ee])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),pt(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),je(s.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)qe(V.__webglFramebuffer[ee][j],T,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,j);else qe(V.__webglFramebuffer[ee],T,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);S(w)?_(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ee=0,j=ne.length;ee<j;ee++){let fe=ne[ee],P=n.get(fe),$=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture($,P.__webglTexture),je($,fe),qe(V.__webglFramebuffer,T,fe,s.COLOR_ATTACHMENT0+ee,$,0),S(fe)&&_($)}t.unbindTexture()}else{let ee=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ee=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,le.__webglTexture),je(ee,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)qe(V.__webglFramebuffer[j],T,w,s.COLOR_ATTACHMENT0,ee,j);else qe(V.__webglFramebuffer,T,w,s.COLOR_ATTACHMENT0,ee,0);S(w)?_(ee):w.mipmaps.length>0&&s.texParameteri(ee,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Xt(T)}function N(T){let w=T.textures;for(let V=0,le=w.length;V<le;V++){let ne=w[V];if(S(ne)&&ne.mipmapsAutoUpdate===!0){let ae=M(T),me=n.get(ne).__webglTexture;t.bindTexture(ae,me),_(ae),t.unbindTexture()}}}let sn=[];function Pt(T){if(T.samples>0){if(oe(T)===!1){let w=T.textures,V=T.width,le=T.height,ne=s.COLOR_BUFFER_BIT,ae=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=n.get(T),ee=w.length>1;if(ee)for(let fe=0;fe<w.length;fe++)t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<w.length;fe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),ee){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let P=n.get(w[fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,V,le,0,0,V,le,ne,s.NEAREST),l===!0&&(sn.length=0,sn.push(s.COLOR_ATTACHMENT0+fe),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&sn.push(ae),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,sn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ee)for(let fe=0;fe<w.length;fe++){t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let P=n.get(w[fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.TEXTURE_2D,P,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let w=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ze(T){return Math.min(i.maxSamples,T.samples)}function oe(T){let w=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function vt(T){let w=o.render.frame;h.get(T)!==w&&(h.set(T,w),T.update())}function Re(T,w){let V=T.colorSpace,le=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==dn&&V!==jn&&(st.getTransfer(V)===Mt?(le!==Kt||ne!==Xe)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",V)),w}function ke(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=Y,this.getTextureUnits=H,this.setTextureUnits=K,this.setTexture2D=ie,this.setTexture2DArray=he,this.setTexture3D=we,this.setTextureCube=te,this.rebindTextures=Ht,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=oe,this.dispose=z}function Kv(s,e){function t(n,i=jn){let r,o=st.getTransfer(i);if(n===Xe)return s.UNSIGNED_BYTE;if(n===Ll)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===so)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ro)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return s.BYTE;if(n===dh)return s.SHORT;if(n===$i)return s.UNSIGNED_SHORT;if(n===Pl)return s.INT;if(n===zn)return s.UNSIGNED_INT;if(n===en)return s.FLOAT;if(n===Ct)return s.HALF_FLOAT;if(n===ph)return s.ALPHA;if(n===tr)return s.RGB;if(n===Kt)return s.RGBA;if(n===Qi)return s.DEPTH_COMPONENT;if(n===es)return s.DEPTH_STENCIL;if(n===Mi)return s.RED;if(n===Nl)return s.RED_INTEGER;if(n===Pn)return s.RG;if(n===Ul)return s.RG_INTEGER;if(n===Ol)return s.RGBA_INTEGER;if(n===Ms||n===ts||n===fa||n===ns)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ms)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ms)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ts)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===kl||n===Es||n===nr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Es)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ao||n===ir||n===sr||n===lo||n===co||n===rr||n===ho)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ao||n===ir)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sr)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===rr)return r.COMPRESSED_RG11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===is||n===Gl||n===Ql||n===zl||n===Cs||n===Vl||n===Hl||n===Wl||n===Kl||n===Xl||n===ql||n===Yl||n===Jl||n===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===is)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cs)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ws||n===jl||n===uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ws)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===or||n===Ao)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Xv=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ht({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends gi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,A=null,d=null,g=typeof XRWebGLBinding<"u",p=new zh,m={},v=t.getContextAttributes(),S=null,_=null,M=[],E=[],x=new ye,y=null,B=null,b=new qt;b.viewport=new ot;let R=new qt;R.viewport=new ot;let F=[b,R],O=new Tl,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ie=M[W];return ie===void 0&&(ie=new Hr,M[W]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(W){let ie=M[W];return ie===void 0&&(ie=new Hr,M[W]=ie),ie.getGripSpace()},this.getHand=function(W){let ie=M[W];return ie===void 0&&(ie=new Hr,M[W]=ie),ie.getHandSpace()};function G(W){let ie=E.indexOf(W.inputSource);if(ie===-1)return;let he=M[ie];he!==void 0&&(he.update(W.inputSource,W.frame,c||o),he.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",Z);for(let W=0;W<M.length;W++){let ie=E[W];ie!==null&&(E[W]=null,M[W].disconnect(ie))}I=null,z=null,p.reset();for(let W in m)delete m[W];if(e.setRenderTarget(S),A=null,f=null,u=null,i=null,_=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),B!==null){let W=B.camera;W.fov=B.fov,W.zoom=B.zoom,W.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:A},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",U),i.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,we=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=v.stencil?es:Qi,we=v.stencil?er:zn);let Ie={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ie),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Lt(f.textureWidth,f.textureHeight,{format:Kt,type:Xe,depthTexture:new ai(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:A}),e.setPixelRatio(1),e.setSize(A.framebufferWidth,A.framebufferHeight,!1),_=new Lt(A.framebufferWidth,A.framebufferHeight,{format:Kt,type:Xe,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(W){for(let ie=0;ie<W.removed.length;ie++){let he=W.removed[ie],we=E.indexOf(he);we>=0&&(E[we]=null,M[we].disconnect(he))}for(let ie=0;ie<W.added.length;ie++){let he=W.added[ie],we=E.indexOf(he);if(we===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=E.length){E.push(he),we=Ie;break}else if(E[Ie]===null){E[Ie]=he,we=Ie;break}if(we===-1)break}let te=M[we];te&&te.connect(he)}}function k(W,ie){ie===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ie.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let ie=W.near,he=W.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(he=p.depthFar)),O.near=R.near=b.near=ie,O.far=R.far=b.far=he,(I!==O.near||z!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,z=O.far),O.layers.mask=W.layers.mask|6,b.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;let we=W.parent,te=O.cameras;k(O,we);for(let Ie=0;Ie<te.length;Ie++)k(te[Ie],we);O.projectionMatrix.copy(b.projectionMatrix),O.projectionMatrixInverse.copy(b.projectionMatrixInverse),B===null&&W.isPerspectiveCamera&&(B={camera:W,fov:W.fov,zoom:W.zoom}),Y(W,O,we)};function Y(W,ie,he){he===null?W.matrix.copy(ie.matrixWorld):(W.matrix.copy(he.matrixWorld),W.matrix.invert(),W.matrix.multiply(ie.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ie.projectionMatrix),W.projectionMatrixInverse.copy(ie.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Qs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&A===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(W){return m[W]};let H=null;function K(W,ie){if(h=ie.getViewerPose(c||o),d=ie,h!==null){let he=h.views;A!==null&&(e.setRenderTargetFramebuffer(_,A.framebuffer),e.setRenderTarget(_));let we=!1;he.length!==O.cameras.length&&(O.cameras.length=0,we=!0);for(let Be=0;Be<he.length;Be++){let je=he[Be],Qe=null;if(A!==null)Qe=A.getViewport(je);else{let Gt=u.getViewSubImage(f,je);Qe=Gt.viewport,Be===0&&(e.setRenderTargetTextures(_,Gt.colorTexture,Gt.depthStencilTexture),e.setRenderTarget(_))}let Ve=F[Be];Ve===void 0&&(Ve=new qt,Ve.layers.enable(Be),Ve.viewport=new ot,F[Be]=Ve),Ve.matrix.fromArray(je.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(je.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Be===0&&(O.matrix.copy(Ve.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),we===!0&&O.cameras.push(Ve)}let te=i.enabledFeatures;if(te&&te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Be=u.getDepthInformation(he[0]);Be&&Be.isValid&&Be.texture&&p.init(Be,i.renderState)}if(te&&te.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Be=0;Be<he.length;Be++){let je=he[Be].camera;if(je){let Qe=m[je];Qe||(Qe=new jo,m[je]=Qe);let Ve=u.getCameraImage(je);Qe.sourceTexture=Ve}}}}for(let he=0;he<M.length;he++){let we=E[he],te=M[he];we!==null&&te!==void 0&&te.update(we,ie,c||o)}H&&H(W,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),d=null}let re=new Xd;re.setAnimationLoop(K),this.setAnimationLoop=function(W){H=W},this.dispose=function(){}}},Yv=new De,ip=new Ze;ip.set(-1,0,0,0,1,0,0,0,1);function Jv(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ch(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,v,S,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&A(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),d(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),S=v.envMap,_=v.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ip),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function A(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zv(s,e,t,n){let i={},r={};function o(v,S){let _=S.program;n.uniformBlockBinding(v,_,i[v.id])}function a(v,S){let _=i[v.id];_===void 0&&(d(v),_=l(v),i[v.id]=_,v.addEventListener("dispose",p));let M=S.program;n.updateUBOMapping(v,M);let E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let S=s.createBuffer(),_=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,_,M),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],_=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,x=_.length;E<x;E++){let y=_[E];if(Array.isArray(y))for(let B=0,b=y.length;B<b;B++)h(y[B],E,B,M);else h(y,E,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,S,_,M){if(f(v,S,_,M)===!0){let E=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let B=0;B<x.length;B++){let b=x[B],R=g(b,!0);u(b,v.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function u(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function f(v,S,_,M){let E=v.value,x=S+"_"+_;if(Array.isArray(E)){M[x]===void 0&&(M[x]=[]);let y=M[x],B=!1;for(let b=0;b<E.length;b++)A(E[b],y,b)===!0&&(B=!0);return B}return A(E,M,x)}function A(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let M=S[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function d(v){let S=v.uniforms,_=0,M=16;for(let x=0,y=S.length;x<y;x++){let B=Array.isArray(S[x])?S[x]:[S[x]];for(let b=0,R=B.length;b<R;b++){let F=B[b],O=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(S[x])||Array.isArray(F.value),z=_;for(let U=0,Z=O.length;U<Z;U++){let k=O[U],Y=g(k,I),H=_%M,K=H%Y.boundary,re=H+K;_+=K,re!==0&&M-re<Y.storage&&(_+=M-re),U===0&&(z=_),_+=Y.storage}let G=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new G((_-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let E=_%M;return E>0&&(_+=M-E),v.__size=_,v.__cache={},this}function g(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(v){let S=v.target;S.removeEventListener("dispose",p),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:m}}var jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function $v(){return Ci===null&&(Ci=new Yn(jv,16,16,Pn,Ct),Ci.name="DFG_LUT",Ci.minFilter=yt,Ci.magFilter=yt,Ci.wrapS=On,Ci.wrapT=On,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var sc=class{constructor(e={}){let{canvas:t=xd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:A=Xe}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=A,p=new Set([Ol,Ul,Nl]),m=new Set([Xe,zn,$i,er,Ll,Fl]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},M=null,E=null,x=[],y=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1,F=null,O=null,I=null,z=null;this._outputColorSpace=xt;let G=0,U=0,Z=null,k=-1,Y=null,H=new ot,K=new ot,re=null,W=new xe(0),ie=0,he=t.width,we=t.height,te=1,Ie=null,Ae=null,Be=new ot(0,0,he,we),je=new ot(0,0,he,we),Qe=!1,Ve=new Jn,Gt=new gl,Qt=!1,Pe=!1,qe=new De,pt=new D,rt=new ot,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function Yt(){return Z===null?te:1}let N=n;function sn(C,L){return t.getContext(C,L)}let Pt,ze,oe,vt,Re,ke,T,w,V,le,ne,ae,me,ee,j,fe,P,$,J,ve,ce,ge,Ne;try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",pe,!1),N===null){let L="webgl2";if(N=sn(L,C),N===null)throw sn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(C){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),We("WebGLRenderer: "+C.message),C}function et(){Pt=new hx(N),Pt.init(),ce=new Kv(N,Pt),ze=new $1(N,Pt,e,ce),oe=new Hv(N,Pt),ze.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),O=N.createFramebuffer(),I=N.createFramebuffer(),z=N.createFramebuffer(),vt=new dx(N),Re=new Bv,ke=new Wv(N,Pt,oe,Re,ze,ce,vt),T=new cx(b),w=new A0(N),ge=new Z1(N,w),V=new ux(N,w,vt,ge),le=new Ax(N,V,w,ge,vt),$=new px(N,ze,ke),j=new ex(Re),ne=new Tv(b,T,Pt,ze,ge,j),ae=new Jv(b,Re),me=new Dv,ee=new Ov(Pt),P=new J1(b,T,oe,le,d,l),fe=new Vv(b,le,ze),Ne=new Zv(N,vt,ze,oe),J=new j1(N,Pt,vt),ve=new fx(N,Pt,vt),vt.programs=ne.programs,b.capabilities=ze,b.extensions=Pt,b.properties=Re,b.renderLists=me,b.shadowMap=fe,b.state=oe,b.info=vt}g!==Xe&&(B=new gx(g,t.width,t.height,a,i,r));let ue=new Vh(b,N);this.xr=ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=Pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(C){C!==void 0&&(te=C,this.setSize(he,we,!1))},this.getSize=function(C){return C.set(he,we)},this.setSize=function(C,L,q=!0){if(ue.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}he=C,we=L,t.width=Math.floor(C*te),t.height=Math.floor(L*te),q===!0&&(t.style.width=C+"px",t.style.height=L+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,C,L)},this.getDrawingBufferSize=function(C){return C.set(he*te,we*te).floor()},this.setDrawingBufferSize=function(C,L,q){he=C,we=L,te=q,t.width=Math.floor(C*q),t.height=Math.floor(L*q),this.setViewport(0,0,C,L)},this.setEffects=function(C){if(g===Xe){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let L=0;L<C.length;L++)if(C[L].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(Be)},this.setViewport=function(C,L,q,Q){C.isVector4?Be.set(C.x,C.y,C.z,C.w):Be.set(C,L,q,Q),oe.viewport(H.copy(Be).multiplyScalar(Yt()).round())},this.getScissor=function(C){return C.copy(je)},this.setScissor=function(C,L,q,Q){C.isVector4?je.set(C.x,C.y,C.z,C.w):je.set(C,L,q,Q),oe.scissor(K.copy(je).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(C){oe.setScissorTest(Qe=C)},this.setOpaqueSort=function(C){Ie=C},this.setTransparentSort=function(C){Ae=C},this.getClearColor=function(C){return C.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(C=!0,L=!0,q=!0){let Q=0;if(C){let X=!1;if(Z!==null){let se=Z.texture.format;X=p.has(se)}if(X){let se=Z.texture.type,Ee=m.has(se),de=P.getClearColor(),Se=P.getClearAlpha(),Fe=de.r,He=de.g,Ye=de.b;Ee?(v[0]=Fe,v[1]=He,v[2]=Ye,v[3]=Se,N.clearBufferuiv(N.COLOR,0,v)):(S[0]=Fe,S[1]=He,S[2]=Ye,S[3]=Se,N.clearBufferiv(N.COLOR,0,S))}else Q|=N.COLOR_BUFFER_BIT}L&&(Q|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),F=C},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),P.dispose(),me.dispose(),ee.dispose(),ke.dispose(),Re.dispose(),T.dispose(),le.dispose(),V.dispose(),ge.dispose(),Ne.dispose(),ne.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",pr),ue.removeEventListener("sessionend",di),En.stop()};function _e(C){C.preventDefault(),zo("WebGLRenderer: Context Lost."),R=!0}function Ge(){zo("WebGLRenderer: Context Restored."),R=!1;let C=vt.autoReset,L=fe.enabled,q=fe.autoUpdate,Q=fe.needsUpdate,X=fe.type;et(),vt.autoReset=C,fe.enabled=L,fe.autoUpdate=q,fe.needsUpdate=Q,fe.type=X}function pe(C){We("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function lt(C){let L=C.target;L.removeEventListener("dispose",lt),$e(L)}function $e(C){Rn(C),Re.remove(C)}function Rn(C){let L=Re.get(C).programs;L!==void 0&&(L.forEach(function(q){ne.releaseProgram(q)}),C.isShaderMaterial&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,L,q,Q,X,se){L===null&&(L=Xt);let Ee=X.isMesh&&X.matrixWorld.determinantAffine()<0,de=Wt(C,L,q,Q,X);oe.setMaterial(Q,Ee);let Se=q.index,Fe=1;if(Q.wireframe===!0){if(Se=V.getWireframeAttribute(q),Se===void 0)return;Fe=2}let He=q.drawRange,Ye=q.attributes.position,Ce=He.start*Fe,it=(He.start+He.count)*Fe;se!==null&&(Ce=Math.max(Ce,se.start*Fe),it=Math.min(it,(se.start+se.count)*Fe)),Se!==null?(Ce=Math.max(Ce,0),it=Math.min(it,Se.count)):Ye!=null&&(Ce=Math.max(Ce,0),it=Math.min(it,Ye.count));let Dt=it-Ce;if(Dt<0||Dt===1/0)return;ge.setup(X,Q,de,q,Se);let St,wt=J;if(Se!==null&&(St=w.get(Se),wt=ve,wt.setIndex(St)),X.isMesh)Q.wireframe===!0?(oe.setLineWidth(Q.wireframeLinewidth*Yt()),wt.setMode(N.LINES)):wt.setMode(N.TRIANGLES);else if(X.isLine){let rn=Q.linewidth;rn===void 0&&(rn=1),oe.setLineWidth(rn*Yt()),X.isLineSegments?wt.setMode(N.LINES):X.isLineLoop?wt.setMode(N.LINE_LOOP):wt.setMode(N.LINE_STRIP)}else X.isPoints?wt.setMode(N.POINTS):X.isSprite&&wt.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))wt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let rn=X._multiDrawStarts,Le=X._multiDrawCounts,Jt=X._multiDrawCount,mt=Se?w.get(Se).bytesPerElement:1,Cn=Re.get(Q).currentProgram.getUniforms();for(let on=0;on<Jt;on++)Cn.setValue(N,"_gl_DrawID",on),wt.render(rn[on]/mt,Le[on])}else if(X.isInstancedMesh)wt.renderInstances(Ce,Dt,X.count);else if(q.isInstancedBufferGeometry){let rn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Le=Math.min(q.instanceCount,rn);wt.renderInstances(Ce,Dt,Le)}else wt.render(Ce,Dt)};function Rs(C,L,q,Q){F!==null&&C.isNodeMaterial&&F.setObject(Q,C),Qt===!0&&j.setState(C,q,!1),C.transparent===!0&&C.side===bt&&C.forceSinglePass===!1?(C.side=mn,C.needsUpdate=!0,Ds(C,L,Q),C.side=yi,C.needsUpdate=!0,Ds(C,L,Q),C.side=bt):Ds(C,L,Q)}this.compile=function(C,L,q=null){q===null&&(q=C),F!==null&&F.renderStart(C,L,q),E=ee.get(q),E.init(L),y.push(E),q.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),C!==q&&C.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Pe=this.localClippingEnabled,Qt=j.init(this.clippingPlanes,Pe),Qt===!0&&j.setGlobalState(this.clippingPlanes,L),F!==null&&fe.render(E.state.shadowsArray,q,L);let Q=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let se=X.material;if(se)if(Array.isArray(se))for(let Ee=0;Ee<se.length;Ee++){let de=se[Ee];Rs(de,q,L,X),Q.add(de)}else Rs(se,q,L,X),Q.add(se)}),E=y.pop(),F!==null&&F.renderEnd(),Q},this.compileAsync=function(C,L,q=null){let Q=this.compile(C,L,q);return new Promise(X=>{function se(){if(Q.forEach(function(Ee){let Se=Re.get(Ee).currentProgram;(Se===void 0||Se.isReady())&&Q.delete(Ee)}),Q.size===0){X(C);return}setTimeout(se,10)}Pt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ct=null;function dr(C){ct&&ct(C)}function pr(){En.stop()}function di(){En.start()}let En=new Xd;En.setAnimationLoop(dr),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(C){ct=C,ue.setAnimationLoop(C),C===null?En.stop():En.start()},ue.addEventListener("sessionstart",pr),ue.addEventListener("sessionend",di),this.render=function(C,L){if(L!==void 0&&L.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;F!==null&&F.renderStart(C,L);let q=ue.enabled===!0&&ue.isPresenting===!0,Q=B!==null&&(Z===null||q)&&B.begin(b,Z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(L),L=ue.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,L,Z),E=ee.get(C,y.length),E.init(L),E.state.textureUnits=ke.getTextureUnits(),y.push(E),qe.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Gt.setFromArrayCamera(L):Ve.setFromProjectionMatrix(qe,qn,L.reversedDepth),Pe=this.localClippingEnabled,Qt=j.init(this.clippingPlanes,Pe),M=me.get(C,x.length),M.init(),x.push(M),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ee=b.xr.getDepthSensingMesh();Ee!==null&&Ar(Ee,L,-1/0,b.sortObjects)}Ar(C,L,0,b.sortObjects),M.finish(),F!==null&&F.updateLights(E.state.lightsArray),b.sortObjects===!0&&M.sort(Ie,Ae),Ht=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ht&&P.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&j.beginShadows();let X=E.state.shadowsArray;if(fe.render(X,C,L),Qt===!0&&j.endShadows(),(Q&&B.hasRenderPass())===!1){let Ee=M.opaque,de=M.transmissive;if(E.setupLights(),L.isArrayCamera){let Se=L.cameras;if(de.length>0)for(let Fe=0,He=Se.length;Fe<He;Fe++){let Ye=Se[Fe];Ta(Ee,de,C,Ye)}Ht&&P.render(C);for(let Fe=0,He=Se.length;Fe<He;Fe++){let Ye=Se[Fe];Co(M,C,Ye,Ye.viewport)}}else de.length>0&&Ta(Ee,de,C,L),Ht&&P.render(C),Co(M,C,L)}Z!==null&&U===0&&(ke.updateMultisampleRenderTarget(Z),ke.updateRenderTargetMipmap(Z)),Q&&B.end(b),C.isScene===!0&&C.onAfterRender(b,C,L),ge.resetDefaultState(),k=-1,Y=null,y.pop(),y.length>0?(E=y[y.length-1],ke.setTextureUnits(E.state.textureUnits),Qt===!0&&j.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,F!==null&&F.renderEnd()};function Ar(C,L,q,Q){if(C.visible===!1)return;if(C.layers.test(L.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(L);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){let Ee=L.isArrayCamera?Gt:Ve;if(!C.frustumCulled||C.intersectsFrustum(Ee)){Q&&rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(qe);let de=le.update(C),Se=C.material;Se.visible&&M.push(C,de,Se,q,rt.z,null,L)}}else if(C.isMesh||C.isLine||C.isPoints){let Ee=L.isArrayCamera?Gt:Ve;if(!C.frustumCulled||C.intersectsFrustum(Ee)){let de=le.update(C),Se=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),rt.copy(C.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),rt.copy(de.boundingSphere.center)),rt.applyMatrix4(C.matrixWorld).applyMatrix4(qe)),Array.isArray(Se)){let Fe=de.groups;for(let He=0,Ye=Fe.length;He<Ye;He++){let Ce=Fe[He],it=Se[Ce.materialIndex];it&&it.visible&&M.push(C,de,it,q,rt.z,Ce,L)}}else Se.visible&&M.push(C,de,Se,q,rt.z,null,L)}}}let se=C.children;for(let Ee=0,de=se.length;Ee<de;Ee++)Ar(se[Ee],L,q,Q)}function Co(C,L,q,Q){let{opaque:X,transmissive:se,transparent:Ee}=C;E.setupLightsView(q),Qt===!0&&j.setGlobalState(b.clippingPlanes,q),Q&&oe.viewport(H.copy(Q)),X.length>0&&mr(X,L,q),se.length>0&&mr(se,L,q),Ee.length>0&&mr(Ee,L,q),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Ta(C,L,q,Q){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){let Ce=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new Lt(1,1,{generateMipmaps:!0,type:Ce?Ct:Xe,minFilter:hn,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let se=E.state.transmissionRenderTarget[Q.id],Ee=Q.viewport||H;se.setSize(Ee.z*b.transmissionResolutionScale,Ee.w*b.transmissionResolutionScale);let de=b.getRenderTarget(),Se=b.getActiveCubeFace(),Fe=b.getActiveMipmapLevel();b.setRenderTarget(se),b.getClearColor(W),ie=b.getClearAlpha(),ie<1&&b.setClearColor(16777215,.5),b.clear(),Ht&&P.render(q);let He=b.toneMapping;b.toneMapping=Si;let Ye=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),Qt===!0&&j.setGlobalState(b.clippingPlanes,Q),mr(C,q,Q),ke.updateMultisampleRenderTarget(se),ke.updateRenderTargetMipmap(se),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let it=0,Dt=L.length;it<Dt;it++){let St=L[it],{object:wt,geometry:rn,material:Le,group:Jt}=St;if(Le.side===bt&&wt.layers.test(Q.layers)){let mt=Le.side;Le.side=mn,Le.needsUpdate=!0,wo(wt,q,Q,rn,Le,Jt),Le.side=mt,Le.needsUpdate=!0,Ce=!0}}Ce===!0&&(ke.updateMultisampleRenderTarget(se),ke.updateRenderTargetMipmap(se))}b.setRenderTarget(de,Se,Fe),b.setClearColor(W,ie),Ye!==void 0&&(Q.viewport=Ye),b.toneMapping=He}function mr(C,L,q){let Q=L.isScene===!0?L.overrideMaterial:null;for(let X=0,se=C.length;X<se;X++){let Ee=C[X],{object:de,geometry:Se,group:Fe}=Ee,He=Ee.material;He.allowOverride===!0&&Q!==null&&(He=Q),de.layers.test(q.layers)&&wo(de,L,q,Se,He,Fe)}}function wo(C,L,q,Q,X,se){F!==null&&X.isNodeMaterial&&F.setObject(C,X),C.onBeforeRender(b,L,q,Q,X,se),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(b,L,q,Q,C,se),X.transparent===!0&&X.side===bt&&X.forceSinglePass===!1?(X.side=mn,X.needsUpdate=!0,b.renderBufferDirect(q,L,Q,X,C,se),X.side=yi,X.needsUpdate=!0,b.renderBufferDirect(q,L,Q,X,C,se),X.side=bt):b.renderBufferDirect(q,L,Q,X,C,se),C.onAfterRender(b,L,q,Q,X,se)}function Ba(C){let L=0;for(let q of C)q.texture!==null&&L++;return L}function Ds(C,L,q){L.isScene!==!0&&(L=Xt);let Q=Re.get(C),X=E.state.lights,se=E.state.shadowsArray,Ee=X.state.version,de=ne.getParameters(C,X.state,se,L,q,E.state.lightProbeGridArray),Se=ne.getProgramCacheKey(de),Fe=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?L.environment:null,Q.fog=L.fog;let He=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=T.get(C.envMap||Q.environment,He),Q.envMapRotation=Q.environment!==null&&C.envMap===null?L.environmentRotation:C.envMapRotation,Fe===void 0&&(C.addEventListener("dispose",lt),Fe=new Map,Q.programs=Fe,Q.programVariants=new Map);let Ye=Fe.get(Se);if(Ye!==void 0){if(Q.currentProgram===Ye&&Q.lightsStateVersion===Ee)return Te(C,de),Ye}else de.uniforms=ne.getUniforms(C),F!==null&&C.isNodeMaterial&&F.build(C,q,de),C.onBeforeCompile(de,b),Ye=ne.acquireProgram(de,Se),Fe.set(Se,Ye),Q.uniforms=de.uniforms;let Ce=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ce.clippingPlanes=j.uniform),Te(C,de),Q.needsLights=Rt(C),Q.lightsStateVersion=Ee,Q.needsLights&&(Ce.ambientLightColor.value=X.state.ambient,Ce.lightProbe.value=X.state.probe,Ce.sunLights.value=X.state.sun,Ce.sunLightShadows.value=X.state.sunShadow,Ce.directionalLights.value=X.state.directional,Ce.directionalLightShadows.value=X.state.directionalShadow,Ce.spotLights.value=X.state.spot,Ce.spotLightShadows.value=X.state.spotShadow,Ce.rectAreaLights.value=X.state.rectArea,Ce.ltc_1.value=X.state.rectAreaLTC1,Ce.ltc_2.value=X.state.rectAreaLTC2,Ce.pointLights.value=X.state.point,Ce.pointLightShadows.value=X.state.pointShadow,Ce.hemisphereLights.value=X.state.hemi,Ce.sunShadowMatrix.value=X.state.sunShadowMatrix,Ce.sunShadowCascade.value=X.state.sunShadowCascade,Ce.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ce.spotLightMatrix.value=X.state.spotLightMatrix,Ce.spotLightMap.value=X.state.spotLightMap,Ce.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.numLightProbeGrids=Ba(E.state.lightProbeGridArray),Q.currentProgram=Ye,Q.uniformsList=null,Ye}function Ue(C,L,q,Q,X){let se=Re.get(C),Ee=se.currentProgram.id+","+Q+","+X,de=se.programVariants.get(Ee);return de===void 0?(de=Ds(C,L,q),se.programVariants.set(Ee,de)):(se.currentProgram=de,se.uniformsList=null,se.outputColorSpace=Q,se.toneMapping=X),de}function _t(C){if(C.uniformsList===null){let L=C.currentProgram.getUniforms();C.uniformsList=go.seqWithValue(L.seq,C.uniforms)}return C.uniformsList}function Te(C,L){let q=Re.get(C);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function Wt(C,L,q,Q,X){L.isScene!==!0&&(L=Xt),ke.resetTextureUnits();let se=L.fog,Ee=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?L.environment:null,de=Z===null?b.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:st.workingColorSpace,Se=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Fe=T.get(Q.envMap||Ee,Se),He=Q.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ye=!!q.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ce=!!q.morphAttributes.position,it=!!q.morphAttributes.normal,Dt=!!q.morphAttributes.color,St=Si;Q.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(St=b.toneMapping);let wt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rn=wt!==void 0?wt.length:0,Le=Re.get(Q),Jt=E.state.lights;if(Qt===!0&&(Pe===!0||C!==Y)){let gt=C===Y&&Q.id===k;j.setState(Q,C,gt)}let mt=!1,Cn=!1;Q.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Jt.state.version||X.isBatchedMesh&&Le.batching===!1||!X.isBatchedMesh&&Le.batching===!0||X.isBatchedMesh&&Le.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Le.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Le.instancing===!1||!X.isInstancedMesh&&Le.instancing===!0||X.isSkinnedMesh&&Le.skinning===!1||!X.isSkinnedMesh&&Le.skinning===!0||X.isInstancedMesh&&Le.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Le.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Le.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Le.instancingMorph===!1&&X.morphTexture!==null||Le.envMap!==Fe||Q.fog===!0&&Le.fog!==se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==j.numPlanes||Le.numIntersection!==j.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==Ye||Le.morphTargets!==Ce||Le.morphNormals!==it||Le.morphColors!==Dt||Le.morphTargetsCount!==rn||Le.numLightProbeGrids!==Ba(E.state.lightProbeGridArray)?mt=!0:(Le.outputColorSpace!==de||Le.toneMapping!==St)&&(Cn=!0):(mt=!0,Le.__version=Q.version);let on=Le.currentProgram;(mt===!0||Cn===!0)&&(on=Cn===!0?Ue(Q,L,X,de,St):Ds(Q,L,X),F&&Q.isNodeMaterial&&F.onUpdateProgram(Q,on,Le));let Ps=!1,pi=!1,Di=!1,Me=on.getUniforms(),Je=Le.uniforms;if(oe.useProgram(on.program)&&(Ps=!0,pi=!0,Di=!0),Q.id!==k&&(k=Q.id,pi=!0),Ps||Y!==C){oe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Me.setValue(N,"projectionMatrix",C.projectionMatrix),Me.setValue(N,"viewMatrix",C.matrixWorldInverse);let kt=Me.map.cameraPosition;kt!==void 0&&kt.setValue(N,pt.setFromMatrixPosition(C.matrixWorld)),ze.logarithmicDepthBuffer&&Me.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Me.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),Y!==C&&(Y=C,pi=!0,Di=!0)}if(Le.needsLights&&(Jt.state.sunShadowMap.length>0&&Me.setValue(N,"sunShadowMap",Jt.state.sunShadowMap,ke),Jt.state.directionalShadowMap.length>0&&Me.setValue(N,"directionalShadowMap",Jt.state.directionalShadowMap,ke),Jt.state.spotShadowMap.length>0&&Me.setValue(N,"spotShadowMap",Jt.state.spotShadowMap,ke),Jt.state.pointShadowMap.length>0&&Me.setValue(N,"pointShadowMap",Jt.state.pointShadowMap,ke)),X.isSkinnedMesh){Me.setOptional(N,X,"bindMatrix"),Me.setOptional(N,X,"bindMatrixInverse");let gt=X.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),Me.setValue(N,"boneTexture",gt.boneTexture,ke))}X.isBatchedMesh&&(Me.setOptional(N,X,"batchingTexture"),Me.setValue(N,"batchingTexture",X._matricesTexture,ke),Me.setOptional(N,X,"batchingIdTexture"),Me.setValue(N,"batchingIdTexture",X._indirectTexture,ke),Me.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&Me.setValue(N,"batchingColorTexture",X._colorsTexture,ke));let Ft=q.morphAttributes;if((Ft.position!==void 0||Ft.normal!==void 0||Ft.color!==void 0)&&$.update(X,q,on),(pi||Le.receiveShadow!==X.receiveShadow)&&(Le.receiveShadow=X.receiveShadow,Me.setValue(N,"receiveShadow",X.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&L.environment!==null&&(Je.envMapIntensity.value=L.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=$v()),pi){if(Me.setValue(N,"toneMappingExposure",b.toneMappingExposure),Le.needsLights&&At(Je,Di),se&&Q.fog===!0&&ae.refreshFogUniforms(Je,se),ae.refreshMaterialUniforms(Je,Q,te,we,E.state.transmissionRenderTarget[C.id]),Le.needsLights&&Le.numLightProbeGrids>0){let gt=_,kt=0;for(let Wn of E.state.lightProbeGridArray)Wn.texture!==null&&(gt.textures[kt]=Wn.texture,gt.min[kt]=Wn.boundingBox.min,gt.max[kt]=Wn.boundingBox.max,gt.resolution[kt]=Wn.resolution,kt++);for(let Wn in gt)gt[Wn].length=kt;Je.probesSH.value=gt.textures,Je.probesMin.value=gt.min,Je.probesMax.value=gt.max,Je.probesResolution.value=gt.resolution}go.upload(N,_t(Le),Je,ke)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(go.upload(N,_t(Le),Je,ke),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Me.setValue(N,"center",X.center),Me.setValue(N,"modelViewMatrix",X.modelViewMatrix),Me.setValue(N,"normalMatrix",X.normalMatrix),Me.setValue(N,"modelMatrix",X.matrixWorld),Q.uniformsGroups!==void 0){let gt=Q.uniformsGroups;for(let kt=0,Wn=gt.length;kt<Wn;kt++){let bo=gt[kt];Ne.update(bo,on),Ne.bind(bo,on)}}return on}function At(C,L){C.ambientLightColor.needsUpdate=L,C.lightProbe.needsUpdate=L,C.sunLights.needsUpdate=L,C.sunLightShadows.needsUpdate=L,C.directionalLights.needsUpdate=L,C.directionalLightShadows.needsUpdate=L,C.pointLights.needsUpdate=L,C.pointLightShadows.needsUpdate=L,C.spotLights.needsUpdate=L,C.spotLightShadows.needsUpdate=L,C.rectAreaLights.needsUpdate=L,C.hemisphereLights.needsUpdate=L}function Rt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(C,L,q){let Q=Re.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Re.get(C.texture).__webglTexture=L,Re.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:q,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,L){let q=Re.get(C);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(C,L=0,q=0){Z=C,G=L,U=q;let Q=null,X=!1,se=!1;if(C){let de=Re.get(C);if(de.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(N.FRAMEBUFFER,de.__webglFramebuffer),H.copy(C.viewport),K.copy(C.scissor),re=C.scissorTest,oe.viewport(H),oe.scissor(K),oe.setScissorTest(re),k=-1;return}else if(de.__webglFramebuffer===void 0)ke.setupRenderTarget(C);else if(de.__hasExternalTextures)ke.rebindTextures(C,Re.get(C.texture).__webglTexture,Re.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let He=C.depthTexture;if(de.__boundDepthTexture!==He){if(He!==null&&Re.has(He)&&(C.width!==He.image.width||C.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(C)}}let Se=C.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(se=!0);let Fe=Re.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Fe[L])?Q=Fe[L][q]:Q=Fe[L],X=!0):C.samples>0&&ke.useMultisampledRTT(C)===!1?Q=Re.get(C).__webglMultisampledFramebuffer:Array.isArray(Fe)?Q=Fe[q]:Q=Fe,H.copy(C.viewport),K.copy(C.scissor),re=C.scissorTest}else H.copy(Be).multiplyScalar(te).floor(),K.copy(je).multiplyScalar(te).floor(),re=Qe;if(q!==0&&(Q=O),oe.bindFramebuffer(N.FRAMEBUFFER,Q)&&oe.drawBuffers(C,Q),oe.viewport(H),oe.scissor(K),oe.setScissorTest(re),X){let de=Re.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,q)}else if(se){let de=L;for(let Se=0;Se<C.textures.length;Se++){let Fe=Re.get(C.textures[Se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Se,Fe.__webglTexture,q,de)}}else if(C!==null&&q!==0){let de=Re.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,q)}k=-1};function fn(C){let L=Re.get(C);return(L.__readFormat!==C.format||L.__readType!==C.type)&&(L.__readFormat=C.format,L.__readType=C.type,L.__formatReadable=ze.textureFormatReadable(C.format),L.__typeReadable=ze.textureTypeReadable(C.type)),L}this.readRenderTargetPixels=function(C,L,q,Q,X,se,Ee,de=0){if(!(C&&C.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Se=Se[Ee],Array.isArray(Se)&&(Se=Se[0])),Se){oe.bindFramebuffer(N.FRAMEBUFFER,Se);try{let Fe=C.textures[de],He=Fe.format,Ye=Fe.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ce=fn(Fe);if(Ce.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=C.width-Q&&q>=0&&q<=C.height-X&&N.readPixels(L,q,Q,X,ce.convert(He),ce.convert(Ye),se)}finally{let Fe=Z!==null?Re.get(Z).__webglFramebuffer:null;oe.bindFramebuffer(N.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(C,L,q,Q,X,se,Ee,de=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ee!==void 0&&(Se=Se[Ee],Array.isArray(Se)&&(Se=Se[0])),Se)if(L>=0&&L<=C.width-Q&&q>=0&&q<=C.height-X){oe.bindFramebuffer(N.FRAMEBUFFER,Se);let Fe=C.textures[de],He=Fe.format,Ye=Fe.type;C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ce=fn(Fe);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.bufferData(N.PIXEL_PACK_BUFFER,se.byteLength,N.STREAM_READ),N.readPixels(L,q,Q,X,ce.convert(He),ce.convert(Ye),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Dt=Z!==null?Re.get(Z).__webglFramebuffer:null;oe.bindFramebuffer(N.FRAMEBUFFER,Dt);let St=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _d(N,St,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,it),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,se),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(it),N.deleteSync(St),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,L=null,q=0){let Q=Math.pow(2,-q),X=Math.floor(C.image.width*Q),se=Math.floor(C.image.height*Q),Ee=L!==null?L.x:0,de=L!==null?L.y:0;ke.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Ee,de,X,se),oe.unbindTexture()},this.copyTextureToTexture=function(C,L,q=null,Q=null,X=0,se=0){let Ee,de,Se,Fe,He,Ye,Ce,it,Dt,St=C.isCompressedTexture?C.mipmaps[se]:C.image;if(q!==null)Ee=q.max.x-q.min.x,de=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,He=q.min.y,Ye=q.isBox3?q.min.z:0;else{let Me=Math.pow(2,-X);Ee=Math.floor(St.width*Me),de=Math.floor(St.height*Me),C.isDataArrayTexture?Se=St.depth:C.isData3DTexture?Se=Math.floor(St.depth*Me):Se=1,Fe=0,He=0,Ye=0}Q!==null?(Ce=Q.x,it=Q.y,Dt=Q.z):(Ce=0,it=0,Dt=0);let wt=ce.convert(L.format),rn=ce.convert(L.type),Le;L.isData3DTexture?(ke.setTexture3D(L,0),Le=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ke.setTexture2DArray(L,0),Le=N.TEXTURE_2D_ARRAY):(ke.setTexture2D(L,0),Le=N.TEXTURE_2D),oe.activeTexture(N.TEXTURE0),oe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),oe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),oe.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Jt=oe.getParameter(N.UNPACK_ROW_LENGTH),mt=oe.getParameter(N.UNPACK_IMAGE_HEIGHT),Cn=oe.getParameter(N.UNPACK_SKIP_PIXELS),on=oe.getParameter(N.UNPACK_SKIP_ROWS),Ps=oe.getParameter(N.UNPACK_SKIP_IMAGES);oe.pixelStorei(N.UNPACK_ROW_LENGTH,St.width),oe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St.height),oe.pixelStorei(N.UNPACK_SKIP_PIXELS,Fe),oe.pixelStorei(N.UNPACK_SKIP_ROWS,He),oe.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye);let pi=C.isDataArrayTexture||C.isData3DTexture,Di=L.isDataArrayTexture||L.isData3DTexture;if(C.isDepthTexture){let Me=Re.get(C),Je=Re.get(L),Ft=Re.get(Me.__renderTarget),gt=Re.get(Je.__renderTarget);oe.bindFramebuffer(N.READ_FRAMEBUFFER,Ft.__webglFramebuffer),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let kt=0;kt<Se;kt++)pi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(C).__webglTexture,X,Ye+kt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(L).__webglTexture,se,Dt+kt)),N.blitFramebuffer(Fe,He,Fe+Ee,He+de,Ce,it,Ce+Ee,it+de,N.DEPTH_BUFFER_BIT,N.NEAREST);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||Re.has(C)){let Me=Re.get(C),Je=Re.get(L);oe.bindFramebuffer(N.READ_FRAMEBUFFER,I),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,z);for(let Ft=0;Ft<Se;Ft++)pi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.__webglTexture,X,Ye+Ft):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Me.__webglTexture,X),Di?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Je.__webglTexture,se,Dt+Ft):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Je.__webglTexture,se),X!==0?N.blitFramebuffer(Fe,He,Fe+Ee,He+de,Ce,it,Ce+Ee,it+de,N.COLOR_BUFFER_BIT,N.NEAREST):Di?N.copyTexSubImage3D(Le,se,Ce,it,Dt+Ft,Fe,He,Ee,de):N.copyTexSubImage2D(Le,se,Ce,it,Fe,He,Ee,de);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Di?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Le,se,Ce,it,Dt,Ee,de,Se,wt,rn,St.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Le,se,Ce,it,Dt,Ee,de,Se,wt,St.data):N.texSubImage3D(Le,se,Ce,it,Dt,Ee,de,Se,wt,rn,St):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,se,Ce,it,Ee,de,wt,rn,St.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,se,Ce,it,St.width,St.height,wt,St.data):N.texSubImage2D(N.TEXTURE_2D,se,Ce,it,Ee,de,wt,rn,St);oe.pixelStorei(N.UNPACK_ROW_LENGTH,Jt),oe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt),oe.pixelStorei(N.UNPACK_SKIP_PIXELS,Cn),oe.pixelStorei(N.UNPACK_SKIP_ROWS,on),oe.pixelStorei(N.UNPACK_SKIP_IMAGES,Ps),se===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Le),oe.unbindTexture()},this.initRenderTarget=function(C){Re.get(C).__webglFramebuffer===void 0&&ke.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ke.setTextureCube(C,0):C.isData3DTexture?ke.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ke.setTexture2DArray(C,0):ke.setTexture2D(C,0),oe.unbindTexture()},this.resetState=function(){G=0,U=0,Z=null,oe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Ln=9742777,Hn=1582644,Fn=857377,e_=15661052,t_=1208955;function Wh(s,e){let t=document.createElement("canvas");t.width=s,t.height=e;let n=new $t(t);return n.colorSpace=xt,n.anisotropy=4,n}function sp(){let s=[],e=[],t=[],n=[],i=new xe;function r(h,u,f,A,d,g){let p=s.length/3;s.push(...h,...u,...f,...A),n.push(p,p+1,p+2,p,p+2,p+3),i.set(d);for(let m=0;m<4;m++)e.push(i.r,i.g,i.b);if(g===void 0)for(let m=0;m<4;m++)t.push(.75,.041);else{let[m,v,S,_]=g;t.push(m,v,m+S,v,m+S,v+_,m,v+_)}}function o(h,u,f,A,d,g,p){let m=h-A/2,v=h+A/2,S=u-d/2,_=u+d/2,M=f-g/2,E=f+g/2,x=[m,S,M],y=[v,S,M],B=[v,_,M],b=[m,_,M],R=[m,S,E],F=[v,S,E],O=[v,_,E],I=[m,_,E];r(y,x,b,B,p),r(R,F,O,I,p),r(x,R,I,b,p),r(F,y,B,O,p),r(b,I,O,B,p),r(R,x,y,F,p)}function a(h,u,f,A,d=f,g=6){let p=new D().subVectors(new D(...u),new D(...h)).normalize(),m=new D(0,1,0);Math.abs(p.y)>.96&&m.set(1,0,0),m.cross(p).normalize();let v=new D().crossVectors(p,m),S,_,M=(E,x,y,B)=>[E[0]+x*(y*m.x+B*v.x),E[1]+x*(y*m.y+B*v.y),E[2]+x*(y*m.z+B*v.z)];for(let E=0;E<=g;E++){let x=Math.PI*2*E/g,y=Math.cos(x),B=Math.sin(x),b=M(h,f,y,B),R=M(u,d,y,B);E&&r(S,b,R,_,A),S=b,_=R}}function l(h,u,f,A,d,g,p){let m=Math.cos(g)*A/2,v=Math.sin(g)*A/2,S=u+d/2,_=u-d/2;r([h+m,_,f-v],[h-m,_,f+v],[h-m,S,f+v],[h+m,S,f-v],16777215,p)}function c(){let h=new nt;return h.setAttribute("position",new tt(s,3)),h.setAttribute("color",new tt(e,3)),h.setAttribute("uv",new tt(t,2)),h.setIndex(n),h.computeVertexNormals(),h}return{quad:r,box:o,bar:a,panel:l,finish:c}}function n_(){let s=Wh(1024,512),e=s.image.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,1024,512);let t=["SKI TEAM","RACE SERVICE","STREFA MEDIÓW","ZAWODNICY","SLATNAR","WORLD RACE","FLIGHT ELITE"],n=["#0f4264","#0b6066","#143444","#0b6066","#ffcc1a","#db3b33","#1668ae"];for(let[i,r]of t.entries())e.save(),e.translate(i%2*512,(i>>1)*128),e.fillStyle=n[i],e.fillRect(0,0,512,128),e.fillStyle=i===4?"#152744":"#f6fcff",e.font="italic 900 66px Arial, sans-serif",e.textAlign="center",e.fillText(r,255,86,430),e.restore();return e.fillStyle="#15394b",e.fillRect(512,384,512,80),e.fillStyle="white",e.textAlign="center",e.font="italic 900 46px Arial, sans-serif",e.fillText("TV    /    FOTO",637,441,208),e.fillText("SERWIS",895,441,209),s.needsUpdate=!0,s}var Hh=s=>[s%2*.5+.01,.75-(s>>1)*.25+.015,.48,.22];function i_(){let{quad:s,box:e,bar:t,panel:n,finish:i}=sp(),r=sp();function o(d,g,p,m){let v=d-1.54,S=d+1.54,_=8.23,M=10.55,E=2.39;for(let O of[v+.08,S-.08])for(let I of[_+.1,M-.1])t([O,0,I],[O,E,I],.031,Ln),e(O,.057,I,.15,.114,.15,Hn),t([O,1.94,I],[O+Math.sign(d-O)*.55,E,I],.021,Ln);let x=[v,E,_],y=[S,E,_],B=[S,E,M],b=[v,E,M],R=[d-.42,3.06,9.39],F=[d+.42,3.06,9.39];s(x,R,F,y,g),s(y,F,[d+.42,3.06,9.4],B,g),s(B,F,R,b,g),s(b,R,[d-.42,3.06,9.38],x,g);for(let[O,I]of[[x,R],[b,R],[y,F],[B,F],[R,F]])t(O,I,.017,p);e(d,E-.137,_,3.08,.274,.028,g),e(d,E-.27,_,3.08,.036,.035,p),n(d,E-.129,_-.016,1.48,.232,0,Hh(m));for(let O of[v,S])e(O,E-.133,9.39,.017,.266,2.32,g);e(d,1.17,10.48,2.91,2.34,.04,g),e(d,1.29,10.454,2.92,.1,.02,p),e(d,.025,9.42,3.03,.05,2.18,Hn)}o(-6.42,1000036,15282506,0),o(-3.29,745574,7794126,1);for(let d of[-7.64,-6.22])e(d,.62,8.85,.052,1.16,.06,Ln),e(d,.104,8.85,.07,.07,.58,Ln);for(let d of[.22,1.12])e(-6.93,d,8.81,1.55,.085,.064,Hn);for(let d=0;d<6;d++){let g=-7.48+d*.215,p=8.9,m=[16763930,14367539,1468590][d>>1],v=2.04+.045*(d>>1);e(g,v/2+.065,p,.116,v-.03,.025,m),e(g,.61,p-.019,.081,.19,.031,Fn),e(g,.69,p-.044,.088,.07,.063,Ln),e(g,1.28,p-.017,.116,.05,.009,e_),s([g+.058,v+.05,p],[g-.058,v+.05,p],[g-.044,v+.176,p-.065],[g+.044,v+.176,p-.065],m);let[S,_,M,E]=Hh(4+(d>>1)),x=p-.015;s([g-.056,1.42,x],[g-.056,v,x],[g+.056,v,x],[g+.056,1.42,x],16777215,[S,_,M,E])}for(let d of[-5.98,-5.24])e(d,.23,8.95,.043,.4,.32,Hn);for(let d=0;d<3;d++)e(-5.61,.44,8.78+d*.145,1.03,.04,.135,11961177);for(let[d,g,p,m]of[[-5.64,.46,8.94,2377832],[-4.32,.05,8.69,12004680]]){t([d-.295,g+.16,p],[d+.295,g+.16,p],.16,m,.16,10);for(let v of[-1,1]){let S=d+v*.17;t([S-.024,g+.16,p],[S+.024,g+.16,p],.164,Fn,.164,10),e(d+v*.302,g+.16,p,.037,.254,.266,Fn),t([S,g+.3,p],[d+v*.08,g+.42,p],.015,Fn)}t([d-.08,g+.42,p],[d+.08,g+.42,p],.019,Fn)}for(let d of[-4.25,-2.14])for(let g of[9.18,9.72])t([d,.05,g],[d,.88,g],.028,Ln);e(-3.21,.88,9.45,2.5,.09,.63,Fn);for(let d of[-4.16,-2.5])e(d,1.02,9.32,.14,.19,.22,14565957);e(-3.33,1.14,9.32,2.65,.035,.114,16763682);for(let d of[-1,1]){let g=d<0?-7.53:6.93;for(let p=0;p<3;p++){let m=2.44+p*1.72;t([g,0,m],[g,1.04,m],.035,Ln),e(g,.037,m,.46,.074,.086,Hn),p<2&&(t([g,1.04,m],[g,1.04,m+1.72],.038,Ln),e(g,.59,m+.86,.026,.79,1.69,d<0?t_:Hn),n(g-d*.018,.62,m+.86,1.44,.32,d*Math.PI/2,p===0?Hh(d<0?3:2):[d<0?.77:.52,.103,.21,.122]),e(g,.235,m+.86,.034,.054,1.69,7660234))}for(let p=0;p<2;p++){let m;for(let v=0;v<=12;v++){let S=[g+d*(.29+.048*Math.sin(v+p*2)),.019,2.24+v*.384];m&&t(m,S,.016,p?Fn:3754071),m=S}}}let a=-7.55,l=6.62;for(let d=0;d<3;d++){let g=Math.cos(2.094*d)*.4,p=Math.sin(2.094*d)*.4;t([a+g,.01,l+p],[a,1.36,l],.017,Ln,.033),t([a,.39,l],[a+.68*g,.44,l+.68*p],.012,Fn)}t([a,.34,l],[a,1.42,l],.027,Fn),e(a,1.45,l,.18,.12,.19,Hn),e(a,1.6,l,.23,.21,.24,Fn),e(a,1.729,l,.057,.048,.045,16721475);let c=(d,g=1.6)=>[a+d*.8,g,l-d*.6];t(c(.06),c(.34),.081,Hn,.097,12),t(c(.21),c(.228),.097,14042166,.097,12),t(c(.32),c(.42),.096,Fn,.111,12),t(c(.386),c(.389),.09,3433616,.001,12),t(c(-.09,1.53),c(-.38,1.32),.02,Hn);for(let d=0;d<2;d++){let g=p=>[-7.44+.19*Math.cos(p*Math.PI/8),.023+d*.031,1.96+.23*Math.sin(p*Math.PI/8)];for(let p=0;p<16;p++)t(g(p),g(p+1),.017,Fn)}function h(d,g,p){let m=p?1.31:1.75,v=m/2;e(d,.06,g,p?.42:.84,.12,p?.84:.42,Hn),t([d,0,g],[d,1.56,g],.056,Ln),e(d,1.52,g,p?.112:m+.08,v+.083,p?m+.08:.112,Fn),r.panel(d-(p?.058:0),1.52,g-(p?0:.058),m,v,p?Math.PI/2:0,[0,0,1,1])}h(-2.85,8.44,!1),h(6.98,5.38,!0);let u=6.86,f=6.58,A=(d,g,p,m,v=p)=>t([u,d,f],[u,g,f],p,m,v,14);A(0,.1,.28,Fn),A(.1,.67,.233,Ln,.194),A(.67,.75,.19,Hn,.061),A(.74,1.63,.045,Ln),A(1.63,1.68,.176,Hn),A(1.68,1.96,.122,16744496);for(let d=0;d<12;d++){let g=u+.15*Math.cos(d*.524),p=f+.15*Math.sin(d*.524);t([g,1.68,p],[g,1.96,p],.008,Ln)}return A(1.96,2.08,.366,Ln,.078),A(2.08,2.11,.082,Hn,.001),{kit:i(),screens:r.finish()}}function s_(){let s=Wh(512,256),e=s.image.getContext("2d"),t,n=[];function i(r,o){let a=Math.min(r?.length??0,3),l=o===t&&n.length===a;for(let h=0;h<a;h++){let u=r[h],f=n[h]??(n[h]={});(f.place!==u.place||f.name!==u.name||f.points!==u.points||f.country!==u.country)&&(l=!1,f.place=u.place,f.name=u.name,f.points=u.points,f.country=u.country)}if(l)return;t=o,n.length=a;let c=n.map(({name:h,country:u,points:f,place:A},d)=>[String(A??d+1),String(h??""),String(u??""),Number.isFinite(f)?f.toFixed(1).replace(".",","):"–"]);e.fillStyle="#061627",e.fillRect(0,0,512,256),e.fillStyle="#0d565e",e.fillRect(0,0,512,60),e.fillStyle="#78f5d6",e.fillRect(0,57,512,3),e.font="900 31px Arial, sans-serif",e.textAlign="left",e.fillStyle="#fff",e.fillText(o?"KLASYFIKACJA":"TRENING",15,42),e.fillStyle="#78f5d6",e.fillText("SKOKI 2027",305,42),c.length||(e.font="italic 900 48px Arial, sans-serif",e.fillStyle="#fff",e.textAlign="center",e.fillText("SKI JUMPING",256,160),e.fillStyle="#78f5d6",e.font="700 25px Arial, sans-serif",e.fillText("STREFA WYNIKÓW",256,207));for(let[h,[u,f,A,d]]of c.entries()){let g=65+h*63;e.fillStyle=h?"#11283b":"#165057",e.fillRect(0,g,512,58),e.font="bold 30px Arial, sans-serif",e.textAlign="left",e.fillStyle="#7bfce0",e.fillText(u,15,g+39,37),e.fillText(A,60,g+39,70),e.fillStyle="#fff",e.fillText(f,147,g+39,236),e.textAlign="right",e.fillText(d,495,g+39,97)}s.needsUpdate=!0}return{map:s,refresh:i}}function r_(){let s=Wh(64,64),e=s.image.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);t.addColorStop(0,"#eef7ff"),t.addColorStop(.52,"#d7eaff70"),t.addColorStop(1,"#ffffff00"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new ln(new Qn(1,1),new jt({map:s,transparent:!0,opacity:.125,depthWrite:!1,side:bt}),9);n.material.forceSinglePass=!0;let i=new Et;function r(o){for(let a=0;a<n.count;a++){let l=(o*.52+a/n.count)%1;i.position.set(6.86-.24*l+.046*Math.sin(a+o*3),2.13+.84*l,6.58+.03*Math.cos(o*2+a)),i.rotation.set(0,a*1.95,o+a),i.scale.setScalar(.78*Math.sqrt(l)*(1-l**4)),i.updateMatrix(),n.setMatrixAt(a,i.matrix)}n.instanceMatrix.needsUpdate=!0}return r(0),n.computeBoundingSphere(),n.boundingSphere.radius+=1,{steam:n,rise:r}}function rp(s){let e=new kn,{kit:t,screens:n}=i_(),i=s_(),{steam:r,rise:o}=r_(),a=new dt(t,new It({vertexColors:!0,map:n_(),side:bt,roughness:.71,metalness:.1}));a.castShadow=a.receiveShadow=!0;let l=new dt(n,new jt({map:i.map,toneMapped:!1}));return e.add(a,l,r),e.visible=!1,s.add(e),{update(c,h,u,f,A){if(e.visible=!!c,!c)return;let{x:d,y:g,z:p,prop:m}=c;e.position.set(d,g-.09,p),e.scale.setScalar(m),i.refresh(h,A),r.visible=!f,f||o(u)},dispose(){s.remove(e);for(let c of e.children)c.geometry.dispose(),c.material.map.dispose(),c.material.dispose();r.dispose()}}}var bi=1516345,Ot=923429,Ii=2503492,bs=3425105,Is=16120046,Kh=12176340,yo=593172,xa=15216436,cp=1204385,o_={POL:13441341,AUT:15543623,GER:3161424,NOR:12067909,FIN:2385577,SLO:6860090,JPN:15790581,SUI:14096424,ITA:1794236,FRA:2312334,KAZ:38589,USA:2505832,EST:2390476,CZE:1984918,CAN:12328774,UKR:1339062},a_={tv:1531809,press:13451790,reporter:2323333},l_={tv:"TV",press:"FOTO",reporter:"MEDIA"},c_=[15051662,13733223,15775641,11367764,14851454],_o=50,Ti=[-1,1],op=new D(0,1,0),ap=(s,e)=>Math.max(-e,Math.min(e,s));function h_(s){let e=[],t=[],n=[],i=new xe;function r(u,f,A){e.push(u,f,A),t.push(i.r,i.g,i.b)}function o(u,f,A,d,g,p=12){i.setHex(u);for(let m=0;m<g.length;m++){let[v,S,_=S,M=0,E=0]=g[m],x=e.length/3;for(let y=0;y<p;y++){let B=y*2*Math.PI/p;if(r(f+E+Math.sin(B)*S,A+v,d+Math.cos(B)*_+M),m){let b=x+y,R=x+(y+1)%p;n.push(b-p,R-p,b,R-p,R,b)}}}}function a(u,f,A,d,g,p,m,v=9){o(u,f,A,d,[[-p,0],[-.76*p,.67*g,.67*m],[0,g,m],[.76*p,.67*g,.67*m],[p,0]],v)}function l(u,f,A,d,g,p,m,v=0){i.setHex(u);let S=[];for(let _=0;_<8;_++){let M=_&1?g/2:-g/2,E=_&2?p/2:-p/2;S.push([f+M*Math.cos(v)-E*Math.sin(v),A+M*Math.sin(v)+E*Math.cos(v),d+(_&4?m:-m)/2])}for(let _ of[[4,5,7,6],[1,0,2,3],[0,4,6,2],[5,1,3,7],[6,7,3,2],[0,1,5,4]]){let M=e.length/3;for(let E of _)r(...S[E]);n.push(M,M+1,M+2,M,M+2,M+3)}}function c(u,f,A,d,g,p){let m=e.length/3;o(u,0,0,0,[[-p/2,0],[-p/2,g],[p/2,g],[p/2,0]],14);for(let v=m*3;v<e.length;v+=3){let S=e[v+1];e[v]+=f,e[v+1]=A-e[v+2],e[v+2]=d+S}}s({shell:o,oval:a,box:l,lens:c});let h=new nt;return h.setAttribute("position",new tt(e,3)),h.setAttribute("color",new tt(t,3)),h.setIndex(n),h.computeVertexNormals(),h}function u_({shell:s,box:e}){for(let t of Ti){let n=t*.166,i=t*.094;s(Ii,n,0,i,[[0,0],[.008,.084,.162,.047],[.048,.084,.162,.047],[.081,.08,.157,.046],[.116,.076,.124,.026],[.16,.077,.089],[.19,.079,.084]],10),s(Ot,n,0,i,[[.012,.086,.165,.047],[.035,.086,.165,.047]],10),e(Kh,n,.114,i+.12,.097,.012,.018),e(bi,n,.139,i+.101,.11,.016,.018),s(bi,n,0,i,[[.122,.086,.095],[.163,.098,.104],[.205,.09,.092],[.24,.097,.105],[.38,.086,.096,.023],[.46,.079,.1,.047],[.49,.088,.103,.059],[.515,.084,.102,.056],[.59,.094,.12,.031,-t*.024],[.742,.107,.123,-i*.72,-t*.047],[.825,.091,.119,-i,-t*.062],[.899,.068,.116,-i,-t*.061]],10),e(Ii,n+t*.096,.669,i*.6,.036,.152,.147),e(bs,n+t*.109,.728,i*.6,.022,.023,.155)}s(bi,0,0,0,[[.74,0],[.815,.228,.159],[.89,.215,.154]])}function f_({shell:s}){s(16777215,0,0,0,[[.764,0],[.776,.237,.179],[.848,.246,.18],[.866,.229,.169],[.89,.24,.18],[.957,.238,.174],[.973,.226,.166],[1,.23,.17],[1.09,.219,.164],[1.102,.213,.16],[1.158,.23,.167],[1.218,.239,.175],[1.227,.231,.166],[1.286,.249,.177],[1.365,.254,.166],[1.402,.229,.156],[1.443,.157,.117],[1.453,0]],16),s(14869740,0,0,-.074,[[1.31,0],[1.378,.206,.16],[1.45,.194,.154],[1.49,.157,.118],[1.498,0]])}function d_({box:s,shell:e}){e(Ii,0,0,0,[[1.393,.087,.098],[1.551,.063,.071],[1.56,0]]),e(Ot,0,0,0,[[1.362,.158,.147],[1.465,.143,.152],[1.486,.138,.145],[1.49,0]]),s(bi,0,1.103,.173,.018,.653,.012),s(Kh,0,1.078,.181,.004,.604,.003),s(Is,0,1.346,.184,.011,.036,.006);for(let t of Ti)s(Ot,.132*t,.939,.15,.019,.196,.03,-.39*t),s(Is,.108*t,1.317,.16,.108,.028,.021),s(bi,.061*t,1.261,.182,.014,.338,.008,-t*.322),s(Kh,.066*t,1.261,.188,.003,.328,.003,-t*.322);s(bi,0,1.079,.193,.109,.137,.011),s(Is,0,1.083,.201,.096,.119,.006),s(cp,0,1.127,.207,.094,.028,.006),s(bs,-.019,1.073,.207,.038,.045,.006);for(let t=0;t<3;t++)s(Ii,.021,1.085-t*.011,.209,.034,.005,.004);s(xa,0,1.035,.207,.094,.017,.006)}function p_({shell:s,oval:e}){s(16775924,0,0,0,[[-.128,0,0,.057],[-.112,.061,.071,.043],[-.065,.086,.088,.031],[-.011,.095,.104,.015],[.041,.091,.11,.005],[.095,.079,.095],[.131,0]],14),e(16572883,0,-.025,.118,.016,.032,.023);for(let t of Ti)e(16374475,t*.091,-.019,0,.015,.029,.017,7)}function A_({oval:s,box:e,shell:t}){for(let n of Ti)s(2891548,n*.037,.013,.11,.017,.005,.004,7),s(15922423,n*.037,.009,.111,.015,.007,.004,8),s(3824244,n*.037,.009,.113,.008,.0065,.004,7),s(1316894,n*.037,.009,.114,.0045,.0045,.003,6),s(16777215,n*.037+n*.003,.011,.1155,.0022,.0022,.0018,6),e(4074020,n*.037,.025,.109,.039,.0055,.007,-.1*n);s(12152418,0,-.065,.118,.024,.005,.004,7),s(12876654,0,-.071,.118,.022,.0055,.004,7),s(7091502,0,-.068,.12,.021,.0018,.003,7),t(bi,0,0,-.009,[[.042,.109,.128],[.094,.109,.123],[.14,.095,.108],[.168,.065,.073,-.015],[.185,0,0,-.023]]),t(Ot,0,0,-.009,[[.032,.11,.128],[.039,.113,.132],[.088,.111,.13],[.091,.108,.126]]),s(3746859,0,-.013,-.051,.095,.082,.062,10);for(let n of Ti)s(3746859,n*.089,.013,.024,.012,.042,.037,8);t(4675180,0,0,-.009,[[.089,.112,.129],[.098,.111,.126]]),e(Is,0,.062,.124,.052,.026,.004),e(Ot,0,.062,.127,.031,.011,.002)}function m_({oval:s,box:e}){for(let t of Ti)s(Ot,t*.116,0,0,.034,.073,.06),s(bs,t*.14,0,0,.015,.047,.045),e(Ii,t*.115,.059,0,.016,.13,.021),e(Ii,t*.084,.151,0,.015,.106,.022,t*.69);e(Ii,0,.19,0,.116,.017,.022),e(Ot,-.122,-.04,.08,.007,.008,.17),e(Ot,-.091,-.04,.16,.068,.007,.008),s(yo,-.054,-.04,.16,.021,.015,.016)}function lp(s){return({box:e,lens:t,oval:n})=>{let i=s?.242:.144;if(s){e(Ot,0,0,-.04,.174,.165,.465),e(Ii,0,.007,-.24,.19,.153,.106),e(Ot,0,.132,-.003,.036,.022,.23);for(let r of Ti)e(Ot,0,.109,r*.101,.036,.051,.03);e(Ot,.098,.069,.023,.142,.058,.147),e(Ot,-.094,-.008,-.035,.026,.105,.174),e(4225425,-.111,-.008,-.035,.012,.095,.163),e(xa,-.061,.099,.149,.044,.023,.025),t(bs,-.061,.138,.178,.033,.184),n(5264996,-.061,.138,.263,.041,.039,.078),e(bs,0,0,.209,.154,.115,.06),e(yo,.11,0,.153,.055,.104,.089)}else e(Ot,0,0,.063,.193,.134,.109),e(Ot,0,.081,.066,.102,.045,.071),e(Ot,0,.137,.066,.037,.106,.053),e(Ii,0,.186,.067,.095,.051,.109),e(Is,0,.184,.123,.084,.039,.012),t(Ot,0,0,.129,.072,.054);t(s?bs:Is,0,0,i+.125,.064,.26);for(let r of[.022,.093,.198])t(Ot,0,0,i+r,.067,.036);t(xa,0,0,i+.241,.076,.016),t(yo,0,0,i+.301,.086,.112),t(3495040,0,0,i+.359,.077,.007),t(1253945,0,0,i+.364,.055,.006),t(8767182,-.024,.028,i+.369,.014,.004)}}function g_(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"#fff"),t.addColorStop(.14,"#dcfaff"),t.addColorStop(.32,"#b9dfff77"),t.addColorStop(1,"#73bcff00"),e.fillStyle=t,e.fillRect(0,0,64,64),new $t(s)}function x_(s){let e=document.createElement("canvas");e.width=1024,e.height=1024;let t=e.getContext("2d"),n=new $t(e);n.colorSpace=xt;let i=new tt(new Float32Array(_o*12),3).setUsage(ss),r=[],o=[],a=[];for(let u=0;u<_o;u++){let f=u%4/4,A=1-(u>>2)/16,d=u*4;r.push(f,A-1/16,f+1/4,A-1/16,f+1/4,A,f,A),o.push(d,d+1,d+2,d,d+2,d+3)}let l=new nt().setAttribute("position",i).setAttribute("uv",new tt(r,2));l.setIndex(o);let c=new dt(l,new It({map:n,roughness:.88}));c.frustumCulled=c.visible=!1,s.add(c);let h=new D;return{add(u,f,A){let d=l_[f.role]||f.name||f.country||"TEAM";if(a[u]!==d){a[u]=d;let g=u%4*256,p=(u>>2)*64;t.fillStyle="#102236",t.fillRect(g,p,256,64),t.fillStyle="#f9ffff",t.textAlign="center",t.font="bold 48px sans-serif",t.fillText(String(d).toUpperCase(),g+128,p+49,229),n.needsUpdate=!0}for(let g=0;g<4;g++)h.set(g===0||g===3?-.104:.104,g<2?1.18:1.232,.196).applyMatrix4(A),i.setXYZ(4*u+g,h.x,h.y,h.z)},finish(u){c.visible=u>0,l.setDrawRange(0,u*6),u&&ac(i,u*4)},dispose(){c.removeFromParent(),l.dispose(),c.material.dispose(),n.dispose()}}}function hp(s){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,"#1b314f77"),n.addColorStop(.5,"#23375333"),n.addColorStop(1,"#23375300"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new ln(new Qn(1.05,.72).rotateX(-Math.PI/2),new jt({map:new $t(e),transparent:!0,depthWrite:!1}),_o+8);i.visible=i.frustumCulled=!1,i.instanceMatrix.setUsage(ss),s.add(i);let r=new De;function o(Pe){r.makeRotationY(-Pe.yaw).setPosition(Pe.x,Pe.y+.014,Pe.z),i.setMatrixAt(i.count++,r)}let a=new It({vertexColors:!0,roughness:.89}),l=new It({vertexColors:!0,roughness:.32,metalness:.24}),c=[],h=new xe,u=x_(s);function f(Pe,qe=1,pt=a){let rt=new ln(h_(Pe),pt,_o*qe);return rt.castShadow=rt.receiveShadow=!0,rt.frustumCulled=rt.visible=!1,rt.instanceMatrix.setUsage(ss),s.add(rt),c.push(rt),(Xt,Ht)=>{Ht!==void 0&&rt.setColorAt(rt.count,h.setHex(Ht)),rt.setMatrixAt(rt.count++,Xt)}}let A=f(u_),d=f(f_),g=f(d_),p=f(({shell:Pe})=>{Pe(16777215,0,0,0,[[.764,0],[.782,.237,.179],[1.098,.214,.16],[1.36,.259,.173],[1.443,.157,.117],[1.453,0]],8)}),m=f(({shell:Pe,box:qe})=>{for(let pt of Ti)Pe(bi,.153*pt,0,.086*pt,[[.012,.086,.165,.047],[.116,.081,.109],[.49,.088,.103,.059],[.82,.096,.123,-.086*pt,-pt*.05]],6);Pe(Ot,0,0,0,[[1.389,.145,.134],[1.49,.137,.139],[1.49,0]],7),Pe(13144430,0,0,.026,[[1.476,.063,.071,.044],[1.59,.099,.108],[1.65,.095,.104]],7),Pe(bi,0,0,.016,[[1.629,.109,.13],[1.701,.109,.118],[1.781,.035,.038],[1.782,0]],7),qe(Is,0,1.311,.16,.286,.031,.023),qe(bi,0,1.109,.174,.102,.127,.013)}),v=f(({box:Pe})=>{Pe(Ot,0,0,.07,.186,.155,.299),Pe(yo,0,0,.353,.128,.134,.305),Pe(4284035,0,0,.511,.117,.121,.023)}),S=f(({shell:Pe})=>Pe(16777215,0,0,0,[[-.196,0],[0,.089],[.93,.078],[1.159,.032],[1.16,0]],6),4),_=f(({oval:Pe})=>Pe(Ot,0,0,0,.052,.098,.042,6),2),M=f(p_),E=f(A_),x=f(m_),y=f(({box:Pe,lens:qe})=>{for(let pt of Ti)Pe(Ot,.091*pt,.008,.057,.009,.013,.126),qe(Ot,pt*.044,.008,.115,.039,.013),qe(3499396,pt*.044,.008,.125,.032,.006),Pe(7840955,pt*.044,.021,.129,.054,.005,.002);Pe(Ot,0,.013,.118,.023,.009,.011)},1,l),B=f(lp(!0),1,l),b=f(lp(!1),1,l),R=f(({shell:Pe})=>Pe(16777215,0,0,0,[[-.18,0],[-.12,.079],[.12,.092],[.21,.087],[.24,.081],[.46,.092],[.51,.086],[.72,.085],[.79,.079],[.93,.079],[1.09,.065],[1.17,0]],10),4),F=f(({oval:Pe,box:qe})=>{Pe(Ot,0,0,0,.052,.098,.042),Pe(Ii,.041,-.014,.016,.024,.044,.024),qe(bs,0,-.045,.027,.077,.022,.016)},2),O=f(({oval:Pe,box:qe,shell:pt})=>{pt(yo,0,0,0,[[-.127,.016],[.132,.016]],8),qe(xa,0,.123,0,.084,.071,.085),qe(Is,0,.125,.043,.061,.024,.006),Pe(Ot,0,.203,0,.054,.072,.054)}),I=f(({box:Pe})=>{Pe(yo,0,.028,0,.078,.147,.05),Pe(Ot,.023,.153,0,.01,.124,.01),Pe(8829887,0,.061,.027,.058,.033,.005),Pe(xa,0,.088,.027,.019,.008,.005)}),z=new oi({map:g_(),blending:cn,depthWrite:!1,toneMapped:!1}),G=[],U=new Et,Z=new Et,k=new De,Y=new De,H=new De,K=new D,re=new D,W=new De,ie=new D,he=new D,we=new D,te=new D,Ie=new D,Ae=new D,Be=new D,je=Array.from({length:_o},()=>({left:new D,right:new D}));function Qe(Pe,qe,pt,rt){te.subVectors(qe,Pe),Z.position.copy(Pe),Z.scale.set(1,te.length(),1),Z.quaternion.setFromUnitVectors(op,te.normalize()),Z.updateMatrix(),(rt?S:R)(k.multiplyMatrices(U.matrix,Z.matrix),pt)}function Ve(Pe,qe,pt,rt,Xt=0,Ht=0,Yt=0){return Z.position.set(qe,pt,rt),Z.rotation.set(Ht,Xt,Yt,"YXZ"),Z.scale.setScalar(1),Z.updateMatrix(),Pe.multiplyMatrices(U.matrix,Z.matrix)}function Gt(Pe,qe,pt,rt,Xt=[],Ht=[]){i.count=0;for(let ze of Xt)i.count<i.instanceMatrix.count&&o(ze);for(let ze of Ht)i.count<i.instanceMatrix.count&&o(ze);for(let ze of c)ze.count=0;for(let ze of G)ze.visible=!1;let Yt=0,N=0,sn=11*(rt?.projectionMatrix?.elements[5]||2),Pt=Math.min(Pe.length,_o);for(let ze=0;ze<Pt;ze++){let oe=Pe[ze],vt=Number.isFinite(oe.seed)?oe.seed:ze,Re=vt*2.39,ke=pt?0:qe;o(oe);let T=oe.role==="tv",w=oe.role==="press",V=T||w,le=oe.role==="coach",ne=oe.role==="reporter",ae=oe.action,me=a_[oe.role]||o_[oe.country]||(le?cp:bs),ee=1+.044*Math.sin(Re),j=Math.sin(ke*2.6+Re),fe=Math.sin(ke*8+Re),P=ae==="cheer"?.015*fe:.006*j,$=je[ze],J=ke-$.t,ve=$.seed===vt&&$.role===oe.role&&J>0&&J<.2&&!pt&&ae!=="highfive"?1-Math.exp(-J*20):1;$.t=ke,$.seed=vt,$.role=oe.role,U.position.set(oe.x,oe.y,oe.z),U.rotation.y=Math.PI/2-oe.yaw,U.scale.set(1+.066*Math.cos(Re),ee,1);let ce=!!rt&&U.position.distanceToSquared(rt.position)>(sn+($.far?-1:1))**2;$.far=ce,U.updateMatrix(),ce?m(U.matrix):A(U.matrix),U.position.y+=P,U.updateMatrix(),ce?p(U.matrix,me):(d(U.matrix,me),g(U.matrix),u.add(N++,oe,U.matrix)),W.copy(U.matrix).invert(),oe.target?re.fromArray(oe.target).applyMatrix4(W):re.set(0,1.56,3),K.copy(re),K.y-=1.597,K.z-=.026;let ge=ap(Math.atan2(K.x,K.z),V?.81:.91)+.034*Math.sin(Re+ke*1.52),Ne=ap(-Math.atan2(K.y,Math.hypot(K.z,K.x)),.39)+(ae==="concern"?.175:ae==="cheer"?-.12:ae==="talk"?.076*fe:.021*j),et=ae==="concern"?.116:.02*Math.sin(ke*1.37+Re);if(Ve(Y,0,1.597,.026,ge,Ne,et),ce||(M(Y,c_[Math.abs(Math.floor(vt))%5]),E(Y),!V&&!ne&&Math.cos(Re)>.26&&y(Y),(T||le||oe.role==="staff")&&x(Y)),V&&(H.makeTranslation(T?-.181:0,T?-.047:0,T?.05:.151).premultiply(Y),(ce?v:T?B:b)(H),w&&!pt&&ae==="flash")){let _e=((ke+Re*.517)%1.91+1.91)%1.91;if(_e>=0&&_e<.127){if(!G[Yt]){let pe=new xi(z);s.add(pe),G.push(pe)}let Ge=G[Yt++];Ge.visible=!0,Ge.position.set(0,.186,.155).applyMatrix4(H),Ge.scale.setScalar(.095+.81*Math.sin(_e*Math.PI/.127)**2)}}let ue=re.x>.04?1:-1;for(let _e of Ti){let Ge=ae==="highfive"&&_e===ue,pe=ne&&_e===-1,lt=(le||oe.role==="staff")&&ae==="radio"&&_e===-1;if(ie.set(_e*.225,1.352,0),V)Be.set(_e*(T?.074:.079),_e<0?-.042:-.079,_e<0?T?.179:.053:.269),Ae.copy(Be).applyMatrix4(H).applyMatrix4(W);else if(pe){let Rs=ae==="interview";Ae.set(-.159,Rs?1.29:1.227,Rs?.525:.285)}else lt?Ae.set(-.143,1.397,.192):Ge?Ae.set(_e*.16,1.32,.439).lerp(re,oe.greeting??1):ae==="clap"?Ae.set(_e*(.055+.112*(1+Math.cos(ke*17+Re))),1.32+_e*.019+.022*fe,.439):ae==="cheer"?Ae.set(_e*(.493+.064*j),1.843+.085*fe,.155):ae==="concern"?Ae.set(_e*.065,1.367,.312):ae==="talk"&&_e===1?Ae.set(.265+.086*j,1.199+.082*fe,.425):ae==="console"&&_e===ue?Ae.set(_e*.143,1.35+.026*fe,.561):Ae.set(_e*(.267+.015*j),.802+_e*.014,.117+_e*.019*j);te.subVectors(Ae,ie).clampLength(.11,.681),Ae.addVectors(ie,te);let $e=_e===1?$.right:$.left;Ae.copy($e.lerp(Ae,ve)),te.subVectors(Ae,ie);let Rn=te.length();te.normalize(),Ie.set(_e*.45,-1,-.41),Ie.addScaledVector(te,-Ie.dot(te)).normalize(),he.copy(ie).addScaledVector(te,Rn*.463).addScaledVector(Ie,Math.sqrt(Math.max(5e-4,.323**2-(Rn*.463)**2))),we.copy(Ae).lerp(he,.18),Qe(ie,he,me,ce),Qe(he,we,me,ce),Ge||lt||pe||V||ae==="clap"||ae==="concern"?Ve(k,Ae.x,Ae.y,Ae.z,Ge?0:_e*1.38,Ge?-.06:.2):(Z.position.copy(Ae),Z.scale.setScalar(1),Z.quaternion.setFromUnitVectors(op,te.subVectors(Ae,he).normalize()),Z.updateMatrix(),k.multiplyMatrices(U.matrix,Z.matrix)),(ce?_:F)(k),pe&&O(Ve(k,Ae.x,Ae.y,Ae.z,0,ae==="interview"?.79:.192)),lt&&I(Ve(k,Ae.x,Ae.y,Ae.z,0,.198))}!ce&&(le||oe.role==="staff")&&ae!=="radio"&&I(Ve(k,-.241,.924,.073,0,.081))}i.visible=i.count>0,i.visible&&ac(i.instanceMatrix,i.count),u.finish(N);for(let ze of c)ze.visible=ze.count>0,ze.visible&&(ac(ze.instanceMatrix,ze.count),ze.instanceColor&&ac(ze.instanceColor,ze.count))}function Qt(){i.removeFromParent(),i.geometry.dispose(),i.material.map.dispose(),i.material.dispose(),i.dispose();for(let Pe of c)Pe.removeFromParent(),Pe.geometry.dispose(),Pe.dispose();for(let Pe of G)Pe.removeFromParent();u.dispose(),z.map.dispose(),z.dispose(),a.dispose(),l.dispose()}return{update:Gt,dispose:Qt}}function ac(s,e){s.clearUpdateRanges(),s.addUpdateRange(0,e*s.itemSize),s.needsUpdate=!0}function up(s){let e=s.getExtension("EXT_disjoint_timer_query_webgl2"),t=[],n=null,i=0,r=0,o=0,a=0,l=0,c=0;function h(){for(let d of t)s.deleteQuery(d);t.length=0,i=r=a=l=o=c=0}function u(d){d>0&&d<5e3&&(r++,i+=(r===1?1:.22)*(d-i),a=i>15?a+1:0,l=i<10?l+1:0,(a>=3||l>=14)&&(o=Math.max(0,Math.min(2,o+(a?1:-1))),a=l=0))}function f(d){if(!d||!e||n||c++%5)return;let g=!1;for(;t.length&&s.getQueryParameter(t[0],s.QUERY_RESULT_AVAILABLE);){if(!g){if(s.getParameter(e.GPU_DISJOINT_EXT)){h();return}g=!0}let p=t.shift();u(s.getQueryParameter(p,s.QUERY_RESULT)/1e6),s.deleteQuery(p)}t.length>=3||(n=s.createQuery(),n&&s.beginQuery(e.TIME_ELAPSED_EXT,n))}function A(){n&&(s.endQuery(e.TIME_ELAPSED_EXT),t.push(n),n=null)}return{begin:f,end:A,reset:h,get level(){return o},report:()=>({gpuSceneMs:r?Math.round(i*100)/100:null,gpuSamples:r,gpuPressure:o})}}var v_=`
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
}`;async function __(s,e){let t=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!t)throw Error("Brak adaptera WebGPU");let n=await t.requestDevice(),i=document.createElement("canvas");i.style.pointerEvents="none",i.setAttribute("aria-hidden","true");let r=i.getContext("webgpu"),o,a,l=!1;function c(){l=!0,o?.destroy(),r?.unconfigure(),i.remove(),n.destroy()}try{if(!r)throw Error("Brak kontekstu WebGPU");let h=navigator.gpu.getPreferredCanvasFormat(),u=n.createShaderModule({code:v_}),f=await n.createRenderPipelineAsync({layout:"auto",vertex:{module:u,entryPoint:"vertex"},fragment:{module:u,entryPoint:"resolve",targets:[{format:h}]}}),A=n.createSampler({magFilter:"linear",minFilter:"linear"});return r.configure({device:n,format:h,alphaMode:"opaque"}),n.lost.then(d=>{l||e(d.message)}),n.onuncapturederror=d=>{l||e(d.error)},{dispose:c,draw(d,g){(i.width!==d||i.height!==g)&&(i.width=d,i.height=g),(o?.width!==s.width||o?.height!==s.height)&&(o?.destroy(),o=n.createTexture({size:[s.width,s.height],format:"rgba8unorm",usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),a=n.createBindGroup({layout:f.getBindGroupLayout(0),entries:[{binding:0,resource:o.createView()},{binding:1,resource:A}]})),n.queue.copyExternalImageToTexture({source:s},{texture:o},[s.width,s.height]);let p=n.createCommandEncoder(),m=p.beginRenderPass({colorAttachments:[{view:r.getCurrentTexture().createView(),clearValue:[0,0,0,1],loadOp:"clear",storeOp:"store"}]});m.setPipeline(f),m.setBindGroup(0,a),m.draw(3),m.end(),n.queue.submit([p.finish()]),i.isConnected||s.after(i)}}}catch(h){throw c(),h}}function fp(s,e){let t=!1,n=0,i="WebGL 2",r=null;function o(a){if(t===a)return;t=a;let l=++n;if(r?.dispose(),r=null,i="WebGL 2",!a)return;i="Uruchamianie WebGPU…";function c(h){l===n&&(n++,console.warn("WebGPU",h),r?.dispose(),r=null,i="WebGPU niedostępne · WebGL 2",e?.())}__(s,c).then(h=>{if(l!==n){h.dispose();return}r=h,i="WebGL 2 + WebGPU",e?.()},c)}return{setEnabled:o,get status(){return i},dispose:()=>o(!1),draw(a,l){if(!r)return;let c=Math.min(window.devicePixelRatio||1,2,Math.sqrt(4608e3/(a*l)));try{r.draw(Math.round(a*c),Math.round(l*c))}catch(h){console.warn("WebGPU",h),r.dispose(),r=null,i="WebGPU niedostępne · WebGL 2"}}}}var Sn=1024,lr=256,ci=.625,va=-200,_a=-80,y_=[1,-1,Sn,-Sn,Sn+1,Sn-1,1-Sn,-1-Sn];function S_(s,e,t,n){let i=(e[0]-va)/ci,r=(e[2]-_a)/ci,o=(t[0]-va)/ci,a=(t[2]-_a)/ci,l=(n[0]-va)/ci,c=(n[2]-_a)/ci,h=(o-i)*(c-r)-(a-r)*(l-i);if(Math.abs(h)<.12)return;let u=Math.max(0,Math.ceil(Math.min(i,o,l))),f=Math.min(Sn-1,Math.floor(Math.max(i,o,l))),A=Math.max(0,Math.ceil(Math.min(r,a,c))),d=Math.min(lr-1,Math.floor(Math.max(r,a,c)));for(let g=A;g<=d;g++)for(let p=u;p<=f;p++){let m=((p-i)*(c-r)-(g-r)*(l-i))/h,v=((g-r)*(o-i)-(p-i)*(a-r))/h;if(m<-1e-5||v<-1e-5||m+v>1.00001)continue;let S=p+g*Sn;s[S]=Math.max(s[S],e[1]+m*(t[1]-e[1])+v*(n[1]-e[1]))}}function M_(s,e){let t=new Float32Array(Sn*lr).fill(-1/0);for(let i of s){if(i.motion||i.fallbackFan||i.detail||i.legacyTree||i.material===3||i.material===8)continue;let r=i.list;for(let o=2;o<r.length;o++)S_(t,r[0],r[o-1],r[o])}let n=new Uint8Array(Sn*lr*4);for(let i=12;i<lr-12;i++)for(let r=12;r<Sn-12;r++){let o=r+i*Sn,a=t[o];if(!Number.isFinite(a))continue;let l=0;for(let h of y_){let u=Math.max((t[o+2*h]-a)/2,(t[o+5*h]-a)/5,(t[o+12*h]-a)/12);l+=Math.min(1,Math.max(0,(u-.52)*.85))}n[o*4]=Math.round(255*l/8);let c=Math.min(65535,Math.max(0,Math.round((a+192)*128)));n[o*4+2]=c>>8,n[o*4+3]=c&255}for(let{target:[i,r,o]}of e){let a=(i-va)/ci,l=(o-_a)/ci;for(let c=Math.max(0,Math.floor(l-52));c<Math.min(lr,l+53);c++)for(let h=Math.max(0,Math.floor(a-52));h<Math.min(Sn,a+53);h++){let u=h+c*Sn,f=((h-a)**2+(c-l)**2)*ci*ci+(t[u]-r)**2,A=Math.max(0,1-f/1024);n[u*4+1]=Math.min(255,n[u*4+1]+Math.round(176*A*A))}}return n}function dp(s,e){let t=new Yn(null,Sn,lr);t.magFilter=t.minFilter=yt;let n=new WeakMap;for(let i of[0,1,2,5,6,7]){let r=s[i],o=r.onBeforeCompile,a=r.customProgramCacheKey();r.customProgramCacheKey=()=>a+"-baked",r.onBeforeCompile=(l,c)=>{o.call(r,l,c),l.uniforms.venueIrradiance={value:t},l.uniforms.venueCycle=e,l.vertexShader=`varying vec3 lightPoint;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lightPoint=position;`),l.fragmentShader=`varying vec3 lightPoint; uniform sampler2D venueIrradiance; uniform vec2 venueCycle;
`+l.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        vec2 atlasUV=((lightPoint.xz-vec2(${va}.0,${_a}.0))/${ci}+.5)/vec2(${Sn}.0,${lr}.0);
        vec4 baked=texture2D(venueIrradiance,atlasUV);
        float roof=dot(baked.ba,vec2(510.,1.9921875))-192.;
        float cover=smoothstep(.55,4.,roof-lightPoint.y);
        float shelter=min(.58,.68*baked.r+.28*cover);
        reflectedLight.indirectDiffuse*=(1.-shelter)*mix(vec3(1.),vec3(.86,.93,1.06),shelter*.55);
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.13,.15,.185)*baked.g*venueCycle.y*(1.-cover);
        reflectedLight.directDiffuse*=1.-.18*shelter;`)}}return{setWorld(i,r){n.has(i)||n.set(i,M_(i,r)),t.image.data=n.get(i),t.needsUpdate=!0},dispose:()=>t.dispose()}}function Ap(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new nt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,A=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),A++}if(A!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let A=s[f].index;for(let d=0;d<A.count;++d)u.push(A.getX(d)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=pp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let A=[];for(let g=0;g<o[h].length;++g)A.push(o[h][g][f]);let d=pp(A);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function pp(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ke(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,A=h.count;f<A;f++)for(let d=0;d<t;d++){let g=h.getComponent(f,d);a.setComponent(f+u,d,g)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Xh(s,e){if(e===Ah)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===mo||e===da){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===mo)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function mp(){let s=[];function e(t,n,i,r,o){let a=new xe(o),l=t.attributes.position.count,c=new Float32Array(3*l);for(let h=0;h<l;h++)a.toArray(c,3*h);t.setAttribute("color",new tt(c,3)),t.translate(n,i,r),s.push(t)}return{box:(t,n,i,r,o,a,l)=>e(new vs(r,o,a),t,n,i,l),oval:(t,n,i,r,o,a,l)=>e(new Ks(1,12,8).scale(r,o,a),t,n,i,l),lens:(t,n,i,r)=>e(new Wi(n,n,i,20).rotateX(Math.PI/2),0,0,t,r),tube(t,n,i,r,o=1){let a=new D(...n).sub(new D(...t)),l=new Wi(i*o,i,a.length(),10);l.applyQuaternion(new pn().setFromUnitVectors(new D(0,1,0),a.normalize())),e(l,...t.map((c,h)=>(c+n[h])*.5),r)},finish(){let t=Ap(s);for(let n of s)n.dispose();return t}}}function E_(s){let e=mp(),t=mp(),n=s==="wax",i=s==="tv",r=s==="press",o=i||r,a=2108475,l=1120545,c=10267317,h=16118503,u=i?3377571:r?13843530:16751897,f=r?3159884:1916502;for(let g of[-1,1]){let p=g*.17,m=g*.13;e.oval(p,.095,m+.064,.096,.098,.177,l),e.tube([p,.1,m],[g*.14,.49,m+.073],.087,a,1.14),e.oval(g*.14,.49,m+.07,.103,.105,.112,a),e.tube([g*.14,.49,m+.07],[g*.102,.9,0],.1,a,1.28);let v=[g*.3,1.13,.14],S=n?[g*.125,1.015,.465]:o?[g*.103,1.46,.32]:[g*.16,1.01,.22];e.oval(g*.215,1.36,0,.108,.115,.126,f),e.tube([g*.215,1.36,0],v,.099,f,.8),e.oval(...v,.08,.08,.08,f);let _=n?t:e;_.tube(v,S,.083,f,.69),_.oval(...S,.066,.081,.077,l)}e.oval(0,.92,0,.237,.19,.168,a),e.tube([0,.88,0],[0,1.39,0],.244,u,1.05),e.tube([0,1.03,0],[0,1.09,0],.253,h),e.box(0,1.255,.258,.167,.1,.02,h),e.box(0,1.267,.272,.124,.038,.012,f),e.oval(0,1.415,0,.221,.1,.197,f),e.oval(0,1.569,.041,.117,.154,.128,13933952),e.oval(0,1.679,.021,.146,.114,.147,a),e.oval(0,1.632,.02,.152,.051,.157,u);for(let g of[-1,1])e.oval(g*.114,1.565,.022,.018,.032,.02,13210229),e.box(g*.042,1.622,.15,.042,.007,.01,3811876),e.oval(g*.042,1.6,.156,.016,.008,.006,15791352),e.oval(g*.042,1.6,.159,.008,.007,.005,3231851),e.oval(g*.042,1.6,.161,.0045,.0045,.003,1316894);if(e.box(0,1.599,.159,.192,.042,.02,l),e.box(0,1.599,.169,.17,.028,.005,2049382),e.box(-.025,1.608,.172,.082,.007,.003,8373226),e.oval(0,1.565,.163,.022,.033,.036,14063491),e.oval(0,1.515,.156,.032,.007,.006,10376780),n)return t.box(0,.965,.46,.36,.069,.13,15028277),{body:e.finish(),head:t.finish()};if(!o)return e.box(0,1.12,.288,.308,.21,.03,3491412),e.box(0,1.12,.305,.27,.169,.01,14543338),e.box(.135,1.356,.221,.065,.119,.047,l),e.tube([.13,1.401,.22],[.13,1.53,.22],.008,l),{body:e.finish()};if(i){for(let g=0;g<3;g++){let p=g*Math.PI*2/3;e.tube([0,1.32,.56],[Math.sin(p)*.5,.015,.56+.52*Math.cos(p)],.027,a),e.tube([0,.54,.56],[Math.sin(p)*.33,.46,.56+.35*Math.cos(p)],.011,c)}e.box(0,1.36,.56,.165,.12,.166,a),e.tube([0,1.647,-.09],[0,1.76,-.07],.009,l);for(let g of[-1,1])e.oval(.132*g,1.572,.019,.045,.086,.079,l);t.box(0,0,0,.276,.25,.49,a),t.box(0,.151,-.106,.198,.111,.139,l),t.box(0,.146,.17,.091,.044,.026,16721202),t.box(-.126,0,0,.035,.14,.36,c),t.box(.089,.145,.05,.058,.053,.26,l)}else t.box(0,0,0,.181,.146,.13,l);let A=i?.24:.066,d=i?.117:.081;return t.lens(A+.147,d,.315,r?h:a),t.lens(A+.12,d*1.04,.065,l),t.lens(A+.254,d*1.05,.021,r?15349793:c),t.lens(A+.37,d*1.14,.136,l),t.lens(A+.44,d*.96,.014,2311527),t.lens(A+.45,d*.69,.012,726827),{body:e.finish(),head:t.finish()}}function gp(s){let e=new Map(["tv","press","staff","wax"].map(f=>[f,E_(f)])),t=new It({vertexColors:!0,roughness:.82}),n=new It({vertexColors:!0,roughness:.32,metalness:.4}),i=[],r=document.createElement("canvas");r.width=r.height=64;let o=r.getContext("2d"),a=o.createRadialGradient(32,32,0,32,32,32);for(let[f,A]of[[0,"#ffffff"],[.11,"#ebffff"],[.22,"#acddff83"],[1,"#73bcff00"]])a.addColorStop(f,A);o.fillStyle=a,o.fillRect(0,0,64,64);let l=new oi({map:new $t(r),transparent:!0,blending:cn,depthWrite:!1,toneMapped:!1}),c=new Map;function h(f,A,d,g){let p=new ln(f,A,d);return p.castShadow=p.receiveShadow=g,g||p.instanceMatrix.setUsage(ss),p.count=0,s.add(p),p}function u(){for(let{body:f}of i)f.removeFromParent();i.length=0;for(let{base:f,top:A}of c.values())for(let d of[f,A])d&&(d.removeFromParent(),d.dispose());c.clear()}return{place(f){u();let A=new Map;for(let{crew:d}of f)if(d){let g=d.wax?"wax":d.role;A.set(g,(A.get(g)||0)+1)}for(let[d,g]of A){let{body:p,head:m}=e.get(d);c.set(d,{base:h(p,t,g,!0),top:m?h(m,n,g,!1):null})}for(let{crew:d}of f){if(!d)continue;let{origin:g,yaw:p,role:m}=d,v=c.get(d.wax?"wax":m),S=new Et;S.position.fromArray(g),S.rotation.y=p,S.updateMatrix();let _=v.top?new Et:null;_&&(d.wax||_.position.set(0,1.554,m==="tv"?.56:.288),S.add(_));let M=null;m==="press"&&(M=new xi(l),M.position.set(0,.135,.16),M.visible=!1,_.add(M),s.add(S)),i.push({body:S,head:_,group:v,yaw:p,bulb:M,wax:d.wax,delay:i.length*.236})}},update(f,A,d,g){let p=([45,84,150,260][d]??150)**2;for(let m of c.values())m.count=0;for(let m of i){let{body:v,head:S,group:_,yaw:M,bulb:E,wax:x,delay:y}=m;if(v.visible=A.position.distanceToSquared(v.position)<p,!v.visible){m.slot=-1;continue}let B=_.count++;if(m.slot!==B&&(_.base.setMatrixAt(B,v.matrix),m.slot=B,_.changed=!0),!!S){if(x)S.rotation.y=g?0:.26*Math.sin(f.tick*5.2);else{let b=f.x-v.position.x,R=f.z-v.position.z,F=Math.atan2(b,R)-M;S.rotation.y=Math.max(-.94,Math.min(.94,Math.atan2(Math.sin(F),Math.cos(F)))),S.rotation.x=Math.max(-.68,Math.min(.48,Math.atan2(v.position.y+.72-f.y,Math.hypot(b,R)))),S.rotation.order="YXZ"}if(S.updateMatrix(),S.matrixWorld.multiplyMatrices(v.matrix,S.matrix),_.top.setMatrixAt(B,S.matrixWorld),E){let R=(f.ceremony?f.tick-5.06:f.tick-f.outStart)-y;E.visible=!g&&d>0&&R>0&&R<.17&&(f.ceremony||f.state==="outrun"&&f.landing!=="Upadek"),E.visible&&E.scale.setScalar(.12+1.04*Math.sin(R/.17*Math.PI)**2)}}}for(let m of c.values()){let{base:v,top:S,count:_}=m;(m.changed||v.count!==_)&&(v.visible=_>0,v.count=_,v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere(),m.changed=!1),S&&(S.visible=_>0,S.count=_,_&&(S.instanceMatrix.needsUpdate=!0,S.computeBoundingSphere()))}},dispose(){u();for(let{body:f,head:A}of e.values())f.dispose(),A?.dispose();l.map.dispose(),l.dispose(),t.dispose(),n.dispose()}}}function vp(s){let e=[],t=[],n=[],i=[],r=[[.8,-.21,.31,16759648],[1.24,.23,.36,6873087],[1.94,.02,.43,16729186],[2.67,-.43,.3,16251903],[3.07,.44,.33,16749113],[3.83,-.39,.4,5956095],[4.15,.4,.34,16730466],[4.92,-.22,.42,16768389]];for(let[h,u,f,A]of r)for(let d=0;d<124;d++){let g=1-2*(d+.5)/124,p=Math.sqrt(1-g*g),m=d*2.39996+h,v=(d%5===0?10:21)+3*Math.sin(d*37),S=new xe(d%9===0?16775389:A);for(let _=0;_<13;_++)e.push(u,f,h),t.push(p*Math.cos(m)*v,g*v,p*Math.sin(m)*v),n.push(S.r,S.g,S.b),i.push(_/12,1.18+.36*Math.sin(d*11.7))}let o=new nt;o.setAttribute("position",new tt(e,3)),o.setAttribute("velocity",new tt(t,3)),o.setAttribute("tint",new tt(n,3)),o.setAttribute("trail",new tt(i,2));let a={age:{value:0},pixelScale:{value:1},spread:{value:1}},l=new ht({uniforms:a,transparent:!0,blending:cn,depthWrite:!1,vertexShader:`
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
      }`}),c=new _n(o,l);return c.visible=!1,c.frustumCulled=!1,s.add(c),{update(h,u,f){c.visible=h>=0&&h<6.7,c.visible&&(a.age.value=h,a.pixelScale.value=Math.max(.78,f/670),a.spread.value=Math.min(1,u.aspect*1.1),c.position.copy(u.position),c.rotation.y=Math.atan2(u.matrixWorld.elements[8],u.matrixWorld.elements[10]))},dispose(){o.dispose(),l.dispose()}}}function _p(s,e){let t=new qt(35,1.7777777777777777,.16,1600),n=new Lt(640,360,{minFilter:yt}),i=document.createElement("canvas");i.width=1024,i.height=120;let r=i.getContext("2d"),o=new $t(i);o.colorSpace=xt;let a=new dt(new Qn(1,1),new jt({map:n.texture})),l=new dt(new Qn(1,1),new jt({map:o,toneMapped:!1}));a.rotation.y=l.rotation.y=-Math.PI/2,s.add(a,l);let c="",h=-1/0,u=null,f=0,A=1/0,d="",g=!1,p=-1/0,m=new D,v=new De,S=new Jn,_=new bn;return{prepare(M){let E=e.getRenderTarget();try{return e.setRenderTarget(n),M(t)}finally{e.setRenderTarget(E)}},update(M,E,x,y,B,b){let{x:R,y:F,width:O,name:I,result:z,clip:G}=x.screen,U=O*9/16;a.position.set(R,F,0),l.position.set(R-.04,F-U*.4,0),a.scale.set(O,U,1),l.scale.set(O,U*.212,1),m.copy(a.position).applyMatrix4(M.matrixWorldInverse);let Z=-m.z;if(a.visible=l.visible=!1,M.position.x>=R||Z>O*16||(_.min.set(R-.1,F-U*.52-.06,-O/2-.06),_.max.set(R+.06,F+U/2+.06,O/2+.06),v.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),S.setFromProjectionMatrix(v,M.coordinateSystem,M.reversedDepth),!S.intersectsBox(_)))return;(u!==G?.source||G?.age<f)&&(u=G?.source,f=G?.age??0,h=-1/0);let k=G?G.age-f:y,Y=O*M.projectionMatrix.elements[5]*(e.domElement?.height??720)/(2*Math.max(Z,.01)),H=(G?[12,18,24,30]:[6,10,15,30])[B]??15,K=!G&&Y<56?2/H:1/H,re=k>=A;if(k<h||re||k-h>=K-1e-5){let ie=G?.sample(k,t.aspect),he=ie?.subject??E;if(!ie?.contactHold||!g||re||k<h||h===-1/0){let we=Y>(n.width===640?420:500)?640:Y>(n.width===320?310:250)?512:320;if(we!==n.width&&(y<p||y-p>=.75)&&(n.setSize(we,we*9/16),p=y),ie){let{plannedEye:Ae,plannedAim:Be,focal:je}=ie.view;t.position.fromArray(Ae),t.lookAt(...Be),t.fov=360/Math.PI*Math.atan(.5/je),t.setViewOffset(1600,900,0,90,1600,900)}else t.position.set(E.x+3.45,E.y+1.85,E.z-4.9),t.lookAt(E.x+.2,E.y+(E.state==="flight"?.34:.78),E.z),t.fov=35,t.clearViewOffset();let te=e.getRenderTarget(),Ie=e.shadowMap.needsUpdate;try{e.shadowMap.needsUpdate=!1,e.setRenderTarget(n),b(t,G?he:null)}finally{e.setRenderTarget(te),e.shadowMap.needsUpdate=Ie}}A=ie?.nextCut??1/0,g=!!ie?.contactHold,d=ie?.shot??"",h=k}let W=(G?"R":"L")+d+"|"+I+"|"+z;W!==c&&(r.fillStyle="#063c48",r.fillRect(0,0,1024,120),r.fillStyle="#19d5b1",r.fillRect(0,0,12,120),r.textAlign="left",G&&(r.fillStyle="#be2440",r.fillRect(22,10,206,100),r.font="bold 32px sans-serif",r.fillStyle="#fff",r.fillText("POWTÓRKA",32,50,187),r.font="bold 39px sans-serif",r.fillText(d,32,93,187)),r.font="bold 56px sans-serif",r.fillStyle="#fff",r.fillText(I,G?248:34,81,G?306:510),r.textAlign="right",r.fillStyle="#92f8db",r.fillText(z,997,81,416),o.needsUpdate=!0),c=W,a.visible=l.visible=!0},dispose(){n.dispose(),o.dispose(),a.geometry.dispose(),l.geometry.dispose(),a.material.dispose(),l.material.dispose()}}}function C_(){let s=document.createElement("canvas");s.width=512,s.height=256;let e=s.getContext("2d"),t=365,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function i(o,a,l,c,h,u){e.strokeStyle=u,e.lineWidth=h,e.lineCap="round",e.beginPath(),e.moveTo(o,a),e.lineTo(l,c),e.stroke()}i(1,128,508,128,10,"#36433d");for(let o of[-1,1])for(let a=0;a<32;a++){let l=12+a*14,c=(.7+n()*.3)*(1-l/560),h=105*c,u=o*111*c;i(l,128,l+h,128+u,6,"#293f3c");for(let A=0;A<28;A++){let d=A/28,g=l+h*d,p=128+u*d;i(g,p,g+(11+n()*26)*c,p+o*(n()*37-9)*c,3+n()*5,["#174139","#396451","#54796a"][A%3])}let f=.34+n()*.54;i(l,128,l+h*f,128+u*f,6+10*c,"#adc4d2"),i(l,126,l+h*f,126+u*f,4+7*c,"#eef5fc")}let r=new $t(s);return r.colorSpace=xt,r}function xp(s,e){let t=[],n=[],i=[];for(let o=0;o<s;o++)for(let a=0;a<e;a++){let l=o/s,c=2*Math.PI*a/e+o*2.33,h=Math.cos(c),u=Math.sin(c),f=.25*(1-l)*(.93+.14*Math.sin(o*15+a*36)),A=t.length/3;for(let d of[0,.56,1])for(let g of[-1,1]){let p=d*f,m=g*f*.34;t.push(p*h-m*u,.35+.65*l-f*(.84*d+.11*Math.sin(3.14*d)+.08*Math.sin(a*3)),p*u+m*h),n.push(d,g>0?1:0)}for(let d of[A,A+2])i.push(d,d+1,d+2,d+2,d+1,d+3)}let r=new nt;return r.setAttribute("position",new tt(t,3)),r.setAttribute("uv",new tt(n,2)),r.setIndex(i),r.computeVertexNormals(),r}function yp(s){let e=C_(),t=new It({map:e,side:bt,alphaTest:.39,roughness:.92}),n=[xp(16,10),xp(9,7)],i=[];function r(){for(let o of i)s.remove(o),o.dispose();i.length=0}return{groups:i,shapes:n,plant(o){r();let a=new Map;for(let{spruce:h,list:u}of o){if(!h)continue;let[f,A,d]=u[0],g=(u[2][1]-A)/.48,p=Math.floor(f/48)+":"+Math.floor(d/42);a.has(p)||a.set(p,[]),a.get(p).push({x:f,y:A,z:d,height:g})}let l=new De,c=new D;for(let h of a.values()){let u=new ln(n[1],t,h.length);h.forEach(({x:f,y:A,z:d,height:g},p)=>{let m=g*(1+.15*Math.sin(f*11));l.makeRotationY(f+d).scale(c.set(m,g,m)).setPosition(f+.06,A,d+.07),u.setMatrixAt(p,l)}),u.computeBoundingSphere(),u.boundingSphere.radius+=2,u.receiveShadow=!0,s.add(u),i.push(u)}},update(o,a){for(let l of i){let c=l.boundingSphere;l.geometry=n[+(o.position.distanceTo(c.center)>c.radius+([0,35,75,140][a]??75))]}},dispose(){r(),e.dispose(),t.dispose();for(let o of n)o.dispose()}}}function Sp(){let s=document.createElement("canvas");s.width=2048,s.height=512;let e=s.getContext("2d"),t=new $t(s);t.anisotropy=4;let n,i,r,o;return{texture:t,update(a,l){let{snowRuns:c,excludeRun:h,scale:u}=a,f=Math.round(l*8)/8;if(n===c.at(-1)&&i===h&&r===f&&o===u)return;n=c.at(-1),i=h,r=f,o=u,e.fillStyle="black",e.fillRect(0,0,2048,512);let A=2048/(240*u);for(let d=0;d<c.length;d++){if(c[d]===h)continue;let g=.71*Math.pow(.898-.27*f,c.length-1-d);for(let p of c[d])if(!(p.length<2)){e.beginPath();for(let[m,v,S]of p)e.lineTo(m*A,256-(v-S*.5)*32);for(let m=p.length-1;m>=0;m--){let[v,S,_]=p[m];e.lineTo(v*A,256-(S+_*.5)*32)}e.closePath(),e.fillStyle="rgba(255,255,255,"+g+")",e.fill()}}t.needsUpdate=!0},dispose(){t.dispose()}}}async function Mp(s,e){let t=new Map,n=new li;await Promise.all(Object.entries(e??{}).map(async([r,o])=>{let a=await n.loadAsync(o).catch(()=>null);a&&(a.colorSpace=xt,t.set(r,a))}));let i=Array.from({length:3},()=>{let r=new dt(new Wi(.018,.021,1,10),new It({color:12238535,roughness:.36,metalness:.65})),o=new dt(new Qn(1,.75,18,4),new It({roughness:.9,side:bt}));return r.visible=o.visible=!1,s.add(r,o),{pole:r,cloth:o}});return{update(r){i.forEach(({pole:o,cloth:a},l)=>{let c=r?.codes[l];if(o.visible=a.visible=!!(t.has(c)&&r.time>4.35),!o.visible)return;a.material.map!==t.get(c)&&(a.material.map=t.get(c),a.material.needsUpdate=!0);let{x:h,y:u,z:f,prop:A,time:d}=r,g=Math.min(1,Math.max(0,(d-4.35-l*.11)/2.25)),p=g*g*(3-2*g),m=h+(3.2+[0,1.42,-1.42][l])*A,S=3.12+([4.74,4.39,4.18][l]-3.12)*p,_=S+.74-2.94;o.position.set(m+.57*A,u+(2.94+_/2)*A,f+8.29*A),o.scale.y=_*A,a.position.set(m,u+(S+.23)*A,f+8.29*A),a.scale.set(-1.14*A,1.14*A,A);let{uv:M,position:E}=a.geometry.attributes;for(let x=0;x<E.count;x++){let y=M.getX(x),B=M.getY(x),b=Math.sin(9*y+B-d*4.8);E.setXYZ(x,y-.5,(B-.5)*.75+y*(.038*b-.062),y*.12*b)}E.needsUpdate=!0,a.geometry.computeVertexNormals()})},dispose(){for(let{pole:r,cloth:o}of i)for(let a of[r,o])s.remove(a),a.material.dispose(),a.geometry.dispose();for(let r of t.values())r.dispose()}}}var Ep=[{vertices:[63,947,121,0,0,116,943,92,0,0,118,1054,87,0,0,592,802,203,1,1,615,782,154,1,1,-592,802,203,1,1,-537,894,101,1,1,-622,780,193,1,1,-594,783,190,1,1,122,77,29,0,1,89,80,40,0,1,87,98,-45,0,1,-54,78,29,0,1,-89,80,40,0,1,-120,80,-39,0,1,-87,98,-45,0,1,-9,1190,-14,0,3,7,1210,-38,0,3,-27,1210,-38,0,3,18,1184,13,0,3,44,1210,39,0,3,25,1210,39,0,3,0,1210,39,0,3,-24,1210,36,0,3,-12,1210,38,0,3,-5,1210,-39,0,3,10,1189,-10,0,3,11,1183,1,0,3,-8,1178,17,0,3,-13,1174,-15,0,3,44,1142,-49,0,0,47,1143,24,0,0,-21,1143,45,0,0,-50,1142,-39,0,0,-24,1142,-57,0,0,38,357,60,0,2,50,355,21,0,2,86,353,7,0,2,88,357,109,0,2,51,353,98,0,2,-88,354,108,0,2,-51,353,98,0,2,-136,356,55,0,2,-125,351,92,0,2,161,641,-2,0,0,142,628,-94,0,0,34,615,79,0,2,78,601,98,0,2,-25,610,8,0,2,124,356,20,0,2,136,356,55,0,2,-38,357,60,0,2,-86,353,7,0,2,-50,355,21,0,2,-120,611,73,0,2,-79,598,97,0,2,120,611,73,0,2,3,632,10,0,0,23,600,7,0,2,-87,633,-125,0,0,-142,628,-94,0,0,86,638,-127,0,0,-101,1122,64,0,0,-118,1054,87,0,0,-51,1124,92,0,0,-81,642,133,0,0,-105,1104,15,1,0,-128,1025,-30,0,0,131,1069,34,0,0,105,1104,15,1,0,-103,1105,-79,1,0,-334,967,22,1,0,-320,940,9,1,0,315,931,-31,1,0,320,940,9,1,0,353,1001,-31,1,0,348,993,8,1,0,-315,931,-31,1,0,348,993,-70,1,0,333,967,-84,1,0,-353,1001,-31,1,0,-348,993,8,1,0,-333,967,-84,1,0,-320,940,-71,1,0,334,967,22,1,0,-108,1035,15,1,0,-490,853,89,1,1,-489,886,143,1,1,-464,874,104,1,0,-468,897,104,1,0,490,853,89,1,1,464,874,104,1,0,468,897,104,1,0,-501,880,43,1,0,540,859,50,1,1,501,880,43,1,0,-487,913,98,1,0,537,894,101,1,1,487,913,98,1,0,489,886,143,1,1,506,902,130,1,1,-540,859,50,1,1,-542,883,61,1,1,510,901,52,1,0,-510,901,52,1,0,-118,1121,-31,0,0,93,1125,-105,0,0,53,1123,92,0,0,101,1122,64,0,0,-49,1126,-118,0,0,-97,1124,-103,0,0,125,352,92,0,2,-44,83,-3,0,1,-70,37,161,0,1,106,38,177,0,1,138,37,161,0,1,129,1070,-105,0,0,119,1059,-120,0,0,-129,1069,-106,0,0,-106,1051,-126,0,0,-120,878,-84,0,0,65,841,-112,0,0,-68,838,-111,0,0,81,642,133,0,0,0,647,135,0,0,-37,1210,36,0,3,18,1210,-39,0,3,-37,1210,39,0,3,-43,1210,37,0,3,-6,1200,-39,0,3,33,1210,36,0,3,25,1193,39,0,3,12,1210,37,0,3,-31,1210,39,0,3,43,1210,36,0,3,14,1176,38,0,3,-34,1210,-38,0,3,-18,1210,-39,0,3,40,1210,39,0,3,8,1169,108,0,3,-9,1171,38,0,3,19,1210,-39,0,3,34,1210,-39,0,3,-32,1210,-39,0,3,43,1210,36,0,3,-20,1182,39,0,3,27,1210,-39,0,3,-29,1202,36,0,3,-19,1210,-39,0,3,40,1210,39,0,3,27,1210,-39,0,3,-42,1210,39,0,3,33,1210,36,0,3,-33,1210,-38,0,3,3,1188,-15,0,3,8,1201,-38,0,3,33,1210,-38,0,3,33,1210,-38,0,3,-27,1210,-39,0,3,-130,5,5,0,1,-108,0,-68,0,1,-139,1,157,0,1,-69,1,158,0,1,93,2,-81,0,1,108,0,-68,0,1,130,5,5,0,1,139,1,157,0,1,72,1,-64,0,1,-93,2,-81,0,1,-47,1,54,0,1,107,2,176,0,1,44,83,-3,0,1,44,50,44,0,1,54,78,29,0,1,-131,59,-7,0,1,-122,77,29,0,1,131,59,-7,0,1,-44,50,44,0,1,47,1,54,0,1,-106,38,177,0,1,-138,37,161,0,1,-65,962,119,0,0,594,783,190,1,1,605,815,137,1,1,-605,815,137,1,1,120,80,-39,0,1,-20,1184,11,0,3,-47,1143,24,0,0,-124,356,20,0,2,-34,615,79,0,2,39,618,-88,0,2,108,1035,15,1,0,-130,1036,-89,0,0,-348,993,-70,1,0,46,1104,-129,0,0,70,37,161,0,1,-78,658,-126,0,0,-44,1210,39,0,3,542,883,61,1,1,-506,902,130,1,1,-55,80,-37,0,1,-496,857,54,1,1,-39,618,-88,0,2,-116,943,92,0,0,320,940,-71,1,0,120,878,-84,0,0,622,780,193,1,1,-615,782,154,1,1,8,1179,18,0,3,24,1143,44,0,0,-161,641,-2,0,0,0,639,-110,0,0,118,1121,-31,0,0,103,1105,-79,1,0,128,1025,-30,0,0,107,1036,-79,1,0,-131,1069,34,0,0,-72,1,-64,0,1,-107,2,176,0,1,55,80,-37,0,1,69,1,158,0,1,496,857,54,1,1,128,1115,0,0,5,54,1200,0,0,3,104,1115,68,0,5,44,1200,24,0,3,40,1115,110,0,5,17,1200,40,0,3,-40,1115,110,0,5,-17,1200,40,0,3,-104,1115,68,0,5,-44,1200,24,0,3,-128,1115,0,0,5,-54,1200,0,0,3,-104,1115,-68,0,5,-44,1200,-24,0,3,-40,1115,-110,0,5,-17,1200,-40,0,3,40,1115,-110,0,5,17,1200,-40,0,3,104,1115,-68,0,5,44,1200,-24,0,3,44,1160,33,0,3,36,1160,65,0,3,14,1160,85,0,3,-14,1160,85,0,3,-36,1160,65,0,3,-44,1160,33,0,3,-36,1160,1,0,3,-14,1160,-19,0,3,14,1160,-19,0,3,36,1160,1,0,3,74,1200,32,0,3,60,1200,78,0,3,23,1200,106,0,3,-23,1200,106,0,3,-60,1200,78,0,3,-74,1200,32,0,3,-60,1200,-14,0,3,-23,1200,-42,0,3,23,1200,-42,0,3,60,1200,-14,0,3,89,1260,23,0,3,72,1260,79,0,3,28,1260,113,0,3,-28,1260,113,0,3,-72,1260,79,0,3,-89,1260,23,0,3,-72,1260,-33,0,3,-28,1260,-67,0,3,28,1260,-67,0,3,72,1260,-33,0,3,86,1335,15,0,3,70,1335,70,0,3,27,1335,104,0,3,-27,1335,104,0,3,-70,1335,70,0,3,-86,1335,15,0,3,-70,1335,-40,0,3,-27,1335,-74,0,3,27,1335,-74,0,3,70,1335,-40,0,3,97,1302,12,0,4,78,1302,77,0,4,30,1302,118,0,4,-30,1302,118,0,4,-78,1302,77,0,4,-97,1302,12,0,4,-78,1302,-53,0,4,-30,1302,-94,0,4,30,1302,-94,0,4,78,1302,-53,0,4,98,1350,10,0,4,79,1350,73,0,4,30,1350,112,0,4,-30,1350,112,0,4,-79,1350,73,0,4,-98,1350,10,0,4,-79,1350,-53,0,4,-30,1350,-92,0,4,30,1350,-92,0,4,79,1350,-53,0,4,65,1404,7,0,4,53,1404,51,0,4,20,1404,78,0,4,-20,1404,78,0,4,-53,1404,51,0,4,-65,1404,7,0,4,-53,1404,-37,0,4,-20,1404,-64,0,4,20,1404,-64,0,4,53,1404,-37,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,15,1230,116,0,3,5,1230,127,0,3,-12,1230,123,0,3,-12,1230,109,0,3,5,1230,105,0,3,19,1242,121,0,3,6,1242,137,0,3,-15,1242,131,0,3,-15,1242,111,0,3,6,1242,105,0,3,6,1277,113,0,3,2,1277,119,0,3,-5,1277,117,0,3,-5,1277,109,0,3,2,1277,107,0,3,-22,1261,114,0,1,-30,1261,120,0,1,-44,1261,118,0,1,-44,1261,110,0,1,-30,1261,108,0,1,-22,1270,114,0,1,-30,1270,120,0,1,-44,1270,118,0,1,-44,1270,110,0,1,-30,1270,108,0,1,-34,1273,114,0,1,-34,1273,114,0,1,-34,1273,114,0,1,-34,1273,114,0,1,-34,1273,114,0,1,46,1261,114,0,1,38,1261,120,0,1,24,1261,118,0,1,24,1261,110,0,1,38,1261,108,0,1,46,1270,114,0,1,38,1270,120,0,1,24,1270,118,0,1,24,1270,110,0,1,38,1270,108,0,1,34,1273,114,0,1,34,1273,114,0,1,34,1273,114,0,1,34,1273,114,0,1,34,1273,114,0,1,17,1208,112,0,1,5,1208,116,0,1,-14,1208,114,0,1,-14,1208,110,0,1,5,1208,108,0,1,18,1214,112,0,1,6,1214,116,0,1,-15,1214,114,0,1,-15,1214,110,0,1,6,1214,108,0,1],indices:[0,1,107,2,107,1,7,5,6,28,208,140,19,131,135,137,133,23,157,150,138,23,24,137,26,27,30,31,30,27,33,29,34,54,43,55,40,55,43,123,47,56,57,58,46,62,63,64,87,88,89,94,221,95,98,99,100,78,75,103,106,109,30,34,30,109,109,110,34,171,173,35,36,11,219,12,13,113,179,113,13,131,149,138,116,215,117,70,110,118,119,118,110,192,120,67,0,123,1,65,124,181,0,181,124,154,155,26,150,25,126,155,154,129,218,161,162,195,220,114,170,114,220,173,171,172,169,160,217,0,107,181,64,181,107,7,6,184,7,8,5,21,126,132,152,150,126,133,137,18,22,25,24,16,186,148,27,19,31,186,187,28,32,28,187,111,50,56,59,202,52,53,52,202,58,57,190,69,68,76,84,76,68,70,118,193,82,193,118,87,89,96,94,95,198,103,198,95,102,6,104,97,103,75,81,96,71,89,71,96,6,80,104,193,104,80,109,106,194,50,176,49,185,49,176,38,10,111,9,111,10,35,36,171,219,171,36,49,185,11,117,213,116,45,205,44,203,210,54,122,121,61,60,120,196,122,196,120,56,1,123,129,148,143,166,115,170,114,170,115,167,178,171,172,171,178,99,91,3,182,3,91,198,183,94,4,94,183,102,184,6,88,8,86,7,207,8,143,151,18,126,21,152,18,125,133,138,150,152,144,157,138,151,143,197,145,148,186,154,29,16,44,56,50,48,189,51,41,51,189,59,52,60,188,60,52,189,55,41,211,190,57,211,196,61,105,80,66,81,66,80,192,67,83,77,83,67,68,191,84,74,84,191,118,192,82,83,82,192,79,78,95,103,95,78,75,98,97,72,71,88,89,88,71,96,81,6,80,6,81,111,9,50,176,50,9,38,173,10,11,37,49,173,195,10,114,10,195,145,139,131,141,143,142,142,143,150,213,117,106,108,69,212,63,85,67,1,56,44,60,210,120,45,61,205,121,205,61,196,122,61,54,65,203,138,20,144,126,25,17,18,137,143,127,147,145,150,157,142,138,149,20,155,141,26,135,139,19,143,141,129,171,219,167,174,14,159,160,159,14,108,107,2,100,99,3,94,4,221,199,6,5,201,86,207,8,207,86,184,207,7,142,134,156,137,24,25,136,197,143,125,18,151,50,49,44,45,44,49,51,53,48,202,48,53,40,41,55,124,46,123,47,123,46,124,57,46,211,61,190,211,202,59,181,64,203,63,203,64,105,70,80,193,80,70,85,72,67,77,67,72,96,199,87,79,95,204,221,204,95,98,75,76,173,38,39,39,35,173,11,36,37,13,175,179,180,179,175,115,9,114,10,114,9,145,151,127,131,151,145,138,151,131,205,117,215,213,106,212,118,119,192,120,192,119,203,63,67,123,0,124,181,203,65,133,125,151,133,24,23,134,20,149,146,142,156,131,130,149,164,165,166,178,167,164,106,117,194,206,183,97,183,206,4,136,153,128,142,157,144,126,17,132,186,28,145,208,19,139,130,141,146,153,158,128,26,141,19,20,134,142,22,132,25,17,25,132,34,29,30,154,30,29,19,208,31,209,31,208,56,38,111,211,57,202,48,202,57,119,109,194,199,96,6,73,90,91,76,84,98,92,98,84,88,77,72,82,83,93,201,93,83,40,13,12,43,42,175,174,175,42,15,188,52,22,133,151,138,22,151,158,143,148,2,214,191,2,68,69,216,85,63,62,105,66,21,138,152,158,136,143,127,197,128,145,140,139,21,132,22,129,16,148,16,129,154,160,161,159,174,159,180,161,180,159,176,115,165,166,165,115,161,160,162,166,220,164,177,113,169,162,169,113,172,178,195,220,195,178,206,97,3,206,182,4,156,149,146,147,158,148,19,27,26,20,142,144,154,26,30,208,28,209,32,209,28,29,33,186,187,186,33,35,58,36,190,36,58,42,210,188,60,188,210,110,109,119,90,73,221,83,77,201,82,93,193,104,193,93,62,187,105,31,212,30,106,30,212,108,31,107,209,107,31,33,34,110,51,112,53,200,53,112,40,43,13,175,13,43,42,188,174,14,174,188,188,15,14,68,2,191,63,66,216,44,205,214,67,210,203,141,155,129,131,139,135,133,22,24,136,158,153,151,197,127,176,165,185,164,185,165,163,167,11,219,11,167,112,217,200,168,160,15,14,15,160,175,174,180,178,164,220,173,172,195,100,3,97,221,4,90,182,90,4,206,3,182,101,201,207,199,5,87,16,29,186,39,46,35,58,35,46,210,42,54,61,45,37,49,37,45,46,39,47,38,47,39,65,54,55,120,119,122,196,59,60,212,75,213,78,213,75,191,214,74,73,74,214,116,79,215,204,215,79,216,71,85,72,85,71,99,98,92,101,102,93,104,93,102,198,103,97,204,221,73,86,201,77,187,33,105,110,105,33,108,212,31,107,209,64,32,64,209,62,64,187,32,187,64,112,51,12,53,200,15,141,142,146,215,214,205,66,63,62,214,1,44,210,67,120,140,145,28,25,143,137,139,140,208,143,25,150,161,218,180,179,180,218,163,164,167,185,164,11,163,11,164,217,112,169,177,169,112,200,217,15,168,15,217,205,121,117,194,117,121,198,97,183,91,90,182,102,101,184,207,184,101,87,5,88,8,88,5,134,149,156,145,147,148,149,130,146,158,147,127,141,130,131,127,128,158,131,19,141,197,136,128,43,54,42,61,37,190,36,190,37,38,56,47,124,65,189,55,189,65,124,189,57,48,57,189,122,119,121,194,121,119,211,59,196,212,69,75,76,75,69,215,204,214,73,214,204,213,78,116,79,116,78,66,81,216,71,216,81,99,92,91,101,93,201,100,97,98,91,74,73,74,91,84,92,84,91,77,88,86,41,12,51,12,41,40,15,52,53,22,138,21,1,214,2,69,108,2,70,105,110,113,179,162,218,162,179,168,217,160,170,220,166,12,177,112,9,115,176,169,162,160,12,113,177,222,223,224,224,223,225,224,225,226,226,225,227,226,227,228,228,227,229,228,229,230,230,229,231,230,231,232,232,231,233,232,233,234,234,233,235,234,235,236,236,235,237,236,237,238,238,237,239,238,239,240,240,239,241,240,241,222,222,241,223,242,252,243,243,252,253,243,253,244,244,253,254,244,254,245,245,254,255,245,255,246,246,255,256,246,256,247,247,256,257,247,257,248,248,257,258,248,258,249,249,258,259,249,259,250,250,259,260,250,260,251,251,260,261,251,261,242,242,261,252,252,262,253,253,262,263,253,263,254,254,263,264,254,264,255,255,264,265,255,265,256,256,265,266,256,266,257,257,266,267,257,267,258,258,267,268,258,268,259,259,268,269,259,269,260,260,269,270,260,270,261,261,270,271,261,271,252,252,271,262,262,272,263,263,272,273,263,273,264,264,273,274,264,274,265,265,274,275,265,275,266,266,275,276,266,276,267,267,276,277,267,277,268,268,277,278,268,278,269,269,278,279,269,279,270,270,279,280,270,280,271,271,280,281,271,281,262,262,281,272,282,292,283,283,292,293,283,293,284,284,293,294,284,294,285,285,294,295,285,295,286,286,295,296,286,296,287,287,296,297,287,297,288,288,297,298,288,298,289,289,298,299,289,299,290,290,299,300,290,300,291,291,300,301,291,301,282,282,301,292,292,302,293,293,302,303,293,303,294,294,303,304,294,304,295,295,304,305,295,305,296,296,305,306,296,306,297,297,306,307,297,307,298,298,307,308,298,308,299,299,308,309,299,309,300,300,309,310,300,310,301,301,310,311,301,311,292,292,311,302,302,312,303,303,312,313,303,313,304,304,313,314,304,314,305,305,314,315,305,315,306,306,315,316,306,316,307,307,316,317,307,317,308,308,317,318,308,318,309,309,318,319,309,319,310,310,319,320,310,320,311,311,320,321,311,321,302,302,321,312,322,327,323,323,327,328,323,328,324,324,328,329,324,329,325,325,329,330,325,330,326,326,330,331,326,331,322,322,331,327,327,332,328,328,332,333,328,333,329,329,333,334,329,334,330,330,334,335,330,335,331,331,335,336,331,336,327,327,336,332,337,342,338,338,342,343,338,343,339,339,343,344,339,344,340,340,344,345,340,345,341,341,345,346,341,346,337,337,346,342,342,347,343,343,347,348,343,348,344,344,348,349,344,349,345,345,349,350,345,350,346,346,350,351,346,351,342,342,351,347,352,357,353,353,357,358,353,358,354,354,358,359,354,359,355,355,359,360,355,360,356,356,360,361,356,361,352,352,361,357,357,362,358,358,362,363,358,363,359,359,363,364,359,364,360,360,364,365,360,365,361,361,365,366,361,366,357,357,366,362,367,372,368,368,372,373,368,373,369,369,373,374,369,374,370,370,374,375,370,375,371,371,375,376,371,376,367,367,376,372]},{vertices:[634,765,205,1,1,-634,765,205,1,1,127,78,32,0,1,-45,74,20,0,1,-30,1210,-39,0,3,16,1181,15,0,3,45,1210,39,0,3,21,1210,39,0,3,-12,1210,-39,0,3,-18,1182,16,0,3,3,1183,-16,0,3,0,1145,-65,0,0,62,352,10,0,2,49,341,102,0,2,-48,333,100,0,2,-141,311,54,0,2,135,588,55,0,2,131,687,-98,0,0,79,648,134,0,0,-28,611,-70,0,2,141,311,54,0,2,-62,352,10,0,2,-135,588,55,0,2,-61,614,101,0,2,21,625,82,0,0,-120,625,-117,0,0,-43,1139,55,0,0,129,1056,49,0,0,123,1118,1,0,0,-110,1111,-111,0,0,-344,983,20,1,0,-401,899,33,1,0,486,928,43,1,0,338,963,-87,1,0,-325,949,-81,1,0,324,935,15,1,0,-133,1048,32,0,0,-486,905,116,1,1,461,870,94,1,0,512,859,51,1,1,486,905,116,1,1,-512,859,51,1,1,-535,895,72,1,1,-123,1118,1,0,0,45,1140,51,0,0,-82,39,174,0,1,82,39,174,0,1,-121,1029,-96,0,0,13,1210,-39,0,3,-42,1210,39,0,3,-19,1210,-39,0,3,32,1201,39,0,3,-20,1210,39,0,3,-16,1171,39,0,3,34,1210,-39,0,3,21,1210,-39,0,3,30,1210,-39,0,3,-34,1210,-38,0,3,-112,0,-71,0,1,112,0,-71,0,1,68,2,-62,0,1,-52,1,132,0,1,140,7,173,0,1,45,74,20,0,1,-127,78,32,0,1,52,1,132,0,1,-140,7,173,0,1,-108,1042,100,0,0,61,638,-126,0,0,-353,1e3,-59,1,0,-43,1210,39,0,3,-68,2,-62,0,1,110,1107,-114,0,0,105,1026,-68,1,0,128,1115,0,0,5,54,1200,0,0,3,104,1115,68,0,5,44,1200,24,0,3,40,1115,110,0,5,17,1200,40,0,3,-40,1115,110,0,5,-17,1200,40,0,3,-104,1115,68,0,5,-44,1200,24,0,3,-128,1115,0,0,5,-54,1200,0,0,3,-104,1115,-68,0,5,-44,1200,-24,0,3,-40,1115,-110,0,5,-17,1200,-40,0,3,40,1115,-110,0,5,17,1200,-40,0,3,104,1115,-68,0,5,44,1200,-24,0,3,44,1160,33,0,3,36,1160,65,0,3,14,1160,85,0,3,-14,1160,85,0,3,-36,1160,65,0,3,-44,1160,33,0,3,-36,1160,1,0,3,-14,1160,-19,0,3,14,1160,-19,0,3,36,1160,1,0,3,74,1200,32,0,3,60,1200,78,0,3,23,1200,106,0,3,-23,1200,106,0,3,-60,1200,78,0,3,-74,1200,32,0,3,-60,1200,-14,0,3,-23,1200,-42,0,3,23,1200,-42,0,3,60,1200,-14,0,3,89,1260,23,0,3,72,1260,79,0,3,28,1260,113,0,3,-28,1260,113,0,3,-72,1260,79,0,3,-89,1260,23,0,3,-72,1260,-33,0,3,-28,1260,-67,0,3,28,1260,-67,0,3,72,1260,-33,0,3,86,1335,15,0,3,70,1335,70,0,3,27,1335,104,0,3,-27,1335,104,0,3,-70,1335,70,0,3,-86,1335,15,0,3,-70,1335,-40,0,3,-27,1335,-74,0,3,27,1335,-74,0,3,70,1335,-40,0,3,97,1302,12,0,4,78,1302,77,0,4,30,1302,118,0,4,-30,1302,118,0,4,-78,1302,77,0,4,-97,1302,12,0,4,-78,1302,-53,0,4,-30,1302,-94,0,4,30,1302,-94,0,4,78,1302,-53,0,4,98,1350,10,0,4,79,1350,73,0,4,30,1350,112,0,4,-30,1350,112,0,4,-79,1350,73,0,4,-98,1350,10,0,4,-79,1350,-53,0,4,-30,1350,-92,0,4,30,1350,-92,0,4,79,1350,-53,0,4,65,1404,7,0,4,53,1404,51,0,4,20,1404,78,0,4,-20,1404,78,0,4,-53,1404,51,0,4,-65,1404,7,0,4,-53,1404,-37,0,4,-20,1404,-64,0,4,20,1404,-64,0,4,53,1404,-37,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4,0,1420,5,0,4],indices:[18,27,44,9,5,53,44,11,10,22,15,23,14,23,15,72,29,11,12,59,60,3,64,45,23,18,67,56,8,48,55,10,50,62,46,65,61,58,71,18,44,67,26,67,44,7,56,48,52,8,4,7,8,52,10,9,50,10,5,44,25,19,21,28,27,32,35,32,27,34,69,29,59,20,2,13,2,20,13,12,63,60,63,12,47,17,68,16,27,18,60,65,63,40,38,0,32,0,39,4,70,52,6,56,7,53,50,9,19,23,14,15,25,21,30,43,69,31,34,47,29,47,34,32,39,33,37,31,30,37,30,42,69,42,30,13,63,2,59,12,20,63,46,2,55,4,54,54,4,56,67,36,47,25,22,47,25,47,68,22,23,67,51,53,5,4,55,50,37,42,1,41,31,1,57,70,4,17,16,20,14,21,19,68,19,25,43,29,69,36,31,47,66,45,64,62,2,46,53,70,49,51,70,53,6,70,51,17,72,73,65,60,59,54,56,6,57,50,49,10,55,5,48,8,7,16,13,20,68,24,19,32,35,40,14,64,3,58,15,21,7,52,70,6,7,70,50,57,4,64,58,66,2,62,59,66,58,61,62,65,59,3,45,61,63,65,46,54,51,55,5,9,44,26,44,9,10,11,9,26,9,11,13,24,12,68,12,24,25,15,22,38,35,39,34,31,41,34,41,69,42,69,41,44,28,11,72,11,28,14,3,21,71,21,3,14,15,64,58,64,15,67,43,36,16,17,73,47,22,67,40,0,32,39,0,38,68,17,12,20,12,17,24,13,18,28,32,72,33,72,32,27,73,35,72,33,73,31,36,30,33,39,35,26,11,43,29,43,11,21,71,58,43,67,26,73,27,16,4,8,56,71,3,61,42,41,1,37,1,31,6,51,54,50,53,49,51,5,55,70,57,49,13,16,18,18,23,24,19,24,23,47,29,17,72,17,29,35,73,33,43,30,36,40,35,38,28,44,27,66,61,45,74,75,76,76,75,77,76,77,78,78,77,79,78,79,80,80,79,81,80,81,82,82,81,83,82,83,84,84,83,85,84,85,86,86,85,87,86,87,88,88,87,89,88,89,90,90,89,91,90,91,92,92,91,93,92,93,74,74,93,75,94,104,95,95,104,105,95,105,96,96,105,106,96,106,97,97,106,107,97,107,98,98,107,108,98,108,99,99,108,109,99,109,100,100,109,110,100,110,101,101,110,111,101,111,102,102,111,112,102,112,103,103,112,113,103,113,94,94,113,104,104,114,105,105,114,115,105,115,106,106,115,116,106,116,107,107,116,117,107,117,108,108,117,118,108,118,109,109,118,119,109,119,110,110,119,120,110,120,111,111,120,121,111,121,112,112,121,122,112,122,113,113,122,123,113,123,104,104,123,114,114,124,115,115,124,125,115,125,116,116,125,126,116,126,117,117,126,127,117,127,118,118,127,128,118,128,119,119,128,129,119,129,120,120,129,130,120,130,121,121,130,131,121,131,122,122,131,132,122,132,123,123,132,133,123,133,114,114,133,124,134,144,135,135,144,145,135,145,136,136,145,146,136,146,137,137,146,147,137,147,138,138,147,148,138,148,139,139,148,149,139,149,140,140,149,150,140,150,141,141,150,151,141,151,142,142,151,152,142,152,143,143,152,153,143,153,134,134,153,144,144,154,145,145,154,155,145,155,146,146,155,156,146,156,147,147,156,157,147,157,148,148,157,158,148,158,149,149,158,159,149,159,150,150,159,160,150,160,151,151,160,161,151,161,152,152,161,162,152,162,153,153,162,163,153,163,144,144,163,154,154,164,155,155,164,165,155,165,156,156,165,166,156,166,157,157,166,167,157,167,158,158,167,168,158,168,159,159,168,169,159,169,160,160,169,170,160,170,161,161,170,171,161,171,162,162,171,172,162,172,163,163,172,173,163,173,154,154,173,164]}];function b_({vertices:s,indices:e},t){let n=new nt,i=[],r=[];for(let l=0;l<s.length;l+=5)i.push(s[l]/1e3,s[l+1]/1e3,s[l+2]/1e3),r.push(s[l+3],s[l+4]);let o=e.slice();function a(l,c,h,u,f,A,d){let g=i.length/3,p=8;for(let m=0;m<=4;m++){let v=m*Math.PI/4;for(let S=0;S<p;S++){let _=S*Math.PI/4;if(i.push(l+u*Math.sin(v)*Math.cos(_),c+f*Math.cos(v),h+A*Math.sin(v)*Math.sin(_)),r.push(0,d),m===4)continue;let M=g+m*p+S,E=g+m*p+(S+1)%p;m>0&&o.push(M,E,M+p),m<3&&o.push(E,E+p,M+p)}}}if(t===0){a(0,1.317,.018,.112,.032,.119,5),a(0,1.426,.009,.038,.041,.039,6),a(0,1.146,.008,.142,.058,.134,5),a(0,1.233,.131,.021,.024,.021,3);for(let l of[-1,1])a(.04*l,1.265,.112,.037,.019,.016,7)}return n.setAttribute("position",new tt(i,3)),n.setAttribute("fanPart",new tt(r,2)),n.setIndex(o),n.computeVertexNormals(),n}function Cp(s,e,t){let n=Ep.map(b_),i=new It({roughness:.84,side:bt});i.onBeforeCompile=h=>{h.uniforms.fanClock={value:t},h.vertexShader=`attribute vec2 fanPart; uniform vec4 fanClock;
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
      `)};let r=new Map;for(let{supporter:h}of s){if(!h)continue;let[u,,f]=h.origin,A=Math.floor(u/20)+":"+Math.floor(f/16);r.has(A)||r.set(A,[]),r.get(A).push(h)}let o=[],a=new De,l=new D,c=new xe;for(let h of r.values()){let u=new ln(n[1],i,h.length);h.forEach(({origin:f,direction:A,height:d,coat:g},p)=>{a.makeRotationY(Math.atan2(A[0],A[1]));let m=d/1.74,v=m*(.94+.1*Math.sin(f[0]*12.7));a.scale(l.set(v,m,v)),a.setPosition(...f),u.setMatrixAt(p,a),u.setColorAt(p,c.set(g))}),u.receiveShadow=!0,u.computeBoundingSphere(),u.boundingSphere.radius+=2,e.add(u),o.push(u)}return{stands:o,shapes:n,update(h,u,f=1){let A=[12,30,48,88][u]*f;for(let d of o){let g=d.boundingSphere,p=A+g.radius+(d.geometry===n[0]?4:0);d.geometry=n[+(h.position.distanceToSquared(g.center)>p*p)]}},dispose(){for(let h of o)e.remove(h),h.dispose();for(let h of n)h.dispose();i.dispose()}}}function lc(s){let e=new Map,t=new Map,n=s.clone();return wp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function wp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)wp(s.children[n],e.children[n],t)}var cc=class extends Zn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new hc(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new hc(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new pu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Zi.extractUrlBase(e);o=Zi.resolveURL(c,this.path)}else o=Zi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _i(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Rp){try{o[ut.KHR_BINARY_GLTF]=new Au(e)}catch(u){i&&i(u);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Su(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:o[u]=new jh;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[u]=new mu(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[u]=new gu;break;case ut.KHR_MESH_QUANTIZATION:o[u]=new xu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function I_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Vt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zh=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new xe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ys(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ys(h),c.distance=u;break;case"spot":c=new qs(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},jh=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let i=[];e.color=new xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],dn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(i)}},$h=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},eu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(r,r)}return Promise.all(i)}},tu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},nu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},su=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,xt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},ru=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},ou=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(r[0],r[1],r[2],dn),Promise.all(i)}},au=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},lu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(r[0],r[1],r[2],dn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,xt)),Promise.all(i)}},cu=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},hu=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},uu=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},fu=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},du=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},hc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(A){return A.buffer}):o.ready.then(function(){let A=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(A),h,u,f,i.mode,i.filter),A})})}else return null}},pu=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==$n.TRIANGLES&&c.mode!==$n.TRIANGLE_STRIP&&c.mode!==$n.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,A=[];for(let d of u){let g=new De,p=new D,m=new pn,v=new D(1,1,1),S=new ln(d.geometry,d.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),S.setMatrixAt(M,g.compose(p,m,v));let _=null;for(let M in l)if(M==="_COLOR_0"){let E=l[M];S.instanceColor=new Vi(E.array,E.itemSize,E.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(_===null){let x=S.geometry;_=new nt,_.name=x.name;for(let y in x.attributes)_.setAttribute(y,x.attributes[y]);for(let y in x.morphAttributes)_.morphAttributes[y]=x.morphAttributes[y];x.index!==null&&_.setIndex(x.index),_.morphTargetsRelative=x.morphTargetsRelative;for(let y of x.groups)_.addGroup(y.start,y.count,y.materialIndex);x.boundingBox!==null&&(_.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(_.boundingSphere=x.boundingSphere.clone()),_.drawRange.start=x.drawRange.start,_.drawRange.count=x.drawRange.count,_.userData=Object.assign({},x.userData),S.geometry=_}let E=l[M];_.setAttribute(M,new Vi(E.array,E.itemSize,E.normalized))}Et.prototype.copy.call(S,d),this.parser.assignFinalMaterial(S),A.push(S)}return h.isGroup?(h.clear(),h.add(...A),h):A[0]}))}},Rp="glTF",ya=12,bp={JSON:1313821514,BIN:5130562},Au=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ya),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Rp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ya,r=new DataView(e,ya),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===bp.JSON){let c=new Uint8Array(e,ya+o,a);this.content=n.decode(c)}else if(l===bp.BIN){let c=ya+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},mu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=_u[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=_u[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],A=So[f.componentType];c[u]=A.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(A){for(let d in A.attributes){let g=A.attributes[d],p=l[d];p!==void 0&&(g.normalized=p)}u(A)},a,c,dn,f)})})}},gu=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},xu=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},uc=class extends vi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,A=f*u,d=e*c,g=d-c,p=-2*A+3*f,m=A-f,v=1-p,S=m-f+u;for(let _=0;_!==a;_++){let M=o[g+_+a],E=o[g+_+l]*h,x=o[d+_+a],y=o[d+_]*h;r[_]=v*M+S*E+p*x+m*y}return r}},T_=new pn,vu=class extends uc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return T_.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},So={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ip={9728:Ut,9729:yt,9984:no,9985:io,9986:$s,9987:hn},Tp={33071:On,33648:Ur,10497:Gn},qh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_u={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},B_={CUBICSPLINE:void 0,LINEAR:Gs,STEP:ks},Yh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function R_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new It({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),s.DefaultMaterial}function cr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function D_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function P_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function L_(s){let e,t=s.extensions&&s.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jh(t.attributes):e=s.indices+":"+Jh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Jh(s.targets[n]);return e}function Jh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function yu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function F_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var N_=new De,Su=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new I_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new li(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _i(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return cr(r,a,i),Bi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Zi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=qh[i.type],a=So[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ke(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=qh[i.type],c=So[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,A=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,d=i.normalized===!0,g,p;if(A&&A!==u){let m=Math.floor(f/A),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,S=t.cache.get(v);S||(g=new c(a,m*A,i.count*A/h),S=new zs(g,A/h),t.cache.add(v,S)),p=new gs(S,l,f%A/h,d)}else a===null?g=new c(i.count*l):g=new c(a,f,i.count*l),p=new Ke(g,l,d);if(i.sparse!==void 0){let m=qh.SCALAR,v=So[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,M=new v(o[1],S,i.sparse.count*m),E=new c(o[2],_,i.sparse.count*l);a!==null&&(p=new Ke(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let x=0,y=M.length;x<y;x++){let B=M[x];if(p.setX(B,E[x*l]),l>=2&&p.setY(B,E[x*l+1]),l>=3&&p.setZ(B,E[x*l+2]),l>=4&&p.setW(B,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ip[f.magFilter]||yt,h.minFilter=Ip[f.minFilter]||hn,h.wrapS=Tp[f.wrapS]||Gn,h.wrapT=Tp[f.wrapT]||Gn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ut&&h.minFilter!==yt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(A,d){t.parse(f,A,d)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let A=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(A),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(A,d){let g=A;t.isImageBitmapLoader===!0&&(g=function(p){let m=new zt(p);m.needsUpdate=!0,A(m)}),t.load(Zi.resolveURL(f,r.path),g,void 0,d)})})}let u=h.then(function(f){return c===!0&&a.revokeObjectURL(l),Bi(f,o),f.userData.mimeType=o.mimeType||F_(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new qr,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Xr,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return It}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let u=i[ut.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new xe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],dn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,xt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=bt);let h=r.alphaMode||Yh.OPAQUE;if(h===Yh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Yh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==jt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ye(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==jt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==jt){let u=r.emissiveFactor;a.emissive=new xe().setRGB(u[0],u[1],u[2],dn)}return r.emissiveTexture!==void 0&&o!==jt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,xt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Bi(u,r),t.associations.set(u,{materials:e}),r.extensions&&cr(i,u,r),u})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Bp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=L_(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Bp(new nt,c,t),c.mode===$n.TRIANGLE_STRIP?f=f.then(A=>Xh(A,da)):c.mode===$n.TRIANGLE_FAN&&(f=f.then(A=>Xh(A,mo))),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?R_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let A=0,d=h.length;A<d;A++){let g=h[A],p=o[A],m,v=c[A];if(p.mode===$n.TRIANGLES||p.mode===$n.TRIANGLE_STRIP||p.mode===$n.TRIANGLE_FAN||p.mode===void 0){let S=r.isSkinnedMesh===!0,_=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");S&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&_?new Hs(g,v):new dt(g,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===$n.LINES)m=new Hi(g,v);else if(p.mode===$n.LINE_STRIP)m=new Ws(g,v);else if(p.mode===$n.LINE_LOOP)m=new qo(g,v);else if(p.mode===$n.POINTS)m=new _n(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&P_(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Bi(m,r),p.extensions&&cr(i,m,p),t.assignFinalMaterial(m),u.push(m)}for(let A=0,d=u.length;A<d;A++)t.associations.set(u[A],{meshes:e,primitives:A});if(u.length===1)return r.extensions&&cr(i,u[0],r),u[0];let f=new kn;r.extensions&&cr(i,f,r),t.associations.set(f,{meshes:e});for(let A=0,d=u.length;A<d;A++)f.add(u[A]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(tc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ji(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new De;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Xo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let A=i.channels[u],d=i.samplers[A.sampler],g=A.target,p=g.node,m=i.parameters!==void 0?i.parameters[d.input]:d.input,v=i.parameters!==void 0?i.parameters[d.output]:d.output;g.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(d),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],A=u[1],d=u[2],g=u[3],p=u[4],m=[];for(let S=0,_=f.length;S<_;S++){let M=f[S],E=A[S],x=d[S],y=g[S],B=p[S];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let b=n._createAnimationTracks(M,E,x,y,B);if(b)for(let R=0;R<b.length;R++)m.push(b[R])}let v=new ta(r,void 0,m);return Bi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(A){A.isSkinnedMesh&&A.bind(f,N_)});for(let A=0,d=u.length;A<d;A++)h.add(u[A]);if(h.userData.pivot!==void 0&&u.length>0){let A=h.userData.pivot,d=u[0];h.pivot=new D().fromArray(A),h.position.x-=A[0],h.position.y-=A[1],h.position.z-=A[2],d.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Kr:c.length>1?h=new kn:c.length===1?h=c[0]:h=new Et,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Bi(h,r),r.extensions&&cr(n,h,r),r.matrix!==void 0){let u=new De;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new kn;n.name&&(r.name=i.createUniqueName(n.name)),Bi(r,n),n.extensions&&cr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(lc(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,A]of i.associations)(f instanceof In||f instanceof zt)&&u.set(f,A);return h.traverse(f=>{let A=i.associations.get(f);A!=null&&u.set(f,A)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(A){A.morphTargetInfluences&&l.push(A.name?A.name:A.uuid)}Ts[r.path]===Ts.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Ts[r.path]){case Ts.weights:h=Xi;break;case Ts.rotation:h=qi;break;case Ts.translation:case Ts.scale:h=_s;break;default:n.itemSize===1?h=Xi:h=_s;break}let u=i.interpolation!==void 0?B_[i.interpolation]:Gs,f=this._getArrayFromAccessor(n);for(let A=0,d=l.length;A<d;A++){let g=new h(l[A]+"."+Ts[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=yu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof qi?vu:uc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function U_(s,e,t){let n=e.attributes,i=new bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=yu(So[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],A=f.min,d=f.max;if(A!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(A[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(A[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(A[2]),Math.abs(d[2]))),f.normalized){let g=yu(So[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new vn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Bp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=_u[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return st.workingColorSpace!==dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Bi(s,e),U_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?D_(s,e.targets,t):s})}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.3
*/var ei=Uint8Array,Mo=Uint16Array,O_=Int32Array,Dp=new ei([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Pp=new ei([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),k_=new ei([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Lp=function(s,e){for(var t=new Mo(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new O_(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},Fp=Lp(Dp,2),Np=Fp.b,G_=Fp.r;Np[28]=258,G_[258]=28;var Up=Lp(Pp,0),Q_=Up.b,_E=Up.r,Cu=new Mo(32768);for(Tt=0;Tt<32768;++Tt)rs=(Tt&43690)>>1|(Tt&21845)<<1,rs=(rs&52428)>>2|(rs&13107)<<2,rs=(rs&61680)>>4|(rs&3855)<<4,Cu[Tt]=((rs&65280)>>8|(rs&255)<<8)>>1;var rs,Tt,Sa=(function(s,e,t){for(var n=s.length,i=0,r=new Mo(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new Mo(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new Mo(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],h=e-s[i],u=o[s[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Cu[u]>>l]=c}else for(a=new Mo(n),i=0;i<n;++i)s[i]&&(a[i]=Cu[o[s[i]-1]++]>>15-s[i]);return a}),Ma=new ei(288);for(Tt=0;Tt<144;++Tt)Ma[Tt]=8;var Tt;for(Tt=144;Tt<256;++Tt)Ma[Tt]=9;var Tt;for(Tt=256;Tt<280;++Tt)Ma[Tt]=7;var Tt;for(Tt=280;Tt<288;++Tt)Ma[Tt]=8;var Tt,Op=new ei(32);for(Tt=0;Tt<32;++Tt)Op[Tt]=5;var Tt;var z_=Sa(Ma,9,1);var V_=Sa(Op,5,1),Mu=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},hi=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},Eu=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},H_=function(s){return(s+7)/8|0},W_=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new ei(s.subarray(e,t))};var K_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ui=function(s,e,t){var n=new Error(e||K_[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,ui),!t)throw n;return n},X_=function(s,e,t,n){var i=s.length,r=n?n.length:0;if(!i||e.f&&!e.l)return t||new ei(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new ei(i*3));var c=function(Be){var je=t.length;if(Be>je){var Qe=new ei(Math.max(je*2,Be));Qe.set(t),t=Qe}},h=e.f||0,u=e.p||0,f=e.b||0,A=e.l,d=e.d,g=e.m,p=e.n,m=i*8;do{if(!A){h=hi(s,u,1);var v=hi(s,u+1,3);if(u+=3,v)if(v==1)A=z_,d=V_,g=9,p=5;else if(v==2){var E=hi(s,u,31)+257,x=hi(s,u+10,15)+4,y=E+hi(s,u+5,31)+1;u+=14;for(var B=new ei(y),b=new ei(19),R=0;R<x;++R)b[k_[R]]=hi(s,u+R*3,7);u+=x*3;for(var F=Mu(b),O=(1<<F)-1,I=Sa(b,F,1),R=0;R<y;){var z=I[hi(s,u,O)];u+=z&15;var S=z>>4;if(S<16)B[R++]=S;else{var G=0,U=0;for(S==16?(U=3+hi(s,u,3),u+=2,G=B[R-1]):S==17?(U=3+hi(s,u,7),u+=3):S==18&&(U=11+hi(s,u,127),u+=7);U--;)B[R++]=G}}var Z=B.subarray(0,E),k=B.subarray(E);g=Mu(Z),p=Mu(k),A=Sa(Z,g,1),d=Sa(k,p,1)}else ui(1);else{var S=H_(u)+4,_=s[S-4]|s[S-3]<<8,M=S+_;if(M>i){l&&ui(0);break}a&&c(f+_),t.set(s.subarray(S,M),f),e.b=f+=_,e.p=u=M*8,e.f=h;continue}if(u>m){l&&ui(0);break}}a&&c(f+131072);for(var Y=(1<<g)-1,H=(1<<p)-1,K=u;;K=u){var G=A[Eu(s,u)&Y],re=G>>4;if(u+=G&15,u>m){l&&ui(0);break}if(G||ui(2),re<256)t[f++]=re;else if(re==256){K=u,A=null;break}else{var W=re-254;if(re>264){var R=re-257,ie=Dp[R];W=hi(s,u,(1<<ie)-1)+Np[R],u+=ie}var he=d[Eu(s,u)&H],we=he>>4;he||ui(3),u+=he&15;var k=Q_[we];if(we>3){var ie=Pp[we];k+=Eu(s,u)&(1<<ie)-1,u+=ie}if(u>m){l&&ui(0);break}a&&c(f+131072);var te=f+W;if(f<k){var Ie=r-k,Ae=Math.min(k,te);for(Ie+f<0&&ui(3);f<Ae;++f)t[f]=n[Ie+f]}for(;f<te;++f)t[f]=t[f-k]}}e.l=A,e.p=K,e.b=f,e.f=h,A&&(h=1,e.m=g,e.d=d,e.n=p)}while(!h);return f!=t.length&&o?W_(t,0,f):t.subarray(0,f)};var q_=new ei(0);var Y_=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&ui(6,"invalid zlib data"),(s[1]>>5&1)==+!e&&ui(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function kp(s,e){return X_(s.subarray(Y_(s,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var J_=typeof TextDecoder<"u"&&new TextDecoder,Z_=0;try{J_.decode(q_,{stream:!0}),Z_=1}catch{}var Tn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},j_=new Ji(-1,1,1,-1,0,1),wu=class extends nt{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}},$_=new wu,Ri=class{constructor(e){this._mesh=new dt($_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,j_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ti=class extends Tn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vn.clone(e.uniforms),this.material=new ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ri(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Bs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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
`,ty={name:"SkiTemporalResolve",uniforms:{tDiffuse:{value:null},previous:{value:null},pixel:{value:new ye},jitterUV:{value:new ye},inverseProjection:{value:new De},previousClipFromView:{value:new De},athlete:{value:new D},useHistory:{value:!1}},vertexShader:ey,fragmentShader:`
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
    }`},Gp=[[0,-.17],[-.25,.17],[.25,-.39],[-.375,-.056],[.125,.28],[-.125,-.28],[.375,.056],[0,.39]],fc=class extends ti{constructor(){super(ty),this.material.depthTest=!1,this.material.depthWrite=!1,this.copy=new ti(Bs),this.copy.material.depthTest=!1,this.copy.material.depthWrite=!1,this.history=new Lt(1,1,{depthBuffer:!1,type:Ct}),this.projection=new De,this.previousClip=new De,this.eye=new D,this.orientation=new pn,this.frame=0,this.lastTime=-1/0}setSize(e,t){this.uniforms.pixel.value.set(1/e,1/t),this.history.setSize(e,t),this.lastTime=-1/0}begin(e,{actor:t,still:n,viewId:i,day:r,weather:o}){let a=performance.now(),l=t&&t.tick>this.lastTick&&t.tick-this.lastTick<.16,c=a-this.lastTime<175&&i===this.viewId&&r===this.day&&o===this.weather&&e.position.distanceToSquared(this.eye)<25&&Math.abs(e.quaternion.dot(this.orientation))>.997&&Math.abs(e.fov-this.fov)<3;if(this.lastTick=t?.tick,this.lastTime=a,this.viewId=i,this.day=r,this.weather=o,this.eye.copy(e.position),this.orientation.copy(e.quaternion),this.fov=e.fov,this.enabled=!!(l&&c&&!n),!this.enabled){this.frame=0;return}this.projection.copy(e.projectionMatrix);let h=this.uniforms;if(h.useHistory.value=this.frame>0,h.jitterUV.value.set(0,0),this.frame>0){let u=Gp[(this.frame-1)%Gp.length],f=h.jitterUV.value.fromArray(u).multiply(h.pixel.value);e.projectionMatrix.elements[8]+=2*f.x,e.projectionMatrix.elements[9]+=2*f.y,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}h.inverseProjection.value.copy(e.projectionMatrixInverse),h.previousClipFromView.value.multiplyMatrices(this.previousClip,e.matrixWorld),h.athlete.value.set(t.x,t.y+.73,t.z??0).applyMatrix4(e.matrixWorldInverse),this.previousClip.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frame++}restore(e){this.enabled&&(e.projectionMatrix.copy(this.projection),e.projectionMatrixInverse.copy(this.projection).invert())}render(e,t,n){this.uniforms.previous.value=this.frame>1?this.history.texture:n.texture,super.render(e,t,n),this.copy.render(e,this.history,t)}dispose(){this.history.dispose(),this.copy.dispose(),super.dispose()}};var Ea=class extends Tn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},dc=class extends Tn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var pc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ye);this._width=n.width,this._height=n.height,t=new Lt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ct}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ti(Bs),this.copyPass.material.blending=ji,this.timer=new ra}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ea!==void 0&&(o instanceof Ea?n=!0:o instanceof dc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ac=class extends Tn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vn.clone(Ca.uniforms),this.material=new Jr({name:Ca.name,uniforms:this.uniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this._fsQuad=new Ri(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===oa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===aa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===la?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===js?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ha?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ca&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var mc=class extends Tn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new xe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var wa={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new ye(1/1024,1/512)}},vertexShader:`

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

		}`},ba={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new ye(1/1024,1/512)}},vertexShader:`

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

		}`},gc={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new ye(1/1024,1/512)}},vertexShader:`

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

		}`};var xc=class extends Tn{constructor(){super(),this._edgesRT=new Lt(1,1,{depthBuffer:!1,type:Ct}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Lt(1,1,{depthBuffer:!1,type:Ct}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new zt,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=yt,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new zt,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Ut,this._searchTexture.minFilter=Ut,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Vn.clone(wa.uniforms),this._materialEdges=new ht({defines:Object.assign({},wa.defines),uniforms:this._uniformsEdges,vertexShader:wa.vertexShader,fragmentShader:wa.fragmentShader}),this._uniformsWeights=Vn.clone(ba.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new ht({defines:Object.assign({},ba.defines),uniforms:this._uniformsWeights,vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader}),this._uniformsBlend=Vn.clone(gc.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new ht({uniforms:this._uniformsBlend,vertexShader:gc.vertexShader,fragmentShader:gc.fragmentShader}),this._fsQuad=new Ri(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAIwCAIAAACOVPcQAACBeklEQVR42u39W4xlWXrnh/3WWvuciIzMrKxrV8/0rWbY0+SQFKcb4owIkSIFCjY9AC1BT/LYBozRi+EX+cV+8IMsYAaCwRcBwjzMiw2jAWtgwC8WR5Q8mDFHZLNHTarZGrLJJllt1W2qKrsumZWZcTvn7L3W54e1vrXX3vuciLPPORFR1XE2EomorB0nVuz//r71re/y/1eMvb4Cb3N11xV/PP/2v4UBAwJG/7H8urx6/25/Gf8O5hypMQ0EEEQwAqLfoN/Z+97f/SW+/NvcgQk4sGBJK6H7N4PFVL+K+e0N11yNfkKvwUdwdlUAXPHHL38oa15f/i/46Ih6SuMSPmLAYAwyRKn7dfMGH97jaMFBYCJUgotIC2YAdu+LyW9vvubxAP8kAL8H/koAuOKP3+q6+xGnd5kdYCeECnGIJViwGJMAkQKfDvB3WZxjLKGh8VSCCzhwEWBpMc5/kBbjawT4HnwJfhr+pPBIu7uu+OOTo9vsmtQcniMBGkKFd4jDWMSCRUpLjJYNJkM+IRzQ+PQvIeAMTrBS2LEiaiR9b/5PuT6Ap/AcfAFO4Y3dA3DFH7/VS+M8k4baEAQfMI4QfbVDDGIRg7GKaIY52qAjTAgTvGBAPGIIghOCYAUrGFNgzA7Q3QhgCwfwAnwe5vDejgG44o/fbm1C5ZlYQvQDARPAIQGxCWBM+wWl37ZQESb4gImexGMDouhGLx1Cst0Saa4b4AqO4Hk4gxo+3DHAV/nx27p3JziPM2pVgoiia5MdEzCGULprIN7gEEeQ5IQxEBBBQnxhsDb5auGmAAYcHMA9eAAz8PBol8/xij9+C4Djlim4gJjWcwZBhCBgMIIYxGAVIkH3ZtcBuLdtRFMWsPGoY9rN+HoBji9VBYdwD2ZQg4cnO7OSq/z4rU5KKdwVbFAjNojCQzTlCLPFSxtamwh2jMUcEgg2Wm/6XgErIBhBckQtGN3CzbVacERgCnfgLswhnvqf7QyAq/z4rRZm1YglYE3affGITaZsdIe2FmMIpnOCap25I6jt2kCwCW0D1uAD9sZctNGXcQIHCkINDQgc78aCr+zjtw3BU/ijdpw3zhCwcaONwBvdeS2YZKkJNJsMPf2JKEvC28RXxxI0ASJyzQCjCEQrO4Q7sFArEzjZhaFc4cdv+/JFdKULM4px0DfUBI2hIsy06BqLhGTQEVdbfAIZXYMPesq6VoCHICzUyjwInO4Y411//LYLs6TDa9wvg2CC2rElgAnpTBziThxaL22MYhzfkghz6GAs2VHbbdM91VZu1MEEpupMMwKyVTb5ij9+u4VJG/5EgEMMmFF01cFai3isRbKbzb+YaU/MQbAm2XSMoUPAmvZzbuKYRIFApbtlrfFuUGd6vq2hXNnH78ZLh/iFhsQG3T4D1ib7k5CC6vY0DCbtrohgLEIClXiGtl10zc0CnEGIhhatLBva7NP58Tvw0qE8yWhARLQ8h4+AhQSP+I4F5xoU+VilGRJs6wnS7ruti/4KvAY/CfdgqjsMy4pf8fodQO8/gnuX3f/3xi3om1/h7THr+co3x93PP9+FBUfbNUjcjEmhcrkT+8K7ml7V10Jo05mpIEFy1NmCJWx9SIKKt+EjAL4Ez8EBVOB6havuT/rByPvHXK+9zUcfcbb254+9fydJknYnRr1oGfdaiAgpxu1Rx/Rek8KISftx3L+DfsLWAANn8Hvw0/AFeAGO9DFV3c6D+CcWbL8Dj9e7f+T1k8AZv/d7+PXWM/Z+VvdCrIvuAKO09RpEEQJM0Ci6+B4xhTWr4cZNOvhktabw0ta0rSJmqz3Yw5/AKXwenod7cAhTmBSPKf6JBdvH8IP17h95pXqw50/+BFnj88fev4NchyaK47OPhhtI8RFSvAfDSNh0Ck0p2gLxGkib5NJj/JWCr90EWQJvwBzO4AHcgztwAFN1evHPUVGwfXON+0debT1YeGON9Yy9/63X+OguiwmhIhQhD7l4sMqlG3D86Suc3qWZ4rWjI1X7u0Ytw6x3rIMeIOPDprfe2XzNgyj6PahhBjO4C3e6puDgXrdg+/5l948vF3bqwZetZ+z9Rx9zdIY5pInPK4Nk0t+l52xdK2B45Qd87nM8fsD5EfUhIcJcERw4RdqqH7Yde5V7m1vhNmtedkz6EDzUMF/2jJYWbC+4fzzA/Y+/8PPH3j9dcBAPIRP8JLXd5BpAu03aziOL3VVHZzz3CXWDPWd+SH2AnxIqQoTZpo9Ckc6HIrFbAbzNmlcg8Ag8NFDDAhbJvTBZXbC94P7t68EXfv6o+21gUtPETU7bbkLxvNKRFG2+KXzvtObonPP4rBvsgmaKj404DlshFole1Glfh02fE7bYR7dZ82oTewIBGn1Md6CG6YUF26X376oevOLzx95vhUmgblI6LBZwTCDY7vMq0op5WVXgsObOXJ+1x3qaBl9j1FeLxbhU9w1F+Wiba6s1X/TBz1LnUfuYDi4r2C69f1f14BWfP+p+W2GFKuC9phcELMYRRLur9DEZTUdEH+iEqWdaM7X4WOoPGI+ZYD2+wcQ+y+ioHUZ9dTDbArzxmi/bJI9BND0Ynd6lBdve/butBw8+f/T9D3ABa3AG8W3VPX4hBin+bj8dMMmSpp5pg7fJ6xrBFE2WQQEWnV8Qg3FbAWzYfM1rREEnmvkN2o1+acG2d/9u68GDzx91v3mAjb1zkpqT21OipPKO0b9TO5W0nTdOmAQm0TObts3aBKgwARtoPDiCT0gHgwnbArzxmtcLc08HgF1asN0C4Ms/fvD5I+7PhfqyXE/b7RbbrGyRQRT9ARZcwAUmgdoz0ehJ9Fn7QAhUjhDAQSw0bV3T3WbNa59jzmiP6GsWbGXDX2ytjy8+f9T97fiBPq9YeLdBmyuizZHaqXITnXiMUEEVcJ7K4j3BFPurtB4bixW8wTpweL8DC95szWMOqucFYGsWbGU7p3TxxxefP+r+oTVktxY0v5hbq3KiOKYnY8ddJVSBxuMMVffNbxwIOERShst73HZ78DZrHpmJmH3K6sGz0fe3UUj0eyRrSCGTTc+rjVNoGzNSv05srAxUBh8IhqChiQgVNIIBH3AVPnrsnXQZbLTm8ammv8eVXn/vWpaTem5IXRlt+U/LA21zhSb9cye6jcOfCnOwhIAYXAMVTUNV0QhVha9xjgA27ODJbLbmitt3tRN80lqG6N/khgot4ZVlOyO4WNg3OIMzhIZQpUEHieg2im6F91hB3I2tubql6BYNN9Hj5S7G0G2tahslBWKDnOiIvuAEDzakDQKDNFQT6gbn8E2y4BBubM230YIpBnDbMa+y3dx0n1S0BtuG62lCCXwcY0F72T1VRR3t2ONcsmDjbmzNt9RFs2LO2hQNyb022JisaI8rAWuw4HI3FuAIhZdOGIcdjLJvvObqlpqvWTJnnQbyi/1M9O8UxWhBs//H42I0q1Yb/XPGONzcmm+ri172mHKvZBpHkJaNJz6v9jxqiklDj3U4CA2ugpAaYMWqNXsdXbmJNd9egCnJEsphXNM+MnK3m0FCJ5S1kmJpa3DgPVbnQnPGWIDspW9ozbcO4K/9LkfaQO2KHuqlfFXSbdNzcEcwoqNEFE9zcIXu9/6n/ym/BC/C3aJLzEKPuYVlbFnfhZ8kcWxV3dbv4bKl28566wD+8C53aw49lTABp9PWbsB+knfc/Li3eVizf5vv/xmvnPKg5ihwKEwlrcHqucuVcVOxEv8aH37E3ZqpZypUulrHEtIWKUr+txHg+ojZDGlwnqmkGlzcVi1dLiNSJiHjfbRNOPwKpx9TVdTn3K05DBx4psIk4Ei8aCkJahRgffk4YnEXe07T4H2RR1u27E6wfQsBDofUgjFUFnwC2AiVtA+05J2zpiDK2Oa0c5fmAecN1iJzmpqFZxqYBCYhFTCsUNEmUnIcZ6aEA5rQVhEywG6w7HSW02XfOoBlQmjwulOFQAg66SvJblrTEX1YtJ3uG15T/BH1OfOQeuR8g/c0gdpT5fx2SKbs9EfHTKdM8A1GaJRHLVIwhcGyydZsbifAFVKl5EMKNU2Hryo+06BeTgqnxzYjThVySDikbtJPieco75lYfKAJOMEZBTjoITuWHXXZVhcUDIS2hpiXHV9Ku4u44bN5OYLDOkJo8w+xJSMbhBRHEdEs9JZUCkQrPMAvaHyLkxgkEHxiNkx/x2YB0mGsQ8EUWj/stW5YLhtS5SMu+/YBbNPDCkGTUybN8krRLBGPlZkVOA0j+a1+rkyQKWGaPHPLZOkJhioQYnVZ2hS3zVxMtgC46KuRwbJNd9nV2PHgb36F194ecf/Yeu2vAFe5nm/bRBFrnY4BauE8ERmZRFUn0k8hbftiVYSKMEme2dJCJSCGYAlNqh87bXOPdUkGy24P6d1ll21MBqqx48Fvv8ZHH8HZFY7j/uAq1xMJUFqCSUlJPmNbIiNsmwuMs/q9CMtsZsFO6SprzCS1Z7QL8xCQClEelpjTduDMsmWD8S1PT152BtvmIGvUeDA/yRn83u/x0/4qxoPHjx+PXY9pqX9bgMvh/Nz9kpP4pOe1/fYf3axUiMdHLlPpZCNjgtNFAhcHEDxTumNONhHrBduW+vOyY++70WWnPXj98eA4kOt/mj/5E05l9+O4o8ePx67HFqyC+qSSnyselqjZGaVK2TadbFLPWAQ4NBhHqDCCV7OTpo34AlSSylPtIdd2AJZlyzYQrDJ5lcWGNceD80CunPLGGzsfD+7wRb95NevJI5docQ3tgCyr5bGnyaPRlmwNsFELViOOx9loebGNq2moDOKpHLVP5al2cymWHbkfzGXL7kfRl44H9wZy33tvt+PB/Xnf93e+nh5ZlU18wCiRUa9m7kib9LYuOk+hudQNbxwm0AQqbfloimaB2lM5fChex+ylMwuTbfmXQtmWlenZljbdXTLuOxjI/fDDHY4Hjx8/Hrse0zXfPFxbUN1kKqSCCSk50m0Ajtx3ub9XHBKHXESb8iO6E+qGytF4nO0OG3SXzbJlhxBnKtKyl0NwybjvYCD30aMdjgePHz8eu56SVTBbgxJMliQ3Oauwg0QHxXE2Ez/EIReLdQj42Gzb4CLS0YJD9xUx7bsi0vJi5mUbW1QzL0h0PFk17rtiIPfJk52MB48fPx67npJJwyrBa2RCCQRTbGZSPCxTPOiND4G2pYyOQ4h4jINIJh5wFU1NFZt+IsZ59LSnDqBjZ2awbOku+yInunLcd8VA7rNnOxkPHj9+PGY9B0MWJJNozOJmlglvDMXDEozdhQWbgs/U6oBanGzLrdSNNnZFjOkmbi5bNt1lX7JLLhn3vXAg9/h4y/Hg8ePHI9dzQMEkWCgdRfYykYKnkP7D4rIujsujaKPBsB54vE2TS00ccvFY/Tth7JXeq1hz+qgVy04sAJawTsvOknHfCwdyT062HA8eP348Zj0vdoXF4pilKa2BROed+9fyw9rWRXeTFXESMOanvDZfJuJaSXouQdMdDJZtekZcLLvEeK04d8m474UDuaenW44Hjx8/Xns9YYqZpszGWB3AN/4VHw+k7WSFtJ3Qicuqb/NlVmgXWsxh570xg2UwxUw3WfO6B5nOuO8aA7lnZxuPB48fPx6znm1i4bsfcbaptF3zNT78eFPtwi1OaCNOqp1x3zUGcs/PN++AGD1+fMXrSVm2baTtPhPahbPhA71wIHd2bXzRa69nG+3CraTtPivahV/55tXWg8fyRY/9AdsY8VbSdp8V7cKrrgdfM//z6ILQFtJ2nxHtwmuoB4/kf74+gLeRtvvMaBdeSz34+vifx0YG20jbfTa0C6+tHrwe//NmOG0L8EbSdp8R7cLrrQe/996O+ai3ujQOskpTNULa7jOjXXj99eCd8lHvoFiwsbTdZ0a78PrrwTvlo966pLuRtB2fFe3Cm6oHP9kNH/W2FryxtN1nTLvwRurBO+Kj3pWXHidtx2dFu/Bm68Fb81HvykuPlrb7LGkX3mw9eGs+6h1Y8MbSdjegXcguQLjmevDpTQLMxtJ2N6NdyBZu9AbrwVvwUW+LbteULUpCdqm0HTelXbhNPe8G68Gb8lFvVfYfSNuxvrTdTWoXbozAzdaDZzfkorOj1oxVxlIMlpSIlpLrt8D4hrQL17z+c3h6hU/wv4Q/utps4+bm+6P/hIcf0JwQ5oQGPBL0eKPTYEXTW+eL/2DKn73J9BTXYANG57hz1cEMviVf/4tf5b/6C5pTQkMIWoAq7hTpOJjtAM4pxKu5vg5vXeUrtI09/Mo/5H+4z+Mp5xULh7cEm2QbRP2tFIKR7WM3fPf/jZ3SWCqLM2l4NxID5zB72HQXv3jj/8mLR5xXNA5v8EbFQEz7PpRfl1+MB/hlAN65qgDn3wTgH13hK7T59bmP+NIx1SHHU84nLOITt3iVz8mNO+lPrjGAnBFqmioNn1mTyk1ta47R6d4MrX7tjrnjYUpdUbv2rVr6YpVfsGG58AG8Ah9eyUN8CX4WfgV+G8LVWPDGb+Zd4cU584CtqSbMKxauxTg+dyn/LkVgA+IR8KHtejeFKRtTmLLpxN6mYVLjYxwXf5x2VofiZcp/lwKk4wGOpYDnoIZPdg/AAbwMfx0+ge9dgZvYjuqKe4HnGnykYo5TvJbG0Vj12JagRhwKa44H95ShkZa5RyLGGdfYvG7aw1TsF6iapPAS29mNS3NmsTQZCmgTzFwgL3upCTgtBTRwvGMAKrgLn4evwin8+afJRcff+8izUGUM63GOOuAs3tJkw7J4kyoNreqrpO6cYLQeFUd7TTpr5YOTLc9RUUogUOVJQ1GYJaFLAW0oTmKyYS46ZooP4S4EON3xQ5zC8/CX4CnM4c1PE8ApexpoYuzqlP3d4S3OJP8ZDK7cKWNaTlqmgDiiHwl1YsE41w1zT4iRTm3DBqxvOUsbMKKDa/EHxagtnta072ejc3DOIh5ojvh8l3tk1JF/AV6FU6jh3U8HwEazLgdCLYSQ+MYiAI2ltomkzttUb0gGHdSUUgsIYjTzLG3mObX4FBRaYtpDVNZrih9TgTeYOBxsEnN1gOCTM8Bsw/ieMc75w9kuAT6A+/AiHGvN/+Gn4KRkiuzpNNDYhDGFndWRpE6SVfm8U5bxnSgVV2jrg6JCKmneqey8VMFgq2+AM/i4L4RUbfSi27lNXZ7R7W9RTcq/q9fk4Xw3AMQd4I5ifAZz8FcVtm9SAom/dyN4lczJQW/kC42ZrHgcCoIf1oVMKkVItmMBi9cOeNHGLqOZk+QqQmrbc5YmYgxELUUN35z2iohstgfLIFmcMV7s4CFmI74L9+EFmGsi+tGnAOD4Yk9gIpo01Y4cA43BWGygMdr4YZekG3OBIUXXNukvJS8tqa06e+lSDCtnqqMFu6hWHXCF+WaYt64m9QBmNxi7Ioy7D+fa1yHw+FMAcPt7SysFLtoG4PXAk7JOA3aAxBRqUiAdU9Yp5lK3HLSRFtOim0sa8euEt08xvKjYjzeJ2GU7YawexrnKI9tmobInjFXCewpwriY9+RR4aaezFhMhGCppKwom0ChrgFlKzyPKkGlTW1YQrE9HJqu8hKGgMc6hVi5QRq0PZxNfrYNgE64utmRv6KKHRpxf6VDUaOvNP5jCEx5q185My/7RKz69UQu2im5k4/eownpxZxNLwiZ1AZTO2ZjWjkU9uaB2HFn6Q3u0JcsSx/qV9hTEApRzeBLDJQXxYmTnq7bdLa3+uqFrxLJ5w1TehnNHx5ECvCh2g2c3hHH5YsfdaSKddztfjQ6imKFGSyFwlLzxEGPp6r5IevVjk1AMx3wMqi1NxDVjLBiPs9tbsCkIY5we5/ML22zrCScFxnNtzsr9Wcc3CnD+pYO+4VXXiDE0oc/vQQ/fDK3oPESJMYXNmJa/DuloJZkcTpcYE8lIH8Dz8DJMiynNC86Mb2lNaaqP/+L7f2fcE/yP7/Lde8xfgSOdMxvOixZf/9p3+M4hT1+F+zApxg9XfUvYjc8qX2lfOOpK2gNRtB4flpFu9FTKCp2XJRgXnX6olp1zyYjTKJSkGmLE2NjUr1bxFM4AeAAHBUFIeSLqXR+NvH/M9fOnfHzOD2vCSyQJKzfgsCh+yi/Mmc35F2fUrw7miW33W9hBD1vpuUojFphIyvg7aTeoymDkIkeW3XLHmguMzbIAJejN6B5MDrhipE2y6SoFRO/AK/AcHHZHNIfiWrEe/C6cr3f/yOvrQKB+zMM55/GQdLDsR+ifr5Fiuu+/y+M78LzOE5dsNuXC3PYvYWd8NXvphLSkJIasrlD2/HOqQ+RjcRdjKTGWYhhVUm4yxlyiGPuMsZR7sMCHUBeTuNWA7if+ifXgc/hovftHXs/DV+Fvwe+f8shzMiMcweFgBly3//vwJfg5AN4450fn1Hd1Rm1aBLu22Dy3y3H2+OqMemkbGZ4jozcDjJf6596xOLpC0eMTHbKnxLxH27uZ/bMTGs2jOaMOY4m87CfQwF0dw53oa1k80JRuz/XgS+8fX3N9Af4qPIMfzKgCp4H5TDGe9GGeFPzSsZz80SlPTxXjgwJmC45njzgt2vbQ4b4OAdUK4/vWhO8d8v6EE8fMUsfakXbPpFJeLs2ubM/qdm/la3WP91uWhxXHjoWhyRUq2iJ/+5mA73zwIIo+LoZ/SgvIRjAd1IMvvn98PfgOvAJfhhm8scAKVWDuaRaK8aQ9f7vuPDH6Bj47ZXau7rqYJ66mTDwEDU6lLbCjCK0qTXyl5mnDoeNRxanj3FJbaksTk0faXxHxLrssgPkWB9LnA/MFleXcJozzjwsUvUG0X/QCve51qkMDXp9mtcyOy3rwBfdvVJK7D6/ACSzg3RoruIq5UDeESfEmVclDxnniU82vxMLtceD0hGZWzBNPMM/jSPne2OVatiTKUpY5vY7gc0LdUAWeWM5tH+O2I66AOWw9xT2BuyRVLGdoDHUsVRXOo/c+ZdRXvFfnxWyIV4upFLCl9eAL7h8Zv0QH8Ry8pA2cHzQpGesctVA37ZtklBTgHjyvdSeKY/RZw/kJMk0Y25cSNRWSigQtlULPTw+kzuJPeYEkXjQRpoGZobYsLF79pyd1dMRHInbgFTZqNLhDqiIsTNpoex2WLcy0/X6rHcdMMQvFSd5dWA++4P7xv89deACnmr36uGlL69bRCL6BSZsS6c0TU2TKK5gtWCzgAOOwQcurqk9j8whvziZSMLcq5hbuwBEsYjopUBkqw1yYBGpLA97SRElEmx5MCInBY5vgLk94iKqSWmhIGmkJ4Bi9m4L645J68LyY4wsFYBfUg5feP/6gWWm58IEmKQM89hq7KsZNaKtP5TxxrUZZVkNmMJtjbKrGxLNEbHPJxhqy7lAmbC32ZqeF6lTaknRWcYaFpfLUBh/rwaQycCCJmW15Kstv6jRHyJFry2C1ahkkIW0LO75s61+owxK1y3XqweX9m5YLM2DPFeOjn/iiqCKJ+yKXF8t5Yl/kNsqaSCryxPq5xWTFIaP8KSW0RYxqupaUf0RcTNSSdJZGcKYdYA6kdtrtmyBckfKXwqk0pHpUHlwWaffjNRBYFPUDWa8e3Lt/o0R0CdisKDM89cX0pvRHEfM8ca4t0s2Xx4kgo91MPQJ/0c9MQYq0co8MBh7bz1fio0UUHLR4aAIOvOmoYO6kwlEVODSSTliWtOtH6sPkrtctF9ZtJ9GIerBskvhdVS5cFNv9s1BU0AbdUgdK4FG+dRnjFmDTzniRMdZO1QhzMK355vigbdkpz9P6qjUGE5J2qAcXmwJ20cZUiAD0z+pGMx6xkzJkmEf40Hr4qZfVg2XzF9YOyoV5BjzVkUJngKf8lgNYwKECEHrCNDrWZzMlflS3yBhr/InyoUgBc/lKT4pxVrrC6g1YwcceK3BmNxZcAtz3j5EIpqguh9H6wc011YN75cKDLpFDxuwkrPQmUwW4KTbj9mZTwBwLq4aQMUZbHm1rylJ46dzR0dua2n3RYCWZsiHROeywyJGR7mXKlpryyCiouY56sFkBWEnkEB/raeh/Sw4162KeuAxMQpEkzy5alMY5wamMsWKKrtW2WpEWNnReZWONKWjrdsKZarpFjqCslq773PLmEhM448Pc3+FKr1+94vv/rfw4tEcu+lKTBe4kZSdijBrykwv9vbCMPcLQTygBjzVckSLPRVGslqdunwJ4oegtFOYb4SwxNgWLCmD7T9kVjTv5YDgpo0XBmN34Z/rEHp0sgyz7lngsrm4lvMm2Mr1zNOJYJ5cuxuQxwMGJq/TP5emlb8fsQBZviK4t8hFL+zbhtlpwaRSxQRWfeETjuauPsdGxsBVdO7nmP4xvzSoT29pRl7kGqz+k26B3Oy0YNV+SXbbQas1ctC/GarskRdFpKczVAF1ZXnLcpaMuzVe6lZ2g/1ndcvOVgRG3sdUAY1bKD6achijMPdMxV4muKVorSpiDHituH7rSTs7n/4y5DhRXo4FVBN4vO/zbAcxhENzGbHCzU/98Mcx5e7a31kWjw9FCe/zNeYyQjZsWb1uc7U33pN4Mji6hCLhivqfa9Ss6xLg031AgfesA/l99m9fgvnaF9JoE6bYKmkGNK3aPbHB96w3+DnxFm4hs0drLsk7U8kf/N/CvwQNtllna0rjq61sH8L80HAuvwH1tvBy2ChqWSCaYTaGN19sTvlfzFD6n+iKTbvtayfrfe9ueWh6GJFoxLdr7V72a5ZpvHcCPDzma0wTO4EgbLyedxstO81n57LYBOBzyfsOhUKsW1J1BB5vr/tz8RyqOFylQP9Tvst2JALsC5lsH8PyQ40DV4ANzYa4dedNiKNR1s+x2wwbR7q4/4cTxqEk4LWDebfisuo36JXLiWFjOtLrlNWh3K1rRS4xvHcDNlFnNmWBBAl5SWaL3oPOfnvbr5pdjVnEaeBJSYjuLEkyLLsWhKccadmOphZkOPgVdalj2QpSmfOsADhMWE2ZBu4+EEJI4wKTAuCoC4xwQbWXBltpxbjkXJtKxxabo9e7tyhlgb6gNlSbUpMh+l/FaqzVwewGu8BW1Zx7pTpQDJUjb8tsUTW6+GDXbMn3mLbXlXJiGdggxFAoUrtPS3wE4Nk02UZG2OOzlk7fRs7i95QCLo3E0jtrjnM7SR3uS1p4qtS2nJ5OwtQVHgOvArLBFijZUV9QtSl8dAY5d0E0hM0w3HS2DpIeB6m/A1+HfhJcGUq4sOxH+x3f5+VO+Ds9rYNI7zPXOYWPrtf8bYMx6fuOAX5jzNR0PdsuON+X1f7EERxMJJoU6GkTEWBvVolVlb5lh3tKCg6Wx1IbaMDdJ+9sUCc5KC46hKGCk3IVOS4TCqdBNfUs7Kd4iXf2RjnT/LLysJy3XDcHLh/vde3x8DoGvwgsa67vBk91G5Pe/HbOe7xwym0NXbtiuuDkGO2IJDh9oQvJ4cY4vdoqLDuoH9Zl2F/ofsekn8lkuhIlhQcffUtSjytFyp++p6NiE7Rqx/lodgKVoceEp/CP4FfjrquZaTtj2AvH5K/ywpn7M34K/SsoYDAdIN448I1/0/wveW289T1/lX5xBzc8N5IaHr0XMOQdHsIkDuJFifj20pBm5jzwUv9e2FhwRsvhAbalCIuIw3bhJihY3p6nTFFIZgiSYjfTf3aXuOjmeGn4bPoGvwl+CFzTRczBIuHBEeImHc37/lGfwZR0cXzVDOvaKfNHvwe+suZ771K/y/XcBlsoN996JpBhoE2toYxOznNEOS5TJc6Id5GEXLjrWo+LEWGNpPDU4WAwsIRROu+1vM+0oW37z/MBN9kqHnSArwPfgFJ7Cq/Ai3Ie7g7ncmI09v8sjzw9mzOAEXoIHxURueaAce5V80f/DOuuZwHM8vsMb5wBzOFWM7wymTXPAEvm4vcFpZ2ut0VZRjkiP2MlmLd6DIpbGSiHOjdnUHN90hRYmhTnmvhzp1iKDNj+b7t5hi79lWGwQ+HN9RsfFMy0FXbEwhfuczKgCbyxYwBmcFhhvo/7a44v+i3XWcwDP86PzpGQYdWh7csP5dBvZ1jNzdxC8pBGuxqSW5vw40nBpj5JhMwvOzN0RWqERHMr4Lv1kWX84xLR830G3j6yqZ1a8UstTlW+qJPOZ+sZ7xZPKTJLhiNOAFd6tk+jrTH31ncLOxid8+nzRb128HhUcru/y0Wn6iT254YPC6FtVSIMoW2sk727AhvTtrWKZTvgsmckfXYZWeNRXx/3YQ2OUxLDrbHtN11IwrgXT6c8dATDwLniYwxzO4RzuQqTKSC5gAofMZ1QBK3zQ4JWobFbcvJm87FK+6JXrKahLn54m3p+McXzzYtP8VF/QpJuh1OwieElEoI1pRxPS09FBrkq2tWCU59+HdhNtTIqKm8EBrw2RTOEDpG3IKo2Y7mFdLm3ZeVjYwVw11o/oznceMve4CgMfNym/utA/d/ILMR7gpXzRy9eDsgLcgbs8O2Va1L0zzIdwGGemTBuwROHeoMShkUc7P+ISY3KH5ZZeWqO8mFTxQYeXTNuzvvK5FGPdQfuu00DwYFY9dyhctEt+OJDdnucfpmyhzUJzfsJjr29l8S0bXBfwRS9ZT26tmMIdZucch5ZboMz3Nio3nIOsYHCGoDT4kUA9MiXEp9Xsui1S8th/kbWIrMBxDGLodWUQIWcvnXy+9M23xPiSMOiRPqM+YMXkUN3gXFrZJwXGzUaMpJfyRS9ZT0lPe8TpScuRlbMHeUmlaKDoNuy62iWNTWNFYjoxFzuJs8oR+RhRx7O4SVNSXpa0ZJQ0K1LAHDQ+D9IepkMXpcsq5EVCvClBUIzDhDoyKwDw1Lc59GbTeORivugw1IcuaEOaGWdNm+Ps5fQ7/tm0DjMegq3yM3vb5j12qUId5UZD2oxDSEWOZMSqFl/W+5oynWDa/aI04tJRQ2eTXusg86SQVu/nwSYwpW6wLjlqIzwLuxGIvoAvul0PS+ZNz0/akp/pniO/8JDnGyaCkzbhl6YcqmK/69prxPqtpx2+Km9al9sjL+rwMgHw4jE/C8/HQ3m1vBuL1fldbzd8mOueVJ92syqdEY4KJjSCde3mcRw2TA6szxedn+zwhZMps0XrqEsiUjnC1hw0TELC2Ek7uAAdzcheXv1BYLagspxpzSAoZZUsIzIq35MnFQ9DOrlNB30jq3L4pkhccKUAA8/ocvN1Rzx9QyOtERs4CVsJRK/DF71kPYrxYsGsm6RMh4cps5g1DOmM54Ly1ii0Hd3Y/BMk8VWFgBVmhqrkJCPBHAolwZaWzLR9Vb7bcWdX9NyUYE+uB2BKfuaeBUcjDljbYVY4DdtsVWvzRZdWnyUzDpjNl1Du3aloAjVJTNDpcIOVVhrHFF66lLfJL1zJr9PQ2nFJSBaKoDe+sAvLufZVHVzYh7W0h/c6AAZ+7Tvj6q9j68G/cTCS/3n1vLKHZwNi+P+pS0WkZNMBMUl+LDLuiE4omZy71r3UFMwNJV+VJ/GC5ixVUkBStsT4gGKh0Gm4Oy3qvq7Lbmq24nPdDuDR9deR11XzP4vFu3TYzfnIyiSVmgizUYGqkIXNdKTY9pgb9D2Ix5t0+NHkVzCdU03suWkkVZAoCONCn0T35gAeW38de43mf97sMOpSvj4aa1KYUm58USI7Wxxes03bAZdRzk6UtbzMaCQ6IxO0dy7X+XsjoD16hpsBeGz9dfzHj+R/Hp8nCxZRqkEDTaCKCSywjiaoMJ1TITE9eg7Jqnq8HL6gDwiZb0u0V0Rr/rmvqjxKuaLCX7ZWXTvAY+uvm3z8CP7nzVpngqrJpZKwWnCUjIviYVlirlGOzPLI3SMVyp/elvBUjjDkNhrtufFFErQ8pmdSlbK16toBHlt/HV8uHMX/vEGALkV3RJREiSlopxwdMXOZPLZ+ix+kAHpMKIk8UtE1ygtquttwxNhphrIZ1IBzjGF3IIGxGcBj6q8bHJBG8T9vdsoWrTFEuebEZuVxhhClH6P5Zo89OG9fwHNjtNQTpD0TG9PJLEYqvEY6Rlxy+ZZGfL0Aj62/bnQCXp//eeM4KzfQVJbgMQbUjlMFIm6TpcfWlZje7NBSV6IsEVmumWIbjiloUzQX9OzYdo8L1wjw2PrrpimONfmfNyzKklrgnEkSzT5QWYQW40YShyzqsRmMXbvVxKtGuYyMKaU1ugenLDm5Ily4iT14fP11Mx+xJv+zZ3MvnfdFqxU3a1W/FTB4m3Qfsyc1XUcdVhDeUDZXSFHHLQj/Y5jtC7ZqM0CXGwB4bP11i3LhOvzPGygYtiUBiwQV/4wFO0majijGsafHyRLu0yG6q35cL1rOpVxr2s5cM2jJYMCdc10Aj6q/blRpWJ//+dmm5psMl0KA2+AFRx9jMe2WbC4jQxnikd4DU8TwUjRVacgdlhmr3bpddzuJ9zXqr2xnxJfzP29RexdtjDVZqzkqa6PyvcojGrfkXiJ8SEtml/nYskicv0ivlxbqjemwUjMw5evdg8fUX9nOiC/lf94Q2i7MURk9nW1MSj5j8eAyV6y5CN2S6qbnw3vdA1Iwq+XOSCl663udN3IzLnrt+us25cI1+Z83SXQUldqQq0b5XOT17bGpLd6ssN1VMPf8c+jG8L3NeCnMdF+Ra3fRa9dft39/LuZ/3vwHoHrqGmQFafmiQw6eyzMxS05K4bL9uA+SKUQzCnSDkqOGokXyJvbgJ/BHI+qvY69//4rl20NsmK2ou2dTsyIALv/91/8n3P2Aao71WFGi8KKv1fRC5+J67Q/507/E/SOshqN5TsmYIjVt+kcjAx98iz/4SaojbIV1rexE7/C29HcYD/DX4a0rBOF5VTu7omsb11L/AWcVlcVZHSsqGuXLLp9ha8I//w3Mv+T4Ew7nTBsmgapoCrNFObIcN4pf/Ob/mrvHTGqqgAupL8qWjWPS9m/31jAe4DjA+4+uCoQoT/zOzlrNd3qd4SdphFxsUvYwGWbTWtISc3wNOWH+kHBMfc6kpmpwPgHWwqaSUG2ZWWheYOGQGaHB+eQ/kn6b3pOgLV+ODSn94wDvr8Bvb70/LLuiPPEr8OGVWfDmr45PZyccEmsVXZGe1pRNX9SU5+AVQkNTIVPCHF/jGmyDC9j4R9LfWcQvfiETmgMMUCMN1uNCakkweZsowdYobiMSlnKA93u7NzTXlSfe+SVbfnPQXmg9LpYAQxpwEtONyEyaueWM4FPjjyjG3uOaFmBTWDNgBXGEiQpsaWhnAqIijB07Dlsy3fUGeP989xbWkyf+FF2SNEtT1E0f4DYYVlxFlbaSMPIRMk/3iMU5pME2SIWJvjckciebkQuIRRyhUvkHg/iUljG5kzVog5hV7vIlCuBrmlhvgPfNHQM8lCf+FEGsYbMIBC0qC9a0uuy2wLXVbLBaP5kjHokCRxapkQyzI4QEcwgYHRZBp+XEFTqXFuNVzMtjXLJgX4gAid24Hjwc4N3dtVSe+NNiwTrzH4WVUOlDobUqr1FuAgYllc8pmzoVrELRHSIW8ViPxNy4xwjBpyR55I6J220qQTZYR4guvUICJiSpr9gFFle4RcF/OMB7BRiX8sSfhpNSO3lvEZCQfLUVTKT78Ek1LRLhWN+yLyTnp8qWUZ46b6vxdRGXfHVqx3eI75YaLa4iNNiK4NOW7wPW6lhbSOF9/M9qw8e/aoB3d156qTzxp8pXx5BKAsYSTOIIiPkp68GmTq7sZtvyzBQaRLNxIZ+paozHWoLFeExIhRBrWitHCAHrCF7/thhD8JhYz84wg93QRV88wLuLY8zF8sQ36qF1J455bOlgnELfshKVxYOXKVuKx0jaj22sczTQqPqtV/XDgpswmGTWWMSDw3ssyUunLLrVPGjYRsH5ggHeHSWiV8kT33ycFSfMgkoOK8apCye0J6VW6GOYvffgU9RWsukEi2kUV2nl4dOYUzRik9p7bcA4ggdJ53LxKcEe17B1R8eqAd7dOepV8sTXf5lhejoL85hUdhDdknPtKHFhljOT+bdq0hxbm35p2nc8+Ja1Iw+tJykgp0EWuAAZYwMVwac5KzYMslhvgHdHRrxKnvhTYcfKsxTxtTETkjHO7rr3zjoV25lAQHrqpV7bTiy2aXMmUhTBnKS91jhtR3GEoF0oLnWhWNnYgtcc4N0FxlcgT7yz3TgNIKkscx9jtV1ZKpWW+Ub1tc1eOv5ucdgpx+FJy9pgbLE7xDyXb/f+hLHVGeitHOi6A7ybo3sF8sS7w7cgdk0nJaOn3hLj3uyD0Zp5pazFIUXUpuTTU18d1EPkDoX8SkmWTnVIozEdbTcZjoqxhNHf1JrSS/AcvHjZ/SMHhL/7i5z+POsTUh/8BvNfYMTA8n+yU/MlTZxSJDRStqvEuLQKWwDctMTQogUDyQRoTQG5Kc6oQRE1yV1jCA7ri7jdZyK0sYTRjCR0Hnnd+y7nHxNgTULqw+8wj0mQKxpYvhjm9uSUxg+TTy7s2GtLUGcywhXSKZN275GsqlclX90J6bRI1aouxmgL7Q0Nen5ziM80SqMIo8cSOo+8XplT/5DHNWsSUr/6lLN/QQ3rDyzLruEW5enpf7KqZoShEduuSFOV7DLX7Ye+GmXb6/hnNNqKsVXuMDFpb9Y9eH3C6NGEzuOuI3gpMH/I6e+zDiH1fXi15t3vA1czsLws0TGEtmPEJdiiFPwlwKbgLHAFk4P6ZyPdymYYHGE0dutsChQBl2JcBFlrEkY/N5bQeXQ18gjunuMfMfsBlxJSx3niO485fwO4fGD5T/+3fPQqkneWVdwnw/3bMPkW9Wbqg+iC765Zk+xcT98ibKZc2EdgHcLoF8cSOo/Oc8fS+OyEULF4g4sJqXVcmfMfsc7A8v1/yfGXmL9I6Fn5pRwZhsPv0TxFNlAfZCvG+Oohi82UC5f/2IsJo0cTOm9YrDoKhFPEUr/LBYTUNht9zelHXDqwfPCIw4owp3mOcIQcLttWXFe3VZ/j5H3cIc0G6oPbCR+6Y2xF2EC5cGUm6wKC5tGEzhsWqw5hNidUiKX5gFWE1GXh4/Qplw4sVzOmx9QxU78g3EF6wnZlEN4FzJ1QPSLEZz1KfXC7vd8ssGdIbNUYpVx4UapyFUHzJoTOo1McSkeNn1M5MDQfs4qQuhhX5vQZFw8suwWTcyYTgioISk2YdmkhehG4PkE7w51inyAGGaU+uCXADabGzJR1fn3lwkty0asIo8cROm9Vy1g0yDxxtPvHDAmpu+PKnM8Ix1wwsGw91YJqhteaWgjYBmmQiebmSpwKKzE19hx7jkzSWOm66oPbzZ8Yj6kxVSpYjVAuvLzYMCRo3oTQecOOjjgi3NQ4l9K5/hOGhNTdcWVOTrlgYNkEXINbpCkBRyqhp+LdRB3g0OU6rMfW2HPCFFMV9nSp+uB2woepdbLBuJQyaw/ZFysXrlXwHxI0b0LovEkiOpXGA1Ijagf+KUNC6rKNa9bQnLFqYNkEnMc1uJrg2u64ELPBHpkgWbmwKpJoDhMwNbbGzAp7Yg31wS2T5rGtzit59PrKhesWG550CZpHEzpv2NGRaxlNjbMqpmEIzygJqQfjypycs2pg2cS2RY9r8HUqkqdEgKTWtWTKoRvOBPDYBltja2SO0RGjy9UHtxwRjA11ujbKF+ti5cIR9eCnxUg6owidtyoU5tK4NLji5Q3HCtiyF2IqLGYsHViOXTXOYxucDqG0HyttqYAKqYo3KTY1ekyDXRAm2AWh9JmsVh/ccg9WJ2E8YjG201sPq5ULxxX8n3XLXuMInbft2mk80rRGjCGctJ8/GFdmEQ9Ug4FlE1ll1Y7jtiraqm5Fe04VV8lvSVBL8hiPrfFVd8+7QH3Qbu2ipTVi8cvSGivc9cj8yvH11YMHdNSERtuOslM97feYFOPKzGcsI4zW0YGAbTAOaxCnxdfiYUmVWslxiIblCeAYr9VYR1gM7GmoPrilunSxxeT3DN/2eBQ9H11+nk1adn6VK71+5+Jfct4/el10/7KBZfNryUunWSCPxPECk1rdOv1WVSrQmpC+Tl46YD3ikQYcpunSQgzVB2VHFhxHVGKDgMEY5GLlQnP7FMDzw7IacAWnO6sBr12u+XanW2AO0wQ8pknnFhsL7KYIqhkEPmEXFkwaN5KQphbkUmG72wgw7WSm9RiL9QT925hkjiVIIhphFS9HKI6/8QAjlpXqg9W2C0apyaVDwKQwrwLY3j6ADR13ZyUNByQXHQu6RY09Hu6zMqXRaNZGS/KEJs0cJEe9VH1QdvBSJv9h09eiRmy0V2uJcqHcShcdvbSNg5fxkenkVprXM9rDVnX24/y9MVtncvbKY706anNl3ASll9a43UiacVquXGhvq4s2FP62NGKfQLIQYu9q1WmdMfmUrDGt8eDS0cXozH/fjmUH6Jruvm50hBDSaEU/2Ru2LEN/dl006TSc/g7tfJERxGMsgDUEr104pfWH9lQaN+M4KWQjwZbVc2rZVNHsyHal23wZtIs2JJqtIc/WLXXRFCpJkfE9jvWlfFbsNQ9pP5ZBS0zKh4R0aMFj1IjTcTnvi0Zz2rt7NdvQb2mgbju1plsH8MmbnEk7KbK0b+wC2iy3aX3szW8xeZvDwET6hWZYwqTXSSG+wMETKum0Dq/q+x62gt2ua2ppAo309TRk9TPazfV3qL9H8z7uhGqGqxNVg/FKx0HBl9OVUORn8Q8Jx9gFttGQUDr3tzcXX9xGgN0EpzN9mdZ3GATtPhL+CjxFDmkeEU6x56kqZRusLzALXVqkCN7zMEcqwjmywDQ6OhyUe0Xao1Qpyncrg6wKp9XfWDsaZplElvQ/b3sdweeghorwBDlHzgk1JmMc/wiERICVy2VJFdMjFuLQSp3S0W3+sngt2njwNgLssFGVQdJ0tu0KH4ky1LW4yrbkuaA6Iy9oz/qEMMXMMDWyIHhsAyFZc2peV9hc7kiKvfULxCl9iddfRK1f8kk9qvbdOoBtOg7ZkOZ5MsGrSHsokgLXUp9y88smniwWyuFSIRVmjplga3yD8Uij5QS1ZiM4U3Qw5QlSm2bXjFe6jzzBFtpg+/YBbLAWG7OPynNjlCw65fukGNdkJRf7yM1fOxVzbxOJVocFoYIaGwH22mIQkrvu1E2nGuebxIgW9U9TSiukPGU+Lt++c3DJPKhyhEEbXCQLUpae2exiKy6tMPe9mDRBFCEMTWrtwxN8qvuGnt6MoihKWS5NSyBhbH8StXoAz8PLOrRgLtOT/+4vcu+7vDLnqNvztOq7fmd8sMmY9Xzn1zj8Dq8+XVdu2Nv0IIySgEdQo3xVHps3Q5i3fLFsV4aiqzAiBhbgMDEd1uh8qZZ+lwhjkgokkOIv4xNJmyncdfUUzgB4oFMBtiu71Xumpz/P+cfUP+SlwFExwWW62r7b+LSPxqxn/gvMZ5z9C16t15UbNlq+jbGJtco7p8wbYlL4alSyfWdeuu0j7JA3JFNuVAwtst7F7FhWBbPFNKIUORndWtLraFLmMu7KFVDDOzqkeaiN33YAW/r76wR4XDN/yN1z7hejPau06EddkS/6XThfcz1fI/4K736fO48vlxt2PXJYFaeUkFS8U15XE3428xdtn2kc8GQlf1vkIaNRRnOMvLTWrZbElEHeLWi1o0dlKPAh1MVgbbVquPJ5+Cr8LU5/H/+I2QlHIU2ClXM9G8v7Rr7oc/hozfUUgsPnb3D+I+7WF8kNO92GY0SNvuxiE+2Bt8prVJTkzE64sfOstxuwfxUUoyk8VjcTlsqe2qITSFoSj6Epd4KsT6BZOWmtgE3hBfir8IzZDwgV4ZTZvD8VvPHERo8v+vL1DASHTz/i9OlKueHDjK5Rnx/JB1Vb1ioXdBra16dmt7dgik10yA/FwJSVY6XjA3oy4SqM2frqDPPSRMex9qs3XQtoWxMj7/Er8GWYsXgjaVz4OYumP2+9kbxvny/6kvWsEBw+fcb5bInc8APdhpOSs01tEqIkoiZjbAqKMruLbJYddHuHFRIyJcbdEdbl2sVLaySygunutBg96Y2/JjKRCdyHV+AEFtTvIpbKIXOamknYSiB6KV/0JetZITgcjjk5ZdaskBtWO86UF0ap6ozGXJk2WNiRUlCPFir66lzdm/SLSuK7EUdPz8f1z29Skq6F1fXg8+5UVR6bszncP4Tn4KUkkdJ8UFCY1zR1i8RmL/qQL3rlei4THG7OODlnKko4oI01kd3CaM08Ia18kC3GNoVaO9iDh+hWxSyTXFABXoau7Q6q9OxYg/OVEMw6jdbtSrJ9cBcewGmaZmg+bvkUnUUaGr+ZfnMH45Ivevl61hMcXsxYLFTu1hTm2zViCp7u0o5l+2PSUh9bDj6FgYypufBDhqK2+oXkiuHFHR3zfj+9PtA8oR0xnqX8qn+sx3bFODSbbF0X8EUvWQ8jBIcjo5bRmLOljDNtcqNtOe756h3l0VhKa9hDd2l1eqmsnh0MNMT/Cqnx6BInumhLT8luljzQ53RiJeA/0dxe5NK0o2fA1+GLXr6eNQWHNUOJssQaTRlGpLHKL9fD+IrQzTOMZS9fNQD4AnRNVxvTdjC+fJdcDDWQcyB00B0t9BDwTxXgaAfzDZ/DBXzRnfWMFRwuNqocOmX6OKNkY63h5n/fFcB28McVHqnXZVI27K0i4rDLNE9lDKV/rT+udVbD8dFFu2GGZ8mOt0kAXcoX3ZkIWVtw+MNf5NjR2FbivROHmhV1/pj2egv/fMGIOWTIWrV3Av8N9imV9IWml36H6cUjqEWNv9aNc+veb2sH46PRaHSuMBxvtW+twxctq0z+QsHhux8Q7rCY4Ct8lqsx7c6Sy0dl5T89rIeEuZKoVctIk1hNpfavER6yyH1Vvm3MbsUHy4ab4hWr/OZPcsRBphnaV65/ZcdYPNNwsjN/djlf9NqCw9U5ExCPcdhKxUgLSmfROpLp4WSUr8ojdwbncbvCf+a/YzRaEc6QOvXcGO256TXc5Lab9POvB+AWY7PigWYjzhifbovuunzRawsO24ZqQQAqguBtmpmPB7ysXJfyDDaV/aPGillgz1MdQg4u5MYaEtBNNHFjkRlSpd65lp4hd2AVPTfbV7FGpyIOfmNc/XVsPfg7vzaS/3nkvLL593ANLvMuRMGpQIhiF7kUEW9QDpAUbTWYBcbp4WpacHHY1aacqQyjGZS9HI3yCBT9kUZJhVOD+zUDvEH9ddR11fzPcTDQ5TlgB0KwqdXSavk9BC0pKp0WmcuowSw07VXmXC5guzSa4p0UvRw2lbDiYUx0ExJJRzWzi6Gm8cnEkfXXsdcG/M/jAJa0+bmCgdmQ9CYlNlSYZOKixmRsgiFxkrmW4l3KdFKv1DM8tk6WxPYJZhUUzcd8Kdtgrw/gkfXXDT7+avmfVak32qhtkg6NVdUS5wgkru1YzIkSduTW1FDwVWV3JQVJVuieTc0y4iDpFwc7/BvSalvKdQM8sv662cevz/+8sQVnjVAT0W2wLllw1JiMhJRxgDjCjLQsOzSFSgZqx7lAW1JW0e03yAD3asC+GD3NbQhbe+mN5GXH1F83KDOM4n/e5JIuH4NpdQARrFPBVptUNcjj4cVMcFSRTE2NpR1LEYbYMmfWpXgP9KejaPsLUhuvLCsVXznAG9dfx9SR1ud/3hZdCLHb1GMdPqRJgqDmm76mHbvOXDtiO2QPUcKo/TWkQ0i2JFXpBoo7vij1i1Lp3ADAo+qvG3V0rM//vFnnTE4hxd5Ka/Cor5YEdsLVJyKtDgVoHgtW11pWSjolPNMnrlrVj9Fv2Qn60twMwKPqr+N/wvr8z5tZcDsDrv06tkqyzESM85Ycv6XBWA2birlNCXrI6VbD2lx2L0vQO0QVTVVLH4SE67fgsfVXv8n7sz7/85Z7cMtbE6f088wSaR4kCkCm10s6pKbJhfqiUNGLq+0gLWC6eUAZFPnLjwqtKd8EwGvWX59t7iPW4X/eAN1svgRVSY990YZg06BD1ohLMtyFTI4pKTJsS9xREq9EOaPWiO2gpms7397x6nQJkbh+Fz2q/rqRROX6/M8bJrqlVW4l6JEptKeUFuMYUbtCQ7CIttpGc6MY93x1r1vgAnRXvY5cvwWPqb9uWQm+lP95QxdNMeWhOq1x0Db55C7GcUv2ZUuN6n8iKzsvOxibC//Yfs9Na8r2Rlz02vXXDT57FP/zJi66/EJSmsJKa8QxnoqW3VLQ+jZVUtJwJ8PNX1NQCwfNgdhhHD9on7PdRdrdGPF28rJr1F+3LBdeyv+8yYfLoMYet1vX4upNAjVvwOUWnlNXJXlkzk5Il6kqeoiL0C07qno+/CYBXq/+utlnsz7/Mzvy0tmI4zm4ag23PRN3t/CWryoUVJGm+5+K8RJ0V8Hc88/XHUX/HfiAq7t+BH+x6v8t438enWmdJwFA6ZINriLGKv/95f8lT9/FnyA1NMVEvQyaXuu+gz36f/DD73E4pwqpLcvm/o0Vle78n//+L/NPvoefp1pTJye6e4A/D082FERa5/opeH9zpvh13cNm19/4v/LDe5xMWTi8I0Ta0qKlK27AS/v3/r+/x/2GO9K2c7kVMonDpq7//jc5PKCxeNPpFVzaRr01wF8C4Pu76hXuX18H4LduTr79guuFD3n5BHfI+ZRFhY8w29TYhbbLi/bvBdqKE4fUgg1pBKnV3FEaCWOWyA+m3WpORZr/j+9TKJtW8yBTF2/ZEODI9/QavHkVdGFp/Pjn4Q+u5hXapsP5sOH+OXXA1LiKuqJxiMNbhTkbdJTCy4llEt6NnqRT4dhg1V3nbdrm6dYMecA1yTOL4PWTE9L5VzPFlLBCvlG58AhehnN4uHsAYinyJ+AZ/NkVvELbfOBUuOO5syBIEtiqHU1k9XeISX5bsimrkUUhnGDxourN8SgUsCZVtKyGbyGzHXdjOhsAvOAswSRyIBddRdEZWP6GZhNK/yjwew9ehBo+3jEADu7Ay2n8mDc+TS7awUHg0OMzR0LABhqLD4hJEh/BEGyBdGlSJoXYXtr+3HS4ijzVpgi0paWXtdruGTknXBz+11qT1Q2inxaTzQCO46P3lfLpyS4fou2PH/PupwZgCxNhGlj4IvUuWEsTkqMWm6i4xCSMc9N1RDQoCVcuGItJ/MRWefais+3synowi/dESgJjkilnWnBTGvRWmaw8oR15257t7CHmCf8HOn7cwI8+NQBXMBEmAa8PMRemrNCEhLGEhDQKcGZWS319BX9PFBEwGTbRBhLbDcaV3drFcDqk5kCTd2JF1Wp0HraqBx8U0wwBTnbpCadwBA/gTH/CDrcCs93LV8E0YlmmcyQRQnjBa8JESmGUfIjK/7fkaDJpmD2QptFNVJU1bbtIAjjWQizepOKptRjbzR9Kag6xZmMLLjHOtcLT3Tx9o/0EcTT1XN3E45u24AiwEypDJXihKjQxjLprEwcmRKclaDNZCVqr/V8mYWyFADbusiY5hvgFoU2vio49RgJLn5OsReRFN6tabeetiiy0V7KFHT3HyZLx491u95sn4K1QQSPKM9hNT0wMVvAWbzDSVdrKw4zRjZMyJIHkfq1VAVCDl/bUhNKlGq0zGr05+YAceXVPCttVk0oqjVwMPt+BBefx4yPtGVkUsqY3CHDPiCM5ngupUwCdbkpd8kbPrCWHhkmtIKLEetF2499eS1jZlIPGYnlcPXeM2KD9vLS0bW3ktYNqUllpKLn5ZrsxlIzxvDu5eHxzGLctkZLEY4PgSOg2IUVVcUONzUDBEpRaMoXNmUc0tFZrTZquiLyKxrSm3DvIW9Fil+AkhXu5PhEPx9mUNwqypDvZWdKlhIJQY7vn2OsnmBeOWnYZ0m1iwbbw1U60by5om47iHRV6fOgzjMf/DAZrlP40Z7syxpLK0lJ0gqaAK1c2KQKu7tabTXkLFz0sCftuwX++MyNeNn68k5Buq23YQhUh0SNTJa1ioQ0p4nUG2y0XilF1JqODqdImloPS4Bp111DEWT0jJjVv95uX9BBV7eB3bUWcu0acSVM23YZdd8R8UbQUxJ9wdu3oMuhdt929ME+mh6JXJ8di2RxbTi6TbrDquqV4aUKR2iwT6aZbyOwEXN3DUsWr8Hn4EhwNyHuXHh7/pdaUjtR7vnDh/d8c9xD/s5f501eQ1+CuDiCvGhk1AN/4Tf74RfxPwD3toLarR0zNtsnPzmS64KIRk861dMWCU8ArasG9T9H0ZBpsDGnjtAOM2+/LuIb2iIUGXNgl5ZmKD/Tw8TlaAuihaFP5yrw18v4x1898zIdP+DDAX1bM3GAMvPgRP/cJn3zCW013nrhHkrITyvYuwOUkcHuKlRSW5C6rzIdY4ppnF7J8aAJbQepgbJYBjCY9usGXDKQxq7RZfh9eg5d1UHMVATRaD/4BHK93/1iAgYZ/+jqPn8Dn4UExmWrpa3+ZOK6MvM3bjwfzxNWA2dhs8+51XHSPJiaAhGSpWevEs5xHLXcEGFXYiCONySH3fPWq93JIsBiSWvWyc3CAN+EcXoT7rCSANloPPoa31rt/5PUA/gp8Q/jDD3hyrjzlR8VkanfOvB1XPubt17vzxAfdSVbD1pzAnfgyF3ycadOTOTXhpEUoLC1HZyNGW3dtmjeXgr2r56JNmRwdNNWaQVBddd6rh4MhviEB9EFRD/7RGvePvCbwAL4Mx/D6M541hHO4D3e7g6PafdcZVw689z7NGTwo5om7A8sPhccT6qKcl9NJl9aM/9kX+e59Hh1yPqGuCCZxuITcsmNaJ5F7d0q6J3H48TO1/+M57085q2icdu2U+W36Ldllz9Agiv4YGljoEN908EzvDOrBF98/vtJwCC/BF2AG75xxEmjmMIcjxbjoaxqOK3/4hPOZzhMPBpYPG44CM0dTVm1LjLtUWWVz1Bcf8tEx0zs8O2A2YVHRxKYOiy/aOVoAaMu0i7ubu43njjmd4ibMHU1sIDHaQNKrZND/FZYdk54oCXetjq7E7IVl9eAL7t+oHnwXXtLx44czzoRFHBztYVwtH1d+NOMkupZ5MTM+gUmq90X+Bh9zjRlmaQ+m7YMqUL/veemcecAtOJ0yq1JnVlN27di2E0+Klp1tAJ4KRw1eMI7aJjsO3R8kPSI3fUFXnIOfdQe86sIIVtWDL7h//Ok6vj8vwDk08NEcI8zz7OhBy+WwalzZeZ4+0XniRfst9pAJqQHDGLzVQ2pheZnnv1OWhwO43/AgcvAEXEVVpa4db9sGvNK8wjaENHkfFQ4Ci5i7dqnQlPoLQrHXZDvO3BIXZbJOBrOaEbML6sFL798I4FhKihjHMsPjBUZYCMFr6nvaArxqXPn4lCa+cHfSa2cP27g3Z3ziYTRrcbQNGLQmGF3F3cBdzzzX7AILx0IB9rbwn9kx2G1FW3Inic+ZLIsVvKR8Zwfj0l1fkqo8LWY1M3IX14OX3r9RKTIO+d9XzAI8qRPGPn/4NC2n6o4rN8XJ82TOIvuVA8zLKUHRFgBCetlDZlqR1gLKjS39xoE7Bt8UvA6BxuEDjU3tFsEijgA+615tmZkXKqiEENrh41iLDDZNq4pKTWR3LZfnos81LOuNa15cD956vLMsJd1rqYp51gDUQqMYm2XsxnUhD2jg1DM7SeuJxxgrmpfISSXVIJIS5qJJSvJPEQ49DQTVIbYWJ9QWa/E2+c/oPK1drmC7WSfJRNKBO5Yjvcp7Gc3dmmI/Xh1kDTEuiSnWqQf37h+fTMhGnDf6dsS8SQfQWlqqwXXGlc/PEZ/SC5mtzIV0nAshlQdM/LvUtYutrEZ/Y+EAFtq1k28zQhOwLr1AIeANzhF8t9qzTdZf2qRKO6MWE9ohBYwibbOmrFtNmg3mcS+tB28xv2uKd/agYCvOP+GkSc+0lr7RXzyufL7QbkUpjLjEWFLqOIkAGu2B0tNlO9Eau2W1qcOUvVRgKzypKIQZ5KI3q0MLzqTNRYqiZOqmtqloIRlmkBHVpHmRYV6/HixbO6UC47KOFJnoMrVyr7wYz+SlW6GUaghYbY1I6kkxA2W1fSJokUdSh2LQ1GAimRGm0MT+uu57H5l7QgOWxERpO9moLRPgTtquWCfFlGlIjQaRly9odmzMOWY+IBO5tB4sW/0+VWGUh32qYk79EidWKrjWuiLpiVNGFWFRJVktyeXWmbgBBzVl8anPuXyNJlBJOlKLTgAbi/EYHVHxWiDaVR06GnHQNpJcWcK2jJtiCfG2sEHLzuI66sGrMK47nPIInPnu799935aOK2cvmvubrE38ZzZjrELCmXM2hM7UcpXD2oC3+ECVp7xtIuxptJ0jUr3sBmBS47TVxlvJ1Sqb/E0uLdvLj0lLr29ypdd/eMX3f6lrxGlKwKQxEGvw0qHbkbwrF3uHKwVENbIV2wZ13kNEF6zD+x24aLNMfDTCbDPnEikZFyTNttxWBXDaBuM8KtI2rmaMdUY7cXcUPstqTGvBGSrFWIpNMfbdea990bvAOC1YX0qbc6smDS1mPxSJoW4fwEXvjMmhlijDRq6qale6aJEuFGoppYDoBELQzLBuh/mZNx7jkinv0EtnUp50lO9hbNK57lZaMAWuWR5Yo9/kYwcYI0t4gWM47Umnl3YmpeBPqSyNp3K7s2DSAS/39KRuEN2bS4xvowV3dFRMx/VFcp2Yp8w2nTO9hCXtHG1kF1L4KlrJr2wKfyq77R7MKpFKzWlY9UkhYxyHWW6nBWPaudvEAl3CGcNpSXPZ6R9BbBtIl6cHL3gIBi+42CYXqCx1gfGWe7Ap0h3luyXdt1MKy4YUT9xSF01G16YEdWsouW9mgDHd3veyA97H+Ya47ZmEbqMY72oPztCGvK0onL44AvgC49saZKkWRz4veWljE1FHjbRJaWv6ZKKtl875h4CziFCZhG5rx7tefsl0aRT1bMHZjm8dwL/6u7wCRysaQblQoG5yAQN5zpatMNY/+yf8z+GLcH/Qn0iX2W2oEfXP4GvwQHuIL9AYGnaO3zqAX6946nkgqZNnUhx43DIdQtMFeOPrgy/y3Yd85HlJWwjLFkU3kFwq28xPnuPhMWeS+tDLV9Otllq7pQCf3uXJDN9wFDiUTgefHaiYbdfi3b3u8+iY6TnzhgehI1LTe8lcd7s1wJSzKbahCRxKKztTLXstGAiu3a6rPuQs5pk9TWAan5f0BZmGf7Ylxzzk/A7PAs4QPPPAHeFQ2hbFHszlgZuKZsJcUmbDC40sEU403cEjczstOEypa+YxevL4QBC8oRYqWdK6b7sK25tfE+oDZgtOQ2Jg8T41HGcBE6fTWHn4JtHcu9S7uYgU5KSCkl/mcnq+5/YBXOEr6lCUCwOTOM1taOI8mSxx1NsCXBEmLKbMAg5MkwbLmpBaFOPrNSlO2HnLiEqW3tHEwd8AeiQLmn+2gxjC3k6AxREqvKcJbTEzlpLiw4rNZK6oJdidbMMGX9FULKr0AkW+2qDEPBNNm5QAt2Ik2nftNWHetubosHLo2nG4vQA7GkcVCgVCgaDixHqo9UUn1A6OshapaNR/LPRYFV8siT1cCtJE0k/3WtaNSuUZYKPnsVIW0xXWnMUxq5+En4Kvw/MqQmVXnAXj9Z+9zM98zM/Agy7F/qqj2Nh67b8HjFnPP3iBn/tkpdzwEJX/whIcQUXOaikeliCRGUk7tiwF0rItwMEhjkZ309hikFoRAmLTpEXWuHS6y+am/KB/fM50aLEhGnSMwkpxzOov4H0AvgovwJ1iGzDLtJn/9BU+fAINfwUe6FHSLhu83viV/+/HrOePX+STT2B9uWGbrMHHLldRBlhS/CJQmcRxJFqZica01XixAZsYiH1uolZxLrR/SgxVIJjkpQP4PE9sE59LKLr7kltSBogS5tyszzH8Fvw8/AS8rNOg0xUS9fIaHwb+6et8Q/gyvKRjf5OusOzGx8evA/BP4IP11uN/grca5O0lcsPLJ5YjwI4QkJBOHa0WdMZYGxPbh2W2nR9v3WxEWqgp/G3+6VZbRLSAAZ3BhdhAaUL33VUSw9yjEsvbaQ9u4A/gGXwZXoEHOuU1GSj2chf+Mo+f8IcfcAxfIKVmyunRbYQVnoevwgfw3TXXcw++xNuP4fhyueEUNttEduRVaDttddoP0eSxLe2LENk6itYxlrxBNBYrNNKSQmeaLcm9c8UsaB5WyO6675yyQIAWSDpBVoA/gxmcwEvwoDv0m58UE7gHn+fJOa8/Ywan8EKRfjsopF83eCglX/Sfr7OeaRoQfvt1CGvIDccH5BCvw1sWIzRGC/66t0VTcLZQZtm6PlAasbOJ9iwWtUo7biktTSIPxnR24jxP1ZKaqq+2RcXM9OrBAm/AAs7hDJ5bNmGb+KIfwCs8a3jnjBrOFeMjHSCdbKr+2uOLfnOd9eiA8Hvvwwq54VbP2OqwkB48Ytc4YEOiH2vTXqodabfWEOzso4qxdbqD5L6tbtNPECqbhnA708DZH4QOJUXqScmUlks7Ot6FBuZw3n2mEbaUX7kDzxHOOQk8nKWMzAzu6ZZ8sOFw4RK+6PcuXo9tB4SbMz58ApfKDXf3szjNIIbGpD5TKTRxGkEMLjLl+K3wlWXBsCUxIDU+jbOiysESqAy1MGUJpXgwbTWzNOVEziIXZrJ+VIztl1PUBxTSo0dwn2bOmfDRPD3TRTGlfbCJvO9KvuhL1hMHhB9wPuPRLGHcdOWG2xc0U+5bQtAJT0nRTewXL1pgk2+rZAdeWmz3jxAqfNQQdzTlbF8uJ5ecEIWvTkevAHpwz7w78QujlD/Lr491bD8/1vhM2yrUQRrWXNQY4fGilfctMWYjL72UL/qS9eiA8EmN88nbNdour+PBbbAjOjIa4iBhfFg6rxeKdEGcL6p3EWR1Qq2Qkhs2DrnkRnmN9tG2EAqmgPw6hoL7Oza7B+3SCrR9tRftko+Lsf2F/mkTndN2LmzuMcKTuj/mX2+4Va3ki16+nnJY+S7MefpkidxwnV+4wkXH8TKnX0tsYzYp29DOOoSW1nf7nTh2akYiWmcJOuTidSaqESrTYpwjJJNVGQr+rLI7WsqerHW6Kp/oM2pKuV7T1QY9gjqlZp41/WfKpl56FV/0kvXQFRyeQ83xaTu5E8p5dNP3dUF34ihyI3GSpeCsywSh22ZJdWto9winhqifb7VRvgktxp13vyjrS0EjvrRfZ62uyqddSWaWYlwTPAtJZ2oZ3j/Sgi/mi+6vpzesfAcWNA0n8xVyw90GVFGuZjTXEQy+6GfLGLMLL523f5E0OmxVjDoOuRiH91RKU+vtoCtH7TgmvBLvtFXWLW15H9GTdVw8ow4IlRLeHECN9ym1e9K0I+Cbnhgv4Yu+aD2HaQJ80XDqOzSGAV4+4yCqBxrsJAX6ZTIoX36QnvzhhzzMfFW2dZVLOJfo0zbce5OvwXMFaZ81mOnlTVXpDZsQNuoYWveketKb5+6JOOsgX+NTm7H49fUTlx+WLuWL7qxnOFh4BxpmJx0p2gDzA/BUARuS6phR+pUsY7MMboAHx5xNsSVfVZcYSwqCKrqon7zM+8ecCkeS4nm3rINuaWvVNnMRI1IRpxTqx8PZUZ0Br/UEduo3B3hNvmgZfs9gQPj8vIOxd2kndir3awvJ6BLvoUuOfFWNYB0LR1OQJoUySKb9IlOBx74q1+ADC2G6rOdmFdJcD8BkfualA+BdjOOzP9uUhGUEX/TwhZsUduwRr8wNuXKurCixLBgpQI0mDbJr9dIqUuV+92ngkJZ7xduCk2yZKbfWrH1VBiTg9VdzsgRjW3CVXCvAwDd+c1z9dWw9+B+8MJL/eY15ZQ/HqvTwVdsZn5WQsgRRnMaWaecu3jFvMBEmgg+FJFZsnSl0zjB9OqPYaBD7qmoVyImFvzi41usesV0julaAR9dfR15Xzv9sEruRDyk1nb+QaLU67T885GTls6YgcY+UiMa25M/pwGrbCfzkvR3e0jjtuaFtnwuagHTSb5y7boBH119HXhvwP487jJLsLJ4XnUkHX5sLbS61dpiAXRoZSCrFJ+EjpeU3puVfitngYNo6PJrAigKktmwjyQdZpfq30mmtulaAx9Zfx15Xzv+cyeuiBFUs9zq8Kq+XB9a4PVvph3GV4E3y8HENJrN55H1X2p8VyqSKwVusJDKzXOZzplWdzBUFK9e+B4+uv468xvI/b5xtSAkBHQaPvtqWzllVvEOxPbuiE6+j2pvjcKsbvI7txnRErgfH7LdXqjq0IokKzga14GzQ23SSbCQvO6r+Or7SMIr/efOkkqSdMnj9mBx2DRsiY29Uj6+qK9ZrssCKaptR6HKURdwUYeUWA2kPzVKQO8ku2nU3Anhs/XWkBx3F/7wJtCTTTIKftthue1ty9xvNYLY/zo5KSbIuKbXpbEdSyeRyYdAIwKY2neyoc3+k1XUaufYga3T9daMUx/r8z1s10ITknIO0kuoMt+TB8jK0lpayqqjsJ2qtXAYwBU932zinimgmd6mTRDnQfr88q36NAI+tv24E8Pr8zxtasBqx0+xHH9HhlrwsxxNUfKOHQaZBITNf0uccj8GXiVmXAuPEAKSdN/4GLHhs/XWj92dN/uetNuBMnVR+XWDc25JLjo5Mg5IZIq226tmCsip2zZliL213YrTlL2hcFjpCduyim3M7/eB16q/blQsv5X/esDRbtJeabLIosWy3ycavwLhtxdWzbMmHiBTiVjJo6lCLjXZsi7p9PEPnsq6X6wd4bP11i0rD5fzPm/0A6brrIsllenZs0lCJlU4abakR59enZKrKe3BZihbTxlyZ2zl1+g0wvgmA166/bhwDrcn/7Ddz0eWZuJvfSESug6NzZsox3Z04FIxz0mUjMwVOOVTq1CQ0AhdbBGVdjG/CgsfUX7esJl3K/7ytWHRv683praW/8iDOCqWLLhpljDY1ZpzK75QiaZoOTpLKl60auHS/97oBXrv+umU9+FL+5+NtLFgjqVLCdbmj7pY5zPCPLOHNCwXGOcLquOhi8CmCWvbcuO73XmMUPab+ug3A6/A/78Bwe0bcS2+tgHn4J5pyS2WbOck0F51Vq3LcjhLvZ67p1ABbaL2H67bg78BfjKi/jr3+T/ABV3ilLmNXTI2SpvxWBtt6/Z//D0z/FXaGbSBgylzlsEGp+5//xrd4/ae4d8DUUjlslfIYS3t06HZpvfQtvv0N7AHWqtjP2pW08QD/FLy//da38vo8PNlKHf5y37Dxdfe/oj4kVIgFq3koLReSR76W/bx//n9k8jonZxzWTANVwEniDsg87sOSd/z7//PvMp3jQiptGVWFX2caezzAXwfgtzYUvbr0iozs32c3Uge7varH+CNE6cvEYmzbPZ9hMaYDdjK4V2iecf6EcEbdUDVUARda2KzO/JtCuDbNQB/iTeL0EG1JSO1jbXS+nLxtPMDPw1fh5+EPrgSEKE/8Gry5A73ui87AmxwdatyMEBCPNOCSKUeRZ2P6Myb5MRvgCHmA9ywsMifU+AYXcB6Xa5GibUC5TSyerxyh0j6QgLVpdyhfArRTTLqQjwe4HOD9s92D4Ap54odXAPBWLAwB02igG5Kkc+piN4lvODIFGAZgT+EO4Si1s7fjSR7vcQETUkRm9O+MXyo9OYhfe4xt9STQ2pcZRLayCV90b4D3jR0DYAfyxJ+eywg2IL7NTMXna7S/RpQ63JhWEM8U41ZyQGjwsVS0QBrEKLu8xwZsbi4wLcCT+OGidPIOCe1PiSc9Qt+go+vYqB7cG+B9d8cAD+WJPz0Am2gxXgU9IneOqDpAAXOsOltVuMzpdakJXrdPCzXiNVUpCeOos5cxnpQT39G+XVLhs1osQVvJKPZyNq8HDwd4d7pNDuWJPxVX7MSzqUDU6gfadKiNlUFTzLeFHHDlzO4kpa7aiKhBPGKwOqxsBAmYkOIpipyXcQSPlRTf+Tii0U3EJGaZsDER2qoB3h2hu0qe+NNwUooYU8y5mILbJe6OuX+2FTKy7bieTDAemaQyQ0CPthljSWO+xmFDIYiESjM5xKd6Ik5lvLq5GrQ3aCMLvmCA9wowLuWJb9xF59hVVP6O0CrBi3ZjZSNOvRy+I6klNVRJYRBaEzdN+imiUXQ8iVF8fsp+W4JXw7WISW7fDh7lptWkCwZ4d7QTXyBPfJMYK7SijjFppGnlIVJBJBYj7eUwtiP1IBXGI1XCsjNpbjENVpSAJ2hq2LTywEly3hUYazt31J8w2+aiLx3g3fohXixPfOMYm6zCGs9LVo9MoW3MCJE7R5u/WsOIjrqBoHUO0bJE9vxBpbhsd3+Nb4/vtPCZ4oZYCitNeYuC/8UDvDvy0qvkiW/cgqNqRyzqSZa/s0mqNGjtKOoTm14zZpUauiQgVfqtQiZjq7Q27JNaSK5ExRcrGCXO1FJYh6jR6CFqK7bZdQZ4t8g0rSlPfP1RdBtqaa9diqtzJkQ9duSryi2brQXbxDwbRUpFMBHjRj8+Nt7GDKgvph9okW7LX47gu0SpGnnFQ1S1lYldOsC7hYteR574ZuKs7Ei1lBsfdz7IZoxzzCVmmVqaSySzQbBVAWDek+N4jh9E/4VqZrJjPwiv9BC1XcvOWgO8275CVyBPvAtTVlDJfZkaZGU7NpqBogAj/xEHkeAuJihWYCxGN6e8+9JtSegFXF1TrhhLGP1fak3pebgPz192/8gB4d/6WT7+GdYnpH7hH/DJzzFiYPn/vjW0SgNpTNuPIZoAEZv8tlGw4+RLxy+ZjnKa5NdFoC7UaW0aduoYse6+bXg1DLg6UfRYwmhGEjqPvF75U558SANrElK/+MdpXvmqBpaXOa/MTZaa1DOcSiLaw9j0NNNst3c+63c7EKTpkvKHzu6bPbP0RkuHAVcbRY8ijP46MIbQeeT1mhA+5PV/inyDdQipf8LTvMXbwvoDy7IruDNVZKTfV4CTSRUYdybUCnGU7KUTDxLgCknqUm5aAW6/1p6eMsOYsphLzsHrE0Y/P5bQedx1F/4yPHnMB3/IOoTU9+BL8PhtjuFKBpZXnYNJxTuv+2XqolKR2UQgHhS5novuxVySJhBNRF3SoKK1XZbbXjVwWNyOjlqWJjrWJIy+P5bQedyldNScP+HZ61xKSK3jyrz+NiHG1hcOLL/+P+PDF2gOkekKGiNWKgJ+8Z/x8Iv4DdQHzcpZyF4v19I27w9/yPGDFQvmEpKtqv/TLiWMfn4sofMm9eAH8Ao0zzh7h4sJqYtxZd5/D7hkYPneDzl5idlzNHcIB0jVlQ+8ULzw/nc5/ojzl2juE0apD7LRnJxe04dMz2iOCFNtGFpTuXA5AhcTRo8mdN4kz30nVjEC4YTZQy4gpC7GlTlrePKhGsKKgeXpCYeO0MAd/GH7yKQUlXPLOasOH3FnSphjHuDvEu4gB8g66oNbtr6eMbFIA4fIBJkgayoXriw2XEDQPJrQeROAlY6aeYOcMf+IVYTU3XFlZufMHinGywaW3YLpObVBAsbjF4QJMsVUSayjk4voPsHJOQfPWDhCgDnmDl6XIRerD24HsGtw86RMHOLvVSHrKBdeVE26gKB5NKHzaIwLOmrqBWJYZDLhASG16c0Tn+CdRhWDgWXnqRZUTnPIHuMJTfLVpkoYy5CzylHVTGZMTwkGAo2HBlkQplrJX6U+uF1wZz2uwS1SQ12IqWaPuO4baZaEFBdukksJmkcTOm+YJSvoqPFzxFA/YUhIvWxcmSdPWTWwbAKVp6rxTtPFUZfKIwpzm4IoMfaYQLWgmlG5FME2gdBgm+J7J+rtS/XBbaVLsR7bpPQnpMFlo2doWaVceHk9+MkyguZNCJ1He+kuHTWyQAzNM5YSUg/GlTk9ZunAsg1qELVOhUSAK0LABIJHLKbqaEbHZLL1VA3VgqoiOKXYiS+HRyaEKgsfIqX64HYWbLRXy/qWoylIV9gudL1OWBNgBgTNmxA6b4txDT4gi3Ri7xFSLxtXpmmYnzAcWDZgY8d503LFogz5sbonDgkKcxGsWsE1OI+rcQtlgBBCSOKD1mtqYpIU8cTvBmAT0yZe+zUzeY92fYjTtGipXLhuR0ePoHk0ofNWBX+lo8Z7pAZDk8mEw5L7dVyZZoE/pTewbI6SNbiAL5xeygW4xPRuLCGbhcO4RIeTMFYHEJkYyEO9HmJfXMDEj/LaH781wHHZEtqSQ/69UnGpzH7LKIAZEDSPJnTesJTUa+rwTepI9dLJEawYV+ZkRn9g+QirD8vF8Mq0jFQ29js6kCS3E1+jZIhgPNanHdHFqFvPJLHqFwQqbIA4jhDxcNsOCCQLDomaL/dr5lyJaJU6FxPFjO3JOh3kVMcROo8u+C+jo05GjMF3P3/FuDLn5x2M04xXULPwaS6hBYki+MrMdZJSgPHlcB7nCR5bJ9Kr5ACUn9jk5kivdd8tk95SOGrtqu9lr2IhK65ZtEl7ZKrp7DrqwZfRUSN1el7+7NJxZbywOC8neNKTch5vsTEMNsoCCqHBCqIPRjIPkm0BjvFODGtto99rCl+d3wmHkW0FPdpZtC7MMcVtGFQjJLX5bdQ2+x9ypdc313uj8xlsrfuLgWXz1cRhZvJYX0iNVBRcVcmCXZs6aEf3RQF2WI/TcCbKmGU3IOoDJGDdDub0+hYckt6PlGu2BcxmhbTdj/klhccLGJMcqRjMJP1jW2ETqLSWJ/29MAoORluJ+6LPffBZbi5gqi5h6catQpmOT7/OFf5UorRpLzCqcMltBLhwd1are3kztrSzXO0LUbXRQcdLh/RdSZ+swRm819REDrtqzC4es6Gw4JCKlSnjYVpo0xeq33PrADbFLL3RuCmObVmPN+24kfa+AojDuM4umKe2QwCf6EN906HwjujaitDs5o0s1y+k3lgbT2W2i7FJdnwbLXhJUBq/9liTctSmFC/0OqUinb0QddTWamtjbHRFuWJJ6NpqZ8vO3fZJ37Db+2GkaPYLGHs7XTTdiFQJ68SkVJFVmY6McR5UycflNCsccHFaV9FNbR4NttLxw4pQ7wJd066Z0ohVbzihaxHVExd/ay04oxUKWt+AsdiQ9OUyZ2krzN19IZIwafSTFgIBnMV73ADj7V/K8u1MaY2sJp2HWm0f41tqwajEvdHWOJs510MaAqN4aoSiPCXtN2KSi46dUxHdaMquar82O1x5jqhDGvqmoE9LfxcY3zqA7/x3HA67r9ZG4O6Cuxu12/+TP+eLP+I+HErqDDCDVmBDO4larujNe7x8om2rMug0MX0rL1+IWwdwfR+p1TNTyNmVJ85ljWzbWuGv8/C7HD/izjkHNZNYlhZcUOKVzKFUxsxxN/kax+8zPWPSFKw80rJr9Tizyj3o1gEsdwgWGoxPezDdZ1TSENE1dLdNvuKL+I84nxKesZgxXVA1VA1OcL49dFlpFV5yJMhzyCmNQ+a4BqusPJ2bB+xo8V9u3x48VVIEPS/mc3DvAbXyoYr6VgDfh5do5hhHOCXMqBZUPhWYbWZECwVJljLgMUWOCB4MUuMaxGNUQDVI50TQ+S3kFgIcu2qKkNSHVoM0SHsgoZxP2d5HH8B9woOk4x5bPkKtAHucZsdykjxuIpbUrSILgrT8G7G5oCW+K0990o7E3T6AdW4TilH5kDjds+H64kS0mz24grtwlzDHBJqI8YJQExotPvoC4JBq0lEjjQkyBZ8oH2LnRsQ4Hu1QsgDTJbO8fQDnllitkxuVskoiKbRF9VwzMDvxHAdwB7mD9yCplhHFEyUWHx3WtwCbSMMTCUCcEmSGlg4gTXkHpZXWQ7kpznK3EmCHiXInqndkQjunG5kxTKEeGye7jWz9cyMR2mGiFQ15ENRBTbCp+Gh86vAyASdgmJq2MC6hoADQ3GosP0QHbnMHjyBQvQqfhy/BUbeHd5WY/G/9LK/8Ka8Jd7UFeNWEZvzPb458Dn8DGLOe3/wGL/4xP+HXlRt+M1PE2iLhR8t+lfgxsuh7AfO2AOf+owWhSZRYQbd622hbpKWKuU+XuvNzP0OseRDa+mObgDHJUSc/pKx31QdKffQ5OIJpt8GWjlgTwMc/w5MPCR/yl1XC2a2Yut54SvOtMev55Of45BOat9aWG27p2ZVORRvnEk1hqWMVUmqa7S2YtvlIpspuF1pt0syuZS2NV14mUidCSfzQzg+KqvIYCMljIx2YK2AO34fX4GWdu5xcIAb8MzTw+j/lyWM+Dw/gjs4GD6ehNgA48kX/AI7XXM/XAN4WHr+9ntywqoCakCqmKP0rmQrJJEErG2Upg1JObr01lKQy4jskWalKYfJ/EDLMpjNSHFEUAde2fltaDgmrNaWQ9+AAb8I5vKjz3L1n1LriB/BXkG/wwR9y/oRX4LlioHA4LzP2inzRx/DWmutRweFjeP3tNeSGlaE1Fde0OS11yOpmbIp2u/jF1n2RRZviJM0yBT3IZl2HWImKjQOxIyeU325b/qWyU9Moj1o07tS0G7qJDoGHg5m8yeCxMoEH8GU45tnrNM84D2l297DQ9t1YP7jki/7RmutRweEA77/HWXOh3HCxkRgldDQkAjNTMl2Iloc1qN5JfJeeTlyTRzxURTdn1Ixv2uKjs12AbdEWlBtmVdk2k7FFwj07PCZ9XAwW3dG+8xKzNFr4EnwBZpy9Qzhh3jDXebBpYcpuo4fQ44u+fD1dweEnHzI7v0xuuOALRUV8rXpFyfSTQYkhd7IHm07jpyhlkCmI0ALYqPTpUxXS+z4jgDj1Pflvmz5ecuItpIBxyTHpSTGWd9g1ApfD/bvwUhL4nT1EzqgX7cxfCcNmb3mPL/qi9SwTHJ49oj5ZLjccbTG3pRmlYi6JCG0mQrAt1+i2UXTZ2dv9IlQpN5naMYtviaXlTrFpoMsl3bOAFEa8sqPj2WCMrx3Yjx99qFwO59Aw/wgx+HlqNz8oZvA3exRDvuhL1jMQHPaOJ0+XyA3fp1OfM3qObEVdhxjvynxNMXQV4+GJyvOEFqeQBaIbbO7i63rpxCltdZShPFxkjM2FPVkn3TG+Rp9pO3l2RzFegGfxGDHIAh8SteR0C4HopXzRF61nheDw6TFN05Ebvq8M3VKKpGjjO6r7nhudTEGMtYM92HTDaR1FDMXJ1eThsbKfywyoWwrzRSXkc51flG3vIid62h29bIcFbTGhfV+faaB+ohj7dPN0C2e2lC96+XouFByen9AsunLDJZ9z7NExiUc0OuoYW6UZkIyx2YUR2z6/TiRjyKMx5GbbjLHvHuf7YmtKghf34LJfx63Yg8vrvN2zC7lY0x0tvKezo4HmGYDU+Gab6dFL+KI761lDcNifcjLrrr9LWZJctG1FfU1uwhoQE22ObjdfkSzY63CbU5hzs21WeTddH2BaL11Gi7lVdlxP1nkxqhnKhVY6knS3EPgVGg1JpN5cP/hivujOelhXcPj8HC/LyI6MkteVjlolBdMmF3a3DbsuAYhL44dxzthWSN065xxUd55Lmf0wRbOYOqH09/o9WbO2VtFdaMb4qBgtFJoT1SqoN8wPXMoXLb3p1PUEhxfnnLzGzBI0Ku7FxrKsNJj/8bn/H8fPIVOd3rfrklUB/DOeO+nkghgSPzrlPxluCMtOnDL4Yml6dK1r3vsgMxgtPOrMFUZbEUbTdIzii5beq72G4PD0DKnwjmBULUVFmy8t+k7fZ3pKc0Q4UC6jpVRqS9Umv8bxw35flZVOU1X7qkjnhZlsMbk24qQ6Hz7QcuL6sDC0iHHki96Uh2UdvmgZnjIvExy2TeJdMDZNSbdZyAHe/Yd1xsQhHiKzjh7GxQ4yqMPaywPkjMamvqrYpmO7Knad+ZQC5msCuAPWUoxrxVhrGv7a+KLXFhyONdTMrZ7ke23qiO40ZJUyzgYyX5XyL0mV7NiUzEs9mjtbMN0dERqwyAJpigad0B3/zRV7s4PIfXSu6YV/MK7+OrYe/JvfGMn/PHJe2fyUdtnFrKRNpXV0Y2559aWPt/G4BlvjTMtXlVIWCnNyA3YQBDmYIodFz41PvXPSa6rq9lWZawZ4dP115HXV/M/tnFkkrBOdzg6aP4pID+MZnTJ1SuuB6iZlyiox4HT2y3YBtkUKWooacBQUDTpjwaDt5poBHl1/HXltwP887lKKXxNUEyPqpGTyA699UqY/lt9yGdlUKra0fFWS+36iylVWrAyd7Uw0CZM0z7xKTOduznLIjG2Hx8cDPLb+OvK6Bv7n1DYci4CxUuRxrjBc0bb4vD3rN5Zz36ntLb83eVJIB8LiIzCmn6SMPjlX+yNlTjvIGjs+QzHPf60Aj62/jrzG8j9vYMFtm1VoRWCJdmw7z9N0t+c8cxZpPeK4aTRicS25QhrVtUp7U578chk4q04Wx4YoQSjFryUlpcQ1AbxZ/XVMknIU//OGl7Q6z9Zpxi0+3yFhSkjUDpnCIUhLWVX23KQ+L9vKvFKI0ZWFQgkDLvBoylrHNVmaw10zwCPrr5tlodfnf94EWnQ0lFRWy8pW9LbkLsyUVDc2NSTHGDtnD1uMtchjbCeb1mpxFP0YbcClhzdLu6lfO8Bj6q+bdT2sz/+8SZCV7VIxtt0DUn9L7r4cLYWDSXnseEpOGFuty0qbOVlS7NNzs5FOGJUqQpl2Q64/yBpZf90sxbE+//PGdZ02HSipCbmD6NItmQ4Lk5XUrGpDMkhbMm2ZVheNYV+VbUWTcv99+2NyX1VoafSuC+AN6q9bFIMv5X/eagNWXZxEa9JjlMwNWb00akGUkSoepp1/yRuuqHGbUn3UdBSTxBU6SEVklzWRUkPndVvw2PrrpjvxOvzPmwHc0hpmq82npi7GRro8dXp0KXnUQmhZbRL7NEVp1uuZmO45vuzKsHrktS3GLWXODVjw+vXXLYx4Hf7njRPd0i3aoAGX6W29GnaV5YdyDj9TFkakje7GHYzDoObfddHtOSpoi2SmzJHrB3hM/XUDDEbxP2/oosszcRlehWXUvzHv4TpBVktHqwenFo8uLVmy4DKLa5d3RtLrmrM3aMFr1183E4sewf+85VWeg1c5ag276NZrM9IJVNcmLEvDNaV62aq+14IAOGFsBt973Ra8Xv11YzXwNfmft7Jg2oS+XOyoC8/cwzi66Dhmgk38kUmP1CUiYWOX1bpD2zWXt2FCp7uq8703APAa9dfNdscR/M/bZLIyouVxqJfeWvG9Je+JVckHQ9+CI9NWxz+blX/KYYvO5n2tAP/vrlZ7+8/h9y+9qeB/Hnt967e5mevX10rALDWK//FaAT5MXdBXdP0C/BAes792c40H+AiAp1e1oH8HgH94g/Lttx1gp63op1eyoM/Bvw5/G/7xFbqJPcCXnmBiwDPb/YKO4FX4OjyCb289db2/Noqicw4i7N6TVtoz8tNwDH+8x/i6Ae7lmaQVENzJFb3Di/BFeAwz+Is9SjeQySpPqbLFlNmyz47z5a/AF+AYFvDmHqibSXTEzoT4Gc3OALaqAP4KPFUJ6n+1x+rGAM6Zd78bgJ0a8QN4GU614vxwD9e1Amy6CcskNrczLx1JIp6HE5UZD/DBHrFr2oNlgG4Odv226BodoryjGJ9q2T/AR3vQrsOCS0ctXZi3ruLlhpFDJYl4HmYtjQCP9rhdn4suySLKDt6wLcC52h8xPlcjju1fn+yhuw4LZsAGUuo2b4Fx2UwQu77uqRHXGtg92aN3tQCbFexc0uk93vhTXbct6y7MulLycoUljx8ngDMBg1tvJjAazpEmOtxlzclvj1vQf1Tx7QlPDpGpqgtdSKz/d9/hdy1vTfFHSmC9dGDZbLiezz7Ac801HirGZsWjydfZyPvHXL/Y8Mjzg8BxTZiuwKz4Eb8sBE9zznszmjvFwHKPIWUnwhqfVRcd4Ck0K6ate48m1oOfrX3/yOtvAsJ8zsPAM89sjnddmuLuDPjX9Bu/L7x7xpMzFk6nWtyQfPg278Gn4Aekz2ZgOmU9eJ37R14vwE/BL8G3aibCiWMWWDQ0ZtkPMnlcGeAu/Ag+8ZyecU5BPuy2ILD+sQqyZhAKmn7XZd+jIMTN9eBL7x95xVLSX4On8EcNlXDqmBlqS13jG4LpmGbkF/0CnOi3H8ETOIXzmnmtb0a16Tzxj1sUvQCBiXZGDtmB3KAefPH94xcUa/6vwRn80GOFyjEXFpba4A1e8KQfFF+259tx5XS4egYn8fQsLGrqGrHbztr+uByTahWuL1NUGbDpsnrwBfePPwHHIf9X4RnM4Z2ABWdxUBlqQ2PwhuDxoS0vvqB1JzS0P4h2nA/QgTrsJFn+Y3AOjs9JFC07CGWX1oNX3T/yHOzgDjwPn1PM3g9Jk9lZrMEpxnlPmBbjyo2+KFXRU52TJM/2ALcY57RUzjObbjqxVw++4P6RAOf58pcVsw9Daje3htriYrpDOonre3CudSe6bfkTEgHBHuDiyu5MCsc7BHhYDx7ePxLjqigXZsw+ijMHFhuwBmtoTPtOxOrTvYJDnC75dnUbhfwu/ZW9AgYd+peL68HD+0emKquiXHhWjJg/UrkJYzuiaL3E9aI/ytrCvAd4GcYZMCkSQxfUg3v3j8c4e90j5ZTPdvmJJGHnOCI2nHS8081X013pHuBlV1gB2MX1YNmWLHqqGN/TWmG0y6clJWthxNUl48q38Bi8vtMKyzzpFdSDhxZ5WBA5ZLt8Jv3895DduBlgbPYAj8C4B8hO68FDkoh5lydC4FiWvBOVqjYdqjiLv92t8yPDjrDaiHdUD15qkSURSGmXJwOMSxWAXYwr3zaAufJ66l+94vv3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/wHuD9tQd4f+0B3l97gPfXHuD9tQd4f+0B3l97gG8LwP8G/AL8O/A5OCq0Ys2KIdv/qOIXG/4mvFAMF16gZD+2Xvu/B8as5+8bfllWyg0zaNO5bfXj6vfhhwD86/Aq3NfRS9t9WPnhfnvCIw/CT8GLcFTMnpntdF/z9V+PWc/vWoIH+FL3Znv57PitcdGP4R/C34avw5fgRVUInCwbsn1yyA8C8zm/BH8NXoXnVE6wVPjdeCI38kX/3+Ct9dbz1pTmHFRu+Hm4O9Ch3clr99negxfwj+ER/DR8EV6B5+DuQOnTgUw5rnkY+FbNU3gNXh0o/JYTuWOvyBf9FvzX663HH/HejO8LwAl8Hl5YLTd8q7sqA3wbjuExfAFegQdwfyDoSkWY8swzEf6o4Qyewefg+cHNbqMQruSL/u/WWc+E5g7vnnEXgDmcDeSGb/F4cBcCgT+GGRzDU3hZYburAt9TEtHgbM6JoxJ+6NMzzTcf6c2bycv2+KK/f+l6LBzw5IwfqZJhA3M472pWT/ajKxnjv4AFnMEpnBTPND6s2J7qHbPAqcMK74T2mZ4VGB9uJA465It+/eL1WKhYOD7xHOkr1ajK7d0C4+ke4Hy9qXZwpgLr+Znm/uNFw8xQOSy8H9IzjUrd9+BIfenYaylf9FsXr8fBAadnPIEDna8IBcwlxnuA0/Wv6GAWPd7dDIKjMdSWueAsBj4M7TOd06qBbwDwKr7oleuxMOEcTuEZTHWvDYUO7aHqAe0Bbq+HEFRzOz7WVoTDQkVds7A4sIIxfCQdCefFRoIOF/NFL1mPab/nvOakSL/Q1aFtNpUb/nFOVX6gzyg/1nISyDfUhsokIzaBR9Kxm80s5mK+6P56il1jXic7nhQxsxSm3OwBHl4fFdLqi64nDQZvqE2at7cWAp/IVvrN6/BFL1mPhYrGMBfOi4PyjuSGf6wBBh7p/FZTghCNWGgMzlBbrNJoPJX2mW5mwZfyRffXo7OFi5pZcS4qZUrlViptrXtw+GQoyhDPS+ANjcGBNRiLCQDPZPMHuiZfdFpPSTcQwwKYdRNqpkjm7AFeeT0pJzALgo7g8YYGrMHS0iocy+YTm2vyRUvvpXCIpQ5pe666TJrcygnScUf/p0NDs/iAI/nqDHC8TmQT8x3NF91l76oDdQGwu61Z6E0ABv7uO1dbf/37Zlv+Zw/Pbh8f1s4Avur6657/+YYBvur6657/+YYBvur6657/+YYBvur6657/+aYBvuL6657/+VMA8FXWX/f8zzcN8BXXX/f8zzcNMFdbf93zP38KLPiK6697/uebtuArrr/u+Z9vGmCusP6653/+1FjwVdZf9/zPN7oHX339dc//fNMu+irrr3v+50+Bi+Zq6697/uebA/jz8Pudf9ht/fWv517J/XUzAP8C/BAeX9WCDrUpZ3/dEMBxgPcfbtTVvsYV5Yn32u03B3Ac4P3b8I+vxNBKeeL9dRMAlwO83959qGO78sT769oB7g3w/vGVYFzKE++v6wV4OMD7F7tckFkmT7y/rhHgpQO8b+4Y46XyxPvrugBeNcB7BRiX8sT767oAvmCA9woAHsoT76+rBJjLBnh3txOvkifeX1dswZcO8G6N7sXyxPvr6i340gHe3TnqVfLE++uKAb50gHcXLnrX8sR7gNdPRqwzwLu7Y/FO5Yn3AK9jXCMGeHdgxDuVJ75VAI8ljP7PAb3/RfjcZfePHBB+79dpfpH1CanN30d+mT1h9GqAxxJGM5LQeeQ1+Tb+EQJrElLb38VHQ94TRq900aMIo8cSOo+8Dp8QfsB8zpqE1NO3OI9Zrj1h9EV78PqE0WMJnUdeU6E+Jjyk/hbrEFIfeWbvId8H9oTRFwdZaxJGvziW0Hn0gqYB/wyZ0PwRlxJST+BOw9m77Amj14ii1yGM/txYQudN0qDzGe4EqfA/5GJCagsHcPaEPWH0esekSwmjRxM6b5JEcZ4ww50ilvAOFxBSx4yLW+A/YU8YvfY5+ALC6NGEzhtmyZoFZoarwBLeZxUhtY4rc3bKnjB6TKJjFUHzJoTOozF2YBpsjcyxDgzhQ1YRUse8+J4wenwmaylB82hC5w0zoRXUNXaRBmSMQUqiWSWkLsaVqc/ZE0aPTFUuJWgeTei8SfLZQeMxNaZSIzbII4aE1Nmr13P2hNHjc9E9guYNCZ032YlNwESMLcZiLQHkE4aE1BFg0yAR4z1h9AiAGRA0jyZ03tyIxWMajMPWBIsxYJCnlITU5ShiHYdZ94TR4wCmSxg9jtB5KyPGYzymAYexWEMwAPIsAdYdV6aObmNPGD0aYLoEzaMJnTc0Ygs+YDw0GAtqxBjkuP38bMRWCHn73xNGjz75P73WenCEJnhwyVe3AEe8TtKdJcYhBl97wuhNAObK66lvD/9J9NS75v17wuitAN5fe4D31x7g/bUHeH/tAd5fe4D3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/w/toDvAd4f/24ABzZ8o+KLsSLS+Pv/TqTb3P4hKlQrTGh+fbIBT0Axqznnb+L/V2mb3HkN5Mb/nEHeK7d4IcDld6lmDW/iH9E+AH1MdOw/Jlu2T1xNmY98sv4wHnD7D3uNHu54WUuOsBTbQuvBsPT/UfzNxGYzwkP8c+Yz3C+r/i6DcyRL/rZ+utRwWH5PmfvcvYEt9jLDS/bg0/B64DWKrQM8AL8FPwS9beQCe6EMKNZYJol37jBMy35otdaz0Bw2H/C2Smc7+WGB0HWDELBmOByA3r5QONo4V+DpzR/hFS4U8wMW1PXNB4TOqYz9urxRV++ntWCw/U59Ty9ebdWbrgfRS9AYKKN63ZokZVygr8GZ/gfIhZXIXPsAlNjPOLBby5c1eOLvmQ9lwkOy5x6QV1j5TYqpS05JtUgUHUp5toHGsVfn4NX4RnMCe+AxTpwmApTYxqMxwfCeJGjpXzRF61nbcHhUBPqWze9svwcHJ+S6NPscKrEjug78Dx8Lj3T8D4YxGIdxmJcwhi34fzZUr7olevZCw5vkOhoClq5zBPZAnygD/Tl9EzDh6kl3VhsHYcDEb+hCtJSvuiV69kLDm+WycrOTArHmB5/VYyP6jOVjwgGawk2zQOaTcc1L+aLXrKeveDwZqlKrw8U9Y1p66uK8dEzdYwBeUQAY7DbyYNezBfdWQ97weEtAKYQg2xJIkuveAT3dYeLGH+ShrWNwZgN0b2YL7qznr3g8JYAo5bQBziPjx7BPZ0d9RCQp4UZbnFdzBddor4XHN4KYMrB2qHFRIzzcLAHQZ5the5ovui94PCWAPefaYnxIdzRwdHCbuR4B+tbiy96Lzi8E4D7z7S0mEPd+eqO3cT53Z0Y8SV80XvB4Z0ADJi/f7X113f+7p7/+UYBvur6657/+YYBvur6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+VMA8FXWX/f8z58OgK+y/rrnf75RgLna+uue//lTA/CV1V/3/M837aKvvv6653++UQvmauuve/7nTwfAV1N/3fM/fzr24Cuuv+75nz8FFnxl9dc9//MOr/8/glixwRuUfM4AAAAASUVORK5CYII="}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var Qp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Eo=class s extends Tn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Lt(r,o,{type:Ct,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Lt(r,o,{type:Ct,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Lt(r,o,{type:Ct,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Qp;this.highPassUniforms=Vn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ht({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ye(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vn.clone(Bs.uniforms),this.blendMaterial=new ht({uniforms:this.copyUniforms,vertexShader:Bs.vertexShader,fragmentShader:Bs.fragmentShader,premultipliedAlpha:!0,blending:cn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new jt,this._fsQuad=new Ri(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ye(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new ht({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Eo.BlurDirectionX=new ye(1,0);Eo.BlurDirectionY=new ye(0,1);var ny={name:"SkiGTAO",uniforms:{tDiffuse:{value:null},tDepth:{value:null},inverseProjection:{value:new De},projection:{value:new De},sunScreen:{value:new D},size:{value:new ye},focalPixels:{value:0},packDepth:{value:!1},pcUltra:{value:!1},ssrNight:{value:0}},vertexShader:`
    varying vec2 coords;
    void main() {
      coords=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
    }`,fragmentShader:`
    varying vec2 coords;
    uniform sampler2D tDiffuse,tDepth;
    uniform mat4 inverseProjection,projection;
    uniform vec2 size;
    uniform float focalPixels,ssrNight;
    uniform vec3 sunScreen;
    uniform bool packDepth,pcUltra;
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
      float radius=clamp(focalPixels*1.02/max(-p.z,1.),3.,31.);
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
      return clamp(1.-visible/max(.001,open),0.,.72)*(1.-smoothstep(42.,94.,-p.z));
    }
    void main() {
      vec3 p=surface(coords);
      vec3 color=texture2D(tDiffuse,coords).rgb;
      if(-p.z<94.) {
        vec3 dx=slopeAt(p,vec2(1./size.x,0.));
        vec3 dy=slopeAt(p,vec2(0.,1./size.y));
        vec3 area=cross(dx,dy);
        if(dot(area,area)>1e-15){
          vec3 n=normalize(area);
          float brightness=max(color.r,max(color.g,color.b));
          float diffuse=1.-smoothstep(.65,2.4,brightness);
          float occ=occlusion(p,n);
          color*=1.-.52*diffuse*occ;
          if(pcUltra) {
            // Subtle SSGI snow bounce: nearby bright surfaces tint facing shadow creases.
            vec3 bounce=vec3(0.0);
            vec2 off=(focalPixels*.55/max(-p.z,1.))/size;
            for(int i=0;i<3;i++) {
              float ang=float(i)*2.0943951+.5;
              vec2 suv=coords+vec2(cos(ang),sin(ang))*off;
              if(any(greaterThan(abs(suv-.5),vec2(.5)))) continue;
              vec3 sc=texture2D(tDiffuse,suv).rgb;
              float lum=dot(sc,vec3(.2126,.7152,.0722));
              bounce+=sc*smoothstep(.38,1.25,lum);
            }
            vec3 bounceTint=mix(vec3(.88,.95,1.08),vec3(.82,.88,1.02),ssrNight);
            color+=bounce*bounceTint*occ*diffuse*.052;
            // Screen-Space Reflections (SSR) on glossy/grazing surfaces (ice track, glass, helmets).
            vec3 viewDir=normalize(p);
            float fresnel=pow(1.-max(0.,dot(-viewDir,n)),3.0);
            float ssrMask=smoothstep(.16,.58,fresnel)*diffuse*(1.-smoothstep(28.,86.,-p.z));
            if(ssrMask>.02) {
              vec3 refl=reflect(viewDir,n);
              if(refl.z<.15) {
                vec3 ray=p+n*.06;
                float hit=0.0;
                vec2 hitUv=coords;
                for(int k=1;k<=6;k++) {
                  float stepLen=.65*float(k);
                  ray=p+refl*stepLen;
                  vec4 clip=projection*vec4(ray,1.0);
                  if(clip.w<=0.0) break;
                  vec2 ruv=clip.xy/clip.w*.5+.5;
                  if(any(greaterThan(abs(ruv-.5),vec2(.495)))) break;
                  vec3 scenePos=surface(ruv);
                  float diff=scenePos.z-ray.z;
                  if(diff>.02&&diff<.85+stepLen*.45) {
                    hit=1.0;
                    hitUv=ruv;
                    break;
                  }
                }
                if(hit>.5) {
                  vec2 edgeFade=smoothstep(vec2(0.),vec2(.09),min(hitUv,1.-hitUv));
                  float fade=edgeFade.x*edgeFade.y*ssrMask*.24;
                  color=mix(color,texture2D(tDiffuse,hitUv).rgb,fade);
                }
              }
            }
          }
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
    }`},bu=class extends ti{constructor(){super(ny),this.material.depthTest=!1,this.material.depthWrite=!1}setSize(e,t){this.uniforms.size.value.set(e,t)}render(e,t,n){this.uniforms.tDepth.value=n.depthTexture,super.render(e,t,n)}},Iu=`
  varying vec2 coords;
  void main() {coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`,Tu=class extends ti{constructor(e,t){super({uniforms:{tDiffuse:{value:null},tGlow:{value:null}},vertexShader:Iu,fragmentShader:`
      varying vec2 coords;
      uniform sampler2D tDiffuse,tGlow;
      void main() {
        vec4 scene=texture2D(tDiffuse,coords);
        gl_FragColor=vec4(scene.rgb+.46*texture2D(tGlow,coords).rgb,scene.a);
      }
    `}),this.material.depthTest=!1,this.material.depthWrite=!1,this.camera=e,this.sources=t,this.point=new D,this.projected=Array.from({length:t.length+1},()=>new ot),this.mask=new Lt(32,32,{type:Ct,depthBuffer:!1}),this.glow=new Eo(new ye(32,32),.58,.35,.33),this.emission=new ti({uniforms:{tDepth:{value:null},tScene:{value:null},size:{value:new ye},clipPlanes:{value:new ye(e.near,e.far)},points:{value:this.projected},tints:{value:t.map(n=>n.color)}},vertexShader:Iu,fragmentShader:`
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
    `}),this.emission.material.depthTest=!1,this.emission.material.depthWrite=!1,this.emission.uniforms.points.value=this.projected}setSize(e,t){let n=this.resolutionScale??.52,i=Math.max(32,Math.round(e*n)),r=Math.max(32,Math.round(t*n));this.mask.setSize(i,r),this.glow.setSize(i,r),this.emission.uniforms.size.value.set(i,r)}project(e,t,n){let{camera:i,point:r,mask:o}=this,a=-r.copy(e).applyMatrix4(i.matrixWorldInverse).z;if(a<=i.near){n.set(0,0,0,0);return}r.applyMatrix4(i.projectionMatrix);let l=o.height*.5*i.projectionMatrix.elements[5];n.set(r.x*.5+.5,r.y*.5+.5,a,Math.max(.85,l*t/a))}hasVisibleSource(){this.sources.forEach(({position:t,radius:n},i)=>this.project(t,n,this.projected[i]));let e=this.projected.at(-1);return this.visor?this.project(this.visor,.095,e):e.set(0,0,0,0),this.projected.some(({x:t,y:n,w:i})=>{if(!i)return!1;let r=i/this.mask.width,o=i/this.mask.height;return t>=-r&&t<=1+r&&n>=-o&&n<=1+o})}render(e,t,n){let{emission:i,glow:r,mask:o}=this;i.uniforms.tDepth.value=this.sceneTarget.depthTexture,i.uniforms.tScene.value=this.sceneTarget.texture,i.render(e,o,null),r.render(e,null,o,0,!1),this.uniforms.tGlow.value=o.texture,super.render(e,t,n)}dispose(){this.mask.dispose(),this.glow.dispose(),this.emission.dispose(),super.dispose()}};function Bu(s,e,t,n){let i=new Lt(1,1,{type:Ct,depthTexture:new ai(1,1,zn)}),r=new pc(s,i),o=new bu,a=new Tu(t,n),l=new xc;l._materialEdges.defines.SMAA_THRESHOLD="0.075";let c=new ti({uniforms:{tDiffuse:{value:null},shadowTint:{value:new D(.95,.98,1.04)},highTint:{value:new D(1.03,1,.96)}},vertexShader:Iu,fragmentShader:`
      varying vec2 coords;
      uniform sampler2D tDiffuse;
      uniform vec3 shadowTint,highTint;
      void main() {
        vec4 tex=texture2D(tDiffuse,coords);
        vec3 col=max(vec3(0.0),tex.rgb);
        float luma=dot(col,vec3(.2126,.7152,.0722));
        col*=mix(shadowTint,highTint,smoothstep(.18,.86,luma));
        col=col/(1.0+col*.09);
        gl_FragColor=vec4(max(vec3(0.0),col),tex.a);
      }`}),h=new Ac,u=new mc(e,t),f=new fc,A=[u,o,a,f,l,c,h];r.setPixelRatio(1),r.setSize(32,32);for(let p of A)r.addPass(p);let d=0,g=0;return{prepareNight(){let p=A.map(S=>S.enabled),m=r.renderToScreen,v=s.getRenderTarget();try{r.renderToScreen=!1;for(let S of A)S.enabled=S===a;a.sceneTarget=r.readBuffer,r.render(0)}finally{A.forEach((S,_)=>{S.enabled=p[_]}),r.renderToScreen=m,s.setRenderTarget(v)}},render(p,m,v,S,_,M,E={}){let x=Math.max(32,s.domElement.width),y=Math.max(32,s.domElement.height),B=M?.22:v===3?.52:v===2?.46:.3;if(x!==d||y!==g?(a.resolutionScale=B,d=x,g=y,r.setSize(x,y)):a.resolutionScale!==B&&(a.resolutionScale=B,a.setSize(x,y)),o.enabled=v>=2&&!M,o.enabled&&x*y<=42e5&&E.actor&&!E.still?f.begin(t,E):(f.enabled=!1,f.lastTime=-1/0),o.enabled){let b=o.uniforms.sunScreen.value;if(b.set(0,0,0),E.sun&&E.weather!=="fog"&&(E.day==="dawn"||E.day==="sunset")){let R=E.weather==="clear"?1:E.weather==="overcast"?.5:.38;if(b.copy(E.sun).transformDirection(t.matrixWorldInverse),b.z<-.1){b.applyMatrix4(t.projectionMatrix);let F=Math.max(Math.abs(b.x),Math.abs(b.y));b.set(.5+.5*b.x,.5+.5*b.y,Math.min(1,Math.max(0,(1-F)*8))*R)}else b.z=0}o.uniforms.packDepth.value=f.enabled,o.uniforms.inverseProjection.value.copy(t.projectionMatrixInverse),o.uniforms.projection.value.copy(t.projectionMatrix),o.uniforms.pcUltra.value=v===3,o.uniforms.ssrNight.value=S?1:0,o.uniforms.focalPixels.value=p.focal*y/m}if(c.enabled=!M,c.enabled){let b=E.day==="dawn"||E.day==="sunset";S?(c.uniforms.shadowTint.value.set(.92,.96,1.06),c.uniforms.highTint.value.set(1.01,1.01,1.03)):b?(c.uniforms.shadowTint.value.set(.94,.95,1.05),c.uniforms.highTint.value.set(1.06,1,.93)):(c.uniforms.shadowTint.value.set(.96,.99,1.04),c.uniforms.highTint.value.set(1.03,1.01,.97))}a.visor=_,a.enabled=!!S&&a.hasVisibleSource(),a.sceneTarget=r.readBuffer,a.glow.strength=v===3?.54:v===2?.49:.38;try{r.render()}finally{f.restore(t)}},dispose(){for(let p of A)p.dispose();r.dispose()}}}var Mn=(s,e,t)=>Math.max(e,Math.min(t,s)),iy=(s,e,t)=>s+(e-s)*t,sy=(s,e,t)=>{let n=Mn((t-s)/(e-s),0,1);return n*n*(3-2*n)},Ru={dawn:{sun:[1,.086,-.25],horizon:[.86,.42,.24],zenith:[.042,.15,.36],low:[.19,.24,.4],cloud:[1,.54,.36],glare:[1,.43,.17],fog:12759736,ambient:11453424,ground:7240860,direct:16759934,key:2.62,hemi:1.18,fill:.4,exposure:1.09,disc:3.6,night:0},day:{sun:[-.48,.8,-.33],horizon:[.35,.58,.85],zenith:[.028,.175,.48],low:[.21,.33,.47],cloud:[.97,1.02,1.08],glare:[.72,.5,.31],fog:10864350,ambient:12639999,ground:7637667,direct:16773596,key:3.22,hemi:1.48,fill:.33,exposure:1.03,disc:5.2,night:0},sunset:{sun:[1,.078,.28],horizon:[.94,.33,.18],zenith:[.055,.1,.31],low:[.22,.19,.3],cloud:[1,.5,.34],glare:[1,.33,.14],fog:13084592,ambient:10400482,ground:7499402,direct:16753508,key:2.9,hemi:1.08,fill:.42,exposure:1.14,disc:4.3,night:0},night:{sun:[1,.076,-.19],horizon:[.018,.042,.096],zenith:[.002,.008,.034],low:[.009,.018,.041],cloud:[.022,.042,.085],glare:[.048,.082,.16],fog:1847117,ambient:10402022,ground:4479093,direct:11848703,key:.58,hemi:.56,fill:.26,exposure:1.16,disc:1.42,night:1}},Du={clear:{cover:.16,fog:.00113,haze:0,key:1,diffuse:0},overcast:{cover:.84,fog:.00182,haze:.24,key:.42,diffuse:.3},snow:{cover:.92,fog:.0052,haze:.61,key:.32,diffuse:.33},fog:{cover:.72,fog:.0145,haze:.81,key:.35,diffuse:.24}};function ry(){let e=new Uint8Array(16384);for(let n=0;n<64;n++)for(let i=0;i<64;i++){let r=Math.hypot(i-31.5,n-31.5)/32,o=(.5*Math.exp(-r*r*36)+.32*Math.exp(-r*r*9)+.18*Math.exp(-r*r*2.6))*(1-sy(.52,1,r)),a=(n*64+i)*4;e.set([255,255,255,Math.round(o*255)],a)}let t=new Yn(e,64,64,Kt);return t.minFilter=t.magFilter=yt,t.needsUpdate=!0,t}function zp(s,e,t,n,i,r){let o=new D,a=new D,l=new xe,c=new xe,h="",u=Ru.day,f=Du.clear,A=ry(),d=new $o(1,1,28,1,!1),g=new D(0,1,0),p=new D,m=e.map(({source:_,target:M},E)=>{let x=new qs(E%2?16769729:13821695,0,E<4?85:113,E===0?.52:.6,.73,1.44);x.position.fromArray(_),x.target.position.fromArray(M),x.visible=!1,s.add(x,x.target);let y=new xi(new oi({map:A,color:x.color,transparent:!0,depthWrite:!1,blending:cn,fog:!1}));y.position.fromArray(_),y.scale.set(2.3,2.3,1),y.visible=!1,s.add(y);let B=new xi(new oi({map:A,color:16774633,transparent:!0,depthWrite:!1,blending:cn,toneMapped:!1,fog:!1}));B.position.fromArray(_),B.scale.set(.88,.52,1),B.visible=!1,s.add(B);let b=new dt(d,new ht({transparent:!0,depthWrite:!1,side:bt,forceSinglePass:!0,blending:cn,uniforms:{strength:{value:0},tint:{value:x.color},mist:{value:0},clock:{value:0}},vertexShader:`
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
        }`}));b.visible=!1,s.add(b);let R={position:new D,color:x.color,radius:.45};return{lamp:x,halo:y,bulb:B,beam:b,glow:R}});function v({lamp:_,beam:M,glow:E}){p.subVectors(_.position,_.target.position);let x=Math.min(88,p.length());p.normalize(),E.position.copy(_.position).addScaledVector(p,-.3),M.scale.set(x*.32,x,x*.32),M.quaternion.setFromUnitVectors(g,p),M.position.copy(_.position).addScaledVector(p,-x/2)}m.forEach(v),s.fog=new Ho(10995419,.00113);function S(_,M,E,x,y,B,b,R,F,O=!1){for(let{beam:K}of m)K.material.uniforms.clock.value=y;let I=_.day+"-"+_.weather+"-"+F+"-"+(O?"m":"g");if(I===h&&!u.night)return;let z=I!==h;if(h=I,u=Ru[_.day]||Ru.day,f=Du[_.weather]||Du.clear,u.night){let K=Math.max(0,-b.forward[1]),re=B.quality>0&&(!B.adaptive||B.renderScale>=.72);t.toneMappingExposure=u.exposure*(1-.12*K+.045*+!!R.ceremony);for(let{beam:W,halo:ie,bulb:he,lamp:we}of m){let te=we.position.distanceToSquared(o.fromArray(b.eye)),Ie=4.2+f.haze*6.4;ie.scale.setScalar(Ie*(.62+.38*Math.min(1,Math.sqrt(te)/65))),ie.material.opacity=(.28+f.haze*.29)*Math.min(1,te/105),he.material.opacity=.98,W.visible=re||te<55**2}}if(!z)return;let G=0;for(let K of String(F))G=Math.imul(G,31)+K.charCodeAt(0)>>>0;let U=(G%997/996-.5)*.24;a.fromArray(u.sun).normalize().applyAxisAngle(g,U),t.shadowMap.needsUpdate=!0;let{cover:Z,haze:k,diffuse:Y}=f;for(let K of[n,i]){let re=K.material.uniforms;re.sun.value.copy(a);for(let W of["horizon","zenith","low","cloud","glare"])re[W].value.fromArray(u[W]);re.cover.value=Z,re.night.value=u.night,re.disc.value=u.disc*(1-Z*.81)}u.night||(t.toneMappingExposure=u.exposure),M.color.set(u.direct),M.intensity=u.key*f.key;let H=M.shadow.mapSize.x>=4096;M.shadow.intensity=iy(H?.95:.92,.48,Z),M.shadow.normalBias=u.night?H?.026:.034:H?.016:.022,M.shadow.radius=(H?.92:1.25)+Z*(H?1.9:2.4),E.color.set(u.ambient),E.groundColor.set(u.ground).lerp(E.color,u.night?.13:.24),E.intensity=u.hemi+Y,x.intensity=u.fill+Y*.19,c.set(u.fog),l.set(u.night?3491681:12767451),s.fog.color.copy(c).lerp(l,O?Math.min(k,.35):k),s.fog.density=O?Math.min(f.fog,.00145):f.fog;for(let K=0;K<m.length;K++){let{lamp:re,halo:W,bulb:ie,beam:he}=m[K];re.visible=W.visible=ie.visible=u.night===1,u.night||(he.visible=!1),re.intensity=K===0?475:K<4?600:K<6?970:1310,he.material.uniforms.mist.value=k,he.material.uniforms.strength.value=(H?.078:.056)+k*(H?.34:.28)}r(_.day,Z)}return{apply:S,sun:a,bloomSources:m.map(_=>_.glow),withFloodlights(_,M){let E=m.map(({lamp:x})=>x.visible);try{for(let{lamp:x}of m)x.visible=_;return M()}finally{m.forEach(({lamp:x},y)=>{x.visible=E[y]})}},setLamps(_){for(let[M,{source:E,target:x}]of _.entries()){let{lamp:y,halo:B,bulb:b}=m[M];y.position.fromArray(E),y.target.position.fromArray(x),B.position.fromArray(E),b.position.fromArray(E),v(m[M])}},get darkness(){return u.night}}}function Bt(s){let e=Math.sin((s+71.2)*78.233)*43758.5453;return e-Math.floor(e)}function oy(s){return`
  varying float visibleAmount;
  varying vec2 grainAxis;
  varying float resolved;
  uniform vec3 tint;
  ${s?"varying float illuminated,stretch;":"varying float glint;"}
  void main() {
    vec2 p=(gl_PointCoord-.5)*2.0;
    float rad=dot(p,p);
    vec2 q=vec2(dot(p,grainAxis),dot(p,vec2(-grainAxis.y,grainAxis.x)));
    ${s?`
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
    ${s?"vec3 col=mix(tint,vec3(1.16,1.15,1.13),illuminated*.65);":"vec3 col=mix(tint*.90,tint*1.24,core*(.45+.55*glint));"}
    gl_FragColor=vec4(col,a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`}function ay(s){let t=new Float32Array(6600),n=new Float32Array(1100*2);for(let d=0;d<1100;d++){let g=Bt(d*3),p=Bt(d*3+1),m=Bt(d*3+2),v=d*6;t[v]=g,t[v+1]=p,t[v+2]=m,t[v+3]=g,t[v+4]=p,t[v+5]=m,n[d*2]=0,n[d*2+1]=1}let i=new nt;i.setAttribute("position",new Ke(t,3)),i.setAttribute("end",new Ke(n,1));let r=s.map(()=>new D),o=s.map(()=>new D),a={clock:{value:new ot},origin:{value:new D},relFlow:{value:new D},tint:{value:new xe(15398655)},lights:{value:r},directions:{value:o},dark:{value:0}};function l(d){d.forEach(({source:g,target:p},m)=>{r[m].fromArray(g),o[m].fromArray(p).sub(r[m]).normalize()})}l(s);let c=new ht({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`
      attribute float end;
      uniform vec4 clock;
      uniform vec3 origin,relFlow;
      uniform vec3 lights[${s.length}],directions[${s.length}];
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
          for(int i=0;i<${s.length};i++){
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
      }`}),h=new Hi(i,c);h.frustumCulled=!1,h.visible=!1;let u=null,f=null,A=new D;return a.clock.value.set(0,0,0,0),{object:h,setLamps:l,update(d,g,p,m,v,S){if(h.visible=p.weather==="snow",!h.visible)return;let _=p.quality>=2?1100:p.quality===1?620:280,M=u===null||p.still?0:Mn(m-u,-.12,.12);if(u=m,f&&M>.001){let b=d.eye[0]-f[0],R=d.eye[1]-f[1],F=d.eye[2]-f[2];if(Math.hypot(b,R,F)<8){let O=Mn(b/M,-45,45),I=Mn(R/M,-35,35),z=Mn(F/M,-35,35);A.lerp(new D(O,I,z),Math.min(1,M*10))}else A.set(0,0,0)}else f||(f=[...d.eye]);f[0]=d.eye[0],f[1]=d.eye[1],f[2]=d.eye[2];let E=a.clock.value;E.x+=M,E.y+=(g.wind??0)*M,E.z=d.focal*v,E.w+=(g.windSide??0)*M;let x=-(g.wind??0)-A.x,y=-A.y,B=(g.windSide??0)-A.z;a.relFlow.value.set(x,y,B),i.setDrawRange(0,Math.round(_*(p.renderScale??1)*(p.snowfall??1))*2),a.origin.value.fromArray(d.eye),a.tint.value.set(S?13033463:15923199),a.dark.value=S}}}function ly(s){let t=new Float32Array(1152),n=new Float32Array(384*3);for(let h=0;h<384;h++)for(let u=0;u<3;u++)t[h*3+u]=Bt(h*7+u),n[h*3+u]=Bt(h*7+u+3);let i=new nt;i.setAttribute("position",new Ke(t,3)),i.setAttribute("shape",new Ke(n,3));let r=[new ot,new ot],o=new Float32Array(25),a={focal:{value:800},tint:{value:new xe(15463423)},blade:{value:r},eventTime:{value:0},mode:{value:0},strength:{value:0},speed:{value:0},lateral:{value:0},fan:{value:0},softSnow:{value:0},freshSnow:{value:0},telemark:{value:!1},wind:{value:new D},floorStart:{value:0},floorStep:{value:1},heights:{value:o}},l=new ht({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`,fragmentShader:oy(!1)}),c=new _n(i,l);return c.frustumCulled=!1,c.visible=!1,{object:c,update(h,u,f,A,d,{age:g,impact:p,skid:m,fall:v,landingPaths:S,release:_},M){let E=m>.035,x=u.tick-u.flightStart,y=u.state==="flight"&&x>=0&&x<.42;if(c.visible=E||p>0||y,!c.visible)return;let B=!E&&!y&&!v,b=f.quality>=2?384:f.quality===1?210:90,{soft:R,fresh:F}=f.snow,O=.62+.17*R+.21*F,I=y?.25:B?.58*O:O;a.softSnow.value=R,a.freshSnow.value=F,i.setDrawRange(0,Math.ceil(b*I*(f.renderScale??1)*.5)*2),a.eventTime.value=y?x:E?u.tick:g,a.mode.value=y?0:E?2:v?3:1,a.strength.value=y?_??0:E?m:p,a.speed.value=E?u.v:u.touchdownSpeed??u.v,a.lateral.value=u.touchdownVZ??0,a.fan.value=u.runout?.plow?0:-Math.sign(u.yaw||0),a.telemark.value=u.landing==="Telemark",a.wind.value.set(-(u.wind??0),0,u.windSide??0);let z=E?u.x:u.touchdownX??u.x,G=E?u.z:u.touchdownZ??u.z,U=E?u.yaw||0:u.touchdownYaw||0;for(let k=0;k<2;k++){let Y=k*2-1,H=E?M?.[k]:S?.[k];y?r[k].set(0,Y*.27,1,0):H?r[k].set(H.x,H.z,H.dx??Math.cos(H.angle),H.dz??Math.sin(H.angle)):r[k].set(z-Y*.29*Math.sin(U),G+Y*.29*Math.cos(U),Math.cos(U),Math.sin(U))}if(!y){let k=Math.floor(z)-(E?20:5),Y=E?1:1.5;for(let H=0;H<o.length;H++)o[H]=s(k+H*Y);a.floorStep.value=Y,a.floorStart.value=k}a.focal.value=h.focal*A;let Z=f.time==="sunset"||f.time==="dawn";a.tint.value.set(d?12178679:Z?16770255:16055039)}}}function cy(){let e=new Float32Array(84);for(let o=0;o<28;o++)e[o*3]=Bt(4109+o*3),e[o*3+1]=Bt(4109+o*3+1),e[o*3+2]=Bt(4109+o*3+2);let t=new nt;t.setAttribute("position",new Ke(new Float32Array(84),3)),t.setAttribute("seed",new Ke(e,3));let n={origin:{value:new D},wind:{value:new D},clock:{value:0},focal:{value:1},opacity:{value:0},tint:{value:new xe(15791871)}},i=new ht({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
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
      }`}),r=new _n(t,i);return r.frustumCulled=!1,r.visible=!1,{object:r,update(o,a,l,c,h,u){let f=(a.state==="waiting"||a.state==="ready")&&!a.ceremony&&!a.stageDeck&&!a.hidden,A=(u?.75:.32)+.35*Mn(l.snowfall??0,0,1);if(r.visible=f&&A>.15&&l.quality>=0,!r.visible)return;let d=l.quality>=2?28:l.quality===1?20:10;t.setDrawRange(0,d),n.origin.value.set(a.x+.16,a.y+1.46,a.z||0),n.wind.value.set(-(a.wind??0)*.35,0,(a.windSide??0)*.35),n.clock.value=c,n.focal.value=o.focal*h,n.opacity.value=Mn(.24*A,0,.35);let g=l.time==="sunset"||l.time==="dawn";n.tint.value.set(u?13163767:g?16771800:15923199)}}}function hy(){let e=new Float32Array(168);for(let o=0;o<56;o++)e[o*3]=Bt(8821+o*3),e[o*3+1]=Bt(8821+o*3+1),e[o*3+2]=Bt(8821+o*3+2);let t=new nt;t.setAttribute("position",new Ke(new Float32Array(168),3)),t.setAttribute("seed",new Ke(e,3));let n={wind:{value:new D},clock:{value:0},focal:{value:1},opacity:{value:0},tint:{value:new xe(16054783)}},i=new ht({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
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
      }`}),r=new _n(t,i);return r.frustumCulled=!1,r.visible=!1,{object:r,update(o,a,l,c,h,u){let f=Math.hypot(a.wind??0,a.windSide??0),A=Mn(l.snowfall??0,0,1),d=Mn((f-.55)/4.2+A*.55,0,1);if(r.visible=d>.05&&!a.hidden,!r.visible)return;let g=l.quality>=2?56:l.quality===1?36:16;t.setDrawRange(0,g),n.wind.value.set(-(a.wind??0),0,a.windSide??0),n.clock.value=c,n.focal.value=o.focal*h,n.opacity.value=.18*d;let p=l.time==="sunset"||l.time==="dawn";n.tint.value.set(u?12112370:p?16770512:16054783)}}}function uy(){let i=new Float32Array(306),r=new Float32Array(306),o=0,a=new nt,l=new Ke(i,3),c=new Ke(r,3);a.setAttribute("position",l),a.setAttribute("meta",c);let h={clock:{value:0},focal:{value:1},intensity:{value:0},wind:{value:new D}},u=new ht({transparent:!0,depthWrite:!1,blending:cn,uniforms:h,vertexShader:`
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
      }`}),f=new _n(a,u);f.frustumCulled=!1,f.visible=!1;function A(d=[]){let g=d.slice(0,6);o=g.length;let p=0;for(let m=0;m<o;m++){let[v,S,_]=g[m],M=Bt(731+m*7);i[p*3]=v,i[p*3+1]=S+1.45,i[p*3+2]=_,r[p*3]=0,r[p*3+1]=M,r[p*3+2]=0,p++;for(let E=0;E<10;E++)i[p*3]=v,i[p*3+1]=S+1.5,i[p*3+2]=_,r[p*3]=(E+1)/10,r[p*3+1]=Bt(911+m*31+E*3),r[p*3+2]=Bt(1201+m*29+E*3),p++;for(let E=0;E<6;E++)i[p*3]=v,i[p*3+1]=S+1.52,i[p*3+2]=_,r[p*3]=2+E/6,r[p*3+1]=Bt(1511+m*37+E*5),r[p*3+2]=Bt(1801+m*41+E*5),p++}l.needsUpdate=!0,c.needsUpdate=!0,a.setDrawRange(0,p)}return{object:f,setFlares:A,update(d,g,p,m,v,S){let _=Mn(S??0,0,1),M=p.time==="sunset"||p.time==="dawn"?.38:0,E=Math.max(_,M);f.visible=o>0&&E>.05&&p.quality>=0,f.visible&&(h.clock.value=m,h.focal.value=d.focal*v,h.intensity.value=E,h.wind.value.set(-(g.wind??0)*.45,0,(g.windSide??0)*.45))}}}function fy(){let e=new Float32Array(144),t=new Float32Array(144),n=0,i=new nt,r=new Ke(e,3),o=new Ke(t,3);i.setAttribute("position",r),i.setAttribute("meta",o);let a={clock:{value:0},focal:{value:1},intensity:{value:0},cheer:{value:0}},l=new ht({transparent:!0,depthWrite:!1,blending:cn,uniforms:a,vertexShader:`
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
      }`}),c=new _n(i,l);c.frustumCulled=!1,c.visible=!1;function h(u=[]){let f=u.slice(0,48);n=f.length;for(let A=0;A<n;A++){let[d,g,p]=f[A];e[A*3]=d,e[A*3+1]=g+1.35,e[A*3+2]=p,t[A*3]=Bt(2113+A*5),t[A*3+1]=.45+.9*Bt(3109+A*7),t[A*3+2]=Bt(4211+A*3)}r.needsUpdate=!0,o.needsUpdate=!0,i.setDrawRange(0,n)}return{object:c,setFlashes:h,update(u,f,A,d,g,p=0){let m=Mn(g??0,0,1);if(c.visible=n>0&&m>.1&&f.quality>=0,!c.visible)return;let v=f.quality>=2?n:f.quality===1?Math.min(n,32):Math.min(n,18);i.setDrawRange(0,v),a.clock.value=A,a.focal.value=u.focal*d,a.intensity.value=m,a.cheer.value=Mn(p,0,1)}}}function dy(){let e=new Float32Array(120);for(let o=0;o<40;o++)e[o*3]=Bt(6619+o*3),e[o*3+1]=Bt(6619+o*3+1),e[o*3+2]=Bt(6619+o*3+2);let t=new nt;t.setAttribute("position",new Ke(new Float32Array(120),3)),t.setAttribute("seed",new Ke(e,3));let n={origin:{value:new D},back:{value:new D(-1,0,0)},wind:{value:new D},clock:{value:0},focal:{value:1},opacity:{value:0},tint:{value:new xe(16054783)}},i=new ht({transparent:!0,depthWrite:!1,uniforms:n,vertexShader:`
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
      }`}),r=new _n(t,i);return r.frustumCulled=!1,r.visible=!1,{object:r,update(o,a,l,c,h,u){let f=a.v??0,A=a.state==="inrun"&&!a.hidden&&f>4;if(r.visible=A&&l.quality>=0,!r.visible)return;let d=l.quality>=2?40:l.quality===1?26:12;t.setDrawRange(0,d);let g=Mn((f-4)/21,0,1),{soft:p=0,fresh:m=0}=l.snow??{},v=a.vx??f,S=a.vy??0,_=Math.max(1,Math.hypot(v,S));n.origin.value.set(a.x,a.y,a.z||0),n.back.value.set(-v/_,-S/_,0),n.wind.value.set(-(a.wind??0)*.35,0,(a.windSide??0)*.35),n.clock.value=c,n.focal.value=o.focal*h,n.opacity.value=g*g*(.14+.1*m+.05*p);let M=l.time==="sunset"||l.time==="dawn";n.tint.value.set(u?12769525:M?16771286:16054783)}}}function py(s){let t=new Float32Array(84);for(let a=0;a<28;a++)t[a*3]=Bt(5209+a*3),t[a*3+1]=Bt(5209+a*3+1),t[a*3+2]=Bt(5209+a*3+2);let n=new nt;n.setAttribute("position",new Ke(new Float32Array(84),3)),n.setAttribute("seed",new Ke(t,3));let i={origin:{value:new D},wind:{value:new D},age:{value:0},strength:{value:0},speed:{value:0},focal:{value:1},tint:{value:new xe(16054783)}},r=new ht({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
      }`}),o=new _n(n,r);return o.frustumCulled=!1,o.visible=!1,{object:o,update(a,l,c,h,u,f){let{age:A=99,impact:d=0,fall:g=!1}=f??{},p=d>.08&&A>=0&&A<1.45&&!l.hidden;if(o.visible=p&&c.quality>=0,!o.visible)return;let m=c.quality>=2?28:c.quality===1?18:10;n.setDrawRange(0,m);let{soft:v=0,fresh:S=0}=c.snow??{},_=l.touchdownX??l.x,M=l.touchdownZ??l.z;i.origin.value.set(_,s(_)+.12,M),i.wind.value.set(-(l.wind??0),0,l.windSide??0),i.age.value=A,i.strength.value=Mn(d*(g?1.35:1)*(.82+.28*S+.18*v),0,1.45),i.speed.value=l.touchdownSpeed??l.v??0,i.focal.value=a.focal*h;let E=c.time==="sunset"||c.time==="dawn";i.tint.value.set(u?12637940:E?16771026:16054783)}}}function Ay(){let e=new Float32Array(84),t=new Float32Array(168),n=new Float32Array(56);for(let l=0;l<28;l++){e[l*3]=Bt(9413+l*3),e[l*3+1]=Bt(9413+l*3+1),e[l*3+2]=Bt(9413+l*3+2);let c=l*6;t[c]=e[l*3],t[c+1]=e[l*3+1],t[c+2]=e[l*3+2],t[c+3]=e[l*3],t[c+4]=e[l*3+1],t[c+5]=e[l*3+2],n[l*2]=0,n[l*2+1]=1}let i=new nt;i.setAttribute("position",new Ke(t,3)),i.setAttribute("end",new Ke(n,1));let r={clock:{value:0},wind:{value:new D},opacity:{value:0},tint:{value:new xe(16054783)}},o=new ht({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`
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
      }`}),a=new Hi(i,o);return a.frustumCulled=!1,a.visible=!1,{object:a,update(l,c,h,u){let f=Math.hypot(l.wind??0,l.windSide??0),A=f>.65&&!l.hidden&&c.quality>=0;if(a.visible=A,!A)return;let d=c.quality>=2?28:c.quality===1?18:10;i.setDrawRange(0,d*2),r.clock.value=h,r.wind.value.set(-(l.wind??0),0,l.windSide??0),r.opacity.value=Mn((f-.65)/3.8,0,1)*.18;let g=c.time==="sunset"||c.time==="dawn";r.tint.value.set(u?12113144:g?16771286:16054783)}}}function my(){let t=new Float32Array(120),n=new Float32Array(80);for(let l=0;l<2;l++)for(let c=0;c<10;c++){let h=l*10+c,u=h*6;t[u]=l*2-1,t[u+1]=c/10,t[u+2]=0,t[u+3]=l*2-1,t[u+4]=(c+1)/10,t[u+5]=0,n[h*4]=l*2-1,n[h*4+1]=c/10,n[h*4+2]=l*2-1,n[h*4+3]=(c+1)/10}let i=new nt;i.setAttribute("position",new Ke(t,3)),i.setAttribute("meta",new Ke(n,2));let r={origin:{value:new D},back:{value:new D(-1,0,0)},across:{value:new D(0,0,1)},clock:{value:0},opacity:{value:0},span:{value:.55},length:{value:2.6},tint:{value:new xe(16054783)}},o=new ht({transparent:!0,depthWrite:!1,uniforms:r,vertexShader:`
      attribute vec2 meta;
      uniform vec3 origin,back,across;
      uniform float clock,opacity,span,length;
      varying float alpha;
      void main(){
        float side=meta.x,u=meta.y;
        float sway=sin(clock*18.0+u*11.0+side*1.7)*.03*u;
        vec3 p=origin+across*(side*(span+u*.18))+back*(.95+u*length)+vec3(0.,-.10+u*.08+sway,0.);
        alpha=(1.-smoothstep(.08,1.,u))*smoothstep(0.,.14,u)*opacity;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        if(alpha<.008)discard;
        gl_FragColor=vec4(tint,alpha);
      }`}),a=new Hi(i,o);return a.frustumCulled=!1,a.visible=!1,{object:a,update(l,c,h,u){let f=l.v??0,A=l.state==="flight"&&!l.hidden&&f>20&&c.quality>=0;if(a.visible=A,!A)return;let d=Mn((f-20)/11,0,1),g=c.weather==="snow"||c.weather==="fog"?1.25:c.weather==="overcast"?.95:.72,p=l.vx??f,m=l.vy??0,v=l.vz??0,S=Math.max(1,Math.hypot(p,m,v)),_=-p/S,M=-m/S,E=-v/S,x=Math.hypot(E,_)||1;r.origin.value.set(l.x,l.y,l.z||0),r.back.value.set(_,M,E),r.across.value.set(-E/x,0,_/x),r.clock.value=h,r.span.value=.52+.16*d,r.length.value=2+2.1*d,r.opacity.value=d*d*.13*g;let y=c.time==="sunset"||c.time==="dawn";r.tint.value.set(u?12901626:y?16771544:16054783)}}}function gy(){let e=new Float32Array(168);for(let o=0;o<56;o++)e[o*3]=Bt(7717+o*3),e[o*3+1]=Bt(7717+o*3+1),e[o*3+2]=Bt(7717+o*3+2);let t=new nt;t.setAttribute("position",new Ke(e,3));let n={origin:{value:new D},clock:{value:0},focal:{value:1},opacity:{value:0},tint:{value:new xe(14478335)}},i=new ht({transparent:!0,depthWrite:!1,blending:cn,uniforms:n,vertexShader:`
      uniform vec3 origin;
      uniform float clock,focal,opacity;
      varying float alpha;
      void main(){
        vec3 volume=vec3(28.,14.,24.);
        vec3 drift=vec3(sin(clock*.28+position.y*19.)*.9,-clock*.18*(.6+position.z),cos(clock*.22+position.x*17.)*.9);
        vec3 p=mod(position*volume+drift-origin+volume*.5,volume)-volume*.5+origin;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float dist=max(1.8,-mv.z);
        float twinkle=pow(.5+.5*sin(clock*3.4+position.x*97.+position.y*61.),6.);
        gl_PointSize=clamp((.025+.035*position.z)*focal/dist,1.5,6.5);
        alpha=opacity*twinkle*(1.-smoothstep(10.,22.,dist))*smoothstep(2.,4.5,dist);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform vec3 tint;
      varying float alpha;
      void main(){
        if(alpha<.01)discard;
        float d=length(gl_PointCoord-.5)*2.;
        if(d>1.)discard;
        gl_FragColor=vec4(tint*(1.-d*d)*alpha,1.);
      }`}),r=new _n(t,i);return r.frustumCulled=!1,r.visible=!1,{object:r,update(o,a,l,c,h,u){let f=u>.5&&l.weather!=="fog"&&!a.hidden&&l.quality>=1;if(r.visible=f,!f)return;let A=l.quality>=2?56:30;t.setDrawRange(0,A),n.origin.value.set(a.x,a.y+1.5,a.z||0),n.clock.value=c,n.focal.value=o.focal*h,n.opacity.value=.46}}}function Vp(s,e,t){let n=ay(t),i=ly(e),r=py(e),o=Ay(),a=my(),l=gy(),c=cy(),h=hy(),u=dy(),f=uy(),A=fy();return s.add(n.object,i.object,r.object,o.object,a.object,l.object,c.object,h.object,u.object,f.object,A.object),{dispose(){for(let{object:d}of[n,i,r,o,a,l,c,h,u,f,A])s.remove(d),d.geometry.dispose(),d.material.dispose()},setLamps:n.setLamps,setFlares:f.setFlares,setFlashes:A.setFlashes,update(d,g,p,m,v,S,_,M,E=0){n.update(d,g,p,m,v,S),i.update(d,g,p,v,S,_,M),r.update(d,g,p,v,S,_),o.update(g,p,m,S),a.update(g,p,m,S),l.update(d,g,p,m,v,S),c.update(d,g,p,m,v,S),h.update(d,g,p,m,v,S),u.update(d,g,p,m,v,S),f.update(d,g,p,m,v,S),A.update(d,p,m,v,S,E)}}}var un={powder:0,packed:1,ice:2,concrete:3,wood:4,steel:5,fabric:6,bark:7,rock:8,wornSnow:9,oak:10};function Hp(s,e,t=0){return Kp(s,e,t,256,Object.keys(un).length)}function Wp(s,e,t){return Kp(s,e,t,1024,4)}function Kp(s,e,t,n,i){let r=n*n;if(s.length!==r*i*4)throw new Error("Nieprawidłowy rozmiar tekstur powierzchni.");let o=new Uint8Array(s.length);for(let c=0;c<i;c++){let h=c*r*4;for(let u=0;u<r;u++)for(let f=0;f<4;f++)o[h+u*4+f]=s[h+f*r+u]*8}let a={value:null};function l(c){let h=Math.min(3,Math.max(0,c)),u=n/[4,2,1,1][h];if(a.value?.image.width===u&&a.value.anisotropy===Math.min(e,[1,4,8,16][h]))return;let f=n/u,A=o;if(f>1){A=new Uint8Array(u*u*i*4);let g=0;for(let p=0;p<i;p++)for(let m=0;m<n;m+=f)for(let v=0;v<n;v+=f){let S=((p*n+m)*n+v)*4;for(let _=0;_<4;_++){let M=0;for(let E=0;E<f;E++)for(let x=0;x<f;x++)M+=o[S+(E*n+x)*4+_];A[g++]=Math.round(M/(f*f))}}}let d=new ms(A,u,u,i);d.wrapS=d.wrapT=Gn,d.generateMipmaps=!0,d.magFilter=yt,d.minFilter=hn,d.anisotropy=Math.min(e,[1,4,8,16][Math.min(3,Math.max(0,c))]),d.needsUpdate=!0,a.value?.dispose(),a.value=d}return l(t),{sample:a,setProfile:l,dispose:()=>a.value.dispose()}}var Pu=`uniform highp sampler2DArray surfaceTiles;
`,Lu=`
  vec3 tileNormal(vec3 p,vec3 n,vec2 dx,vec2 dy,vec2 slopes) {
    vec3 u=cross(dFdy(p),n),v=cross(n,dFdx(p));
    vec3 t=u*dx.x+v*dy.x,b=u*dx.y+v*dy.y;
    float scale=inversesqrt(max(1e-16,max(dot(t,t),dot(b,b))));
    return normalize(n+(t*slopes.x+b*slopes.y)*scale);
  }
  vec2 tileSlope(vec4 tile) {return (tile.rg-vec2(128.0/255.0))*2.0;}
`,xy={powder:{layer:"powder",relief:.59,base:.84,variation:.42,rough:.36,gloss:.2,tracks:0,scale:[.44,.47]},groomed:{layer:"packed",relief:.42,base:.84,variation:.36,rough:.29,gloss:.27,tracks:.82,scale:[.48,.72]},packed:{layer:"packed",relief:.43,base:.66,variation:.35,rough:.3,gloss:.43,tracks:.26,scale:[.36,.51]},ice:{layer:"ice",relief:.16,base:.27,variation:.19,rough:.24,gloss:1.32,tracks:0,scale:[.48,4.4]}};function Xp(s){let t=s.weather==="snow"?Math.max(0,Math.min(1,s.snowfall??1)):0;return{soft:s.weather==="clear"?0:1,fresh:t}}var Ia=`
  vec3 heightNormal(vec3 p,vec3 n,float height) {
    vec3 dx=dFdx(p),dy=dFdy(p);
    vec3 r1=cross(dy,n),r2=cross(n,dx);
    float determinant=dot(dx,r1);
    vec2 gradient=vec2(dFdx(height),dFdy(height));
    return normalize(max(abs(determinant),1e-9)*n-sign(determinant)*(gradient.x*r1+gradient.y*r2));
  }
`;function qp(s,e,t){let{layer:n,relief:i,base:r,variation:o,rough:a,gloss:l,tracks:c,scale:h}=xy[s],u=A=>A.toFixed(3),f=new It({vertexColors:!0,side:bt,roughness:r,envMapIntensity:l});return f.customProgramCacheKey=()=>`podmuch-snow-${s}`,f.onBeforeCompile=A=>{A.uniforms.surfaceTiles=e,A.uniforms.runHistory=t.tracks,A.uniforms.trackSnow=t.trackSnow,A.uniforms.snowScene=t.scene,A.uniforms.snowSurface=t.surface,A.uniforms.snowSun=t.sun,A.uniforms.snowCloud=t.cloud??{value:new ye(0,0)},A.uniforms.snowContact={value:t.contact},A.uniforms.snowSkis={value:t.skis},A.uniforms.snowLanding={value:t.landing},A.vertexShader=`varying float windowSpill; varying vec3 snowPoint;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
snowPoint=position;windowSpill=uv.x;`),A.fragmentShader=Pu+Lu+Ia+`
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
        return .48*exp(-dot(axis,axis*vec2(1.36,64.0)))*(1.0-smoothstep(.025,.20,depth));
      }
    `+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 ground=snowPoint.xz;
      vec2 snowUv=ground*vec2(${u(h[0])},${u(h[1])});
      float drift=sin(dot(ground,vec2(.39,.54))+.70*sin(ground.x*.19));
      float wind=sin(dot(ground,vec2(.13,-.21)))*cos(dot(ground,vec2(.32,.19)));
      // Stochastic rotated dual-tap breaks tile repetition across large slopes.
      vec2 rotUv=vec2(snowUv.x*.866-snowUv.y*.500,snowUv.x*.500+snowUv.y*.866)*1.17+vec2(.37,.71);
      vec4 grain=texture(surfaceTiles,vec3(snowUv+vec2(drift,wind)*${s==="ice"?".009":".058"},${un[n]}.0));
      ${s==="groomed"||s==="powder"?`
      if(length(vViewPosition)<95.0) {
        vec4 grainRot=texture(surfaceTiles,vec3(rotUv+vec2(wind,-drift)*.044,${un[n]}.0));
        float stochW=smoothstep(-.62,.62,sin(ground.x*.11+ground.y*.09)*cos(ground.y*.13-ground.x*.07));
        grain=mix(grain,grainRot,stochW*.52);
      }
      // A second grain scale breaks up the repeating tile. Mipmaps average it at distance.
      vec4 crystals=texture(surfaceTiles,vec3(snowUv.yx*3.71+vec2(.27,.63),${un.powder}.0));
      float loose=smoothstep(-.70,.82,wind+.25*drift)*${s==="groomed"?".25":".58"};
      ${s==="groomed"?`
      // Add rounded drifts at a larger scale and blend in the grain of fresh snow.
      vec4 powder=texture(surfaceTiles,vec3(snowUv*.61+vec2(.09*wind,.07*drift),${un.powder}.0));
      float freshCover=snowSurface.y*(.83+.17*wind);
      loose+=snowSurface.x*.21+freshCover*.24;
      grain=mix(grain,powder,snowSurface.x*.28+freshCover*.48);
      `:""}
      grain.rg=mix(grain.rg,crystals.gr,loose);
      grain.ba=mix(grain.ba,crystals.ba,loose);
      `:""}
      ${s==="groomed"?`
      // The end of the landing slope moves with the hill's longitudinal scale.
      float runout=smoothstep(144.0,192.0,ground.x/snowScene.x);
      float wear=runout*(.36+.19*wind+.12*drift);
      vec2 scuffUv=ground*vec2(.34,.48)+vec2(.09*wind,.05*drift);
      vec4 scuff=texture(surfaceTiles,vec3(scuffUv,${un.wornSnow}.0));
      // Crushed, irregular plough ridges outside the polished ski paths.
      float ruts=ground.y*8.6+ground.x*.43+wind*1.6+drift*2.1;
      float plough=runout*(1.-smoothstep(.42,2.1,fwidth(ruts)))*smoothstep(.42,.91,scuff.a);
      grain=mix(grain,scuff,clamp(wear+.35*plough,0.,.86)*(1.-.86*freshCover));
      grain.g+=.09*plough*cos(ruts);
      diffuseColor.rgb*=1.+plough*(.066*sin(ruts)-.035);
      `:""}
      float ridges=ground.y*${s==="groomed"?"66.0":"38.5"}+.56*sin(ground.x*.92)+.36*sin(ground.x*.43+ground.y*3.2);
      float remaining=1.0-smoothstep(.38,2.1,fwidth(ridges));
      float compact=(1.0-smoothstep(1.8,7.2,abs(ground.y+.61*drift)))*.46;
      float groom=${u(c)}*remaining*mix(.36,.93,smoothstep(-.83,.78,wind+.19*drift))*(1.0-compact);
      ${s==="groomed"?"groom*=(1.0-.85*runout)*(1.-.66*snowSurface.x)*(1.-freshCover);":""}
      float track=0.0,bank=0.0;
      ${s==="groomed"||s==="packed"?`
        vec2 stamp=vec2(ground.x/(240.0*snowScene.x),.5+ground.y/16.0);
        // 2-step Parallax Occlusion Mapping (POM) near the camera keeps optical depth at half the bandwidth cost.
        float pomFade=1.0-smoothstep(10.,28.,length(vViewPosition));
        if(pomFade>.02&&stamp.x>=0.&&stamp.x<=1.&&stamp.y>=0.&&stamp.y<=1.) {
          vec3 vObj=normalize(cameraPosition-snowPoint);
          vec2 pStep=vec2(vObj.x/(240.0*snowScene.x),vObj.z/16.0)*(.018+.024*snowSurface.y)*pomFade/max(.22,abs(vObj.y));
          float depth=0.0,hSample=0.0;
          for(int k=0;k<2;k++){
            hSample=texture2D(runHistory,stamp-pStep*float(k)*1.6).r;
            if(hSample>depth) depth=mix(depth,hSample,.6);
          }
          stamp-=pStep*(depth*2.2);
        }
        track=texture2D(runHistory,stamp).r;
        vec2 side=vec2(0.,1./512.);
        bank=texture2D(runHistory,stamp+side).r-texture2D(runHistory,stamp-side).r;
        groom*=1.-track;
        // Polished track centers and displaced snow along each edge.
        float lip=max(0.,abs(bank)-.28*track);
        diffuseColor.rgb*=1.-vec3(.17,.135,.10)*track+(.035+.064*snowSurface.y)*lip;
      `:""}
      float grooves=sin(ridges)*groom;
      ${s==="ice"?`
      float polish=1.0-smoothstep(.018,.049,abs(abs(ground.y+.005)-.27));
      // Longitudinal anisotropic micro-scratches from ski edges in the ice groove.
      float scratchCoord=ground.y*420.0+sin(ground.x*1.4)*2.8;
      float scratchFade=1.0-smoothstep(.45,2.4,fwidth(scratchCoord));
      float scratches=sin(scratchCoord)*cos(ground.y*173.0-ground.x*.35)*scratchFade*polish;
      diffuseColor.rgb*=mix(vec3(.79,.88,.94),vec3(.94,1.01,1.04),polish)*(1.0+.045*scratches);
      // More fresh snow sticks to the lips of the groove than the ski contact patch.
      float dust=trackSnow*(1.-.73*polish)*(.6+.4*smoothstep(.15,.83,grain.a+.24*wind));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.925,.975),dust);
      `:""}
      diffuseColor.rgb*=1.0+${u(o)}*(grain.a-.50)+.033*drift+.023*wind-.033*grooves;
      ${s==="groomed"?`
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
      ${s==="groomed"?"roughnessFactor=clamp(roughnessFactor-.11*(1.-snowSurface.x)+.08*freshCover,.28,.99);":""}
      ${s==="ice"?"roughnessFactor=clamp(mix(mix(.44,roughnessFactor*.58,polish)-.055*scratches,.81,dust),.10,.95);":""}
    `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec2 slopes=tileSlope(grain)*${u(i)};
      slopes.y+=cos(ridges)*groom*.135;
      ${s==="groomed"||s==="packed"?`
      // The height gradient follows both axes, including sideways braking marks.
      float compression=(.004+.006*snowSurface.x+.010*snowSurface.y);
      float trackHeight=compression*(lip*.65-track);
      normal=heightNormal(-vViewPosition,normal,trackHeight);
      `:""}
      normal=tileNormal(-vViewPosition,normal,dFdx(snowUv),dFdy(snowUv),slopes);
    `).replace("#include <aomap_fragment>",`#include <aomap_fragment>
      ${s==="powder"?"totalEmissiveRadiance+=vec3(.84,.38,.115)*windowSpill*snowScene.y;":""}
      ${s==="groomed"||s==="powder"?`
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
        float under=.14*exp(-dot(body,body)*1.35);
        contactShade-=(max(skiShade(snowSkis[0],snowPoint),skiShade(snowSkis[1],snowPoint))+under)*snowContact.w;
      }
      reflectedLight.indirectDiffuse*=contactShade;
      reflectedLight.directDiffuse*=mix(1.0,contactShade,.68);
    `)},f}function Yp(s,e,t){let n=document.createElement("canvas");n.width=1024,n.height=1024;let i=n.getContext("2d");i.fillStyle="white";function r(a,l,c){i.save(),i.translate(512,l*256+128);let h=Math.min(750/a.width,188/a.height);i.scale(h,h),i.translate(-a.width/2,-a.height/2),c(),i.restore()}r(s,0,()=>{i.beginPath();for(let a of s.triangles){let[l,c,h]=a.map(u=>s.points[u]);i.moveTo(...l),i.lineTo(...c),i.lineTo(...h),i.closePath()}i.fill("evenodd")}),r(e,1,()=>{for(let[a,l,c,h]of e.rectangles)i.fillRect(a,l,c-a,h-l)}),i.font="italic 900 138px sans-serif",i.textAlign="center",i.fillText("SKOKI 2027",512,690,816);for(let a=0;a<4;a++){let l=260+a*138;i.beginPath(),i.moveTo(l,808),i.lineTo(l+82,808),i.lineTo(l+162,896),i.lineTo(l+82,984),i.lineTo(l,984),i.lineTo(l+80,896),i.fill()}let o=new $t(n);return o.flipY=!1,o.anisotropy=Math.min(t,8),o}function Jp(s,e,t){let n=new It({vertexColors:!0,side:bt,envMapIntensity:.74});n.customProgramCacheKey=()=>"venue-panels";let i=`varying vec3 venuePosition,venueFace; varying vec2 panelUV; varying float finishId;
`;return n.onBeforeCompile=r=>{r.uniforms.venueTiles=s,r.uniforms.boardPrints={value:e},r.uniforms.venueWeather=t,r.vertexShader=`attribute float surfaceKind;
`+i+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      venuePosition=position;
      venueFace=abs(normal);
      panelUV=uv;
      finishId=surfaceKind-10.0;`),r.fragmentShader=i+Lu+Ia+`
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
    `)},n}function Fu(s){let e=new It({vertexColors:!0,side:bt,roughness:.78,envMapIntensity:.43});return e.customProgramCacheKey=()=>"podmuch-arena-surfaces",e.onBeforeCompile=t=>{t.uniforms.surfaceTiles=s,t.vertexShader=`attribute float surfaceKind;
      varying vec3 arenaPoint,arenaNormal;
      varying float arenaKind;
    `+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
arenaPoint=position;arenaNormal=normal;arenaKind=surfaceKind;`),t.fragmentShader=Pu+Lu+`varying vec3 arenaPoint,arenaNormal;
      varying float arenaKind;
      ${Ia}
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
        layer=${un.concrete}.0;tiling=vec2(.73);tone=.62;relief=.56;
        float stain=sin(dot(p,vec3(.56,.40,.44)))*cos(dot(p,vec3(.82,.24,-.78)));
        diffuseColor.rgb*=1.0+.14*stain;
        arenaRoughness=.87;
      } else if(arenaKind>1.5 && arenaKind<2.5) {
        layer=${un.wood}.0;tiling=vec2(.66,1.08);tone=.86;relief=.45;
        arenaRoughness=.75;
      } else if(arenaKind>2.5 && arenaKind<3.5) {
        layer=${un.steel}.0;tiling=vec2(1.13,.91);tone=.32;relief=.25;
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
        layer=${un.bark}.0;tiling=vec2(1.6,.72);tone=1.05;relief=.72;
        arenaRoughness=.90;
      } else if(arenaKind>8.5) {
        layer=${un.oak}.0;tiling=vec2(.32,.68);tone=.94;relief=.62;
        arenaRoughness=.76;
        fineDetail=1.0-smoothstep(56.0,155.0,length(vViewPosition));
      } else if(arenaKind>6.5) {
        layer=${un.fabric}.0;tiling=vec2(5.5,6.6);tone=.60;relief=.44;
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
        normal=tileNormal(-vViewPosition,normal,arenaDx,arenaDy,arenaSlopes);`)},e}function Zp(s,e,t){let n=new It({map:e,vertexColors:!0,side:bt,roughness:1,envMapIntensity:.15});return n.customProgramCacheKey=()=>"podmuch-distant-mountains",n.onBeforeCompile=i=>{i.uniforms.surfaceTiles=s,i.uniforms.mtnCloud=t?.cloud??{value:new ye(0,0)},i.uniforms.mtnScene=t?.scene??{value:new ye(1,0)},i.vertexShader=`varying vec3 mountainPoint,mountainNormal;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
mountainPoint=position;mountainNormal=normal;`),i.fragmentShader=Pu+`varying vec3 mountainPoint,mountainNormal;
uniform vec2 mtnCloud,mtnScene;
`+i.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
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
        // Triplanar 3-tap rock only on steep, elevated cliffs; flat/low slopes use a single tap.
        vec4 rock;
        if(grade>.12&&p.y>-45.0) {
          vec3 triW=pow(abs(normalize(mountainNormal))+vec3(.001),vec3(3.5));
          triW/=max(.001,triW.x+triW.y+triW.z);
          vec4 rockX=texture(surfaceTiles,vec3(p.zy*.0085,${un.rock}.0));
          vec4 rockY=texture(surfaceTiles,vec3(p.xz*.0075,${un.rock}.0));
          vec4 rockZ=texture(surfaceTiles,vec3(p.xy*.0085,${un.rock}.0));
          rock=rockX*triW.x+rockY*triW.y+rockZ*triW.z;
        } else {
          rock=texture(surfaceTiles,vec3(p.xz*.0075,${un.rock}.0));
        }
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
      `).replace("#include <map_fragment>","")},n}function Nu(s,e,t,n,i){let r=s==="venue",o=r?4:11,a=window.SkokiAssets,l=r?1024:256;function c(m,v){let S=Math.min(2,Math.max(0,v)),_=l/[4,2,1][S];if(m.byteLength!==_*_*o*4)throw new Error("Niekompletna tekstura "+s);let M=new ms(new Uint8Array(m),_,_,o);return M.generateMipmaps=!0,M}function h(m,v){return m.wrapS=m.wrapT=Gn,m.magFilter=yt,m.minFilter=hn,m.anisotropy=Math.min(n,[1,4,8,16][Math.min(3,Math.max(0,v))]),m.needsUpdate=!0,m}let u=h(c(e,0),0),f={value:u},A=0,d=!1;async function g(m){let v=Math.min(2,Math.max(0,m));if(r&&v===2)try{let S=await window.PodmuchGraphics.compressedVenue(t,a);if(S)return S}catch(S){console.warn("KTX2: używam tekstur RGBA",S)}return c(await window.SkokiBoot.unpack(a[s][v]),v)}async function p(m){let v=++A;try{let S=m?h(await g(m),m):u;if(d||v!==A){S!==u&&S.dispose();return}let _=f.value;f.value=S,_!==u&&_.dispose(),_!==S&&i()}catch(S){console.warn("Pozostaje bieżąca jakość tekstur",S)}}return{sample:f,setProfile:p,dispose(){d=!0,f.value!==u&&f.value.dispose(),u.dispose()}}}var fi=(s,e,t)=>Math.max(e,Math.min(t,s)),vy=new D(-.48,.82,-.33).normalize();function jp(s,e,t,n,i,r,o=0){return n.subVectors(e,s).normalize(),i.set(-Math.sin(o),0,Math.cos(o)),i.addScaledVector(n,-i.dot(n)).normalize(),t.crossVectors(n,i).normalize(),r.makeBasis(t,n,i)}var _y=`varying vec3 podmuchRest;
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
  }`;function yy(){if(typeof document>"u")return null;let s=document.createElement("canvas");s.width=s.height=1024;let e=s.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.fillStyle="#fff";function t(i,r,o,a,l,c){e.save(),e.font="900 260px Arial, sans-serif";let h=e.measureText(i),u=h.actualBoundingBoxAscent+h.actualBoundingBoxDescent;e.translate(r,o+l),e.transform(1,0,-c,1,0,0),e.scale((a-l*c)/(h.actualBoundingBoxLeft+h.actualBoundingBoxRight),l/u),e.fillText(i,h.actualBoundingBoxLeft,-h.actualBoundingBoxDescent),e.restore()}for(let i=0;i<10;i++)t(String(i),i%4*256+(i===1?52:15),Math.floor(i/4)*256+16,i===1?155:226,224,.104);t("SKOKI",24,794,564,204,.14),t("2027",628,794,369,204,.14);let n=new $t(s);return n.flipY=!1,n.anisotropy=4,n}var Sy={bib:`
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
    diffuseColor.rgb=mix(diffuseColor.rgb,podmuchBoots*skin,podmuchBootTint*.78);`},My=`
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
`;function Ey(s,e){let t=s.name,n=s.userData.channel;if(["suit","legs","gloves","boots","helmet","trim"].includes(n)){n==="helmet"&&(s.envMapIntensity=1.12),s.color=e[n==="trim"?"suit":n];return}let i=n==="bib"||n==="lens"?n:t==="Rękawice"?"glove":t==="Plastron"?"bib":t.startsWith("Kombinezon")?"cloth":t.startsWith("Kask")?"shell":t==="Carbon Pro · szyba"?"lens":t.startsWith("Twarz")?"skin":t==="TAHTO · Skan buta Ahonena"?"boots":null;i&&(i==="shell"?(s.envMapIntensity=1.12,s.clearcoat=.62,s.clearcoatRoughness=.18):i==="lens"&&(s.envMapIntensity=1.52,s.roughness=.09,s.clearcoat=.88,s.clearcoatRoughness=.055,s.iridescence=.14,s.iridescenceThicknessMinimum=220,s.iridescenceThicknessMaximum=320),s.customProgramCacheKey=()=>`podmuch-finish-${i}`,s.onBeforeCompile=r=>{i==="bib"&&(r.uniforms.podmuchPrint={value:e.print},r.uniforms.podmuchV27={value:+(n==="bib")}),r.uniforms.podmuchSuit={value:e.suit},r.uniforms.podmuchLegs={value:e.legs},r.uniforms.podmuchHelmet={value:e.helmet},r.uniforms.podmuchBoots={value:e.boots},r.uniforms.podmuchGloves={value:e.gloves},r.uniforms.podmuchLens={value:e.goggles},r.uniforms.podmuchBootTint=e.bootTint,r.uniforms.podmuchFlex={value:e.flex},r.uniforms.podmuchTraits={value:e.traits},r.uniforms.podmuchFlow={value:e.flow},r.uniforms.podmuchDust={value:e.dust},r.uniforms.podmuchBib={value:e.bib},r.uniforms.podmuchTeamLivery=e.team,r.vertexShader=`varying vec3 podmuchRest;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
podmuchRest=position;`),r.fragmentShader=_y+Ia+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float podmuchRelief=0.0,podmuchRoughness=roughness;
        {${Sy[i]}}
      `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=heightNormal(-vViewPosition,normal,podmuchRelief);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=podmuchRoughness;`).replace("#include <aomap_fragment>",i==="cloth"?`#include <aomap_fragment>
        float fabricRim=pow(1.0-max(0.0,dot(normalize(vViewPosition),normal)),2.8);
        vec3 sheenTint=mix(diffuseColor.rgb,vec3(.92,.96,1.0),0.55);
        totalEmissiveRadiance+=sheenTint*fabricRim*(.065+.045*podmuchFlex.z);`:"#include <aomap_fragment>"),i==="lens"&&(r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",My+`
#include <opaque_fragment>`))})}function Cy(s,e){let t=e.getObjectByProperty("isMesh",!0),n=s.getObjectByProperty("isSkinnedMesh",!0),{skeleton:i,bindMatrix:r}=n,{geometry:o,material:a}=t,l=o.getAttribute("position"),c=new Uint16Array(l.count*4),h=new Float32Array(c.length),[u,f,A]=["torso","neck","head"].map(M=>i.bones.findIndex(E=>E.name===M)),d=(M,E,x)=>{let y=fi((x-M)/(E-M),0,1);return y*y*(3-2*y)};for(let M=0;M<l.count;M++){let E=l.getX(M),x=l.getY(M),y=l.getZ(M),B=d(.054,.102,E)*(1-d(1.595,1.644,x)),b=(1-d(1.535,1.581,x))*d(1.448,1.502,x);l.setXYZ(M,E+.004*B+.003*b,x,y*(1+.21*B+b*(.065+.055*(1-d(1.485,1.537,x)))));let R=1-d(1.476,1.515,x),F=d(.064,.112,E)*d(1.548,1.589,x),O=Math.max(d(1.555,1.624,x),F),I=M*4;c[I]=u,c[I+1]=f,c[I+2]=A,h[I]=R,h[I+1]=(1-R)*(1-O),h[I+2]=(1-R)*O}let[g,p,m,v,S]=Array.from({length:5},()=>new Float32Array(l.count*3));for(let M=0;M<l.count;M++){let E=l.getX(M),x=l.getY(M),y=l.getZ(M),B=Math.exp(-(((Math.abs(y)-.024)/.014)**2+((x-1.608)/.015)**2))*d(.092,.123,E),b=d(1.545,1.582,x)*(1-d(1.62,1.659,x))*d(.015,.083,E),R=Math.exp(-(((x-1.636)/.013)**2+(y/.019)**2))*d(.116,.139,E);p[3*M+2]=.17*y*b,m[3*M]=.009*b*d(.104,.126,E),m[3*M+1]=-.009*b*(1-d(1.577,1.612,x)),v[3*M]=.008*R,v[3*M+2]=.17*y*R,S[3*M+1]=-.0037*b*(1-d(1.6,1.611,x))*d(.082,.12,E),g[3*M]=-.0018*B,g[3*M+1]=.0046*B,g[3*M+2]=.0032*Math.sign(y)*B}o.morphTargetsRelative=!0,o.morphAttributes.position=[g,p,m,v,S].map(M=>new Ke(M,3)),o.setAttribute("skinIndex",new Ke(c,4)),o.setAttribute("skinWeight",new Ke(h,4));let _=new Hs(o,a);_.name="FaceScan",_.bind(i,r),s.add(_)}function wy(s,e,t,n){let i=s.getObjectByProperty("isSkinnedMesh",!0);s.traverse(r=>{r.isMesh&&r.name!=="FaceScan"&&r.material.name!=="Pasek kasku"&&(r.userData.variant="classic")});for(let[r,o]of e)for(let[a,l]of[[s,"V27Body"],[t,"V27Shell"],[n,"V27Visor"]]){let c=o.getObjectByName(l);c.traverse(h=>{h.isSkinnedMesh&&h.bind(i.skeleton,i.bindMatrix),h.isMesh&&(h.userData.variant=r)}),a.add(c)}}async function by(s,e,t,n,i,r,o){let a=new cc,[l,c,h,u,f,A,d]=await Promise.all([a.parseAsync(s,""),e?a.parseAsync(e,""):null,t?a.parseAsync(t,""):null,n?a.parseAsync(n,""):null,i?a.parseAsync(i,""):null,r?a.parseAsync(r,""):null,o?a.parseAsync(o,""):null]),g=l.scene;function p(m,v){let S=g.getObjectByName(v);m.position.sub(S.position),S.add(m)}if(c){let m=c.scene.clone();m.scale.z=-1,p(m,"bootL"),p(c.scene,"bootR")}return u&&Cy(g,u.scene),f&&p(f.scene,"head"),h&&p(h.scene,"head"),(A||d)&&wy(g,[["v27",A?.scene],["v28",d?.scene]].filter(([,m])=>m),f.scene,h.scene),tA(g)}function tA(s,e=!1,t=yy()){let n=new Map,i=new D,r=new D,o=new D,a=new D,l=new D,c=new De,h=new De,u=new Set,f=[],A=new Set(["classic"]),d={print:t,suit:new xe("#365b69"),legs:new xe("#1e2e39"),helmet:new xe("#dde8e0"),boots:new xe("#353e48"),gloves:new xe("#192333"),goggles:new xe(.49,.69,.93),bootTint:{value:0},traits:new ye,flex:new D,flow:new ye,dust:new ye,bib:new ye(1,0),team:{value:0}},g=s.getObjectByName("FaceScan"),p=s.getObjectByName("helmet")?.parent,m=s.getObjectByName("goggles")?.parent,v;function S(x){if(!p||!m||p===m)return;let y=x.visorLift||0,B=x.shellCarry||0;if(!y&&!B&&!_.moved)return;_.moved=!!(y||B);let b=n.get("head").object;if(p.position.copy(b.position).negate(),B){let[R,F]=x.joints.handL;i.fromArray(R).lerp(r.fromArray(F),.5),i.x-=.056,i.y-=.036,i.z+=.112,i.applyMatrix4(c.copy(b.matrix).invert()),i.add(b.position).sub(r.set(.031,1.688,0)),p.position.addScaledVector(i,Math.min(1,B*5))}m.position.copy(p.position),m.position.y+=.067*y,m.position.x-=.011*y,v&&(v.visible=B<.01)}let _={moved:e};s.traverse(x=>{if(x.isMesh&&(x.userData.variant&&(f.push(x),A.add(x.userData.variant),x.visible=x.userData.variant==="classic"),e&&(x.material=x.material.clone()),x.material.name==="Pasek kasku"&&(v=x),x.castShadow=!0,x.receiveShadow=!0,x.frustumCulled=!1,u.has(x.material)||(x.material.envMapIntensity=.62,Ey(x.material,d),u.add(x.material))),!x.isBone||!x.userData.restEnd)return;let y=new D().fromArray(x.userData.restEnd),B=jp(x.position,y,o,a,l,new De).transpose();n.set(x.name,{object:x,basis:B,length:x.position.distanceTo(y)}),x.matrixAutoUpdate=!1});function M(x,y,B){return i.fromArray(y).sub(o.fromArray(x)).normalize(),r.fromArray(B).sub(o.fromArray(y)).normalize(),fi((1-i.dot(r))*.85,0,1)}function E(x,y,B=null,b=null){let{origin:R,roll:F,angle:O,joints:I,yaw:z=0}=x,G=A.has(y?.model)?y.model:"classic";if(_.model!==G){for(let te of f)te.visible=te.userData.variant===G;_.model=G}if(g){let te=y?.faceId??0,Ie=g.morphTargetInfluences;Ie[0]=x.smile??0,Ie[1]=te?(te%4-1.5)*.64:0,Ie[2]=te?(Math.floor(te/4)-1.5)*.6:0,Ie[3]=te?Math.sin(2.42*te):0,Ie[4]=x.breath??0,d.traits.set(te?te*7%16/16:.13,y?.beard??(te?[.03,.52,1,1.38][te%4]:1))}s.position.fromArray(R),s.rotation.set(F,-z,O,"YZX");for(let[te,Ie]of[["suit","#365b69"],["legs","#1e2e39"],["helmet","#dde8e0"],["boots","#353e48"],["goggles","#bad9f7"],["gloves","#192333"]]){let Ae=y?.[te]??Ie;Ae!==_[te]&&(te==="goggles"&&Ae===Ie?d.goggles.setRGB(.49,.69,.93):d[te].set(Ae),_[te]=Ae)}d.bootTint.value=+(_.boots!=="#353e48"),d.team.value=y?.livery==="team27"?1:0,d.flow.set(x.fabricPhase??0,x.fabricLoad??0);let U=fi(b?.snowfall??0,0,1),Z=B?.landing==="Upadek"&&(B.state==="outrun"||B.state==="result")&&B.outStart!==void 0,k=Z?Math.max(0,(B.tick??0)-B.outStart):0,Y=Z?fi(k/.45,0,1)*.85:0,H=B&&!B.ceremony&&!B.outfitPreview?U*.22:0,K=B&&!B.ceremony?(b?.time==="night"?.58:b?.time==="dawn"||b?.time==="sunset"?.38:.2)+U*.38:0;d.dust.set(Math.max(Y,H),fi(K,0,.85)),d.bib.set(y?.bibNumber??(d.team.value||G!=="classic"?27:1),y?.yellowBib?1:0);let[re,W]=I.thighL,[ie,he]=I.thighR,[,we]=I.torso;d.flex.set(M(re,W,I.shinL[1]),M(ie,he,I.shinR[1]),.5*(M(W,re,we)+M(he,ie,we)));for(let[te,{object:Ie,basis:Ae,length:Be}]of n){let[je,Qe]=I[te];i.fromArray(je),r.fromArray(Qe);let Ve=fi(i.distanceTo(r)/Be,.52,1.65),Gt=te==="head"?x.headTurn:te==="torso"?x.torsoTurn:0;jp(i,r,o,a,l,c,Gt).multiply(h.makeScale(1,Ve,1)).multiply(Ae).setPosition(i),Ie.matrix.copy(c),Ie.matrixWorldNeedsUpdate=!0}S(x)}return{model:s,bindings:n,update:E,print:t,copy:()=>tA(lc(s),!0,t)}}var nA=new Ks(1600,40,22);function $p(s=!1){let e=new ht({side:mn,depthWrite:!1,fog:!1,uniforms:{panorama:{value:null},skyBlend:{value:0},skyHeading:{value:0},sun:{value:new D},horizon:{value:new D},zenith:{value:new D},low:{value:new D},cloud:{value:new D},glare:{value:new D},cover:{value:0},night:{value:0},disc:{value:0},stadium:{value:s?1:0}},vertexShader:`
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
      }`}),t=new dt(nA,e);return t.renderOrder=-10,t.frustumCulled=!1,t}function Iy(s,e,t){let n=i=>qp(i,s,e);return[Fu(s),n("powder"),n("groomed"),Zp(s,t,e),new It({vertexColors:!0,side:bt,emissive:16757602,emissiveIntensity:.04,roughness:.54}),n("packed"),n("ice")]}var Uu=new Map;function iA(s){return Uu.has(s)||Uu.set(s,new xe(s)),Uu.get(s)}function Ty(s,e,t,n){let i=e[0]-s[0],r=e[1]-s[1],o=e[2]-s[2],a=t[0]-s[0],l=t[1]-s[1],c=t[2]-s[2],h=r*c-o*l,u=o*a-i*c,f=i*l-r*a,A=Math.hypot(h,u,f)||1;return n[0]=h/A,n[1]=u/A,n[2]=f/A,n}function By(s){if(s.list.length!==4||s.normals||s.detail)return null;let[e,t,n,i]=s.list,r=new D(...e),o=new D(...t).sub(r),a=new D(...i).sub(r),l=new D().crossVectors(o,a);return l.lengthSq()<1e-14||Math.abs(o.dot(a))>1e-8||new D(...n).sub(r).sub(o).sub(a).lengthSq()>1e-16?null:new De().makeBasis(o,a,l.normalize()).setPosition(r)}function Ry(s,e){let t=hr(6);t.write([{list:[[0,0,0],[1,0,0],[1,1,0],[0,1,0]],color:16777215}]);let n=new ln(t.geometry,e,s.length);return s.forEach(({matrix:i,color:r},o)=>{n.setMatrixAt(o,i),n.setColorAt(o,iA(r))}),n.computeBoundingSphere(),n}function eA(s,e,t){let n=new vn,i=new De,r=[];for(let u of e)u.boundingSphere||u.computeBoundingSphere(),n.union(u.boundingSphere);n.radius+=t;let o=s.instanceMatrix,a=s.instanceColor,l=o.array.slice(),c=a?.array.slice(),h=new Int32Array(s.count);for(let u=0;u<s.count;u++)h[u]=u,s.getMatrixAt(u,i),r.push(n.clone().applyMatrix4(i));return u=>{let f=s.boundingSphere;if(!u.intersectsSphere(f))return;let A=u.planes.every(p=>p.distanceToPoint(f.center)>=f.radius),d=0,g=1/0;for(let p=0;p<r.length;p++)if(!(!A&&!u.intersectsSphere(r[p]))){if(h[d]!==p){g=Math.min(g,d),h[d]=p;for(let m=0;m<16;m++)o.array[d*16+m]=l[p*16+m];if(a)for(let m=0;m<3;m++)a.array[d*3+m]=c[p*3+m]}d++}s.count=d,g<d&&(o.addUpdateRange(g*16,(d-g)*16),o.needsUpdate=!0,a&&(a.addUpdateRange(g*3,(d-g)*3),a.needsUpdate=!0))}}var sA=7;function Dy(s,e){let t=[];for(let n of s.values()){let a=function(h){let u=Math.fround(h[0]),f=Math.fround(h[1]),A=Math.fround(h[2]),d=u+":"+f+":"+A,g=o.get(d);return g===void 0&&(g=i.length/3,o.set(d,g),i.push(u,f,A)),g},i=[],r=[],o=new Map;for(let{list:h}of n){if(h.length<3)continue;let u=a(h[0]),f=a(h[1]);for(let A=2;A<h.length;A++){let d=a(h[A]);r.push(u,f,d),f=d}}if(!r.length)continue;let l=new nt;l.setAttribute("position",new Ke(new Float32Array(i),3)),l.setIndex(r),l.computeBoundingBox(),l.boundingBox.expandByScalar(.03);let c=new dt(l,e);c.castShadow=!0,c.layers.set(sA),c.matrixAutoUpdate=!1,c.intersectsFrustum=h=>h.intersectsBox(l.boundingBox),t.push(c)}return t}function Py(s){let e=new Jn,t=new De,n=[],i=[],r=[];function o(){for(let a of n)a.visible=!0;n.length=0}return s.onBeforeRender=(a,l,c)=>{n.length&&o(),t.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),e.setFromProjectionMatrix(t,c.coordinateSystem,c.reversedDepth);for(let h of r)h(e);for(let{chunk:h,bounds:u}of i)!h.visible||e.intersectsBox(u)||(h.visible=!1,n.push(h))},s.onAfterRender=o,(a,l,c)=>{o(),i=a,r=l.groups.map(h=>eA(h,l.shapes,.02));for(let h of c.stands)r.push(eA(h,c.shapes,.95))}}function Ly(s){let e=new Map;for(let t of s){if(t.motion||t.fallbackFan||t.legacyTree)continue;let n=t.material===8?8:t.finish>=10?7:fi(t.material,0,6),i=t.list[0][0],r=t.list[0][2],o=i>-265&&i<566&&Math.abs(r)<200&&n!==3;if(n===4){let u=By(t);if(u){let f="lamps:"+o;e.has(f)||e.set(f,{type:n,nearby:o,detail:0,panels:[]}),e.get(f).panels.push({matrix:u,color:t.color});continue}}let a=t.detail||0,l=Math.floor(i/52)+":"+Math.floor(r/62),c=o||a?`${n}:${l}:${a}`:`${n}:distance:${Math.floor(i/230)}:${Math.floor(r/230)}`;e.has(c)||e.set(c,{type:n,nearby:o,detail:a,sector:l,list:[],count:0});let h=e.get(c);h.list.push(t),h.count+=3*(t.list.length-2)}return e.values()}function hr(s,e=!1,t=!1,n=!1){let i=new nt,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new Float32Array(s*3),l=e||n?new Float32Array(s*2):null,c=e||t?new Uint8Array(s):null,h=[["position",r,3],["normal",o,3],["color",a,3]];l&&h.push(["uv",l,2]),c&&h.push(["surfaceKind",c,1]);let u=h.map(([d,g,p])=>{let m=new Ke(g,p);return e&&m.setUsage(ss),i.setAttribute(d,m),m}),f=[0,0,0];function A(d){let g=0;for(let p of d){let{list:m,normals:v,texcoords:S}=p,_=iA(p.color);for(let M=1;M<m.length-1;M++){let E=v?.[0]&&v[M]&&v[M+1]?null:Ty(m[0],m[M],m[M+1],f);for(let x=0;x<3;x++){let y=x===0?0:M+x-1;if(g>=s)throw new Error("Przekroczono bufor geometrii sprzętu.");let B=m[y],b=v?.[y]||E,R=g*3;r[R]=B[0],r[R+1]=B[1],r[R+2]=B[2],o[R]=b[0],o[R+1]=b[1],o[R+2]=b[2],a[g*3]=_.r,a[g*3+1]=_.g,a[g*3+2]=_.b,l&&(l[g*2]=S?.[y][0]??0,l[g*2+1]=S?.[y][1]??0),c&&(c[g]=e&&!t?Math.max(0,p.material-5):p.finish??0),g++}}}if(i.setDrawRange(0,g),e&&g>0)for(let p of u)p.clearUpdateRanges(),p.addUpdateRange(0,g*p.itemSize),p.needsUpdate=!0}return{geometry:i,write:A}}function Fy(s,e){let t=new An({vertexColors:!0,side:bt,roughness:.54,metalness:.1,envMapIntensity:1.05,clearcoat:.92,clearcoatRoughness:.11});return t.onBeforeCompile=n=>{n.uniforms.traceSnow=e,s&&(n.uniforms.skiPrint={value:s}),n.vertexShader=`attribute float surfaceKind;
varying float kitKind;
varying vec2 skiUV;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
kitKind=surfaceKind;skiUV=surfaceKind>4.5?position.xz*vec2(.65,1.3):uv;`),n.fragmentShader=`uniform highp sampler2DArray traceSnow;
`+(s?`uniform sampler2D skiPrint;
`:"")+`varying float kitKind;
varying vec2 skiUV;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        bool trace=kitKind>4.5;
        bool careerPaint=kitKind>3.5&&!trace;
        vec2 skiDx=dFdx(skiUV),skiDy=dFdy(skiUV);
        if(trace) {
          vec4 grain=textureGrad(traceSnow,vec3(skiUV,${un.wornSnow}.0),skiDx,skiDy);
          float lines=sin(skiUV.y*68.0+grain.a*2.0);
          float fade=1.0-smoothstep(.01,.05,abs(skiDx.y)+abs(skiDy.y));
          diffuseColor.rgb*=1.0+.54*(grain.a-.5)+.055*lines*fade;
        }
        float lacquer=careerPaint?1.0:1.0-smoothstep(.2,.6,abs(kitKind-2.0));
        float metalEdge=1.0-smoothstep(.2,.6,abs(kitKind-3.0));
        float bindingMask=1.0-smoothstep(.2,.6,abs(kitKind-1.0));
        ${s?`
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
        float skiScratchCoord=skiUV.y*165.0+sin(skiUV.x*14.0)*.9;
        float skiScratchFade=(1.0-smoothstep(.35,1.8,fwidth(skiScratchCoord)))*lacquer;
        float skiScratch=sin(skiScratchCoord)*cos(skiUV.y*71.0-skiUV.x*4.5)*skiScratchFade;
        material.clearcoatRoughness=clamp(.13+.17*fwidth(skiUV.x)+.045*skiScratch,.09,.42);
      `)},t}function os(s){if(s instanceof ArrayBuffer)return s;let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return kp(t).buffer}function Ny(s,e,t){let n=new Map;for(let c of s){if(!c.motion)continue;let[h,,u]=c.list[0],f=Math.floor(h/36)*2+ +(u>0);n.has(f)||n.set(f,[]),n.get(f).push(c)}let i=new ot,r=Cp(s,e,i),o=Fu(t);o.roughness=.83,o.envMapIntensity=.34;let a=o.onBeforeCompile;o.customProgramCacheKey=()=>"podmuch-flag-and-fans",o.onBeforeCompile=c=>{a(c),c.uniforms.crowdClock={value:i},c.vertexShader=`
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
    `)};let l=[];for(let c of n.values()){let h=c.reduce((p,m)=>p+3*(m.list.length-2),0),u=hr(h,!1,!0);u.write(c);let f=new Float32Array(h*4),A=new Float32Array(h*2),d=0;for(let{list:p,motion:m}of c){let{phase:v,direction:S,fan:_,flag:M}=m;for(let E=1;E<p.length-1;E++)for(let x of[0,E,E+1]){let[y,B,b]=p[x],R=M?fi(((y-M.pole[0])*M.span[0]+(b-M.pole[2])*M.span[1])/M.width,0,1):0,F=_?fi((B-_.y)*1.61,0,1)*_.strength*(_.signal?-1:1):0;f.set([v,F,R,M?1:0],d*4),A.set(S,d*2),d++}}u.geometry.setAttribute("motionData",new Ke(f,4)),u.geometry.setAttribute("motionDirection",new Ke(A,2)),u.geometry.computeBoundingSphere(),u.geometry.boundingSphere.radius+=2;let g=new dt(u.geometry,o);g.matrixAutoUpdate=!1,g.receiveShadow=!0,e.add(g),l.push(g)}return{supporters:r,update(c,h,u,f,A,d){r.update(f,A,d);let g=c.tick-c.outStart,p=c.state==="inrun"?Math.sin(c.tick*5.2)*Math.min(1,c.tick*4)*fi((1.65-c.tick)*3,0,1):c.state==="outrun"&&g>0?Math.sin(g*7.1)*u:0;i.set(h,u,c.wind,p)},dispose(){r.dispose();for(let c of l)e.remove(c),c.geometry.dispose();o.dispose()}}}async function rA({faces:s,asset:e,v27Asset:t,v28Asset:n,bootAsset:i,gogglesAsset:r,faceAsset:o,helmetAsset:a,surfaceAsset:l,skyMaps:c,venueAsset:h,insertArt:u,sponsorArt:f,skiMap:A,mountainDiffuse:d,reference:g,lamps:p,terrain:m,quality:v,refresh:S}){let _=new sc({alpha:!1,antialias:!0,powerPreference:"high-performance"}),M=_.domElement,E=up(_.getContext()),x=fp(M,S);M.setAttribute("aria-hidden","true"),_.outputColorSpace=xt,_.toneMapping=js,_.toneMappingExposure=1.02,_.shadowMap.type=Js;let y=new Wr,B=$p();y.add(B);let b=new qt(55,1,.22,2300),R,F=typeof Image<"u"&&_.extensions.has("EXT_color_buffer_float"),O=new na(13099519,8097700,1.54);y.add(O);let I=new ys(16773081,2.96);I.position.copy(vy).multiplyScalar(124),I.castShadow=!0,I.shadow.camera.layers.enable(sA),I.shadow.normalBias=.022,I.shadow.bias=-9e-5,I.shadow.radius=1.25,I.shadow.intensity=.92,y.add(I,I.target);let z=new ys(10403301,.35);z.position.set(3,3,5),y.add(z);let G=new Ys(16773863,9,4.8),U=Math.max(1,_.capabilities.getMaxAnisotropy()),Z=window.SkokiBoot?Nu("surface",l,_,U,S):Hp(new Uint8Array(os(l)),U,v),k=window.SkokiBoot?Nu("venue",h,_,U,S):Wp(new Uint8Array(os(h)),U,v),Y=Yp(u,f,U),[H,K,re,...W]=await Promise.all([by(os(e),os(i),os(r),os(o),os(a),t&&os(t),n&&os(n)),A?new li().loadAsync(A).catch(()=>null):null,d?new li().loadAsync(d).catch(()=>null):null,...c.map(Ue=>new li().loadAsync(Ue).catch(()=>null))]);for(let Ue of W)Ue&&(Ue.wrapS=Gn);K&&(K.colorSpace=xt,K.anisotropy=Math.min(8,_.capabilities.getMaxAnisotropy())),re&&(re.colorSpace=xt,re.anisotropy=Math.min(4,_.capabilities.getMaxAnisotropy())),y.add(H.model);let ie=[],he=new Wr,we=$p(!0);he.add(we);let te=new xo(_),Ie,Ae=zp(y,p,_,B,we,(Ue,_t)=>{let Te=Ue==="sunset"||Ue==="dawn";for(let At of[B,we]){let Rt=At.material.uniforms;Rt.panorama.value=W[Number(Te)],Rt.skyBlend.value=!Rt.panorama.value||Ue==="night"?0:(1-_t*.91)*(Ue==="dawn"?.59:.88);let fn=Rt.sun.value;Rt.skyHeading.value=(Te?.6:.62)-Math.atan2(fn.z,fn.x)/(Math.PI*2)}let Wt=te.fromScene(he,.016,.1,1900,{size:256});y.environment=Wt.texture,Ie?.dispose(),Ie=Wt}),Be=Vp(y,m,p),je,Qe=[],Ve=[],Gt=[],Qt=new It({side:bt}),Pe=Py(y),qe=yp(y),pt=gp(y),rt=hp(y),Xt=rp(y),Ht=await Mp(y,window.PodmuchFlags);window.SkokiBoot?.progress("Przygotowanie stadionu",89);let Yt=vp(y),N=_p(y,_),sn=new D,Pt=new D,ze=new D(0,1,0),oe=Sp(),vt={trackSnow:{value:0},tracks:{value:oe.texture},surface:{value:new ye},sun:{value:new D(0,1,0)},cloud:{value:new ye},scene:{value:new ye(1,0)},contact:new ot,skis:[new ot,new ot],landing:new ot},Re=Iy(Z.sample,vt,re),ke={value:new ye};Re.push(Jp(k.sample,Y,ke)),Re.push(new It({color:11984879,metalness:.24,roughness:.13,side:bt,transparent:!0,opacity:.32,depthWrite:!1,envMapIntensity:1.55}));let T=dp(Re,vt.scene),w=new D,V=new D(.128,-.007,0);function*le(Ue,_t){T.setWorld(Ue,_t),E.reset(),_.shadowMap.needsUpdate=!0;for(let{chunk:se}of Qe)y.remove(se),se.isInstancedMesh&&se.dispose(),se.geometry.dispose();Qe=[],Ve=[];for(let se of Gt)se.removeFromParent(),se.geometry.dispose();let Te=new Map;je?.dispose(),yield;for(let{type:se,nearby:Ee,detail:de,sector:Se,list:Fe,count:He,panels:Ye}of Ly(Ue)){yield;let Ce;if(Ye)Ce=Ry(Ye,Re[se]);else{let Dt=hr(He,!1,se===0||se===7,se===1||se===3||se===7);Dt.write(Fe),Ce=new dt(Dt.geometry,Re[se])}if(Ce.matrixAutoUpdate=!1,Ee&&(se===0||se===7)&&!de){Te.has(Se)||Te.set(Se,[]);let Dt=Te.get(Se);for(let St of Fe)Dt.push(St)}Ce.receiveShadow=Ee,Ce.geometry.computeBoundingSphere(),y.add(Ce);let it=Ce.isInstancedMesh?Ce:Ce.geometry;it.computeBoundingBox(),Qe.push({chunk:Ce,detail:de,bounds:it.boundingBox.clone().expandByScalar(.03)})}yield,Gt=Dy(Te,Qt),y.add(...Gt),yield,qe.plant(Ue),yield,pt.place(Ue),yield,je=Ny(Ue,y,Z.sample),Pe(Qe,qe,je.supporters),Ae.setLamps(_t),Ve=Qe.filter(se=>se.detail),Be.setLamps(_t);let Wt=[],At=new De,Rt=new D,fn=je?.supporters?.stands??[],C=[],L=[];for(let se of fn){let Ee=se.count??0,de=Math.max(1,Math.floor(Ee/60));for(let Se=0;Se<Ee;Se+=de)se.getMatrixAt(Se,At),Rt.setFromMatrixPosition(At),!(Rt.x<38)&&(Rt.z<0?C:L).push([Rt.x,Rt.y,Rt.z])}for(let se of[C,L])if(se.sort((Ee,de)=>Ee[0]-de[0]),!!se.length)for(let Ee of[.18,.52,.82]){let de=se[Math.min(se.length-1,Math.floor(se.length*Ee))];de&&Wt.push(de)}Be.setFlares?.(Wt);let q=[...C,...L],Q=[],X=Math.max(1,Math.floor(q.length/48));for(let se=0;se<q.length&&Q.length<48;se+=X)Q.push(q[se]);Be.setFlashes?.(Q)}function ne(Ue,_t){for(let Te of le(Ue,_t));}function ae(Ue,_t,Te=()=>!0,Wt=7){return new Promise((At,Rt)=>{let fn=le(Ue,_t),C=()=>{if(!Te()){At(!1);return}let L=performance.now()+Wt;try{for(;;){if(fn.next().done){At(!0);return}if(performance.now()>=L)break}}catch(q){Rt(q);return}setTimeout(C,0)};C()})}ne(s,p);let me=hr(24576,!0),ee=hr(8192,!0),j=new dt(me.geometry,Fy(K,Z.sample));j.castShadow=!0,j.receiveShadow=!0,j.frustumCulled=!1,y.add(j);let fe=hr(16384,!0),P=new dt(fe.geometry,j.material);P.castShadow=!0,P.receiveShadow=!0,P.frustumCulled=!1,y.add(P);let $=[0,7].map(Ue=>{let _t=hr(8192,!0,!0,!0),Te=new dt(_t.geometry,Re[Ue]);return Te.castShadow=!0,Te.receiveShadow=!0,Te.frustumCulled=!1,Te.visible=!1,y.add(Te),{type:Ue,buffer:_t,object:Te}}),J=[],ve=new URLSearchParams(window.location.search).get("perf")==="1",ce=Promise.resolve(),ge=[],Ne=-1/0,et,ue,_e,Ge=0,pe=0,lt=1,$e=-1,Rn=!1;function Rs(Ue,_t,Te){Ue===Ge&&_t===pe&&Te===lt||(Ge=Ue,pe=_t,lt=Te,_.setDrawingBufferSize(Ue,_t,Te))}let ct=_.getContext(),dr=new Uint8Array(4),pr=new Uint8Array(8),di=null,En=null,Ar=!1;function Co(){En&&ct.deleteSync(En),En=null}function Ta(){if(En)return;let Ue=ct.drawingBufferWidth,_t=ct.drawingBufferHeight;if(!(!Ue||!_t)&&(di??(di=ct.createBuffer()),!!di)){ct.bindBuffer(ct.PIXEL_PACK_BUFFER,di);try{ct.bufferData(ct.PIXEL_PACK_BUFFER,pr.byteLength,ct.STREAM_READ),ct.readPixels(Math.floor(Ue*.5),Math.floor(_t*.27),1,1,ct.RGBA,ct.UNSIGNED_BYTE,0),ct.readPixels(Math.floor(Ue*.5),Math.floor(_t*.72),1,1,ct.RGBA,ct.UNSIGNED_BYTE,4),En=ct.fenceSync(ct.SYNC_GPU_COMMANDS_COMPLETE,0)}finally{ct.bindBuffer(ct.PIXEL_PACK_BUFFER,null)}}}function mr(){if(!En)return!1;let Ue=ct.clientWaitSync(En,0,0);if(Ue===ct.TIMEOUT_EXPIRED||(Co(),Ue===ct.WAIT_FAILED))return!1;ct.bindBuffer(ct.PIXEL_PACK_BUFFER,di);try{ct.getBufferSubData(ct.PIXEL_PACK_BUFFER,0,pr)}finally{ct.bindBuffer(ct.PIXEL_PACK_BUFFER,null)}return!pr.some((_t,Te)=>Te%4!==3&&_t!==0)}function wo(){let Ue=ct.drawingBufferWidth,_t=ct.drawingBufferHeight;if(!Ue||!_t||ct.isContextLost())return!1;for(let Te of[.27,.72])if(ct.readPixels(Math.floor(Ue*.5),Math.floor(_t*Te),1,1,ct.RGBA,ct.UNSIGNED_BYTE,dr),dr[0]||dr[1]||dr[2])return!0;return!1}function Ba(Ue,_t,Te,Wt,At,Rt,fn,C){if(!Ge||!pe)return;let L=At.adaptive||ve;($e!==At.quality||L!==Rn)&&E.reset(),Rn=L,x.setEnabled(!!At.webgpu);let q=mr();E.begin(L);try{Ds(Ue,_t,Te,Wt,At,Rt,fn,C)}finally{E.end()}let Q=C.checkScene&&!Ar;if(Q&&(Ar=!0),(Q||q)&&!wo()){if(_.setRenderTarget(null),_.autoClear=!0,_.render(y,b),!wo())throw Error("Pusta klatka WebGL");F=!1,R?.dispose(),R=null}C.checkScene&&!Q&&Ta(),x.draw(Ge,pe)}function Ds(Ue,_t,Te,Wt,At,Rt,fn,C){let L=At.adaptive?E.level:0;L&&(At={...At,renderScale:Math.min(At.renderScale,L===1?.83:.69)}),Ae.apply(Rt,I,O,z,fn,At,Ue,Te,C.hillId,C.view===2),Te.outfitPreview?(G.position.set(Te.x+1.48,Te.y+2.18,Te.z-.73),G.parent||y.add(G)):G.parent&&y.remove(G);let q=Xp(Rt),Q=Rt.weather==="fog"?.8:q.fresh*.62;ke.value.set(Q,q.fresh),oe.update(C,q.fresh),vt.surface.value.set(q.soft,q.fresh),vt.sun.value.copy(Ae.sun),vt.cloud.value.set(At.still?0:fn,B.material.uniforms.cover.value),vt.scene.value.set(C.scale,Ae.darkness),Re[4].emissiveIntensity=Ae.darkness?.78:.025;let{eye:X,aim:se,up:Ee,focal:de,centerX:Se,centerY:Fe}=Ue;b.position.fromArray(X),b.up.fromArray(Ee);let He=Math.min(1,lt,At.renderScale??1)*(At.quality>=2?1:At.quality===1?.74:.46);for(let{chunk:Me,detail:Je}of Ve){let Ft=Me.geometry.boundingSphere,gt=Je*He+Ft.radius,kt=Me.visible?gt+6:gt;Me.visible=b.position.distanceToSquared(Ft.center)<kt*kt}if(b.lookAt(se[0],se[1],se[2]),b.fov=2*Math.atan(pe/(2*de))*180/Math.PI,b.aspect=Ge/pe,b.updateProjectionMatrix(),b.projectionMatrix.elements[8]=1-2*Se/Ge,b.projectionMatrix.elements[9]=2*Fe/pe-1,b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),b.updateMatrixWorld(),B.position.copy(b.position),At.quality!==$e){$e=At.quality,_.shadowMap.enabled=$e>0,_.shadowMap.autoUpdate=!1,_.shadowMap.needsUpdate=!0;let Me=_.capabilities.maxTextureSize||2048,Je=Math.min(Me,$e===3?4096:$e===2?2048:1024);I.shadow.bias=$e===3?-6e-5:-9e-5,I.shadow.normalBias=$e===3?.016:.022,I.shadow.map?.dispose(),I.shadow.map=null,I.shadow.mapSize.set(Je,Je),Z.setProfile($e),k.setProfile($e);for(let Ft of Re)Ft.needsUpdate=!0}let Ye=C.view===2,Ce=C.view===0||C.view===3||C.view===4,it=Te.exitAge!==void 0&&!Te.hidden,Dt=$e===3,St=Ye?(Dt?120:136)*C.scale:it?Dt?20:$e===2?24:32:Ce?Dt?24:$e===2?26:36:Dt?52:$e===2?44:54;if(C.view===6?I.target.position.fromArray(se):it?I.target.position.set(Te.x,Te.y,Te.z):I.target.position.set(Ye?36*C.scale:Te.x+10,Ye?-29*C.height:Te.y-5,Ye?0:Te.z),_.shadowMap.enabled){let Me=performance.now(),Je=Te.state==="flight"||Te.state==="inrun"||Te.state==="outrun"||Te.ceremony||it,Ft=At.adaptive&&At.renderScale<.91,gt=Je?$e>=2?15:Ft||Ye?48:32:Te.outfitPreview?66:140;(Me-Ne>=gt||et!==Rt.day||ue!==C.view)&&(_.shadowMap.needsUpdate=!0),_.shadowMap.needsUpdate&&(Ne=Me,et=Rt.day,ue=C.view),sn.crossVectors(ze,Ae.sun).normalize(),Pt.crossVectors(Ae.sun,sn);let kt=2*St/I.shadow.mapSize.x;for(let Wn of[sn,Pt]){let bo=I.target.position.dot(Wn);I.target.position.addScaledVector(Wn,Math.round(bo/kt)*kt-bo)}Object.assign(I.shadow.camera,{left:-St,right:St,top:St,bottom:-St,near:Ye?.5:18,far:Ye?330:260}),I.shadow.camera.updateProjectionMatrix()}I.position.copy(I.target.position).addScaledVector(Ae.sun,124),H.model.visible=!Te.hidden,Wt?.joints&&H.update(Wt,C.athlete,Te,Rt);let wt=C.podium||[];for(let Me=0;Me<wt.length;Me++){ie[Me]||(ie[Me]=H.copy(),y.add(ie[Me].model));let Je=ie[Me];Je.model.visible=!0,Je.update(wt[Me].rig,wt[Me].appearance)}for(let Me=wt.length;Me<ie.length;Me++)ie[Me].model.visible=!1;vt.trackSnow.value=Rt.trackSnow??0;let rn=Te.state==="flight"?fi(1-(Te.tick-Te.flightStart)*8,0,1):1,Le=Te.hidden||!Wt?.skiContacts?.length||Te.ceremony||Te.stageDeck||Te.exitAge!==void 0?0:rn;if(vt.contact.set(Te.x,Math.tan(Wt?.angle??0),Te.z,Le),Le)for(let Me=0;Me<2;Me++){let Je=Wt.skiContacts[Me];vt.skis[Me].set(Je.x,Je.y,Je.z,Je.angle)}let Jt=C.shadow;vt.landing.set(Jt?.x??0,Jt?.z??0,Jt?.spread??1,Jt?.opacity??0),me.write(_t);let mt=C.startParts??[];if(mt.length!==J.length||mt.some((Me,Je)=>Me!==J[Je])){let Me=mt.flat();for(let{type:Je,buffer:Ft,object:gt}of $)Ft.write(Me.filter(kt=>kt.finish>=10==(Je===7))),gt.visible=Ft.geometry.drawRange.count>0;J=mt,_.shadowMap.needsUpdate=!0}C.overlays.some((Me,Je)=>Me[0]!==ge[Je]?.first||Me.length!==ge[Je]?.length)&&(fe.write(C.overlays.flat()),ge=C.overlays.map(Me=>({first:Me[0],length:Me.length})),P.visible=fe.geometry.drawRange.count>0),Be.update(Ue,Te,{...At,weather:Rt.weather,snowfall:Rt.snowfall,snow:q},fn,lt,Ae.darkness,C.contact,Wt?.skiContacts,C.cheer??0),je.update(Te,fn,C.cheer??0,b,$e,At.renderScale),qe.update(b,$e),pt.update(Te,b,$e,At.still);let Cn=C.finishZone,on=it?[{x:Te.x,y:Te.y,z:Te.z,yaw:Te.yaw??0}]:[];rt.update(Cn?.staff??[],Cn?.time??0,At.still,b,Cn?.skiers,on),Xt.update(Cn?.venue,Cn?.rows,Cn?.time??0,At.still,Cn?.level),Ht.update(C.awardFlags),Yt.update(C.fireworks,b,pe);let Ps=$e*2+ +(Ae.darkness>0);if(_e!==Ps&&(Te.state==="waiting"||Te.state==="ready")){let Me=_e;_e=Ps;try{let Je=!!Ae.darkness,Ft=gt=>_.compile(y,gt);(Me===void 0||Math.floor(Me/2)!==$e)&&Ae.withFloodlights(!Je,()=>N.prepare(Ft)),N.prepare(Ft),F&&$e>0&&!R&&(R=Bu(_,y,b,Ae.bloomSources),Je||R.prepareNight()),_.extensions.has("KHR_parallel_shader_compile")?ce=_.compileAsync(y,b).catch(gt=>console.warn("Przygotowanie shaderów:",gt)):Ft(b)}catch(Je){console.warn("Przygotowanie shaderów:",Je)}}N.update(b,Te,C,fn,$e,(Me,Je)=>{if(!Je)return _.render(y,Me);let Ft=C.screen.build(Je,C.athlete),gt=H.model.visible;try{ee.write(Ft.faces),j.geometry=ee.geometry,H.model.visible=!0,H.update(Ft.rig,C.athlete),_.render(y,Me)}finally{j.geometry=me.geometry,H.model.visible=gt,Wt?.joints&&H.update(Wt,C.athlete)}});let pi=F&&$e>0&&($e===2||Ae.darkness),Di=At.adaptive&&(lt<.8||At.renderScale<.8);if(pi)try{R??(R=Bu(_,y,b,Ae.bloomSources));let Me=Ae.darkness&&!Te.hidden&&Wt?.joints?.head?H.model.localToWorld(w.fromArray(Wt.joints.head[1]).add(V)):null;R.render(Ue,pe,$e,Ae.darkness,Me,Di,{actor:Te,still:At.still,viewId:C.view,day:Rt.day,weather:Rt.weather,sun:Ae.sun});return}catch(Me){console.warn("Efekty transmisji zostały wyłączone:",Me),F=!1,R?.dispose(),R=null,_.setRenderTarget(null),_.autoClear=!0}_.render(y,b)}return g.after(M),{layer:M,resize:Rs,frame:Ba,planFinish:qu,clearView:Yu,setWorld:ne,setWorldAsync:ae,prepared:()=>ce,usesRig:!0,isContextLost:()=>_.getContext().isContextLost(),get backend(){return x.status},metrics:()=>({...E.report(),backend:x.status}),dispose(){for(let{chunk:Ue}of Qe)Ue.isInstancedMesh&&Ue.dispose();T.dispose(),Be.dispose(),E.reset(),Co(),di&&ct.deleteBuffer(di),x.dispose(),R?.dispose(),y.traverse(Ue=>{Ue.isMesh&&Ue.geometry!==nA&&Ue.geometry.dispose()});for(let Ue of ie)Ue.model.traverse(_t=>{_t.isMesh&&_t.material.dispose()});oe.dispose(),qe.dispose(),rt.dispose(),Xt.dispose(),pt.dispose(),Ht.dispose(),N.dispose(),Yt.dispose();for(let Ue of W)Ue?.dispose();Z.dispose(),k.dispose(),Y.dispose(),H.print?.dispose(),K?.dispose(),re?.dispose();for(let Ue of Re)Ue.dispose();Qt.dispose(),ee.geometry.dispose(),j.material.dispose(),Ie?.dispose(),te.dispose(),we.material.dispose(),_.dispose()}}}var vc=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:i,msg:r,transfer:o}=this.queue.shift();this.workersResolve[e]=i,this.workers[e].postMessage(r,o)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let i=this._getIdleWorker();i!==-1?(this._initWorker(i),this.workerStatus|=1<<i,this.workersResolve[i]=n,this.workers[i].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var ur=class{constructor(e,t,n,i){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=i,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,i=0;for(;this._dataView.getUint8(this._offset)!==t&&i<e;)i++,this._offset++;return i<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,i)}},U3=new Uint8Array([0]),Bn=[171,75,84,88,32,50,48,187,13,10,26,10];function oA(s){return new TextDecoder().decode(s)}function aA(s){let e=new Uint8Array(s.buffer,s.byteOffset,Bn.length);if(e[0]!==Bn[0]||e[1]!==Bn[1]||e[2]!==Bn[2]||e[3]!==Bn[3]||e[4]!==Bn[4]||e[5]!==Bn[5]||e[6]!==Bn[6]||e[7]!==Bn[7]||e[8]!==Bn[8]||e[9]!==Bn[9]||e[10]!==Bn[10]||e[11]!==Bn[11])throw new Error("Missing KTX 2.0 identifier.");let t={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,i=new ur(s,Bn.length,n,!0);t.vkFormat=i._nextUint32(),t.typeSize=i._nextUint32(),t.pixelWidth=i._nextUint32(),t.pixelHeight=i._nextUint32(),t.pixelDepth=i._nextUint32(),t.layerCount=i._nextUint32(),t.faceCount=i._nextUint32(),t.levelCount=i._nextUint32(),t.supercompressionScheme=i._nextUint32();let r=i._nextUint32(),o=i._nextUint32(),a=i._nextUint32(),l=i._nextUint32(),c=i._nextUint64(),h=i._nextUint64(),u=3*Math.max(t.levelCount,1)*8,f=new ur(s,Bn.length+n,u,!0);for(let H=0,K=Math.max(t.levelCount,1);H<K;H++)t.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let A=new ur(s,r,o,!0);A._skip(4);let d=A._nextUint16(),g=A._nextUint16(),p=A._nextUint16(),m=A._nextUint16(),v={vendorId:d,descriptorType:g,versionNumber:p,colorModel:A._nextUint8(),colorPrimaries:A._nextUint8(),transferFunction:A._nextUint8(),flags:A._nextUint8(),texelBlockDimension:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],bytesPlane:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],samples:[]},S=(m/4-6)/4;for(let H=0;H<S;H++){let K={bitOffset:A._nextUint16(),bitLength:A._nextUint8(),channelType:A._nextUint8(),samplePosition:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&K.channelType?(K.sampleLower=A._nextInt32(),K.sampleUpper=A._nextInt32()):(K.sampleLower=A._nextUint32(),K.sampleUpper=A._nextUint32()),v.samples[H]=K}t.dataFormatDescriptor.length=0,t.dataFormatDescriptor.push(v);let _=new ur(s,a,l,!0);for(;_._offset<l;){let H=_._nextUint32(),K=_._scan(H),re=oA(K);if(t.keyValue[re]=_._nextUint8Array(H-K.byteLength-1),re.match(/^ktx/i)){let W=oA(t.keyValue[re]);t.keyValue[re]=W.substring(0,W.lastIndexOf("\0"))}_._skip(H%4?4-H%4:0)}if(h<=0)return t;let M=new ur(s,c,h,!0),E=M._nextUint16(),x=M._nextUint16(),y=M._nextUint32(),B=M._nextUint32(),b=M._nextUint32(),R=M._nextUint32(),F=[];for(let H=0,K=Math.max(t.levelCount,1);H<K;H++)F.push({imageFlags:M._nextUint32(),rgbSliceByteOffset:M._nextUint32(),rgbSliceByteLength:M._nextUint32(),alphaSliceByteOffset:M._nextUint32(),alphaSliceByteLength:M._nextUint32()});let O=c+M._offset,I=O+y,z=I+B,G=z+b,U=new Uint8Array(s.buffer,s.byteOffset+O,y),Z=new Uint8Array(s.buffer,s.byteOffset+I,B),k=new Uint8Array(s.buffer,s.byteOffset+z,b),Y=new Uint8Array(s.buffer,s.byteOffset+G,R);return t.globalData={endpointCount:E,selectorCount:x,imageDescs:F,endpointsData:U,selectorsData:Z,tablesData:k,extendedData:Y},t}var Ou,as,Gu,ku={env:{emscripten_notify_memory_growth:function(s){Gu=new Uint8Array(as.exports.memory.buffer)}}},_c=class{init(){return Ou||(Ou=typeof fetch<"u"?fetch("data:application/wasm;base64,"+lA).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,ku)).then(this._init):WebAssembly.instantiate(Buffer.from(lA,"base64"),ku).then(this._init),Ou)}_init(e){as=e.instance,ku.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!as)throw new Error("ZSTDDecoder: Await .init() before decoding.");let n=e.byteLength,i=as.exports.malloc(n);Gu.set(e,i),t=t||Number(as.exports.ZSTD_findDecompressedSize(i,n));let r=as.exports.malloc(t),o=as.exports.ZSTD_decompress(r,t,i,n),a=Gu.slice(r,r+o);return as.exports.free(i),as.exports.free(r),a}},lA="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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";var cA="display-p3",hA="display-p3-linear";var Q3={...st.spaces[xt],outputColorSpaceConfig:{drawingBufferColorSpace:xt,toneMappingMode:"extended"}};var Vy=new URL("../libs/basis/basis_transcoder.wasm",document.baseURI).toString(),Hy=new URL("../libs/basis/basis_transcoder.js",document.baseURI).toString(),Qu=new WeakMap,zu=0,Vu,ls=class s extends Zn{constructor(e){super(e),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new vc,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc1"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-s3tc"),bptcSupported:e.hasFeature("texture-compression-bc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let e=new _i(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials);let t=new _i(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials),t.setResponseType("arraybuffer");let n,i;this.transcoderPath===""?(n=e.loadAsync(Hy),i=t.loadAsync(Vy)):(e.setPath(this.transcoderPath),n=e.loadAsync("basis_transcoder.js"),t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,i]).then(([r,o])=>{let a=s.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(s.EngineFormat),"let _EngineType = "+JSON.stringify(s.EngineType),"let _TranscoderFormat = "+JSON.stringify(s.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(s.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{let c=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return c.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),c})}),zu>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),zu++}return this.transcoderPending}load(e,t,n,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new _i(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Qu.has(e))return Qu.get(e).promise.then(t).catch(n);this._createTexture(e).then(i=>t?t(i):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:i,data:{faces:r,width:o,height:a,format:l,type:c,dfdFlags:h}}=e;if(n==="error")return Promise.reject(i);let u;if(t.faceCount===6)u=new Yr(r,l,c);else{let f=r[0].mipmaps;u=t.layerCount>1?new Yo(f,o,a,t.layerCount,l,c):new xs(f,o,a,l,c)}return u.minFilter=r[0].mipmaps.length===1?yt:hn,u.magFilter=yt,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=em(t),u.premultiplyAlpha=!!(h&1),u}async _createTexture(e,t={}){let n=aA(new Uint8Array(e)),i=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||i&&!this.workerConfig.astcHDRSupported))return Xy(n);let o=t,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:o},[e])).then(l=>this._createTextureFrom(l.data,n));return Qu.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),zu--}};ls.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};ls.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};ls.EngineFormat={RGBAFormat:Kt,RGBA_ASTC_4x4_Format:is,RGB_BPTC_UNSIGNED_Format:uo,RGBA_BPTC_Format:ws,RGBA_ETC2_EAC_Format:sr,RGBA_PVRTC_4BPPV1_Format:Es,RGBA_S3TC_DXT5_Format:ns,RGB_ETC1_Format:ao,RGB_ETC2_Format:ir,RGB_PVRTC_4BPPV1_Format:oo,RGBA_S3TC_DXT1_Format:ts};ls.EngineType={UnsignedByteType:Xe,HalfFloatType:Ct,FloatType:en};ls.BasisWorker=function(){let s,e,t,n=_EngineFormat,i=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(d){let g=d.data;switch(g.type){case"init":s=g.config,a(g.transcoderBinary);break;case"transcode":e.then(()=>{try{let{faces:p,buffers:m,width:v,height:S,hasAlpha:_,format:M,type:E,dfdFlags:x}=l(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:p,width:v,height:S,hasAlpha:_,format:M,type:E,dfdFlags:x}},m)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function a(d){e=new Promise(g=>{t={wasmBinary:d,onRuntimeInitialized:g},BASIS(t)}).then(()=>{t.initializeBasis(),t.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(d){let g=new t.KTX2File(new Uint8Array(d));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let m;if(g.isUASTC())m=o.UASTC;else if(g.isETC1S())m=o.ETC1S;else if(g.isHDR())m=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let v=g.getWidth(),S=g.getHeight(),_=g.getLayers()||1,M=g.getLevels(),E=g.getFaces(),x=g.getHasAlpha(),y=g.getDFDFlags(),{transcoderFormat:B,engineFormat:b,engineType:R}=u(m,v,S,x);if(!v||!S||!M)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let F=[],O=[];for(let I=0;I<E;I++){let z=[];for(let G=0;G<M;G++){let U=[],Z,k;for(let H=0;H<_;H++){let K=g.getImageLevelInfo(G,H,I);I===0&&G===0&&H===0&&(K.origWidth%4!==0||K.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),M>1?(Z=K.origWidth,k=K.origHeight):(Z=K.width,k=K.height);let re=new Uint8Array(g.getImageTranscodedSizeInBytes(G,H,0,B)),W=g.transcodeImage(re,G,H,I,B,0,-1,-1);if(R===i.HalfFloatType&&(re=new Uint16Array(re.buffer,re.byteOffset,re.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!W)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");U.push(re)}let Y=A(U);z.push({data:Y,width:Z,height:k}),O.push(Y.buffer)}F.push({mipmaps:z,width:v,height:S,format:b,type:R})}return p(),{faces:F,buffers:O,width:v,height:S,hasAlpha:x,dfdFlags:y,format:b,type:R}}let c=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[o.ETC1S]:c.filter(d=>d.basisFormat.includes(o.ETC1S)).sort((d,g)=>d.priorityETC1S-g.priorityETC1S),[o.UASTC]:c.filter(d=>d.basisFormat.includes(o.UASTC)).sort((d,g)=>d.priorityUASTC-g.priorityUASTC),[o.UASTC_HDR]:c.filter(d=>d.basisFormat.includes(o.UASTC_HDR)).sort((d,g)=>d.priorityHDR-g.priorityHDR)};function u(d,g,p,m){let v=h[d];for(let S=0;S<v.length;S++){let _=v[S];if(_.if&&!s[_.if]||!_.basisFormat.includes(d)||m&&_.transcoderFormat.length<2||_.needsPowerOfTwo&&!(f(g)&&f(p)))continue;let M=_.transcoderFormat[m?1:0],E=_.engineFormat[m?1:0],x=_.engineType[0];return{transcoderFormat:M,engineFormat:E,engineType:x}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(d){return d<=2?!0:(d&d-1)===0&&d!==0}function A(d){if(d.length===1)return d[0];let g=0;for(let v=0;v<d.length;v++){let S=d[v];g+=S.byteLength}let p=new Uint8Array(g),m=0;for(let v=0;v<d.length;v++){let S=d[v];p.set(S,m),m+=S.byteLength}return p}};var Wy=new Set([Kt,tr,Pn,Mi]),Ky=new Set([91]),Hu={109:Kt,103:Pn,100:Mi,97:Kt,83:Pn,76:Mi,91:Kt,43:Kt,37:Kt,22:Pn,16:Pn,15:Mi,9:Mi,123:tr,122:tr,152:sr,148:ir,153:lo,154:co,155:rr,156:ho,1000066e3:is,158:is,157:is,1000066004:Cs,166:Cs,165:Cs,134:ts,133:ts,132:Ms,131:Ms,138:ns,137:ns,140:po,139:fo,142:Ao,141:or,146:ws,145:ws,1000054005:Es,1000054001:Es,1000054004:nr,1000054e3:nr},fr={109:en,103:en,100:en,97:Ct,83:Ct,76:Ct,91:$i,43:Xe,37:Xe,22:Xe,16:Xe,15:Xe,9:Xe,123:so,122:ro,152:Xe,148:Xe,153:Xe,154:Xe,155:Xe,156:Xe,1000066e3:Ct,158:Xe,157:Xe,1000066004:Ct,166:Xe,165:Xe,134:Xe,133:Xe,132:Xe,131:Xe,138:Xe,137:Xe,140:Xe,139:Xe,142:Xe,141:Xe,146:Xe,145:Xe,1000054005:Xe,1000054001:Xe,1000054004:Xe,1000054e3:Xe};async function Xy(s){let{vkFormat:e}=s;if(Hu[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+e);fr[e]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+e);let t;s.supercompressionScheme===2&&(Vu||(Vu=new Promise(async o=>{let a=new _c;await a.init(),o(a)})),t=await Vu);let n=[];for(let o=0;o<s.levels.length;o++){let a=Math.max(1,s.pixelWidth>>o),l=Math.max(1,s.pixelHeight>>o),c=s.pixelDepth?Math.max(1,s.pixelDepth>>o):0,h=s.levels[o],u;if(s.supercompressionScheme===0)u=h.levelData;else if(s.supercompressionScheme===2)u=t.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;fr[e]===en?f=new Float32Array(u.buffer,u.byteOffset,u.byteLength/Float32Array.BYTES_PER_ELEMENT):fr[e]===Ct||fr[e]===$i?f=new Uint16Array(u.buffer,u.byteOffset,u.byteLength/Uint16Array.BYTES_PER_ELEMENT):fr[e]===so||fr[e]===ro?f=new Uint32Array(u.buffer,u.byteOffset,u.byteLength/Uint32Array.BYTES_PER_ELEMENT):f=u,n.push({data:f,width:a,height:l,depth:c})}let i=s.levelCount===0||n.length>1,r;if(Wy.has(Hu[e]))r=s.pixelDepth===0?new Yn(n[0].data,s.pixelWidth,s.pixelHeight):new Vr(n[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth),r.mipmaps=n,r.minFilter=i?no:Ut,r.magFilter=Ut,r.generateMipmaps=s.levelCount===0,r.normalized=Ky.has(e);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(s.faceCount===6){let o=[];for(let a=0;a<6;a++){let l=[];for(let c of n){let h=c.data.length/6;l.push({data:c.data.subarray(a*h,(a+1)*h),width:c.width,height:c.height})}o.push({mipmaps:l,width:s.pixelWidth,height:s.pixelHeight})}r=new Yr(o)}else r=new xs(n,s.pixelWidth,s.pixelHeight);r.minFilter=i?hn:yt,r.magFilter=yt}return r.type=fr[e],r.format=Hu[e],r.colorSpace=em(s),r.needsUpdate=!0,r}function em(s){let e=s.dataFormatDescriptor[0];return e.colorPrimaries===1?e.transferFunction===2?xt:dn:e.colorPrimaries===10?e.transferFunction===2?cA:hA:e.colorPrimaries===0?jn:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),jn)}async function qy(s,e){let t=new ls().setTranscoderPath(e.basis).setWorkerLimit(1).detectSupport(s);try{let n=t.workerConfig;if(!n.astcSupported&&!n.bptcSupported&&!n.etc2Supported&&!n.dxtSupported)return null;let i=await t.loadAsync(e.ktx);return i.isCompressedArrayTexture&&i.image.depth===4&&i.mipmaps.length>1?i:(i.dispose(),null)}finally{t.dispose()}}return om(Yy);})();
