"use strict";(()=>{var zy=Object.create;var nu=Object.defineProperty;var My=Object.getOwnPropertyDescriptor;var Ty=Object.getOwnPropertyNames;var Uy=Object.getPrototypeOf,Ay=Object.prototype.hasOwnProperty;var Zt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};var jy=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Ty(t))!Ay.call(e,r)&&r!==a&&nu(e,r,{get:()=>t[r],enumerable:!(n=My(t,r))||n.enumerable});return e};var P=(e,t,a)=>(a=e!=null?zy(Uy(e)):{},jy(t||!e||!e.__esModule?nu(a,"default",{value:e,enumerable:!0}):a,e));var fu=Zt(M=>{"use strict";var xr=Symbol.for("react.element"),Oy=Symbol.for("react.portal"),By=Symbol.for("react.fragment"),Gy=Symbol.for("react.strict_mode"),Fy=Symbol.for("react.profiler"),qy=Symbol.for("react.provider"),Vy=Symbol.for("react.context"),Wy=Symbol.for("react.forward_ref"),$y=Symbol.for("react.suspense"),Hy=Symbol.for("react.memo"),Zy=Symbol.for("react.lazy"),ru=Symbol.iterator;function Ky(e){return e===null||typeof e!="object"?null:(e=ru&&e[ru]||e["@@iterator"],typeof e=="function"?e:null)}var iu={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},su=Object.assign,du={};function kn(e,t,a){this.props=e,this.context=t,this.refs=du,this.updater=a||iu}kn.prototype.isReactComponent={};kn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};kn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function cu(){}cu.prototype=kn.prototype;function $i(e,t,a){this.props=e,this.context=t,this.refs=du,this.updater=a||iu}var Hi=$i.prototype=new cu;Hi.constructor=$i;su(Hi,kn.prototype);Hi.isPureReactComponent=!0;var lu=Array.isArray,uu=Object.prototype.hasOwnProperty,Zi={current:null},mu={key:!0,ref:!0,__self:!0,__source:!0};function gu(e,t,a){var n,r={},l=null,o=null;if(t!=null)for(n in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(l=""+t.key),t)uu.call(t,n)&&!mu.hasOwnProperty(n)&&(r[n]=t[n]);var i=arguments.length-2;if(i===1)r.children=a;else if(1<i){for(var s=Array(i),d=0;d<i;d++)s[d]=arguments[d+2];r.children=s}if(e&&e.defaultProps)for(n in i=e.defaultProps,i)r[n]===void 0&&(r[n]=i[n]);return{$$typeof:xr,type:e,key:l,ref:o,props:r,_owner:Zi.current}}function Qy(e,t){return{$$typeof:xr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Ki(e){return typeof e=="object"&&e!==null&&e.$$typeof===xr}function Yy(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var ou=/\/+/g;function Wi(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Yy(""+e.key):t.toString(36)}function Al(e,t,a,n,r){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(l){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case xr:case Oy:o=!0}}if(o)return o=e,r=r(o),e=n===""?"."+Wi(o,0):n,lu(r)?(a="",e!=null&&(a=e.replace(ou,"$&/")+"/"),Al(r,t,a,"",function(d){return d})):r!=null&&(Ki(r)&&(r=Qy(r,a+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(ou,"$&/")+"/")+e)),t.push(r)),1;if(o=0,n=n===""?".":n+":",lu(e))for(var i=0;i<e.length;i++){l=e[i];var s=n+Wi(l,i);o+=Al(l,t,a,s,r)}else if(s=Ky(e),typeof s=="function")for(e=s.call(e),i=0;!(l=e.next()).done;)l=l.value,s=n+Wi(l,i++),o+=Al(l,t,a,s,r);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function Ul(e,t,a){if(e==null)return e;var n=[],r=0;return Al(e,n,"","",function(l){return t.call(a,l,r++)}),n}function Xy(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Oe={current:null},jl={transition:null},Jy={ReactCurrentDispatcher:Oe,ReactCurrentBatchConfig:jl,ReactCurrentOwner:Zi};function pu(){throw Error("act(...) is not supported in production builds of React.")}M.Children={map:Ul,forEach:function(e,t,a){Ul(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Ul(e,function(){t++}),t},toArray:function(e){return Ul(e,function(t){return t})||[]},only:function(e){if(!Ki(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};M.Component=kn;M.Fragment=By;M.Profiler=Fy;M.PureComponent=$i;M.StrictMode=Gy;M.Suspense=$y;M.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jy;M.act=pu;M.cloneElement=function(e,t,a){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=su({},e.props),r=e.key,l=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,o=Zi.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var i=e.type.defaultProps;for(s in t)uu.call(t,s)&&!mu.hasOwnProperty(s)&&(n[s]=t[s]===void 0&&i!==void 0?i[s]:t[s])}var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){i=Array(s);for(var d=0;d<s;d++)i[d]=arguments[d+2];n.children=i}return{$$typeof:xr,type:e.type,key:r,ref:l,props:n,_owner:o}};M.createContext=function(e){return e={$$typeof:Vy,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:qy,_context:e},e.Consumer=e};M.createElement=gu;M.createFactory=function(e){var t=gu.bind(null,e);return t.type=e,t};M.createRef=function(){return{current:null}};M.forwardRef=function(e){return{$$typeof:Wy,render:e}};M.isValidElement=Ki;M.lazy=function(e){return{$$typeof:Zy,_payload:{_status:-1,_result:e},_init:Xy}};M.memo=function(e,t){return{$$typeof:Hy,type:e,compare:t===void 0?null:t}};M.startTransition=function(e){var t=jl.transition;jl.transition={};try{e()}finally{jl.transition=t}};M.unstable_act=pu;M.useCallback=function(e,t){return Oe.current.useCallback(e,t)};M.useContext=function(e){return Oe.current.useContext(e)};M.useDebugValue=function(){};M.useDeferredValue=function(e){return Oe.current.useDeferredValue(e)};M.useEffect=function(e,t){return Oe.current.useEffect(e,t)};M.useId=function(){return Oe.current.useId()};M.useImperativeHandle=function(e,t,a){return Oe.current.useImperativeHandle(e,t,a)};M.useInsertionEffect=function(e,t){return Oe.current.useInsertionEffect(e,t)};M.useLayoutEffect=function(e,t){return Oe.current.useLayoutEffect(e,t)};M.useMemo=function(e,t){return Oe.current.useMemo(e,t)};M.useReducer=function(e,t,a){return Oe.current.useReducer(e,t,a)};M.useRef=function(e){return Oe.current.useRef(e)};M.useState=function(e){return Oe.current.useState(e)};M.useSyncExternalStore=function(e,t,a){return Oe.current.useSyncExternalStore(e,t,a)};M.useTransition=function(){return Oe.current.useTransition()};M.version="18.3.1"});var F=Zt((R4,hu)=>{"use strict";hu.exports=fu()});var Iu=Zt(W=>{"use strict";function Ji(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,r=e[n];if(0<Ol(r,t))e[n]=t,e[a]=r,a=n;else break e}}function wt(e){return e.length===0?null:e[0]}function Gl(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,r=e.length,l=r>>>1;n<l;){var o=2*(n+1)-1,i=e[o],s=o+1,d=e[s];if(0>Ol(i,a))s<r&&0>Ol(d,i)?(e[n]=d,e[s]=a,n=s):(e[n]=i,e[o]=a,n=o);else if(s<r&&0>Ol(d,a))e[n]=d,e[s]=a,n=s;else break e}}return t}function Ol(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(yu=performance,W.unstable_now=function(){return yu.now()}):(Qi=Date,bu=Qi.now(),W.unstable_now=function(){return Qi.now()-bu});var yu,Qi,bu,Tt=[],fa=[],e0=1,st=null,Pe=3,Fl=!1,Ba=!1,Cr=!1,wu=typeof setTimeout=="function"?setTimeout:null,xu=typeof clearTimeout=="function"?clearTimeout:null,vu=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function es(e){for(var t=wt(fa);t!==null;){if(t.callback===null)Gl(fa);else if(t.startTime<=e)Gl(fa),t.sortIndex=t.expirationTime,Ji(Tt,t);else break;t=wt(fa)}}function ts(e){if(Cr=!1,es(e),!Ba)if(wt(Tt)!==null)Ba=!0,ns(as);else{var t=wt(fa);t!==null&&rs(ts,t.startTime-e)}}function as(e,t){Ba=!1,Cr&&(Cr=!1,xu(Sr),Sr=-1),Fl=!0;var a=Pe;try{for(es(t),st=wt(Tt);st!==null&&(!(st.expirationTime>t)||e&&!Su());){var n=st.callback;if(typeof n=="function"){st.callback=null,Pe=st.priorityLevel;var r=n(st.expirationTime<=t);t=W.unstable_now(),typeof r=="function"?st.callback=r:st===wt(Tt)&&Gl(Tt),es(t)}else Gl(Tt);st=wt(Tt)}if(st!==null)var l=!0;else{var o=wt(fa);o!==null&&rs(ts,o.startTime-t),l=!1}return l}finally{st=null,Pe=a,Fl=!1}}var ql=!1,Bl=null,Sr=-1,ku=5,Cu=-1;function Su(){return!(W.unstable_now()-Cu<ku)}function Yi(){if(Bl!==null){var e=W.unstable_now();Cu=e;var t=!0;try{t=Bl(!0,e)}finally{t?kr():(ql=!1,Bl=null)}}else ql=!1}var kr;typeof vu=="function"?kr=function(){vu(Yi)}:typeof MessageChannel<"u"?(Xi=new MessageChannel,_u=Xi.port2,Xi.port1.onmessage=Yi,kr=function(){_u.postMessage(null)}):kr=function(){wu(Yi,0)};var Xi,_u;function ns(e){Bl=e,ql||(ql=!0,kr())}function rs(e,t){Sr=wu(function(){e(W.unstable_now())},t)}W.unstable_IdlePriority=5;W.unstable_ImmediatePriority=1;W.unstable_LowPriority=4;W.unstable_NormalPriority=3;W.unstable_Profiling=null;W.unstable_UserBlockingPriority=2;W.unstable_cancelCallback=function(e){e.callback=null};W.unstable_continueExecution=function(){Ba||Fl||(Ba=!0,ns(as))};W.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ku=0<e?Math.floor(1e3/e):5};W.unstable_getCurrentPriorityLevel=function(){return Pe};W.unstable_getFirstCallbackNode=function(){return wt(Tt)};W.unstable_next=function(e){switch(Pe){case 1:case 2:case 3:var t=3;break;default:t=Pe}var a=Pe;Pe=t;try{return e()}finally{Pe=a}};W.unstable_pauseExecution=function(){};W.unstable_requestPaint=function(){};W.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=Pe;Pe=e;try{return t()}finally{Pe=a}};W.unstable_scheduleCallback=function(e,t,a){var n=W.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,e={id:e0++,callback:t,priorityLevel:e,startTime:a,expirationTime:r,sortIndex:-1},a>n?(e.sortIndex=a,Ji(fa,e),wt(Tt)===null&&e===wt(fa)&&(Cr?(xu(Sr),Sr=-1):Cr=!0,rs(ts,a-n))):(e.sortIndex=r,Ji(Tt,e),Ba||Fl||(Ba=!0,ns(as))),e};W.unstable_shouldYield=Su;W.unstable_wrapCallback=function(e){var t=Pe;return function(){var a=Pe;Pe=t;try{return e.apply(this,arguments)}finally{Pe=a}}}});var Du=Zt((M4,Lu)=>{"use strict";Lu.exports=Iu()});var Rp=Zt(nt=>{"use strict";var t0=F(),tt=Du();function I(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,a=1;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Tm=new Set,Hr={};function Ja(e,t){Vn(e,t),Vn(e+"Capture",t)}function Vn(e,t){for(Hr[e]=t,e=0;e<t.length;e++)Tm.add(t[e])}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ls=Object.prototype.hasOwnProperty,a0=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Eu={},Pu={};function n0(e){return Ls.call(Pu,e)?!0:Ls.call(Eu,e)?!1:a0.test(e)?Pu[e]=!0:(Eu[e]=!0,!1)}function r0(e,t,a,n){if(a!==null&&a.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:a!==null?!a.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function l0(e,t,a,n){if(t===null||typeof t>"u"||r0(e,t,a,n))return!0;if(n)return!1;if(a!==null)switch(a.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Fe(e,t,a,n,r,l,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=r,this.mustUseProperty=a,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=o}var De={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){De[e]=new Fe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];De[t]=new Fe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){De[e]=new Fe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){De[e]=new Fe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){De[e]=new Fe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){De[e]=new Fe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){De[e]=new Fe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){De[e]=new Fe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){De[e]=new Fe(e,5,!1,e.toLowerCase(),null,!1,!1)});var vd=/[\-:]([a-z])/g;function _d(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(vd,_d);De[t]=new Fe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(vd,_d);De[t]=new Fe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(vd,_d);De[t]=new Fe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){De[e]=new Fe(e,1,!1,e.toLowerCase(),null,!1,!1)});De.xlinkHref=new Fe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){De[e]=new Fe(e,1,!1,e.toLowerCase(),null,!0,!0)});function wd(e,t,a,n){var r=De.hasOwnProperty(t)?De[t]:null;(r!==null?r.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(l0(t,a,r,n)&&(a=null),n||r===null?n0(t)&&(a===null?e.removeAttribute(t):e.setAttribute(t,""+a)):r.mustUseProperty?e[r.propertyName]=a===null?r.type===3?!1:"":a:(t=r.attributeName,n=r.attributeNamespace,a===null?e.removeAttribute(t):(r=r.type,a=r===3||r===4&&a===!0?"":""+a,n?e.setAttributeNS(n,t,a):e.setAttribute(t,a))))}var ra=t0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Vl=Symbol.for("react.element"),In=Symbol.for("react.portal"),Ln=Symbol.for("react.fragment"),xd=Symbol.for("react.strict_mode"),Ds=Symbol.for("react.profiler"),Um=Symbol.for("react.provider"),Am=Symbol.for("react.context"),kd=Symbol.for("react.forward_ref"),Es=Symbol.for("react.suspense"),Ps=Symbol.for("react.suspense_list"),Cd=Symbol.for("react.memo"),ya=Symbol.for("react.lazy"),jm=Symbol.for("react.offscreen"),Nu=Symbol.iterator;function Ir(e){return e===null||typeof e!="object"?null:(e=Nu&&e[Nu]||e["@@iterator"],typeof e=="function"?e:null)}var ae=Object.assign,ls;function Mr(e){if(ls===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);ls=t&&t[1]||""}return`
`+ls+e}var os=!1;function is(e,t){if(!e||os)return"";os=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var n=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){n=d}e.call(t.prototype)}else{try{throw Error()}catch(d){n=d}e()}}catch(d){if(d&&n&&typeof d.stack=="string"){for(var r=d.stack.split(`
`),l=n.stack.split(`
`),o=r.length-1,i=l.length-1;1<=o&&0<=i&&r[o]!==l[i];)i--;for(;1<=o&&0<=i;o--,i--)if(r[o]!==l[i]){if(o!==1||i!==1)do if(o--,i--,0>i||r[o]!==l[i]){var s=`
`+r[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=i);break}}}finally{os=!1,Error.prepareStackTrace=a}return(e=e?e.displayName||e.name:"")?Mr(e):""}function o0(e){switch(e.tag){case 5:return Mr(e.type);case 16:return Mr("Lazy");case 13:return Mr("Suspense");case 19:return Mr("SuspenseList");case 0:case 2:case 15:return e=is(e.type,!1),e;case 11:return e=is(e.type.render,!1),e;case 1:return e=is(e.type,!0),e;default:return""}}function Ns(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ln:return"Fragment";case In:return"Portal";case Ds:return"Profiler";case xd:return"StrictMode";case Es:return"Suspense";case Ps:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Am:return(e.displayName||"Context")+".Consumer";case Um:return(e._context.displayName||"Context")+".Provider";case kd:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Cd:return t=e.displayName||null,t!==null?t:Ns(e.type)||"Memo";case ya:t=e._payload,e=e._init;try{return Ns(e(t))}catch{}}return null}function i0(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ns(t);case 8:return t===xd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Na(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Om(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function s0(e){var t=Om(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,l=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(o){n=""+o,l.call(this,o)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wl(e){e._valueTracker||(e._valueTracker=s0(e))}function Bm(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Om(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function _o(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Rs(e,t){var a=t.checked;return ae({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??e._wrapperState.initialChecked})}function Ru(e,t){var a=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;a=Na(t.value!=null?t.value:a),e._wrapperState={initialChecked:n,initialValue:a,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Gm(e,t){t=t.checked,t!=null&&wd(e,"checked",t,!1)}function zs(e,t){Gm(e,t);var a=Na(t.value),n=t.type;if(a!=null)n==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+a):e.value!==""+a&&(e.value=""+a);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ms(e,t.type,a):t.hasOwnProperty("defaultValue")&&Ms(e,t.type,Na(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function zu(e,t,a){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,a||t===e.value||(e.value=t),e.defaultValue=t}a=e.name,a!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,a!==""&&(e.name=a)}function Ms(e,t,a){(t!=="number"||_o(e.ownerDocument)!==e)&&(a==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+a&&(e.defaultValue=""+a))}var Tr=Array.isArray;function jn(e,t,a,n){if(e=e.options,t){t={};for(var r=0;r<a.length;r++)t["$"+a[r]]=!0;for(a=0;a<e.length;a++)r=t.hasOwnProperty("$"+e[a].value),e[a].selected!==r&&(e[a].selected=r),r&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Na(a),t=null,r=0;r<e.length;r++){if(e[r].value===a){e[r].selected=!0,n&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Ts(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(I(91));return ae({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Mu(e,t){var a=t.value;if(a==null){if(a=t.children,t=t.defaultValue,a!=null){if(t!=null)throw Error(I(92));if(Tr(a)){if(1<a.length)throw Error(I(93));a=a[0]}t=a}t==null&&(t=""),a=t}e._wrapperState={initialValue:Na(a)}}function Fm(e,t){var a=Na(t.value),n=Na(t.defaultValue);a!=null&&(a=""+a,a!==e.value&&(e.value=a),t.defaultValue==null&&e.defaultValue!==a&&(e.defaultValue=a)),n!=null&&(e.defaultValue=""+n)}function Tu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function qm(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Us(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?qm(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var $l,Vm=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,a,n,r){MSApp.execUnsafeLocalFunction(function(){return e(t,a,n,r)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for($l=$l||document.createElement("div"),$l.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=$l.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Zr(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var jr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},d0=["Webkit","ms","Moz","O"];Object.keys(jr).forEach(function(e){d0.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),jr[t]=jr[e]})});function Wm(e,t,a){return t==null||typeof t=="boolean"||t===""?"":a||typeof t!="number"||t===0||jr.hasOwnProperty(e)&&jr[e]?(""+t).trim():t+"px"}function $m(e,t){e=e.style;for(var a in t)if(t.hasOwnProperty(a)){var n=a.indexOf("--")===0,r=Wm(a,t[a],n);a==="float"&&(a="cssFloat"),n?e.setProperty(a,r):e[a]=r}}var c0=ae({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function As(e,t){if(t){if(c0[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(I(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(I(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(I(61))}if(t.style!=null&&typeof t.style!="object")throw Error(I(62))}}function js(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Os=null;function Sd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Bs=null,On=null,Bn=null;function Uu(e){if(e=ml(e)){if(typeof Bs!="function")throw Error(I(280));var t=e.stateNode;t&&(t=Zo(t),Bs(e.stateNode,e.type,t))}}function Hm(e){On?Bn?Bn.push(e):Bn=[e]:On=e}function Zm(){if(On){var e=On,t=Bn;if(Bn=On=null,Uu(e),t)for(e=0;e<t.length;e++)Uu(t[e])}}function Km(e,t){return e(t)}function Qm(){}var ss=!1;function Ym(e,t,a){if(ss)return e(t,a);ss=!0;try{return Km(e,t,a)}finally{ss=!1,(On!==null||Bn!==null)&&(Qm(),Zm())}}function Kr(e,t){var a=e.stateNode;if(a===null)return null;var n=Zo(a);if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(I(231,t,typeof a));return a}var Gs=!1;if(ea)try{Cn={},Object.defineProperty(Cn,"passive",{get:function(){Gs=!0}}),window.addEventListener("test",Cn,Cn),window.removeEventListener("test",Cn,Cn)}catch{Gs=!1}var Cn;function u0(e,t,a,n,r,l,o,i,s){var d=Array.prototype.slice.call(arguments,3);try{t.apply(a,d)}catch(m){this.onError(m)}}var Or=!1,wo=null,xo=!1,Fs=null,m0={onError:function(e){Or=!0,wo=e}};function g0(e,t,a,n,r,l,o,i,s){Or=!1,wo=null,u0.apply(m0,arguments)}function p0(e,t,a,n,r,l,o,i,s){if(g0.apply(this,arguments),Or){if(Or){var d=wo;Or=!1,wo=null}else throw Error(I(198));xo||(xo=!0,Fs=d)}}function en(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function Xm(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Au(e){if(en(e)!==e)throw Error(I(188))}function f0(e){var t=e.alternate;if(!t){if(t=en(e),t===null)throw Error(I(188));return t!==e?null:e}for(var a=e,n=t;;){var r=a.return;if(r===null)break;var l=r.alternate;if(l===null){if(n=r.return,n!==null){a=n;continue}break}if(r.child===l.child){for(l=r.child;l;){if(l===a)return Au(r),e;if(l===n)return Au(r),t;l=l.sibling}throw Error(I(188))}if(a.return!==n.return)a=r,n=l;else{for(var o=!1,i=r.child;i;){if(i===a){o=!0,a=r,n=l;break}if(i===n){o=!0,n=r,a=l;break}i=i.sibling}if(!o){for(i=l.child;i;){if(i===a){o=!0,a=l,n=r;break}if(i===n){o=!0,n=l,a=r;break}i=i.sibling}if(!o)throw Error(I(189))}}if(a.alternate!==n)throw Error(I(190))}if(a.tag!==3)throw Error(I(188));return a.stateNode.current===a?e:t}function Jm(e){return e=f0(e),e!==null?eg(e):null}function eg(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=eg(e);if(t!==null)return t;e=e.sibling}return null}var tg=tt.unstable_scheduleCallback,ju=tt.unstable_cancelCallback,h0=tt.unstable_shouldYield,y0=tt.unstable_requestPaint,le=tt.unstable_now,b0=tt.unstable_getCurrentPriorityLevel,Id=tt.unstable_ImmediatePriority,ag=tt.unstable_UserBlockingPriority,ko=tt.unstable_NormalPriority,v0=tt.unstable_LowPriority,ng=tt.unstable_IdlePriority,Vo=null,Ot=null;function _0(e){if(Ot&&typeof Ot.onCommitFiberRoot=="function")try{Ot.onCommitFiberRoot(Vo,e,void 0,(e.current.flags&128)===128)}catch{}}var It=Math.clz32?Math.clz32:k0,w0=Math.log,x0=Math.LN2;function k0(e){return e>>>=0,e===0?32:31-(w0(e)/x0|0)|0}var Hl=64,Zl=4194304;function Ur(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Co(e,t){var a=e.pendingLanes;if(a===0)return 0;var n=0,r=e.suspendedLanes,l=e.pingedLanes,o=a&268435455;if(o!==0){var i=o&~r;i!==0?n=Ur(i):(l&=o,l!==0&&(n=Ur(l)))}else o=a&~r,o!==0?n=Ur(o):l!==0&&(n=Ur(l));if(n===0)return 0;if(t!==0&&t!==n&&(t&r)===0&&(r=n&-n,l=t&-t,r>=l||r===16&&(l&4194240)!==0))return t;if((n&4)!==0&&(n|=a&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)a=31-It(t),r=1<<a,n|=e[a],t&=~r;return n}function C0(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function S0(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,r=e.expirationTimes,l=e.pendingLanes;0<l;){var o=31-It(l),i=1<<o,s=r[o];s===-1?((i&a)===0||(i&n)!==0)&&(r[o]=C0(i,t)):s<=t&&(e.expiredLanes|=i),l&=~i}}function qs(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function rg(){var e=Hl;return Hl<<=1,(Hl&4194240)===0&&(Hl=64),e}function ds(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function cl(e,t,a){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-It(t),e[t]=a}function I0(e,t){var a=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<a;){var r=31-It(a),l=1<<r;t[r]=0,n[r]=-1,e[r]=-1,a&=~l}}function Ld(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-It(a),r=1<<n;r&t|e[n]&t&&(e[n]|=t),a&=~r}}var q=0;function lg(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var og,Dd,ig,sg,dg,Vs=!1,Kl=[],ka=null,Ca=null,Sa=null,Qr=new Map,Yr=new Map,va=[],L0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ou(e,t){switch(e){case"focusin":case"focusout":ka=null;break;case"dragenter":case"dragleave":Ca=null;break;case"mouseover":case"mouseout":Sa=null;break;case"pointerover":case"pointerout":Qr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Yr.delete(t.pointerId)}}function Lr(e,t,a,n,r,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[r]},t!==null&&(t=ml(t),t!==null&&Dd(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function D0(e,t,a,n,r){switch(t){case"focusin":return ka=Lr(ka,e,t,a,n,r),!0;case"dragenter":return Ca=Lr(Ca,e,t,a,n,r),!0;case"mouseover":return Sa=Lr(Sa,e,t,a,n,r),!0;case"pointerover":var l=r.pointerId;return Qr.set(l,Lr(Qr.get(l)||null,e,t,a,n,r)),!0;case"gotpointercapture":return l=r.pointerId,Yr.set(l,Lr(Yr.get(l)||null,e,t,a,n,r)),!0}return!1}function cg(e){var t=qa(e.target);if(t!==null){var a=en(t);if(a!==null){if(t=a.tag,t===13){if(t=Xm(a),t!==null){e.blockedOn=t,dg(e.priority,function(){ig(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function co(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Ws(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Os=n,a.target.dispatchEvent(n),Os=null}else return t=ml(a),t!==null&&Dd(t),e.blockedOn=a,!1;t.shift()}return!0}function Bu(e,t,a){co(e)&&a.delete(t)}function E0(){Vs=!1,ka!==null&&co(ka)&&(ka=null),Ca!==null&&co(Ca)&&(Ca=null),Sa!==null&&co(Sa)&&(Sa=null),Qr.forEach(Bu),Yr.forEach(Bu)}function Dr(e,t){e.blockedOn===t&&(e.blockedOn=null,Vs||(Vs=!0,tt.unstable_scheduleCallback(tt.unstable_NormalPriority,E0)))}function Xr(e){function t(r){return Dr(r,e)}if(0<Kl.length){Dr(Kl[0],e);for(var a=1;a<Kl.length;a++){var n=Kl[a];n.blockedOn===e&&(n.blockedOn=null)}}for(ka!==null&&Dr(ka,e),Ca!==null&&Dr(Ca,e),Sa!==null&&Dr(Sa,e),Qr.forEach(t),Yr.forEach(t),a=0;a<va.length;a++)n=va[a],n.blockedOn===e&&(n.blockedOn=null);for(;0<va.length&&(a=va[0],a.blockedOn===null);)cg(a),a.blockedOn===null&&va.shift()}var Gn=ra.ReactCurrentBatchConfig,So=!0;function P0(e,t,a,n){var r=q,l=Gn.transition;Gn.transition=null;try{q=1,Ed(e,t,a,n)}finally{q=r,Gn.transition=l}}function N0(e,t,a,n){var r=q,l=Gn.transition;Gn.transition=null;try{q=4,Ed(e,t,a,n)}finally{q=r,Gn.transition=l}}function Ed(e,t,a,n){if(So){var r=Ws(e,t,a,n);if(r===null)hs(e,t,n,Io,a),Ou(e,n);else if(D0(r,e,t,a,n))n.stopPropagation();else if(Ou(e,n),t&4&&-1<L0.indexOf(e)){for(;r!==null;){var l=ml(r);if(l!==null&&og(l),l=Ws(e,t,a,n),l===null&&hs(e,t,n,Io,a),l===r)break;r=l}r!==null&&n.stopPropagation()}else hs(e,t,n,null,a)}}var Io=null;function Ws(e,t,a,n){if(Io=null,e=Sd(n),e=qa(e),e!==null)if(t=en(e),t===null)e=null;else if(a=t.tag,a===13){if(e=Xm(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Io=e,null}function ug(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(b0()){case Id:return 1;case ag:return 4;case ko:case v0:return 16;case ng:return 536870912;default:return 16}default:return 16}}var wa=null,Pd=null,uo=null;function mg(){if(uo)return uo;var e,t=Pd,a=t.length,n,r="value"in wa?wa.value:wa.textContent,l=r.length;for(e=0;e<a&&t[e]===r[e];e++);var o=a-e;for(n=1;n<=o&&t[a-n]===r[l-n];n++);return uo=r.slice(e,1<n?1-n:void 0)}function mo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ql(){return!0}function Gu(){return!1}function at(e){function t(a,n,r,l,o){this._reactName=a,this._targetInst=r,this.type=n,this.nativeEvent=l,this.target=o,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(a=e[i],this[i]=a?a(l):l[i]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Ql:Gu,this.isPropagationStopped=Gu,this}return ae(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ql)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ql)},persist:function(){},isPersistent:Ql}),t}var Yn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Nd=at(Yn),ul=ae({},Yn,{view:0,detail:0}),R0=at(ul),cs,us,Er,Wo=ae({},ul,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Rd,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Er&&(Er&&e.type==="mousemove"?(cs=e.screenX-Er.screenX,us=e.screenY-Er.screenY):us=cs=0,Er=e),cs)},movementY:function(e){return"movementY"in e?e.movementY:us}}),Fu=at(Wo),z0=ae({},Wo,{dataTransfer:0}),M0=at(z0),T0=ae({},ul,{relatedTarget:0}),ms=at(T0),U0=ae({},Yn,{animationName:0,elapsedTime:0,pseudoElement:0}),A0=at(U0),j0=ae({},Yn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),O0=at(j0),B0=ae({},Yn,{data:0}),qu=at(B0),G0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},F0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},q0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function V0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=q0[e])?!!t[e]:!1}function Rd(){return V0}var W0=ae({},ul,{key:function(e){if(e.key){var t=G0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=mo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?F0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Rd,charCode:function(e){return e.type==="keypress"?mo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?mo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),$0=at(W0),H0=ae({},Wo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vu=at(H0),Z0=ae({},ul,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Rd}),K0=at(Z0),Q0=ae({},Yn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Y0=at(Q0),X0=ae({},Wo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),J0=at(X0),eb=[9,13,27,32],zd=ea&&"CompositionEvent"in window,Br=null;ea&&"documentMode"in document&&(Br=document.documentMode);var tb=ea&&"TextEvent"in window&&!Br,gg=ea&&(!zd||Br&&8<Br&&11>=Br),Wu=" ",$u=!1;function pg(e,t){switch(e){case"keyup":return eb.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Dn=!1;function ab(e,t){switch(e){case"compositionend":return fg(t);case"keypress":return t.which!==32?null:($u=!0,Wu);case"textInput":return e=t.data,e===Wu&&$u?null:e;default:return null}}function nb(e,t){if(Dn)return e==="compositionend"||!zd&&pg(e,t)?(e=mg(),uo=Pd=wa=null,Dn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return gg&&t.locale!=="ko"?null:t.data;default:return null}}var rb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!rb[e.type]:t==="textarea"}function hg(e,t,a,n){Hm(n),t=Lo(t,"onChange"),0<t.length&&(a=new Nd("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Gr=null,Jr=null;function lb(e){Lg(e,0)}function $o(e){var t=Nn(e);if(Bm(t))return e}function ob(e,t){if(e==="change")return t}var yg=!1;ea&&(ea?(Xl="oninput"in document,Xl||(gs=document.createElement("div"),gs.setAttribute("oninput","return;"),Xl=typeof gs.oninput=="function"),Yl=Xl):Yl=!1,yg=Yl&&(!document.documentMode||9<document.documentMode));var Yl,Xl,gs;function Zu(){Gr&&(Gr.detachEvent("onpropertychange",bg),Jr=Gr=null)}function bg(e){if(e.propertyName==="value"&&$o(Jr)){var t=[];hg(t,Jr,e,Sd(e)),Ym(lb,t)}}function ib(e,t,a){e==="focusin"?(Zu(),Gr=t,Jr=a,Gr.attachEvent("onpropertychange",bg)):e==="focusout"&&Zu()}function sb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return $o(Jr)}function db(e,t){if(e==="click")return $o(t)}function cb(e,t){if(e==="input"||e==="change")return $o(t)}function ub(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Dt=typeof Object.is=="function"?Object.is:ub;function el(e,t){if(Dt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var r=a[n];if(!Ls.call(t,r)||!Dt(e[r],t[r]))return!1}return!0}function Ku(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Qu(e,t){var a=Ku(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Ku(a)}}function vg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?vg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function _g(){for(var e=window,t=_o();t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=_o(e.document)}return t}function Md(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function mb(e){var t=_g(),a=e.focusedElem,n=e.selectionRange;if(t!==a&&a&&a.ownerDocument&&vg(a.ownerDocument.documentElement,a)){if(n!==null&&Md(a)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in a)a.selectionStart=t,a.selectionEnd=Math.min(e,a.value.length);else if(e=(t=a.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=a.textContent.length,l=Math.min(n.start,r);n=n.end===void 0?l:Math.min(n.end,r),!e.extend&&l>n&&(r=n,n=l,l=r),r=Qu(a,l);var o=Qu(a,n);r&&o&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),l>n?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=a;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<t.length;a++)e=t[a],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var gb=ea&&"documentMode"in document&&11>=document.documentMode,En=null,$s=null,Fr=null,Hs=!1;function Yu(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Hs||En==null||En!==_o(n)||(n=En,"selectionStart"in n&&Md(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Fr&&el(Fr,n)||(Fr=n,n=Lo($s,"onSelect"),0<n.length&&(t=new Nd("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=En)))}function Jl(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Pn={animationend:Jl("Animation","AnimationEnd"),animationiteration:Jl("Animation","AnimationIteration"),animationstart:Jl("Animation","AnimationStart"),transitionend:Jl("Transition","TransitionEnd")},ps={},wg={};ea&&(wg=document.createElement("div").style,"AnimationEvent"in window||(delete Pn.animationend.animation,delete Pn.animationiteration.animation,delete Pn.animationstart.animation),"TransitionEvent"in window||delete Pn.transitionend.transition);function Ho(e){if(ps[e])return ps[e];if(!Pn[e])return e;var t=Pn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in wg)return ps[e]=t[a];return e}var xg=Ho("animationend"),kg=Ho("animationiteration"),Cg=Ho("animationstart"),Sg=Ho("transitionend"),Ig=new Map,Xu="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function za(e,t){Ig.set(e,t),Ja(t,[e])}for(eo=0;eo<Xu.length;eo++)to=Xu[eo],Ju=to.toLowerCase(),em=to[0].toUpperCase()+to.slice(1),za(Ju,"on"+em);var to,Ju,em,eo;za(xg,"onAnimationEnd");za(kg,"onAnimationIteration");za(Cg,"onAnimationStart");za("dblclick","onDoubleClick");za("focusin","onFocus");za("focusout","onBlur");za(Sg,"onTransitionEnd");Vn("onMouseEnter",["mouseout","mouseover"]);Vn("onMouseLeave",["mouseout","mouseover"]);Vn("onPointerEnter",["pointerout","pointerover"]);Vn("onPointerLeave",["pointerout","pointerover"]);Ja("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ja("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ja("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ja("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ja("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ja("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ar="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pb=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ar));function tm(e,t,a){var n=e.type||"unknown-event";e.currentTarget=a,p0(n,t,void 0,e),e.currentTarget=null}function Lg(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],r=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var o=n.length-1;0<=o;o--){var i=n[o],s=i.instance,d=i.currentTarget;if(i=i.listener,s!==l&&r.isPropagationStopped())break e;tm(r,i,d),l=s}else for(o=0;o<n.length;o++){if(i=n[o],s=i.instance,d=i.currentTarget,i=i.listener,s!==l&&r.isPropagationStopped())break e;tm(r,i,d),l=s}}}if(xo)throw e=Fs,xo=!1,Fs=null,e}function K(e,t){var a=t[Xs];a===void 0&&(a=t[Xs]=new Set);var n=e+"__bubble";a.has(n)||(Dg(t,e,2,!1),a.add(n))}function fs(e,t,a){var n=0;t&&(n|=4),Dg(a,e,n,t)}var ao="_reactListening"+Math.random().toString(36).slice(2);function tl(e){if(!e[ao]){e[ao]=!0,Tm.forEach(function(a){a!=="selectionchange"&&(pb.has(a)||fs(a,!1,e),fs(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ao]||(t[ao]=!0,fs("selectionchange",!1,t))}}function Dg(e,t,a,n){switch(ug(t)){case 1:var r=P0;break;case 4:r=N0;break;default:r=Ed}a=r.bind(null,t,a,e),r=void 0,!Gs||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),n?r!==void 0?e.addEventListener(t,a,{capture:!0,passive:r}):e.addEventListener(t,a,!0):r!==void 0?e.addEventListener(t,a,{passive:r}):e.addEventListener(t,a,!1)}function hs(e,t,a,n,r){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var o=n.tag;if(o===3||o===4){var i=n.stateNode.containerInfo;if(i===r||i.nodeType===8&&i.parentNode===r)break;if(o===4)for(o=n.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===r||s.nodeType===8&&s.parentNode===r))return;o=o.return}for(;i!==null;){if(o=qa(i),o===null)return;if(s=o.tag,s===5||s===6){n=l=o;continue e}i=i.parentNode}}n=n.return}Ym(function(){var d=l,m=Sd(a),u=[];e:{var f=Ig.get(e);if(f!==void 0){var h=Nd,_=e;switch(e){case"keypress":if(mo(a)===0)break e;case"keydown":case"keyup":h=$0;break;case"focusin":_="focus",h=ms;break;case"focusout":_="blur",h=ms;break;case"beforeblur":case"afterblur":h=ms;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Fu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=M0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=K0;break;case xg:case kg:case Cg:h=A0;break;case Sg:h=Y0;break;case"scroll":h=R0;break;case"wheel":h=J0;break;case"copy":case"cut":case"paste":h=O0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Vu}var v=(t&4)!==0,S=!v&&e==="scroll",p=v?f!==null?f+"Capture":null:f;v=[];for(var c=d,g;c!==null;){g=c;var y=g.stateNode;if(g.tag===5&&y!==null&&(g=y,p!==null&&(y=Kr(c,p),y!=null&&v.push(al(c,y,g)))),S)break;c=c.return}0<v.length&&(f=new h(f,_,null,a,m),u.push({event:f,listeners:v}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",f&&a!==Os&&(_=a.relatedTarget||a.fromElement)&&(qa(_)||_[ta]))break e;if((h||f)&&(f=m.window===m?m:(f=m.ownerDocument)?f.defaultView||f.parentWindow:window,h?(_=a.relatedTarget||a.toElement,h=d,_=_?qa(_):null,_!==null&&(S=en(_),_!==S||_.tag!==5&&_.tag!==6)&&(_=null)):(h=null,_=d),h!==_)){if(v=Fu,y="onMouseLeave",p="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(v=Vu,y="onPointerLeave",p="onPointerEnter",c="pointer"),S=h==null?f:Nn(h),g=_==null?f:Nn(_),f=new v(y,c+"leave",h,a,m),f.target=S,f.relatedTarget=g,y=null,qa(m)===d&&(v=new v(p,c+"enter",_,a,m),v.target=g,v.relatedTarget=S,y=v),S=y,h&&_)t:{for(v=h,p=_,c=0,g=v;g;g=Sn(g))c++;for(g=0,y=p;y;y=Sn(y))g++;for(;0<c-g;)v=Sn(v),c--;for(;0<g-c;)p=Sn(p),g--;for(;c--;){if(v===p||p!==null&&v===p.alternate)break t;v=Sn(v),p=Sn(p)}v=null}else v=null;h!==null&&am(u,f,h,v,!1),_!==null&&S!==null&&am(u,S,_,v,!0)}}e:{if(f=d?Nn(d):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var b=ob;else if(Hu(f))if(yg)b=cb;else{b=sb;var x=ib}else(h=f.nodeName)&&h.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(b=db);if(b&&(b=b(e,d))){hg(u,b,a,m);break e}x&&x(e,f,d),e==="focusout"&&(x=f._wrapperState)&&x.controlled&&f.type==="number"&&Ms(f,"number",f.value)}switch(x=d?Nn(d):window,e){case"focusin":(Hu(x)||x.contentEditable==="true")&&(En=x,$s=d,Fr=null);break;case"focusout":Fr=$s=En=null;break;case"mousedown":Hs=!0;break;case"contextmenu":case"mouseup":case"dragend":Hs=!1,Yu(u,a,m);break;case"selectionchange":if(gb)break;case"keydown":case"keyup":Yu(u,a,m)}var k;if(zd)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else Dn?pg(e,a)&&(C="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(C="onCompositionStart");C&&(gg&&a.locale!=="ko"&&(Dn||C!=="onCompositionStart"?C==="onCompositionEnd"&&Dn&&(k=mg()):(wa=m,Pd="value"in wa?wa.value:wa.textContent,Dn=!0)),x=Lo(d,C),0<x.length&&(C=new qu(C,e,null,a,m),u.push({event:C,listeners:x}),k?C.data=k:(k=fg(a),k!==null&&(C.data=k)))),(k=tb?ab(e,a):nb(e,a))&&(d=Lo(d,"onBeforeInput"),0<d.length&&(m=new qu("onBeforeInput","beforeinput",null,a,m),u.push({event:m,listeners:d}),m.data=k))}Lg(u,t)})}function al(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Lo(e,t){for(var a=t+"Capture",n=[];e!==null;){var r=e,l=r.stateNode;r.tag===5&&l!==null&&(r=l,l=Kr(e,a),l!=null&&n.unshift(al(e,l,r)),l=Kr(e,t),l!=null&&n.push(al(e,l,r))),e=e.return}return n}function Sn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function am(e,t,a,n,r){for(var l=t._reactName,o=[];a!==null&&a!==n;){var i=a,s=i.alternate,d=i.stateNode;if(s!==null&&s===n)break;i.tag===5&&d!==null&&(i=d,r?(s=Kr(a,l),s!=null&&o.unshift(al(a,s,i))):r||(s=Kr(a,l),s!=null&&o.push(al(a,s,i)))),a=a.return}o.length!==0&&e.push({event:t,listeners:o})}var fb=/\r\n?/g,hb=/\u0000|\uFFFD/g;function nm(e){return(typeof e=="string"?e:""+e).replace(fb,`
`).replace(hb,"")}function no(e,t,a){if(t=nm(t),nm(e)!==t&&a)throw Error(I(425))}function Do(){}var Zs=null,Ks=null;function Qs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ys=typeof setTimeout=="function"?setTimeout:void 0,yb=typeof clearTimeout=="function"?clearTimeout:void 0,rm=typeof Promise=="function"?Promise:void 0,bb=typeof queueMicrotask=="function"?queueMicrotask:typeof rm<"u"?function(e){return rm.resolve(null).then(e).catch(vb)}:Ys;function vb(e){setTimeout(function(){throw e})}function ys(e,t){var a=t,n=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(n===0){e.removeChild(r),Xr(t);return}n--}else a!=="$"&&a!=="$?"&&a!=="$!"||n++;a=r}while(a);Xr(t)}function Ia(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function lm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}var Xn=Math.random().toString(36).slice(2),jt="__reactFiber$"+Xn,nl="__reactProps$"+Xn,ta="__reactContainer$"+Xn,Xs="__reactEvents$"+Xn,_b="__reactListeners$"+Xn,wb="__reactHandles$"+Xn;function qa(e){var t=e[jt];if(t)return t;for(var a=e.parentNode;a;){if(t=a[ta]||a[jt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=lm(e);e!==null;){if(a=e[jt])return a;e=lm(e)}return t}e=a,a=e.parentNode}return null}function ml(e){return e=e[jt]||e[ta],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Nn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(I(33))}function Zo(e){return e[nl]||null}var Js=[],Rn=-1;function Ma(e){return{current:e}}function Q(e){0>Rn||(e.current=Js[Rn],Js[Rn]=null,Rn--)}function $(e,t){Rn++,Js[Rn]=e.current,e.current=t}var Ra={},Me=Ma(Ra),We=Ma(!1),Za=Ra;function Wn(e,t){var a=e.type.contextTypes;if(!a)return Ra;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var r={},l;for(l in a)r[l]=t[l];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function $e(e){return e=e.childContextTypes,e!=null}function Eo(){Q(We),Q(Me)}function om(e,t,a){if(Me.current!==Ra)throw Error(I(168));$(Me,t),$(We,a)}function Eg(e,t,a){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return a;n=n.getChildContext();for(var r in n)if(!(r in t))throw Error(I(108,i0(e)||"Unknown",r));return ae({},a,n)}function Po(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ra,Za=Me.current,$(Me,e),$(We,We.current),!0}function im(e,t,a){var n=e.stateNode;if(!n)throw Error(I(169));a?(e=Eg(e,t,Za),n.__reactInternalMemoizedMergedChildContext=e,Q(We),Q(Me),$(Me,e)):Q(We),$(We,a)}var Qt=null,Ko=!1,bs=!1;function Pg(e){Qt===null?Qt=[e]:Qt.push(e)}function xb(e){Ko=!0,Pg(e)}function Ta(){if(!bs&&Qt!==null){bs=!0;var e=0,t=q;try{var a=Qt;for(q=1;e<a.length;e++){var n=a[e];do n=n(!0);while(n!==null)}Qt=null,Ko=!1}catch(r){throw Qt!==null&&(Qt=Qt.slice(e+1)),tg(Id,Ta),r}finally{q=t,bs=!1}}return null}var zn=[],Mn=0,No=null,Ro=0,dt=[],ct=0,Ka=null,Yt=1,Xt="";function Ga(e,t){zn[Mn++]=Ro,zn[Mn++]=No,No=e,Ro=t}function Ng(e,t,a){dt[ct++]=Yt,dt[ct++]=Xt,dt[ct++]=Ka,Ka=e;var n=Yt;e=Xt;var r=32-It(n)-1;n&=~(1<<r),a+=1;var l=32-It(t)+r;if(30<l){var o=r-r%5;l=(n&(1<<o)-1).toString(32),n>>=o,r-=o,Yt=1<<32-It(t)+r|a<<r|n,Xt=l+e}else Yt=1<<l|a<<r|n,Xt=e}function Td(e){e.return!==null&&(Ga(e,1),Ng(e,1,0))}function Ud(e){for(;e===No;)No=zn[--Mn],zn[Mn]=null,Ro=zn[--Mn],zn[Mn]=null;for(;e===Ka;)Ka=dt[--ct],dt[ct]=null,Xt=dt[--ct],dt[ct]=null,Yt=dt[--ct],dt[ct]=null}var et=null,Je=null,Y=!1,St=null;function Rg(e,t){var a=ut(5,null,null,0);a.elementType="DELETED",a.stateNode=t,a.return=e,t=e.deletions,t===null?(e.deletions=[a],e.flags|=16):t.push(a)}function sm(e,t){switch(e.tag){case 5:var a=e.type;return t=t.nodeType!==1||a.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,et=e,Je=Ia(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,et=e,Je=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(a=Ka!==null?{id:Yt,overflow:Xt}:null,e.memoizedState={dehydrated:t,treeContext:a,retryLane:1073741824},a=ut(18,null,null,0),a.stateNode=t,a.return=e,e.child=a,et=e,Je=null,!0):!1;default:return!1}}function ed(e){return(e.mode&1)!==0&&(e.flags&128)===0}function td(e){if(Y){var t=Je;if(t){var a=t;if(!sm(e,t)){if(ed(e))throw Error(I(418));t=Ia(a.nextSibling);var n=et;t&&sm(e,t)?Rg(n,a):(e.flags=e.flags&-4097|2,Y=!1,et=e)}}else{if(ed(e))throw Error(I(418));e.flags=e.flags&-4097|2,Y=!1,et=e}}}function dm(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;et=e}function ro(e){if(e!==et)return!1;if(!Y)return dm(e),Y=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Qs(e.type,e.memoizedProps)),t&&(t=Je)){if(ed(e))throw zg(),Error(I(418));for(;t;)Rg(e,t),t=Ia(t.nextSibling)}if(dm(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"){if(t===0){Je=Ia(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++}e=e.nextSibling}Je=null}}else Je=et?Ia(e.stateNode.nextSibling):null;return!0}function zg(){for(var e=Je;e;)e=Ia(e.nextSibling)}function $n(){Je=et=null,Y=!1}function Ad(e){St===null?St=[e]:St.push(e)}var kb=ra.ReactCurrentBatchConfig;function Pr(e,t,a){if(e=a.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(I(309));var n=a.stateNode}if(!n)throw Error(I(147,e));var r=n,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(o){var i=r.refs;o===null?delete i[l]:i[l]=o},t._stringRef=l,t)}if(typeof e!="string")throw Error(I(284));if(!a._owner)throw Error(I(290,e))}return e}function lo(e,t){throw e=Object.prototype.toString.call(t),Error(I(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function cm(e){var t=e._init;return t(e._payload)}function Mg(e){function t(p,c){if(e){var g=p.deletions;g===null?(p.deletions=[c],p.flags|=16):g.push(c)}}function a(p,c){if(!e)return null;for(;c!==null;)t(p,c),c=c.sibling;return null}function n(p,c){for(p=new Map;c!==null;)c.key!==null?p.set(c.key,c):p.set(c.index,c),c=c.sibling;return p}function r(p,c){return p=Pa(p,c),p.index=0,p.sibling=null,p}function l(p,c,g){return p.index=g,e?(g=p.alternate,g!==null?(g=g.index,g<c?(p.flags|=2,c):g):(p.flags|=2,c)):(p.flags|=1048576,c)}function o(p){return e&&p.alternate===null&&(p.flags|=2),p}function i(p,c,g,y){return c===null||c.tag!==6?(c=Ss(g,p.mode,y),c.return=p,c):(c=r(c,g),c.return=p,c)}function s(p,c,g,y){var b=g.type;return b===Ln?m(p,c,g.props.children,y,g.key):c!==null&&(c.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===ya&&cm(b)===c.type)?(y=r(c,g.props),y.ref=Pr(p,c,g),y.return=p,y):(y=vo(g.type,g.key,g.props,null,p.mode,y),y.ref=Pr(p,c,g),y.return=p,y)}function d(p,c,g,y){return c===null||c.tag!==4||c.stateNode.containerInfo!==g.containerInfo||c.stateNode.implementation!==g.implementation?(c=Is(g,p.mode,y),c.return=p,c):(c=r(c,g.children||[]),c.return=p,c)}function m(p,c,g,y,b){return c===null||c.tag!==7?(c=Ha(g,p.mode,y,b),c.return=p,c):(c=r(c,g),c.return=p,c)}function u(p,c,g){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Ss(""+c,p.mode,g),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Vl:return g=vo(c.type,c.key,c.props,null,p.mode,g),g.ref=Pr(p,null,c),g.return=p,g;case In:return c=Is(c,p.mode,g),c.return=p,c;case ya:var y=c._init;return u(p,y(c._payload),g)}if(Tr(c)||Ir(c))return c=Ha(c,p.mode,g,null),c.return=p,c;lo(p,c)}return null}function f(p,c,g,y){var b=c!==null?c.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return b!==null?null:i(p,c,""+g,y);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Vl:return g.key===b?s(p,c,g,y):null;case In:return g.key===b?d(p,c,g,y):null;case ya:return b=g._init,f(p,c,b(g._payload),y)}if(Tr(g)||Ir(g))return b!==null?null:m(p,c,g,y,null);lo(p,g)}return null}function h(p,c,g,y,b){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(g)||null,i(c,p,""+y,b);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Vl:return p=p.get(y.key===null?g:y.key)||null,s(c,p,y,b);case In:return p=p.get(y.key===null?g:y.key)||null,d(c,p,y,b);case ya:var x=y._init;return h(p,c,g,x(y._payload),b)}if(Tr(y)||Ir(y))return p=p.get(g)||null,m(c,p,y,b,null);lo(c,y)}return null}function _(p,c,g,y){for(var b=null,x=null,k=c,C=c=0,L=null;k!==null&&C<g.length;C++){k.index>C?(L=k,k=null):L=k.sibling;var D=f(p,k,g[C],y);if(D===null){k===null&&(k=L);break}e&&k&&D.alternate===null&&t(p,k),c=l(D,c,C),x===null?b=D:x.sibling=D,x=D,k=L}if(C===g.length)return a(p,k),Y&&Ga(p,C),b;if(k===null){for(;C<g.length;C++)k=u(p,g[C],y),k!==null&&(c=l(k,c,C),x===null?b=k:x.sibling=k,x=k);return Y&&Ga(p,C),b}for(k=n(p,k);C<g.length;C++)L=h(k,p,C,g[C],y),L!==null&&(e&&L.alternate!==null&&k.delete(L.key===null?C:L.key),c=l(L,c,C),x===null?b=L:x.sibling=L,x=L);return e&&k.forEach(function(E){return t(p,E)}),Y&&Ga(p,C),b}function v(p,c,g,y){var b=Ir(g);if(typeof b!="function")throw Error(I(150));if(g=b.call(g),g==null)throw Error(I(151));for(var x=b=null,k=c,C=c=0,L=null,D=g.next();k!==null&&!D.done;C++,D=g.next()){k.index>C?(L=k,k=null):L=k.sibling;var E=f(p,k,D.value,y);if(E===null){k===null&&(k=L);break}e&&k&&E.alternate===null&&t(p,k),c=l(E,c,C),x===null?b=E:x.sibling=E,x=E,k=L}if(D.done)return a(p,k),Y&&Ga(p,C),b;if(k===null){for(;!D.done;C++,D=g.next())D=u(p,D.value,y),D!==null&&(c=l(D,c,C),x===null?b=D:x.sibling=D,x=D);return Y&&Ga(p,C),b}for(k=n(p,k);!D.done;C++,D=g.next())D=h(k,p,C,D.value,y),D!==null&&(e&&D.alternate!==null&&k.delete(D.key===null?C:D.key),c=l(D,c,C),x===null?b=D:x.sibling=D,x=D);return e&&k.forEach(function(T){return t(p,T)}),Y&&Ga(p,C),b}function S(p,c,g,y){if(typeof g=="object"&&g!==null&&g.type===Ln&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Vl:e:{for(var b=g.key,x=c;x!==null;){if(x.key===b){if(b=g.type,b===Ln){if(x.tag===7){a(p,x.sibling),c=r(x,g.props.children),c.return=p,p=c;break e}}else if(x.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===ya&&cm(b)===x.type){a(p,x.sibling),c=r(x,g.props),c.ref=Pr(p,x,g),c.return=p,p=c;break e}a(p,x);break}else t(p,x);x=x.sibling}g.type===Ln?(c=Ha(g.props.children,p.mode,y,g.key),c.return=p,p=c):(y=vo(g.type,g.key,g.props,null,p.mode,y),y.ref=Pr(p,c,g),y.return=p,p=y)}return o(p);case In:e:{for(x=g.key;c!==null;){if(c.key===x)if(c.tag===4&&c.stateNode.containerInfo===g.containerInfo&&c.stateNode.implementation===g.implementation){a(p,c.sibling),c=r(c,g.children||[]),c.return=p,p=c;break e}else{a(p,c);break}else t(p,c);c=c.sibling}c=Is(g,p.mode,y),c.return=p,p=c}return o(p);case ya:return x=g._init,S(p,c,x(g._payload),y)}if(Tr(g))return _(p,c,g,y);if(Ir(g))return v(p,c,g,y);lo(p,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,c!==null&&c.tag===6?(a(p,c.sibling),c=r(c,g),c.return=p,p=c):(a(p,c),c=Ss(g,p.mode,y),c.return=p,p=c),o(p)):a(p,c)}return S}var Hn=Mg(!0),Tg=Mg(!1),zo=Ma(null),Mo=null,Tn=null,jd=null;function Od(){jd=Tn=Mo=null}function Bd(e){var t=zo.current;Q(zo),e._currentValue=t}function ad(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Fn(e,t){Mo=e,jd=Tn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ve=!0),e.firstContext=null)}function gt(e){var t=e._currentValue;if(jd!==e)if(e={context:e,memoizedValue:t,next:null},Tn===null){if(Mo===null)throw Error(I(308));Tn=e,Mo.dependencies={lanes:0,firstContext:e}}else Tn=Tn.next=e;return t}var Va=null;function Gd(e){Va===null?Va=[e]:Va.push(e)}function Ug(e,t,a,n){var r=t.interleaved;return r===null?(a.next=a,Gd(t)):(a.next=r.next,r.next=a),t.interleaved=a,aa(e,n)}function aa(e,t){e.lanes|=t;var a=e.alternate;for(a!==null&&(a.lanes|=t),a=e,e=e.return;e!==null;)e.childLanes|=t,a=e.alternate,a!==null&&(a.childLanes|=t),a=e,e=e.return;return a.tag===3?a.stateNode:null}var ba=!1;function Fd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ag(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Jt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function La(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(j&2)!==0){var r=n.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),n.pending=t,aa(e,a)}return r=n.interleaved,r===null?(t.next=t,Gd(n)):(t.next=r.next,r.next=t),n.interleaved=t,aa(e,a)}function go(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Ld(e,a)}}function um(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var r=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var o={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};l===null?r=l=o:l=l.next=o,a=a.next}while(a!==null);l===null?r=l=t:l=l.next=t}else r=l=t;a={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:l,shared:n.shared,effects:n.effects},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}function To(e,t,a,n){var r=e.updateQueue;ba=!1;var l=r.firstBaseUpdate,o=r.lastBaseUpdate,i=r.shared.pending;if(i!==null){r.shared.pending=null;var s=i,d=s.next;s.next=null,o===null?l=d:o.next=d,o=s;var m=e.alternate;m!==null&&(m=m.updateQueue,i=m.lastBaseUpdate,i!==o&&(i===null?m.firstBaseUpdate=d:i.next=d,m.lastBaseUpdate=s))}if(l!==null){var u=r.baseState;o=0,m=d=s=null,i=l;do{var f=i.lane,h=i.eventTime;if((n&f)===f){m!==null&&(m=m.next={eventTime:h,lane:0,tag:i.tag,payload:i.payload,callback:i.callback,next:null});e:{var _=e,v=i;switch(f=t,h=a,v.tag){case 1:if(_=v.payload,typeof _=="function"){u=_.call(h,u,f);break e}u=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=v.payload,f=typeof _=="function"?_.call(h,u,f):_,f==null)break e;u=ae({},u,f);break e;case 2:ba=!0}}i.callback!==null&&i.lane!==0&&(e.flags|=64,f=r.effects,f===null?r.effects=[i]:f.push(i))}else h={eventTime:h,lane:f,tag:i.tag,payload:i.payload,callback:i.callback,next:null},m===null?(d=m=h,s=u):m=m.next=h,o|=f;if(i=i.next,i===null){if(i=r.shared.pending,i===null)break;f=i,i=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(m===null&&(s=u),r.baseState=s,r.firstBaseUpdate=d,r.lastBaseUpdate=m,t=r.shared.interleaved,t!==null){r=t;do o|=r.lane,r=r.next;while(r!==t)}else l===null&&(r.shared.lanes=0);Ya|=o,e.lanes=o,e.memoizedState=u}}function mm(e,t,a){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],r=n.callback;if(r!==null){if(n.callback=null,n=a,typeof r!="function")throw Error(I(191,r));r.call(n)}}}var gl={},Bt=Ma(gl),rl=Ma(gl),ll=Ma(gl);function Wa(e){if(e===gl)throw Error(I(174));return e}function qd(e,t){switch($(ll,t),$(rl,e),$(Bt,gl),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Us(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Us(t,e)}Q(Bt),$(Bt,t)}function Zn(){Q(Bt),Q(rl),Q(ll)}function jg(e){Wa(ll.current);var t=Wa(Bt.current),a=Us(t,e.type);t!==a&&($(rl,e),$(Bt,a))}function Vd(e){rl.current===e&&(Q(Bt),Q(rl))}var ee=Ma(0);function Uo(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var vs=[];function Wd(){for(var e=0;e<vs.length;e++)vs[e]._workInProgressVersionPrimary=null;vs.length=0}var po=ra.ReactCurrentDispatcher,_s=ra.ReactCurrentBatchConfig,Qa=0,te=null,he=null,_e=null,Ao=!1,qr=!1,ol=0,Cb=0;function Ne(){throw Error(I(321))}function $d(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Dt(e[a],t[a]))return!1;return!0}function Hd(e,t,a,n,r,l){if(Qa=l,te=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,po.current=e===null||e.memoizedState===null?Db:Eb,e=a(n,r),qr){l=0;do{if(qr=!1,ol=0,25<=l)throw Error(I(301));l+=1,_e=he=null,t.updateQueue=null,po.current=Pb,e=a(n,r)}while(qr)}if(po.current=jo,t=he!==null&&he.next!==null,Qa=0,_e=he=te=null,Ao=!1,t)throw Error(I(300));return e}function Zd(){var e=ol!==0;return ol=0,e}function At(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _e===null?te.memoizedState=_e=e:_e=_e.next=e,_e}function pt(){if(he===null){var e=te.alternate;e=e!==null?e.memoizedState:null}else e=he.next;var t=_e===null?te.memoizedState:_e.next;if(t!==null)_e=t,he=e;else{if(e===null)throw Error(I(310));he=e,e={memoizedState:he.memoizedState,baseState:he.baseState,baseQueue:he.baseQueue,queue:he.queue,next:null},_e===null?te.memoizedState=_e=e:_e=_e.next=e}return _e}function il(e,t){return typeof t=="function"?t(e):t}function ws(e){var t=pt(),a=t.queue;if(a===null)throw Error(I(311));a.lastRenderedReducer=e;var n=he,r=n.baseQueue,l=a.pending;if(l!==null){if(r!==null){var o=r.next;r.next=l.next,l.next=o}n.baseQueue=r=l,a.pending=null}if(r!==null){l=r.next,n=n.baseState;var i=o=null,s=null,d=l;do{var m=d.lane;if((Qa&m)===m)s!==null&&(s=s.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),n=d.hasEagerState?d.eagerState:e(n,d.action);else{var u={lane:m,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};s===null?(i=s=u,o=n):s=s.next=u,te.lanes|=m,Ya|=m}d=d.next}while(d!==null&&d!==l);s===null?o=n:s.next=i,Dt(n,t.memoizedState)||(Ve=!0),t.memoizedState=n,t.baseState=o,t.baseQueue=s,a.lastRenderedState=n}if(e=a.interleaved,e!==null){r=e;do l=r.lane,te.lanes|=l,Ya|=l,r=r.next;while(r!==e)}else r===null&&(a.lanes=0);return[t.memoizedState,a.dispatch]}function xs(e){var t=pt(),a=t.queue;if(a===null)throw Error(I(311));a.lastRenderedReducer=e;var n=a.dispatch,r=a.pending,l=t.memoizedState;if(r!==null){a.pending=null;var o=r=r.next;do l=e(l,o.action),o=o.next;while(o!==r);Dt(l,t.memoizedState)||(Ve=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function Og(){}function Bg(e,t){var a=te,n=pt(),r=t(),l=!Dt(n.memoizedState,r);if(l&&(n.memoizedState=r,Ve=!0),n=n.queue,Kd(qg.bind(null,a,n,e),[e]),n.getSnapshot!==t||l||_e!==null&&_e.memoizedState.tag&1){if(a.flags|=2048,sl(9,Fg.bind(null,a,n,r,t),void 0,null),we===null)throw Error(I(349));(Qa&30)!==0||Gg(a,t,r)}return r}function Gg(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=te.updateQueue,t===null?(t={lastEffect:null,stores:null},te.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Fg(e,t,a,n){t.value=a,t.getSnapshot=n,Vg(t)&&Wg(e)}function qg(e,t,a){return a(function(){Vg(t)&&Wg(e)})}function Vg(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Dt(e,a)}catch{return!0}}function Wg(e){var t=aa(e,1);t!==null&&Lt(t,e,1,-1)}function gm(e){var t=At();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:il,lastRenderedState:e},t.queue=e,e=e.dispatch=Lb.bind(null,te,e),[t.memoizedState,e]}function sl(e,t,a,n){return e={tag:e,create:t,destroy:a,deps:n,next:null},t=te.updateQueue,t===null?(t={lastEffect:null,stores:null},te.updateQueue=t,t.lastEffect=e.next=e):(a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e)),e}function $g(){return pt().memoizedState}function fo(e,t,a,n){var r=At();te.flags|=e,r.memoizedState=sl(1|t,a,void 0,n===void 0?null:n)}function Qo(e,t,a,n){var r=pt();n=n===void 0?null:n;var l=void 0;if(he!==null){var o=he.memoizedState;if(l=o.destroy,n!==null&&$d(n,o.deps)){r.memoizedState=sl(t,a,l,n);return}}te.flags|=e,r.memoizedState=sl(1|t,a,l,n)}function pm(e,t){return fo(8390656,8,e,t)}function Kd(e,t){return Qo(2048,8,e,t)}function Hg(e,t){return Qo(4,2,e,t)}function Zg(e,t){return Qo(4,4,e,t)}function Kg(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qg(e,t,a){return a=a!=null?a.concat([e]):null,Qo(4,4,Kg.bind(null,t,e),a)}function Qd(){}function Yg(e,t){var a=pt();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&$d(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function Xg(e,t){var a=pt();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&$d(t,n[1])?n[0]:(e=e(),a.memoizedState=[e,t],e)}function Jg(e,t,a){return(Qa&21)===0?(e.baseState&&(e.baseState=!1,Ve=!0),e.memoizedState=a):(Dt(a,t)||(a=rg(),te.lanes|=a,Ya|=a,e.baseState=!0),t)}function Sb(e,t){var a=q;q=a!==0&&4>a?a:4,e(!0);var n=_s.transition;_s.transition={};try{e(!1),t()}finally{q=a,_s.transition=n}}function ep(){return pt().memoizedState}function Ib(e,t,a){var n=Ea(e);if(a={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null},tp(e))ap(t,a);else if(a=Ug(e,t,a,n),a!==null){var r=Ge();Lt(a,e,n,r),np(a,t,n)}}function Lb(e,t,a){var n=Ea(e),r={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null};if(tp(e))ap(t,r);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var o=t.lastRenderedState,i=l(o,a);if(r.hasEagerState=!0,r.eagerState=i,Dt(i,o)){var s=t.interleaved;s===null?(r.next=r,Gd(t)):(r.next=s.next,s.next=r),t.interleaved=r;return}}catch{}a=Ug(e,t,r,n),a!==null&&(r=Ge(),Lt(a,e,n,r),np(a,t,n))}}function tp(e){var t=e.alternate;return e===te||t!==null&&t===te}function ap(e,t){qr=Ao=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function np(e,t,a){if((a&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Ld(e,a)}}var jo={readContext:gt,useCallback:Ne,useContext:Ne,useEffect:Ne,useImperativeHandle:Ne,useInsertionEffect:Ne,useLayoutEffect:Ne,useMemo:Ne,useReducer:Ne,useRef:Ne,useState:Ne,useDebugValue:Ne,useDeferredValue:Ne,useTransition:Ne,useMutableSource:Ne,useSyncExternalStore:Ne,useId:Ne,unstable_isNewReconciler:!1},Db={readContext:gt,useCallback:function(e,t){return At().memoizedState=[e,t===void 0?null:t],e},useContext:gt,useEffect:pm,useImperativeHandle:function(e,t,a){return a=a!=null?a.concat([e]):null,fo(4194308,4,Kg.bind(null,t,e),a)},useLayoutEffect:function(e,t){return fo(4194308,4,e,t)},useInsertionEffect:function(e,t){return fo(4,2,e,t)},useMemo:function(e,t){var a=At();return t=t===void 0?null:t,e=e(),a.memoizedState=[e,t],e},useReducer:function(e,t,a){var n=At();return t=a!==void 0?a(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=Ib.bind(null,te,e),[n.memoizedState,e]},useRef:function(e){var t=At();return e={current:e},t.memoizedState=e},useState:gm,useDebugValue:Qd,useDeferredValue:function(e){return At().memoizedState=e},useTransition:function(){var e=gm(!1),t=e[0];return e=Sb.bind(null,e[1]),At().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,a){var n=te,r=At();if(Y){if(a===void 0)throw Error(I(407));a=a()}else{if(a=t(),we===null)throw Error(I(349));(Qa&30)!==0||Gg(n,t,a)}r.memoizedState=a;var l={value:a,getSnapshot:t};return r.queue=l,pm(qg.bind(null,n,l,e),[e]),n.flags|=2048,sl(9,Fg.bind(null,n,l,a,t),void 0,null),a},useId:function(){var e=At(),t=we.identifierPrefix;if(Y){var a=Xt,n=Yt;a=(n&~(1<<32-It(n)-1)).toString(32)+a,t=":"+t+"R"+a,a=ol++,0<a&&(t+="H"+a.toString(32)),t+=":"}else a=Cb++,t=":"+t+"r"+a.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Eb={readContext:gt,useCallback:Yg,useContext:gt,useEffect:Kd,useImperativeHandle:Qg,useInsertionEffect:Hg,useLayoutEffect:Zg,useMemo:Xg,useReducer:ws,useRef:$g,useState:function(){return ws(il)},useDebugValue:Qd,useDeferredValue:function(e){var t=pt();return Jg(t,he.memoizedState,e)},useTransition:function(){var e=ws(il)[0],t=pt().memoizedState;return[e,t]},useMutableSource:Og,useSyncExternalStore:Bg,useId:ep,unstable_isNewReconciler:!1},Pb={readContext:gt,useCallback:Yg,useContext:gt,useEffect:Kd,useImperativeHandle:Qg,useInsertionEffect:Hg,useLayoutEffect:Zg,useMemo:Xg,useReducer:xs,useRef:$g,useState:function(){return xs(il)},useDebugValue:Qd,useDeferredValue:function(e){var t=pt();return he===null?t.memoizedState=e:Jg(t,he.memoizedState,e)},useTransition:function(){var e=xs(il)[0],t=pt().memoizedState;return[e,t]},useMutableSource:Og,useSyncExternalStore:Bg,useId:ep,unstable_isNewReconciler:!1};function kt(e,t){if(e&&e.defaultProps){t=ae({},t),e=e.defaultProps;for(var a in e)t[a]===void 0&&(t[a]=e[a]);return t}return t}function nd(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:ae({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Yo={isMounted:function(e){return(e=e._reactInternals)?en(e)===e:!1},enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Ge(),r=Ea(e),l=Jt(n,r);l.payload=t,a!=null&&(l.callback=a),t=La(e,l,r),t!==null&&(Lt(t,e,r,n),go(t,e,r))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Ge(),r=Ea(e),l=Jt(n,r);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=La(e,l,r),t!==null&&(Lt(t,e,r,n),go(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ge(),n=Ea(e),r=Jt(a,n);r.tag=2,t!=null&&(r.callback=t),t=La(e,r,n),t!==null&&(Lt(t,e,n,a),go(t,e,n))}};function fm(e,t,a,n,r,l,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,o):t.prototype&&t.prototype.isPureReactComponent?!el(a,n)||!el(r,l):!0}function rp(e,t,a){var n=!1,r=Ra,l=t.contextType;return typeof l=="object"&&l!==null?l=gt(l):(r=$e(t)?Za:Me.current,n=t.contextTypes,l=(n=n!=null)?Wn(e,r):Ra),t=new t(a,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Yo,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=l),t}function hm(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Yo.enqueueReplaceState(t,t.state,null)}function rd(e,t,a,n){var r=e.stateNode;r.props=a,r.state=e.memoizedState,r.refs={},Fd(e);var l=t.contextType;typeof l=="object"&&l!==null?r.context=gt(l):(l=$e(t)?Za:Me.current,r.context=Wn(e,l)),r.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(nd(e,t,l,a),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&Yo.enqueueReplaceState(r,r.state,null),To(e,a,r,n),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function Kn(e,t){try{var a="",n=t;do a+=o0(n),n=n.return;while(n);var r=a}catch(l){r=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:r,digest:null}}function ks(e,t,a){return{value:e,source:null,stack:a??null,digest:t??null}}function ld(e,t){try{console.error(t.value)}catch(a){setTimeout(function(){throw a})}}var Nb=typeof WeakMap=="function"?WeakMap:Map;function lp(e,t,a){a=Jt(-1,a),a.tag=3,a.payload={element:null};var n=t.value;return a.callback=function(){Bo||(Bo=!0,fd=n),ld(e,t)},a}function op(e,t,a){a=Jt(-1,a),a.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var r=t.value;a.payload=function(){return n(r)},a.callback=function(){ld(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(a.callback=function(){ld(e,t),typeof n!="function"&&(Da===null?Da=new Set([this]):Da.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),a}function ym(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Nb;var r=new Set;n.set(t,r)}else r=n.get(t),r===void 0&&(r=new Set,n.set(t,r));r.has(a)||(r.add(a),e=Wb.bind(null,e,t,a),t.then(e,e))}function bm(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function vm(e,t,a,n,r){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(t=Jt(-1,1),t.tag=2,La(a,t,1))),a.lanes|=1),e):(e.flags|=65536,e.lanes=r,e)}var Rb=ra.ReactCurrentOwner,Ve=!1;function Be(e,t,a,n){t.child=e===null?Tg(t,null,a,n):Hn(t,e.child,a,n)}function _m(e,t,a,n,r){a=a.render;var l=t.ref;return Fn(t,r),n=Hd(e,t,a,n,l,r),a=Zd(),e!==null&&!Ve?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,na(e,t,r)):(Y&&a&&Td(t),t.flags|=1,Be(e,t,n,r),t.child)}function wm(e,t,a,n,r){if(e===null){var l=a.type;return typeof l=="function"&&!rc(l)&&l.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(t.tag=15,t.type=l,ip(e,t,l,n,r)):(e=vo(a.type,null,n,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&r)===0){var o=l.memoizedProps;if(a=a.compare,a=a!==null?a:el,a(o,n)&&e.ref===t.ref)return na(e,t,r)}return t.flags|=1,e=Pa(l,n),e.ref=t.ref,e.return=t,t.child=e}function ip(e,t,a,n,r){if(e!==null){var l=e.memoizedProps;if(el(l,n)&&e.ref===t.ref)if(Ve=!1,t.pendingProps=n=l,(e.lanes&r)!==0)(e.flags&131072)!==0&&(Ve=!0);else return t.lanes=e.lanes,na(e,t,r)}return od(e,t,a,n,r)}function sp(e,t,a){var n=t.pendingProps,r=n.children,l=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},$(An,Xe),Xe|=a;else{if((a&1073741824)===0)return e=l!==null?l.baseLanes|a:a,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,$(An,Xe),Xe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=l!==null?l.baseLanes:a,$(An,Xe),Xe|=n}else l!==null?(n=l.baseLanes|a,t.memoizedState=null):n=a,$(An,Xe),Xe|=n;return Be(e,t,r,a),t.child}function dp(e,t){var a=t.ref;(e===null&&a!==null||e!==null&&e.ref!==a)&&(t.flags|=512,t.flags|=2097152)}function od(e,t,a,n,r){var l=$e(a)?Za:Me.current;return l=Wn(t,l),Fn(t,r),a=Hd(e,t,a,n,l,r),n=Zd(),e!==null&&!Ve?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,na(e,t,r)):(Y&&n&&Td(t),t.flags|=1,Be(e,t,a,r),t.child)}function xm(e,t,a,n,r){if($e(a)){var l=!0;Po(t)}else l=!1;if(Fn(t,r),t.stateNode===null)ho(e,t),rp(t,a,n),rd(t,a,n,r),n=!0;else if(e===null){var o=t.stateNode,i=t.memoizedProps;o.props=i;var s=o.context,d=a.contextType;typeof d=="object"&&d!==null?d=gt(d):(d=$e(a)?Za:Me.current,d=Wn(t,d));var m=a.getDerivedStateFromProps,u=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function";u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==n||s!==d)&&hm(t,o,n,d),ba=!1;var f=t.memoizedState;o.state=f,To(t,n,o,r),s=t.memoizedState,i!==n||f!==s||We.current||ba?(typeof m=="function"&&(nd(t,a,m,n),s=t.memoizedState),(i=ba||fm(t,a,i,n,f,s,d))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=s),o.props=n,o.state=s,o.context=d,n=i):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{o=t.stateNode,Ag(e,t),i=t.memoizedProps,d=t.type===t.elementType?i:kt(t.type,i),o.props=d,u=t.pendingProps,f=o.context,s=a.contextType,typeof s=="object"&&s!==null?s=gt(s):(s=$e(a)?Za:Me.current,s=Wn(t,s));var h=a.getDerivedStateFromProps;(m=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==u||f!==s)&&hm(t,o,n,s),ba=!1,f=t.memoizedState,o.state=f,To(t,n,o,r);var _=t.memoizedState;i!==u||f!==_||We.current||ba?(typeof h=="function"&&(nd(t,a,h,n),_=t.memoizedState),(d=ba||fm(t,a,d,n,f,_,s)||!1)?(m||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(n,_,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(n,_,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=_),o.props=n,o.state=_,o.context=s,n=d):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),n=!1)}return id(e,t,a,n,l,r)}function id(e,t,a,n,r,l){dp(e,t);var o=(t.flags&128)!==0;if(!n&&!o)return r&&im(t,a,!1),na(e,t,l);n=t.stateNode,Rb.current=t;var i=o&&typeof a.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&o?(t.child=Hn(t,e.child,null,l),t.child=Hn(t,null,i,l)):Be(e,t,i,l),t.memoizedState=n.state,r&&im(t,a,!0),t.child}function cp(e){var t=e.stateNode;t.pendingContext?om(e,t.pendingContext,t.pendingContext!==t.context):t.context&&om(e,t.context,!1),qd(e,t.containerInfo)}function km(e,t,a,n,r){return $n(),Ad(r),t.flags|=256,Be(e,t,a,n),t.child}var sd={dehydrated:null,treeContext:null,retryLane:0};function dd(e){return{baseLanes:e,cachePool:null,transitions:null}}function up(e,t,a){var n=t.pendingProps,r=ee.current,l=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(r&2)!==0),i?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),$(ee,r&1),e===null)return td(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(o=n.children,e=n.fallback,l?(n=t.mode,l=t.child,o={mode:"hidden",children:o},(n&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=o):l=ei(o,n,0,null),e=Ha(e,n,a,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=dd(a),t.memoizedState=sd,e):Yd(t,o));if(r=e.memoizedState,r!==null&&(i=r.dehydrated,i!==null))return zb(e,t,o,n,i,r,a);if(l){l=n.fallback,o=t.mode,r=e.child,i=r.sibling;var s={mode:"hidden",children:n.children};return(o&1)===0&&t.child!==r?(n=t.child,n.childLanes=0,n.pendingProps=s,t.deletions=null):(n=Pa(r,s),n.subtreeFlags=r.subtreeFlags&14680064),i!==null?l=Pa(i,l):(l=Ha(l,o,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,n=l,l=t.child,o=e.child.memoizedState,o=o===null?dd(a):{baseLanes:o.baseLanes|a,cachePool:null,transitions:o.transitions},l.memoizedState=o,l.childLanes=e.childLanes&~a,t.memoizedState=sd,n}return l=e.child,e=l.sibling,n=Pa(l,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=a),n.return=t,n.sibling=null,e!==null&&(a=t.deletions,a===null?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=n,t.memoizedState=null,n}function Yd(e,t){return t=ei({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function oo(e,t,a,n){return n!==null&&Ad(n),Hn(t,e.child,null,a),e=Yd(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function zb(e,t,a,n,r,l,o){if(a)return t.flags&256?(t.flags&=-257,n=ks(Error(I(422))),oo(e,t,o,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=n.fallback,r=t.mode,n=ei({mode:"visible",children:n.children},r,0,null),l=Ha(l,r,o,null),l.flags|=2,n.return=t,l.return=t,n.sibling=l,t.child=n,(t.mode&1)!==0&&Hn(t,e.child,null,o),t.child.memoizedState=dd(o),t.memoizedState=sd,l);if((t.mode&1)===0)return oo(e,t,o,null);if(r.data==="$!"){if(n=r.nextSibling&&r.nextSibling.dataset,n)var i=n.dgst;return n=i,l=Error(I(419)),n=ks(l,n,void 0),oo(e,t,o,n)}if(i=(o&e.childLanes)!==0,Ve||i){if(n=we,n!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(n.suspendedLanes|o))!==0?0:r,r!==0&&r!==l.retryLane&&(l.retryLane=r,aa(e,r),Lt(n,e,r,-1))}return nc(),n=ks(Error(I(421))),oo(e,t,o,n)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=$b.bind(null,e),r._reactRetry=t,null):(e=l.treeContext,Je=Ia(r.nextSibling),et=t,Y=!0,St=null,e!==null&&(dt[ct++]=Yt,dt[ct++]=Xt,dt[ct++]=Ka,Yt=e.id,Xt=e.overflow,Ka=t),t=Yd(t,n.children),t.flags|=4096,t)}function Cm(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),ad(e.return,t,a)}function Cs(e,t,a,n,r){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:r}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=n,l.tail=a,l.tailMode=r)}function mp(e,t,a){var n=t.pendingProps,r=n.revealOrder,l=n.tail;if(Be(e,t,n.children,a),n=ee.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cm(e,a,t);else if(e.tag===19)Cm(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if($(ee,n),(t.mode&1)===0)t.memoizedState=null;else switch(r){case"forwards":for(a=t.child,r=null;a!==null;)e=a.alternate,e!==null&&Uo(e)===null&&(r=a),a=a.sibling;a=r,a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null),Cs(t,!1,r,a,l);break;case"backwards":for(a=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Uo(e)===null){t.child=r;break}e=r.sibling,r.sibling=a,a=r,r=e}Cs(t,!0,a,null,l);break;case"together":Cs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ho(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function na(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Ya|=t.lanes,(a&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(I(153));if(t.child!==null){for(e=t.child,a=Pa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Pa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Mb(e,t,a){switch(t.tag){case 3:cp(t),$n();break;case 5:jg(t);break;case 1:$e(t.type)&&Po(t);break;case 4:qd(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,r=t.memoizedProps.value;$(zo,n._currentValue),n._currentValue=r;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?($(ee,ee.current&1),t.flags|=128,null):(a&t.child.childLanes)!==0?up(e,t,a):($(ee,ee.current&1),e=na(e,t,a),e!==null?e.sibling:null);$(ee,ee.current&1);break;case 19:if(n=(a&t.childLanes)!==0,(e.flags&128)!==0){if(n)return mp(e,t,a);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),$(ee,ee.current),n)break;return null;case 22:case 23:return t.lanes=0,sp(e,t,a)}return na(e,t,a)}var gp,cd,pp,fp;gp=function(e,t){for(var a=t.child;a!==null;){if(a.tag===5||a.tag===6)e.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return;a=a.return}a.sibling.return=a.return,a=a.sibling}};cd=function(){};pp=function(e,t,a,n){var r=e.memoizedProps;if(r!==n){e=t.stateNode,Wa(Bt.current);var l=null;switch(a){case"input":r=Rs(e,r),n=Rs(e,n),l=[];break;case"select":r=ae({},r,{value:void 0}),n=ae({},n,{value:void 0}),l=[];break;case"textarea":r=Ts(e,r),n=Ts(e,n),l=[];break;default:typeof r.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Do)}As(a,n);var o;a=null;for(d in r)if(!n.hasOwnProperty(d)&&r.hasOwnProperty(d)&&r[d]!=null)if(d==="style"){var i=r[d];for(o in i)i.hasOwnProperty(o)&&(a||(a={}),a[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Hr.hasOwnProperty(d)?l||(l=[]):(l=l||[]).push(d,null));for(d in n){var s=n[d];if(i=r?.[d],n.hasOwnProperty(d)&&s!==i&&(s!=null||i!=null))if(d==="style")if(i){for(o in i)!i.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(a||(a={}),a[o]="");for(o in s)s.hasOwnProperty(o)&&i[o]!==s[o]&&(a||(a={}),a[o]=s[o])}else a||(l||(l=[]),l.push(d,a)),a=s;else d==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,i=i?i.__html:void 0,s!=null&&i!==s&&(l=l||[]).push(d,s)):d==="children"?typeof s!="string"&&typeof s!="number"||(l=l||[]).push(d,""+s):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Hr.hasOwnProperty(d)?(s!=null&&d==="onScroll"&&K("scroll",e),l||i===s||(l=[])):(l=l||[]).push(d,s))}a&&(l=l||[]).push("style",a);var d=l;(t.updateQueue=d)&&(t.flags|=4)}};fp=function(e,t,a,n){a!==n&&(t.flags|=4)};function Nr(e,t){if(!Y)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Re(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var r=e.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags&14680064,n|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Tb(e,t,a){var n=t.pendingProps;switch(Ud(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Re(t),null;case 1:return $e(t.type)&&Eo(),Re(t),null;case 3:return n=t.stateNode,Zn(),Q(We),Q(Me),Wd(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ro(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,St!==null&&(bd(St),St=null))),cd(e,t),Re(t),null;case 5:Vd(t);var r=Wa(ll.current);if(a=t.type,e!==null&&t.stateNode!=null)pp(e,t,a,n,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(I(166));return Re(t),null}if(e=Wa(Bt.current),ro(t)){n=t.stateNode,a=t.type;var l=t.memoizedProps;switch(n[jt]=t,n[nl]=l,e=(t.mode&1)!==0,a){case"dialog":K("cancel",n),K("close",n);break;case"iframe":case"object":case"embed":K("load",n);break;case"video":case"audio":for(r=0;r<Ar.length;r++)K(Ar[r],n);break;case"source":K("error",n);break;case"img":case"image":case"link":K("error",n),K("load",n);break;case"details":K("toggle",n);break;case"input":Ru(n,l),K("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!l.multiple},K("invalid",n);break;case"textarea":Mu(n,l),K("invalid",n)}As(a,l),r=null;for(var o in l)if(l.hasOwnProperty(o)){var i=l[o];o==="children"?typeof i=="string"?n.textContent!==i&&(l.suppressHydrationWarning!==!0&&no(n.textContent,i,e),r=["children",i]):typeof i=="number"&&n.textContent!==""+i&&(l.suppressHydrationWarning!==!0&&no(n.textContent,i,e),r=["children",""+i]):Hr.hasOwnProperty(o)&&i!=null&&o==="onScroll"&&K("scroll",n)}switch(a){case"input":Wl(n),zu(n,l,!0);break;case"textarea":Wl(n),Tu(n);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(n.onclick=Do)}n=r,t.updateQueue=n,n!==null&&(t.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=qm(a)),e==="http://www.w3.org/1999/xhtml"?a==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=o.createElement(a,{is:n.is}):(e=o.createElement(a),a==="select"&&(o=e,n.multiple?o.multiple=!0:n.size&&(o.size=n.size))):e=o.createElementNS(e,a),e[jt]=t,e[nl]=n,gp(e,t,!1,!1),t.stateNode=e;e:{switch(o=js(a,n),a){case"dialog":K("cancel",e),K("close",e),r=n;break;case"iframe":case"object":case"embed":K("load",e),r=n;break;case"video":case"audio":for(r=0;r<Ar.length;r++)K(Ar[r],e);r=n;break;case"source":K("error",e),r=n;break;case"img":case"image":case"link":K("error",e),K("load",e),r=n;break;case"details":K("toggle",e),r=n;break;case"input":Ru(e,n),r=Rs(e,n),K("invalid",e);break;case"option":r=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},r=ae({},n,{value:void 0}),K("invalid",e);break;case"textarea":Mu(e,n),r=Ts(e,n),K("invalid",e);break;default:r=n}As(a,r),i=r;for(l in i)if(i.hasOwnProperty(l)){var s=i[l];l==="style"?$m(e,s):l==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&Vm(e,s)):l==="children"?typeof s=="string"?(a!=="textarea"||s!=="")&&Zr(e,s):typeof s=="number"&&Zr(e,""+s):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(Hr.hasOwnProperty(l)?s!=null&&l==="onScroll"&&K("scroll",e):s!=null&&wd(e,l,s,o))}switch(a){case"input":Wl(e),zu(e,n,!1);break;case"textarea":Wl(e),Tu(e);break;case"option":n.value!=null&&e.setAttribute("value",""+Na(n.value));break;case"select":e.multiple=!!n.multiple,l=n.value,l!=null?jn(e,!!n.multiple,l,!1):n.defaultValue!=null&&jn(e,!!n.multiple,n.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=Do)}switch(a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Re(t),null;case 6:if(e&&t.stateNode!=null)fp(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(I(166));if(a=Wa(ll.current),Wa(Bt.current),ro(t)){if(n=t.stateNode,a=t.memoizedProps,n[jt]=t,(l=n.nodeValue!==a)&&(e=et,e!==null))switch(e.tag){case 3:no(n.nodeValue,a,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&no(n.nodeValue,a,(e.mode&1)!==0)}l&&(t.flags|=4)}else n=(a.nodeType===9?a:a.ownerDocument).createTextNode(n),n[jt]=t,t.stateNode=n}return Re(t),null;case 13:if(Q(ee),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Y&&Je!==null&&(t.mode&1)!==0&&(t.flags&128)===0)zg(),$n(),t.flags|=98560,l=!1;else if(l=ro(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(I(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(I(317));l[jt]=t}else $n(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Re(t),l=!1}else St!==null&&(bd(St),St=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=a,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ee.current&1)!==0?ye===0&&(ye=3):nc())),t.updateQueue!==null&&(t.flags|=4),Re(t),null);case 4:return Zn(),cd(e,t),e===null&&tl(t.stateNode.containerInfo),Re(t),null;case 10:return Bd(t.type._context),Re(t),null;case 17:return $e(t.type)&&Eo(),Re(t),null;case 19:if(Q(ee),l=t.memoizedState,l===null)return Re(t),null;if(n=(t.flags&128)!==0,o=l.rendering,o===null)if(n)Nr(l,!1);else{if(ye!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Uo(e),o!==null){for(t.flags|=128,Nr(l,!1),n=o.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=a,a=t.child;a!==null;)l=a,e=n,l.flags&=14680066,o=l.alternate,o===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=o.childLanes,l.lanes=o.lanes,l.child=o.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=o.memoizedProps,l.memoizedState=o.memoizedState,l.updateQueue=o.updateQueue,l.type=o.type,e=o.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a=a.sibling;return $(ee,ee.current&1|2),t.child}e=e.sibling}l.tail!==null&&le()>Qn&&(t.flags|=128,n=!0,Nr(l,!1),t.lanes=4194304)}else{if(!n)if(e=Uo(o),e!==null){if(t.flags|=128,n=!0,a=e.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),Nr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!o.alternate&&!Y)return Re(t),null}else 2*le()-l.renderingStartTime>Qn&&a!==1073741824&&(t.flags|=128,n=!0,Nr(l,!1),t.lanes=4194304);l.isBackwards?(o.sibling=t.child,t.child=o):(a=l.last,a!==null?a.sibling=o:t.child=o,l.last=o)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=le(),t.sibling=null,a=ee.current,$(ee,n?a&1|2:a&1),t):(Re(t),null);case 22:case 23:return ac(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(Xe&1073741824)!==0&&(Re(t),t.subtreeFlags&6&&(t.flags|=8192)):Re(t),null;case 24:return null;case 25:return null}throw Error(I(156,t.tag))}function Ub(e,t){switch(Ud(t),t.tag){case 1:return $e(t.type)&&Eo(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Zn(),Q(We),Q(Me),Wd(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Vd(t),null;case 13:if(Q(ee),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(I(340));$n()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Q(ee),null;case 4:return Zn(),null;case 10:return Bd(t.type._context),null;case 22:case 23:return ac(),null;case 24:return null;default:return null}}var io=!1,ze=!1,Ab=typeof WeakSet=="function"?WeakSet:Set,N=null;function Un(e,t){var a=e.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(n){re(e,t,n)}else a.current=null}function ud(e,t,a){try{a()}catch(n){re(e,t,n)}}var Sm=!1;function jb(e,t){if(Zs=So,e=_g(),Md(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var r=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var o=0,i=-1,s=-1,d=0,m=0,u=e,f=null;t:for(;;){for(var h;u!==a||r!==0&&u.nodeType!==3||(i=o+r),u!==l||n!==0&&u.nodeType!==3||(s=o+n),u.nodeType===3&&(o+=u.nodeValue.length),(h=u.firstChild)!==null;)f=u,u=h;for(;;){if(u===e)break t;if(f===a&&++d===r&&(i=o),f===l&&++m===n&&(s=o),(h=u.nextSibling)!==null)break;u=f,f=u.parentNode}u=h}a=i===-1||s===-1?null:{start:i,end:s}}else a=null}a=a||{start:0,end:0}}else a=null;for(Ks={focusedElem:e,selectionRange:a},So=!1,N=t;N!==null;)if(t=N,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,N=e;else for(;N!==null;){t=N;try{var _=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var v=_.memoizedProps,S=_.memoizedState,p=t.stateNode,c=p.getSnapshotBeforeUpdate(t.elementType===t.type?v:kt(t.type,v),S);p.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var g=t.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(I(163))}}catch(y){re(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,N=e;break}N=t.return}return _=Sm,Sm=!1,_}function Vr(e,t,a){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var l=r.destroy;r.destroy=void 0,l!==void 0&&ud(t,a,l)}r=r.next}while(r!==n)}}function Xo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&e)===e){var n=a.create;a.destroy=n()}a=a.next}while(a!==t)}}function md(e){var t=e.ref;if(t!==null){var a=e.stateNode;e.tag,e=a,typeof t=="function"?t(e):t.current=e}}function hp(e){var t=e.alternate;t!==null&&(e.alternate=null,hp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[jt],delete t[nl],delete t[Xs],delete t[_b],delete t[wb])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function yp(e){return e.tag===5||e.tag===3||e.tag===4}function Im(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||yp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function gd(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.nodeType===8?a.parentNode.insertBefore(e,t):a.insertBefore(e,t):(a.nodeType===8?(t=a.parentNode,t.insertBefore(e,a)):(t=a,t.appendChild(e)),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Do));else if(n!==4&&(e=e.child,e!==null))for(gd(e,t,a),e=e.sibling;e!==null;)gd(e,t,a),e=e.sibling}function pd(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(pd(e,t,a),e=e.sibling;e!==null;)pd(e,t,a),e=e.sibling}var Ie=null,Ct=!1;function ha(e,t,a){for(a=a.child;a!==null;)bp(e,t,a),a=a.sibling}function bp(e,t,a){if(Ot&&typeof Ot.onCommitFiberUnmount=="function")try{Ot.onCommitFiberUnmount(Vo,a)}catch{}switch(a.tag){case 5:ze||Un(a,t);case 6:var n=Ie,r=Ct;Ie=null,ha(e,t,a),Ie=n,Ct=r,Ie!==null&&(Ct?(e=Ie,a=a.stateNode,e.nodeType===8?e.parentNode.removeChild(a):e.removeChild(a)):Ie.removeChild(a.stateNode));break;case 18:Ie!==null&&(Ct?(e=Ie,a=a.stateNode,e.nodeType===8?ys(e.parentNode,a):e.nodeType===1&&ys(e,a),Xr(e)):ys(Ie,a.stateNode));break;case 4:n=Ie,r=Ct,Ie=a.stateNode.containerInfo,Ct=!0,ha(e,t,a),Ie=n,Ct=r;break;case 0:case 11:case 14:case 15:if(!ze&&(n=a.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){r=n=n.next;do{var l=r,o=l.destroy;l=l.tag,o!==void 0&&((l&2)!==0||(l&4)!==0)&&ud(a,t,o),r=r.next}while(r!==n)}ha(e,t,a);break;case 1:if(!ze&&(Un(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=a.memoizedProps,n.state=a.memoizedState,n.componentWillUnmount()}catch(i){re(a,t,i)}ha(e,t,a);break;case 21:ha(e,t,a);break;case 22:a.mode&1?(ze=(n=ze)||a.memoizedState!==null,ha(e,t,a),ze=n):ha(e,t,a);break;default:ha(e,t,a)}}function Lm(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var a=e.stateNode;a===null&&(a=e.stateNode=new Ab),t.forEach(function(n){var r=Hb.bind(null,e,n);a.has(n)||(a.add(n),n.then(r,r))})}}function xt(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var r=a[n];try{var l=e,o=t,i=o;e:for(;i!==null;){switch(i.tag){case 5:Ie=i.stateNode,Ct=!1;break e;case 3:Ie=i.stateNode.containerInfo,Ct=!0;break e;case 4:Ie=i.stateNode.containerInfo,Ct=!0;break e}i=i.return}if(Ie===null)throw Error(I(160));bp(l,o,r),Ie=null,Ct=!1;var s=r.alternate;s!==null&&(s.return=null),r.return=null}catch(d){re(r,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)vp(t,e),t=t.sibling}function vp(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(xt(t,e),Ut(e),n&4){try{Vr(3,e,e.return),Xo(3,e)}catch(v){re(e,e.return,v)}try{Vr(5,e,e.return)}catch(v){re(e,e.return,v)}}break;case 1:xt(t,e),Ut(e),n&512&&a!==null&&Un(a,a.return);break;case 5:if(xt(t,e),Ut(e),n&512&&a!==null&&Un(a,a.return),e.flags&32){var r=e.stateNode;try{Zr(r,"")}catch(v){re(e,e.return,v)}}if(n&4&&(r=e.stateNode,r!=null)){var l=e.memoizedProps,o=a!==null?a.memoizedProps:l,i=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{i==="input"&&l.type==="radio"&&l.name!=null&&Gm(r,l),js(i,o);var d=js(i,l);for(o=0;o<s.length;o+=2){var m=s[o],u=s[o+1];m==="style"?$m(r,u):m==="dangerouslySetInnerHTML"?Vm(r,u):m==="children"?Zr(r,u):wd(r,m,u,d)}switch(i){case"input":zs(r,l);break;case"textarea":Fm(r,l);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!l.multiple;var h=l.value;h!=null?jn(r,!!l.multiple,h,!1):f!==!!l.multiple&&(l.defaultValue!=null?jn(r,!!l.multiple,l.defaultValue,!0):jn(r,!!l.multiple,l.multiple?[]:"",!1))}r[nl]=l}catch(v){re(e,e.return,v)}}break;case 6:if(xt(t,e),Ut(e),n&4){if(e.stateNode===null)throw Error(I(162));r=e.stateNode,l=e.memoizedProps;try{r.nodeValue=l}catch(v){re(e,e.return,v)}}break;case 3:if(xt(t,e),Ut(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Xr(t.containerInfo)}catch(v){re(e,e.return,v)}break;case 4:xt(t,e),Ut(e);break;case 13:xt(t,e),Ut(e),r=e.child,r.flags&8192&&(l=r.memoizedState!==null,r.stateNode.isHidden=l,!l||r.alternate!==null&&r.alternate.memoizedState!==null||(ec=le())),n&4&&Lm(e);break;case 22:if(m=a!==null&&a.memoizedState!==null,e.mode&1?(ze=(d=ze)||m,xt(t,e),ze=d):xt(t,e),Ut(e),n&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!m&&(e.mode&1)!==0)for(N=e,m=e.child;m!==null;){for(u=N=m;N!==null;){switch(f=N,h=f.child,f.tag){case 0:case 11:case 14:case 15:Vr(4,f,f.return);break;case 1:Un(f,f.return);var _=f.stateNode;if(typeof _.componentWillUnmount=="function"){n=f,a=f.return;try{t=n,_.props=t.memoizedProps,_.state=t.memoizedState,_.componentWillUnmount()}catch(v){re(n,a,v)}}break;case 5:Un(f,f.return);break;case 22:if(f.memoizedState!==null){Em(u);continue}}h!==null?(h.return=f,N=h):Em(u)}m=m.sibling}e:for(m=null,u=e;;){if(u.tag===5){if(m===null){m=u;try{r=u.stateNode,d?(l=r.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(i=u.stateNode,s=u.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,i.style.display=Wm("display",o))}catch(v){re(e,e.return,v)}}}else if(u.tag===6){if(m===null)try{u.stateNode.nodeValue=d?"":u.memoizedProps}catch(v){re(e,e.return,v)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;m===u&&(m=null),u=u.return}m===u&&(m=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:xt(t,e),Ut(e),n&4&&Lm(e);break;case 21:break;default:xt(t,e),Ut(e)}}function Ut(e){var t=e.flags;if(t&2){try{e:{for(var a=e.return;a!==null;){if(yp(a)){var n=a;break e}a=a.return}throw Error(I(160))}switch(n.tag){case 5:var r=n.stateNode;n.flags&32&&(Zr(r,""),n.flags&=-33);var l=Im(e);pd(e,l,r);break;case 3:case 4:var o=n.stateNode.containerInfo,i=Im(e);gd(e,i,o);break;default:throw Error(I(161))}}catch(s){re(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ob(e,t,a){N=e,_p(e,t,a)}function _p(e,t,a){for(var n=(e.mode&1)!==0;N!==null;){var r=N,l=r.child;if(r.tag===22&&n){var o=r.memoizedState!==null||io;if(!o){var i=r.alternate,s=i!==null&&i.memoizedState!==null||ze;i=io;var d=ze;if(io=o,(ze=s)&&!d)for(N=r;N!==null;)o=N,s=o.child,o.tag===22&&o.memoizedState!==null?Pm(r):s!==null?(s.return=o,N=s):Pm(r);for(;l!==null;)N=l,_p(l,t,a),l=l.sibling;N=r,io=i,ze=d}Dm(e,t,a)}else(r.subtreeFlags&8772)!==0&&l!==null?(l.return=r,N=l):Dm(e,t,a)}}function Dm(e){for(;N!==null;){var t=N;if((t.flags&8772)!==0){var a=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:ze||Xo(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!ze)if(a===null)n.componentDidMount();else{var r=t.elementType===t.type?a.memoizedProps:kt(t.type,a.memoizedProps);n.componentDidUpdate(r,a.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&mm(t,l,n);break;case 3:var o=t.updateQueue;if(o!==null){if(a=null,t.child!==null)switch(t.child.tag){case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}mm(t,o,a)}break;case 5:var i=t.stateNode;if(a===null&&t.flags&4){a=i;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&a.focus();break;case"img":s.src&&(a.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var m=d.memoizedState;if(m!==null){var u=m.dehydrated;u!==null&&Xr(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(I(163))}ze||t.flags&512&&md(t)}catch(f){re(t,t.return,f)}}if(t===e){N=null;break}if(a=t.sibling,a!==null){a.return=t.return,N=a;break}N=t.return}}function Em(e){for(;N!==null;){var t=N;if(t===e){N=null;break}var a=t.sibling;if(a!==null){a.return=t.return,N=a;break}N=t.return}}function Pm(e){for(;N!==null;){var t=N;try{switch(t.tag){case 0:case 11:case 15:var a=t.return;try{Xo(4,t)}catch(s){re(t,a,s)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var r=t.return;try{n.componentDidMount()}catch(s){re(t,r,s)}}var l=t.return;try{md(t)}catch(s){re(t,l,s)}break;case 5:var o=t.return;try{md(t)}catch(s){re(t,o,s)}}}catch(s){re(t,t.return,s)}if(t===e){N=null;break}var i=t.sibling;if(i!==null){i.return=t.return,N=i;break}N=t.return}}var Bb=Math.ceil,Oo=ra.ReactCurrentDispatcher,Xd=ra.ReactCurrentOwner,mt=ra.ReactCurrentBatchConfig,j=0,we=null,ue=null,Le=0,Xe=0,An=Ma(0),ye=0,dl=null,Ya=0,Jo=0,Jd=0,Wr=null,qe=null,ec=0,Qn=1/0,Kt=null,Bo=!1,fd=null,Da=null,so=!1,xa=null,Go=0,$r=0,hd=null,yo=-1,bo=0;function Ge(){return(j&6)!==0?le():yo!==-1?yo:yo=le()}function Ea(e){return(e.mode&1)===0?1:(j&2)!==0&&Le!==0?Le&-Le:kb.transition!==null?(bo===0&&(bo=rg()),bo):(e=q,e!==0||(e=window.event,e=e===void 0?16:ug(e.type)),e)}function Lt(e,t,a,n){if(50<$r)throw $r=0,hd=null,Error(I(185));cl(e,a,n),((j&2)===0||e!==we)&&(e===we&&((j&2)===0&&(Jo|=a),ye===4&&_a(e,Le)),He(e,n),a===1&&j===0&&(t.mode&1)===0&&(Qn=le()+500,Ko&&Ta()))}function He(e,t){var a=e.callbackNode;S0(e,t);var n=Co(e,e===we?Le:0);if(n===0)a!==null&&ju(a),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(a!=null&&ju(a),t===1)e.tag===0?xb(Nm.bind(null,e)):Pg(Nm.bind(null,e)),bb(function(){(j&6)===0&&Ta()}),a=null;else{switch(lg(n)){case 1:a=Id;break;case 4:a=ag;break;case 16:a=ko;break;case 536870912:a=ng;break;default:a=ko}a=Dp(a,wp.bind(null,e))}e.callbackPriority=t,e.callbackNode=a}}function wp(e,t){if(yo=-1,bo=0,(j&6)!==0)throw Error(I(327));var a=e.callbackNode;if(qn()&&e.callbackNode!==a)return null;var n=Co(e,e===we?Le:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=Fo(e,n);else{t=n;var r=j;j|=2;var l=kp();(we!==e||Le!==t)&&(Kt=null,Qn=le()+500,$a(e,t));do try{qb();break}catch(i){xp(e,i)}while(!0);Od(),Oo.current=l,j=r,ue!==null?t=0:(we=null,Le=0,t=ye)}if(t!==0){if(t===2&&(r=qs(e),r!==0&&(n=r,t=yd(e,r))),t===1)throw a=dl,$a(e,0),_a(e,n),He(e,le()),a;if(t===6)_a(e,n);else{if(r=e.current.alternate,(n&30)===0&&!Gb(r)&&(t=Fo(e,n),t===2&&(l=qs(e),l!==0&&(n=l,t=yd(e,l))),t===1))throw a=dl,$a(e,0),_a(e,n),He(e,le()),a;switch(e.finishedWork=r,e.finishedLanes=n,t){case 0:case 1:throw Error(I(345));case 2:Fa(e,qe,Kt);break;case 3:if(_a(e,n),(n&130023424)===n&&(t=ec+500-le(),10<t)){if(Co(e,0)!==0)break;if(r=e.suspendedLanes,(r&n)!==n){Ge(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=Ys(Fa.bind(null,e,qe,Kt),t);break}Fa(e,qe,Kt);break;case 4:if(_a(e,n),(n&4194240)===n)break;for(t=e.eventTimes,r=-1;0<n;){var o=31-It(n);l=1<<o,o=t[o],o>r&&(r=o),n&=~l}if(n=r,n=le()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*Bb(n/1960))-n,10<n){e.timeoutHandle=Ys(Fa.bind(null,e,qe,Kt),n);break}Fa(e,qe,Kt);break;case 5:Fa(e,qe,Kt);break;default:throw Error(I(329))}}}return He(e,le()),e.callbackNode===a?wp.bind(null,e):null}function yd(e,t){var a=Wr;return e.current.memoizedState.isDehydrated&&($a(e,t).flags|=256),e=Fo(e,t),e!==2&&(t=qe,qe=a,t!==null&&bd(t)),e}function bd(e){qe===null?qe=e:qe.push.apply(qe,e)}function Gb(e){for(var t=e;;){if(t.flags&16384){var a=t.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var n=0;n<a.length;n++){var r=a[n],l=r.getSnapshot;r=r.value;try{if(!Dt(l(),r))return!1}catch{return!1}}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function _a(e,t){for(t&=~Jd,t&=~Jo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var a=31-It(t),n=1<<a;e[a]=-1,t&=~n}}function Nm(e){if((j&6)!==0)throw Error(I(327));qn();var t=Co(e,0);if((t&1)===0)return He(e,le()),null;var a=Fo(e,t);if(e.tag!==0&&a===2){var n=qs(e);n!==0&&(t=n,a=yd(e,n))}if(a===1)throw a=dl,$a(e,0),_a(e,t),He(e,le()),a;if(a===6)throw Error(I(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Fa(e,qe,Kt),He(e,le()),null}function tc(e,t){var a=j;j|=1;try{return e(t)}finally{j=a,j===0&&(Qn=le()+500,Ko&&Ta())}}function Xa(e){xa!==null&&xa.tag===0&&(j&6)===0&&qn();var t=j;j|=1;var a=mt.transition,n=q;try{if(mt.transition=null,q=1,e)return e()}finally{q=n,mt.transition=a,j=t,(j&6)===0&&Ta()}}function ac(){Xe=An.current,Q(An)}function $a(e,t){e.finishedWork=null,e.finishedLanes=0;var a=e.timeoutHandle;if(a!==-1&&(e.timeoutHandle=-1,yb(a)),ue!==null)for(a=ue.return;a!==null;){var n=a;switch(Ud(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&Eo();break;case 3:Zn(),Q(We),Q(Me),Wd();break;case 5:Vd(n);break;case 4:Zn();break;case 13:Q(ee);break;case 19:Q(ee);break;case 10:Bd(n.type._context);break;case 22:case 23:ac()}a=a.return}if(we=e,ue=e=Pa(e.current,null),Le=Xe=t,ye=0,dl=null,Jd=Jo=Ya=0,qe=Wr=null,Va!==null){for(t=0;t<Va.length;t++)if(a=Va[t],n=a.interleaved,n!==null){a.interleaved=null;var r=n.next,l=a.pending;if(l!==null){var o=l.next;l.next=r,n.next=o}a.pending=n}Va=null}return e}function xp(e,t){do{var a=ue;try{if(Od(),po.current=jo,Ao){for(var n=te.memoizedState;n!==null;){var r=n.queue;r!==null&&(r.pending=null),n=n.next}Ao=!1}if(Qa=0,_e=he=te=null,qr=!1,ol=0,Xd.current=null,a===null||a.return===null){ye=1,dl=t,ue=null;break}e:{var l=e,o=a.return,i=a,s=t;if(t=Le,i.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=s,m=i,u=m.tag;if((m.mode&1)===0&&(u===0||u===11||u===15)){var f=m.alternate;f?(m.updateQueue=f.updateQueue,m.memoizedState=f.memoizedState,m.lanes=f.lanes):(m.updateQueue=null,m.memoizedState=null)}var h=bm(o);if(h!==null){h.flags&=-257,vm(h,o,i,l,t),h.mode&1&&ym(l,d,t),t=h,s=d;var _=t.updateQueue;if(_===null){var v=new Set;v.add(s),t.updateQueue=v}else _.add(s);break e}else{if((t&1)===0){ym(l,d,t),nc();break e}s=Error(I(426))}}else if(Y&&i.mode&1){var S=bm(o);if(S!==null){(S.flags&65536)===0&&(S.flags|=256),vm(S,o,i,l,t),Ad(Kn(s,i));break e}}l=s=Kn(s,i),ye!==4&&(ye=2),Wr===null?Wr=[l]:Wr.push(l),l=o;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var p=lp(l,s,t);um(l,p);break e;case 1:i=s;var c=l.type,g=l.stateNode;if((l.flags&128)===0&&(typeof c.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(Da===null||!Da.has(g)))){l.flags|=65536,t&=-t,l.lanes|=t;var y=op(l,i,t);um(l,y);break e}}l=l.return}while(l!==null)}Sp(a)}catch(b){t=b,ue===a&&a!==null&&(ue=a=a.return);continue}break}while(!0)}function kp(){var e=Oo.current;return Oo.current=jo,e===null?jo:e}function nc(){(ye===0||ye===3||ye===2)&&(ye=4),we===null||(Ya&268435455)===0&&(Jo&268435455)===0||_a(we,Le)}function Fo(e,t){var a=j;j|=2;var n=kp();(we!==e||Le!==t)&&(Kt=null,$a(e,t));do try{Fb();break}catch(r){xp(e,r)}while(!0);if(Od(),j=a,Oo.current=n,ue!==null)throw Error(I(261));return we=null,Le=0,ye}function Fb(){for(;ue!==null;)Cp(ue)}function qb(){for(;ue!==null&&!h0();)Cp(ue)}function Cp(e){var t=Lp(e.alternate,e,Xe);e.memoizedProps=e.pendingProps,t===null?Sp(e):ue=t,Xd.current=null}function Sp(e){var t=e;do{var a=t.alternate;if(e=t.return,(t.flags&32768)===0){if(a=Tb(a,t,Xe),a!==null){ue=a;return}}else{if(a=Ub(a,t),a!==null){a.flags&=32767,ue=a;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ye=6,ue=null;return}}if(t=t.sibling,t!==null){ue=t;return}ue=t=e}while(t!==null);ye===0&&(ye=5)}function Fa(e,t,a){var n=q,r=mt.transition;try{mt.transition=null,q=1,Vb(e,t,a,n)}finally{mt.transition=r,q=n}return null}function Vb(e,t,a,n){do qn();while(xa!==null);if((j&6)!==0)throw Error(I(327));a=e.finishedWork;var r=e.finishedLanes;if(a===null)return null;if(e.finishedWork=null,e.finishedLanes=0,a===e.current)throw Error(I(177));e.callbackNode=null,e.callbackPriority=0;var l=a.lanes|a.childLanes;if(I0(e,l),e===we&&(ue=we=null,Le=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||so||(so=!0,Dp(ko,function(){return qn(),null})),l=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||l){l=mt.transition,mt.transition=null;var o=q;q=1;var i=j;j|=4,Xd.current=null,jb(e,a),vp(a,e),mb(Ks),So=!!Zs,Ks=Zs=null,e.current=a,Ob(a,e,r),y0(),j=i,q=o,mt.transition=l}else e.current=a;if(so&&(so=!1,xa=e,Go=r),l=e.pendingLanes,l===0&&(Da=null),_0(a.stateNode,n),He(e,le()),t!==null)for(n=e.onRecoverableError,a=0;a<t.length;a++)r=t[a],n(r.value,{componentStack:r.stack,digest:r.digest});if(Bo)throw Bo=!1,e=fd,fd=null,e;return(Go&1)!==0&&e.tag!==0&&qn(),l=e.pendingLanes,(l&1)!==0?e===hd?$r++:($r=0,hd=e):$r=0,Ta(),null}function qn(){if(xa!==null){var e=lg(Go),t=mt.transition,a=q;try{if(mt.transition=null,q=16>e?16:e,xa===null)var n=!1;else{if(e=xa,xa=null,Go=0,(j&6)!==0)throw Error(I(331));var r=j;for(j|=4,N=e.current;N!==null;){var l=N,o=l.child;if((N.flags&16)!==0){var i=l.deletions;if(i!==null){for(var s=0;s<i.length;s++){var d=i[s];for(N=d;N!==null;){var m=N;switch(m.tag){case 0:case 11:case 15:Vr(8,m,l)}var u=m.child;if(u!==null)u.return=m,N=u;else for(;N!==null;){m=N;var f=m.sibling,h=m.return;if(hp(m),m===d){N=null;break}if(f!==null){f.return=h,N=f;break}N=h}}}var _=l.alternate;if(_!==null){var v=_.child;if(v!==null){_.child=null;do{var S=v.sibling;v.sibling=null,v=S}while(v!==null)}}N=l}}if((l.subtreeFlags&2064)!==0&&o!==null)o.return=l,N=o;else e:for(;N!==null;){if(l=N,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:Vr(9,l,l.return)}var p=l.sibling;if(p!==null){p.return=l.return,N=p;break e}N=l.return}}var c=e.current;for(N=c;N!==null;){o=N;var g=o.child;if((o.subtreeFlags&2064)!==0&&g!==null)g.return=o,N=g;else e:for(o=c;N!==null;){if(i=N,(i.flags&2048)!==0)try{switch(i.tag){case 0:case 11:case 15:Xo(9,i)}}catch(b){re(i,i.return,b)}if(i===o){N=null;break e}var y=i.sibling;if(y!==null){y.return=i.return,N=y;break e}N=i.return}}if(j=r,Ta(),Ot&&typeof Ot.onPostCommitFiberRoot=="function")try{Ot.onPostCommitFiberRoot(Vo,e)}catch{}n=!0}return n}finally{q=a,mt.transition=t}}return!1}function Rm(e,t,a){t=Kn(a,t),t=lp(e,t,1),e=La(e,t,1),t=Ge(),e!==null&&(cl(e,1,t),He(e,t))}function re(e,t,a){if(e.tag===3)Rm(e,e,a);else for(;t!==null;){if(t.tag===3){Rm(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Da===null||!Da.has(n))){e=Kn(a,e),e=op(t,e,1),t=La(t,e,1),e=Ge(),t!==null&&(cl(t,1,e),He(t,e));break}}t=t.return}}function Wb(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&a,we===e&&(Le&a)===a&&(ye===4||ye===3&&(Le&130023424)===Le&&500>le()-ec?$a(e,0):Jd|=a),He(e,t)}function Ip(e,t){t===0&&((e.mode&1)===0?t=1:(t=Zl,Zl<<=1,(Zl&130023424)===0&&(Zl=4194304)));var a=Ge();e=aa(e,t),e!==null&&(cl(e,t,a),He(e,a))}function $b(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Ip(e,a)}function Hb(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,r=e.memoizedState;r!==null&&(a=r.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(I(314))}n!==null&&n.delete(t),Ip(e,a)}var Lp;Lp=function(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps||We.current)Ve=!0;else{if((e.lanes&a)===0&&(t.flags&128)===0)return Ve=!1,Mb(e,t,a);Ve=(e.flags&131072)!==0}else Ve=!1,Y&&(t.flags&1048576)!==0&&Ng(t,Ro,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;ho(e,t),e=t.pendingProps;var r=Wn(t,Me.current);Fn(t,a),r=Hd(null,t,n,e,r,a);var l=Zd();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,$e(n)?(l=!0,Po(t)):l=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Fd(t),r.updater=Yo,t.stateNode=r,r._reactInternals=t,rd(t,n,e,a),t=id(null,t,n,!0,l,a)):(t.tag=0,Y&&l&&Td(t),Be(null,t,r,a),t=t.child),t;case 16:n=t.elementType;e:{switch(ho(e,t),e=t.pendingProps,r=n._init,n=r(n._payload),t.type=n,r=t.tag=Kb(n),e=kt(n,e),r){case 0:t=od(null,t,n,e,a);break e;case 1:t=xm(null,t,n,e,a);break e;case 11:t=_m(null,t,n,e,a);break e;case 14:t=wm(null,t,n,kt(n.type,e),a);break e}throw Error(I(306,n,""))}return t;case 0:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:kt(n,r),od(e,t,n,r,a);case 1:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:kt(n,r),xm(e,t,n,r,a);case 3:e:{if(cp(t),e===null)throw Error(I(387));n=t.pendingProps,l=t.memoizedState,r=l.element,Ag(e,t),To(t,n,null,a);var o=t.memoizedState;if(n=o.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){r=Kn(Error(I(423)),t),t=km(e,t,n,a,r);break e}else if(n!==r){r=Kn(Error(I(424)),t),t=km(e,t,n,a,r);break e}else for(Je=Ia(t.stateNode.containerInfo.firstChild),et=t,Y=!0,St=null,a=Tg(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if($n(),n===r){t=na(e,t,a);break e}Be(e,t,n,a)}t=t.child}return t;case 5:return jg(t),e===null&&td(t),n=t.type,r=t.pendingProps,l=e!==null?e.memoizedProps:null,o=r.children,Qs(n,r)?o=null:l!==null&&Qs(n,l)&&(t.flags|=32),dp(e,t),Be(e,t,o,a),t.child;case 6:return e===null&&td(t),null;case 13:return up(e,t,a);case 4:return qd(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Hn(t,null,n,a):Be(e,t,n,a),t.child;case 11:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:kt(n,r),_m(e,t,n,r,a);case 7:return Be(e,t,t.pendingProps,a),t.child;case 8:return Be(e,t,t.pendingProps.children,a),t.child;case 12:return Be(e,t,t.pendingProps.children,a),t.child;case 10:e:{if(n=t.type._context,r=t.pendingProps,l=t.memoizedProps,o=r.value,$(zo,n._currentValue),n._currentValue=o,l!==null)if(Dt(l.value,o)){if(l.children===r.children&&!We.current){t=na(e,t,a);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){o=l.child;for(var s=i.firstContext;s!==null;){if(s.context===n){if(l.tag===1){s=Jt(-1,a&-a),s.tag=2;var d=l.updateQueue;if(d!==null){d=d.shared;var m=d.pending;m===null?s.next=s:(s.next=m.next,m.next=s),d.pending=s}}l.lanes|=a,s=l.alternate,s!==null&&(s.lanes|=a),ad(l.return,a,t),i.lanes|=a;break}s=s.next}}else if(l.tag===10)o=l.type===t.type?null:l.child;else if(l.tag===18){if(o=l.return,o===null)throw Error(I(341));o.lanes|=a,i=o.alternate,i!==null&&(i.lanes|=a),ad(o,a,t),o=l.sibling}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===t){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}Be(e,t,r.children,a),t=t.child}return t;case 9:return r=t.type,n=t.pendingProps.children,Fn(t,a),r=gt(r),n=n(r),t.flags|=1,Be(e,t,n,a),t.child;case 14:return n=t.type,r=kt(n,t.pendingProps),r=kt(n.type,r),wm(e,t,n,r,a);case 15:return ip(e,t,t.type,t.pendingProps,a);case 17:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:kt(n,r),ho(e,t),t.tag=1,$e(n)?(e=!0,Po(t)):e=!1,Fn(t,a),rp(t,n,r),rd(t,n,r,a),id(null,t,n,!0,e,a);case 19:return mp(e,t,a);case 22:return sp(e,t,a)}throw Error(I(156,t.tag))};function Dp(e,t){return tg(e,t)}function Zb(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ut(e,t,a,n){return new Zb(e,t,a,n)}function rc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Kb(e){if(typeof e=="function")return rc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===kd)return 11;if(e===Cd)return 14}return 2}function Pa(e,t){var a=e.alternate;return a===null?(a=ut(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&14680064,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a}function vo(e,t,a,n,r,l){var o=2;if(n=e,typeof e=="function")rc(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Ln:return Ha(a.children,r,l,t);case xd:o=8,r|=8;break;case Ds:return e=ut(12,a,t,r|2),e.elementType=Ds,e.lanes=l,e;case Es:return e=ut(13,a,t,r),e.elementType=Es,e.lanes=l,e;case Ps:return e=ut(19,a,t,r),e.elementType=Ps,e.lanes=l,e;case jm:return ei(a,r,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Um:o=10;break e;case Am:o=9;break e;case kd:o=11;break e;case Cd:o=14;break e;case ya:o=16,n=null;break e}throw Error(I(130,e==null?e:typeof e,""))}return t=ut(o,a,t,r),t.elementType=e,t.type=n,t.lanes=l,t}function Ha(e,t,a,n){return e=ut(7,e,n,t),e.lanes=a,e}function ei(e,t,a,n){return e=ut(22,e,n,t),e.elementType=jm,e.lanes=a,e.stateNode={isHidden:!1},e}function Ss(e,t,a){return e=ut(6,e,null,t),e.lanes=a,e}function Is(e,t,a){return t=ut(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Qb(e,t,a,n,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ds(0),this.expirationTimes=ds(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ds(0),this.identifierPrefix=n,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function lc(e,t,a,n,r,l,o,i,s){return e=new Qb(e,t,a,i,s),t===1?(t=1,l===!0&&(t|=8)):t=0,l=ut(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:n,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Fd(l),e}function Yb(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:In,key:n==null?null:""+n,children:e,containerInfo:t,implementation:a}}function Ep(e){if(!e)return Ra;e=e._reactInternals;e:{if(en(e)!==e||e.tag!==1)throw Error(I(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if($e(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(I(171))}if(e.tag===1){var a=e.type;if($e(a))return Eg(e,a,t)}return t}function Pp(e,t,a,n,r,l,o,i,s){return e=lc(a,n,!0,e,r,l,o,i,s),e.context=Ep(null),a=e.current,n=Ge(),r=Ea(a),l=Jt(n,r),l.callback=t??null,La(a,l,r),e.current.lanes=r,cl(e,r,n),He(e,n),e}function ti(e,t,a,n){var r=t.current,l=Ge(),o=Ea(r);return a=Ep(a),t.context===null?t.context=a:t.pendingContext=a,t=Jt(l,o),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=La(r,t,o),e!==null&&(Lt(e,r,o,l),go(e,r,o)),o}function qo(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function zm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function oc(e,t){zm(e,t),(e=e.alternate)&&zm(e,t)}function Xb(){return null}var Np=typeof reportError=="function"?reportError:function(e){console.error(e)};function ic(e){this._internalRoot=e}ai.prototype.render=ic.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(I(409));ti(e,t,null,null)};ai.prototype.unmount=ic.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Xa(function(){ti(null,e,null,null)}),t[ta]=null}};function ai(e){this._internalRoot=e}ai.prototype.unstable_scheduleHydration=function(e){if(e){var t=sg();e={blockedOn:null,target:e,priority:t};for(var a=0;a<va.length&&t!==0&&t<va[a].priority;a++);va.splice(a,0,e),a===0&&cg(e)}};function sc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ni(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Mm(){}function Jb(e,t,a,n,r){if(r){if(typeof n=="function"){var l=n;n=function(){var d=qo(o);l.call(d)}}var o=Pp(t,n,e,0,null,!1,!1,"",Mm);return e._reactRootContainer=o,e[ta]=o.current,tl(e.nodeType===8?e.parentNode:e),Xa(),o}for(;r=e.lastChild;)e.removeChild(r);if(typeof n=="function"){var i=n;n=function(){var d=qo(s);i.call(d)}}var s=lc(e,0,!1,null,null,!1,!1,"",Mm);return e._reactRootContainer=s,e[ta]=s.current,tl(e.nodeType===8?e.parentNode:e),Xa(function(){ti(t,s,a,n)}),s}function ri(e,t,a,n,r){var l=a._reactRootContainer;if(l){var o=l;if(typeof r=="function"){var i=r;r=function(){var s=qo(o);i.call(s)}}ti(t,o,e,r)}else o=Jb(a,t,e,r,n);return qo(o)}og=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var a=Ur(t.pendingLanes);a!==0&&(Ld(t,a|1),He(t,le()),(j&6)===0&&(Qn=le()+500,Ta()))}break;case 13:Xa(function(){var n=aa(e,1);if(n!==null){var r=Ge();Lt(n,e,1,r)}}),oc(e,1)}};Dd=function(e){if(e.tag===13){var t=aa(e,134217728);if(t!==null){var a=Ge();Lt(t,e,134217728,a)}oc(e,134217728)}};ig=function(e){if(e.tag===13){var t=Ea(e),a=aa(e,t);if(a!==null){var n=Ge();Lt(a,e,t,n)}oc(e,t)}};sg=function(){return q};dg=function(e,t){var a=q;try{return q=e,t()}finally{q=a}};Bs=function(e,t,a){switch(t){case"input":if(zs(e,a),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var r=Zo(n);if(!r)throw Error(I(90));Bm(n),zs(n,r)}}}break;case"textarea":Fm(e,a);break;case"select":t=a.value,t!=null&&jn(e,!!a.multiple,t,!1)}};Km=tc;Qm=Xa;var e1={usingClientEntryPoint:!1,Events:[ml,Nn,Zo,Hm,Zm,tc]},Rr={findFiberByHostInstance:qa,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},t1={bundleType:Rr.bundleType,version:Rr.version,rendererPackageName:Rr.rendererPackageName,rendererConfig:Rr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ra.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Jm(e),e===null?null:e.stateNode},findFiberByHostInstance:Rr.findFiberByHostInstance||Xb,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(zr=__REACT_DEVTOOLS_GLOBAL_HOOK__,!zr.isDisabled&&zr.supportsFiber))try{Vo=zr.inject(t1),Ot=zr}catch{}var zr;nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=e1;nt.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!sc(t))throw Error(I(200));return Yb(e,t,null,a)};nt.createRoot=function(e,t){if(!sc(e))throw Error(I(299));var a=!1,n="",r=Np;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=lc(e,1,!1,null,null,a,!1,n,r),e[ta]=t.current,tl(e.nodeType===8?e.parentNode:e),new ic(t)};nt.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(I(188)):(e=Object.keys(e).join(","),Error(I(268,e)));return e=Jm(t),e=e===null?null:e.stateNode,e};nt.flushSync=function(e){return Xa(e)};nt.hydrate=function(e,t,a){if(!ni(t))throw Error(I(200));return ri(null,e,t,!0,a)};nt.hydrateRoot=function(e,t,a){if(!sc(e))throw Error(I(405));var n=a!=null&&a.hydratedSources||null,r=!1,l="",o=Np;if(a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onRecoverableError!==void 0&&(o=a.onRecoverableError)),t=Pp(t,null,e,1,a??null,r,!1,l,o),e[ta]=t.current,tl(e),n)for(e=0;e<n.length;e++)a=n[e],r=a._getVersion,r=r(a._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[a,r]:t.mutableSourceEagerHydrationData.push(a,r);return new ai(t)};nt.render=function(e,t,a){if(!ni(t))throw Error(I(200));return ri(null,e,t,!1,a)};nt.unmountComponentAtNode=function(e){if(!ni(e))throw Error(I(40));return e._reactRootContainer?(Xa(function(){ri(null,null,e,!1,function(){e._reactRootContainer=null,e[ta]=null})}),!0):!1};nt.unstable_batchedUpdates=tc;nt.unstable_renderSubtreeIntoContainer=function(e,t,a,n){if(!ni(a))throw Error(I(200));if(e==null||e._reactInternals===void 0)throw Error(I(38));return ri(e,t,a,!1,n)};nt.version="18.3.1-next-f1338f8080-20240426"});var dc=Zt((U4,Mp)=>{"use strict";function zp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zp)}catch(e){console.error(e)}}zp(),Mp.exports=Rp()});var Up=Zt(cc=>{"use strict";var Tp=dc();cc.createRoot=Tp.createRoot,cc.hydrateRoot=Tp.hydrateRoot;var A4});var eh=Zt(ki=>{"use strict";var g_=F(),p_=Symbol.for("react.element"),f_=Symbol.for("react.fragment"),h_=Object.prototype.hasOwnProperty,y_=g_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,b_={key:!0,ref:!0,__self:!0,__source:!0};function Jf(e,t,a){var n,r={},l=null,o=null;a!==void 0&&(l=""+a),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(o=t.ref);for(n in t)h_.call(t,n)&&!b_.hasOwnProperty(n)&&(r[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)r[n]===void 0&&(r[n]=t[n]);return{$$typeof:p_,type:e,key:l,ref:o,props:r,_owner:y_.current}}ki.Fragment=f_;ki.jsx=Jf;ki.jsxs=Jf});var z=Zt((Dw,th)=>{"use strict";th.exports=eh()});var ky=P(Up(),1);var bt=P(F(),1);var w=P(F()),on=P(dc());var oe=P(F());function jp(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return(0,oe.useMemo)(()=>n=>{t.forEach(r=>r(n))},t)}var pl=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function tn(e){let t=Object.prototype.toString.call(e);return t==="[object Window]"||t==="[object global]"}function li(e){return"nodeType"in e}function Te(e){var t,a;return e?tn(e)?e:li(e)&&(t=(a=e.ownerDocument)==null?void 0:a.defaultView)!=null?t:window:window}function oi(e){let{Document:t}=Te(e);return e instanceof t}function Jn(e){return tn(e)?!1:e instanceof Te(e).HTMLElement}function mc(e){return e instanceof Te(e).SVGElement}function an(e){return e?tn(e)?e.document:li(e)?oi(e)?e:Jn(e)||mc(e)?e.ownerDocument:document:document:document}var lt=pl?oe.useLayoutEffect:oe.useEffect;function fl(e){let t=(0,oe.useRef)(e);return lt(()=>{t.current=e}),(0,oe.useCallback)(function(){for(var a=arguments.length,n=new Array(a),r=0;r<a;r++)n[r]=arguments[r];return t.current==null?void 0:t.current(...n)},[])}function Op(){let e=(0,oe.useRef)(null),t=(0,oe.useCallback)((n,r)=>{e.current=setInterval(n,r)},[]),a=(0,oe.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[]);return[t,a]}function er(e,t){t===void 0&&(t=[e]);let a=(0,oe.useRef)(e);return lt(()=>{a.current!==e&&(a.current=e)},t),a}function tr(e,t){let a=(0,oe.useRef)();return(0,oe.useMemo)(()=>{let n=e(a.current);return a.current=n,n},[...t])}function hl(e){let t=fl(e),a=(0,oe.useRef)(null),n=(0,oe.useCallback)(r=>{r!==a.current&&t?.(r,a.current),a.current=r},[]);return[a,n]}function yl(e){let t=(0,oe.useRef)();return(0,oe.useEffect)(()=>{t.current=e},[e]),t.current}var uc={};function nn(e,t){return(0,oe.useMemo)(()=>{if(t)return t;let a=uc[e]==null?0:uc[e]+1;return uc[e]=a,e+"-"+a},[e,t])}function Bp(e){return function(t){for(var a=arguments.length,n=new Array(a>1?a-1:0),r=1;r<a;r++)n[r-1]=arguments[r];return n.reduce((l,o)=>{let i=Object.entries(o);for(let[s,d]of i){let m=l[s];m!=null&&(l[s]=m+e*d)}return l},{...t})}}var rn=Bp(1),ar=Bp(-1);function a1(e){return"clientX"in e&&"clientY"in e}function nr(e){if(!e)return!1;let{KeyboardEvent:t}=Te(e.target);return t&&e instanceof t}function n1(e){if(!e)return!1;let{TouchEvent:t}=Te(e.target);return t&&e instanceof t}function bl(e){if(n1(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:a}=e.touches[0];return{x:t,y:a}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:a}=e.changedTouches[0];return{x:t,y:a}}}return a1(e)?{x:e.clientX,y:e.clientY}:null}var rt=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:a}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(a?Math.round(a):0)+"px, 0)"}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:a}=e;return"scaleX("+t+") scaleY("+a+")"}},Transform:{toString(e){if(e)return[rt.Translate.toString(e),rt.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:a,easing:n}=e;return t+" "+a+"ms "+n}}}),Ap="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function Gp(e){return e.matches(Ap)?e:e.querySelector(Ap)}var ln=P(F()),r1={display:"none"};function Fp(e){let{id:t,value:a}=e;return ln.default.createElement("div",{id:t,style:r1},a)}function qp(e){let{id:t,announcement:a,ariaLiveType:n="assertive"}=e,r={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return ln.default.createElement("div",{id:t,style:r,role:"status","aria-live":n,"aria-atomic":!0},a)}function Vp(){let[e,t]=(0,ln.useState)("");return{announce:(0,ln.useCallback)(n=>{n!=null&&t(n)},[]),announcement:e}}var af=(0,w.createContext)(null);function _c(e){let t=(0,w.useContext)(af);(0,w.useEffect)(()=>{if(!t)throw new Error("useDndMonitor must be used within a children of <DndContext>");return t(e)},[e,t])}function l1(){let[e]=(0,w.useState)(()=>new Set),t=(0,w.useCallback)(n=>(e.add(n),()=>e.delete(n)),[e]);return[(0,w.useCallback)(n=>{let{type:r,event:l}=n;e.forEach(o=>{var i;return(i=o[r])==null?void 0:i.call(o,l)})},[e]),t]}var o1={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},i1={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:a}=e;return a?"Draggable item "+t.id+" was moved over droppable area "+a.id+".":"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:a}=e;return a?"Draggable item "+t.id+" was dropped over droppable area "+a.id:"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function s1(e){let{announcements:t=i1,container:a,hiddenTextDescribedById:n,screenReaderInstructions:r=o1}=e,{announce:l,announcement:o}=Vp(),i=nn("DndLiveRegion"),[s,d]=(0,w.useState)(!1);if((0,w.useEffect)(()=>{d(!0)},[]),_c((0,w.useMemo)(()=>({onDragStart(u){let{active:f}=u;l(t.onDragStart({active:f}))},onDragMove(u){let{active:f,over:h}=u;t.onDragMove&&l(t.onDragMove({active:f,over:h}))},onDragOver(u){let{active:f,over:h}=u;l(t.onDragOver({active:f,over:h}))},onDragEnd(u){let{active:f,over:h}=u;l(t.onDragEnd({active:f,over:h}))},onDragCancel(u){let{active:f,over:h}=u;l(t.onDragCancel({active:f,over:h}))}}),[l,t])),!s)return null;let m=w.default.createElement(w.default.Fragment,null,w.default.createElement(Fp,{id:n,value:r.draggable}),w.default.createElement(qp,{id:i,announcement:o}));return a?(0,on.createPortal)(m,a):m}var be;(function(e){e.DragStart="dragStart",e.DragMove="dragMove",e.DragEnd="dragEnd",e.DragCancel="dragCancel",e.DragOver="dragOver",e.RegisterDroppable="registerDroppable",e.SetDroppableDisabled="setDroppableDisabled",e.UnregisterDroppable="unregisterDroppable"})(be||(be={}));function si(){}function ci(e,t){return(0,w.useMemo)(()=>({sensor:e,options:t??{}}),[e,t])}function nf(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return(0,w.useMemo)(()=>[...t].filter(n=>n!=null),[...t])}var Et=Object.freeze({x:0,y:0});function d1(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function c1(e,t){let a=bl(e);if(!a)return"0 0";let n={x:(a.x-t.left)/t.width*100,y:(a.y-t.top)/t.height*100};return n.x+"% "+n.y+"%"}function u1(e,t){let{data:{value:a}}=e,{data:{value:n}}=t;return a-n}function m1(e,t){let{data:{value:a}}=e,{data:{value:n}}=t;return n-a}function g1(e){let{left:t,top:a,height:n,width:r}=e;return[{x:t,y:a},{x:t+r,y:a},{x:t,y:a+n},{x:t+r,y:a+n}]}function rf(e,t){if(!e||e.length===0)return null;let[a]=e;return t?a[t]:a}function p1(e,t){let a=Math.max(t.top,e.top),n=Math.max(t.left,e.left),r=Math.min(t.left+t.width,e.left+e.width),l=Math.min(t.top+t.height,e.top+e.height),o=r-n,i=l-a;if(n<r&&a<l){let s=t.width*t.height,d=e.width*e.height,m=o*i,u=m/(s+d-m);return Number(u.toFixed(4))}return 0}var f1=e=>{let{collisionRect:t,droppableRects:a,droppableContainers:n}=e,r=[];for(let l of n){let{id:o}=l,i=a.get(o);if(i){let s=p1(i,t);s>0&&r.push({id:o,data:{droppableContainer:l,value:s}})}}return r.sort(m1)};function h1(e,t){let{top:a,left:n,bottom:r,right:l}=t;return a<=e.y&&e.y<=r&&n<=e.x&&e.x<=l}var lf=e=>{let{droppableContainers:t,droppableRects:a,pointerCoordinates:n}=e;if(!n)return[];let r=[];for(let l of t){let{id:o}=l,i=a.get(o);if(i&&h1(n,i)){let d=g1(i).reduce((u,f)=>u+d1(n,f),0),m=Number((d/4).toFixed(4));r.push({id:o,data:{droppableContainer:l,value:m}})}}return r.sort(u1)};function y1(e,t,a){return{...e,scaleX:t&&a?t.width/a.width:1,scaleY:t&&a?t.height/a.height:1}}function of(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:Et}function b1(e){return function(a){for(var n=arguments.length,r=new Array(n>1?n-1:0),l=1;l<n;l++)r[l-1]=arguments[l];return r.reduce((o,i)=>({...o,top:o.top+e*i.y,bottom:o.bottom+e*i.y,left:o.left+e*i.x,right:o.right+e*i.x}),{...a})}}var v1=b1(1);function sf(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function _1(e,t,a){let n=sf(t);if(!n)return e;let{scaleX:r,scaleY:l,x:o,y:i}=n,s=e.left-o-(1-r)*parseFloat(a),d=e.top-i-(1-l)*parseFloat(a.slice(a.indexOf(" ")+1)),m=r?e.width/r:e.width,u=l?e.height/l:e.height;return{width:m,height:u,top:d,right:s+m,bottom:d+u,left:s}}var w1={ignoreTransform:!1};function un(e,t){t===void 0&&(t=w1);let a=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:d,transformOrigin:m}=Te(e).getComputedStyle(e);d&&(a=_1(a,d,m))}let{top:n,left:r,width:l,height:o,bottom:i,right:s}=a;return{top:n,left:r,width:l,height:o,bottom:i,right:s}}function Wp(e){return un(e,{ignoreTransform:!0})}function x1(e){let t=e.innerWidth,a=e.innerHeight;return{top:0,left:0,right:t,bottom:a,width:t,height:a}}function k1(e,t){return t===void 0&&(t=Te(e).getComputedStyle(e)),t.position==="fixed"}function C1(e,t){t===void 0&&(t=Te(e).getComputedStyle(e));let a=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(r=>{let l=t[r];return typeof l=="string"?a.test(l):!1})}function ui(e,t){let a=[];function n(r){if(t!=null&&a.length>=t||!r)return a;if(oi(r)&&r.scrollingElement!=null&&!a.includes(r.scrollingElement))return a.push(r.scrollingElement),a;if(!Jn(r)||mc(r)||a.includes(r))return a;let l=Te(e).getComputedStyle(r);return r!==e&&C1(r,l)&&a.push(r),k1(r,l)?a:n(r.parentNode)}return e?n(e):a}function df(e){let[t]=ui(e,1);return t??null}function gc(e){return!pl||!e?null:tn(e)?e:li(e)?oi(e)||e===an(e).scrollingElement?window:Jn(e)?e:null:null}function cf(e){return tn(e)?e.scrollX:e.scrollLeft}function uf(e){return tn(e)?e.scrollY:e.scrollTop}function hc(e){return{x:cf(e),y:uf(e)}}var xe;(function(e){e[e.Forward=1]="Forward",e[e.Backward=-1]="Backward"})(xe||(xe={}));function mf(e){return!pl||!e?!1:e===document.scrollingElement}function gf(e){let t={x:0,y:0},a=mf(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},n={x:e.scrollWidth-a.width,y:e.scrollHeight-a.height},r=e.scrollTop<=t.y,l=e.scrollLeft<=t.x,o=e.scrollTop>=n.y,i=e.scrollLeft>=n.x;return{isTop:r,isLeft:l,isBottom:o,isRight:i,maxScroll:n,minScroll:t}}var S1={x:.2,y:.2};function I1(e,t,a,n,r){let{top:l,left:o,right:i,bottom:s}=a;n===void 0&&(n=10),r===void 0&&(r=S1);let{isTop:d,isBottom:m,isLeft:u,isRight:f}=gf(e),h={x:0,y:0},_={x:0,y:0},v={height:t.height*r.y,width:t.width*r.x};return!d&&l<=t.top+v.height?(h.y=xe.Backward,_.y=n*Math.abs((t.top+v.height-l)/v.height)):!m&&s>=t.bottom-v.height&&(h.y=xe.Forward,_.y=n*Math.abs((t.bottom-v.height-s)/v.height)),!f&&i>=t.right-v.width?(h.x=xe.Forward,_.x=n*Math.abs((t.right-v.width-i)/v.width)):!u&&o<=t.left+v.width&&(h.x=xe.Backward,_.x=n*Math.abs((t.left+v.width-o)/v.width)),{direction:h,speed:_}}function L1(e){if(e===document.scrollingElement){let{innerWidth:l,innerHeight:o}=window;return{top:0,left:0,right:l,bottom:o,width:l,height:o}}let{top:t,left:a,right:n,bottom:r}=e.getBoundingClientRect();return{top:t,left:a,right:n,bottom:r,width:e.clientWidth,height:e.clientHeight}}function pf(e){return e.reduce((t,a)=>rn(t,hc(a)),Et)}function D1(e){return e.reduce((t,a)=>t+cf(a),0)}function E1(e){return e.reduce((t,a)=>t+uf(a),0)}function ff(e,t){if(t===void 0&&(t=un),!e)return;let{top:a,left:n,bottom:r,right:l}=t(e);df(e)&&(r<=0||l<=0||a>=window.innerHeight||n>=window.innerWidth)&&e.scrollIntoView({block:"center",inline:"center"})}var P1=[["x",["left","right"],D1],["y",["top","bottom"],E1]],_l=class{constructor(t,a){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let n=ui(a),r=pf(n);this.rect={...t},this.width=t.width,this.height=t.height;for(let[l,o,i]of P1)for(let s of o)Object.defineProperty(this,s,{get:()=>{let d=i(n),m=r[l]-d;return this.rect[s]+m},enumerable:!0});Object.defineProperty(this,"rect",{enumerable:!1})}},sn=class{constructor(t){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(a=>{var n;return(n=this.target)==null?void 0:n.removeEventListener(...a)})},this.target=t}add(t,a,n){var r;(r=this.target)==null||r.addEventListener(t,a,n),this.listeners.push([t,a,n])}};function N1(e){let{EventTarget:t}=Te(e);return e instanceof t?e:an(e)}function pc(e,t){let a=Math.abs(e.x),n=Math.abs(e.y);return typeof t=="number"?Math.sqrt(a**2+n**2)>t:"x"in t&&"y"in t?a>t.x&&n>t.y:"x"in t?a>t.x:"y"in t?n>t.y:!1}var ft;(function(e){e.Click="click",e.DragStart="dragstart",e.Keydown="keydown",e.ContextMenu="contextmenu",e.Resize="resize",e.SelectionChange="selectionchange",e.VisibilityChange="visibilitychange"})(ft||(ft={}));function $p(e){e.preventDefault()}function R1(e){e.stopPropagation()}var G;(function(e){e.Space="Space",e.Down="ArrowDown",e.Right="ArrowRight",e.Left="ArrowLeft",e.Up="ArrowUp",e.Esc="Escape",e.Enter="Enter",e.Tab="Tab"})(G||(G={}));var hf={start:[G.Space,G.Enter],cancel:[G.Esc],end:[G.Space,G.Enter,G.Tab]},z1=(e,t)=>{let{currentCoordinates:a}=t;switch(e.code){case G.Right:return{...a,x:a.x+25};case G.Left:return{...a,x:a.x-25};case G.Down:return{...a,y:a.y+25};case G.Up:return{...a,y:a.y-25}}},rr=class{constructor(t){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=t;let{event:{target:a}}=t;this.props=t,this.listeners=new sn(an(a)),this.windowListeners=new sn(Te(a)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(ft.Resize,this.handleCancel),this.windowListeners.add(ft.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(ft.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:t,onStart:a}=this.props,n=t.node.current;n&&ff(n),a(Et)}handleKeyDown(t){if(nr(t)){let{active:a,context:n,options:r}=this.props,{keyboardCodes:l=hf,coordinateGetter:o=z1,scrollBehavior:i="smooth"}=r,{code:s}=t;if(l.end.includes(s)){this.handleEnd(t);return}if(l.cancel.includes(s)){this.handleCancel(t);return}let{collisionRect:d}=n.current,m=d?{x:d.left,y:d.top}:Et;this.referenceCoordinates||(this.referenceCoordinates=m);let u=o(t,{active:a,context:n.current,currentCoordinates:m});if(u){let f=ar(u,m),h={x:0,y:0},{scrollableAncestors:_}=n.current;for(let v of _){let S=t.code,{isTop:p,isRight:c,isLeft:g,isBottom:y,maxScroll:b,minScroll:x}=gf(v),k=L1(v),C={x:Math.min(S===G.Right?k.right-k.width/2:k.right,Math.max(S===G.Right?k.left:k.left+k.width/2,u.x)),y:Math.min(S===G.Down?k.bottom-k.height/2:k.bottom,Math.max(S===G.Down?k.top:k.top+k.height/2,u.y))},L=S===G.Right&&!c||S===G.Left&&!g,D=S===G.Down&&!y||S===G.Up&&!p;if(L&&C.x!==u.x){let E=v.scrollLeft+f.x,T=S===G.Right&&E<=b.x||S===G.Left&&E>=x.x;if(T&&!f.y){v.scrollTo({left:E,behavior:i});return}T?h.x=v.scrollLeft-E:h.x=S===G.Right?v.scrollLeft-b.x:v.scrollLeft-x.x,h.x&&v.scrollBy({left:-h.x,behavior:i});break}else if(D&&C.y!==u.y){let E=v.scrollTop+f.y,T=S===G.Down&&E<=b.y||S===G.Up&&E>=x.y;if(T&&!f.x){v.scrollTo({top:E,behavior:i});return}T?h.y=v.scrollTop-E:h.y=S===G.Down?v.scrollTop-b.y:v.scrollTop-x.y,h.y&&v.scrollBy({top:-h.y,behavior:i});break}}this.handleMove(t,rn(ar(u,this.referenceCoordinates),h))}}}handleMove(t,a){let{onMove:n}=this.props;t.preventDefault(),n(a)}handleEnd(t){let{onEnd:a}=this.props;t.preventDefault(),this.detach(),a()}handleCancel(t){let{onCancel:a}=this.props;t.preventDefault(),this.detach(),a()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};rr.activators=[{eventName:"onKeyDown",handler:(e,t,a)=>{let{keyboardCodes:n=hf,onActivation:r}=t,{active:l}=a,{code:o}=e.nativeEvent;if(n.start.includes(o)){let i=l.activatorNode.current;return i&&e.target!==i?!1:(e.preventDefault(),r?.({event:e.nativeEvent}),!0)}return!1}}];function Hp(e){return!!(e&&"distance"in e)}function Zp(e){return!!(e&&"delay"in e)}var wl=class{constructor(t,a,n){var r;n===void 0&&(n=N1(t.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=t,this.events=a;let{event:l}=t,{target:o}=l;this.props=t,this.events=a,this.document=an(o),this.documentListeners=new sn(this.document),this.listeners=new sn(n),this.windowListeners=new sn(Te(o)),this.initialCoordinates=(r=bl(l))!=null?r:Et,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:t,props:{options:{activationConstraint:a,bypassActivationConstraint:n}}}=this;if(this.listeners.add(t.move.name,this.handleMove,{passive:!1}),this.listeners.add(t.end.name,this.handleEnd),t.cancel&&this.listeners.add(t.cancel.name,this.handleCancel),this.windowListeners.add(ft.Resize,this.handleCancel),this.windowListeners.add(ft.DragStart,$p),this.windowListeners.add(ft.VisibilityChange,this.handleCancel),this.windowListeners.add(ft.ContextMenu,$p),this.documentListeners.add(ft.Keydown,this.handleKeydown),a){if(n!=null&&n({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(Zp(a)){this.timeoutId=setTimeout(this.handleStart,a.delay),this.handlePending(a);return}if(Hp(a)){this.handlePending(a);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(t,a){let{active:n,onPending:r}=this.props;r(n,t,this.initialCoordinates,a)}handleStart(){let{initialCoordinates:t}=this,{onStart:a}=this.props;t&&(this.activated=!0,this.documentListeners.add(ft.Click,R1,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(ft.SelectionChange,this.removeTextSelection),a(t))}handleMove(t){var a;let{activated:n,initialCoordinates:r,props:l}=this,{onMove:o,options:{activationConstraint:i}}=l;if(!r)return;let s=(a=bl(t))!=null?a:Et,d=ar(r,s);if(!n&&i){if(Hp(i)){if(i.tolerance!=null&&pc(d,i.tolerance))return this.handleCancel();if(pc(d,i.distance))return this.handleStart()}if(Zp(i)&&pc(d,i.tolerance))return this.handleCancel();this.handlePending(i,d);return}t.cancelable&&t.preventDefault(),o(s)}handleEnd(){let{onAbort:t,onEnd:a}=this.props;this.detach(),this.activated||t(this.props.active),a()}handleCancel(){let{onAbort:t,onCancel:a}=this.props;this.detach(),this.activated||t(this.props.active),a()}handleKeydown(t){t.code===G.Esc&&this.handleCancel()}removeTextSelection(){var t;(t=this.document.getSelection())==null||t.removeAllRanges()}},M1={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}},cn=class extends wl{constructor(t){let{event:a}=t,n=an(a.target);super(t,M1,n)}};cn.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t;return!a.isPrimary||a.button!==0?!1:(n?.({event:a}),!0)}}];var T1={move:{name:"mousemove"},end:{name:"mouseup"}},yc;(function(e){e[e.RightClick=2]="RightClick"})(yc||(yc={}));var bc=class extends wl{constructor(t){super(t,T1,an(t.event.target))}};bc.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t;return a.button===yc.RightClick?!1:(n?.({event:a}),!0)}}];var fc={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}},lr=class extends wl{constructor(t){super(t,fc)}static setup(){return window.addEventListener(fc.move.name,t,{capture:!1,passive:!1}),function(){window.removeEventListener(fc.move.name,t)};function t(){}}};lr.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t,{touches:r}=a;return r.length>1?!1:(n?.({event:a}),!0)}}];var vl;(function(e){e[e.Pointer=0]="Pointer",e[e.DraggableRect=1]="DraggableRect"})(vl||(vl={}));var di;(function(e){e[e.TreeOrder=0]="TreeOrder",e[e.ReversedTreeOrder=1]="ReversedTreeOrder"})(di||(di={}));function U1(e){let{acceleration:t,activator:a=vl.Pointer,canScroll:n,draggingRect:r,enabled:l,interval:o=5,order:i=di.TreeOrder,pointerCoordinates:s,scrollableAncestors:d,scrollableAncestorRects:m,delta:u,threshold:f}=e,h=j1({delta:u,disabled:!l}),[_,v]=Op(),S=(0,w.useRef)({x:0,y:0}),p=(0,w.useRef)({x:0,y:0}),c=(0,w.useMemo)(()=>{switch(a){case vl.Pointer:return s?{top:s.y,bottom:s.y,left:s.x,right:s.x}:null;case vl.DraggableRect:return r}},[a,r,s]),g=(0,w.useRef)(null),y=(0,w.useCallback)(()=>{let x=g.current;if(!x)return;let k=S.current.x*p.current.x,C=S.current.y*p.current.y;x.scrollBy(k,C)},[]),b=(0,w.useMemo)(()=>i===di.TreeOrder?[...d].reverse():d,[i,d]);(0,w.useEffect)(()=>{if(!l||!d.length||!c){v();return}for(let x of b){if(n?.(x)===!1)continue;let k=d.indexOf(x),C=m[k];if(!C)continue;let{direction:L,speed:D}=I1(x,C,c,t,f);for(let E of["x","y"])h[E][L[E]]||(D[E]=0,L[E]=0);if(D.x>0||D.y>0){v(),g.current=x,_(y,o),S.current=D,p.current=L;return}}S.current={x:0,y:0},p.current={x:0,y:0},v()},[t,y,n,v,l,o,JSON.stringify(c),JSON.stringify(h),_,d,b,m,JSON.stringify(f)])}var A1={x:{[xe.Backward]:!1,[xe.Forward]:!1},y:{[xe.Backward]:!1,[xe.Forward]:!1}};function j1(e){let{delta:t,disabled:a}=e,n=yl(t);return tr(r=>{if(a||!n||!r)return A1;let l={x:Math.sign(t.x-n.x),y:Math.sign(t.y-n.y)};return{x:{[xe.Backward]:r.x[xe.Backward]||l.x===-1,[xe.Forward]:r.x[xe.Forward]||l.x===1},y:{[xe.Backward]:r.y[xe.Backward]||l.y===-1,[xe.Forward]:r.y[xe.Forward]||l.y===1}}},[a,t,n])}function O1(e,t){let a=t!=null?e.get(t):void 0,n=a?a.node.current:null;return tr(r=>{var l;return t==null?null:(l=n??r)!=null?l:null},[n,t])}function B1(e,t){return(0,w.useMemo)(()=>e.reduce((a,n)=>{let{sensor:r}=n,l=r.activators.map(o=>({eventName:o.eventName,handler:t(o.handler,n)}));return[...a,...l]},[]),[e,t])}var xl;(function(e){e[e.Always=0]="Always",e[e.BeforeDragging=1]="BeforeDragging",e[e.WhileDragging=2]="WhileDragging"})(xl||(xl={}));var vc;(function(e){e.Optimized="optimized"})(vc||(vc={}));var Kp=new Map;function G1(e,t){let{dragging:a,dependencies:n,config:r}=t,[l,o]=(0,w.useState)(null),{frequency:i,measure:s,strategy:d}=r,m=(0,w.useRef)(e),u=S(),f=er(u),h=(0,w.useCallback)(function(p){p===void 0&&(p=[]),!f.current&&o(c=>c===null?p:c.concat(p.filter(g=>!c.includes(g))))},[f]),_=(0,w.useRef)(null),v=tr(p=>{if(u&&!a)return Kp;if(!p||p===Kp||m.current!==e||l!=null){let c=new Map;for(let g of e){if(!g)continue;if(l&&l.length>0&&!l.includes(g.id)&&g.rect.current){c.set(g.id,g.rect.current);continue}let y=g.node.current,b=y?new _l(s(y),y):null;g.rect.current=b,b&&c.set(g.id,b)}return c}return p},[e,l,a,u,s]);return(0,w.useEffect)(()=>{m.current=e},[e]),(0,w.useEffect)(()=>{u||h()},[a,u]),(0,w.useEffect)(()=>{l&&l.length>0&&o(null)},[JSON.stringify(l)]),(0,w.useEffect)(()=>{u||typeof i!="number"||_.current!==null||(_.current=setTimeout(()=>{h(),_.current=null},i))},[i,u,h,...n]),{droppableRects:v,measureDroppableContainers:h,measuringScheduled:l!=null};function S(){switch(d){case xl.Always:return!1;case xl.BeforeDragging:return a;default:return!a}}}function wc(e,t){return tr(a=>e?a||(typeof t=="function"?t(e):e):null,[t,e])}function F1(e,t){return wc(e,t)}function q1(e){let{callback:t,disabled:a}=e,n=fl(t),r=(0,w.useMemo)(()=>{if(a||typeof window>"u"||typeof window.MutationObserver>"u")return;let{MutationObserver:l}=window;return new l(n)},[n,a]);return(0,w.useEffect)(()=>()=>r?.disconnect(),[r]),r}function mi(e){let{callback:t,disabled:a}=e,n=fl(t),r=(0,w.useMemo)(()=>{if(a||typeof window>"u"||typeof window.ResizeObserver>"u")return;let{ResizeObserver:l}=window;return new l(n)},[a]);return(0,w.useEffect)(()=>()=>r?.disconnect(),[r]),r}function V1(e){return new _l(un(e),e)}function Qp(e,t,a){t===void 0&&(t=V1);let[n,r]=(0,w.useState)(null);function l(){r(s=>{if(!e)return null;if(e.isConnected===!1){var d;return(d=s??a)!=null?d:null}let m=t(e);return JSON.stringify(s)===JSON.stringify(m)?s:m})}let o=q1({callback(s){if(e)for(let d of s){let{type:m,target:u}=d;if(m==="childList"&&u instanceof HTMLElement&&u.contains(e)){l();break}}}}),i=mi({callback:l});return lt(()=>{l(),e?(i?.observe(e),o?.observe(document.body,{childList:!0,subtree:!0})):(i?.disconnect(),o?.disconnect())},[e]),n}function W1(e){let t=wc(e);return of(e,t)}var Yp=[];function $1(e){let t=(0,w.useRef)(e),a=tr(n=>e?n&&n!==Yp&&e&&t.current&&e.parentNode===t.current.parentNode?n:ui(e):Yp,[e]);return(0,w.useEffect)(()=>{t.current=e},[e]),a}function H1(e){let[t,a]=(0,w.useState)(null),n=(0,w.useRef)(e),r=(0,w.useCallback)(l=>{let o=gc(l.target);o&&a(i=>i?(i.set(o,hc(o)),new Map(i)):null)},[]);return(0,w.useEffect)(()=>{let l=n.current;if(e!==l){o(l);let i=e.map(s=>{let d=gc(s);return d?(d.addEventListener("scroll",r,{passive:!0}),[d,hc(d)]):null}).filter(s=>s!=null);a(i.length?new Map(i):null),n.current=e}return()=>{o(e),o(l)};function o(i){i.forEach(s=>{let d=gc(s);d?.removeEventListener("scroll",r)})}},[r,e]),(0,w.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((l,o)=>rn(l,o),Et):pf(e):Et,[e,t])}function Xp(e,t){t===void 0&&(t=[]);let a=(0,w.useRef)(null);return(0,w.useEffect)(()=>{a.current=null},t),(0,w.useEffect)(()=>{let n=e!==Et;n&&!a.current&&(a.current=e),!n&&a.current&&(a.current=null)},[e]),a.current?ar(e,a.current):Et}function Z1(e){(0,w.useEffect)(()=>{if(!pl)return;let t=e.map(a=>{let{sensor:n}=a;return n.setup==null?void 0:n.setup()});return()=>{for(let a of t)a?.()}},e.map(t=>{let{sensor:a}=t;return a}))}function K1(e,t){return(0,w.useMemo)(()=>e.reduce((a,n)=>{let{eventName:r,handler:l}=n;return a[r]=o=>{l(o,t)},a},{}),[e,t])}function yf(e){return(0,w.useMemo)(()=>e?x1(e):null,[e])}var Jp=[];function Q1(e,t){t===void 0&&(t=un);let[a]=e,n=yf(a?Te(a):null),[r,l]=(0,w.useState)(Jp);function o(){l(()=>e.length?e.map(s=>mf(s)?n:new _l(t(s),s)):Jp)}let i=mi({callback:o});return lt(()=>{i?.disconnect(),o(),e.forEach(s=>i?.observe(s))},[e]),r}function bf(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return Jn(t)?t:e}function Y1(e){let{measure:t}=e,[a,n]=(0,w.useState)(null),r=(0,w.useCallback)(d=>{for(let{target:m}of d)if(Jn(m)){n(u=>{let f=t(m);return u?{...u,width:f.width,height:f.height}:f});break}},[t]),l=mi({callback:r}),o=(0,w.useCallback)(d=>{let m=bf(d);l?.disconnect(),m&&l?.observe(m),n(m?t(m):null)},[t,l]),[i,s]=hl(o);return(0,w.useMemo)(()=>({nodeRef:i,rect:a,setRef:s}),[a,i,s])}var X1=[{sensor:cn,options:{}},{sensor:rr,options:{}}],J1={current:{}},ii={draggable:{measure:Wp},droppable:{measure:Wp,strategy:xl.WhileDragging,frequency:vc.Optimized},dragOverlay:{measure:un}},dn=class extends Map{get(t){var a;return t!=null&&(a=super.get(t))!=null?a:void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(t=>{let{disabled:a}=t;return!a})}getNodeFor(t){var a,n;return(a=(n=this.get(t))==null?void 0:n.node.current)!=null?a:void 0}},ev={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new dn,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:si},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:ii,measureDroppableContainers:si,windowRect:null,measuringScheduled:!1},vf={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:si,draggableNodes:new Map,over:null,measureDroppableContainers:si},kl=(0,w.createContext)(vf),_f=(0,w.createContext)(ev);function tv(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new dn}}}function av(e,t){switch(t.type){case be.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case be.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case be.DragEnd:case be.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case be.RegisterDroppable:{let{element:a}=t,{id:n}=a,r=new dn(e.droppable.containers);return r.set(n,a),{...e,droppable:{...e.droppable,containers:r}}}case be.SetDroppableDisabled:{let{id:a,key:n,disabled:r}=t,l=e.droppable.containers.get(a);if(!l||n!==l.key)return e;let o=new dn(e.droppable.containers);return o.set(a,{...l,disabled:r}),{...e,droppable:{...e.droppable,containers:o}}}case be.UnregisterDroppable:{let{id:a,key:n}=t,r=e.droppable.containers.get(a);if(!r||n!==r.key)return e;let l=new dn(e.droppable.containers);return l.delete(a),{...e,droppable:{...e.droppable,containers:l}}}default:return e}}function nv(e){let{disabled:t}=e,{active:a,activatorEvent:n,draggableNodes:r}=(0,w.useContext)(kl),l=yl(n),o=yl(a?.id);return(0,w.useEffect)(()=>{if(!t&&!n&&l&&o!=null){if(!nr(l)||document.activeElement===l.target)return;let i=r.get(o);if(!i)return;let{activatorNode:s,node:d}=i;if(!s.current&&!d.current)return;requestAnimationFrame(()=>{for(let m of[s.current,d.current]){if(!m)continue;let u=Gp(m);if(u){u.focus();break}}})}},[n,t,r,o,l]),null}function wf(e,t){let{transform:a,...n}=t;return e!=null&&e.length?e.reduce((r,l)=>l({transform:r,...n}),a):a}function rv(e){return(0,w.useMemo)(()=>({draggable:{...ii.draggable,...e?.draggable},droppable:{...ii.droppable,...e?.droppable},dragOverlay:{...ii.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function lv(e){let{activeNode:t,measure:a,initialRect:n,config:r=!0}=e,l=(0,w.useRef)(!1),{x:o,y:i}=typeof r=="boolean"?{x:r,y:r}:r;lt(()=>{if(!o&&!i||!t){l.current=!1;return}if(l.current||!n)return;let d=t?.node.current;if(!d||d.isConnected===!1)return;let m=a(d),u=of(m,n);if(o||(u.x=0),i||(u.y=0),l.current=!0,Math.abs(u.x)>0||Math.abs(u.y)>0){let f=df(d);f&&f.scrollBy({top:u.y,left:u.x})}},[t,o,i,n,a])}var gi=(0,w.createContext)({...Et,scaleX:1,scaleY:1}),Ua;(function(e){e[e.Uninitialized=0]="Uninitialized",e[e.Initializing=1]="Initializing",e[e.Initialized=2]="Initialized"})(Ua||(Ua={}));var xf=(0,w.memo)(function(t){var a,n,r,l;let{id:o,accessibility:i,autoScroll:s=!0,children:d,sensors:m=X1,collisionDetection:u=f1,measuring:f,modifiers:h,..._}=t,v=(0,w.useReducer)(av,void 0,tv),[S,p]=v,[c,g]=l1(),[y,b]=(0,w.useState)(Ua.Uninitialized),x=y===Ua.Initialized,{draggable:{active:k,nodes:C,translate:L},droppable:{containers:D}}=S,E=k!=null?C.get(k):null,T=(0,w.useRef)({initial:null,translated:null}),U=(0,w.useMemo)(()=>{var Ee;return k!=null?{id:k,data:(Ee=E?.data)!=null?Ee:J1,rect:T}:null},[k,E]),ve=(0,w.useRef)(null),[ke,sa]=(0,w.useState)(null),[ce,Vt]=(0,w.useState)(null),je=er(_,Object.values(_)),H=nn("DndDescribedBy",o),vt=(0,w.useMemo)(()=>D.getEnabled(),[D]),fe=rv(f),{droppableRects:_t,measureDroppableContainers:J,measuringScheduled:Z}=G1(vt,{dragging:x,dependencies:[L.x,L.y],config:fe.droppable}),Ce=O1(C,k),zl=(0,w.useMemo)(()=>ce?bl(ce):null,[ce]),da=Ry(),Wt=F1(Ce,fe.draggable.measure);lv({activeNode:k!=null?C.get(k):null,config:da.layoutShiftCompensation,initialRect:Wt,measure:fe.draggable.measure});let V=Qp(Ce,fe.draggable.measure,Wt),yr=Qp(Ce?Ce.parentElement:null),Rt=(0,w.useRef)({activatorEvent:null,active:null,activeNode:Ce,collisionRect:null,collisions:null,droppableRects:_t,draggableNodes:C,draggingNode:null,draggingNodeRect:null,droppableContainers:D,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),yn=D.getNodeFor((a=Rt.current.over)==null?void 0:a.id),$t=Y1({measure:fe.dragOverlay.measure}),bn=(n=$t.nodeRef.current)!=null?n:Ce,vn=x?(r=$t.rect)!=null?r:V:null,Kc=!!($t.nodeRef.current&&$t.rect),Qc=W1(Kc?null:V),Fi=yf(bn?Te(bn):null),ca=$1(x?yn??Ce:null),Ml=Q1(ca),Tl=wf(h,{transform:{x:L.x-Qc.x,y:L.y-Qc.y,scaleX:1,scaleY:1},activatorEvent:ce,active:U,activeNodeRect:V,containerNodeRect:yr,draggingNodeRect:vn,over:Rt.current.over,overlayNodeRect:$t.rect,scrollableAncestors:ca,scrollableAncestorRects:Ml,windowRect:Fi}),Yc=zl?rn(zl,L):null,Xc=H1(ca),Sy=Xp(Xc),Iy=Xp(Xc,[V]),_n=rn(Tl,Sy),wn=vn?v1(vn,Tl):null,br=U&&wn?u({active:U,collisionRect:wn,droppableRects:_t,droppableContainers:vt,pointerCoordinates:Yc}):null,Jc=rf(br,"id"),[ua,eu]=(0,w.useState)(null),Ly=Kc?Tl:rn(Tl,Iy),Dy=y1(Ly,(l=ua?.rect)!=null?l:null,V),qi=(0,w.useRef)(null),tu=(0,w.useCallback)((Ee,Ke)=>{let{sensor:Qe,options:ma}=Ke;if(ve.current==null)return;let it=C.get(ve.current);if(!it)return;let Ye=Ee.nativeEvent,zt=new Qe({active:ve.current,activeNode:it,event:Ye,options:ma,context:Rt,onAbort(Se){if(!C.get(Se))return;let{onDragAbort:Mt}=je.current,Ht={id:Se};Mt?.(Ht),c({type:"onDragAbort",event:Ht})},onPending(Se,ga,Mt,Ht){if(!C.get(Se))return;let{onDragPending:_r}=je.current,pa={id:Se,constraint:ga,initialCoordinates:Mt,offset:Ht};_r?.(pa),c({type:"onDragPending",event:pa})},onStart(Se){let ga=ve.current;if(ga==null)return;let Mt=C.get(ga);if(!Mt)return;let{onDragStart:Ht}=je.current,vr={activatorEvent:Ye,active:{id:ga,data:Mt.data,rect:T}};(0,on.unstable_batchedUpdates)(()=>{Ht?.(vr),b(Ua.Initializing),p({type:be.DragStart,initialCoordinates:Se,active:ga}),c({type:"onDragStart",event:vr}),sa(qi.current),Vt(Ye)})},onMove(Se){p({type:be.DragMove,coordinates:Se})},onEnd:xn(be.DragEnd),onCancel:xn(be.DragCancel)});qi.current=zt;function xn(Se){return async function(){let{active:Mt,collisions:Ht,over:vr,scrollAdjustedTranslate:_r}=Rt.current,pa=null;if(Mt&&_r){let{cancelDrop:wr}=je.current;pa={activatorEvent:Ye,active:Mt,collisions:Ht,delta:_r,over:vr},Se===be.DragEnd&&typeof wr=="function"&&await Promise.resolve(wr(pa))&&(Se=be.DragCancel)}ve.current=null,(0,on.unstable_batchedUpdates)(()=>{p({type:Se}),b(Ua.Uninitialized),eu(null),sa(null),Vt(null),qi.current=null;let wr=Se===be.DragEnd?"onDragEnd":"onDragCancel";if(pa){let Vi=je.current[wr];Vi?.(pa),c({type:wr,event:pa})}})}}},[C]),Ey=(0,w.useCallback)((Ee,Ke)=>(Qe,ma)=>{let it=Qe.nativeEvent,Ye=C.get(ma);if(ve.current!==null||!Ye||it.dndKit||it.defaultPrevented)return;let zt={active:Ye};Ee(Qe,Ke.options,zt)===!0&&(it.dndKit={capturedBy:Ke.sensor},ve.current=ma,tu(Qe,Ke))},[C,tu]),au=B1(m,Ey);Z1(m),lt(()=>{V&&y===Ua.Initializing&&b(Ua.Initialized)},[V,y]),(0,w.useEffect)(()=>{let{onDragMove:Ee}=je.current,{active:Ke,activatorEvent:Qe,collisions:ma,over:it}=Rt.current;if(!Ke||!Qe)return;let Ye={active:Ke,activatorEvent:Qe,collisions:ma,delta:{x:_n.x,y:_n.y},over:it};(0,on.unstable_batchedUpdates)(()=>{Ee?.(Ye),c({type:"onDragMove",event:Ye})})},[_n.x,_n.y]),(0,w.useEffect)(()=>{let{active:Ee,activatorEvent:Ke,collisions:Qe,droppableContainers:ma,scrollAdjustedTranslate:it}=Rt.current;if(!Ee||ve.current==null||!Ke||!it)return;let{onDragOver:Ye}=je.current,zt=ma.get(Jc),xn=zt&&zt.rect.current?{id:zt.id,rect:zt.rect.current,data:zt.data,disabled:zt.disabled}:null,Se={active:Ee,activatorEvent:Ke,collisions:Qe,delta:{x:it.x,y:it.y},over:xn};(0,on.unstable_batchedUpdates)(()=>{eu(xn),Ye?.(Se),c({type:"onDragOver",event:Se})})},[Jc]),lt(()=>{Rt.current={activatorEvent:ce,active:U,activeNode:Ce,collisionRect:wn,collisions:br,droppableRects:_t,draggableNodes:C,draggingNode:bn,draggingNodeRect:vn,droppableContainers:D,over:ua,scrollableAncestors:ca,scrollAdjustedTranslate:_n},T.current={initial:vn,translated:wn}},[U,Ce,br,wn,C,bn,vn,_t,D,ua,ca,_n]),U1({...da,delta:L,draggingRect:wn,pointerCoordinates:Yc,scrollableAncestors:ca,scrollableAncestorRects:Ml});let Py=(0,w.useMemo)(()=>({active:U,activeNode:Ce,activeNodeRect:V,activatorEvent:ce,collisions:br,containerNodeRect:yr,dragOverlay:$t,draggableNodes:C,droppableContainers:D,droppableRects:_t,over:ua,measureDroppableContainers:J,scrollableAncestors:ca,scrollableAncestorRects:Ml,measuringConfiguration:fe,measuringScheduled:Z,windowRect:Fi}),[U,Ce,V,ce,br,yr,$t,C,D,_t,ua,J,ca,Ml,fe,Z,Fi]),Ny=(0,w.useMemo)(()=>({activatorEvent:ce,activators:au,active:U,activeNodeRect:V,ariaDescribedById:{draggable:H},dispatch:p,draggableNodes:C,over:ua,measureDroppableContainers:J}),[ce,au,U,V,p,H,C,ua,J]);return w.default.createElement(af.Provider,{value:g},w.default.createElement(kl.Provider,{value:Ny},w.default.createElement(_f.Provider,{value:Py},w.default.createElement(gi.Provider,{value:Dy},d)),w.default.createElement(nv,{disabled:i?.restoreFocus===!1})),w.default.createElement(s1,{...i,hiddenTextDescribedById:H}));function Ry(){let Ee=ke?.autoScrollEnabled===!1,Ke=typeof s=="object"?s.enabled===!1:s===!1,Qe=x&&!Ee&&!Ke;return typeof s=="object"?{...s,enabled:Qe}:{enabled:Qe}}}),ov=(0,w.createContext)(null),ef="button",iv="Draggable";function kf(e){let{id:t,data:a,disabled:n=!1,attributes:r}=e,l=nn(iv),{activators:o,activatorEvent:i,active:s,activeNodeRect:d,ariaDescribedById:m,draggableNodes:u,over:f}=(0,w.useContext)(kl),{role:h=ef,roleDescription:_="draggable",tabIndex:v=0}=r??{},S=s?.id===t,p=(0,w.useContext)(S?gi:ov),[c,g]=hl(),[y,b]=hl(),x=K1(o,t),k=er(a);lt(()=>(u.set(t,{id:t,key:l,node:c,activatorNode:y,data:k}),()=>{let L=u.get(t);L&&L.key===l&&u.delete(t)}),[u,t]);let C=(0,w.useMemo)(()=>({role:h,tabIndex:v,"aria-disabled":n,"aria-pressed":S&&h===ef?!0:void 0,"aria-roledescription":_,"aria-describedby":m.draggable}),[n,h,v,S,_,m.draggable]);return{active:s,activatorEvent:i,activeNodeRect:d,attributes:C,isDragging:S,listeners:n?void 0:x,node:c,over:f,setNodeRef:g,setActivatorNodeRef:b,transform:p}}function mn(){return(0,w.useContext)(_f)}var sv="Droppable",dv={timeout:25};function Cl(e){let{data:t,disabled:a=!1,id:n,resizeObserverConfig:r}=e,l=nn(sv),{active:o,dispatch:i,over:s,measureDroppableContainers:d}=(0,w.useContext)(kl),m=(0,w.useRef)({disabled:a}),u=(0,w.useRef)(!1),f=(0,w.useRef)(null),h=(0,w.useRef)(null),{disabled:_,updateMeasurementsFor:v,timeout:S}={...dv,...r},p=er(v??n),c=(0,w.useCallback)(()=>{if(!u.current){u.current=!0;return}h.current!=null&&clearTimeout(h.current),h.current=setTimeout(()=>{d(Array.isArray(p.current)?p.current:[p.current]),h.current=null},S)},[S]),g=mi({callback:c,disabled:_||!o}),y=(0,w.useCallback)((C,L)=>{g&&(L&&(g.unobserve(L),u.current=!1),C&&g.observe(C))},[g]),[b,x]=hl(y),k=er(t);return(0,w.useEffect)(()=>{!g||!b.current||(g.disconnect(),u.current=!1,g.observe(b.current))},[b,g]),(0,w.useEffect)(()=>(i({type:be.RegisterDroppable,element:{id:n,key:l,disabled:a,node:b,rect:f,data:k}}),()=>i({type:be.UnregisterDroppable,key:l,id:n})),[n]),(0,w.useEffect)(()=>{a!==m.current.disabled&&(i({type:be.SetDroppableDisabled,id:n,key:l,disabled:a}),m.current.disabled=a)},[n,l,a,i]),{active:o,rect:f,isOver:s?.id===n,node:b,over:s,setNodeRef:x}}function cv(e){let{animation:t,children:a}=e,[n,r]=(0,w.useState)(null),[l,o]=(0,w.useState)(null),i=yl(a);return!a&&!n&&i&&r(i),lt(()=>{if(!l)return;let s=n?.key,d=n?.props.id;if(s==null||d==null){r(null);return}Promise.resolve(t(d,l)).then(()=>{r(null)})},[t,n,l]),w.default.createElement(w.default.Fragment,null,a,n?(0,w.cloneElement)(n,{ref:o}):null)}var uv={x:0,y:0,scaleX:1,scaleY:1};function mv(e){let{children:t}=e;return w.default.createElement(kl.Provider,{value:vf},w.default.createElement(gi.Provider,{value:uv},t))}var gv={position:"fixed",touchAction:"none"},pv=e=>nr(e)?"transform 250ms ease":void 0,fv=(0,w.forwardRef)((e,t)=>{let{as:a,activatorEvent:n,adjustScale:r,children:l,className:o,rect:i,style:s,transform:d,transition:m=pv}=e;if(!i)return null;let u=r?d:{...d,scaleX:1,scaleY:1},f={...gv,width:i.width,height:i.height,top:i.top,left:i.left,transform:rt.Transform.toString(u),transformOrigin:r&&n?c1(n,i):void 0,transition:typeof m=="function"?m(n):m,...s};return w.default.createElement(a,{className:o,style:f,ref:t},l)}),hv=e=>t=>{let{active:a,dragOverlay:n}=t,r={},{styles:l,className:o}=e;if(l!=null&&l.active)for(let[i,s]of Object.entries(l.active))s!==void 0&&(r[i]=a.node.style.getPropertyValue(i),a.node.style.setProperty(i,s));if(l!=null&&l.dragOverlay)for(let[i,s]of Object.entries(l.dragOverlay))s!==void 0&&n.node.style.setProperty(i,s);return o!=null&&o.active&&a.node.classList.add(o.active),o!=null&&o.dragOverlay&&n.node.classList.add(o.dragOverlay),function(){for(let[s,d]of Object.entries(r))a.node.style.setProperty(s,d);o!=null&&o.active&&a.node.classList.remove(o.active)}},yv=e=>{let{transform:{initial:t,final:a}}=e;return[{transform:rt.Transform.toString(t)},{transform:rt.Transform.toString(a)}]},bv={duration:250,easing:"ease",keyframes:yv,sideEffects:hv({styles:{active:{opacity:"0"}}})};function vv(e){let{config:t,draggableNodes:a,droppableContainers:n,measuringConfiguration:r}=e;return fl((l,o)=>{if(t===null)return;let i=a.get(l);if(!i)return;let s=i.node.current;if(!s)return;let d=bf(o);if(!d)return;let{transform:m}=Te(o).getComputedStyle(o),u=sf(m);if(!u)return;let f=typeof t=="function"?t:_v(t);return ff(s,r.draggable.measure),f({active:{id:l,data:i.data,node:s,rect:r.draggable.measure(s)},draggableNodes:a,dragOverlay:{node:o,rect:r.dragOverlay.measure(d)},droppableContainers:n,measuringConfiguration:r,transform:u})})}function _v(e){let{duration:t,easing:a,sideEffects:n,keyframes:r}={...bv,...e};return l=>{let{active:o,dragOverlay:i,transform:s,...d}=l;if(!t)return;let m={x:i.rect.left-o.rect.left,y:i.rect.top-o.rect.top},u={scaleX:s.scaleX!==1?o.rect.width*s.scaleX/i.rect.width:1,scaleY:s.scaleY!==1?o.rect.height*s.scaleY/i.rect.height:1},f={x:s.x-m.x,y:s.y-m.y,...u},h=r({...d,active:o,dragOverlay:i,transform:{initial:s,final:f}}),[_]=h,v=h[h.length-1];if(JSON.stringify(_)===JSON.stringify(v))return;let S=n?.({active:o,dragOverlay:i,...d}),p=i.node.animate(h,{duration:t,easing:a,fill:"forwards"});return new Promise(c=>{p.onfinish=()=>{S?.(),c()}})}}var tf=0;function wv(e){return(0,w.useMemo)(()=>{if(e!=null)return tf++,tf},[e])}var Cf=w.default.memo(e=>{let{adjustScale:t=!1,children:a,dropAnimation:n,style:r,transition:l,modifiers:o,wrapperElement:i="div",className:s,zIndex:d=999}=e,{activatorEvent:m,active:u,activeNodeRect:f,containerNodeRect:h,draggableNodes:_,droppableContainers:v,dragOverlay:S,over:p,measuringConfiguration:c,scrollableAncestors:g,scrollableAncestorRects:y,windowRect:b}=mn(),x=(0,w.useContext)(gi),k=wv(u?.id),C=wf(o,{activatorEvent:m,active:u,activeNodeRect:f,containerNodeRect:h,draggingNodeRect:S.rect,over:p,overlayNodeRect:S.rect,scrollableAncestors:g,scrollableAncestorRects:y,transform:x,windowRect:b}),L=wc(f),D=vv({config:n,draggableNodes:_,droppableContainers:v,measuringConfiguration:c}),E=L?S.setRef:void 0;return w.default.createElement(mv,null,w.default.createElement(cv,{animation:D},u&&k?w.default.createElement(fv,{key:k,id:u.id,ref:E,as:i,activatorEvent:m,adjustScale:t,className:s,transition:l,rect:L,style:{zIndex:d,...r},transform:C},a):null))});var Sf=e=>{let t=lf(e);if(t.length<2)return t;let a=r=>{let l=e.droppableRects.get(r);return l?l.width*l.height:1/0},n=r=>e.droppableRects.get(r)?.top??-1/0;return[...t].sort((r,l)=>{let o=a(r.id),i=a(l.id);return Math.abs(o-i)>Math.max(o,i)*.01?o-i:n(l.id)-n(r.id)})};var If=P(F(),1);function Lf(){let{active:e,measureDroppableContainers:t}=mn(),a=e!=null;return(0,If.useEffect)(()=>{if(!a)return;let n=0,r=()=>{n||(n=requestAnimationFrame(()=>{n=0,t([])}))};return window.addEventListener("scroll",r,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",r,{capture:!0}),n&&cancelAnimationFrame(n)}},[a,t]),null}var xv={delay:250,tolerance:8},kv={distance:4},Cv="button, input, select, textarea, a",[Df]=cn.activators,[Ef]=lr.activators,xc=class extends cn{static activators=[{eventName:Df.eventName,handler:(...t)=>{let[a]=t;return a.nativeEvent.pointerType==="touch"?!1:Df.handler(...t)}}]},kc=class extends lr{static activators=[{eventName:Ef.eventName,handler:(...t)=>{let a=t[0].nativeEvent.target;return a instanceof Element&&a.closest(Cv)?!1:Ef.handler(...t)}}]};function Pf(){return nf(ci(xc,{activationConstraint:kv}),ci(kc,{activationConstraint:xv}),ci(rr))}var ie=P(F());function hi(e,t,a){let n=e.slice();return n.splice(a<0?n.length+a:a,0,n.splice(t,1)[0]),n}function Sv(e,t){return e.reduce((a,n,r)=>{let l=t.get(n);return l&&(a[r]=l),a},Array(e.length))}function pi(e){return e!==null&&e>=0}function Iv(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let a=0;a<e.length;a++)if(e[a]!==t[a])return!1;return!0}function Lv(e){return typeof e=="boolean"?{draggable:e,droppable:e}:e}var Sl=e=>{let{rects:t,activeIndex:a,overIndex:n,index:r}=e,l=hi(t,n,a),o=t[r],i=l[r];return!i||!o?null:{x:i.left-o.left,y:i.top-o.top,scaleX:i.width/o.width,scaleY:i.height/o.height}};var fi={scaleX:1,scaleY:1},Nf=e=>{var t;let{activeIndex:a,activeNodeRect:n,index:r,rects:l,overIndex:o}=e,i=(t=l[a])!=null?t:n;if(!i)return null;if(r===a){let d=l[o];return d?{x:0,y:a<o?d.top+d.height-(i.top+i.height):d.top-i.top,...fi}:null}let s=Dv(l,r,a);return r>a&&r<=o?{x:0,y:-i.height-s,...fi}:r<a&&r>=o?{x:0,y:i.height+s,...fi}:{x:0,y:0,...fi}};function Dv(e,t,a){let n=e[t],r=e[t-1],l=e[t+1];return n?a<t?r?n.top-(r.top+r.height):l?l.top-(n.top+n.height):0:l?l.top-(n.top+n.height):r?n.top-(r.top+r.height):0:0}var Rf="Sortable",zf=ie.default.createContext({activeIndex:-1,containerId:Rf,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:Sl,disabled:{draggable:!1,droppable:!1}});function Mf(e){let{children:t,id:a,items:n,strategy:r=Sl,disabled:l=!1}=e,{active:o,dragOverlay:i,droppableRects:s,over:d,measureDroppableContainers:m}=mn(),u=nn(Rf,a),f=i.rect!==null,h=(0,ie.useMemo)(()=>n.map(x=>typeof x=="object"&&"id"in x?x.id:x),[n]),_=o!=null,v=o?h.indexOf(o.id):-1,S=d?h.indexOf(d.id):-1,p=(0,ie.useRef)(h),c=!Iv(h,p.current),g=S!==-1&&v===-1||c,y=Lv(l);lt(()=>{c&&_&&m(h)},[c,h,_,m]),(0,ie.useEffect)(()=>{p.current=h},[h]);let b=(0,ie.useMemo)(()=>({activeIndex:v,containerId:u,disabled:y,disableTransforms:g,items:h,overIndex:S,useDragOverlay:f,sortedRects:Sv(h,s),strategy:r}),[v,u,y.draggable,y.droppable,g,h,S,s,f,r]);return ie.default.createElement(zf.Provider,{value:b},t)}var Ev=e=>{let{id:t,items:a,activeIndex:n,overIndex:r}=e;return hi(a,n,r).indexOf(t)},Pv=e=>{let{containerId:t,isSorting:a,wasDragging:n,index:r,items:l,newIndex:o,previousItems:i,previousContainerId:s,transition:d}=e;return!d||!n||i!==l&&r===o?!1:a?!0:o!==r&&t===s},Nv={duration:200,easing:"ease"},Tf="transform",Rv=rt.Transition.toString({property:Tf,duration:0,easing:"linear"}),zv={roleDescription:"sortable"};function Mv(e){let{disabled:t,index:a,node:n,rect:r}=e,[l,o]=(0,ie.useState)(null),i=(0,ie.useRef)(a);return lt(()=>{if(!t&&a!==i.current&&n.current){let s=r.current;if(s){let d=un(n.current,{ignoreTransform:!0}),m={x:s.left-d.left,y:s.top-d.top,scaleX:s.width/d.width,scaleY:s.height/d.height};(m.x||m.y)&&o(m)}}a!==i.current&&(i.current=a)},[t,a,n,r]),(0,ie.useEffect)(()=>{l&&o(null)},[l]),l}function yi(e){let{animateLayoutChanges:t=Pv,attributes:a,disabled:n,data:r,getNewIndex:l=Ev,id:o,strategy:i,resizeObserverConfig:s,transition:d=Nv}=e,{items:m,containerId:u,activeIndex:f,disabled:h,disableTransforms:_,sortedRects:v,overIndex:S,useDragOverlay:p,strategy:c}=(0,ie.useContext)(zf),g=Tv(n,h),y=m.indexOf(o),b=(0,ie.useMemo)(()=>({sortable:{containerId:u,index:y,items:m},...r}),[u,r,y,m]),x=(0,ie.useMemo)(()=>m.slice(m.indexOf(o)),[m,o]),{rect:k,node:C,isOver:L,setNodeRef:D}=Cl({id:o,data:b,disabled:g.droppable,resizeObserverConfig:{updateMeasurementsFor:x,...s}}),{active:E,activatorEvent:T,activeNodeRect:U,attributes:ve,setNodeRef:ke,listeners:sa,isDragging:ce,over:Vt,setActivatorNodeRef:je,transform:H}=kf({id:o,data:b,attributes:{...zv,...a},disabled:g.draggable}),vt=jp(D,ke),fe=!!E,_t=fe&&!_&&pi(f)&&pi(S),J=!p&&ce,Z=J&&_t?H:null,zl=_t?Z??(i??c)({rects:v,activeNodeRect:U,activeIndex:f,overIndex:S,index:y}):null,da=pi(f)&&pi(S)?l({id:o,items:m,activeIndex:f,overIndex:S}):y,Wt=E?.id,V=(0,ie.useRef)({activeId:Wt,items:m,newIndex:da,containerId:u}),yr=m!==V.current.items,Rt=t({active:E,containerId:u,isDragging:ce,isSorting:fe,id:o,index:y,items:m,newIndex:V.current.newIndex,previousItems:V.current.items,previousContainerId:V.current.containerId,transition:d,wasDragging:V.current.activeId!=null}),yn=Mv({disabled:!Rt,index:y,node:C,rect:k});return(0,ie.useEffect)(()=>{fe&&V.current.newIndex!==da&&(V.current.newIndex=da),u!==V.current.containerId&&(V.current.containerId=u),m!==V.current.items&&(V.current.items=m)},[fe,da,u,m]),(0,ie.useEffect)(()=>{if(Wt===V.current.activeId)return;if(Wt&&!V.current.activeId){V.current.activeId=Wt;return}let bn=setTimeout(()=>{V.current.activeId=Wt},50);return()=>clearTimeout(bn)},[Wt]),{active:E,activeIndex:f,attributes:ve,data:b,rect:k,index:y,newIndex:da,items:m,isOver:L,isSorting:fe,isDragging:ce,listeners:sa,node:C,overIndex:S,over:Vt,setNodeRef:vt,setActivatorNodeRef:je,setDroppableNodeRef:D,setDraggableNodeRef:ke,transform:yn??zl,transition:$t()};function $t(){if(yn||yr&&V.current.newIndex===y)return Rv;if(!(J&&!nr(T)||!d)&&(fe||Rt))return rt.Transition.toString({...d,property:Tf})}}function Tv(e,t){var a,n;return typeof e=="boolean"?{draggable:e,droppable:!1}:{draggable:(a=e?.draggable)!=null?a:t.draggable,droppable:(n=e?.droppable)!=null?n:t.droppable}}var J4=[G.Down,G.Right,G.Up,G.Left];var gn=["comandante","comandanteParceiro","mainDeck","sideboard","maybeboard"];function or(e){return e==="comandante"||e==="comandanteParceiro"}function Aa(e){return new Set(["Plains","Island","Swamp","Mountain","Forest","Wastes"]).has(e.trim())}function Ue(e,t){return t==="pt"?e.pageNamePt??e.name:e.name}var ir=["Creature","Planeswalker","Instant","Sorcery","Artifact","Enchantment","Battle","Land","Other"],Uv=["W","U","B","R","G"],Av={W:"White",U:"Blue",B:"Black",R:"Red",G:"Green"},jf={Creature:"Criatura",Planeswalker:"Planeswalker",Instant:"M\xE1gica Instant\xE2nea",Sorcery:"Feiti\xE7o",Artifact:"Artefato",Enchantment:"Encantamento",Battle:"Batalha",Land:"Terreno",Other:"Outro"},vi={Creature:"Criaturas",Planeswalker:"Planeswalkers",Instant:"M\xE1gicas Instant\xE2neas",Sorcery:"Feiti\xE7os",Artifact:"Artefatos",Enchantment:"Encantamentos",Battle:"Batalhas",Land:"Terrenos",Other:"Outros"},_i={Colorless:"Incolor",White:"Branco",Blue:"Azul",Black:"Preto",Red:"Vermelho",Green:"Verde",Multicolor:"Multicolor"};function pn(e){if(!e)return"Other";for(let t of ir)if(e.includes(t))return t;return"Other"}function Uf(e){if(!e||e.length===0)return"0-colorless";if(e.length>1)return"9-multi";let t=Uv.indexOf(e[0]);return`1-${t===-1?9:t}`}function wi(e){return!e||e.length===0?"Colorless":e.length>1?"Multicolor":Av[e[0]]??"Colorless"}function Of(e){return pn(e.enrichment?.typeLine)}function la(e,t){return t==="color"?wi(e.enrichment?.colorIdentity):t==="cmc"?e.enrichment?.cmc!==void 0?String(e.enrichment.cmc):"?":Of(e)}function Af(e){return e.enrichment?.cmc??0}function jv(e,t){return Uf(e.enrichment?.colorIdentity).localeCompare(Uf(t.enrichment?.colorIdentity))}function Bf(e,t,a){let n=a==="pt"?"pt-BR":void 0;return Ue(e,a).localeCompare(Ue(t,a),n)}function Ov(e,t){return e.pageLowestPrice===void 0&&t.pageLowestPrice===void 0?0:e.pageLowestPrice===void 0?1:t.pageLowestPrice===void 0?-1:t.pageLowestPrice-e.pageLowestPrice}function Bv(e,t){switch(e){case"name":return(a,n)=>Bf(a,n,t);case"color":return jv;case"price":return Ov;case"cmc":return(a,n)=>Af(a)-Af(n)}}function Cc(e,t,a,n,r){let l=d=>d.customOrder?.axis===t&&d.customOrder?.groupKey===a,o=e.filter(l).sort((d,m)=>d.customOrder.rank-m.customOrder.rank),i=Bv(n,r),s=e.filter(d=>!l(d)).sort((d,m)=>i(d,m)||Bf(d,m,"en"));return[...o,...s]}function Gv(e,t,a){let n=new Map;for(let l of e){let o=Of(l),i=n.get(o)??[];i.push(l),n.set(o,i)}let r=[];for(let l of ir){let o=n.get(l);!o||o.length===0||r.push({type:l,cards:Cc(o,"type",l,t,a)})}return r}var Fv=["Colorless","White","Blue","Black","Red","Green","Multicolor"];function qv(e,t,a){let n=new Map;for(let l of e){let o=wi(l.enrichment?.colorIdentity),i=n.get(o)??[];i.push(l),n.set(o,i)}let r=[];for(let l of Fv){let o=n.get(l);!o||o.length===0||r.push({type:l,cards:Cc(o,"color",l,t,a)})}return r}var bi="unknown";function Vv(e,t,a){let n=new Map;for(let i of e){let s=i.enrichment?.cmc??bi,d=n.get(s)??[];d.push(i),n.set(s,d)}let r=[...n.keys()].filter(i=>typeof i=="number").sort((i,s)=>i-s),l=n.has(bi)?[...r,bi]:r,o=[];for(let i of l){let s=n.get(i);if(!s||s.length===0)continue;let d=i===bi?"?":String(i);o.push({type:d,cards:Cc(s,"cmc",d,t,a)})}return o}function Il(e,t="type",a="cmc",n="en"){return t==="color"?qv(e,a,n):t==="cmc"?Vv(e,a,n):Gv(e,a,n)}function Sc(e){let t={comandante:[],comandanteParceiro:[],mainDeck:[],sideboard:[],maybeboard:[]};for(let a of e)t[a.zone].push(a);return t}var Wv=new Set(gn);function $v(e){return typeof e=="string"&&Wv.has(e)}function Hv(e){let t=e.over?.id;return $v(t)?t:void 0}function Gf(e,t,a,n,r,l=!1){let o=e.active.id,i=Hv(e);if(i)return{kind:"move",cardId:o,toZone:i};let s=e.over?.id;if(s===void 0)return{kind:"noop"};let d=t.find(c=>c.id===o),m=t.find(c=>c.id===s);if(!d||!m||d.id===m.id)return{kind:"noop"};if(d.zone!==m.zone){let c=Zv(d,m,t,a,n,r,l);return{kind:"move",cardId:o,toZone:m.zone,...c&&{place:c}}}let u=la(d,a),f=la(m,a);if(u!==f)return{kind:"noop"};let h=t.filter(c=>c.zone===d.zone),_=Il(h,a,n,r).find(c=>c.type===u);if(!_)return{kind:"noop"};let v=_.cards.map(c=>c.id),S=v.indexOf(d.id),p=v.indexOf(m.id);return S===-1||p===-1?{kind:"noop"}:{kind:"reorder",groupingAxis:a,groupKey:u,orderedCardIds:hi(v,S,p)}}function Ff(e,t,a,n=!1){if(!e||!t||e.id===t.id)return{kind:"none"};if(e.zone!==t.zone)return!qf(t.zone)&&la(e,a)===la(t,a)?{kind:"move",toZone:t.zone,gap:{cardId:t.id,after:n}}:{kind:"move",toZone:t.zone};let r=la(t,a);return la(e,a)!==r?{kind:"blocked",zone:t.zone,groupKey:r}:{kind:"none"}}function qf(e){return e==="comandante"||e==="comandanteParceiro"}function Zv(e,t,a,n,r,l,o){if(qf(t.zone))return;let i=la(t,n);if(la(e,n)!==i)return;let s=Il(a.filter(u=>u.zone===t.zone),n,r,l).find(u=>u.type===i);if(!s)return;let d=s.cards.map(u=>u.id),m=d.indexOf(t.id);if(m!==-1)return d.splice(m+(o?1:0),0,e.id),{groupingAxis:n,groupKey:i,orderedCardIds:d}}function Ll(e,t,a){return!e||!t?!1:a?e.left+e.width/2>t.left+t.width/2:e.top+e.height/2>t.top+t.height/2}var Kv=500,Qv=new Set(["mainDeck","comandanteParceiro","sideboard"]);function Ic(e){return Qv.has(e.zone)&&!Aa(e.name)}function Vf(e,t=Kv){let a=0,n=[];for(let l of e)if(Ic(l)){if(l.pageLowestPrice===void 0){n.push(l);continue}a+=l.pageLowestPrice*l.quantity}let r=a>t;return{cap:t,total:a,isOverCap:r,overAmount:r?a-t:0,isComplete:n.length===0,cardsMissingPrice:n}}var Yv=new Set(["comandante","comandanteParceiro","mainDeck","sideboard"]);function Wf(e){let t=0,a=[];for(let n of e)if(Yv.has(n.zone)){if(n.pageLowestPrice===void 0){a.push(n);continue}t+=n.pageLowestPrice*n.quantity}return{total:t,isComplete:a.length===0,cardsMissingPrice:a}}var Xv=new Set(["mainDeck","comandanteParceiro"]);function Jv(e){return Xv.has(e.zone)}function $f(e,t=99){let a=0;for(let r of e)Jv(r)&&(a+=r.quantity);let n=a>t;return{cap:t,total:a,isOverCap:n,overAmount:n?a-t:0}}var e_=new Set(["comandante","comandanteParceiro","mainDeck"]);function Hf(e){let t=0;for(let a of e)e_.has(a.zone)&&(t+=a.quantity);return t}var Zf={asOf:"2026-07-27",source:"https://www.duelcommander.org/banlist/",bannedAsCompanion:["Lutri, the Spellchaser"],bannedAsCommander:["Ajani, Nacatl Pariah // Ajani, Nacatl Avenger","Arahbo, Roar of the World","Derevi, Empyrial Tactician","Dihada, Binder of Wills","Edgar Markov","Edric, Spymaster of Trest","Eris, Roar of the Storm","Ezio Auditore da Firenze","Geist of Saint Traft","Hogaak, Arisen Necropolis","Inalla, Archmage Ritualist","Krark, the Thumbless","Lumra, Bellow of the Woods","Minsc & Boo, Timeless Heroes","Old Stickfingers","Oloro, Ageless Ascetic","Omnath, Locus of Creation","Prime Speaker Vannifar","Raffine, Scheming Seer","Rograkh, Son of Rohgahh","Shorikai, Genesis Engine","Spider-Man 2099","Tamiyo, Inquisitive Student","The Fantasticar","Urza, Lord High Artificer","Vial Smasher the Fierce","Yuriko, the Tiger's Shadow"],bannedInDeck:["Ancestral Recall","Ancient Tomb","Back to Basics","Balance","Bazaar of Baghdad","Black Lotus","Blood Moon","Capture of Jingzhou","Cavern of Souls","Channel","Chrome Mox","Comet, Stellar Pup","Dark Ritual","Deadly Rollick","Deflecting Swat","Dig Through Time","Emrakul, the Aeons Torn","Entomb","Fastbond","Field of the Dead","Fierce Guardianship","Flawless Maneuver","Food Chain","Force of Will","Gaea's Cradle","Genesis Storm","Gifts Ungiven","Grim Monolith","Hermit Druid","Humility","Imperial Seal","Invert Polarity","Jeweled Lotus","Karakas","Library of Alexandria","Lion's Eye Diamond","Lotus Petal","Maddening Hex","Mana Crypt","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Emerald","Mox Jet","Mox Opal","Mox Pearl","Mox Ruby","Mox Sapphire","Mystical Tutor","Nadu, Winged Wisdom","Natural Order","Oath of Druids","Price of Progress","Protean Hulk","Ragavan, Nimble Pilferer","Rain of Filth","Reanimate","Scapeshift","Sensei's Divining Top","Serra's Sanctum","Sol Ring","Strip Mine","Temporal Manipulation","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Time Vault","Time Walk","Time Warp","Timetwister","Tinker","Tolarian Academy","Treasure Cruise","Underworld Breach","Uro, Titan of Nature's Wrath","Vampiric Tutor","Wasteland","White Plume Adventurer"],bannedForOffensiveContent:["Cleanse","Crusade","Imprison","Invoke Prejudice","Jihad","Pradesh Gypsies","Stone-Throwing Devils"]};var a_=new RegExp("[\u0300-\u036F]","g");function Lc(e){let a=e.normalize("NFD").replace(a_,"").replace(/\s+/g," ").trim();return(a.split(/\s*\/\/\s*/)[0]??a).trim()}var sr=Zf;function Dc(e){return new Set(e.map(t=>Lc(t).toLowerCase()))}var n_=Dc(sr.bannedAsCompanion),r_=Dc(sr.bannedAsCommander),l_=Dc([...sr.bannedInDeck,...sr.bannedForOffensiveContent]),Kf=sr.asOf,hw=sr.source;function Qf(e){let t=Lc(e).toLowerCase();return n_.has(t)?"banned-as-companion":l_.has(t)?"banned-in-deck":r_.has(t)?"banned-as-commander":"unrestricted"}var o_=new Set(["comandante","comandanteParceiro"]),i_=new Set(["legal","restricted"]);function s_(e,t){let a=e.enrichment,n=a.legalities?.[t];return n===void 0?t==="commander"?!a.legalInCommander:!1:!i_.has(n)}function d_(e,t){let a=new Set,n=!1;for(let r of e){if(r.enrichmentStatus==="pending"||r.enrichmentStatus==="unavailable"){n=!0;continue}r.enrichment&&s_(r,t)&&a.add(r.id)}return{status:n?"unknown":"ok",illegalCardIds:a}}function c_(e){let t=new Set;for(let a of e){let n=Qf(a.name),r=o_.has(a.zone);(n==="banned-in-deck"||n==="banned-as-companion"||n==="banned-as-commander"&&r)&&t.add(a.id)}return{status:"ok",illegalCardIds:t}}function Yf(e,t){switch(t.legality.kind){case"scryfall":return d_(e,t.legality.key);case"duel500-banlist":return c_(e);case"none":return{status:"unchecked",illegalCardIds:new Set}}}function Xf(e,t){return{...t.budgetCap!==void 0?{budget:Vf(e,t.budgetCap)}:{value:Wf(e)},...t.cardCountCap!==void 0?{cardCount:$f(e,t.cardCountCap)}:{deckCards:Hf(e)},legality:Yf(e,t)}}var uh=P(F(),1);var sh=P(F(),1);var Dl=P(F(),1),Cw=(0,Dl.createContext)(!0);var u_=new Set,m_=(0,Dl.createContext)(u_);function xi(e){return(0,Dl.useContext)(m_).has(e)}function dr(e){let t=e.pageImageUrl??e.enrichment?.imageUrl,a=!t&&(e.enrichmentStatus==="unavailable"||e.enrichmentStatus==="not-found");return{imageUrl:t,unresolved:a}}var ur=P(F(),1),cr=P(z(),1),v_="https://www.ligamagic.com.br/arquivos/img/mtg/symb",Ec=(0,ur.createContext)(v_);function fn({symbols:e,symbolGroups:t}){let a=(0,ur.useContext)(Ec),n=t??(e?[e]:[]);return n.length===0?null:(0,cr.jsx)("span",{className:"lmde-mana-cost",children:n.map((r,l)=>(0,cr.jsxs)(ur.Fragment,{children:[l>0&&(0,cr.jsx)("span",{className:"lmde-mana-cost__divider",children:"//"}),r.map((o,i)=>(0,cr.jsx)("img",{className:"lmde-mana-cost__icon",src:`${a}/${encodeURIComponent(o)}.svg`,alt:o},`${o}-${i}`))]},l))})}var Pc=P(F(),1),Nc=P(z(),1);function __(e){return e===void 0?"\u2014":`R$${e.toFixed(2).replace(".",",")}`}function Ci({card:e,name:t,overBudget:a,className:n,as:r="span",title:l,onPriceChange:o}){let[i,s]=(0,Pc.useState)(!1),[d,m]=(0,Pc.useState)(""),u=e.pageLowestPrice===void 0,f=`${n}${u?" lmde-card__price--unknown":""}${a?" lmde-card__price--over-budget":""}`;function h(){o&&(m(e.pageLowestPrice!==void 0?String(e.pageLowestPrice):""),s(!0))}function _(){let p=Number.parseFloat(d.replace(",","."));!Number.isNaN(p)&&p>=0&&o?.(e.id,p),s(!1)}function v(p){p.key==="Enter"?_():p.key==="Escape"&&s(!1)}return i?(0,Nc.jsx)("input",{type:"number",min:0,step:"0.01",className:"lmde-price-input",value:d,autoFocus:!0,onClick:p=>p.stopPropagation(),onPointerDown:p=>p.stopPropagation(),onChange:p=>m(p.target.value),onBlur:_,onKeyDown:v,"aria-label":`editar pre\xE7o de ${t}`}):(0,Nc.jsx)(r,{className:f,title:l,onClick:p=>{p.stopPropagation(),h()},onPointerDown:p=>p.stopPropagation(),children:__(e.pageLowestPrice)})}var mr=P(F(),1),Rc=P(z(),1),Si=1,Ii=99;function Li({card:e,name:t,onQuantityChange:a}){let[n,r]=(0,mr.useState)(String(e.quantity));(0,mr.useEffect)(()=>r(String(e.quantity)),[e.quantity]);let l=(0,mr.useRef)(!1);function o(){if(l.current){l.current=!1,r(String(e.quantity));return}let s=Number.parseInt(n,10);if(Number.isNaN(s)){r(String(e.quantity));return}let d=Math.min(Ii,Math.max(Si,s));r(String(d)),d!==e.quantity&&a?.(e.id,d)}function i(s){s.stopPropagation()}return a?(0,Rc.jsx)("input",{type:"text",inputMode:"numeric",className:"lmde-qty",value:n,size:2,maxLength:2,title:`Quantidade entre ${Si} e ${Ii}`,"aria-label":`quantidade de ${t}`,onPointerDown:i,onClick:i,onChange:s=>r(s.target.value.replace(/\D/g,"")),onBlur:o,onKeyDown:s=>{s.stopPropagation(),s.key==="Enter"?s.currentTarget.blur():s.key==="Escape"&&(l.current=!0,s.currentTarget.blur())}}):(0,Rc.jsx)("span",{className:"lmde-qty lmde-qty--static","aria-label":`quantidade de ${t}`,children:e.quantity})}var Pt=P(F(),1);function ah(e){return`https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(e.name).replace(/%20/g,"+")}`}function nh(e){return`https://scryfall.com/search?q=${encodeURIComponent(`!"${e.name}"`)}`}function w_(e){navigator.clipboard?.writeText(e)}function zc(e){window.open(e,"_blank","noopener,noreferrer")}function rh(e,t){let{nameLanguage:a="en",onMove:n,onRemove:r,onQuantityChange:l,copyText:o=w_,openPage:i=zc}=t,s=Ue(e,a);return{quantity:l!==void 0&&!or(e.zone)?[{label:"Aumentar quantidade",run:()=>l(e.id,e.quantity+1),disabled:e.quantity>=Ii},{label:"Diminuir quantidade",run:()=>l(e.id,e.quantity-1),disabled:e.quantity<=Si}]:[],move:gn.filter(m=>m!==e.zone).map(m=>({label:`Mover para ${Ze[m]}`,run:()=>n(e.id,m)})),links:[{label:"Copiar nome",run:()=>o(s)},{label:"Ver na LigaMagic",run:()=>i(ah(e))},{label:"Ver no Scryfall",run:()=>i(nh(e))}],remove:[{label:"Excluir",run:()=>r(e.id),danger:!0}]}}var Gt=P(z(),1),Di=8;function Ei({name:e,className:t,onOpen:a}){return(0,Gt.jsx)("button",{type:"button",className:t,"aria-label":`A\xE7\xF5es para ${e}`,"aria-haspopup":"menu",title:"A\xE7\xF5es da carta",onPointerDown:n=>n.stopPropagation(),onClick:n=>{n.stopPropagation();let r=n.currentTarget.getBoundingClientRect();a(r.left,r.bottom+4)},children:"\u22EE"})}var x_="button, input, select, textarea, a, label";function Pi(e){let t=e.target;if(!(t instanceof Element))return!1;let a=t.closest(x_);return a===null||!e.currentTarget.contains(a)}function Ni(e){if(e.clientX!==0||e.clientY!==0)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+16,y:t.top+t.height/2}}function lh({card:e,x:t,y:a,nameLanguage:n="en",onMove:r,onRemove:l,onQuantityChange:o,copyText:i,openPage:s,onClose:d}){let m=(0,Pt.useRef)(null),[u,f]=(0,Pt.useState)({left:t,top:a});(0,Pt.useLayoutEffect)(()=>{let c=m.current;if(!c)return;let g=c.getBoundingClientRect(),y=window.innerWidth-g.width-Di,b=window.innerHeight-g.height-Di;f({left:Math.max(Di,Math.min(t,y)),top:Math.max(Di,Math.min(a,b))})},[t,a]),(0,Pt.useEffect)(()=>{m.current?.querySelector("[role='menuitem']:not(:disabled)")?.focus()},[]),(0,Pt.useEffect)(()=>{function c(g){let y=m.current;y&&g.composedPath().includes(y)||d()}return window.addEventListener("pointerdown",c,!0),window.addEventListener("scroll",d,!0),window.addEventListener("resize",d),window.addEventListener("blur",d),()=>{window.removeEventListener("pointerdown",c,!0),window.removeEventListener("scroll",d,!0),window.removeEventListener("resize",d),window.removeEventListener("blur",d)}},[d]);function h(c){let g=Array.from(m.current?.querySelectorAll("[role='menuitem']:not(:disabled)")??[]),y=g.indexOf(c.target);c.key==="Escape"||c.key==="Tab"?(c.preventDefault(),d()):c.key==="ArrowDown"?(c.preventDefault(),g[(y+1)%g.length]?.focus()):c.key==="ArrowUp"?(c.preventDefault(),g[(y-1+g.length)%g.length]?.focus()):c.key==="Home"?(c.preventDefault(),g[0]?.focus()):c.key==="End"&&(c.preventDefault(),g[g.length-1]?.focus())}let _=Ue(e,n),v=rh(e,{nameLanguage:n,onMove:r,onRemove:l,onQuantityChange:o,copyText:i,openPage:s}),S=[v.quantity,v.move,v.links,v.remove].filter(c=>c.length>0);function p(c){c.run(),d()}return(0,Gt.jsxs)("div",{ref:m,className:"lmde-context-menu",role:"menu","aria-label":`A\xE7\xF5es para ${_}`,style:{left:u.left,top:u.top},onKeyDown:h,onContextMenu:c=>c.preventDefault(),children:[(0,Gt.jsx)("div",{className:"lmde-context-menu__title","aria-hidden":"true",children:_}),S.map((c,g)=>(0,Gt.jsxs)(Pt.Fragment,{children:[g>0&&(0,Gt.jsx)(C_,{}),c.map(y=>(0,Gt.jsx)(k_,{danger:y.danger,disabled:y.disabled,onClick:()=>p(y),children:y.label},y.label))]},g))]})}function k_({children:e,onClick:t,disabled:a,danger:n}){return(0,Gt.jsx)("button",{type:"button",role:"menuitem",className:`lmde-context-menu__item${n?" lmde-context-menu__item--danger":""}`,disabled:a,onClick:t,children:e})}function C_(){return(0,Gt.jsx)("div",{className:"lmde-context-menu__separator",role:"separator"})}var se=P(z(),1),oh="O LigaMagic n\xE3o reconheceu esta linha";function ih({card:e,illegal:t,overBudget:a,nameLanguage:n="en",onQuantityChange:r,onRemove:l,onPriceChange:o,onOpenMenu:i}){let s=Ue(e,n),d=Aa(e.name),m=xi(e.id);return(0,se.jsxs)(se.Fragment,{children:[(0,se.jsx)(Li,{card:e,name:s,onQuantityChange:or(e.zone)?void 0:r}),t&&(0,se.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),m&&(0,se.jsx)("span",{className:"lmde-card__flag",role:"img",title:oh,"aria-label":oh,children:"!"}),(0,se.jsx)("span",{className:"lmde-card__name",title:s,children:s}),e.enrichment?.faceManaCosts?(0,se.jsx)(fn,{symbolGroups:e.enrichment.faceManaCosts}):(0,se.jsx)(fn,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost}),!d&&(0,se.jsx)(Ci,{card:e,name:s,overBudget:a,className:"lmde-card__price",title:a?"Conta para o deck estar acima do limite de or\xE7amento":void 0,onPriceChange:o}),i&&(0,se.jsx)(Ei,{name:s,className:"lmde-card__menu",onOpen:i})]})}function S_({card:e,x:t,y:a,nameLanguage:n="en"}){let{imageUrl:r,unresolved:l}=dr(e),o=Ue(e,n);return(0,se.jsx)("div",{className:"lmde-hover-preview",style:{left:t,top:a},children:r?(0,se.jsx)("img",{src:r,alt:o,className:"lmde-tile__img"}):(0,se.jsx)("div",{className:`lmde-tile__placeholder${l?" lmde-tile__placeholder--unresolved":""}`,children:o})})}function Ri({card:e,illegal:t,overBudget:a,nameLanguage:n="en",onQuantityChange:r,onRemove:l,onPriceChange:o,className:i,onContextMenu:s,onTap:d,onHover:m,dragOverlay:u}){let[f,h]=(0,sh.useState)(null);if(u)return(0,se.jsx)("div",{className:`lmde-card${i?` ${i}`:""}`,children:(0,se.jsx)(ih,{card:e,illegal:t,overBudget:a,nameLanguage:n})});let{attributes:_,listeners:v,setNodeRef:S,isDragging:p,transform:c,transition:g}=yi({id:e.id,data:{card:e}}),y={transform:rt.Transform.toString(c),transition:g};return(0,se.jsxs)("div",{ref:S,className:`lmde-card${p?" lmde-card--dragging":""}${i?` ${i}`:""}`,style:y,...v,..._,onClick:d?b=>Pi(b)&&d(e):void 0,onContextMenu:s?b=>{b.preventDefault();let{x,y:k}=Ni(b);s(e,x,k)}:void 0,onPointerEnter:b=>m?m(e):h({x:b.clientX,y:b.clientY}),onPointerMove:m?void 0:b=>h({x:b.clientX,y:b.clientY}),onPointerLeave:m?void 0:()=>h(null),children:[(0,se.jsx)(ih,{card:e,illegal:t,overBudget:a,nameLanguage:n,onQuantityChange:r,onRemove:l,onPriceChange:o,onOpenMenu:s?(b,x)=>s(e,b,x):void 0}),f&&!p&&(0,se.jsx)(S_,{card:e,x:f.x,y:f.y,nameLanguage:n})]})}var me=P(z(),1),dh="O LigaMagic n\xE3o reconheceu esta linha";function ch({card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r="en",onQuantityChange:l,onRemove:o,onPriceChange:i,onOpenMenu:s}){let{imageUrl:d,unresolved:m}=dr(e),u=Ue(e,r),f=Aa(e.name),h=xi(e.id);return(0,me.jsxs)(me.Fragment,{children:[(0,me.jsxs)("div",{className:"lmde-tile__art",children:[d?(0,me.jsx)("img",{src:d,alt:u,className:"lmde-tile__img"}):(0,me.jsx)("div",{className:`lmde-tile__placeholder${m?" lmde-tile__placeholder--unresolved":""}`,children:u}),t==="compact"&&e.quantity>1&&(0,me.jsxs)("span",{className:"lmde-tile__qty-badge","aria-label":`${e.quantity} c\xF3pias`,children:[e.quantity,"x"]}),a&&(0,me.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),h&&(0,me.jsx)("span",{className:"lmde-card__flag",role:"img",title:dh,"aria-label":dh,children:"!"}),s&&(0,me.jsx)(Ei,{name:u,className:"lmde-tile__menu",onOpen:s})]}),t==="stack"&&(0,me.jsx)("span",{className:`lmde-tile__qty-badge lmde-tile__qty-badge--side${e.quantity===1?" lmde-tile__qty-badge--single":""}`,"aria-label":`${e.quantity} ${e.quantity===1?"c\xF3pia":"c\xF3pias"}`,children:e.quantity}),t==="full"&&(0,me.jsxs)("div",{className:"lmde-tile__footer",children:[(0,me.jsx)(Li,{card:e,name:u,onQuantityChange:or(e.zone)?void 0:l}),!f&&(0,me.jsx)(Ci,{card:e,name:u,overBudget:n,className:"lmde-tile__price",as:"div",onPriceChange:i})]})]})}function zi({card:e,variant:t="full",illegal:a,overBudget:n,nameLanguage:r="en",onQuantityChange:l,onRemove:o,onPriceChange:i,className:s,onContextMenu:d,onTap:m,dragOverlay:u,onHover:f,pinned:h,onPin:_}){let v=`${t!=="full"?` lmde-tile--${t}`:""}${a&&t!=="full"?" lmde-tile--illegal":""}`;if(u)return(0,me.jsx)("div",{className:`lmde-tile${v}${s?` ${s}`:""}`,children:(0,me.jsx)(ch,{card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r})});let{attributes:S,listeners:p,setNodeRef:c,isDragging:g,transform:y,transition:b}=yi({id:e.id,data:{card:e}}),x={transform:rt.Transform.toString(y),transition:b};return(0,me.jsx)("div",{ref:c,className:`lmde-tile${v}${h?" lmde-tile--pinned":""}${g?" lmde-tile--dragging":""}${s?` ${s}`:""}`,style:x,onPointerEnter:f?()=>f(e):void 0,...p,...S,onClick:m||_?k=>{Pi(k)&&(m?.(e),_?.(e))}:void 0,onContextMenu:d?k=>{k.preventDefault();let{x:C,y:L}=Ni(k);d(e,C,L)}:void 0,children:(0,me.jsx)(ch,{card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r,onQuantityChange:l,onRemove:o,onPriceChange:i,onOpenMenu:d?(k,C)=>d(e,k,C):void 0})})}var O=P(z(),1);function I_(e,t){return e==="type"?vi[t]??t:e==="color"?_i[t]??t:t}function L_({collapsed:e}){return(0,O.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 10 10","aria-hidden":"true",className:`lmde-zone__chevron-icon${e?" lmde-zone__chevron-icon--collapsed":""}`,children:(0,O.jsx)("path",{d:"M1 3 L5 7 L9 3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function Mc(e){return e==="visual"||e==="compact"}function Tc(e){return e==="stacks"?"stack":e==="compact"?"compact":"full"}var D_=()=>null,E_={list:Nf,visual:Sl,stacks:D_,compact:Sl},P_={list:"lmde-group__cards",visual:"lmde-tile-grid",stacks:"lmde-stack",compact:"lmde-tile-grid lmde-tile-grid--compact"},N_={list:"lmde-zone__dropzone--columns",visual:"lmde-zone__dropzone--visual",stacks:"lmde-zone__dropzone--stacks",compact:"lmde-zone__dropzone--visual"},Ze={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro",mainDeck:"Main Deck",sideboard:"Sideboard",maybeboard:"Maybeboard"};function mh({label:e,cards:t,blocked:a,gap:n,...r}){let l=r.viewMode!=="list",o=r.viewMode==="stacks";return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)("div",{className:"lmde-group__label",children:[e,(0,O.jsxs)("span",{className:"lmde-group__count",children:["(",t.reduce((i,s)=>i+s.quantity,0),")"]}),a&&(0,O.jsx)("span",{className:"lmde-group__hint",role:"status",children:"n\xE3o muda de grupo"})]}),(0,O.jsx)(Mf,{items:t.map(i=>i.id),strategy:E_[r.viewMode],children:(0,O.jsx)("div",{className:P_[r.viewMode],children:t.map(i=>{let s={card:i,illegal:r.illegalCardIds?.has(i.id),overBudget:!!r.isDeckOverBudget&&Ic(i),nameLanguage:r.nameLanguage,onQuantityChange:r.onQuantityChange,onRemove:r.onRemoveCard,onPriceChange:r.onPriceChange,onContextMenu:r.onCardContextMenu,onTap:r.onCardTap,onHover:r.onCardHover},d=n?.cardId===i.id?`lmde-insert-mark lmde-insert-mark--${n.after?"after":"before"}`:void 0;return l?(0,O.jsx)(zi,{...s,variant:Tc(r.viewMode),pinned:o&&r.pinnedCardId===i.id,onPin:o?r.onCardPin:void 0,className:d},i.id):(0,O.jsx)(Ri,{...s,className:d},i.id)})})})]})}function R_({group:e,feedback:t,...a}){let{setNodeRef:n,isOver:r}=Cl({id:e.zone}),l=r||t.kind==="move"&&t.toZone===e.zone;return(0,O.jsxs)("div",{ref:n,className:`lmde-group lmde-group--lead${l?" lmde-group--active":""}`,"data-zone":e.zone,children:[(0,O.jsx)(mh,{...a,label:Ze[e.zone],cards:e.cards}),e.cards.length===0&&(0,O.jsxs)("p",{className:"lmde-group__empty",children:['Arraste uma carta para c\xE1 ou use "Mover para ',Ze[e.zone],'".']}),e.error&&(0,O.jsx)("div",{className:"lmde-zone__error",children:e.error})]})}function gh({zone:e,cards:t,error:a,illegalCardIds:n,isDeckOverBudget:r,viewMode:l="list",groupingAxis:o="type",sortAxis:i="cmc",nameLanguage:s="en",sortNameLanguage:d="en",onQuantityChange:m,onRemoveCard:u,onPriceChange:f,onCardContextMenu:h,onCardTap:_,onCardHover:v,pinnedCardId:S,onCardPin:p,leadGroups:c=[],collapsed:g=!1,onToggleCollapse:y}){let{setNodeRef:b,isOver:x}=Cl({id:e}),{active:k,over:C}=mn(),L=Mc(l),[,D]=(0,uh.useState)(!1),E=H=>D(Ll(H.active.rect.current.translated,H.over?.rect,L));_c({onDragMove:E,onDragOver:E});let T=Ff(k?.data.current?.card,C?.data.current?.card,o,Ll(k?.rect?.current?.translated,C?.rect,L)),U=T.kind==="move"&&T.toZone===e?T.gap:void 0,ve=x||T.kind==="move"&&T.toZone===e,ke=Il(t,o,i,d),sa=t.reduce((H,vt)=>H+vt.quantity,0),ce={illegalCardIds:n,isDeckOverBudget:r,viewMode:l,nameLanguage:s,onQuantityChange:m,onRemoveCard:u,onPriceChange:f,onCardContextMenu:h,onCardTap:_,onCardHover:v,pinnedCardId:S,onCardPin:p},Vt=c.filter(H=>H.cards.length>0||H.showWhenEmpty),je=(0,O.jsxs)("span",{className:"lmde-zone__title",children:[Ze[e],(0,O.jsxs)("span",{className:"lmde-zone__count",children:["(",sa,")"]})]});return(0,O.jsxs)("section",{ref:g?b:void 0,className:`lmde-zone${g?" lmde-zone--collapsed":""}${g&&ve?" lmde-zone--drop-active":""}`,"data-zone":e,children:[y?(0,O.jsxs)("button",{type:"button",className:"lmde-zone__header lmde-zone__header--toggle","aria-expanded":!g,"aria-label":g?`expandir ${Ze[e]}`:`recolher ${Ze[e]}`,title:g?`Expandir ${Ze[e]}`:`Recolher ${Ze[e]}`,onClick:y,children:[je,(0,O.jsx)("span",{className:"lmde-zone__toggle","aria-hidden":"true",children:(0,O.jsx)("span",{className:"lmde-zone__chevron",children:(0,O.jsx)(L_,{collapsed:g})})})]}):(0,O.jsx)("div",{className:"lmde-zone__header",children:je}),a&&(0,O.jsx)("div",{className:"lmde-zone__error",children:a}),!g&&(0,O.jsxs)("div",{ref:b,className:`lmde-zone__dropzone${ve?" lmde-zone__dropzone--active":""} ${N_[l]}`,children:[ke.length===0&&Vt.length===0&&(0,O.jsxs)("p",{className:"lmde-zone__empty",children:["Nenhuma carta nesta zona.",(0,O.jsx)("span",{className:"lmde-zone__empty-hint",children:"Arraste cartas para c\xE1 ou adicione pela busca."})]}),Vt.map(H=>(0,O.jsx)(R_,{group:H,feedback:T,...ce},H.zone)),ke.map(H=>{let vt=T.kind==="blocked"&&T.zone===e&&T.groupKey===H.type;return(0,O.jsx)("div",{className:`lmde-group${vt?" lmde-group--blocked":""}`,children:(0,O.jsx)(mh,{...ce,label:I_(o,H.type),cards:H.cards,blocked:vt,gap:U&&H.cards.some(fe=>fe.id===U.cardId)?U:void 0})},H.type)})]})]})}var Pl=P(F(),1);var El=7,gr={name:"",colors:[],cmc:[],types:[],priceMin:"",priceMax:""};function Mi(e){let t=e.replace(/R\$/i,"").trim().replace(",",".");if(!t)return;let a=Number(t);return Number.isFinite(a)&&a>=0?a:void 0}function z_(e,t){let a=t.trim().toLowerCase();return a?e.name.toLowerCase().includes(a)||(e.pageNamePt?.toLowerCase().includes(a)??!1):!0}function Uc(e){return[e.name.trim()!=="",e.colors.length>0,e.cmc.length>0,e.types.length>0,Mi(e.priceMin)!==void 0||Mi(e.priceMax)!==void 0].filter(Boolean).length}function ph(e){return Uc(e)>0}function M_(e,t){if(t.length===0)return!0;let a=e.enrichment?.colorIdentity;return a?a.length===0?t.includes("C"):a.some(n=>t.includes(n)):!1}function T_(e,t){if(t.length===0)return!0;let a=e.enrichment?.cmc;if(a===void 0)return!1;let n=Math.min(Math.floor(a),El);return t.includes(n)}function U_(e,t){if(t.length===0)return!0;let a=e.enrichment?.typeLine;return a?t.some(n=>n==="Other"?pn(a)==="Other":a.includes(n)):!1}function A_(e,t,a){let n=Mi(t),r=Mi(a);if(n===void 0&&r===void 0)return!0;let l=e.pageLowestPrice;return l===void 0?!1:(n===void 0||l>=n)&&(r===void 0||l<=r)}function fh(e,t){return z_(e,t.name)&&M_(e,t.colors)&&T_(e,t.cmc)&&U_(e,t.types)&&A_(e,t.priceMin,t.priceMax)}var pr=P(z(),1);function hh({card:e,nameLanguage:t="en"}){if(!e)return(0,pr.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta",children:(0,pr.jsx)("div",{className:"lmde-preview__placeholder",children:"Passe o mouse sobre uma carta para v\xEA-la aqui."})});let{imageUrl:a,unresolved:n}=dr(e),r=Ue(e,t);return(0,pr.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta","data-card-id":e.id,children:a?(0,pr.jsx)("img",{src:a,alt:r,className:"lmde-preview__img"}):(0,pr.jsx)("div",{className:`lmde-preview__placeholder${n?" lmde-preview__placeholder--unresolved":""}`,children:r})})}var j_={Colorless:"var(--lmde-mana-c)",White:"var(--lmde-mana-w)",Blue:"var(--lmde-mana-u)",Black:"var(--lmde-mana-b)",Red:"var(--lmde-mana-r)",Green:"var(--lmde-mana-g)",Multicolor:"var(--lmde-mana-gold)"},O_="var(--lmde-line)";function yh(e){return j_[e]??O_}function Ac(e){return e.filter(t=>t.zone==="mainDeck")}function bh(e){let t=new Map;for(let a of Ac(e)){let n=a.enrichment?.cmc;n!==void 0&&pn(a.enrichment?.typeLine)!=="Land"&&t.set(n,(t.get(n)??0)+a.quantity)}return[...t.entries()].sort(([a],[n])=>a-n).map(([a,n])=>({label:String(a),count:n}))}var Ti="Land",B_="Terrenos";function vh(e){let t=new Map;for(let n of Ac(e)){if(!n.enrichment)continue;let r=pn(n.enrichment.typeLine)==="Land"?Ti:wi(n.enrichment.colorIdentity);t.set(r,(t.get(r)??0)+n.quantity)}return["Colorless","White","Blue","Black","Red","Green","Multicolor",Ti].filter(n=>t.has(n)).map(n=>({label:n===Ti?B_:_i[n]??n,count:t.get(n),color:n===Ti?"var(--lmde-mana-land)":yh(n)}))}function _h(e){let t=new Map;for(let a of Ac(e)){if(!a.enrichment)continue;let n=pn(a.enrichment.typeLine);t.set(n,(t.get(n)??0)+a.quantity)}return ir.filter(a=>t.has(a)).map(a=>({label:jf[a],count:t.get(a)}))}var Nt=P(z(),1);function Ui({title:e,buckets:t}){let a=Math.max(1,...t.map(n=>n.count));return(0,Nt.jsxs)("div",{className:"lmde-chart",children:[(0,Nt.jsx)("div",{className:"lmde-chart__title",children:e}),t.length===0?(0,Nt.jsx)("p",{className:"lmde-chart__empty",children:"Ainda sem cartas no Main Deck"}):(0,Nt.jsx)("div",{className:"lmde-chart__rows",role:"table","aria-label":e,children:t.map(n=>(0,Nt.jsxs)("div",{className:"lmde-chart__row",role:"row",children:[(0,Nt.jsx)("span",{className:"lmde-chart__label",role:"cell",children:n.label}),(0,Nt.jsx)("div",{className:"lmde-chart__track",role:"cell",children:(0,Nt.jsx)("div",{className:"lmde-chart__bar",style:{width:`${n.count/a*100}%`,backgroundColor:n.color}})}),(0,Nt.jsx)("span",{className:"lmde-chart__count",role:"cell",children:n.count})]},n.label))})]})}var fr=P(z(),1);function wh({cards:e}){return(0,fr.jsxs)("section",{className:"lmde-charts","aria-label":"Gr\xE1ficos do Main Deck",children:[(0,fr.jsx)(Ui,{title:"Curva de Mana",buckets:bh(e)}),(0,fr.jsx)(Ui,{title:"Cor",buckets:vh(e)}),(0,fr.jsx)(Ui,{title:"Tipo",buckets:_h(e)})]})}var ja=P(z(),1);function xh({cards:e,zoneError:t,illegalCardIds:a,isDeckOverBudget:n,viewMode:r,groupingAxis:l,sortAxis:o,sortNameLanguage:i,nameLanguage:s,filter:d=gr,collapsedZones:m,onToggleCollapse:u,hasCommander:f=!1,onQuantityChange:h,onRemoveCard:_,onPriceChange:v,onCardContextMenu:S,onCardTap:p}){let[c,g]=(0,Pl.useState)(),[y,b]=(0,Pl.useState)();(0,Pl.useEffect)(()=>{if(y===void 0)return;let E=U=>{U.composedPath().some(ke=>ke instanceof Element&&(ke.classList.contains("lmde-tile--pinned")||ke.getAttribute("role")==="menu"))||b(void 0)},T=U=>{U.key==="Escape"&&b(void 0)};return document.addEventListener("pointerdown",E,!0),document.addEventListener("keydown",T),()=>{document.removeEventListener("pointerdown",E,!0),document.removeEventListener("keydown",T)}},[y]);let x=Sc(e),k=Sc(e.filter(E=>fh(E,d))),C=e.find(E=>E.id===c)??x.comandante[0]??x.comandanteParceiro[0]??x.mainDeck[0],L=E=>t?.zone===E?t.message:void 0;function D(E,T){return(0,ja.jsx)(gh,{zone:E,cards:k[E],error:L(E),illegalCardIds:a,isDeckOverBudget:n,viewMode:r,groupingAxis:l,sortAxis:o,sortNameLanguage:i,nameLanguage:s,onQuantityChange:h,onRemoveCard:_,onPriceChange:v,onCardContextMenu:S,onCardTap:p,onCardHover:U=>g(U.id),pinnedCardId:r==="stacks"?y:void 0,onCardPin:U=>{b(U.id),g(U.id)},collapsed:m.has(E),onToggleCollapse:()=>u(E),...T})}return(0,ja.jsxs)("div",{className:"lmde-tab__main-row",children:[(0,ja.jsxs)("aside",{className:"lmde-tab__side",children:[(0,ja.jsx)(hh,{card:C,nameLanguage:s}),(0,ja.jsx)(wh,{cards:e})]}),(0,ja.jsxs)("div",{className:"lmde-tab__deck-list",children:[D("mainDeck",{leadGroups:[{zone:"comandante",cards:k.comandante,error:L("comandante"),showWhenEmpty:f&&!ph(d)},{zone:"comandanteParceiro",cards:k.comandanteParceiro,error:L("comandanteParceiro")}]}),D("sideboard",{}),D("maybeboard",{})]})]})}var Ih=P(F(),1);var kh=P(F(),1);var Ft=P(F(),1);function hr(e){let[t,a]=(0,Ft.useState)(!1),n=(0,Ft.useRef)(null),r=(0,Ft.useRef)(null),l=(0,Ft.useId)(),o=(0,Ft.useRef)(e);o.current=e,(0,Ft.useEffect)(()=>{if(!t)return;o.current?.();function s(d){let m=n.current;m&&d.composedPath().includes(m)||a(!1)}return window.addEventListener("pointerdown",s,!0),()=>window.removeEventListener("pointerdown",s,!0)},[t]);function i(s){s.key==="Escape"&&(s.preventDefault(),a(!1),r.current?.focus())}return{open:t,setOpen:a,rootRef:n,buttonRef:r,panelId:l,onKeyDown:i}}var B=P(z(),1),G_=[{color:"W",label:"Branco"},{color:"U",label:"Azul"},{color:"B",label:"Preto"},{color:"R",label:"Vermelho"},{color:"G",label:"Verde"},{color:"C",label:"Incolor"}],F_=Array.from({length:El+1},(e,t)=>t);function q_(){return(0,B.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,B.jsx)("path",{d:"M1 2h12L8.5 7.5V12l-3 1.2V7.5z",fill:"currentColor"})})}function jc(e,t){return e.includes(t)?e.filter(a=>a!==t):[...e,t]}function Ch({filter:e,onFilterChange:t}){let a=(0,kh.useRef)(null),{open:n,setOpen:r,rootRef:l,buttonRef:o,panelId:i,onKeyDown:s}=hr(()=>a.current?.focus()),d=Uc(e),m=u=>t({...e,...u});return(0,B.jsxs)("div",{className:"lmde-filter",ref:l,onKeyDown:n?s:void 0,children:[(0,B.jsxs)("button",{ref:o,type:"button",className:`lmde-filter__button${d>0?" lmde-filter__button--active":""}`,"aria-expanded":n,"aria-controls":n?i:void 0,"aria-label":d>0?`Filtros (${d} em uso)`:"Filtros",onClick:()=>r(u=>!u),children:[(0,B.jsx)(q_,{}),"Filtros",d>0&&(0,B.jsx)("span",{className:"lmde-filter__count","aria-hidden":"true",children:d})]}),n&&(0,B.jsxs)("div",{className:"lmde-filter__panel",id:i,role:"dialog","aria-label":"Filtrar cartas do deck",children:[(0,B.jsxs)("label",{className:"lmde-filter__section",children:[(0,B.jsx)("span",{className:"lmde-filter__heading",children:"Nome"}),(0,B.jsx)("input",{ref:a,type:"search",className:"lmde-filter__text",placeholder:"Parte do nome, em ingl\xEAs ou portugu\xEAs","aria-label":"Filtrar cartas do deck por nome",value:e.name,onChange:u=>m({name:u.target.value})})]}),(0,B.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,B.jsx)("legend",{className:"lmde-filter__heading",children:"Cor"}),(0,B.jsx)("div",{className:"lmde-filter__chips",children:G_.map(({color:u,label:f})=>(0,B.jsx)("button",{type:"button",className:"lmde-filter__chip lmde-filter__chip--mana","aria-pressed":e.colors.includes(u),"aria-label":f,title:f,onClick:()=>m({colors:jc(e.colors,u)}),children:(0,B.jsx)(fn,{symbols:[u]})},u))})]}),(0,B.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,B.jsx)("legend",{className:"lmde-filter__heading",children:"Custo de mana"}),(0,B.jsx)("div",{className:"lmde-filter__chips",children:F_.map(u=>(0,B.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.cmc.includes(u),"aria-label":u===El?`Custo ${u} ou mais`:`Custo ${u}`,onClick:()=>m({cmc:jc(e.cmc,u)}),children:u===El?`${u}+`:u},u))})]}),(0,B.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,B.jsx)("legend",{className:"lmde-filter__heading",children:"Tipo"}),(0,B.jsx)("div",{className:"lmde-filter__chips",children:ir.map(u=>(0,B.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.types.includes(u),onClick:()=>m({types:jc(e.types,u)}),children:vi[u]},u))})]}),(0,B.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,B.jsx)("legend",{className:"lmde-filter__heading",children:"Valor (R$)"}),(0,B.jsxs)("div",{className:"lmde-filter__range",children:[(0,B.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xEDn.","aria-label":"Valor m\xEDnimo, em reais",value:e.priceMin,onChange:u=>m({priceMin:u.target.value})}),(0,B.jsx)("span",{"aria-hidden":"true",children:"at\xE9"}),(0,B.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xE1x.","aria-label":"Valor m\xE1ximo, em reais",value:e.priceMax,onChange:u=>m({priceMax:u.target.value})})]})]}),(0,B.jsx)("div",{className:"lmde-filter__footer",children:(0,B.jsx)("button",{type:"button",className:"lmde-filter__clear",disabled:d===0,onClick:()=>t(gr),children:"Limpar filtros"})})]})]})}var Nl=P(F(),1);var de=P(z(),1);function Sh(e,t,a,{horizontal:n}){let r=n?["ArrowRight","ArrowDown"]:["ArrowDown"],l=n?["ArrowLeft","ArrowUp"]:["ArrowUp"];if(r.includes(e))return(t+1)%a;if(l.includes(e))return(t-1+a)%a;if(e==="Home")return 0;if(e==="End")return a-1}function Oc(e){let t=(0,Nl.useRef)([]);function a(n,r){let l=Sh(n.key,r,e.choices.length,{horizontal:!0});l!==void 0&&(n.preventDefault(),e.onChange(e.choices[l].value),t.current[l]?.focus())}return(0,de.jsx)("div",{role:"radiogroup","aria-label":e.label,className:`lmde-segmented${e.className?` ${e.className}`:""}`,children:e.choices.map((n,r)=>{let l=n.value===e.value;return(0,de.jsxs)("button",{ref:o=>{t.current[r]=o,l&&e.checkedRef&&(e.checkedRef.current=o)},type:"button",role:"radio","aria-checked":l,"aria-label":e.showText?void 0:n.label,title:e.showText?void 0:n.label,tabIndex:e.ghost?-1:l?0:-1,disabled:e.ghost,className:"lmde-segmented__option",onClick:()=>e.onChange(n.value),onKeyDown:o=>a(o,r),children:[n.icon,e.showText&&(0,de.jsx)("span",{className:"lmde-segmented__text",children:n.label})]},n.value)})})}function Ai(e){let t=(0,Nl.useId)();function a(n){let r=[...n.currentTarget.querySelectorAll('[role="option"]')??[]],l=r.indexOf(n.target);if(l<0)return;let o=Sh(n.key,l,r.length,{horizontal:!1});o!==void 0&&(n.preventDefault(),r[o]?.focus())}return(0,de.jsxs)(de.Fragment,{children:[e.note&&(0,de.jsx)("p",{id:t,className:"lmde-choice__note",children:e.note}),(0,de.jsx)("div",{ref:e.listRef,role:"listbox","aria-label":e.label,"aria-describedby":e.note?t:void 0,className:"lmde-choice__list",onKeyDown:a,children:e.choices.map(n=>{let r=n.value===e.value;return(0,de.jsxs)("button",{type:"button",role:"option","aria-selected":r,tabIndex:r?0:-1,className:"lmde-choice__option",onClick:()=>e.onPick(n.value),children:[(0,de.jsx)("span",{className:"lmde-choice__check","aria-hidden":"true",children:r?"\u2713":""}),n.icon,n.label]},n.value)})})]})}function V_(e){e?.querySelector('[role="option"][aria-selected="true"]')?.focus()}function W_(){return(0,de.jsx)("svg",{className:"lmde-choice__chevron",width:"10",height:"10",viewBox:"0 0 10 10","aria-hidden":"true",children:(0,de.jsx)("path",{d:"M2 3.5l3 3 3-3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function Bc(e){let t=(0,Nl.useRef)(null),{open:a,setOpen:n,rootRef:r,buttonRef:l,panelId:o,onKeyDown:i}=hr(()=>V_(t.current)),s=e.valueText??e.choices.find(d=>d.value===e.value)?.label??"";return(0,de.jsxs)("div",{className:`lmde-filter lmde-choice${e.className?` ${e.className}`:""}`,ref:r,onKeyDown:a?i:void 0,onBlur:d=>{a&&!d.currentTarget.contains(d.relatedTarget)&&n(!1)},children:[(0,de.jsxs)("button",{ref:l,type:"button",className:"lmde-filter__button lmde-choice__button","aria-haspopup":"listbox","aria-expanded":e.ghost?void 0:a,"aria-controls":a?o:void 0,tabIndex:e.ghost?-1:void 0,disabled:e.ghost,onClick:()=>n(d=>!d),onKeyDown:d=>{!a&&(d.key==="ArrowDown"||d.key==="ArrowUp")&&(d.preventDefault(),n(!0))},children:[e.icon,(0,de.jsx)("span",{className:"lmde-choice__name",children:e.label}),(0,de.jsx)("span",{className:"lmde-choice__value",children:s}),(0,de.jsx)(W_,{})]}),a&&(0,de.jsx)("div",{className:"lmde-filter__panel lmde-choice__panel",id:o,children:(0,de.jsx)(Ai,{label:e.label,choices:e.choices,value:e.value,note:e.note,listRef:t,onPick:d=>{n(!1),l.current?.focus(),e.onPick(d)}})})]})}var R=P(z(),1),$_={type:"Tipo",color:"Cor",cmc:"Custo de Mana"},H_={cmc:"Custo de Mana",name:"Nome",color:"Cor",price:"Valor (R$)"},Lh=[{value:"list",label:"Texto",icon:(0,R.jsx)(ji,{mode:"list"})},{value:"stacks",label:"Pilhas",icon:(0,R.jsx)(ji,{mode:"stacks"})},{value:"visual",label:"Grade",icon:(0,R.jsx)(ji,{mode:"visual"})},{value:"compact",label:"Grade Compacta",icon:(0,R.jsx)(ji,{mode:"compact"})}],Dh=e=>Object.entries(e).map(([t,a])=>({value:t,label:a})),Eh=Dh($_),Ph=Dh(H_),Z_="Ordem manual",Nh="Voc\xEA reordenou cartas \xE0 m\xE3o. Escolha uma ordena\xE7\xE3o, a atual inclusive, para reordenar.";function ji({mode:e}){let t={width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",stroke:"currentColor",strokeWidth:1.5};switch(e){case"list":return(0,R.jsx)("svg",{...t,strokeLinecap:"round",children:(0,R.jsx)("path",{d:"M2 3.5h12M2 8h12M2 12.5h12"})});case"stacks":return(0,R.jsxs)("svg",{...t,strokeLinejoin:"round",children:[(0,R.jsx)("rect",{x:"1.75",y:"1.75",width:"5.5",height:"12.5",rx:"1"}),(0,R.jsx)("rect",{x:"8.75",y:"1.75",width:"5.5",height:"12.5",rx:"1"}),(0,R.jsx)("path",{d:"M1.75 5h5.5M1.75 8.25h5.5M8.75 5h5.5"})]});case"visual":return(0,R.jsxs)("svg",{...t,strokeLinejoin:"round",children:[(0,R.jsx)("rect",{x:"1.75",y:"1.75",width:"5",height:"5",rx:"1"}),(0,R.jsx)("rect",{x:"9.25",y:"1.75",width:"5",height:"5",rx:"1"}),(0,R.jsx)("rect",{x:"1.75",y:"9.25",width:"5",height:"5",rx:"1"}),(0,R.jsx)("rect",{x:"9.25",y:"9.25",width:"5",height:"5",rx:"1"})]});case"compact":return(0,R.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",fill:"currentColor",children:[1.5,6.5,11.5].flatMap(a=>[1.5,6.5,11.5].map(n=>(0,R.jsx)("rect",{x:n,y:a,width:"3",height:"3",rx:"0.5"},`${n}-${a}`)))})}}function K_(){return(0,R.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round",children:[(0,R.jsx)("rect",{x:"1.75",y:"1.75",width:"10.5",height:"4",rx:"1"}),(0,R.jsx)("rect",{x:"1.75",y:"8.25",width:"10.5",height:"4",rx:"1"})]})}function Q_(){return(0,R.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:(0,R.jsx)("path",{d:"M4 12V2M1.75 4.25L4 2l2.25 2.25M10 2v10M7.75 9.75L10 12l2.25-2.25"})})}function Y_(e){let t=(i,s)=>e.ghost?(0,R.jsx)("span",{className:"lmde-skeleton lmde-skeleton__ghost",children:s},i):s,a=e.ghost?"lmde-toolbar__view":void 0,n=e.ghost?void 0:"lmde-toolbar__view",r=(0,R.jsxs)("div",{className:"lmde-toolbar__view lmde-view-field",children:[t("label",(0,R.jsx)("span",{className:"lmde-view-field__label","aria-hidden":"true",children:"Visualiza\xE7\xE3o"})),t("control",(0,R.jsx)(Oc,{label:"Visualiza\xE7\xE3o",choices:Lh,value:e.viewMode,onChange:e.onViewModeChange,ghost:e.ghost}))]}),l=(0,R.jsx)(Bc,{className:n,label:"Agrupar por",icon:(0,R.jsx)(K_,{}),choices:Eh,value:e.groupingAxis,onPick:i=>{i!==e.groupingAxis&&e.onGroupingAxisChange(i)},ghost:e.ghost}),o=(0,R.jsx)(Bc,{className:n,label:"Ordenar por",icon:(0,R.jsx)(Q_,{}),choices:Ph,value:e.sortAxis,valueText:e.customOrder?Z_:void 0,note:e.customOrder?Nh:void 0,onPick:i=>{(i!==e.sortAxis||e.customOrder)&&e.onSortAxisChange(i)},ghost:e.ghost});return(0,R.jsxs)(R.Fragment,{children:[r,e.ghost?(0,R.jsx)("span",{className:a,children:t("grouping",l)}):l,e.ghost?(0,R.jsx)("span",{className:a,children:t("sort",o)}):o]})}function X_(){return(0,R.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,R.jsx)("path",{d:"M1 3h6M11 3h2M1 7h2M7 7h6M1 11h6M11 11h2",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",fill:"none"}),(0,R.jsx)("circle",{cx:"9",cy:"3",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),(0,R.jsx)("circle",{cx:"5",cy:"7",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),(0,R.jsx)("circle",{cx:"9",cy:"11",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"})]})}function J_(e){let t=(0,Ih.useRef)(null),{open:a,setOpen:n,rootRef:r,buttonRef:l,panelId:o,onKeyDown:i}=hr(()=>t.current?.focus());return(0,R.jsxs)("div",{className:"lmde-filter lmde-view-menu",ref:r,onKeyDown:a?i:void 0,children:[(0,R.jsxs)("button",{ref:l,type:"button",className:"lmde-filter__button","aria-expanded":a,"aria-controls":a?o:void 0,onClick:()=>n(s=>!s),children:[(0,R.jsx)(X_,{}),"Exibi\xE7\xE3o"]}),a&&(0,R.jsxs)("div",{className:"lmde-filter__panel lmde-view-menu__panel",id:o,role:"dialog","aria-label":"Visualiza\xE7\xE3o, agrupamento e ordena\xE7\xE3o",children:[(0,R.jsxs)("div",{className:"lmde-filter__section",children:[(0,R.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Visualiza\xE7\xE3o"}),(0,R.jsx)(Oc,{label:"Visualiza\xE7\xE3o",choices:Lh,value:e.viewMode,onChange:e.onViewModeChange,showText:!0,checkedRef:t})]}),(0,R.jsxs)("div",{className:"lmde-filter__section",children:[(0,R.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Agrupar por"}),(0,R.jsx)(Ai,{label:"Agrupar por",choices:Eh,value:e.groupingAxis,onPick:s=>{s!==e.groupingAxis&&e.onGroupingAxisChange(s)}})]}),(0,R.jsxs)("div",{className:"lmde-filter__section",children:[(0,R.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Ordenar por"}),(0,R.jsx)(Ai,{label:"Ordenar por",choices:Ph,value:e.sortAxis,note:e.customOrder?Nh:void 0,onPick:s=>{(s!==e.sortAxis||e.customOrder)&&e.onSortAxisChange(s)}})]})]})]})}function Rh(e){return(0,R.jsxs)("div",{className:"lmde-toolbar",children:[(0,R.jsx)(Ch,{filter:e.filter,onFilterChange:e.onFilterChange}),(0,R.jsx)(J_,{...e}),(0,R.jsx)(Y_,{...e}),e.search&&(0,R.jsx)("div",{className:"lmde-toolbar__end",children:e.search})]})}var oa=P(F(),1);var ht=P(z(),1);function e4(e){if(e.status==="unchecked")return{state:"unchecked",short:"N\xE3o verificada",full:"Legalidade n\xE3o verificada neste formato"};if(e.status==="unknown")return{state:"unknown",short:"Indispon\xEDvel",full:"N\xE3o foi poss\xEDvel verificar a legalidade \u2014 o Scryfall est\xE1 inacess\xEDvel"};let t=e.illegalCardIds.size;if(t===0)return{state:"ok",short:"Legal",full:"Nenhuma carta ilegal"};let a=t===1?"carta ilegal":"cartas ilegais";return{state:"illegal",short:`${t} ${t===1?"ilegal":"ilegais"}`,full:`${t} ${a}`}}function zh({legality:e,format:t,cards:a,nameLanguage:n}){let[r,l]=(0,oa.useState)(!1),o=(0,oa.useRef)(null),i=(0,oa.useRef)(null),s=(0,oa.useId)(),d=e4(e),m=t.legality.kind==="duel500-banlist"&&(d.state==="ok"||d.state==="illegal"),u=a.filter(h=>e.illegalCardIds.has(h.id));(0,oa.useEffect)(()=>{if(!r)return;function h(_){let v=o.current;v&&_.composedPath().includes(v)||l(!1)}return window.addEventListener("pointerdown",h,!0),()=>window.removeEventListener("pointerdown",h,!0)},[r]);function f(h){h.key==="Escape"&&(h.preventDefault(),l(!1),i.current?.focus())}return(0,ht.jsxs)("div",{className:"lmde-legality",ref:o,onKeyDown:r?f:void 0,children:[(0,ht.jsxs)("button",{ref:i,type:"button",className:`lmde-legality__chip lmde-legality--${d.state}`,"aria-expanded":r,"aria-controls":r?s:void 0,"aria-label":`Legalidade: ${d.full}`,title:d.full,onClick:()=>l(h=>!h),children:[(0,ht.jsx)("span",{className:"lmde-legality__dot","aria-hidden":"true"}),(0,ht.jsx)("span",{className:"lmde-legality__short",children:d.short})]}),r&&(0,ht.jsxs)("div",{className:"lmde-legality__panel",id:s,role:"dialog","aria-label":"Legalidade do deck",children:[(0,ht.jsx)("span",{className:"lmde-legality__verdict",children:d.full}),u.length>0&&(0,ht.jsx)("ul",{className:"lmde-legality__cards",children:u.map(h=>(0,ht.jsx)("li",{children:Ue(h,n)},h.id))}),(0,ht.jsxs)("span",{className:"lmde-legality__format",children:["Formato: ",t.label]}),m&&(0,ht.jsxs)("span",{className:"lmde-legality__as-of",children:["Lista de banidos do Duel atualizada em ",Kf]})]})]})}var Uh=P(F(),1),ia=P(z(),1);function Oa(e){return`R$${e.toFixed(2).replace(".",",")}`}function t4(e,t){return`${Math.round(e/t*100)}%`}function Mh(e){if(e!==0)return`${e} ${e===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"}`}function Th({amount:e,state:t,details:a,label:n,className:r}){let l=(0,Uh.useId)(),o=a.filter(i=>!!i);return(0,ia.jsxs)("div",{className:`lmde-total lmde-total--${t} ${r}`,tabIndex:0,"aria-label":n,"aria-describedby":l,children:[(0,ia.jsx)("span",{className:"lmde-total__amount",children:e}),(0,ia.jsx)("span",{className:"lmde-total__tip",role:"tooltip",id:l,children:o.map(i=>(0,ia.jsx)("span",{className:"lmde-total__tip-line",children:i},i))})]})}function Ah({budget:e,value:t}){return(0,ia.jsxs)("div",{className:"lmde-totals",children:[e&&(0,ia.jsx)(Th,{className:"lmde-total--value",amount:Oa(e.total),state:e.isOverCap?"over":"ok",label:`Valor total: ${Oa(e.total)} de ${Oa(e.cap)}`,details:[`${t4(e.total,e.cap)} do limite de ${Oa(e.cap)}`,e.isOverCap?`${Oa(e.overAmount)} acima do limite`:`${Oa(e.cap-e.total)} restantes`,Mh(e.cardsMissingPrice.length)]}),t&&(0,ia.jsx)(Th,{className:"lmde-total--value",amount:Oa(t.total),state:"neutral",label:`Valor total: ${Oa(t.total)}`,details:["Valor total do deck","Este formato n\xE3o tem limite de valor",Mh(t.cardsMissingPrice.length)]})]})}var Oi=P(F(),1),Ae=P(z(),1),a4=3e3;function n4(){return(0,Ae.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 18 18","aria-hidden":"true",focusable:"false",children:[(0,Ae.jsx)("path",{d:"M3 2h9.5L16 5.5V15a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"}),(0,Ae.jsx)("path",{d:"M5.5 2v4h6V2",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"}),(0,Ae.jsx)("rect",{x:"5",y:"10",width:"8",height:"6",rx:"0.5",fill:"currentColor"})]})}function r4(){return(0,Ae.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 18 18","aria-hidden":"true",focusable:"false",children:(0,Ae.jsx)("path",{d:"M3.5 9.5 7.5 13.5 14.5 5",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function jh({saving:e,savedMessage:t,title:a,onSave:n}){let r=t!==void 0,[l,o]=(0,Oi.useState)(r);(0,Oi.useEffect)(()=>{if(!r){o(!1);return}o(!0);let d=setTimeout(()=>o(!1),a4);return()=>clearTimeout(d)},[r]);let i=e?"saving":l?"saved":"idle",s=i==="saving"?"Salvando\u2026":i==="saved"?"Salvo":"Salvar";return(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsx)("button",{type:"button",className:`lmde-tab__save lmde-tab__save--${i}`,disabled:e,"aria-label":s,title:i==="idle"?a:s,onClick:n,children:i==="saving"?(0,Ae.jsx)("span",{className:"lmde-tab__save-spinner","aria-hidden":"true"}):i==="saved"?(0,Ae.jsx)(r4,{}):(0,Ae.jsx)(n4,{})}),(0,Ae.jsx)("span",{className:"lmde-visually-hidden",role:"status",children:i==="saved"?t:""})]})}var yt=P(F(),1);var ge=P(F(),1);function Oh(){let e="open",t,a=new Set,n=()=>{for(let r of[...a])r(e,t)};return{state:()=>e,reason:()=>t,isBlocked:()=>e==="blocked",block(r){e==="blocked"&&(t?.kind==="challenge"||r.kind!=="challenge")||(e="blocked",t=r,n())},retry(){e==="blocked"&&(e="open",t=void 0,n())},subscribe(r){return a.add(r),()=>a.delete(r)}}}var Bh=/captcha|cf-chl|challenge-platform|verify you are human|verifique que você é humano/i;function Gh(e,t){if(e.headers?.get("cf-mitigated")?.toLowerCase()==="challenge")return{kind:"challenge",url:t};if(e.status===429)return{kind:"rate-limited"};if(e.status===403||e.status===503)return{kind:"challenge",url:t}}var Fc="https://www.clubedaliga.com.br/api/cardsearch",l4=/^marketplace:cards:tcg1:(\d+)_\d+$/;function hn(e){return e.trim().toLowerCase()}function o4(e){let t=new URLSearchParams({tcg:"1",maxQuantity:"8",maintype:"1",query:hn(e)});return`${Fc}?${t.toString()}`}async function Vh(e,{signal:t,fetchImpl:a=fetch}={}){let n=o4(e),r;try{r=await a(n,{method:"GET",credentials:"omit",signal:t})}catch(i){if(qh(i))throw i;return Gc}let l=Gh(r,n);if(l)return{kind:"stopped",reason:l};if(!r.ok)return Gc;if(r.redirected&&!r.url.startsWith(Fc))return Wh(n);let o;try{o=await r.text()}catch(i){if(qh(i))throw i;return Gc}return i4(o,n)}var Gc={kind:"stopped",reason:{kind:"error"}};function Wh(e){return{kind:"stopped",reason:{kind:"challenge",url:e}}}function i4(e,t=Fc){let a;try{a=JSON.parse(e)}catch{return Bh.test(e)?Wh(t):{kind:"unrecognized"}}if(!$h(a)||!Array.isArray(a.data))return{kind:"unrecognized"};let n=[];for(let r of a.data){let l=c4(r);l&&n.push(l)}return{kind:"ok",results:n}}var s4={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" "};function d4(e){return e.includes("&")?typeof DOMParser<"u"?new DOMParser().parseFromString(`<!doctype html><body>${e.replace(/</g,"&lt;")}`,"text/html").body.textContent??e:e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(t,a)=>{if(a[0]==="#"){let n=a[1]==="x"||a[1]==="X"?Number.parseInt(a.slice(2),16):Number(a.slice(1));return Number.isFinite(n)?String.fromCodePoint(n):t}return s4[a.toLowerCase()]??t}):e}function Fh(e){return typeof e=="string"?d4(e).trim():""}function c4(e){if(!$h(e)||e.optionFormat!==1||typeof e.__key!="string")return;let t=l4.exec(e.__key),a=Fh(e.sNomeIdiomaPrincipal);if(!t||!a)return;let n=Fh(e.sNomeIdiomaSecundario);if(!(/\(Art Card/i.test(n)||/\(Art Card/i.test(a)))return{cardId:Number(t[1]),namePrimary:a,...n&&n!==a?{nameSecondary:n}:{}}}function $h(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function qh(e){return typeof e=="object"&&e!==null&&e.name==="AbortError"}var qc=3,u4=250;function Hh(e=Vh,t){let[a,n]=(0,ge.useState)(""),[r,l]=(0,ge.useState)({status:"idle"}),o=(0,ge.useRef)(new Map),i=(0,ge.useRef)(void 0),s=(0,ge.useRef)(void 0),[d]=(0,ge.useState)(Oh),m=t??d,u=(0,ge.useRef)(m);u.current=m;let f=(0,ge.useRef)(e);f.current=e;let h=(0,ge.useRef)(""),_=(0,ge.useCallback)(()=>{s.current!==void 0&&clearTimeout(s.current),s.current=void 0,i.current?.abort(),i.current=void 0},[]);(0,ge.useEffect)(()=>_,[_]);let v=(0,ge.useCallback)(async g=>{i.current?.abort();let y=new AbortController;i.current=y,l({status:"loading"});let b;try{b=await f.current(g,{signal:y.signal})}catch{if(y.signal.aborted)return;b={kind:"stopped",reason:{kind:"error"}}}if(i.current===y)switch(i.current=void 0,b.kind){case"ok":o.current.set(g,b.results),l({status:"results",results:b.results});break;case"stopped":l({status:"blocked",reason:b.reason}),u.current.block(b.reason);break;case"unrecognized":l({status:"unavailable"});break}},[]),S=(0,ge.useCallback)((g,{pause:y})=>{_();let b=hn(g);if(b.length<qc){l({status:"idle"});return}let x=o.current.get(b);if(x){l({status:"results",results:x});return}if(!y){v(b);return}s.current=setTimeout(()=>{s.current=void 0,v(b)},u4)},[_,v]);(0,ge.useEffect)(()=>{let g=m.reason();return g&&(_(),l({status:"blocked",reason:g})),m.subscribe((y,b)=>{y==="blocked"&&b?(_(),l({status:"blocked",reason:b})):y==="open"&&S(h.current,{pause:!1})})},[m,_,S]);let p=(0,ge.useCallback)(g=>{n(g),h.current=g,!u.current.isBlocked()&&S(g,{pause:!0})},[S]),c=(0,ge.useCallback)(()=>u.current.retry(),[]);return{query:a,state:r,setQuery:p,retry:c}}var Bi=P(F(),1),m4="(max-width: 900px)",Zh="(max-width: 640px)";function g4(e){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia(e).matches}function Kh(e=m4){let[t,a]=(0,Bi.useState)(()=>g4(e));return(0,Bi.useEffect)(()=>{if(typeof window.matchMedia!="function")return;let n=window.matchMedia(e),r=()=>a(n.matches);return r(),n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[e]),t}var A=P(z(),1);function Qh(e){return(e.nameSecondary??e.namePrimary).replace(/\s*\([^)]*\)\s*$/,"").trim()}function p4(e){if(e?.status!=="ok")return;let t=e.card;return t.faceManaCosts??(t.manaCost?[t.manaCost]:void 0)}var Vc=(e,t)=>e!==void 0&&t!==void 0&&e.trim().toLowerCase()===t.trim().toLowerCase();function f4(e,t){let a=e.nameSecondary??e.namePrimary,n=t.filter(r=>Vc(r.name,a)||Vc(r.name,e.namePrimary)||Vc(r.pageNamePt,e.namePrimary));return gn.map(r=>({zone:r,quantity:n.filter(l=>l.zone===r).reduce((l,o)=>l+o.quantity,0)})).filter(r=>r.quantity>0)}function h4(){return(0,A.jsxs)("svg",{className:"lmde-search__icon",width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",children:[(0,A.jsx)("circle",{cx:"6",cy:"6",r:"4.25"}),(0,A.jsx)("path",{d:"M9.25 9.25L12.5 12.5"})]})}var y4={challenge:"O LigaMagic pediu uma verifica\xE7\xE3o antes de continuar. Abra a verifica\xE7\xE3o, resolva-a e volte aqui para tentar de novo.","rate-limited":"O LigaMagic pediu uma pausa: foram muitos pedidos seguidos. Espere um pouco e tente de novo.",error:"N\xE3o foi poss\xEDvel falar com o LigaMagic (sem conex\xE3o, fora do ar ou pedido recusado). Espere um pouco e tente de novo."};function b4({reason:e,openPage:t,onRetry:a}){return(0,A.jsxs)("div",{className:"lmde-search__message lmde-search__message--warning","data-block":e.kind,children:[(0,A.jsx)("p",{children:y4[e.kind]}),(0,A.jsx)("p",{className:"lmde-search__note",children:"At\xE9 l\xE1, a busca e os pre\xE7os das cartas adicionadas ficam pausados."}),(0,A.jsxs)("div",{className:"lmde-search__actions",children:[e.kind==="challenge"&&(0,A.jsx)("button",{type:"button",className:"lmde-search__action",onClick:()=>t(e.url),children:"Abrir verifica\xE7\xE3o"}),(0,A.jsx)("button",{type:"button",className:"lmde-search__action",onClick:a,children:e.kind==="challenge"?"J\xE1 resolvi, tentar de novo":"Tentar de novo"})]})]})}var v4={added:(e,t)=>`${e} adicionada em ${Ze[t]}.`,duplicate:e=>`${e} j\xE1 est\xE1 no deck.`,rejected:(e,t)=>`${Ze[t]} j\xE1 est\xE1 ocupado.`};function Yh({openPage:e=zc,onAdd:t,gate:a,search:n,deckCards:r=[],lookupCards:l}){let{query:o,state:i,setQuery:s,retry:d}=Hh(n,a),m=Kh(Zh),u=(0,yt.useId)(),[f,h]=(0,yt.useState)({}),[_,v]=(0,yt.useState)(),[S,p]=(0,yt.useState)(!0),c=(0,yt.useRef)(null),g=i.status==="blocked"||hn(o).length>=qc,y=S&&g,[b,x]=(0,yt.useState)({}),k=i.status==="results"?i.results:void 0;(0,yt.useEffect)(()=>{if(!l||!k||k.length===0)return;let L=[...new Set(k.map(Qh))].filter(E=>!(E in b));if(L.length===0)return;let D=!0;return l(L).then(E=>{D&&x(T=>({...T,...E}))}).catch(()=>{}),()=>{D=!1}},[k,l]),(0,yt.useEffect)(()=>{if(!y)return;function L(D){let E=c.current;E&&D.composedPath().includes(E)||p(!1)}return window.addEventListener("pointerdown",L,!0),()=>window.removeEventListener("pointerdown",L,!0)},[y]);function C(L){if(!t)return;let D=f[L.cardId]??"mainDeck",E=t(L,D);v({kind:E,text:v4[E](L.nameSecondary??L.namePrimary,D)})}return(0,A.jsxs)("div",{className:"lmde-search",role:"search",ref:c,children:[(0,A.jsxs)("span",{className:"lmde-search__field",children:[(0,A.jsx)(h4,{}),(0,A.jsx)("input",{type:"search",className:"lmde-search__input","aria-label":"Procure e adicione cartas ao deck",placeholder:m?"Adicionar":"Procure e adicione cartas ao deck",autoComplete:"off",spellCheck:!1,value:o,"aria-controls":y?u:void 0,"aria-expanded":g?y:void 0,onFocus:()=>p(!0),onPointerDown:()=>p(!0),onChange:L=>{p(!0),v(void 0),s(L.target.value)}})]}),y&&(0,A.jsxs)("div",{className:"lmde-search__panel",id:u,"aria-live":"polite",children:[i.status==="loading"&&(0,A.jsx)("p",{className:"lmde-search__message",children:"Buscando\u2026"}),i.status==="unavailable"&&(0,A.jsx)("p",{className:"lmde-search__message lmde-search__message--warning",children:"busca indispon\xEDvel: o LigaMagic respondeu de um jeito que a extens\xE3o n\xE3o reconhece."}),i.status==="blocked"&&(0,A.jsx)(b4,{reason:i.reason,openPage:e,onRetry:d}),i.status==="results"&&i.results.length===0&&(0,A.jsx)("p",{className:"lmde-search__message",children:"nenhuma carta encontrada"}),i.status==="results"&&i.results.length>0&&(0,A.jsx)("ul",{className:"lmde-search__results","aria-label":"Resultados da busca",children:i.results.map(L=>{let D=L.nameSecondary??L.namePrimary,E=f4(L,r),T=p4(b[Qh(L)]);return(0,A.jsxs)("li",{className:"lmde-search__result",children:[(0,A.jsxs)("span",{className:"lmde-search__names",children:[(0,A.jsxs)("span",{className:"lmde-search__title",children:[(0,A.jsx)("span",{className:"lmde-search__name",children:L.namePrimary}),T&&(0,A.jsx)(fn,{symbolGroups:T})]}),L.nameSecondary&&(0,A.jsx)("span",{className:"lmde-search__name-secondary",children:L.nameSecondary}),E.length>0&&(0,A.jsx)("span",{className:"lmde-search__presence",children:E.map(U=>(0,A.jsxs)("span",{className:"lmde-search__in-deck",children:[U.quantity,"\xD7 no ",Ze[U.zone]]},U.zone))})]}),t&&(0,A.jsxs)("span",{className:"lmde-search__add",children:[(0,A.jsx)("select",{className:"lmde-search__zone","aria-label":`Zona para ${D}`,value:f[L.cardId]??"mainDeck",onChange:U=>h(ve=>({...ve,[L.cardId]:U.target.value})),children:gn.map(U=>(0,A.jsx)("option",{value:U,children:Ze[U]},U))}),(0,A.jsx)("button",{type:"button",className:"lmde-search__add-button","aria-label":`Adicionar ${D}`,onClick:()=>C(L),children:"Adicionar"})]})]},L.cardId)})}),_&&(0,A.jsx)("p",{className:`lmde-search__feedback lmde-search__feedback--${_.kind}`,role:"status",children:_.text})]})]})}var qt=P(F(),1);var Wc=new Set(["comandante","comandanteParceiro"]),_4={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro"};function Jh(e){return`${_4[e]} j\xE1 tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`}var Xh=(e,t)=>e.trim().toLowerCase()===t.trim().toLowerCase();function ey(e,t,a,n=!0){if(Aa(t.name)||!n&&!Wc.has(a)){let r=e.find(l=>l.zone===a&&Xh(l.name,t.name));if(r)return{kind:"added",cards:e.map(l=>l.id===r.id?{...l,quantity:l.quantity+1}:l),cardId:r.id}}else if(n&&e.some(r=>Xh(r.name,t.name)))return{kind:"duplicate",cards:e,message:`${t.name} j\xE1 est\xE1 no deck.`};return Wc.has(a)&&e.some(r=>r.zone===a)?{kind:"rejected",cards:e,message:Jh(a)}:{kind:"added",cards:[...e,{...t,zone:a,quantity:1}],cardId:t.id}}function ty(e,t,a){let n=e.find(r=>r.id===t);return n?n.zone===a?{cards:e}:Wc.has(a)&&e.find(l=>l.zone===a&&l.id!==t)?{cards:e,error:Jh(a)}:{cards:e.map(r=>r.id===t?{...r,zone:a}:r)}:{cards:e,error:"Carta n\xE3o encontrada."}}function ay(e,t,a){let n=Math.max(0,Math.floor(a));return e.map(r=>r.id===t?{...r,quantity:n}:r)}function ny(e,t,a){return a!==void 0&&(Number.isNaN(a)||a<0)?e:e.map(n=>{if(n.id!==t)return n;let{manualPrice:r,...l}=n;return a===void 0?{...l,pageLowestPrice:void 0}:{...l,pageLowestPrice:a,manualPrice:!0}})}function ry(e,t){return e.filter(a=>a.id!==t)}function ly(e,t,a,n){let r=new Map(n.map((l,o)=>[l,o]));return e.map(l=>{let o=r.get(l.id);return o===void 0?l:{...l,customOrder:{axis:t,groupKey:a,rank:o}}})}function oy(e){return e.map(t=>{if(t.customOrder===void 0)return t;let{customOrder:a,...n}=t;return n})}var pe=e=>({kind:"scryfall",key:e}),Rl={kind:"none"};function ot(e,t,a,n,r){return{ligamagicId:e,label:t,legality:a,singleton:!0,cardCountCap:n,...r?{budgetCap:r}:{}}}function ne(e,t,a=Rl,n=!1){return{ligamagicId:e,label:t,legality:a,singleton:n}}var iy=[ne("1","Standard",pe("standard")),ne("3","Modern",pe("modern")),ne("4","Legacy",pe("legacy")),ne("5","Vintage",pe("vintage")),ot("6","Brawl",pe("standardbrawl"),59),ne("7","Block"),ne("8","Canadian Highlander",Rl,!0),ot("9","Commander",pe("commander"),99),ot("10","Duel Commander",pe("duel"),99),ne("11","Extended"),ne("12","Frontier"),ne("13","Highlander",Rl,!0),ne("14","Limited"),ne("15","Pauper",pe("pauper")),ne("16","Peasant"),ne("17","Silverblack"),ne("18","THG"),ot("19","Tiny Leaders",Rl,49),ne("20","Premodern",pe("premodern")),ne("21","Pioneer",pe("pioneer")),ne("22","Livre (Sem formato definido)"),ne("23","Historic",pe("historic")),ne("24","Conquest"),ot("25","Brawl Historic",pe("brawl"),99),ot("26","Leviathan Commander",pe("commander"),99),ne("27","Alchemy",pe("alchemy")),ne("28","Explorer"),ot("29","Oathbreaker",pe("oathbreaker"),59),ot("30","Commander 250",pe("commander"),99,250),ot("31","Duel Commander 500",{kind:"duel500-banlist"},99,500),ne("32","Atemporal",pe("timeless")),ne("33","Sacola 50"),ot("34","Commander 300",pe("commander"),99,300),ot("35","Commander 500",pe("commander"),99,500),ot("36","Competitive Brawl",Rl,99),ot("37","Commander 10",pe("commander"),99,10)],$c=new Map(iy.map(e=>[e.ligamagicId,e])),w4=e=>e.trim().toLowerCase().replace(/\s+/g," "),sy=new Map(iy.map(e=>[w4(e.label),e]));sy.set("commander 500 duel",$c.get("31"));sy.set("livre",$c.get("22"));var dy=$c.get("35");var cy=[{name:"Plains",typeLine:"Basic Land \u2014 Plains",colorIdentity:["W"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"09ac862f-0a51-44dd-b86f-9412b8218b13",imageUrl:"https://cards.scryfall.io/normal/front/0/9/09ac862f-0a51-44dd-b86f-9412b8218b13.jpg?1791578423"},{name:"Mountain",typeLine:"Basic Land \u2014 Mountain",colorIdentity:["R"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"85177bd7-6c50-48da-b692-ae5fe7bd357c",imageUrl:"https://cards.scryfall.io/normal/front/8/5/85177bd7-6c50-48da-b692-ae5fe7bd357c.jpg?1791578439"},{name:"Wastes",typeLine:"Basic Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"baf8f4f2-9f25-4cd2-8d78-1041e134aeac",imageUrl:"https://cards.scryfall.io/normal/front/b/a/baf8f4f2-9f25-4cd2-8d78-1041e134aeac.jpg?1783906001"},{name:"Exotic Orchard",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0a4a51a3-fb8b-4611-8f94-fbcab547423c",imageUrl:"https://cards.scryfall.io/normal/front/0/a/0a4a51a3-fb8b-4611-8f94-fbcab547423c.jpg?1793021293"},{name:"Reliquary Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"13caa07e-3b72-4ee2-92c6-f119d02341f9",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13caa07e-3b72-4ee2-92c6-f119d02341f9.jpg?1793112056"},{name:"Terramorphic Expanse",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"58ebd718-982d-4370-b4af-ef49b978d97d",imageUrl:"https://cards.scryfall.io/normal/front/5/8/58ebd718-982d-4370-b4af-ef49b978d97d.jpg?1793021389"},{name:"Myriad Landscape",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"a0e2098f-1d94-491a-a7e9-a45a9f69e3a8",imageUrl:"https://cards.scryfall.io/normal/front/a/0/a0e2098f-1d94-491a-a7e9-a45a9f69e3a8.jpg?1783906009"},{name:"Ash Barrens",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e8510205-4baa-4f1c-bf64-5d931e2ddf48",imageUrl:"https://cards.scryfall.io/normal/front/e/8/e8510205-4baa-4f1c-bf64-5d931e2ddf48.jpg?1783904155"},{name:"Bojuka Bog",typeLine:"Land",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"55b5b094-9d2d-4d96-b90c-78fecdae725a",imageUrl:"https://cards.scryfall.io/normal/front/5/5/55b5b094-9d2d-4d96-b90c-78fecdae725a.jpg?1783903734"},{name:"Thriving Grove",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"eef65ebc-12d6-4438-a908-2a0c28329124",imageUrl:"https://cards.scryfall.io/normal/front/e/e/eef65ebc-12d6-4438-a908-2a0c28329124.jpg?1783903090"},{name:"Opulent Palace",typeLine:"Land",colorIdentity:["B","G","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f0001153-dbcb-44e5-99be-2c186c9b10b0",imageUrl:"https://cards.scryfall.io/normal/front/f/0/f0001153-dbcb-44e5-99be-2c186c9b10b0.jpg?1783904523"},{name:"Jungle Hollow",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"ea13440b-3f7b-4182-9541-27c1fa3121e5",imageUrl:"https://cards.scryfall.io/normal/front/e/a/ea13440b-3f7b-4182-9541-27c1fa3121e5.jpg?1783907280"},{name:"Dismal Backwater",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"082b52c9-c46e-44d3-b723-546ba528e07b",imageUrl:"https://cards.scryfall.io/normal/front/0/8/082b52c9-c46e-44d3-b723-546ba528e07b.jpg?1783907280"},{name:"Simic Growth Chamber",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"212d97c5-c144-483b-b42e-00623477e928",imageUrl:"https://cards.scryfall.io/normal/front/2/1/212d97c5-c144-483b-b42e-00623477e928.jpg?1783909568"},{name:"Golgari Rot Farm",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"42486edd-24b7-4299-84fa-50559917b2a8",imageUrl:"https://cards.scryfall.io/normal/front/4/2/42486edd-24b7-4299-84fa-50559917b2a8.jpg?1783904527"},{name:"Dimir Aqueduct",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"84bf9d60-64b8-4209-acfe-e07eefc6bf1f",imageUrl:"https://cards.scryfall.io/normal/front/8/4/84bf9d60-64b8-4209-acfe-e07eefc6bf1f.jpg?1783909578"},{name:"Temple of Malady",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"1ca36218-db87-4e44-8606-2a516504ed20",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1ca36218-db87-4e44-8606-2a516504ed20.jpg?1783903717"},{name:"Temple of Deceit",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e18748ce-e52e-4cd1-89d4-cd2578a0d574",imageUrl:"https://cards.scryfall.io/normal/front/e/1/e18748ce-e52e-4cd1-89d4-cd2578a0d574.jpg?1783908897"},{name:"Sunken Hollow",typeLine:"Land \u2014 Island Swamp",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"af0eb74d-c203-42ea-a24f-c70429b3e4c3",imageUrl:"https://cards.scryfall.io/normal/front/a/f/af0eb74d-c203-42ea-a24f-c70429b3e4c3.jpg?1793021388"},{name:"Command Beacon",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e537cbf9-1e27-48bf-bb52-97daf3e5b41d",imageUrl:"https://cards.scryfall.io/normal/front/e/5/e537cbf9-1e27-48bf-bb52-97daf3e5b41d.jpg?1793111989"},{name:"Mind Stone",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"091600ae-6578-4353-8e0f-d170f555bcd0",imageUrl:"https://cards.scryfall.io/normal/front/0/9/091600ae-6578-4353-8e0f-d170f555bcd0.jpg?1793965409",manaCost:["2"]},{name:"Fellwar Stone",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"3ef87948-0ad9-4757-a692-2262c8e24367",imageUrl:"https://cards.scryfall.io/normal/front/3/e/3ef87948-0ad9-4757-a692-2262c8e24367.jpg?1785759354",manaCost:["2"]},{name:"Thought Vessel",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"df44b703-e025-480d-9c7b-55873407bdf4",imageUrl:"https://cards.scryfall.io/normal/front/d/f/df44b703-e025-480d-9c7b-55873407bdf4.jpg?1793111967",manaCost:["2"]},{name:"Wayfarer's Bauble",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"7ccf086d-6ea2-4222-a7c1-325c22587ed6",imageUrl:"https://cards.scryfall.io/normal/front/7/c/7ccf086d-6ea2-4222-a7c1-325c22587ed6.jpg?1793021232",manaCost:["1"]},{name:"Commander's Sphere",typeLine:"Artifact",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"a145fe99-1cca-45c6-aa7e-ec5d8a7bcd13",imageUrl:"https://cards.scryfall.io/normal/front/a/1/a145fe99-1cca-45c6-aa7e-ec5d8a7bcd13.jpg?1793021131",manaCost:["3"]},{name:"Simic Signet",typeLine:"Artifact",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"bf222c78-f12e-4857-93da-fade99c740b8",imageUrl:"https://cards.scryfall.io/normal/front/b/f/bf222c78-f12e-4857-93da-fade99c740b8.jpg?1783909583",manaCost:["2"]},{name:"Golgari Signet",typeLine:"Artifact",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"95103b4c-d0c0-40fa-9ddd-c7416455ca0c",imageUrl:"https://cards.scryfall.io/normal/front/9/5/95103b4c-d0c0-40fa-9ddd-c7416455ca0c.jpg?1783909585",manaCost:["2"]},{name:"Dimir Signet",typeLine:"Artifact",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0862060d-3198-4eeb-af8c-efeb27f42a99",imageUrl:"https://cards.scryfall.io/normal/front/0/8/0862060d-3198-4eeb-af8c-efeb27f42a99.jpg?1789599833",manaCost:["2"]},{name:"Skullclamp",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"banned",legacy:"banned",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"banned"},scryfallId:"e1da8b79-249b-439a-a0ad-c8784bd716df",imageUrl:"https://cards.scryfall.io/normal/front/e/1/e1da8b79-249b-439a-a0ad-c8784bd716df.jpg?1793021175",manaCost:["1"]},{name:"Solemn Simulacrum",typeLine:"Artifact Creature \u2014 Golem",colorIdentity:[],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"daafd816-f7c1-4630-9e5c-a1e5db570a35",imageUrl:"https://cards.scryfall.io/normal/front/d/a/daafd816-f7c1-4630-9e5c-a1e5db570a35.jpg?1783903212",manaCost:["4"]},{name:"Burnished Hart",typeLine:"Artifact Creature \u2014 Elk",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"65ebbff0-fbe6-4310-a33f-e00bb2534979",imageUrl:"https://cards.scryfall.io/normal/front/6/5/65ebbff0-fbe6-4310-a33f-e00bb2534979.jpg?1783909049",manaCost:["3"]},{name:"Darksteel Ingot",typeLine:"Artifact",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"f279fcf1-e4f5-4873-9d73-8d62e0343b81",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f279fcf1-e4f5-4873-9d73-8d62e0343b81.jpg?1783911890",manaCost:["3"]},{name:"Whispersilk Cloak",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"a3f31ac4-09ca-4712-a311-50d28824bfad",imageUrl:"https://cards.scryfall.io/normal/front/a/3/a3f31ac4-09ca-4712-a311-50d28824bfad.jpg?1783903208",manaCost:["3"]},{name:"Mithril Coat",typeLine:"Legendary Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec",imageUrl:"https://cards.scryfall.io/normal/front/0/f/0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec.jpg?1783916237",manaCost:["3"]},{name:"Birds of Paradise",typeLine:"Creature \u2014 Bird",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"492c2f9a-51e7-4e0f-9899-23bf43ea988b",imageUrl:"https://cards.scryfall.io/normal/front/4/9/492c2f9a-51e7-4e0f-9899-23bf43ea988b.jpg?1783903230",manaCost:["G"]},{name:"Craterhoof Behemoth",typeLine:"Creature \u2014 Beast",colorIdentity:["G"],cmc:8,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"276f5cee-a501-4658-bd4d-7a044bf1ccbc",imageUrl:"https://cards.scryfall.io/normal/front/2/7/276f5cee-a501-4658-bd4d-7a044bf1ccbc.jpg?1783907345",manaCost:["5","G","G","G"]},{name:"Cultivate",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba",imageUrl:"https://cards.scryfall.io/normal/front/a/7/a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba.jpg?1793281380",manaCost:["2","G"]},{name:"Kodama's Reach",typeLine:"Sorcery \u2014 Arcane",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"90c423cc-1264-4067-9c50-e7c88c68ef2d",imageUrl:"https://cards.scryfall.io/normal/front/9/0/90c423cc-1264-4067-9c50-e7c88c68ef2d.jpg?1783904544",manaCost:["2","G"]},{name:"Rampant Growth",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"099c081d-06ae-4ca5-ab3b-f70d01509258",imageUrl:"https://cards.scryfall.io/normal/front/0/9/099c081d-06ae-4ca5-ab3b-f70d01509258.jpg?1793281421",manaCost:["1","G"]},{name:"Farseek",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"dde15e36-ad2d-4438-9b51-78a04bc80779",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dde15e36-ad2d-4438-9b51-78a04bc80779.jpg?1793281387",manaCost:["1","G"]},{name:"Nature's Lore",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"6a55cafa-cb5c-482c-b3c9-1b1f4f0c698d",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a55cafa-cb5c-482c-b3c9-1b1f4f0c698d.jpg?1793281413",manaCost:["1","G"]},{name:"Three Visits",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"99bf792f-963e-4509-8d3c-7db129c6a77f",imageUrl:"https://cards.scryfall.io/normal/front/9/9/99bf792f-963e-4509-8d3c-7db129c6a77f.jpg?1783903227",manaCost:["1","G"]},{name:"Harmonize",typeLine:"Sorcery",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"4e9c9e24-7f41-402c-b346-e553cee90c58",imageUrl:"https://cards.scryfall.io/normal/front/4/e/4e9c9e24-7f41-402c-b346-e553cee90c58.jpg?1793281397",manaCost:["2","G","G"]},{name:"Eternal Witness",typeLine:"Creature \u2014 Human Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"39704000-65d3-4d39-849e-a3b617376bbc",imageUrl:"https://cards.scryfall.io/normal/front/3/9/39704000-65d3-4d39-849e-a3b617376bbc.jpg?1783915632",manaCost:["1","G","G"]},{name:"Elvish Visionary",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"6d2f4a37-453f-4a2c-bfba-2d1227394c90",imageUrl:"https://cards.scryfall.io/normal/front/6/d/6d2f4a37-453f-4a2c-bfba-2d1227394c90.jpg?1785497604",manaCost:["1","G"]},{name:"Wood Elves",typeLine:"Creature \u2014 Elf Scout",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"2476e42b-b209-4207-8ed9-cb668f89b218",imageUrl:"https://cards.scryfall.io/normal/front/2/4/2476e42b-b209-4207-8ed9-cb668f89b218.jpg?1783902784",manaCost:["2","G"]},{name:"Sakura-Tribe Elder",typeLine:"Creature \u2014 Snake Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"7a8b1c49-8594-426d-b585-41140235bb0e",imageUrl:"https://cards.scryfall.io/normal/front/7/a/7a8b1c49-8594-426d-b585-41140235bb0e.jpg?1783903761",manaCost:["1","G"]},{name:"Beast Whisperer",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"daf4bcd2-3ae4-4803-9ea1-3bcc3de5ca59",imageUrl:"https://cards.scryfall.io/normal/front/d/a/daf4bcd2-3ae4-4803-9ea1-3bcc3de5ca59.jpg?1783912531",manaCost:["2","G","G"]},{name:"Guardian Project",typeLine:"Enchantment",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"5e45740f-a38a-4c73-9f81-0741aa98767b",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5e45740f-a38a-4c73-9f81-0741aa98767b.jpg?1793281390",manaCost:["3","G"]},{name:"Return of the Wildspeaker",typeLine:"Instant",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"2fa1dac5-51ba-403e-b48b-d2c0d23a8146",imageUrl:"https://cards.scryfall.io/normal/front/2/f/2fa1dac5-51ba-403e-b48b-d2c0d23a8146.jpg?1783904544",manaCost:["4","G"]},{name:"Heroic Intervention",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"2ed6abbe-3ec0-48a9-94ad-e62660a63de0",imageUrl:"https://cards.scryfall.io/normal/front/2/e/2ed6abbe-3ec0-48a9-94ad-e62660a63de0.jpg?1793281401",manaCost:["1","G"]},{name:"Krosan Grip",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d3571dee-7b90-4c0c-abc7-59b515ffa129",imageUrl:"https://cards.scryfall.io/normal/front/d/3/d3571dee-7b90-4c0c-abc7-59b515ffa129.jpg?1783927533",manaCost:["2","G"]},{name:"Nature's Claim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d24b6640-ef2f-4c92-beb3-afdf78f9c2d5",imageUrl:"https://cards.scryfall.io/normal/front/d/2/d24b6640-ef2f-4c92-beb3-afdf78f9c2d5.jpg?1783935517",manaCost:["G"]},{name:"Regrowth",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d771fc5d-b9a1-4637-8241-3f54616b64af",imageUrl:"https://cards.scryfall.io/normal/front/d/7/d771fc5d-b9a1-4637-8241-3f54616b64af.jpg?1783933093",manaCost:["1","G"]},{name:"Sylvan Library",typeLine:"Enchantment",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"6ada256f-2e55-4c1f-b4d3-d7b10b498956",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ada256f-2e55-4c1f-b4d3-d7b10b498956.jpg?1783918436",manaCost:["1","G"]},{name:"Elvish Champion",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"ad42a3fd-21ae-49cf-b11d-3700835f2f96",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad42a3fd-21ae-49cf-b11d-3700835f2f96.jpg?1783943003",manaCost:["1","G","G"]},{name:"Elvish Warmaster",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"58da074a-a776-4e3f-be04-9e7f18320ae1",imageUrl:"https://cards.scryfall.io/normal/front/5/8/58da074a-a776-4e3f-be04-9e7f18320ae1.jpg?1783928215",manaCost:["1","G"]},{name:"Heritage Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"57948c65-4324-42bc-97ae-7cc700eb3817",imageUrl:"https://cards.scryfall.io/normal/front/5/7/57948c65-4324-42bc-97ae-7cc700eb3817.jpg?1783937566",manaCost:["G"]},{name:"Nettle Sentinel",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"3f290ed2-d1a8-4a90-a3a7-8240652dc109",imageUrl:"https://cards.scryfall.io/normal/front/3/f/3f290ed2-d1a8-4a90-a3a7-8240652dc109.jpg?1783935125",manaCost:["G"]},{name:"Wellwisher",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"19dbbecb-b4d0-49d2-b36e-58279e051c5c",imageUrl:"https://cards.scryfall.io/normal/front/1/9/19dbbecb-b4d0-49d2-b36e-58279e051c5c.jpg?1783936238",manaCost:["1","G"]},{name:"Elvish Piper",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1a8e47b9-6735-4e46-b3fd-ac69edc39745",imageUrl:"https://cards.scryfall.io/normal/front/1/a/1a8e47b9-6735-4e46-b3fd-ac69edc39745.jpg?1783935132",manaCost:["3","G"]},{name:"Joraga Treespeaker",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"leveler",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"1132218d-56cd-441e-9006-df3c50344491",imageUrl:"https://cards.scryfall.io/normal/front/1/1/1132218d-56cd-441e-9006-df3c50344491.jpg?1783941963",manaCost:["G"]},{name:"Llanowar Tribe",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"407c1b95-dc0c-4154-a441-fe25537df45c",imageUrl:"https://cards.scryfall.io/normal/front/4/0/407c1b95-dc0c-4154-a441-fe25537df45c.jpg?1783928313",manaCost:["G","G","G"]},{name:"Ezuri's Predation",typeLine:"Sorcery",colorIdentity:["G"],cmc:8,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"9a6cd6f6-ae6e-4a77-95ca-64c6882357d5",imageUrl:"https://cards.scryfall.io/normal/front/9/a/9a6cd6f6-ae6e-4a77-95ca-64c6882357d5.jpg?1783909607",manaCost:["5","G","G","G"]},{name:"Pathbreaker Ibex",typeLine:"Creature \u2014 Goat",colorIdentity:["G"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"4608ea44-e1b2-42de-a0a2-e6d6d24d89d0",imageUrl:"https://cards.scryfall.io/normal/front/4/6/4608ea44-e1b2-42de-a0a2-e6d6d24d89d0.jpg?1783936252",manaCost:["4","G","G"]},{name:"Overrun",typeLine:"Sorcery",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1d8e9cbb-8bf4-4a48-a58e-79deb3abdf7f",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8e9cbb-8bf4-4a48-a58e-79deb3abdf7f.jpg?1783909056",manaCost:["2","G","G","G"]},{name:"Tamiyo's Safekeeping",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fd4b7ee2-de65-4288-872d-486065a4f226",imageUrl:"https://cards.scryfall.io/normal/front/f/d/fd4b7ee2-de65-4288-872d-486065a4f226.jpg?1783923839",manaCost:["G"]},{name:"Brainstorm",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"banned",predh:"legal",tlr:"legal"},scryfallId:"1ede3080-8c47-48a0-b757-92c3fa91fac0",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ede3080-8c47-48a0-b757-92c3fa91fac0.jpg?1793281332",manaCost:["U"]},{name:"Ponder",typeLine:"Sorcery",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"banned",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0cb673af-dae0-478c-a5d3-b697338f6c0e",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0cb673af-dae0-478c-a5d3-b697338f6c0e.jpg?1793281344",manaCost:["U"]},{name:"Preordain",typeLine:"Sorcery",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"dd29a0e5-c1de-4e8a-8866-715e9f9cde1f",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd29a0e5-c1de-4e8a-8866-715e9f9cde1f.jpg?1783907099",manaCost:["U"]},{name:"Opt",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"bbc99a51-1501-4525-a3cc-f48249b64bed",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bbc99a51-1501-4525-a3cc-f48249b64bed.jpg?1783907102",manaCost:["U"]},{name:"Rhystic Study",typeLine:"Enchantment",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"banned",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b.jpg?1783919146",manaCost:["2","U"]},{name:"Mystic Remora",typeLine:"Enchantment",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"banned",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"40140991-cffa-4b52-9a25-37e9a8aa9ddd",imageUrl:"https://cards.scryfall.io/normal/front/4/0/40140991-cffa-4b52-9a25-37e9a8aa9ddd.jpg?1783918491",manaCost:["U"]},{name:"Swan Song",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"83d0b761-d694-4232-9f40-5bd8c82a05f1",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83d0b761-d694-4232-9f40-5bd8c82a05f1.jpg?1783906053",manaCost:["U"]},{name:"Pongify",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"299aa687-97a4-4fdd-8e73-2069e20fae43",imageUrl:"https://cards.scryfall.io/normal/front/2/9/299aa687-97a4-4fdd-8e73-2069e20fae43.jpg?1793111884",manaCost:["U"]},{name:"Rapid Hybridization",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"ccda5bda-5afd-4548-bd48-12c780bfa68b",imageUrl:"https://cards.scryfall.io/normal/front/c/c/ccda5bda-5afd-4548-bd48-12c780bfa68b.jpg?1783903791",manaCost:["U"]},{name:"Cyclonic Rift",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe",imageUrl:"https://cards.scryfall.io/normal/front/d/f/dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe.jpg?1783913339",manaCost:["1","U"]},{name:"Mulldrifter",typeLine:"Creature \u2014 Elemental",colorIdentity:["U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"3de308cc-14ac-407e-99e7-568572ecd0e7",imageUrl:"https://cards.scryfall.io/normal/front/3/d/3de308cc-14ac-407e-99e7-568572ecd0e7.jpg?1783904564",manaCost:["4","U"]},{name:"Talrand, Sky Summoner",typeLine:"Legendary Creature \u2014 Merfolk Wizard",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"1be3ed47-072e-481a-b3d9-dc232ac4b24f",imageUrl:"https://cards.scryfall.io/normal/front/1/b/1be3ed47-072e-481a-b3d9-dc232ac4b24f.jpg?1783911937",manaCost:["2","U","U"]},{name:"Reconnaissance Mission",typeLine:"Enchantment",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"9fdd83d4-b473-498f-b45e-174f025e1259",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fdd83d4-b473-498f-b45e-174f025e1259.jpg?1783903238",manaCost:["2","U","U"]},{name:"Fierce Guardianship",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"banned"},scryfallId:"f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc",imageUrl:"https://cards.scryfall.io/normal/front/f/7/f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc.jpg?1783915698",manaCost:["2","U"]},{name:"Memory Lapse",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"30202613-d05f-4f47-af97-d0b75ccac293",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30202613-d05f-4f47-af97-d0b75ccac293.jpg?1783937610",manaCost:["1","U"]},{name:"Impulse",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"3ec50625-5e14-4fd0-9a96-86f195342695",imageUrl:"https://cards.scryfall.io/normal/front/3/e/3ec50625-5e14-4fd0-9a96-86f195342695.jpg?1783918491",manaCost:["1","U"]},{name:"Demonic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"restricted",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"banned",pauper:"not_legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"banned"},scryfallId:"a24b4cb6-cebb-428b-8654-74347a6a8d63",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a24b4cb6-cebb-428b-8654-74347a6a8d63.jpg?1783915679",manaCost:["1","B"]},{name:"Vampiric Tutor",typeLine:"Instant",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"restricted",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"banned",pauper:"not_legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"banned",predh:"legal",tlr:"banned"},scryfallId:"34a0203f-9cce-43a4-9cb7-8ce6647895cd",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34a0203f-9cce-43a4-9cb7-8ce6647895cd.jpg?1796038383",manaCost:["B"]},{name:"Phyrexian Arena",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"0784b6f0-9ebf-43d2-ba0f-a6bc93ba0c48",imageUrl:"https://cards.scryfall.io/normal/front/0/7/0784b6f0-9ebf-43d2-ba0f-a6bc93ba0c48.jpg?1783909072",manaCost:["1","B","B"]},{name:"Night's Whisper",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"8c8f954b-0da2-412c-ad7a-86225bb330ea",imageUrl:"https://cards.scryfall.io/normal/front/8/c/8c8f954b-0da2-412c-ad7a-86225bb330ea.jpg?1793197480",manaCost:["1","B"]},{name:"Sign in Blood",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"b89d9372-8682-4a61-a003-8bccfbb6cbb4",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b89d9372-8682-4a61-a003-8bccfbb6cbb4.jpg?1783909613",manaCost:["B","B"]},{name:"Read the Bones",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f411a143-2580-4358-b46e-d390cdba965f",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f411a143-2580-4358-b46e-d390cdba965f.jpg?1783908713",manaCost:["2","B"]},{name:"Toxic Deluge",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"1df2c2a6-94a9-4365-9bd5-dd5f2854c562",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1df2c2a6-94a9-4365-9bd5-dd5f2854c562.jpg?1793023039",manaCost:["2","B"]},{name:"Feed the Swarm",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"2246c098-1071-4cc3-a60a-802406e2827b",imageUrl:"https://cards.scryfall.io/normal/front/2/2/2246c098-1071-4cc3-a60a-802406e2827b.jpg?1783904770",manaCost:["1","B"]},{name:"Deadly Rollick",typeLine:"Instant",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"0e13f735-54fa-42b6-aea4-ced33811d7d4",imageUrl:"https://cards.scryfall.io/normal/front/0/e/0e13f735-54fa-42b6-aea4-ced33811d7d4.jpg?1783915679",manaCost:["3","B"]},{name:"Viscera Seer",typeLine:"Creature \u2014 Vampire Wizard",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"f511830b-1c1f-4d30-aa5d-4314726d142e",imageUrl:"https://cards.scryfall.io/normal/front/f/5/f511830b-1c1f-4d30-aa5d-4314726d142e.jpg?1783903780",manaCost:["B"]},{name:"Village Rites",typeLine:"Instant",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"42ed35e9-51cd-468a-86a9-9412553cf50d",imageUrl:"https://cards.scryfall.io/normal/front/4/2/42ed35e9-51cd-468a-86a9-9412553cf50d.jpg?1783908135",manaCost:["B"]},{name:"Grave Pact",typeLine:"Enchantment",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"f5a4970b-2ba6-4c91-a301-369369cdf360",imageUrl:"https://cards.scryfall.io/normal/front/f/5/f5a4970b-2ba6-4c91-a301-369369cdf360.jpg?1783915673",manaCost:["1","B","B","B"]},{name:"Animate Dead",typeLine:"Enchantment \u2014 Aura",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"cc0c2bab-4392-4e7b-9d14-2901f4ffbae8",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc0c2bab-4392-4e7b-9d14-2901f4ffbae8.jpg?1783903787",manaCost:["1","B"]},{name:"Reanimate",typeLine:"Sorcery",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"banned",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"368b6903-5fc4-43e7-bd44-46b8107c8bb4",imageUrl:"https://cards.scryfall.io/normal/front/3/6/368b6903-5fc4-43e7-bd44-46b8107c8bb4.jpg?1783909614",manaCost:["B"]},{name:"Gray Merchant of Asphodel",typeLine:"Creature \u2014 Zombie",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"00d001d0-fd29-4b7c-9d0e-9131b995f910",imageUrl:"https://cards.scryfall.io/normal/front/0/0/00d001d0-fd29-4b7c-9d0e-9131b995f910.jpg?1783909617",manaCost:["3","B","B"]},{name:"Bloodline Pretender",typeLine:"Artifact Creature \u2014 Shapeshifter",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"73f2d0bb-f6d6-4073-8959-31643f3b2bb6",imageUrl:"https://cards.scryfall.io/normal/front/7/3/73f2d0bb-f6d6-4073-8959-31643f3b2bb6.jpg?1783917119",manaCost:["3"]},{name:"Swords to Plowshares",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"4645eebf-c9fc-4ee7-b646-61dc1205b4b0",imageUrl:"https://cards.scryfall.io/normal/front/4/6/4645eebf-c9fc-4ee7-b646-61dc1205b4b0.jpg?1793111861",manaCost:["W"]},{name:"Path to Exile",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"cba7cf86-a9e7-4022-bb46-d9b0f136f3ca",imageUrl:"https://cards.scryfall.io/normal/front/c/b/cba7cf86-a9e7-4022-bb46-d9b0f136f3ca.jpg?1793197463",manaCost:["W"]},{name:"Wrath of God",typeLine:"Sorcery",colorIdentity:["W"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1eac116d-bc78-4585-8b97-2775c3d0bdb4",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1eac116d-bc78-4585-8b97-2775c3d0bdb4.jpg?1793281330",manaCost:["2","W","W"]},{name:"Smothering Tithe",typeLine:"Enchantment",colorIdentity:["W"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"861b5889-0183-4bee-afeb-a4b2aa700a8e",imageUrl:"https://cards.scryfall.io/normal/front/8/6/861b5889-0183-4bee-afeb-a4b2aa700a8e.jpg?1783915712",manaCost:["3","W"]},{name:"Esper Sentinel",typeLine:"Artifact Creature \u2014 Human Soldier",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f3537373-ef54-4578-9d05-6216420ee349",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3537373-ef54-4578-9d05-6216420ee349.jpg?1783926893",manaCost:["W"]},{name:"Generous Gift",typeLine:"Instant",colorIdentity:["W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"c3f9b454-97e9-4c77-b37a-e974221ae385",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3f9b454-97e9-4c77-b37a-e974221ae385.jpg?1783903247",manaCost:["2","W"]},{name:"Enlightened Tutor",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"1c9675fb-1a89-420f-aea8-50e0642f549c",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1c9675fb-1a89-420f-aea8-50e0642f549c.jpg?1783918516",manaCost:["W"]},{name:"Teferi's Protection",typeLine:"Instant",colorIdentity:["W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"483fa1cb-1e35-44f2-a143-98c0f107f5ca",imageUrl:"https://cards.scryfall.io/normal/front/4/8/483fa1cb-1e35-44f2-a143-98c0f107f5ca.jpg?1783921926",manaCost:["2","W"]},{name:"Lightning Bolt",typeLine:"Instant",colorIdentity:["R"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"7673784e-db4b-43a1-8d55-1bb9fc1e284f",imageUrl:"https://cards.scryfall.io/normal/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",manaCost:["R"]},{name:"Chaos Warp",typeLine:"Instant",colorIdentity:["R"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fb8d8106-b9bd-405c-886e-72fc301c65e1",imageUrl:"https://cards.scryfall.io/normal/front/f/b/fb8d8106-b9bd-405c-886e-72fc301c65e1.jpg?1787743253",manaCost:["2","R"]},{name:"Blasphemous Act",typeLine:"Sorcery",colorIdentity:["R"],cmc:9,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"7d4b1d44-126e-4987-9a9f-f0f9627a09cb",imageUrl:"https://cards.scryfall.io/normal/front/7/d/7d4b1d44-126e-4987-9a9f-f0f9627a09cb.jpg?1783903234",manaCost:["8","R"]},{name:"Jeska's Will",typeLine:"Sorcery",colorIdentity:["R"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"99e0c371-1024-4432-9fd9-3bc29c8d38e4",imageUrl:"https://cards.scryfall.io/normal/front/9/9/99e0c371-1024-4432-9fd9-3bc29c8d38e4.jpg?1783912996",manaCost:["2","R"]},{name:"Dockside Extortionist",typeLine:"Creature \u2014 Goblin Pirate",colorIdentity:["R"],cmc:2,layout:"normal",legalInCommander:!1,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"banned",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b.jpg?1783921889",manaCost:["1","R"]},{name:"Faithless Looting",typeLine:"Sorcery",colorIdentity:["R"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fc019ffa-4461-4f3d-ab8d-e4d20e77ca0c",imageUrl:"https://cards.scryfall.io/normal/front/f/c/fc019ffa-4461-4f3d-ab8d-e4d20e77ca0c.jpg?1783903774",manaCost:["R"]},{name:"Growth Spiral",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"4e518ba7-371d-4996-bebb-9f618e02db63",imageUrl:"https://cards.scryfall.io/normal/front/4/e/4e518ba7-371d-4996-bebb-9f618e02db63.jpg?1793281444",manaCost:["G","U"]},{name:"Mystic Snake",typeLine:"Creature \u2014 Snake",colorIdentity:["G","U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"2d4bacd1-b602-4bcc-9aea-1229949a7d20",imageUrl:"https://cards.scryfall.io/normal/front/2/d/2d4bacd1-b602-4bcc-9aea-1229949a7d20.jpg?1783935114",manaCost:["1","G","U","U"]},{name:"Kruphix, God of Horizons",typeLine:"Legendary Enchantment Creature \u2014 God",colorIdentity:["G","U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"27427233-da58-45af-ade8-e0727929efaa",imageUrl:"https://cards.scryfall.io/normal/front/2/7/27427233-da58-45af-ade8-e0727929efaa.jpg?1783939404",manaCost:["3","G","U"]},{name:"Tatyova, Benthic Druid",typeLine:"Legendary Creature \u2014 Merfolk Druid",colorIdentity:["G","U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"eabc978a-0666-472d-bdc6-d4b29d29eca4",imageUrl:"https://cards.scryfall.io/normal/front/e/a/eabc978a-0666-472d-bdc6-d4b29d29eca4.jpg?1783909051",manaCost:["3","G","U"]},{name:"Pest Infestation",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"c9b8626d-d3d8-4460-9adf-112f48f173f6",imageUrl:"https://cards.scryfall.io/normal/front/c/9/c9b8626d-d3d8-4460-9adf-112f48f173f6.jpg?1783903762",manaCost:["X","X","G"]},{name:"Deathrite Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"banned",legacy:"banned",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"cfdb1c47-14be-491f-88b3-bed03489dbc5",imageUrl:"https://cards.scryfall.io/normal/front/c/f/cfdb1c47-14be-491f-88b3-bed03489dbc5.jpg?1783913292",manaCost:["BG"]},{name:"Grim Flayer",typeLine:"Creature \u2014 Human Warrior",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"b29e5af4-feb6-485a-a631-bfc42fa1b13a",imageUrl:"https://cards.scryfall.io/normal/front/b/2/b29e5af4-feb6-485a-a631-bfc42fa1b13a.jpg?1783909593",manaCost:["B","G"]},{name:"Meren of Clan Nel Toth",typeLine:"Legendary Creature \u2014 Human Shaman",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"508b1442-bf2c-4ad6-9bcf-bd894e081ab6",imageUrl:"https://cards.scryfall.io/normal/front/5/0/508b1442-bf2c-4ad6-9bcf-bd894e081ab6.jpg?1783907026",manaCost:["2","B","G"]},{name:"Glissa, the Traitor",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"755e0fbf-4f00-4b05-a535-27e78e96d6b6",imageUrl:"https://cards.scryfall.io/normal/front/7/5/755e0fbf-4f00-4b05-a535-27e78e96d6b6.jpg?1783941371",manaCost:["B","G","G"]},{name:"Baleful Strix",typeLine:"Artifact Creature \u2014 Bird",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"be8439e6-f779-49f0-806a-b04995697a6a",imageUrl:"https://cards.scryfall.io/normal/front/b/e/be8439e6-f779-49f0-806a-b04995697a6a.jpg?1783911902",manaCost:["U","B"]},{name:"Notion Thief",typeLine:"Creature \u2014 Human Rogue",colorIdentity:["B","U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"f675f509-4343-4568-96dd-265626cb6c2b",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f675f509-4343-4568-96dd-265626cb6c2b.jpg?1783929456",manaCost:["2","U","B"]},{name:"Tasigur, the Golden Fang",typeLine:"Legendary Creature \u2014 Human Shaman",colorIdentity:["B","G","U"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"175ad810-3cdd-43c7-99a9-8a2e8ad6dbae",imageUrl:"https://cards.scryfall.io/normal/front/1/7/175ad810-3cdd-43c7-99a9-8a2e8ad6dbae.jpg?1783907079",manaCost:["5","B"]},{name:"Muldrotha, the Gravetide",typeLine:"Legendary Creature \u2014 Elemental Avatar",colorIdentity:["B","G","U"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"705b4d97-2f50-47f7-9053-d748f4337553",imageUrl:"https://cards.scryfall.io/normal/front/7/0/705b4d97-2f50-47f7-9053-d748f4337553.jpg?1783904538",manaCost:["3","B","G","U"]},{name:"Sultai Charm",typeLine:"Instant",colorIdentity:["B","G","U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"72af6c1f-33a0-4e02-95b7-74ecaa6a6d87",imageUrl:"https://cards.scryfall.io/normal/front/7/2/72af6c1f-33a0-4e02-95b7-74ecaa6a6d87.jpg?1783921405",manaCost:["B","G","U"]},{name:"Kaya's Guile",typeLine:"Instant",colorIdentity:["B","W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"179bd74b-c458-49d6-90ac-6075454e43dd",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179bd74b-c458-49d6-90ac-6075454e43dd.jpg?1783933081",manaCost:["1","W","B"]}];var uy="symbols";function Gi(e){return`cards/${e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}.jpg`}var my=cy.map(e=>({...e,imageUrl:Gi(e.name)})),k4=8,C4=150,gy=async e=>{await new Promise(a=>setTimeout(a,C4));let t=hn(e);return{kind:"ok",results:my.filter(a=>a.name.toLowerCase().includes(t)).slice(0,k4).map((a,n)=>({cardId:n+1,namePrimary:a.name}))}};function Hc(e){let t=my.find(a=>a.name===e);return t?{status:"ok",card:t}:{status:"not-found"}}async function py(e){return Object.fromEntries(e.map(t=>[t,Hc(t)]))}var fy=[{id:"demo-card-1",name:"Thranduil, the Elvenking",quantity:1,zone:"comandante",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a5e6ce576a18-nahbe-14lpz-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Thranduil, the Elvenking",enrichment:{name:"Thranduil, the Elvenking",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"fe2fe8fa-3b99-44c1-bab9-922e5c864952",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2fe8fa-3b99-44c1-bab9-922e5c864952.jpg?1784377043"},enrichmentStatus:"ok"},{id:"demo-card-2",name:"Dawnhand Dissident",quantity:1,zone:"mainDeck",pageLowestPrice:2.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c3178a824f-n5dg4-34lc6-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["B"],pageNamePt:"Dawnhand Dissident",enrichment:{name:"Dawnhand Dissident",typeLine:"Creature \u2014 Elf Warlock",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6ac1f765-f348-4813-88dc-26376e0f3f33",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ac1f765-f348-4813-88dc-26376e0f3f33.jpg?1783904467"},enrichmentStatus:"ok"},{id:"demo-card-3",name:"Fyndhorn Elves",quantity:1,zone:"mainDeck",pageLowestPrice:12.72,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db19d576c5-pa1v2-m1asz-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Fyndhorn",enrichment:{name:"Fyndhorn Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"450744cf-7eba-491b-97b0-ca80c6368bbb",imageUrl:"https://cards.scryfall.io/normal/front/4/5/450744cf-7eba-491b-97b0-ca80c6368bbb.jpg?1783928794"},enrichmentStatus:"ok"},{id:"demo-card-4",name:"Llanowar Elves",quantity:1,zone:"mainDeck",pageLowestPrice:.96,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176b3c7234-84n3j-mgl3x-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Llanowar",enrichment:{name:"Llanowar Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6a0b230b-d391-4998-a3f7-7b158a0ec2cd",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057"},enrichmentStatus:"ok"},{id:"demo-card-5",name:"Elvish Mystic",quantity:1,zone:"mainDeck",pageLowestPrice:1.83,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd91dc56523-83j79-rz270-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["G"],pageNamePt:"M\xEDstico \xC9lfico",enrichment:{name:"Elvish Mystic",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"08b9a296-3b76-4f8f-9d71-7c9af92bb3b4",imageUrl:"https://cards.scryfall.io/normal/front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413"},enrichmentStatus:"ok"},{id:"demo-card-6",name:"Quirion Ranger",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db2488f455-d0zf6-umfa2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Patrulheiro Quirion",enrichment:{name:"Quirion Ranger",typeLine:"Creature \u2014 Elf Ranger",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"320fdf89-e158-41c5-b0bf-fee9dec36a75",imageUrl:"https://cards.scryfall.io/normal/front/3/2/320fdf89-e158-41c5-b0bf-fee9dec36a75.jpg?1783926781"},enrichmentStatus:"ok"},{id:"demo-card-7",name:"Devoted Druid",quantity:1,zone:"mainDeck",pageLowestPrice:5.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68bbac398-9cnpj-a0etr-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida Devotado",enrichment:{name:"Devoted Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"22589a81-3ea8-4e78-98c9-c015e7539cf9",imageUrl:"https://cards.scryfall.io/normal/front/2/2/22589a81-3ea8-4e78-98c9-c015e7539cf9.jpg?1783904550"},enrichmentStatus:"ok"},{id:"demo-card-8",name:"Incubation Druid",quantity:1,zone:"mainDeck",pageLowestPrice:3.38,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d23566f82-63k1j-tmajh-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida da Incuba\xE7\xE3o",enrichment:{name:"Incubation Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d",imageUrl:"https://cards.scryfall.io/normal/front/b/3/b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d.jpg?1783917139"},enrichmentStatus:"ok"},{id:"demo-card-9",name:"Iron-Shield Elf",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c317e2fabd-d5821-xyzr0-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Iron-Shield Elf",enrichment:{name:"Iron-Shield Elf",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9e0140b2-0185-4adb-b365-2611ce89a0e2",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e0140b2-0185-4adb-b365-2611ce89a0e2.jpg?1783904461"},enrichmentStatus:"ok"},{id:"demo-card-10",name:"Muse Seeker",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d3f32a50749-v0ear-b7k3v-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Muse Seeker",enrichment:{name:"Muse Seeker",typeLine:"Creature \u2014 Elf Wizard",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"71cb4a6b-b500-4b28-bcdb-ec4188242f39",imageUrl:"https://cards.scryfall.io/normal/front/7/1/71cb4a6b-b500-4b28-bcdb-ec4188242f39.jpg?1783903688"},enrichmentStatus:"ok"},{id:"demo-card-11",name:"Priest of Titania",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66312e3d6622b-kmot7-16n0h-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Sacerdote de Tit\xE2nia",enrichment:{name:"Priest of Titania",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"eb11921b-1b28-483f-a707-4de21a6daa31",imageUrl:"https://cards.scryfall.io/normal/front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212"},enrichmentStatus:"ok"},{id:"demo-card-12",name:"Woodland Weavemaster",quantity:1,zone:"mainDeck",pageLowestPrice:.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6910417af8f-283uy-i6q58-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Woodland Weavemaster",enrichment:{name:"Woodland Weavemaster",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"fe2b4bcf-56de-44d3-83af-aeb27f82c25e",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2b4bcf-56de-44d3-83af-aeb27f82c25e.jpg?1785237990"},enrichmentStatus:"ok"},{id:"demo-card-13",name:"Elvish Harbinger",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db167564a9-tkw4f-5px6g-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Anunciadora \xC9lfica",enrichment:{name:"Elvish Harbinger",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"78db70ff-f68c-474a-9785-12a71be4f699",imageUrl:"https://cards.scryfall.io/normal/front/7/8/78db70ff-f68c-474a-9785-12a71be4f699.jpg?1783938774"},enrichmentStatus:"ok"},{id:"demo-card-14",name:"Elvish Archdruid",quantity:1,zone:"mainDeck",pageLowestPrice:3.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/6721757b8e260-zeb93-wyxj2-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Arqueodruida Elfo",enrichment:{name:"Elvish Archdruid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"006ff5a3-355b-4a7d-b402-bb3c8d32a585",imageUrl:"https://cards.scryfall.io/normal/front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593"},enrichmentStatus:"ok"},{id:"demo-card-15",name:"Timberwatch Elf",quantity:1,zone:"mainDeck",pageLowestPrice:11.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479837/600ff139e7086-r75oz-qlb4o-2041509598600ff139e70e5.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Elfo Vigia dos Pinheiros",enrichment:{name:"Timberwatch Elf",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"38807f17-1cf2-4736-ad10-df6c8b1a9f55",imageUrl:"https://cards.scryfall.io/normal/front/3/8/38807f17-1cf2-4736-ad10-df6c8b1a9f55.jpg?1783928309"},enrichmentStatus:"ok"},{id:"demo-card-16",name:"Ezuri, Renegade Leader",quantity:1,zone:"mainDeck",pageLowestPrice:29.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/179141/5f42440dc788f-xocme8-50v8tr-a3c65c2974270fd093ee8a9bf8ae7d0b.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Ezuri, L\xEDder Renegado",enrichment:{name:"Ezuri, Renegade Leader",typeLine:"Legendary Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"8a448dbf-08a1-4145-a4b2-0265cc9f2e53",imageUrl:"https://cards.scryfall.io/normal/front/8/a/8a448dbf-08a1-4145-a4b2-0265cc9f2e53.jpg?1783935094"},enrichmentStatus:"ok"},{id:"demo-card-17",name:"Glissa Sunslayer",quantity:1,zone:"mainDeck",pageLowestPrice:5.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68dbcdef8-pwxiz-xae2c-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Glissa, Matadora do Sol",enrichment:{name:"Glissa Sunslayer",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"682b1b62-338a-49d1-9d4e-2d8ee2e6fc76",imageUrl:"https://cards.scryfall.io/normal/front/6/8/682b1b62-338a-49d1-9d4e-2d8ee2e6fc76.jpg?1783904544"},enrichmentStatus:"ok"},{id:"demo-card-18",name:"Marwyn, the Nurturer",quantity:1,zone:"mainDeck",pageLowestPrice:22.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176d57b0e4-w7jr0-6ylq1-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Marwyn, a Nutriz",enrichment:{name:"Marwyn, the Nurturer",typeLine:"Legendary Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"aad61d99-5c8e-47b7-ab1a-e70905f59205",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aad61d99-5c8e-47b7-ab1a-e70905f59205.jpg?1783928311"},enrichmentStatus:"ok"},{id:"demo-card-19",name:"Imperious Perfect",quantity:1,zone:"mainDeck",pageLowestPrice:1.02,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480138/637d14286ecf8-dj1ca-g2mfk-876114171637d14286ed45.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Perfeita Imperiosa",enrichment:{name:"Imperious Perfect",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"83b4a09f-ea53-42b4-a41a-4299192a6fd3",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890"},enrichmentStatus:"ok"},{id:"demo-card-20",name:"Reclamation Sage",quantity:1,zone:"mainDeck",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545fc08375-5l0gb-sfnym-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"S\xE1bio da Reivindica\xE7\xE3o",enrichment:{name:"Reclamation Sage",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1918ea65-ab7f-4d40-97fd-a656c892a2a1",imageUrl:"https://cards.scryfall.io/normal/front/1/9/1918ea65-ab7f-4d40-97fd-a656c892a2a1.jpg?1783909055"},enrichmentStatus:"ok"},{id:"demo-card-21",name:"Greenhilt Trainee",quantity:1,zone:"mainDeck",pageLowestPrice:.08,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/176/626c500404cb0-wxy8r-xjk69-62069934626c500404cfa.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Aprendiz de Punho Verde",enrichment:{name:"Greenhilt Trainee",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"370f8ef5-c809-43cc-903a-077fad33cd30",imageUrl:"https://cards.scryfall.io/normal/front/3/7/370f8ef5-c809-43cc-903a-077fad33cd30.jpg?1783941301"},enrichmentStatus:"ok"},{id:"demo-card-22",name:"Jarad, Golgari Lich Lord",quantity:1,zone:"mainDeck",pageLowestPrice:2.51,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc3d4d988-vq1kh-dof0e-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","B","G","G"],pageNamePt:"Jarad, Senhor Lich dos Golgari",enrichment:{name:"Jarad, Golgari Lich Lord",typeLine:"Legendary Creature \u2014 Zombie Elf",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"6870b355-e53d-4fa2-887b-0f0445bcd9c5",imageUrl:"https://cards.scryfall.io/normal/front/6/8/6870b355-e53d-4fa2-887b-0f0445bcd9c5.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-23",name:"Lathril, Blade of the Elves",quantity:1,zone:"mainDeck",pageLowestPrice:6,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545c2ef3bb-a8jns-iu4rq-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Lathril, Espada dos Elfos",enrichment:{name:"Lathril, Blade of the Elves",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"8d4e5480-a287-4a25-b855-a26dae555b1c",imageUrl:"https://cards.scryfall.io/normal/front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053"},enrichmentStatus:"ok"},{id:"demo-card-24",name:"Immaculate Magistrate",quantity:1,zone:"mainDeck",pageLowestPrice:2.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479823/5f9aded88f53c-awem6-uf89w-5669286755f9aded88f583.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Magistrado Imaculado",enrichment:{name:"Immaculate Magistrate",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d9208db8-1ba5-4f9c-90a4-03e377ae6f86",imageUrl:"https://cards.scryfall.io/normal/front/d/9/d9208db8-1ba5-4f9c-90a4-03e377ae6f86.jpg?1783928793"},enrichmentStatus:"ok"},{id:"demo-card-25",name:"Shadowheart, Dark Justiciar",quantity:1,zone:"mainDeck",pageLowestPrice:1.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479911/6287b7f6f048f-qz01e-jz6pw-18795836056287b7f6f04e1.jpg",pageManaCostSymbols:["3","B"],pageNamePt:"Sombralma, Justiciar Sombria",enrichment:{name:"Shadowheart, Dark Justiciar",typeLine:"Legendary Creature \u2014 Human Elf Cleric",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"13a0913d-776b-4ef8-adef-8861349df2b5",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13a0913d-776b-4ef8-adef-8861349df2b5.jpg?1783922752"},enrichmentStatus:"ok"},{id:"demo-card-26",name:"Yeva, Nature's Herald",quantity:1,zone:"mainDeck",pageLowestPrice:3.8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480402/6578ede2d4034-5lgtr-5wd30-9acbf35a50f4c1ad14351c9f25b1e71c.jpg",pageManaCostSymbols:["2","G","G"],pageNamePt:"Yeva, Arauto da Natureza",enrichment:{name:"Yeva, Nature's Herald",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"67ff9ba3-cd2b-4970-b4da-22104b10a4a4",imageUrl:"https://cards.scryfall.io/normal/front/6/7/67ff9ba3-cd2b-4970-b4da-22104b10a4a4.jpg?1783913297"},enrichmentStatus:"ok"},{id:"demo-card-27",name:"Underrealm Lich",quantity:1,zone:"mainDeck",pageLowestPrice:12.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480400/65b043858c8e4-vj8a3-go1q7-bfea4236c6d6078eec442ec802605fc9.jpg",pageManaCostSymbols:["3","B","G"],pageNamePt:"Lich do Reino Subterr\xE2neo",enrichment:{name:"Underrealm Lich",typeLine:"Creature \u2014 Zombie Elf Shaman",colorIdentity:["B","G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"30c94b1b-35be-4c98-b279-80d95b28201e",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30c94b1b-35be-4c98-b279-80d95b28201e.jpg?1783912513"},enrichmentStatus:"ok"},{id:"demo-card-28",name:"Maralen, Fae Ascendant",quantity:1,zone:"mainDeck",pageLowestPrice:1.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696007ac0366e-69j2v-s063z-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Maralen, Fae Ascendant",enrichment:{name:"Maralen, Fae Ascendant",typeLine:"Legendary Creature \u2014 Elf Faerie Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"c50f5408-5b5c-41dc-807e-136233403a09",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c50f5408-5b5c-41dc-807e-136233403a09.jpg?1783904406"},enrichmentStatus:"ok"},{id:"demo-card-29",name:"Selfless Safewright",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d7295dcea9-rvxkh-yi75r-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["3","G","G"],pageNamePt:"Selfless Safewright",enrichment:{name:"Selfless Safewright",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"ac95b1c3-9eb2-4f80-bb32-72b36817d622",imageUrl:"https://cards.scryfall.io/normal/front/a/c/ac95b1c3-9eb2-4f80-bb32-72b36817d622.jpg?1783904421"},enrichmentStatus:"ok"},{id:"demo-card-30",name:"Disciple of Freyalise",quantity:1,zone:"mainDeck",pageLowestPrice:10.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664e55891239a-s6ueb-fpbyx-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["3","G","G","G"],pageNamePt:"Disc\xEDpula de Freyalise",enrichment:{name:"Disciple of Freyalise // Garden of Freyalise",typeLine:"Creature \u2014 Elf Druid // Land",colorIdentity:["G"],cmc:6,layout:"modal_dfc",legalInCommander:!0,scryfallId:"a8e9ea5a-5e10-4b77-baef-0352ff035483",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e9ea5a-5e10-4b77-baef-0352ff035483.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-31",name:"Thranduil, Sindarin Liege // Silvan Rally",quantity:1,zone:"mainDeck",pageLowestPrice:.66,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6bc1b255414-57fxh-jhilr-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","GU","GU","1","GU","GU"],pageNamePt:"Thranduil, Sindarin Liege // Silvan Rally",enrichment:{name:"Thranduil, Sindarin Liege // Silvan Rally",typeLine:"Legendary Creature \u2014 Elf Noble // Sorcery \u2014 Adventure",colorIdentity:["G","U"],cmc:4,layout:"adventure",legalInCommander:!0,scryfallId:"481870ee-d1f7-421b-86e1-570ea933bbbc",imageUrl:"https://cards.scryfall.io/normal/front/4/8/481870ee-d1f7-421b-86e1-570ea933bbbc.jpg?1785412747"},enrichmentStatus:"ok"},{id:"demo-card-32",name:"Tyvar, Jubilant Brawler",quantity:1,zone:"mainDeck",pageLowestPrice:12.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480158/63d3ad9f1ff41-vsiet-datmu-95760902263d3ad9f1ff8c.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Tyvar, Lutador Jubiloso",enrichment:{name:"Tyvar, Jubilant Brawler",typeLine:"Legendary Planeswalker \u2014 Tyvar",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"66605fe1-9a20-4c95-b53e-1249cedb978b",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995"},enrichmentStatus:"ok"},{id:"demo-card-33",name:"Louisoix's Sacrifice",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480676/683601d96fff3-7lkvi-3mvya-4367d22280db62c2ddd45a0a84121d3e.jpg",pageManaCostSymbols:["U"],pageNamePt:"Louisoix's Sacrifice",enrichment:{name:"Louisoix's Sacrifice",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"4a6976f2-0bd5-449a-8fcf-f5a732ce22c1",imageUrl:"https://cards.scryfall.io/normal/front/4/a/4a6976f2-0bd5-449a-8fcf-f5a732ce22c1.jpg?1783906634"},enrichmentStatus:"ok"},{id:"demo-card-34",name:"Revitalizing Repast",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664f9468cadea-r9h3z-t42cp-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["BG"],pageNamePt:"Refei\xE7\xE3o Revitalizante",enrichment:{name:"Revitalizing Repast // Old-Growth Grove",typeLine:"Instant // Land",colorIdentity:["B","G"],cmc:1,layout:"modal_dfc",legalInCommander:!0,scryfallId:"03522b6b-31ec-4126-8885-5dbb2248688b",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03522b6b-31ec-4126-8885-5dbb2248688b.jpg?1783911227"},enrichmentStatus:"ok"},{id:"demo-card-35",name:"Reclaim",quantity:1,zone:"mainDeck",pageLowestPrice:.09,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/44411/6307ce500bd0b-o8c2g-i0x5w-9060405716307ce500bd52.jpg",pageManaCostSymbols:["G"],pageNamePt:"Restituir",enrichment:{name:"Reclaim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9",imageUrl:"https://cards.scryfall.io/normal/front/8/8/88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9.jpg?1783938318"},enrichmentStatus:"ok"},{id:"demo-card-36",name:"Golgari Charm",quantity:1,zone:"mainDeck",pageLowestPrice:.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db323c213d-kmw70-hpi54-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Amuleto Golgari",enrichment:{name:"Golgari Charm",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9d467e61-bbec-4cea-bd5d-f10555910c9d",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9d467e61-bbec-4cea-bd5d-f10555910c9d.jpg?1783933777"},enrichmentStatus:"ok"},{id:"demo-card-37",name:"Arcane Denial",quantity:1,zone:"mainDeck",pageLowestPrice:9.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b115af25b3-rl2h5-cqist-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Contradi\xE7\xE3o Arcana",enrichment:{name:"Arcane Denial",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"5eb843ef-b223-40d0-a461-54b16d188d0e",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242"},enrichmentStatus:"ok"},{id:"demo-card-38",name:"Counterspell",quantity:1,zone:"mainDeck",pageLowestPrice:8.81,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66df474525acc-6ejt7-ag1t9-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["U","U"],pageNamePt:"Contram\xE1gica",enrichment:{name:"Counterspell",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4f616706-ec97-4923-bb1e-11a69fbaa1f8",imageUrl:"https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630"},enrichmentStatus:"ok"},{id:"demo-card-39",name:"Abrupt Decay",quantity:1,zone:"mainDeck",pageLowestPrice:6.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480450/660c491e03d24-q04s9-h7xc8-eb39f987dd81dad7a11eb7db0dd02d75.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Degenera\xE7\xE3o Abrupta",enrichment:{name:"Abrupt Decay",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a8e328c6-3a84-49cf-a1a3-1d1e5373d274",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e328c6-3a84-49cf-a1a3-1d1e5373d274.jpg?1783936626"},enrichmentStatus:"ok"},{id:"demo-card-40",name:"Exsanguinate",quantity:1,zone:"mainDeck",pageLowestPrice:3.44,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d1f67b855-974zb-2oxwc-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["X","B","B"],pageNamePt:"Dessangrar",enrichment:{name:"Exsanguinate",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"f11d7311-4066-4a5d-ba28-9857fa707a0b",imageUrl:"https://cards.scryfall.io/normal/front/f/1/f11d7311-4066-4a5d-ba28-9857fa707a0b.jpg?1783909073"},enrichmentStatus:"ok"},{id:"demo-card-41",name:"Mana Leak",quantity:1,zone:"mainDeck",pageLowestPrice:.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b5d71e7bc14-stxrd-r2w9s-198835229162b5d71e7bc5b.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Fuga de Mana",enrichment:{name:"Mana Leak",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"179236d9-6fe2-4db6-bdfb-f851e8d531a2",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179236d9-6fe2-4db6-bdfb-f851e8d531a2.jpg?1783921915"},enrichmentStatus:"ok"},{id:"demo-card-42",name:"Midnight Tilling",quantity:1,zone:"mainDeck",pageLowestPrice:.1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695eabd973a33-6rsg3-te8vf-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Midnight Tilling",enrichment:{name:"Midnight Tilling",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"c5112bbf-752c-41e7-9c61-4c81e6a77463",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c5112bbf-752c-41e7-9c61-4c81e6a77463.jpg?1783904434"},enrichmentStatus:"ok"},{id:"demo-card-43",name:"Negate",quantity:1,zone:"mainDeck",pageLowestPrice:.05,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480900/69962818158ac-trmja-qbvey-80df8cb6bc679d01878360ae57f00e66.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Negar",enrichment:{name:"Negate",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"52d58fe4-6070-4022-9cd7-c35a11b44525",imageUrl:"https://cards.scryfall.io/normal/front/5/2/52d58fe4-6070-4022-9cd7-c35a11b44525.jpg?1783904112"},enrichmentStatus:"ok"},{id:"demo-card-44",name:"Lose Focus",quantity:1,zone:"mainDeck",pageLowestPrice:1.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b68ab209ecd-lcr49-j0mzw-210258255160b68ab209f24.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Perder o Foco",enrichment:{name:"Lose Focus",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"985bdb0c-ce6c-4506-8163-76f3b2fdf5fb",imageUrl:"https://cards.scryfall.io/normal/front/9/8/985bdb0c-ce6c-4506-8163-76f3b2fdf5fb.jpg?1783926877"},enrichmentStatus:"ok"},{id:"demo-card-45",name:"Tear Asunder",quantity:1,zone:"mainDeck",pageLowestPrice:2.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480784/686ec36d82091-dhybx-va6le-785a38bd45ce1afce3437167387b001b.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Rasgar em Dois",enrichment:{name:"Tear Asunder",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"e408c673-4a1f-45db-827a-75c501e1b3d6",imageUrl:"https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg?1783906030"},enrichmentStatus:"ok"},{id:"demo-card-46",name:"Grisly Salvage",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc26a8e66-fknqr-gwvd4-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Salvamento Macabro",enrichment:{name:"Grisly Salvage",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"12a90f7a-28df-4017-b221-0e9234ff74a7",imageUrl:"https://cards.scryfall.io/normal/front/1/2/12a90f7a-28df-4017-b221-0e9234ff74a7.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-47",name:"Spider-Sense",quantity:1,zone:"mainDeck",pageLowestPrice:5.85,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480791/68b895ff98723-g7pvb-y8crs-3d26f9e7d29eaf5309e20e3f9fb4ce8d.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Spider-Sense",enrichment:{name:"Spider-Sense",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348"},enrichmentStatus:"ok"},{id:"demo-card-48",name:"Assassin's Trophy",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd9209b4d71-awurs-urlp8-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Trof\xE9u do Assassino",enrichment:{name:"Assassin's Trophy",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757"},enrichmentStatus:"ok"},{id:"demo-card-49",name:"Dihada's Ploy",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b79e105afdd-tj2x0-98eo0-35850437960b79e105b036.jpg",pageManaCostSymbols:["1","U","B"],pageNamePt:"Ardil de Dihada",enrichment:{name:"Dihada's Ploy",typeLine:"Instant",colorIdentity:["B","U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9091e8dc-b546-4b74-9dc9-aef55f60d13a",imageUrl:"https://cards.scryfall.io/normal/front/9/0/9091e8dc-b546-4b74-9dc9-aef55f60d13a.jpg?1783926818"},enrichmentStatus:"ok"},{id:"demo-card-50",name:"Frantic Search",quantity:1,zone:"mainDeck",pageLowestPrice:8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480850/690bc549c5d2b-a6gsn-ajns2-fe263100baf80c78de94db91c0de5646.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Busca Fren\xE9tica",enrichment:{name:"Frantic Search",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"d8c5e52d-57ae-464b-8860-7dd39ebfef64",imageUrl:"https://cards.scryfall.io/normal/front/d/8/d8c5e52d-57ae-464b-8860-7dd39ebfef64.jpg?1783904806"},enrichmentStatus:"ok"},{id:"demo-card-51",name:"Confusticate and Bebother",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6ce655afc1b-ckrh0-y3841-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Confusticate and Bebother",enrichment:{name:"Confusticate and Bebother",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9de48690-e5ae-495a-addf-305f1db7ec21",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9de48690-e5ae-495a-addf-305f1db7ec21.jpg?1785496428"},enrichmentStatus:"ok"},{id:"demo-card-52",name:"Unwind",quantity:1,zone:"mainDeck",pageLowestPrice:3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/425127/5f42441739526-o9vz0f-qd1vfm-32bb90e8976aab5298d5da10fe66f21d.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Desenrolar",enrichment:{name:"Unwind",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"97da6607-9131-4f8b-8af3-63439a59b78b",imageUrl:"https://cards.scryfall.io/normal/front/9/7/97da6607-9131-4f8b-8af3-63439a59b78b.jpg?1783935018"},enrichmentStatus:"ok"},{id:"demo-card-53",name:"Dina's Guidance",quantity:1,zone:"mainDeck",pageLowestPrice:5.59,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d9428ee68d6-zdky5-thf8z-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Dina's Guidance",enrichment:{name:"Dina's Guidance",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"775c1e50-08a4-413f-ab0f-f1c2a79cfe94",imageUrl:"https://cards.scryfall.io/normal/front/7/7/775c1e50-08a4-413f-ab0f-f1c2a79cfe94.jpg?1783903646"},enrichmentStatus:"ok"},{id:"demo-card-54",name:"Buried Alive",quantity:1,zone:"mainDeck",pageLowestPrice:5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dacc66011e-e3y9j-mwlj2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Enterrado Vivo",enrichment:{name:"Buried Alive",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"76878b19-2916-4f3f-bee5-20846bc9e2db",imageUrl:"https://cards.scryfall.io/normal/front/7/6/76878b19-2916-4f3f-bee5-20846bc9e2db.jpg?1783911216"},enrichmentStatus:"ok"},{id:"demo-card-55",name:"Eldritch Evolution",quantity:1,zone:"mainDeck",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480623/67802efc09f3a-jg2x9-2w3xr-09935ff09e9040d2364f5de8eec7de52.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Evolu\xE7\xE3o Arcana",enrichment:{name:"Eldritch Evolution",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"606caf13-c0d3-4a61-9a1a-32f13b6448ab",imageUrl:"https://cards.scryfall.io/normal/front/6/0/606caf13-c0d3-4a61-9a1a-32f13b6448ab.jpg?1783908101"},enrichmentStatus:"ok"},{id:"demo-card-56",name:"Beast Within",quantity:1,zone:"mainDeck",pageLowestPrice:5.24,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b5128bc0b4-0c49l-8x2y7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Fera Interior",enrichment:{name:"Beast Within",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"400b43aa-c1d2-4435-b863-061f43889422",imageUrl:"https://cards.scryfall.io/normal/front/4/0/400b43aa-c1d2-4435-b863-061f43889422.jpg?1783903232"},enrichmentStatus:"ok"},{id:"demo-card-57",name:"Putrefy",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68eb51314-l06ko-rcapj-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Putrificar",enrichment:{name:"Putrefy",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc.jpg?1783904538"},enrichmentStatus:"ok"},{id:"demo-card-58",name:"Thirst for Discovery",quantity:1,zone:"mainDeck",pageLowestPrice:.39,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479876/6182cfc54c821-estij-s1h82-20362979276182cfc54c865.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Descoberta",enrichment:{name:"Thirst for Discovery",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1ea179e9-9c0d-46c1-9ee8-60be68e1f79c",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ea179e9-9c0d-46c1-9ee8-60be68e1f79c.jpg?1783924880"},enrichmentStatus:"ok"},{id:"demo-card-59",name:"Windfall",quantity:1,zone:"mainDeck",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dac7cc5a3a-rbmz6-zxb2r-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sorte Inesperada",enrichment:{name:"Windfall",typeLine:"Sorcery",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ce7113b-08f7-4584-b65f-a7b5caa90c2f",imageUrl:"https://cards.scryfall.io/normal/front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933"},enrichmentStatus:"ok"},{id:"demo-card-60",name:"Thirst for Identity",quantity:1,zone:"mainDeck",pageLowestPrice:.13,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696142e0663fe-4xvnb-crev4-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Thirst for Identity",enrichment:{name:"Thirst for Identity",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"c3949f8c-d1c5-45c2-80ed-a57f4f9af86e",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3949f8c-d1c5-45c2-80ed-a57f4f9af86e.jpg?1783904479"},enrichmentStatus:"ok"},{id:"demo-card-61",name:"Fact or Fiction",quantity:1,zone:"mainDeck",pageLowestPrice:.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480300/64e7a240d6b2b-jzy5w-e6z3g-185354827564e7a240d6b6a.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"Fato ou Fic\xE7\xE3o",enrichment:{name:"Fact or Fiction",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"04588d2f-9e90-4f83-b85e-67e4bc222a62",imageUrl:"https://cards.scryfall.io/normal/front/0/4/04588d2f-9e90-4f83-b85e-67e4bc222a62.jpg?1783915701"},enrichmentStatus:"ok"},{id:"demo-card-62",name:"Jarad's Orders",quantity:1,zone:"mainDeck",pageLowestPrice:1.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/326/62714f6edb704-50djm-yns81-145543165562714f6edb74b.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Ordens de Jarad",enrichment:{name:"Jarad's Orders",typeLine:"Sorcery",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"c59171ce-7dc6-4dd9-a124-3c2c3028d93d",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c59171ce-7dc6-4dd9-a124-3c2c3028d93d.jpg?1783940337"},enrichmentStatus:"ok"},{id:"demo-card-63",name:"Diabolic Tutor",quantity:1,zone:"mainDeck",pageLowestPrice:2.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dad026d2e6-nxh97-dplxg-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B","B"],pageNamePt:"Tutor Diab\xF3lico",enrichment:{name:"Diabolic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d650dd8c-edd8-44e4-ae95-aaaf84557a72",imageUrl:"https://cards.scryfall.io/normal/front/d/6/d650dd8c-edd8-44e4-ae95-aaaf84557a72.jpg?1783936288"},enrichmentStatus:"ok"},{id:"demo-card-64",name:"Harmonized Crescendo",quantity:1,zone:"mainDeck",pageLowestPrice:1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d729101702-1mxdo-4rlqb-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["4","U","U"],pageNamePt:"Harmonized Crescendo",enrichment:{name:"Harmonized Crescendo",typeLine:"Instant",colorIdentity:["U"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"2715e0c0-9913-4bea-9a42-ad1164f6130a",imageUrl:"https://cards.scryfall.io/normal/front/2/7/2715e0c0-9913-4bea-9a42-ad1164f6130a.jpg?1783904488"},enrichmentStatus:"ok"},{id:"demo-card-65",name:"Kindred Dominance",quantity:1,zone:"mainDeck",pageLowestPrice:19.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1168ee48e-295zn-wvrj7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["5","B","B"],pageNamePt:"Domin\xE2ncia da Estirpe",enrichment:{name:"Kindred Dominance",typeLine:"Sorcery",colorIdentity:["B"],cmc:7,layout:"normal",legalInCommander:!0,scryfallId:"f6cd7c08-f5d4-4bdc-a254-809d900b0fc3",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f6cd7c08-f5d4-4bdc-a254-809d900b0fc3.jpg?1783903243"},enrichmentStatus:"ok"},{id:"demo-card-66",name:"Dig Through Time",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd914f13066-l309u-s5bk7-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["6","U","U"],pageNamePt:"Revirar o Tempo",enrichment:{name:"Dig Through Time",typeLine:"Instant",colorIdentity:["U"],cmc:8,layout:"normal",legalInCommander:!0,scryfallId:"020939d6-72f0-4aa0-9ac2-d16cc896cd7f",imageUrl:"https://cards.scryfall.io/normal/front/0/2/020939d6-72f0-4aa0-9ac2-d16cc896cd7f.jpg?1783903792"},enrichmentStatus:"ok"},{id:"demo-card-67",name:"Sol Ring",quantity:1,zone:"mainDeck",pageLowestPrice:7.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e060f84-sencv-to1e9-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["1"],pageNamePt:"Anel Solar",enrichment:{name:"Sol Ring",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"91fdb56b-54d5-4272-8319-505ff987fe9b",imageUrl:"https://cards.scryfall.io/normal/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.jpg?1783903215"},enrichmentStatus:"ok"},{id:"demo-card-68",name:"Swiftfoot Boots",quantity:1,zone:"mainDeck",pageLowestPrice:11.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b128467b04-qug4s-1u5do-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Botas P\xE9-ligeiro",enrichment:{name:"Swiftfoot Boots",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"03f7e9fc-8e59-45c1-90fc-1d04d929b292",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03f7e9fc-8e59-45c1-90fc-1d04d929b292.jpg?1785759388"},enrichmentStatus:"ok"},{id:"demo-card-69",name:"Lightning Greaves",quantity:1,zone:"mainDeck",pageLowestPrice:24.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1273828fb-g2zxj-6ln8s-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Grevas Faiscantes",enrichment:{name:"Lightning Greaves",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b61634ae-05be-4b56-8ebb-9d4ade902e42",imageUrl:"https://cards.scryfall.io/normal/front/b/6/b61634ae-05be-4b56-8ebb-9d4ade902e42.jpg?1783903217"},enrichmentStatus:"ok"},{id:"demo-card-70",name:"Arcane Signet",quantity:1,zone:"mainDeck",pageLowestPrice:4.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90dea71cc-zfsq6-2lsrw-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["2"],pageNamePt:"Sinete Arcano",enrichment:{name:"Arcane Signet",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd.jpg?1783903222"},enrichmentStatus:"ok"},{id:"demo-card-71",name:"Umbral Mantle",quantity:1,zone:"mainDeck",pageLowestPrice:36.79,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/186/5f424339d123d-3o9md4-r6cyk9-eda80a3d5b344bc40f3bc04f65b7a357.jpg",pageManaCostSymbols:["3"],pageNamePt:"Manto Umbral",enrichment:{name:"Umbral Mantle",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"10e35711-aec9-4024-a2a6-9efff8c71df2",imageUrl:"https://cards.scryfall.io/normal/front/1/0/10e35711-aec9-4024-a2a6-9efff8c71df2.jpg?1783942708"},enrichmentStatus:"ok"},{id:"demo-card-72",name:"Wirewood Lodge",quantity:1,zone:"mainDeck",pageLowestPrice:15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/205/5f424345c959f-c06b39-6bl8fz-6faa8040da20ef399b63a72d0e4ab575.jpg",pageNamePt:"Cabana de Wirewood",enrichment:{name:"Wirewood Lodge",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"15a92571-1409-40c3-84c3-da01d6f1b104",imageUrl:"https://cards.scryfall.io/normal/front/1/5/15a92571-1409-40c3-84c3-da01d6f1b104.jpg?1783938770"},enrichmentStatus:"ok"},{id:"demo-card-73",name:"Path of Ancestry",quantity:1,zone:"mainDeck",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1362955f3-kbwmc-hl2wv-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Caminho da Ascend\xEAncia",enrichment:{name:"Path of Ancestry",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b1aaa7b0-1cac-4a92-b880-7ef1ac00618f",imageUrl:"https://cards.scryfall.io/normal/front/b/1/b1aaa7b0-1cac-4a92-b880-7ef1ac00618f.jpg?1785759407"},enrichmentStatus:"ok"},{id:"demo-card-74",name:"Woodland Cemetery",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92dece4c0-3wv0a-lfc7u-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Cemit\xE9rio da Floresta",enrichment:{name:"Woodland Cemetery",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8",imageUrl:"https://cards.scryfall.io/normal/front/4/d/4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8.jpg?1783903713"},enrichmentStatus:"ok"},{id:"demo-card-75",name:"Yavimaya Coast",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92e070809-6jy71-rz7kp-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Costa de Yavimaya",enrichment:{name:"Yavimaya Coast",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f4c1500b-1f4c-4d33-810c-25e3bb0a4666",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f4c1500b-1f4c-4d33-810c-25e3bb0a4666.jpg?1783903712"},enrichmentStatus:"ok"},{id:"demo-card-76",name:"Elven Passage",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db14f602-olw7t-sv758-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elven Passage",enrichment:{name:"Elven Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dd1fd2ab-2565-4798-a832-fc849df82f74",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd1fd2ab-2565-4798-a832-fc849df82f74.jpg?1785323319"},enrichmentStatus:"ok"},{id:"demo-card-77",name:"Elvenking's Halls",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db2ceca0-es14d-peqbd-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elvenking's Halls",enrichment:{name:"Elvenking's Halls",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"cd477096-41b1-4907-9cb3-852cb22c9ba2",imageUrl:"https://cards.scryfall.io/normal/front/c/d/cd477096-41b1-4907-9cb3-852cb22c9ba2.jpg?1785323590"},enrichmentStatus:"ok"},{id:"demo-card-78",name:"Forest",quantity:6,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f4244313d7fe-tbduo7-zfwcpv-cee631121c2ec9232f3a2f028ad5c89b.jpg",pageNamePt:"Floresta",enrichment:{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dce15387-4114-4b3e-91aa-5b42b45c44ac",imageUrl:"https://cards.scryfall.io/normal/front/d/c/dce15387-4114-4b3e-91aa-5b42b45c44ac.jpg?1785981675"},enrichmentStatus:"ok"},{id:"demo-card-79",name:"Island",quantity:5,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424431e5c5b-5xrhej-hu0a89-5b69b9cb83065d403869739ae7f0995e.jpg",pageNamePt:"Ilha",enrichment:{name:"Island",typeLine:"Basic Land \u2014 Island",colorIdentity:["U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f3cc07cd-cc79-4745-b0b7-eade60175cc3",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3cc07cd-cc79-4745-b0b7-eade60175cc3.jpg?1785981645"},enrichmentStatus:"ok"},{id:"demo-card-80",name:"Tangled Islet",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92c999a0a-ur17g-01gcz-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Ilhota Emaranhada",enrichment:{name:"Tangled Islet",typeLine:"Land \u2014 Forest Island",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"bb1920f1-aab3-4066-8be9-029102886d03",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bb1920f1-aab3-4066-8be9-029102886d03.jpg?1783903717"},enrichmentStatus:"ok"},{id:"demo-card-81",name:"Vineglimmer Snarl",quantity:1,zone:"mainDeck",pageLowestPrice:1.54,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92d82bc0a-g40zm-0ugkh-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Liame da Luminovinha",enrichment:{name:"Vineglimmer Snarl",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"445bd162-b523-45f4-83d0-ffc702fc1fac",imageUrl:"https://cards.scryfall.io/normal/front/4/4/445bd162-b523-45f4-83d0-ffc702fc1fac.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-82",name:"Swamp",quantity:4,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424436a658a-0okjn9-47a69p-b337e84de8752b27eda3a12363109e80.jpg",pageNamePt:"P\xE2ntano",enrichment:{name:"Swamp",typeLine:"Basic Land \u2014 Swamp",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b7387103-1df1-4fd0-9e91-1544509792c7",imageUrl:"https://cards.scryfall.io/normal/front/b/7/b7387103-1df1-4fd0-9e91-1544509792c7.jpg?1785981659"},enrichmentStatus:"ok"},{id:"demo-card-83",name:"Rogue's Passage",quantity:1,zone:"mainDeck",pageLowestPrice:1.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92b762dc2-jq4au-7jl3p-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Passagem do Ladino",enrichment:{name:"Rogue's Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4493b62b-f354-47ff-9dcf-cc6e29de77c6",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4493b62b-f354-47ff-9dcf-cc6e29de77c6.jpg?1785497634"},enrichmentStatus:"ok"},{id:"demo-card-84",name:"Hinterland Harbor",quantity:1,zone:"mainDeck",pageLowestPrice:3.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b135c63659-7h1ny-xhcqa-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Porto do Interior",enrichment:{name:"Hinterland Harbor",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"892451a1-5527-4857-84f8-62028d147489",imageUrl:"https://cards.scryfall.io/normal/front/8/9/892451a1-5527-4857-84f8-62028d147489.jpg?1783903199"},enrichmentStatus:"ok"},{id:"demo-card-85",name:"Llanowar Wastes",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd929bbb94b-a4dil-ofsw3-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Regi\xF5es Agrestes de Llanowar",enrichment:{name:"Llanowar Wastes",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"266316d3-3bbc-4283-aab8-69629855909f",imageUrl:"https://cards.scryfall.io/normal/front/2/6/266316d3-3bbc-4283-aab8-69629855909f.jpg?1783903726"},enrichmentStatus:"ok"},{id:"demo-card-86",name:"Temple of Mystery",quantity:1,zone:"mainDeck",pageLowestPrice:.47,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92ce8451f-x25ms-6qwf5-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Templo do Mist\xE9rio",enrichment:{name:"Temple of Mystery",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"258077cf-edef-40fe-ab46-03c965ebe990",imageUrl:"https://cards.scryfall.io/normal/front/2/5/258077cf-edef-40fe-ab46-03c965ebe990.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-87",name:"Evolving Wilds",quantity:1,zone:"mainDeck",pageLowestPrice:.06,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b134dd0286-9az3v-w5ybi-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Terras em Desenvolvimento",enrichment:{name:"Evolving Wilds",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"c0318a48-30e4-4ef7-be3d-5e561c5ce428",imageUrl:"https://cards.scryfall.io/normal/front/c/0/c0318a48-30e4-4ef7-be3d-5e561c5ce428.jpg?1783903203"},enrichmentStatus:"ok"},{id:"demo-card-88",name:"Command Tower",quantity:1,zone:"mainDeck",pageLowestPrice:1.57,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e1ecee6-mqrtn-i3tse-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Torre de Comando",enrichment:{name:"Command Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"0548fb60-c843-4f8f-a029-6f10efc63a41",imageUrl:"https://cards.scryfall.io/normal/front/0/5/0548fb60-c843-4f8f-a029-6f10efc63a41.jpg?1783903206"},enrichmentStatus:"ok"},{id:"demo-card-89",name:"Analyze the Pollen",quantity:1,zone:"maybeboard",pageLowestPrice:2.52,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480392/65a6ec043713c-l2pxs-gwyih-c30f2eb234aa0038a1a2f2d3f9ea5c9c.jpg",pageManaCostSymbols:["G"],pageNamePt:"Analisar o P\xF3len",enrichment:{name:"Analyze the Pollen",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"5563967f-09fd-4ccf-8892-4dd0c2544c98",imageUrl:"https://cards.scryfall.io/normal/front/5/5/5563967f-09fd-4ccf-8892-4dd0c2544c98.jpg?1783912872"},enrichmentStatus:"ok"},{id:"demo-card-90",name:"Elves of Deep Shadow",quantity:1,zone:"maybeboard",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/225/5f424367c7f30-lytngh-aeksl5-87f5dbd386107733b6e9c28afac2fd25.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos das Sombras Profundas",enrichment:{name:"Elves of Deep Shadow",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6040ba5e-7042-4095-9000-89bcb8ce1ea6",imageUrl:"https://cards.scryfall.io/normal/front/6/0/6040ba5e-7042-4095-9000-89bcb8ce1ea6.jpg?1783940403"},enrichmentStatus:"ok"},{id:"demo-card-91",name:"Turn the Earth",quantity:1,zone:"maybeboard",pageLowestPrice:.3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479864/61378f0a0d10b-v8o5g-7rsa5-14673340061378f0a0d14a.jpg",pageManaCostSymbols:["G"],pageNamePt:"Revirar a Terra",enrichment:{name:"Turn the Earth",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"34076a93-9e8f-45d4-a1d7-31f40210a5b6",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34076a93-9e8f-45d4-a1d7-31f40210a5b6.jpg?1783925569"},enrichmentStatus:"ok"},{id:"demo-card-92",name:"Autumn's Veil",quantity:1,zone:"maybeboard",pageLowestPrice:2.7,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b49df5-o2ftwz-8vg0li-82aa4b0af34c2313a562076992e50aa3.jpg",pageManaCostSymbols:["G"],pageNamePt:"V\xE9u do Outono",enrichment:{name:"Autumn's Veil",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"b911fee0-c30b-4d68-a9e2-61c40ece68b0",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b911fee0-c30b-4d68-a9e2-61c40ece68b0.jpg?1783941063"},enrichmentStatus:"ok"},{id:"demo-card-93",name:"Auroral Procession",quantity:1,zone:"maybeboard",pageLowestPrice:.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480677/67dc631e7718c-e3mgl-vid1f-a9023aa77338fee36e1df9aa24ccc360.jpg",pageManaCostSymbols:["G","U"],pageNamePt:"Auroral Procession",enrichment:{name:"Auroral Procession",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"672f94ad-65d6-4c7d-925d-165ef264626f",imageUrl:"https://cards.scryfall.io/normal/front/6/7/672f94ad-65d6-4c7d-925d-165ef264626f.jpg?1783907327"},enrichmentStatus:"ok"},{id:"demo-card-94",name:"Urborg Elf",quantity:1,zone:"maybeboard",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/209/5f42435d76b8d-g7sy0w-gwry02-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Elfo de Urborg",enrichment:{name:"Urborg Elf",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1d8521bf-d026-4d26-831e-a2f253307c93",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8521bf-d026-4d26-831e-a2f253307c93.jpg?1783945338"},enrichmentStatus:"ok"},{id:"demo-card-95",name:"Marvin, Murderous Mimic",quantity:1,zone:"maybeboard",pageLowestPrice:18.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480556/66e0798cc0f0c-by5mx-wh481-09903de95ca8edf872f080cad8185917.jpg",pageManaCostSymbols:["2"],pageNamePt:"Marvin, Murderous Mimic",enrichment:{name:"Marvin, Murderous Mimic",typeLine:"Legendary Artifact Creature \u2014 Toy",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"66898970-b99b-48f2-9240-68c301c95500",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66898970-b99b-48f2-9240-68c301c95500.jpg?1783909431"},enrichmentStatus:"ok"},{id:"demo-card-96",name:"Lively Dirge",quantity:1,zone:"maybeboard",pageLowestPrice:16.71,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480447/6605ba84c92b4-x2dsq-ikoyx-8b7348065e7b65eeacb807363ff9592c.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"N\xEAnia Animada",enrichment:{name:"Lively Dirge",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"0c35a0d3-12f7-46f3-a6b3-02a490d45ca0",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0c35a0d3-12f7-46f3-a6b3-02a490d45ca0.jpg?1783911831"},enrichmentStatus:"ok"},{id:"demo-card-97",name:"Ripples of Undeath",quantity:1,zone:"maybeboard",pageLowestPrice:34.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66563cc94ae74-pj6na-swgxa-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Ondula\xE7\xF5es de Morte-Vida",enrichment:{name:"Ripples of Undeath",typeLine:"Enchantment",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a201d1bc-e3fe-4f59-bd48-3683996ac308",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a201d1bc-e3fe-4f59-bd48-3683996ac308.jpg?1783911276"},enrichmentStatus:"ok"},{id:"demo-card-98",name:"Likeness Looter",quantity:1,zone:"maybeboard",pageLowestPrice:9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480293/64dfb3635755b-oi3ef-2x0i9-60163185064dfb363575a6.jpg",pageManaCostSymbols:["U","B"],pageNamePt:"Saqueador de Semblantes",enrichment:{name:"Likeness Looter",typeLine:"Creature \u2014 Faerie Shapeshifter",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"2957472a-825e-4904-b7e8-62bef1cb432d",imageUrl:"https://cards.scryfall.io/normal/front/2/9/2957472a-825e-4904-b7e8-62bef1cb432d.jpg?1783915070"},enrichmentStatus:"ok"},{id:"demo-card-99",name:"Fauna Shaman",quantity:1,zone:"maybeboard",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480040/63656666720b6-6nsm9-bv5at-105385685163656666720fa.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Xam\xE3 da Fauna",enrichment:{name:"Fauna Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b8b906eb-3223-474c-9b74-eda2c280f9c5",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b8b906eb-3223-474c-9b74-eda2c280f9c5.jpg?1783920047"},enrichmentStatus:"ok"},{id:"demo-card-100",name:"Bridgeworks Battle",quantity:1,zone:"maybeboard",pageLowestPrice:3.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/6650e0e290066-b7v4m-l21n5-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Batalha na Ponte Suspensa",enrichment:{name:"Bridgeworks Battle // Tanglespan Bridgeworks",typeLine:"Sorcery // Land",colorIdentity:["G"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"ebef3db0-2b58-4581-a79c-fbca9a059e63",imageUrl:"https://cards.scryfall.io/normal/front/e/b/ebef3db0-2b58-4581-a79c-fbca9a059e63.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-101",name:"Confounding Riddle",quantity:1,zone:"maybeboard",pageLowestPrice:.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480326/653c004cb47c8-6mxya-91zwm-e3bebab5af4cf841773e957a08c286d6.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Charada Confusa",enrichment:{name:"Confounding Riddle",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"f2ae23db-c391-402c-9568-65447cada66e",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f2ae23db-c391-402c-9568-65447cada66e.jpg?1783913798"},enrichmentStatus:"ok"},{id:"demo-card-102",name:"Thirst for Meaning",quantity:1,zone:"maybeboard",pageLowestPrice:.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66e09c28c2f1b-6mvea-dojfr-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Significado",enrichment:{name:"Thirst for Meaning",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"b91bd773-b36b-4a7a-a9e4-3a07cff90646",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b91bd773-b36b-4a7a-a9e4-3a07cff90646.jpg?1783909622"},enrichmentStatus:"ok"},{id:"demo-card-103",name:"Dark Tutelage",quantity:1,zone:"maybeboard",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b35eee-ym4etd-5u6plq-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Tutela Sombria",enrichment:{name:"Dark Tutelage",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ec3dd9f-3969-4fd7-97f7-e9868eb19a64",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9ec3dd9f-3969-4fd7-97f7-e9868eb19a64.jpg?1783941817"},enrichmentStatus:"ok"},{id:"demo-card-104",name:"Silundi Vision",quantity:1,zone:"maybeboard",pageLowestPrice:4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479816/5f5657febce7f-l9whf-janc5-17443137605f5657febcec8.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Vis\xE3o de Silundi",enrichment:{name:"Silundi Vision // Silundi Isle",typeLine:"Instant // Land",colorIdentity:["U"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"11568cdf-6148-494c-8b98-f5ca5797d775",imageUrl:"https://cards.scryfall.io/normal/front/1/1/11568cdf-6148-494c-8b98-f5ca5797d775.jpg?1783929393"},enrichmentStatus:"ok"},{id:"demo-card-105",name:"Oakhame Adversary",quantity:1,zone:"maybeboard",pageLowestPrice:.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db21d9eefa-fq71c-r8ct3-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Advers\xE1rio de Carvalh\xE2ndia",enrichment:{name:"Oakhame Adversary",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"9fb4e77f-e189-4ad3-9fca-8da04289e396",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fb4e77f-e189-4ad3-9fca-8da04289e396.jpg?1783932606"},enrichmentStatus:"ok"},{id:"demo-card-106",name:"Gifts Ungiven",quantity:1,zone:"maybeboard",pageLowestPrice:20,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b1dfdcd6b95-4y1vu-q24yo-213157069562b1dfdcd6bde.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"D\xE1diva Retirada",enrichment:{name:"Gifts Ungiven",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"cc950b6c-0346-4939-b36b-9f10a75f7a32",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc950b6c-0346-4939-b36b-9f10a75f7a32.jpg?1783921916"},enrichmentStatus:"ok"},{id:"demo-card-107",name:"Final Parting",quantity:1,zone:"maybeboard",pageLowestPrice:5.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480263/64bac362d6605-5ugzv-gurhi-134797155264bac362d664f.jpg",pageManaCostSymbols:["3","B","B"],pageNamePt:"Despedida Final",enrichment:{name:"Final Parting",typeLine:"Sorcery",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"94f24b7c-4952-4abc-aaba-22a529012468",imageUrl:"https://cards.scryfall.io/normal/front/9/4/94f24b7c-4952-4abc-aaba-22a529012468.jpg?1783915675"},enrichmentStatus:"ok"},{id:"demo-card-108",name:"Izoni, Thousand-Eyed",quantity:1,zone:"maybeboard",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480483/665a046b70729-iyz5a-ldofe-2d207dccf740160b346964cd929616a2.jpg",pageManaCostSymbols:["2","B","B","G","G"],pageNamePt:"Izoni dos Mil Olhos",enrichment:{name:"Izoni, Thousand-Eyed",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"75955b0e-12d6-40ba-aab5-b7b7e2bde121",imageUrl:"https://cards.scryfall.io/normal/front/7/5/75955b0e-12d6-40ba-aab5-b7b7e2bde121.jpg?1783934132"},enrichmentStatus:"ok"}];function hy(){return fy.map(e=>{let t=Gi(e.name);return{...e,pageImageUrl:t,enrichment:e.enrichment&&{...e.enrichment,imageUrl:t}}})}var I4=600;function yy(){let[e,t]=(0,qt.useState)(()=>hy()),a=dy,[n,r]=(0,qt.useState)(),[l,o]=(0,qt.useState)(!1),[i,s]=(0,qt.useState)(),d=(0,qt.useRef)(0),m=(0,qt.useRef)();(0,qt.useEffect)(()=>()=>clearTimeout(m.current),[]);function u(){s(void 0)}function f(y,b){let x=ty(e,y,b);if(x.error){r({zone:b,message:x.error});return}r(void 0),u(),t(x.cards)}function h(y,b){u(),t(x=>ay(x,y,b))}function _(y,b){u(),t(x=>ny(x,y,b))}function v(y){u(),t(b=>ry(b,y))}function S(y,b,x){u(),t(k=>ly(k,y,b,x))}function p(){u(),t(y=>oy(y))}function c(y,b){d.current+=1;let x={id:`added-${Date.now()}-${d.current}`,name:y.nameSecondary??y.namePrimary,quantity:1,zone:"mainDeck",pageLowestPrice:void 0,pageImageUrl:void 0,pageManaCostSymbols:void 0,pageNamePt:void 0,enrichment:void 0,enrichmentStatus:"not-found"},k=Hc(x.name);k.status==="ok"&&(x.enrichment=k.card,x.enrichmentStatus="ok",x.pageManaCostSymbols=k.card.manaCost);let C=ey(e,x,b,a.singleton);return C.kind!=="added"?(r({zone:b,message:C.message}),C.kind):(u(),r(void 0),t(C.cards),C.kind)}function g(){s(void 0),o(!0),m.current=setTimeout(()=>{o(!1),s("Deck salvo (simula\xE7\xE3o)")},I4)}return{cards:e,pageStatus:"ok",format:a,zoneError:n,saving:l,saveNotice:i,moveCard:f,setQuantity:h,setPrice:_,removeCard:v,reorderWithinGroup:S,clearCustomOrder:p,addCard:c,save:g}}var by=P(F(),1);function L4(e){return e==="comandante"||e==="comandanteParceiro"?"mainDeck":e}var D4=["sideboard","maybeboard"];function vy(){let[e,t]=(0,by.useState)(()=>new Set(D4));function a(r){t(l=>{let o=new Set(l);return o.has(r)?o.delete(r):o.add(r),o})}function n(r){let l=L4(r);t(o=>{if(!o.has(l))return o;let i=new Set(o);return i.delete(l),i})}return{collapsedZones:e,toggleZoneCollapsed:a,expandZoneOf:n}}var X=P(z(),1);function _y(){let{cards:e,format:t,zoneError:a,moveCard:n,setQuantity:r,setPrice:l,removeCard:o,reorderWithinGroup:i,clearCustomOrder:s,addCard:d,saving:m,saveNotice:u,save:f}=yy(),h="en",[_,v]=(0,bt.useState)("list"),[S,p]=(0,bt.useState)("type"),[c,g]=(0,bt.useState)("cmc"),[y,b]=(0,bt.useState)(gr),[x,k]=(0,bt.useState)(),{collapsedZones:C,toggleZoneCollapsed:L,expandZoneOf:D}=vy(),[E,T]=(0,bt.useState)(),U=(0,bt.useCallback)(()=>T(void 0),[]),ve=Pf(),ke=(0,bt.useRef)(!1),sa=(0,bt.useCallback)((J,Z,Ce)=>{ke.current||T({card:J,x:Z,y:Ce})},[]),ce=Xf(e,t),{budget:Vt,legality:je}=ce,H=e.some(J=>J.customOrder!==void 0);function vt(J){ke.current=!0,k(J.active.data.current?.card)}function fe(J,Z){n(J,Z),D(Z)}function _t(J){ke.current=!1,k(void 0);let Z=Gf(J,e,S,c,h,Ll(J.active.rect?.current?.translated,J.over?.rect,Mc(_)));Z.kind==="move"?(fe(Z.cardId,Z.toZone),Z.place&&i(Z.place.groupingAxis,Z.place.groupKey,Z.place.orderedCardIds)):Z.kind==="reorder"&&i(Z.groupingAxis,Z.groupKey,Z.orderedCardIds)}return(0,X.jsxs)("div",{className:"lmde-tab",children:[(0,X.jsxs)("header",{className:"lmde-tab__header",children:[(0,X.jsx)("h1",{className:"lmde-tab__wordmark",children:"Deckbuilder Enhancer"}),(0,X.jsx)("span",{className:"lmde-demo__badge",children:"Live Demo"})]}),(0,X.jsxs)("div",{className:"lmde-deckbar",children:[(0,X.jsxs)("div",{className:"lmde-deckbar__title",children:[(0,X.jsx)("span",{className:"lmde-deckbar__name",children:"Deck de demonstra\xE7\xE3o"}),(0,X.jsx)("span",{className:"lmde-deckbar__format",children:t.label})]}),(0,X.jsxs)("div",{className:"lmde-deckbar__checks",children:[(0,X.jsx)(Ah,{budget:ce.budget,value:ce.value}),(0,X.jsx)(zh,{legality:je,format:t,cards:e,nameLanguage:h})]}),(0,X.jsx)(jh,{saving:m,savedMessage:u,title:"Simula salvar este deck (a demonstra\xE7\xE3o n\xE3o grava nada)",onSave:f})]}),(0,X.jsxs)("div",{className:"lmde-tab__body",children:[(0,X.jsx)(Rh,{filter:y,onFilterChange:b,viewMode:_,onViewModeChange:v,groupingAxis:S,onGroupingAxisChange:p,sortAxis:c,onSortAxisChange:J=>{H&&s(),g(J)},customOrder:H,search:(0,X.jsx)(Yh,{onAdd:(J,Z)=>{let Ce=d(J,Z);return Ce==="added"&&D(Z),Ce},search:gy,deckCards:e,lookupCards:py})}),(0,X.jsxs)(xf,{sensors:ve,collisionDetection:Sf,onDragStart:vt,onDragEnd:_t,onDragCancel:()=>{ke.current=!1,k(void 0)},children:[(0,X.jsx)(xh,{cards:e,zoneError:a,illegalCardIds:je.illegalCardIds,isDeckOverBudget:Vt?.isOverCap??!1,viewMode:_,groupingAxis:S,sortAxis:c,sortNameLanguage:h,nameLanguage:h,filter:y,collapsedZones:C,hasCommander:t.cardCountCap!==void 0,onToggleCollapse:L,onQuantityChange:r,onRemoveCard:o,onPriceChange:l,onCardContextMenu:sa}),(0,X.jsx)(Lf,{}),(0,X.jsx)(Cf,{dropAnimation:null,children:x&&(_!=="list"?(0,X.jsx)(zi,{card:x,nameLanguage:h,variant:Tc(_),dragOverlay:!0,className:"lmde-drag-overlay"}):(0,X.jsx)(Ri,{card:x,nameLanguage:h,dragOverlay:!0,className:"lmde-drag-overlay"}))})]})]}),E&&(0,X.jsx)(lh,{card:E.card,x:E.x,y:E.y,nameLanguage:h,onMove:fe,onRemove:o,onQuantityChange:r,onClose:U})]})}var wy=`/*\r
  Design system for the Commander 500 deckbuilder.\r
\r
  Concept: native to LigaMagic, branded LigaMagic Deckbuilder Enhancer (ligamagic-visual-identity).\r
  The deckbuilder renders on LigaMagic's own deck page and hands off to its\r
  editor to save, so it speaks the site's visual language: a white canvas,\r
  light gray surfaces and hairlines, near-black text, LigaMagic's orange as\r
  the primary accent, its green for positive status and its red for errors,\r
  in Open Sans. Only values are matched (colors, the font family name,\r
  radii, sizes); no LigaMagic stylesheet, logo or icon is used, and the\r
  header carries LigaMagic Deckbuilder Enhancer's own name and mark.\r
\r
  Two signature elements carry over from the earlier "Night Ledger"\r
  identity: the ledger tape (budget, count and legality, now fused into the\r
  deck bar with the deck's name and the view controls) and a colored left-edge rail on every card carrying its\r
  color identity. Mana colors are now their own hues, decoupled from the\r
  status colors, so a red or green rail never reads as a warning.\r
\r
  Contrast floor (tested by src/ui/contrast.test.ts): text 4.5:1 against\r
  every surface it sits on; large text and non-text marks 3:1. LigaMagic's\r
  exact orange (#ff5a00) is 3.13:1 against white, so it is used for the\r
  header bar, large text and non-text accents, and a darker shade of the\r
  same hue (--lmde-primary-strong) for small text and small-label buttons.\r
*/\r
\r
:host,\r
:root,\r
* {\r
  box-sizing: border-box;\r
}\r
\r
:host,\r
:root {\r
  --lmde-text: #212529;\r
  /* LigaMagic's #6c757d, darkened slightly so it holds 4.5:1 on --lmde-bg-raised. */\r
  --lmde-text-soft: #5f666d;\r
  --lmde-bg: #ffffff;\r
  --lmde-bg-raised: #f7f7f7;\r
  --lmde-bg-hover: #f0f0f0;\r
  --lmde-line: #dee2e6;\r
  /* Input and secondary-button borders, as on LigaMagic's own forms. */\r
  --lmde-line-strong: #ced4da;\r
  /* First-load placeholders (DeckSkeleton) and the shine that sweeps them. */\r
  --lmde-skeleton: #eceef0;\r
  --lmde-skeleton-shine: #f8f9fa;\r
\r
  /* LigaMagic orange. --lmde-primary is the exact site color (header bar,\r
     focus rings, active indicators); --lmde-primary-strong and its hover\r
     carry small white labels at >=4.5:1. */\r
  --lmde-primary: #ff5a00;\r
  --lmde-primary-strong: #c74600;\r
  --lmde-primary-hover: #b84100;\r
  --lmde-focus-ring: 0 0 0 0.2rem rgba(255, 90, 0, 0.35);\r
\r
  /* Status: LigaMagic's green and red. Text uses the darker green; the\r
     brighter green (LigaMagic's #22b14c, nudged darker to reach 3:1 on white) is for non-text fills such as gauge arcs and dots. Red is\r
     Bootstrap's darker danger shade so it holds 4.5:1 on --lmde-bg-raised. */\r
  --lmde-status-good: #137430;\r
  --lmde-status-good-fill: #1a9641;\r
  --lmde-status-bad: #c82333;\r
  --lmde-status-warn: #b07800;\r
  --lmde-status-good-soft: rgba(34, 177, 76, 0.12);\r
  --lmde-status-bad-soft: rgba(220, 53, 69, 0.1);\r
\r
  /*\r
    Mana-identity colors for rails and the "Cor" chart, tuned for a white\r
    canvas and validated with the dataviz skill's palette validator in chart\r
    order (C, W, U, B, R, G, multicolor, lands): every hue >=3:1 against\r
    white, adjacent pairs >=15 \u0394E for normal vision and >=8 under color-\r
    vision deficiencies. Colorless is a deliberate gray (it means "no\r
    color"); the chart's text labels carry its identity.\r
  */\r
  --lmde-mana-c: #6c707a;\r
  --lmde-mana-w: #b2843a;\r
  --lmde-mana-u: #3383d8;\r
  --lmde-mana-b: #66417e;\r
  --lmde-mana-r: #c33b27;\r
  --lmde-mana-g: #16907f;\r
  --lmde-mana-gold: #9c8400;\r
  /* Terrenos (deck-analytics's dedicated land bucket). */\r
  --lmde-mana-land: #924a18;\r
\r
  /* Card prices: near-black like LigaMagic's own price columns, so the\r
     orange stays reserved for actions and the over-budget red stands out. */\r
  --lmde-price: #212529;\r
\r
  --lmde-radius: 0.25rem;\r
  --lmde-radius-card: 8px;\r
  --lmde-shadow-menu: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);\r
\r
  /* LigaMagic's typeface. The page already loads it; @font-face rules from\r
     the document apply inside the shadow tree, so the extension never\r
     fetches it. The system stack is the fallback. */\r
  --lmde-font-body: "Open Sans", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;\r
\r
  /* Approximate rendered height of the sticky deck bar (.lmde-deckbar),\r
     used to offset the sticky side column so it clears the bar. */\r
  --lmde-bar-height: 64px;\r
  /* One height for every control in the deck bar and toolbar: search,\r
     filter, selects, toggles and "Salvar". */\r
  --lmde-control-height: 32px;\r
\r
  color-scheme: light;\r
}\r
\r
/* ---------- Card rows (deck-organizer / card-visual-view, List mode) ---------- */\r
\r
.lmde-card {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 6px 8px;\r
  border-radius: 0;\r
  background: var(--lmde-bg);\r
  margin-bottom: 0;\r
  cursor: grab;\r
  border: none;\r
  border-bottom: 1px solid var(--lmde-bg-hover);\r
  font-size: 14px;\r
  /* Without these, a pointer-down-and-move on the row starts the browser's\r
     native text/drag selection instead of dnd-kit's drag gesture. A finger\r
     still scrolls the page from on top of a card (touch-action), and lifts\r
     it only after a long press (ui/dnd-sensors.ts), without the browser's\r
     own long-press callout. */\r
  user-select: none;\r
  -webkit-user-select: none;\r
  -webkit-touch-callout: none;\r
  touch-action: manipulation;\r
}\r
\r
.lmde-card:hover {\r
  background: var(--lmde-bg-raised);\r
}\r
\r
/*\r
  Fully hidden rather than faded (zone-header-and-reorder-preview): the\r
  floating DragOverlay ghost is now the only visible representation of a\r
  card being carried, so the original doesn't linger as a second copy while\r
  its neighbors shift to open a gap at its current hover position. Kept in\r
  the layout (not display: none) so those neighbors' shift is measured\r
  against a stable set of item sizes.\r
*/\r
.lmde-card--dragging {\r
  opacity: 0;\r
  pointer-events: none;\r
}\r
\r
/*\r
  The DragOverlay clone (deck-organizer's drag visual feedback): a\r
  semi-transparent card that follows the pointer, reading as "lifted" off\r
  the list via a slight scale-up and shadow, distinct from the dimmed\r
  in-place original (.lmde-card--dragging) it floats above.\r
*/\r
.lmde-drag-overlay {\r
  opacity: 0.85;\r
  cursor: grabbing;\r
  box-shadow: var(--lmde-shadow-menu);\r
  border: 1px solid var(--lmde-line);\r
  transform: scale(1.03);\r
}\r
\r
/*\r
  The card's quantity, left of its name (Moxfield-style): plain text until\r
  the row is hovered or the field focused, when it shows as a box to type in.\r
*/\r
.lmde-qty {\r
  box-sizing: border-box;\r
  width: 2.4em;\r
  height: 24px;\r
  flex-shrink: 0;\r
  padding: 0 4px;\r
  border: 1px solid transparent;\r
  border-radius: var(--lmde-radius);\r
  background: transparent;\r
  color: var(--lmde-text);\r
  font-family: var(--lmde-font-body);\r
  font-size: 14px;\r
  font-variant-numeric: tabular-nums;\r
  text-align: right;\r
  cursor: text;\r
  transition: border-color 0.1s ease, background 0.1s ease;\r
}\r
\r
.lmde-qty--static {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: flex-end;\r
  cursor: inherit;\r
}\r
\r
.lmde-card:hover .lmde-qty:not(.lmde-qty--static),\r
.lmde-tile:hover .lmde-qty:not(.lmde-qty--static),\r
.lmde-qty:hover:not(.lmde-qty--static) {\r
  border-color: var(--lmde-line-strong);\r
  background: var(--lmde-bg);\r
}\r
\r
.lmde-tab .lmde-qty:focus-visible,\r
.lmde-tab .lmde-qty:focus {\r
  outline: none;\r
  border-color: var(--lmde-primary);\r
  background: var(--lmde-bg);\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
.lmde-card__name {\r
  flex: 1;\r
  min-width: 0;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
  font-size: 14px;\r
}\r
\r
.lmde-mana-cost {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 2px;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-mana-cost__icon {\r
  width: 14px;\r
  height: 14px;\r
  border-radius: 50%;\r
}\r
\r
/* Separates per-face cost groups (double-faced/split/adventure cards) \u2014 the\r
   same "//" LigaMagic's and Scryfall's own names for these cards already use. */\r
.lmde-mana-cost__divider {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 11px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-card__price {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 13px;\r
  color: var(--lmde-price);\r
  cursor: pointer;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-price-input {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 13px;\r
  width: 4.6em;\r
  padding: 2px 4px;\r
  text-align: right;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  cursor: text;\r
  flex-shrink: 0;\r
}\r
\r
/*\r
  Every number input in the deck view (quantity stepper, price editor) uses\r
  its own +/- buttons or typing, not the browser's native spin arrows \u2014 those\r
  arrows also silently ate into each field's fixed width, which is why a\r
  basic land's 2-digit-or-more quantity used to clip.\r
*/\r
input[type="number"]::-webkit-outer-spin-button,\r
input[type="number"]::-webkit-inner-spin-button {\r
  -webkit-appearance: none;\r
  margin: 0;\r
}\r
\r
input[type="number"] {\r
  -moz-appearance: textfield;\r
  appearance: textfield;\r
}\r
\r
.lmde-card__price--unknown {\r
  color: var(--lmde-status-bad);\r
  font-style: italic;\r
}\r
\r
.lmde-card__price--over-budget {\r
  color: var(--lmde-status-bad);\r
  font-weight: 600;\r
  text-decoration: underline;\r
  text-decoration-style: dotted;\r
  text-underline-offset: 2px;\r
}\r
\r
.lmde-card__badge {\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-card__badge--illegal {\r
  background: var(--lmde-status-bad);\r
}\r
\r
/*\r
  Card menu button "\u22EE" (deck-organizer): always visible on every row and\r
  tile, at the row's right end; it opens the same menu as a right-click. It\r
  stops pointerdown itself, so pressing it never starts a drag.\r
*/\r
.lmde-card__menu {\r
  flex-shrink: 0;\r
  width: 20px;\r
  height: 20px;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  border: none;\r
  border-radius: 50%;\r
  background: transparent;\r
  color: var(--lmde-text-soft);\r
  font-size: 16px;\r
  font-weight: 700;\r
  line-height: 1;\r
  cursor: pointer;\r
  transition: background 0.1s ease, color 0.1s ease;\r
}\r
\r
.lmde-card__menu:hover,\r
.lmde-card__menu:focus-visible {\r
  background: var(--lmde-bg-hover);\r
  color: var(--lmde-text);\r
}\r
\r
/*\r
  List-mode artwork hover preview (card-visual-view): a floating artwork\r
  card near the pointer, offset right and vertically centered on it so it\r
  never sits directly under the cursor. Reuses the tile art's own\r
  img/placeholder classes for a consistent look with Visual view.\r
*/\r
.lmde-hover-preview {\r
  position: fixed;\r
  width: 312px;\r
  height: 445px;\r
  transform: translate(16px, -50%);\r
  border-radius: 8px;\r
  overflow: hidden;\r
  border: 1px solid var(--lmde-line);\r
  background: var(--lmde-bg);\r
  box-shadow: var(--lmde-shadow-menu);\r
  pointer-events: none;\r
  z-index: 2000;\r
}\r
\r
/* ---------- Visual view (card-visual-view) ---------- */\r
\r
.lmde-tile {\r
  display: flex;\r
  flex-direction: column;\r
  width: 210px;\r
  border-radius: 8px;\r
  cursor: grab;\r
  /* See .lmde-card: scrolls under a finger, lifts on a long press. */\r
  user-select: none;\r
  -webkit-user-select: none;\r
  -webkit-touch-callout: none;\r
  touch-action: manipulation;\r
}\r
\r
/* See .lmde-card--dragging's comment \u2014 same reasoning, List/Visual parity. */\r
.lmde-tile--dragging {\r
  opacity: 0;\r
  pointer-events: none;\r
}\r
\r
.lmde-tile__art {\r
  position: relative;\r
  width: 210px;\r
  height: 294px;\r
  border-radius: var(--lmde-radius-card);\r
  overflow: hidden;\r
  border: 1px solid var(--lmde-line);\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-tile__img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  display: block;\r
}\r
\r
.lmde-tile__placeholder {\r
  width: 100%;\r
  height: 100%;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  text-align: center;\r
  padding: 10px;\r
  font-size: 14px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-tile__placeholder--unresolved {\r
  font-style: italic;\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-tile__menu {\r
  position: absolute;\r
  top: 6px;\r
  right: 6px;\r
  width: 18px;\r
  height: 18px;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  border: none;\r
  border-radius: 50%;\r
  background: rgba(255, 255, 255, 0.92);\r
  color: var(--lmde-text);\r
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\r
  font-size: 16px;\r
  font-weight: 700;\r
  line-height: 1;\r
  cursor: pointer;\r
  transition: background 0.1s ease, color 0.1s ease;\r
}\r
\r
.lmde-tile__menu:hover,\r
.lmde-tile__menu:focus-visible {\r
  background: #ffffff;\r
}\r
\r
.lmde-tile__footer {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 6px;\r
  padding: 2px 2px 0;\r
}\r
\r
.lmde-tile__price {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 13px;\r
  color: var(--lmde-price);\r
  cursor: pointer;\r
}\r
\r
.lmde-tile-grid {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 10px;\r
  padding: 4px 2px;\r
}\r
\r
/* ---------- Stacks and compact grid (Moxfield's views) ---------- */\r
\r
/*\r
  The artwork of a stacked or compact card: a card's proportions (63:88)\r
  at the view's width, with no quantity or price footer below it.\r
*/\r
.lmde-tile--compact {\r
  --lmde-tile-w: 126px;\r
}\r
\r
.lmde-tile--stack {\r
  --lmde-tile-w: 170px;\r
}\r
\r
.lmde-tile--stack,\r
.lmde-tile--compact {\r
  width: var(--lmde-tile-w);\r
}\r
\r
.lmde-tile--stack .lmde-tile__art,\r
.lmde-tile--compact .lmde-tile__art {\r
  width: var(--lmde-tile-w);\r
  height: calc(var(--lmde-tile-w) * 88 / 63);\r
}\r
\r
.lmde-tile-grid--compact {\r
  gap: 6px;\r
}\r
\r
/* Their quantity, on the artwork's top-left corner (the menu is top-right). */\r
.lmde-tile__qty-badge {\r
  position: absolute;\r
  top: 5px;\r
  left: 5px;\r
  z-index: 1;\r
  padding: 1px 6px;\r
  border-radius: 999px;\r
  background: rgba(33, 37, 41, 0.85);\r
  color: #ffffff;\r
  font-size: 12px;\r
  font-weight: 700;\r
  line-height: 18px;\r
  font-variant-numeric: tabular-nums;\r
  pointer-events: none;\r
}\r
\r
/* Illegal in the deck's format: a red frame (there is no row to mark). */\r
.lmde-tile--illegal .lmde-tile__art {\r
  border: 2px solid var(--lmde-status-bad);\r
}\r
\r
.lmde-tile--stack .lmde-card__badge--illegal,\r
.lmde-tile--compact .lmde-card__badge--illegal {\r
  display: none;\r
}\r
\r
/*\r
  Stacks: each group is a column whose cards overlap, so only each card's\r
  name bar shows, and the last card shows whole. The pointer on a card\r
  frames it, and the side column's preview shows it.\r
*/\r
.lmde-zone__dropzone--stacks {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: flex-start;\r
  gap: 16px 14px;\r
}\r
\r
.lmde-zone__dropzone--stacks .lmde-group {\r
  width: 170px;\r
}\r
\r
.lmde-zone__dropzone--stacks .lmde-group__label {\r
  white-space: nowrap;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
\r
.lmde-stack {\r
  /* The part of each card left in view: its name bar. */\r
  --lmde-stack-strip: 30px;\r
  display: flex;\r
  flex-direction: column;\r
  padding: 4px 0;\r
}\r
\r
.lmde-stack > .lmde-tile + .lmde-tile {\r
  margin-top: calc(var(--lmde-stack-strip) - var(--lmde-tile-w) * 88 / 63);\r
}\r
\r
.lmde-stack > .lmde-tile:hover .lmde-tile__art {\r
  box-shadow: 0 0 0 2px var(--lmde-primary);\r
}\r
\r
/*\r
  A click on a stacked card brings it to the front, whole; a press anywhere\r
  else sends it back (DeckColumns). The pointer on a card only frames it and\r
  shows it in the side column's preview.\r
*/\r
.lmde-stack > .lmde-tile {\r
  position: relative;\r
}\r
\r
.lmde-stack > .lmde-tile--pinned {\r
  z-index: 2;\r
}\r
\r
.lmde-stack > .lmde-tile--pinned .lmde-tile__art {\r
  box-shadow: 0 0 0 2px var(--lmde-primary);\r
}\r
\r
/* The quantity, on the name bar's left edge, half outside the card. A\r
   single copy's shows only on the card under the pointer or in front. */\r
.lmde-tile__qty-badge--side {\r
  top: 5px;\r
  left: -7px;\r
  min-width: 20px;\r
  padding: 1px 5px;\r
  border-radius: 5px;\r
  background: #212529;\r
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.85);\r
  text-align: center;\r
  box-sizing: border-box;\r
}\r
\r
.lmde-tile--stack .lmde-tile__qty-badge--single {\r
  display: none;\r
}\r
\r
.lmde-tile--stack:hover .lmde-tile__qty-badge--single,\r
.lmde-tile--stack.lmde-tile--pinned .lmde-tile__qty-badge--single {\r
  display: block;\r
}\r
\r
/* A card's "\u22EE" would cover the mana cost on its name bar: with a mouse it\r
   shows on the card under the pointer or in front (or focused); a touch\r
   screen keeps it. */\r
@media (hover: hover) {\r
  .lmde-tile--stack .lmde-tile__menu {\r
    opacity: 0;\r
  }\r
\r
  .lmde-tile--stack:hover .lmde-tile__menu,\r
  .lmde-tile--stack.lmde-tile--pinned .lmde-tile__menu,\r
  .lmde-tile--stack .lmde-tile__menu:focus-visible {\r
    opacity: 1;\r
  }\r
}\r
\r
/* ---------- Zones (deck-organizer) ---------- */\r
\r
.lmde-zone {\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
/*\r
  Three fixed regions (zone-header-and-reorder-preview), the same in every\r
  zone regardless of which controls it has: title+count on the left, the\r
  name filter centered (empty track for zones without one), and the\r
  collapse toggle anchored to the right \u2014 via explicit grid-column\r
  assignment on each region below, not DOM order, so a zone with no filter\r
  still puts the toggle in exactly the same corner as one that has it.\r
*/\r
.lmde-zone__header {\r
  display: grid;\r
  grid-template-columns: 1fr auto 1fr;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 10px 14px 8px;\r
  margin-bottom: 4px;\r
  border-bottom: 1px solid var(--lmde-line);\r
  font-family: var(--lmde-font-body);\r
  font-size: 16px;\r
  font-weight: 700;\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-zone__title {\r
  grid-column: 1;\r
  grid-row: 1;\r
  display: flex;\r
  align-items: baseline;\r
  gap: 6px;\r
  min-width: 0;\r
}\r
\r
.lmde-zone__count {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
  font-weight: 400;\r
}\r
\r
/*\r
  The whole header is the collapse toggle (a <button>): it reads as one\r
  control, with a faint hover tint, a pointer, and on the right a chevron\r
  in a ring that turns orange on hover.\r
*/\r
.lmde-zone__header--toggle {\r
  width: 100%;\r
  margin: 0 0 4px;\r
  border: none;\r
  border-bottom: 1px solid var(--lmde-line);\r
  background: transparent;\r
  text-align: left;\r
  cursor: pointer;\r
  transition: background 0.15s ease;\r
}\r
\r
.lmde-zone__header--toggle:hover {\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-tab .lmde-zone__header--toggle:focus-visible {\r
  outline: none;\r
  box-shadow: inset var(--lmde-focus-ring);\r
}\r
\r
.lmde-zone__toggle {\r
  grid-column: 3;\r
  grid-row: 1;\r
  justify-self: end;\r
  display: inline-flex;\r
  align-items: center;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-zone__chevron {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 26px;\r
  height: 26px;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: 50%;\r
  background: var(--lmde-bg);\r
  transition:\r
    border-color 0.15s ease,\r
    color 0.15s ease;\r
}\r
\r
.lmde-zone__chevron-icon {\r
  transition: transform 0.2s ease;\r
}\r
\r
.lmde-zone__chevron-icon--collapsed {\r
  transform: rotate(-90deg);\r
}\r
\r
.lmde-zone__header--toggle:hover .lmde-zone__toggle,\r
.lmde-zone__header--toggle:focus-visible .lmde-zone__toggle {\r
  color: var(--lmde-primary-strong);\r
}\r
\r
.lmde-zone__header--toggle:hover .lmde-zone__chevron,\r
.lmde-zone__header--toggle:focus-visible .lmde-zone__chevron {\r
  border-color: var(--lmde-primary-strong);\r
}\r
\r
/* Collapsed: just the header, without the rule that separates it from cards. */\r
.lmde-zone--collapsed .lmde-zone__header--toggle,\r
.lmde-zone--collapsed > .lmde-zone__header {\r
  margin-bottom: 0;\r
  border-bottom-color: transparent;\r
}\r
\r
/* A card dragged over a collapsed zone: the whole card lights up, as a drop there moves the card in. */\r
.lmde-zone--drop-active .lmde-zone__header--toggle {\r
  background: rgba(255, 90, 0, 0.08);\r
}\r
\r
.lmde-tab__deck-list .lmde-zone--drop-active {\r
  border-color: var(--lmde-primary);\r
}\r
\r
.lmde-zone__dropzone {\r
  min-height: 28px;\r
  padding: 0 8px 8px;\r
  border-radius: var(--lmde-radius);\r
  transition: background 0.15s ease;\r
}\r
\r
.lmde-zone__dropzone--active {\r
  background: rgba(255, 90, 0, 0.08);\r
}\r
\r
/* Shown inside an open zone that holds no cards. */\r
.lmde-zone__empty {\r
  column-span: all;\r
  margin: 4px 0 0;\r
  padding: 16px 12px;\r
  border: 1px dashed var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  color: var(--lmde-text-soft);\r
  font-size: 13px;\r
  text-align: center;\r
}\r
\r
.lmde-zone__empty-hint {\r
  display: block;\r
  margin-top: 2px;\r
  font-size: 12px;\r
  opacity: 0.8;\r
}\r
\r
/*\r
  List view (Moxfield-style): the groups flow through as many ~300px\r
  columns as the card is wide, balanced, so the whole width is used. A\r
  long group continues into the next column rather than leaving the rest\r
  of the card empty; a group title never ends a column, and a row is never\r
  split.\r
*/\r
.lmde-zone__dropzone--columns {\r
  column-width: 300px;\r
  column-gap: 24px;\r
  column-fill: balance;\r
}\r
\r
.lmde-zone__dropzone--columns .lmde-group {\r
  margin-bottom: 12px;\r
}\r
\r
.lmde-zone__dropzone--columns .lmde-group__label {\r
  break-after: avoid-column;\r
  break-inside: avoid-column;\r
}\r
\r
.lmde-zone__dropzone--columns .lmde-card {\r
  break-inside: avoid-column;\r
}\r
\r
/* Comandante or Comandante Parceiro as a group inside Main Deck: its own drop target. */\r
.lmde-group--lead {\r
  border-radius: var(--lmde-radius);\r
  transition: background 0.15s ease;\r
}\r
\r
/* An empty Comandante slot in a commander format. */\r
.lmde-group__empty {\r
  margin: 4px 0 8px;\r
  padding: 10px 12px;\r
  border: 1px dashed var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  color: var(--lmde-text-soft);\r
  font-size: 13px;\r
  text-align: center;\r
}\r
\r
.lmde-group--active {\r
  background: rgba(255, 90, 0, 0.08);\r
}\r
\r
/* Mid-drag, the pointer is on a card of another group in the dragged card's\r
   own zone: a drop there changes nothing (a card's group comes from the\r
   card), so the group is greyed with a note beside its title. */\r
.lmde-group--blocked {\r
  background: var(--lmde-bg-raised);\r
  outline: 1px dashed var(--lmde-line-strong);\r
  outline-offset: -1px;\r
}\r
\r
.lmde-group--blocked .lmde-group__cards,\r
.lmde-group--blocked .lmde-tile-grid {\r
  opacity: 0.55;\r
}\r
\r
/* The slot a card from another zone opens in its own group there, where\r
   the drop will put it: the same empty space a reorder within a group\r
   leaves, one row (or one tile) tall. */\r
/*\r
  Where a card dragged in from another zone will land: an orange line on the\r
  edge of the card under the pointer (above or below a row, left or right\r
  of a tile). Drawn over the card, without moving anything, so the card\r
  stays under the pointer.\r
*/\r
.lmde-insert-mark {\r
  position: relative;\r
}\r
\r
.lmde-insert-mark::before {\r
  content: "";\r
  position: absolute;\r
  z-index: 2;\r
  border-radius: 2px;\r
  background: var(--lmde-primary);\r
  pointer-events: none;\r
}\r
\r
.lmde-card.lmde-insert-mark::before {\r
  left: 0;\r
  right: 0;\r
  height: 3px;\r
}\r
\r
.lmde-card.lmde-insert-mark--before::before {\r
  top: -2px;\r
}\r
\r
.lmde-card.lmde-insert-mark--after::before {\r
  bottom: -2px;\r
}\r
\r
.lmde-tile.lmde-insert-mark::before {\r
  top: 0;\r
  bottom: 0;\r
  width: 3px;\r
}\r
\r
.lmde-tile.lmde-insert-mark--before::before {\r
  left: -6px;\r
}\r
\r
.lmde-tile.lmde-insert-mark--after::before {\r
  right: -6px;\r
}\r
\r
/* In a stack, a line across the column: above the card's name bar, or\r
   where the next card's name bar starts (under the last card, below it). */\r
.lmde-stack > .lmde-tile.lmde-insert-mark::before {\r
  left: 0;\r
  right: 0;\r
  width: auto;\r
  height: 3px;\r
  bottom: auto;\r
}\r
\r
.lmde-stack > .lmde-tile.lmde-insert-mark--before::before {\r
  top: -3px;\r
}\r
\r
.lmde-stack > .lmde-tile.lmde-insert-mark--after::before {\r
  top: calc(var(--lmde-stack-strip) - 1px);\r
}\r
\r
.lmde-stack > .lmde-tile:last-child.lmde-insert-mark--after::before {\r
  top: auto;\r
  bottom: -4px;\r
}\r
\r
.lmde-group__hint {\r
  margin-left: 8px;\r
  font-size: 12px;\r
  font-weight: 400;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-zone__dropzone--visual .lmde-group {\r
  margin-bottom: 8px;\r
}\r
\r
.lmde-zone__error {\r
  margin: 0 14px 8px;\r
  padding: 6px 8px;\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-status-bad-soft);\r
  color: var(--lmde-status-bad);\r
  font-size: 12px;\r
}\r
\r
/* A group's title, with a rule below it as on Moxfield. */\r
.lmde-group__label {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 6px;\r
  font-size: 14px;\r
  font-weight: 700;\r
  color: var(--lmde-text);\r
  padding: 8px 8px 4px;\r
  border-bottom: 1px solid var(--lmde-line-strong);\r
}\r
\r
.lmde-group__count {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 11px;\r
  font-weight: 400;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* ---------- Charts (deck-analytics) ---------- */\r
\r
/* The three charts share one compact card (DeckCharts), so the side\r
   column fits in the viewport. A standalone chart keeps its own card. */\r
.lmde-chart {\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius-card);\r
  background: var(--lmde-bg);\r
  padding: 12px 14px;\r
}\r
\r
.lmde-chart__title {\r
  font-family: var(--lmde-font-body);\r
  font-size: 16px;\r
  font-weight: 700;\r
  margin-bottom: 10px;\r
  padding-bottom: 8px;\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-charts {\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius-card);\r
  background: var(--lmde-bg);\r
  padding: 8px 12px;\r
}\r
\r
.lmde-charts .lmde-chart {\r
  border: none;\r
  border-radius: 0;\r
  padding: 0;\r
}\r
\r
.lmde-charts .lmde-chart + .lmde-chart {\r
  margin-top: 8px;\r
}\r
\r
.lmde-charts .lmde-chart__title {\r
  font-size: 12px;\r
  margin-bottom: 4px;\r
  padding-bottom: 2px;\r
}\r
\r
.lmde-charts .lmde-chart__rows {\r
  gap: 1px;\r
}\r
\r
.lmde-charts .lmde-chart__label,\r
.lmde-charts .lmde-chart__count {\r
  font-size: 11px;\r
  line-height: 15px;\r
}\r
\r
.lmde-charts .lmde-chart__track {\r
  height: 8px;\r
}\r
\r
.lmde-chart__empty {\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
  font-style: italic;\r
  margin: 0;\r
}\r
\r
.lmde-chart__rows {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
}\r
\r
.lmde-chart__row {\r
  display: grid;\r
  grid-template-columns: 64px 1fr 24px;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
.lmde-chart__label {\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.lmde-chart__track {\r
  height: 10px;\r
  border-radius: 5px;\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-chart__bar {\r
  height: 100%;\r
  min-width: 4px;\r
  border-radius: 5px;\r
  /* Curva/Tipo buckets carry no color-identity meaning, so they fall back to\r
     this neutral hue; Cor buckets set their own color inline (see BarChart). */\r
  background: var(--lmde-text-soft);\r
  transition: width 0.2s ease, background 0.2s ease;\r
}\r
\r
.lmde-chart__count {\r
  font-family: var(--lmde-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
  text-align: right;\r
}\r
\r
/* ==========================================================================\r
   Full-tab view (deck-tab-view). The only surface this design system still\r
   serves \u2014 the floating in-page overlay it originally also styled was\r
   removed by a prior change (content-script.ts mounts no UI); there is no\r
   compact/overlay variant to maintain here anymore.\r
   ========================================================================== */\r
\r
.lmde-tab {\r
  min-height: 100vh;\r
  /* Room for "Ver p\xE1gina original" in the bottom-right corner, so the\r
     deck's last rows aren't under it. */\r
  padding-bottom: 72px;\r
  font-family: var(--lmde-font-body);\r
  font-size: 14px;\r
  line-height: 1.5;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
}\r
\r
/* Controls never pick up a UA font; focus looks like LigaMagic's inputs. */\r
.lmde-tab button,\r
.lmde-tab input,\r
.lmde-tab select {\r
  font-family: var(--lmde-font-body);\r
}\r
\r
.lmde-tab input:focus,\r
.lmde-tab select:focus,\r
.lmde-tab button:focus-visible {\r
  outline: none;\r
  border-color: var(--lmde-primary);\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
.lmde-tab__header {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  flex-wrap: wrap;\r
  padding: 10px 24px;\r
  background: var(--lmde-primary);\r
  color: #ffffff;\r
}\r
\r
/* On the orange bar the focus ring needs a white edge to show. */\r
.lmde-tab__header input:focus,\r
.lmde-tab__header select:focus,\r
.lmde-tab__header button:focus-visible {\r
  border-color: #ffffff;\r
  box-shadow: 0 0 0 0.2rem rgba(255, 255, 255, 0.6);\r
}\r
\r
/* The header's title (h1): white bold, large text (>=18.66px bold, so 3:1\r
   on --lmde-primary is enough). */\r
.lmde-tab__wordmark {\r
  margin: 0;\r
  font-size: 20px;\r
  font-weight: 700;\r
  color: #ffffff;\r
  white-space: nowrap;\r
}\r
\r
.lmde-tab__title {\r
  font-family: var(--lmde-font-body);\r
  font-size: 21px;\r
  font-weight: 700;\r
  margin: 0;\r
  letter-spacing: -0.01em;\r
}\r
\r
/* Standard sr-only clip pattern: stays in the accessibility tree (unlike\r
   display: none / visibility: hidden, which would remove it) but renders\r
   nothing visible. Used to keep an element's accessible name without\r
   showing its text on screen. */\r
.lmde-visually-hidden {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  padding: 0;\r
  margin: -1px;\r
  overflow: hidden;\r
  clip: rect(0, 0, 0, 0);\r
  white-space: nowrap;\r
  border: 0;\r
}\r
\r
/* The demo page's "Live Demo" badge (src/demo/DemoRoot.tsx). */\r
.lmde-demo__badge {\r
  margin-left: 4px;\r
  font-size: 12px;\r
  font-weight: 600;\r
  color: var(--lmde-primary-strong);\r
  background: var(--lmde-bg);\r
  border-radius: var(--lmde-radius);\r
  padding: 2px 8px;\r
}\r
\r
/* The bottom-right corner (ligamagic-native-chrome): "Ver p\xE1gina original",\r
   in the spot of the page's "Deckbuilder Enhancer" button\r
   (content/open-button.ts), so the two read as one toggle; "Nova vers\xE3o"\r
   before it. Fixed inside the host's own stacking context, so LigaMagic's\r
   dialogs still open over it. */\r
.lmde-corner {\r
  position: fixed;\r
  right: 20px;\r
  bottom: 20px;\r
  z-index: 30;\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-family: var(--lmde-font-body);\r
}\r
\r
/* "Nova vers\xE3o 0.2.0" (UpdateNotice), before "Ver p\xE1gina original": only for\r
   an install from GitHub, which doesn't update itself. A quiet outlined pill. */\r
.lmde-update {\r
  display: inline-flex;\r
  align-items: center;\r
  border: 1px solid var(--lmde-primary-strong);\r
  border-radius: 999px;\r
  background: var(--lmde-bg);\r
  white-space: nowrap;\r
}\r
\r
.lmde-update__link {\r
  padding: 7px 4px 7px 14px;\r
  font-size: 13px;\r
  font-weight: 600;\r
  line-height: 1;\r
  color: var(--lmde-primary-strong);\r
  text-decoration: none;\r
  border-radius: 999px 0 0 999px;\r
}\r
\r
.lmde-update__link:hover {\r
  text-decoration: underline;\r
}\r
\r
.lmde-update__dismiss {\r
  font: inherit;\r
  font-size: 12px;\r
  line-height: 1;\r
  color: var(--lmde-text-soft);\r
  background: none;\r
  border: 0;\r
  border-radius: 0 999px 999px 0;\r
  padding: 7px 12px 7px 6px;\r
  cursor: pointer;\r
}\r
\r
.lmde-update__dismiss:hover {\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-update__link:focus-visible,\r
.lmde-update__dismiss:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
/* "Ver p\xE1gina original" (ShowOriginalButton): a round "\u2715" that widens on\r
   hover or focus to show its label. White on --lmde-primary-strong (4.88:1). */\r
.lmde-floating-action {\r
  display: inline-flex;\r
  align-items: center;\r
  height: 40px;\r
  padding: 0;\r
  font: inherit;\r
  font-size: 14px;\r
  font-weight: 600;\r
  line-height: 1;\r
  color: #ffffff;\r
  background: var(--lmde-primary-strong);\r
  border: 1px solid var(--lmde-primary-strong);\r
  border-radius: 999px;\r
  cursor: pointer;\r
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);\r
  transition: background 0.15s ease;\r
}\r
\r
.lmde-floating-action__label {\r
  max-width: 0;\r
  overflow: hidden;\r
  white-space: nowrap;\r
  transition: max-width 0.2s ease, padding 0.2s ease;\r
}\r
\r
.lmde-floating-action__icon {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 38px;\r
  font-size: 16px;\r
}\r
\r
.lmde-floating-action:hover,\r
.lmde-floating-action:focus-visible {\r
  background: var(--lmde-primary-hover);\r
  border-color: var(--lmde-primary-hover);\r
}\r
\r
.lmde-floating-action:hover .lmde-floating-action__label,\r
.lmde-floating-action:focus-visible .lmde-floating-action__label {\r
  max-width: 200px;\r
  padding-left: 16px;\r
}\r
\r
.lmde-floating-action:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring), 0 2px 8px rgba(0, 0, 0, 0.25);\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .lmde-floating-action__label {\r
    transition: none;\r
  }\r
}\r
\r
/* Right-click menu on a card (CardContextMenu): move to another zone or\r
   remove. Above the hover preview (z-index 2000). */\r
.lmde-context-menu {\r
  position: fixed;\r
  z-index: 2100;\r
  min-width: 200px;\r
  max-width: 280px;\r
  padding: 4px 0;\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  box-shadow: var(--lmde-shadow-menu);\r
  font-size: 13px;\r
}\r
\r
.lmde-context-menu__title {\r
  padding: 6px 12px 4px;\r
  font-size: 12px;\r
  font-weight: 700;\r
  color: var(--lmde-text-soft);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.lmde-context-menu__item {\r
  display: block;\r
  width: 100%;\r
  font: inherit;\r
  text-align: left;\r
  color: var(--lmde-text);\r
  background: none;\r
  border: 0;\r
  padding: 6px 12px;\r
  cursor: pointer;\r
}\r
\r
.lmde-context-menu__item:disabled {\r
  color: var(--lmde-line-strong);\r
  cursor: default;\r
}\r
\r
.lmde-context-menu__item:hover:not(:disabled),\r
.lmde-context-menu__item:focus-visible {\r
  outline: none;\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-context-menu__item--danger {\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-context-menu__separator {\r
  height: 1px;\r
  margin: 4px 0;\r
  background: var(--lmde-line);\r
}\r
\r
/* ---------- Card sheet (CardSheet): small screens ---------- */\r
\r
/*\r
  Where the side preview is hidden (max-width: 900px), a tap on a card opens\r
  this sheet from the bottom of the screen: the card's image, its quantity\r
  and the same actions as its right-click menu, as large touch targets.\r
  Above the deck bar, the footer and the context menu.\r
*/\r
/* The modal <dialog> the sheet opens in (in the top layer): only a full-screen frame. */\r
.lmde-sheet-layer {\r
  position: fixed;\r
  inset: 0;\r
  z-index: 2200;\r
  width: 100%;\r
  height: 100%;\r
  max-width: none;\r
  max-height: none;\r
  margin: 0;\r
  padding: 0;\r
  border: 0;\r
  background: transparent;\r
  color: inherit;\r
  overflow: hidden;\r
}\r
\r
.lmde-sheet-layer::backdrop {\r
  background: transparent;\r
}\r
\r
.lmde-sheet-backdrop {\r
  position: fixed;\r
  inset: 0;\r
  z-index: 2200;\r
  display: flex;\r
  align-items: flex-end;\r
  justify-content: center;\r
  /* --lmde-sheet-shade fades the shade as the sheet is pulled down (use-swipe-to-close.ts). */\r
  background: rgba(33, 37, 41, calc(0.45 * var(--lmde-sheet-shade, 1)));\r
  overscroll-behavior: contain;\r
  animation: lmde-fade-in 0.15s ease-out;\r
  transition: background-color 0.18s ease-out;\r
}\r
\r
.lmde-sheet {\r
  display: flex;\r
  flex-direction: column;\r
  width: 100%;\r
  max-width: 480px;\r
  max-height: calc(100% - 24px);\r
  background: var(--lmde-bg);\r
  border-radius: 14px 14px 0 0;\r
  box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.18);\r
  font-family: var(--lmde-font-body);\r
  color: var(--lmde-text);\r
  animation: lmde-sheet-in 0.2s ease-out;\r
  /* Back up, or away, when a pull ends. */\r
  transition: transform 0.18s ease-out;\r
}\r
\r
/* While a finger pulls it down, the sheet follows it at once. */\r
.lmde-sheet--pulling,\r
.lmde-sheet-backdrop:has(.lmde-sheet--pulling) {\r
  transition: none;\r
}\r
\r
/* The grab handle: the sheet can be pulled down to close. */\r
.lmde-sheet__handle {\r
  flex: none;\r
  width: 36px;\r
  height: 4px;\r
  margin: 8px auto 0;\r
  border-radius: 2px;\r
  background: var(--lmde-line-strong);\r
}\r
\r
.lmde-sheet__header {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 12px;\r
  padding: 6px 12px 10px 16px;\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-sheet__heading {\r
  flex: 1;\r
  min-width: 0;\r
}\r
\r
.lmde-sheet__title {\r
  margin: 0;\r
  font-size: 17px;\r
  font-weight: 700;\r
  line-height: 1.3;\r
  overflow-wrap: anywhere;\r
}\r
\r
.lmde-sheet__subtitle {\r
  margin: 2px 0 0;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
  overflow-wrap: anywhere;\r
}\r
\r
.lmde-sheet__close {\r
  flex: none;\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 36px;\r
  height: 36px;\r
  margin: -4px 0 0;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: 50%;\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text-soft);\r
  cursor: pointer;\r
}\r
\r
.lmde-sheet__close:hover {\r
  color: var(--lmde-primary-strong);\r
  border-color: var(--lmde-primary);\r
}\r
\r
.lmde-sheet__body {\r
  overflow-y: auto;\r
  overscroll-behavior: contain;\r
  padding: 16px 16px calc(16px + env(safe-area-inset-bottom, 0px));\r
}\r
\r
/* The card at a size its text can be read at, with its own corner radius. */\r
.lmde-sheet__art {\r
  width: min(72vw, 300px);\r
  aspect-ratio: 488 / 680;\r
  margin: 0 auto;\r
  border-radius: 4.75% / 3.5%;\r
  overflow: hidden;\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-sheet__img {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
}\r
\r
.lmde-sheet__placeholder {\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  height: 100%;\r
  padding: 16px;\r
  border: 1px dashed var(--lmde-line-strong);\r
  border-radius: inherit;\r
  text-align: center;\r
  font-size: 14px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-sheet__placeholder--unresolved {\r
  font-style: italic;\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-sheet__meta {\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  flex-wrap: wrap;\r
  gap: 4px 10px;\r
  margin-top: 10px;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
  text-align: center;\r
}\r
\r
.lmde-sheet__quantity {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px;\r
  margin-top: 16px;\r
  padding: 8px 0;\r
  border-top: 1px solid var(--lmde-line);\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-sheet__quantity-label {\r
  font-size: 15px;\r
  font-weight: 600;\r
}\r
\r
.lmde-stepper {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
}\r
\r
.lmde-stepper__button {\r
  width: 40px;\r
  height: 40px;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
  font: inherit;\r
  font-size: 20px;\r
  line-height: 1;\r
  cursor: pointer;\r
}\r
\r
.lmde-stepper__button:hover:not(:disabled) {\r
  border-color: var(--lmde-primary);\r
  color: var(--lmde-primary-strong);\r
}\r
\r
.lmde-stepper__button:disabled {\r
  color: var(--lmde-text-soft);\r
  opacity: 0.45;\r
  cursor: default;\r
}\r
\r
.lmde-stepper__value {\r
  min-width: 36px;\r
  text-align: center;\r
  font-size: 17px;\r
  font-weight: 700;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.lmde-sheet__actions {\r
  list-style: none;\r
  margin: 0;\r
  padding: 6px 0;\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-sheet__actions:last-child {\r
  border-bottom: 0;\r
}\r
\r
.lmde-sheet__action {\r
  display: block;\r
  width: 100%;\r
  min-height: 44px;\r
  padding: 10px 4px;\r
  border: 0;\r
  background: none;\r
  font: inherit;\r
  font-size: 15px;\r
  text-align: left;\r
  color: var(--lmde-text);\r
  cursor: pointer;\r
}\r
\r
.lmde-sheet__action:hover:not(:disabled) {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-sheet__action--danger {\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-tab .lmde-sheet__close:focus-visible,\r
.lmde-tab .lmde-stepper__button:focus-visible,\r
.lmde-tab .lmde-sheet__action:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
@keyframes lmde-fade-in {\r
  from {\r
    opacity: 0;\r
  }\r
}\r
\r
@keyframes lmde-sheet-in {\r
  from {\r
    transform: translateY(24px);\r
    opacity: 0;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .lmde-sheet-backdrop,\r
  .lmde-sheet {\r
    animation: none;\r
    transition: none;\r
  }\r
}\r
\r
/* A tap on a card opens its sheet. */\r
@media (max-width: 900px) {\r
  .lmde-card,\r
  .lmde-tile {\r
    cursor: pointer;\r
  }\r
\r
  /* The sheet has every action a stacked card's "\u22EE" would open, and the\r
     "\u22EE" would cover the card's name bar. */\r
  .lmde-tile--stack .lmde-tile__menu {\r
    display: none;\r
  }\r
}\r
\r
/* "Salvar" (ligamagic-deck-save, SaveButton.tsx): a floppy-disk icon that\r
   spins while saving and turns green with a check once saved. */\r
.lmde-tab__save {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  box-sizing: border-box;\r
  width: var(--lmde-control-height);\r
  font: inherit;\r
  padding: 0;\r
  border-radius: var(--lmde-radius);\r
  border: 1px solid rgba(255, 255, 255, 0.7);\r
  background: var(--lmde-primary-strong);\r
  color: #ffffff;\r
  cursor: pointer;\r
  white-space: nowrap;\r
}\r
\r
.lmde-tab__save:hover:not(:disabled) {\r
  background: var(--lmde-primary-hover);\r
}\r
\r
.lmde-tab__save:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
.lmde-deckbar .lmde-tab__save--saved,\r
.lmde-deckbar .lmde-tab__save--saved:hover:not(:disabled) {\r
  background: var(--lmde-status-good-fill);\r
  border-color: var(--lmde-status-good-fill);\r
}\r
\r
.lmde-tab__save-spinner {\r
  width: 14px;\r
  height: 14px;\r
  border: 2px solid rgba(255, 255, 255, 0.45);\r
  border-top-color: #ffffff;\r
  border-radius: 50%;\r
  animation: lmde-spin 0.8s linear infinite;\r
}\r
\r
@keyframes lmde-spin {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
\r
/* Disabled: a muted white chip rather than a faded orange one, so the\r
   label keeps its contrast. */\r
.lmde-tab__save:disabled {\r
  cursor: default;\r
  background: rgba(255, 255, 255, 0.85);\r
  border-color: transparent;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* The deck bar (ligamagic-native-chrome): replaces the orange header inside\r
   the extension, since LigaMagic's own orange header now sits right above\r
   the deckbuilder. White, like LigaMagic's deck header: its "\u2630" menu, the\r
   deck's name in bold and the saved format below it, then the controls.\r
   The demo keeps the orange .lmde-tab__header, having no LigaMagic header. */\r
.lmde-deckbar {\r
  display: flex;\r
  align-items: center;\r
  gap: 16px;\r
  /* One line at any width: the deck's name gives way (ellipsis). */\r
  flex-wrap: nowrap;\r
  padding: 10px 24px;\r
  border-bottom: 1px solid var(--lmde-line);\r
  background: var(--lmde-bg);\r
  /* One bar for the deck and its numbers: it stays visible while the deck\r
     list (routinely ~90-100 rows) scrolls past. Opaque, so nothing shows\r
     through. */\r
  position: sticky;\r
  top: 0;\r
  z-index: 10;\r
}\r
\r
.lmde-deckbar > * {\r
  flex-shrink: 0;\r
}\r
\r
.lmde-deckbar__title {\r
  display: flex;\r
  flex-direction: column;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
\r
.lmde-deckbar__name {\r
  font-size: 18px;\r
  font-weight: 700;\r
  line-height: 1.25;\r
  color: var(--lmde-text);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.lmde-deckbar__format {\r
  font-size: 12px;\r
  font-weight: 600;\r
  color: var(--lmde-text-soft);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
/* On the white bar, fields get a border instead of sitting on orange. */\r
.lmde-toolbar .lmde-search__input {\r
  border: 1px solid var(--lmde-line-strong);\r
}\r
\r
.lmde-deckbar .lmde-tab__save {\r
  border-color: var(--lmde-primary-strong);\r
}\r
\r
/* "Salvar" stays orange while it saves; the spinner says it is busy. */\r
.lmde-deckbar .lmde-tab__save:disabled {\r
  background: var(--lmde-primary-strong);\r
  border-color: var(--lmde-primary-strong);\r
  color: #ffffff;\r
}\r
\r
/* LigaMagic's deck menu, mirrored (DeckMenu.tsx). */\r
.lmde-deck-menu {\r
  position: relative;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-deck-menu__button {\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 32px;\r
  height: 32px;\r
  padding: 0;\r
  border: 1px solid transparent;\r
  border-radius: var(--lmde-radius);\r
  background: none;\r
  color: var(--lmde-text-soft);\r
  cursor: pointer;\r
}\r
\r
.lmde-deck-menu__button:hover,\r
.lmde-deck-menu__button[aria-expanded="true"] {\r
  background: var(--lmde-bg-hover);\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-deck-menu__list {\r
  position: absolute;\r
  top: calc(100% + 4px);\r
  left: 0;\r
  z-index: 30;\r
  min-width: 240px;\r
  padding: 0;\r
  background: var(--lmde-bg-raised);\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  box-shadow: var(--lmde-shadow-menu);\r
}\r
\r
.lmde-deck-menu__item {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  width: 100%;\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  text-align: left;\r
  color: var(--lmde-text);\r
  background: none;\r
  border: 0;\r
  border-bottom: 1px solid var(--lmde-line);\r
  padding: 9px 14px;\r
  cursor: pointer;\r
}\r
\r
.lmde-deck-menu__item:hover,\r
.lmde-deck-menu__item:focus-visible {\r
  outline: none;\r
  box-shadow: none;\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-deck-menu__group:last-child > .lmde-deck-menu__item,\r
.lmde-deck-menu__list > .lmde-deck-menu__item:last-child {\r
  border-bottom: 0;\r
}\r
\r
.lmde-deck-menu__sub {\r
  background: var(--lmde-bg);\r
  border-bottom: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-deck-menu__sub .lmde-deck-menu__item {\r
  padding-left: 28px;\r
  font-weight: 400;\r
}\r
\r
.lmde-deck-menu__arrow {\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-deck-menu__empty {\r
  padding: 9px 14px;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* Card search (card-search spec): only on decks the user can edit. The\r
   results panel drops below the field, over the deck. */\r
.lmde-search {\r
  position: relative;\r
  flex: 1 1 360px;\r
  max-width: 560px;\r
}\r
\r
/* The field, with the magnifier at its left. */\r
.lmde-search__field {\r
  position: relative;\r
  display: block;\r
}\r
\r
.lmde-search__icon {\r
  position: absolute;\r
  top: 50%;\r
  left: 10px;\r
  transform: translateY(-50%);\r
  color: var(--lmde-text-soft);\r
  pointer-events: none;\r
}\r
\r
.lmde-search__input {\r
  box-sizing: border-box;\r
  width: 100%;\r
  font: inherit;\r
  font-size: 14px;\r
  padding: 8px 12px 8px 30px;\r
  text-overflow: ellipsis;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid transparent;\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-search__panel {\r
  position: absolute;\r
  top: calc(100% + 4px);\r
  left: 0;\r
  right: 0;\r
  z-index: 20;\r
  max-height: 60vh;\r
  overflow-y: auto;\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  box-shadow: var(--lmde-shadow-menu);\r
}\r
\r
.lmde-search__results {\r
  list-style: none;\r
  margin: 0;\r
  padding: 4px 0;\r
}\r
\r
.lmde-search__result {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 6px 10px;\r
  font-size: 13px;\r
}\r
\r
.lmde-search__names {\r
  display: flex;\r
  flex-direction: column;\r
  flex: 1;\r
  min-width: 0;\r
}\r
\r
/* The result's name with its mana cost beside it, as in the deck's rows. */\r
.lmde-search__title {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  min-width: 0;\r
}\r
\r
.lmde-search__add {\r
  display: flex;\r
  gap: 4px;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-search__zone,\r
.lmde-search__add-button {\r
  font: inherit;\r
  font-size: 12px;\r
  padding: 2px 6px;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
/* Adding a card is the positive action here: LigaMagic's green. */\r
.lmde-search__add-button {\r
  cursor: pointer;\r
  font-weight: 600;\r
  color: #ffffff;\r
  background: var(--lmde-status-good);\r
  border-color: var(--lmde-status-good);\r
}\r
\r
.lmde-search__add-button:hover {\r
  background: #0f5f27;\r
}\r
\r
.lmde-search__feedback {\r
  margin: 0;\r
  padding: 6px 10px;\r
  font-size: 12px;\r
  border-top: 1px solid var(--lmde-line);\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-search__feedback--duplicate,\r
.lmde-search__feedback--rejected {\r
  color: var(--lmde-text);\r
  background: var(--lmde-status-bad-soft);\r
}\r
\r
.lmde-search__result + .lmde-search__result {\r
  border-top: 1px solid var(--lmde-line);\r
}\r
\r
.lmde-search__name-secondary {\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* Where a result already is in the deck, and how many. */\r
.lmde-search__presence {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 4px;\r
  margin-top: 2px;\r
}\r
\r
.lmde-search__in-deck {\r
  font-size: 11px;\r
  font-weight: 600;\r
  color: var(--lmde-status-good);\r
  background: var(--lmde-status-good-soft);\r
  border-radius: var(--lmde-radius);\r
  padding: 0 6px;\r
}\r
\r
.lmde-search__message {\r
  margin: 0;\r
  padding: 8px 10px;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-search__message p {\r
  margin: 0 0 6px;\r
}\r
\r
.lmde-search__message--warning {\r
  color: var(--lmde-text);\r
  background: var(--lmde-status-bad-soft);\r
}\r
\r
.lmde-search__note {\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-search__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
}\r
\r
.lmde-search__action {\r
  font: inherit;\r
  font-size: 12px;\r
  padding: 3px 8px;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  cursor: pointer;\r
}\r
\r
.lmde-tab__status {\r
  padding: 40px 24px;\r
  color: var(--lmde-text-soft);\r
  font-size: 16px;\r
}\r
\r
/* ---------- First load (DeckSkeleton) ---------- */\r
\r
/*\r
  Until the cards have their Scryfall data, placeholders in the deck's own\r
  shape stand in for it: the toolbar, the card preview, the charts and the\r
  zones, with a soft shine sweeping across them.\r
*/\r
.lmde-skeleton {\r
  display: block;\r
  border-radius: 4px;\r
  background: linear-gradient(\r
    100deg,\r
    var(--lmde-skeleton) 40%,\r
    var(--lmde-skeleton-shine) 50%,\r
    var(--lmde-skeleton) 60%\r
  );\r
  background-size: 300% 100%;\r
  background-attachment: fixed;\r
  animation: lmde-shine 1.6s ease-in-out infinite;\r
}\r
\r
@keyframes lmde-shine {\r
  from {\r
    background-position: 100% 0;\r
  }\r
  to {\r
    background-position: 0 0;\r
  }\r
}\r
\r
/* The toolbar's placeholders (SkeletonToolbar in DeckSkeleton.tsx): a\r
   shimmering box the size of the real control inside it, which stays\r
   hidden. */\r
.lmde-skeleton__ghost {\r
  display: flex;\r
  width: fit-content;\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-skeleton__ghost > * {\r
  visibility: hidden;\r
}\r
\r
.lmde-skeleton__search {\r
  height: var(--lmde-control-height);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
/* The preview keeps the card's own corner radius (.lmde-preview). */\r
.lmde-preview.lmde-skeleton {\r
  border-radius: 4.75% / 3.5%;\r
}\r
\r
.lmde-skeleton__chart + .lmde-skeleton__chart {\r
  margin-top: 12px;\r
}\r
\r
.lmde-skeleton__chart-title {\r
  width: 96px;\r
  height: 11px;\r
  margin: 2px 0 8px;\r
}\r
\r
.lmde-skeleton__chart-row {\r
  display: grid;\r
  grid-template-columns: 64px minmax(0, 1fr);\r
  align-items: center;\r
  gap: 12px;\r
  height: 16px;\r
}\r
\r
.lmde-skeleton__chart-label {\r
  height: 8px;\r
}\r
\r
.lmde-skeleton__chart-track {\r
  height: 8px;\r
}\r
\r
.lmde-skeleton__count {\r
  width: 22px;\r
  height: 11px;\r
  align-self: center;\r
}\r
\r
.lmde-skeleton__chevron {\r
  grid-column: 3;\r
  grid-row: 1;\r
  justify-self: end;\r
  width: 26px;\r
  height: 26px;\r
  border-radius: 50%;\r
}\r
\r
.lmde-skeleton__group-title {\r
  height: 13px;\r
  align-self: center;\r
}\r
\r
/* A card row's shape (.lmde-card): quantity, name, mana cost and price. */\r
.lmde-skeleton__row {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  height: 37px;\r
  padding: 0 8px;\r
  border-bottom: 1px solid var(--lmde-bg-hover);\r
  break-inside: avoid-column;\r
}\r
\r
.lmde-skeleton__qty {\r
  flex: none;\r
  width: 10px;\r
  height: 12px;\r
}\r
\r
.lmde-skeleton__name {\r
  flex: 0 1 auto;\r
  min-width: 40px;\r
  max-width: 55%;\r
  height: 12px;\r
}\r
\r
.lmde-skeleton__pips {\r
  display: flex;\r
  gap: 3px;\r
  margin-left: auto;\r
}\r
\r
.lmde-skeleton__pip {\r
  width: 14px;\r
  height: 14px;\r
  border-radius: 50%;\r
}\r
\r
.lmde-skeleton__price {\r
  flex: none;\r
  width: 48px;\r
  height: 12px;\r
}\r
\r
/* "Carregando as cartas\u2026", where Main Deck's collapse toggle will be. */\r
/* In the chevron's place (.lmde-zone__chevron), as tall, so the header\r
   keeps its height when the cards arrive. */\r
.lmde-skeleton__status {\r
  grid-column: 3;\r
  grid-row: 1;\r
  justify-self: end;\r
  min-height: 26px;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  font-size: 13px;\r
  font-weight: 400;\r
  color: var(--lmde-text-soft);\r
  white-space: nowrap;\r
}\r
\r
.lmde-spinner {\r
  flex: none;\r
  width: 24px;\r
  height: 24px;\r
  border: 3px solid var(--lmde-line);\r
  border-top-color: var(--lmde-primary);\r
  border-radius: 50%;\r
  animation: lmde-spin 0.8s linear infinite;\r
}\r
\r
.lmde-spinner--small {\r
  width: 16px;\r
  height: 16px;\r
  border-width: 2px;\r
}\r
\r
@keyframes lmde-spin {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .lmde-skeleton {\r
    animation: none;\r
  }\r
\r
  .lmde-spinner {\r
    animation-duration: 2.4s;\r
  }\r
}\r
\r
.lmde-tab__body,\r
.lmde-tab__skeleton {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
  padding: 12px 12px 16px;\r
  max-width: 1680px;\r
  margin: 0 auto;\r
}\r
\r
/* The deck's checks, beside "Salvar": its value (DeckTotals) and legality. */\r
.lmde-deckbar__checks {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
/* The deck's value (DeckTotals): green within the budget, red above it,\r
   plain in a format with no budget. The share of the budget shows in a\r
   tooltip on hover or focus. */\r
.lmde-totals {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
.lmde-total {\r
  position: relative;\r
  display: inline-flex;\r
  align-items: baseline;\r
  gap: 4px;\r
  box-sizing: border-box;\r
  height: var(--lmde-control-height);\r
  padding: 0 10px;\r
  line-height: var(--lmde-control-height);\r
  border-radius: var(--lmde-radius);\r
  font-variant-numeric: tabular-nums;\r
  white-space: nowrap;\r
  cursor: default;\r
}\r
\r
.lmde-total:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
.lmde-total__amount {\r
  font-size: 15px;\r
  font-weight: 700;\r
}\r
\r
.lmde-total--ok {\r
  color: var(--lmde-status-good);\r
  background: var(--lmde-status-good-soft);\r
}\r
\r
.lmde-total--over {\r
  color: var(--lmde-status-bad);\r
  background: var(--lmde-status-bad-soft);\r
}\r
\r
.lmde-total--neutral {\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-total__tip {\r
  position: absolute;\r
  top: calc(100% + 6px);\r
  right: 0;\r
  z-index: 30;\r
  display: none;\r
  flex-direction: column;\r
  gap: 2px;\r
  padding: 6px 10px;\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  box-shadow: var(--lmde-shadow-menu);\r
  color: var(--lmde-text);\r
  font-size: 12px;\r
  font-weight: 400;\r
  line-height: 1.4;\r
  text-align: left;\r
}\r
\r
.lmde-total:hover .lmde-total__tip,\r
.lmde-total:focus .lmde-total__tip {\r
  display: flex;\r
}\r
\r
.lmde-total__tip-line:first-child {\r
  font-weight: 700;\r
}\r
\r
/* The deck's legality (LegalitySummary): a short chip whose details (the\r
   full verdict and the illegal cards) open on a click. */\r
.lmde-legality {\r
  position: relative;\r
}\r
\r
.lmde-legality__chip {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  box-sizing: border-box;\r
  height: var(--lmde-control-height);\r
  padding: 0 10px;\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  white-space: nowrap;\r
  cursor: pointer;\r
}\r
\r
.lmde-legality__chip:hover {\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-legality__chip:focus-visible {\r
  outline: none;\r
  box-shadow: var(--lmde-focus-ring);\r
}\r
\r
.lmde-legality__dot {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--lmde-status-good-fill);\r
  flex-shrink: 0;\r
}\r
\r
.lmde-legality--illegal {\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-legality--illegal .lmde-legality__dot {\r
  background: var(--lmde-status-bad);\r
}\r
\r
.lmde-legality--unknown .lmde-legality__dot {\r
  background: var(--lmde-status-warn);\r
}\r
\r
/* A format with no legality data (all-ligamagic-formats): neutral, not "all legal". */\r
.lmde-legality--unchecked {\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-legality--unchecked .lmde-legality__dot {\r
  background: var(--lmde-text-soft);\r
}\r
\r
.lmde-legality__panel {\r
  position: absolute;\r
  top: calc(100% + 6px);\r
  right: 0;\r
  z-index: 30;\r
  box-sizing: border-box;\r
  width: max-content;\r
  min-width: 220px;\r
  /* Anchored at the chip's right edge, left of "Salvar": kept clear of the screen's left edge. */\r
  max-width: min(320px, calc(100vw - 80px));\r
  max-height: 60vh;\r
  overflow-y: auto;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 6px;\r
  padding: 10px 12px;\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  box-shadow: var(--lmde-shadow-menu);\r
  color: var(--lmde-text);\r
  font-size: 13px;\r
  line-height: 1.4;\r
  text-align: left;\r
}\r
\r
.lmde-legality__verdict {\r
  font-weight: 700;\r
}\r
\r
.lmde-legality__cards {\r
  margin: 0;\r
  padding-left: 18px;\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-legality__format,\r
.lmde-legality__as-of {\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* ---------- Toolbar: filter and view controls (scrolls away) ---------- */\r
\r
/* The row under the deck bar: "Filtros", view, grouping and sort on the\r
   left; card search at the right end. Scrolls away with the page. */\r
.lmde-toolbar {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 10px 20px;\r
}\r
\r
.lmde-toolbar__end {\r
  flex: 1 1 auto;\r
  display: flex;\r
  align-items: center;\r
  justify-content: flex-end;\r
  gap: 10px 12px;\r
  margin-left: auto;\r
  min-width: 0;\r
}\r
\r
.lmde-toolbar__end .lmde-search {\r
  flex: 0 1 340px;\r
  min-width: 220px;\r
}\r
\r
/* "Filtros" and its menu (FilterMenu.tsx). */\r
.lmde-filter {\r
  position: relative;\r
}\r
\r
.lmde-filter__button {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  padding: 0 12px;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
  cursor: pointer;\r
}\r
\r
.lmde-filter__button:hover,\r
.lmde-filter__button[aria-expanded="true"] {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-filter__button--active {\r
  border-color: var(--lmde-primary-strong);\r
  color: var(--lmde-primary-strong);\r
}\r
\r
.lmde-filter__count {\r
  min-width: 18px;\r
  height: 18px;\r
  padding: 0 5px;\r
  box-sizing: border-box;\r
  border-radius: 9px;\r
  background: var(--lmde-primary-strong);\r
  color: #ffffff;\r
  font-size: 11px;\r
  line-height: 18px;\r
  text-align: center;\r
}\r
\r
.lmde-filter__panel {\r
  position: absolute;\r
  top: calc(100% + 4px);\r
  left: 0;\r
  z-index: 30;\r
  box-sizing: border-box;\r
  width: 340px;\r
  max-width: calc(100vw - 24px);\r
  max-height: 70vh;\r
  overflow-y: auto;\r
  padding: 12px 14px;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius);\r
  box-shadow: var(--lmde-shadow-menu);\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-filter__section {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 6px;\r
  margin: 0;\r
  padding: 0;\r
  border: 0;\r
  min-width: 0;\r
}\r
\r
.lmde-filter__heading {\r
  padding: 0;\r
  font-size: 12px;\r
  font-weight: 700;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-filter__text {\r
  box-sizing: border-box;\r
  width: 100%;\r
  height: var(--lmde-control-height);\r
  font: inherit;\r
  font-size: 13px;\r
  padding: 0 10px;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-filter__text::placeholder {\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-filter__chips {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
}\r
\r
.lmde-filter__chip {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  min-width: 30px;\r
  height: 28px;\r
  padding: 0 9px;\r
  font: inherit;\r
  font-size: 12px;\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: 14px;\r
  cursor: pointer;\r
}\r
\r
.lmde-filter__chip:hover {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-filter__chip[aria-pressed="true"] {\r
  background: var(--lmde-primary-strong);\r
  border-color: var(--lmde-primary-strong);\r
  color: #ffffff;\r
}\r
\r
.lmde-filter__chip--mana {\r
  padding: 0 5px;\r
}\r
\r
.lmde-filter__chip--mana[aria-pressed="true"] {\r
  background: var(--lmde-bg);\r
  box-shadow: 0 0 0 2px var(--lmde-primary-strong);\r
}\r
\r
.lmde-filter__range {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-filter__footer {\r
  display: flex;\r
  justify-content: flex-end;\r
}\r
\r
.lmde-filter__clear {\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  padding: 6px 12px;\r
  color: var(--lmde-primary-strong);\r
  background: none;\r
  border: 1px solid transparent;\r
  border-radius: var(--lmde-radius);\r
  cursor: pointer;\r
}\r
\r
.lmde-filter__clear:hover:not(:disabled) {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-filter__clear:disabled {\r
  color: var(--lmde-text-soft);\r
  cursor: default;\r
}\r
\r
/* "Visualiza\xE7\xE3o" in the row: its name, then the views' segmented control. */\r
.lmde-view-field {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* A segmented control (SegmentedControl in ChoiceControls.tsx): radio\r
   buttons sharing one "Filtros"-style box, the chosen one filled. */\r
.lmde-segmented {\r
  display: inline-flex;\r
  box-sizing: border-box;\r
  height: var(--lmde-control-height);\r
  background: var(--lmde-bg);\r
  border: 1px solid var(--lmde-line-strong);\r
  border-radius: var(--lmde-radius);\r
}\r
\r
.lmde-segmented__option {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 6px;\r
  min-width: calc(var(--lmde-control-height) + 2px);\r
  padding: 0 8px;\r
  font: inherit;\r
  font-size: 13px;\r
  color: var(--lmde-text-soft);\r
  background: none;\r
  border: 0;\r
  border-left: 1px solid var(--lmde-line-strong);\r
  cursor: pointer;\r
}\r
\r
.lmde-segmented__option:first-child {\r
  border-left: 0;\r
  border-radius: var(--lmde-radius) 0 0 var(--lmde-radius);\r
}\r
\r
.lmde-segmented__option:last-child {\r
  border-radius: 0 var(--lmde-radius) var(--lmde-radius) 0;\r
}\r
\r
.lmde-segmented__option:hover {\r
  color: var(--lmde-text);\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-segmented__option[aria-checked="true"] {\r
  color: #ffffff;\r
  background: var(--lmde-primary-strong);\r
}\r
\r
/* Above its neighbors, so the whole focus ring shows. */\r
.lmde-segmented__option:focus-visible {\r
  position: relative;\r
  z-index: 1;\r
}\r
\r
.lmde-segmented__option:disabled {\r
  cursor: default;\r
}\r
\r
/* "Agrupar por" and "Ordenar por" (ChoiceMenu in ChoiceControls.tsx): a\r
   "Filtros"-style button with the control's name, its value and a chevron,\r
   opening a list. */\r
.lmde-choice__name {\r
  font-weight: 400;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-choice__chevron {\r
  margin-left: 2px;\r
  color: var(--lmde-text-soft);\r
  transition: transform 0.15s ease;\r
}\r
\r
.lmde-choice__button[aria-expanded="true"] .lmde-choice__chevron {\r
  transform: rotate(180deg);\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .lmde-choice__chevron {\r
    transition: none;\r
  }\r
}\r
\r
.lmde-choice__button:disabled {\r
  cursor: default;\r
}\r
\r
.lmde-choice__panel {\r
  width: max-content;\r
  min-width: 100%;\r
  padding: 6px;\r
  gap: 4px;\r
}\r
\r
.lmde-choice__list {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
}\r
\r
.lmde-choice__option {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  width: 100%;\r
  padding: 7px 12px 7px 8px;\r
  font: inherit;\r
  font-size: 13px;\r
  text-align: left;\r
  color: var(--lmde-text);\r
  background: none;\r
  border: 0;\r
  border-radius: var(--lmde-radius);\r
  cursor: pointer;\r
}\r
\r
.lmde-choice__option:hover {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-choice__option[aria-selected="true"] {\r
  font-weight: 600;\r
}\r
\r
/* The chosen option's mark: orange, a non-text mark (3:1), so it holds on\r
   the hovered row too. */\r
.lmde-choice__check {\r
  flex: 0 0 12px;\r
  text-align: center;\r
  color: var(--lmde-primary-strong);\r
}\r
\r
.lmde-choice__note {\r
  max-width: 260px;\r
  margin: 0;\r
  padding: 4px 8px 6px;\r
  font-size: 12px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
/* "Exibi\xE7\xE3o" (ViewMenu in DeckToolbar.tsx): phones only, in place of the\r
   view, grouping and sort controls in the row. The views fill its width,\r
   each with its name under its icon. */\r
.lmde-view-menu {\r
  display: none;\r
}\r
\r
.lmde-view-menu__panel {\r
  width: 300px;\r
}\r
\r
.lmde-view-menu__panel .lmde-segmented {\r
  display: flex;\r
  height: auto;\r
}\r
\r
.lmde-view-menu__panel .lmde-segmented__option {\r
  flex: 1 1 0;\r
  flex-direction: column;\r
  gap: 3px;\r
  padding: 7px 4px;\r
  font-size: 11px;\r
  line-height: 1.2;\r
}\r
\r
.lmde-view-menu__panel .lmde-choice__option {\r
  min-height: 40px;\r
}\r
\r
/* Deck bar and toolbar controls share one height, so the two text fields\r
   don't stand taller than the buttons beside them. */\r
.lmde-search__input,\r
.lmde-deckbar .lmde-tab__save,\r
.lmde-filter__button {\r
  box-sizing: border-box;\r
  height: var(--lmde-control-height);\r
  padding-top: 0;\r
  padding-bottom: 0;\r
}\r
\r
.lmde-search__input {\r
  font-size: 13px;\r
}\r
\r
/* ---------- Main content row (Moxfield's deck view) ---------- */\r
\r
/*\r
  A side column with the card under the pointer and the charts beneath it,\r
  beside the deck list (Comandante and Comandante Parceiro on top, then Main Deck,\r
  then Maybeboard). The side column is Moxfield's: 251px for the card image\r
  plus a 21px gutter.\r
*/\r
.lmde-tab__main-row {\r
  display: grid;\r
  grid-template-columns: 251px minmax(0, 1fr);\r
  gap: 21px;\r
  align-items: start;\r
}\r
\r
/* Narrow (a phone, a tablet upright, a narrow window): one column, the\r
   deck list first and the charts below it. The card preview goes: with no\r
   side column beside the list, it would sit a whole deck away from the card\r
   it shows. The Visual view shows each card's art instead. */\r
@media (max-width: 900px) {\r
  .lmde-tab__main-row {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
\r
  .lmde-tab__side {\r
    order: 1;\r
  }\r
\r
  .lmde-tab__side .lmde-preview {\r
    display: none;\r
  }\r
}\r
\r
.lmde-tab__side {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 16px;\r
}\r
\r
/* Sticky beside the long deck list, just under the sticky deck bar. The\r
   preview and the compact charts card fit between the bar and the footer. */\r
@media (min-width: 901px) {\r
  .lmde-tab__side {\r
    position: sticky;\r
    top: calc(var(--lmde-bar-height) + 16px);\r
  }\r
}\r
\r
/* Moxfield's preview: 251\xD7350, a card's corner radius. */\r
.lmde-preview {\r
  margin: 0;\r
  width: 251px;\r
  height: 350px;\r
  border-radius: 4.75% / 3.5%;\r
  overflow: hidden;\r
  background: var(--lmde-bg-raised);\r
}\r
\r
.lmde-preview__img {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
}\r
\r
.lmde-preview__placeholder {\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  height: 100%;\r
  padding: 16px;\r
  border: 1px dashed var(--lmde-line-strong);\r
  border-radius: inherit;\r
  text-align: center;\r
  font-size: 14px;\r
  color: var(--lmde-text-soft);\r
}\r
\r
.lmde-preview__placeholder--unresolved {\r
  font-style: italic;\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-tab__analytics {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
}\r
\r
.lmde-tab__deck-list {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 16px;\r
  min-width: 0;\r
}\r
\r
.lmde-tab__deck-list .lmde-zone {\r
  border: 1px solid var(--lmde-line);\r
  border-radius: var(--lmde-radius-card);\r
  background: var(--lmde-bg);\r
  overflow: hidden;\r
}\r
\r
/*\r
  Save error panel: under the deck\r
  bar, LigaMagic's own message and the lines it flagged, with the fallback to\r
  LigaMagic's editor page. The flagged cards get the "!" mark below.\r
*/\r
.lmde-save-error {\r
  display: flex;\r
  gap: 16px;\r
  align-items: flex-start;\r
  justify-content: space-between;\r
  margin: 8px 12px 0;\r
  padding: 10px 14px;\r
  border: 1px solid var(--lmde-status-bad);\r
  border-left-width: 4px;\r
  border-radius: var(--lmde-radius);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
  font-size: 13px;\r
  line-height: 1.4;\r
}\r
\r
.lmde-save-error__body {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
  min-width: 0;\r
}\r
\r
.lmde-save-error__title {\r
  margin: 0;\r
  font-size: 14px;\r
  font-weight: 700;\r
  color: var(--lmde-status-bad);\r
}\r
\r
.lmde-save-error__message {\r
  margin: 0;\r
}\r
\r
.lmde-save-error__message strong,\r
.lmde-save-error__line {\r
  display: block;\r
}\r
\r
.lmde-save-error__flagged ul {\r
  margin: 2px 0 0;\r
  padding-left: 18px;\r
}\r
\r
.lmde-save-error__zone {\r
  color: var(--lmde-text-soft);\r
  font-weight: 600;\r
}\r
\r
.lmde-save-error__hint {\r
  margin: 2px 0 0;\r
  color: var(--lmde-text-soft);\r
  font-size: 12px;\r
}\r
\r
.lmde-save-error__actions {\r
  display: flex;\r
  gap: 8px;\r
  flex-shrink: 0;\r
}\r
\r
.lmde-save-error__open,\r
.lmde-save-error__close {\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  padding: 5px 12px;\r
  border-radius: var(--lmde-radius);\r
  cursor: pointer;\r
  white-space: nowrap;\r
}\r
\r
.lmde-save-error__open {\r
  border: 1px solid var(--lmde-primary-strong);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-primary-strong);\r
}\r
\r
.lmde-save-error__open:hover {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-save-error__close {\r
  border: 1px solid var(--lmde-line-strong);\r
  background: var(--lmde-bg);\r
  color: var(--lmde-text);\r
}\r
\r
.lmde-save-error__close:hover {\r
  background: var(--lmde-bg-hover);\r
}\r
\r
.lmde-card__flag {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  flex-shrink: 0;\r
  width: 16px;\r
  height: 16px;\r
  border-radius: 50%;\r
  background: var(--lmde-status-bad);\r
  color: #ffffff;\r
  font-size: 11px;\r
  font-weight: 700;\r
  line-height: 1;\r
}\r
\r
.lmde-tile__art .lmde-card__flag {\r
  position: absolute;\r
  left: 6px;\r
  bottom: 6px;\r
  box-shadow: 0 0 0 2px #ffffff;\r
}\r
\r
/* ==========================================================================\r
   Touch screens and phones (issue #20).\r
   ========================================================================== */\r
\r
/*\r
  No hover on a touch screen: the quantity always shows as a box to tap\r
  into, and the card's "\u22EE" grows to a fingertip's size. Text fields get\r
  16px text so iOS doesn't zoom the page when one takes focus.\r
*/\r
@media (hover: none) {\r
  .lmde-qty:not(.lmde-qty--static) {\r
    border-color: var(--lmde-line-strong);\r
    background: var(--lmde-bg);\r
  }\r
\r
  .lmde-card__menu {\r
    width: 32px;\r
    height: 32px;\r
    margin: -6px -4px -6px 0;\r
  }\r
\r
  .lmde-tile__menu {\r
    width: 28px;\r
    height: 28px;\r
  }\r
\r
  .lmde-tab input,\r
  .lmde-tab select,\r
  .lmde-search__input,\r
  .lmde-filter__text {\r
    font-size: 16px;\r
  }\r
}\r
\r
/* Phones. */\r
@media (max-width: 640px) {\r
  :host,\r
  :root {\r
    --lmde-control-height: 36px;\r
  }\r
\r
  /* Deck bar: still one line, tighter; the deck's name gives way. */\r
  .lmde-deckbar,\r
  .lmde-tab__header {\r
    padding: 8px 12px;\r
    gap: 8px;\r
  }\r
\r
  .lmde-deckbar__name {\r
    font-size: 16px;\r
  }\r
\r
  .lmde-deckbar__checks {\r
    gap: 6px;\r
  }\r
\r
  .lmde-legality__chip {\r
    padding: 0 8px;\r
    font-size: 12px;\r
  }\r
\r
  /* One row: "Filtros", "Exibi\xE7\xE3o" and card search in the width left. */\r
  .lmde-toolbar {\r
    position: relative;\r
    flex-wrap: nowrap;\r
  }\r
\r
  .lmde-toolbar__end {\r
    flex: 1 1 0;\r
    margin-left: 0;\r
  }\r
\r
  /* The results open under the whole row, not just the narrow field. */\r
  .lmde-toolbar__end .lmde-search {\r
    position: static;\r
    flex: 1 1 auto;\r
    min-width: 0;\r
    max-width: none;\r
  }\r
\r
  .lmde-total {\r
    padding: 0 8px;\r
  }\r
\r
  .lmde-total__amount {\r
    font-size: 14px;\r
  }\r
\r
  /* Search results: the zone and "Adicionar" go under the card's name. */\r
  .lmde-search__panel {\r
    max-height: 55vh;\r
  }\r
\r
  .lmde-search__result {\r
    flex-wrap: wrap;\r
    padding: 8px 10px;\r
  }\r
\r
  .lmde-search__add {\r
    margin-left: auto;\r
  }\r
\r
  .lmde-search__zone,\r
  .lmde-search__add-button {\r
    padding: 6px 10px;\r
  }\r
\r
  .lmde-tab__body,\r
  .lmde-tab__skeleton {\r
    padding: 8px 8px 12px;\r
    gap: 8px;\r
  }\r
\r
  .lmde-toolbar {\r
    gap: 8px 12px;\r
  }\r
\r
  /* "Visualiza\xE7\xE3o", "Agrupar por" and "Ordenar por" go into the\r
     "Exibi\xE7\xE3o" menu beside "Filtros", where each keeps its name. */\r
  .lmde-toolbar__view {\r
    display: none;\r
  }\r
\r
  .lmde-view-menu {\r
    display: block;\r
  }\r
\r
  .lmde-toolbar {\r
    gap: 8px;\r
  }\r
\r
  .lmde-zone__header {\r
    padding: 8px 10px 6px;\r
  }\r
\r
  .lmde-zone__dropzone {\r
    padding: 0 4px 6px;\r
  }\r
\r
  /* Rows a finger can hit. */\r
  .lmde-card {\r
    padding: 8px 6px;\r
  }\r
\r
  /* Their placeholders, as tall (.lmde-skeleton__row). */\r
  .lmde-skeleton__row {\r
    height: 41px;\r
    padding: 0 6px;\r
  }\r
\r
  /* Visual view: two or more tiles a row, each scaled to the width. */\r
  .lmde-tile-grid {\r
    display: grid;\r
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));\r
    gap: 8px;\r
  }\r
\r
  .lmde-tile {\r
    width: auto;\r
    min-width: 0;\r
  }\r
\r
  .lmde-tile__art {\r
    width: 100%;\r
    height: auto;\r
    aspect-ratio: 210 / 294;\r
  }\r
\r
  /* Compact grid: smaller tiles, three or more a row. */\r
  .lmde-tile-grid--compact {\r
    grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));\r
    gap: 6px;\r
  }\r
\r
  .lmde-tile--compact .lmde-tile__art {\r
    width: 100%;\r
    height: auto;\r
    aspect-ratio: 63 / 88;\r
  }\r
\r
  /* Stacks: two columns side by side. */\r
  .lmde-tile--stack {\r
    --lmde-tile-w: 150px;\r
  }\r
\r
  .lmde-zone__dropzone--stacks {\r
    gap: 14px 10px;\r
  }\r
\r
  .lmde-zone__dropzone--stacks .lmde-group {\r
    width: 150px;\r
  }\r
\r
  .lmde-tile.lmde-insert-mark--before::before {\r
    left: -5px;\r
  }\r
\r
  .lmde-tile.lmde-insert-mark--after::before {\r
    right: -5px;\r
  }\r
\r
  .lmde-corner {\r
    right: 12px;\r
    bottom: max(12px, env(safe-area-inset-bottom));\r
  }\r
\r
\r
  /* Save error: the actions go under the message. */\r
  .lmde-save-error {\r
    flex-direction: column;\r
    margin: 8px 8px 0;\r
  }\r
\r
  .lmde-save-error__actions {\r
    flex-wrap: wrap;\r
  }\r
}\r
`;var Zc=P(z(),1),Cy=document.createElement("style");Cy.textContent=wy;document.head.appendChild(Cy);var xy=document.getElementById("root");xy&&(0,ky.createRoot)(xy).render((0,Zc.jsx)(Ec.Provider,{value:uy,children:(0,Zc.jsx)(_y,{})}));})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
