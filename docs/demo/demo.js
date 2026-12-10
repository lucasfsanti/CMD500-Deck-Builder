"use strict";(()=>{var Wy=Object.create;var mu=Object.defineProperty;var Hy=Object.getOwnPropertyDescriptor;var Ky=Object.getOwnPropertyNames;var Zy=Object.getPrototypeOf,Yy=Object.prototype.hasOwnProperty;var Xt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};var Qy=(e,t,a,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Ky(t))!Yy.call(e,r)&&r!==a&&mu(e,r,{get:()=>t[r],enumerable:!(n=Hy(t,r))||n.enumerable});return e};var E=(e,t,a)=>(a=e!=null?Wy(Zy(e)):{},Qy(t||!e||!e.__esModule?mu(a,"default",{value:e,enumerable:!0}):a,e));var Cu=Xt(T=>{"use strict";var Sr=Symbol.for("react.element"),Xy=Symbol.for("react.portal"),Jy=Symbol.for("react.fragment"),e0=Symbol.for("react.strict_mode"),t0=Symbol.for("react.profiler"),a0=Symbol.for("react.provider"),n0=Symbol.for("react.context"),r0=Symbol.for("react.forward_ref"),l0=Symbol.for("react.suspense"),o0=Symbol.for("react.memo"),i0=Symbol.for("react.lazy"),gu=Symbol.iterator;function s0(e){return e===null||typeof e!="object"?null:(e=gu&&e[gu]||e["@@iterator"],typeof e=="function"?e:null)}var hu={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},yu=Object.assign,bu={};function En(e,t,a){this.props=e,this.context=t,this.refs=bu,this.updater=a||hu}En.prototype.isReactComponent={};En.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};En.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function vu(){}vu.prototype=En.prototype;function Ji(e,t,a){this.props=e,this.context=t,this.refs=bu,this.updater=a||hu}var es=Ji.prototype=new vu;es.constructor=Ji;yu(es,En.prototype);es.isPureReactComponent=!0;var pu=Array.isArray,_u=Object.prototype.hasOwnProperty,ts={current:null},wu={key:!0,ref:!0,__self:!0,__source:!0};function xu(e,t,a){var n,r={},l=null,o=null;if(t!=null)for(n in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(l=""+t.key),t)_u.call(t,n)&&!wu.hasOwnProperty(n)&&(r[n]=t[n]);var i=arguments.length-2;if(i===1)r.children=a;else if(1<i){for(var s=Array(i),d=0;d<i;d++)s[d]=arguments[d+2];r.children=s}if(e&&e.defaultProps)for(n in i=e.defaultProps,i)r[n]===void 0&&(r[n]=i[n]);return{$$typeof:Sr,type:e,key:l,ref:o,props:r,_owner:ts.current}}function d0(e,t){return{$$typeof:Sr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function as(e){return typeof e=="object"&&e!==null&&e.$$typeof===Sr}function c0(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var fu=/\/+/g;function Xi(e,t){return typeof e=="object"&&e!==null&&e.key!=null?c0(""+e.key):t.toString(36)}function Bl(e,t,a,n,r){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(l){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Sr:case Xy:o=!0}}if(o)return o=e,r=r(o),e=n===""?"."+Xi(o,0):n,pu(r)?(a="",e!=null&&(a=e.replace(fu,"$&/")+"/"),Bl(r,t,a,"",function(d){return d})):r!=null&&(as(r)&&(r=d0(r,a+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(fu,"$&/")+"/")+e)),t.push(r)),1;if(o=0,n=n===""?".":n+":",pu(e))for(var i=0;i<e.length;i++){l=e[i];var s=n+Xi(l,i);o+=Bl(l,t,a,s,r)}else if(s=s0(e),typeof s=="function")for(e=s.call(e),i=0;!(l=e.next()).done;)l=l.value,s=n+Xi(l,i++),o+=Bl(l,t,a,s,r);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function Ol(e,t,a){if(e==null)return e;var n=[],r=0;return Bl(e,n,"","",function(l){return t.call(a,l,r++)}),n}function u0(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Oe={current:null},Gl={transition:null},m0={ReactCurrentDispatcher:Oe,ReactCurrentBatchConfig:Gl,ReactCurrentOwner:ts};function ku(){throw Error("act(...) is not supported in production builds of React.")}T.Children={map:Ol,forEach:function(e,t,a){Ol(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Ol(e,function(){t++}),t},toArray:function(e){return Ol(e,function(t){return t})||[]},only:function(e){if(!as(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};T.Component=En;T.Fragment=Jy;T.Profiler=t0;T.PureComponent=Ji;T.StrictMode=e0;T.Suspense=l0;T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=m0;T.act=ku;T.cloneElement=function(e,t,a){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=yu({},e.props),r=e.key,l=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,o=ts.current),t.key!==void 0&&(r=""+t.key),e.type&&e.type.defaultProps)var i=e.type.defaultProps;for(s in t)_u.call(t,s)&&!wu.hasOwnProperty(s)&&(n[s]=t[s]===void 0&&i!==void 0?i[s]:t[s])}var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){i=Array(s);for(var d=0;d<s;d++)i[d]=arguments[d+2];n.children=i}return{$$typeof:Sr,type:e.type,key:r,ref:l,props:n,_owner:o}};T.createContext=function(e){return e={$$typeof:n0,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:a0,_context:e},e.Consumer=e};T.createElement=xu;T.createFactory=function(e){var t=xu.bind(null,e);return t.type=e,t};T.createRef=function(){return{current:null}};T.forwardRef=function(e){return{$$typeof:r0,render:e}};T.isValidElement=as;T.lazy=function(e){return{$$typeof:i0,_payload:{_status:-1,_result:e},_init:u0}};T.memo=function(e,t){return{$$typeof:o0,type:e,compare:t===void 0?null:t}};T.startTransition=function(e){var t=Gl.transition;Gl.transition={};try{e()}finally{Gl.transition=t}};T.unstable_act=ku;T.useCallback=function(e,t){return Oe.current.useCallback(e,t)};T.useContext=function(e){return Oe.current.useContext(e)};T.useDebugValue=function(){};T.useDeferredValue=function(e){return Oe.current.useDeferredValue(e)};T.useEffect=function(e,t){return Oe.current.useEffect(e,t)};T.useId=function(){return Oe.current.useId()};T.useImperativeHandle=function(e,t,a){return Oe.current.useImperativeHandle(e,t,a)};T.useInsertionEffect=function(e,t){return Oe.current.useInsertionEffect(e,t)};T.useLayoutEffect=function(e,t){return Oe.current.useLayoutEffect(e,t)};T.useMemo=function(e,t){return Oe.current.useMemo(e,t)};T.useReducer=function(e,t,a){return Oe.current.useReducer(e,t,a)};T.useRef=function(e){return Oe.current.useRef(e)};T.useState=function(e){return Oe.current.useState(e)};T.useSyncExternalStore=function(e,t,a){return Oe.current.useSyncExternalStore(e,t,a)};T.useTransition=function(){return Oe.current.useTransition()};T.version="18.3.1"});var q=Xt((gw,Su)=>{"use strict";Su.exports=Cu()});var Tu=Xt(H=>{"use strict";function os(e,t){var a=e.length;e.push(t);e:for(;0<a;){var n=a-1>>>1,r=e[n];if(0<Fl(r,t))e[n]=t,e[a]=r,a=n;else break e}}function kt(e){return e.length===0?null:e[0]}function Vl(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var n=0,r=e.length,l=r>>>1;n<l;){var o=2*(n+1)-1,i=e[o],s=o+1,d=e[s];if(0>Fl(i,a))s<r&&0>Fl(d,i)?(e[n]=d,e[s]=a,n=s):(e[n]=i,e[o]=a,n=o);else if(s<r&&0>Fl(d,a))e[n]=d,e[s]=a,n=s;else break e}}return t}function Fl(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Iu=performance,H.unstable_now=function(){return Iu.now()}):(ns=Date,Lu=ns.now(),H.unstable_now=function(){return ns.now()-Lu});var Iu,ns,Lu,At=[],ba=[],g0=1,gt=null,Pe=3,$l=!1,$a=!1,Lr=!1,Pu=typeof setTimeout=="function"?setTimeout:null,Nu=typeof clearTimeout=="function"?clearTimeout:null,Du=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function is(e){for(var t=kt(ba);t!==null;){if(t.callback===null)Vl(ba);else if(t.startTime<=e)Vl(ba),t.sortIndex=t.expirationTime,os(At,t);else break;t=kt(ba)}}function ss(e){if(Lr=!1,is(e),!$a)if(kt(At)!==null)$a=!0,cs(ds);else{var t=kt(ba);t!==null&&us(ss,t.startTime-e)}}function ds(e,t){$a=!1,Lr&&(Lr=!1,Nu(Dr),Dr=-1),$l=!0;var a=Pe;try{for(is(t),gt=kt(At);gt!==null&&(!(gt.expirationTime>t)||e&&!zu());){var n=gt.callback;if(typeof n=="function"){gt.callback=null,Pe=gt.priorityLevel;var r=n(gt.expirationTime<=t);t=H.unstable_now(),typeof r=="function"?gt.callback=r:gt===kt(At)&&Vl(At),is(t)}else Vl(At);gt=kt(At)}if(gt!==null)var l=!0;else{var o=kt(ba);o!==null&&us(ss,o.startTime-t),l=!1}return l}finally{gt=null,Pe=a,$l=!1}}var Wl=!1,ql=null,Dr=-1,Ru=5,Mu=-1;function zu(){return!(H.unstable_now()-Mu<Ru)}function rs(){if(ql!==null){var e=H.unstable_now();Mu=e;var t=!0;try{t=ql(!0,e)}finally{t?Ir():(Wl=!1,ql=null)}}else Wl=!1}var Ir;typeof Du=="function"?Ir=function(){Du(rs)}:typeof MessageChannel<"u"?(ls=new MessageChannel,Eu=ls.port2,ls.port1.onmessage=rs,Ir=function(){Eu.postMessage(null)}):Ir=function(){Pu(rs,0)};var ls,Eu;function cs(e){ql=e,Wl||(Wl=!0,Ir())}function us(e,t){Dr=Pu(function(){e(H.unstable_now())},t)}H.unstable_IdlePriority=5;H.unstable_ImmediatePriority=1;H.unstable_LowPriority=4;H.unstable_NormalPriority=3;H.unstable_Profiling=null;H.unstable_UserBlockingPriority=2;H.unstable_cancelCallback=function(e){e.callback=null};H.unstable_continueExecution=function(){$a||$l||($a=!0,cs(ds))};H.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ru=0<e?Math.floor(1e3/e):5};H.unstable_getCurrentPriorityLevel=function(){return Pe};H.unstable_getFirstCallbackNode=function(){return kt(At)};H.unstable_next=function(e){switch(Pe){case 1:case 2:case 3:var t=3;break;default:t=Pe}var a=Pe;Pe=t;try{return e()}finally{Pe=a}};H.unstable_pauseExecution=function(){};H.unstable_requestPaint=function(){};H.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=Pe;Pe=e;try{return t()}finally{Pe=a}};H.unstable_scheduleCallback=function(e,t,a){var n=H.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,e){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=a+r,e={id:g0++,callback:t,priorityLevel:e,startTime:a,expirationTime:r,sortIndex:-1},a>n?(e.sortIndex=a,os(ba,e),kt(At)===null&&e===kt(ba)&&(Lr?(Nu(Dr),Dr=-1):Lr=!0,us(ss,a-n))):(e.sortIndex=r,os(At,e),$a||$l||($a=!0,cs(ds))),e};H.unstable_shouldYield=zu;H.unstable_wrapCallback=function(e){var t=Pe;return function(){var a=Pe;Pe=t;try{return e.apply(this,arguments)}finally{Pe=a}}}});var Au=Xt((fw,Uu)=>{"use strict";Uu.exports=Tu()});var Gp=Xt(ot=>{"use strict";var p0=q(),rt=Au();function I(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,a=1;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Vm=new Set,Yr={};function rn(e,t){Yn(e,t),Yn(e+"Capture",t)}function Yn(e,t){for(Yr[e]=t,e=0;e<t.length;e++)Vm.add(t[e])}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),zs=Object.prototype.hasOwnProperty,f0=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ju={},Ou={};function h0(e){return zs.call(Ou,e)?!0:zs.call(ju,e)?!1:f0.test(e)?Ou[e]=!0:(ju[e]=!0,!1)}function y0(e,t,a,n){if(a!==null&&a.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:a!==null?!a.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function b0(e,t,a,n){if(t===null||typeof t>"u"||y0(e,t,a,n))return!0;if(n)return!1;if(a!==null)switch(a.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Fe(e,t,a,n,r,l,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=r,this.mustUseProperty=a,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=o}var De={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){De[e]=new Fe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];De[t]=new Fe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){De[e]=new Fe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){De[e]=new Fe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){De[e]=new Fe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){De[e]=new Fe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){De[e]=new Fe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){De[e]=new Fe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){De[e]=new Fe(e,5,!1,e.toLowerCase(),null,!1,!1)});var Id=/[\-:]([a-z])/g;function Ld(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Id,Ld);De[t]=new Fe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Id,Ld);De[t]=new Fe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Id,Ld);De[t]=new Fe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){De[e]=new Fe(e,1,!1,e.toLowerCase(),null,!1,!1)});De.xlinkHref=new Fe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){De[e]=new Fe(e,1,!1,e.toLowerCase(),null,!0,!0)});function Dd(e,t,a,n){var r=De.hasOwnProperty(t)?De[t]:null;(r!==null?r.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(b0(t,a,r,n)&&(a=null),n||r===null?h0(t)&&(a===null?e.removeAttribute(t):e.setAttribute(t,""+a)):r.mustUseProperty?e[r.propertyName]=a===null?r.type===3?!1:"":a:(t=r.attributeName,n=r.attributeNamespace,a===null?e.removeAttribute(t):(r=r.type,a=r===3||r===4&&a===!0?"":""+a,n?e.setAttributeNS(n,t,a):e.setAttribute(t,a))))}var sa=p0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Hl=Symbol.for("react.element"),Rn=Symbol.for("react.portal"),Mn=Symbol.for("react.fragment"),Ed=Symbol.for("react.strict_mode"),Ts=Symbol.for("react.profiler"),$m=Symbol.for("react.provider"),Wm=Symbol.for("react.context"),Pd=Symbol.for("react.forward_ref"),Us=Symbol.for("react.suspense"),As=Symbol.for("react.suspense_list"),Nd=Symbol.for("react.memo"),_a=Symbol.for("react.lazy"),Hm=Symbol.for("react.offscreen"),Bu=Symbol.iterator;function Er(e){return e===null||typeof e!="object"?null:(e=Bu&&e[Bu]||e["@@iterator"],typeof e=="function"?e:null)}var ae=Object.assign,ms;function Ar(e){if(ms===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);ms=t&&t[1]||""}return`
`+ms+e}var gs=!1;function ps(e,t){if(!e||gs)return"";gs=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var n=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){n=d}e.call(t.prototype)}else{try{throw Error()}catch(d){n=d}e()}}catch(d){if(d&&n&&typeof d.stack=="string"){for(var r=d.stack.split(`
`),l=n.stack.split(`
`),o=r.length-1,i=l.length-1;1<=o&&0<=i&&r[o]!==l[i];)i--;for(;1<=o&&0<=i;o--,i--)if(r[o]!==l[i]){if(o!==1||i!==1)do if(o--,i--,0>i||r[o]!==l[i]){var s=`
`+r[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=i);break}}}finally{gs=!1,Error.prepareStackTrace=a}return(e=e?e.displayName||e.name:"")?Ar(e):""}function v0(e){switch(e.tag){case 5:return Ar(e.type);case 16:return Ar("Lazy");case 13:return Ar("Suspense");case 19:return Ar("SuspenseList");case 0:case 2:case 15:return e=ps(e.type,!1),e;case 11:return e=ps(e.type.render,!1),e;case 1:return e=ps(e.type,!0),e;default:return""}}function js(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Mn:return"Fragment";case Rn:return"Portal";case Ts:return"Profiler";case Ed:return"StrictMode";case Us:return"Suspense";case As:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Wm:return(e.displayName||"Context")+".Consumer";case $m:return(e._context.displayName||"Context")+".Provider";case Pd:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Nd:return t=e.displayName||null,t!==null?t:js(e.type)||"Memo";case _a:t=e._payload,e=e._init;try{return js(e(t))}catch{}}return null}function _0(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return js(t);case 8:return t===Ed?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function za(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Km(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function w0(e){var t=Km(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,l=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(o){n=""+o,l.call(this,o)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Kl(e){e._valueTracker||(e._valueTracker=w0(e))}function Zm(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Km(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function ko(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Os(e,t){var a=t.checked;return ae({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??e._wrapperState.initialChecked})}function Gu(e,t){var a=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;a=za(t.value!=null?t.value:a),e._wrapperState={initialChecked:n,initialValue:a,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ym(e,t){t=t.checked,t!=null&&Dd(e,"checked",t,!1)}function Bs(e,t){Ym(e,t);var a=za(t.value),n=t.type;if(a!=null)n==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+a):e.value!==""+a&&(e.value=""+a);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Gs(e,t.type,a):t.hasOwnProperty("defaultValue")&&Gs(e,t.type,za(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Fu(e,t,a){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,a||t===e.value||(e.value=t),e.defaultValue=t}a=e.name,a!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,a!==""&&(e.name=a)}function Gs(e,t,a){(t!=="number"||ko(e.ownerDocument)!==e)&&(a==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+a&&(e.defaultValue=""+a))}var jr=Array.isArray;function Vn(e,t,a,n){if(e=e.options,t){t={};for(var r=0;r<a.length;r++)t["$"+a[r]]=!0;for(a=0;a<e.length;a++)r=t.hasOwnProperty("$"+e[a].value),e[a].selected!==r&&(e[a].selected=r),r&&n&&(e[a].defaultSelected=!0)}else{for(a=""+za(a),t=null,r=0;r<e.length;r++){if(e[r].value===a){e[r].selected=!0,n&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function Fs(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(I(91));return ae({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function qu(e,t){var a=t.value;if(a==null){if(a=t.children,t=t.defaultValue,a!=null){if(t!=null)throw Error(I(92));if(jr(a)){if(1<a.length)throw Error(I(93));a=a[0]}t=a}t==null&&(t=""),a=t}e._wrapperState={initialValue:za(a)}}function Qm(e,t){var a=za(t.value),n=za(t.defaultValue);a!=null&&(a=""+a,a!==e.value&&(e.value=a),t.defaultValue==null&&e.defaultValue!==a&&(e.defaultValue=a)),n!=null&&(e.defaultValue=""+n)}function Vu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Xm(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function qs(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Xm(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Zl,Jm=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,a,n,r){MSApp.execUnsafeLocalFunction(function(){return e(t,a,n,r)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Zl=Zl||document.createElement("div"),Zl.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Zl.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Qr(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Gr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},x0=["Webkit","ms","Moz","O"];Object.keys(Gr).forEach(function(e){x0.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Gr[t]=Gr[e]})});function eg(e,t,a){return t==null||typeof t=="boolean"||t===""?"":a||typeof t!="number"||t===0||Gr.hasOwnProperty(e)&&Gr[e]?(""+t).trim():t+"px"}function tg(e,t){e=e.style;for(var a in t)if(t.hasOwnProperty(a)){var n=a.indexOf("--")===0,r=eg(a,t[a],n);a==="float"&&(a="cssFloat"),n?e.setProperty(a,r):e[a]=r}}var k0=ae({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Vs(e,t){if(t){if(k0[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(I(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(I(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(I(61))}if(t.style!=null&&typeof t.style!="object")throw Error(I(62))}}function $s(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ws=null;function Rd(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Hs=null,$n=null,Wn=null;function $u(e){if(e=fl(e)){if(typeof Hs!="function")throw Error(I(280));var t=e.stateNode;t&&(t=Qo(t),Hs(e.stateNode,e.type,t))}}function ag(e){$n?Wn?Wn.push(e):Wn=[e]:$n=e}function ng(){if($n){var e=$n,t=Wn;if(Wn=$n=null,$u(e),t)for(e=0;e<t.length;e++)$u(t[e])}}function rg(e,t){return e(t)}function lg(){}var fs=!1;function og(e,t,a){if(fs)return e(t,a);fs=!0;try{return rg(e,t,a)}finally{fs=!1,($n!==null||Wn!==null)&&(lg(),ng())}}function Xr(e,t){var a=e.stateNode;if(a===null)return null;var n=Qo(a);if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(I(231,t,typeof a));return a}var Ks=!1;if(ra)try{Pn={},Object.defineProperty(Pn,"passive",{get:function(){Ks=!0}}),window.addEventListener("test",Pn,Pn),window.removeEventListener("test",Pn,Pn)}catch{Ks=!1}var Pn;function C0(e,t,a,n,r,l,o,i,s){var d=Array.prototype.slice.call(arguments,3);try{t.apply(a,d)}catch(m){this.onError(m)}}var Fr=!1,Co=null,So=!1,Zs=null,S0={onError:function(e){Fr=!0,Co=e}};function I0(e,t,a,n,r,l,o,i,s){Fr=!1,Co=null,C0.apply(S0,arguments)}function L0(e,t,a,n,r,l,o,i,s){if(I0.apply(this,arguments),Fr){if(Fr){var d=Co;Fr=!1,Co=null}else throw Error(I(198));So||(So=!0,Zs=d)}}function ln(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function ig(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Wu(e){if(ln(e)!==e)throw Error(I(188))}function D0(e){var t=e.alternate;if(!t){if(t=ln(e),t===null)throw Error(I(188));return t!==e?null:e}for(var a=e,n=t;;){var r=a.return;if(r===null)break;var l=r.alternate;if(l===null){if(n=r.return,n!==null){a=n;continue}break}if(r.child===l.child){for(l=r.child;l;){if(l===a)return Wu(r),e;if(l===n)return Wu(r),t;l=l.sibling}throw Error(I(188))}if(a.return!==n.return)a=r,n=l;else{for(var o=!1,i=r.child;i;){if(i===a){o=!0,a=r,n=l;break}if(i===n){o=!0,n=r,a=l;break}i=i.sibling}if(!o){for(i=l.child;i;){if(i===a){o=!0,a=l,n=r;break}if(i===n){o=!0,n=l,a=r;break}i=i.sibling}if(!o)throw Error(I(189))}}if(a.alternate!==n)throw Error(I(190))}if(a.tag!==3)throw Error(I(188));return a.stateNode.current===a?e:t}function sg(e){return e=D0(e),e!==null?dg(e):null}function dg(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=dg(e);if(t!==null)return t;e=e.sibling}return null}var cg=rt.unstable_scheduleCallback,Hu=rt.unstable_cancelCallback,E0=rt.unstable_shouldYield,P0=rt.unstable_requestPaint,oe=rt.unstable_now,N0=rt.unstable_getCurrentPriorityLevel,Md=rt.unstable_ImmediatePriority,ug=rt.unstable_UserBlockingPriority,Io=rt.unstable_NormalPriority,R0=rt.unstable_LowPriority,mg=rt.unstable_IdlePriority,Ho=null,Gt=null;function M0(e){if(Gt&&typeof Gt.onCommitFiberRoot=="function")try{Gt.onCommitFiberRoot(Ho,e,void 0,(e.current.flags&128)===128)}catch{}}var Dt=Math.clz32?Math.clz32:U0,z0=Math.log,T0=Math.LN2;function U0(e){return e>>>=0,e===0?32:31-(z0(e)/T0|0)|0}var Yl=64,Ql=4194304;function Or(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Lo(e,t){var a=e.pendingLanes;if(a===0)return 0;var n=0,r=e.suspendedLanes,l=e.pingedLanes,o=a&268435455;if(o!==0){var i=o&~r;i!==0?n=Or(i):(l&=o,l!==0&&(n=Or(l)))}else o=a&~r,o!==0?n=Or(o):l!==0&&(n=Or(l));if(n===0)return 0;if(t!==0&&t!==n&&(t&r)===0&&(r=n&-n,l=t&-t,r>=l||r===16&&(l&4194240)!==0))return t;if((n&4)!==0&&(n|=a&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)a=31-Dt(t),r=1<<a,n|=e[a],t&=~r;return n}function A0(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function j0(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,r=e.expirationTimes,l=e.pendingLanes;0<l;){var o=31-Dt(l),i=1<<o,s=r[o];s===-1?((i&a)===0||(i&n)!==0)&&(r[o]=A0(i,t)):s<=t&&(e.expiredLanes|=i),l&=~i}}function Ys(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function gg(){var e=Yl;return Yl<<=1,(Yl&4194240)===0&&(Yl=64),e}function hs(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function gl(e,t,a){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Dt(t),e[t]=a}function O0(e,t){var a=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<a;){var r=31-Dt(a),l=1<<r;t[r]=0,n[r]=-1,e[r]=-1,a&=~l}}function zd(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-Dt(a),r=1<<n;r&t|e[n]&t&&(e[n]|=t),a&=~r}}var V=0;function pg(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var fg,Td,hg,yg,bg,Qs=!1,Xl=[],Ia=null,La=null,Da=null,Jr=new Map,el=new Map,xa=[],B0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ku(e,t){switch(e){case"focusin":case"focusout":Ia=null;break;case"dragenter":case"dragleave":La=null;break;case"mouseover":case"mouseout":Da=null;break;case"pointerover":case"pointerout":Jr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":el.delete(t.pointerId)}}function Pr(e,t,a,n,r,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[r]},t!==null&&(t=fl(t),t!==null&&Td(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function G0(e,t,a,n,r){switch(t){case"focusin":return Ia=Pr(Ia,e,t,a,n,r),!0;case"dragenter":return La=Pr(La,e,t,a,n,r),!0;case"mouseover":return Da=Pr(Da,e,t,a,n,r),!0;case"pointerover":var l=r.pointerId;return Jr.set(l,Pr(Jr.get(l)||null,e,t,a,n,r)),!0;case"gotpointercapture":return l=r.pointerId,el.set(l,Pr(el.get(l)||null,e,t,a,n,r)),!0}return!1}function vg(e){var t=Ka(e.target);if(t!==null){var a=ln(t);if(a!==null){if(t=a.tag,t===13){if(t=ig(a),t!==null){e.blockedOn=t,bg(e.priority,function(){hg(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function go(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Xs(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Ws=n,a.target.dispatchEvent(n),Ws=null}else return t=fl(a),t!==null&&Td(t),e.blockedOn=a,!1;t.shift()}return!0}function Zu(e,t,a){go(e)&&a.delete(t)}function F0(){Qs=!1,Ia!==null&&go(Ia)&&(Ia=null),La!==null&&go(La)&&(La=null),Da!==null&&go(Da)&&(Da=null),Jr.forEach(Zu),el.forEach(Zu)}function Nr(e,t){e.blockedOn===t&&(e.blockedOn=null,Qs||(Qs=!0,rt.unstable_scheduleCallback(rt.unstable_NormalPriority,F0)))}function tl(e){function t(r){return Nr(r,e)}if(0<Xl.length){Nr(Xl[0],e);for(var a=1;a<Xl.length;a++){var n=Xl[a];n.blockedOn===e&&(n.blockedOn=null)}}for(Ia!==null&&Nr(Ia,e),La!==null&&Nr(La,e),Da!==null&&Nr(Da,e),Jr.forEach(t),el.forEach(t),a=0;a<xa.length;a++)n=xa[a],n.blockedOn===e&&(n.blockedOn=null);for(;0<xa.length&&(a=xa[0],a.blockedOn===null);)vg(a),a.blockedOn===null&&xa.shift()}var Hn=sa.ReactCurrentBatchConfig,Do=!0;function q0(e,t,a,n){var r=V,l=Hn.transition;Hn.transition=null;try{V=1,Ud(e,t,a,n)}finally{V=r,Hn.transition=l}}function V0(e,t,a,n){var r=V,l=Hn.transition;Hn.transition=null;try{V=4,Ud(e,t,a,n)}finally{V=r,Hn.transition=l}}function Ud(e,t,a,n){if(Do){var r=Xs(e,t,a,n);if(r===null)ks(e,t,n,Eo,a),Ku(e,n);else if(G0(r,e,t,a,n))n.stopPropagation();else if(Ku(e,n),t&4&&-1<B0.indexOf(e)){for(;r!==null;){var l=fl(r);if(l!==null&&fg(l),l=Xs(e,t,a,n),l===null&&ks(e,t,n,Eo,a),l===r)break;r=l}r!==null&&n.stopPropagation()}else ks(e,t,n,null,a)}}var Eo=null;function Xs(e,t,a,n){if(Eo=null,e=Rd(n),e=Ka(e),e!==null)if(t=ln(e),t===null)e=null;else if(a=t.tag,a===13){if(e=ig(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Eo=e,null}function _g(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(N0()){case Md:return 1;case ug:return 4;case Io:case R0:return 16;case mg:return 536870912;default:return 16}default:return 16}}var Ca=null,Ad=null,po=null;function wg(){if(po)return po;var e,t=Ad,a=t.length,n,r="value"in Ca?Ca.value:Ca.textContent,l=r.length;for(e=0;e<a&&t[e]===r[e];e++);var o=a-e;for(n=1;n<=o&&t[a-n]===r[l-n];n++);return po=r.slice(e,1<n?1-n:void 0)}function fo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Jl(){return!0}function Yu(){return!1}function lt(e){function t(a,n,r,l,o){this._reactName=a,this._targetInst=r,this.type=n,this.nativeEvent=l,this.target=o,this.currentTarget=null;for(var i in e)e.hasOwnProperty(i)&&(a=e[i],this[i]=a?a(l):l[i]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Jl:Yu,this.isPropagationStopped=Yu,this}return ae(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Jl)},persist:function(){},isPersistent:Jl}),t}var nr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jd=lt(nr),pl=ae({},nr,{view:0,detail:0}),$0=lt(pl),ys,bs,Rr,Ko=ae({},pl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Od,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Rr&&(Rr&&e.type==="mousemove"?(ys=e.screenX-Rr.screenX,bs=e.screenY-Rr.screenY):bs=ys=0,Rr=e),ys)},movementY:function(e){return"movementY"in e?e.movementY:bs}}),Qu=lt(Ko),W0=ae({},Ko,{dataTransfer:0}),H0=lt(W0),K0=ae({},pl,{relatedTarget:0}),vs=lt(K0),Z0=ae({},nr,{animationName:0,elapsedTime:0,pseudoElement:0}),Y0=lt(Z0),Q0=ae({},nr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),X0=lt(Q0),J0=ae({},nr,{data:0}),Xu=lt(J0),eb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ab={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function nb(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ab[e])?!!t[e]:!1}function Od(){return nb}var rb=ae({},pl,{key:function(e){if(e.key){var t=eb[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=fo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?tb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Od,charCode:function(e){return e.type==="keypress"?fo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?fo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),lb=lt(rb),ob=ae({},Ko,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ju=lt(ob),ib=ae({},pl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Od}),sb=lt(ib),db=ae({},nr,{propertyName:0,elapsedTime:0,pseudoElement:0}),cb=lt(db),ub=ae({},Ko,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),mb=lt(ub),gb=[9,13,27,32],Bd=ra&&"CompositionEvent"in window,qr=null;ra&&"documentMode"in document&&(qr=document.documentMode);var pb=ra&&"TextEvent"in window&&!qr,xg=ra&&(!Bd||qr&&8<qr&&11>=qr),em=" ",tm=!1;function kg(e,t){switch(e){case"keyup":return gb.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var zn=!1;function fb(e,t){switch(e){case"compositionend":return Cg(t);case"keypress":return t.which!==32?null:(tm=!0,em);case"textInput":return e=t.data,e===em&&tm?null:e;default:return null}}function hb(e,t){if(zn)return e==="compositionend"||!Bd&&kg(e,t)?(e=wg(),po=Ad=Ca=null,zn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return xg&&t.locale!=="ko"?null:t.data;default:return null}}var yb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function am(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!yb[e.type]:t==="textarea"}function Sg(e,t,a,n){ag(n),t=Po(t,"onChange"),0<t.length&&(a=new jd("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Vr=null,al=null;function bb(e){Ug(e,0)}function Zo(e){var t=An(e);if(Zm(t))return e}function vb(e,t){if(e==="change")return t}var Ig=!1;ra&&(ra?(to="oninput"in document,to||(_s=document.createElement("div"),_s.setAttribute("oninput","return;"),to=typeof _s.oninput=="function"),eo=to):eo=!1,Ig=eo&&(!document.documentMode||9<document.documentMode));var eo,to,_s;function nm(){Vr&&(Vr.detachEvent("onpropertychange",Lg),al=Vr=null)}function Lg(e){if(e.propertyName==="value"&&Zo(al)){var t=[];Sg(t,al,e,Rd(e)),og(bb,t)}}function _b(e,t,a){e==="focusin"?(nm(),Vr=t,al=a,Vr.attachEvent("onpropertychange",Lg)):e==="focusout"&&nm()}function wb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zo(al)}function xb(e,t){if(e==="click")return Zo(t)}function kb(e,t){if(e==="input"||e==="change")return Zo(t)}function Cb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Pt=typeof Object.is=="function"?Object.is:Cb;function nl(e,t){if(Pt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var r=a[n];if(!zs.call(t,r)||!Pt(e[r],t[r]))return!1}return!0}function rm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function lm(e,t){var a=rm(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=rm(a)}}function Dg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Dg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Eg(){for(var e=window,t=ko();t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=ko(e.document)}return t}function Gd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Sb(e){var t=Eg(),a=e.focusedElem,n=e.selectionRange;if(t!==a&&a&&a.ownerDocument&&Dg(a.ownerDocument.documentElement,a)){if(n!==null&&Gd(a)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in a)a.selectionStart=t,a.selectionEnd=Math.min(e,a.value.length);else if(e=(t=a.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=a.textContent.length,l=Math.min(n.start,r);n=n.end===void 0?l:Math.min(n.end,r),!e.extend&&l>n&&(r=n,n=l,l=r),r=lm(a,l);var o=lm(a,n);r&&o&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),l>n?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=a;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<t.length;a++)e=t[a],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ib=ra&&"documentMode"in document&&11>=document.documentMode,Tn=null,Js=null,$r=null,ed=!1;function om(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;ed||Tn==null||Tn!==ko(n)||(n=Tn,"selectionStart"in n&&Gd(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),$r&&nl($r,n)||($r=n,n=Po(Js,"onSelect"),0<n.length&&(t=new jd("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Tn)))}function ao(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Un={animationend:ao("Animation","AnimationEnd"),animationiteration:ao("Animation","AnimationIteration"),animationstart:ao("Animation","AnimationStart"),transitionend:ao("Transition","TransitionEnd")},ws={},Pg={};ra&&(Pg=document.createElement("div").style,"AnimationEvent"in window||(delete Un.animationend.animation,delete Un.animationiteration.animation,delete Un.animationstart.animation),"TransitionEvent"in window||delete Un.transitionend.transition);function Yo(e){if(ws[e])return ws[e];if(!Un[e])return e;var t=Un[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Pg)return ws[e]=t[a];return e}var Ng=Yo("animationend"),Rg=Yo("animationiteration"),Mg=Yo("animationstart"),zg=Yo("transitionend"),Tg=new Map,im="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ua(e,t){Tg.set(e,t),rn(t,[e])}for(no=0;no<im.length;no++)ro=im[no],sm=ro.toLowerCase(),dm=ro[0].toUpperCase()+ro.slice(1),Ua(sm,"on"+dm);var ro,sm,dm,no;Ua(Ng,"onAnimationEnd");Ua(Rg,"onAnimationIteration");Ua(Mg,"onAnimationStart");Ua("dblclick","onDoubleClick");Ua("focusin","onFocus");Ua("focusout","onBlur");Ua(zg,"onTransitionEnd");Yn("onMouseEnter",["mouseout","mouseover"]);Yn("onMouseLeave",["mouseout","mouseover"]);Yn("onPointerEnter",["pointerout","pointerover"]);Yn("onPointerLeave",["pointerout","pointerover"]);rn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));rn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));rn("onBeforeInput",["compositionend","keypress","textInput","paste"]);rn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));rn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));rn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Br="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Lb=new Set("cancel close invalid load scroll toggle".split(" ").concat(Br));function cm(e,t,a){var n=e.type||"unknown-event";e.currentTarget=a,L0(n,t,void 0,e),e.currentTarget=null}function Ug(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],r=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var o=n.length-1;0<=o;o--){var i=n[o],s=i.instance,d=i.currentTarget;if(i=i.listener,s!==l&&r.isPropagationStopped())break e;cm(r,i,d),l=s}else for(o=0;o<n.length;o++){if(i=n[o],s=i.instance,d=i.currentTarget,i=i.listener,s!==l&&r.isPropagationStopped())break e;cm(r,i,d),l=s}}}if(So)throw e=Zs,So=!1,Zs=null,e}function Z(e,t){var a=t[ld];a===void 0&&(a=t[ld]=new Set);var n=e+"__bubble";a.has(n)||(Ag(t,e,2,!1),a.add(n))}function xs(e,t,a){var n=0;t&&(n|=4),Ag(a,e,n,t)}var lo="_reactListening"+Math.random().toString(36).slice(2);function rl(e){if(!e[lo]){e[lo]=!0,Vm.forEach(function(a){a!=="selectionchange"&&(Lb.has(a)||xs(a,!1,e),xs(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[lo]||(t[lo]=!0,xs("selectionchange",!1,t))}}function Ag(e,t,a,n){switch(_g(t)){case 1:var r=q0;break;case 4:r=V0;break;default:r=Ud}a=r.bind(null,t,a,e),r=void 0,!Ks||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),n?r!==void 0?e.addEventListener(t,a,{capture:!0,passive:r}):e.addEventListener(t,a,!0):r!==void 0?e.addEventListener(t,a,{passive:r}):e.addEventListener(t,a,!1)}function ks(e,t,a,n,r){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var o=n.tag;if(o===3||o===4){var i=n.stateNode.containerInfo;if(i===r||i.nodeType===8&&i.parentNode===r)break;if(o===4)for(o=n.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===r||s.nodeType===8&&s.parentNode===r))return;o=o.return}for(;i!==null;){if(o=Ka(i),o===null)return;if(s=o.tag,s===5||s===6){n=l=o;continue e}i=i.parentNode}}n=n.return}og(function(){var d=l,m=Rd(a),u=[];e:{var f=Tg.get(e);if(f!==void 0){var h=jd,v=e;switch(e){case"keypress":if(fo(a)===0)break e;case"keydown":case"keyup":h=lb;break;case"focusin":v="focus",h=vs;break;case"focusout":v="blur",h=vs;break;case"beforeblur":case"afterblur":h=vs;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Qu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=H0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=sb;break;case Ng:case Rg:case Mg:h=Y0;break;case zg:h=cb;break;case"scroll":h=$0;break;case"wheel":h=mb;break;case"copy":case"cut":case"paste":h=X0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Ju}var b=(t&4)!==0,C=!b&&e==="scroll",p=b?f!==null?f+"Capture":null:f;b=[];for(var c=d,g;c!==null;){g=c;var y=g.stateNode;if(g.tag===5&&y!==null&&(g=y,p!==null&&(y=Xr(c,p),y!=null&&b.push(ll(c,y,g)))),C)break;c=c.return}0<b.length&&(f=new h(f,v,null,a,m),u.push({event:f,listeners:b}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",f&&a!==Ws&&(v=a.relatedTarget||a.fromElement)&&(Ka(v)||v[la]))break e;if((h||f)&&(f=m.window===m?m:(f=m.ownerDocument)?f.defaultView||f.parentWindow:window,h?(v=a.relatedTarget||a.toElement,h=d,v=v?Ka(v):null,v!==null&&(C=ln(v),v!==C||v.tag!==5&&v.tag!==6)&&(v=null)):(h=null,v=d),h!==v)){if(b=Qu,y="onMouseLeave",p="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(b=Ju,y="onPointerLeave",p="onPointerEnter",c="pointer"),C=h==null?f:An(h),g=v==null?f:An(v),f=new b(y,c+"leave",h,a,m),f.target=C,f.relatedTarget=g,y=null,Ka(m)===d&&(b=new b(p,c+"enter",v,a,m),b.target=g,b.relatedTarget=C,y=b),C=y,h&&v)t:{for(b=h,p=v,c=0,g=b;g;g=Nn(g))c++;for(g=0,y=p;y;y=Nn(y))g++;for(;0<c-g;)b=Nn(b),c--;for(;0<g-c;)p=Nn(p),g--;for(;c--;){if(b===p||p!==null&&b===p.alternate)break t;b=Nn(b),p=Nn(p)}b=null}else b=null;h!==null&&um(u,f,h,b,!1),v!==null&&C!==null&&um(u,C,v,b,!0)}}e:{if(f=d?An(d):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var _=vb;else if(am(f))if(Ig)_=kb;else{_=wb;var x=_b}else(h=f.nodeName)&&h.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(_=xb);if(_&&(_=_(e,d))){Sg(u,_,a,m);break e}x&&x(e,f,d),e==="focusout"&&(x=f._wrapperState)&&x.controlled&&f.type==="number"&&Gs(f,"number",f.value)}switch(x=d?An(d):window,e){case"focusin":(am(x)||x.contentEditable==="true")&&(Tn=x,Js=d,$r=null);break;case"focusout":$r=Js=Tn=null;break;case"mousedown":ed=!0;break;case"contextmenu":case"mouseup":case"dragend":ed=!1,om(u,a,m);break;case"selectionchange":if(Ib)break;case"keydown":case"keyup":om(u,a,m)}var k;if(Bd)e:{switch(e){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else zn?kg(e,a)&&(S="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(S="onCompositionStart");S&&(xg&&a.locale!=="ko"&&(zn||S!=="onCompositionStart"?S==="onCompositionEnd"&&zn&&(k=wg()):(Ca=m,Ad="value"in Ca?Ca.value:Ca.textContent,zn=!0)),x=Po(d,S),0<x.length&&(S=new Xu(S,e,null,a,m),u.push({event:S,listeners:x}),k?S.data=k:(k=Cg(a),k!==null&&(S.data=k)))),(k=pb?fb(e,a):hb(e,a))&&(d=Po(d,"onBeforeInput"),0<d.length&&(m=new Xu("onBeforeInput","beforeinput",null,a,m),u.push({event:m,listeners:d}),m.data=k))}Ug(u,t)})}function ll(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Po(e,t){for(var a=t+"Capture",n=[];e!==null;){var r=e,l=r.stateNode;r.tag===5&&l!==null&&(r=l,l=Xr(e,a),l!=null&&n.unshift(ll(e,l,r)),l=Xr(e,t),l!=null&&n.push(ll(e,l,r))),e=e.return}return n}function Nn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function um(e,t,a,n,r){for(var l=t._reactName,o=[];a!==null&&a!==n;){var i=a,s=i.alternate,d=i.stateNode;if(s!==null&&s===n)break;i.tag===5&&d!==null&&(i=d,r?(s=Xr(a,l),s!=null&&o.unshift(ll(a,s,i))):r||(s=Xr(a,l),s!=null&&o.push(ll(a,s,i)))),a=a.return}o.length!==0&&e.push({event:t,listeners:o})}var Db=/\r\n?/g,Eb=/\u0000|\uFFFD/g;function mm(e){return(typeof e=="string"?e:""+e).replace(Db,`
`).replace(Eb,"")}function oo(e,t,a){if(t=mm(t),mm(e)!==t&&a)throw Error(I(425))}function No(){}var td=null,ad=null;function nd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var rd=typeof setTimeout=="function"?setTimeout:void 0,Pb=typeof clearTimeout=="function"?clearTimeout:void 0,gm=typeof Promise=="function"?Promise:void 0,Nb=typeof queueMicrotask=="function"?queueMicrotask:typeof gm<"u"?function(e){return gm.resolve(null).then(e).catch(Rb)}:rd;function Rb(e){setTimeout(function(){throw e})}function Cs(e,t){var a=t,n=0;do{var r=a.nextSibling;if(e.removeChild(a),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(n===0){e.removeChild(r),tl(t);return}n--}else a!=="$"&&a!=="$?"&&a!=="$!"||n++;a=r}while(a);tl(t)}function Ea(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function pm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}var rr=Math.random().toString(36).slice(2),Bt="__reactFiber$"+rr,ol="__reactProps$"+rr,la="__reactContainer$"+rr,ld="__reactEvents$"+rr,Mb="__reactListeners$"+rr,zb="__reactHandles$"+rr;function Ka(e){var t=e[Bt];if(t)return t;for(var a=e.parentNode;a;){if(t=a[la]||a[Bt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=pm(e);e!==null;){if(a=e[Bt])return a;e=pm(e)}return t}e=a,a=e.parentNode}return null}function fl(e){return e=e[Bt]||e[la],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function An(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(I(33))}function Qo(e){return e[ol]||null}var od=[],jn=-1;function Aa(e){return{current:e}}function Y(e){0>jn||(e.current=od[jn],od[jn]=null,jn--)}function K(e,t){jn++,od[jn]=e.current,e.current=t}var Ta={},ze=Aa(Ta),He=Aa(!1),Ja=Ta;function Qn(e,t){var a=e.type.contextTypes;if(!a)return Ta;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var r={},l;for(l in a)r[l]=t[l];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function Ke(e){return e=e.childContextTypes,e!=null}function Ro(){Y(He),Y(ze)}function fm(e,t,a){if(ze.current!==Ta)throw Error(I(168));K(ze,t),K(He,a)}function jg(e,t,a){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return a;n=n.getChildContext();for(var r in n)if(!(r in t))throw Error(I(108,_0(e)||"Unknown",r));return ae({},a,n)}function Mo(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ta,Ja=ze.current,K(ze,e),K(He,He.current),!0}function hm(e,t,a){var n=e.stateNode;if(!n)throw Error(I(169));a?(e=jg(e,t,Ja),n.__reactInternalMemoizedMergedChildContext=e,Y(He),Y(ze),K(ze,e)):Y(He),K(He,a)}var ea=null,Xo=!1,Ss=!1;function Og(e){ea===null?ea=[e]:ea.push(e)}function Tb(e){Xo=!0,Og(e)}function ja(){if(!Ss&&ea!==null){Ss=!0;var e=0,t=V;try{var a=ea;for(V=1;e<a.length;e++){var n=a[e];do n=n(!0);while(n!==null)}ea=null,Xo=!1}catch(r){throw ea!==null&&(ea=ea.slice(e+1)),cg(Md,ja),r}finally{V=t,Ss=!1}}return null}var On=[],Bn=0,zo=null,To=0,pt=[],ft=0,en=null,ta=1,aa="";function Wa(e,t){On[Bn++]=To,On[Bn++]=zo,zo=e,To=t}function Bg(e,t,a){pt[ft++]=ta,pt[ft++]=aa,pt[ft++]=en,en=e;var n=ta;e=aa;var r=32-Dt(n)-1;n&=~(1<<r),a+=1;var l=32-Dt(t)+r;if(30<l){var o=r-r%5;l=(n&(1<<o)-1).toString(32),n>>=o,r-=o,ta=1<<32-Dt(t)+r|a<<r|n,aa=l+e}else ta=1<<l|a<<r|n,aa=e}function Fd(e){e.return!==null&&(Wa(e,1),Bg(e,1,0))}function qd(e){for(;e===zo;)zo=On[--Bn],On[Bn]=null,To=On[--Bn],On[Bn]=null;for(;e===en;)en=pt[--ft],pt[ft]=null,aa=pt[--ft],pt[ft]=null,ta=pt[--ft],pt[ft]=null}var nt=null,at=null,X=!1,Lt=null;function Gg(e,t){var a=ht(5,null,null,0);a.elementType="DELETED",a.stateNode=t,a.return=e,t=e.deletions,t===null?(e.deletions=[a],e.flags|=16):t.push(a)}function ym(e,t){switch(e.tag){case 5:var a=e.type;return t=t.nodeType!==1||a.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,nt=e,at=Ea(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,nt=e,at=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(a=en!==null?{id:ta,overflow:aa}:null,e.memoizedState={dehydrated:t,treeContext:a,retryLane:1073741824},a=ht(18,null,null,0),a.stateNode=t,a.return=e,e.child=a,nt=e,at=null,!0):!1;default:return!1}}function id(e){return(e.mode&1)!==0&&(e.flags&128)===0}function sd(e){if(X){var t=at;if(t){var a=t;if(!ym(e,t)){if(id(e))throw Error(I(418));t=Ea(a.nextSibling);var n=nt;t&&ym(e,t)?Gg(n,a):(e.flags=e.flags&-4097|2,X=!1,nt=e)}}else{if(id(e))throw Error(I(418));e.flags=e.flags&-4097|2,X=!1,nt=e}}}function bm(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;nt=e}function io(e){if(e!==nt)return!1;if(!X)return bm(e),X=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!nd(e.type,e.memoizedProps)),t&&(t=at)){if(id(e))throw Fg(),Error(I(418));for(;t;)Gg(e,t),t=Ea(t.nextSibling)}if(bm(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"){if(t===0){at=Ea(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++}e=e.nextSibling}at=null}}else at=nt?Ea(e.stateNode.nextSibling):null;return!0}function Fg(){for(var e=at;e;)e=Ea(e.nextSibling)}function Xn(){at=nt=null,X=!1}function Vd(e){Lt===null?Lt=[e]:Lt.push(e)}var Ub=sa.ReactCurrentBatchConfig;function Mr(e,t,a){if(e=a.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(I(309));var n=a.stateNode}if(!n)throw Error(I(147,e));var r=n,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(o){var i=r.refs;o===null?delete i[l]:i[l]=o},t._stringRef=l,t)}if(typeof e!="string")throw Error(I(284));if(!a._owner)throw Error(I(290,e))}return e}function so(e,t){throw e=Object.prototype.toString.call(t),Error(I(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function vm(e){var t=e._init;return t(e._payload)}function qg(e){function t(p,c){if(e){var g=p.deletions;g===null?(p.deletions=[c],p.flags|=16):g.push(c)}}function a(p,c){if(!e)return null;for(;c!==null;)t(p,c),c=c.sibling;return null}function n(p,c){for(p=new Map;c!==null;)c.key!==null?p.set(c.key,c):p.set(c.index,c),c=c.sibling;return p}function r(p,c){return p=Ma(p,c),p.index=0,p.sibling=null,p}function l(p,c,g){return p.index=g,e?(g=p.alternate,g!==null?(g=g.index,g<c?(p.flags|=2,c):g):(p.flags|=2,c)):(p.flags|=1048576,c)}function o(p){return e&&p.alternate===null&&(p.flags|=2),p}function i(p,c,g,y){return c===null||c.tag!==6?(c=Rs(g,p.mode,y),c.return=p,c):(c=r(c,g),c.return=p,c)}function s(p,c,g,y){var _=g.type;return _===Mn?m(p,c,g.props.children,y,g.key):c!==null&&(c.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===_a&&vm(_)===c.type)?(y=r(c,g.props),y.ref=Mr(p,c,g),y.return=p,y):(y=xo(g.type,g.key,g.props,null,p.mode,y),y.ref=Mr(p,c,g),y.return=p,y)}function d(p,c,g,y){return c===null||c.tag!==4||c.stateNode.containerInfo!==g.containerInfo||c.stateNode.implementation!==g.implementation?(c=Ms(g,p.mode,y),c.return=p,c):(c=r(c,g.children||[]),c.return=p,c)}function m(p,c,g,y,_){return c===null||c.tag!==7?(c=Xa(g,p.mode,y,_),c.return=p,c):(c=r(c,g),c.return=p,c)}function u(p,c,g){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Rs(""+c,p.mode,g),c.return=p,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Hl:return g=xo(c.type,c.key,c.props,null,p.mode,g),g.ref=Mr(p,null,c),g.return=p,g;case Rn:return c=Ms(c,p.mode,g),c.return=p,c;case _a:var y=c._init;return u(p,y(c._payload),g)}if(jr(c)||Er(c))return c=Xa(c,p.mode,g,null),c.return=p,c;so(p,c)}return null}function f(p,c,g,y){var _=c!==null?c.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return _!==null?null:i(p,c,""+g,y);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Hl:return g.key===_?s(p,c,g,y):null;case Rn:return g.key===_?d(p,c,g,y):null;case _a:return _=g._init,f(p,c,_(g._payload),y)}if(jr(g)||Er(g))return _!==null?null:m(p,c,g,y,null);so(p,g)}return null}function h(p,c,g,y,_){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(g)||null,i(c,p,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Hl:return p=p.get(y.key===null?g:y.key)||null,s(c,p,y,_);case Rn:return p=p.get(y.key===null?g:y.key)||null,d(c,p,y,_);case _a:var x=y._init;return h(p,c,g,x(y._payload),_)}if(jr(y)||Er(y))return p=p.get(g)||null,m(c,p,y,_,null);so(c,y)}return null}function v(p,c,g,y){for(var _=null,x=null,k=c,S=c=0,L=null;k!==null&&S<g.length;S++){k.index>S?(L=k,k=null):L=k.sibling;var D=f(p,k,g[S],y);if(D===null){k===null&&(k=L);break}e&&k&&D.alternate===null&&t(p,k),c=l(D,c,S),x===null?_=D:x.sibling=D,x=D,k=L}if(S===g.length)return a(p,k),X&&Wa(p,S),_;if(k===null){for(;S<g.length;S++)k=u(p,g[S],y),k!==null&&(c=l(k,c,S),x===null?_=k:x.sibling=k,x=k);return X&&Wa(p,S),_}for(k=n(p,k);S<g.length;S++)L=h(k,p,S,g[S],y),L!==null&&(e&&L.alternate!==null&&k.delete(L.key===null?S:L.key),c=l(L,c,S),x===null?_=L:x.sibling=L,x=L);return e&&k.forEach(function(P){return t(p,P)}),X&&Wa(p,S),_}function b(p,c,g,y){var _=Er(g);if(typeof _!="function")throw Error(I(150));if(g=_.call(g),g==null)throw Error(I(151));for(var x=_=null,k=c,S=c=0,L=null,D=g.next();k!==null&&!D.done;S++,D=g.next()){k.index>S?(L=k,k=null):L=k.sibling;var P=f(p,k,D.value,y);if(P===null){k===null&&(k=L);break}e&&k&&P.alternate===null&&t(p,k),c=l(P,c,S),x===null?_=P:x.sibling=P,x=P,k=L}if(D.done)return a(p,k),X&&Wa(p,S),_;if(k===null){for(;!D.done;S++,D=g.next())D=u(p,D.value,y),D!==null&&(c=l(D,c,S),x===null?_=D:x.sibling=D,x=D);return X&&Wa(p,S),_}for(k=n(p,k);!D.done;S++,D=g.next())D=h(k,p,S,D.value,y),D!==null&&(e&&D.alternate!==null&&k.delete(D.key===null?S:D.key),c=l(D,c,S),x===null?_=D:x.sibling=D,x=D);return e&&k.forEach(function(U){return t(p,U)}),X&&Wa(p,S),_}function C(p,c,g,y){if(typeof g=="object"&&g!==null&&g.type===Mn&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Hl:e:{for(var _=g.key,x=c;x!==null;){if(x.key===_){if(_=g.type,_===Mn){if(x.tag===7){a(p,x.sibling),c=r(x,g.props.children),c.return=p,p=c;break e}}else if(x.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===_a&&vm(_)===x.type){a(p,x.sibling),c=r(x,g.props),c.ref=Mr(p,x,g),c.return=p,p=c;break e}a(p,x);break}else t(p,x);x=x.sibling}g.type===Mn?(c=Xa(g.props.children,p.mode,y,g.key),c.return=p,p=c):(y=xo(g.type,g.key,g.props,null,p.mode,y),y.ref=Mr(p,c,g),y.return=p,p=y)}return o(p);case Rn:e:{for(x=g.key;c!==null;){if(c.key===x)if(c.tag===4&&c.stateNode.containerInfo===g.containerInfo&&c.stateNode.implementation===g.implementation){a(p,c.sibling),c=r(c,g.children||[]),c.return=p,p=c;break e}else{a(p,c);break}else t(p,c);c=c.sibling}c=Ms(g,p.mode,y),c.return=p,p=c}return o(p);case _a:return x=g._init,C(p,c,x(g._payload),y)}if(jr(g))return v(p,c,g,y);if(Er(g))return b(p,c,g,y);so(p,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,c!==null&&c.tag===6?(a(p,c.sibling),c=r(c,g),c.return=p,p=c):(a(p,c),c=Rs(g,p.mode,y),c.return=p,p=c),o(p)):a(p,c)}return C}var Jn=qg(!0),Vg=qg(!1),Uo=Aa(null),Ao=null,Gn=null,$d=null;function Wd(){$d=Gn=Ao=null}function Hd(e){var t=Uo.current;Y(Uo),e._currentValue=t}function dd(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Kn(e,t){Ao=e,$d=Gn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(We=!0),e.firstContext=null)}function bt(e){var t=e._currentValue;if($d!==e)if(e={context:e,memoizedValue:t,next:null},Gn===null){if(Ao===null)throw Error(I(308));Gn=e,Ao.dependencies={lanes:0,firstContext:e}}else Gn=Gn.next=e;return t}var Za=null;function Kd(e){Za===null?Za=[e]:Za.push(e)}function $g(e,t,a,n){var r=t.interleaved;return r===null?(a.next=a,Kd(t)):(a.next=r.next,r.next=a),t.interleaved=a,oa(e,n)}function oa(e,t){e.lanes|=t;var a=e.alternate;for(a!==null&&(a.lanes|=t),a=e,e=e.return;e!==null;)e.childLanes|=t,a=e.alternate,a!==null&&(a.childLanes|=t),a=e,e=e.return;return a.tag===3?a.stateNode:null}var wa=!1;function Zd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Wg(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function na(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Pa(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(O&2)!==0){var r=n.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),n.pending=t,oa(e,a)}return r=n.interleaved,r===null?(t.next=t,Kd(n)):(t.next=r.next,r.next=t),n.interleaved=t,oa(e,a)}function ho(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,zd(e,a)}}function _m(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var r=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var o={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};l===null?r=l=o:l=l.next=o,a=a.next}while(a!==null);l===null?r=l=t:l=l.next=t}else r=l=t;a={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:l,shared:n.shared,effects:n.effects},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}function jo(e,t,a,n){var r=e.updateQueue;wa=!1;var l=r.firstBaseUpdate,o=r.lastBaseUpdate,i=r.shared.pending;if(i!==null){r.shared.pending=null;var s=i,d=s.next;s.next=null,o===null?l=d:o.next=d,o=s;var m=e.alternate;m!==null&&(m=m.updateQueue,i=m.lastBaseUpdate,i!==o&&(i===null?m.firstBaseUpdate=d:i.next=d,m.lastBaseUpdate=s))}if(l!==null){var u=r.baseState;o=0,m=d=s=null,i=l;do{var f=i.lane,h=i.eventTime;if((n&f)===f){m!==null&&(m=m.next={eventTime:h,lane:0,tag:i.tag,payload:i.payload,callback:i.callback,next:null});e:{var v=e,b=i;switch(f=t,h=a,b.tag){case 1:if(v=b.payload,typeof v=="function"){u=v.call(h,u,f);break e}u=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=b.payload,f=typeof v=="function"?v.call(h,u,f):v,f==null)break e;u=ae({},u,f);break e;case 2:wa=!0}}i.callback!==null&&i.lane!==0&&(e.flags|=64,f=r.effects,f===null?r.effects=[i]:f.push(i))}else h={eventTime:h,lane:f,tag:i.tag,payload:i.payload,callback:i.callback,next:null},m===null?(d=m=h,s=u):m=m.next=h,o|=f;if(i=i.next,i===null){if(i=r.shared.pending,i===null)break;f=i,i=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(m===null&&(s=u),r.baseState=s,r.firstBaseUpdate=d,r.lastBaseUpdate=m,t=r.shared.interleaved,t!==null){r=t;do o|=r.lane,r=r.next;while(r!==t)}else l===null&&(r.shared.lanes=0);an|=o,e.lanes=o,e.memoizedState=u}}function wm(e,t,a){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],r=n.callback;if(r!==null){if(n.callback=null,n=a,typeof r!="function")throw Error(I(191,r));r.call(n)}}}var hl={},Ft=Aa(hl),il=Aa(hl),sl=Aa(hl);function Ya(e){if(e===hl)throw Error(I(174));return e}function Yd(e,t){switch(K(sl,t),K(il,e),K(Ft,hl),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:qs(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=qs(t,e)}Y(Ft),K(Ft,t)}function er(){Y(Ft),Y(il),Y(sl)}function Hg(e){Ya(sl.current);var t=Ya(Ft.current),a=qs(t,e.type);t!==a&&(K(il,e),K(Ft,a))}function Qd(e){il.current===e&&(Y(Ft),Y(il))}var ee=Aa(0);function Oo(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Is=[];function Xd(){for(var e=0;e<Is.length;e++)Is[e]._workInProgressVersionPrimary=null;Is.length=0}var yo=sa.ReactCurrentDispatcher,Ls=sa.ReactCurrentBatchConfig,tn=0,te=null,ye=null,we=null,Bo=!1,Wr=!1,dl=0,Ab=0;function Ne(){throw Error(I(321))}function Jd(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Pt(e[a],t[a]))return!1;return!0}function ec(e,t,a,n,r,l){if(tn=l,te=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,yo.current=e===null||e.memoizedState===null?Gb:Fb,e=a(n,r),Wr){l=0;do{if(Wr=!1,dl=0,25<=l)throw Error(I(301));l+=1,we=ye=null,t.updateQueue=null,yo.current=qb,e=a(n,r)}while(Wr)}if(yo.current=Go,t=ye!==null&&ye.next!==null,tn=0,we=ye=te=null,Bo=!1,t)throw Error(I(300));return e}function tc(){var e=dl!==0;return dl=0,e}function Ot(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return we===null?te.memoizedState=we=e:we=we.next=e,we}function vt(){if(ye===null){var e=te.alternate;e=e!==null?e.memoizedState:null}else e=ye.next;var t=we===null?te.memoizedState:we.next;if(t!==null)we=t,ye=e;else{if(e===null)throw Error(I(310));ye=e,e={memoizedState:ye.memoizedState,baseState:ye.baseState,baseQueue:ye.baseQueue,queue:ye.queue,next:null},we===null?te.memoizedState=we=e:we=we.next=e}return we}function cl(e,t){return typeof t=="function"?t(e):t}function Ds(e){var t=vt(),a=t.queue;if(a===null)throw Error(I(311));a.lastRenderedReducer=e;var n=ye,r=n.baseQueue,l=a.pending;if(l!==null){if(r!==null){var o=r.next;r.next=l.next,l.next=o}n.baseQueue=r=l,a.pending=null}if(r!==null){l=r.next,n=n.baseState;var i=o=null,s=null,d=l;do{var m=d.lane;if((tn&m)===m)s!==null&&(s=s.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),n=d.hasEagerState?d.eagerState:e(n,d.action);else{var u={lane:m,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};s===null?(i=s=u,o=n):s=s.next=u,te.lanes|=m,an|=m}d=d.next}while(d!==null&&d!==l);s===null?o=n:s.next=i,Pt(n,t.memoizedState)||(We=!0),t.memoizedState=n,t.baseState=o,t.baseQueue=s,a.lastRenderedState=n}if(e=a.interleaved,e!==null){r=e;do l=r.lane,te.lanes|=l,an|=l,r=r.next;while(r!==e)}else r===null&&(a.lanes=0);return[t.memoizedState,a.dispatch]}function Es(e){var t=vt(),a=t.queue;if(a===null)throw Error(I(311));a.lastRenderedReducer=e;var n=a.dispatch,r=a.pending,l=t.memoizedState;if(r!==null){a.pending=null;var o=r=r.next;do l=e(l,o.action),o=o.next;while(o!==r);Pt(l,t.memoizedState)||(We=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function Kg(){}function Zg(e,t){var a=te,n=vt(),r=t(),l=!Pt(n.memoizedState,r);if(l&&(n.memoizedState=r,We=!0),n=n.queue,ac(Xg.bind(null,a,n,e),[e]),n.getSnapshot!==t||l||we!==null&&we.memoizedState.tag&1){if(a.flags|=2048,ul(9,Qg.bind(null,a,n,r,t),void 0,null),xe===null)throw Error(I(349));(tn&30)!==0||Yg(a,t,r)}return r}function Yg(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=te.updateQueue,t===null?(t={lastEffect:null,stores:null},te.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Qg(e,t,a,n){t.value=a,t.getSnapshot=n,Jg(t)&&ep(e)}function Xg(e,t,a){return a(function(){Jg(t)&&ep(e)})}function Jg(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Pt(e,a)}catch{return!0}}function ep(e){var t=oa(e,1);t!==null&&Et(t,e,1,-1)}function xm(e){var t=Ot();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:cl,lastRenderedState:e},t.queue=e,e=e.dispatch=Bb.bind(null,te,e),[t.memoizedState,e]}function ul(e,t,a,n){return e={tag:e,create:t,destroy:a,deps:n,next:null},t=te.updateQueue,t===null?(t={lastEffect:null,stores:null},te.updateQueue=t,t.lastEffect=e.next=e):(a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e)),e}function tp(){return vt().memoizedState}function bo(e,t,a,n){var r=Ot();te.flags|=e,r.memoizedState=ul(1|t,a,void 0,n===void 0?null:n)}function Jo(e,t,a,n){var r=vt();n=n===void 0?null:n;var l=void 0;if(ye!==null){var o=ye.memoizedState;if(l=o.destroy,n!==null&&Jd(n,o.deps)){r.memoizedState=ul(t,a,l,n);return}}te.flags|=e,r.memoizedState=ul(1|t,a,l,n)}function km(e,t){return bo(8390656,8,e,t)}function ac(e,t){return Jo(2048,8,e,t)}function ap(e,t){return Jo(4,2,e,t)}function np(e,t){return Jo(4,4,e,t)}function rp(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function lp(e,t,a){return a=a!=null?a.concat([e]):null,Jo(4,4,rp.bind(null,t,e),a)}function nc(){}function op(e,t){var a=vt();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&Jd(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function ip(e,t){var a=vt();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&Jd(t,n[1])?n[0]:(e=e(),a.memoizedState=[e,t],e)}function sp(e,t,a){return(tn&21)===0?(e.baseState&&(e.baseState=!1,We=!0),e.memoizedState=a):(Pt(a,t)||(a=gg(),te.lanes|=a,an|=a,e.baseState=!0),t)}function jb(e,t){var a=V;V=a!==0&&4>a?a:4,e(!0);var n=Ls.transition;Ls.transition={};try{e(!1),t()}finally{V=a,Ls.transition=n}}function dp(){return vt().memoizedState}function Ob(e,t,a){var n=Ra(e);if(a={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null},cp(e))up(t,a);else if(a=$g(e,t,a,n),a!==null){var r=Ge();Et(a,e,n,r),mp(a,t,n)}}function Bb(e,t,a){var n=Ra(e),r={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null};if(cp(e))up(t,r);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var o=t.lastRenderedState,i=l(o,a);if(r.hasEagerState=!0,r.eagerState=i,Pt(i,o)){var s=t.interleaved;s===null?(r.next=r,Kd(t)):(r.next=s.next,s.next=r),t.interleaved=r;return}}catch{}a=$g(e,t,r,n),a!==null&&(r=Ge(),Et(a,e,n,r),mp(a,t,n))}}function cp(e){var t=e.alternate;return e===te||t!==null&&t===te}function up(e,t){Wr=Bo=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function mp(e,t,a){if((a&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,zd(e,a)}}var Go={readContext:bt,useCallback:Ne,useContext:Ne,useEffect:Ne,useImperativeHandle:Ne,useInsertionEffect:Ne,useLayoutEffect:Ne,useMemo:Ne,useReducer:Ne,useRef:Ne,useState:Ne,useDebugValue:Ne,useDeferredValue:Ne,useTransition:Ne,useMutableSource:Ne,useSyncExternalStore:Ne,useId:Ne,unstable_isNewReconciler:!1},Gb={readContext:bt,useCallback:function(e,t){return Ot().memoizedState=[e,t===void 0?null:t],e},useContext:bt,useEffect:km,useImperativeHandle:function(e,t,a){return a=a!=null?a.concat([e]):null,bo(4194308,4,rp.bind(null,t,e),a)},useLayoutEffect:function(e,t){return bo(4194308,4,e,t)},useInsertionEffect:function(e,t){return bo(4,2,e,t)},useMemo:function(e,t){var a=Ot();return t=t===void 0?null:t,e=e(),a.memoizedState=[e,t],e},useReducer:function(e,t,a){var n=Ot();return t=a!==void 0?a(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=Ob.bind(null,te,e),[n.memoizedState,e]},useRef:function(e){var t=Ot();return e={current:e},t.memoizedState=e},useState:xm,useDebugValue:nc,useDeferredValue:function(e){return Ot().memoizedState=e},useTransition:function(){var e=xm(!1),t=e[0];return e=jb.bind(null,e[1]),Ot().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,a){var n=te,r=Ot();if(X){if(a===void 0)throw Error(I(407));a=a()}else{if(a=t(),xe===null)throw Error(I(349));(tn&30)!==0||Yg(n,t,a)}r.memoizedState=a;var l={value:a,getSnapshot:t};return r.queue=l,km(Xg.bind(null,n,l,e),[e]),n.flags|=2048,ul(9,Qg.bind(null,n,l,a,t),void 0,null),a},useId:function(){var e=Ot(),t=xe.identifierPrefix;if(X){var a=aa,n=ta;a=(n&~(1<<32-Dt(n)-1)).toString(32)+a,t=":"+t+"R"+a,a=dl++,0<a&&(t+="H"+a.toString(32)),t+=":"}else a=Ab++,t=":"+t+"r"+a.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Fb={readContext:bt,useCallback:op,useContext:bt,useEffect:ac,useImperativeHandle:lp,useInsertionEffect:ap,useLayoutEffect:np,useMemo:ip,useReducer:Ds,useRef:tp,useState:function(){return Ds(cl)},useDebugValue:nc,useDeferredValue:function(e){var t=vt();return sp(t,ye.memoizedState,e)},useTransition:function(){var e=Ds(cl)[0],t=vt().memoizedState;return[e,t]},useMutableSource:Kg,useSyncExternalStore:Zg,useId:dp,unstable_isNewReconciler:!1},qb={readContext:bt,useCallback:op,useContext:bt,useEffect:ac,useImperativeHandle:lp,useInsertionEffect:ap,useLayoutEffect:np,useMemo:ip,useReducer:Es,useRef:tp,useState:function(){return Es(cl)},useDebugValue:nc,useDeferredValue:function(e){var t=vt();return ye===null?t.memoizedState=e:sp(t,ye.memoizedState,e)},useTransition:function(){var e=Es(cl)[0],t=vt().memoizedState;return[e,t]},useMutableSource:Kg,useSyncExternalStore:Zg,useId:dp,unstable_isNewReconciler:!1};function St(e,t){if(e&&e.defaultProps){t=ae({},t),e=e.defaultProps;for(var a in e)t[a]===void 0&&(t[a]=e[a]);return t}return t}function cd(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:ae({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ei={isMounted:function(e){return(e=e._reactInternals)?ln(e)===e:!1},enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Ge(),r=Ra(e),l=na(n,r);l.payload=t,a!=null&&(l.callback=a),t=Pa(e,l,r),t!==null&&(Et(t,e,r,n),ho(t,e,r))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Ge(),r=Ra(e),l=na(n,r);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=Pa(e,l,r),t!==null&&(Et(t,e,r,n),ho(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ge(),n=Ra(e),r=na(a,n);r.tag=2,t!=null&&(r.callback=t),t=Pa(e,r,n),t!==null&&(Et(t,e,n,a),ho(t,e,n))}};function Cm(e,t,a,n,r,l,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,o):t.prototype&&t.prototype.isPureReactComponent?!nl(a,n)||!nl(r,l):!0}function gp(e,t,a){var n=!1,r=Ta,l=t.contextType;return typeof l=="object"&&l!==null?l=bt(l):(r=Ke(t)?Ja:ze.current,n=t.contextTypes,l=(n=n!=null)?Qn(e,r):Ta),t=new t(a,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ei,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=l),t}function Sm(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&ei.enqueueReplaceState(t,t.state,null)}function ud(e,t,a,n){var r=e.stateNode;r.props=a,r.state=e.memoizedState,r.refs={},Zd(e);var l=t.contextType;typeof l=="object"&&l!==null?r.context=bt(l):(l=Ke(t)?Ja:ze.current,r.context=Qn(e,l)),r.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(cd(e,t,l,a),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&ei.enqueueReplaceState(r,r.state,null),jo(e,a,r,n),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function tr(e,t){try{var a="",n=t;do a+=v0(n),n=n.return;while(n);var r=a}catch(l){r=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:r,digest:null}}function Ps(e,t,a){return{value:e,source:null,stack:a??null,digest:t??null}}function md(e,t){try{console.error(t.value)}catch(a){setTimeout(function(){throw a})}}var Vb=typeof WeakMap=="function"?WeakMap:Map;function pp(e,t,a){a=na(-1,a),a.tag=3,a.payload={element:null};var n=t.value;return a.callback=function(){qo||(qo=!0,xd=n),md(e,t)},a}function fp(e,t,a){a=na(-1,a),a.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var r=t.value;a.payload=function(){return n(r)},a.callback=function(){md(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(a.callback=function(){md(e,t),typeof n!="function"&&(Na===null?Na=new Set([this]):Na.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),a}function Im(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Vb;var r=new Set;n.set(t,r)}else r=n.get(t),r===void 0&&(r=new Set,n.set(t,r));r.has(a)||(r.add(a),e=rv.bind(null,e,t,a),t.then(e,e))}function Lm(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Dm(e,t,a,n,r){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(t=na(-1,1),t.tag=2,Pa(a,t,1))),a.lanes|=1),e):(e.flags|=65536,e.lanes=r,e)}var $b=sa.ReactCurrentOwner,We=!1;function Be(e,t,a,n){t.child=e===null?Vg(t,null,a,n):Jn(t,e.child,a,n)}function Em(e,t,a,n,r){a=a.render;var l=t.ref;return Kn(t,r),n=ec(e,t,a,n,l,r),a=tc(),e!==null&&!We?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,ia(e,t,r)):(X&&a&&Fd(t),t.flags|=1,Be(e,t,n,r),t.child)}function Pm(e,t,a,n,r){if(e===null){var l=a.type;return typeof l=="function"&&!uc(l)&&l.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(t.tag=15,t.type=l,hp(e,t,l,n,r)):(e=xo(a.type,null,n,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&r)===0){var o=l.memoizedProps;if(a=a.compare,a=a!==null?a:nl,a(o,n)&&e.ref===t.ref)return ia(e,t,r)}return t.flags|=1,e=Ma(l,n),e.ref=t.ref,e.return=t,t.child=e}function hp(e,t,a,n,r){if(e!==null){var l=e.memoizedProps;if(nl(l,n)&&e.ref===t.ref)if(We=!1,t.pendingProps=n=l,(e.lanes&r)!==0)(e.flags&131072)!==0&&(We=!0);else return t.lanes=e.lanes,ia(e,t,r)}return gd(e,t,a,n,r)}function yp(e,t,a){var n=t.pendingProps,r=n.children,l=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},K(qn,tt),tt|=a;else{if((a&1073741824)===0)return e=l!==null?l.baseLanes|a:a,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,K(qn,tt),tt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=l!==null?l.baseLanes:a,K(qn,tt),tt|=n}else l!==null?(n=l.baseLanes|a,t.memoizedState=null):n=a,K(qn,tt),tt|=n;return Be(e,t,r,a),t.child}function bp(e,t){var a=t.ref;(e===null&&a!==null||e!==null&&e.ref!==a)&&(t.flags|=512,t.flags|=2097152)}function gd(e,t,a,n,r){var l=Ke(a)?Ja:ze.current;return l=Qn(t,l),Kn(t,r),a=ec(e,t,a,n,l,r),n=tc(),e!==null&&!We?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,ia(e,t,r)):(X&&n&&Fd(t),t.flags|=1,Be(e,t,a,r),t.child)}function Nm(e,t,a,n,r){if(Ke(a)){var l=!0;Mo(t)}else l=!1;if(Kn(t,r),t.stateNode===null)vo(e,t),gp(t,a,n),ud(t,a,n,r),n=!0;else if(e===null){var o=t.stateNode,i=t.memoizedProps;o.props=i;var s=o.context,d=a.contextType;typeof d=="object"&&d!==null?d=bt(d):(d=Ke(a)?Ja:ze.current,d=Qn(t,d));var m=a.getDerivedStateFromProps,u=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function";u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==n||s!==d)&&Sm(t,o,n,d),wa=!1;var f=t.memoizedState;o.state=f,jo(t,n,o,r),s=t.memoizedState,i!==n||f!==s||He.current||wa?(typeof m=="function"&&(cd(t,a,m,n),s=t.memoizedState),(i=wa||Cm(t,a,i,n,f,s,d))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=s),o.props=n,o.state=s,o.context=d,n=i):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{o=t.stateNode,Wg(e,t),i=t.memoizedProps,d=t.type===t.elementType?i:St(t.type,i),o.props=d,u=t.pendingProps,f=o.context,s=a.contextType,typeof s=="object"&&s!==null?s=bt(s):(s=Ke(a)?Ja:ze.current,s=Qn(t,s));var h=a.getDerivedStateFromProps;(m=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==u||f!==s)&&Sm(t,o,n,s),wa=!1,f=t.memoizedState,o.state=f,jo(t,n,o,r);var v=t.memoizedState;i!==u||f!==v||He.current||wa?(typeof h=="function"&&(cd(t,a,h,n),v=t.memoizedState),(d=wa||Cm(t,a,d,n,f,v,s)||!1)?(m||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(n,v,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(n,v,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=v),o.props=n,o.state=v,o.context=s,n=d):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),n=!1)}return pd(e,t,a,n,l,r)}function pd(e,t,a,n,r,l){bp(e,t);var o=(t.flags&128)!==0;if(!n&&!o)return r&&hm(t,a,!1),ia(e,t,l);n=t.stateNode,$b.current=t;var i=o&&typeof a.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&o?(t.child=Jn(t,e.child,null,l),t.child=Jn(t,null,i,l)):Be(e,t,i,l),t.memoizedState=n.state,r&&hm(t,a,!0),t.child}function vp(e){var t=e.stateNode;t.pendingContext?fm(e,t.pendingContext,t.pendingContext!==t.context):t.context&&fm(e,t.context,!1),Yd(e,t.containerInfo)}function Rm(e,t,a,n,r){return Xn(),Vd(r),t.flags|=256,Be(e,t,a,n),t.child}var fd={dehydrated:null,treeContext:null,retryLane:0};function hd(e){return{baseLanes:e,cachePool:null,transitions:null}}function _p(e,t,a){var n=t.pendingProps,r=ee.current,l=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(r&2)!==0),i?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),K(ee,r&1),e===null)return sd(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(o=n.children,e=n.fallback,l?(n=t.mode,l=t.child,o={mode:"hidden",children:o},(n&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=o):l=ni(o,n,0,null),e=Xa(e,n,a,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=hd(a),t.memoizedState=fd,e):rc(t,o));if(r=e.memoizedState,r!==null&&(i=r.dehydrated,i!==null))return Wb(e,t,o,n,i,r,a);if(l){l=n.fallback,o=t.mode,r=e.child,i=r.sibling;var s={mode:"hidden",children:n.children};return(o&1)===0&&t.child!==r?(n=t.child,n.childLanes=0,n.pendingProps=s,t.deletions=null):(n=Ma(r,s),n.subtreeFlags=r.subtreeFlags&14680064),i!==null?l=Ma(i,l):(l=Xa(l,o,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,n=l,l=t.child,o=e.child.memoizedState,o=o===null?hd(a):{baseLanes:o.baseLanes|a,cachePool:null,transitions:o.transitions},l.memoizedState=o,l.childLanes=e.childLanes&~a,t.memoizedState=fd,n}return l=e.child,e=l.sibling,n=Ma(l,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=a),n.return=t,n.sibling=null,e!==null&&(a=t.deletions,a===null?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=n,t.memoizedState=null,n}function rc(e,t){return t=ni({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function co(e,t,a,n){return n!==null&&Vd(n),Jn(t,e.child,null,a),e=rc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Wb(e,t,a,n,r,l,o){if(a)return t.flags&256?(t.flags&=-257,n=Ps(Error(I(422))),co(e,t,o,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=n.fallback,r=t.mode,n=ni({mode:"visible",children:n.children},r,0,null),l=Xa(l,r,o,null),l.flags|=2,n.return=t,l.return=t,n.sibling=l,t.child=n,(t.mode&1)!==0&&Jn(t,e.child,null,o),t.child.memoizedState=hd(o),t.memoizedState=fd,l);if((t.mode&1)===0)return co(e,t,o,null);if(r.data==="$!"){if(n=r.nextSibling&&r.nextSibling.dataset,n)var i=n.dgst;return n=i,l=Error(I(419)),n=Ps(l,n,void 0),co(e,t,o,n)}if(i=(o&e.childLanes)!==0,We||i){if(n=xe,n!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(n.suspendedLanes|o))!==0?0:r,r!==0&&r!==l.retryLane&&(l.retryLane=r,oa(e,r),Et(n,e,r,-1))}return cc(),n=Ps(Error(I(421))),co(e,t,o,n)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=lv.bind(null,e),r._reactRetry=t,null):(e=l.treeContext,at=Ea(r.nextSibling),nt=t,X=!0,Lt=null,e!==null&&(pt[ft++]=ta,pt[ft++]=aa,pt[ft++]=en,ta=e.id,aa=e.overflow,en=t),t=rc(t,n.children),t.flags|=4096,t)}function Mm(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),dd(e.return,t,a)}function Ns(e,t,a,n,r){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:r}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=n,l.tail=a,l.tailMode=r)}function wp(e,t,a){var n=t.pendingProps,r=n.revealOrder,l=n.tail;if(Be(e,t,n.children,a),n=ee.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Mm(e,a,t);else if(e.tag===19)Mm(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(K(ee,n),(t.mode&1)===0)t.memoizedState=null;else switch(r){case"forwards":for(a=t.child,r=null;a!==null;)e=a.alternate,e!==null&&Oo(e)===null&&(r=a),a=a.sibling;a=r,a===null?(r=t.child,t.child=null):(r=a.sibling,a.sibling=null),Ns(t,!1,r,a,l);break;case"backwards":for(a=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Oo(e)===null){t.child=r;break}e=r.sibling,r.sibling=a,a=r,r=e}Ns(t,!0,a,null,l);break;case"together":Ns(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function vo(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function ia(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),an|=t.lanes,(a&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(I(153));if(t.child!==null){for(e=t.child,a=Ma(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Ma(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Hb(e,t,a){switch(t.tag){case 3:vp(t),Xn();break;case 5:Hg(t);break;case 1:Ke(t.type)&&Mo(t);break;case 4:Yd(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,r=t.memoizedProps.value;K(Uo,n._currentValue),n._currentValue=r;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(K(ee,ee.current&1),t.flags|=128,null):(a&t.child.childLanes)!==0?_p(e,t,a):(K(ee,ee.current&1),e=ia(e,t,a),e!==null?e.sibling:null);K(ee,ee.current&1);break;case 19:if(n=(a&t.childLanes)!==0,(e.flags&128)!==0){if(n)return wp(e,t,a);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),K(ee,ee.current),n)break;return null;case 22:case 23:return t.lanes=0,yp(e,t,a)}return ia(e,t,a)}var xp,yd,kp,Cp;xp=function(e,t){for(var a=t.child;a!==null;){if(a.tag===5||a.tag===6)e.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return;a=a.return}a.sibling.return=a.return,a=a.sibling}};yd=function(){};kp=function(e,t,a,n){var r=e.memoizedProps;if(r!==n){e=t.stateNode,Ya(Ft.current);var l=null;switch(a){case"input":r=Os(e,r),n=Os(e,n),l=[];break;case"select":r=ae({},r,{value:void 0}),n=ae({},n,{value:void 0}),l=[];break;case"textarea":r=Fs(e,r),n=Fs(e,n),l=[];break;default:typeof r.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=No)}Vs(a,n);var o;a=null;for(d in r)if(!n.hasOwnProperty(d)&&r.hasOwnProperty(d)&&r[d]!=null)if(d==="style"){var i=r[d];for(o in i)i.hasOwnProperty(o)&&(a||(a={}),a[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Yr.hasOwnProperty(d)?l||(l=[]):(l=l||[]).push(d,null));for(d in n){var s=n[d];if(i=r?.[d],n.hasOwnProperty(d)&&s!==i&&(s!=null||i!=null))if(d==="style")if(i){for(o in i)!i.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(a||(a={}),a[o]="");for(o in s)s.hasOwnProperty(o)&&i[o]!==s[o]&&(a||(a={}),a[o]=s[o])}else a||(l||(l=[]),l.push(d,a)),a=s;else d==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,i=i?i.__html:void 0,s!=null&&i!==s&&(l=l||[]).push(d,s)):d==="children"?typeof s!="string"&&typeof s!="number"||(l=l||[]).push(d,""+s):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Yr.hasOwnProperty(d)?(s!=null&&d==="onScroll"&&Z("scroll",e),l||i===s||(l=[])):(l=l||[]).push(d,s))}a&&(l=l||[]).push("style",a);var d=l;(t.updateQueue=d)&&(t.flags|=4)}};Cp=function(e,t,a,n){a!==n&&(t.flags|=4)};function zr(e,t){if(!X)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Re(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var r=e.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags&14680064,n|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)a|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Kb(e,t,a){var n=t.pendingProps;switch(qd(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Re(t),null;case 1:return Ke(t.type)&&Ro(),Re(t),null;case 3:return n=t.stateNode,er(),Y(He),Y(ze),Xd(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(io(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Lt!==null&&(Sd(Lt),Lt=null))),yd(e,t),Re(t),null;case 5:Qd(t);var r=Ya(sl.current);if(a=t.type,e!==null&&t.stateNode!=null)kp(e,t,a,n,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(I(166));return Re(t),null}if(e=Ya(Ft.current),io(t)){n=t.stateNode,a=t.type;var l=t.memoizedProps;switch(n[Bt]=t,n[ol]=l,e=(t.mode&1)!==0,a){case"dialog":Z("cancel",n),Z("close",n);break;case"iframe":case"object":case"embed":Z("load",n);break;case"video":case"audio":for(r=0;r<Br.length;r++)Z(Br[r],n);break;case"source":Z("error",n);break;case"img":case"image":case"link":Z("error",n),Z("load",n);break;case"details":Z("toggle",n);break;case"input":Gu(n,l),Z("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!l.multiple},Z("invalid",n);break;case"textarea":qu(n,l),Z("invalid",n)}Vs(a,l),r=null;for(var o in l)if(l.hasOwnProperty(o)){var i=l[o];o==="children"?typeof i=="string"?n.textContent!==i&&(l.suppressHydrationWarning!==!0&&oo(n.textContent,i,e),r=["children",i]):typeof i=="number"&&n.textContent!==""+i&&(l.suppressHydrationWarning!==!0&&oo(n.textContent,i,e),r=["children",""+i]):Yr.hasOwnProperty(o)&&i!=null&&o==="onScroll"&&Z("scroll",n)}switch(a){case"input":Kl(n),Fu(n,l,!0);break;case"textarea":Kl(n),Vu(n);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(n.onclick=No)}n=r,t.updateQueue=n,n!==null&&(t.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Xm(a)),e==="http://www.w3.org/1999/xhtml"?a==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=o.createElement(a,{is:n.is}):(e=o.createElement(a),a==="select"&&(o=e,n.multiple?o.multiple=!0:n.size&&(o.size=n.size))):e=o.createElementNS(e,a),e[Bt]=t,e[ol]=n,xp(e,t,!1,!1),t.stateNode=e;e:{switch(o=$s(a,n),a){case"dialog":Z("cancel",e),Z("close",e),r=n;break;case"iframe":case"object":case"embed":Z("load",e),r=n;break;case"video":case"audio":for(r=0;r<Br.length;r++)Z(Br[r],e);r=n;break;case"source":Z("error",e),r=n;break;case"img":case"image":case"link":Z("error",e),Z("load",e),r=n;break;case"details":Z("toggle",e),r=n;break;case"input":Gu(e,n),r=Os(e,n),Z("invalid",e);break;case"option":r=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},r=ae({},n,{value:void 0}),Z("invalid",e);break;case"textarea":qu(e,n),r=Fs(e,n),Z("invalid",e);break;default:r=n}Vs(a,r),i=r;for(l in i)if(i.hasOwnProperty(l)){var s=i[l];l==="style"?tg(e,s):l==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&Jm(e,s)):l==="children"?typeof s=="string"?(a!=="textarea"||s!=="")&&Qr(e,s):typeof s=="number"&&Qr(e,""+s):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(Yr.hasOwnProperty(l)?s!=null&&l==="onScroll"&&Z("scroll",e):s!=null&&Dd(e,l,s,o))}switch(a){case"input":Kl(e),Fu(e,n,!1);break;case"textarea":Kl(e),Vu(e);break;case"option":n.value!=null&&e.setAttribute("value",""+za(n.value));break;case"select":e.multiple=!!n.multiple,l=n.value,l!=null?Vn(e,!!n.multiple,l,!1):n.defaultValue!=null&&Vn(e,!!n.multiple,n.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=No)}switch(a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Re(t),null;case 6:if(e&&t.stateNode!=null)Cp(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(I(166));if(a=Ya(sl.current),Ya(Ft.current),io(t)){if(n=t.stateNode,a=t.memoizedProps,n[Bt]=t,(l=n.nodeValue!==a)&&(e=nt,e!==null))switch(e.tag){case 3:oo(n.nodeValue,a,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&oo(n.nodeValue,a,(e.mode&1)!==0)}l&&(t.flags|=4)}else n=(a.nodeType===9?a:a.ownerDocument).createTextNode(n),n[Bt]=t,t.stateNode=n}return Re(t),null;case 13:if(Y(ee),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(X&&at!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Fg(),Xn(),t.flags|=98560,l=!1;else if(l=io(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(I(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(I(317));l[Bt]=t}else Xn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Re(t),l=!1}else Lt!==null&&(Sd(Lt),Lt=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=a,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(ee.current&1)!==0?be===0&&(be=3):cc())),t.updateQueue!==null&&(t.flags|=4),Re(t),null);case 4:return er(),yd(e,t),e===null&&rl(t.stateNode.containerInfo),Re(t),null;case 10:return Hd(t.type._context),Re(t),null;case 17:return Ke(t.type)&&Ro(),Re(t),null;case 19:if(Y(ee),l=t.memoizedState,l===null)return Re(t),null;if(n=(t.flags&128)!==0,o=l.rendering,o===null)if(n)zr(l,!1);else{if(be!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Oo(e),o!==null){for(t.flags|=128,zr(l,!1),n=o.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=a,a=t.child;a!==null;)l=a,e=n,l.flags&=14680066,o=l.alternate,o===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=o.childLanes,l.lanes=o.lanes,l.child=o.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=o.memoizedProps,l.memoizedState=o.memoizedState,l.updateQueue=o.updateQueue,l.type=o.type,e=o.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a=a.sibling;return K(ee,ee.current&1|2),t.child}e=e.sibling}l.tail!==null&&oe()>ar&&(t.flags|=128,n=!0,zr(l,!1),t.lanes=4194304)}else{if(!n)if(e=Oo(o),e!==null){if(t.flags|=128,n=!0,a=e.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),zr(l,!0),l.tail===null&&l.tailMode==="hidden"&&!o.alternate&&!X)return Re(t),null}else 2*oe()-l.renderingStartTime>ar&&a!==1073741824&&(t.flags|=128,n=!0,zr(l,!1),t.lanes=4194304);l.isBackwards?(o.sibling=t.child,t.child=o):(a=l.last,a!==null?a.sibling=o:t.child=o,l.last=o)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=oe(),t.sibling=null,a=ee.current,K(ee,n?a&1|2:a&1),t):(Re(t),null);case 22:case 23:return dc(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(tt&1073741824)!==0&&(Re(t),t.subtreeFlags&6&&(t.flags|=8192)):Re(t),null;case 24:return null;case 25:return null}throw Error(I(156,t.tag))}function Zb(e,t){switch(qd(t),t.tag){case 1:return Ke(t.type)&&Ro(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return er(),Y(He),Y(ze),Xd(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Qd(t),null;case 13:if(Y(ee),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(I(340));Xn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Y(ee),null;case 4:return er(),null;case 10:return Hd(t.type._context),null;case 22:case 23:return dc(),null;case 24:return null;default:return null}}var uo=!1,Me=!1,Yb=typeof WeakSet=="function"?WeakSet:Set,N=null;function Fn(e,t){var a=e.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(n){re(e,t,n)}else a.current=null}function bd(e,t,a){try{a()}catch(n){re(e,t,n)}}var zm=!1;function Qb(e,t){if(td=Do,e=Eg(),Gd(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var r=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var o=0,i=-1,s=-1,d=0,m=0,u=e,f=null;t:for(;;){for(var h;u!==a||r!==0&&u.nodeType!==3||(i=o+r),u!==l||n!==0&&u.nodeType!==3||(s=o+n),u.nodeType===3&&(o+=u.nodeValue.length),(h=u.firstChild)!==null;)f=u,u=h;for(;;){if(u===e)break t;if(f===a&&++d===r&&(i=o),f===l&&++m===n&&(s=o),(h=u.nextSibling)!==null)break;u=f,f=u.parentNode}u=h}a=i===-1||s===-1?null:{start:i,end:s}}else a=null}a=a||{start:0,end:0}}else a=null;for(ad={focusedElem:e,selectionRange:a},Do=!1,N=t;N!==null;)if(t=N,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,N=e;else for(;N!==null;){t=N;try{var v=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var b=v.memoizedProps,C=v.memoizedState,p=t.stateNode,c=p.getSnapshotBeforeUpdate(t.elementType===t.type?b:St(t.type,b),C);p.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var g=t.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(I(163))}}catch(y){re(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,N=e;break}N=t.return}return v=zm,zm=!1,v}function Hr(e,t,a){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var l=r.destroy;r.destroy=void 0,l!==void 0&&bd(t,a,l)}r=r.next}while(r!==n)}}function ti(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&e)===e){var n=a.create;a.destroy=n()}a=a.next}while(a!==t)}}function vd(e){var t=e.ref;if(t!==null){var a=e.stateNode;e.tag,e=a,typeof t=="function"?t(e):t.current=e}}function Sp(e){var t=e.alternate;t!==null&&(e.alternate=null,Sp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Bt],delete t[ol],delete t[ld],delete t[Mb],delete t[zb])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ip(e){return e.tag===5||e.tag===3||e.tag===4}function Tm(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ip(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _d(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.nodeType===8?a.parentNode.insertBefore(e,t):a.insertBefore(e,t):(a.nodeType===8?(t=a.parentNode,t.insertBefore(e,a)):(t=a,t.appendChild(e)),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=No));else if(n!==4&&(e=e.child,e!==null))for(_d(e,t,a),e=e.sibling;e!==null;)_d(e,t,a),e=e.sibling}function wd(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(wd(e,t,a),e=e.sibling;e!==null;)wd(e,t,a),e=e.sibling}var Ie=null,It=!1;function va(e,t,a){for(a=a.child;a!==null;)Lp(e,t,a),a=a.sibling}function Lp(e,t,a){if(Gt&&typeof Gt.onCommitFiberUnmount=="function")try{Gt.onCommitFiberUnmount(Ho,a)}catch{}switch(a.tag){case 5:Me||Fn(a,t);case 6:var n=Ie,r=It;Ie=null,va(e,t,a),Ie=n,It=r,Ie!==null&&(It?(e=Ie,a=a.stateNode,e.nodeType===8?e.parentNode.removeChild(a):e.removeChild(a)):Ie.removeChild(a.stateNode));break;case 18:Ie!==null&&(It?(e=Ie,a=a.stateNode,e.nodeType===8?Cs(e.parentNode,a):e.nodeType===1&&Cs(e,a),tl(e)):Cs(Ie,a.stateNode));break;case 4:n=Ie,r=It,Ie=a.stateNode.containerInfo,It=!0,va(e,t,a),Ie=n,It=r;break;case 0:case 11:case 14:case 15:if(!Me&&(n=a.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){r=n=n.next;do{var l=r,o=l.destroy;l=l.tag,o!==void 0&&((l&2)!==0||(l&4)!==0)&&bd(a,t,o),r=r.next}while(r!==n)}va(e,t,a);break;case 1:if(!Me&&(Fn(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=a.memoizedProps,n.state=a.memoizedState,n.componentWillUnmount()}catch(i){re(a,t,i)}va(e,t,a);break;case 21:va(e,t,a);break;case 22:a.mode&1?(Me=(n=Me)||a.memoizedState!==null,va(e,t,a),Me=n):va(e,t,a);break;default:va(e,t,a)}}function Um(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var a=e.stateNode;a===null&&(a=e.stateNode=new Yb),t.forEach(function(n){var r=ov.bind(null,e,n);a.has(n)||(a.add(n),n.then(r,r))})}}function Ct(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var r=a[n];try{var l=e,o=t,i=o;e:for(;i!==null;){switch(i.tag){case 5:Ie=i.stateNode,It=!1;break e;case 3:Ie=i.stateNode.containerInfo,It=!0;break e;case 4:Ie=i.stateNode.containerInfo,It=!0;break e}i=i.return}if(Ie===null)throw Error(I(160));Lp(l,o,r),Ie=null,It=!1;var s=r.alternate;s!==null&&(s.return=null),r.return=null}catch(d){re(r,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Dp(t,e),t=t.sibling}function Dp(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ct(t,e),jt(e),n&4){try{Hr(3,e,e.return),ti(3,e)}catch(b){re(e,e.return,b)}try{Hr(5,e,e.return)}catch(b){re(e,e.return,b)}}break;case 1:Ct(t,e),jt(e),n&512&&a!==null&&Fn(a,a.return);break;case 5:if(Ct(t,e),jt(e),n&512&&a!==null&&Fn(a,a.return),e.flags&32){var r=e.stateNode;try{Qr(r,"")}catch(b){re(e,e.return,b)}}if(n&4&&(r=e.stateNode,r!=null)){var l=e.memoizedProps,o=a!==null?a.memoizedProps:l,i=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{i==="input"&&l.type==="radio"&&l.name!=null&&Ym(r,l),$s(i,o);var d=$s(i,l);for(o=0;o<s.length;o+=2){var m=s[o],u=s[o+1];m==="style"?tg(r,u):m==="dangerouslySetInnerHTML"?Jm(r,u):m==="children"?Qr(r,u):Dd(r,m,u,d)}switch(i){case"input":Bs(r,l);break;case"textarea":Qm(r,l);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!l.multiple;var h=l.value;h!=null?Vn(r,!!l.multiple,h,!1):f!==!!l.multiple&&(l.defaultValue!=null?Vn(r,!!l.multiple,l.defaultValue,!0):Vn(r,!!l.multiple,l.multiple?[]:"",!1))}r[ol]=l}catch(b){re(e,e.return,b)}}break;case 6:if(Ct(t,e),jt(e),n&4){if(e.stateNode===null)throw Error(I(162));r=e.stateNode,l=e.memoizedProps;try{r.nodeValue=l}catch(b){re(e,e.return,b)}}break;case 3:if(Ct(t,e),jt(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{tl(t.containerInfo)}catch(b){re(e,e.return,b)}break;case 4:Ct(t,e),jt(e);break;case 13:Ct(t,e),jt(e),r=e.child,r.flags&8192&&(l=r.memoizedState!==null,r.stateNode.isHidden=l,!l||r.alternate!==null&&r.alternate.memoizedState!==null||(ic=oe())),n&4&&Um(e);break;case 22:if(m=a!==null&&a.memoizedState!==null,e.mode&1?(Me=(d=Me)||m,Ct(t,e),Me=d):Ct(t,e),jt(e),n&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!m&&(e.mode&1)!==0)for(N=e,m=e.child;m!==null;){for(u=N=m;N!==null;){switch(f=N,h=f.child,f.tag){case 0:case 11:case 14:case 15:Hr(4,f,f.return);break;case 1:Fn(f,f.return);var v=f.stateNode;if(typeof v.componentWillUnmount=="function"){n=f,a=f.return;try{t=n,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(b){re(n,a,b)}}break;case 5:Fn(f,f.return);break;case 22:if(f.memoizedState!==null){jm(u);continue}}h!==null?(h.return=f,N=h):jm(u)}m=m.sibling}e:for(m=null,u=e;;){if(u.tag===5){if(m===null){m=u;try{r=u.stateNode,d?(l=r.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(i=u.stateNode,s=u.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,i.style.display=eg("display",o))}catch(b){re(e,e.return,b)}}}else if(u.tag===6){if(m===null)try{u.stateNode.nodeValue=d?"":u.memoizedProps}catch(b){re(e,e.return,b)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;m===u&&(m=null),u=u.return}m===u&&(m=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:Ct(t,e),jt(e),n&4&&Um(e);break;case 21:break;default:Ct(t,e),jt(e)}}function jt(e){var t=e.flags;if(t&2){try{e:{for(var a=e.return;a!==null;){if(Ip(a)){var n=a;break e}a=a.return}throw Error(I(160))}switch(n.tag){case 5:var r=n.stateNode;n.flags&32&&(Qr(r,""),n.flags&=-33);var l=Tm(e);wd(e,l,r);break;case 3:case 4:var o=n.stateNode.containerInfo,i=Tm(e);_d(e,i,o);break;default:throw Error(I(161))}}catch(s){re(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Xb(e,t,a){N=e,Ep(e,t,a)}function Ep(e,t,a){for(var n=(e.mode&1)!==0;N!==null;){var r=N,l=r.child;if(r.tag===22&&n){var o=r.memoizedState!==null||uo;if(!o){var i=r.alternate,s=i!==null&&i.memoizedState!==null||Me;i=uo;var d=Me;if(uo=o,(Me=s)&&!d)for(N=r;N!==null;)o=N,s=o.child,o.tag===22&&o.memoizedState!==null?Om(r):s!==null?(s.return=o,N=s):Om(r);for(;l!==null;)N=l,Ep(l,t,a),l=l.sibling;N=r,uo=i,Me=d}Am(e,t,a)}else(r.subtreeFlags&8772)!==0&&l!==null?(l.return=r,N=l):Am(e,t,a)}}function Am(e){for(;N!==null;){var t=N;if((t.flags&8772)!==0){var a=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Me||ti(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Me)if(a===null)n.componentDidMount();else{var r=t.elementType===t.type?a.memoizedProps:St(t.type,a.memoizedProps);n.componentDidUpdate(r,a.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&wm(t,l,n);break;case 3:var o=t.updateQueue;if(o!==null){if(a=null,t.child!==null)switch(t.child.tag){case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}wm(t,o,a)}break;case 5:var i=t.stateNode;if(a===null&&t.flags&4){a=i;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&a.focus();break;case"img":s.src&&(a.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var m=d.memoizedState;if(m!==null){var u=m.dehydrated;u!==null&&tl(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(I(163))}Me||t.flags&512&&vd(t)}catch(f){re(t,t.return,f)}}if(t===e){N=null;break}if(a=t.sibling,a!==null){a.return=t.return,N=a;break}N=t.return}}function jm(e){for(;N!==null;){var t=N;if(t===e){N=null;break}var a=t.sibling;if(a!==null){a.return=t.return,N=a;break}N=t.return}}function Om(e){for(;N!==null;){var t=N;try{switch(t.tag){case 0:case 11:case 15:var a=t.return;try{ti(4,t)}catch(s){re(t,a,s)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var r=t.return;try{n.componentDidMount()}catch(s){re(t,r,s)}}var l=t.return;try{vd(t)}catch(s){re(t,l,s)}break;case 5:var o=t.return;try{vd(t)}catch(s){re(t,o,s)}}}catch(s){re(t,t.return,s)}if(t===e){N=null;break}var i=t.sibling;if(i!==null){i.return=t.return,N=i;break}N=t.return}}var Jb=Math.ceil,Fo=sa.ReactCurrentDispatcher,lc=sa.ReactCurrentOwner,yt=sa.ReactCurrentBatchConfig,O=0,xe=null,me=null,Le=0,tt=0,qn=Aa(0),be=0,ml=null,an=0,ai=0,oc=0,Kr=null,$e=null,ic=0,ar=1/0,Jt=null,qo=!1,xd=null,Na=null,mo=!1,Sa=null,Vo=0,Zr=0,kd=null,_o=-1,wo=0;function Ge(){return(O&6)!==0?oe():_o!==-1?_o:_o=oe()}function Ra(e){return(e.mode&1)===0?1:(O&2)!==0&&Le!==0?Le&-Le:Ub.transition!==null?(wo===0&&(wo=gg()),wo):(e=V,e!==0||(e=window.event,e=e===void 0?16:_g(e.type)),e)}function Et(e,t,a,n){if(50<Zr)throw Zr=0,kd=null,Error(I(185));gl(e,a,n),((O&2)===0||e!==xe)&&(e===xe&&((O&2)===0&&(ai|=a),be===4&&ka(e,Le)),Ze(e,n),a===1&&O===0&&(t.mode&1)===0&&(ar=oe()+500,Xo&&ja()))}function Ze(e,t){var a=e.callbackNode;j0(e,t);var n=Lo(e,e===xe?Le:0);if(n===0)a!==null&&Hu(a),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(a!=null&&Hu(a),t===1)e.tag===0?Tb(Bm.bind(null,e)):Og(Bm.bind(null,e)),Nb(function(){(O&6)===0&&ja()}),a=null;else{switch(pg(n)){case 1:a=Md;break;case 4:a=ug;break;case 16:a=Io;break;case 536870912:a=mg;break;default:a=Io}a=Ap(a,Pp.bind(null,e))}e.callbackPriority=t,e.callbackNode=a}}function Pp(e,t){if(_o=-1,wo=0,(O&6)!==0)throw Error(I(327));var a=e.callbackNode;if(Zn()&&e.callbackNode!==a)return null;var n=Lo(e,e===xe?Le:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=$o(e,n);else{t=n;var r=O;O|=2;var l=Rp();(xe!==e||Le!==t)&&(Jt=null,ar=oe()+500,Qa(e,t));do try{av();break}catch(i){Np(e,i)}while(!0);Wd(),Fo.current=l,O=r,me!==null?t=0:(xe=null,Le=0,t=be)}if(t!==0){if(t===2&&(r=Ys(e),r!==0&&(n=r,t=Cd(e,r))),t===1)throw a=ml,Qa(e,0),ka(e,n),Ze(e,oe()),a;if(t===6)ka(e,n);else{if(r=e.current.alternate,(n&30)===0&&!ev(r)&&(t=$o(e,n),t===2&&(l=Ys(e),l!==0&&(n=l,t=Cd(e,l))),t===1))throw a=ml,Qa(e,0),ka(e,n),Ze(e,oe()),a;switch(e.finishedWork=r,e.finishedLanes=n,t){case 0:case 1:throw Error(I(345));case 2:Ha(e,$e,Jt);break;case 3:if(ka(e,n),(n&130023424)===n&&(t=ic+500-oe(),10<t)){if(Lo(e,0)!==0)break;if(r=e.suspendedLanes,(r&n)!==n){Ge(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=rd(Ha.bind(null,e,$e,Jt),t);break}Ha(e,$e,Jt);break;case 4:if(ka(e,n),(n&4194240)===n)break;for(t=e.eventTimes,r=-1;0<n;){var o=31-Dt(n);l=1<<o,o=t[o],o>r&&(r=o),n&=~l}if(n=r,n=oe()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*Jb(n/1960))-n,10<n){e.timeoutHandle=rd(Ha.bind(null,e,$e,Jt),n);break}Ha(e,$e,Jt);break;case 5:Ha(e,$e,Jt);break;default:throw Error(I(329))}}}return Ze(e,oe()),e.callbackNode===a?Pp.bind(null,e):null}function Cd(e,t){var a=Kr;return e.current.memoizedState.isDehydrated&&(Qa(e,t).flags|=256),e=$o(e,t),e!==2&&(t=$e,$e=a,t!==null&&Sd(t)),e}function Sd(e){$e===null?$e=e:$e.push.apply($e,e)}function ev(e){for(var t=e;;){if(t.flags&16384){var a=t.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var n=0;n<a.length;n++){var r=a[n],l=r.getSnapshot;r=r.value;try{if(!Pt(l(),r))return!1}catch{return!1}}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ka(e,t){for(t&=~oc,t&=~ai,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var a=31-Dt(t),n=1<<a;e[a]=-1,t&=~n}}function Bm(e){if((O&6)!==0)throw Error(I(327));Zn();var t=Lo(e,0);if((t&1)===0)return Ze(e,oe()),null;var a=$o(e,t);if(e.tag!==0&&a===2){var n=Ys(e);n!==0&&(t=n,a=Cd(e,n))}if(a===1)throw a=ml,Qa(e,0),ka(e,t),Ze(e,oe()),a;if(a===6)throw Error(I(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Ha(e,$e,Jt),Ze(e,oe()),null}function sc(e,t){var a=O;O|=1;try{return e(t)}finally{O=a,O===0&&(ar=oe()+500,Xo&&ja())}}function nn(e){Sa!==null&&Sa.tag===0&&(O&6)===0&&Zn();var t=O;O|=1;var a=yt.transition,n=V;try{if(yt.transition=null,V=1,e)return e()}finally{V=n,yt.transition=a,O=t,(O&6)===0&&ja()}}function dc(){tt=qn.current,Y(qn)}function Qa(e,t){e.finishedWork=null,e.finishedLanes=0;var a=e.timeoutHandle;if(a!==-1&&(e.timeoutHandle=-1,Pb(a)),me!==null)for(a=me.return;a!==null;){var n=a;switch(qd(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&Ro();break;case 3:er(),Y(He),Y(ze),Xd();break;case 5:Qd(n);break;case 4:er();break;case 13:Y(ee);break;case 19:Y(ee);break;case 10:Hd(n.type._context);break;case 22:case 23:dc()}a=a.return}if(xe=e,me=e=Ma(e.current,null),Le=tt=t,be=0,ml=null,oc=ai=an=0,$e=Kr=null,Za!==null){for(t=0;t<Za.length;t++)if(a=Za[t],n=a.interleaved,n!==null){a.interleaved=null;var r=n.next,l=a.pending;if(l!==null){var o=l.next;l.next=r,n.next=o}a.pending=n}Za=null}return e}function Np(e,t){do{var a=me;try{if(Wd(),yo.current=Go,Bo){for(var n=te.memoizedState;n!==null;){var r=n.queue;r!==null&&(r.pending=null),n=n.next}Bo=!1}if(tn=0,we=ye=te=null,Wr=!1,dl=0,lc.current=null,a===null||a.return===null){be=1,ml=t,me=null;break}e:{var l=e,o=a.return,i=a,s=t;if(t=Le,i.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=s,m=i,u=m.tag;if((m.mode&1)===0&&(u===0||u===11||u===15)){var f=m.alternate;f?(m.updateQueue=f.updateQueue,m.memoizedState=f.memoizedState,m.lanes=f.lanes):(m.updateQueue=null,m.memoizedState=null)}var h=Lm(o);if(h!==null){h.flags&=-257,Dm(h,o,i,l,t),h.mode&1&&Im(l,d,t),t=h,s=d;var v=t.updateQueue;if(v===null){var b=new Set;b.add(s),t.updateQueue=b}else v.add(s);break e}else{if((t&1)===0){Im(l,d,t),cc();break e}s=Error(I(426))}}else if(X&&i.mode&1){var C=Lm(o);if(C!==null){(C.flags&65536)===0&&(C.flags|=256),Dm(C,o,i,l,t),Vd(tr(s,i));break e}}l=s=tr(s,i),be!==4&&(be=2),Kr===null?Kr=[l]:Kr.push(l),l=o;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var p=pp(l,s,t);_m(l,p);break e;case 1:i=s;var c=l.type,g=l.stateNode;if((l.flags&128)===0&&(typeof c.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(Na===null||!Na.has(g)))){l.flags|=65536,t&=-t,l.lanes|=t;var y=fp(l,i,t);_m(l,y);break e}}l=l.return}while(l!==null)}zp(a)}catch(_){t=_,me===a&&a!==null&&(me=a=a.return);continue}break}while(!0)}function Rp(){var e=Fo.current;return Fo.current=Go,e===null?Go:e}function cc(){(be===0||be===3||be===2)&&(be=4),xe===null||(an&268435455)===0&&(ai&268435455)===0||ka(xe,Le)}function $o(e,t){var a=O;O|=2;var n=Rp();(xe!==e||Le!==t)&&(Jt=null,Qa(e,t));do try{tv();break}catch(r){Np(e,r)}while(!0);if(Wd(),O=a,Fo.current=n,me!==null)throw Error(I(261));return xe=null,Le=0,be}function tv(){for(;me!==null;)Mp(me)}function av(){for(;me!==null&&!E0();)Mp(me)}function Mp(e){var t=Up(e.alternate,e,tt);e.memoizedProps=e.pendingProps,t===null?zp(e):me=t,lc.current=null}function zp(e){var t=e;do{var a=t.alternate;if(e=t.return,(t.flags&32768)===0){if(a=Kb(a,t,tt),a!==null){me=a;return}}else{if(a=Zb(a,t),a!==null){a.flags&=32767,me=a;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{be=6,me=null;return}}if(t=t.sibling,t!==null){me=t;return}me=t=e}while(t!==null);be===0&&(be=5)}function Ha(e,t,a){var n=V,r=yt.transition;try{yt.transition=null,V=1,nv(e,t,a,n)}finally{yt.transition=r,V=n}return null}function nv(e,t,a,n){do Zn();while(Sa!==null);if((O&6)!==0)throw Error(I(327));a=e.finishedWork;var r=e.finishedLanes;if(a===null)return null;if(e.finishedWork=null,e.finishedLanes=0,a===e.current)throw Error(I(177));e.callbackNode=null,e.callbackPriority=0;var l=a.lanes|a.childLanes;if(O0(e,l),e===xe&&(me=xe=null,Le=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||mo||(mo=!0,Ap(Io,function(){return Zn(),null})),l=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||l){l=yt.transition,yt.transition=null;var o=V;V=1;var i=O;O|=4,lc.current=null,Qb(e,a),Dp(a,e),Sb(ad),Do=!!td,ad=td=null,e.current=a,Xb(a,e,r),P0(),O=i,V=o,yt.transition=l}else e.current=a;if(mo&&(mo=!1,Sa=e,Vo=r),l=e.pendingLanes,l===0&&(Na=null),M0(a.stateNode,n),Ze(e,oe()),t!==null)for(n=e.onRecoverableError,a=0;a<t.length;a++)r=t[a],n(r.value,{componentStack:r.stack,digest:r.digest});if(qo)throw qo=!1,e=xd,xd=null,e;return(Vo&1)!==0&&e.tag!==0&&Zn(),l=e.pendingLanes,(l&1)!==0?e===kd?Zr++:(Zr=0,kd=e):Zr=0,ja(),null}function Zn(){if(Sa!==null){var e=pg(Vo),t=yt.transition,a=V;try{if(yt.transition=null,V=16>e?16:e,Sa===null)var n=!1;else{if(e=Sa,Sa=null,Vo=0,(O&6)!==0)throw Error(I(331));var r=O;for(O|=4,N=e.current;N!==null;){var l=N,o=l.child;if((N.flags&16)!==0){var i=l.deletions;if(i!==null){for(var s=0;s<i.length;s++){var d=i[s];for(N=d;N!==null;){var m=N;switch(m.tag){case 0:case 11:case 15:Hr(8,m,l)}var u=m.child;if(u!==null)u.return=m,N=u;else for(;N!==null;){m=N;var f=m.sibling,h=m.return;if(Sp(m),m===d){N=null;break}if(f!==null){f.return=h,N=f;break}N=h}}}var v=l.alternate;if(v!==null){var b=v.child;if(b!==null){v.child=null;do{var C=b.sibling;b.sibling=null,b=C}while(b!==null)}}N=l}}if((l.subtreeFlags&2064)!==0&&o!==null)o.return=l,N=o;else e:for(;N!==null;){if(l=N,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:Hr(9,l,l.return)}var p=l.sibling;if(p!==null){p.return=l.return,N=p;break e}N=l.return}}var c=e.current;for(N=c;N!==null;){o=N;var g=o.child;if((o.subtreeFlags&2064)!==0&&g!==null)g.return=o,N=g;else e:for(o=c;N!==null;){if(i=N,(i.flags&2048)!==0)try{switch(i.tag){case 0:case 11:case 15:ti(9,i)}}catch(_){re(i,i.return,_)}if(i===o){N=null;break e}var y=i.sibling;if(y!==null){y.return=i.return,N=y;break e}N=i.return}}if(O=r,ja(),Gt&&typeof Gt.onPostCommitFiberRoot=="function")try{Gt.onPostCommitFiberRoot(Ho,e)}catch{}n=!0}return n}finally{V=a,yt.transition=t}}return!1}function Gm(e,t,a){t=tr(a,t),t=pp(e,t,1),e=Pa(e,t,1),t=Ge(),e!==null&&(gl(e,1,t),Ze(e,t))}function re(e,t,a){if(e.tag===3)Gm(e,e,a);else for(;t!==null;){if(t.tag===3){Gm(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Na===null||!Na.has(n))){e=tr(a,e),e=fp(t,e,1),t=Pa(t,e,1),e=Ge(),t!==null&&(gl(t,1,e),Ze(t,e));break}}t=t.return}}function rv(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&a,xe===e&&(Le&a)===a&&(be===4||be===3&&(Le&130023424)===Le&&500>oe()-ic?Qa(e,0):oc|=a),Ze(e,t)}function Tp(e,t){t===0&&((e.mode&1)===0?t=1:(t=Ql,Ql<<=1,(Ql&130023424)===0&&(Ql=4194304)));var a=Ge();e=oa(e,t),e!==null&&(gl(e,t,a),Ze(e,a))}function lv(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Tp(e,a)}function ov(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,r=e.memoizedState;r!==null&&(a=r.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(I(314))}n!==null&&n.delete(t),Tp(e,a)}var Up;Up=function(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps||He.current)We=!0;else{if((e.lanes&a)===0&&(t.flags&128)===0)return We=!1,Hb(e,t,a);We=(e.flags&131072)!==0}else We=!1,X&&(t.flags&1048576)!==0&&Bg(t,To,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;vo(e,t),e=t.pendingProps;var r=Qn(t,ze.current);Kn(t,a),r=ec(null,t,n,e,r,a);var l=tc();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ke(n)?(l=!0,Mo(t)):l=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Zd(t),r.updater=ei,t.stateNode=r,r._reactInternals=t,ud(t,n,e,a),t=pd(null,t,n,!0,l,a)):(t.tag=0,X&&l&&Fd(t),Be(null,t,r,a),t=t.child),t;case 16:n=t.elementType;e:{switch(vo(e,t),e=t.pendingProps,r=n._init,n=r(n._payload),t.type=n,r=t.tag=sv(n),e=St(n,e),r){case 0:t=gd(null,t,n,e,a);break e;case 1:t=Nm(null,t,n,e,a);break e;case 11:t=Em(null,t,n,e,a);break e;case 14:t=Pm(null,t,n,St(n.type,e),a);break e}throw Error(I(306,n,""))}return t;case 0:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:St(n,r),gd(e,t,n,r,a);case 1:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:St(n,r),Nm(e,t,n,r,a);case 3:e:{if(vp(t),e===null)throw Error(I(387));n=t.pendingProps,l=t.memoizedState,r=l.element,Wg(e,t),jo(t,n,null,a);var o=t.memoizedState;if(n=o.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){r=tr(Error(I(423)),t),t=Rm(e,t,n,a,r);break e}else if(n!==r){r=tr(Error(I(424)),t),t=Rm(e,t,n,a,r);break e}else for(at=Ea(t.stateNode.containerInfo.firstChild),nt=t,X=!0,Lt=null,a=Vg(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Xn(),n===r){t=ia(e,t,a);break e}Be(e,t,n,a)}t=t.child}return t;case 5:return Hg(t),e===null&&sd(t),n=t.type,r=t.pendingProps,l=e!==null?e.memoizedProps:null,o=r.children,nd(n,r)?o=null:l!==null&&nd(n,l)&&(t.flags|=32),bp(e,t),Be(e,t,o,a),t.child;case 6:return e===null&&sd(t),null;case 13:return _p(e,t,a);case 4:return Yd(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Jn(t,null,n,a):Be(e,t,n,a),t.child;case 11:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:St(n,r),Em(e,t,n,r,a);case 7:return Be(e,t,t.pendingProps,a),t.child;case 8:return Be(e,t,t.pendingProps.children,a),t.child;case 12:return Be(e,t,t.pendingProps.children,a),t.child;case 10:e:{if(n=t.type._context,r=t.pendingProps,l=t.memoizedProps,o=r.value,K(Uo,n._currentValue),n._currentValue=o,l!==null)if(Pt(l.value,o)){if(l.children===r.children&&!He.current){t=ia(e,t,a);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var i=l.dependencies;if(i!==null){o=l.child;for(var s=i.firstContext;s!==null;){if(s.context===n){if(l.tag===1){s=na(-1,a&-a),s.tag=2;var d=l.updateQueue;if(d!==null){d=d.shared;var m=d.pending;m===null?s.next=s:(s.next=m.next,m.next=s),d.pending=s}}l.lanes|=a,s=l.alternate,s!==null&&(s.lanes|=a),dd(l.return,a,t),i.lanes|=a;break}s=s.next}}else if(l.tag===10)o=l.type===t.type?null:l.child;else if(l.tag===18){if(o=l.return,o===null)throw Error(I(341));o.lanes|=a,i=o.alternate,i!==null&&(i.lanes|=a),dd(o,a,t),o=l.sibling}else o=l.child;if(o!==null)o.return=l;else for(o=l;o!==null;){if(o===t){o=null;break}if(l=o.sibling,l!==null){l.return=o.return,o=l;break}o=o.return}l=o}Be(e,t,r.children,a),t=t.child}return t;case 9:return r=t.type,n=t.pendingProps.children,Kn(t,a),r=bt(r),n=n(r),t.flags|=1,Be(e,t,n,a),t.child;case 14:return n=t.type,r=St(n,t.pendingProps),r=St(n.type,r),Pm(e,t,n,r,a);case 15:return hp(e,t,t.type,t.pendingProps,a);case 17:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:St(n,r),vo(e,t),t.tag=1,Ke(n)?(e=!0,Mo(t)):e=!1,Kn(t,a),gp(t,n,r),ud(t,n,r,a),pd(null,t,n,!0,e,a);case 19:return wp(e,t,a);case 22:return yp(e,t,a)}throw Error(I(156,t.tag))};function Ap(e,t){return cg(e,t)}function iv(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ht(e,t,a,n){return new iv(e,t,a,n)}function uc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function sv(e){if(typeof e=="function")return uc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Pd)return 11;if(e===Nd)return 14}return 2}function Ma(e,t){var a=e.alternate;return a===null?(a=ht(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&14680064,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a}function xo(e,t,a,n,r,l){var o=2;if(n=e,typeof e=="function")uc(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Mn:return Xa(a.children,r,l,t);case Ed:o=8,r|=8;break;case Ts:return e=ht(12,a,t,r|2),e.elementType=Ts,e.lanes=l,e;case Us:return e=ht(13,a,t,r),e.elementType=Us,e.lanes=l,e;case As:return e=ht(19,a,t,r),e.elementType=As,e.lanes=l,e;case Hm:return ni(a,r,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case $m:o=10;break e;case Wm:o=9;break e;case Pd:o=11;break e;case Nd:o=14;break e;case _a:o=16,n=null;break e}throw Error(I(130,e==null?e:typeof e,""))}return t=ht(o,a,t,r),t.elementType=e,t.type=n,t.lanes=l,t}function Xa(e,t,a,n){return e=ht(7,e,n,t),e.lanes=a,e}function ni(e,t,a,n){return e=ht(22,e,n,t),e.elementType=Hm,e.lanes=a,e.stateNode={isHidden:!1},e}function Rs(e,t,a){return e=ht(6,e,null,t),e.lanes=a,e}function Ms(e,t,a){return t=ht(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function dv(e,t,a,n,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=hs(0),this.expirationTimes=hs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=hs(0),this.identifierPrefix=n,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function mc(e,t,a,n,r,l,o,i,s){return e=new dv(e,t,a,i,s),t===1?(t=1,l===!0&&(t|=8)):t=0,l=ht(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:n,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zd(l),e}function cv(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Rn,key:n==null?null:""+n,children:e,containerInfo:t,implementation:a}}function jp(e){if(!e)return Ta;e=e._reactInternals;e:{if(ln(e)!==e||e.tag!==1)throw Error(I(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ke(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(I(171))}if(e.tag===1){var a=e.type;if(Ke(a))return jg(e,a,t)}return t}function Op(e,t,a,n,r,l,o,i,s){return e=mc(a,n,!0,e,r,l,o,i,s),e.context=jp(null),a=e.current,n=Ge(),r=Ra(a),l=na(n,r),l.callback=t??null,Pa(a,l,r),e.current.lanes=r,gl(e,r,n),Ze(e,n),e}function ri(e,t,a,n){var r=t.current,l=Ge(),o=Ra(r);return a=jp(a),t.context===null?t.context=a:t.pendingContext=a,t=na(l,o),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Pa(r,t,o),e!==null&&(Et(e,r,o,l),ho(e,r,o)),o}function Wo(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Fm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function gc(e,t){Fm(e,t),(e=e.alternate)&&Fm(e,t)}function uv(){return null}var Bp=typeof reportError=="function"?reportError:function(e){console.error(e)};function pc(e){this._internalRoot=e}li.prototype.render=pc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(I(409));ri(e,t,null,null)};li.prototype.unmount=pc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;nn(function(){ri(null,e,null,null)}),t[la]=null}};function li(e){this._internalRoot=e}li.prototype.unstable_scheduleHydration=function(e){if(e){var t=yg();e={blockedOn:null,target:e,priority:t};for(var a=0;a<xa.length&&t!==0&&t<xa[a].priority;a++);xa.splice(a,0,e),a===0&&vg(e)}};function fc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function oi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function qm(){}function mv(e,t,a,n,r){if(r){if(typeof n=="function"){var l=n;n=function(){var d=Wo(o);l.call(d)}}var o=Op(t,n,e,0,null,!1,!1,"",qm);return e._reactRootContainer=o,e[la]=o.current,rl(e.nodeType===8?e.parentNode:e),nn(),o}for(;r=e.lastChild;)e.removeChild(r);if(typeof n=="function"){var i=n;n=function(){var d=Wo(s);i.call(d)}}var s=mc(e,0,!1,null,null,!1,!1,"",qm);return e._reactRootContainer=s,e[la]=s.current,rl(e.nodeType===8?e.parentNode:e),nn(function(){ri(t,s,a,n)}),s}function ii(e,t,a,n,r){var l=a._reactRootContainer;if(l){var o=l;if(typeof r=="function"){var i=r;r=function(){var s=Wo(o);i.call(s)}}ri(t,o,e,r)}else o=mv(a,t,e,r,n);return Wo(o)}fg=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var a=Or(t.pendingLanes);a!==0&&(zd(t,a|1),Ze(t,oe()),(O&6)===0&&(ar=oe()+500,ja()))}break;case 13:nn(function(){var n=oa(e,1);if(n!==null){var r=Ge();Et(n,e,1,r)}}),gc(e,1)}};Td=function(e){if(e.tag===13){var t=oa(e,134217728);if(t!==null){var a=Ge();Et(t,e,134217728,a)}gc(e,134217728)}};hg=function(e){if(e.tag===13){var t=Ra(e),a=oa(e,t);if(a!==null){var n=Ge();Et(a,e,t,n)}gc(e,t)}};yg=function(){return V};bg=function(e,t){var a=V;try{return V=e,t()}finally{V=a}};Hs=function(e,t,a){switch(t){case"input":if(Bs(e,a),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var r=Qo(n);if(!r)throw Error(I(90));Zm(n),Bs(n,r)}}}break;case"textarea":Qm(e,a);break;case"select":t=a.value,t!=null&&Vn(e,!!a.multiple,t,!1)}};rg=sc;lg=nn;var gv={usingClientEntryPoint:!1,Events:[fl,An,Qo,ag,ng,sc]},Tr={findFiberByHostInstance:Ka,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},pv={bundleType:Tr.bundleType,version:Tr.version,rendererPackageName:Tr.rendererPackageName,rendererConfig:Tr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:sa.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=sg(e),e===null?null:e.stateNode},findFiberByHostInstance:Tr.findFiberByHostInstance||uv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ur=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ur.isDisabled&&Ur.supportsFiber))try{Ho=Ur.inject(pv),Gt=Ur}catch{}var Ur;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gv;ot.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!fc(t))throw Error(I(200));return cv(e,t,null,a)};ot.createRoot=function(e,t){if(!fc(e))throw Error(I(299));var a=!1,n="",r=Bp;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=mc(e,1,!1,null,null,a,!1,n,r),e[la]=t.current,rl(e.nodeType===8?e.parentNode:e),new pc(t)};ot.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(I(188)):(e=Object.keys(e).join(","),Error(I(268,e)));return e=sg(t),e=e===null?null:e.stateNode,e};ot.flushSync=function(e){return nn(e)};ot.hydrate=function(e,t,a){if(!oi(t))throw Error(I(200));return ii(null,e,t,!0,a)};ot.hydrateRoot=function(e,t,a){if(!fc(e))throw Error(I(405));var n=a!=null&&a.hydratedSources||null,r=!1,l="",o=Bp;if(a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onRecoverableError!==void 0&&(o=a.onRecoverableError)),t=Op(t,null,e,1,a??null,r,!1,l,o),e[la]=t.current,rl(e),n)for(e=0;e<n.length;e++)a=n[e],r=a._getVersion,r=r(a._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[a,r]:t.mutableSourceEagerHydrationData.push(a,r);return new li(t)};ot.render=function(e,t,a){if(!oi(t))throw Error(I(200));return ii(null,e,t,!1,a)};ot.unmountComponentAtNode=function(e){if(!oi(e))throw Error(I(40));return e._reactRootContainer?(nn(function(){ii(null,null,e,!1,function(){e._reactRootContainer=null,e[la]=null})}),!0):!1};ot.unstable_batchedUpdates=sc;ot.unstable_renderSubtreeIntoContainer=function(e,t,a,n){if(!oi(a))throw Error(I(200));if(e==null||e._reactInternals===void 0)throw Error(I(38));return ii(e,t,a,!1,n)};ot.version="18.3.1-next-f1338f8080-20240426"});var hc=Xt((yw,qp)=>{"use strict";function Fp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Fp)}catch(e){console.error(e)}}Fp(),qp.exports=Gp()});var $p=Xt(yc=>{"use strict";var Vp=hc();yc.createRoot=Vp.createRoot,yc.hydrateRoot=Vp.hydrateRoot;var bw});var dh=Xt(Ii=>{"use strict";var I_=q(),L_=Symbol.for("react.element"),D_=Symbol.for("react.fragment"),E_=Object.prototype.hasOwnProperty,P_=I_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,N_={key:!0,ref:!0,__self:!0,__source:!0};function sh(e,t,a){var n,r={},l=null,o=null;a!==void 0&&(l=""+a),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(o=t.ref);for(n in t)E_.call(t,n)&&!N_.hasOwnProperty(n)&&(r[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)r[n]===void 0&&(r[n]=t[n]);return{$$typeof:L_,type:e,key:l,ref:o,props:r,_owner:P_.current}}Ii.Fragment=D_;Ii.jsx=sh;Ii.jsxs=sh});var M=Xt((d2,ch)=>{"use strict";ch.exports=dh()});var Uy=E($p(),1);var ct=E(q(),1);var w=E(q()),mn=E(hc());var ie=E(q());function Hp(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return(0,ie.useMemo)(()=>n=>{t.forEach(r=>r(n))},t)}var yl=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function on(e){let t=Object.prototype.toString.call(e);return t==="[object Window]"||t==="[object global]"}function si(e){return"nodeType"in e}function Te(e){var t,a;return e?on(e)?e:si(e)&&(t=(a=e.ownerDocument)==null?void 0:a.defaultView)!=null?t:window:window}function di(e){let{Document:t}=Te(e);return e instanceof t}function lr(e){return on(e)?!1:e instanceof Te(e).HTMLElement}function vc(e){return e instanceof Te(e).SVGElement}function sn(e){return e?on(e)?e.document:si(e)?di(e)?e:lr(e)||vc(e)?e.ownerDocument:document:document:document}var st=yl?ie.useLayoutEffect:ie.useEffect;function bl(e){let t=(0,ie.useRef)(e);return st(()=>{t.current=e}),(0,ie.useCallback)(function(){for(var a=arguments.length,n=new Array(a),r=0;r<a;r++)n[r]=arguments[r];return t.current==null?void 0:t.current(...n)},[])}function Kp(){let e=(0,ie.useRef)(null),t=(0,ie.useCallback)((n,r)=>{e.current=setInterval(n,r)},[]),a=(0,ie.useCallback)(()=>{e.current!==null&&(clearInterval(e.current),e.current=null)},[]);return[t,a]}function or(e,t){t===void 0&&(t=[e]);let a=(0,ie.useRef)(e);return st(()=>{a.current!==e&&(a.current=e)},t),a}function ir(e,t){let a=(0,ie.useRef)();return(0,ie.useMemo)(()=>{let n=e(a.current);return a.current=n,n},[...t])}function vl(e){let t=bl(e),a=(0,ie.useRef)(null),n=(0,ie.useCallback)(r=>{r!==a.current&&t?.(r,a.current),a.current=r},[]);return[a,n]}function _l(e){let t=(0,ie.useRef)();return(0,ie.useEffect)(()=>{t.current=e},[e]),t.current}var bc={};function dn(e,t){return(0,ie.useMemo)(()=>{if(t)return t;let a=bc[e]==null?0:bc[e]+1;return bc[e]=a,e+"-"+a},[e,t])}function Zp(e){return function(t){for(var a=arguments.length,n=new Array(a>1?a-1:0),r=1;r<a;r++)n[r-1]=arguments[r];return n.reduce((l,o)=>{let i=Object.entries(o);for(let[s,d]of i){let m=l[s];m!=null&&(l[s]=m+e*d)}return l},{...t})}}var cn=Zp(1),sr=Zp(-1);function fv(e){return"clientX"in e&&"clientY"in e}function dr(e){if(!e)return!1;let{KeyboardEvent:t}=Te(e.target);return t&&e instanceof t}function hv(e){if(!e)return!1;let{TouchEvent:t}=Te(e.target);return t&&e instanceof t}function wl(e){if(hv(e)){if(e.touches&&e.touches.length){let{clientX:t,clientY:a}=e.touches[0];return{x:t,y:a}}else if(e.changedTouches&&e.changedTouches.length){let{clientX:t,clientY:a}=e.changedTouches[0];return{x:t,y:a}}}return fv(e)?{x:e.clientX,y:e.clientY}:null}var it=Object.freeze({Translate:{toString(e){if(!e)return;let{x:t,y:a}=e;return"translate3d("+(t?Math.round(t):0)+"px, "+(a?Math.round(a):0)+"px, 0)"}},Scale:{toString(e){if(!e)return;let{scaleX:t,scaleY:a}=e;return"scaleX("+t+") scaleY("+a+")"}},Transform:{toString(e){if(e)return[it.Translate.toString(e),it.Scale.toString(e)].join(" ")}},Transition:{toString(e){let{property:t,duration:a,easing:n}=e;return t+" "+a+"ms "+n}}}),Wp="a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";function Yp(e){return e.matches(Wp)?e:e.querySelector(Wp)}var un=E(q()),yv={display:"none"};function Qp(e){let{id:t,value:a}=e;return un.default.createElement("div",{id:t,style:yv},a)}function Xp(e){let{id:t,announcement:a,ariaLiveType:n="assertive"}=e,r={position:"fixed",top:0,left:0,width:1,height:1,margin:-1,border:0,padding:0,overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(100%)",whiteSpace:"nowrap"};return un.default.createElement("div",{id:t,style:r,role:"status","aria-live":n,"aria-atomic":!0},a)}function Jp(){let[e,t]=(0,un.useState)("");return{announce:(0,un.useCallback)(n=>{n!=null&&t(n)},[]),announcement:e}}var mf=(0,w.createContext)(null);function Lc(e){let t=(0,w.useContext)(mf);(0,w.useEffect)(()=>{if(!t)throw new Error("useDndMonitor must be used within a children of <DndContext>");return t(e)},[e,t])}function bv(){let[e]=(0,w.useState)(()=>new Set),t=(0,w.useCallback)(n=>(e.add(n),()=>e.delete(n)),[e]);return[(0,w.useCallback)(n=>{let{type:r,event:l}=n;e.forEach(o=>{var i;return(i=o[r])==null?void 0:i.call(o,l)})},[e]),t]}var vv={draggable:`
    To pick up a draggable item, press the space bar.
    While dragging, use the arrow keys to move the item.
    Press space again to drop the item in its new position, or press escape to cancel.
  `},_v={onDragStart(e){let{active:t}=e;return"Picked up draggable item "+t.id+"."},onDragOver(e){let{active:t,over:a}=e;return a?"Draggable item "+t.id+" was moved over droppable area "+a.id+".":"Draggable item "+t.id+" is no longer over a droppable area."},onDragEnd(e){let{active:t,over:a}=e;return a?"Draggable item "+t.id+" was dropped over droppable area "+a.id:"Draggable item "+t.id+" was dropped."},onDragCancel(e){let{active:t}=e;return"Dragging was cancelled. Draggable item "+t.id+" was dropped."}};function wv(e){let{announcements:t=_v,container:a,hiddenTextDescribedById:n,screenReaderInstructions:r=vv}=e,{announce:l,announcement:o}=Jp(),i=dn("DndLiveRegion"),[s,d]=(0,w.useState)(!1);if((0,w.useEffect)(()=>{d(!0)},[]),Lc((0,w.useMemo)(()=>({onDragStart(u){let{active:f}=u;l(t.onDragStart({active:f}))},onDragMove(u){let{active:f,over:h}=u;t.onDragMove&&l(t.onDragMove({active:f,over:h}))},onDragOver(u){let{active:f,over:h}=u;l(t.onDragOver({active:f,over:h}))},onDragEnd(u){let{active:f,over:h}=u;l(t.onDragEnd({active:f,over:h}))},onDragCancel(u){let{active:f,over:h}=u;l(t.onDragCancel({active:f,over:h}))}}),[l,t])),!s)return null;let m=w.default.createElement(w.default.Fragment,null,w.default.createElement(Qp,{id:n,value:r.draggable}),w.default.createElement(Xp,{id:i,announcement:o}));return a?(0,mn.createPortal)(m,a):m}var ve;(function(e){e.DragStart="dragStart",e.DragMove="dragMove",e.DragEnd="dragEnd",e.DragCancel="dragCancel",e.DragOver="dragOver",e.RegisterDroppable="registerDroppable",e.SetDroppableDisabled="setDroppableDisabled",e.UnregisterDroppable="unregisterDroppable"})(ve||(ve={}));function ui(){}function gi(e,t){return(0,w.useMemo)(()=>({sensor:e,options:t??{}}),[e,t])}function gf(){for(var e=arguments.length,t=new Array(e),a=0;a<e;a++)t[a]=arguments[a];return(0,w.useMemo)(()=>[...t].filter(n=>n!=null),[...t])}var Nt=Object.freeze({x:0,y:0});function xv(e,t){return Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}function kv(e,t){let a=wl(e);if(!a)return"0 0";let n={x:(a.x-t.left)/t.width*100,y:(a.y-t.top)/t.height*100};return n.x+"% "+n.y+"%"}function Cv(e,t){let{data:{value:a}}=e,{data:{value:n}}=t;return a-n}function Sv(e,t){let{data:{value:a}}=e,{data:{value:n}}=t;return n-a}function Iv(e){let{left:t,top:a,height:n,width:r}=e;return[{x:t,y:a},{x:t+r,y:a},{x:t,y:a+n},{x:t+r,y:a+n}]}function pf(e,t){if(!e||e.length===0)return null;let[a]=e;return t?a[t]:a}function Lv(e,t){let a=Math.max(t.top,e.top),n=Math.max(t.left,e.left),r=Math.min(t.left+t.width,e.left+e.width),l=Math.min(t.top+t.height,e.top+e.height),o=r-n,i=l-a;if(n<r&&a<l){let s=t.width*t.height,d=e.width*e.height,m=o*i,u=m/(s+d-m);return Number(u.toFixed(4))}return 0}var Dv=e=>{let{collisionRect:t,droppableRects:a,droppableContainers:n}=e,r=[];for(let l of n){let{id:o}=l,i=a.get(o);if(i){let s=Lv(i,t);s>0&&r.push({id:o,data:{droppableContainer:l,value:s}})}}return r.sort(Sv)};function Ev(e,t){let{top:a,left:n,bottom:r,right:l}=t;return a<=e.y&&e.y<=r&&n<=e.x&&e.x<=l}var ff=e=>{let{droppableContainers:t,droppableRects:a,pointerCoordinates:n}=e;if(!n)return[];let r=[];for(let l of t){let{id:o}=l,i=a.get(o);if(i&&Ev(n,i)){let d=Iv(i).reduce((u,f)=>u+xv(n,f),0),m=Number((d/4).toFixed(4));r.push({id:o,data:{droppableContainer:l,value:m}})}}return r.sort(Cv)};function Pv(e,t,a){return{...e,scaleX:t&&a?t.width/a.width:1,scaleY:t&&a?t.height/a.height:1}}function hf(e,t){return e&&t?{x:e.left-t.left,y:e.top-t.top}:Nt}function Nv(e){return function(a){for(var n=arguments.length,r=new Array(n>1?n-1:0),l=1;l<n;l++)r[l-1]=arguments[l];return r.reduce((o,i)=>({...o,top:o.top+e*i.y,bottom:o.bottom+e*i.y,left:o.left+e*i.x,right:o.right+e*i.x}),{...a})}}var Rv=Nv(1);function yf(e){if(e.startsWith("matrix3d(")){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}else if(e.startsWith("matrix(")){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}function Mv(e,t,a){let n=yf(t);if(!n)return e;let{scaleX:r,scaleY:l,x:o,y:i}=n,s=e.left-o-(1-r)*parseFloat(a),d=e.top-i-(1-l)*parseFloat(a.slice(a.indexOf(" ")+1)),m=r?e.width/r:e.width,u=l?e.height/l:e.height;return{width:m,height:u,top:d,right:s+m,bottom:d+u,left:s}}var zv={ignoreTransform:!1};function hn(e,t){t===void 0&&(t=zv);let a=e.getBoundingClientRect();if(t.ignoreTransform){let{transform:d,transformOrigin:m}=Te(e).getComputedStyle(e);d&&(a=Mv(a,d,m))}let{top:n,left:r,width:l,height:o,bottom:i,right:s}=a;return{top:n,left:r,width:l,height:o,bottom:i,right:s}}function ef(e){return hn(e,{ignoreTransform:!0})}function Tv(e){let t=e.innerWidth,a=e.innerHeight;return{top:0,left:0,right:t,bottom:a,width:t,height:a}}function Uv(e,t){return t===void 0&&(t=Te(e).getComputedStyle(e)),t.position==="fixed"}function Av(e,t){t===void 0&&(t=Te(e).getComputedStyle(e));let a=/(auto|scroll|overlay)/;return["overflow","overflowX","overflowY"].some(r=>{let l=t[r];return typeof l=="string"?a.test(l):!1})}function pi(e,t){let a=[];function n(r){if(t!=null&&a.length>=t||!r)return a;if(di(r)&&r.scrollingElement!=null&&!a.includes(r.scrollingElement))return a.push(r.scrollingElement),a;if(!lr(r)||vc(r)||a.includes(r))return a;let l=Te(e).getComputedStyle(r);return r!==e&&Av(r,l)&&a.push(r),Uv(r,l)?a:n(r.parentNode)}return e?n(e):a}function bf(e){let[t]=pi(e,1);return t??null}function _c(e){return!yl||!e?null:on(e)?e:si(e)?di(e)||e===sn(e).scrollingElement?window:lr(e)?e:null:null}function vf(e){return on(e)?e.scrollX:e.scrollLeft}function _f(e){return on(e)?e.scrollY:e.scrollTop}function kc(e){return{x:vf(e),y:_f(e)}}var ke;(function(e){e[e.Forward=1]="Forward",e[e.Backward=-1]="Backward"})(ke||(ke={}));function wf(e){return!yl||!e?!1:e===document.scrollingElement}function xf(e){let t={x:0,y:0},a=wf(e)?{height:window.innerHeight,width:window.innerWidth}:{height:e.clientHeight,width:e.clientWidth},n={x:e.scrollWidth-a.width,y:e.scrollHeight-a.height},r=e.scrollTop<=t.y,l=e.scrollLeft<=t.x,o=e.scrollTop>=n.y,i=e.scrollLeft>=n.x;return{isTop:r,isLeft:l,isBottom:o,isRight:i,maxScroll:n,minScroll:t}}var jv={x:.2,y:.2};function Ov(e,t,a,n,r){let{top:l,left:o,right:i,bottom:s}=a;n===void 0&&(n=10),r===void 0&&(r=jv);let{isTop:d,isBottom:m,isLeft:u,isRight:f}=xf(e),h={x:0,y:0},v={x:0,y:0},b={height:t.height*r.y,width:t.width*r.x};return!d&&l<=t.top+b.height?(h.y=ke.Backward,v.y=n*Math.abs((t.top+b.height-l)/b.height)):!m&&s>=t.bottom-b.height&&(h.y=ke.Forward,v.y=n*Math.abs((t.bottom-b.height-s)/b.height)),!f&&i>=t.right-b.width?(h.x=ke.Forward,v.x=n*Math.abs((t.right-b.width-i)/b.width)):!u&&o<=t.left+b.width&&(h.x=ke.Backward,v.x=n*Math.abs((t.left+b.width-o)/b.width)),{direction:h,speed:v}}function Bv(e){if(e===document.scrollingElement){let{innerWidth:l,innerHeight:o}=window;return{top:0,left:0,right:l,bottom:o,width:l,height:o}}let{top:t,left:a,right:n,bottom:r}=e.getBoundingClientRect();return{top:t,left:a,right:n,bottom:r,width:e.clientWidth,height:e.clientHeight}}function kf(e){return e.reduce((t,a)=>cn(t,kc(a)),Nt)}function Gv(e){return e.reduce((t,a)=>t+vf(a),0)}function Fv(e){return e.reduce((t,a)=>t+_f(a),0)}function Cf(e,t){if(t===void 0&&(t=hn),!e)return;let{top:a,left:n,bottom:r,right:l}=t(e);bf(e)&&(r<=0||l<=0||a>=window.innerHeight||n>=window.innerWidth)&&e.scrollIntoView({block:"center",inline:"center"})}var qv=[["x",["left","right"],Gv],["y",["top","bottom"],Fv]],kl=class{constructor(t,a){this.rect=void 0,this.width=void 0,this.height=void 0,this.top=void 0,this.bottom=void 0,this.right=void 0,this.left=void 0;let n=pi(a),r=kf(n);this.rect={...t},this.width=t.width,this.height=t.height;for(let[l,o,i]of qv)for(let s of o)Object.defineProperty(this,s,{get:()=>{let d=i(n),m=r[l]-d;return this.rect[s]+m},enumerable:!0});Object.defineProperty(this,"rect",{enumerable:!1})}},gn=class{constructor(t){this.target=void 0,this.listeners=[],this.removeAll=()=>{this.listeners.forEach(a=>{var n;return(n=this.target)==null?void 0:n.removeEventListener(...a)})},this.target=t}add(t,a,n){var r;(r=this.target)==null||r.addEventListener(t,a,n),this.listeners.push([t,a,n])}};function Vv(e){let{EventTarget:t}=Te(e);return e instanceof t?e:sn(e)}function wc(e,t){let a=Math.abs(e.x),n=Math.abs(e.y);return typeof t=="number"?Math.sqrt(a**2+n**2)>t:"x"in t&&"y"in t?a>t.x&&n>t.y:"x"in t?a>t.x:"y"in t?n>t.y:!1}var _t;(function(e){e.Click="click",e.DragStart="dragstart",e.Keydown="keydown",e.ContextMenu="contextmenu",e.Resize="resize",e.SelectionChange="selectionchange",e.VisibilityChange="visibilitychange"})(_t||(_t={}));function tf(e){e.preventDefault()}function $v(e){e.stopPropagation()}var F;(function(e){e.Space="Space",e.Down="ArrowDown",e.Right="ArrowRight",e.Left="ArrowLeft",e.Up="ArrowUp",e.Esc="Escape",e.Enter="Enter",e.Tab="Tab"})(F||(F={}));var Sf={start:[F.Space,F.Enter],cancel:[F.Esc],end:[F.Space,F.Enter,F.Tab]},Wv=(e,t)=>{let{currentCoordinates:a}=t;switch(e.code){case F.Right:return{...a,x:a.x+25};case F.Left:return{...a,x:a.x-25};case F.Down:return{...a,y:a.y+25};case F.Up:return{...a,y:a.y-25}}},cr=class{constructor(t){this.props=void 0,this.autoScrollEnabled=!1,this.referenceCoordinates=void 0,this.listeners=void 0,this.windowListeners=void 0,this.props=t;let{event:{target:a}}=t;this.props=t,this.listeners=new gn(sn(a)),this.windowListeners=new gn(Te(a)),this.handleKeyDown=this.handleKeyDown.bind(this),this.handleCancel=this.handleCancel.bind(this),this.attach()}attach(){this.handleStart(),this.windowListeners.add(_t.Resize,this.handleCancel),this.windowListeners.add(_t.VisibilityChange,this.handleCancel),setTimeout(()=>this.listeners.add(_t.Keydown,this.handleKeyDown))}handleStart(){let{activeNode:t,onStart:a}=this.props,n=t.node.current;n&&Cf(n),a(Nt)}handleKeyDown(t){if(dr(t)){let{active:a,context:n,options:r}=this.props,{keyboardCodes:l=Sf,coordinateGetter:o=Wv,scrollBehavior:i="smooth"}=r,{code:s}=t;if(l.end.includes(s)){this.handleEnd(t);return}if(l.cancel.includes(s)){this.handleCancel(t);return}let{collisionRect:d}=n.current,m=d?{x:d.left,y:d.top}:Nt;this.referenceCoordinates||(this.referenceCoordinates=m);let u=o(t,{active:a,context:n.current,currentCoordinates:m});if(u){let f=sr(u,m),h={x:0,y:0},{scrollableAncestors:v}=n.current;for(let b of v){let C=t.code,{isTop:p,isRight:c,isLeft:g,isBottom:y,maxScroll:_,minScroll:x}=xf(b),k=Bv(b),S={x:Math.min(C===F.Right?k.right-k.width/2:k.right,Math.max(C===F.Right?k.left:k.left+k.width/2,u.x)),y:Math.min(C===F.Down?k.bottom-k.height/2:k.bottom,Math.max(C===F.Down?k.top:k.top+k.height/2,u.y))},L=C===F.Right&&!c||C===F.Left&&!g,D=C===F.Down&&!y||C===F.Up&&!p;if(L&&S.x!==u.x){let P=b.scrollLeft+f.x,U=C===F.Right&&P<=_.x||C===F.Left&&P>=x.x;if(U&&!f.y){b.scrollTo({left:P,behavior:i});return}U?h.x=b.scrollLeft-P:h.x=C===F.Right?b.scrollLeft-_.x:b.scrollLeft-x.x,h.x&&b.scrollBy({left:-h.x,behavior:i});break}else if(D&&S.y!==u.y){let P=b.scrollTop+f.y,U=C===F.Down&&P<=_.y||C===F.Up&&P>=x.y;if(U&&!f.x){b.scrollTo({top:P,behavior:i});return}U?h.y=b.scrollTop-P:h.y=C===F.Down?b.scrollTop-_.y:b.scrollTop-x.y,h.y&&b.scrollBy({top:-h.y,behavior:i});break}}this.handleMove(t,cn(sr(u,this.referenceCoordinates),h))}}}handleMove(t,a){let{onMove:n}=this.props;t.preventDefault(),n(a)}handleEnd(t){let{onEnd:a}=this.props;t.preventDefault(),this.detach(),a()}handleCancel(t){let{onCancel:a}=this.props;t.preventDefault(),this.detach(),a()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll()}};cr.activators=[{eventName:"onKeyDown",handler:(e,t,a)=>{let{keyboardCodes:n=Sf,onActivation:r}=t,{active:l}=a,{code:o}=e.nativeEvent;if(n.start.includes(o)){let i=l.activatorNode.current;return i&&e.target!==i?!1:(e.preventDefault(),r?.({event:e.nativeEvent}),!0)}return!1}}];function af(e){return!!(e&&"distance"in e)}function nf(e){return!!(e&&"delay"in e)}var Cl=class{constructor(t,a,n){var r;n===void 0&&(n=Vv(t.event.target)),this.props=void 0,this.events=void 0,this.autoScrollEnabled=!0,this.document=void 0,this.activated=!1,this.initialCoordinates=void 0,this.timeoutId=null,this.listeners=void 0,this.documentListeners=void 0,this.windowListeners=void 0,this.props=t,this.events=a;let{event:l}=t,{target:o}=l;this.props=t,this.events=a,this.document=sn(o),this.documentListeners=new gn(this.document),this.listeners=new gn(n),this.windowListeners=new gn(Te(o)),this.initialCoordinates=(r=wl(l))!=null?r:Nt,this.handleStart=this.handleStart.bind(this),this.handleMove=this.handleMove.bind(this),this.handleEnd=this.handleEnd.bind(this),this.handleCancel=this.handleCancel.bind(this),this.handleKeydown=this.handleKeydown.bind(this),this.removeTextSelection=this.removeTextSelection.bind(this),this.attach()}attach(){let{events:t,props:{options:{activationConstraint:a,bypassActivationConstraint:n}}}=this;if(this.listeners.add(t.move.name,this.handleMove,{passive:!1}),this.listeners.add(t.end.name,this.handleEnd),t.cancel&&this.listeners.add(t.cancel.name,this.handleCancel),this.windowListeners.add(_t.Resize,this.handleCancel),this.windowListeners.add(_t.DragStart,tf),this.windowListeners.add(_t.VisibilityChange,this.handleCancel),this.windowListeners.add(_t.ContextMenu,tf),this.documentListeners.add(_t.Keydown,this.handleKeydown),a){if(n!=null&&n({event:this.props.event,activeNode:this.props.activeNode,options:this.props.options}))return this.handleStart();if(nf(a)){this.timeoutId=setTimeout(this.handleStart,a.delay),this.handlePending(a);return}if(af(a)){this.handlePending(a);return}}this.handleStart()}detach(){this.listeners.removeAll(),this.windowListeners.removeAll(),setTimeout(this.documentListeners.removeAll,50),this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null)}handlePending(t,a){let{active:n,onPending:r}=this.props;r(n,t,this.initialCoordinates,a)}handleStart(){let{initialCoordinates:t}=this,{onStart:a}=this.props;t&&(this.activated=!0,this.documentListeners.add(_t.Click,$v,{capture:!0}),this.removeTextSelection(),this.documentListeners.add(_t.SelectionChange,this.removeTextSelection),a(t))}handleMove(t){var a;let{activated:n,initialCoordinates:r,props:l}=this,{onMove:o,options:{activationConstraint:i}}=l;if(!r)return;let s=(a=wl(t))!=null?a:Nt,d=sr(r,s);if(!n&&i){if(af(i)){if(i.tolerance!=null&&wc(d,i.tolerance))return this.handleCancel();if(wc(d,i.distance))return this.handleStart()}if(nf(i)&&wc(d,i.tolerance))return this.handleCancel();this.handlePending(i,d);return}t.cancelable&&t.preventDefault(),o(s)}handleEnd(){let{onAbort:t,onEnd:a}=this.props;this.detach(),this.activated||t(this.props.active),a()}handleCancel(){let{onAbort:t,onCancel:a}=this.props;this.detach(),this.activated||t(this.props.active),a()}handleKeydown(t){t.code===F.Esc&&this.handleCancel()}removeTextSelection(){var t;(t=this.document.getSelection())==null||t.removeAllRanges()}},Hv={cancel:{name:"pointercancel"},move:{name:"pointermove"},end:{name:"pointerup"}},fn=class extends Cl{constructor(t){let{event:a}=t,n=sn(a.target);super(t,Hv,n)}};fn.activators=[{eventName:"onPointerDown",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t;return!a.isPrimary||a.button!==0?!1:(n?.({event:a}),!0)}}];var Kv={move:{name:"mousemove"},end:{name:"mouseup"}},Cc;(function(e){e[e.RightClick=2]="RightClick"})(Cc||(Cc={}));var Sc=class extends Cl{constructor(t){super(t,Kv,sn(t.event.target))}};Sc.activators=[{eventName:"onMouseDown",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t;return a.button===Cc.RightClick?!1:(n?.({event:a}),!0)}}];var xc={cancel:{name:"touchcancel"},move:{name:"touchmove"},end:{name:"touchend"}},ur=class extends Cl{constructor(t){super(t,xc)}static setup(){return window.addEventListener(xc.move.name,t,{capture:!1,passive:!1}),function(){window.removeEventListener(xc.move.name,t)};function t(){}}};ur.activators=[{eventName:"onTouchStart",handler:(e,t)=>{let{nativeEvent:a}=e,{onActivation:n}=t,{touches:r}=a;return r.length>1?!1:(n?.({event:a}),!0)}}];var xl;(function(e){e[e.Pointer=0]="Pointer",e[e.DraggableRect=1]="DraggableRect"})(xl||(xl={}));var mi;(function(e){e[e.TreeOrder=0]="TreeOrder",e[e.ReversedTreeOrder=1]="ReversedTreeOrder"})(mi||(mi={}));function Zv(e){let{acceleration:t,activator:a=xl.Pointer,canScroll:n,draggingRect:r,enabled:l,interval:o=5,order:i=mi.TreeOrder,pointerCoordinates:s,scrollableAncestors:d,scrollableAncestorRects:m,delta:u,threshold:f}=e,h=Qv({delta:u,disabled:!l}),[v,b]=Kp(),C=(0,w.useRef)({x:0,y:0}),p=(0,w.useRef)({x:0,y:0}),c=(0,w.useMemo)(()=>{switch(a){case xl.Pointer:return s?{top:s.y,bottom:s.y,left:s.x,right:s.x}:null;case xl.DraggableRect:return r}},[a,r,s]),g=(0,w.useRef)(null),y=(0,w.useCallback)(()=>{let x=g.current;if(!x)return;let k=C.current.x*p.current.x,S=C.current.y*p.current.y;x.scrollBy(k,S)},[]),_=(0,w.useMemo)(()=>i===mi.TreeOrder?[...d].reverse():d,[i,d]);(0,w.useEffect)(()=>{if(!l||!d.length||!c){b();return}for(let x of _){if(n?.(x)===!1)continue;let k=d.indexOf(x),S=m[k];if(!S)continue;let{direction:L,speed:D}=Ov(x,S,c,t,f);for(let P of["x","y"])h[P][L[P]]||(D[P]=0,L[P]=0);if(D.x>0||D.y>0){b(),g.current=x,v(y,o),C.current=D,p.current=L;return}}C.current={x:0,y:0},p.current={x:0,y:0},b()},[t,y,n,b,l,o,JSON.stringify(c),JSON.stringify(h),v,d,_,m,JSON.stringify(f)])}var Yv={x:{[ke.Backward]:!1,[ke.Forward]:!1},y:{[ke.Backward]:!1,[ke.Forward]:!1}};function Qv(e){let{delta:t,disabled:a}=e,n=_l(t);return ir(r=>{if(a||!n||!r)return Yv;let l={x:Math.sign(t.x-n.x),y:Math.sign(t.y-n.y)};return{x:{[ke.Backward]:r.x[ke.Backward]||l.x===-1,[ke.Forward]:r.x[ke.Forward]||l.x===1},y:{[ke.Backward]:r.y[ke.Backward]||l.y===-1,[ke.Forward]:r.y[ke.Forward]||l.y===1}}},[a,t,n])}function Xv(e,t){let a=t!=null?e.get(t):void 0,n=a?a.node.current:null;return ir(r=>{var l;return t==null?null:(l=n??r)!=null?l:null},[n,t])}function Jv(e,t){return(0,w.useMemo)(()=>e.reduce((a,n)=>{let{sensor:r}=n,l=r.activators.map(o=>({eventName:o.eventName,handler:t(o.handler,n)}));return[...a,...l]},[]),[e,t])}var Sl;(function(e){e[e.Always=0]="Always",e[e.BeforeDragging=1]="BeforeDragging",e[e.WhileDragging=2]="WhileDragging"})(Sl||(Sl={}));var Ic;(function(e){e.Optimized="optimized"})(Ic||(Ic={}));var rf=new Map;function e1(e,t){let{dragging:a,dependencies:n,config:r}=t,[l,o]=(0,w.useState)(null),{frequency:i,measure:s,strategy:d}=r,m=(0,w.useRef)(e),u=C(),f=or(u),h=(0,w.useCallback)(function(p){p===void 0&&(p=[]),!f.current&&o(c=>c===null?p:c.concat(p.filter(g=>!c.includes(g))))},[f]),v=(0,w.useRef)(null),b=ir(p=>{if(u&&!a)return rf;if(!p||p===rf||m.current!==e||l!=null){let c=new Map;for(let g of e){if(!g)continue;if(l&&l.length>0&&!l.includes(g.id)&&g.rect.current){c.set(g.id,g.rect.current);continue}let y=g.node.current,_=y?new kl(s(y),y):null;g.rect.current=_,_&&c.set(g.id,_)}return c}return p},[e,l,a,u,s]);return(0,w.useEffect)(()=>{m.current=e},[e]),(0,w.useEffect)(()=>{u||h()},[a,u]),(0,w.useEffect)(()=>{l&&l.length>0&&o(null)},[JSON.stringify(l)]),(0,w.useEffect)(()=>{u||typeof i!="number"||v.current!==null||(v.current=setTimeout(()=>{h(),v.current=null},i))},[i,u,h,...n]),{droppableRects:b,measureDroppableContainers:h,measuringScheduled:l!=null};function C(){switch(d){case Sl.Always:return!1;case Sl.BeforeDragging:return a;default:return!a}}}function Dc(e,t){return ir(a=>e?a||(typeof t=="function"?t(e):e):null,[t,e])}function t1(e,t){return Dc(e,t)}function a1(e){let{callback:t,disabled:a}=e,n=bl(t),r=(0,w.useMemo)(()=>{if(a||typeof window>"u"||typeof window.MutationObserver>"u")return;let{MutationObserver:l}=window;return new l(n)},[n,a]);return(0,w.useEffect)(()=>()=>r?.disconnect(),[r]),r}function fi(e){let{callback:t,disabled:a}=e,n=bl(t),r=(0,w.useMemo)(()=>{if(a||typeof window>"u"||typeof window.ResizeObserver>"u")return;let{ResizeObserver:l}=window;return new l(n)},[a]);return(0,w.useEffect)(()=>()=>r?.disconnect(),[r]),r}function n1(e){return new kl(hn(e),e)}function lf(e,t,a){t===void 0&&(t=n1);let[n,r]=(0,w.useState)(null);function l(){r(s=>{if(!e)return null;if(e.isConnected===!1){var d;return(d=s??a)!=null?d:null}let m=t(e);return JSON.stringify(s)===JSON.stringify(m)?s:m})}let o=a1({callback(s){if(e)for(let d of s){let{type:m,target:u}=d;if(m==="childList"&&u instanceof HTMLElement&&u.contains(e)){l();break}}}}),i=fi({callback:l});return st(()=>{l(),e?(i?.observe(e),o?.observe(document.body,{childList:!0,subtree:!0})):(i?.disconnect(),o?.disconnect())},[e]),n}function r1(e){let t=Dc(e);return hf(e,t)}var of=[];function l1(e){let t=(0,w.useRef)(e),a=ir(n=>e?n&&n!==of&&e&&t.current&&e.parentNode===t.current.parentNode?n:pi(e):of,[e]);return(0,w.useEffect)(()=>{t.current=e},[e]),a}function o1(e){let[t,a]=(0,w.useState)(null),n=(0,w.useRef)(e),r=(0,w.useCallback)(l=>{let o=_c(l.target);o&&a(i=>i?(i.set(o,kc(o)),new Map(i)):null)},[]);return(0,w.useEffect)(()=>{let l=n.current;if(e!==l){o(l);let i=e.map(s=>{let d=_c(s);return d?(d.addEventListener("scroll",r,{passive:!0}),[d,kc(d)]):null}).filter(s=>s!=null);a(i.length?new Map(i):null),n.current=e}return()=>{o(e),o(l)};function o(i){i.forEach(s=>{let d=_c(s);d?.removeEventListener("scroll",r)})}},[r,e]),(0,w.useMemo)(()=>e.length?t?Array.from(t.values()).reduce((l,o)=>cn(l,o),Nt):kf(e):Nt,[e,t])}function sf(e,t){t===void 0&&(t=[]);let a=(0,w.useRef)(null);return(0,w.useEffect)(()=>{a.current=null},t),(0,w.useEffect)(()=>{let n=e!==Nt;n&&!a.current&&(a.current=e),!n&&a.current&&(a.current=null)},[e]),a.current?sr(e,a.current):Nt}function i1(e){(0,w.useEffect)(()=>{if(!yl)return;let t=e.map(a=>{let{sensor:n}=a;return n.setup==null?void 0:n.setup()});return()=>{for(let a of t)a?.()}},e.map(t=>{let{sensor:a}=t;return a}))}function s1(e,t){return(0,w.useMemo)(()=>e.reduce((a,n)=>{let{eventName:r,handler:l}=n;return a[r]=o=>{l(o,t)},a},{}),[e,t])}function If(e){return(0,w.useMemo)(()=>e?Tv(e):null,[e])}var df=[];function d1(e,t){t===void 0&&(t=hn);let[a]=e,n=If(a?Te(a):null),[r,l]=(0,w.useState)(df);function o(){l(()=>e.length?e.map(s=>wf(s)?n:new kl(t(s),s)):df)}let i=fi({callback:o});return st(()=>{i?.disconnect(),o(),e.forEach(s=>i?.observe(s))},[e]),r}function Lf(e){if(!e)return null;if(e.children.length>1)return e;let t=e.children[0];return lr(t)?t:e}function c1(e){let{measure:t}=e,[a,n]=(0,w.useState)(null),r=(0,w.useCallback)(d=>{for(let{target:m}of d)if(lr(m)){n(u=>{let f=t(m);return u?{...u,width:f.width,height:f.height}:f});break}},[t]),l=fi({callback:r}),o=(0,w.useCallback)(d=>{let m=Lf(d);l?.disconnect(),m&&l?.observe(m),n(m?t(m):null)},[t,l]),[i,s]=vl(o);return(0,w.useMemo)(()=>({nodeRef:i,rect:a,setRef:s}),[a,i,s])}var u1=[{sensor:fn,options:{}},{sensor:cr,options:{}}],m1={current:{}},ci={draggable:{measure:ef},droppable:{measure:ef,strategy:Sl.WhileDragging,frequency:Ic.Optimized},dragOverlay:{measure:hn}},pn=class extends Map{get(t){var a;return t!=null&&(a=super.get(t))!=null?a:void 0}toArray(){return Array.from(this.values())}getEnabled(){return this.toArray().filter(t=>{let{disabled:a}=t;return!a})}getNodeFor(t){var a,n;return(a=(n=this.get(t))==null?void 0:n.node.current)!=null?a:void 0}},g1={activatorEvent:null,active:null,activeNode:null,activeNodeRect:null,collisions:null,containerNodeRect:null,draggableNodes:new Map,droppableRects:new Map,droppableContainers:new pn,over:null,dragOverlay:{nodeRef:{current:null},rect:null,setRef:ui},scrollableAncestors:[],scrollableAncestorRects:[],measuringConfiguration:ci,measureDroppableContainers:ui,windowRect:null,measuringScheduled:!1},Df={activatorEvent:null,activators:[],active:null,activeNodeRect:null,ariaDescribedById:{draggable:""},dispatch:ui,draggableNodes:new Map,over:null,measureDroppableContainers:ui},Il=(0,w.createContext)(Df),Ef=(0,w.createContext)(g1);function p1(){return{draggable:{active:null,initialCoordinates:{x:0,y:0},nodes:new Map,translate:{x:0,y:0}},droppable:{containers:new pn}}}function f1(e,t){switch(t.type){case ve.DragStart:return{...e,draggable:{...e.draggable,initialCoordinates:t.initialCoordinates,active:t.active}};case ve.DragMove:return e.draggable.active==null?e:{...e,draggable:{...e.draggable,translate:{x:t.coordinates.x-e.draggable.initialCoordinates.x,y:t.coordinates.y-e.draggable.initialCoordinates.y}}};case ve.DragEnd:case ve.DragCancel:return{...e,draggable:{...e.draggable,active:null,initialCoordinates:{x:0,y:0},translate:{x:0,y:0}}};case ve.RegisterDroppable:{let{element:a}=t,{id:n}=a,r=new pn(e.droppable.containers);return r.set(n,a),{...e,droppable:{...e.droppable,containers:r}}}case ve.SetDroppableDisabled:{let{id:a,key:n,disabled:r}=t,l=e.droppable.containers.get(a);if(!l||n!==l.key)return e;let o=new pn(e.droppable.containers);return o.set(a,{...l,disabled:r}),{...e,droppable:{...e.droppable,containers:o}}}case ve.UnregisterDroppable:{let{id:a,key:n}=t,r=e.droppable.containers.get(a);if(!r||n!==r.key)return e;let l=new pn(e.droppable.containers);return l.delete(a),{...e,droppable:{...e.droppable,containers:l}}}default:return e}}function h1(e){let{disabled:t}=e,{active:a,activatorEvent:n,draggableNodes:r}=(0,w.useContext)(Il),l=_l(n),o=_l(a?.id);return(0,w.useEffect)(()=>{if(!t&&!n&&l&&o!=null){if(!dr(l)||document.activeElement===l.target)return;let i=r.get(o);if(!i)return;let{activatorNode:s,node:d}=i;if(!s.current&&!d.current)return;requestAnimationFrame(()=>{for(let m of[s.current,d.current]){if(!m)continue;let u=Yp(m);if(u){u.focus();break}}})}},[n,t,r,o,l]),null}function Pf(e,t){let{transform:a,...n}=t;return e!=null&&e.length?e.reduce((r,l)=>l({transform:r,...n}),a):a}function y1(e){return(0,w.useMemo)(()=>({draggable:{...ci.draggable,...e?.draggable},droppable:{...ci.droppable,...e?.droppable},dragOverlay:{...ci.dragOverlay,...e?.dragOverlay}}),[e?.draggable,e?.droppable,e?.dragOverlay])}function b1(e){let{activeNode:t,measure:a,initialRect:n,config:r=!0}=e,l=(0,w.useRef)(!1),{x:o,y:i}=typeof r=="boolean"?{x:r,y:r}:r;st(()=>{if(!o&&!i||!t){l.current=!1;return}if(l.current||!n)return;let d=t?.node.current;if(!d||d.isConnected===!1)return;let m=a(d),u=hf(m,n);if(o||(u.x=0),i||(u.y=0),l.current=!0,Math.abs(u.x)>0||Math.abs(u.y)>0){let f=bf(d);f&&f.scrollBy({top:u.y,left:u.x})}},[t,o,i,n,a])}var hi=(0,w.createContext)({...Nt,scaleX:1,scaleY:1}),Oa;(function(e){e[e.Uninitialized=0]="Uninitialized",e[e.Initializing=1]="Initializing",e[e.Initialized=2]="Initialized"})(Oa||(Oa={}));var Nf=(0,w.memo)(function(t){var a,n,r,l;let{id:o,accessibility:i,autoScroll:s=!0,children:d,sensors:m=u1,collisionDetection:u=Dv,measuring:f,modifiers:h,...v}=t,b=(0,w.useReducer)(f1,void 0,p1),[C,p]=b,[c,g]=bv(),[y,_]=(0,w.useState)(Oa.Uninitialized),x=y===Oa.Initialized,{draggable:{active:k,nodes:S,translate:L},droppable:{containers:D}}=C,P=k!=null?S.get(k):null,U=(0,w.useRef)({initial:null,translated:null}),A=(0,w.useMemo)(()=>{var Ee;return k!=null?{id:k,data:(Ee=P?.data)!=null?Ee:m1,rect:U}:null},[k,P]),_e=(0,w.useRef)(null),[Ce,ua]=(0,w.useState)(null),[le,Kt]=(0,w.useState)(null),je=or(v,Object.values(v)),Q=dn("DndDescribedBy",o),xt=(0,w.useMemo)(()=>D.getEnabled(),[D]),he=y1(f),{droppableRects:ut,measureDroppableContainers:Zt,measuringScheduled:ma}=e1(xt,{dragging:x,dependencies:[L.x,L.y],config:he.droppable}),qe=Xv(S,k),ue=(0,w.useMemo)(()=>le?wl(le):null,[le]),$=$y(),Ve=t1(qe,he.draggable.measure);b1({activeNode:k!=null?S.get(k):null,config:$.layoutShiftCompensation,initialRect:Ve,measure:he.draggable.measure});let W=lf(qe,he.draggable.measure,Ve),_r=lf(qe?qe.parentElement:null),zt=(0,w.useRef)({activatorEvent:null,active:null,activeNode:qe,collisionRect:null,collisions:null,droppableRects:ut,draggableNodes:S,draggingNode:null,draggingNodeRect:null,droppableContainers:D,over:null,scrollableAncestors:[],scrollAdjustedTranslate:null}),kn=D.getNodeFor((a=zt.current.over)==null?void 0:a.id),Yt=c1({measure:he.dragOverlay.measure}),Cn=(n=Yt.nodeRef.current)!=null?n:qe,Sn=x?(r=Yt.rect)!=null?r:W:null,ru=!!(Yt.nodeRef.current&&Yt.rect),lu=r1(ru?null:W),Zi=If(Cn?Te(Cn):null),ga=l1(x?kn??qe:null),Al=d1(ga),jl=Pf(h,{transform:{x:L.x-lu.x,y:L.y-lu.y,scaleX:1,scaleY:1},activatorEvent:le,active:A,activeNodeRect:W,containerNodeRect:_r,draggingNodeRect:Sn,over:zt.current.over,overlayNodeRect:Yt.rect,scrollableAncestors:ga,scrollableAncestorRects:Al,windowRect:Zi}),ou=ue?cn(ue,L):null,iu=o1(ga),jy=sf(iu),Oy=sf(iu,[W]),In=cn(jl,jy),Ln=Sn?Rv(Sn,jl):null,wr=A&&Ln?u({active:A,collisionRect:Ln,droppableRects:ut,droppableContainers:xt,pointerCoordinates:ou}):null,su=pf(wr,"id"),[pa,du]=(0,w.useState)(null),By=ru?jl:cn(jl,Oy),Gy=Pv(By,(l=pa?.rect)!=null?l:null,W),Yi=(0,w.useRef)(null),cu=(0,w.useCallback)((Ee,Xe)=>{let{sensor:Je,options:fa}=Xe;if(_e.current==null)return;let mt=S.get(_e.current);if(!mt)return;let et=Ee.nativeEvent,Tt=new Je({active:_e.current,activeNode:mt,event:et,options:fa,context:zt,onAbort(Se){if(!S.get(Se))return;let{onDragAbort:Ut}=je.current,Qt={id:Se};Ut?.(Qt),c({type:"onDragAbort",event:Qt})},onPending(Se,ha,Ut,Qt){if(!S.get(Se))return;let{onDragPending:kr}=je.current,ya={id:Se,constraint:ha,initialCoordinates:Ut,offset:Qt};kr?.(ya),c({type:"onDragPending",event:ya})},onStart(Se){let ha=_e.current;if(ha==null)return;let Ut=S.get(ha);if(!Ut)return;let{onDragStart:Qt}=je.current,xr={activatorEvent:et,active:{id:ha,data:Ut.data,rect:U}};(0,mn.unstable_batchedUpdates)(()=>{Qt?.(xr),_(Oa.Initializing),p({type:ve.DragStart,initialCoordinates:Se,active:ha}),c({type:"onDragStart",event:xr}),ua(Yi.current),Kt(et)})},onMove(Se){p({type:ve.DragMove,coordinates:Se})},onEnd:Dn(ve.DragEnd),onCancel:Dn(ve.DragCancel)});Yi.current=Tt;function Dn(Se){return async function(){let{active:Ut,collisions:Qt,over:xr,scrollAdjustedTranslate:kr}=zt.current,ya=null;if(Ut&&kr){let{cancelDrop:Cr}=je.current;ya={activatorEvent:et,active:Ut,collisions:Qt,delta:kr,over:xr},Se===ve.DragEnd&&typeof Cr=="function"&&await Promise.resolve(Cr(ya))&&(Se=ve.DragCancel)}_e.current=null,(0,mn.unstable_batchedUpdates)(()=>{p({type:Se}),_(Oa.Uninitialized),du(null),ua(null),Kt(null),Yi.current=null;let Cr=Se===ve.DragEnd?"onDragEnd":"onDragCancel";if(ya){let Qi=je.current[Cr];Qi?.(ya),c({type:Cr,event:ya})}})}}},[S]),Fy=(0,w.useCallback)((Ee,Xe)=>(Je,fa)=>{let mt=Je.nativeEvent,et=S.get(fa);if(_e.current!==null||!et||mt.dndKit||mt.defaultPrevented)return;let Tt={active:et};Ee(Je,Xe.options,Tt)===!0&&(mt.dndKit={capturedBy:Xe.sensor},_e.current=fa,cu(Je,Xe))},[S,cu]),uu=Jv(m,Fy);i1(m),st(()=>{W&&y===Oa.Initializing&&_(Oa.Initialized)},[W,y]),(0,w.useEffect)(()=>{let{onDragMove:Ee}=je.current,{active:Xe,activatorEvent:Je,collisions:fa,over:mt}=zt.current;if(!Xe||!Je)return;let et={active:Xe,activatorEvent:Je,collisions:fa,delta:{x:In.x,y:In.y},over:mt};(0,mn.unstable_batchedUpdates)(()=>{Ee?.(et),c({type:"onDragMove",event:et})})},[In.x,In.y]),(0,w.useEffect)(()=>{let{active:Ee,activatorEvent:Xe,collisions:Je,droppableContainers:fa,scrollAdjustedTranslate:mt}=zt.current;if(!Ee||_e.current==null||!Xe||!mt)return;let{onDragOver:et}=je.current,Tt=fa.get(su),Dn=Tt&&Tt.rect.current?{id:Tt.id,rect:Tt.rect.current,data:Tt.data,disabled:Tt.disabled}:null,Se={active:Ee,activatorEvent:Xe,collisions:Je,delta:{x:mt.x,y:mt.y},over:Dn};(0,mn.unstable_batchedUpdates)(()=>{du(Dn),et?.(Se),c({type:"onDragOver",event:Se})})},[su]),st(()=>{zt.current={activatorEvent:le,active:A,activeNode:qe,collisionRect:Ln,collisions:wr,droppableRects:ut,draggableNodes:S,draggingNode:Cn,draggingNodeRect:Sn,droppableContainers:D,over:pa,scrollableAncestors:ga,scrollAdjustedTranslate:In},U.current={initial:Sn,translated:Ln}},[A,qe,wr,Ln,S,Cn,Sn,ut,D,pa,ga,In]),Zv({...$,delta:L,draggingRect:Ln,pointerCoordinates:ou,scrollableAncestors:ga,scrollableAncestorRects:Al});let qy=(0,w.useMemo)(()=>({active:A,activeNode:qe,activeNodeRect:W,activatorEvent:le,collisions:wr,containerNodeRect:_r,dragOverlay:Yt,draggableNodes:S,droppableContainers:D,droppableRects:ut,over:pa,measureDroppableContainers:Zt,scrollableAncestors:ga,scrollableAncestorRects:Al,measuringConfiguration:he,measuringScheduled:ma,windowRect:Zi}),[A,qe,W,le,wr,_r,Yt,S,D,ut,pa,Zt,ga,Al,he,ma,Zi]),Vy=(0,w.useMemo)(()=>({activatorEvent:le,activators:uu,active:A,activeNodeRect:W,ariaDescribedById:{draggable:Q},dispatch:p,draggableNodes:S,over:pa,measureDroppableContainers:Zt}),[le,uu,A,W,p,Q,S,pa,Zt]);return w.default.createElement(mf.Provider,{value:g},w.default.createElement(Il.Provider,{value:Vy},w.default.createElement(Ef.Provider,{value:qy},w.default.createElement(hi.Provider,{value:Gy},d)),w.default.createElement(h1,{disabled:i?.restoreFocus===!1})),w.default.createElement(wv,{...i,hiddenTextDescribedById:Q}));function $y(){let Ee=Ce?.autoScrollEnabled===!1,Xe=typeof s=="object"?s.enabled===!1:s===!1,Je=x&&!Ee&&!Xe;return typeof s=="object"?{...s,enabled:Je}:{enabled:Je}}}),v1=(0,w.createContext)(null),cf="button",_1="Draggable";function Rf(e){let{id:t,data:a,disabled:n=!1,attributes:r}=e,l=dn(_1),{activators:o,activatorEvent:i,active:s,activeNodeRect:d,ariaDescribedById:m,draggableNodes:u,over:f}=(0,w.useContext)(Il),{role:h=cf,roleDescription:v="draggable",tabIndex:b=0}=r??{},C=s?.id===t,p=(0,w.useContext)(C?hi:v1),[c,g]=vl(),[y,_]=vl(),x=s1(o,t),k=or(a);st(()=>(u.set(t,{id:t,key:l,node:c,activatorNode:y,data:k}),()=>{let L=u.get(t);L&&L.key===l&&u.delete(t)}),[u,t]);let S=(0,w.useMemo)(()=>({role:h,tabIndex:b,"aria-disabled":n,"aria-pressed":C&&h===cf?!0:void 0,"aria-roledescription":v,"aria-describedby":m.draggable}),[n,h,b,C,v,m.draggable]);return{active:s,activatorEvent:i,activeNodeRect:d,attributes:S,isDragging:C,listeners:n?void 0:x,node:c,over:f,setNodeRef:g,setActivatorNodeRef:_,transform:p}}function yn(){return(0,w.useContext)(Ef)}var w1="Droppable",x1={timeout:25};function Ll(e){let{data:t,disabled:a=!1,id:n,resizeObserverConfig:r}=e,l=dn(w1),{active:o,dispatch:i,over:s,measureDroppableContainers:d}=(0,w.useContext)(Il),m=(0,w.useRef)({disabled:a}),u=(0,w.useRef)(!1),f=(0,w.useRef)(null),h=(0,w.useRef)(null),{disabled:v,updateMeasurementsFor:b,timeout:C}={...x1,...r},p=or(b??n),c=(0,w.useCallback)(()=>{if(!u.current){u.current=!0;return}h.current!=null&&clearTimeout(h.current),h.current=setTimeout(()=>{d(Array.isArray(p.current)?p.current:[p.current]),h.current=null},C)},[C]),g=fi({callback:c,disabled:v||!o}),y=(0,w.useCallback)((S,L)=>{g&&(L&&(g.unobserve(L),u.current=!1),S&&g.observe(S))},[g]),[_,x]=vl(y),k=or(t);return(0,w.useEffect)(()=>{!g||!_.current||(g.disconnect(),u.current=!1,g.observe(_.current))},[_,g]),(0,w.useEffect)(()=>(i({type:ve.RegisterDroppable,element:{id:n,key:l,disabled:a,node:_,rect:f,data:k}}),()=>i({type:ve.UnregisterDroppable,key:l,id:n})),[n]),(0,w.useEffect)(()=>{a!==m.current.disabled&&(i({type:ve.SetDroppableDisabled,id:n,key:l,disabled:a}),m.current.disabled=a)},[n,l,a,i]),{active:o,rect:f,isOver:s?.id===n,node:_,over:s,setNodeRef:x}}function k1(e){let{animation:t,children:a}=e,[n,r]=(0,w.useState)(null),[l,o]=(0,w.useState)(null),i=_l(a);return!a&&!n&&i&&r(i),st(()=>{if(!l)return;let s=n?.key,d=n?.props.id;if(s==null||d==null){r(null);return}Promise.resolve(t(d,l)).then(()=>{r(null)})},[t,n,l]),w.default.createElement(w.default.Fragment,null,a,n?(0,w.cloneElement)(n,{ref:o}):null)}var C1={x:0,y:0,scaleX:1,scaleY:1};function S1(e){let{children:t}=e;return w.default.createElement(Il.Provider,{value:Df},w.default.createElement(hi.Provider,{value:C1},t))}var I1={position:"fixed",touchAction:"none"},L1=e=>dr(e)?"transform 250ms ease":void 0,D1=(0,w.forwardRef)((e,t)=>{let{as:a,activatorEvent:n,adjustScale:r,children:l,className:o,rect:i,style:s,transform:d,transition:m=L1}=e;if(!i)return null;let u=r?d:{...d,scaleX:1,scaleY:1},f={...I1,width:i.width,height:i.height,top:i.top,left:i.left,transform:it.Transform.toString(u),transformOrigin:r&&n?kv(n,i):void 0,transition:typeof m=="function"?m(n):m,...s};return w.default.createElement(a,{className:o,style:f,ref:t},l)}),E1=e=>t=>{let{active:a,dragOverlay:n}=t,r={},{styles:l,className:o}=e;if(l!=null&&l.active)for(let[i,s]of Object.entries(l.active))s!==void 0&&(r[i]=a.node.style.getPropertyValue(i),a.node.style.setProperty(i,s));if(l!=null&&l.dragOverlay)for(let[i,s]of Object.entries(l.dragOverlay))s!==void 0&&n.node.style.setProperty(i,s);return o!=null&&o.active&&a.node.classList.add(o.active),o!=null&&o.dragOverlay&&n.node.classList.add(o.dragOverlay),function(){for(let[s,d]of Object.entries(r))a.node.style.setProperty(s,d);o!=null&&o.active&&a.node.classList.remove(o.active)}},P1=e=>{let{transform:{initial:t,final:a}}=e;return[{transform:it.Transform.toString(t)},{transform:it.Transform.toString(a)}]},N1={duration:250,easing:"ease",keyframes:P1,sideEffects:E1({styles:{active:{opacity:"0"}}})};function R1(e){let{config:t,draggableNodes:a,droppableContainers:n,measuringConfiguration:r}=e;return bl((l,o)=>{if(t===null)return;let i=a.get(l);if(!i)return;let s=i.node.current;if(!s)return;let d=Lf(o);if(!d)return;let{transform:m}=Te(o).getComputedStyle(o),u=yf(m);if(!u)return;let f=typeof t=="function"?t:M1(t);return Cf(s,r.draggable.measure),f({active:{id:l,data:i.data,node:s,rect:r.draggable.measure(s)},draggableNodes:a,dragOverlay:{node:o,rect:r.dragOverlay.measure(d)},droppableContainers:n,measuringConfiguration:r,transform:u})})}function M1(e){let{duration:t,easing:a,sideEffects:n,keyframes:r}={...N1,...e};return l=>{let{active:o,dragOverlay:i,transform:s,...d}=l;if(!t)return;let m={x:i.rect.left-o.rect.left,y:i.rect.top-o.rect.top},u={scaleX:s.scaleX!==1?o.rect.width*s.scaleX/i.rect.width:1,scaleY:s.scaleY!==1?o.rect.height*s.scaleY/i.rect.height:1},f={x:s.x-m.x,y:s.y-m.y,...u},h=r({...d,active:o,dragOverlay:i,transform:{initial:s,final:f}}),[v]=h,b=h[h.length-1];if(JSON.stringify(v)===JSON.stringify(b))return;let C=n?.({active:o,dragOverlay:i,...d}),p=i.node.animate(h,{duration:t,easing:a,fill:"forwards"});return new Promise(c=>{p.onfinish=()=>{C?.(),c()}})}}var uf=0;function z1(e){return(0,w.useMemo)(()=>{if(e!=null)return uf++,uf},[e])}var Mf=w.default.memo(e=>{let{adjustScale:t=!1,children:a,dropAnimation:n,style:r,transition:l,modifiers:o,wrapperElement:i="div",className:s,zIndex:d=999}=e,{activatorEvent:m,active:u,activeNodeRect:f,containerNodeRect:h,draggableNodes:v,droppableContainers:b,dragOverlay:C,over:p,measuringConfiguration:c,scrollableAncestors:g,scrollableAncestorRects:y,windowRect:_}=yn(),x=(0,w.useContext)(hi),k=z1(u?.id),S=Pf(o,{activatorEvent:m,active:u,activeNodeRect:f,containerNodeRect:h,draggingNodeRect:C.rect,over:p,overlayNodeRect:C.rect,scrollableAncestors:g,scrollableAncestorRects:y,transform:x,windowRect:_}),L=Dc(f),D=R1({config:n,draggableNodes:v,droppableContainers:b,measuringConfiguration:c}),P=L?C.setRef:void 0;return w.default.createElement(S1,null,w.default.createElement(k1,{animation:D},u&&k?w.default.createElement(D1,{key:k,id:u.id,ref:P,as:i,activatorEvent:m,adjustScale:t,className:s,transition:l,rect:L,style:{zIndex:d,...r},transform:S},a):null))});var zf=e=>{let t=ff(e);if(t.length<2)return t;let a=r=>{let l=e.droppableRects.get(r);return l?l.width*l.height:1/0},n=r=>e.droppableRects.get(r)?.top??-1/0;return[...t].sort((r,l)=>{let o=a(r.id),i=a(l.id);return Math.abs(o-i)>Math.max(o,i)*.01?o-i:n(l.id)-n(r.id)})};var Tf=E(q(),1);function Uf(){let{active:e,measureDroppableContainers:t}=yn(),a=e!=null;return(0,Tf.useEffect)(()=>{if(!a)return;let n=0,r=()=>{n||(n=requestAnimationFrame(()=>{n=0,t([])}))};return window.addEventListener("scroll",r,{capture:!0,passive:!0}),()=>{window.removeEventListener("scroll",r,{capture:!0}),n&&cancelAnimationFrame(n)}},[a,t]),null}var T1={delay:250,tolerance:8},U1={distance:4},A1="button, input, select, textarea, a",[Af]=fn.activators,[jf]=ur.activators,Ec=class extends fn{static activators=[{eventName:Af.eventName,handler:(...t)=>{let[a]=t;return a.nativeEvent.pointerType==="touch"?!1:Af.handler(...t)}}]},Pc=class extends ur{static activators=[{eventName:jf.eventName,handler:(...t)=>{let a=t[0].nativeEvent.target;return a instanceof Element&&a.closest(A1)?!1:jf.handler(...t)}}]};function Of(){return gf(gi(Ec,{activationConstraint:U1}),gi(Pc,{activationConstraint:T1}),gi(cr))}var se=E(q());function vi(e,t,a){let n=e.slice();return n.splice(a<0?n.length+a:a,0,n.splice(t,1)[0]),n}function j1(e,t){return e.reduce((a,n,r)=>{let l=t.get(n);return l&&(a[r]=l),a},Array(e.length))}function yi(e){return e!==null&&e>=0}function O1(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let a=0;a<e.length;a++)if(e[a]!==t[a])return!1;return!0}function B1(e){return typeof e=="boolean"?{draggable:e,droppable:e}:e}var Dl=e=>{let{rects:t,activeIndex:a,overIndex:n,index:r}=e,l=vi(t,n,a),o=t[r],i=l[r];return!i||!o?null:{x:i.left-o.left,y:i.top-o.top,scaleX:i.width/o.width,scaleY:i.height/o.height}};var bi={scaleX:1,scaleY:1},Bf=e=>{var t;let{activeIndex:a,activeNodeRect:n,index:r,rects:l,overIndex:o}=e,i=(t=l[a])!=null?t:n;if(!i)return null;if(r===a){let d=l[o];return d?{x:0,y:a<o?d.top+d.height-(i.top+i.height):d.top-i.top,...bi}:null}let s=G1(l,r,a);return r>a&&r<=o?{x:0,y:-i.height-s,...bi}:r<a&&r>=o?{x:0,y:i.height+s,...bi}:{x:0,y:0,...bi}};function G1(e,t,a){let n=e[t],r=e[t-1],l=e[t+1];return n?a<t?r?n.top-(r.top+r.height):l?l.top-(n.top+n.height):0:l?l.top-(n.top+n.height):r?n.top-(r.top+r.height):0:0}var Gf="Sortable",Ff=se.default.createContext({activeIndex:-1,containerId:Gf,disableTransforms:!1,items:[],overIndex:-1,useDragOverlay:!1,sortedRects:[],strategy:Dl,disabled:{draggable:!1,droppable:!1}});function qf(e){let{children:t,id:a,items:n,strategy:r=Dl,disabled:l=!1}=e,{active:o,dragOverlay:i,droppableRects:s,over:d,measureDroppableContainers:m}=yn(),u=dn(Gf,a),f=i.rect!==null,h=(0,se.useMemo)(()=>n.map(x=>typeof x=="object"&&"id"in x?x.id:x),[n]),v=o!=null,b=o?h.indexOf(o.id):-1,C=d?h.indexOf(d.id):-1,p=(0,se.useRef)(h),c=!O1(h,p.current),g=C!==-1&&b===-1||c,y=B1(l);st(()=>{c&&v&&m(h)},[c,h,v,m]),(0,se.useEffect)(()=>{p.current=h},[h]);let _=(0,se.useMemo)(()=>({activeIndex:b,containerId:u,disabled:y,disableTransforms:g,items:h,overIndex:C,useDragOverlay:f,sortedRects:j1(h,s),strategy:r}),[b,u,y.draggable,y.droppable,g,h,C,s,f,r]);return se.default.createElement(Ff.Provider,{value:_},t)}var F1=e=>{let{id:t,items:a,activeIndex:n,overIndex:r}=e;return vi(a,n,r).indexOf(t)},q1=e=>{let{containerId:t,isSorting:a,wasDragging:n,index:r,items:l,newIndex:o,previousItems:i,previousContainerId:s,transition:d}=e;return!d||!n||i!==l&&r===o?!1:a?!0:o!==r&&t===s},V1={duration:200,easing:"ease"},Vf="transform",$1=it.Transition.toString({property:Vf,duration:0,easing:"linear"}),W1={roleDescription:"sortable"};function H1(e){let{disabled:t,index:a,node:n,rect:r}=e,[l,o]=(0,se.useState)(null),i=(0,se.useRef)(a);return st(()=>{if(!t&&a!==i.current&&n.current){let s=r.current;if(s){let d=hn(n.current,{ignoreTransform:!0}),m={x:s.left-d.left,y:s.top-d.top,scaleX:s.width/d.width,scaleY:s.height/d.height};(m.x||m.y)&&o(m)}}a!==i.current&&(i.current=a)},[t,a,n,r]),(0,se.useEffect)(()=>{l&&o(null)},[l]),l}function _i(e){let{animateLayoutChanges:t=q1,attributes:a,disabled:n,data:r,getNewIndex:l=F1,id:o,strategy:i,resizeObserverConfig:s,transition:d=V1}=e,{items:m,containerId:u,activeIndex:f,disabled:h,disableTransforms:v,sortedRects:b,overIndex:C,useDragOverlay:p,strategy:c}=(0,se.useContext)(Ff),g=K1(n,h),y=m.indexOf(o),_=(0,se.useMemo)(()=>({sortable:{containerId:u,index:y,items:m},...r}),[u,r,y,m]),x=(0,se.useMemo)(()=>m.slice(m.indexOf(o)),[m,o]),{rect:k,node:S,isOver:L,setNodeRef:D}=Ll({id:o,data:_,disabled:g.droppable,resizeObserverConfig:{updateMeasurementsFor:x,...s}}),{active:P,activatorEvent:U,activeNodeRect:A,attributes:_e,setNodeRef:Ce,listeners:ua,isDragging:le,over:Kt,setActivatorNodeRef:je,transform:Q}=Rf({id:o,data:_,attributes:{...W1,...a},disabled:g.draggable}),xt=Hp(D,Ce),he=!!P,ut=he&&!v&&yi(f)&&yi(C),Zt=!p&&le,ma=Zt&&ut?Q:null,ue=ut?ma??(i??c)({rects:b,activeNodeRect:A,activeIndex:f,overIndex:C,index:y}):null,$=yi(f)&&yi(C)?l({id:o,items:m,activeIndex:f,overIndex:C}):y,Ve=P?.id,W=(0,se.useRef)({activeId:Ve,items:m,newIndex:$,containerId:u}),_r=m!==W.current.items,zt=t({active:P,containerId:u,isDragging:le,isSorting:he,id:o,index:y,items:m,newIndex:W.current.newIndex,previousItems:W.current.items,previousContainerId:W.current.containerId,transition:d,wasDragging:W.current.activeId!=null}),kn=H1({disabled:!zt,index:y,node:S,rect:k});return(0,se.useEffect)(()=>{he&&W.current.newIndex!==$&&(W.current.newIndex=$),u!==W.current.containerId&&(W.current.containerId=u),m!==W.current.items&&(W.current.items=m)},[he,$,u,m]),(0,se.useEffect)(()=>{if(Ve===W.current.activeId)return;if(Ve&&!W.current.activeId){W.current.activeId=Ve;return}let Cn=setTimeout(()=>{W.current.activeId=Ve},50);return()=>clearTimeout(Cn)},[Ve]),{active:P,activeIndex:f,attributes:_e,data:_,rect:k,index:y,newIndex:$,items:m,isOver:L,isSorting:he,isDragging:le,listeners:ua,node:S,overIndex:C,over:Kt,setNodeRef:xt,setActivatorNodeRef:je,setDroppableNodeRef:D,setDraggableNodeRef:Ce,transform:kn??ue,transition:Yt()};function Yt(){if(kn||_r&&W.current.newIndex===y)return $1;if(!(Zt&&!dr(U)||!d)&&(he||zt))return it.Transition.toString({...d,property:Vf})}}function K1(e,t){var a,n;return typeof e=="boolean"?{draggable:e,droppable:!1}:{draggable:(a=e?.draggable)!=null?a:t.draggable,droppable:(n=e?.droppable)!=null?n:t.droppable}}var zw=[F.Down,F.Right,F.Up,F.Left];var bn=["comandante","comandanteParceiro","mainDeck","sideboard","maybeboard"];function Ba(e){return e==="comandante"||e==="comandanteParceiro"}function qt(e){return new Set(["Plains","Island","Swamp","Mountain","Forest","Wastes"]).has(e.trim())}function Ue(e,t){return t==="pt"?e.pageNamePt??e.name:e.name}var mr=["Creature","Planeswalker","Instant","Sorcery","Artifact","Enchantment","Battle","Land","Other"],Z1=["W","U","B","R","G"],Y1={W:"White",U:"Blue",B:"Black",R:"Red",G:"Green"},Hf={Creature:"Criatura",Planeswalker:"Planeswalker",Instant:"M\xE1gica Instant\xE2nea",Sorcery:"Feiti\xE7o",Artifact:"Artefato",Enchantment:"Encantamento",Battle:"Batalha",Land:"Terreno",Other:"Outro"},xi={Creature:"Criaturas",Planeswalker:"Planeswalkers",Instant:"M\xE1gicas Instant\xE2neas",Sorcery:"Feiti\xE7os",Artifact:"Artefatos",Enchantment:"Encantamentos",Battle:"Batalhas",Land:"Terrenos",Other:"Outros"},ki={Colorless:"Incolor",White:"Branco",Blue:"Azul",Black:"Preto",Red:"Vermelho",Green:"Verde",Multicolor:"Multicolor"};function vn(e){if(!e)return"Other";for(let t of mr)if(e.includes(t))return t;return"Other"}function $f(e){if(!e||e.length===0)return"0-colorless";if(e.length>1)return"9-multi";let t=Z1.indexOf(e[0]);return`1-${t===-1?9:t}`}function Ci(e){return!e||e.length===0?"Colorless":e.length>1?"Multicolor":Y1[e[0]]??"Colorless"}function Kf(e){return vn(e.enrichment?.typeLine)}function da(e,t){return t==="color"?Ci(e.enrichment?.colorIdentity):t==="cmc"?e.enrichment?.cmc!==void 0?String(e.enrichment.cmc):"?":Kf(e)}function Wf(e){return e.enrichment?.cmc??0}function Q1(e,t){return $f(e.enrichment?.colorIdentity).localeCompare($f(t.enrichment?.colorIdentity))}function Zf(e,t,a){let n=a==="pt"?"pt-BR":void 0;return Ue(e,a).localeCompare(Ue(t,a),n)}function X1(e,t){return e.pageLowestPrice===void 0&&t.pageLowestPrice===void 0?0:e.pageLowestPrice===void 0?1:t.pageLowestPrice===void 0?-1:t.pageLowestPrice-e.pageLowestPrice}function J1(e,t){switch(e){case"name":return(a,n)=>Zf(a,n,t);case"color":return Q1;case"price":return X1;case"cmc":return(a,n)=>Wf(a)-Wf(n)}}function Nc(e,t,a,n,r){let l=d=>d.customOrder?.axis===t&&d.customOrder?.groupKey===a,o=e.filter(l).sort((d,m)=>d.customOrder.rank-m.customOrder.rank),i=J1(n,r),s=e.filter(d=>!l(d)).sort((d,m)=>i(d,m)||Zf(d,m,"en"));return[...o,...s]}function e_(e,t,a){let n=new Map;for(let l of e){let o=Kf(l),i=n.get(o)??[];i.push(l),n.set(o,i)}let r=[];for(let l of mr){let o=n.get(l);!o||o.length===0||r.push({type:l,cards:Nc(o,"type",l,t,a)})}return r}var t_=["Colorless","White","Blue","Black","Red","Green","Multicolor"];function a_(e,t,a){let n=new Map;for(let l of e){let o=Ci(l.enrichment?.colorIdentity),i=n.get(o)??[];i.push(l),n.set(o,i)}let r=[];for(let l of t_){let o=n.get(l);!o||o.length===0||r.push({type:l,cards:Nc(o,"color",l,t,a)})}return r}var wi="unknown";function n_(e,t,a){let n=new Map;for(let i of e){let s=i.enrichment?.cmc??wi,d=n.get(s)??[];d.push(i),n.set(s,d)}let r=[...n.keys()].filter(i=>typeof i=="number").sort((i,s)=>i-s),l=n.has(wi)?[...r,wi]:r,o=[];for(let i of l){let s=n.get(i);if(!s||s.length===0)continue;let d=i===wi?"?":String(i);o.push({type:d,cards:Nc(s,"cmc",d,t,a)})}return o}function El(e,t="type",a="cmc",n="en"){return t==="color"?a_(e,a,n):t==="cmc"?n_(e,a,n):e_(e,a,n)}function Rc(e){let t={comandante:[],comandanteParceiro:[],mainDeck:[],sideboard:[],maybeboard:[]};for(let a of e)t[a.zone].push(a);return t}var r_=new Set(bn);function l_(e){return typeof e=="string"&&r_.has(e)}function o_(e){let t=e.over?.id;return l_(t)?t:void 0}function Yf(e,t,a,n,r,l=!1){let o=e.active.id,i=o_(e);if(i)return{kind:"move",cardId:o,toZone:i};let s=e.over?.id;if(s===void 0)return{kind:"noop"};let d=t.find(c=>c.id===o),m=t.find(c=>c.id===s);if(!d||!m||d.id===m.id)return{kind:"noop"};if(d.zone!==m.zone){let c=i_(d,m,t,a,n,r,l);return{kind:"move",cardId:o,toZone:m.zone,...c&&{place:c}}}let u=da(d,a),f=da(m,a);if(u!==f)return{kind:"noop"};let h=t.filter(c=>c.zone===d.zone),v=El(h,a,n,r).find(c=>c.type===u);if(!v)return{kind:"noop"};let b=v.cards.map(c=>c.id),C=b.indexOf(d.id),p=b.indexOf(m.id);return C===-1||p===-1?{kind:"noop"}:{kind:"reorder",groupingAxis:a,groupKey:u,orderedCardIds:vi(b,C,p)}}function Qf(e,t,a,n=!1){if(!e||!t||e.id===t.id)return{kind:"none"};if(e.zone!==t.zone)return!Xf(t.zone)&&da(e,a)===da(t,a)?{kind:"move",toZone:t.zone,gap:{cardId:t.id,after:n}}:{kind:"move",toZone:t.zone};let r=da(t,a);return da(e,a)!==r?{kind:"blocked",zone:t.zone,groupKey:r}:{kind:"none"}}function Xf(e){return e==="comandante"||e==="comandanteParceiro"}function i_(e,t,a,n,r,l,o){if(Xf(t.zone))return;let i=da(t,n);if(da(e,n)!==i)return;let s=El(a.filter(u=>u.zone===t.zone),n,r,l).find(u=>u.type===i);if(!s)return;let d=s.cards.map(u=>u.id),m=d.indexOf(t.id);if(m!==-1)return d.splice(m+(o?1:0),0,e.id),{groupingAxis:n,groupKey:i,orderedCardIds:d}}function Pl(e,t,a){return!e||!t?!1:a?e.left+e.width/2>t.left+t.width/2:e.top+e.height/2>t.top+t.height/2}var s_=500,d_=new Set(["mainDeck","comandanteParceiro","sideboard"]);function Mc(e){return d_.has(e.zone)&&!qt(e.name)}function Jf(e,t=s_){let a=0,n=[];for(let l of e)if(Mc(l)){if(l.pageLowestPrice===void 0){n.push(l);continue}a+=l.pageLowestPrice*l.quantity}let r=a>t;return{cap:t,total:a,isOverCap:r,overAmount:r?a-t:0,isComplete:n.length===0,cardsMissingPrice:n}}var c_=new Set(["comandante","comandanteParceiro","mainDeck","sideboard"]);function eh(e){let t=0,a=[];for(let n of e)if(c_.has(n.zone)){if(n.pageLowestPrice===void 0){a.push(n);continue}t+=n.pageLowestPrice*n.quantity}return{total:t,isComplete:a.length===0,cardsMissingPrice:a}}var u_=new Set(["mainDeck","comandanteParceiro"]);function m_(e){return u_.has(e.zone)}function th(e,t=99){let a=0;for(let r of e)m_(r)&&(a+=r.quantity);let n=a>t;return{cap:t,total:a,isOverCap:n,overAmount:n?a-t:0}}var g_=new Set(["comandante","comandanteParceiro","mainDeck"]);function ah(e){let t=0;for(let a of e)g_.has(a.zone)&&(t+=a.quantity);return t}var nh={asOf:"2026-07-27",source:"https://www.duelcommander.org/banlist/",bannedAsCompanion:["Lutri, the Spellchaser"],bannedAsCommander:["Ajani, Nacatl Pariah // Ajani, Nacatl Avenger","Arahbo, Roar of the World","Derevi, Empyrial Tactician","Dihada, Binder of Wills","Edgar Markov","Edric, Spymaster of Trest","Eris, Roar of the Storm","Ezio Auditore da Firenze","Geist of Saint Traft","Hogaak, Arisen Necropolis","Inalla, Archmage Ritualist","Krark, the Thumbless","Lumra, Bellow of the Woods","Minsc & Boo, Timeless Heroes","Old Stickfingers","Oloro, Ageless Ascetic","Omnath, Locus of Creation","Prime Speaker Vannifar","Raffine, Scheming Seer","Rograkh, Son of Rohgahh","Shorikai, Genesis Engine","Spider-Man 2099","Tamiyo, Inquisitive Student","The Fantasticar","Urza, Lord High Artificer","Vial Smasher the Fierce","Yuriko, the Tiger's Shadow"],bannedInDeck:["Ancestral Recall","Ancient Tomb","Back to Basics","Balance","Bazaar of Baghdad","Black Lotus","Blood Moon","Capture of Jingzhou","Cavern of Souls","Channel","Chrome Mox","Comet, Stellar Pup","Dark Ritual","Deadly Rollick","Deflecting Swat","Dig Through Time","Emrakul, the Aeons Torn","Entomb","Fastbond","Field of the Dead","Fierce Guardianship","Flawless Maneuver","Food Chain","Force of Will","Gaea's Cradle","Genesis Storm","Gifts Ungiven","Grim Monolith","Hermit Druid","Humility","Imperial Seal","Invert Polarity","Jeweled Lotus","Karakas","Library of Alexandria","Lion's Eye Diamond","Lotus Petal","Maddening Hex","Mana Crypt","Mana Drain","Mana Vault","Mishra's Workshop","Mox Amber","Mox Diamond","Mox Emerald","Mox Jet","Mox Opal","Mox Pearl","Mox Ruby","Mox Sapphire","Mystical Tutor","Nadu, Winged Wisdom","Natural Order","Oath of Druids","Price of Progress","Protean Hulk","Ragavan, Nimble Pilferer","Rain of Filth","Reanimate","Scapeshift","Sensei's Divining Top","Serra's Sanctum","Sol Ring","Strip Mine","Temporal Manipulation","Thassa's Oracle","The One Ring","The Tabernacle at Pendrell Vale","Time Vault","Time Walk","Time Warp","Timetwister","Tinker","Tolarian Academy","Treasure Cruise","Underworld Breach","Uro, Titan of Nature's Wrath","Vampiric Tutor","Wasteland","White Plume Adventurer"],bannedForOffensiveContent:["Cleanse","Crusade","Imprison","Invoke Prejudice","Jihad","Pradesh Gypsies","Stone-Throwing Devils"]};var f_=new RegExp("[\u0300-\u036F]","g");function zc(e){let a=e.normalize("NFD").replace(f_,"").replace(/\s+/g," ").trim();return(a.split(/\s*\/\/\s*/)[0]??a).trim()}var gr=nh;function Tc(e){return new Set(e.map(t=>zc(t).toLowerCase()))}var h_=Tc(gr.bannedAsCompanion),y_=Tc(gr.bannedAsCommander),b_=Tc([...gr.bannedInDeck,...gr.bannedForOffensiveContent]),rh=gr.asOf,Qw=gr.source;function lh(e){let t=zc(e).toLowerCase();return h_.has(t)?"banned-as-companion":b_.has(t)?"banned-in-deck":y_.has(t)?"banned-as-commander":"unrestricted"}var v_=new Set(["comandante","comandanteParceiro"]),__=new Set(["legal","restricted"]);function w_(e,t){let a=e.enrichment,n=a.legalities?.[t];if(n===void 0)return t==="commander"&&!a.legalInCommander?"not-legal":void 0;if(!__.has(n))return n==="banned"?"banned":"not-legal"}function x_(e,t){let a=new Set,n=new Map,r=!1;for(let l of e){if(l.enrichmentStatus==="pending"||l.enrichmentStatus==="unavailable"){r=!0;continue}let o=l.enrichment?w_(l,t):void 0;o&&(a.add(l.id),n.set(l.id,o))}return{status:r?"unknown":"ok",illegalCardIds:a,reasons:n}}function k_(e){let t=new Set,a=new Map;for(let n of e){let r=lh(n.name),l=v_.has(n.zone),o;r==="banned-in-deck"?o="banned":r==="banned-as-companion"?o="banned-as-companion":r==="banned-as-commander"&&l&&(o="banned-as-commander"),o&&(t.add(n.id),a.set(n.id,o))}return{status:"ok",illegalCardIds:t,reasons:a}}function oh(e,t){switch(t.legality.kind){case"scryfall":return x_(e,t.legality.key);case"duel500-banlist":return k_(e);case"none":return{status:"unchecked",illegalCardIds:new Set,reasons:new Map}}}function ih(e,t){return{...t.budgetCap!==void 0?{budget:Jf(e,t.budgetCap)}:{value:eh(e)},...t.cardCountCap!==void 0?{cardCount:th(e,t.cardCountCap)}:{deckCards:ah(e)},legality:oh(e,t)}}var _h=E(q(),1);var yh=E(q(),1);var Nl=E(q(),1),l2=(0,Nl.createContext)(!0);var C_=new Set,S_=(0,Nl.createContext)(C_);function Si(e){return(0,Nl.useContext)(S_).has(e)}function pr(e){let t=e.pageImageUrl??e.enrichment?.imageUrl,a=!t&&(e.enrichmentStatus==="unavailable"||e.enrichmentStatus==="not-found");return{imageUrl:t,unresolved:a}}var hr=E(q(),1),fr=E(M(),1),R_="https://www.ligamagic.com.br/arquivos/img/mtg/symb",Uc=(0,hr.createContext)(R_);function _n({symbols:e,symbolGroups:t}){let a=(0,hr.useContext)(Uc),n=t??(e?[e]:[]);return n.length===0?null:(0,fr.jsx)("span",{className:"lmde-mana-cost",children:n.map((r,l)=>(0,fr.jsxs)(hr.Fragment,{children:[l>0&&(0,fr.jsx)("span",{className:"lmde-mana-cost__divider",children:"//"}),r.map((o,i)=>(0,fr.jsx)("img",{className:"lmde-mana-cost__icon",src:`${a}/${encodeURIComponent(o)}.svg`,alt:o},`${o}-${i}`))]},l))})}var Ac=E(q(),1),jc=E(M(),1);function M_(e){return e===void 0?"\u2014":`R$${e.toFixed(2).replace(".",",")}`}function Li({card:e,name:t,overBudget:a,className:n,as:r="span",title:l,onPriceChange:o}){let[i,s]=(0,Ac.useState)(!1),[d,m]=(0,Ac.useState)(""),u=e.pageLowestPrice===void 0,f=`${n}${u?" lmde-card__price--unknown":""}${a?" lmde-card__price--over-budget":""}`;function h(){o&&(m(e.pageLowestPrice!==void 0?String(e.pageLowestPrice):""),s(!0))}function v(){let p=Number.parseFloat(d.replace(",","."));!Number.isNaN(p)&&p>=0&&o?.(e.id,p),s(!1)}function b(p){p.key==="Enter"?v():p.key==="Escape"&&s(!1)}return i?(0,jc.jsx)("input",{type:"number",min:0,step:"0.01",className:"lmde-price-input",value:d,autoFocus:!0,onClick:p=>p.stopPropagation(),onPointerDown:p=>p.stopPropagation(),onChange:p=>m(p.target.value),onBlur:v,onKeyDown:b,"aria-label":`editar pre\xE7o de ${t}`}):(0,jc.jsx)(r,{className:f,title:l,onClick:p=>{p.stopPropagation(),h()},onPointerDown:p=>p.stopPropagation(),children:M_(e.pageLowestPrice)})}var yr=E(q(),1),Oc=E(M(),1),Di=1,Ei=99;function Pi({card:e,name:t,onQuantityChange:a}){let[n,r]=(0,yr.useState)(String(e.quantity));(0,yr.useEffect)(()=>r(String(e.quantity)),[e.quantity]);let l=(0,yr.useRef)(!1);function o(){if(l.current){l.current=!1,r(String(e.quantity));return}let s=Number.parseInt(n,10);if(Number.isNaN(s)){r(String(e.quantity));return}let d=Math.min(Ei,Math.max(Di,s));r(String(d)),d!==e.quantity&&a?.(e.id,d)}function i(s){s.stopPropagation()}return a?(0,Oc.jsx)("input",{type:"text",inputMode:"numeric",className:"lmde-qty",value:n,size:2,maxLength:2,title:`Quantidade entre ${Di} e ${Ei}`,"aria-label":`quantidade de ${t}`,onPointerDown:i,onClick:i,onChange:s=>r(s.target.value.replace(/\D/g,"")),onBlur:o,onKeyDown:s=>{s.stopPropagation(),s.key==="Enter"?s.currentTarget.blur():s.key==="Escape"&&(l.current=!0,s.currentTarget.blur())}}):(0,Oc.jsx)("span",{className:"lmde-qty lmde-qty--static","aria-label":`quantidade de ${t}`,children:e.quantity})}var Rt=E(q(),1);function uh(e){return`https://www.ligamagic.com.br/?view=cards/card&card=${encodeURIComponent(e.name).replace(/%20/g,"+")}`}function mh(e){return`https://scryfall.com/search?q=${encodeURIComponent(`!"${e.name}"`)}`}function z_(e){navigator.clipboard?.writeText(e)}function Bc(e){window.open(e,"_blank","noopener,noreferrer")}function gh(e,t){let{nameLanguage:a="en",onMove:n,onRemove:r,onQuantityChange:l,copyText:o=z_,openPage:i=Bc}=t,s=Ue(e,a);return{quantity:l!==void 0&&!Ba(e.zone)?[{label:"Aumentar quantidade",run:()=>l(e.id,e.quantity+1),disabled:e.quantity>=Ei},{label:"Diminuir quantidade",run:()=>l(e.id,e.quantity-1),disabled:e.quantity<=Di}]:[],move:bn.filter(m=>m!==e.zone).map(m=>({label:`Mover para ${Ye[m]}`,run:()=>n(e.id,m)})),links:[{label:"Copiar nome",run:()=>o(s)},{label:"Ver na LigaMagic",run:()=>i(uh(e))},{label:"Ver no Scryfall",run:()=>i(mh(e))}],remove:[{label:"Excluir",run:()=>r(e.id),danger:!0}]}}var Vt=E(M(),1),Ni=8;function Ri({name:e,className:t,onOpen:a}){return(0,Vt.jsx)("button",{type:"button",className:t,"aria-label":`A\xE7\xF5es para ${e}`,"aria-haspopup":"menu",title:"A\xE7\xF5es da carta",onPointerDown:n=>n.stopPropagation(),onClick:n=>{n.stopPropagation();let r=n.currentTarget.getBoundingClientRect();a(r.left,r.bottom+4)},children:"\u22EE"})}var T_="button, input, select, textarea, a, label";function Mi(e){let t=e.target;if(!(t instanceof Element))return!1;let a=t.closest(T_);return a===null||!e.currentTarget.contains(a)}function zi(e){if(e.clientX!==0||e.clientY!==0)return{x:e.clientX,y:e.clientY};let t=e.currentTarget.getBoundingClientRect();return{x:t.left+16,y:t.top+t.height/2}}function ph({card:e,x:t,y:a,nameLanguage:n="en",onMove:r,onRemove:l,onQuantityChange:o,copyText:i,openPage:s,onClose:d}){let m=(0,Rt.useRef)(null),[u,f]=(0,Rt.useState)({left:t,top:a});(0,Rt.useLayoutEffect)(()=>{let c=m.current;if(!c)return;let g=c.getBoundingClientRect(),y=window.innerWidth-g.width-Ni,_=window.innerHeight-g.height-Ni;f({left:Math.max(Ni,Math.min(t,y)),top:Math.max(Ni,Math.min(a,_))})},[t,a]),(0,Rt.useEffect)(()=>{m.current?.querySelector("[role='menuitem']:not(:disabled)")?.focus()},[]),(0,Rt.useEffect)(()=>{function c(g){let y=m.current;y&&g.composedPath().includes(y)||d()}return window.addEventListener("pointerdown",c,!0),window.addEventListener("scroll",d,!0),window.addEventListener("resize",d),window.addEventListener("blur",d),()=>{window.removeEventListener("pointerdown",c,!0),window.removeEventListener("scroll",d,!0),window.removeEventListener("resize",d),window.removeEventListener("blur",d)}},[d]);function h(c){let g=Array.from(m.current?.querySelectorAll("[role='menuitem']:not(:disabled)")??[]),y=g.indexOf(c.target);c.key==="Escape"||c.key==="Tab"?(c.preventDefault(),d()):c.key==="ArrowDown"?(c.preventDefault(),g[(y+1)%g.length]?.focus()):c.key==="ArrowUp"?(c.preventDefault(),g[(y-1+g.length)%g.length]?.focus()):c.key==="Home"?(c.preventDefault(),g[0]?.focus()):c.key==="End"&&(c.preventDefault(),g[g.length-1]?.focus())}let v=Ue(e,n),b=gh(e,{nameLanguage:n,onMove:r,onRemove:l,onQuantityChange:o,copyText:i,openPage:s}),C=[b.quantity,b.move,b.links,b.remove].filter(c=>c.length>0);function p(c){c.run(),d()}return(0,Vt.jsxs)("div",{ref:m,className:"lmde-context-menu",role:"menu","aria-label":`A\xE7\xF5es para ${v}`,style:{left:u.left,top:u.top},onKeyDown:h,onContextMenu:c=>c.preventDefault(),children:[(0,Vt.jsx)("div",{className:"lmde-context-menu__title","aria-hidden":"true",children:v}),C.map((c,g)=>(0,Vt.jsxs)(Rt.Fragment,{children:[g>0&&(0,Vt.jsx)(A_,{}),c.map(y=>(0,Vt.jsx)(U_,{danger:y.danger,disabled:y.disabled,onClick:()=>p(y),children:y.label},y.label))]},g))]})}function U_({children:e,onClick:t,disabled:a,danger:n}){return(0,Vt.jsx)("button",{type:"button",role:"menuitem",className:`lmde-context-menu__item${n?" lmde-context-menu__item--danger":""}`,disabled:a,onClick:t,children:e})}function A_(){return(0,Vt.jsx)("div",{className:"lmde-context-menu__separator",role:"separator"})}var de=E(M(),1),fh="O LigaMagic n\xE3o reconheceu esta linha";function hh({card:e,illegal:t,overBudget:a,nameLanguage:n="en",onQuantityChange:r,onRemove:l,onPriceChange:o,onOpenMenu:i}){let s=Ue(e,n),d=qt(e.name),m=Si(e.id);return(0,de.jsxs)(de.Fragment,{children:[(0,de.jsx)(Pi,{card:e,name:s,onQuantityChange:Ba(e.zone)?void 0:r}),t&&(0,de.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),m&&(0,de.jsx)("span",{className:"lmde-card__flag",role:"img",title:fh,"aria-label":fh,children:"!"}),(0,de.jsx)("span",{className:"lmde-card__name",title:s,children:s}),e.enrichment?.faceManaCosts?(0,de.jsx)(_n,{symbolGroups:e.enrichment.faceManaCosts}):(0,de.jsx)(_n,{symbols:e.pageManaCostSymbols??e.enrichment?.manaCost}),!d&&(0,de.jsx)(Li,{card:e,name:s,overBudget:a,className:"lmde-card__price",title:a?"Conta para o deck estar acima do limite de or\xE7amento":void 0,onPriceChange:o}),i&&(0,de.jsx)(Ri,{name:s,className:"lmde-card__menu",onOpen:i})]})}function j_({card:e,x:t,y:a,nameLanguage:n="en"}){let{imageUrl:r,unresolved:l}=pr(e),o=Ue(e,n);return(0,de.jsx)("div",{className:"lmde-hover-preview",style:{left:t,top:a},children:r?(0,de.jsx)("img",{src:r,alt:o,className:"lmde-tile__img"}):(0,de.jsx)("div",{className:`lmde-tile__placeholder${l?" lmde-tile__placeholder--unresolved":""}`,children:o})})}function Ti({card:e,illegal:t,overBudget:a,nameLanguage:n="en",onQuantityChange:r,onRemove:l,onPriceChange:o,className:i,onContextMenu:s,onTap:d,onHover:m,dragOverlay:u}){let[f,h]=(0,yh.useState)(null);if(u)return(0,de.jsx)("div",{className:`lmde-card${i?` ${i}`:""}`,children:(0,de.jsx)(hh,{card:e,illegal:t,overBudget:a,nameLanguage:n})});let{attributes:v,listeners:b,setNodeRef:C,isDragging:p,transform:c,transition:g}=_i({id:e.id,data:{card:e}}),y={transform:it.Transform.toString(c),transition:g};return(0,de.jsxs)("div",{ref:C,"data-card-id":e.id,className:`lmde-card${p?" lmde-card--dragging":""}${i?` ${i}`:""}`,style:y,...b,...v,onClick:d?_=>Mi(_)&&d(e):void 0,onContextMenu:s?_=>{_.preventDefault();let{x,y:k}=zi(_);s(e,x,k)}:void 0,onPointerEnter:_=>m?m(e):h({x:_.clientX,y:_.clientY}),onPointerMove:m?void 0:_=>h({x:_.clientX,y:_.clientY}),onPointerLeave:m?void 0:()=>h(null),children:[(0,de.jsx)(hh,{card:e,illegal:t,overBudget:a,nameLanguage:n,onQuantityChange:r,onRemove:l,onPriceChange:o,onOpenMenu:s?(_,x)=>s(e,_,x):void 0}),f&&!p&&(0,de.jsx)(j_,{card:e,x:f.x,y:f.y,nameLanguage:n})]})}var ge=E(M(),1),bh="O LigaMagic n\xE3o reconheceu esta linha";function vh({card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r="en",onQuantityChange:l,onRemove:o,onPriceChange:i,onOpenMenu:s}){let{imageUrl:d,unresolved:m}=pr(e),u=Ue(e,r),f=qt(e.name),h=Si(e.id);return(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{className:"lmde-tile__art",children:[d?(0,ge.jsx)("img",{src:d,alt:u,className:"lmde-tile__img"}):(0,ge.jsx)("div",{className:`lmde-tile__placeholder${m?" lmde-tile__placeholder--unresolved":""}`,children:u}),t==="compact"&&e.quantity>1&&(0,ge.jsxs)("span",{className:"lmde-tile__qty-badge","aria-label":`${e.quantity} c\xF3pias`,children:[e.quantity,"x"]}),a&&(0,ge.jsx)("span",{className:"lmde-card__badge lmde-card__badge--illegal",title:"Ilegal neste formato"}),h&&(0,ge.jsx)("span",{className:"lmde-card__flag",role:"img",title:bh,"aria-label":bh,children:"!"}),s&&(0,ge.jsx)(Ri,{name:u,className:"lmde-tile__menu",onOpen:s})]}),t==="stack"&&(0,ge.jsx)("span",{className:`lmde-tile__qty-badge lmde-tile__qty-badge--side${e.quantity===1?" lmde-tile__qty-badge--single":""}`,"aria-label":`${e.quantity} ${e.quantity===1?"c\xF3pia":"c\xF3pias"}`,children:e.quantity}),t==="full"&&(0,ge.jsxs)("div",{className:"lmde-tile__footer",children:[(0,ge.jsx)(Pi,{card:e,name:u,onQuantityChange:Ba(e.zone)?void 0:l}),!f&&(0,ge.jsx)(Li,{card:e,name:u,overBudget:n,className:"lmde-tile__price",as:"div",onPriceChange:i})]})]})}function Ui({card:e,variant:t="full",illegal:a,overBudget:n,nameLanguage:r="en",onQuantityChange:l,onRemove:o,onPriceChange:i,className:s,onContextMenu:d,onTap:m,dragOverlay:u,onHover:f,pinned:h,onPin:v}){let b=`${t!=="full"?` lmde-tile--${t}`:""}${a&&t!=="full"?" lmde-tile--illegal":""}`;if(u)return(0,ge.jsx)("div",{className:`lmde-tile${b}${s?` ${s}`:""}`,children:(0,ge.jsx)(vh,{card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r})});let{attributes:C,listeners:p,setNodeRef:c,isDragging:g,transform:y,transition:_}=_i({id:e.id,data:{card:e}}),x={transform:it.Transform.toString(y),transition:_};return(0,ge.jsx)("div",{ref:c,"data-card-id":e.id,className:`lmde-tile${b}${h?" lmde-tile--pinned":""}${g?" lmde-tile--dragging":""}${s?` ${s}`:""}`,style:x,onPointerEnter:f?()=>f(e):void 0,...p,...C,onClick:m||v?k=>{Mi(k)&&(m?.(e),v?.(e))}:void 0,onContextMenu:d?k=>{k.preventDefault();let{x:S,y:L}=zi(k);d(e,S,L)}:void 0,children:(0,ge.jsx)(vh,{card:e,variant:t,illegal:a,overBudget:n,nameLanguage:r,onQuantityChange:l,onRemove:o,onPriceChange:i,onOpenMenu:d?(k,S)=>d(e,k,S):void 0})})}var B=E(M(),1);function O_(e,t){return e==="type"?xi[t]??t:e==="color"?ki[t]??t:t}function B_({collapsed:e}){return(0,B.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 10 10","aria-hidden":"true",className:`lmde-zone__chevron-icon${e?" lmde-zone__chevron-icon--collapsed":""}`,children:(0,B.jsx)("path",{d:"M1 3 L5 7 L9 3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function Gc(e){return e==="visual"||e==="compact"}function Fc(e){return e==="stacks"?"stack":e==="compact"?"compact":"full"}var G_=()=>null,F_={list:Bf,visual:Dl,stacks:G_,compact:Dl},q_={list:"lmde-group__cards",visual:"lmde-tile-grid",stacks:"lmde-stack",compact:"lmde-tile-grid lmde-tile-grid--compact"},V_={list:"lmde-zone__dropzone--columns",visual:"lmde-zone__dropzone--visual",stacks:"lmde-zone__dropzone--stacks",compact:"lmde-zone__dropzone--visual"},Ye={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro",mainDeck:"Main Deck",sideboard:"Sideboard",maybeboard:"Maybeboard"};function wh({label:e,cards:t,blocked:a,gap:n,...r}){let l=r.viewMode!=="list",o=r.viewMode==="stacks";return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)("div",{className:"lmde-group__label",children:[e,(0,B.jsxs)("span",{className:"lmde-group__count",children:["(",t.reduce((i,s)=>i+s.quantity,0),")"]}),a&&(0,B.jsx)("span",{className:"lmde-group__hint",role:"status",children:"n\xE3o muda de grupo"})]}),(0,B.jsx)(qf,{items:t.map(i=>i.id),strategy:F_[r.viewMode],children:(0,B.jsx)("div",{className:q_[r.viewMode],children:t.map(i=>{let s={card:i,illegal:r.illegalCardIds?.has(i.id),overBudget:!!r.isDeckOverBudget&&Mc(i),nameLanguage:r.nameLanguage,onQuantityChange:r.onQuantityChange,onRemove:r.onRemoveCard,onPriceChange:r.onPriceChange,onContextMenu:r.onCardContextMenu,onTap:r.onCardTap,onHover:r.onCardHover},d=n?.cardId===i.id?`lmde-insert-mark lmde-insert-mark--${n.after?"after":"before"}`:void 0;return l?(0,B.jsx)(Ui,{...s,variant:Fc(r.viewMode),pinned:o&&r.pinnedCardId===i.id,onPin:o?r.onCardPin:void 0,className:d},i.id):(0,B.jsx)(Ti,{...s,className:d},i.id)})})})]})}function $_({group:e,feedback:t,...a}){let{setNodeRef:n,isOver:r}=Ll({id:e.zone}),l=r||t.kind==="move"&&t.toZone===e.zone;return(0,B.jsxs)("div",{ref:n,className:`lmde-group lmde-group--lead${l?" lmde-group--active":""}`,"data-zone":e.zone,children:[(0,B.jsx)(wh,{...a,label:Ye[e.zone],cards:e.cards}),e.cards.length===0&&(0,B.jsxs)("p",{className:"lmde-group__empty",children:['Arraste uma carta para c\xE1 ou use "Mover para ',Ye[e.zone],'".']}),e.error&&(0,B.jsx)("div",{className:"lmde-zone__error",children:e.error})]})}function xh({zone:e,cards:t,error:a,illegalCardIds:n,isDeckOverBudget:r,viewMode:l="list",groupingAxis:o="type",sortAxis:i="cmc",nameLanguage:s="en",sortNameLanguage:d="en",onQuantityChange:m,onRemoveCard:u,onPriceChange:f,onCardContextMenu:h,onCardTap:v,onCardHover:b,pinnedCardId:C,onCardPin:p,leadGroups:c=[],collapsed:g=!1,onToggleCollapse:y}){let{setNodeRef:_,isOver:x}=Ll({id:e}),{active:k,over:S}=yn(),L=Gc(l),[,D]=(0,_h.useState)(!1),P=Q=>D(Pl(Q.active.rect.current.translated,Q.over?.rect,L));Lc({onDragMove:P,onDragOver:P});let U=Qf(k?.data.current?.card,S?.data.current?.card,o,Pl(k?.rect?.current?.translated,S?.rect,L)),A=U.kind==="move"&&U.toZone===e?U.gap:void 0,_e=x||U.kind==="move"&&U.toZone===e,Ce=El(t,o,i,d),ua=t.reduce((Q,xt)=>Q+xt.quantity,0),le={illegalCardIds:n,isDeckOverBudget:r,viewMode:l,nameLanguage:s,onQuantityChange:m,onRemoveCard:u,onPriceChange:f,onCardContextMenu:h,onCardTap:v,onCardHover:b,pinnedCardId:C,onCardPin:p},Kt=c.filter(Q=>Q.cards.length>0||Q.showWhenEmpty),je=(0,B.jsxs)("span",{className:"lmde-zone__title",children:[Ye[e],(0,B.jsxs)("span",{className:"lmde-zone__count",children:["(",ua,")"]})]});return(0,B.jsxs)("section",{ref:g?_:void 0,className:`lmde-zone${g?" lmde-zone--collapsed":""}${g&&_e?" lmde-zone--drop-active":""}`,"data-zone":e,children:[y?(0,B.jsxs)("button",{type:"button",className:"lmde-zone__header lmde-zone__header--toggle","aria-expanded":!g,"aria-label":g?`expandir ${Ye[e]}`:`recolher ${Ye[e]}`,title:g?`Expandir ${Ye[e]}`:`Recolher ${Ye[e]}`,onClick:y,children:[je,(0,B.jsx)("span",{className:"lmde-zone__toggle","aria-hidden":"true",children:(0,B.jsx)("span",{className:"lmde-zone__chevron",children:(0,B.jsx)(B_,{collapsed:g})})})]}):(0,B.jsx)("div",{className:"lmde-zone__header",children:je}),a&&(0,B.jsx)("div",{className:"lmde-zone__error",children:a}),!g&&(0,B.jsxs)("div",{ref:_,className:`lmde-zone__dropzone${_e?" lmde-zone__dropzone--active":""} ${V_[l]}`,children:[Ce.length===0&&Kt.length===0&&(0,B.jsxs)("p",{className:"lmde-zone__empty",children:["Nenhuma carta nesta zona.",(0,B.jsx)("span",{className:"lmde-zone__empty-hint",children:"Arraste cartas para c\xE1 ou adicione pela busca."})]}),Kt.map(Q=>(0,B.jsx)($_,{group:Q,feedback:U,...le},Q.zone)),Ce.map(Q=>{let xt=U.kind==="blocked"&&U.zone===e&&U.groupKey===Q.type;return(0,B.jsx)("div",{className:`lmde-group${xt?" lmde-group--blocked":""}`,children:(0,B.jsx)(wh,{...le,label:O_(o,Q.type),cards:Q.cards,blocked:xt,gap:A&&Q.cards.some(he=>he.id===A.cardId)?A:void 0})},Q.type)})]})]})}var Ml=E(q(),1);var Rl=7,Ga={name:"",colors:[],cmc:[],types:[],priceMin:"",priceMax:""};function Ai(e){let t=e.replace(/R\$/i,"").trim().replace(",",".");if(!t)return;let a=Number(t);return Number.isFinite(a)&&a>=0?a:void 0}function W_(e,t){let a=t.trim().toLowerCase();return a?e.name.toLowerCase().includes(a)||(e.pageNamePt?.toLowerCase().includes(a)??!1):!0}function qc(e){return[e.name.trim()!=="",e.colors.length>0,e.cmc.length>0,e.types.length>0,Ai(e.priceMin)!==void 0||Ai(e.priceMax)!==void 0].filter(Boolean).length}function ji(e){return qc(e)>0}function H_(e,t){if(t.length===0)return!0;let a=e.enrichment?.colorIdentity;return a?a.length===0?t.includes("C"):a.some(n=>t.includes(n)):!1}function K_(e,t){if(t.length===0)return!0;let a=e.enrichment?.cmc;if(a===void 0)return!1;let n=Math.min(Math.floor(a),Rl);return t.includes(n)}function Z_(e,t){if(t.length===0)return!0;let a=e.enrichment?.typeLine;return a?t.some(n=>n==="Other"?vn(a)==="Other":a.includes(n)):!1}function Y_(e,t,a){let n=Ai(t),r=Ai(a);if(n===void 0&&r===void 0)return!0;let l=e.pageLowestPrice;return l===void 0?!1:(n===void 0||l>=n)&&(r===void 0||l<=r)}function Oi(e,t){return W_(e,t.name)&&H_(e,t.colors)&&K_(e,t.cmc)&&Z_(e,t.types)&&Y_(e,t.priceMin,t.priceMax)}var br=E(M(),1);function kh({card:e,nameLanguage:t="en"}){if(!e)return(0,br.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta",children:(0,br.jsx)("div",{className:"lmde-preview__placeholder",children:"Passe o mouse sobre uma carta para v\xEA-la aqui."})});let{imageUrl:a,unresolved:n}=pr(e),r=Ue(e,t);return(0,br.jsx)("figure",{className:"lmde-preview","aria-label":"Pr\xE9-visualiza\xE7\xE3o da carta","data-card-id":e.id,children:a?(0,br.jsx)("img",{src:a,alt:r,className:"lmde-preview__img"}):(0,br.jsx)("div",{className:`lmde-preview__placeholder${n?" lmde-preview__placeholder--unresolved":""}`,children:r})})}var Q_={Colorless:"var(--lmde-mana-c)",White:"var(--lmde-mana-w)",Blue:"var(--lmde-mana-u)",Black:"var(--lmde-mana-b)",Red:"var(--lmde-mana-r)",Green:"var(--lmde-mana-g)",Multicolor:"var(--lmde-mana-gold)"},X_="var(--lmde-line)";function Ch(e){return Q_[e]??X_}function Vc(e){return e.filter(t=>t.zone==="mainDeck")}function Sh(e){let t=new Map;for(let a of Vc(e)){let n=a.enrichment?.cmc;n!==void 0&&vn(a.enrichment?.typeLine)!=="Land"&&t.set(n,(t.get(n)??0)+a.quantity)}return[...t.entries()].sort(([a],[n])=>a-n).map(([a,n])=>({label:String(a),count:n}))}var Bi="Land",J_="Terrenos";function Ih(e){let t=new Map;for(let n of Vc(e)){if(!n.enrichment)continue;let r=vn(n.enrichment.typeLine)==="Land"?Bi:Ci(n.enrichment.colorIdentity);t.set(r,(t.get(r)??0)+n.quantity)}return["Colorless","White","Blue","Black","Red","Green","Multicolor",Bi].filter(n=>t.has(n)).map(n=>({label:n===Bi?J_:ki[n]??n,count:t.get(n),color:n===Bi?"var(--lmde-mana-land)":Ch(n)}))}function Lh(e){let t=new Map;for(let a of Vc(e)){if(!a.enrichment)continue;let n=vn(a.enrichment.typeLine);t.set(n,(t.get(n)??0)+a.quantity)}return mr.filter(a=>t.has(a)).map(a=>({label:Hf[a],count:t.get(a)}))}var Mt=E(M(),1);function Gi({title:e,buckets:t}){let a=Math.max(1,...t.map(n=>n.count));return(0,Mt.jsxs)("div",{className:"lmde-chart",children:[(0,Mt.jsx)("div",{className:"lmde-chart__title",children:e}),t.length===0?(0,Mt.jsx)("p",{className:"lmde-chart__empty",children:"Ainda sem cartas no Main Deck"}):(0,Mt.jsx)("div",{className:"lmde-chart__rows",role:"table","aria-label":e,children:t.map(n=>(0,Mt.jsxs)("div",{className:"lmde-chart__row",role:"row",children:[(0,Mt.jsx)("span",{className:"lmde-chart__label",role:"cell",children:n.label}),(0,Mt.jsx)("div",{className:"lmde-chart__track",role:"cell",children:(0,Mt.jsx)("div",{className:"lmde-chart__bar",style:{width:`${n.count/a*100}%`,backgroundColor:n.color}})}),(0,Mt.jsx)("span",{className:"lmde-chart__count",role:"cell",children:n.count})]},n.label))})]})}var vr=E(M(),1);function Dh({cards:e}){return(0,vr.jsxs)("section",{className:"lmde-charts","aria-label":"Gr\xE1ficos do Main Deck",children:[(0,vr.jsx)(Gi,{title:"Curva de Mana",buckets:Sh(e)}),(0,vr.jsx)(Gi,{title:"Cor",buckets:Ih(e)}),(0,vr.jsx)(Gi,{title:"Tipo",buckets:Lh(e)})]})}var Fa=E(M(),1);function Eh({cards:e,zoneError:t,illegalCardIds:a,isDeckOverBudget:n,viewMode:r,groupingAxis:l,sortAxis:o,sortNameLanguage:i,nameLanguage:s,filter:d=Ga,collapsedZones:m,onToggleCollapse:u,hasCommander:f=!1,onQuantityChange:h,onRemoveCard:v,onPriceChange:b,onCardContextMenu:C,onCardTap:p}){let[c,g]=(0,Ml.useState)(),[y,_]=(0,Ml.useState)();(0,Ml.useEffect)(()=>{if(y===void 0)return;let P=A=>{A.composedPath().some(Ce=>Ce instanceof Element&&(Ce.classList.contains("lmde-tile--pinned")||Ce.getAttribute("role")==="menu"))||_(void 0)},U=A=>{A.key==="Escape"&&_(void 0)};return document.addEventListener("pointerdown",P,!0),document.addEventListener("keydown",U),()=>{document.removeEventListener("pointerdown",P,!0),document.removeEventListener("keydown",U)}},[y]);let x=Rc(e),k=Rc(e.filter(P=>Oi(P,d))),S=e.find(P=>P.id===c)??x.comandante[0]??x.comandanteParceiro[0]??x.mainDeck[0],L=P=>t?.zone===P?t.message:void 0;function D(P,U){return(0,Fa.jsx)(xh,{zone:P,cards:k[P],error:L(P),illegalCardIds:a,isDeckOverBudget:n,viewMode:r,groupingAxis:l,sortAxis:o,sortNameLanguage:i,nameLanguage:s,onQuantityChange:h,onRemoveCard:v,onPriceChange:b,onCardContextMenu:C,onCardTap:p,onCardHover:A=>g(A.id),pinnedCardId:r==="stacks"?y:void 0,onCardPin:A=>{_(A.id),g(A.id)},collapsed:m.has(P),onToggleCollapse:()=>u(P),...U})}return(0,Fa.jsxs)("div",{className:"lmde-tab__main-row",children:[(0,Fa.jsxs)("aside",{className:"lmde-tab__side",children:[(0,Fa.jsx)(kh,{card:S,nameLanguage:s}),(0,Fa.jsx)(Dh,{cards:e})]}),(0,Fa.jsxs)("div",{className:"lmde-tab__deck-list",children:[D("mainDeck",{leadGroups:[{zone:"comandante",cards:k.comandante,error:L("comandante"),showWhenEmpty:f&&!ji(d)},{zone:"comandanteParceiro",cards:k.comandanteParceiro,error:L("comandanteParceiro")}]}),D("sideboard",{}),D("maybeboard",{})]})]})}var Mh=E(q(),1);var Ph=E(q(),1);var $t=E(q(),1);function qa(e){let[t,a]=(0,$t.useState)(!1),n=(0,$t.useRef)(null),r=(0,$t.useRef)(null),l=(0,$t.useId)(),o=(0,$t.useRef)(e);o.current=e,(0,$t.useEffect)(()=>{if(!t)return;o.current?.();function s(d){let m=n.current;m&&d.composedPath().includes(m)||a(!1)}return window.addEventListener("pointerdown",s,!0),()=>window.removeEventListener("pointerdown",s,!0)},[t]);function i(s){s.key==="Escape"&&(s.preventDefault(),a(!1),r.current?.focus())}return{open:t,setOpen:a,rootRef:n,buttonRef:r,panelId:l,onKeyDown:i}}var G=E(M(),1),e4=[{color:"W",label:"Branco"},{color:"U",label:"Azul"},{color:"B",label:"Preto"},{color:"R",label:"Vermelho"},{color:"G",label:"Verde"},{color:"C",label:"Incolor"}],t4=Array.from({length:Rl+1},(e,t)=>t);function a4(){return(0,G.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:(0,G.jsx)("path",{d:"M1 2h12L8.5 7.5V12l-3 1.2V7.5z",fill:"currentColor"})})}function $c(e,t){return e.includes(t)?e.filter(a=>a!==t):[...e,t]}function Nh({filter:e,onFilterChange:t}){let a=(0,Ph.useRef)(null),{open:n,setOpen:r,rootRef:l,buttonRef:o,panelId:i,onKeyDown:s}=qa(()=>a.current?.focus()),d=qc(e),m=u=>t({...e,...u});return(0,G.jsxs)("div",{className:"lmde-filter",ref:l,onKeyDown:n?s:void 0,children:[(0,G.jsxs)("button",{ref:o,type:"button",className:`lmde-filter__button${d>0?" lmde-filter__button--active":""}`,"aria-expanded":n,"aria-controls":n?i:void 0,"aria-label":d>0?`Filtros (${d} em uso)`:"Filtros",onClick:()=>r(u=>!u),children:[(0,G.jsx)(a4,{}),"Filtros",d>0&&(0,G.jsx)("span",{className:"lmde-filter__count","aria-hidden":"true",children:d})]}),n&&(0,G.jsxs)("div",{className:"lmde-filter__panel",id:i,role:"dialog","aria-label":"Filtrar cartas do deck",children:[(0,G.jsxs)("label",{className:"lmde-filter__section",children:[(0,G.jsx)("span",{className:"lmde-filter__heading",children:"Nome"}),(0,G.jsx)("input",{ref:a,type:"search",className:"lmde-filter__text",placeholder:"Parte do nome, em ingl\xEAs ou portugu\xEAs","aria-label":"Filtrar cartas do deck por nome",value:e.name,onChange:u=>m({name:u.target.value})})]}),(0,G.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,G.jsx)("legend",{className:"lmde-filter__heading",children:"Cor"}),(0,G.jsx)("div",{className:"lmde-filter__chips",children:e4.map(({color:u,label:f})=>(0,G.jsx)("button",{type:"button",className:"lmde-filter__chip lmde-filter__chip--mana","aria-pressed":e.colors.includes(u),"aria-label":f,title:f,onClick:()=>m({colors:$c(e.colors,u)}),children:(0,G.jsx)(_n,{symbols:[u]})},u))})]}),(0,G.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,G.jsx)("legend",{className:"lmde-filter__heading",children:"Custo de mana"}),(0,G.jsx)("div",{className:"lmde-filter__chips",children:t4.map(u=>(0,G.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.cmc.includes(u),"aria-label":u===Rl?`Custo ${u} ou mais`:`Custo ${u}`,onClick:()=>m({cmc:$c(e.cmc,u)}),children:u===Rl?`${u}+`:u},u))})]}),(0,G.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,G.jsx)("legend",{className:"lmde-filter__heading",children:"Tipo"}),(0,G.jsx)("div",{className:"lmde-filter__chips",children:mr.map(u=>(0,G.jsx)("button",{type:"button",className:"lmde-filter__chip","aria-pressed":e.types.includes(u),onClick:()=>m({types:$c(e.types,u)}),children:xi[u]},u))})]}),(0,G.jsxs)("fieldset",{className:"lmde-filter__section",children:[(0,G.jsx)("legend",{className:"lmde-filter__heading",children:"Valor (R$)"}),(0,G.jsxs)("div",{className:"lmde-filter__range",children:[(0,G.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xEDn.","aria-label":"Valor m\xEDnimo, em reais",value:e.priceMin,onChange:u=>m({priceMin:u.target.value})}),(0,G.jsx)("span",{"aria-hidden":"true",children:"at\xE9"}),(0,G.jsx)("input",{type:"text",inputMode:"decimal",className:"lmde-filter__text",placeholder:"m\xE1x.","aria-label":"Valor m\xE1ximo, em reais",value:e.priceMax,onChange:u=>m({priceMax:u.target.value})})]})]}),(0,G.jsx)("div",{className:"lmde-filter__footer",children:(0,G.jsx)("button",{type:"button",className:"lmde-filter__clear",disabled:d===0,onClick:()=>t(Ga),children:"Limpar filtros"})})]})]})}var zl=E(q(),1);var ce=E(M(),1);function Rh(e,t,a,{horizontal:n}){let r=n?["ArrowRight","ArrowDown"]:["ArrowDown"],l=n?["ArrowLeft","ArrowUp"]:["ArrowUp"];if(r.includes(e))return(t+1)%a;if(l.includes(e))return(t-1+a)%a;if(e==="Home")return 0;if(e==="End")return a-1}function Wc(e){let t=(0,zl.useRef)([]);function a(n,r){let l=Rh(n.key,r,e.choices.length,{horizontal:!0});l!==void 0&&(n.preventDefault(),e.onChange(e.choices[l].value),t.current[l]?.focus())}return(0,ce.jsx)("div",{role:"radiogroup","aria-label":e.label,className:`lmde-segmented${e.className?` ${e.className}`:""}`,children:e.choices.map((n,r)=>{let l=n.value===e.value;return(0,ce.jsxs)("button",{ref:o=>{t.current[r]=o,l&&e.checkedRef&&(e.checkedRef.current=o)},type:"button",role:"radio","aria-checked":l,"aria-label":e.showText?void 0:n.label,title:e.showText?void 0:n.label,tabIndex:e.ghost?-1:l?0:-1,disabled:e.ghost,className:"lmde-segmented__option",onClick:()=>e.onChange(n.value),onKeyDown:o=>a(o,r),children:[n.icon,e.showText&&(0,ce.jsx)("span",{className:"lmde-segmented__text",children:n.label})]},n.value)})})}function Fi(e){let t=(0,zl.useId)();function a(n){let r=[...n.currentTarget.querySelectorAll('[role="option"]')??[]],l=r.indexOf(n.target);if(l<0)return;let o=Rh(n.key,l,r.length,{horizontal:!1});o!==void 0&&(n.preventDefault(),r[o]?.focus())}return(0,ce.jsxs)(ce.Fragment,{children:[e.note&&(0,ce.jsx)("p",{id:t,className:"lmde-choice__note",children:e.note}),(0,ce.jsx)("div",{ref:e.listRef,role:"listbox","aria-label":e.label,"aria-describedby":e.note?t:void 0,className:"lmde-choice__list",onKeyDown:a,children:e.choices.map(n=>{let r=n.value===e.value;return(0,ce.jsxs)("button",{type:"button",role:"option","aria-selected":r,tabIndex:r?0:-1,className:"lmde-choice__option",onClick:()=>e.onPick(n.value),children:[(0,ce.jsx)("span",{className:"lmde-choice__check","aria-hidden":"true",children:r?"\u2713":""}),n.icon,n.label]},n.value)})})]})}function n4(e){e?.querySelector('[role="option"][aria-selected="true"]')?.focus()}function r4(){return(0,ce.jsx)("svg",{className:"lmde-choice__chevron",width:"10",height:"10",viewBox:"0 0 10 10","aria-hidden":"true",children:(0,ce.jsx)("path",{d:"M2 3.5l3 3 3-3",stroke:"currentColor",strokeWidth:"1.5",fill:"none",strokeLinecap:"round",strokeLinejoin:"round"})})}function Hc(e){let t=(0,zl.useRef)(null),{open:a,setOpen:n,rootRef:r,buttonRef:l,panelId:o,onKeyDown:i}=qa(()=>n4(t.current)),s=e.valueText??e.choices.find(d=>d.value===e.value)?.label??"";return(0,ce.jsxs)("div",{className:`lmde-filter lmde-choice${e.className?` ${e.className}`:""}`,ref:r,onKeyDown:a?i:void 0,onBlur:d=>{a&&!d.currentTarget.contains(d.relatedTarget)&&n(!1)},children:[(0,ce.jsxs)("button",{ref:l,type:"button",className:"lmde-filter__button lmde-choice__button","aria-haspopup":"listbox","aria-expanded":e.ghost?void 0:a,"aria-controls":a?o:void 0,tabIndex:e.ghost?-1:void 0,disabled:e.ghost,onClick:()=>n(d=>!d),onKeyDown:d=>{!a&&(d.key==="ArrowDown"||d.key==="ArrowUp")&&(d.preventDefault(),n(!0))},children:[e.icon,(0,ce.jsx)("span",{className:"lmde-choice__name",children:e.label}),(0,ce.jsx)("span",{className:"lmde-choice__value",children:s}),(0,ce.jsx)(r4,{})]}),a&&(0,ce.jsx)("div",{className:"lmde-filter__panel lmde-choice__panel",id:o,children:(0,ce.jsx)(Fi,{label:e.label,choices:e.choices,value:e.value,note:e.note,listRef:t,onPick:d=>{n(!1),l.current?.focus(),e.onPick(d)}})})]})}var R=E(M(),1),l4={type:"Tipo",color:"Cor",cmc:"Custo de Mana"},o4={cmc:"Custo de Mana",name:"Nome",color:"Cor",price:"Valor (R$)"},zh=[{value:"list",label:"Texto",icon:(0,R.jsx)(qi,{mode:"list"})},{value:"stacks",label:"Pilhas",icon:(0,R.jsx)(qi,{mode:"stacks"})},{value:"visual",label:"Grade",icon:(0,R.jsx)(qi,{mode:"visual"})},{value:"compact",label:"Grade Compacta",icon:(0,R.jsx)(qi,{mode:"compact"})}],Th=e=>Object.entries(e).map(([t,a])=>({value:t,label:a})),Uh=Th(l4),Ah=Th(o4),i4="Ordem manual",jh="Voc\xEA reordenou cartas \xE0 m\xE3o. Escolha uma ordena\xE7\xE3o, a atual inclusive, para reordenar.";function qi({mode:e}){let t={width:16,height:16,viewBox:"0 0 16 16","aria-hidden":!0,fill:"none",stroke:"currentColor",strokeWidth:1.5};switch(e){case"list":return(0,R.jsx)("svg",{...t,strokeLinecap:"round",children:(0,R.jsx)("path",{d:"M2 3.5h12M2 8h12M2 12.5h12"})});case"stacks":return(0,R.jsxs)("svg",{...t,strokeLinejoin:"round",children:[(0,R.jsx)("rect",{x:"1.75",y:"1.75",width:"5.5",height:"12.5",rx:"1"}),(0,R.jsx)("rect",{x:"8.75",y:"1.75",width:"5.5",height:"12.5",rx:"1"}),(0,R.jsx)("path",{d:"M1.75 5h5.5M1.75 8.25h5.5M8.75 5h5.5"})]});case"visual":return(0,R.jsxs)("svg",{...t,strokeLinejoin:"round",children:[(0,R.jsx)("rect",{x:"1.75",y:"1.75",width:"5",height:"5",rx:"1"}),(0,R.jsx)("rect",{x:"9.25",y:"1.75",width:"5",height:"5",rx:"1"}),(0,R.jsx)("rect",{x:"1.75",y:"9.25",width:"5",height:"5",rx:"1"}),(0,R.jsx)("rect",{x:"9.25",y:"9.25",width:"5",height:"5",rx:"1"})]});case"compact":return(0,R.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 16 16","aria-hidden":"true",fill:"currentColor",children:[1.5,6.5,11.5].flatMap(a=>[1.5,6.5,11.5].map(n=>(0,R.jsx)("rect",{x:n,y:a,width:"3",height:"3",rx:"0.5"},`${n}-${a}`)))})}}function s4(){return(0,R.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round",children:[(0,R.jsx)("rect",{x:"1.75",y:"1.75",width:"10.5",height:"4",rx:"1"}),(0,R.jsx)("rect",{x:"1.75",y:"8.25",width:"10.5",height:"4",rx:"1"})]})}function d4(){return(0,R.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:(0,R.jsx)("path",{d:"M4 12V2M1.75 4.25L4 2l2.25 2.25M10 2v10M7.75 9.75L10 12l2.25-2.25"})})}function c4(e){let t=(i,s)=>e.ghost?(0,R.jsx)("span",{className:"lmde-skeleton lmde-skeleton__ghost",children:s},i):s,a=e.ghost?"lmde-toolbar__view":void 0,n=e.ghost?void 0:"lmde-toolbar__view",r=(0,R.jsxs)("div",{className:"lmde-toolbar__view lmde-view-field",children:[t("label",(0,R.jsx)("span",{className:"lmde-view-field__label","aria-hidden":"true",children:"Visualiza\xE7\xE3o"})),t("control",(0,R.jsx)(Wc,{label:"Visualiza\xE7\xE3o",choices:zh,value:e.viewMode,onChange:e.onViewModeChange,ghost:e.ghost}))]}),l=(0,R.jsx)(Hc,{className:n,label:"Agrupar por",icon:(0,R.jsx)(s4,{}),choices:Uh,value:e.groupingAxis,onPick:i=>{i!==e.groupingAxis&&e.onGroupingAxisChange(i)},ghost:e.ghost}),o=(0,R.jsx)(Hc,{className:n,label:"Ordenar por",icon:(0,R.jsx)(d4,{}),choices:Ah,value:e.sortAxis,valueText:e.customOrder?i4:void 0,note:e.customOrder?jh:void 0,onPick:i=>{(i!==e.sortAxis||e.customOrder)&&e.onSortAxisChange(i)},ghost:e.ghost});return(0,R.jsxs)(R.Fragment,{children:[r,e.ghost?(0,R.jsx)("span",{className:a,children:t("grouping",l)}):l,e.ghost?(0,R.jsx)("span",{className:a,children:t("sort",o)}):o]})}function u4(){return(0,R.jsxs)("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",children:[(0,R.jsx)("path",{d:"M1 3h6M11 3h2M1 7h2M7 7h6M1 11h6M11 11h2",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",fill:"none"}),(0,R.jsx)("circle",{cx:"9",cy:"3",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),(0,R.jsx)("circle",{cx:"5",cy:"7",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"}),(0,R.jsx)("circle",{cx:"9",cy:"11",r:"1.75",fill:"none",stroke:"currentColor",strokeWidth:"1.5"})]})}function m4(e){let t=(0,Mh.useRef)(null),{open:a,setOpen:n,rootRef:r,buttonRef:l,panelId:o,onKeyDown:i}=qa(()=>t.current?.focus());return(0,R.jsxs)("div",{className:"lmde-filter lmde-view-menu",ref:r,onKeyDown:a?i:void 0,children:[(0,R.jsxs)("button",{ref:l,type:"button",className:"lmde-filter__button","aria-expanded":a,"aria-controls":a?o:void 0,onClick:()=>n(s=>!s),children:[(0,R.jsx)(u4,{}),"Exibi\xE7\xE3o"]}),a&&(0,R.jsxs)("div",{className:"lmde-filter__panel lmde-view-menu__panel",id:o,role:"dialog","aria-label":"Visualiza\xE7\xE3o, agrupamento e ordena\xE7\xE3o",children:[(0,R.jsxs)("div",{className:"lmde-filter__section",children:[(0,R.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Visualiza\xE7\xE3o"}),(0,R.jsx)(Wc,{label:"Visualiza\xE7\xE3o",choices:zh,value:e.viewMode,onChange:e.onViewModeChange,showText:!0,checkedRef:t})]}),(0,R.jsxs)("div",{className:"lmde-filter__section",children:[(0,R.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Agrupar por"}),(0,R.jsx)(Fi,{label:"Agrupar por",choices:Uh,value:e.groupingAxis,onPick:s=>{s!==e.groupingAxis&&e.onGroupingAxisChange(s)}})]}),(0,R.jsxs)("div",{className:"lmde-filter__section",children:[(0,R.jsx)("span",{className:"lmde-filter__heading","aria-hidden":"true",children:"Ordenar por"}),(0,R.jsx)(Fi,{label:"Ordenar por",choices:Ah,value:e.sortAxis,note:e.customOrder?jh:void 0,onPick:s=>{(s!==e.sortAxis||e.customOrder)&&e.onSortAxisChange(s)}})]})]})]})}function Oh(e){return(0,R.jsxs)("div",{className:"lmde-toolbar",children:[(0,R.jsx)(Nh,{filter:e.filter,onFilterChange:e.onFilterChange}),(0,R.jsx)(m4,{...e}),(0,R.jsx)(c4,{...e}),e.search&&(0,R.jsx)("div",{className:"lmde-toolbar__end",children:e.search})]})}var Fh=["cards","quantities","budget","zones"],Bh=60,Gh=15,g4=4,p4=new Set(["29"]),f4=new Set(["6","25","36"]),h4=new Map([["Relentless Rats","any"],["Shadowborn Apostle","any"],["Rat Colony","any"],["Persistent Petitioners","any"],["Dragon's Approach","any"],["Slime Against Humanity","any"],["Hare Apparent","any"],["Templar Knight","any"],["Tempest Hawk","any"],["Cid, Timeless Artificer","any"],["Seven Dwarves",7],["Nazg\xFBl",9]]),y4=["W","U","B","R","G"];function Kc(e){return`R$${e.toFixed(2).replace(".",",")}`}function Tl(e){return`${e} ${e===1?"carta":"cartas"}`}function b4(e,t){switch(e){case"banned":return`banida em ${t.label}`;case"not-legal":return`n\xE3o \xE9 legal em ${t.label}`;case"banned-as-commander":return"banida como comandante";case"banned-as-companion":return"banida como companheira"}}function v4(e,t){let a=e.enrichment?.deckCopies??h4.get(e.name.trim());return a==="any"?1/0:a!==void 0?a:t.legality.kind==="scryfall"&&e.enrichment?.legalities?.[t.legality.key]==="restricted"||t.singleton?1:g4}function _4(e){return e.singleton||e.legality.kind==="scryfall"}function w4(e,t){let a=e.enrichment;if(!a)return;let n=a.typeLine,r=t.ligamagicId??"";return p4.has(r)?e.zone==="comandante"?/\bPlaneswalker\b/.test(n):void 0:e.zone==="comandanteParceiro"&&/\bBackground\b/.test(n)||f4.has(r)&&/\bLegendary\b/.test(n)&&/\bPlaneswalker\b/.test(n)?!0:a.canBeCommander!==void 0?a.canBeCommander:/\bLegendary\b/.test(n)&&/\bCreature\b/.test(n)?!0:/\bLegendary\b/.test(n)?void 0:!1}function x4(e){let t=y4.filter(a=>e.has(a));return t.length?t.join(""):"incolor"}function qh(e,t,a){let n=[],r=[],{legality:l,budget:o,cardCount:i}=a,s=t.cardCountCap!==void 0;for(let u of e){if(!l.illegalCardIds.has(u.id))continue;let f=l.reasons?.get(u.id)??"not-legal";n.push({category:"cards",cardId:u.id,text:b4(f,t)})}if(_4(t)){let u=s?h=>h.zone!=="sideboard"&&h.zone!=="maybeboard":h=>h.zone==="mainDeck"||h.zone==="sideboard",f=new Map;for(let h of e){if(!u(h)||qt(h.name))continue;let v=h.name.trim().toLowerCase(),b=f.get(v);b?b.copies+=h.quantity:f.set(v,{first:h,copies:h.quantity})}for(let{first:h,copies:v}of f.values()){let b=v4(h,t);v>b&&n.push({category:"quantities",cardId:h.id,text:`${v} c\xF3pias: o limite \xE9 ${b}`})}}if(i){let u=e.filter(v=>v.zone==="comandante").length,f=i.total+u,h=i.cap+1;if(f!==h){let v=Math.abs(h-f),b=f<h?`faltam ${Tl(v)}`:`${Tl(v)} a mais`;n.push({category:"quantities",text:`O deck tem ${f} de ${h} cartas, comandante inclu\xEDdo: ${b}`})}}else if(t.legality.kind==="scryfall"&&!t.singleton){let u=v=>e.filter(b=>b.zone===v).reduce((b,C)=>b+C.quantity,0),f=u("mainDeck"),h=u("sideboard");f<Bh&&n.push({category:"quantities",text:`Main Deck tem ${Tl(f)}: o m\xEDnimo \xE9 ${Bh}`}),h>Gh&&n.push({category:"quantities",text:`Sideboard tem ${Tl(h)}: o m\xE1ximo \xE9 ${Gh}`})}if(o?.isOverCap&&n.push({category:"budget",text:`Valor de ${Kc(o.total)}, ${Kc(o.overAmount)} acima do limite de ${Kc(o.cap)}`}),s){let u=e.filter(f=>Ba(f.zone));u.some(f=>f.zone==="comandante")||n.push({category:"zones",text:"Sem comandante: coloque um na zona Comandante"});for(let f of u)w4(f,t)===!1&&n.push({category:"zones",cardId:f.id,text:"n\xE3o pode ser comandante"});if(u.length>0&&u.every(f=>f.enrichment)){let f=new Set(u.flatMap(h=>h.enrichment.colorIdentity));for(let h of e)h.zone!=="mainDeck"||!h.enrichment||h.enrichment.colorIdentity.some(v=>!f.has(v))&&n.push({category:"zones",cardId:h.id,text:`fora da identidade de cor do comandante (${x4(f)})`})}}l.status==="unchecked"?r.push(`A legalidade das cartas n\xE3o \xE9 verificada em ${t.label}: n\xE3o h\xE1 dados deste formato.`):l.status==="unknown"&&r.push("Algumas cartas n\xE3o puderam ser verificadas: o Scryfall n\xE3o respondeu por elas.");let d=o?.cardsMissingPrice.length??0;return d>0&&r.push(`${Tl(d)} sem pre\xE7o: o valor do deck pode estar abaixo do real.`),{state:n.length>0?"invalid":l.status==="ok"?"valid":"unverified",problems:n,notices:r}}var Wt=E(q(),1);var Vi=E(q(),1),k4=96,C4=.5,S4=80,Zc=6,I4=180;function L4(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Vh({sheet:e,scroller:t,backdrop:a},n){let r=(0,Vi.useRef)(n);r.current=n,(0,Vi.useEffect)(()=>{let l=e.current;if(!l)return;let o=!1,i=!1,s=0,d=0,m=0,u=0,f=0,h;function v(c){l.style.transform=c>0?`translateY(${c}px)`:"";let g=c>0?Math.max(0,1-c/Math.max(l.offsetHeight,1)):1;a.current?.style.setProperty("--lmde-sheet-shade",String(g))}function b(c){let g=c.touches[0];if(c.touches.length!==1||!g){o=!1;return}let y=t.current;o=!(y!==null&&c.target instanceof Node&&y.contains(c.target))||y.scrollTop<=0,i=!1,s=g.clientX,d=m=g.clientY,u=c.timeStamp,f=0}function C(c){let g=c.touches[0];if(!o||!g)return;let y=g.clientY-d;if(!i){let x=g.clientX-s;if(Math.abs(x)>Zc&&Math.abs(x)>Math.abs(y)){o=!1;return}if(y<-Zc){o=!1;return}if(y<=Zc)return;i=!0,l.classList.add("lmde-sheet--pulling")}c.cancelable&&c.preventDefault();let _=c.timeStamp-u;_>0&&(f=(g.clientY-m)/_),m=g.clientY,u=c.timeStamp,v(Math.max(0,y))}function p(c){let g=i;if(o=!1,i=!1,!g)return;l.classList.remove("lmde-sheet--pulling");let y=m-d,_=f>C4&&c.timeStamp-u<=S4;if(c.type==="touchend"&&(y>k4||_)){if(L4()){r.current();return}l.style.transform="translateY(100%)",a.current?.style.setProperty("--lmde-sheet-shade","0"),h=setTimeout(()=>r.current(),I4)}else v(0)}return l.addEventListener("touchstart",b,{passive:!0}),l.addEventListener("touchmove",C,{passive:!1}),l.addEventListener("touchend",p),l.addEventListener("touchcancel",p),()=>{clearTimeout(h),l.removeEventListener("touchstart",b),l.removeEventListener("touchmove",C),l.removeEventListener("touchend",p),l.removeEventListener("touchcancel",p)}},[e,t,a])}var Qe=E(M(),1),D4="button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";function $h({title:e,subtitle:t,className:a,onClose:n,children:r}){let l=(0,Wt.useRef)(null),o=(0,Wt.useRef)(null),i=(0,Wt.useRef)(null),s=(0,Wt.useRef)(null),d=(0,Wt.useRef)(null),m=(0,Wt.useId)();Vh({sheet:o,scroller:i,backdrop:s},n),(0,Wt.useEffect)(()=>{let f=document.activeElement instanceof HTMLElement?document.activeElement:void 0,h=l.current;return h&&typeof h.showModal=="function"?h.open||h.showModal():h?.setAttribute("open",""),d.current?.focus(),()=>f?.focus()},[]);function u(f){if(f.key==="Escape"){f.preventDefault(),n();return}if(f.key!=="Tab")return;let h=Array.from(o.current?.querySelectorAll(D4)??[]),v=h[0],b=h[h.length-1],C=f.currentTarget.getRootNode().activeElement;f.shiftKey&&C===v?(f.preventDefault(),b?.focus()):!f.shiftKey&&C===b&&(f.preventDefault(),v?.focus())}return(0,Qe.jsx)("dialog",{ref:l,className:"lmde-sheet-layer","aria-labelledby":m,onCancel:f=>{f.preventDefault(),n()},children:(0,Qe.jsx)("div",{ref:s,className:"lmde-sheet-backdrop",onClick:f=>{f.target===f.currentTarget&&n()},onContextMenu:f=>f.preventDefault(),children:(0,Qe.jsxs)("div",{ref:o,className:`lmde-sheet${a?` ${a}`:""}`,onKeyDown:u,children:[(0,Qe.jsx)("div",{className:"lmde-sheet__handle","aria-hidden":"true"}),(0,Qe.jsxs)("div",{className:"lmde-sheet__header",children:[(0,Qe.jsxs)("div",{className:"lmde-sheet__heading",children:[(0,Qe.jsx)("h2",{id:m,className:"lmde-sheet__title",children:e}),t&&(0,Qe.jsx)("p",{className:"lmde-sheet__subtitle",children:t})]}),(0,Qe.jsx)("button",{ref:d,type:"button",className:"lmde-sheet__close","aria-label":"Fechar",title:"Fechar",onClick:n,children:(0,Qe.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",focusable:"false",children:(0,Qe.jsx)("path",{d:"M3.5 3.5l9 9M12.5 3.5l-9 9",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",fill:"none"})})})]}),(0,Qe.jsx)("div",{ref:i,className:"lmde-sheet__body",children:r})]})})})}var $i=E(q(),1),E4="(max-width: 900px)",Wh="(max-width: 640px)";function P4(e){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia(e).matches}function Wi(e=E4){let[t,a]=(0,$i.useState)(()=>P4(e));return(0,$i.useEffect)(()=>{if(typeof window.matchMedia!="function")return;let n=window.matchMedia(e),r=()=>a(n.matches);return r(),n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[e]),t}var z=E(M(),1),N4={cards:"Cartas inv\xE1lidas",quantities:"Quantidades",budget:"Or\xE7amento",zones:"Comandante e zonas"};function R4(e){return`${e} ${e===1?"problema":"problemas"}`}function M4(e,t){let a=e.problems.length;switch(e.state){case"valid":return{words:"V\xE1lido",full:`Deck v\xE1lido em ${t.label}`};case"invalid":return{count:String(a),words:a===1?"problema":"problemas",full:`${R4(a)} em ${t.label}`};case"unverified":return{words:"N\xE3o verificado",full:"Nenhum problema encontrado, mas a legalidade das cartas n\xE3o foi verificada"}}}function z4({state:e}){let t={className:"lmde-validation__icon",width:14,height:14,viewBox:"0 0 14 14","aria-hidden":!0,fill:"none"};return e==="valid"?(0,z.jsxs)("svg",{...t,children:[(0,z.jsx)("circle",{cx:"7",cy:"7",r:"6.25",fill:"currentColor"}),(0,z.jsx)("path",{d:"M4 7.2l2 2 4-4.4",stroke:"#ffffff",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]}):e==="invalid"?(0,z.jsxs)("svg",{...t,children:[(0,z.jsx)("path",{d:"M7 1.2L13.2 12.3H0.8Z",fill:"currentColor",stroke:"currentColor",strokeWidth:"1",strokeLinejoin:"round"}),(0,z.jsx)("path",{d:"M7 5.2v3.3",stroke:"#ffffff",strokeWidth:"1.6",strokeLinecap:"round"}),(0,z.jsx)("circle",{cx:"7",cy:"10.4",r:"0.9",fill:"#ffffff"})]}):(0,z.jsxs)("svg",{...t,children:[(0,z.jsx)("circle",{cx:"7",cy:"7",r:"5.75",stroke:"currentColor",strokeWidth:"1.5"}),(0,z.jsx)("path",{d:"M4.5 7h5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})}function T4({problem:e,card:t,nameLanguage:a,onShowCard:n}){if(!t)return(0,z.jsx)("li",{className:"lmde-validation__item",children:e.text});let r=Ue(t,a);return(0,z.jsxs)("li",{className:"lmde-validation__item",children:[n?(0,z.jsx)("button",{type:"button",className:"lmde-validation__card",title:"Mostrar no deck",onClick:()=>n(t.id),children:r}):(0,z.jsx)("span",{className:"lmde-validation__card",children:r}),(0,z.jsxs)("span",{className:"lmde-validation__why",children:[": ",e.text]})]})}function U4({check:e,format:t,cards:a,nameLanguage:n,onShowCard:r,full:l}){let o=new Map(a.map(s=>[s.id,s])),i=Fh.map(s=>{let d=e.problems.filter(m=>m.category===s);return d.length===0?null:(0,z.jsxs)("section",{className:"lmde-validation__section",children:[(0,z.jsxs)("h3",{className:"lmde-validation__heading",children:[N4[s]," ",(0,z.jsxs)("span",{className:"lmde-validation__count",children:["(",d.length,")"]})]}),(0,z.jsx)("ul",{className:"lmde-validation__list",children:d.map((m,u)=>(0,z.jsx)(T4,{problem:m,card:m.cardId?o.get(m.cardId):void 0,nameLanguage:n,onShowCard:r},`${m.cardId??"deck"}-${u}`))})]},s)});return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)("p",{className:`lmde-validation__verdict lmde-validation__verdict--${e.state}`,children:l}),i,e.notices.length>0&&(0,z.jsxs)("section",{className:"lmde-validation__section",children:[(0,z.jsx)("h3",{className:"lmde-validation__heading",children:"Avisos"}),(0,z.jsx)("ul",{className:"lmde-validation__list lmde-validation__list--notices",children:e.notices.map(s=>(0,z.jsx)("li",{className:"lmde-validation__item",children:s},s))})]}),(0,z.jsxs)("p",{className:"lmde-validation__format",children:["Formato: ",t.label]}),t.legality.kind==="duel500-banlist"&&(0,z.jsxs)("p",{className:"lmde-validation__format",children:["Lista de banidos do Duel atualizada em ",rh]})]})}function Hh({check:e,legality:t,format:a,cards:n,nameLanguage:r,onShowCard:l}){let o=qa(()=>{let v=o.rootRef.current?.querySelector(".lmde-validation__panel");(v?.querySelector("button")??v)?.focus()}),i=Wi(),{count:s,words:d,full:m}=M4(e,a),u=()=>{o.setOpen(!1)},h=(0,z.jsx)(U4,{check:e,format:a,cards:n,nameLanguage:r,onShowCard:l?v=>{o.setOpen(!1),l(v)}:void 0,full:m});return(0,z.jsxs)("div",{className:"lmde-validation","data-legality":t.status,ref:o.rootRef,onKeyDown:o.open&&!i?o.onKeyDown:void 0,children:[(0,z.jsxs)("button",{ref:o.buttonRef,type:"button",className:`lmde-validation__button lmde-validation--${e.state}`,"aria-haspopup":"dialog","aria-expanded":o.open,"aria-controls":o.open&&!i?o.panelId:void 0,"aria-label":`Valida\xE7\xE3o: ${m}`,title:m,onClick:()=>o.setOpen(v=>!v),children:[(0,z.jsx)(z4,{state:e.state}),(0,z.jsxs)("span",{className:"lmde-validation__short",children:[s&&(0,z.jsx)("span",{className:"lmde-validation__number",children:s}),(0,z.jsx)("span",{className:"lmde-validation__words",children:s?` ${d}`:d})]})]}),o.open&&(i?(0,z.jsx)($h,{title:"Valida\xE7\xE3o do deck",className:"lmde-validation__sheet",onClose:u,children:h}):(0,z.jsx)("div",{className:"lmde-validation__panel",id:o.panelId,role:"dialog","aria-label":"Valida\xE7\xE3o do deck",tabIndex:-1,children:h}))]})}var wn=E(q(),1);var A4=1600;function Kh({rootRef:e,cards:t,filter:a,setFilter:n,expandZoneOf:r}){let[l,o]=(0,wn.useState)(),i=(0,wn.useRef)(new Map);return(0,wn.useEffect)(()=>{if(!l)return;o(void 0);let s=[...e.current?.querySelectorAll("[data-card-id]")??[]].find(d=>d.dataset.cardId===l.cardId);s&&(s.scrollIntoView?.({block:"center",behavior:"smooth"}),s.focus({preventScroll:!0}),s.classList.remove("lmde-reveal"),s.offsetWidth,s.classList.add("lmde-reveal"),clearTimeout(i.current.get(s)),i.current.set(s,setTimeout(()=>{s.classList.remove("lmde-reveal"),i.current.delete(s)},A4)))},[l,e]),(0,wn.useEffect)(()=>{let s=i.current;return()=>s.forEach(d=>clearTimeout(d))},[]),s=>{let d=t.find(m=>m.id===s);d&&(r(d.zone),ji(a)&&!Oi(d,a)&&n(Ga),o({cardId:s}))}}var Qh=E(q(),1),ca=E(M(),1);function Va(e){return`R$${e.toFixed(2).replace(".",",")}`}function j4(e,t){return`${Math.round(e/t*100)}%`}function Zh(e){if(e!==0)return`${e} ${e===1?"carta sem pre\xE7o":"cartas sem pre\xE7o"}`}function Yh({amount:e,state:t,details:a,label:n,className:r}){let l=(0,Qh.useId)(),o=a.filter(i=>!!i);return(0,ca.jsxs)("div",{className:`lmde-total lmde-total--${t} ${r}`,tabIndex:0,"aria-label":n,"aria-describedby":l,children:[(0,ca.jsx)("span",{className:"lmde-total__amount",children:e}),(0,ca.jsx)("span",{className:"lmde-total__tip",role:"tooltip",id:l,children:o.map(i=>(0,ca.jsx)("span",{className:"lmde-total__tip-line",children:i},i))})]})}function Xh({budget:e,value:t}){return(0,ca.jsxs)("div",{className:"lmde-totals",children:[e&&(0,ca.jsx)(Yh,{className:"lmde-total--value",amount:Va(e.total),state:e.isOverCap?"over":"ok",label:`Valor total: ${Va(e.total)} de ${Va(e.cap)}`,details:[`${j4(e.total,e.cap)} do limite de ${Va(e.cap)}`,e.isOverCap?`${Va(e.overAmount)} acima do limite`:`${Va(e.cap-e.total)} restantes`,Zh(e.cardsMissingPrice.length)]}),t&&(0,ca.jsx)(Yh,{className:"lmde-total--value",amount:Va(t.total),state:"neutral",label:`Valor total: ${Va(t.total)}`,details:["Valor total do deck","Este formato n\xE3o tem limite de valor",Zh(t.cardsMissingPrice.length)]})]})}var Hi=E(q(),1),Ae=E(M(),1),O4=3e3;function B4(){return(0,Ae.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 18 18","aria-hidden":"true",focusable:"false",children:[(0,Ae.jsx)("path",{d:"M3 2h9.5L16 5.5V15a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"}),(0,Ae.jsx)("path",{d:"M5.5 2v4h6V2",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinejoin:"round"}),(0,Ae.jsx)("rect",{x:"5",y:"10",width:"8",height:"6",rx:"0.5",fill:"currentColor"})]})}function G4(){return(0,Ae.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 18 18","aria-hidden":"true",focusable:"false",children:(0,Ae.jsx)("path",{d:"M3.5 9.5 7.5 13.5 14.5 5",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function Jh({saving:e,savedMessage:t,title:a,onSave:n}){let r=t!==void 0,[l,o]=(0,Hi.useState)(r);(0,Hi.useEffect)(()=>{if(!r){o(!1);return}o(!0);let d=setTimeout(()=>o(!1),O4);return()=>clearTimeout(d)},[r]);let i=e?"saving":l?"saved":"idle",s=i==="saving"?"Salvando\u2026":i==="saved"?"Salvo":"Salvar";return(0,Ae.jsxs)(Ae.Fragment,{children:[(0,Ae.jsx)("button",{type:"button",className:`lmde-tab__save lmde-tab__save--${i}`,disabled:e,"aria-label":s,title:i==="idle"?a:s,onClick:n,children:i==="saving"?(0,Ae.jsx)("span",{className:"lmde-tab__save-spinner","aria-hidden":"true"}):i==="saved"?(0,Ae.jsx)(G4,{}):(0,Ae.jsx)(B4,{})}),(0,Ae.jsx)("span",{className:"lmde-visually-hidden",role:"status",children:i==="saved"?t:""})]})}var wt=E(q(),1);var pe=E(q(),1);function ey(){let e="open",t,a=new Set,n=()=>{for(let r of[...a])r(e,t)};return{state:()=>e,reason:()=>t,isBlocked:()=>e==="blocked",block(r){e==="blocked"&&(t?.kind==="challenge"||r.kind!=="challenge")||(e="blocked",t=r,n())},retry(){e==="blocked"&&(e="open",t=void 0,n())},subscribe(r){return a.add(r),()=>a.delete(r)}}}var ty=/captcha|cf-chl|challenge-platform|verify you are human|verifique que você é humano/i;function ay(e,t){if(e.headers?.get("cf-mitigated")?.toLowerCase()==="challenge")return{kind:"challenge",url:t};if(e.status===429)return{kind:"rate-limited"};if(e.status===403||e.status===503)return{kind:"challenge",url:t}}var Qc="https://www.clubedaliga.com.br/api/cardsearch",F4=/^marketplace:cards:tcg1:(\d+)_\d+$/;function xn(e){return e.trim().toLowerCase()}function q4(e){let t=new URLSearchParams({tcg:"1",maxQuantity:"8",maintype:"1",query:xn(e)});return`${Qc}?${t.toString()}`}async function ly(e,{signal:t,fetchImpl:a=fetch}={}){let n=q4(e),r;try{r=await a(n,{method:"GET",credentials:"omit",signal:t})}catch(i){if(ry(i))throw i;return Yc}let l=ay(r,n);if(l)return{kind:"stopped",reason:l};if(!r.ok)return Yc;if(r.redirected&&!r.url.startsWith(Qc))return oy(n);let o;try{o=await r.text()}catch(i){if(ry(i))throw i;return Yc}return V4(o,n)}var Yc={kind:"stopped",reason:{kind:"error"}};function oy(e){return{kind:"stopped",reason:{kind:"challenge",url:e}}}function V4(e,t=Qc){let a;try{a=JSON.parse(e)}catch{return ty.test(e)?oy(t):{kind:"unrecognized"}}if(!iy(a)||!Array.isArray(a.data))return{kind:"unrecognized"};let n=[];for(let r of a.data){let l=H4(r);l&&n.push(l)}return{kind:"ok",results:n}}var $4={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" "};function W4(e){return e.includes("&")?typeof DOMParser<"u"?new DOMParser().parseFromString(`<!doctype html><body>${e.replace(/</g,"&lt;")}`,"text/html").body.textContent??e:e.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(t,a)=>{if(a[0]==="#"){let n=a[1]==="x"||a[1]==="X"?Number.parseInt(a.slice(2),16):Number(a.slice(1));return Number.isFinite(n)?String.fromCodePoint(n):t}return $4[a.toLowerCase()]??t}):e}function ny(e){return typeof e=="string"?W4(e).trim():""}function H4(e){if(!iy(e)||e.optionFormat!==1||typeof e.__key!="string")return;let t=F4.exec(e.__key),a=ny(e.sNomeIdiomaPrincipal);if(!t||!a)return;let n=ny(e.sNomeIdiomaSecundario);if(!(/\(Art Card/i.test(n)||/\(Art Card/i.test(a)))return{cardId:Number(t[1]),namePrimary:a,...n&&n!==a?{nameSecondary:n}:{}}}function iy(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function ry(e){return typeof e=="object"&&e!==null&&e.name==="AbortError"}var Xc=3,K4=250;function sy(e=ly,t){let[a,n]=(0,pe.useState)(""),[r,l]=(0,pe.useState)({status:"idle"}),o=(0,pe.useRef)(new Map),i=(0,pe.useRef)(void 0),s=(0,pe.useRef)(void 0),[d]=(0,pe.useState)(ey),m=t??d,u=(0,pe.useRef)(m);u.current=m;let f=(0,pe.useRef)(e);f.current=e;let h=(0,pe.useRef)(""),v=(0,pe.useCallback)(()=>{s.current!==void 0&&clearTimeout(s.current),s.current=void 0,i.current?.abort(),i.current=void 0},[]);(0,pe.useEffect)(()=>v,[v]);let b=(0,pe.useCallback)(async g=>{i.current?.abort();let y=new AbortController;i.current=y,l({status:"loading"});let _;try{_=await f.current(g,{signal:y.signal})}catch{if(y.signal.aborted)return;_={kind:"stopped",reason:{kind:"error"}}}if(i.current===y)switch(i.current=void 0,_.kind){case"ok":o.current.set(g,_.results),l({status:"results",results:_.results});break;case"stopped":l({status:"blocked",reason:_.reason}),u.current.block(_.reason);break;case"unrecognized":l({status:"unavailable"});break}},[]),C=(0,pe.useCallback)((g,{pause:y})=>{v();let _=xn(g);if(_.length<Xc){l({status:"idle"});return}let x=o.current.get(_);if(x){l({status:"results",results:x});return}if(!y){b(_);return}s.current=setTimeout(()=>{s.current=void 0,b(_)},K4)},[v,b]);(0,pe.useEffect)(()=>{let g=m.reason();return g&&(v(),l({status:"blocked",reason:g})),m.subscribe((y,_)=>{y==="blocked"&&_?(v(),l({status:"blocked",reason:_})):y==="open"&&C(h.current,{pause:!1})})},[m,v,C]);let p=(0,pe.useCallback)(g=>{n(g),h.current=g,!u.current.isBlocked()&&C(g,{pause:!0})},[C]),c=(0,pe.useCallback)(()=>u.current.retry(),[]);return{query:a,state:r,setQuery:p,retry:c}}var j=E(M(),1);function dy(e){return(e.nameSecondary??e.namePrimary).replace(/\s*\([^)]*\)\s*$/,"").trim()}function Z4(e){if(e?.status!=="ok")return;let t=e.card;return t.faceManaCosts??(t.manaCost?[t.manaCost]:void 0)}var Jc=(e,t)=>e!==void 0&&t!==void 0&&e.trim().toLowerCase()===t.trim().toLowerCase();function Y4(e,t){let a=e.nameSecondary??e.namePrimary,n=t.filter(r=>Jc(r.name,a)||Jc(r.name,e.namePrimary)||Jc(r.pageNamePt,e.namePrimary));return bn.map(r=>({zone:r,quantity:n.filter(l=>l.zone===r).reduce((l,o)=>l+o.quantity,0)})).filter(r=>r.quantity>0)}function Q4(){return(0,j.jsxs)("svg",{className:"lmde-search__icon",width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",children:[(0,j.jsx)("circle",{cx:"6",cy:"6",r:"4.25"}),(0,j.jsx)("path",{d:"M9.25 9.25L12.5 12.5"})]})}var X4={challenge:"O LigaMagic pediu uma verifica\xE7\xE3o antes de continuar. Abra a verifica\xE7\xE3o, resolva-a e volte aqui para tentar de novo.","rate-limited":"O LigaMagic pediu uma pausa: foram muitos pedidos seguidos. Espere um pouco e tente de novo.",error:"N\xE3o foi poss\xEDvel falar com o LigaMagic (sem conex\xE3o, fora do ar ou pedido recusado). Espere um pouco e tente de novo."};function J4({reason:e,openPage:t,onRetry:a}){return(0,j.jsxs)("div",{className:"lmde-search__message lmde-search__message--warning","data-block":e.kind,children:[(0,j.jsx)("p",{children:X4[e.kind]}),(0,j.jsx)("p",{className:"lmde-search__note",children:"At\xE9 l\xE1, a busca e os pre\xE7os das cartas adicionadas ficam pausados."}),(0,j.jsxs)("div",{className:"lmde-search__actions",children:[e.kind==="challenge"&&(0,j.jsx)("button",{type:"button",className:"lmde-search__action",onClick:()=>t(e.url),children:"Abrir verifica\xE7\xE3o"}),(0,j.jsx)("button",{type:"button",className:"lmde-search__action",onClick:a,children:e.kind==="challenge"?"J\xE1 resolvi, tentar de novo":"Tentar de novo"})]})]})}var ew={added:(e,t)=>`${e} adicionada em ${Ye[t]}.`,duplicate:e=>`${e} j\xE1 est\xE1 no deck.`,rejected:(e,t)=>`${Ye[t]} j\xE1 est\xE1 ocupado.`};function cy({openPage:e=Bc,onAdd:t,gate:a,search:n,deckCards:r=[],lookupCards:l}){let{query:o,state:i,setQuery:s,retry:d}=sy(n,a),m=Wi(Wh),u=(0,wt.useId)(),[f,h]=(0,wt.useState)({}),[v,b]=(0,wt.useState)(),[C,p]=(0,wt.useState)(!0),c=(0,wt.useRef)(null),g=i.status==="blocked"||xn(o).length>=Xc,y=C&&g,[_,x]=(0,wt.useState)({}),k=i.status==="results"?i.results:void 0;(0,wt.useEffect)(()=>{if(!l||!k||k.length===0)return;let L=[...new Set(k.map(dy))].filter(P=>!(P in _));if(L.length===0)return;let D=!0;return l(L).then(P=>{D&&x(U=>({...U,...P}))}).catch(()=>{}),()=>{D=!1}},[k,l]),(0,wt.useEffect)(()=>{if(!y)return;function L(D){let P=c.current;P&&D.composedPath().includes(P)||p(!1)}return window.addEventListener("pointerdown",L,!0),()=>window.removeEventListener("pointerdown",L,!0)},[y]);function S(L){if(!t)return;let D=f[L.cardId]??"mainDeck",P=t(L,D);b({kind:P,text:ew[P](L.nameSecondary??L.namePrimary,D)})}return(0,j.jsxs)("div",{className:"lmde-search",role:"search",ref:c,children:[(0,j.jsxs)("span",{className:"lmde-search__field",children:[(0,j.jsx)(Q4,{}),(0,j.jsx)("input",{type:"search",className:"lmde-search__input","aria-label":"Procure e adicione cartas ao deck",placeholder:m?"Adicionar":"Procure e adicione cartas ao deck",autoComplete:"off",spellCheck:!1,value:o,"aria-controls":y?u:void 0,"aria-expanded":g?y:void 0,onFocus:()=>p(!0),onPointerDown:()=>p(!0),onChange:L=>{p(!0),b(void 0),s(L.target.value)}})]}),y&&(0,j.jsxs)("div",{className:"lmde-search__panel",id:u,"aria-live":"polite",children:[i.status==="loading"&&(0,j.jsx)("p",{className:"lmde-search__message",children:"Buscando\u2026"}),i.status==="unavailable"&&(0,j.jsx)("p",{className:"lmde-search__message lmde-search__message--warning",children:"busca indispon\xEDvel: o LigaMagic respondeu de um jeito que a extens\xE3o n\xE3o reconhece."}),i.status==="blocked"&&(0,j.jsx)(J4,{reason:i.reason,openPage:e,onRetry:d}),i.status==="results"&&i.results.length===0&&(0,j.jsx)("p",{className:"lmde-search__message",children:"nenhuma carta encontrada"}),i.status==="results"&&i.results.length>0&&(0,j.jsx)("ul",{className:"lmde-search__results","aria-label":"Resultados da busca",children:i.results.map(L=>{let D=L.nameSecondary??L.namePrimary,P=Y4(L,r),U=Z4(_[dy(L)]);return(0,j.jsxs)("li",{className:"lmde-search__result",children:[(0,j.jsxs)("span",{className:"lmde-search__names",children:[(0,j.jsxs)("span",{className:"lmde-search__title",children:[(0,j.jsx)("span",{className:"lmde-search__name",children:L.namePrimary}),U&&(0,j.jsx)(_n,{symbolGroups:U})]}),L.nameSecondary&&(0,j.jsx)("span",{className:"lmde-search__name-secondary",children:L.nameSecondary}),P.length>0&&(0,j.jsx)("span",{className:"lmde-search__presence",children:P.map(A=>(0,j.jsxs)("span",{className:"lmde-search__in-deck",children:[A.quantity,"\xD7 no ",Ye[A.zone]]},A.zone))})]}),t&&(0,j.jsxs)("span",{className:"lmde-search__add",children:[(0,j.jsx)("select",{className:"lmde-search__zone","aria-label":`Zona para ${D}`,value:f[L.cardId]??"mainDeck",onChange:A=>h(_e=>({..._e,[L.cardId]:A.target.value})),children:bn.map(A=>(0,j.jsx)("option",{value:A,children:Ye[A]},A))}),(0,j.jsx)("button",{type:"button",className:"lmde-search__add-button","aria-label":`Adicionar ${D}`,onClick:()=>S(L),children:"Adicionar"})]})]},L.cardId)})}),v&&(0,j.jsx)("p",{className:`lmde-search__feedback lmde-search__feedback--${v.kind}`,role:"status",children:v.text})]})]})}var Ht=E(q(),1);var eu=new Set(["comandante","comandanteParceiro"]),tw={comandante:"Comandante",comandanteParceiro:"Comandante Parceiro"};function my(e){return`${tw[e]} j\xE1 tem um comandante. Apenas um comandante parceiro pode ser adicionado, e somente no slot Comandante Parceiro.`}var uy=(e,t)=>e.trim().toLowerCase()===t.trim().toLowerCase();function gy(e,t,a,n=!0){if(qt(t.name)||!n&&!eu.has(a)){let r=e.find(l=>l.zone===a&&uy(l.name,t.name));if(r)return{kind:"added",cards:e.map(l=>l.id===r.id?{...l,quantity:l.quantity+1}:l),cardId:r.id}}else if(n&&e.some(r=>uy(r.name,t.name)))return{kind:"duplicate",cards:e,message:`${t.name} j\xE1 est\xE1 no deck.`};return eu.has(a)&&e.some(r=>r.zone===a)?{kind:"rejected",cards:e,message:my(a)}:{kind:"added",cards:[...e,{...t,zone:a,quantity:1}],cardId:t.id}}function py(e,t,a){let n=e.find(r=>r.id===t);return n?n.zone===a?{cards:e}:eu.has(a)&&e.find(l=>l.zone===a&&l.id!==t)?{cards:e,error:my(a)}:{cards:e.map(r=>r.id===t?{...r,zone:a}:r)}:{cards:e,error:"Carta n\xE3o encontrada."}}function fy(e,t,a){let n=Math.max(0,Math.floor(a));return e.map(r=>r.id===t?{...r,quantity:n}:r)}function hy(e,t,a){return a!==void 0&&(Number.isNaN(a)||a<0)?e:e.map(n=>{if(n.id!==t)return n;let{manualPrice:r,...l}=n;return a===void 0?{...l,pageLowestPrice:void 0}:{...l,pageLowestPrice:a,manualPrice:!0}})}function yy(e,t){return e.filter(a=>a.id!==t)}function by(e,t,a,n){let r=new Map(n.map((l,o)=>[l,o]));return e.map(l=>{let o=r.get(l.id);return o===void 0?l:{...l,customOrder:{axis:t,groupKey:a,rank:o}}})}function vy(e){return e.map(t=>{if(t.customOrder===void 0)return t;let{customOrder:a,...n}=t;return n})}var fe=e=>({kind:"scryfall",key:e}),Ul={kind:"none"};function dt(e,t,a,n,r){return{ligamagicId:e,label:t,legality:a,singleton:!0,cardCountCap:n,...r?{budgetCap:r}:{}}}function ne(e,t,a=Ul,n=!1){return{ligamagicId:e,label:t,legality:a,singleton:n}}var _y=[ne("1","Standard",fe("standard")),ne("3","Modern",fe("modern")),ne("4","Legacy",fe("legacy")),ne("5","Vintage",fe("vintage")),dt("6","Brawl",fe("standardbrawl"),59),ne("7","Block"),ne("8","Canadian Highlander",Ul,!0),dt("9","Commander",fe("commander"),99),dt("10","Duel Commander",fe("duel"),99),ne("11","Extended"),ne("12","Frontier"),ne("13","Highlander",Ul,!0),ne("14","Limited"),ne("15","Pauper",fe("pauper")),ne("16","Peasant"),ne("17","Silverblack"),ne("18","THG"),dt("19","Tiny Leaders",Ul,49),ne("20","Premodern",fe("premodern")),ne("21","Pioneer",fe("pioneer")),ne("22","Livre (Sem formato definido)"),ne("23","Historic",fe("historic")),ne("24","Conquest"),dt("25","Brawl Historic",fe("brawl"),99),dt("26","Leviathan Commander",fe("commander"),99),ne("27","Alchemy",fe("alchemy")),ne("28","Explorer"),dt("29","Oathbreaker",fe("oathbreaker"),59),dt("30","Commander 250",fe("commander"),99,250),dt("31","Duel Commander 500",{kind:"duel500-banlist"},99,500),ne("32","Atemporal",fe("timeless")),ne("33","Sacola 50"),dt("34","Commander 300",fe("commander"),99,300),dt("35","Commander 500",fe("commander"),99,500),dt("36","Competitive Brawl",Ul,99),dt("37","Commander 10",fe("commander"),99,10)],tu=new Map(_y.map(e=>[e.ligamagicId,e])),aw=e=>e.trim().toLowerCase().replace(/\s+/g," "),wy=new Map(_y.map(e=>[aw(e.label),e]));wy.set("commander 500 duel",tu.get("31"));wy.set("livre",tu.get("22"));var xy=tu.get("35");var ky=[{name:"Plains",typeLine:"Basic Land \u2014 Plains",colorIdentity:["W"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"09ac862f-0a51-44dd-b86f-9412b8218b13",imageUrl:"https://cards.scryfall.io/normal/front/0/9/09ac862f-0a51-44dd-b86f-9412b8218b13.jpg?1791578423"},{name:"Mountain",typeLine:"Basic Land \u2014 Mountain",colorIdentity:["R"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"85177bd7-6c50-48da-b692-ae5fe7bd357c",imageUrl:"https://cards.scryfall.io/normal/front/8/5/85177bd7-6c50-48da-b692-ae5fe7bd357c.jpg?1791578439"},{name:"Wastes",typeLine:"Basic Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"baf8f4f2-9f25-4cd2-8d78-1041e134aeac",imageUrl:"https://cards.scryfall.io/normal/front/b/a/baf8f4f2-9f25-4cd2-8d78-1041e134aeac.jpg?1783906001"},{name:"Exotic Orchard",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0a4a51a3-fb8b-4611-8f94-fbcab547423c",imageUrl:"https://cards.scryfall.io/normal/front/0/a/0a4a51a3-fb8b-4611-8f94-fbcab547423c.jpg?1793021293"},{name:"Reliquary Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"13caa07e-3b72-4ee2-92c6-f119d02341f9",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13caa07e-3b72-4ee2-92c6-f119d02341f9.jpg?1793112056"},{name:"Terramorphic Expanse",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"58ebd718-982d-4370-b4af-ef49b978d97d",imageUrl:"https://cards.scryfall.io/normal/front/5/8/58ebd718-982d-4370-b4af-ef49b978d97d.jpg?1793021389"},{name:"Myriad Landscape",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"a0e2098f-1d94-491a-a7e9-a45a9f69e3a8",imageUrl:"https://cards.scryfall.io/normal/front/a/0/a0e2098f-1d94-491a-a7e9-a45a9f69e3a8.jpg?1783906009"},{name:"Ash Barrens",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e8510205-4baa-4f1c-bf64-5d931e2ddf48",imageUrl:"https://cards.scryfall.io/normal/front/e/8/e8510205-4baa-4f1c-bf64-5d931e2ddf48.jpg?1783904155"},{name:"Bojuka Bog",typeLine:"Land",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"55b5b094-9d2d-4d96-b90c-78fecdae725a",imageUrl:"https://cards.scryfall.io/normal/front/5/5/55b5b094-9d2d-4d96-b90c-78fecdae725a.jpg?1783903734"},{name:"Thriving Grove",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"eef65ebc-12d6-4438-a908-2a0c28329124",imageUrl:"https://cards.scryfall.io/normal/front/e/e/eef65ebc-12d6-4438-a908-2a0c28329124.jpg?1783903090"},{name:"Opulent Palace",typeLine:"Land",colorIdentity:["B","G","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f0001153-dbcb-44e5-99be-2c186c9b10b0",imageUrl:"https://cards.scryfall.io/normal/front/f/0/f0001153-dbcb-44e5-99be-2c186c9b10b0.jpg?1783904523"},{name:"Jungle Hollow",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"ea13440b-3f7b-4182-9541-27c1fa3121e5",imageUrl:"https://cards.scryfall.io/normal/front/e/a/ea13440b-3f7b-4182-9541-27c1fa3121e5.jpg?1783907280"},{name:"Dismal Backwater",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"082b52c9-c46e-44d3-b723-546ba528e07b",imageUrl:"https://cards.scryfall.io/normal/front/0/8/082b52c9-c46e-44d3-b723-546ba528e07b.jpg?1783907280"},{name:"Simic Growth Chamber",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"212d97c5-c144-483b-b42e-00623477e928",imageUrl:"https://cards.scryfall.io/normal/front/2/1/212d97c5-c144-483b-b42e-00623477e928.jpg?1783909568"},{name:"Golgari Rot Farm",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"42486edd-24b7-4299-84fa-50559917b2a8",imageUrl:"https://cards.scryfall.io/normal/front/4/2/42486edd-24b7-4299-84fa-50559917b2a8.jpg?1783904527"},{name:"Dimir Aqueduct",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"84bf9d60-64b8-4209-acfe-e07eefc6bf1f",imageUrl:"https://cards.scryfall.io/normal/front/8/4/84bf9d60-64b8-4209-acfe-e07eefc6bf1f.jpg?1783909578"},{name:"Temple of Malady",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"1ca36218-db87-4e44-8606-2a516504ed20",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1ca36218-db87-4e44-8606-2a516504ed20.jpg?1783903717"},{name:"Temple of Deceit",typeLine:"Land",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e18748ce-e52e-4cd1-89d4-cd2578a0d574",imageUrl:"https://cards.scryfall.io/normal/front/e/1/e18748ce-e52e-4cd1-89d4-cd2578a0d574.jpg?1783908897"},{name:"Sunken Hollow",typeLine:"Land \u2014 Island Swamp",colorIdentity:["B","U"],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"af0eb74d-c203-42ea-a24f-c70429b3e4c3",imageUrl:"https://cards.scryfall.io/normal/front/a/f/af0eb74d-c203-42ea-a24f-c70429b3e4c3.jpg?1793021388"},{name:"Command Beacon",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"e537cbf9-1e27-48bf-bb52-97daf3e5b41d",imageUrl:"https://cards.scryfall.io/normal/front/e/5/e537cbf9-1e27-48bf-bb52-97daf3e5b41d.jpg?1793111989"},{name:"Mind Stone",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"091600ae-6578-4353-8e0f-d170f555bcd0",imageUrl:"https://cards.scryfall.io/normal/front/0/9/091600ae-6578-4353-8e0f-d170f555bcd0.jpg?1793965409",manaCost:["2"]},{name:"Fellwar Stone",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"3ef87948-0ad9-4757-a692-2262c8e24367",imageUrl:"https://cards.scryfall.io/normal/front/3/e/3ef87948-0ad9-4757-a692-2262c8e24367.jpg?1785759354",manaCost:["2"]},{name:"Thought Vessel",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"df44b703-e025-480d-9c7b-55873407bdf4",imageUrl:"https://cards.scryfall.io/normal/front/d/f/df44b703-e025-480d-9c7b-55873407bdf4.jpg?1793111967",manaCost:["2"]},{name:"Wayfarer's Bauble",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"7ccf086d-6ea2-4222-a7c1-325c22587ed6",imageUrl:"https://cards.scryfall.io/normal/front/7/c/7ccf086d-6ea2-4222-a7c1-325c22587ed6.jpg?1793021232",manaCost:["1"]},{name:"Commander's Sphere",typeLine:"Artifact",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"a145fe99-1cca-45c6-aa7e-ec5d8a7bcd13",imageUrl:"https://cards.scryfall.io/normal/front/a/1/a145fe99-1cca-45c6-aa7e-ec5d8a7bcd13.jpg?1793021131",manaCost:["3"]},{name:"Simic Signet",typeLine:"Artifact",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"bf222c78-f12e-4857-93da-fade99c740b8",imageUrl:"https://cards.scryfall.io/normal/front/b/f/bf222c78-f12e-4857-93da-fade99c740b8.jpg?1783909583",manaCost:["2"]},{name:"Golgari Signet",typeLine:"Artifact",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"95103b4c-d0c0-40fa-9ddd-c7416455ca0c",imageUrl:"https://cards.scryfall.io/normal/front/9/5/95103b4c-d0c0-40fa-9ddd-c7416455ca0c.jpg?1783909585",manaCost:["2"]},{name:"Dimir Signet",typeLine:"Artifact",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0862060d-3198-4eeb-af8c-efeb27f42a99",imageUrl:"https://cards.scryfall.io/normal/front/0/8/0862060d-3198-4eeb-af8c-efeb27f42a99.jpg?1789599833",manaCost:["2"]},{name:"Skullclamp",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"banned",legacy:"banned",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"banned"},scryfallId:"e1da8b79-249b-439a-a0ad-c8784bd716df",imageUrl:"https://cards.scryfall.io/normal/front/e/1/e1da8b79-249b-439a-a0ad-c8784bd716df.jpg?1793021175",manaCost:["1"]},{name:"Solemn Simulacrum",typeLine:"Artifact Creature \u2014 Golem",colorIdentity:[],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"daafd816-f7c1-4630-9e5c-a1e5db570a35",imageUrl:"https://cards.scryfall.io/normal/front/d/a/daafd816-f7c1-4630-9e5c-a1e5db570a35.jpg?1783903212",manaCost:["4"]},{name:"Burnished Hart",typeLine:"Artifact Creature \u2014 Elk",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"65ebbff0-fbe6-4310-a33f-e00bb2534979",imageUrl:"https://cards.scryfall.io/normal/front/6/5/65ebbff0-fbe6-4310-a33f-e00bb2534979.jpg?1783909049",manaCost:["3"]},{name:"Darksteel Ingot",typeLine:"Artifact",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"f279fcf1-e4f5-4873-9d73-8d62e0343b81",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f279fcf1-e4f5-4873-9d73-8d62e0343b81.jpg?1783911890",manaCost:["3"]},{name:"Whispersilk Cloak",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"a3f31ac4-09ca-4712-a311-50d28824bfad",imageUrl:"https://cards.scryfall.io/normal/front/a/3/a3f31ac4-09ca-4712-a311-50d28824bfad.jpg?1783903208",manaCost:["3"]},{name:"Mithril Coat",typeLine:"Legendary Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec",imageUrl:"https://cards.scryfall.io/normal/front/0/f/0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec.jpg?1783916237",manaCost:["3"]},{name:"Birds of Paradise",typeLine:"Creature \u2014 Bird",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"492c2f9a-51e7-4e0f-9899-23bf43ea988b",imageUrl:"https://cards.scryfall.io/normal/front/4/9/492c2f9a-51e7-4e0f-9899-23bf43ea988b.jpg?1783903230",manaCost:["G"]},{name:"Craterhoof Behemoth",typeLine:"Creature \u2014 Beast",colorIdentity:["G"],cmc:8,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"276f5cee-a501-4658-bd4d-7a044bf1ccbc",imageUrl:"https://cards.scryfall.io/normal/front/2/7/276f5cee-a501-4658-bd4d-7a044bf1ccbc.jpg?1783907345",manaCost:["5","G","G","G"]},{name:"Cultivate",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba",imageUrl:"https://cards.scryfall.io/normal/front/a/7/a78f5d3f-74d6-4ec1-89c4-e24639d3f4ba.jpg?1793281380",manaCost:["2","G"]},{name:"Kodama's Reach",typeLine:"Sorcery \u2014 Arcane",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"90c423cc-1264-4067-9c50-e7c88c68ef2d",imageUrl:"https://cards.scryfall.io/normal/front/9/0/90c423cc-1264-4067-9c50-e7c88c68ef2d.jpg?1783904544",manaCost:["2","G"]},{name:"Rampant Growth",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"099c081d-06ae-4ca5-ab3b-f70d01509258",imageUrl:"https://cards.scryfall.io/normal/front/0/9/099c081d-06ae-4ca5-ab3b-f70d01509258.jpg?1793281421",manaCost:["1","G"]},{name:"Farseek",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"dde15e36-ad2d-4438-9b51-78a04bc80779",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dde15e36-ad2d-4438-9b51-78a04bc80779.jpg?1793281387",manaCost:["1","G"]},{name:"Nature's Lore",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"6a55cafa-cb5c-482c-b3c9-1b1f4f0c698d",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a55cafa-cb5c-482c-b3c9-1b1f4f0c698d.jpg?1793281413",manaCost:["1","G"]},{name:"Three Visits",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"99bf792f-963e-4509-8d3c-7db129c6a77f",imageUrl:"https://cards.scryfall.io/normal/front/9/9/99bf792f-963e-4509-8d3c-7db129c6a77f.jpg?1783903227",manaCost:["1","G"]},{name:"Harmonize",typeLine:"Sorcery",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"4e9c9e24-7f41-402c-b346-e553cee90c58",imageUrl:"https://cards.scryfall.io/normal/front/4/e/4e9c9e24-7f41-402c-b346-e553cee90c58.jpg?1793281397",manaCost:["2","G","G"]},{name:"Eternal Witness",typeLine:"Creature \u2014 Human Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"39704000-65d3-4d39-849e-a3b617376bbc",imageUrl:"https://cards.scryfall.io/normal/front/3/9/39704000-65d3-4d39-849e-a3b617376bbc.jpg?1783915632",manaCost:["1","G","G"]},{name:"Elvish Visionary",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"6d2f4a37-453f-4a2c-bfba-2d1227394c90",imageUrl:"https://cards.scryfall.io/normal/front/6/d/6d2f4a37-453f-4a2c-bfba-2d1227394c90.jpg?1785497604",manaCost:["1","G"]},{name:"Wood Elves",typeLine:"Creature \u2014 Elf Scout",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"2476e42b-b209-4207-8ed9-cb668f89b218",imageUrl:"https://cards.scryfall.io/normal/front/2/4/2476e42b-b209-4207-8ed9-cb668f89b218.jpg?1783902784",manaCost:["2","G"]},{name:"Sakura-Tribe Elder",typeLine:"Creature \u2014 Snake Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"7a8b1c49-8594-426d-b585-41140235bb0e",imageUrl:"https://cards.scryfall.io/normal/front/7/a/7a8b1c49-8594-426d-b585-41140235bb0e.jpg?1783903761",manaCost:["1","G"]},{name:"Beast Whisperer",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"daf4bcd2-3ae4-4803-9ea1-3bcc3de5ca59",imageUrl:"https://cards.scryfall.io/normal/front/d/a/daf4bcd2-3ae4-4803-9ea1-3bcc3de5ca59.jpg?1783912531",manaCost:["2","G","G"]},{name:"Guardian Project",typeLine:"Enchantment",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"5e45740f-a38a-4c73-9f81-0741aa98767b",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5e45740f-a38a-4c73-9f81-0741aa98767b.jpg?1793281390",manaCost:["3","G"]},{name:"Return of the Wildspeaker",typeLine:"Instant",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"2fa1dac5-51ba-403e-b48b-d2c0d23a8146",imageUrl:"https://cards.scryfall.io/normal/front/2/f/2fa1dac5-51ba-403e-b48b-d2c0d23a8146.jpg?1783904544",manaCost:["4","G"]},{name:"Heroic Intervention",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"2ed6abbe-3ec0-48a9-94ad-e62660a63de0",imageUrl:"https://cards.scryfall.io/normal/front/2/e/2ed6abbe-3ec0-48a9-94ad-e62660a63de0.jpg?1793281401",manaCost:["1","G"]},{name:"Krosan Grip",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d3571dee-7b90-4c0c-abc7-59b515ffa129",imageUrl:"https://cards.scryfall.io/normal/front/d/3/d3571dee-7b90-4c0c-abc7-59b515ffa129.jpg?1783927533",manaCost:["2","G"]},{name:"Nature's Claim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d24b6640-ef2f-4c92-beb3-afdf78f9c2d5",imageUrl:"https://cards.scryfall.io/normal/front/d/2/d24b6640-ef2f-4c92-beb3-afdf78f9c2d5.jpg?1783935517",manaCost:["G"]},{name:"Regrowth",typeLine:"Sorcery",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"d771fc5d-b9a1-4637-8241-3f54616b64af",imageUrl:"https://cards.scryfall.io/normal/front/d/7/d771fc5d-b9a1-4637-8241-3f54616b64af.jpg?1783933093",manaCost:["1","G"]},{name:"Sylvan Library",typeLine:"Enchantment",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"6ada256f-2e55-4c1f-b4d3-d7b10b498956",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ada256f-2e55-4c1f-b4d3-d7b10b498956.jpg?1783918436",manaCost:["1","G"]},{name:"Elvish Champion",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"ad42a3fd-21ae-49cf-b11d-3700835f2f96",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad42a3fd-21ae-49cf-b11d-3700835f2f96.jpg?1783943003",manaCost:["1","G","G"]},{name:"Elvish Warmaster",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"58da074a-a776-4e3f-be04-9e7f18320ae1",imageUrl:"https://cards.scryfall.io/normal/front/5/8/58da074a-a776-4e3f-be04-9e7f18320ae1.jpg?1783928215",manaCost:["1","G"]},{name:"Heritage Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"57948c65-4324-42bc-97ae-7cc700eb3817",imageUrl:"https://cards.scryfall.io/normal/front/5/7/57948c65-4324-42bc-97ae-7cc700eb3817.jpg?1783937566",manaCost:["G"]},{name:"Nettle Sentinel",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"3f290ed2-d1a8-4a90-a3a7-8240652dc109",imageUrl:"https://cards.scryfall.io/normal/front/3/f/3f290ed2-d1a8-4a90-a3a7-8240652dc109.jpg?1783935125",manaCost:["G"]},{name:"Wellwisher",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"19dbbecb-b4d0-49d2-b36e-58279e051c5c",imageUrl:"https://cards.scryfall.io/normal/front/1/9/19dbbecb-b4d0-49d2-b36e-58279e051c5c.jpg?1783936238",manaCost:["1","G"]},{name:"Elvish Piper",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1a8e47b9-6735-4e46-b3fd-ac69edc39745",imageUrl:"https://cards.scryfall.io/normal/front/1/a/1a8e47b9-6735-4e46-b3fd-ac69edc39745.jpg?1783935132",manaCost:["3","G"]},{name:"Joraga Treespeaker",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"leveler",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"1132218d-56cd-441e-9006-df3c50344491",imageUrl:"https://cards.scryfall.io/normal/front/1/1/1132218d-56cd-441e-9006-df3c50344491.jpg?1783941963",manaCost:["G"]},{name:"Llanowar Tribe",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"407c1b95-dc0c-4154-a441-fe25537df45c",imageUrl:"https://cards.scryfall.io/normal/front/4/0/407c1b95-dc0c-4154-a441-fe25537df45c.jpg?1783928313",manaCost:["G","G","G"]},{name:"Ezuri's Predation",typeLine:"Sorcery",colorIdentity:["G"],cmc:8,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"9a6cd6f6-ae6e-4a77-95ca-64c6882357d5",imageUrl:"https://cards.scryfall.io/normal/front/9/a/9a6cd6f6-ae6e-4a77-95ca-64c6882357d5.jpg?1783909607",manaCost:["5","G","G","G"]},{name:"Pathbreaker Ibex",typeLine:"Creature \u2014 Goat",colorIdentity:["G"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"4608ea44-e1b2-42de-a0a2-e6d6d24d89d0",imageUrl:"https://cards.scryfall.io/normal/front/4/6/4608ea44-e1b2-42de-a0a2-e6d6d24d89d0.jpg?1783936252",manaCost:["4","G","G"]},{name:"Overrun",typeLine:"Sorcery",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1d8e9cbb-8bf4-4a48-a58e-79deb3abdf7f",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8e9cbb-8bf4-4a48-a58e-79deb3abdf7f.jpg?1783909056",manaCost:["2","G","G","G"]},{name:"Tamiyo's Safekeeping",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fd4b7ee2-de65-4288-872d-486065a4f226",imageUrl:"https://cards.scryfall.io/normal/front/f/d/fd4b7ee2-de65-4288-872d-486065a4f226.jpg?1783923839",manaCost:["G"]},{name:"Brainstorm",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"banned",predh:"legal",tlr:"legal"},scryfallId:"1ede3080-8c47-48a0-b757-92c3fa91fac0",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ede3080-8c47-48a0-b757-92c3fa91fac0.jpg?1793281332",manaCost:["U"]},{name:"Ponder",typeLine:"Sorcery",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"banned",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"0cb673af-dae0-478c-a5d3-b697338f6c0e",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0cb673af-dae0-478c-a5d3-b697338f6c0e.jpg?1793281344",manaCost:["U"]},{name:"Preordain",typeLine:"Sorcery",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"dd29a0e5-c1de-4e8a-8866-715e9f9cde1f",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd29a0e5-c1de-4e8a-8866-715e9f9cde1f.jpg?1783907099",manaCost:["U"]},{name:"Opt",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"bbc99a51-1501-4525-a3cc-f48249b64bed",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bbc99a51-1501-4525-a3cc-f48249b64bed.jpg?1783907102",manaCost:["U"]},{name:"Rhystic Study",typeLine:"Enchantment",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"banned",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b.jpg?1783919146",manaCost:["2","U"]},{name:"Mystic Remora",typeLine:"Enchantment",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"banned",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"40140991-cffa-4b52-9a25-37e9a8aa9ddd",imageUrl:"https://cards.scryfall.io/normal/front/4/0/40140991-cffa-4b52-9a25-37e9a8aa9ddd.jpg?1783918491",manaCost:["U"]},{name:"Swan Song",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"83d0b761-d694-4232-9f40-5bd8c82a05f1",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83d0b761-d694-4232-9f40-5bd8c82a05f1.jpg?1783906053",manaCost:["U"]},{name:"Pongify",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"299aa687-97a4-4fdd-8e73-2069e20fae43",imageUrl:"https://cards.scryfall.io/normal/front/2/9/299aa687-97a4-4fdd-8e73-2069e20fae43.jpg?1793111884",manaCost:["U"]},{name:"Rapid Hybridization",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"ccda5bda-5afd-4548-bd48-12c780bfa68b",imageUrl:"https://cards.scryfall.io/normal/front/c/c/ccda5bda-5afd-4548-bd48-12c780bfa68b.jpg?1783903791",manaCost:["U"]},{name:"Cyclonic Rift",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe",imageUrl:"https://cards.scryfall.io/normal/front/d/f/dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe.jpg?1783913339",manaCost:["1","U"]},{name:"Mulldrifter",typeLine:"Creature \u2014 Elemental",colorIdentity:["U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"not_legal"},scryfallId:"3de308cc-14ac-407e-99e7-568572ecd0e7",imageUrl:"https://cards.scryfall.io/normal/front/3/d/3de308cc-14ac-407e-99e7-568572ecd0e7.jpg?1783904564",manaCost:["4","U"]},{name:"Talrand, Sky Summoner",typeLine:"Legendary Creature \u2014 Merfolk Wizard",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"1be3ed47-072e-481a-b3d9-dc232ac4b24f",imageUrl:"https://cards.scryfall.io/normal/front/1/b/1be3ed47-072e-481a-b3d9-dc232ac4b24f.jpg?1783911937",manaCost:["2","U","U"]},{name:"Reconnaissance Mission",typeLine:"Enchantment",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"9fdd83d4-b473-498f-b45e-174f025e1259",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fdd83d4-b473-498f-b45e-174f025e1259.jpg?1783903238",manaCost:["2","U","U"]},{name:"Fierce Guardianship",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"banned"},scryfallId:"f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc",imageUrl:"https://cards.scryfall.io/normal/front/f/7/f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc.jpg?1783915698",manaCost:["2","U"]},{name:"Memory Lapse",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"30202613-d05f-4f47-af97-d0b75ccac293",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30202613-d05f-4f47-af97-d0b75ccac293.jpg?1783937610",manaCost:["1","U"]},{name:"Impulse",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"3ec50625-5e14-4fd0-9a96-86f195342695",imageUrl:"https://cards.scryfall.io/normal/front/3/e/3ec50625-5e14-4fd0-9a96-86f195342695.jpg?1783918491",manaCost:["1","U"]},{name:"Demonic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"restricted",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"banned",pauper:"not_legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"banned"},scryfallId:"a24b4cb6-cebb-428b-8654-74347a6a8d63",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a24b4cb6-cebb-428b-8654-74347a6a8d63.jpg?1783915679",manaCost:["1","B"]},{name:"Vampiric Tutor",typeLine:"Instant",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"restricted",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"banned",pauper:"not_legal",vintage:"restricted",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"banned",predh:"legal",tlr:"banned"},scryfallId:"34a0203f-9cce-43a4-9cb7-8ce6647895cd",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34a0203f-9cce-43a4-9cb7-8ce6647895cd.jpg?1796038383",manaCost:["B"]},{name:"Phyrexian Arena",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"0784b6f0-9ebf-43d2-ba0f-a6bc93ba0c48",imageUrl:"https://cards.scryfall.io/normal/front/0/7/0784b6f0-9ebf-43d2-ba0f-a6bc93ba0c48.jpg?1783909072",manaCost:["1","B","B"]},{name:"Night's Whisper",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"8c8f954b-0da2-412c-ad7a-86225bb330ea",imageUrl:"https://cards.scryfall.io/normal/front/8/c/8c8f954b-0da2-412c-ad7a-86225bb330ea.jpg?1793197480",manaCost:["1","B"]},{name:"Sign in Blood",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"b89d9372-8682-4a61-a003-8bccfbb6cbb4",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b89d9372-8682-4a61-a003-8bccfbb6cbb4.jpg?1783909613",manaCost:["B","B"]},{name:"Read the Bones",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f411a143-2580-4358-b46e-d390cdba965f",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f411a143-2580-4358-b46e-d390cdba965f.jpg?1783908713",manaCost:["2","B"]},{name:"Toxic Deluge",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"1df2c2a6-94a9-4365-9bd5-dd5f2854c562",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1df2c2a6-94a9-4365-9bd5-dd5f2854c562.jpg?1793023039",manaCost:["2","B"]},{name:"Feed the Swarm",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"2246c098-1071-4cc3-a60a-802406e2827b",imageUrl:"https://cards.scryfall.io/normal/front/2/2/2246c098-1071-4cc3-a60a-802406e2827b.jpg?1783904770",manaCost:["1","B"]},{name:"Deadly Rollick",typeLine:"Instant",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"banned",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"0e13f735-54fa-42b6-aea4-ced33811d7d4",imageUrl:"https://cards.scryfall.io/normal/front/0/e/0e13f735-54fa-42b6-aea4-ced33811d7d4.jpg?1783915679",manaCost:["3","B"]},{name:"Viscera Seer",typeLine:"Creature \u2014 Vampire Wizard",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"f511830b-1c1f-4d30-aa5d-4314726d142e",imageUrl:"https://cards.scryfall.io/normal/front/f/5/f511830b-1c1f-4d30-aa5d-4314726d142e.jpg?1783903780",manaCost:["B"]},{name:"Village Rites",typeLine:"Instant",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"42ed35e9-51cd-468a-86a9-9412553cf50d",imageUrl:"https://cards.scryfall.io/normal/front/4/2/42ed35e9-51cd-468a-86a9-9412553cf50d.jpg?1783908135",manaCost:["B"]},{name:"Grave Pact",typeLine:"Enchantment",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"f5a4970b-2ba6-4c91-a301-369369cdf360",imageUrl:"https://cards.scryfall.io/normal/front/f/5/f5a4970b-2ba6-4c91-a301-369369cdf360.jpg?1783915673",manaCost:["1","B","B","B"]},{name:"Animate Dead",typeLine:"Enchantment \u2014 Aura",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"cc0c2bab-4392-4e7b-9d14-2901f4ffbae8",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc0c2bab-4392-4e7b-9d14-2901f4ffbae8.jpg?1783903787",manaCost:["1","B"]},{name:"Reanimate",typeLine:"Sorcery",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"banned",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"banned",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"368b6903-5fc4-43e7-bd44-46b8107c8bb4",imageUrl:"https://cards.scryfall.io/normal/front/3/6/368b6903-5fc4-43e7-bd44-46b8107c8bb4.jpg?1783909614",manaCost:["B"]},{name:"Gray Merchant of Asphodel",typeLine:"Creature \u2014 Zombie",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"00d001d0-fd29-4b7c-9d0e-9131b995f910",imageUrl:"https://cards.scryfall.io/normal/front/0/0/00d001d0-fd29-4b7c-9d0e-9131b995f910.jpg?1783909617",manaCost:["3","B","B"]},{name:"Bloodline Pretender",typeLine:"Artifact Creature \u2014 Shapeshifter",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"73f2d0bb-f6d6-4073-8959-31643f3b2bb6",imageUrl:"https://cards.scryfall.io/normal/front/7/3/73f2d0bb-f6d6-4073-8959-31643f3b2bb6.jpg?1783917119",manaCost:["3"]},{name:"Swords to Plowshares",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"4645eebf-c9fc-4ee7-b646-61dc1205b4b0",imageUrl:"https://cards.scryfall.io/normal/front/4/6/4645eebf-c9fc-4ee7-b646-61dc1205b4b0.jpg?1793111861",manaCost:["W"]},{name:"Path to Exile",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"cba7cf86-a9e7-4022-bb46-d9b0f136f3ca",imageUrl:"https://cards.scryfall.io/normal/front/c/b/cba7cf86-a9e7-4022-bb46-d9b0f136f3ca.jpg?1793197463",manaCost:["W"]},{name:"Wrath of God",typeLine:"Sorcery",colorIdentity:["W"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"1eac116d-bc78-4585-8b97-2775c3d0bdb4",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1eac116d-bc78-4585-8b97-2775c3d0bdb4.jpg?1793281330",manaCost:["2","W","W"]},{name:"Smothering Tithe",typeLine:"Enchantment",colorIdentity:["W"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"861b5889-0183-4bee-afeb-a4b2aa700a8e",imageUrl:"https://cards.scryfall.io/normal/front/8/6/861b5889-0183-4bee-afeb-a4b2aa700a8e.jpg?1783915712",manaCost:["3","W"]},{name:"Esper Sentinel",typeLine:"Artifact Creature \u2014 Human Soldier",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"f3537373-ef54-4578-9d05-6216420ee349",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3537373-ef54-4578-9d05-6216420ee349.jpg?1783926893",manaCost:["W"]},{name:"Generous Gift",typeLine:"Instant",colorIdentity:["W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"c3f9b454-97e9-4c77-b37a-e974221ae385",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3f9b454-97e9-4c77-b37a-e974221ae385.jpg?1783903247",manaCost:["2","W"]},{name:"Enlightened Tutor",typeLine:"Instant",colorIdentity:["W"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"1c9675fb-1a89-420f-aea8-50e0642f549c",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1c9675fb-1a89-420f-aea8-50e0642f549c.jpg?1783918516",manaCost:["W"]},{name:"Teferi's Protection",typeLine:"Instant",colorIdentity:["W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"483fa1cb-1e35-44f2-a143-98c0f107f5ca",imageUrl:"https://cards.scryfall.io/normal/front/4/8/483fa1cb-1e35-44f2-a143-98c0f107f5ca.jpg?1783921926",manaCost:["2","W"]},{name:"Lightning Bolt",typeLine:"Instant",colorIdentity:["R"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"banned",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"legal"},scryfallId:"7673784e-db4b-43a1-8d55-1bb9fc1e284f",imageUrl:"https://cards.scryfall.io/normal/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",manaCost:["R"]},{name:"Chaos Warp",typeLine:"Instant",colorIdentity:["R"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fb8d8106-b9bd-405c-886e-72fc301c65e1",imageUrl:"https://cards.scryfall.io/normal/front/f/b/fb8d8106-b9bd-405c-886e-72fc301c65e1.jpg?1787743253",manaCost:["2","R"]},{name:"Blasphemous Act",typeLine:"Sorcery",colorIdentity:["R"],cmc:9,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"7d4b1d44-126e-4987-9a9f-f0f9627a09cb",imageUrl:"https://cards.scryfall.io/normal/front/7/d/7d4b1d44-126e-4987-9a9f-f0f9627a09cb.jpg?1783903234",manaCost:["8","R"]},{name:"Jeska's Will",typeLine:"Sorcery",colorIdentity:["R"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"99e0c371-1024-4432-9fd9-3bc29c8d38e4",imageUrl:"https://cards.scryfall.io/normal/front/9/9/99e0c371-1024-4432-9fd9-3bc29c8d38e4.jpg?1783912996",manaCost:["2","R"]},{name:"Dockside Extortionist",typeLine:"Creature \u2014 Goblin Pirate",colorIdentity:["R"],cmc:2,layout:"normal",legalInCommander:!1,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"banned",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b.jpg?1783921889",manaCost:["1","R"]},{name:"Faithless Looting",typeLine:"Sorcery",colorIdentity:["R"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"fc019ffa-4461-4f3d-ab8d-e4d20e77ca0c",imageUrl:"https://cards.scryfall.io/normal/front/f/c/fc019ffa-4461-4f3d-ab8d-e4d20e77ca0c.jpg?1783903774",manaCost:["R"]},{name:"Growth Spiral",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"4e518ba7-371d-4996-bebb-9f618e02db63",imageUrl:"https://cards.scryfall.io/normal/front/4/e/4e518ba7-371d-4996-bebb-9f618e02db63.jpg?1793281444",manaCost:["G","U"]},{name:"Mystic Snake",typeLine:"Creature \u2014 Snake",colorIdentity:["G","U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"legal",predh:"legal",tlr:"not_legal"},scryfallId:"2d4bacd1-b602-4bcc-9aea-1229949a7d20",imageUrl:"https://cards.scryfall.io/normal/front/2/d/2d4bacd1-b602-4bcc-9aea-1229949a7d20.jpg?1783935114",manaCost:["1","G","U","U"]},{name:"Kruphix, God of Horizons",typeLine:"Legendary Enchantment Creature \u2014 God",colorIdentity:["G","U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"27427233-da58-45af-ade8-e0727929efaa",imageUrl:"https://cards.scryfall.io/normal/front/2/7/27427233-da58-45af-ade8-e0727929efaa.jpg?1783939404",manaCost:["3","G","U"]},{name:"Tatyova, Benthic Druid",typeLine:"Legendary Creature \u2014 Merfolk Druid",colorIdentity:["G","U"],cmc:5,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"eabc978a-0666-472d-bdc6-d4b29d29eca4",imageUrl:"https://cards.scryfall.io/normal/front/e/a/eabc978a-0666-472d-bdc6-d4b29d29eca4.jpg?1783909051",manaCost:["3","G","U"]},{name:"Pest Infestation",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"c9b8626d-d3d8-4460-9adf-112f48f173f6",imageUrl:"https://cards.scryfall.io/normal/front/c/9/c9b8626d-d3d8-4460-9adf-112f48f173f6.jpg?1783903762",manaCost:["X","X","G"]},{name:"Deathrite Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"banned",legacy:"banned",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"cfdb1c47-14be-491f-88b3-bed03489dbc5",imageUrl:"https://cards.scryfall.io/normal/front/c/f/cfdb1c47-14be-491f-88b3-bed03489dbc5.jpg?1783913292",manaCost:["BG"]},{name:"Grim Flayer",typeLine:"Creature \u2014 Human Warrior",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"b29e5af4-feb6-485a-a631-bfc42fa1b13a",imageUrl:"https://cards.scryfall.io/normal/front/b/2/b29e5af4-feb6-485a-a631-bfc42fa1b13a.jpg?1783909593",manaCost:["B","G"]},{name:"Meren of Clan Nel Toth",typeLine:"Legendary Creature \u2014 Human Shaman",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"508b1442-bf2c-4ad6-9bcf-bd894e081ab6",imageUrl:"https://cards.scryfall.io/normal/front/5/0/508b1442-bf2c-4ad6-9bcf-bd894e081ab6.jpg?1783907026",manaCost:["2","B","G"]},{name:"Glissa, the Traitor",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"legal",tlr:"legal"},scryfallId:"755e0fbf-4f00-4b05-a535-27e78e96d6b6",imageUrl:"https://cards.scryfall.io/normal/front/7/5/755e0fbf-4f00-4b05-a535-27e78e96d6b6.jpg?1783941371",manaCost:["B","G","G"]},{name:"Baleful Strix",typeLine:"Artifact Creature \u2014 Bird",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"not_legal",modern:"not_legal",legacy:"legal",pauper:"legal",vintage:"legal",penny:"not_legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"be8439e6-f779-49f0-806a-b04995697a6a",imageUrl:"https://cards.scryfall.io/normal/front/b/e/be8439e6-f779-49f0-806a-b04995697a6a.jpg?1783911902",manaCost:["U","B"]},{name:"Notion Thief",typeLine:"Creature \u2014 Human Rogue",colorIdentity:["B","U"],cmc:4,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"f675f509-4343-4568-96dd-265626cb6c2b",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f675f509-4343-4568-96dd-265626cb6c2b.jpg?1783929456",manaCost:["2","U","B"]},{name:"Tasigur, the Golden Fang",typeLine:"Legendary Creature \u2014 Human Shaman",colorIdentity:["B","G","U"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"175ad810-3cdd-43c7-99a9-8a2e8ad6dbae",imageUrl:"https://cards.scryfall.io/normal/front/1/7/175ad810-3cdd-43c7-99a9-8a2e8ad6dbae.jpg?1783907079",manaCost:["5","B"]},{name:"Muldrotha, the Gravetide",typeLine:"Legendary Creature \u2014 Elemental Avatar",colorIdentity:["B","G","U"],cmc:6,layout:"normal",legalInCommander:!0,legalities:{standard:"legal",future:"legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"legal",brawl:"legal",competitivebrawl:"legal",alchemy:"legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"not_legal"},scryfallId:"705b4d97-2f50-47f7-9053-d748f4337553",imageUrl:"https://cards.scryfall.io/normal/front/7/0/705b4d97-2f50-47f7-9053-d748f4337553.jpg?1783904538",manaCost:["3","B","G","U"]},{name:"Sultai Charm",typeLine:"Instant",colorIdentity:["B","G","U"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"legal",timeless:"legal",gladiator:"legal",pioneer:"legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"legal",competitivebrawl:"legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"72af6c1f-33a0-4e02-95b7-74ecaa6a6d87",imageUrl:"https://cards.scryfall.io/normal/front/7/2/72af6c1f-33a0-4e02-95b7-74ecaa6a6d87.jpg?1783921405",manaCost:["B","G","U"]},{name:"Kaya's Guile",typeLine:"Instant",colorIdentity:["B","W"],cmc:3,layout:"normal",legalInCommander:!0,legalities:{standard:"not_legal",future:"not_legal",historic:"not_legal",timeless:"not_legal",gladiator:"not_legal",pioneer:"not_legal",modern:"legal",legacy:"legal",pauper:"not_legal",vintage:"legal",penny:"legal",commander:"legal",oathbreaker:"legal",standardbrawl:"not_legal",brawl:"not_legal",competitivebrawl:"not_legal",alchemy:"not_legal",paupercommander:"not_legal",duel:"legal",oldschool:"not_legal",premodern:"not_legal",predh:"not_legal",tlr:"legal"},scryfallId:"179bd74b-c458-49d6-90ac-6075454e43dd",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179bd74b-c458-49d6-90ac-6075454e43dd.jpg?1783933081",manaCost:["1","W","B"]}];var Cy="symbols";function Ki(e){return`cards/${e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}.jpg`}var Sy=ky.map(e=>({...e,imageUrl:Ki(e.name)})),rw=8,lw=150,Iy=async e=>{await new Promise(a=>setTimeout(a,lw));let t=xn(e);return{kind:"ok",results:Sy.filter(a=>a.name.toLowerCase().includes(t)).slice(0,rw).map((a,n)=>({cardId:n+1,namePrimary:a.name}))}};function au(e){let t=Sy.find(a=>a.name===e);return t?{status:"ok",card:t}:{status:"not-found"}}async function Ly(e){return Object.fromEntries(e.map(t=>[t,au(t)]))}var Dy=[{id:"demo-card-1",name:"Thranduil, the Elvenking",quantity:1,zone:"comandante",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a5e6ce576a18-nahbe-14lpz-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Thranduil, the Elvenking",enrichment:{name:"Thranduil, the Elvenking",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"fe2fe8fa-3b99-44c1-bab9-922e5c864952",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2fe8fa-3b99-44c1-bab9-922e5c864952.jpg?1784377043"},enrichmentStatus:"ok"},{id:"demo-card-2",name:"Dawnhand Dissident",quantity:1,zone:"mainDeck",pageLowestPrice:2.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c3178a824f-n5dg4-34lc6-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["B"],pageNamePt:"Dawnhand Dissident",enrichment:{name:"Dawnhand Dissident",typeLine:"Creature \u2014 Elf Warlock",colorIdentity:["B"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6ac1f765-f348-4813-88dc-26376e0f3f33",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6ac1f765-f348-4813-88dc-26376e0f3f33.jpg?1783904467"},enrichmentStatus:"ok"},{id:"demo-card-3",name:"Fyndhorn Elves",quantity:1,zone:"mainDeck",pageLowestPrice:12.72,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db19d576c5-pa1v2-m1asz-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Fyndhorn",enrichment:{name:"Fyndhorn Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"450744cf-7eba-491b-97b0-ca80c6368bbb",imageUrl:"https://cards.scryfall.io/normal/front/4/5/450744cf-7eba-491b-97b0-ca80c6368bbb.jpg?1783928794"},enrichmentStatus:"ok"},{id:"demo-card-4",name:"Llanowar Elves",quantity:1,zone:"mainDeck",pageLowestPrice:.96,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176b3c7234-84n3j-mgl3x-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos de Llanowar",enrichment:{name:"Llanowar Elves",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6a0b230b-d391-4998-a3f7-7b158a0ec2cd",imageUrl:"https://cards.scryfall.io/normal/front/6/a/6a0b230b-d391-4998-a3f7-7b158a0ec2cd.jpg?1783909057"},enrichmentStatus:"ok"},{id:"demo-card-5",name:"Elvish Mystic",quantity:1,zone:"mainDeck",pageLowestPrice:1.83,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd91dc56523-83j79-rz270-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["G"],pageNamePt:"M\xEDstico \xC9lfico",enrichment:{name:"Elvish Mystic",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"08b9a296-3b76-4f8f-9d71-7c9af92bb3b4",imageUrl:"https://cards.scryfall.io/normal/front/0/8/08b9a296-3b76-4f8f-9d71-7c9af92bb3b4.jpg?1785647413"},enrichmentStatus:"ok"},{id:"demo-card-6",name:"Quirion Ranger",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db2488f455-d0zf6-umfa2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["G"],pageNamePt:"Patrulheiro Quirion",enrichment:{name:"Quirion Ranger",typeLine:"Creature \u2014 Elf Ranger",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"320fdf89-e158-41c5-b0bf-fee9dec36a75",imageUrl:"https://cards.scryfall.io/normal/front/3/2/320fdf89-e158-41c5-b0bf-fee9dec36a75.jpg?1783926781"},enrichmentStatus:"ok"},{id:"demo-card-7",name:"Devoted Druid",quantity:1,zone:"mainDeck",pageLowestPrice:5.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68bbac398-9cnpj-a0etr-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida Devotado",enrichment:{name:"Devoted Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"22589a81-3ea8-4e78-98c9-c015e7539cf9",imageUrl:"https://cards.scryfall.io/normal/front/2/2/22589a81-3ea8-4e78-98c9-c015e7539cf9.jpg?1783904550"},enrichmentStatus:"ok"},{id:"demo-card-8",name:"Incubation Druid",quantity:1,zone:"mainDeck",pageLowestPrice:3.38,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d23566f82-63k1j-tmajh-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Druida da Incuba\xE7\xE3o",enrichment:{name:"Incubation Druid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d",imageUrl:"https://cards.scryfall.io/normal/front/b/3/b3d8c95e-09b9-46d6-80e9-95adb2c2ea9d.jpg?1783917139"},enrichmentStatus:"ok"},{id:"demo-card-9",name:"Iron-Shield Elf",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695c317e2fabd-d5821-xyzr0-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Iron-Shield Elf",enrichment:{name:"Iron-Shield Elf",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9e0140b2-0185-4adb-b365-2611ce89a0e2",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9e0140b2-0185-4adb-b365-2611ce89a0e2.jpg?1783904461"},enrichmentStatus:"ok"},{id:"demo-card-10",name:"Muse Seeker",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d3f32a50749-v0ear-b7k3v-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Muse Seeker",enrichment:{name:"Muse Seeker",typeLine:"Creature \u2014 Elf Wizard",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"71cb4a6b-b500-4b28-bcdb-ec4188242f39",imageUrl:"https://cards.scryfall.io/normal/front/7/1/71cb4a6b-b500-4b28-bcdb-ec4188242f39.jpg?1783903688"},enrichmentStatus:"ok"},{id:"demo-card-11",name:"Priest of Titania",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66312e3d6622b-kmot7-16n0h-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Sacerdote de Tit\xE2nia",enrichment:{name:"Priest of Titania",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"eb11921b-1b28-483f-a707-4de21a6daa31",imageUrl:"https://cards.scryfall.io/normal/front/e/b/eb11921b-1b28-483f-a707-4de21a6daa31.jpg?1783911212"},enrichmentStatus:"ok"},{id:"demo-card-12",name:"Woodland Weavemaster",quantity:1,zone:"mainDeck",pageLowestPrice:.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6910417af8f-283uy-i6q58-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Woodland Weavemaster",enrichment:{name:"Woodland Weavemaster",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"fe2b4bcf-56de-44d3-83af-aeb27f82c25e",imageUrl:"https://cards.scryfall.io/normal/front/f/e/fe2b4bcf-56de-44d3-83af-aeb27f82c25e.jpg?1785237990"},enrichmentStatus:"ok"},{id:"demo-card-13",name:"Elvish Harbinger",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db167564a9-tkw4f-5px6g-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Anunciadora \xC9lfica",enrichment:{name:"Elvish Harbinger",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"78db70ff-f68c-474a-9785-12a71be4f699",imageUrl:"https://cards.scryfall.io/normal/front/7/8/78db70ff-f68c-474a-9785-12a71be4f699.jpg?1783938774"},enrichmentStatus:"ok"},{id:"demo-card-14",name:"Elvish Archdruid",quantity:1,zone:"mainDeck",pageLowestPrice:3.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/6721757b8e260-zeb93-wyxj2-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Arqueodruida Elfo",enrichment:{name:"Elvish Archdruid",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"006ff5a3-355b-4a7d-b402-bb3c8d32a585",imageUrl:"https://cards.scryfall.io/normal/front/0/0/006ff5a3-355b-4a7d-b402-bb3c8d32a585.jpg?1785497593"},enrichmentStatus:"ok"},{id:"demo-card-15",name:"Timberwatch Elf",quantity:1,zone:"mainDeck",pageLowestPrice:11.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479837/600ff139e7086-r75oz-qlb4o-2041509598600ff139e70e5.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Elfo Vigia dos Pinheiros",enrichment:{name:"Timberwatch Elf",typeLine:"Creature \u2014 Elf",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"38807f17-1cf2-4736-ad10-df6c8b1a9f55",imageUrl:"https://cards.scryfall.io/normal/front/3/8/38807f17-1cf2-4736-ad10-df6c8b1a9f55.jpg?1783928309"},enrichmentStatus:"ok"},{id:"demo-card-16",name:"Ezuri, Renegade Leader",quantity:1,zone:"mainDeck",pageLowestPrice:29.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/179141/5f42440dc788f-xocme8-50v8tr-a3c65c2974270fd093ee8a9bf8ae7d0b.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Ezuri, L\xEDder Renegado",enrichment:{name:"Ezuri, Renegade Leader",typeLine:"Legendary Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"8a448dbf-08a1-4145-a4b2-0265cc9f2e53",imageUrl:"https://cards.scryfall.io/normal/front/8/a/8a448dbf-08a1-4145-a4b2-0265cc9f2e53.jpg?1783935094"},enrichmentStatus:"ok"},{id:"demo-card-17",name:"Glissa Sunslayer",quantity:1,zone:"mainDeck",pageLowestPrice:5.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68dbcdef8-pwxiz-xae2c-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Glissa, Matadora do Sol",enrichment:{name:"Glissa Sunslayer",typeLine:"Legendary Creature \u2014 Phyrexian Zombie Elf",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"682b1b62-338a-49d1-9d4e-2d8ee2e6fc76",imageUrl:"https://cards.scryfall.io/normal/front/6/8/682b1b62-338a-49d1-9d4e-2d8ee2e6fc76.jpg?1783904544"},enrichmentStatus:"ok"},{id:"demo-card-18",name:"Marwyn, the Nurturer",quantity:1,zone:"mainDeck",pageLowestPrice:22.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480610/672176d57b0e4-w7jr0-6ylq1-e37e6557e459e605f8d4672dda00b16d.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Marwyn, a Nutriz",enrichment:{name:"Marwyn, the Nurturer",typeLine:"Legendary Creature \u2014 Elf Druid",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"aad61d99-5c8e-47b7-ab1a-e70905f59205",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aad61d99-5c8e-47b7-ab1a-e70905f59205.jpg?1783928311"},enrichmentStatus:"ok"},{id:"demo-card-19",name:"Imperious Perfect",quantity:1,zone:"mainDeck",pageLowestPrice:1.02,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480138/637d14286ecf8-dj1ca-g2mfk-876114171637d14286ed45.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Perfeita Imperiosa",enrichment:{name:"Imperious Perfect",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"83b4a09f-ea53-42b4-a41a-4299192a6fd3",imageUrl:"https://cards.scryfall.io/normal/front/8/3/83b4a09f-ea53-42b4-a41a-4299192a6fd3.jpg?1783908890"},enrichmentStatus:"ok"},{id:"demo-card-20",name:"Reclamation Sage",quantity:1,zone:"mainDeck",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545fc08375-5l0gb-sfnym-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"S\xE1bio da Reivindica\xE7\xE3o",enrichment:{name:"Reclamation Sage",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1918ea65-ab7f-4d40-97fd-a656c892a2a1",imageUrl:"https://cards.scryfall.io/normal/front/1/9/1918ea65-ab7f-4d40-97fd-a656c892a2a1.jpg?1783909055"},enrichmentStatus:"ok"},{id:"demo-card-21",name:"Greenhilt Trainee",quantity:1,zone:"mainDeck",pageLowestPrice:.08,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/176/626c500404cb0-wxy8r-xjk69-62069934626c500404cfa.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Aprendiz de Punho Verde",enrichment:{name:"Greenhilt Trainee",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"370f8ef5-c809-43cc-903a-077fad33cd30",imageUrl:"https://cards.scryfall.io/normal/front/3/7/370f8ef5-c809-43cc-903a-077fad33cd30.jpg?1783941301"},enrichmentStatus:"ok"},{id:"demo-card-22",name:"Jarad, Golgari Lich Lord",quantity:1,zone:"mainDeck",pageLowestPrice:2.51,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc3d4d988-vq1kh-dof0e-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","B","G","G"],pageNamePt:"Jarad, Senhor Lich dos Golgari",enrichment:{name:"Jarad, Golgari Lich Lord",typeLine:"Legendary Creature \u2014 Zombie Elf",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"6870b355-e53d-4fa2-887b-0f0445bcd9c5",imageUrl:"https://cards.scryfall.io/normal/front/6/8/6870b355-e53d-4fa2-887b-0f0445bcd9c5.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-23",name:"Lathril, Blade of the Elves",quantity:1,zone:"mainDeck",pageLowestPrice:6,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480601/672545c2ef3bb-a8jns-iu4rq-f470ea843f79786b646179a35f39cf66.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Lathril, Espada dos Elfos",enrichment:{name:"Lathril, Blade of the Elves",typeLine:"Legendary Creature \u2014 Elf Noble",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"8d4e5480-a287-4a25-b855-a26dae555b1c",imageUrl:"https://cards.scryfall.io/normal/front/8/d/8d4e5480-a287-4a25-b855-a26dae555b1c.jpg?1783909053"},enrichmentStatus:"ok"},{id:"demo-card-24",name:"Immaculate Magistrate",quantity:1,zone:"mainDeck",pageLowestPrice:2.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479823/5f9aded88f53c-awem6-uf89w-5669286755f9aded88f583.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Magistrado Imaculado",enrichment:{name:"Immaculate Magistrate",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d9208db8-1ba5-4f9c-90a4-03e377ae6f86",imageUrl:"https://cards.scryfall.io/normal/front/d/9/d9208db8-1ba5-4f9c-90a4-03e377ae6f86.jpg?1783928793"},enrichmentStatus:"ok"},{id:"demo-card-25",name:"Shadowheart, Dark Justiciar",quantity:1,zone:"mainDeck",pageLowestPrice:1.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479911/6287b7f6f048f-qz01e-jz6pw-18795836056287b7f6f04e1.jpg",pageManaCostSymbols:["3","B"],pageNamePt:"Sombralma, Justiciar Sombria",enrichment:{name:"Shadowheart, Dark Justiciar",typeLine:"Legendary Creature \u2014 Human Elf Cleric",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"13a0913d-776b-4ef8-adef-8861349df2b5",imageUrl:"https://cards.scryfall.io/normal/front/1/3/13a0913d-776b-4ef8-adef-8861349df2b5.jpg?1783922752"},enrichmentStatus:"ok"},{id:"demo-card-26",name:"Yeva, Nature's Herald",quantity:1,zone:"mainDeck",pageLowestPrice:3.8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480402/6578ede2d4034-5lgtr-5wd30-9acbf35a50f4c1ad14351c9f25b1e71c.jpg",pageManaCostSymbols:["2","G","G"],pageNamePt:"Yeva, Arauto da Natureza",enrichment:{name:"Yeva, Nature's Herald",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"67ff9ba3-cd2b-4970-b4da-22104b10a4a4",imageUrl:"https://cards.scryfall.io/normal/front/6/7/67ff9ba3-cd2b-4970-b4da-22104b10a4a4.jpg?1783913297"},enrichmentStatus:"ok"},{id:"demo-card-27",name:"Underrealm Lich",quantity:1,zone:"mainDeck",pageLowestPrice:12.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480400/65b043858c8e4-vj8a3-go1q7-bfea4236c6d6078eec442ec802605fc9.jpg",pageManaCostSymbols:["3","B","G"],pageNamePt:"Lich do Reino Subterr\xE2neo",enrichment:{name:"Underrealm Lich",typeLine:"Creature \u2014 Zombie Elf Shaman",colorIdentity:["B","G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"30c94b1b-35be-4c98-b279-80d95b28201e",imageUrl:"https://cards.scryfall.io/normal/front/3/0/30c94b1b-35be-4c98-b279-80d95b28201e.jpg?1783912513"},enrichmentStatus:"ok"},{id:"demo-card-28",name:"Maralen, Fae Ascendant",quantity:1,zone:"mainDeck",pageLowestPrice:1.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696007ac0366e-69j2v-s063z-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","B","G","U"],pageNamePt:"Maralen, Fae Ascendant",enrichment:{name:"Maralen, Fae Ascendant",typeLine:"Legendary Creature \u2014 Elf Faerie Noble",colorIdentity:["B","G","U"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"c50f5408-5b5c-41dc-807e-136233403a09",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c50f5408-5b5c-41dc-807e-136233403a09.jpg?1783904406"},enrichmentStatus:"ok"},{id:"demo-card-29",name:"Selfless Safewright",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d7295dcea9-rvxkh-yi75r-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["3","G","G"],pageNamePt:"Selfless Safewright",enrichment:{name:"Selfless Safewright",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"ac95b1c3-9eb2-4f80-bb32-72b36817d622",imageUrl:"https://cards.scryfall.io/normal/front/a/c/ac95b1c3-9eb2-4f80-bb32-72b36817d622.jpg?1783904421"},enrichmentStatus:"ok"},{id:"demo-card-30",name:"Disciple of Freyalise",quantity:1,zone:"mainDeck",pageLowestPrice:10.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664e55891239a-s6ueb-fpbyx-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["3","G","G","G"],pageNamePt:"Disc\xEDpula de Freyalise",enrichment:{name:"Disciple of Freyalise // Garden of Freyalise",typeLine:"Creature \u2014 Elf Druid // Land",colorIdentity:["G"],cmc:6,layout:"modal_dfc",legalInCommander:!0,scryfallId:"a8e9ea5a-5e10-4b77-baef-0352ff035483",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e9ea5a-5e10-4b77-baef-0352ff035483.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-31",name:"Thranduil, Sindarin Liege // Silvan Rally",quantity:1,zone:"mainDeck",pageLowestPrice:.66,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6bc1b255414-57fxh-jhilr-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","GU","GU","1","GU","GU"],pageNamePt:"Thranduil, Sindarin Liege // Silvan Rally",enrichment:{name:"Thranduil, Sindarin Liege // Silvan Rally",typeLine:"Legendary Creature \u2014 Elf Noble // Sorcery \u2014 Adventure",colorIdentity:["G","U"],cmc:4,layout:"adventure",legalInCommander:!0,scryfallId:"481870ee-d1f7-421b-86e1-570ea933bbbc",imageUrl:"https://cards.scryfall.io/normal/front/4/8/481870ee-d1f7-421b-86e1-570ea933bbbc.jpg?1785412747"},enrichmentStatus:"ok"},{id:"demo-card-32",name:"Tyvar, Jubilant Brawler",quantity:1,zone:"mainDeck",pageLowestPrice:12.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480158/63d3ad9f1ff41-vsiet-datmu-95760902263d3ad9f1ff8c.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Tyvar, Lutador Jubiloso",enrichment:{name:"Tyvar, Jubilant Brawler",typeLine:"Legendary Planeswalker \u2014 Tyvar",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"66605fe1-9a20-4c95-b53e-1249cedb978b",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66605fe1-9a20-4c95-b53e-1249cedb978b.jpg?1783917995"},enrichmentStatus:"ok"},{id:"demo-card-33",name:"Louisoix's Sacrifice",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480676/683601d96fff3-7lkvi-3mvya-4367d22280db62c2ddd45a0a84121d3e.jpg",pageManaCostSymbols:["U"],pageNamePt:"Louisoix's Sacrifice",enrichment:{name:"Louisoix's Sacrifice",typeLine:"Instant",colorIdentity:["U"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"4a6976f2-0bd5-449a-8fcf-f5a732ce22c1",imageUrl:"https://cards.scryfall.io/normal/front/4/a/4a6976f2-0bd5-449a-8fcf-f5a732ce22c1.jpg?1783906634"},enrichmentStatus:"ok"},{id:"demo-card-34",name:"Revitalizing Repast",quantity:1,zone:"mainDeck",pageLowestPrice:1.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/664f9468cadea-r9h3z-t42cp-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["BG"],pageNamePt:"Refei\xE7\xE3o Revitalizante",enrichment:{name:"Revitalizing Repast // Old-Growth Grove",typeLine:"Instant // Land",colorIdentity:["B","G"],cmc:1,layout:"modal_dfc",legalInCommander:!0,scryfallId:"03522b6b-31ec-4126-8885-5dbb2248688b",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03522b6b-31ec-4126-8885-5dbb2248688b.jpg?1783911227"},enrichmentStatus:"ok"},{id:"demo-card-35",name:"Reclaim",quantity:1,zone:"mainDeck",pageLowestPrice:.09,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/44411/6307ce500bd0b-o8c2g-i0x5w-9060405716307ce500bd52.jpg",pageManaCostSymbols:["G"],pageNamePt:"Restituir",enrichment:{name:"Reclaim",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9",imageUrl:"https://cards.scryfall.io/normal/front/8/8/88f3c600-66f1-4a5e-ba4f-61e9f7f7a1d9.jpg?1783938318"},enrichmentStatus:"ok"},{id:"demo-card-36",name:"Golgari Charm",quantity:1,zone:"mainDeck",pageLowestPrice:.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db323c213d-kmw70-hpi54-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Amuleto Golgari",enrichment:{name:"Golgari Charm",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"9d467e61-bbec-4cea-bd5d-f10555910c9d",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9d467e61-bbec-4cea-bd5d-f10555910c9d.jpg?1783933777"},enrichmentStatus:"ok"},{id:"demo-card-37",name:"Arcane Denial",quantity:1,zone:"mainDeck",pageLowestPrice:9.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b115af25b3-rl2h5-cqist-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Contradi\xE7\xE3o Arcana",enrichment:{name:"Arcane Denial",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"5eb843ef-b223-40d0-a461-54b16d188d0e",imageUrl:"https://cards.scryfall.io/normal/front/5/e/5eb843ef-b223-40d0-a461-54b16d188d0e.jpg?1783903242"},enrichmentStatus:"ok"},{id:"demo-card-38",name:"Counterspell",quantity:1,zone:"mainDeck",pageLowestPrice:8.81,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66df474525acc-6ejt7-ag1t9-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["U","U"],pageNamePt:"Contram\xE1gica",enrichment:{name:"Counterspell",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4f616706-ec97-4923-bb1e-11a69fbaa1f8",imageUrl:"https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630"},enrichmentStatus:"ok"},{id:"demo-card-39",name:"Abrupt Decay",quantity:1,zone:"mainDeck",pageLowestPrice:6.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480450/660c491e03d24-q04s9-h7xc8-eb39f987dd81dad7a11eb7db0dd02d75.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Degenera\xE7\xE3o Abrupta",enrichment:{name:"Abrupt Decay",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a8e328c6-3a84-49cf-a1a3-1d1e5373d274",imageUrl:"https://cards.scryfall.io/normal/front/a/8/a8e328c6-3a84-49cf-a1a3-1d1e5373d274.jpg?1783936626"},enrichmentStatus:"ok"},{id:"demo-card-40",name:"Exsanguinate",quantity:1,zone:"mainDeck",pageLowestPrice:3.44,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480715/6823d1f67b855-974zb-2oxwc-c330b688aa6ead9ce06d5c2d17830024.jpg",pageManaCostSymbols:["X","B","B"],pageNamePt:"Dessangrar",enrichment:{name:"Exsanguinate",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"f11d7311-4066-4a5d-ba28-9857fa707a0b",imageUrl:"https://cards.scryfall.io/normal/front/f/1/f11d7311-4066-4a5d-ba28-9857fa707a0b.jpg?1783909073"},enrichmentStatus:"ok"},{id:"demo-card-41",name:"Mana Leak",quantity:1,zone:"mainDeck",pageLowestPrice:.49,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b5d71e7bc14-stxrd-r2w9s-198835229162b5d71e7bc5b.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Fuga de Mana",enrichment:{name:"Mana Leak",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"179236d9-6fe2-4db6-bdfb-f851e8d531a2",imageUrl:"https://cards.scryfall.io/normal/front/1/7/179236d9-6fe2-4db6-bdfb-f851e8d531a2.jpg?1783921915"},enrichmentStatus:"ok"},{id:"demo-card-42",name:"Midnight Tilling",quantity:1,zone:"mainDeck",pageLowestPrice:.1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/695eabd973a33-6rsg3-te8vf-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Midnight Tilling",enrichment:{name:"Midnight Tilling",typeLine:"Instant",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"c5112bbf-752c-41e7-9c61-4c81e6a77463",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c5112bbf-752c-41e7-9c61-4c81e6a77463.jpg?1783904434"},enrichmentStatus:"ok"},{id:"demo-card-43",name:"Negate",quantity:1,zone:"mainDeck",pageLowestPrice:.05,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480900/69962818158ac-trmja-qbvey-80df8cb6bc679d01878360ae57f00e66.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Negar",enrichment:{name:"Negate",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"52d58fe4-6070-4022-9cd7-c35a11b44525",imageUrl:"https://cards.scryfall.io/normal/front/5/2/52d58fe4-6070-4022-9cd7-c35a11b44525.jpg?1783904112"},enrichmentStatus:"ok"},{id:"demo-card-44",name:"Lose Focus",quantity:1,zone:"mainDeck",pageLowestPrice:1.74,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b68ab209ecd-lcr49-j0mzw-210258255160b68ab209f24.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Perder o Foco",enrichment:{name:"Lose Focus",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"985bdb0c-ce6c-4506-8163-76f3b2fdf5fb",imageUrl:"https://cards.scryfall.io/normal/front/9/8/985bdb0c-ce6c-4506-8163-76f3b2fdf5fb.jpg?1783926877"},enrichmentStatus:"ok"},{id:"demo-card-45",name:"Tear Asunder",quantity:1,zone:"mainDeck",pageLowestPrice:2.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480784/686ec36d82091-dhybx-va6le-785a38bd45ce1afce3437167387b001b.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Rasgar em Dois",enrichment:{name:"Tear Asunder",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"e408c673-4a1f-45db-827a-75c501e1b3d6",imageUrl:"https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg?1783906030"},enrichmentStatus:"ok"},{id:"demo-card-46",name:"Grisly Salvage",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480679/67ddcc26a8e66-fknqr-gwvd4-e0248501cd708d1a01014ef6b176798c.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Salvamento Macabro",enrichment:{name:"Grisly Salvage",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"12a90f7a-28df-4017-b221-0e9234ff74a7",imageUrl:"https://cards.scryfall.io/normal/front/1/2/12a90f7a-28df-4017-b221-0e9234ff74a7.jpg?1783907026"},enrichmentStatus:"ok"},{id:"demo-card-47",name:"Spider-Sense",quantity:1,zone:"mainDeck",pageLowestPrice:5.85,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480791/68b895ff98723-g7pvb-y8crs-3d26f9e7d29eaf5309e20e3f9fb4ce8d.jpg",pageManaCostSymbols:["1","U"],pageNamePt:"Spider-Sense",enrichment:{name:"Spider-Sense",typeLine:"Instant",colorIdentity:["U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348"},enrichmentStatus:"ok"},{id:"demo-card-48",name:"Assassin's Trophy",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd9209b4d71-awurs-urlp8-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["B","G"],pageNamePt:"Trof\xE9u do Assassino",enrichment:{name:"Assassin's Trophy",typeLine:"Instant",colorIdentity:["B","G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03",imageUrl:"https://cards.scryfall.io/normal/front/a/a/aaf258fc-3ba4-4b83-bdbf-10a07e0b6c03.jpg?1783903757"},enrichmentStatus:"ok"},{id:"demo-card-49",name:"Dihada's Ploy",quantity:1,zone:"mainDeck",pageLowestPrice:.17,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479849/60b79e105afdd-tj2x0-98eo0-35850437960b79e105b036.jpg",pageManaCostSymbols:["1","U","B"],pageNamePt:"Ardil de Dihada",enrichment:{name:"Dihada's Ploy",typeLine:"Instant",colorIdentity:["B","U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9091e8dc-b546-4b74-9dc9-aef55f60d13a",imageUrl:"https://cards.scryfall.io/normal/front/9/0/9091e8dc-b546-4b74-9dc9-aef55f60d13a.jpg?1783926818"},enrichmentStatus:"ok"},{id:"demo-card-50",name:"Frantic Search",quantity:1,zone:"mainDeck",pageLowestPrice:8,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480850/690bc549c5d2b-a6gsn-ajns2-fe263100baf80c78de94db91c0de5646.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Busca Fren\xE9tica",enrichment:{name:"Frantic Search",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"d8c5e52d-57ae-464b-8860-7dd39ebfef64",imageUrl:"https://cards.scryfall.io/normal/front/d/8/d8c5e52d-57ae-464b-8860-7dd39ebfef64.jpg?1783904806"},enrichmentStatus:"ok"},{id:"demo-card-51",name:"Confusticate and Bebother",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6ce655afc1b-ckrh0-y3841-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Confusticate and Bebother",enrichment:{name:"Confusticate and Bebother",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9de48690-e5ae-495a-addf-305f1db7ec21",imageUrl:"https://cards.scryfall.io/normal/front/9/d/9de48690-e5ae-495a-addf-305f1db7ec21.jpg?1785496428"},enrichmentStatus:"ok"},{id:"demo-card-52",name:"Unwind",quantity:1,zone:"mainDeck",pageLowestPrice:3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/425127/5f42441739526-o9vz0f-qd1vfm-32bb90e8976aab5298d5da10fe66f21d.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Desenrolar",enrichment:{name:"Unwind",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"97da6607-9131-4f8b-8af3-63439a59b78b",imageUrl:"https://cards.scryfall.io/normal/front/9/7/97da6607-9131-4f8b-8af3-63439a59b78b.jpg?1783935018"},enrichmentStatus:"ok"},{id:"demo-card-53",name:"Dina's Guidance",quantity:1,zone:"mainDeck",pageLowestPrice:5.59,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480933/69d9428ee68d6-zdky5-thf8z-a15acc587a78ceec248d261d66bfbcfc.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Dina's Guidance",enrichment:{name:"Dina's Guidance",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"775c1e50-08a4-413f-ab0f-f1c2a79cfe94",imageUrl:"https://cards.scryfall.io/normal/front/7/7/775c1e50-08a4-413f-ab0f-f1c2a79cfe94.jpg?1783903646"},enrichmentStatus:"ok"},{id:"demo-card-54",name:"Buried Alive",quantity:1,zone:"mainDeck",pageLowestPrice:5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dacc66011e-e3y9j-mwlj2-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Enterrado Vivo",enrichment:{name:"Buried Alive",typeLine:"Sorcery",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"76878b19-2916-4f3f-bee5-20846bc9e2db",imageUrl:"https://cards.scryfall.io/normal/front/7/6/76878b19-2916-4f3f-bee5-20846bc9e2db.jpg?1783911216"},enrichmentStatus:"ok"},{id:"demo-card-55",name:"Eldritch Evolution",quantity:1,zone:"mainDeck",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480623/67802efc09f3a-jg2x9-2w3xr-09935ff09e9040d2364f5de8eec7de52.jpg",pageManaCostSymbols:["1","G","G"],pageNamePt:"Evolu\xE7\xE3o Arcana",enrichment:{name:"Eldritch Evolution",typeLine:"Sorcery",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"606caf13-c0d3-4a61-9a1a-32f13b6448ab",imageUrl:"https://cards.scryfall.io/normal/front/6/0/606caf13-c0d3-4a61-9a1a-32f13b6448ab.jpg?1783908101"},enrichmentStatus:"ok"},{id:"demo-card-56",name:"Beast Within",quantity:1,zone:"mainDeck",pageLowestPrice:5.24,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b5128bc0b4-0c49l-8x2y7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Fera Interior",enrichment:{name:"Beast Within",typeLine:"Instant",colorIdentity:["G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"400b43aa-c1d2-4435-b863-061f43889422",imageUrl:"https://cards.scryfall.io/normal/front/4/0/400b43aa-c1d2-4435-b863-061f43889422.jpg?1783903232"},enrichmentStatus:"ok"},{id:"demo-card-57",name:"Putrefy",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480887/695d68eb51314-l06ko-rcapj-325f23ee93bb1a428747f64e96c26bd0.jpg",pageManaCostSymbols:["1","B","G"],pageNamePt:"Putrificar",enrichment:{name:"Putrefy",typeLine:"Instant",colorIdentity:["B","G"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc",imageUrl:"https://cards.scryfall.io/normal/front/a/d/ad6ed9f1-2014-49e2-91c6-2b55c8d60cdc.jpg?1783904538"},enrichmentStatus:"ok"},{id:"demo-card-58",name:"Thirst for Discovery",quantity:1,zone:"mainDeck",pageLowestPrice:.39,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479876/6182cfc54c821-estij-s1h82-20362979276182cfc54c865.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Descoberta",enrichment:{name:"Thirst for Discovery",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"1ea179e9-9c0d-46c1-9ee8-60be68e1f79c",imageUrl:"https://cards.scryfall.io/normal/front/1/e/1ea179e9-9c0d-46c1-9ee8-60be68e1f79c.jpg?1783924880"},enrichmentStatus:"ok"},{id:"demo-card-59",name:"Windfall",quantity:1,zone:"mainDeck",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dac7cc5a3a-rbmz6-zxb2r-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sorte Inesperada",enrichment:{name:"Windfall",typeLine:"Sorcery",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ce7113b-08f7-4584-b65f-a7b5caa90c2f",imageUrl:"https://cards.scryfall.io/normal/front/9/c/9ce7113b-08f7-4584-b65f-a7b5caa90c2f.jpg?1783911933"},enrichmentStatus:"ok"},{id:"demo-card-60",name:"Thirst for Identity",quantity:1,zone:"mainDeck",pageLowestPrice:.13,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480880/696142e0663fe-4xvnb-crev4-9aab99d294da9fe38973a31997f5d726.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Thirst for Identity",enrichment:{name:"Thirst for Identity",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"c3949f8c-d1c5-45c2-80ed-a57f4f9af86e",imageUrl:"https://cards.scryfall.io/normal/front/c/3/c3949f8c-d1c5-45c2-80ed-a57f4f9af86e.jpg?1783904479"},enrichmentStatus:"ok"},{id:"demo-card-61",name:"Fact or Fiction",quantity:1,zone:"mainDeck",pageLowestPrice:.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480300/64e7a240d6b2b-jzy5w-e6z3g-185354827564e7a240d6b6a.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"Fato ou Fic\xE7\xE3o",enrichment:{name:"Fact or Fiction",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"04588d2f-9e90-4f83-b85e-67e4bc222a62",imageUrl:"https://cards.scryfall.io/normal/front/0/4/04588d2f-9e90-4f83-b85e-67e4bc222a62.jpg?1783915701"},enrichmentStatus:"ok"},{id:"demo-card-62",name:"Jarad's Orders",quantity:1,zone:"mainDeck",pageLowestPrice:1.28,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/326/62714f6edb704-50djm-yns81-145543165562714f6edb74b.jpg",pageManaCostSymbols:["2","B","G"],pageNamePt:"Ordens de Jarad",enrichment:{name:"Jarad's Orders",typeLine:"Sorcery",colorIdentity:["B","G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"c59171ce-7dc6-4dd9-a124-3c2c3028d93d",imageUrl:"https://cards.scryfall.io/normal/front/c/5/c59171ce-7dc6-4dd9-a124-3c2c3028d93d.jpg?1783940337"},enrichmentStatus:"ok"},{id:"demo-card-63",name:"Diabolic Tutor",quantity:1,zone:"mainDeck",pageLowestPrice:2.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670dad026d2e6-nxh97-dplxg-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["2","B","B"],pageNamePt:"Tutor Diab\xF3lico",enrichment:{name:"Diabolic Tutor",typeLine:"Sorcery",colorIdentity:["B"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"d650dd8c-edd8-44e4-ae95-aaaf84557a72",imageUrl:"https://cards.scryfall.io/normal/front/d/6/d650dd8c-edd8-44e4-ae95-aaaf84557a72.jpg?1783936288"},enrichmentStatus:"ok"},{id:"demo-card-64",name:"Harmonized Crescendo",quantity:1,zone:"mainDeck",pageLowestPrice:1,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480890/695d729101702-1mxdo-4rlqb-a11868f4201cd17b201353021e7db78f.jpg",pageManaCostSymbols:["4","U","U"],pageNamePt:"Harmonized Crescendo",enrichment:{name:"Harmonized Crescendo",typeLine:"Instant",colorIdentity:["U"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"2715e0c0-9913-4bea-9a42-ad1164f6130a",imageUrl:"https://cards.scryfall.io/normal/front/2/7/2715e0c0-9913-4bea-9a42-ad1164f6130a.jpg?1783904488"},enrichmentStatus:"ok"},{id:"demo-card-65",name:"Kindred Dominance",quantity:1,zone:"mainDeck",pageLowestPrice:19.35,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1168ee48e-295zn-wvrj7-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["5","B","B"],pageNamePt:"Domin\xE2ncia da Estirpe",enrichment:{name:"Kindred Dominance",typeLine:"Sorcery",colorIdentity:["B"],cmc:7,layout:"normal",legalInCommander:!0,scryfallId:"f6cd7c08-f5d4-4bdc-a254-809d900b0fc3",imageUrl:"https://cards.scryfall.io/normal/front/f/6/f6cd7c08-f5d4-4bdc-a254-809d900b0fc3.jpg?1783903243"},enrichmentStatus:"ok"},{id:"demo-card-66",name:"Dig Through Time",quantity:1,zone:"mainDeck",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd914f13066-l309u-s5bk7-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["6","U","U"],pageNamePt:"Revirar o Tempo",enrichment:{name:"Dig Through Time",typeLine:"Instant",colorIdentity:["U"],cmc:8,layout:"normal",legalInCommander:!0,scryfallId:"020939d6-72f0-4aa0-9ac2-d16cc896cd7f",imageUrl:"https://cards.scryfall.io/normal/front/0/2/020939d6-72f0-4aa0-9ac2-d16cc896cd7f.jpg?1783903792"},enrichmentStatus:"ok"},{id:"demo-card-67",name:"Sol Ring",quantity:1,zone:"mainDeck",pageLowestPrice:7.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e060f84-sencv-to1e9-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["1"],pageNamePt:"Anel Solar",enrichment:{name:"Sol Ring",typeLine:"Artifact",colorIdentity:[],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"91fdb56b-54d5-4272-8319-505ff987fe9b",imageUrl:"https://cards.scryfall.io/normal/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.jpg?1783903215"},enrichmentStatus:"ok"},{id:"demo-card-68",name:"Swiftfoot Boots",quantity:1,zone:"mainDeck",pageLowestPrice:11.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b128467b04-qug4s-1u5do-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Botas P\xE9-ligeiro",enrichment:{name:"Swiftfoot Boots",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"03f7e9fc-8e59-45c1-90fc-1d04d929b292",imageUrl:"https://cards.scryfall.io/normal/front/0/3/03f7e9fc-8e59-45c1-90fc-1d04d929b292.jpg?1785759388"},enrichmentStatus:"ok"},{id:"demo-card-69",name:"Lightning Greaves",quantity:1,zone:"mainDeck",pageLowestPrice:24.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1273828fb-g2zxj-6ln8s-3246d690edcb0d9a18099e37d07ede11.jpg",pageManaCostSymbols:["2"],pageNamePt:"Grevas Faiscantes",enrichment:{name:"Lightning Greaves",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b61634ae-05be-4b56-8ebb-9d4ade902e42",imageUrl:"https://cards.scryfall.io/normal/front/b/6/b61634ae-05be-4b56-8ebb-9d4ade902e42.jpg?1783903217"},enrichmentStatus:"ok"},{id:"demo-card-70",name:"Arcane Signet",quantity:1,zone:"mainDeck",pageLowestPrice:4.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90dea71cc-zfsq6-2lsrw-a0668d7705b0821fc377c97c7ece48e7.jpg",pageManaCostSymbols:["2"],pageNamePt:"Sinete Arcano",enrichment:{name:"Arcane Signet",typeLine:"Artifact",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd",imageUrl:"https://cards.scryfall.io/normal/front/1/c/1cad1bd2-7c56-4ce0-99a6-b2a49c1288dd.jpg?1783903222"},enrichmentStatus:"ok"},{id:"demo-card-71",name:"Umbral Mantle",quantity:1,zone:"mainDeck",pageLowestPrice:36.79,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/186/5f424339d123d-3o9md4-r6cyk9-eda80a3d5b344bc40f3bc04f65b7a357.jpg",pageManaCostSymbols:["3"],pageNamePt:"Manto Umbral",enrichment:{name:"Umbral Mantle",typeLine:"Artifact \u2014 Equipment",colorIdentity:[],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"10e35711-aec9-4024-a2a6-9efff8c71df2",imageUrl:"https://cards.scryfall.io/normal/front/1/0/10e35711-aec9-4024-a2a6-9efff8c71df2.jpg?1783942708"},enrichmentStatus:"ok"},{id:"demo-card-72",name:"Wirewood Lodge",quantity:1,zone:"mainDeck",pageLowestPrice:15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/205/5f424345c959f-c06b39-6bl8fz-6faa8040da20ef399b63a72d0e4ab575.jpg",pageNamePt:"Cabana de Wirewood",enrichment:{name:"Wirewood Lodge",typeLine:"Land",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"15a92571-1409-40c3-84c3-da01d6f1b104",imageUrl:"https://cards.scryfall.io/normal/front/1/5/15a92571-1409-40c3-84c3-da01d6f1b104.jpg?1783938770"},enrichmentStatus:"ok"},{id:"demo-card-73",name:"Path of Ancestry",quantity:1,zone:"mainDeck",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b1362955f3-kbwmc-hl2wv-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Caminho da Ascend\xEAncia",enrichment:{name:"Path of Ancestry",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b1aaa7b0-1cac-4a92-b880-7ef1ac00618f",imageUrl:"https://cards.scryfall.io/normal/front/b/1/b1aaa7b0-1cac-4a92-b880-7ef1ac00618f.jpg?1785759407"},enrichmentStatus:"ok"},{id:"demo-card-74",name:"Woodland Cemetery",quantity:1,zone:"mainDeck",pageLowestPrice:4.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92dece4c0-3wv0a-lfc7u-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Cemit\xE9rio da Floresta",enrichment:{name:"Woodland Cemetery",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8",imageUrl:"https://cards.scryfall.io/normal/front/4/d/4d6f6c96-f813-4864-b4e1-b2a0aa8be1e8.jpg?1783903713"},enrichmentStatus:"ok"},{id:"demo-card-75",name:"Yavimaya Coast",quantity:1,zone:"mainDeck",pageLowestPrice:3.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92e070809-6jy71-rz7kp-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Costa de Yavimaya",enrichment:{name:"Yavimaya Coast",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f4c1500b-1f4c-4d33-810c-25e3bb0a4666",imageUrl:"https://cards.scryfall.io/normal/front/f/4/f4c1500b-1f4c-4d33-810c-25e3bb0a4666.jpg?1783903712"},enrichmentStatus:"ok"},{id:"demo-card-76",name:"Elven Passage",quantity:1,zone:"mainDeck",pageLowestPrice:8.45,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db14f602-olw7t-sv758-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elven Passage",enrichment:{name:"Elven Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dd1fd2ab-2565-4798-a832-fc849df82f74",imageUrl:"https://cards.scryfall.io/normal/front/d/d/dd1fd2ab-2565-4798-a832-fc849df82f74.jpg?1785323319"},enrichmentStatus:"ok"},{id:"demo-card-77",name:"Elvenking's Halls",quantity:1,zone:"mainDeck",pageLowestPrice:.14,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/481001/6a6a4db2ceca0-es14d-peqbd-a7a80b8c68ca115ea7949ab4d3538c7a.jpg",pageNamePt:"Elvenking's Halls",enrichment:{name:"Elvenking's Halls",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"cd477096-41b1-4907-9cb3-852cb22c9ba2",imageUrl:"https://cards.scryfall.io/normal/front/c/d/cd477096-41b1-4907-9cb3-852cb22c9ba2.jpg?1785323590"},enrichmentStatus:"ok"},{id:"demo-card-78",name:"Forest",quantity:6,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f4244313d7fe-tbduo7-zfwcpv-cee631121c2ec9232f3a2f028ad5c89b.jpg",pageNamePt:"Floresta",enrichment:{name:"Forest",typeLine:"Basic Land \u2014 Forest",colorIdentity:["G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"dce15387-4114-4b3e-91aa-5b42b45c44ac",imageUrl:"https://cards.scryfall.io/normal/front/d/c/dce15387-4114-4b3e-91aa-5b42b45c44ac.jpg?1785981675"},enrichmentStatus:"ok"},{id:"demo-card-79",name:"Island",quantity:5,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424431e5c5b-5xrhej-hu0a89-5b69b9cb83065d403869739ae7f0995e.jpg",pageNamePt:"Ilha",enrichment:{name:"Island",typeLine:"Basic Land \u2014 Island",colorIdentity:["U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"f3cc07cd-cc79-4745-b0b7-eade60175cc3",imageUrl:"https://cards.scryfall.io/normal/front/f/3/f3cc07cd-cc79-4745-b0b7-eade60175cc3.jpg?1785981645"},enrichmentStatus:"ok"},{id:"demo-card-80",name:"Tangled Islet",quantity:1,zone:"mainDeck",pageLowestPrice:.75,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92c999a0a-ur17g-01gcz-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Ilhota Emaranhada",enrichment:{name:"Tangled Islet",typeLine:"Land \u2014 Forest Island",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"bb1920f1-aab3-4066-8be9-029102886d03",imageUrl:"https://cards.scryfall.io/normal/front/b/b/bb1920f1-aab3-4066-8be9-029102886d03.jpg?1783903717"},enrichmentStatus:"ok"},{id:"demo-card-81",name:"Vineglimmer Snarl",quantity:1,zone:"mainDeck",pageLowestPrice:1.54,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92d82bc0a-g40zm-0ugkh-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Liame da Luminovinha",enrichment:{name:"Vineglimmer Snarl",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"445bd162-b523-45f4-83d0-ffc702fc1fac",imageUrl:"https://cards.scryfall.io/normal/front/4/4/445bd162-b523-45f4-83d0-ffc702fc1fac.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-82",name:"Swamp",quantity:4,zone:"mainDeck",pageLowestPrice:0,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479772/5f424436a658a-0okjn9-47a69p-b337e84de8752b27eda3a12363109e80.jpg",pageNamePt:"P\xE2ntano",enrichment:{name:"Swamp",typeLine:"Basic Land \u2014 Swamp",colorIdentity:["B"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"b7387103-1df1-4fd0-9e91-1544509792c7",imageUrl:"https://cards.scryfall.io/normal/front/b/7/b7387103-1df1-4fd0-9e91-1544509792c7.jpg?1785981659"},enrichmentStatus:"ok"},{id:"demo-card-83",name:"Rogue's Passage",quantity:1,zone:"mainDeck",pageLowestPrice:1.5,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92b762dc2-jq4au-7jl3p-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Passagem do Ladino",enrichment:{name:"Rogue's Passage",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"4493b62b-f354-47ff-9dcf-cc6e29de77c6",imageUrl:"https://cards.scryfall.io/normal/front/4/4/4493b62b-f354-47ff-9dcf-cc6e29de77c6.jpg?1785497634"},enrichmentStatus:"ok"},{id:"demo-card-84",name:"Hinterland Harbor",quantity:1,zone:"mainDeck",pageLowestPrice:3.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b135c63659-7h1ny-xhcqa-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Porto do Interior",enrichment:{name:"Hinterland Harbor",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"892451a1-5527-4857-84f8-62028d147489",imageUrl:"https://cards.scryfall.io/normal/front/8/9/892451a1-5527-4857-84f8-62028d147489.jpg?1783903199"},enrichmentStatus:"ok"},{id:"demo-card-85",name:"Llanowar Wastes",quantity:1,zone:"mainDeck",pageLowestPrice:6.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd929bbb94b-a4dil-ofsw3-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Regi\xF5es Agrestes de Llanowar",enrichment:{name:"Llanowar Wastes",typeLine:"Land",colorIdentity:["B","G"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"266316d3-3bbc-4283-aab8-69629855909f",imageUrl:"https://cards.scryfall.io/normal/front/2/6/266316d3-3bbc-4283-aab8-69629855909f.jpg?1783903726"},enrichmentStatus:"ok"},{id:"demo-card-86",name:"Temple of Mystery",quantity:1,zone:"mainDeck",pageLowestPrice:.47,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd92ce8451f-x25ms-6qwf5-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Templo do Mist\xE9rio",enrichment:{name:"Temple of Mystery",typeLine:"Land",colorIdentity:["G","U"],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"258077cf-edef-40fe-ab46-03c965ebe990",imageUrl:"https://cards.scryfall.io/normal/front/2/5/258077cf-edef-40fe-ab46-03c965ebe990.jpg?1783903715"},enrichmentStatus:"ok"},{id:"demo-card-87",name:"Evolving Wilds",quantity:1,zone:"mainDeck",pageLowestPrice:.06,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480968/6a2b134dd0286-9az3v-w5ybi-3246d690edcb0d9a18099e37d07ede11.jpg",pageNamePt:"Terras em Desenvolvimento",enrichment:{name:"Evolving Wilds",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"c0318a48-30e4-4ef7-be3d-5e561c5ce428",imageUrl:"https://cards.scryfall.io/normal/front/c/0/c0318a48-30e4-4ef7-be3d-5e561c5ce428.jpg?1783903203"},enrichmentStatus:"ok"},{id:"demo-card-88",name:"Command Tower",quantity:1,zone:"mainDeck",pageLowestPrice:1.57,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480943/69cd90e1ecee6-mqrtn-i3tse-a0668d7705b0821fc377c97c7ece48e7.jpg",pageNamePt:"Torre de Comando",enrichment:{name:"Command Tower",typeLine:"Land",colorIdentity:[],cmc:0,layout:"normal",legalInCommander:!0,scryfallId:"0548fb60-c843-4f8f-a029-6f10efc63a41",imageUrl:"https://cards.scryfall.io/normal/front/0/5/0548fb60-c843-4f8f-a029-6f10efc63a41.jpg?1783903206"},enrichmentStatus:"ok"},{id:"demo-card-89",name:"Analyze the Pollen",quantity:1,zone:"maybeboard",pageLowestPrice:2.52,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480392/65a6ec043713c-l2pxs-gwyih-c30f2eb234aa0038a1a2f2d3f9ea5c9c.jpg",pageManaCostSymbols:["G"],pageNamePt:"Analisar o P\xF3len",enrichment:{name:"Analyze the Pollen",typeLine:"Sorcery",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"5563967f-09fd-4ccf-8892-4dd0c2544c98",imageUrl:"https://cards.scryfall.io/normal/front/5/5/5563967f-09fd-4ccf-8892-4dd0c2544c98.jpg?1783912872"},enrichmentStatus:"ok"},{id:"demo-card-90",name:"Elves of Deep Shadow",quantity:1,zone:"maybeboard",pageLowestPrice:19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/225/5f424367c7f30-lytngh-aeksl5-87f5dbd386107733b6e9c28afac2fd25.jpg",pageManaCostSymbols:["G"],pageNamePt:"Elfos das Sombras Profundas",enrichment:{name:"Elves of Deep Shadow",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"6040ba5e-7042-4095-9000-89bcb8ce1ea6",imageUrl:"https://cards.scryfall.io/normal/front/6/0/6040ba5e-7042-4095-9000-89bcb8ce1ea6.jpg?1783940403"},enrichmentStatus:"ok"},{id:"demo-card-91",name:"Turn the Earth",quantity:1,zone:"maybeboard",pageLowestPrice:.3,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479864/61378f0a0d10b-v8o5g-7rsa5-14673340061378f0a0d14a.jpg",pageManaCostSymbols:["G"],pageNamePt:"Revirar a Terra",enrichment:{name:"Turn the Earth",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"34076a93-9e8f-45d4-a1d7-31f40210a5b6",imageUrl:"https://cards.scryfall.io/normal/front/3/4/34076a93-9e8f-45d4-a1d7-31f40210a5b6.jpg?1783925569"},enrichmentStatus:"ok"},{id:"demo-card-92",name:"Autumn's Veil",quantity:1,zone:"maybeboard",pageLowestPrice:2.7,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b49df5-o2ftwz-8vg0li-82aa4b0af34c2313a562076992e50aa3.jpg",pageManaCostSymbols:["G"],pageNamePt:"V\xE9u do Outono",enrichment:{name:"Autumn's Veil",typeLine:"Instant",colorIdentity:["G"],cmc:1,layout:"normal",legalInCommander:!0,scryfallId:"b911fee0-c30b-4d68-a9e2-61c40ece68b0",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b911fee0-c30b-4d68-a9e2-61c40ece68b0.jpg?1783941063"},enrichmentStatus:"ok"},{id:"demo-card-93",name:"Auroral Procession",quantity:1,zone:"maybeboard",pageLowestPrice:.4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480677/67dc631e7718c-e3mgl-vid1f-a9023aa77338fee36e1df9aa24ccc360.jpg",pageManaCostSymbols:["G","U"],pageNamePt:"Auroral Procession",enrichment:{name:"Auroral Procession",typeLine:"Instant",colorIdentity:["G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"672f94ad-65d6-4c7d-925d-165ef264626f",imageUrl:"https://cards.scryfall.io/normal/front/6/7/672f94ad-65d6-4c7d-925d-165ef264626f.jpg?1783907327"},enrichmentStatus:"ok"},{id:"demo-card-94",name:"Urborg Elf",quantity:1,zone:"maybeboard",pageLowestPrice:.2,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/209/5f42435d76b8d-g7sy0w-gwry02-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Elfo de Urborg",enrichment:{name:"Urborg Elf",typeLine:"Creature \u2014 Elf Druid",colorIdentity:["B","G","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"1d8521bf-d026-4d26-831e-a2f253307c93",imageUrl:"https://cards.scryfall.io/normal/front/1/d/1d8521bf-d026-4d26-831e-a2f253307c93.jpg?1783945338"},enrichmentStatus:"ok"},{id:"demo-card-95",name:"Marvin, Murderous Mimic",quantity:1,zone:"maybeboard",pageLowestPrice:18.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480556/66e0798cc0f0c-by5mx-wh481-09903de95ca8edf872f080cad8185917.jpg",pageManaCostSymbols:["2"],pageNamePt:"Marvin, Murderous Mimic",enrichment:{name:"Marvin, Murderous Mimic",typeLine:"Legendary Artifact Creature \u2014 Toy",colorIdentity:[],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"66898970-b99b-48f2-9240-68c301c95500",imageUrl:"https://cards.scryfall.io/normal/front/6/6/66898970-b99b-48f2-9240-68c301c95500.jpg?1783909431"},enrichmentStatus:"ok"},{id:"demo-card-96",name:"Lively Dirge",quantity:1,zone:"maybeboard",pageLowestPrice:16.71,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480447/6605ba84c92b4-x2dsq-ikoyx-8b7348065e7b65eeacb807363ff9592c.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"N\xEAnia Animada",enrichment:{name:"Lively Dirge",typeLine:"Sorcery",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"0c35a0d3-12f7-46f3-a6b3-02a490d45ca0",imageUrl:"https://cards.scryfall.io/normal/front/0/c/0c35a0d3-12f7-46f3-a6b3-02a490d45ca0.jpg?1783911831"},enrichmentStatus:"ok"},{id:"demo-card-97",name:"Ripples of Undeath",quantity:1,zone:"maybeboard",pageLowestPrice:34.9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/66563cc94ae74-pj6na-swgxa-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["1","B"],pageNamePt:"Ondula\xE7\xF5es de Morte-Vida",enrichment:{name:"Ripples of Undeath",typeLine:"Enchantment",colorIdentity:["B"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"a201d1bc-e3fe-4f59-bd48-3683996ac308",imageUrl:"https://cards.scryfall.io/normal/front/a/2/a201d1bc-e3fe-4f59-bd48-3683996ac308.jpg?1783911276"},enrichmentStatus:"ok"},{id:"demo-card-98",name:"Likeness Looter",quantity:1,zone:"maybeboard",pageLowestPrice:9,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480293/64dfb3635755b-oi3ef-2x0i9-60163185064dfb363575a6.jpg",pageManaCostSymbols:["U","B"],pageNamePt:"Saqueador de Semblantes",enrichment:{name:"Likeness Looter",typeLine:"Creature \u2014 Faerie Shapeshifter",colorIdentity:["B","U"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"2957472a-825e-4904-b7e8-62bef1cb432d",imageUrl:"https://cards.scryfall.io/normal/front/2/9/2957472a-825e-4904-b7e8-62bef1cb432d.jpg?1783915070"},enrichmentStatus:"ok"},{id:"demo-card-99",name:"Fauna Shaman",quantity:1,zone:"maybeboard",pageLowestPrice:13.99,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480040/63656666720b6-6nsm9-bv5at-105385685163656666720fa.jpg",pageManaCostSymbols:["1","G"],pageNamePt:"Xam\xE3 da Fauna",enrichment:{name:"Fauna Shaman",typeLine:"Creature \u2014 Elf Shaman",colorIdentity:["G"],cmc:2,layout:"normal",legalInCommander:!0,scryfallId:"b8b906eb-3223-474c-9b74-eda2c280f9c5",imageUrl:"https://cards.scryfall.io/normal/front/b/8/b8b906eb-3223-474c-9b74-eda2c280f9c5.jpg?1783920047"},enrichmentStatus:"ok"},{id:"demo-card-100",name:"Bridgeworks Battle",quantity:1,zone:"maybeboard",pageLowestPrice:3.95,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480445/6650e0e290066-b7v4m-l21n5-e4c33be81cc6c4dec5a513d10daafc38.jpg",pageManaCostSymbols:["2","G"],pageNamePt:"Batalha na Ponte Suspensa",enrichment:{name:"Bridgeworks Battle // Tanglespan Bridgeworks",typeLine:"Sorcery // Land",colorIdentity:["G"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"ebef3db0-2b58-4581-a79c-fbca9a059e63",imageUrl:"https://cards.scryfall.io/normal/front/e/b/ebef3db0-2b58-4581-a79c-fbca9a059e63.jpg?1783911228"},enrichmentStatus:"ok"},{id:"demo-card-101",name:"Confounding Riddle",quantity:1,zone:"maybeboard",pageLowestPrice:.15,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480326/653c004cb47c8-6mxya-91zwm-e3bebab5af4cf841773e957a08c286d6.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Charada Confusa",enrichment:{name:"Confounding Riddle",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"f2ae23db-c391-402c-9568-65447cada66e",imageUrl:"https://cards.scryfall.io/normal/front/f/2/f2ae23db-c391-402c-9568-65447cada66e.jpg?1783913798"},enrichmentStatus:"ok"},{id:"demo-card-102",name:"Thirst for Meaning",quantity:1,zone:"maybeboard",pageLowestPrice:.03,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480575/66e09c28c2f1b-6mvea-dojfr-ca65a4a3e1f73cfbe1a6ad85493969f1.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Sede de Significado",enrichment:{name:"Thirst for Meaning",typeLine:"Instant",colorIdentity:["U"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"b91bd773-b36b-4a7a-a9e4-3a07cff90646",imageUrl:"https://cards.scryfall.io/normal/front/b/9/b91bd773-b36b-4a7a-a9e4-3a07cff90646.jpg?1783909622"},enrichmentStatus:"ok"},{id:"demo-card-103",name:"Dark Tutelage",quantity:1,zone:"maybeboard",pageLowestPrice:.25,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/230/5f42436b35eee-ym4etd-5u6plq-8613985ec49eb8f757ae6439e879bb2a.jpg",pageManaCostSymbols:["2","B"],pageNamePt:"Tutela Sombria",enrichment:{name:"Dark Tutelage",typeLine:"Enchantment",colorIdentity:["B"],cmc:3,layout:"normal",legalInCommander:!0,scryfallId:"9ec3dd9f-3969-4fd7-97f7-e9868eb19a64",imageUrl:"https://cards.scryfall.io/normal/front/9/e/9ec3dd9f-3969-4fd7-97f7-e9868eb19a64.jpg?1783941817"},enrichmentStatus:"ok"},{id:"demo-card-104",name:"Silundi Vision",quantity:1,zone:"maybeboard",pageLowestPrice:4,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479816/5f5657febce7f-l9whf-janc5-17443137605f5657febcec8.jpg",pageManaCostSymbols:["2","U"],pageNamePt:"Vis\xE3o de Silundi",enrichment:{name:"Silundi Vision // Silundi Isle",typeLine:"Instant // Land",colorIdentity:["U"],cmc:3,layout:"modal_dfc",legalInCommander:!0,scryfallId:"11568cdf-6148-494c-8b98-f5ca5797d775",imageUrl:"https://cards.scryfall.io/normal/front/1/1/11568cdf-6148-494c-8b98-f5ca5797d775.jpg?1783929393"},enrichmentStatus:"ok"},{id:"demo-card-105",name:"Oakhame Adversary",quantity:1,zone:"maybeboard",pageLowestPrice:.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480548/670db21d9eefa-fq71c-r8ct3-d354ddc7eec8720fd172c1ff7867d826.jpg",pageManaCostSymbols:["3","G"],pageNamePt:"Advers\xE1rio de Carvalh\xE2ndia",enrichment:{name:"Oakhame Adversary",typeLine:"Creature \u2014 Elf Warrior",colorIdentity:["G"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"9fb4e77f-e189-4ad3-9fca-8da04289e396",imageUrl:"https://cards.scryfall.io/normal/front/9/f/9fb4e77f-e189-4ad3-9fca-8da04289e396.jpg?1783932606"},enrichmentStatus:"ok"},{id:"demo-card-106",name:"Gifts Ungiven",quantity:1,zone:"maybeboard",pageLowestPrice:20,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/479945/62b1dfdcd6b95-4y1vu-q24yo-213157069562b1dfdcd6bde.jpg",pageManaCostSymbols:["3","U"],pageNamePt:"D\xE1diva Retirada",enrichment:{name:"Gifts Ungiven",typeLine:"Instant",colorIdentity:["U"],cmc:4,layout:"normal",legalInCommander:!0,scryfallId:"cc950b6c-0346-4939-b36b-9f10a75f7a32",imageUrl:"https://cards.scryfall.io/normal/front/c/c/cc950b6c-0346-4939-b36b-9f10a75f7a32.jpg?1783921916"},enrichmentStatus:"ok"},{id:"demo-card-107",name:"Final Parting",quantity:1,zone:"maybeboard",pageLowestPrice:5.19,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480263/64bac362d6605-5ugzv-gurhi-134797155264bac362d664f.jpg",pageManaCostSymbols:["3","B","B"],pageNamePt:"Despedida Final",enrichment:{name:"Final Parting",typeLine:"Sorcery",colorIdentity:["B"],cmc:5,layout:"normal",legalInCommander:!0,scryfallId:"94f24b7c-4952-4abc-aaba-22a529012468",imageUrl:"https://cards.scryfall.io/normal/front/9/4/94f24b7c-4952-4abc-aaba-22a529012468.jpg?1783915675"},enrichmentStatus:"ok"},{id:"demo-card-108",name:"Izoni, Thousand-Eyed",quantity:1,zone:"maybeboard",pageLowestPrice:.48,pageImageUrl:"https://repositorio.sbrauble.com/arquivos/in/magic/480483/665a046b70729-iyz5a-ldofe-2d207dccf740160b346964cd929616a2.jpg",pageManaCostSymbols:["2","B","B","G","G"],pageNamePt:"Izoni dos Mil Olhos",enrichment:{name:"Izoni, Thousand-Eyed",typeLine:"Legendary Creature \u2014 Elf Shaman",colorIdentity:["B","G"],cmc:6,layout:"normal",legalInCommander:!0,scryfallId:"75955b0e-12d6-40ba-aab5-b7b7e2bde121",imageUrl:"https://cards.scryfall.io/normal/front/7/5/75955b0e-12d6-40ba-aab5-b7b7e2bde121.jpg?1783934132"},enrichmentStatus:"ok"}];function Ey(){return Dy.map(e=>{let t=Ki(e.name);return{...e,pageImageUrl:t,enrichment:e.enrichment&&{...e.enrichment,imageUrl:t}}})}var iw=600;function Py(){let[e,t]=(0,Ht.useState)(()=>Ey()),a=xy,[n,r]=(0,Ht.useState)(),[l,o]=(0,Ht.useState)(!1),[i,s]=(0,Ht.useState)(),d=(0,Ht.useRef)(0),m=(0,Ht.useRef)();(0,Ht.useEffect)(()=>()=>clearTimeout(m.current),[]);function u(){s(void 0)}function f(y,_){let x=py(e,y,_);if(x.error){r({zone:_,message:x.error});return}r(void 0),u(),t(x.cards)}function h(y,_){u(),t(x=>fy(x,y,_))}function v(y,_){u(),t(x=>hy(x,y,_))}function b(y){u(),t(_=>yy(_,y))}function C(y,_,x){u(),t(k=>by(k,y,_,x))}function p(){u(),t(y=>vy(y))}function c(y,_){d.current+=1;let x={id:`added-${Date.now()}-${d.current}`,name:y.nameSecondary??y.namePrimary,quantity:1,zone:"mainDeck",pageLowestPrice:void 0,pageImageUrl:void 0,pageManaCostSymbols:void 0,pageNamePt:void 0,enrichment:void 0,enrichmentStatus:"not-found"},k=au(x.name);k.status==="ok"&&(x.enrichment=k.card,x.enrichmentStatus="ok",x.pageManaCostSymbols=k.card.manaCost);let S=gy(e,x,_,a.singleton);return S.kind!=="added"?(r({zone:_,message:S.message}),S.kind):(u(),r(void 0),t(S.cards),S.kind)}function g(){s(void 0),o(!0),m.current=setTimeout(()=>{o(!1),s("Deck salvo (simula\xE7\xE3o)")},iw)}return{cards:e,pageStatus:"ok",format:a,zoneError:n,saving:l,saveNotice:i,moveCard:f,setQuantity:h,setPrice:v,removeCard:b,reorderWithinGroup:C,clearCustomOrder:p,addCard:c,save:g}}var Ny=E(q(),1);function sw(e){return e==="comandante"||e==="comandanteParceiro"?"mainDeck":e}var dw=["sideboard","maybeboard"];function Ry(){let[e,t]=(0,Ny.useState)(()=>new Set(dw));function a(r){t(l=>{let o=new Set(l);return o.has(r)?o.delete(r):o.add(r),o})}function n(r){let l=sw(r);t(o=>{if(!o.has(l))return o;let i=new Set(o);return i.delete(l),i})}return{collapsedZones:e,toggleZoneCollapsed:a,expandZoneOf:n}}var J=E(M(),1);function My(){let{cards:e,format:t,zoneError:a,moveCard:n,setQuantity:r,setPrice:l,removeCard:o,reorderWithinGroup:i,clearCustomOrder:s,addCard:d,saving:m,saveNotice:u,save:f}=Py(),h="en",[v,b]=(0,ct.useState)("list"),[C,p]=(0,ct.useState)("type"),[c,g]=(0,ct.useState)("cmc"),[y,_]=(0,ct.useState)(Ga),[x,k]=(0,ct.useState)(),{collapsedZones:S,toggleZoneCollapsed:L,expandZoneOf:D}=Ry(),[P,U]=(0,ct.useState)(),A=(0,ct.useCallback)(()=>U(void 0),[]),_e=Of(),Ce=(0,ct.useRef)(!1),ua=(0,ct.useCallback)((ue,$,Ve)=>{Ce.current||U({card:ue,x:$,y:Ve})},[]),le=ih(e,t),Kt=qh(e,t,le),je=(0,ct.useRef)(null),Q=Kh({rootRef:je,cards:e,filter:y,setFilter:_,expandZoneOf:D}),{budget:xt,legality:he}=le,ut=e.some(ue=>ue.customOrder!==void 0);function Zt(ue){Ce.current=!0,k(ue.active.data.current?.card)}function ma(ue,$){n(ue,$),D($)}function qe(ue){Ce.current=!1,k(void 0);let $=Yf(ue,e,C,c,h,Pl(ue.active.rect?.current?.translated,ue.over?.rect,Gc(v)));$.kind==="move"?(ma($.cardId,$.toZone),$.place&&i($.place.groupingAxis,$.place.groupKey,$.place.orderedCardIds)):$.kind==="reorder"&&i($.groupingAxis,$.groupKey,$.orderedCardIds)}return(0,J.jsxs)("div",{className:"lmde-tab",ref:je,children:[(0,J.jsxs)("header",{className:"lmde-tab__header",children:[(0,J.jsx)("h1",{className:"lmde-tab__wordmark",children:"Deckbuilder Enhancer"}),(0,J.jsx)("span",{className:"lmde-demo__badge",children:"Live Demo"})]}),(0,J.jsxs)("div",{className:"lmde-deckbar",children:[(0,J.jsxs)("div",{className:"lmde-deckbar__title",children:[(0,J.jsx)("span",{className:"lmde-deckbar__name",children:"Deck de demonstra\xE7\xE3o"}),(0,J.jsx)("span",{className:"lmde-deckbar__format",children:t.label})]}),(0,J.jsxs)("div",{className:"lmde-deckbar__checks",children:[(0,J.jsx)(Xh,{budget:le.budget,value:le.value}),(0,J.jsx)(Hh,{check:Kt,legality:he,format:t,cards:e,nameLanguage:h,onShowCard:Q})]}),(0,J.jsx)(Jh,{saving:m,savedMessage:u,title:"Simula salvar este deck (a demonstra\xE7\xE3o n\xE3o grava nada)",onSave:f})]}),(0,J.jsxs)("div",{className:"lmde-tab__body",children:[(0,J.jsx)(Oh,{filter:y,onFilterChange:_,viewMode:v,onViewModeChange:b,groupingAxis:C,onGroupingAxisChange:p,sortAxis:c,onSortAxisChange:ue=>{ut&&s(),g(ue)},customOrder:ut,search:(0,J.jsx)(cy,{onAdd:(ue,$)=>{let Ve=d(ue,$);return Ve==="added"&&D($),Ve},search:Iy,deckCards:e,lookupCards:Ly})}),(0,J.jsxs)(Nf,{sensors:_e,collisionDetection:zf,onDragStart:Zt,onDragEnd:qe,onDragCancel:()=>{Ce.current=!1,k(void 0)},children:[(0,J.jsx)(Eh,{cards:e,zoneError:a,illegalCardIds:he.illegalCardIds,isDeckOverBudget:xt?.isOverCap??!1,viewMode:v,groupingAxis:C,sortAxis:c,sortNameLanguage:h,nameLanguage:h,filter:y,collapsedZones:S,hasCommander:t.cardCountCap!==void 0,onToggleCollapse:L,onQuantityChange:r,onRemoveCard:o,onPriceChange:l,onCardContextMenu:ua}),(0,J.jsx)(Uf,{}),(0,J.jsx)(Mf,{dropAnimation:null,children:x&&(v!=="list"?(0,J.jsx)(Ui,{card:x,nameLanguage:h,variant:Fc(v),dragOverlay:!0,className:"lmde-drag-overlay"}):(0,J.jsx)(Ti,{card:x,nameLanguage:h,dragOverlay:!0,className:"lmde-drag-overlay"}))})]})]}),P&&(0,J.jsx)(ph,{card:P.card,x:P.x,y:P.y,nameLanguage:h,onMove:ma,onRemove:o,onQuantityChange:r,onClose:A})]})}var zy=`/*
  Design system for the Commander 500 deckbuilder.

  Concept: native to LigaMagic, branded LigaMagic Deckbuilder Enhancer (ligamagic-visual-identity).
  The deckbuilder renders on LigaMagic's own deck page and hands off to its
  editor to save, so it speaks the site's visual language: a white canvas,
  light gray surfaces and hairlines, near-black text, LigaMagic's orange as
  the primary accent, its green for positive status and its red for errors,
  in Open Sans. Only values are matched (colors, the font family name,
  radii, sizes); no LigaMagic stylesheet, logo or icon is used, and the
  header carries LigaMagic Deckbuilder Enhancer's own name and mark.

  Two signature elements carry over from the earlier "Night Ledger"
  identity: the ledger tape (budget, count and legality, now fused into the
  deck bar with the deck's name and the view controls) and a colored left-edge rail on every card carrying its
  color identity. Mana colors are now their own hues, decoupled from the
  status colors, so a red or green rail never reads as a warning.

  Contrast floor (tested by src/ui/contrast.test.ts): text 4.5:1 against
  every surface it sits on; large text and non-text marks 3:1. LigaMagic's
  exact orange (#ff5a00) is 3.13:1 against white, so it is used for the
  header bar, large text and non-text accents, and a darker shade of the
  same hue (--lmde-primary-strong) for small text and small-label buttons.
*/

:host,
:root,
* {
  box-sizing: border-box;
}

:host,
:root {
  --lmde-text: #212529;
  /* LigaMagic's #6c757d, darkened slightly so it holds 4.5:1 on --lmde-bg-raised. */
  --lmde-text-soft: #5f666d;
  --lmde-bg: #ffffff;
  --lmde-bg-raised: #f7f7f7;
  --lmde-bg-hover: #f0f0f0;
  --lmde-line: #dee2e6;
  /* Input and secondary-button borders, as on LigaMagic's own forms. */
  --lmde-line-strong: #ced4da;
  /* First-load placeholders (DeckSkeleton) and the shine that sweeps them. */
  --lmde-skeleton: #eceef0;
  --lmde-skeleton-shine: #f8f9fa;

  /* LigaMagic orange. --lmde-primary is the exact site color (header bar,
     focus rings, active indicators); --lmde-primary-strong and its hover
     carry small white labels at >=4.5:1. */
  --lmde-primary: #ff5a00;
  --lmde-primary-strong: #c74600;
  --lmde-primary-hover: #b84100;
  --lmde-focus-ring: 0 0 0 0.2rem rgba(255, 90, 0, 0.35);

  /* Status: LigaMagic's green and red. Text uses the darker green; the
     brighter green (LigaMagic's #22b14c, nudged darker to reach 3:1 on white) is for non-text fills such as gauge arcs and dots. Red is
     Bootstrap's darker danger shade so it holds 4.5:1 on --lmde-bg-raised. */
  --lmde-status-good: #137430;
  --lmde-status-good-fill: #1a9641;
  --lmde-status-bad: #c82333;
  --lmde-status-warn: #b07800;
  --lmde-status-good-soft: rgba(34, 177, 76, 0.12);
  --lmde-status-bad-soft: rgba(220, 53, 69, 0.1);

  /*
    Mana-identity colors for rails and the "Cor" chart, tuned for a white
    canvas and validated with the dataviz skill's palette validator in chart
    order (C, W, U, B, R, G, multicolor, lands): every hue >=3:1 against
    white, adjacent pairs >=15 \u0394E for normal vision and >=8 under color-
    vision deficiencies. Colorless is a deliberate gray (it means "no
    color"); the chart's text labels carry its identity.
  */
  --lmde-mana-c: #6c707a;
  --lmde-mana-w: #b2843a;
  --lmde-mana-u: #3383d8;
  --lmde-mana-b: #66417e;
  --lmde-mana-r: #c33b27;
  --lmde-mana-g: #16907f;
  --lmde-mana-gold: #9c8400;
  /* Terrenos (deck-analytics's dedicated land bucket). */
  --lmde-mana-land: #924a18;

  /* Card prices: near-black like LigaMagic's own price columns, so the
     orange stays reserved for actions and the over-budget red stands out. */
  --lmde-price: #212529;

  --lmde-radius: 0.25rem;
  --lmde-radius-card: 8px;
  --lmde-shadow-menu: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);

  /* LigaMagic's typeface. The page already loads it; @font-face rules from
     the document apply inside the shadow tree, so the extension never
     fetches it. The system stack is the fallback. */
  --lmde-font-body: "Open Sans", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;

  /* Approximate rendered height of the sticky deck bar (.lmde-deckbar),
     used to offset the sticky side column so it clears the bar. */
  --lmde-bar-height: 64px;
  /* One height for every control in the deck bar and toolbar: search,
     filter, selects, toggles and "Salvar". */
  --lmde-control-height: 32px;

  color-scheme: light;
}

/* ---------- Card rows (deck-organizer / card-visual-view, List mode) ---------- */

.lmde-card {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  border-radius: 0;
  background: var(--lmde-bg);
  margin-bottom: 0;
  cursor: grab;
  border: none;
  border-bottom: 1px solid var(--lmde-bg-hover);
  font-size: 14px;
  /* Without these, a pointer-down-and-move on the row starts the browser's
     native text/drag selection instead of dnd-kit's drag gesture. A finger
     still scrolls the page from on top of a card (touch-action), and lifts
     it only after a long press (ui/dnd-sensors.ts), without the browser's
     own long-press callout. */
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: manipulation;
}

.lmde-card:hover {
  background: var(--lmde-bg-raised);
}

/*
  Fully hidden rather than faded (zone-header-and-reorder-preview): the
  floating DragOverlay ghost is now the only visible representation of a
  card being carried, so the original doesn't linger as a second copy while
  its neighbors shift to open a gap at its current hover position. Kept in
  the layout (not display: none) so those neighbors' shift is measured
  against a stable set of item sizes.
*/
.lmde-card--dragging {
  opacity: 0;
  pointer-events: none;
}

/*
  The DragOverlay clone (deck-organizer's drag visual feedback): a
  semi-transparent card that follows the pointer, reading as "lifted" off
  the list via a slight scale-up and shadow, distinct from the dimmed
  in-place original (.lmde-card--dragging) it floats above.
*/
.lmde-drag-overlay {
  opacity: 0.85;
  cursor: grabbing;
  box-shadow: var(--lmde-shadow-menu);
  border: 1px solid var(--lmde-line);
  transform: scale(1.03);
}

/*
  The card's quantity, left of its name (Moxfield-style): plain text until
  the row is hovered or the field focused, when it shows as a box to type in.
*/
.lmde-qty {
  box-sizing: border-box;
  width: 2.4em;
  height: 24px;
  flex-shrink: 0;
  padding: 0 4px;
  border: 1px solid transparent;
  border-radius: var(--lmde-radius);
  background: transparent;
  color: var(--lmde-text);
  font-family: var(--lmde-font-body);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  text-align: right;
  cursor: text;
  transition: border-color 0.1s ease, background 0.1s ease;
}

.lmde-qty--static {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  cursor: inherit;
}

.lmde-card:hover .lmde-qty:not(.lmde-qty--static),
.lmde-tile:hover .lmde-qty:not(.lmde-qty--static),
.lmde-qty:hover:not(.lmde-qty--static) {
  border-color: var(--lmde-line-strong);
  background: var(--lmde-bg);
}

.lmde-tab .lmde-qty:focus-visible,
.lmde-tab .lmde-qty:focus {
  outline: none;
  border-color: var(--lmde-primary);
  background: var(--lmde-bg);
  box-shadow: var(--lmde-focus-ring);
}

.lmde-card__name {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
}

.lmde-mana-cost {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.lmde-mana-cost__icon {
  width: 14px;
  height: 14px;
  border-radius: 50%;
}

/* Separates per-face cost groups (double-faced/split/adventure cards) \u2014 the
   same "//" LigaMagic's and Scryfall's own names for these cards already use. */
.lmde-mana-cost__divider {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  color: var(--lmde-text-soft);
}

.lmde-card__price {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  color: var(--lmde-price);
  cursor: pointer;
  flex-shrink: 0;
}

.lmde-price-input {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  width: 4.6em;
  padding: 2px 4px;
  text-align: right;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  cursor: text;
  flex-shrink: 0;
}

/*
  Every number input in the deck view (quantity stepper, price editor) uses
  its own +/- buttons or typing, not the browser's native spin arrows \u2014 those
  arrows also silently ate into each field's fixed width, which is why a
  basic land's 2-digit-or-more quantity used to clip.
*/
input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
  appearance: textfield;
}

.lmde-card__price--unknown {
  color: var(--lmde-status-bad);
  font-style: italic;
}

.lmde-card__price--over-budget {
  color: var(--lmde-status-bad);
  font-weight: 600;
  text-decoration: underline;
  text-decoration-style: dotted;
  text-underline-offset: 2px;
}

.lmde-card__badge {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.lmde-card__badge--illegal {
  background: var(--lmde-status-bad);
}

/*
  Card menu button "\u22EE" (deck-organizer): always visible on every row and
  tile, at the row's right end; it opens the same menu as a right-click. It
  stops pointerdown itself, so pressing it never starts a drag.
*/
.lmde-card__menu {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--lmde-text-soft);
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition: background 0.1s ease, color 0.1s ease;
}

.lmde-card__menu:hover,
.lmde-card__menu:focus-visible {
  background: var(--lmde-bg-hover);
  color: var(--lmde-text);
}

/*
  List-mode artwork hover preview (card-visual-view): a floating artwork
  card near the pointer, offset right and vertically centered on it so it
  never sits directly under the cursor. Reuses the tile art's own
  img/placeholder classes for a consistent look with Visual view.
*/
.lmde-hover-preview {
  position: fixed;
  width: 312px;
  height: 445px;
  transform: translate(16px, -50%);
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--lmde-line);
  background: var(--lmde-bg);
  box-shadow: var(--lmde-shadow-menu);
  pointer-events: none;
  z-index: 2000;
}

/* ---------- Visual view (card-visual-view) ---------- */

.lmde-tile {
  display: flex;
  flex-direction: column;
  width: 210px;
  border-radius: 8px;
  cursor: grab;
  /* See .lmde-card: scrolls under a finger, lifts on a long press. */
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: manipulation;
}

/* See .lmde-card--dragging's comment \u2014 same reasoning, List/Visual parity. */
.lmde-tile--dragging {
  opacity: 0;
  pointer-events: none;
}

.lmde-tile__art {
  position: relative;
  width: 210px;
  height: 294px;
  border-radius: var(--lmde-radius-card);
  overflow: hidden;
  border: 1px solid var(--lmde-line);
  background: var(--lmde-bg-raised);
}

.lmde-tile__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.lmde-tile__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 10px;
  font-size: 14px;
  color: var(--lmde-text-soft);
}

.lmde-tile__placeholder--unresolved {
  font-style: italic;
  color: var(--lmde-status-bad);
}

.lmde-tile__menu {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  color: var(--lmde-text);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition: background 0.1s ease, color 0.1s ease;
}

.lmde-tile__menu:hover,
.lmde-tile__menu:focus-visible {
  background: #ffffff;
}

.lmde-tile__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 2px 0;
}

.lmde-tile__price {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 13px;
  color: var(--lmde-price);
  cursor: pointer;
}

.lmde-tile-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 4px 2px;
}

/* ---------- Stacks and compact grid (Moxfield's views) ---------- */

/*
  The artwork of a stacked or compact card: a card's proportions (63:88)
  at the view's width, with no quantity or price footer below it.
*/
.lmde-tile--compact {
  --lmde-tile-w: 126px;
}

.lmde-tile--stack {
  --lmde-tile-w: 170px;
}

.lmde-tile--stack,
.lmde-tile--compact {
  width: var(--lmde-tile-w);
}

.lmde-tile--stack .lmde-tile__art,
.lmde-tile--compact .lmde-tile__art {
  width: var(--lmde-tile-w);
  height: calc(var(--lmde-tile-w) * 88 / 63);
}

.lmde-tile-grid--compact {
  gap: 6px;
}

/* Their quantity, on the artwork's top-left corner (the menu is top-right). */
.lmde-tile__qty-badge {
  position: absolute;
  top: 5px;
  left: 5px;
  z-index: 1;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(33, 37, 41, 0.85);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}

/* Illegal in the deck's format: a red frame (there is no row to mark). */
.lmde-tile--illegal .lmde-tile__art {
  border: 2px solid var(--lmde-status-bad);
}

.lmde-tile--stack .lmde-card__badge--illegal,
.lmde-tile--compact .lmde-card__badge--illegal {
  display: none;
}

/*
  Stacks: each group is a column whose cards overlap, so only each card's
  name bar shows, and the last card shows whole. The pointer on a card
  frames it, and the side column's preview shows it.
*/
.lmde-zone__dropzone--stacks {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 16px 14px;
}

.lmde-zone__dropzone--stacks .lmde-group {
  width: 170px;
}

.lmde-zone__dropzone--stacks .lmde-group__label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lmde-stack {
  /* The part of each card left in view: its name bar. */
  --lmde-stack-strip: 30px;
  display: flex;
  flex-direction: column;
  padding: 4px 0;
}

.lmde-stack > .lmde-tile + .lmde-tile {
  margin-top: calc(var(--lmde-stack-strip) - var(--lmde-tile-w) * 88 / 63);
}

.lmde-stack > .lmde-tile:hover .lmde-tile__art {
  box-shadow: 0 0 0 2px var(--lmde-primary);
}

/*
  A click on a stacked card brings it to the front, whole; a press anywhere
  else sends it back (DeckColumns). The pointer on a card only frames it and
  shows it in the side column's preview.
*/
.lmde-stack > .lmde-tile {
  position: relative;
}

.lmde-stack > .lmde-tile--pinned {
  z-index: 2;
}

.lmde-stack > .lmde-tile--pinned .lmde-tile__art {
  box-shadow: 0 0 0 2px var(--lmde-primary);
}

/* The quantity, on the name bar's left edge, half outside the card. A
   single copy's shows only on the card under the pointer or in front. */
.lmde-tile__qty-badge--side {
  top: 5px;
  left: -7px;
  min-width: 20px;
  padding: 1px 5px;
  border-radius: 5px;
  background: #212529;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.85);
  text-align: center;
  box-sizing: border-box;
}

.lmde-tile--stack .lmde-tile__qty-badge--single {
  display: none;
}

.lmde-tile--stack:hover .lmde-tile__qty-badge--single,
.lmde-tile--stack.lmde-tile--pinned .lmde-tile__qty-badge--single {
  display: block;
}

/* A card's "\u22EE" would cover the mana cost on its name bar: with a mouse it
   shows on the card under the pointer or in front (or focused); a touch
   screen keeps it. */
@media (hover: hover) {
  .lmde-tile--stack .lmde-tile__menu {
    opacity: 0;
  }

  .lmde-tile--stack:hover .lmde-tile__menu,
  .lmde-tile--stack.lmde-tile--pinned .lmde-tile__menu,
  .lmde-tile--stack .lmde-tile__menu:focus-visible {
    opacity: 1;
  }
}

/* ---------- Zones (deck-organizer) ---------- */

.lmde-zone {
  border-bottom: 1px solid var(--lmde-line);
}

/*
  Three fixed regions (zone-header-and-reorder-preview), the same in every
  zone regardless of which controls it has: title+count on the left, the
  name filter centered (empty track for zones without one), and the
  collapse toggle anchored to the right \u2014 via explicit grid-column
  assignment on each region below, not DOM order, so a zone with no filter
  still puts the toggle in exactly the same corner as one that has it.
*/
.lmde-zone__header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 6px;
  padding: 10px 14px 8px;
  margin-bottom: 4px;
  border-bottom: 1px solid var(--lmde-line);
  font-family: var(--lmde-font-body);
  font-size: 16px;
  font-weight: 700;
  color: var(--lmde-text);
}

.lmde-zone__title {
  grid-column: 1;
  grid-row: 1;
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
}

.lmde-zone__count {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 12px;
  color: var(--lmde-text-soft);
  font-weight: 400;
}

/*
  The whole header is the collapse toggle (a <button>): it reads as one
  control, with a faint hover tint, a pointer, and on the right a chevron
  in a ring that turns orange on hover.
*/
.lmde-zone__header--toggle {
  width: 100%;
  margin: 0 0 4px;
  border: none;
  border-bottom: 1px solid var(--lmde-line);
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background 0.15s ease;
}

.lmde-zone__header--toggle:hover {
  background: var(--lmde-bg-raised);
}

.lmde-tab .lmde-zone__header--toggle:focus-visible {
  outline: none;
  box-shadow: inset var(--lmde-focus-ring);
}

.lmde-zone__toggle {
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  display: inline-flex;
  align-items: center;
  color: var(--lmde-text-soft);
}

.lmde-zone__chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 1px solid var(--lmde-line-strong);
  border-radius: 50%;
  background: var(--lmde-bg);
  transition:
    border-color 0.15s ease,
    color 0.15s ease;
}

.lmde-zone__chevron-icon {
  transition: transform 0.2s ease;
}

.lmde-zone__chevron-icon--collapsed {
  transform: rotate(-90deg);
}

.lmde-zone__header--toggle:hover .lmde-zone__toggle,
.lmde-zone__header--toggle:focus-visible .lmde-zone__toggle {
  color: var(--lmde-primary-strong);
}

.lmde-zone__header--toggle:hover .lmde-zone__chevron,
.lmde-zone__header--toggle:focus-visible .lmde-zone__chevron {
  border-color: var(--lmde-primary-strong);
}

/* Collapsed: just the header, without the rule that separates it from cards. */
.lmde-zone--collapsed .lmde-zone__header--toggle,
.lmde-zone--collapsed > .lmde-zone__header {
  margin-bottom: 0;
  border-bottom-color: transparent;
}

/* A card dragged over a collapsed zone: the whole card lights up, as a drop there moves the card in. */
.lmde-zone--drop-active .lmde-zone__header--toggle {
  background: rgba(255, 90, 0, 0.08);
}

.lmde-tab__deck-list .lmde-zone--drop-active {
  border-color: var(--lmde-primary);
}

.lmde-zone__dropzone {
  min-height: 28px;
  padding: 0 8px 8px;
  border-radius: var(--lmde-radius);
  transition: background 0.15s ease;
}

.lmde-zone__dropzone--active {
  background: rgba(255, 90, 0, 0.08);
}

/* Shown inside an open zone that holds no cards. */
.lmde-zone__empty {
  column-span: all;
  margin: 4px 0 0;
  padding: 16px 12px;
  border: 1px dashed var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  color: var(--lmde-text-soft);
  font-size: 13px;
  text-align: center;
}

.lmde-zone__empty-hint {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  opacity: 0.8;
}

/*
  List view (Moxfield-style): the groups flow through as many ~300px
  columns as the card is wide, balanced, so the whole width is used. A
  long group continues into the next column rather than leaving the rest
  of the card empty; a group title never ends a column, and a row is never
  split.
*/
.lmde-zone__dropzone--columns {
  column-width: 300px;
  column-gap: 24px;
  column-fill: balance;
}

.lmde-zone__dropzone--columns .lmde-group {
  margin-bottom: 12px;
}

.lmde-zone__dropzone--columns .lmde-group__label {
  break-after: avoid-column;
  break-inside: avoid-column;
}

.lmde-zone__dropzone--columns .lmde-card {
  break-inside: avoid-column;
}

/* Comandante or Comandante Parceiro as a group inside Main Deck: its own drop target. */
.lmde-group--lead {
  border-radius: var(--lmde-radius);
  transition: background 0.15s ease;
}

/* An empty Comandante slot in a commander format. */
.lmde-group__empty {
  margin: 4px 0 8px;
  padding: 10px 12px;
  border: 1px dashed var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  color: var(--lmde-text-soft);
  font-size: 13px;
  text-align: center;
}

.lmde-group--active {
  background: rgba(255, 90, 0, 0.08);
}

/* Mid-drag, the pointer is on a card of another group in the dragged card's
   own zone: a drop there changes nothing (a card's group comes from the
   card), so the group is greyed with a note beside its title. */
.lmde-group--blocked {
  background: var(--lmde-bg-raised);
  outline: 1px dashed var(--lmde-line-strong);
  outline-offset: -1px;
}

.lmde-group--blocked .lmde-group__cards,
.lmde-group--blocked .lmde-tile-grid {
  opacity: 0.55;
}

/* The slot a card from another zone opens in its own group there, where
   the drop will put it: the same empty space a reorder within a group
   leaves, one row (or one tile) tall. */
/*
  Where a card dragged in from another zone will land: an orange line on the
  edge of the card under the pointer (above or below a row, left or right
  of a tile). Drawn over the card, without moving anything, so the card
  stays under the pointer.
*/
.lmde-insert-mark {
  position: relative;
}

.lmde-insert-mark::before {
  content: "";
  position: absolute;
  z-index: 2;
  border-radius: 2px;
  background: var(--lmde-primary);
  pointer-events: none;
}

.lmde-card.lmde-insert-mark::before {
  left: 0;
  right: 0;
  height: 3px;
}

.lmde-card.lmde-insert-mark--before::before {
  top: -2px;
}

.lmde-card.lmde-insert-mark--after::before {
  bottom: -2px;
}

.lmde-tile.lmde-insert-mark::before {
  top: 0;
  bottom: 0;
  width: 3px;
}

.lmde-tile.lmde-insert-mark--before::before {
  left: -6px;
}

.lmde-tile.lmde-insert-mark--after::before {
  right: -6px;
}

/* In a stack, a line across the column: above the card's name bar, or
   where the next card's name bar starts (under the last card, below it). */
.lmde-stack > .lmde-tile.lmde-insert-mark::before {
  left: 0;
  right: 0;
  width: auto;
  height: 3px;
  bottom: auto;
}

.lmde-stack > .lmde-tile.lmde-insert-mark--before::before {
  top: -3px;
}

.lmde-stack > .lmde-tile.lmde-insert-mark--after::before {
  top: calc(var(--lmde-stack-strip) - 1px);
}

.lmde-stack > .lmde-tile:last-child.lmde-insert-mark--after::before {
  top: auto;
  bottom: -4px;
}

.lmde-group__hint {
  margin-left: 8px;
  font-size: 12px;
  font-weight: 400;
  color: var(--lmde-text-soft);
}

.lmde-zone__dropzone--visual .lmde-group {
  margin-bottom: 8px;
}

.lmde-zone__error {
  margin: 0 14px 8px;
  padding: 6px 8px;
  border-radius: var(--lmde-radius);
  background: var(--lmde-status-bad-soft);
  color: var(--lmde-status-bad);
  font-size: 12px;
}

/* A group's title, with a rule below it as on Moxfield. */
.lmde-group__label {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  color: var(--lmde-text);
  padding: 8px 8px 4px;
  border-bottom: 1px solid var(--lmde-line-strong);
}

.lmde-group__count {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
  font-weight: 400;
  color: var(--lmde-text-soft);
}

/* ---------- Charts (deck-analytics) ---------- */

/* The three charts share one compact card (DeckCharts), so the side
   column fits in the viewport. A standalone chart keeps its own card. */
.lmde-chart {
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius-card);
  background: var(--lmde-bg);
  padding: 12px 14px;
}

.lmde-chart__title {
  font-family: var(--lmde-font-body);
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-charts {
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius-card);
  background: var(--lmde-bg);
  padding: 8px 12px;
}

.lmde-charts .lmde-chart {
  border: none;
  border-radius: 0;
  padding: 0;
}

.lmde-charts .lmde-chart + .lmde-chart {
  margin-top: 8px;
}

.lmde-charts .lmde-chart__title {
  font-size: 12px;
  margin-bottom: 4px;
  padding-bottom: 2px;
}

.lmde-charts .lmde-chart__rows {
  gap: 1px;
}

.lmde-charts .lmde-chart__label,
.lmde-charts .lmde-chart__count {
  font-size: 11px;
  line-height: 15px;
}

.lmde-charts .lmde-chart__track {
  height: 8px;
}

.lmde-chart__empty {
  font-size: 13px;
  color: var(--lmde-text-soft);
  font-style: italic;
  margin: 0;
}

.lmde-chart__rows {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.lmde-chart__row {
  display: grid;
  grid-template-columns: 64px 1fr 24px;
  align-items: center;
  gap: 8px;
}

.lmde-chart__label {
  font-size: 12px;
  color: var(--lmde-text-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lmde-chart__track {
  height: 10px;
  border-radius: 5px;
  background: var(--lmde-bg-hover);
}

.lmde-chart__bar {
  height: 100%;
  min-width: 4px;
  border-radius: 5px;
  /* Curva/Tipo buckets carry no color-identity meaning, so they fall back to
     this neutral hue; Cor buckets set their own color inline (see BarChart). */
  background: var(--lmde-text-soft);
  transition: width 0.2s ease, background 0.2s ease;
}

.lmde-chart__count {
  font-family: var(--lmde-font-body);
  font-variant-numeric: tabular-nums;
  font-size: 12px;
  color: var(--lmde-text-soft);
  text-align: right;
}

/* ==========================================================================
   Full-tab view (deck-tab-view). The only surface this design system still
   serves \u2014 the floating in-page overlay it originally also styled was
   removed by a prior change (content-script.ts mounts no UI); there is no
   compact/overlay variant to maintain here anymore.
   ========================================================================== */

.lmde-tab {
  min-height: 100vh;
  /* Room for "Ver p\xE1gina original" in the bottom-right corner, so the
     deck's last rows aren't under it. */
  padding-bottom: 72px;
  font-family: var(--lmde-font-body);
  font-size: 14px;
  line-height: 1.5;
  color: var(--lmde-text);
  background: var(--lmde-bg);
}

/* Controls never pick up a UA font; focus looks like LigaMagic's inputs. */
.lmde-tab button,
.lmde-tab input,
.lmde-tab select {
  font-family: var(--lmde-font-body);
}

.lmde-tab input:focus,
.lmde-tab select:focus,
.lmde-tab button:focus-visible {
  outline: none;
  border-color: var(--lmde-primary);
  box-shadow: var(--lmde-focus-ring);
}

.lmde-tab__header {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding: 10px 24px;
  background: var(--lmde-primary);
  color: #ffffff;
}

/* On the orange bar the focus ring needs a white edge to show. */
.lmde-tab__header input:focus,
.lmde-tab__header select:focus,
.lmde-tab__header button:focus-visible {
  border-color: #ffffff;
  box-shadow: 0 0 0 0.2rem rgba(255, 255, 255, 0.6);
}

/* The header's title (h1): white bold, large text (>=18.66px bold, so 3:1
   on --lmde-primary is enough). */
.lmde-tab__wordmark {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  white-space: nowrap;
}

.lmde-tab__title {
  font-family: var(--lmde-font-body);
  font-size: 21px;
  font-weight: 700;
  margin: 0;
  letter-spacing: -0.01em;
}

/* Standard sr-only clip pattern: stays in the accessibility tree (unlike
   display: none / visibility: hidden, which would remove it) but renders
   nothing visible. Used to keep an element's accessible name without
   showing its text on screen. */
.lmde-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* The demo page's "Live Demo" badge (src/demo/DemoRoot.tsx). */
.lmde-demo__badge {
  margin-left: 4px;
  font-size: 12px;
  font-weight: 600;
  color: var(--lmde-primary-strong);
  background: var(--lmde-bg);
  border-radius: var(--lmde-radius);
  padding: 2px 8px;
}

/* The bottom-right corner (ligamagic-native-chrome): "Ver p\xE1gina original",
   in the spot of the page's "Deckbuilder Enhancer" button
   (content/open-button.ts), so the two read as one toggle; "Nova vers\xE3o"
   before it. Fixed inside the host's own stacking context, so LigaMagic's
   dialogs still open over it. */
.lmde-corner {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--lmde-font-body);
}

/* "Nova vers\xE3o 0.2.0" (UpdateNotice), before "Ver p\xE1gina original": only for
   an install from GitHub, which doesn't update itself. A quiet outlined pill. */
.lmde-update {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--lmde-primary-strong);
  border-radius: 999px;
  background: var(--lmde-bg);
  white-space: nowrap;
}

.lmde-update__link {
  padding: 7px 4px 7px 14px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  color: var(--lmde-primary-strong);
  text-decoration: none;
  border-radius: 999px 0 0 999px;
}

.lmde-update__link:hover {
  text-decoration: underline;
}

.lmde-update__dismiss {
  font: inherit;
  font-size: 12px;
  line-height: 1;
  color: var(--lmde-text-soft);
  background: none;
  border: 0;
  border-radius: 0 999px 999px 0;
  padding: 7px 12px 7px 6px;
  cursor: pointer;
}

.lmde-update__dismiss:hover {
  color: var(--lmde-text);
}

.lmde-update__link:focus-visible,
.lmde-update__dismiss:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring);
}

/* "Ver p\xE1gina original" (ShowOriginalButton): a round "\u2715" that widens on
   hover or focus to show its label. White on --lmde-primary-strong (4.88:1). */
.lmde-floating-action {
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  color: #ffffff;
  background: var(--lmde-primary-strong);
  border: 1px solid var(--lmde-primary-strong);
  border-radius: 999px;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  transition: background 0.15s ease;
}

.lmde-floating-action__label {
  max-width: 0;
  overflow: hidden;
  white-space: nowrap;
  transition: max-width 0.2s ease, padding 0.2s ease;
}

.lmde-floating-action__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  font-size: 16px;
}

.lmde-floating-action:hover,
.lmde-floating-action:focus-visible {
  background: var(--lmde-primary-hover);
  border-color: var(--lmde-primary-hover);
}

.lmde-floating-action:hover .lmde-floating-action__label,
.lmde-floating-action:focus-visible .lmde-floating-action__label {
  max-width: 200px;
  padding-left: 16px;
}

.lmde-floating-action:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring), 0 2px 8px rgba(0, 0, 0, 0.25);
}

@media (prefers-reduced-motion: reduce) {
  .lmde-floating-action__label {
    transition: none;
  }
}

/* Right-click menu on a card (CardContextMenu): move to another zone or
   remove. Above the hover preview (z-index 2000). */
.lmde-context-menu {
  position: fixed;
  z-index: 2100;
  min-width: 200px;
  max-width: 280px;
  padding: 4px 0;
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  box-shadow: var(--lmde-shadow-menu);
  font-size: 13px;
}

.lmde-context-menu__title {
  padding: 6px 12px 4px;
  font-size: 12px;
  font-weight: 700;
  color: var(--lmde-text-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lmde-context-menu__item {
  display: block;
  width: 100%;
  font: inherit;
  text-align: left;
  color: var(--lmde-text);
  background: none;
  border: 0;
  padding: 6px 12px;
  cursor: pointer;
}

.lmde-context-menu__item:disabled {
  color: var(--lmde-line-strong);
  cursor: default;
}

.lmde-context-menu__item:hover:not(:disabled),
.lmde-context-menu__item:focus-visible {
  outline: none;
  background: var(--lmde-bg-hover);
}

.lmde-context-menu__item--danger {
  color: var(--lmde-status-bad);
}

.lmde-context-menu__separator {
  height: 1px;
  margin: 4px 0;
  background: var(--lmde-line);
}

/* ---------- Card sheet (CardSheet): small screens ---------- */

/*
  Where the side preview is hidden (max-width: 900px), a tap on a card opens
  this sheet from the bottom of the screen: the card's image, its quantity
  and the same actions as its right-click menu, as large touch targets.
  Above the deck bar, the footer and the context menu.
*/
/* The modal <dialog> the sheet opens in (in the top layer): only a full-screen frame. */
.lmde-sheet-layer {
  position: fixed;
  inset: 0;
  z-index: 2200;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  overflow: hidden;
}

.lmde-sheet-layer::backdrop {
  background: transparent;
}

.lmde-sheet-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2200;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  /* --lmde-sheet-shade fades the shade as the sheet is pulled down (use-swipe-to-close.ts). */
  background: rgba(33, 37, 41, calc(0.45 * var(--lmde-sheet-shade, 1)));
  overscroll-behavior: contain;
  animation: lmde-fade-in 0.15s ease-out;
  transition: background-color 0.18s ease-out;
}

.lmde-sheet {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  max-height: calc(100% - 24px);
  background: var(--lmde-bg);
  border-radius: 14px 14px 0 0;
  box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.18);
  font-family: var(--lmde-font-body);
  color: var(--lmde-text);
  animation: lmde-sheet-in 0.2s ease-out;
  /* Back up, or away, when a pull ends. */
  transition: transform 0.18s ease-out;
}

/* While a finger pulls it down, the sheet follows it at once. */
.lmde-sheet--pulling,
.lmde-sheet-backdrop:has(.lmde-sheet--pulling) {
  transition: none;
}

/* The grab handle: the sheet can be pulled down to close. */
.lmde-sheet__handle {
  flex: none;
  width: 36px;
  height: 4px;
  margin: 8px auto 0;
  border-radius: 2px;
  background: var(--lmde-line-strong);
}

.lmde-sheet__header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 6px 12px 10px 16px;
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-sheet__heading {
  flex: 1;
  min-width: 0;
}

.lmde-sheet__title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.lmde-sheet__subtitle {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--lmde-text-soft);
  overflow-wrap: anywhere;
}

.lmde-sheet__close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin: -4px 0 0;
  border: 1px solid var(--lmde-line-strong);
  border-radius: 50%;
  background: var(--lmde-bg);
  color: var(--lmde-text-soft);
  cursor: pointer;
}

.lmde-sheet__close:hover {
  color: var(--lmde-primary-strong);
  border-color: var(--lmde-primary);
}

.lmde-sheet__body {
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 16px 16px calc(16px + env(safe-area-inset-bottom, 0px));
}

/* The card at a size its text can be read at, with its own corner radius. */
.lmde-sheet__art {
  width: min(72vw, 300px);
  aspect-ratio: 488 / 680;
  margin: 0 auto;
  border-radius: 4.75% / 3.5%;
  overflow: hidden;
  background: var(--lmde-bg-raised);
}

.lmde-sheet__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.lmde-sheet__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 16px;
  border: 1px dashed var(--lmde-line-strong);
  border-radius: inherit;
  text-align: center;
  font-size: 14px;
  color: var(--lmde-text-soft);
}

.lmde-sheet__placeholder--unresolved {
  font-style: italic;
  color: var(--lmde-status-bad);
}

.lmde-sheet__meta {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 4px 10px;
  margin-top: 10px;
  font-size: 13px;
  color: var(--lmde-text-soft);
  text-align: center;
}

.lmde-sheet__quantity {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  padding: 8px 0;
  border-top: 1px solid var(--lmde-line);
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-sheet__quantity-label {
  font-size: 15px;
  font-weight: 600;
}

.lmde-stepper {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.lmde-stepper__button {
  width: 40px;
  height: 40px;
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  color: var(--lmde-text);
  font: inherit;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.lmde-stepper__button:hover:not(:disabled) {
  border-color: var(--lmde-primary);
  color: var(--lmde-primary-strong);
}

.lmde-stepper__button:disabled {
  color: var(--lmde-text-soft);
  opacity: 0.45;
  cursor: default;
}

.lmde-stepper__value {
  min-width: 36px;
  text-align: center;
  font-size: 17px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.lmde-sheet__actions {
  list-style: none;
  margin: 0;
  padding: 6px 0;
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-sheet__actions:last-child {
  border-bottom: 0;
}

.lmde-sheet__action {
  display: block;
  width: 100%;
  min-height: 44px;
  padding: 10px 4px;
  border: 0;
  background: none;
  font: inherit;
  font-size: 15px;
  text-align: left;
  color: var(--lmde-text);
  cursor: pointer;
}

.lmde-sheet__action:hover:not(:disabled) {
  background: var(--lmde-bg-hover);
}

.lmde-sheet__action--danger {
  color: var(--lmde-status-bad);
}

.lmde-tab .lmde-sheet__close:focus-visible,
.lmde-tab .lmde-stepper__button:focus-visible,
.lmde-tab .lmde-sheet__action:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring);
}

@keyframes lmde-fade-in {
  from {
    opacity: 0;
  }
}

@keyframes lmde-sheet-in {
  from {
    transform: translateY(24px);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lmde-sheet-backdrop,
  .lmde-sheet {
    animation: none;
    transition: none;
  }
}

/* A tap on a card opens its sheet. */
@media (max-width: 900px) {
  .lmde-card,
  .lmde-tile {
    cursor: pointer;
  }

  /* The sheet has every action a stacked card's "\u22EE" would open, and the
     "\u22EE" would cover the card's name bar. */
  .lmde-tile--stack .lmde-tile__menu {
    display: none;
  }
}

/* "Salvar" (ligamagic-deck-save, SaveButton.tsx): a floppy-disk icon that
   spins while saving and turns green with a check once saved. */
.lmde-tab__save {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: var(--lmde-control-height);
  font: inherit;
  padding: 0;
  border-radius: var(--lmde-radius);
  border: 1px solid rgba(255, 255, 255, 0.7);
  background: var(--lmde-primary-strong);
  color: #ffffff;
  cursor: pointer;
  white-space: nowrap;
}

.lmde-tab__save:hover:not(:disabled) {
  background: var(--lmde-primary-hover);
}

.lmde-tab__save:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring);
}

.lmde-deckbar .lmde-tab__save--saved,
.lmde-deckbar .lmde-tab__save--saved:hover:not(:disabled) {
  background: var(--lmde-status-good-fill);
  border-color: var(--lmde-status-good-fill);
}

.lmde-tab__save-spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.45);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: lmde-spin 0.8s linear infinite;
}

@keyframes lmde-spin {
  to {
    transform: rotate(360deg);
  }
}

/* Disabled: a muted white chip rather than a faded orange one, so the
   label keeps its contrast. */
.lmde-tab__save:disabled {
  cursor: default;
  background: rgba(255, 255, 255, 0.85);
  border-color: transparent;
  color: var(--lmde-text-soft);
}

/* The deck bar (ligamagic-native-chrome): replaces the orange header inside
   the extension, since LigaMagic's own orange header now sits right above
   the deckbuilder. White, like LigaMagic's deck header: its "\u2630" menu, the
   deck's name in bold and the saved format below it, then the controls.
   The demo keeps the orange .lmde-tab__header, having no LigaMagic header. */
.lmde-deckbar {
  display: flex;
  align-items: center;
  gap: 16px;
  /* One line at any width: the deck's name gives way (ellipsis). */
  flex-wrap: nowrap;
  padding: 10px 24px;
  border-bottom: 1px solid var(--lmde-line);
  background: var(--lmde-bg);
  /* One bar for the deck and its numbers: it stays visible while the deck
     list (routinely ~90-100 rows) scrolls past. Opaque, so nothing shows
     through. */
  position: sticky;
  top: 0;
  z-index: 10;
}

.lmde-deckbar > * {
  flex-shrink: 0;
}

.lmde-deckbar__title {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1 1 auto;
}

.lmde-deckbar__name {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.25;
  color: var(--lmde-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lmde-deckbar__format {
  font-size: 12px;
  font-weight: 600;
  color: var(--lmde-text-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* On the white bar, fields get a border instead of sitting on orange. */
.lmde-toolbar .lmde-search__input {
  border: 1px solid var(--lmde-line-strong);
}

.lmde-deckbar .lmde-tab__save {
  border-color: var(--lmde-primary-strong);
}

/* "Salvar" stays orange while it saves; the spinner says it is busy. */
.lmde-deckbar .lmde-tab__save:disabled {
  background: var(--lmde-primary-strong);
  border-color: var(--lmde-primary-strong);
  color: #ffffff;
}

/* LigaMagic's deck menu, mirrored (DeckMenu.tsx). */
.lmde-deck-menu {
  position: relative;
  flex-shrink: 0;
}

.lmde-deck-menu__button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--lmde-radius);
  background: none;
  color: var(--lmde-text-soft);
  cursor: pointer;
}

.lmde-deck-menu__button:hover,
.lmde-deck-menu__button[aria-expanded="true"] {
  background: var(--lmde-bg-hover);
  color: var(--lmde-text);
}

.lmde-deck-menu__list {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 30;
  min-width: 240px;
  padding: 0;
  background: var(--lmde-bg-raised);
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  box-shadow: var(--lmde-shadow-menu);
}

.lmde-deck-menu__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  text-align: left;
  color: var(--lmde-text);
  background: none;
  border: 0;
  border-bottom: 1px solid var(--lmde-line);
  padding: 9px 14px;
  cursor: pointer;
}

.lmde-deck-menu__item:hover,
.lmde-deck-menu__item:focus-visible {
  outline: none;
  box-shadow: none;
  background: var(--lmde-bg-hover);
}

.lmde-deck-menu__group:last-child > .lmde-deck-menu__item,
.lmde-deck-menu__list > .lmde-deck-menu__item:last-child {
  border-bottom: 0;
}

.lmde-deck-menu__sub {
  background: var(--lmde-bg);
  border-bottom: 1px solid var(--lmde-line);
}

.lmde-deck-menu__sub .lmde-deck-menu__item {
  padding-left: 28px;
  font-weight: 400;
}

.lmde-deck-menu__arrow {
  color: var(--lmde-text-soft);
}

.lmde-deck-menu__empty {
  padding: 9px 14px;
  font-size: 13px;
  color: var(--lmde-text-soft);
}

/* Card search (card-search spec): only on decks the user can edit. The
   results panel drops below the field, over the deck. */
.lmde-search {
  position: relative;
  flex: 1 1 360px;
  max-width: 560px;
}

/* The field, with the magnifier at its left. */
.lmde-search__field {
  position: relative;
  display: block;
}

.lmde-search__icon {
  position: absolute;
  top: 50%;
  left: 10px;
  transform: translateY(-50%);
  color: var(--lmde-text-soft);
  pointer-events: none;
}

.lmde-search__input {
  box-sizing: border-box;
  width: 100%;
  font: inherit;
  font-size: 14px;
  padding: 8px 12px 8px 30px;
  text-overflow: ellipsis;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid transparent;
  border-radius: var(--lmde-radius);
}

.lmde-search__panel {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 20;
  max-height: 60vh;
  overflow-y: auto;
  background: var(--lmde-bg);
  color: var(--lmde-text);
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  box-shadow: var(--lmde-shadow-menu);
}

.lmde-search__results {
  list-style: none;
  margin: 0;
  padding: 4px 0;
}

.lmde-search__result {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  font-size: 13px;
}

.lmde-search__names {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

/* The result's name with its mana cost beside it, as in the deck's rows. */
.lmde-search__title {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.lmde-search__add {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
}

.lmde-search__zone,
.lmde-search__add-button {
  font: inherit;
  font-size: 12px;
  padding: 2px 6px;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
}

/* Adding a card is the positive action here: LigaMagic's green. */
.lmde-search__add-button {
  cursor: pointer;
  font-weight: 600;
  color: #ffffff;
  background: var(--lmde-status-good);
  border-color: var(--lmde-status-good);
}

.lmde-search__add-button:hover {
  background: #0f5f27;
}

.lmde-search__feedback {
  margin: 0;
  padding: 6px 10px;
  font-size: 12px;
  border-top: 1px solid var(--lmde-line);
  color: var(--lmde-text-soft);
}

.lmde-search__feedback--duplicate,
.lmde-search__feedback--rejected {
  color: var(--lmde-text);
  background: var(--lmde-status-bad-soft);
}

.lmde-search__result + .lmde-search__result {
  border-top: 1px solid var(--lmde-line);
}

.lmde-search__name-secondary {
  font-size: 12px;
  color: var(--lmde-text-soft);
}

/* Where a result already is in the deck, and how many. */
.lmde-search__presence {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 2px;
}

.lmde-search__in-deck {
  font-size: 11px;
  font-weight: 600;
  color: var(--lmde-status-good);
  background: var(--lmde-status-good-soft);
  border-radius: var(--lmde-radius);
  padding: 0 6px;
}

.lmde-search__message {
  margin: 0;
  padding: 8px 10px;
  font-size: 13px;
  color: var(--lmde-text-soft);
}

.lmde-search__message p {
  margin: 0 0 6px;
}

.lmde-search__message--warning {
  color: var(--lmde-text);
  background: var(--lmde-status-bad-soft);
}

.lmde-search__note {
  font-size: 12px;
  color: var(--lmde-text-soft);
}

.lmde-search__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.lmde-search__action {
  font: inherit;
  font-size: 12px;
  padding: 3px 8px;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  cursor: pointer;
}

.lmde-tab__status {
  padding: 40px 24px;
  color: var(--lmde-text-soft);
  font-size: 16px;
}

/* ---------- First load (DeckSkeleton) ---------- */

/*
  Until the cards have their Scryfall data, placeholders in the deck's own
  shape stand in for it: the toolbar, the card preview, the charts and the
  zones, with a soft shine sweeping across them.
*/
.lmde-skeleton {
  display: block;
  border-radius: 4px;
  background: linear-gradient(
    100deg,
    var(--lmde-skeleton) 40%,
    var(--lmde-skeleton-shine) 50%,
    var(--lmde-skeleton) 60%
  );
  background-size: 300% 100%;
  background-attachment: fixed;
  animation: lmde-shine 1.6s ease-in-out infinite;
}

@keyframes lmde-shine {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0 0;
  }
}

/* The toolbar's placeholders (SkeletonToolbar in DeckSkeleton.tsx): a
   shimmering box the size of the real control inside it, which stays
   hidden. */
.lmde-skeleton__ghost {
  display: flex;
  width: fit-content;
  border-radius: var(--lmde-radius);
}

.lmde-skeleton__ghost > * {
  visibility: hidden;
}

.lmde-skeleton__search {
  height: var(--lmde-control-height);
  border-radius: var(--lmde-radius);
}

/* The preview keeps the card's own corner radius (.lmde-preview). */
.lmde-preview.lmde-skeleton {
  border-radius: 4.75% / 3.5%;
}

.lmde-skeleton__chart + .lmde-skeleton__chart {
  margin-top: 12px;
}

.lmde-skeleton__chart-title {
  width: 96px;
  height: 11px;
  margin: 2px 0 8px;
}

.lmde-skeleton__chart-row {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  height: 16px;
}

.lmde-skeleton__chart-label {
  height: 8px;
}

.lmde-skeleton__chart-track {
  height: 8px;
}

.lmde-skeleton__count {
  width: 22px;
  height: 11px;
  align-self: center;
}

.lmde-skeleton__chevron {
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  width: 26px;
  height: 26px;
  border-radius: 50%;
}

.lmde-skeleton__group-title {
  height: 13px;
  align-self: center;
}

/* A card row's shape (.lmde-card): quantity, name, mana cost and price. */
.lmde-skeleton__row {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 37px;
  padding: 0 8px;
  border-bottom: 1px solid var(--lmde-bg-hover);
  break-inside: avoid-column;
}

.lmde-skeleton__qty {
  flex: none;
  width: 10px;
  height: 12px;
}

.lmde-skeleton__name {
  flex: 0 1 auto;
  min-width: 40px;
  max-width: 55%;
  height: 12px;
}

.lmde-skeleton__pips {
  display: flex;
  gap: 3px;
  margin-left: auto;
}

.lmde-skeleton__pip {
  width: 14px;
  height: 14px;
  border-radius: 50%;
}

.lmde-skeleton__price {
  flex: none;
  width: 48px;
  height: 12px;
}

/* "Carregando as cartas\u2026", where Main Deck's collapse toggle will be. */
/* In the chevron's place (.lmde-zone__chevron), as tall, so the header
   keeps its height when the cards arrive. */
.lmde-skeleton__status {
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  min-height: 26px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 400;
  color: var(--lmde-text-soft);
  white-space: nowrap;
}

.lmde-spinner {
  flex: none;
  width: 24px;
  height: 24px;
  border: 3px solid var(--lmde-line);
  border-top-color: var(--lmde-primary);
  border-radius: 50%;
  animation: lmde-spin 0.8s linear infinite;
}

.lmde-spinner--small {
  width: 16px;
  height: 16px;
  border-width: 2px;
}

@keyframes lmde-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .lmde-skeleton {
    animation: none;
  }

  .lmde-spinner {
    animation-duration: 2.4s;
  }
}

.lmde-tab__body,
.lmde-tab__skeleton {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px 12px 16px;
  max-width: 1680px;
  margin: 0 auto;
}

/* The deck's checks, beside "Salvar": its value (DeckTotals) and validation. */
.lmde-deckbar__checks {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* The deck's value (DeckTotals): green within the budget, red above it,
   plain in a format with no budget. The share of the budget shows in a
   tooltip on hover or focus. */
.lmde-totals {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lmde-total {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  box-sizing: border-box;
  height: var(--lmde-control-height);
  padding: 0 10px;
  line-height: var(--lmde-control-height);
  border-radius: var(--lmde-radius);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: default;
}

.lmde-total:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring);
}

.lmde-total__amount {
  font-size: 15px;
  font-weight: 700;
}

.lmde-total--ok {
  color: var(--lmde-status-good);
  background: var(--lmde-status-good-soft);
}

.lmde-total--over {
  color: var(--lmde-status-bad);
  background: var(--lmde-status-bad-soft);
}

.lmde-total--neutral {
  color: var(--lmde-text);
  background: var(--lmde-bg-raised);
}

.lmde-total__tip {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 30;
  display: none;
  flex-direction: column;
  gap: 2px;
  padding: 6px 10px;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  box-shadow: var(--lmde-shadow-menu);
  color: var(--lmde-text);
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
  text-align: left;
}

.lmde-total:hover .lmde-total__tip,
.lmde-total:focus .lmde-total__tip {
  display: flex;
}

.lmde-total__tip-line:first-child {
  font-weight: 700;
}

/* The deck's validation (DeckValidationButton), beside "Salvar": valid,
   its number of problems, or not verified; its details open on a click. */
.lmde-validation {
  position: relative;
}

.lmde-validation__button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--lmde-control-height);
  padding: 0 10px;
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  color: var(--lmde-text);
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
}

.lmde-validation__button:hover {
  background: var(--lmde-bg-raised);
}

.lmde-validation__button:focus-visible {
  outline: none;
  box-shadow: var(--lmde-focus-ring);
}

.lmde-validation__icon {
  flex-shrink: 0;
}

.lmde-validation--valid .lmde-validation__icon {
  color: var(--lmde-status-good-fill);
}

.lmde-validation--invalid {
  color: var(--lmde-status-bad);
  border-color: var(--lmde-status-bad);
}

.lmde-validation--invalid:hover {
  background: var(--lmde-status-bad-soft);
}

/* Legality not checked: neutral, not "valid". */
.lmde-validation--unverified {
  color: var(--lmde-text-soft);
}

.lmde-validation__panel {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 30;
  box-sizing: border-box;
  width: max-content;
  min-width: 260px;
  /* Anchored at the button's right edge, left of "Salvar": kept clear of the screen's left edge. */
  max-width: min(380px, calc(100vw - 80px));
  max-height: 70vh;
  overflow-y: auto;
  padding: 12px 14px;
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  box-shadow: var(--lmde-shadow-menu);
  color: var(--lmde-text);
  font-size: 13px;
  line-height: 1.45;
  text-align: left;
}

.lmde-validation__panel:focus {
  outline: none;
}

.lmde-validation__verdict {
  margin: 0 0 4px;
  font-weight: 700;
}

.lmde-validation__verdict--valid {
  color: var(--lmde-status-good);
}

.lmde-validation__verdict--invalid {
  color: var(--lmde-status-bad);
}

.lmde-validation__section {
  margin-top: 10px;
}

.lmde-validation__heading {
  margin: 0 0 4px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--lmde-text-soft);
}

.lmde-validation__count {
  font-weight: 400;
}

.lmde-validation__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.lmde-validation__item {
  padding: 3px 0;
}

.lmde-validation__list--notices .lmde-validation__item {
  color: var(--lmde-text-soft);
}

/* A card's name: a link to it in the deck. */
.lmde-validation__card {
  padding: 0;
  border: 0;
  background: none;
  color: var(--lmde-text);
  font: inherit;
  font-weight: 600;
  text-align: left;
}

button.lmde-validation__card {
  cursor: pointer;
  text-decoration: underline;
  text-decoration-color: var(--lmde-line-strong);
  text-underline-offset: 2px;
}

button.lmde-validation__card:hover {
  color: var(--lmde-primary-strong);
  text-decoration-color: currentColor;
}

button.lmde-validation__card:focus-visible {
  outline: none;
  border-radius: 2px;
  box-shadow: var(--lmde-focus-ring);
}

.lmde-validation__format {
  margin: 10px 0 0;
  font-size: 12px;
  color: var(--lmde-text-soft);
}

.lmde-validation__format + .lmde-validation__format {
  margin-top: 2px;
}

/* On a phone the details are a sheet, with roomier lines for a finger. */
.lmde-validation__sheet {
  font-size: 15px;
  line-height: 1.45;
}

.lmde-validation__sheet .lmde-validation__item {
  padding: 6px 0;
}

.lmde-validation__sheet .lmde-validation__heading {
  font-size: 13px;
}

.lmde-validation__sheet .lmde-validation__format {
  font-size: 13px;
}

/* A card shown from the validation details: a moment's highlight. */
.lmde-reveal {
  animation: lmde-reveal 1.6s ease-out;
}

@keyframes lmde-reveal {
  0%,
  40% {
    box-shadow: 0 0 0 3px var(--lmde-primary);
    background-color: rgba(255, 90, 0, 0.12);
  }
  100% {
    box-shadow: 0 0 0 3px transparent;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lmde-reveal {
    animation: none;
    box-shadow: 0 0 0 3px var(--lmde-primary);
  }
}

/* ---------- Toolbar: filter and view controls (scrolls away) ---------- */

/* The row under the deck bar: "Filtros", view, grouping and sort on the
   left; card search at the right end. Scrolls away with the page. */
.lmde-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 20px;
}

.lmde-toolbar__end {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px 12px;
  margin-left: auto;
  min-width: 0;
}

.lmde-toolbar__end .lmde-search {
  flex: 0 1 340px;
  min-width: 220px;
}

/* "Filtros" and its menu (FilterMenu.tsx). */
.lmde-filter {
  position: relative;
}

.lmde-filter__button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 0 12px;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
  cursor: pointer;
}

.lmde-filter__button:hover,
.lmde-filter__button[aria-expanded="true"] {
  background: var(--lmde-bg-hover);
}

.lmde-filter__button--active {
  border-color: var(--lmde-primary-strong);
  color: var(--lmde-primary-strong);
}

.lmde-filter__count {
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  box-sizing: border-box;
  border-radius: 9px;
  background: var(--lmde-primary-strong);
  color: #ffffff;
  font-size: 11px;
  line-height: 18px;
  text-align: center;
}

.lmde-filter__panel {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  z-index: 30;
  box-sizing: border-box;
  width: 340px;
  max-width: calc(100vw - 24px);
  max-height: 70vh;
  overflow-y: auto;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius);
  box-shadow: var(--lmde-shadow-menu);
  color: var(--lmde-text);
}

.lmde-filter__section {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}

.lmde-filter__heading {
  padding: 0;
  font-size: 12px;
  font-weight: 700;
  color: var(--lmde-text-soft);
}

.lmde-filter__text {
  box-sizing: border-box;
  width: 100%;
  height: var(--lmde-control-height);
  font: inherit;
  font-size: 13px;
  padding: 0 10px;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
}

.lmde-filter__text::placeholder {
  color: var(--lmde-text-soft);
}

.lmde-filter__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.lmde-filter__chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 30px;
  height: 28px;
  padding: 0 9px;
  font: inherit;
  font-size: 12px;
  color: var(--lmde-text);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: 14px;
  cursor: pointer;
}

.lmde-filter__chip:hover {
  background: var(--lmde-bg-hover);
}

.lmde-filter__chip[aria-pressed="true"] {
  background: var(--lmde-primary-strong);
  border-color: var(--lmde-primary-strong);
  color: #ffffff;
}

.lmde-filter__chip--mana {
  padding: 0 5px;
}

.lmde-filter__chip--mana[aria-pressed="true"] {
  background: var(--lmde-bg);
  box-shadow: 0 0 0 2px var(--lmde-primary-strong);
}

.lmde-filter__range {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--lmde-text-soft);
}

.lmde-filter__footer {
  display: flex;
  justify-content: flex-end;
}

.lmde-filter__clear {
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 12px;
  color: var(--lmde-primary-strong);
  background: none;
  border: 1px solid transparent;
  border-radius: var(--lmde-radius);
  cursor: pointer;
}

.lmde-filter__clear:hover:not(:disabled) {
  background: var(--lmde-bg-hover);
}

.lmde-filter__clear:disabled {
  color: var(--lmde-text-soft);
  cursor: default;
}

/* "Visualiza\xE7\xE3o" in the row: its name, then the views' segmented control. */
.lmde-view-field {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--lmde-text-soft);
}

/* A segmented control (SegmentedControl in ChoiceControls.tsx): radio
   buttons sharing one "Filtros"-style box, the chosen one filled. */
.lmde-segmented {
  display: inline-flex;
  box-sizing: border-box;
  height: var(--lmde-control-height);
  background: var(--lmde-bg);
  border: 1px solid var(--lmde-line-strong);
  border-radius: var(--lmde-radius);
}

.lmde-segmented__option {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: calc(var(--lmde-control-height) + 2px);
  padding: 0 8px;
  font: inherit;
  font-size: 13px;
  color: var(--lmde-text-soft);
  background: none;
  border: 0;
  border-left: 1px solid var(--lmde-line-strong);
  cursor: pointer;
}

.lmde-segmented__option:first-child {
  border-left: 0;
  border-radius: var(--lmde-radius) 0 0 var(--lmde-radius);
}

.lmde-segmented__option:last-child {
  border-radius: 0 var(--lmde-radius) var(--lmde-radius) 0;
}

.lmde-segmented__option:hover {
  color: var(--lmde-text);
  background: var(--lmde-bg-hover);
}

.lmde-segmented__option[aria-checked="true"] {
  color: #ffffff;
  background: var(--lmde-primary-strong);
}

/* Above its neighbors, so the whole focus ring shows. */
.lmde-segmented__option:focus-visible {
  position: relative;
  z-index: 1;
}

.lmde-segmented__option:disabled {
  cursor: default;
}

/* "Agrupar por" and "Ordenar por" (ChoiceMenu in ChoiceControls.tsx): a
   "Filtros"-style button with the control's name, its value and a chevron,
   opening a list. */
.lmde-choice__name {
  font-weight: 400;
  color: var(--lmde-text-soft);
}

.lmde-choice__chevron {
  margin-left: 2px;
  color: var(--lmde-text-soft);
  transition: transform 0.15s ease;
}

.lmde-choice__button[aria-expanded="true"] .lmde-choice__chevron {
  transform: rotate(180deg);
}

@media (prefers-reduced-motion: reduce) {
  .lmde-choice__chevron {
    transition: none;
  }
}

.lmde-choice__button:disabled {
  cursor: default;
}

.lmde-choice__panel {
  width: max-content;
  min-width: 100%;
  padding: 6px;
  gap: 4px;
}

.lmde-choice__list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.lmde-choice__option {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 12px 7px 8px;
  font: inherit;
  font-size: 13px;
  text-align: left;
  color: var(--lmde-text);
  background: none;
  border: 0;
  border-radius: var(--lmde-radius);
  cursor: pointer;
}

.lmde-choice__option:hover {
  background: var(--lmde-bg-hover);
}

.lmde-choice__option[aria-selected="true"] {
  font-weight: 600;
}

/* The chosen option's mark: orange, a non-text mark (3:1), so it holds on
   the hovered row too. */
.lmde-choice__check {
  flex: 0 0 12px;
  text-align: center;
  color: var(--lmde-primary-strong);
}

.lmde-choice__note {
  max-width: 260px;
  margin: 0;
  padding: 4px 8px 6px;
  font-size: 12px;
  color: var(--lmde-text-soft);
}

/* "Exibi\xE7\xE3o" (ViewMenu in DeckToolbar.tsx): phones only, in place of the
   view, grouping and sort controls in the row. The views fill its width,
   each with its name under its icon. */
.lmde-view-menu {
  display: none;
}

.lmde-view-menu__panel {
  width: 300px;
}

.lmde-view-menu__panel .lmde-segmented {
  display: flex;
  height: auto;
}

.lmde-view-menu__panel .lmde-segmented__option {
  flex: 1 1 0;
  flex-direction: column;
  gap: 3px;
  padding: 7px 4px;
  font-size: 11px;
  line-height: 1.2;
}

.lmde-view-menu__panel .lmde-choice__option {
  min-height: 40px;
}

/* Deck bar and toolbar controls share one height, so the two text fields
   don't stand taller than the buttons beside them. */
.lmde-search__input,
.lmde-deckbar .lmde-tab__save,
.lmde-filter__button {
  box-sizing: border-box;
  height: var(--lmde-control-height);
  padding-top: 0;
  padding-bottom: 0;
}

.lmde-search__input {
  font-size: 13px;
}

/* ---------- Main content row (Moxfield's deck view) ---------- */

/*
  A side column with the card under the pointer and the charts beneath it,
  beside the deck list (Comandante and Comandante Parceiro on top, then Main Deck,
  then Maybeboard). The side column is Moxfield's: 251px for the card image
  plus a 21px gutter.
*/
.lmde-tab__main-row {
  display: grid;
  grid-template-columns: 251px minmax(0, 1fr);
  gap: 21px;
  align-items: start;
}

/* Narrow (a phone, a tablet upright, a narrow window): one column, the
   deck list first and the charts below it. The card preview goes: with no
   side column beside the list, it would sit a whole deck away from the card
   it shows. The Visual view shows each card's art instead. */
@media (max-width: 900px) {
  .lmde-tab__main-row {
    grid-template-columns: minmax(0, 1fr);
  }

  .lmde-tab__side {
    order: 1;
  }

  .lmde-tab__side .lmde-preview {
    display: none;
  }
}

.lmde-tab__side {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Sticky beside the long deck list, just under the sticky deck bar. The
   preview and the compact charts card fit between the bar and the footer. */
@media (min-width: 901px) {
  .lmde-tab__side {
    position: sticky;
    top: calc(var(--lmde-bar-height) + 16px);
  }
}

/* Moxfield's preview: 251\xD7350, a card's corner radius. */
.lmde-preview {
  margin: 0;
  width: 251px;
  height: 350px;
  border-radius: 4.75% / 3.5%;
  overflow: hidden;
  background: var(--lmde-bg-raised);
}

.lmde-preview__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.lmde-preview__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 16px;
  border: 1px dashed var(--lmde-line-strong);
  border-radius: inherit;
  text-align: center;
  font-size: 14px;
  color: var(--lmde-text-soft);
}

.lmde-preview__placeholder--unresolved {
  font-style: italic;
  color: var(--lmde-status-bad);
}

.lmde-tab__analytics {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.lmde-tab__deck-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.lmde-tab__deck-list .lmde-zone {
  border: 1px solid var(--lmde-line);
  border-radius: var(--lmde-radius-card);
  background: var(--lmde-bg);
  overflow: hidden;
}

/*
  Save error panel: under the deck
  bar, LigaMagic's own message and the lines it flagged, with the fallback to
  LigaMagic's editor page. The flagged cards get the "!" mark below.
*/
.lmde-save-error {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  justify-content: space-between;
  margin: 8px 12px 0;
  padding: 10px 14px;
  border: 1px solid var(--lmde-status-bad);
  border-left-width: 4px;
  border-radius: var(--lmde-radius);
  background: var(--lmde-bg);
  color: var(--lmde-text);
  font-size: 13px;
  line-height: 1.4;
}

.lmde-save-error__body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.lmde-save-error__title {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: var(--lmde-status-bad);
}

.lmde-save-error__message {
  margin: 0;
}

.lmde-save-error__message strong,
.lmde-save-error__line {
  display: block;
}

.lmde-save-error__flagged ul {
  margin: 2px 0 0;
  padding-left: 18px;
}

.lmde-save-error__zone {
  color: var(--lmde-text-soft);
  font-weight: 600;
}

.lmde-save-error__hint {
  margin: 2px 0 0;
  color: var(--lmde-text-soft);
  font-size: 12px;
}

.lmde-save-error__actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.lmde-save-error__open,
.lmde-save-error__close {
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: var(--lmde-radius);
  cursor: pointer;
  white-space: nowrap;
}

.lmde-save-error__open {
  border: 1px solid var(--lmde-primary-strong);
  background: var(--lmde-bg);
  color: var(--lmde-primary-strong);
}

.lmde-save-error__open:hover {
  background: var(--lmde-bg-hover);
}

.lmde-save-error__close {
  border: 1px solid var(--lmde-line-strong);
  background: var(--lmde-bg);
  color: var(--lmde-text);
}

.lmde-save-error__close:hover {
  background: var(--lmde-bg-hover);
}

.lmde-card__flag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--lmde-status-bad);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
}

.lmde-tile__art .lmde-card__flag {
  position: absolute;
  left: 6px;
  bottom: 6px;
  box-shadow: 0 0 0 2px #ffffff;
}

/* ==========================================================================
   Touch screens and phones (issue #20).
   ========================================================================== */

/*
  No hover on a touch screen: the quantity always shows as a box to tap
  into, and the card's "\u22EE" grows to a fingertip's size. Text fields get
  16px text so iOS doesn't zoom the page when one takes focus.
*/
@media (hover: none) {
  .lmde-qty:not(.lmde-qty--static) {
    border-color: var(--lmde-line-strong);
    background: var(--lmde-bg);
  }

  .lmde-card__menu {
    width: 32px;
    height: 32px;
    margin: -6px -4px -6px 0;
  }

  .lmde-tile__menu {
    width: 28px;
    height: 28px;
  }

  .lmde-tab input,
  .lmde-tab select,
  .lmde-search__input,
  .lmde-filter__text {
    font-size: 16px;
  }
}

/* Phones. */
@media (max-width: 640px) {
  :host,
  :root {
    --lmde-control-height: 36px;
  }

  /* Deck bar: still one line, tighter; the deck's name gives way. */
  .lmde-deckbar,
  .lmde-tab__header {
    padding: 8px 12px;
    gap: 8px;
  }

  .lmde-deckbar__name {
    font-size: 16px;
  }

  .lmde-deckbar__checks {
    gap: 6px;
  }

  /* Icon and number only; the button's name still says it all. */
  .lmde-validation__button {
    padding: 0 8px;
    font-size: 13px;
  }

  .lmde-validation__words {
    display: none;
  }

  /* One row: "Filtros", "Exibi\xE7\xE3o" and card search in the width left. */
  .lmde-toolbar {
    position: relative;
    flex-wrap: nowrap;
  }

  .lmde-toolbar__end {
    flex: 1 1 0;
    margin-left: 0;
  }

  /* The results open under the whole row, not just the narrow field. */
  .lmde-toolbar__end .lmde-search {
    position: static;
    flex: 1 1 auto;
    min-width: 0;
    max-width: none;
  }

  .lmde-total {
    padding: 0 8px;
  }

  .lmde-total__amount {
    font-size: 14px;
  }

  /* Search results: the zone and "Adicionar" go under the card's name. */
  .lmde-search__panel {
    max-height: 55vh;
  }

  .lmde-search__result {
    flex-wrap: wrap;
    padding: 8px 10px;
  }

  .lmde-search__add {
    margin-left: auto;
  }

  .lmde-search__zone,
  .lmde-search__add-button {
    padding: 6px 10px;
  }

  .lmde-tab__body,
  .lmde-tab__skeleton {
    padding: 8px 8px 12px;
    gap: 8px;
  }

  .lmde-toolbar {
    gap: 8px 12px;
  }

  /* "Visualiza\xE7\xE3o", "Agrupar por" and "Ordenar por" go into the
     "Exibi\xE7\xE3o" menu beside "Filtros", where each keeps its name. */
  .lmde-toolbar__view {
    display: none;
  }

  .lmde-view-menu {
    display: block;
  }

  .lmde-toolbar {
    gap: 8px;
  }

  .lmde-zone__header {
    padding: 8px 10px 6px;
  }

  .lmde-zone__dropzone {
    padding: 0 4px 6px;
  }

  /* Rows a finger can hit. */
  .lmde-card {
    padding: 8px 6px;
  }

  /* Their placeholders, as tall (.lmde-skeleton__row). */
  .lmde-skeleton__row {
    height: 41px;
    padding: 0 6px;
  }

  /* Visual view: two or more tiles a row, each scaled to the width. */
  .lmde-tile-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 8px;
  }

  .lmde-tile {
    width: auto;
    min-width: 0;
  }

  .lmde-tile__art {
    width: 100%;
    height: auto;
    aspect-ratio: 210 / 294;
  }

  /* Compact grid: smaller tiles, three or more a row. */
  .lmde-tile-grid--compact {
    grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
    gap: 6px;
  }

  .lmde-tile--compact .lmde-tile__art {
    width: 100%;
    height: auto;
    aspect-ratio: 63 / 88;
  }

  /* Stacks: two columns side by side. */
  .lmde-tile--stack {
    --lmde-tile-w: 150px;
  }

  .lmde-zone__dropzone--stacks {
    gap: 14px 10px;
  }

  .lmde-zone__dropzone--stacks .lmde-group {
    width: 150px;
  }

  .lmde-tile.lmde-insert-mark--before::before {
    left: -5px;
  }

  .lmde-tile.lmde-insert-mark--after::before {
    right: -5px;
  }

  .lmde-corner {
    right: 12px;
    bottom: max(12px, env(safe-area-inset-bottom));
  }


  /* Save error: the actions go under the message. */
  .lmde-save-error {
    flex-direction: column;
    margin: 8px 8px 0;
  }

  .lmde-save-error__actions {
    flex-wrap: wrap;
  }
}
`;var nu=E(M(),1),Ay=document.createElement("style");Ay.textContent=zy;document.head.appendChild(Ay);var Ty=document.getElementById("root");Ty&&(0,Uy.createRoot)(Ty).render((0,nu.jsx)(Uc.Provider,{value:Cy,children:(0,nu.jsx)(My,{})}));})();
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
