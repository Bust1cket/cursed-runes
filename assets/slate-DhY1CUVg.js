import{g as Jh,p as n1}from"./index-B29_X-wd.js";var Jf={exports:{}},ol={};var Lg;function i1(){if(Lg)return ol;Lg=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function n(o,r,s){var u=null;if(s!==void 0&&(u=""+s),r.key!==void 0&&(u=""+r.key),"key"in r){s={};for(var c in r)c!=="key"&&(s[c]=r[c])}else s=r;return r=s.ref,{$$typeof:a,type:o,key:u,ref:r!==void 0?r:null,props:s}}return ol.Fragment=e,ol.jsx=n,ol.jsxs=n,ol}var Ig;function r1(){return Ig||(Ig=1,Jf.exports=i1()),Jf.exports}var $h=r1(),$f={exports:{}},gt={};var Fg;function a1(){if(Fg)return gt;Fg=1;var a=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),s=Symbol.for("react.consumer"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),g=Symbol.for("react.view_transition"),x=Symbol.iterator;function b(F){return F===null||typeof F!="object"?null:(F=x&&F[x]||F["@@iterator"],typeof F=="function"?F:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function w(F,Y,H){this.props=F,this.context=Y,this.refs=S,this.updater=H||E}w.prototype.isReactComponent={},w.prototype.setState=function(F,Y){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,Y,"setState")},w.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function R(){}R.prototype=w.prototype;function A(F,Y,H){this.props=F,this.context=Y,this.refs=S,this.updater=H||E}var L=A.prototype=new R;L.constructor=A,y(L,w.prototype),L.isPureReactComponent=!0;var I=Array.isArray;function D(){}var M={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function X(F,Y,H){var K=H.ref;return{$$typeof:a,type:F,key:Y,ref:K!==void 0?K:null,props:H}}function z(F,Y){return X(F.type,Y,F.props)}function O(F){return typeof F=="object"&&F!==null&&F.$$typeof===a}function V(F){var Y={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(H){return Y[H]})}var G=/\/+/g;function Z(F,Y){return typeof F=="object"&&F!==null&&F.key!=null?V(""+F.key):Y.toString(36)}function k(F){switch(F.status){case"fulfilled":return F.value;case"rejected":throw F.reason;default:switch(typeof F.status=="string"?F.then(D,D):(F.status="pending",F.then(function(Y){F.status==="pending"&&(F.status="fulfilled",F.value=Y)},function(Y){F.status==="pending"&&(F.status="rejected",F.reason=Y)})),F.status){case"fulfilled":return F.value;case"rejected":throw F.reason}}throw F}function W(F,Y,H,K,te){var _e=typeof F;(_e==="undefined"||_e==="boolean")&&(F=null);var Se=!1;if(F===null)Se=!0;else switch(_e){case"bigint":case"string":case"number":Se=!0;break;case"object":switch(F.$$typeof){case a:case e:Se=!0;break;case p:return Se=F._init,W(Se(F._payload),Y,H,K,te)}}if(Se)return te=te(F),Se=K===""?"."+Z(F,0):K,I(te)?(H="",Se!=null&&(H=Se.replace(G,"$&/")+"/"),W(te,Y,H,"",function(Ge){return Ge})):te!=null&&(O(te)&&(te=z(te,H+(te.key==null||F&&F.key===te.key?"":(""+te.key).replace(G,"$&/")+"/")+Se)),Y.push(te)),1;Se=0;var ye=K===""?".":K+":";if(I(F))for(var be=0;be<F.length;be++)K=F[be],_e=ye+Z(K,be),Se+=W(K,Y,H,_e,te);else if(be=b(F),typeof be=="function")for(F=be.call(F),be=0;!(K=F.next()).done;)K=K.value,_e=ye+Z(K,be++),Se+=W(K,Y,H,_e,te);else if(_e==="object"){if(typeof F.then=="function")return W(k(F),Y,H,K,te);throw Y=String(F),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return Se}function ae(F,Y,H){if(F==null)return F;var K=[],te=0;return W(F,K,"","",function(_e){return Y.call(H,_e,te++)}),K}function J(F){if(F._status===-1){var Y=F._result,H=Y();H.then(function(K){(F._status===0||F._status===-1)&&(F._status=1,F._result=K,H.status===void 0&&(H.status="fulfilled",H.value=K))},function(K){(F._status===0||F._status===-1)&&(F._status=2,F._result=K,H.status===void 0&&(H.status="rejected",H.reason=K))}),F._status===-1&&(F._status=0,F._result=H)}if(F._status===1)return F._result.default;throw F._result}var ne=typeof reportError=="function"?reportError:function(F){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof F=="object"&&F!==null&&typeof F.message=="string"?String(F.message):String(F),error:F});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",F);return}console.error(F)};function j(F){var Y=M.T,H={};H.types=Y!==null?Y.types:null,M.T=H;try{var K=F(),te=M.S;te!==null&&te(H,K),typeof K=="object"&&K!==null&&typeof K.then=="function"&&K.then(D,ne)}catch(_e){ne(_e)}finally{Y!==null&&H.types!==null&&(Y.types=H.types),M.T=Y}}function $(F){var Y=M.T;if(Y!==null){var H=Y.types;H===null?Y.types=[F]:H.indexOf(F)===-1&&H.push(F)}else j($.bind(null,F))}var ie={map:ae,forEach:function(F,Y,H){ae(F,function(){Y.apply(this,arguments)},H)},count:function(F){var Y=0;return ae(F,function(){Y++}),Y},toArray:function(F){return ae(F,function(Y){return Y})||[]},only:function(F){if(!O(F))throw Error("React.Children.only expected to receive a single React element child.");return F}};return gt.Activity=_,gt.Children=ie,gt.Component=w,gt.Fragment=n,gt.Profiler=r,gt.PureComponent=A,gt.StrictMode=o,gt.Suspense=d,gt.ViewTransition=g,gt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=M,gt.__COMPILER_RUNTIME={__proto__:null,c:function(F){return M.H.useMemoCache(F)}},gt.addTransitionType=$,gt.cache=function(F){return function(){return F.apply(null,arguments)}},gt.cacheSignal=function(){return null},gt.cloneElement=function(F,Y,H){if(F==null)throw Error("The argument must be a React element, but you passed "+F+".");var K=y({},F.props),te=F.key;if(Y!=null)for(_e in Y.key!==void 0&&(te=""+Y.key),Y)!U.call(Y,_e)||_e==="key"||_e==="__self"||_e==="__source"||_e==="ref"&&Y.ref===void 0||(K[_e]=Y[_e]);var _e=arguments.length-2;if(_e===1)K.children=H;else if(1<_e){for(var Se=Array(_e),ye=0;ye<_e;ye++)Se[ye]=arguments[ye+2];K.children=Se}return X(F.type,te,K)},gt.createContext=function(F){return F={$$typeof:u,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null},F.Provider=F,F.Consumer={$$typeof:s,_context:F},F},gt.createElement=function(F,Y,H){var K,te={},_e=null;if(Y!=null)for(K in Y.key!==void 0&&(_e=""+Y.key),Y)U.call(Y,K)&&K!=="key"&&K!=="__self"&&K!=="__source"&&(te[K]=Y[K]);var Se=arguments.length-2;if(Se===1)te.children=H;else if(1<Se){for(var ye=Array(Se),be=0;be<Se;be++)ye[be]=arguments[be+2];te.children=ye}if(F&&F.defaultProps)for(K in Se=F.defaultProps,Se)te[K]===void 0&&(te[K]=Se[K]);return X(F,_e,te)},gt.createRef=function(){return{current:null}},gt.forwardRef=function(F){return{$$typeof:c,render:F}},gt.isValidElement=O,gt.lazy=function(F){return{$$typeof:p,_payload:{_status:-1,_result:F},_init:J}},gt.memo=function(F,Y){return{$$typeof:h,type:F,compare:Y===void 0?null:Y}},gt.startTransition=j,gt.unstable_useCacheRefresh=function(){return M.H.useCacheRefresh()},gt.use=function(F){return M.H.use(F)},gt.useActionState=function(F,Y,H){return M.H.useActionState(F,Y,H)},gt.useCallback=function(F,Y){return M.H.useCallback(F,Y)},gt.useContext=function(F){return M.H.useContext(F)},gt.useDebugValue=function(){},gt.useDeferredValue=function(F,Y){return M.H.useDeferredValue(F,Y)},gt.useEffect=function(F,Y){return M.H.useEffect(F,Y)},gt.useEffectEvent=function(F){return M.H.useEffectEvent(F)},gt.useId=function(){return M.H.useId()},gt.useImperativeHandle=function(F,Y,H){return M.H.useImperativeHandle(F,Y,H)},gt.useInsertionEffect=function(F,Y){return M.H.useInsertionEffect(F,Y)},gt.useLayoutEffect=function(F,Y){return M.H.useLayoutEffect(F,Y)},gt.useMemo=function(F,Y){return M.H.useMemo(F,Y)},gt.useOptimistic=function(F,Y){return M.H.useOptimistic(F,Y)},gt.useReducer=function(F,Y,H){return M.H.useReducer(F,Y,H)},gt.useRef=function(F){return M.H.useRef(F)},gt.useState=function(F){return M.H.useState(F)},gt.useSyncExternalStore=function(F,Y,H){return M.H.useSyncExternalStore(F,Y,H)},gt.useTransition=function(){return M.H.useTransition()},gt.version="19.3.1",gt}var Ng;function ep(){return Ng||(Ng=1,$f.exports=a1()),$f.exports}var go=ep();const vv=Jh(go);const tp="183",s1=0,Og=1,o1=2,l1=0,_l=1,Ju=2,co=3,Ra=0,gi=1,yr=2,jr=0,po=1,Zd=2,kg=3,Bg=4,u1=5,rs=100,c1=101,f1=102,d1=103,h1=104,p1=200,m1=201,g1=202,v1=203,Qd=204,Jd=205,_1=206,x1=207,S1=208,y1=209,b1=210,M1=211,E1=212,T1=213,w1=214,$d=0,eh=1,th=2,vo=3,nh=4,ih=5,rh=6,ah=7,_v=0,A1=1,C1=2,$i=0,xv=1,Sv=2,yv=3,np=4,bv=5,Mv=6,Ev=7,Tv=300,cs=301,_o=302,ed=303,td=304,gc=306,oc=1e3,Xr=1001,sh=1002,Vn=1003,R1=1004,Au=1005,Pn=1006,nd=1007,ss=1008,mi=1009,wv=1010,Av=1011,Ml=1012,ip=1013,Tr=1014,br=1015,Kr=1016,rp=1017,ap=1018,El=1020,Cv=35902,Rv=35899,Pv=1021,Uv=1022,zi=1023,Zr=1026,os=1027,Dv=1028,sp=1029,xo=1030,op=1031,lp=1033,$u=33776,ec=33777,tc=33778,nc=33779,oh=35840,lh=35841,uh=35842,ch=35843,fh=36196,dh=37492,hh=37496,ph=37488,mh=37489,gh=37490,vh=37491,_h=37808,xh=37809,Sh=37810,yh=37811,bh=37812,Mh=37813,Eh=37814,Th=37815,wh=37816,Ah=37817,Ch=37818,Rh=37819,Ph=37820,Uh=37821,Dh=36492,Lh=36494,Ih=36495,Fh=36283,Nh=36284,Oh=36285,kh=36286,P1=3200,U1=3201,Lv=0,D1=1,wa="",ti="srgb",fs="srgb-linear",lc="linear",Ht="srgb",qs=7680,zg=519,L1=512,I1=513,F1=514,up=515,N1=516,O1=517,cp=518,k1=519,Gg=35044,Vg="300 es",Mr=2e3,Tl=2001;function B1(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function uc(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function z1(){const a=uc("canvas");return a.style.display="block",a}const Hg={};function Wg(...a){const e="THREE."+a.shift();console.log(e,...a)}function Iv(a){const e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=a[1];n&&n.isStackTrace?a[0]+=" "+n.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function vt(...a){a=Iv(a);const e="THREE."+a.shift();{const n=a[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...a)}}function Ft(...a){a=Iv(a);const e="THREE."+a.shift();{const n=a[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...a)}}function cc(...a){const e=a.join(" ");e in Hg||(Hg[e]=!0,vt(...a))}function G1(a,e,n){return new Promise(function(o,r){function s(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:r();break;case a.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:o()}}setTimeout(s,n)})}const V1={[$d]:eh,[th]:rh,[nh]:ah,[vo]:ih,[eh]:$d,[rh]:th,[ah]:nh,[ih]:vo};class yo{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const o=this._listeners;o[e]===void 0&&(o[e]=[]),o[e].indexOf(n)===-1&&o[e].push(n)}hasEventListener(e,n){const o=this._listeners;return o===void 0?!1:o[e]!==void 0&&o[e].indexOf(n)!==-1}removeEventListener(e,n){const o=this._listeners;if(o===void 0)return;const r=o[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const o=n[e.type];if(o!==void 0){e.target=this;const r=o.slice(0);for(let s=0,u=r.length;s<u;s++)r[s].call(this,e);e.target=null}}}const Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=Math.PI/180,Bh=180/Math.PI;function Pl(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(Yn[a&255]+Yn[a>>8&255]+Yn[a>>16&255]+Yn[a>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[n&63|128]+Yn[n>>8&255]+"-"+Yn[n>>16&255]+Yn[n>>24&255]+Yn[o&255]+Yn[o>>8&255]+Yn[o>>16&255]+Yn[o>>24&255]).toLowerCase()}function Ut(a,e,n){return Math.max(e,Math.min(n,a))}function H1(a,e){return(a%e+e)%e}function rd(a,e,n){return(1-n)*a+n*e}function ll(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function hi(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(e=0,n=0){Pt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,o=this.y,r=e.elements;return this.x=r[0]*n+r[3]*o+r[6],this.y=r[1]*n+r[4]*o+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ut(this.x,e.x,n.x),this.y=Ut(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ut(this.x,e,n),this.y=Ut(this.y,e,n),this}clampLength(e,n){const o=this.length();return this.divideScalar(o||1).multiplyScalar(Ut(o,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const o=this.dot(e)/n;return Math.acos(Ut(o,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,o=this.y-e.y;return n*n+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,o){return this.x=e.x+(n.x-e.x)*o,this.y=e.y+(n.y-e.y)*o,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const o=Math.cos(n),r=Math.sin(n),s=this.x-e.x,u=this.y-e.y;return this.x=s*o-u*r+e.x,this.y=s*r+u*o+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bo{constructor(e=0,n=0,o=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=o,this._w=r}static slerpFlat(e,n,o,r,s,u,c){let d=o[r+0],h=o[r+1],p=o[r+2],_=o[r+3],g=s[u+0],x=s[u+1],b=s[u+2],E=s[u+3];if(_!==E||d!==g||h!==x||p!==b){let y=d*g+h*x+p*b+_*E;y<0&&(g=-g,x=-x,b=-b,E=-E,y=-y);let S=1-c;if(y<.9995){const w=Math.acos(y),R=Math.sin(w);S=Math.sin(S*w)/R,c=Math.sin(c*w)/R,d=d*S+g*c,h=h*S+x*c,p=p*S+b*c,_=_*S+E*c}else{d=d*S+g*c,h=h*S+x*c,p=p*S+b*c,_=_*S+E*c;const w=1/Math.sqrt(d*d+h*h+p*p+_*_);d*=w,h*=w,p*=w,_*=w}}e[n]=d,e[n+1]=h,e[n+2]=p,e[n+3]=_}static multiplyQuaternionsFlat(e,n,o,r,s,u){const c=o[r],d=o[r+1],h=o[r+2],p=o[r+3],_=s[u],g=s[u+1],x=s[u+2],b=s[u+3];return e[n]=c*b+p*_+d*x-h*g,e[n+1]=d*b+p*g+h*_-c*x,e[n+2]=h*b+p*x+c*g-d*_,e[n+3]=p*b-c*_-d*g-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,o,r){return this._x=e,this._y=n,this._z=o,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const o=e._x,r=e._y,s=e._z,u=e._order,c=Math.cos,d=Math.sin,h=c(o/2),p=c(r/2),_=c(s/2),g=d(o/2),x=d(r/2),b=d(s/2);switch(u){case"XYZ":this._x=g*p*_+h*x*b,this._y=h*x*_-g*p*b,this._z=h*p*b+g*x*_,this._w=h*p*_-g*x*b;break;case"YXZ":this._x=g*p*_+h*x*b,this._y=h*x*_-g*p*b,this._z=h*p*b-g*x*_,this._w=h*p*_+g*x*b;break;case"ZXY":this._x=g*p*_-h*x*b,this._y=h*x*_+g*p*b,this._z=h*p*b+g*x*_,this._w=h*p*_-g*x*b;break;case"ZYX":this._x=g*p*_-h*x*b,this._y=h*x*_+g*p*b,this._z=h*p*b-g*x*_,this._w=h*p*_+g*x*b;break;case"YZX":this._x=g*p*_+h*x*b,this._y=h*x*_+g*p*b,this._z=h*p*b-g*x*_,this._w=h*p*_-g*x*b;break;case"XZY":this._x=g*p*_-h*x*b,this._y=h*x*_-g*p*b,this._z=h*p*b+g*x*_,this._w=h*p*_+g*x*b;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const o=n/2,r=Math.sin(o);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(o),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,o=n[0],r=n[4],s=n[8],u=n[1],c=n[5],d=n[9],h=n[2],p=n[6],_=n[10],g=o+c+_;if(g>0){const x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(p-d)*x,this._y=(s-h)*x,this._z=(u-r)*x}else if(o>c&&o>_){const x=2*Math.sqrt(1+o-c-_);this._w=(p-d)/x,this._x=.25*x,this._y=(r+u)/x,this._z=(s+h)/x}else if(c>_){const x=2*Math.sqrt(1+c-o-_);this._w=(s-h)/x,this._x=(r+u)/x,this._y=.25*x,this._z=(d+p)/x}else{const x=2*Math.sqrt(1+_-o-c);this._w=(u-r)/x,this._x=(s+h)/x,this._y=(d+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let o=e.dot(n)+1;return o<1e-8?(o=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=o):(this._x=0,this._y=-e.z,this._z=e.y,this._w=o)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=o),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,n){const o=this.angleTo(e);if(o===0)return this;const r=Math.min(1,n/o);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const o=e._x,r=e._y,s=e._z,u=e._w,c=n._x,d=n._y,h=n._z,p=n._w;return this._x=o*p+u*c+r*h-s*d,this._y=r*p+u*d+s*c-o*h,this._z=s*p+u*h+o*d-r*c,this._w=u*p-o*c-r*d-s*h,this._onChangeCallback(),this}slerp(e,n){let o=e._x,r=e._y,s=e._z,u=e._w,c=this.dot(e);c<0&&(o=-o,r=-r,s=-s,u=-u,c=-c);let d=1-n;if(c<.9995){const h=Math.acos(c),p=Math.sin(h);d=Math.sin(d*h)/p,n=Math.sin(n*h)/p,this._x=this._x*d+o*n,this._y=this._y*d+r*n,this._z=this._z*d+s*n,this._w=this._w*d+u*n,this._onChangeCallback()}else this._x=this._x*d+o*n,this._y=this._y*d+r*n,this._z=this._z*d+s*n,this._w=this._w*d+u*n,this.normalize();return this}slerpQuaternions(e,n,o){return this.copy(e).slerp(n,o)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),o=Math.random(),r=Math.sqrt(1-o),s=Math.sqrt(o);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class pe{constructor(e=0,n=0,o=0){pe.prototype.isVector3=!0,this.x=e,this.y=n,this.z=o}set(e,n,o){return o===void 0&&(o=this.z),this.x=e,this.y=n,this.z=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Xg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Xg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,o=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*o+s[6]*r,this.y=s[1]*n+s[4]*o+s[7]*r,this.z=s[2]*n+s[5]*o+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,o=this.y,r=this.z,s=e.elements,u=1/(s[3]*n+s[7]*o+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*o+s[8]*r+s[12])*u,this.y=(s[1]*n+s[5]*o+s[9]*r+s[13])*u,this.z=(s[2]*n+s[6]*o+s[10]*r+s[14])*u,this}applyQuaternion(e){const n=this.x,o=this.y,r=this.z,s=e.x,u=e.y,c=e.z,d=e.w,h=2*(u*r-c*o),p=2*(c*n-s*r),_=2*(s*o-u*n);return this.x=n+d*h+u*_-c*p,this.y=o+d*p+c*h-s*_,this.z=r+d*_+s*p-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,o=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*o+s[8]*r,this.y=s[1]*n+s[5]*o+s[9]*r,this.z=s[2]*n+s[6]*o+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ut(this.x,e.x,n.x),this.y=Ut(this.y,e.y,n.y),this.z=Ut(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ut(this.x,e,n),this.y=Ut(this.y,e,n),this.z=Ut(this.z,e,n),this}clampLength(e,n){const o=this.length();return this.divideScalar(o||1).multiplyScalar(Ut(o,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,o){return this.x=e.x+(n.x-e.x)*o,this.y=e.y+(n.y-e.y)*o,this.z=e.z+(n.z-e.z)*o,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const o=e.x,r=e.y,s=e.z,u=n.x,c=n.y,d=n.z;return this.x=r*d-s*c,this.y=s*u-o*d,this.z=o*c-r*u,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const o=e.dot(this)/n;return this.copy(e).multiplyScalar(o)}projectOnPlane(e){return ad.copy(this).projectOnVector(e),this.sub(ad)}reflect(e){return this.sub(ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const o=this.dot(e)/n;return Math.acos(Ut(o,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,o=this.y-e.y,r=this.z-e.z;return n*n+o*o+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,o){const r=Math.sin(n)*e;return this.x=r*Math.sin(o),this.y=Math.cos(n)*e,this.z=r*Math.cos(o),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,o){return this.x=e*Math.sin(n),this.y=o,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),o=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=o,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,o=Math.sqrt(1-n*n);return this.x=o*Math.cos(e),this.y=n,this.z=o*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ad=new pe,Xg=new bo;class St{constructor(e,n,o,r,s,u,c,d,h){St.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,o,r,s,u,c,d,h)}set(e,n,o,r,s,u,c,d,h){const p=this.elements;return p[0]=e,p[1]=r,p[2]=c,p[3]=n,p[4]=s,p[5]=d,p[6]=o,p[7]=u,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,o=e.elements;return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[3],n[4]=o[4],n[5]=o[5],n[6]=o[6],n[7]=o[7],n[8]=o[8],this}extractBasis(e,n,o){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),o.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const o=e.elements,r=n.elements,s=this.elements,u=o[0],c=o[3],d=o[6],h=o[1],p=o[4],_=o[7],g=o[2],x=o[5],b=o[8],E=r[0],y=r[3],S=r[6],w=r[1],R=r[4],A=r[7],L=r[2],I=r[5],D=r[8];return s[0]=u*E+c*w+d*L,s[3]=u*y+c*R+d*I,s[6]=u*S+c*A+d*D,s[1]=h*E+p*w+_*L,s[4]=h*y+p*R+_*I,s[7]=h*S+p*A+_*D,s[2]=g*E+x*w+b*L,s[5]=g*y+x*R+b*I,s[8]=g*S+x*A+b*D,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],o=e[1],r=e[2],s=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8];return n*u*p-n*c*h-o*s*p+o*c*d+r*s*h-r*u*d}invert(){const e=this.elements,n=e[0],o=e[1],r=e[2],s=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],_=p*u-c*h,g=c*d-p*s,x=h*s-u*d,b=n*_+o*g+r*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=_*E,e[1]=(r*h-p*o)*E,e[2]=(c*o-r*u)*E,e[3]=g*E,e[4]=(p*n-r*d)*E,e[5]=(r*s-c*n)*E,e[6]=x*E,e[7]=(o*d-h*n)*E,e[8]=(u*n-o*s)*E,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,o,r,s,u,c){const d=Math.cos(s),h=Math.sin(s);return this.set(o*d,o*h,-o*(d*u+h*c)+u+e,-r*h,r*d,-r*(-h*u+d*c)+c+n,0,0,1),this}scale(e,n){return this.premultiply(sd.makeScale(e,n)),this}rotate(e){return this.premultiply(sd.makeRotation(-e)),this}translate(e,n){return this.premultiply(sd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),o=Math.sin(e);return this.set(n,-o,0,o,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,o=e.elements;for(let r=0;r<9;r++)if(n[r]!==o[r])return!1;return!0}fromArray(e,n=0){for(let o=0;o<9;o++)this.elements[o]=e[o+n];return this}toArray(e=[],n=0){const o=this.elements;return e[n]=o[0],e[n+1]=o[1],e[n+2]=o[2],e[n+3]=o[3],e[n+4]=o[4],e[n+5]=o[5],e[n+6]=o[6],e[n+7]=o[7],e[n+8]=o[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sd=new St,jg=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yg=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W1(){const a={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(r,s,u){return this.enabled===!1||s===u||!s||!u||(this.spaces[s].transfer===Ht&&(r.r=Yr(r.r),r.g=Yr(r.g),r.b=Yr(r.b)),this.spaces[s].primaries!==this.spaces[u].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ht&&(r.r=mo(r.r),r.g=mo(r.g),r.b=mo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wa?lc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,u){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return cc("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return cc("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],o=[.3127,.329];return a.define({[fs]:{primaries:e,whitePoint:o,transfer:lc,toXYZ:jg,fromXYZ:Yg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:o,transfer:Ht,toXYZ:jg,fromXYZ:Yg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),a}const Lt=W1();function Yr(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function mo(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Ks;class X1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let o;if(e instanceof HTMLCanvasElement)o=e;else{Ks===void 0&&(Ks=uc("canvas")),Ks.width=e.width,Ks.height=e.height;const r=Ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),o=Ks}return o.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=uc("canvas");n.width=e.width,n.height=e.height;const o=n.getContext("2d");o.drawImage(e,0,0,e.width,e.height);const r=o.getImageData(0,0,e.width,e.height),s=r.data;for(let u=0;u<s.length;u++)s[u]=Yr(s[u]/255)*255;return o.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let o=0;o<n.length;o++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[o]=Math.floor(Yr(n[o]/255)*255):n[o]=Yr(n[o]);return{data:n,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let j1=0;class fp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Pl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const o={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let u=0,c=r.length;u<c;u++)r[u].isDataTexture?s.push(od(r[u].image)):s.push(od(r[u]))}else s=od(r);o.url=s}return n||(e.images[this.uuid]=o),o}}function od(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?X1.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}let Y1=0;const ld=new pe;class Un extends yo{constructor(e=Un.DEFAULT_IMAGE,n=Un.DEFAULT_MAPPING,o=Xr,r=Xr,s=Pn,u=ss,c=zi,d=mi,h=Un.DEFAULT_ANISOTROPY,p=wa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=Pl(),this.name="",this.source=new fp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=o,this.wrapT=r,this.magFilter=s,this.minFilter=u,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=d,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ld).x}get height(){return this.source.getSize(ld).y}get depth(){return this.source.getSize(ld).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const o=e[n];if(o===void 0){vt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){vt(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&o&&r.isVector2&&o.isVector2||r&&o&&r.isVector3&&o.isVector3||r&&o&&r.isMatrix3&&o.isMatrix3?r.copy(o):this[n]=o}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const o={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(o.userData=this.userData),n||(e.textures[this.uuid]=o),o}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oc:e.x=e.x-Math.floor(e.x);break;case Xr:e.x=e.x<0?0:1;break;case sh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oc:e.y=e.y-Math.floor(e.y);break;case Xr:e.y=e.y<0?0:1;break;case sh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Tv;Un.DEFAULT_ANISOTROPY=1;class Jt{constructor(e=0,n=0,o=0,r=1){Jt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=o,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,o,r){return this.x=e,this.y=n,this.z=o,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,o=this.y,r=this.z,s=this.w,u=e.elements;return this.x=u[0]*n+u[4]*o+u[8]*r+u[12]*s,this.y=u[1]*n+u[5]*o+u[9]*r+u[13]*s,this.z=u[2]*n+u[6]*o+u[10]*r+u[14]*s,this.w=u[3]*n+u[7]*o+u[11]*r+u[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,o,r,s;const d=e.elements,h=d[0],p=d[4],_=d[8],g=d[1],x=d[5],b=d[9],E=d[2],y=d[6],S=d[10];if(Math.abs(p-g)<.01&&Math.abs(_-E)<.01&&Math.abs(b-y)<.01){if(Math.abs(p+g)<.1&&Math.abs(_+E)<.1&&Math.abs(b+y)<.1&&Math.abs(h+x+S-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const R=(h+1)/2,A=(x+1)/2,L=(S+1)/2,I=(p+g)/4,D=(_+E)/4,M=(b+y)/4;return R>A&&R>L?R<.01?(o=0,r=.707106781,s=.707106781):(o=Math.sqrt(R),r=I/o,s=D/o):A>L?A<.01?(o=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),o=I/r,s=M/r):L<.01?(o=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),o=D/s,r=M/s),this.set(o,r,s,n),this}let w=Math.sqrt((y-b)*(y-b)+(_-E)*(_-E)+(g-p)*(g-p));return Math.abs(w)<.001&&(w=1),this.x=(y-b)/w,this.y=(_-E)/w,this.z=(g-p)/w,this.w=Math.acos((h+x+S-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ut(this.x,e.x,n.x),this.y=Ut(this.y,e.y,n.y),this.z=Ut(this.z,e.z,n.z),this.w=Ut(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ut(this.x,e,n),this.y=Ut(this.y,e,n),this.z=Ut(this.z,e,n),this.w=Ut(this.w,e,n),this}clampLength(e,n){const o=this.length();return this.divideScalar(o||1).multiplyScalar(Ut(o,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,o){return this.x=e.x+(n.x-e.x)*o,this.y=e.y+(n.y-e.y)*o,this.z=e.z+(n.z-e.z)*o,this.w=e.w+(n.w-e.w)*o,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class q1 extends yo{constructor(e=1,n=1,o={}){super(),o=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},o),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=o.depth,this.scissor=new Jt(0,0,e,n),this.scissorTest=!1,this.viewport=new Jt(0,0,e,n),this.textures=[];const r={width:e,height:n,depth:o.depth},s=new Un(r),u=o.count;for(let c=0;c<u;c++)this.textures[c]=s.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(o),this.depthBuffer=o.depthBuffer,this.stencilBuffer=o.stencilBuffer,this.resolveDepthBuffer=o.resolveDepthBuffer,this.resolveStencilBuffer=o.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=o.depthTexture,this.samples=o.samples,this.multiview=o.multiview}_setTextureOptions(e={}){const n={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let o=0;o<this.textures.length;o++)this.textures[o].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,o=1){if(this.width!==e||this.height!==n||this.depth!==o){this.width=e,this.height=n,this.depth=o;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=o,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,o=e.textures.length;n<o;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new fp(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Er extends q1{constructor(e=1,n=1,o={}){super(e,n,o),this.isWebGLRenderTarget=!0}}class Fv extends Un{constructor(e=null,n=1,o=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:o,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class K1 extends Un{constructor(e=null,n=1,o=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:o,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $t{constructor(e,n,o,r,s,u,c,d,h,p,_,g,x,b,E,y){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,o,r,s,u,c,d,h,p,_,g,x,b,E,y)}set(e,n,o,r,s,u,c,d,h,p,_,g,x,b,E,y){const S=this.elements;return S[0]=e,S[4]=n,S[8]=o,S[12]=r,S[1]=s,S[5]=u,S[9]=c,S[13]=d,S[2]=h,S[6]=p,S[10]=_,S[14]=g,S[3]=x,S[7]=b,S[11]=E,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(e){const n=this.elements,o=e.elements;return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=o[3],n[4]=o[4],n[5]=o[5],n[6]=o[6],n[7]=o[7],n[8]=o[8],n[9]=o[9],n[10]=o[10],n[11]=o[11],n[12]=o[12],n[13]=o[13],n[14]=o[14],n[15]=o[15],this}copyPosition(e){const n=this.elements,o=e.elements;return n[12]=o[12],n[13]=o[13],n[14]=o[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,o){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),o.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),o.setFromMatrixColumn(this,2),this)}makeBasis(e,n,o){return this.set(e.x,n.x,o.x,0,e.y,n.y,o.y,0,e.z,n.z,o.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,o=e.elements,r=1/Zs.setFromMatrixColumn(e,0).length(),s=1/Zs.setFromMatrixColumn(e,1).length(),u=1/Zs.setFromMatrixColumn(e,2).length();return n[0]=o[0]*r,n[1]=o[1]*r,n[2]=o[2]*r,n[3]=0,n[4]=o[4]*s,n[5]=o[5]*s,n[6]=o[6]*s,n[7]=0,n[8]=o[8]*u,n[9]=o[9]*u,n[10]=o[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,o=e.x,r=e.y,s=e.z,u=Math.cos(o),c=Math.sin(o),d=Math.cos(r),h=Math.sin(r),p=Math.cos(s),_=Math.sin(s);if(e.order==="XYZ"){const g=u*p,x=u*_,b=c*p,E=c*_;n[0]=d*p,n[4]=-d*_,n[8]=h,n[1]=x+b*h,n[5]=g-E*h,n[9]=-c*d,n[2]=E-g*h,n[6]=b+x*h,n[10]=u*d}else if(e.order==="YXZ"){const g=d*p,x=d*_,b=h*p,E=h*_;n[0]=g+E*c,n[4]=b*c-x,n[8]=u*h,n[1]=u*_,n[5]=u*p,n[9]=-c,n[2]=x*c-b,n[6]=E+g*c,n[10]=u*d}else if(e.order==="ZXY"){const g=d*p,x=d*_,b=h*p,E=h*_;n[0]=g-E*c,n[4]=-u*_,n[8]=b+x*c,n[1]=x+b*c,n[5]=u*p,n[9]=E-g*c,n[2]=-u*h,n[6]=c,n[10]=u*d}else if(e.order==="ZYX"){const g=u*p,x=u*_,b=c*p,E=c*_;n[0]=d*p,n[4]=b*h-x,n[8]=g*h+E,n[1]=d*_,n[5]=E*h+g,n[9]=x*h-b,n[2]=-h,n[6]=c*d,n[10]=u*d}else if(e.order==="YZX"){const g=u*d,x=u*h,b=c*d,E=c*h;n[0]=d*p,n[4]=E-g*_,n[8]=b*_+x,n[1]=_,n[5]=u*p,n[9]=-c*p,n[2]=-h*p,n[6]=x*_+b,n[10]=g-E*_}else if(e.order==="XZY"){const g=u*d,x=u*h,b=c*d,E=c*h;n[0]=d*p,n[4]=-_,n[8]=h*p,n[1]=g*_+E,n[5]=u*p,n[9]=x*_-b,n[2]=b*_-x,n[6]=c*p,n[10]=E*_+g}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z1,e,Q1)}lookAt(e,n,o){const r=this.elements;return Ri.subVectors(e,n),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),xa.crossVectors(o,Ri),xa.lengthSq()===0&&(Math.abs(o.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),xa.crossVectors(o,Ri)),xa.normalize(),Cu.crossVectors(Ri,xa),r[0]=xa.x,r[4]=Cu.x,r[8]=Ri.x,r[1]=xa.y,r[5]=Cu.y,r[9]=Ri.y,r[2]=xa.z,r[6]=Cu.z,r[10]=Ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const o=e.elements,r=n.elements,s=this.elements,u=o[0],c=o[4],d=o[8],h=o[12],p=o[1],_=o[5],g=o[9],x=o[13],b=o[2],E=o[6],y=o[10],S=o[14],w=o[3],R=o[7],A=o[11],L=o[15],I=r[0],D=r[4],M=r[8],U=r[12],X=r[1],z=r[5],O=r[9],V=r[13],G=r[2],Z=r[6],k=r[10],W=r[14],ae=r[3],J=r[7],ne=r[11],j=r[15];return s[0]=u*I+c*X+d*G+h*ae,s[4]=u*D+c*z+d*Z+h*J,s[8]=u*M+c*O+d*k+h*ne,s[12]=u*U+c*V+d*W+h*j,s[1]=p*I+_*X+g*G+x*ae,s[5]=p*D+_*z+g*Z+x*J,s[9]=p*M+_*O+g*k+x*ne,s[13]=p*U+_*V+g*W+x*j,s[2]=b*I+E*X+y*G+S*ae,s[6]=b*D+E*z+y*Z+S*J,s[10]=b*M+E*O+y*k+S*ne,s[14]=b*U+E*V+y*W+S*j,s[3]=w*I+R*X+A*G+L*ae,s[7]=w*D+R*z+A*Z+L*J,s[11]=w*M+R*O+A*k+L*ne,s[15]=w*U+R*V+A*W+L*j,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],o=e[4],r=e[8],s=e[12],u=e[1],c=e[5],d=e[9],h=e[13],p=e[2],_=e[6],g=e[10],x=e[14],b=e[3],E=e[7],y=e[11],S=e[15],w=d*x-h*g,R=c*x-h*_,A=c*g-d*_,L=u*x-h*p,I=u*g-d*p,D=u*_-c*p;return n*(E*w-y*R+S*A)-o*(b*w-y*L+S*I)+r*(b*R-E*L+S*D)-s*(b*A-E*I+y*D)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,o){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=o),this}invert(){const e=this.elements,n=e[0],o=e[1],r=e[2],s=e[3],u=e[4],c=e[5],d=e[6],h=e[7],p=e[8],_=e[9],g=e[10],x=e[11],b=e[12],E=e[13],y=e[14],S=e[15],w=n*c-o*u,R=n*d-r*u,A=n*h-s*u,L=o*d-r*c,I=o*h-s*c,D=r*h-s*d,M=p*E-_*b,U=p*y-g*b,X=p*S-x*b,z=_*y-g*E,O=_*S-x*E,V=g*S-x*y,G=w*V-R*O+A*z+L*X-I*U+D*M;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Z=1/G;return e[0]=(c*V-d*O+h*z)*Z,e[1]=(r*O-o*V-s*z)*Z,e[2]=(E*D-y*I+S*L)*Z,e[3]=(g*I-_*D-x*L)*Z,e[4]=(d*X-u*V-h*U)*Z,e[5]=(n*V-r*X+s*U)*Z,e[6]=(y*A-b*D-S*R)*Z,e[7]=(p*D-g*A+x*R)*Z,e[8]=(u*O-c*X+h*M)*Z,e[9]=(o*X-n*O-s*M)*Z,e[10]=(b*I-E*A+S*w)*Z,e[11]=(_*A-p*I-x*w)*Z,e[12]=(c*U-u*z-d*M)*Z,e[13]=(n*z-o*U+r*M)*Z,e[14]=(E*R-b*L-y*w)*Z,e[15]=(p*L-_*R+g*w)*Z,this}scale(e){const n=this.elements,o=e.x,r=e.y,s=e.z;return n[0]*=o,n[4]*=r,n[8]*=s,n[1]*=o,n[5]*=r,n[9]*=s,n[2]*=o,n[6]*=r,n[10]*=s,n[3]*=o,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],o=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,o,r))}makeTranslation(e,n,o){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,o,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),o=Math.sin(e);return this.set(1,0,0,0,0,n,-o,0,0,o,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),o=Math.sin(e);return this.set(n,0,o,0,0,1,0,0,-o,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),o=Math.sin(e);return this.set(n,-o,0,0,o,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const o=Math.cos(n),r=Math.sin(n),s=1-o,u=e.x,c=e.y,d=e.z,h=s*u,p=s*c;return this.set(h*u+o,h*c-r*d,h*d+r*c,0,h*c+r*d,p*c+o,p*d-r*u,0,h*d-r*c,p*d+r*u,s*d*d+o,0,0,0,0,1),this}makeScale(e,n,o){return this.set(e,0,0,0,0,n,0,0,0,0,o,0,0,0,0,1),this}makeShear(e,n,o,r,s,u){return this.set(1,o,s,0,e,1,u,0,n,r,1,0,0,0,0,1),this}compose(e,n,o){const r=this.elements,s=n._x,u=n._y,c=n._z,d=n._w,h=s+s,p=u+u,_=c+c,g=s*h,x=s*p,b=s*_,E=u*p,y=u*_,S=c*_,w=d*h,R=d*p,A=d*_,L=o.x,I=o.y,D=o.z;return r[0]=(1-(E+S))*L,r[1]=(x+A)*L,r[2]=(b-R)*L,r[3]=0,r[4]=(x-A)*I,r[5]=(1-(g+S))*I,r[6]=(y+w)*I,r[7]=0,r[8]=(b+R)*D,r[9]=(y-w)*D,r[10]=(1-(g+E))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,o){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return o.set(1,1,1),n.identity(),this;let u=Zs.set(r[0],r[1],r[2]).length();const c=Zs.set(r[4],r[5],r[6]).length(),d=Zs.set(r[8],r[9],r[10]).length();s<0&&(u=-u),Ki.copy(this);const h=1/u,p=1/c,_=1/d;return Ki.elements[0]*=h,Ki.elements[1]*=h,Ki.elements[2]*=h,Ki.elements[4]*=p,Ki.elements[5]*=p,Ki.elements[6]*=p,Ki.elements[8]*=_,Ki.elements[9]*=_,Ki.elements[10]*=_,n.setFromRotationMatrix(Ki),o.x=u,o.y=c,o.z=d,this}makePerspective(e,n,o,r,s,u,c=Mr,d=!1){const h=this.elements,p=2*s/(n-e),_=2*s/(o-r),g=(n+e)/(n-e),x=(o+r)/(o-r);let b,E;if(d)b=s/(u-s),E=u*s/(u-s);else if(c===Mr)b=-(u+s)/(u-s),E=-2*u*s/(u-s);else if(c===Tl)b=-u/(u-s),E=-u*s/(u-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=_,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=b,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,n,o,r,s,u,c=Mr,d=!1){const h=this.elements,p=2/(n-e),_=2/(o-r),g=-(n+e)/(n-e),x=-(o+r)/(o-r);let b,E;if(d)b=1/(u-s),E=u/(u-s);else if(c===Mr)b=-2/(u-s),E=-(u+s)/(u-s);else if(c===Tl)b=-1/(u-s),E=-s/(u-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=p,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=_,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=b,h[14]=E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const n=this.elements,o=e.elements;for(let r=0;r<16;r++)if(n[r]!==o[r])return!1;return!0}fromArray(e,n=0){for(let o=0;o<16;o++)this.elements[o]=e[o+n];return this}toArray(e=[],n=0){const o=this.elements;return e[n]=o[0],e[n+1]=o[1],e[n+2]=o[2],e[n+3]=o[3],e[n+4]=o[4],e[n+5]=o[5],e[n+6]=o[6],e[n+7]=o[7],e[n+8]=o[8],e[n+9]=o[9],e[n+10]=o[10],e[n+11]=o[11],e[n+12]=o[12],e[n+13]=o[13],e[n+14]=o[14],e[n+15]=o[15],e}}const Zs=new pe,Ki=new $t,Z1=new pe(0,0,0),Q1=new pe(1,1,1),xa=new pe,Cu=new pe,Ri=new pe,qg=new $t,Kg=new bo;class wr{constructor(e=0,n=0,o=0,r=wr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=o,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,o,r=this._order){return this._x=e,this._y=n,this._z=o,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,o=!0){const r=e.elements,s=r[0],u=r[4],c=r[8],d=r[1],h=r[5],p=r[9],_=r[2],g=r[6],x=r[10];switch(n){case"XYZ":this._y=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-u,s)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,x),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-_,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(d,s));break;case"ZYX":this._y=Math.asin(-Ut(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(d,s)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-_,s)):(this._x=0,this._y=Math.atan2(c,x));break;case"XZY":this._z=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-p,x),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,o===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,o){return qg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qg,n,o)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Kg.setFromEuler(this),this.setFromQuaternion(Kg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wr.DEFAULT_ORDER="XYZ";class wl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let J1=0;const Zg=new pe,Qs=new bo,Br=new $t,Ru=new pe,ul=new pe,$1=new pe,ey=new bo,Qg=new pe(1,0,0),Jg=new pe(0,1,0),$g=new pe(0,0,1),e0={type:"added"},ty={type:"removed"},Js={type:"childadded",child:null},ud={type:"childremoved",child:null};class Kn extends yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=Pl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kn.DEFAULT_UP.clone();const e=new pe,n=new wr,o=new bo,r=new pe(1,1,1);function s(){o.setFromEuler(n,!1)}function u(){n.setFromQuaternion(o,void 0,!1)}n._onChange(s),o._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:o},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new $t},normalMatrix:{value:new St}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Qs.setFromAxisAngle(e,n),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,n){return Qs.setFromAxisAngle(e,n),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Qg,e)}rotateY(e){return this.rotateOnAxis(Jg,e)}rotateZ(e){return this.rotateOnAxis($g,e)}translateOnAxis(e,n){return Zg.copy(e).applyQuaternion(this.quaternion),this.position.add(Zg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Qg,e)}translateY(e){return this.translateOnAxis(Jg,e)}translateZ(e){return this.translateOnAxis($g,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Br.copy(this.matrixWorld).invert())}lookAt(e,n,o){e.isVector3?Ru.copy(e):Ru.set(e,n,o);const r=this.parent;this.updateWorldMatrix(!0,!1),ul.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Br.lookAt(ul,Ru,this.up):Br.lookAt(Ru,ul,this.up),this.quaternion.setFromRotationMatrix(Br),r&&(Br.extractRotation(r.matrixWorld),Qs.setFromRotationMatrix(Br),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(e0),Js.child=e,this.dispatchEvent(Js),Js.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let o=0;o<arguments.length;o++)this.remove(arguments[o]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ty),ud.child=e,this.dispatchEvent(ud),ud.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Br.multiply(e.parent.matrixWorld)),e.applyMatrix4(Br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(e0),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let o=0,r=this.children.length;o<r;o++){const u=this.children[o].getObjectByProperty(e,n);if(u!==void 0)return u}}getObjectsByProperty(e,n,o=[]){this[e]===n&&o.push(this);const r=this.children;for(let s=0,u=r.length;s<u;s++)r[s].getObjectsByProperty(e,n,o);return o}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,e,$1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,ey,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let o=0,r=n.length;o<r;o++)n[o].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let o=0,r=n.length;o<r;o++)n[o].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,o=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*o-s[8]*r,s[13]+=o-s[1]*n-s[5]*o-s[9]*r,s[14]+=r-s[2]*n-s[6]*o-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let o=0,r=n.length;o<r;o++)n[o].updateMatrixWorld(e)}updateWorldMatrix(e,n){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,u=r.length;s<u;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",o={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},o.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){const d=c.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){const _=d[h];s(e.shapes,_)}else s(e.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const c=[];for(let d=0,h=this.material.length;d<h;d++)c.push(s(e.materials,this.material[d]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){const d=this.animations[c];r.animations.push(s(e.animations,d))}}if(n){const c=u(e.geometries),d=u(e.materials),h=u(e.textures),p=u(e.images),_=u(e.shapes),g=u(e.skeletons),x=u(e.animations),b=u(e.nodes);c.length>0&&(o.geometries=c),d.length>0&&(o.materials=d),h.length>0&&(o.textures=h),p.length>0&&(o.images=p),_.length>0&&(o.shapes=_),g.length>0&&(o.skeletons=g),x.length>0&&(o.animations=x),b.length>0&&(o.nodes=b)}return o.object=r,o;function u(c){const d=[];for(const h in c){const p=c[h];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let o=0;o<e.children.length;o++){const r=e.children[o];this.add(r.clone())}return this}}Kn.DEFAULT_UP=new pe(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class fo extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ny={type:"move"};class cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new pe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new pe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new pe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new pe),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const o of e.hand.values())this._getHandJoint(n,o)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,o){let r=null,s=null,u=null;const c=this._targetRay,d=this._grip,h=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const E of e.hand.values()){const y=n.getJointPose(E,o),S=this._getHandJoint(h,E);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const p=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],g=p.position.distanceTo(_.position),x=.02,b=.005;h.inputState.pinching&&g>x+b?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=x-b&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,o),s!==null&&(d.matrix.fromArray(s.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,s.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(s.linearVelocity)):d.hasLinearVelocity=!1,s.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(s.angularVelocity)):d.hasAngularVelocity=!1));c!==null&&(r=n.getPose(e.targetRaySpace,o),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(ny)))}return c!==null&&(c.visible=r!==null),d!==null&&(d.visible=s!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const o=new fo;o.matrixAutoUpdate=!1,o.visible=!1,e.joints[n.jointName]=o,e.add(o)}return e.joints[n.jointName]}}const Nv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sa={h:0,s:0,l:0},Pu={h:0,s:0,l:0};function fd(a,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?a+(e-a)*6*n:n<1/2?e:n<2/3?a+(e-a)*6*(2/3-n):a}class Rt{constructor(e,n,o){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,o)}set(e,n,o){if(n===void 0&&o===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,o);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,n),this}setRGB(e,n,o,r=Lt.workingColorSpace){return this.r=e,this.g=n,this.b=o,Lt.colorSpaceToWorking(this,r),this}setHSL(e,n,o,r=Lt.workingColorSpace){if(e=H1(e,1),n=Ut(n,0,1),o=Ut(o,0,1),n===0)this.r=this.g=this.b=o;else{const s=o<=.5?o*(1+n):o+n-o*n,u=2*o-s;this.r=fd(u,s,e+1/3),this.g=fd(u,s,e),this.b=fd(u,s,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,n=ti){function o(s){s!==void 0&&parseFloat(s)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const u=r[1],c=r[2];switch(u){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return o(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return o(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return o(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:vt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],u=s.length;if(u===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(s,16),n);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ti){const o=Nv[e.toLowerCase()];return o!==void 0?this.setHex(o,n):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Lt.workingToColorSpace(qn.copy(this),e),Math.round(Ut(qn.r*255,0,255))*65536+Math.round(Ut(qn.g*255,0,255))*256+Math.round(Ut(qn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Lt.workingColorSpace){Lt.workingToColorSpace(qn.copy(this),n);const o=qn.r,r=qn.g,s=qn.b,u=Math.max(o,r,s),c=Math.min(o,r,s);let d,h;const p=(c+u)/2;if(c===u)d=0,h=0;else{const _=u-c;switch(h=p<=.5?_/(u+c):_/(2-u-c),u){case o:d=(r-s)/_+(r<s?6:0);break;case r:d=(s-o)/_+2;break;case s:d=(o-r)/_+4;break}d/=6}return e.h=d,e.s=h,e.l=p,e}getRGB(e,n=Lt.workingColorSpace){return Lt.workingToColorSpace(qn.copy(this),n),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=ti){Lt.workingToColorSpace(qn.copy(this),e);const n=qn.r,o=qn.g,r=qn.b;return e!==ti?`color(${e} ${n.toFixed(3)} ${o.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(o*255)},${Math.round(r*255)})`}offsetHSL(e,n,o){return this.getHSL(Sa),this.setHSL(Sa.h+e,Sa.s+n,Sa.l+o)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,o){return this.r=e.r+(n.r-e.r)*o,this.g=e.g+(n.g-e.g)*o,this.b=e.b+(n.b-e.b)*o,this}lerpHSL(e,n){this.getHSL(Sa),e.getHSL(Pu);const o=rd(Sa.h,Pu.h,n),r=rd(Sa.s,Pu.s,n),s=rd(Sa.l,Pu.l,n);return this.setHSL(o,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,o=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*o+s[6]*r,this.g=s[1]*n+s[4]*o+s[7]*r,this.b=s[2]*n+s[5]*o+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qn=new Rt;Rt.NAMES=Nv;class iy extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Zi=new pe,zr=new pe,dd=new pe,Gr=new pe,$s=new pe,eo=new pe,t0=new pe,hd=new pe,pd=new pe,md=new pe,gd=new Jt,vd=new Jt,_d=new Jt;class Ji{constructor(e=new pe,n=new pe,o=new pe){this.a=e,this.b=n,this.c=o}static getNormal(e,n,o,r){r.subVectors(o,n),Zi.subVectors(e,n),r.cross(Zi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,o,r,s){Zi.subVectors(r,n),zr.subVectors(o,n),dd.subVectors(e,n);const u=Zi.dot(Zi),c=Zi.dot(zr),d=Zi.dot(dd),h=zr.dot(zr),p=zr.dot(dd),_=u*h-c*c;if(_===0)return s.set(0,0,0),null;const g=1/_,x=(h*d-c*p)*g,b=(u*p-c*d)*g;return s.set(1-x-b,b,x)}static containsPoint(e,n,o,r){return this.getBarycoord(e,n,o,r,Gr)===null?!1:Gr.x>=0&&Gr.y>=0&&Gr.x+Gr.y<=1}static getInterpolation(e,n,o,r,s,u,c,d){return this.getBarycoord(e,n,o,r,Gr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(s,Gr.x),d.addScaledVector(u,Gr.y),d.addScaledVector(c,Gr.z),d)}static getInterpolatedAttribute(e,n,o,r,s,u){return gd.setScalar(0),vd.setScalar(0),_d.setScalar(0),gd.fromBufferAttribute(e,n),vd.fromBufferAttribute(e,o),_d.fromBufferAttribute(e,r),u.setScalar(0),u.addScaledVector(gd,s.x),u.addScaledVector(vd,s.y),u.addScaledVector(_d,s.z),u}static isFrontFacing(e,n,o,r){return Zi.subVectors(o,n),zr.subVectors(e,n),Zi.cross(zr).dot(r)<0}set(e,n,o){return this.a.copy(e),this.b.copy(n),this.c.copy(o),this}setFromPointsAndIndices(e,n,o,r){return this.a.copy(e[n]),this.b.copy(e[o]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,o,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,o),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),zr.subVectors(this.a,this.b),Zi.cross(zr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ji.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ji.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,o,r,s){return Ji.getInterpolation(e,this.a,this.b,this.c,n,o,r,s)}containsPoint(e){return Ji.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ji.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const o=this.a,r=this.b,s=this.c;let u,c;$s.subVectors(r,o),eo.subVectors(s,o),hd.subVectors(e,o);const d=$s.dot(hd),h=eo.dot(hd);if(d<=0&&h<=0)return n.copy(o);pd.subVectors(e,r);const p=$s.dot(pd),_=eo.dot(pd);if(p>=0&&_<=p)return n.copy(r);const g=d*_-p*h;if(g<=0&&d>=0&&p<=0)return u=d/(d-p),n.copy(o).addScaledVector($s,u);md.subVectors(e,s);const x=$s.dot(md),b=eo.dot(md);if(b>=0&&x<=b)return n.copy(s);const E=x*h-d*b;if(E<=0&&h>=0&&b<=0)return c=h/(h-b),n.copy(o).addScaledVector(eo,c);const y=p*b-x*_;if(y<=0&&_-p>=0&&x-b>=0)return t0.subVectors(s,r),c=(_-p)/(_-p+(x-b)),n.copy(r).addScaledVector(t0,c);const S=1/(y+E+g);return u=E*S,c=g*S,n.copy(o).addScaledVector($s,u).addScaledVector(eo,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ds{constructor(e=new pe(1/0,1/0,1/0),n=new pe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,o=e.length;n<o;n+=3)this.expandByPoint(Qi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,o=e.count;n<o;n++)this.expandByPoint(Qi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,o=e.length;n<o;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const o=Qi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(o),this.max.copy(e).add(o),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const o=e.geometry;if(o!==void 0){const s=o.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let u=0,c=s.count;u<c;u++)e.isMesh===!0?e.getVertexPosition(u,Qi):Qi.fromBufferAttribute(s,u),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uu.copy(e.boundingBox)):(o.boundingBox===null&&o.computeBoundingBox(),Uu.copy(o.boundingBox)),Uu.applyMatrix4(e.matrixWorld),this.union(Uu)}const r=e.children;for(let s=0,u=r.length;s<u;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,o;return e.normal.x>0?(n=e.normal.x*this.min.x,o=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,o=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,o+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,o+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,o+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,o+=e.normal.z*this.min.z),n<=-e.constant&&o>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cl),Du.subVectors(this.max,cl),to.subVectors(e.a,cl),no.subVectors(e.b,cl),io.subVectors(e.c,cl),ya.subVectors(no,to),ba.subVectors(io,no),Za.subVectors(to,io);let n=[0,-ya.z,ya.y,0,-ba.z,ba.y,0,-Za.z,Za.y,ya.z,0,-ya.x,ba.z,0,-ba.x,Za.z,0,-Za.x,-ya.y,ya.x,0,-ba.y,ba.x,0,-Za.y,Za.x,0];return!xd(n,to,no,io,Du)||(n=[1,0,0,0,1,0,0,0,1],!xd(n,to,no,io,Du))?!1:(Lu.crossVectors(ya,ba),n=[Lu.x,Lu.y,Lu.z],xd(n,to,no,io,Du))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vr=[new pe,new pe,new pe,new pe,new pe,new pe,new pe,new pe],Qi=new pe,Uu=new ds,to=new pe,no=new pe,io=new pe,ya=new pe,ba=new pe,Za=new pe,cl=new pe,Du=new pe,Lu=new pe,Qa=new pe;function xd(a,e,n,o,r){for(let s=0,u=a.length-3;s<=u;s+=3){Qa.fromArray(a,s);const c=r.x*Math.abs(Qa.x)+r.y*Math.abs(Qa.y)+r.z*Math.abs(Qa.z),d=e.dot(Qa),h=n.dot(Qa),p=o.dot(Qa);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>c)return!1}return!0}const mn=new pe,Iu=new Pt;let ry=0;class er{constructor(e,n,o=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ry++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=o,this.usage=Gg,this.updateRanges=[],this.gpuType=br,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,o){e*=this.itemSize,o*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[o+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,o=this.count;n<o;n++)Iu.fromBufferAttribute(this,n),Iu.applyMatrix3(e),this.setXY(n,Iu.x,Iu.y);else if(this.itemSize===3)for(let n=0,o=this.count;n<o;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix3(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let n=0,o=this.count;n<o;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix4(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let n=0,o=this.count;n<o;n++)mn.fromBufferAttribute(this,n),mn.applyNormalMatrix(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let n=0,o=this.count;n<o;n++)mn.fromBufferAttribute(this,n),mn.transformDirection(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let o=this.array[e*this.itemSize+n];return this.normalized&&(o=ll(o,this.array)),o}setComponent(e,n,o){return this.normalized&&(o=hi(o,this.array)),this.array[e*this.itemSize+n]=o,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ll(n,this.array)),n}setX(e,n){return this.normalized&&(n=hi(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ll(n,this.array)),n}setY(e,n){return this.normalized&&(n=hi(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ll(n,this.array)),n}setZ(e,n){return this.normalized&&(n=hi(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ll(n,this.array)),n}setW(e,n){return this.normalized&&(n=hi(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,o){return e*=this.itemSize,this.normalized&&(n=hi(n,this.array),o=hi(o,this.array)),this.array[e+0]=n,this.array[e+1]=o,this}setXYZ(e,n,o,r){return e*=this.itemSize,this.normalized&&(n=hi(n,this.array),o=hi(o,this.array),r=hi(r,this.array)),this.array[e+0]=n,this.array[e+1]=o,this.array[e+2]=r,this}setXYZW(e,n,o,r,s){return e*=this.itemSize,this.normalized&&(n=hi(n,this.array),o=hi(o,this.array),r=hi(r,this.array),s=hi(s,this.array)),this.array[e+0]=n,this.array[e+1]=o,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gg&&(e.usage=this.usage),e}}class Ov extends er{constructor(e,n,o){super(new Uint16Array(e),n,o)}}class kv extends er{constructor(e,n,o){super(new Uint32Array(e),n,o)}}class qr extends er{constructor(e,n,o){super(new Float32Array(e),n,o)}}const ay=new ds,fl=new pe,Sd=new pe;class vc{constructor(e=new pe,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const o=this.center;n!==void 0?o.copy(n):ay.setFromPoints(e).getCenter(o);let r=0;for(let s=0,u=e.length;s<u;s++)r=Math.max(r,o.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const o=this.center.distanceToSquared(e);return n.copy(e),o>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fl.subVectors(e,this.center);const n=fl.lengthSq();if(n>this.radius*this.radius){const o=Math.sqrt(n),r=(o-this.radius)*.5;this.center.addScaledVector(fl,r/o),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fl.copy(e.center).add(Sd)),this.expandByPoint(fl.copy(e.center).sub(Sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let sy=0;const ki=new $t,yd=new Kn,ro=new pe,Pi=new ds,dl=new ds,Rn=new pe;class Ar extends yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=Pl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(B1(e)?kv:Ov)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,o=0){this.groups.push({start:e,count:n,materialIndex:o})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const o=this.attributes.normal;if(o!==void 0){const s=new St().getNormalMatrix(e);o.applyNormalMatrix(s),o.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,n,o){return ki.makeTranslation(e,n,o),this.applyMatrix4(ki),this}scale(e,n,o){return ki.makeScale(e,n,o),this.applyMatrix4(ki),this}lookAt(e){return yd.lookAt(e),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const o=[];for(let r=0,s=e.length;r<s;r++){const u=e[r];o.push(u.x,u.y,u.z||0)}this.setAttribute("position",new qr(o,3))}else{const o=Math.min(e.length,n.count);for(let r=0;r<o;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new pe(-1/0,-1/0,-1/0),new pe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let o=0,r=n.length;o<r;o++){const s=n[o];Pi.setFromBufferAttribute(s),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new pe,1/0);return}if(e){const o=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),n)for(let s=0,u=n.length;s<u;s++){const c=n[s];dl.setFromBufferAttribute(c),this.morphTargetsRelative?(Rn.addVectors(Pi.min,dl.min),Pi.expandByPoint(Rn),Rn.addVectors(Pi.max,dl.max),Pi.expandByPoint(Rn)):(Pi.expandByPoint(dl.min),Pi.expandByPoint(dl.max))}Pi.getCenter(o);let r=0;for(let s=0,u=e.count;s<u;s++)Rn.fromBufferAttribute(e,s),r=Math.max(r,o.distanceToSquared(Rn));if(n)for(let s=0,u=n.length;s<u;s++){const c=n[s],d=this.morphTargetsRelative;for(let h=0,p=c.count;h<p;h++)Rn.fromBufferAttribute(c,h),d&&(ro.fromBufferAttribute(e,h),Rn.add(ro)),r=Math.max(r,o.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const o=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new er(new Float32Array(4*o.count),4));const u=this.getAttribute("tangent"),c=[],d=[];for(let M=0;M<o.count;M++)c[M]=new pe,d[M]=new pe;const h=new pe,p=new pe,_=new pe,g=new Pt,x=new Pt,b=new Pt,E=new pe,y=new pe;function S(M,U,X){h.fromBufferAttribute(o,M),p.fromBufferAttribute(o,U),_.fromBufferAttribute(o,X),g.fromBufferAttribute(s,M),x.fromBufferAttribute(s,U),b.fromBufferAttribute(s,X),p.sub(h),_.sub(h),x.sub(g),b.sub(g);const z=1/(x.x*b.y-b.x*x.y);isFinite(z)&&(E.copy(p).multiplyScalar(b.y).addScaledVector(_,-x.y).multiplyScalar(z),y.copy(_).multiplyScalar(x.x).addScaledVector(p,-b.x).multiplyScalar(z),c[M].add(E),c[U].add(E),c[X].add(E),d[M].add(y),d[U].add(y),d[X].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let M=0,U=w.length;M<U;++M){const X=w[M],z=X.start,O=X.count;for(let V=z,G=z+O;V<G;V+=3)S(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const R=new pe,A=new pe,L=new pe,I=new pe;function D(M){L.fromBufferAttribute(r,M),I.copy(L);const U=c[M];R.copy(U),R.sub(L.multiplyScalar(L.dot(U))).normalize(),A.crossVectors(I,U);const z=A.dot(d[M])<0?-1:1;u.setXYZW(M,R.x,R.y,R.z,z)}for(let M=0,U=w.length;M<U;++M){const X=w[M],z=X.start,O=X.count;for(let V=z,G=z+O;V<G;V+=3)D(e.getX(V+0)),D(e.getX(V+1)),D(e.getX(V+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let o=this.getAttribute("normal");if(o===void 0)o=new er(new Float32Array(n.count*3),3),this.setAttribute("normal",o);else for(let g=0,x=o.count;g<x;g++)o.setXYZ(g,0,0,0);const r=new pe,s=new pe,u=new pe,c=new pe,d=new pe,h=new pe,p=new pe,_=new pe;if(e)for(let g=0,x=e.count;g<x;g+=3){const b=e.getX(g+0),E=e.getX(g+1),y=e.getX(g+2);r.fromBufferAttribute(n,b),s.fromBufferAttribute(n,E),u.fromBufferAttribute(n,y),p.subVectors(u,s),_.subVectors(r,s),p.cross(_),c.fromBufferAttribute(o,b),d.fromBufferAttribute(o,E),h.fromBufferAttribute(o,y),c.add(p),d.add(p),h.add(p),o.setXYZ(b,c.x,c.y,c.z),o.setXYZ(E,d.x,d.y,d.z),o.setXYZ(y,h.x,h.y,h.z)}else for(let g=0,x=n.count;g<x;g+=3)r.fromBufferAttribute(n,g+0),s.fromBufferAttribute(n,g+1),u.fromBufferAttribute(n,g+2),p.subVectors(u,s),_.subVectors(r,s),p.cross(_),o.setXYZ(g+0,p.x,p.y,p.z),o.setXYZ(g+1,p.x,p.y,p.z),o.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),o.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,o=e.count;n<o;n++)Rn.fromBufferAttribute(e,n),Rn.normalize(),e.setXYZ(n,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function e(c,d){const h=c.array,p=c.itemSize,_=c.normalized,g=new h.constructor(d.length*p);let x=0,b=0;for(let E=0,y=d.length;E<y;E++){c.isInterleavedBufferAttribute?x=d[E]*c.data.stride+c.offset:x=d[E]*p;for(let S=0;S<p;S++)g[b++]=h[x++]}return new er(g,p,_)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ar,o=this.index.array,r=this.attributes;for(const c in r){const d=r[c],h=e(d,o);n.setAttribute(c,h)}const s=this.morphAttributes;for(const c in s){const d=[],h=s[c];for(let p=0,_=h.length;p<_;p++){const g=h[p],x=e(g,o);d.push(x)}n.morphAttributes[c]=d}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let c=0,d=u.length;c<d;c++){const h=u[c];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const o=this.attributes;for(const d in o){const h=o[d];e.data.attributes[d]=h.toJSON(e.data)}const r={};let s=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],p=[];for(let _=0,g=h.length;_<g;_++){const x=h[_];p.push(x.toJSON(e.data))}p.length>0&&(r[d]=p,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const o=e.index;o!==null&&this.setIndex(o.clone());const r=e.attributes;for(const h in r){const p=r[h];this.setAttribute(h,p.clone(n))}const s=e.morphAttributes;for(const h in s){const p=[],_=s[h];for(let g=0,x=_.length;g<x;g++)p.push(_[g].clone(n));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,p=u.length;h<p;h++){const _=u[h];this.addGroup(_.start,_.count,_.materialIndex)}const c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let oy=0;class Ul extends yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=Pl(),this.name="",this.type="Material",this.blending=po,this.side=Ra,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qd,this.blendDst=Jd,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const o=e[n];if(o===void 0){vt(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){vt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(o):r&&r.isVector3&&o&&o.isVector3?r.copy(o):this[n]=o}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const o={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.color&&this.color.isColor&&(o.color=this.color.getHex()),this.roughness!==void 0&&(o.roughness=this.roughness),this.metalness!==void 0&&(o.metalness=this.metalness),this.sheen!==void 0&&(o.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(o.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(o.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(o.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(o.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(o.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(o.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(o.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(o.shininess=this.shininess),this.clearcoat!==void 0&&(o.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(o.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(o.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(o.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(o.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,o.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(o.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(o.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(o.dispersion=this.dispersion),this.iridescence!==void 0&&(o.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(o.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(o.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(o.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(o.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(o.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(o.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(o.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(o.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(o.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(o.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(o.lightMap=this.lightMap.toJSON(e).uuid,o.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(o.aoMap=this.aoMap.toJSON(e).uuid,o.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(o.bumpMap=this.bumpMap.toJSON(e).uuid,o.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(o.normalMap=this.normalMap.toJSON(e).uuid,o.normalMapType=this.normalMapType,o.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(o.displacementMap=this.displacementMap.toJSON(e).uuid,o.displacementScale=this.displacementScale,o.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(o.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(o.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(o.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(o.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(o.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(o.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(o.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(o.combine=this.combine)),this.envMapRotation!==void 0&&(o.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(o.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(o.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(o.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(o.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(o.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(o.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(o.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(o.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(o.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(o.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(o.size=this.size),this.shadowSide!==null&&(o.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(o.sizeAttenuation=this.sizeAttenuation),this.blending!==po&&(o.blending=this.blending),this.side!==Ra&&(o.side=this.side),this.vertexColors===!0&&(o.vertexColors=!0),this.opacity<1&&(o.opacity=this.opacity),this.transparent===!0&&(o.transparent=!0),this.blendSrc!==Qd&&(o.blendSrc=this.blendSrc),this.blendDst!==Jd&&(o.blendDst=this.blendDst),this.blendEquation!==rs&&(o.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(o.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(o.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(o.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(o.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(o.blendAlpha=this.blendAlpha),this.depthFunc!==vo&&(o.depthFunc=this.depthFunc),this.depthTest===!1&&(o.depthTest=this.depthTest),this.depthWrite===!1&&(o.depthWrite=this.depthWrite),this.colorWrite===!1&&(o.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(o.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zg&&(o.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(o.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(o.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(o.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(o.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(o.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(o.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(o.rotation=this.rotation),this.polygonOffset===!0&&(o.polygonOffset=!0),this.polygonOffsetFactor!==0&&(o.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(o.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(o.linewidth=this.linewidth),this.dashSize!==void 0&&(o.dashSize=this.dashSize),this.gapSize!==void 0&&(o.gapSize=this.gapSize),this.scale!==void 0&&(o.scale=this.scale),this.dithering===!0&&(o.dithering=!0),this.alphaTest>0&&(o.alphaTest=this.alphaTest),this.alphaHash===!0&&(o.alphaHash=!0),this.alphaToCoverage===!0&&(o.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(o.premultipliedAlpha=!0),this.forceSinglePass===!0&&(o.forceSinglePass=!0),this.allowOverride===!1&&(o.allowOverride=!1),this.wireframe===!0&&(o.wireframe=!0),this.wireframeLinewidth>1&&(o.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(o.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(o.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(o.flatShading=!0),this.visible===!1&&(o.visible=!1),this.toneMapped===!1&&(o.toneMapped=!1),this.fog===!1&&(o.fog=!1),Object.keys(this.userData).length>0&&(o.userData=this.userData);function r(s){const u=[];for(const c in s){const d=s[c];delete d.metadata,u.push(d)}return u}if(n){const s=r(e.textures),u=r(e.images);s.length>0&&(o.textures=s),u.length>0&&(o.images=u)}return o}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let o=null;if(n!==null){const r=n.length;o=new Array(r);for(let s=0;s!==r;++s)o[s]=n[s].clone()}return this.clippingPlanes=o,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Hr=new pe,bd=new pe,Fu=new pe,Ma=new pe,Md=new pe,Nu=new pe,Ed=new pe;class Bv{constructor(e=new pe,n=new pe(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const o=n.dot(this.direction);return o<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,o)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Hr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,n),Hr.distanceToSquared(e))}distanceSqToSegment(e,n,o,r){bd.copy(e).add(n).multiplyScalar(.5),Fu.copy(n).sub(e).normalize(),Ma.copy(this.origin).sub(bd);const s=e.distanceTo(n)*.5,u=-this.direction.dot(Fu),c=Ma.dot(this.direction),d=-Ma.dot(Fu),h=Ma.lengthSq(),p=Math.abs(1-u*u);let _,g,x,b;if(p>0)if(_=u*d-c,g=u*c-d,b=s*p,_>=0)if(g>=-b)if(g<=b){const E=1/p;_*=E,g*=E,x=_*(_+u*g+2*c)+g*(u*_+g+2*d)+h}else g=s,_=Math.max(0,-(u*g+c)),x=-_*_+g*(g+2*d)+h;else g=-s,_=Math.max(0,-(u*g+c)),x=-_*_+g*(g+2*d)+h;else g<=-b?(_=Math.max(0,-(-u*s+c)),g=_>0?-s:Math.min(Math.max(-s,-d),s),x=-_*_+g*(g+2*d)+h):g<=b?(_=0,g=Math.min(Math.max(-s,-d),s),x=g*(g+2*d)+h):(_=Math.max(0,-(u*s+c)),g=_>0?s:Math.min(Math.max(-s,-d),s),x=-_*_+g*(g+2*d)+h);else g=u>0?-s:s,_=Math.max(0,-(u*g+c)),x=-_*_+g*(g+2*d)+h;return o&&o.copy(this.origin).addScaledVector(this.direction,_),r&&r.copy(bd).addScaledVector(Fu,g),x}intersectSphere(e,n){Hr.subVectors(e.center,this.origin);const o=Hr.dot(this.direction),r=Hr.dot(Hr)-o*o,s=e.radius*e.radius;if(r>s)return null;const u=Math.sqrt(s-r),c=o-u,d=o+u;return d<0?null:c<0?this.at(d,n):this.at(c,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const o=-(this.origin.dot(e.normal)+e.constant)/n;return o>=0?o:null}intersectPlane(e,n){const o=this.distanceToPlane(e);return o===null?null:this.at(o,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let o,r,s,u,c,d;const h=1/this.direction.x,p=1/this.direction.y,_=1/this.direction.z,g=this.origin;return h>=0?(o=(e.min.x-g.x)*h,r=(e.max.x-g.x)*h):(o=(e.max.x-g.x)*h,r=(e.min.x-g.x)*h),p>=0?(s=(e.min.y-g.y)*p,u=(e.max.y-g.y)*p):(s=(e.max.y-g.y)*p,u=(e.min.y-g.y)*p),o>u||s>r||((s>o||isNaN(o))&&(o=s),(u<r||isNaN(r))&&(r=u),_>=0?(c=(e.min.z-g.z)*_,d=(e.max.z-g.z)*_):(c=(e.max.z-g.z)*_,d=(e.min.z-g.z)*_),o>d||c>r)||((c>o||o!==o)&&(o=c),(d<r||r!==r)&&(r=d),r<0)?null:this.at(o>=0?o:r,n)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,n,o,r,s){Md.subVectors(n,e),Nu.subVectors(o,e),Ed.crossVectors(Md,Nu);let u=this.direction.dot(Ed),c;if(u>0){if(r)return null;c=1}else if(u<0)c=-1,u=-u;else return null;Ma.subVectors(this.origin,e);const d=c*this.direction.dot(Nu.crossVectors(Ma,Nu));if(d<0)return null;const h=c*this.direction.dot(Md.cross(Ma));if(h<0||d+h>u)return null;const p=-c*Ma.dot(Ed);return p<0?null:this.at(p/u,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dp extends Ul{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=_v,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const n0=new $t,Ja=new Bv,Ou=new vc,i0=new pe,ku=new pe,Bu=new pe,zu=new pe,Td=new pe,Gu=new pe,r0=new pe,Vu=new pe;class ni extends Kn{constructor(e=new Ar,n=new dp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,o=Object.keys(n);if(o.length>0){const r=n[o[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,u=r.length;s<u;s++){const c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,n){const o=this.geometry,r=o.attributes.position,s=o.morphAttributes.position,u=o.morphTargetsRelative;n.fromBufferAttribute(r,e);const c=this.morphTargetInfluences;if(s&&c){Gu.set(0,0,0);for(let d=0,h=s.length;d<h;d++){const p=c[d],_=s[d];p!==0&&(Td.fromBufferAttribute(_,e),u?Gu.addScaledVector(Td,p):Gu.addScaledVector(Td.sub(n),p))}n.add(Gu)}return n}raycast(e,n){const o=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(o.boundingSphere===null&&o.computeBoundingSphere(),Ou.copy(o.boundingSphere),Ou.applyMatrix4(s),Ja.copy(e.ray).recast(e.near),!(Ou.containsPoint(Ja.origin)===!1&&(Ja.intersectSphere(Ou,i0)===null||Ja.origin.distanceToSquared(i0)>(e.far-e.near)**2))&&(n0.copy(s).invert(),Ja.copy(e.ray).applyMatrix4(n0),!(o.boundingBox!==null&&Ja.intersectsBox(o.boundingBox)===!1)&&this._computeIntersections(e,n,Ja)))}_computeIntersections(e,n,o){let r;const s=this.geometry,u=this.material,c=s.index,d=s.attributes.position,h=s.attributes.uv,p=s.attributes.uv1,_=s.attributes.normal,g=s.groups,x=s.drawRange;if(c!==null)if(Array.isArray(u))for(let b=0,E=g.length;b<E;b++){const y=g[b],S=u[y.materialIndex],w=Math.max(y.start,x.start),R=Math.min(c.count,Math.min(y.start+y.count,x.start+x.count));for(let A=w,L=R;A<L;A+=3){const I=c.getX(A),D=c.getX(A+1),M=c.getX(A+2);r=Hu(this,S,e,o,h,p,_,I,D,M),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=y.materialIndex,n.push(r))}}else{const b=Math.max(0,x.start),E=Math.min(c.count,x.start+x.count);for(let y=b,S=E;y<S;y+=3){const w=c.getX(y),R=c.getX(y+1),A=c.getX(y+2);r=Hu(this,u,e,o,h,p,_,w,R,A),r&&(r.faceIndex=Math.floor(y/3),n.push(r))}}else if(d!==void 0)if(Array.isArray(u))for(let b=0,E=g.length;b<E;b++){const y=g[b],S=u[y.materialIndex],w=Math.max(y.start,x.start),R=Math.min(d.count,Math.min(y.start+y.count,x.start+x.count));for(let A=w,L=R;A<L;A+=3){const I=A,D=A+1,M=A+2;r=Hu(this,S,e,o,h,p,_,I,D,M),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=y.materialIndex,n.push(r))}}else{const b=Math.max(0,x.start),E=Math.min(d.count,x.start+x.count);for(let y=b,S=E;y<S;y+=3){const w=y,R=y+1,A=y+2;r=Hu(this,u,e,o,h,p,_,w,R,A),r&&(r.faceIndex=Math.floor(y/3),n.push(r))}}}}function ly(a,e,n,o,r,s,u,c){let d;if(e.side===gi?d=o.intersectTriangle(u,s,r,!0,c):d=o.intersectTriangle(r,s,u,e.side===Ra,c),d===null)return null;Vu.copy(c),Vu.applyMatrix4(a.matrixWorld);const h=n.ray.origin.distanceTo(Vu);return h<n.near||h>n.far?null:{distance:h,point:Vu.clone(),object:a}}function Hu(a,e,n,o,r,s,u,c,d,h){a.getVertexPosition(c,ku),a.getVertexPosition(d,Bu),a.getVertexPosition(h,zu);const p=ly(a,e,n,o,ku,Bu,zu,r0);if(p){const _=new pe;Ji.getBarycoord(r0,ku,Bu,zu,_),r&&(p.uv=Ji.getInterpolatedAttribute(r,c,d,h,_,new Pt)),s&&(p.uv1=Ji.getInterpolatedAttribute(s,c,d,h,_,new Pt)),u&&(p.normal=Ji.getInterpolatedAttribute(u,c,d,h,_,new pe),p.normal.dot(o.direction)>0&&p.normal.multiplyScalar(-1));const g={a:c,b:d,c:h,normal:new pe,materialIndex:0};Ji.getNormal(ku,Bu,zu,g.normal),p.face=g,p.barycoord=_}return p}class zv extends Un{constructor(e=null,n=1,o=1,r,s,u,c,d,h=Vn,p=Vn,_,g){super(null,u,c,d,h,p,r,s,_,g),this.isDataTexture=!0,this.image={data:e,width:n,height:o},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class uy extends er{constructor(e,n,o,r=1){super(e,n,o),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const wd=new pe,cy=new pe,fy=new St;class is{constructor(e=new pe(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,o,r){return this.normal.set(e,n,o),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,o){const r=wd.subVectors(o,n).cross(cy.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const o=e.delta(wd),r=this.normal.dot(o);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(o,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),o=this.distanceToPoint(e.end);return n<0&&o>0||o<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const o=n||fy.getNormalMatrix(e),r=this.coplanarPoint(wd).applyMatrix4(e),s=this.normal.applyMatrix3(o).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $a=new vc,dy=new Pt(.5,.5),Wu=new pe;class hp{constructor(e=new is,n=new is,o=new is,r=new is,s=new is,u=new is){this.planes=[e,n,o,r,s,u]}set(e,n,o,r,s,u){const c=this.planes;return c[0].copy(e),c[1].copy(n),c[2].copy(o),c[3].copy(r),c[4].copy(s),c[5].copy(u),this}copy(e){const n=this.planes;for(let o=0;o<6;o++)n[o].copy(e.planes[o]);return this}setFromProjectionMatrix(e,n=Mr,o=!1){const r=this.planes,s=e.elements,u=s[0],c=s[1],d=s[2],h=s[3],p=s[4],_=s[5],g=s[6],x=s[7],b=s[8],E=s[9],y=s[10],S=s[11],w=s[12],R=s[13],A=s[14],L=s[15];if(r[0].setComponents(h-u,x-p,S-b,L-w).normalize(),r[1].setComponents(h+u,x+p,S+b,L+w).normalize(),r[2].setComponents(h+c,x+_,S+E,L+R).normalize(),r[3].setComponents(h-c,x-_,S-E,L-R).normalize(),o)r[4].setComponents(d,g,y,A).normalize(),r[5].setComponents(h-d,x-g,S-y,L-A).normalize();else if(r[4].setComponents(h-d,x-g,S-y,L-A).normalize(),n===Mr)r[5].setComponents(h+d,x+g,S+y,L+A).normalize();else if(n===Tl)r[5].setComponents(d,g,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$a.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($a)}intersectsSprite(e){$a.center.set(0,0,0);const n=dy.distanceTo(e.center);return $a.radius=.7071067811865476+n,$a.applyMatrix4(e.matrixWorld),this.intersectsSphere($a)}intersectsSphere(e){const n=this.planes,o=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(o)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let o=0;o<6;o++){const r=n[o];if(Wu.x=r.normal.x>0?e.max.x:e.min.x,Wu.y=r.normal.y>0?e.max.y:e.min.y,Wu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wu)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let o=0;o<6;o++)if(n[o].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gv extends Un{constructor(e=[],n=cs,o,r,s,u,c,d,h,p){super(e,n,o,r,s,u,c,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hy extends Un{constructor(e,n,o,r,s,u,c,d,h){super(e,n,o,r,s,u,c,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Al extends Un{constructor(e,n,o=Tr,r,s,u,c=Vn,d=Vn,h,p=Zr,_=1){if(p!==Zr&&p!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:n,depth:_};super(g,r,s,u,c,d,p,o,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class py extends Al{constructor(e,n=Tr,o=cs,r,s,u=Vn,c=Vn,d,h=Zr){const p={width:e,height:e,depth:1},_=[p,p,p,p,p,p];super(e,e,n,o,r,s,u,c,d,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vv extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mo extends Ar{constructor(e=1,n=1,o=1,r=1,s=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:o,widthSegments:r,heightSegments:s,depthSegments:u};const c=this;r=Math.floor(r),s=Math.floor(s),u=Math.floor(u);const d=[],h=[],p=[],_=[];let g=0,x=0;b("z","y","x",-1,-1,o,n,e,u,s,0),b("z","y","x",1,-1,o,n,-e,u,s,1),b("x","z","y",1,1,e,o,n,r,u,2),b("x","z","y",1,-1,e,o,-n,r,u,3),b("x","y","z",1,-1,e,n,o,r,s,4),b("x","y","z",-1,-1,e,n,-o,r,s,5),this.setIndex(d),this.setAttribute("position",new qr(h,3)),this.setAttribute("normal",new qr(p,3)),this.setAttribute("uv",new qr(_,2));function b(E,y,S,w,R,A,L,I,D,M,U){const X=A/D,z=L/M,O=A/2,V=L/2,G=I/2,Z=D+1,k=M+1;let W=0,ae=0;const J=new pe;for(let ne=0;ne<k;ne++){const j=ne*z-V;for(let $=0;$<Z;$++){const ie=$*X-O;J[E]=ie*w,J[y]=j*R,J[S]=G,h.push(J.x,J.y,J.z),J[E]=0,J[y]=0,J[S]=I>0?1:-1,p.push(J.x,J.y,J.z),_.push($/D),_.push(1-ne/M),W+=1}}for(let ne=0;ne<M;ne++)for(let j=0;j<D;j++){const $=g+j+Z*ne,ie=g+j+Z*(ne+1),F=g+(j+1)+Z*(ne+1),Y=g+(j+1)+Z*ne;d.push($,ie,Y),d.push(ie,F,Y),ae+=6}c.addGroup(x,ae,U),x+=ae,g+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Qr extends Ar{constructor(e=1,n=1,o=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:o,heightSegments:r};const s=e/2,u=n/2,c=Math.floor(o),d=Math.floor(r),h=c+1,p=d+1,_=e/c,g=n/d,x=[],b=[],E=[],y=[];for(let S=0;S<p;S++){const w=S*g-u;for(let R=0;R<h;R++){const A=R*_-s;b.push(A,-w,0),E.push(0,0,1),y.push(R/c),y.push(1-S/d)}}for(let S=0;S<d;S++)for(let w=0;w<c;w++){const R=w+h*S,A=w+h*(S+1),L=w+1+h*(S+1),I=w+1+h*S;x.push(R,A,I),x.push(A,L,I)}this.setIndex(x),this.setAttribute("position",new qr(b,3)),this.setAttribute("normal",new qr(E,3)),this.setAttribute("uv",new qr(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.width,e.height,e.widthSegments,e.heightSegments)}}function So(a){const e={};for(const n in a){e[n]={};for(const o in a[n]){const r=a[n][o];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][o]=null):e[n][o]=r.clone():Array.isArray(r)?e[n][o]=r.slice():e[n][o]=r}}return e}function ei(a){const e={};for(let n=0;n<a.length;n++){const o=So(a[n]);for(const r in o)e[r]=o[r]}return e}function my(a){const e=[];for(let n=0;n<a.length;n++)e.push(a[n].clone());return e}function Hv(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}const Wv={clone:So,merge:ei};var gy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tr extends Ul{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gy,this.fragmentShader=vy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=my(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const u=this.uniforms[r].value;u&&u.isTexture?n.uniforms[r]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?n.uniforms[r]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[r]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[r]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[r]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[r]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[r]={type:"m4",value:u.toArray()}:n.uniforms[r]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const o={};for(const r in this.extensions)this.extensions[r]===!0&&(o[r]=!0);return Object.keys(o).length>0&&(n.extensions=o),n}}class _y extends tr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ad extends Ul{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lv,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xv extends Ul{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=P1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jv extends Ul{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Yv extends Kn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}const Cd=new $t,a0=new pe,s0=new pe;class xy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hp,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,o=this.matrix;a0.setFromMatrixPosition(e.matrixWorld),n.position.copy(a0),s0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(s0),n.updateMatrixWorld(),Cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cd,n.coordinateSystem,n.reversedDepth),n.coordinateSystem===Tl||n.reversedDepth?o.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):o.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),o.multiply(Cd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xu=new pe,ju=new bo,_r=new pe;class qv extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Mr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xu,ju,_r),_r.x===1&&_r.y===1&&_r.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xu,ju,_r.set(1,1,1)).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorld.decompose(Xu,ju,_r),_r.x===1&&_r.y===1&&_r.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xu,ju,_r.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ea=new pe,o0=new Pt,l0=new Pt;class Bi extends qv{constructor(e=50,n=1,o=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=o,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Bh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(id*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bh*2*Math.atan(Math.tan(id*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,o){Ea.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ea.x,Ea.y).multiplyScalar(-e/Ea.z),Ea.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),o.set(Ea.x,Ea.y).multiplyScalar(-e/Ea.z)}getViewSize(e,n){return this.getViewBounds(e,o0,l0),n.subVectors(l0,o0)}setViewOffset(e,n,o,r,s,u){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=o,this.view.offsetY=r,this.view.width=s,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(id*.5*this.fov)/this.zoom,o=2*n,r=this.aspect*o,s=-.5*r;const u=this.view;if(this.view!==null&&this.view.enabled){const d=u.fullWidth,h=u.fullHeight;s+=u.offsetX*r/d,n-=u.offsetY*o/h,r*=u.width/d,o*=u.height/h}const c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-o,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Dl extends qv{constructor(e=-1,n=1,o=1,r=-1,s=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=o,this.bottom=r,this.near=s,this.far=u,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,o,r,s,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=o,this.view.offsetY=r,this.view.width=s,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),o=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=o-e,u=o+e,c=r+n,d=r-n;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,u=s+h*this.view.width,c-=p*this.view.offsetY,d=c-p*this.view.height}this.projectionMatrix.makeOrthographic(s,u,c,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Sy extends xy{constructor(){super(new Dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class u0 extends Yv{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kn.DEFAULT_UP),this.updateMatrix(),this.target=new Kn,this.shadow=new Sy}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class yy extends Yv{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class by extends Ar{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const ao=-90,so=1;class My extends Kn{constructor(e,n,o){super(),this.type="CubeCamera",this.renderTarget=o,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Bi(ao,so,e,n);r.layers=this.layers,this.add(r);const s=new Bi(ao,so,e,n);s.layers=this.layers,this.add(s);const u=new Bi(ao,so,e,n);u.layers=this.layers,this.add(u);const c=new Bi(ao,so,e,n);c.layers=this.layers,this.add(c);const d=new Bi(ao,so,e,n);d.layers=this.layers,this.add(d);const h=new Bi(ao,so,e,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[o,r,s,u,c,d]=n;for(const h of n)this.remove(h);if(e===Mr)o.up.set(0,1,0),o.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Tl)o.up.set(0,-1,0),o.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of n)this.add(h),h.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:o,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,u,c,d,h,p]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const E=o.texture.generateMipmaps;o.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(o,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(o,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(o,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(o,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(o,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),o.texture.generateMipmaps=E,e.setRenderTarget(o,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,p),e.setRenderTarget(_,g,x),e.xr.enabled=b,o.texture.needsPMREMUpdate=!0}}class Ey extends Bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const c0=new $t;class Ty{constructor(e,n,o=0,r=1/0){this.ray=new Bv(e,n),this.near=o,this.far=r,this.camera=null,this.layers=new wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Ft("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return c0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(c0),this}intersectObject(e,n=!0,o=[]){return zh(e,this,o,n),o.sort(f0),o}intersectObjects(e,n=!0,o=[]){for(let r=0,s=e.length;r<s;r++)zh(e[r],this,o,n);return o.sort(f0),o}}function f0(a,e){return a.distance-e.distance}function zh(a,e,n,o){let r=!0;if(a.layers.test(e.layers)&&a.raycast(e,n)===!1&&(r=!1),r===!0&&o===!0){const s=a.children;for(let u=0,c=s.length;u<c;u++)zh(s[u],e,n,!0)}}class wy{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,vt("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}function d0(a,e,n,o){const r=Ay(o);switch(n){case Pv:return a*e;case Dv:return a*e/r.components*r.byteLength;case sp:return a*e/r.components*r.byteLength;case xo:return a*e*2/r.components*r.byteLength;case op:return a*e*2/r.components*r.byteLength;case Uv:return a*e*3/r.components*r.byteLength;case zi:return a*e*4/r.components*r.byteLength;case lp:return a*e*4/r.components*r.byteLength;case $u:case ec:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case tc:case nc:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case lh:case ch:return Math.max(a,16)*Math.max(e,8)/4;case oh:case uh:return Math.max(a,8)*Math.max(e,8)/2;case fh:case dh:case ph:case mh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case hh:case gh:case vh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Sh:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case yh:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case bh:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case Th:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case wh:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case Dh:case Lh:case Ih:return Math.ceil(a/4)*Math.ceil(e/4)*16;case Fh:case Nh:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Oh:case kh:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Ay(a){switch(a){case mi:case wv:return{byteLength:1,components:1};case Ml:case Av:case Kr:return{byteLength:2,components:1};case rp:case ap:return{byteLength:2,components:4};case Tr:case ip:case br:return{byteLength:4,components:1};case Cv:case Rv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tp}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tp);function Kv(){let a=null,e=!1,n=null,o=null;function r(s,u){n(s,u),o=a.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(o=a.requestAnimationFrame(r),e=!0)},stop:function(){a.cancelAnimationFrame(o),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){a=s}}}function Cy(a){const e=new WeakMap;function n(c,d){const h=c.array,p=c.usage,_=h.byteLength,g=a.createBuffer();a.bindBuffer(d,g),a.bufferData(d,h,p),c.onUploadCallback();let x;if(h instanceof Float32Array)x=a.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=a.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?x=a.HALF_FLOAT:x=a.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=a.SHORT;else if(h instanceof Uint32Array)x=a.UNSIGNED_INT;else if(h instanceof Int32Array)x=a.INT;else if(h instanceof Int8Array)x=a.BYTE;else if(h instanceof Uint8Array)x=a.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:_}}function o(c,d,h){const p=d.array,_=d.updateRanges;if(a.bindBuffer(h,c),_.length===0)a.bufferSubData(h,0,p);else{_.sort((x,b)=>x.start-b.start);let g=0;for(let x=1;x<_.length;x++){const b=_[g],E=_[x];E.start<=b.start+b.count+1?b.count=Math.max(b.count,E.start+E.count-b.start):(++g,_[g]=E)}_.length=g+1;for(let x=0,b=_.length;x<b;x++){const E=_[x];a.bufferSubData(h,E.start*p.BYTES_PER_ELEMENT,p,E.start,E.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);const d=e.get(c);d&&(a.deleteBuffer(d.buffer),e.delete(c))}function u(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){const p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}const h=e.get(c);if(h===void 0)e.set(c,n(c,d));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");o(h.buffer,c,d),h.version=c.version}}return{get:r,remove:s,update:u}}var Ry=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Py=`#ifdef USE_ALPHAHASH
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
#endif`,Uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ly=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fy=`#ifdef USE_AOMAP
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
#endif`,Ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Oy=`#ifdef USE_BATCHING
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
#endif`,ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,By=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vy=`#ifdef USE_IRIDESCENCE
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
#endif`,Hy=`#ifdef USE_BUMPMAP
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
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ky=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jy=`#define PI 3.141592653589793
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
} // validated`,$y=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eb=`vec3 transformedNormal = objectNormal;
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
#endif`,tb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ib=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ab="gl_FragColor = linearToOutputTexel( gl_FragColor );",sb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ob=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,lb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,cb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fb=`#ifdef USE_ENVMAP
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
#endif`,db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gb=`#ifdef USE_GRADIENTMAP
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
}`,vb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_b=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sb=`uniform bool receiveShadow;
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
#endif`,yb=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,bb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Ab=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Cb=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,Rb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Pb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ub=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ob=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kb=`#if defined( USE_POINTS_UV )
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
#endif`,Bb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wb=`#ifdef USE_MORPHTARGETS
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
#endif`,Xb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qb=`#ifdef USE_NORMALMAP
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
#endif`,Jb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$b=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,fM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hM=`float getShadowMask() {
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
}`,pM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mM=`#ifdef USE_SKINNING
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
#endif`,gM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vM=`#ifdef USE_SKINNING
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
#endif`,_M=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bM=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,MM=`#ifdef USE_TRANSMISSION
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const CM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RM=`uniform sampler2D t2D;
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`#include <common>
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
}`,FM=`#if DEPTH_PACKING == 3200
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
}`,NM=`#define DISTANCE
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
}`,OM=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zM=`uniform float scale;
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
}`,GM=`uniform vec3 diffuse;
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
}`,VM=`#include <common>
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
}`,HM=`uniform vec3 diffuse;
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
}`,WM=`#define LAMBERT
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
}`,XM=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,jM=`#define MATCAP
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
}`,YM=`#define MATCAP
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
}`,qM=`#define NORMAL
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
}`,KM=`#define NORMAL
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
}`,ZM=`#define PHONG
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
}`,QM=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,JM=`#define STANDARD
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
}`,$M=`#define STANDARD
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
}`,eE=`#define TOON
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
}`,tE=`#define TOON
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
}`,nE=`uniform float size;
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
}`,iE=`uniform vec3 diffuse;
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
}`,rE=`#include <common>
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
}`,aE=`uniform vec3 color;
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
}`,sE=`uniform float rotation;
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
}`,oE=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:Ry,alphahash_pars_fragment:Py,alphamap_fragment:Uy,alphamap_pars_fragment:Dy,alphatest_fragment:Ly,alphatest_pars_fragment:Iy,aomap_fragment:Fy,aomap_pars_fragment:Ny,batching_pars_vertex:Oy,batching_vertex:ky,begin_vertex:By,beginnormal_vertex:zy,bsdfs:Gy,iridescence_fragment:Vy,bumpmap_pars_fragment:Hy,clipping_planes_fragment:Wy,clipping_planes_pars_fragment:Xy,clipping_planes_pars_vertex:jy,clipping_planes_vertex:Yy,color_fragment:qy,color_pars_fragment:Ky,color_pars_vertex:Zy,color_vertex:Qy,common:Jy,cube_uv_reflection_fragment:$y,defaultnormal_vertex:eb,displacementmap_pars_vertex:tb,displacementmap_vertex:nb,emissivemap_fragment:ib,emissivemap_pars_fragment:rb,colorspace_fragment:ab,colorspace_pars_fragment:sb,envmap_fragment:ob,envmap_common_pars_fragment:lb,envmap_pars_fragment:ub,envmap_pars_vertex:cb,envmap_physical_pars_fragment:yb,envmap_vertex:fb,fog_vertex:db,fog_pars_vertex:hb,fog_fragment:pb,fog_pars_fragment:mb,gradientmap_pars_fragment:gb,lightmap_pars_fragment:vb,lights_lambert_fragment:_b,lights_lambert_pars_fragment:xb,lights_pars_begin:Sb,lights_toon_fragment:bb,lights_toon_pars_fragment:Mb,lights_phong_fragment:Eb,lights_phong_pars_fragment:Tb,lights_physical_fragment:wb,lights_physical_pars_fragment:Ab,lights_fragment_begin:Cb,lights_fragment_maps:Rb,lights_fragment_end:Pb,logdepthbuf_fragment:Ub,logdepthbuf_pars_fragment:Db,logdepthbuf_pars_vertex:Lb,logdepthbuf_vertex:Ib,map_fragment:Fb,map_pars_fragment:Nb,map_particle_fragment:Ob,map_particle_pars_fragment:kb,metalnessmap_fragment:Bb,metalnessmap_pars_fragment:zb,morphinstance_vertex:Gb,morphcolor_vertex:Vb,morphnormal_vertex:Hb,morphtarget_pars_vertex:Wb,morphtarget_vertex:Xb,normal_fragment_begin:jb,normal_fragment_maps:Yb,normal_pars_fragment:qb,normal_pars_vertex:Kb,normal_vertex:Zb,normalmap_pars_fragment:Qb,clearcoat_normal_fragment_begin:Jb,clearcoat_normal_fragment_maps:$b,clearcoat_pars_fragment:eM,iridescence_pars_fragment:tM,opaque_fragment:nM,packing:iM,premultiplied_alpha_fragment:rM,project_vertex:aM,dithering_fragment:sM,dithering_pars_fragment:oM,roughnessmap_fragment:lM,roughnessmap_pars_fragment:uM,shadowmap_pars_fragment:cM,shadowmap_pars_vertex:fM,shadowmap_vertex:dM,shadowmask_pars_fragment:hM,skinbase_vertex:pM,skinning_pars_vertex:mM,skinning_vertex:gM,skinnormal_vertex:vM,specularmap_fragment:_M,specularmap_pars_fragment:xM,tonemapping_fragment:SM,tonemapping_pars_fragment:yM,transmission_fragment:bM,transmission_pars_fragment:MM,uv_pars_fragment:EM,uv_pars_vertex:TM,uv_vertex:wM,worldpos_vertex:AM,background_vert:CM,background_frag:RM,backgroundCube_vert:PM,backgroundCube_frag:UM,cube_vert:DM,cube_frag:LM,depth_vert:IM,depth_frag:FM,distance_vert:NM,distance_frag:OM,equirect_vert:kM,equirect_frag:BM,linedashed_vert:zM,linedashed_frag:GM,meshbasic_vert:VM,meshbasic_frag:HM,meshlambert_vert:WM,meshlambert_frag:XM,meshmatcap_vert:jM,meshmatcap_frag:YM,meshnormal_vert:qM,meshnormal_frag:KM,meshphong_vert:ZM,meshphong_frag:QM,meshphysical_vert:JM,meshphysical_frag:$M,meshtoon_vert:eE,meshtoon_frag:tE,points_vert:nE,points_frag:iE,shadow_vert:rE,shadow_frag:aE,sprite_vert:sE,sprite_frag:oE},Qe={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Sr={basic:{uniforms:ei([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:ei([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:ei([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:ei([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:ei([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new Rt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:ei([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:ei([Qe.points,Qe.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:ei([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:ei([Qe.common,Qe.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:ei([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:ei([Qe.sprite,Qe.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:ei([Qe.common,Qe.displacementmap,{referencePosition:{value:new pe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:ei([Qe.lights,Qe.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Sr.physical={uniforms:ei([Sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};const Yu={r:0,b:0,g:0},es=new wr,lE=new $t;function uE(a,e,n,o,r,s){const u=new Rt(0);let c=r===!0?0:1,d,h,p=null,_=0,g=null;function x(w){let R=w.isScene===!0?w.background:null;if(R&&R.isTexture){const A=w.backgroundBlurriness>0;R=e.get(R,A)}return R}function b(w){let R=!1;const A=x(w);A===null?y(u,c):A&&A.isColor&&(y(A,1),R=!0);const L=a.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,s):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(a.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function E(w,R){const A=x(R);A&&(A.isCubeTexture||A.mapping===gc)?(h===void 0&&(h=new ni(new Mo(1,1,1),new tr({name:"BackgroundCubeMaterial",uniforms:So(Sr.backgroundCube.uniforms),vertexShader:Sr.backgroundCube.vertexShader,fragmentShader:Sr.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(h)),es.copy(R.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lE.makeRotationFromEuler(es)),h.material.toneMapped=Lt.getTransfer(A.colorSpace)!==Ht,(p!==A||_!==A.version||g!==a.toneMapping)&&(h.material.needsUpdate=!0,p=A,_=A.version,g=a.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(d===void 0&&(d=new ni(new Qr(2,2),new tr({name:"BackgroundMaterial",uniforms:So(Sr.background.uniforms),vertexShader:Sr.background.vertexShader,fragmentShader:Sr.background.fragmentShader,side:Ra,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=A,d.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,d.material.toneMapped=Lt.getTransfer(A.colorSpace)!==Ht,A.matrixAutoUpdate===!0&&A.updateMatrix(),d.material.uniforms.uvTransform.value.copy(A.matrix),(p!==A||_!==A.version||g!==a.toneMapping)&&(d.material.needsUpdate=!0,p=A,_=A.version,g=a.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null))}function y(w,R){w.getRGB(Yu,Hv(a)),n.buffers.color.setClear(Yu.r,Yu.g,Yu.b,R,s)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return u},setClearColor:function(w,R=1){u.set(w),c=R,y(u,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,y(u,c)},render:b,addToRenderList:E,dispose:S}}function cE(a,e){const n=a.getParameter(a.MAX_VERTEX_ATTRIBS),o={},r=g(null);let s=r,u=!1;function c(z,O,V,G,Z){let k=!1;const W=_(z,G,V,O);s!==W&&(s=W,h(s.object)),k=x(z,G,V,Z),k&&b(z,G,V,Z),Z!==null&&e.update(Z,a.ELEMENT_ARRAY_BUFFER),(k||u)&&(u=!1,A(z,O,V,G),Z!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function d(){return a.createVertexArray()}function h(z){return a.bindVertexArray(z)}function p(z){return a.deleteVertexArray(z)}function _(z,O,V,G){const Z=G.wireframe===!0;let k=o[O.id];k===void 0&&(k={},o[O.id]=k);const W=z.isInstancedMesh===!0?z.id:0;let ae=k[W];ae===void 0&&(ae={},k[W]=ae);let J=ae[V.id];J===void 0&&(J={},ae[V.id]=J);let ne=J[Z];return ne===void 0&&(ne=g(d()),J[Z]=ne),ne}function g(z){const O=[],V=[],G=[];for(let Z=0;Z<n;Z++)O[Z]=0,V[Z]=0,G[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:G,object:z,attributes:{},index:null}}function x(z,O,V,G){const Z=s.attributes,k=O.attributes;let W=0;const ae=V.getAttributes();for(const J in ae)if(ae[J].location>=0){const j=Z[J];let $=k[J];if($===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&($=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&($=z.instanceColor)),j===void 0||j.attribute!==$||$&&j.data!==$.data)return!0;W++}return s.attributesNum!==W||s.index!==G}function b(z,O,V,G){const Z={},k=O.attributes;let W=0;const ae=V.getAttributes();for(const J in ae)if(ae[J].location>=0){let j=k[J];j===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(j=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(j=z.instanceColor));const $={};$.attribute=j,j&&j.data&&($.data=j.data),Z[J]=$,W++}s.attributes=Z,s.attributesNum=W,s.index=G}function E(){const z=s.newAttributes;for(let O=0,V=z.length;O<V;O++)z[O]=0}function y(z){S(z,0)}function S(z,O){const V=s.newAttributes,G=s.enabledAttributes,Z=s.attributeDivisors;V[z]=1,G[z]===0&&(a.enableVertexAttribArray(z),G[z]=1),Z[z]!==O&&(a.vertexAttribDivisor(z,O),Z[z]=O)}function w(){const z=s.newAttributes,O=s.enabledAttributes;for(let V=0,G=O.length;V<G;V++)O[V]!==z[V]&&(a.disableVertexAttribArray(V),O[V]=0)}function R(z,O,V,G,Z,k,W){W===!0?a.vertexAttribIPointer(z,O,V,Z,k):a.vertexAttribPointer(z,O,V,G,Z,k)}function A(z,O,V,G){E();const Z=G.attributes,k=V.getAttributes(),W=O.defaultAttributeValues;for(const ae in k){const J=k[ae];if(J.location>=0){let ne=Z[ae];if(ne===void 0&&(ae==="instanceMatrix"&&z.instanceMatrix&&(ne=z.instanceMatrix),ae==="instanceColor"&&z.instanceColor&&(ne=z.instanceColor)),ne!==void 0){const j=ne.normalized,$=ne.itemSize,ie=e.get(ne);if(ie===void 0)continue;const F=ie.buffer,Y=ie.type,H=ie.bytesPerElement,K=Y===a.INT||Y===a.UNSIGNED_INT||ne.gpuType===ip;if(ne.isInterleavedBufferAttribute){const te=ne.data,_e=te.stride,Se=ne.offset;if(te.isInstancedInterleavedBuffer){for(let ye=0;ye<J.locationSize;ye++)S(J.location+ye,te.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ye=0;ye<J.locationSize;ye++)y(J.location+ye);a.bindBuffer(a.ARRAY_BUFFER,F);for(let ye=0;ye<J.locationSize;ye++)R(J.location+ye,$/J.locationSize,Y,j,_e*H,(Se+$/J.locationSize*ye)*H,K)}else{if(ne.isInstancedBufferAttribute){for(let te=0;te<J.locationSize;te++)S(J.location+te,ne.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let te=0;te<J.locationSize;te++)y(J.location+te);a.bindBuffer(a.ARRAY_BUFFER,F);for(let te=0;te<J.locationSize;te++)R(J.location+te,$/J.locationSize,Y,j,$*H,$/J.locationSize*te*H,K)}}else if(W!==void 0){const j=W[ae];if(j!==void 0)switch(j.length){case 2:a.vertexAttrib2fv(J.location,j);break;case 3:a.vertexAttrib3fv(J.location,j);break;case 4:a.vertexAttrib4fv(J.location,j);break;default:a.vertexAttrib1fv(J.location,j)}}}}w()}function L(){U();for(const z in o){const O=o[z];for(const V in O){const G=O[V];for(const Z in G){const k=G[Z];for(const W in k)p(k[W].object),delete k[W];delete G[Z]}}delete o[z]}}function I(z){if(o[z.id]===void 0)return;const O=o[z.id];for(const V in O){const G=O[V];for(const Z in G){const k=G[Z];for(const W in k)p(k[W].object),delete k[W];delete G[Z]}}delete o[z.id]}function D(z){for(const O in o){const V=o[O];for(const G in V){const Z=V[G];if(Z[z.id]===void 0)continue;const k=Z[z.id];for(const W in k)p(k[W].object),delete k[W];delete Z[z.id]}}}function M(z){for(const O in o){const V=o[O],G=z.isInstancedMesh===!0?z.id:0,Z=V[G];if(Z!==void 0){for(const k in Z){const W=Z[k];for(const ae in W)p(W[ae].object),delete W[ae];delete Z[k]}delete V[G],Object.keys(V).length===0&&delete o[O]}}}function U(){X(),u=!0,s!==r&&(s=r,h(s.object))}function X(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:U,resetDefaultState:X,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfObject:M,releaseStatesOfProgram:D,initAttributes:E,enableAttribute:y,disableUnusedAttributes:w}}function fE(a,e,n){let o;function r(h){o=h}function s(h,p){a.drawArrays(o,h,p),n.update(p,o,1)}function u(h,p,_){_!==0&&(a.drawArraysInstanced(o,h,p,_),n.update(p,o,_))}function c(h,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(o,h,0,p,0,_);let x=0;for(let b=0;b<_;b++)x+=p[b];n.update(x,o,1)}function d(h,p,_,g){if(_===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let b=0;b<h.length;b++)u(h[b],p[b],g[b]);else{x.multiDrawArraysInstancedWEBGL(o,h,0,p,0,g,0,_);let b=0;for(let E=0;E<_;E++)b+=p[E]*g[E];n.update(b,o,1)}}this.setMode=r,this.render=s,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function dE(a,e,n,o){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");r=a.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function u(D){return!(D!==zi&&o.convert(D)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(D){const M=D===Kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==mi&&o.convert(D)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==br&&!M)}function d(D){if(D==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp";const p=d(h);p!==h&&(vt("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const _=n.logarithmicDepthBuffer===!0,g=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),b=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=a.getParameter(a.MAX_TEXTURE_SIZE),y=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),S=a.getParameter(a.MAX_VERTEX_ATTRIBS),w=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),R=a.getParameter(a.MAX_VARYING_VECTORS),A=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),L=a.getParameter(a.MAX_SAMPLES),I=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:b,maxTextureSize:E,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:w,maxVaryings:R,maxFragmentUniforms:A,maxSamples:L,samples:I}}function hE(a){const e=this;let n=null,o=0,r=!1,s=!1;const u=new is,c=new St,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const x=_.length!==0||g||o!==0||r;return r=g,o=_.length,x},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(_,g){n=p(_,g,0)},this.setState=function(_,g,x){const b=_.clippingPlanes,E=_.clipIntersection,y=_.clipShadows,S=a.get(_);if(!r||b===null||b.length===0||s&&!y)s?p(null):h();else{const w=s?0:o,R=w*4;let A=S.clippingState||null;d.value=A,A=p(b,g,R,x);for(let L=0;L!==R;++L)A[L]=n[L];S.clippingState=A,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=w}};function h(){d.value!==n&&(d.value=n,d.needsUpdate=o>0),e.numPlanes=o,e.numIntersection=0}function p(_,g,x,b){const E=_!==null?_.length:0;let y=null;if(E!==0){if(y=d.value,b!==!0||y===null){const S=x+E*4,w=g.matrixWorldInverse;c.getNormalMatrix(w),(y===null||y.length<S)&&(y=new Float32Array(S));for(let R=0,A=x;R!==E;++R,A+=4)u.copy(_[R]).applyMatrix4(w,c),u.normal.toArray(y,A),y[A+3]=u.constant}d.value=y,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,y}}const Aa=4,h0=[.125,.215,.35,.446,.526,.582],as=20,pE=256,hl=new Dl,p0=new Rt;let Rd=null,Pd=0,Ud=0,Dd=!1;const mE=new pe;class m0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,o=.1,r=100,s={}){const{size:u=256,position:c=mE}=s;Rd=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,o,r,d,c),n>0&&this._blur(d,0,0,n),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Rd,Pd,Ud),this._renderer.xr.enabled=Dd,e.scissorTest=!1,oo(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===cs||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rd=this._renderer.getRenderTarget(),Pd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const o=n||this._allocateTargets();return this._textureToCubeUV(e,o),this._applyPMREM(o),this._cleanup(o),o}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,o={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Kr,format:zi,colorSpace:fs,depthBuffer:!1},r=g0(e,n,o);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=g0(e,n,o);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=gE(s)),this._blurMaterial=_E(s,e,n),this._ggxMaterial=vE(s,e,n)}return r}_compileMaterial(e){const n=new ni(new Ar,e);this._renderer.compile(n,hl)}_sceneToCubeUV(e,n,o,r,s){const d=new Bi(90,1,n,o),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,x=_.toneMapping;_.getClearColor(p0),_.toneMapping=$i,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(r),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ni(new Mo,new dp({name:"PMREM.Background",side:gi,depthWrite:!1,depthTest:!1})));const E=this._backgroundBox,y=E.material;let S=!1;const w=e.background;w?w.isColor&&(y.color.copy(w),e.background=null,S=!0):(y.color.copy(p0),S=!0);for(let R=0;R<6;R++){const A=R%3;A===0?(d.up.set(0,h[R],0),d.position.set(s.x,s.y,s.z),d.lookAt(s.x+p[R],s.y,s.z)):A===1?(d.up.set(0,0,h[R]),d.position.set(s.x,s.y,s.z),d.lookAt(s.x,s.y+p[R],s.z)):(d.up.set(0,h[R],0),d.position.set(s.x,s.y,s.z),d.lookAt(s.x,s.y,s.z+p[R]));const L=this._cubeSize;oo(r,A*L,R>2?L:0,L,L),_.setRenderTarget(r),S&&_.render(E,d),_.render(e,d)}_.toneMapping=x,_.autoClear=g,e.background=w}_textureToCubeUV(e,n){const o=this._renderer,r=e.mapping===cs||e.mapping===_o;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=v0());const s=r?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=s;const c=s.uniforms;c.envMap.value=e;const d=this._cubeSize;oo(n,0,0,3*d,2*d),o.setRenderTarget(n),o.render(u,hl)}_applyPMREM(e){const n=this._renderer,o=n.autoClear;n.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);n.autoClear=o}_applyGGXFilter(e,n,o){const r=this._renderer,s=this._pingPongRenderTarget,u=this._ggxMaterial,c=this._lodMeshes[o];c.material=u;const d=u.uniforms,h=o/(this._lodMeshes.length-1),p=n/(this._lodMeshes.length-1),_=Math.sqrt(h*h-p*p),g=0+h*1.25,x=_*g,{_lodMax:b}=this,E=this._sizeLods[o],y=3*E*(o>b-Aa?o-b+Aa:0),S=4*(this._cubeSize-E);d.envMap.value=e.texture,d.roughness.value=x,d.mipInt.value=b-n,oo(s,y,S,3*E,2*E),r.setRenderTarget(s),r.render(c,hl),d.envMap.value=s.texture,d.roughness.value=0,d.mipInt.value=b-o,oo(e,y,S,3*E,2*E),r.setRenderTarget(e),r.render(c,hl)}_blur(e,n,o,r,s){const u=this._pingPongRenderTarget;this._halfBlur(e,u,n,o,r,"latitudinal",s),this._halfBlur(u,e,o,o,r,"longitudinal",s)}_halfBlur(e,n,o,r,s,u,c){const d=this._renderer,h=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&Ft("blur direction must be either latitudinal or longitudinal!");const p=3,_=this._lodMeshes[r];_.material=h;const g=h.uniforms,x=this._sizeLods[o]-1,b=isFinite(s)?Math.PI/(2*x):2*Math.PI/(2*as-1),E=s/b,y=isFinite(s)?1+Math.floor(p*E):as;y>as&&vt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${as}`);const S=[];let w=0;for(let D=0;D<as;++D){const M=D/E,U=Math.exp(-M*M/2);S.push(U),D===0?w+=U:D<y&&(w+=2*U)}for(let D=0;D<S.length;D++)S[D]=S[D]/w;g.envMap.value=e.texture,g.samples.value=y,g.weights.value=S,g.latitudinal.value=u==="latitudinal",c&&(g.poleAxis.value=c);const{_lodMax:R}=this;g.dTheta.value=b,g.mipInt.value=R-o;const A=this._sizeLods[r],L=3*A*(r>R-Aa?r-R+Aa:0),I=4*(this._cubeSize-A);oo(n,L,I,3*A,2*A),d.setRenderTarget(n),d.render(_,hl)}}function gE(a){const e=[],n=[],o=[];let r=a;const s=a-Aa+1+h0.length;for(let u=0;u<s;u++){const c=Math.pow(2,r);e.push(c);let d=1/c;u>a-Aa?d=h0[u-a+Aa-1]:u===0&&(d=0),n.push(d);const h=1/(c-2),p=-h,_=1+h,g=[p,p,_,p,_,_,p,p,_,_,p,_],x=6,b=6,E=3,y=2,S=1,w=new Float32Array(E*b*x),R=new Float32Array(y*b*x),A=new Float32Array(S*b*x);for(let I=0;I<x;I++){const D=I%3*2/3-1,M=I>2?0:-1,U=[D,M,0,D+2/3,M,0,D+2/3,M+1,0,D,M,0,D+2/3,M+1,0,D,M+1,0];w.set(U,E*b*I),R.set(g,y*b*I);const X=[I,I,I,I,I,I];A.set(X,S*b*I)}const L=new Ar;L.setAttribute("position",new er(w,E)),L.setAttribute("uv",new er(R,y)),L.setAttribute("faceIndex",new er(A,S)),o.push(new ni(L,null)),r>Aa&&r--}return{lodMeshes:o,sizeLods:e,sigmas:n}}function g0(a,e,n){const o=new Er(a,e,n);return o.texture.mapping=gc,o.texture.name="PMREM.cubeUv",o.scissorTest=!0,o}function oo(a,e,n,o,r){a.viewport.set(e,n,o,r),a.scissor.set(e,n,o,r)}function vE(a,e,n){return new tr({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:pE,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_c(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function _E(a,e,n){const o=new Float32Array(as),r=new pe(0,1,0);return new tr({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:o},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:_c(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function v0(){return new tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function _0(){return new tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function _c(){return`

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
	`}class Zv extends Er{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const o={width:e,height:e,depth:1},r=[o,o,o,o,o,o];this.texture=new Gv(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const o={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mo(5,5,5),s=new tr({name:"CubemapFromEquirect",uniforms:So(o.uniforms),vertexShader:o.vertexShader,fragmentShader:o.fragmentShader,side:gi,blending:jr});s.uniforms.tEquirect.value=n;const u=new ni(r,s),c=n.minFilter;return n.minFilter===ss&&(n.minFilter=Pn),new My(1,10,this).update(e,u),n.minFilter=c,u.geometry.dispose(),u.material.dispose(),this}clear(e,n=!0,o=!0,r=!0){const s=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(n,o,r);e.setRenderTarget(s)}}function xE(a){let e=new WeakMap,n=new WeakMap,o=null;function r(g,x=!1){return g==null?null:x?u(g):s(g)}function s(g){if(g&&g.isTexture){const x=g.mapping;if(x===ed||x===td)if(e.has(g)){const b=e.get(g).texture;return c(b,g.mapping)}else{const b=g.image;if(b&&b.height>0){const E=new Zv(b.height);return E.fromEquirectangularTexture(a,g),e.set(g,E),g.addEventListener("dispose",h),c(E.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture){const x=g.mapping,b=x===ed||x===td,E=x===cs||x===_o;if(b||E){let y=n.get(g);const S=y!==void 0?y.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return o===null&&(o=new m0(a)),y=b?o.fromEquirectangular(g,y):o.fromCubemap(g,y),y.texture.pmremVersion=g.pmremVersion,n.set(g,y),y.texture;if(y!==void 0)return y.texture;{const w=g.image;return b&&w&&w.height>0||E&&w&&d(w)?(o===null&&(o=new m0(a)),y=b?o.fromEquirectangular(g):o.fromCubemap(g),y.texture.pmremVersion=g.pmremVersion,n.set(g,y),g.addEventListener("dispose",p),y.texture):null}}}return g}function c(g,x){return x===ed?g.mapping=cs:x===td&&(g.mapping=_o),g}function d(g){let x=0;const b=6;for(let E=0;E<b;E++)g[E]!==void 0&&x++;return x===b}function h(g){const x=g.target;x.removeEventListener("dispose",h);const b=e.get(x);b!==void 0&&(e.delete(x),b.dispose())}function p(g){const x=g.target;x.removeEventListener("dispose",p);const b=n.get(x);b!==void 0&&(n.delete(x),b.dispose())}function _(){e=new WeakMap,n=new WeakMap,o!==null&&(o.dispose(),o=null)}return{get:r,dispose:_}}function SE(a){const e={};function n(o){if(e[o]!==void 0)return e[o];const r=a.getExtension(o);return e[o]=r,r}return{has:function(o){return n(o)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(o){const r=n(o);return r===null&&cc("WebGLRenderer: "+o+" extension not supported."),r}}}function yE(a,e,n,o){const r={},s=new WeakMap;function u(_){const g=_.target;g.index!==null&&e.remove(g.index);for(const b in g.attributes)e.remove(g.attributes[b]);g.removeEventListener("dispose",u),delete r[g.id];const x=s.get(g);x&&(e.remove(x),s.delete(g)),o.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function c(_,g){return r[g.id]===!0||(g.addEventListener("dispose",u),r[g.id]=!0,n.memory.geometries++),g}function d(_){const g=_.attributes;for(const x in g)e.update(g[x],a.ARRAY_BUFFER)}function h(_){const g=[],x=_.index,b=_.attributes.position;let E=0;if(b===void 0)return;if(x!==null){const w=x.array;E=x.version;for(let R=0,A=w.length;R<A;R+=3){const L=w[R+0],I=w[R+1],D=w[R+2];g.push(L,I,I,D,D,L)}}else{const w=b.array;E=b.version;for(let R=0,A=w.length/3-1;R<A;R+=3){const L=R+0,I=R+1,D=R+2;g.push(L,I,I,D,D,L)}}const y=new(b.count>=65535?kv:Ov)(g,1);y.version=E;const S=s.get(_);S&&e.remove(S),s.set(_,y)}function p(_){const g=s.get(_);if(g){const x=_.index;x!==null&&g.version<x.version&&h(_)}else h(_);return s.get(_)}return{get:c,update:d,getWireframeAttribute:p}}function bE(a,e,n){let o;function r(g){o=g}let s,u;function c(g){s=g.type,u=g.bytesPerElement}function d(g,x){a.drawElements(o,x,s,g*u),n.update(x,o,1)}function h(g,x,b){b!==0&&(a.drawElementsInstanced(o,x,s,g*u,b),n.update(x,o,b))}function p(g,x,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(o,x,0,s,g,0,b);let y=0;for(let S=0;S<b;S++)y+=x[S];n.update(y,o,1)}function _(g,x,b,E){if(b===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<g.length;S++)h(g[S]/u,x[S],E[S]);else{y.multiDrawElementsInstancedWEBGL(o,x,0,s,g,0,E,0,b);let S=0;for(let w=0;w<b;w++)S+=x[w]*E[w];n.update(S,o,1)}}this.setMode=r,this.setIndex=c,this.render=d,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=_}function ME(a){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function o(s,u,c){switch(n.calls++,u){case a.TRIANGLES:n.triangles+=c*(s/3);break;case a.LINES:n.lines+=c*(s/2);break;case a.LINE_STRIP:n.lines+=c*(s-1);break;case a.LINE_LOOP:n.lines+=c*s;break;case a.POINTS:n.points+=c*s;break;default:Ft("WebGLInfo: Unknown draw mode:",u);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:o}}function EE(a,e,n){const o=new WeakMap,r=new Jt;function s(u,c,d){const h=u.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,_=p!==void 0?p.length:0;let g=o.get(c);if(g===void 0||g.count!==_){let U=function(){D.dispose(),o.delete(c),c.removeEventListener("dispose",U)};g!==void 0&&g.texture.dispose();const x=c.morphAttributes.position!==void 0,b=c.morphAttributes.normal!==void 0,E=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],S=c.morphAttributes.normal||[],w=c.morphAttributes.color||[];let R=0;x===!0&&(R=1),b===!0&&(R=2),E===!0&&(R=3);let A=c.attributes.position.count*R,L=1;A>e.maxTextureSize&&(L=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const I=new Float32Array(A*L*4*_),D=new Fv(I,A,L,_);D.type=br,D.needsUpdate=!0;const M=R*4;for(let X=0;X<_;X++){const z=y[X],O=S[X],V=w[X],G=A*L*4*X;for(let Z=0;Z<z.count;Z++){const k=Z*M;x===!0&&(r.fromBufferAttribute(z,Z),I[G+k+0]=r.x,I[G+k+1]=r.y,I[G+k+2]=r.z,I[G+k+3]=0),b===!0&&(r.fromBufferAttribute(O,Z),I[G+k+4]=r.x,I[G+k+5]=r.y,I[G+k+6]=r.z,I[G+k+7]=0),E===!0&&(r.fromBufferAttribute(V,Z),I[G+k+8]=r.x,I[G+k+9]=r.y,I[G+k+10]=r.z,I[G+k+11]=V.itemSize===4?r.w:1)}}g={count:_,texture:D,size:new Pt(A,L)},o.set(c,g),c.addEventListener("dispose",U)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(a,"morphTexture",u.morphTexture,n);else{let x=0;for(let E=0;E<h.length;E++)x+=h[E];const b=c.morphTargetsRelative?1:1-x;d.getUniforms().setValue(a,"morphTargetBaseInfluence",b),d.getUniforms().setValue(a,"morphTargetInfluences",h)}d.getUniforms().setValue(a,"morphTargetsTexture",g.texture,n),d.getUniforms().setValue(a,"morphTargetsTextureSize",g.size)}return{update:s}}function TE(a,e,n,o,r){let s=new WeakMap;function u(h){const p=r.render.frame,_=h.geometry,g=e.get(h,_);if(s.get(g)!==p&&(e.update(g),s.set(g,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),s.get(h)!==p&&(n.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&n.update(h.instanceColor,a.ARRAY_BUFFER),s.set(h,p))),h.isSkinnedMesh){const x=h.skeleton;s.get(x)!==p&&(x.update(),s.set(x,p))}return g}function c(){s=new WeakMap}function d(h){const p=h.target;p.removeEventListener("dispose",d),o.releaseStatesOfObject(p),n.remove(p.instanceMatrix),p.instanceColor!==null&&n.remove(p.instanceColor)}return{update:u,dispose:c}}const wE={[xv]:"LINEAR_TONE_MAPPING",[Sv]:"REINHARD_TONE_MAPPING",[yv]:"CINEON_TONE_MAPPING",[np]:"ACES_FILMIC_TONE_MAPPING",[Mv]:"AGX_TONE_MAPPING",[Ev]:"NEUTRAL_TONE_MAPPING",[bv]:"CUSTOM_TONE_MAPPING"};function AE(a,e,n,o,r){const s=new Er(e,n,{type:a,depthBuffer:o,stencilBuffer:r}),u=new Er(e,n,{type:Kr,depthBuffer:!1,stencilBuffer:!1}),c=new Ar;c.setAttribute("position",new qr([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new qr([0,2,0,0,2,0],2));const d=new _y({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ni(c,d),p=new Dl(-1,1,1,-1,0,1);let _=null,g=null,x=!1,b,E=null,y=[],S=!1;this.setSize=function(w,R){s.setSize(w,R),u.setSize(w,R);for(let A=0;A<y.length;A++){const L=y[A];L.setSize&&L.setSize(w,R)}},this.setEffects=function(w){y=w,S=y.length>0&&y[0].isRenderPass===!0;const R=s.width,A=s.height;for(let L=0;L<y.length;L++){const I=y[L];I.setSize&&I.setSize(R,A)}},this.begin=function(w,R){if(x||w.toneMapping===$i&&y.length===0)return!1;if(E=R,R!==null){const A=R.width,L=R.height;(s.width!==A||s.height!==L)&&this.setSize(A,L)}return S===!1&&w.setRenderTarget(s),b=w.toneMapping,w.toneMapping=$i,!0},this.hasRenderPass=function(){return S},this.end=function(w,R){w.toneMapping=b,x=!0;let A=s,L=u;for(let I=0;I<y.length;I++){const D=y[I];if(D.enabled!==!1&&(D.render(w,L,A,R),D.needsSwap!==!1)){const M=A;A=L,L=M}}if(_!==w.outputColorSpace||g!==w.toneMapping){_=w.outputColorSpace,g=w.toneMapping,d.defines={},Lt.getTransfer(_)===Ht&&(d.defines.SRGB_TRANSFER="");const I=wE[g];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(E),w.render(h,p),E=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){s.dispose(),u.dispose(),c.dispose(),d.dispose()}}const Qv=new Un,Gh=new Al(1,1),Jv=new Fv,$v=new K1,e_=new Gv,x0=[],S0=[],y0=new Float32Array(16),b0=new Float32Array(9),M0=new Float32Array(4);function Eo(a,e,n){const o=a[0];if(o<=0||o>0)return a;const r=e*n;let s=x0[r];if(s===void 0&&(s=new Float32Array(r),x0[r]=s),e!==0){o.toArray(s,0);for(let u=1,c=0;u!==e;++u)c+=n,a[u].toArray(s,c)}return s}function xn(a,e){if(a.length!==e.length)return!1;for(let n=0,o=a.length;n<o;n++)if(a[n]!==e[n])return!1;return!0}function Sn(a,e){for(let n=0,o=e.length;n<o;n++)a[n]=e[n]}function xc(a,e){let n=S0[e];n===void 0&&(n=new Int32Array(e),S0[e]=n);for(let o=0;o!==e;++o)n[o]=a.allocateTextureUnit();return n}function CE(a,e){const n=this.cache;n[0]!==e&&(a.uniform1f(this.addr,e),n[0]=e)}function RE(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(xn(n,e))return;a.uniform2fv(this.addr,e),Sn(n,e)}}function PE(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(xn(n,e))return;a.uniform3fv(this.addr,e),Sn(n,e)}}function UE(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(xn(n,e))return;a.uniform4fv(this.addr,e),Sn(n,e)}}function DE(a,e){const n=this.cache,o=e.elements;if(o===void 0){if(xn(n,e))return;a.uniformMatrix2fv(this.addr,!1,e),Sn(n,e)}else{if(xn(n,o))return;M0.set(o),a.uniformMatrix2fv(this.addr,!1,M0),Sn(n,o)}}function LE(a,e){const n=this.cache,o=e.elements;if(o===void 0){if(xn(n,e))return;a.uniformMatrix3fv(this.addr,!1,e),Sn(n,e)}else{if(xn(n,o))return;b0.set(o),a.uniformMatrix3fv(this.addr,!1,b0),Sn(n,o)}}function IE(a,e){const n=this.cache,o=e.elements;if(o===void 0){if(xn(n,e))return;a.uniformMatrix4fv(this.addr,!1,e),Sn(n,e)}else{if(xn(n,o))return;y0.set(o),a.uniformMatrix4fv(this.addr,!1,y0),Sn(n,o)}}function FE(a,e){const n=this.cache;n[0]!==e&&(a.uniform1i(this.addr,e),n[0]=e)}function NE(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(xn(n,e))return;a.uniform2iv(this.addr,e),Sn(n,e)}}function OE(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(xn(n,e))return;a.uniform3iv(this.addr,e),Sn(n,e)}}function kE(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(xn(n,e))return;a.uniform4iv(this.addr,e),Sn(n,e)}}function BE(a,e){const n=this.cache;n[0]!==e&&(a.uniform1ui(this.addr,e),n[0]=e)}function zE(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(xn(n,e))return;a.uniform2uiv(this.addr,e),Sn(n,e)}}function GE(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(xn(n,e))return;a.uniform3uiv(this.addr,e),Sn(n,e)}}function VE(a,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(xn(n,e))return;a.uniform4uiv(this.addr,e),Sn(n,e)}}function HE(a,e,n){const o=this.cache,r=n.allocateTextureUnit();o[0]!==r&&(a.uniform1i(this.addr,r),o[0]=r);let s;this.type===a.SAMPLER_2D_SHADOW?(Gh.compareFunction=n.isReversedDepthBuffer()?cp:up,s=Gh):s=Qv,n.setTexture2D(e||s,r)}function WE(a,e,n){const o=this.cache,r=n.allocateTextureUnit();o[0]!==r&&(a.uniform1i(this.addr,r),o[0]=r),n.setTexture3D(e||$v,r)}function XE(a,e,n){const o=this.cache,r=n.allocateTextureUnit();o[0]!==r&&(a.uniform1i(this.addr,r),o[0]=r),n.setTextureCube(e||e_,r)}function jE(a,e,n){const o=this.cache,r=n.allocateTextureUnit();o[0]!==r&&(a.uniform1i(this.addr,r),o[0]=r),n.setTexture2DArray(e||Jv,r)}function YE(a){switch(a){case 5126:return CE;case 35664:return RE;case 35665:return PE;case 35666:return UE;case 35674:return DE;case 35675:return LE;case 35676:return IE;case 5124:case 35670:return FE;case 35667:case 35671:return NE;case 35668:case 35672:return OE;case 35669:case 35673:return kE;case 5125:return BE;case 36294:return zE;case 36295:return GE;case 36296:return VE;case 35678:case 36198:case 36298:case 36306:case 35682:return HE;case 35679:case 36299:case 36307:return WE;case 35680:case 36300:case 36308:case 36293:return XE;case 36289:case 36303:case 36311:case 36292:return jE}}function qE(a,e){a.uniform1fv(this.addr,e)}function KE(a,e){const n=Eo(e,this.size,2);a.uniform2fv(this.addr,n)}function ZE(a,e){const n=Eo(e,this.size,3);a.uniform3fv(this.addr,n)}function QE(a,e){const n=Eo(e,this.size,4);a.uniform4fv(this.addr,n)}function JE(a,e){const n=Eo(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,n)}function $E(a,e){const n=Eo(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,n)}function eT(a,e){const n=Eo(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,n)}function tT(a,e){a.uniform1iv(this.addr,e)}function nT(a,e){a.uniform2iv(this.addr,e)}function iT(a,e){a.uniform3iv(this.addr,e)}function rT(a,e){a.uniform4iv(this.addr,e)}function aT(a,e){a.uniform1uiv(this.addr,e)}function sT(a,e){a.uniform2uiv(this.addr,e)}function oT(a,e){a.uniform3uiv(this.addr,e)}function lT(a,e){a.uniform4uiv(this.addr,e)}function uT(a,e,n){const o=this.cache,r=e.length,s=xc(n,r);xn(o,s)||(a.uniform1iv(this.addr,s),Sn(o,s));let u;this.type===a.SAMPLER_2D_SHADOW?u=Gh:u=Qv;for(let c=0;c!==r;++c)n.setTexture2D(e[c]||u,s[c])}function cT(a,e,n){const o=this.cache,r=e.length,s=xc(n,r);xn(o,s)||(a.uniform1iv(this.addr,s),Sn(o,s));for(let u=0;u!==r;++u)n.setTexture3D(e[u]||$v,s[u])}function fT(a,e,n){const o=this.cache,r=e.length,s=xc(n,r);xn(o,s)||(a.uniform1iv(this.addr,s),Sn(o,s));for(let u=0;u!==r;++u)n.setTextureCube(e[u]||e_,s[u])}function dT(a,e,n){const o=this.cache,r=e.length,s=xc(n,r);xn(o,s)||(a.uniform1iv(this.addr,s),Sn(o,s));for(let u=0;u!==r;++u)n.setTexture2DArray(e[u]||Jv,s[u])}function hT(a){switch(a){case 5126:return qE;case 35664:return KE;case 35665:return ZE;case 35666:return QE;case 35674:return JE;case 35675:return $E;case 35676:return eT;case 5124:case 35670:return tT;case 35667:case 35671:return nT;case 35668:case 35672:return iT;case 35669:case 35673:return rT;case 5125:return aT;case 36294:return sT;case 36295:return oT;case 36296:return lT;case 35678:case 36198:case 36298:case 36306:case 35682:return uT;case 35679:case 36299:case 36307:return cT;case 35680:case 36300:case 36308:case 36293:return fT;case 36289:case 36303:case 36311:case 36292:return dT}}class pT{constructor(e,n,o){this.id=e,this.addr=o,this.cache=[],this.type=n.type,this.setValue=YE(n.type)}}class mT{constructor(e,n,o){this.id=e,this.addr=o,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=hT(n.type)}}class gT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,o){const r=this.seq;for(let s=0,u=r.length;s!==u;++s){const c=r[s];c.setValue(e,n[c.id],o)}}}const Ld=/(\w+)(\])?(\[|\.)?/g;function E0(a,e){a.seq.push(e),a.map[e.id]=e}function vT(a,e,n){const o=a.name,r=o.length;for(Ld.lastIndex=0;;){const s=Ld.exec(o),u=Ld.lastIndex;let c=s[1];const d=s[2]==="]",h=s[3];if(d&&(c=c|0),h===void 0||h==="["&&u+2===r){E0(n,h===void 0?new pT(c,a,e):new mT(c,a,e));break}else{let _=n.map[c];_===void 0&&(_=new gT(c),E0(n,_)),n=_}}}class ic{constructor(e,n){this.seq=[],this.map={};const o=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let u=0;u<o;++u){const c=e.getActiveUniform(n,u),d=e.getUniformLocation(n,c.name);vT(c,d,this)}const r=[],s=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(u):s.push(u);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,o,r){const s=this.map[n];s!==void 0&&s.setValue(e,o,r)}setOptional(e,n,o){const r=n[o];r!==void 0&&this.setValue(e,o,r)}static upload(e,n,o,r){for(let s=0,u=n.length;s!==u;++s){const c=n[s],d=o[c.id];d.needsUpdate!==!1&&c.setValue(e,d.value,r)}}static seqWithValue(e,n){const o=[];for(let r=0,s=e.length;r!==s;++r){const u=e[r];u.id in n&&o.push(u)}return o}}function T0(a,e,n){const o=a.createShader(e);return a.shaderSource(o,n),a.compileShader(o),o}const _T=37297;let xT=0;function ST(a,e){const n=a.split(`
`),o=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let u=r;u<s;u++){const c=u+1;o.push(`${c===e?">":" "} ${c}: ${n[u]}`)}return o.join(`
`)}const w0=new St;function yT(a){Lt._getMatrix(w0,Lt.workingColorSpace,a);const e=`mat3( ${w0.elements.map(n=>n.toFixed(4))} )`;switch(Lt.getTransfer(a)){case lc:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function A0(a,e,n){const o=a.getShaderParameter(e,a.COMPILE_STATUS),s=(a.getShaderInfoLog(e)||"").trim();if(o&&s==="")return"";const u=/ERROR: 0:(\d+)/.exec(s);if(u){const c=parseInt(u[1]);return n.toUpperCase()+`

`+s+`

`+ST(a.getShaderSource(e),c)}else return s}function bT(a,e){const n=yT(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const MT={[xv]:"Linear",[Sv]:"Reinhard",[yv]:"Cineon",[np]:"ACESFilmic",[Mv]:"AgX",[Ev]:"Neutral",[bv]:"Custom"};function ET(a,e){const n=MT[e];return n===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const qu=new pe;function TT(){Lt.getLuminanceCoefficients(qu);const a=qu.x.toFixed(4),e=qu.y.toFixed(4),n=qu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wT(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function AT(a){const e=[];for(const n in a){const o=a[n];o!==!1&&e.push("#define "+n+" "+o)}return e.join(`
`)}function CT(a,e){const n={},o=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let r=0;r<o;r++){const s=a.getActiveAttrib(e,r),u=s.name;let c=1;s.type===a.FLOAT_MAT2&&(c=2),s.type===a.FLOAT_MAT3&&(c=3),s.type===a.FLOAT_MAT4&&(c=4),n[u]={type:s.type,location:a.getAttribLocation(e,u),locationSize:c}}return n}function vl(a){return a!==""}function C0(a,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function R0(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const RT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(a){return a.replace(RT,UT)}const PT=new Map;function UT(a,e){let n=yt[e];if(n===void 0){const o=PT.get(e);if(o!==void 0)n=yt[o],vt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,o);else throw new Error("Can not resolve #include <"+e+">")}return Vh(n)}const DT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P0(a){return a.replace(DT,LT)}function LT(a,e,n,o){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=o.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function U0(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const IT={[_l]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function FT(a){return IT[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const NT={[cs]:"ENVMAP_TYPE_CUBE",[_o]:"ENVMAP_TYPE_CUBE",[gc]:"ENVMAP_TYPE_CUBE_UV"};function OT(a){return a.envMap===!1?"ENVMAP_TYPE_CUBE":NT[a.envMapMode]||"ENVMAP_TYPE_CUBE"}const kT={[_o]:"ENVMAP_MODE_REFRACTION"};function BT(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":kT[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const zT={[_v]:"ENVMAP_BLENDING_MULTIPLY",[A1]:"ENVMAP_BLENDING_MIX",[C1]:"ENVMAP_BLENDING_ADD"};function GT(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":zT[a.combine]||"ENVMAP_BLENDING_NONE"}function VT(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,o=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:o,maxMip:n}}function HT(a,e,n,o){const r=a.getContext(),s=n.defines;let u=n.vertexShader,c=n.fragmentShader;const d=FT(n),h=OT(n),p=BT(n),_=GT(n),g=VT(n),x=wT(n),b=AT(s),E=r.createProgram();let y,S,w=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(vl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(vl).join(`
`),S.length>0&&(S+=`
`)):(y=[U0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+d:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),S=[U0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",n.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+d:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==$i?"#define TONE_MAPPING":"",n.toneMapping!==$i?yt.tonemapping_pars_fragment:"",n.toneMapping!==$i?ET("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,bT("linearToOutputTexel",n.outputColorSpace),TT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(vl).join(`
`)),u=Vh(u),u=C0(u,n),u=R0(u,n),c=Vh(c),c=C0(c,n),c=R0(c,n),u=P0(u),c=P0(c),n.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,y=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",n.glslVersion===Vg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Vg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const R=w+y+u,A=w+S+c,L=T0(r,r.VERTEX_SHADER,R),I=T0(r,r.FRAGMENT_SHADER,A);r.attachShader(E,L),r.attachShader(E,I),n.index0AttributeName!==void 0?r.bindAttribLocation(E,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(E,0,"position"),r.linkProgram(E);function D(z){if(a.debug.checkShaderErrors){const O=r.getProgramInfoLog(E)||"",V=r.getShaderInfoLog(L)||"",G=r.getShaderInfoLog(I)||"",Z=O.trim(),k=V.trim(),W=G.trim();let ae=!0,J=!0;if(r.getProgramParameter(E,r.LINK_STATUS)===!1)if(ae=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(r,E,L,I);else{const ne=A0(r,L,"vertex"),j=A0(r,I,"fragment");Ft("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(E,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+Z+`
`+ne+`
`+j)}else Z!==""?vt("WebGLProgram: Program Info Log:",Z):(k===""||W==="")&&(J=!1);J&&(z.diagnostics={runnable:ae,programLog:Z,vertexShader:{log:k,prefix:y},fragmentShader:{log:W,prefix:S}})}r.deleteShader(L),r.deleteShader(I),M=new ic(r,E),U=CT(r,E)}let M;this.getUniforms=function(){return M===void 0&&D(this),M};let U;this.getAttributes=function(){return U===void 0&&D(this),U};let X=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=r.getProgramParameter(E,_T)),X},this.destroy=function(){o.releaseStatesOfProgram(this),r.deleteProgram(E),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xT++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=L,this.fragmentShader=I,this}let WT=0;class XT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,o=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(o),u=this._getShaderCacheForMaterial(e);return u.has(r)===!1&&(u.add(r),r.usedTimes++),u.has(s)===!1&&(u.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const o of n)o.usedTimes--,o.usedTimes===0&&this.shaderCache.delete(o.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let o=n.get(e);return o===void 0&&(o=new Set,n.set(e,o)),o}_getShaderStage(e){const n=this.shaderCache;let o=n.get(e);return o===void 0&&(o=new jT(e),n.set(e,o)),o}}class jT{constructor(e){this.id=WT++,this.code=e,this.usedTimes=0}}function YT(a,e,n,o,r,s){const u=new wl,c=new XT,d=new Set,h=[],p=new Map,_=o.logarithmicDepthBuffer;let g=o.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(M){return d.add(M),M===0?"uv":`uv${M}`}function E(M,U,X,z,O){const V=z.fog,G=O.geometry,Z=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,W=e.get(M.envMap||Z,k),ae=W&&W.mapping===gc?W.image.height:null,J=x[M.type];M.precision!==null&&(g=o.getMaxPrecision(M.precision),g!==M.precision&&vt("WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));const ne=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,j=ne!==void 0?ne.length:0;let $=0;G.morphAttributes.position!==void 0&&($=1),G.morphAttributes.normal!==void 0&&($=2),G.morphAttributes.color!==void 0&&($=3);let ie,F,Y,H;if(J){const st=Sr[J];ie=st.vertexShader,F=st.fragmentShader}else ie=M.vertexShader,F=M.fragmentShader,c.update(M),Y=c.getVertexShaderID(M),H=c.getFragmentShaderID(M);const K=a.getRenderTarget(),te=a.state.buffers.depth.getReversed(),_e=O.isInstancedMesh===!0,Se=O.isBatchedMesh===!0,ye=!!M.map,be=!!M.matcap,Ge=!!W,je=!!M.aoMap,Fe=!!M.lightMap,Le=!!M.bumpMap,We=!!M.normalMap,B=!!M.displacementMap,Ve=!!M.emissiveMap,Ie=!!M.metalnessMap,xe=!!M.roughnessMap,De=M.anisotropy>0,N=M.clearcoat>0,T=M.dispersion>0,q=M.iridescence>0,de=M.sheen>0,oe=M.transmission>0,se=De&&!!M.anisotropyMap,Pe=N&&!!M.clearcoatMap,we=N&&!!M.clearcoatNormalMap,ze=N&&!!M.clearcoatRoughnessMap,Ze=q&&!!M.iridescenceMap,Me=q&&!!M.iridescenceThicknessMap,Te=de&&!!M.sheenColorMap,Ae=de&&!!M.sheenRoughnessMap,Be=!!M.specularMap,Ne=!!M.specularColorMap,lt=!!M.specularIntensityMap,ee=oe&&!!M.transmissionMap,Ee=oe&&!!M.thicknessMap,Re=!!M.gradientMap,Ke=!!M.alphaMap,Ce=M.alphaTest>0,ue=!!M.alphaHash,He=!!M.extensions;let nt=$i;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(nt=a.toneMapping);const tt={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:F,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:Se,batchingColor:Se&&O._colorsTexture!==null,instancing:_e,instancingColor:_e&&O.instanceColor!==null,instancingMorph:_e&&O.morphTexture!==null,outputColorSpace:K===null?a.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:fs,alphaToCoverage:!!M.alphaToCoverage,map:ye,matcap:be,envMap:Ge,envMapMode:Ge&&W.mapping,envMapCubeUVHeight:ae,aoMap:je,lightMap:Fe,bumpMap:Le,normalMap:We,displacementMap:B,emissiveMap:Ve,normalMapObjectSpace:We&&M.normalMapType===D1,normalMapTangentSpace:We&&M.normalMapType===Lv,metalnessMap:Ie,roughnessMap:xe,anisotropy:De,anisotropyMap:se,clearcoat:N,clearcoatMap:Pe,clearcoatNormalMap:we,clearcoatRoughnessMap:ze,dispersion:T,iridescence:q,iridescenceMap:Ze,iridescenceThicknessMap:Me,sheen:de,sheenColorMap:Te,sheenRoughnessMap:Ae,specularMap:Be,specularColorMap:Ne,specularIntensityMap:lt,transmission:oe,transmissionMap:ee,thicknessMap:Ee,gradientMap:Re,opaque:M.transparent===!1&&M.blending===po&&M.alphaToCoverage===!1,alphaMap:Ke,alphaTest:Ce,alphaHash:ue,combine:M.combine,mapUv:ye&&b(M.map.channel),aoMapUv:je&&b(M.aoMap.channel),lightMapUv:Fe&&b(M.lightMap.channel),bumpMapUv:Le&&b(M.bumpMap.channel),normalMapUv:We&&b(M.normalMap.channel),displacementMapUv:B&&b(M.displacementMap.channel),emissiveMapUv:Ve&&b(M.emissiveMap.channel),metalnessMapUv:Ie&&b(M.metalnessMap.channel),roughnessMapUv:xe&&b(M.roughnessMap.channel),anisotropyMapUv:se&&b(M.anisotropyMap.channel),clearcoatMapUv:Pe&&b(M.clearcoatMap.channel),clearcoatNormalMapUv:we&&b(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&b(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&b(M.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&b(M.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&b(M.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&b(M.sheenRoughnessMap.channel),specularMapUv:Be&&b(M.specularMap.channel),specularColorMapUv:Ne&&b(M.specularColorMap.channel),specularIntensityMapUv:lt&&b(M.specularIntensityMap.channel),transmissionMapUv:ee&&b(M.transmissionMap.channel),thicknessMapUv:Ee&&b(M.thicknessMap.channel),alphaMapUv:Ke&&b(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(We||De),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(ye||Ke),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||G.attributes.normal===void 0&&We===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:te,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:$,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:a.shadowMap.enabled&&X.length>0,shadowMapType:a.shadowMap.type,toneMapping:nt,decodeVideoTexture:ye&&M.map.isVideoTexture===!0&&Lt.getTransfer(M.map.colorSpace)===Ht,decodeVideoTextureEmissive:Ve&&M.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(M.emissiveMap.colorSpace)===Ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===yr,flipSided:M.side===gi,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return tt.vertexUv1s=d.has(1),tt.vertexUv2s=d.has(2),tt.vertexUv3s=d.has(3),d.clear(),tt}function y(M){const U=[];if(M.shaderID?U.push(M.shaderID):(U.push(M.customVertexShaderID),U.push(M.customFragmentShaderID)),M.defines!==void 0)for(const X in M.defines)U.push(X),U.push(M.defines[X]);return M.isRawShaderMaterial===!1&&(S(U,M),w(U,M),U.push(a.outputColorSpace)),U.push(M.customProgramCacheKey),U.join()}function S(M,U){M.push(U.precision),M.push(U.outputColorSpace),M.push(U.envMapMode),M.push(U.envMapCubeUVHeight),M.push(U.mapUv),M.push(U.alphaMapUv),M.push(U.lightMapUv),M.push(U.aoMapUv),M.push(U.bumpMapUv),M.push(U.normalMapUv),M.push(U.displacementMapUv),M.push(U.emissiveMapUv),M.push(U.metalnessMapUv),M.push(U.roughnessMapUv),M.push(U.anisotropyMapUv),M.push(U.clearcoatMapUv),M.push(U.clearcoatNormalMapUv),M.push(U.clearcoatRoughnessMapUv),M.push(U.iridescenceMapUv),M.push(U.iridescenceThicknessMapUv),M.push(U.sheenColorMapUv),M.push(U.sheenRoughnessMapUv),M.push(U.specularMapUv),M.push(U.specularColorMapUv),M.push(U.specularIntensityMapUv),M.push(U.transmissionMapUv),M.push(U.thicknessMapUv),M.push(U.combine),M.push(U.fogExp2),M.push(U.sizeAttenuation),M.push(U.morphTargetsCount),M.push(U.morphAttributeCount),M.push(U.numDirLights),M.push(U.numPointLights),M.push(U.numSpotLights),M.push(U.numSpotLightMaps),M.push(U.numHemiLights),M.push(U.numRectAreaLights),M.push(U.numDirLightShadows),M.push(U.numPointLightShadows),M.push(U.numSpotLightShadows),M.push(U.numSpotLightShadowsWithMaps),M.push(U.numLightProbes),M.push(U.shadowMapType),M.push(U.toneMapping),M.push(U.numClippingPlanes),M.push(U.numClipIntersection),M.push(U.depthPacking)}function w(M,U){u.disableAll(),U.instancing&&u.enable(0),U.instancingColor&&u.enable(1),U.instancingMorph&&u.enable(2),U.matcap&&u.enable(3),U.envMap&&u.enable(4),U.normalMapObjectSpace&&u.enable(5),U.normalMapTangentSpace&&u.enable(6),U.clearcoat&&u.enable(7),U.iridescence&&u.enable(8),U.alphaTest&&u.enable(9),U.vertexColors&&u.enable(10),U.vertexAlphas&&u.enable(11),U.vertexUv1s&&u.enable(12),U.vertexUv2s&&u.enable(13),U.vertexUv3s&&u.enable(14),U.vertexTangents&&u.enable(15),U.anisotropy&&u.enable(16),U.alphaHash&&u.enable(17),U.batching&&u.enable(18),U.dispersion&&u.enable(19),U.batchingColor&&u.enable(20),U.gradientMap&&u.enable(21),M.push(u.mask),u.disableAll(),U.fog&&u.enable(0),U.useFog&&u.enable(1),U.flatShading&&u.enable(2),U.logarithmicDepthBuffer&&u.enable(3),U.reversedDepthBuffer&&u.enable(4),U.skinning&&u.enable(5),U.morphTargets&&u.enable(6),U.morphNormals&&u.enable(7),U.morphColors&&u.enable(8),U.premultipliedAlpha&&u.enable(9),U.shadowMapEnabled&&u.enable(10),U.doubleSided&&u.enable(11),U.flipSided&&u.enable(12),U.useDepthPacking&&u.enable(13),U.dithering&&u.enable(14),U.transmission&&u.enable(15),U.sheen&&u.enable(16),U.opaque&&u.enable(17),U.pointsUvs&&u.enable(18),U.decodeVideoTexture&&u.enable(19),U.decodeVideoTextureEmissive&&u.enable(20),U.alphaToCoverage&&u.enable(21),M.push(u.mask)}function R(M){const U=x[M.type];let X;if(U){const z=Sr[U];X=Wv.clone(z.uniforms)}else X=M.uniforms;return X}function A(M,U){let X=p.get(U);return X!==void 0?++X.usedTimes:(X=new HT(a,U,M,r),h.push(X),p.set(U,X)),X}function L(M){if(--M.usedTimes===0){const U=h.indexOf(M);h[U]=h[h.length-1],h.pop(),p.delete(M.cacheKey),M.destroy()}}function I(M){c.remove(M)}function D(){c.dispose()}return{getParameters:E,getProgramCacheKey:y,getUniforms:R,acquireProgram:A,releaseProgram:L,releaseShaderCache:I,programs:h,dispose:D}}function qT(){let a=new WeakMap;function e(u){return a.has(u)}function n(u){let c=a.get(u);return c===void 0&&(c={},a.set(u,c)),c}function o(u){a.delete(u)}function r(u,c,d){a.get(u)[c]=d}function s(){a=new WeakMap}return{has:e,get:n,remove:o,update:r,dispose:s}}function KT(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function D0(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function L0(){const a=[];let e=0;const n=[],o=[],r=[];function s(){e=0,n.length=0,o.length=0,r.length=0}function u(g){let x=0;return g.isInstancedMesh&&(x+=2),g.isSkinnedMesh&&(x+=1),x}function c(g,x,b,E,y,S){let w=a[e];return w===void 0?(w={id:g.id,object:g,geometry:x,material:b,materialVariant:u(g),groupOrder:E,renderOrder:g.renderOrder,z:y,group:S},a[e]=w):(w.id=g.id,w.object=g,w.geometry=x,w.material=b,w.materialVariant=u(g),w.groupOrder=E,w.renderOrder=g.renderOrder,w.z=y,w.group=S),e++,w}function d(g,x,b,E,y,S){const w=c(g,x,b,E,y,S);b.transmission>0?o.push(w):b.transparent===!0?r.push(w):n.push(w)}function h(g,x,b,E,y,S){const w=c(g,x,b,E,y,S);b.transmission>0?o.unshift(w):b.transparent===!0?r.unshift(w):n.unshift(w)}function p(g,x){n.length>1&&n.sort(g||KT),o.length>1&&o.sort(x||D0),r.length>1&&r.sort(x||D0)}function _(){for(let g=e,x=a.length;g<x;g++){const b=a[g];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:n,transmissive:o,transparent:r,init:s,push:d,unshift:h,finish:_,sort:p}}function ZT(){let a=new WeakMap;function e(o,r){const s=a.get(o);let u;return s===void 0?(u=new L0,a.set(o,[u])):r>=s.length?(u=new L0,s.push(u)):u=s[r],u}function n(){a=new WeakMap}return{get:e,dispose:n}}function QT(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new pe,color:new Rt};break;case"SpotLight":n={position:new pe,direction:new pe,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new pe,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new pe,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":n={color:new Rt,position:new pe,halfWidth:new pe,halfHeight:new pe};break}return a[e.id]=n,n}}}function JT(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=n,n}}}let $T=0;function ew(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function tw(a){const e=new QT,n=JT(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)o.probe.push(new pe);const r=new pe,s=new $t,u=new $t;function c(h){let p=0,_=0,g=0;for(let U=0;U<9;U++)o.probe[U].set(0,0,0);let x=0,b=0,E=0,y=0,S=0,w=0,R=0,A=0,L=0,I=0,D=0;h.sort(ew);for(let U=0,X=h.length;U<X;U++){const z=h[U],O=z.color,V=z.intensity,G=z.distance;let Z=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===xo?Z=z.shadow.map.texture:Z=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)p+=O.r*V,_+=O.g*V,g+=O.b*V;else if(z.isLightProbe){for(let k=0;k<9;k++)o.probe[k].addScaledVector(z.sh.coefficients[k],V);D++}else if(z.isDirectionalLight){const k=e.get(z);if(k.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const W=z.shadow,ae=n.get(z);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,o.directionalShadow[x]=ae,o.directionalShadowMap[x]=Z,o.directionalShadowMatrix[x]=z.shadow.matrix,w++}o.directional[x]=k,x++}else if(z.isSpotLight){const k=e.get(z);k.position.setFromMatrixPosition(z.matrixWorld),k.color.copy(O).multiplyScalar(V),k.distance=G,k.coneCos=Math.cos(z.angle),k.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),k.decay=z.decay,o.spot[E]=k;const W=z.shadow;if(z.map&&(o.spotLightMap[L]=z.map,L++,W.updateMatrices(z),z.castShadow&&I++),o.spotLightMatrix[E]=W.matrix,z.castShadow){const ae=n.get(z);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,o.spotShadow[E]=ae,o.spotShadowMap[E]=Z,A++}E++}else if(z.isRectAreaLight){const k=e.get(z);k.color.copy(O).multiplyScalar(V),k.halfWidth.set(z.width*.5,0,0),k.halfHeight.set(0,z.height*.5,0),o.rectArea[y]=k,y++}else if(z.isPointLight){const k=e.get(z);if(k.color.copy(z.color).multiplyScalar(z.intensity),k.distance=z.distance,k.decay=z.decay,z.castShadow){const W=z.shadow,ae=n.get(z);ae.shadowIntensity=W.intensity,ae.shadowBias=W.bias,ae.shadowNormalBias=W.normalBias,ae.shadowRadius=W.radius,ae.shadowMapSize=W.mapSize,ae.shadowCameraNear=W.camera.near,ae.shadowCameraFar=W.camera.far,o.pointShadow[b]=ae,o.pointShadowMap[b]=Z,o.pointShadowMatrix[b]=z.shadow.matrix,R++}o.point[b]=k,b++}else if(z.isHemisphereLight){const k=e.get(z);k.skyColor.copy(z.color).multiplyScalar(V),k.groundColor.copy(z.groundColor).multiplyScalar(V),o.hemi[S]=k,S++}}y>0&&(a.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=Qe.LTC_FLOAT_1,o.rectAreaLTC2=Qe.LTC_FLOAT_2):(o.rectAreaLTC1=Qe.LTC_HALF_1,o.rectAreaLTC2=Qe.LTC_HALF_2)),o.ambient[0]=p,o.ambient[1]=_,o.ambient[2]=g;const M=o.hash;(M.directionalLength!==x||M.pointLength!==b||M.spotLength!==E||M.rectAreaLength!==y||M.hemiLength!==S||M.numDirectionalShadows!==w||M.numPointShadows!==R||M.numSpotShadows!==A||M.numSpotMaps!==L||M.numLightProbes!==D)&&(o.directional.length=x,o.spot.length=E,o.rectArea.length=y,o.point.length=b,o.hemi.length=S,o.directionalShadow.length=w,o.directionalShadowMap.length=w,o.pointShadow.length=R,o.pointShadowMap.length=R,o.spotShadow.length=A,o.spotShadowMap.length=A,o.directionalShadowMatrix.length=w,o.pointShadowMatrix.length=R,o.spotLightMatrix.length=A+L-I,o.spotLightMap.length=L,o.numSpotLightShadowsWithMaps=I,o.numLightProbes=D,M.directionalLength=x,M.pointLength=b,M.spotLength=E,M.rectAreaLength=y,M.hemiLength=S,M.numDirectionalShadows=w,M.numPointShadows=R,M.numSpotShadows=A,M.numSpotMaps=L,M.numLightProbes=D,o.version=$T++)}function d(h,p){let _=0,g=0,x=0,b=0,E=0;const y=p.matrixWorldInverse;for(let S=0,w=h.length;S<w;S++){const R=h[S];if(R.isDirectionalLight){const A=o.directional[_];A.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(y),_++}else if(R.isSpotLight){const A=o.spot[x];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(y),A.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(y),x++}else if(R.isRectAreaLight){const A=o.rectArea[b];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(y),u.identity(),s.copy(R.matrixWorld),s.premultiply(y),u.extractRotation(s),A.halfWidth.set(R.width*.5,0,0),A.halfHeight.set(0,R.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),b++}else if(R.isPointLight){const A=o.point[g];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(y),g++}else if(R.isHemisphereLight){const A=o.hemi[E];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(y),E++}}}return{setup:c,setupView:d,state:o}}function I0(a){const e=new tw(a),n=[],o=[];function r(p){h.camera=p,n.length=0,o.length=0}function s(p){n.push(p)}function u(p){o.push(p)}function c(){e.setup(n)}function d(p){e.setupView(n,p)}const h={lightsArray:n,shadowsArray:o,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:c,setupLightsView:d,pushLight:s,pushShadow:u}}function nw(a){let e=new WeakMap;function n(r,s=0){const u=e.get(r);let c;return u===void 0?(c=new I0(a),e.set(r,[c])):s>=u.length?(c=new I0(a),u.push(c)):c=u[s],c}function o(){e=new WeakMap}return{get:n,dispose:o}}const iw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rw=`uniform sampler2D shadow_pass;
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
}`,aw=[new pe(1,0,0),new pe(-1,0,0),new pe(0,1,0),new pe(0,-1,0),new pe(0,0,1),new pe(0,0,-1)],sw=[new pe(0,-1,0),new pe(0,-1,0),new pe(0,0,1),new pe(0,0,-1),new pe(0,-1,0),new pe(0,-1,0)],F0=new $t,pl=new pe,Id=new pe;function ow(a,e,n){let o=new hp;const r=new Pt,s=new Pt,u=new Jt,c=new Xv,d=new jv,h={},p=n.maxTextureSize,_={[Ra]:gi,[gi]:Ra,[yr]:yr},g=new tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:iw,fragmentShader:rw}),x=g.clone();x.defines.HORIZONTAL_PASS=1;const b=new Ar;b.setAttribute("position",new er(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new ni(b,g),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let S=this.type;this.render=function(I,D,M){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;this.type===Ju&&(vt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=_l);const U=a.getRenderTarget(),X=a.getActiveCubeFace(),z=a.getActiveMipmapLevel(),O=a.state;O.setBlending(jr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=S!==this.type;V&&D.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(Z=>Z.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,Z=I.length;G<Z;G++){const k=I[G],W=k.shadow;if(W===void 0){vt("WebGLShadowMap:",k,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const ae=W.getFrameExtents();r.multiply(ae),s.copy(W.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/ae.x),r.x=s.x*ae.x,W.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/ae.y),r.y=s.y*ae.y,W.mapSize.y=s.y));const J=a.state.buffers.depth.getReversed();if(W.camera._reversedDepth=J,W.map===null||V===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===co){if(k.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Er(r.x,r.y,{format:xo,type:Kr,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),W.map.texture.name=k.name+".shadowMap",W.map.depthTexture=new Al(r.x,r.y,br),W.map.depthTexture.name=k.name+".shadowMapDepth",W.map.depthTexture.format=Zr,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Vn,W.map.depthTexture.magFilter=Vn}else k.isPointLight?(W.map=new Zv(r.x),W.map.depthTexture=new py(r.x,Tr)):(W.map=new Er(r.x,r.y),W.map.depthTexture=new Al(r.x,r.y,Tr)),W.map.depthTexture.name=k.name+".shadowMap",W.map.depthTexture.format=Zr,this.type===_l?(W.map.depthTexture.compareFunction=J?cp:up,W.map.depthTexture.minFilter=Pn,W.map.depthTexture.magFilter=Pn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Vn,W.map.depthTexture.magFilter=Vn);W.camera.updateProjectionMatrix()}const ne=W.map.isWebGLCubeRenderTarget?6:1;for(let j=0;j<ne;j++){if(W.map.isWebGLCubeRenderTarget)a.setRenderTarget(W.map,j),a.clear();else{j===0&&(a.setRenderTarget(W.map),a.clear());const $=W.getViewport(j);u.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),O.viewport(u)}if(k.isPointLight){const $=W.camera,ie=W.matrix,F=k.distance||$.far;F!==$.far&&($.far=F,$.updateProjectionMatrix()),pl.setFromMatrixPosition(k.matrixWorld),$.position.copy(pl),Id.copy($.position),Id.add(aw[j]),$.up.copy(sw[j]),$.lookAt(Id),$.updateMatrixWorld(),ie.makeTranslation(-pl.x,-pl.y,-pl.z),F0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W._frustum.setFromProjectionMatrix(F0,$.coordinateSystem,$.reversedDepth)}else W.updateMatrices(k);o=W.getFrustum(),A(D,M,W.camera,k,this.type)}W.isPointLightShadow!==!0&&this.type===co&&w(W,M),W.needsUpdate=!1}S=this.type,y.needsUpdate=!1,a.setRenderTarget(U,X,z)};function w(I,D){const M=e.update(E);g.defines.VSM_SAMPLES!==I.blurSamples&&(g.defines.VSM_SAMPLES=I.blurSamples,x.defines.VSM_SAMPLES=I.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Er(r.x,r.y,{format:xo,type:Kr})),g.uniforms.shadow_pass.value=I.map.depthTexture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,a.setRenderTarget(I.mapPass),a.clear(),a.renderBufferDirect(D,null,M,g,E,null),x.uniforms.shadow_pass.value=I.mapPass.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,a.setRenderTarget(I.map),a.clear(),a.renderBufferDirect(D,null,M,x,E,null)}function R(I,D,M,U){let X=null;const z=M.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(z!==void 0)X=z;else if(X=M.isPointLight===!0?d:c,a.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const O=X.uuid,V=D.uuid;let G=h[O];G===void 0&&(G={},h[O]=G);let Z=G[V];Z===void 0&&(Z=X.clone(),G[V]=Z,D.addEventListener("dispose",L)),X=Z}if(X.visible=D.visible,X.wireframe=D.wireframe,U===co?X.side=D.shadowSide!==null?D.shadowSide:D.side:X.side=D.shadowSide!==null?D.shadowSide:_[D.side],X.alphaMap=D.alphaMap,X.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,X.map=D.map,X.clipShadows=D.clipShadows,X.clippingPlanes=D.clippingPlanes,X.clipIntersection=D.clipIntersection,X.displacementMap=D.displacementMap,X.displacementScale=D.displacementScale,X.displacementBias=D.displacementBias,X.wireframeLinewidth=D.wireframeLinewidth,X.linewidth=D.linewidth,M.isPointLight===!0&&X.isMeshDistanceMaterial===!0){const O=a.properties.get(X);O.light=M}return X}function A(I,D,M,U,X){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&X===co)&&(!I.frustumCulled||o.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,I.matrixWorld);const V=e.update(I),G=I.material;if(Array.isArray(G)){const Z=V.groups;for(let k=0,W=Z.length;k<W;k++){const ae=Z[k],J=G[ae.materialIndex];if(J&&J.visible){const ne=R(I,J,U,X);I.onBeforeShadow(a,I,D,M,V,ne,ae),a.renderBufferDirect(M,null,V,ne,I,ae),I.onAfterShadow(a,I,D,M,V,ne,ae)}}}else if(G.visible){const Z=R(I,G,U,X);I.onBeforeShadow(a,I,D,M,V,Z,null),a.renderBufferDirect(M,null,V,Z,I,null),I.onAfterShadow(a,I,D,M,V,Z,null)}}const O=I.children;for(let V=0,G=O.length;V<G;V++)A(O[V],D,M,U,X)}function L(I){I.target.removeEventListener("dispose",L);for(const M in h){const U=h[M],X=I.target.uuid;X in U&&(U[X].dispose(),delete U[X])}}}function lw(a,e){function n(){let ee=!1;const Ee=new Jt;let Re=null;const Ke=new Jt(0,0,0,0);return{setMask:function(Ce){Re!==Ce&&!ee&&(a.colorMask(Ce,Ce,Ce,Ce),Re=Ce)},setLocked:function(Ce){ee=Ce},setClear:function(Ce,ue,He,nt,tt){tt===!0&&(Ce*=nt,ue*=nt,He*=nt),Ee.set(Ce,ue,He,nt),Ke.equals(Ee)===!1&&(a.clearColor(Ce,ue,He,nt),Ke.copy(Ee))},reset:function(){ee=!1,Re=null,Ke.set(-1,0,0,0)}}}function o(){let ee=!1,Ee=!1,Re=null,Ke=null,Ce=null;return{setReversed:function(ue){if(Ee!==ue){const He=e.get("EXT_clip_control");ue?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Ee=ue;const nt=Ce;Ce=null,this.setClear(nt)}},getReversed:function(){return Ee},setTest:function(ue){ue?K(a.DEPTH_TEST):te(a.DEPTH_TEST)},setMask:function(ue){Re!==ue&&!ee&&(a.depthMask(ue),Re=ue)},setFunc:function(ue){if(Ee&&(ue=V1[ue]),Ke!==ue){switch(ue){case $d:a.depthFunc(a.NEVER);break;case eh:a.depthFunc(a.ALWAYS);break;case th:a.depthFunc(a.LESS);break;case vo:a.depthFunc(a.LEQUAL);break;case nh:a.depthFunc(a.EQUAL);break;case ih:a.depthFunc(a.GEQUAL);break;case rh:a.depthFunc(a.GREATER);break;case ah:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Ke=ue}},setLocked:function(ue){ee=ue},setClear:function(ue){Ce!==ue&&(Ce=ue,Ee&&(ue=1-ue),a.clearDepth(ue))},reset:function(){ee=!1,Re=null,Ke=null,Ce=null,Ee=!1}}}function r(){let ee=!1,Ee=null,Re=null,Ke=null,Ce=null,ue=null,He=null,nt=null,tt=null;return{setTest:function(st){ee||(st?K(a.STENCIL_TEST):te(a.STENCIL_TEST))},setMask:function(st){Ee!==st&&!ee&&(a.stencilMask(st),Ee=st)},setFunc:function(st,Wt,kt){(Re!==st||Ke!==Wt||Ce!==kt)&&(a.stencilFunc(st,Wt,kt),Re=st,Ke=Wt,Ce=kt)},setOp:function(st,Wt,kt){(ue!==st||He!==Wt||nt!==kt)&&(a.stencilOp(st,Wt,kt),ue=st,He=Wt,nt=kt)},setLocked:function(st){ee=st},setClear:function(st){tt!==st&&(a.clearStencil(st),tt=st)},reset:function(){ee=!1,Ee=null,Re=null,Ke=null,Ce=null,ue=null,He=null,nt=null,tt=null}}}const s=new n,u=new o,c=new r,d=new WeakMap,h=new WeakMap;let p={},_={},g=new WeakMap,x=[],b=null,E=!1,y=null,S=null,w=null,R=null,A=null,L=null,I=null,D=new Rt(0,0,0),M=0,U=!1,X=null,z=null,O=null,V=null,G=null;const Z=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,W=0;const ae=a.getParameter(a.VERSION);ae.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(ae)[1]),k=W>=1):ae.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),k=W>=2);let J=null,ne={};const j=a.getParameter(a.SCISSOR_BOX),$=a.getParameter(a.VIEWPORT),ie=new Jt().fromArray(j),F=new Jt().fromArray($);function Y(ee,Ee,Re,Ke){const Ce=new Uint8Array(4),ue=a.createTexture();a.bindTexture(ee,ue),a.texParameteri(ee,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(ee,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let He=0;He<Re;He++)ee===a.TEXTURE_3D||ee===a.TEXTURE_2D_ARRAY?a.texImage3D(Ee,0,a.RGBA,1,1,Ke,0,a.RGBA,a.UNSIGNED_BYTE,Ce):a.texImage2D(Ee+He,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Ce);return ue}const H={};H[a.TEXTURE_2D]=Y(a.TEXTURE_2D,a.TEXTURE_2D,1),H[a.TEXTURE_CUBE_MAP]=Y(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[a.TEXTURE_2D_ARRAY]=Y(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),H[a.TEXTURE_3D]=Y(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),u.setClear(1),c.setClear(0),K(a.DEPTH_TEST),u.setFunc(vo),Le(!1),We(Og),K(a.CULL_FACE),je(jr);function K(ee){p[ee]!==!0&&(a.enable(ee),p[ee]=!0)}function te(ee){p[ee]!==!1&&(a.disable(ee),p[ee]=!1)}function _e(ee,Ee){return _[ee]!==Ee?(a.bindFramebuffer(ee,Ee),_[ee]=Ee,ee===a.DRAW_FRAMEBUFFER&&(_[a.FRAMEBUFFER]=Ee),ee===a.FRAMEBUFFER&&(_[a.DRAW_FRAMEBUFFER]=Ee),!0):!1}function Se(ee,Ee){let Re=x,Ke=!1;if(ee){Re=g.get(Ee),Re===void 0&&(Re=[],g.set(Ee,Re));const Ce=ee.textures;if(Re.length!==Ce.length||Re[0]!==a.COLOR_ATTACHMENT0){for(let ue=0,He=Ce.length;ue<He;ue++)Re[ue]=a.COLOR_ATTACHMENT0+ue;Re.length=Ce.length,Ke=!0}}else Re[0]!==a.BACK&&(Re[0]=a.BACK,Ke=!0);Ke&&a.drawBuffers(Re)}function ye(ee){return b!==ee?(a.useProgram(ee),b=ee,!0):!1}const be={[rs]:a.FUNC_ADD,[c1]:a.FUNC_SUBTRACT,[f1]:a.FUNC_REVERSE_SUBTRACT};be[d1]=a.MIN,be[h1]=a.MAX;const Ge={[p1]:a.ZERO,[m1]:a.ONE,[g1]:a.SRC_COLOR,[Qd]:a.SRC_ALPHA,[b1]:a.SRC_ALPHA_SATURATE,[S1]:a.DST_COLOR,[_1]:a.DST_ALPHA,[v1]:a.ONE_MINUS_SRC_COLOR,[Jd]:a.ONE_MINUS_SRC_ALPHA,[y1]:a.ONE_MINUS_DST_COLOR,[x1]:a.ONE_MINUS_DST_ALPHA,[M1]:a.CONSTANT_COLOR,[E1]:a.ONE_MINUS_CONSTANT_COLOR,[T1]:a.CONSTANT_ALPHA,[w1]:a.ONE_MINUS_CONSTANT_ALPHA};function je(ee,Ee,Re,Ke,Ce,ue,He,nt,tt,st){if(ee===jr){E===!0&&(te(a.BLEND),E=!1);return}if(E===!1&&(K(a.BLEND),E=!0),ee!==u1){if(ee!==y||st!==U){if((S!==rs||A!==rs)&&(a.blendEquation(a.FUNC_ADD),S=rs,A=rs),st)switch(ee){case po:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Zd:a.blendFunc(a.ONE,a.ONE);break;case kg:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Bg:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Ft("WebGLState: Invalid blending: ",ee);break}else switch(ee){case po:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Zd:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case kg:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bg:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",ee);break}w=null,R=null,L=null,I=null,D.set(0,0,0),M=0,y=ee,U=st}return}Ce=Ce||Ee,ue=ue||Re,He=He||Ke,(Ee!==S||Ce!==A)&&(a.blendEquationSeparate(be[Ee],be[Ce]),S=Ee,A=Ce),(Re!==w||Ke!==R||ue!==L||He!==I)&&(a.blendFuncSeparate(Ge[Re],Ge[Ke],Ge[ue],Ge[He]),w=Re,R=Ke,L=ue,I=He),(nt.equals(D)===!1||tt!==M)&&(a.blendColor(nt.r,nt.g,nt.b,tt),D.copy(nt),M=tt),y=ee,U=!1}function Fe(ee,Ee){ee.side===yr?te(a.CULL_FACE):K(a.CULL_FACE);let Re=ee.side===gi;Ee&&(Re=!Re),Le(Re),ee.blending===po&&ee.transparent===!1?je(jr):je(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),u.setFunc(ee.depthFunc),u.setTest(ee.depthTest),u.setMask(ee.depthWrite),s.setMask(ee.colorWrite);const Ke=ee.stencilWrite;c.setTest(Ke),Ke&&(c.setMask(ee.stencilWriteMask),c.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),c.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),Ve(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?K(a.SAMPLE_ALPHA_TO_COVERAGE):te(a.SAMPLE_ALPHA_TO_COVERAGE)}function Le(ee){X!==ee&&(ee?a.frontFace(a.CW):a.frontFace(a.CCW),X=ee)}function We(ee){ee!==s1?(K(a.CULL_FACE),ee!==z&&(ee===Og?a.cullFace(a.BACK):ee===o1?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):te(a.CULL_FACE),z=ee}function B(ee){ee!==O&&(k&&a.lineWidth(ee),O=ee)}function Ve(ee,Ee,Re){ee?(K(a.POLYGON_OFFSET_FILL),(V!==Ee||G!==Re)&&(V=Ee,G=Re,u.getReversed()&&(Ee=-Ee),a.polygonOffset(Ee,Re))):te(a.POLYGON_OFFSET_FILL)}function Ie(ee){ee?K(a.SCISSOR_TEST):te(a.SCISSOR_TEST)}function xe(ee){ee===void 0&&(ee=a.TEXTURE0+Z-1),J!==ee&&(a.activeTexture(ee),J=ee)}function De(ee,Ee,Re){Re===void 0&&(J===null?Re=a.TEXTURE0+Z-1:Re=J);let Ke=ne[Re];Ke===void 0&&(Ke={type:void 0,texture:void 0},ne[Re]=Ke),(Ke.type!==ee||Ke.texture!==Ee)&&(J!==Re&&(a.activeTexture(Re),J=Re),a.bindTexture(ee,Ee||H[ee]),Ke.type=ee,Ke.texture=Ee)}function N(){const ee=ne[J];ee!==void 0&&ee.type!==void 0&&(a.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function T(){try{a.compressedTexImage2D(...arguments)}catch(ee){Ft("WebGLState:",ee)}}function q(){try{a.compressedTexImage3D(...arguments)}catch(ee){Ft("WebGLState:",ee)}}function de(){try{a.texSubImage2D(...arguments)}catch(ee){Ft("WebGLState:",ee)}}function oe(){try{a.texSubImage3D(...arguments)}catch(ee){Ft("WebGLState:",ee)}}function se(){try{a.compressedTexSubImage2D(...arguments)}catch(ee){Ft("WebGLState:",ee)}}function Pe(){try{a.compressedTexSubImage3D(...arguments)}catch(ee){Ft("WebGLState:",ee)}}function we(){try{a.texStorage2D(...arguments)}catch(ee){Ft("WebGLState:",ee)}}function ze(){try{a.texStorage3D(...arguments)}catch(ee){Ft("WebGLState:",ee)}}function Ze(){try{a.texImage2D(...arguments)}catch(ee){Ft("WebGLState:",ee)}}function Me(){try{a.texImage3D(...arguments)}catch(ee){Ft("WebGLState:",ee)}}function Te(ee){ie.equals(ee)===!1&&(a.scissor(ee.x,ee.y,ee.z,ee.w),ie.copy(ee))}function Ae(ee){F.equals(ee)===!1&&(a.viewport(ee.x,ee.y,ee.z,ee.w),F.copy(ee))}function Be(ee,Ee){let Re=h.get(Ee);Re===void 0&&(Re=new WeakMap,h.set(Ee,Re));let Ke=Re.get(ee);Ke===void 0&&(Ke=a.getUniformBlockIndex(Ee,ee.name),Re.set(ee,Ke))}function Ne(ee,Ee){const Ke=h.get(Ee).get(ee);d.get(Ee)!==Ke&&(a.uniformBlockBinding(Ee,Ke,ee.__bindingPointIndex),d.set(Ee,Ke))}function lt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),u.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),p={},J=null,ne={},_={},g=new WeakMap,x=[],b=null,E=!1,y=null,S=null,w=null,R=null,A=null,L=null,I=null,D=new Rt(0,0,0),M=0,U=!1,X=null,z=null,O=null,V=null,G=null,ie.set(0,0,a.canvas.width,a.canvas.height),F.set(0,0,a.canvas.width,a.canvas.height),s.reset(),u.reset(),c.reset()}return{buffers:{color:s,depth:u,stencil:c},enable:K,disable:te,bindFramebuffer:_e,drawBuffers:Se,useProgram:ye,setBlending:je,setMaterial:Fe,setFlipSided:Le,setCullFace:We,setLineWidth:B,setPolygonOffset:Ve,setScissorTest:Ie,activeTexture:xe,bindTexture:De,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:q,texImage2D:Ze,texImage3D:Me,updateUBOMapping:Be,uniformBlockBinding:Ne,texStorage2D:we,texStorage3D:ze,texSubImage2D:de,texSubImage3D:oe,compressedTexSubImage2D:se,compressedTexSubImage3D:Pe,scissor:Te,viewport:Ae,reset:lt}}function uw(a,e,n,o,r,s,u){const c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Pt,p=new WeakMap;let _;const g=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,T){return x?new OffscreenCanvas(N,T):uc("canvas")}function E(N,T,q){let de=1;const oe=De(N);if((oe.width>q||oe.height>q)&&(de=q/Math.max(oe.width,oe.height)),de<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const se=Math.floor(de*oe.width),Pe=Math.floor(de*oe.height);_===void 0&&(_=b(se,Pe));const we=T?b(se,Pe):_;return we.width=se,we.height=Pe,we.getContext("2d").drawImage(N,0,0,se,Pe),vt("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+se+"x"+Pe+")."),we}else return"data"in N&&vt("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),N;return N}function y(N){return N.generateMipmaps}function S(N){a.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?a.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function R(N,T,q,de,oe=!1){if(N!==null){if(a[N]!==void 0)return a[N];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let se=T;if(T===a.RED&&(q===a.FLOAT&&(se=a.R32F),q===a.HALF_FLOAT&&(se=a.R16F),q===a.UNSIGNED_BYTE&&(se=a.R8)),T===a.RED_INTEGER&&(q===a.UNSIGNED_BYTE&&(se=a.R8UI),q===a.UNSIGNED_SHORT&&(se=a.R16UI),q===a.UNSIGNED_INT&&(se=a.R32UI),q===a.BYTE&&(se=a.R8I),q===a.SHORT&&(se=a.R16I),q===a.INT&&(se=a.R32I)),T===a.RG&&(q===a.FLOAT&&(se=a.RG32F),q===a.HALF_FLOAT&&(se=a.RG16F),q===a.UNSIGNED_BYTE&&(se=a.RG8)),T===a.RG_INTEGER&&(q===a.UNSIGNED_BYTE&&(se=a.RG8UI),q===a.UNSIGNED_SHORT&&(se=a.RG16UI),q===a.UNSIGNED_INT&&(se=a.RG32UI),q===a.BYTE&&(se=a.RG8I),q===a.SHORT&&(se=a.RG16I),q===a.INT&&(se=a.RG32I)),T===a.RGB_INTEGER&&(q===a.UNSIGNED_BYTE&&(se=a.RGB8UI),q===a.UNSIGNED_SHORT&&(se=a.RGB16UI),q===a.UNSIGNED_INT&&(se=a.RGB32UI),q===a.BYTE&&(se=a.RGB8I),q===a.SHORT&&(se=a.RGB16I),q===a.INT&&(se=a.RGB32I)),T===a.RGBA_INTEGER&&(q===a.UNSIGNED_BYTE&&(se=a.RGBA8UI),q===a.UNSIGNED_SHORT&&(se=a.RGBA16UI),q===a.UNSIGNED_INT&&(se=a.RGBA32UI),q===a.BYTE&&(se=a.RGBA8I),q===a.SHORT&&(se=a.RGBA16I),q===a.INT&&(se=a.RGBA32I)),T===a.RGB&&(q===a.UNSIGNED_INT_5_9_9_9_REV&&(se=a.RGB9_E5),q===a.UNSIGNED_INT_10F_11F_11F_REV&&(se=a.R11F_G11F_B10F)),T===a.RGBA){const Pe=oe?lc:Lt.getTransfer(de);q===a.FLOAT&&(se=a.RGBA32F),q===a.HALF_FLOAT&&(se=a.RGBA16F),q===a.UNSIGNED_BYTE&&(se=Pe===Ht?a.SRGB8_ALPHA8:a.RGBA8),q===a.UNSIGNED_SHORT_4_4_4_4&&(se=a.RGBA4),q===a.UNSIGNED_SHORT_5_5_5_1&&(se=a.RGB5_A1)}return(se===a.R16F||se===a.R32F||se===a.RG16F||se===a.RG32F||se===a.RGBA16F||se===a.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function A(N,T){let q;return N?T===null||T===Tr||T===El?q=a.DEPTH24_STENCIL8:T===br?q=a.DEPTH32F_STENCIL8:T===Ml&&(q=a.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Tr||T===El?q=a.DEPTH_COMPONENT24:T===br?q=a.DEPTH_COMPONENT32F:T===Ml&&(q=a.DEPTH_COMPONENT16),q}function L(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Vn&&N.minFilter!==Pn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function I(N){const T=N.target;T.removeEventListener("dispose",I),M(T),T.isVideoTexture&&p.delete(T)}function D(N){const T=N.target;T.removeEventListener("dispose",D),X(T)}function M(N){const T=o.get(N);if(T.__webglInit===void 0)return;const q=N.source,de=g.get(q);if(de){const oe=de[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&U(N),Object.keys(de).length===0&&g.delete(q)}o.remove(N)}function U(N){const T=o.get(N);a.deleteTexture(T.__webglTexture);const q=N.source,de=g.get(q);delete de[T.__cacheKey],u.memory.textures--}function X(N){const T=o.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),o.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let oe=0;oe<T.__webglFramebuffer[de].length;oe++)a.deleteFramebuffer(T.__webglFramebuffer[de][oe]);else a.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)a.deleteFramebuffer(T.__webglFramebuffer[de]);else a.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&a.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&a.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&a.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&a.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const q=N.textures;for(let de=0,oe=q.length;de<oe;de++){const se=o.get(q[de]);se.__webglTexture&&(a.deleteTexture(se.__webglTexture),u.memory.textures--),o.remove(q[de])}o.remove(N)}let z=0;function O(){z=0}function V(){const N=z;return N>=r.maxTextures&&vt("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),z+=1,N}function G(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function Z(N,T){const q=o.get(N);if(N.isVideoTexture&&Ie(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){const de=N.image;if(de===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{H(q,N,T);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(a.TEXTURE_2D,q.__webglTexture,a.TEXTURE0+T)}function k(N,T){const q=o.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){H(q,N,T);return}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(a.TEXTURE_2D_ARRAY,q.__webglTexture,a.TEXTURE0+T)}function W(N,T){const q=o.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){H(q,N,T);return}n.bindTexture(a.TEXTURE_3D,q.__webglTexture,a.TEXTURE0+T)}function ae(N,T){const q=o.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&q.__version!==N.version){K(q,N,T);return}n.bindTexture(a.TEXTURE_CUBE_MAP,q.__webglTexture,a.TEXTURE0+T)}const J={[oc]:a.REPEAT,[Xr]:a.CLAMP_TO_EDGE,[sh]:a.MIRRORED_REPEAT},ne={[Vn]:a.NEAREST,[R1]:a.NEAREST_MIPMAP_NEAREST,[Au]:a.NEAREST_MIPMAP_LINEAR,[Pn]:a.LINEAR,[nd]:a.LINEAR_MIPMAP_NEAREST,[ss]:a.LINEAR_MIPMAP_LINEAR},j={[L1]:a.NEVER,[k1]:a.ALWAYS,[I1]:a.LESS,[up]:a.LEQUAL,[F1]:a.EQUAL,[cp]:a.GEQUAL,[N1]:a.GREATER,[O1]:a.NOTEQUAL};function $(N,T){if(T.type===br&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Pn||T.magFilter===nd||T.magFilter===Au||T.magFilter===ss||T.minFilter===Pn||T.minFilter===nd||T.minFilter===Au||T.minFilter===ss)&&vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(N,a.TEXTURE_WRAP_S,J[T.wrapS]),a.texParameteri(N,a.TEXTURE_WRAP_T,J[T.wrapT]),(N===a.TEXTURE_3D||N===a.TEXTURE_2D_ARRAY)&&a.texParameteri(N,a.TEXTURE_WRAP_R,J[T.wrapR]),a.texParameteri(N,a.TEXTURE_MAG_FILTER,ne[T.magFilter]),a.texParameteri(N,a.TEXTURE_MIN_FILTER,ne[T.minFilter]),T.compareFunction&&(a.texParameteri(N,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(N,a.TEXTURE_COMPARE_FUNC,j[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vn||T.minFilter!==Au&&T.minFilter!==ss||T.type===br&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||o.get(T).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");a.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),o.get(T).__currentAnisotropy=T.anisotropy}}}function ie(N,T){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",I));const de=T.source;let oe=g.get(de);oe===void 0&&(oe={},g.set(de,oe));const se=G(T);if(se!==N.__cacheKey){oe[se]===void 0&&(oe[se]={texture:a.createTexture(),usedTimes:0},u.memory.textures++,q=!0),oe[se].usedTimes++;const Pe=oe[N.__cacheKey];Pe!==void 0&&(oe[N.__cacheKey].usedTimes--,Pe.usedTimes===0&&U(T)),N.__cacheKey=se,N.__webglTexture=oe[se].texture}return q}function F(N,T,q){return Math.floor(Math.floor(N/q)/T)}function Y(N,T,q,de){const se=N.updateRanges;if(se.length===0)n.texSubImage2D(a.TEXTURE_2D,0,0,0,T.width,T.height,q,de,T.data);else{se.sort((Me,Te)=>Me.start-Te.start);let Pe=0;for(let Me=1;Me<se.length;Me++){const Te=se[Pe],Ae=se[Me],Be=Te.start+Te.count,Ne=F(Ae.start,T.width,4),lt=F(Te.start,T.width,4);Ae.start<=Be+1&&Ne===lt&&F(Ae.start+Ae.count-1,T.width,4)===Ne?Te.count=Math.max(Te.count,Ae.start+Ae.count-Te.start):(++Pe,se[Pe]=Ae)}se.length=Pe+1;const we=a.getParameter(a.UNPACK_ROW_LENGTH),ze=a.getParameter(a.UNPACK_SKIP_PIXELS),Ze=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,T.width);for(let Me=0,Te=se.length;Me<Te;Me++){const Ae=se[Me],Be=Math.floor(Ae.start/4),Ne=Math.ceil(Ae.count/4),lt=Be%T.width,ee=Math.floor(Be/T.width),Ee=Ne,Re=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,lt),a.pixelStorei(a.UNPACK_SKIP_ROWS,ee),n.texSubImage2D(a.TEXTURE_2D,0,lt,ee,Ee,Re,q,de,T.data)}N.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,we),a.pixelStorei(a.UNPACK_SKIP_PIXELS,ze),a.pixelStorei(a.UNPACK_SKIP_ROWS,Ze)}}function H(N,T,q){let de=a.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=a.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=a.TEXTURE_3D);const oe=ie(N,T),se=T.source;n.bindTexture(de,N.__webglTexture,a.TEXTURE0+q);const Pe=o.get(se);if(se.version!==Pe.__version||oe===!0){n.activeTexture(a.TEXTURE0+q);const we=Lt.getPrimaries(Lt.workingColorSpace),ze=T.colorSpace===wa?null:Lt.getPrimaries(T.colorSpace),Ze=T.colorSpace===wa||we===ze?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let Me=E(T.image,!1,r.maxTextureSize);Me=xe(T,Me);const Te=s.convert(T.format,T.colorSpace),Ae=s.convert(T.type);let Be=R(T.internalFormat,Te,Ae,T.colorSpace,T.isVideoTexture);$(de,T);let Ne;const lt=T.mipmaps,ee=T.isVideoTexture!==!0,Ee=Pe.__version===void 0||oe===!0,Re=se.dataReady,Ke=L(T,Me);if(T.isDepthTexture)Be=A(T.format===os,T.type),Ee&&(ee?n.texStorage2D(a.TEXTURE_2D,1,Be,Me.width,Me.height):n.texImage2D(a.TEXTURE_2D,0,Be,Me.width,Me.height,0,Te,Ae,null));else if(T.isDataTexture)if(lt.length>0){ee&&Ee&&n.texStorage2D(a.TEXTURE_2D,Ke,Be,lt[0].width,lt[0].height);for(let Ce=0,ue=lt.length;Ce<ue;Ce++)Ne=lt[Ce],ee?Re&&n.texSubImage2D(a.TEXTURE_2D,Ce,0,0,Ne.width,Ne.height,Te,Ae,Ne.data):n.texImage2D(a.TEXTURE_2D,Ce,Be,Ne.width,Ne.height,0,Te,Ae,Ne.data);T.generateMipmaps=!1}else ee?(Ee&&n.texStorage2D(a.TEXTURE_2D,Ke,Be,Me.width,Me.height),Re&&Y(T,Me,Te,Ae)):n.texImage2D(a.TEXTURE_2D,0,Be,Me.width,Me.height,0,Te,Ae,Me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ee&&Ee&&n.texStorage3D(a.TEXTURE_2D_ARRAY,Ke,Be,lt[0].width,lt[0].height,Me.depth);for(let Ce=0,ue=lt.length;Ce<ue;Ce++)if(Ne=lt[Ce],T.format!==zi)if(Te!==null)if(ee){if(Re)if(T.layerUpdates.size>0){const He=d0(Ne.width,Ne.height,T.format,T.type);for(const nt of T.layerUpdates){const tt=Ne.data.subarray(nt*He/Ne.data.BYTES_PER_ELEMENT,(nt+1)*He/Ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Ce,0,0,nt,Ne.width,Ne.height,1,Te,tt)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Ce,0,0,0,Ne.width,Ne.height,Me.depth,Te,Ne.data)}else n.compressedTexImage3D(a.TEXTURE_2D_ARRAY,Ce,Be,Ne.width,Ne.height,Me.depth,0,Ne.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Re&&n.texSubImage3D(a.TEXTURE_2D_ARRAY,Ce,0,0,0,Ne.width,Ne.height,Me.depth,Te,Ae,Ne.data):n.texImage3D(a.TEXTURE_2D_ARRAY,Ce,Be,Ne.width,Ne.height,Me.depth,0,Te,Ae,Ne.data)}else{ee&&Ee&&n.texStorage2D(a.TEXTURE_2D,Ke,Be,lt[0].width,lt[0].height);for(let Ce=0,ue=lt.length;Ce<ue;Ce++)Ne=lt[Ce],T.format!==zi?Te!==null?ee?Re&&n.compressedTexSubImage2D(a.TEXTURE_2D,Ce,0,0,Ne.width,Ne.height,Te,Ne.data):n.compressedTexImage2D(a.TEXTURE_2D,Ce,Be,Ne.width,Ne.height,0,Ne.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Re&&n.texSubImage2D(a.TEXTURE_2D,Ce,0,0,Ne.width,Ne.height,Te,Ae,Ne.data):n.texImage2D(a.TEXTURE_2D,Ce,Be,Ne.width,Ne.height,0,Te,Ae,Ne.data)}else if(T.isDataArrayTexture)if(ee){if(Ee&&n.texStorage3D(a.TEXTURE_2D_ARRAY,Ke,Be,Me.width,Me.height,Me.depth),Re)if(T.layerUpdates.size>0){const Ce=d0(Me.width,Me.height,T.format,T.type);for(const ue of T.layerUpdates){const He=Me.data.subarray(ue*Ce/Me.data.BYTES_PER_ELEMENT,(ue+1)*Ce/Me.data.BYTES_PER_ELEMENT);n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ue,Me.width,Me.height,1,Te,Ae,He)}T.clearLayerUpdates()}else n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Te,Ae,Me.data)}else n.texImage3D(a.TEXTURE_2D_ARRAY,0,Be,Me.width,Me.height,Me.depth,0,Te,Ae,Me.data);else if(T.isData3DTexture)ee?(Ee&&n.texStorage3D(a.TEXTURE_3D,Ke,Be,Me.width,Me.height,Me.depth),Re&&n.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Te,Ae,Me.data)):n.texImage3D(a.TEXTURE_3D,0,Be,Me.width,Me.height,Me.depth,0,Te,Ae,Me.data);else if(T.isFramebufferTexture){if(Ee)if(ee)n.texStorage2D(a.TEXTURE_2D,Ke,Be,Me.width,Me.height);else{let Ce=Me.width,ue=Me.height;for(let He=0;He<Ke;He++)n.texImage2D(a.TEXTURE_2D,He,Be,Ce,ue,0,Te,Ae,null),Ce>>=1,ue>>=1}}else if(lt.length>0){if(ee&&Ee){const Ce=De(lt[0]);n.texStorage2D(a.TEXTURE_2D,Ke,Be,Ce.width,Ce.height)}for(let Ce=0,ue=lt.length;Ce<ue;Ce++)Ne=lt[Ce],ee?Re&&n.texSubImage2D(a.TEXTURE_2D,Ce,0,0,Te,Ae,Ne):n.texImage2D(a.TEXTURE_2D,Ce,Be,Te,Ae,Ne);T.generateMipmaps=!1}else if(ee){if(Ee){const Ce=De(Me);n.texStorage2D(a.TEXTURE_2D,Ke,Be,Ce.width,Ce.height)}Re&&n.texSubImage2D(a.TEXTURE_2D,0,0,0,Te,Ae,Me)}else n.texImage2D(a.TEXTURE_2D,0,Be,Te,Ae,Me);y(T)&&S(de),Pe.__version=se.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function K(N,T,q){if(T.image.length!==6)return;const de=ie(N,T),oe=T.source;n.bindTexture(a.TEXTURE_CUBE_MAP,N.__webglTexture,a.TEXTURE0+q);const se=o.get(oe);if(oe.version!==se.__version||de===!0){n.activeTexture(a.TEXTURE0+q);const Pe=Lt.getPrimaries(Lt.workingColorSpace),we=T.colorSpace===wa?null:Lt.getPrimaries(T.colorSpace),ze=T.colorSpace===wa||Pe===we?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,T.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);const Ze=T.isCompressedTexture||T.image[0].isCompressedTexture,Me=T.image[0]&&T.image[0].isDataTexture,Te=[];for(let ue=0;ue<6;ue++)!Ze&&!Me?Te[ue]=E(T.image[ue],!0,r.maxCubemapSize):Te[ue]=Me?T.image[ue].image:T.image[ue],Te[ue]=xe(T,Te[ue]);const Ae=Te[0],Be=s.convert(T.format,T.colorSpace),Ne=s.convert(T.type),lt=R(T.internalFormat,Be,Ne,T.colorSpace),ee=T.isVideoTexture!==!0,Ee=se.__version===void 0||de===!0,Re=oe.dataReady;let Ke=L(T,Ae);$(a.TEXTURE_CUBE_MAP,T);let Ce;if(Ze){ee&&Ee&&n.texStorage2D(a.TEXTURE_CUBE_MAP,Ke,lt,Ae.width,Ae.height);for(let ue=0;ue<6;ue++){Ce=Te[ue].mipmaps;for(let He=0;He<Ce.length;He++){const nt=Ce[He];T.format!==zi?Be!==null?ee?Re&&n.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,nt.width,nt.height,Be,nt.data):n.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,lt,nt.width,nt.height,0,nt.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Re&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,nt.width,nt.height,Be,Ne,nt.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,lt,nt.width,nt.height,0,Be,Ne,nt.data)}}}else{if(Ce=T.mipmaps,ee&&Ee){Ce.length>0&&Ke++;const ue=De(Te[0]);n.texStorage2D(a.TEXTURE_CUBE_MAP,Ke,lt,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Me){ee?Re&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Te[ue].width,Te[ue].height,Be,Ne,Te[ue].data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,lt,Te[ue].width,Te[ue].height,0,Be,Ne,Te[ue].data);for(let He=0;He<Ce.length;He++){const tt=Ce[He].image[ue].image;ee?Re&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,tt.width,tt.height,Be,Ne,tt.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,lt,tt.width,tt.height,0,Be,Ne,tt.data)}}else{ee?Re&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Be,Ne,Te[ue]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,lt,Be,Ne,Te[ue]);for(let He=0;He<Ce.length;He++){const nt=Ce[He];ee?Re&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,Be,Ne,nt.image[ue]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,lt,Be,Ne,nt.image[ue])}}}y(T)&&S(a.TEXTURE_CUBE_MAP),se.__version=oe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function te(N,T,q,de,oe,se){const Pe=s.convert(q.format,q.colorSpace),we=s.convert(q.type),ze=R(q.internalFormat,Pe,we,q.colorSpace),Ze=o.get(T),Me=o.get(q);if(Me.__renderTarget=T,!Ze.__hasExternalTextures){const Te=Math.max(1,T.width>>se),Ae=Math.max(1,T.height>>se);oe===a.TEXTURE_3D||oe===a.TEXTURE_2D_ARRAY?n.texImage3D(oe,se,ze,Te,Ae,T.depth,0,Pe,we,null):n.texImage2D(oe,se,ze,Te,Ae,0,Pe,we,null)}n.bindFramebuffer(a.FRAMEBUFFER,N),Ve(T)?c.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,de,oe,Me.__webglTexture,0,B(T)):(oe===a.TEXTURE_2D||oe>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,de,oe,Me.__webglTexture,se),n.bindFramebuffer(a.FRAMEBUFFER,null)}function _e(N,T,q){if(a.bindRenderbuffer(a.RENDERBUFFER,N),T.depthBuffer){const de=T.depthTexture,oe=de&&de.isDepthTexture?de.type:null,se=A(T.stencilBuffer,oe),Pe=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;Ve(T)?c.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,B(T),se,T.width,T.height):q?a.renderbufferStorageMultisample(a.RENDERBUFFER,B(T),se,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,se,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Pe,a.RENDERBUFFER,N)}else{const de=T.textures;for(let oe=0;oe<de.length;oe++){const se=de[oe],Pe=s.convert(se.format,se.colorSpace),we=s.convert(se.type),ze=R(se.internalFormat,Pe,we,se.colorSpace);Ve(T)?c.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,B(T),ze,T.width,T.height):q?a.renderbufferStorageMultisample(a.RENDERBUFFER,B(T),ze,T.width,T.height):a.renderbufferStorage(a.RENDERBUFFER,ze,T.width,T.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Se(N,T,q){const de=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(a.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=o.get(T.depthTexture);if(oe.__renderTarget=T,(!oe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),de){if(oe.__webglInit===void 0&&(oe.__webglInit=!0,T.depthTexture.addEventListener("dispose",I)),oe.__webglTexture===void 0){oe.__webglTexture=a.createTexture(),n.bindTexture(a.TEXTURE_CUBE_MAP,oe.__webglTexture),$(a.TEXTURE_CUBE_MAP,T.depthTexture);const Ze=s.convert(T.depthTexture.format),Me=s.convert(T.depthTexture.type);let Te;T.depthTexture.format===Zr?Te=a.DEPTH_COMPONENT24:T.depthTexture.format===os&&(Te=a.DEPTH24_STENCIL8);for(let Ae=0;Ae<6;Ae++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,T.width,T.height,0,Ze,Me,null)}}else Z(T.depthTexture,0);const se=oe.__webglTexture,Pe=B(T),we=de?a.TEXTURE_CUBE_MAP_POSITIVE_X+q:a.TEXTURE_2D,ze=T.depthTexture.format===os?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(T.depthTexture.format===Zr)Ve(T)?c.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ze,we,se,0,Pe):a.framebufferTexture2D(a.FRAMEBUFFER,ze,we,se,0);else if(T.depthTexture.format===os)Ve(T)?c.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ze,we,se,0,Pe):a.framebufferTexture2D(a.FRAMEBUFFER,ze,we,se,0);else throw new Error("Unknown depthTexture format")}function ye(N){const T=o.get(N),q=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const de=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){const oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",oe)};de.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=de}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let de=0;de<6;de++)Se(T.__webglFramebuffer[de],N,de);else{const de=N.texture.mipmaps;de&&de.length>0?Se(T.__webglFramebuffer[0],N,0):Se(T.__webglFramebuffer,N,0)}else if(q){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=a.createRenderbuffer(),_e(T.__webglDepthbuffer[de],N,!1);else{const oe=N.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer[de];a.bindRenderbuffer(a.RENDERBUFFER,se),a.framebufferRenderbuffer(a.FRAMEBUFFER,oe,a.RENDERBUFFER,se)}}else{const de=N.texture.mipmaps;if(de&&de.length>0?n.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(a.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=a.createRenderbuffer(),_e(T.__webglDepthbuffer,N,!1);else{const oe=N.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,se),a.framebufferRenderbuffer(a.FRAMEBUFFER,oe,a.RENDERBUFFER,se)}}n.bindFramebuffer(a.FRAMEBUFFER,null)}function be(N,T,q){const de=o.get(N);T!==void 0&&te(de.__webglFramebuffer,N,N.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),q!==void 0&&ye(N)}function Ge(N){const T=N.texture,q=o.get(N),de=o.get(T);N.addEventListener("dispose",D);const oe=N.textures,se=N.isWebGLCubeRenderTarget===!0,Pe=oe.length>1;if(Pe||(de.__webglTexture===void 0&&(de.__webglTexture=a.createTexture()),de.__version=T.version,u.memory.textures++),se){q.__webglFramebuffer=[];for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[we]=[];for(let ze=0;ze<T.mipmaps.length;ze++)q.__webglFramebuffer[we][ze]=a.createFramebuffer()}else q.__webglFramebuffer[we]=a.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let we=0;we<T.mipmaps.length;we++)q.__webglFramebuffer[we]=a.createFramebuffer()}else q.__webglFramebuffer=a.createFramebuffer();if(Pe)for(let we=0,ze=oe.length;we<ze;we++){const Ze=o.get(oe[we]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=a.createTexture(),u.memory.textures++)}if(N.samples>0&&Ve(N)===!1){q.__webglMultisampledFramebuffer=a.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(a.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let we=0;we<oe.length;we++){const ze=oe[we];q.__webglColorRenderbuffer[we]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,q.__webglColorRenderbuffer[we]);const Ze=s.convert(ze.format,ze.colorSpace),Me=s.convert(ze.type),Te=R(ze.internalFormat,Ze,Me,ze.colorSpace,N.isXRRenderTarget===!0),Ae=B(N);a.renderbufferStorageMultisample(a.RENDERBUFFER,Ae,Te,N.width,N.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+we,a.RENDERBUFFER,q.__webglColorRenderbuffer[we])}a.bindRenderbuffer(a.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=a.createRenderbuffer(),_e(q.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(a.FRAMEBUFFER,null)}}if(se){n.bindTexture(a.TEXTURE_CUBE_MAP,de.__webglTexture),$(a.TEXTURE_CUBE_MAP,T);for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0)for(let ze=0;ze<T.mipmaps.length;ze++)te(q.__webglFramebuffer[we][ze],N,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+we,ze);else te(q.__webglFramebuffer[we],N,T,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);y(T)&&S(a.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Pe){for(let we=0,ze=oe.length;we<ze;we++){const Ze=oe[we],Me=o.get(Ze);let Te=a.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Te=N.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),n.bindTexture(Te,Me.__webglTexture),$(Te,Ze),te(q.__webglFramebuffer,N,Ze,a.COLOR_ATTACHMENT0+we,Te,0),y(Ze)&&S(Te)}n.unbindTexture()}else{let we=a.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(we=N.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),n.bindTexture(we,de.__webglTexture),$(we,T),T.mipmaps&&T.mipmaps.length>0)for(let ze=0;ze<T.mipmaps.length;ze++)te(q.__webglFramebuffer[ze],N,T,a.COLOR_ATTACHMENT0,we,ze);else te(q.__webglFramebuffer,N,T,a.COLOR_ATTACHMENT0,we,0);y(T)&&S(we),n.unbindTexture()}N.depthBuffer&&ye(N)}function je(N){const T=N.textures;for(let q=0,de=T.length;q<de;q++){const oe=T[q];if(y(oe)){const se=w(N),Pe=o.get(oe).__webglTexture;n.bindTexture(se,Pe),S(se),n.unbindTexture()}}}const Fe=[],Le=[];function We(N){if(N.samples>0){if(Ve(N)===!1){const T=N.textures,q=N.width,de=N.height;let oe=a.COLOR_BUFFER_BIT;const se=N.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Pe=o.get(N),we=T.length>1;if(we)for(let Ze=0;Ze<T.length;Ze++)n.bindFramebuffer(a.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ze,a.RENDERBUFFER,null),n.bindFramebuffer(a.FRAMEBUFFER,Pe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ze,a.TEXTURE_2D,null,0);n.bindFramebuffer(a.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const ze=N.texture.mipmaps;ze&&ze.length>0?n.bindFramebuffer(a.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):n.bindFramebuffer(a.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ze=0;Ze<T.length;Ze++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(oe|=a.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(oe|=a.STENCIL_BUFFER_BIT)),we){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ze]);const Me=o.get(T[Ze]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Me,0)}a.blitFramebuffer(0,0,q,de,0,0,q,de,oe,a.NEAREST),d===!0&&(Fe.length=0,Le.length=0,Fe.push(a.COLOR_ATTACHMENT0+Ze),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Fe.push(se),Le.push(se),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Le)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Fe))}if(n.bindFramebuffer(a.READ_FRAMEBUFFER,null),n.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),we)for(let Ze=0;Ze<T.length;Ze++){n.bindFramebuffer(a.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ze,a.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ze]);const Me=o.get(T[Ze]).__webglTexture;n.bindFramebuffer(a.FRAMEBUFFER,Pe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ze,a.TEXTURE_2D,Me,0)}n.bindFramebuffer(a.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&d){const T=N.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[T])}}}function B(N){return Math.min(r.maxSamples,N.samples)}function Ve(N){const T=o.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ie(N){const T=u.render.frame;p.get(N)!==T&&(p.set(N,T),N.update())}function xe(N,T){const q=N.colorSpace,de=N.format,oe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==fs&&q!==wa&&(Lt.getTransfer(q)===Ht?(de!==zi||oe!==mi)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",q)),T}function De(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=k,this.setTexture3D=W,this.setTextureCube=ae,this.rebindTextures=be,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function cw(a,e){function n(o,r=wa){let s;const u=Lt.getTransfer(r);if(o===mi)return a.UNSIGNED_BYTE;if(o===rp)return a.UNSIGNED_SHORT_4_4_4_4;if(o===ap)return a.UNSIGNED_SHORT_5_5_5_1;if(o===Cv)return a.UNSIGNED_INT_5_9_9_9_REV;if(o===Rv)return a.UNSIGNED_INT_10F_11F_11F_REV;if(o===wv)return a.BYTE;if(o===Av)return a.SHORT;if(o===Ml)return a.UNSIGNED_SHORT;if(o===ip)return a.INT;if(o===Tr)return a.UNSIGNED_INT;if(o===br)return a.FLOAT;if(o===Kr)return a.HALF_FLOAT;if(o===Pv)return a.ALPHA;if(o===Uv)return a.RGB;if(o===zi)return a.RGBA;if(o===Zr)return a.DEPTH_COMPONENT;if(o===os)return a.DEPTH_STENCIL;if(o===Dv)return a.RED;if(o===sp)return a.RED_INTEGER;if(o===xo)return a.RG;if(o===op)return a.RG_INTEGER;if(o===lp)return a.RGBA_INTEGER;if(o===$u||o===ec||o===tc||o===nc)if(u===Ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(o===$u)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(o===ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(o===tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(o===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(o===$u)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(o===ec)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(o===tc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(o===nc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(o===oh||o===lh||o===uh||o===ch)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(o===oh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(o===lh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(o===uh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(o===ch)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(o===fh||o===dh||o===hh||o===ph||o===mh||o===gh||o===vh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(o===fh||o===dh)return u===Ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(o===hh)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(o===ph)return s.COMPRESSED_R11_EAC;if(o===mh)return s.COMPRESSED_SIGNED_R11_EAC;if(o===gh)return s.COMPRESSED_RG11_EAC;if(o===vh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(o===_h||o===xh||o===Sh||o===yh||o===bh||o===Mh||o===Eh||o===Th||o===wh||o===Ah||o===Ch||o===Rh||o===Ph||o===Uh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(o===_h)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(o===xh)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(o===Sh)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(o===yh)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(o===bh)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(o===Mh)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(o===Eh)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(o===Th)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(o===wh)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(o===Ah)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(o===Ch)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(o===Rh)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(o===Ph)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(o===Uh)return u===Ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(o===Dh||o===Lh||o===Ih)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(o===Dh)return u===Ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(o===Lh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(o===Ih)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(o===Fh||o===Nh||o===Oh||o===kh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(o===Fh)return s.COMPRESSED_RED_RGTC1_EXT;if(o===Nh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(o===Oh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(o===kh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return o===El?a.UNSIGNED_INT_24_8:a[o]!==void 0?a[o]:null}return{convert:n}}const fw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dw=`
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

}`;class hw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const o=new Vv(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,o=new tr({vertexShader:fw,fragmentShader:dw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ni(new Qr(20,20),o)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pw extends yo{constructor(e,n){super();const o=this;let r=null,s=1,u=null,c="local-floor",d=1,h=null,p=null,_=null,g=null,x=null,b=null;const E=typeof XRWebGLBinding<"u",y=new hw,S={},w=n.getContextAttributes();let R=null,A=null;const L=[],I=[],D=new Pt;let M=null;const U=new Bi;U.viewport=new Jt;const X=new Bi;X.viewport=new Jt;const z=[U,X],O=new Ey;let V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=L[H];return K===void 0&&(K=new cd,L[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=L[H];return K===void 0&&(K=new cd,L[H]=K),K.getGripSpace()},this.getHand=function(H){let K=L[H];return K===void 0&&(K=new cd,L[H]=K),K.getHandSpace()};function Z(H){const K=I.indexOf(H.inputSource);if(K===-1)return;const te=L[K];te!==void 0&&(te.update(H.inputSource,H.frame,h||u),te.dispatchEvent({type:H.type,data:H.inputSource}))}function k(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",W);for(let H=0;H<L.length;H++){const K=I[H];K!==null&&(I[H]=null,L[H].disconnect(K))}V=null,G=null,y.reset();for(const H in S)delete S[H];e.setRenderTarget(R),x=null,g=null,_=null,r=null,A=null,Y.stop(),o.isPresenting=!1,e.setPixelRatio(M),e.setSize(D.width,D.height,!1),o.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,o.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){c=H,o.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(H){h=H},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return _===null&&E&&(_=new XRWebGLBinding(r,n)),_},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",W),w.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(D),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,_e=null,Se=null;w.depth&&(Se=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,te=w.stencil?os:Zr,_e=w.stencil?El:Tr);const ye={colorFormat:n.RGBA8,depthFormat:Se,scaleFactor:s};_=this.getBinding(),g=_.createProjectionLayer(ye),r.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),A=new Er(g.textureWidth,g.textureHeight,{format:zi,type:mi,depthTexture:new Al(g.textureWidth,g.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const te={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};x=new XRWebGLLayer(r,n,te),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),A=new Er(x.framebufferWidth,x.framebufferHeight,{format:zi,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(d),h=null,u=await r.requestReferenceSpace(c),Y.setContext(r),Y.start(),o.isPresenting=!0,o.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function W(H){for(let K=0;K<H.removed.length;K++){const te=H.removed[K],_e=I.indexOf(te);_e>=0&&(I[_e]=null,L[_e].disconnect(te))}for(let K=0;K<H.added.length;K++){const te=H.added[K];let _e=I.indexOf(te);if(_e===-1){for(let ye=0;ye<L.length;ye++)if(ye>=I.length){I.push(te),_e=ye;break}else if(I[ye]===null){I[ye]=te,_e=ye;break}if(_e===-1)break}const Se=L[_e];Se&&Se.connect(te)}}const ae=new pe,J=new pe;function ne(H,K,te){ae.setFromMatrixPosition(K.matrixWorld),J.setFromMatrixPosition(te.matrixWorld);const _e=ae.distanceTo(J),Se=K.projectionMatrix.elements,ye=te.projectionMatrix.elements,be=Se[14]/(Se[10]-1),Ge=Se[14]/(Se[10]+1),je=(Se[9]+1)/Se[5],Fe=(Se[9]-1)/Se[5],Le=(Se[8]-1)/Se[0],We=(ye[8]+1)/ye[0],B=be*Le,Ve=be*We,Ie=_e/(-Le+We),xe=Ie*-Le;if(K.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(xe),H.translateZ(Ie),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Se[10]===-1)H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const De=be+Ie,N=Ge+Ie,T=B-xe,q=Ve+(_e-xe),de=je*Ge/N*De,oe=Fe*Ge/N*De;H.projectionMatrix.makePerspective(T,q,de,oe,De,N),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function j(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let K=H.near,te=H.far;y.texture!==null&&(y.depthNear>0&&(K=y.depthNear),y.depthFar>0&&(te=y.depthFar)),O.near=X.near=U.near=K,O.far=X.far=U.far=te,(V!==O.near||G!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,G=O.far),O.layers.mask=H.layers.mask|6,U.layers.mask=O.layers.mask&-5,X.layers.mask=O.layers.mask&-3;const _e=H.parent,Se=O.cameras;j(O,_e);for(let ye=0;ye<Se.length;ye++)j(Se[ye],_e);Se.length===2?ne(O,U,X):O.projectionMatrix.copy(U.projectionMatrix),$(H,O,_e)};function $(H,K,te){te===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(te.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Bh*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(g===null&&x===null))return d},this.setFoveation=function(H){d=H,g!==null&&(g.fixedFoveation=H),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=H)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(O)},this.getCameraTexture=function(H){return S[H]};let ie=null;function F(H,K){if(p=K.getViewerPose(h||u),b=K,p!==null){const te=p.views;x!==null&&(e.setRenderTargetFramebuffer(A,x.framebuffer),e.setRenderTarget(A));let _e=!1;te.length!==O.cameras.length&&(O.cameras.length=0,_e=!0);for(let Ge=0;Ge<te.length;Ge++){const je=te[Ge];let Fe=null;if(x!==null)Fe=x.getViewport(je);else{const We=_.getViewSubImage(g,je);Fe=We.viewport,Ge===0&&(e.setRenderTargetTextures(A,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(A))}let Le=z[Ge];Le===void 0&&(Le=new Bi,Le.layers.enable(Ge),Le.viewport=new Jt,z[Ge]=Le),Le.matrix.fromArray(je.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(je.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Ge===0&&(O.matrix.copy(Le.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),_e===!0&&O.cameras.push(Le)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){_=o.getBinding();const Ge=_.getDepthInformation(te[0]);Ge&&Ge.isValid&&Ge.texture&&y.init(Ge,r.renderState)}if(Se&&Se.includes("camera-access")&&E){e.state.unbindTexture(),_=o.getBinding();for(let Ge=0;Ge<te.length;Ge++){const je=te[Ge].camera;if(je){let Fe=S[je];Fe||(Fe=new Vv,S[je]=Fe);const Le=_.getCameraImage(je);Fe.sourceTexture=Le}}}}for(let te=0;te<L.length;te++){const _e=I[te],Se=L[te];_e!==null&&Se!==void 0&&Se.update(_e,K,h||u)}ie&&ie(H,K),K.detectedPlanes&&o.dispatchEvent({type:"planesdetected",data:K}),b=null}const Y=new Kv;Y.setAnimationLoop(F),this.setAnimationLoop=function(H){ie=H},this.dispose=function(){}}}const ts=new wr,mw=new $t;function gw(a,e){function n(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function o(y,S){S.color.getRGB(y.fogColor.value,Hv(a)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function r(y,S,w,R,A){S.isMeshBasicMaterial?s(y,S):S.isMeshLambertMaterial?(s(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(s(y,S),_(y,S)):S.isMeshPhongMaterial?(s(y,S),p(y,S),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(s(y,S),g(y,S),S.isMeshPhysicalMaterial&&x(y,S,A)):S.isMeshMatcapMaterial?(s(y,S),b(y,S)):S.isMeshDepthMaterial?s(y,S):S.isMeshDistanceMaterial?(s(y,S),E(y,S)):S.isMeshNormalMaterial?s(y,S):S.isLineBasicMaterial?(u(y,S),S.isLineDashedMaterial&&c(y,S)):S.isPointsMaterial?d(y,S,w,R):S.isSpriteMaterial?h(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function s(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,n(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,n(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,n(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===gi&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,n(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===gi&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,n(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,n(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,n(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const w=e.get(S),R=w.envMap,A=w.envMapRotation;R&&(y.envMap.value=R,ts.copy(A),ts.x*=-1,ts.y*=-1,ts.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),y.envMapRotation.value.setFromMatrix4(mw.makeRotationFromEuler(ts)),y.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,n(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,n(S.aoMap,y.aoMapTransform))}function u(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,n(S.map,y.mapTransform))}function c(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function d(y,S,w,R){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*w,y.scale.value=R*.5,S.map&&(y.map.value=S.map,n(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,n(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,n(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,n(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function p(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function _(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function g(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,n(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,n(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function x(y,S,w){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,n(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,n(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,n(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,n(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,n(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===gi&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,n(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,n(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=w.texture,y.transmissionSamplerSize.value.set(w.width,w.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,n(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,n(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,n(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,n(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,n(S.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,S){S.matcap&&(y.matcap.value=S.matcap)}function E(y,S){const w=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(w.matrixWorld),y.nearDistance.value=w.shadow.camera.near,y.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:o,refreshMaterialUniforms:r}}function vw(a,e,n,o){let r={},s={},u=[];const c=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function d(w,R){const A=R.program;o.uniformBlockBinding(w,A)}function h(w,R){let A=r[w.id];A===void 0&&(b(w),A=p(w),r[w.id]=A,w.addEventListener("dispose",y));const L=R.program;o.updateUBOMapping(w,L);const I=e.render.frame;s[w.id]!==I&&(g(w),s[w.id]=I)}function p(w){const R=_();w.__bindingPointIndex=R;const A=a.createBuffer(),L=w.__size,I=w.usage;return a.bindBuffer(a.UNIFORM_BUFFER,A),a.bufferData(a.UNIFORM_BUFFER,L,I),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,R,A),A}function _(){for(let w=0;w<c;w++)if(u.indexOf(w)===-1)return u.push(w),w;return Ft("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(w){const R=r[w.id],A=w.uniforms,L=w.__cache;a.bindBuffer(a.UNIFORM_BUFFER,R);for(let I=0,D=A.length;I<D;I++){const M=Array.isArray(A[I])?A[I]:[A[I]];for(let U=0,X=M.length;U<X;U++){const z=M[U];if(x(z,I,U,L)===!0){const O=z.__offset,V=Array.isArray(z.value)?z.value:[z.value];let G=0;for(let Z=0;Z<V.length;Z++){const k=V[Z],W=E(k);typeof k=="number"||typeof k=="boolean"?(z.__data[0]=k,a.bufferSubData(a.UNIFORM_BUFFER,O+G,z.__data)):k.isMatrix3?(z.__data[0]=k.elements[0],z.__data[1]=k.elements[1],z.__data[2]=k.elements[2],z.__data[3]=0,z.__data[4]=k.elements[3],z.__data[5]=k.elements[4],z.__data[6]=k.elements[5],z.__data[7]=0,z.__data[8]=k.elements[6],z.__data[9]=k.elements[7],z.__data[10]=k.elements[8],z.__data[11]=0):(k.toArray(z.__data,G),G+=W.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,O,z.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function x(w,R,A,L){const I=w.value,D=R+"_"+A;if(L[D]===void 0)return typeof I=="number"||typeof I=="boolean"?L[D]=I:L[D]=I.clone(),!0;{const M=L[D];if(typeof I=="number"||typeof I=="boolean"){if(M!==I)return L[D]=I,!0}else if(M.equals(I)===!1)return M.copy(I),!0}return!1}function b(w){const R=w.uniforms;let A=0;const L=16;for(let D=0,M=R.length;D<M;D++){const U=Array.isArray(R[D])?R[D]:[R[D]];for(let X=0,z=U.length;X<z;X++){const O=U[X],V=Array.isArray(O.value)?O.value:[O.value];for(let G=0,Z=V.length;G<Z;G++){const k=V[G],W=E(k),ae=A%L,J=ae%W.boundary,ne=ae+J;A+=J,ne!==0&&L-ne<W.storage&&(A+=L-ne),O.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=A,A+=W.storage}}}const I=A%L;return I>0&&(A+=L-I),w.__size=A,w.__cache={},this}function E(w){const R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=48,R.storage=48):w.isMatrix4?(R.boundary=64,R.storage=64):w.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):vt("WebGLRenderer: Unsupported uniform value type.",w),R}function y(w){const R=w.target;R.removeEventListener("dispose",y);const A=u.indexOf(R.__bindingPointIndex);u.splice(A,1),a.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function S(){for(const w in r)a.deleteBuffer(r[w]);u=[],r={},s={}}return{bind:d,update:h,dispose:S}}const _w=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xr=null;function xw(){return xr===null&&(xr=new zv(_w,16,16,xo,Kr),xr.name="DFG_LUT",xr.minFilter=Pn,xr.magFilter=Pn,xr.wrapS=Xr,xr.wrapT=Xr,xr.generateMipmaps=!1,xr.needsUpdate=!0),xr}class t_{constructor(e={}){const{canvas:n=z1(),context:o=null,depth:r=!0,stencil:s=!1,alpha:u=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:x=mi}=e;this.isWebGLRenderer=!0;let b;if(o!==null){if(typeof WebGLRenderingContext<"u"&&o instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=o.getContextAttributes().alpha}else b=u;const E=x,y=new Set([lp,op,sp]),S=new Set([mi,Tr,Ml,El,rp,ap]),w=new Uint32Array(4),R=new Int32Array(4);let A=null,L=null;const I=[],D=[];let M=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let X=!1;this._outputColorSpace=ti;let z=0,O=0,V=null,G=-1,Z=null;const k=new Jt,W=new Jt;let ae=null;const J=new Rt(0);let ne=0,j=n.width,$=n.height,ie=1,F=null,Y=null;const H=new Jt(0,0,j,$),K=new Jt(0,0,j,$);let te=!1;const _e=new hp;let Se=!1,ye=!1;const be=new $t,Ge=new pe,je=new Jt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Le=!1;function We(){return V===null?ie:1}let B=o;function Ve(C,re){return n.getContext(C,re)}try{const C={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${tp}`),n.addEventListener("webglcontextlost",He,!1),n.addEventListener("webglcontextrestored",nt,!1),n.addEventListener("webglcontextcreationerror",tt,!1),B===null){const re="webgl2";if(B=Ve(re,C),B===null)throw Ve(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw Ft("WebGLRenderer: "+C.message),C}let Ie,xe,De,N,T,q,de,oe,se,Pe,we,ze,Ze,Me,Te,Ae,Be,Ne,lt,ee,Ee,Re,Ke;function Ce(){Ie=new SE(B),Ie.init(),Ee=new cw(B,Ie),xe=new dE(B,Ie,e,Ee),De=new lw(B,Ie),xe.reversedDepthBuffer&&g&&De.buffers.depth.setReversed(!0),N=new ME(B),T=new qT,q=new uw(B,Ie,De,T,xe,Ee,N),de=new xE(U),oe=new Cy(B),Re=new cE(B,oe),se=new yE(B,oe,N,Re),Pe=new TE(B,se,oe,Re,N),Ne=new EE(B,xe,q),Te=new hE(T),we=new YT(U,de,Ie,xe,Re,Te),ze=new gw(U,T),Ze=new ZT,Me=new nw(Ie),Be=new uE(U,de,De,Pe,b,d),Ae=new ow(U,Pe,xe),Ke=new vw(B,N,xe,De),lt=new fE(B,Ie,N),ee=new bE(B,Ie,N),N.programs=we.programs,U.capabilities=xe,U.extensions=Ie,U.properties=T,U.renderLists=Ze,U.shadowMap=Ae,U.state=De,U.info=N}Ce(),E!==mi&&(M=new AE(E,n.width,n.height,r,s));const ue=new pw(U,B);this.xr=ue,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const C=Ie.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ie.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(C){C!==void 0&&(ie=C,this.setSize(j,$,!1))},this.getSize=function(C){return C.set(j,$)},this.setSize=function(C,re,ge=!0){if(ue.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,$=re,n.width=Math.floor(C*ie),n.height=Math.floor(re*ie),ge===!0&&(n.style.width=C+"px",n.style.height=re+"px"),M!==null&&M.setSize(n.width,n.height),this.setViewport(0,0,C,re)},this.getDrawingBufferSize=function(C){return C.set(j*ie,$*ie).floor()},this.setDrawingBufferSize=function(C,re,ge){j=C,$=re,ie=ge,n.width=Math.floor(C*ge),n.height=Math.floor(re*ge),this.setViewport(0,0,C,re)},this.setEffects=function(C){if(E===mi){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let re=0;re<C.length;re++)if(C[re].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(k)},this.getViewport=function(C){return C.copy(H)},this.setViewport=function(C,re,ge,fe){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,re,ge,fe),De.viewport(k.copy(H).multiplyScalar(ie).round())},this.getScissor=function(C){return C.copy(K)},this.setScissor=function(C,re,ge,fe){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,re,ge,fe),De.scissor(W.copy(K).multiplyScalar(ie).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){De.setScissorTest(te=C)},this.setOpaqueSort=function(C){F=C},this.setTransparentSort=function(C){Y=C},this.getClearColor=function(C){return C.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(C=!0,re=!0,ge=!0){let fe=0;if(C){let ce=!1;if(V!==null){const qe=V.texture.format;ce=y.has(qe)}if(ce){const qe=V.texture.type,Je=S.has(qe),Xe=Be.getClearColor(),$e=Be.getClearAlpha(),at=Xe.r,dt=Xe.g,ut=Xe.b;Je?(w[0]=at,w[1]=dt,w[2]=ut,w[3]=$e,B.clearBufferuiv(B.COLOR,0,w)):(R[0]=at,R[1]=dt,R[2]=ut,R[3]=$e,B.clearBufferiv(B.COLOR,0,R))}else fe|=B.COLOR_BUFFER_BIT}re&&(fe|=B.DEPTH_BUFFER_BIT),ge&&(fe|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&B.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",He,!1),n.removeEventListener("webglcontextrestored",nt,!1),n.removeEventListener("webglcontextcreationerror",tt,!1),Be.dispose(),Ze.dispose(),Me.dispose(),T.dispose(),de.dispose(),Pe.dispose(),Re.dispose(),Ke.dispose(),we.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Zn),ue.removeEventListener("sessionend",ii),un.stop()};function He(C){C.preventDefault(),Wg("WebGLRenderer: Context Lost."),X=!0}function nt(){Wg("WebGLRenderer: Context Restored."),X=!1;const C=N.autoReset,re=Ae.enabled,ge=Ae.autoUpdate,fe=Ae.needsUpdate,ce=Ae.type;Ce(),N.autoReset=C,Ae.enabled=re,Ae.autoUpdate=ge,Ae.needsUpdate=fe,Ae.type=ce}function tt(C){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function st(C){const re=C.target;re.removeEventListener("dispose",st),Wt(re)}function Wt(C){kt(C),T.remove(C)}function kt(C){const re=T.get(C).programs;re!==void 0&&(re.forEach(function(ge){we.releaseProgram(ge)}),C.isShaderMaterial&&we.releaseShaderCache(C))}this.renderBufferDirect=function(C,re,ge,fe,ce,qe){re===null&&(re=Fe);const Je=ce.isMesh&&ce.matrixWorld.determinant()<0,Xe=rr(C,re,ge,fe,ce);De.setMaterial(fe,Je);let $e=ge.index,at=1;if(fe.wireframe===!0){if($e=se.getWireframeAttribute(ge),$e===void 0)return;at=2}const dt=ge.drawRange,ut=ge.attributes.position;let et=dt.start*at,Et=(dt.start+dt.count)*at;qe!==null&&(et=Math.max(et,qe.start*at),Et=Math.min(Et,(qe.start+qe.count)*at)),$e!==null?(et=Math.max(et,0),Et=Math.min(Et,$e.count)):ut!=null&&(et=Math.max(et,0),Et=Math.min(Et,ut.count));const Bt=Et-et;if(Bt<0||Bt===1/0)return;Re.setup(ce,fe,Xe,ge,$e);let zt,ot=lt;if($e!==null&&(zt=oe.get($e),ot=ee,ot.setIndex(zt)),ce.isMesh)fe.wireframe===!0?(De.setLineWidth(fe.wireframeLinewidth*We()),ot.setMode(B.LINES)):ot.setMode(B.TRIANGLES);else if(ce.isLine){let Zt=fe.linewidth;Zt===void 0&&(Zt=1),De.setLineWidth(Zt*We()),ce.isLineSegments?ot.setMode(B.LINES):ce.isLineLoop?ot.setMode(B.LINE_LOOP):ot.setMode(B.LINE_STRIP)}else ce.isPoints?ot.setMode(B.POINTS):ce.isSprite&&ot.setMode(B.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)cc("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))ot.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{const Zt=ce._multiDrawStarts,rt=ce._multiDrawCounts,cn=ce._multiDrawCount,mt=$e?oe.get($e).bytesPerElement:1,Jn=T.get(fe).currentProgram.getUniforms();for(let vn=0;vn<cn;vn++)Jn.setValue(B,"_gl_DrawID",vn),ot.render(Zt[vn]/mt,rt[vn])}else if(ce.isInstancedMesh)ot.renderInstances(et,Bt,ce.count);else if(ge.isInstancedBufferGeometry){const Zt=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,rt=Math.min(ge.instanceCount,Zt);ot.renderInstances(et,Bt,rt)}else ot.render(et,Bt)};function Kt(C,re,ge){C.transparent===!0&&C.side===yr&&C.forceSinglePass===!1?(C.side=gi,C.needsUpdate=!0,nr(C,re,ge),C.side=Ra,C.needsUpdate=!0,nr(C,re,ge),C.side=yr):nr(C,re,ge)}this.compile=function(C,re,ge=null){ge===null&&(ge=C),L=Me.get(ge),L.init(re),D.push(L),ge.traverseVisible(function(ce){ce.isLight&&ce.layers.test(re.layers)&&(L.pushLight(ce),ce.castShadow&&L.pushShadow(ce))}),C!==ge&&C.traverseVisible(function(ce){ce.isLight&&ce.layers.test(re.layers)&&(L.pushLight(ce),ce.castShadow&&L.pushShadow(ce))}),L.setupLights();const fe=new Set;return C.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;const qe=ce.material;if(qe)if(Array.isArray(qe))for(let Je=0;Je<qe.length;Je++){const Xe=qe[Je];Kt(Xe,ge,ce),fe.add(Xe)}else Kt(qe,ge,ce),fe.add(qe)}),L=D.pop(),fe},this.compileAsync=function(C,re,ge=null){const fe=this.compile(C,re,ge);return new Promise(ce=>{function qe(){if(fe.forEach(function(Je){T.get(Je).currentProgram.isReady()&&fe.delete(Je)}),fe.size===0){ce(C);return}setTimeout(qe,10)}Ie.get("KHR_parallel_shader_compile")!==null?qe():setTimeout(qe,10)})};let yn=null;function bn(C){yn&&yn(C)}function Zn(){un.stop()}function ii(){un.start()}const un=new Kv;un.setAnimationLoop(bn),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(C){yn=C,ue.setAnimationLoop(C),C===null?un.stop():un.start()},ue.addEventListener("sessionstart",Zn),ue.addEventListener("sessionend",ii),this.render=function(C,re){if(re!==void 0&&re.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;const ge=ue.enabled===!0&&ue.isPresenting===!0,fe=M!==null&&(V===null||ge)&&M.begin(U,V);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(re),re=ue.getCamera()),C.isScene===!0&&C.onBeforeRender(U,C,re,V),L=Me.get(C,D.length),L.init(re),D.push(L),be.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),_e.setFromProjectionMatrix(be,Mr,re.reversedDepth),ye=this.localClippingEnabled,Se=Te.init(this.clippingPlanes,ye),A=Ze.get(C,I.length),A.init(),I.push(A),ue.enabled===!0&&ue.isPresenting===!0){const Je=U.xr.getDepthSensingMesh();Je!==null&&on(Je,re,-1/0,U.sortObjects)}on(C,re,0,U.sortObjects),A.finish(),U.sortObjects===!0&&A.sort(F,Y),Le=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Le&&Be.addToRenderList(A,C),this.info.render.frame++,Se===!0&&Te.beginShadows();const ce=L.state.shadowsArray;if(Ae.render(ce,C,re),Se===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset(),(fe&&M.hasRenderPass())===!1){const Je=A.opaque,Xe=A.transmissive;if(L.setupLights(),re.isArrayCamera){const $e=re.cameras;if(Xe.length>0)for(let at=0,dt=$e.length;at<dt;at++){const ut=$e[at];vi(Je,Xe,C,ut)}Le&&Be.render(C);for(let at=0,dt=$e.length;at<dt;at++){const ut=$e[at];en(A,C,ut,ut.viewport)}}else Xe.length>0&&vi(Je,Xe,C,re),Le&&Be.render(C),en(A,C,re)}V!==null&&O===0&&(q.updateMultisampleRenderTarget(V),q.updateRenderTargetMipmap(V)),fe&&M.end(U),C.isScene===!0&&C.onAfterRender(U,C,re),Re.resetDefaultState(),G=-1,Z=null,D.pop(),D.length>0?(L=D[D.length-1],Se===!0&&Te.setGlobalState(U.clippingPlanes,L.state.camera)):L=null,I.pop(),I.length>0?A=I[I.length-1]:A=null};function on(C,re,ge,fe){if(C.visible===!1)return;if(C.layers.test(re.layers)){if(C.isGroup)ge=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(re);else if(C.isLight)L.pushLight(C),C.castShadow&&L.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||_e.intersectsSprite(C)){fe&&je.setFromMatrixPosition(C.matrixWorld).applyMatrix4(be);const Je=Pe.update(C),Xe=C.material;Xe.visible&&A.push(C,Je,Xe,ge,je.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||_e.intersectsObject(C))){const Je=Pe.update(C),Xe=C.material;if(fe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),je.copy(C.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),je.copy(Je.boundingSphere.center)),je.applyMatrix4(C.matrixWorld).applyMatrix4(be)),Array.isArray(Xe)){const $e=Je.groups;for(let at=0,dt=$e.length;at<dt;at++){const ut=$e[at],et=Xe[ut.materialIndex];et&&et.visible&&A.push(C,Je,et,ge,je.z,ut)}}else Xe.visible&&A.push(C,Je,Xe,ge,je.z,null)}}const qe=C.children;for(let Je=0,Xe=qe.length;Je<Xe;Je++)on(qe[Je],re,ge,fe)}function en(C,re,ge,fe){const{opaque:ce,transmissive:qe,transparent:Je}=C;L.setupLightsView(ge),Se===!0&&Te.setGlobalState(U.clippingPlanes,ge),fe&&De.viewport(k.copy(fe)),ce.length>0&&Ui(ce,re,ge),qe.length>0&&Ui(qe,re,ge),Je.length>0&&Ui(Je,re,ge),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function vi(C,re,ge,fe){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[fe.id]===void 0){const et=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[fe.id]=new Er(1,1,{generateMipmaps:!0,type:et?Kr:mi,minFilter:ss,samples:Math.max(4,xe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}const qe=L.state.transmissionRenderTarget[fe.id],Je=fe.viewport||k;qe.setSize(Je.z*U.transmissionResolutionScale,Je.w*U.transmissionResolutionScale);const Xe=U.getRenderTarget(),$e=U.getActiveCubeFace(),at=U.getActiveMipmapLevel();U.setRenderTarget(qe),U.getClearColor(J),ne=U.getClearAlpha(),ne<1&&U.setClearColor(16777215,.5),U.clear(),Le&&Be.render(ge);const dt=U.toneMapping;U.toneMapping=$i;const ut=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),L.setupLightsView(fe),Se===!0&&Te.setGlobalState(U.clippingPlanes,fe),Ui(C,ge,fe),q.updateMultisampleRenderTarget(qe),q.updateRenderTargetMipmap(qe),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Et=0,Bt=re.length;Et<Bt;Et++){const zt=re[Et],{object:ot,geometry:Zt,material:rt,group:cn}=zt;if(rt.side===yr&&ot.layers.test(fe.layers)){const mt=rt.side;rt.side=gi,rt.needsUpdate=!0,Gi(ot,ge,fe,Zt,rt,cn),rt.side=mt,rt.needsUpdate=!0,et=!0}}et===!0&&(q.updateMultisampleRenderTarget(qe),q.updateRenderTargetMipmap(qe))}U.setRenderTarget(Xe,$e,at),U.setClearColor(J,ne),ut!==void 0&&(fe.viewport=ut),U.toneMapping=dt}function Ui(C,re,ge){const fe=re.isScene===!0?re.overrideMaterial:null;for(let ce=0,qe=C.length;ce<qe;ce++){const Je=C[ce],{object:Xe,geometry:$e,group:at}=Je;let dt=Je.material;dt.allowOverride===!0&&fe!==null&&(dt=fe),Xe.layers.test(ge.layers)&&Gi(Xe,re,ge,$e,dt,at)}}function Gi(C,re,ge,fe,ce,qe){C.onBeforeRender(U,re,ge,fe,ce,qe),C.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ce.onBeforeRender(U,re,ge,fe,C,qe),ce.transparent===!0&&ce.side===yr&&ce.forceSinglePass===!1?(ce.side=gi,ce.needsUpdate=!0,U.renderBufferDirect(ge,re,fe,ce,C,qe),ce.side=Ra,ce.needsUpdate=!0,U.renderBufferDirect(ge,re,fe,ce,C,qe),ce.side=yr):U.renderBufferDirect(ge,re,fe,ce,C,qe),C.onAfterRender(U,re,ge,fe,ce,qe)}function nr(C,re,ge){re.isScene!==!0&&(re=Fe);const fe=T.get(C),ce=L.state.lights,qe=L.state.shadowsArray,Je=ce.state.version,Xe=we.getParameters(C,ce.state,qe,re,ge),$e=we.getProgramCacheKey(Xe);let at=fe.programs;fe.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?re.environment:null,fe.fog=re.fog;const dt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;fe.envMap=de.get(C.envMap||fe.environment,dt),fe.envMapRotation=fe.environment!==null&&C.envMap===null?re.environmentRotation:C.envMapRotation,at===void 0&&(C.addEventListener("dispose",st),at=new Map,fe.programs=at);let ut=at.get($e);if(ut!==void 0){if(fe.currentProgram===ut&&fe.lightsStateVersion===Je)return ir(C,Xe),ut}else Xe.uniforms=we.getUniforms(C),C.onBeforeCompile(Xe,U),ut=we.acquireProgram(Xe,$e),at.set($e,ut),fe.uniforms=Xe.uniforms;const et=fe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(et.clippingPlanes=Te.uniform),ir(C,Xe),fe.needsLights=Jr(C),fe.lightsStateVersion=Je,fe.needsLights&&(et.ambientLightColor.value=ce.state.ambient,et.lightProbe.value=ce.state.probe,et.directionalLights.value=ce.state.directional,et.directionalLightShadows.value=ce.state.directionalShadow,et.spotLights.value=ce.state.spot,et.spotLightShadows.value=ce.state.spotShadow,et.rectAreaLights.value=ce.state.rectArea,et.ltc_1.value=ce.state.rectAreaLTC1,et.ltc_2.value=ce.state.rectAreaLTC2,et.pointLights.value=ce.state.point,et.pointLightShadows.value=ce.state.pointShadow,et.hemisphereLights.value=ce.state.hemi,et.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,et.spotLightMatrix.value=ce.state.spotLightMatrix,et.spotLightMap.value=ce.state.spotLightMap,et.pointShadowMatrix.value=ce.state.pointShadowMatrix),fe.currentProgram=ut,fe.uniformsList=null,ut}function _i(C){if(C.uniformsList===null){const re=C.currentProgram.getUniforms();C.uniformsList=ic.seqWithValue(re.seq,C.uniforms)}return C.uniformsList}function ir(C,re){const ge=T.get(C);ge.outputColorSpace=re.outputColorSpace,ge.batching=re.batching,ge.batchingColor=re.batchingColor,ge.instancing=re.instancing,ge.instancingColor=re.instancingColor,ge.instancingMorph=re.instancingMorph,ge.skinning=re.skinning,ge.morphTargets=re.morphTargets,ge.morphNormals=re.morphNormals,ge.morphColors=re.morphColors,ge.morphTargetsCount=re.morphTargetsCount,ge.numClippingPlanes=re.numClippingPlanes,ge.numIntersection=re.numClipIntersection,ge.vertexAlphas=re.vertexAlphas,ge.vertexTangents=re.vertexTangents,ge.toneMapping=re.toneMapping}function rr(C,re,ge,fe,ce){re.isScene!==!0&&(re=Fe),q.resetTextureUnits();const qe=re.fog,Je=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?re.environment:null,Xe=V===null?U.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:fs,$e=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,at=de.get(fe.envMap||Je,$e),dt=fe.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,ut=!!ge.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),et=!!ge.morphAttributes.position,Et=!!ge.morphAttributes.normal,Bt=!!ge.morphAttributes.color;let zt=$i;fe.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(zt=U.toneMapping);const ot=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Zt=ot!==void 0?ot.length:0,rt=T.get(fe),cn=L.state.lights;if(Se===!0&&(ye===!0||C!==Z)){const jt=C===Z&&fe.id===G;Te.setState(fe,C,jt)}let mt=!1;fe.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==cn.state.version||rt.outputColorSpace!==Xe||ce.isBatchedMesh&&rt.batching===!1||!ce.isBatchedMesh&&rt.batching===!0||ce.isBatchedMesh&&rt.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&rt.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&rt.instancing===!1||!ce.isInstancedMesh&&rt.instancing===!0||ce.isSkinnedMesh&&rt.skinning===!1||!ce.isSkinnedMesh&&rt.skinning===!0||ce.isInstancedMesh&&rt.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&rt.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&rt.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&rt.instancingMorph===!1&&ce.morphTexture!==null||rt.envMap!==at||fe.fog===!0&&rt.fog!==qe||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==Te.numPlanes||rt.numIntersection!==Te.numIntersection)||rt.vertexAlphas!==dt||rt.vertexTangents!==ut||rt.morphTargets!==et||rt.morphNormals!==Et||rt.morphColors!==Bt||rt.toneMapping!==zt||rt.morphTargetsCount!==Zt)&&(mt=!0):(mt=!0,rt.__version=fe.version);let Jn=rt.currentProgram;mt===!0&&(Jn=nr(fe,re,ce));let vn=!1,Dn=!1,xi=!1;const ht=Jn.getUniforms(),_t=rt.uniforms;if(De.useProgram(Jn.program)&&(vn=!0,Dn=!0,xi=!0),fe.id!==G&&(G=fe.id,Dn=!0),vn||Z!==C){De.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ht.setValue(B,"projectionMatrix",C.projectionMatrix),ht.setValue(B,"viewMatrix",C.matrixWorldInverse);const Hn=ht.map.cameraPosition;Hn!==void 0&&Hn.setValue(B,Ge.setFromMatrixPosition(C.matrixWorld)),xe.logarithmicDepthBuffer&&ht.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&ht.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),Z!==C&&(Z=C,Dn=!0,xi=!0)}if(rt.needsLights&&(cn.state.directionalShadowMap.length>0&&ht.setValue(B,"directionalShadowMap",cn.state.directionalShadowMap,q),cn.state.spotShadowMap.length>0&&ht.setValue(B,"spotShadowMap",cn.state.spotShadowMap,q),cn.state.pointShadowMap.length>0&&ht.setValue(B,"pointShadowMap",cn.state.pointShadowMap,q)),ce.isSkinnedMesh){ht.setOptional(B,ce,"bindMatrix"),ht.setOptional(B,ce,"bindMatrixInverse");const jt=ce.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),ht.setValue(B,"boneTexture",jt.boneTexture,q))}ce.isBatchedMesh&&(ht.setOptional(B,ce,"batchingTexture"),ht.setValue(B,"batchingTexture",ce._matricesTexture,q),ht.setOptional(B,ce,"batchingIdTexture"),ht.setValue(B,"batchingIdTexture",ce._indirectTexture,q),ht.setOptional(B,ce,"batchingColorTexture"),ce._colorsTexture!==null&&ht.setValue(B,"batchingColorTexture",ce._colorsTexture,q));const Ln=ge.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&Ne.update(ce,ge,Jn),(Dn||rt.receiveShadow!==ce.receiveShadow)&&(rt.receiveShadow=ce.receiveShadow,ht.setValue(B,"receiveShadow",ce.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&re.environment!==null&&(_t.envMapIntensity.value=re.environmentIntensity),_t.dfgLUT!==void 0&&(_t.dfgLUT.value=xw()),Dn&&(ht.setValue(B,"toneMappingExposure",U.toneMappingExposure),rt.needsLights&&Pa(_t,xi),qe&&fe.fog===!0&&ze.refreshFogUniforms(_t,qe),ze.refreshMaterialUniforms(_t,fe,ie,$,L.state.transmissionRenderTarget[C.id]),ic.upload(B,_i(rt),_t,q)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(ic.upload(B,_i(rt),_t,q),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&ht.setValue(B,"center",ce.center),ht.setValue(B,"modelViewMatrix",ce.modelViewMatrix),ht.setValue(B,"normalMatrix",ce.normalMatrix),ht.setValue(B,"modelMatrix",ce.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){const jt=fe.uniformsGroups;for(let Hn=0,ai=jt.length;Hn<ai;Hn++){const Mn=jt[Hn];Ke.update(Mn,Jn),Ke.bind(Mn,Jn)}}return Jn}function Pa(C,re){C.ambientLightColor.needsUpdate=re,C.lightProbe.needsUpdate=re,C.directionalLights.needsUpdate=re,C.directionalLightShadows.needsUpdate=re,C.pointLights.needsUpdate=re,C.pointLightShadows.needsUpdate=re,C.spotLights.needsUpdate=re,C.spotLightShadows.needsUpdate=re,C.rectAreaLights.needsUpdate=re,C.hemisphereLights.needsUpdate=re}function Jr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,re,ge){const fe=T.get(C);fe.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),T.get(C.texture).__webglTexture=re,T.get(C.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ge,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,re){const ge=T.get(C);ge.__webglFramebuffer=re,ge.__useDefaultFramebuffer=re===void 0};const Qn=B.createFramebuffer();this.setRenderTarget=function(C,re=0,ge=0){V=C,z=re,O=ge;let fe=null,ce=!1,qe=!1;if(C){const Xe=T.get(C);if(Xe.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(B.FRAMEBUFFER,Xe.__webglFramebuffer),k.copy(C.viewport),W.copy(C.scissor),ae=C.scissorTest,De.viewport(k),De.scissor(W),De.setScissorTest(ae),G=-1;return}else if(Xe.__webglFramebuffer===void 0)q.setupRenderTarget(C);else if(Xe.__hasExternalTextures)q.rebindTextures(C,T.get(C.texture).__webglTexture,T.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const dt=C.depthTexture;if(Xe.__boundDepthTexture!==dt){if(dt!==null&&T.has(dt)&&(C.width!==dt.image.width||C.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(C)}}const $e=C.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(qe=!0);const at=T.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(at[re])?fe=at[re][ge]:fe=at[re],ce=!0):C.samples>0&&q.useMultisampledRTT(C)===!1?fe=T.get(C).__webglMultisampledFramebuffer:Array.isArray(at)?fe=at[ge]:fe=at,k.copy(C.viewport),W.copy(C.scissor),ae=C.scissorTest}else k.copy(H).multiplyScalar(ie).floor(),W.copy(K).multiplyScalar(ie).floor(),ae=te;if(ge!==0&&(fe=Qn),De.bindFramebuffer(B.FRAMEBUFFER,fe)&&De.drawBuffers(C,fe),De.viewport(k),De.scissor(W),De.setScissorTest(ae),ce){const Xe=T.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+re,Xe.__webglTexture,ge)}else if(qe){const Xe=re;for(let $e=0;$e<C.textures.length;$e++){const at=T.get(C.textures[$e]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+$e,at.__webglTexture,ge,Xe)}}else if(C!==null&&ge!==0){const Xe=T.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xe.__webglTexture,ge)}G=-1},this.readRenderTargetPixels=function(C,re,ge,fe,ce,qe,Je,Xe=0){if(!(C&&C.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=T.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Je!==void 0&&($e=$e[Je]),$e){De.bindFramebuffer(B.FRAMEBUFFER,$e);try{const at=C.textures[Xe],dt=at.format,ut=at.type;if(C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xe),!xe.textureFormatReadable(dt)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(ut)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=C.width-fe&&ge>=0&&ge<=C.height-ce&&B.readPixels(re,ge,fe,ce,Ee.convert(dt),Ee.convert(ut),qe)}finally{const at=V!==null?T.get(V).__webglFramebuffer:null;De.bindFramebuffer(B.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(C,re,ge,fe,ce,qe,Je,Xe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=T.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Je!==void 0&&($e=$e[Je]),$e)if(re>=0&&re<=C.width-fe&&ge>=0&&ge<=C.height-ce){De.bindFramebuffer(B.FRAMEBUFFER,$e);const at=C.textures[Xe],dt=at.format,ut=at.type;if(C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xe),!xe.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,et),B.bufferData(B.PIXEL_PACK_BUFFER,qe.byteLength,B.STREAM_READ),B.readPixels(re,ge,fe,ce,Ee.convert(dt),Ee.convert(ut),0);const Et=V!==null?T.get(V).__webglFramebuffer:null;De.bindFramebuffer(B.FRAMEBUFFER,Et);const Bt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await G1(B,Bt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,et),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,qe),B.deleteBuffer(et),B.deleteSync(Bt),qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,re=null,ge=0){const fe=Math.pow(2,-ge),ce=Math.floor(C.image.width*fe),qe=Math.floor(C.image.height*fe),Je=re!==null?re.x:0,Xe=re!==null?re.y:0;q.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,ge,0,0,Je,Xe,ce,qe),De.unbindTexture()};const ri=B.createFramebuffer(),Vi=B.createFramebuffer();this.copyTextureToTexture=function(C,re,ge=null,fe=null,ce=0,qe=0){let Je,Xe,$e,at,dt,ut,et,Et,Bt;const zt=C.isCompressedTexture?C.mipmaps[qe]:C.image;if(ge!==null)Je=ge.max.x-ge.min.x,Xe=ge.max.y-ge.min.y,$e=ge.isBox3?ge.max.z-ge.min.z:1,at=ge.min.x,dt=ge.min.y,ut=ge.isBox3?ge.min.z:0;else{const _t=Math.pow(2,-ce);Je=Math.floor(zt.width*_t),Xe=Math.floor(zt.height*_t),C.isDataArrayTexture?$e=zt.depth:C.isData3DTexture?$e=Math.floor(zt.depth*_t):$e=1,at=0,dt=0,ut=0}fe!==null?(et=fe.x,Et=fe.y,Bt=fe.z):(et=0,Et=0,Bt=0);const ot=Ee.convert(re.format),Zt=Ee.convert(re.type);let rt;re.isData3DTexture?(q.setTexture3D(re,0),rt=B.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(q.setTexture2DArray(re,0),rt=B.TEXTURE_2D_ARRAY):(q.setTexture2D(re,0),rt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,re.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,re.unpackAlignment);const cn=B.getParameter(B.UNPACK_ROW_LENGTH),mt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Jn=B.getParameter(B.UNPACK_SKIP_PIXELS),vn=B.getParameter(B.UNPACK_SKIP_ROWS),Dn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,zt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,zt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,at),B.pixelStorei(B.UNPACK_SKIP_ROWS,dt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ut);const xi=C.isDataArrayTexture||C.isData3DTexture,ht=re.isDataArrayTexture||re.isData3DTexture;if(C.isDepthTexture){const _t=T.get(C),Ln=T.get(re),jt=T.get(_t.__renderTarget),Hn=T.get(Ln.__renderTarget);De.bindFramebuffer(B.READ_FRAMEBUFFER,jt.__webglFramebuffer),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let ai=0;ai<$e;ai++)xi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,T.get(C).__webglTexture,ce,ut+ai),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,T.get(re).__webglTexture,qe,Bt+ai)),B.blitFramebuffer(at,dt,Je,Xe,et,Et,Je,Xe,B.DEPTH_BUFFER_BIT,B.NEAREST);De.bindFramebuffer(B.READ_FRAMEBUFFER,null),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ce!==0||C.isRenderTargetTexture||T.has(C)){const _t=T.get(C),Ln=T.get(re);De.bindFramebuffer(B.READ_FRAMEBUFFER,ri),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,Vi);for(let jt=0;jt<$e;jt++)xi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_t.__webglTexture,ce,ut+jt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_t.__webglTexture,ce),ht?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ln.__webglTexture,qe,Bt+jt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ln.__webglTexture,qe),ce!==0?B.blitFramebuffer(at,dt,Je,Xe,et,Et,Je,Xe,B.COLOR_BUFFER_BIT,B.NEAREST):ht?B.copyTexSubImage3D(rt,qe,et,Et,Bt+jt,at,dt,Je,Xe):B.copyTexSubImage2D(rt,qe,et,Et,at,dt,Je,Xe);De.bindFramebuffer(B.READ_FRAMEBUFFER,null),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ht?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(rt,qe,et,Et,Bt,Je,Xe,$e,ot,Zt,zt.data):re.isCompressedArrayTexture?B.compressedTexSubImage3D(rt,qe,et,Et,Bt,Je,Xe,$e,ot,zt.data):B.texSubImage3D(rt,qe,et,Et,Bt,Je,Xe,$e,ot,Zt,zt):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,qe,et,Et,Je,Xe,ot,Zt,zt.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,qe,et,Et,zt.width,zt.height,ot,zt.data):B.texSubImage2D(B.TEXTURE_2D,qe,et,Et,Je,Xe,ot,Zt,zt);B.pixelStorei(B.UNPACK_ROW_LENGTH,cn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Jn),B.pixelStorei(B.UNPACK_SKIP_ROWS,vn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Dn),qe===0&&re.generateMipmaps&&B.generateMipmap(rt),De.unbindTexture()},this.initRenderTarget=function(C){T.get(C).__webglFramebuffer===void 0&&q.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?q.setTextureCube(C,0):C.isData3DTexture?q.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?q.setTexture2DArray(C,0):q.setTexture2D(C,0),De.unbindTexture()},this.resetState=function(){z=0,O=0,V=null,De.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Lt._getUnpackColorSpace()}}var Fd={exports:{}},Nd={},Od={exports:{}},kd={};var N0;function Sw(){if(N0)return kd;N0=1;var a=ep();function e(_,g){return _===g&&(_!==0||1/_===1/g)||_!==_&&g!==g}var n=typeof Object.is=="function"?Object.is:e,o=a.useState,r=a.useEffect,s=a.useLayoutEffect,u=a.useDebugValue;function c(_,g){var x=g(),b=o({inst:{value:x,getSnapshot:g}}),E=b[0].inst,y=b[1];return s(function(){E.value=x,E.getSnapshot=g,d(E)&&y({inst:E})},[_,x,g]),r(function(){return d(E)&&y({inst:E}),_(function(){d(E)&&y({inst:E})})},[_]),u(x),x}function d(_){var g=_.getSnapshot;_=_.value;try{var x=g();return!n(_,x)}catch{return!0}}function h(_,g){return g()}var p=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?h:c;return kd.useSyncExternalStore=a.useSyncExternalStore!==void 0?a.useSyncExternalStore:p,kd}var O0;function yw(){return O0||(O0=1,Od.exports=Sw()),Od.exports}var k0;function bw(){if(k0)return Nd;k0=1;var a=ep(),e=yw();function n(h,p){return h===p&&(h!==0||1/h===1/p)||h!==h&&p!==p}var o=typeof Object.is=="function"?Object.is:n,r=e.useSyncExternalStore,s=a.useRef,u=a.useEffect,c=a.useMemo,d=a.useDebugValue;return Nd.useSyncExternalStoreWithSelector=function(h,p,_,g,x){var b=s(null);if(b.current===null){var E={hasValue:!1,value:null};b.current=E}else E=b.current;b=c(function(){function S(I){if(!w){if(w=!0,R=I,I=g(I),x!==void 0&&E.hasValue){var D=E.value;if(x(D,I))return A=D}return A=I}if(D=A,o(R,I))return D;var M=g(I);return x!==void 0&&x(D,M)?(R=I,D):(R=I,A=M)}var w=!1,R,A,L=_===void 0?null:_;return[function(){return S(p())},L===null?void 0:function(){return S(L())}]},[p,_,g,x]);var y=r(h,b[0],b[1]);return u(function(){E.hasValue=!0,E.value=y},[y]),d(y),y},Nd}var B0;function Mw(){return B0||(B0=1,Fd.exports=bw()),Fd.exports}var Ew=Mw();const Tw=Jh(Ew),z0=a=>{let e;const n=new Set,o=(h,p)=>{const _=typeof h=="function"?h(e):h;if(!Object.is(_,e)){const g=e;e=p??(typeof _!="object"||_===null)?_:Object.assign({},e,_),n.forEach(x=>x(e,g))}},r=()=>e,c={setState:o,getState:r,getInitialState:()=>d,subscribe:h=>(n.add(h),()=>n.delete(h))},d=e=a(o,r,c);return c},ww=(a=>a?z0(a):z0),{useSyncExternalStoreWithSelector:Aw}=Tw,Cw=a=>a;function Rw(a,e=Cw,n){const o=Aw(a.subscribe,a.getState,a.getInitialState,e,n);return vv.useDebugValue(o),o}const G0=(a,e)=>{const n=ww(a),o=(r,s=e)=>Rw(n,r,s);return Object.assign(o,n),o},Pw=((a,e)=>a?G0(a,e):G0);var Bd={exports:{}},zd={};var V0;function Uw(){return V0||(V0=1,(function(a){function e(k,W){var ae=k.length;k.push(W);e:for(;0<ae;){var J=ae-1>>>1,ne=k[J];if(0<r(ne,W))k[J]=W,k[ae]=ne,ae=J;else break e}}function n(k){return k.length===0?null:k[0]}function o(k){if(k.length===0)return null;var W=k[0],ae=k.pop();if(ae!==W){k[0]=ae;e:for(var J=0,ne=k.length,j=ne>>>1;J<j;){var $=2*(J+1)-1,ie=k[$],F=$+1,Y=k[F];if(0>r(ie,ae))F<ne&&0>r(Y,ie)?(k[J]=Y,k[F]=ae,J=F):(k[J]=ie,k[$]=ae,J=$);else if(F<ne&&0>r(Y,ae))k[J]=Y,k[F]=ae,J=F;else break e}}return W}function r(k,W){var ae=k.sortIndex-W.sortIndex;return ae!==0?ae:k.id-W.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;a.unstable_now=function(){return s.now()}}else{var u=Date,c=u.now();a.unstable_now=function(){return u.now()-c}}var d=[],h=[],p=1,_=null,g=3,x=!1,b=!1,E=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function A(k){for(var W=n(h);W!==null;){if(W.callback===null)o(h);else if(W.startTime<=k)o(h),W.sortIndex=W.expirationTime,e(d,W);else break;W=n(h)}}function L(k){if(E=!1,A(k),!b)if(n(d)!==null)b=!0,I||(I=!0,O());else{var W=n(h);W!==null&&Z(L,W.startTime-k)}}var I=!1,D=-1,M=5,U=-1;function X(){return y?!0:!(a.unstable_now()-U<M)}function z(){if(y=!1,I){var k=a.unstable_now();U=k;var W=!0;try{e:{b=!1,E&&(E=!1,w(D),D=-1),x=!0;var ae=g;try{t:{for(A(k),_=n(d);_!==null&&!(_.expirationTime>k&&X());){var J=_.callback;if(typeof J=="function"){_.callback=null,g=_.priorityLevel;var ne=J(_.expirationTime<=k);if(k=a.unstable_now(),typeof ne=="function"){_.callback=ne,A(k),W=!0;break t}_===n(d)&&o(d),A(k)}else o(d);_=n(d)}if(_!==null)W=!0;else{var j=n(h);j!==null&&Z(L,j.startTime-k),W=!1}}break e}finally{_=null,g=ae,x=!1}W=void 0}}finally{W?O():I=!1}}}var O;if(typeof R=="function")O=function(){R(z)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,G=V.port2;V.port1.onmessage=z,O=function(){G.postMessage(null)}}else O=function(){S(z,0)};function Z(k,W){D=S(function(){k(a.unstable_now())},W)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(k){k.callback=null},a.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):M=0<k?Math.floor(1e3/k):5},a.unstable_getCurrentPriorityLevel=function(){return g},a.unstable_next=function(k){switch(g){case 1:case 2:case 3:var W=3;break;default:W=g}var ae=g;g=W;try{return k()}finally{g=ae}},a.unstable_requestPaint=function(){y=!0},a.unstable_runWithPriority=function(k,W){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var ae=g;g=k;try{return W()}finally{g=ae}},a.unstable_scheduleCallback=function(k,W,ae){var J=a.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?J+ae:J):ae=J,k){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=ae+ne,k={id:p++,callback:W,priorityLevel:k,startTime:ae,expirationTime:ne,sortIndex:-1},ae>J?(k.sortIndex=ae,e(h,k),n(d)===null&&k===n(h)&&(E?(w(D),D=-1):E=!0,Z(L,ae-J))):(k.sortIndex=ne,e(d,k),b||x||(b=!0,I||(I=!0,O()))),k},a.unstable_shouldYield=X,a.unstable_wrapCallback=function(k){var W=g;return function(){var ae=g;g=W;try{return k.apply(this,arguments)}finally{g=ae}}}})(zd)),zd}var H0;function Dw(){return H0||(H0=1,Bd.exports=Uw()),Bd.exports}var Wr=Dw();const Lw=Jh(Wr),Iw=((a,e)=>typeof window<"u"&&(((a=window.document)==null?void 0:a.createElement)||((e=window.navigator)==null?void 0:e.product)==="ReactNative"))()?go.useLayoutEffect:go.useEffect;function pp(a){let e=a.root;for(;e.getState().previousRoot;)e=e.getState().previousRoot;return e}const n_=a=>a&&a.isOrthographicCamera,Fw=a=>a!=null&&(typeof a=="string"||typeof a=="number"||a.isColor),W0=()=>{};function mp(a){var e;const n=typeof window<"u"?(e=window.devicePixelRatio)!=null?e:2:1;return Array.isArray(a)?Math.min(Math.max(a[0],n),a[1]):a}function Nw(a){if(typeof window>"u"||typeof window.matchMedia!="function"||!window.devicePixelRatio)return()=>{};let e;const n=()=>{try{var s,u;e=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),typeof((s=e)==null?void 0:s.addEventListener)=="function"?e.addEventListener("change",r):(u=e)==null||u.addListener==null||u.addListener(r)}catch{e=void 0}},o=()=>{var s,u;typeof((s=e)==null?void 0:s.removeEventListener)=="function"?e.removeEventListener("change",r):(u=e)==null||u.removeListener==null||u.removeListener(r),e=void 0},r=()=>{o(),n(),a()};return n(),o}const gn={obj:a=>a===Object(a)&&!gn.arr(a)&&typeof a!="function",fun:a=>typeof a=="function",str:a=>typeof a=="string",num:a=>typeof a=="number",boo:a=>typeof a=="boolean",und:a=>a===void 0,nul:a=>a===null,arr:a=>Array.isArray(a),equ(a,e,{arrays:n="shallow",objects:o="reference",strict:r=!0}={}){if(typeof a!=typeof e||!!a!=!!e)return!1;if(gn.str(a)||gn.num(a)||gn.boo(a))return a===e;const s=gn.obj(a);if(s&&o==="reference")return a===e;const u=gn.arr(a);if(u&&n==="reference")return a===e;if((u||s)&&a===e)return!0;let c;for(c in a)if(!(c in e))return!1;if(s&&n==="shallow"&&o==="shallow"){for(c in r?e:a)if(!gn.equ(a[c],e[c],{strict:r,objects:"reference"}))return!1}else for(c in r?e:a)if(a[c]!==e[c])return!1;if(gn.und(c)){if(u&&a.length===0&&e.length===0||s&&Object.keys(a).length===0&&Object.keys(e).length===0)return!0;if(a!==e)return!1}return!0}};function Ow(a){a.type!=="Scene"&&(a.dispose==null||a.dispose());for(const e in a){const n=a[e];n?.type!=="Scene"&&(n==null||n.dispose==null||n.dispose())}}const i_=["children","key","ref"];function Hh(a){const e={};for(const n in a)i_.includes(n)||(e[n]=a[n]);return e}function fc(a,e,n,o){const r=a;let s=r?.__r3f;return s||(s={root:e,type:n,parent:null,children:[],props:Hh(o),object:r,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},r&&(r.__r3f=s)),s}function Cl(a,e){if(!e.includes("-"))return{root:a,key:e,target:a[e]};if(e in a)return{root:a,key:e,target:a[e]};let n=a;const o=e.split("-");for(const r of o){if(typeof n!="object"||n===null){if(n!==void 0){const s=o.slice(o.indexOf(r)).join("-");return{root:n,key:s,target:void 0}}return{root:a,key:e,target:void 0}}e=r,a=n,n=n[e]}return{root:a,key:e,target:n}}const X0=/-\d+$/;function dc(a,e){if(gn.str(e.props.attach)){if(X0.test(e.props.attach)){const r=e.props.attach.replace(X0,""),{root:s,key:u}=Cl(a.object,r);Array.isArray(s[u])||(s[u]=[])}const{root:n,key:o}=Cl(a.object,e.props.attach);e.previousAttach=n[o],n[o]=e.object}else gn.fun(e.props.attach)&&(e.previousAttach=e.props.attach(a.object,e.object))}function hc(a,e){if(gn.str(e.props.attach)){const{root:n,key:o}=Cl(a.object,e.props.attach),r=e.previousAttach;r===void 0?delete n[o]:n[o]=r}else e.previousAttach==null||e.previousAttach(a.object,e.object);delete e.previousAttach}const Wh=[...i_,"args","dispose","attach","object","onUpdate","dispose"],j0=new Map;function kw(a){let e=j0.get(a.constructor);try{e||(e=new a.constructor,j0.set(a.constructor,e))}catch{}return e}function Bw(a,e){const n={};for(const o in e)if(!Wh.includes(o)&&!gn.equ(e[o],a.props[o])){n[o]=e[o];for(const r in e)r.startsWith(`${o}-`)&&(n[r]=e[r])}for(const o in a.props){if(Wh.includes(o)||e.hasOwnProperty(o))continue;const{root:r,key:s}=Cl(a.object,o);if(r.constructor&&r.constructor.length===0){const u=kw(r);gn.und(u)||(n[o]=u[s])}else n[o]=0}return n}const zw=["map","emissiveMap","sheenColorMap","specularColorMap","envMap"],Gw=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;function ls(a,e){var n;const o=a.__r3f,r=o&&pp(o).getState(),s=o?.eventCount;for(const c in e){let d=e[c];if(Wh.includes(c))continue;if(o&&Gw.test(c)){typeof d=="function"?o.handlers[c]=d:delete o.handlers[c],o.eventCount=Object.keys(o.handlers).length;continue}if(d===void 0)continue;if(c==="visible"&&o!=null&&o.isHidden&&o.previousVisible!==void 0){o.previousVisible=d;continue}let{root:h,key:p,target:_}=Cl(a,c);if(_===void 0&&(typeof h!="object"||h===null))throw Error(`R3F: Cannot set "${c}". Ensure it is an object before setting "${p}".`);if(_ instanceof wl&&d instanceof wl)_.mask=d.mask;else if(_ instanceof Rt&&Fw(d))_.set(d);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&typeof _.copy=="function"&&d!=null&&d.constructor&&_.constructor===d.constructor)_.copy(d);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&Array.isArray(d))typeof _.fromArray=="function"?_.fromArray(d):_.set(...d);else if(_!==null&&typeof _=="object"&&typeof _.set=="function"&&typeof d=="number")typeof _.setScalar=="function"?_.setScalar(d):_.set(d);else if(h instanceof tr&&p==="uniforms"&&gn.obj(d)){gn.obj(h.uniforms)||(h.uniforms={});const g=h.uniforms,x=d;for(const b in x){const E=x[b],y=g[b];y?Object.assign(y,E):g[b]={...E}}}else{var u;h[p]=d,r&&!r.linear&&zw.includes(p)&&(u=h[p])!=null&&u.isTexture&&h[p].format===zi&&h[p].type===mi&&(h[p].colorSpace=ti)}}if(o!=null&&o.parent&&r!=null&&r.internal&&(n=o.object)!=null&&n.isObject3D&&s!==o.eventCount){const c=o.object,d=r.internal.interaction.indexOf(c);d>-1&&r.internal.interaction.splice(d,1),o.eventCount&&c.raycast!==null&&r.internal.interaction.push(c)}return o&&o.props.attach===void 0&&(o.object.isBufferGeometry?o.props.attach="geometry":o.object.isMaterial&&(o.props.attach="material")),o&&Ll(o),a}function Ll(a){var e;if(!a.parent)return;a.props.onUpdate==null||a.props.onUpdate(a.object);const n=(e=a.root)==null||e.getState==null?void 0:e.getState();n&&n.internal.frames===0&&n.invalidate()}function Vw(a,e){a.manual||(n_(a)?(a.left=e.width/-2,a.right=e.width/2,a.top=e.height/2,a.bottom=e.height/-2):a.aspect=e.width/e.height,a.updateProjectionMatrix())}const pi=a=>a?.isObject3D;function Hw(a){return(a.eventObject||a.object).uuid+"/"+a.index+a.instanceId}function Ww(a,e,n,o){const r=n.get(e);r&&(n.delete(e),n.size===0&&(a.delete(o),r.target.releasePointerCapture(o)))}function Xw(a,e,n){const{internal:o}=a.getState();for(let r=0;r<o.interaction.length;r++)o.interaction[r]===e&&(o.interaction[r]=n);for(let r=0;r<o.initialHits.length;r++)o.initialHits[r]===e&&(o.initialHits[r]=n);o.hovered.forEach((r,s)=>{if(r.eventObject===e||r.object===e){o.hovered.delete(s);const u={...r,eventObject:r.eventObject===e?n:r.eventObject,object:r.object===e?n:r.object};o.hovered.set(Hw(u),u)}}),o.capturedMap.forEach(r=>{for(const[s,u]of Array.from(r)){const{intersection:c}=u;s!==e&&c.object!==e&&c.eventObject!==e||(s===e&&r.delete(s),r.set(s===e?n:s,{...u,intersection:{...c,object:c.object===e?n:c.object,eventObject:c.eventObject===e?n:c.eventObject}}))}})}function jw(a,e){const{internal:n}=a.getState();n.interaction=n.interaction.filter(o=>o!==e),n.initialHits=n.initialHits.filter(o=>o!==e),n.hovered.forEach((o,r)=>{(o.eventObject===e||o.object===e)&&n.hovered.delete(r)}),n.capturedMap.forEach((o,r)=>{Ww(n.capturedMap,e,o,r)})}const gp=a=>typeof a?.then=="function",Yw=a=>Object.assign(Promise.resolve(a),{status:"fulfilled",value:a}),qw=a=>{const e=Promise.reject(a);return e.catch(()=>{}),Object.assign(e,{status:"rejected",reason:a})},Kw=()=>{let a,e;const n=new Promise((o,r)=>{a=s=>{Object.assign(n,{status:"fulfilled",value:s}),o(s)},e=s=>{Object.assign(n,{status:"rejected",reason:s}),r(s)}});return n.status="pending",n.catch(()=>{}),{promise:n,resolve:a,reject:e}},vp=a=>!!(a!=null&&a.render);function Zw(a,e){const n={canvas:a,powerPreference:"high-performance",antialias:!0,alpha:!0};return typeof e=="function"?e(n):vp(e)?e:new t_({...n,...e})}function Qw(a){if((a.hasInitialized==null?void 0:a.hasInitialized())===!1)return;const e=xl(()=>{var n;return a.dispose?a.dispose():(n=a.renderLists)==null||n.dispose==null?void 0:n.dispose()});if(gp(e))return Promise.resolve(e).catch(n=>console.warn("[R3F] Error disposing renderer",n)).then(()=>xl(()=>a.forceContextLoss==null?void 0:a.forceContextLoss()));xl(()=>a.forceContextLoss==null?void 0:a.forceContextLoss())}function Jw(a,e){if(a){if(e)return Qw(a);xl(()=>{var n;return(n=a.renderLists)==null||n.dispose==null?void 0:n.dispose()}),xl(()=>a.forceContextLoss==null?void 0:a.forceContextLoss())}}function xl(a){try{return a()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}const $w=go.createContext(null),eA=(a,e)=>{const n=Pw((c,d)=>{const h=new pe,p=new pe,_=new pe;function g(S=d().camera,w=p,R=d().size){const{width:A,height:L,top:I,left:D}=R,M=A/L;w.isVector3?_.copy(w):_.set(...w);const U=S.getWorldPosition(h).distanceTo(_);if(n_(S))return{width:A/S.zoom,height:L/S.zoom,top:I,left:D,factor:1,distance:U,aspect:M};{const X=S.fov*Math.PI/180,z=2*Math.tan(X/2)*U,O=z*(A/L);return{width:O,height:z,top:I,left:D,factor:A/O,distance:U,aspect:M}}}let x;const b=S=>c(w=>({performance:{...w.performance,current:S}})),E=new Pt;return{set:c,get:d,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(S=1)=>a(d(),S),advance:(S,w)=>e(S,w,d()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new wy,pointer:E,mouse:E,frameloop:"always",onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{const S=d();x&&clearTimeout(x),S.performance.current!==S.performance.min&&b(S.performance.min),x=setTimeout(()=>b(d().performance.max),S.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:g},setEvents:S=>c(w=>({...w,events:{...w.events,...S}})),setSize:(S,w,R=0,A=0)=>{const L=d().camera,I={width:S,height:w,top:R,left:A};c(D=>({size:I,viewport:{...D.viewport,...g(L,p,I)}}))},setDpr:S=>c(w=>{const R=mp(S);return{viewport:{...w.viewport,dpr:R,initialDpr:w.viewport.initialDpr||R}}}),setFrameloop:(S="always")=>{const w=d().clock;w.stop(),w.elapsedTime=0,S!=="never"&&(w.start(),w.elapsedTime=0),c(()=>({frameloop:S}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:go.createRef(),active:!1,frames:0,priority:0,subscribe:(S,w,R)=>{const A=d().internal;return A.priority=A.priority+(w>0?1:0),A.subscribers.push({ref:S,priority:w,store:R}),A.subscribers=A.subscribers.sort((L,I)=>L.priority-I.priority),()=>{const L=d().internal;L!=null&&L.subscribers&&(L.priority=L.priority-(w>0?1:0),L.subscribers=L.subscribers.filter(I=>I.ref!==S))}}}}}),o=n.getState();let r=o.size,s=o.viewport.dpr,u=o.camera;return n.subscribe(()=>{const{camera:c,size:d,viewport:h,gl:p,set:_}=n.getState();if(d.width!==r.width||d.height!==r.height||h.dpr!==s){r=d,s=h.dpr,Vw(c,d),h.dpr>0&&p.setPixelRatio(h.dpr);const g=typeof HTMLCanvasElement<"u"&&p.domElement instanceof HTMLCanvasElement;p.setSize(d.width,d.height,g)}c!==u&&(u=c,_(g=>({viewport:{...g.viewport,...g.viewport.getCurrentViewport(c)}})))}),n.subscribe(c=>a(c)),n};const tA=1,Y0=8,rc=32,q0=2,nA=268435456,iA={objects:"shallow"};function rA(a,e){if(!e&&typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement&&a.parentElement){const{width:n,height:o,top:r,left:s}=a.parentElement.getBoundingClientRect();return{width:n,height:o,top:r,left:s}}else if(!e&&typeof OffscreenCanvas<"u"&&a instanceof OffscreenCanvas)return{width:a.width,height:a.height,top:0,left:0};return{width:0,height:0,top:0,left:0,...e}}function aA({store:a,configuration:e},n,o){const{gl:r,scene:s,camera:u,shadows:c=!1,linear:d=!1,flat:h=!1,legacy:p=!1,frameloop:_="always",dpr:g=[1,2],performance:x,onPointerMissed:b}=o,E=rA(n,o.size),y={...o,shadows:c,linear:d,flat:h,legacy:p,frameloop:_,size:E},S=a.getState(),w=S.gl,R=e.previous,A=X=>!R||!gn.equ(y[X],R[X],iA);e.previous=void 0;let L=S.raycaster;if(L||S.set({raycaster:L=new Ty}),A("raycaster")){var I;const{params:X,...z}=(I=o.raycaster)!=null?I:{};ls(L,{...z,params:{...L.params,...X}})}if(!S.camera||S.camera===e.camera&&A("camera")){e.camera=u;const X=u?.isCamera,z=X?u:o.orthographic?new Dl(0,0,0,0,.1,1e3):new Bi(75,0,.1,1e3);X||(z.position.z=5,u&&(ls(z,u),z.manual||("aspect"in u||"left"in u||"right"in u||"bottom"in u||"top"in u)&&(z.manual=!0,z.updateProjectionMatrix())),!S.camera&&!(u!=null&&u.rotation)&&z.lookAt(0,0,0)),S.set({camera:z}),L.camera=z}if(!S.scene){let X;s!=null&&s.isScene?(X=s,fc(X,a,"",{})):(X=new iy,fc(X,a,"",{}),s&&ls(X,s)),S.set({scene:X})}if(o.events&&!S.events.handlers&&S.set({events:o.events(a)}),A("size")&&S.setSize(E.width,E.height,E.top,E.left),S.viewport.dpr!==mp(g)&&S.setDpr(g),A("frameloop")&&S.setFrameloop(_),A("onPointerMissed")&&S.set({onPointerMissed:b}),x&&A("performance")&&S.set(X=>({performance:{...X.performance,...x}})),!S.xr){var D;const X=(V,G)=>{const Z=a.getState();Z.frameloop!=="never"&&c_(V,!0,Z,G)},z=()=>{const V=a.getState();V.gl.xr.enabled=V.gl.xr.isPresenting,V.gl.xr.setAnimationLoop(V.gl.xr.isPresenting?X:null),V.gl.xr.isPresenting||Sp(V)},O={connect(){const V=a.getState().gl;V.xr.addEventListener("sessionstart",z),V.xr.addEventListener("sessionend",z)},disconnect(){const V=a.getState().gl;V.xr.removeEventListener("sessionstart",z),V.xr.removeEventListener("sessionend",z)}};typeof((D=w.xr)==null?void 0:D.addEventListener)=="function"&&O.connect(),S.set({xr:O})}if(w.shadowMap&&A("shadows")){const X=w.shadowMap.enabled,z=w.shadowMap.type;if(w.shadowMap.enabled=!!c,gn.boo(c))w.shadowMap.type=Ju;else if(gn.str(c)){var M;const O={basic:l1,percentage:_l,soft:Ju,variance:co};w.shadowMap.type=(M=O[c])!=null?M:Ju}else gn.obj(c)&&Object.assign(w.shadowMap,c);(X!==w.shadowMap.enabled||z!==w.shadowMap.type)&&(w.shadowMap.needsUpdate=!0)}const U=r&&!gn.fun(r)&&!vp(r)?r:void 0;A("legacy")&&(Lt.enabled=!p,S.set({legacy:p})),A("linear")&&(U?.outputColorSpace===void 0&&(w.outputColorSpace=d?fs:ti),S.set({linear:d})),A("flat")&&(U?.toneMapping===void 0&&(w.toneMapping=h?$i:np),S.set({flat:h})),U&&A("gl")&&ls(w,U),e.previous=y}function sA(a){const e=()=>{var r;return(r=a.store.getState().gl)==null?void 0:r.xr},n=()=>{var r,s,u,c;const d=a.store.getState();if((r=e())!=null&&r.isPresenting||(s=e())!=null&&s.getSession!=null&&s.getSession()){e().addEventListener("sessionend",n);return}(u=e())==null||u.removeEventListener==null||u.removeEventListener("sessionend",n);const h=a.configuration.previous;if(!h)return;const p=(c=h.dpr)!=null?c:[1,2];d.viewport.dpr!==mp(p)&&d.setDpr(p)},o=Nw(n);return()=>{var r;o(),(r=e())==null||r.removeEventListener==null||r.removeEventListener("sessionend",n)}}var oA={version:"9.8.2"};function lA(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var K0={exports:{}},Z0={exports:{}},Q0;function uA(){return Q0||(Q0=1,(function(a){a.exports=function(e){function n(t,i,l,f){return new X_(t,i,l,f)}function o(){}function r(t){var i="https://react.dev/errors/"+t;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)i+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(t){for(var i=t,l=i;l&&!l.alternate;)i=l,(i.flags&4098)!==0&&(t=i.return),l=i.return;for(;i.return;)i=i.return;return i.tag===3?t:null}function u(t){if(s(t)!==t)throw Error(r(188))}function c(t){var i=t.alternate;if(!i){if(i=s(t),i===null)throw Error(r(188));return i!==t?null:t}for(var l=t,f=i;;){var m=l.return;if(m===null)break;var v=m.alternate;if(v===null){if(f=m.return,f!==null){l=f;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===l)return u(m),t;if(v===f)return u(m),i;v=v.sibling}throw Error(r(188))}if(l.return!==f.return)l=m,f=v;else{for(var P=!1,Q=m.child;Q;){if(Q===l){P=!0,l=m,f=v;break}if(Q===f){P=!0,f=m,l=v;break}Q=Q.sibling}if(!P){for(Q=v.child;Q;){if(Q===l){P=!0,l=v,f=m;break}if(Q===f){P=!0,f=v,l=m;break}Q=Q.sibling}if(!P)throw Error(r(189))}}if(l.alternate!==f)throw Error(r(190))}if(l.tag!==3)throw Error(r(188));return l.stateNode.current===l?t:i}function d(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(i=d(t),i!==null)return i;t=t.sibling}return null}function h(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(t.tag!==4&&(i=h(t),i!==null))return i;t=t.sibling}return null}function p(t){return t===null||typeof t!="object"?null:(t=Km&&t[Km]||t["@@iterator"],typeof t=="function"?t:null)}function _(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===J_?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Cs:return"Fragment";case gf:return"Profiler";case Ym:return"StrictMode";case _f:return"Suspense";case xf:return"SuspenseList";case yf:return"Activity";case bf:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case As:return"Portal";case Lr:return t.displayName||"Context";case qm:return(t._context.displayName||"Context")+".Consumer";case vf:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Sf:return i=t.displayName||null,i!==null?i:_(t.type)||"Memo";case la:i=t._payload,t=t._init;try{return _(t(i))}catch{}}return null}function g(t){return{current:t}}function x(t){0>Us||(t.current=Pf[Us],Pf[Us]=null,Us--)}function b(t,i){Us++,Pf[Us]=t.current,t.current=i}function E(t){return t>>>=0,t===0?32:31-(kS(t)/BS|0)|0}function y(t){var i=t&42;if(i!==0)return i;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function S(t,i,l){var f=t.pendingLanes;if(f===0)return 0;var m=0,v=t.suspendedLanes,P=t.pingedLanes;t=t.warmLanes;var Q=f&134217727;return Q!==0?(f=Q&~v,f!==0?m=y(f):(P&=Q,P!==0?m=y(P):l||(l=Q&~t,l!==0&&(m=y(l))))):(Q=f&~v,Q!==0?m=y(Q):P!==0?m=y(P):l||(l=f&~t,l!==0&&(m=y(l)))),m===0?0:i!==0&&i!==m&&(i&v)===0&&(v=m&-m,l=i&-i,v>=l||v===32&&(l&4194048)!==0)?i:m}function w(t,i){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&i)===0}function R(t,i){(i&8)!==0&&(i|=i&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=i;0<l;){var f=31-Mi(l),m=1<<f;i|=t[f],l&=~m}return i}function A(t,i){switch(t){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function L(){var t=au;return au<<=1,(au&62914560)===0&&(au=4194304),t}function I(t){for(var i=[],l=0;31>l;l++)i.push(t);return i}function D(t,i){t.pendingLanes|=i,i!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function M(t,i,l,f,m,v){var P=t.pendingLanes;t.pendingLanes=l,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=l,t.entangledLanes&=l,t.errorRecoveryDisabledLanes&=l,t.shellSuspendCounter=0;var Q=t.entanglements,me=t.expirationTimes,Ue=t.hiddenUpdates;for(l=P&~l;0<l;){var Oe=31-Mi(l),Ye=1<<Oe;Q[Oe]=0,me[Oe]=-1;var it=Ue[Oe];if(it!==null)for(Ue[Oe]=null,Oe=0;Oe<it.length;Oe++){var Mt=it[Oe];Mt!==null&&(Mt.lane&=-536870913)}l&=~Ye}f!==0&&U(t,f,0),v!==0&&m===0&&t.tag!==0&&(t.suspendedLanes|=v&~(P&~i))}function U(t,i,l){t.pendingLanes|=i,t.suspendedLanes&=~i;var f=31-Mi(i);t.entangledLanes|=i,t.entanglements[f]=t.entanglements[f]|1073741824|l&261930}function X(t,i){var l=t.entangledLanes|=i;for(t=t.entanglements;l;){var f=31-Mi(l),m=1<<f;m&i|t[f]&i&&(t[f]|=i),l&=~m}}function z(t,i){var l=i&-i;return l=(l&42)!==0?1:O(l),(l&(t.suspendedLanes|i))!==0?0:l}function O(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function V(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function G(t){if(typeof WS=="function"&&XS(t),Ei&&typeof Ei.setStrictMode=="function")try{Ei.setStrictMode(Ko,t)}catch{}}function Z(t,i){if(t.name!=null&&t.name!=="auto")return t.name;if(i.autoName!==null)return i.autoName;t=qi.identifierPrefix;var l=jS++;return t="_"+t+"t_"+l.toString(32)+"_",i.autoName=t}function k(t){var i;if(t==null||typeof t=="string")return t;var l=null,f=Ys;if(f!==null)for(var m=0;m<f.length;m++){var v=t[f[m]];if(v!=null){if(v==="none")return"none";l=l==null?v:l+(" "+v)}}return(i=l)!=null?i:t.default}function W(t,i){return t=k(t),i=k(i),i==null?t==="auto"?null:t:i==="auto"?null:i}function ae(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}function J(t){if(Lf===void 0)try{throw Error()}catch(l){var i=l.stack.trim().match(/\n( *(at )?)/);Lf=i&&i[1]||"",Eg=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Lf+t+Eg}function ne(t,i){if(!t||If)return"";If=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var f={DetermineComponentFrameRoot:function(){try{if(i){var Ye=function(){throw Error()};if(Object.defineProperty(Ye.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Ye,[])}catch(It){var it=It}Reflect.construct(t,[],Ye)}else{try{Ye.call()}catch(It){it=It}Ye=!1;try{var Mt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Ye=!0,new t}finally{Ye&&(Mt!==void 0?Object.defineProperty(t.prototype,"props",Mt):delete t.prototype.props)}}}else{try{throw Error()}catch(It){it=It}(Ye=t())&&typeof Ye.catch=="function"&&Ye.catch(function(){})}}catch(It){if(It&&it&&typeof It.stack=="string")return[It.stack,it.stack]}return[null,null]}};f.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var m=Object.getOwnPropertyDescriptor(f.DetermineComponentFrameRoot,"name");m&&m.configurable&&Object.defineProperty(f.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var v=f.DetermineComponentFrameRoot(),P=v[0],Q=v[1];if(P&&Q){var me=P.split(`
`),Ue=Q.split(`
`);for(m=f=0;f<me.length&&!me[f].includes("DetermineComponentFrameRoot");)f++;for(;m<Ue.length&&!Ue[m].includes("DetermineComponentFrameRoot");)m++;if(f===me.length||m===Ue.length)for(f=me.length-1,m=Ue.length-1;1<=f&&0<=m&&me[f]!==Ue[m];)m--;for(;1<=f&&0<=m;f--,m--)if(me[f]!==Ue[m]){if(f!==1||m!==1)do if(f--,m--,0>m||me[f]!==Ue[m]){var Oe=`
`+me[f].replace(" at new "," at ");return t.displayName&&Oe.includes("<anonymous>")&&(Oe=Oe.replace("<anonymous>",t.displayName)),Oe}while(1<=f&&0<=m);break}}}finally{If=!1,Error.prepareStackTrace=l}return(l=t?t.displayName||t.name:"")?J(l):""}function j(t,i){switch(t.tag){case 26:case 27:case 5:return J(t.type);case 16:return J("Lazy");case 13:return t.child!==i&&i!==null?J("Suspense Fallback"):J("Suspense");case 19:return J("SuspenseList");case 0:case 15:return ne(t.type,!1);case 11:return ne(t.type.render,!1);case 1:return ne(t.type,!0);case 31:return J("Activity");case 30:return J("ViewTransition");default:return""}}function $(t){try{var i="",l=null;do i+=j(t,l),l=t,t=t.return;while(t);return i}catch(f){return`
Error generating stack: `+f.message+`
`+f.stack}}function ie(t,i){if(typeof t=="object"&&t!==null){var l=Tg.get(t);return l!==void 0?l:(i={value:t,source:i,stack:$(i)},Tg.set(t,i),i)}return{value:t,source:i,stack:$(i)}}function F(t,i){Ls[Is++]=Zo,Ls[Is++]=ou,ou=t,Zo=i}function Y(t,i,l){Ii[Fi++]=dr,Ii[Fi++]=hr,Ii[Fi++]=ua,ua=t;var f=dr;t=hr;var m=32-Mi(f)-1;f&=~(1<<m),l+=1;var v=32-Mi(i)+m;if(30<v){var P=m-m%5;v=(f&(1<<P)-1).toString(32),f>>=P,m-=P,dr=1<<32-Mi(i)+m|l<<m|f,hr=v+t}else dr=1<<v|l<<m|f,hr=t}function H(t){t.return!==null&&(F(t,1),Y(t,1,0))}function K(t){for(;t===ou;)ou=Ls[--Is],Ls[Is]=null,Zo=Ls[--Is],Ls[Is]=null;for(;t===ua;)ua=Ii[--Fi],Ii[Fi]=null,hr=Ii[--Fi],Ii[Fi]=null,dr=Ii[--Fi],Ii[Fi]=null}function te(t,i){Ii[Fi++]=dr,Ii[Fi++]=hr,Ii[Fi++]=ua,dr=i.id,hr=i.overflow,ua=t}function _e(t,i){b(ca,i),b(Qo,t),b(kn,null),t=tx(i),x(kn),b(kn,t)}function Se(){x(kn),x(Qo),x(ca)}function ye(t){var i=t.memoizedState;i!==null&&(i=i.memoizedState,cr?Fr._currentValue=i:Fr._currentValue2=i,b(lu,t)),i=kn.current;var l=nx(i,t.type);i!==l&&(b(Qo,t),b(kn,l))}function be(t){Qo.current===t&&(x(kn),x(Qo)),lu.current===t&&(x(lu),cr?Fr._currentValue=Rs:Fr._currentValue2=Rs)}function Ge(t){var i=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ve(ie(i,t)),Ff}function je(t,i){if(!On)throw Error(r(175));mS(t.stateNode,t.type,t.memoizedProps,i,t)||Ge(t,!0)}function Fe(t){for(wn=t.return;wn;)switch(wn.tag){case 5:case 31:case 13:Ni=!1;return;case 27:case 3:Ni=!0;return;default:wn=wn.return}}function Le(t){if(!On||t!==wn)return!1;if(!bt)return Fe(t),bt=!0,!1;var i=t.tag;if(nn?i!==3&&i!==27&&(i!==5||dg(t.type)&&!eu(t.type,t.memoizedProps))&&Qt&&Ge(t):i!==3&&(i!==5||dg(t.type)&&!eu(t.type,t.memoizedProps))&&Qt&&Ge(t),Fe(t),i===13){if(!On)throw Error(r(316));if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qt=SS(t)}else if(i===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Qt=xS(t)}else Qt=nn&&i===27?aS(t.type,Qt):wn?fg(t.stateNode):null;return!0}function We(){On&&(Qt=wn=null,bt=!1)}function B(){var t=fa;return t!==null&&(di===null?di=t:di.push.apply(di,t),fa=null),t}function Ve(t){fa===null?fa=[t]:fa.push(t)}function Ie(t,i,l){cr?(b(uu,i._currentValue),i._currentValue=l):(b(uu,i._currentValue2),i._currentValue2=l)}function xe(t){var i=uu.current;cr?t._currentValue=i:t._currentValue2=i,x(uu)}function De(t,i,l){for(;t!==null;){var f=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,f!==null&&(f.childLanes|=i)):f!==null&&(f.childLanes&i)!==i&&(f.childLanes|=i),t===l)break;t=t.return}}function N(t,i,l,f){var m=t.child;for(m!==null&&(m.return=t);m!==null;){var v=m.dependencies;if(v!==null){var P=m.child;v=v.firstContext;e:for(;v!==null;){var Q=v;v=m;for(var me=0;me<i.length;me++)if(Q.context===i[me]){v.lanes|=l,Q=v.alternate,Q!==null&&(Q.lanes|=l),De(v.return,l,t),f||(P=null);break e}v=Q.next}}else if(m.tag===18){if(P=m.return,P===null)throw Error(r(341));P.lanes|=l,v=P.alternate,v!==null&&(v.lanes|=l),De(P,l,t),P=null}else m.tag===13&&m.memoizedState!==null&&m.memoizedState.dehydrated===null?(m.lanes|=l,P=m.alternate,P!==null&&(P.lanes|=l),De(m.return,l,t),P=m.child,P=P!==null?P.sibling:null):P=m.child;if(P!==null)P.return=m;else for(P=m;P!==null;){if(P===t){P=null;break}if(m=P.sibling,m!==null){m.return=P.return,P=m;break}P=P.return}m=P}}function T(t,i,l,f){t=null;for(var m=i,v=!1;m!==null;){if(!v){if((m.flags&524288)!==0)v=!0;else if((m.flags&262144)!==0)break}if(m.tag===10){var P=m.alternate;if(P===null)throw Error(r(387));if(P=P.memoizedProps,P!==null){var Q=m.type;Ti(m.pendingProps.value,P.value)||(t!==null?t.push(Q):t=[Q])}}else if(m===lu.current){if(P=m.alternate,P===null)throw Error(r(387));P.memoizedState.memoizedState!==m.memoizedState.memoizedState&&(t!==null?t.push(Fr):t=[Fr])}m=m.return}return t!==null&&N(i,t,l,f),i.flags|=262144,t!==null}function q(t){for(t=t.firstContext;t!==null;){var i=t.context;if(!Ti(cr?i._currentValue:i._currentValue2,t.memoizedValue))return!0;t=t.next}return!1}function de(t){Ba=t,Nr=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function oe(t){return Pe(Ba,t)}function se(t,i){return Ba===null&&de(t),Pe(t,i)}function Pe(t,i){var l=cr?i._currentValue:i._currentValue2;if(i={context:i,memoizedValue:l,next:null},Nr===null){if(t===null)throw Error(r(308));Nr=i,t.dependencies={lanes:0,firstContext:i},t.flags|=524288}else Nr=Nr.next=i;return l}function we(){return{controller:new qS,data:new Map,refCount:0}}function ze(t){t.refCount--,t.refCount===0&&KS(ZS,function(){t.controller.abort()})}function Ze(t,i){if((t.pendingLanes&4194048)!==0){var l=t.transitionTypes;for(l===null&&(l=t.transitionTypes=[]),t=0;t<i.length;t++){var f=i[t];l.indexOf(f)===-1&&l.push(f)}}}function Me(t){var i=t.transitionTypes;return t.transitionTypes=null,i}function Te(){}function Ae(t){t!==Ns&&t.next===null&&(Ns===null?Fs=Ns=t:Ns=Ns.next=t),cu=!0,Nf||(Nf=!0,Ke())}function Be(t,i){if(!Of&&cu){Of=!0;do for(var l=!1,f=Fs;f!==null;){if(t!==0){var m=f.pendingLanes;if(m===0)var v=0;else{var P=f.suspendedLanes,Q=f.pingedLanes;v=(1<<31-Mi(42|t)+1)-1,v&=m&~(P&~Q),v=v&201326741?v&201326741|1:v?v|2:0}v!==0&&(l=!0,Re(f,v))}else v=Ct,v=S(f,f===Yt?v:0,f.cancelPendingCommit!==null||f.timeoutHandle!==ka),(v&3)===0||w(f,v)||(l=!0,Re(f,v));f=f.next}while(l);Of=!1}}function Ne(){lt()}function lt(){cu=Nf=!1;var t=0;za!==0&&fx()&&(t=za);for(var i=ui(),l=null,f=Fs;f!==null;){var m=f.next,v=ee(f,i);v===0?(f.next=null,l===null?Fs=m:l.next=m,m===null&&(Ns=l)):(l=f,(t!==0||(v&3)!==0)&&(cu=!0)),f=m}an!==0&&an!==5||Be(t),za!==0&&(za=0)}function ee(t,i){for(var l=t.suspendedLanes,f=t.pingedLanes,m=t.expirationTimes,v=t.pendingLanes&-62914561;0<v;){var P=31-Mi(v),Q=1<<P,me=m[P];me===-1?((Q&l)===0||(Q&f)!==0)&&(m[P]=A(Q,i)):me<=i&&(t.expiredLanes|=Q),v&=~Q}if(i=Yt,l=Ct,l=S(t,t===i?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==ka),f=t.callbackNode,l===0||t===i&&(Vt===2||Vt===9)||t.cancelPendingCommit!==null)return f!==null&&f!==null&&Uf(f),t.callbackNode=null,t.callbackPriority=0;if((l&3)===0||w(t,l)){if(i=l&-l,i===t.callbackPriority)return i;switch(f!==null&&Uf(f),V(l)){case 2:case 8:l=VS;break;case 32:l=Df;break;case 268435456:l=HS;break;default:l=Df}return f=Ee.bind(null,t),l=su(l,f),t.callbackPriority=i,t.callbackNode=l,i}return f!==null&&f!==null&&Uf(f),t.callbackPriority=2,t.callbackNode=null,2}function Ee(t,i){if(an!==0&&an!==5)return t.callbackNode=null,t.callbackPriority=0,null;var l=t.callbackNode;if(Xo()&&t.callbackNode!==l)return null;var f=Ct;return f=S(t,t===Yt?f:0,t.cancelPendingCommit!==null||t.timeoutHandle!==ka),f===0?null:(wm(t,f,i),ee(t,ui()),t.callbackNode!=null&&t.callbackNode===l?Ee.bind(null,t):null)}function Re(t,i){if(Xo())return null;wm(t,i,!0)}function Ke(){xx?Sx(function(){(wt&6)!==0?su(bg,Ne):lt()}):su(bg,Ne)}function Ce(){if(za===0){var t=Ga;t===0&&(t=iu,iu<<=1,(iu&261888)===0&&(iu=256)),za=t}return za}function ue(t,i){if($o===null){var l=$o=[];kf=0,Ga=Ce(),Os={status:"pending",value:void 0,then:function(f){l.push(f)}}}return kf++,i.then(He,He),i}function He(){if(--kf===0&&(Jo=null,$o!==null)){Os!==null&&(Os.status="fulfilled");var t=$o;$o=null,Ga=0,Os=null;for(var i=0;i<t.length;i++)(0,t[i])()}}function nt(t,i){var l=[],f={status:"pending",value:null,reason:null,then:function(m){l.push(m)}};return t.then(function(){f.status="fulfilled",f.value=i;for(var m=0;m<l.length;m++)(0,l[m])(i)},function(m){for(f.status="rejected",f.reason=m,m=0;m<l.length;m++)(0,l[m])(void 0)}),f}function tt(){var t=Va.current;return t!==null?t:Yt.pooledCache}function st(t,i){i===null?b(Va,Va.current):b(Va,i.pool)}function Wt(){var t=tt();return t===null?null:{parent:cr?rn._currentValue:rn._currentValue2,pool:t}}function kt(t,i){if(Ti(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var l=Object.keys(t),f=Object.keys(i);if(l.length!==f.length)return!1;for(f=0;f<l.length;f++){var m=l[f];if(!YS.call(i,m)||!Ti(t[m],i[m]))return!1}return!0}function Kt(t){return t=t.status,t==="fulfilled"||t==="rejected"}function yn(t,i,l){switch(l=t[l],l===void 0?t.push(i):l!==i&&(i.then(Te,Te),i=l),i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,ii(t),t===void 0&&!("reason"in i)?Error(r(600)):t;default:if(typeof i.status=="string")i.then(Te,Te);else{if(t=Yt,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=i,t.status="pending",t.then(function(f){if(i.status==="pending"){var m=i;m.status="fulfilled",m.value=f}},function(f){if(i.status==="pending"){var m=i;m.status="rejected",m.reason=f}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,ii(t),t}throw Ha=i,ks}}function bn(t){try{var i=t._init;return i(t._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(Ha=l,ks):l}}function Zn(){if(Ha===null)throw Error(r(459));var t=Ha;return Ha=null,t}function ii(t){if(t===ks||t===fu)throw Error(r(483))}function un(t){var i=el;return el+=1,Bs===null&&(Bs=[]),yn(Bs,t,i)}function on(t,i){i=i.props.ref,t.ref=i!==void 0?i:null}function en(t,i){throw i.$$typeof===q_?Error(r(525)):(t=Object.prototype.toString.call(i),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t)))}function vi(t){function i(he,le){if(t){var ve=he.deletions;ve===null?(he.deletions=[le],he.flags|=16):ve.push(le)}}function l(he,le){if(!t)return null;for(;le!==null;)i(he,le),le=le.sibling;return null}function f(he){for(var le=new Map;he!==null;)he.key===null?le.set(he.index,he):le.set(he.key,he),he=he.sibling;return le}function m(he,le){return he=Dr(he,le),he.index=0,he.sibling=null,he}function v(he,le,ve){return he.index=ve,t?(ve=he.alternate,ve!==null?(ve=ve.index,ve<le?(he.flags|=2,le):ve):(he.flags|=134217730,le)):(he.flags|=1048576,le)}function P(he){return t&&he.alternate===null&&(he.flags|=134217730),he}function Q(he,le,ve,ke){return le===null||le.tag!==6?(le=df(ve,he.mode,ke),le.return=he,le):(le=m(le,ve),le.return=he,le)}function me(he,le,ve,ke){var ft=ve.type;return ft===Cs?(he=Oe(he,le,ve.props.children,ke,ve.key),on(he,ve),he):le!==null&&(le.elementType===ft||typeof ft=="object"&&ft!==null&&ft.$$typeof===la&&bn(ft)===le.type)?(le=m(le,ve.props),on(le,ve),le.return=he,le):(le=Ql(ve.type,ve.key,ve.props,null,he.mode,ke),on(le,ve),le.return=he,le)}function Ue(he,le,ve,ke){return le===null||le.tag!==4||le.stateNode.containerInfo!==ve.containerInfo||le.stateNode.implementation!==ve.implementation?(le=hf(ve,he.mode,ke),le.return=he,le):(le=m(le,ve.children||[]),le.return=he,le)}function Oe(he,le,ve,ke,ft){return le===null||le.tag!==7?(le=Oa(ve,he.mode,ke,ft),le.return=he,le):(le=m(le,ve),le.return=he,le)}function Ye(he,le,ve){if(typeof le=="string"&&le!==""||typeof le=="number"||typeof le=="bigint")return le=df(""+le,he.mode,ve),le.return=he,le;if(typeof le=="object"&&le!==null){switch(le.$$typeof){case Jl:return ve=Ql(le.type,le.key,le.props,null,he.mode,ve),on(ve,le),ve.return=he,ve;case As:return le=hf(le,he.mode,ve),le.return=he,le;case la:return le=bn(le),Ye(he,le,ve)}if($l(le)||p(le))return le=Oa(le,he.mode,ve,null),le.return=he,le;if(typeof le.then=="function")return Ye(he,un(le),ve);if(le.$$typeof===Lr)return Ye(he,se(he,le),ve);en(he,le)}return null}function it(he,le,ve,ke){var ft=le!==null?le.key:null;if(typeof ve=="string"&&ve!==""||typeof ve=="number"||typeof ve=="bigint")return ft!==null?null:Q(he,le,""+ve,ke);if(typeof ve=="object"&&ve!==null){switch(ve.$$typeof){case Jl:return ve.key===ft?me(he,le,ve,ke):null;case As:return ve.key===ft?Ue(he,le,ve,ke):null;case la:return ve=bn(ve),it(he,le,ve,ke)}if($l(ve)||p(ve))return ft!==null?null:Oe(he,le,ve,ke,null);if(typeof ve.then=="function")return it(he,le,un(ve),ke);if(ve.$$typeof===Lr)return it(he,le,se(he,ve),ke);en(he,ve)}return null}function Mt(he,le,ve,ke,ft){if(typeof ke=="string"&&ke!==""||typeof ke=="number"||typeof ke=="bigint")return he=he.get(ve)||null,Q(le,he,""+ke,ft);if(typeof ke=="object"&&ke!==null){switch(ke.$$typeof){case Jl:return he=he.get(ke.key===null?ve:ke.key)||null,me(le,he,ke,ft);case As:return he=he.get(ke.key===null?ve:ke.key)||null,Ue(le,he,ke,ft);case la:return ke=bn(ke),Mt(he,le,ve,ke,ft)}if($l(ke)||p(ke))return he=he.get(ve)||null,Oe(le,he,ke,ft,null);if(typeof ke.then=="function")return Mt(he,le,ve,un(ke),ft);if(ke.$$typeof===Lr)return Mt(he,le,ve,se(le,ke),ft);en(le,ke)}return null}function It(he,le,ve,ke){for(var ft=null,sn=null,pt=le,Ot=le=0,pn=null;pt!==null&&Ot<ve.length;Ot++){pt.index>Ot?(pn=pt,pt=null):pn=pt.sibling;var Dt=it(he,pt,ve[Ot],ke);if(Dt===null){pt===null&&(pt=pn);break}t&&pt&&Dt.alternate===null&&i(he,pt),le=v(Dt,le,Ot),sn===null?ft=Dt:sn.sibling=Dt,sn=Dt,pt=pn}if(Ot===ve.length)return l(he,pt),bt&&F(he,Ot),ft;if(pt===null){for(;Ot<ve.length;Ot++)pt=Ye(he,ve[Ot],ke),pt!==null&&(le=v(pt,le,Ot),sn===null?ft=pt:sn.sibling=pt,sn=pt);return bt&&F(he,Ot),ft}for(pt=f(pt);Ot<ve.length;Ot++)pn=Mt(pt,he,Ot,ve[Ot],ke),pn!==null&&(t&&(Dt=pn.alternate,Dt!==null&&pt.delete(Dt.key===null?Ot:Dt.key)),le=v(pn,le,Ot),sn===null?ft=pn:sn.sibling=pn,sn=pn);return t&&pt.forEach(function(_a){return i(he,_a)}),bt&&F(he,Ot),ft}function va(he,le,ve,ke){if(ve==null)throw Error(r(151));for(var ft=null,sn=null,pt=le,Ot=le=0,pn=null,Dt=ve.next();pt!==null&&!Dt.done;Ot++,Dt=ve.next()){pt.index>Ot?(pn=pt,pt=null):pn=pt.sibling;var _a=it(he,pt,Dt.value,ke);if(_a===null){pt===null&&(pt=pn);break}t&&pt&&_a.alternate===null&&i(he,pt),le=v(_a,le,Ot),sn===null?ft=_a:sn.sibling=_a,sn=_a,pt=pn}if(Dt.done)return l(he,pt),bt&&F(he,Ot),ft;if(pt===null){for(;!Dt.done;Ot++,Dt=ve.next())Dt=Ye(he,Dt.value,ke),Dt!==null&&(le=v(Dt,le,Ot),sn===null?ft=Dt:sn.sibling=Dt,sn=Dt);return bt&&F(he,Ot),ft}for(pt=f(pt);!Dt.done;Ot++,Dt=ve.next())Dt=Mt(pt,he,Ot,Dt.value,ke),Dt!==null&&(t&&(pn=Dt.alternate,pn!==null&&pt.delete(pn.key===null?Ot:pn.key)),le=v(Dt,le,Ot),sn===null?ft=Dt:sn.sibling=Dt,sn=Dt);return t&&pt.forEach(function(t1){return i(he,t1)}),bt&&F(he,Ot),ft}function Ka(he,le,ve,ke){if(typeof ve=="object"&&ve!==null&&ve.type===Cs&&ve.key===null&&ve.props.ref===void 0&&(ve=ve.props.children),typeof ve=="object"&&ve!==null){switch(ve.$$typeof){case Jl:e:{for(var ft=ve.key;le!==null;){if(le.key===ft){if(ft=ve.type,ft===Cs){if(le.tag===7){l(he,le.sibling),ke=m(le,ve.props.children),on(ke,ve),ke.return=he,he=ke;break e}}else if(le.elementType===ft||typeof ft=="object"&&ft!==null&&ft.$$typeof===la&&bn(ft)===le.type){l(he,le.sibling),ke=m(le,ve.props),on(ke,ve),ke.return=he,he=ke;break e}l(he,le);break}else i(he,le);le=le.sibling}ve.type===Cs?(ke=Oa(ve.props.children,he.mode,ke,ve.key),on(ke,ve),ke.return=he,he=ke):(ke=Ql(ve.type,ve.key,ve.props,null,he.mode,ke),on(ke,ve),ke.return=he,he=ke)}return P(he);case As:e:{for(ft=ve.key;le!==null;){if(le.key===ft)if(le.tag===4&&le.stateNode.containerInfo===ve.containerInfo&&le.stateNode.implementation===ve.implementation){l(he,le.sibling),ke=m(le,ve.children||[]),ke.return=he,he=ke;break e}else{l(he,le);break}else i(he,le);le=le.sibling}ke=hf(ve,he.mode,ke),ke.return=he,he=ke}return P(he);case la:return ve=bn(ve),Ka(he,le,ve,ke)}if($l(ve))return It(he,le,ve,ke);if(p(ve)){if(ft=p(ve),typeof ft!="function")throw Error(r(150));return ve=ft.call(ve),va(he,le,ve,ke)}if(typeof ve.then=="function")return Ka(he,le,un(ve),ke);if(ve.$$typeof===Lr)return Ka(he,le,se(he,ve),ke);en(he,ve)}return typeof ve=="string"&&ve!==""||typeof ve=="number"||typeof ve=="bigint"?(ve=""+ve,le!==null&&le.tag===6?(l(he,le.sibling),ke=m(le,ve),ke.return=he,he=ke):(l(he,le),ke=df(ve,he.mode,ke),ke.return=he,he=ke),P(he)):l(he,le)}return function(he,le,ve,ke){try{el=0;var ft=Ka(he,le,ve,ke);return Bs=null,ft}catch(pt){if(pt===ks||pt===fu)throw pt;var sn=n(29,pt,null,he.mode);return sn.lanes=ke,sn.return=he,sn}}}function Ui(){for(var t=zs,i=zf=zs=0;i<t;){var l=Oi[i];Oi[i++]=null;var f=Oi[i];Oi[i++]=null;var m=Oi[i];Oi[i++]=null;var v=Oi[i];if(Oi[i++]=null,f!==null&&m!==null){var P=f.pending;P===null?m.next=m:(m.next=P.next,P.next=m),f.pending=m}v!==0&&ir(l,m,v)}}function Gi(t,i,l,f){Oi[zs++]=t,Oi[zs++]=i,Oi[zs++]=l,Oi[zs++]=f,zf|=f,t.lanes|=f,t=t.alternate,t!==null&&(t.lanes|=f)}function nr(t,i,l,f){return Gi(t,i,l,f),rr(t)}function _i(t,i){return Gi(t,null,null,i),rr(t)}function ir(t,i,l){t.lanes|=l;var f=t.alternate;f!==null&&(f.lanes|=l);for(var m=!1,v=t.return;v!==null;)v.childLanes|=l,f=v.alternate,f!==null&&(f.childLanes|=l),v.tag===22&&(t=v.stateNode,t===null||t._visibility&1||(m=!0)),t=v,v=v.return;return t.tag===3?(v=t.stateNode,m&&i!==null&&(m=31-Mi(l),t=v.hiddenUpdates,f=t[m],f===null?t[m]=[i]:f.push(i),i.lane=l|536870912),v):null}function rr(t){if(50<sl)throw sl=0,wu=null,Error(r(185));for(var i=t.return;i!==null;)t=i,i=t.return;return t.tag===3?t.stateNode:null}function Pa(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Jr(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Qn(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ri(t,i,l){var f=t.updateQueue;if(f===null)return null;if(f=f.shared,(wt&2)!==0){var m=f.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),f.pending=i,i=rr(t),ir(t,null,l),i}return Gi(t,f,i,l),rr(t)}function Vi(t,i,l){if(i=i.updateQueue,i!==null&&(i=i.shared,(l&4194048)!==0)){var f=i.lanes;f&=t.pendingLanes,l|=f,i.lanes=l,X(t,l)}}function C(t,i){var l=t.updateQueue,f=t.alternate;if(f!==null&&(f=f.updateQueue,l===f)){var m=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var P={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};v===null?m=v=P:v=v.next=P,l=l.next}while(l!==null);v===null?m=v=i:v=v.next=i}else m=v=i;l={baseState:f.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:f.shared,callbacks:f.callbacks},t.updateQueue=l;return}t=l.lastBaseUpdate,t===null?l.firstBaseUpdate=i:t.next=i,l.lastBaseUpdate=i}function re(){if(Gf){var t=Os;if(t!==null)throw t}}function ge(t,i,l,f){Gf=!1;var m=t.updateQueue;da=!1;var v=m.firstBaseUpdate,P=m.lastBaseUpdate,Q=m.shared.pending;if(Q!==null){m.shared.pending=null;var me=Q,Ue=me.next;me.next=null,P===null?v=Ue:P.next=Ue,P=me;var Oe=t.alternate;Oe!==null&&(Oe=Oe.updateQueue,Q=Oe.lastBaseUpdate,Q!==P&&(Q===null?Oe.firstBaseUpdate=Ue:Q.next=Ue,Oe.lastBaseUpdate=me))}if(v!==null){var Ye=m.baseState;P=0,Oe=Ue=me=null,Q=v;do{var it=Q.lane&-536870913,Mt=it!==Q.lane;if(Mt?(Ct&it)===it:(f&it)===it){it!==0&&it===Ga&&(Gf=!0),Oe!==null&&(Oe=Oe.next={lane:0,tag:Q.tag,payload:Q.payload,callback:null,next:null});e:{var It=t,va=Q;it=i;var Ka=l;switch(va.tag){case 1:if(It=va.payload,typeof It=="function"){Ye=It.call(Ka,Ye,it);break e}Ye=It;break e;case 3:It.flags=It.flags&-65537|128;case 0:if(It=va.payload,it=typeof It=="function"?It.call(Ka,Ye,it):It,it==null)break e;Ye=mf({},Ye,it);break e;case 2:da=!0}}it=Q.callback,it!==null&&(t.flags|=64,Mt&&(t.flags|=8192),Mt=m.callbacks,Mt===null?m.callbacks=[it]:Mt.push(it))}else Mt={lane:it,tag:Q.tag,payload:Q.payload,callback:Q.callback,next:null},Oe===null?(Ue=Oe=Mt,me=Ye):Oe=Oe.next=Mt,P|=it;if(Q=Q.next,Q===null){if(Q=m.shared.pending,Q===null)break;Mt=Q,Q=Mt.next,Mt.next=null,m.lastBaseUpdate=Mt,m.shared.pending=null}}while(!0);Oe===null&&(me=Ye),m.baseState=me,m.firstBaseUpdate=Ue,m.lastBaseUpdate=Oe,v===null&&(m.shared.lanes=0),ma|=P,t.lanes=P,t.memoizedState=Ye}}function fe(t,i){if(typeof t!="function")throw Error(r(191,t));t.call(i)}function ce(t,i){var l=t.callbacks;if(l!==null)for(t.callbacks=null,t=0;t<l.length;t++)fe(l[t],i)}function qe(t,i){t=kr,b(hu,t),b(ha,i),kr=t|i.baseLanes}function Je(){b(hu,kr),b(ha,ha.current)}function Xe(){kr=hu.current,x(ha),x(hu)}function $e(t){var i=t.alternate;b(zn,zn.current&1),b(Bn,t),$n===null&&(i===null||ha.current!==null||i.memoizedState!==null)&&($n=t)}function at(t){b(zn,zn.current),b(Bn,t),$n===null&&($n=t)}function dt(t){t.tag===22?(b(zn,zn.current),b(Bn,t),$n===null&&($n=t)):ut()}function ut(){b(zn,zn.current),b(Bn,Bn.current)}function et(t){x(Bn),$n===t&&($n=null),x(zn)}function Et(t,i){b(Bn,Bn.current),b(zn,i)}function Bt(t){x(zn),x(Bn),$n===t&&($n=null)}function zt(t){for(var i=t;i!==null;){if(i.tag===13){var l=i.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||wf(l)||Af(l)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!=="independent"){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function ot(){throw Error(r(321))}function Zt(t,i){if(i===null)return!1;for(var l=0;l<i.length&&l<t.length;l++)if(!Ti(t[l],i[l]))return!1;return!0}function rt(t,i,l,f,m,v){return Or=v,xt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,ct.H=t===null||t.memoizedState===null?Cg:Rg,Xa=!1,v=l(f,m),Xa=!1,Gs&&(v=mt(i,l,f,m)),cn(t),v}function cn(t){ct.H=gu;var i=Xt!==null&&Xt.next!==null;if(Or=0,fn=Xt=xt=null,pu=!1,tl=0,Vs=null,i)throw Error(r(300));t===null||dn||(t=t.dependencies,t!==null&&q(t)&&(dn=!0))}function mt(t,i,l,f){xt=t;var m=0;do{if(Gs&&(Vs=null),tl=0,Gs=!1,25<=m)throw Error(r(301));if(m+=1,fn=Xt=null,t.updateQueue!=null){var v=t.updateQueue;v.lastEffect=null,v.events=null,v.stores=null,v.memoCache!=null&&(v.memoCache.index=0)}ct.H=JS,v=i(l,f)}while(Gs);return v}function Jn(){var t=ct.H,i=t.useState()[0];return i=typeof i.then=="function"?jt(i):i,t=t.useState()[0],(Xt!==null?Xt.memoizedState:null)!==t&&(xt.flags|=1024),i}function vn(){var t=mu!==0;return mu=0,t}function Dn(t,i,l){i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~l}function xi(t){if(pu){for(t=t.memoizedState;t!==null;){var i=t.queue;i!==null&&(i.pending=null),t=t.next}pu=!1}Or=0,fn=Xt=xt=null,Gs=!1,tl=mu=0,Vs=null}function ht(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?xt.memoizedState=fn=t:fn=fn.next=t,fn}function _t(){if(Xt===null){var t=xt.alternate;t=t!==null?t.memoizedState:null}else t=Xt.next;var i=fn===null?xt.memoizedState:fn.next;if(i!==null)fn=i,Xt=t;else{if(t===null)throw xt.alternate===null?Error(r(467)):Error(r(310));Xt=t,t={memoizedState:Xt.memoizedState,baseState:Xt.baseState,baseQueue:Xt.baseQueue,queue:Xt.queue,next:null},fn===null?xt.memoizedState=fn=t:fn=fn.next=t}return fn}function Ln(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jt(t){var i=tl;return tl+=1,Vs===null&&(Vs=[]),t=yn(Vs,t,i),i=xt,(fn===null?i.memoizedState:fn.next)===null&&(i=i.alternate,ct.H=i===null||i.memoizedState===null?Cg:Rg),t}function Hn(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return jt(t);if(t.$$typeof===Q_)return;if(t.$$typeof===Lr)return oe(t)}throw Error(r(438,String(t)))}function ai(t){var i=null,l=xt.updateQueue;if(l!==null&&(i=l.memoCache),i==null){var f=xt.alternate;f!==null&&(f=f.updateQueue,f!==null&&(f=f.memoCache,f!=null&&(i={data:f.data.map(function(m){return m.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),l===null&&(l=Ln(),xt.updateQueue=l),l.memoCache=i,l=i.data[i.index],l===void 0)for(l=i.data[i.index]=Array(t),f=0;f<t;f++)l[f]=Z_;return i.index++,l}function Mn(t,i){return typeof i=="function"?i(t):i}function Ua(t){var i=_t();return $r(i,Xt,t)}function $r(t,i,l){var f=t.queue;if(f===null)throw Error(r(311));f.lastRenderedReducer=l;var m=t.baseQueue,v=f.pending;if(v!==null){if(m!==null){var P=m.next;m.next=v.next,v.next=P}i.baseQueue=m=v,f.pending=null}if(v=t.baseState,m===null)t.memoizedState=v;else{i=m.next;var Q=P=null,me=null,Ue=i,Oe=!1;do{var Ye=Ue.lane&-536870913;if(Ye!==Ue.lane?(Ct&Ye)===Ye:(Or&Ye)===Ye){var it=Ue.revertLane;if(it===0)me!==null&&(me=me.next={lane:0,revertLane:0,gesture:null,action:Ue.action,hasEagerState:Ue.hasEagerState,eagerState:Ue.eagerState,next:null}),Ye===Ga&&(Oe=!0);else if((Or&it)===it){Ue=Ue.next,it===Ga&&(Oe=!0);continue}else Ye={lane:0,revertLane:Ue.revertLane,gesture:null,action:Ue.action,hasEagerState:Ue.hasEagerState,eagerState:Ue.eagerState,next:null},me===null?(Q=me=Ye,P=v):me=me.next=Ye,xt.lanes|=it,ma|=it;Ye=Ue.action,Xa&&l(v,Ye),v=Ue.hasEagerState?Ue.eagerState:l(v,Ye)}else it={lane:Ye,revertLane:Ue.revertLane,gesture:Ue.gesture,action:Ue.action,hasEagerState:Ue.hasEagerState,eagerState:Ue.eagerState,next:null},me===null?(Q=me=it,P=v):me=me.next=it,xt.lanes|=Ye,ma|=Ye;Ue=Ue.next}while(Ue!==null&&Ue!==i);if(me===null?P=v:me.next=Q,!Ti(v,t.memoizedState)&&(dn=!0,Oe&&(l=Os,l!==null)))throw l;t.memoizedState=v,t.baseState=P,t.baseQueue=me,f.lastRenderedState=v}return m===null&&(f.lanes=0),[t.memoizedState,f.dispatch]}function ar(t){var i=_t(),l=i.queue;if(l===null)throw Error(r(311));l.lastRenderedReducer=t;var f=l.dispatch,m=l.pending,v=i.memoizedState;if(m!==null){l.pending=null;var P=m=m.next;do v=t(v,P.action),P=P.next;while(P!==m);Ti(v,i.memoizedState)||(dn=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),l.lastRenderedState=v}return[v,f]}function Cr(t,i,l){var f=xt,m=_t(),v=bt;if(v){if(l===void 0)throw Error(r(407));l=l()}else l=i();var P=!Ti((Xt||m).memoizedState,l);if(P&&(m.memoizedState=l,dn=!0),m=m.queue,Pr(ta.bind(null,f,m,t),[t]),t=m.getSnapshot!==i||P||fn!==null&&(fn.memoizedState.tag&1)!==0,Rr(t?9:8,{destroy:void 0},wo.bind(null,f,m,l,i),null),t){if(f.flags|=2048,Yt===null)throw Error(r(349));v||(Or&127)!==0||ea(f,i,l)}return l}function ea(t,i,l){t.flags|=16384,t={getSnapshot:i,value:l},i=xt.updateQueue,i===null?(i=Ln(),xt.updateQueue=i,i.stores=[t]):(l=i.stores,l===null?i.stores=[t]:l.push(t))}function wo(t,i,l,f){i.value=l,i.getSnapshot=f,hs(i)&&ps(t)}function ta(t,i,l){return l(function(){hs(i)&&ps(t)})}function hs(t){var i=t.getSnapshot;t=t.value;try{var l=i();return!Ti(t,l)}catch{return!0}}function ps(t){var i=_i(t,2);i!==null&&li(i,t,2)}function ms(t){var i=ht();if(typeof t=="function"){var l=t;if(t=l(),Xa){G(!0);try{l()}finally{G(!1)}}}return i.memoizedState=i.baseState=t,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mn,lastRenderedState:t},i}function Da(t,i,l,f){return t.baseState=l,$r(t,Xt,typeof f=="function"?f:Mn)}function Ao(t,i,l,f,m){if(Fl(t))throw Error(r(485));if(t=i.action,t!==null){var v={payload:m,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(P){v.listeners.push(P)}};ct.T!==null?l(!0):v.isTransition=!1,f(v),l=i.pending,l===null?(v.next=i.pending=v,Co(i,v)):(v.next=l.next,i.pending=l.next=v)}}function Co(t,i){var l=i.action,f=i.payload,m=t.state;if(i.isTransition){var v=ct.T,P={};P.types=v!==null?v.types:null,ct.T=P;try{var Q=l(m,f),me=ct.S;me!==null&&me(P,Q),si(t,i,Q)}catch(Ue){vs(t,i,Ue)}finally{v!==null&&P.types!==null&&(v.types=P.types),ct.T=v}}else try{v=l(m,f),si(t,i,v)}catch(Ue){vs(t,i,Ue)}}function si(t,i,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(f){gs(t,i,f)},function(f){return vs(t,i,f)}):gs(t,i,l)}function gs(t,i,l){i.status="fulfilled",i.value=l,Ro(i),t.state=l,i=t.pending,i!==null&&(l=i.next,l===i?t.pending=null:(l=l.next,i.next=l,Co(t,l)))}function vs(t,i,l){var f=t.pending;if(t.pending=null,f!==null){f=f.next;do i.status="rejected",i.reason=l,Ro(i),i=i.next;while(i!==f)}t.action=null}function Ro(t){t=t.listeners;for(var i=0;i<t.length;i++)(0,t[i])()}function _s(t,i){return i}function Po(t,i){if(bt){var l=Yt.formState;if(l!==null){e:{var f=xt;if(bt){if(Qt){var m=iS(Qt,Ni);if(m){Qt=fg(m),f=rS(m);break e}}Ge(f)}f=!1}f&&(i=l[0])}}l=ht(),l.memoizedState=l.baseState=i,f={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_s,lastRenderedState:i},l.queue=f,l=Tp.bind(null,xt,f),f.dispatch=l,f=ms(!1);var v=Mc.bind(null,xt,!1,f.queue);return f=ht(),m={state:i,dispatch:null,action:t,pending:null},f.queue=m,l=Ao.bind(null,xt,m,v,l),m.dispatch=l,f.memoizedState=t,[i,l,!1]}function Uo(t){var i=_t();return na(i,Xt,t)}function na(t,i,l){if(i=$r(t,i,_s)[0],t=Ua(Mn)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var f=jt(i)}catch(P){throw P===ks?fu:P}else f=i;i=_t();var m=i.queue,v=m.dispatch;return l!==i.memoizedState&&(xt.flags|=2048,Rr(9,{destroy:void 0},La.bind(null,m,l),null)),[f,v,t]}function La(t,i){t.action=i}function Hi(t){var i=_t(),l=Xt;if(l!==null)return na(i,l,t);_t(),i=i.memoizedState,l=_t();var f=l.queue.dispatch;return l.memoizedState=t,[i,f,!1]}function Rr(t,i,l,f){return t={tag:t,create:l,deps:f,inst:i,next:null},i=xt.updateQueue,i===null&&(i=Ln(),xt.updateQueue=i),l=i.lastEffect,l===null?i.lastEffect=t.next=t:(f=l.next,l.next=t,t.next=f,i.lastEffect=t),t}function xs(){return _t().memoizedState}function ia(t,i,l,f){var m=ht();xt.flags|=t,m.memoizedState=Rr(1|i,{destroy:void 0},l,f===void 0?null:f)}function sr(t,i,l,f){var m=_t();f=f===void 0?null:f;var v=m.memoizedState.inst;Xt!==null&&f!==null&&Zt(f,Xt.memoizedState.deps)?m.memoizedState=Rr(i,v,l,f):(xt.flags|=t,m.memoizedState=Rr(1|i,v,l,f))}function Do(t,i){ia(8390656,8,t,i)}function Pr(t,i){sr(2048,8,t,i)}function Lo(t){xt.flags|=4;var i=xt.updateQueue;if(i===null)i=Ln(),xt.updateQueue=i,i.events=[t];else{var l=i.events;l===null?i.events=[t]:l.push(t)}}function Wn(t){var i=_t().memoizedState;return Lo({ref:i,nextImpl:t}),function(){if((wt&2)!==0)throw Error(r(440));return i.impl.apply(void 0,arguments)}}function Il(t,i){return sr(4,2,t,i)}function Ia(t,i){return sr(4,4,t,i)}function Fa(t,i){if(typeof i=="function"){t=t();var l=i(t);return function(){typeof l=="function"?l():i(null)}}if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Io(t,i,l){l=l!=null?l.concat([t]):null,sr(4,4,Fa.bind(null,i,t),l)}function Fo(){}function In(t,i){var l=_t();i=i===void 0?null:i;var f=l.memoizedState;return i!==null&&Zt(i,f[1])?f[0]:(l.memoizedState=[t,i],t)}function oi(t,i){var l=_t();i=i===void 0?null:i;var f=l.memoizedState;if(i!==null&&Zt(i,f[1]))return f[0];if(f=t(),Xa){G(!0);try{t()}finally{G(!1)}}return l.memoizedState=[f,i],f}function En(t,i,l){return l===void 0||(Or&1073741824)!==0&&(Ct&261930)===0?t.memoizedState=i:(t.memoizedState=l,t=Tm(),xt.lanes|=t,ma|=t,l)}function Wi(t,i,l,f){return Ti(l,i)?l:ha.current!==null?(t=En(t,l,f),Ti(t,i)||(dn=!0),t):(Or&106)===0||(Or&1073741824)!==0&&(Ct&261930)===0?(dn=!0,t.memoizedState=l):(t=Tm(),xt.lanes|=t,ma|=t,i)}function No(t,i,l,f,m){var v=Ir();Tn(v!==0&&8>v?v:8);var P=ct.T,Q={};Q.types=P!==null?P.types:null,ct.T=Q,Mc(t,!1,i,l);try{var me=m(),Ue=ct.S;if(Ue!==null&&Ue(Q,me),me!==null&&typeof me=="object"&&typeof me.then=="function"){var Oe=nt(me,f);Oo(t,i,Oe,yi(t))}else Oo(t,i,f,yi(t))}catch(Ye){Oo(t,i,{then:function(){},status:"rejected",reason:Ye},yi())}finally{Tn(v),P!==null&&Q.types!==null&&(P.types=Q.types),ct.T=P}}function bp(t){var i=t.memoizedState;if(i!==null)return i;i={memoizedState:Rs,baseState:Rs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mn,lastRenderedState:Rs},next:null};var l={};return i.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mn,lastRenderedState:l},next:null},t.memoizedState=i,t=t.alternate,t!==null&&(t.memoizedState=i),i}function bc(){return oe(Fr)}function Mp(){return _t().memoizedState}function Ep(){return _t().memoizedState}function E_(t){for(var i=t.return;i!==null;){switch(i.tag){case 24:case 3:var l=yi();t=Qn(l);var f=ri(i,t,l);f!==null&&(li(f,i,l),Vi(f,i,l)),i={cache:we()},t.payload=i;return}i=i.return}}function T_(t,i,l){var f=yi();l={lane:f,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Fl(t)?wp(i,l):(l=nr(t,i,l,f),l!==null&&(li(l,t,f),Ap(l,i,f)))}function Tp(t,i,l){var f=yi();Oo(t,i,l,f)}function Oo(t,i,l,f){var m={lane:f,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(Fl(t))wp(i,m);else{var v=t.alternate;if(t.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var P=i.lastRenderedState,Q=v(P,l);if(m.hasEagerState=!0,m.eagerState=Q,Ti(Q,P))return Gi(t,i,m,0),Yt===null&&Ui(),!1}catch{}if(l=nr(t,i,m,f),l!==null)return li(l,t,f),Ap(l,i,f),!0}return!1}function Mc(t,i,l,f){if(f={lane:2,revertLane:Ce(),gesture:null,action:f,hasEagerState:!1,eagerState:null,next:null},Fl(t)){if(i)throw Error(r(479))}else i=nr(t,l,f,2),i!==null&&li(i,t,2)}function Fl(t){var i=t.alternate;return t===xt||i!==null&&i===xt}function wp(t,i){Gs=pu=!0;var l=t.pending;l===null?i.next=i:(i.next=l.next,l.next=i),t.pending=i}function Ap(t,i,l){if((l&4194048)!==0){var f=i.lanes;f&=t.pendingLanes,l|=f,i.lanes=l,X(t,l)}}function Ec(t,i,l,f){i=t.memoizedState,l=l(f,i),l=l==null?i:mf({},i,l),t.memoizedState=l,t.lanes===0&&(t.updateQueue.baseState=l)}function Cp(t,i,l,f,m,v,P){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(f,v,P):i.prototype&&i.prototype.isPureReactComponent?!kt(l,f)||!kt(m,v):!0}function Rp(t,i,l,f){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(l,f),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(l,f),i.state!==t&&Vf.enqueueReplaceState(i,i.state,null)}function Na(t,i){var l=i;if("ref"in i){l={};for(var f in i)f!=="ref"&&(l[f]=i[f])}if(t=t.defaultProps){l===i&&(l=mf({},l));for(var m in t)l[m]===void 0&&(l[m]=t[m])}return l}function Nl(t,i){try{var l=t.onUncaughtError;l(i.value,{componentStack:i.stack})}catch(f){setTimeout(function(){throw f})}}function Pp(t,i,l){try{var f=t.onCaughtError;f(l.value,{componentStack:l.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(m){setTimeout(function(){throw m})}}function Tc(t,i,l){return l=Qn(l),l.tag=3,l.payload={element:null},l.callback=function(){Nl(t,i)},l}function Up(t){return t=Qn(t),t.tag=3,t}function Dp(t,i,l,f){var m=l.type.getDerivedStateFromError;if(typeof m=="function"){var v=f.value;t.payload=function(){return m(v)},t.callback=function(){Pp(i,l,f)}}var P=l.stateNode;P!==null&&typeof P.componentDidCatch=="function"&&(t.callback=function(){Pp(i,l,f),typeof m!="function"&&(ga===null?ga=new Set([this]):ga.add(this));var Q=f.stack;this.componentDidCatch(f.value,{componentStack:Q!==null?Q:""})})}function w_(t,i,l,f,m){if(l.flags|=32768,f!==null&&typeof f=="object"&&typeof f.then=="function"){if(i=l.alternate,i!==null&&T(i,l,m,!0),l=Bn.current,l!==null){switch(l.tag){case 31:case 13:case 19:return $n===null?Kl():l.alternate===null&&ln===0&&(ln=3),l.flags&=-257,l.flags|=65536,l.lanes=m,f===du?l.flags|=16384:(i=l.updateQueue,i===null?l.updateQueue=new Set([f]):i.add(f),cf(t,f,m)),!1;case 22:return l.flags|=65536,f===du?l.flags|=16384:(i=l.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([f])},l.updateQueue=i):(l=i.retryQueue,l===null?i.retryQueue=new Set([f]):l.add(f)),cf(t,f,m)),!1}throw Error(r(435,l.tag))}return cf(t,f,m),Kl(),!1}if(bt)return i=Bn.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=m,f!==Ff&&(t=Error(r(422),{cause:f}),Ve(ie(t,l)))):(f!==Ff&&(i=Error(r(423),{cause:f}),Ve(ie(i,l))),t=t.current.alternate,t.flags|=65536,m&=-m,t.lanes|=m,f=ie(f,l),m=Tc(t.stateNode,f,m),C(t,m),ln!==4&&(ln=2)),!1;var v=Error(r(520),{cause:f});if(v=ie(v,l),rl===null?rl=[v]:rl.push(v),ln!==4&&(ln=2),i===null)return!0;f=ie(f,l),l=i;do{switch(l.tag){case 3:return l.flags|=65536,t=m&-m,l.lanes|=t,t=Tc(l.stateNode,f,t),C(l,t),!1;case 1:if(i=l.type,v=l.stateNode,(l.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(ga===null||!ga.has(v))))return l.flags|=65536,m&=-m,l.lanes|=m,m=Up(m),Dp(m,t,l,f),C(l,m),!1;break;case 22:if(l.memoizedState!==null)return l.flags|=65536,!1}l=l.return}while(l!==null);return!1}function _n(t,i,l,f){i.child=t===null?Ag(i,null,l,f):Wa(i,t.child,l,f)}function Lp(t,i,l,f,m){l=l.render;var v=i.ref;if("ref"in f){var P={};for(var Q in f)Q!=="ref"&&(P[Q]=f[Q])}else P=f;return de(i),f=rt(t,i,l,P,v,m),Q=vn(),t!==null&&!dn?(Dn(t,i,m),Ur(t,i,m)):(bt&&Q&&H(i),i.flags|=1,_n(t,i,f,m),i.child)}function Ip(t,i,l,f,m){if(t===null){var v=l.type;return typeof v=="function"&&!ff(v)&&v.defaultProps===void 0&&l.compare===null?(i.tag=15,i.type=v,Fp(t,i,v,f,m)):(t=Ql(l.type,null,f,i,i.mode,m),t.ref=i.ref,t.return=i,i.child=t)}if(v=t.child,!Dc(t,m)){var P=v.memoizedProps;if(l=l.compare,l=l!==null?l:kt,l(P,f)&&t.ref===i.ref)return Ur(t,i,m)}return i.flags|=1,t=Dr(v,f),t.ref=i.ref,t.return=i,i.child=t}function Fp(t,i,l,f,m){if(t!==null){var v=t.memoizedProps;if(kt(v,f)&&t.ref===i.ref)if(dn=!1,i.pendingProps=f=v,Dc(t,m))(t.flags&131072)!==0&&(dn=!0);else return i.lanes=t.lanes,Ur(t,i,m)}return wc(t,i,l,f,m)}function Np(t,i,l,f){var m=f.children,v=t!==null?t.memoizedState:null;if(t===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),f.mode==="hidden"){if((i.flags&128)!==0){if(v=v!==null?v.baseLanes|l:l,t!==null){for(f=i.child=t.child,m=0;f!==null;)m=m|f.lanes|f.childLanes,f=f.sibling;f=m&~v}else f=0,i.child=null;return Op(t,i,v,l,f)}if((l&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},t!==null&&st(i,v!==null?v.cachePool:null),v!==null?qe(i,v):Je(),dt(i);else return f=i.lanes=536870912,Op(t,i,v!==null?v.baseLanes|l:l,l,f)}else v!==null?(st(i,v.cachePool),qe(i,v),ut(),i.memoizedState=null):(t!==null&&st(i,null),Je(),ut());return _n(t,i,m,l),i.child}function ko(t,i){return t!==null&&t.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function Op(t,i,l,f,m){var v=tt();return v=v===null?null:{parent:cr?rn._currentValue:rn._currentValue2,pool:v},i.memoizedState={baseLanes:l,cachePool:v},t!==null&&st(i,null),Je(),dt(i),t!==null&&T(t,i,f,!0),i.childLanes=m,null}function Ol(t,i){return i=kl({mode:i.mode,children:i.children},t.mode),i.ref=t.ref,t.child=i,i.return=t,i}function kp(t,i,l){return Wa(i,t.child,null,l),t=Ol(i,i.pendingProps),t.flags|=2,et(i),i.memoizedState=null,t}function A_(t,i,l){var f=i.pendingProps,m=(i.flags&128)!==0;if(i.flags&=-129,t===null){if(bt){if(f.mode==="hidden")return t=Ol(i,f),i.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ko(null,t);if(at(i),(t=Qt)?(t=hS(t,Ni),t!==null&&(i.memoizedState={dehydrated:t,treeContext:ua!==null?{id:dr,overflow:hr}:null,retryLane:536870912,hydrationErrors:null},l=Gm(t),l.return=i,i.child=l,wn=i,Qt=null)):t=null,t===null)throw Ge(i);return i.lanes=536870912,null}return Ol(i,f)}var v=t.memoizedState;if(v!==null){var P=v.dehydrated;if(at(i),m)if(i.flags&256)i.flags&=-257,i=kp(t,i,l);else if(i.memoizedState!==null)i.child=t.child,i.flags|=128,i=null;else throw Error(r(558));else if(dn||T(t,i,l,!1),m=(l&t.childLanes)!==0,dn||m){if(ha.current===null){if(f=Yt,f!==null&&(P=z(f,l),P!==0&&P!==v.retryLane))throw v.retryLane=P,_i(t,P),li(f,t,P),Hf;Kl()}i=kp(t,i,l)}else t=v.treeContext,On&&(Qt=lS(P),wn=i,bt=!0,fa=null,Ni=!1,t!==null&&te(i,t)),i=Ol(i,f),i.flags|=134221824;return i}return t=Dr(t.child,{mode:f.mode,children:f.children}),t.ref=i.ref,i.child=t,t.return=i,t}function Ss(t,i){var l=i.ref;if(l===null)t!==null&&t.ref!==null&&(i.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(r(284));(t===null||t.ref!==l)&&(i.flags|=4194816)}}function wc(t,i,l,f,m){return de(i),l=rt(t,i,l,f,void 0,m),f=vn(),t!==null&&!dn?(Dn(t,i,m),Ur(t,i,m)):(bt&&f&&H(i),i.flags|=1,_n(t,i,l,m),i.child)}function Bp(t,i,l,f,m,v){return de(i),i.updateQueue=null,l=mt(i,f,l,m),cn(t),f=vn(),t!==null&&!dn?(Dn(t,i,v),Ur(t,i,v)):(bt&&f&&H(i),i.flags|=1,_n(t,i,l,v),i.child)}function zp(t,i,l,f,m){if(de(i),i.stateNode===null){var v=Ds,P=l.contextType;typeof P=="object"&&P!==null&&(v=oe(P)),v=new l(f,v),i.memoizedState=v.state!==null&&v.state!==void 0?v.state:null,v.updater=Vf,i.stateNode=v,v._reactInternals=i,v=i.stateNode,v.props=f,v.state=i.memoizedState,v.refs={},Pa(i),P=l.contextType,v.context=typeof P=="object"&&P!==null?oe(P):Ds,v.state=i.memoizedState,P=l.getDerivedStateFromProps,typeof P=="function"&&(Ec(i,l,P,f),v.state=i.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof v.getSnapshotBeforeUpdate=="function"||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(P=v.state,typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount(),P!==v.state&&Vf.enqueueReplaceState(v,v.state,null),ge(i,f,v,m),re(),v.state=i.memoizedState),typeof v.componentDidMount=="function"&&(i.flags|=4194308),f=!0}else if(t===null){v=i.stateNode;var Q=i.memoizedProps,me=Na(l,Q);v.props=me;var Ue=v.context,Oe=l.contextType;P=Ds,typeof Oe=="object"&&Oe!==null&&(P=oe(Oe));var Ye=l.getDerivedStateFromProps;Oe=typeof Ye=="function"||typeof v.getSnapshotBeforeUpdate=="function",Q=i.pendingProps!==Q,Oe||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(Q||Ue!==P)&&Rp(i,v,f,P),da=!1;var it=i.memoizedState;v.state=it,ge(i,f,v,m),re(),Ue=i.memoizedState,Q||it!==Ue||da?(typeof Ye=="function"&&(Ec(i,l,Ye,f),Ue=i.memoizedState),(me=da||Cp(i,l,me,f,it,Ue,P))?(Oe||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(i.flags|=4194308)):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=f,i.memoizedState=Ue),v.props=f,v.state=Ue,v.context=P,f=me):(typeof v.componentDidMount=="function"&&(i.flags|=4194308),f=!1)}else{v=i.stateNode,Jr(t,i),P=i.memoizedProps,Oe=Na(l,P),v.props=Oe,Ye=i.pendingProps,it=v.context,Ue=l.contextType,me=Ds,typeof Ue=="object"&&Ue!==null&&(me=oe(Ue)),Q=l.getDerivedStateFromProps,(Ue=typeof Q=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(P!==Ye||it!==me)&&Rp(i,v,f,me),da=!1,it=i.memoizedState,v.state=it,ge(i,f,v,m),re();var Mt=i.memoizedState;P!==Ye||it!==Mt||da||t!==null&&t.dependencies!==null&&q(t.dependencies)?(typeof Q=="function"&&(Ec(i,l,Q,f),Mt=i.memoizedState),(Oe=da||Cp(i,l,Oe,f,it,Mt,me)||t!==null&&t.dependencies!==null&&q(t.dependencies))?(Ue||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(f,Mt,me),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(f,Mt,me)),typeof v.componentDidUpdate=="function"&&(i.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof v.componentDidUpdate!="function"||P===t.memoizedProps&&it===t.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||P===t.memoizedProps&&it===t.memoizedState||(i.flags|=1024),i.memoizedProps=f,i.memoizedState=Mt),v.props=f,v.state=Mt,v.context=me,f=Oe):(typeof v.componentDidUpdate!="function"||P===t.memoizedProps&&it===t.memoizedState||(i.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||P===t.memoizedProps&&it===t.memoizedState||(i.flags|=1024),f=!1)}return v=f,Ss(t,i),f=(i.flags&128)!==0,v||f?(v=i.stateNode,l=f&&typeof l.getDerivedStateFromError!="function"?null:v.render(),i.flags|=1,t!==null&&f?(i.child=Wa(i,t.child,null,m),i.child=Wa(i,null,l,m)):_n(t,i,l,m),i.memoizedState=v.state,t=i.child):t=Ur(t,i,m),t}function Gp(t,i,l,f){return We(),i.flags|=256,_n(t,i,l,f),i.child}function Ac(t){return{baseLanes:t,cachePool:Wt()}}function Cc(t,i,l){return t=t!==null?t.childLanes&~l:0,i&&(t|=Ci),t}function Vp(t,i,l){var f=i.pendingProps,m=!1,v=(i.flags&128)!==0,P;if((P=v)||(P=t!==null&&t.memoizedState===null?!1:(zn.current&2)!==0),P&&(m=!0,i.flags&=-129),P=(i.flags&32)!==0,i.flags&=-33,t===null){if(bt){if(m?$e(i):ut(),(t=Qt)?(t=pS(t,Ni),t!==null&&(i.memoizedState={dehydrated:t,treeContext:ua!==null?{id:dr,overflow:hr}:null,retryLane:536870912,hydrationErrors:null},l=Gm(t),l.return=i,i.child=l,wn=i,Qt=null)):t=null,t===null)throw Ge(i);return Af(t)?i.lanes=32:i.lanes=536870912,null}return v=f.children,f=f.fallback,m?(ut(),m=i.mode,v=kl({mode:"hidden",children:v},m),f=Oa(f,m,l,null),v.return=i,f.return=i,v.sibling=f,i.child=v,f=i.child,f.memoizedState=Ac(l),f.childLanes=Cc(t,P,l),i.memoizedState=Wf,ko(null,f)):($e(i),Rc(i,v))}var Q=t.memoizedState;if(Q!==null){var me=Q.dehydrated;if(me!==null)return C_(t,i,v,P,f,me,Q,l)}return m?(ut(),m=f.fallback,v=i.mode,Q=t.child,me=Q.sibling,f=Dr(Q,{mode:"hidden",children:f.children}),f.subtreeFlags=Q.subtreeFlags&1206910976,me!==null?m=Dr(me,m):(m=Oa(m,v,l,null),m.flags|=2),m.return=i,f.return=i,f.sibling=m,i.child=f,ko(null,f),f=i.child,m=t.child.memoizedState,m===null?m=Ac(l):(v=m.cachePool,v!==null?(Q=cr?rn._currentValue:rn._currentValue2,v=v.parent!==Q?{parent:Q,pool:Q}:v):v=Wt(),m={baseLanes:m.baseLanes|l,cachePool:v}),f.memoizedState=m,f.childLanes=Cc(t,P,l),i.memoizedState=Wf,ko(t.child,f)):($e(i),l=t.child,t=l.sibling,l=Dr(l,{mode:"visible",children:f.children}),l.return=i,l.sibling=null,t!==null&&(P=i.deletions,P===null?(i.deletions=[t],i.flags|=16):P.push(t)),i.child=l,i.memoizedState=null,l)}function Rc(t,i){return i=kl({mode:"visible",children:i},t.mode),i.return=t,t.child=i}function kl(t,i){return t=n(22,t,null,i),t.lanes=0,t}function Bl(t,i,l){return Wa(i,t.child,null,l),t=Rc(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function C_(t,i,l,f,m,v,P,Q){if(l)return i.flags&256?($e(i),i.flags&=-257,Bl(t,i,Q)):i.memoizedState!==null?(ut(),i.child=t.child,i.flags|=128,null):(ut(),v=m.fallback,P=i.mode,m=kl({mode:"visible",children:m.children},P),v=Oa(v,P,Q,null),v.flags|=2,m.return=i,v.return=i,m.sibling=v,i.child=m,Wa(i,t.child,null,Q),m=i.child,m.memoizedState=Ac(Q),m.childLanes=Cc(t,f,Q),i.memoizedState=Wf,ko(null,m));if($e(i),Af(v))return f=tS(v).digest,f!==""&&(m=Error(r(419)),m.stack="",m.digest=f,Ve({value:m,source:null,stack:null})),Bl(t,i,Q);if(dn||T(t,i,Q,!1),f=(Q&t.childLanes)!==0,dn||f){if(ha.current!==null)return Bl(t,i,Q);if(f=Yt,f!==null&&(m=z(f,Q),m!==0&&m!==P.retryLane))throw P.retryLane=m,_i(t,m),li(f,t,m),Hf;return wf(v)||Kl(),Bl(t,i,Q)}return wf(v)?(i.flags|=192,i.child=t.child,null):(t=P.treeContext,On&&(Qt=uS(v),wn=i,bt=!0,fa=null,Ni=!1,t!==null&&te(i,t)),i=Rc(i,m.children),i.flags|=134221824,i)}function Hp(t,i,l){t.lanes|=i;var f=t.alternate;f!==null&&(f.lanes|=i),De(t.return,i,l)}function Wp(t){for(var i=null;t!==null;){var l=t.alternate;l!==null&&zt(l)===null&&(i=t),t=t.sibling}return i}function zl(t,i,l,f,m,v){var P=t.memoizedState;P===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:f,tail:l,tailMode:m,treeForkCount:v}:(P.isBackwards=i,P.rendering=null,P.renderingStartTime=0,P.last=f,P.tail=l,P.tailMode=m,P.treeForkCount=v)}function Pc(t){var i=t.child;for(t.child=null;i!==null;){var l=i.sibling;i.sibling=t.child,t.child=i,i=l}}function Uc(t,i,l){var f=i.pendingProps,m=f.revealOrder,v=f.tail;f=f.children;var P=zn.current;if(i.flags&128)return Et(i,P),null;var Q=(P&2)!==0;if(Q?(P=P&1|2,i.flags|=128):P&=1,Et(i,P),m==="backwards"&&t!==null?(Pc(t),_n(t,i,f,l),Pc(t)):_n(t,i,f,l),f=bt?Zo:0,!Q&&t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Hp(t,l,i);else if(t.tag===19)Hp(t,l,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(m){case"backwards":l=Wp(i.child),l===null?(m=i.child,i.child=null):(m=l.sibling,l.sibling=null,Pc(i)),zl(i,!0,m,null,v,f);break;case"unstable_legacy-backwards":for(l=null,m=i.child,i.child=null;m!==null;){if(t=m.alternate,t!==null&&zt(t)===null){i.child=m;break}t=m.sibling,m.sibling=l,l=m,m=t}zl(i,!0,l,null,v,f);break;case"together":zl(i,!1,null,null,void 0,f);break;case"independent":i.memoizedState=null;break;default:l=Wp(i.child),l===null?(m=i.child,i.child=null):(m=l.sibling,l.sibling=null),zl(i,!1,m,l,v,f)}return i.child}function Xp(t,i,l){var f=i.pendingProps;return Ie(i,i.type,f.value),_n(t,i,f.children,l),i.child}function Ur(t,i,l){if(t!==null&&(i.dependencies=t.dependencies),ma|=i.lanes,(l&i.childLanes)===0)if(t!==null){if(T(t,i,l,!1),(l&i.childLanes)===0)return null}else return null;if(t!==null&&i.child!==t.child)throw Error(r(153));if(i.child!==null){for(t=i.child,l=Dr(t,t.pendingProps),i.child=l,l.return=i;t.sibling!==null;)t=t.sibling,l=l.sibling=Dr(t,t.pendingProps),l.return=i;l.sibling=null}return i.child}function Dc(t,i){return(t.lanes&i)!==0?!0:(t=t.dependencies,!!(t!==null&&q(t)))}function R_(t,i,l){switch(i.tag){case 3:_e(i,i.stateNode.containerInfo),Ie(i,rn,t.memoizedState.cache),We();break;case 27:case 5:ye(i);break;case 4:_e(i,i.stateNode.containerInfo);break;case 10:Ie(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,at(i),null;break;case 13:var f=i.memoizedState;if(f!==null){if(f.dehydrated!==null)return $e(i),i.flags|=128,null;f=T(t,i,l,!1);var m=i.child.childLanes;return f||(l&m)!==0?Vp(t,i,l):($e(i),t=Ur(t,i,l),t!==null?t.sibling:null)}$e(i);break;case 19:if(i.flags&128)return Uc(t,i,l);if(m=(t.flags&128)!==0,f=(l&i.childLanes)!==0,f||(T(t,i,l,!1),f=(l&i.childLanes)!==0),m){if(f)return Uc(t,i,l);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Et(i,zn.current),f)break;return null;case 22:return i.lanes=0,Np(t,i,l,i.pendingProps);case 24:Ie(i,rn,t.memoizedState.cache)}return Ur(t,i,l)}function jp(t,i,l){if(t!==null)if(t.memoizedProps!==i.pendingProps)dn=!0;else{if(!Dc(t,l)&&(i.flags&128)===0)return dn=!1,R_(t,i,l);dn=(t.flags&131072)!==0}else dn=!1,bt&&(i.flags&1048576)!==0&&Y(i,Zo,i.index);switch(i.lanes=0,i.tag){case 16:e:{var f=i.pendingProps;if(t=bn(i.elementType),i.type=t,typeof t=="function")ff(t)?(f=Na(t,f),i.tag=1,i=zp(null,i,t,f,l)):(i.tag=0,i=wc(null,i,t,f,l));else{if(t!=null){var m=t.$$typeof;if(m===vf){i.tag=11,i=Lp(null,i,t,f,l);break e}else if(m===Sf){i.tag=14,i=Ip(null,i,t,f,l);break e}else if(m===Lr){i.tag=10,i.type=t,i=Xp(null,i,l);break e}}throw i=_(t)||t,Error(r(306,i,""))}}return i;case 0:return wc(t,i,i.type,i.pendingProps,l);case 1:return f=i.type,m=Na(f,i.pendingProps),zp(t,i,f,m,l);case 3:e:{if(_e(i,i.stateNode.containerInfo),t===null)throw Error(r(387));var v=i.pendingProps;m=i.memoizedState,f=m.element,Jr(t,i),ge(i,v,null,l);var P=i.memoizedState;if(v=P.cache,Ie(i,rn,v),v!==m.cache&&N(i,[rn],l,!0),re(),v=P.element,On&&m.isDehydrated)if(m={element:v,isDehydrated:!1,cache:P.cache},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){i=Gp(t,i,v,l);break e}else if(v!==f){f=ie(Error(r(424)),i),Ve(f),i=Gp(t,i,v,l);break e}else for(On&&(Qt=oS(i.stateNode.containerInfo),wn=i,bt=!0,fa=null,Ni=!0),l=Ag(i,null,v,l),i.child=l;l;)l.flags=l.flags&-3|134221824,l=l.sibling;else{if(We(),v===f){i=Ur(t,i,l);break e}_n(t,i,v,l)}i=i.child}return i;case 26:if(Li)return Ss(t,i),t===null?(l=pg(i.type,null,i.pendingProps,null))?i.memoizedState=l:bt||(i.stateNode=vg(i.type,i.pendingProps,ca.current,i)):i.memoizedState=pg(i.type,t.memoizedProps,i.pendingProps,t.memoizedState),null;case 27:if(nn)return ye(i),t===null&&nn&&bt&&(f=i.stateNode=xg(i.type,i.pendingProps,ca.current,kn.current,!1),wn=i,Ni=!0,Qt=cS(i.type,f,Qt)),_n(t,i,i.pendingProps.children,l),Ss(t,i),t===null&&(i.flags|=4194304),i.child;case 5:return t===null&&bt&&(US(i.type,i.pendingProps,kn.current),(m=f=Qt)&&(f=fS(f,i.type,i.pendingProps,Ni),f!==null?(i.stateNode=f,wn=i,Qt=sS(f),Ni=!1,m=!0):m=!1),m||Ge(i)),ye(i),m=i.type,v=i.pendingProps,P=t!==null?t.memoizedProps:null,f=v.children,eu(m,v)?f=null:P!==null&&eu(m,P)&&(i.flags|=32),i.memoizedState!==null&&(m=rt(t,i,Jn,null,null,l),cr?Fr._currentValue=m:Fr._currentValue2=m),Ss(t,i),_n(t,i,f,l),i.child;case 6:return t===null&&bt&&(DS(i.pendingProps,kn.current),(t=l=Qt)&&(l=dS(l,i.pendingProps,Ni),l!==null?(i.stateNode=l,wn=i,Qt=null,t=!0):t=!1),t||Ge(i)),null;case 13:return Vp(t,i,l);case 4:return _e(i,i.stateNode.containerInfo),f=i.pendingProps,t===null?i.child=Wa(i,null,f,l):_n(t,i,f,l),i.child;case 11:return Lp(t,i,i.type,i.pendingProps,l);case 7:return f=i.pendingProps,Ss(t,i),_n(t,i,f,l),i.child;case 8:return _n(t,i,i.pendingProps.children,l),i.child;case 12:return _n(t,i,i.pendingProps.children,l),i.child;case 10:return Xp(t,i,l);case 9:return m=i.type._context,f=i.pendingProps.children,de(i),m=oe(m),f=f(m),i.flags|=1,_n(t,i,f,l),i.child;case 14:return Ip(t,i,i.type,i.pendingProps,l);case 15:return Fp(t,i,i.type,i.pendingProps,l);case 19:return Uc(t,i,l);case 31:return A_(t,i,l);case 22:return Np(t,i,l,i.pendingProps);case 24:return de(i),f=oe(rn),t===null?(m=tt(),m===null&&(m=Yt,v=we(),m.pooledCache=v,v.refCount++,v!==null&&(m.pooledCacheLanes|=l),m=v),i.memoizedState={parent:f,cache:m},Pa(i),Ie(i,rn,m)):((t.lanes&l)!==0&&(Jr(t,i),ge(i,null,null,l),re()),m=t.memoizedState,v=i.memoizedState,m.parent!==f?(m={parent:f,cache:f},i.memoizedState=m,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=m),Ie(i,rn,f)):(f=v.cache,Ie(i,rn,f),f!==m.cache&&N(i,[rn],l,!0))),_n(t,i,i.pendingProps.children,l),i.child;case 30:return i.stateNode===null&&(i.stateNode={autoName:null,paired:null,clones:null,ref:null}),f=i.pendingProps,f.name!=null&&f.name!=="auto"?i.flags|=t===null?18882560:18874368:bt&&H(i),t!==null&&t.memoizedProps.name!==f.name?i.flags|=4194816:Ss(t,i),_n(t,i,f.children,l),i.child;case 29:throw i.pendingProps}throw Error(r(156,i.tag))}function Xi(t){t.flags|=4}function Gl(t){fr&&(t.flags|=8)}function Yp(t,i){if(t!==null&&t.child===i.child)return!1;if((i.flags&16)!==0)return!0;for(t=i.child;t!==null;){if((t.flags&8218)!==0||(t.subtreeFlags&8218)!==0)return!0;t=t.sibling}return!1}function Lc(t,i,l,f){if(tn)for(l=i.child;l!==null;){if(l.tag===5||l.tag===6)Mf(t,l.stateNode);else if(!(l.tag===4||nn&&l.tag===27)&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===i)break;for(;l.sibling===null;){if(l.return===null||l.return===i)return;l=l.return}l.sibling.return=l.return,l=l.sibling}else if(fr)for(var m=i.child;m!==null;){if(m.tag===5){var v=m.stateNode;l&&f&&(v=ug(v,m.type,m.memoizedProps)),Mf(t,v)}else if(m.tag===6)v=m.stateNode,l&&f&&(v=cg(v,m.memoizedProps)),Mf(t,v);else if(m.tag!==4){if(m.tag===22&&m.memoizedState!==null)v=m.child,v!==null&&(v.return=m),Lc(t,m,!0,!0);else if(m.child!==null){m.child.return=m,m=m.child;continue}}if(m===i)break;for(;m.sibling===null;){if(m.return===null||m.return===i)return;m=m.return}m.sibling.return=m.return,m=m.sibling}}function qp(t,i,l,f){var m=!1;if(fr)for(var v=i.child;v!==null;){if(v.tag===5){var P=v.stateNode;l&&f&&(P=ug(P,v.type,v.memoizedProps)),og(t,P)}else if(v.tag===6)P=v.stateNode,l&&f&&(P=cg(P,v.memoizedProps)),og(t,P);else if(v.tag!==4){if(v.tag===22&&v.memoizedState!==null)m=v.child,m!==null&&(m.return=v),qp(t,v,!0,!0),m=!0;else if(v.child!==null){v.child.return=v,v=v.child;continue}}if(v===i)break;for(;v.sibling===null;){if(v.return===null||v.return===i)return m;v=v.return}v.sibling.return=v.return,v=v.sibling}return m}function Kp(t,i){if(fr&&Yp(t,i)){t=i.stateNode;var l=t.containerInfo,f=sg();qp(f,i,!1,!1),t.pendingChildren=f,Xi(i),eS(l,f)}}function Ic(t,i,l,f){if(tn)t.memoizedProps!==f&&Xi(i);else if(fr){var m=t.stateNode,v=t.memoizedProps;if((t=Yp(t,i))||v!==f){var P=kn.current;v=$x(m,l,v,f,!t,null),v===m?i.stateNode=m:(Gl(i),Jm(v,l,f,P)&&Xi(i),i.stateNode=v,t&&Lc(v,i,!1,!1))}else i.stateNode=m}}function Fc(t,i,l,f,m){if((t.mode&32)!==0&&(l===null?hx(i,f):px(i,l,f))){if(t.flags|=16777216,(m&335544128)===m||Ef(i,f))if(eg(t.stateNode,i,f))t.flags|=8192;else if(Pm())t.flags|=8192;else throw Ha=du,Bf}else t.flags&=-16777217}function Zp(t,i){if(FS(i)){if(t.flags|=16777216,!_g(i))if(Pm())t.flags|=8192;else throw Ha=du,Bf}else t.flags&=-16777217}function Vl(t,i){i!==null&&(t.flags|=4),t.flags&16384&&(i=t.tag!==22?L():536870912,t.lanes|=i,Ws|=i)}function Bo(t,i){if(!bt)switch(t.tailMode){case"visible":break;case"collapsed":for(var l=t.tail,f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:f.sibling=null;break;default:for(i=t.tail,l=null;i!==null;)i.alternate!==null&&(l=i),i=i.sibling;l===null?t.tail=null:l.sibling=null}}function qt(t){var i=t.alternate!==null&&t.alternate.child===t.child,l=0,f=0;if(i)for(var m=t.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags&1206910976,f|=m.flags&1206910976,m.return=t,m=m.sibling;else for(m=t.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags,f|=m.flags,m.return=t,m=m.sibling;return t.subtreeFlags|=f,t.childLanes=l,i}function P_(t,i,l){var f=i.pendingProps;switch(K(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qt(i),null;case 1:return qt(i),null;case 3:return l=i.stateNode,f=null,t!==null&&(f=t.memoizedState.cache),i.memoizedState.cache!==f&&(i.flags|=2048),xe(rn),Se(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(Le(i)?Xi(i):t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,B())),Kp(t,i),qt(i),null;case 26:if(Li){var m=i.type,v=i.memoizedState;return t===null?(Xi(i),v!==null?(qt(i),Zp(i,v)):(qt(i),Fc(i,m,null,f,l))):v?v!==t.memoizedState?(Xi(i),qt(i),Zp(i,v)):(qt(i),i.flags&=-16777217):(v=t.memoizedProps,tn?v!==f&&Xi(i):Ic(t,i,m,f),qt(i),Fc(i,m,v,f,l)),null}case 27:if(nn){if(be(i),l=ca.current,m=i.type,t!==null&&i.stateNode!=null)tn?t.memoizedProps!==f&&Xi(i):Ic(t,i,m,f);else{if(!f){if(i.stateNode===null)throw Error(r(166));return qt(i),i.subtreeFlags&=-33554433,null}t=kn.current,Le(i)?je(i,t):(t=xg(m,f,l,t,!0),i.stateNode=t,Xi(i))}return qt(i),i.subtreeFlags&=-33554433,null}case 5:if(be(i),m=i.type,t!==null&&i.stateNode!=null)Ic(t,i,m,f);else{if(!f){if(i.stateNode===null)throw Error(r(166));return qt(i),i.subtreeFlags&=-33554433,null}if(v=kn.current,Le(i))je(i,v),TS(i.stateNode,m,f,v)&&(i.flags|=64);else{var P=ax(m,f,ca.current,v,i);Gl(i),Lc(P,i,!1,!1),i.stateNode=P,Jm(P,m,f,v)&&Xi(i)}}return qt(i),i.subtreeFlags&=-33554433,Fc(i,i.type,t===null?null:t.memoizedProps,i.pendingProps,l),null;case 6:if(t&&i.stateNode!=null)l=t.memoizedProps,tn?l!==f&&Xi(i):fr&&(l!==f?(t=ca.current,l=kn.current,Gl(i),i.stateNode=$m(f,t,l,i)):i.stateNode=t.stateNode);else{if(typeof f!="string"&&i.stateNode===null)throw Error(r(166));if(t=ca.current,l=kn.current,Le(i)){if(!On)throw Error(r(176));if(t=i.stateNode,l=i.memoizedProps,f=null,m=wn,m!==null)switch(m.tag){case 27:case 5:f=m.memoizedProps}gS(t,l,i,f)||Ge(i,!0)}else Gl(i),i.stateNode=$m(f,t,l,i)}return qt(i),null;case 31:if(l=i.memoizedState,t===null||t.memoizedState!==null){if(f=Le(i),l!==null){if(t===null){if(!f)throw Error(r(318));if(!On)throw Error(r(556));if(t=i.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));vS(t,i)}else We(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;qt(i),t=!1}else l=B(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),t=!0;if(!t)return i.flags&256?(et(i),i):(et(i),null);if((i.flags&128)!==0)throw Error(r(558))}return qt(i),null;case 13:if(f=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(m=Le(i),f!==null&&f.dehydrated!==null){if(t===null){if(!m)throw Error(r(318));if(!On)throw Error(r(344));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(r(317));_S(m,i)}else We(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;qt(i),m=!1}else m=B(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=m),m=!0;if(!m)return i.flags&256?(et(i),i):(et(i),null)}return et(i),(i.flags&128)!==0?(i.lanes=l,i):(l=f!==null,t=t!==null&&t.memoizedState!==null,l&&(f=i.child,m=null,f.alternate!==null&&f.alternate.memoizedState!==null&&f.alternate.memoizedState.cachePool!==null&&(m=f.alternate.memoizedState.cachePool.pool),v=null,f.memoizedState!==null&&f.memoizedState.cachePool!==null&&(v=f.memoizedState.cachePool.pool),v!==m&&(f.flags|=2048)),l!==t&&l&&(i.child.flags|=8192),Vl(i,i.updateQueue),qt(i),null);case 4:return Se(),Kp(t,i),t===null&&ux(i.stateNode.containerInfo),i.flags|=67108864,qt(i),null;case 10:return xe(i.type),qt(i),null;case 19:if(Bt(i),f=i.memoizedState,f===null)return qt(i),null;if(m=(i.flags&128)!==0,v=f.rendering,v===null)if(m)Bo(f,!1);else{if(ln!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(v=zt(t),v!==null){for(i.flags|=128,Bo(f,!1),t=v.updateQueue,i.updateQueue=t,Vl(i,t),i.subtreeFlags=0,t=l,l=i.child;l!==null;)zm(l,t),l=l.sibling;return Et(i,zn.current&1|2),bt&&F(i,f.treeForkCount),i.child}t=t.sibling}f.tail!==null&&ui()>al&&(i.flags|=128,m=!0,Bo(f,!1),i.lanes=4194304)}else{if(!m)if(t=zt(v),t!==null){if(i.flags|=128,m=!0,t=t.updateQueue,i.updateQueue=t,Vl(i,t),Bo(f,!0),f.tail===null&&f.tailMode!=="collapsed"&&f.tailMode!=="visible"&&!v.alternate&&!bt)return qt(i),null}else 2*ui()-f.renderingStartTime>al&&l!==536870912&&(i.flags|=128,m=!0,Bo(f,!1),i.lanes=4194304);f.isBackwards?(v.sibling=i.child,i.child=v):(t=f.last,t!==null?t.sibling=v:i.child=v,f.last=v)}if(f.tail!==null){t=f.tail;e:{for(l=t;l!==null;){if(l.alternate!==null){l=!1;break e}l=l.sibling}l=!0}return f.rendering=t,f.tail=t.sibling,f.renderingStartTime=ui(),t.sibling=null,v=zn.current,v=m?v&1|2:v&1,f.tailMode==="visible"||f.tailMode==="collapsed"||!l||bt?Et(i,v):(l=v,b(Bn,i),b(zn,l),$n===null&&($n=i)),bt&&F(i,f.treeForkCount),t}return qt(i),null;case 22:case 23:return et(i),Xe(),f=i.memoizedState!==null,t!==null?t.memoizedState!==null!==f&&(i.flags|=8192):f&&(i.flags|=8192),f?(l&536870912)!==0&&(i.flags&128)===0&&(qt(i),i.subtreeFlags&6&&(i.flags|=8192)):qt(i),l=i.updateQueue,l!==null&&Vl(i,l.retryQueue),l=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),f=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(f=i.memoizedState.cachePool.pool),f!==l&&(i.flags|=2048),t!==null&&x(Va),null;case 24:return l=null,t!==null&&(l=t.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),xe(rn),qt(i),null;case 25:return null;case 30:return i.flags|=33554432,qt(i),null}throw Error(r(156,i.tag))}function U_(t,i){switch(K(i),i.tag){case 1:return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return xe(rn),Se(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 26:case 27:case 5:return be(i),null;case 31:if(i.memoizedState!==null){if(et(i),i.alternate===null)throw Error(r(340));We()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 13:if(et(i),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(r(340));We()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Bt(i),t=i.flags,t&65536?(i.flags=t&-65537|128,t=i.memoizedState,t!==null&&(t.rendering=null,t.tail=null),i.flags|=4,i):null;case 4:return Se(),null;case 10:return xe(i.type),null;case 22:case 23:return et(i),Xe(),t!==null&&x(Va),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 24:return xe(rn),null;case 25:return null;default:return null}}function Qp(t,i){switch(K(i),i.tag){case 3:xe(rn),Se();break;case 26:case 27:case 5:be(i);break;case 4:Se();break;case 31:i.memoizedState!==null&&et(i);break;case 13:et(i);break;case 19:Bt(i);break;case 10:xe(i.type);break;case 22:case 23:et(i),Xe(),t!==null&&x(Va);break;case 24:xe(rn)}}function zo(t,i){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var m=f.next;l=m;do{if((l.tag&t)===t){f=void 0;var v=l.create,P=l.inst;f=v(),P.destroy=f}l=l.next}while(l!==m)}}catch(Q){Nt(i,i.return,Q)}}function ra(t,i,l){try{var f=i.updateQueue,m=f!==null?f.lastEffect:null;if(m!==null){var v=m.next;f=v;do{if((f.tag&t)===t){var P=f.inst,Q=P.destroy;if(Q!==void 0){P.destroy=void 0,m=i;var me=l,Ue=Q;try{Ue()}catch(Oe){Nt(m,me,Oe)}}}f=f.next}while(f!==v)}}catch(Oe){Nt(i,i.return,Oe)}}function Jp(t){var i=t.updateQueue;if(i!==null){var l=t.stateNode;try{ce(i,l)}catch(f){Nt(t,t.return,f)}}}function $p(t,i,l){l.props=Na(t.type,t.memoizedProps),l.state=t.memoizedState;try{l.componentWillUnmount()}catch(f){Nt(t,i,f)}}function or(t,i){try{var l=t.ref;if(l!==null){switch(t.tag){case 26:case 27:case 5:var f=jo(t.stateNode);break;case 30:var m=t.stateNode,v=Z(t.memoizedProps,m);(m.ref===null||m.ref.name!==v)&&(m.ref=rg(v)),f=m.ref;break;case 7:t.stateNode===null&&(t.stateNode=Zx(t)),f=t.stateNode;break;default:f=t.stateNode}typeof l=="function"?t.refCleanup=l(f):l.current=f}}catch(P){Nt(t,i,P)}}function Fn(t,i){var l=t.ref,f=t.refCleanup;if(l!==null)if(typeof f=="function")try{f()}catch(m){Nt(t,i,m)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(m){Nt(t,i,m)}else l.current=null}function em(){var t=jn;return jn=!1,t}function Go(t,i){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&i!==null)for(var l=0;l<i.length;l++)ag(t.stateNode,i[l])}function tm(t){for(var i=t.return;i!==null&&(Oc(i)&&ag(t.stateNode,i.stateNode),!Nc(i));)i=i.return}function Vo(t){for(var i=t.return;i!==null&&(Oc(i)&&Jx(t.stateNode,i.stateNode),!Nc(i));)i=i.return}function Nc(t){return t.tag===5||t.tag===3||(nn?t.tag===27:!1)}function Oc(t){return t&&t.tag===7&&t.stateNode!==null}function kc(t){var i=t.type,l=t.memoizedProps,f=t.stateNode;try{Px(f,i,l,t)}catch(m){Nt(t,t.return,m)}}function Bc(t,i,l){try{Ux(t.stateNode,t.type,l,i,t)}catch(f){Nt(t,t.return,f)}}function nm(t){return t.tag===5||t.tag===3||(Li?t.tag===26:!1)||(nn?t.tag===27&&Ps(t.type):!1)||t.tag===4}function zc(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||nm(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(nn&&t.tag===27&&Ps(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Gc(t,i,l,f){var m=t.tag;if(m===5||m===6)m=t.stateNode,i?Lx(l,m,i):Cx(l,m),Go(t,f),jn=!0;else if(m!==4&&(nn&&m===27&&(Go(t,f),f=null,Ps(t.type)&&(l=t.stateNode,i=null)),t=t.child,t!==null))for(Gc(t,i,l,f),t=t.sibling;t!==null;)Gc(t,i,l,f),t=t.sibling}function Hl(t,i,l,f){var m=t.tag;if(m===5||m===6)m=t.stateNode,i?Dx(l,m,i):Ax(l,m),Go(t,f),jn=!0;else if(m!==4&&(nn&&m===27&&(Go(t,f),f=null,Ps(t.type)&&(l=t.stateNode)),t=t.child,t!==null))for(Hl(t,i,l,f),t=t.sibling;t!==null;)Hl(t,i,l,f),t=t.sibling}function Vc(t,i){if(t.tag===5||nn&&t.tag===27)Go(t,i);else if(t.tag!==4&&(t=t.child,t!==null))for(Vc(t,i),t=t.sibling;t!==null;)Vc(t,i),t=t.sibling}function im(t,i,l){t=t.containerInfo;try{lg(t,l)}catch(f){Nt(i,i.return,f)}}function rm(t){var i=t.stateNode,l=t.memoizedProps;try{OS(t.type,l,i,t)}catch(f){Nt(t,t.return,f)}}function am(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(vu=!0)}function sm(){var t=pr;return pr=null,t}function ys(t,i,l,f,m){return ci=0,om(t.child,i,l,f,m)}function om(t,i,l,f,m){if(!tn)return!1;for(var v=!1;t!==null;){if(t.tag===5){var P=t.stateNode;if(f!==null){var Q=Tf(P);f.push(Q),tu(Q)&&(v=!0)}else v||tu(Tf(P))&&(v=!0);vu=!0,ig(P,ci===0?i:i+"_"+ci,l),ci++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&m||om(t.child,i,l,f,m)&&(v=!0));t=t.sibling}return v}function lr(t,i){if(tn)for(;t!==null;)t.tag===5?zx(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||lr(t.child,i)),t=t.sibling}function Wl(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Wl(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var i=t.memoizedProps;if(i.name==null||i.name==="auto")throw Error(r(544));var l=i.name;i=W(i.default,i.share),i!=="none"&&(ys(t,l,i,null,!1)||lr(t.child,!1))}t=t.sibling}}function Hc(t,i){if(t.tag===30){var l=t.stateNode,f=t.memoizedProps,m=Z(f,l),v=W(f.default,l.paired?f.share:f.enter);v!=="none"?ys(t,m,v,null,!1)?(Wl(t),l.paired||i||Es(t,f.onEnter)):lr(t.child,!1):Wl(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Hc(t,i),t=t.sibling;else Wl(t)}function Wc(t){if(wi!==null&&wi.size!==0){var i=wi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var l=t.memoizedProps,f=l.name;if(f!=null&&f!=="auto"){var m=i.get(f);if(m!==void 0){var v=W(l.default,l.share);if(v!=="none"&&(ys(t,f,v,null,!1)?(v=t.stateNode,m.paired=v,v.paired=m,Es(t,l.onShare)):lr(t.child,!1)),i.delete(f),i.size===0)break}}}Wc(t)}t=t.sibling}}}function Xc(t){if(t.tag===30){var i=t.memoizedProps,l=Z(i,t.stateNode),f=wi!==null?wi.get(l):void 0,m=W(i.default,f!==void 0?i.share:i.exit);m!=="none"&&(ys(t,l,m,null,!1)?f!==void 0?(m=t.stateNode,f.paired=m,m.paired=f,wi.delete(l),Es(t,i.onShare)):Es(t,i.onExit):lr(t.child,!1)),wi!==null&&Wc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Xc(t),t=t.sibling;else wi!==null&&Wc(t)}function lm(t){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,l=Z(i,t.stateNode);i=W(i.default,i.update),t.flags&=-5,i!=="none"&&ys(t,l,i,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&lm(t);t=t.sibling}}function jc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.stateNode;i.paired!==null&&(i.paired=null,lr(t.child,!1))}jc(t)}t=t.sibling}}function Xl(t){if(t.tag===30)t.stateNode.paired=null,lr(t.child,!1),jc(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Xl(t),t=t.sibling;else jc(t)}function um(t){for(t=t.child;t!==null;)t.tag===30?lr(t.child,!1):(t.subtreeFlags&33554432)!==0&&um(t),t=t.sibling}function Yc(t,i,l,f,m,v,P){if(!tn)return!1;for(var Q=!1;i!==null;){if(i.tag===5){var me=i.stateNode;if(v!==null&&ci<v.length){var Ue=v[ci],Oe=Tf(me);(tu(Ue)||tu(Oe))&&(Q=!0),(t.flags&4)===0&&Wx(Ue,Oe)&&(t.flags|=4),Xx(Ue,Oe)&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&ig(me,ci===0?l:l+"_"+ci,m),Q&&(t.flags&4)!==0||(pr===null&&(pr=[]),pr.push(me,ci===0?f:f+"_"+ci,i.memoizedProps)),ci++}else(i.tag!==22||i.memoizedState===null)&&(i.tag===30&&P?t.flags|=i.flags&32:Yc(t,i.child,l,f,m,v,P)&&(Q=!0));i=i.sibling}return Q}function cm(t,i){for(t=t.child;t!==null;){if(t.tag===30){var l=t.memoizedProps,f=t.stateNode,m=Z(l,f),v=W(l.default,l.update),P;P=t.memoizedState,t.memoizedState=null,f=t;var Q=t.child;ci=0,m=Yc(f,Q,m,m,v,P,!1),(t.flags&4)!==0&&m&&Es(t,l.onUpdate)}else(t.subtreeFlags&33554432)!==0&&cm(t);t=t.sibling}}function D_(t,i,l){for(ix(t.containerInfo),t=(l&335544064)===l,Cn=i,i=t?9270:1024;Cn!==null;){if(l=Cn,t){var f=l.deletions;if(f!==null)for(var m=0;m<f.length;m++)t&&Xc(f[m])}if(l.alternate===null&&(l.flags&2)!==0)t&&am(l),jl(t);else{if(l.tag===22){if(f=l.alternate,l.memoizedState!==null){f!==null&&f.memoizedState===null&&t&&Xc(f),jl(t);continue}else if(f!==null&&f.memoizedState!==null){t&&am(l),jl(t);continue}}f=l.child,(l.subtreeFlags&i)!==0&&f!==null?(f.return=l,Cn=f):(t&&lm(l),jl(t))}}wi=null}function jl(t){for(;Cn!==null;){var i=Cn,l=t,f=i.alternate,m=i.flags;switch(i.tag){case 0:case 11:case 15:break;case 1:if((m&1024)!==0&&f!==null){l=void 0,m=f.memoizedProps,f=f.memoizedState;var v=i.stateNode;try{var P=Na(i.type,m);l=v.getSnapshotBeforeUpdate(P,f),v.__reactInternalSnapshotBeforeUpdate=l}catch(Q){Nt(i,i.return,Q)}}break;case 3:(m&1024)!==0&&tn&&Kx(i.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:l&&f!==null&&(l=Z(f.memoizedProps,f.stateNode),m=i.memoizedProps,m=W(m.default,m.update),m!=="none"&&ys(f,l,m,f.memoizedState=[],!0));break;default:if((m&1024)!==0)throw Error(r(163))}if(f=i.sibling,f!==null){f.return=i.return,Cn=f;break}Cn=i.return}}function fm(t,i,l){var f=l.flags;switch(l.tag){case 0:case 11:case 15:ur(t,l),f&4&&zo(5,l);break;case 1:if(ur(t,l),f&4)if(t=l.stateNode,i===null)try{t.componentDidMount()}catch(P){Nt(l,l.return,P)}else{var m=Na(l.type,i.memoizedProps);i=i.memoizedState;try{t.componentDidUpdate(m,i,t.__reactInternalSnapshotBeforeUpdate)}catch(P){Nt(l,l.return,P)}}f&64&&Jp(l),f&512&&or(l,l.return);break;case 3:if(ur(t,l),f&64&&(f=l.updateQueue,f!==null)){if(t=null,l.child!==null)switch(l.child.tag){case 27:case 5:t=jo(l.child.stateNode);break;case 1:t=l.child.stateNode}try{ce(f,t)}catch(P){Nt(l,l.return,P)}}break;case 27:nn&&i===null&&f&4&&rm(l);case 26:case 5:if(ur(t,l),i===null){if(f&4)kc(l);else if(f&64){t=l.type,i=l.memoizedProps,m=l.stateNode;try{yS(m,t,i,l)}catch(P){Nt(l,l.return,P)}}}f&512&&or(l,l.return);break;case 12:ur(t,l);break;case 31:ur(t,l),f&4&&pm(t,l);break;case 13:ur(t,l),f&4&&mm(t,l),f&64&&(f=l.memoizedState,f!==null&&(f=f.dehydrated,f!==null&&(l=V_.bind(null,l),nS(f,l))));break;case 22:if(f=l.memoizedState!==null||An,!f){var v=i!==null&&i.memoizedState!==null||Gt;i=An,m=Gt,An=f,(Gt=v)&&!m?(f=nn?2:0,(l.subtreeFlags&8772)!==0&&(f|=1),ji(t,l,f)):ur(t,l),An=i,Gt=m}break;case 30:ur(t,l),f&512&&or(l,l.return);break;case 7:f&512&&or(l,l.return);default:ur(t,l)}}function qc(t,i){if(tn)for(t=t.child;t!==null;)dm(t,i),t=t.sibling}function dm(t,i){if(tn)switch(t.tag){case 5:case 26:try{var l=t.stateNode;i?Nx(l):kx(t.stateNode,t.memoizedProps)}catch(v){Nt(t,t.return,v)}Kc(t,i);break;case 6:try{var f=t.stateNode;i?Ox(f):Bx(f,t.memoizedProps),jn=!0}catch(v){Nt(t,t.return,v)}break;case 18:try{var m=t.stateNode;i?RS(m):PS(t.stateNode)}catch(v){Nt(t,t.return,v)}break;case 22:case 23:t.memoizedState===null&&qc(t,i);break;default:qc(t,i)}}function Kc(t,i){if(tn&&t.subtreeFlags&67108864)for(t=t.child;t!==null;){var l=t,f=i;if(tn)switch(l.tag){case 4:dm(l,f);break;case 22:l.memoizedState===null&&Kc(l,f);break;default:Kc(l,f)}t=t.sibling}}function hm(t){var i=t.alternate;i!==null&&(t.alternate=null,hm(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&dx(i)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Si(t,i,l){for(l=l.child;l!==null;)Zc(t,i,l),l=l.sibling}function Zc(t,i,l){if(Ei&&typeof Ei.onCommitFiberUnmount=="function")try{Ei.onCommitFiberUnmount(Ko,l)}catch{}switch(l.tag){case 26:if(Li){Gt||Fn(l,i),Si(t,i,l),l.memoizedState?gg(l.memoizedState):l.stateNode&&(Gt||Rf(l.stateNode));break}case 27:if(nn){Gt||Fn(l,i),Vo(l);var f=hn,m=fi;Ps(l.type)&&(hn=l.stateNode,fi=!1),Si(t,i,l),Sg(l.stateNode,l.type,l.memoizedProps),hn=f,fi=m;break}case 5:Gt||Fn(l,i),Vo(l);case 6:if(l.tag===6&&Vo(l),tn){if(f=hn,m=fi,hn=null,Si(t,i,l),hn=f,fi=m,hn!==null)if(fi)try{Fx(hn,l.stateNode),jn=!0}catch(v){Nt(l,i,v)}else try{Ix(hn,l.stateNode),jn=!0}catch(v){Nt(l,i,v)}}else Si(t,i,l);break;case 18:tn&&hn!==null&&(fi?CS(hn,l.stateNode):AS(hn,l.stateNode));break;case 4:tn?(f=hn,m=fi,hn=l.stateNode.containerInfo,fi=!0,Si(t,i,l),hn=f,fi=m):(fr&&im(l.stateNode,l,sg()),Si(t,i,l));break;case 0:case 11:case 14:case 15:ra(2,l,i),Gt||ra(4,l,i),Si(t,i,l);break;case 1:Gt||(Fn(l,i),f=l.stateNode,typeof f.componentWillUnmount=="function"&&$p(l,i,f)),Si(t,i,l);break;case 21:Si(t,i,l);break;case 22:Gt=(f=Gt)||l.memoizedState!==null,Si(t,i,l),Gt=f;break;case 30:Fn(l,i),Si(t,i,l);break;case 7:Gt||Fn(l,i),Si(t,i,l);break;default:Si(t,i,l)}}function pm(t,i){if(On&&i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{MS(t)}catch(l){Nt(i,i.return,l)}}}function mm(t,i){if(On&&i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ES(t)}catch(l){Nt(i,i.return,l)}}function L_(t){switch(t.tag){case 31:case 13:case 19:var i=t.stateNode;return i===null&&(i=t.stateNode=new Pg),i;case 22:return t=t.stateNode,i=t._retryCache,i===null&&(i=t._retryCache=new Pg),i;default:throw Error(r(435,t.tag))}}function Yl(t,i){var l=L_(t);i.forEach(function(f){if(!l.has(f)){l.add(f);var m=H_.bind(null,t,f);f.then(m,m)}})}function Nn(t,i,l){var f=i.deletions;if(f!==null)for(var m=0;m<f.length;m++){var v=f[m],P=t,Q=i;if(tn){var me=Q;e:for(;me!==null;){switch(me.tag){case 27:if(nn){if(Ps(me.type)){hn=me.stateNode,fi=!1;break e}break}case 5:hn=me.stateNode,fi=!1;break e;case 3:case 4:hn=me.stateNode.containerInfo,fi=!0;break e}me=me.return}if(hn===null)throw Error(r(160));Zc(P,Q,v),hn=null,fi=!1}else Zc(P,Q,v);P=v.alternate,P!==null&&(P.return=null),v.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)gm(i,t,l),i=i.sibling}function gm(t,i,l){var f=t.alternate,m=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(m&4&&(f=t.updateQueue,f=f!==null?f.events:null,f!==null))for(var v=0;v<f.length;v++){var P=f[v];P.ref.impl=P.nextImpl}Nn(i,t,l),Xn(t),m&4&&(ra(3,t,t.return),zo(3,t),ra(5,t,t.return));break;case 1:Nn(i,t,l),Xn(t),m&512&&(Gt||f===null||Fn(f,f.return)),m&64&&An&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(m=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=m===null?i:m.concat(i))));break;case 26:if(Li){v=Yi,Nn(i,t,l),Xn(t),m&512&&(Gt||f===null||Fn(f,f.return)),m&4&&(l=f!==null?f.memoizedState:null,m=t.memoizedState,f===null?m===null?t.stateNode===null?t.stateNode=An?vg(t.type,t.memoizedProps,i.containerInfo,t):LS(v,t.type,t.memoizedProps,t):An||Cf(v,t.type,t.stateNode):t.stateNode=mg(v,m,t.memoizedProps):l!==m?(l===null?(i=f.stateNode,i===null||Gt||Rf(i)):gg(l),m===null?An||Cf(v,t.type,t.stateNode):mg(v,m,t.memoizedProps)):m===null&&t.stateNode!==null&&Bc(t,t.memoizedProps,f.memoizedProps));break}case 27:if(nn){Nn(i,t,l),Xn(t),m&512&&(Gt||f===null||Fn(f,f.return)),f!==null&&m&4&&Bc(t,t.memoizedProps,f.memoizedProps);break}case 5:if(v=mr,mr=!1,Nn(i,t,l),mr=v,Xn(t),m&512&&(Gt||f===null||Fn(f,f.return)),tn){if(t.flags&32){i=t.stateNode;try{ng(i),jn=!0}catch(Oe){Nt(t,t.return,Oe)}}m&4&&t.stateNode!=null&&(i=t.memoizedProps,Bc(t,i,f!==null?f.memoizedProps:i)),m&1024&&(Xf=!0)}else fr&&t.alternate!==null&&(t.alternate.stateNode=t.stateNode);break;case 6:if(Nn(i,t,l),Xn(t),m&4&&tn){if(t.stateNode===null)throw Error(r(162));i=t.memoizedProps,m=f!==null?f.memoizedProps:i,l=t.stateNode;try{Rx(l,m,i),jn=!0}catch(Oe){Nt(t,t.return,Oe)}}break;case 3:if(jn=!1,Li?(IS(),v=Yi,Yi=nu(i.containerInfo),Nn(i,t,l),Yi=v):Nn(i,t,l),Xn(t),m&4){if(tn&&On&&f!==null&&f.memoizedState.isDehydrated)try{bS(i.containerInfo)}catch(Oe){Nt(t,t.return,Oe)}if(fr){m=i.containerInfo,i=i.pendingChildren;try{lg(m,i),jn=!0}catch(Oe){Nt(t,t.return,Oe)}}}Xf&&(Xf=!1,vm(t)),jn=!1;break;case 4:f=mr,mr=An,v=em(),Li?(P=Yi,Yi=nu(t.stateNode.containerInfo),Nn(i,t,l),Xn(t),Yi=P):(Nn(i,t,l),Xn(t)),jn&&nl&&(_u=!0),jn=v,mr=f,m&4&&fr&&im(t.stateNode,t,t.stateNode.pendingChildren);break;case 12:Nn(i,t,l),Xn(t);break;case 31:Nn(i,t,l),Xn(t),m&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Yl(t,i)));break;case 13:Nn(i,t,l),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(f!==null&&f.memoizedState!==null)&&(Eu=ui()),m&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Yl(t,i)));break;case 22:v=t.memoizedState!==null,P=f!==null&&f.memoizedState!==null;var Q=An,me=Gt,Ue=mr;An=Q||v,mr=Ue||v,Gt=me||P,Nn(i,t,l),Gt=me,mr=Ue,An=Q,Xn(t),m&8192&&(i=t.stateNode,i._visibility=v?i._visibility&-2:i._visibility|1,!v||f===null||P||An||Gt||(i=nn?2:0,l=P||Gt,f=An,P=Gt,An=v||An,Gt=l,aa(t,i),An=f,Gt=P),tn&&(v||!mr)&&qc(t,v)),m&4&&(i=t.updateQueue,i!==null&&(m=i.retryQueue,m!==null&&(i.retryQueue=null,Yl(t,m))));break;case 19:Nn(i,t,l),Xn(t),m&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Yl(t,i)));break;case 30:m&512&&(Gt||f===null||Fn(f,f.return)),m=em(),v=nl,P=(l&335544064)===l,Q=t.memoizedProps,nl=P&&W(Q.default,Q.update)!=="none",Nn(i,t,l),Xn(t),P&&f!==null&&jn&&(t.flags|=4),nl=v,jn=m;break;case 21:break;case 7:m&512&&(Gt||f===null||Fn(f,f.return)),f&&f.stateNode!==null&&Qx(t,f.stateNode);default:Nn(i,t,l),Xn(t)}}function Xn(t){var i=t.flags;if(i&2){try{for(var l,f=t.return;f!==null;){if(nm(f)){l=f;break}f=f.return}f=null;for(var m=t.return;m!==null;){if(Oc(m)){var v=m.stateNode;f===null?f=[v]:f.push(v)}if(Nc(m))break;m=m.return}var P=f;if(tn){if(l==null)throw Error(r(160));switch(l.tag){case 27:if(nn){var Q=l.stateNode,me=zc(t);Hl(t,me,Q,P);break}case 5:var Ue=l.stateNode;l.flags&32&&(ng(Ue),l.flags&=-33);var Oe=zc(t);Hl(t,Oe,Ue,P);break;case 3:case 4:var Ye=l.stateNode.containerInfo,it=zc(t);Gc(t,it,Ye,P);break;default:throw Error(r(161))}}else Vc(t,P)}catch(Mt){Nt(t,t.return,Mt)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function vm(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var i=t;vm(i),i.tag===5&&i.flags&1024&&_x(i.stateNode),t=t.sibling}}function bs(t,i){if(i.subtreeFlags&9270)for(i=i.child;i!==null;)_m(i,t),i=i.sibling;else cm(i)}function _m(t,i){var l=t.alternate;if(l===null)Hc(t,!1);else switch(t.tag){case 3:if(jf=gr=!1,sm(),bs(i,t),!gr&&!_u){if(t=pr,t!==null)for(var f=0;f<t.length;f+=3)Gx(t[f],t[f+1],t[f+2]);Vx(i.containerInfo),jf=!0}pr=null;break;case 5:bs(i,t);break;case 4:f=gr,gr=!1,bs(i,t),gr&&(_u=!0),gr=f;break;case 22:t.memoizedState===null&&(l.memoizedState!==null?Hc(t,!1):bs(i,t));break;case 30:f=gr;var m=sm();gr=!1,bs(i,t),gr&&(t.flags|=4);var v=t.memoizedProps,P=t.stateNode;i=Z(v,P),P=Z(l.memoizedProps,P);var Q=W(v.default,v.update);Q==="none"?l=!1:(v=l.memoizedState,l.memoizedState=null,l=t.child,ci=0,l=Yc(t,l,i,P,Q,v,!0),ci!==(v===null?0:v.length)&&(t.flags|=32)),(t.flags&4)!==0&&l?(Es(t,t.memoizedProps.onUpdate),pr=m):m!==null&&(m.push.apply(m,pr),pr=m),gr=(t.flags&32)!==0?!0:f;break;default:bs(i,t)}}function ur(t,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)fm(t,i.alternate,i),i=i.sibling}function aa(t,i){for(t=t.child;t!==null;){var l=t,f=i;switch(l.tag){case 0:case 11:case 14:case 15:ra(4,l,l.return),aa(l,f);break;case 1:Fn(l,l.return);var m=l.stateNode;typeof m.componentWillUnmount=="function"&&$p(l,l.return,m),aa(l,f);break;case 27:nn&&(f&2)!==0&&Sg(l.stateNode,l.type,l.memoizedProps);case 5:Fn(l,l.return),l.tag!==5&&l.tag!==27||Vo(l),aa(l,f);break;case 6:Vo(l);break;case 26:Fn(l,l.return),Li&&(m=l.stateNode,l.memoizedState!==null||m===null||Gt||Rf(m)),aa(l,f);break;case 22:l.memoizedState===null&&aa(l,f);break;case 30:Fn(l,l.return),aa(l,f);break;case 7:Fn(l,l.return);default:aa(l,f)}t=t.sibling}}function ji(t,i,l){for(l=(i.subtreeFlags&8772)!==0?l:l&-2,i=i.child;i!==null;){var f=i.alternate,m=t,v=i,P=v.flags,Q=(l&1)!==0;switch(v.tag){case 0:case 11:case 15:ji(m,v,l),zo(4,v);break;case 1:if(ji(m,v,l),f=v,m=f.stateNode,typeof m.componentDidMount=="function")try{m.componentDidMount()}catch(Oe){Nt(f,f.return,Oe)}if(f=v,m=f.updateQueue,m!==null){var me=f.stateNode;try{var Ue=m.shared.hiddenCallbacks;if(Ue!==null)for(m.shared.hiddenCallbacks=null,m=0;m<Ue.length;m++)fe(Ue[m],me)}catch(Oe){Nt(f,f.return,Oe)}}Q&&P&64&&Jp(v),or(v,v.return);break;case 27:nn&&(l&2)!==0&&rm(v);case 5:v.tag!==5&&v.tag!==27||tm(v),ji(m,v,l),Q&&f===null&&P&4&&kc(v),or(v,v.return);break;case 6:tm(v);break;case 26:Li&&(me=v.stateNode,v.memoizedState!==null||me===null||An||Cf(nu(me.ownerDocument),v.type,me)),ji(m,v,l),Q&&f===null&&P&4&&kc(v),or(v,v.return);break;case 12:ji(m,v,l);break;case 31:ji(m,v,l),Q&&P&4&&pm(m,v);break;case 13:ji(m,v,l),Q&&P&4&&mm(m,v);break;case 22:v.memoizedState===null&&ji(m,v,l),or(v,v.return);break;case 30:ji(m,v,l),or(v,v.return);break;case 7:or(v,v.return);default:ji(m,v,l)}i=i.sibling}}function Qc(t,i){var l=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),t=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(t=i.memoizedState.cachePool.pool),t!==l&&(t!=null&&t.refCount++,l!=null&&ze(l))}function Jc(t,i){t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&ze(t))}function Di(t,i,l,f){var m=(l&335544064)===l;if(i.subtreeFlags&(m?10262:10256))for(i=i.child;i!==null;)xm(t,i,l,f),i=i.sibling;else m&&um(i)}function xm(t,i,l,f){var m=(l&335544064)===l;m&&i.alternate===null&&i.return!==null&&i.return.alternate!==null&&Xl(i);var v=i.flags;switch(i.tag){case 0:case 11:case 15:Di(t,i,l,f),v&2048&&zo(9,i);break;case 1:Di(t,i,l,f);break;case 3:Di(t,i,l,f),m&&tn&&jf&&Hx(t.containerInfo),v&2048&&(t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&ze(t)));break;case 12:if(v&2048){Di(t,i,l,f),t=i.stateNode;try{var P=i.memoizedProps,Q=P.id,me=P.onPostCommit;typeof me=="function"&&me(Q,i.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(Ue){Nt(i,i.return,Ue)}}else Di(t,i,l,f);break;case 31:Di(t,i,l,f);break;case 13:Di(t,i,l,f);break;case 23:break;case 22:P=i.stateNode,Q=i.alternate,i.memoizedState!==null?(m&&Q!==null&&Q.memoizedState===null&&Xl(Q),P._visibility&2?Di(t,i,l,f):Ho(t,i)):(m&&Q!==null&&Q.memoizedState!==null&&Xl(i),P._visibility&2?Di(t,i,l,f):(P._visibility|=2,Ms(t,i,l,f,(i.subtreeFlags&10256)!==0||!1))),v&2048&&Qc(Q,i);break;case 24:Di(t,i,l,f),v&2048&&Jc(i.alternate,i);break;case 30:m&&(m=i.alternate,m!==null&&(lr(m.child,!0),lr(i.child,!0))),Di(t,i,l,f);break;default:Di(t,i,l,f)}}function Ms(t,i,l,f,m){for(m=m&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var v=t,P=i,Q=l,me=f,Ue=P.flags;switch(P.tag){case 0:case 11:case 15:Ms(v,P,Q,me,m),zo(8,P);break;case 23:break;case 22:var Oe=P.stateNode;P.memoizedState!==null?Oe._visibility&2?Ms(v,P,Q,me,m):Ho(v,P):(Oe._visibility|=2,Ms(v,P,Q,me,m)),m&&Ue&2048&&Qc(P.alternate,P);break;case 24:Ms(v,P,Q,me,m),m&&Ue&2048&&Jc(P.alternate,P);break;default:Ms(v,P,Q,me,m)}i=i.sibling}}function Ho(t,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var l=t,f=i,m=f.flags;switch(f.tag){case 22:Ho(l,f),m&2048&&Qc(f.alternate,f);break;case 24:Ho(l,f),m&2048&&Jc(f.alternate,f);break;default:Ho(l,f)}i=i.sibling}}function sa(t,i,l){if(t.subtreeFlags&ja)for(t=t.child;t!==null;)Sm(t,i,l),t=t.sibling}function Sm(t,i,l){switch(t.tag){case 26:if(sa(t,i,l),t.flags&ja)if(t.memoizedState!==null)NS(l,Yi,t.memoizedState,t.memoizedProps);else{var f=t.stateNode,m=t.type;t=t.memoizedProps,((i&335544128)===i||Ef(m,t))&&tg(l,f,m,t)}break;case 5:sa(t,i,l),t.flags&ja&&(f=t.stateNode,m=t.type,t=t.memoizedProps,((i&335544128)===i||Ef(m,t))&&tg(l,f,m,t));break;case 3:case 4:Li?(f=Yi,Yi=nu(t.stateNode.containerInfo),sa(t,i,l),Yi=f):sa(t,i,l);break;case 22:t.memoizedState===null&&(f=t.alternate,f!==null&&f.memoizedState!==null?(f=ja,ja=16777216,sa(t,i,l),ja=f):sa(t,i,l));break;case 30:(t.flags&ja)!==0&&(f=t.memoizedProps.name,f!=null&&f!=="auto"&&(m=t.stateNode,m.paired=null,wi===null&&(wi=new Map),wi.set(f,m))),sa(t,i,l);break;default:sa(t,i,l)}}function ym(t){var i=t.alternate;if(i!==null&&(t=i.child,t!==null)){i.child=null;do i=t.sibling,t.sibling=null,t=i;while(t!==null)}}function Wo(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var f=i[l];Cn=f,Mm(f,t)}ym(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)bm(t),t=t.sibling}function bm(t){switch(t.tag){case 0:case 11:case 15:Wo(t),t.flags&2048&&ra(9,t,t.return);break;case 3:Wo(t);break;case 12:Wo(t);break;case 22:var i=t.stateNode;t.memoizedState!==null&&i._visibility&2&&(t.return===null||t.return.tag!==13)?(i._visibility&=-3,ql(t)):Wo(t);break;default:Wo(t)}}function ql(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var l=0;l<i.length;l++){var f=i[l];Cn=f,Mm(f,t)}ym(t)}for(t=t.child;t!==null;){switch(i=t,i.tag){case 0:case 11:case 15:ra(8,i,i.return),ql(i);break;case 22:l=i.stateNode,l._visibility&2&&(l._visibility&=-3,ql(i));break;default:ql(i)}t=t.sibling}}function Mm(t,i){for(;Cn!==null;){var l=Cn;switch(l.tag){case 0:case 11:case 15:ra(8,l,i);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var f=l.memoizedState.cachePool.pool;f!=null&&f.refCount++}break;case 24:ze(l.memoizedState.cache)}if(f=l.child,f!==null)f.return=l,Cn=f;else e:for(l=t;Cn!==null;){f=Cn;var m=f.sibling,v=f.return;if(hm(f),f===l){Cn=null;break e}if(m!==null){m.return=v,Cn=m;break e}Cn=v}}}function $c(t){var i=lx(t);if(i!=null){if(typeof i.memoizedProps["data-testname"]!="string")throw Error(r(364));return i}if(t=yx(t),t===null)throw Error(r(362));return t.stateNode.current}function ef(t,i){var l=t.tag;switch(i.$$typeof){case xu:if(t.type===i.value)return!0;break;case Su:e:{for(i=i.value,t=[t,0],l=0;l<t.length;){var f=t[l++],m=f.tag,v=t[l++],P=i[v];if(m!==5&&m!==26&&m!==27||!qo(f)){for(;P!=null&&ef(f,P);)v++,P=i[v];if(v===i.length){i=!0;break e}else for(f=f.child;f!==null;)t.push(f,v),f=f.sibling}}i=!1}return i;case yu:if((l===5||l===26||l===27)&&Ex(t.stateNode,i.value))return!0;break;case Mu:if((l===5||l===6||l===26||l===27)&&(t=Mx(t),t!==null&&0<=t.indexOf(i.value)))return!0;break;case bu:if((l===5||l===26||l===27)&&(t=t.memoizedProps["data-testname"],typeof t=="string"&&t.toLowerCase()===i.value.toLowerCase()))return!0;break;default:throw Error(r(365))}return!1}function tf(t){switch(t.$$typeof){case xu:return"<"+(_(t.value)||"Unknown")+">";case Su:return":has("+(tf(t)||"")+")";case yu:return'[role="'+t.value+'"]';case Mu:return'"'+t.value+'"';case bu:return'[data-testname="'+t.value+'"]';default:throw Error(r(365))}}function Em(t,i){var l=[];t=[t,0];for(var f=0;f<t.length;){var m=t[f++],v=m.tag,P=t[f++],Q=i[P];if(v!==5&&v!==26&&v!==27||!qo(m)){for(;Q!=null&&ef(m,Q);)P++,Q=i[P];if(P===i.length)l.push(m);else for(m=m.child;m!==null;)t.push(m,P),m=m.sibling}}return l}function nf(t,i){if(!Yo)throw Error(r(363));t=$c(t),t=Em(t,i),i=[],t=Array.from(t);for(var l=0;l<t.length;){var f=t[l++],m=f.tag;if(m===5||m===26||m===27)qo(f)||i.push(f.stateNode);else for(f=f.child;f!==null;)t.push(f),f=f.sibling}return i}function yi(){return(wt&2)!==0&&Ct!==0?Ct&-Ct:ct.T!==null?Ce():cx()}function Tm(){if(Ci===0)if((Ct&536870912)===0||bt){var t=ru;ru<<=1,(ru&3932160)===0&&(ru=262144),Ci=t}else Ci=536870912;return t=Bn.current,t!==null&&(t.flags|=32),Ci}function Es(t,i){if(i!=null){var l=t.stateNode,f=l.ref;f===null&&(f=l.ref=rg(Z(t.memoizedProps,l))),js===null&&(js=[]),js.push(i.bind(null,f))}}function li(t,i,l){(t===Yt&&(Vt===2||Vt===9)||t.cancelPendingCommit!==null)&&(Ts(t,0),oa(t,Ct,Ci,!1)),D(t,l),((wt&2)===0||t!==Yt)&&(t===Yt&&((wt&2)===0&&(Ya|=l),ln===4&&oa(t,Ct,Ci,!1)),Ae(t))}function wm(t,i,l){if((wt&6)!==0)throw Error(r(327));var f=!l&&(i&127)===0&&(i&t.expiredLanes)===0||w(t,i),m=f?N_(t,i):af(t,i,!0),v=f;do{if(m===0){Hs&&!f&&oa(t,i,0,!1);break}else{if(l=t.current.alternate,v&&!I_(l)){m=af(t,i,!1),v=!1;continue}if(m===2){if(v=i,t.errorRecoveryDisabledLanes&v)var P=0;else P=t.pendingLanes&-536870913,P=P!==0?P:P&536870912?536870912:0;if(P!==0){i=P;e:{var Q=t;m=rl;var me=On&&Q.current.memoizedState.isDehydrated;if(me&&(Ts(Q,P).flags|=256),P=af(Q,P,!1),P!==2&&P!==6){if(Yf&&!me){Q.errorRecoveryDisabledLanes|=v,Ya|=v,m=4;break e}v=di,di=m,v!==null&&(di===null?di=v:di.push.apply(di,v))}m=P}if(v=!1,m!==2)continue}}if(m===1){Ts(t,0),oa(t,i,0,!0);break}e:{switch(f=t,v=m,v){case 0:case 1:throw Error(r(345));case 4:if((i&4194048)!==i&&(i&62914560)!==i)break;case 6:oa(f,i,Ci,!pa);break e;case 2:di=null;break;case 3:case 5:break;default:throw Error(r(329))}if((i&62914560)===i&&(m=Eu+300-ui(),10<m)){if(oa(f,i,Ci,!pa),S(f,0,!0)!==0)break e;vr=i,f.timeoutHandle=sx(Am.bind(null,f,l,di,Tu,Kf,i,Ci,Ya,Ws,pa,v,"Throttled",-0,0),m);break e}Am(f,l,di,Tu,Kf,i,Ci,Ya,Ws,pa,v,null,-0,0)}}break}while(!0);Ae(t)}function Am(t,i,l,f,m,v,P,Q,me,Ue,Oe,Ye,it,Mt){t.timeoutHandle=ka;var It=i.subtreeFlags,va=(v&335544064)===v;if(Ye=null,(va||It&8192||(It&16785408)===16785408)&&(Ye=mx(),wi=null,Sm(i,v,Ye),va&&gx(Ye,t.containerInfo),It=(v&62914560)===v?Eu-ui():(v&4194048)===v?Ug-ui():0,It=vx(Ye,It),It!==null)){vr=v,t.cancelPendingCommit=It(Nm.bind(null,t,i,v,l,f,m,P,Q,me,Ue,Oe,Ye,null,it,Mt)),oa(t,v,P,!Ue);return}Nm(t,i,v,l,f,m,P,Q,me,Ue,Oe,Ye)}function I_(t){for(var i=t;;){var l=i.tag;if((l===0||l===11||l===15)&&i.flags&16384&&(l=i.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var f=0;f<l.length;f++){var m=l[f],v=m.getSnapshot;m=m.value;try{if(!Ti(v(),m))return!1}catch{return!1}}if(l=i.child,i.subtreeFlags&16384&&l!==null)l.return=i,i=l;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function oa(t,i,l,f){i=R(t,i),i&=~qf,i&=~Ya,t.suspendedLanes|=i,t.pingedLanes&=~i,f&&(t.warmLanes|=i),f=t.expirationTimes;for(var m=i;0<m;){var v=31-Mi(m),P=1<<v;f[v]=-1,m&=~P}l!==0&&U(t,l,i)}function Cm(){return(wt&6)===0?(Be(0),!1):!0}function rf(){if(At!==null){if(Vt===0)var t=At.return;else t=At,Nr=Ba=null,xi(t),Bs=null,el=0,t=At;for(;t!==null;)Qp(t.alternate,t),t=t.return;At=null}}function Ts(t,i){var l=t.timeoutHandle;return l!==ka&&(t.timeoutHandle=ka,ox(l)),l=t.cancelPendingCommit,l!==null&&(t.cancelPendingCommit=null,l()),vr=0,rf(),Yt=t,At=l=Dr(t.current,null),Ct=i,Vt=0,Ai=null,pa=!1,Hs=w(t,i),Yf=!1,Ws=Ci=qf=Ya=ma=ln=0,di=rl=null,Kf=!1,kr=R(t,i),Ui(),l}function Rm(t,i){xt=null,ct.H=gu,i===ks||i===fu?(i=Zn(),Vt=3):i===Bf?(i=Zn(),Vt=4):Vt=i===Hf?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Ai=i,At===null&&(ln=1,Nl(t,ie(i,t.current)))}function Pm(){var t=Bn.current;return t===null?!0:(Ct&4194048)===Ct?$n===null:(Ct&62914560)===Ct||(Ct&536870912)!==0?t===$n:!1}function Um(){var t=ct.H;return ct.H=gu,t===null?gu:t}function Dm(){var t=ct.A;return ct.A=$S,t}function Kl(){ln=4,pa||(Ct&4194048)!==Ct&&Bn.current!==null||(Hs=!0),(ma&134217727)===0&&(Ya&134217727)===0||Yt===null||oa(Yt,Ct,Ci,!1)}function af(t,i,l){var f=wt;wt|=2;var m=Um(),v=Dm();(Yt!==t||Ct!==i)&&(Tu=null,Ts(t,i)),i=!1;var P=ln;e:do try{if(Vt!==0&&At!==null){var Q=At,me=Ai;switch(Vt){case 8:rf(),P=6;break e;case 3:case 2:case 9:case 6:Bn.current===null&&(i=!0);var Ue=Vt;if(Vt=0,Ai=null,ws(t,Q,me,Ue),l&&Hs){P=0;break e}break;default:Ue=Vt,Vt=0,Ai=null,ws(t,Q,me,Ue)}}F_(),P=ln;break}catch(Oe){Rm(t,Oe)}while(!0);return i&&t.shellSuspendCounter++,Nr=Ba=null,wt=f,ct.H=m,ct.A=v,At===null&&(Yt=null,Ct=0,Ui()),P}function F_(){for(;At!==null;)Lm(At)}function N_(t,i){var l=wt;wt|=2;var f=Um(),m=Dm();Yt!==t||Ct!==i?(Tu=null,al=ui()+500,Ts(t,i)):Hs=w(t,i);e:do try{if(Vt!==0&&At!==null){i=At;var v=Ai;t:switch(Vt){case 1:Vt=0,Ai=null,ws(t,i,v,1);break;case 2:case 9:if(Kt(v)){Vt=0,Ai=null,Im(i);break}i=function(){Vt!==2&&Vt!==9||Yt!==t||(Vt=7),Ae(t)},v.then(i,i);break e;case 3:Vt=7;break e;case 4:Vt=5;break e;case 7:Kt(v)?(Vt=0,Ai=null,Im(i)):(Vt=0,Ai=null,ws(t,i,v,7));break;case 5:var P=null;switch(At.tag){case 26:P=At.memoizedState;case 5:case 27:var Q=At,me=Q.type,Ue=Q.pendingProps;if(P?_g(P):eg(Q.stateNode,me,Ue)){Vt=0,Ai=null;var Oe=Q.sibling;if(Oe!==null)At=Oe;else{var Ye=Q.return;Ye!==null?(At=Ye,Zl(Ye)):At=null}break t}}Vt=0,Ai=null,ws(t,i,v,5);break;case 6:Vt=0,Ai=null,ws(t,i,v,6);break;case 8:rf(),ln=6;break e;default:throw Error(r(462))}}O_();break}catch(it){Rm(t,it)}while(!0);return Nr=Ba=null,ct.H=f,ct.A=m,wt=l,At!==null?0:(Yt=null,Ct=0,Ui(),ln)}function O_(){for(;At!==null&&!zS();)Lm(At)}function Lm(t){var i=jp(t.alternate,t,kr);t.memoizedProps=t.pendingProps,i===null?Zl(t):At=i}function Im(t){var i=t,l=i.alternate;switch(i.tag){case 15:case 0:i=Bp(l,i,i.pendingProps,i.type,void 0,Ct);break;case 11:i=Bp(l,i,i.pendingProps,i.type.render,i.ref,Ct);break;case 5:xi(i);var f=i;On&&f===wn&&(bt?(Fe(f),f.tag===5&&f.stateNode!=null&&(Qt=f.stateNode)):(Fe(f),bt=!0));default:Qp(l,i),i=At=zm(i,kr),i=jp(l,i,kr)}t.memoizedProps=t.pendingProps,i===null?Zl(t):At=i}function ws(t,i,l,f){Nr=Ba=null,xi(i),Bs=null,el=0;var m=i.return;try{if(w_(t,m,i,l,Ct)){ln=1,Nl(t,ie(l,t.current)),At=null;return}}catch(v){if(m!==null)throw At=m,v;ln=1,Nl(t,ie(l,t.current)),At=null;return}i.flags&32768?(bt||f===1?t=!0:Hs||(Ct&536870912)!==0?t=!1:(pa=t=!0,(f===2||f===9||f===3||f===6)&&(f=Bn.current,f!==null&&f.tag===13&&(f.flags|=16384))),Fm(i,t)):Zl(i)}function Zl(t){var i=t;do{if((i.flags&32768)!==0){Fm(i,pa);return}t=i.return;var l=P_(i.alternate,i,kr);if(l!==null){At=l;return}if(i=i.sibling,i!==null){At=i;return}At=i=t}while(i!==null);ln===0&&(ln=5)}function Fm(t,i){do{var l=U_(t.alternate,t);if(l!==null){l.flags&=32767,At=l;return}if(l=t.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!i&&(t=t.sibling,t!==null)){At=t;return}At=t=l}while(t!==null);ln=6,At=null}function Nm(t,i,l,f,m,v,P,Q,me,Ue,Oe,Ye){t.cancelPendingCommit=null;do Xo();while(an!==0);if((wt&6)!==0)throw Error(r(327));if(i!==null){if(i===t.current)throw Error(r(177));t===Yt&&(At=Yt=null,Ct=0),qa=i,qi=t,vr=l,Qf=m,Dg=f,k_(t,i,l,P,Q,me,Ye)}}function k_(t,i,l,f,m,v,P){var Q=i.lanes|i.childLanes;if(Zf=Q,Q|=zf,M(t,l,Q,f,m,v),js=null,(l&335544064)===l?(Ys=Me(t),f=10262):(Ys=null,f=10256),(i.subtreeFlags&f)!==0||(i.flags&f)!==0?(t.callbackNode=null,t.callbackPriority=0,W_(Df,function(){return uf(),null})):(t.callbackNode=null,t.callbackPriority=0),vu=!1,f=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||f){f=ct.T,ct.T=null,m=Ir(),Tn(2),v=wt,wt|=4;try{D_(t,i,l)}finally{wt=v,Tn(m),ct.T=f}}an=1,vu?Xs=jx(P,t.containerInfo,Ys,sf,of,z_,lf,uf,B_,null,null):(sf(),of(),lf())}function B_(t){if(an!==0){var i=qi.onRecoverableError;i(t,{componentStack:null})}}function z_(){an===3&&(an=0,_m(qa,qi),an=4)}function sf(){if(an===1){an=0;var t=qi,i=qa,l=vr,f=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||f){f=ct.T,ct.T=null;var m=Ir();Tn(2);var v=wt;wt|=4;try{nl=_u=!1,gm(i,t,l),rx(t.containerInfo)}finally{wt=v,Tn(m),ct.T=f}}t.current=i,an=2}}function of(){if(an===2){an=0;var t=qi,i=qa,l=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||l){l=ct.T,ct.T=null;var f=Ir();Tn(2);var m=wt;wt|=4;try{fm(t,i.alternate,i)}finally{wt=m,Tn(f),ct.T=l}}an=3}}function lf(){if(an===4||an===3){an=0;var t=Xs;Xs=null,GS();var i=qi,l=qa,f=vr,m=Dg,v=(f&335544064)===f?10262:10256;if((l.subtreeFlags&v)!==0||(l.flags&v)!==0?an=5:(an=0,qa=qi=null,Om(i,i.pendingLanes)),v=i.pendingLanes,v===0&&(ga=null),V(f),l=l.stateNode,Ei&&typeof Ei.onCommitFiberRoot=="function")try{Ei.onCommitFiberRoot(Ko,l,void 0,(l.current.flags&128)===128)}catch{}if(m!==null){l=ct.T,v=Ir(),Tn(2),ct.T=null;try{for(var P=i.onRecoverableError,Q=0;Q<m.length;Q++){var me=m[Q];P(me.value,{componentStack:me.stack})}}finally{ct.T=l,Tn(v)}}if(m=js,P=Ys,Ys=null,m!==null&&(js=null,P===null&&(P=[]),t!==null))for(me=0;me<m.length;me++)l=(0,m[me])(P),l!==void 0&&qx(t,l);(vr&3)!==0&&Xo(),Ae(i),v=i.pendingLanes,(f&261930)!==0&&(v&42)!==0?i===wu?sl++:(sl=0,wu=i):(sl=0,wu=null),On&&wS(),Be(0)}}function Om(t,i){(t.pooledCacheLanes&=i)===0&&(i=t.pooledCache,i!=null&&(t.pooledCache=null,ze(i)))}function Xo(){return Xs!==null&&(Yx(Xs),Xs=null),sf(),of(),lf(),uf()}function uf(){if(an!==5)return!1;var t=qi,i=Zf;Zf=0;var l=V(vr),f=32>l?32:l;l=ct.T;var m=Ir();try{Tn(f),ct.T=null,f=Qf,Qf=null;var v=qi,P=vr;if(an=0,qa=qi=null,vr=0,(wt&6)!==0)throw Error(r(331));var Q=wt;if(wt|=4,bm(v.current),xm(v,v.current,P,f),wt=Q,Be(0,!1),Ei&&typeof Ei.onPostCommitFiberRoot=="function")try{Ei.onPostCommitFiberRoot(Ko,v)}catch{}return!0}finally{Tn(m),ct.T=l,Om(t,i)}}function km(t,i,l){i=ie(l,i),i=Tc(t.stateNode,i,2),t=ri(t,i,2),t!==null&&(D(t,2),Ae(t))}function Nt(t,i,l){if(t.tag===3)km(t,t,l);else for(;i!==null;){if(i.tag===3){km(i,t,l);break}else if(i.tag===1){var f=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(ga===null||!ga.has(f))){t=ie(l,t),l=Up(2),f=ri(i,l,2),f!==null&&(Dp(l,f,i,t),D(f,2),Ae(f));break}}i=i.return}}function cf(t,i,l){var f=t.pingCache;if(f===null){f=t.pingCache=new e1;var m=new Set;f.set(i,m)}else m=f.get(i),m===void 0&&(m=new Set,f.set(i,m));m.has(l)||(Yf=!0,m.add(l),t=G_.bind(null,t,i,l),i.then(t,t))}function G_(t,i,l){var f=t.pingCache;f!==null&&f.delete(i),t.pingedLanes|=t.suspendedLanes&l,t.warmLanes&=~l,Yt===t&&(Ct&l)===l&&((ln===4||ln===3&&(Ct&62914560)===Ct&&300>ui()-Eu)&&(wt&2)===0?Ts(t,0):qf|=l,Ws===Ct&&(Ws=0)),Ae(t)}function Bm(t,i){i===0&&(i=L()),t=_i(t,i),t!==null&&(D(t,i),Ae(t))}function V_(t){var i=t.memoizedState,l=0;i!==null&&(l=i.retryLane),Bm(t,l)}function H_(t,i){var l=0;switch(t.tag){case 31:case 13:var f=t.stateNode,m=t.memoizedState;m!==null&&(l=m.retryLane);break;case 19:f=t.stateNode;break;case 22:f=t.stateNode._retryCache;break;default:throw Error(r(314))}f!==null&&f.delete(i),Bm(t,l)}function W_(t,i){return su(t,i)}function X_(t,i,l,f){this.tag=t,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ff(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Dr(t,i){var l=t.alternate;return l===null?(l=n(t.tag,i,t.key,t.mode),l.elementType=t.elementType,l.type=t.type,l.stateNode=t.stateNode,l.alternate=t,t.alternate=l):(l.pendingProps=i,l.type=t.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=t.flags&1206910976,l.childLanes=t.childLanes,l.lanes=t.lanes,l.child=t.child,l.memoizedProps=t.memoizedProps,l.memoizedState=t.memoizedState,l.updateQueue=t.updateQueue,i=t.dependencies,l.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},l.sibling=t.sibling,l.index=t.index,l.ref=t.ref,l.refCleanup=t.refCleanup,l}function zm(t,i){t.flags&=1206910978;var l=t.alternate;return l===null?(t.childLanes=0,t.lanes=i,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=l.childLanes,t.lanes=l.lanes,t.child=l.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=l.memoizedProps,t.memoizedState=l.memoizedState,t.updateQueue=l.updateQueue,t.type=l.type,i=l.dependencies,t.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),t}function Ql(t,i,l,f,m,v){var P=0;if(f=t,typeof f=="function")ff(f)&&(P=1);else if(typeof f=="string")P=Li&&nn?hg(t,l,kn.current)?26:yg(t)?27:5:Li?hg(t,l,kn.current)?26:5:nn&&yg(t)?27:5;else e:switch(f){case yf:return t=n(31,l,i,m),t.elementType=yf,t.lanes=v,t;case Cs:return Oa(l.children,m,v,i);case Ym:P=8,m|=24;break;case gf:return t=n(12,l,i,m|2),t.elementType=gf,t.lanes=v,t;case _f:return t=n(13,l,i,m),t.elementType=_f,t.lanes=v,t;case xf:return t=n(19,l,i,m),t.elementType=xf,t.lanes=v,t;case K_:case bf:return t=m|32,t=n(30,l,i,t),t.elementType=bf,t.lanes=v,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof f=="object"&&f!==null)switch(f.$$typeof){case Lr:P=10;break e;case qm:P=9;break e;case vf:P=11;break e;case Sf:P=14;break e;case la:P=16,f=null;break e}P=29,l=Error(r(130,t===null?"null":typeof t,"")),f=null}return i=n(P,l,i,m),i.elementType=t,i.type=f,i.lanes=v,i}function Oa(t,i,l,f){return t=n(7,t,f,i),t.lanes=l,t}function df(t,i,l){return t=n(6,t,null,i),t.lanes=l,t}function Gm(t){var i=n(18,null,null,0);return i.stateNode=t,i}function hf(t,i,l){return i=n(4,t.children!==null?t.children:[],t.key,i),i.lanes=l,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function j_(t,i,l,f,m,v,P,Q,me){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=ka,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=I(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=I(0),this.hiddenUpdates=I(null),this.identifierPrefix=f,this.onUncaughtError=m,this.onCaughtError=v,this.onRecoverableError=P,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=me,this.transitionTypes=null,this.incompleteTransitions=new Map}function Vm(t,i,l,f,m,v,P,Q,me,Ue,Oe,Ye){return t=new j_(t,i,l,P,me,Ue,Oe,Ye,Q),i=1,v===!0&&(i|=24),v=n(3,null,null,i),t.current=v,v.stateNode=t,i=we(),i.refCount++,t.pooledCache=i,i.refCount++,v.memoizedState={element:f,isDehydrated:l,cache:i},Pa(v),t}function Hm(t){return t?(t=Ds,t):Ds}function Wm(t){var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=c(i),t=t!==null?d(t):null,t===null?null:jo(t.stateNode)}function Xm(t,i,l,f,m,v){m=Hm(m),f.context===null?f.context=m:f.pendingContext=m,f=Qn(i),f.payload={element:l},v=v===void 0?null:v,v!==null&&(f.callback=v),l=ri(t,f,i),l!==null&&(li(l,t,i),Vi(l,t,i))}function jm(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var l=t.retryLane;t.retryLane=l!==0&&l<i?l:i}}function pf(t,i){jm(t,i),(t=t.alternate)&&jm(t,i)}var Tt={},Y_=vv,bi=Lw,mf=Object.assign,q_=Symbol.for("react.element"),Jl=Symbol.for("react.transitional.element"),As=Symbol.for("react.portal"),Cs=Symbol.for("react.fragment"),Ym=Symbol.for("react.strict_mode"),gf=Symbol.for("react.profiler"),qm=Symbol.for("react.consumer"),Lr=Symbol.for("react.context"),vf=Symbol.for("react.forward_ref"),_f=Symbol.for("react.suspense"),xf=Symbol.for("react.suspense_list"),Sf=Symbol.for("react.memo"),la=Symbol.for("react.lazy"),yf=Symbol.for("react.activity"),K_=Symbol.for("react.legacy_hidden"),Z_=Symbol.for("react.memo_cache_sentinel"),bf=Symbol.for("react.view_transition"),Q_=Symbol.for("react.recoverable"),Km=Symbol.iterator,Zm=Symbol.for("react.optimistic_key"),J_=Symbol.for("react.client.reference"),$l=Array.isArray,ct=Y_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$_=e.rendererVersion,ex=e.rendererPackageName,Qm=e.extraDevToolsConfig,jo=e.getPublicInstance,tx=e.getRootHostContext,nx=e.getChildHostContext,ix=e.prepareForCommit,rx=e.resetAfterCommit,ax=e.createInstance;e.cloneMutableInstance;var Mf=e.appendInitialChild,Jm=e.finalizeInitialChildren,eu=e.shouldSetTextContent,$m=e.createTextInstance;e.cloneMutableTextInstance;var sx=e.scheduleTimeout,ox=e.cancelTimeout,ka=e.noTimeout,cr=e.isPrimaryRenderer;e.warnsIfNotActing;var tn=e.supportsMutation,fr=e.supportsPersistence,On=e.supportsHydration,lx=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var ux=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var Tn=e.setCurrentUpdatePriority,Ir=e.getCurrentUpdatePriority,cx=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var fx=e.shouldAttemptEagerTransition,dx=e.detachDeletedInstance;e.requestPostPaintCallback;var hx=e.maySuspendCommit,px=e.maySuspendCommitOnUpdate,Ef=e.maySuspendCommitInSyncRender,eg=e.preloadInstance,mx=e.startSuspendingCommit,tg=e.suspendInstance,gx=e.suspendOnActiveViewTransition,vx=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var Rs=e.NotPendingTransition,Fr=e.HostTransitionContext,_x=e.resetFormInstance;e.bindToConsole;var xx=e.supportsMicrotasks,Sx=e.scheduleMicrotask,Yo=e.supportsTestSelectors,yx=e.findFiberRoot,bx=e.getBoundingRect,Mx=e.getTextContent,qo=e.isHiddenSubtree,Ex=e.matchAccessibilityRole,Tx=e.setFocusIfFocusable,wx=e.setupIntersectionObserver,Ax=e.appendChild,Cx=e.appendChildToContainer,Rx=e.commitTextUpdate,Px=e.commitMount,Ux=e.commitUpdate,Dx=e.insertBefore,Lx=e.insertInContainerBefore,Ix=e.removeChild,Fx=e.removeChildFromContainer,ng=e.resetTextContent,Nx=e.hideInstance,Ox=e.hideTextInstance,kx=e.unhideInstance,Bx=e.unhideTextInstance,ig=e.applyViewTransitionName,zx=e.restoreViewTransitionName,Gx=e.cancelViewTransitionName,Vx=e.cancelRootViewTransitionName,Hx=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var Tf=e.measureInstance;e.measureClonedInstance;var tu=e.wasInstanceInViewport,Wx=e.hasInstanceChanged,Xx=e.hasInstanceAffectedParent,jx=e.startViewTransition;e.startGestureTransition;var Yx=e.stopViewTransition,qx=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var rg=e.createViewTransitionInstance,Kx=e.clearContainer,Zx=e.createFragmentInstance,Qx=e.updateFragmentInstanceFiber,ag=e.commitNewChildToFragmentInstance,Jx=e.deleteChildFromFragmentInstance,$x=e.cloneInstance,sg=e.createContainerChildSet,og=e.appendChildToContainerChildSet,eS=e.finalizeContainerChildren,lg=e.replaceContainerChildren,ug=e.cloneHiddenInstance,cg=e.cloneHiddenTextInstance,wf=e.isSuspenseInstancePending,Af=e.isSuspenseInstanceFallback,tS=e.getSuspenseInstanceFallbackErrorDetails,nS=e.registerSuspenseInstanceRetry,iS=e.canHydrateFormStateMarker,rS=e.isFormStateMarkerMatching,fg=e.getNextHydratableSibling,aS=e.getNextHydratableSiblingAfterSingleton,sS=e.getFirstHydratableChild,oS=e.getFirstHydratableChildWithinContainer,lS=e.getFirstHydratableChildWithinActivityInstance,uS=e.getFirstHydratableChildWithinSuspenseInstance,cS=e.getFirstHydratableChildWithinSingleton,fS=e.canHydrateInstance,dS=e.canHydrateTextInstance,hS=e.canHydrateActivityInstance,pS=e.canHydrateSuspenseInstance,mS=e.hydrateInstance,gS=e.hydrateTextInstance,vS=e.hydrateActivityInstance,_S=e.hydrateSuspenseInstance,xS=e.getNextHydratableInstanceAfterActivityInstance,SS=e.getNextHydratableInstanceAfterSuspenseInstance,yS=e.commitHydratedInstance,bS=e.commitHydratedContainer,MS=e.commitHydratedActivityInstance,ES=e.commitHydratedSuspenseInstance,TS=e.finalizeHydratedChildren,wS=e.flushHydrationEvents;e.clearActivityBoundary;var AS=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var CS=e.clearSuspenseBoundaryFromContainer,RS=e.hideDehydratedBoundary,PS=e.unhideDehydratedBoundary,dg=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var US=e.validateHydratableInstance,DS=e.validateHydratableTextInstance,Li=e.supportsResources,hg=e.isHostHoistableType,nu=e.getHoistableRoot,pg=e.getResource,mg=e.acquireResource,gg=e.releaseResource,LS=e.hydrateHoistable,Cf=e.mountHoistable,Rf=e.unmountHoistable,vg=e.createHoistableInstance,IS=e.prepareToCommitHoistables,FS=e.mayResourceSuspendCommit,_g=e.preloadResource,NS=e.suspendResource,nn=e.supportsSingletons,xg=e.resolveSingletonInstance,OS=e.acquireSingletonInstance,Sg=e.releaseSingletonInstance,yg=e.isHostSingletonType,Ps=e.isSingletonScope,Pf=[],Us=-1,Ds={},Mi=Math.clz32?Math.clz32:E,kS=Math.log,BS=Math.LN2,iu=256,ru=262144,au=4194304,su=bi.unstable_scheduleCallback,Uf=bi.unstable_cancelCallback,zS=bi.unstable_shouldYield,GS=bi.unstable_requestPaint,ui=bi.unstable_now,bg=bi.unstable_ImmediatePriority,VS=bi.unstable_UserBlockingPriority,Df=bi.unstable_NormalPriority,HS=bi.unstable_IdlePriority,WS=bi.log,XS=bi.unstable_setDisableYieldValue,Ko=null,Ei=null,jS=0,Ti=typeof Object.is=="function"?Object.is:ae,Mg=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},YS=Object.prototype.hasOwnProperty,Lf,Eg,If=!1,Tg=new WeakMap,Ls=[],Is=0,ou=null,Zo=0,Ii=[],Fi=0,ua=null,dr=1,hr="",kn=g(null),Qo=g(null),ca=g(null),lu=g(null),wn=null,Qt=null,bt=!1,fa=null,Ni=!1,Ff=Error(r(519)),uu=g(null),Ba=null,Nr=null,qS=typeof AbortController<"u"?AbortController:function(){var t=[],i=this.signal={aborted:!1,addEventListener:function(l,f){t.push(f)}};this.abort=function(){i.aborted=!0,t.forEach(function(l){return l()})}},KS=bi.unstable_scheduleCallback,ZS=bi.unstable_NormalPriority,rn={$$typeof:Lr,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},Jo=null,Fs=null,Ns=null,Nf=!1,cu=!1,Of=!1,za=0,$o=null,kf=0,Ga=0,Os=null,wg=ct.S;ct.S=function(t,i){if(Ug=ui(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&ue(t,i),Jo!==null)for(var l=Fs;l!==null;)Ze(l,Jo),l=l.next;if(l=t.types,l!=null){for(var f=Fs;f!==null;)Ze(f,l),f=f.next;if(Ga!==0){f=Jo,f===null&&(f=Jo=[]);for(var m=0;m<l.length;m++){var v=l[m];f.indexOf(v)===-1&&f.push(v)}}}wg!==null&&wg(t,i)};var Va=g(null),ks=Error(r(460)),Bf=Error(r(474)),fu=Error(r(542)),du={then:function(){}},Ha=null,Bs=null,el=0,Wa=vi(!0),Ag=vi(!1),Oi=[],zs=0,zf=0,da=!1,Gf=!1,ha=g(null),hu=g(0),Bn=g(null),$n=null,zn=g(0),Or=0,xt=null,Xt=null,fn=null,pu=!1,Gs=!1,Xa=!1,mu=0,tl=0,Vs=null,QS=0,gu={readContext:oe,use:Hn,useCallback:ot,useContext:ot,useEffect:ot,useImperativeHandle:ot,useLayoutEffect:ot,useInsertionEffect:ot,useMemo:ot,useReducer:ot,useRef:ot,useState:ot,useDebugValue:ot,useDeferredValue:ot,useTransition:ot,useSyncExternalStore:ot,useId:ot,useHostTransitionStatus:ot,useFormState:ot,useActionState:ot,useOptimistic:ot,useMemoCache:ot,useCacheRefresh:ot,useEffectEvent:ot},Cg={readContext:oe,use:Hn,useCallback:function(t,i){return ht().memoizedState=[t,i===void 0?null:i],t},useContext:oe,useEffect:Do,useImperativeHandle:function(t,i,l){l=l!=null?l.concat([t]):null,ia(4194308,4,Fa.bind(null,i,t),l)},useLayoutEffect:function(t,i){return ia(4194308,4,t,i)},useInsertionEffect:function(t,i){ia(4,2,t,i)},useMemo:function(t,i){var l=ht();i=i===void 0?null:i;var f=t();if(Xa){G(!0);try{t()}finally{G(!1)}}return l.memoizedState=[f,i],f},useReducer:function(t,i,l){var f=ht();if(l!==void 0){var m=l(i);if(Xa){G(!0);try{l(i)}finally{G(!1)}}}else m=i;return f.memoizedState=f.baseState=m,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:m},f.queue=t,t=t.dispatch=T_.bind(null,xt,t),[f.memoizedState,t]},useRef:function(t){var i=ht();return t={current:t},i.memoizedState=t},useState:function(t){t=ms(t);var i=t.queue,l=Tp.bind(null,xt,i);return i.dispatch=l,[t.memoizedState,l]},useDebugValue:Fo,useDeferredValue:function(t,i){var l=ht();return En(l,t,i)},useTransition:function(){var t=ms(!1);return t=No.bind(null,xt,t.queue,!0,!1),ht().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,i,l){var f=xt,m=ht();if(bt){if(l===void 0)throw Error(r(407));l=l()}else{if(l=i(),Yt===null)throw Error(r(349));(Ct&127)!==0||ea(f,i,l)}m.memoizedState=l;var v={value:l,getSnapshot:i};return m.queue=v,Do(ta.bind(null,f,v,t),[t]),f.flags|=2048,Rr(9,{destroy:void 0},wo.bind(null,f,v,l,i),null),l},useId:function(){var t=ht(),i=Yt.identifierPrefix;if(bt){var l=hr,f=dr;l=(f&~(1<<32-Mi(f)-1)).toString(32)+l,i="_"+i+"R_"+l,l=mu++,0<l&&(i+="H"+l.toString(32)),i+="_"}else l=QS++,i="_"+i+"r_"+l.toString(32)+"_";return t.memoizedState=i},useHostTransitionStatus:bc,useFormState:Po,useActionState:Po,useOptimistic:function(t){var i=ht();i.memoizedState=i.baseState=t;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=l,i=Mc.bind(null,xt,!0,l),l.dispatch=i,[t,i]},useMemoCache:ai,useCacheRefresh:function(){return ht().memoizedState=E_.bind(null,xt)},useEffectEvent:function(t){var i=ht(),l={impl:t};return i.memoizedState=l,function(){if((wt&2)!==0)throw Error(r(440));return l.impl.apply(void 0,arguments)}}},Rg={readContext:oe,use:Hn,useCallback:In,useContext:oe,useEffect:Pr,useImperativeHandle:Io,useInsertionEffect:Il,useLayoutEffect:Ia,useMemo:oi,useReducer:Ua,useRef:xs,useState:function(){return Ua(Mn)},useDebugValue:Fo,useDeferredValue:function(t,i){var l=_t();return Wi(l,Xt.memoizedState,t,i)},useTransition:function(){var t=Ua(Mn)[0],i=_t().memoizedState;return[typeof t=="boolean"?t:jt(t),i]},useSyncExternalStore:Cr,useId:Mp,useHostTransitionStatus:bc,useFormState:Uo,useActionState:Uo,useOptimistic:function(t,i){var l=_t();return Da(l,Xt,t,i)},useMemoCache:ai,useCacheRefresh:Ep,useEffectEvent:Wn},JS={readContext:oe,use:Hn,useCallback:In,useContext:oe,useEffect:Pr,useImperativeHandle:Io,useInsertionEffect:Il,useLayoutEffect:Ia,useMemo:oi,useReducer:ar,useRef:xs,useState:function(){return ar(Mn)},useDebugValue:Fo,useDeferredValue:function(t,i){var l=_t();return Xt===null?En(l,t,i):Wi(l,Xt.memoizedState,t,i)},useTransition:function(){var t=ar(Mn)[0],i=_t().memoizedState;return[typeof t=="boolean"?t:jt(t),i]},useSyncExternalStore:Cr,useId:Mp,useHostTransitionStatus:bc,useFormState:Hi,useActionState:Hi,useOptimistic:function(t,i){var l=_t();return Xt!==null?Da(l,Xt,t,i):(l.baseState=t,[t,l.queue.dispatch])},useMemoCache:ai,useCacheRefresh:Ep,useEffectEvent:Wn},Vf={enqueueSetState:function(t,i,l){t=t._reactInternals;var f=yi(),m=Qn(f);m.payload=i,l!=null&&(m.callback=l),i=ri(t,m,f),i!==null&&(li(i,t,f),Vi(i,t,f))},enqueueReplaceState:function(t,i,l){t=t._reactInternals;var f=yi(),m=Qn(f);m.tag=1,m.payload=i,l!=null&&(m.callback=l),i=ri(t,m,f),i!==null&&(li(i,t,f),Vi(i,t,f))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var l=yi(),f=Qn(l);f.tag=2,i!=null&&(f.callback=i),i=ri(t,f,l),i!==null&&(li(i,t,l),Vi(i,t,l))}},Hf=Error(r(461)),dn=!1,Wf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},jn=!1,vu=!1,wi=null,pr=null,ci=0,An=!1,Gt=!1,mr=!1,Xf=!1,Pg=typeof WeakSet=="function"?WeakSet:Set,Cn=null,gr=!1,nl=!1,_u=!1,jf=!1,hn=null,fi=!1,Yi=null,ja=8192,$S={getCacheForType:function(t){var i=oe(rn),l=i.data.get(t);return l===void 0&&(l=t(),i.data.set(t,l)),l},cacheSignal:function(){return oe(rn).controller.signal}},xu=0,Su=1,yu=2,bu=3,Mu=4;if(typeof Symbol=="function"&&Symbol.for){var il=Symbol.for;xu=il("selector.component"),Su=il("selector.has_pseudo_class"),yu=il("selector.role"),bu=il("selector.test_id"),Mu=il("selector.text")}var e1=typeof WeakMap=="function"?WeakMap:Map,wt=0,Yt=null,At=null,Ct=0,Vt=0,Ai=null,pa=!1,Hs=!1,Yf=!1,kr=0,ln=0,ma=0,Ya=0,qf=0,Ci=0,Ws=0,rl=null,di=null,Kf=!1,Eu=0,Ug=0,al=1/0,Tu=null,ga=null,an=0,qi=null,qa=null,vr=0,Zf=0,Qf=null,Dg=null,Xs=null,js=null,Ys=null,sl=0,wu=null;return Tt.attemptContinuousHydration=function(t){if(t.tag===13||t.tag===31){var i=_i(t,67108864);i!==null&&li(i,t,67108864),pf(t,67108864)}},Tt.attemptHydrationAtCurrentPriority=function(t){if(t.tag===13||t.tag===31){var i=yi();i=O(i);var l=_i(t,i);l!==null&&li(l,t,i),pf(t,i)}},Tt.attemptSynchronousHydration=function(t){switch(t.tag){case 3:if(t=t.stateNode,t.current.memoizedState.isDehydrated){var i=y(t.pendingLanes);if(i!==0){for(t.pendingLanes|=2,t.entangledLanes|=2;i;){var l=1<<31-Mi(i);t.entanglements[1]|=l,i&=~l}Ae(t),(wt&6)===0&&(al=ui()+500,Be(0))}}break;case 31:case 13:i=_i(t,2),i!==null&&li(i,t,2),Cm(),pf(t,2)}},Tt.batchedUpdates=function(t,i){return t(i)},Tt.createComponentSelector=function(t){return{$$typeof:xu,value:t}},Tt.createContainer=function(t,i,l,f,m,v,P,Q,me,Ue){return Vm(t,i,!1,null,l,f,v,null,P,Q,me,Ue)},Tt.createHasPseudoClassSelector=function(t){return{$$typeof:Su,value:t}},Tt.createHydrationContainer=function(t,i,l,f,m,v,P,Q,me,Ue,Oe,Ye,it,Mt){var It;return t=Vm(l,f,!0,t,m,v,Q,Mt,me,Ue,Oe,Ye),t.context=Hm(null),l=t.current,f=yi(),f=O(f),m=Qn(f),m.callback=(It=i)!=null?It:null,ri(l,m,f),i=f,t.current.lanes=i,D(t,i),Ae(t),t},Tt.createPortal=function(t,i,l){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:As,key:f==null?null:f===Zm?Zm:""+f,children:t,containerInfo:i,implementation:l}},Tt.createRoleSelector=function(t){return{$$typeof:yu,value:t}},Tt.createTestNameSelector=function(t){return{$$typeof:bu,value:t}},Tt.createTextSelector=function(t){return{$$typeof:Mu,value:t}},Tt.defaultOnCaughtError=function(t){console.error(t)},Tt.defaultOnRecoverableError=function(t){Mg(t)},Tt.defaultOnUncaughtError=function(t){Mg(t)},Tt.deferredUpdates=function(t){var i=ct.T,l=Ir();try{return Tn(32),ct.T=null,t()}finally{Tn(l),ct.T=i}},Tt.discreteUpdates=function(t,i,l,f,m){var v=ct.T,P=Ir();try{return Tn(2),ct.T=null,t(i,l,f,m)}finally{Tn(P),ct.T=v,wt===0&&(al=ui()+500)}},Tt.findAllNodes=nf,Tt.findBoundingRects=function(t,i){if(!Yo)throw Error(r(363));i=nf(t,i),t=[];for(var l=0;l<i.length;l++)t.push(bx(i[l]));for(i=t.length-1;0<i;i--){l=t[i];for(var f=l.x,m=f+l.width,v=l.y,P=v+l.height,Q=i-1;0<=Q;Q--)if(i!==Q){var me=t[Q],Ue=me.x,Oe=Ue+me.width,Ye=me.y,it=Ye+me.height;if(f>=Ue&&v>=Ye&&m<=Oe&&P<=it){t.splice(i,1);break}else if(f!==Ue||l.width!==me.width||it<v||Ye>P){if(!(v!==Ye||l.height!==me.height||Oe<f||Ue>m)){Ue>f&&(me.width+=Ue-f,me.x=f),Oe<m&&(me.width=m-Ue),t.splice(i,1);break}}else{Ye>v&&(me.height+=Ye-v,me.y=v),it<P&&(me.height=P-Ye),t.splice(i,1);break}}}return t},Tt.findHostInstance=Wm,Tt.findHostInstanceWithNoPortals=function(t){return t=c(t),t=t!==null?h(t):null,t===null?null:jo(t.stateNode)},Tt.findHostInstanceWithWarning=function(t){return Wm(t)},Tt.flushPassiveEffects=Xo,Tt.flushSyncFromReconciler=function(t){var i=wt;wt|=1;var l=ct.T,f=Ir();try{if(Tn(2),ct.T=null,t)return t()}finally{Tn(f),ct.T=l,wt=i,(wt&6)===0&&Be(0)}},Tt.flushSyncWork=Cm,Tt.focusWithin=function(t,i){if(!Yo)throw Error(r(363));for(t=$c(t),i=Em(t,i),i=Array.from(i),t=0;t<i.length;){var l=i[t++],f=l.tag;if(!qo(l)){if((f===5||f===26||f===27)&&Tx(l.stateNode))return!0;for(l=l.child;l!==null;)i.push(l),l=l.sibling}}return!1},Tt.getFindAllNodesFailureDescription=function(t,i){if(!Yo)throw Error(r(363));var l=0,f=[];t=[$c(t),0];for(var m=0;m<t.length;){var v=t[m++],P=v.tag,Q=t[m++],me=i[Q];if((P!==5&&P!==26&&P!==27||!qo(v))&&(ef(v,me)&&(f.push(tf(me)),Q++,Q>l&&(l=Q)),Q<i.length))for(v=v.child;v!==null;)t.push(v,Q),v=v.sibling}if(l<i.length){for(t=[];l<i.length;l++)t.push(tf(i[l]));return`findAllNodes was able to match part of the selector:
  `+(f.join(" > ")+`

No matching component was found for:
  `)+t.join(" > ")}return null},Tt.getPublicRootInstance=function(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 27:case 5:return jo(t.child.stateNode);default:return t.child.stateNode}},Tt.injectIntoDevTools=function(){var t={bundleType:0,version:$_,rendererPackageName:ex,currentDispatcherRef:ct,reconcilerVersion:"19.3.0"};if(Qm!==null&&(t.rendererConfig=Qm),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u")t=!1;else{var i=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(i.isDisabled||!i.supportsFiber)t=!0;else{try{Ko=i.inject(t),Ei=i}catch{}t=!!i.checkDCE}}return t},Tt.isAlreadyRendering=function(){return(wt&6)!==0},Tt.observeVisibleRects=function(t,i,l,f){if(!Yo)throw Error(r(363));t=nf(t,i);var m=wx(t,l,f).disconnect;return{disconnect:function(){m()}}},Tt.shouldError=function(){return null},Tt.shouldSuspend=function(){return!1},Tt.startHostTransition=function(t,i,l,f){if(t.tag!==5)throw Error(r(476));var m=bp(t).queue;No(t,m,i,Rs,l===null?o:function(){var v=bp(t);return v.next===null&&(v=t.alternate.memoizedState),Oo(t,v.next.queue,{},yi()),l(f)})},Tt.updateContainer=function(t,i,l,f){var m=i.current,v=yi();return Xm(m,v,t,i,l,f),v},Tt.updateContainerSync=function(t,i,l,f){return Xm(i.current,2,t,i,l,f),2},Tt},a.exports.default=a.exports,Object.defineProperty(a.exports,"__esModule",{value:!0})})(Z0)),Z0.exports}var J0;function cA(){return J0||(J0=1,K0.exports=uA()),K0.exports}var fA=cA();const dA=lA(fA),r_={},Sc=a=>`${a[0].toUpperCase()}${a.slice(1)}`;function hA(a){return a in r_}function _p(a){return r_[a]}function pA(a){const e=dA(a);return e.injectIntoDevTools(),e}const a_=0,mA=/^three(?=[A-Z])/;function s_(a,e){const n=Sc(a),o=_p(n);if(a!=="primitive"&&!o)throw new Error(`R3F: ${n} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(a==="primitive"&&!e.object)throw new Error("R3F: Primitives without 'object' are invalid!");if(e.args!==void 0&&!Array.isArray(e.args))throw new Error("R3F: The args prop must be an array!")}function gA(a,e,n){var o;return a=hA(Sc(a))?a:a.replace(mA,""),s_(a,e),a==="primitive"&&(o=e.object)!=null&&o.__r3f&&delete e.object.__r3f,fc(e.object,n,a,e)}function vA(a){if(!a.isHidden){var e;a.props.attach&&(e=a.parent)!=null&&e.object?hc(a.parent,a):pi(a.object)&&(a.previousVisible=a.object.visible,a.object.visible=!1),a.isHidden=!0,Ll(a)}}function o_(a){if(a.isHidden){var e;if(a.props.attach&&(e=a.parent)!=null&&e.object)dc(a.parent,a);else if(pi(a.object)){var n;a.object.visible=(n=a.previousVisible)!=null?n:!0}a.previousVisible=void 0,a.isHidden=!1,Ll(a)}}function xp(a,e,n){const o=e.root.getState();if(!(!a.parent&&a.object!==o.scene)){if(!e.object){var r,s;const u=_p(Sc(e.type));e.object=(r=e.props.object)!=null?r:new u(...(s=e.props.args)!=null?s:[]),e.object.__r3f=e}if(ls(e.object,e.props),e.props.attach)dc(a,e);else if(pi(e.object)&&pi(a.object)){const u=a.object.children.indexOf(n?.object);if(n&&u!==-1){const c=a.object.children.indexOf(e.object);if(c!==-1){a.object.children.splice(c,1);const d=c<u?u-1:u;a.object.children.splice(d,0,e.object)}else e.object.parent=a.object,a.object.children.splice(u,0,e.object),e.object.dispatchEvent({type:"added"}),a.object.dispatchEvent({type:"childadded",child:e.object})}else a.object.add(e.object)}for(const u of e.children)xp(e,u);Ll(e)}}function Gd(a,e){if(e){if(e.parent===a){const n=a.children.indexOf(e);n!==-1&&a.children.splice(n,1)}e.parent=a,a.children.push(e),xp(a,e)}}function $0(a,e,n){if(!e||!n)return;if(e.parent===a){const r=a.children.indexOf(e);r!==-1&&a.children.splice(r,1)}e.parent=a;const o=a.children.indexOf(n);o!==-1?a.children.splice(o,0,e):a.children.push(e),xp(a,e,n)}function l_(a){if(typeof a.dispose=="function"){const e=()=>{try{a.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<"u"?e():Wr.unstable_scheduleCallback(Wr.unstable_IdlePriority,e)}}function Xh(a,e,n){if(!e)return;const o=!!e.parent;e.parent=null;const r=a.children.indexOf(e);r!==-1&&a.children.splice(r,1),e.props.attach?hc(a,e):pi(e.object)&&pi(a.object)&&(a.object.remove(e.object),jw(pp(e),e.object));const s=e.props.dispose!==null&&n!==!1;for(let c=e.children.length-1;c>=0;c--){const d=e.children[c];Xh(e,d,s)}if(e.children.length=0,delete e.object.__r3f,s&&e.type!=="primitive"&&e.object.type!=="Scene"&&l_(e.object),n===void 0&&o){var u;const c=(u=e.root)==null||u.getState==null?void 0:u.getState();c&&c.internal.frames===0&&c.invalidate()}}function _A(a,e){for(const n of[a,a.alternate])if(n!==null)if(typeof n.ref=="function"){n.refCleanup==null||n.refCleanup();const o=n.ref(e);typeof o=="function"&&(n.refCleanup=o)}else n.ref&&(n.ref.current=e)}const Rl=[];function xA(){if(Rl.length!==0)try{SA()}finally{Rl.length=0}}function SA(){for(const[n]of Rl){const o=n.parent;if(o){n.props.attach?hc(o,n):pi(n.object)&&pi(o.object)&&o.object.remove(n.object);for(const r of n.children)r.props.attach?hc(n,r):pi(r.object)&&pi(n.object)&&n.object.remove(r.object)}n.isHidden&&o_(n),n.object.__r3f&&delete n.object.__r3f,n.type!=="primitive"&&l_(n.object)}for(const[n,o,r]of Rl){n.props=o;const s=n.parent;if(s){var a,e;const u=_p(Sc(n.type)),c=n.object;n.object=(a=n.props.object)!=null?a:new u(...(e=n.props.args)!=null?e:[]),n.object.__r3f=n,_A(r,n.object),Xw(pp(n),c,n.object),ls(n.object,n.props),n.props.attach?dc(s,n):pi(n.object)&&pi(s.object)&&s.object.add(n.object);for(const d of n.children)d.props.attach?dc(n,d):pi(d.object)&&pi(n.object)&&n.object.add(d.object);Ll(n)}}}const Vd=()=>{},ev={};let Ku=a_;function yA(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return q0;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return Y0;case"message":switch(Wr.unstable_getCurrentPriorityLevel()){case Wr.unstable_ImmediatePriority:return q0;case Wr.unstable_UserBlockingPriority:return Y0;case Wr.unstable_NormalPriority:case Wr.unstable_LowPriority:return rc;case Wr.unstable_IdlePriority:return nA;default:return rc}default:return rc}}function bA(a){typeof queueMicrotask=="function"?queueMicrotask(a):typeof Promise<"u"?Promise.resolve().then(a).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(a)}const ho=pA({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:gA,removeChild:Xh,appendChild:Gd,appendInitialChild:Gd,insertBefore:$0,appendChildToContainer(a,e){const n=a.getState().scene.__r3f;!e||!n||Gd(n,e)},removeChildFromContainer(a,e){const n=a.getState().scene.__r3f;!e||!n||Xh(n,e)},insertInContainerBefore(a,e,n){const o=a.getState().scene.__r3f;!e||!n||!o||$0(o,e,n)},getRootHostContext:()=>ev,getChildHostContext:()=>ev,commitUpdate(a,e,n,o,r){var s,u,c;s_(e,o);let d=!1;if((a.type==="primitive"&&n.object!==o.object||((s=o.args)==null?void 0:s.length)!==((u=n.args)==null?void 0:u.length)||(c=o.args)!=null&&c.some((h,p)=>{var _;return h!==((_=n.args)==null?void 0:_[p])}))&&(d=!0),d)Rl.push([a,Hh(o),r]);else{const h=Bw(a,o),p=a.props.attach;a.props=Hh(o),p!==void 0?a.props.attach=p:delete a.props.attach,Object.keys(h).length&&ls(a.object,h)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:a=>a?.object,prepareForCommit:()=>null,preparePortalMount:a=>fc(a.getState().scene,a,"",{}),resetAfterCommit:xA,shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:vA,unhideInstance:o_,createTextInstance:Vd,hideTextInstance:Vd,unhideTextInstance:Vd,supportsMicrotasks:!0,scheduleMicrotask:bA,scheduleTimeout:typeof setTimeout=="function"?setTimeout:void 0,cancelTimeout:typeof clearTimeout=="function"?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:go.createContext(null),setCurrentUpdatePriority(a){Ku=a},getCurrentUpdatePriority(){return Ku},resolveUpdatePriority(){var a;if(Ku!==a_)return Ku;const e=typeof window<"u"?(a=window.event)==null?void 0:a.type:void 0;return e===void 0?rc:yA(e)},resetFormInstance(){},rendererPackageName:"@react-three/fiber",rendererVersion:oA.version,applyViewTransitionName(a,e,n){},restoreViewTransitionName(a,e){},cancelViewTransitionName(a,e,n){},cancelRootViewTransitionName(a){},restoreRootViewTransitionName(a){},InstanceMeasurement:null,measureInstance:a=>null,wasInstanceInViewport:a=>!0,hasInstanceChanged:(a,e)=>!1,hasInstanceAffectedParent:(a,e)=>!1,suspendOnActiveViewTransition(a,e){},startViewTransition(a,e,n,o,r,s,u,c,d,h,p){return o(),r(),p?.(),u(),null},startGestureTransition(a,e,n,o,r,s,u,c,d,h){return u(),c(),h?.(),null},stopViewTransition(a){},addViewTransitionFinishedListener(a,e){e()},createViewTransitionInstance:a=>null,getCurrentGestureOffset(a){throw new Error("startGestureTransition is not yet supported in react-three-fiber.")},cloneMutableInstance(a,e){return a},cloneMutableTextInstance(a){return a},cloneRootViewTransitionContainer(a){throw new Error("Not implemented.")},removeRootViewTransitionClone(a,e){throw new Error("Not implemented.")},createFragmentInstance:a=>null,updateFragmentInstanceFiber(a,e){},commitNewChildToFragmentInstance(a,e){},deleteChildFromFragmentInstance(a,e){},measureClonedInstance:a=>null,maySuspendCommitOnUpdate:(a,e,n)=>!1,maySuspendCommitInSyncRender:(a,e)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(a,e)=>null}),Ca=new Map;function pc(a,e){const n=a.state;switch(e.type){case"use":return n.status==="disposed"?!1:(a.state={status:"open"},!0);case"unmount":return n.status==="disposed"?!1:(a.state={status:"closing",token:e.token},!0);case"dispose":return n.status!=="closing"||n.token!==e.token?!1:(a.state={status:"disposed"},!0)}}function MA(a){const e=Ca.get(a),n=e?.fiber,o=e?.store;e&&console.warn("R3F.createRoot should only be called once!");const r=typeof reportError=="function"?reportError:console.error,s=o||eA(Sp,c_),u=n||ho.createContainer(s,tA,null,!1,null,"",r,r,r,null),c=e||{fiber:u,store:s,state:{status:"open"},ready:Yw(void 0),configuration:{},ownsRenderer:!1};e||Ca.set(a,c);let d=!1;return{get ready(){return c.ready},configure(h={}){if(!pc(c,{type:"use"}))return qw(new Error("R3F: Cannot configure a root after disposal has started."));const p=c.ready,{promise:_,resolve:g,reject:x}=Kw();c.ready=_;const b=y=>{const S=s.getState();S.gl||(c.ownsRenderer=!vp(h.gl),S.set({gl:y})),aA(c,a,h),!c.unwatchDpr&&(h.dpr===void 0||Array.isArray(h.dpr))&&(c.unwatchDpr=sA(c)),g(this)},E=()=>{try{var y;const S=(y=s.getState().gl)!=null?y:Zw(a,h.gl);gp(S)?Promise.resolve(S).then(b).catch(x):b(S)}catch(S){x(S)}};return p.status==="pending"?p.then(E,x):E(),_},render(h){if(!pc(c,{type:"use"}))return s;if(!s.getState().gl&&c.ready.status==="fulfilled"&&this.configure(),c.ready.status==="rejected")throw c.ready.reason;const p=()=>{var _;if(c.state.status!=="open"||c.ready.status==="rejected")return;if(c.ready.status==="pending"){c.ready.then(p,r);return}const g=(_=c.configuration.previous)==null?void 0:_.onCreated,x=$h.jsx(EA,{store:s,children:h,onCreated:g,rootElement:a});if(d){ho.updateContainer(x,u,null,W0);return}d=!0,ho.updateContainerSync(x,u,null,W0),ho.flushSyncWork()};return p(),s},unmount(){Ca.get(a)===c&&TA(a)}}}function EA({store:a,children:e,onCreated:n,rootElement:o}){return Iw(()=>{const r=a.getState();r.set(s=>({internal:{...s.internal,active:!0}})),n&&n(r),a.getState().events.connected||r.events.connect==null||r.events.connect(o)},[]),$h.jsx($w.Provider,{value:a,children:e})}function ml(a){try{return a()}catch(e){console.warn("[R3F] Error while unmounting root; teardown may be incomplete:",e)}}function TA(a,e){const n=Ca.get(a),o=Symbol("unmount");if(!n||!pc(n,{type:"unmount",token:o}))return;const r=()=>{var s;if(n.ready.status==="pending"){n.ready.then(r,r);return}if(!pc(n,{type:"dispose",token:o}))return;Ca.delete(a);const u=n.store.getState();u.internal.active=!1,ml(()=>n.unwatchDpr==null?void 0:n.unwatchDpr()),ml(()=>u.events.disconnect==null?void 0:u.events.disconnect()),(s=u.gl)!=null&&s.xr&&ml(()=>u.xr.disconnect()),u.scene&&ml(()=>Ow(u.scene));const c=ml(()=>Jw(u.gl,n.ownsRenderer));gp(c)&&c.then(()=>{})};ho.updateContainer(null,n.fiber,null,()=>{n.state.status!=="closing"||n.state.token!==o||ho.updateContainer(null,n.fiber,null,r)})}const wA=new Set,AA=new Set,CA=new Set;function Hd(a,e){if(a.size)for(const{callback:n}of a.values())n(e)}function Sl(a,e){switch(a){case"before":return Hd(wA,e);case"after":return Hd(AA,e);case"tail":return Hd(CA,e)}}let Wd,Xd;function jh(a,e,n){let o=e.clock.getDelta();e.frameloop==="never"&&typeof a=="number"&&(o=a-e.clock.elapsedTime,e.clock.oldTime=e.clock.elapsedTime,e.clock.elapsedTime=a),Wd=e.internal.subscribers;for(let r=0;r<Wd.length;r++)Xd=Wd[r],Xd.ref.current(Xd.store.getState(),o,n);return!e.internal.priority&&e.gl.render&&e.gl.render(e.scene,e.camera),e.internal.frames=Math.max(0,e.internal.frames-1),e.frameloop==="always"?1:e.internal.frames}let mc=!1,Yh=!1,jd,tv,lo;function u_(a){tv=requestAnimationFrame(u_),mc=!0,jd=0,Sl("before",a),Yh=!0;for(const n of Ca.values()){var e;lo=n.store.getState(),lo.internal.active&&(lo.frameloop==="always"||lo.internal.frames>0)&&!((e=lo.gl.xr)!=null&&e.isPresenting)&&(jd+=jh(a,lo))}if(Yh=!1,Sl("after",a),jd===0)return Sl("tail",a),mc=!1,cancelAnimationFrame(tv)}function Sp(a,e=1){var n;if(!a)return Ca.forEach(o=>Sp(o.store.getState(),e));(n=a.gl.xr)!=null&&n.isPresenting||!a.internal.active||a.frameloop==="never"||(e>1?a.internal.frames=Math.min(60,a.internal.frames+e):Yh?a.internal.frames=2:a.internal.frames=1,mc||(mc=!0,requestAnimationFrame(u_)))}function c_(a,e=!0,n,o){if(e&&Sl("before",a),n)jh(a,n,o);else for(const r of Ca.values())jh(a,r.store.getState());e&&Sl("after",a)}function RA(){var a=Object.create(null);function e(r,s){var u=r.id,c=r.name,d=r.dependencies;d===void 0&&(d=[]);var h=r.init;h===void 0&&(h=function(){});var p=r.getTransferables;if(p===void 0&&(p=null),!a[u])try{d=d.map(function(g){return g&&g.isWorkerModule&&(e(g,function(x){if(x instanceof Error)throw x}),g=a[g.id].value),g}),h=o("<"+c+">.init",h),p&&(p=o("<"+c+">.getTransferables",p));var _=null;typeof h=="function"?_=h.apply(void 0,d):console.error("worker module init function failed to rehydrate"),a[u]={id:u,value:_,getTransferables:p},s(_)}catch(g){g&&g.noLog||console.error(g),s(g)}}function n(r,s){var u,c=r.id,d=r.args;(!a[c]||typeof a[c].value!="function")&&s(new Error("Worker module "+c+": not found or its 'init' did not return a function"));try{var h=(u=a[c]).value.apply(u,d);h&&typeof h.then=="function"?h.then(p,function(_){return s(_ instanceof Error?_:new Error(""+_))}):p(h)}catch(_){s(_)}function p(_){try{var g=a[c].getTransferables&&a[c].getTransferables(_);(!g||!Array.isArray(g)||!g.length)&&(g=void 0),s(_,g)}catch(x){console.error(x),s(x)}}}function o(r,s){var u=void 0;self.troikaDefine=function(d){return u=d};var c=URL.createObjectURL(new Blob(["/** "+r.replace(/\*/g,"")+` **/

troikaDefine(
`+s+`
)`],{type:"application/javascript"}));try{importScripts(c)}catch(d){console.error(d)}return URL.revokeObjectURL(c),delete self.troikaDefine,u}self.addEventListener("message",function(r){var s=r.data,u=s.messageId,c=s.action,d=s.data;try{c==="registerModule"&&e(d,function(h){h instanceof Error?postMessage({messageId:u,success:!1,error:h.message}):postMessage({messageId:u,success:!0,result:{isCallable:typeof h=="function"}})}),c==="callModule"&&n(d,function(h,p){h instanceof Error?postMessage({messageId:u,success:!1,error:h.message}):postMessage({messageId:u,success:!0,result:h},p||void 0)})}catch(h){postMessage({messageId:u,success:!1,error:h.stack})}})}function PA(a){var e=function(){for(var n=[],o=arguments.length;o--;)n[o]=arguments[o];return e._getInitResult().then(function(r){if(typeof r=="function")return r.apply(void 0,n);throw new Error("Worker module function was called but `init` did not return a callable function")})};return e._getInitResult=function(){var n=a.dependencies,o=a.init;n=Array.isArray(n)?n.map(function(s){return s&&(s=s.onMainThread||s,s._getInitResult&&(s=s._getInitResult())),s}):[];var r=Promise.all(n).then(function(s){return o.apply(null,s)});return e._getInitResult=function(){return r},r},e}var f_=function(){var a=!1;if(typeof window<"u"&&typeof window.document<"u")try{var e=new Worker(URL.createObjectURL(new Blob([""],{type:"application/javascript"})));e.terminate(),a=!0}catch(n){console.log("Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: ["+n.message+"]")}return f_=function(){return a},a},UA=0,DA=0,Yd=!1,yl=Object.create(null),bl=Object.create(null),qh=Object.create(null);function To(a){if((!a||typeof a.init!="function")&&!Yd)throw new Error("requires `options.init` function");var e=a.dependencies,n=a.init,o=a.getTransferables,r=a.workerId,s=PA(a);r==null&&(r="#default");var u="workerModule"+ ++UA,c=a.name||u,d=null;e=e&&e.map(function(p){return typeof p=="function"&&!p.workerModuleData&&(Yd=!0,p=To({workerId:r,name:"<"+c+"> function dependency: "+p.name,init:`function(){return (
`+ac(p)+`
)}`}),Yd=!1),p&&p.workerModuleData&&(p=p.workerModuleData),p});function h(){for(var p=[],_=arguments.length;_--;)p[_]=arguments[_];if(!f_())return s.apply(void 0,p);if(!d){d=nv(r,"registerModule",h.workerModuleData);var g=function(){d=null,bl[r].delete(g)};(bl[r]||(bl[r]=new Set)).add(g)}return d.then(function(x){var b=x.isCallable;if(b)return nv(r,"callModule",{id:u,args:p});throw new Error("Worker module function was called but `init` did not return a callable function")})}return h.workerModuleData={isWorkerModule:!0,id:u,name:c,dependencies:e,init:ac(n),getTransferables:o&&ac(o)},h.onMainThread=s,h}function LA(a){bl[a]&&bl[a].forEach(function(e){e()}),yl[a]&&(yl[a].terminate(),delete yl[a])}function ac(a){var e=a.toString();return!/^function/.test(e)&&/^\w+\s*\(/.test(e)&&(e="function "+e),e}function IA(a){var e=yl[a];if(!e){var n=ac(RA);e=yl[a]=new Worker(URL.createObjectURL(new Blob(["/** Worker Module Bootstrap: "+a.replace(/\*/g,"")+` **/

;(`+n+")()"],{type:"application/javascript"}))),e.onmessage=function(o){var r=o.data,s=r.messageId,u=qh[s];if(!u)throw new Error("WorkerModule response with empty or unknown messageId");delete qh[s],u(r)}}return e}function nv(a,e,n){return new Promise(function(o,r){var s=++DA;qh[s]=function(u){u.success?o(u.result):r(new Error("Error in worker "+e+" call: "+u.error))},IA(a).postMessage({messageId:s,action:e,data:n})})}function d_(){var a=(function(e){function n(J,ne,j,$,ie,F,Y,H){var K=1-Y;H.x=K*K*J+2*K*Y*j+Y*Y*ie,H.y=K*K*ne+2*K*Y*$+Y*Y*F}function o(J,ne,j,$,ie,F,Y,H,K,te){var _e=1-K;te.x=_e*_e*_e*J+3*_e*_e*K*j+3*_e*K*K*ie+K*K*K*Y,te.y=_e*_e*_e*ne+3*_e*_e*K*$+3*_e*K*K*F+K*K*K*H}function r(J,ne){for(var j=/([MLQCZ])([^MLQCZ]*)/g,$,ie,F,Y,H;$=j.exec(J);){var K=$[2].replace(/^\s*|\s*$/g,"").split(/[,\s]+/).map(function(te){return parseFloat(te)});switch($[1]){case"M":Y=ie=K[0],H=F=K[1];break;case"L":(K[0]!==Y||K[1]!==H)&&ne("L",Y,H,Y=K[0],H=K[1]);break;case"Q":{ne("Q",Y,H,Y=K[2],H=K[3],K[0],K[1]);break}case"C":{ne("C",Y,H,Y=K[4],H=K[5],K[0],K[1],K[2],K[3]);break}case"Z":(Y!==ie||H!==F)&&ne("L",Y,H,ie,F);break}}}function s(J,ne,j){j===void 0&&(j=16);var $={x:0,y:0};r(J,function(ie,F,Y,H,K,te,_e,Se,ye){switch(ie){case"L":ne(F,Y,H,K);break;case"Q":{for(var be=F,Ge=Y,je=1;je<j;je++)n(F,Y,te,_e,H,K,je/(j-1),$),ne(be,Ge,$.x,$.y),be=$.x,Ge=$.y;break}case"C":{for(var Fe=F,Le=Y,We=1;We<j;We++)o(F,Y,te,_e,Se,ye,H,K,We/(j-1),$),ne(Fe,Le,$.x,$.y),Fe=$.x,Le=$.y;break}}})}var u="precision highp float;attribute vec2 aUV;varying vec2 vUV;void main(){vUV=aUV;gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",c="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){gl_FragColor=texture2D(tex,vUV);}",d=new WeakMap,h={premultipliedAlpha:!1,preserveDrawingBuffer:!0,antialias:!1,depth:!1};function p(J,ne){var j=J.getContext?J.getContext("webgl",h):J,$=d.get(j);if(!$){let _e=function(Fe){var Le=F[Fe];if(!Le&&(Le=F[Fe]=j.getExtension(Fe),!Le))throw new Error(Fe+" not supported");return Le},Se=function(Fe,Le){var We=j.createShader(Le);return j.shaderSource(We,Fe),j.compileShader(We),We},ye=function(Fe,Le,We,B){if(!Y[Fe]){var Ve={},Ie={},xe=j.createProgram();j.attachShader(xe,Se(Le,j.VERTEX_SHADER)),j.attachShader(xe,Se(We,j.FRAGMENT_SHADER)),j.linkProgram(xe),Y[Fe]={program:xe,transaction:function(N){j.useProgram(xe),N({setUniform:function(q,de){for(var oe=[],se=arguments.length-2;se-- >0;)oe[se]=arguments[se+2];var Pe=Ie[de]||(Ie[de]=j.getUniformLocation(xe,de));j["uniform"+q].apply(j,[Pe].concat(oe))},setAttribute:function(q,de,oe,se,Pe){var we=Ve[q];we||(we=Ve[q]={buf:j.createBuffer(),loc:j.getAttribLocation(xe,q),data:null}),j.bindBuffer(j.ARRAY_BUFFER,we.buf),j.vertexAttribPointer(we.loc,de,j.FLOAT,!1,0,0),j.enableVertexAttribArray(we.loc),ie?j.vertexAttribDivisor(we.loc,se):_e("ANGLE_instanced_arrays").vertexAttribDivisorANGLE(we.loc,se),Pe!==we.data&&(j.bufferData(j.ARRAY_BUFFER,Pe,oe),we.data=Pe)}})}}}Y[Fe].transaction(B)},be=function(Fe,Le){K++;try{j.activeTexture(j.TEXTURE0+K);var We=H[Fe];We||(We=H[Fe]=j.createTexture(),j.bindTexture(j.TEXTURE_2D,We),j.texParameteri(j.TEXTURE_2D,j.TEXTURE_MIN_FILTER,j.NEAREST),j.texParameteri(j.TEXTURE_2D,j.TEXTURE_MAG_FILTER,j.NEAREST)),j.bindTexture(j.TEXTURE_2D,We),Le(We,K)}finally{K--}},Ge=function(Fe,Le,We){var B=j.createFramebuffer();te.push(B),j.bindFramebuffer(j.FRAMEBUFFER,B),j.activeTexture(j.TEXTURE0+Le),j.bindTexture(j.TEXTURE_2D,Fe),j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Fe,0);try{We(B)}finally{j.deleteFramebuffer(B),j.bindFramebuffer(j.FRAMEBUFFER,te[--te.length-1]||null)}},je=function(){F={},Y={},H={},K=-1,te.length=0};var ie=typeof WebGL2RenderingContext<"u"&&j instanceof WebGL2RenderingContext,F={},Y={},H={},K=-1,te=[];j.canvas.addEventListener("webglcontextlost",function(Fe){je(),Fe.preventDefault()},!1),d.set(j,$={gl:j,isWebGL2:ie,getExtension:_e,withProgram:ye,withTexture:be,withTextureFramebuffer:Ge,handleContextLoss:je})}ne($)}function _(J,ne,j,$,ie,F,Y,H){Y===void 0&&(Y=15),H===void 0&&(H=null),p(J,function(K){var te=K.gl,_e=K.withProgram,Se=K.withTexture;Se("copy",function(ye,be){te.texImage2D(te.TEXTURE_2D,0,te.RGBA,ie,F,0,te.RGBA,te.UNSIGNED_BYTE,ne),_e("copy",u,c,function(Ge){var je=Ge.setUniform,Fe=Ge.setAttribute;Fe("aUV",2,te.STATIC_DRAW,0,new Float32Array([0,0,2,0,0,2])),je("1i","image",be),te.bindFramebuffer(te.FRAMEBUFFER,H||null),te.disable(te.BLEND),te.colorMask(Y&8,Y&4,Y&2,Y&1),te.viewport(j,$,ie,F),te.scissor(j,$,ie,F),te.drawArrays(te.TRIANGLES,0,3)})})})}function g(J,ne,j){var $=J.width,ie=J.height;p(J,function(F){var Y=F.gl,H=new Uint8Array($*ie*4);Y.readPixels(0,0,$,ie,Y.RGBA,Y.UNSIGNED_BYTE,H),J.width=ne,J.height=j,_(Y,H,0,0,$,ie)})}var x=Object.freeze({__proto__:null,withWebGLContext:p,renderImageData:_,resizeWebGLCanvasWithoutClearing:g});function b(J,ne,j,$,ie,F){F===void 0&&(F=1);var Y=new Uint8Array(J*ne),H=$[2]-$[0],K=$[3]-$[1],te=[];s(j,function(Fe,Le,We,B){te.push({x1:Fe,y1:Le,x2:We,y2:B,minX:Math.min(Fe,We),minY:Math.min(Le,B),maxX:Math.max(Fe,We),maxY:Math.max(Le,B)})}),te.sort(function(Fe,Le){return Fe.maxX-Le.maxX});for(var _e=0;_e<J;_e++)for(var Se=0;Se<ne;Se++){var ye=Ge($[0]+H*(_e+.5)/J,$[1]+K*(Se+.5)/ne),be=Math.pow(1-Math.abs(ye)/ie,F)/2;ye<0&&(be=1-be),be=Math.max(0,Math.min(255,Math.round(be*255))),Y[Se*J+_e]=be}return Y;function Ge(Fe,Le){for(var We=1/0,B=1/0,Ve=te.length;Ve--;){var Ie=te[Ve];if(Ie.maxX+B<=Fe)break;if(Fe+B>Ie.minX&&Le-B<Ie.maxY&&Le+B>Ie.minY){var xe=S(Fe,Le,Ie.x1,Ie.y1,Ie.x2,Ie.y2);xe<We&&(We=xe,B=Math.sqrt(We))}}return je(Fe,Le)&&(B=-B),B}function je(Fe,Le){for(var We=0,B=te.length;B--;){var Ve=te[B];if(Ve.maxX<=Fe)break;var Ie=Ve.y1>Le!=Ve.y2>Le&&Fe<(Ve.x2-Ve.x1)*(Le-Ve.y1)/(Ve.y2-Ve.y1)+Ve.x1;Ie&&(We+=Ve.y1<Ve.y2?1:-1)}return We!==0}}function E(J,ne,j,$,ie,F,Y,H,K,te){F===void 0&&(F=1),H===void 0&&(H=0),K===void 0&&(K=0),te===void 0&&(te=0),y(J,ne,j,$,ie,F,Y,null,H,K,te)}function y(J,ne,j,$,ie,F,Y,H,K,te,_e){F===void 0&&(F=1),K===void 0&&(K=0),te===void 0&&(te=0),_e===void 0&&(_e=0);for(var Se=b(J,ne,j,$,ie,F),ye=new Uint8Array(Se.length*4),be=0;be<Se.length;be++)ye[be*4+_e]=Se[be];_(Y,ye,K,te,J,ne,1<<3-_e,H)}function S(J,ne,j,$,ie,F){var Y=ie-j,H=F-$,K=Y*Y+H*H,te=K?Math.max(0,Math.min(1,((J-j)*Y+(ne-$)*H)/K)):0,_e=J-(j+te*Y),Se=ne-($+te*H);return _e*_e+Se*Se}var w=Object.freeze({__proto__:null,generate:b,generateIntoCanvas:E,generateIntoFramebuffer:y}),R="precision highp float;uniform vec4 uGlyphBounds;attribute vec2 aUV;attribute vec4 aLineSegment;varying vec4 vLineSegment;varying vec2 vGlyphXY;void main(){vLineSegment=aLineSegment;vGlyphXY=mix(uGlyphBounds.xy,uGlyphBounds.zw,aUV);gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",A="precision highp float;uniform vec4 uGlyphBounds;uniform float uMaxDistance;uniform float uExponent;varying vec4 vLineSegment;varying vec2 vGlyphXY;float absDistToSegment(vec2 point,vec2 lineA,vec2 lineB){vec2 lineDir=lineB-lineA;float lenSq=dot(lineDir,lineDir);float t=lenSq==0.0 ? 0.0 : clamp(dot(point-lineA,lineDir)/lenSq,0.0,1.0);vec2 linePt=lineA+t*lineDir;return distance(point,linePt);}void main(){vec4 seg=vLineSegment;vec2 p=vGlyphXY;float dist=absDistToSegment(p,seg.xy,seg.zw);float val=pow(1.0-clamp(dist/uMaxDistance,0.0,1.0),uExponent)*0.5;bool crossing=(seg.y>p.y!=seg.w>p.y)&&(p.x<(seg.z-seg.x)*(p.y-seg.y)/(seg.w-seg.y)+seg.x);bool crossingUp=crossing&&vLineSegment.y<vLineSegment.w;gl_FragColor=vec4(crossingUp ? 1.0/255.0 : 0.0,crossing&&!crossingUp ? 1.0/255.0 : 0.0,0.0,val);}",L="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){vec4 color=texture2D(tex,vUV);bool inside=color.r!=color.g;float val=inside ? 1.0-color.a : color.a;gl_FragColor=vec4(val);}",I=new Float32Array([0,0,2,0,0,2]),D=null,M=!1,U={},X=new WeakMap;function z(J){if(!M&&!Z(J))throw new Error("WebGL generation not supported")}function O(J,ne,j,$,ie,F,Y){if(F===void 0&&(F=1),Y===void 0&&(Y=null),!Y&&(Y=D,!Y)){var H=typeof OffscreenCanvas=="function"?new OffscreenCanvas(1,1):typeof document<"u"?document.createElement("canvas"):null;if(!H)throw new Error("OffscreenCanvas or DOM canvas not supported");Y=D=H.getContext("webgl",{depth:!1})}z(Y);var K=new Uint8Array(J*ne*4);p(Y,function(ye){var be=ye.gl,Ge=ye.withTexture,je=ye.withTextureFramebuffer;Ge("readable",function(Fe,Le){be.texImage2D(be.TEXTURE_2D,0,be.RGBA,J,ne,0,be.RGBA,be.UNSIGNED_BYTE,null),je(Fe,Le,function(We){G(J,ne,j,$,ie,F,be,We,0,0,0),be.readPixels(0,0,J,ne,be.RGBA,be.UNSIGNED_BYTE,K)})})});for(var te=new Uint8Array(J*ne),_e=0,Se=0;_e<K.length;_e+=4)te[Se++]=K[_e];return te}function V(J,ne,j,$,ie,F,Y,H,K,te){F===void 0&&(F=1),H===void 0&&(H=0),K===void 0&&(K=0),te===void 0&&(te=0),G(J,ne,j,$,ie,F,Y,null,H,K,te)}function G(J,ne,j,$,ie,F,Y,H,K,te,_e){F===void 0&&(F=1),K===void 0&&(K=0),te===void 0&&(te=0),_e===void 0&&(_e=0),z(Y);var Se=[];s(j,function(ye,be,Ge,je){Se.push(ye,be,Ge,je)}),Se=new Float32Array(Se),p(Y,function(ye){var be=ye.gl,Ge=ye.isWebGL2,je=ye.getExtension,Fe=ye.withProgram,Le=ye.withTexture,We=ye.withTextureFramebuffer,B=ye.handleContextLoss;if(Le("rawDistances",function(Ve,Ie){(J!==Ve._lastWidth||ne!==Ve._lastHeight)&&be.texImage2D(be.TEXTURE_2D,0,be.RGBA,Ve._lastWidth=J,Ve._lastHeight=ne,0,be.RGBA,be.UNSIGNED_BYTE,null),Fe("main",R,A,function(xe){var De=xe.setAttribute,N=xe.setUniform,T=!Ge&&je("ANGLE_instanced_arrays"),q=!Ge&&je("EXT_blend_minmax");De("aUV",2,be.STATIC_DRAW,0,I),De("aLineSegment",4,be.DYNAMIC_DRAW,1,Se),N.apply(void 0,["4f","uGlyphBounds"].concat($)),N("1f","uMaxDistance",ie),N("1f","uExponent",F),We(Ve,Ie,function(de){be.enable(be.BLEND),be.colorMask(!0,!0,!0,!0),be.viewport(0,0,J,ne),be.scissor(0,0,J,ne),be.blendFunc(be.ONE,be.ONE),be.blendEquationSeparate(be.FUNC_ADD,Ge?be.MAX:q.MAX_EXT),be.clear(be.COLOR_BUFFER_BIT),Ge?be.drawArraysInstanced(be.TRIANGLES,0,3,Se.length/4):T.drawArraysInstancedANGLE(be.TRIANGLES,0,3,Se.length/4)})}),Fe("post",u,L,function(xe){xe.setAttribute("aUV",2,be.STATIC_DRAW,0,I),xe.setUniform("1i","tex",Ie),be.bindFramebuffer(be.FRAMEBUFFER,H),be.disable(be.BLEND),be.colorMask(_e===0,_e===1,_e===2,_e===3),be.viewport(K,te,J,ne),be.scissor(K,te,J,ne),be.drawArrays(be.TRIANGLES,0,3)})}),be.isContextLost())throw B(),new Error("webgl context lost")})}function Z(J){var ne=!J||J===D?U:J.canvas||J,j=X.get(ne);if(j===void 0){M=!0;var $=null;try{var ie=[97,106,97,61,99,137,118,80,80,118,137,99,61,97,106,97],F=O(4,4,"M8,8L16,8L24,24L16,24Z",[0,0,32,32],24,1,J);j=F&&ie.length===F.length&&F.every(function(Y,H){return Y===ie[H]}),j||($="bad trial run results",console.info(ie,F))}catch(Y){j=!1,$=Y.message}$&&console.warn("WebGL SDF generation not supported:",$),M=!1,X.set(ne,j)}return j}var k=Object.freeze({__proto__:null,generate:O,generateIntoCanvas:V,generateIntoFramebuffer:G,isSupported:Z});function W(J,ne,j,$,ie,F){ie===void 0&&(ie=Math.max($[2]-$[0],$[3]-$[1])/2),F===void 0&&(F=1);try{return O.apply(k,arguments)}catch(Y){return console.info("WebGL SDF generation failed, falling back to JS",Y),b.apply(w,arguments)}}function ae(J,ne,j,$,ie,F,Y,H,K,te){ie===void 0&&(ie=Math.max($[2]-$[0],$[3]-$[1])/2),F===void 0&&(F=1),H===void 0&&(H=0),K===void 0&&(K=0),te===void 0&&(te=0);try{return V.apply(k,arguments)}catch(_e){return console.info("WebGL SDF generation failed, falling back to JS",_e),E.apply(w,arguments)}}return e.forEachPathCommand=r,e.generate=W,e.generateIntoCanvas=ae,e.javascript=w,e.pathToLineSegments=s,e.webgl=k,e.webglUtils=x,Object.defineProperty(e,"__esModule",{value:!0}),e})({});return a}function FA(){var a=(function(e){var n={R:"13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",EN:"1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",ES:"17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",ET:"z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",AN:"16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",CS:"18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",B:"a,3,f+2,2v,690",S:"9,2,k",WS:"c,k,4f4,1vk+a,u,1j,335",ON:"x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",BN:"0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",NSM:"lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",AL:"16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",LRO:"6ct",RLO:"6cu",LRE:"6cq",RLE:"6cr",PDF:"6cs",LRI:"6ee",RLI:"6ef",FSI:"6eg",PDI:"6eh"},o={},r={};o.L=1,r[1]="L",Object.keys(n).forEach(function(B,Ve){o[B]=1<<Ve+1,r[o[B]]=B}),Object.freeze(o);var s=o.LRI|o.RLI|o.FSI,u=o.L|o.R|o.AL,c=o.B|o.S|o.WS|o.ON|o.FSI|o.LRI|o.RLI|o.PDI,d=o.BN|o.RLE|o.LRE|o.RLO|o.LRO|o.PDF,h=o.S|o.WS|o.B|s|o.PDI|d,p=null;function _(){if(!p){p=new Map;var B=0;for(var Ve in n)if(n.hasOwnProperty(Ve))for(var Ie=n[Ve],xe="",De=void 0,N=!1,T=0,q=0;q<=Ie.length+1;q+=1){var de=Ie[q];if(de!==","&&q!==Ie.length)de==="+"?(N=!0,T=B=T+parseInt(xe,36),xe=""):xe+=de;else{N?De=B+parseInt(xe,36):(T=B=T+parseInt(xe,36),De=B),N=!1,xe="",T=De;for(var oe=B;oe<De+1;oe+=1)p.set(oe,o[Ve])}}}}function g(B){return _(),p.get(B.codePointAt(0))||o.L}function x(B){return r[g(B)]}var b={pairs:"14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",canonical:"6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye"};function E(B,Ve){var Ie=36,xe=0,De=new Map,N=Ve&&new Map,T;return B.split(",").forEach(function q(de){if(de.indexOf("+")!==-1)for(var oe=+de;oe--;)q(T);else{T=de;var se=de.split(">"),Pe=se[0],we=se[1];Pe=String.fromCodePoint(xe+=parseInt(Pe,Ie)),we=String.fromCodePoint(xe+=parseInt(we,Ie)),De.set(Pe,we),Ve&&N.set(we,Pe)}}),{map:De,reverseMap:N}}var y,S,w;function R(){if(!y){var B=E(b.pairs,!0),Ve=B.map,Ie=B.reverseMap;y=Ve,S=Ie,w=E(b.canonical,!1).map}}function A(B){return R(),y.get(B)||null}function L(B){return R(),S.get(B)||null}function I(B){return R(),w.get(B)||null}var D=o.L,M=o.R,U=o.EN,X=o.ES,z=o.ET,O=o.AN,V=o.CS,G=o.B,Z=o.S,k=o.ON,W=o.BN,ae=o.NSM,J=o.AL,ne=o.LRO,j=o.RLO,$=o.LRE,ie=o.RLE,F=o.PDF,Y=o.LRI,H=o.RLI,K=o.FSI,te=o.PDI;function _e(B,Ve){for(var Ie=125,xe=new Uint32Array(B.length),De=0;De<B.length;De++)xe[De]=g(B[De]);var N=new Map;function T(In,oi){var En=xe[In];xe[In]=oi,N.set(En,N.get(En)-1),En&c&&N.set(c,N.get(c)-1),N.set(oi,(N.get(oi)||0)+1),oi&c&&N.set(c,(N.get(c)||0)+1)}for(var q=new Uint8Array(B.length),de=new Map,oe=[],se=null,Pe=0;Pe<B.length;Pe++)se||oe.push(se={start:Pe,end:B.length-1,level:Ve==="rtl"?1:Ve==="ltr"?0:Io(Pe,!1)}),xe[Pe]&G&&(se.end=Pe,se=null);for(var we=ie|$|j|ne|s|te|F|G,ze=function(In){return In+(In&1?1:2)},Ze=function(In){return In+(In&1?2:1)},Me=0;Me<oe.length;Me++){se=oe[Me];var Te=[{_level:se.level,_override:0,_isolate:0}],Ae=void 0,Be=0,Ne=0,lt=0;N.clear();for(var ee=se.start;ee<=se.end;ee++){var Ee=xe[ee];if(Ae=Te[Te.length-1],N.set(Ee,(N.get(Ee)||0)+1),Ee&c&&N.set(c,(N.get(c)||0)+1),Ee&we)if(Ee&(ie|$)){q[ee]=Ae._level;var Re=(Ee===ie?Ze:ze)(Ae._level);Re<=Ie&&!Be&&!Ne?Te.push({_level:Re,_override:0,_isolate:0}):Be||Ne++}else if(Ee&(j|ne)){q[ee]=Ae._level;var Ke=(Ee===j?Ze:ze)(Ae._level);Ke<=Ie&&!Be&&!Ne?Te.push({_level:Ke,_override:Ee&j?M:D,_isolate:0}):Be||Ne++}else if(Ee&s){Ee&K&&(Ee=Io(ee+1,!0)===1?H:Y),q[ee]=Ae._level,Ae._override&&T(ee,Ae._override);var Ce=(Ee===H?Ze:ze)(Ae._level);Ce<=Ie&&Be===0&&Ne===0?(lt++,Te.push({_level:Ce,_override:0,_isolate:1,_isolInitIndex:ee})):Be++}else if(Ee&te){if(Be>0)Be--;else if(lt>0){for(Ne=0;!Te[Te.length-1]._isolate;)Te.pop();var ue=Te[Te.length-1]._isolInitIndex;ue!=null&&(de.set(ue,ee),de.set(ee,ue)),Te.pop(),lt--}Ae=Te[Te.length-1],q[ee]=Ae._level,Ae._override&&T(ee,Ae._override)}else Ee&F?(Be===0&&(Ne>0?Ne--:!Ae._isolate&&Te.length>1&&(Te.pop(),Ae=Te[Te.length-1])),q[ee]=Ae._level):Ee&G&&(q[ee]=se.level);else q[ee]=Ae._level,Ae._override&&Ee!==W&&T(ee,Ae._override)}for(var He=[],nt=null,tt=se.start;tt<=se.end;tt++){var st=xe[tt];if(!(st&d)){var Wt=q[tt],kt=st&s,Kt=st===te;nt&&Wt===nt._level?(nt._end=tt,nt._endsWithIsolInit=kt):He.push(nt={_start:tt,_end:tt,_level:Wt,_startsWithPDI:Kt,_endsWithIsolInit:kt})}}for(var yn=[],bn=0;bn<He.length;bn++){var Zn=He[bn];if(!Zn._startsWithPDI||Zn._startsWithPDI&&!de.has(Zn._start)){for(var ii=[nt=Zn],un=void 0;nt&&nt._endsWithIsolInit&&(un=de.get(nt._end))!=null;)for(var on=bn+1;on<He.length;on++)if(He[on]._start===un){ii.push(nt=He[on]);break}for(var en=[],vi=0;vi<ii.length;vi++)for(var Ui=ii[vi],Gi=Ui._start;Gi<=Ui._end;Gi++)en.push(Gi);for(var nr=q[en[0]],_i=se.level,ir=en[0]-1;ir>=0;ir--)if(!(xe[ir]&d)){_i=q[ir];break}var rr=en[en.length-1],Pa=q[rr],Jr=se.level;if(!(xe[rr]&s)){for(var Qn=rr+1;Qn<=se.end;Qn++)if(!(xe[Qn]&d)){Jr=q[Qn];break}}yn.push({_seqIndices:en,_sosType:Math.max(_i,nr)%2?M:D,_eosType:Math.max(Jr,Pa)%2?M:D})}}for(var ri=0;ri<yn.length;ri++){var Vi=yn[ri],C=Vi._seqIndices,re=Vi._sosType,ge=Vi._eosType,fe=q[C[0]]&1?M:D;if(N.get(ae))for(var ce=0;ce<C.length;ce++){var qe=C[ce];if(xe[qe]&ae){for(var Je=re,Xe=ce-1;Xe>=0;Xe--)if(!(xe[C[Xe]]&d)){Je=xe[C[Xe]];break}T(qe,Je&(s|te)?k:Je)}}if(N.get(U))for(var $e=0;$e<C.length;$e++){var at=C[$e];if(xe[at]&U)for(var dt=$e-1;dt>=-1;dt--){var ut=dt===-1?re:xe[C[dt]];if(ut&u){ut===J&&T(at,O);break}}}if(N.get(J))for(var et=0;et<C.length;et++){var Et=C[et];xe[Et]&J&&T(Et,M)}if(N.get(X)||N.get(V))for(var Bt=1;Bt<C.length-1;Bt++){var zt=C[Bt];if(xe[zt]&(X|V)){for(var ot=0,Zt=0,rt=Bt-1;rt>=0&&(ot=xe[C[rt]],!!(ot&d));rt--);for(var cn=Bt+1;cn<C.length&&(Zt=xe[C[cn]],!!(Zt&d));cn++);ot===Zt&&(xe[zt]===X?ot===U:ot&(U|O))&&T(zt,ot)}}if(N.get(U))for(var mt=0;mt<C.length;mt++){var Jn=C[mt];if(xe[Jn]&U){for(var vn=mt-1;vn>=0&&xe[C[vn]]&(z|d);vn--)T(C[vn],U);for(mt++;mt<C.length&&xe[C[mt]]&(z|d|U);mt++)xe[C[mt]]!==U&&T(C[mt],U)}}if(N.get(z)||N.get(X)||N.get(V))for(var Dn=0;Dn<C.length;Dn++){var xi=C[Dn];if(xe[xi]&(z|X|V)){T(xi,k);for(var ht=Dn-1;ht>=0&&xe[C[ht]]&d;ht--)T(C[ht],k);for(var _t=Dn+1;_t<C.length&&xe[C[_t]]&d;_t++)T(C[_t],k)}}if(N.get(U))for(var Ln=0,jt=re;Ln<C.length;Ln++){var Hn=C[Ln],ai=xe[Hn];ai&U?jt===D&&T(Hn,D):ai&u&&(jt=ai)}if(N.get(c)){var Mn=M|U|O,Ua=Mn|D,$r=[];{for(var ar=[],Cr=0;Cr<C.length;Cr++)if(xe[C[Cr]]&c){var ea=B[C[Cr]],wo=void 0;if(A(ea)!==null)if(ar.length<63)ar.push({char:ea,seqIndex:Cr});else break;else if((wo=L(ea))!==null)for(var ta=ar.length-1;ta>=0;ta--){var hs=ar[ta].char;if(hs===wo||hs===L(I(ea))||A(I(hs))===ea){$r.push([ar[ta].seqIndex,Cr]),ar.length=ta;break}}}$r.sort(function(In,oi){return In[0]-oi[0]})}for(var ps=0;ps<$r.length;ps++){for(var ms=$r[ps],Da=ms[0],Ao=ms[1],Co=!1,si=0,gs=Da+1;gs<Ao;gs++){var vs=C[gs];if(xe[vs]&Ua){Co=!0;var Ro=xe[vs]&Mn?M:D;if(Ro===fe){si=Ro;break}}}if(Co&&!si){si=re;for(var _s=Da-1;_s>=0;_s--){var Po=C[_s];if(xe[Po]&Ua){var Uo=xe[Po]&Mn?M:D;Uo!==fe?si=Uo:si=fe;break}}}if(si){if(xe[C[Da]]=xe[C[Ao]]=si,si!==fe){for(var na=Da+1;na<C.length;na++)if(!(xe[C[na]]&d)){g(B[C[na]])&ae&&(xe[C[na]]=si);break}}if(si!==fe){for(var La=Ao+1;La<C.length;La++)if(!(xe[C[La]]&d)){g(B[C[La]])&ae&&(xe[C[La]]=si);break}}}}for(var Hi=0;Hi<C.length;Hi++)if(xe[C[Hi]]&c){for(var Rr=Hi,xs=Hi,ia=re,sr=Hi-1;sr>=0;sr--)if(xe[C[sr]]&d)Rr=sr;else{ia=xe[C[sr]]&Mn?M:D;break}for(var Do=ge,Pr=Hi+1;Pr<C.length;Pr++)if(xe[C[Pr]]&(c|d))xs=Pr;else{Do=xe[C[Pr]]&Mn?M:D;break}for(var Lo=Rr;Lo<=xs;Lo++)xe[C[Lo]]=ia===Do?ia:fe;Hi=xs}}}for(var Wn=se.start;Wn<=se.end;Wn++){var Il=q[Wn],Ia=xe[Wn];if(Il&1?Ia&(D|U|O)&&q[Wn]++:Ia&M?q[Wn]++:Ia&(O|U)&&(q[Wn]+=2),Ia&d&&(q[Wn]=Wn===0?se.level:q[Wn-1]),Wn===se.end||g(B[Wn])&(Z|G))for(var Fa=Wn;Fa>=0&&g(B[Fa])&h;Fa--)q[Fa]=se.level}}return{levels:q,paragraphs:oe};function Io(In,oi){for(var En=In;En<B.length;En++){var Wi=xe[En];if(Wi&(M|J))return 1;if(Wi&(G|D)||oi&&Wi===te)return 0;if(Wi&s){var No=Fo(En);En=No===-1?B.length:No}}return 0}function Fo(In){for(var oi=1,En=In+1;En<B.length;En++){var Wi=xe[En];if(Wi&G)break;if(Wi&te){if(--oi===0)return En}else Wi&s&&oi++}return-1}}var Se="14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1",ye;function be(){if(!ye){var B=E(Se,!0),Ve=B.map,Ie=B.reverseMap;Ie.forEach(function(xe,De){Ve.set(De,xe)}),ye=Ve}}function Ge(B){return be(),ye.get(B)||null}function je(B,Ve,Ie,xe){var De=B.length;Ie=Math.max(0,Ie==null?0:+Ie),xe=Math.min(De-1,xe==null?De-1:+xe);for(var N=new Map,T=Ie;T<=xe;T++)if(Ve[T]&1){var q=Ge(B[T]);q!==null&&N.set(T,q)}return N}function Fe(B,Ve,Ie,xe){var De=B.length;Ie=Math.max(0,Ie==null?0:+Ie),xe=Math.min(De-1,xe==null?De-1:+xe);var N=[];return Ve.paragraphs.forEach(function(T){var q=Math.max(Ie,T.start),de=Math.min(xe,T.end);if(q<de){for(var oe=Ve.levels.slice(q,de+1),se=de;se>=q&&g(B[se])&h;se--)oe[se]=T.level;for(var Pe=T.level,we=1/0,ze=0;ze<oe.length;ze++){var Ze=oe[ze];Ze>Pe&&(Pe=Ze),Ze<we&&(we=Ze|1)}for(var Me=Pe;Me>=we;Me--)for(var Te=0;Te<oe.length;Te++)if(oe[Te]>=Me){for(var Ae=Te;Te+1<oe.length&&oe[Te+1]>=Me;)Te++;Te>Ae&&N.push([Ae+q,Te+q])}}}),N}function Le(B,Ve,Ie,xe){var De=We(B,Ve,Ie,xe),N=[].concat(B);return De.forEach(function(T,q){N[q]=(Ve.levels[T]&1?Ge(B[T]):null)||B[T]}),N.join("")}function We(B,Ve,Ie,xe){for(var De=Fe(B,Ve,Ie,xe),N=[],T=0;T<B.length;T++)N[T]=T;return De.forEach(function(q){for(var de=q[0],oe=q[1],se=N.slice(de,oe+1),Pe=se.length;Pe--;)N[oe-Pe]=se[Pe]}),N}return e.closingToOpeningBracket=L,e.getBidiCharType=g,e.getBidiCharTypeName=x,e.getCanonicalBracket=I,e.getEmbeddingLevels=_e,e.getMirroredCharacter=Ge,e.getMirroredCharactersMap=je,e.getReorderSegments=Fe,e.getReorderedIndices=We,e.getReorderedString=Le,e.openingToClosingBracket=A,Object.defineProperty(e,"__esModule",{value:!0}),e})({});return a}const h_=/\bvoid\s+main\s*\(\s*\)\s*{/g;function Kh(a){const e=/^[ \t]*#include +<([\w\d./]+)>/gm;function n(o,r){let s=yt[r];return s?Kh(s):o}return a.replace(e,n)}const Gn=[];for(let a=0;a<256;a++)Gn[a]=(a<16?"0":"")+a.toString(16);function NA(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,o=Math.random()*4294967295|0;return(Gn[a&255]+Gn[a>>8&255]+Gn[a>>16&255]+Gn[a>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[n&63|128]+Gn[n>>8&255]+"-"+Gn[n>>16&255]+Gn[n>>24&255]+Gn[o&255]+Gn[o>>8&255]+Gn[o>>16&255]+Gn[o>>24&255]).toUpperCase()}const ns=Object.assign||function(){let a=arguments[0];for(let e=1,n=arguments.length;e<n;e++){let o=arguments[e];if(o)for(let r in o)Object.prototype.hasOwnProperty.call(o,r)&&(a[r]=o[r])}return a},OA=Date.now(),iv=new WeakMap,rv=new Map;let kA=1e10;function Zh(a,e){const n=VA(e);let o=iv.get(a);if(o||iv.set(a,o=Object.create(null)),o[n])return new o[n];const r=`_onBeforeCompile${n}`,s=function(h,p){a.onBeforeCompile.call(this,h,p);const _=this.customProgramCacheKey()+"|"+h.vertexShader+"|"+h.fragmentShader;let g=rv[_];if(!g){const x=BA(this,h,e,n);g=rv[_]=x}h.vertexShader=g.vertexShader,h.fragmentShader=g.fragmentShader,ns(h.uniforms,this.uniforms),e.timeUniform&&(h.uniforms[e.timeUniform]={get value(){return Date.now()-OA}}),this[r]&&this[r](h)},u=function(){return c(e.chained?a:a.clone())},c=function(h){const p=Object.create(h,d);return Object.defineProperty(p,"baseMaterial",{value:a}),Object.defineProperty(p,"id",{value:kA++}),p.uuid=NA(),p.uniforms=ns({},h.uniforms,e.uniforms),p.defines=ns({},h.defines,e.defines),p.defines[`TROIKA_DERIVED_MATERIAL_${n}`]="",p.extensions=ns({},h.extensions,e.extensions),p._listeners=void 0,p},d={constructor:{value:u},isDerivedMaterial:{value:!0},type:{get:()=>a.type,set:h=>{a.type=h}},isDerivedFrom:{writable:!0,configurable:!0,value:function(h){const p=this.baseMaterial;return h===p||p.isDerivedMaterial&&p.isDerivedFrom(h)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return a.customProgramCacheKey()+"|"+n}},onBeforeCompile:{get(){return s},set(h){this[r]=h}},copy:{writable:!0,configurable:!0,value:function(h){return a.copy.call(this,h),!a.isShaderMaterial&&!a.isDerivedMaterial&&(ns(this.extensions,h.extensions),ns(this.defines,h.defines),ns(this.uniforms,Wv.clone(h.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){const h=new a.constructor;return c(h).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let h=this._depthMaterial;return h||(h=this._depthMaterial=Zh(a.isDerivedMaterial?a.getDepthMaterial():new Xv({depthPacking:U1}),e),h.defines.IS_DEPTH_MATERIAL="",h.uniforms=this.uniforms),h}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let h=this._distanceMaterial;return h||(h=this._distanceMaterial=Zh(a.isDerivedMaterial?a.getDistanceMaterial():new jv,e),h.defines.IS_DISTANCE_MATERIAL="",h.uniforms=this.uniforms),h}},dispose:{writable:!0,configurable:!0,value(){const{_depthMaterial:h,_distanceMaterial:p}=this;h&&h.dispose(),p&&p.dispose(),a.dispose.call(this)}}};return o[n]=u,new u}function BA(a,{vertexShader:e,fragmentShader:n},o,r){let{vertexDefs:s,vertexMainIntro:u,vertexMainOutro:c,vertexTransform:d,fragmentDefs:h,fragmentMainIntro:p,fragmentMainOutro:_,fragmentColorTransform:g,customRewriter:x,timeUniform:b}=o;if(s=s||"",u=u||"",c=c||"",h=h||"",p=p||"",_=_||"",(d||x)&&(e=Kh(e)),(g||x)&&(n=n.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),n=Kh(n)),x){let E=x({vertexShader:e,fragmentShader:n});e=E.vertexShader,n=E.fragmentShader}if(g){let E=[];n=n.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,y=>(E.push(y),"")),_=`${g}
${E.join(`
`)}
${_}`}if(b){const E=`
uniform float ${b};
`;s=E+s,h=E+h}return d&&(e=`vec3 troika_position_${r};
vec3 troika_normal_${r};
vec2 troika_uv_${r};
${e}
`,s=`${s}
void troikaVertexTransform${r}() {
  vec3 position = troika_position_${r};
  vec3 normal = troika_normal_${r};
  vec2 uv = troika_uv_${r};
  ${d}
  troika_position_${r} = position;
  troika_normal_${r} = normal;
  troika_uv_${r} = uv;
}
`,u=`
troika_position_${r} = vec3(position);
troika_normal_${r} = vec3(normal);
troika_uv_${r} = vec2(uv);
troikaVertexTransform${r}();
${u}
`,e=e.replace(/\b(position|normal|uv)\b/g,(E,y,S,w)=>/\battribute\s+vec[23]\s+$/.test(w.substr(0,S))?y:`troika_${y}_${r}`),a.map&&a.map.channel>0||(e=e.replace(/\bMAP_UV\b/g,`troika_uv_${r}`))),e=av(e,r,s,u,c),n=av(n,r,h,p,_),{vertexShader:e,fragmentShader:n}}function av(a,e,n,o,r){return(o||r||n)&&(a=a.replace(h_,`
${n}
void troikaOrigMain${e}() {`),a+=`
void main() {
  ${o}
  troikaOrigMain${e}();
  ${r}
}`),a}function zA(a,e){return a==="uniforms"?void 0:typeof e=="function"?e.toString():e}let GA=0;const sv=new Map;function VA(a){const e=JSON.stringify(a,zA);let n=sv.get(e);return n==null&&sv.set(e,n=++GA),n}function HA(){return typeof window>"u"&&(self.window=self),(function(a){var e={parse:function(r){var s=e._bin,u=new Uint8Array(r);if(s.readASCII(u,0,4)=="ttcf"){var c=4;s.readUshort(u,c),c+=2,s.readUshort(u,c),c+=2;var d=s.readUint(u,c);c+=4;for(var h=[],p=0;p<d;p++){var _=s.readUint(u,c);c+=4,h.push(e._readFont(u,_))}return h}return[e._readFont(u,0)]},_readFont:function(r,s){var u=e._bin,c=s;u.readFixed(r,s),s+=4;var d=u.readUshort(r,s);s+=2,u.readUshort(r,s),s+=2,u.readUshort(r,s),s+=2,u.readUshort(r,s),s+=2;for(var h=["cmap","head","hhea","maxp","hmtx","name","OS/2","post","loca","glyf","kern","CFF ","GDEF","GPOS","GSUB","SVG "],p={_data:r,_offset:c},_={},g=0;g<d;g++){var x=u.readASCII(r,s,4);s+=4,u.readUint(r,s),s+=4;var b=u.readUint(r,s);s+=4;var E=u.readUint(r,s);s+=4,_[x]={offset:b,length:E}}for(g=0;g<h.length;g++){var y=h[g];_[y]&&(p[y.trim()]=e[y.trim()].parse(r,_[y].offset,_[y].length,p))}return p},_tabOffset:function(r,s,u){for(var c=e._bin,d=c.readUshort(r,u+4),h=u+12,p=0;p<d;p++){var _=c.readASCII(r,h,4);h+=4,c.readUint(r,h),h+=4;var g=c.readUint(r,h);if(h+=4,c.readUint(r,h),h+=4,_==s)return g}return 0}};e._bin={readFixed:function(r,s){return(r[s]<<8|r[s+1])+(r[s+2]<<8|r[s+3])/65540},readF2dot14:function(r,s){return e._bin.readShort(r,s)/16384},readInt:function(r,s){return e._bin._view(r).getInt32(s)},readInt8:function(r,s){return e._bin._view(r).getInt8(s)},readShort:function(r,s){return e._bin._view(r).getInt16(s)},readUshort:function(r,s){return e._bin._view(r).getUint16(s)},readUshorts:function(r,s,u){for(var c=[],d=0;d<u;d++)c.push(e._bin.readUshort(r,s+2*d));return c},readUint:function(r,s){return e._bin._view(r).getUint32(s)},readUint64:function(r,s){return 4294967296*e._bin.readUint(r,s)+e._bin.readUint(r,s+4)},readASCII:function(r,s,u){for(var c="",d=0;d<u;d++)c+=String.fromCharCode(r[s+d]);return c},readUnicode:function(r,s,u){for(var c="",d=0;d<u;d++){var h=r[s++]<<8|r[s++];c+=String.fromCharCode(h)}return c},_tdec:typeof window<"u"&&window.TextDecoder?new window.TextDecoder:null,readUTF8:function(r,s,u){var c=e._bin._tdec;return c&&s==0&&u==r.length?c.decode(r):e._bin.readASCII(r,s,u)},readBytes:function(r,s,u){for(var c=[],d=0;d<u;d++)c.push(r[s+d]);return c},readASCIIArray:function(r,s,u){for(var c=[],d=0;d<u;d++)c.push(String.fromCharCode(r[s+d]));return c},_view:function(r){return r._dataView||(r._dataView=r.buffer?new DataView(r.buffer,r.byteOffset,r.byteLength):new DataView(new Uint8Array(r).buffer))}},e._lctf={},e._lctf.parse=function(r,s,u,c,d){var h=e._bin,p={},_=s;h.readFixed(r,s),s+=4;var g=h.readUshort(r,s);s+=2;var x=h.readUshort(r,s);s+=2;var b=h.readUshort(r,s);return s+=2,p.scriptList=e._lctf.readScriptList(r,_+g),p.featureList=e._lctf.readFeatureList(r,_+x),p.lookupList=e._lctf.readLookupList(r,_+b,d),p},e._lctf.readLookupList=function(r,s,u){var c=e._bin,d=s,h=[],p=c.readUshort(r,s);s+=2;for(var _=0;_<p;_++){var g=c.readUshort(r,s);s+=2;var x=e._lctf.readLookupTable(r,d+g,u);h.push(x)}return h},e._lctf.readLookupTable=function(r,s,u){var c=e._bin,d=s,h={tabs:[]};h.ltype=c.readUshort(r,s),s+=2,h.flag=c.readUshort(r,s),s+=2;var p=c.readUshort(r,s);s+=2;for(var _=h.ltype,g=0;g<p;g++){var x=c.readUshort(r,s);s+=2;var b=u(r,_,d+x,h);h.tabs.push(b)}return h},e._lctf.numOfOnes=function(r){for(var s=0,u=0;u<32;u++)(r>>>u&1)!=0&&s++;return s},e._lctf.readClassDef=function(r,s){var u=e._bin,c=[],d=u.readUshort(r,s);if(s+=2,d==1){var h=u.readUshort(r,s);s+=2;var p=u.readUshort(r,s);s+=2;for(var _=0;_<p;_++)c.push(h+_),c.push(h+_),c.push(u.readUshort(r,s)),s+=2}if(d==2){var g=u.readUshort(r,s);for(s+=2,_=0;_<g;_++)c.push(u.readUshort(r,s)),s+=2,c.push(u.readUshort(r,s)),s+=2,c.push(u.readUshort(r,s)),s+=2}return c},e._lctf.getInterval=function(r,s){for(var u=0;u<r.length;u+=3){var c=r[u],d=r[u+1];if(r[u+2],c<=s&&s<=d)return u}return-1},e._lctf.readCoverage=function(r,s){var u=e._bin,c={};c.fmt=u.readUshort(r,s),s+=2;var d=u.readUshort(r,s);return s+=2,c.fmt==1&&(c.tab=u.readUshorts(r,s,d)),c.fmt==2&&(c.tab=u.readUshorts(r,s,3*d)),c},e._lctf.coverageIndex=function(r,s){var u=r.tab;if(r.fmt==1)return u.indexOf(s);if(r.fmt==2){var c=e._lctf.getInterval(u,s);if(c!=-1)return u[c+2]+(s-u[c])}return-1},e._lctf.readFeatureList=function(r,s){var u=e._bin,c=s,d=[],h=u.readUshort(r,s);s+=2;for(var p=0;p<h;p++){var _=u.readASCII(r,s,4);s+=4;var g=u.readUshort(r,s);s+=2;var x=e._lctf.readFeatureTable(r,c+g);x.tag=_.trim(),d.push(x)}return d},e._lctf.readFeatureTable=function(r,s){var u=e._bin,c=s,d={},h=u.readUshort(r,s);s+=2,h>0&&(d.featureParams=c+h);var p=u.readUshort(r,s);s+=2,d.tab=[];for(var _=0;_<p;_++)d.tab.push(u.readUshort(r,s+2*_));return d},e._lctf.readScriptList=function(r,s){var u=e._bin,c=s,d={},h=u.readUshort(r,s);s+=2;for(var p=0;p<h;p++){var _=u.readASCII(r,s,4);s+=4;var g=u.readUshort(r,s);s+=2,d[_.trim()]=e._lctf.readScriptTable(r,c+g)}return d},e._lctf.readScriptTable=function(r,s){var u=e._bin,c=s,d={},h=u.readUshort(r,s);s+=2,h>0&&(d.default=e._lctf.readLangSysTable(r,c+h));var p=u.readUshort(r,s);s+=2;for(var _=0;_<p;_++){var g=u.readASCII(r,s,4);s+=4;var x=u.readUshort(r,s);s+=2,d[g.trim()]=e._lctf.readLangSysTable(r,c+x)}return d},e._lctf.readLangSysTable=function(r,s){var u=e._bin,c={};u.readUshort(r,s),s+=2,c.reqFeature=u.readUshort(r,s),s+=2;var d=u.readUshort(r,s);return s+=2,c.features=u.readUshorts(r,s,d),c},e.CFF={},e.CFF.parse=function(r,s,u){var c=e._bin;(r=new Uint8Array(r.buffer,s,u))[s=0],r[++s],r[++s],r[++s],s++;var d=[];s=e.CFF.readIndex(r,s,d);for(var h=[],p=0;p<d.length-1;p++)h.push(c.readASCII(r,s+d[p],d[p+1]-d[p]));s+=d[d.length-1];var _=[];s=e.CFF.readIndex(r,s,_);var g=[];for(p=0;p<_.length-1;p++)g.push(e.CFF.readDict(r,s+_[p],s+_[p+1]));s+=_[_.length-1];var x=g[0],b=[];s=e.CFF.readIndex(r,s,b);var E=[];for(p=0;p<b.length-1;p++)E.push(c.readASCII(r,s+b[p],b[p+1]-b[p]));if(s+=b[b.length-1],e.CFF.readSubrs(r,s,x),x.CharStrings){s=x.CharStrings,b=[],s=e.CFF.readIndex(r,s,b);var y=[];for(p=0;p<b.length-1;p++)y.push(c.readBytes(r,s+b[p],b[p+1]-b[p]));x.CharStrings=y}if(x.ROS){s=x.FDArray;var S=[];for(s=e.CFF.readIndex(r,s,S),x.FDArray=[],p=0;p<S.length-1;p++){var w=e.CFF.readDict(r,s+S[p],s+S[p+1]);e.CFF._readFDict(r,w,E),x.FDArray.push(w)}s+=S[S.length-1],s=x.FDSelect,x.FDSelect=[];var R=r[s];if(s++,R!=3)throw R;var A=c.readUshort(r,s);for(s+=2,p=0;p<A+1;p++)x.FDSelect.push(c.readUshort(r,s),r[s+2]),s+=3}return x.Encoding&&(x.Encoding=e.CFF.readEncoding(r,x.Encoding,x.CharStrings.length)),x.charset&&(x.charset=e.CFF.readCharset(r,x.charset,x.CharStrings.length)),e.CFF._readFDict(r,x,E),x},e.CFF._readFDict=function(r,s,u){var c;for(var d in s.Private&&(c=s.Private[1],s.Private=e.CFF.readDict(r,c,c+s.Private[0]),s.Private.Subrs&&e.CFF.readSubrs(r,c+s.Private.Subrs,s.Private)),s)["FamilyName","FontName","FullName","Notice","version","Copyright"].indexOf(d)!=-1&&(s[d]=u[s[d]-426+35])},e.CFF.readSubrs=function(r,s,u){var c=e._bin,d=[];s=e.CFF.readIndex(r,s,d);var h,p=d.length;h=p<1240?107:p<33900?1131:32768,u.Bias=h,u.Subrs=[];for(var _=0;_<d.length-1;_++)u.Subrs.push(c.readBytes(r,s+d[_],d[_+1]-d[_]))},e.CFF.tableSE=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,0,111,112,113,114,0,115,116,117,118,119,120,121,122,0,123,0,124,125,126,127,128,129,130,131,0,132,133,0,134,135,136,137,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,138,0,139,0,0,0,0,140,141,142,143,0,0,0,0,0,144,0,0,0,145,0,0,146,147,148,149,0,0,0,0],e.CFF.glyphByUnicode=function(r,s){for(var u=0;u<r.charset.length;u++)if(r.charset[u]==s)return u;return-1},e.CFF.glyphBySE=function(r,s){return s<0||s>255?-1:e.CFF.glyphByUnicode(r,e.CFF.tableSE[s])},e.CFF.readEncoding=function(r,s,u){e._bin;var c=[".notdef"],d=r[s];if(s++,d!=0)throw"error: unknown encoding format: "+d;var h=r[s];s++;for(var p=0;p<h;p++)c.push(r[s+p]);return c},e.CFF.readCharset=function(r,s,u){var c=e._bin,d=[".notdef"],h=r[s];if(s++,h==0)for(var p=0;p<u;p++){var _=c.readUshort(r,s);s+=2,d.push(_)}else{if(h!=1&&h!=2)throw"error: format: "+h;for(;d.length<u;){_=c.readUshort(r,s),s+=2;var g=0;for(h==1?(g=r[s],s++):(g=c.readUshort(r,s),s+=2),p=0;p<=g;p++)d.push(_),_++}}return d},e.CFF.readIndex=function(r,s,u){var c=e._bin,d=c.readUshort(r,s)+1,h=r[s+=2];if(s++,h==1)for(var p=0;p<d;p++)u.push(r[s+p]);else if(h==2)for(p=0;p<d;p++)u.push(c.readUshort(r,s+2*p));else if(h==3)for(p=0;p<d;p++)u.push(16777215&c.readUint(r,s+3*p-1));else if(d!=1)throw"unsupported offset size: "+h+", count: "+d;return(s+=d*h)-1},e.CFF.getCharString=function(r,s,u){var c=e._bin,d=r[s],h=r[s+1];r[s+2],r[s+3],r[s+4];var p=1,_=null,g=null;d<=20&&(_=d,p=1),d==12&&(_=100*d+h,p=2),21<=d&&d<=27&&(_=d,p=1),d==28&&(g=c.readShort(r,s+1),p=3),29<=d&&d<=31&&(_=d,p=1),32<=d&&d<=246&&(g=d-139,p=1),247<=d&&d<=250&&(g=256*(d-247)+h+108,p=2),251<=d&&d<=254&&(g=256*-(d-251)-h-108,p=2),d==255&&(g=c.readInt(r,s+1)/65535,p=5),u.val=g??"o"+_,u.size=p},e.CFF.readCharString=function(r,s,u){for(var c=s+u,d=e._bin,h=[];s<c;){var p=r[s],_=r[s+1];r[s+2],r[s+3],r[s+4];var g=1,x=null,b=null;p<=20&&(x=p,g=1),p==12&&(x=100*p+_,g=2),p!=19&&p!=20||(x=p,g=2),21<=p&&p<=27&&(x=p,g=1),p==28&&(b=d.readShort(r,s+1),g=3),29<=p&&p<=31&&(x=p,g=1),32<=p&&p<=246&&(b=p-139,g=1),247<=p&&p<=250&&(b=256*(p-247)+_+108,g=2),251<=p&&p<=254&&(b=256*-(p-251)-_-108,g=2),p==255&&(b=d.readInt(r,s+1)/65535,g=5),h.push(b??"o"+x),s+=g}return h},e.CFF.readDict=function(r,s,u){for(var c=e._bin,d={},h=[];s<u;){var p=r[s],_=r[s+1];r[s+2],r[s+3],r[s+4];var g=1,x=null,b=null;if(p==28&&(b=c.readShort(r,s+1),g=3),p==29&&(b=c.readInt(r,s+1),g=5),32<=p&&p<=246&&(b=p-139,g=1),247<=p&&p<=250&&(b=256*(p-247)+_+108,g=2),251<=p&&p<=254&&(b=256*-(p-251)-_-108,g=2),p==255)throw b=c.readInt(r,s+1)/65535,g=5,"unknown number";if(p==30){var E=[];for(g=1;;){var y=r[s+g];g++;var S=y>>4,w=15&y;if(S!=15&&E.push(S),w!=15&&E.push(w),w==15)break}for(var R="",A=[0,1,2,3,4,5,6,7,8,9,".","e","e-","reserved","-","endOfNumber"],L=0;L<E.length;L++)R+=A[E[L]];b=parseFloat(R)}p<=21&&(x=["version","Notice","FullName","FamilyName","Weight","FontBBox","BlueValues","OtherBlues","FamilyBlues","FamilyOtherBlues","StdHW","StdVW","escape","UniqueID","XUID","charset","Encoding","CharStrings","Private","Subrs","defaultWidthX","nominalWidthX"][p],g=1,p==12&&(x=["Copyright","isFixedPitch","ItalicAngle","UnderlinePosition","UnderlineThickness","PaintType","CharstringType","FontMatrix","StrokeWidth","BlueScale","BlueShift","BlueFuzz","StemSnapH","StemSnapV","ForceBold",0,0,"LanguageGroup","ExpansionFactor","initialRandomSeed","SyntheticBase","PostScript","BaseFontName","BaseFontBlend",0,0,0,0,0,0,"ROS","CIDFontVersion","CIDFontRevision","CIDFontType","CIDCount","UIDBase","FDArray","FDSelect","FontName"][_],g=2)),x!=null?(d[x]=h.length==1?h[0]:h,h=[]):h.push(b),s+=g}return d},e.cmap={},e.cmap.parse=function(r,s,u){r=new Uint8Array(r.buffer,s,u),s=0;var c=e._bin,d={};c.readUshort(r,s),s+=2;var h=c.readUshort(r,s);s+=2;var p=[];d.tables=[];for(var _=0;_<h;_++){var g=c.readUshort(r,s);s+=2;var x=c.readUshort(r,s);s+=2;var b=c.readUint(r,s);s+=4;var E="p"+g+"e"+x,y=p.indexOf(b);if(y==-1){var S;y=d.tables.length,p.push(b);var w=c.readUshort(r,b);w==0?S=e.cmap.parse0(r,b):w==4?S=e.cmap.parse4(r,b):w==6?S=e.cmap.parse6(r,b):w==12?S=e.cmap.parse12(r,b):console.debug("unknown format: "+w,g,x,b),d.tables.push(S)}if(d[E]!=null)throw"multiple tables for one platform+encoding";d[E]=y}return d},e.cmap.parse0=function(r,s){var u=e._bin,c={};c.format=u.readUshort(r,s),s+=2;var d=u.readUshort(r,s);s+=2,u.readUshort(r,s),s+=2,c.map=[];for(var h=0;h<d-6;h++)c.map.push(r[s+h]);return c},e.cmap.parse4=function(r,s){var u=e._bin,c=s,d={};d.format=u.readUshort(r,s),s+=2;var h=u.readUshort(r,s);s+=2,u.readUshort(r,s),s+=2;var p=u.readUshort(r,s);s+=2;var _=p/2;d.searchRange=u.readUshort(r,s),s+=2,d.entrySelector=u.readUshort(r,s),s+=2,d.rangeShift=u.readUshort(r,s),s+=2,d.endCount=u.readUshorts(r,s,_),s+=2*_,s+=2,d.startCount=u.readUshorts(r,s,_),s+=2*_,d.idDelta=[];for(var g=0;g<_;g++)d.idDelta.push(u.readShort(r,s)),s+=2;for(d.idRangeOffset=u.readUshorts(r,s,_),s+=2*_,d.glyphIdArray=[];s<c+h;)d.glyphIdArray.push(u.readUshort(r,s)),s+=2;return d},e.cmap.parse6=function(r,s){var u=e._bin,c={};c.format=u.readUshort(r,s),s+=2,u.readUshort(r,s),s+=2,u.readUshort(r,s),s+=2,c.firstCode=u.readUshort(r,s),s+=2;var d=u.readUshort(r,s);s+=2,c.glyphIdArray=[];for(var h=0;h<d;h++)c.glyphIdArray.push(u.readUshort(r,s)),s+=2;return c},e.cmap.parse12=function(r,s){var u=e._bin,c={};c.format=u.readUshort(r,s),s+=2,s+=2,u.readUint(r,s),s+=4,u.readUint(r,s),s+=4;var d=u.readUint(r,s);s+=4,c.groups=[];for(var h=0;h<d;h++){var p=s+12*h,_=u.readUint(r,p+0),g=u.readUint(r,p+4),x=u.readUint(r,p+8);c.groups.push([_,g,x])}return c},e.glyf={},e.glyf.parse=function(r,s,u,c){for(var d=[],h=0;h<c.maxp.numGlyphs;h++)d.push(null);return d},e.glyf._parseGlyf=function(r,s){var u=e._bin,c=r._data,d=e._tabOffset(c,"glyf",r._offset)+r.loca[s];if(r.loca[s]==r.loca[s+1])return null;var h={};if(h.noc=u.readShort(c,d),d+=2,h.xMin=u.readShort(c,d),d+=2,h.yMin=u.readShort(c,d),d+=2,h.xMax=u.readShort(c,d),d+=2,h.yMax=u.readShort(c,d),d+=2,h.xMin>=h.xMax||h.yMin>=h.yMax)return null;if(h.noc>0){h.endPts=[];for(var p=0;p<h.noc;p++)h.endPts.push(u.readUshort(c,d)),d+=2;var _=u.readUshort(c,d);if(d+=2,c.length-d<_)return null;h.instructions=u.readBytes(c,d,_),d+=_;var g=h.endPts[h.noc-1]+1;for(h.flags=[],p=0;p<g;p++){var x=c[d];if(d++,h.flags.push(x),(8&x)!=0){var b=c[d];d++;for(var E=0;E<b;E++)h.flags.push(x),p++}}for(h.xs=[],p=0;p<g;p++){var y=(2&h.flags[p])!=0,S=(16&h.flags[p])!=0;y?(h.xs.push(S?c[d]:-c[d]),d++):S?h.xs.push(0):(h.xs.push(u.readShort(c,d)),d+=2)}for(h.ys=[],p=0;p<g;p++)y=(4&h.flags[p])!=0,S=(32&h.flags[p])!=0,y?(h.ys.push(S?c[d]:-c[d]),d++):S?h.ys.push(0):(h.ys.push(u.readShort(c,d)),d+=2);var w=0,R=0;for(p=0;p<g;p++)w+=h.xs[p],R+=h.ys[p],h.xs[p]=w,h.ys[p]=R}else{var A;h.parts=[];do{A=u.readUshort(c,d),d+=2;var L={m:{a:1,b:0,c:0,d:1,tx:0,ty:0},p1:-1,p2:-1};if(h.parts.push(L),L.glyphIndex=u.readUshort(c,d),d+=2,1&A){var I=u.readShort(c,d);d+=2;var D=u.readShort(c,d);d+=2}else I=u.readInt8(c,d),d++,D=u.readInt8(c,d),d++;2&A?(L.m.tx=I,L.m.ty=D):(L.p1=I,L.p2=D),8&A?(L.m.a=L.m.d=u.readF2dot14(c,d),d+=2):64&A?(L.m.a=u.readF2dot14(c,d),d+=2,L.m.d=u.readF2dot14(c,d),d+=2):128&A&&(L.m.a=u.readF2dot14(c,d),d+=2,L.m.b=u.readF2dot14(c,d),d+=2,L.m.c=u.readF2dot14(c,d),d+=2,L.m.d=u.readF2dot14(c,d),d+=2)}while(32&A);if(256&A){var M=u.readUshort(c,d);for(d+=2,h.instr=[],p=0;p<M;p++)h.instr.push(c[d]),d++}}return h},e.GDEF={},e.GDEF.parse=function(r,s,u,c){var d=s;s+=4;var h=e._bin.readUshort(r,s);return{glyphClassDef:h===0?null:e._lctf.readClassDef(r,d+h)}},e.GPOS={},e.GPOS.parse=function(r,s,u,c){return e._lctf.parse(r,s,u,c,e.GPOS.subt)},e.GPOS.subt=function(r,s,u,c){var d=e._bin,h=u,p={};if(p.fmt=d.readUshort(r,u),u+=2,s==1||s==2||s==3||s==7||s==8&&p.fmt<=2){var _=d.readUshort(r,u);u+=2,p.coverage=e._lctf.readCoverage(r,_+h)}if(s==1&&p.fmt==1){var g=d.readUshort(r,u);u+=2,g!=0&&(p.pos=e.GPOS.readValueRecord(r,u,g))}else if(s==2&&p.fmt>=1&&p.fmt<=2){g=d.readUshort(r,u),u+=2;var x=d.readUshort(r,u);u+=2;var b=e._lctf.numOfOnes(g),E=e._lctf.numOfOnes(x);if(p.fmt==1){p.pairsets=[];var y=d.readUshort(r,u);u+=2;for(var S=0;S<y;S++){var w=h+d.readUshort(r,u);u+=2;var R=d.readUshort(r,w);w+=2;for(var A=[],L=0;L<R;L++){var I=d.readUshort(r,w);w+=2,g!=0&&(O=e.GPOS.readValueRecord(r,w,g),w+=2*b),x!=0&&(V=e.GPOS.readValueRecord(r,w,x),w+=2*E),A.push({gid2:I,val1:O,val2:V})}p.pairsets.push(A)}}if(p.fmt==2){var D=d.readUshort(r,u);u+=2;var M=d.readUshort(r,u);u+=2;var U=d.readUshort(r,u);u+=2;var X=d.readUshort(r,u);for(u+=2,p.classDef1=e._lctf.readClassDef(r,h+D),p.classDef2=e._lctf.readClassDef(r,h+M),p.matrix=[],S=0;S<U;S++){var z=[];for(L=0;L<X;L++){var O=null,V=null;g!=0&&(O=e.GPOS.readValueRecord(r,u,g),u+=2*b),x!=0&&(V=e.GPOS.readValueRecord(r,u,x),u+=2*E),z.push({val1:O,val2:V})}p.matrix.push(z)}}}else if(s==4&&p.fmt==1)p.markCoverage=e._lctf.readCoverage(r,d.readUshort(r,u)+h),p.baseCoverage=e._lctf.readCoverage(r,d.readUshort(r,u+2)+h),p.markClassCount=d.readUshort(r,u+4),p.markArray=e.GPOS.readMarkArray(r,d.readUshort(r,u+6)+h),p.baseArray=e.GPOS.readBaseArray(r,d.readUshort(r,u+8)+h,p.markClassCount);else if(s==6&&p.fmt==1)p.mark1Coverage=e._lctf.readCoverage(r,d.readUshort(r,u)+h),p.mark2Coverage=e._lctf.readCoverage(r,d.readUshort(r,u+2)+h),p.markClassCount=d.readUshort(r,u+4),p.mark1Array=e.GPOS.readMarkArray(r,d.readUshort(r,u+6)+h),p.mark2Array=e.GPOS.readBaseArray(r,d.readUshort(r,u+8)+h,p.markClassCount);else{if(s==9&&p.fmt==1){var G=d.readUshort(r,u);u+=2;var Z=d.readUint(r,u);if(u+=4,c.ltype==9)c.ltype=G;else if(c.ltype!=G)throw"invalid extension substitution";return e.GPOS.subt(r,c.ltype,h+Z)}console.debug("unsupported GPOS table LookupType",s,"format",p.fmt)}return p},e.GPOS.readValueRecord=function(r,s,u){var c=e._bin,d=[];return d.push(1&u?c.readShort(r,s):0),s+=1&u?2:0,d.push(2&u?c.readShort(r,s):0),s+=2&u?2:0,d.push(4&u?c.readShort(r,s):0),s+=4&u?2:0,d.push(8&u?c.readShort(r,s):0),s+=8&u?2:0,d},e.GPOS.readBaseArray=function(r,s,u){var c=e._bin,d=[],h=s,p=c.readUshort(r,s);s+=2;for(var _=0;_<p;_++){for(var g=[],x=0;x<u;x++)g.push(e.GPOS.readAnchorRecord(r,h+c.readUshort(r,s))),s+=2;d.push(g)}return d},e.GPOS.readMarkArray=function(r,s){var u=e._bin,c=[],d=s,h=u.readUshort(r,s);s+=2;for(var p=0;p<h;p++){var _=e.GPOS.readAnchorRecord(r,u.readUshort(r,s+2)+d);_.markClass=u.readUshort(r,s),c.push(_),s+=4}return c},e.GPOS.readAnchorRecord=function(r,s){var u=e._bin,c={};return c.fmt=u.readUshort(r,s),c.x=u.readShort(r,s+2),c.y=u.readShort(r,s+4),c},e.GSUB={},e.GSUB.parse=function(r,s,u,c){return e._lctf.parse(r,s,u,c,e.GSUB.subt)},e.GSUB.subt=function(r,s,u,c){var d=e._bin,h=u,p={};if(p.fmt=d.readUshort(r,u),u+=2,s!=1&&s!=2&&s!=4&&s!=5&&s!=6)return null;if(s==1||s==2||s==4||s==5&&p.fmt<=2||s==6&&p.fmt<=2){var _=d.readUshort(r,u);u+=2,p.coverage=e._lctf.readCoverage(r,h+_)}if(s==1&&p.fmt>=1&&p.fmt<=2){if(p.fmt==1)p.delta=d.readShort(r,u),u+=2;else if(p.fmt==2){var g=d.readUshort(r,u);u+=2,p.newg=d.readUshorts(r,u,g),u+=2*p.newg.length}}else if(s==2&&p.fmt==1){g=d.readUshort(r,u),u+=2,p.seqs=[];for(var x=0;x<g;x++){var b=d.readUshort(r,u)+h;u+=2;var E=d.readUshort(r,b);p.seqs.push(d.readUshorts(r,b+2,E))}}else if(s==4)for(p.vals=[],g=d.readUshort(r,u),u+=2,x=0;x<g;x++){var y=d.readUshort(r,u);u+=2,p.vals.push(e.GSUB.readLigatureSet(r,h+y))}else if(s==5&&p.fmt==2){if(p.fmt==2){var S=d.readUshort(r,u);u+=2,p.cDef=e._lctf.readClassDef(r,h+S),p.scset=[];var w=d.readUshort(r,u);for(u+=2,x=0;x<w;x++){var R=d.readUshort(r,u);u+=2,p.scset.push(R==0?null:e.GSUB.readSubClassSet(r,h+R))}}}else if(s==6&&p.fmt==3){if(p.fmt==3){for(x=0;x<3;x++){g=d.readUshort(r,u),u+=2;for(var A=[],L=0;L<g;L++)A.push(e._lctf.readCoverage(r,h+d.readUshort(r,u+2*L)));u+=2*g,x==0&&(p.backCvg=A),x==1&&(p.inptCvg=A),x==2&&(p.ahedCvg=A)}g=d.readUshort(r,u),u+=2,p.lookupRec=e.GSUB.readSubstLookupRecords(r,u,g)}}else{if(s==7&&p.fmt==1){var I=d.readUshort(r,u);u+=2;var D=d.readUint(r,u);if(u+=4,c.ltype==9)c.ltype=I;else if(c.ltype!=I)throw"invalid extension substitution";return e.GSUB.subt(r,c.ltype,h+D)}console.debug("unsupported GSUB table LookupType",s,"format",p.fmt)}return p},e.GSUB.readSubClassSet=function(r,s){var u=e._bin.readUshort,c=s,d=[],h=u(r,s);s+=2;for(var p=0;p<h;p++){var _=u(r,s);s+=2,d.push(e.GSUB.readSubClassRule(r,c+_))}return d},e.GSUB.readSubClassRule=function(r,s){var u=e._bin.readUshort,c={},d=u(r,s),h=u(r,s+=2);s+=2,c.input=[];for(var p=0;p<d-1;p++)c.input.push(u(r,s)),s+=2;return c.substLookupRecords=e.GSUB.readSubstLookupRecords(r,s,h),c},e.GSUB.readSubstLookupRecords=function(r,s,u){for(var c=e._bin.readUshort,d=[],h=0;h<u;h++)d.push(c(r,s),c(r,s+2)),s+=4;return d},e.GSUB.readChainSubClassSet=function(r,s){var u=e._bin,c=s,d=[],h=u.readUshort(r,s);s+=2;for(var p=0;p<h;p++){var _=u.readUshort(r,s);s+=2,d.push(e.GSUB.readChainSubClassRule(r,c+_))}return d},e.GSUB.readChainSubClassRule=function(r,s){for(var u=e._bin,c={},d=["backtrack","input","lookahead"],h=0;h<d.length;h++){var p=u.readUshort(r,s);s+=2,h==1&&p--,c[d[h]]=u.readUshorts(r,s,p),s+=2*c[d[h]].length}return p=u.readUshort(r,s),s+=2,c.subst=u.readUshorts(r,s,2*p),s+=2*c.subst.length,c},e.GSUB.readLigatureSet=function(r,s){var u=e._bin,c=s,d=[],h=u.readUshort(r,s);s+=2;for(var p=0;p<h;p++){var _=u.readUshort(r,s);s+=2,d.push(e.GSUB.readLigature(r,c+_))}return d},e.GSUB.readLigature=function(r,s){var u=e._bin,c={chain:[]};c.nglyph=u.readUshort(r,s),s+=2;var d=u.readUshort(r,s);s+=2;for(var h=0;h<d-1;h++)c.chain.push(u.readUshort(r,s)),s+=2;return c},e.head={},e.head.parse=function(r,s,u){var c=e._bin,d={};return c.readFixed(r,s),s+=4,d.fontRevision=c.readFixed(r,s),s+=4,c.readUint(r,s),s+=4,c.readUint(r,s),s+=4,d.flags=c.readUshort(r,s),s+=2,d.unitsPerEm=c.readUshort(r,s),s+=2,d.created=c.readUint64(r,s),s+=8,d.modified=c.readUint64(r,s),s+=8,d.xMin=c.readShort(r,s),s+=2,d.yMin=c.readShort(r,s),s+=2,d.xMax=c.readShort(r,s),s+=2,d.yMax=c.readShort(r,s),s+=2,d.macStyle=c.readUshort(r,s),s+=2,d.lowestRecPPEM=c.readUshort(r,s),s+=2,d.fontDirectionHint=c.readShort(r,s),s+=2,d.indexToLocFormat=c.readShort(r,s),s+=2,d.glyphDataFormat=c.readShort(r,s),s+=2,d},e.hhea={},e.hhea.parse=function(r,s,u){var c=e._bin,d={};return c.readFixed(r,s),s+=4,d.ascender=c.readShort(r,s),s+=2,d.descender=c.readShort(r,s),s+=2,d.lineGap=c.readShort(r,s),s+=2,d.advanceWidthMax=c.readUshort(r,s),s+=2,d.minLeftSideBearing=c.readShort(r,s),s+=2,d.minRightSideBearing=c.readShort(r,s),s+=2,d.xMaxExtent=c.readShort(r,s),s+=2,d.caretSlopeRise=c.readShort(r,s),s+=2,d.caretSlopeRun=c.readShort(r,s),s+=2,d.caretOffset=c.readShort(r,s),s+=2,s+=8,d.metricDataFormat=c.readShort(r,s),s+=2,d.numberOfHMetrics=c.readUshort(r,s),s+=2,d},e.hmtx={},e.hmtx.parse=function(r,s,u,c){for(var d=e._bin,h={aWidth:[],lsBearing:[]},p=0,_=0,g=0;g<c.maxp.numGlyphs;g++)g<c.hhea.numberOfHMetrics&&(p=d.readUshort(r,s),s+=2,_=d.readShort(r,s),s+=2),h.aWidth.push(p),h.lsBearing.push(_);return h},e.kern={},e.kern.parse=function(r,s,u,c){var d=e._bin,h=d.readUshort(r,s);if(s+=2,h==1)return e.kern.parseV1(r,s-2,u,c);var p=d.readUshort(r,s);s+=2;for(var _={glyph1:[],rval:[]},g=0;g<p;g++){s+=2,u=d.readUshort(r,s),s+=2;var x=d.readUshort(r,s);s+=2;var b=x>>>8;if((b&=15)!=0)throw"unknown kern table format: "+b;s=e.kern.readFormat0(r,s,_)}return _},e.kern.parseV1=function(r,s,u,c){var d=e._bin;d.readFixed(r,s),s+=4;var h=d.readUint(r,s);s+=4;for(var p={glyph1:[],rval:[]},_=0;_<h;_++){d.readUint(r,s),s+=4;var g=d.readUshort(r,s);s+=2,d.readUshort(r,s),s+=2;var x=g>>>8;if((x&=15)!=0)throw"unknown kern table format: "+x;s=e.kern.readFormat0(r,s,p)}return p},e.kern.readFormat0=function(r,s,u){var c=e._bin,d=-1,h=c.readUshort(r,s);s+=2,c.readUshort(r,s),s+=2,c.readUshort(r,s),s+=2,c.readUshort(r,s),s+=2;for(var p=0;p<h;p++){var _=c.readUshort(r,s);s+=2;var g=c.readUshort(r,s);s+=2;var x=c.readShort(r,s);s+=2,_!=d&&(u.glyph1.push(_),u.rval.push({glyph2:[],vals:[]}));var b=u.rval[u.rval.length-1];b.glyph2.push(g),b.vals.push(x),d=_}return s},e.loca={},e.loca.parse=function(r,s,u,c){var d=e._bin,h=[],p=c.head.indexToLocFormat,_=c.maxp.numGlyphs+1;if(p==0)for(var g=0;g<_;g++)h.push(d.readUshort(r,s+(g<<1))<<1);if(p==1)for(g=0;g<_;g++)h.push(d.readUint(r,s+(g<<2)));return h},e.maxp={},e.maxp.parse=function(r,s,u){var c=e._bin,d={},h=c.readUint(r,s);return s+=4,d.numGlyphs=c.readUshort(r,s),s+=2,h==65536&&(d.maxPoints=c.readUshort(r,s),s+=2,d.maxContours=c.readUshort(r,s),s+=2,d.maxCompositePoints=c.readUshort(r,s),s+=2,d.maxCompositeContours=c.readUshort(r,s),s+=2,d.maxZones=c.readUshort(r,s),s+=2,d.maxTwilightPoints=c.readUshort(r,s),s+=2,d.maxStorage=c.readUshort(r,s),s+=2,d.maxFunctionDefs=c.readUshort(r,s),s+=2,d.maxInstructionDefs=c.readUshort(r,s),s+=2,d.maxStackElements=c.readUshort(r,s),s+=2,d.maxSizeOfInstructions=c.readUshort(r,s),s+=2,d.maxComponentElements=c.readUshort(r,s),s+=2,d.maxComponentDepth=c.readUshort(r,s),s+=2),d},e.name={},e.name.parse=function(r,s,u){var c=e._bin,d={};c.readUshort(r,s),s+=2;var h=c.readUshort(r,s);s+=2,c.readUshort(r,s);for(var p,_=["copyright","fontFamily","fontSubfamily","ID","fullName","version","postScriptName","trademark","manufacturer","designer","description","urlVendor","urlDesigner","licence","licenceURL","---","typoFamilyName","typoSubfamilyName","compatibleFull","sampleText","postScriptCID","wwsFamilyName","wwsSubfamilyName","lightPalette","darkPalette"],g=s+=2,x=0;x<h;x++){var b=c.readUshort(r,s);s+=2;var E=c.readUshort(r,s);s+=2;var y=c.readUshort(r,s);s+=2;var S=c.readUshort(r,s);s+=2;var w=c.readUshort(r,s);s+=2;var R=c.readUshort(r,s);s+=2;var A,L=_[S],I=g+12*h+R;if(b==0)A=c.readUnicode(r,I,w/2);else if(b==3&&E==0)A=c.readUnicode(r,I,w/2);else if(E==0)A=c.readASCII(r,I,w);else if(E==1)A=c.readUnicode(r,I,w/2);else if(E==3)A=c.readUnicode(r,I,w/2);else{if(b!=1)throw"unknown encoding "+E+", platformID: "+b;A=c.readASCII(r,I,w),console.debug("reading unknown MAC encoding "+E+" as ASCII")}var D="p"+b+","+y.toString(16);d[D]==null&&(d[D]={}),d[D][L!==void 0?L:S]=A,d[D]._lang=y}for(var M in d)if(d[M].postScriptName!=null&&d[M]._lang==1033)return d[M];for(var M in d)if(d[M].postScriptName!=null&&d[M]._lang==0)return d[M];for(var M in d)if(d[M].postScriptName!=null&&d[M]._lang==3084)return d[M];for(var M in d)if(d[M].postScriptName!=null)return d[M];for(var M in d){p=M;break}return console.debug("returning name table with languageID "+d[p]._lang),d[p]},e["OS/2"]={},e["OS/2"].parse=function(r,s,u){var c=e._bin.readUshort(r,s);s+=2;var d={};if(c==0)e["OS/2"].version0(r,s,d);else if(c==1)e["OS/2"].version1(r,s,d);else if(c==2||c==3||c==4)e["OS/2"].version2(r,s,d);else{if(c!=5)throw"unknown OS/2 table version: "+c;e["OS/2"].version5(r,s,d)}return d},e["OS/2"].version0=function(r,s,u){var c=e._bin;return u.xAvgCharWidth=c.readShort(r,s),s+=2,u.usWeightClass=c.readUshort(r,s),s+=2,u.usWidthClass=c.readUshort(r,s),s+=2,u.fsType=c.readUshort(r,s),s+=2,u.ySubscriptXSize=c.readShort(r,s),s+=2,u.ySubscriptYSize=c.readShort(r,s),s+=2,u.ySubscriptXOffset=c.readShort(r,s),s+=2,u.ySubscriptYOffset=c.readShort(r,s),s+=2,u.ySuperscriptXSize=c.readShort(r,s),s+=2,u.ySuperscriptYSize=c.readShort(r,s),s+=2,u.ySuperscriptXOffset=c.readShort(r,s),s+=2,u.ySuperscriptYOffset=c.readShort(r,s),s+=2,u.yStrikeoutSize=c.readShort(r,s),s+=2,u.yStrikeoutPosition=c.readShort(r,s),s+=2,u.sFamilyClass=c.readShort(r,s),s+=2,u.panose=c.readBytes(r,s,10),s+=10,u.ulUnicodeRange1=c.readUint(r,s),s+=4,u.ulUnicodeRange2=c.readUint(r,s),s+=4,u.ulUnicodeRange3=c.readUint(r,s),s+=4,u.ulUnicodeRange4=c.readUint(r,s),s+=4,u.achVendID=[c.readInt8(r,s),c.readInt8(r,s+1),c.readInt8(r,s+2),c.readInt8(r,s+3)],s+=4,u.fsSelection=c.readUshort(r,s),s+=2,u.usFirstCharIndex=c.readUshort(r,s),s+=2,u.usLastCharIndex=c.readUshort(r,s),s+=2,u.sTypoAscender=c.readShort(r,s),s+=2,u.sTypoDescender=c.readShort(r,s),s+=2,u.sTypoLineGap=c.readShort(r,s),s+=2,u.usWinAscent=c.readUshort(r,s),s+=2,u.usWinDescent=c.readUshort(r,s),s+=2},e["OS/2"].version1=function(r,s,u){var c=e._bin;return s=e["OS/2"].version0(r,s,u),u.ulCodePageRange1=c.readUint(r,s),s+=4,u.ulCodePageRange2=c.readUint(r,s),s+=4},e["OS/2"].version2=function(r,s,u){var c=e._bin;return s=e["OS/2"].version1(r,s,u),u.sxHeight=c.readShort(r,s),s+=2,u.sCapHeight=c.readShort(r,s),s+=2,u.usDefault=c.readUshort(r,s),s+=2,u.usBreak=c.readUshort(r,s),s+=2,u.usMaxContext=c.readUshort(r,s),s+=2},e["OS/2"].version5=function(r,s,u){var c=e._bin;return s=e["OS/2"].version2(r,s,u),u.usLowerOpticalPointSize=c.readUshort(r,s),s+=2,u.usUpperOpticalPointSize=c.readUshort(r,s),s+=2},e.post={},e.post.parse=function(r,s,u){var c=e._bin,d={};return d.version=c.readFixed(r,s),s+=4,d.italicAngle=c.readFixed(r,s),s+=4,d.underlinePosition=c.readShort(r,s),s+=2,d.underlineThickness=c.readShort(r,s),s+=2,d},e==null&&(e={}),e.U==null&&(e.U={}),e.U.codeToGlyph=function(r,s){var u=r.cmap,c=-1;if(u.p0e4!=null?c=u.p0e4:u.p3e1!=null?c=u.p3e1:u.p1e0!=null?c=u.p1e0:u.p0e3!=null&&(c=u.p0e3),c==-1)throw"no familiar platform and encoding!";var d=u.tables[c];if(d.format==0)return s>=d.map.length?0:d.map[s];if(d.format==4){for(var h=-1,p=0;p<d.endCount.length;p++)if(s<=d.endCount[p]){h=p;break}return h==-1||d.startCount[h]>s?0:65535&(d.idRangeOffset[h]!=0?d.glyphIdArray[s-d.startCount[h]+(d.idRangeOffset[h]>>1)-(d.idRangeOffset.length-h)]:s+d.idDelta[h])}if(d.format==12){if(s>d.groups[d.groups.length-1][1])return 0;for(p=0;p<d.groups.length;p++){var _=d.groups[p];if(_[0]<=s&&s<=_[1])return _[2]+(s-_[0])}return 0}throw"unknown cmap table format "+d.format},e.U.glyphToPath=function(r,s){var u={cmds:[],crds:[]};if(r.SVG&&r.SVG.entries[s]){var c=r.SVG.entries[s];return c==null?u:(typeof c=="string"&&(c=e.SVG.toPath(c),r.SVG.entries[s]=c),c)}if(r.CFF){var d={x:0,y:0,stack:[],nStems:0,haveWidth:!1,width:r.CFF.Private?r.CFF.Private.defaultWidthX:0,open:!1},h=r.CFF,p=r.CFF.Private;if(h.ROS){for(var _=0;h.FDSelect[_+2]<=s;)_+=2;p=h.FDArray[h.FDSelect[_+1]].Private}e.U._drawCFF(r.CFF.CharStrings[s],d,h,p,u)}else r.glyf&&e.U._drawGlyf(s,r,u);return u},e.U._drawGlyf=function(r,s,u){var c=s.glyf[r];c==null&&(c=s.glyf[r]=e.glyf._parseGlyf(s,r)),c!=null&&(c.noc>-1?e.U._simpleGlyph(c,u):e.U._compoGlyph(c,s,u))},e.U._simpleGlyph=function(r,s){for(var u=0;u<r.noc;u++){for(var c=u==0?0:r.endPts[u-1]+1,d=r.endPts[u],h=c;h<=d;h++){var p=h==c?d:h-1,_=h==d?c:h+1,g=1&r.flags[h],x=1&r.flags[p],b=1&r.flags[_],E=r.xs[h],y=r.ys[h];if(h==c)if(g){if(!x){e.U.P.moveTo(s,E,y);continue}e.U.P.moveTo(s,r.xs[p],r.ys[p])}else x?e.U.P.moveTo(s,r.xs[p],r.ys[p]):e.U.P.moveTo(s,(r.xs[p]+E)/2,(r.ys[p]+y)/2);g?x&&e.U.P.lineTo(s,E,y):b?e.U.P.qcurveTo(s,E,y,r.xs[_],r.ys[_]):e.U.P.qcurveTo(s,E,y,(E+r.xs[_])/2,(y+r.ys[_])/2)}e.U.P.closePath(s)}},e.U._compoGlyph=function(r,s,u){for(var c=0;c<r.parts.length;c++){var d={cmds:[],crds:[]},h=r.parts[c];e.U._drawGlyf(h.glyphIndex,s,d);for(var p=h.m,_=0;_<d.crds.length;_+=2){var g=d.crds[_],x=d.crds[_+1];u.crds.push(g*p.a+x*p.b+p.tx),u.crds.push(g*p.c+x*p.d+p.ty)}for(_=0;_<d.cmds.length;_++)u.cmds.push(d.cmds[_])}},e.U._getGlyphClass=function(r,s){var u=e._lctf.getInterval(s,r);return u==-1?0:s[u+2]},e.U._applySubs=function(r,s,u,c){for(var d=r.length-s-1,h=0;h<u.tabs.length;h++)if(u.tabs[h]!=null){var p,_=u.tabs[h];if(!_.coverage||(p=e._lctf.coverageIndex(_.coverage,r[s]))!=-1){if(u.ltype==1)r[s],_.fmt==1?r[s]=r[s]+_.delta:r[s]=_.newg[p];else if(u.ltype==4)for(var g=_.vals[p],x=0;x<g.length;x++){var b=g[x],E=b.chain.length;if(!(E>d)){for(var y=!0,S=0,w=0;w<E;w++){for(;r[s+S+(1+w)]==-1;)S++;b.chain[w]!=r[s+S+(1+w)]&&(y=!1)}if(y){for(r[s]=b.nglyph,w=0;w<E+S;w++)r[s+w+1]=-1;break}}}else if(u.ltype==5&&_.fmt==2)for(var R=e._lctf.getInterval(_.cDef,r[s]),A=_.cDef[R+2],L=_.scset[A],I=0;I<L.length;I++){var D=L[I],M=D.input;if(!(M.length>d)){for(y=!0,w=0;w<M.length;w++){var U=e._lctf.getInterval(_.cDef,r[s+1+w]);if(R==-1&&_.cDef[U+2]!=M[w]){y=!1;break}}if(y){var X=D.substLookupRecords;for(x=0;x<X.length;x+=2)X[x],X[x+1]}}}else if(u.ltype==6&&_.fmt==3){if(!e.U._glsCovered(r,_.backCvg,s-_.backCvg.length)||!e.U._glsCovered(r,_.inptCvg,s)||!e.U._glsCovered(r,_.ahedCvg,s+_.inptCvg.length))continue;var z=_.lookupRec;for(I=0;I<z.length;I+=2){R=z[I];var O=c[z[I+1]];e.U._applySubs(r,s+R,O,c)}}}}},e.U._glsCovered=function(r,s,u){for(var c=0;c<s.length;c++)if(e._lctf.coverageIndex(s[c],r[u+c])==-1)return!1;return!0},e.U.glyphsToPath=function(r,s,u){for(var c={cmds:[],crds:[]},d=0,h=0;h<s.length;h++){var p=s[h];if(p!=-1){for(var _=h<s.length-1&&s[h+1]!=-1?s[h+1]:0,g=e.U.glyphToPath(r,p),x=0;x<g.crds.length;x+=2)c.crds.push(g.crds[x]+d),c.crds.push(g.crds[x+1]);for(u&&c.cmds.push(u),x=0;x<g.cmds.length;x++)c.cmds.push(g.cmds[x]);u&&c.cmds.push("X"),d+=r.hmtx.aWidth[p],h<s.length-1&&(d+=e.U.getPairAdjustment(r,p,_))}}return c},e.U.P={},e.U.P.moveTo=function(r,s,u){r.cmds.push("M"),r.crds.push(s,u)},e.U.P.lineTo=function(r,s,u){r.cmds.push("L"),r.crds.push(s,u)},e.U.P.curveTo=function(r,s,u,c,d,h,p){r.cmds.push("C"),r.crds.push(s,u,c,d,h,p)},e.U.P.qcurveTo=function(r,s,u,c,d){r.cmds.push("Q"),r.crds.push(s,u,c,d)},e.U.P.closePath=function(r){r.cmds.push("Z")},e.U._drawCFF=function(r,s,u,c,d){for(var h=s.stack,p=s.nStems,_=s.haveWidth,g=s.width,x=s.open,b=0,E=s.x,y=s.y,S=0,w=0,R=0,A=0,L=0,I=0,D=0,M=0,U=0,X=0,z={val:0,size:0};b<r.length;){e.CFF.getCharString(r,b,z);var O=z.val;if(b+=z.size,O=="o1"||O=="o18")h.length%2!=0&&!_&&(g=h.shift()+c.nominalWidthX),p+=h.length>>1,h.length=0,_=!0;else if(O=="o3"||O=="o23")h.length%2!=0&&!_&&(g=h.shift()+c.nominalWidthX),p+=h.length>>1,h.length=0,_=!0;else if(O=="o4")h.length>1&&!_&&(g=h.shift()+c.nominalWidthX,_=!0),x&&e.U.P.closePath(d),y+=h.pop(),e.U.P.moveTo(d,E,y),x=!0;else if(O=="o5")for(;h.length>0;)E+=h.shift(),y+=h.shift(),e.U.P.lineTo(d,E,y);else if(O=="o6"||O=="o7")for(var V=h.length,G=O=="o6",Z=0;Z<V;Z++){var k=h.shift();G?E+=k:y+=k,G=!G,e.U.P.lineTo(d,E,y)}else if(O=="o8"||O=="o24"){V=h.length;for(var W=0;W+6<=V;)S=E+h.shift(),w=y+h.shift(),R=S+h.shift(),A=w+h.shift(),E=R+h.shift(),y=A+h.shift(),e.U.P.curveTo(d,S,w,R,A,E,y),W+=6;O=="o24"&&(E+=h.shift(),y+=h.shift(),e.U.P.lineTo(d,E,y))}else{if(O=="o11")break;if(O=="o1234"||O=="o1235"||O=="o1236"||O=="o1237")O=="o1234"&&(w=y,R=(S=E+h.shift())+h.shift(),X=A=w+h.shift(),I=A,M=y,E=(D=(L=(U=R+h.shift())+h.shift())+h.shift())+h.shift(),e.U.P.curveTo(d,S,w,R,A,U,X),e.U.P.curveTo(d,L,I,D,M,E,y)),O=="o1235"&&(S=E+h.shift(),w=y+h.shift(),R=S+h.shift(),A=w+h.shift(),U=R+h.shift(),X=A+h.shift(),L=U+h.shift(),I=X+h.shift(),D=L+h.shift(),M=I+h.shift(),E=D+h.shift(),y=M+h.shift(),h.shift(),e.U.P.curveTo(d,S,w,R,A,U,X),e.U.P.curveTo(d,L,I,D,M,E,y)),O=="o1236"&&(S=E+h.shift(),w=y+h.shift(),R=S+h.shift(),X=A=w+h.shift(),I=A,D=(L=(U=R+h.shift())+h.shift())+h.shift(),M=I+h.shift(),E=D+h.shift(),e.U.P.curveTo(d,S,w,R,A,U,X),e.U.P.curveTo(d,L,I,D,M,E,y)),O=="o1237"&&(S=E+h.shift(),w=y+h.shift(),R=S+h.shift(),A=w+h.shift(),U=R+h.shift(),X=A+h.shift(),L=U+h.shift(),I=X+h.shift(),D=L+h.shift(),M=I+h.shift(),Math.abs(D-E)>Math.abs(M-y)?E=D+h.shift():y=M+h.shift(),e.U.P.curveTo(d,S,w,R,A,U,X),e.U.P.curveTo(d,L,I,D,M,E,y));else if(O=="o14"){if(h.length>0&&!_&&(g=h.shift()+u.nominalWidthX,_=!0),h.length==4){var ae=h.shift(),J=h.shift(),ne=h.shift(),j=h.shift(),$=e.CFF.glyphBySE(u,ne),ie=e.CFF.glyphBySE(u,j);e.U._drawCFF(u.CharStrings[$],s,u,c,d),s.x=ae,s.y=J,e.U._drawCFF(u.CharStrings[ie],s,u,c,d)}x&&(e.U.P.closePath(d),x=!1)}else if(O=="o19"||O=="o20")h.length%2!=0&&!_&&(g=h.shift()+c.nominalWidthX),p+=h.length>>1,h.length=0,_=!0,b+=p+7>>3;else if(O=="o21")h.length>2&&!_&&(g=h.shift()+c.nominalWidthX,_=!0),y+=h.pop(),E+=h.pop(),x&&e.U.P.closePath(d),e.U.P.moveTo(d,E,y),x=!0;else if(O=="o22")h.length>1&&!_&&(g=h.shift()+c.nominalWidthX,_=!0),E+=h.pop(),x&&e.U.P.closePath(d),e.U.P.moveTo(d,E,y),x=!0;else if(O=="o25"){for(;h.length>6;)E+=h.shift(),y+=h.shift(),e.U.P.lineTo(d,E,y);S=E+h.shift(),w=y+h.shift(),R=S+h.shift(),A=w+h.shift(),E=R+h.shift(),y=A+h.shift(),e.U.P.curveTo(d,S,w,R,A,E,y)}else if(O=="o26")for(h.length%2&&(E+=h.shift());h.length>0;)S=E,w=y+h.shift(),E=R=S+h.shift(),y=(A=w+h.shift())+h.shift(),e.U.P.curveTo(d,S,w,R,A,E,y);else if(O=="o27")for(h.length%2&&(y+=h.shift());h.length>0;)w=y,R=(S=E+h.shift())+h.shift(),A=w+h.shift(),E=R+h.shift(),y=A,e.U.P.curveTo(d,S,w,R,A,E,y);else if(O=="o10"||O=="o29"){var F=O=="o10"?c:u;if(h.length==0)console.debug("error: empty stack");else{var Y=h.pop(),H=F.Subrs[Y+F.Bias];s.x=E,s.y=y,s.nStems=p,s.haveWidth=_,s.width=g,s.open=x,e.U._drawCFF(H,s,u,c,d),E=s.x,y=s.y,p=s.nStems,_=s.haveWidth,g=s.width,x=s.open}}else if(O=="o30"||O=="o31"){var K=h.length,te=(W=0,O=="o31");for(W+=K-(V=-3&K);W<V;)te?(w=y,R=(S=E+h.shift())+h.shift(),y=(A=w+h.shift())+h.shift(),V-W==5?(E=R+h.shift(),W++):E=R,te=!1):(S=E,w=y+h.shift(),R=S+h.shift(),A=w+h.shift(),E=R+h.shift(),V-W==5?(y=A+h.shift(),W++):y=A,te=!0),e.U.P.curveTo(d,S,w,R,A,E,y),W+=4}else{if((O+"").charAt(0)=="o")throw console.debug("Unknown operation: "+O,r),O;h.push(O)}}}s.x=E,s.y=y,s.nStems=p,s.haveWidth=_,s.width=g,s.open=x};var n=e,o={Typr:n};return a.Typr=n,a.default=o,Object.defineProperty(a,"__esModule",{value:!0}),a})({}).Typr}function WA(){return(function(a){var e=Uint8Array,n=Uint16Array,o=Uint32Array,r=new e([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),s=new e([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),u=new e([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),c=function(O,V){for(var G=new n(31),Z=0;Z<31;++Z)G[Z]=V+=1<<O[Z-1];var k=new o(G[30]);for(Z=1;Z<30;++Z)for(var W=G[Z];W<G[Z+1];++W)k[W]=W-G[Z]<<5|Z;return[G,k]},d=c(r,2),h=d[0],p=d[1];h[28]=258,p[258]=28;for(var _=c(s,0)[0],g=new n(32768),x=0;x<32768;++x){var b=(43690&x)>>>1|(21845&x)<<1;b=(61680&(b=(52428&b)>>>2|(13107&b)<<2))>>>4|(3855&b)<<4,g[x]=((65280&b)>>>8|(255&b)<<8)>>>1}var E=function(O,V,G){for(var Z=O.length,k=0,W=new n(V);k<Z;++k)++W[O[k]-1];var ae,J=new n(V);for(k=0;k<V;++k)J[k]=J[k-1]+W[k-1]<<1;{ae=new n(1<<V);var ne=15-V;for(k=0;k<Z;++k)if(O[k])for(var j=k<<4|O[k],$=V-O[k],ie=J[O[k]-1]++<<$,F=ie|(1<<$)-1;ie<=F;++ie)ae[g[ie]>>>ne]=j}return ae},y=new e(288);for(x=0;x<144;++x)y[x]=8;for(x=144;x<256;++x)y[x]=9;for(x=256;x<280;++x)y[x]=7;for(x=280;x<288;++x)y[x]=8;var S=new e(32);for(x=0;x<32;++x)S[x]=5;var w=E(y,9),R=E(S,5),A=function(O){for(var V=O[0],G=1;G<O.length;++G)O[G]>V&&(V=O[G]);return V},L=function(O,V,G){var Z=V/8|0;return(O[Z]|O[Z+1]<<8)>>(7&V)&G},I=function(O,V){var G=V/8|0;return(O[G]|O[G+1]<<8|O[G+2]<<16)>>(7&V)},D=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],M=function(O,V,G){var Z=new Error(V||D[O]);if(Z.code=O,Error.captureStackTrace&&Error.captureStackTrace(Z,M),!G)throw Z;return Z},U=function(O,V,G){var Z=O.length;if(!Z||G&&!G.l&&Z<5)return V||new e(0);var k=!V||G,W=!G||G.i;G||(G={}),V||(V=new e(3*Z));var ae,J=function(Ae){var Be=V.length;if(Ae>Be){var Ne=new e(Math.max(2*Be,Ae));Ne.set(V),V=Ne}},ne=G.f||0,j=G.p||0,$=G.b||0,ie=G.l,F=G.d,Y=G.m,H=G.n,K=8*Z;do{if(!ie){G.f=ne=L(O,j,1);var te=L(O,j+1,3);if(j+=3,!te){var _e=O[(Ie=((ae=j)/8|0)+(7&ae&&1)+4)-4]|O[Ie-3]<<8,Se=Ie+_e;if(Se>Z){W&&M(0);break}k&&J($+_e),V.set(O.subarray(Ie,Se),$),G.b=$+=_e,G.p=j=8*Se;continue}if(te==1)ie=w,F=R,Y=9,H=5;else if(te==2){var ye=L(O,j,31)+257,be=L(O,j+10,15)+4,Ge=ye+L(O,j+5,31)+1;j+=14;for(var je=new e(Ge),Fe=new e(19),Le=0;Le<be;++Le)Fe[u[Le]]=L(O,j+3*Le,7);j+=3*be;var We=A(Fe),B=(1<<We)-1,Ve=E(Fe,We);for(Le=0;Le<Ge;){var Ie,xe=Ve[L(O,j,B)];if(j+=15&xe,(Ie=xe>>>4)<16)je[Le++]=Ie;else{var De=0,N=0;for(Ie==16?(N=3+L(O,j,3),j+=2,De=je[Le-1]):Ie==17?(N=3+L(O,j,7),j+=3):Ie==18&&(N=11+L(O,j,127),j+=7);N--;)je[Le++]=De}}var T=je.subarray(0,ye),q=je.subarray(ye);Y=A(T),H=A(q),ie=E(T,Y),F=E(q,H)}else M(1);if(j>K){W&&M(0);break}}k&&J($+131072);for(var de=(1<<Y)-1,oe=(1<<H)-1,se=j;;se=j){var Pe=(De=ie[I(O,j)&de])>>>4;if((j+=15&De)>K){W&&M(0);break}if(De||M(2),Pe<256)V[$++]=Pe;else{if(Pe==256){se=j,ie=null;break}var we=Pe-254;if(Pe>264){var ze=r[Le=Pe-257];we=L(O,j,(1<<ze)-1)+h[Le],j+=ze}var Ze=F[I(O,j)&oe],Me=Ze>>>4;if(Ze||M(3),j+=15&Ze,q=_[Me],Me>3&&(ze=s[Me],q+=I(O,j)&(1<<ze)-1,j+=ze),j>K){W&&M(0);break}k&&J($+131072);for(var Te=$+we;$<Te;$+=4)V[$]=V[$-q],V[$+1]=V[$+1-q],V[$+2]=V[$+2-q],V[$+3]=V[$+3-q];$=Te}}G.l=ie,G.p=se,G.b=$,ie&&(ne=1,G.m=Y,G.d=F,G.n=H)}while(!ne);return $==V.length?V:(function(Ae,Be,Ne){(Ne==null||Ne>Ae.length)&&(Ne=Ae.length);var lt=new(Ae instanceof n?n:Ae instanceof o?o:e)(Ne-Be);return lt.set(Ae.subarray(Be,Ne)),lt})(V,0,$)},X=new e(0),z=typeof TextDecoder<"u"&&new TextDecoder;try{z.decode(X,{stream:!0})}catch{}return a.convert_streams=function(O){var V=new DataView(O),G=0;function Z(){var ye=V.getUint16(G);return G+=2,ye}function k(){var ye=V.getUint32(G);return G+=4,ye}function W(ye){_e.setUint16(Se,ye),Se+=2}function ae(ye){_e.setUint32(Se,ye),Se+=4}for(var J={signature:k(),flavor:k(),length:k(),numTables:Z(),reserved:Z(),totalSfntSize:k(),majorVersion:Z(),minorVersion:Z(),metaOffset:k(),metaLength:k(),metaOrigLength:k(),privOffset:k(),privLength:k()},ne=0;Math.pow(2,ne)<=J.numTables;)ne++;ne--;for(var j=16*Math.pow(2,ne),$=16*J.numTables-j,ie=12,F=[],Y=0;Y<J.numTables;Y++)F.push({tag:k(),offset:k(),compLength:k(),origLength:k(),origChecksum:k()}),ie+=16;var H,K=new Uint8Array(12+16*F.length+F.reduce((function(ye,be){return ye+be.origLength+4}),0)),te=K.buffer,_e=new DataView(te),Se=0;return ae(J.flavor),W(J.numTables),W(j),W(ne),W($),F.forEach((function(ye){ae(ye.tag),ae(ye.origChecksum),ae(ie),ae(ye.origLength),ye.outOffset=ie,(ie+=ye.origLength)%4!=0&&(ie+=4-ie%4)})),F.forEach((function(ye){var be,Ge=O.slice(ye.offset,ye.offset+ye.compLength);if(ye.compLength!=ye.origLength){var je=new Uint8Array(ye.origLength);be=new Uint8Array(Ge,2),U(be,je)}else je=new Uint8Array(Ge);K.set(je,ye.outOffset);var Fe=0;(ie=ye.outOffset+ye.origLength)%4!=0&&(Fe=4-ie%4),K.set(new Uint8Array(Fe).buffer,ye.outOffset+ye.origLength),H=ie+Fe})),te.slice(0,H)},Object.defineProperty(a,"__esModule",{value:!0}),a})({}).convert_streams}function XA(a,e){const n={M:2,L:2,Q:4,C:6,Z:0},o={C:"18g,ca,368,1kz",D:"17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v",R:"17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6",L:"x9u,jff,a,fd,jv",T:"4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n"},r=1,s=2,u=4,c=8,d=16,h=32;let p;function _(D){if(!p){const M={R:s,L:r,D:u,C:d,U:h,T:c};p=new Map;for(let U in o){let X=0;o[U].split(",").forEach(z=>{let[O,V]=z.split("+");O=parseInt(O,36),V=V?parseInt(V,36):0,p.set(X+=O,M[U]);for(let G=V;G--;)p.set(++X,M[U])})}}return p.get(D)||h}const g=1,x=2,b=3,E=4,y=[null,"isol","init","fina","medi"];function S(D){const M=new Uint8Array(D.length);let U=h,X=g,z=-1;for(let O=0;O<D.length;O++){const V=D.codePointAt(O);let G=_(V)|0,Z=g;G&c||(U&(r|u|d)?G&(s|u|d)?(Z=b,(X===g||X===b)&&M[z]++):G&(r|h)&&(X===x||X===E)&&M[z]--:U&(s|h)&&(X===x||X===E)&&M[z]--,X=M[O]=Z,U=G,z=O,V>65535&&O++)}return M}function w(D,M){const U=[];for(let z=0;z<M.length;z++){const O=M.codePointAt(z);O>65535&&z++,U.push(a.U.codeToGlyph(D,O))}const X=D.GSUB;if(X){const{lookupList:z,featureList:O}=X;let V;const G=/^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/,Z=[];O.forEach(k=>{if(G.test(k.tag))for(let W=0;W<k.tab.length;W++){if(Z[k.tab[W]])continue;Z[k.tab[W]]=!0;const ae=z[k.tab[W]],J=/^(isol|init|fina|medi)$/.test(k.tag);J&&!V&&(V=S(M));for(let ne=0;ne<U.length;ne++)(!V||!J||y[V[ne]]===k.tag)&&a.U._applySubs(U,ne,ae,z)}})}return U}function R(D,M){const U=new Int16Array(M.length*3);let X=0;for(;X<M.length;X++){const G=M[X];if(G===-1)continue;U[X*3+2]=D.hmtx.aWidth[G];const Z=D.GPOS;if(Z){const k=Z.lookupList;for(let W=0;W<k.length;W++){const ae=k[W];for(let J=0;J<ae.tabs.length;J++){const ne=ae.tabs[J];if(ae.ltype===1){if(a._lctf.coverageIndex(ne.coverage,G)!==-1&&ne.pos){V(ne.pos,X);break}}else if(ae.ltype===2){let j=null,$=z();if($!==-1){const ie=a._lctf.coverageIndex(ne.coverage,M[$]);if(ie!==-1){if(ne.fmt===1){const F=ne.pairsets[ie];for(let Y=0;Y<F.length;Y++)F[Y].gid2===G&&(j=F[Y])}else if(ne.fmt===2){const F=a.U._getGlyphClass(M[$],ne.classDef1),Y=a.U._getGlyphClass(G,ne.classDef2);j=ne.matrix[F][Y]}if(j){j.val1&&V(j.val1,$),j.val2&&V(j.val2,X);break}}}}else if(ae.ltype===4){const j=a._lctf.coverageIndex(ne.markCoverage,G);if(j!==-1){const $=z(O),ie=$===-1?-1:a._lctf.coverageIndex(ne.baseCoverage,M[$]);if(ie!==-1){const F=ne.markArray[j],Y=ne.baseArray[ie][F.markClass];U[X*3]=Y.x-F.x+U[$*3]-U[$*3+2],U[X*3+1]=Y.y-F.y+U[$*3+1];break}}}else if(ae.ltype===6){const j=a._lctf.coverageIndex(ne.mark1Coverage,G);if(j!==-1){const $=z();if($!==-1){const ie=M[$];if(A(D,ie)===3){const F=a._lctf.coverageIndex(ne.mark2Coverage,ie);if(F!==-1){const Y=ne.mark1Array[j],H=ne.mark2Array[F][Y.markClass];U[X*3]=H.x-Y.x+U[$*3]-U[$*3+2],U[X*3+1]=H.y-Y.y+U[$*3+1];break}}}}}}}}else if(D.kern&&!D.cff){const k=z();if(k!==-1){const W=D.kern.glyph1.indexOf(M[k]);if(W!==-1){const ae=D.kern.rval[W].glyph2.indexOf(G);ae!==-1&&(U[k*3+2]+=D.kern.rval[W].vals[ae])}}}}return U;function z(G){for(let Z=X-1;Z>=0;Z--)if(M[Z]!==-1&&(!G||G(M[Z])))return Z;return-1}function O(G){return A(D,G)===1}function V(G,Z){for(let k=0;k<3;k++)U[Z*3+k]+=G[k]||0}}function A(D,M){const U=D.GDEF&&D.GDEF.glyphClassDef;return U?a.U._getGlyphClass(M,U):0}function L(...D){for(let M=0;M<D.length;M++)if(typeof D[M]=="number")return D[M]}function I(D){const M=Object.create(null),U=D["OS/2"],X=D.hhea,z=D.head.unitsPerEm,O=L(U&&U.sTypoAscender,X&&X.ascender,z),V={unitsPerEm:z,ascender:O,descender:L(U&&U.sTypoDescender,X&&X.descender,0),capHeight:L(U&&U.sCapHeight,O),xHeight:L(U&&U.sxHeight,O),lineGap:L(U&&U.sTypoLineGap,X&&X.lineGap),supportsCodePoint(G){return a.U.codeToGlyph(D,G)>0},forEachGlyph(G,Z,k,W){let ae=0;const J=1/V.unitsPerEm*Z,ne=w(D,G);let j=0;const $=R(D,ne);return ne.forEach((ie,F)=>{if(ie!==-1){let Y=M[ie];if(!Y){const{cmds:H,crds:K}=a.U.glyphToPath(D,ie);let te="",_e=0;for(let je=0,Fe=H.length;je<Fe;je++){const Le=n[H[je]];te+=H[je];for(let We=1;We<=Le;We++)te+=(We>1?",":"")+K[_e++]}let Se,ye,be,Ge;if(K.length){Se=ye=1/0,be=Ge=-1/0;for(let je=0,Fe=K.length;je<Fe;je+=2){let Le=K[je],We=K[je+1];Le<Se&&(Se=Le),We<ye&&(ye=We),Le>be&&(be=Le),We>Ge&&(Ge=We)}}else Se=be=ye=Ge=0;Y=M[ie]={index:ie,advanceWidth:D.hmtx.aWidth[ie],xMin:Se,yMin:ye,xMax:be,yMax:Ge,path:te}}W.call(null,Y,ae+$[F*3]*J,$[F*3+1]*J,j),ae+=$[F*3+2]*J,k&&(ae+=k*Z)}j+=G.codePointAt(j)>65535?2:1}),ae}};return V}return function(M){const U=new Uint8Array(M,0,4),X=a._bin.readASCII(U,0,4);if(X==="wOFF")M=e(M);else if(X==="wOF2")throw new Error("woff2 fonts not supported");return I(a.parse(M)[0])}}const jA=To({name:"Typr Font Parser",dependencies:[HA,WA,XA],init(a,e,n){const o=a(),r=e();return n(o,r)}});function YA(){return(function(a){var e=function(){this.buckets=new Map};e.prototype.add=function(R){var A=R>>5;this.buckets.set(A,(this.buckets.get(A)||0)|1<<(31&R))},e.prototype.has=function(R){var A=this.buckets.get(R>>5);return A!==void 0&&(A&1<<(31&R))!=0},e.prototype.serialize=function(){var R=[];return this.buckets.forEach((function(A,L){R.push((+L).toString(36)+":"+A.toString(36))})),R.join(",")},e.prototype.deserialize=function(R){var A=this;this.buckets.clear(),R.split(",").forEach((function(L){var I=L.split(":");A.buckets.set(parseInt(I[0],36),parseInt(I[1],36))}))};var n=Math.pow(2,8),o=n-1,r=~o;function s(R){var A=(function(I){return I&r})(R).toString(16),L=(function(I){return(I&r)+n-1})(R).toString(16);return"codepoint-index/plane"+(R>>16)+"/"+A+"-"+L+".json"}function u(R,A){var L=R&o,I=A.codePointAt(L/6|0);return((I=(I||48)-48)&1<<L%6)!=0}function c(R,A){var L;(L=R,L.replace(/U\+/gi,"").replace(/^,+|,+$/g,"").split(/,+/).map((function(I){return I.split("-").map((function(D){return parseInt(D.trim(),16)}))}))).forEach((function(I){var D=I[0],M=I[1];M===void 0&&(M=D),A(D,M)}))}function d(R,A){c(R,(function(L,I){for(var D=L;D<=I;D++)A(D)}))}var h={},p={},_=new WeakMap,g="https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";function x(R){var A=_.get(R);return A||(A=new e,d(R.ranges,(function(L){return A.add(L)})),_.set(R,A)),A}var b,E=new Map;function y(R,A,L){return R[A]?A:R[L]?L:(function(I){for(var D in I)return D})(R)}function S(R,A){var L=A;if(!R.includes(L)){L=1/0;for(var I=0;I<R.length;I++)Math.abs(R[I]-A)<Math.abs(L-A)&&(L=R[I])}return L}function w(R){return b||(b=new Set,d("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000",(function(A){b.add(A)}))),b.has(R)}return a.CodePointSet=e,a.clearCache=function(){h={},p={}},a.getFontsForString=function(R,A){A===void 0&&(A={});var L,I=A.lang;I===void 0&&(I=new RegExp("\\p{Script=Hangul}","u").test(L=R)?"ko":new RegExp("\\p{Script=Hiragana}|\\p{Script=Katakana}","u").test(L)?"ja":"en");var D=A.category;D===void 0&&(D="sans-serif");var M=A.style;M===void 0&&(M="normal");var U=A.weight;U===void 0&&(U=400);var X=(A.dataUrl||g).replace(/\/$/g,""),z=new Map,O=new Uint8Array(R.length),V={},G={},Z=new Array(R.length),k=new Map,W=!1;function ae(j){var $=E.get(j);return $||($=fetch(X+"/"+j).then((function(ie){if(!ie.ok)throw new Error(ie.statusText);return ie.json().then((function(F){if(!Array.isArray(F)||F[0]!==1)throw new Error("Incorrect schema version; need 1, got "+F[0]);return F[1]}))})).catch((function(ie){if(X!==g)return W||(console.error('unicode-font-resolver: Failed loading from dataUrl "'+X+'", trying default CDN. '+ie.message),W=!0),X=g,E.delete(j),ae(j);throw ie})),E.set(j,$)),$}for(var J=function(j){var $=R.codePointAt(j),ie=s($);Z[j]=ie,h[ie]||k.has(ie)||k.set(ie,ae(ie).then((function(F){h[ie]=F}))),$>65535&&(j++,ne=j)},ne=0;ne<R.length;ne++)J(ne);return Promise.all(k.values()).then((function(){k.clear();for(var j=function(ie){var F=R.codePointAt(ie),Y=null,H=h[Z[ie]],K=void 0;for(var te in H){var _e=G[te];if(_e===void 0&&(_e=G[te]=new RegExp(te).test(I||"en")),_e){for(var Se in K=te,H[te])if(u(F,H[te][Se])){Y=Se;break}break}}if(!Y){e:for(var ye in H)if(ye!==K){for(var be in H[ye])if(u(F,H[ye][be])){Y=be;break e}}}Y||(console.debug("No font coverage for U+"+F.toString(16)),Y="latin"),Z[ie]=Y,p[Y]||k.has(Y)||k.set(Y,ae("font-meta/"+Y+".json").then((function(Ge){p[Y]=Ge}))),F>65535&&(ie++,$=ie)},$=0;$<R.length;$++)j($);return Promise.all(k.values())})).then((function(){for(var j,$=null,ie=0;ie<R.length;ie++){var F=R.codePointAt(ie);if($&&(w(F)||x($).has(F)))O[ie]=O[ie-1];else{$=p[Z[ie]];var Y=V[$.id];if(!Y){var H=$.typeforms,K=y(H,D,"sans-serif"),te=y(H[K],M,"normal"),_e=S((j=H[K])===null||j===void 0?void 0:j[te],U);Y=V[$.id]=X+"/font-files/"+$.id+"/"+K+"."+te+"."+_e+".woff"}var Se=z.get(Y);Se==null&&(Se=z.size,z.set(Y,Se)),O[ie]=Se}F>65535&&(ie++,O[ie]=O[ie-1])}return{fontUrls:Array.from(z.keys()),chars:O}}))},Object.defineProperty(a,"__esModule",{value:!0}),a})({})}function qA(a,e){const n=Object.create(null),o=Object.create(null);function r(u,c){const d=h=>{console.error(`Failure loading font ${u}`,h)};try{const h=new XMLHttpRequest;h.open("get",u,!0),h.responseType="arraybuffer",h.onload=function(){if(h.status>=400)d(new Error(h.statusText));else if(h.status>0)try{const p=a(h.response);p.src=u,c(p)}catch(p){d(p)}},h.onerror=d,h.send()}catch(h){d(h)}}function s(u,c){let d=n[u];d?c(d):o[u]?o[u].push(c):(o[u]=[c],r(u,h=>{h.src=u,n[u]=h,o[u].forEach(p=>p(h)),delete o[u]}))}return function(u,c,{lang:d,fonts:h=[],style:p="normal",weight:_="normal",unicodeFontsURL:g}={}){const x=new Uint8Array(u.length),b=[];u.length||w();const E=new Map,y=[];if(p!=="italic"&&(p="normal"),typeof _!="number"&&(_=_==="bold"?700:400),h&&!Array.isArray(h)&&(h=[h]),h=h.slice().filter(A=>!A.lang||A.lang.test(d)).reverse(),h.length){let D=0;(function M(U=0){for(let X=U,z=u.length;X<z;X++){const O=u.codePointAt(X);if(D===1&&b[x[X-1]].supportsCodePoint(O)||X>0&&/\s/.test(u[X]))x[X]=x[X-1],D===2&&(y[y.length-1][1]=X);else for(let V=x[X],G=h.length;V<=G;V++)if(V===G){const Z=D===2?y[y.length-1]:y[y.length]=[X,X];Z[1]=X,D=2}else{x[X]=V;const{src:Z,unicodeRange:k}=h[V];if(!k||R(O,k)){const W=n[Z];if(!W){s(Z,()=>{M(X)});return}if(W.supportsCodePoint(O)){let ae=E.get(W);typeof ae!="number"&&(ae=b.length,b.push(W),E.set(W,ae)),x[X]=ae,D=1;break}}}O>65535&&X+1<z&&(x[X+1]=x[X],X++,D===2&&(y[y.length-1][1]=X))}S()})()}else y.push([0,u.length-1]),S();function S(){if(y.length){const A=y.map(L=>u.substring(L[0],L[1]+1)).join(`
`);e.getFontsForString(A,{lang:d||void 0,style:p,weight:_,dataUrl:g}).then(({fontUrls:L,chars:I})=>{const D=b.length;let M=0;y.forEach(X=>{for(let z=0,O=X[1]-X[0];z<=O;z++)x[X[0]+z]=I[M++]+D;M++});let U=0;L.forEach((X,z)=>{s(X,O=>{b[z+D]=O,++U===L.length&&w()})})})}else w()}function w(){c({chars:x,fonts:b})}function R(A,L){for(let I=0;I<L.length;I++){const[D,M=D]=L[I];if(D<=A&&A<=M)return!0}return!1}}}const KA=To({name:"FontResolver",dependencies:[qA,jA,YA],init(a,e,n){return a(e,n())}});function ZA(a,e){const o=/[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/,r="[^\\S\\u00A0]",s=new RegExp(`${r}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);function u({text:b,lang:E,fonts:y,style:S,weight:w,preResolvedFonts:R,unicodeFontsURL:A},L){const I=({chars:D,fonts:M})=>{let U,X;const z=[];for(let O=0;O<D.length;O++)D[O]!==X?(X=D[O],z.push(U={start:O,end:O,fontObj:M[D[O]]})):U.end=O;L(z)};R?I(R):a(b,I,{lang:E,fonts:y,style:S,weight:w,unicodeFontsURL:A})}function c({text:b="",font:E,lang:y,sdfGlyphSize:S=64,fontSize:w=400,fontWeight:R=1,fontStyle:A="normal",letterSpacing:L=0,lineHeight:I="normal",maxWidth:D=1/0,direction:M,textAlign:U="left",textIndent:X=0,whiteSpace:z="normal",overflowWrap:O="normal",anchorX:V=0,anchorY:G=0,metricsOnly:Z=!1,unicodeFontsURL:k,preResolvedFonts:W=null,includeCaretPositions:ae=!1,chunkedBoundsSize:J=8192,colorRanges:ne=null},j){const $=_(),ie={fontLoad:0,typesetting:0};b.indexOf("\r")>-1&&(console.info("Typesetter: got text with \\r chars; normalizing to \\n"),b=b.replace(/\r\n/g,`
`).replace(/\r/g,`
`)),w=+w,L=+L,D=+D,I=I||"normal",X=+X,u({text:b,lang:y,style:A,weight:R,fonts:typeof E=="string"?[{src:E}]:E,unicodeFontsURL:k,preResolvedFonts:W},F=>{ie.fontLoad=_()-$;const Y=isFinite(D);let H=null,K=null,te=null,_e=null,Se=null,ye=null,be=null,Ge=null,je=0,Fe=0,Le=z!=="nowrap";const We=new Map,B=_();let Ve=X,Ie=0,xe=new g;const De=[xe];F.forEach(oe=>{const{fontObj:se}=oe,{ascender:Pe,descender:we,unitsPerEm:ze,lineGap:Ze,capHeight:Me,xHeight:Te}=se;let Ae=We.get(se);if(!Ae){const Ee=w/ze,Re=I==="normal"?(Pe-we+Ze)*Ee:I*w,Ke=(Re-(Pe-we)*Ee)/2,Ce=Math.min(Re,(Pe-we)*Ee),ue=(Pe+we)/2*Ee+Ce/2;Ae={index:We.size,src:se.src,fontObj:se,fontSizeMult:Ee,unitsPerEm:ze,ascender:Pe*Ee,descender:we*Ee,capHeight:Me*Ee,xHeight:Te*Ee,lineHeight:Re,baseline:-Ke-Pe*Ee,caretTop:ue,caretBottom:ue-Ce},We.set(se,Ae)}const{fontSizeMult:Be}=Ae,Ne=b.slice(oe.start,oe.end+1);let lt,ee;se.forEachGlyph(Ne,w,L,(Ee,Re,Ke,Ce)=>{Re+=Ie,Ce+=oe.start,lt=Re,ee=Ee;const ue=b.charAt(Ce),He=Ee.advanceWidth*Be,nt=xe.count;let tt;if("isEmpty"in Ee||(Ee.isWhitespace=!!ue&&new RegExp(r).test(ue),Ee.canBreakAfter=!!ue&&s.test(ue),Ee.isEmpty=Ee.xMin===Ee.xMax||Ee.yMin===Ee.yMax||o.test(ue)),!Ee.isWhitespace&&!Ee.isEmpty&&Fe++,Le&&Y&&!Ee.isWhitespace&&Re+He+Ve>D&&nt){if(xe.glyphAt(nt-1).glyphObj.canBreakAfter)tt=new g,Ve=-Re;else for(let Wt=nt;Wt--;)if(Wt===0&&O==="break-word"){tt=new g,Ve=-Re;break}else if(xe.glyphAt(Wt).glyphObj.canBreakAfter){tt=xe.splitAt(Wt+1);const kt=tt.glyphAt(0).x;Ve-=kt;for(let Kt=tt.count;Kt--;)tt.glyphAt(Kt).x-=kt;break}tt&&(xe.isSoftWrapped=!0,xe=tt,De.push(xe),je=D)}let st=xe.glyphAt(xe.count);st.glyphObj=Ee,st.x=Re+Ve,st.y=Ke,st.width=He,st.charIndex=Ce,st.fontData=Ae,ue===`
`&&(xe=new g,De.push(xe),Ve=-(Re+He+L*w)+X)}),Ie=lt+ee.advanceWidth*Be+L*w});let N=0;De.forEach(oe=>{let se=!0;for(let Pe=oe.count;Pe--;){const we=oe.glyphAt(Pe);se&&!we.glyphObj.isWhitespace&&(oe.width=we.x+we.width,oe.width>je&&(je=oe.width),se=!1);let{lineHeight:ze,capHeight:Ze,xHeight:Me,baseline:Te}=we.fontData;ze>oe.lineHeight&&(oe.lineHeight=ze);const Ae=Te-oe.baseline;Ae<0&&(oe.baseline+=Ae,oe.cap+=Ae,oe.ex+=Ae),oe.cap=Math.max(oe.cap,oe.baseline+Ze),oe.ex=Math.max(oe.ex,oe.baseline+Me)}oe.baseline-=N,oe.cap-=N,oe.ex-=N,N+=oe.lineHeight});let T=0,q=0;if(V&&(typeof V=="number"?T=-V:typeof V=="string"&&(T=-je*(V==="left"?0:V==="center"?.5:V==="right"?1:h(V)))),G&&(typeof G=="number"?q=-G:typeof G=="string"&&(q=G==="top"?0:G==="top-baseline"?-De[0].baseline:G==="top-cap"?-De[0].cap:G==="top-ex"?-De[0].ex:G==="middle"?N/2:G==="bottom"?N:G==="bottom-baseline"?-De[De.length-1].baseline:h(G)*N)),!Z){const oe=e.getEmbeddingLevels(b,M);H=new Uint16Array(Fe),K=new Uint8Array(Fe),te=new Float32Array(Fe*2),_e={},be=[1/0,1/0,-1/0,-1/0],Ge=[],ae&&(ye=new Float32Array(b.length*4)),ne&&(Se=new Uint8Array(Fe*3));let se=0,Pe=-1,we=-1,ze,Ze;if(De.forEach((Me,Te)=>{let{count:Ae,width:Be}=Me;if(Ae>0){let Ne=0;for(let Ce=Ae;Ce--&&Me.glyphAt(Ce).glyphObj.isWhitespace;)Ne++;let lt=0,ee=0;if(U==="center")lt=(je-Be)/2;else if(U==="right")lt=je-Be;else if(U==="justify"&&Me.isSoftWrapped){let Ce=0;for(let ue=Ae-Ne;ue--;)Me.glyphAt(ue).glyphObj.isWhitespace&&Ce++;ee=(je-Be)/Ce}if(ee||lt){let Ce=0;for(let ue=0;ue<Ae;ue++){let He=Me.glyphAt(ue);const nt=He.glyphObj;He.x+=lt+Ce,ee!==0&&nt.isWhitespace&&ue<Ae-Ne&&(Ce+=ee,He.width+=ee)}}const Ee=e.getReorderSegments(b,oe,Me.glyphAt(0).charIndex,Me.glyphAt(Me.count-1).charIndex);for(let Ce=0;Ce<Ee.length;Ce++){const[ue,He]=Ee[Ce];let nt=1/0,tt=-1/0;for(let st=0;st<Ae;st++)if(Me.glyphAt(st).charIndex>=ue){let Wt=st,kt=st;for(;kt<Ae;kt++){let Kt=Me.glyphAt(kt);if(Kt.charIndex>He)break;kt<Ae-Ne&&(nt=Math.min(nt,Kt.x),tt=Math.max(tt,Kt.x+Kt.width))}for(let Kt=Wt;Kt<kt;Kt++){const yn=Me.glyphAt(Kt);yn.x=tt-(yn.x+yn.width-nt)}break}}let Re;const Ke=Ce=>Re=Ce;for(let Ce=0;Ce<Ae;Ce++){const ue=Me.glyphAt(Ce);Re=ue.glyphObj;const He=Re.index,nt=oe.levels[ue.charIndex]&1;if(nt){const tt=e.getMirroredCharacter(b[ue.charIndex]);tt&&ue.fontData.fontObj.forEachGlyph(tt,0,0,Ke)}if(ae){const{charIndex:tt,fontData:st}=ue,Wt=ue.x+T,kt=ue.x+ue.width+T;ye[tt*4]=nt?kt:Wt,ye[tt*4+1]=nt?Wt:kt,ye[tt*4+2]=Me.baseline+st.caretBottom+q,ye[tt*4+3]=Me.baseline+st.caretTop+q;const Kt=tt-Pe;Kt>1&&p(ye,Pe,Kt),Pe=tt}if(ne){const{charIndex:tt}=ue;for(;tt>we;)we++,ne.hasOwnProperty(we)&&(Ze=ne[we])}if(!Re.isWhitespace&&!Re.isEmpty){const tt=se++,{fontSizeMult:st,src:Wt,index:kt}=ue.fontData,Kt=_e[Wt]||(_e[Wt]={});Kt[He]||(Kt[He]={path:Re.path,pathBounds:[Re.xMin,Re.yMin,Re.xMax,Re.yMax]});const yn=ue.x+T,bn=ue.y+Me.baseline+q;te[tt*2]=yn,te[tt*2+1]=bn;const Zn=yn+Re.xMin*st,ii=bn+Re.yMin*st,un=yn+Re.xMax*st,on=bn+Re.yMax*st;Zn<be[0]&&(be[0]=Zn),ii<be[1]&&(be[1]=ii),un>be[2]&&(be[2]=un),on>be[3]&&(be[3]=on),tt%J===0&&(ze={start:tt,end:tt,rect:[1/0,1/0,-1/0,-1/0]},Ge.push(ze)),ze.end++;const en=ze.rect;if(Zn<en[0]&&(en[0]=Zn),ii<en[1]&&(en[1]=ii),un>en[2]&&(en[2]=un),on>en[3]&&(en[3]=on),H[tt]=He,K[tt]=kt,ne){const vi=tt*3;Se[vi]=Ze>>16&255,Se[vi+1]=Ze>>8&255,Se[vi+2]=Ze&255}}}}}),ye){const Me=b.length-Pe;Me>1&&p(ye,Pe,Me)}}const de=[];We.forEach(({index:oe,src:se,unitsPerEm:Pe,ascender:we,descender:ze,lineHeight:Ze,capHeight:Me,xHeight:Te})=>{de[oe]={src:se,unitsPerEm:Pe,ascender:we,descender:ze,lineHeight:Ze,capHeight:Me,xHeight:Te}}),ie.typesetting=_()-B,j({glyphIds:H,glyphFontIndices:K,glyphPositions:te,glyphData:_e,fontData:de,caretPositions:ye,glyphColors:Se,chunkedBounds:Ge,fontSize:w,topBaseline:q+De[0].baseline,blockBounds:[T,q-N,T+je,q],visibleBounds:be,timings:ie})})}function d(b,E){c({...b,metricsOnly:!0},y=>{const[S,w,R,A]=y.blockBounds;E({width:R-S,height:A-w})})}function h(b){let E=b.match(/^([\d.]+)%$/),y=E?parseFloat(E[1]):NaN;return isNaN(y)?0:y/100}function p(b,E,y){const S=b[E*4],w=b[E*4+1],R=b[E*4+2],A=b[E*4+3],L=(w-S)/y;for(let I=0;I<y;I++){const D=(E+I)*4;b[D]=S+L*I,b[D+1]=S+L*(I+1),b[D+2]=R,b[D+3]=A}}function _(){return(self.performance||Date).now()}function g(){this.data=[]}const x=["glyphObj","x","y","width","charIndex","fontData"];return g.prototype={width:0,lineHeight:0,baseline:0,cap:0,ex:0,isSoftWrapped:!1,get count(){return Math.ceil(this.data.length/x.length)},glyphAt(b){let E=g.flyweight;return E.data=this.data,E.index=b,E},splitAt(b){let E=new g;return E.data=this.data.splice(b*x.length),E}},g.flyweight=x.reduce((b,E,y,S)=>(Object.defineProperty(b,E,{get(){return this.data[this.index*x.length+y]},set(w){this.data[this.index*x.length+y]=w}}),b),{data:null,index:0}),{typeset:c,measure:d}}const us=()=>(self.performance||Date).now(),yc=d_();let ov;function QA(a,e,n,o,r,s,u,c,d,h,p=!0){return p?$A(a,e,n,o,r,s,u,c,d,h).then(null,_=>(ov||(console.warn("WebGL SDF generation failed, falling back to JS",_),ov=!0),uv(a,e,n,o,r,s,u,c,d,h))):uv(a,e,n,o,r,s,u,c,d,h)}const sc=[],JA=5;let Qh=0;function p_(){const a=us();for(;sc.length&&us()-a<JA;)sc.shift()();Qh=sc.length?setTimeout(p_,0):0}const $A=(...a)=>new Promise((e,n)=>{sc.push(()=>{const o=us();try{yc.webgl.generateIntoCanvas(...a),e({timing:us()-o})}catch(r){n(r)}}),Qh||(Qh=setTimeout(p_,0))}),e3=4,t3=2e3,lv={};let n3=0;function uv(a,e,n,o,r,s,u,c,d,h){const p="TroikaTextSDFGenerator_JS_"+n3++%e3;let _=lv[p];return _||(_=lv[p]={workerModule:To({name:p,workerId:p,dependencies:[d_,us],init(g,x){const b=g().javascript.generate;return function(...E){const y=x();return{textureData:b(...E),timing:x()-y}}},getTransferables(g){return[g.textureData.buffer]}}),requests:0,idleTimer:null}),_.requests++,clearTimeout(_.idleTimer),_.workerModule(a,e,n,o,r,s).then(({textureData:g,timing:x})=>{const b=us(),E=new Uint8Array(g.length*4);for(let y=0;y<g.length;y++)E[y*4+h]=g[y];return yc.webglUtils.renderImageData(u,E,c,d,a,e,1<<3-h),x+=us()-b,--_.requests===0&&(_.idleTimer=setTimeout(()=>{LA(p)},t3)),{timing:x}})}function i3(a){a._warm||(yc.webgl.isSupported(a),a._warm=!0)}const r3=yc.webglUtils.resizeWebGLCanvasWithoutClearing,Ta={defaultFontURL:null,unicodeFontsURL:null,sdfGlyphSize:64,sdfMargin:1/16,sdfExponent:9,textureWidth:2048,useWorker:!0},a3=new Rt;let m_=!1;function uo(){return(self.performance||Date).now()}function s3(a){m_?console.warn("configureTextBuilder called after first font request; will be ignored."):v_(Ta,a)}const cv=Object.create(null);function o3(a,e){m_=!0,a=v_({},a);const n=uo(),{defaultFontURL:o}=Ta,r=[];if(o&&r.push({label:"default",src:fv(o)}),a.font&&r.push({label:"user",src:fv(a.font)}),a.font=r,a.text=""+a.text,a.sdfGlyphSize=a.sdfGlyphSize||Ta.sdfGlyphSize,a.unicodeFontsURL=a.unicodeFontsURL||Ta.unicodeFontsURL,a.colorRanges!=null){let x={};for(let b in a.colorRanges)if(a.colorRanges.hasOwnProperty(b)){let E=a.colorRanges[b];typeof E!="number"&&(E=a3.set(E).getHex()),x[b]=E}a.colorRanges=x}Object.freeze(a);const{textureWidth:s,sdfExponent:u}=Ta,{sdfGlyphSize:c}=a,d=s/c*4;let h=cv[c];if(!h){const x=document.createElement("canvas");x.width=s,x.height=c*256/d,h=cv[c]={glyphCount:0,sdfGlyphSize:c,sdfCanvas:x,sdfTexture:new Un(x,void 0,void 0,void 0,Pn,Pn),contextLost:!1,glyphsByFont:new Map},h.sdfTexture.generateMipmaps=!1,l3(h)}const{sdfTexture:p,sdfCanvas:_}=h;(Ta.useWorker?x_:c3)(a).then(x=>{const{glyphIds:b,glyphFontIndices:E,fontData:y,glyphPositions:S,fontSize:w,timings:R}=x,A=[],L=new Float32Array(b.length*4);let I=0,D=0;const M=uo(),U=y.map(G=>{let Z=h.glyphsByFont.get(G.src);return Z||h.glyphsByFont.set(G.src,Z=new Map),Z});b.forEach((G,Z)=>{const k=E[Z],{src:W,unitsPerEm:ae}=y[k];let J=U[k].get(G);if(!J){const{path:F,pathBounds:Y}=x.glyphData[W][G],H=Math.max(Y[2]-Y[0],Y[3]-Y[1])/c*(Ta.sdfMargin*c+.5),K=h.glyphCount++,te=[Y[0]-H,Y[1]-H,Y[2]+H,Y[3]+H];U[k].set(G,J={path:F,atlasIndex:K,sdfViewBox:te}),A.push(J)}const{sdfViewBox:ne}=J,j=S[D++],$=S[D++],ie=w/ae;L[I++]=j+ne[0]*ie,L[I++]=$+ne[1]*ie,L[I++]=j+ne[2]*ie,L[I++]=$+ne[3]*ie,b[Z]=J.atlasIndex}),R.quads=(R.quads||0)+(uo()-M);const X=uo();R.sdf={};const z=_.height,O=Math.ceil(h.glyphCount/d),V=Math.pow(2,Math.ceil(Math.log2(O*c)));V>z&&(console.info(`Increasing SDF texture size ${z}->${V}`),r3(_,s,V),p.dispose()),Promise.all(A.map(G=>g_(G,h,a.gpuAccelerateSDF).then(({timing:Z})=>{R.sdf[G.atlasIndex]=Z}))).then(()=>{A.length&&!h.contextLost&&(__(h),p.needsUpdate=!0),R.sdfTotal=uo()-X,R.total=uo()-n,e(Object.freeze({parameters:a,sdfTexture:p,sdfGlyphSize:c,sdfExponent:u,glyphBounds:L,glyphAtlasIndices:b,glyphColors:x.glyphColors,caretPositions:x.caretPositions,chunkedBounds:x.chunkedBounds,ascender:x.ascender,descender:x.descender,lineHeight:x.lineHeight,capHeight:x.capHeight,xHeight:x.xHeight,topBaseline:x.topBaseline,blockBounds:x.blockBounds,visibleBounds:x.visibleBounds,timings:x.timings}))})}),Promise.resolve().then(()=>{h.contextLost||i3(_)})}function g_({path:a,atlasIndex:e,sdfViewBox:n},{sdfGlyphSize:o,sdfCanvas:r,contextLost:s},u){if(s)return Promise.resolve({timing:-1});const{textureWidth:c,sdfExponent:d}=Ta,h=Math.max(n[2]-n[0],n[3]-n[1]),p=Math.floor(e/4),_=p%(c/o)*o,g=Math.floor(p/(c/o))*o,x=e%4;return QA(o,o,a,n,h,d,r,_,g,x,u)}function l3(a){const e=a.sdfCanvas;e.addEventListener("webglcontextlost",n=>{console.log("Context Lost",n),n.preventDefault(),a.contextLost=!0}),e.addEventListener("webglcontextrestored",n=>{console.log("Context Restored",n),a.contextLost=!1;const o=[];a.glyphsByFont.forEach(r=>{r.forEach(s=>{o.push(g_(s,a,!0))})}),Promise.all(o).then(()=>{__(a),a.sdfTexture.needsUpdate=!0})})}function v_(a,e){for(let n in e)e.hasOwnProperty(n)&&(a[n]=e[n]);return a}let Zu;function fv(a){return Zu||(Zu=typeof document>"u"?{}:document.createElement("a")),Zu.href=a,Zu.href}function __(a){if(typeof createImageBitmap!="function"){console.info("Safari<15: applying SDF canvas workaround");const{sdfCanvas:e,sdfTexture:n}=a,{width:o,height:r}=e,s=a.sdfCanvas.getContext("webgl");let u=n.image.data;(!u||u.length!==o*r*4)&&(u=new Uint8Array(o*r*4),n.image={width:o,height:r,data:u},n.flipY=!1,n.isDataTexture=!0),s.readPixels(0,0,o,r,s.RGBA,s.UNSIGNED_BYTE,u)}}const u3=To({name:"Typesetter",dependencies:[ZA,KA,FA],init(a,e,n){return a(e,n())}}),x_=To({name:"Typesetter",dependencies:[u3],init(a){return function(e){return new Promise(n=>{a.typeset(e,n)})}},getTransferables(a){const e=[];for(let n in a)a[n]&&a[n].buffer&&e.push(a[n].buffer);return e}}),c3=x_.onMainThread,dv={};function f3(a){let e=dv[a];return e||(e=dv[a]=new Qr(1,1,a,a).translate(.5,.5,0)),e}const d3="aTroikaGlyphBounds",hv="aTroikaGlyphIndex",h3="aTroikaGlyphColor";class p3 extends by{constructor(){super(),this.detail=1,this.curveRadius=0,this.groups=[{start:0,count:1/0,materialIndex:0},{start:0,count:1/0,materialIndex:1}],this.boundingSphere=new vc,this.boundingBox=new ds}computeBoundingSphere(){}computeBoundingBox(){}set detail(e){if(e!==this._detail){this._detail=e,(typeof e!="number"||e<1)&&(e=1);let n=f3(e);["position","normal","uv"].forEach(o=>{this.attributes[o]=n.attributes[o].clone()}),this.setIndex(n.getIndex().clone())}}get detail(){return this._detail}set curveRadius(e){e!==this._curveRadius&&(this._curveRadius=e,this._updateBounds())}get curveRadius(){return this._curveRadius}updateGlyphs(e,n,o,r,s){this.updateAttributeData(d3,e,4),this.updateAttributeData(hv,n,1),this.updateAttributeData(h3,s,3),this._blockBounds=o,this._chunkedBounds=r,this.instanceCount=n.length,this._updateBounds()}_updateBounds(){const e=this._blockBounds;if(e){const{curveRadius:n,boundingBox:o}=this;if(n){const{PI:r,floor:s,min:u,max:c,sin:d,cos:h}=Math,p=r/2,_=r*2,g=Math.abs(n),x=e[0]/g,b=e[2]/g,E=s((x+p)/_)!==s((b+p)/_)?-g:u(d(x)*g,d(b)*g),y=s((x-p)/_)!==s((b-p)/_)?g:c(d(x)*g,d(b)*g),S=s((x+r)/_)!==s((b+r)/_)?g*2:c(g-h(x)*g,g-h(b)*g);o.min.set(E,e[1],n<0?-S:0),o.max.set(y,e[3],n<0?0:S)}else o.min.set(e[0],e[1],0),o.max.set(e[2],e[3],0);o.getBoundingSphere(this.boundingSphere)}}applyClipRect(e){let n=this.getAttribute(hv).count,o=this._chunkedBounds;if(o)for(let r=o.length;r--;){n=o[r].end;let s=o[r].rect;if(s[1]<e.w&&s[3]>e.y&&s[0]<e.z&&s[2]>e.x)break}this.instanceCount=n}updateAttributeData(e,n,o){const r=this.getAttribute(e);n?r&&r.array.length===n.length?(r.array.set(n),r.needsUpdate=!0):(this.setAttribute(e,new uy(n,o)),delete this._maxInstanceCount,this.dispose()):r&&this.deleteAttribute(e)}}const m3=`
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform vec4 uTroikaTotalBounds;
uniform vec4 uTroikaClipRect;
uniform mat3 uTroikaOrient;
uniform bool uTroikaUseGlyphColors;
uniform float uTroikaEdgeOffset;
uniform float uTroikaBlurRadius;
uniform vec2 uTroikaPositionOffset;
uniform float uTroikaCurveRadius;
attribute vec4 aTroikaGlyphBounds;
attribute float aTroikaGlyphIndex;
attribute vec3 aTroikaGlyphColor;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec3 vTroikaGlyphColor;
varying vec2 vTroikaGlyphDimensions;
`,g3=`
vec4 bounds = aTroikaGlyphBounds;
bounds.xz += uTroikaPositionOffset.x;
bounds.yw -= uTroikaPositionOffset.y;

vec4 outlineBounds = vec4(
  bounds.xy - uTroikaEdgeOffset - uTroikaBlurRadius,
  bounds.zw + uTroikaEdgeOffset + uTroikaBlurRadius
);
vec4 clippedBounds = vec4(
  clamp(outlineBounds.xy, uTroikaClipRect.xy, uTroikaClipRect.zw),
  clamp(outlineBounds.zw, uTroikaClipRect.xy, uTroikaClipRect.zw)
);

vec2 clippedXY = (mix(clippedBounds.xy, clippedBounds.zw, position.xy) - bounds.xy) / (bounds.zw - bounds.xy);

position.xy = mix(bounds.xy, bounds.zw, clippedXY);

uv = (position.xy - uTroikaTotalBounds.xy) / (uTroikaTotalBounds.zw - uTroikaTotalBounds.xy);

float rad = uTroikaCurveRadius;
if (rad != 0.0) {
  float angle = position.x / rad;
  position.xz = vec2(sin(angle) * rad, rad - cos(angle) * rad);
  normal.xz = vec2(sin(angle), cos(angle));
}
  
position = uTroikaOrient * position;
normal = uTroikaOrient * normal;

vTroikaGlyphUV = clippedXY.xy;
vTroikaGlyphDimensions = vec2(bounds[2] - bounds[0], bounds[3] - bounds[1]);


float txCols = uTroikaSDFTextureSize.x / uTroikaSDFGlyphSize;
vec2 txUvPerSquare = uTroikaSDFGlyphSize / uTroikaSDFTextureSize;
vec2 txStartUV = txUvPerSquare * vec2(
  mod(floor(aTroikaGlyphIndex / 4.0), txCols),
  floor(floor(aTroikaGlyphIndex / 4.0) / txCols)
);
vTroikaTextureUVBounds = vec4(txStartUV, vec2(txStartUV) + txUvPerSquare);
vTroikaTextureChannel = mod(aTroikaGlyphIndex, 4.0);
`,v3=`
uniform sampler2D uTroikaSDFTexture;
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform float uTroikaSDFExponent;
uniform float uTroikaEdgeOffset;
uniform float uTroikaFillOpacity;
uniform float uTroikaBlurRadius;
uniform vec3 uTroikaStrokeColor;
uniform float uTroikaStrokeWidth;
uniform float uTroikaStrokeOpacity;
uniform bool uTroikaSDFDebug;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec2 vTroikaGlyphDimensions;

float troikaSdfValueToSignedDistance(float alpha) {
  // Inverse of exponential encoding in webgl-sdf-generator
  
  float maxDimension = max(vTroikaGlyphDimensions.x, vTroikaGlyphDimensions.y);
  float absDist = (1.0 - pow(2.0 * (alpha > 0.5 ? 1.0 - alpha : alpha), 1.0 / uTroikaSDFExponent)) * maxDimension;
  float signedDist = absDist * (alpha > 0.5 ? -1.0 : 1.0);
  return signedDist;
}

float troikaGlyphUvToSdfValue(vec2 glyphUV) {
  vec2 textureUV = mix(vTroikaTextureUVBounds.xy, vTroikaTextureUVBounds.zw, glyphUV);
  vec4 rgba = texture2D(uTroikaSDFTexture, textureUV);
  float ch = floor(vTroikaTextureChannel + 0.5); //NOTE: can't use round() in WebGL1
  return ch == 0.0 ? rgba.r : ch == 1.0 ? rgba.g : ch == 2.0 ? rgba.b : rgba.a;
}

float troikaGlyphUvToDistance(vec2 uv) {
  return troikaSdfValueToSignedDistance(troikaGlyphUvToSdfValue(uv));
}

float troikaGetAADist() {
  
  #if defined(GL_OES_standard_derivatives) || __VERSION__ >= 300
  return length(fwidth(vTroikaGlyphUV * vTroikaGlyphDimensions)) * 0.5;
  #else
  return vTroikaGlyphDimensions.x / 64.0;
  #endif
}

float troikaGetFragDistValue() {
  vec2 clampedGlyphUV = clamp(vTroikaGlyphUV, 0.5 / uTroikaSDFGlyphSize, 1.0 - 0.5 / uTroikaSDFGlyphSize);
  float distance = troikaGlyphUvToDistance(clampedGlyphUV);
 
  // Extrapolate distance when outside bounds:
  distance += clampedGlyphUV == vTroikaGlyphUV ? 0.0 : 
    length((vTroikaGlyphUV - clampedGlyphUV) * vTroikaGlyphDimensions);

  

  return distance;
}

float troikaGetEdgeAlpha(float distance, float distanceOffset, float aaDist) {
  #if defined(IS_DEPTH_MATERIAL) || defined(IS_DISTANCE_MATERIAL)
  float alpha = step(-distanceOffset, -distance);
  #else

  float alpha = smoothstep(
    distanceOffset + aaDist,
    distanceOffset - aaDist,
    distance
  );
  #endif

  return alpha;
}
`,_3=`
float aaDist = troikaGetAADist();
float fragDistance = troikaGetFragDistValue();
float edgeAlpha = uTroikaSDFDebug ?
  troikaGlyphUvToSdfValue(vTroikaGlyphUV) :
  troikaGetEdgeAlpha(fragDistance, uTroikaEdgeOffset, max(aaDist, uTroikaBlurRadius));

#if !defined(IS_DEPTH_MATERIAL) && !defined(IS_DISTANCE_MATERIAL)
vec4 fillRGBA = gl_FragColor;
fillRGBA.a *= uTroikaFillOpacity;
vec4 strokeRGBA = uTroikaStrokeWidth == 0.0 ? fillRGBA : vec4(uTroikaStrokeColor, uTroikaStrokeOpacity);
if (fillRGBA.a == 0.0) fillRGBA.rgb = strokeRGBA.rgb;
gl_FragColor = mix(fillRGBA, strokeRGBA, smoothstep(
  -uTroikaStrokeWidth - aaDist,
  -uTroikaStrokeWidth + aaDist,
  fragDistance
));
gl_FragColor.a *= edgeAlpha;
#endif

if (edgeAlpha == 0.0) {
  discard;
}
`;function x3(a){const e=Zh(a,{chained:!0,extensions:{derivatives:!0},uniforms:{uTroikaSDFTexture:{value:null},uTroikaSDFTextureSize:{value:new Pt},uTroikaSDFGlyphSize:{value:0},uTroikaSDFExponent:{value:0},uTroikaTotalBounds:{value:new Jt(0,0,0,0)},uTroikaClipRect:{value:new Jt(0,0,0,0)},uTroikaEdgeOffset:{value:0},uTroikaFillOpacity:{value:1},uTroikaPositionOffset:{value:new Pt},uTroikaCurveRadius:{value:0},uTroikaBlurRadius:{value:0},uTroikaStrokeWidth:{value:0},uTroikaStrokeColor:{value:new Rt},uTroikaStrokeOpacity:{value:1},uTroikaOrient:{value:new St},uTroikaUseGlyphColors:{value:!0},uTroikaSDFDebug:{value:!1}},vertexDefs:m3,vertexTransform:g3,fragmentDefs:v3,fragmentColorTransform:_3,customRewriter({vertexShader:n,fragmentShader:o}){let r=/\buniform\s+vec3\s+diffuse\b/;return r.test(o)&&(o=o.replace(r,"varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g,"vTroikaGlyphColor"),r.test(n)||(n=n.replace(h_,`uniform vec3 diffuse;
$&
vTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;
`))),{vertexShader:n,fragmentShader:o}}});return e.transparent=!0,e.forceSinglePass=!0,Object.defineProperties(e,{isTroikaTextMaterial:{value:!0},shadowSide:{get(){return this.side},set(){}}}),e}const yp=new dp({color:16777215,side:yr,transparent:!0}),pv=8421504,mv=new $t,Qu=new pe,qd=new pe,gl=[],S3=new pe,Kd="+x+y";function gv(a){return Array.isArray(a)?a[0]:a}let S_=()=>{const a=new ni(new Qr(1,1),yp);return S_=()=>a,a},y_=()=>{const a=new ni(new Qr(1,1,32,1),yp);return y_=()=>a,a};const y3={type:"syncstart"},b3={type:"synccomplete"},b_=["font","fontSize","fontStyle","fontWeight","lang","letterSpacing","lineHeight","maxWidth","overflowWrap","text","direction","textAlign","textIndent","whiteSpace","anchorX","anchorY","colorRanges","sdfGlyphSize"],M3=b_.concat("material","color","depthOffset","clipRect","curveRadius","orientation","glyphGeometryDetail");class M_ extends ni{constructor(){const e=new p3;super(e,null),this.text="",this.anchorX=0,this.anchorY=0,this.curveRadius=0,this.direction="auto",this.font=null,this.unicodeFontsURL=null,this.fontSize=.1,this.fontWeight="normal",this.fontStyle="normal",this.lang=null,this.letterSpacing=0,this.lineHeight="normal",this.maxWidth=1/0,this.overflowWrap="normal",this.textAlign="left",this.textIndent=0,this.whiteSpace="normal",this.material=null,this.color=null,this.colorRanges=null,this.outlineWidth=0,this.outlineColor=0,this.outlineOpacity=1,this.outlineBlur=0,this.outlineOffsetX=0,this.outlineOffsetY=0,this.strokeWidth=0,this.strokeColor=pv,this.strokeOpacity=1,this.fillOpacity=1,this.depthOffset=0,this.clipRect=null,this.orientation=Kd,this.glyphGeometryDetail=1,this.sdfGlyphSize=null,this.gpuAccelerateSDF=!0,this.debugSDF=!1}sync(e){this._needsSync&&(this._needsSync=!1,this._isSyncing?(this._queuedSyncs||(this._queuedSyncs=[])).push(e):(this._isSyncing=!0,this.dispatchEvent(y3),o3({text:this.text,font:this.font,lang:this.lang,fontSize:this.fontSize||.1,fontWeight:this.fontWeight||"normal",fontStyle:this.fontStyle||"normal",letterSpacing:this.letterSpacing||0,lineHeight:this.lineHeight||"normal",maxWidth:this.maxWidth,direction:this.direction||"auto",textAlign:this.textAlign,textIndent:this.textIndent,whiteSpace:this.whiteSpace,overflowWrap:this.overflowWrap,anchorX:this.anchorX,anchorY:this.anchorY,colorRanges:this.colorRanges,includeCaretPositions:!0,sdfGlyphSize:this.sdfGlyphSize,gpuAccelerateSDF:this.gpuAccelerateSDF,unicodeFontsURL:this.unicodeFontsURL},n=>{this._isSyncing=!1,this._textRenderInfo=n,this.geometry.updateGlyphs(n.glyphBounds,n.glyphAtlasIndices,n.blockBounds,n.chunkedBounds,n.glyphColors);const o=this._queuedSyncs;o&&(this._queuedSyncs=null,this._needsSync=!0,this.sync(()=>{o.forEach(r=>r&&r())})),this.dispatchEvent(b3),e&&e()})))}onBeforeRender(e,n,o,r,s,u){this.sync(),s.isTroikaTextMaterial&&this._prepareForRender(s)}dispose(){this.geometry.dispose()}get textRenderInfo(){return this._textRenderInfo||null}createDerivedMaterial(e){return x3(e)}get material(){let e=this._derivedMaterial;const n=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=yp.clone());if((!e||!e.isDerivedFrom(n))&&(e=this._derivedMaterial=this.createDerivedMaterial(n),n.addEventListener("dispose",function o(){n.removeEventListener("dispose",o),e.dispose()})),this.hasOutline()){let o=e._outlineMtl;return o||(o=e._outlineMtl=Object.create(e,{id:{value:e.id+.1}}),o.isTextOutlineMaterial=!0,o.depthWrite=!1,o.map=null,e.addEventListener("dispose",function r(){e.removeEventListener("dispose",r),o.dispose()})),[o,e]}else return e}set material(e){e&&e.isTroikaTextMaterial?(this._derivedMaterial=e,this._baseMaterial=e.baseMaterial):this._baseMaterial=e}hasOutline(){return!!(this.outlineWidth||this.outlineBlur||this.outlineOffsetX||this.outlineOffsetY)}get glyphGeometryDetail(){return this.geometry.detail}set glyphGeometryDetail(e){this.geometry.detail=e}get curveRadius(){return this.geometry.curveRadius}set curveRadius(e){this.geometry.curveRadius=e}get customDepthMaterial(){return gv(this.material).getDepthMaterial()}set customDepthMaterial(e){}get customDistanceMaterial(){return gv(this.material).getDistanceMaterial()}set customDistanceMaterial(e){}_prepareForRender(e){const n=e.isTextOutlineMaterial,o=e.uniforms,r=this.textRenderInfo;if(r){const{sdfTexture:c,blockBounds:d}=r;o.uTroikaSDFTexture.value=c,o.uTroikaSDFTextureSize.value.set(c.image.width,c.image.height),o.uTroikaSDFGlyphSize.value=r.sdfGlyphSize,o.uTroikaSDFExponent.value=r.sdfExponent,o.uTroikaTotalBounds.value.fromArray(d),o.uTroikaUseGlyphColors.value=!n&&!!r.glyphColors;let h=0,p=0,_=0,g,x,b,E=0,y=0;if(n){let{outlineWidth:w,outlineOffsetX:R,outlineOffsetY:A,outlineBlur:L,outlineOpacity:I}=this;h=this._parsePercent(w)||0,p=Math.max(0,this._parsePercent(L)||0),g=I,E=this._parsePercent(R)||0,y=this._parsePercent(A)||0}else _=Math.max(0,this._parsePercent(this.strokeWidth)||0),_&&(b=this.strokeColor,o.uTroikaStrokeColor.value.set(b??pv),x=this.strokeOpacity,x==null&&(x=1)),g=this.fillOpacity;o.uTroikaEdgeOffset.value=h,o.uTroikaPositionOffset.value.set(E,y),o.uTroikaBlurRadius.value=p,o.uTroikaStrokeWidth.value=_,o.uTroikaStrokeOpacity.value=x,o.uTroikaFillOpacity.value=g??1,o.uTroikaCurveRadius.value=this.curveRadius||0;let S=this.clipRect;if(S&&Array.isArray(S)&&S.length===4)o.uTroikaClipRect.value.fromArray(S);else{const w=(this.fontSize||.1)*100;o.uTroikaClipRect.value.set(d[0]-w,d[1]-w,d[2]+w,d[3]+w)}this.geometry.applyClipRect(o.uTroikaClipRect.value)}o.uTroikaSDFDebug.value=!!this.debugSDF,e.polygonOffset=!!this.depthOffset,e.polygonOffsetFactor=e.polygonOffsetUnits=this.depthOffset||0;const s=n?this.outlineColor||0:this.color;if(s==null)delete e.color;else{const c=e.hasOwnProperty("color")?e.color:e.color=new Rt;(s!==c._input||typeof s=="object")&&c.set(c._input=s)}let u=this.orientation||Kd;if(u!==e._orientation){let c=o.uTroikaOrient.value;u=u.replace(/[^-+xyz]/g,"");let d=u!==Kd&&u.match(/^([-+])([xyz])([-+])([xyz])$/);if(d){let[,h,p,_,g]=d;Qu.set(0,0,0)[p]=h==="-"?1:-1,qd.set(0,0,0)[g]=_==="-"?-1:1,mv.lookAt(S3,Qu.cross(qd),qd),c.setFromMatrix4(mv)}else c.identity();e._orientation=u}}_parsePercent(e){if(typeof e=="string"){let n=e.match(/^(-?[\d.]+)%$/),o=n?parseFloat(n[1]):NaN;e=(isNaN(o)?0:o/100)*this.fontSize}return e}localPositionToTextCoords(e,n=new Pt){n.copy(e);const o=this.curveRadius;return o&&(n.x=Math.atan2(e.x,Math.abs(o)-Math.abs(e.z))*Math.abs(o)),n}worldPositionToTextCoords(e,n=new Pt){return Qu.copy(e),this.localPositionToTextCoords(this.worldToLocal(Qu),n)}raycast(e,n){const{textRenderInfo:o,curveRadius:r}=this;if(o){const s=o.blockBounds,u=r?y_():S_(),c=u.geometry,{position:d,uv:h}=c.attributes;for(let p=0;p<h.count;p++){let _=s[0]+h.getX(p)*(s[2]-s[0]);const g=s[1]+h.getY(p)*(s[3]-s[1]);let x=0;r&&(x=r-Math.cos(_/r)*r,_=Math.sin(_/r)*r),d.setXYZ(p,_,g,x)}c.boundingSphere=this.geometry.boundingSphere,c.boundingBox=this.geometry.boundingBox,u.matrixWorld=this.matrixWorld,u.material.side=this.material.side,gl.length=0,u.raycast(e,gl);for(let p=0;p<gl.length;p++)gl[p].object=this,n.push(gl[p])}}copy(e){const n=this.geometry;return super.copy(e),this.geometry=n,M3.forEach(o=>{this[o]=e[o]}),this}clone(){return new this.constructor().copy(this)}}b_.forEach(a=>{const e="_private_"+a;Object.defineProperty(M_.prototype,a,{get(){return this[e]},set(n){n!==this[e]&&(this[e]=n,this._needsSync=!0)}})});new ds;new Rt;async function T3(a,e,n){await e.decode();const o=await n;if(!o)throw Error("Missing height map");const r=new t_({canvas:a,alpha:!0,antialias:!1,powerPreference:"high-performance"});r.setClearColor(0,0);const s=new Dl(-.5335,.5335,.36285,-.36285,.1,15);s.position.z=3,Object.assign(s,{manual:!0});const u=MA(a);await u.configure({gl:r,frameloop:"never",flat:!0,orthographic:!0,camera:s,dpr:1,size:{width:812,height:512,top:0,left:0}});const c=new fo,d=new Un(e);d.colorSpace=ti,d.needsUpdate=!0;const h=new zv(o,256,256);h.wrapS=h.wrapT=oc,h.needsUpdate=!0;const p=new Ad({map:d,displacementMap:h,displacementScale:.012,displacementBias:-.005,roughness:.43,metalness:.066,bumpMap:h,bumpScale:.0018}),_=new ni(new Qr(1.067,.7257,62,38),p),g=new ni(new Mo(.98,.57,.057),new Ad({color:3683128,roughness:.68,metalness:.07,bumpMap:h,bumpScale:.005}));g.position.z=-.035,c.add(_,g);const x=new yy(16773604,1.98),b=new u0(12967679,1.5);b.position.set(.4,1,1);const E=new u0(16728870,1.3);E.position.set(.3,-1,.27);const y=new fo;y.add(x,b,E,c);const S=document.createElement("canvas");S.width=512,S.height=64;const w=S.getContext("2d");for(let D=0;D<320;D++){const M=Math.random()*512,U=6+Math.random()*56,X=w.createLinearGradient(0,64-U,0,64);X.addColorStop(0,"#00000000"),X.addColorStop(1,"#eee4e133"),w.fillStyle=X,w.fillRect(M,64-U,1+Math.random()*3,U)}const R=new ni(new Qr(.94,.128),new Ad({map:new hy(S),transparent:!0,opacity:.36,blending:Zd,depthWrite:!1}));c.add(R);const A=[];s3({defaultFontURL:"assets/runes.woff",unicodeFontsURL:"assets/",sdfGlyphSize:32});for(const D of[-1,1]){const M=new M_;M.font="assets/runes.woff",M.text=D<0?"ᚠ ᚢ ᚦ ᚨ ᚱ":"ᚲ ᚷ ᚹ ᚺ ᚾ",M.anchorX="center",M.anchorY="middle",M.fontSize=.015,M.letterSpacing=.18,M.position.set(D*.243,-.237,.012),M.color=16744528,M.outlineBlur=.013,M.outlineWidth=.001,M.outlineColor=14695446,M.outlineOpacity=.7,M.gpuAccelerateSDF=!1,M.sync(),c.add(M),A.push(M)}const L=u.render($h.jsx("primitive",{object:y}));await new Promise(D=>requestAnimationFrame(()=>D()));for(const D of[d,h])r.initTexture(D),await new Promise(M=>requestAnimationFrame(()=>M()));await r.compileAsync(L.getState().scene,s);function I(D){const M=n1(D,0,2.13);c.rotation.x=(1-M)*.31,c.rotation.y=(1-M)*-.115,p.roughness=.21+M*.65,b.position.set(.3+Math.sin(M*4)*.36,1-M*1.6,.22+1.2*M),b.intensity=2.2-.98*M,E.intensity=(1-M)*2.34,R.position.set(0,.205-.52*M,.016),R.material.opacity=.62*(1-M);for(const U of A)U.fillOpacity=1-M,U.outlineOpacity=(1-M)*.8;L.getState().advance(D,!1)}return I(0),I}export{T3 as makeStone};
