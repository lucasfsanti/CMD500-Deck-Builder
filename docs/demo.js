"use strict";(()=>{var l0=Object.create;var hu=Object.defineProperty;var s0=Object.getOwnPropertyDescriptor;var c0=Object.getOwnPropertyNames;var u0=Object.getPrototypeOf,d0=Object.prototype.hasOwnProperty;var Ot=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var f0=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of c0(t))!d0.call(e,a)&&a!==n&&hu(e,a,{get:()=>t[a],enumerable:!(r=s0(t,a))||r.enumerable});return e};var P=(e,t,n)=>(n=e!=null?l0(u0(e)):{},f0(t||!e||!e.__esModule?hu(n,"default",{value:e,enumerable:!0}):n,e));var Du=Ot(z=>{"use strict";var na=Symbol.for("react.element"),p0=Symbol.for("react.portal"),m0=Symbol.for("react.fragment"),g0=Symbol.for("react.strict_mode"),h0=Symbol.for("react.profiler"),y0=Symbol.for("react.provider"),v0=Symbol.for("react.context"),b0=Symbol.for("react.forward_ref"),w0=Symbol.for("react.suspense"),k0=Symbol.for("react.memo"),x0=Symbol.for("react.lazy"),yu=Symbol.iterator;function C0(e){return e===null||typeof e!="object"?null:(e=yu&&e[yu]||e["@@iterator"],typeof e=="function"?e:null)}var wu={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ku=Object.assign,xu={};function ur(e,t,n){this.props=e,this.context=t,this.refs=xu,this.updater=n||wu}ur.prototype.isReactComponent={};ur.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ur.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Cu(){}Cu.prototype=ur.prototype;function wl(e,t,n){this.props=e,this.context=t,this.refs=xu,this.updater=n||wu}var kl=wl.prototype=new Cu;kl.constructor=wl;ku(kl,ur.prototype);kl.isPureReactComponent=!0;var vu=Array.isArray,Su=Object.prototype.hasOwnProperty,xl={current:null},_u={key:!0,ref:!0,__self:!0,__source:!0};function Iu(e,t,n){var r,a={},o=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(o=""+t.key),t)Su.call(t,r)&&!_u.hasOwnProperty(r)&&(a[r]=t[r]);var l=arguments.length-2;if(l===1)a.children=n;else if(1<l){for(var s=Array(l),c=0;c<l;c++)s[c]=arguments[c+2];a.children=s}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)a[r]===void 0&&(a[r]=l[r]);return{$$typeof:na,type:e,key:o,ref:i,props:a,_owner:xl.current}}function S0(e,t){return{$$typeof:na,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Cl(e){return typeof e=="object"&&e!==null&&e.$$typeof===na}function _0(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var bu=/\/+/g;function bl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?_0(""+e.key):t.toString(36)}function po(e,t,n,r,a){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case na:case p0:i=!0}}if(i)return i=e,a=a(i),e=r===""?"."+bl(i,0):r,vu(a)?(n="",e!=null&&(n=e.replace(bu,"$&/")+"/"),po(a,t,n,"",function(c){return c})):a!=null&&(Cl(a)&&(a=S0(a,n+(!a.key||i&&i.key===a.key?"":(""+a.key).replace(bu,"$&/")+"/")+e)),t.push(a)),1;if(i=0,r=r===""?".":r+":",vu(e))for(var l=0;l<e.length;l++){o=e[l];var s=r+bl(o,l);i+=po(o,t,n,s,a)}else if(s=C0(e),typeof s=="function")for(e=s.call(e),l=0;!(o=e.next()).done;)o=o.value,s=r+bl(o,l++),i+=po(o,t,n,s,a);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function fo(e,t,n){if(e==null)return e;var r=[],a=0;return po(e,r,"","",function(o){return t.call(n,o,a++)}),r}function I0(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Pe={current:null},mo={transition:null},L0={ReactCurrentDispatcher:Pe,ReactCurrentBatchConfig:mo,ReactCurrentOwner:xl};function Lu(){throw Error("act(...) is not supported in production builds of React.")}z.Children={map:fo,forEach:function(e,t,n){fo(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return fo(e,function(){t++}),t},toArray:function(e){return fo(e,function(t){return t})||[]},only:function(e){if(!Cl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};z.Component=ur;z.Fragment=m0;z.Profiler=h0;z.PureComponent=wl;z.StrictMode=g0;z.Suspense=w0;z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=L0;z.act=Lu;z.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ku({},e.props),a=e.key,o=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,i=xl.current),t.key!==void 0&&(a=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(s in t)Su.call(t,s)&&!_u.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&l!==void 0?l[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){l=Array(s);for(var c=0;c<s;c++)l[c]=arguments[c+2];r.children=l}return{$$typeof:na,type:e.type,key:a,ref:o,props:r,_owner:i}};z.createContext=function(e){return e={$$typeof:v0,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:y0,_context:e},e.Consumer=e};z.createElement=Iu;z.createFactory=function(e){var t=Iu.bind(null,e);return t.type=e,t};z.createRef=function(){return{current:null}};z.forwardRef=function(e){return{$$typeof:b0,render:e}};z.isValidElement=Cl;z.lazy=function(e){return{$$typeof:x0,_payload:{_status:-1,_result:e},_init:I0}};z.memo=function(e,t){return{$$typeof:k0,type:e,compare:t===void 0?null:t}};z.startTransition=function(e){var t=mo.transition;mo.transition={};try{e()}finally{mo.transition=t}};z.unstable_act=Lu;z.useCallback=function(e,t){return Pe.current.useCallback(e,t)};z.useContext=function(e){return Pe.current.useContext(e)};z.useDebugValue=function(){};z.useDeferredValue=function(e){return Pe.current.useDeferredValue(e)};z.useEffect=function(e,t){return Pe.current.useEffect(e,t)};z.useId=function(){return Pe.current.useId()};z.useImperativeHandle=function(e,t,n){return Pe.current.useImperativeHandle(e,t,n)};z.useInsertionEffect=function(e,t){return Pe.current.useInsertionEffect(e,t)};z.useLayoutEffect=function(e,t){return Pe.current.useLayoutEffect(e,t)};z.useMemo=function(e,t){return Pe.current.useMemo(e,t)};z.useReducer=function(e,t,n){return Pe.current.useReducer(e,t,n)};z.useRef=function(e){return Pe.current.useRef(e)};z.useState=function(e){return Pe.current.useState(e)};z.useSyncExternalStore=function(e,t,n){return Pe.current.useSyncExternalStore(e,t,n)};z.useTransition=function(){return Pe.current.useTransition()};z.version="18.3.1"});var de=Ot((pb,Pu)=>{"use strict";Pu.exports=Du()});var ju=Ot(q=>{"use strict";function Ll(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<go(a,t))e[r]=t,e[n]=a,n=r;else break e}}function dt(e){return e.length===0?null:e[0]}function yo(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,a=e.length,o=a>>>1;r<o;){var i=2*(r+1)-1,l=e[i],s=i+1,c=e[s];if(0>go(l,n))s<a&&0>go(c,l)?(e[r]=c,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<a&&0>go(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function go(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Eu=performance,q.unstable_now=function(){return Eu.now()}):(Sl=Date,Nu=Sl.now(),q.unstable_now=function(){return Sl.now()-Nu});var Eu,Sl,Nu,It=[],an=[],D0=1,et=null,xe=3,vo=!1,Nn=!1,aa=!1,Mu=typeof setTimeout=="function"?setTimeout:null,Tu=typeof clearTimeout=="function"?clearTimeout:null,zu=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Dl(e){for(var t=dt(an);t!==null;){if(t.callback===null)yo(an);else if(t.startTime<=e)yo(an),t.sortIndex=t.expirationTime,Ll(It,t);else break;t=dt(an)}}function Pl(e){if(aa=!1,Dl(e),!Nn)if(dt(It)!==null)Nn=!0,Nl(El);else{var t=dt(an);t!==null&&zl(Pl,t.startTime-e)}}function El(e,t){Nn=!1,aa&&(aa=!1,Tu(oa),oa=-1),vo=!0;var n=xe;try{for(Dl(t),et=dt(It);et!==null&&(!(et.expirationTime>t)||e&&!Ou());){var r=et.callback;if(typeof r=="function"){et.callback=null,xe=et.priorityLevel;var a=r(et.expirationTime<=t);t=q.unstable_now(),typeof a=="function"?et.callback=a:et===dt(It)&&yo(It),Dl(t)}else yo(It);et=dt(It)}if(et!==null)var o=!0;else{var i=dt(an);i!==null&&zl(Pl,i.startTime-t),o=!1}return o}finally{et=null,xe=n,vo=!1}}var bo=!1,ho=null,oa=-1,Uu=5,Au=-1;function Ou(){return!(q.unstable_now()-Au<Uu)}function _l(){if(ho!==null){var e=q.unstable_now();Au=e;var t=!0;try{t=ho(!0,e)}finally{t?ra():(bo=!1,ho=null)}}else bo=!1}var ra;typeof zu=="function"?ra=function(){zu(_l)}:typeof MessageChannel<"u"?(Il=new MessageChannel,Ru=Il.port2,Il.port1.onmessage=_l,ra=function(){Ru.postMessage(null)}):ra=function(){Mu(_l,0)};var Il,Ru;function Nl(e){ho=e,bo||(bo=!0,ra())}function zl(e,t){oa=Mu(function(){e(q.unstable_now())},t)}q.unstable_IdlePriority=5;q.unstable_ImmediatePriority=1;q.unstable_LowPriority=4;q.unstable_NormalPriority=3;q.unstable_Profiling=null;q.unstable_UserBlockingPriority=2;q.unstable_cancelCallback=function(e){e.callback=null};q.unstable_continueExecution=function(){Nn||vo||(Nn=!0,Nl(El))};q.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Uu=0<e?Math.floor(1e3/e):5};q.unstable_getCurrentPriorityLevel=function(){return xe};q.unstable_getFirstCallbackNode=function(){return dt(It)};q.unstable_next=function(e){switch(xe){case 1:case 2:case 3:var t=3;break;default:t=xe}var n=xe;xe=t;try{return e()}finally{xe=n}};q.unstable_pauseExecution=function(){};q.unstable_requestPaint=function(){};q.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=xe;xe=e;try{return t()}finally{xe=n}};q.unstable_scheduleCallback=function(e,t,n){var r=q.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,e={id:D0++,callback:t,priorityLevel:e,startTime:n,expirationTime:a,sortIndex:-1},n>r?(e.sortIndex=n,Ll(an,e),dt(It)===null&&e===dt(an)&&(aa?(Tu(oa),oa=-1):aa=!0,zl(Pl,n-r))):(e.sortIndex=a,Ll(It,e),Nn||vo||(Nn=!0,Nl(El))),e};q.unstable_shouldYield=Ou;q.unstable_wrapCallback=function(e){var t=xe;return function(){var n=xe;xe=t;try{return e.apply(this,arguments)}finally{xe=n}}}});var Fu=Ot((gb,Bu)=>{"use strict";Bu.exports=ju()});var Wp=Ot(We=>{"use strict";var P0=de(),Ve=Fu();function _(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Qd=new Set,La={};function Vn(e,t){Nr(e,t),Nr(e+"Capture",t)}function Nr(e,t){for(La[e]=t,e=0;e<t.length;e++)Qd.add(t[e])}var Vt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ts=Object.prototype.hasOwnProperty,E0=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,qu={},Gu={};function N0(e){return ts.call(Gu,e)?!0:ts.call(qu,e)?!1:E0.test(e)?Gu[e]=!0:(qu[e]=!0,!1)}function z0(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function R0(e,t,n,r){if(t===null||typeof t>"u"||z0(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ze(e,t,n,r,a,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var we={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){we[e]=new ze(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];we[t]=new ze(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){we[e]=new ze(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){we[e]=new ze(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){we[e]=new ze(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){we[e]=new ze(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){we[e]=new ze(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){we[e]=new ze(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){we[e]=new ze(e,5,!1,e.toLowerCase(),null,!1,!1)});var Hs=/[\-:]([a-z])/g;function Qs(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Hs,Qs);we[t]=new ze(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Hs,Qs);we[t]=new ze(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Hs,Qs);we[t]=new ze(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){we[e]=new ze(e,1,!1,e.toLowerCase(),null,!1,!1)});we.xlinkHref=new ze("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){we[e]=new ze(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ks(e,t,n,r){var a=we.hasOwnProperty(t)?we[t]:null;(a!==null?a.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(R0(t,n,a,r)&&(n=null),r||a===null?N0(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):a.mustUseProperty?e[a.propertyName]=n===null?a.type===3?!1:"":n:(t=a.attributeName,r=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Qt=P0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,wo=Symbol.for("react.element"),pr=Symbol.for("react.portal"),mr=Symbol.for("react.fragment"),Zs=Symbol.for("react.strict_mode"),ns=Symbol.for("react.profiler"),Kd=Symbol.for("react.provider"),Zd=Symbol.for("react.context"),Ys=Symbol.for("react.forward_ref"),rs=Symbol.for("react.suspense"),as=Symbol.for("react.suspense_list"),Xs=Symbol.for("react.memo"),ln=Symbol.for("react.lazy"),Yd=Symbol.for("react.offscreen"),Vu=Symbol.iterator;function ia(e){return e===null||typeof e!="object"?null:(e=Vu&&e[Vu]||e["@@iterator"],typeof e=="function"?e:null)}var Z=Object.assign,Rl;function ma(e){if(Rl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Rl=t&&t[1]||""}return`
`+Rl+e}var Ml=!1;function Tl(e,t){if(!e||Ml)return"";Ml=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var a=c.stack.split(`
`),o=r.stack.split(`
`),i=a.length-1,l=o.length-1;1<=i&&0<=l&&a[i]!==o[l];)l--;for(;1<=i&&0<=l;i--,l--)if(a[i]!==o[l]){if(i!==1||l!==1)do if(i--,l--,0>l||a[i]!==o[l]){var s=`
`+a[i].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=i&&0<=l);break}}}finally{Ml=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?ma(e):""}function M0(e){switch(e.tag){case 5:return ma(e.type);case 16:return ma("Lazy");case 13:return ma("Suspense");case 19:return ma("SuspenseList");case 0:case 2:case 15:return e=Tl(e.type,!1),e;case 11:return e=Tl(e.type.render,!1),e;case 1:return e=Tl(e.type,!0),e;default:return""}}function os(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case mr:return"Fragment";case pr:return"Portal";case ns:return"Profiler";case Zs:return"StrictMode";case rs:return"Suspense";case as:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Zd:return(e.displayName||"Context")+".Consumer";case Kd:return(e._context.displayName||"Context")+".Provider";case Ys:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Xs:return t=e.displayName||null,t!==null?t:os(e.type)||"Memo";case ln:t=e._payload,e=e._init;try{return os(e(t))}catch{}}return null}function T0(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return os(t);case 8:return t===Zs?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function kn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Xd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function U0(e){var t=Xd(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ko(e){e._valueTracker||(e._valueTracker=U0(e))}function Jd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Xd(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ko(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function is(e,t){var n=t.checked;return Z({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function $u(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=kn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ef(e,t){t=t.checked,t!=null&&Ks(e,"checked",t,!1)}function ls(e,t){ef(e,t);var n=kn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ss(e,t.type,n):t.hasOwnProperty("defaultValue")&&ss(e,t.type,kn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Wu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ss(e,t,n){(t!=="number"||Ko(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var ga=Array.isArray;function _r(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+kn(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function cs(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(_(91));return Z({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Hu(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(_(92));if(ga(n)){if(1<n.length)throw Error(_(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:kn(n)}}function tf(e,t){var n=kn(t.value),r=kn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Qu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function nf(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function us(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?nf(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var xo,rf=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,a){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,a)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(xo=xo||document.createElement("div"),xo.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=xo.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Da(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var va={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},A0=["Webkit","ms","Moz","O"];Object.keys(va).forEach(function(e){A0.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),va[t]=va[e]})});function af(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||va.hasOwnProperty(e)&&va[e]?(""+t).trim():t+"px"}function of(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,a=af(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,a):e[n]=a}}var O0=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ds(e,t){if(t){if(O0[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(_(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(_(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(_(61))}if(t.style!=null&&typeof t.style!="object")throw Error(_(62))}}function fs(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ps=null;function Js(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ms=null,Ir=null,Lr=null;function Ku(e){if(e=Wa(e)){if(typeof ms!="function")throw Error(_(280));var t=e.stateNode;t&&(t=Ci(t),ms(e.stateNode,e.type,t))}}function lf(e){Ir?Lr?Lr.push(e):Lr=[e]:Ir=e}function sf(){if(Ir){var e=Ir,t=Lr;if(Lr=Ir=null,Ku(e),t)for(e=0;e<t.length;e++)Ku(t[e])}}function cf(e,t){return e(t)}function uf(){}var Ul=!1;function df(e,t,n){if(Ul)return e(t,n);Ul=!0;try{return cf(e,t,n)}finally{Ul=!1,(Ir!==null||Lr!==null)&&(uf(),sf())}}function Pa(e,t){var n=e.stateNode;if(n===null)return null;var r=Ci(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(_(231,t,typeof n));return n}var gs=!1;if(Vt)try{dr={},Object.defineProperty(dr,"passive",{get:function(){gs=!0}}),window.addEventListener("test",dr,dr),window.removeEventListener("test",dr,dr)}catch{gs=!1}var dr;function j0(e,t,n,r,a,o,i,l,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(f){this.onError(f)}}var ba=!1,Zo=null,Yo=!1,hs=null,B0={onError:function(e){ba=!0,Zo=e}};function F0(e,t,n,r,a,o,i,l,s){ba=!1,Zo=null,j0.apply(B0,arguments)}function q0(e,t,n,r,a,o,i,l,s){if(F0.apply(this,arguments),ba){if(ba){var c=Zo;ba=!1,Zo=null}else throw Error(_(198));Yo||(Yo=!0,hs=c)}}function $n(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ff(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Zu(e){if($n(e)!==e)throw Error(_(188))}function G0(e){var t=e.alternate;if(!t){if(t=$n(e),t===null)throw Error(_(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return Zu(a),e;if(o===r)return Zu(a),t;o=o.sibling}throw Error(_(188))}if(n.return!==r.return)n=a,r=o;else{for(var i=!1,l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i){for(l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i)throw Error(_(189))}}if(n.alternate!==r)throw Error(_(190))}if(n.tag!==3)throw Error(_(188));return n.stateNode.current===n?e:t}function pf(e){return e=G0(e),e!==null?mf(e):null}function mf(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=mf(e);if(t!==null)return t;e=e.sibling}return null}var gf=Ve.unstable_scheduleCallback,Yu=Ve.unstable_cancelCallback,V0=Ve.unstable_shouldYield,$0=Ve.unstable_requestPaint,J=Ve.unstable_now,W0=Ve.unstable_getCurrentPriorityLevel,ec=Ve.unstable_ImmediatePriority,hf=Ve.unstable_UserBlockingPriority,Xo=Ve.unstable_NormalPriority,H0=Ve.unstable_LowPriority,yf=Ve.unstable_IdlePriority,bi=null,Et=null;function Q0(e){if(Et&&typeof Et.onCommitFiberRoot=="function")try{Et.onCommitFiberRoot(bi,e,void 0,(e.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:Y0,K0=Math.log,Z0=Math.LN2;function Y0(e){return e>>>=0,e===0?32:31-(K0(e)/Z0|0)|0}var Co=64,So=4194304;function ha(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Jo(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,a=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var l=i&~a;l!==0?r=ha(l):(o&=i,o!==0&&(r=ha(o)))}else i=n&~a,i!==0?r=ha(i):o!==0&&(r=ha(o));if(r===0)return 0;if(t!==0&&t!==r&&(t&a)===0&&(a=r&-r,o=t&-t,a>=o||a===16&&(o&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-ht(t),a=1<<n,r|=e[n],t&=~a;return r}function X0(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function J0(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-ht(o),l=1<<i,s=a[i];s===-1?((l&n)===0||(l&r)!==0)&&(a[i]=X0(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}}function ys(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function vf(){var e=Co;return Co<<=1,(Co&4194240)===0&&(Co=64),e}function Al(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Va(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ht(t),e[t]=n}function eh(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var a=31-ht(n),o=1<<a;t[a]=0,r[a]=-1,e[a]=-1,n&=~o}}function tc(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ht(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}var O=0;function bf(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var wf,nc,kf,xf,Cf,vs=!1,_o=[],pn=null,mn=null,gn=null,Ea=new Map,Na=new Map,cn=[],th="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xu(e,t){switch(e){case"focusin":case"focusout":pn=null;break;case"dragenter":case"dragleave":mn=null;break;case"mouseover":case"mouseout":gn=null;break;case"pointerover":case"pointerout":Ea.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Na.delete(t.pointerId)}}function la(e,t,n,r,a,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},t!==null&&(t=Wa(t),t!==null&&nc(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function nh(e,t,n,r,a){switch(t){case"focusin":return pn=la(pn,e,t,n,r,a),!0;case"dragenter":return mn=la(mn,e,t,n,r,a),!0;case"mouseover":return gn=la(gn,e,t,n,r,a),!0;case"pointerover":var o=a.pointerId;return Ea.set(o,la(Ea.get(o)||null,e,t,n,r,a)),!0;case"gotpointercapture":return o=a.pointerId,Na.set(o,la(Na.get(o)||null,e,t,n,r,a)),!0}return!1}function Sf(e){var t=Mn(e.target);if(t!==null){var n=$n(t);if(n!==null){if(t=n.tag,t===13){if(t=ff(n),t!==null){e.blockedOn=t,Cf(e.priority,function(){kf(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function jo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bs(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ps=r,n.target.dispatchEvent(r),ps=null}else return t=Wa(n),t!==null&&nc(t),e.blockedOn=n,!1;t.shift()}return!0}function Ju(e,t,n){jo(e)&&n.delete(t)}function rh(){vs=!1,pn!==null&&jo(pn)&&(pn=null),mn!==null&&jo(mn)&&(mn=null),gn!==null&&jo(gn)&&(gn=null),Ea.forEach(Ju),Na.forEach(Ju)}function sa(e,t){e.blockedOn===t&&(e.blockedOn=null,vs||(vs=!0,Ve.unstable_scheduleCallback(Ve.unstable_NormalPriority,rh)))}function za(e){function t(a){return sa(a,e)}if(0<_o.length){sa(_o[0],e);for(var n=1;n<_o.length;n++){var r=_o[n];r.blockedOn===e&&(r.blockedOn=null)}}for(pn!==null&&sa(pn,e),mn!==null&&sa(mn,e),gn!==null&&sa(gn,e),Ea.forEach(t),Na.forEach(t),n=0;n<cn.length;n++)r=cn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<cn.length&&(n=cn[0],n.blockedOn===null);)Sf(n),n.blockedOn===null&&cn.shift()}var Dr=Qt.ReactCurrentBatchConfig,ei=!0;function ah(e,t,n,r){var a=O,o=Dr.transition;Dr.transition=null;try{O=1,rc(e,t,n,r)}finally{O=a,Dr.transition=o}}function oh(e,t,n,r){var a=O,o=Dr.transition;Dr.transition=null;try{O=4,rc(e,t,n,r)}finally{O=a,Dr.transition=o}}function rc(e,t,n,r){if(ei){var a=bs(e,t,n,r);if(a===null)Vl(e,t,r,ti,n),Xu(e,r);else if(nh(a,e,t,n,r))r.stopPropagation();else if(Xu(e,r),t&4&&-1<th.indexOf(e)){for(;a!==null;){var o=Wa(a);if(o!==null&&wf(o),o=bs(e,t,n,r),o===null&&Vl(e,t,r,ti,n),o===a)break;a=o}a!==null&&r.stopPropagation()}else Vl(e,t,r,null,n)}}var ti=null;function bs(e,t,n,r){if(ti=null,e=Js(r),e=Mn(e),e!==null)if(t=$n(e),t===null)e=null;else if(n=t.tag,n===13){if(e=ff(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return ti=e,null}function _f(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(W0()){case ec:return 1;case hf:return 4;case Xo:case H0:return 16;case yf:return 536870912;default:return 16}default:return 16}}var dn=null,ac=null,Bo=null;function If(){if(Bo)return Bo;var e,t=ac,n=t.length,r,a="value"in dn?dn.value:dn.textContent,o=a.length;for(e=0;e<n&&t[e]===a[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===a[o-r];r++);return Bo=a.slice(e,1<r?1-r:void 0)}function Fo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Io(){return!0}function ed(){return!1}function $e(e){function t(n,r,a,o,i){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Io:ed,this.isPropagationStopped=ed,this}return Z(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Io)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Io)},persist:function(){},isPersistent:Io}),t}var Or={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},oc=$e(Or),$a=Z({},Or,{view:0,detail:0}),ih=$e($a),Ol,jl,ca,wi=Z({},$a,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ic,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ca&&(ca&&e.type==="mousemove"?(Ol=e.screenX-ca.screenX,jl=e.screenY-ca.screenY):jl=Ol=0,ca=e),Ol)},movementY:function(e){return"movementY"in e?e.movementY:jl}}),td=$e(wi),lh=Z({},wi,{dataTransfer:0}),sh=$e(lh),ch=Z({},$a,{relatedTarget:0}),Bl=$e(ch),uh=Z({},Or,{animationName:0,elapsedTime:0,pseudoElement:0}),dh=$e(uh),fh=Z({},Or,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ph=$e(fh),mh=Z({},Or,{data:0}),nd=$e(mh),gh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=yh[e])?!!t[e]:!1}function ic(){return vh}var bh=Z({},$a,{key:function(e){if(e.key){var t=gh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Fo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?hh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ic,charCode:function(e){return e.type==="keypress"?Fo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Fo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),wh=$e(bh),kh=Z({},wi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rd=$e(kh),xh=Z({},$a,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ic}),Ch=$e(xh),Sh=Z({},Or,{propertyName:0,elapsedTime:0,pseudoElement:0}),_h=$e(Sh),Ih=Z({},wi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Lh=$e(Ih),Dh=[9,13,27,32],lc=Vt&&"CompositionEvent"in window,wa=null;Vt&&"documentMode"in document&&(wa=document.documentMode);var Ph=Vt&&"TextEvent"in window&&!wa,Lf=Vt&&(!lc||wa&&8<wa&&11>=wa),ad=" ",od=!1;function Df(e,t){switch(e){case"keyup":return Dh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gr=!1;function Eh(e,t){switch(e){case"compositionend":return Pf(t);case"keypress":return t.which!==32?null:(od=!0,ad);case"textInput":return e=t.data,e===ad&&od?null:e;default:return null}}function Nh(e,t){if(gr)return e==="compositionend"||!lc&&Df(e,t)?(e=If(),Bo=ac=dn=null,gr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Lf&&t.locale!=="ko"?null:t.data;default:return null}}var zh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function id(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!zh[e.type]:t==="textarea"}function Ef(e,t,n,r){lf(r),t=ni(t,"onChange"),0<t.length&&(n=new oc("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var ka=null,Ra=null;function Rh(e){Ff(e,0)}function ki(e){var t=vr(e);if(Jd(t))return e}function Mh(e,t){if(e==="change")return t}var Nf=!1;Vt&&(Vt?(Do="oninput"in document,Do||(Fl=document.createElement("div"),Fl.setAttribute("oninput","return;"),Do=typeof Fl.oninput=="function"),Lo=Do):Lo=!1,Nf=Lo&&(!document.documentMode||9<document.documentMode));var Lo,Do,Fl;function ld(){ka&&(ka.detachEvent("onpropertychange",zf),Ra=ka=null)}function zf(e){if(e.propertyName==="value"&&ki(Ra)){var t=[];Ef(t,Ra,e,Js(e)),df(Rh,t)}}function Th(e,t,n){e==="focusin"?(ld(),ka=t,Ra=n,ka.attachEvent("onpropertychange",zf)):e==="focusout"&&ld()}function Uh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ki(Ra)}function Ah(e,t){if(e==="click")return ki(t)}function Oh(e,t){if(e==="input"||e==="change")return ki(t)}function jh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var vt=typeof Object.is=="function"?Object.is:jh;function Ma(e,t){if(vt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!ts.call(t,a)||!vt(e[a],t[a]))return!1}return!0}function sd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function cd(e,t){var n=sd(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=sd(n)}}function Rf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Rf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Mf(){for(var e=window,t=Ko();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ko(e.document)}return t}function sc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Bh(e){var t=Mf(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Rf(n.ownerDocument.documentElement,n)){if(r!==null&&sc(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=n.textContent.length,o=Math.min(r.start,a);r=r.end===void 0?o:Math.min(r.end,a),!e.extend&&o>r&&(a=r,r=o,o=a),a=cd(n,o);var i=cd(n,r);a&&i&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Fh=Vt&&"documentMode"in document&&11>=document.documentMode,hr=null,ws=null,xa=null,ks=!1;function ud(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ks||hr==null||hr!==Ko(r)||(r=hr,"selectionStart"in r&&sc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),xa&&Ma(xa,r)||(xa=r,r=ni(ws,"onSelect"),0<r.length&&(t=new oc("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=hr)))}function Po(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var yr={animationend:Po("Animation","AnimationEnd"),animationiteration:Po("Animation","AnimationIteration"),animationstart:Po("Animation","AnimationStart"),transitionend:Po("Transition","TransitionEnd")},ql={},Tf={};Vt&&(Tf=document.createElement("div").style,"AnimationEvent"in window||(delete yr.animationend.animation,delete yr.animationiteration.animation,delete yr.animationstart.animation),"TransitionEvent"in window||delete yr.transitionend.transition);function xi(e){if(ql[e])return ql[e];if(!yr[e])return e;var t=yr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Tf)return ql[e]=t[n];return e}var Uf=xi("animationend"),Af=xi("animationiteration"),Of=xi("animationstart"),jf=xi("transitionend"),Bf=new Map,dd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Cn(e,t){Bf.set(e,t),Vn(t,[e])}for(Eo=0;Eo<dd.length;Eo++)No=dd[Eo],fd=No.toLowerCase(),pd=No[0].toUpperCase()+No.slice(1),Cn(fd,"on"+pd);var No,fd,pd,Eo;Cn(Uf,"onAnimationEnd");Cn(Af,"onAnimationIteration");Cn(Of,"onAnimationStart");Cn("dblclick","onDoubleClick");Cn("focusin","onFocus");Cn("focusout","onBlur");Cn(jf,"onTransitionEnd");Nr("onMouseEnter",["mouseout","mouseover"]);Nr("onMouseLeave",["mouseout","mouseover"]);Nr("onPointerEnter",["pointerout","pointerover"]);Nr("onPointerLeave",["pointerout","pointerover"]);Vn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Vn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Vn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Vn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Vn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Vn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ya="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qh=new Set("cancel close invalid load scroll toggle".split(" ").concat(ya));function md(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,q0(r,t,void 0,e),e.currentTarget=null}function Ff(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==o&&a.isPropagationStopped())break e;md(a,l,c),o=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,c=l.currentTarget,l=l.listener,s!==o&&a.isPropagationStopped())break e;md(a,l,c),o=s}}}if(Yo)throw e=hs,Yo=!1,hs=null,e}function V(e,t){var n=t[Is];n===void 0&&(n=t[Is]=new Set);var r=e+"__bubble";n.has(r)||(qf(t,e,2,!1),n.add(r))}function Gl(e,t,n){var r=0;t&&(r|=4),qf(n,e,r,t)}var zo="_reactListening"+Math.random().toString(36).slice(2);function Ta(e){if(!e[zo]){e[zo]=!0,Qd.forEach(function(n){n!=="selectionchange"&&(qh.has(n)||Gl(n,!1,e),Gl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[zo]||(t[zo]=!0,Gl("selectionchange",!1,t))}}function qf(e,t,n,r){switch(_f(t)){case 1:var a=ah;break;case 4:a=oh;break;default:a=rc}n=a.bind(null,t,n,e),a=void 0,!gs||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Vl(e,t,n,r,a){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===a||l.nodeType===8&&l.parentNode===a)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&(s=i.stateNode.containerInfo,s===a||s.nodeType===8&&s.parentNode===a))return;i=i.return}for(;l!==null;){if(i=Mn(l),i===null)return;if(s=i.tag,s===5||s===6){r=o=i;continue e}l=l.parentNode}}r=r.return}df(function(){var c=o,f=Js(n),p=[];e:{var g=Bf.get(e);if(g!==void 0){var h=oc,v=e;switch(e){case"keypress":if(Fo(n)===0)break e;case"keydown":case"keyup":h=wh;break;case"focusin":v="focus",h=Bl;break;case"focusout":v="blur",h=Bl;break;case"beforeblur":case"afterblur":h=Bl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=td;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=sh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Ch;break;case Uf:case Af:case Of:h=dh;break;case jf:h=_h;break;case"scroll":h=ih;break;case"wheel":h=Lh;break;case"copy":case"cut":case"paste":h=ph;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=rd}var y=(t&4)!==0,S=!y&&e==="scroll",d=y?g!==null?g+"Capture":null:g;y=[];for(var u=c,m;u!==null;){m=u;var b=m.stateNode;if(m.tag===5&&b!==null&&(m=b,d!==null&&(b=Pa(u,d),b!=null&&y.push(Ua(u,b,m)))),S)break;u=u.return}0<y.length&&(g=new h(g,v,null,n,f),p.push({event:g,listeners:y}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",g&&n!==ps&&(v=n.relatedTarget||n.fromElement)&&(Mn(v)||v[$t]))break e;if((h||g)&&(g=f.window===f?f:(g=f.ownerDocument)?g.defaultView||g.parentWindow:window,h?(v=n.relatedTarget||n.toElement,h=c,v=v?Mn(v):null,v!==null&&(S=$n(v),v!==S||v.tag!==5&&v.tag!==6)&&(v=null)):(h=null,v=c),h!==v)){if(y=td,b="onMouseLeave",d="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(y=rd,b="onPointerLeave",d="onPointerEnter",u="pointer"),S=h==null?g:vr(h),m=v==null?g:vr(v),g=new y(b,u+"leave",h,n,f),g.target=S,g.relatedTarget=m,b=null,Mn(f)===c&&(y=new y(d,u+"enter",v,n,f),y.target=m,y.relatedTarget=S,b=y),S=b,h&&v)t:{for(y=h,d=v,u=0,m=y;m;m=fr(m))u++;for(m=0,b=d;b;b=fr(b))m++;for(;0<u-m;)y=fr(y),u--;for(;0<m-u;)d=fr(d),m--;for(;u--;){if(y===d||d!==null&&y===d.alternate)break t;y=fr(y),d=fr(d)}y=null}else y=null;h!==null&&gd(p,g,h,y,!1),v!==null&&S!==null&&gd(p,S,v,y,!0)}}e:{if(g=c?vr(c):window,h=g.nodeName&&g.nodeName.toLowerCase(),h==="select"||h==="input"&&g.type==="file")var k=Mh;else if(id(g))if(Nf)k=Oh;else{k=Uh;var C=Th}else(h=g.nodeName)&&h.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(k=Ah);if(k&&(k=k(e,c))){Ef(p,k,n,f);break e}C&&C(e,g,c),e==="focusout"&&(C=g._wrapperState)&&C.controlled&&g.type==="number"&&ss(g,"number",g.value)}switch(C=c?vr(c):window,e){case"focusin":(id(C)||C.contentEditable==="true")&&(hr=C,ws=c,xa=null);break;case"focusout":xa=ws=hr=null;break;case"mousedown":ks=!0;break;case"contextmenu":case"mouseup":case"dragend":ks=!1,ud(p,n,f);break;case"selectionchange":if(Fh)break;case"keydown":case"keyup":ud(p,n,f)}var x;if(lc)e:{switch(e){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else gr?Df(e,n)&&(I="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(I="onCompositionStart");I&&(Lf&&n.locale!=="ko"&&(gr||I!=="onCompositionStart"?I==="onCompositionEnd"&&gr&&(x=If()):(dn=f,ac="value"in dn?dn.value:dn.textContent,gr=!0)),C=ni(c,I),0<C.length&&(I=new nd(I,e,null,n,f),p.push({event:I,listeners:C}),x?I.data=x:(x=Pf(n),x!==null&&(I.data=x)))),(x=Ph?Eh(e,n):Nh(e,n))&&(c=ni(c,"onBeforeInput"),0<c.length&&(f=new nd("onBeforeInput","beforeinput",null,n,f),p.push({event:f,listeners:c}),f.data=x))}Ff(p,t)})}function Ua(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ni(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,o=a.stateNode;a.tag===5&&o!==null&&(a=o,o=Pa(e,n),o!=null&&r.unshift(Ua(e,o,a)),o=Pa(e,t),o!=null&&r.push(Ua(e,o,a))),e=e.return}return r}function fr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function gd(e,t,n,r,a){for(var o=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,c=l.stateNode;if(s!==null&&s===r)break;l.tag===5&&c!==null&&(l=c,a?(s=Pa(n,o),s!=null&&i.unshift(Ua(n,s,l))):a||(s=Pa(n,o),s!=null&&i.push(Ua(n,s,l)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var Gh=/\r\n?/g,Vh=/\u0000|\uFFFD/g;function hd(e){return(typeof e=="string"?e:""+e).replace(Gh,`
`).replace(Vh,"")}function Ro(e,t,n){if(t=hd(t),hd(e)!==t&&n)throw Error(_(425))}function ri(){}var xs=null,Cs=null;function Ss(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var _s=typeof setTimeout=="function"?setTimeout:void 0,$h=typeof clearTimeout=="function"?clearTimeout:void 0,yd=typeof Promise=="function"?Promise:void 0,Wh=typeof queueMicrotask=="function"?queueMicrotask:typeof yd<"u"?function(e){return yd.resolve(null).then(e).catch(Hh)}:_s;function Hh(e){setTimeout(function(){throw e})}function $l(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(r===0){e.removeChild(a),za(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=a}while(n);za(t)}function hn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function vd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var jr=Math.random().toString(36).slice(2),Pt="__reactFiber$"+jr,Aa="__reactProps$"+jr,$t="__reactContainer$"+jr,Is="__reactEvents$"+jr,Qh="__reactListeners$"+jr,Kh="__reactHandles$"+jr;function Mn(e){var t=e[Pt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[$t]||n[Pt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=vd(e);e!==null;){if(n=e[Pt])return n;e=vd(e)}return t}e=n,n=e.parentNode}return null}function Wa(e){return e=e[Pt]||e[$t],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function vr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(_(33))}function Ci(e){return e[Aa]||null}var Ls=[],br=-1;function Sn(e){return{current:e}}function $(e){0>br||(e.current=Ls[br],Ls[br]=null,br--)}function G(e,t){br++,Ls[br]=e.current,e.current=t}var xn={},Ie=Sn(xn),Te=Sn(!1),jn=xn;function zr(e,t){var n=e.type.contextTypes;if(!n)return xn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var a={},o;for(o in n)a[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function Ue(e){return e=e.childContextTypes,e!=null}function ai(){$(Te),$(Ie)}function bd(e,t,n){if(Ie.current!==xn)throw Error(_(168));G(Ie,t),G(Te,n)}function Gf(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var a in r)if(!(a in t))throw Error(_(108,T0(e)||"Unknown",a));return Z({},n,r)}function oi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||xn,jn=Ie.current,G(Ie,e),G(Te,Te.current),!0}function wd(e,t,n){var r=e.stateNode;if(!r)throw Error(_(169));n?(e=Gf(e,t,jn),r.__reactInternalMemoizedMergedChildContext=e,$(Te),$(Ie),G(Ie,e)):$(Te),G(Te,n)}var Bt=null,Si=!1,Wl=!1;function Vf(e){Bt===null?Bt=[e]:Bt.push(e)}function Zh(e){Si=!0,Vf(e)}function _n(){if(!Wl&&Bt!==null){Wl=!0;var e=0,t=O;try{var n=Bt;for(O=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Bt=null,Si=!1}catch(a){throw Bt!==null&&(Bt=Bt.slice(e+1)),gf(ec,_n),a}finally{O=t,Wl=!1}}return null}var wr=[],kr=0,ii=null,li=0,tt=[],nt=0,Bn=null,Ft=1,qt="";function zn(e,t){wr[kr++]=li,wr[kr++]=ii,ii=e,li=t}function $f(e,t,n){tt[nt++]=Ft,tt[nt++]=qt,tt[nt++]=Bn,Bn=e;var r=Ft;e=qt;var a=32-ht(r)-1;r&=~(1<<a),n+=1;var o=32-ht(t)+a;if(30<o){var i=a-a%5;o=(r&(1<<i)-1).toString(32),r>>=i,a-=i,Ft=1<<32-ht(t)+a|n<<a|r,qt=o+e}else Ft=1<<o|n<<a|r,qt=e}function cc(e){e.return!==null&&(zn(e,1),$f(e,1,0))}function uc(e){for(;e===ii;)ii=wr[--kr],wr[kr]=null,li=wr[--kr],wr[kr]=null;for(;e===Bn;)Bn=tt[--nt],tt[nt]=null,qt=tt[--nt],tt[nt]=null,Ft=tt[--nt],tt[nt]=null}var Ge=null,qe=null,W=!1,gt=null;function Wf(e,t){var n=rt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function kd(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ge=e,qe=hn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ge=e,qe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Bn!==null?{id:Ft,overflow:qt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=rt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ge=e,qe=null,!0):!1;default:return!1}}function Ds(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ps(e){if(W){var t=qe;if(t){var n=t;if(!kd(e,t)){if(Ds(e))throw Error(_(418));t=hn(n.nextSibling);var r=Ge;t&&kd(e,t)?Wf(r,n):(e.flags=e.flags&-4097|2,W=!1,Ge=e)}}else{if(Ds(e))throw Error(_(418));e.flags=e.flags&-4097|2,W=!1,Ge=e}}}function xd(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ge=e}function Mo(e){if(e!==Ge)return!1;if(!W)return xd(e),W=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ss(e.type,e.memoizedProps)),t&&(t=qe)){if(Ds(e))throw Hf(),Error(_(418));for(;t;)Wf(e,t),t=hn(t.nextSibling)}if(xd(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){qe=hn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}qe=null}}else qe=Ge?hn(e.stateNode.nextSibling):null;return!0}function Hf(){for(var e=qe;e;)e=hn(e.nextSibling)}function Rr(){qe=Ge=null,W=!1}function dc(e){gt===null?gt=[e]:gt.push(e)}var Yh=Qt.ReactCurrentBatchConfig;function ua(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_(309));var r=n.stateNode}if(!r)throw Error(_(147,e));var a=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var l=a.refs;i===null?delete l[o]:l[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(_(284));if(!n._owner)throw Error(_(290,e))}return e}function To(e,t){throw e=Object.prototype.toString.call(t),Error(_(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Cd(e){var t=e._init;return t(e._payload)}function Qf(e){function t(d,u){if(e){var m=d.deletions;m===null?(d.deletions=[u],d.flags|=16):m.push(u)}}function n(d,u){if(!e)return null;for(;u!==null;)t(d,u),u=u.sibling;return null}function r(d,u){for(d=new Map;u!==null;)u.key!==null?d.set(u.key,u):d.set(u.index,u),u=u.sibling;return d}function a(d,u){return d=wn(d,u),d.index=0,d.sibling=null,d}function o(d,u,m){return d.index=m,e?(m=d.alternate,m!==null?(m=m.index,m<u?(d.flags|=2,u):m):(d.flags|=2,u)):(d.flags|=1048576,u)}function i(d){return e&&d.alternate===null&&(d.flags|=2),d}function l(d,u,m,b){return u===null||u.tag!==6?(u=Jl(m,d.mode,b),u.return=d,u):(u=a(u,m),u.return=d,u)}function s(d,u,m,b){var k=m.type;return k===mr?f(d,u,m.props.children,b,m.key):u!==null&&(u.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===ln&&Cd(k)===u.type)?(b=a(u,m.props),b.ref=ua(d,u,m),b.return=d,b):(b=Qo(m.type,m.key,m.props,null,d.mode,b),b.ref=ua(d,u,m),b.return=d,b)}function c(d,u,m,b){return u===null||u.tag!==4||u.stateNode.containerInfo!==m.containerInfo||u.stateNode.implementation!==m.implementation?(u=es(m,d.mode,b),u.return=d,u):(u=a(u,m.children||[]),u.return=d,u)}function f(d,u,m,b,k){return u===null||u.tag!==7?(u=On(m,d.mode,b,k),u.return=d,u):(u=a(u,m),u.return=d,u)}function p(d,u,m){if(typeof u=="string"&&u!==""||typeof u=="number")return u=Jl(""+u,d.mode,m),u.return=d,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case wo:return m=Qo(u.type,u.key,u.props,null,d.mode,m),m.ref=ua(d,null,u),m.return=d,m;case pr:return u=es(u,d.mode,m),u.return=d,u;case ln:var b=u._init;return p(d,b(u._payload),m)}if(ga(u)||ia(u))return u=On(u,d.mode,m,null),u.return=d,u;To(d,u)}return null}function g(d,u,m,b){var k=u!==null?u.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return k!==null?null:l(d,u,""+m,b);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case wo:return m.key===k?s(d,u,m,b):null;case pr:return m.key===k?c(d,u,m,b):null;case ln:return k=m._init,g(d,u,k(m._payload),b)}if(ga(m)||ia(m))return k!==null?null:f(d,u,m,b,null);To(d,m)}return null}function h(d,u,m,b,k){if(typeof b=="string"&&b!==""||typeof b=="number")return d=d.get(m)||null,l(u,d,""+b,k);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case wo:return d=d.get(b.key===null?m:b.key)||null,s(u,d,b,k);case pr:return d=d.get(b.key===null?m:b.key)||null,c(u,d,b,k);case ln:var C=b._init;return h(d,u,m,C(b._payload),k)}if(ga(b)||ia(b))return d=d.get(m)||null,f(u,d,b,k,null);To(u,b)}return null}function v(d,u,m,b){for(var k=null,C=null,x=u,I=u=0,E=null;x!==null&&I<m.length;I++){x.index>I?(E=x,x=null):E=x.sibling;var D=g(d,x,m[I],b);if(D===null){x===null&&(x=E);break}e&&x&&D.alternate===null&&t(d,x),u=o(D,u,I),C===null?k=D:C.sibling=D,C=D,x=E}if(I===m.length)return n(d,x),W&&zn(d,I),k;if(x===null){for(;I<m.length;I++)x=p(d,m[I],b),x!==null&&(u=o(x,u,I),C===null?k=x:C.sibling=x,C=x);return W&&zn(d,I),k}for(x=r(d,x);I<m.length;I++)E=h(x,d,I,m[I],b),E!==null&&(e&&E.alternate!==null&&x.delete(E.key===null?I:E.key),u=o(E,u,I),C===null?k=E:C.sibling=E,C=E);return e&&x.forEach(function(N){return t(d,N)}),W&&zn(d,I),k}function y(d,u,m,b){var k=ia(m);if(typeof k!="function")throw Error(_(150));if(m=k.call(m),m==null)throw Error(_(151));for(var C=k=null,x=u,I=u=0,E=null,D=m.next();x!==null&&!D.done;I++,D=m.next()){x.index>I?(E=x,x=null):E=x.sibling;var N=g(d,x,D.value,b);if(N===null){x===null&&(x=E);break}e&&x&&N.alternate===null&&t(d,x),u=o(N,u,I),C===null?k=N:C.sibling=N,C=N,x=E}if(D.done)return n(d,x),W&&zn(d,I),k;if(x===null){for(;!D.done;I++,D=m.next())D=p(d,D.value,b),D!==null&&(u=o(D,u,I),C===null?k=D:C.sibling=D,C=D);return W&&zn(d,I),k}for(x=r(d,x);!D.done;I++,D=m.next())D=h(x,d,I,D.value,b),D!==null&&(e&&D.alternate!==null&&x.delete(D.key===null?I:D.key),u=o(D,u,I),C===null?k=D:C.sibling=D,C=D);return e&&x.forEach(function(ge){return t(d,ge)}),W&&zn(d,I),k}function S(d,u,m,b){if(typeof m=="object"&&m!==null&&m.type===mr&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case wo:e:{for(var k=m.key,C=u;C!==null;){if(C.key===k){if(k=m.type,k===mr){if(C.tag===7){n(d,C.sibling),u=a(C,m.props.children),u.return=d,d=u;break e}}else if(C.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===ln&&Cd(k)===C.type){n(d,C.sibling),u=a(C,m.props),u.ref=ua(d,C,m),u.return=d,d=u;break e}n(d,C);break}else t(d,C);C=C.sibling}m.type===mr?(u=On(m.props.children,d.mode,b,m.key),u.return=d,d=u):(b=Qo(m.type,m.key,m.props,null,d.mode,b),b.ref=ua(d,u,m),b.return=d,d=b)}return i(d);case pr:e:{for(C=m.key;u!==null;){if(u.key===C)if(u.tag===4&&u.stateNode.containerInfo===m.containerInfo&&u.stateNode.implementation===m.implementation){n(d,u.sibling),u=a(u,m.children||[]),u.return=d,d=u;break e}else{n(d,u);break}else t(d,u);u=u.sibling}u=es(m,d.mode,b),u.return=d,d=u}return i(d);case ln:return C=m._init,S(d,u,C(m._payload),b)}if(ga(m))return v(d,u,m,b);if(ia(m))return y(d,u,m,b);To(d,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,u!==null&&u.tag===6?(n(d,u.sibling),u=a(u,m),u.return=d,d=u):(n(d,u),u=Jl(m,d.mode,b),u.return=d,d=u),i(d)):n(d,u)}return S}var Mr=Qf(!0),Kf=Qf(!1),si=Sn(null),ci=null,xr=null,fc=null;function pc(){fc=xr=ci=null}function mc(e){var t=si.current;$(si),e._currentValue=t}function Es(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Pr(e,t){ci=e,fc=xr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Me=!0),e.firstContext=null)}function ot(e){var t=e._currentValue;if(fc!==e)if(e={context:e,memoizedValue:t,next:null},xr===null){if(ci===null)throw Error(_(308));xr=e,ci.dependencies={lanes:0,firstContext:e}}else xr=xr.next=e;return t}var Tn=null;function gc(e){Tn===null?Tn=[e]:Tn.push(e)}function Zf(e,t,n,r){var a=t.interleaved;return a===null?(n.next=n,gc(t)):(n.next=a.next,a.next=n),t.interleaved=n,Wt(e,r)}function Wt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var sn=!1;function hc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Yf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Gt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function yn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(T&2)!==0){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,Wt(e,n)}return a=r.interleaved,a===null?(t.next=t,gc(r)):(t.next=a.next,a.next=t),r.interleaved=t,Wt(e,n)}function qo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,tc(e,n)}}function Sd(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?a=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?a=o=t:o=o.next=t}else a=o=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function ui(e,t,n,r){var a=e.updateQueue;sn=!1;var o=a.firstBaseUpdate,i=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var s=l,c=s.next;s.next=null,i===null?o=c:i.next=c,i=s;var f=e.alternate;f!==null&&(f=f.updateQueue,l=f.lastBaseUpdate,l!==i&&(l===null?f.firstBaseUpdate=c:l.next=c,f.lastBaseUpdate=s))}if(o!==null){var p=a.baseState;i=0,f=c=s=null,l=o;do{var g=l.lane,h=l.eventTime;if((r&g)===g){f!==null&&(f=f.next={eventTime:h,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var v=e,y=l;switch(g=t,h=n,y.tag){case 1:if(v=y.payload,typeof v=="function"){p=v.call(h,p,g);break e}p=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,g=typeof v=="function"?v.call(h,p,g):v,g==null)break e;p=Z({},p,g);break e;case 2:sn=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,g=a.effects,g===null?a.effects=[l]:g.push(l))}else h={eventTime:h,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},f===null?(c=f=h,s=p):f=f.next=h,i|=g;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;g=l,l=g.next,g.next=null,a.lastBaseUpdate=g,a.shared.pending=null}}while(!0);if(f===null&&(s=p),a.baseState=s,a.firstBaseUpdate=c,a.lastBaseUpdate=f,t=a.shared.interleaved,t!==null){a=t;do i|=a.lane,a=a.next;while(a!==t)}else o===null&&(a.shared.lanes=0);qn|=i,e.lanes=i,e.memoizedState=p}}function _d(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!="function")throw Error(_(191,a));a.call(r)}}}var Ha={},Nt=Sn(Ha),Oa=Sn(Ha),ja=Sn(Ha);function Un(e){if(e===Ha)throw Error(_(174));return e}function yc(e,t){switch(G(ja,t),G(Oa,e),G(Nt,Ha),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:us(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=us(t,e)}$(Nt),G(Nt,t)}function Tr(){$(Nt),$(Oa),$(ja)}function Xf(e){Un(ja.current);var t=Un(Nt.current),n=us(t,e.type);t!==n&&(G(Oa,e),G(Nt,n))}function vc(e){Oa.current===e&&($(Nt),$(Oa))}var Q=Sn(0);function di(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Hl=[];function bc(){for(var e=0;e<Hl.length;e++)Hl[e]._workInProgressVersionPrimary=null;Hl.length=0}var Go=Qt.ReactCurrentDispatcher,Ql=Qt.ReactCurrentBatchConfig,Fn=0,K=null,le=null,fe=null,fi=!1,Ca=!1,Ba=0,Xh=0;function Ce(){throw Error(_(321))}function wc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!vt(e[n],t[n]))return!1;return!0}function kc(e,t,n,r,a,o){if(Fn=o,K=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Go.current=e===null||e.memoizedState===null?ny:ry,e=n(r,a),Ca){o=0;do{if(Ca=!1,Ba=0,25<=o)throw Error(_(301));o+=1,fe=le=null,t.updateQueue=null,Go.current=ay,e=n(r,a)}while(Ca)}if(Go.current=pi,t=le!==null&&le.next!==null,Fn=0,fe=le=K=null,fi=!1,t)throw Error(_(300));return e}function xc(){var e=Ba!==0;return Ba=0,e}function Dt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fe===null?K.memoizedState=fe=e:fe=fe.next=e,fe}function it(){if(le===null){var e=K.alternate;e=e!==null?e.memoizedState:null}else e=le.next;var t=fe===null?K.memoizedState:fe.next;if(t!==null)fe=t,le=e;else{if(e===null)throw Error(_(310));le=e,e={memoizedState:le.memoizedState,baseState:le.baseState,baseQueue:le.baseQueue,queue:le.queue,next:null},fe===null?K.memoizedState=fe=e:fe=fe.next=e}return fe}function Fa(e,t){return typeof t=="function"?t(e):t}function Kl(e){var t=it(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=le,a=r.baseQueue,o=n.pending;if(o!==null){if(a!==null){var i=a.next;a.next=o.next,o.next=i}r.baseQueue=a=o,n.pending=null}if(a!==null){o=a.next,r=r.baseState;var l=i=null,s=null,c=o;do{var f=c.lane;if((Fn&f)===f)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var p={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(l=s=p,i=r):s=s.next=p,K.lanes|=f,qn|=f}c=c.next}while(c!==null&&c!==o);s===null?i=r:s.next=l,vt(r,t.memoizedState)||(Me=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){a=e;do o=a.lane,K.lanes|=o,qn|=o,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Zl(e){var t=it(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var i=a=a.next;do o=e(o,i.action),i=i.next;while(i!==a);vt(o,t.memoizedState)||(Me=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Jf(){}function ep(e,t){var n=K,r=it(),a=t(),o=!vt(r.memoizedState,a);if(o&&(r.memoizedState=a,Me=!0),r=r.queue,Cc(rp.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||fe!==null&&fe.memoizedState.tag&1){if(n.flags|=2048,qa(9,np.bind(null,n,r,a,t),void 0,null),pe===null)throw Error(_(349));(Fn&30)!==0||tp(n,t,a)}return a}function tp(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=K.updateQueue,t===null?(t={lastEffect:null,stores:null},K.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function np(e,t,n,r){t.value=n,t.getSnapshot=r,ap(t)&&op(e)}function rp(e,t,n){return n(function(){ap(t)&&op(e)})}function ap(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!vt(e,n)}catch{return!0}}function op(e){var t=Wt(e,1);t!==null&&yt(t,e,1,-1)}function Id(e){var t=Dt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Fa,lastRenderedState:e},t.queue=e,e=e.dispatch=ty.bind(null,K,e),[t.memoizedState,e]}function qa(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=K.updateQueue,t===null?(t={lastEffect:null,stores:null},K.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function ip(){return it().memoizedState}function Vo(e,t,n,r){var a=Dt();K.flags|=e,a.memoizedState=qa(1|t,n,void 0,r===void 0?null:r)}function _i(e,t,n,r){var a=it();r=r===void 0?null:r;var o=void 0;if(le!==null){var i=le.memoizedState;if(o=i.destroy,r!==null&&wc(r,i.deps)){a.memoizedState=qa(t,n,o,r);return}}K.flags|=e,a.memoizedState=qa(1|t,n,o,r)}function Ld(e,t){return Vo(8390656,8,e,t)}function Cc(e,t){return _i(2048,8,e,t)}function lp(e,t){return _i(4,2,e,t)}function sp(e,t){return _i(4,4,e,t)}function cp(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function up(e,t,n){return n=n!=null?n.concat([e]):null,_i(4,4,cp.bind(null,t,e),n)}function Sc(){}function dp(e,t){var n=it();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&wc(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function fp(e,t){var n=it();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&wc(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function pp(e,t,n){return(Fn&21)===0?(e.baseState&&(e.baseState=!1,Me=!0),e.memoizedState=n):(vt(n,t)||(n=vf(),K.lanes|=n,qn|=n,e.baseState=!0),t)}function Jh(e,t){var n=O;O=n!==0&&4>n?n:4,e(!0);var r=Ql.transition;Ql.transition={};try{e(!1),t()}finally{O=n,Ql.transition=r}}function mp(){return it().memoizedState}function ey(e,t,n){var r=bn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},gp(e))hp(t,n);else if(n=Zf(e,t,n,r),n!==null){var a=Ne();yt(n,e,r,a),yp(n,t,r)}}function ty(e,t,n){var r=bn(e),a={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(gp(e))hp(t,a);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,l=o(i,n);if(a.hasEagerState=!0,a.eagerState=l,vt(l,i)){var s=t.interleaved;s===null?(a.next=a,gc(t)):(a.next=s.next,s.next=a),t.interleaved=a;return}}catch{}n=Zf(e,t,a,r),n!==null&&(a=Ne(),yt(n,e,r,a),yp(n,t,r))}}function gp(e){var t=e.alternate;return e===K||t!==null&&t===K}function hp(e,t){Ca=fi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function yp(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,tc(e,n)}}var pi={readContext:ot,useCallback:Ce,useContext:Ce,useEffect:Ce,useImperativeHandle:Ce,useInsertionEffect:Ce,useLayoutEffect:Ce,useMemo:Ce,useReducer:Ce,useRef:Ce,useState:Ce,useDebugValue:Ce,useDeferredValue:Ce,useTransition:Ce,useMutableSource:Ce,useSyncExternalStore:Ce,useId:Ce,unstable_isNewReconciler:!1},ny={readContext:ot,useCallback:function(e,t){return Dt().memoizedState=[e,t===void 0?null:t],e},useContext:ot,useEffect:Ld,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Vo(4194308,4,cp.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Vo(4194308,4,e,t)},useInsertionEffect:function(e,t){return Vo(4,2,e,t)},useMemo:function(e,t){var n=Dt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Dt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=ey.bind(null,K,e),[r.memoizedState,e]},useRef:function(e){var t=Dt();return e={current:e},t.memoizedState=e},useState:Id,useDebugValue:Sc,useDeferredValue:function(e){return Dt().memoizedState=e},useTransition:function(){var e=Id(!1),t=e[0];return e=Jh.bind(null,e[1]),Dt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=K,a=Dt();if(W){if(n===void 0)throw Error(_(407));n=n()}else{if(n=t(),pe===null)throw Error(_(349));(Fn&30)!==0||tp(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Ld(rp.bind(null,r,o,e),[e]),r.flags|=2048,qa(9,np.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Dt(),t=pe.identifierPrefix;if(W){var n=qt,r=Ft;n=(r&~(1<<32-ht(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Ba++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Xh++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},ry={readContext:ot,useCallback:dp,useContext:ot,useEffect:Cc,useImperativeHandle:up,useInsertionEffect:lp,useLayoutEffect:sp,useMemo:fp,useReducer:Kl,useRef:ip,useState:function(){return Kl(Fa)},useDebugValue:Sc,useDeferredValue:function(e){var t=it();return pp(t,le.memoizedState,e)},useTransition:function(){var e=Kl(Fa)[0],t=it().memoizedState;return[e,t]},useMutableSource:Jf,useSyncExternalStore:ep,useId:mp,unstable_isNewReconciler:!1},ay={readContext:ot,useCallback:dp,useContext:ot,useEffect:Cc,useImperativeHandle:up,useInsertionEffect:lp,useLayoutEffect:sp,useMemo:fp,useReducer:Zl,useRef:ip,useState:function(){return Zl(Fa)},useDebugValue:Sc,useDeferredValue:function(e){var t=it();return le===null?t.memoizedState=e:pp(t,le.memoizedState,e)},useTransition:function(){var e=Zl(Fa)[0],t=it().memoizedState;return[e,t]},useMutableSource:Jf,useSyncExternalStore:ep,useId:mp,unstable_isNewReconciler:!1};function pt(e,t){if(e&&e.defaultProps){t=Z({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ns(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Z({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ii={isMounted:function(e){return(e=e._reactInternals)?$n(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ne(),a=bn(e),o=Gt(r,a);o.payload=t,n!=null&&(o.callback=n),t=yn(e,o,a),t!==null&&(yt(t,e,a,r),qo(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ne(),a=bn(e),o=Gt(r,a);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=yn(e,o,a),t!==null&&(yt(t,e,a,r),qo(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ne(),r=bn(e),a=Gt(n,r);a.tag=2,t!=null&&(a.callback=t),t=yn(e,a,r),t!==null&&(yt(t,e,r,n),qo(t,e,r))}};function Dd(e,t,n,r,a,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!Ma(n,r)||!Ma(a,o):!0}function vp(e,t,n){var r=!1,a=xn,o=t.contextType;return typeof o=="object"&&o!==null?o=ot(o):(a=Ue(t)?jn:Ie.current,r=t.contextTypes,o=(r=r!=null)?zr(e,a):xn),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ii,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=o),t}function Pd(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ii.enqueueReplaceState(t,t.state,null)}function zs(e,t,n,r){var a=e.stateNode;a.props=n,a.state=e.memoizedState,a.refs={},hc(e);var o=t.contextType;typeof o=="object"&&o!==null?a.context=ot(o):(o=Ue(t)?jn:Ie.current,a.context=zr(e,o)),a.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Ns(e,t,o,n),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&Ii.enqueueReplaceState(a,a.state,null),ui(e,n,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function Ur(e,t){try{var n="",r=t;do n+=M0(r),r=r.return;while(r);var a=n}catch(o){a=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:a,digest:null}}function Yl(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Rs(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var oy=typeof WeakMap=="function"?WeakMap:Map;function bp(e,t,n){n=Gt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){gi||(gi=!0,Gs=r),Rs(e,t)},n}function wp(e,t,n){n=Gt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=t.value;n.payload=function(){return r(a)},n.callback=function(){Rs(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Rs(e,t),typeof r!="function"&&(vn===null?vn=new Set([this]):vn.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Ed(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new oy;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(a.add(n),e=by.bind(null,e,t,n),t.then(e,e))}function Nd(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function zd(e,t,n,r,a){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Gt(-1,1),t.tag=2,yn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=a,e)}var iy=Qt.ReactCurrentOwner,Me=!1;function Ee(e,t,n,r){t.child=e===null?Kf(t,null,n,r):Mr(t,e.child,n,r)}function Rd(e,t,n,r,a){n=n.render;var o=t.ref;return Pr(t,a),r=kc(e,t,n,r,o,a),n=xc(),e!==null&&!Me?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Ht(e,t,a)):(W&&n&&cc(t),t.flags|=1,Ee(e,t,r,a),t.child)}function Md(e,t,n,r,a){if(e===null){var o=n.type;return typeof o=="function"&&!zc(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,kp(e,t,o,r,a)):(e=Qo(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,(e.lanes&a)===0){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Ma,n(i,r)&&e.ref===t.ref)return Ht(e,t,a)}return t.flags|=1,e=wn(o,r),e.ref=t.ref,e.return=t,t.child=e}function kp(e,t,n,r,a){if(e!==null){var o=e.memoizedProps;if(Ma(o,r)&&e.ref===t.ref)if(Me=!1,t.pendingProps=r=o,(e.lanes&a)!==0)(e.flags&131072)!==0&&(Me=!0);else return t.lanes=e.lanes,Ht(e,t,a)}return Ms(e,t,n,r,a)}function xp(e,t,n){var r=t.pendingProps,a=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},G(Sr,Fe),Fe|=n;else{if((n&1073741824)===0)return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,G(Sr,Fe),Fe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,G(Sr,Fe),Fe|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,G(Sr,Fe),Fe|=r;return Ee(e,t,a,n),t.child}function Cp(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ms(e,t,n,r,a){var o=Ue(n)?jn:Ie.current;return o=zr(t,o),Pr(t,a),n=kc(e,t,n,r,o,a),r=xc(),e!==null&&!Me?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Ht(e,t,a)):(W&&r&&cc(t),t.flags|=1,Ee(e,t,n,a),t.child)}function Td(e,t,n,r,a){if(Ue(n)){var o=!0;oi(t)}else o=!1;if(Pr(t,a),t.stateNode===null)$o(e,t),vp(t,n,r),zs(t,n,r,a),r=!0;else if(e===null){var i=t.stateNode,l=t.memoizedProps;i.props=l;var s=i.context,c=n.contextType;typeof c=="object"&&c!==null?c=ot(c):(c=Ue(n)?jn:Ie.current,c=zr(t,c));var f=n.getDerivedStateFromProps,p=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function";p||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==r||s!==c)&&Pd(t,i,r,c),sn=!1;var g=t.memoizedState;i.state=g,ui(t,r,i,a),s=t.memoizedState,l!==r||g!==s||Te.current||sn?(typeof f=="function"&&(Ns(t,n,f,r),s=t.memoizedState),(l=sn||Dd(t,n,l,r,g,s,c))?(p||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),i.props=r,i.state=s,i.context=c,r=l):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,Yf(e,t),l=t.memoizedProps,c=t.type===t.elementType?l:pt(t.type,l),i.props=c,p=t.pendingProps,g=i.context,s=n.contextType,typeof s=="object"&&s!==null?s=ot(s):(s=Ue(n)?jn:Ie.current,s=zr(t,s));var h=n.getDerivedStateFromProps;(f=typeof h=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==p||g!==s)&&Pd(t,i,r,s),sn=!1,g=t.memoizedState,i.state=g,ui(t,r,i,a);var v=t.memoizedState;l!==p||g!==v||Te.current||sn?(typeof h=="function"&&(Ns(t,n,h,r),v=t.memoizedState),(c=sn||Dd(t,n,c,r,g,v,s)||!1)?(f||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,v,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,v,s)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=v),i.props=r,i.state=v,i.context=s,r=c):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return Ts(e,t,n,r,o,a)}function Ts(e,t,n,r,a,o){Cp(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return a&&wd(t,n,!1),Ht(e,t,o);r=t.stateNode,iy.current=t;var l=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Mr(t,e.child,null,o),t.child=Mr(t,null,l,o)):Ee(e,t,l,o),t.memoizedState=r.state,a&&wd(t,n,!0),t.child}function Sp(e){var t=e.stateNode;t.pendingContext?bd(e,t.pendingContext,t.pendingContext!==t.context):t.context&&bd(e,t.context,!1),yc(e,t.containerInfo)}function Ud(e,t,n,r,a){return Rr(),dc(a),t.flags|=256,Ee(e,t,n,r),t.child}var Us={dehydrated:null,treeContext:null,retryLane:0};function As(e){return{baseLanes:e,cachePool:null,transitions:null}}function _p(e,t,n){var r=t.pendingProps,a=Q.current,o=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(a&2)!==0),l?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),G(Q,a&1),e===null)return Ps(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=i):o=Pi(i,r,0,null),e=On(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=As(n),t.memoizedState=Us,e):_c(t,i));if(a=e.memoizedState,a!==null&&(l=a.dehydrated,l!==null))return ly(e,t,i,r,l,a,n);if(o){o=r.fallback,i=t.mode,a=e.child,l=a.sibling;var s={mode:"hidden",children:r.children};return(i&1)===0&&t.child!==a?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=wn(a,s),r.subtreeFlags=a.subtreeFlags&14680064),l!==null?o=wn(l,o):(o=On(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?As(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=Us,r}return o=e.child,e=o.sibling,r=wn(o,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function _c(e,t){return t=Pi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Uo(e,t,n,r){return r!==null&&dc(r),Mr(t,e.child,null,n),e=_c(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ly(e,t,n,r,a,o,i){if(n)return t.flags&256?(t.flags&=-257,r=Yl(Error(_(422))),Uo(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,a=t.mode,r=Pi({mode:"visible",children:r.children},a,0,null),o=On(o,a,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,(t.mode&1)!==0&&Mr(t,e.child,null,i),t.child.memoizedState=As(i),t.memoizedState=Us,o);if((t.mode&1)===0)return Uo(e,t,i,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,o=Error(_(419)),r=Yl(o,r,void 0),Uo(e,t,i,r)}if(l=(i&e.childLanes)!==0,Me||l){if(r=pe,r!==null){switch(i&-i){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(r.suspendedLanes|i))!==0?0:a,a!==0&&a!==o.retryLane&&(o.retryLane=a,Wt(e,a),yt(r,e,a,-1))}return Nc(),r=Yl(Error(_(421))),Uo(e,t,i,r)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=wy.bind(null,e),a._reactRetry=t,null):(e=o.treeContext,qe=hn(a.nextSibling),Ge=t,W=!0,gt=null,e!==null&&(tt[nt++]=Ft,tt[nt++]=qt,tt[nt++]=Bn,Ft=e.id,qt=e.overflow,Bn=t),t=_c(t,r.children),t.flags|=4096,t)}function Ad(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Es(e.return,t,n)}function Xl(e,t,n,r,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=a)}function Ip(e,t,n){var r=t.pendingProps,a=r.revealOrder,o=r.tail;if(Ee(e,t,r.children,n),r=Q.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ad(e,n,t);else if(e.tag===19)Ad(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(G(Q,r),(t.mode&1)===0)t.memoizedState=null;else switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&di(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Xl(t,!1,a,n,o);break;case"backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&di(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Xl(t,!0,n,null,o);break;case"together":Xl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function $o(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ht(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),qn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(_(153));if(t.child!==null){for(e=t.child,n=wn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=wn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function sy(e,t,n){switch(t.tag){case 3:Sp(t),Rr();break;case 5:Xf(t);break;case 1:Ue(t.type)&&oi(t);break;case 4:yc(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,a=t.memoizedProps.value;G(si,r._currentValue),r._currentValue=a;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(G(Q,Q.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?_p(e,t,n):(G(Q,Q.current&1),e=Ht(e,t,n),e!==null?e.sibling:null);G(Q,Q.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Ip(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),G(Q,Q.current),r)break;return null;case 22:case 23:return t.lanes=0,xp(e,t,n)}return Ht(e,t,n)}var Lp,Os,Dp,Pp;Lp=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Os=function(){};Dp=function(e,t,n,r){var a=e.memoizedProps;if(a!==r){e=t.stateNode,Un(Nt.current);var o=null;switch(n){case"input":a=is(e,a),r=is(e,r),o=[];break;case"select":a=Z({},a,{value:void 0}),r=Z({},r,{value:void 0}),o=[];break;case"textarea":a=cs(e,a),r=cs(e,r),o=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ri)}ds(n,r);var i;n=null;for(c in a)if(!r.hasOwnProperty(c)&&a.hasOwnProperty(c)&&a[c]!=null)if(c==="style"){var l=a[c];for(i in l)l.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(La.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var s=r[c];if(l=a?.[c],r.hasOwnProperty(c)&&s!==l&&(s!=null||l!=null))if(c==="style")if(l){for(i in l)!l.hasOwnProperty(i)||s&&s.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in s)s.hasOwnProperty(i)&&l[i]!==s[i]&&(n||(n={}),n[i]=s[i])}else n||(o||(o=[]),o.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,l=l?l.__html:void 0,s!=null&&l!==s&&(o=o||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(o=o||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(La.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&V("scroll",e),o||l===s||(o=[])):(o=o||[]).push(c,s))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};Pp=function(e,t,n,r){n!==r&&(t.flags|=4)};function da(e,t){if(!W)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Se(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function cy(e,t,n){var r=t.pendingProps;switch(uc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Se(t),null;case 1:return Ue(t.type)&&ai(),Se(t),null;case 3:return r=t.stateNode,Tr(),$(Te),$(Ie),bc(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Mo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,gt!==null&&(Ws(gt),gt=null))),Os(e,t),Se(t),null;case 5:vc(t);var a=Un(ja.current);if(n=t.type,e!==null&&t.stateNode!=null)Dp(e,t,n,r,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(_(166));return Se(t),null}if(e=Un(Nt.current),Mo(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Pt]=t,r[Aa]=o,e=(t.mode&1)!==0,n){case"dialog":V("cancel",r),V("close",r);break;case"iframe":case"object":case"embed":V("load",r);break;case"video":case"audio":for(a=0;a<ya.length;a++)V(ya[a],r);break;case"source":V("error",r);break;case"img":case"image":case"link":V("error",r),V("load",r);break;case"details":V("toggle",r);break;case"input":$u(r,o),V("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},V("invalid",r);break;case"textarea":Hu(r,o),V("invalid",r)}ds(n,o),a=null;for(var i in o)if(o.hasOwnProperty(i)){var l=o[i];i==="children"?typeof l=="string"?r.textContent!==l&&(o.suppressHydrationWarning!==!0&&Ro(r.textContent,l,e),a=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(o.suppressHydrationWarning!==!0&&Ro(r.textContent,l,e),a=["children",""+l]):La.hasOwnProperty(i)&&l!=null&&i==="onScroll"&&V("scroll",r)}switch(n){case"input":ko(r),Wu(r,o,!0);break;case"textarea":ko(r),Qu(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=ri)}r=a,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=nf(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Pt]=t,e[Aa]=r,Lp(e,t,!1,!1),t.stateNode=e;e:{switch(i=fs(n,r),n){case"dialog":V("cancel",e),V("close",e),a=r;break;case"iframe":case"object":case"embed":V("load",e),a=r;break;case"video":case"audio":for(a=0;a<ya.length;a++)V(ya[a],e);a=r;break;case"source":V("error",e),a=r;break;case"img":case"image":case"link":V("error",e),V("load",e),a=r;break;case"details":V("toggle",e),a=r;break;case"input":$u(e,r),a=is(e,r),V("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=Z({},r,{value:void 0}),V("invalid",e);break;case"textarea":Hu(e,r),a=cs(e,r),V("invalid",e);break;default:a=r}ds(n,a),l=a;for(o in l)if(l.hasOwnProperty(o)){var s=l[o];o==="style"?of(e,s):o==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&rf(e,s)):o==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&Da(e,s):typeof s=="number"&&Da(e,""+s):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(La.hasOwnProperty(o)?s!=null&&o==="onScroll"&&V("scroll",e):s!=null&&Ks(e,o,s,i))}switch(n){case"input":ko(e),Wu(e,r,!1);break;case"textarea":ko(e),Qu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+kn(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?_r(e,!!r.multiple,o,!1):r.defaultValue!=null&&_r(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=ri)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Se(t),null;case 6:if(e&&t.stateNode!=null)Pp(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(_(166));if(n=Un(ja.current),Un(Nt.current),Mo(t)){if(r=t.stateNode,n=t.memoizedProps,r[Pt]=t,(o=r.nodeValue!==n)&&(e=Ge,e!==null))switch(e.tag){case 3:Ro(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ro(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Pt]=t,t.stateNode=r}return Se(t),null;case 13:if($(Q),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(W&&qe!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Hf(),Rr(),t.flags|=98560,o=!1;else if(o=Mo(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(_(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(_(317));o[Pt]=t}else Rr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Se(t),o=!1}else gt!==null&&(Ws(gt),gt=null),o=!0;if(!o)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Q.current&1)!==0?se===0&&(se=3):Nc())),t.updateQueue!==null&&(t.flags|=4),Se(t),null);case 4:return Tr(),Os(e,t),e===null&&Ta(t.stateNode.containerInfo),Se(t),null;case 10:return mc(t.type._context),Se(t),null;case 17:return Ue(t.type)&&ai(),Se(t),null;case 19:if($(Q),o=t.memoizedState,o===null)return Se(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)da(o,!1);else{if(se!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=di(e),i!==null){for(t.flags|=128,da(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return G(Q,Q.current&1|2),t.child}e=e.sibling}o.tail!==null&&J()>Ar&&(t.flags|=128,r=!0,da(o,!1),t.lanes=4194304)}else{if(!r)if(e=di(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),da(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!W)return Se(t),null}else 2*J()-o.renderingStartTime>Ar&&n!==1073741824&&(t.flags|=128,r=!0,da(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=J(),t.sibling=null,n=Q.current,G(Q,r?n&1|2:n&1),t):(Se(t),null);case 22:case 23:return Ec(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Fe&1073741824)!==0&&(Se(t),t.subtreeFlags&6&&(t.flags|=8192)):Se(t),null;case 24:return null;case 25:return null}throw Error(_(156,t.tag))}function uy(e,t){switch(uc(t),t.tag){case 1:return Ue(t.type)&&ai(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Tr(),$(Te),$(Ie),bc(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return vc(t),null;case 13:if($(Q),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(_(340));Rr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return $(Q),null;case 4:return Tr(),null;case 10:return mc(t.type._context),null;case 22:case 23:return Ec(),null;case 24:return null;default:return null}}var Ao=!1,_e=!1,dy=typeof WeakSet=="function"?WeakSet:Set,L=null;function Cr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){X(e,t,r)}else n.current=null}function js(e,t,n){try{n()}catch(r){X(e,t,r)}}var Od=!1;function fy(e,t){if(xs=ei,e=Mf(),sc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,l=-1,s=-1,c=0,f=0,p=e,g=null;t:for(;;){for(var h;p!==n||a!==0&&p.nodeType!==3||(l=i+a),p!==o||r!==0&&p.nodeType!==3||(s=i+r),p.nodeType===3&&(i+=p.nodeValue.length),(h=p.firstChild)!==null;)g=p,p=h;for(;;){if(p===e)break t;if(g===n&&++c===a&&(l=i),g===o&&++f===r&&(s=i),(h=p.nextSibling)!==null)break;p=g,g=p.parentNode}p=h}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Cs={focusedElem:e,selectionRange:n},ei=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var v=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,S=v.memoizedState,d=t.stateNode,u=d.getSnapshotBeforeUpdate(t.elementType===t.type?y:pt(t.type,y),S);d.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_(163))}}catch(b){X(t,t.return,b)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return v=Od,Od=!1,v}function Sa(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var o=a.destroy;a.destroy=void 0,o!==void 0&&js(t,n,o)}a=a.next}while(a!==r)}}function Li(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Bs(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function Ep(e){var t=e.alternate;t!==null&&(e.alternate=null,Ep(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Pt],delete t[Aa],delete t[Is],delete t[Qh],delete t[Kh])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Np(e){return e.tag===5||e.tag===3||e.tag===4}function jd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Np(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Fs(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ri));else if(r!==4&&(e=e.child,e!==null))for(Fs(e,t,n),e=e.sibling;e!==null;)Fs(e,t,n),e=e.sibling}function qs(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(qs(e,t,n),e=e.sibling;e!==null;)qs(e,t,n),e=e.sibling}var ve=null,mt=!1;function on(e,t,n){for(n=n.child;n!==null;)zp(e,t,n),n=n.sibling}function zp(e,t,n){if(Et&&typeof Et.onCommitFiberUnmount=="function")try{Et.onCommitFiberUnmount(bi,n)}catch{}switch(n.tag){case 5:_e||Cr(n,t);case 6:var r=ve,a=mt;ve=null,on(e,t,n),ve=r,mt=a,ve!==null&&(mt?(e=ve,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ve.removeChild(n.stateNode));break;case 18:ve!==null&&(mt?(e=ve,n=n.stateNode,e.nodeType===8?$l(e.parentNode,n):e.nodeType===1&&$l(e,n),za(e)):$l(ve,n.stateNode));break;case 4:r=ve,a=mt,ve=n.stateNode.containerInfo,mt=!0,on(e,t,n),ve=r,mt=a;break;case 0:case 11:case 14:case 15:if(!_e&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var o=a,i=o.destroy;o=o.tag,i!==void 0&&((o&2)!==0||(o&4)!==0)&&js(n,t,i),a=a.next}while(a!==r)}on(e,t,n);break;case 1:if(!_e&&(Cr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){X(n,t,l)}on(e,t,n);break;case 21:on(e,t,n);break;case 22:n.mode&1?(_e=(r=_e)||n.memoizedState!==null,on(e,t,n),_e=r):on(e,t,n);break;default:on(e,t,n)}}function Bd(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new dy),t.forEach(function(r){var a=ky.bind(null,e,r);n.has(r)||(n.add(r),r.then(a,a))})}}function ft(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];try{var o=e,i=t,l=i;e:for(;l!==null;){switch(l.tag){case 5:ve=l.stateNode,mt=!1;break e;case 3:ve=l.stateNode.containerInfo,mt=!0;break e;case 4:ve=l.stateNode.containerInfo,mt=!0;break e}l=l.return}if(ve===null)throw Error(_(160));zp(o,i,a),ve=null,mt=!1;var s=a.alternate;s!==null&&(s.return=null),a.return=null}catch(c){X(a,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Rp(t,e),t=t.sibling}function Rp(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ft(t,e),Lt(e),r&4){try{Sa(3,e,e.return),Li(3,e)}catch(y){X(e,e.return,y)}try{Sa(5,e,e.return)}catch(y){X(e,e.return,y)}}break;case 1:ft(t,e),Lt(e),r&512&&n!==null&&Cr(n,n.return);break;case 5:if(ft(t,e),Lt(e),r&512&&n!==null&&Cr(n,n.return),e.flags&32){var a=e.stateNode;try{Da(a,"")}catch(y){X(e,e.return,y)}}if(r&4&&(a=e.stateNode,a!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,l=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{l==="input"&&o.type==="radio"&&o.name!=null&&ef(a,o),fs(l,i);var c=fs(l,o);for(i=0;i<s.length;i+=2){var f=s[i],p=s[i+1];f==="style"?of(a,p):f==="dangerouslySetInnerHTML"?rf(a,p):f==="children"?Da(a,p):Ks(a,f,p,c)}switch(l){case"input":ls(a,o);break;case"textarea":tf(a,o);break;case"select":var g=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!o.multiple;var h=o.value;h!=null?_r(a,!!o.multiple,h,!1):g!==!!o.multiple&&(o.defaultValue!=null?_r(a,!!o.multiple,o.defaultValue,!0):_r(a,!!o.multiple,o.multiple?[]:"",!1))}a[Aa]=o}catch(y){X(e,e.return,y)}}break;case 6:if(ft(t,e),Lt(e),r&4){if(e.stateNode===null)throw Error(_(162));a=e.stateNode,o=e.memoizedProps;try{a.nodeValue=o}catch(y){X(e,e.return,y)}}break;case 3:if(ft(t,e),Lt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{za(t.containerInfo)}catch(y){X(e,e.return,y)}break;case 4:ft(t,e),Lt(e);break;case 13:ft(t,e),Lt(e),a=e.child,a.flags&8192&&(o=a.memoizedState!==null,a.stateNode.isHidden=o,!o||a.alternate!==null&&a.alternate.memoizedState!==null||(Dc=J())),r&4&&Bd(e);break;case 22:if(f=n!==null&&n.memoizedState!==null,e.mode&1?(_e=(c=_e)||f,ft(t,e),_e=c):ft(t,e),Lt(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!f&&(e.mode&1)!==0)for(L=e,f=e.child;f!==null;){for(p=L=f;L!==null;){switch(g=L,h=g.child,g.tag){case 0:case 11:case 14:case 15:Sa(4,g,g.return);break;case 1:Cr(g,g.return);var v=g.stateNode;if(typeof v.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(y){X(r,n,y)}}break;case 5:Cr(g,g.return);break;case 22:if(g.memoizedState!==null){qd(p);continue}}h!==null?(h.return=g,L=h):qd(p)}f=f.sibling}e:for(f=null,p=e;;){if(p.tag===5){if(f===null){f=p;try{a=p.stateNode,c?(o=a.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(l=p.stateNode,s=p.memoizedProps.style,i=s!=null&&s.hasOwnProperty("display")?s.display:null,l.style.display=af("display",i))}catch(y){X(e,e.return,y)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(y){X(e,e.return,y)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:ft(t,e),Lt(e),r&4&&Bd(e);break;case 21:break;default:ft(t,e),Lt(e)}}function Lt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Np(n)){var r=n;break e}n=n.return}throw Error(_(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(Da(a,""),r.flags&=-33);var o=jd(e);qs(e,o,a);break;case 3:case 4:var i=r.stateNode.containerInfo,l=jd(e);Fs(e,l,i);break;default:throw Error(_(161))}}catch(s){X(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function py(e,t,n){L=e,Mp(e,t,n)}function Mp(e,t,n){for(var r=(e.mode&1)!==0;L!==null;){var a=L,o=a.child;if(a.tag===22&&r){var i=a.memoizedState!==null||Ao;if(!i){var l=a.alternate,s=l!==null&&l.memoizedState!==null||_e;l=Ao;var c=_e;if(Ao=i,(_e=s)&&!c)for(L=a;L!==null;)i=L,s=i.child,i.tag===22&&i.memoizedState!==null?Gd(a):s!==null?(s.return=i,L=s):Gd(a);for(;o!==null;)L=o,Mp(o,t,n),o=o.sibling;L=a,Ao=l,_e=c}Fd(e,t,n)}else(a.subtreeFlags&8772)!==0&&o!==null?(o.return=a,L=o):Fd(e,t,n)}}function Fd(e){for(;L!==null;){var t=L;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:_e||Li(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!_e)if(n===null)r.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:pt(t.type,n.memoizedProps);r.componentDidUpdate(a,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&_d(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}_d(t,i,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&za(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_(163))}_e||t.flags&512&&Bs(t)}catch(g){X(t,t.return,g)}}if(t===e){L=null;break}if(n=t.sibling,n!==null){n.return=t.return,L=n;break}L=t.return}}function qd(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var n=t.sibling;if(n!==null){n.return=t.return,L=n;break}L=t.return}}function Gd(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Li(4,t)}catch(s){X(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var a=t.return;try{r.componentDidMount()}catch(s){X(t,a,s)}}var o=t.return;try{Bs(t)}catch(s){X(t,o,s)}break;case 5:var i=t.return;try{Bs(t)}catch(s){X(t,i,s)}}}catch(s){X(t,t.return,s)}if(t===e){L=null;break}var l=t.sibling;if(l!==null){l.return=t.return,L=l;break}L=t.return}}var my=Math.ceil,mi=Qt.ReactCurrentDispatcher,Ic=Qt.ReactCurrentOwner,at=Qt.ReactCurrentBatchConfig,T=0,pe=null,ne=null,be=0,Fe=0,Sr=Sn(0),se=0,Ga=null,qn=0,Di=0,Lc=0,_a=null,Re=null,Dc=0,Ar=1/0,jt=null,gi=!1,Gs=null,vn=null,Oo=!1,fn=null,hi=0,Ia=0,Vs=null,Wo=-1,Ho=0;function Ne(){return(T&6)!==0?J():Wo!==-1?Wo:Wo=J()}function bn(e){return(e.mode&1)===0?1:(T&2)!==0&&be!==0?be&-be:Yh.transition!==null?(Ho===0&&(Ho=vf()),Ho):(e=O,e!==0||(e=window.event,e=e===void 0?16:_f(e.type)),e)}function yt(e,t,n,r){if(50<Ia)throw Ia=0,Vs=null,Error(_(185));Va(e,n,r),((T&2)===0||e!==pe)&&(e===pe&&((T&2)===0&&(Di|=n),se===4&&un(e,be)),Ae(e,r),n===1&&T===0&&(t.mode&1)===0&&(Ar=J()+500,Si&&_n()))}function Ae(e,t){var n=e.callbackNode;J0(e,t);var r=Jo(e,e===pe?be:0);if(r===0)n!==null&&Yu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Yu(n),t===1)e.tag===0?Zh(Vd.bind(null,e)):Vf(Vd.bind(null,e)),Wh(function(){(T&6)===0&&_n()}),n=null;else{switch(bf(r)){case 1:n=ec;break;case 4:n=hf;break;case 16:n=Xo;break;case 536870912:n=yf;break;default:n=Xo}n=qp(n,Tp.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Tp(e,t){if(Wo=-1,Ho=0,(T&6)!==0)throw Error(_(327));var n=e.callbackNode;if(Er()&&e.callbackNode!==n)return null;var r=Jo(e,e===pe?be:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=yi(e,r);else{t=r;var a=T;T|=2;var o=Ap();(pe!==e||be!==t)&&(jt=null,Ar=J()+500,An(e,t));do try{yy();break}catch(l){Up(e,l)}while(!0);pc(),mi.current=o,T=a,ne!==null?t=0:(pe=null,be=0,t=se)}if(t!==0){if(t===2&&(a=ys(e),a!==0&&(r=a,t=$s(e,a))),t===1)throw n=Ga,An(e,0),un(e,r),Ae(e,J()),n;if(t===6)un(e,r);else{if(a=e.current.alternate,(r&30)===0&&!gy(a)&&(t=yi(e,r),t===2&&(o=ys(e),o!==0&&(r=o,t=$s(e,o))),t===1))throw n=Ga,An(e,0),un(e,r),Ae(e,J()),n;switch(e.finishedWork=a,e.finishedLanes=r,t){case 0:case 1:throw Error(_(345));case 2:Rn(e,Re,jt);break;case 3:if(un(e,r),(r&130023424)===r&&(t=Dc+500-J(),10<t)){if(Jo(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){Ne(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=_s(Rn.bind(null,e,Re,jt),t);break}Rn(e,Re,jt);break;case 4:if(un(e,r),(r&4194240)===r)break;for(t=e.eventTimes,a=-1;0<r;){var i=31-ht(r);o=1<<i,i=t[i],i>a&&(a=i),r&=~o}if(r=a,r=J()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*my(r/1960))-r,10<r){e.timeoutHandle=_s(Rn.bind(null,e,Re,jt),r);break}Rn(e,Re,jt);break;case 5:Rn(e,Re,jt);break;default:throw Error(_(329))}}}return Ae(e,J()),e.callbackNode===n?Tp.bind(null,e):null}function $s(e,t){var n=_a;return e.current.memoizedState.isDehydrated&&(An(e,t).flags|=256),e=yi(e,t),e!==2&&(t=Re,Re=n,t!==null&&Ws(t)),e}function Ws(e){Re===null?Re=e:Re.push.apply(Re,e)}function gy(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var a=n[r],o=a.getSnapshot;a=a.value;try{if(!vt(o(),a))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function un(e,t){for(t&=~Lc,t&=~Di,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ht(t),r=1<<n;e[n]=-1,t&=~r}}function Vd(e){if((T&6)!==0)throw Error(_(327));Er();var t=Jo(e,0);if((t&1)===0)return Ae(e,J()),null;var n=yi(e,t);if(e.tag!==0&&n===2){var r=ys(e);r!==0&&(t=r,n=$s(e,r))}if(n===1)throw n=Ga,An(e,0),un(e,t),Ae(e,J()),n;if(n===6)throw Error(_(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Rn(e,Re,jt),Ae(e,J()),null}function Pc(e,t){var n=T;T|=1;try{return e(t)}finally{T=n,T===0&&(Ar=J()+500,Si&&_n())}}function Gn(e){fn!==null&&fn.tag===0&&(T&6)===0&&Er();var t=T;T|=1;var n=at.transition,r=O;try{if(at.transition=null,O=1,e)return e()}finally{O=r,at.transition=n,T=t,(T&6)===0&&_n()}}function Ec(){Fe=Sr.current,$(Sr)}function An(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,$h(n)),ne!==null)for(n=ne.return;n!==null;){var r=n;switch(uc(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ai();break;case 3:Tr(),$(Te),$(Ie),bc();break;case 5:vc(r);break;case 4:Tr();break;case 13:$(Q);break;case 19:$(Q);break;case 10:mc(r.type._context);break;case 22:case 23:Ec()}n=n.return}if(pe=e,ne=e=wn(e.current,null),be=Fe=t,se=0,Ga=null,Lc=Di=qn=0,Re=_a=null,Tn!==null){for(t=0;t<Tn.length;t++)if(n=Tn[t],r=n.interleaved,r!==null){n.interleaved=null;var a=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=a,r.next=i}n.pending=r}Tn=null}return e}function Up(e,t){do{var n=ne;try{if(pc(),Go.current=pi,fi){for(var r=K.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}fi=!1}if(Fn=0,fe=le=K=null,Ca=!1,Ba=0,Ic.current=null,n===null||n.return===null){se=1,Ga=t,ne=null;break}e:{var o=e,i=n.return,l=n,s=t;if(t=be,l.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,f=l,p=f.tag;if((f.mode&1)===0&&(p===0||p===11||p===15)){var g=f.alternate;g?(f.updateQueue=g.updateQueue,f.memoizedState=g.memoizedState,f.lanes=g.lanes):(f.updateQueue=null,f.memoizedState=null)}var h=Nd(i);if(h!==null){h.flags&=-257,zd(h,i,l,o,t),h.mode&1&&Ed(o,c,t),t=h,s=c;var v=t.updateQueue;if(v===null){var y=new Set;y.add(s),t.updateQueue=y}else v.add(s);break e}else{if((t&1)===0){Ed(o,c,t),Nc();break e}s=Error(_(426))}}else if(W&&l.mode&1){var S=Nd(i);if(S!==null){(S.flags&65536)===0&&(S.flags|=256),zd(S,i,l,o,t),dc(Ur(s,l));break e}}o=s=Ur(s,l),se!==4&&(se=2),_a===null?_a=[o]:_a.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var d=bp(o,s,t);Sd(o,d);break e;case 1:l=s;var u=o.type,m=o.stateNode;if((o.flags&128)===0&&(typeof u.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(vn===null||!vn.has(m)))){o.flags|=65536,t&=-t,o.lanes|=t;var b=wp(o,l,t);Sd(o,b);break e}}o=o.return}while(o!==null)}jp(n)}catch(k){t=k,ne===n&&n!==null&&(ne=n=n.return);continue}break}while(!0)}function Ap(){var e=mi.current;return mi.current=pi,e===null?pi:e}function Nc(){(se===0||se===3||se===2)&&(se=4),pe===null||(qn&268435455)===0&&(Di&268435455)===0||un(pe,be)}function yi(e,t){var n=T;T|=2;var r=Ap();(pe!==e||be!==t)&&(jt=null,An(e,t));do try{hy();break}catch(a){Up(e,a)}while(!0);if(pc(),T=n,mi.current=r,ne!==null)throw Error(_(261));return pe=null,be=0,se}function hy(){for(;ne!==null;)Op(ne)}function yy(){for(;ne!==null&&!V0();)Op(ne)}function Op(e){var t=Fp(e.alternate,e,Fe);e.memoizedProps=e.pendingProps,t===null?jp(e):ne=t,Ic.current=null}function jp(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=cy(n,t,Fe),n!==null){ne=n;return}}else{if(n=uy(n,t),n!==null){n.flags&=32767,ne=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{se=6,ne=null;return}}if(t=t.sibling,t!==null){ne=t;return}ne=t=e}while(t!==null);se===0&&(se=5)}function Rn(e,t,n){var r=O,a=at.transition;try{at.transition=null,O=1,vy(e,t,n,r)}finally{at.transition=a,O=r}return null}function vy(e,t,n,r){do Er();while(fn!==null);if((T&6)!==0)throw Error(_(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(_(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(eh(e,o),e===pe&&(ne=pe=null,be=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Oo||(Oo=!0,qp(Xo,function(){return Er(),null})),o=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||o){o=at.transition,at.transition=null;var i=O;O=1;var l=T;T|=4,Ic.current=null,fy(e,n),Rp(n,e),Bh(Cs),ei=!!xs,Cs=xs=null,e.current=n,py(n,e,a),$0(),T=l,O=i,at.transition=o}else e.current=n;if(Oo&&(Oo=!1,fn=e,hi=a),o=e.pendingLanes,o===0&&(vn=null),Q0(n.stateNode,r),Ae(e,J()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],r(a.value,{componentStack:a.stack,digest:a.digest});if(gi)throw gi=!1,e=Gs,Gs=null,e;return(hi&1)!==0&&e.tag!==0&&Er(),o=e.pendingLanes,(o&1)!==0?e===Vs?Ia++:(Ia=0,Vs=e):Ia=0,_n(),null}function Er(){if(fn!==null){var e=bf(hi),t=at.transition,n=O;try{if(at.transition=null,O=16>e?16:e,fn===null)var r=!1;else{if(e=fn,fn=null,hi=0,(T&6)!==0)throw Error(_(331));var a=T;for(T|=4,L=e.current;L!==null;){var o=L,i=o.child;if((L.flags&16)!==0){var l=o.deletions;if(l!==null){for(var s=0;s<l.length;s++){var c=l[s];for(L=c;L!==null;){var f=L;switch(f.tag){case 0:case 11:case 15:Sa(8,f,o)}var p=f.child;if(p!==null)p.return=f,L=p;else for(;L!==null;){f=L;var g=f.sibling,h=f.return;if(Ep(f),f===c){L=null;break}if(g!==null){g.return=h,L=g;break}L=h}}}var v=o.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var S=y.sibling;y.sibling=null,y=S}while(y!==null)}}L=o}}if((o.subtreeFlags&2064)!==0&&i!==null)i.return=o,L=i;else e:for(;L!==null;){if(o=L,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:Sa(9,o,o.return)}var d=o.sibling;if(d!==null){d.return=o.return,L=d;break e}L=o.return}}var u=e.current;for(L=u;L!==null;){i=L;var m=i.child;if((i.subtreeFlags&2064)!==0&&m!==null)m.return=i,L=m;else e:for(i=u;L!==null;){if(l=L,(l.flags&2048)!==0)try{switch(l.tag){case 0:case 11:case 15:Li(9,l)}}catch(k){X(l,l.return,k)}if(l===i){L=null;break e}var b=l.sibling;if(b!==null){b.return=l.return,L=b;break e}L=l.return}}if(T=a,_n(),Et&&typeof Et.onPostCommitFiberRoot=="function")try{Et.onPostCommitFiberRoot(bi,e)}catch{}r=!0}return r}finally{O=n,at.transition=t}}return!1}function $d(e,t,n){t=Ur(n,t),t=bp(e,t,1),e=yn(e,t,1),t=Ne(),e!==null&&(Va(e,1,t),Ae(e,t))}function X(e,t,n){if(e.tag===3)$d(e,e,n);else for(;t!==null;){if(t.tag===3){$d(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(vn===null||!vn.has(r))){e=Ur(n,e),e=wp(t,e,1),t=yn(t,e,1),e=Ne(),t!==null&&(Va(t,1,e),Ae(t,e));break}}t=t.return}}function by(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Ne(),e.pingedLanes|=e.suspendedLanes&n,pe===e&&(be&n)===n&&(se===4||se===3&&(be&130023424)===be&&500>J()-Dc?An(e,0):Lc|=n),Ae(e,t)}function Bp(e,t){t===0&&((e.mode&1)===0?t=1:(t=So,So<<=1,(So&130023424)===0&&(So=4194304)));var n=Ne();e=Wt(e,t),e!==null&&(Va(e,t,n),Ae(e,n))}function wy(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Bp(e,n)}function ky(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(_(314))}r!==null&&r.delete(t),Bp(e,n)}var Fp;Fp=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Te.current)Me=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Me=!1,sy(e,t,n);Me=(e.flags&131072)!==0}else Me=!1,W&&(t.flags&1048576)!==0&&$f(t,li,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;$o(e,t),e=t.pendingProps;var a=zr(t,Ie.current);Pr(t,n),a=kc(null,t,r,e,a,n);var o=xc();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ue(r)?(o=!0,oi(t)):o=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,hc(t),a.updater=Ii,t.stateNode=a,a._reactInternals=t,zs(t,r,e,n),t=Ts(null,t,r,!0,o,n)):(t.tag=0,W&&o&&cc(t),Ee(null,t,a,n),t=t.child),t;case 16:r=t.elementType;e:{switch($o(e,t),e=t.pendingProps,a=r._init,r=a(r._payload),t.type=r,a=t.tag=Cy(r),e=pt(r,e),a){case 0:t=Ms(null,t,r,e,n);break e;case 1:t=Td(null,t,r,e,n);break e;case 11:t=Rd(null,t,r,e,n);break e;case 14:t=Md(null,t,r,pt(r.type,e),n);break e}throw Error(_(306,r,""))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),Ms(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),Td(e,t,r,a,n);case 3:e:{if(Sp(t),e===null)throw Error(_(387));r=t.pendingProps,o=t.memoizedState,a=o.element,Yf(e,t),ui(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){a=Ur(Error(_(423)),t),t=Ud(e,t,r,n,a);break e}else if(r!==a){a=Ur(Error(_(424)),t),t=Ud(e,t,r,n,a);break e}else for(qe=hn(t.stateNode.containerInfo.firstChild),Ge=t,W=!0,gt=null,n=Kf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Rr(),r===a){t=Ht(e,t,n);break e}Ee(e,t,r,n)}t=t.child}return t;case 5:return Xf(t),e===null&&Ps(t),r=t.type,a=t.pendingProps,o=e!==null?e.memoizedProps:null,i=a.children,Ss(r,a)?i=null:o!==null&&Ss(r,o)&&(t.flags|=32),Cp(e,t),Ee(e,t,i,n),t.child;case 6:return e===null&&Ps(t),null;case 13:return _p(e,t,n);case 4:return yc(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Mr(t,null,r,n):Ee(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),Rd(e,t,r,a,n);case 7:return Ee(e,t,t.pendingProps,n),t.child;case 8:return Ee(e,t,t.pendingProps.children,n),t.child;case 12:return Ee(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,a=t.pendingProps,o=t.memoizedProps,i=a.value,G(si,r._currentValue),r._currentValue=i,o!==null)if(vt(o.value,i)){if(o.children===a.children&&!Te.current){t=Ht(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var l=o.dependencies;if(l!==null){i=o.child;for(var s=l.firstContext;s!==null;){if(s.context===r){if(o.tag===1){s=Gt(-1,n&-n),s.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?s.next=s:(s.next=f.next,f.next=s),c.pending=s}}o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),Es(o.return,n,t),l.lanes|=n;break}s=s.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(_(341));i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),Es(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}Ee(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,r=t.pendingProps.children,Pr(t,n),a=ot(a),r=r(a),t.flags|=1,Ee(e,t,r,n),t.child;case 14:return r=t.type,a=pt(r,t.pendingProps),a=pt(r.type,a),Md(e,t,r,a,n);case 15:return kp(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:pt(r,a),$o(e,t),t.tag=1,Ue(r)?(e=!0,oi(t)):e=!1,Pr(t,n),vp(t,r,a),zs(t,r,a,n),Ts(null,t,r,!0,e,n);case 19:return Ip(e,t,n);case 22:return xp(e,t,n)}throw Error(_(156,t.tag))};function qp(e,t){return gf(e,t)}function xy(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function rt(e,t,n,r){return new xy(e,t,n,r)}function zc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Cy(e){if(typeof e=="function")return zc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ys)return 11;if(e===Xs)return 14}return 2}function wn(e,t){var n=e.alternate;return n===null?(n=rt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Qo(e,t,n,r,a,o){var i=2;if(r=e,typeof e=="function")zc(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case mr:return On(n.children,a,o,t);case Zs:i=8,a|=8;break;case ns:return e=rt(12,n,t,a|2),e.elementType=ns,e.lanes=o,e;case rs:return e=rt(13,n,t,a),e.elementType=rs,e.lanes=o,e;case as:return e=rt(19,n,t,a),e.elementType=as,e.lanes=o,e;case Yd:return Pi(n,a,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Kd:i=10;break e;case Zd:i=9;break e;case Ys:i=11;break e;case Xs:i=14;break e;case ln:i=16,r=null;break e}throw Error(_(130,e==null?e:typeof e,""))}return t=rt(i,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function On(e,t,n,r){return e=rt(7,e,r,t),e.lanes=n,e}function Pi(e,t,n,r){return e=rt(22,e,r,t),e.elementType=Yd,e.lanes=n,e.stateNode={isHidden:!1},e}function Jl(e,t,n){return e=rt(6,e,null,t),e.lanes=n,e}function es(e,t,n){return t=rt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Sy(e,t,n,r,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Al(0),this.expirationTimes=Al(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Al(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Rc(e,t,n,r,a,o,i,l,s){return e=new Sy(e,t,n,l,s),t===1?(t=1,o===!0&&(t|=8)):t=0,o=rt(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},hc(o),e}function _y(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:pr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Gp(e){if(!e)return xn;e=e._reactInternals;e:{if($n(e)!==e||e.tag!==1)throw Error(_(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ue(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(_(171))}if(e.tag===1){var n=e.type;if(Ue(n))return Gf(e,n,t)}return t}function Vp(e,t,n,r,a,o,i,l,s){return e=Rc(n,r,!0,e,a,o,i,l,s),e.context=Gp(null),n=e.current,r=Ne(),a=bn(n),o=Gt(r,a),o.callback=t??null,yn(n,o,a),e.current.lanes=a,Va(e,a,r),Ae(e,r),e}function Ei(e,t,n,r){var a=t.current,o=Ne(),i=bn(a);return n=Gp(n),t.context===null?t.context=n:t.pendingContext=n,t=Gt(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=yn(a,t,i),e!==null&&(yt(e,a,i,o),qo(e,a,i)),i}function vi(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Wd(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Mc(e,t){Wd(e,t),(e=e.alternate)&&Wd(e,t)}function Iy(){return null}var $p=typeof reportError=="function"?reportError:function(e){console.error(e)};function Tc(e){this._internalRoot=e}Ni.prototype.render=Tc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(_(409));Ei(e,t,null,null)};Ni.prototype.unmount=Tc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Gn(function(){Ei(null,e,null,null)}),t[$t]=null}};function Ni(e){this._internalRoot=e}Ni.prototype.unstable_scheduleHydration=function(e){if(e){var t=xf();e={blockedOn:null,target:e,priority:t};for(var n=0;n<cn.length&&t!==0&&t<cn[n].priority;n++);cn.splice(n,0,e),n===0&&Sf(e)}};function Uc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function zi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Hd(){}function Ly(e,t,n,r,a){if(a){if(typeof r=="function"){var o=r;r=function(){var c=vi(i);o.call(c)}}var i=Vp(t,r,e,0,null,!1,!1,"",Hd);return e._reactRootContainer=i,e[$t]=i.current,Ta(e.nodeType===8?e.parentNode:e),Gn(),i}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var l=r;r=function(){var c=vi(s);l.call(c)}}var s=Rc(e,0,!1,null,null,!1,!1,"",Hd);return e._reactRootContainer=s,e[$t]=s.current,Ta(e.nodeType===8?e.parentNode:e),Gn(function(){Ei(t,s,n,r)}),s}function Ri(e,t,n,r,a){var o=n._reactRootContainer;if(o){var i=o;if(typeof a=="function"){var l=a;a=function(){var s=vi(i);l.call(s)}}Ei(t,i,e,a)}else i=Ly(n,t,e,a,r);return vi(i)}wf=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=ha(t.pendingLanes);n!==0&&(tc(t,n|1),Ae(t,J()),(T&6)===0&&(Ar=J()+500,_n()))}break;case 13:Gn(function(){var r=Wt(e,1);if(r!==null){var a=Ne();yt(r,e,1,a)}}),Mc(e,1)}};nc=function(e){if(e.tag===13){var t=Wt(e,134217728);if(t!==null){var n=Ne();yt(t,e,134217728,n)}Mc(e,134217728)}};kf=function(e){if(e.tag===13){var t=bn(e),n=Wt(e,t);if(n!==null){var r=Ne();yt(n,e,t,r)}Mc(e,t)}};xf=function(){return O};Cf=function(e,t){var n=O;try{return O=e,t()}finally{O=n}};ms=function(e,t,n){switch(t){case"input":if(ls(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=Ci(r);if(!a)throw Error(_(90));Jd(r),ls(r,a)}}}break;case"textarea":tf(e,n);break;case"select":t=n.value,t!=null&&_r(e,!!n.multiple,t,!1)}};cf=Pc;uf=Gn;var Dy={usingClientEntryPoint:!1,Events:[Wa,vr,Ci,lf,sf,Pc]},fa={findFiberByHostInstance:Mn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Py={bundleType:fa.bundleType,version:fa.version,rendererPackageName:fa.rendererPackageName,rendererConfig:fa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Qt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=pf(e),e===null?null:e.stateNode},findFiberByHostInstance:fa.findFiberByHostInstance||Iy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(pa=__REACT_DEVTOOLS_GLOBAL_HOOK__,!pa.isDisabled&&pa.supportsFiber))try{bi=pa.inject(Py),Et=pa}catch{}var pa;We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Dy;We.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Uc(t))throw Error(_(200));return _y(e,t,null,n)};We.createRoot=function(e,t){if(!Uc(e))throw Error(_(299));var n=!1,r="",a=$p;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Rc(e,1,!1,null,null,n,!1,r,a),e[$t]=t.current,Ta(e.nodeType===8?e.parentNode:e),new Tc(t)};We.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(_(188)):(e=Object.keys(e).join(","),Error(_(268,e)));return e=pf(t),e=e===null?null:e.stateNode,e};We.flushSync=function(e){return Gn(e)};We.hydrate=function(e,t,n){if(!zi(t))throw Error(_(200));return Ri(null,e,t,!0,n)};We.hydrateRoot=function(e,t,n){if(!Uc(e))throw Error(_(405));var r=n!=null&&n.hydratedSources||null,a=!1,o="",i=$p;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Vp(t,null,e,1,n??null,a,!1,o,i),e[$t]=t.current,Ta(e),r)for(e=0;e<r.length;e++)n=r[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new Ni(t)};We.render=function(e,t,n){if(!zi(t))throw Error(_(200));return Ri(null,e,t,!1,n)};We.unmountComponentAtNode=function(e){if(!zi(e))throw Error(_(40));return e._reactRootContainer?(Gn(function(){Ri(null,null,e,!1,function(){e._reactRootContainer=null,e[$t]=null})}),!0):!1};We.unstable_batchedUpdates=Pc;We.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!zi(n))throw Error(_(200));if(e==null||e._reactInternals===void 0)throw Error(_(38));return Ri(e,t,n,!1,r)};We.version="18.3.1-next-f1338f8080-20240426"});var Ac=Ot((yb,Qp)=>{"use strict";function Hp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Hp)}catch(e){console.error(e)}}Hp(),Qp.exports=Wp()});var Zp=Ot(Oc=>{"use strict";var Kp=Ac();Oc.createRoot=Kp.createRoot,Oc.hydrateRoot=Kp.hydrateRoot;var vb});var lg=Ot(ol=>{"use strict";var U1=de(),A1=Symbol.for("react.element"),O1=Symbol.for("react.fragment"),j1=Object.prototype.hasOwnProperty,B1=U1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,F1={key:!0,ref:!0,__self:!0,__source:!0};function ig(e,t,n){var r,a={},o=null,i=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)j1.call(t,r)&&!F1.hasOwnProperty(r)&&(a[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)a[r]===void 0&&(a[r]=t[r]);return{$$typeof:A1,type:e,key:o,ref:i,props:a,_owner:B1.current}}ol.Fragment=O1;ol.jsx=ig;ol.jsxs=ig});var R=Ot((o5,sg)=>{"use strict";sg.exports=lg()});var Zg=P(Zp(),1);var ct=P(de(),1);var w=P(de()),Yn=P(Ac());var ee=P(de());function Xp(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return(0,ee.useMemo)(()=>r=>{t.forEach(a=>a(r))},t)}var Qa=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Wn(e){let t=Object.prototype.toString.call(e);return t==="[object Window]"||t==="[object global]"}function Mi(e){return"nodeType"in e}function Le(e){var t,n;return e?Wn(e)?e:Mi(e)&&(t=(n=e.ownerDocument)==null?void 0:n.defaultView)!=null?t:window:window}function Ti(e){let{Document:t}=Le(e);return e instanceof t}function Br(e){return Wn(e)?!1:e instanceof Le(e).HTMLElement}function Bc(e){return e instanceof Le(e).SVGElement}function Hn(e){return e?Wn(e)?e.document:Mi(e)?Ti(e)?e:Br(e)||Bc(e)?e.ownerDocument:document:document:document}var Qe=Qa?ee.useLayoutEffect:ee.useEffect;function Ka(e){let t=(0,ee.useRef)(e);return Qe(()=>{t.current=e}),(0,ee.useCallback)(function(){for(var n=arguments.length,r=new Array(n),a=0;a<n;a++)r[a]=arguments[a];return t.current==null?void 0:t.current(...r)},[])}function Jp(){let e=(0,ee.useRef)(null),t=(0,ee.useCallback)((r,a)=>{e.current=setInterval(r,a)},[]),n=(0,ee.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[]);return[t,n]}function Fr(e,t){t===void 0&&(t=[e]);let n=(0,ee.useRef)(e);return Qe(()=>{n.current!==e&&(n.current=e)},t),n}function qr(e,t){let n=(0,ee.useRef)();return(0,ee.useMemo)(()=>{let r=e(n.current);return n.current=r,r},[...t])}function Za(e){let t=Ka(e),n=(0,ee.useRef)(null),r=(0,ee.useCallback)(a=>{a!==n.current&&t?.(a,n.current),n.current=a},[]);return[n,r]}function Ya(e){let t=(0,ee.useRef)();return(0,ee.useEffect)(()=>{t.current=e},[e]),t.current}var jc={};function Qn(e,t){return(0,ee.useMemo)(()=>{if(t)return t;let n=jc[e]==null?0:jc[e]+1;return jc[e]=n,e+"-"+n},[e,t])}function em(e){return function(t){for(var n=arguments.length,r=new Array(n>1?n-1:0),a=1;a<n;a++)r[a-1]=arguments[a];return r.reduce((o,i)=>{let l=Object.entries(i);for(let[s,c]of l){let f=o[s];f!=null&&(o[s]=f+e*c)}return o},{...t})}}var Kn=em(1),Gr=em(-1);function Ey(e){return"clientX"in e&&"clientY"in e}function Vr(e){if(!e)return!1;let{KeyboardEvent:t}=Le(e.target);return t&&e instanceof t}function Ny(e){if(!e)return!1;let{TouchEvent:t}=Le(e.target);return t&&e instanceof t}function Xa(e){if(Ny(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:n}=e.touches[0];return{x:t,y:n}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:n}=e.changedTouches[0];return{x:t,y:n}}}return Ey(e)?{x:e.clientX,y:e.clientY}:null}var He=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:n}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(n?Math.round(n):0)+"px, 0)"}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:n}=e;return"scaleX("+t+") scaleY("+n+")"}},Transform:{toString(e){if(e)return[He.Translate.toString(e),He.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:n,easing:r}=e;return t+" "+n+"ms "+r}}}),Yp="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function tm(e){return e.matches(Yp)?e:e.querySelector(Yp)}var Zn=P(de()),zy={display:"none"};function nm(e){let{id:t,value:n}=e;return Zn.default.createElement("div",{id:t,style:zy},n)}function rm(e){let{id:t,announcement:n,ariaLiveType:r="assertive"}=e,a={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return Zn.default.createElement("div",{id:t,style:a,role:"status","aria-live":r,"aria-atomic":!0},n)}function am(){let[e,t]=(0,Zn.useState)("");return{announce:(0,Zn.useCallback)(r=>{r!=null&&t(r)},[]),announcement:e}}var hm=(0,w.createContext)(null);function Ry(e){let t=(0,w.useContext)(hm);(0,w.useEffect)(()=>{if(!t)throw new Error("useDndMonitor must be used within a children of <DndContext>");return t(e)},[e,t])}function My(){let[e]=(0,w.useState)(()=>new Set),t=(0,w.useCallback)(r=>(e.add(r),()=>e.delete(r)),[e]);return[(0,w.useCallback)(r=>{let{type:a,event:o}=r;e.forEach(i=>{var l;return(l=i[a])==null?void 0:l.call(i,o)})},[e]),t]}var Ty={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},Uy={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was moved over droppable area "+n.id+".":"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:n}=e;return n?"Draggable item "+t.id+" was dropped over droppable area "+n.id:"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function Ay(e){let{announcements:t=Uy,container:n,hiddenTextDescribedById:r,screenReaderInstructions:a=Ty}=e,{announce:o,announcement:i}=am(),l=Qn("DndLiveRegion"),[s,c]=(0,w.useState)(!1);if((0,w.useEffect)(()=>{c(!0)},[]),Ry((0,w.useMemo)(()=>({onDragStart(p){let{active:g}=p;o(t.onDragStart({active:g}))},onDragMove(p){let{active:g,over:h}=p;t.onDragMove&&o(t.onDragMove({active:g,over:h}))},onDragOver(p){let{active:g,over:h}=p;o(t.onDragOver({active:g,over:h}))},onDragEnd(p){let{active:g,over:h}=p;o(t.onDragEnd({active:g,over:h}))},onDragCancel(p){let{active:g,over:h}=p;o(t.onDragCancel({active:g,over:h}))}}),[o,t])),!s)return null;let f=w.default.createElement(w.default.Fragment,null,w.default.createElement(nm,{id:r,value:a.draggable}),w.default.createElement(rm,{id:l,announcement:i}));return n?(0,Yn.createPortal)(f,n):f}var ce;(function(e){e.DragStart="dragStart",e.DragMove="dragMove",e.DragEnd="dragEnd",e.DragCancel="dragCancel",e.DragOver="dragOver",e.RegisterDroppable="registerDroppable",e.SetDroppableDisabled="setDroppableDisabled",e.UnregisterDroppable="unregisterDroppable"})(ce||(ce={}));function Ai(){}var bt=Object.freeze({x:0,y:0});function Oy(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function jy(e,t){let n=Xa(e);if(!n)return"0 0";let r={x:(n.x-t.left)/t.width*100,y:(n.y-t.top)/t.height*100};return r.x+"% "+r.y+"%"}function By(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return n-r}function Fy(e,t){let{data:{value:n}}=e,{data:{value:r}}=t;return r-n}function qy(e){let{left:t,top:n,height:r,width:a}=e;return[{x:t,y:n},{x:t+a,y:n},{x:t,y:n+r},{x:t+a,y:n+r}]}function ym(e,t){if(!e||e.length===0)return null;let[n]=e;return t?n[t]:n}function Gy(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),a=Math.min(t.left+t.width,e.left+e.width),o=Math.min(t.top+t.height,e.top+e.height),i=a-r,l=o-n;if(r<a&&n<o){let s=t.width*t.height,c=e.width*e.height,f=i*l,p=f/(s+c-f);return Number(p.toFixed(4))}return 0}var Vy=e=>{let{collisionRect:t,droppableRects:n,droppableContainers:r}=e,a=[];for(let o of r){let{id:i}=o,l=n.get(i);if(l){let s=Gy(l,t);s>0&&a.push({id:i,data:{droppableContainer:o,value:s}})}}return a.sort(Fy)};function $y(e,t){let{top:n,left:r,bottom:a,right:o}=t;return n<=e.y&&e.y<=a&&r<=e.x&&e.x<=o}var vm=e=>{let{droppableContainers:t,droppableRects:n,pointerCoordinates:r}=e;if(!r)return[];let a=[];for(let o of t){let{id:i}=o,l=n.get(i);if(l&&$y(r,l)){let c=qy(l).reduce((p,g)=>p+Oy(r,g),0),f=Number((c/4).toFixed(4));a.push({id:i,data:{droppableContainer:o,value:f}})}}return a.sort(By)};function Wy(e,t,n){return{...e,scaleX:t&&n?t.width/n.width:1,scaleY:t&&n?t.height/n.height:1}}function bm(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:bt}function Hy(e){return function(n){for(var r=arguments.length,a=new Array(r>1?r-1:0),o=1;o<r;o++)a[o-1]=arguments[o];return a.reduce((i,l)=>({...i,top:i.top+e*l.y,bottom:i.bottom+e*l.y,left:i.left+e*l.x,right:i.right+e*l.x}),{...n})}}var Qy=Hy(1);function wm(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function Ky(e,t,n){let r=wm(t);if(!r)return e;let{scaleX:a,scaleY:o,x:i,y:l}=r,s=e.left-i-(1-a)*parseFloat(n),c=e.top-l-(1-o)*parseFloat(n.slice(n.indexOf(" ")+1)),f=a?e.width/a:e.width,p=o?e.height/o:e.height;return{width:f,height:p,top:c,right:s+f,bottom:c+p,left:s}}var Zy={ignoreTransform:!1};function er(e,t){t===void 0&&(t=Zy);let n=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:c,transformOrigin:f}=Le(e).getComputedStyle(e);c&&(n=Ky(n,c,f))}let{top:r,left:a,width:o,height:i,bottom:l,right:s}=n;return{top:r,left:a,width:o,height:i,bottom:l,right:s}}function om(e){return er(e,{ignoreTransform:!0})}function Yy(e){let t=e.innerWidth,n=e.innerHeight;return{top:0,left:0,right:t,bottom:n,width:t,height:n}}function Xy(e,t){return t===void 0&&(t=Le(e).getComputedStyle(e)),t.position==="fixed"}function Jy(e,t){t===void 0&&(t=Le(e).getComputedStyle(e));let n=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(a=>{let o=t[a];return typeof o=="string"?n.test(o):!1})}function Fi(e,t){let n=[];function r(a){if(t!=null&&n.length>=t||!a)return n;if(Ti(a)&&a.scrollingElement!=null&&!n.includes(a.scrollingElement))return n.push(a.scrollingElement),n;if(!Br(a)||Bc(a)||n.includes(a))return n;let o=Le(e).getComputedStyle(a);return a!==e&&Jy(a,o)&&n.push(a),Xy(a,o)?n:r(a.parentNode)}return e?r(e):n}function km(e){let[t]=Fi(e,1);return t??null}function Fc(e){return!Qa||!e?null:Wn(e)?e:Mi(e)?Ti(e)||e===Hn(e).scrollingElement?window:Br(e)?e:null:null}function xm(e){return Wn(e)?e.scrollX:e.scrollLeft}function Cm(e){return Wn(e)?e.scrollY:e.scrollTop}function Vc(e){return{x:xm(e),y:Cm(e)}}var me;(function(e){e[e.Forward=1]="Forward",e[e.Backward=-1]="Backward"})(me||(me={}));function Sm(e){return!Qa||!e?!1:e===document.scrollingElement}function _m(e){let t={x:0,y:0},n=Sm(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},r={x:e.scrollWidth-n.width,y:e.scrollHeight-n.height},a=e.scrollTop<=t.y,o=e.scrollLeft<=t.x,i=e.scrollTop>=r.y,l=e.scrollLeft>=r.x;return{isTop:a,isLeft:o,isBottom:i,isRight:l,maxScroll:r,minScroll:t}}var ev={x:.2,y:.2};function tv(e,t,n,r,a){let{top:o,left:i,right:l,bottom:s}=n;r===void 0&&(r=10),a===void 0&&(a=ev);let{isTop:c,isBottom:f,isLeft:p,isRight:g}=_m(e),h={x:0,y:0},v={x:0,y:0},y={height:t.height*a.y,width:t.width*a.x};return!c&&o<=t.top+y.height?(h.y=me.Backward,v.y=r*Math.abs((t.top+y.height-o)/y.height)):!f&&s>=t.bottom-y.height&&(h.y=me.Forward,v.y=r*Math.abs((t.bottom-y.height-s)/y.height)),!g&&l>=t.right-y.width?(h.x=me.Forward,v.x=r*Math.abs((t.right-y.width-l)/y.width)):!p&&i<=t.left+y.width&&(h.x=me.Backward,v.x=r*Math.abs((t.left+y.width-i)/y.width)),{direction:h,speed:v}}function nv(e){if(e===document.scrollingElement){let{innerWidth:o,innerHeight:i}=window;return{top:0,left:0,right:o,bottom:i,width:o,height:i}}let{top:t,left:n,right:r,bottom:a}=e.getBoundingClientRect();return{top:t,left:n,right:r,bottom:a,width:e.clientWidth,height:e.clientHeight}}function Im(e){return e.reduce((t,n)=>Kn(t,Vc(n)),bt)}function rv(e){return e.reduce((t,n)=>t+xm(n),0)}function av(e){return e.reduce((t,n)=>t+Cm(n),0)}function Lm(e,t){if(t===void 0&&(t=er),!e)return;let{top:n,left:r,bottom:a,right:o}=t(e);km(e)&&(a<=0||o<=0||n>=window.innerHeight||r>=window.innerWidth)&&e.scrollIntoView({block:"center",inline:"center"})}var ov=[["x",["left","right"],rv],["y",["top","bottom"],av]],eo=class{constructor(t,n){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let r=Fi(n),a=Im(r);this.rect={...t},this.width=t.width,this.height=t.height;for(let[o,i,l]of ov)for(let s of i)Object.defineProperty(this,s,{get:()=>{let c=l(r),f=a[o]-c;return this.rect[s]+f},enumerable:!0});Object.defineProperty(this,"rect",{enumerable:!1})}},Xn=class{constructor(t){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(n=>{var r;return(r=this.target)==null?void 0:r.removeEventListener(...n)})},this.target=t}add(t,n,r){var a;(a=this.target)==null||a.addEventListener(t,n,r),this.listeners.push([t,n,r])}};function iv(e){let{EventTarget:t}=Le(e);return e instanceof t?e:Hn(e)}function qc(e,t){let n=Math.abs(e.x),r=Math.abs(e.y);return typeof t=="number"?Math.sqrt(n**2+r**2)>t:"x"in t&&"y"in t?n>t.x&&r>t.y:"x"in t?n>t.x:"y"in t?r>t.y:!1}var lt;(function(e){e.Click="click",e.DragStart="dragstart",e.Keydown="keydown",e.ContextMenu="contextmenu",e.Resize="resize",e.SelectionChange="selectionchange",e.VisibilityChange="visibilitychange"})(lt||(lt={}));function im(e){e.preventDefault()}function lv(e){e.stopPropagation()}var U;(function(e){e.Space="Space",e.Down="ArrowDown",e.Right="ArrowRight",e.Left="ArrowLeft",e.Up="ArrowUp",e.Esc="Escape",e.Enter="Enter",e.Tab="Tab"})(U||(U={}));var Dm={start:[U.Space,U.Enter],cancel:[U.Esc],end:[U.Space,U.Enter,U.Tab]},sv=(e,t)=>{let{currentCoordinates:n}=t;switch(e.code){case U.Right:return{...n,x:n.x+25};case U.Left:return{...n,x:n.x-25};case U.Down:return{...n,y:n.y+25};case U.Up:return{...n,y:n.y-25}}},Oi=class{constructor(t){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=t;let{event:{target:n}}=t;this.props=t,this.listeners=new Xn(Hn(n)),this.windowListeners=new Xn(Le(n)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(lt.Resize,this.handleCancel),this.windowListeners.add(lt.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(lt.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:t,onStart:n}=this.props,r=t.node.current;r&&Lm(r),n(bt)}handleKeyDown(t){if(Vr(t)){let{active:n,context:r,options:a}=this.props,{keyboardCodes:o=Dm,coordinateGetter:i=sv,scrollBehavior:l="smooth"}=a,{code:s}=t;if(o.end.includes(s)){this.handleEnd(t);return}if(o.cancel.includes(s)){this.handleCancel(t);return}let{collisionRect:c}=r.current,f=c?{x:c.left,y:c.top}:bt;this.referenceCoordinates||(this.referenceCoordinates=f);let p=i(t,{active:n,context:r.current,currentCoordinates:f});if(p){let g=Gr(p,f),h={x:0,y:0},{scrollableAncestors:v}=r.current;for(let y of v){let S=t.code,{isTop:d,isRight:u,isLeft:m,isBottom:b,maxScroll:k,minScroll:C}=_m(y),x=nv(y),I={x:Math.min(S===U.Right?x.right-x.width/2:x.right,Math.max(S===U.Right?x.left:x.left+x.width/2,p.x)),y:Math.min(S===U.Down?x.bottom-x.height/2:x.bottom,Math.max(S===U.Down?x.top:x.top+x.height/2,p.y))},E=S===U.Right&&!u||S===U.Left&&!m,D=S===U.Down&&!b||S===U.Up&&!d;if(E&&I.x!==p.x){let N=y.scrollLeft+g.x,ge=S===U.Right&&N<=k.x||S===U.Left&&N>=C.x;if(ge&&!g.y){y.scrollTo({left:N,behavior:l});return}ge?h.x=y.scrollLeft-N:h.x=S===U.Right?y.scrollLeft-k.x:y.scrollLeft-C.x,h.x&&y.scrollBy({left:-h.x,behavior:l});break}else if(D&&I.y!==p.y){let N=y.scrollTop+g.y,ge=S===U.Down&&N<=k.y||S===U.Up&&N>=C.y;if(ge&&!g.x){y.scrollTo({top:N,behavior:l});return}ge?h.y=y.scrollTop-N:h.y=S===U.Down?y.scrollTop-k.y:y.scrollTop-C.y,h.y&&y.scrollBy({top:-h.y,behavior:l});break}}this.handleMove(t,Kn(Gr(p,this.referenceCoordinates),h))}}}handleMove(t,n){let{onMove:r}=this.props;t.preventDefault(),r(n)}handleEnd(t){let{onEnd:n}=this.props;t.preventDefault(),this.detach(),n()}handleCancel(t){let{onCancel:n}=this.props;t.preventDefault(),this.detach(),n()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};Oi.activators=[{eventName:"onKeyDown",handler:(e,t,n)=>{let{keyboardCodes:r=Dm,onActivation:a}=t,{active:o}=n,{code:i}=e.nativeEvent;if(r.start.includes(i)){let l=o.activatorNode.current;return l&&e.target!==l?!1:(e.preventDefault(),a?.({event:e.nativeEvent}),!0)}return!1}}];function lm(e){return!!(e&&"distance"in e)}function sm(e){return!!(e&&"delay"in e)}var to=class{constructor(t,n,r){var a;r===void 0&&(r=iv(t.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=t,this.events=n;let{event:o}=t,{target:i}=o;this.props=t,this.events=n,this.document=Hn(i),this.documentListeners=new Xn(this.document),this.listeners=new Xn(r),this.windowListeners=new Xn(Le(i)),this.initialCoordinates=(a=Xa(o))!=null?a:bt,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:t,props:{options:{activationConstraint:n,bypassActivationConstraint:r}}}=this;if(this.listeners.add(t.move.name,this.handleMove,{passive:!1}),this.listeners.add(t.end.name,this.handleEnd),t.cancel&&this.listeners.add(t.cancel.name,this.handleCancel),this.windowListeners.add(lt.Resize,this.handleCancel),this.windowListeners.add(lt.DragStart,im),this.windowListeners.add(lt.VisibilityChange,this.handleCancel),this.windowListeners.add(lt.ContextMenu,im),this.documentListeners.add(lt.Keydown,this.handleKeydown),n){if(r!=null&&r({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(sm(n)){this.timeoutId=setTimeout(this.handleStart,n.delay),this.handlePending(n);return}if(lm(n)){this.handlePending(n);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(t,n){let{active:r,onPending:a}=this.props;a(r,t,this.initialCoordinates,n)}handleStart(){let{initialCoordinates:t}=this,{onStart:n}=this.props;t&&(this.activated=!0,this.documentListeners.add(lt.Click,lv,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(lt.SelectionChange,this.removeTextSelection),n(t))}handleMove(t){var n;let{activated:r,initialCoordinates:a,props:o}=this,{onMove:i,options:{activationConstraint:l}}=o;if(!a)return;let s=(n=Xa(t))!=null?n:bt,c=Gr(a,s);if(!r&&l){if(lm(l)){if(l.tolerance!=null&&qc(c,l.tolerance))return this.handleCancel();if(qc(c,l.distance))return this.handleStart()}if(sm(l)&&qc(c,l.tolerance))return this.handleCancel();this.handlePending(l,c);return}t.cancelable&&t.preventDefault(),i(s)}handleEnd(){let{onAbort:t,onEnd:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleCancel(){let{onAbort:t,onCancel:n}=this.props;this.detach(),this.activated||t(this.props.active),n()}handleKeydown(t){t.code===U.Esc&&this.handleCancel()}removeTextSelection(){var t;(t=this.document.getSelection())==null||t.removeAllRanges()}},cv={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}},ji=class extends to{constructor(t){let{event:n}=t,r=Hn(n.target);super(t,cv,r)}};ji.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return!n.isPrimary||n.button!==0?!1:(r?.({event:n}),!0)}}];var uv={move:{name:"mousemove"},end:{name:"mouseup"}},$c;(function(e){e[e.RightClick=2]="RightClick"})($c||($c={}));var Wc=class extends to{constructor(t){super(t,uv,Hn(t.event.target))}};Wc.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t;return n.button===$c.RightClick?!1:(r?.({event:n}),!0)}}];var Gc={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}},Hc=class extends to{constructor(t){super(t,Gc)}static setup(){return window.addEventListener(Gc.move.name,t,{capture:!1,passive:!1}),function(){window.removeEventListener(Gc.move.name,t)};function t(){}}};Hc.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:n}=e,{onActivation:r}=t,{touches:a}=n;return a.length>1?!1:(r?.({event:n}),!0)}}];var Ja;(function(e){e[e.Pointer=0]="Pointer",e[e.DraggableRect=1]="DraggableRect"})(Ja||(Ja={}));var Bi;(function(e){e[e.TreeOrder=0]="TreeOrder",e[e.ReversedTreeOrder=1]="ReversedTreeOrder"})(Bi||(Bi={}));function dv(e){let{acceleration:t,activator:n=Ja.Pointer,canScroll:r,draggingRect:a,enabled:o,interval:i=5,order:l=Bi.TreeOrder,pointerCoordinates:s,scrollableAncestors:c,scrollableAncestorRects:f,delta:p,threshold:g}=e,h=pv({delta:p,disabled:!o}),[v,y]=Jp(),S=(0,w.useRef)({x:0,y:0}),d=(0,w.useRef)({x:0,y:0}),u=(0,w.useMemo)(()=>{switch(n){case Ja.Pointer:return s?{top:s.y,bottom:s.y,left:s.x,right:s.x}:null;case Ja.DraggableRect:return a}},[n,a,s]),m=(0,w.useRef)(null),b=(0,w.useCallback)(()=>{let C=m.current;if(!C)return;let x=S.current.x*d.current.x,I=S.current.y*d.current.y;C.scrollBy(x,I)},[]),k=(0,w.useMemo)(()=>l===Bi.TreeOrder?[...c].reverse():c,[l,c]);(0,w.useEffect)(()=>{if(!o||!c.length||!u){y();return}for(let C of k){if(r?.(C)===!1)continue;let x=c.indexOf(C),I=f[x];if(!I)continue;let{direction:E,speed:D}=tv(C,I,u,t,g);for(let N of["x","y"])h[N][E[N]]||(D[N]=0,E[N]=0);if(D.x>0||D.y>0){y(),m.current=C,v(b,i),S.current=D,d.current=E;return}}S.current={x:0,y:0},d.current={x:0,y:0},y()},[t,b,r,y,o,i,JSON.stringify(u),JSON.stringify(h),v,c,k,f,JSON.stringify(g)])}var fv={x:{[me.Backward]:!1,[me.Forward]:!1},y:{[me.Backward]:!1,[me.Forward]:!1}};function pv(e){let{delta:t,disabled:n}=e,r=Ya(t);return qr(a=>{if(n||!r||!a)return fv;let o={x:Math.sign(t.x-r.x),y:Math.sign(t.y-r.y)};return{x:{[me.Backward]:a.x[me.Backward]||o.x===-1,[me.Forward]:a.x[me.Forward]||o.x===1},y:{[me.Backward]:a.y[me.Backward]||o.y===-1,[me.Forward]:a.y[me.Forward]||o.y===1}}},[n,t,r])}function mv(e,t){let n=t!=null?e.get(t):void 0,r=n?n.node.current:null;return qr(a=>{var o;return t==null?null:(o=r??a)!=null?o:null},[r,t])}function gv(e,t){return(0,w.useMemo)(()=>e.reduce((n,r)=>{let{sensor:a}=r,o=a.activators.map(i=>({eventName:i.eventName,handler:t(i.handler,r)}));return[...n,...o]},[]),[e,t])}var no;(function(e){e[e.Always=0]="Always",e[e.BeforeDragging=1]="BeforeDragging",e[e.WhileDragging=2]="WhileDragging"})(no||(no={}));var Qc;(function(e){e.Optimized="optimized"})(Qc||(Qc={}));var cm=new Map;function hv(e,t){let{dragging:n,dependencies:r,config:a}=t,[o,i]=(0,w.useState)(null),{frequency:l,measure:s,strategy:c}=a,f=(0,w.useRef)(e),p=S(),g=Fr(p),h=(0,w.useCallback)(function(d){d===void 0&&(d=[]),!g.current&&i(u=>u===null?d:u.concat(d.filter(m=>!u.includes(m))))},[g]),v=(0,w.useRef)(null),y=qr(d=>{if(p&&!n)return cm;if(!d||d===cm||f.current!==e||o!=null){let u=new Map;for(let m of e){if(!m)continue;if(o&&o.length>0&&!o.includes(m.id)&&m.rect.current){u.set(m.id,m.rect.current);continue}let b=m.node.current,k=b?new eo(s(b),b):null;m.rect.current=k,k&&u.set(m.id,k)}return u}return d},[e,o,n,p,s]);return(0,w.useEffect)(()=>{f.current=e},[e]),(0,w.useEffect)(()=>{p||h()},[n,p]),(0,w.useEffect)(()=>{o&&o.length>0&&i(null)},[JSON.stringify(o)]),(0,w.useEffect)(()=>{p||typeof l!="number"||v.current!==null||(v.current=setTimeout(()=>{h(),v.current=null},l))},[l,p,h,...r]),{droppableRects:y,measureDroppableContainers:h,measuringScheduled:o!=null};function S(){switch(c){case no.Always:return!1;case no.BeforeDragging:return n;default:return!n}}}function Kc(e,t){return qr(n=>e?n||(typeof t=="function"?t(e):e):null,[t,e])}function yv(e,t){return Kc(e,t)}function vv(e){let{callback:t,disabled:n}=e,r=Ka(t),a=(0,w.useMemo)(()=>{if(n||typeof window>"u"||typeof window.MutationObserver>"u")return;let{MutationObserver:o}=window;return new o(r)},[r,n]);return(0,w.useEffect)(()=>()=>a?.disconnect(),[a]),a}function qi(e){let{callback:t,disabled:n}=e,r=Ka(t),a=(0,w.useMemo)(()=>{if(n||typeof window>"u"||typeof window.ResizeObserver>"u")return;let{ResizeObserver:o}=window;return new o(r)},[n]);return(0,w.useEffect)(()=>()=>a?.disconnect(),[a]),a}function bv(e){return new eo(er(e),e)}function um(e,t,n){t===void 0&&(t=bv);let[r,a]=(0,w.useState)(null);function o(){a(s=>{if(!e)return null;if(e.isConnected===!1){var c;return(c=s??n)!=null?c:null}let f=t(e);return JSON.stringify(s)===JSON.stringify(f)?s:f})}let i=vv({callback(s){if(e)for(let c of s){let{type:f,target:p}=c;if(f==="childList"&&p instanceof HTMLElement&&p.contains(e)){o();break}}}}),l=qi({callback:o});return Qe(()=>{o(),e?(l?.observe(e),i?.observe(document.body,{childList:!0,subtree:!0})):(l?.disconnect(),i?.disconnect())},[e]),r}function wv(e){let t=Kc(e);return bm(e,t)}var dm=[];function kv(e){let t=(0,w.useRef)(e),n=qr(r=>e?r&&r!==dm&&e&&t.current&&e.parentNode===t.current.parentNode?r:Fi(e):dm,[e]);return(0,w.useEffect)(()=>{t.current=e},[e]),n}function xv(e){let[t,n]=(0,w.useState)(null),r=(0,w.useRef)(e),a=(0,w.useCallback)(o=>{let i=Fc(o.target);i&&n(l=>l?(l.set(i,Vc(i)),new Map(l)):null)},[]);return(0,w.useEffect)(()=>{let o=r.current;if(e!==o){i(o);let l=e.map(s=>{let c=Fc(s);return c?(c.addEventListener("scroll",a,{passive:!0}),[c,Vc(c)]):null}).filter(s=>s!=null);n(l.length?new Map(l):null),r.current=e}return()=>{i(e),i(o)};function i(l){l.forEach(s=>{let c=Fc(s);c?.removeEventListener("scroll",a)})}},[a,e]),(0,w.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((o,i)=>Kn(o,i),bt):Im(e):bt,[e,t])}function fm(e,t){t===void 0&&(t=[]);let n=(0,w.useRef)(null);return(0,w.useEffect)(()=>{n.current=null},t),(0,w.useEffect)(()=>{let r=e!==bt;r&&!n.current&&(n.current=e),!r&&n.current&&(n.current=null)},[e]),n.current?Gr(e,n.current):bt}function Cv(e){(0,w.useEffect)(()=>{if(!Qa)return;let t=e.map(n=>{let{sensor:r}=n;return r.setup==null?void 0:r.setup()});return()=>{for(let n of t)n?.()}},e.map(t=>{let{sensor:n}=t;return n}))}function Sv(e,t){return(0,w.useMemo)(()=>e.reduce((n,r)=>{let{eventName:a,handler:o}=r;return n[a]=i=>{o(i,t)},n},{}),[e,t])}function Pm(e){return(0,w.useMemo)(()=>e?Yy(e):null,[e])}var pm=[];function _v(e,t){t===void 0&&(t=er);let[n]=e,r=Pm(n?Le(n):null),[a,o]=(0,w.useState)(pm);function i(){o(()=>e.length?e.map(s=>Sm(s)?r:new eo(t(s),s)):pm)}let l=qi({callback:i});return Qe(()=>{l?.disconnect(),i(),e.forEach(s=>l?.observe(s))},[e]),a}function Em(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return Br(t)?t:e}function Iv(e){let{measure:t}=e,[n,r]=(0,w.useState)(null),a=(0,w.useCallback)(c=>{for(let{target:f}of c)if(Br(f)){r(p=>{let g=t(f);return p?{...p,width:g.width,height:g.height}:g});break}},[t]),o=qi({callback:a}),i=(0,w.useCallback)(c=>{let f=Em(c);o?.disconnect(),f&&o?.observe(f),r(f?t(f):null)},[t,o]),[l,s]=Za(i);return(0,w.useMemo)(()=>({nodeRef:l,rect:n,setRef:s}),[n,l,s])}var Lv=[{sensor:ji,options:{}},{sensor:Oi,options:{}}],Dv={current:{}},Ui={draggable:{measure:om},droppable:{measure:om,strategy:no.WhileDragging,frequency:Qc.Optimized},dragOverlay:{measure:er}},Jn=class extends Map{get(t){var n;return t!=null&&(n=super.get(t))!=null?n:void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(t=>{let{disabled:n}=t;return!n})}getNodeFor(t){var n,r;return(n=(r=this.get(t))==null?void 0:r.node.current)!=null?n:void 0}},Pv={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new Jn,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:Ai},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:Ui,measureDroppableContainers:Ai,windowRect:null,measuringScheduled:!1},Nm={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:Ai,draggableNodes:new Map,over:null,measureDroppableContainers:Ai},ro=(0,w.createContext)(Nm),zm=(0,w.createContext)(Pv);function Ev(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new Jn}}}function Nv(e,t){switch(t.type){case ce.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case ce.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case ce.DragEnd:case ce.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case ce.RegisterDroppable:{let{element:n}=t,{id:r}=n,a=new Jn(e.droppable.containers);return a.set(r,n),{...e,droppable:{...e.droppable,containers:a}}}case ce.SetDroppableDisabled:{let{id:n,key:r,disabled:a}=t,o=e.droppable.containers.get(n);if(!o||r!==o.key)return e;let i=new Jn(e.droppable.containers);return i.set(n,{...o,disabled:a}),{...e,droppable:{...e.droppable,containers:i}}}case ce.UnregisterDroppable:{let{id:n,key:r}=t,a=e.droppable.containers.get(n);if(!a||r!==a.key)return e;let o=new Jn(e.droppable.containers);return o.delete(n),{...e,droppable:{...e.droppable,containers:o}}}default:return e}}function zv(e){let{disabled:t}=e,{active:n,activatorEvent:r,draggableNodes:a}=(0,w.useContext)(ro),o=Ya(r),i=Ya(n?.id);return(0,w.useEffect)(()=>{if(!t&&!r&&o&&i!=null){if(!Vr(o)||document.activeElement===o.target)return;let l=a.get(i);if(!l)return;let{activatorNode:s,node:c}=l;if(!s.current&&!c.current)return;requestAnimationFrame(()=>{for(let f of[s.current,c.current]){if(!f)continue;let p=tm(f);if(p){p.focus();break}}})}},[r,t,a,i,o]),null}function Rm(e,t){let{transform:n,...r}=t;return e!=null&&e.length?e.reduce((a,o)=>o({transform:a,...r}),n):n}function Rv(e){return(0,w.useMemo)(()=>({draggable:{...Ui.draggable,...e?.draggable},droppable:{...Ui.droppable,...e?.droppable},dragOverlay:{...Ui.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function Mv(e){let{activeNode:t,measure:n,initialRect:r,config:a=!0}=e,o=(0,w.useRef)(!1),{x:i,y:l}=typeof a=="boolean"?{x:a,y:a}:a;Qe(()=>{if(!i&&!l||!t){o.current=!1;return}if(o.current||!r)return;let c=t?.node.current;if(!c||c.isConnected===!1)return;let f=n(c),p=bm(f,r);if(i||(p.x=0),l||(p.y=0),o.current=!0,Math.abs(p.x)>0||Math.abs(p.y)>0){let g=km(c);g&&g.scrollBy({top:p.y,left:p.x})}},[t,i,l,r,n])}var Gi=(0,w.createContext)({...bt,scaleX:1,scaleY:1}),In;(function(e){e[e.Uninitialized=0]="Uninitialized",e[e.Initializing=1]="Initializing",e[e.Initialized=2]="Initialized"})(In||(In={}));var Mm=(0,w.memo)(function(t){var n,r,a,o;let{id:i,accessibility:l,autoScroll:s=!0,children:c,sensors:f=Lv,collisionDetection:p=Vy,measuring:g,modifiers:h,...v}=t,y=(0,w.useReducer)(Nv,void 0,Ev),[S,d]=y,[u,m]=My(),[b,k]=(0,w.useState)(In.Uninitialized),C=b===In.Initialized,{draggable:{active:x,nodes:I,translate:E},droppable:{containers:D}}=S,N=x!=null?I.get(x):null,ge=(0,w.useRef)({initial:null,translated:null}),F=(0,w.useMemo)(()=>{var ke;return x!=null?{id:x,data:(ke=N?.data)!=null?ke:Dv,rect:ge}:null},[x,N]),ue=(0,w.useRef)(null),[Mt,Pn]=(0,w.useState)(null),[he,rr]=(0,w.useState)(null),Ye=Fr(v,Object.values(v)),En=Qn("DndDescribedBy",i),H=(0,w.useMemo)(()=>D.getEnabled(),[D]),M=Rv(g),{droppableRects:ie,measureDroppableContainers:ut,measuringScheduled:Yt}=hv(H,{dragging:C,dependencies:[E.x,E.y],config:M.droppable}),Xe=mv(I,x),so=(0,w.useMemo)(()=>he?Xa(he):null,[he]),Xt=i0(),Tt=yv(Xe,M.draggable.measure);Mv({activeNode:x!=null?I.get(x):null,config:Xt.layoutShiftCompensation,initialRect:Tt,measure:M.draggable.measure});let j=um(Xe,M.draggable.measure,Tt),Yr=um(Xe?Xe.parentElement:null),Ct=(0,w.useRef)({activatorEvent:null,active:null,activeNode:Xe,collisionRect:null,collisions:null,droppableRects:ie,draggableNodes:I,draggingNode:null,draggingNodeRect:null,droppableContainers:D,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),ar=D.getNodeFor((n=Ct.current.over)==null?void 0:n.id),Ut=Iv({measure:M.dragOverlay.measure}),or=(r=Ut.nodeRef.current)!=null?r:Xe,ir=C?(a=Ut.rect)!=null?a:j:null,su=!!(Ut.nodeRef.current&&Ut.rect),cu=wv(su?null:j),hl=Pm(or?Le(or):null),Jt=kv(C?ar??Xe:null),co=_v(Jt),uo=Rm(h,{transform:{x:E.x-cu.x,y:E.y-cu.y,scaleX:1,scaleY:1},activatorEvent:he,active:F,activeNodeRect:j,containerNodeRect:Yr,draggingNodeRect:ir,over:Ct.current.over,overlayNodeRect:Ut.rect,scrollableAncestors:Jt,scrollableAncestorRects:co,windowRect:hl}),uu=so?Kn(so,E):null,du=xv(Jt),Jg=fm(du),e0=fm(du,[j]),lr=Kn(uo,Jg),sr=ir?Qy(ir,uo):null,Xr=F&&sr?p({active:F,collisionRect:sr,droppableRects:ie,droppableContainers:H,pointerCoordinates:uu}):null,fu=ym(Xr,"id"),[en,pu]=(0,w.useState)(null),t0=su?uo:Kn(uo,e0),n0=Wy(t0,(o=en?.rect)!=null?o:null,j),yl=(0,w.useRef)(null),mu=(0,w.useCallback)((ke,Oe)=>{let{sensor:je,options:tn}=Oe;if(ue.current==null)return;let Je=I.get(ue.current);if(!Je)return;let Be=ke.nativeEvent,St=new je({active:ue.current,activeNode:Je,event:Be,options:tn,context:Ct,onAbort(ye){if(!I.get(ye))return;let{onDragAbort:_t}=Ye.current,At={id:ye};_t?.(At),u({type:"onDragAbort",event:At})},onPending(ye,nn,_t,At){if(!I.get(ye))return;let{onDragPending:ea}=Ye.current,rn={id:ye,constraint:nn,initialCoordinates:_t,offset:At};ea?.(rn),u({type:"onDragPending",event:rn})},onStart(ye){let nn=ue.current;if(nn==null)return;let _t=I.get(nn);if(!_t)return;let{onDragStart:At}=Ye.current,Jr={activatorEvent:Be,active:{id:nn,data:_t.data,rect:ge}};(0,Yn.unstable_batchedUpdates)(()=>{At?.(Jr),k(In.Initializing),d({type:ce.DragStart,initialCoordinates:ye,active:nn}),u({type:"onDragStart",event:Jr}),Pn(yl.current),rr(Be)})},onMove(ye){d({type:ce.DragMove,coordinates:ye})},onEnd:cr(ce.DragEnd),onCancel:cr(ce.DragCancel)});yl.current=St;function cr(ye){return async function(){let{active:_t,collisions:At,over:Jr,scrollAdjustedTranslate:ea}=Ct.current,rn=null;if(_t&&ea){let{cancelDrop:ta}=Ye.current;rn={activatorEvent:Be,active:_t,collisions:At,delta:ea,over:Jr},ye===ce.DragEnd&&typeof ta=="function"&&await Promise.resolve(ta(rn))&&(ye=ce.DragCancel)}ue.current=null,(0,Yn.unstable_batchedUpdates)(()=>{d({type:ye}),k(In.Uninitialized),pu(null),Pn(null),rr(null),yl.current=null;let ta=ye===ce.DragEnd?"onDragEnd":"onDragCancel";if(rn){let vl=Ye.current[ta];vl?.(rn),u({type:ta,event:rn})}})}}},[I]),r0=(0,w.useCallback)((ke,Oe)=>(je,tn)=>{let Je=je.nativeEvent,Be=I.get(tn);if(ue.current!==null||!Be||Je.dndKit||Je.defaultPrevented)return;let St={active:Be};ke(je,Oe.options,St)===!0&&(Je.dndKit={capturedBy:Oe.sensor},ue.current=tn,mu(je,Oe))},[I,mu]),gu=gv(f,r0);Cv(f),Qe(()=>{j&&b===In.Initializing&&k(In.Initialized)},[j,b]),(0,w.useEffect)(()=>{let{onDragMove:ke}=Ye.current,{active:Oe,activatorEvent:je,collisions:tn,over:Je}=Ct.current;if(!Oe||!je)return;let Be={active:Oe,activatorEvent:je,collisions:tn,delta:{x:lr.x,y:lr.y},over:Je};(0,Yn.unstable_batchedUpdates)(()=>{ke?.(Be),u({type:"onDragMove",event:Be})})},[lr.x,lr.y]),(0,w.useEffect)(()=>{let{active:ke,activatorEvent:Oe,collisions:je,droppableContainers:tn,scrollAdjustedTranslate:Je}=Ct.current;if(!ke||ue.current==null||!Oe||!Je)return;let{onDragOver:Be}=Ye.current,St=tn.get(fu),cr=St&&St.rect.current?{id:St.id,rect:St.rect.current,data:St.data,disabled:St.disabled}:null,ye={active:ke,activatorEvent:Oe,collisions:je,delta:{x:Je.x,y:Je.y},over:cr};(0,Yn.unstable_batchedUpdates)(()=>{pu(cr),Be?.(ye),u({type:"onDragOver",event:ye})})},[fu]),Qe(()=>{Ct.current={activatorEvent:he,active:F,activeNode:Xe,collisionRect:sr,collisions:Xr,droppableRects:ie,draggableNodes:I,draggingNode:or,draggingNodeRect:ir,droppableContainers:D,over:en,scrollableAncestors:Jt,scrollAdjustedTranslate:lr},ge.current={initial:ir,translated:sr}},[F,Xe,Xr,sr,I,or,ir,ie,D,en,Jt,lr]),dv({...Xt,delta:E,draggingRect:sr,pointerCoordinates:uu,scrollableAncestors:Jt,scrollableAncestorRects:co});let a0=(0,w.useMemo)(()=>({active:F,activeNode:Xe,activeNodeRect:j,activatorEvent:he,collisions:Xr,containerNodeRect:Yr,dragOverlay:Ut,draggableNodes:I,droppableContainers:D,droppableRects:ie,over:en,measureDroppableContainers:ut,scrollableAncestors:Jt,scrollableAncestorRects:co,measuringConfiguration:M,measuringScheduled:Yt,windowRect:hl}),[F,Xe,j,he,Xr,Yr,Ut,I,D,ie,en,ut,Jt,co,M,Yt,hl]),o0=(0,w.useMemo)(()=>({activatorEvent:he,activators:gu,active:F,activeNodeRect:j,ariaDescribedById:{draggable:En},dispatch:d,draggableNodes:I,over:en,measureDroppableContainers:ut}),[he,gu,F,j,d,En,I,en,ut]);return w.default.createElement(hm.Provider,{value:m},w.default.createElement(ro.Provider,{value:o0},w.default.createElement(zm.Provider,{value:a0},w.default.createElement(Gi.Provider,{value:n0},c)),w.default.createElement(zv,{disabled:l?.restoreFocus===!1})),w.default.createElement(Ay,{...l,hiddenTextDescribedById:En}));function i0(){let ke=Mt?.autoScrollEnabled===!1,Oe=typeof s=="object"?s.enabled===!1:s===!1,je=C&&!ke&&!Oe;return typeof s=="object"?{...s,enabled:je}:{enabled:je}}}),Tv=(0,w.createContext)(null),mm="button",Uv="Draggable";function Tm(e){let{id:t,data:n,disabled:r=!1,attributes:a}=e,o=Qn(Uv),{activators:i,activatorEvent:l,active:s,activeNodeRect:c,ariaDescribedById:f,draggableNodes:p,over:g}=(0,w.useContext)(ro),{role:h=mm,roleDescription:v="draggable",tabIndex:y=0}=a??{},S=s?.id===t,d=(0,w.useContext)(S?Gi:Tv),[u,m]=Za(),[b,k]=Za(),C=Sv(i,t),x=Fr(n);Qe(()=>(p.set(t,{id:t,key:o,node:u,activatorNode:b,data:x}),()=>{let E=p.get(t);E&&E.key===o&&p.delete(t)}),[p,t]);let I=(0,w.useMemo)(()=>({role:h,tabIndex:y,"aria-disabled":r,"aria-pressed":S&&h===mm?!0:void 0,"aria-roledescription":v,"aria-describedby":f.draggable}),[r,h,y,S,v,f.draggable]);return{active:s,activatorEvent:l,activeNodeRect:c,attributes:I,isDragging:S,listeners:r?void 0:C,node:u,over:g,setNodeRef:m,setActivatorNodeRef:k,transform:d}}function tr(){return(0,w.useContext)(zm)}var Av="Droppable",Ov={timeout:25};function ao(e){let{data:t,disabled:n=!1,id:r,resizeObserverConfig:a}=e,o=Qn(Av),{active:i,dispatch:l,over:s,measureDroppableContainers:c}=(0,w.useContext)(ro),f=(0,w.useRef)({disabled:n}),p=(0,w.useRef)(!1),g=(0,w.useRef)(null),h=(0,w.useRef)(null),{disabled:v,updateMeasurementsFor:y,timeout:S}={...Ov,...a},d=Fr(y??r),u=(0,w.useCallback)(()=>{if(!p.current){p.current=!0;return}h.current!=null&&clearTimeout(h.current),h.current=setTimeout(()=>{c(Array.isArray(d.current)?d.current:[d.current]),h.current=null},S)},[S]),m=qi({callback:u,disabled:v||!i}),b=(0,w.useCallback)((I,E)=>{m&&(E&&(m.unobserve(E),p.current=!1),I&&m.observe(I))},[m]),[k,C]=Za(b),x=Fr(t);return(0,w.useEffect)(()=>{!m||!k.current||(m.disconnect(),p.current=!1,m.observe(k.current))},[k,m]),(0,w.useEffect)(()=>(l({type:ce.RegisterDroppable,element:{id:r,key:o,disabled:n,node:k,rect:g,data:x}}),()=>l({type:ce.UnregisterDroppable,key:o,id:r})),[r]),(0,w.useEffect)(()=>{n!==f.current.disabled&&(l({type:ce.SetDroppableDisabled,id:r,key:o,disabled:n}),f.current.disabled=n)},[r,o,n,l]),{active:i,rect:g,isOver:s?.id===r,node:k,over:s,setNodeRef:C}}function jv(e){let{animation:t,children:n}=e,[r,a]=(0,w.useState)(null),[o,i]=(0,w.useState)(null),l=Ya(n);return!n&&!r&&l&&a(l),Qe(()=>{if(!o)return;let s=r?.key,c=r?.props.id;if(s==null||c==null){a(null);return}Promise.resolve(t(c,o)).then(()=>{a(null)})},[t,r,o]),w.default.createElement(w.default.Fragment,null,n,r?(0,w.cloneElement)(r,{ref:i}):null)}var Bv={x:0,y:0,scaleX:1,scaleY:1};function Fv(e){let{children:t}=e;return w.default.createElement(ro.Provider,{value:Nm},w.default.createElement(Gi.Provider,{value:Bv},t))}var qv={position:"fixed",touchAction:"none"},Gv=e=>Vr(e)?"transform 250ms ease":void 0,Vv=(0,w.forwardRef)((e,t)=>{let{as:n,activatorEvent:r,adjustScale:a,children:o,className:i,rect:l,style:s,transform:c,transition:f=Gv}=e;if(!l)return null;let p=a?c:{...c,scaleX:1,scaleY:1},g={...qv,width:l.width,height:l.height,top:l.top,left:l.left,transform:He.Transform.toString(p),transformOrigin:a&&r?jy(r,l):void 0,transition:typeof f=="function"?f(r):f,...s};return w.default.createElement(n,{className:i,style:g,ref:t},o)}),$v=e=>t=>{let{active:n,dragOverlay:r}=t,a={},{styles:o,className:i}=e;if(o!=null&&o.active)for(let[l,s]of Object.entries(o.active))s!==void 0&&(a[l]=n.node.style.getPropertyValue(l),n.node.style.setProperty(l,s));if(o!=null&&o.dragOverlay)for(let[l,s]of Object.entries(o.dragOverlay))s!==void 0&&r.node.style.setProperty(l,s);return i!=null&&i.active&&n.node.classList.add(i.active),i!=null&&i.dragOverlay&&r.node.classList.add(i.dragOverlay),function(){for(let[s,c]of Object.entries(a))n.node.style.setProperty(s,c);i!=null&&i.active&&n.node.classList.remove(i.active)}},Wv=e=>{let{transform:{initial:t,final:n}}=e;return[{transform:He.Transform.toString(t)},{transform:He.Transform.toString(n)}]},Hv={duration:250,easing:"ease",keyframes:Wv,sideEffects:$v({styles:{active:{opacity:"0"}}})};function Qv(e){let{config:t,draggableNodes:n,droppableContainers:r,measuringConfiguration:a}=e;return Ka((o,i)=>{if(t===null)return;let l=n.get(o);if(!l)return;let s=l.node.current;if(!s)return;let c=Em(i);if(!c)return;let{transform:f}=Le(i).getComputedStyle(i),p=wm(f);if(!p)return;let g=typeof t=="function"?t:Kv(t);return Lm(s,a.draggable.measure),g({active:{id:o,data:l.data,node:s,rect:a.draggable.measure(s)},draggableNodes:n,dragOverlay:{node:i,rect:a.dragOverlay.measure(c)},droppableContainers:r,measuringConfiguration:a,transform:p})})}function Kv(e){let{duration:t,easing:n,sideEffects:r,keyframes:a}={...Hv,...e};return o=>{let{active:i,dragOverlay:l,transform:s,...c}=o;if(!t)return;let f={x:l.rect.left-i.rect.left,y:l.rect.top-i.rect.top},p={scaleX:s.scaleX!==1?i.rect.width*s.scaleX/l.rect.width:1,scaleY:s.scaleY!==1?i.rect.height*s.scaleY/l.rect.height:1},g={x:s.x-f.x,y:s.y-f.y,...p},h=a({...c,active:i,dragOverlay:l,transform:{initial:s,final:g}}),[v]=h,y=h[h.length-1];if(JSON.stringify(v)===JSON.stringify(y))return;let S=r?.({active:i,dragOverlay:l,...c}),d=l.node.animate(h,{duration:t,easing:n,fill:"forwards"});return new Promise(u=>{d.onfinish=()=>{S?.(),u()}})}}var gm=0;function Zv(e){return(0,w.useMemo)(()=>{if(e!=null)return gm++,gm},[e])}var Um=w.default.memo(e=>{let{adjustScale:t=!1,children:n,dropAnimation:r,style:a,transition:o,modifiers:i,wrapperElement:l="div",className:s,zIndex:c=999}=e,{activatorEvent:f,active:p,activeNodeRect:g,containerNodeRect:h,draggableNodes:v,droppableContainers:y,dragOverlay:S,over:d,measuringConfiguration:u,scrollableAncestors:m,scrollableAncestorRects:b,windowRect:k}=tr(),C=(0,w.useContext)(Gi),x=Zv(p?.id),I=Rm(i,{activatorEvent:f,active:p,activeNodeRect:g,containerNodeRect:h,draggingNodeRect:S.rect,over:d,overlayNodeRect:S.rect,scrollableAncestors:m,scrollableAncestorRects:b,transform:C,windowRect:k}),E=Kc(g),D=Qv({config:r,draggableNodes:v,droppableContainers:y,measuringConfiguration:u}),N=E?S.setRef:void 0;return w.default.createElement(Fv,null,w.default.createElement(jv,{animation:D},p&&x?w.default.createElement(Vv,{key:x,id:p.id,ref:N,as:l,activatorEvent:f,adjustScale:t,className:s,transition:o,rect:E,style:{zIndex:c,...a},transform:I},n):null))});var Am=P(de(),1);function Om(){let{active:e,measureDroppableContainers:t}=tr(),n=e!=null;return(0,Am.useEffect)(()=>{if(!n)return;let r=0,a=()=>{r||(r=requestAnimationFrame(()=>{r=0,t([])}))};return window.addEventListener("scroll",a,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",a,{capture:!0}),r&&cancelAnimationFrame(r)}},[n,t]),null}var te=P(de());function Wi(e,t,n){let r=e.slice();return r.splice(n<0?r.length+n:n,0,r.splice(t,1)[0]),r}function Yv(e,t){return e.reduce((n,r,a)=>{let o=t.get(r);return o&&(n[a]=o),n},Array(e.length))}function Vi(e){return e!==null&&e>=0}function Xv(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}function Jv(e){return typeof e=="boolean"?{draggable:e,droppable:e}:e}var Hi=e=>{let{rects:t,activeIndex:n,overIndex:r,index:a}=e,o=Wi(t,r,n),i=t[a],l=o[a];return!l||!i?null:{x:l.left-i.left,y:l.top-i.top,scaleX:l.width/i.width,scaleY:l.height/i.height}};var $i={scaleX:1,scaleY:1},jm=e=>{var t;let{activeIndex:n,activeNodeRect:r,index:a,rects:o,overIndex:i}=e,l=(t=o[n])!=null?t:r;if(!l)return null;if(a===n){let c=o[i];return c?{x:0,y:n<i?c.top+c.height-(l.top+l.height):c.top-l.top,...$i}:null}let s=e1(o,a,n);return a>n&&a<=i?{x:0,y:-l.height-s,...$i}:a<n&&a>=i?{x:0,y:l.height+s,...$i}:{x:0,y:0,...$i}};function e1(e,t,n){let r=e[t],a=e[t-1],o=e[t+1];return r?n<t?a?r.top-(a.top+a.height):o?o.top-(r.top+r.height):0:o?o.top-(r.top+r.height):a?r.top-(a.top+a.height):0:0}var Bm="Sortable",Fm=te.default.createContext({activeIndex:-1,containerId:Bm,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:Hi,disabled:{draggable:!1,droppable:!1}});function qm(e){let{children:t,id:n,items:r,strategy:a=Hi,disabled:o=!1}=e,{active:i,dragOverlay:l,droppableRects:s,over:c,measureDroppableContainers:f}=tr(),p=Qn(Bm,n),g=l.rect!==null,h=(0,te.useMemo)(()=>r.map(C=>typeof C=="object"&&"id"in C?C.id:C),[r]),v=i!=null,y=i?h.indexOf(i.id):-1,S=c?h.indexOf(c.id):-1,d=(0,te.useRef)(h),u=!Xv(h,d.current),m=S!==-1&&y===-1||u,b=Jv(o);Qe(()=>{u&&v&&f(h)},[u,h,v,f]),(0,te.useEffect)(()=>{d.current=h},[h]);let k=(0,te.useMemo)(()=>({activeIndex:y,containerId:p,disabled:b,disableTransforms:m,items:h,overIndex:S,useDragOverlay:g,sortedRects:Yv(h,s),strategy:a}),[y,p,b.draggable,b.droppable,m,h,S,s,g,a]);return te.default.createElement(Fm.Provider,{value:k},t)}var t1=e=>{let{id:t,items:n,activeIndex:r,overIndex:a}=e;return Wi(n,r,a).indexOf(t)},n1=e=>{let{containerId:t,isSorting:n,wasDragging:r,index:a,items:o,newIndex:i,previousItems:l,previousContainerId:s,transition:c}=e;return!c||!r||l!==o&&a===i?!1:n?!0:i!==a&&t===s},r1={duration:200,easing:"ease"},Gm="transform",a1=He.Transition.toString({property:Gm,duration:0,easing:"linear"}),o1={roleDescription:"sortable"};function i1(e){let{disabled:t,index:n,node:r,rect:a}=e,[o,i]=(0,te.useState)(null),l=(0,te.useRef)(n);return Qe(()=>{if(!t&&n!==l.current&&r.current){let s=a.current;if(s){let c=er(r.current,{ignoreTransform:!0}),f={x:s.left-c.left,y:s.top-c.top,scaleX:s.width/c.width,scaleY:s.height/c.height};(f.x||f.y)&&i(f)}}n!==l.current&&(l.current=n)},[t,n,r,a]),(0,te.useEffect)(()=>{o&&i(null)},[o]),o}function Qi(e){let{animateLayoutChanges:t=n1,attributes:n,disabled:r,data:a,getNewIndex:o=t1,id:i,strategy:l,resizeObserverConfig:s,transition:c=r1}=e,{items:f,containerId:p,activeIndex:g,disabled:h,disableTransforms:v,sortedRects:y,overIndex:S,useDragOverlay:d,strategy:u}=(0,te.useContext)(Fm),m=l1(r,h),b=f.indexOf(i),k=(0,te.useMemo)(()=>({sortable:{containerId:p,index:b,items:f},...a}),[p,a,b,f]),C=(0,te.useMemo)(()=>f.slice(f.indexOf(i)),[f,i]),{rect:x,node:I,isOver:E,setNodeRef:D}=ao({id:i,data:k,disabled:m.droppable,resizeObserverConfig:{updateMeasurementsFor:C,...s}}),{active:N,activatorEvent:ge,activeNodeRect:F,attributes:ue,setNodeRef:Mt,listeners:Pn,isDragging:he,over:rr,setActivatorNodeRef:Ye,transform:En}=Tm({id:i,data:k,attributes:{...o1,...n},disabled:m.draggable}),H=Xp(D,Mt),M=!!N,ie=M&&!v&&Vi(g)&&Vi(S),ut=!d&&he,Yt=ut&&ie?En:null,so=ie?Yt??(l??u)({rects:y,activeNodeRect:F,activeIndex:g,overIndex:S,index:b}):null,Xt=Vi(g)&&Vi(S)?o({id:i,items:f,activeIndex:g,overIndex:S}):b,Tt=N?.id,j=(0,te.useRef)({activeId:Tt,items:f,newIndex:Xt,containerId:p}),Yr=f!==j.current.items,Ct=t({active:N,containerId:p,isDragging:he,isSorting:M,id:i,index:b,items:f,newIndex:j.current.newIndex,previousItems:j.current.items,previousContainerId:j.current.containerId,transition:c,wasDragging:j.current.activeId!=null}),ar=i1({disabled:!Ct,index:b,node:I,rect:x});return(0,te.useEffect)(()=>{M&&j.current.newIndex!==Xt&&(j.current.newIndex=Xt),p!==j.current.containerId&&(j.current.containerId=p),f!==j.current.items&&(j.current.items=f)},[M,Xt,p,f]),(0,te.useEffect)(()=>{if(Tt===j.current.activeId)return;if(Tt&&!j.current.activeId){j.current.activeId=Tt;return}let or=setTimeout(()=>{j.current.activeId=Tt},50);return()=>clearTimeout(or)},[Tt]),{active:N,activeIndex:g,attributes:ue,data:k,rect:x,index:b,newIndex:Xt,items:f,isOver:E,isSorting:M,isDragging:he,listeners:Pn,node:I,overIndex:S,over:rr,setNodeRef:H,setActivatorNodeRef:Ye,setDroppableNodeRef:D,setDraggableNodeRef:Mt,transform:ar??so,transition:Ut()};function Ut(){if(ar||Yr&&j.current.newIndex===b)return a1;if(!(ut&&!Vr(ge)||!c)&&(M||Ct))return He.Transition.toString({...c,property:Gm})}}function l1(e,t){var n,r;return typeof e=="boolean"?{draggable:e,droppable:!1}:{draggable:(n=e?.draggable)!=null?n:t.draggable,droppable:(r=e?.droppable)!=null?r:t.droppable}}var Eb=[U.Down,U.Right,U.Up,U.Left];var Ki=["comandante","comandanteParceiro","mainDeck","maybeboard"];function nr(e){return new Set(["Plains","Island","Swamp","Mountain","Forest","Wastes"]).has(e.trim())}function st(e,t){return t==="pt"?e.pageNamePt??e.name:e.name}var Yi=["Creature","Planeswalker","Instant","Sorcery","Artifact","Enchantment","Battle","Land","Other"],s1=["W","U","B","R","G"],c1={W:"White",U:"Blue",B:"Black",R:"Red",G:"Green"},Wm={Creature:"Criatura",Planeswalker:"Planeswalker",Instant:"M\xE1gica Instant\xE2nea",Sorcery:"Feiti\xE7o",Artifact:"Artefato",Enchantment:"Encantamento",Battle:"Batalha",Land:"Terreno",Other:"Outro"},Hm={Creature:"Criaturas",Planeswalker:"Planeswalkers",Instant:"M\xE1gicas Instant\xE2neas",Sorcery:"Feiti\xE7os",Artifact:"Artefatos",Enchantment:"Encantamentos",Battle:"Batalhas",Land:"Terrenos",Other:"Outros"},Xi={Colorless:"Incolor",White:"Branco",Blue:"Azul",Black:"Preto",Red:"Vermelho",Green:"Verde",Multicolor:"Multicolor"};function oo(e){if(!e)return"Other";for(let t of Yi)if(e.includes(t))return t;return"Other"}function Vm(e){if(!e||e.length===0)return"0-colorless";if(e.length>1)return"9-multi";let t=s1.indexOf(e[0]);return`1-${t===-1?9:t}`}function Ji(e){return!e||e.length===0?"Colorless":e.length>1?"Multicolor":c1[e[0]]??"Colorless"}function Qm(e){return oo(e.enrichment?.typeLine)}function Kt(e,t){return t==="color"?Ji(e.enrichment?.colorIdentity):t==="cmc"?e.enrichment?.cmc!==void 0?String(e.enrichment.cmc):"?":Qm(e)}function $m(e){return e.enrichment?.cmc??0}function u1(e,t){return Vm(e.enrichment?.colorIdentity).localeCompare(Vm(t.enrichment?.colorIdentity))}function Km(e,t,n){let r=n==="pt"?"pt-BR":void 0;return st(e,n).localeCompare(st(t,n),r)}function d1(e,t){return e.pageLowestPrice===void 0&&t.pageLowestPrice===void 0?0:e.pageLowestPrice===void 0?1:t.pageLowestPrice===void 0?-1:t.pageLowestPrice-e.pageLowestPrice}function f1(e,t){switch(e){case"name":return(n,r)=>Km(n,r,t);case"color":return u1;case"price":return d1;case"cmc":return(n,r)=>$m(n)-$m(r)}}function Zc(e,t,n,r,a){let o=c=>c.customOrder?.axis===t&&c.customOrder?.groupKey===n,i=e.filter(o).sort((c,f)=>c.customOrder.rank-f.customOrder.rank),l=f1(r,a),s=e.filter(c=>!o(c)).sort((c,f)=>l(c,f)||Km(c,f,"en"));return[...i,...s]}function p1(e,t,n){let r=new Map;for(let o of e){let i=Qm(o),l=r.get(i)??[];l.push(o),r.set(i,l)}let a=[];for(let o of Yi){let i=r.get(o);!i||i.length===0||a.push({type:o,cards:Zc(i,"type",o,t,n)})}return a}var m1=["Colorless","White","Blue","Black","Red","Green","Multicolor"];function g1(e,t,n){let r=new Map;for(let o of e){let i=Ji(o.enrichment?.colorIdentity),l=r.get(i)??[];l.push(o),r.set(i,l)}let a=[];for(let o of m1){let i=r.get(o);!i||i.length===0||a.push({type:o,cards:Zc(i,"color",o,t,n)})}return a}var Zi="unknown";function h1(e,t,n){let r=new Map;for(let l of e){let s=l.enrichment?.cmc??Zi,c=r.get(s)??[];c.push(l),r.set(s,c)}let a=[...r.keys()].filter(l=>typeof l=="number").sort((l,s)=>l-s),o=r.has(Zi)?[...a,Zi]:a,i=[];for(let l of o){let s=r.get(l);if(!s||s.length===0)continue;let c=l===Zi?"?":String(l);i.push({type:c,cards:Zc(s,"cmc",c,t,n)})}return i}function io(e,t="type",n="cmc",r="en"){return t==="color"?g1(e,n,r):t==="cmc"?h1(e,n,r):p1(e,n,r)}function Yc(e){let t={comandante:[],comandanteParceiro:[],mainDeck:[],maybeboard:[]};for(let n of e)t[n.zone].push(n);return t}var y1=new Set(Ki);function v1(e){return typeof e=="string"&&y1.has(e)}function b1(e){let t=e.over?.id;return v1(t)?t:void 0}function Zm(e,t,n,r,a,o=!1){let i=e.active.id,l=b1(e);if(l)return{kind:"move",cardId:i,toZone:l};let s=e.over?.id;if(s===void 0)return{kind:"noop"};let c=t.find(u=>u.id===i),f=t.find(u=>u.id===s);if(!c||!f||c.id===f.id)return{kind:"noop"};if(c.zone!==f.zone){let u=w1(c,f,t,n,r,a,o);return{kind:"move",cardId:i,toZone:f.zone,...u&&{place:u}}}let p=Kt(c,n),g=Kt(f,n);if(p!==g)return{kind:"noop"};let h=t.filter(u=>u.zone===c.zone),v=io(h,n,r,a).find(u=>u.type===p);if(!v)return{kind:"noop"};let y=v.cards.map(u=>u.id),S=y.indexOf(c.id),d=y.indexOf(f.id);return S===-1||d===-1?{kind:"noop"}:{kind:"reorder",groupingAxis:n,groupKey:p,orderedCardIds:Wi(y,S,d)}}function Ym(e,t,n,r=!1){if(!e||!t||e.id===t.id)return{kind:"none"};if(e.zone!==t.zone)return!Xm(t.zone)&&Kt(e,n)===Kt(t,n)?{kind:"move",toZone:t.zone,gap:{cardId:t.id,after:r}}:{kind:"move",toZone:t.zone};let a=Kt(t,n);return Kt(e,n)!==a?{kind:"blocked",zone:t.zone,groupKey:a}:{kind:"none"}}function Xm(e){return e==="comandante"||e==="comandanteParceiro"}function w1(e,t,n,r,a,o,i){if(Xm(t.zone))return;let l=Kt(t,r);if(Kt(e,r)!==l)return;let s=io(n.filter(p=>p.zone===t.zone),r,a,o).find(p=>p.type===l);if(!s)return;let c=s.cards.map(p=>p.id),f=c.indexOf(t.id);if(f!==-1)return c.splice(f+(i?1:0),0,e.id),{groupingAxis:r,groupKey:l,orderedCardIds:c}}function el(e,t,n){return!e||!t?!1:n?e.left+e.width/2>t.left+t.width/2:e.top+e.height/2>t.top+t.height/2}var k1=500,x1=new Set(["mainDeck","comandanteParceiro"]);function Xc(e){return x1.has(e.zone)&&!nr(e.name)}function Jm(e,t=k1){let n=0,r=[];for(let o of e)if(Xc(o)){if(o.pageLowestPrice===void 0){r.push(o);continue}n+=o.pageLowestPrice*o.quantity}let a=n>t;return{cap:t,total:n,isOverCap:a,overAmount:a?n-t:0,isComplete:r.length===0,cardsMissingPrice:r}}var C1=new Set(["mainDeck","comandanteParceiro"]);function S1(e){return C1.has(e.zone)}function eg(e,t=99){let n=0;for(let a of e)S1(a)&&(n+=a.quantity);let r=n>t;return{cap:t,total:n,isOverCap:r,overAmount:r?n-t:0}}var tg={asOf:"2026-07-27",source:"https://www.duelcommander.org/banlist/",bannedAsCompanion:["Lutri, the Spellchaser"],bannedAsCommander:["Ajani, Nacatl Pariah // Ajani, Nacatl Avenger","Arahbo, Roar of the World","Derevi, Empyrial Tactician","Dihada, Binder of Wills","Edgar Markov","Edric, Spymaster of Trest","Eris, Roar of the Storm","Ezio Auditore da Firenze","Geist of Saint Traft","Hogaak, Arisen Necropolis","Inalla, Archmage Ritualist","Krark, the Thumbless","Lumra, Bellow of the Woods","Minsc & Boo, Timeless Heroes","Old Stickfingers","Oloro, Ageless Ascetic","Omnath, Locus of Creation","Prime Speaker Vannifar","Raffine, Scheming Seer","Rograkh, Son of Rohgahh","Shorikai, Genesis Engine","Spider-Man 2099","Tamiyo, Inquisitive Student","The Fantasticar","Urza, Lord High Artificer","Vial Smasher the Fierce","Yuriko, the Tiger's Shadow"],bannedInDeck:["Ancestral Recall","Ancient Tomb","Back to Basics","Balance","Bazaar of Baghdad","Black Lotus","Blood Moon","Capture of Jingzhou","Cavern of Souls","Channel","Chrome Mox","Comet, Stellar Pup","Dark Ritual","Deadly Rollick","Deflecting Swat","Dig Through Time","Emrakul, the Aeons Torn","Entomb","Fastbond","Field of the Dead","Fierce Guardianship","Flawless Maneuver","Food Chain","Force of Will","Gaea's Cradle","Genesis Storm","Gifts Ungiven","Grim Monolith","Hermit Druid","Humility","Imperial Seal","Invert Polarity","Jeweled Lotus","Karakas","Library of Alexandria","Lion's Eye Diamond","Lotus Petal","Maddening Hex","Mana Crypt","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Emerald","Mox Jet","Mox Opal","Mox Pearl","Mox Ruby","Mox Sapphire","Mystical Tutor","Nadu, Winged Wisdom","Natural Order","Oath of Druids","Price of Progress","Protean Hulk","Ragavan, Nimble Pilferer","Rain of Filth","Reanimate","Scapeshift","Sensei's Divining Top","Serra's Sanctum","Sol Ring","Strip Mine","Temporal Manipulation","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Time Vault","Time Walk","Time Warp","Timetwister","Tinker","Tolarian Academy","Treasure Cruise","Underworld Breach","Uro, Titan of Nature's Wrath","Vampiric Tutor","Wasteland","White Plume Adventurer"],bannedForOffensiveContent:["Cleanse","Crusade","Imprison","Invoke Prejudice","Jihad","Pradesh Gypsies","Stone-Throwing Devils"]};var I1=new RegExp("[\u0300-\u036F]","g");function Jc(e){let n=e.normalize("NFD").replace(I1,"").replace(/\s+/g," ").trim();return(n.split(/\s*\/\/\s*/)[0]??n).trim()}var $r=tg;function eu(e){return new Set(e.map(t=>Jc(t).toLowerCase()))}var L1=eu($r.bannedAsCompanion),D1=eu($r.bannedAsCommander),P1=eu([...$r.bannedInDeck,...$r.bannedForOffensiveContent]),ng=$r.asOf,Hb=$r.source;function rg(e){let t=Jc(e).toLowerCase();return L1.has(t)?"banned-as-companion":P1.has(t)?"banned-in-deck":D1.has(t)?"banned-as-commander":"unrestricted"}var E1=new Set(["comandante","comandanteParceiro"]),N1=new Set(["legal","restricted"]);function z1(e,t){let n=e.enrichment,r=n.legalities?.[t];return r===void 0?t==="commander"?!n.legalInCommander:!1:!N1.has(r)}function R1(e,t){let n=new Set,r=!1;for(let a of e){if(a.enrichmentStatus==="pending"||a.enrichmentStatus==="unavailable"){r=!0;continue}a.enrichment&&z1(a,t)&&n.add(a.id)}return{status:r?"unknown":"ok",illegalCardIds:n}}function M1(e){let t=new Set;for(let n of e){let r=rg(n.name),a=E1.has(n.zone);(r==="banned-in-deck"||r==="banned-as-companion"||r==="banned-as-commander"&&a)&&t.add(n.id)}return{status:"ok",illegalCardIds:t}}function ag(e,t){switch(t.legality.kind){case"scryfall":return R1(e,t.legality.key);case"duel500-banlist":return M1(e);case"none":return{status:"unchecked",illegalCardIds:new Set}}}function og(e,t){return{...t.budgetCap!==void 0?{budget:Jm(e,t.budgetCap)}:{},...t.cardCountCap!==void 0?{cardCount:eg(e,t.cardCountCap)}:{},legality:ag(e,t)}}var tl=class{data=new Map;async get(t){return this.data.get(t)}async set(t,n){this.data.set(t,n)}async remove(t){this.data.delete(t)}},nl=class{async get(t){return(await chrome.storage.local.get(t))[t]}async set(t,n){await chrome.storage.local.set({[t]:n})}async remove(t){await chrome.storage.local.remove(t)}};var Cg=P(de(),1);var mg=P(de(),1);var fg=P(de(),1);var rl=P(de(),1),T1=(0,rl.createContext)(!0);function al(){return(0,rl.useContext)(T1)}function Wr(e){let t=e.pageImageUrl??e.enrichment?.imageUrl,n=!t&&(e.enrichmentStatus==="unavailable"||e.enrichmentStatus==="not-found");return{imageUrl:t,unresolved:n}}var cg=P(de(),1),Hr=P(R(),1),q1="https://www.ligamagic.com.br/arquivos/img/mtg/symb";function tu({symbols:e,symbolGroups:t}){let n=t??(e?[e]:[]);return n.length===0?null:(0,Hr.jsx)("span",{className:"c500-mana-cost",children:n.map((r,a)=>(0,Hr.jsxs)(cg.Fragment,{children:[a>0&&(0,Hr.jsx)("span",{className:"c500-mana-cost__divider",children:"//"}),r.map((o,i)=>(0,Hr.jsx)("img",{className:"c500-mana-cost__icon",src:`${q1}/${encodeURIComponent(o)}.svg`,alt:o},`${o}-${i}`))]},a))})}var nu=P(de(),1),ru=P(R(),1);function G1(e){return e===void 0?"\u2014":`R$${e.toFixed(2).replace(".",",")}`}function il({card:e,name:t,overBudget:n,className:r,as:a="span",title:o,onPriceChange:i}){let[l,s]=(0,nu.useState)(!1),[c,f]=(0,nu.useState)(""),p=e.pageLowestPrice===void 0,g=`${r}${p?" c500-card__price--unknown":""}${n?" c500-card__price--over-budget":""}`;function h(){i&&(f(e.pageLowestPrice!==void 0?String(e.pageLowestPrice):""),s(!0))}function v(){let d=Number.parseFloat(c.replace(",","."));!Number.isNaN(d)&&d>=0&&i?.(e.id,d),s(!1)}function y(d){d.key==="Enter"?v():d.key==="Escape"&&s(!1)}return l?(0,ru.jsx)("input",{type:"number",min:0,step:"0.01",className:"c500-price-input",value:c,autoFocus:!0,onClick:d=>d.stopPropagation(),onPointerDown:d=>d.stopPropagation(),onChange:d=>f(d.target.value),onBlur:v,onKeyDown:y,"aria-label":`editar pre\xE7o de ${t}`}):(0,ru.jsx)(a,{className:g,title:o,onClick:d=>{d.stopPropagation(),h()},onPointerDown:d=>d.stopPropagation(),children:G1(e.pageLowestPrice)})}var Qr=P(R(),1);function ll({card:e,name:t,onQuantityChange:n,onRemove:r}){function a(i){i<=0?r?.(e.id):n?.(e.id,i)}function o(i){i.stopPropagation()}return(0,Qr.jsxs)("div",{className:"c500-qty-stepper",children:[(0,Qr.jsx)("button",{type:"button",className:"c500-qty-stepper__btn","aria-label":`diminuir quantidade de ${t}`,onClick:i=>{o(i),a(e.quantity-1)},onPointerDown:o,children:"\u2212"}),(0,Qr.jsx)("input",{type:"number",min:0,className:"c500-qty-stepper__input",value:e.quantity,onClick:o,onPointerDown:o,onChange:i=>{let l=Number.parseInt(i.target.value,10);a(Number.isNaN(l)?0:l)},"aria-label":`quantidade de ${t}`}),(0,Qr.jsx)("button",{type:"button",className:"c500-qty-stepper__btn","aria-label":`aumentar quantidade de ${t}`,onClick:i=>{o(i),a(e.quantity+1)},onPointerDown:o,children:"+"})]})}var Zt=P(de(),1);var wt=P(R(),1),sl=8;function cl({name:e,className:t,onOpen:n}){return(0,wt.jsx)("button",{type:"button",className:t,"aria-label":`A\xE7\xF5es para ${e}`,"aria-haspopup":"menu",title:"Mover ou excluir",onPointerDown:r=>r.stopPropagation(),onClick:r=>{r.stopPropagation();let a=r.currentTarget.getBoundingClientRect();n(a.left,a.bottom+4)},children:"\u22EE"})}function ul(e){if(e.clientX!==0||e.clientY!==0)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+16,y:t.top+t.height/2}}function ug({card:e,x:t,y:n,nameLanguage:r="en",onMove:a,onRemove:o,onClose:i}){let l=(0,Zt.useRef)(null),[s,c]=(0,Zt.useState)({left:t,top:n}),f=Ki.filter(v=>v!==e.zone);(0,Zt.useLayoutEffect)(()=>{let v=l.current;if(!v)return;let y=v.getBoundingClientRect(),S=window.innerWidth-y.width-sl,d=window.innerHeight-y.height-sl;c({left:Math.max(sl,Math.min(t,S)),top:Math.max(sl,Math.min(n,d))})},[t,n]),(0,Zt.useEffect)(()=>{l.current?.querySelector("[role='menuitem']")?.focus()},[]),(0,Zt.useEffect)(()=>{function v(y){let S=l.current;S&&y.composedPath().includes(S)||i()}return window.addEventListener("pointerdown",v,!0),window.addEventListener("scroll",i,!0),window.addEventListener("resize",i),window.addEventListener("blur",i),()=>{window.removeEventListener("pointerdown",v,!0),window.removeEventListener("scroll",i,!0),window.removeEventListener("resize",i),window.removeEventListener("blur",i)}},[i]);function p(v){let y=Array.from(l.current?.querySelectorAll("[role='menuitem']")??[]),S=y.indexOf(v.target);v.key==="Escape"||v.key==="Tab"?(v.preventDefault(),i()):v.key==="ArrowDown"?(v.preventDefault(),y[(S+1)%y.length]?.focus()):v.key==="ArrowUp"?(v.preventDefault(),y[(S-1+y.length)%y.length]?.focus()):v.key==="Home"?(v.preventDefault(),y[0]?.focus()):v.key==="End"&&(v.preventDefault(),y[y.length-1]?.focus())}function g(v){v(),i()}let h=st(e,r);return(0,wt.jsxs)("div",{ref:l,className:"c500-context-menu",role:"menu","aria-label":`A\xE7\xF5es para ${h}`,style:{left:s.left,top:s.top},onKeyDown:p,onContextMenu:v=>v.preventDefault(),children:[(0,wt.jsx)("div",{className:"c500-context-menu__title","aria-hidden":"true",children:h}),f.map(v=>(0,wt.jsxs)("button",{type:"button",role:"menuitem",className:"c500-context-menu__item",onClick:()=>g(()=>a(e.id,v)),children:["Mover para ",Ln[v]]},v)),o&&(0,wt.jsxs)(wt.Fragment,{children:[(0,wt.jsx)("div",{className:"c500-context-menu__separator",role:"separator"}),(0,wt.jsx)("button",{type:"button",role:"menuitem",className:"c500-context-menu__item c500-context-menu__item--danger",onClick:()=>g(()=>o(e.id)),children:"Excluir"})]})]})}var re=P(R(),1);function dg({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:a,onRemove:o,onPriceChange:i,onOpenMenu:l}){let s=st(e,r),c=nr(e.name),f=al(),p=c||!f;return(0,re.jsxs)(re.Fragment,{children:[t&&(0,re.jsx)("span",{className:"c500-card__badge c500-card__badge--illegal",title:"Ilegal neste formato"}),(0,re.jsx)("span",{className:"c500-card__name",title:s,children:s}),e.enrichment?.faceManaCosts?(0,re.jsx)(tu,{symbolGroups:e.enrichment.faceManaCosts}):(0,re.jsx)(tu,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost}),p&&(0,re.jsx)(ll,{card:e,name:s,onQuantityChange:a,onRemove:o}),!c&&(0,re.jsx)(il,{card:e,name:s,overBudget:n,className:"c500-card__price",title:n?"Conta para o deck estar acima do limite de or\xE7amento":void 0,onPriceChange:i}),l&&(0,re.jsx)(cl,{name:s,className:"c500-card__menu",onOpen:l})]})}function V1({card:e,x:t,y:n,nameLanguage:r="en"}){let{imageUrl:a,unresolved:o}=Wr(e),i=st(e,r);return(0,re.jsx)("div",{className:"c500-hover-preview",style:{left:t,top:n},children:a?(0,re.jsx)("img",{src:a,alt:i,className:"c500-tile__img"}):(0,re.jsx)("div",{className:`c500-tile__placeholder${o?" c500-tile__placeholder--unresolved":""}`,children:i})})}function dl({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:a,onRemove:o,onPriceChange:i,className:l,onContextMenu:s,onHover:c,dragOverlay:f}){let[p,g]=(0,fg.useState)(null);if(f)return(0,re.jsx)("div",{className:`c500-card${l?` ${l}`:""}`,children:(0,re.jsx)(dg,{card:e,illegal:t,overBudget:n,nameLanguage:r})});let{attributes:h,listeners:v,setNodeRef:y,isDragging:S,transform:d,transition:u}=Qi({id:e.id,data:{card:e}}),m={transform:He.Transform.toString(d),transition:u};return(0,re.jsxs)("div",{ref:y,className:`c500-card${S?" c500-card--dragging":""}${l?` ${l}`:""}`,style:m,...v,...h,onContextMenu:s?b=>{b.preventDefault();let{x:k,y:C}=ul(b);s(e,k,C)}:void 0,onPointerEnter:b=>c?c(e):g({x:b.clientX,y:b.clientY}),onPointerMove:c?void 0:b=>g({x:b.clientX,y:b.clientY}),onPointerLeave:c?void 0:()=>g(null),children:[(0,re.jsx)(dg,{card:e,illegal:t,overBudget:n,nameLanguage:r,onQuantityChange:a,onRemove:o,onPriceChange:i,onOpenMenu:s?(b,k)=>s(e,b,k):void 0}),p&&!S&&(0,re.jsx)(V1,{card:e,x:p.x,y:p.y,nameLanguage:r})]})}var De=P(R(),1);function pg({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:a,onRemove:o,onPriceChange:i,onOpenMenu:l}){let{imageUrl:s,unresolved:c}=Wr(e),f=st(e,r),p=nr(e.name),g=al();return(0,De.jsxs)(De.Fragment,{children:[(0,De.jsxs)("div",{className:"c500-tile__art",children:[s?(0,De.jsx)("img",{src:s,alt:f,className:"c500-tile__img"}):(0,De.jsx)("div",{className:`c500-tile__placeholder${c?" c500-tile__placeholder--unresolved":""}`,children:f}),t&&(0,De.jsx)("span",{className:"c500-card__badge c500-card__badge--illegal",title:"Ilegal neste formato"}),l&&(0,De.jsx)(cl,{name:f,className:"c500-tile__menu",onOpen:l})]}),(p||!g)&&(0,De.jsx)(ll,{card:e,name:f,onQuantityChange:a,onRemove:o}),!p&&(0,De.jsx)(il,{card:e,name:f,overBudget:n,className:"c500-tile__price",as:"div",onPriceChange:i})]})}function fl({card:e,illegal:t,overBudget:n,nameLanguage:r="en",onQuantityChange:a,onRemove:o,onPriceChange:i,className:l,onContextMenu:s,dragOverlay:c,onHover:f}){if(c)return(0,De.jsx)("div",{className:`c500-tile${l?` ${l}`:""}`,children:(0,De.jsx)(pg,{card:e,illegal:t,overBudget:n,nameLanguage:r})});let{attributes:p,listeners:g,setNodeRef:h,isDragging:v,transform:y,transition:S}=Qi({id:e.id,data:{card:e}}),d={transform:He.Transform.toString(y),transition:S};return(0,De.jsx)("div",{ref:h,className:`c500-tile${v?" c500-tile--dragging":""}${l?` ${l}`:""}`,style:d,onPointerEnter:f?()=>f(e):void 0,...g,...p,onContextMenu:s?u=>{u.preventDefault();let{x:m,y:b}=ul(u);s(e,m,b)}:void 0,children:(0,De.jsx)(pg,{card:e,illegal:t,overBudget:n,nameLanguage:r,onQuantityChange:a,onRemove:o,onPriceChange:i,onOpenMenu:s?(u,m)=>s(e,u,m):void 0})})}var A=P(R(),1);function $1(e,t){return e==="type"?Hm[t]??t:e==="color"?Xi[t]??t:t}function W1({collapsed:e}){return(0,A.jsx)("svg",{width:"10",height:"10",viewBox:"0 0 10 10","aria-hidden":"true",style:{transform:e?"rotate(-90deg)":void 0},children:(0,A.jsx)("path",{d:"M1 3 L5 7 L9 3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}var Ln={comandante:"Comandante",comandanteParceiro:"Companheiro",mainDeck:"Main Deck",maybeboard:"Maybeboard"};function gg({label:e,cards:t,blocked:n,gap:r,...a}){let o=a.viewMode==="visual",i=(0,A.jsx)("div",{className:o?"c500-insert-gap c500-insert-gap--tile":"c500-insert-gap","aria-hidden":"true"});return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)("div",{className:"c500-group__label",children:[e,(0,A.jsxs)("span",{className:"c500-group__count",children:["(",t.reduce((l,s)=>l+s.quantity,0),")"]}),n&&(0,A.jsx)("span",{className:"c500-group__hint",role:"status",children:"n\xE3o muda de grupo"})]}),(0,A.jsx)(qm,{items:t.map(l=>l.id),strategy:o?Hi:jm,children:(0,A.jsx)("div",{className:o?"c500-tile-grid":"c500-group__cards",children:t.map(l=>{let s={card:l,illegal:a.illegalCardIds?.has(l.id),overBudget:!!a.isDeckOverBudget&&Xc(l),nameLanguage:a.nameLanguage,onQuantityChange:a.onQuantityChange,onRemove:a.onRemoveCard,onPriceChange:a.onPriceChange,onContextMenu:a.onCardContextMenu,onHover:a.onCardHover},c=o?(0,A.jsx)(fl,{...s},l.id):(0,A.jsx)(dl,{...s},l.id);return r?.cardId!==l.id?c:(0,A.jsxs)(mg.Fragment,{children:[!r.after&&i,c,r.after&&i]},l.id)})})})]})}function H1({group:e,feedback:t,...n}){let{setNodeRef:r,isOver:a}=ao({id:e.zone}),o=a||t.kind==="move"&&t.toZone===e.zone;return(0,A.jsxs)("div",{ref:r,className:`c500-group c500-group--lead${o?" c500-group--active":""}`,"data-zone":e.zone,children:[(0,A.jsx)(gg,{...n,label:Ln[e.zone],cards:e.cards,onRemoveCard:e.removable===!1?void 0:n.onRemoveCard}),e.error&&(0,A.jsx)("div",{className:"c500-zone__error",children:e.error})]})}function hg({zone:e,cards:t,error:n,illegalCardIds:r,isDeckOverBudget:a,viewMode:o="list",groupingAxis:i="type",sortAxis:l="cmc",nameLanguage:s="en",sortNameLanguage:c="en",onQuantityChange:f,onRemoveCard:p,onPriceChange:g,onCardContextMenu:h,onCardHover:v,leadGroups:y=[],collapsed:S=!1,onToggleCollapse:d}){let{setNodeRef:u,isOver:m}=ao({id:e}),{active:b,over:k}=tr(),C=Ym(b?.data.current?.card,k?.data.current?.card,i,el(b?.rect?.current?.translated,k?.rect,o==="visual")),x=C.kind==="move"&&C.toZone===e?C.gap:void 0,I=m||C.kind==="move"&&C.toZone===e,E=io(t,i,l,c),D=t.reduce((F,ue)=>F+ue.quantity,0),N={illegalCardIds:r,isDeckOverBudget:a,viewMode:o,nameLanguage:s,onQuantityChange:f,onRemoveCard:p,onPriceChange:g,onCardContextMenu:h,onCardHover:v},ge=y.filter(F=>F.cards.length>0);return(0,A.jsxs)("section",{className:`c500-zone${S?" c500-zone--collapsed":""}`,"data-zone":e,children:[(0,A.jsxs)("div",{className:"c500-zone__header",children:[(0,A.jsxs)("span",{className:"c500-zone__title",children:[Ln[e],(0,A.jsxs)("span",{className:"c500-zone__count",children:["(",D,")"]})]}),d&&(0,A.jsx)("button",{type:"button",className:"c500-zone__toggle","aria-expanded":!S,"aria-label":S?`expandir ${Ln[e]}`:`recolher ${Ln[e]}`,title:S?`Expandir ${Ln[e]}`:`Recolher ${Ln[e]}`,onClick:d,children:(0,A.jsx)(W1,{collapsed:S})})]}),n&&(0,A.jsx)("div",{className:"c500-zone__error",children:n}),(0,A.jsxs)("div",{ref:u,className:`c500-zone__dropzone${I?" c500-zone__dropzone--active":""}${o==="visual"?" c500-zone__dropzone--visual":" c500-zone__dropzone--columns"}${S?" c500-zone__dropzone--collapsed":""}`,children:[!S&&ge.map(F=>(0,A.jsx)(H1,{group:F,feedback:C,...N},F.zone)),!S&&E.map(F=>{let ue=C.kind==="blocked"&&C.zone===e&&C.groupKey===F.type;return(0,A.jsx)("div",{className:`c500-group${ue?" c500-group--blocked":""}`,children:(0,A.jsx)(gg,{...N,label:$1(i,F.type),cards:F.cards,blocked:ue,gap:x&&F.cards.some(Mt=>Mt.id===x.cardId)?x:void 0})},F.type)})]})]})}var Kr=P(R(),1);function yg({card:e,nameLanguage:t="en"}){if(!e)return(0,Kr.jsx)("figure",{className:"c500-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta",children:(0,Kr.jsx)("div",{className:"c500-preview__placeholder",children:"Passe o mouse sobre uma carta para v\xEA-la aqui."})});let{imageUrl:n,unresolved:r}=Wr(e),a=st(e,t);return(0,Kr.jsx)("figure",{className:"c500-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta","data-card-id":e.id,children:n?(0,Kr.jsx)("img",{src:n,alt:a,className:"c500-preview__img"}):(0,Kr.jsx)("div",{className:`c500-preview__placeholder${r?" c500-preview__placeholder--unresolved":""}`,children:a})})}var Q1={Colorless:"var(--c500-mana-c)",White:"var(--c500-mana-w)",Blue:"var(--c500-mana-u)",Black:"var(--c500-mana-b)",Red:"var(--c500-mana-r)",Green:"var(--c500-mana-g)",Multicolor:"var(--c500-mana-gold)"},K1="var(--c500-line)";function vg(e){return Q1[e]??K1}function au(e){return e.filter(t=>t.zone==="mainDeck")}function bg(e){let t=new Map;for(let n of au(e)){let r=n.enrichment?.cmc;r!==void 0&&oo(n.enrichment?.typeLine)!=="Land"&&t.set(r,(t.get(r)??0)+n.quantity)}return[...t.entries()].sort(([n],[r])=>n-r).map(([n,r])=>({label:String(n),count:r}))}var pl="Land",Z1="Terrenos";function wg(e){let t=new Map;for(let r of au(e)){if(!r.enrichment)continue;let a=oo(r.enrichment.typeLine)==="Land"?pl:Ji(r.enrichment.colorIdentity);t.set(a,(t.get(a)??0)+r.quantity)}return["Colorless","White","Blue","Black","Red","Green","Multicolor",pl].filter(r=>t.has(r)).map(r=>({label:r===pl?Z1:Xi[r]??r,count:t.get(r),color:r===pl?"var(--c500-mana-land)":vg(r)}))}function kg(e){let t=new Map;for(let n of au(e)){if(!n.enrichment)continue;let r=oo(n.enrichment.typeLine);t.set(r,(t.get(r)??0)+n.quantity)}return Yi.filter(n=>t.has(n)).map(n=>({label:Wm[n],count:t.get(n)}))}var kt=P(R(),1);function ml({title:e,buckets:t}){let n=Math.max(1,...t.map(r=>r.count));return(0,kt.jsxs)("div",{className:"c500-chart",children:[(0,kt.jsx)("div",{className:"c500-chart__title",children:e}),t.length===0?(0,kt.jsx)("p",{className:"c500-chart__empty",children:"Ainda sem cartas no Main Deck"}):(0,kt.jsx)("div",{className:"c500-chart__rows",role:"table","aria-label":e,children:t.map(r=>(0,kt.jsxs)("div",{className:"c500-chart__row",role:"row",children:[(0,kt.jsx)("span",{className:"c500-chart__label",role:"cell",children:r.label}),(0,kt.jsx)("div",{className:"c500-chart__track",role:"cell",children:(0,kt.jsx)("div",{className:"c500-chart__bar",style:{width:`${r.count/n*100}%`,backgroundColor:r.color}})}),(0,kt.jsx)("span",{className:"c500-chart__count",role:"cell",children:r.count})]},r.label))})]})}var Zr=P(R(),1);function xg({cards:e}){return(0,Zr.jsxs)("section",{className:"c500-charts","aria-label":"Gr\xE1ficos do Main Deck",children:[(0,Zr.jsx)(ml,{title:"Curva de Mana",buckets:bg(e)}),(0,Zr.jsx)(ml,{title:"Cor",buckets:wg(e)}),(0,Zr.jsx)(ml,{title:"Tipo",buckets:kg(e)})]})}var Dn=P(R(),1);function Y1(e,t){let n=t.trim().toLowerCase();return n?e.name.toLowerCase().includes(n)||(e.pageNamePt?.toLowerCase().includes(n)??!1):!0}function Sg({cards:e,zoneError:t,illegalCardIds:n,isDeckOverBudget:r,viewMode:a,groupingAxis:o,sortAxis:i,sortNameLanguage:l,nameLanguage:s,filterText:c="",collapsedZones:f,onToggleCollapse:p,onQuantityChange:g,onRemoveCard:h,onPriceChange:v,onCardContextMenu:y}){let[S,d]=(0,Cg.useState)(),u=Yc(e),m=Yc(e.filter(x=>Y1(x,c))),b=e.find(x=>x.id===S)??u.comandante[0]??u.comandanteParceiro[0]??u.mainDeck[0],k=x=>t?.zone===x?t.message:void 0;function C(x,I){return(0,Dn.jsx)(hg,{zone:x,cards:m[x],error:k(x),illegalCardIds:n,isDeckOverBudget:r,viewMode:a,groupingAxis:o,sortAxis:i,sortNameLanguage:l,nameLanguage:s,onQuantityChange:g,onRemoveCard:h,onPriceChange:v,onCardContextMenu:y,onCardHover:E=>d(E.id),collapsed:f.has(x),onToggleCollapse:()=>p(x),...I})}return(0,Dn.jsxs)("div",{className:"c500-tab__main-row",children:[(0,Dn.jsxs)("aside",{className:"c500-tab__side",children:[(0,Dn.jsx)(yg,{card:b,nameLanguage:s}),(0,Dn.jsx)(xg,{cards:e})]}),(0,Dn.jsxs)("div",{className:"c500-tab__deck-list",children:[C("mainDeck",{leadGroups:[{zone:"comandante",cards:m.comandante,error:k("comandante"),removable:!1},{zone:"comandanteParceiro",cards:m.comandanteParceiro,error:k("comandanteParceiro")}]}),C("maybeboard",{})]})]})}var B=P(R(),1),X1={type:"Tipo",color:"Cor",cmc:"Custo de Mana"},J1={cmc:"Custo de Mana",name:"Nome",color:"Cor",price:"Valor (R$)"};function eb(){return(0,B.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,B.jsx)("rect",{x:"1",y:"2",width:"12",height:"2",rx:"1",fill:"currentColor"}),(0,B.jsx)("rect",{x:"1",y:"6",width:"12",height:"2",rx:"1",fill:"currentColor"}),(0,B.jsx)("rect",{x:"1",y:"10",width:"12",height:"2",rx:"1",fill:"currentColor"})]})}function tb(){return(0,B.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,B.jsx)("rect",{x:"1",y:"1",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,B.jsx)("rect",{x:"8",y:"1",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,B.jsx)("rect",{x:"1",y:"8",width:"5",height:"5",rx:"1",fill:"currentColor"}),(0,B.jsx)("rect",{x:"8",y:"8",width:"5",height:"5",rx:"1",fill:"currentColor"})]})}function _g(e){let t=e.nameLanguage==="en";return(0,B.jsxs)("div",{className:"c500-toolbar",children:[(0,B.jsx)("input",{type:"search",className:"c500-toolbar__filter",placeholder:"Filtrar cartas por nome\u2026","aria-label":"Filtrar cartas do deck por nome",value:e.filterText,onChange:n=>e.onFilterTextChange(n.target.value)}),(0,B.jsxs)("div",{className:"c500-tab__view-toggle",role:"group","aria-label":"Modo de visualiza\xE7\xE3o",children:[(0,B.jsx)("span",{className:"c500-tab__view-toggle-label",children:"Visualiza\xE7\xE3o"}),(0,B.jsx)("button",{type:"button","aria-pressed":e.viewMode==="list","aria-label":"Ver em lista",title:"Ver em lista",onClick:()=>e.onViewModeChange("list"),children:(0,B.jsx)(eb,{})}),(0,B.jsx)("button",{type:"button","aria-pressed":e.viewMode==="visual","aria-label":"Ver em modo visual",title:"Ver em modo visual",onClick:()=>e.onViewModeChange("visual"),children:(0,B.jsx)(tb,{})})]}),(0,B.jsxs)("label",{className:"c500-tab__grouping",children:["Agrupar por",(0,B.jsx)("select",{value:e.groupingAxis,onChange:n=>e.onGroupingAxisChange(n.target.value),children:Object.entries(X1).map(([n,r])=>(0,B.jsx)("option",{value:n,children:r},n))})]}),(0,B.jsxs)("label",{className:"c500-tab__grouping",children:["Ordenar por",(0,B.jsx)("select",{value:e.sortAxis,onChange:n=>e.onSortAxisChange(n.target.value),children:Object.entries(J1).map(([n,r])=>(0,B.jsx)("option",{value:n,children:r},n))})]}),e.showResync&&(0,B.jsx)("button",{type:"button",className:"c500-tab__resync-sort",title:"Redefine a ordena\xE7\xE3o para o eixo ativo \u2014 descarta qualquer ordem manual e, se a ordena\xE7\xE3o for por Nome, resincroniza com o idioma atual","aria-label":"Redefinir ordena\xE7\xE3o para o eixo ativo",onClick:e.onResync,children:"\u21BB"}),(0,B.jsx)("button",{type:"button",className:"c500-tab__name-language-toggle","aria-label":t?"Mudar nomes das cartas para portugu\xEAs":"Mudar nomes das cartas para ingl\xEAs",title:t?"Mudar nomes das cartas para portugu\xEAs":"Mudar nomes das cartas para ingl\xEAs",onClick:()=>e.onNameLanguageChange(t?"pt":"en"),children:t?"PT":"EN"})]})}var xt=P(R(),1);var Ig=Math.PI*18;function ou(e){return`R$${e.toFixed(2).replace(".",",")}`}function Lg({budget:e}){let n=Math.min(1,e.total/e.cap)*Ig,r=Math.max(0,e.cap-e.total);return(0,xt.jsxs)("div",{className:`c500-gauge${e.isOverCap?" c500-gauge--over":""}`,children:[(0,xt.jsxs)("svg",{className:"c500-gauge__dial",width:"48",height:"28",viewBox:"0 0 48 28",children:[(0,xt.jsx)("path",{className:"c500-gauge__arc-track",d:"M 6 24 A 18 18 0 0 1 42 24"}),(0,xt.jsx)("path",{className:"c500-gauge__arc-fill",d:"M 6 24 A 18 18 0 0 1 42 24",strokeDasharray:`${n} ${Ig}`})]}),(0,xt.jsxs)("div",{className:"c500-gauge__body",children:[(0,xt.jsxs)("div",{className:"c500-gauge__amount",children:[ou(e.total)," usados"]}),(0,xt.jsxs)("div",{className:"c500-gauge__cap",children:[ou(r)," restantes"]}),e.isOverCap&&(0,xt.jsxs)("div",{className:"c500-gauge__over-note",children:[ou(e.overAmount)," acima"]}),!e.isComplete&&(0,xt.jsxs)("div",{className:"c500-gauge__incomplete-note",children:[e.cardsMissingPrice.length," ",e.cardsMissingPrice.length===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"]})]})]})}var zt=P(R(),1);var Dg=Math.PI*18;function Pg({cardCount:e}){let n=Math.min(1,e.total/e.cap)*Dg;return(0,zt.jsxs)("div",{className:`c500-gauge${e.isOverCap?" c500-gauge--over":""}`,children:[(0,zt.jsxs)("svg",{className:"c500-gauge__dial",width:"48",height:"28",viewBox:"0 0 48 28",children:[(0,zt.jsx)("path",{className:"c500-gauge__arc-track",d:"M 6 24 A 18 18 0 0 1 42 24"}),(0,zt.jsx)("path",{className:"c500-gauge__arc-fill",d:"M 6 24 A 18 18 0 0 1 42 24",strokeDasharray:`${n} ${Dg}`})]}),(0,zt.jsxs)("div",{className:"c500-gauge__body",children:[(0,zt.jsx)("div",{className:"c500-gauge__amount",children:e.total}),(0,zt.jsxs)("div",{className:"c500-gauge__cap",children:["de ",e.cap," cartas"]}),e.isOverCap&&(0,zt.jsxs)("div",{className:"c500-gauge__over-note",children:[e.overAmount," acima"]})]})]})}var Ke=P(R(),1);function Eg(){return(0,Ke.jsxs)("span",{className:"c500-legality__as-of",children:["Lista de banidos do Duel atualizada em ",ng]})}function Ng({legality:e,format:t}){let n=t.legality.kind==="duel500-banlist";if(e.status==="unchecked")return(0,Ke.jsxs)("div",{className:"c500-legality c500-legality--unchecked",children:[(0,Ke.jsx)("span",{className:"c500-legality__dot","aria-hidden":"true"}),"Legalidade n\xE3o verificada neste formato"]});if(e.status==="unknown")return(0,Ke.jsxs)("div",{className:"c500-legality c500-legality--unknown",children:[(0,Ke.jsx)("span",{className:"c500-legality__dot","aria-hidden":"true"}),"N\xE3o foi poss\xEDvel verificar a legalidade \u2014 o Scryfall est\xE1 inacess\xEDvel"]});let r=e.illegalCardIds.size;return r===0?(0,Ke.jsxs)("div",{className:"c500-legality",children:[(0,Ke.jsx)("span",{className:"c500-legality__dot","aria-hidden":"true"}),"Nenhuma carta ilegal",n&&(0,Ke.jsx)(Eg,{})]}):(0,Ke.jsxs)("div",{className:"c500-legality c500-legality--illegal",children:[(0,Ke.jsx)("span",{className:"c500-legality__dot","aria-hidden":"true"}),r," ",r===1?"carta ilegal":"cartas ilegais",n&&(0,Ke.jsx)(Eg,{})]})}var Rt=P(R(),1);function zg({status:e,action:t}){return(0,Rt.jsxs)("footer",{className:"c500-footer","aria-label":"Validade do deck",children:[e&&(0,Rt.jsxs)(Rt.Fragment,{children:[e.budget&&(0,Rt.jsx)(Lg,{budget:e.budget}),e.cardCount&&(0,Rt.jsx)(Pg,{cardCount:e.cardCount}),(0,Rt.jsx)(Ng,{legality:e.legality,format:e.format})]}),t&&(0,Rt.jsx)("div",{className:"c500-footer__action",children:t})]})}var lu=P(de(),1);var nb=new Set(["comandante","comandanteParceiro"]),rb={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro"};function ab(e){return`${rb[e]} j\xE1 tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`}function Rg(e,t,n){let r=e.find(a=>a.id===t);return r?r.zone===n?{cards:e}:nb.has(n)&&e.find(o=>o.zone===n&&o.id!==t)?{cards:e,error:ab(n)}:{cards:e.map(a=>a.id===t?{...a,zone:n}:a)}:{cards:e,error:"Carta n\xE3o encontrada."}}function Mg(e,t,n){let r=Math.max(0,Math.floor(n));return e.map(a=>a.id===t?{...a,quantity:r}:a)}function Tg(e,t,n){return n!==void 0&&(Number.isNaN(n)||n<0)?e:e.map(r=>{if(r.id!==t)return r;let{manualPrice:a,...o}=r;return n===void 0?{...o,pageLowestPrice:void 0}:{...o,pageLowestPrice:n,manualPrice:!0}})}function Ug(e,t){return e.filter(n=>n.id!==t)}function Ag(e,t,n,r){let a=new Map(r.map((o,i)=>[o,i]));return e.map(o=>{let i=a.get(o.id);return i===void 0?o:{...o,customOrder:{axis:t,groupKey:n,rank:i}}})}function Og(e){return e.map(t=>{if(t.customOrder===void 0)return t;let{customOrder:n,...r}=t;return r})}var ae=e=>({kind:"scryfall",key:e}),lo={kind:"none"};function Ze(e,t,n,r,a){return{ligamagicId:e,label:t,legality:n,singleton:!0,cardCountCap:r,...a?{budgetCap:a}:{}}}function Y(e,t,n=lo,r=!1){return{ligamagicId:e,label:t,legality:n,singleton:r}}var jg=[Y("1","Standard",ae("standard")),Y("3","Modern",ae("modern")),Y("4","Legacy",ae("legacy")),Y("5","Vintage",ae("vintage")),Ze("6","Brawl",ae("standardbrawl"),59),Y("7","Block"),Y("8","Canadian Highlander",lo,!0),Ze("9","Commander",ae("commander"),99),Ze("10","Duel Commander",ae("duel"),99),Y("11","Extended"),Y("12","Frontier"),Y("13","Highlander",lo,!0),Y("14","Limited"),Y("15","Pauper",ae("pauper")),Y("16","Peasant"),Y("17","Silverblack"),Y("18","THG"),Ze("19","Tiny Leaders",lo,49),Y("20","Premodern",ae("premodern")),Y("21","Pioneer",ae("pioneer")),Y("22","Livre (Sem formato definido)"),Y("23","Historic",ae("historic")),Y("24","Conquest"),Ze("25","Brawl Historic",ae("brawl"),99),Ze("26","Leviathan Commander",ae("commander"),99),Y("27","Alchemy",ae("alchemy")),Y("28","Explorer"),Ze("29","Oathbreaker",ae("oathbreaker"),59),Ze("30","Commander 250",ae("commander"),99,250),Ze("31","Duel Commander 500",{kind:"duel500-banlist"},99,500),Y("32","Atemporal",ae("timeless")),Y("33","Sacola 50"),Ze("34","Commander 300",ae("commander"),99,300),Ze("35","Commander 500",ae("commander"),99,500),Ze("36","Competitive Brawl",lo,99),Ze("37","Commander 10",ae("commander"),99,10)],iu=new Map(jg.map(e=>[e.ligamagicId,e])),ob=e=>e.trim().toLowerCase().replace(/\s+/g," "),Bg=new Map(jg.map(e=>[ob(e.label),e]));Bg.set("commander 500 duel",iu.get("31"));Bg.set("livre",iu.get("22"));var Fg=iu.get("35");var qg=[{id:"demo-card-1",name:"Thranduil, the Elvenking",quantity:1,zone:"comandante",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a5e6ce576a18-nahbe-14lpz-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Thranduil, the Elvenking",enrichment:{name:"Thranduil, the Elvenking",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"fe2fe8fa-3b99-44c1-bab9-922e5c864952",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2fe8fa-3b99-44c1-bab9-922e5c864952.jpg?1784377043"},enrichmentStatus:"ok"},{id:"demo-card-2",name:"Dawnhand Dissident",quantity:1,zone:"mainDeck",pageLowestPrice:2.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c3178a824f-n5dg4-34lc6-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["B"],pageNamePt:"Dawnhand Dissident",enrichment:{name:"Dawnhand Dissident",typeLine:"Creature \u2014 Elf Warlock",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6ac1f765-f348-4813-88dc-26376e0f3f33",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ac1f765-f348-4813-88dc-26376e0f3f33.jpg?1783904467"},enrichmentStatus:"ok"},{id:"demo-card-3",name:"Fyndhorn Elves",quantity:1,zone:"mainDeck",pageLowestPrice:12.72,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db19d576c5-pa1v2-m1asz-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Fyndhorn",enrichment:{name:"Fyndhorn Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"450744cf-7eba-491b-97b0-ca80c6368bbb",imageUrl:"https://cards.scryfall.io/normal/front/4/5/450744cf-7eba-491b-97b0-ca80c6368bbb.jpg?1783928794"},enrichmentStatus:"ok"},{id:"demo-card-4",name:"Llanowar Elves",quantity:1,zone:"mainDeck",pageLowestPrice:.96,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176b3c7234-84n3j-mgl3x-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Llanowar",enrichment:{name:"Llanowar Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6a0b230b-d391-4998-a3f7-7b158a0ec2cd",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057"},enrichmentStatus:"ok"},{id:"demo-card-5",name:"Elvish Mystic",quantity:1,zone:"mainDeck",pageLowestPrice:1.83,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd91dc56523-83j79-rz270-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["G"],pageNamePt:"M\xEDstico \xC9lfico",enrichment:{name:"Elvish Mystic",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"08b9a296-3b76-4f8f-9d71-7c9af92bb3b4",imageUrl:"https://cards.scryfall.io/normal/front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413"},enrichmentStatus:"ok"},{id:"demo-card-6",name:"Quirion Ranger",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db2488f455-d0zf6-umfa2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Patrulheiro Quirion",enrichment:{name:"Quirion Ranger",typeLine:"Creature \u2014 Elf Ranger",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"320fdf89-e158-41c5-b0bf-fee9dec36a75",imageUrl:"https://cards.scryfall.io/normal/front/3/2/320fdf89-e158-41c5-b0bf-fee9dec36a75.jpg?1783926781"},enrichmentStatus:"ok"},{id:"demo-card-7",name:"Devoted Druid",quantity:1,zone:"mainDeck",pageLowestPrice:5.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68bbac398-9cnpj-a0etr-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida Devotado",enrichment:{name:"Devoted Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"22589a81-3ea8-4e78-98c9-c015e7539cf9",imageUrl:"https://cards.scryfall.io/normal/front/2/2/22589a81-3ea8-4e78-98c9-c015e7539cf9.jpg?1783904550"},enrichmentStatus:"ok"},{id:"demo-card-8",name:"Incubation Druid",quantity:1,zone:"mainDeck",pageLowestPrice:3.38,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d23566f82-63k1j-tmajh-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida da Incuba\xE7\xE3o",enrichment:{name:"Incubation Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d",imageUrl:"https://cards.scryfall.io/normal/front/b/3/b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d.jpg?1783917139"},enrichmentStatus:"ok"},{id:"demo-card-9",name:"Iron-Shield Elf",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c317e2fabd-d5821-xyzr0-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Iron-Shield Elf",enrichment:{name:"Iron-Shield Elf",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9e0140b2-0185-4adb-b365-2611ce89a0e2",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e0140b2-0185-4adb-b365-2611ce89a0e2.jpg?1783904461"},enrichmentStatus:"ok"},{id:"demo-card-10",name:"Muse Seeker",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d3f32a50749-v0ear-b7k3v-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Muse Seeker",enrichment:{name:"Muse Seeker",typeLine:"Creature \u2014 Elf Wizard",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"71cb4a6b-b500-4b28-bcdb-ec4188242f39",imageUrl:"https://cards.scryfall.io/normal/front/7/1/71cb4a6b-b500-4b28-bcdb-ec4188242f39.jpg?1783903688"},enrichmentStatus:"ok"},{id:"demo-card-11",name:"Priest of Titania",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66312e3d6622b-kmot7-16n0h-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Sacerdote de Tit\xE2nia",enrichment:{name:"Priest of Titania",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"eb11921b-1b28-483f-a707-4de21a6daa31",imageUrl:"https://cards.scryfall.io/normal/front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212"},enrichmentStatus:"ok"},{id:"demo-card-12",name:"Woodland Weavemaster",quantity:1,zone:"mainDeck",pageLowestPrice:.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6910417af8f-283uy-i6q58-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Woodland Weavemaster",enrichment:{name:"Woodland Weavemaster",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"fe2b4bcf-56de-44d3-83af-aeb27f82c25e",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2b4bcf-56de-44d3-83af-aeb27f82c25e.jpg?1785237990"},enrichmentStatus:"ok"},{id:"demo-card-13",name:"Elvish Harbinger",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db167564a9-tkw4f-5px6g-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Anunciadora \xC9lfica",enrichment:{name:"Elvish Harbinger",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"78db70ff-f68c-474a-9785-12a71be4f699",imageUrl:"https://cards.scryfall.io/normal/front/7/8/78db70ff-f68c-474a-9785-12a71be4f699.jpg?1783938774"},enrichmentStatus:"ok"},{id:"demo-card-14",name:"Elvish Archdruid",quantity:1,zone:"mainDeck",pageLowestPrice:3.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/6721757b8e260-zeb93-wyxj2-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Arqueodruida Elfo",enrichment:{name:"Elvish Archdruid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"006ff5a3-355b-4a7d-b402-bb3c8d32a585",imageUrl:"https://cards.scryfall.io/normal/front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593"},enrichmentStatus:"ok"},{id:"demo-card-15",name:"Timberwatch Elf",quantity:1,zone:"mainDeck",pageLowestPrice:11.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479837/600ff139e7086-r75oz-qlb4o-2041509598600ff139e70e5.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Elfo Vigia dos Pinheiros",enrichment:{name:"Timberwatch Elf",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"38807f17-1cf2-4736-ad10-df6c8b1a9f55",imageUrl:"https://cards.scryfall.io/normal/front/3/8/38807f17-1cf2-4736-ad10-df6c8b1a9f55.jpg?1783928309"},enrichmentStatus:"ok"},{id:"demo-card-16",name:"Ezuri, Renegade Leader",quantity:1,zone:"mainDeck",pageLowestPrice:29.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/179141/5f42440dc788f-xocme8-50v8tr-a3c65c2974270fd093ee8a9bf8ae7d0b.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Ezuri, L\xEDder Renegado",enrichment:{name:"Ezuri, Renegade Leader",typeLine:"Legendary Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"8a448dbf-08a1-4145-a4b2-0265cc9f2e53",imageUrl:"https://cards.scryfall.io/normal/front/8/a/8a448dbf-08a1-4145-a4b2-0265cc9f2e53.jpg?1783935094"},enrichmentStatus:"ok"},{id:"demo-card-17",name:"Glissa Sunslayer",quantity:1,zone:"mainDeck",pageLowestPrice:5.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68dbcdef8-pwxiz-xae2c-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Glissa, Matadora do Sol",enrichment:{name:"Glissa Sunslayer",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"682b1b62-338a-49d1-9d4e-2d8ee2e6fc76",imageUrl:"https://cards.scryfall.io/normal/front/6/8/682b1b62-338a-49d1-9d4e-2d8ee2e6fc76.jpg?1783904544"},enrichmentStatus:"ok"},{id:"demo-card-18",name:"Marwyn, the Nurturer",quantity:1,zone:"mainDeck",pageLowestPrice:22.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176d57b0e4-w7jr0-6ylq1-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Marwyn, a Nutriz",enrichment:{name:"Marwyn, the Nurturer",typeLine:"Legendary Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"aad61d99-5c8e-47b7-ab1a-e70905f59205",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aad61d99-5c8e-47b7-ab1a-e70905f59205.jpg?1783928311"},enrichmentStatus:"ok"},{id:"demo-card-19",name:"Imperious Perfect",quantity:1,zone:"mainDeck",pageLowestPrice:1.02,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480138/637d14286ecf8-dj1ca-g2mfk-876114171637d14286ed45.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Perfeita Imperiosa",enrichment:{name:"Imperious Perfect",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"83b4a09f-ea53-42b4-a41a-4299192a6fd3",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890"},enrichmentStatus:"ok"},{id:"demo-card-20",name:"Reclamation Sage",quantity:1,zone:"mainDeck",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545fc08375-5l0gb-sfnym-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"S\xE1bio da Reivindica\xE7\xE3o",enrichment:{name:"Reclamation Sage",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1918ea65-ab7f-4d40-97fd-a656c892a2a1",imageUrl:"https://cards.scryfall.io/normal/front/1/9/1918ea65-ab7f-4d40-97fd-a656c892a2a1.jpg?1783909055"},enrichmentStatus:"ok"},{id:"demo-card-21",name:"Greenhilt Trainee",quantity:1,zone:"mainDeck",pageLowestPrice:.08,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/176/626c500404cb0-wxy8r-xjk69-62069934626c500404cfa.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Aprendiz de Punho Verde",enrichment:{name:"Greenhilt Trainee",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"370f8ef5-c809-43cc-903a-077fad33cd30",imageUrl:"https://cards.scryfall.io/normal/front/3/7/370f8ef5-c809-43cc-903a-077fad33cd30.jpg?1783941301"},enrichmentStatus:"ok"},{id:"demo-card-22",name:"Jarad, Golgari Lich Lord",quantity:1,zone:"mainDeck",pageLowestPrice:2.51,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc3d4d988-vq1kh-dof0e-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","B","G","G"],pageNamePt:"Jarad, Senhor Lich dos Golgari",enrichment:{name:"Jarad, Golgari Lich Lord",typeLine:"Legendary Creature \u2014 Zombie Elf",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"6870b355-e53d-4fa2-887b-0f0445bcd9c5",imageUrl:"https://cards.scryfall.io/normal/front/6/8/6870b355-e53d-4fa2-887b-0f0445bcd9c5.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-23",name:"Lathril, Blade of the Elves",quantity:1,zone:"mainDeck",pageLowestPrice:6,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545c2ef3bb-a8jns-iu4rq-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Lathril, Espada dos Elfos",enrichment:{name:"Lathril, Blade of the Elves",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"8d4e5480-a287-4a25-b855-a26dae555b1c",imageUrl:"https://cards.scryfall.io/normal/front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053"},enrichmentStatus:"ok"},{id:"demo-card-24",name:"Immaculate Magistrate",quantity:1,zone:"mainDeck",pageLowestPrice:2.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479823/5f9aded88f53c-awem6-uf89w-5669286755f9aded88f583.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Magistrado Imaculado",enrichment:{name:"Immaculate Magistrate",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d9208db8-1ba5-4f9c-90a4-03e377ae6f86",imageUrl:"https://cards.scryfall.io/normal/front/d/9/d9208db8-1ba5-4f9c-90a4-03e377ae6f86.jpg?1783928793"},enrichmentStatus:"ok"},{id:"demo-card-25",name:"Shadowheart, Dark Justiciar",quantity:1,zone:"mainDeck",pageLowestPrice:1.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479911/6287b7f6f048f-qz01e-jz6pw-18795836056287b7f6f04e1.jpg",pageManaCostSymbols:["3","B"],pageNamePt:"Sombralma, Justiciar Sombria",enrichment:{name:"Shadowheart, Dark Justiciar",typeLine:"Legendary Creature \u2014 Human Elf Cleric",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"13a0913d-776b-4ef8-adef-8861349df2b5",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13a0913d-776b-4ef8-adef-8861349df2b5.jpg?1783922752"},enrichmentStatus:"ok"},{id:"demo-card-26",name:"Yeva, Nature's Herald",quantity:1,zone:"mainDeck",pageLowestPrice:3.8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480402/6578ede2d4034-5lgtr-5wd30-9acbf35a50f4c1ad14351c9f25b1e71c.jpg",pageManaCostSymbols:["2","G","G"],pageNamePt:"Yeva, Arauto da Natureza",enrichment:{name:"Yeva, Nature's Herald",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"67ff9ba3-cd2b-4970-b4da-22104b10a4a4",imageUrl:"https://cards.scryfall.io/normal/front/6/7/67ff9ba3-cd2b-4970-b4da-22104b10a4a4.jpg?1783913297"},enrichmentStatus:"ok"},{id:"demo-card-27",name:"Underrealm Lich",quantity:1,zone:"mainDeck",pageLowestPrice:12.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480400/65b043858c8e4-vj8a3-go1q7-bfea4236c6d6078eec442ec802605fc9.jpg",pageManaCostSymbols:["3","B","G"],pageNamePt:"Lich do Reino Subterr\xE2neo",enrichment:{name:"Underrealm Lich",typeLine:"Creature \u2014 Zombie Elf Shaman",colorIdentity:["B","G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"30c94b1b-35be-4c98-b279-80d95b28201e",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30c94b1b-35be-4c98-b279-80d95b28201e.jpg?1783912513"},enrichmentStatus:"ok"},{id:"demo-card-28",name:"Maralen, Fae Ascendant",quantity:1,zone:"mainDeck",pageLowestPrice:1.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696007ac0366e-69j2v-s063z-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Maralen, Fae Ascendant",enrichment:{name:"Maralen, Fae Ascendant",typeLine:"Legendary Creature \u2014 Elf Faerie Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"c50f5408-5b5c-41dc-807e-136233403a09",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c50f5408-5b5c-41dc-807e-136233403a09.jpg?1783904406"},enrichmentStatus:"ok"},{id:"demo-card-29",name:"Selfless Safewright",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d7295dcea9-rvxkh-yi75r-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["3","G","G"],pageNamePt:"Selfless Safewright",enrichment:{name:"Selfless Safewright",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"ac95b1c3-9eb2-4f80-bb32-72b36817d622",imageUrl:"https://cards.scryfall.io/normal/front/a/c/ac95b1c3-9eb2-4f80-bb32-72b36817d622.jpg?1783904421"},enrichmentStatus:"ok"},{id:"demo-card-30",name:"Disciple of Freyalise",quantity:1,zone:"mainDeck",pageLowestPrice:10.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664e55891239a-s6ueb-fpbyx-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["3","G","G","G"],pageNamePt:"Disc\xEDpula de Freyalise",enrichment:{name:"Disciple of Freyalise // Garden of Freyalise",typeLine:"Creature \u2014 Elf Druid // Land",colorIdentity:["G"],cmc:6,layout:"modal_dfc",legalInCommander:!0,scryfallId:"a8e9ea5a-5e10-4b77-baef-0352ff035483",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e9ea5a-5e10-4b77-baef-0352ff035483.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-31",name:"Thranduil, Sindarin Liege // Silvan Rally",quantity:1,zone:"mainDeck",pageLowestPrice:.66,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6bc1b255414-57fxh-jhilr-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","GU","GU","1","GU","GU"],pageNamePt:"Thranduil, Sindarin Liege // Silvan Rally",enrichment:{name:"Thranduil, Sindarin Liege // Silvan Rally",typeLine:"Legendary Creature \u2014 Elf Noble // Sorcery \u2014 Adventure",colorIdentity:["G","U"],cmc:4,layout:"adventure",legalInCommander:!0,scryfallId:"481870ee-d1f7-421b-86e1-570ea933bbbc",imageUrl:"https://cards.scryfall.io/normal/front/4/8/481870ee-d1f7-421b-86e1-570ea933bbbc.jpg?1785412747"},enrichmentStatus:"ok"},{id:"demo-card-32",name:"Tyvar, Jubilant Brawler",quantity:1,zone:"mainDeck",pageLowestPrice:12.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480158/63d3ad9f1ff41-vsiet-datmu-95760902263d3ad9f1ff8c.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Tyvar, Lutador Jubiloso",enrichment:{name:"Tyvar, Jubilant Brawler",typeLine:"Legendary Planeswalker \u2014 Tyvar",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"66605fe1-9a20-4c95-b53e-1249cedb978b",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995"},enrichmentStatus:"ok"},{id:"demo-card-33",name:"Louisoix's Sacrifice",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480676/683601d96fff3-7lkvi-3mvya-4367d22280db62c2ddd45a0a84121d3e.jpg",pageManaCostSymbols:["U"],pageNamePt:"Louisoix's Sacrifice",enrichment:{name:"Louisoix's Sacrifice",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"4a6976f2-0bd5-449a-8fcf-f5a732ce22c1",imageUrl:"https://cards.scryfall.io/normal/front/4/a/4a6976f2-0bd5-449a-8fcf-f5a732ce22c1.jpg?1783906634"},enrichmentStatus:"ok"},{id:"demo-card-34",name:"Revitalizing Repast",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664f9468cadea-r9h3z-t42cp-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["BG"],pageNamePt:"Refei\xE7\xE3o Revitalizante",enrichment:{name:"Revitalizing Repast // Old-Growth Grove",typeLine:"Instant // Land",colorIdentity:["B","G"],cmc:1,layout:"modal_dfc",legalInCommander:!0,scryfallId:"03522b6b-31ec-4126-8885-5dbb2248688b",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03522b6b-31ec-4126-8885-5dbb2248688b.jpg?1783911227"},enrichmentStatus:"ok"},{id:"demo-card-35",name:"Reclaim",quantity:1,zone:"mainDeck",pageLowestPrice:.09,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/44411/6307ce500bd0b-o8c2g-i0x5w-9060405716307ce500bd52.jpg",pageManaCostSymbols:["G"],pageNamePt:"Restituir",enrichment:{name:"Reclaim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9",imageUrl:"https://cards.scryfall.io/normal/front/8/8/88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9.jpg?1783938318"},enrichmentStatus:"ok"},{id:"demo-card-36",name:"Golgari Charm",quantity:1,zone:"mainDeck",pageLowestPrice:.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db323c213d-kmw70-hpi54-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Amuleto Golgari",enrichment:{name:"Golgari Charm",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9d467e61-bbec-4cea-bd5d-f10555910c9d",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9d467e61-bbec-4cea-bd5d-f10555910c9d.jpg?1783933777"},enrichmentStatus:"ok"},{id:"demo-card-37",name:"Arcane Denial",quantity:1,zone:"mainDeck",pageLowestPrice:9.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b115af25b3-rl2h5-cqist-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Contradi\xE7\xE3o Arcana",enrichment:{name:"Arcane Denial",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"5eb843ef-b223-40d0-a461-54b16d188d0e",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242"},enrichmentStatus:"ok"},{id:"demo-card-38",name:"Counterspell",quantity:1,zone:"mainDeck",pageLowestPrice:8.81,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66df474525acc-6ejt7-ag1t9-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["U","U"],pageNamePt:"Contram\xE1gica",enrichment:{name:"Counterspell",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4f616706-ec97-4923-bb1e-11a69fbaa1f8",imageUrl:"https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630"},enrichmentStatus:"ok"},{id:"demo-card-39",name:"Abrupt Decay",quantity:1,zone:"mainDeck",pageLowestPrice:6.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480450/660c491e03d24-q04s9-h7xc8-eb39f987dd81dad7a11eb7db0dd02d75.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Degenera\xE7\xE3o Abrupta",enrichment:{name:"Abrupt Decay",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a8e328c6-3a84-49cf-a1a3-1d1e5373d274",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e328c6-3a84-49cf-a1a3-1d1e5373d274.jpg?1783936626"},enrichmentStatus:"ok"},{id:"demo-card-40",name:"Exsanguinate",quantity:1,zone:"mainDeck",pageLowestPrice:3.44,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d1f67b855-974zb-2oxwc-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["X","B","B"],pageNamePt:"Dessangrar",enrichment:{name:"Exsanguinate",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"f11d7311-4066-4a5d-ba28-9857fa707a0b",imageUrl:"https://cards.scryfall.io/normal/front/f/1/f11d7311-4066-4a5d-ba28-9857fa707a0b.jpg?1783909073"},enrichmentStatus:"ok"},{id:"demo-card-41",name:"Mana Leak",quantity:1,zone:"mainDeck",pageLowestPrice:.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b5d71e7bc14-stxrd-r2w9s-198835229162b5d71e7bc5b.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Fuga de Mana",enrichment:{name:"Mana Leak",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"179236d9-6fe2-4db6-bdfb-f851e8d531a2",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179236d9-6fe2-4db6-bdfb-f851e8d531a2.jpg?1783921915"},enrichmentStatus:"ok"},{id:"demo-card-42",name:"Midnight Tilling",quantity:1,zone:"mainDeck",pageLowestPrice:.1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695eabd973a33-6rsg3-te8vf-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Midnight Tilling",enrichment:{name:"Midnight Tilling",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"c5112bbf-752c-41e7-9c61-4c81e6a77463",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c5112bbf-752c-41e7-9c61-4c81e6a77463.jpg?1783904434"},enrichmentStatus:"ok"},{id:"demo-card-43",name:"Negate",quantity:1,zone:"mainDeck",pageLowestPrice:.05,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480900/69962818158ac-trmja-qbvey-80df8cb6bc679d01878360ae57f00e66.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Negar",enrichment:{name:"Negate",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"52d58fe4-6070-4022-9cd7-c35a11b44525",imageUrl:"https://cards.scryfall.io/normal/front/5/2/52d58fe4-6070-4022-9cd7-c35a11b44525.jpg?1783904112"},enrichmentStatus:"ok"},{id:"demo-card-44",name:"Lose Focus",quantity:1,zone:"mainDeck",pageLowestPrice:1.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b68ab209ecd-lcr49-j0mzw-210258255160b68ab209f24.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Perder o Foco",enrichment:{name:"Lose Focus",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"985bdb0c-ce6c-4506-8163-76f3b2fdf5fb",imageUrl:"https://cards.scryfall.io/normal/front/9/8/985bdb0c-ce6c-4506-8163-76f3b2fdf5fb.jpg?1783926877"},enrichmentStatus:"ok"},{id:"demo-card-45",name:"Tear Asunder",quantity:1,zone:"mainDeck",pageLowestPrice:2.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480784/686ec36d82091-dhybx-va6le-785a38bd45ce1afce3437167387b001b.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Rasgar em Dois",enrichment:{name:"Tear Asunder",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"e408c673-4a1f-45db-827a-75c501e1b3d6",imageUrl:"https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg?1783906030"},enrichmentStatus:"ok"},{id:"demo-card-46",name:"Grisly Salvage",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc26a8e66-fknqr-gwvd4-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Salvamento Macabro",enrichment:{name:"Grisly Salvage",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"12a90f7a-28df-4017-b221-0e9234ff74a7",imageUrl:"https://cards.scryfall.io/normal/front/1/2/12a90f7a-28df-4017-b221-0e9234ff74a7.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-47",name:"Spider-Sense",quantity:1,zone:"mainDeck",pageLowestPrice:5.85,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480791/68b895ff98723-g7pvb-y8crs-3d26f9e7d29eaf5309e20e3f9fb4ce8d.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Spider-Sense",enrichment:{name:"Spider-Sense",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348"},enrichmentStatus:"ok"},{id:"demo-card-48",name:"Assassin's Trophy",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd9209b4d71-awurs-urlp8-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Trof\xE9u do Assassino",enrichment:{name:"Assassin's Trophy",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757"},enrichmentStatus:"ok"},{id:"demo-card-49",name:"Dihada's Ploy",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b79e105afdd-tj2x0-98eo0-35850437960b79e105b036.jpg",pageManaCostSymbols:["1","U","B"],pageNamePt:"Ardil de Dihada",enrichment:{name:"Dihada's Ploy",typeLine:"Instant",colorIdentity:["B","U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9091e8dc-b546-4b74-9dc9-aef55f60d13a",imageUrl:"https://cards.scryfall.io/normal/front/9/0/9091e8dc-b546-4b74-9dc9-aef55f60d13a.jpg?1783926818"},enrichmentStatus:"ok"},{id:"demo-card-50",name:"Frantic Search",quantity:1,zone:"mainDeck",pageLowestPrice:8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480850/690bc549c5d2b-a6gsn-ajns2-fe263100baf80c78de94db91c0de5646.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Busca Fren\xE9tica",enrichment:{name:"Frantic Search",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"d8c5e52d-57ae-464b-8860-7dd39ebfef64",imageUrl:"https://cards.scryfall.io/normal/front/d/8/d8c5e52d-57ae-464b-8860-7dd39ebfef64.jpg?1783904806"},enrichmentStatus:"ok"},{id:"demo-card-51",name:"Confusticate and Bebother",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6ce655afc1b-ckrh0-y3841-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Confusticate and Bebother",enrichment:{name:"Confusticate and Bebother",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9de48690-e5ae-495a-addf-305f1db7ec21",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9de48690-e5ae-495a-addf-305f1db7ec21.jpg?1785496428"},enrichmentStatus:"ok"},{id:"demo-card-52",name:"Unwind",quantity:1,zone:"mainDeck",pageLowestPrice:3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/425127/5f42441739526-o9vz0f-qd1vfm-32bb90e8976aab5298d5da10fe66f21d.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Desenrolar",enrichment:{name:"Unwind",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"97da6607-9131-4f8b-8af3-63439a59b78b",imageUrl:"https://cards.scryfall.io/normal/front/9/7/97da6607-9131-4f8b-8af3-63439a59b78b.jpg?1783935018"},enrichmentStatus:"ok"},{id:"demo-card-53",name:"Dina's Guidance",quantity:1,zone:"mainDeck",pageLowestPrice:5.59,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d9428ee68d6-zdky5-thf8z-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Dina's Guidance",enrichment:{name:"Dina's Guidance",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"775c1e50-08a4-413f-ab0f-f1c2a79cfe94",imageUrl:"https://cards.scryfall.io/normal/front/7/7/775c1e50-08a4-413f-ab0f-f1c2a79cfe94.jpg?1783903646"},enrichmentStatus:"ok"},{id:"demo-card-54",name:"Buried Alive",quantity:1,zone:"mainDeck",pageLowestPrice:5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dacc66011e-e3y9j-mwlj2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Enterrado Vivo",enrichment:{name:"Buried Alive",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"76878b19-2916-4f3f-bee5-20846bc9e2db",imageUrl:"https://cards.scryfall.io/normal/front/7/6/76878b19-2916-4f3f-bee5-20846bc9e2db.jpg?1783911216"},enrichmentStatus:"ok"},{id:"demo-card-55",name:"Eldritch Evolution",quantity:1,zone:"mainDeck",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480623/67802efc09f3a-jg2x9-2w3xr-09935ff09e9040d2364f5de8eec7de52.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Evolu\xE7\xE3o Arcana",enrichment:{name:"Eldritch Evolution",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"606caf13-c0d3-4a61-9a1a-32f13b6448ab",imageUrl:"https://cards.scryfall.io/normal/front/6/0/606caf13-c0d3-4a61-9a1a-32f13b6448ab.jpg?1783908101"},enrichmentStatus:"ok"},{id:"demo-card-56",name:"Beast Within",quantity:1,zone:"mainDeck",pageLowestPrice:5.24,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b5128bc0b4-0c49l-8x2y7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Fera Interior",enrichment:{name:"Beast Within",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"400b43aa-c1d2-4435-b863-061f43889422",imageUrl:"https://cards.scryfall.io/normal/front/4/0/400b43aa-c1d2-4435-b863-061f43889422.jpg?1783903232"},enrichmentStatus:"ok"},{id:"demo-card-57",name:"Putrefy",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68eb51314-l06ko-rcapj-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Putrificar",enrichment:{name:"Putrefy",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc.jpg?1783904538"},enrichmentStatus:"ok"},{id:"demo-card-58",name:"Thirst for Discovery",quantity:1,zone:"mainDeck",pageLowestPrice:.39,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479876/6182cfc54c821-estij-s1h82-20362979276182cfc54c865.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Descoberta",enrichment:{name:"Thirst for Discovery",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1ea179e9-9c0d-46c1-9ee8-60be68e1f79c",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ea179e9-9c0d-46c1-9ee8-60be68e1f79c.jpg?1783924880"},enrichmentStatus:"ok"},{id:"demo-card-59",name:"Windfall",quantity:1,zone:"mainDeck",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dac7cc5a3a-rbmz6-zxb2r-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sorte Inesperada",enrichment:{name:"Windfall",typeLine:"Sorcery",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ce7113b-08f7-4584-b65f-a7b5caa90c2f",imageUrl:"https://cards.scryfall.io/normal/front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933"},enrichmentStatus:"ok"},{id:"demo-card-60",name:"Thirst for Identity",quantity:1,zone:"mainDeck",pageLowestPrice:.13,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696142e0663fe-4xvnb-crev4-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Thirst for Identity",enrichment:{name:"Thirst for Identity",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"c3949f8c-d1c5-45c2-80ed-a57f4f9af86e",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3949f8c-d1c5-45c2-80ed-a57f4f9af86e.jpg?1783904479"},enrichmentStatus:"ok"},{id:"demo-card-61",name:"Fact or Fiction",quantity:1,zone:"mainDeck",pageLowestPrice:.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480300/64e7a240d6b2b-jzy5w-e6z3g-185354827564e7a240d6b6a.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"Fato ou Fic\xE7\xE3o",enrichment:{name:"Fact or Fiction",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"04588d2f-9e90-4f83-b85e-67e4bc222a62",imageUrl:"https://cards.scryfall.io/normal/front/0/4/04588d2f-9e90-4f83-b85e-67e4bc222a62.jpg?1783915701"},enrichmentStatus:"ok"},{id:"demo-card-62",name:"Jarad's Orders",quantity:1,zone:"mainDeck",pageLowestPrice:1.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/326/62714f6edb704-50djm-yns81-145543165562714f6edb74b.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Ordens de Jarad",enrichment:{name:"Jarad's Orders",typeLine:"Sorcery",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"c59171ce-7dc6-4dd9-a124-3c2c3028d93d",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c59171ce-7dc6-4dd9-a124-3c2c3028d93d.jpg?1783940337"},enrichmentStatus:"ok"},{id:"demo-card-63",name:"Diabolic Tutor",quantity:1,zone:"mainDeck",pageLowestPrice:2.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dad026d2e6-nxh97-dplxg-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B","B"],pageNamePt:"Tutor Diab\xF3lico",enrichment:{name:"Diabolic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d650dd8c-edd8-44e4-ae95-aaaf84557a72",imageUrl:"https://cards.scryfall.io/normal/front/d/6/d650dd8c-edd8-44e4-ae95-aaaf84557a72.jpg?1783936288"},enrichmentStatus:"ok"},{id:"demo-card-64",name:"Harmonized Crescendo",quantity:1,zone:"mainDeck",pageLowestPrice:1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d729101702-1mxdo-4rlqb-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["4","U","U"],pageNamePt:"Harmonized Crescendo",enrichment:{name:"Harmonized Crescendo",typeLine:"Instant",colorIdentity:["U"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"2715e0c0-9913-4bea-9a42-ad1164f6130a",imageUrl:"https://cards.scryfall.io/normal/front/2/7/2715e0c0-9913-4bea-9a42-ad1164f6130a.jpg?1783904488"},enrichmentStatus:"ok"},{id:"demo-card-65",name:"Kindred Dominance",quantity:1,zone:"mainDeck",pageLowestPrice:19.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1168ee48e-295zn-wvrj7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["5","B","B"],pageNamePt:"Domin\xE2ncia da Estirpe",enrichment:{name:"Kindred Dominance",typeLine:"Sorcery",colorIdentity:["B"],cmc:7,layout:"normal",legalInCommander:!0,scryfallId:"f6cd7c08-f5d4-4bdc-a254-809d900b0fc3",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f6cd7c08-f5d4-4bdc-a254-809d900b0fc3.jpg?1783903243"},enrichmentStatus:"ok"},{id:"demo-card-66",name:"Dig Through Time",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd914f13066-l309u-s5bk7-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["6","U","U"],pageNamePt:"Revirar o Tempo",enrichment:{name:"Dig Through Time",typeLine:"Instant",colorIdentity:["U"],cmc:8,layout:"normal",legalInCommander:!0,scryfallId:"020939d6-72f0-4aa0-9ac2-d16cc896cd7f",imageUrl:"https://cards.scryfall.io/normal/front/0/2/020939d6-72f0-4aa0-9ac2-d16cc896cd7f.jpg?1783903792"},enrichmentStatus:"ok"},{id:"demo-card-67",name:"Sol Ring",quantity:1,zone:"mainDeck",pageLowestPrice:7.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e060f84-sencv-to1e9-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["1"],pageNamePt:"Anel Solar",enrichment:{name:"Sol Ring",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"91fdb56b-54d5-4272-8319-505ff987fe9b",imageUrl:"https://cards.scryfall.io/normal/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.jpg?1783903215"},enrichmentStatus:"ok"},{id:"demo-card-68",name:"Swiftfoot Boots",quantity:1,zone:"mainDeck",pageLowestPrice:11.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b128467b04-qug4s-1u5do-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Botas P\xE9-ligeiro",enrichment:{name:"Swiftfoot Boots",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"03f7e9fc-8e59-45c1-90fc-1d04d929b292",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03f7e9fc-8e59-45c1-90fc-1d04d929b292.jpg?1785759388"},enrichmentStatus:"ok"},{id:"demo-card-69",name:"Lightning Greaves",quantity:1,zone:"mainDeck",pageLowestPrice:24.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1273828fb-g2zxj-6ln8s-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Grevas Faiscantes",enrichment:{name:"Lightning Greaves",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b61634ae-05be-4b56-8ebb-9d4ade902e42",imageUrl:"https://cards.scryfall.io/normal/front/b/6/b61634ae-05be-4b56-8ebb-9d4ade902e42.jpg?1783903217"},enrichmentStatus:"ok"},{id:"demo-card-70",name:"Arcane Signet",quantity:1,zone:"mainDeck",pageLowestPrice:4.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90dea71cc-zfsq6-2lsrw-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["2"],pageNamePt:"Sinete Arcano",enrichment:{name:"Arcane Signet",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd.jpg?1783903222"},enrichmentStatus:"ok"},{id:"demo-card-71",name:"Umbral Mantle",quantity:1,zone:"mainDeck",pageLowestPrice:36.79,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/186/5f424339d123d-3o9md4-r6cyk9-eda80a3d5b344bc40f3bc04f65b7a357.jpg",pageManaCostSymbols:["3"],pageNamePt:"Manto Umbral",enrichment:{name:"Umbral Mantle",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"10e35711-aec9-4024-a2a6-9efff8c71df2",imageUrl:"https://cards.scryfall.io/normal/front/1/0/10e35711-aec9-4024-a2a6-9efff8c71df2.jpg?1783942708"},enrichmentStatus:"ok"},{id:"demo-card-72",name:"Wirewood Lodge",quantity:1,zone:"mainDeck",pageLowestPrice:15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/205/5f424345c959f-c06b39-6bl8fz-6faa8040da20ef399b63a72d0e4ab575.jpg",pageNamePt:"Cabana de Wirewood",enrichment:{name:"Wirewood Lodge",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"15a92571-1409-40c3-84c3-da01d6f1b104",imageUrl:"https://cards.scryfall.io/normal/front/1/5/15a92571-1409-40c3-84c3-da01d6f1b104.jpg?1783938770"},enrichmentStatus:"ok"},{id:"demo-card-73",name:"Path of Ancestry",quantity:1,zone:"mainDeck",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1362955f3-kbwmc-hl2wv-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Caminho da Ascend\xEAncia",enrichment:{name:"Path of Ancestry",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b1aaa7b0-1cac-4a92-b880-7ef1ac00618f",imageUrl:"https://cards.scryfall.io/normal/front/b/1/b1aaa7b0-1cac-4a92-b880-7ef1ac00618f.jpg?1785759407"},enrichmentStatus:"ok"},{id:"demo-card-74",name:"Woodland Cemetery",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92dece4c0-3wv0a-lfc7u-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Cemit\xE9rio da Floresta",enrichment:{name:"Woodland Cemetery",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8",imageUrl:"https://cards.scryfall.io/normal/front/4/d/4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8.jpg?1783903713"},enrichmentStatus:"ok"},{id:"demo-card-75",name:"Yavimaya Coast",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92e070809-6jy71-rz7kp-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Costa de Yavimaya",enrichment:{name:"Yavimaya Coast",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f4c1500b-1f4c-4d33-810c-25e3bb0a4666",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f4c1500b-1f4c-4d33-810c-25e3bb0a4666.jpg?1783903712"},enrichmentStatus:"ok"},{id:"demo-card-76",name:"Elven Passage",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db14f602-olw7t-sv758-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elven Passage",enrichment:{name:"Elven Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dd1fd2ab-2565-4798-a832-fc849df82f74",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd1fd2ab-2565-4798-a832-fc849df82f74.jpg?1785323319"},enrichmentStatus:"ok"},{id:"demo-card-77",name:"Elvenking's Halls",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db2ceca0-es14d-peqbd-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elvenking's Halls",enrichment:{name:"Elvenking's Halls",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"cd477096-41b1-4907-9cb3-852cb22c9ba2",imageUrl:"https://cards.scryfall.io/normal/front/c/d/cd477096-41b1-4907-9cb3-852cb22c9ba2.jpg?1785323590"},enrichmentStatus:"ok"},{id:"demo-card-78",name:"Forest",quantity:6,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f4244313d7fe-tbduo7-zfwcpv-cee631121c2ec9232f3a2f028ad5c89b.jpg",pageNamePt:"Floresta",enrichment:{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dce15387-4114-4b3e-91aa-5b42b45c44ac",imageUrl:"https://cards.scryfall.io/normal/front/d/c/dce15387-4114-4b3e-91aa-5b42b45c44ac.jpg?1785981675"},enrichmentStatus:"ok"},{id:"demo-card-79",name:"Island",quantity:5,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424431e5c5b-5xrhej-hu0a89-5b69b9cb83065d403869739ae7f0995e.jpg",pageNamePt:"Ilha",enrichment:{name:"Island",typeLine:"Basic Land \u2014 Island",colorIdentity:["U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f3cc07cd-cc79-4745-b0b7-eade60175cc3",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3cc07cd-cc79-4745-b0b7-eade60175cc3.jpg?1785981645"},enrichmentStatus:"ok"},{id:"demo-card-80",name:"Tangled Islet",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92c999a0a-ur17g-01gcz-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Ilhota Emaranhada",enrichment:{name:"Tangled Islet",typeLine:"Land \u2014 Forest Island",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"bb1920f1-aab3-4066-8be9-029102886d03",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bb1920f1-aab3-4066-8be9-029102886d03.jpg?1783903717"},enrichmentStatus:"ok"},{id:"demo-card-81",name:"Vineglimmer Snarl",quantity:1,zone:"mainDeck",pageLowestPrice:1.54,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92d82bc0a-g40zm-0ugkh-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Liame da Luminovinha",enrichment:{name:"Vineglimmer Snarl",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"445bd162-b523-45f4-83d0-ffc702fc1fac",imageUrl:"https://cards.scryfall.io/normal/front/4/4/445bd162-b523-45f4-83d0-ffc702fc1fac.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-82",name:"Swamp",quantity:4,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424436a658a-0okjn9-47a69p-b337e84de8752b27eda3a12363109e80.jpg",pageNamePt:"P\xE2ntano",enrichment:{name:"Swamp",typeLine:"Basic Land \u2014 Swamp",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b7387103-1df1-4fd0-9e91-1544509792c7",imageUrl:"https://cards.scryfall.io/normal/front/b/7/b7387103-1df1-4fd0-9e91-1544509792c7.jpg?1785981659"},enrichmentStatus:"ok"},{id:"demo-card-83",name:"Rogue's Passage",quantity:1,zone:"mainDeck",pageLowestPrice:1.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92b762dc2-jq4au-7jl3p-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Passagem do Ladino",enrichment:{name:"Rogue's Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4493b62b-f354-47ff-9dcf-cc6e29de77c6",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4493b62b-f354-47ff-9dcf-cc6e29de77c6.jpg?1785497634"},enrichmentStatus:"ok"},{id:"demo-card-84",name:"Hinterland Harbor",quantity:1,zone:"mainDeck",pageLowestPrice:3.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b135c63659-7h1ny-xhcqa-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Porto do Interior",enrichment:{name:"Hinterland Harbor",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"892451a1-5527-4857-84f8-62028d147489",imageUrl:"https://cards.scryfall.io/normal/front/8/9/892451a1-5527-4857-84f8-62028d147489.jpg?1783903199"},enrichmentStatus:"ok"},{id:"demo-card-85",name:"Llanowar Wastes",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd929bbb94b-a4dil-ofsw3-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Regi\xF5es Agrestes de Llanowar",enrichment:{name:"Llanowar Wastes",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"266316d3-3bbc-4283-aab8-69629855909f",imageUrl:"https://cards.scryfall.io/normal/front/2/6/266316d3-3bbc-4283-aab8-69629855909f.jpg?1783903726"},enrichmentStatus:"ok"},{id:"demo-card-86",name:"Temple of Mystery",quantity:1,zone:"mainDeck",pageLowestPrice:.47,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92ce8451f-x25ms-6qwf5-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Templo do Mist\xE9rio",enrichment:{name:"Temple of Mystery",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"258077cf-edef-40fe-ab46-03c965ebe990",imageUrl:"https://cards.scryfall.io/normal/front/2/5/258077cf-edef-40fe-ab46-03c965ebe990.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-87",name:"Evolving Wilds",quantity:1,zone:"mainDeck",pageLowestPrice:.06,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b134dd0286-9az3v-w5ybi-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Terras em Desenvolvimento",enrichment:{name:"Evolving Wilds",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"c0318a48-30e4-4ef7-be3d-5e561c5ce428",imageUrl:"https://cards.scryfall.io/normal/front/c/0/c0318a48-30e4-4ef7-be3d-5e561c5ce428.jpg?1783903203"},enrichmentStatus:"ok"},{id:"demo-card-88",name:"Command Tower",quantity:1,zone:"mainDeck",pageLowestPrice:1.57,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e1ecee6-mqrtn-i3tse-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Torre de Comando",enrichment:{name:"Command Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"0548fb60-c843-4f8f-a029-6f10efc63a41",imageUrl:"https://cards.scryfall.io/normal/front/0/5/0548fb60-c843-4f8f-a029-6f10efc63a41.jpg?1783903206"},enrichmentStatus:"ok"},{id:"demo-card-89",name:"Analyze the Pollen",quantity:1,zone:"maybeboard",pageLowestPrice:2.52,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480392/65a6ec043713c-l2pxs-gwyih-c30f2eb234aa0038a1a2f2d3f9ea5c9c.jpg",pageManaCostSymbols:["G"],pageNamePt:"Analisar o P\xF3len",enrichment:{name:"Analyze the Pollen",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"5563967f-09fd-4ccf-8892-4dd0c2544c98",imageUrl:"https://cards.scryfall.io/normal/front/5/5/5563967f-09fd-4ccf-8892-4dd0c2544c98.jpg?1783912872"},enrichmentStatus:"ok"},{id:"demo-card-90",name:"Elves of Deep Shadow",quantity:1,zone:"maybeboard",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/225/5f424367c7f30-lytngh-aeksl5-87f5dbd386107733b6e9c28afac2fd25.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos das Sombras Profundas",enrichment:{name:"Elves of Deep Shadow",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6040ba5e-7042-4095-9000-89bcb8ce1ea6",imageUrl:"https://cards.scryfall.io/normal/front/6/0/6040ba5e-7042-4095-9000-89bcb8ce1ea6.jpg?1783940403"},enrichmentStatus:"ok"},{id:"demo-card-91",name:"Turn the Earth",quantity:1,zone:"maybeboard",pageLowestPrice:.3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479864/61378f0a0d10b-v8o5g-7rsa5-14673340061378f0a0d14a.jpg",pageManaCostSymbols:["G"],pageNamePt:"Revirar a Terra",enrichment:{name:"Turn the Earth",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"34076a93-9e8f-45d4-a1d7-31f40210a5b6",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34076a93-9e8f-45d4-a1d7-31f40210a5b6.jpg?1783925569"},enrichmentStatus:"ok"},{id:"demo-card-92",name:"Autumn's Veil",quantity:1,zone:"maybeboard",pageLowestPrice:2.7,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b49df5-o2ftwz-8vg0li-82aa4b0af34c2313a562076992e50aa3.jpg",pageManaCostSymbols:["G"],pageNamePt:"V\xE9u do Outono",enrichment:{name:"Autumn's Veil",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"b911fee0-c30b-4d68-a9e2-61c40ece68b0",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b911fee0-c30b-4d68-a9e2-61c40ece68b0.jpg?1783941063"},enrichmentStatus:"ok"},{id:"demo-card-93",name:"Auroral Procession",quantity:1,zone:"maybeboard",pageLowestPrice:.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480677/67dc631e7718c-e3mgl-vid1f-a9023aa77338fee36e1df9aa24ccc360.jpg",pageManaCostSymbols:["G","U"],pageNamePt:"Auroral Procession",enrichment:{name:"Auroral Procession",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"672f94ad-65d6-4c7d-925d-165ef264626f",imageUrl:"https://cards.scryfall.io/normal/front/6/7/672f94ad-65d6-4c7d-925d-165ef264626f.jpg?1783907327"},enrichmentStatus:"ok"},{id:"demo-card-94",name:"Urborg Elf",quantity:1,zone:"maybeboard",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/209/5f42435d76b8d-g7sy0w-gwry02-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Elfo de Urborg",enrichment:{name:"Urborg Elf",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1d8521bf-d026-4d26-831e-a2f253307c93",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8521bf-d026-4d26-831e-a2f253307c93.jpg?1783945338"},enrichmentStatus:"ok"},{id:"demo-card-95",name:"Marvin, Murderous Mimic",quantity:1,zone:"maybeboard",pageLowestPrice:18.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480556/66e0798cc0f0c-by5mx-wh481-09903de95ca8edf872f080cad8185917.jpg",pageManaCostSymbols:["2"],pageNamePt:"Marvin, Murderous Mimic",enrichment:{name:"Marvin, Murderous Mimic",typeLine:"Legendary Artifact Creature \u2014 Toy",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"66898970-b99b-48f2-9240-68c301c95500",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66898970-b99b-48f2-9240-68c301c95500.jpg?1783909431"},enrichmentStatus:"ok"},{id:"demo-card-96",name:"Lively Dirge",quantity:1,zone:"maybeboard",pageLowestPrice:16.71,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480447/6605ba84c92b4-x2dsq-ikoyx-8b7348065e7b65eeacb807363ff9592c.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"N\xEAnia Animada",enrichment:{name:"Lively Dirge",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"0c35a0d3-12f7-46f3-a6b3-02a490d45ca0",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0c35a0d3-12f7-46f3-a6b3-02a490d45ca0.jpg?1783911831"},enrichmentStatus:"ok"},{id:"demo-card-97",name:"Ripples of Undeath",quantity:1,zone:"maybeboard",pageLowestPrice:34.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66563cc94ae74-pj6na-swgxa-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Ondula\xE7\xF5es de Morte-Vida",enrichment:{name:"Ripples of Undeath",typeLine:"Enchantment",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a201d1bc-e3fe-4f59-bd48-3683996ac308",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a201d1bc-e3fe-4f59-bd48-3683996ac308.jpg?1783911276"},enrichmentStatus:"ok"},{id:"demo-card-98",name:"Likeness Looter",quantity:1,zone:"maybeboard",pageLowestPrice:9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480293/64dfb3635755b-oi3ef-2x0i9-60163185064dfb363575a6.jpg",pageManaCostSymbols:["U","B"],pageNamePt:"Saqueador de Semblantes",enrichment:{name:"Likeness Looter",typeLine:"Creature \u2014 Faerie Shapeshifter",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"2957472a-825e-4904-b7e8-62bef1cb432d",imageUrl:"https://cards.scryfall.io/normal/front/2/9/2957472a-825e-4904-b7e8-62bef1cb432d.jpg?1783915070"},enrichmentStatus:"ok"},{id:"demo-card-99",name:"Fauna Shaman",quantity:1,zone:"maybeboard",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480040/63656666720b6-6nsm9-bv5at-105385685163656666720fa.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Xam\xE3 da Fauna",enrichment:{name:"Fauna Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b8b906eb-3223-474c-9b74-eda2c280f9c5",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b8b906eb-3223-474c-9b74-eda2c280f9c5.jpg?1783920047"},enrichmentStatus:"ok"},{id:"demo-card-100",name:"Bridgeworks Battle",quantity:1,zone:"maybeboard",pageLowestPrice:3.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/6650e0e290066-b7v4m-l21n5-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Batalha na Ponte Suspensa",enrichment:{name:"Bridgeworks Battle // Tanglespan Bridgeworks",typeLine:"Sorcery // Land",colorIdentity:["G"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"ebef3db0-2b58-4581-a79c-fbca9a059e63",imageUrl:"https://cards.scryfall.io/normal/front/e/b/ebef3db0-2b58-4581-a79c-fbca9a059e63.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-101",name:"Confounding Riddle",quantity:1,zone:"maybeboard",pageLowestPrice:.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480326/653c004cb47c8-6mxya-91zwm-e3bebab5af4cf841773e957a08c286d6.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Charada Confusa",enrichment:{name:"Confounding Riddle",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"f2ae23db-c391-402c-9568-65447cada66e",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f2ae23db-c391-402c-9568-65447cada66e.jpg?1783913798"},enrichmentStatus:"ok"},{id:"demo-card-102",name:"Thirst for Meaning",quantity:1,zone:"maybeboard",pageLowestPrice:.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66e09c28c2f1b-6mvea-dojfr-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Significado",enrichment:{name:"Thirst for Meaning",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"b91bd773-b36b-4a7a-a9e4-3a07cff90646",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b91bd773-b36b-4a7a-a9e4-3a07cff90646.jpg?1783909622"},enrichmentStatus:"ok"},{id:"demo-card-103",name:"Dark Tutelage",quantity:1,zone:"maybeboard",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b35eee-ym4etd-5u6plq-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Tutela Sombria",enrichment:{name:"Dark Tutelage",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ec3dd9f-3969-4fd7-97f7-e9868eb19a64",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9ec3dd9f-3969-4fd7-97f7-e9868eb19a64.jpg?1783941817"},enrichmentStatus:"ok"},{id:"demo-card-104",name:"Silundi Vision",quantity:1,zone:"maybeboard",pageLowestPrice:4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479816/5f5657febce7f-l9whf-janc5-17443137605f5657febcec8.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Vis\xE3o de Silundi",enrichment:{name:"Silundi Vision // Silundi Isle",typeLine:"Instant // Land",colorIdentity:["U"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"11568cdf-6148-494c-8b98-f5ca5797d775",imageUrl:"https://cards.scryfall.io/normal/front/1/1/11568cdf-6148-494c-8b98-f5ca5797d775.jpg?1783929393"},enrichmentStatus:"ok"},{id:"demo-card-105",name:"Oakhame Adversary",quantity:1,zone:"maybeboard",pageLowestPrice:.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db21d9eefa-fq71c-r8ct3-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Advers\xE1rio de Carvalh\xE2ndia",enrichment:{name:"Oakhame Adversary",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"9fb4e77f-e189-4ad3-9fca-8da04289e396",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fb4e77f-e189-4ad3-9fca-8da04289e396.jpg?1783932606"},enrichmentStatus:"ok"},{id:"demo-card-106",name:"Gifts Ungiven",quantity:1,zone:"maybeboard",pageLowestPrice:20,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b1dfdcd6b95-4y1vu-q24yo-213157069562b1dfdcd6bde.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"D\xE1diva Retirada",enrichment:{name:"Gifts Ungiven",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"cc950b6c-0346-4939-b36b-9f10a75f7a32",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc950b6c-0346-4939-b36b-9f10a75f7a32.jpg?1783921916"},enrichmentStatus:"ok"},{id:"demo-card-107",name:"Final Parting",quantity:1,zone:"maybeboard",pageLowestPrice:5.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480263/64bac362d6605-5ugzv-gurhi-134797155264bac362d664f.jpg",pageManaCostSymbols:["3","B","B"],pageNamePt:"Despedida Final",enrichment:{name:"Final Parting",typeLine:"Sorcery",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"94f24b7c-4952-4abc-aaba-22a529012468",imageUrl:"https://cards.scryfall.io/normal/front/9/4/94f24b7c-4952-4abc-aaba-22a529012468.jpg?1783915675"},enrichmentStatus:"ok"},{id:"demo-card-108",name:"Izoni, Thousand-Eyed",quantity:1,zone:"maybeboard",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480483/665a046b70729-iyz5a-ldofe-2d207dccf740160b346964cd929616a2.jpg",pageManaCostSymbols:["2","B","B","G","G"],pageNamePt:"Izoni dos Mil Olhos",enrichment:{name:"Izoni, Thousand-Eyed",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"75955b0e-12d6-40ba-aab5-b7b7e2bde121",imageUrl:"https://cards.scryfall.io/normal/front/7/5/75955b0e-12d6-40ba-aab5-b7b7e2bde121.jpg?1783934132"},enrichmentStatus:"ok"}];function Gg(){return qg.map(e=>({...e}))}function Vg(){let[e,t]=(0,lu.useState)(()=>Gg()),n=Fg,[r,a]=(0,lu.useState)();function o(p,g){let h=Rg(e,p,g);if(h.error){a({zone:g,message:h.error});return}a(void 0),t(h.cards)}function i(p,g){t(h=>Mg(h,p,g))}function l(p,g){t(h=>Tg(h,p,g))}function s(p){t(g=>Ug(g,p))}function c(p,g,h){t(v=>Ag(v,p,g,h))}function f(){t(p=>Og(p))}return{cards:e,pageStatus:"ok",format:n,zoneError:r,moveCard:o,setQuantity:i,setPrice:l,removeCard:s,reorderWithinGroup:c,clearCustomOrder:f}}var gl=P(de(),1);var $g="c500NameLanguagePreference",lb=new nl;function sb(e){return e==="en"||e==="pt"}function Wg(e=lb){let[t,n]=(0,gl.useState)("en");(0,gl.useEffect)(()=>{let a=!1;return e.get($g).then(o=>{a||!sb(o)||n(o)}),()=>{a=!0}},[e]);function r(a){n(a),e.set($g,a)}return{language:t,setLanguage:r}}var oe=P(R(),1),cb=new tl;function Hg(){let{cards:e,format:t,zoneError:n,moveCard:r,setQuantity:a,setPrice:o,removeCard:i,reorderWithinGroup:l,clearCustomOrder:s}=Vg(),{language:c,setLanguage:f}=Wg(cb),[p,g]=(0,ct.useState)("list"),[h,v]=(0,ct.useState)("type"),[y,S]=(0,ct.useState)("cmc"),[d,u]=(0,ct.useState)(c),[m,b]=(0,ct.useState)(""),[k,C]=(0,ct.useState)(),[x,I]=(0,ct.useState)(new Set),[E,D]=(0,ct.useState)(),N=(0,ct.useCallback)(()=>D(void 0),[]),ge=(0,ct.useCallback)((H,M,ie)=>D({card:H,x:M,y:ie}),[]);function F(H){I(M=>{let ie=new Set(M);return ie.has(H)?ie.delete(H):ie.add(H),ie})}let{budget:ue,cardCount:Mt,legality:Pn}=og(e,t),he=e.some(H=>H.customOrder!==void 0);function rr(H){C(H.active.data.current?.card)}function Ye(H,M){r(H,M);let ie=M==="comandante"||M==="comandanteParceiro"?"mainDeck":M;I(ut=>{if(!ut.has(ie))return ut;let Yt=new Set(ut);return Yt.delete(ie),Yt})}function En(H){C(void 0);let M=Zm(H,e,h,y,d,el(H.active.rect?.current?.translated,H.over?.rect,p==="visual"));M.kind==="move"?(Ye(M.cardId,M.toZone),M.place&&l(M.place.groupingAxis,M.place.groupKey,M.place.orderedCardIds)):M.kind==="reorder"&&l(M.groupingAxis,M.groupKey,M.orderedCardIds)}return(0,oe.jsxs)("div",{className:"c500-tab",children:[(0,oe.jsxs)("header",{className:"c500-tab__header",children:[(0,oe.jsx)("h1",{className:"c500-tab__wordmark",children:"Deckbuilder Enhancer"}),(0,oe.jsx)("span",{className:"c500-demo__badge",children:"Live Demo"})]}),(0,oe.jsx)("div",{className:"c500-deckbar",children:(0,oe.jsxs)("div",{className:"c500-deckbar__title",children:[(0,oe.jsx)("span",{className:"c500-deckbar__name",children:"Deck de demonstra\xE7\xE3o"}),(0,oe.jsx)("span",{className:"c500-deckbar__format",children:t.label})]})}),(0,oe.jsxs)("div",{className:"c500-tab__body",children:[(0,oe.jsx)(_g,{filterText:m,onFilterTextChange:b,viewMode:p,onViewModeChange:g,groupingAxis:h,onGroupingAxisChange:v,sortAxis:y,onSortAxisChange:H=>{H!==y&&he&&s(),S(H),u(c)},showResync:y==="name"&&d!==c||he,onResync:()=>{u(c),he&&s()},nameLanguage:c,onNameLanguageChange:f}),(0,oe.jsxs)(Mm,{collisionDetection:vm,onDragStart:rr,onDragEnd:En,onDragCancel:()=>C(void 0),children:[(0,oe.jsx)(Sg,{cards:e,zoneError:n,illegalCardIds:Pn.illegalCardIds,isDeckOverBudget:ue?.isOverCap??!1,viewMode:p,groupingAxis:h,sortAxis:y,sortNameLanguage:d,nameLanguage:c,filterText:m,collapsedZones:x,onToggleCollapse:F,onQuantityChange:a,onRemoveCard:i,onPriceChange:o,onCardContextMenu:ge}),(0,oe.jsx)(Om,{}),(0,oe.jsx)(Um,{dropAnimation:null,children:k&&(p==="visual"?(0,oe.jsx)(fl,{card:k,nameLanguage:c,dragOverlay:!0,className:"c500-drag-overlay"}):(0,oe.jsx)(dl,{card:k,nameLanguage:c,dragOverlay:!0,className:"c500-drag-overlay"}))})]})]}),E&&(0,oe.jsx)(ug,{card:E.card,x:E.x,y:E.y,nameLanguage:c,onMove:Ye,onRemove:E.card.zone==="comandante"?void 0:i,onClose:N}),(0,oe.jsx)(zg,{status:{budget:ue,cardCount:Mt,legality:Pn,format:t}})]})}var Qg=`/*\r
  Design system for the Commander 500 deckbuilder.\r
\r
  Concept: native to LigaMagic, branded CMD500 (ligamagic-visual-identity).\r
  The deckbuilder renders on LigaMagic's own deck page and hands off to its\r
  editor to save, so it speaks the site's visual language: a white canvas,\r
  light gray surfaces and hairlines, near-black text, LigaMagic's orange as\r
  the primary accent, its green for positive status and its red for errors,\r
  in Open Sans. Only values are matched (colors, the font family name,\r
  radii, sizes); no LigaMagic stylesheet, logo or icon is used, and the\r
  header carries CMD500's own name and mark.\r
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
  same hue (--c500-primary-strong) for small text and small-label buttons.\r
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
  --c500-text: #212529;\r
  /* LigaMagic's #6c757d, darkened slightly so it holds 4.5:1 on --c500-bg-raised. */\r
  --c500-text-soft: #5f666d;\r
  --c500-bg: #ffffff;\r
  --c500-bg-raised: #f7f7f7;\r
  --c500-bg-hover: #f0f0f0;\r
  --c500-line: #dee2e6;\r
  /* Input and secondary-button borders, as on LigaMagic's own forms. */\r
  --c500-line-strong: #ced4da;\r
\r
  /* LigaMagic orange. --c500-primary is the exact site color (header bar,\r
     focus rings, active indicators); --c500-primary-strong and its hover\r
     carry small white labels at >=4.5:1. */\r
  --c500-primary: #ff5a00;\r
  --c500-primary-strong: #c74600;\r
  --c500-primary-hover: #b84100;\r
  --c500-focus-ring: 0 0 0 0.2rem rgba(255, 90, 0, 0.35);\r
\r
  /* Status: LigaMagic's green and red. Text uses the darker green; the\r
     brighter green (LigaMagic's #22b14c, nudged darker to reach 3:1 on white) is for non-text fills such as gauge arcs and dots. Red is\r
     Bootstrap's darker danger shade so it holds 4.5:1 on --c500-bg-raised. */\r
  --c500-status-good: #137430;\r
  --c500-status-good-fill: #1a9641;\r
  --c500-status-bad: #c82333;\r
  --c500-status-warn: #b07800;\r
  --c500-status-good-soft: rgba(34, 177, 76, 0.12);\r
  --c500-status-bad-soft: rgba(220, 53, 69, 0.1);\r
\r
  /*\r
    Mana-identity colors for rails and the "Cor" chart, tuned for a white\r
    canvas and validated with the dataviz skill's palette validator in chart\r
    order (C, W, U, B, R, G, multicolor, lands): every hue >=3:1 against\r
    white, adjacent pairs >=15 \u0394E for normal vision and >=8 under color-\r
    vision deficiencies. Colorless is a deliberate gray (it means "no\r
    color"); the chart's text labels carry its identity.\r
  */\r
  --c500-mana-c: #6c707a;\r
  --c500-mana-w: #b2843a;\r
  --c500-mana-u: #3383d8;\r
  --c500-mana-b: #66417e;\r
  --c500-mana-r: #c33b27;\r
  --c500-mana-g: #16907f;\r
  --c500-mana-gold: #9c8400;\r
  /* Terrenos (deck-analytics's dedicated land bucket). */\r
  --c500-mana-land: #924a18;\r
\r
  /* Card prices: near-black like LigaMagic's own price columns, so the\r
     orange stays reserved for actions and the over-budget red stands out. */\r
  --c500-price: #212529;\r
\r
  --c500-radius: 0.25rem;\r
  --c500-radius-card: 8px;\r
  --c500-shadow-menu: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);\r
\r
  /* LigaMagic's typeface. The page already loads it; @font-face rules from\r
     the document apply inside the shadow tree, so the extension never\r
     fetches it. The system stack is the fallback. */\r
  --c500-font-body: "Open Sans", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;\r
\r
  /* Approximate rendered height of the sticky deck bar (.c500-deckbar),\r
     used to offset the sticky side column so it clears the bar. */\r
  --c500-bar-height: 64px;\r
  /* One height for every control in the deck bar and toolbar: search,\r
     filter, selects, toggles and "Salvar". */\r
  --c500-control-height: 32px;\r
  /* The fixed footer's height (.c500-footer). */\r
  --c500-footer-height: 56px;\r
\r
  color-scheme: light;\r
}\r
\r
/* ---------- Card rows (deck-organizer / card-visual-view, List mode) ---------- */\r
\r
.c500-card {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 6px 8px;\r
  border-radius: 0;\r
  background: var(--c500-bg);\r
  margin-bottom: 0;\r
  cursor: grab;\r
  border: none;\r
  border-bottom: 1px solid var(--c500-bg-hover);\r
  font-size: 14px;\r
  /* Without these, a pointer-down-and-move on the row starts the browser's\r
     native text/drag selection instead of dnd-kit's drag gesture. */\r
  user-select: none;\r
  -webkit-user-select: none;\r
  touch-action: none;\r
}\r
\r
.c500-card:hover {\r
  background: var(--c500-bg-raised);\r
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
.c500-card--dragging {\r
  opacity: 0;\r
  pointer-events: none;\r
}\r
\r
/*\r
  The DragOverlay clone (deck-organizer's drag visual feedback): a\r
  semi-transparent card that follows the pointer, reading as "lifted" off\r
  the list via a slight scale-up and shadow, distinct from the dimmed\r
  in-place original (.c500-card--dragging) it floats above.\r
*/\r
.c500-drag-overlay {\r
  opacity: 0.85;\r
  cursor: grabbing;\r
  box-shadow: var(--c500-shadow-menu);\r
  border: 1px solid var(--c500-line);\r
  transform: scale(1.03);\r
}\r
\r
/*\r
  Add/remove/edit quantity control for basic lands (deck-organizer), shared\r
  between List and Visual view. Replaces the price field in both, so it\r
  lives in that flex slot rather than needing its own positioning.\r
*/\r
.c500-qty-stepper {\r
  display: flex;\r
  align-items: center;\r
  gap: 4px;\r
  flex-shrink: 0;\r
}\r
\r
.c500-qty-stepper__btn {\r
  width: 18px;\r
  height: 18px;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  border: 1px solid var(--c500-line-strong);\r
  border-radius: var(--c500-radius);\r
  background: var(--c500-bg);\r
  color: var(--c500-text);\r
  font-family: var(--c500-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 13px;\r
  line-height: 1;\r
  cursor: pointer;\r
  flex-shrink: 0;\r
}\r
\r
.c500-qty-stepper__btn:hover {\r
  background: var(--c500-bg-hover);\r
}\r
\r
.c500-qty-stepper__input {\r
  font-family: var(--c500-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 13px;\r
  width: 4ch;\r
  padding: 3px 2px;\r
  text-align: center;\r
  color: var(--c500-text);\r
  background: var(--c500-bg);\r
  border: 1px solid var(--c500-line-strong);\r
  border-radius: var(--c500-radius);\r
  cursor: text;\r
  flex-shrink: 0;\r
}\r
\r
.c500-card__name {\r
  flex: 1;\r
  min-width: 0;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
  font-size: 14px;\r
}\r
\r
.c500-mana-cost {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 2px;\r
  flex-shrink: 0;\r
}\r
\r
.c500-mana-cost__icon {\r
  width: 14px;\r
  height: 14px;\r
  border-radius: 50%;\r
}\r
\r
/* Separates per-face cost groups (double-faced/split/adventure cards) \u2014 the\r
   same "//" LigaMagic's and Scryfall's own names for these cards already use. */\r
.c500-mana-cost__divider {\r
  font-family: var(--c500-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 11px;\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-card__price {\r
  font-family: var(--c500-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 13px;\r
  color: var(--c500-price);\r
  cursor: pointer;\r
  flex-shrink: 0;\r
}\r
\r
.c500-price-input {\r
  font-family: var(--c500-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 13px;\r
  width: 4.6em;\r
  padding: 2px 4px;\r
  text-align: right;\r
  color: var(--c500-text);\r
  background: var(--c500-bg);\r
  border: 1px solid var(--c500-line-strong);\r
  border-radius: var(--c500-radius);\r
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
.c500-card__price--unknown {\r
  color: var(--c500-status-bad);\r
  font-style: italic;\r
}\r
\r
.c500-card__price--over-budget {\r
  color: var(--c500-status-bad);\r
  font-weight: 600;\r
  text-decoration: underline;\r
  text-decoration-style: dotted;\r
  text-underline-offset: 2px;\r
}\r
\r
.c500-card__badge {\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  flex-shrink: 0;\r
}\r
\r
.c500-card__badge--illegal {\r
  background: var(--c500-status-bad);\r
}\r
\r
/*\r
  Card menu button "\u22EE" (deck-organizer): always visible on every row and\r
  tile, at the row's right end; it opens the same menu as a right-click. It\r
  stops pointerdown itself, so pressing it never starts a drag.\r
*/\r
.c500-card__menu {\r
  flex-shrink: 0;\r
  width: 20px;\r
  height: 20px;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  border: none;\r
  border-radius: 50%;\r
  background: transparent;\r
  color: var(--c500-text-soft);\r
  font-size: 16px;\r
  font-weight: 700;\r
  line-height: 1;\r
  cursor: pointer;\r
  transition: background 0.1s ease, color 0.1s ease;\r
}\r
\r
.c500-card__menu:hover,\r
.c500-card__menu:focus-visible {\r
  background: var(--c500-bg-hover);\r
  color: var(--c500-text);\r
}\r
\r
/*\r
  List-mode artwork hover preview (card-visual-view): a floating artwork\r
  card near the pointer, offset right and vertically centered on it so it\r
  never sits directly under the cursor. Reuses the tile art's own\r
  img/placeholder classes for a consistent look with Visual view.\r
*/\r
.c500-hover-preview {\r
  position: fixed;\r
  width: 312px;\r
  height: 445px;\r
  transform: translate(16px, -50%);\r
  border-radius: 8px;\r
  overflow: hidden;\r
  border: 1px solid var(--c500-line);\r
  background: var(--c500-bg);\r
  box-shadow: var(--c500-shadow-menu);\r
  pointer-events: none;\r
  z-index: 2000;\r
}\r
\r
/* ---------- Visual view (card-visual-view) ---------- */\r
\r
.c500-tile {\r
  display: flex;\r
  flex-direction: column;\r
  width: 210px;\r
  border-radius: 8px;\r
  cursor: grab;\r
  user-select: none;\r
  -webkit-user-select: none;\r
  touch-action: none;\r
}\r
\r
/* See .c500-card--dragging's comment \u2014 same reasoning, List/Visual parity. */\r
.c500-tile--dragging {\r
  opacity: 0;\r
  pointer-events: none;\r
}\r
\r
.c500-tile__art {\r
  position: relative;\r
  width: 210px;\r
  height: 294px;\r
  border-radius: var(--c500-radius-card);\r
  overflow: hidden;\r
  border: 1px solid var(--c500-line);\r
  background: var(--c500-bg-raised);\r
}\r
\r
.c500-tile__img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  display: block;\r
}\r
\r
.c500-tile__placeholder {\r
  width: 100%;\r
  height: 100%;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  text-align: center;\r
  padding: 10px;\r
  font-size: 14px;\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-tile__placeholder--unresolved {\r
  font-style: italic;\r
  color: var(--c500-status-bad);\r
}\r
\r
.c500-tile__menu {\r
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
  color: var(--c500-text);\r
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\r
  font-size: 16px;\r
  font-weight: 700;\r
  line-height: 1;\r
  cursor: pointer;\r
  transition: background 0.1s ease, color 0.1s ease;\r
}\r
\r
.c500-tile__menu:hover,\r
.c500-tile__menu:focus-visible {\r
  background: #ffffff;\r
}\r
\r
.c500-tile__price {\r
  font-family: var(--c500-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 13px;\r
  color: var(--c500-price);\r
  cursor: pointer;\r
}\r
\r
.c500-tile-grid {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 10px;\r
  padding: 4px 2px;\r
}\r
\r
/* ---------- Zones (deck-organizer) ---------- */\r
\r
.c500-zone {\r
  border-bottom: 1px solid var(--c500-line);\r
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
.c500-zone__header {\r
  display: grid;\r
  grid-template-columns: 1fr auto 1fr;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 10px 14px 8px;\r
  margin-bottom: 4px;\r
  border-bottom: 1px solid var(--c500-line);\r
  font-family: var(--c500-font-body);\r
  font-size: 16px;\r
  font-weight: 700;\r
  color: var(--c500-text);\r
}\r
\r
.c500-zone__title {\r
  grid-column: 1;\r
  grid-row: 1;\r
  display: flex;\r
  align-items: baseline;\r
  gap: 6px;\r
  min-width: 0;\r
}\r
\r
.c500-zone__count {\r
  font-family: var(--c500-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 12px;\r
  color: var(--c500-text-soft);\r
  font-weight: 400;\r
}\r
\r
.c500-zone__toggle {\r
  grid-column: 3;\r
  grid-row: 1;\r
  justify-self: end;\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 20px;\r
  height: 20px;\r
  border: none;\r
  border-radius: 4px;\r
  background: transparent;\r
  color: var(--c500-text-soft);\r
  cursor: pointer;\r
  flex-shrink: 0;\r
}\r
\r
.c500-zone__toggle:hover {\r
  background: var(--c500-bg-hover);\r
  color: var(--c500-text);\r
}\r
\r
.c500-zone__dropzone {\r
  min-height: 28px;\r
  padding: 0 8px 8px;\r
  border-radius: var(--c500-radius);\r
  transition: background 0.15s ease;\r
}\r
\r
/*\r
  Collapsed zone (zone-collapse-toggle): renders no children, but the\r
  droppable ref stays on this same element (see ZoneSection.tsx) so\r
  cross-zone drag-and-drop into it keeps working. A taller min-height than\r
  the base 28px, plus a dashed outline, keeps it an easy, visibly-still-a-\r
  dropzone target instead of shrinking to a sliver.\r
*/\r
.c500-zone__dropzone--collapsed {\r
  min-height: 36px;\r
  border: 1px dashed var(--c500-line-strong);\r
}\r
\r
.c500-zone__dropzone--active {\r
  background: rgba(255, 90, 0, 0.08);\r
}\r
\r
/*\r
  List view (Moxfield-style): the groups flow through as many ~300px\r
  columns as the card is wide, balanced, so the whole width is used. A\r
  long group continues into the next column rather than leaving the rest\r
  of the card empty; a group title never ends a column, and a row is never\r
  split.\r
*/\r
.c500-zone__dropzone--columns {\r
  column-width: 300px;\r
  column-gap: 24px;\r
  column-fill: balance;\r
}\r
\r
.c500-zone__dropzone--columns .c500-group {\r
  margin-bottom: 12px;\r
}\r
\r
.c500-zone__dropzone--columns .c500-group__label {\r
  break-after: avoid-column;\r
  break-inside: avoid-column;\r
}\r
\r
.c500-zone__dropzone--columns .c500-card {\r
  break-inside: avoid-column;\r
}\r
\r
/* Comandante or Companheiro as a group inside Main Deck: its own drop target. */\r
.c500-group--lead {\r
  border-radius: var(--c500-radius);\r
  transition: background 0.15s ease;\r
}\r
\r
.c500-group--active {\r
  background: rgba(255, 90, 0, 0.08);\r
}\r
\r
/* Mid-drag, the pointer is on a card of another group in the dragged card's\r
   own zone: a drop there changes nothing (a card's group comes from the\r
   card), so the group is greyed with a note beside its title. */\r
.c500-group--blocked {\r
  background: var(--c500-bg-raised);\r
  outline: 1px dashed var(--c500-line-strong);\r
  outline-offset: -1px;\r
}\r
\r
.c500-group--blocked .c500-group__cards,\r
.c500-group--blocked .c500-tile-grid {\r
  opacity: 0.55;\r
}\r
\r
/* The slot a card from another zone opens in its own group there, where\r
   the drop will put it: the same empty space a reorder within a group\r
   leaves, one row (or one tile) tall. */\r
.c500-insert-gap {\r
  height: 34px;\r
  border-bottom: 1px solid var(--c500-bg-hover);\r
  break-inside: avoid-column;\r
}\r
\r
.c500-insert-gap--tile {\r
  /* A tile's width; the grid's flex line stretches it to the tiles' height. */\r
  width: 210px;\r
  height: auto;\r
  min-height: 120px;\r
  border: none;\r
  border-radius: var(--c500-radius);\r
  background: rgba(255, 90, 0, 0.06);\r
}\r
\r
.c500-group__hint {\r
  margin-left: 8px;\r
  font-size: 12px;\r
  font-weight: 400;\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-zone__dropzone--visual .c500-group {\r
  margin-bottom: 8px;\r
}\r
\r
.c500-zone__error {\r
  margin: 0 14px 8px;\r
  padding: 6px 8px;\r
  border-radius: var(--c500-radius);\r
  background: var(--c500-status-bad-soft);\r
  color: var(--c500-status-bad);\r
  font-size: 12px;\r
}\r
\r
/* A group's title, with a rule below it as on Moxfield. */\r
.c500-group__label {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 6px;\r
  font-size: 14px;\r
  font-weight: 700;\r
  color: var(--c500-text);\r
  padding: 8px 8px 4px;\r
  border-bottom: 1px solid var(--c500-line-strong);\r
}\r
\r
.c500-group__count {\r
  font-family: var(--c500-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 11px;\r
  font-weight: 400;\r
  color: var(--c500-text-soft);\r
}\r
\r
/* ---------- Charts (deck-analytics) ---------- */\r
\r
/* The three charts share one compact card (DeckCharts), so the side\r
   column fits in the viewport. A standalone chart keeps its own card. */\r
.c500-chart {\r
  border: 1px solid var(--c500-line);\r
  border-radius: var(--c500-radius-card);\r
  background: var(--c500-bg);\r
  padding: 12px 14px;\r
}\r
\r
.c500-chart__title {\r
  font-family: var(--c500-font-body);\r
  font-size: 16px;\r
  font-weight: 700;\r
  margin-bottom: 10px;\r
  padding-bottom: 8px;\r
  border-bottom: 1px solid var(--c500-line);\r
}\r
\r
.c500-charts {\r
  border: 1px solid var(--c500-line);\r
  border-radius: var(--c500-radius-card);\r
  background: var(--c500-bg);\r
  padding: 8px 12px;\r
}\r
\r
.c500-charts .c500-chart {\r
  border: none;\r
  border-radius: 0;\r
  padding: 0;\r
}\r
\r
.c500-charts .c500-chart + .c500-chart {\r
  margin-top: 8px;\r
}\r
\r
.c500-charts .c500-chart__title {\r
  font-size: 12px;\r
  margin-bottom: 4px;\r
  padding-bottom: 2px;\r
}\r
\r
.c500-charts .c500-chart__rows {\r
  gap: 1px;\r
}\r
\r
.c500-charts .c500-chart__label,\r
.c500-charts .c500-chart__count {\r
  font-size: 11px;\r
  line-height: 15px;\r
}\r
\r
.c500-charts .c500-chart__track {\r
  height: 8px;\r
}\r
\r
.c500-chart__empty {\r
  font-size: 13px;\r
  color: var(--c500-text-soft);\r
  font-style: italic;\r
  margin: 0;\r
}\r
\r
.c500-chart__rows {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
}\r
\r
.c500-chart__row {\r
  display: grid;\r
  grid-template-columns: 64px 1fr 24px;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
.c500-chart__label {\r
  font-size: 12px;\r
  color: var(--c500-text-soft);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.c500-chart__track {\r
  height: 10px;\r
  border-radius: 5px;\r
  background: var(--c500-bg-hover);\r
}\r
\r
.c500-chart__bar {\r
  height: 100%;\r
  min-width: 4px;\r
  border-radius: 5px;\r
  /* Curva/Tipo buckets carry no color-identity meaning, so they fall back to\r
     this neutral hue; Cor buckets set their own color inline (see BarChart). */\r
  background: var(--c500-text-soft);\r
  transition: width 0.2s ease, background 0.2s ease;\r
}\r
\r
.c500-chart__count {\r
  font-family: var(--c500-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 12px;\r
  color: var(--c500-text-soft);\r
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
.c500-tab {\r
  min-height: 100vh;\r
  /* Room for the fixed footer, so the deck's last rows aren't under it. */\r
  padding-bottom: var(--c500-footer-height);\r
  font-family: var(--c500-font-body);\r
  font-size: 14px;\r
  line-height: 1.5;\r
  color: var(--c500-text);\r
  background: var(--c500-bg);\r
}\r
\r
/* Controls never pick up a UA font; focus looks like LigaMagic's inputs. */\r
.c500-tab button,\r
.c500-tab input,\r
.c500-tab select {\r
  font-family: var(--c500-font-body);\r
}\r
\r
.c500-tab input:focus,\r
.c500-tab select:focus,\r
.c500-tab button:focus-visible {\r
  outline: none;\r
  border-color: var(--c500-primary);\r
  box-shadow: var(--c500-focus-ring);\r
}\r
\r
.c500-tab__header {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  flex-wrap: wrap;\r
  padding: 10px 24px;\r
  background: var(--c500-primary);\r
  color: #ffffff;\r
}\r
\r
/* On the orange bar the focus ring needs a white edge to show. */\r
.c500-tab__header input:focus,\r
.c500-tab__header select:focus,\r
.c500-tab__header button:focus-visible {\r
  border-color: #ffffff;\r
  box-shadow: 0 0 0 0.2rem rgba(255, 255, 255, 0.6);\r
}\r
\r
/* The header's title (h1): white bold, large text (>=18.66px bold, so 3:1\r
   on --c500-primary is enough). */\r
.c500-tab__wordmark {\r
  margin: 0;\r
  font-size: 20px;\r
  font-weight: 700;\r
  color: #ffffff;\r
  white-space: nowrap;\r
}\r
\r
.c500-tab__title {\r
  font-family: var(--c500-font-body);\r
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
.c500-visually-hidden {\r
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
/* White chips on the orange bar, orange-strong labels (4.88:1). */\r
.c500-tab__name-language-toggle {\r
  border: 1px solid transparent;\r
  border-radius: var(--c500-radius);\r
  background: var(--c500-bg);\r
  color: var(--c500-primary-strong);\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  padding: 5px 10px;\r
  cursor: pointer;\r
}\r
\r
.c500-tab__name-language-toggle:hover {\r
  background: var(--c500-bg-raised);\r
}\r
\r
/* The demo page's "Live Demo" badge (src/demo/DemoRoot.tsx). */\r
.c500-demo__badge {\r
  margin-left: 4px;\r
  font-size: 12px;\r
  font-weight: 600;\r
  color: var(--c500-primary-strong);\r
  background: var(--c500-bg);\r
  border-radius: var(--c500-radius);\r
  padding: 2px 8px;\r
}\r
\r
/* The footer: whether the deck is valid (budget, card count, legality),\r
   always in view at the bottom of the viewport, with "Ver p\xE1gina original"\r
   at its right end. Fixed inside the host's own stacking context, so\r
   LigaMagic's dialogs still open over it. */\r
.c500-footer {\r
  position: fixed;\r
  left: 0;\r
  right: 0;\r
  bottom: 0;\r
  z-index: 30;\r
  box-sizing: border-box;\r
  height: var(--c500-footer-height);\r
  display: flex;\r
  align-items: center;\r
  gap: 24px;\r
  padding: 0 20px 0 24px;\r
  border-top: 1px solid var(--c500-line);\r
  background: var(--c500-bg);\r
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);\r
  font-family: var(--c500-font-body);\r
  font-size: 14px;\r
  color: var(--c500-text);\r
}\r
\r
.c500-footer__action {\r
  margin-left: auto;\r
}\r
\r
/* "Ver p\xE1gina original": at the footer's right end, in the same spot and\r
   style as the page's "Deckbuilder Enhancer" button (content/open-button.ts),\r
   so the two read as one toggle. White on --c500-primary-strong (4.88:1). */\r
.c500-floating-action {\r
  font: inherit;\r
  font-size: 14px;\r
  font-weight: 600;\r
  line-height: 1;\r
  color: #ffffff;\r
  background: var(--c500-primary-strong);\r
  border: 1px solid var(--c500-primary-strong);\r
  border-radius: 999px;\r
  padding: 10px 16px;\r
  cursor: pointer;\r
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);\r
}\r
\r
.c500-floating-action:hover {\r
  background: var(--c500-primary-hover);\r
  border-color: var(--c500-primary-hover);\r
}\r
\r
.c500-floating-action:focus-visible {\r
  outline: none;\r
  box-shadow: var(--c500-focus-ring), 0 2px 8px rgba(0, 0, 0, 0.25);\r
}\r
\r
/* Right-click menu on a card (CardContextMenu): move to another zone or\r
   remove. Above the hover preview (z-index 2000). */\r
.c500-context-menu {\r
  position: fixed;\r
  z-index: 2100;\r
  min-width: 200px;\r
  max-width: 280px;\r
  padding: 4px 0;\r
  background: var(--c500-bg);\r
  border: 1px solid var(--c500-line);\r
  border-radius: var(--c500-radius);\r
  box-shadow: var(--c500-shadow-menu);\r
  font-size: 13px;\r
}\r
\r
.c500-context-menu__title {\r
  padding: 6px 12px 4px;\r
  font-size: 12px;\r
  font-weight: 700;\r
  color: var(--c500-text-soft);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.c500-context-menu__item {\r
  display: block;\r
  width: 100%;\r
  font: inherit;\r
  text-align: left;\r
  color: var(--c500-text);\r
  background: none;\r
  border: 0;\r
  padding: 6px 12px;\r
  cursor: pointer;\r
}\r
\r
.c500-context-menu__item:hover,\r
.c500-context-menu__item:focus-visible {\r
  outline: none;\r
  background: var(--c500-bg-hover);\r
}\r
\r
.c500-context-menu__item--danger {\r
  color: var(--c500-status-bad);\r
}\r
\r
.c500-context-menu__separator {\r
  height: 1px;\r
  margin: 4px 0;\r
  background: var(--c500-line);\r
}\r
\r
/* Unsaved-changes indicator, save notice and "Salvar no LigaMagic"\r
   (ligamagic-deck-save). */\r
.c500-tab__unsaved,\r
.c500-tab__saved {\r
  font-size: 12px;\r
  font-weight: 600;\r
  padding: 3px 10px;\r
  border-radius: 999px;\r
  white-space: nowrap;\r
  background: var(--c500-bg);\r
}\r
\r
.c500-tab__unsaved {\r
  color: var(--c500-status-bad);\r
}\r
\r
.c500-tab__saved {\r
  color: var(--c500-status-good);\r
}\r
\r
.c500-tab__save {\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  padding: 5px 12px;\r
  border-radius: var(--c500-radius);\r
  border: 1px solid rgba(255, 255, 255, 0.7);\r
  background: var(--c500-primary-strong);\r
  color: #ffffff;\r
  cursor: pointer;\r
  white-space: nowrap;\r
}\r
\r
.c500-tab__save:hover:not(:disabled) {\r
  background: var(--c500-primary-hover);\r
}\r
\r
/* Disabled: a muted white chip rather than a faded orange one, so the\r
   label keeps its contrast. */\r
.c500-tab__save:disabled {\r
  cursor: default;\r
  background: rgba(255, 255, 255, 0.85);\r
  border-color: transparent;\r
  color: var(--c500-text-soft);\r
}\r
\r
/* The deck bar (ligamagic-native-chrome): replaces the orange header inside\r
   the extension, since LigaMagic's own orange header now sits right above\r
   the deckbuilder. White, like LigaMagic's deck header: its "\u2630" menu, the\r
   deck's name in bold and the saved format below it, then the controls.\r
   The demo keeps the orange .c500-tab__header, having no LigaMagic header. */\r
.c500-deckbar {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px 20px;\r
  flex-wrap: wrap;\r
  padding: 10px 24px;\r
  border-bottom: 1px solid var(--c500-line);\r
  background: var(--c500-bg);\r
  /* One bar for the deck and its numbers: it stays visible while the deck\r
     list (routinely ~90-100 rows) scrolls past. Opaque, so nothing shows\r
     through. */\r
  position: sticky;\r
  top: 0;\r
  z-index: 10;\r
}\r
\r
.c500-deckbar > * {\r
  flex-shrink: 0;\r
}\r
\r
.c500-deckbar__title {\r
  display: flex;\r
  flex-direction: column;\r
  min-width: 0;\r
  max-width: 320px;\r
  flex-shrink: 1;\r
  margin-right: auto;\r
}\r
\r
.c500-deckbar__name {\r
  font-size: 18px;\r
  font-weight: 700;\r
  line-height: 1.25;\r
  color: var(--c500-text);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
\r
.c500-deckbar__format {\r
  font-size: 12px;\r
  font-weight: 600;\r
  color: var(--c500-text-soft);\r
}\r
\r
/* On the white bar, chips get a border instead of sitting on orange. */\r
.c500-deckbar .c500-tab__name-language-toggle,\r
.c500-deckbar .c500-search__input,\r
.c500-deckbar .c500-tab__unsaved,\r
.c500-deckbar .c500-tab__saved {\r
  border: 1px solid var(--c500-line-strong);\r
}\r
\r
.c500-deckbar .c500-tab__name-language-toggle:hover {\r
  background: var(--c500-bg-hover);\r
}\r
\r
.c500-deckbar .c500-tab__save {\r
  border-color: var(--c500-primary-strong);\r
}\r
\r
/* "Salvar" stays orange with nothing to save; the save state beside it\r
   ("Salvo" / "Altera\xE7\xF5es n\xE3o salvas") says whether there is anything to save. */\r
.c500-deckbar .c500-tab__save:disabled {\r
  background: var(--c500-primary-strong);\r
  border-color: var(--c500-primary-strong);\r
  color: #ffffff;\r
}\r
\r
/* LigaMagic's deck menu, mirrored (DeckMenu.tsx). */\r
.c500-deck-menu {\r
  position: relative;\r
  flex-shrink: 0;\r
}\r
\r
.c500-deck-menu__button {\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 32px;\r
  height: 32px;\r
  padding: 0;\r
  border: 1px solid transparent;\r
  border-radius: var(--c500-radius);\r
  background: none;\r
  color: var(--c500-text-soft);\r
  cursor: pointer;\r
}\r
\r
.c500-deck-menu__button:hover,\r
.c500-deck-menu__button[aria-expanded="true"] {\r
  background: var(--c500-bg-hover);\r
  color: var(--c500-text);\r
}\r
\r
.c500-deck-menu__list {\r
  position: absolute;\r
  top: calc(100% + 4px);\r
  left: 0;\r
  z-index: 30;\r
  min-width: 240px;\r
  padding: 0;\r
  background: var(--c500-bg-raised);\r
  border: 1px solid var(--c500-line);\r
  border-radius: var(--c500-radius);\r
  box-shadow: var(--c500-shadow-menu);\r
}\r
\r
.c500-deck-menu__item {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  width: 100%;\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 600;\r
  text-align: left;\r
  color: var(--c500-text);\r
  background: none;\r
  border: 0;\r
  border-bottom: 1px solid var(--c500-line);\r
  padding: 9px 14px;\r
  cursor: pointer;\r
}\r
\r
.c500-deck-menu__item:hover,\r
.c500-deck-menu__item:focus-visible {\r
  outline: none;\r
  box-shadow: none;\r
  background: var(--c500-bg-hover);\r
}\r
\r
.c500-deck-menu__group:last-child > .c500-deck-menu__item,\r
.c500-deck-menu__list > .c500-deck-menu__item:last-child {\r
  border-bottom: 0;\r
}\r
\r
.c500-deck-menu__sub {\r
  background: var(--c500-bg);\r
  border-bottom: 1px solid var(--c500-line);\r
}\r
\r
.c500-deck-menu__sub .c500-deck-menu__item {\r
  padding-left: 28px;\r
  font-weight: 400;\r
}\r
\r
.c500-deck-menu__arrow {\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-deck-menu__empty {\r
  padding: 9px 14px;\r
  font-size: 13px;\r
  color: var(--c500-text-soft);\r
}\r
\r
/* Card search (card-search spec): only on decks the user can edit. The\r
   results panel drops below the field, over the deck. */\r
.c500-search {\r
  position: relative;\r
  flex: 1 1 360px;\r
  max-width: 560px;\r
}\r
\r
.c500-search__input {\r
  box-sizing: border-box;\r
  width: 100%;\r
  font: inherit;\r
  font-size: 14px;\r
  padding: 8px 12px;\r
  color: var(--c500-text);\r
  background: var(--c500-bg);\r
  border: 1px solid transparent;\r
  border-radius: var(--c500-radius);\r
}\r
\r
.c500-search__panel {\r
  position: absolute;\r
  top: calc(100% + 4px);\r
  left: 0;\r
  right: 0;\r
  z-index: 20;\r
  max-height: 60vh;\r
  overflow-y: auto;\r
  background: var(--c500-bg);\r
  color: var(--c500-text);\r
  border: 1px solid var(--c500-line);\r
  border-radius: var(--c500-radius);\r
  box-shadow: var(--c500-shadow-menu);\r
}\r
\r
.c500-search__results {\r
  list-style: none;\r
  margin: 0;\r
  padding: 4px 0;\r
}\r
\r
.c500-search__result {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 6px 10px;\r
  font-size: 13px;\r
}\r
\r
.c500-search__names {\r
  display: flex;\r
  flex-direction: column;\r
  flex: 1;\r
  min-width: 0;\r
}\r
\r
.c500-search__add {\r
  display: flex;\r
  gap: 4px;\r
  flex-shrink: 0;\r
}\r
\r
.c500-search__zone,\r
.c500-search__add-button {\r
  font: inherit;\r
  font-size: 12px;\r
  padding: 2px 6px;\r
  color: var(--c500-text);\r
  background: var(--c500-bg);\r
  border: 1px solid var(--c500-line-strong);\r
  border-radius: var(--c500-radius);\r
}\r
\r
/* Adding a card is the positive action here: LigaMagic's green. */\r
.c500-search__add-button {\r
  cursor: pointer;\r
  font-weight: 600;\r
  color: #ffffff;\r
  background: var(--c500-status-good);\r
  border-color: var(--c500-status-good);\r
}\r
\r
.c500-search__add-button:hover {\r
  background: #0f5f27;\r
}\r
\r
.c500-search__feedback {\r
  margin: 0;\r
  padding: 6px 10px;\r
  font-size: 12px;\r
  border-top: 1px solid var(--c500-line);\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-search__feedback--duplicate,\r
.c500-search__feedback--rejected {\r
  color: var(--c500-text);\r
  background: var(--c500-status-bad-soft);\r
}\r
\r
.c500-search__result + .c500-search__result {\r
  border-top: 1px solid var(--c500-line);\r
}\r
\r
.c500-search__name-secondary {\r
  font-size: 12px;\r
  color: var(--c500-text-soft);\r
}\r
\r
/* Where a result already is in the deck, and how many. */\r
.c500-search__presence {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 4px;\r
  margin-top: 2px;\r
}\r
\r
.c500-search__in-deck {\r
  font-size: 11px;\r
  font-weight: 600;\r
  color: var(--c500-status-good);\r
  background: var(--c500-status-good-soft);\r
  border-radius: var(--c500-radius);\r
  padding: 0 6px;\r
}\r
\r
.c500-search__message {\r
  margin: 0;\r
  padding: 8px 10px;\r
  font-size: 13px;\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-search__message p {\r
  margin: 0 0 6px;\r
}\r
\r
.c500-search__message--warning {\r
  color: var(--c500-text);\r
  background: var(--c500-status-bad-soft);\r
}\r
\r
.c500-search__show-original {\r
  font: inherit;\r
  font-size: 12px;\r
  padding: 3px 8px;\r
  color: var(--c500-text);\r
  background: var(--c500-bg);\r
  border: 1px solid var(--c500-line-strong);\r
  border-radius: var(--c500-radius);\r
  cursor: pointer;\r
}\r
\r
.c500-tab__status {\r
  padding: 40px 24px;\r
  color: var(--c500-text-soft);\r
  font-size: 16px;\r
}\r
\r
.c500-tab__body {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
  padding: 12px 12px 16px;\r
  max-width: 1680px;\r
  margin: 0 auto;\r
}\r
\r
.c500-gauge {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
.c500-gauge__dial {\r
  flex-shrink: 0;\r
}\r
\r
.c500-gauge__arc-track {\r
  fill: none;\r
  stroke: var(--c500-line);\r
  stroke-width: 6;\r
}\r
\r
.c500-gauge__arc-fill {\r
  fill: none;\r
  stroke: var(--c500-status-good-fill);\r
  stroke-width: 6;\r
  stroke-linecap: round;\r
  transition: stroke-dasharray 0.25s ease, stroke 0.25s ease;\r
}\r
\r
.c500-gauge--over .c500-gauge__arc-fill {\r
  stroke: var(--c500-status-bad);\r
}\r
\r
.c500-gauge__body {\r
  min-width: 0;\r
}\r
\r
.c500-gauge__amount {\r
  font-family: var(--c500-font-body);\r
  font-variant-numeric: tabular-nums;\r
  font-size: 16px;\r
  font-weight: 700;\r
}\r
\r
.c500-gauge--over .c500-gauge__amount {\r
  color: var(--c500-status-bad);\r
}\r
\r
.c500-gauge__cap {\r
  font-size: 12px;\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-gauge__over-note {\r
  margin-top: 2px;\r
  font-size: 12px;\r
  font-weight: 600;\r
  color: var(--c500-status-bad);\r
}\r
\r
.c500-gauge__incomplete-note {\r
  margin-top: 2px;\r
  font-size: 12px;\r
  color: var(--c500-text-soft);\r
  font-style: italic;\r
}\r
\r
.c500-legality {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  font-size: 13px;\r
}\r
\r
.c500-legality__dot {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--c500-status-good-fill);\r
  flex-shrink: 0;\r
}\r
\r
.c500-legality--illegal .c500-legality__dot {\r
  background: var(--c500-status-bad);\r
}\r
\r
.c500-legality--unknown .c500-legality__dot {\r
  background: var(--c500-status-warn);\r
}\r
\r
/* A format with no legality data (all-ligamagic-formats): neutral, not "all legal". */\r
.c500-legality--unchecked {\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-legality--unchecked .c500-legality__dot {\r
  background: var(--c500-text-soft);\r
}\r
\r
.c500-legality__as-of {\r
  font-size: 11px;\r
  color: var(--c500-text-soft);\r
  flex-shrink: 0;\r
}\r
\r
.c500-tab__view-toggle {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
}\r
\r
.c500-tab__view-toggle-label {\r
  font-size: 13px;\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-tab__view-toggle button {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  border: 1px solid var(--c500-line-strong);\r
  border-radius: var(--c500-radius);\r
  background: var(--c500-bg);\r
  color: var(--c500-text);\r
  padding: 5px 7px;\r
  cursor: pointer;\r
}\r
\r
.c500-tab__view-toggle button:hover {\r
  background: var(--c500-bg-hover);\r
}\r
\r
.c500-tab__view-toggle button[aria-pressed="true"] {\r
  background: var(--c500-primary-strong);\r
  border-color: var(--c500-primary-strong);\r
  color: #ffffff;\r
}\r
\r
.c500-tab__grouping {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  font-size: 13px;\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-tab__grouping select {\r
  font-family: var(--c500-font-body);\r
  font-size: 13px;\r
  border: 1px solid var(--c500-line-strong);\r
  border-radius: var(--c500-radius);\r
  background: var(--c500-bg);\r
  color: var(--c500-text);\r
  padding: 4px 8px;\r
}\r
\r
/* ---------- Toolbar: filter and view controls (scrolls away) ---------- */\r
\r
.c500-toolbar {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 10px 24px;\r
}\r
\r
.c500-toolbar__filter {\r
  flex: 0 1 320px;\r
  min-width: 200px;\r
  box-sizing: border-box;\r
  font: inherit;\r
  font-size: 14px;\r
  padding: 6px 10px;\r
  color: var(--c500-text);\r
  background: var(--c500-bg);\r
  border: 1px solid var(--c500-line-strong);\r
  border-radius: var(--c500-radius);\r
}\r
\r
/* The filter on the left; view, grouping, sort and language on the right. */\r
.c500-toolbar__filter + * {\r
  margin-left: auto;\r
}\r
\r
.c500-toolbar__filter::placeholder {\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-toolbar .c500-tab__name-language-toggle {\r
  border: 1px solid var(--c500-line-strong);\r
}\r
\r
/* Deck bar and toolbar controls share one height, so the two text fields\r
   don't stand taller than the buttons beside them. */\r
.c500-deckbar .c500-search__input,\r
.c500-deckbar .c500-tab__save,\r
.c500-toolbar__filter,\r
.c500-toolbar select,\r
.c500-toolbar .c500-tab__view-toggle button,\r
.c500-toolbar .c500-tab__name-language-toggle,\r
.c500-toolbar .c500-tab__resync-sort {\r
  box-sizing: border-box;\r
  height: var(--c500-control-height);\r
  padding-top: 0;\r
  padding-bottom: 0;\r
}\r
\r
.c500-deckbar .c500-search__input,\r
.c500-toolbar__filter {\r
  font-size: 13px;\r
}\r
\r
.c500-toolbar .c500-tab__view-toggle button {\r
  width: var(--c500-control-height);\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
}\r
\r
/* ---------- Main content row (Moxfield's deck view) ---------- */\r
\r
/*\r
  A side column with the card under the pointer and the charts beneath it,\r
  beside the deck list (Comandante and Companheiro on top, then Main Deck,\r
  then Maybeboard). The side column is Moxfield's: 251px for the card image\r
  plus a 21px gutter.\r
*/\r
.c500-tab__main-row {\r
  display: grid;\r
  grid-template-columns: 251px minmax(0, 1fr);\r
  gap: 21px;\r
  align-items: start;\r
}\r
\r
@media (max-width: 900px) {\r
  .c500-tab__main-row {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
}\r
\r
.c500-tab__side {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 16px;\r
}\r
\r
/* Sticky beside the long deck list, just under the sticky deck bar. The\r
   preview and the compact charts card fit between the bar and the footer. */\r
@media (min-width: 901px) {\r
  .c500-tab__side {\r
    position: sticky;\r
    top: calc(var(--c500-bar-height) + 16px);\r
  }\r
}\r
\r
/* Moxfield's preview: 251\xD7350, a card's corner radius. */\r
.c500-preview {\r
  margin: 0;\r
  width: 251px;\r
  height: 350px;\r
  border-radius: 4.75% / 3.5%;\r
  overflow: hidden;\r
  background: var(--c500-bg-raised);\r
}\r
\r
.c500-preview__img {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
}\r
\r
.c500-preview__placeholder {\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  height: 100%;\r
  padding: 16px;\r
  border: 1px dashed var(--c500-line-strong);\r
  border-radius: inherit;\r
  text-align: center;\r
  font-size: 14px;\r
  color: var(--c500-text-soft);\r
}\r
\r
.c500-preview__placeholder--unresolved {\r
  font-style: italic;\r
  color: var(--c500-status-bad);\r
}\r
\r
.c500-tab__analytics {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
}\r
\r
.c500-tab__deck-list {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 16px;\r
  min-width: 0;\r
}\r
\r
.c500-tab__deck-list .c500-zone {\r
  border: 1px solid var(--c500-line);\r
  border-radius: var(--c500-radius-card);\r
  background: var(--c500-bg);\r
  overflow: hidden;\r
}\r
`;var Xg=P(R(),1),Yg=document.createElement("style");Yg.textContent=Qg;document.head.appendChild(Yg);var Kg=document.getElementById("root");Kg&&(0,Zg.createRoot)(Kg).render((0,Xg.jsx)(Hg,{}));})();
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
//# sourceMappingURL=demo.js.map
